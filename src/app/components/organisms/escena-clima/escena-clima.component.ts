import { Component, inject } from '@angular/core';

import { SPRITES, dibujoDe } from '../../../data/climas';
import { AjustesService } from '../../../services/ajustes.service';
import { PrevisionService } from '../../../services/prevision.service';
import { EfectosClimaComponent } from '../../atoms/efectos-clima/efectos-clima.component';

@Component({
  selector: 'app-escena-clima',
  imports: [EfectosClimaComponent],
  templateUrl: './escena-clima.component.html',
  styleUrl: './escena-clima.component.scss',
})
export class EscenaClimaComponent {
  ajustes = inject(AjustesService);
  clima = inject(PrevisionService).clima;

  // "arte" = dibujo oficial; "pixel" = sprite animado de la 5a generacion (solo hasta el 649)
  dibujo(): string {
    const numero = this.clima().numero;
    if (this.ajustes.aspecto() === 'pixel' && numero < 650) {
      return SPRITES + 'versions/generation-v/black-white/animated/' + numero + '.gif';
    }
    return dibujoDe(numero);
  }
}
