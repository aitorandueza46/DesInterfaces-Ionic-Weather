import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';
import type { Observable } from 'rxjs';
import { firstValueFrom, map } from 'rxjs';

import { environment } from '../../environments/environment';
import type { Ciudad } from '../models/tiempo.model';

const URL = environment.apiUrl + '/geo/1.0/';

@Injectable({
  providedIn: 'root',
})
export class GeocodingService {
  private http = inject(HttpClient);

  // "Pamplona" -> hasta 5 ciudades con sus coordenadas
  buscar(texto: string): Observable<Ciudad[]> {
    const params = { q: texto, limit: 5, appid: environment.apiKey };
    // pipe + map transforman la respuesta: devuelve la lista convertida a Ciudad
    return this.http.get<any[]>(URL + 'direct', { params }).pipe(map((lista) => lista.map((l) => this.aCiudad(l))));
  }

  // La ciudad donde esta el movil
  // async devuelve una promesa; await espera a que llegue el resultado
  async miUbicacion(): Promise<Ciudad> {
    const posicion = await Geolocation.getCurrentPosition();

    const lat = posicion.coords.latitude;
    const lon = posicion.coords.longitude;
    const params = { lat, lon, appid: environment.apiKey };
    // firstValueFrom convierte la peticion en una promesa para poder usar await
    const lista = await firstValueFrom(this.http.get<any[]>(URL + 'reverse', { params }));
    const ciudad = this.aCiudad(lista[0]);
    // Nos quedamos con las coordenadas exactas del movil
    ciudad.lat = lat;
    ciudad.lon = lon;
    return ciudad;
  }

  private aCiudad(l: any): Ciudad {
    return { nombre: l.name, pais: l.country, region: l.state, lat: l.lat, lon: l.lon };
  }
}
