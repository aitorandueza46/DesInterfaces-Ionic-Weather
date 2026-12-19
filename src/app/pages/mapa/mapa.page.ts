import type { ElementRef } from '@angular/core';
import { Component, effect, inject, viewChild } from '@angular/core';
import { IonContent, IonLabel, IonSegment, IonSegmentButton } from '@ionic/angular';
import * as L from 'leaflet';

import { environment } from '../../../environments/environment';
import { AppHeaderComponent } from '../../components/organisms/app-header/app-header.component';
import { TraducirPipe } from '../../pipes/traducir.pipe';
import { PrevisionService } from '../../services/prevision.service';

// Capas del mapa de OpenWeather
const CAPAS = [
  { id: 'clouds_new', clave: 'mapa.capa.nubes' },
  { id: 'precipitation_new', clave: 'mapa.capa.lluvia' },
  { id: 'temp_new', clave: 'mapa.capa.temperatura' },
  { id: 'wind_new', clave: 'mapa.capa.viento' },
  { id: 'pressure_new', clave: 'mapa.capa.presion' },
];

// PAGINA: mapa con capas del tiempo (EXTRA)
@Component({
  selector: 'app-mapa',
  imports: [AppHeaderComponent, IonContent, IonSegment, IonSegmentButton, IonLabel, TraducirPipe],
  templateUrl: './mapa.page.html',
  styleUrl: './mapa.page.scss',
})
export class MapaPage {
  private previsiones = inject(PrevisionService);
  private contenedor = viewChild.required<ElementRef<HTMLDivElement>>('mapa');

  capas = CAPAS;
  capaActiva = CAPAS[0].id;

  private mapa?: L.Map;
  private capaTiempo?: L.TileLayer;

  constructor() {
    // Cuando se elige otra ciudad, el mapa se centra en ella
    effect(() => {
      const ciudad = this.previsiones.ciudad();
      if (ciudad && this.mapa) {
        this.mapa.setView([ciudad.lat, ciudad.lon], 7);
      }
    });
  }

  // Se llama cada vez que se entra en la pestana
  ionViewDidEnter(): void {
    if (!this.mapa) {
      this.crearMapa();
    }
    // El contenedor estaba oculto: Leaflet tiene que recalcular su tamano
    // (se espera un momento a que termine la animacion de la pestana)
    setTimeout(() => this.mapa?.invalidateSize(), 300);
  }

  cambiarCapa(valor: string | number | undefined): void {
    this.capaActiva = String(valor);
    this.ponerCapa();
  }

  private crearMapa(): void {
    let centro: L.LatLngExpression = [42.8, -1.64];
    let zoom = 5;
    const ciudad = this.previsiones.ciudad();
    if (ciudad) {
      centro = [ciudad.lat, ciudad.lon];
      zoom = 7;
    }

    this.mapa = L.map(this.contenedor().nativeElement).setView(centro, zoom);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 12,
    }).addTo(this.mapa);
    this.ponerCapa();
  }

  private ponerCapa(): void {
    if (!this.mapa) {
      return;
    }
    if (this.capaTiempo) {
      this.capaTiempo.remove();
    }
    const url = environment.tilesUrl + '/map/' + this.capaActiva + '/{z}/{x}/{y}.png?appid=' + environment.apiKey;
    this.capaTiempo = L.tileLayer(url, { opacity: 0.7, maxZoom: 12 }).addTo(this.mapa);
  }
}
