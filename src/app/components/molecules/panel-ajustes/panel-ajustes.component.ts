import { Component, inject } from '@angular/core';
import { IonItem, IonLabel, IonList, IonListHeader, IonSegment, IonSegmentButton, IonToggle } from '@ionic/angular';

import { CLIMAS, dibujoDe } from '../../../data/climas';
import type { Idioma } from '../../../i18n/textos';
import { IDIOMAS } from '../../../i18n/textos';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
import type { AspectoPokemon } from '../../../services/ajustes.service';
import { AjustesService } from '../../../services/ajustes.service';
import { IdiomaService } from '../../../services/idioma.service';

@Component({
  selector: 'app-panel-ajustes',
  imports: [IonList, IonListHeader, IonItem, IonLabel, IonSegment, IonSegmentButton, IonToggle, TraducirPipe],
  templateUrl: './panel-ajustes.component.html',
  styleUrl: './panel-ajustes.component.scss',
})
export class PanelAjustesComponent {
  ajustes = inject(AjustesService);
  idiomas = inject(IdiomaService);
  climas = CLIMAS;
  lista = IDIOMAS;
  dibujo = dibujoDe;

  nombreDe(clave: string): string {
    const clima = CLIMAS.find((c) => c.clave === clave);
    if (!clima) {
      return clave;
    }
    return clima.textos[this.idiomas.idioma()][0];
  }

  cambiarIdioma(valor: string | number | undefined): void {
    this.idiomas.cambiar(valor as Idioma);
  }

  cambiarAspecto(valor: string | number | undefined): void {
    this.ajustes.cambiarAspecto(valor as AspectoPokemon);
  }
}
