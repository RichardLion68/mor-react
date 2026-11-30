// One-time migration: SugarCube passage markup -> TypeScript modules written against src/story/api.ts.
// Usage: npx tsx tools/compile-story.ts           (writes src/story/passages/*.ts, widgets.ts, index.ts, state.gen.ts)
// After the migration the generated files are the source of truth and are meant to be edited by hand.
import fs from 'node:fs';
import path from 'node:path';
import * as heNs from 'he';
const he: typeof import('he') = (heNs as any).default ?? heNs;
import { parse, applyNobr, Node, Clause } from '../src/engine/parser.ts';
import { tokenizeArgs, bareValue } from '../src/engine/expr.ts';

if (!process.argv.includes('--really-overwrite-all-passages')) {
  console.error('This one-time migration regenerates every passage from the old Twine data and would overwrite all hand edits and the folder layout. Aborting.');
  process.exit(1);
}
const root = path.resolve(new URL('..', import.meta.url).pathname);
const data = JSON.parse(fs.readFileSync(path.join(root, 'public/passages.json'), 'utf8'));
type P = { name: string; tags: string[]; text: string };
const passages: P[] = data.passages;

// ------------------------------------------------------------------ naming
const outDir = path.join(root, 'src/story/passages');
const usedFiles = new Map<string, string>(); // lowercase file base -> passage name
const fileBase = (name: string) => {
  let base = name.replace(/[^A-Za-z0-9_]+/g, '_').replace(/^_+|_+$/g, '') || 'passage';
  if (/^\d/.test(base)) base = 'p_' + base;
  let candidate = base, n = 2;
  while (usedFiles.has(candidate.toLowerCase()) && usedFiles.get(candidate.toLowerCase()) !== name) candidate = `${base}_${n++}`;
  usedFiles.set(candidate.toLowerCase(), name);
  return candidate;
};
const files = new Map<string, string>();
passages.forEach((p) => files.set(p.name, fileBase(p.name)));

// ------------------------------------------------------------------ API identifiers (for import generation)
const API = [
  'el', 'html', 'text', 'br', 'show', 'print', 'printEscaped', 'image', 'goto', 'include', 'link', 'imageLink', 'action', 'button', 'linkReplace',
  'timed', 'fadeIn', 'first', 'replace', 'append', 'prepend', 'capture', 'values', 'entries', 'breakLoop', 'continueLoop', 'loop', 'loopWhile',
  'hovertip', 'dialog', 'popup', 'closeDialog', 'audio', 'cacheAudio', 'masterAudio', 'createPlaylist', 'playlist', 'video', 'newMeter', 'showMeter',
  'updateMeter', 'textbox', 'numberbox', 'radiobutton', 'onEvent', 'offEvent', 'triggerEvent', 'legacy', 'broken', 'g', 's', 't', 'setup', 'random', 'either', 'randomFloat',
  'passage', 'previous', 'turns', 'tags', 'visited', 'hasVisited', 'clone', 'Dialog', 'Story', 'StateApi', 'Save', 'UI', 'Engine', '$',
] as const;
const EXPR_API = new Set(['s', 't', 'setup', 'random', 'either', 'randomFloat', 'passage', 'previous', 'turns', 'tags', 'visited', 'hasVisited', 'clone', 'Dialog', 'Story', 'StateApi', 'Save', 'UI', 'Engine', '$']);

const issues: string[] = [];
const stateVars = new Set<string>();
const widgetNames = new Set<string>();

// ------------------------------------------------------------------ expressions
const WORDS: Record<string, string> = { is: '===', isnot: '!==', eq: '==', neq: '!=', gt: '>', gte: '>=', lt: '<', lte: '<=', and: '&&', or: '||', not: '!', to: '=' };
const isWordCh = (c: string) => /[A-Za-z0-9_$]/.test(c);

