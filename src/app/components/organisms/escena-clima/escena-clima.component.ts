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
  host: {
    // join devuelve los 3 colores separados por comas, para el degradado
    '[style.background]': '"linear-gradient(" + clima().cielo.join(",") + ")"',
    '[style.--colina-1]': 'clima().colinas[0]',
    '[style.--colina-2]': 'clima().colinas[1]',
  },
})
export class EscenaClimaComponent {
  private ajustes = inject(AjustesService);
  clima = inject(PrevisionService).clima;
  aspecto = this.ajustes.aspecto;
  animaciones = this.ajustes.animaciones;

  // "arte" = dibujo oficial; "pixel" = sprite animado de la 5a generacion (solo hasta el 649)
  dibujo(): string {
    const id = this.clima().pokemon.id;
    if (this.aspecto() === 'pixel' && id < 650) {
      return SPRITES + 'versions/generation-v/black-white/animated/' + id + '.gif';
    }
    return dibujoDe(id);
  }
}
