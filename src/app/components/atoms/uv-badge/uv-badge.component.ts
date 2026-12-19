import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';

import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { nivelUv } from '../../../utils/tiempo.util';

// ATOMO: indice UV con su nivel (bajo, moderado, alto...) y color
@Component({
  selector: 'app-uv-badge',
  imports: [DecimalPipe, TraducirPipe],
  template: `
    @if (uv() === undefined) {
      <span class="sin-dato">—</span>
    } @else {
      <span [class]="'badge ' + nivel()"> {{ uv() | number: '1.0-0' }} · {{ 'uv.' + nivel() | traducir }} </span>
    }
  `,
  styles: `
    @use 'mixins' as *;
    @use 'colores' as *;
    .badge {
      @include etiqueta($uv-bajo);
      display: inline-block;
    }
    .moderado {
      background: $uv-moderado;
      color: #3a3000;
    }
    .alto {
      background: $uv-alto;
    }
    .muy-alto {
      background: $uv-muy-alto;
    }
    .extremo {
      background: $uv-extremo;
    }
    .sin-dato {
      opacity: 0.6;
    }
  `,
})
export class UvBadgeComponent {
  uv = input<number | undefined>();

  nivel = computed(() => {
    const valor = this.uv();
    if (valor === undefined) {
      return 'bajo';
    }
    return nivelUv(valor);
  });
}
