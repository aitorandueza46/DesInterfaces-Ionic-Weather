import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';

import type { Tiempo } from '../../../models/tiempo.model';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { claveDireccion, nivelUv } from '../../../utils/tiempo.util';
import { MetricComponent } from '../../atoms/metric/metric.component';
import { UvBadgeComponent } from '../../atoms/uv-badge/uv-badge.component';

// MOLECULA: viento, lluvia, humedad e indice UV del momento actual
@Component({
  selector: 'app-current-metrics',
  imports: [DecimalPipe, TraducirPipe, MetricComponent, UvBadgeComponent],
  template: `
    <app-metric icono="navigate-outline" [giro]="giroViento()" [etiqueta]="'viento' | traducir">
      {{ tiempo().vientoKmh | number: '1.0-0' }} km/h {{ direccion() | traducir }}
      @if (tiempo().rafagaKmh) {
        <small> · {{ 'rafagas' | traducir }} {{ tiempo().rafagaKmh | number: '1.0-0' }} km/h</small>
      }
    </app-metric>

    <app-metric icono="rainy-outline" [etiqueta]="'prob.lluvia' | traducir">
      {{ tiempo().probLluvia }}% · {{ tiempo().precipitacionMm | number: '1.0-1' }} mm
    </app-metric>

    <app-metric icono="water-outline" [etiqueta]="'humedad' | traducir">{{ tiempo().humedad }}%</app-metric>

    @if (tiempo().uv !== undefined) {
      <app-metric icono="sunny-outline" [etiqueta]="'uv' | traducir">
        <app-uv-badge [uv]="tiempo().uv"></app-uv-badge>
      </app-metric>
    }

    @if (consejo()) {
      <p class="consejo">{{ consejo() | traducir }}</p>
    }
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px 10px;
    }
    .consejo {
      grid-column: 1 / -1;
      margin: 0;
      text-align: var(--alinear-consejo, center);
      font-weight: 600;
    }
  `,
})
export class CurrentMetricsComponent {
  tiempo = input.required<Tiempo>();

  direccion = computed(() => claveDireccion(this.tiempo().vientoGrados));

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
