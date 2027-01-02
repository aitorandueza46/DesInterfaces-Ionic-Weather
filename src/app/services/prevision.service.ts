import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';

import { environment } from '../../environments/environment';
import { buscarClima, elegirClima } from '../data/climas';
import type { Ciudad, Dia, Tiempo } from '../models/tiempo.model';

import { AjustesService } from './ajustes.service';
import { GeocodingService } from './geocoding.service';
import { IdiomaService } from './idioma.service';

const URL = environment.apiUrl + '/data/2.5/';

export interface Prevision {
  ciudad: Ciudad;
  actual: Tiempo;
  dias: Dia[];
  proximas: Tiempo[];
  amanecer: Date;
  atardecer: Date;
}

@Injectable({
  providedIn: 'root',
})
export class PrevisionService {
  private http = inject(HttpClient);
  private idiomas = inject(IdiomaService);
  private geocoding = inject(GeocodingService);
  private ajustes = inject(AjustesService);

  // Lo que responde cada peticion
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
    // ?. devuelve undefined (en vez de fallar) si todavia no ha llegado el dato
    ahora.uv = this.uvHoy()?.value;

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

  // ?? devuelve lo de la derecha cuando lo de la izquierda no existe
  ciudad = computed(() => this.prevision()?.ciudad ?? null);

  aire = computed(() => {
    const dato = this.datosAire()?.list[0];
    if (!dato) {
      return null;
    }
    return { indice: dato.main.aqi, componentes: dato.components };
  });

  // Uno de los 30 climas segun el tiempo de ahora (sin datos, despejado)
  clima = computed(() => {
    const actual = this.prevision()?.actual;
    if (!actual) {
      return buscarClima('despejado');
    }
    return buscarClima(elegirClima(actual));
  });

  textos = computed(() => this.clima().textos[this.idiomas.idioma()]);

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

    this.http.get(URL + 'weather', { params: conIdioma }).subscribe({
      next: (resp) => this.actual.set(resp),
      error: () => this.fallo('error.clave'),
    });
    this.http.get<any>(URL + 'forecast', { params: conIdioma }).subscribe((resp) => {
      this.tramos.set({ ciudad, lista: resp.list });
      this.cargando.set(false);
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
    this.geocoding
      .miUbicacion()
      // then se ejecuta cuando ya tenemos la ciudad y catch si ha fallado
      .then((ciudad) => this.cargar(ciudad))
      .catch(() => {
        this.cargar(this.ajustes.ultima());
        this.error.set('error.ubicacion');
      });
  }

  private fallo(clave: string): void {
    this.cargando.set(false);
    this.error.set(clave);
  }

  // La API da segundos; se suma el desfase para tener la hora de la ciudad
  private fecha(segundos: number, desfase: number): Date {
    // Devuelve una fecha. Date la quiere en milisegundos, por eso * 1000
    return new Date((segundos + desfase) * 1000);
  }

  // Sirve para el tiempo actual y para cada tramo, que vienen casi igual
  private aTiempo(dato: any, desfase: number): Tiempo {
    return {
      fecha: this.fecha(dato.dt, desfase),
      temp: dato.main.temp,
      sensacion: dato.main.feels_like,
      humedad: dato.main.humidity,
      presion: dato.main.pressure,
      vientoKmh: dato.wind.speed * 3.6,
      // Math.round devuelve el numero redondeado. ?? 0 pone 0 si la API no manda el dato
      rafagaKmh: (dato.wind.gust ?? 0) * 3.6,
      vientoGrados: dato.wind.deg,
      probLluvia: Math.round((dato.pop ?? 0) * 100),
      // Lluvia mas nieve: en el tiempo actual viene por 1 hora y en los tramos por 3
      precipitacionMm: (dato.rain?.['1h'] ?? dato.rain?.['3h'] ?? 0) + (dato.snow?.['1h'] ?? dato.snow?.['3h'] ?? 0),
      icono: dato.weather[0].icon,
      condicion: dato.weather[0].id,
      descripcion: dato.weather[0].description,
      visibilidadKm: dato.visibility / 1000,
      nubes: dato.clouds.all,
    };
  }

  // Hoy y los 4 dias siguientes
  private porDias(ahora: Tiempo, tramos: Tiempo[], desfase: number): Dia[] {
    // Los dias se distinguen por su numero del mes: getUTCDate() devuelve 30, 31, 1...
    const numeros = [ahora.fecha.getUTCDate()];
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
      for (const tramo of suyos) {
        if (tramo.temp < min) {
          min = tramo.temp;
        }
        if (tramo.temp > max) {
          max = tramo.temp;
        }
        if (tramo.probLluvia > probLluvia) {
          probLluvia = tramo.probLluvia;
        }
      }

      // Hoy usa el indice UV de ahora y el resto de dias el de su prevision
      let uv = ahora.uv;
      if (numero !== ahora.fecha.getUTCDate()) {
        uv = undefined;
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
