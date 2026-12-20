// POST /api/intro-call: emails a free 15-minute call request to the practice and a receipt to the sender.
// Nothing is stored. The form asks for no health details.
import { EMAIL, clean, resend, shell, esc, S } from '../_lib/mail.js';

const COUNTRIES = new Set(['United Kingdom', 'Ghana', 'Elsewhere']);

export async function onRequestPost({ request, env }) {
  const back = (state) => Response.redirect(new URL(`/contact/?state=${state}`, request.url), 303);
  const form = await request.formData();
  if (form.get('company')) return back('sent'); // honeypot: bots fill hidden fields

  const name = clean(form.get('name'), 120);
  const email = clean(form.get('email'), 320).toLowerCase();
  const country = COUNTRIES.has(String(form.get('country'))) ? String(form.get('country')) : 'Not given';
  const times = clean(form.get('times'), 200);
  if (!name || !EMAIL.test(email)) return back('invalid');
  if (!env.RESEND_API_KEY || !env.FROM_EMAIL || !env.OWNER_EMAIL) return back('offline');

  const site = env.SITE_URL || new URL(request.url).origin;
  const toPractice = await resend(env, 'POST', '/emails', {
    from: env.FROM_EMAIL,
    to: env.OWNER_EMAIL,
    reply_to: email,
    subject: `Call request: ${name}`,
    html: shell(site, {
      title: 'New call request',
      line: 'Free 15-minute call',
      body: `<p><strong>Name:</strong> ${esc(name)}<br><strong>Email:</strong> ${esc(email)}<br><strong>Lives in:</strong> ${esc(country)}<br><strong>Best times:</strong> ${esc(times || 'Not given')}</p>
<p style="margin:0;${S.muted}">Reply to this email to answer them directly.</p>`,
    }),
    text: `New call request\nName: ${name}\nEmail: ${email}\nLives in: ${country}\nBest times: ${times || 'Not given'}`,
  });
  if (!toPractice.ok) return back('error');

  await resend(env, 'POST', '/emails', {
    from: env.FROM_EMAIL,
    to: email,
    reply_to: env.OWNER_EMAIL,
    subject: 'Your call request to Dr Naa Kwaamah Vanderpuye',
    html: shell(site, {
      title: 'Your request is in',
      line: 'Free 15-minute call',
      preheader: 'Dr Vanderpuye will reply with times to choose from.',
      body: `<p>Thank you, ${esc(name)}. Dr Vanderpuye will reply with times for a free 15-minute video call.</p>
<p>If you need to add anything, reply to this email. Please don't include details about your health; you can talk about that on the call.</p>
<p style="margin:0;${S.muted}">If you did not send this request, you can ignore this email.</p>`,
    }),
    text: `Thank you, ${name}. Dr Vanderpuye will reply with times for a free 15-minute video call.\n\nIf you need to add anything, reply to this email. Please don't include details about your health; you can talk about that on the call.`,
  });
  return back('sent');
}
