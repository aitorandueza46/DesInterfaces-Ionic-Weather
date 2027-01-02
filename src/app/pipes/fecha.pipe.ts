import type { PipeTransform } from '@angular/core';
import { Pipe, inject } from '@angular/core';

import { IdiomaService } from '../services/idioma.service';

export type FormatoFecha = 'hora' | 'dia' | 'diaCorto';

// Formatea las fechas (hora local de la ciudad, leidas en UTC) en el idioma actual
// {{ fecha | fecha: 'hora' }}  ->  14:00
@Pipe({
  name: 'fecha',
  pure: false,
})
export class FechaPipe implements PipeTransform {
  private idiomas = inject(IdiomaService);

  transform(fecha: Date, formato: FormatoFecha): string {
    const idioma = this.idiomas.idioma();
    // toLocaleTimeString y toLocaleDateString devuelven la fecha como texto en ese idioma.
    // timeZone: 'UTC' evita que le sume la hora del movil (ya va sumada la de la ciudad)
    if (formato === 'hora') {
      return fecha.toLocaleTimeString(idioma, { timeZone: 'UTC', hour: '2-digit', minute: '2-digit', hour12: false });
    }
    if (formato === 'diaCorto') {
      return fecha.toLocaleDateString(idioma, { timeZone: 'UTC', weekday: 'short' });
    }
    return fecha.toLocaleDateString(idioma, { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'short' });
  }
}
