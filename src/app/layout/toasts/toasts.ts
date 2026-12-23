import { Component, inject } from '@angular/core';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-toasts',
  template: `
    <div class="stack" role="status" aria-live="polite">
      @for (toast of service.toasts(); track toast.id) {
        <p>{{ toast.text }}</p>
      }
    </div>
  `,
  styles: `
    .stack {
      position: fixed;
      inset: auto 1rem 1.25rem;
      z-index: 150;
      display: grid;
      justify-items: center;
      gap: 0.6rem;
      pointer-events: none;
    }
    p {
      max-width: 30rem;
      padding: 0.85rem 1.25rem;
      border-radius: var(--radius-sm);
      background: var(--sign);
      color: #fff;
      font-weight: 650;
      box-shadow:
        inset 0 0 0 2px var(--sign),
        inset 0 0 0 3.5px rgb(255 255 255 / 0.85),
        var(--shadow);
      animation: rise 0.45s var(--ease);
    }
    @keyframes rise {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
    }
  `,
})
export class Toasts {
  protected readonly service = inject(ToastService);
}
