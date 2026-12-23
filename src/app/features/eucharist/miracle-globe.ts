import {
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  effect,
  inject,
  input,
  model,
  viewChild,
} from '@angular/core';
import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { GeoPermissibleObjects } from 'd3-geo';
import { EucharisticMiracle } from '../../core/models/content';
import { ThemeService } from '../../core/services/theme.service';

type LonLat = [number, number];
const FLIGHT_MS = 1300;
const DRAG_SPEED = 0.32;

/** Globo arrastável com os lugares dos milagres eucarísticos, inspirado no mapa que Carlo criou. */
@Component({
  selector: 'app-miracle-globe',
  template: `
    <canvas
      #canvas
      role="img"
      aria-label="Globo com os locais dos milagres. Use a lista ao lado para escolher um lugar."
      (pointerdown)="grab($event)"
      (pointermove)="drag($event)"
      (pointerup)="release($event)"
      (pointercancel)="dragging = null"
    ></canvas>
  `,
  styles: `
    :host {
      display: block;
      aspect-ratio: 1;
    }
    canvas {
      width: 100%;
      height: 100%;
      cursor: grab;
      touch-action: pan-y;
    }
    canvas:active {
      cursor: grabbing;
    }
  `,
})
export class MiracleGlobe implements OnDestroy {
  readonly places = input.required<EucharisticMiracle[]>();
  readonly selected = model.required<EucharisticMiracle>();

  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly themes = inject(ThemeService);
  private readonly projection = geoOrthographic().clipAngle(90).precision(0.4);
  private readonly graticule = geoGraticule10();
  private readonly observers: { disconnect(): void }[] = [];
  private readonly still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  private land: GeoPermissibleObjects | null = null;
  private center: LonLat = [12, 30];
  private flight: { start: number; path: (t: number) => LonLat } | null = null;
  private frame = 0;
  private visible = false;
  private destroyed = false;
  protected dragging: { x: number; y: number; center: LonLat; moved: boolean } | null = null;

  constructor() {
    effect(() => this.flyTo(this.selected().coordinates));
    afterNextRender(() => this.start());
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    cancelAnimationFrame(this.frame);
    this.observers.forEach((observer) => observer.disconnect());
  }

  protected grab(event: PointerEvent): void {
    this.dragging = { x: event.clientX, y: event.clientY, center: this.center, moved: false };
    this.canvas().nativeElement.setPointerCapture(event.pointerId);
  }

  protected drag(event: PointerEvent): void {
    if (!this.dragging) return;
    const dx = event.clientX - this.dragging.x;
    const dy = event.clientY - this.dragging.y;
    if (Math.hypot(dx, dy) < 5 && !this.dragging.moved) return;
    this.dragging.moved = true;
    this.flight = null;
    const [lon, lat] = this.dragging.center;
    this.center = [lon - dx * DRAG_SPEED, Math.max(-70, Math.min(70, lat + dy * DRAG_SPEED))];
  }

  protected release(event: PointerEvent): void {
    if (this.dragging && !this.dragging.moved) this.pick(event);
    this.dragging = null;
  }

  private pick(event: PointerEvent): void {
    const box = this.canvas().nativeElement.getBoundingClientRect();
    const near = this.places()
      .filter((place) => this.isFacing(place.coordinates))
      .map((place) => {
        const [x, y] = this.projection(place.coordinates)!;
        return {
          place,
          distance: Math.hypot(x - event.clientX + box.left, y - event.clientY + box.top),
        };
      })
      .sort((a, b) => a.distance - b.distance)[0];
    if (near?.distance < 28) this.selected.set(near.place);
  }

  private flyTo(target: LonLat): void {
    if (this.still) this.center = target;
    else this.flight = { start: performance.now(), path: geoInterpolate(this.center, target) };
  }