/** TwineScript expression -> TypeScript expression text. `$x` -> `s.x`, `_x` -> `t.x`. */
function ex(src: string, inWidget = false): string {
  let out = '';
  let i = 0;
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === '"' || c === "'" || c === '`') {
      let j = i + 1;
      while (j < n && src[j] !== c) j += src[j] === '\\' ? 2 : 1;
      out += src.slice(i, j + 1).replace(/\n/g, '\\n');
      i = j + 1;
      continue;
    }
    if (c === '/' && src[i + 1] === '*') {
      const e = src.indexOf('*/', i + 2);
      i = e < 0 ? n : e + 2;
      out += ' ';
      continue;
    }
    const prev = i > 0 ? src[i - 1] : '';
    const afterDot = prev === '.' || isWordCh(prev);
    if ((c === '$' || c === '_') && !afterDot && /[A-Za-z_]/.test(src[i + 1] ?? '')) {
      let j = i + 1;
      while (j < n && /\w/.test(src[j])) j++;
      const name = src.slice(i + 1, j);
      if (name === 'args' && inWidget) out += 'args';
      else if (c === '$') { stateVars.add(name); out += 's.' + name; }
      else out += 't.' + name;
      i = j;
      continue;
    }
    if (/[0-9]/.test(c) && !isWordCh(prev) && prev !== '.') {
      // numeric literal; SugarCube evaluated in sloppy mode where 010 is octal. Emit the equivalent decimal literal.
      let j = i;
      while (j < n && /[\w.]/.test(src[j])) j++;
      const num = src.slice(i, j);
      if (/^0\d+$/.test(num)) out += String(/^[0-7]+$/.test(num) ? parseInt(num, 8) : parseInt(num, 10));
      else out += num;
      i = j;
      continue;
    }
    if (/[A-Za-z]/.test(c) && !afterDot) {
      let j = i;
      while (j < n && /\w/.test(src[j])) j++;
      let w = src.slice(i, j);
      if (w === 'is') {
        const m = /^\s+not\b/.exec(src.slice(j));
        if (m) { w = 'isnot'; j += m[0].length; }
      }
      if ((w === 'def' || w === 'ndef') && !afterDot) {
        const m = /^\s*([$_][A-Za-z_]\w*(?:\.\w+|\[[^\]]*\])*)/.exec(src.slice(j));
        if (m) {
          const operand = ex(m[1], inWidget);
          out += w === 'def' ? `(typeof ${operand} !== "undefined" && ${operand} !== null)` : `(typeof ${operand} === "undefined" || ${operand} === null)`;
          i = j + m[0].length;
          continue;
        }
      }
      if (w === 'State') w = 'StateApi';
      out += Object.hasOwn(WORDS, w) ? ` ${WORDS[w]} ` : w;
      i = j;
      continue;
    }
    out += c;
    i++;
  }
  return out.replace(/\s+/g, ' ').trim();
}

const q = (s: string) => JSON.stringify(s);
const JS_KNOWN = new Set(['Math', 'Date', 'Number', 'String', 'Array', 'Object', 'JSON', 'window', 'document', 'console', 'undefined', 'null', 'true', 'false', 'NaN', 'Infinity', 'GameDays', 'GameMonths', 'this', 'typeof', 'new', 'delete', 'void', ...EXPR_API]);
/** Sloppy-mode scripts created globals by assigning to bare names (`armorsoak = 3`). Keep that behaviour via `g.armorsoak`. */
const globalize = (part: string): string =>
  part.replace(/^(\s*)([A-Za-z]\w*)(\s*(?:\bto\b|=(?!=)|\+=|-=|\*=|\/=|\+\+|--))/, (m, sp, id, rest) => (JS_KNOWN.has(id) || widgetNames.has(id) ? m : `${sp}g.${id}${rest}`));

