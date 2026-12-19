import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment';
import type { Ciudad, RespGeo } from '../models/tiempo.model';

// Geocoding API de OpenWeather: nombre de ciudad <-> coordenadas
@Injectable({
  providedIn: 'root',
})
export class GeocodingService {
  private http = inject(HttpClient);

  // "Pamplona" -> hasta 5 ciudades con sus coordenadas
  async buscar(texto: string): Promise<Ciudad[]> {
    const respuesta = await firstValueFrom(
      this.http.get<RespGeo[]>(environment.apiUrl + '/geo/1.0/direct', {
        params: { q: texto, limit: 5, appid: environment.apiKey },
      }),
    );
    return respuesta.map((lugar) => this.aCiudad(lugar));
  }

  // Coordenadas -> nombre del sitio (para "mi ubicacion")
  async nombreDe(lat: number, lon: number): Promise<Ciudad> {
    const respuesta = await firstValueFrom(
      this.http.get<RespGeo[]>(environment.apiUrl + '/geo/1.0/reverse', {
        params: { lat, lon, limit: 1, appid: environment.apiKey },
      }),
    );
    if (respuesta.length === 0) {
      return { nombre: lat.toFixed(2) + ', ' + lon.toFixed(2), pais: '', lat, lon };
    }
    const ciudad = this.aCiudad(respuesta[0]);
    // Se conservan las coordenadas exactas del usuario
    ciudad.lat = lat;
    ciudad.lon = lon;
    return ciudad;
  }

  private aCiudad(lugar: RespGeo): Ciudad {
    return {
      nombre: lugar.name,
      pais: lugar.country,
      region: lugar.state,
      lat: lugar.lat,
      lon: lugar.lon,
    };
  }
}
