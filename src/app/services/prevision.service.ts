import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import type { Observable, Subscription } from 'rxjs';
import { catchError, forkJoin, map, of, switchMap, tap } from 'rxjs';

import { environment } from '../../environments/environment';
import { buscarClima, elegirClima } from '../data/climas';
import type {
  Aire,
  Ciudad,
  Dia,
  Prevision,
  RespActual,
  RespAire,
  RespForecast,
  RespForecastItem,
  RespOneCall,
  RespOneCallBase,
  RespOneCallDia,
  RespUv,
  Tiempo,
} from '../models/tiempo.model';

import { AjustesService } from './ajustes.service';
import { GeocodingService } from './geocoding.service';
import { IdiomaService } from './idioma.service';

const DIAS_PREVISION = 5;

// La fecha guardada ya esta en hora local de la ciudad: el dia se lee en UTC
function claveDia(fecha: Date): string {
  return fecha.toISOString().slice(0, 10);
}

// La API da el viento en metros por segundo
function msAKmh(metrosPorSegundo: number): number {
  return metrosPorSegundo * 3.6;
}

// Igual, pero el dato puede no existir (rafagas)
function msAKmhOpcional(metrosPorSegundo?: number): number | undefined {
  return metrosPorSegundo === undefined ? undefined : msAKmh(metrosPorSegundo);
}

type Parametros = Record<string, string | number>;

// Indice UV de la API gratuita: el de ahora y uno por dia
interface DatosUv {
  actual: number | undefined;
  dias: RespUv[];
}

// Lo que se pide ademas de la prevision de 3 horas
interface Extras {
  oneCall: RespOneCall | null;
  actual: RespActual | null;
  aire: RespAire | null;
  uv: DatosUv;
}

@Injectable({
  providedIn: 'root',
})
export class PrevisionService {
  // Peticion en curso (para poder descartarla si se elige otra ciudad)
  private peticion?: Subscription;

  private http = inject(HttpClient);
  private idiomas = inject(IdiomaService);
  private geocoding = inject(GeocodingService);
  private ajustes = inject(AjustesService);

  // Estado compartido entre las pantallas
  prevision = signal<Prevision | null>(null);
  cargando = signal(false);
  error = signal('');
  // La busqueda de una ciudad (por nombre o por ubicacion) y su error
  buscando = signal(false);
  errorBusqueda = signal('');

  // Lo que se deduce de la prevision. Se recalcula solo al cambiar de ciudad
  ciudad = computed(() => this.prevision()?.ciudad ?? null);

  // El clima sale del tiempo actual; sin datos todavia se ve un dia despejado
  clima = computed(() => {
    const prevision = this.prevision();
    if (!prevision) {
      return buscarClima('despejado');
    }
    const actual = prevision.actual;
    return buscarClima(
      elegirClima({
        condicion: actual.condicion,
        temp: actual.temp,
        vientoKmh: actual.vientoKmh,
        precipitacionMm: actual.precipitacionMm,
        esNoche: actual.icono.endsWith('n'),
      }),
    );
  });

  // Sentimiento y frases del clima, en el idioma actual
  textos = computed(() => this.clima().textos[this.idiomas.idioma()]);

  // Carga el tiempo de una ciudad y deja el resultado en las signals
  cargar(ciudad: Ciudad): void {
    // Si hay una peticion anterior sin terminar, se descarta
    this.peticion?.unsubscribe();
    this.cargando.set(true);
    this.error.set('');
    this.ajustes.recordarUltima(ciudad);
    this.peticion = this.obtener(ciudad).subscribe({
      next: (prevision) => {
        this.prevision.set(prevision);
        this.cargando.set(false);
      },
      error: (error) => {
        this.prevision.set(null);
        this.error.set(this.claveDeError(error));
        this.cargando.set(false);
      },
    });
  }

