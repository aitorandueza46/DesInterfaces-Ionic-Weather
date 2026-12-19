import { Component, computed, input } from '@angular/core';

interface Elemento {
  clase: string;
  estilo: Record<string, string>;
}

// ATOMO: efectos animados del fondo (lluvia, nieve, nubes, rayos...).
// Recibe el texto de efectos de un clima: 'rain:70,18,1.4|clouds:3,.6,d'
@Component({
  selector: 'app-efectos-clima',
  template: `
    @for (e of elementos(); track $index) {
      <i [class]="e.clase" [style]="e.estilo"></i>
    }
  `,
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
    for (const efecto of texto.split('|')) {
      const [nombre, parametros] = efecto.split(':');
      const args = (parametros ?? '').split(',');
      this.anadir(lista, nombre, args);
    }
    return lista;
  }

  private numero(args: string[], posicion: number, porDefecto: number): number {
    if (args[posicion] === undefined || args[posicion] === '') {
      return porDefecto;
    }
    return Number(args[posicion]);
  }

  private anadir(lista: Elemento[], nombre: string, args: string[]): void {
    if (nombre === 'rain') {
      this.lluvia(lista, this.numero(args, 0, 70), this.numero(args, 1, 18), this.numero(args, 2, 1.2), args[3]);
    } else if (nombre === 'snow') {
      this.nieve(lista, this.numero(args, 0, 60), this.numero(args, 1, 7), this.numero(args, 2, 8));
    } else if (nombre === 'clouds') {
      this.nubes(lista, this.numero(args, 0, 4), this.numero(args, 1, 0.8), args[2] === 'd');
    } else if (nombre === 'fog') {
      this.niebla(lista, this.numero(args, 0, 4), this.numero(args, 1, 0.5));
    } else if (nombre === 'wind') {
      this.viento(lista, this.numero(args, 0, 24));
    } else if (nombre === 'dust') {
      this.polvo(lista, this.numero(args, 0, 60));
    } else if (nombre === 'smoke') {
      this.humo(lista, this.numero(args, 0, 12));
    } else if (nombre === 'embers') {
      this.brasas(lista, this.numero(args, 0, 20));
    } else if (nombre === 'stars') {
      this.estrellas(lista, this.numero(args, 0, 60));
    } else if (nombre === 'sun') {
      this.sol(lista, this.numero(args, 0, 1));
    } else if (nombre === 'moon') {
      this.luna(lista, this.numero(args, 0, 1));
    } else if (nombre === 'heat') {
      lista.push({ clase: 'calor', estilo: {} });
    } else if (nombre === 'flash') {
      lista.push({ clase: 'flash', estilo: {} });
    } else if (nombre === 'bolt') {
      lista.push({ clase: 'rayo', estilo: {} });
    } else if (nombre === 'tornado') {
      this.tornado(lista);
    }
  }

  private lluvia(lista: Elemento[], n: number, largo: number, vel: number, color?: string): void {
    for (let i = 0; i < n; i++) {
      lista.push({
        clase: 'gota',
        estilo: {
          left: this.azar() * 108 + '%',
          top: -this.azar() * 60 + 'vh',
          height: largo * 0.6 + this.azar() * largo * 0.8 + 'px',
          'animation-duration': vel * 0.7 + this.azar() * vel * 0.7 + 's',
          ...(color ? { background: color } : {}),
        },
      });
    }
  }

  private nieve(lista: Elemento[], n: number, tamano: number, vel: number): void {
    for (let i = 0; i < n; i++) {
      const lado = 2 + this.azar() * tamano + 'px';
      lista.push({
        clase: 'copo',
        estilo: {
          left: this.azar() * 108 + '%',
          top: -this.azar() * 60 + 'vh',
          width: lado,
          height: lado,
          'animation-duration': vel * 0.6 + this.azar() * vel + 's',
        },
      });
    }
  }

  private nubes(lista: Elemento[], n: number, opacidad: number, oscuras: boolean): void {
    for (let i = 0; i < n; i++) {
      let clase = 'nube';
      if (oscuras) {
        clase = 'nube oscura';
      }
      lista.push({
        clase,
        estilo: {
          left: -300 + i * (1040 / n) + 'px',
          top: 30 + (i % 4) * 60 + this.azar() * 30 + 'px',
          opacity: String(opacidad),
          'animation-duration': 60 + i * 9 + 's',
        },
      });
    }
  }

  private niebla(lista: Elemento[], n: number, opacidad: number): void {
    for (let i = 0; i < n; i++) {
      let o = opacidad;
      if (i % 2 === 1) {
        o = opacidad * 0.7;
      }
      lista.push({
        clase: 'banco',
        estilo: { top: 70 + i * 90 + 'px', opacity: String(o), 'animation-duration': 10 + i * 2 + 's' },
      });
    }
  }

  private viento(lista: Elemento[], n: number): void {
    for (let i = 0; i < n; i++) {
      lista.push({
        clase: 'racha',
        estilo: {
          left: this.azar() * 110 + '%',
          top: this.azar() * 70 + 'vh',
          width: 60 + this.azar() * 110 + 'px',
          'animation-duration': 1.4 + this.azar() * 1.6 + 's',
        },
      });
    }
  }

  private polvo(lista: Elemento[], n: number): void {
    lista.push({ clase: 'velo-polvo', estilo: {} });
    for (let i = 0; i < n; i++) {
      const lado = 2 + this.azar() * 5 + 'px';
      lista.push({
        clase: 'grano',
        estilo: {
          left: this.azar() * 100 + '%',
          top: this.azar() * 70 + 'vh',
          width: lado,
          height: lado,
          'animation-duration': 3 + this.azar() * 3 + 's',
        },
      });
    }
  }

  private humo(lista: Elemento[], n: number): void {
    for (let i = 0; i < n; i++) {
      const lado = 90 + this.azar() * 120 + 'px';
      lista.push({
        clase: 'humo',
        estilo: {
          left: this.azar() * 100 + '%',
          bottom: this.azar() * 120 + 'px',
          width: lado,
          height: lado,
          'animation-duration': 8 + this.azar() * 6 + 's',
        },
      });
    }
  }

  private brasas(lista: Elemento[], n: number): void {
    for (let i = 0; i < n; i++) {
      lista.push({
        clase: 'brasa',
        estilo: {
          left: this.azar() * 100 + '%',
          bottom: this.azar() * 200 + 'px',
          'animation-duration': 3 + this.azar() * 3 + 's',
        },
      });
    }
  }

  private estrellas(lista: Elemento[], n: number): void {
    for (let i = 0; i < n; i++) {
      const lado = 1 + this.azar() * 3 + 'px';
      lista.push({
        clase: 'estrella',
        estilo: {
          left: this.azar() * 100 + '%',
          top: this.azar() * 45 + 'vh',
          width: lado,
          height: lado,
          'animation-duration': 2 + this.azar() * 3 + 's',
        },
      });
    }
  }

  private sol(lista: Elemento[], tamano: number): void {
    lista.push({ clase: 'rayos-sol', estilo: {} });
    lista.push({ clase: 'sol', estilo: { '--tam': 110 * tamano + 'px', '--brillo': 70 * tamano + 'px' } });
  }

  private luna(lista: Elemento[], tamano: number): void {
    lista.push({ clase: 'luna', estilo: { '--tam': 84 * tamano + 'px' } });
  }

  private tornado(lista: Elemento[]): void {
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
  }
}
