import { Injectable, signal } from '@angular/core';

import type { Idioma } from '../i18n/textos';
import { TEXTOS } from '../i18n/textos';

@Injectable({
  providedIn: 'root',
})
export class IdiomaService {
  // getItem devuelve el idioma guardado, o null la primera vez
  idioma = signal((localStorage.getItem('idioma') ?? 'es') as Idioma);

  // El texto de una clave en el idioma actual
  t(clave: string): string {
    return TEXTOS[this.idioma()][clave] ?? clave;
  }

  cambiar(idioma: Idioma): void {
    this.idioma.set(idioma);
    localStorage.setItem('idioma', idioma);
  }
}
