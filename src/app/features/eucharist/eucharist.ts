import { Component, inject, signal } from '@angular/core';
import { EUCHARISTIC_MIRACLES } from '../../core/data/miracles.data';
import { EUCHARISTIC_PRAYER } from '../../core/data/prayers.data';
import { DevotionService } from '../../core/services/devotion.service';
import { ToastService } from '../../core/services/toast.service';
import { GuidedPrayer } from '../../shared/components/guided-prayer';
import { Icon } from '../../shared/components/icon';
import { PageHeader } from '../../shared/components/page-header';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import {
  ADORATION_PRACTICES,
  EUCHARIST_FACTS,
  LEGACY,
  PROJECT_FEATURES,
  ROUTINE,
  SHRINES,
  TEACHINGS,
} from './eucharist.data';
import { MiracleGlobe } from './miracle-globe';

@Component({
  selector: 'app-eucharist',
  imports: [PageHeader, GuidedPrayer, Icon, MiracleGlobe, RevealDirective],
  templateUrl: './eucharist.html',
  styleUrl: './eucharist.scss',
})
export class Eucharist {
  protected readonly devotion = inject(DevotionService);
  private readonly toast = inject(ToastService);

  protected readonly routine = ROUTINE;
  protected readonly features = PROJECT_FEATURES;
  protected readonly practices = ADORATION_PRACTICES;
  protected readonly teachings = TEACHINGS;
  protected readonly legacy = LEGACY;
  protected readonly facts = EUCHARIST_FACTS;
  protected readonly shrines = SHRINES;
  protected readonly prayer = EUCHARISTIC_PRAYER;
  protected readonly miracles = EUCHARISTIC_MIRACLES;
  protected readonly selected = signal(EUCHARISTIC_MIRACLES[0]);

  protected commune(): void {
    const total = this.devotion.increment('communions');
    this.toast.show(
      total === 1
        ? 'Primeira comunhão espiritual do dia! Que Jesus abençoe seu coração.'
        : `${total} comunhões espirituais hoje. Continue se unindo a Jesus como Carlo fazia.`,
    );
  }
}
