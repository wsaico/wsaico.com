import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '@/config/site';

export async function GET() {
  const posts = (await getCollection('blog')).sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
  return rss({
    title: 'Blog de Wilber Saico',
    description: 'Artículos cortos y claros sobre sistemas a medida, seguridad en el trabajo, páginas web y Google.',
    site: SITE_CONFIG.domain,
    trailingSlash: false,
    items: posts.map((p) => ({ title: p.data.title, pubDate: p.data.pubDate, description: p.data.description, link: `/blog/${p.id}` })),
    customData: '<language>es-pe</language>',
  });
}
