import { Component, computed, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  compassOutline,
  navigateOutline,
  rainyOutline,
  speedometerOutline,
  sunnyOutline,
  waterOutline,
} from 'ionicons/icons';

// ATOMO: un dato con su icono y su etiqueta (viento, lluvia, humedad...)
@Component({
  selector: 'app-metric',
  imports: [IonIcon],
  templateUrl: './metric.component.html',
  styleUrl: './metric.component.scss',
})
export class MetricComponent {
  icono = input.required<string>();
  etiqueta = input.required<string>();
  // Grados para girar el icono (la flecha del viento)
  giro = input<number | null>(null);

  rotacion = computed(() => {
    const grados = this.giro();
    if (grados === null) {
      return '';
    }
    return 'rotate(' + grados + 'deg)';
  });

  constructor() {
    addIcons({ compassOutline, navigateOutline, rainyOutline, speedometerOutline, sunnyOutline, waterOutline });
  }
}
