import { Injectable, signal } from '@angular/core';

import type { Ciudad } from '../models/tiempo.model';

export type AspectoPokemon = 'arte' | 'pixel';

// La primera vez la app abre en Pamplona, que ya viene guardada como favorita
const PAMPLONA: Ciudad = { nombre: 'Pamplona', pais: 'ES', region: 'Navarre', lat: 42.8182, lon: -1.6432 };

// Ajustes, favoritos y ultima ciudad. Todo se guarda en el dispositivo
@Injectable({
  providedIn: 'root',
})
export class AjustesService {
  // ?? devuelve lo de la derecha si todavia no hay nada guardado
  private guardado = this.leer('ajustes') ?? {};

  aspecto = signal<AspectoPokemon>(this.guardado.aspecto ?? 'arte');
  animaciones = signal<boolean>(this.guardado.animaciones ?? true);
  abrirConUbicacion = signal<boolean>(this.guardado.abrirConUbicacion ?? false);
  guardados = signal<Ciudad[]>(this.leer('lugares') ?? [PAMPLONA]);
  // La ventana de ajustes la abre la barra de arriba y la pinta la pagina
  ventanaAbierta = signal(false);

  cambiarAspecto(valor: AspectoPokemon): void {
    this.aspecto.set(valor);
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
    // some devuelve true si alguna ciudad de la lista cumple la condicion
    return this.guardados().some((c) => this.mismoSitio(c, ciudad));
  }

  // Si esta guardado lo quita; si no, lo guarda
  alternar(ciudad: Ciudad): void {
    if (this.esGuardado(ciudad)) {
      // filter devuelve la lista sin esa ciudad
      this.guardados.update((lista) => lista.filter((c) => !this.mismoSitio(c, ciudad)));
    } else {
      // Devuelve una lista nueva: las que habia (...lista) y la ciudad
      this.guardados.update((lista) => [...lista, ciudad]);
    }
    // localStorage solo guarda texto: JSON.stringify devuelve el objeto como texto
    localStorage.setItem('lugares', JSON.stringify(this.guardados()));
  }

  recordarUltima(ciudad: Ciudad): void {
    localStorage.setItem('ultimaCiudad', JSON.stringify(ciudad));
  }

  ultima(): Ciudad {
    return this.leer('ultimaCiudad') ?? PAMPLONA;
  }

  private mismoSitio(a: Ciudad, b: Ciudad): boolean {
    return a.nombre === b.nombre && a.pais === b.pais && a.region === b.region;
  }

  private guardar(): void {
    const datos = {
      aspecto: this.aspecto(),
      animaciones: this.animaciones(),
      abrirConUbicacion: this.abrirConUbicacion(),
    };
    localStorage.setItem('ajustes', JSON.stringify(datos));
  }

  private leer(clave: string): any {
    // JSON.parse devuelve el objeto a partir del texto guardado (o null si no hay)
    return JSON.parse(localStorage.getItem(clave) ?? 'null');
  }
}
