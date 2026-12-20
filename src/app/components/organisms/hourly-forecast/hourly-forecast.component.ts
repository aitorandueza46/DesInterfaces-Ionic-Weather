import { Component, input } from '@angular/core';

import type { Tiempo } from '../../../models/tiempo.model';
import { claveDia } from '../../../utils/tiempo.util';
import { HourlyItemComponent } from '../../molecules/hourly-item/hourly-item.component';

// ORGANISMO: fila con scroll horizontal de horas (o tramos de 3 horas)
@Component({
  selector: 'app-hourly-forecast',
  imports: [HourlyItemComponent],
  templateUrl: './hourly-forecast.component.html',
  styleUrl: './hourly-forecast.component.scss',
})
export class HourlyForecastComponent {
  tramos = input.required<Tiempo[]>();
  lista = input(false);
  compacto = input(false);

  // true si este tramo es de otro dia que el anterior
  cambiaDia(posicion: number): boolean {
    if (posicion === 0) {
      return false;
    }
    const lista = this.tramos();
    return claveDia(lista[posicion].fecha) !== claveDia(lista[posicion - 1].fecha);
  }
}
