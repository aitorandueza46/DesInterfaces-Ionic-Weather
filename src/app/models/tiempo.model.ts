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

export interface Prevision {
  ciudad: Ciudad;
  actual: Tiempo;
  dias: Dia[];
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
  main: { temp: number; feels_like: number; humidity: number };
  weather: RespCondicion[];
  wind: { speed: number; deg: number; gust?: number };
  pop: number;
  rain?: { '3h'?: number };
  snow?: { '3h'?: number };
}

export interface RespForecast {
  list: RespForecastItem[];
  city: { name: string; country: string; timezone: number };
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
