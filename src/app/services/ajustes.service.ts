import { Injectable, signal } from '@angular/core';

import type { Ciudad } from '../models/tiempo.model';

// La primera vez la app abre en Pamplona, que ya viene guardada como favorita
const PAMPLONA: Ciudad = { nombre: 'Pamplona', pais: 'ES', region: 'Navarre', lat: 42.8182, lon: -1.6432 };

// Ajustes, favoritos y ultima ciudad. Todo se guarda en el dispositivo.
// @Injectable: es un servicio. providedIn 'root': una sola copia para toda la app
@Injectable({
  providedIn: 'root',
})
export class AjustesService {
  // ?? devuelve lo de la derecha si todavia no hay nada guardado
  private guardado = this.leer('ajustes') ?? {};

  aspecto = signal<string>(this.guardado.aspecto ?? 'arte'); // 'arte' o 'pixel'
  animaciones = signal<boolean>(this.guardado.animaciones ?? true);
  abrirConUbicacion = signal<boolean>(this.guardado.abrirConUbicacion ?? false);
  guardados = signal<Ciudad[]>(this.leer('lugares') ?? [PAMPLONA]);
  // La ventana de ajustes la abre la barra de arriba y la pinta la pagina
  ventanaAbierta = signal(false);

  cambiarAspecto(valor: string): void {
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
    for (const otra of this.guardados()) {
      if (this.mismoSitio(otra, ciudad)) {
        return true;
      }
    }
    return false;
  }

  // Si esta guardada la quita; si no, la guarda
  alternar(ciudad: Ciudad): void {
    const lista: Ciudad[] = [];
    for (const otra of this.guardados()) {
      if (!this.mismoSitio(otra, ciudad)) {
        lista.push(otra);
      }
    }
    if (!this.esGuardado(ciudad)) {
      lista.push(ciudad);
    }
    this.guardados.set(lista);
    // localStorage solo guarda texto: JSON.stringify convierte el objeto en texto
    localStorage.setItem('lugares', JSON.stringify(lista));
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

  // Devuelve lo guardado con esa clave, o null si no hay nada
  private leer(clave: string): any {
    const texto = localStorage.getItem(clave);
    if (texto === null) {
      return null;
    }
    // JSON.parse hace lo contrario que stringify: del texto saca el objeto
    return JSON.parse(texto);
  }
}
