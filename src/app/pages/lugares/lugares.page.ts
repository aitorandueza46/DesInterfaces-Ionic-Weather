import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonContent, IonIcon, IonItem, IonLabel, IonList, IonListHeader, IonModal } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { locate, locationOutline, star } from 'ionicons/icons';

import { StatusMessageComponent } from '../../components/atoms/status-message/status-message.component';
import { CabeceraVentanaComponent } from '../../components/molecules/cabecera-ventana/cabecera-ventana.component';
import { SearchFormComponent } from '../../components/molecules/search-form/search-form.component';
import type { Ciudad } from '../../models/tiempo.model';
import { TraducirPipe } from '../../pipes/traducir.pipe';
import { AjustesService } from '../../services/ajustes.service';
import { GeocodingService } from '../../services/geocoding.service';
import { PrevisionService } from '../../services/prevision.service';

// Buscar ciudades: por nombre, con mi ubicacion o entre las guardadas. Se ve como una ventana
@Component({
  selector: 'app-lugares',
  imports: [
    IonModal,
    IonContent,
    IonList,
    IonListHeader,
    IonItem,
    IonLabel,
    IonButton,
    IonIcon,
    TraducirPipe,
    CabeceraVentanaComponent,
    SearchFormComponent,
    StatusMessageComponent,
  ],
  templateUrl: './lugares.page.html',
  styleUrl: './lugares.page.scss',
})
export class LugaresPage {
  abierto = signal(true);
  // Ciudades parecidas entre las que elegir (si la busqueda da mas de una)
  candidatas = signal<Ciudad[]>([]);

  previsiones = inject(PrevisionService);
  ajustes = inject(AjustesService);
  private geocoding = inject(GeocodingService);
  private router = inject(Router);

  constructor() {
    addIcons({ locate, locationOutline, star });
  }

  // Al cerrarse la ventana se vuelve a la pantalla del tiempo
  volver(): void {
    this.router.navigateByUrl('/tiempo');
  }

  buscar(texto: string): void {
    this.candidatas.set([]);
    this.previsiones.errorBusqueda.set('');
    this.previsiones.buscando.set(true);
    this.geocoding.buscar(texto).subscribe({
      next: (ciudades) => {
        this.previsiones.buscando.set(false);
        if (ciudades.length === 0) {
          this.previsiones.errorBusqueda.set('error.ciudad');
        } else if (ciudades.length === 1) {
          this.elegir(ciudades[0]);
        } else {
          this.candidatas.set(ciudades);
        }
      },
      error: (error) => {
        this.previsiones.buscando.set(false);
        this.previsiones.errorBusqueda.set(this.previsiones.claveDeError(error));
      },
    });
  }

  elegir(ciudad: Ciudad): void {
    this.candidatas.set([]);
    this.previsiones.cargar(ciudad);
    this.abierto.set(false);
  }

  usarMiUbicacion(): void {
    this.previsiones.miUbicacion().subscribe({
      next: () => this.abierto.set(false),
      error: () => this.candidatas.set([]),
    });
  }
}
