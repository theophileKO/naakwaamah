// GET /api/confirm: verifies the signed link and adds the reader to the devotional segment in Resend.
import { sign, secretOf, same, resend, shell, button, S } from '../_lib/mail.js';

const WEEK = 7 * 24 * 60 * 60 * 1000;

export async function onRequestGet({ request, env }) {
  const u = new URL(request.url);
  const go = (state) => Response.redirect(new URL(`/subscribe/?state=${state}`, request.url), 303);
  const email = (u.searchParams.get('e') || '').toLowerCase();
  const source = u.searchParams.get('s') || 'site';
  const ts = u.searchParams.get('t') || '';
  const sig = u.searchParams.get('k') || '';
  if (!env.RESEND_API_KEY || !env.SEGMENT_DEVOTIONAL) return go('offline');
  const expect = await sign(secretOf(env), `${email}|${source}|${ts}`);
  if (!same(expect, sig)) return go('invalid-link');
  if (Date.now() - parseInt(ts, 36) > WEEK) return go('expired');

  const contact = { email, unsubscribed: false, segments: [{ id: env.SEGMENT_DEVOTIONAL }] };
  let res = await resend(env, 'POST', '/contacts', { ...contact, properties: { source } });
  if (res.status === 422 || res.status === 400) res = await resend(env, 'POST', '/contacts', contact);
  if (res.status === 409) return go('confirmed');
  if (!res.ok) return go('error');

  const site = env.SITE_URL || u.origin;
  await resend(env, 'POST', '/emails', {
    from: env.FROM_EMAIL,
    to: email,
    subject: 'You are signed up for the daily devotional',
    html: shell(site, {
      foundation: true,
      title: 'You are signed up',
      line: 'The devotional arrives each morning.',
      body: `<p>Thank you for signing up for the daily devotional from the Naa Kwaamah Foundation.</p>
<p>To keep it out of your junk folder, add this address to your contacts.</p>
<div style="margin:18px 0 4px">${button(`${site}/foundation/`, 'Visit the Foundation')}</div>
<p style="margin:12px 0 0;${S.muted}">When you want to talk to someone, Dr Naa Kwaamah Vanderpuye offers a free 15-minute call at ${site}/contact/.</p>`,
    }),
    text: `Thank you for signing up for the daily devotional from the Naa Kwaamah Foundation.\n\nVisit the Foundation: ${site}/foundation/`,
  });
  return go('confirmed');
}
