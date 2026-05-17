import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'lista-publicaciones',
    pathMatch: 'full',
  },
  {
    path: 'lista-publicaciones',
    loadComponent: () =>
      import('./pages/lista-publicaciones/lista-publicaciones.page').then(
        (m) => m.ListaPublicacionesPage
      ),
  },
  {
    path: 'crear-publicacion',
    loadComponent: () =>
      import('./pages/crear-publicacion/crear-publicacion.page').then(
        (m) => m.CrearPublicacionPage
      ),
  },
];