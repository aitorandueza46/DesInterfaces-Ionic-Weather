import { Component, inject } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { sparkles } from 'ionicons/icons';

import { IdiomaService } from '../../../services/idioma.service';
import { PrevisionService } from '../../../services/prevision.service';
import { TemperatureComponent } from '../../atoms/temperature/temperature.component';

@Component({
  selector: 'app-hero-tiempo',
  imports: [IonIcon, TemperatureComponent],
  templateUrl: './hero-tiempo.component.html',
  styleUrl: './hero-tiempo.component.scss',
})
export class HeroTiempoComponent {
  idiomas = inject(IdiomaService);
  private previsiones = inject(PrevisionService);
  prevision = this.previsiones.prevision;
  clima = this.previsiones.clima;

  constructor() {
    addIcons({ sparkles });
  }
}
