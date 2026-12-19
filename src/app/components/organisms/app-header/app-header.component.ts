import { Component, input } from '@angular/core';
import { IonHeader, IonIcon, IonTitle, IonToolbar, IonButtons } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { partlySunny } from 'ionicons/icons';

import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { LanguageSelectorComponent } from '../../molecules/language-selector/language-selector.component';

// ORGANISMO: cabecera con el titulo y el selector de idioma
@Component({
  selector: 'app-header',
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonIcon, TraducirPipe, LanguageSelectorComponent],
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.scss',
})
export class AppHeaderComponent {
  // Si no se indica, se muestra el nombre de la app
  titulo = input('app.titulo');

  constructor() {
    addIcons({ partlySunny });
  }
}
