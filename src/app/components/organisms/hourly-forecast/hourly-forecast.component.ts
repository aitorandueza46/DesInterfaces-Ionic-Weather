import { Component, input } from '@angular/core';

import type { Tiempo } from '../../../models/tiempo.model';
import { HourlyItemComponent } from '../../molecules/hourly-item/hourly-item.component';

// ORGANISMO: fila con scroll horizontal de horas (o tramos de 3 horas)
@Component({
  selector: 'app-hourly-forecast',
  imports: [HourlyItemComponent],
  template: `
    <div class="fila" [class.columna]="lista()">
      @for (tramo of tramos(); track tramo.fecha.getTime()) {
        <app-hourly-item [tiempo]="tramo" [lista]="lista()"></app-hourly-item>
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
}
