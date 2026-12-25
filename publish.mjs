// Copies the playable game into docs/, the only folder GitHub Pages shows.  Run: node publish.mjs
// Run pyongyang-morning/build.mjs first if an act has changed.
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
const at = p => new URL(p, import.meta.url);
rmSync(at('docs/'), { recursive: true, force: true });
mkdirSync(at('docs/'));
for (const d of ['css', 'js', 'setpieces']) cpSync(at(`pyongyang-morning/${d}/`), at(`docs/${d}/`), { recursive: true });
// Each file's address carries a mark of its content, so a browser never mixes an old file with a new one.
const mark = p => createHash('sha256').update(readFileSync(at(`docs/${p}`))).digest('hex').slice(0, 8);
// The set pieces are fetched by the game while it runs, so they share one mark, kept on the page itself.
const pieces = createHash('sha256'); for (const f of readdirSync(at('docs/setpieces/'), { recursive: true }).sort()) if (/\.(js|css)$/.test(f)) pieces.update(readFileSync(at(`docs/setpieces/${f}`)));
const html = readFileSync(at('pyongyang-morning/index.html'), 'utf8')
  .replace('<html lang="en">', `<html lang="en" data-v="${pieces.digest('hex').slice(0, 8)}">`)
  .replace(/<meta name="claude:search"[^>]*>\n/, '')
  .replace(/<title>.*<\/title>/, '<title>Pyongyang Morning</title>\n<meta name="robots" content="noindex, nofollow">')
  .replace(/(href|src)="((?:css|js)\/[^"?]+)"/g, (_, a, p) => `${a}="${p}?v=${mark(p)}"`);
writeFileSync(at('docs/index.html'), html);
writeFileSync(at('docs/.nojekyll'), '');
