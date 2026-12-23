import {
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { BIOGRAPHY, BIOGRAPHY_FACTS, DEVOTIONS, PATRONAGES } from '../../core/data/biography.data';
import { Icon } from '../../shared/components/icon';
import { PageHeader } from '../../shared/components/page-header';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-biography',
  imports: [PageHeader, RouterLink, RevealDirective, Icon],
  templateUrl: './biography.html',
  styleUrl: './biography.scss',
})
export class Biography implements OnDestroy {
  protected readonly chapters = BIOGRAPHY;
  protected readonly facts = BIOGRAPHY_FACTS;
  protected readonly devotions = DEVOTIONS;
  protected readonly patronages = PATRONAGES;

  protected readonly activeId = signal(BIOGRAPHY[0].id);
  protected readonly activeIndex = computed(() =>
    BIOGRAPHY.findIndex((c) => c.id === this.activeId()),
  );

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      // Uma faixa estreita no terço superior da tela define o capítulo em leitura.
      this.observer = new IntersectionObserver(
        (entries) => {
          const current = entries.find((entry) => entry.isIntersecting);
          if (current) this.activeId.set(current.target.id);
        },
        { rootMargin: '-30% 0px -65% 0px' },
      );
      this.host.querySelectorAll('article[id]').forEach((el) => this.observer!.observe(el));
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
