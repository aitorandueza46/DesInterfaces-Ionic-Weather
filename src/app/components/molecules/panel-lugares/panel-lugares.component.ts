import { Component, input, output } from '@angular/core';
import { IonButton, IonIcon, IonItem, IonLabel, IonList, IonListHeader } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { star } from 'ionicons/icons';

import type { Ciudad } from '../../../models/tiempo.model';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { StatusMessageComponent } from '../../atoms/status-message/status-message.component';
import { CityListComponent } from '../city-list/city-list.component';
import { LocationButtonComponent } from '../location-button/location-button.component';
import { SearchFormComponent } from '../search-form/search-form.component';

// MOLECULA: elegir sitio. Buscar una ciudad, usar mi ubicacion o ir a un lugar guardado
@Component({
  selector: 'app-panel-lugares',
  imports: [
    IonList,
    IonListHeader,
    IonItem,
    IonLabel,
    IonButton,
    IonIcon,
    TraducirPipe,
    SearchFormComponent,
    LocationButtonComponent,
    CityListComponent,
    StatusMessageComponent,
  ],
  template: `
    <app-search-form [deshabilitado]="ocupado()" (buscar)="buscar.emit($event)"></app-search-form>
    <app-location-button [deshabilitado]="ocupado()" (pulsado)="ubicacion.emit()"></app-location-button>

    @if (error()) {
      <app-status-message tipo="error" [texto]="error() | traducir"></app-status-message>
    }
    @if (candidatas().length > 0) {
      <app-city-list [ciudades]="candidatas()" (elegida)="elegida.emit($event)"></app-city-list>
    }

    <ion-list>
      <ion-list-header>{{ 'lugares.guardados' | traducir }}</ion-list-header>
      @for (ciudad of guardados(); track $index) {
        <ion-item>
          <ion-label class="sitio" (click)="elegida.emit(ciudad)">
            <h3>{{ ciudad.nombre }}</h3>
            <p>{{ ciudad.region }} {{ ciudad.pais }}</p>
          </ion-label>
          <ion-button slot="end" fill="clear" (click)="quitar.emit(ciudad)">
            <ion-icon slot="icon-only" name="star"></ion-icon>
          </ion-button>
        </ion-item>
      } @empty {
        <app-status-message tipo="info" [texto]="'lugares.vacio' | traducir"></app-status-message>
      }
    </ion-list>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 16px;
    }
    .sitio {
      cursor: pointer;
    }
  `,
})
export class PanelLugaresComponent {
  guardados = input.required<Ciudad[]>();
  candidatas = input<Ciudad[]>([]);
  error = input('');
  ocupado = input(false);

  buscar = output<string>();
  ubicacion = output<void>();
  elegida = output<Ciudad>();
  quitar = output<Ciudad>();

  constructor() {
    addIcons({ star });
  }
}
