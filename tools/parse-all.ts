// Parses every passage with the engine parser and reports structural problems.
import fs from 'node:fs';
import { parse, applyNobr } from '../src/engine/parser.ts';

const d = JSON.parse(fs.readFileSync(new URL('../public/passages.json', import.meta.url), 'utf8'));
let bad = 0;
const macros: Record<string, number> = {};
const t0 = Date.now();
const walk = (nodes: any[]) => {
  for (const n of nodes) {
    if (n.t === 'macro') { macros[n.name] = (macros[n.name] ?? 0) + 1; walk(n.kids); n.clauses.forEach((c: any) => walk(c.kids)); }
    else if (n.kids) walk(n.kids);
  }
};
for (const p of d.passages) {
  const text = p.tags.includes('nobr') ? applyNobr(p.text) : p.text;
  const r = parse(text);
  walk(r.nodes);
  if (r.errors.length) { bad++; console.log(`${p.name}: ${r.errors.slice(0, 3).join(' ; ')}${r.errors.length > 3 ? ` (+${r.errors.length - 3})` : ''}`); }
}
console.log(`parsed ${d.passages.length} passages in ${Date.now() - t0}ms; ${bad} with issues`);
console.log(Object.entries(macros).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}:${v}`).join(' '));
