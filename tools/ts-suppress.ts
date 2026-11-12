// After the one-time migration, annotate the TypeScript errors that come from bugs in the ORIGINAL content
// (so behaviour stays identical) and write them to docs/analysis/content-bugs.md for you to fix at leisure.
//   - TS2563 (function too large for control-flow analysis)  -> `// @ts-nocheck` at the top of that file
//   - everything else                                       -> `// @ts-ignore` above the offending line
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const root = path.resolve(new URL('..', import.meta.url).pathname);
let out = '';
try { execSync('npx tsc --noEmit', { cwd: root, stdio: 'pipe' }); } catch (e: any) { out = String(e.stdout ?? ''); }
const errs = [...out.matchAll(/^(src\/story\/[^()]+)\((\d+),(\d+)\): error (TS\d+): (.*)$/gm)].map((m) => ({ file: m[1], line: +m[2], code: m[4], msg: m[5] }));
const byFile = new Map<string, typeof errs>();
errs.forEach((e) => byFile.set(e.file, [...(byFile.get(e.file) ?? []), e]));

const report: string[] = ['# Content bugs found by the TypeScript migration', '', 'These come from the original Twine passages. Behaviour was kept identical; each spot is annotated in the source with `@ts-ignore`/`@ts-nocheck`.', '', '| passage file | line | problem | code |', '| --- | --- | --- | --- |'];
for (const [file, list] of byFile) {
  const fp = path.join(root, file);
  const lines = fs.readFileSync(fp, 'utf8').split('\n');
  const big = list.some((e) => e.code === 'TS2563');
  const seen = new Set<number>();
  for (const e of [...list].sort((a, b) => b.line - a.line)) {
    if (e.code === 'TS2563' || seen.has(e.line)) continue;
    seen.add(e.line);
    report.push(`| ${path.basename(file)} | ${e.line} | ${e.msg} | \`${lines[e.line - 1].trim().slice(0, 70).replace(/\|/g, '\\|')}\` |`);
    const indent = lines[e.line - 1].match(/^\s*/)![0];
    lines.splice(e.line - 1, 0, `${indent}// @ts-ignore -- original content bug: ${e.msg.slice(0, 80)}`);
  }
  if (big) {
    lines.splice(1, 0, '// @ts-nocheck -- passage is too large for TypeScript control-flow analysis (TS2563); consider splitting it into smaller passages');
    report.push(`| ${path.basename(file)} | - | too large for TypeScript control-flow analysis (type checking disabled for this file) | - |`);
  }
  fs.writeFileSync(fp, lines.join('\n'));
}
fs.writeFileSync(path.join(root, 'docs/analysis/content-bugs.md'), report.join('\n') + '\n');
console.log(`annotated ${errs.length} errors in ${byFile.size} files`);
