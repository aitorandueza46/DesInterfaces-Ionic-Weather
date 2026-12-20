import type { OnInit } from '@angular/core';
import { Component, computed, inject, signal } from '@angular/core';
import { IonContent, IonModal } from '@ionic/angular';

import { StatusMessageComponent } from '../../components/atoms/status-message/status-message.component';
import { CabeceraVentanaComponent } from '../../components/molecules/cabecera-ventana/cabecera-ventana.component';
import { CurrentMetricsComponent } from '../../components/molecules/current-metrics/current-metrics.component';
import { DetallesTiempoComponent } from '../../components/molecules/detalles-tiempo/detalles-tiempo.component';
import { PanelAjustesComponent } from '../../components/molecules/panel-ajustes/panel-ajustes.component';
import { PanelLugaresComponent } from '../../components/molecules/panel-lugares/panel-lugares.component';
import { TarjetaPokemonComponent } from '../../components/molecules/tarjeta-pokemon/tarjeta-pokemon.component';
import { BarraTiempoComponent } from '../../components/organisms/barra-tiempo/barra-tiempo.component';
import { DailyForecastComponent } from '../../components/organisms/daily-forecast/daily-forecast.component';
import { EscenaClimaComponent } from '../../components/organisms/escena-clima/escena-clima.component';
import { HeroTiempoComponent } from '../../components/organisms/hero-tiempo/hero-tiempo.component';
import { PanelMapaComponent } from '../../components/organisms/panel-mapa/panel-mapa.component';
import { ProximasHorasComponent } from '../../components/organisms/proximas-horas/proximas-horas.component';
import { WeatherTemplateComponent } from '../../components/templates/weather-template/weather-template.component';
import { buscarClima } from '../../data/climas';
import type { TextosClima } from '../../models/clima.model';
import type { Ciudad } from '../../models/tiempo.model';
import { TraducirPipe } from '../../pipes/traducir.pipe';
import { AjustesService } from '../../services/ajustes.service';
import { GeocodingService } from '../../services/geocoding.service';
import { IdiomaService } from '../../services/idioma.service';
import { LugaresService } from '../../services/lugares.service';
import { PrevisionService } from '../../services/prevision.service';
import { UbicacionService } from '../../services/ubicacion.service';
import { elegirClima } from '../../utils/clima.util';

// PAGINA: el tiempo de una ciudad con el Pokemon de su clima
@Component({
  selector: 'app-tiempo',
  imports: [
    IonModal,
    IonContent,
    WeatherTemplateComponent,
    EscenaClimaComponent,
    BarraTiempoComponent,
    HeroTiempoComponent,
    TarjetaPokemonComponent,
    CurrentMetricsComponent,
    DetallesTiempoComponent,
    ProximasHorasComponent,
    DailyForecastComponent,
    CabeceraVentanaComponent,
    PanelLugaresComponent,
    PanelAjustesComponent,
    PanelMapaComponent,
    StatusMessageComponent,
    TraducirPipe,
  ],
  templateUrl: './tiempo.page.html',
  styleUrl: './tiempo.page.scss',
  host: {
    '[style.--cielo]': '"linear-gradient(" + clima().cielo.join(",") + ")"',
    '[style.--acento]': 'clima().acento',
    '[style.--hoja]': 'clima().fondoHoja',
    '[style.--texto]': 'clima().textoHoja',
  },
})
export class TiempoPage implements OnInit {
  // Ciudades parecidas entre las que elegir (si la busqueda da mas de una)
  candidatas = signal<Ciudad[]>([]);
  errorBusqueda = signal('');
  buscando = signal(false);
  lugaresAbierto = signal(false);
  ajustesAbierto = signal(false);
  mapaAbierto = signal(false);

