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
  template: `
    <ion-icon [name]="icono()" [style.transform]="rotacion()"></ion-icon>
    <div>
      <small>{{ etiqueta() }}</small>
      <strong><ng-content></ng-content></strong>
    </div>
  `,
  styles: `
    @use 'mixins' as *;
    :host {
      @include fila(10px);
    }
    ion-icon {
      font-size: 24px;
      transition: transform 0.6s ease;
      color: var(--acento, var(--ion-color-primary));
    }
    div {
      display: flex;
      flex-direction: column;
    }
    small {
      opacity: 0.7;
    }
  `,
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
