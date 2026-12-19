import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';

// ATOMO: una temperatura redondeada con su grado
@Component({
  selector: 'app-temperature',
  imports: [DecimalPipe],
  template: `<span [class]="tamano()">{{ valor() | number: '1.0-0' }}°</span>`,
  styles: `
    .s {
      font-size: 1rem;
      font-weight: 600;
    }
    .m {
      font-size: 1.4rem;
      font-weight: 700;
    }
    .l {
      font-size: var(--tam-temp, 4rem);
      font-weight: var(--peso-temp, 300);
      line-height: 1;
    }
  `,
})
export class TemperatureComponent {
  valor = input.required<number>();
  tamano = input<'s' | 'm' | 'l'>('s');
}