class Emitter {
  imports = new Set<string>();
  widgetImports = new Set<string>();
  where = '';
  constructor(public inWidget = false) {}
  need(...n: string[]) { n.forEach((x) => this.imports.add(x)); }
  /** expression + import tracking */
  e(src: string): string {
    const code = ex(src, this.inWidget);
    try {
      new Function('s', 't', 'args', `return (${code}\n);`);
    } catch (err) {
      issues.push(`${this.where}: expression does not parse (${(err as Error).message}): ${src.trim().slice(0, 90)}`);
      this.need('broken');
      return `broken(${q(src.trim().slice(0, 200))})`;
    }
    const bare = code.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`/g, '""');
    for (const name of EXPR_API) {
      if (new RegExp(`(?<![\\w.$])${name.replace('$', '\\$')}(?![\\w$])`).test(bare)) this.need(name);
    }
    if (/(^|[^\w.$])g\./.test(bare)) this.need('g');
    {
    }
    return code;
  }
}

// ------------------------------------------------------------------ static HTML
const VOID = new Set(['br', 'hr', 'img', 'input', 'meta', 'link', 'source', 'wbr', 'area', 'col', 'embed', 'track']);
const QUIRKY = new Set(['table', 'thead', 'tbody', 'tfoot', 'tr', 'td', 'th', 'caption', 'colgroup', 'col', 'select', 'option', 'optgroup', 'form', 'frameset', 'html', 'head', 'body', 'title', 'textarea', 'noscript', 'script', 'style']);
const P_CLOSERS = new Set(['address', 'article', 'aside', 'blockquote', 'center', 'details', 'dialog', 'dir', 'div', 'dl', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hgroup', 'hr', 'main', 'menu', 'nav', 'ol', 'p', 'pre', 'section', 'table', 'ul', 'li', 'dd', 'dt']);
const escText = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\u00a0/g, '&nbsp;');
const escAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const dynamicRe = /(^|[^\w])[$_][A-Za-z_]|^\s*["'`]/;

const memo = new WeakMap<object, string | null>();
function sHtml(n: Node): string | null {
  if (typeof n === 'object' && memo.has(n)) return memo.get(n)!;
  const r = sHtml0(n);
  memo.set(n, r);
  return r;
}
function sHtml0(n: Node): string | null {
  switch (n.t) {
    case 'text': return escText(he.decode(n.v));
    case 'br': return '<br>';
    case 'fmt': {
      const k = n.kids.map(sHtml);
      return k.every((x) => x !== null) ? `<${n.tag}>${k.join('')}</${n.tag}>` : null;
    }
    case 'el': {
      if (n.attrs.some(([k]) => k.startsWith('@'))) return null;
      if (QUIRKY.has(n.tag)) return null;
      if (n.tag === 'p' && n.kids.some((c) => c.t === 'el' && P_CLOSERS.has(c.tag))) return null;
      const k = n.kids.map(sHtml);
      if (!k.every((x) => x !== null)) return null;
      const attrs = n.attrs.map(([a, v]) => (v === '' ? ` ${a}` : ` ${a}="${escAttr(v)}"`)).join('');
      return VOID.has(n.tag) && !n.kids.length ? `<${n.tag}${attrs}>` : `<${n.tag}${attrs}>${k.join('')}</${n.tag}>`;
    }
    case 'img':
      if (n.link || n.setter || dynamicRe.test(n.src)) return null;
      return `<img src="${escAttr(n.src.replace(/^C:\/Telsior\//i, ''))}"${n.title ? ` title="${escAttr(n.title)}"` : ''}>`;
    default: return null;
  }
}

/** Break a long string into concatenated JSON pieces at tag boundaries. */
function longString(s: string, ind: string): string {
  if (s.length <= 100) return q(s);
  const parts: string[] = [];
  let cur = '';
  for (const piece of s.split(/(?<=>)/)) {
    if (cur.length + piece.length > 100 && cur) { parts.push(cur); cur = ''; }
    cur += piece;
  }
  if (cur) parts.push(cur);
  return parts.map(q).join(`\n${ind}  + `);
}

// ------------------------------------------------------------------ statements
const containsJump = (nodes: Node[]): boolean =>
  nodes.some((n) => {
    if (n.t === 'macro') {
      if (n.name === 'break' || n.name === 'continue') return true;
      if (n.name === 'for') return false;
      return containsJump(n.kids) || n.clauses.some((c) => containsJump(c.kids));
    }
    if (n.t === 'el' || n.t === 'fmt') return containsJump(n.kids);
    return false;
  });

const splitTop = (s: string, sep = ','): string[] => {
  const parts: string[] = [];
  let depth = 0, qt = '', cur = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (qt) { cur += c; if (c === '\\') cur += s[++i] ?? ''; else if (c === qt) qt = ''; continue; }
    if (c === '"' || c === "'" || c === '`') qt = c;
    else if ('([{'.includes(c)) depth++;
    else if (')]}'.includes(c)) depth--;
    else if (c === sep && depth === 0) { parts.push(cur); cur = ''; continue; }
    cur += c;
  }
  if (cur.trim()) parts.push(cur);
  return parts.map((p) => p.trim()).filter(Boolean);
};

