import { DecimalPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronDown, moonOutline, sunnyOutline } from 'ionicons/icons';

import { FechaPipe } from '../../../pipes/fecha.pipe';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
import type { Prevision } from '../../../services/prevision.service';
import { PrevisionService } from '../../../services/prevision.service';

type Panel = 'detalles' | 'aire' | '';

// Con cada uno, los limites donde pasa al nivel siguiente (tabla de OpenWeather)
const CONTAMINANTES = [
  { clave: 'pm2_5', nombre: 'PM2.5', limites: [10, 25, 50, 75] },
  { clave: 'pm10', nombre: 'PM10', limites: [20, 50, 100, 200] },
  { clave: 'o3', nombre: 'O₃', limites: [60, 100, 140, 180] },
  { clave: 'no2', nombre: 'NO₂', limites: [40, 70, 150, 200] },
  { clave: 'so2', nombre: 'SO₂', limites: [20, 80, 250, 350] },
  { clave: 'co', nombre: 'CO', limites: [4400, 9400, 12400, 15400] },
];

@Component({
  selector: 'app-detalles-tiempo',
  imports: [DecimalPipe, IonIcon, FechaPipe, TraducirPipe],
  templateUrl: './detalles-tiempo.component.html',
  styleUrl: './detalles-tiempo.component.scss',
})
export class DetallesTiempoComponent {
  private previsiones = inject(PrevisionService);
  aire = this.previsiones.aire;
  abierto = signal<Panel>('');
  contaminantes = CONTAMINANTES;

  constructor() {
    addIcons({ chevronDown, moonOutline, sunnyOutline });
  }

  // La pagina solo pinta esta seccion cuando ya hay prevision
  prevision(): Prevision {
    return this.previsiones.prevision()!;
  }

  alternar(panel: Panel): void {
    if (this.abierto() === panel) {
      this.abierto.set('');
    } else {
      this.abierto.set(panel);
    }
  }

  // De 1 (bueno) a 5 (muy malo): uno mas por cada limite superado
  nivel(valor: number, limites: number[]): number {
    return 1 + limites.filter((limite) => valor >= limite).length;
  }

  // Cuanto dura el dia: "8 h 37 min"
  duracion(): string {
    const minutos = Math.round((this.prevision().atardecer.getTime() - this.prevision().amanecer.getTime()) / 60000);
    return Math.floor(minutos / 60) + ' h ' + (minutos % 60) + ' min';
  }

  // Donde esta el sol ahora, de 0 a 100
  posicionSol(): number {
    const { actual, amanecer, atardecer } = this.prevision();
    const parte = (actual.fecha.getTime() - amanecer.getTime()) / (atardecer.getTime() - amanecer.getTime());
    return Math.min(100, Math.max(0, parte * 100));
  }
}
