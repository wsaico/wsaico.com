import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { COLORS, markSvg, wordSvg } from '@/config/brand';

interface Card {
  title: string;
  small?: string;
  bg: string;
  fg: string;
  accent: string;
  /** Imagen de la derecha. */
  image?: { file: string; x: number; y: number; w: number; h: number; round?: number };
}

const ASSETS = join(process.cwd(), 'src/assets/og');
const wilber = { file: 'wilber.png', x: 668, y: 30, w: 560, h: 747 };
const light = { bg: COLORS.lilac, fg: COLORS.ink, accent: COLORS.accentOnLight };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  for (const word of text.split(' ')) {
    const last = lines.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

export const getStaticPaths = (async () => {
  const pages: Record<string, Card> = {
    inicio: { ...light, title: 'Wilber Saico', small: 'Sistemas web y apps que ya funcionan', image: wilber },
    'sobre-mi': { ...light, title: 'Hola, soy Wilber', small: 'Operaciones y sistemas', image: wilber },
    contacto: { ...light, title: 'Hablemos', small: 'WhatsApp 930 289 521', image: wilber },
    cotizar: { ...light, title: 'Cuéntame qué necesitas', small: 'Te respondo con un precio por escrito', image: wilber },
    proyectos: { ...light, title: 'Mis proyectos', small: 'Gestor360, Kumalio, SSOMA Digital 360 y más' },
    servicios: { ...light, title: '¿En qué te ayudo?', small: 'Sistemas, apps y páginas web a medida' },
    proceso: { ...light, title: 'Cómo trabajo', small: 'Ves las pantallas antes de empezar' },
    blog: { ...light, title: 'Blog', small: 'Sistemas explicados sin enredos' },
  };
  const art: Record<string, Card['image']> = {
    'gestor-360': { file: 'gestor.png', x: 690, y: 20, w: 430, h: 633 },
    kumalio: { file: 'kum-tel.png', x: 770, y: 60, w: 330, h: 674 },
    'emperador-travel': { file: 'emperador.png', x: 660, y: 130, w: 740, h: 379, round: 18 },
    't4t-academy': { file: 't4t.png', x: 660, y: 120, w: 700, h: 432, round: 18 },
    'todoritmos-plataforma-seo': { file: 'todo.png', x: 660, y: 140, w: 740, h: 355, round: 18 },
  };
  const projects = (await getCollection('projects')).map((p) => {
    const dark = p.data.art === 'ssoma';
    return [`proyectos/${p.id}`, { title: p.data.title, small: p.data.status, bg: p.data.bg, fg: p.data.fg, accent: dark ? COLORS.accentOnDark : p.data.fg, image: art[p.id] }] as const;
  });
  const services = (await getCollection('services')).map((s) => [`servicios/${s.id}`, { ...light, title: s.data.title, small: 'Hecho por Wilber Saico' }] as const);
  const posts = (await getCollection('blog')).map(
    (b) => [`blog/${b.id}`, { bg: COLORS.ink, fg: COLORS.paper, accent: COLORS.accentOnDark, title: b.data.title, small: 'Blog de Wilber Saico' }] as const,
  );
  return [...Object.entries(pages), ...projects, ...services, ...posts].map(([slug, card]) => ({ params: { slug }, props: { card: card as Card } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const c = props.card as Card;
  const wide = !c.image;
  const longest = Math.max(...c.title.split(' ').map((w) => w.length));
  const room = wide ? 1040 : 550;
  let size = wide ? 116 : 118;
  let lines = wrap(c.title, Math.floor(room / (size * 0.52)));
  while ((lines.length * size > 330 || longest * size * 0.54 > room) && size > 50) {
    size -= 4;
    lines = wrap(c.title, Math.floor(room / (size * 0.52)));
  }
  const top = 325 - ((lines.length - 1) * size) / 2 + size * 0.3;
  let picture = '';
  if (c.image) {
    const { file, x, y, w, h, round = 0 } = c.image;
    const data = (await readFile(join(ASSETS, file))).toString('base64');
    picture = `<defs><clipPath id="r"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${round}"/></clipPath></defs><image clip-path="url(#r)" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMin slice" href="data:image/png;base64,${data}"/>`;
  }
  const ghost = wide ? `<g opacity=".09" transform="translate(640 210) scale(5.6)">${markSvg(c.fg, c.fg)}</g>` : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="${c.bg}"/>${ghost}${picture}
    <g transform="translate(72 62) scale(.5)">${wordSvg(c.fg, c.accent)}</g>
    ${lines.map((l, i) => `<text x="${72 - size * 0.05}" y="${top + i * size}" font-family="FunnelTitulo" font-size="${size}" letter-spacing="${-size * 0.03}" fill="${c.fg}">${esc(l)}</text>`).join('')}
    ${c.small ? `<text x="72" y="566" font-family="FunnelTexto" font-size="32" fill="${c.fg}">${esc(c.small)}</text>` : ''}
  </svg>`;
  const png = new Resvg(svg, {
    font: { fontFiles: ['FunnelTitulo.ttf', 'FunnelTexto.ttf'].map((f) => join(ASSETS, f)), loadSystemFonts: false, defaultFontFamily: 'FunnelTexto' },
  }).render().asPng();
  const jpg = await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
