import { config, fields, collection } from '@keystatic/core';

const faqs = fields.array(
  fields.object({ question: fields.text({ label: 'Pregunta' }), answer: fields.text({ label: 'Respuesta', multiline: true }) }),
  { label: 'Preguntas frecuentes', itemLabel: (p) => p.fields.question.value },
);

export default config({
  storage: { kind: 'local' },
  ui: { brand: { name: 'wsaico' } },
  collections: {
    blog: collection({
      label: 'Blog',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Título' } }),
        seoTitle: fields.text({ label: 'Título para Google (máximo 62 letras)', validation: { length: { max: 62 } } }),
        description: fields.text({ label: 'Descripción para Google (máximo 165 letras)', multiline: true, validation: { length: { max: 165 } } }),
        pubDate: fields.date({ label: 'Fecha de publicación' }),
        updatedDate: fields.date({ label: 'Fecha de actualización' }),
        relatedServiceSlug: fields.text({ label: 'Servicio relacionado (opcional)' }),
        content: fields.mdx({ label: 'Artículo' }),
      },
    }),
    projects: collection({
      label: 'Proyectos',
      slugField: 'title',
      path: 'src/content/projects/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Nombre' } }),
        kind: fields.select({ label: 'Tipo', options: [{ label: 'Propio', value: 'propio' }, { label: 'De un cliente', value: 'cliente' }], defaultValue: 'cliente' }),
        status: fields.text({ label: 'Estado' }),
        line: fields.text({ label: 'Qué es, en dos frases', multiline: true }),
        seoTitle: fields.text({ label: 'Título para Google (máximo 62 letras)', validation: { length: { max: 62 } } }),
        seoDescription: fields.text({ label: 'Descripción para Google (máximo 165 letras)', multiline: true, validation: { length: { max: 165 } } }),
        bg: fields.text({ label: 'Color de fondo', defaultValue: '#ddd3fb' }),
        fg: fields.text({ label: 'Color del texto', defaultValue: '#17151f' }),
        dot: fields.text({ label: 'Color del punto de estado', defaultValue: '#1f9d61' }),
        art: fields.select({
          label: 'Dibujo de la tarjeta',
          options: ['web', 'captura', 'checklist', 'presupuesto', 'ssoma', 'gestor', 'kumalio'].map((v) => ({ label: v, value: v })),
          defaultValue: 'captura',
        }),
        shot: fields.object({
          src: fields.text({ label: 'Imagen' }),
          width: fields.integer({ label: 'Ancho' }),
          height: fields.integer({ label: 'Alto' }),
          alt: fields.text({ label: 'Qué se ve en la imagen' }),
        }, { label: 'Captura' }),
        url: fields.url({ label: 'Dirección web' }),
        urlLabel: fields.text({ label: 'Texto del enlace' }),
        cta: fields.text({ label: 'Texto del botón de WhatsApp' }),
        ctaMessage: fields.text({ label: 'Mensaje de WhatsApp' }),
        featured: fields.checkbox({ label: 'Tarjeta grande en el inicio', defaultValue: false }),
        order: fields.integer({ label: 'Orden', defaultValue: 99 }),
        points: fields.array(fields.object({ t: fields.text({ label: 'Título' }), d: fields.text({ label: 'Texto', multiline: true }) }), { label: 'Qué hace', itemLabel: (p) => p.fields.t.value }),
        gallery: fields.array(fields.object({ src: fields.text({ label: 'Imagen' }), alt: fields.text({ label: 'Qué se ve' }) }), { label: 'Pantallas', itemLabel: (p) => p.fields.alt.value }),
        stack: fields.text({ label: 'Hecho con' }),
        website: fields.checkbox({ label: 'Es una página web', defaultValue: false }),
        faqs,
        content: fields.mdx({ label: 'Por qué existe' }),
      },
    }),
  },
});
