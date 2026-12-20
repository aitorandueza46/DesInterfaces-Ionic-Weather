import { Component, input } from '@angular/core';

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
