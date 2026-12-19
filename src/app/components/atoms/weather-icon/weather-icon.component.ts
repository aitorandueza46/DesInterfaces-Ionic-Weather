import { Component, computed, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cloud, cloudy, cloudyNight, moon, partlySunny, rainy, snow, sunny, thunderstorm, water } from 'ionicons/icons';

import { iconoDe } from '../../../utils/tiempo.util';

// ATOMO: icono del estado del cielo (sol, nubes, lluvia, nieve...)
@Component({
  selector: 'app-weather-icon',
  imports: [IonIcon],
  template: `<ion-icon [name]="icono().nombre" [class]="'icono ' + icono().clase + ' ' + tamano()"></ion-icon>`,
  styles: `
    @use 'colores' as *;
    .icono {
      display: block;
    }
    .s {
      font-size: 28px;
    }
    .m {
      font-size: 44px;
    }
    .l {
      font-size: 88px;
    }
    .sol {
      color: $sol;
    }
    .nube {
      color: #8a9bb0;
    }
    .lluvia {
      color: $lluvia;
    }
    .nieve {
      color: $nieve;
    }
    .tormenta {
      color: $tormenta;
    }
    .niebla {
      color: #9aa7b5;
    }
  `,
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
