import { Component, input } from '@angular/core';
import { Ridges } from './ridges';

@Component({
  selector: 'app-page-header',
  imports: [Ridges],
  template: `
    <header>
      <div class="wrap">
        <h1>{{ heading() }}</h1>
        <p>{{ lead() }}</p>
      </div>
      <app-ridges />
    </header>
  `,
  styles: `
    header {
      position: relative;
      display: grid;
      align-content: start;
      min-height: clamp(430px, 62vh, 560px);
      padding-top: calc(var(--nav-h) + clamp(2.5rem, 7vh, 5rem));
      overflow: hidden;
      color: var(--on-deep);
      background: linear-gradient(#0f1f38, #24466f 75%, #5d7ea6);
    }
    .wrap {
      position: relative;
      z-index: 1;
      padding-bottom: 210px;
    }
    h1 {
      max-width: 16ch;
    }
    p {
      max-width: 38rem;
      margin-top: 1.25rem;
      font-size: clamp(1.1rem, 2vw, 1.3rem);
      line-height: 1.5;
      color: #d6e1ef;
    }
    app-ridges {
      position: absolute;
      inset: auto 0 -1px;
      height: 240px;
    }
  `,
})
export class PageHeader {
  readonly heading = input.required<string>();
  readonly lead = input.required<string>();
}
