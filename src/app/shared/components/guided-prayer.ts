import { Component, ElementRef, computed, inject, input, signal, viewChild } from '@angular/core';
import { Prayer } from '../../core/data/prayers.data';
import { DevotionService } from '../../core/services/devotion.service';
import { ToastService } from '../../core/services/toast.service';
import { Icon } from './icon';

/** Modo de oração em tela cheia: um parágrafo por vez, no ritmo de quem reza. */
@Component({
  selector: 'app-guided-prayer',
  imports: [Icon],
  template: `
    <button type="button" class="btn" (click)="open()">
      <app-icon name="flame" [size]="18" /> Rezar com calma
    </button>

    <dialog
      #dialog
      [attr.aria-label]="prayer().title"
      (keydown)="onKeydown($event)"
      (close)="isOpen.set(false)"
    >
      @if (isOpen()) {
        <div class="glow"></div>
        <header>
          <p>{{ prayer().title }}</p>
          <button
            type="button"
            class="icon-btn"
            (click)="dialog.close()"
            aria-label="Fechar oração"
          >
            <app-icon name="close" [size]="24" />
          </button>
        </header>
        <div class="stage" aria-live="polite">
          @for (index of [step()]; track index) {
            <p>{{ prayer().paragraphs[index] }}</p>
          }
        </div>
        <footer>
          <button
            type="button"
            class="icon-btn"
            (click)="move(-1)"
            [disabled]="step() === 0"
            aria-label="Trecho anterior"
          >
            <app-icon name="arrow-left" />
          </button>
          <span
            class="dots"
            [attr.aria-label]="'Trecho ' + (step() + 1) + ' de ' + prayer().paragraphs.length"
            role="img"
          >
            @for (item of prayer().paragraphs; track $index) {
              <i [class.on]="$index <= step()"></i>
            }
          </span>
          <button type="button" class="btn" (click)="move(1)">
            {{ isLast() ? 'Concluir' : 'Continuar' }}
          </button>
        </footer>
      }
    </dialog>
  `,
  styles: `
    dialog {
      width: 100vw;
      height: 100dvh;
      max-width: none;
      max-height: none;
      overflow: hidden;
      color: var(--on-deep);
      background: #0a1628;
      --focus: #8dbdf5;
    }
    dialog[open] {
      display: grid;
      grid-template-rows: auto 1fr auto;
      animation: fade 0.5s;
    }
    .glow {
      position: absolute;
      left: 50%;
      bottom: -30vmax;
      width: 90vmax;
      height: 90vmax;
      margin-left: -45vmax;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(
        circle,
        rgb(237 189 98 / 0.42),
        rgb(237 189 98 / 0.1) 45%,
        transparent 68%
      );
      animation: breathe 9s ease-in-out infinite;
    }
    header,
    footer {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding: 1rem var(--gutter);
    }
    header p {
      font-weight: 700;
    }
    .stage {
      position: relative;
      display: grid;
      place-items: center;
      padding: 1rem var(--gutter);
      overflow-y: auto;
    }
    .stage p {
      max-width: 24em;
      font-family: var(--serif);
      font-size: clamp(1.6rem, 4.4vw, 2.75rem);
      line-height: 1.35;
      text-align: center;
      text-wrap: balance;
      animation: verse 1.1s var(--ease);
    }
    footer {
      width: min(100%, 34rem);
      margin-inline: auto;
      padding-bottom: 2rem;
    }
    footer .icon-btn:disabled {
      opacity: 0.35;
      cursor: default;
    }
    .dots {
      display: flex;
      gap: 0.5rem;
    }
    .dots i {
      width: 18px;
      height: 4px;
      border-radius: 1px;
      background: rgb(255 255 255 / 0.25);
      transition: background 0.4s;
    }
    .dots i.on {
      background: var(--wheat);
    }
    @keyframes fade {
      from {
        opacity: 0;
      }
    }
    @keyframes verse {
      from {
        opacity: 0;
        transform: translateY(18px);
        filter: blur(6px);
      }
    }
    @keyframes breathe {
      50% {
        transform: scale(1.18);
        opacity: 0.75;
      }
    }
  `,
})
export class GuidedPrayer {
  readonly prayer = input.required<Prayer>();
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly devotion = inject(DevotionService);
  private readonly toast = inject(ToastService);

  protected readonly isOpen = signal(false);
  protected readonly step = signal(0);
  protected readonly isLast = computed(() => this.step() === this.prayer().paragraphs.length - 1);

  protected open(): void {
    this.step.set(0);
    this.isOpen.set(true);
    this.dialog().nativeElement.showModal();
  }

  protected move(delta: 1 | -1): void {
    if (delta === 1 && this.isLast()) {
      this.dialog().nativeElement.close();
      const total = this.devotion.increment('prayers');
      this.toast.show(
        total === 1 ? 'Primeira oração de hoje concluída.' : `Você já rezou ${total} vezes hoje.`,
      );
      return;
    }
    this.step.update((step) => Math.max(0, step + delta));
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight' && !this.isLast()) this.move(1);
    if (event.key === 'ArrowLeft') this.move(-1);
  }
}
