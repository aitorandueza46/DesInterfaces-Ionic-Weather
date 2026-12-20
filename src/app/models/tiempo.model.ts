// Modelos de datos de la app (ya traducidos desde las respuestas de OpenWeather)

export interface Ciudad {
  nombre: string;
  pais: string;
  region?: string;
  lat: number;
  lon: number;
}

// El tiempo en un instante concreto (ahora, una hora o un tramo de 3 horas)
export interface Tiempo {
  // Fecha en hora local de la ciudad (se lee con los getters UTC)
  fecha: Date;
  temp: number;
  sensacion: number;
  humedad: number;
  vientoKmh: number;
  rafagaKmh?: number;
  vientoGrados: number;
  probLluvia: number; // 0-100
  precipitacionMm: number;
  icono: string; // codigo de OpenWeather: 01d, 10n...
  condicion: number; // id de OpenWeather: 800 despejado, 501 lluvia...
  descripcion: string;
  uv?: number;
  presion?: number; // hPa
  visibilidadKm?: number;
  nubes?: number; // % de cielo cubierto
  puntoRocio?: number;
}

export interface Dia {
  fecha: Date;
  min: number;
  max: number;
  probLluvia: number;
  icono: string;
  descripcion: string;
  uv?: number;
  // Hoy: un tramo por hora. Resto de dias: un tramo cada 3 horas
  tramos: Tiempo[];
}

// Calidad del aire (indice de 1 a 5 y contaminantes en microgramos por m3)
export interface Aire {
  indice: number;
  componentes: Record<ClaveContaminante, number>;
}

export type ClaveContaminante = 'pm25' | 'pm10' | 'o3' | 'no2' | 'so2' | 'co';

export interface Prevision {
  ciudad: Ciudad;
  actual: Tiempo;
  dias: Dia[];
  // Las 8 proximas horas o tramos (unas 24 h, pasando de un dia al siguiente)
  proximas: Tiempo[];
  amanecer?: Date;
  atardecer?: Date;
  aire?: Aire;
  // true si One Call 3.0 no ha respondido (sin indice UV ni datos por hora)
  sinOneCall: boolean;
}

// ---- Respuestas de la API (solo los campos que usamos) ----

export interface RespGeo {
  name: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
}

export interface RespCondicion {
  id: number;
  description: string;
  icon: string;
}

export interface RespForecastItem {
  dt: number;
  main: { temp: number; feels_like: number; humidity: number; pressure: number };
  weather: RespCondicion[];
  wind: { speed: number; deg: number; gust?: number };
  clouds?: { all: number };
  visibility?: number;
  pop: number;
  rain?: { '3h'?: number };
  snow?: { '3h'?: number };
}

export interface RespForecast {
  list: RespForecastItem[];
  city: { name: string; country: string; timezone: number; sunrise?: number; sunset?: number };
}

// Tiempo de ahora mismo (/data/2.5/weather)
export interface RespActual {
  dt: number;
  timezone: number;
  main: { temp: number; feels_like: number; humidity: number; pressure: number };
  weather: RespCondicion[];
  wind: { speed: number; deg?: number; gust?: number };
  clouds?: { all: number };
  visibility?: number;
  rain?: { '1h'?: number };
  snow?: { '1h'?: number };
  sys: { sunrise?: number; sunset?: number; country?: string };
}

// Indice UV gratuito (/data/2.5/uvi y /uvi/forecast)
export interface RespUv {
  date: number;
  value: number;
}

// Calidad del aire (/data/2.5/air_pollution)
export interface RespAire {
  list: {
    main: { aqi: number };
    components: { co: number; no2: number; o3: number; so2: number; pm2_5: number; pm10: number };
  }[];
}

export interface RespOneCallBase {
  dt: number;
  temp: number;
  feels_like: number;
  humidity: number;
  uvi: number;
  wind_speed: number;
  wind_deg: number;
  wind_gust?: number;
  weather: RespCondicion[];
  rain?: { '1h'?: number };
  snow?: { '1h'?: number };
}

export interface RespOneCallHora extends RespOneCallBase {
  pop: number;
}

export interface RespOneCallDia {
  dt: number;
  temp: { min: number; max: number };
  pop: number;
  uvi: number;
  weather: RespCondicion[];
}

export interface RespOneCall {
  timezone_offset: number;
  current: RespOneCallBase;
  hourly: RespOneCallHora[];
  daily: RespOneCallDia[];
}
