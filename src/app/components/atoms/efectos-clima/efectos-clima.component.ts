import { Component, computed, input } from '@angular/core';

interface Elemento {
  clase: string;
  estilo: Record<string, string>;
}

// Recibe el texto de efectos de un clima: 'rain:70,18,1.4|clouds:3,.6,d'
@Component({
  selector: 'app-efectos-clima',
  templateUrl: './efectos-clima.component.html',
  styleUrl: './efectos-clima.component.scss',
  host: { '[class.quieto]': '!activo()' },
})
export class EfectosClimaComponent {
  efectos = input.required<string>();
  // Si es false, el fondo se queda quieto (ajuste "animaciones")
  activo = input(true);

  elementos = computed(() => this.construir(this.efectos()));

  // Numeros "aleatorios" siempre iguales, para que el fondo no cambie al repintar
  private semilla = 7;
  private azar(): number {
    this.semilla = (this.semilla * 16807) % 2147483647;
    return this.semilla / 2147483647;
  }

  private construir(texto: string): Elemento[] {
    this.semilla = 7;
    const lista: Elemento[] = [];
    // split corta el texto y devuelve los trozos: 'a|b' -> ['a', 'b']
    for (const efecto of texto.split('|')) {
      const [nombre, parametros = ''] = efecto.split(':');
      this.anadir(lista, nombre, parametros.split(','));
    }
    return lista;
  }

  // Un numero entre min y min + extra
  private entre(min: number, extra: number, unidad: string): string {
    return min + this.azar() * extra + unidad;
  }

  // El parametro numero i del efecto, o el valor por defecto
  private numero(args: string[], i: number, porDefecto: number): number {
    // Number devuelve el texto convertido a numero
    return Number(args[i] || porDefecto);
  }

  private anadir(lista: Elemento[], nombre: string, args: string[]): void {
    // El primer parametro suele ser cuantos elementos hay
    const cuantos = (porDefecto: number) => this.numero(args, 0, porDefecto);

    switch (nombre) {
      case 'rain': {
        const alto = this.numero(args, 1, 18);
        const tiempo = this.numero(args, 2, 1.2);
        for (let i = 0; i < cuantos(70); i++) {
          lista.push({
            clase: 'gota',
            estilo: {
              left: this.entre(0, 108, '%'),
              top: -this.azar() * 60 + 'vh',
              height: this.entre(alto * 0.6, alto * 0.8, 'px'),
              'animation-duration': this.entre(tiempo * 0.7, tiempo * 0.7, 's'),
              background: args[3] ?? '',
            },
          });
        }
        break;
      }
      case 'snow':
        for (let i = 0; i < cuantos(60); i++) {
          const lado = this.entre(2, this.numero(args, 1, 7), 'px');
          lista.push({
            clase: 'copo',
            estilo: {
              left: this.entre(0, 108, '%'),
              top: -this.azar() * 60 + 'vh',
              width: lado,
              height: lado,
              'animation-duration': this.entre(this.numero(args, 2, 8) * 0.6, this.numero(args, 2, 8), 's'),
            },
          });
        }
        break;
      case 'clouds': {
        let clase = 'nube';
        if (args[2] === 'd') {
          clase = 'nube oscura';
        }
        for (let i = 0; i < cuantos(4); i++) {
          lista.push({
            clase: clase,
            estilo: {
              left: -300 + i * (1040 / cuantos(4)) + 'px',
              top: this.entre(30 + (i % 4) * 60, 30, 'px'),
              opacity: String(this.numero(args, 1, 0.8)),
              'animation-duration': 60 + i * 9 + 's',
            },
          });
        }
        break;
      }
      case 'fog':
        for (let i = 0; i < cuantos(4); i++) {
          // Los bancos impares son algo mas transparentes
          let opacidad = this.numero(args, 1, 0.5);
          if (i % 2 === 1) {
            opacidad = opacidad * 0.7;
          }
          lista.push({
            clase: 'banco',
            estilo: {
              top: 70 + i * 90 + 'px',
              opacity: String(opacidad),
              'animation-duration': 10 + i * 2 + 's',
            },
          });
        }
        break;
      case 'wind':
        for (let i = 0; i < cuantos(24); i++) {
          lista.push({
            clase: 'racha',
            estilo: {
              left: this.entre(0, 110, '%'),
              top: this.entre(0, 70, 'vh'),
              width: this.entre(60, 110, 'px'),
              'animation-duration': this.entre(1.4, 1.6, 's'),
            },
          });
        }
        break;
      case 'dust':
        lista.push({ clase: 'velo-polvo', estilo: {} });
        for (let i = 0; i < cuantos(60); i++) {
          const lado = this.entre(2, 5, 'px');
          lista.push({
            clase: 'grano',
            estilo: {
              left: this.entre(0, 100, '%'),
              top: this.entre(0, 70, 'vh'),
              width: lado,
              height: lado,
              'animation-duration': this.entre(3, 3, 's'),
            },
          });
        }
        break;
      case 'smoke':
        for (let i = 0; i < cuantos(12); i++) {
          const lado = this.entre(90, 120, 'px');
          lista.push({
            clase: 'humo',
            estilo: {
              left: this.entre(0, 100, '%'),
              bottom: this.entre(0, 120, 'px'),
              width: lado,
              height: lado,
              'animation-duration': this.entre(8, 6, 's'),
            },
          });
        }
        break;
      case 'embers':
        for (let i = 0; i < cuantos(20); i++) {
          lista.push({
            clase: 'brasa',
            estilo: {
              left: this.entre(0, 100, '%'),
              bottom: this.entre(0, 200, 'px'),
              'animation-duration': this.entre(3, 3, 's'),
            },
          });
        }
        break;
      case 'stars':
        for (let i = 0; i < cuantos(60); i++) {
          const lado = this.entre(1, 3, 'px');
          lista.push({
            clase: 'estrella',
            estilo: {
              left: this.entre(0, 100, '%'),
              top: this.entre(0, 45, 'vh'),
              width: lado,
              height: lado,
              'animation-duration': this.entre(2, 3, 's'),
            },
          });
        }
        break;
      case 'sun':
        lista.push({ clase: 'rayos-sol', estilo: {} });
        lista.push({ clase: 'sol', estilo: { '--tam': 110 * cuantos(1) + 'px', '--brillo': 70 * cuantos(1) + 'px' } });
        break;
      case 'moon':
        lista.push({ clase: 'luna', estilo: { '--tam': 84 * cuantos(1) + 'px' } });
        break;
      case 'tornado':
        for (let i = 0; i < 9; i++) {
          lista.push({
            clase: 'anillo',
            estilo: {
              left: 22 + i * 0.6 + '%',
              top: 180 + i * 34 + 'px',
              width: 300 - i * 28 + 'px',
              'margin-left': i * 14 + 'px',
              'animation-duration': 1 + i * 0.1 + 's',
            },
          });
        }
        break;
      case 'heat':
        lista.push({ clase: 'calor', estilo: {} });
        break;
      case 'flash':
        lista.push({ clase: 'flash', estilo: {} });
        break;
      case 'bolt':
        lista.push({ clase: 'rayo', estilo: {} });
        break;
    }
  }
}
