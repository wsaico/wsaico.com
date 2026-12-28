import { z } from 'zod';

export const PROJECT_TYPES = [
  { id: 'sistemas-web-a-medida', label: 'Un sistema a medida' },
  { id: 'aplicaciones-moviles', label: 'Una aplicación' },
  { id: 'sitios-web-y-tiendas', label: 'Una página web o tienda' },
  { id: 'sistemas-ssoma-e-inspecciones-campo', label: 'Un sistema de seguridad en el trabajo' },
  { id: 'automatizacion-de-procesos', label: 'Automatizar un proceso' },
  { id: 'seo-sem-y-rendimiento-web', label: 'Mejorar mi página en Google' },
  { id: 'soporte-y-mantenimiento', label: 'Soporte o mejoras' },
  { id: 'no-se', label: 'No estoy seguro' },
] as const;

export const TIMELINES = ['Lo antes posible', 'En uno o dos meses', 'Sin fecha definida', 'Solo estoy consultando'] as const;

export const quoteFormSchema = z.object({
  projectType: z.string().trim().min(2, 'Elige qué necesitas.').max(80),
  problemSummary: z.string().trim().min(10, 'Escribe los detalles de lo que necesitas.').max(3000),
  timeline: z.string().trim().max(60).optional().default('No indicado'),
  fullName: z.string().trim().min(2, 'Escribe tu nombre.').max(120),
  company: z.string().trim().max(120).optional().default(''),
  whatsapp: z.string().trim().regex(/^[+\d][\d\s()-]{6,24}$/, 'Revisa tu número de celular.'),
  email: z.union([z.literal(''), z.string().trim().email('Revisa tu correo.').max(160)]).optional().default(''),
  consent: z.literal(true, { errorMap: () => ({ message: 'Marca la casilla para aceptar el uso de tus datos.' }) }),
  turnstileToken: z.string().max(4000).optional().default(''),
  sourceUrl: z.string().max(300).optional().default(''),
  /** Campo trampa: las personas no lo ven, los robots lo llenan. */
  web: z.string().max(200).optional().default(''),
});

export type QuoteFormInput = z.infer<typeof quoteFormSchema>;
