import { Component, input } from '@angular/core';

@Component({
  selector: 'app-temperature',
  templateUrl: './temperature.component.html',
  styleUrl: './temperature.component.scss',
})
export class TemperatureComponent {
  valor = input.required<number>();
  tamano = input<'s' | 'm' | 'l'>('s');
}