  // Carga el tiempo de donde esta el dispositivo
  miUbicacion(): Observable<Ciudad> {
    this.errorBusqueda.set('');
    this.buscando.set(true);
    return this.geocoding.miUbicacion().pipe(
      tap({
        next: (ciudad) => {
          this.buscando.set(false);
          this.cargar(ciudad);
        },
        error: (error) => {
          this.buscando.set(false);
          // Si la clave no vale, se dice eso y no que falla la ubicacion
          const estado = (error as { status?: number }).status;
          this.errorBusqueda.set(estado === 401 ? 'error.clave' : 'error.ubicacion');
        },
      }),
    );
  }

  // Clave de traduccion del mensaje de error
  claveDeError(error: unknown): string {
    const estado = (error as { status?: number }).status;
    if (estado === 401) {
      return 'error.clave';
    }
    if (estado === 404) {
      return 'error.ciudad';
    }
    return 'error.red';
  }

  // Si One Call 3.0 falla (sin suscripcion), no se vuelve a pedir mientras la app siga abierta
  private oneCallDisponible = true;

  private obtener(ciudad: Ciudad): Observable<Prevision> {
    const params = {
      lat: ciudad.lat,
      lon: ciudad.lon,
      units: 'metric',
      lang: this.idiomas.idioma(),
      appid: environment.apiKey,
    };
    const sinIdioma: Parametros = { lat: ciudad.lat, lon: ciudad.lon, appid: environment.apiKey };
    const base = environment.apiUrl + '/data/2.5/';

    // Forecast 5 dias / 3 horas (gratis): es la unica obligatoria
    const forecast$ = this.http.get<RespForecast>(base + 'forecast', { params });
    // El resto suma datos: si alguna falla, la app sigue sin ella
    const actual$ = this.opcional(this.http.get<RespActual>(base + 'weather', { params }));
    const aire$ = this.opcional(this.http.get<RespAire>(base + 'air_pollution', { params: sinIdioma }));
    let oneCall$: Observable<RespOneCall | null> = of(null);
    if (this.oneCallDisponible) {
      oneCall$ = this.opcional(
        this.http.get<RespOneCall>(environment.apiUrl + '/data/3.0/onecall', {
          params: { ...params, exclude: 'minutely,alerts' },
        }),
      );
    }

    // Todas a la vez; cuando llegan se junta el resultado
    return forkJoin({ forecast: forecast$, actual: actual$, aire: aire$, oneCall: oneCall$ }).pipe(
      switchMap((resp) =>
        this.pedirUv(resp.oneCall, sinIdioma, base).pipe(
          map((uv) =>
            this.montar(ciudad, resp.forecast, { oneCall: resp.oneCall, actual: resp.actual, aire: resp.aire, uv }),
          ),
        ),
      ),
    );
  }

  // Sin One Call, el indice UV sale de la API gratuita (hoy y los dias siguientes)
  private pedirUv(oneCall: RespOneCall | null, sinIdioma: Parametros, base: string): Observable<DatosUv> {
    if (oneCall) {
      return of({ actual: undefined, dias: [] });
    }
    this.oneCallDisponible = false;
    return forkJoin({
      actual: this.opcional(this.http.get<RespUv>(base + 'uvi', { params: sinIdioma })),
      dias: this.opcional(
        this.http.get<RespUv[]>(base + 'uvi/forecast', {
          params: { ...sinIdioma, cnt: 5 },
        }),
      ),
    }).pipe(map((uv) => ({ actual: uv.actual?.value, dias: uv.dias ?? [] })));
  }

  // Una peticion que, si falla, devuelve null en vez de un error
  private opcional<T>(peticion: Observable<T>): Observable<T | null> {
    return peticion.pipe(catchError(() => of(null)));
  }

