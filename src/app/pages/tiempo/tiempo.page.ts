import type { OnInit } from '@angular/core';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { IonContent, IonModal } from '@ionic/angular';

import { StatusMessageComponent } from '../../components/atoms/status-message/status-message.component';
import { CabeceraVentanaComponent } from '../../components/molecules/cabecera-ventana/cabecera-ventana.component';
import { CurrentMetricsComponent } from '../../components/molecules/current-metrics/current-metrics.component';
import { DetallesTiempoComponent } from '../../components/molecules/detalles-tiempo/detalles-tiempo.component';
import { PanelAjustesComponent } from '../../components/molecules/panel-ajustes/panel-ajustes.component';
import { BarraTiempoComponent } from '../../components/organisms/barra-tiempo/barra-tiempo.component';
import { DailyForecastComponent } from '../../components/organisms/daily-forecast/daily-forecast.component';
import { EscenaClimaComponent } from '../../components/organisms/escena-clima/escena-clima.component';
import { HeroTiempoComponent } from '../../components/organisms/hero-tiempo/hero-tiempo.component';
import { HourlyForecastComponent } from '../../components/organisms/hourly-forecast/hourly-forecast.component';
import { WeatherTemplateComponent } from '../../components/templates/weather-template/weather-template.component';
import { buscarClima, dibujoDe, elegirClima } from '../../data/climas';
import type { TextosClima } from '../../data/climas';
import { TraducirPipe } from '../../pipes/traducir.pipe';
import { AjustesService } from '../../services/ajustes.service';
import { IdiomaService } from '../../services/idioma.service';
import { PrevisionService } from '../../services/prevision.service';

@Component({
  selector: 'app-tiempo',
  imports: [
    RouterOutlet,
    IonModal,
    IonContent,
    WeatherTemplateComponent,
    EscenaClimaComponent,
    BarraTiempoComponent,
    HeroTiempoComponent,
    CurrentMetricsComponent,
    DetallesTiempoComponent,
    HourlyForecastComponent,
    DailyForecastComponent,
    CabeceraVentanaComponent,
    PanelAjustesComponent,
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
  ajustesAbierto = signal(false);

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
    if (ciudad && this.ajustes.esGuardado(ciudad)) {
      return 'star';
    }
    return 'star-outline';
  });

  tipos = computed(() =>
    this.clima()
      .pokemon.tipos.map((tipo) => this.idiomas.t('tipo.' + tipo))
      .join(' · '),
  );

  dibujo = computed(() => dibujoDe(this.clima().pokemon.id));

  private idiomas = inject(IdiomaService);
  previsiones = inject(PrevisionService);
  ajustes = inject(AjustesService);
  private router = inject(Router);
  private ruta = inject(ActivatedRoute);

  // Al abrir: mi ubicacion (si esta en ajustes) o la ultima ciudad vista
  ngOnInit(): void {
    if (this.ajustes.abrirConUbicacion()) {
      // Si la ubicacion falla, se vuelve a la ultima ciudad
      this.previsiones.miUbicacion().subscribe({ error: () => this.cargarUltima() });
    } else {
      this.cargarUltima();
    }
  }

  private cargarUltima(): void {
    this.previsiones.cargar(this.ajustes.ultima());
  }

  guardarLugar(): void {
    const ciudad = this.ciudadActual();
    if (ciudad) {
      this.ajustes.alternar(ciudad);
    }
  }

  // Abre una de las rutas hijas (buscar o mapa)
  irA(pantalla: string): void {
    this.router.navigate([pantalla], { relativeTo: this.ruta });
  }

  textoError(clave: string): string {
    return this.idiomas.t(clave);
  }
}
