// Convierte el tiempo de OpenWeather en uno de los 30 climas de la app

export interface DatosClima {
  condicion: number; // id de OpenWeather (800, 501...)
  temp: number;
  vientoKmh: number;
  precipitacionMm: number;
  esNoche: boolean;
}

// Tormentas (2xx)
function deTormenta(datos: DatosClima): string {
  if ([212, 221].includes(datos.condicion)) {
    return 'tormenta-fuerte';
  }
  if (datos.condicion === 210 || datos.condicion === 211) {
    if (datos.precipitacionMm === 0) {
      return 'tormenta-seca';
    }
  }
  return 'tormenta';
}

// Lluvia y llovizna (3xx y 5xx): de noche, siempre "lluvia nocturna"
function deLluvia(datos: DatosClima): string {
  if (datos.esNoche) {
    return 'noche-lluviosa';
  }
  if (datos.condicion === 511) {
    return 'lluvia-helada';
  }
  if (datos.condicion < 400) {
    return 'llovizna';
  }
  if ([502, 503, 504, 522, 531].includes(datos.condicion)) {
    return 'lluvia-fuerte';
  }
  return 'lluvia';
}

// Nieve (6xx)
function deNieve(condicion: number): string {
  if ([602, 622].includes(condicion)) {
    return 'ventisca';
  }
  if (condicion >= 611 && condicion <= 616) {
    return 'aguanieve';
  }
  if ([600, 620].includes(condicion)) {
    return 'nieve-ligera';
  }
  return 'nieve';
}

// Niebla, humo, polvo... (7xx)
function deAtmosfera(condicion: number): string {
  if (condicion === 781) {
    return 'tornado';
  }
  if (condicion === 771) {
    return 'viento';
  }
  if (condicion === 741) {
    return 'niebla';
  }
  if (condicion === 711 || condicion === 762) {
    return 'humo';
  }
  if ([731, 751, 761].includes(condicion)) {
    return 'calima';
  }
  return 'neblina';
}

// Cielo despejado: aqui mandan la temperatura y el viento
function deDespejado(datos: DatosClima): string {
  if (datos.esNoche) {
    return 'noche';
  }
  if (datos.temp >= 43) {
    return 'ola-de-calor';
  }
  if (datos.temp >= 38) {
    return 'calor-extremo';
  }
  if (datos.temp >= 32) {
    return 'calor';
  }
  if (datos.temp <= -10) {
    return 'frio-extremo';
  }
  if (datos.temp <= 1) {
    return 'helada';
  }
  if (datos.vientoKmh >= 45) {
    return 'viento';
  }
  return 'despejado';
}

// Nubes (80x)
function deNubes(datos: DatosClima): string {
  if (datos.esNoche && datos.condicion > 801) {
    return 'noche-nublada';
  }
  if (datos.esNoche) {
    return 'noche';
  }
  if (datos.vientoKmh >= 45) {
    return 'viento';
  }
  if (datos.condicion === 801) {
    return 'pocas-nubes';
  }
  if (datos.condicion === 802) {
    return 'dispersas';
  }
  if (datos.condicion === 803) {
    return 'nublado';
  }
  return 'cubierto';
}

export function elegirClima(datos: DatosClima): string {
  const grupo = Math.floor(datos.condicion / 100);
  if (grupo === 2) {
    return deTormenta(datos);
  }
  if (grupo === 3 || grupo === 5) {
    return deLluvia(datos);
  }
  if (grupo === 6) {
    return deNieve(datos.condicion);
  }
  if (grupo === 7) {
    return deAtmosfera(datos.condicion);
  }
  if (datos.condicion === 800) {
    return deDespejado(datos);
  }
  return deNubes(datos);
}
