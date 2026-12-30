import { Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { navigateOutline, rainyOutline, sunnyOutline, waterOutline } from 'ionicons/icons';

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

  constructor() {
    addIcons({ navigateOutline, rainyOutline, sunnyOutline, waterOutline });
  }
}
