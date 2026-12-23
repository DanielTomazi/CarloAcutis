import {
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Quote } from '../../core/models/content';
import { ToastService } from '../../core/services/toast.service';
import { Icon } from '../../shared/components/icon';
import { CARD_STYLES, renderQuoteCard } from './quote-card.renderer';

/** Transforma a frase em imagem para baixar ou compartilhar. */
@Component({
  selector: 'app-share-dialog',
  imports: [Icon],
  template: `
    <dialog
      #dialog
      aria-label="Criar imagem da frase"
      (close)="closed.emit()"
      (click)="onBackdrop($event)"
    >
      <div class="body">
        <canvas
          #canvas
          role="img"
          [attr.aria-label]="'Imagem com a frase: ' + quote().text"
        ></canvas>
        <div class="options">
          <div class="top">
            <h2>Compartilhe esta frase</h2>
            <button type="button" class="icon-btn" (click)="dialog.close()" aria-label="Fechar">
              <app-icon name="close" />
            </button>
          </div>
          <div class="chips" role="group" aria-label="Estilo da imagem">
            @for (item of styles; track item.name) {
              <button
                type="button"
                class="chip"
                [attr.aria-pressed]="style() === item"
                (click)="style.set(item)"
              >
                {{ item.name }}
              </button>
            }
          </div>
          <div class="actions">
            <button type="button" class="btn" (click)="download()">
              <app-icon name="download" [size]="18" /> Baixar imagem
            </button>
            @if (canShare) {
              <button type="button" class="btn btn--ghost" (click)="share()">
                <app-icon name="share" [size]="18" /> Compartilhar
              </button>
            }
          </div>
        </div>
      </div>
    </dialog>
  `,
  styles: `
    dialog {
      width: min(100% - 2rem, 780px);
      max-height: calc(100dvh - 2rem);
      margin: auto;
      overflow-y: auto;
      border-radius: var(--radius);
      color: var(--ink);
      background: var(--surface);
    }
    dialog::backdrop {
      background: rgb(8 16 30 / 0.65);
      backdrop-filter: blur(6px);
    }
    .body {
      display: grid;
      gap: 1.5rem;
      padding: 1.25rem;
    }
    canvas {
      width: 100%;
      max-height: 52dvh;
      object-fit: contain;
      aspect-ratio: 4 / 5;
      border-radius: var(--radius-sm);
    }
    .top {
      display: flex;
      align-items: start;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 1.25rem;
    }
    h2 {
      font-size: 1.7rem;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: 1.5rem;
    }
    @media (min-width: 700px) {
      .body {
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
        padding: 1.5rem;
      }
      canvas {
        max-height: none;
      }
    }
  `,
})
export class ShareDialog implements OnDestroy {
  readonly quote = input.required<Quote>();
  readonly closed = output<void>();

  private readonly toast = inject(ToastService);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  protected readonly styles = CARD_STYLES;
  protected readonly style = signal(CARD_STYLES[0]);
  protected readonly canShare = !!navigator.canShare?.({
    files: [new File([], 'frase.png', { type: 'image/png' })],
  });

  constructor() {
    afterNextRender(() => this.dialog().nativeElement.showModal());
    effect(() => void renderQuoteCard(this.canvas().nativeElement, this.quote(), this.style()));
  }

  ngOnDestroy(): void {
    this.dialog().nativeElement.close();
  }

  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.dialog().nativeElement.close();
  }

  protected async download(): Promise<void> {
    const url = URL.createObjectURL(await this.toFile());
    const link = document.createElement('a');
    link.href = url;
    link.download = `carlo-acutis-${this.quote().id}.png`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    this.toast.show('Imagem baixada.');
  }

  protected async share(): Promise<void> {
    try {
      await navigator.share({
        files: [await this.toFile()],
        text: `“${this.quote().text}” São Carlo Acutis`,
      });
    } catch (error) {
      // Fechar o menu de compartilhamento não é um erro.
      if ((error as Error).name !== 'AbortError')
        this.toast.show('Não foi possível compartilhar. Tente baixar a imagem.');
    }
  }

  private toFile(): Promise<File> {
    return new Promise((resolve, reject) =>
      this.canvas().nativeElement.toBlob(
        (blob) =>
          blob
            ? resolve(new File([blob], 'frase.png', { type: 'image/png' }))
            : reject(new Error('Imagem vazia')),
        'image/png',
      ),
    );
  }
}
