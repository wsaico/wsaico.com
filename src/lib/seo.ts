import { SITE_CONFIG } from '@/config/site';

export interface SeoProps {
  /** Título tal como saldrá en Google. Mejor si no pasa de 60 letras. */
  title: string;
  description: string;
  /** Imagen al compartir: nombre dentro de /og, sin extensión. */
  og?: string;
  type?: 'website' | 'article' | 'profile';
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}

export const absolute = (path: string) => new URL(path, SITE_CONFIG.domain).toString();

export function resolveCanonical(pathname: string): string {
  return absolute(pathname === '/' ? '/' : pathname.replace(/\/+$/, '').replace(/\.html$/, ''));
}

export function resolveOgImage(og = 'inicio'): string {
  return absolute(`/og/${og}.jpg`);
}
