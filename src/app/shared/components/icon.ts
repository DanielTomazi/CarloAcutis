import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Baby,
  BookOpen,
  Brain,
  Church,
  Clock,
  Coins,
  Copy,
  Dog,
  Download,
  Flame,
  Flower2,
  Gamepad2,
  Gift,
  Globe,
  GraduationCap,
  HandHeart,
  Heart,
  IconNode,
  Landmark,
  Laptop,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  MoonStar,
  Plus,
  RefreshCw,
  Route,
  Search,
  Share2,
  ShieldCheck,
  Smartphone,
  Smile,
  Sun,
  Sunrise,
  Trophy,
  Wifi,
  Wind,
  X,
} from 'lucide';

const LATIN_CROSS: IconNode = [['path', { d: 'M12 2v20M6 8h12' }]];

const ICONS = {
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'arrow-up': ArrowUp,
  'arrow-up-right': ArrowUpRight,
  baby: Baby,
  book: BookOpen,
  brain: Brain,
  church: Church,
  clock: Clock,
  coins: Coins,
  copy: Copy,
  cross: LATIN_CROSS,
  dog: Dog,
  download: Download,
  flame: Flame,
  flower: Flower2,
  game: Gamepad2,
  gift: Gift,
  globe: Globe,
  school: GraduationCap,
  'hand-heart': HandHeart,
  heart: Heart,
  landmark: Landmark,
  laptop: Laptop,
  pin: MapPin,
  menu: Menu,
  message: MessageCircle,
  moon: Moon,
  'moon-star': MoonStar,
  plus: Plus,
  refresh: RefreshCw,
  route: Route,
  search: Search,
  share: Share2,
  shield: ShieldCheck,
  phone: Smartphone,
  smile: Smile,
  sun: Sun,
  sunrise: Sunrise,
  trophy: Trophy,
  wifi: Wifi,
  wind: Wind,
  close: X,
} satisfies Record<string, IconNode>;

export type IconName = keyof typeof ICONS;

/** Ícones da biblioteca Lucide. Só os importados acima entram no pacote final. */
@Component({
  selector: 'app-icon',
  template: `<svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    [attr.width]="size()"
    [attr.height]="size()"
    [innerHTML]="markup()"
  ></svg>`,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
    }
  `,
  host: { 'aria-hidden': 'true' },
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(20);
  private readonly sanitizer = inject(DomSanitizer);

  // Conteúdo estático da biblioteca, nunca vindo do usuário.
  protected readonly markup = computed(() =>
    this.sanitizer.bypassSecurityTrustHtml(
      (ICONS[this.name()] as IconNode)
        .map(([tag, attrs]) => {
          const list = Object.entries(attrs).map(([key, value]) => `${key}="${value}"`);
          return `<${tag} ${list.join(' ')}/>`;
        })
        .join(''),
    ),
  );
}
