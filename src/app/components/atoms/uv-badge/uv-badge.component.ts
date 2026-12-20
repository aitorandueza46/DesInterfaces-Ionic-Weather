import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';

import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { nivelUv } from '../../../utils/tiempo.util';

@Component({
  selector: 'app-uv-badge',
  imports: [DecimalPipe, TraducirPipe],
  templateUrl: './uv-badge.component.html',
  styleUrl: './uv-badge.component.scss',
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
