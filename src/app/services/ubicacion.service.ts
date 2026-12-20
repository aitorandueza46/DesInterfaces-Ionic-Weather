import { Injectable, inject } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';
import type { Observable } from 'rxjs';
import { from, switchMap } from 'rxjs';

import type { Ciudad } from '../models/tiempo.model';

import { GeocodingService } from './geocoding.service';

// Localizacion actual del dispositivo (navegador o Android con Capacitor)
@Injectable({
  providedIn: 'root',
})
export class UbicacionService {
  private geocoding = inject(GeocodingService);

  obtener(): Observable<Ciudad> {
    const posicion = Geolocation.getCurrentPosition({
      enableHighAccuracy: false,
      timeout: 15000,
    });
    return from(posicion).pipe(
      switchMap((datos) => this.geocoding.nombreDe(datos.coords.latitude, datos.coords.longitude)),
    );
  }
}
