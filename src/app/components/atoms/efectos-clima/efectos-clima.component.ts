// Hecho con IA: los efectos de lluvia, nieve, nubes y demas

import { Component, computed, input } from '@angular/core';

import type { Efecto } from '../../../data/climas';

interface Elemento {
  clase: string; // clase CSS que le da la forma y el movimiento
  estilo: any; // posicion, tamano y duracion
}

@Component({
  selector: 'app-efectos-clima',
  templateUrl: './efectos-clima.component.html',
  styleUrl: './efectos-clima.component.scss',
})
export class EfectosClimaComponent {
  efectos = input.required<Efecto[]>();

  // La lista de todo lo que se dibuja (cada gota es un elemento)
  elementos = computed(() => {
    const lista: Elemento[] = [];
    for (const efecto of this.efectos()) {
      for (let i = 0; i < efecto.cantidad; i++) {
        lista.push({ clase: efecto.tipo, estilo: this.estilo(efecto, i) });
      }
    }
    return lista;
  });

  // Donde va el elemento numero i. Multiplicar y coger el resto (%) los reparte por la pantalla
  private estilo(efecto: Efecto, i: number): any {
    const izquierda = ((i * 37) % 100) + '%';
    const retraso = -((i * 23) % 60) + 'vh'; // empiezan fuera de la pantalla, a distintas alturas
    const variacion = 1 + (i % 4) * 0.2; // 1, 1.2, 1.4 o 1.6: para que no sean todos iguales
    const tamano = efecto.tamano ?? 0;
    const segundos = efecto.segundos ?? 0;

    switch (efecto.tipo) {
      case 'gota':
        return {
          left: izquierda,
          top: retraso,
          height: tamano * variacion * 0.8 + 'px',
          'animation-duration': segundos * variacion * 0.8 + 's',
        };
      case 'copo': {
        const lado = 2 + ((i * 3) % tamano) + 'px';
        return {
          left: izquierda,
          top: retraso,
          width: lado,
          height: lado,
          'animation-duration': segundos * variacion + 's',
        };
      }
      case 'nube':
      case 'nube oscura':
        return {
          left: -300 + i * (1040 / efecto.cantidad) + 'px',
          top: 45 + (i % 4) * 60 + 'px',
          opacity: efecto.opacidad,
          'animation-duration': 60 + i * 9 + 's',
        };
      case 'banco':
        return { top: 70 + i * 90 + 'px', opacity: efecto.opacidad, 'animation-duration': 10 + i * 2 + 's' };
      case 'racha':
        return {
          left: izquierda,
          top: ((i * 29) % 70) + 'vh',
          width: 60 * variacion + 'px',
          'animation-duration': 1.4 * variacion + 's',
        };
      case 'grano':
        return {
          left: izquierda,
          top: ((i * 29) % 70) + 'vh',
          width: '4px',
          height: '4px',
          'animation-duration': 3 * variacion + 's',
        };
      case 'humo': {
        const lado = 90 * variacion + 'px';
        return {
          left: izquierda,
          bottom: (i % 4) * 30 + 'px',
          width: lado,
          height: lado,
          'animation-duration': 8 * variacion + 's',
        };
      }
      case 'brasa':
        return { left: izquierda, bottom: (i % 5) * 40 + 'px', 'animation-duration': 3 * variacion + 's' };
      case 'estrella': {
        const lado = 1 + (i % 3) + 'px';
        return {
          left: izquierda,
          top: ((i * 29) % 45) + 'vh',
          width: lado,
          height: lado,
          'animation-duration': 2 * variacion + 's',
        };
      }
      case 'anillo':
        return {
          left: 22 + i * 0.6 + '%',
          top: 180 + i * 34 + 'px',
          width: 300 - i * 28 + 'px',
          'margin-left': i * 14 + 'px',
          'animation-duration': 1 + i * 0.1 + 's',
        };
      case 'sol':
        return { '--tam': tamano + 'px', '--brillo': tamano * 0.64 + 'px' };
      case 'luna':
        return { '--tam': tamano + 'px' };
      default:
        // Rayo, destello, calor... solo necesitan su clase CSS
        return {};
    }
  }
}
