import { Component, computed, input, signal } from '@angular/core';
import { IonAccordion, IonAccordionGroup, IonIcon, IonItem } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronUp, rainyOutline } from 'ionicons/icons';

import type { Dia } from '../../../models/tiempo.model';
import { FechaPipe } from '../../../pipes/fecha.pipe';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { TemperatureComponent } from '../../atoms/temperature/temperature.component';
import { UvBadgeComponent } from '../../atoms/uv-badge/uv-badge.component';
import { WeatherIconComponent } from '../../atoms/weather-icon/weather-icon.component';
import { HourlyForecastComponent } from '../hourly-forecast/hourly-forecast.component';

// ORGANISMO: los 5 dias de prevision. Cada dia se abre para ver sus horas
@Component({
  selector: 'app-daily-forecast',
  imports: [
    IonAccordionGroup,
    IonAccordion,
    IonItem,
    IonIcon,
    FechaPipe,
    TraducirPipe,
    TemperatureComponent,
    UvBadgeComponent,
    WeatherIconComponent,
    HourlyForecastComponent,
  ],
  templateUrl: './daily-forecast.component.html',
  styleUrl: './daily-forecast.component.scss',
})
export class DailyForecastComponent {
  dias = input.required<Dia[]>();

  // Ordenador: el dia cuyas horas estan desplegadas (null = ninguno)
  abierto = signal<number | null>(null);

  diaAbierto = computed(() => {
    const posicion = this.abierto();
    if (posicion === null) {
      return null;
    }
    return this.dias()[posicion] ?? null;
  });

  constructor() {
    addIcons({ chevronUp, rainyOutline });
  }

  alternar(posicion: number): void {
    if (this.abierto() === posicion) {
      this.abierto.set(null);
    } else {
      this.abierto.set(posicion);
    }
  }
}
