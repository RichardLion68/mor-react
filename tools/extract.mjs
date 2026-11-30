// Extracts passages, stylesheet and user script from the Twine/SugarCube export.
// Usage: node tools/extract.mjs [path/to/operations.html]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const src = process.argv[2] ?? path.resolve(root, '../operations.html');
const html = fs.readFileSync(src, 'utf8');

const decode = (s) =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&amp;/g, '&');

const attr = (a, n) => {
  const m = a.match(new RegExp(`\\b${n}="([^"]*)"`));
  return m ? decode(m[1]) : '';
};

const story = html.match(/<tw-storydata([^>]*)>/)[1];
const passages = [];
for (const m of html.matchAll(/<tw-passagedata([^>]*)>([\s\S]*?)<\/tw-passagedata>/g)) {
  const a = m[1];
  passages.push({
    pid: Number(attr(a, 'pid')),
    name: attr(a, 'name'),
    tags: attr(a, 'tags').split(/\s+/).filter(Boolean),
    text: decode(m[2]),
  });
}
const startPid = attr(story, 'startnode');
const start = passages.find((p) => String(p.pid) === startPid)?.name ?? 'Start';

const block = (id) => {
  const m = html.match(new RegExp(`<(?:style|script)[^>]*id="${id}"[^>]*>([\\s\\S]*?)</(?:style|script)>`));
  return m ? decode(m[1]) : '';
};

const out = path.join(root, 'src/data');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(
  path.join(root, 'public/passages.json'),
  JSON.stringify({ name: attr(story, 'name'), format: attr(story, 'format'), formatVersion: attr(story, 'format-version'), start, passages })
);
// Mods (e.g. HouseWars) put extra <style id="..."> blocks in the page head, outside the story data; keep them with the story CSS.
const injected = [...html.slice(0, html.indexOf('<tw-storydata')).matchAll(/<style id="([^"]*)"[^>]*>([\s\S]*?)<\/style>/g)]
  .filter((m) => !m[1].startsWith('style-'))
  .map((m) => `/* injected by the page: ${m[1]} */\n${m[2]}`);
fs.writeFileSync(path.join(out, 'story.css'), [block('twine-user-stylesheet'), ...injected].join('\n\n'));
fs.writeFileSync(
  path.join(out, 'base.css'),
  ['style-normalize', 'style-core', 'style-core-display', 'style-core-passage', 'style-core-macro', 'style-ui-dialog']
    .map((id) => `/* ${id} (SugarCube) */\n${block(id)}`)
    .join('\n')
);
fs.mkdirSync(path.join(root, 'docs/original'), { recursive: true });
fs.writeFileSync(path.join(root, 'docs/original/user-script.js'), block('twine-user-script'));
console.log(`passages: ${passages.length}, start: ${start}`);
