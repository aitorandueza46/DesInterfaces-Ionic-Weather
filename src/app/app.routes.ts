import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'tiempo',
    loadComponent: () => import('./pages/tiempo/tiempo.page').then((m) => m.TiempoPage),
  },
  { path: '', redirectTo: 'tiempo', pathMatch: 'full' },
  { path: '**', redirectTo: 'tiempo' },
];
