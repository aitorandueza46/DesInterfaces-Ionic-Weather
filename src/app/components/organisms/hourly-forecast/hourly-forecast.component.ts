import { Component, input } from '@angular/core';

import type { Tiempo } from '../../../models/tiempo.model';
import { HourlyItemComponent } from '../../molecules/hourly-item/hourly-item.component';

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
    // getUTCDate devuelve el numero del dia del mes
    return lista[posicion].fecha.getUTCDate() !== lista[posicion - 1].fecha.getUTCDate();
  }
}
