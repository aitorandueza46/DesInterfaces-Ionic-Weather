import type { ElementRef, OnDestroy } from '@angular/core';
import { Component, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonModal } from '@ionic/angular';
import * as L from 'leaflet';

import { environment } from '../../../environments/environment';
import { CabeceraVentanaComponent } from '../../components/molecules/cabecera-ventana/cabecera-ventana.component';
import { TraducirPipe } from '../../pipes/traducir.pipe';
import { AjustesService } from '../../services/ajustes.service';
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
  capas = CAPAS;
  capaActiva = CAPAS[0].id;

  private previsiones = inject(PrevisionService);
  private router = inject(Router);
  private ajustes = inject(AjustesService);
  // viewChild devuelve el elemento del HTML marcado con #mapa
  private contenedor = viewChild<ElementRef<HTMLDivElement>>('mapa');
  private mapa?: L.Map;
  private capaTiempo?: L.TileLayer;

  // Se llama cuando la ventana ya esta abierta (antes el mapa no tiene tamano)
  crearMapa(): void {
    const ciudad = this.previsiones.ciudad() ?? this.ajustes.ultima();
    const centro: L.LatLngTuple = [ciudad.lat, ciudad.lon];
    // Funciones de Leaflet: L.map crea el mapa, setView lo centra y addTo le anade cosas
    this.mapa = L.map(this.contenedor()!.nativeElement, { zoomControl: false }).setView(centro, 7);
    L.control.zoom({ position: 'topright' }).addTo(this.mapa);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 12,
    }).addTo(this.mapa);
    L.circleMarker(centro, { radius: 8, color: '#fff', weight: 3, fillColor: '#2f6bff', fillOpacity: 1 }).addTo(
      this.mapa,
    );
    this.cambiarCapa(this.capaActiva);
  }

  cambiarCapa(id: string): void {
    this.capaActiva = id;
    // remove quita la capa anterior (?. no hace nada si no habia)
    this.capaTiempo?.remove();
    const url = environment.tilesUrl + '/map/' + id + '/{z}/{x}/{y}.png?appid=' + environment.apiKey;
    this.capaTiempo = L.tileLayer(url, { opacity: 0.7, maxZoom: 12 }).addTo(this.mapa!);
  }

  // Al cerrarse la ventana se vuelve a la pantalla del tiempo
  volver(): void {
    this.router.navigateByUrl('/tiempo');
  }

  ngOnDestroy(): void {
    this.mapa?.remove();
  }
}
