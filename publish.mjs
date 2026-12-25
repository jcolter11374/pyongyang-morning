// Copies the playable game into docs/, the only folder GitHub Pages shows.  Run: node publish.mjs
// Run pyongyang-morning/build.mjs first if an act has changed.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
const at = p => new URL(p, import.meta.url);
rmSync(at('docs/'), { recursive: true, force: true });
mkdirSync(at('docs/'));
for (const d of ['css', 'js']) cpSync(at(`pyongyang-morning/${d}/`), at(`docs/${d}/`), { recursive: true });
const html = readFileSync(at('pyongyang-morning/index.html'), 'utf8')
  .replace(/<meta name="claude:search"[^>]*>\n/, '')
  .replace(/<title>.*<\/title>/, '<title>Pyongyang Morning</title>\n<meta name="robots" content="noindex, nofollow">');
writeFileSync(at('docs/index.html'), html);
writeFileSync(at('docs/.nojekyll'), '');
