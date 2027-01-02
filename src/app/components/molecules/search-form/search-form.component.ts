import { Component, input, output, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonButton, IonIcon, IonInput } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { search } from 'ionicons/icons';

import { IdiomaService } from '../../../services/idioma.service';

@Component({
  selector: 'app-search-form',
  imports: [ReactiveFormsModule, IonInput, IonButton, IonIcon],
  templateUrl: './search-form.component.html',
  styleUrl: './search-form.component.scss',
})
export class SearchFormComponent {
  idiomas = inject(IdiomaService);
  deshabilitado = input(false);
  buscar = output<string>();

  formulario = new FormGroup({
    ciudad: new FormControl('', [Validators.required, Validators.minLength(2)]),
  });

  constructor() {
    addIcons({ search });
  }

  get ciudad(): FormControl<string | null> {
    return this.formulario.controls.ciudad;
  }

  enviar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    // emit avisa al padre. trim devuelve el texto sin espacios al principio ni al final
    this.buscar.emit(String(this.ciudad.value).trim());
  }
}
