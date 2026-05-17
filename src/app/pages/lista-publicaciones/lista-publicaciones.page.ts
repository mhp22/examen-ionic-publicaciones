import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonThumbnail
} from '@ionic/angular/standalone';

import { Preferences } from '@capacitor/preferences';

@Component({
  selector: 'app-lista-publicaciones',
  templateUrl: './lista-publicaciones.page.html',
  styleUrls: ['./lista-publicaciones.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonList,
    IonItem,
    IonLabel,
    IonButton,
    IonThumbnail,
    RouterLink,
    CommonModule,
    FormsModule
  ]
})
export class ListaPublicacionesPage implements OnInit {

  publicaciones: any[] = [];

  constructor() { }

  async ngOnInit() {
    await this.cargarPublicaciones();
  }

  async ionViewWillEnter() {
    await this.cargarPublicaciones();
  }

  async cargarPublicaciones() {

    const publicacionesGuardadas = await Preferences.get({
      key: 'publicaciones'
    });

    this.publicaciones = publicacionesGuardadas.value
      ? JSON.parse(publicacionesGuardadas.value)
      : [];

  }

  async eliminarPublicacion(id: number) {

    this.publicaciones = this.publicaciones.filter(
      p => p.id !== id
    );

    await Preferences.set({
      key: 'publicaciones',
      value: JSON.stringify(this.publicaciones)
    });

  }

}