import { Component, input, inject } from '@angular/core';

import { IdiomaService } from '../../../services/idioma.service';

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
  templateUrl: './uv-badge.component.html',
  styleUrl: './uv-badge.component.scss',
})
export class UvBadgeComponent {
  idiomas = inject(IdiomaService);
  uv = input<number | undefined>();

  nivel(): string {
    return nivelUv(this.uv() ?? 0);
  }

  // El indice sin decimales
  numero(): number {
    return Math.round(this.uv() ?? 0);
  }
}
