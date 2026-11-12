// Builds the passage dependency graph and the story-variable read/write map.
// Output: docs/analysis/{graph.json, variables.json, report.md}
import fs from 'node:fs';
import path from 'node:path';
import { parse, applyNobr, Node } from '../src/engine/parser.ts';
import { tokenizeArgs } from '../src/engine/expr.ts';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const data = JSON.parse(fs.readFileSync(path.join(root, 'public/passages.json'), 'utf8'));
const passages: { name: string; tags: string[]; text: string }[] = data.passages;
const names = new Set(passages.map((p) => p.name));

type EdgeKind = 'link' | 'goto' | 'include' | 'popup' | 'script';
const edges: { from: string; to: string; kind: EdgeKind }[] = [];
const vars = new Map<string, { reads: Set<string>; writes: Set<string> }>();
const macroUse = new Map<string, number>();
const parseIssues: Record<string, string[]> = {};

const v = (n: string) => {
  if (!vars.has(n)) vars.set(n, { reads: new Set(), writes: new Set() });
  return vars.get(n)!;
};
// `$x to 1`, `$x = 1`, `$x += 1`, `$x++` ...
const ASSIGN = /\$([A-Za-z_]\w*)((?:\.[A-Za-z_]\w*|\[[^\]]*\])*)\s*(\bto\b|=(?!=)|\+=|-=|\*=|\/=|%=|\+\+|--)/g;
const stripStrings = (s: string) => s.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');

function scanExpr(src: string, passage: string, mode: 'rw' | 'write') {
  const clean = stripStrings(src);
  const heads = new Map<number, string>(); // index of `$name` -> assignment operator
  for (const m of clean.matchAll(ASSIGN)) heads.set(m.index!, m[3]);
  for (const m of clean.matchAll(/\$([A-Za-z_]\w*)/g)) {
    const op = heads.get(m.index!);
    if (mode === 'write') v(m[1]).writes.add(passage);
    else if (op) {
      v(m[1]).writes.add(passage);
      if (op !== 'to' && op !== '=') v(m[1]).reads.add(passage); // compound assignment also reads
    } else v(m[1]).reads.add(passage);
  }
}

/** Literal (string / bareword / [[link]]) macro arguments; dynamic ($var, `expr`) arguments are skipped. */
const strArgs = (raw: string) =>
  tokenizeArgs(raw).map((t) => (t.kind === 'str' || t.kind === 'bare' ? t.v : t.kind === 'link' ? t.v.replace(/^\[\[|\]\]$/g, '') : ''));
const isDynamic = (t: string) => /^[$_]/.test(t) || /^https?:\/\//i.test(t);

function walk(nodes: Node[], passage: string) {
  for (const n of nodes) {
    switch (n.t) {
      case 'var':
        scanExpr(n.src, passage, 'rw');
        break;
      case 'link':
        if (!isDynamic(n.target)) edges.push({ from: passage, to: n.target, kind: 'link' });
        if (n.setter) scanExpr(n.setter, passage, 'rw');
        break;
      case 'img':
        if (n.link && !isDynamic(n.link)) edges.push({ from: passage, to: n.link, kind: 'link' });
        if (n.setter) scanExpr(n.setter, passage, 'rw');
        break;
      case 'el':
      case 'fmt':
        walk(n.kids, passage);
        break;
      case 'macro': {
        macroUse.set(n.name, (macroUse.get(n.name) ?? 0) + 1);
        const a = n.args;
        if (n.name === 'unset') scanExpr(a, passage, 'write');
        else if (a) scanExpr(a, passage, 'rw');
        if (n.name === 'goto') { const s = strArgs(a)[0]; if (s && !isDynamic(s)) edges.push({ from: passage, to: s, kind: 'goto' }); }
        if (n.name === 'include') { const s = strArgs(a)[0]; if (s && !isDynamic(s)) edges.push({ from: passage, to: s, kind: 'include' }); }
        if (n.name === 'popup') { const s = strArgs(a)[0]; if (s && !isDynamic(s)) edges.push({ from: passage, to: s, kind: 'popup' }); }
        if (n.name === 'link' || n.name === 'button') {
          const s = strArgs(a);
          const m = /\[\[([^\]]+)\]\]/.exec(a);
          if (m) {
            const body = m[1];
            const t = body.includes('|') ? body.split('|')[1] : body.includes('->') ? body.split('->')[1] : body;
            if (!isDynamic(t)) edges.push({ from: passage, to: t, kind: 'link' });
          } else if (s.length > 1 && !isDynamic(s[1])) edges.push({ from: passage, to: s[1], kind: 'link' });
        }
        if (n.raw) {
          for (const m of n.raw.matchAll(/Story\.get\(\s*['"]([^'"]+)['"]\s*\)/g)) edges.push({ from: passage, to: m[1], kind: 'script' });
          scanExpr(n.raw, passage, 'rw');
        }
        walk(n.kids, passage);
        n.clauses.forEach((c) => {
          if (c.args) scanExpr(c.args, passage, 'rw');
          walk(c.kids, passage);
        });
        break;
      }
    }
  }
}

