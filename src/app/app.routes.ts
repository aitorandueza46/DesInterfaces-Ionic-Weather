import type { Routes } from '@angular/router';

// Tres pantallas: el tiempo, buscar ciudad y el mapa (las dos ultimas se abren como ventanas sobre la primera)
export const routes: Routes = [
  {
    // import() carga la pagina solo cuando se entra y then devuelve su clase
    path: 'tiempo',
    loadComponent: () => import('./pages/tiempo/tiempo.page').then((m) => m.TiempoPage),
    children: [
      { path: 'buscar', loadComponent: () => import('./pages/lugares/lugares.page').then((m) => m.LugaresPage) },
      { path: 'mapa', loadComponent: () => import('./pages/mapa/mapa.page').then((m) => m.MapaPage) },
    ],
  },
  { path: '', redirectTo: 'tiempo', pathMatch: 'full' },
  { path: '**', redirectTo: 'tiempo' },
];
