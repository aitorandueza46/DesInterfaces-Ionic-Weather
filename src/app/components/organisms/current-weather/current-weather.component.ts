import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';

import type { Ciudad, Tiempo } from '../../../models/tiempo.model';
import { FechaPipe } from '../../../pipes/fecha.pipe';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { TemperatureComponent } from '../../atoms/temperature/temperature.component';
import { WeatherIconComponent } from '../../atoms/weather-icon/weather-icon.component';
import { CurrentMetricsComponent } from '../../molecules/current-metrics/current-metrics.component';

// ORGANISMO: tarjeta con el tiempo actual de la ciudad
@Component({
  selector: 'app-current-weather',
  imports: [
    DecimalPipe,
    FechaPipe,
    TraducirPipe,
    TemperatureComponent,
    WeatherIconComponent,
    CurrentMetricsComponent,
  ],
  templateUrl: './current-weather.component.html',
  styleUrl: './current-weather.component.scss',
})
export class CurrentWeatherComponent {
  ciudad = input.required<Ciudad>();
  actual = input.required<Tiempo>();
}
