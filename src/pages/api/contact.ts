import type { APIRoute } from 'astro';

/** Runs as a Vercel serverless function; every other page is static. */
export const prerender = false;

const LIMITS = { name: 100, email: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function env(key: string): string | undefined {
  return process.env[key] ?? (import.meta.env[key] as string | undefined);
}

export const POST: APIRoute = async ({ request, redirect }) => {
  const wantsJson = request.headers.get('accept')?.includes('application/json');
  const fail = (status: number, error: string) =>
    wantsJson ? Response.json({ error }, { status }) : redirect('/?error=1#contact', 303);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(400, 'Invalid form submission');
  }

  const field = (k: string) => String(form.get(k) ?? '').trim();
  const name = field('name');
  const email = field('email');
  const message = field('message');

  // Honeypot: bots fill every field; people never see this one.
  if (field('website')) return wantsJson ? Response.json({ ok: true }) : redirect('/?sent=1#contact', 303);

  if (!name || !email || !message) return fail(400, 'Please fill in every field');
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return fail(400, 'That message is too long');
  }
  if (!EMAIL_RE.test(email)) return fail(400, 'Please enter a valid email');

  const apiKey = env('RESEND_API_KEY');
  const to = env('CONTACT_TO_EMAIL');
  if (!apiKey || !to) return fail(503, 'The contact form is not set up yet');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'Portfolio <onboarding@resend.dev>',
      to: [to],
      reply_to: email,
      subject: `Portfolio message from ${name.replace(/[\r\n]+/g, ' ')}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text().catch(() => ''));
    return fail(502, 'Could not send right now');
  }
  return wantsJson ? Response.json({ ok: true }) : redirect('/?sent=1#contact', 303);
};
