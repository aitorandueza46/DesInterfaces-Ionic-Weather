import type { Tiempo } from '../models/tiempo.model';

// Un "clima" es el ambiente que se ve en pantalla: cielo, efectos y su Pokemon.
// No es lo mismo que el tiempo de OpenWeather: hay 30 climas y cada tiempo se convierte en uno.

export interface Efecto {
  tipo: string; // es tambien la clase CSS: gota, copo, nube...
  cantidad: number;
  tamano?: number; // pixeles
  segundos?: number; // lo que tarda en caer
  opacidad?: number; // de 0 a 1
}

export interface Clima {
  clave: string;
  nombre: any; // { es, en }
  pokemon: string;
  numero: number; // numero de la Pokedex
  tipo: any; // { es, en }
  efectos: Efecto[]; // lo que se mueve en el fondo
  cielo: string[]; // 3 colores, de arriba a abajo
  colinas: string[]; // 2 colores
  acento: string;
  fondoHoja: string; // fondo de la hoja de datos (movil)
  textoHoja: string;
}

// Los 30 climas de la app, cada uno con su Pokemon, su cielo y sus efectos
export const CLIMAS: Clima[] = [
  {
    clave: 'despejado',
    nombre: { es: 'Despejado', en: 'Clear' },
    pokemon: 'Ninetales',
    numero: 38,
    tipo: { es: 'Fuego', en: 'Fire' },
    efectos: [
      { tipo: 'rayos-sol', cantidad: 1 },
      { tipo: 'sol', cantidad: 1, tamano: 110 },
      { tipo: 'nube', cantidad: 2, opacidad: 0.8 },
    ],
    cielo: ['#1d6fcf', '#5fb4ff', '#ffe9a8'],
    colinas: ['#2e9b52', '#46b866'],
    acento: '#ff9f1c',
    fondoHoja: '#fffaf0',
    textoHoja: '#2a2a2a',
  },
  {
    clave: 'pocas-nubes',
    nombre: { es: 'Pocas nubes', en: 'Few clouds' },
    pokemon: 'Swablu',
    numero: 333,
    tipo: { es: 'Normal · Volador', en: 'Normal · Flying' },
    efectos: [
      { tipo: 'rayos-sol', cantidad: 1 },
      { tipo: 'sol', cantidad: 1, tamano: 77 },
      { tipo: 'nube', cantidad: 3, opacidad: 0.9 },
    ],
    cielo: ['#2a78d1', '#6db8f5', '#e2f1ff'],
    colinas: ['#3a9b5e', '#55b873'],
    acento: '#2f8bff',
    fondoHoja: '#f6fbff',
    textoHoja: '#1f2d3d',
  },
  {
    clave: 'dispersas',
    nombre: { es: 'Nubes dispersas', en: 'Scattered clouds' },
    pokemon: 'Castform',
    numero: 351,
    tipo: { es: 'Normal', en: 'Normal' },
    efectos: [
      { tipo: 'nube', cantidad: 5, opacidad: 0.85 },
      { tipo: 'rayos-sol', cantidad: 1 },
      { tipo: 'sol', cantidad: 1, tamano: 55 },
    ],
    cielo: ['#4a6f9c', '#8fb2d6', '#e4ecf4'],
    colinas: ['#5d8a64', '#76a27d'],
    acento: '#3d78c9',
    fondoHoja: '#f3f6fa',
    textoHoja: '#243040',
  },
  {
    clave: 'nublado',
    nombre: { es: 'Nublado', en: 'Cloudy' },
    pokemon: 'Altaria',
    numero: 334,
    tipo: { es: 'Dragón · Volador', en: 'Dragon · Flying' },
    efectos: [{ tipo: 'nube', cantidad: 5, opacidad: 0.9 }],
    cielo: ['#4a5568', '#8791a3', '#c9ced8'],
    colinas: ['#56637a', '#6d7b92'],
    acento: '#5f86d9',
    fondoHoja: '#eef0f4',
    textoHoja: '#2a3140',
  },
  {
    clave: 'cubierto',
    nombre: { es: 'Cubierto', en: 'Overcast' },
    pokemon: 'Drifblim',
    numero: 426,
    tipo: { es: 'Fantasma · Volador', en: 'Ghost · Flying' },
    efectos: [{ tipo: 'nube oscura', cantidad: 7, opacidad: 0.9 }],
    cielo: ['#3b4350', '#6b7482', '#a4abb7'],
    colinas: ['#3a4452', '#4b5667'],
    acento: '#8aa6e0',
    fondoHoja: '#e9ebef',
    textoHoja: '#262d38',
  },
  {
    clave: 'llovizna',
    nombre: { es: 'Llovizna', en: 'Drizzle' },
    pokemon: 'Marill',
    numero: 183,
    tipo: { es: 'Agua · Hada', en: 'Water · Fairy' },
    efectos: [
      { tipo: 'gota', cantidad: 40, tamano: 9, segundos: 2.2 },
      { tipo: 'nube oscura', cantidad: 4, opacidad: 0.7 },
    ],
    cielo: ['#2f4663', '#587ba3', '#a7c2de'],
    colinas: ['#233650', '#2e4766'],
    acento: '#72b2ff',
    fondoHoja: '#17233a',
    textoHoja: '#e6eefb',
  },
  {
    clave: 'lluvia',
    nombre: { es: 'Lluvia', en: 'Rain' },
    pokemon: 'Lugia',
    numero: 249,
    tipo: { es: 'Psíquico · Volador', en: 'Psychic · Flying' },
    efectos: [
      { tipo: 'gota', cantidad: 70, tamano: 18, segundos: 1.4 },
      { tipo: 'nube oscura', cantidad: 3, opacidad: 0.6 },
    ],
    cielo: ['#141f3f', '#35558f', '#8db1e6'],
    colinas: ['#0e1730', '#17254a'],
    acento: '#8fb8ff',
    fondoHoja: '#121b36',
    textoHoja: '#e8efff',
  },
  {
    clave: 'lluvia-fuerte',
    nombre: { es: 'Lluvia fuerte', en: 'Heavy rain' },
    pokemon: 'Kyogre',
    numero: 382,
    tipo: { es: 'Agua', en: 'Water' },
    efectos: [
      { tipo: 'gota', cantidad: 140, tamano: 24, segundos: 0.55 },
      { tipo: 'nube oscura', cantidad: 5, opacidad: 0.9 },
    ],
    cielo: ['#0a1630', '#1d3a6e', '#3d6aa8'],
    colinas: ['#07101f', '#0e1d38'],
    acento: '#56a0ff',
    fondoHoja: '#0e1a30',
    textoHoja: '#e4eeff',
  },
  {
    clave: 'lluvia-helada',
    nombre: { es: 'Lluvia helada', en: 'Freezing rain' },
    pokemon: 'Vanilluxe',
    numero: 584,
    tipo: { es: 'Hielo', en: 'Ice' },
    efectos: [
      { tipo: 'gota', cantidad: 70, tamano: 14, segundos: 1 },
      { tipo: 'copo', cantidad: 20, tamano: 4, segundos: 6 },
    ],
    cielo: ['#2c4258', '#5f86a6', '#b9d6e8'],
    colinas: ['#8fb1c9', '#b4cfe0'],
    acento: '#4fb0e8',
    fondoHoja: '#e6f1f8',
    textoHoja: '#17314a',
  },
  {
    clave: 'tormenta',
    nombre: { es: 'Tormenta', en: 'Thunderstorm' },
    pokemon: 'Zapdos',
    numero: 145,
    tipo: { es: 'Eléctrico · Volador', en: 'Electric · Flying' },
    efectos: [
      { tipo: 'gota', cantidad: 110, tamano: 22, segundos: 0.6 },
      { tipo: 'flash', cantidad: 1 },
      { tipo: 'rayo', cantidad: 1 },
    ],
    cielo: ['#0d0a22', '#2c1f5c', '#5b3f9e'],
    colinas: ['#07061a', '#120c30'],
    acento: '#ffd23f',
    fondoHoja: '#130e30',
    textoHoja: '#f1ecff',
  },
  {
    clave: 'tormenta-seca',
    nombre: { es: 'Tormenta seca', en: 'Dry thunderstorm' },
    pokemon: 'Raikou',
    numero: 243,
    tipo: { es: 'Eléctrico', en: 'Electric' },
    efectos: [
      { tipo: 'nube oscura', cantidad: 5, opacidad: 0.9 },
      { tipo: 'flash', cantidad: 1 },
      { tipo: 'rayo', cantidad: 1 },
    ],
    cielo: ['#2a2230', '#6a4a52', '#d08a5a'],
    colinas: ['#2a1a1e', '#40262a'],
    acento: '#ffcc33',
    fondoHoja: '#241a1e',
    textoHoja: '#ffe9d9',
  },
  {
    clave: 'tormenta-fuerte',
    nombre: { es: 'Tormenta fuerte', en: 'Severe storm' },
    pokemon: 'Thundurus',
    numero: 642,
    tipo: { es: 'Eléctrico · Volador', en: 'Electric · Flying' },
    efectos: [
      { tipo: 'gota', cantidad: 150, tamano: 24, segundos: 0.5 },
      { tipo: 'nube oscura', cantidad: 6, opacidad: 0.95 },
      { tipo: 'flash', cantidad: 1 },
      { tipo: 'rayo', cantidad: 1 },
      { tipo: 'racha', cantidad: 10 },
    ],
    cielo: ['#05040f', '#1a1038', '#3a2468'],
    colinas: ['#020208', '#0a0620'],
    acento: '#ffe033',
    fondoHoja: '#0b0720',
    textoHoja: '#f3efff',
  },
  {
    clave: 'nieve-ligera',
    nombre: { es: 'Nieve ligera', en: 'Light snow' },
    pokemon: 'Ninetales de Alola',
    numero: 10103,
    tipo: { es: 'Hielo · Hada', en: 'Ice · Fairy' },
    efectos: [
      { tipo: 'copo', cantidad: 30, tamano: 5, segundos: 9 },
      { tipo: 'nube', cantidad: 3, opacidad: 0.6 },
    ],
    cielo: ['#3a6a8c', '#9bcbe6', '#f0faff'],
    colinas: ['#e1f2fb', '#f7fcff'],
    acento: '#35a7d8',
    fondoHoja: '#f4fbff',
    textoHoja: '#173a55',
  },
  {
    clave: 'nieve',
    nombre: { es: 'Nieve', en: 'Snow' },
    pokemon: 'Articuno',
    numero: 144,
    tipo: { es: 'Hielo · Volador', en: 'Ice · Flying' },
    efectos: [
      { tipo: 'copo', cantidad: 60, tamano: 7, segundos: 8 },
      { tipo: 'nube', cantidad: 3, opacidad: 0.6 },
    ],
    cielo: ['#1f4a69', '#6fb0d4', '#d6f1ff'],
    colinas: ['#cfe8f5', '#f2faff'],
    acento: '#2aa8d6',
    fondoHoja: '#f1faff',
    textoHoja: '#12354d',
  },
  {
    clave: 'ventisca',
    nombre: { es: 'Ventisca', en: 'Blizzard' },
    pokemon: 'Abomasnow',
    numero: 460,
    tipo: { es: 'Planta · Hielo', en: 'Grass · Ice' },
    efectos: [
      { tipo: 'copo', cantidad: 110, tamano: 5, segundos: 2.5 },
      { tipo: 'racha', cantidad: 20 },
      { tipo: 'nube', cantidad: 4, opacidad: 0.9 },
    ],
    cielo: ['#4a5f72', '#9fb4c6', '#e9f0f5'],
    colinas: ['#dfe9f0', '#f1f6f9'],
    acento: '#4a8fbf',
    fondoHoja: '#eef4f8',
    textoHoja: '#1b3347',
  },
  {
    clave: 'aguanieve',
    nombre: { es: 'Aguanieve', en: 'Sleet' },
    pokemon: 'Glalie',
    numero: 362,
    tipo: { es: 'Hielo', en: 'Ice' },
    efectos: [
      { tipo: 'gota', cantidad: 45, tamano: 10, segundos: 1.4 },
      { tipo: 'copo', cantidad: 35, tamano: 5, segundos: 5 },
      { tipo: 'nube oscura', cantidad: 5, opacidad: 0.8 },
    ],
    cielo: ['#3b4a5c', '#72879b', '#b6c4d0'],
    colinas: ['#5d7083', '#7d909f'],
    acento: '#69a8d8',
    fondoHoja: '#e8eef3',
    textoHoja: '#1f3345',
  },
  {
    clave: 'neblina',
    nombre: { es: 'Neblina', en: 'Mist' },
    pokemon: 'Drifloon',
    numero: 425,
    tipo: { es: 'Fantasma · Volador', en: 'Ghost · Flying' },
    efectos: [{ tipo: 'banco', cantidad: 3, opacidad: 0.45 }],
    cielo: ['#6c7f86', '#a9b9bd', '#dfe7e8'],
    colinas: ['#7f9296', '#9db0b3'],
    acento: '#8d7fd1',
    fondoHoja: '#eef3f3',
    textoHoja: '#2c3b3e',
  },
  {
    clave: 'niebla',
    nombre: { es: 'Niebla', en: 'Fog' },
    pokemon: 'Misdreavus',
    numero: 200,
    tipo: { es: 'Fantasma', en: 'Ghost' },
    efectos: [{ tipo: 'banco', cantidad: 5, opacidad: 0.6 }],
    cielo: ['#3a4543', '#7c8a86', '#bcc7c3'],
    colinas: ['#3d4745', '#58645f'],
    acento: '#b9a6e8',
    fondoHoja: '#e6ebe9',
    textoHoja: '#2a3532',
  },
  {
    clave: 'calima',
    nombre: { es: 'Calima', en: 'Dust haze' },
    pokemon: 'Hippowdon',
    numero: 450,
    tipo: { es: 'Tierra', en: 'Ground' },
    efectos: [
      { tipo: 'velo-polvo', cantidad: 1 },
      { tipo: 'grano', cantidad: 60 },
      { tipo: 'racha', cantidad: 8 },
    ],
    cielo: ['#8a5a2b', '#d39a58', '#f2d6a0'],
    colinas: ['#6d4420', '#8c5a2c'],
    acento: '#c4731c',
    fondoHoja: '#fbefd9',
    textoHoja: '#4a2c10',
  },
  {
    clave: 'humo',
    nombre: { es: 'Humo', en: 'Smoke' },
    pokemon: 'Torkoal',
    numero: 324,
    tipo: { es: 'Fuego', en: 'Fire' },
    efectos: [
      { tipo: 'humo', cantidad: 14 },
      { tipo: 'brasa', cantidad: 14 },
      { tipo: 'nube oscura', cantidad: 3, opacidad: 0.6 },
    ],
    cielo: ['#3a2a22', '#7a5a48', '#c49a7a'],
    colinas: ['#2a1d17', '#3d2b21'],
    acento: '#ff8a3c',
    fondoHoja: '#2c1f19',
    textoHoja: '#fbeadd',
  },
  {
    clave: 'viento',
    nombre: { es: 'Viento fuerte', en: 'Strong wind' },
    pokemon: 'Rayquaza',
    numero: 384,
    tipo: { es: 'Dragón · Volador', en: 'Dragon · Flying' },
    efectos: [
      { tipo: 'racha', cantidad: 30 },
      { tipo: 'nube', cantidad: 3, opacidad: 0.7 },
    ],
    cielo: ['#07424f', '#1fa99c', '#b8f5e8'],
    colinas: ['#0a4a4a', '#127a6a'],
    acento: '#009f86',
    fondoHoja: '#effffb',
    textoHoja: '#073a3a',
  },
  {
    clave: 'tornado',
    nombre: { es: 'Tornado', en: 'Tornado' },
    pokemon: 'Tornadus',
    numero: 641,
    tipo: { es: 'Volador', en: 'Flying' },
    efectos: [
      { tipo: 'nube oscura', cantidad: 6, opacidad: 0.95 },
      { tipo: 'racha', cantidad: 16 },
      { tipo: 'anillo', cantidad: 9 },
      { tipo: 'gota', cantidad: 60, tamano: 16, segundos: 0.7 },
    ],
    cielo: ['#1a1f1a', '#3d4a3a', '#7a8a5a'],
    colinas: ['#0f130f', '#1c2419'],
    acento: '#b9e86c',
    fondoHoja: '#141b14',
    textoHoja: '#eaf5dc',
  },
  {
    clave: 'calor',
    nombre: { es: 'Calor', en: 'Hot' },
    pokemon: 'Charizard',
    numero: 6,
    tipo: { es: 'Fuego · Volador', en: 'Fire · Flying' },
    efectos: [
      { tipo: 'rayos-sol', cantidad: 1 },
      { tipo: 'sol', cantidad: 1, tamano: 110 },
      { tipo: 'calor', cantidad: 1 },
    ],
    cielo: ['#c4501a', '#f58a3a', '#ffd07a'],
    colinas: ['#a14518', '#c0581f'],
    acento: '#ff7a1a',
    fondoHoja: '#fff3e3',
    textoHoja: '#4a1f08',
  },
  {
    clave: 'calor-extremo',
    nombre: { es: 'Calor extremo', en: 'Extreme heat' },
    pokemon: 'Magcargo',
    numero: 219,
    tipo: { es: 'Fuego · Roca', en: 'Fire · Rock' },
    efectos: [
      { tipo: 'rayos-sol', cantidad: 1 },
      { tipo: 'sol', cantidad: 1, tamano: 121 },
      { tipo: 'calor', cantidad: 1 },
      { tipo: 'brasa', cantidad: 20 },
    ],
    cielo: ['#3a0d06', '#d4441c', '#ffb55a'],
    colinas: ['#2a0904', '#4a1308'],
    acento: '#ff9a4a',
    fondoHoja: '#2a0d06',
    textoHoja: '#ffeadb',
  },
  {
    clave: 'ola-de-calor',
    nombre: { es: 'Ola de calor', en: 'Heat wave' },
    pokemon: 'Groudon',
    numero: 383,
    tipo: { es: 'Tierra', en: 'Ground' },
    efectos: [
      { tipo: 'rayos-sol', cantidad: 1 },
      { tipo: 'sol', cantidad: 1, tamano: 154 },
      { tipo: 'calor', cantidad: 1 },
      { tipo: 'brasa', cantidad: 34 },
    ],
    cielo: ['#2a0500', '#a3200a', '#ff7a1f'],
    colinas: ['#1a0300', '#380a04'],
    acento: '#ff5a1a',
    fondoHoja: '#230602',
    textoHoja: '#ffe6d6',
  },
  {
    clave: 'helada',
    nombre: { es: 'Helada', en: 'Frost' },
    pokemon: 'Glaceon',
    numero: 471,
    tipo: { es: 'Hielo', en: 'Ice' },
    efectos: [
      { tipo: 'copo', cantidad: 12, tamano: 3, segundos: 14 },
      { tipo: 'rayos-sol', cantidad: 1 },
      { tipo: 'sol', cantidad: 1, tamano: 66 },
    ],
    cielo: ['#2d5a85', '#79b0d8', '#d9eefc'],
    colinas: ['#c8e0f0', '#e3f1fa'],
    acento: '#2f9fd6',
    fondoHoja: '#f1f8fd',
    textoHoja: '#12324d',
  },
  {
    clave: 'frio-extremo',
    nombre: { es: 'Frío extremo', en: 'Extreme cold' },
    pokemon: 'Regice',
    numero: 378,
    tipo: { es: 'Hielo', en: 'Ice' },
    efectos: [
      { tipo: 'copo', cantidad: 40, tamano: 3, segundos: 10 },
      { tipo: 'estrella', cantidad: 40 },
    ],
    cielo: ['#0d2640', '#2c5f8c', '#a8d4ee'],
    colinas: ['#bcd9ec', '#d8ecf8'],
    acento: '#5ec6f2',
    fondoHoja: '#e9f6fd',
    textoHoja: '#0f2d47',
  },
  {
    clave: 'noche',
    nombre: { es: 'Noche despejada', en: 'Clear night' },
    pokemon: 'Cresselia',
    numero: 488,
    tipo: { es: 'Psíquico', en: 'Psychic' },
    efectos: [
      { tipo: 'luna', cantidad: 1, tamano: 84 },
      { tipo: 'estrella', cantidad: 70 },
    ],
    cielo: ['#070b24', '#1a1f5a', '#3d3a8c'],
    colinas: ['#04061a', '#0c1038'],
    acento: '#c9b6ff',
    fondoHoja: '#0b1030',
    textoHoja: '#e9e6ff',
  },
  {
    clave: 'noche-nublada',
    nombre: { es: 'Noche nublada', en: 'Cloudy night' },
    pokemon: 'Umbreon',
    numero: 197,
    tipo: { es: 'Siniestro', en: 'Dark' },
    efectos: [
      { tipo: 'estrella', cantidad: 25 },
      { tipo: 'luna', cantidad: 1, tamano: 50 },
      { tipo: 'nube oscura', cantidad: 4, opacidad: 0.8 },
    ],
    cielo: ['#080a1c', '#1a1e3c', '#3b3f66'],
    colinas: ['#04050f', '#0c0f24'],
    acento: '#e8d65c',
    fondoHoja: '#0d1022',
    textoHoja: '#e8e8f8',
  },
  {
    clave: 'noche-lluviosa',
    nombre: { es: 'Lluvia nocturna', en: 'Night rain' },
    pokemon: 'Suicune',
    numero: 245,
    tipo: { es: 'Agua', en: 'Water' },
    efectos: [
      { tipo: 'gota', cantidad: 80, tamano: 14, segundos: 1 },
      { tipo: 'nube oscura', cantidad: 4, opacidad: 0.8 },
    ],
    cielo: ['#070d22', '#16284d', '#2f4f86'],
    colinas: ['#040815', '#0b1530'],
    acento: '#7fc8ff',
    fondoHoja: '#0c162c',
    textoHoja: '#e6f0ff',
  },
];

