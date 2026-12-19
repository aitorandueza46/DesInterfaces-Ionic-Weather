import { CLIMAS, buscarClima } from '../data/climas';

import type { DatosClima } from './clima.util';
import { elegirClima } from './clima.util';

function datos(cambios: Partial<DatosClima>): DatosClima {
  return { condicion: 800, temp: 20, vientoKmh: 5, precipitacionMm: 0, esNoche: false, ...cambios };
}

describe('elegirClima', () => {
  it('lluvia ligera -> lluvia (Lugia)', () => {
    expect(elegirClima(datos({ condicion: 500 }))).toBe('lluvia');
  });

  it('lluvia de noche -> lluvia nocturna', () => {
    expect(elegirClima(datos({ condicion: 501, esNoche: true }))).toBe('noche-lluviosa');
  });

  it('cielo despejado: el calor manda', () => {
    expect(elegirClima(datos({ temp: 33 }))).toBe('calor');
    expect(elegirClima(datos({ temp: 41 }))).toBe('calor-extremo');
    expect(elegirClima(datos({ temp: 45 }))).toBe('ola-de-calor');
  });

  it('cielo despejado: el frio y el viento', () => {
    expect(elegirClima(datos({ temp: -12 }))).toBe('frio-extremo');
    expect(elegirClima(datos({ temp: 0 }))).toBe('helada');
    expect(elegirClima(datos({ vientoKmh: 60 }))).toBe('viento');
  });

  it('tormenta seca si no cae agua', () => {
    expect(elegirClima(datos({ condicion: 211 }))).toBe('tormenta-seca');
    expect(elegirClima(datos({ condicion: 211, precipitacionMm: 3 }))).toBe('tormenta');
  });

  it('nieve, niebla y nubes', () => {
    expect(elegirClima(datos({ condicion: 602 }))).toBe('ventisca');
    expect(elegirClima(datos({ condicion: 741 }))).toBe('niebla');
    expect(elegirClima(datos({ condicion: 803 }))).toBe('nublado');
    expect(elegirClima(datos({ condicion: 804, esNoche: true }))).toBe('noche-nublada');
  });

  it('todos los climas que devuelve existen en la lista', () => {
    const claves = CLIMAS.map((c) => c.clave);
    for (const condicion of [
      200, 211, 212, 300, 500, 502, 511, 600, 601, 602, 611, 701, 711, 731, 741, 771, 781, 800, 801, 802, 803, 804,
    ]) {
      for (const esNoche of [false, true]) {
        expect(claves).toContain(elegirClima(datos({ condicion, esNoche })));
      }
    }
  });

  it('hay 30 climas y buscarClima no falla con una clave rara', () => {
    expect(CLIMAS.length).toBe(30);
    expect(buscarClima('no-existe').clave).toBe('despejado');
  });
});
