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
      position: relative;
    }
    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: drop-shadow(0 22px 14px rgba(0, 0, 0, 0.4));
      animation: flotar 4.5s ease-in-out infinite;
    }
    :host(.quieto) img,
    :host(.quieto)::after {
      animation: none;
    }
    /* Pixel: el sprite cambia de forma en cada fotograma y su sombra difuminada
       temblaba. Se quita y se pone una sombra fija en el suelo */
    img.pixel {
      image-rendering: pixelated;
      filter: none;
    }
    :host(.es-pixel)::after {
      content: '';
      position: absolute;
      left: 25%;
      width: 50%;
      bottom: 4%;
      height: 5%;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.3);
      filter: blur(3px);
      animation: sombra 4.5s ease-in-out infinite;
    }
    @keyframes flotar {
      50% {
        transform: translateY(-9px);
      }
    }
    /* Cuando el Pokemon sube, la sombra se hace mas pequena y clara */
    @keyframes sombra {
      50% {
        transform: scale(0.85);
        opacity: 0.7;
      }
    }
  `,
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
