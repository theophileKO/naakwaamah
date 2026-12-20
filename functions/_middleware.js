// One address for the site. The bare domain redirects to www.
// The production pages.dev address redirects too, but only once LAUNCHED is set to "true"
// in the Pages variables; until the domain moves, pages.dev is the preview.
// Preview builds (<hash>.naakwaamah.pages.dev) are always left alone.
const HOME = 'www.naakwaamah.com';

export async function onRequest({ request, next, env }) {
  const url = new URL(request.url);
  const move = url.hostname === 'naakwaamah.com' || (env.LAUNCHED === 'true' && url.hostname === 'naakwaamah.pages.dev');
  if (move) {
    url.hostname = HOME;
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  return next();
}
