import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    data: {
      description:
        'A vida, os milagres e as palavras de São Carlo Acutis, o jovem que usou a internet para evangelizar.',
    },
  },
  {
    path: 'biografia',
    title: 'Biografia',
    loadComponent: () => import('./features/biography/biography').then((m) => m.Biography),
    data: {
      description:
        'A história de São Carlo Acutis, do nascimento em Londres à canonização em 2025.',
    },
  },
  {
    path: 'milagres',
    title: 'Milagres',
    loadComponent: () => import('./features/miracles/miracles').then((m) => m.Miracles),
    data: {
      description:
        'Os milagres reconhecidos pela intercessão de São Carlo Acutis, orações e uma novena interativa.',
    },
  },
  {
    path: 'curiosidades',
    title: 'Curiosidades',
    loadComponent: () => import('./features/curiosities/curiosities').then((m) => m.Curiosities),
    data: {
      description: 'Tecnologia, videogames, animais e caridade: o dia a dia de São Carlo Acutis.',
    },
  },
  {
    path: 'frases',
    title: 'Frases',
    loadComponent: () => import('./features/quotes/quotes').then((m) => m.Quotes),
    data: {
      description:
        'Frases de São Carlo Acutis por tema, para guardar, copiar e compartilhar como imagem.',
    },
  },
  {
    path: 'eucaristia',
    title: 'Eucaristia',
    loadComponent: () => import('./features/eucharist/eucharist').then((m) => m.Eucharist),
    data: {
      description:
        'A devoção eucarística de São Carlo Acutis e os milagres eucarísticos em um globo interativo.',
    },
  },
  {
    path: '**',
    title: 'Página não encontrada',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
