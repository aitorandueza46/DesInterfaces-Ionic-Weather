import { Component, input, output } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { locate } from 'ionicons/icons';

import { TraducirPipe } from '../../../pipes/traducir.pipe';

// MOLECULA: boton para usar la ubicacion actual
@Component({
  selector: 'app-location-button',
  imports: [IonButton, IonIcon, TraducirPipe],
  template: `
    <ion-button fill="outline" expand="block" [disabled]="deshabilitado()" (click)="pulsado.emit()">
      <ion-icon slot="start" name="locate"></ion-icon>
      {{ 'ubicacion.boton' | traducir }}
    </ion-button>
  `,
})
export class LocationButtonComponent {
  deshabilitado = input(false);
  pulsado = output<void>();

  constructor() {
    addIcons({ locate });
  }
}
