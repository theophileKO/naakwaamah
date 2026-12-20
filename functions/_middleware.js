// One address for the site. The bare domain and the production pages.dev address redirect to www.
// Preview builds (<hash>.naakwaamah.pages.dev) are left alone.
const HOME = 'www.naakwaamah.com';
const MOVE = new Set(['naakwaamah.com', 'naakwaamah.pages.dev']);

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (MOVE.has(url.hostname)) {
    url.hostname = HOME;
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  return next();
}
