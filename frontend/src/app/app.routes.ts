import {Routes} from '@angular/router';
import {MainLayout} from './shared/layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        redirectTo: 'places',
        pathMatch: 'full',
      },
      {
        path: 'places',
        loadComponent: () => import('./places/places-page/places-page').then(m => m.PlacesPage),
      },
      {
        path: 'favorites',
        loadComponent: () => import('./places/favorites-page/favorites-page').then(m => m.FavoritesPage),
      },
    ],
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login-page/login-page').then(m => m.LoginPage),
  },
  {
    path: '**',
    loadComponent: () => import('./shared/pages/not-found-page/not-found-page').then(m => m.NotFoundPage),
  },
];
