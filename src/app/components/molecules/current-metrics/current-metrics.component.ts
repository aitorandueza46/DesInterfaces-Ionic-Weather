import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';

import type { Tiempo } from '../../../models/tiempo.model';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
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
  tiempo = input.required<Tiempo>();

  direccion = computed(() => 'dir.' + PUNTOS[Math.round(this.tiempo().vientoGrados / 45) % 8]);

  // La flecha apunta hacia donde va el viento (el dato es de donde viene; el icono mira a 45 grados)
  giroViento = computed(() => this.tiempo().vientoGrados + 135);

  // Solo hay consejo cuando conocemos el indice UV
  consejo = computed(() => {
    const uv = this.tiempo().uv;
    if (uv === undefined) {
      return '';
    }
    if (nivelUv(uv) === 'bajo') {
      return 'uv.consejo.no';
    }
    return 'uv.consejo.si';
  });
}
