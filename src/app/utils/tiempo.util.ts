// Funciones sueltas para tratar los datos del tiempo

import type { ClaveContaminante } from '../models/tiempo.model';

export function msAKmh(metrosPorSegundo: number): number {
  return metrosPorSegundo * 3.6;
}

// Igual que msAKmh, pero el dato puede no existir (rafagas)
export function msAKmhOpcional(metrosPorSegundo?: number): number | undefined {
  if (metrosPorSegundo === undefined) {
    return undefined;
  }
  return msAKmh(metrosPorSegundo);
}

// Direccion del viento (grados) -> clave de traduccion: dir.N, dir.NE...
export function claveDireccion(grados: number): string {
  const claves = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const posicion = Math.round(grados / 45) % 8;
  return 'dir.' + claves[posicion];
}

export interface IconoTiempo {
  nombre: string; // nombre de ionicon
  clase: string; // sol, nube, lluvia, nieve, tormenta, niebla
}

// Codigo de icono de OpenWeather (01d, 10n...) -> ionicon
export function iconoDe(codigo: string): IconoTiempo {
  const tipo = codigo.slice(0, 2);
  const esNoche = codigo.endsWith('n');

  if (tipo === '01') {
    if (esNoche) {
      return { nombre: 'moon', clase: 'nube' };
    }
    return { nombre: 'sunny', clase: 'sol' };
  }
  if (tipo === '02') {
    if (esNoche) {
      return { nombre: 'cloudy-night', clase: 'nube' };
    }
    return { nombre: 'partly-sunny', clase: 'sol' };
  }
  if (tipo === '03') {
    return { nombre: 'cloud', clase: 'nube' };
  }
  if (tipo === '04') {
    return { nombre: 'cloudy', clase: 'nube' };
  }
  if (tipo === '09' || tipo === '10') {
    return { nombre: 'rainy', clase: 'lluvia' };
  }
  if (tipo === '11') {
    return { nombre: 'thunderstorm', clase: 'tormenta' };
  }
  if (tipo === '13') {
    return { nombre: 'snow', clase: 'nieve' };
  }
  return { nombre: 'water', clase: 'niebla' };
}

export type NivelUv = 'bajo' | 'moderado' | 'alto' | 'muy-alto' | 'extremo';

export function nivelUv(uv: number): NivelUv {
  if (uv < 3) {
    return 'bajo';
  }
  if (uv < 6) {
    return 'moderado';
  }
  if (uv < 8) {
    return 'alto';
  }
  if (uv < 11) {
    return 'muy-alto';
  }
  return 'extremo';
}

// La fecha guardada ya esta en hora local de la ciudad: se lee en UTC
export function claveDia(fecha: Date): string {
  return fecha.toISOString().slice(0, 10);
}

// Limites (microgramos por m3) donde cada contaminante pasa al nivel siguiente. Tabla de OpenWeather
const LIMITES: Record<ClaveContaminante, number[]> = {
  so2: [20, 80, 250, 350],
  no2: [40, 70, 150, 200],
  pm10: [20, 50, 100, 200],
  pm25: [10, 25, 50, 75],
  o3: [60, 100, 140, 180],
  co: [4400, 9400, 12400, 15400],
};

// Nivel de un contaminante: 1 (bueno) a 5 (muy malo)
export function nivelContaminante(clave: ClaveContaminante, valor: number): number {
  const limites = LIMITES[clave];
  let nivel = 1;
  for (const limite of limites) {
    if (valor >= limite) {
      nivel++;
    }
  }
  return nivel;
}
