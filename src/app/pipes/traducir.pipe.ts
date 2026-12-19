import type { PipeTransform } from '@angular/core';
import { Pipe, inject } from '@angular/core';

import { IdiomaService } from '../services/idioma.service';

// {{ 'clave' | traducir }}  o  {{ 'clave' | traducir: { valor: 3 } }}
// No es "pure" para que el texto cambie al cambiar de idioma.
@Pipe({
  name: 'traducir',
  pure: false,
})
export class TraducirPipe implements PipeTransform {
  private idiomas = inject(IdiomaService);

  transform(clave: string, parametros?: Record<string, string | number>): string {
    return this.idiomas.t(clave, parametros);
  }
}
