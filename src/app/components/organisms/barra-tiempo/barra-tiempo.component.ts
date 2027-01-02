import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronDown, location, map, settingsSharp, star, starOutline } from 'ionicons/icons';

import type { Ciudad } from '../../../models/tiempo.model';
import { AjustesService } from '../../../services/ajustes.service';
import { IdiomaService } from '../../../services/idioma.service';
import { PrevisionService } from '../../../services/prevision.service';

@Component({
  selector: 'app-barra-tiempo',
  imports: [IonIcon],
  templateUrl: './barra-tiempo.component.html',
  styleUrl: './barra-tiempo.component.scss',
})
export class BarraTiempoComponent {
  idiomas = inject(IdiomaService);
  private previsiones = inject(PrevisionService);
  ajustes = inject(AjustesService);
  private router = inject(Router);
  ciudad = this.previsiones.ciudad;

  constructor() {
    addIcons({ chevronDown, location, map, settingsSharp, star, starOutline });
  }

  nombreCiudad(): string {
    const ciudad = this.ciudad();
    if (ciudad) {
      return ciudad.nombre;
    }
    return this.idiomas.texto('lugares.elegir');
  }

  iconoEstrella(ciudad: Ciudad): string {
    if (this.ajustes.esGuardado(ciudad)) {
      return 'star';
    }
    return 'star-outline';
  }

  abrir(pantalla: string): void {
    // navigateByUrl cambia de ruta
    this.router.navigateByUrl('/tiempo/' + pantalla);
  }

  abrirAjustes(): void {
    this.ajustes.ventanaAbierta.set(true);
  }
}
