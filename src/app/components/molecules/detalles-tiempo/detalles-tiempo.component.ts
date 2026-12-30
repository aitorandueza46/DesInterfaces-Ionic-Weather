import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronDown, moonOutline, sunnyOutline } from 'ionicons/icons';

import type { ClaveContaminante } from '../../../models/tiempo.model';
import { FechaPipe } from '../../../pipes/fecha.pipe';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { PrevisionService } from '../../../services/prevision.service';

type Panel = 'detalles' | 'aire' | '';

const CONTAMINANTES: { clave: ClaveContaminante; nombre: string }[] = [
  { clave: 'pm25', nombre: 'PM2.5' },
  { clave: 'pm10', nombre: 'PM10' },
  { clave: 'o3', nombre: 'O₃' },
  { clave: 'no2', nombre: 'NO₂' },
  { clave: 'so2', nombre: 'SO₂' },
  { clave: 'co', nombre: 'CO' },
];

// Limites (microgramos por m3) donde cada contaminante pasa al nivel siguiente. Tabla de OpenWeather
const LIMITES: Record<ClaveContaminante, number[]> = {
  so2: [20, 80, 250, 350],
  no2: [40, 70, 150, 200],
  pm10: [20, 50, 100, 200],
  pm25: [10, 25, 50, 75],
  o3: [60, 100, 140, 180],
  co: [4400, 9400, 12400, 15400],
};

@Component({
  selector: 'app-detalles-tiempo',
  imports: [DecimalPipe, IonIcon, FechaPipe, TraducirPipe],
  templateUrl: './detalles-tiempo.component.html',
  styleUrl: './detalles-tiempo.component.scss',
})
export class DetallesTiempoComponent {
  private previsiones = inject(PrevisionService);
  // La pagina solo pinta esta seccion cuando ya hay prevision
  actual = computed(() => this.previsiones.prevision()!.actual);
  amanecer = computed(() => this.previsiones.prevision()?.amanecer);
  atardecer = computed(() => this.previsiones.prevision()?.atardecer);
  aire = computed(() => this.previsiones.prevision()?.aire);

  abierto = signal<Panel>('');

  indiceAire = computed(() => this.aire()?.indice ?? 0);

  // Los datos sueltos del tiempo actual, ya con su unidad
  celdas = computed(() => {
    const tiempo = this.actual();
    const lista: { clave: string; valor: string }[] = [
      { clave: 'detalles.sensacion', valor: this.grados(tiempo.sensacion) },
    ];
    if (tiempo.presion !== undefined) {
      lista.push({ clave: 'detalles.presion', valor: Math.round(tiempo.presion) + ' hPa' });
    }
    if (tiempo.visibilidadKm !== undefined) {
      lista.push({ clave: 'detalles.visibilidad', valor: this.visibilidad(tiempo.visibilidadKm) });
    }
    if (tiempo.nubes !== undefined) {
      lista.push({ clave: 'detalles.nubes', valor: tiempo.nubes + '%' });
    }
    return lista;
  });

  // Amanecer y atardecer: horas, cuanto dura el dia y donde esta el sol ahora
  luz = computed(() => {
    const amanecer = this.amanecer();
    const atardecer = this.atardecer();
    if (!amanecer || !atardecer) {
      return null;
    }
    const total = atardecer.getTime() - amanecer.getTime();
    const hecho = this.actual().fecha.getTime() - amanecer.getTime();
    const minutos = Math.round(total / 60000);
    return {
      fraccion: Math.min(1, Math.max(0, hecho / total)),
      duracion: Math.floor(minutos / 60) + ' h ' + String(minutos % 60).padStart(2, '0') + ' min',
    };
  });

  contaminantes = computed(() => {
    const aire = this.aire();
    if (!aire) {
      return [];
    }
    return CONTAMINANTES.map((c) => ({
      nombre: c.nombre,
      valor: aire.componentes[c.clave],
      // De 1 (bueno) a 5 (muy malo)
      nivel: 1 + LIMITES[c.clave].filter((limite) => aire.componentes[c.clave] >= limite).length,
    }));
  });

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

  private grados(valor: number): string {
    return (Math.round(valor) || 0) + '°';
  }

  // OpenWeather da como mucho 10 km
  private visibilidad(km: number): string {
    if (km >= 10) {
      return '10 km';
    }
    return km.toFixed(1) + ' km';
  }
}
