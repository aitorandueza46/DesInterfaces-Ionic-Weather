import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronDown, location, map, settingsSharp, star, starOutline } from 'ionicons/icons';

import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { AjustesService } from '../../../services/ajustes.service';
import { IdiomaService } from '../../../services/idioma.service';
import { PrevisionService } from '../../../services/prevision.service';

@Component({
  selector: 'app-barra-tiempo',
  imports: [IonIcon, TraducirPipe],
  templateUrl: './barra-tiempo.component.html',
  styleUrl: './barra-tiempo.component.scss',
})
export class BarraTiempoComponent {
  private previsiones = inject(PrevisionService);
  private ajustes = inject(AjustesService);
  private idiomas = inject(IdiomaService);
  private router = inject(Router);

  lugar = computed(() => this.previsiones.ciudad()?.nombre ?? this.idiomas.t('lugares.elegir'));
  hayCiudad = computed(() => this.previsiones.ciudad() !== null);

  iconoEstrella = computed(() => {
    const ciudad = this.previsiones.ciudad();
    if (ciudad && this.ajustes.esGuardado(ciudad)) {
      return 'star';
    }
    return 'star-outline';
  });

  constructor() {
    addIcons({ chevronDown, location, map, settingsSharp, star, starOutline });
  }

  abrirLugares(): void {
    this.router.navigateByUrl('/tiempo/buscar');
  }

  abrirMapa(): void {
    this.router.navigateByUrl('/tiempo/mapa');
  }

  abrirAjustes(): void {
    this.ajustes.ventanaAbierta.set(true);
  }

  guardar(): void {
    const ciudad = this.previsiones.ciudad();
    if (ciudad) {
      this.ajustes.alternar(ciudad);
    }
  }
}
