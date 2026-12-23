import { Directive, ElementRef, inject, input } from '@angular/core';

/** Inclina o elemento em 3D conforme o cursor (apenas com mouse). */
@Directive({
  selector: '[appTilt]',
  host: { '(pointermove)': 'tilt($event)', '(pointerleave)': 'reset()' },
})
export class TiltDirective {
  readonly maxAngle = input(7);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  protected tilt(event: PointerEvent): void {
    if (this.still || event.pointerType !== 'mouse') return;
    const box = this.host.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    this.host.style.transition = 'transform 0.12s linear';
    this.host.style.transform = `perspective(900px) rotateX(${-y * this.maxAngle()}deg) rotateY(${x * this.maxAngle()}deg)`;
  }

  protected reset(): void {
    this.host.style.transition = 'transform 0.7s cubic-bezier(0.2, 0.75, 0.2, 1)';
    this.host.style.transform = '';
  }
}
