// Checks that everything the site points to outside itself still answers: store listings, the live
// demos, GitHub, Formspree and every other external link in dist/, plus every page of the live site.
// Run after `npm run build`:
//   node scripts/check-external.mjs            all external links and the live pages
//   node scripts/check-external.mjs --no-live  external links only
// The weekly Health workflow runs it, so a broken store link or a demo that went down shows up
// as a failed run (and an email from GitHub) instead of being found by a visitor.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const dist = resolve(import.meta.dirname, '../dist');
const live = !process.argv.includes('--no-live');

// Sites that refuse automated requests whatever the link (LinkedIn answers 999, X needs a login);
// share buttons are built from the page address, so there is nothing to check there either.
const SKIP = [/^https:\/\/(www\.)?linkedin\.com\//, /^https:\/\/(x|twitter)\.com\//, /^https:\/\/sarankumar\.dev\//];

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
})(dist);

const decode = (s) => s.replace(/&amp;/g, '&');
const urls = new Map(); // url -> first page that links it
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(/\s(?:href|data-demo-url)="(https?:\/\/[^"]+)"/g)) {
    const u = decode(m[1]);
    if (!SKIP.some((re) => re.test(u)) && !urls.has(u)) urls.set(u, f.slice(dist.length));
  }
}
// The form endpoint only takes POSTs, so check that its host answers rather than the exact URL.
const form = readFileSync(join(resolve(import.meta.dirname, '..'), 'src/data/site.ts'), 'utf8').match(/https:\/\/formspree\.io[^'"]*/)?.[0];
if (form) urls.set(new URL(form).origin + '/', '(contact form host)');
if (live) {
  const sitemap = readFileSync(join(dist, 'sitemap-0.xml'), 'utf8');
  for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.set(m[1], '(live site)');
}

async function check(url) {
  let last = '';
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, {
        redirect: 'follow',
        signal: AbortSignal.timeout(20_000),
        headers: { 'User-Agent': 'Mozilla/5.0 (link check for sarankumar.dev)', Accept: 'text/html,*/*' },
      });
      if (res.status < 400) return null;
      if (res.status === 429) return null; // rate-limited: the page exists, the store just wants fewer bots
      last = `HTTP ${res.status}`;
      if (res.status === 404 || res.status === 410) break; // gone is gone; no point retrying
    } catch (e) {
      last = e.name === 'TimeoutError' ? 'timed out' : e.message;
    }
    await new Promise((r) => setTimeout(r, 2000 * attempt));
  }
  return last;
}

const list = [...urls];
const failures = [];
for (let i = 0; i < list.length; i += 6) {
  const batch = list.slice(i, i + 6);
  const results = await Promise.all(batch.map(([u]) => check(u)));
  results.forEach((err, j) => err && failures.push(`${batch[j][0]}  (${err}; linked from ${batch[j][1]})`));
}

if (failures.length) {
  console.error(`✗ ${failures.length} of ${list.length} links failed:\n  ${failures.join('\n  ')}`);
  process.exit(1);
}
console.log(`✓ ${list.length} links answered (${live ? 'external links and live pages' : 'external links'}).`);
