import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./presentation/pages/auth-page/auth-page.component').then(m => m.AuthPageComponent)
  }
];
