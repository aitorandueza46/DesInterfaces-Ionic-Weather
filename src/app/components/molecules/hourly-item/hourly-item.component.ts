import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { rainyOutline, speedometerOutline } from 'ionicons/icons';

import type { Tiempo } from '../../../models/tiempo.model';
import { FechaPipe } from '../../../pipes/fecha.pipe';
import { TemperatureComponent } from '../../atoms/temperature/temperature.component';
import { WeatherIconComponent } from '../../atoms/weather-icon/weather-icon.component';

// MOLECULA: una hora (o un tramo de 3 h): hora, icono, temperatura, lluvia y viento
@Component({
  selector: 'app-hourly-item',
  imports: [DecimalPipe, IonIcon, FechaPipe, TemperatureComponent, WeatherIconComponent],
  template: `
    <small class="hora">{{ tiempo().fecha | fecha: 'hora' }}</small>
    <app-weather-icon [codigo]="tiempo().icono" tamano="m"></app-weather-icon>
    <app-temperature [valor]="tiempo().temp" tamano="m"></app-temperature>
    <small class="dato">
      <ion-icon name="rainy-outline"></ion-icon>
      {{ tiempo().probLluvia }}%
    </small>
    <small class="dato">
      <ion-icon name="speedometer-outline"></ion-icon>
      {{ tiempo().vientoKmh | number: '1.0-0' }} km/h
    </small>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      min-width: 78px;
      padding: 10px 6px;
      border-radius: 12px;
      background: rgba(var(--ion-color-primary-rgb), 0.08);
    }
    .hora {
      font-weight: 600;
    }
    .dato {
      opacity: 0.8;
      white-space: nowrap;
    }
  `,
})
export class HourlyItemComponent {
  tiempo = input.required<Tiempo>();

  constructor() {
    addIcons({ rainyOutline, speedometerOutline });
  }
}
