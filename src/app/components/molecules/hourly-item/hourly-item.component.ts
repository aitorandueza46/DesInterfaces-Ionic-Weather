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
    <small class="hora">
      {{ tiempo().fecha | fecha: 'hora' }}
      @if (cambioDia()) {
        <em>{{ tiempo().fecha | fecha: 'diaCorto' }}</em>
      }
    </small>
    <app-weather-icon [codigo]="tiempo().icono" tamano="m"></app-weather-icon>
    <app-temperature [valor]="tiempo().temp" tamano="m"></app-temperature>
    <small class="dato">
      <ion-icon name="rainy-outline"></ion-icon>
      {{ tiempo().probLluvia }}%
    </small>
    @if (!compacto()) {
      <small class="dato">
        <ion-icon name="speedometer-outline"></ion-icon>
        {{ tiempo().vientoKmh | number: '1.0-0' }} km/h
      </small>
    }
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
    :host(.compacto) {
      padding: 8px 6px;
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
    /* Anchos fijos para que las columnas no se muevan segun la cifra (5 km/h o 14 km/h) */
    :host(.lista) .dato {
      min-width: 62px;
    }
    :host(.lista) .hora {
      width: 48px;
    }
    .hora {
      font-weight: 600;
    }
    em {
      display: block;
      font-style: normal;
      font-weight: 400;
      font-size: 0.75em;
      opacity: 0.7;
      text-transform: capitalize;
    }
    .dato {
      opacity: 0.8;
      white-space: nowrap;
    }
  `,
  host: { '[class.lista]': 'lista()', '[class.compacto]': 'compacto()' },
})
export class HourlyItemComponent {
  tiempo = input.required<Tiempo>();
  // En modo lista cada hora es una fila (ordenador)
  lista = input(false);
  // El primer tramo de un dia nuevo lleva el nombre del dia
  cambioDia = input(false);
  // Version baja: sin la linea del viento
  compacto = input(false);

  constructor() {
    addIcons({ rainyOutline, speedometerOutline });
  }
}
