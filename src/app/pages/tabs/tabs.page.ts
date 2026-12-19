import { Component } from '@angular/core';
import { IonIcon, IonLabel, IonTabBar, IonTabButton, IonTabs } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { map, partlySunny } from 'ionicons/icons';

import { TraducirPipe } from '../../pipes/traducir.pipe';

// PAGINA contenedora: barra de pestanas Tiempo / Mapa
@Component({
  selector: 'app-tabs',
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, TraducirPipe],
  template: `
    <ion-tabs>
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="tiempo">
          <ion-icon name="partly-sunny"></ion-icon>
          <ion-label>{{ 'tab.tiempo' | traducir }}</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="mapa">
          <ion-icon name="map"></ion-icon>
          <ion-label>{{ 'tab.mapa' | traducir }}</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  `,
})
export class TabsPage {
  constructor() {
    addIcons({ map, partlySunny });
  }
}
