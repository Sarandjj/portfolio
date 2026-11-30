// Adds a Content-Security-Policy to every built page (runs after `astro build`; see "build" in
// package.json). The policy is a <meta> tag, not a header, because it lists the SHA-256 hash of each
// inline script on that page, and those differ per page (for example the case studies' slug script).
//
// What it allows: scripts from this site, the hashed inline scripts, Google Analytics and Microsoft
// Clarity (they only load after the visitor allows analytics); styles from this site and inline
// styles (the pages use style="" for colours); the Formspree form; the live demos as frames on the
// pages that have one. Everything else (other script hosts, plugins, <base> tricks, posting forms
// elsewhere) is blocked. frame-ancestors cannot be set in a <meta>, so firebase.json sends it.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const dist = resolve(import.meta.dirname, '../dist');

const ANALYTICS = {
  script: ['https://www.googletagmanager.com', 'https://www.clarity.ms', 'https://scripts.clarity.ms'],
  connect: ['https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://*.googletagmanager.com', 'https://*.clarity.ms', 'https://c.bing.com'],
  img: ['https://*.google-analytics.com', 'https://*.googletagmanager.com', 'https://*.clarity.ms', 'https://c.bing.com'],
};
const FORM = 'https://formspree.io';

/** The inline scripts a browser will run: no src, and a JavaScript type (or none). */
export function inlineScripts(html) {
  const out = [];
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    const attrs = m[1];
    if (/\bsrc=/.test(attrs)) continue;
    const type = attrs.match(/\btype="([^"]*)"/)?.[1];
    if (type && type !== 'module' && type !== 'text/javascript') continue; // JSON-LD and JSON data never run
    out.push(m[2]);
  }
  return out;
}
export const sha = (code) => `'sha256-${createHash('sha256').update(code, 'utf8').digest('base64')}'`;

export function policyFor(html) {
  const hashes = [...new Set(inlineScripts(html).map(sha))];
  const demos = [...new Set([...html.matchAll(/data-demo-url="([^"]+)"/g)].map((m) => new URL(m[1]).origin))];
  return [
    "default-src 'self'",
    `script-src 'self' ${[...hashes, ...ANALYTICS.script].join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: ${ANALYTICS.img.join(' ')}`,
    "font-src 'self'",
    `connect-src 'self' ${FORM} ${ANALYTICS.connect.join(' ')}`,
    `frame-src ${demos.length ? demos.join(' ') : "'none'"}`,
    "object-src 'none'",
    "base-uri 'self'",
    `form-action 'self' ${FORM}`,
    'upgrade-insecure-requests',
  ].join('; ');
}

const META = /<meta http-equiv="Content-Security-Policy" content="[^"]*">\n?/;

if (import.meta.url === `file://${process.argv[1]}`) {
  const files = [];
  (function walk(dir) {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (p.endsWith('.html')) files.push(p);
    }
  })(dist);
  for (const file of files) {
    let html = readFileSync(file, 'utf8').replace(META, '');
    const tag = `<meta http-equiv="Content-Security-Policy" content="${policyFor(html)}">\n`;
    // right after <meta charset>, before any script, since a <meta> policy only covers what follows it
    html = html.replace(/(<meta charset="utf-8"\s*\/?>)/i, `$1${tag}`);
    if (!html.includes(tag)) throw new Error(`No <meta charset> in ${file}; cannot place the policy.`);
    writeFileSync(file, html);
  }
  console.log(`csp: added a Content-Security-Policy to ${files.length} pages`);
}
