import { Component, computed, input } from '@angular/core';

import type { AspectoPokemon } from '../../../services/ajustes.service';

const BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';

// ATOMO: el dibujo de un Pokemon. Se mueve suavemente de arriba a abajo.
// "arte" = dibujo oficial; "pixel" = sprite animado de la 5a generacion (solo hasta el 649)
@Component({
  selector: 'app-pokemon',
  template: `<img [src]="url()" [alt]="nombre()" [class]="aspecto()" />`,
  styles: `
    :host {
      display: block;
      animation: flotar 4.5s ease-in-out infinite;
    }
    :host(.quieto) {
      animation: none;
    }
    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: drop-shadow(0 22px 14px rgba(0, 0, 0, 0.4));
    }
    .pixel {
      image-rendering: pixelated;
    }
    @keyframes flotar {
      50% {
        transform: translateY(-9px);
      }
    }
  `,
  host: { '[class.quieto]': '!animado()' },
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
