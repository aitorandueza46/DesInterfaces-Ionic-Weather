import { Component, input, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonButton, IonIcon, IonInput } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { search } from 'ionicons/icons';

import { TraducirPipe } from '../../../pipes/traducir.pipe';

// MOLECULA: formulario para buscar una ciudad por su nombre
@Component({
  selector: 'app-search-form',
  imports: [ReactiveFormsModule, IonInput, IonButton, IonIcon, TraducirPipe],
  template: `
    <form [formGroup]="formulario" (ngSubmit)="enviar()">
      <ion-input
        formControlName="ciudad"
        [label]="'buscar.etiqueta' | traducir"
        labelPlacement="floating"
        fill="outline"
        [placeholder]="'buscar.placeholder' | traducir"
        autocomplete="off"
        enterkeyhint="search"
      ></ion-input>
      <ion-button type="submit" [disabled]="deshabilitado()">
        <ion-icon slot="start" name="search"></ion-icon>
        {{ 'buscar.boton' | traducir }}
      </ion-button>
    </form>
    @if (mostrarError) {
      <p class="error">{{ textoError() | traducir }}</p>
    }
  `,
  styles: `
    @use 'mixins' as *;
    form {
      @include fila(8px);
    }
    ion-input {
      flex: 1;
    }
    .error {
      color: var(--ion-color-danger);
      margin: 4px 4px 0;
      font-size: 0.85rem;
    }
  `,
})
export class SearchFormComponent {
  deshabilitado = input(false);
  buscar = output<string>();

  ciudad = new FormControl('', [Validators.required, Validators.minLength(2)]);
  formulario = new FormGroup({ ciudad: this.ciudad });
  mostrarError = false;

  constructor() {
    addIcons({ search });
  }

  textoError(): string {
    if (this.ciudad.hasError('required')) {
      return 'buscar.error.vacio';
    }
    return 'buscar.error.corto';
  }

  enviar(): void {
    this.mostrarError = this.ciudad.invalid;
    if (this.ciudad.invalid) {
      return;
    }
    this.buscar.emit(this.ciudad.value!.trim());
  }
}
