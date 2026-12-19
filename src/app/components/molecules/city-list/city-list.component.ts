import { Component, input, output } from '@angular/core';
import { IonIcon, IonItem, IonLabel, IonList, IonListHeader } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { locationOutline } from 'ionicons/icons';

import type { Ciudad } from '../../../models/tiempo.model';
import { TraducirPipe } from '../../../pipes/traducir.pipe';

// MOLECULA: lista de ciudades parecidas para elegir una
@Component({
  selector: 'app-city-list',
  imports: [IonList, IonListHeader, IonItem, IonLabel, IonIcon, TraducirPipe],
  template: `
    <ion-list>
      <ion-list-header>{{ 'resultados.titulo' | traducir }}</ion-list-header>
      @for (ciudad of ciudades(); track $index) {
        <ion-item button (click)="elegida.emit(ciudad)">
          <ion-icon slot="start" name="location-outline"></ion-icon>
          <ion-label>
            <h3>{{ ciudad.nombre }}</h3>
            <p>{{ ciudad.region }} {{ ciudad.pais }}</p>
          </ion-label>
        </ion-item>
      }
    </ion-list>
  `,
})
export class CityListComponent {
  ciudades = input.required<Ciudad[]>();
  elegida = output<Ciudad>();

  constructor() {
    addIcons({ locationOutline });
  }
}
