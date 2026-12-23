import { Quote } from '../../core/models/content';

export interface CardStyle {
  name: string;
  sky: [string, string, string];
  hills: [string, string, string];
  ink: string;
}

export const CARD_STYLES: CardStyle[] = [
  {
    name: 'Amanhecer',
    sky: ['#17304f', '#6b8cb2', '#edc27c'],
    hills: ['#5a7ba1', '#2d4c73', '#142a47'],
    ink: '#ffffff',
  },
  {
    name: 'Noite',
    sky: ['#050b18', '#10203a', '#34476a'],
    hills: ['#22375a', '#13243f', '#081120'],
    ink: '#ffe9bd',
  },
  {
    name: 'Rubi',
    sky: ['#5e0815', '#a31427', '#e98c5b'],
    hills: ['#8d1b2b', '#5f0f1d', '#350710'],
    ink: '#fff5e8',
  },
];

const WIDTH = 1080;
const HEIGHT = 1350;

/** Desenha um cartão 1080 x 1350 (formato de publicação) com a frase escolhida. */
export async function renderQuoteCard(
  canvas: HTMLCanvasElement,
  quote: Quote,
  style: CardStyle,
): Promise<void> {
  await Promise.all([
    document.fonts.load('italic 500 72px "Newsreader Variable"'),
    document.fonts.load('800 36px "Overpass Variable"'),
  ]);
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d')!;
  const horizon = 1010;

  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  style.sky.forEach((color, index) => sky.addColorStop(index / 2, color));
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const glow = ctx.createRadialGradient(540, 950, 0, 540, 950, 420);
  glow.addColorStop(0, 'rgba(255,240,205,0.95)');
  glow.addColorStop(0.1, 'rgba(255,214,140,0.55)');
  glow.addColorStop(1, 'rgba(255,214,140,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  style.hills.forEach((color, layer) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, HEIGHT);
    for (let x = 0; x <= WIDTH; x += 12) {
      const wave =
        Math.sin(x / (150 + layer * 34) + layer * 2.1) * 34 + Math.sin(x / 61 + layer * 4) * 11;
      const valley = Math.min(Math.abs(x - 540) / 540, 1) * (62 - layer * 14);
      ctx.lineTo(x, horizon - 10 + layer * 38 - wave * (1 - layer * 0.22) - valley);
    }
    ctx.lineTo(WIDTH, HEIGHT);
    ctx.fill();
  });

  const roadTop = 1066;
  ctx.fillStyle = 'rgba(8,16,30,0.92)';
  ctx.beginPath();
  ctx.moveTo(536, roadTop);
  ctx.lineTo(544, roadTop);
  ctx.lineTo(850, HEIGHT);
  ctx.lineTo(230, HEIGHT);
  ctx.fill();
  ctx.fillStyle = '#f6d58d';
  for (let i = 0; i < 6; i++) {
    const from = roadTop + (HEIGHT - roadTop) * (i / 6) ** 2 + 6;
    const to = from + 6 + i * 9;
    const half = (y: number) => ((y - roadTop) / (HEIGHT - roadTop)) * 11 + 0.6;
    ctx.beginPath();
    ctx.moveTo(540 - half(from), from);
    ctx.lineTo(540 + half(from), from);
    ctx.lineTo(540 + half(to), to);
    ctx.lineTo(540 - half(to), to);
    ctx.fill();
  }

  // Reduz a letra até a frase caber na área do céu
  ctx.fillStyle = style.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let size = 92;
  let lines: string[] = [];
  do {
    ctx.font = `italic 500 ${size}px "Newsreader Variable", Georgia, serif`;
    lines = wrapText(ctx, `“${quote.text}”`, WIDTH - 200);
    size -= 4;
  } while (lines.length * size * 1.25 > 600 && size > 40);
  const lineHeight = size * 1.28;
  const firstLine = 450 - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((line, index) => ctx.fillText(line, 540, firstLine + index * lineHeight));

  ctx.font = '800 38px "Overpass Variable", sans-serif';
  ctx.fillText('São Carlo Acutis', 540, 830);
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  return [...lines, line];
}
