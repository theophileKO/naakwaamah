// POST /api/subscribe: checks the address and emails a confirmation link.
// Nothing is stored until the reader clicks it (see confirm.js).
import { json, EMAIL, sign, secretOf, resend, shell, button, S } from '../_lib/mail.js';

export async function onRequestPost({ request, env }) {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  const form = await request.formData();
  const email = String(form.get('email') || '').trim().toLowerCase();
  const source = String(form.get('source') || 'site').replace(/[^a-z0-9-]/gi, '').slice(0, 40);
  const back = (state) => (wantsJson ? json(state === 'check' ? 200 : 400, { state }) : Response.redirect(new URL(`/subscribe/?state=${state}`, request.url), 303));

  if (form.get('company')) return back('check'); // honeypot
  if (!EMAIL.test(email) || email.length > 320) return back('invalid');
  if (!env.RESEND_API_KEY || !env.FROM_EMAIL || !env.SEGMENT_DEVOTIONAL) return back('offline');

  const ts = Date.now().toString(36);
  const sig = await sign(secretOf(env), `${email}|${source}|${ts}`);
  const site = env.SITE_URL || new URL(request.url).origin;
  const link = `${site}/api/confirm?e=${encodeURIComponent(email)}&s=${encodeURIComponent(source)}&t=${ts}&k=${sig}`;

  const res = await resend(env, 'POST', '/emails', {
    from: env.FROM_EMAIL,
    to: email,
    subject: 'Confirm your email for the daily devotional',
    html: shell(site, {
      foundation: true,
      title: 'Confirm your email',
      line: 'The devotional starts the morning after you confirm.',
      preheader: 'Tap the link to confirm your email.',
      body: `<p>Tap the button below to confirm your email address for the daily devotional from the Naa Kwaamah Foundation.</p>
<div style="margin:18px 0 22px">${button(link, 'Confirm my email')}</div>
<p style="margin:0;${S.muted}">If you did not sign up, you can ignore this email, and you will not be added to the list. The link expires after 7 days.</p>`,
    }),
    text: `Tap this link to confirm your email address for the daily devotional from the Naa Kwaamah Foundation:\n${link}\n\nIf you did not sign up, you can ignore this email. The link expires after 7 days.`,
  });
  return back(res.ok ? 'check' : 'error');
}
