import { Injectable, inject, signal } from '@angular/core';
import { readStorage, writeStorage } from './storage';
import { TransitionService } from './transition.service';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly transitions = inject(TransitionService);

  readonly theme = signal<Theme>(
    document.documentElement.dataset['theme'] === 'dark' ? 'dark' : 'light',
  );

  constructor() {
    // Acompanha o sistema enquanto a pessoa não escolher um tema.
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
      if (!readStorage<string | null>('theme', null)) {
        this.apply(event.matches ? 'dark' : 'light');
      }
    });
  }

  toggle(origin: HTMLElement): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    const box = origin.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty('--vt-x', `${box.left + box.width / 2}px`);
    root.style.setProperty('--vt-y', `${box.top + box.height / 2}px`);

    this.transitions.run('vt-theme', () => this.apply(next));
    writeStorage('theme', next);
  }

  private apply(theme: Theme): void {
    document.documentElement.dataset['theme'] = theme;
    this.theme.set(theme);
  }
}
