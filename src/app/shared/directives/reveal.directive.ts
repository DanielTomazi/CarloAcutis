import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/** Revela o elemento quando ele entra na tela. Uso: `appReveal` ou `[revealDelay]="120"`. */
@Directive({
  selector: '[appReveal]',
  host: { '[style.--delay]': 'revealDelay() + "ms"' },
})
export class RevealDirective implements OnInit, OnDestroy {
  readonly revealDelay = input(0);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        this.host.classList.add('is-visible');
        this.observer?.disconnect();
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    );
    this.observer.observe(this.host);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
