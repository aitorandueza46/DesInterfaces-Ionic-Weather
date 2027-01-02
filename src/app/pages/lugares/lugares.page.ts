import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonContent, IonIcon, IonItem, IonLabel, IonList, IonListHeader, IonModal } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { locate, locationOutline, star } from 'ionicons/icons';

import { StatusMessageComponent } from '../../components/atoms/status-message/status-message.component';
import { CabeceraVentanaComponent } from '../../components/molecules/cabecera-ventana/cabecera-ventana.component';
import { SearchFormComponent } from '../../components/molecules/search-form/search-form.component';
import type { Ciudad } from '../../models/tiempo.model';
import { AjustesService } from '../../services/ajustes.service';
import { GeocodingService } from '../../services/geocoding.service';
import { IdiomaService } from '../../services/idioma.service';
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
    CabeceraVentanaComponent,
    SearchFormComponent,
    StatusMessageComponent,
  ],
  templateUrl: './lugares.page.html',
  styleUrl: './lugares.page.scss',
})
export class LugaresPage {
  idiomas = inject(IdiomaService);
  abierto = signal(true);
  // Ciudades parecidas entre las que elegir (si la busqueda da mas de una)
  candidatas = signal<Ciudad[]>([]);
  // Clave del texto de error de la busqueda ('' = ninguno)
  error = signal('');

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
    this.error.set('');
    this.geocoding.buscar(texto).subscribe({
      next: (respuesta) => this.mostrar(respuesta),
      error: () => this.error.set('error.api'),
    });
  }

  // Con una sola ciudad la abre; con varias las ensena para elegir
  private mostrar(respuesta: any[]): void {
    const ciudades: Ciudad[] = [];
    for (const dato of respuesta) {
      ciudades.push(this.geocoding.aCiudad(dato));
    }

    if (ciudades.length === 0) {
      this.error.set('error.ciudad');
    } else if (ciudades.length === 1) {
      this.elegir(ciudades[0]);
    } else {
      this.candidatas.set(ciudades);
    }
  }

  elegir(ciudad: Ciudad): void {
    this.candidatas.set([]);
    this.previsiones.cargar(ciudad);
    this.abierto.set(false);
  }

  usarMiUbicacion(): void {
    this.previsiones.miUbicacion();
    this.abierto.set(false);
  }
}
