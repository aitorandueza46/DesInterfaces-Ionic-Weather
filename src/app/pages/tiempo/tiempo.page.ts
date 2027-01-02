import type { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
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
import { dibujoDe } from '../../data/climas';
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
    // join devuelve los 3 colores separados por comas, para el degradado
    '[style.--cielo]': '"linear-gradient(" + clima().cielo.join(",") + ")"',
    '[style.--acento]': 'clima().acento',
    '[style.--hoja]': 'clima().fondoHoja',
    '[style.--texto]': 'clima().textoHoja',
  },
})
export class TiempoPage implements OnInit {
  private idiomas = inject(IdiomaService);
  previsiones = inject(PrevisionService);
  ajustes = inject(AjustesService);

  // El fondo y los colores de la pagina y la tarjeta del Pokemon salen del clima actual
  clima = this.previsiones.clima;

  // "Fuego · Volador"
  tipos(): string {
    // map devuelve los tipos traducidos y join los une en un solo texto
    return this.clima()
      .pokemon.tipos.map((tipo) => this.idiomas.t('tipo.' + tipo))
      .join(' · ');
  }

  dibujo(): string {
    return dibujoDe(this.clima().pokemon.id);
  }

  // Al abrir: mi ubicacion (si esta en ajustes) o la ultima ciudad vista
  ngOnInit(): void {
    if (this.ajustes.abrirConUbicacion()) {
      this.previsiones.miUbicacion();
    } else {
      this.previsiones.cargar(this.ajustes.ultima());
    }
  }
}
