import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  TitleStrategy,
  provideRouter,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';
import { SeoTitleStrategy } from './core/services/seo-title.strategy';

const pathOf = (route: { firstChild: unknown; url: unknown[] }): string => {
  let current = route as { firstChild: typeof route | null; url: unknown[] };
  while (current.firstChild) current = current.firstChild as typeof current;
  return current.url.join('/');
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      withViewTransitions({
        skipInitialTransition: true,
        // Links para seções da mesma página apenas rolam, sem animar a troca.
        onViewTransitionCreated: ({ transition, from, to }) => {
          if (pathOf(from) === pathOf(to)) transition.skipTransition();
        },
      }),
    ),
    { provide: TitleStrategy, useExisting: SeoTitleStrategy },
  ],
};
