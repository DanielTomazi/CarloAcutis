import { Injectable, signal } from '@angular/core';
import { readStorage, writeStorage } from './storage';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  readonly ids = signal<string[]>(readStorage<string[]>('favorite-quotes', []));

  has(id: string): boolean {
    return this.ids().includes(id);
  }

  toggle(id: string): void {
    this.ids.update((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));
    writeStorage('favorite-quotes', this.ids());
  }
}
