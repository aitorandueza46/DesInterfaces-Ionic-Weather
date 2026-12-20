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
  templateUrl: './city-list.component.html',
})
export class CityListComponent {
  ciudades = input.required<Ciudad[]>();
  elegida = output<Ciudad>();

  constructor() {
    addIcons({ locationOutline });
  }
}