  // Junta todas las respuestas en nuestro modelo
  private montar(ciudad: Ciudad, forecast: RespForecast, extra: Extras): Prevision {
    const { oneCall, actual: respActual, aire, uv } = extra;
    let desfase = forecast.city.timezone;
    if (oneCall) {
      desfase = oneCall.timezone_offset;
    } else if (respActual) {
      desfase = respActual.timezone;
    }

    const tramos3h = forecast.list.map((item) => this.deForecast(item, desfase));

    // El tiempo de ahora y las horas de hoy
    let actual = tramos3h[0];
    let horasHoy = tramos3h;
    if (oneCall) {
      actual = this.deOneCall(oneCall.current, oneCall.hourly[0].pop, desfase);
      horasHoy = oneCall.hourly.map((hora) => this.deOneCall(hora, hora.pop, desfase));
    } else if (respActual) {
      actual = { ...this.deActual(respActual, desfase), probLluvia: tramos3h[0].probLluvia, uv: uv.actual };
    }
    // Presion, visibilidad y nubes solo vienen en el tiempo actual
    if (oneCall && respActual) {
      const datos = this.deActual(respActual, desfase);
      actual = { ...actual, presion: datos.presion, visibilidadKm: datos.visibilidadKm, nubes: datos.nubes };
    }

    // Claves de los 5 dias (hoy + 4), en hora local de la ciudad
    const hoy = claveDia(actual.fecha);
    const claves = [hoy];
    for (const tramo of tramos3h) {
      const clave = claveDia(tramo.fecha);
      if (!claves.includes(clave)) {
        claves.push(clave);
      }
    }

    const dias: Dia[] = [];
    for (let i = 0; i < DIAS_PREVISION && i < claves.length; i++) {
      let tramos: Tiempo[];
      if (i === 0) {
        tramos = horasHoy.filter((t) => claveDia(t.fecha) === claves[0]);
      } else {
        tramos = tramos3h.filter((t) => claveDia(t.fecha) === claves[i]);
      }
      if (tramos.length === 0) {
        tramos = [actual];
      }

      let resumenApi: RespOneCallDia | undefined;
      if (oneCall) {
        resumenApi = oneCall.daily[i];
      }
      dias.push(this.crearDia(claves[i], tramos, resumenApi));
    }

    // UV de cada dia con la API gratuita (hoy: el de ahora)
    if (!oneCall) {
      for (const dia of dias) {
        const dato = uv.dias.find((u) => claveDia(new Date((u.date + desfase) * 1000)) === claveDia(dia.fecha));
        dia.uv = dato?.value;
      }
      if (dias.length > 0) {
        dias[0].uv = uv.actual;
      }
    }

    // Las proximas 8 horas o tramos, seguidos aunque cambie el dia
    let proximas = tramos3h.slice(0, 8);
    if (oneCall) {
      proximas = horasHoy.slice(0, 8);
    }

    const ciudadFinal = { ...ciudad };
    if (!ciudadFinal.pais) {
      ciudadFinal.pais = forecast.city.country;
    }

    return {
      ciudad: ciudadFinal,
      actual,
      dias,
      proximas,
      amanecer: this.hora(respActual?.sys.sunrise ?? forecast.city.sunrise, desfase),
      atardecer: this.hora(respActual?.sys.sunset ?? forecast.city.sunset, desfase),
      aire: this.deAire(aire),
    };
  }

  // Segundos de Unix -> fecha en hora local de la ciudad (o nada si no hay dato)
  private hora(segundos: number | undefined, desfase: number): Date | undefined {
    if (segundos === undefined) {
      return undefined;
    }
    return new Date((segundos + desfase) * 1000);
  }

  private deAire(resp: RespAire | null): Aire | undefined {
    const dato = resp?.list[0];
    if (!dato) {
      return undefined;
    }
    const c = dato.components;
    return {
      indice: dato.main.aqi,
      componentes: { pm25: c.pm2_5, pm10: c.pm10, o3: c.o3, no2: c.no2, so2: c.so2, co: c.co },
    };
  }

