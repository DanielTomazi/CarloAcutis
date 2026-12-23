import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommandPaletteService } from './core/services/command-palette.service';
import { CommandPalette } from './layout/command-palette/command-palette';
import { Footer } from './layout/footer/footer';
import { Navbar } from './layout/navbar/navbar';
import { Toasts } from './layout/toasts/toasts';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, CommandPalette, Toasts],
  template: `
    <button type="button" class="skip-link btn" (click)="main.focus(); main.scrollIntoView()">
      Pular para o conteúdo
    </button>
    <app-navbar />
    <main #main id="conteudo" tabindex="-1"><router-outlet /></main>
    <app-footer />
    @if (palette.isOpen()) {
      <app-command-palette />
    }
    <app-toasts />
  `,
  styles: `
    main {
      min-height: 100svh;
      outline: none;
    }
  `,
  host: { '(document:keydown)': 'onKeydown($event)' },
})
export class App {
  protected readonly palette = inject(CommandPaletteService);

  protected onKeydown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.palette.open();
    }
  }
}
