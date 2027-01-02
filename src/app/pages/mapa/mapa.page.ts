import type { OnDestroy } from '@angular/core';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonModal } from '@ionic/angular';
import * as L from 'leaflet';

import { environment } from '../../../environments/environment';
import { CabeceraVentanaComponent } from '../../components/molecules/cabecera-ventana/cabecera-ventana.component';
import { AjustesService } from '../../services/ajustes.service';
import { IdiomaService } from '../../services/idioma.service';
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
  imports: [IonModal, IonContent, CabeceraVentanaComponent],
  templateUrl: './mapa.page.html',
  styleUrl: './mapa.page.scss',
})
export class MapaPage implements OnDestroy {
  idiomas = inject(IdiomaService);
  abierto = signal(true);
  capas = CAPAS;
  capaActiva = CAPAS[0].id;

  private previsiones = inject(PrevisionService);
  private router = inject(Router);
  private ajustes = inject(AjustesService);
  // any: los objetos de la libreria Leaflet (su nombre corto es L)
  private mapa: any;
  private capaTiempo: any;

  // Se llama cuando la ventana ya esta abierta (antes el mapa no tiene tamano)
  crearMapa(): void {
    // La ciudad que se esta viendo; si todavia no hay, la ultima guardada
    const ciudad = this.previsiones.ciudad() ?? this.ajustes.ultima();

    // 1. Crea el mapa dentro del <div id="mapa">, centrado en la ciudad y con zoom 7
    this.mapa = L.map('mapa', { zoomControl: false }).setView([ciudad.lat, ciudad.lon], 7);

    // 2. Los botones + y - arriba a la derecha
    L.control.zoom({ position: 'topright' }).addTo(this.mapa);

    // 3. El dibujo del mapa son cuadrados de OpenStreetMap.
    //    Leaflet cambia {z} por el zoom y {x} {y} por la posicion de cada cuadrado
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 12,
    }).addTo(this.mapa);

    // 4. Un circulo azul que marca la ciudad
    const marca = { radius: 8, color: '#fff', weight: 3, fillColor: '#2f6bff', fillOpacity: 1 };
    L.circleMarker([ciudad.lat, ciudad.lon], marca).addTo(this.mapa);

    // 5. Encima, la capa del tiempo
    this.cambiarCapa(this.capaActiva);
  }

  cambiarCapa(id: string): void {
    this.capaActiva = id;
    // Quita la capa anterior, si habia
    if (this.capaTiempo) {
      this.capaTiempo.remove();
    }
    // Otros cuadrados, de OpenWeather, semitransparentes para que se vea el mapa debajo
    const url = environment.tilesUrl + '/map/' + id + '/{z}/{x}/{y}.png?appid=' + environment.apiKey;
    this.capaTiempo = L.tileLayer(url, { opacity: 0.7, maxZoom: 12 }).addTo(this.mapa);
  }

  // Al cerrarse la ventana se vuelve a la pantalla del tiempo
  volver(): void {
    this.router.navigateByUrl('/tiempo');
  }

  // Al salir se borra el mapa para liberar memoria
  ngOnDestroy(): void {
    if (this.mapa) {
      this.mapa.remove();
    }
  }
}
