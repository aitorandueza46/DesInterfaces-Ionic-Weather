import { Component, computed, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cloud, cloudy, cloudyNight, moon, partlySunny, rainy, snow, sunny, thunderstorm, water } from 'ionicons/icons';

// Primeras cifras del icono de OpenWeather -> [ionicon, color]
const ICONOS: Record<string, [string, string]> = {
  '01': ['sunny', 'sol'],
  '01n': ['moon', 'nube'],
  '02': ['partly-sunny', 'sol'],
  '02n': ['cloudy-night', 'nube'],
  '03': ['cloud', 'nube'],
  '04': ['cloudy', 'nube'],
  '09': ['rainy', 'lluvia'],
  '10': ['rainy', 'lluvia'],
  '11': ['thunderstorm', 'tormenta'],
  '13': ['snow', 'nieve'],
  '50': ['water', 'niebla'],
};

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

  icono = computed(() => {
    const codigo = this.codigo();
    const [nombre, clase] = ICONOS[codigo] ?? ICONOS[codigo.slice(0, 2)] ?? ICONOS['50'];
    return { nombre, clase };
  });

  constructor() {
    addIcons({ cloud, cloudy, cloudyNight, moon, partlySunny, rainy, snow, sunny, thunderstorm, water });
  }
}
