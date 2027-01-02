import { Component, inject, signal } from '@angular/core';
import { IonAccordion, IonAccordionGroup, IonIcon, IonItem } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronUp, rainyOutline } from 'ionicons/icons';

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

  // Ordenador: posicion del dia con las horas desplegadas (-1 = ninguno)
  abierto = signal(-1);

  constructor() {
    addIcons({ chevronUp, rainyOutline });
  }

  alternar(posicion: number): void {
    if (this.abierto() === posicion) {
      this.abierto.set(-1);
    } else {
      this.abierto.set(posicion);
    }
  }
}
