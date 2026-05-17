import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonInput,
  IonTextarea,
  IonButton
} from '@ionic/angular/standalone';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Preferences } from '@capacitor/preferences';
import { Router } from '@angular/router';

import { Camera, CameraResultType } from '@capacitor/camera';

@Component({
  selector: 'app-crear-publicacion',
  templateUrl: './crear-publicacion.page.html',
  styleUrls: ['./crear-publicacion.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonItem,
    IonInput,
    IonTextarea,
    IonButton,
    CommonModule,
    ReactiveFormsModule
  ]
})
export class CrearPublicacionPage {

  formulario!: FormGroup;

  imagen: string =
    'https://ionicframework.com/docs/img/demos/thumbnail.svg';

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {

    this.formulario = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required, Validators.minLength(20)]]
    });

  }

  async tomarFoto() {

    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.DataUrl
    });

    if (image.dataUrl) {
      this.imagen = image.dataUrl;
    }

  }

  async guardar() {

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const nuevaPublicacion = {
      id: Date.now(),
      titulo: this.formulario.value.titulo,
      descripcion: this.formulario.value.descripcion,
      fecha: new Date().toISOString(),
      imagen: this.imagen
    };

    const publicacionesGuardadas = await Preferences.get({
      key: 'publicaciones'
    });

    const publicaciones = publicacionesGuardadas.value
      ? JSON.parse(publicacionesGuardadas.value)
      : [];

    publicaciones.push(nuevaPublicacion);

    await Preferences.set({
      key: 'publicaciones',
      value: JSON.stringify(publicaciones)
    });

    this.router.navigate(['/lista-publicaciones']);

  }

}