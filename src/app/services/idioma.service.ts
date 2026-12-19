import { Injectable, signal } from '@angular/core';

import type { Idioma } from '../i18n/textos';
import { IDIOMAS, TEXTOS } from '../i18n/textos';

const CLAVE_GUARDADA = 'idioma';

@Injectable({
  providedIn: 'root',
})
export class IdiomaService {
  idioma = signal<Idioma>(this.idiomaInicial());

  // Devuelve el texto de una clave en el idioma actual.
  // Los {{valor}} del texto se sustituyen por los parametros.
  t(clave: string, parametros?: Record<string, string | number>): string {
    let texto = TEXTOS[this.idioma()][clave];
    if (!texto) {
      return clave;
    }
    if (parametros) {
      for (const nombre of Object.keys(parametros)) {
        texto = texto.replace('{{' + nombre + '}}', String(parametros[nombre]));
      }
    }
    return texto;
  }

  cambiar(idioma: Idioma): void {
    this.idioma.set(idioma);
    localStorage.setItem(CLAVE_GUARDADA, idioma);
    document.documentElement.lang = idioma;
  }

  private idiomaInicial(): Idioma {
    const guardado = localStorage.getItem(CLAVE_GUARDADA) as Idioma | null;
    if (guardado && IDIOMAS.includes(guardado)) {
      return guardado;
    }
    if (navigator.language.startsWith('en')) {
      return 'en';
    }
    return 'es';
  }
}
