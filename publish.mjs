// Copies the playable game into docs/, the only folder GitHub Pages shows.  Run: node publish.mjs
// Run pyongyang-morning/build.mjs first if an act has changed.
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
const at = p => new URL(p, import.meta.url);
rmSync(at('docs/'), { recursive: true, force: true });
mkdirSync(at('docs/'));
for (const d of ['css', 'js']) cpSync(at(`pyongyang-morning/${d}/`), at(`docs/${d}/`), { recursive: true });
// Each file's address carries a mark of its content, so a browser never mixes an old file with a new one.
const mark = p => createHash('sha256').update(readFileSync(at(`docs/${p}`))).digest('hex').slice(0, 8);
const html = readFileSync(at('pyongyang-morning/index.html'), 'utf8')
  .replace(/<meta name="claude:search"[^>]*>\n/, '')
  .replace(/<title>.*<\/title>/, '<title>Pyongyang Morning</title>\n<meta name="robots" content="noindex, nofollow">')
  .replace(/(href|src)="((?:css|js)\/[^"?]+)"/g, (_, a, p) => `${a}="${p}?v=${mark(p)}"`);
writeFileSync(at('docs/index.html'), html);
writeFileSync(at('docs/.nojekyll'), '');
