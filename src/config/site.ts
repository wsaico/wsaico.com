export interface NavItem {
  label: string;
  href: string;
}

const PHONE = '51930289521';

/** Enlace de WhatsApp con el mensaje ya escrito. */
export const wa = (text: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

export const SITE_CONFIG = {
  name: 'wsaico',
  // La dirección real del sitio es con www (sin www redirige aquí).
  domain: 'https://www.wsaico.com',
  locale: 'es_PE',
  lang: 'es-PE',
  author: {
    /** Nombre que se ve en la web. */
    name: 'Wilber Saico',
    /** Nombre completo, para buscadores y páginas legales. */
    fullName: 'Wilber Saico Suni',
    role: 'Desarrollador de sistemas web y aplicaciones',
  },
  contact: {
    email: 'wilber@wsaico.com',
    phone: `+${PHONE}`,
    phoneDisplay: '930 289 521',
    whatsappUrl: wa('Hola Wilber, vi tu página web y quiero hacerte una consulta.'),
  },
  nav: [
    { label: 'Proyectos', href: '/proyectos' },
    { label: 'Servicios', href: '/servicios' },
    { label: 'Cómo trabajo', href: '/proceso' },
    { label: 'Sobre mí', href: '/sobre-mi' },
    { label: 'Blog', href: '/blog' },
  ] satisfies NavItem[],
  social: {
    github: 'https://github.com/wsaico',
    linkedin: 'https://www.linkedin.com/in/wsaico',
  },
} as const;
