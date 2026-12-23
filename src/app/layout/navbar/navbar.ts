import { Component, DestroyRef, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { NAV_ITEMS } from '../../core/data/navigation.data';
import { CommandPaletteService } from '../../core/services/command-palette.service';
import { ThemeService } from '../../core/services/theme.service';
import { Icon } from '../../shared/components/icon';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, Icon],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  host: {
    '(window:scroll)': 'onScroll()',
    '(window:resize)': 'closeOnDesktop()',
    '(document:keydown.escape)': 'setMenu(false)',
  },
})
export class Navbar {
  protected readonly items = NAV_ITEMS;
  protected readonly themes = inject(ThemeService);
  protected readonly palette = inject(CommandPaletteService);
  protected readonly solid = signal(false);
  protected readonly progress = signal(0);
  protected readonly menuOpen = signal(false);

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.setMenu(false));
    inject(DestroyRef).onDestroy(() => this.setMenu(false));
  }

  protected onScroll(): void {
    const max = document.documentElement.scrollHeight - innerHeight;
    this.solid.set(scrollY > 40);
    this.progress.set(max > 0 ? Math.min(scrollY / max, 1) : 0);
  }

  protected setMenu(open: boolean): void {
    this.menuOpen.set(open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }

  protected closeOnDesktop(): void {
    if (this.menuOpen() && innerWidth >= 960) this.setMenu(false);
  }
}
