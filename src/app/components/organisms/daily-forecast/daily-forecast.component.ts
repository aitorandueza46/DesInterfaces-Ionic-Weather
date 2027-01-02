import { Component, inject, signal } from '@angular/core';
import { IonAccordion, IonAccordionGroup, IonIcon, IonItem } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronUp, rainyOutline } from 'ionicons/icons';

import type { Dia } from '../../../models/tiempo.model';
import { IdiomaService } from '../../../services/idioma.service';
import { PrevisionService } from '../../../services/prevision.service';
import { TemperatureComponent } from '../../atoms/temperature/temperature.component';
import { UvBadgeComponent } from '../../atoms/uv-badge/uv-badge.component';
import { WeatherIconComponent } from '../../atoms/weather-icon/weather-icon.component';
import { HourlyForecastComponent } from '../hourly-forecast/hourly-forecast.component';

@Component({
  selector: 'app-daily-forecast',
  imports: [
    IonAccordionGroup,
    IonAccordion,
    IonItem,
    IonIcon,
    TemperatureComponent,
    UvBadgeComponent,
    WeatherIconComponent,
    HourlyForecastComponent,
  ],
  templateUrl: './daily-forecast.component.html',
  styleUrl: './daily-forecast.component.scss',
})
export class DailyForecastComponent {
  idiomas = inject(IdiomaService);
  previsiones = inject(PrevisionService);

  // Ordenador: el dia cuyas horas estan desplegadas (null = ninguno)
  abierto = signal<Dia | null>(null);

  constructor() {
    addIcons({ chevronUp, rainyOutline });
  }

  alternar(dia: Dia): void {
    if (this.abierto() === dia) {
      this.abierto.set(null);
    } else {
      this.abierto.set(dia);
    }
  }
}
