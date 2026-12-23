import { ApplicationRef, Injectable, inject } from '@angular/core';

/** Envolve mudanças de estado na View Transitions API, com alternativa para navegadores antigos. */
@Injectable({ providedIn: 'root' })
export class TransitionService {
  private readonly appRef = inject(ApplicationRef);

  run(className: string, update: () => void): void {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      update();
      return;
    }

    const root = document.documentElement;
    root.classList.add(className);
    const transition = document.startViewTransition(() => {
      update();
      this.appRef.tick();
    });
    // Uma transição interrompida por outra rejeita `ready`; isso é esperado.
    transition.ready.catch(() => undefined);
    transition.finished.finally(() => root.classList.remove(className));
  }
}
