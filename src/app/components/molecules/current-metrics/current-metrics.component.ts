import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';

import type { Tiempo } from '../../../models/tiempo.model';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { PrevisionService } from '../../../services/prevision.service';
import { MetricComponent } from '../../atoms/metric/metric.component';
import { UvBadgeComponent, nivelUv } from '../../atoms/uv-badge/uv-badge.component';

const PUNTOS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

@Component({
  selector: 'app-current-metrics',
  imports: [DecimalPipe, TraducirPipe, MetricComponent, UvBadgeComponent],
  templateUrl: './current-metrics.component.html',
  styleUrl: './current-metrics.component.scss',
})
export class CurrentMetricsComponent {
  private previsiones = inject(PrevisionService);

  // La pagina solo pinta esta seccion cuando ya hay prevision
  tiempo(): Tiempo {
    return this.previsiones.prevision()!.actual;
  }

  direccion(): string {
    // Cada punto cardinal son 45 grados. % 8 devuelve el resto, para que 360 sea otra vez N
    return 'dir.' + PUNTOS[Math.round(this.tiempo().vientoGrados / 45) % 8];
  }

  consejo(): string {
    if (nivelUv(this.tiempo().uv ?? 0) === 'bajo') {
      return 'uv.consejo.no';
    }
    return 'uv.consejo.si';
  }
}
