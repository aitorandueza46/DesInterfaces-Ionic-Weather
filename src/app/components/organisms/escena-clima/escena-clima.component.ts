import { Component, input } from '@angular/core';

import type { Clima } from '../../../models/clima.model';
import type { AspectoPokemon } from '../../../services/ajustes.service';
import { EfectosClimaComponent } from '../../atoms/efectos-clima/efectos-clima.component';
import { PokemonComponent } from '../../atoms/pokemon/pokemon.component';

// ORGANISMO: el paisaje del clima: cielo, efectos, colinas y el Pokemon
@Component({
  selector: 'app-escena-clima',
  imports: [EfectosClimaComponent, PokemonComponent],
  template: `
    <app-efectos-clima [efectos]="clima().efectos" [activo]="animaciones()"></app-efectos-clima>
    <i class="colina izquierda"></i>
    <i class="colina derecha"></i>
    <i class="colina centro"></i>
    <app-pokemon
      class="pokemon"
      [id]="clima().pokemon.id"
      [nombre]="clima().pokemon.nombre"
      [aspecto]="aspecto()"
      [animado]="animaciones()"
    ></app-pokemon>
  `,
  styleUrl: './escena-clima.component.scss',
  host: {
    '[style.background]': '"linear-gradient(" + clima().cielo.join(",") + ")"',
    '[style.--colina-1]': 'clima().colinas[0]',
    '[style.--colina-2]': 'clima().colinas[1]',
  },
})
export class EscenaClimaComponent {
  clima = input.required<Clima>();
  aspecto = input<AspectoPokemon>('arte');
  animaciones = input(true);
}
