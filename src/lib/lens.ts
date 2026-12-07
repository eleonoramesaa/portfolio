import { marked } from 'marked';

export type Lens = 'neutral' | 'product' | 'engineering';
export type DiagramLens = 'product' | 'engineering' | 'both';

type PerLens = { neutral: string; product?: string; engineering?: string };

/** Text for a lens, falling back to the neutral version. */
export function pick(text: PerLens, lens: Lens): string {
  return (lens !== 'neutral' && text[lens]) || text.neutral;
}

/** Whether a diagram belongs on a page in this lens. Neutral pages show every diagram. */
export function showsDiagram(diagramLens: DiagramLens, lens: Lens): boolean {
  return lens === 'neutral' || diagramLens === 'both' || diagramLens === lens;
}

export function md(text: string): string {
  return marked.parse(text, { async: false });
}

/** Matplotlib "Spectral", dark red → violet. */
export const SPECTRAL = [
  '#9e0142', '#d53e4f', '#f46d43', '#fdae61', '#fee08b', '#ffffbf',
  '#e6f598', '#abdda4', '#66c2a5', '#3288bd', '#5e4fa2',
] as const;

/** Warm half = product, cool half = engineering. Ordered from the end that reads best on dark. */
export const WARM = ['#f46d43', '#fdae61', '#d53e4f', '#fee08b', '#9e0142'];
export const COOL = ['#66c2a5', '#3288bd', '#abdda4', '#5e4fa2', '#e6f598'];

/** Accent for a timeline dot at position i in the given lens. */
export function dotColor(lens: Lens, i: number): string {
  if (lens === 'product') return WARM[i % WARM.length];
  if (lens === 'engineering') return COOL[i % COOL.length];
  return 'var(--ink)';
}

/** Ramp used by a diagram's steps. */
export function rampFor(diagramLens: DiagramLens): readonly string[] {
  if (diagramLens === 'product') return ['#d53e4f', '#f46d43', '#fdae61', '#fee08b', '#ffffbf'];
  if (diagramLens === 'engineering') return ['#abdda4', '#66c2a5', '#3288bd', '#5e4fa2', '#5e4fa2'];
  return SPECTRAL.filter((_, i) => i % 2 === 1);
}

export const LENS_LABEL: Record<Lens, string> = {
  neutral: '',
  product: 'Product lens',
  engineering: 'Engineering lens',
};
