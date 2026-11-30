// A tiny static server for dist/ that answers like Firebase Hosting does (clean URLs: /about serves
// about.html, unknown paths get 404.html). Used by the accessibility and Lighthouse checks.
//   import { serveDist } from './serve-dist.mjs'; const { url, close } = await serveDist();
//   node scripts/serve-dist.mjs        serve on http://localhost:4400 until stopped
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';

const dist = resolve(import.meta.dirname, '../dist');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.pdf': 'application/pdf',
  '.webmanifest': 'application/manifest+json',
};

async function file(path) {
  for (const p of [path, `${path}.html`, join(path, 'index.html')]) {
    try {
      if ((await stat(p)).isFile()) return p;
    } catch {}
  }
  return null;
}

export function serveDist(port = 0) {
  const server = createServer(async (req, res) => {
    const path = join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!path.startsWith(dist)) return res.writeHead(403).end();
    const found = await file(path);
    const body = await readFile(found ?? join(dist, '404.html'));
    res.writeHead(found ? 200 : 404, { 'Content-Type': TYPES[extname(found ?? '.html')] ?? 'application/octet-stream' });
    res.end(body);
  });
  return new Promise((ok) =>
    server.listen(port, '127.0.0.1', () => ok({ url: `http://localhost:${server.address().port}`, close: () => server.close() })),
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { url } = await serveDist(4400);
  console.log(`dist/ at ${url}`);
}
