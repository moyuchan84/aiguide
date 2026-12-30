// source.html 하나에서 1~9단계 사이트를 만든다. 실행: node site/build.mjs
// <<3 은 3단계부터 끝까지, <<3-5 는 3~5단계에만 들어가는 줄이고 >> 에서 끝난다.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const at = (f) => new URL(f, import.meta.url);
const lines = readFileSync(at('source.html'), 'utf8').split('\n');
for (let n = 1; n <= 9; n++) {
  const open = [], out = [];
  for (const l of lines) {
    const m = l.match(/^<<(\d)(?:-(\d))?$/);
    if (m) open.push(n >= +m[1] && n <= +(m[2] ?? 9));
    else if (l === '>>') open.pop();
    else if (open.every(Boolean)) out.push(l);
  }
  mkdirSync(at(`${n}/`), { recursive: true });
  writeFileSync(at(`${n}/index.html`), out.join('\n'));
  const files = [...(n >= 6 ? ['config.js', 'practice.js'] : []), ...(n >= 9 ? ['sw.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'] : [])];
  for (const f of files) cpSync(at(f), at(`${n}/${f}`));
}
