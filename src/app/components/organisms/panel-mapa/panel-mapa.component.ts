import type { AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { Component, effect, input, viewChild } from '@angular/core';
import * as L from 'leaflet';

import { environment } from '../../../../environments/environment';
import type { Ciudad } from '../../../models/tiempo.model';
import { TraducirPipe } from '../../../pipes/traducir.pipe';

// Capas del mapa de OpenWeather
const CAPAS = [
  { id: 'clouds_new', clave: 'mapa.capa.nubes' },
  { id: 'precipitation_new', clave: 'mapa.capa.lluvia' },
  { id: 'temp_new', clave: 'mapa.capa.temperatura' },
  { id: 'wind_new', clave: 'mapa.capa.viento' },
  { id: 'pressure_new', clave: 'mapa.capa.presion' },
];

// ORGANISMO: mapa con capas del tiempo (EXTRA). Se abre en una ventana sobre el tiempo
@Component({
  selector: 'app-panel-mapa',
  imports: [TraducirPipe],
  templateUrl: './panel-mapa.component.html',
  styleUrl: './panel-mapa.component.scss',
})
export class PanelMapaComponent implements AfterViewInit, OnDestroy {
  ciudad = input<Ciudad | null>(null);

  private contenedor = viewChild.required<ElementRef<HTMLDivElement>>('mapa');

  capas = CAPAS;
  capaActiva = CAPAS[0].id;

  private mapa?: L.Map;
  private capaTiempo?: L.TileLayer;
  private marca?: L.CircleMarker;

  constructor() {
    // Si cambia la ciudad con el mapa abierto, se centra en ella
    effect(() => {
      const ciudad = this.ciudad();
      if (ciudad && this.mapa) {
        this.centrar(ciudad);
      }
    });
  }

  ngAfterViewInit(): void {
    const ciudad = this.ciudad();
    let centro: L.LatLngExpression = [42.8, -1.64];
    let zoom = 5;
    if (ciudad) {
      centro = [ciudad.lat, ciudad.lon];
      zoom = 7;
    }
    this.mapa = L.map(this.contenedor().nativeElement, { zoomControl: false }).setView(centro, zoom);
    L.control.zoom({ position: 'topright' }).addTo(this.mapa);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 12,
    }).addTo(this.mapa);
    this.ponerCapa();
    if (ciudad) {
      this.centrar(ciudad);
    }
    // La ventana se anima al abrirse: Leaflet tiene que recalcular su tamano despues
    setTimeout(() => this.mapa?.invalidateSize(), 350);
  }

  ngOnDestroy(): void {
    this.mapa?.remove();
  }

  cambiarCapa(id: string): void {
    this.capaActiva = id;
    this.ponerCapa();
  }

  private centrar(ciudad: Ciudad): void {
    this.mapa?.setView([ciudad.lat, ciudad.lon], 7);
    this.marca?.remove();
    if (this.mapa) {
      this.marca = L.circleMarker([ciudad.lat, ciudad.lon], {
        radius: 8,
        color: '#fff',
        weight: 3,
        fillColor: '#2f6bff',
        fillOpacity: 1,
      }).addTo(this.mapa);
    }
  }

  private ponerCapa(): void {
    if (!this.mapa) {
      return;
    }
    this.capaTiempo?.remove();
    const url = environment.tilesUrl + '/map/' + this.capaActiva + '/{z}/{x}/{y}.png?appid=' + environment.apiKey;
    this.capaTiempo = L.tileLayer(url, { opacity: 0.7, maxZoom: 12 }).addTo(this.mapa);
  }
}
