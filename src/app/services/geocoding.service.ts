import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';
import type { Observable } from 'rxjs';
import { from, map, switchMap } from 'rxjs';

import { environment } from '../../environments/environment';
import type { Ciudad, RespGeo } from '../models/tiempo.model';

// Geocoding API de OpenWeather: nombre de ciudad <-> coordenadas
@Injectable({
  providedIn: 'root',
})
export class GeocodingService {
  private http = inject(HttpClient);

  // "Pamplona" -> hasta 5 ciudades con sus coordenadas
  buscar(texto: string): Observable<Ciudad[]> {
    return this.http
      .get<RespGeo[]>(environment.apiUrl + '/geo/1.0/direct', {
        params: { q: texto, limit: 5, appid: environment.apiKey },
      })
      .pipe(map((lugares) => lugares.map((lugar) => this.aCiudad(lugar))));
  }

  // Donde esta el dispositivo (navegador o Android con Capacitor) y como se llama ese sitio
  miUbicacion(): Observable<Ciudad> {
    const posicion = Geolocation.getCurrentPosition({ enableHighAccuracy: false, timeout: 15000 });
    return from(posicion).pipe(switchMap((datos) => this.nombreDe(datos.coords.latitude, datos.coords.longitude)));
  }

  // Coordenadas -> nombre del sitio
  private nombreDe(lat: number, lon: number): Observable<Ciudad> {
    return this.http
      .get<RespGeo[]>(environment.apiUrl + '/geo/1.0/reverse', {
        params: { lat, lon, limit: 1, appid: environment.apiKey },
      })
      .pipe(map((lugares) => this.ciudadDeCoordenadas(lugares, lat, lon)));
  }

  private ciudadDeCoordenadas(lugares: RespGeo[], lat: number, lon: number): Ciudad {
    if (lugares.length === 0) {
      return { nombre: lat.toFixed(2) + ', ' + lon.toFixed(2), pais: '', lat, lon };
    }
    const ciudad = this.aCiudad(lugares[0]);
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
