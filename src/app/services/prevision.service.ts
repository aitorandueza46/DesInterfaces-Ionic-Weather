import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';

import { environment } from '../../environments/environment';
import { buscarClima, elegirClima } from '../data/climas';
import type { Ciudad, Dia, Prevision, Tiempo } from '../models/tiempo.model';

import { AjustesService } from './ajustes.service';
import { GeocodingService } from './geocoding.service';
import { IdiomaService } from './idioma.service';

const URL = environment.apiUrl + '/data/2.5/';

// @Injectable: es un servicio. providedIn 'root': una sola copia para toda la app
@Injectable({
  providedIn: 'root',
})
export class PrevisionService {
  private http = inject(HttpClient);
  private idiomas = inject(IdiomaService);
  private geocoding = inject(GeocodingService);
  private ajustes = inject(AjustesService);

  // Lo que responde cada peticion. any: sin tipo concreto, porque la forma la decide la API
  private actual = signal<any>(null);
  private tramos = signal<any>(null); // { ciudad, lista }
  private datosAire = signal<any>(null);
  private uvHoy = signal<any>(null);
  private uvDias = signal<any[]>([]);

  cargando = signal(false);
  error = signal('');

  // Junta las respuestas en lo que pinta la app. Se recalcula solo cuando llega cada una
  prevision = computed<Prevision | null>(() => {
    const actual = this.actual();
    const respuesta = this.tramos();
    if (!actual || !respuesta) {
      return null;
    }
    const desfase: number = actual.timezone;
    // map devuelve otra lista: cada tramo de la API convertido a Tiempo
    const tramos: Tiempo[] = respuesta.lista.map((item: any) => this.aTiempo(item, desfase));
    const ahora = this.aTiempo(actual, desfase);
    ahora.probLluvia = tramos[0].probLluvia;
    // El indice UV llega en otra peticion, puede que todavia no este
    const uvHoy = this.uvHoy();
    if (uvHoy) {
      ahora.uv = uvHoy.value;
    }

    return {
      ciudad: respuesta.ciudad,
      actual: ahora,
      dias: this.porDias(ahora, tramos, desfase),
      // slice(0, 8) devuelve los 8 primeros (24 horas)
      proximas: tramos.slice(0, 8),
      amanecer: this.fecha(actual.sys.sunrise, desfase),
      atardecer: this.fecha(actual.sys.sunset, desfase),
    };
  });

  ciudad = computed(() => {
    const prevision = this.prevision();
    if (!prevision) {
      return null;
    }
    return prevision.ciudad;
  });

  aire = computed(() => {
    const respuesta = this.datosAire();
    if (!respuesta) {
      return null;
    }
    const dato = respuesta.list[0];
    return { indice: dato.main.aqi, componentes: dato.components };
  });

  // Uno de los 30 climas segun el tiempo de ahora (sin datos, despejado)
  clima = computed(() => {
    const prevision = this.prevision();
    if (!prevision) {
      return buscarClima('despejado');
    }
    return buscarClima(elegirClima(prevision.actual));
  });

  // Pide todo lo de una ciudad
  cargar(ciudad: Ciudad): void {
    this.ajustes.recordarUltima(ciudad);
    this.cargando.set(true);
    this.error.set('');
    const params = { lat: ciudad.lat, lon: ciudad.lon, appid: environment.apiKey };
    const conIdioma = {
      lat: ciudad.lat,
      lon: ciudad.lon,
      appid: environment.apiKey,
      units: 'metric',
      lang: this.idiomas.idioma(),
    };

    // subscribe lanza la peticion: next recibe la respuesta y error se ejecuta si falla
    this.http.get(URL + 'weather', { params: conIdioma }).subscribe({
      next: (resp) => this.actual.set(resp),
      error: () => this.fallo(),
    });
    this.http.get<any>(URL + 'forecast', { params: conIdioma }).subscribe({
      next: (resp) => {
        this.tramos.set({ ciudad, lista: resp.list });
        this.cargando.set(false);
      },
      error: () => this.fallo(),
    });
    this.http.get(URL + 'air_pollution', { params }).subscribe((resp) => this.datosAire.set(resp));
    this.http.get(URL + 'uvi', { params }).subscribe((resp) => this.uvHoy.set(resp));
    this.http
      .get<any[]>(URL + 'uvi/forecast', {
        params: { lat: ciudad.lat, lon: ciudad.lon, appid: environment.apiKey, cnt: 5 },
      })
      .subscribe((resp) => this.uvDias.set(resp));
  }

  // Carga el tiempo de donde esta el movil; si no se puede, el de la ultima ciudad
  miUbicacion(): void {
    this.cargando.set(true);
    // El GPS tarda: then se ejecuta cuando responde y catch si falla o no hay permiso
    Geolocation.getCurrentPosition()
      .then((posicion) => this.cargarCoordenadas(posicion.coords.latitude, posicion.coords.longitude))
      .catch(() => this.sinUbicacion());
  }

