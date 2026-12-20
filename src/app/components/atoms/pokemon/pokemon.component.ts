import { Component, computed, input } from '@angular/core';

import type { AspectoPokemon } from '../../../services/ajustes.service';

const BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';

// ATOMO: el dibujo de un Pokemon. Se mueve suavemente de arriba a abajo.
// "arte" = dibujo oficial; "pixel" = sprite animado de la 5a generacion (solo hasta el 649)
@Component({
  selector: 'app-pokemon',
  templateUrl: './pokemon.component.html',
  styleUrl: './pokemon.component.scss',
  host: { '[class.quieto]': '!animado()', '[class.es-pixel]': 'aspecto() === "pixel"' },
})
export class PokemonComponent {
  id = input.required<number>();
  nombre = input('');
  aspecto = input<AspectoPokemon>('arte');
  animado = input(true);

  url = computed(() => {
    if (this.aspecto() === 'pixel' && this.id() < 650) {
      return BASE + 'versions/generation-v/black-white/animated/' + this.id() + '.gif';
    }
    return BASE + 'other/official-artwork/' + this.id() + '.png';
  });
}
