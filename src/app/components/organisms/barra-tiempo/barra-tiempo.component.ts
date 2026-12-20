import { Component, input, output } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronDown, location, map, settingsSharp, star, starOutline } from 'ionicons/icons';

import { TraducirPipe } from '../../../pipes/traducir.pipe';

// ORGANISMO: barra de arriba: lugar, guardar en favoritos, mapa y ajustes
@Component({
  selector: 'app-barra-tiempo',
  imports: [IonIcon, TraducirPipe],
  templateUrl: './barra-tiempo.component.html',
  styleUrl: './barra-tiempo.component.scss',
})
export class BarraTiempoComponent {
  lugar = input.required<string>();
  hayCiudad = input(false);
  iconoEstrella = input('star-outline');

  abrirLugares = output();
  guardar = output();
  abrirMapa = output();
  abrirAjustes = output();

  constructor() {
    addIcons({ chevronDown, location, map, settingsSharp, star, starOutline });
  }
}
