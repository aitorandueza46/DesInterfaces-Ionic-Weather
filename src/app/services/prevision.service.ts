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
    const tramos: Tiempo[] = respuesta.lista.map((item: any) => this.aTiempo(item, desfase));
    const ahora = this.aTiempo(actual, desfase);
    ahora.probLluvia = tramos[0].probLluvia;
    ahora.uv = this.uvHoy()?.value;

    return {
      ciudad: respuesta.ciudad,
      actual: ahora,
      dias: this.porDias(ahora, tramos, desfase),
      proximas: tramos.slice(0, 8),
      amanecer: this.fecha(actual.sys.sunrise, desfase),
      atardecer: this.fecha(actual.sys.sunset, desfase),
    };
  });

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
    const conIdioma = { ...params, units: 'metric', lang: this.idiomas.idioma() };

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
      .get<any[]>(URL + 'uvi/forecast', { params: { ...params, cnt: 5 } })
      .subscribe((resp) => this.uvDias.set(resp));
  }

  // Carga el tiempo de donde esta el movil; si no se puede, el de la ultima ciudad
  miUbicacion(): void {
    this.cargando.set(true);
    this.geocoding
      .miUbicacion()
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

  // "2026-12-30", para saber de que dia es cada tramo
  private diaDe(fecha: Date): string {
    return fecha.toISOString().slice(0, 10);
  }

  // Hoy y los 4 dias siguientes
  private porDias(ahora: Tiempo, tramos: Tiempo[], desfase: number): Dia[] {
    const fechas: string[] = [];
    for (const tiempo of [ahora, ...tramos]) {
      if (!fechas.includes(this.diaDe(tiempo.fecha))) {
        fechas.push(this.diaDe(tiempo.fecha));
      }
    }

    return fechas.slice(0, 5).map((fecha, i) => {
      let suyos = tramos.filter((t) => this.diaDe(t.fecha) === fecha);
      if (suyos.length === 0) {
        suyos = [ahora];
      }
      const temperaturas = suyos.map((t) => t.temp);
      const lluvias = suyos.map((t) => t.probLluvia);
      // El icono y la descripcion del dia son los de la mitad del dia
      const medio = suyos[Math.floor(suyos.length / 2)];

      // Hoy (el primero) usa el indice UV de ahora y el resto el de su prevision
      let uv = ahora.uv;
      if (i > 0) {
        uv = this.uvDias().find((u) => this.diaDe(this.fecha(u.date, desfase)) === fecha)?.value;
      }

      return {
        fecha: new Date(fecha),
        min: Math.min(...temperaturas),
        max: Math.max(...temperaturas),
        probLluvia: Math.max(...lluvias),
        icono: medio.icono,
        descripcion: medio.descripcion,
        uv,
        tramos: suyos,
      };
    });
  }
}
