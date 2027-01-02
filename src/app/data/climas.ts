import type { Tiempo } from '../models/tiempo.model';

// Un "clima" es el ambiente que se ve en pantalla: cielo, efectos y su Pokemon.
// No es lo mismo que el tiempo de OpenWeather: hay 30 climas y cada tiempo se convierte en uno.

export type TipoPokemon =
  | 'fire'
  | 'flying'
  | 'normal'
  | 'ghost'
  | 'water'
  | 'fairy'
  | 'psychic'
  | 'ice'
  | 'electric'
  | 'dragon'
  | 'ground'
  | 'grass'
  | 'rock'
  | 'dark';

export interface PokemonClima {
  id: number; // numero de la Pokedex
  nombre: string;
  tipos: TipoPokemon[];
}

// [nombre del clima, sentimiento, frase]
export type TextosClima = [string, string, string];

export interface Clima {
  clave: string;
  pokemon: PokemonClima;
  // Efectos animados del fondo, separados por "|". Ejemplo: 'rain:70,18,1.4|clouds:3,.6,d'
  efectos: string;
  cielo: [string, string, string]; // degradado de arriba a abajo
  colinas: [string, string];
  acento: string;
  fondoHoja: string; // fondo de la hoja de datos (movil)
  textoHoja: string;
  textos: { es: TextosClima; en: TextosClima };
}

// Los 30 climas de la app, cada uno con su Pokemon, su cielo, sus efectos y el sentimiento que transmite.
// Formato de "efectos": nombre:parametros separados por coma, y varios separados por "|".

// ...tipos recoge uno o dos tipos y los devuelve juntos en una lista
function pk(id: number, nombre: string, ...tipos: TipoPokemon[]): PokemonClima {
  return { id, nombre, tipos };
}

function clima(
  clave: string,
  pokemon: PokemonClima,
  efectos: string,
  cielo: [string, string, string],
  colinas: [string, string],
  acento: string,
  fondoHoja: string,
  textoHoja: string,
  es: TextosClima,
  en: TextosClima,
): Clima {
  return { clave, pokemon, efectos, cielo, colinas, acento, fondoHoja, textoHoja, textos: { es, en } };
}

