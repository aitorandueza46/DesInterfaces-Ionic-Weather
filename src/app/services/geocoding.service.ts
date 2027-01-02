import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import type { Ciudad } from '../models/tiempo.model';

const URL = environment.apiUrl + '/geo/1.0/';

@Injectable({
  providedIn: 'root',
})
export class GeocodingService {
  private http = inject(HttpClient);

  // "Pamplona" -> hasta 5 ciudades. get prepara la peticion; se lanza al hacer subscribe
  buscar(texto: string): Observable<any[]> {
    const params = { q: texto, limit: 5, appid: environment.apiKey };
    return this.http.get<any[]>(URL + 'direct', { params });
  }

  // Unas coordenadas -> la ciudad que hay ahi
  porCoordenadas(lat: number, lon: number): Observable<any[]> {
    const params = { lat, lon, appid: environment.apiKey };
    return this.http.get<any[]>(URL + 'reverse', { params });
  }

  // Cambia los nombres de la API por los nuestros
  aCiudad(dato: any): Ciudad {
    return { nombre: dato.name, pais: dato.country, region: dato.state, lat: dato.lat, lon: dato.lon };
  }
}
