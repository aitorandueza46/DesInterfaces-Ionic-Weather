import { Component, input } from '@angular/core';

// MOLECULA: ficha del Pokemon del clima (solo en el movil)
@Component({
  selector: 'app-tarjeta-pokemon',
  templateUrl: './tarjeta-pokemon.component.html',
  styleUrl: './tarjeta-pokemon.component.scss',
})
export class TarjetaPokemonComponent {
  nombre = input.required<string>();
  dibujo = input.required<string>();
  tipos = input('');
  frase = input('');
}
