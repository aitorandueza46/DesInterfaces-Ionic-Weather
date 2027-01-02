import { Component, input, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonButton, IonIcon, IonInput } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { search } from 'ionicons/icons';

import { TraducirPipe } from '../../../pipes/traducir.pipe';

@Component({
  selector: 'app-search-form',
  imports: [ReactiveFormsModule, IonInput, IonButton, IonIcon, TraducirPipe],
  templateUrl: './search-form.component.html',
  styleUrl: './search-form.component.scss',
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
    // hasError devuelve true si el campo falla esa validacion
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
    // emit avisa al padre; trim devuelve el texto sin espacios al principio ni al final
    this.buscar.emit(this.ciudad.value!.trim());
  }
}