export function buscarClima(clave: string): Clima {
  for (const clima of CLIMAS) {
    if (clima.clave === clave) {
      return clima;
    }
  }
  return CLIMAS[0];
}

// Direccion del dibujo oficial de un Pokemon (imagenes del repositorio de PokeAPI)
export const SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';

export function dibujoDe(id: number): string {
  return SPRITES + 'other/official-artwork/' + id + '.png';
}

// Codigos de OpenWeather que tienen un clima propio. Si no tiene, devuelve un texto vacio
function porCodigo(codigo: number): string {
  switch (codigo) {
    case 212:
    case 221:
      return 'tormenta-fuerte';
    case 502:
    case 503:
    case 504:
    case 522:
    case 531:
      return 'lluvia-fuerte';
    case 511:
      return 'lluvia-helada';
    case 600:
    case 620:
      return 'nieve-ligera';
    case 602:
    case 622:
      return 'ventisca';
    case 611:
    case 612:
    case 613:
    case 614:
    case 615:
    case 616:
      return 'aguanieve';
    case 711:
    case 762:
      return 'humo';
    case 731:
    case 751:
    case 761:
      return 'calima';
    case 741:
      return 'niebla';
    case 771:
      return 'viento';
    case 781:
      return 'tornado';
    case 801:
      return 'pocas-nubes';
    case 802:
      return 'dispersas';
    case 803:
      return 'nublado';
    default:
      return '';
  }
}

