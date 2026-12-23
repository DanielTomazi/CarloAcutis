import {
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';
import { FRAGMENT_SHADER, VERTEX_SHADER } from './sky-road.shader';

const UNIFORMS = ['uRes', 'uTime', 'uScroll', 'uNight', 'uFocus', 'uMouse'] as const;
type UniformName = (typeof UNIFORMS)[number];

/** Cena em WebGL da "autoestrada para o céu". Sem WebGL, fica o degradê do CSS. */
@Component({
  selector: 'app-sky-road',
  template: `<canvas #canvas aria-hidden="true"></canvas>`,
  styles: `
    :host {
      position: absolute;
      inset: 0;
      background: linear-gradient(#17304f, #6f90b4 62%, #dcae72 70%, #57492f 71%, #2a2a2a);
    }
    canvas {
      width: 100%;
      height: 100%;
    }
  `,
})
export class SkyRoad implements OnDestroy {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly themes = inject(ThemeService);
  private readonly cleanup = new AbortController();
  private readonly observers: { disconnect(): void }[] = [];

  private gl: WebGLRenderingContext | null = null;
  private uniforms = {} as Record<UniformName, WebGLUniformLocation | null>;
  private frame = 0;
  private visible = false;
  private night = this.themes.theme() === 'dark' ? 1 : 0;
  private mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

  constructor() {
    afterNextRender(() => this.start());
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.frame);
    this.cleanup.abort();
    this.observers.forEach((observer) => observer.disconnect());
    this.gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }

  private start(): void {
    const canvas = this.canvas().nativeElement;
    const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
    const program = gl && this.createProgram(gl);
    if (!gl || !program) {
      canvas.remove();
      return;
    }

    this.gl = gl;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    // Um único triângulo que cobre a tela inteira.
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    for (const name of UNIFORMS) this.uniforms[name] = gl.getUniformLocation(program, name);

    const resize = new ResizeObserver(() => this.resize());
    resize.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      cancelAnimationFrame(this.frame);
      if (this.visible) this.frame = requestAnimationFrame(this.render);
    });
    intersection.observe(canvas);
    this.observers.push(resize, intersection);

    addEventListener(
      'pointermove',
      (event) => {
        this.mouse.targetX = (event.clientX / innerWidth) * 2 - 1;
        this.mouse.targetY = (event.clientY / innerHeight) * 2 - 1;
      },
      { passive: true, signal: this.cleanup.signal },
    );
    canvas.addEventListener('webglcontextlost', () => cancelAnimationFrame(this.frame), {
      signal: this.cleanup.signal,
    });
  }

  private resize(): void {
    const canvas = this.canvas().nativeElement;
    // Resolução limitada para manter a animação fluida em celulares e telas 4K.
    const scale = Math.min(devicePixelRatio, 1.25, 1700 / canvas.clientWidth);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    this.gl?.viewport(0, 0, canvas.width, canvas.height);
  }

  private readonly render = (time: number): void => {
    const gl = this.gl;
    if (!gl || !this.visible) return;
    const canvas = this.canvas().nativeElement;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const targetNight = this.themes.theme() === 'dark' ? 1 : 0;
    this.night += (targetNight - this.night) * (still ? 1 : 0.045);
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.04;

    gl.uniform2f(this.uniforms.uRes, canvas.width, canvas.height);
    gl.uniform1f(this.uniforms.uTime, still ? 8 : 8 + time / 1000);
    gl.uniform1f(this.uniforms.uScroll, still ? 0 : Math.min(scrollY / innerHeight, 1));
    gl.uniform1f(this.uniforms.uNight, this.night);
    // Em telas largas a luz fica à esquerda do retrato; no celular, ao centro.
    gl.uniform1f(this.uniforms.uFocus, canvas.width > canvas.height ? 0.06 : 0);
    gl.uniform2f(this.uniforms.uMouse, still ? 0 : this.mouse.x, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    this.frame = requestAnimationFrame(this.render);
  };

  private createProgram(gl: WebGLRenderingContext): WebGLProgram | null {
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX_SHADER],
      [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn('Shader não compilado:', gl.getShaderInfoLog(shader));
        return null;
      }
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
  }
}
