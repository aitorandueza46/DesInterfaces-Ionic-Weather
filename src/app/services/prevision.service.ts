import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment';
import type {
  Ciudad,
  Dia,
  Prevision,
  RespForecast,
  RespForecastItem,
  RespOneCall,
  RespOneCallBase,
  RespOneCallDia,
  Tiempo,
} from '../models/tiempo.model';
import { claveDia, msAKmh, msAKmhOpcional } from '../utils/tiempo.util';

import { IdiomaService } from './idioma.service';

const DIAS_PREVISION = 5;

@Injectable({
  providedIn: 'root',
})
export class PrevisionService {
  private http = inject(HttpClient);
  private idiomas = inject(IdiomaService);

  // Estado compartido entre pantallas (el mapa se centra en la ciudad elegida)
  ciudad = signal<Ciudad | null>(null);
  prevision = signal<Prevision | null>(null);
  cargando = signal(false);
  error = signal('');

  // Carga el tiempo de una ciudad y deja el resultado en las signals
  async cargar(ciudad: Ciudad): Promise<void> {
    this.cargando.set(true);
    this.error.set('');
    this.ciudad.set(ciudad);
    try {
      this.prevision.set(await this.obtener(ciudad));
    } catch (error) {
      this.prevision.set(null);
      this.error.set(this.claveDeError(error));
    } finally {
      this.cargando.set(false);
    }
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

  private async obtener(ciudad: Ciudad): Promise<Prevision> {
    const params = {
      lat: ciudad.lat,
      lon: ciudad.lon,
      units: 'metric',
      lang: this.idiomas.idioma(),
      appid: environment.apiKey,
    };

    // Forecast 5 dias / 3 horas (gratis): obligatoria
    const forecast = await firstValueFrom(
      this.http.get<RespForecast>(environment.apiUrl + '/data/2.5/forecast', { params }),
    );

    // One Call 3.0: da la hora a hora de hoy y el indice UV. Si falla seguimos sin ella
    let oneCall: RespOneCall | null;
    try {
      oneCall = await firstValueFrom(
        this.http.get<RespOneCall>(environment.apiUrl + '/data/3.0/onecall', {
          params: { ...params, exclude: 'minutely,alerts' },
        }),
      );
    } catch {
      oneCall = null;
    }

    return this.montar(ciudad, forecast, oneCall);
  }

  // Junta las dos respuestas en nuestro modelo
  private montar(ciudad: Ciudad, forecast: RespForecast, oneCall: RespOneCall | null): Prevision {
    let desfase = forecast.city.timezone;
    if (oneCall) {
      desfase = oneCall.timezone_offset;
    }

    const tramos3h = forecast.list.map((item) => this.deForecast(item, desfase));

    // Hoy, hora a hora (si hay One Call) y el actual
    let actual = tramos3h[0];
    let horasHoy = tramos3h;
    if (oneCall) {
      const probActual = oneCall.hourly[0].pop;
      actual = this.deOneCall(oneCall.current, probActual, desfase);
      horasHoy = oneCall.hourly.map((hora) => this.deOneCall(hora, hora.pop, desfase));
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

    const ciudadFinal = { ...ciudad };
    if (!ciudadFinal.pais) {
      ciudadFinal.pais = forecast.city.country;
    }

    return { ciudad: ciudadFinal, actual, dias, sinOneCall: oneCall === null };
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
    };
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
