// Shared helpers for the form endpoints.
// Environment (Cloudflare Pages > Settings > Variables and secrets):
//   RESEND_API_KEY     secret
//   SIGNING_SECRET     optional secret that signs confirmation links (defaults to RESEND_API_KEY)
//   FROM_EMAIL         e.g. Naa Kwaamah <hello@mail.naakwaamah.com>
//   OWNER_EMAIL        where call requests go, e.g. info@naakwaamah.com
//   SEGMENT_DEVOTIONAL Resend segment id for the devotional list
//   SITE_URL           https://www.naakwaamah.com

export const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const clean = (v, max) => String(v || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);

const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const secretOf = (env) => env.SIGNING_SECRET || env.RESEND_API_KEY;
export async function sign(secret, text) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(text)));
}
/** Constant-time comparison of two strings. */
export function same(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export async function resend(env, method, path, body) {
  return fetch(`https://api.resend.com${path}`, {
    method,
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
}

import { frame, button, esc, S } from './frame.js';
export { button, esc, S };
/** Branded one-off email. */
export const shell = (site, { title, line = '', body, preheader = '', foundation = false }) =>
  frame({ site, preheader, foundation, cover: { title, line }, body: body.replace(/<p>/g, `<p style="${S.p}">`) });
