import { claveDireccion, iconoDe, msAKmh, nivelContaminante, nivelUv } from './tiempo.util';

describe('tiempo.util', () => {
  it('pasa de m/s a km/h', () => {
    expect(msAKmh(10)).toBe(36);
  });

  it('da la direccion cardinal del viento', () => {
    expect(claveDireccion(0)).toBe('dir.N');
    expect(claveDireccion(90)).toBe('dir.E');
    expect(claveDireccion(359)).toBe('dir.N');
  });

  it('elige el icono segun el codigo de OpenWeather', () => {
    expect(iconoDe('01d').nombre).toBe('sunny');
    expect(iconoDe('01n').nombre).toBe('moon');
    expect(iconoDe('10d').nombre).toBe('rainy');
    expect(iconoDe('13d').nombre).toBe('snow');
  });

  it('clasifica el indice UV', () => {
    expect(nivelUv(1)).toBe('bajo');
    expect(nivelUv(4)).toBe('moderado');
    expect(nivelUv(7)).toBe('alto');
    expect(nivelUv(9)).toBe('muy-alto');
    expect(nivelUv(12)).toBe('extremo');
  });

  it('clasifica los contaminantes del aire de 1 a 5', () => {
    expect(nivelContaminante('pm25', 0.5)).toBe(1);
    expect(nivelContaminante('pm25', 10)).toBe(2);
    expect(nivelContaminante('o3', 120)).toBe(3);
    expect(nivelContaminante('no2', 500)).toBe(5);
  });
});
