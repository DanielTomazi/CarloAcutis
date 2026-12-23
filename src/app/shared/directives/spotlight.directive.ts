import { Directive, ElementRef, inject } from '@angular/core';

/** Informa a posição do cursor ao CSS para desenhar uma luz dentro do cartão. */
@Directive({
  selector: '[appSpotlight]',
  host: { '(pointermove)': 'track($event)' },
})
export class SpotlightDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected track(event: PointerEvent): void {
    const box = this.host.getBoundingClientRect();
    this.host.style.setProperty('--mx', `${event.clientX - box.left}px`);
    this.host.style.setProperty('--my', `${event.clientY - box.top}px`);
  }
}
