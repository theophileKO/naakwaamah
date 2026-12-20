// Branded email frame for the signup and call-request emails.
// Tables and inline styles so it holds up in Gmail, Apple Mail and Outlook.

const SANS = "Figtree,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";
const SERIF = "Fraunces,Georgia,'Times New Roman',serif";
export const C = { green: '#1F3C37', gold: '#E5B14B', sand: '#F2E7D3', cream: '#FAF6EB', card: '#FFFFFF', text: '#1D1E20', muted: '#5E6266' };
export const esc = (t = '') => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Gold pill button with green text, as on the site. */
export const button = (href, label) =>
  `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:8px 0"><tr><td style="border-radius:999px;background:${C.gold}">` +
  `<a href="${href}" style="display:inline-block;padding:14px 26px;font:700 16px/1 ${SANS};color:${C.green};text-decoration:none;border-radius:999px">${label}</a></td></tr></table>`;

/**
 * Whole email.
 * site: https://www.naakwaamah.com
 * cover: { kicker, title, line }  green header block
 * body: HTML for the white card
 * footerNote: why they got it; unsubscribe: URL, omitted for one-off emails
 */
export function frame({ site, cover = {}, body = '', preheader = '', footerNote = '', unsubscribe = '', foundation = false }) {
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>${esc(cover.title || 'Naa Kwaamah')}</title></head>
<body style="margin:0;padding:0;background:${C.cream};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all">${esc(preheader)}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${C.cream}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px">
<tr><td style="background:${C.green};border-radius:16px;padding:24px 32px 26px">
<p style="margin:0;font:700 12px/16px ${SANS};letter-spacing:.1em;text-transform:uppercase;color:${C.gold}">${esc(cover.kicker || (foundation ? 'Naa Kwaamah Foundation' : 'Naa Kwaamah'))}</p>
${cover.title ? `<p style="margin:12px 0 0;font:650 30px/1.1 ${SERIF};color:#FFFFFF">${esc(cover.title)}</p>` : ''}
${cover.line ? `<p style="margin:8px 0 0;font:400 17px/1.4 ${SANS};color:${C.sand}">${esc(cover.line)}</p>` : ''}
</td></tr>
<tr><td style="height:12px;line-height:12px;font-size:0">&nbsp;</td></tr>
<tr><td style="background:${C.card};border-radius:16px;padding:28px 32px;font:400 17px/1.6 ${SANS};color:${C.text}">${body}</td></tr>
<tr><td align="center" style="padding:24px 24px 8px;font:400 12px/1.6 ${SANS};color:${C.muted}">
<p style="margin:0 0 6px">This is not an emergency service. UK: Samaritans 116 123. Ghana and Africa: <a href="${site}/directory/" style="color:${C.muted}">mental health directory</a>.</p>
${footerNote ? `<p style="margin:0 0 6px">${footerNote}</p>` : ''}
<p style="margin:0">${foundation ? 'Naa Kwaamah Foundation' : 'Baobab Psychological Services, Dr Naa Kwaamah Vanderpuye'} · <a href="${site}/" style="color:${C.muted}">naakwaamah.com</a>${unsubscribe ? ` · <a href="${unsubscribe}" style="color:${C.muted}">Unsubscribe</a>` : ''}</p>
</td></tr>
</table></td></tr></table></body></html>`;
}

export const S = { p: 'margin:0 0 14px', muted: `font-size:14px;color:${C.muted}` };
