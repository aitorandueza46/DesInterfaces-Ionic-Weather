import { Component, input, output, inject } from '@angular/core';
import { IonButton, IonButtons, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

import { IdiomaService } from '../../../services/idioma.service';

@Component({
  selector: 'app-cabecera-ventana',
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonButton],
  templateUrl: './cabecera-ventana.component.html',
  styleUrl: './cabecera-ventana.component.scss',
})
export class CabeceraVentanaComponent {
  idiomas = inject(IdiomaService);
  // Clave de traduccion del titulo
  titulo = input.required<string>();
  cerrar = output();
}
