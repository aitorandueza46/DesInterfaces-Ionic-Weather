import { Component, input, output } from '@angular/core';
import { IonButton, IonButtons, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

import { TraducirPipe } from '../../../pipes/traducir.pipe';

@Component({
  selector: 'app-cabecera-ventana',
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, TraducirPipe],
  templateUrl: './cabecera-ventana.component.html',
  styleUrl: './cabecera-ventana.component.scss',
})
export class CabeceraVentanaComponent {
  // Clave de traduccion del titulo
  titulo = input.required<string>();
  cerrar = output();
}
