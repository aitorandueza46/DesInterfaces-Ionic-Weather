import { Component, inject } from '@angular/core';
import { IonItem, IonLabel, IonList, IonListHeader, IonSegment, IonSegmentButton, IonToggle } from '@ionic/angular';

import { CLIMAS } from '../../../data/climas';
import { TraducirPipe } from '../../../pipes/traducir.pipe';
import type { AspectoPokemon } from '../../../services/ajustes.service';
import { AjustesService } from '../../../services/ajustes.service';
import { IdiomaService } from '../../../services/idioma.service';
import { LanguageSelectorComponent } from '../language-selector/language-selector.component';

const BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/';

// MOLECULA: ajustes de la app (idioma, aspecto del Pokemon, animaciones, ubicacion al abrir)
@Component({
  selector: 'app-panel-ajustes',
  imports: [
    IonList,
    IonListHeader,
    IonItem,
    IonLabel,
    IonSegment,
    IonSegmentButton,
    IonToggle,
    TraducirPipe,
    LanguageSelectorComponent,
  ],
  template: `
    <ion-list>
      <ion-item>
        <ion-label>{{ 'ajustes.idioma' | traducir }}</ion-label>
        <app-language-selector></app-language-selector>
      </ion-item>

      <ion-item>
        <ion-label>{{ 'ajustes.aspecto' | traducir }}</ion-label>
        <ion-segment class="corto" [value]="ajustes.aspecto()" (ionChange)="cambiarAspecto($event.detail.value)">
          <ion-segment-button value="arte">{{ 'ajustes.arte' | traducir }}</ion-segment-button>
          <ion-segment-button value="pixel">{{ 'ajustes.pixel' | traducir }}</ion-segment-button>
        </ion-segment>
      </ion-item>

      <ion-item>
        <ion-toggle [checked]="ajustes.animaciones()" (ionChange)="ajustes.cambiarAnimaciones($event.detail.checked)">
          {{ 'ajustes.animaciones' | traducir }}
        </ion-toggle>
      </ion-item>

      <ion-item>
        <ion-toggle
          [checked]="ajustes.abrirConUbicacion()"
          (ionChange)="ajustes.cambiarAbrirConUbicacion($event.detail.checked)"
        >
          {{ 'ajustes.ubicacion' | traducir }}
        </ion-toggle>
      </ion-item>

      <ion-list-header>{{ 'ajustes.climas' | traducir }} ({{ climas.length }})</ion-list-header>
      @for (clima of climas; track clima.clave) {
        <ion-item>
          <img slot="start" [src]="dibujo(clima.pokemon.id)" [alt]="clima.pokemon.nombre" />
          <ion-label>
            <h3>{{ nombreDe(clima.clave) }}</h3>
            <p>{{ clima.pokemon.nombre }}</p>
          </ion-label>
        </ion-item>
      }
    </ion-list>
  `,
  styles: `
    img {
      width: 40px;
      height: 40px;
      object-fit: contain;
    }
    .corto {
      width: 160px;
    }
  `,
})
export class PanelAjustesComponent {
  ajustes = inject(AjustesService);
  private idiomas = inject(IdiomaService);
  climas = CLIMAS;

  dibujo(id: number): string {
    return BASE + id + '.png';
  }

  nombreDe(clave: string): string {
    const clima = CLIMAS.find((c) => c.clave === clave);
    if (!clima) {
      return clave;
    }
    return clima.textos[this.idiomas.idioma()][0];
  }

  cambiarAspecto(valor: string | number | undefined): void {
    this.ajustes.cambiarAspecto(valor as AspectoPokemon);
  }
}
