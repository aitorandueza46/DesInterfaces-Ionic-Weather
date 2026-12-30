import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';

import { TraducirPipe } from '../../../pipes/traducir.pipe';

export function nivelUv(uv: number): string {
  if (uv < 3) {
    return 'bajo';
  }
  if (uv < 6) {
    return 'moderado';
  }
  if (uv < 8) {
    return 'alto';
  }
  if (uv < 11) {
    return 'muy-alto';
  }
  return 'extremo';
}

@Component({
  selector: 'app-uv-badge',
  imports: [DecimalPipe, TraducirPipe],
  templateUrl: './uv-badge.component.html',
  styleUrl: './uv-badge.component.scss',
})
export class UvBadgeComponent {
  uv = input<number | undefined>();

  nivel(): string {
    return nivelUv(this.uv() ?? 0);
  }
}
