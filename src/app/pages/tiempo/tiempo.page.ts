import { Component, computed, inject, signal } from '@angular/core';
import { IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonModal, IonTitle, IonToolbar } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronDown, location, map, settingsSharp, sparkles, star, starOutline } from 'ionicons/icons';

import { StatusMessageComponent } from '../../components/atoms/status-message/status-message.component';
import { TemperatureComponent } from '../../components/atoms/temperature/temperature.component';
import { CurrentMetricsComponent } from '../../components/molecules/current-metrics/current-metrics.component';
import { DetallesTiempoComponent } from '../../components/molecules/detalles-tiempo/detalles-tiempo.component';
import { PanelAjustesComponent } from '../../components/molecules/panel-ajustes/panel-ajustes.component';
import { PanelLugaresComponent } from '../../components/molecules/panel-lugares/panel-lugares.component';
import { DailyForecastComponent } from '../../components/organisms/daily-forecast/daily-forecast.component';
import { EscenaClimaComponent } from '../../components/organisms/escena-clima/escena-clima.component';
import { HourlyForecastComponent } from '../../components/organisms/hourly-forecast/hourly-forecast.component';
import { PanelMapaComponent } from '../../components/organisms/panel-mapa/panel-mapa.component';
import { buscarClima } from '../../data/climas';
import type { TextosClima } from '../../models/clima.model';
import type { Ciudad } from '../../models/tiempo.model';
import { FechaPipe } from '../../pipes/fecha.pipe';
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
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonIcon,
    EscenaClimaComponent,
    TemperatureComponent,
    CurrentMetricsComponent,
    DetallesTiempoComponent,
    HourlyForecastComponent,
    DailyForecastComponent,
    PanelLugaresComponent,
    PanelAjustesComponent,
    PanelMapaComponent,
    StatusMessageComponent,
    FechaPipe,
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
export class TiempoPage {
  private geocoding = inject(GeocodingService);
  private ubicacion = inject(UbicacionService);
  private idiomas = inject(IdiomaService);
  previsiones = inject(PrevisionService);
  ajustes = inject(AjustesService);
  lugares = inject(LugaresService);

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

  constructor() {
    addIcons({ chevronDown, location, map, settingsSharp, sparkles, star, starOutline });
    void this.abrir();
  }

  // Al abrir: mi ubicacion (si esta en ajustes) o la ultima ciudad vista
  private async abrir(): Promise<void> {
    if (this.ajustes.abrirConUbicacion()) {
      await this.usarMiUbicacion(false);
      if (this.previsiones.prevision()) {
        return;
      }
    }
    const ultima = this.lugares.ultima();
    if (ultima) {
      await this.cargar(ultima);
    }
  }

  private async cargar(ciudad: Ciudad): Promise<void> {
    await this.previsiones.cargar(ciudad);
    this.lugares.recordarUltima(ciudad);
  }

  guardarLugar(): void {
    const ciudad = this.ciudadActual();
    if (ciudad) {
      this.lugares.alternar(ciudad);
    }
  }

  async buscar(texto: string): Promise<void> {
    this.candidatas.set([]);
    this.errorBusqueda.set('');
    this.buscando.set(true);
    try {
      const ciudades = await this.geocoding.buscar(texto);
      if (ciudades.length === 0) {
        this.errorBusqueda.set('error.ciudad');
      } else if (ciudades.length === 1) {
        await this.elegir(ciudades[0]);
      } else {
        this.candidatas.set(ciudades);
      }
    } catch (error) {
      this.errorBusqueda.set(this.previsiones.claveDeError(error));
    } finally {
      this.buscando.set(false);
    }
  }

  async elegir(ciudad: Ciudad): Promise<void> {
    this.candidatas.set([]);
    this.lugaresAbierto.set(false);
    await this.cargar(ciudad);
  }

  async usarMiUbicacion(cerrarPanel = true): Promise<void> {
    this.candidatas.set([]);
    this.errorBusqueda.set('');
    this.buscando.set(true);
    try {
      const ciudad = await this.ubicacion.obtener();
      if (cerrarPanel) {
        this.lugaresAbierto.set(false);
      }
      await this.cargar(ciudad);
    } catch (error) {
      // Si la clave no vale, se dice eso y no que falla la ubicacion
      const estado = (error as { status?: number }).status;
      if (estado === 401) {
        this.errorBusqueda.set('error.clave');
      } else {
        this.errorBusqueda.set('error.ubicacion');
      }
    } finally {
      this.buscando.set(false);
    }
  }

  // 7.4 -> "7°" (y nunca "-0°")
  grados(valor: number): string {
    return (Math.round(valor) || 0) + '°';
  }

  textoError(clave: string): string {
    return this.idiomas.t(clave);
  }
}
