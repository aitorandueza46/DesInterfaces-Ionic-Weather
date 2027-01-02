import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronDown, location, map, settingsSharp, star, starOutline } from 'ionicons/icons';

import { TraducirPipe } from '../../../pipes/traducir.pipe';
import { AjustesService } from '../../../services/ajustes.service';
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
  private router = inject(Router);
  ciudad = this.previsiones.ciudad;

  constructor() {
    addIcons({ chevronDown, location, map, settingsSharp, star, starOutline });
  }

  iconoEstrella(): string {
    const ciudad = this.ciudad();
    if (ciudad && this.ajustes.esGuardado(ciudad)) {
      return 'star';
    }
    return 'star-outline';
  }

  guardar(): void {
    this.ajustes.alternar(this.ciudad()!);
  }

  abrir(pantalla: string): void {
    // navigateByUrl cambia de ruta
    this.router.navigateByUrl('/tiempo/' + pantalla);
  }

  abrirAjustes(): void {
    this.ajustes.ventanaAbierta.set(true);
  }
}