// Cielo despejado: aqui mandan la temperatura y el viento
function deDespejado(datos: Tiempo, esNoche: boolean): string {
  if (esNoche) {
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

// Convierte el tiempo de OpenWeather en uno de los 30 climas
export function elegirClima(datos: Tiempo): string {
  // Math.floor quita los decimales: 501 / 100 devuelve 5
  const grupo = Math.floor(datos.condicion / 100);
  const propio = porCodigo(datos.condicion);
  // endsWith devuelve true si el icono acaba en n (de night)
  const esNoche = datos.icono.endsWith('n');

  // Los grupos son las centenas del codigo: 2 tormenta, 3 llovizna, 5 lluvia...
  if (grupo === 2) {
    if (propio) {
      return propio;
    }
    if (datos.precipitacionMm === 0 && (datos.condicion === 210 || datos.condicion === 211)) {
      return 'tormenta-seca';
    }
    return 'tormenta';
  }
  if (grupo === 3 || grupo === 5) {
    if (esNoche) {
      return 'noche-lluviosa';
    }
    if (propio) {
      return propio;
    }
    if (grupo === 3) {
      return 'llovizna';
    }
    return 'lluvia';
  }
  if (grupo === 6) {
    return propio || 'nieve';
  }
  if (grupo === 7) {
    return propio || 'neblina';
  }
  if (datos.condicion === 800) {
    return deDespejado(datos, esNoche);
  }
  if (esNoche) {
    if (datos.condicion > 801) {
      return 'noche-nublada';
    }
    return 'noche';
  }
  if (datos.vientoKmh >= 45) {
    return 'viento';
  }
  return propio || 'cubierto';
}
