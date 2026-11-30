// Runs Lighthouse CI (lighthouserc.cjs) against dist/, served the way Firebase serves it.
//   node scripts/check-lighthouse.mjs
// Fails if performance, accessibility, best practices or SEO drop below the scores in
// lighthouserc.cjs, or if layout shift goes over 0.1. Reports land in .lighthouseci/reports/.
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { serveDist } from './serve-dist.mjs';

const root = resolve(import.meta.dirname, '..');
const { close } = await serveDist(4401);
const code = await new Promise((ok) => {
  const p = spawn('npx', ['lhci', 'autorun', '--config=lighthouserc.cjs'], { cwd: root, stdio: 'inherit' });
  p.on('close', ok);
});
close();
process.exit(code ?? 1);
