import { Component, inject } from '@angular/core';
import { IonItem, IonLabel, IonList, IonListHeader, IonSegment, IonSegmentButton, IonToggle } from '@ionic/angular';

import { CLIMAS } from '../../../data/climas';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
import type { AspectoPokemon } from '../../../services/ajustes.service';
import { AjustesService } from '../../../services/ajustes.service';
import { IdiomaService } from '../../../services/idioma.service';
import { LanguageSelectorComponent } from '../language-selector/language-selector.component';

const BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/';

// MOLECULA: ajustes de la app (idioma, aspecto del Pokemon, animaciones, ubicacion al abrir)
@Component({
  selector: 'app-panel-ajustes',
  imports: [
    IonList,
    IonListHeader,
    IonItem,
    IonLabel,
    IonSegment,
    IonSegmentButton,
    IonToggle,
    TraducirPipe,
    LanguageSelectorComponent,
  ],
  templateUrl: './panel-ajustes.component.html',
  styleUrl: './panel-ajustes.component.scss',
})
export class PanelAjustesComponent {
  ajustes = inject(AjustesService);
  private idiomas = inject(IdiomaService);
  climas = CLIMAS;

  dibujo(id: number): string {
    return BASE + id + '.png';
  }

  nombreDe(clave: string): string {
    const clima = CLIMAS.find((c) => c.clave === clave);
    if (!clima) {
      return clave;
    }
    return clima.textos[this.idiomas.idioma()][0];
  }

  cambiarAspecto(valor: string | number | undefined): void {
    this.ajustes.cambiarAspecto(valor as AspectoPokemon);
  }
}