export const CLIMAS: Clima[] = [
  clima(
    'despejado',
    pk(38, 'Ninetales', 'fire'),
    'sun|clouds:2,.8,l',
    ['#1d6fcf', '#5fb4ff', '#ffe9a8'],
    ['#2e9b52', '#46b866'],
    '#ff9f1c',
    '#fffaf0',
    '#2a2a2a',
    ['Despejado', 'Alegría', 'Día perfecto para salir a la calle.'],
    ['Clear', 'Joy', 'A perfect day to go outside.'],
  ),
  clima(
    'pocas-nubes',
    pk(333, 'Swablu', 'normal', 'flying'),
    'sun:.7|clouds:3,.9,l',
    ['#2a78d1', '#6db8f5', '#e2f1ff'],
    ['#3a9b5e', '#55b873'],
    '#2f8bff',
    '#f6fbff',
    '#1f2d3d',
    ['Pocas nubes', 'Ligereza', 'Cuatro nubes y mucho cielo.'],
    ['Few clouds', 'Lightness', 'A few clouds and lots of sky.'],
  ),
  clima(
    'dispersas',
    pk(351, 'Castform', 'normal'),
    'clouds:5,.85,l|sun:.5',
    ['#4a6f9c', '#8fb2d6', '#e4ecf4'],
    ['#5d8a64', '#76a27d'],
    '#3d78c9',
    '#f3f6fa',
    '#243040',
    ['Nubes dispersas', 'Placidez', 'Entre claros y nubes, sin prisa.'],
    ['Scattered clouds', 'Calm', 'Between clouds and sun, no rush.'],
  ),
  clima(
    'nublado',
    pk(334, 'Altaria', 'dragon', 'flying'),
    'clouds:5,.9,l',
    ['#4a5568', '#8791a3', '#c9ced8'],
    ['#56637a', '#6d7b92'],
    '#5f86d9',
    '#eef0f4',
    '#2a3140',
    ['Nublado', 'Serenidad', 'Luz suave, sin prisas.'],
    ['Cloudy', 'Serenity', 'Soft light, no hurry.'],
  ),
  clima(
    'cubierto',
    pk(426, 'Drifblim', 'ghost', 'flying'),
    'clouds:7,.9,d',
    ['#3b4350', '#6b7482', '#a4abb7'],
    ['#3a4452', '#4b5667'],
    '#8aa6e0',
    '#e9ebef',
    '#262d38',
    ['Cubierto', 'Melancolía', 'Gris por todas partes, hasta en el ánimo.'],
    ['Overcast', 'Melancholy', 'Grey everywhere, even in the mood.'],
  ),
  clima(
    'llovizna',
    pk(183, 'Marill', 'water', 'fairy'),
    'rain:40,9,2.2|clouds:4,.7,d',
    ['#2f4663', '#587ba3', '#a7c2de'],
    ['#233650', '#2e4766'],
    '#72b2ff',
    '#17233a',
    '#e6eefb',
    ['Llovizna', 'Ternura', 'Esa lluvia fina que casi ni moja.'],
    ['Drizzle', 'Tenderness', 'That fine rain that hardly wets you.'],
  ),
  clima(
    'lluvia',
    pk(249, 'Lugia', 'psychic', 'flying'),
    'rain:70,18,1.4|clouds:3,.6,d',
    ['#141f3f', '#35558f', '#8db1e6'],
    ['#0e1730', '#17254a'],
    '#8fb8ff',
    '#121b36',
    '#e8efff',
    ['Lluvia', 'Calma', 'Un día para quedarse dentro, con la lluvia de fondo.'],
    ['Rain', 'Calm', 'A day to stay in, with the rain as background.'],
  ),
  clima(
    'lluvia-fuerte',
    pk(382, 'Kyogre', 'water'),
    'rain:140,24,.55|clouds:5,.9,d',
    ['#0a1630', '#1d3a6e', '#3d6aa8'],
    ['#07101f', '#0e1d38'],
    '#56a0ff',
    '#0e1a30',
    '#e4eeff',
    ['Lluvia fuerte', 'Furia', 'El cielo se vacía de golpe.'],
    ['Heavy rain', 'Fury', 'The sky empties all at once.'],
  ),
  clima(
    'lluvia-helada',
    pk(584, 'Vanilluxe', 'ice'),
    'rain:70,14,1,#cfe9ffcc|snow:20,4,6',
    ['#2c4258', '#5f86a6', '#b9d6e8'],
    ['#8fb1c9', '#b4cfe0'],
    '#4fb0e8',
    '#e6f1f8',
    '#17314a',
    ['Lluvia helada', 'Escalofrío', 'Cada gota se hiela al tocar el suelo.'],
    ['Freezing rain', 'Shiver', 'Every drop freezes on the ground.'],
  ),
  clima(
    'tormenta',
    pk(145, 'Zapdos', 'electric', 'flying'),
    'rain:110,22,.6|flash|bolt',
    ['#0d0a22', '#2c1f5c', '#5b3f9e'],
    ['#07061a', '#120c30'],
    '#ffd23f',
    '#130e30',
    '#f1ecff',
    ['Tormenta', 'Tensión', 'El cielo está cargado. Mejor dentro.'],
    ['Thunderstorm', 'Tension', 'The sky is charged. Better stay in.'],
  ),
  clima(
    'tormenta-seca',
    pk(243, 'Raikou', 'electric'),
    'clouds:5,.9,d|flash|bolt',
    ['#2a2230', '#6a4a52', '#d08a5a'],
    ['#2a1a1e', '#40262a'],
    '#ffcc33',
    '#241a1e',
    '#ffe9d9',
    ['Tormenta seca', 'Electricidad', 'Aire cargado: truenos sin una gota.'],
    ['Dry thunderstorm', 'Electricity', 'Charged air: thunder without a drop.'],
  ),
  clima(
    'tormenta-fuerte',
    pk(642, 'Thundurus', 'electric', 'flying'),
    'rain:150,24,.5|clouds:6,.95,d|flash|bolt|wind:10',
    ['#05040f', '#1a1038', '#3a2468'],
    ['#020208', '#0a0620'],
    '#ffe033',
    '#0b0720',
    '#f3efff',
    ['Tormenta fuerte', 'Caos', 'Rayos y viento: refúgiate.'],
    ['Severe storm', 'Chaos', 'Lightning and wind: take shelter.'],
  ),
  clima(
    'nieve-ligera',
    pk(10103, 'Ninetales de Alola', 'ice', 'fairy'),
    'snow:30,5,9|clouds:3,.6,l',
    ['#3a6a8c', '#9bcbe6', '#f0faff'],
    ['#e1f2fb', '#f7fcff'],
    '#35a7d8',
    '#f4fbff',
    '#173a55',
    ['Nieve ligera', 'Pureza', 'Unos copos suaves, como de cuento.'],
    ['Light snow', 'Purity', 'Soft flakes, like in a fairy tale.'],
  ),
  clima(
    'nieve',
    pk(144, 'Articuno', 'ice', 'flying'),
    'snow:60,7,8|clouds:3,.6,l',
    ['#1f4a69', '#6fb0d4', '#d6f1ff'],
    ['#cfe8f5', '#f2faff'],
    '#2aa8d6',
    '#f1faff',
    '#12354d',
    ['Nieve', 'Silencio', 'Todo suena más bajito cuando nieva.'],
    ['Snow', 'Silence', 'Everything sounds softer when it snows.'],
  ),
  clima(
    'ventisca',
    pk(460, 'Abomasnow', 'grass', 'ice'),
    'snow:110,5,2.5|wind:20|clouds:4,.9,l',
    ['#4a5f72', '#9fb4c6', '#e9f0f5'],
    ['#dfe9f0', '#f1f6f9'],
    '#4a8fbf',
    '#eef4f8',
    '#1b3347',
    ['Ventisca', 'Aislamiento', 'No se ve nada: quédate en casa.'],
    ['Blizzard', 'Isolation', 'You cannot see a thing: stay home.'],
  ),
  clima(
    'aguanieve',
    pk(362, 'Glalie', 'ice'),
    'rain:45,10,1.4|snow:35,5,5|clouds:5,.8,d',
    ['#3b4a5c', '#72879b', '#b6c4d0'],
    ['#5d7083', '#7d909f'],
    '#69a8d8',
    '#e8eef3',
    '#1f3345',
    ['Aguanieve', 'Desapacible', 'Ni lluvia ni nieve: solo frío húmedo.'],
    ['Sleet', 'Bleak', 'Neither rain nor snow: just damp cold.'],
  ),
  clima(
    'neblina',
    pk(425, 'Drifloon', 'ghost', 'flying'),
    'fog:3,.45',
    ['#6c7f86', '#a9b9bd', '#dfe7e8'],
    ['#7f9296', '#9db0b3'],
    '#8d7fd1',
    '#eef3f3',
    '#2c3b3e',
    ['Neblina', 'Quietud', 'Todo suena lejos y se ve blando.'],
    ['Mist', 'Stillness', 'Everything sounds far and looks soft.'],
  ),
  clima(
    'niebla',
    pk(200, 'Misdreavus', 'ghost'),
    'fog:5,.6',
    ['#3a4543', '#7c8a86', '#bcc7c3'],
    ['#3d4745', '#58645f'],
    '#b9a6e8',
    '#e6ebe9',
    '#2a3532',
    ['Niebla', 'Misterio', 'Se ve poco… y se intuye mucho.'],
    ['Fog', 'Mystery', 'You see little… and sense a lot.'],
  ),
  clima(
    'calima',
    pk(450, 'Hippowdon', 'ground'),
    'dust:60,#e7b36fcc|wind:8',
    ['#8a5a2b', '#d39a58', '#f2d6a0'],
    ['#6d4420', '#8c5a2c'],
    '#c4731c',
    '#fbefd9',
    '#4a2c10',
    ['Calima', 'Aridez', 'El aire sabe a arena del Sáhara.'],
    ['Dust haze', 'Aridity', 'The air tastes of Saharan sand.'],
  ),
  clima(
    'humo',
    pk(324, 'Torkoal', 'fire'),
    'smoke:14|embers:14|clouds:3,.6,d',
    ['#3a2a22', '#7a5a48', '#c49a7a'],
    ['#2a1d17', '#3d2b21'],
    '#ff8a3c',
    '#2c1f19',
    '#fbeadd',
    ['Humo', 'Inquietud', 'Huele a quemado: evita el aire libre.'],
    ['Smoke', 'Unease', 'It smells of burning: avoid the open air.'],
  ),
  clima(
    'viento',
    pk(384, 'Rayquaza', 'dragon', 'flying'),
    'wind:30|clouds:3,.7,l',
    ['#07424f', '#1fa99c', '#b8f5e8'],
    ['#0a4a4a', '#127a6a'],
    '#009f86',
    '#effffb',
    '#073a3a',
    ['Viento fuerte', 'Libertad', 'Hoy el aire manda: sujeta el sombrero.'],
    ['Strong wind', 'Freedom', 'The air rules today: hold your hat.'],
  ),
  clima(
    'tornado',
    pk(641, 'Tornadus', 'flying'),
    'clouds:6,.95,d|wind:16|tornado|rain:60,16,.7',
    ['#1a1f1a', '#3d4a3a', '#7a8a5a'],
    ['#0f130f', '#1c2419'],
    '#b9e86c',
    '#141b14',
    '#eaf5dc',
    ['Tornado', 'Peligro', 'Rotación en el cielo: busca refugio.'],
    ['Tornado', 'Danger', 'Rotation in the sky: find shelter.'],
  ),
  clima(
    'calor',
    pk(6, 'Charizard', 'fire', 'flying'),
    'sun|heat',
    ['#c4501a', '#f58a3a', '#ffd07a'],
    ['#a14518', '#c0581f'],
    '#ff7a1a',
    '#fff3e3',
    '#4a1f08',
    ['Calor', 'Energía', 'Sol alto y chicharras: hidrátate.'],
    ['Hot', 'Energy', 'High sun and cicadas: stay hydrated.'],
  ),
  clima(
    'calor-extremo',
    pk(219, 'Magcargo', 'fire', 'rock'),
    'sun:1.1|heat|embers:20',
    ['#3a0d06', '#d4441c', '#ffb55a'],
    ['#2a0904', '#4a1308'],
    '#ff9a4a',
    '#2a0d06',
    '#ffeadb',
    ['Calor extremo', 'Intensidad', 'El aire pesa. Busca sombra y bebe agua.'],
    ['Extreme heat', 'Intensity', 'The air is heavy. Find shade and drink water.'],
  ),
  clima(
    'ola-de-calor',
    pk(383, 'Groudon', 'ground'),
    'sun:1.4|heat|embers:34',
    ['#2a0500', '#a3200a', '#ff7a1f'],
    ['#1a0300', '#380a04'],
    '#ff5a1a',
    '#230602',
    '#ffe6d6',
    ['Ola de calor', 'Agobio', 'El aire quema. Evita salir.'],
    ['Heat wave', 'Oppression', 'The air burns. Avoid going out.'],
  ),
  clima(
    'helada',
    pk(471, 'Glaceon', 'ice'),
    'snow:12,3,14|sun:.6',
    ['#2d5a85', '#79b0d8', '#d9eefc'],
    ['#c8e0f0', '#e3f1fa'],
    '#2f9fd6',
    '#f1f8fd',
    '#12324d',
    ['Helada', 'Crudeza', 'Cielo limpio y suelo de cristal.'],
    ['Frost', 'Harshness', 'Clear sky and glass-like ground.'],
  ),
  clima(
    'frio-extremo',
    pk(378, 'Regice', 'ice'),
    'snow:40,3,10|stars:40',
    ['#0d2640', '#2c5f8c', '#a8d4ee'],
    ['#bcd9ec', '#d8ecf8'],
    '#5ec6f2',
    '#e9f6fd',
    '#0f2d47',
    ['Frío extremo', 'Gelidez', 'El aire duele al respirar.'],
    ['Extreme cold', 'Frigidity', 'Breathing the air hurts.'],
  ),
  clima(
    'noche',
    pk(488, 'Cresselia', 'psychic'),
    'moon|stars:70',
    ['#070b24', '#1a1f5a', '#3d3a8c'],
    ['#04061a', '#0c1038'],
    '#c9b6ff',
    '#0b1030',
    '#e9e6ff',
    ['Noche despejada', 'Ensueño', 'Noche despejada, mira hacia arriba.'],
    ['Clear night', 'Dreaminess', 'Clear night: look up.'],
  ),
  clima(
    'noche-nublada',
    pk(197, 'Umbreon', 'dark'),
    'stars:25|moon:.6|clouds:4,.8,d',
    ['#080a1c', '#1a1e3c', '#3b3f66'],
    ['#04050f', '#0c0f24'],
    '#e8d65c',
    '#0d1022',
    '#e8e8f8',
    ['Noche nublada', 'Recogimiento', 'Nubes sobre la luna: tiempo de manta.'],
    ['Cloudy night', 'Cosiness', 'Clouds over the moon: blanket time.'],
  ),
  clima(
    'noche-lluviosa',
    pk(245, 'Suicune', 'water'),
    'rain:80,14,1|clouds:4,.8,d',
    ['#070d22', '#16284d', '#2f4f86'],
    ['#040815', '#0b1530'],
    '#7fc8ff',
    '#0c162c',
    '#e6f0ff',
    ['Lluvia nocturna', 'Nostalgia', 'Gotas contra la ventana, luz cálida dentro.'],
    ['Night rain', 'Nostalgia', 'Drops on the window, warm light inside.'],
  ),
];

