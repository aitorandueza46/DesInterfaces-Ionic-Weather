import { Injectable, signal } from '@angular/core';

import type { Ciudad } from '../models/tiempo.model';

export type AspectoPokemon = 'arte' | 'pixel';

const CLAVE_AJUSTES = 'ajustes';
const CLAVE_LUGARES = 'lugares';
const CLAVE_ULTIMA = 'ultimaCiudad';

// La primera vez la app abre en Pamplona, que ya viene guardada como favorita
const PAMPLONA: Ciudad = { nombre: 'Pamplona', pais: 'ES', region: 'Navarre', lat: 42.8182, lon: -1.6432 };

interface AjustesGuardados {
  aspecto: AspectoPokemon;
  animaciones: boolean;
  abrirConUbicacion: boolean;
}

// Ajustes, lugares favoritos y ultima ciudad vista. Todo se guarda en el dispositivo
@Injectable({
  providedIn: 'root',
})
export class AjustesService {
  aspecto = signal<AspectoPokemon>('arte');
  animaciones = signal(true);
  abrirConUbicacion = signal(false);
  // La ventana de ajustes la abre la barra de arriba y la pinta la pagina
  ventanaAbierta = signal(false);
  guardados = signal<Ciudad[]>(this.leer(CLAVE_LUGARES, [PAMPLONA]));

  constructor() {
    const guardados = this.leer<AjustesGuardados | null>(CLAVE_AJUSTES, null);
    if (guardados) {
      this.aspecto.set(guardados.aspecto);
      this.animaciones.set(guardados.animaciones);
      this.abrirConUbicacion.set(guardados.abrirConUbicacion);
    }
  }

  cambiarAspecto(aspecto: AspectoPokemon): void {
    this.aspecto.set(aspecto);
    this.guardar();
  }

  cambiarAnimaciones(valor: boolean): void {
    this.animaciones.set(valor);
    this.guardar();
  }

  cambiarAbrirConUbicacion(valor: boolean): void {
    this.abrirConUbicacion.set(valor);
    this.guardar();
  }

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

  ultima(): Ciudad {
    return this.leer(CLAVE_ULTIMA, PAMPLONA);
  }

  // Dos ciudades son la misma si estan a menos de ~1 km
  private mismoSitio(a: Ciudad, b: Ciudad): boolean {
    return Math.abs(a.lat - b.lat) < 0.01 && Math.abs(a.lon - b.lon) < 0.01;
  }

  private guardar(): void {
    const datos: AjustesGuardados = {
      aspecto: this.aspecto(),
      animaciones: this.animaciones(),
      abrirConUbicacion: this.abrirConUbicacion(),
    };
    localStorage.setItem(CLAVE_AJUSTES, JSON.stringify(datos));
  }

  private leer<T>(clave: string, porDefecto: T): T {
    const texto = localStorage.getItem(clave);
    if (!texto) {
      return porDefecto;
    }
    return JSON.parse(texto) as T;
  }
}