  // El clima sale del tiempo actual; sin datos todavia se ve un dia despejado
  clima = computed(() => {
    const prevision = this.previsiones.prevision();
    if (!prevision) {
      return buscarClima('despejado');
    }
    const actual = prevision.actual;
    return buscarClima(
      elegirClima({
        condicion: actual.condicion,
        temp: actual.temp,
        vientoKmh: actual.vientoKmh,
        precipitacionMm: actual.precipitacionMm,
        esNoche: actual.icono.endsWith('n'),
      }),
    );
  });

  texto = computed<TextosClima>(() => this.clima().textos[this.idiomas.idioma()]);

  ciudadActual = computed(() => this.previsiones.prevision()?.ciudad ?? null);

  nombreLugar = computed(() => {
    const ciudad = this.ciudadActual();
    if (ciudad) {
      return ciudad.nombre;
    }
    return this.idiomas.t('lugares.elegir');
  });

  iconoEstrella = computed(() => {
    const ciudad = this.ciudadActual();
    if (ciudad && this.lugares.esGuardado(ciudad)) {
      return 'star';
    }
    return 'star-outline';
  });

  tipos = computed(() =>
    this.clima()
      .pokemon.tipos.map((tipo) => this.idiomas.t('tipo.' + tipo))
      .join(' · '),
  );

  dibujo = computed(
    () =>
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/' +
      this.clima().pokemon.id +
      '.png',
  );

  private geocoding = inject(GeocodingService);
  private ubicacion = inject(UbicacionService);
  private idiomas = inject(IdiomaService);
  previsiones = inject(PrevisionService);
  ajustes = inject(AjustesService);
  lugares = inject(LugaresService);

  // Al abrir: mi ubicacion (si esta en ajustes) o la ultima ciudad vista
  ngOnInit(): void {
    if (this.ajustes.abrirConUbicacion()) {
      this.pedirUbicacion(true);
    } else {
      this.cargarUltima();
    }
  }

  private cargarUltima(): void {
    const ultima = this.lugares.ultima();
    if (ultima) {
      this.cargar(ultima);
    }
  }

  private cargar(ciudad: Ciudad): void {
    this.previsiones.cargar(ciudad);
    this.lugares.recordarUltima(ciudad);
  }

  guardarLugar(): void {
    const ciudad = this.ciudadActual();
    if (ciudad) {
      this.lugares.alternar(ciudad);
    }
  }

  buscar(texto: string): void {
    this.candidatas.set([]);
    this.errorBusqueda.set('');
    this.buscando.set(true);
    this.geocoding.buscar(texto).subscribe({
      next: (ciudades) => {
        this.buscando.set(false);
        if (ciudades.length === 0) {
          this.errorBusqueda.set('error.ciudad');
        } else if (ciudades.length === 1) {
          this.elegir(ciudades[0]);
        } else {
          this.candidatas.set(ciudades);
        }
      },
      error: (error) => {
        this.buscando.set(false);
        this.errorBusqueda.set(this.previsiones.claveDeError(error));
      },
    });
  }

  elegir(ciudad: Ciudad): void {
    this.candidatas.set([]);
    this.lugaresAbierto.set(false);
    this.cargar(ciudad);
  }

  usarMiUbicacion(): void {
    this.pedirUbicacion(false);
  }

  // alAbrir: se pide al abrir la app, asi que si falla se vuelve a la ultima ciudad
  private pedirUbicacion(alAbrir: boolean): void {
    this.candidatas.set([]);
    this.errorBusqueda.set('');
    this.buscando.set(true);
    this.ubicacion.obtener().subscribe({
      next: (ciudad) => {
        this.buscando.set(false);
        this.lugaresAbierto.set(false);
        this.cargar(ciudad);
      },
      error: (error) => {
        this.buscando.set(false);
        // Si la clave no vale, se dice eso y no que falla la ubicacion
        const estado = (error as { status?: number }).status;
        if (estado === 401) {
          this.errorBusqueda.set('error.clave');
        } else {
          this.errorBusqueda.set('error.ubicacion');
        }
        if (alAbrir) {
          this.cargarUltima();
        }
      },
    });
  }

  textoError(clave: string): string {
    return this.idiomas.t(clave);
  }
}
