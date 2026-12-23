import { Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NAV_ITEMS } from '../../core/data/navigation.data';
import { PRAYER_TO_CARLO } from '../../core/data/prayers.data';
import { quoteOfTheDay } from '../../core/data/quotes.data';
import { GuidedPrayer } from '../../shared/components/guided-prayer';
import { Icon } from '../../shared/components/icon';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SpotlightDirective } from '../../shared/directives/spotlight.directive';
import { TiltDirective } from '../../shared/directives/tilt.directive';
import { LifeRoad } from './life-road/life-road';
import { SkyRoad } from './sky-road/sky-road';

const CODE = `<html>
  <head>
    <title>Miracoli Eucaristici</title>
  </head>
  <body>
    <h1>I Miracoli Eucaristici
        nel mondo</h1>
    <a href="lanciano.html">Lanciano</a>
    <a href="bolsena.html">Bolsena</a>
    <a href="santarem.html">Santarem</a>
    <a href="orvieto.html">Orvieto</a>
    <p>L'Eucaristia: la mia
       autostrada per il cielo</p>
  </body>
</html>`;

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    Icon,
    GuidedPrayer,
    LifeRoad,
    SkyRoad,
    RevealDirective,
    SpotlightDirective,
    TiltDirective,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly destinations = NAV_ITEMS.slice(1);
  protected readonly prayer = PRAYER_TO_CARLO;
  protected readonly quote = quoteOfTheDay();
  protected readonly code = signal(CODE);

  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  /** "Digita" o código quando o cursor entra no cartão ou ele recebe um toque. */
  protected typeCode(): void {
    if (this.code().length < CODE.length || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    let length = 0;
    const type = () => {
      length += 2;
      this.code.set(CODE.slice(0, length));
      if (length < CODE.length) this.timer = setTimeout(type, 22);
    };
    type();
  }
}
