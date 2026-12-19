import { Injectable, signal } from '@angular/core';

export type AspectoPokemon = 'arte' | 'pixel';

const CLAVE = 'ajustes';

interface AjustesGuardados {
  aspecto: AspectoPokemon;
  animaciones: boolean;
  abrirConUbicacion: boolean;
}

// Ajustes de la app (se guardan en el dispositivo)
@Injectable({
  providedIn: 'root',
})
export class AjustesService {
  aspecto = signal<AspectoPokemon>('arte');
  animaciones = signal(true);
  abrirConUbicacion = signal(false);

  constructor() {
    const texto = localStorage.getItem(CLAVE);
    if (texto) {
      const guardados = JSON.parse(texto) as AjustesGuardados;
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

  private guardar(): void {
    const datos: AjustesGuardados = {
      aspecto: this.aspecto(),
      animaciones: this.animaciones(),
      abrirConUbicacion: this.abrirConUbicacion(),
    };
    localStorage.setItem(CLAVE, JSON.stringify(datos));
  }
}
