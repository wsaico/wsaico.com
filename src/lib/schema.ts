import { SITE_CONFIG } from '@/config/site';
import { absolute } from './seo';

const ID = {
  person: absolute('/#wilber'),
  business: absolute('/#negocio'),
  site: absolute('/#web'),
};

export function personSchema() {
  return {
    '@type': 'Person',
    '@id': ID.person,
    name: SITE_CONFIG.author.fullName,
    alternateName: [SITE_CONFIG.author.name, SITE_CONFIG.name],
    givenName: 'Wilber',
    familyName: 'Saico Suni',
    url: absolute('/sobre-mi'),
    image: absolute('/brand/wilber-saico-suni.jpg'),
    jobTitle: SITE_CONFIG.author.role,
    description:
      'Desarrollador de sistemas web y aplicaciones en Junín, Perú, con 13 años de experiencia en operaciones. Creador de Gestor360, Kumalio, SSOMA Digital 360 y todoritmos.com.',
    email: `mailto:${SITE_CONFIG.contact.email}`,
    telephone: SITE_CONFIG.contact.phone,
    address: { '@type': 'PostalAddress', addressRegion: 'Junín', addressCountry: 'PE' },
    knowsLanguage: 'es',
    knowsAbout: ['Sistemas a medida', 'Sistemas para cumplimiento normativo', 'Aplicaciones móviles', 'Control de asistencia', 'Operaciones', 'Auditorías de sistemas de gestión', 'Seguridad y salud en el trabajo', 'SEO'],
    sameAs: [SITE_CONFIG.social.linkedin],
  };
}

export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      personSchema(),
      {
        '@type': 'ProfessionalService',
        '@id': ID.business,
        name: SITE_CONFIG.name,
        alternateName: [`wsaico, de ${SITE_CONFIG.author.fullName}`, SITE_CONFIG.author.name],
        description: 'Desarrollo de sistemas a medida para empresas de cualquier industria, aplicaciones móviles y páginas web en Perú.',
        url: absolute('/'),
        logo: absolute('/icon-512.png'),
        image: absolute('/og/inicio.jpg'),
        email: SITE_CONFIG.contact.email,
        telephone: SITE_CONFIG.contact.phone,
        founder: { '@id': ID.person },
        address: { '@type': 'PostalAddress', addressRegion: 'Junín', addressCountry: 'PE' },
        areaServed: [
          { '@type': 'Country', name: 'Perú' },
          { '@type': 'City', name: 'Huancayo' },
          { '@type': 'City', name: 'Jauja' },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': ID.site,
        url: absolute('/'),
        name: SITE_CONFIG.author.name,
        alternateName: [SITE_CONFIG.author.fullName, SITE_CONFIG.name, 'wsaico.com'],
        inLanguage: SITE_CONFIG.lang,
        publisher: { '@id': ID.person },
      },
    ],
  };
}

export const profilePage = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: absolute('/sobre-mi'),
  inLanguage: SITE_CONFIG.lang,
  isPartOf: { '@id': ID.site },
  mainEntity: personSchema(),
});

export const breadcrumb = (items: [name: string, path: string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Inicio', '/'] as [string, string], ...items].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absolute(path),
  })),
});

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqSchema = (items: FaqItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.question,
    acceptedAnswer: { '@type': 'Answer', text: i.answer },
  })),
});

export const serviceSchema = (p: { name: string; description: string; path: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: p.name,
  description: p.description,
  url: absolute(p.path),
  provider: { '@id': ID.business },
  areaServed: { '@type': 'Country', name: 'Perú' },
});

export const projectSchema = (p: { name: string; description: string; path: string; og: string; url?: string; play?: string; web: boolean }) => ({
  '@context': 'https://schema.org',
  '@type': p.web ? 'WebSite' : 'SoftwareApplication',
  name: p.name,
  description: p.description,
  url: p.url ?? absolute(p.path),
  image: absolute(`/og/${p.og}.jpg`),
  creator: { '@id': ID.person },
  ...(p.web ? {} : { applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Android' }),
  ...(p.play ? { installUrl: p.play } : {}),
});

export const listSchema = (items: [name: string, path: string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, url: absolute(path) })),
});

export const articleSchema = (p: { title: string; description: string; path: string; og: string; published: Date; modified: Date }) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: p.title,
  description: p.description,
  image: absolute(`/og/${p.og}.jpg`),
  inLanguage: SITE_CONFIG.lang,
  datePublished: p.published.toISOString(),
  dateModified: p.modified.toISOString(),
  author: { '@type': 'Person', '@id': ID.person, name: SITE_CONFIG.author.fullName, url: absolute('/sobre-mi') },
  publisher: { '@id': ID.person },
  mainEntityOfPage: absolute(p.path),
});
