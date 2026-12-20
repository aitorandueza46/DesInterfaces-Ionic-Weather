import { Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { sparkles } from 'ionicons/icons';

import type { Prevision } from '../../../models/tiempo.model';
import { FechaPipe } from '../../../pipes/fecha.pipe';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { TemperatureComponent } from '../../atoms/temperature/temperature.component';

// ORGANISMO: lo principal del tiempo de ahora: hora, temperatura, maxima y minima y el "animo" del clima
@Component({
  selector: 'app-hero-tiempo',
  imports: [IonIcon, FechaPipe, TraducirPipe, TemperatureComponent],
  templateUrl: './hero-tiempo.component.html',
  styleUrl: './hero-tiempo.component.scss',
})
export class HeroTiempoComponent {
  prevision = input<Prevision | null>(null);
  // Sentimiento y frase del clima ("Calma", "Un dia para quedarse dentro...")
  animo = input('');
  frase = input('');

  constructor() {
    addIcons({ sparkles });
  }

  // 7.4 -> "7°" (y nunca "-0°")
  grados(valor: number): string {
    return (Math.round(valor) || 0) + '°';
  }
}
