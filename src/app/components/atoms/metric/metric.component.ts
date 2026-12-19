import { Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { compassOutline, rainyOutline, speedometerOutline, sunnyOutline, waterOutline } from 'ionicons/icons';

// ATOMO: un dato con su icono y su etiqueta (viento, lluvia, humedad...)
@Component({
  selector: 'app-metric',
  imports: [IonIcon],
  template: `
    <ion-icon [name]="icono()"></ion-icon>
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

  constructor() {
    addIcons({ compassOutline, rainyOutline, speedometerOutline, sunnyOutline, waterOutline });
  }
}
