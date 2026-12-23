import {
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  computed,
  inject,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { BIOGRAPHY } from '../../core/data/biography.data';
import { CURIOSITIES } from '../../core/data/curiosities.data';
import { EUCHARISTIC_MIRACLES, RECOGNIZED_MIRACLES } from '../../core/data/miracles.data';
import { NAV_ITEMS } from '../../core/data/navigation.data';
import { QUOTES } from '../../core/data/quotes.data';
import { CommandPaletteService } from '../../core/services/command-palette.service';
import { Icon, IconName } from '../../shared/components/icon';

interface Entry {
  title: string;
  kind: string;
  icon: IconName;
  path: string;
  fragment?: string;
  search: string;
}

// O "ł" polonês não se separa em letra + acento, por isso é trocado à parte.
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replaceAll('ł', 'l');

const entry = (data: Omit<Entry, 'search'>, extra = ''): Entry => ({
  ...data,
  search: normalize(`${data.title} ${data.kind} ${extra}`),
});

const ENTRIES: Entry[] = [
  ...NAV_ITEMS.map((n) =>
    entry({ title: n.label, kind: 'Página', icon: 'route', path: n.path }, n.hint),
  ),
  ...BIOGRAPHY.map((c) =>
    entry(
      { title: c.title, kind: 'Biografia', icon: 'book', path: '/biografia', fragment: c.id },
      c.years,
    ),
  ),
  ...RECOGNIZED_MIRACLES.map((m) =>
    entry(
      {
        title: `Cura de ${m.person}`,
        kind: 'Milagre',
        icon: 'heart',
        path: '/milagres',
        fragment: m.id,
      },
      m.role,
    ),
  ),
  entry(
    {
      title: 'Novena a São Carlo',
      kind: 'Oração',
      icon: 'flame',
      path: '/milagres',
      fragment: 'novena',
    },
    'velas nove dias',
  ),
  ...EUCHARISTIC_MIRACLES.map((m) =>
    entry(
      {
        title: `${m.place}, ${m.country}`,
        kind: 'Milagre eucarístico',
        icon: 'pin',
        path: '/eucaristia',
        fragment: 'globo',
      },
      m.text,
    ),
  ),
  ...CURIOSITIES.map((c) =>
    entry(
      { title: c.title, kind: 'Curiosidade', icon: c.icon, path: '/curiosidades', fragment: c.id },
      c.text,
    ),
  ),
  ...QUOTES.map((q) =>
    entry(
      { title: q.text, kind: 'Frase', icon: 'message', path: '/frases', fragment: q.id },
      q.theme,
    ),
  ),
];

/** Busca global (Ctrl + K) por páginas, capítulos, curiosidades, milagres e frases. */
@Component({
  selector: 'app-command-palette',
  imports: [Icon],
  templateUrl: './command-palette.html',
  styleUrl: './command-palette.scss',
})
export class CommandPalette implements OnDestroy {
  private readonly palette = inject(CommandPaletteService);
  private readonly router = inject(Router);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');

  protected readonly query = signal('');
  protected readonly results = computed(() => {
    const terms = normalize(this.query()).split(/\s+/).filter(Boolean);
    if (!terms.length) return ENTRIES.slice(0, NAV_ITEMS.length);
    return ENTRIES.filter((item) => terms.every((term) => item.search.includes(term)))
      .sort((a, b) => this.score(b, terms[0]) - this.score(a, terms[0]))
      .slice(0, 12);
  });
  protected readonly active = linkedSignal({ source: this.results, computation: () => 0 });

  constructor() {
    afterNextRender(() => this.dialog().nativeElement.showModal());
  }

  ngOnDestroy(): void {
    this.dialog().nativeElement.close();
  }

  protected close(): void {
    this.palette.close();
  }

  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const total = this.results().length;
    if (event.key === 'Enter') {
      event.preventDefault();
      const item = this.results()[this.active()];
      if (item) this.go(item);
    } else if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && total) {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      this.active.update((index) => (index + step + total) % total);
      this.list().nativeElement.children[this.active()]?.scrollIntoView({ block: 'nearest' });
    }
  }

  protected go(item: Entry): void {
    this.close();
    this.router.navigate([item.path], { fragment: item.fragment });
  }

  private score(item: Entry, term: string): number {
    const title = normalize(item.title);
    return title.startsWith(term) ? 2 : title.includes(term) ? 1 : 0;
  }
}