/** `$a to 1, $b to 2; $c to 3` -> separate statements (block comments removed first). */
const statementsOf = (raw: string): string[] =>
  splitTop(raw.replace(/\/\*[\s\S]*?\*\//g, ' '), ';').flatMap((p) => splitTop(p, ','));

// ---- whitespace pruning: drop whitespace-only text nodes that sit next to block elements / container edges
const INLINE_TAGS = new Set(['a', 'b', 'i', 'u', 's', 'em', 'strong', 'span', 'small', 'big', 'font', 'sub', 'sup', 'label', 'code', 'abbr', 'img', 'input', 'button', 'select', 'textarea', 'strike', 'tt']);
const SILENT = new Set(['set', 'run', 'unset', 'audio', 'cacheaudio', 'masteraudio', 'playlist', 'createplaylist', 'track', 'goto', 'widget', 'dialogclose', 'off', 'trigger', 'newmeter', 'updatemeter', 'event', 'on', 'one', 'script', 'break', 'continue']);
const wsOnly = (n: Node) => n.t === 'text' && !n.v.trim();
/** Can this node put anything on the page? (conditionals that only assign variables are silent) */
const outputs = (n: Node): boolean => {
  if (n.t === 'text') return !!n.v.trim();
  if (n.t === 'macro') {
    if (SILENT.has(n.name)) return false;
    if (n.name === 'if' || n.name === 'nobr' || n.name === 'capture') return n.kids.some(outputs) || n.clauses.some((c) => c.kids.some(outputs));
    return true;
  }
  return true;
};
const cls = (n: Node): 'block' | 'silent' | 'inline' =>
  n.t === 'br' ? 'block' : n.t === 'el' ? (INLINE_TAGS.has(n.tag) ? 'inline' : 'block') : n.t === 'macro' && !outputs(n) ? 'silent' : 'inline';
function pruneWs(nodes: Node[], parentBlock: boolean): Node[] {
  const look = (i: number, dir: 1 | -1): 'edge' | 'block' | 'inline' => {
    for (let j = i + dir; j >= 0 && j < nodes.length; j += dir) {
      if (wsOnly(nodes[j])) continue;
      const c = cls(nodes[j]);
      if (c === 'silent') continue;
      return c;
    }
    return 'edge';
  };
  return nodes.filter((n, i) => {
    if (!wsOnly(n)) return true;
    const p = look(i, -1), nx = look(i, 1);
    return !(p === 'block' || nx === 'block' || ((p === 'edge' || nx === 'edge') && parentBlock));
  });
}

class Gen {
  constructor(public em: Emitter, public passage: string) { em.where = passage; }
  lines: string[] = [];
  private line(ind: string, s: string) { this.lines.push(ind + s); }

  /** Statements assigning variables (`$a to 1, $b to 2`). */
  stmts(raw: string, ind: string, kind: 'set' | 'unset' = 'set') {
    for (const part of statementsOf(raw)) {
      if (kind === 'unset') this.line(ind, `delete ${this.em.e(/^[A-Za-z]\w*$/.test(part) && !JS_KNOWN.has(part) ? 'g.' + part : part)};`);
      else this.line(ind, `${this.em.e(globalize(part))};`);
    }
  }
  setterFn(raw: string, ind: string): string {
    const pieces = statementsOf(raw).map((p) => this.em.e(p) + ';');
    return pieces.length === 1 ? `() => { ${pieces[0]} }` : `() => {\n${pieces.map((p) => `${ind}    ${p}`).join('\n')}\n${ind}  }`;
  }
  /** A `() => { ... }` callback body for a list of nodes. */
  fn(nodes: Node[], ind: string, parentBlock = false): string {
    const g = new Gen(this.em, this.passage);
    g.nodes(nodes, ind + '  ', parentBlock);
    return g.lines.length ? `() => {\n${g.lines.join('\n')}\n${ind}}` : '() => {}';
  }
  /** A label: plain string if it has no markup, otherwise a render callback. */
  label(textSrc: string, ind: string, exprAllowed = false): string {
    if (exprAllowed && dynamicRe.test(textSrc)) {
      try {
        new Function(`return (${ex(textSrc).replace(/\b[st]\.\w+/g, 'x')})`);
        this.em.need('show');
        return `() => show(${this.em.e(textSrc)}, ${q(textSrc)})`;
      } catch { /* not an expression: treat as markup */ }
    }
    const nodes = parse(textSrc).nodes;
    if (nodes.length === 0) return q('');
    if (nodes.length === 1 && nodes[0].t === 'text') return q(he.decode(nodes[0].v));
    return this.fn(nodes, ind);
  }
  argList(raw: string): string[] {
    return tokenizeArgs(raw).map((t) => {
      if (t.kind === 'str') return q(t.v);
      if (t.kind === 'expr') return this.em.e(t.v);
      if (t.kind === 'link') return q(t.v.replace(/^\[\[|\]\]$/g, '').split(/\||->/).pop()!);
      const v = bareValue(t.v);
      return typeof v === 'string' ? q(v) : String(v);
    });
  }
  /** name argument that may be a literal, bareword, [[link]] target or expression */
  nameArg(raw: string): string {
    const t = tokenizeArgs(raw)[0];
    if (!t) return q('');
    if (t.kind === 'expr') return this.em.e(t.v);
    if (t.kind === 'link') return q(t.v.replace(/^\[\[|\]\]$/g, '').split(/\||->/).pop()!);
    return q(t.v);
  }

  nodes(all: Node[], ind: string, parentBlock = false) {
    const nodes = pruneWs(all, parentBlock);
    let run: Node[] = [];
    const flush = () => {
      if (!run.length) return;
      if (run.every((n) => n.t === 'text')) {
        const s = run.map((n) => he.decode((n as { v: string }).v)).join('');
        if (s) { this.em.need('text'); this.line(ind, `text(${longString(s, ind)});`); }
      } else {
        const h = run.map((n) => sHtml(n)).join('');
        if (h) { this.em.need('html'); this.line(ind, `html(${longString(h, ind)});`); }
      }
      run = [];
    };
    for (const n of nodes) {
      if (sHtml(n) !== null) run.push(n);
      else { flush(); this.dynamic(n, ind); }
    }
    flush();
  }

  dynamic(n: Node, ind: string) {
    const em = this.em;
    switch (n.t) {
      case 'var':
        em.need('show');
        this.line(ind, `show(${em.e(n.src)}, ${q(n.src)});`);
        return;
      case 'link': {
        em.need('link');
        const dest = /^[$_][A-Za-z_]/.test(n.target) ? em.e(n.target) : q(n.target);
        const set = n.setter ? `, ${this.setterFn(n.setter, ind)}` : '';
        this.line(ind, `link(${this.label(n.text, ind, true)}, ${dest}${set});`);
        return;
      }
      case 'img': {
        const src = dynamicRe.test(n.src) ? em.e(n.src) : q(n.src.replace(/^C:\/Telsior\//i, ''));
        if (n.link) {
          em.need('imageLink');
          const dest = /^[$_][A-Za-z_]/.test(n.link) ? em.e(n.link) : q(n.link);
          const set = n.setter ? this.setterFn(n.setter, ind) : n.title ? 'undefined' : '';
          this.line(ind, `imageLink(${src}, ${dest}${set ? ', ' + set : ''}${n.title ? ', ' + q(n.title) : ''});`);
        } else {
          em.need('image');
          this.line(ind, `image(${src}${n.title ? ', ' + q(n.title) : ''});`);
        }
        return;
      }
      case 'fmt':
      case 'el': {
        em.need('el');
        const attrs = (n.t === 'el' ? n.attrs : []).map(([k, v]) => {
          const key = /^[A-Za-z_$][\w$]*$/.test(k.replace(/^@/, '')) ? k.replace(/^@/, '') : q(k.replace(/^@/, ''));
          return `${key}: ${k.startsWith('@') ? `String(${em.e(v)})` : q(v)}`;
        });
        const a = attrs.length ? `{ ${attrs.join(', ')} }` : '{}';
        const body = n.kids.length ? `, ${this.fn(n.kids, ind, n.t === 'el' && !INLINE_TAGS.has(n.tag))}` : '';
        this.line(ind, `el(${q(n.tag)}, ${a}${body});`);
        return;
      }
      case 'macro':
        this.macro(n, ind);
        return;
    }
  }

  macro(m: Extract<Node, { t: 'macro' }>, ind: string) {
    const em = this.em;
    const a = m.args;
    const L = (s: string) => this.line(ind, s);
    switch (m.name) {
      case 'if': {
        L(`if (${em.e(a)}) {`);
        this.nodes(m.kids, ind + '  ');
        for (const c of m.clauses) {
          if (c.name === 'elseif') L(`} else if (${em.e(c.args)}) {`);
          else L('} else {');
          this.nodes(c.kids, ind + '  ');
        }
        L('}');
        return;
      }
      case 'set': case 'run': this.stmts(a, ind); return;
      case 'unset': this.stmts(a, ind, 'unset'); return;
      case 'print': case '=': em.need('print'); L(`print(${em.e(a)});`); return;
      case '-': em.need('printEscaped'); L(`printEscaped(${em.e(a)});`); return;
      case 'nobr': this.nodes(m.kids, ind); return;
      case 'break': em.need('breakLoop'); L('breakLoop();'); return;
      case 'continue': em.need('continueLoop'); L('continueLoop();'); return;
      case 'goto': em.need('goto'); L(`goto(${this.nameArg(a)});`); return;
      case 'include': em.need('include'); L(`include(${this.nameArg(a)});`); return;
      case 'capture': {
        em.need('capture');
        const names = splitTop(a).map((x) => x.trim()).filter((x) => x.startsWith('_')).map((x) => q(x.slice(1)));
        L(`capture([${names.join(', ')}], ${this.fn(m.kids, ind)});`);
        return;
      }
      case 'switch': {
        L(`switch (${em.e(a)}) {`);
        for (const c of m.clauses) {
          if (c.name === 'case') {
            this.argList(c.args).forEach((v) => L(`  case ${v}:`));
            L('  {');
            this.nodes(c.kids, ind + '    ');
            L('    break;');
            L('  }');
          } else {
            L('  default: {');
            this.nodes(c.kids, ind + '    ');
            L('  }');
          }
        }
        L('}');
        return;
      }
      case 'for': this.forLoop(m, ind); return;
      case 'link': case 'button': {
        const toks = tokenizeArgs(a);
        let label = '""', to: string | undefined, noImg = false;
        const first = toks[0];
        if (first) {
          if (first.kind === 'link') {
            const body = first.v.replace(/^\[\[|\]\]$/g, '');
            const bar = body.indexOf('|'), ar = body.indexOf('->');
            const txt = ar >= 0 && (bar < 0 || ar < bar) ? body.slice(0, ar) : bar >= 0 ? body.slice(0, bar) : body;
            const dst = ar >= 0 && (bar < 0 || ar < bar) ? body.slice(ar + 2) : bar >= 0 ? body.slice(bar + 1) : body;
            label = this.label(txt, ind);
            to = /^[$_][A-Za-z_]/.test(dst) ? em.e(dst) : q(dst);
          } else if (first.kind === 'expr') {
            em.need('show');
            label = `() => show(${em.e(first.v)})`;
          } else {
            label = this.label(first.v, ind);
            if (first.kind === 'str' && /\[[<>]?img\[/.test(first.v)) noImg = true;
          }
        }
        if (toks[1] && !to) to = toks[1].kind === 'expr' ? em.e(toks[1].v) : q(toks[1].v);
        const body = m.kids.length ? this.fn(m.kids, ind) : '() => {}';
        if (m.name === 'button') { em.need('button'); L(`button(${label}, ${body}${to ? ', ' + to : ''});`); }
        else { em.need('action'); L(`action(${label}, ${body}${to ? ', ' + to : noImg ? ', undefined' : ''}${noImg ? ', { noImageClass: true }' : ''});`); }
        return;
      }
      case 'linkreplace': {
        em.need('linkReplace');
        const toks = tokenizeArgs(a);
        const t8n = toks.slice(1).some((x) => x.v === 't8n' || x.v === 'transition');
        L(`linkReplace(${this.label(toks[0]?.v ?? '', ind)}, ${this.fn(m.kids, ind)}${t8n ? ', true' : ''});`);
        return;
      }
      case 'replace': case 'append': case 'prepend':
        em.need(m.name);
        L(`${m.name}(${this.nameArg(a)}, ${this.fn(m.kids, ind)});`);
        return;
      case 'timed': {
        em.need('timed');
        const d = this.argList(a)[0] ?? '"0s"';
        const nexts = m.clauses.filter((c) => c.name === 'next').map((c) => `[${c.args ? this.argList(c.args)[0] : 'undefined'}, ${this.fn(c.kids, ind)}]`);
        L(`timed(${d}, ${this.fn(m.kids, ind)}${nexts.length ? ', ' + nexts.join(', ') : ''});`);
        return;
      }
      case 'fadein': {
        em.need('fadeIn');
        const args = this.argList(a);
        L(`fadeIn(${args[0] ?? '"1s"'}, ${this.fn(m.kids, ind)}${args[1] ? ', ' + args[1] : ''});`);
        return;
      }
      case 'first': {
        em.need('first');
        const bodies = [m.kids, ...m.clauses.filter((c) => c.name === 'then').map((c) => c.kids)];
        const fin = m.clauses.find((c) => c.name === 'finally');
        L(`first([${bodies.map((b) => this.fn(b, ind)).join(', ')}]${fin ? ', ' + this.fn(fin.kids, ind) : ''});`);
        return;
      }
      case 'hovertip': {
        const toks = tokenizeArgs(a);
        if (!toks.length) { this.nodes(m.kids, ind); return; }
        em.need('hovertip');
        const mw = toks[1] ? `, ${toks[1].kind === 'expr' ? em.e(toks[1].v) : JSON.stringify(bareValue(toks[1].v))}` : '';
        const tip = toks[0].kind === 'expr' ? (em.need('show'), `() => show(${em.e(toks[0].v)})`) : this.label(toks[0].v, ind);
        L(`hovertip(${tip}, ${this.fn(m.kids, ind)}${mw});`);
        return;
      }
      case 'dialog': {
        em.need('dialog');
        const args = this.argList(a);
        const on = m.clauses.find((c) => c.name === 'onopen');
        const off = m.clauses.find((c) => c.name === 'onclose');
        const h = [on ? `onOpen: ${this.fn(on.kids, ind)}` : '', off ? `onClose: ${this.fn(off.kids, ind)}` : ''].filter(Boolean);
        L(`dialog(${args[0] ?? '""'}, [${args.slice(1).join(', ')}], ${this.fn(m.kids, ind)}${h.length ? `, { ${h.join(', ')} }` : ''});`);
        return;
      }
      case 'popup': em.need('popup'); L(`popup(${this.argList(a).join(', ')});`); return;
      case 'dialogclose': em.need('closeDialog'); L('closeDialog();'); return;
      case 'audio': case 'cacheaudio': case 'masteraudio': case 'playlist': {
        const fn = { audio: 'audio', cacheaudio: 'cacheAudio', masteraudio: 'masterAudio', playlist: 'playlist' }[m.name]!;
        em.need(fn);
        L(`${fn}(${this.argList(a).join(', ')});`);
        return;
      }
      case 'createplaylist': {
        em.need('createPlaylist');
        const ids = m.clauses.filter((c) => c.name === 'track').map((c) => this.argList(c.args)[0]);
        L(`createPlaylist(${[this.argList(a)[0], ...ids].join(', ')});`);
        return;
      }
      case 'track': return;
      case 'video': em.need('video'); L(`video(${this.argList(a).join(', ')});`); return;
      case 'textbox': em.need('textbox'); L(`textbox(${this.argList(a).join(', ')});`); return;
      case 'numberbox': em.need('numberbox'); L(`numberbox(${this.argList(a).join(', ')});`); return;
      case 'radiobutton': {
        em.need('radiobutton');
        const toks = this.argList(a);
        const checked = toks.includes('"checked"');
        L(`radiobutton(${toks.filter((x) => x !== '"checked"').join(', ')}${checked ? ', true' : ''});`);
        return;
      }
      case 'newmeter': {
        em.need('newMeter');
        const clauses = m.clauses.map((c) => `${c.name}: [${this.argList(c.args).join(', ')}]`).join(', ');
        const args = this.argList(a);
        L(`newMeter(${args[0]}, { ${clauses} }${args[1] ? ', ' + args[1] : ''});`);
        return;
      }
      case 'showmeter': em.need('showMeter'); L(`showMeter(${this.argList(a).join(', ')});`); return;
      case 'updatemeter': em.need('updateMeter'); L(`updateMeter(${this.argList(a).join(', ')});`); return;
      case 'event': case 'on': case 'one': {
        em.need('onEvent');
        const args = this.argList(a);
        const once = m.name === 'one' || args.includes('"once"');
        const which = m.clauses.filter((c) => c.name === 'which').map((c) => `[[${this.argList(c.args).join(', ')}], ${this.fn(c.kids, ind)}]`);
        const opts = [once ? 'once: true' : '', which.length ? `which: [${which.join(', ')}]` : ''].filter(Boolean).join(', ');
        L(`onEvent(${args[0]}, ${this.fn(m.kids, ind)}${opts ? `, { ${opts} }` : ''});`);
        return;
      }
      case 'off': em.need('offEvent'); L(`offEvent(${this.argList(a)[0]});`); return;
      case 'trigger': em.need('triggerEvent'); L(`triggerEvent(${this.argList(a)[0]});`); return;
      case 'script': this.script(m.raw ?? '', ind); return;
      case 'widget': return; // handled by the widgets file
      default:
        if (widgetNames.has(m.name)) {
          em.widgetImports.add(m.name);
          L(`${m.name}(${this.argList(a).join(', ')});`);
          return;
        }
        issues.push(`${this.passage}: unsupported macro <<${m.name}>> (line ${m.line})`);
        L(`// TODO: unsupported macro <<${m.name} ${a.replace(/\n/g, ' ')}>>`);
    }
  }

  script(raw: string, ind: string) {
    const body = raw.trim();
    const pop = /^Dialog\.setup\(''\);\s*Dialog\.wiki\(Story\.get\('([^']+)'\)\.processText\(\)\);\s*Dialog\.open\(\);?$/.exec(body);
    if (pop) { this.em.need('popup'); this.line(ind, `popup(${q(pop[1])});`); return; }
    if (body === 'UI.saves()') { this.em.need('UI'); this.line(ind, 'UI.saves();'); return; }
    if (body === 'UI.restart()') { this.em.need('UI'); this.line(ind, 'UI.restart();'); return; }
    // anything else: keep the original JavaScript, wrapped so SugarCube-style globals resolve
    let js = body.replace(/\bState\./g, 'StateApi.').replace(/\n\s*/g, '\n' + ind + '  ');
    for (const g of ['Dialog', 'Story', 'StateApi', 'Save', 'UI', 'Engine', '$']) if (new RegExp(`(?<![\\w.$])${g.replace('$', '\\$')}(?![\\w$])`).test(js)) this.em.need(g);
    this.em.need('legacy');
    this.line(ind, '// Legacy SugarCube script kept as-is (modernise when convenient):');
    this.line(ind, `legacy(() => {\n${ind}  ${js}\n${ind}});`);
  }

  forLoop(m: Extract<Node, { t: 'macro' }>, ind: string) {
    const em = this.em;
    const L = (s: string) => this.line(ind, s);
    const jump = containsJump(m.kids);
    const range = /^(?:(_\w+)\s*,\s*)?(_\w+)\s+range\s+([\s\S]+)$/.exec(m.args.trim());
    if (range) {
      const coll = em.e(range[3]);
      const v = em.e(range[2]);
      if (!jump) {
        if (range[1]) { em.need('entries'); L(`for ([${em.e(range[1])}, ${v}] of entries(${coll})) {`); }
        else { em.need('values'); L(`for (${v} of values(${coll})) {`); }
        this.nodes(m.kids, ind + '  ');
        L('}');
      } else {
        em.need('loop');
        if (range[1]) { em.need('entries'); L(`loop(entries(${coll}), ([k, v]) => {`); L(`  ${em.e(range[1])} = k;`); }
        else { em.need('values'); L(`loop(values(${coll}), (v) => {`); }
        L(`  ${v} = ${range[1] ? 'v' : 'v'};`);
        this.nodes(m.kids, ind + '  ');
        L('});');
      }
      return;
    }
    const parts = m.args.split(';');
    if (parts.length === 3) {
      const init = parts[0].trim() ? em.e(parts[0]) : '';
      const cond = parts[1].trim() ? em.e(parts[1]) : 'true';
      const step = parts[2].trim() ? em.e(parts[2]) : '';
      if (!jump) {
        L(`for (${init}; ${cond}; ${step}) {`);
        this.nodes(m.kids, ind + '  ');
        L('}');
      } else {
        em.need('loopWhile');
        if (init) L(`${init};`);
        L(`loopWhile(() => ${cond}, () => { ${step}; }, () => {`);
        this.nodes(m.kids, ind + '  ');
        L('});');
      }
      return;
    }
    if (jump) {
      em.need('loopWhile');
      L(`loopWhile(() => ${em.e(m.args)}, () => {}, () => {`);
      this.nodes(m.kids, ind + '  ');
      L('});');
    } else {
      L(`while (${em.e(m.args)}) {`);
      this.nodes(m.kids, ind + '  ');
      L('}');
    }
  }
}

// ------------------------------------------------------------------ driver
/** Same text preparation the runtime did: `nobr` tag handling, then SugarCube line continuations (`\` at a line end/start). */
const prep = (p: P): string => {
  const t = p.tags.includes('nobr') ? applyNobr(p.text) : p.text;
  return t.includes('\\') ? t.replace(/\\[ \t]*\r?\n[ \t]*/g, '').replace(/\r?\n[ \t]*\\/g, '') : t;
};
const header = (p: P) => `// Migrated from Twine passage "${p.name}"${p.tags.length ? ` (tags: ${p.tags.join(' ')})` : ''}.\n`;
const API_SET = new Set<string>(API);

const widgetPassages = passages.filter((p) => p.tags.includes('widget'));
// first pass: find widget names so calls compile as function calls
for (const p of widgetPassages) {
  const nodes = parse(prep(p)).nodes;
  const walk = (ns: Node[]) => ns.forEach((n) => {
    if (n.t === 'macro') {
      if (n.name === 'widget') { const nm = tokenizeArgs(n.args)[0]?.v; if (nm) widgetNames.add(nm); }
      walk(n.kids); n.clauses.forEach((c) => walk(c.kids));
    } else if (n.t === 'el' || n.t === 'fmt') walk(n.kids);
  });
  walk(nodes);
}
for (const w of widgetNames) if (API_SET.has(w) || /^(delete|new|class|function|var|let|const|default|switch|case|if|else|for|while|do|return|break|continue|typeof|void|in|of|this|super|import|export)$/.test(w)) issues.push(`widget name "${w}" collides with an API/reserved name`);

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const registryLines: string[] = [];
let count = 0;
for (const p of passages) {
  if (p.tags.includes('widget')) continue;
  const parsed = parse(prep(p));
  const em = new Emitter(false);
  const g = new Gen(em, p.name);
  g.nodes(parsed.nodes, '  ', true);
  const importsApi = [...em.imports].sort();
  const lines = [header(p).trimEnd()];
  const imp: string[] = [];
  if (importsApi.length) imp.push(`import { ${importsApi.join(', ')} } from '../api';`);
  if (em.widgetImports.size) imp.push(`import { ${[...em.widgetImports].sort().join(', ')} } from '../widgets';`);
  if (imp.length) lines.push(...imp);
  lines.push('', `export const meta = { name: ${q(p.name)}, tags: ${JSON.stringify(p.tags)} };`, '');
  lines.push(`export default function ${'p_' + files.get(p.name)!.replace(/[^\w]/g, '_')}() {`, ...(g.lines.length ? g.lines : ['  // (empty passage)']), '}', '');
  fs.writeFileSync(path.join(outDir, files.get(p.name) + '.ts'), lines.join('\n'));
  registryLines.push(files.get(p.name)!);
  count++;
}

// widgets + init code from widget passages
{
  const em = new Emitter(true);
  const fnLines: string[] = [];
  const initEm = new Emitter(false);
  const initLines: string[] = [];
  for (const p of widgetPassages) {
    const nodes = parse(prep(p)).nodes;
    const top: Node[] = [];
    const collect = (ns: Node[]) => ns.forEach((n) => {
      if (n.t === 'macro' && n.name === 'widget') {
        const nm = tokenizeArgs(n.args)[0]?.v;
        const wem = new Emitter(true);
        const g = new Gen(wem, `widget ${nm}`);
        g.nodes(n.kids, '  ');
        wem.imports.forEach((i) => em.imports.add(i));
        fnLines.push(`export function ${nm}(...args: any[]) {`, ...(g.lines.length ? g.lines : ['  // (empty)']), '}', '');
      } else if (n.t === 'macro' && n.name === 'nobr') collect(n.kids);
      else top.push(n);
    });
    collect(nodes);
    const g = new Gen(initEm, `init ${p.name}`);
    g.nodes(top.filter((n) => !(n.t === 'text' && !n.v.trim())), '  ');
    initLines.push(`  // from passage "${p.name}"`, ...g.lines);
  }
  const all = new Set([...em.imports, ...initEm.imports]);
  const out = [
    '// Date/time widgets migrated from the Twine "widget" passages. Call them like functions: addmins(30), time12hr(), date().',
    all.size ? `import { ${[...all].sort().join(', ')} } from './api';` : '',
    '',
    ...fnLines,
    '/** Runs once at startup (top-level code that lived in the widget passages). */',
    'export function init() {',
    ...initLines,
    '}',
    '',
  ];
  fs.writeFileSync(path.join(root, 'src/story/widgets.ts'), out.join('\n'));
}

// (src/story/index.ts is hand-maintained: it auto-registers every file in ./passages)

fs.writeFileSync(path.join(root, 'docs/analysis/compile-issues.txt'), issues.join('\n') + '\n');
fs.writeFileSync(path.join(root, 'docs/analysis/state-vars.json'), JSON.stringify([...stateVars].sort()));
console.log(`compiled ${count} passages + ${widgetNames.size} widgets; ${stateVars.size} state vars; ${issues.length} issues`);
if (issues.length) console.log(issues.slice(0, 20).join('\n'));
