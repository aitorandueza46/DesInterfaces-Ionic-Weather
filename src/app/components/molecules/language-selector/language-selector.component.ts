import { Component, inject } from '@angular/core';
import { IonSegment, IonSegmentButton, IonLabel } from '@ionic/angular';

import type { Idioma } from '../../../i18n/textos';
import { IDIOMAS } from '../../../i18n/textos';
import { IdiomaService } from '../../../services/idioma.service';

// MOLECULA: selector de idioma (ES / EN)
@Component({
  selector: 'app-language-selector',
  imports: [IonSegment, IonSegmentButton, IonLabel],
  template: `
    <ion-segment [value]="idiomas.idioma()" (ionChange)="cambiar($event.detail.value)">
      @for (idioma of lista; track idioma) {
        <ion-segment-button [value]="idioma">
          <ion-label>{{ idioma.toUpperCase() }}</ion-label>
        </ion-segment-button>
      }
    </ion-segment>
  `,
  styles: `
    ion-segment {
      width: 120px;
      margin-right: 8px;
      --background: transparent;
    }
  `,
})
export class LanguageSelectorComponent {
  idiomas = inject(IdiomaService);
  lista = IDIOMAS;

  cambiar(valor: string | number | undefined): void {
    this.idiomas.cambiar(valor as Idioma);
  }
}
