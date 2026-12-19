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
      background: var(--tile, rgba(var(--ion-color-primary-rgb), 0.08));
    }
    :host(.lista) {
      flex-direction: row;
      justify-content: space-between;
      width: 100%;
      min-width: 0;
      padding: 4px 6px;
      background: transparent;
      border-bottom: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 0;
    }
    :host(.lista) .hora {
      width: 48px;
    }
    .hora {
      font-weight: 600;
    }
    .dato {
      opacity: 0.8;
      white-space: nowrap;
    }
  `,
  host: { '[class.lista]': 'lista()' },
})
export class HourlyItemComponent {
  tiempo = input.required<Tiempo>();
  // En modo lista cada hora es una fila (ordenador)
  lista = input(false);

  constructor() {
    addIcons({ rainyOutline, speedometerOutline });
  }
}
