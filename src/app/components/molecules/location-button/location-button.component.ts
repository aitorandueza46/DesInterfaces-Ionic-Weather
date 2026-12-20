import { Component, input, output } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { locate } from 'ionicons/icons';

import { TraducirPipe } from '../../../pipes/traducir.pipe';

// MOLECULA: boton para usar la ubicacion actual
@Component({
  selector: 'app-location-button',
  imports: [IonButton, IonIcon, TraducirPipe],
  templateUrl: './location-button.component.html',
})
export class LocationButtonComponent {
  deshabilitado = input(false);
  pulsado = output<void>();

  constructor() {
    addIcons({ locate });
  }
}
