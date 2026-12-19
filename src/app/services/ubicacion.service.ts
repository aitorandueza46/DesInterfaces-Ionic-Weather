import { Injectable, inject } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';

import type { Ciudad } from '../models/tiempo.model';

import { GeocodingService } from './geocoding.service';

// Localizacion actual del dispositivo (navegador o Android con Capacitor)
@Injectable({
  providedIn: 'root',
})
export class UbicacionService {
  private geocoding = inject(GeocodingService);

  async obtener(): Promise<Ciudad> {
    const posicion = await Geolocation.getCurrentPosition({
      enableHighAccuracy: false,
      timeout: 15000,
    });
    return this.geocoding.nombreDe(posicion.coords.latitude, posicion.coords.longitude);
  }
}
