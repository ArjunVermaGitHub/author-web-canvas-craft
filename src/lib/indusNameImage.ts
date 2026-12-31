import { INDUS_SIGNS } from '@/data/indusSigns';
import { layoutSigns } from './indusName';

const SIZE = 1080;
const PATHS = new Map(INDUS_SIGNS.map(sign => [sign.letter, sign.path]));
const token = (name: string, alpha = 1) => `hsl(${getComputedStyle(document.documentElement).getPropertyValue(name).trim()} / ${alpha})`;

/** Draws the name as a square PNG in the browser. The disclaimer is part of the picture, so it travels with it. */
export async function createNameImage(words: string[], rightToLeft: boolean): Promise<Blob> {
  await document.fonts?.ready;
  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not available');

  ctx.fillStyle = token('--background');
  ctx.fillRect(0, 0, SIZE, SIZE);
  const glow = ctx.createRadialGradient(SIZE / 2, SIZE, 0, SIZE / 2, SIZE, SIZE * 0.8);
  glow.addColorStop(0, token('--ember-glow', 0.35));
  glow.addColorStop(1, token('--ember-glow', 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, SIZE, SIZE);
  ctx.strokeStyle = token('--accent', 0.6);
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 40, SIZE - 80, SIZE - 80);

  const { rows, cell } = layoutSigns(words, 900, 560, 240);
  const top = 100 + (560 - rows.length * cell) / 2;
  ctx.fillStyle = token('--accent');
  rows.forEach((row, rowIndex) => {
    const signs = rightToLeft ? [...row].reverse() : [...row];
    const left = (SIZE - signs.length * cell) / 2;
    signs.forEach((letter, index) => {
      const path = PATHS.get(letter);
      if (!path) return;
      ctx.save();
      ctx.translate(left + index * cell, top + rowIndex * cell);
      ctx.scale(cell / 100, cell / 100);
      ctx.fill(new Path2D(path));
      ctx.restore();
    });
  });

  const text = (value: string, y: number, size: number, family: string, colour: string) => {
    ctx.fillStyle = token(colour);
    ctx.textAlign = 'center';
    ctx.font = `${size}px ${family}`;
    const width = ctx.measureText(value).width;
    if (width > 900) ctx.font = `${Math.floor(size * 900 / width)}px ${family}`;
    ctx.fillText(value, SIZE / 2, y);
  };
  text(words.join(' '), 770, 60, 'Cinzel, Georgia, serif', '--heading');
  text('Just for fun. A made-up code, not a translation.', 860, 32, 'Hind, system-ui, sans-serif', '--foreground');
  text('Nobody has deciphered the Indus Valley script.', 906, 32, 'Hind, system-ui, sans-serif', '--foreground');
  text('riturajverma.com/indus-name-game', 985, 30, 'Hind, system-ui, sans-serif', '--accent');

  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Image failed')), 'image/png'));
}