export function buscarClima(clave: string): Clima {
  // find devuelve el primer clima con esa clave
  return CLIMAS.find((c) => c.clave === clave) ?? CLIMAS[0];
}

// Direccion del dibujo oficial de un Pokemon (imagenes del repositorio de PokeAPI)
export const SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';

export function dibujoDe(id: number): string {
  return SPRITES + 'other/official-artwork/' + id + '.png';
}

// Codigos de OpenWeather que tienen un clima propio
const POR_CODIGO: Record<number, string> = {
  212: 'tormenta-fuerte',
  221: 'tormenta-fuerte',
  502: 'lluvia-fuerte',
  503: 'lluvia-fuerte',
  504: 'lluvia-fuerte',
  511: 'lluvia-helada',
  522: 'lluvia-fuerte',
  531: 'lluvia-fuerte',
  600: 'nieve-ligera',
  602: 'ventisca',
  611: 'aguanieve',
  612: 'aguanieve',
  613: 'aguanieve',
  614: 'aguanieve',
  615: 'aguanieve',
  616: 'aguanieve',
  620: 'nieve-ligera',
  622: 'ventisca',
  711: 'humo',
  731: 'calima',
  741: 'niebla',
  751: 'calima',
  761: 'calima',
  762: 'humo',
  771: 'viento',
  781: 'tornado',
  801: 'pocas-nubes',
  802: 'dispersas',
  803: 'nublado',
};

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
  const propio = POR_CODIGO[datos.condicion];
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
    return propio ?? 'nieve';
  }
  if (grupo === 7) {
    return propio ?? 'neblina';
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
  return propio ?? 'cubierto';
}