  // Pregunta que ciudad hay en esas coordenadas y carga su tiempo
  private cargarCoordenadas(lat: number, lon: number): void {
    this.geocoding.porCoordenadas(lat, lon).subscribe({
      next: (lista) => {
        // En medio del mar no hay ninguna ciudad
        if (lista.length === 0) {
          this.sinUbicacion();
          return;
        }
        const ciudad = this.geocoding.aCiudad(lista[0]);
        // Nos quedamos con las coordenadas exactas del movil
        ciudad.lat = lat;
        ciudad.lon = lon;
        this.cargar(ciudad);
      },
      error: () => this.sinUbicacion(),
    });
  }

  private sinUbicacion(): void {
    this.cargar(this.ajustes.ultima());
    this.error.set('error.ubicacion');
  }

  private fallo(): void {
    this.cargando.set(false);
    this.error.set('error.api');
  }

  // La API da segundos; se suma el desfase para tener la hora de la ciudad
  private fecha(segundos: number, desfase: number): Date {
    // Devuelve una fecha. Date la quiere en milisegundos, por eso * 1000
    return new Date((segundos + desfase) * 1000);
  }

  // Sirve para el tiempo actual y para cada tramo, que vienen casi igual.
  // Math.round devuelve el numero sin decimales (2.6 -> 3)
  private aTiempo(dato: any, desfase: number): Tiempo {
    // Lluvia y nieve solo vienen si las hay: por 1 hora (ahora) o por 3 (tramos)
    let lluvia = 0;
    if (dato.rain) {
      lluvia = dato.rain['1h'] ?? dato.rain['3h'] ?? 0;
    }
    let nieve = 0;
    if (dato.snow) {
      nieve = dato.snow['1h'] ?? dato.snow['3h'] ?? 0;
    }

    return {
      fecha: this.fecha(dato.dt, desfase),
      temp: Math.round(dato.main.temp),
      sensacion: Math.round(dato.main.feels_like),
      humedad: dato.main.humidity,
      presion: dato.main.pressure,
      vientoKmh: Math.round(dato.wind.speed * 3.6), // de m/s a km/h
      rafagaKmh: Math.round((dato.wind.gust ?? 0) * 3.6),
      vientoGrados: dato.wind.deg,
      probLluvia: Math.round((dato.pop ?? 0) * 100), // de 0-1 a 0-100
      precipitacionMm: Math.round((lluvia + nieve) * 10) / 10, // con un decimal
      icono: dato.weather[0].icon,
      condicion: dato.weather[0].id,
      descripcion: dato.weather[0].description,
      visibilidadKm: Math.round(dato.visibility / 100) / 10, // de metros a km, con un decimal
      nubes: dato.clouds.all,
    };
  }

  // Hoy y los 4 dias siguientes
  private porDias(ahora: Tiempo, tramos: Tiempo[], desfase: number): Dia[] {
    // Los dias se distinguen por su numero del mes: getUTCDate() devuelve 30, 31, 1...
    const hoy = ahora.fecha.getUTCDate();
    const numeros = [hoy];
    for (const tramo of tramos) {
      const numero = tramo.fecha.getUTCDate();
      // includes devuelve true si el numero ya esta en la lista
      if (!numeros.includes(numero) && numeros.length < 5) {
        numeros.push(numero);
      }
    }

    const dias: Dia[] = [];
    for (const numero of numeros) {
      // filter devuelve una lista con solo los tramos de ese dia
      let suyos = tramos.filter((tramo) => tramo.fecha.getUTCDate() === numero);
      if (suyos.length === 0) {
        suyos = [ahora];
      }

      let min = suyos[0].temp;
      let max = suyos[0].temp;
      let probLluvia = 0;
      // Math.min devuelve el numero menor de los dos y Math.max el mayor
      for (const tramo of suyos) {
        min = Math.min(min, tramo.temp);
        max = Math.max(max, tramo.temp);
        probLluvia = Math.max(probLluvia, tramo.probLluvia);
      }

      let uv: number | undefined;
      if (numero === hoy) {
        // Hoy cuenta tambien lo que hace ahora mismo
        min = Math.min(min, ahora.temp);
        max = Math.max(max, ahora.temp);
        uv = ahora.uv;
      } else {
        for (const dato of this.uvDias()) {
          if (this.fecha(dato.date, desfase).getUTCDate() === numero) {
            uv = dato.value;
          }
        }
      }

      // El icono y la descripcion del dia son los de la mitad del dia.
      // Math.floor devuelve el numero sin decimales (2.5 -> 2)
      const medio = suyos[Math.floor(suyos.length / 2)];

      dias.push({
        fecha: suyos[0].fecha,
        min,
        max,
        probLluvia,
        icono: medio.icono,
        descripcion: medio.descripcion,
        uv,
        tramos: suyos,
      });
    }
    return dias;
  }
}
