import { Component, input } from '@angular/core';
import { IonIcon, IonSpinner } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { alertCircleOutline, informationCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-status-message',
  imports: [IonIcon, IonSpinner],
  templateUrl: './status-message.component.html',
  styleUrl: './status-message.component.scss',
  // host: pone en la etiqueta <app-status-message> la clase cargando, error o info
  host: { '[class]': 'tipo()' },
})
export class StatusMessageComponent {
  tipo = input<'cargando' | 'error' | 'info'>('info');
  texto = input.required<string>();

  constructor() {
    addIcons({ alertCircleOutline, informationCircleOutline });
  }
}
