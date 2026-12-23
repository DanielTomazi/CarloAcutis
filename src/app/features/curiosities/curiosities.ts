import { Component, computed, inject, signal } from '@angular/core';
import {
  CURIOSITIES,
  CURIOSITY_TOPICS,
  PERSONAL_FACTS,
  SYMBOLS,
} from '../../core/data/curiosities.data';
import { CuriosityTopic } from '../../core/models/content';
import { TransitionService } from '../../core/services/transition.service';
import { Icon } from '../../shared/components/icon';
import { PageHeader } from '../../shared/components/page-header';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SpotlightDirective } from '../../shared/directives/spotlight.directive';

@Component({
  selector: 'app-curiosities',
  imports: [PageHeader, Icon, RevealDirective, SpotlightDirective],
  templateUrl: './curiosities.html',
  styleUrl: './curiosities.scss',
})
export class Curiosities {
  private readonly transitions = inject(TransitionService);

  protected readonly topics = CURIOSITY_TOPICS;
  protected readonly facts = PERSONAL_FACTS;
  protected readonly symbols = SYMBOLS;
  protected readonly topic = signal<CuriosityTopic | null>(null);
  protected readonly visible = computed(() =>
    CURIOSITIES.filter((item) => !this.topic() || item.topic === this.topic()),
  );

  protected select(topic: CuriosityTopic | null): void {
    if (topic !== this.topic()) this.transitions.run('vt-shuffle', () => this.topic.set(topic));
  }
}
