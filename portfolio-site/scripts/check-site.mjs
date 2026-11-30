// Checks the built site in dist/ before it goes live. Run after `astro build`:
//   node scripts/check-site.mjs
// Fails (exit 1) on: broken internal links or images, a missing or too-long title or description,
// a missing canonical link, not exactly one h1, an image without alt text or size, JSON-LD that
// does not parse, a missing Content-Security-Policy or an inline script it would block, a sitemap
// URL with no page, or a page's HTML or CSS growing past its budget.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, resolve, dirname } from 'node:path';
import { inlineScripts, sha } from './csp.mjs';

const dist = resolve(import.meta.dirname, '../dist');
if (!existsSync(dist)) {
  console.error('No dist/. Run npm run build first.');
  process.exit(1);
}

const BUDGET = { html: 250_000, css: 110_000 }; // bytes before compression; css is per page (all its stylesheets)
const TITLE_MAX = 60;
const DESC_MAX = 160;

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else files.push(p);
  }
})(dist);

const errors = [];
const fail = (file, msg) => errors.push(`${relative(dist, file)}: ${msg}`);
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

/** Does a site path like /about, /blog/x?topic=y or /og/a.png exist in dist? */
function exists(path) {
  const clean = decodeURI(path.split(/[?#]/)[0]);
  if (clean === '' || clean === '/') return true;
  const p = join(dist, clean);
  return [p, `${p}.html`, join(p, 'index.html')].some((f) => existsSync(f) && statSync(f).isFile());
}

const pages = files.filter((f) => f.endsWith('.html'));
let maxCss = 0;
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const is404 = file.endsWith('404.html');
  const pageDir = '/' + relative(dist, dirname(file));

  // size budgets
  if (html.length > BUDGET.html) fail(file, `HTML is ${html.length} bytes, budget ${BUDGET.html}`);
  const pageCss = [...html.matchAll(/<link rel="stylesheet" href="([^"]+\.css)"/g)]
    .map((m) => join(dist, m[1]))
    .filter((f) => existsSync(f))
    .reduce((n, f) => n + statSync(f).size, 0);
  if (pageCss > BUDGET.css) fail(file, `loads ${pageCss} bytes of CSS, budget ${BUDGET.css}`);
  maxCss = Math.max(maxCss, pageCss);

  // head
  const titles = [...html.matchAll(/<title>([^<]*)<\/title>/g)].map((m) => decode(m[1]));
  if (titles.length !== 1) fail(file, `${titles.length} <title> tags`);
  else if (titles[0].length > TITLE_MAX) fail(file, `title is ${titles[0].length} characters (max ${TITLE_MAX}): "${titles[0]}"`);
  const desc = html.match(/<meta name="description" content="([^"]*)"/);
  if (!desc) fail(file, 'no meta description');
  else if (decode(desc[1]).length > DESC_MAX) fail(file, `description is ${decode(desc[1]).length} characters (max ${DESC_MAX})`);
  if (!is404 && !/<link rel="canonical" href="https:\/\/sarankumar\.dev[^"]*"/.test(html)) fail(file, 'no canonical link');

  // Content-Security-Policy (scripts/csp.mjs): present, first in <head>, and allowing every inline script
  const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)">/);
  if (!csp) fail(file, 'no Content-Security-Policy (run npm run build, which adds it)');
  else {
    if (html.indexOf(csp[0]) > html.indexOf('<script')) fail(file, 'the Content-Security-Policy comes after a script');
    for (const code of inlineScripts(html)) if (!csp[1].includes(sha(code))) fail(file, `inline script not allowed by the policy: ${code.trim().slice(0, 60)}`);
  }

  // body (the h1 count ignores data-ta, which only holds the Tamil text)
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) fail(file, `${h1} <h1> elements`);
  for (const img of html.match(/<img\b[^>]*>/g) ?? []) {
    if (!/\balt="/.test(img)) fail(file, `image without alt: ${img.slice(0, 90)}`);
    if (!/\bwidth="/.test(img) || !/\bheight="/.test(img)) fail(file, `image without width/height: ${img.slice(0, 90)}`);
  }
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      fail(file, 'JSON-LD does not parse');
    }
  }

  // internal links and assets
  const refs = new Set();
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) refs.add(decode(m[1]));
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/g)) for (const part of decode(m[1]).split(',')) refs.add(part.trim().split(/\s+/)[0]);
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:|javascript:|#|\/\/)/.test(ref) || ref.includes('${')) continue;
    const path = ref.startsWith('/') ? ref : `${pageDir}/${ref}`.replace(/\/\.\//g, '/');
    if (!exists(path)) fail(file, `broken link or file: ${ref}`);
  }
}


// every sitemap URL is a real page
const sitemap = existsSync(join(dist, 'sitemap-0.xml')) ? readFileSync(join(dist, 'sitemap-0.xml'), 'utf8') : '';
const locs = [...sitemap.matchAll(/<loc>https:\/\/sarankumar\.dev([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
if (locs.length === 0) errors.push('sitemap-0.xml is missing or empty');
for (const loc of locs) if (!exists(loc)) errors.push(`sitemap lists ${loc}, but there is no such page`);

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`✓ ${pages.length} pages, ${locs.length} sitemap URLs, at most ${Math.round(maxCss / 1000)} KB of CSS per page: all checks passed.`);
