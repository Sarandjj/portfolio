// Small fixes to the built HTML that the Markdown renderer does not do itself. Runs after
// `astro build` and before scripts/csp.mjs (see "build" in package.json).
//
// Checklists: Markdown "- [ ] item" becomes a bare, disabled checkbox with no label, which screen
// readers announce as just "checkbox". Each item is wrapped in a <label> and the box is enabled,
// so it is read with its text and readers can tick items off as they go (nothing is saved).
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const dist = resolve(import.meta.dirname, '../dist');
let changed = 0;
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) {
      const html = readFileSync(p, 'utf8');
      const out = html.replace(
        /<li class="task-list-item"><input type="checkbox"( checked)? disabled>([\s\S]*?)<\/li>/g,
        (_, checked = '', text) => `<li class="task-list-item"><label><input type="checkbox"${checked}><span>${text.trim()}</span></label></li>`,
      );
      if (out !== html) {
        writeFileSync(p, out);
        changed++;
      }
    }
  }
})(dist);
console.log(`postbuild: labelled checklists on ${changed} page(s)`);
