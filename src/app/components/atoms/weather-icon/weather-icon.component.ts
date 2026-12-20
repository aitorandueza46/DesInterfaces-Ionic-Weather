import { Component, computed, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cloud, cloudy, cloudyNight, moon, partlySunny, rainy, snow, sunny, thunderstorm, water } from 'ionicons/icons';

import { iconoDe } from '../../../utils/tiempo.util';

// ATOMO: icono del estado del cielo (sol, nubes, lluvia, nieve...)
@Component({
  selector: 'app-weather-icon',
  imports: [IonIcon],
  templateUrl: './weather-icon.component.html',
  styleUrl: './weather-icon.component.scss',
})
export class WeatherIconComponent {
  // Codigo de OpenWeather: 01d, 10n...
  codigo = input.required<string>();
  tamano = input<'s' | 'm' | 'l'>('m');

  icono = computed(() => iconoDe(this.codigo()));

  constructor() {
    addIcons({ cloud, cloudy, cloudyNight, moon, partlySunny, rainy, snow, sunny, thunderstorm, water });
  }
}
