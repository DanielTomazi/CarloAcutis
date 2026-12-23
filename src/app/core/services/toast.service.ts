import { Injectable, signal } from '@angular/core';

export interface Toast {
  id: number;
  text: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 0;
  readonly toasts = signal<Toast[]>([]);

  show(text: string, duration = 4200): void {
    const id = this.nextId++;
    this.toasts.update((list) => [...list.slice(-2), { id, text }]);
    setTimeout(() => this.toasts.update((list) => list.filter((t) => t.id !== id)), duration);
  }
}
