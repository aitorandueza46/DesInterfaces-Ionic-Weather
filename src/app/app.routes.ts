import type { Routes } from '@angular/router';

import { LugaresPage } from './pages/lugares/lugares.page';
import { MapaPage } from './pages/mapa/mapa.page';
import { TiempoPage } from './pages/tiempo/tiempo.page';

// Tres pantallas: el tiempo, buscar ciudad y el mapa
export const routes: Routes = [
  {
    path: 'tiempo',
    component: TiempoPage,
    // Rutas hijas (/tiempo/buscar y /tiempo/mapa): se abren como ventanas encima del tiempo
    children: [
      { path: 'buscar', component: LugaresPage },
      { path: 'mapa', component: MapaPage },
    ],
  },
  // Sin nada en la direccion, o con una que no existe (**), vamos al tiempo
  { path: '', redirectTo: 'tiempo', pathMatch: 'full' },
  { path: '**', redirectTo: 'tiempo' },
];
