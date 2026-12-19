import { Component, input } from '@angular/core';
import { IonIcon, IonSpinner } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { alertCircleOutline, informationCircleOutline } from 'ionicons/icons';

// ATOMO: mensaje de estado (cargando, error o informacion)
@Component({
  selector: 'app-status-message',
  imports: [IonIcon, IonSpinner],
  template: `
    @if (tipo() === 'cargando') {
      <ion-spinner name="dots"></ion-spinner>
    }
    @if (tipo() === 'error') {
      <ion-icon name="alert-circle-outline"></ion-icon>
    }
    @if (tipo() === 'info') {
      <ion-icon name="information-circle-outline"></ion-icon>
    }
    <span>{{ texto() }}</span>
  `,
  styles: `
    @use 'mixins' as *;
    :host {
      @include fila(8px);
      justify-content: center;
      padding: 16px;
      text-align: center;
      opacity: 0.85;
    }
    :host(.error) {
      color: var(--ion-color-danger);
      opacity: 1;
    }
    ion-icon {
      font-size: 22px;
      flex-shrink: 0;
    }
  `,
  host: { '[class]': 'tipo()' },
})
export class StatusMessageComponent {
  tipo = input<'cargando' | 'error' | 'info'>('info');
  texto = input.required<string>();

  constructor() {
    addIcons({ alertCircleOutline, informationCircleOutline });
  }
}
