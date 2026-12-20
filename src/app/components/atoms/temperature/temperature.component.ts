import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';

// ATOMO: una temperatura redondeada con su grado
@Component({
  selector: 'app-temperature',
  imports: [DecimalPipe],
  templateUrl: './temperature.component.html',
  styleUrl: './temperature.component.scss',
})
export class TemperatureComponent {
  valor = input.required<number>();
  tamano = input<'s' | 'm' | 'l'>('s');
}
