import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { quoteFormSchema, type QuoteFormInput } from '@/lib/form-schema';
import { SITE_CONFIG } from '@/config/site';

export const prerender = false;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();

async function verifyTurnstile(token: string, secret: string | undefined): Promise<boolean> {
  if (!secret) return true;
  if (!token) return false;
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret, response: token }),
  });
  const data = (await res.json()) as { success?: boolean };
  return Boolean(data.success);
}

/** Guarda la solicitud. Devuelve true solo si quedó guardada. */
async function save(data: QuoteFormInput): Promise<boolean> {
  const url = import.meta.env.SUPABASE_URL;
  const key = import.meta.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;
  const { error } = await createClient(url, key).from('quote_requests').insert({
    project_type: data.projectType,
    features: [],
    problem_summary: data.problemSummary,
    timeline: data.timeline,
    budget_range: null,
    full_name: data.fullName,
    company: data.company,
    whatsapp: data.whatsapp,
    email: data.email,
    source_url: data.sourceUrl,
  });
  if (error) console.error('No se guardó la solicitud:', error.message);
  return !error;
}

/** Avisa a Wilber por correo. Devuelve true solo si el correo salió. */
async function notify(data: QuoteFormInput): Promise<boolean> {
  const key = import.meta.env.RESEND_API_KEY;
  if (!key) return false;
  const resend = new Resend(key);
  const from = import.meta.env.RESEND_FROM_EMAIL || `wsaico <${SITE_CONFIG.contact.email}>`;
  const digits = data.whatsapp.replace(/\D/g, '');
  const phone = digits.length === 9 ? `51${digits}` : digits;

  const { error } = await resend.emails.send({
    from,
    to: [SITE_CONFIG.contact.email],
    ...(data.email ? { replyTo: data.email } : {}),
    subject: oneLine(`Nueva consulta de ${data.fullName}: ${data.projectType}`),
    html: `<h2>${esc(data.fullName)}${data.company ? ` (${esc(data.company)})` : ''}</h2>
<p><b>Necesita:</b> ${esc(data.projectType)}<br><b>Para cuándo:</b> ${esc(data.timeline)}</p>
<p style="white-space:pre-wrap">${esc(data.problemSummary)}</p>
<p><a href="https://wa.me/${phone}">Responder por WhatsApp: ${esc(data.whatsapp)}</a>${data.email ? `<br>${esc(data.email)}` : ''}</p>`,
  });
  if (error) {
    console.error('No salió el aviso:', error.message);
    return false;
  }

  if (data.email) {
    const copy = await resend.emails.send({
      from,
      to: [data.email],
      replyTo: SITE_CONFIG.contact.email,
      subject: 'Recibí tu mensaje',
      html: `<p>Hola, ${esc(data.fullName)}:</p>
<p>Recibí tu mensaje. Te voy a responder por este correo o por WhatsApp.</p>
<p>Si quieres agregar algo, responde este correo o escríbeme por WhatsApp al ${SITE_CONFIG.contact.phoneDisplay}.</p>
<p>Wilber Saico<br><a href="${SITE_CONFIG.domain}">wsaico.com</a></p>`,
    });
    if (copy.error) console.error('No salió la confirmación:', copy.error.message);
  }
  return true;
}

export const POST: APIRoute = async ({ request }) => {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, { ok: false, message: 'No se pudo leer el formulario.' });
  }

  const parsed = quoteFormSchema.safeParse(body);
  if (!parsed.success) {
    return json(400, { ok: false, message: 'Revisa los datos del formulario.', errors: parsed.error.flatten().fieldErrors });
  }
  const data = parsed.data;
  if (data.web) return json(200, { ok: true });

  try {
    if (!(await verifyTurnstile(data.turnstileToken, import.meta.env.TURNSTILE_SECRET_KEY))) {
      return json(403, { ok: false, message: 'No se pudo comprobar que eres una persona. Vuelve a intentarlo.' });
    }
    const [saved, sent] = await Promise.all([
      save(data).catch((e) => (console.error('No se guardó la solicitud:', e), false)),
      notify(data).catch((e) => (console.error('No salió el aviso:', e), false)),
    ]);
    // Solo se confirma si la solicitud llegó a algún lado.
    if (saved || sent) return json(200, { ok: true });
    console.error('La solicitud no llegó: revisa las claves de Supabase y Resend.');
  } catch (e) {
    console.error('Error en /api/cotizar:', e);
  }
  return json(502, { ok: false, message: 'No se pudo enviar el mensaje.' });
};
