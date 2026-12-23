import { Component, computed, inject, signal } from '@angular/core';
import { QUOTES, QUOTE_THEMES, quoteOfTheDay } from '../../core/data/quotes.data';
import { Quote, QuoteTheme } from '../../core/models/content';
import { DevotionService } from '../../core/services/devotion.service';
import { FavoritesService } from '../../core/services/favorites.service';
import { ToastService } from '../../core/services/toast.service';
import { TransitionService } from '../../core/services/transition.service';
import { Icon } from '../../shared/components/icon';
import { PageHeader } from '../../shared/components/page-header';
import { ShareDialog } from './share-dialog';

type Filter = QuoteTheme | 'all' | 'favorites';

@Component({
  selector: 'app-quotes',
  imports: [PageHeader, Icon, ShareDialog],
  templateUrl: './quotes.html',
  styleUrl: './quotes.scss',
})
export class Quotes {
  private readonly transitions = inject(TransitionService);
  private readonly toast = inject(ToastService);
  protected readonly favorites = inject(FavoritesService);
  protected readonly devotion = inject(DevotionService);

  protected readonly themes = Object.keys(QUOTE_THEMES) as QuoteTheme[];
  protected readonly featured = signal(quoteOfTheDay());
  protected readonly isToday = computed(() => this.featured().id === quoteOfTheDay().id);
  protected readonly filter = signal<Filter>('all');
  protected readonly sharing = signal<Quote | null>(null);

  protected readonly visible = computed(() => {
    const filter = this.filter();
    if (filter === 'all') return QUOTES;
    if (filter === 'favorites') return QUOTES.filter((q) => this.favorites.has(q.id));
    return QUOTES.filter((q) => q.theme === filter);
  });
  protected readonly intro = computed(() => {
    const filter = this.filter();
    if (filter === 'all') return 'Todas as frases, dos oito temas.';
    if (filter === 'favorites') return 'As frases que você guardou neste navegador.';
    return QUOTE_THEMES[filter];
  });

  protected select(filter: Filter): void {
    if (filter !== this.filter()) this.transitions.run('vt-shuffle', () => this.filter.set(filter));
  }

  protected drawAnother(): void {
    const others = QUOTES.filter((q) => q.id !== this.featured().id);
    this.featured.set(others[Math.floor(Math.random() * others.length)]);
  }

  protected reflect(): void {
    const total = this.devotion.increment('reflections');
    this.toast.show(
      total === 1
        ? 'Primeira reflexão de hoje registrada.'
        : `${total} reflexões hoje. Continue buscando a santidade!`,
    );
  }

  protected async copy(quote: Quote): Promise<void> {
    try {
      await navigator.clipboard.writeText(`“${quote.text}” São Carlo Acutis`);
      this.toast.show('Frase copiada.');
    } catch {
      this.toast.show('O navegador não permitiu copiar. Selecione o texto manualmente.');
    }
  }
}
