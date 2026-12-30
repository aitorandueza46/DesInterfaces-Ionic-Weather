import type { ElementRef, OnDestroy } from '@angular/core';
import { Component, computed, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonModal } from '@ionic/angular';
import * as L from 'leaflet';

import { environment } from '../../../environments/environment';
import { CabeceraVentanaComponent } from '../../components/molecules/cabecera-ventana/cabecera-ventana.component';
import type { Ciudad } from '../../models/tiempo.model';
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

// El mapa del tiempo con capas. Se ve como una ventana sobre la pantalla del tiempo
@Component({
  selector: 'app-mapa',
  imports: [IonModal, IonContent, CabeceraVentanaComponent, TraducirPipe],
  templateUrl: './mapa.page.html',
  styleUrl: './mapa.page.scss',
})
export class MapaPage implements OnDestroy {
  abierto = signal(true);

  private previsiones = inject(PrevisionService);
  private router = inject(Router);
  private ciudad = computed(() => this.previsiones.prevision()?.ciudad ?? null);
  private contenedor = viewChild<ElementRef<HTMLDivElement>>('mapa');

  capas = CAPAS;
  capaActiva = CAPAS[0].id;

  private mapa?: L.Map;
  private capaTiempo?: L.TileLayer;
  private marca?: L.CircleMarker;

  constructor() {
    // El hueco del mapa aparece cuando la ventana ya ha pintado su contenido
    effect(() => {
      const hueco = this.contenedor();
      if (hueco && !this.mapa) {
        this.crearMapa(hueco.nativeElement);
      }
    });
    // Si cambia la ciudad con el mapa abierto, se centra en ella
    effect(() => {
      const ciudad = this.ciudad();
      if (ciudad && this.mapa) {
        this.centrar(ciudad);
      }
    });
  }

  // Al cerrarse la ventana se vuelve a la pantalla del tiempo
  volver(): void {
    this.router.navigateByUrl('/tiempo');
  }

  private crearMapa(hueco: HTMLDivElement): void {
    const ciudad = untracked(() => this.ciudad());
    let centro: L.LatLngExpression = [42.8, -1.64];
    let zoom = 5;
    if (ciudad) {
      centro = [ciudad.lat, ciudad.lon];
      zoom = 7;
    }
    this.mapa = L.map(hueco, { zoomControl: false }).setView(centro, zoom);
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
