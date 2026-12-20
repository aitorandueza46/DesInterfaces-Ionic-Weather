import { Component, input } from '@angular/core';

import type { Tiempo } from '../../../models/tiempo.model';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { HourlyForecastComponent } from '../hourly-forecast/hourly-forecast.component';

// ORGANISMO: las proximas horas. Fila en el movil y lista en el ordenador
@Component({
  selector: 'app-proximas-horas',
  imports: [HourlyForecastComponent, TraducirPipe],
  templateUrl: './proximas-horas.component.html',
  styleUrl: './proximas-horas.component.scss',
})
export class ProximasHorasComponent {
  tramos = input.required<Tiempo[]>();
}
