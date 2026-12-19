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
