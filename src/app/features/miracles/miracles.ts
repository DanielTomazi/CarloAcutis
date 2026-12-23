import { Component } from '@angular/core';
import { RECOGNIZED_MIRACLES, REPORTED_GRACES, TESTIMONIALS } from '../../core/data/miracles.data';
import { PRAYER_FOR_GRACE } from '../../core/data/prayers.data';
import { GuidedPrayer } from '../../shared/components/guided-prayer';
import { Icon } from '../../shared/components/icon';
import { PageHeader } from '../../shared/components/page-header';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SpotlightDirective } from '../../shared/directives/spotlight.directive';
import { Novena } from './novena';

@Component({
  selector: 'app-miracles',
  imports: [PageHeader, GuidedPrayer, Icon, Novena, RevealDirective, SpotlightDirective],
  templateUrl: './miracles.html',
  styleUrl: './miracles.scss',
})
export class Miracles {
  protected readonly miracles = RECOGNIZED_MIRACLES;
  protected readonly graces = REPORTED_GRACES;
  protected readonly testimonials = TESTIMONIALS;
  protected readonly prayer = PRAYER_FOR_GRACE;
  protected readonly practices = [
    'Recitação diária da oração',
    'Participação na Santa Missa, quando possível',
    'Prática de uma obra de caridade',
    'Adoração eucarística',
    'Leitura sobre a vida de Carlo',
  ];
  protected readonly report = [
    'Sua paróquia local',
    'A diocese',
    'Guarde a documentação médica',
    'Registre testemunhas',
  ];
  protected readonly relics = [
    'Santuário do Despojamento, em Assis',
    'Paróquias autorizadas',
    'Centros de devoção oficiais',
  ];
}
