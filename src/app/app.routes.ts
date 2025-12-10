import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'motion',
    pathMatch: 'full',
  },
  {
    path: 'motion',
    loadComponent: () => import('./motion-demo').then((m) => m.MotionDemo),
  },
];
