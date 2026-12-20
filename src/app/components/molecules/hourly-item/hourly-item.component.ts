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
  templateUrl: './hourly-item.component.html',
  styleUrl: './hourly-item.component.scss',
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
