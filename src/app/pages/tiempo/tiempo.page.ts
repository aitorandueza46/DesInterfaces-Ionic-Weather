import { Component, inject, signal } from '@angular/core';

import { StatusMessageComponent } from '../../components/atoms/status-message/status-message.component';
import { CityListComponent } from '../../components/molecules/city-list/city-list.component';
import { LocationButtonComponent } from '../../components/molecules/location-button/location-button.component';
import { SearchFormComponent } from '../../components/molecules/search-form/search-form.component';
import { AppHeaderComponent } from '../../components/organisms/app-header/app-header.component';
import { CurrentWeatherComponent } from '../../components/organisms/current-weather/current-weather.component';
import { DailyForecastComponent } from '../../components/organisms/daily-forecast/daily-forecast.component';
import { WeatherTemplateComponent } from '../../components/templates/weather-template/weather-template.component';
import type { Ciudad } from '../../models/tiempo.model';
import { TraducirPipe } from '../../pipes/traducir.pipe';
import { GeocodingService } from '../../services/geocoding.service';
import { IdiomaService } from '../../services/idioma.service';
import { PrevisionService } from '../../services/prevision.service';
import { UbicacionService } from '../../services/ubicacion.service';

// PAGINA: buscar una ciudad (o usar mi ubicacion) y ver su tiempo
@Component({
  selector: 'app-tiempo',
  imports: [
    AppHeaderComponent,
    WeatherTemplateComponent,
    SearchFormComponent,
    LocationButtonComponent,
    CityListComponent,
    CurrentWeatherComponent,
    DailyForecastComponent,
    StatusMessageComponent,
    TraducirPipe,
  ],
  templateUrl: './tiempo.page.html',
})
export class TiempoPage {
  private geocoding = inject(GeocodingService);
  private ubicacion = inject(UbicacionService);
  private idiomas = inject(IdiomaService);
  previsiones = inject(PrevisionService);

  // Ciudades parecidas entre las que elegir (si la busqueda da mas de una)
  candidatas = signal<Ciudad[]>([]);
  errorBusqueda = signal('');
  buscando = signal(false);

  async buscar(texto: string): Promise<void> {
    this.candidatas.set([]);
    this.errorBusqueda.set('');
    this.buscando.set(true);
    try {
      const ciudades = await this.geocoding.buscar(texto);
      if (ciudades.length === 0) {
        this.errorBusqueda.set('error.ciudad');
      } else if (ciudades.length === 1) {
        await this.previsiones.cargar(ciudades[0]);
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
    await this.previsiones.cargar(ciudad);
  }

  async usarMiUbicacion(): Promise<void> {
    this.candidatas.set([]);
    this.errorBusqueda.set('');
    this.buscando.set(true);
    try {
      const ciudad = await this.ubicacion.obtener();
      await this.previsiones.cargar(ciudad);
    } catch {
      this.errorBusqueda.set('error.ubicacion');
    } finally {
      this.buscando.set(false);
    }
  }

  textoError(clave: string): string {
    return this.idiomas.t(clave);
  }
}
