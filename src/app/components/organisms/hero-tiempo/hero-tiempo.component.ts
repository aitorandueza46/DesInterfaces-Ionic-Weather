import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { sparkles } from 'ionicons/icons';

import { FechaPipe } from '../../../pipes/fecha.pipe';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { PrevisionService } from '../../../services/prevision.service';
import { TemperatureComponent } from '../../atoms/temperature/temperature.component';

@Component({
  selector: 'app-hero-tiempo',
  imports: [DecimalPipe, IonIcon, FechaPipe, TraducirPipe, TemperatureComponent],
  templateUrl: './hero-tiempo.component.html',
  styleUrl: './hero-tiempo.component.scss',
})
export class HeroTiempoComponent {
  private previsiones = inject(PrevisionService);
  prevision = this.previsiones.prevision;
  // [nombre, sentimiento, frase] del clima
  textos = this.previsiones.textos;

  constructor() {
    addIcons({ sparkles });
  }
}