  private async start(): Promise<void> {
    const canvas = this.canvas().nativeElement;
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      const size = canvas.clientWidth;
      this.projection.translate([size / 2, size / 2]).scale(size * 0.45);
    });
    resize.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      cancelAnimationFrame(this.frame);
      if (this.visible) this.frame = requestAnimationFrame(this.render);
    });
    intersection.observe(canvas);
    this.observers.push(resize, intersection);

    const { default: atlas } = await import('world-atlas/land-110m.json');
    if (this.destroyed) return;
    const topology = atlas as unknown as Parameters<typeof feature>[0];
    this.land = feature(topology, topology.objects['land']);
  }

  private isFacing(point: LonLat): boolean {
    return geoDistance(point, this.center) < Math.PI / 2 - 0.05;
  }

  private readonly render = (now: number): void => {
    if (this.flight) {
      const t = Math.min((now - this.flight.start) / FLIGHT_MS, 1);
      this.center = this.flight.path(1 - (1 - Math.max(t, 0)) ** 3);
      if (t >= 1) this.flight = null;
    }
    this.draw(now);
    if (this.visible) this.frame = requestAnimationFrame(this.render);
  };

  private draw(now: number): void {
    const canvas = this.canvas().nativeElement;
    const ctx = canvas.getContext('2d')!;
    const size = canvas.clientWidth;
    const radius = this.projection.scale();
    const dark = this.themes.theme() === 'dark';
    this.projection.rotate([-this.center[0], -this.center[1]]);
    const path = geoPath(this.projection, ctx);

    ctx.setTransform(canvas.width / size, 0, 0, canvas.width / size, 0, 0);
    ctx.clearRect(0, 0, size, size);

    const halo = ctx.createRadialGradient(
      size / 2,
      size / 2,
      radius * 0.96,
      size / 2,
      size / 2,
      radius * 1.11,
    );
    halo.addColorStop(0, 'rgba(237,189,98,0.5)');
    halo.addColorStop(1, 'rgba(237,189,98,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, size, size);

    const sea = ctx.createRadialGradient(size * 0.36, size * 0.3, 0, size / 2, size / 2, radius);
    sea.addColorStop(0, dark ? '#274770' : '#3f6b9d');
    sea.addColorStop(1, dark ? '#0b1729' : '#13294a');
    ctx.beginPath();
    path({ type: 'Sphere' });
    ctx.fillStyle = sea;
    ctx.fill();

    ctx.beginPath();
    path(this.graticule);
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 1;
    ctx.stroke();

    if (this.land) {
      ctx.beginPath();
      path(this.land);
      ctx.fillStyle = dark ? '#5b7599' : '#d9e4ef';
      ctx.fill();
    }

    const selected = this.selected();
    // O escolhido é desenhado por último, para ficar sobre os vizinhos.
    const ordered = [...this.places().filter((place) => place.id !== selected.id), selected];
    for (const place of ordered) {
      if (!this.isFacing(place.coordinates)) continue;
      const [x, y] = this.projection(place.coordinates)!;
      const isSelected = place.id === selected.id;
      if (isSelected) {
        const pulse = this.still ? 0.5 : (now / 1600) % 1;
        ctx.beginPath();
        ctx.arc(x, y, 9 + pulse * 22, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(214,30,54,${1 - pulse})`;
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x, y, isSelected ? 9 : 6.5, 0, Math.PI * 2);
      ctx.fillStyle = isSelected ? '#c81b32' : '#edbd62';
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    if (this.isFacing(selected.coordinates)) this.drawSign(ctx, selected);
  }

  /** Placa verde com o nome do lugar escolhido. */
  private drawSign(ctx: CanvasRenderingContext2D, place: EucharisticMiracle): void {
    const [x, y] = this.projection(place.coordinates)!;
    ctx.font = '800 17px "Overpass Variable", sans-serif';
    const width = ctx.measureText(place.place).width + 26;
    const left = x - width / 2;
    const top = y - 60;
    ctx.fillStyle = '#0b6b47';
    ctx.beginPath();
    ctx.roundRect(left, top, width, 34, 7);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(left + 3, top + 3, width - 6, 28, 5);
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(place.place, x, top + 18.5);
  }
}
