/**
 * Marca wsaico. El isotipo es la W de la palabra: dentro lleva una persona,
 * y la «i» repite la misma figura. Altura de las letras: 100.
 */
export interface Letter {
  id: string;
  x: number;
  d: string;
  dot?: { cx: number; cy: number; r: number };
}

const W =
  'M9 0H25.67A9 9 0 0 1 34.67 9V59a5 5 0 0 0 10 0V50a9 9 0 0 1 9-9H70.33a9 9 0 0 1 9 9V59a5 5 0 0 0 10 0V9A9 9 0 0 1 98.33 0H115A9 9 0 0 1 124 9V66A34 34 0 0 1 90 100H34A34 34 0 0 1 0 66V9A9 9 0 0 1 9 0Z';

export const LETTERS: Letter[] = [
  { id: 'w', x: 0, d: W, dot: { cx: 62, cy: 15.5, r: 15.5 } },
  {
    id: 's',
    x: 133,
    d: 'M26 0H60A26 26 0 0 1 86 26V28.5H36a5 5 0 0 0 0 10H86V74A26 26 0 0 1 60 100H26A26 26 0 0 1 0 74V71.5H50a5 5 0 0 0 0-10H0V26A26 26 0 0 1 26 0Z',
  },
  {
    id: 'a',
    x: 228,
    d: 'M26 0H64A26 26 0 0 1 90 26V91A9 9 0 0 1 81 100H26A26 26 0 0 1 0 74V38.5H53a5 5 0 0 0 0-10H0V26A26 26 0 0 1 26 0ZM32 61.5a5 5 0 0 0 0 10H55a5 5 0 0 0 0-10Z',
  },
  {
    id: 'i',
    x: 327,
    d: 'M9 41H25.67a9 9 0 0 1 9 9V91a9 9 0 0 1-9 9H9a9 9 0 0 1-9-9V50a9 9 0 0 1 9-9Z',
    dot: { cx: 17.33, cy: 15.5, r: 15.5 },
  },
  {
    id: 'c',
    x: 370.67,
    d: 'M26 0H60A26 26 0 0 1 86 26V45H36a5 5 0 0 0 0 10H86V74A26 26 0 0 1 60 100H26A26 26 0 0 1 0 74V26A26 26 0 0 1 26 0Z',
  },
  {
    id: 'o',
    x: 465.67,
    d: 'M32 0H60A32 32 0 0 1 92 32V68A32 32 0 0 1 60 100H32A32 32 0 0 1 0 68V32A32 32 0 0 1 32 0ZM32 45a5 5 0 0 0 0 10H60a5 5 0 0 0 0-10Z',
  },
];

export const WORD_WIDTH = 557.67;
export const MARK_WIDTH = 124;

export const COLORS = {
  ink: '#17151f',
  paper: '#f6f4fa',
  lilac: '#ddd3fb',
  accentOnDark: '#b9a6ff',
  accentOnLight: '#6a4be0',
} as const;

const piece = (l: Letter, main: string, accent: string) =>
  `<g transform="translate(${l.x} 0)"><path fill="${main}" fill-rule="evenodd" d="${l.d}"/>${
    l.dot ? `<circle cx="${l.dot.cx}" cy="${l.dot.cy}" r="${l.dot.r}" fill="${accent}"/>` : ''
  }</g>`;

/** Marca como texto SVG, para las imágenes que se comparten. */
export const wordSvg = (main: string, accent: string) => LETTERS.map((l) => piece(l, main, accent)).join('');
export const markSvg = (main: string, accent: string) => piece(LETTERS[0], main, accent);
