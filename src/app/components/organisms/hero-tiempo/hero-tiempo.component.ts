import { Component, computed, inject } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { sparkles } from 'ionicons/icons';

import { FechaPipe } from '../../../pipes/fecha.pipe';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { PrevisionService } from '../../../services/prevision.service';
import { TemperatureComponent } from '../../atoms/temperature/temperature.component';

@Component({
  selector: 'app-hero-tiempo',
  imports: [IonIcon, FechaPipe, TraducirPipe, TemperatureComponent],
  templateUrl: './hero-tiempo.component.html',
  styleUrl: './hero-tiempo.component.scss',
})
export class HeroTiempoComponent {
  private previsiones = inject(PrevisionService);
  prevision = this.previsiones.prevision;
  // Sentimiento y frase del clima ("Calma", "Un dia para quedarse dentro...")
  animo = computed(() => this.previsiones.textos()[1]);
  frase = computed(() => this.previsiones.textos()[2]);

  constructor() {
    addIcons({ sparkles });
  }

  // 7.4 -> "7°" (y nunca "-0°")
  grados(valor: number): string {
    return (Math.round(valor) || 0) + '°';
  }
}
