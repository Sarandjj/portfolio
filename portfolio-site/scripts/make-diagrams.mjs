// Renders the blog diagrams in scripts/diagrams/diagrams.html with headless Chrome, once per theme:
//   public/diagrams/<post-slug>-<light|dark>-<800|1600>.webp
// `node scripts/make-diagrams.mjs` renders all; `node scripts/make-diagrams.mjs <slug> ...` only those.
// Each post shows them with a <figure class="diagram"> block (light and dark images; CSS picks one).
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = resolve(import.meta.dirname, '..');
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const page = join(root, 'scripts/diagrams/diagrams.html');
const out = join(root, 'public/diagrams');
const BG = { light: '#fbfaf6', dark: '#1b1b18' };
const PAD = 40; // CSS px of empty space kept around the drawing
const SCALE = 2;

const all = [...readFileSync(page, 'utf8').matchAll(/<section id="([^"]+)"/g)].map((m) => m[1]);
const wanted = process.argv.slice(2);
const slugs = wanted.length ? all.filter((s) => wanted.includes(s)) : all;
mkdirSync(out, { recursive: true });

for (const slug of slugs) {
  for (const theme of ['light', 'dark']) {
    const url = pathToFileURL(page);
    url.search = new URLSearchParams({ d: slug, theme }).toString();
    const png = join(tmpdir(), `diagram-${slug}-${theme}.png`);
    execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--force-device-scale-factor=${SCALE}`,
      '--window-size=1000,1500', '--virtual-time-budget=3000', `--screenshot=${png}`, url.href], { stdio: 'ignore' });
    // Cut away the unused page below the drawing, then put an even margin back.
    const trimmed = await sharp(png).trim({ background: BG[theme], threshold: 4 }).toBuffer();
    const padded = await sharp(trimmed)
      .extend({ top: PAD * SCALE, bottom: PAD * SCALE, left: PAD * SCALE, right: PAD * SCALE, background: BG[theme] })
      .toBuffer();
    const meta = await sharp(padded).metadata();
    for (const w of [800, 1600]) {
      const file = join(out, `${slug}-${theme}-${w}.webp`);
      await sharp(padded).resize({ width: w }).webp({ quality: 88 }).toFile(file);
    }
    rmSync(png);
    console.log(`${slug} ${theme}: ${meta.width}x${meta.height} (ratio 1600x${Math.round((1600 * meta.height) / meta.width)})`);
  }
}