  private deActual(resp: RespActual, desfase: number): Tiempo {
    const lluvia = resp.rain?.['1h'] ?? 0;
    const nieve = resp.snow?.['1h'] ?? 0;
    let visibilidadKm: number | undefined;
    if (resp.visibility !== undefined) {
      visibilidadKm = resp.visibility / 1000;
    }
    return {
      fecha: new Date((resp.dt + desfase) * 1000),
      temp: resp.main.temp,
      sensacion: resp.main.feels_like,
      humedad: resp.main.humidity,
      vientoKmh: msAKmh(resp.wind.speed),
      rafagaKmh: msAKmhOpcional(resp.wind.gust),
      vientoGrados: resp.wind.deg ?? 0,
      probLluvia: 0,
      precipitacionMm: lluvia + nieve,
      icono: resp.weather[0].icon,
      condicion: resp.weather[0].id,
      descripcion: resp.weather[0].description,
      presion: resp.main.pressure,
      visibilidadKm,
      nubes: resp.clouds?.all,
    };
  }

  private crearDia(clave: string, tramos: Tiempo[], resumenApi?: RespOneCallDia): Dia {
    // El tramo del medio del dia sirve de icono del dia
    const central = tramos[Math.floor(tramos.length / 2)];
    const fecha = new Date(clave + 'T00:00:00Z');

    if (resumenApi) {
      return {
        fecha,
        min: resumenApi.temp.min,
        max: resumenApi.temp.max,
        probLluvia: Math.round(resumenApi.pop * 100),
        icono: resumenApi.weather[0].icon,
        descripcion: resumenApi.weather[0].description,
        uv: resumenApi.uvi,
        tramos,
      };
    }

    const temperaturas = tramos.map((t) => t.temp);
    const probabilidades = tramos.map((t) => t.probLluvia);
    return {
      fecha,
      min: Math.min(...temperaturas),
      max: Math.max(...temperaturas),
      probLluvia: Math.max(...probabilidades),
      icono: central.icono,
      descripcion: central.descripcion,
      tramos,
    };
  }

  private deForecast(item: RespForecastItem, desfase: number): Tiempo {
    const lluvia = item.rain?.['3h'] ?? 0;
    const nieve = item.snow?.['3h'] ?? 0;
    return {
      fecha: new Date((item.dt + desfase) * 1000),
      temp: item.main.temp,
      sensacion: item.main.feels_like,
      humedad: item.main.humidity,
      vientoKmh: msAKmh(item.wind.speed),
      rafagaKmh: msAKmhOpcional(item.wind.gust),
      vientoGrados: item.wind.deg,
      probLluvia: Math.round(item.pop * 100),
      precipitacionMm: lluvia + nieve,
      icono: item.weather[0].icon,
      condicion: item.weather[0].id,
      descripcion: item.weather[0].description,
      presion: item.main.pressure,
      visibilidadKm: this.km(item.visibility),
      nubes: item.clouds?.all,
    };
  }

  private km(metros?: number): number | undefined {
    if (metros === undefined) {
      return undefined;
    }
    return metros / 1000;
  }

  private deOneCall(dato: RespOneCallBase, prob: number, desfase: number): Tiempo {
    const lluvia = dato.rain?.['1h'] ?? 0;
    const nieve = dato.snow?.['1h'] ?? 0;
    return {
      fecha: new Date((dato.dt + desfase) * 1000),
      temp: dato.temp,
      sensacion: dato.feels_like,
      humedad: dato.humidity,
      vientoKmh: msAKmh(dato.wind_speed),
      rafagaKmh: msAKmhOpcional(dato.wind_gust),
      vientoGrados: dato.wind_deg,
      probLluvia: Math.round(prob * 100),
      precipitacionMm: lluvia + nieve,
      icono: dato.weather[0].icon,
      condicion: dato.weather[0].id,
      descripcion: dato.weather[0].description,
      uv: dato.uvi,
    };
  }
}