for (const p of passages) {
  const r = parse(p.tags.includes('nobr') ? applyNobr(p.text) : p.text);
  if (r.errors.length) parseIssues[p.name] = r.errors;
  walk(r.nodes, p.name);
}

// ---- derive
const dedupe = new Map<string, (typeof edges)[number]>();
edges.forEach((e) => dedupe.set(`${e.from}|${e.to}|${e.kind}`, e));
const E = [...dedupe.values()];
const broken = E.filter((e) => !names.has(e.to));
const incoming = new Map<string, number>();
E.forEach((e) => incoming.set(e.to, (incoming.get(e.to) ?? 0) + 1));
const special = new Set(['Start', 'StoryInit', 'PassageReady', 'PassageDone', 'PassageHeader', 'PassageFooter', 'StoryCaption', 'StoryMenu']);
const orphans = passages
  .filter((p) => !incoming.has(p.name) && !special.has(p.name) && !p.tags.includes('widget'))
  .map((p) => p.name);

const varList = [...vars.entries()].map(([name, x]) => ({ name, reads: [...x.reads].sort(), writes: [...x.writes].sort() }));
const readNeverWritten = varList.filter((x) => x.reads.length && !x.writes.length).sort((a, b) => b.reads.length - a.reads.length);
const writtenNeverRead = varList.filter((x) => x.writes.length && !x.reads.length);

const out = path.join(root, 'docs/analysis');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(
  path.join(out, 'graph.json'),
  JSON.stringify({ nodes: passages.map((p) => ({ name: p.name, tags: p.tags, size: p.text.length })), edges: E })
);
fs.writeFileSync(path.join(out, 'variables.json'), JSON.stringify(varList));

const outDeg = new Map<string, number>();
E.forEach((e) => outDeg.set(e.from, (outDeg.get(e.from) ?? 0) + 1));
const table = (rows: (string | number)[][]) => rows.map((r) => `| ${r.join(' | ')} |`).join('\n');
const md = `# Story analysis (auto-generated by \`npm run analyze\`)

- Passages: **${passages.length}** (${(passages.reduce((s, p) => s + p.text.length, 0) / 1e6).toFixed(1)} MB of source)
- Distinct story variables: **${vars.size}**
- Graph edges (distinct from, to, kind): **${E.length}**
- Broken references: **${broken.length}**
- Passages never referenced by any link/include/goto: **${orphans.length}**
- Passages with markup issues (unclosed tags): **${Object.keys(parseIssues).length}**

## Macro usage
${table([['macro', 'uses'], ['---', '---'], ...[...macroUse.entries()].sort((a, b) => b[1] - a[1]).map(([k, c]) => [`\`${k}\``, c])])}

## Broken references (target passage does not exist)
${broken.length ? table([['from', 'to', 'kind'], ['---', '---', '---'], ...broken.map((e) => [e.from, `\`${e.to}\``, e.kind])]) : '_none_'}

## Largest passages
${table([['passage', 'KB', 'outgoing refs'], ['---', '---', '---'], ...[...passages].sort((a, b) => b.text.length - a.text.length).slice(0, 25).map((p) => [p.name, Math.round(p.text.length / 1024), outDeg.get(p.name) ?? 0])])}

## Most-referenced passages (hubs)
${table([['passage', 'incoming refs'], ['---', '---'], ...[...incoming.entries()].sort((a, b) => b[1] - a[1]).slice(0, 25).map(([k, c]) => [k, c])])}

## Variables read but never written (typo candidates, or values created by saves/engine)
Count: ${readNeverWritten.length}
${table([['variable', 'read in # passages', 'example'], ['---', '---', '---'], ...readNeverWritten.slice(0, 60).map((x) => [`\`$${x.name}\``, x.reads.length, x.reads[0]])])}

## Variables written but never read
Count: ${writtenNeverRead.length} (full list in variables.json)

## Never-referenced passages (entry points reached only via dynamic goto, or dead content)
${orphans.length ? orphans.map((o) => `\`${o}\``).join(', ') : '_none_'}

## Markup issues
${Object.entries(parseIssues).map(([k, e]) => `- **${k}**: ${e.slice(0, 2).join('; ')}${e.length > 2 ? ` (+${e.length - 2} more)` : ''}`).join('\n')}
`;
fs.writeFileSync(path.join(out, 'report.md'), md);
console.log(
  `graph: ${passages.length} nodes, ${E.length} edges; ${vars.size} variables; ${broken.length} broken refs; ${orphans.length} unreferenced passages`
);
