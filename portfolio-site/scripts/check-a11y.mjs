// Accessibility check of the built site with axe-core in a real browser (Playwright).
// Every page in light and dark mode, and a few pages in Tamil. Fails on "serious" or "critical"
// WCAG 2.1 A/AA problems (low contrast, missing labels, broken ARIA, and so on).
//   node scripts/check-a11y.mjs
// Locally it uses your installed Chrome; on GitHub, Playwright's Chromium.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, relative, resolve } from 'node:path';
import { chromium } from 'playwright';
import { serveDist } from './serve-dist.mjs';

const dist = resolve(import.meta.dirname, '../dist');
const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) pages.push('/' + relative(dist, p).replace(/\.html$/, '').replace(/^index$/, ''));
  }
})(dist);
pages.sort();
const TAMIL = ['/', '/services', '/flutter-developer-tamil-nadu', '/contact'];

const { url, close } = await serveDist();
const browser = await chromium.launch(process.env.CI ? {} : { channel: 'chrome' });
const problems = [];
let runs = 0;

for (const [theme, lang, list] of [['light', 'en', pages], ['dark', 'en', pages], ['light', 'ta', TAMIL]]) {
  // bypassCSP: the site's own policy (rightly) blocks the injected axe script
  const context = await browser.newContext({ colorScheme: theme, reducedMotion: 'reduce', viewport: { width: 1280, height: 900 }, bypassCSP: true });
  // pick the language before any page script runs (reduced motion already skips the welcome screen);
  // the analytics banner is opened below, so it is checked too (visitors see it after scrolling)
  await context.addInitScript((l) => {
    try {
      localStorage.setItem('lang', l);
    } catch {}
  }, lang);
  const page = await context.newPage();
  for (const path of list) {
    await page.goto(url + path, { waitUntil: 'load' });
    await page.waitForTimeout(400);
    await page.evaluate(() => document.getElementById('consent')?.removeAttribute('hidden'));
    await page.addScriptTag({ content: axeSource });
    const result = await page.evaluate(async () =>
      // eslint-disable-next-line no-undef
      axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }, resultTypes: ['violations'] }),
    );
    runs++;
    for (const v of result.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')) {
      const where = v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ');
      problems.push(`${path || '/'} [${theme}${lang === 'ta' ? ', Tamil' : ''}] ${v.id}: ${v.help} (${v.nodes.length}×: ${where})`);
    }
  }
  await context.close();
}
await browser.close();
close();

if (problems.length) {
  console.error(`✗ ${problems.length} accessibility problem(s) in ${runs} page checks:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`✓ ${runs} page checks (${pages.length} pages light and dark, ${TAMIL.length} in Tamil): no serious accessibility problems.`);
