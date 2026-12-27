import { z } from 'zod';

export const PROJECT_TYPES = [
  { id: 'sistemas-web-a-medida', label: 'Un sistema a medida' },
  { id: 'aplicaciones-moviles', label: 'Una app' },
  { id: 'sitios-web-y-tiendas', label: 'Una página web o tienda' },
  { id: 'sistemas-ssoma-e-inspecciones-campo', label: 'Algo para seguridad en el trabajo' },
  { id: 'automatizacion-de-procesos', label: 'Automatizar una tarea' },
  { id: 'seo-sem-y-rendimiento-web', label: 'Aparecer en Google' },
  { id: 'soporte-y-mantenimiento', label: 'Arreglar o mejorar algo que ya tengo' },
  { id: 'no-se', label: 'Todavía no lo sé' },
] as const;

export const TIMELINES = ['Lo antes posible', 'En uno o dos meses', 'Sin apuro', 'Solo estoy averiguando'] as const;

export const quoteFormSchema = z.object({
  projectType: z.string().trim().min(2, 'Elige qué necesitas.').max(80),
  problemSummary: z.string().trim().min(10, 'Cuéntame un poco más, con una o dos frases basta.').max(3000),
  timeline: z.string().trim().max(60).optional().default('No indicado'),
  fullName: z.string().trim().min(2, 'Escribe tu nombre.').max(120),
  company: z.string().trim().max(120).optional().default(''),
  whatsapp: z.string().trim().regex(/^[+\d][\d\s()-]{6,24}$/, 'Revisa tu número de celular.'),
  email: z.union([z.literal(''), z.string().trim().email('Revisa tu correo.').max(160)]).optional().default(''),
  consent: z.literal(true, { errorMap: () => ({ message: 'Necesito tu permiso para usar estos datos y responderte.' }) }),
  turnstileToken: z.string().max(4000).optional().default(''),
  sourceUrl: z.string().max(300).optional().default(''),
  /** Campo trampa: las personas no lo ven, los robots lo llenan. */
  web: z.string().max(200).optional().default(''),
});

export type QuoteFormInput = z.infer<typeof quoteFormSchema>;
