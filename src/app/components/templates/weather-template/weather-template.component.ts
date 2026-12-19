import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';

// PLANTILLA: solo la estructura de la pantalla del tiempo, sin datos.
// La pagina rellena los huecos: [buscador], [ubicacion] y [contenido]
@Component({
  selector: 'app-weather-template',
  imports: [IonContent],
  template: `
    <ion-content [fullscreen]="true">
      <main>
        <section class="buscador">
          <ng-content select="[buscador]"></ng-content>
          <ng-content select="[ubicacion]"></ng-content>
        </section>
        <section class="contenido">
          <ng-content select="[contenido]"></ng-content>
        </section>
      </main>
    </ion-content>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-height: 0;
    }
    main {
      max-width: 720px;
      margin: 0 auto;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .buscador,
    .contenido {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
  `,
})
export class WeatherTemplateComponent {}
