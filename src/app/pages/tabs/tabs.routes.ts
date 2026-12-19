import type { Routes } from '@angular/router';

import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'tiempo',
        loadComponent: () => import('../tiempo/tiempo.page').then((m) => m.TiempoPage),
      },
      {
        path: 'mapa',
        loadComponent: () => import('../mapa/mapa.page').then((m) => m.MapaPage),
      },
      {
        path: '',
        redirectTo: 'tiempo',
        pathMatch: 'full',
      },
    ],
  },
];
