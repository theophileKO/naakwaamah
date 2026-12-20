# naakwaamah.com

The rebuilt site for Dr Naa Kwaamah Vanderpuye, Clinical Psychologist, trading as Baobab Psychological Services, and the Naa Kwaamah Foundation. Built by North American Digital Artisans.

Astro static site, hosted on Cloudflare Pages from this repo. Forms run as Cloudflare Pages Functions and send email through Resend. No database: call requests are emailed, and the devotional list lives in Resend.

## Run it

```
npm install
npm run dev          # http://localhost:4321
npm run build        # writes dist/
npm run check:copy   # dash check and list of [placeholders], after a build
```

## Where things live

| What | File |
|---|---|
| Facts used on several pages (name, HCPC number, fees, hours, therapies) | `src/data/site.ts` |
| Mental health directory | `src/data/directory.json` |
| Blog index | `src/data/blog.json` |
| Header, footer, urgent help bar, schema | `src/layouts/Base.astro` |
| Colours and type | `src/styles/global.css` |
| Pages | `src/pages/` (policies are Markdown) |
| Call request form handler | `functions/api/intro-call.js` |
| Devotional signup (double opt-in) | `functions/api/subscribe.js`, `functions/api/confirm.js` |
| Email layout | `functions/_lib/frame.js` |
| Old Hostinger addresses to new ones | `public/_redirects` |
| www redirect | `functions/_middleware.js` |

## Brand rules

- Naa Kwaamah leads. "Baobab Psychological Services" sits under her name as the practice line, always in full, never "Baobab" alone.
- Foundation pages show the tree mark with "Naa Kwaamah" only.
- British spelling. No em or en dashes. Prices always in pounds and cedis.
- The call request form never asks for health details.

## Setup (in order)

The practice owns every account. Claude does not type keys or passwords; the owner pastes them.

1. **Cloudflare Pages:** Workers & Pages > Create > Pages > Connect to Git > this repo. Build command `npm run build`, output `dist`. Project name `naakwaamah`.
2. **Resend:** sending domain `mail.naakwaamah.com` (Ireland region) is added and its DNS records are in Hostinger as of 2026-12-19; wait for it to show Verified. Create one API key with full access. Create a segment called "Devotional".
3. **Pages variables** (Settings > Variables and secrets, Production):
   - `RESEND_API_KEY` (secret)
   - `SIGNING_SECRET` (secret, any long random string)
   - `FROM_EMAIL` e.g. `Naa Kwaamah <hello@mail.naakwaamah.com>`
   - `OWNER_EMAIL` `info@naakwaamah.com`
   - `SEGMENT_DEVOTIONAL` the segment id
   - `SITE_URL` `https://www.naakwaamah.com`
4. **Test on the pages.dev address:** send a call request with a real address; sign up for the devotional and click the confirm link. Check Resend's Emails log if nothing arrives (iCloud often files these in junk).
5. **Domain switch:** set the Pages variable `LAUNCHED` to `true` (this sends naakwaamah.pages.dev to the real domain), then add `www.naakwaamah.com` and `naakwaamah.com` as custom domains in Pages, then move DNS. Her email (info@naakwaamah.com) runs on Hostinger Mail: keep the MX, SPF and hostingermail DKIM records exactly as they are, and keep the Hostinger email plan when the website hosting is cancelled. Do this only after every launch blocker below is closed.
6. **Analytics:** turn on Cloudflare Web Analytics (no cookies), as the privacy policy says.

## Launch blockers

- [ ] HCPC registration number (`src/data/site.ts`)
- [ ] Contact address for the footer, required when trading under a business name
- [ ] Portrait photo
- [ ] Verified Ghana crisis line for the urgent help panel
- [ ] Privacy policy approved by Dr Vanderpuye (updated for Cloudflare and Resend; Google Meet line to confirm; approval date)
- [ ] Copy the Out of the Silence PDF into `public/downloads/` and point the page at it; it still lives on Hostinger's file host
- [ ] Move the 11 blog posts into the site; the blog cards still open the old site
- [ ] Ghana Psychology Council: confirm whether online sessions with clients in Ghana need her registered
- [ ] UK trade mark and Companies House search for "Baobab"

## Open items (not blocking)

- [ ] Reply time for call requests; time zone for the availability hours
- [ ] Follow-up review fee and length
- [ ] Why she chose the baobab, in her words (About page and Home)
- [ ] The Sun Will Rise Again: devotional text, then the daily email worker from the daily-content-site template
- [ ] Speaking and Workshops description, if that offer is live
- [ ] Out of the Silence support group: the old link returns 404; new link or drop it
- [ ] Final logo file to replace the drawn tree mark
- [ ] Check every directory phone number and add a checked date
