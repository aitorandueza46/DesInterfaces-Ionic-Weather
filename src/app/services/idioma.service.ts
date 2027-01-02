import { Injectable, signal } from '@angular/core';

import { TEXTOS } from '../i18n/textos';

@Injectable({
  providedIn: 'root',
})
export class IdiomaService {
  // 'es' o 'en'. La primera vez no hay nada guardado y se usa 'es'
  idioma = signal(localStorage.getItem('idioma') ?? 'es');

  // El texto de una clave en el idioma actual
  texto(clave: string): string {
    return TEXTOS[this.idioma()][clave] ?? clave;
  }

  cambiar(idioma: string): void {
    this.idioma.set(idioma);
    localStorage.setItem('idioma', idioma);
  }

  // Las fechas ya vienen con la hora de la ciudad; timeZone 'UTC' evita que se sume la del movil
  hora(fecha: Date): string {
    // Devuelve la hora como texto: "14:00"
    return fecha.toLocaleTimeString(this.idioma(), {
      timeZone: 'UTC',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  }

  dia(fecha: Date): string {
    // Devuelve la fecha como texto: "miércoles, 30 dic"
    return fecha.toLocaleDateString(this.idioma(), {
      timeZone: 'UTC',
      weekday: 'long',
      day: 'numeric',
      month: 'short',
    });
  }

  diaCorto(fecha: Date): string {
    // Devuelve el dia abreviado: "mié"
    return fecha.toLocaleDateString(this.idioma(), { timeZone: 'UTC', weekday: 'short' });
  }
}
