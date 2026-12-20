import { Component, inject } from '@angular/core';
import { IonSegment, IonSegmentButton, IonLabel } from '@ionic/angular';

import type { Idioma } from '../../../i18n/textos';
import { IDIOMAS } from '../../../i18n/textos';
import { IdiomaService } from '../../../services/idioma.service';

// MOLECULA: selector de idioma (ES / EN)
@Component({
  selector: 'app-language-selector',
  imports: [IonSegment, IonSegmentButton, IonLabel],
  templateUrl: './language-selector.component.html',
  styleUrl: './language-selector.component.scss',
})
export class LanguageSelectorComponent {
  idiomas = inject(IdiomaService);
  lista = IDIOMAS;

  cambiar(valor: string | number | undefined): void {
    this.idiomas.cambiar(valor as Idioma);
  }
}
