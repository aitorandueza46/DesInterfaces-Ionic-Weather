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
  templateUrl: './panel-lugares.component.html',
  styleUrl: './panel-lugares.component.scss',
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
