import { Injectable, signal } from '@angular/core';

import type { Ciudad } from '../models/tiempo.model';

const CLAVE_LUGARES = 'lugares';
const CLAVE_ULTIMA = 'ultimaCiudad';

// Lugares guardados (favoritos) y ultima ciudad vista. Todo se guarda en el dispositivo
@Injectable({
  providedIn: 'root',
})
export class LugaresService {
  guardados = signal<Ciudad[]>(this.leer(CLAVE_LUGARES, []));

  esGuardado(ciudad: Ciudad): boolean {
    return this.guardados().some((c) => this.mismoSitio(c, ciudad));
  }

  // Si esta guardado lo quita; si no, lo guarda
  alternar(ciudad: Ciudad): void {
    if (this.esGuardado(ciudad)) {
      this.guardados.update((lista) => lista.filter((c) => !this.mismoSitio(c, ciudad)));
    } else {
      this.guardados.update((lista) => [...lista, ciudad]);
    }
    localStorage.setItem(CLAVE_LUGARES, JSON.stringify(this.guardados()));
  }

  recordarUltima(ciudad: Ciudad): void {
    localStorage.setItem(CLAVE_ULTIMA, JSON.stringify(ciudad));
  }

  ultima(): Ciudad | null {
    return this.leer<Ciudad | null>(CLAVE_ULTIMA, null);
  }

  // Dos ciudades son la misma si estan a menos de ~1 km
  private mismoSitio(a: Ciudad, b: Ciudad): boolean {
    return Math.abs(a.lat - b.lat) < 0.01 && Math.abs(a.lon - b.lon) < 0.01;
  }

  private leer<T>(clave: string, porDefecto: T): T {
    const texto = localStorage.getItem(clave);
    if (!texto) {
      return porDefecto;
    }
    return JSON.parse(texto) as T;
  }
}
