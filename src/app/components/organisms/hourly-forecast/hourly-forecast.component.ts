import { Component, input } from '@angular/core';

import type { Tiempo } from '../../../models/tiempo.model';
import { claveDia } from '../../../utils/tiempo.util';
import { HourlyItemComponent } from '../../molecules/hourly-item/hourly-item.component';

// ORGANISMO: fila con scroll horizontal de horas (o tramos de 3 horas)
@Component({
  selector: 'app-hourly-forecast',
  imports: [HourlyItemComponent],
  template: `
    <div class="fila" [class.columna]="lista()">
      @for (tramo of tramos(); track tramo.fecha.getTime(); let posicion = $index) {
        <app-hourly-item
          [tiempo]="tramo"
          [lista]="lista()"
          [cambioDia]="cambiaDia(posicion)"
          [compacto]="compacto()"
        ></app-hourly-item>
      }
    </div>
  `,
  styles: `
    .fila {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding: 8px 0 12px;
    }
    app-hourly-item {
      flex: 1 0 78px;
    }
    .columna app-hourly-item {
      flex: none;
    }
    .columna {
      flex-direction: column;
      overflow-x: visible;
      gap: 0;
      padding: 0;
    }
  `,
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
