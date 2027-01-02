import { Component, inject } from '@angular/core';

import { IdiomaService } from '../../../services/idioma.service';
import { PrevisionService } from '../../../services/prevision.service';
import { MetricComponent } from '../../atoms/metric/metric.component';
import { UvBadgeComponent, nivelUv } from '../../atoms/uv-badge/uv-badge.component';

const PUNTOS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

@Component({
  selector: 'app-current-metrics',
  imports: [MetricComponent, UvBadgeComponent],
  templateUrl: './current-metrics.component.html',
  styleUrl: './current-metrics.component.scss',
})
export class CurrentMetricsComponent {
  idiomas = inject(IdiomaService);
  previsiones = inject(PrevisionService);

  direccion(grados: number): string {
    // Cada punto cardinal son 45 grados. % 8 devuelve el resto, para que 360 sea otra vez N
    return 'dir.' + PUNTOS[Math.round(grados / 45) % 8];
  }

  consejo(uv: number): string {
    if (nivelUv(uv) === 'bajo') {
      return 'uv.consejo.no';
    }
    return 'uv.consejo.si';
  }
}
