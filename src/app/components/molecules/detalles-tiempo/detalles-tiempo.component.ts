import { Component, inject, signal } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronDown, moonOutline, sunnyOutline } from 'ionicons/icons';

import { IdiomaService } from '../../../services/idioma.service';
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
  imports: [IonIcon],
  templateUrl: './detalles-tiempo.component.html',
  styleUrl: './detalles-tiempo.component.scss',
})
export class DetallesTiempoComponent {
  idiomas = inject(IdiomaService);
  previsiones = inject(PrevisionService);
  aire = this.previsiones.aire;
  abierto = signal<Panel>('');
  contaminantes = CONTAMINANTES;

  constructor() {
    addIcons({ chevronDown, moonOutline, sunnyOutline });
  }

  alternar(panel: Panel): void {
    if (this.abierto() === panel) {
      this.abierto.set('');
    } else {
      this.abierto.set(panel);
    }
  }

  // Los microgramos con un decimal
  redondear(valor: number): number {
    return Math.round(valor * 10) / 10;
  }

  // De 1 (bueno) a 5 (muy malo): uno mas por cada limite superado
  nivel(valor: number, limites: number[]): number {
    let nivel = 1;
    for (const limite of limites) {
      if (valor >= limite) {
        nivel++;
      }
    }
    return nivel;
  }

  // Cuanto dura el dia: "8 h 37 min"
  duracion(prevision: Prevision): string {
    // getTime devuelve la fecha en milisegundos; 60000 son un minuto
    const minutos = Math.round((prevision.atardecer.getTime() - prevision.amanecer.getTime()) / 60000);
    return Math.floor(minutos / 60) + ' h ' + (minutos % 60) + ' min';
  }

  // Donde esta el sol ahora, de 0 a 100
  posicionSol(prevision: Prevision): number {
    const pasado = prevision.actual.fecha.getTime() - prevision.amanecer.getTime();
    const total = prevision.atardecer.getTime() - prevision.amanecer.getTime();
    const parte = pasado / total;
    if (parte < 0) {
      return 0; // de noche, antes de amanecer
    }
    if (parte > 1) {
      return 100; // ya ha anochecido
    }
    return parte * 100;
  }
}
