// Modelos de la app

export interface Ciudad {
  nombre: string;
  pais: string;
  region?: string;
  lat: number;
  lon: number;
}

// El tiempo en un momento (ahora o un tramo de 3 horas)
export interface Tiempo {
  fecha: Date; // hora de la ciudad (se lee con los getters UTC)
  temp: number;
  sensacion: number;
  humedad: number;
  vientoKmh: number;
  rafagaKmh: number; // 0 si la API no la da
  vientoGrados: number;
  probLluvia: number; // 0-100
  precipitacionMm: number;
  icono: string; // 01d, 10n...
  condicion: number; // 800 despejado, 501 lluvia...
  descripcion: string;
  uv?: number;
  presion: number;
  visibilidadKm: number;
  nubes: number;
}

export interface Dia {
  fecha: Date;
  min: number;
  max: number;
  probLluvia: number;
  icono: string;
  descripcion: string;
  uv?: number;
  tramos: Tiempo[];
}

// Todo lo que pinta la pantalla del tiempo
export interface Prevision {
  ciudad: Ciudad;
  actual: Tiempo;
  dias: Dia[];
  proximas: Tiempo[];
  amanecer: Date;
  atardecer: Date;
}
