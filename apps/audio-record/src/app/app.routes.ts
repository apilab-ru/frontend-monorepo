import { Routes } from '@angular/router';
import { MenuItem } from './song-learn/interface';

const loadLearnPage = () => import('./song-learn/components/sl-page-learn/sl-page-learn.component')
  .then((m) => m.SlPageLearnComponent);

export const MENU: MenuItem[] = [
  { path: 'intro', name: 'Intro' },
  { path: 'page-select', name: 'Search song' },
  { path: 'learn', name: 'Learn song' },
];

export const ROUTES: Routes = [
  {
    path: 'intro',
    loadComponent: () => import('./song-learn/components/intro-page/intro-page.component')
      .then((m) => m.IntroPageComponent),
  },
  {
    path: 'page-select',
    loadComponent: () => import('./song-learn/components/sl-page-select/sl-page-select.component')
      .then((m) => m.SlPageSelectComponent),
  },
  { path: 'learn', loadComponent: loadLearnPage },
  { path: 'learn/:id', loadComponent: loadLearnPage },
  { path: '**', redirectTo: 'page-select' },
];
