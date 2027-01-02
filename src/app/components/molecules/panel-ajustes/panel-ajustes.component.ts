import { Component, inject } from '@angular/core';
import { IonItem, IonLabel, IonList, IonListHeader, IonSegment, IonSegmentButton, IonToggle } from '@ionic/angular';

import { CLIMAS, dibujoDe } from '../../../data/climas';
import { IDIOMAS } from '../../../i18n/textos';
import { AjustesService } from '../../../services/ajustes.service';
import { IdiomaService } from '../../../services/idioma.service';
import { PrevisionService } from '../../../services/prevision.service';

@Component({
  selector: 'app-panel-ajustes',
  imports: [IonList, IonListHeader, IonItem, IonLabel, IonSegment, IonSegmentButton, IonToggle],
  templateUrl: './panel-ajustes.component.html',
  styleUrl: './panel-ajustes.component.scss',
})
export class PanelAjustesComponent {
  ajustes = inject(AjustesService);
  idiomas = inject(IdiomaService);
  private previsiones = inject(PrevisionService);
  climas = CLIMAS;
  idiomasDisponibles = IDIOMAS;
  dibujo = dibujoDe;

  cambiarIdioma(valor: any): void {
    this.idiomas.cambiar(valor);
    // Las descripciones del tiempo las traduce la API: hay que volver a pedirlas
    this.previsiones.cargar(this.ajustes.ultima());
  }

  cambiarAspecto(valor: any): void {
    this.ajustes.cambiarAspecto(valor);
  }
}
