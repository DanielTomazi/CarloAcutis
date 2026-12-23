import {
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  signal,
  viewChild,
} from '@angular/core';
import { TIMELINE } from '../../../core/data/timeline.data';

/** Linha do tempo em forma de estrada: o traçado se completa conforme a rolagem. */
@Component({
  selector: 'app-life-road',
  templateUrl: './life-road.html',
  styleUrl: './life-road.scss',
  host: { '(window:scroll)': 'schedule()' },
})
export class LifeRoad implements OnDestroy {
  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');
  private readonly trail = viewChild.required<ElementRef<SVGPathElement>>('trail');
  private resizeObserver?: ResizeObserver;
  private frame = 0;
  private stops: number[] = [];

  protected readonly milestones = TIMELINE;
  protected readonly size = signal({ width: 0, height: 0 });
  protected readonly path = signal('');
  protected readonly length = signal(1);
  protected readonly travelled = signal(0);
  protected readonly marker = signal({ x: 0, y: 0 });
  protected readonly reached = signal(0);

  constructor() {
    afterNextRender(() => {
      this.resizeObserver = new ResizeObserver(() => this.layout());
      this.resizeObserver.observe(this.root().nativeElement);
    });
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    cancelAnimationFrame(this.frame);
  }

  protected schedule(): void {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => this.update());
  }

  /** Desenha uma curva que passa ao lado de cada marco, qualquer que seja a altura do texto. */
  private layout(): void {
    const root = this.root().nativeElement;
    const width = root.clientWidth;
    const height = root.clientHeight;
    const wide = width >= 760;
    const items = Array.from(root.querySelectorAll<HTMLElement>('li'));

    const points = items.map((item, index) => {
      const swing = index % 2 ? 1 : -1;
      return {
        x: wide ? width / 2 + swing * 60 : 34 + swing * 12,
        y: item.offsetTop + item.offsetHeight / 2,
      };
    });
    const start = { x: wide ? width / 2 : 34, y: 0 };
    const all = [start, ...points, { x: start.x, y: height }];

    let path = `M${start.x} ${start.y}`;
    for (let i = 1; i < all.length; i++) {
      const middle = (all[i - 1].y + all[i].y) / 2;
      path += ` C${all[i - 1].x} ${middle} ${all[i].x} ${middle} ${all[i].x} ${all[i].y}`;
    }

    this.stops = points.map((point) => point.y);
    this.size.set({ width, height });
    this.path.set(path);
    const trail = this.trail().nativeElement;
    trail.setAttribute('d', path);
    this.length.set(trail.getTotalLength());
    this.update();
  }

  private update(): void {
    const { height } = this.size();
    if (!height) return;
    const top = this.root().nativeElement.getBoundingClientRect().top;
    const progress = Math.min(Math.max((innerHeight * 0.6 - top) / height, 0), 1);
    const travelled = progress * this.length();
    const point = this.trail().nativeElement.getPointAtLength(travelled);
    this.travelled.set(travelled);
    this.marker.set({ x: point.x, y: point.y });
    this.reached.set(this.stops.filter((y) => y <= point.y + 12).length);
  }
}
