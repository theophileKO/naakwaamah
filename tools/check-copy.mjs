// Scans the built site for copy rules: no em or en dashes, no spaced hyphens used as dashes,
// and lists every [placeholder] still waiting on the practice. Run after `npm run build`.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } })('dist');

let bad = 0; const holes = new Map();
for (const f of files) {
  const text = readFileSync(f, 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ');
  for (const m of text.matchAll(/.{0,30}(\u2014|\u2013| - ).{0,30}/g)) { console.log(`DASH  ${f}: ${m[0].trim()}`); bad++; }
  for (const m of text.matchAll(/\[[A-Za-z][^\]\n]{2,160}\]/g)) holes.set(m[0], (holes.get(m[0]) || new Set()).add(f.replace(/^dist\/?/, '/').replace(/index\.html$/, '')));
}
console.log(`\n${files.length} pages checked, ${bad} dash problems.`);
console.log(`\nPlaceholders still to fill (${holes.size}):`);
for (const [h, where] of holes) console.log(`  ${h}  on ${[...where].join(', ')}`);
process.exit(bad ? 1 : 0);
