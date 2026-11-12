// AST -> DOM renderer. Output goes into real DOM nodes (as SugarCube does) so that
// the original CSS and mixed HTML keep working; React hosts the container.
import { Node, parse, applyNobr } from './parser';
import { compile, tokenizeArgs, bareValue } from './expr';
import { S, passages, runtime, reportError, GotoSignal, BreakSignal, ContinueSignal, random, either } from './runtime';

export interface Ctx { shadow: Record<string, any> | null }
export const newCtx = (): Ctx => ({ shadow: null });

// ---------- evaluation environment (names visible to passage expressions) ----------
export const setup: Record<string, any> = {};
export const env: Record<string, any> = {
  S, setup, random, either, Math,
  randomFloat: (a: number, b?: number) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a)),
  passage: () => runtime.current,
  previous: () => runtime.previous,
  turns: () => runtime.turns,
  time: () => 0,
  tags: (n?: string) => passages.get(n ?? runtime.current)?.tags.slice() ?? [],
  visited: (...n: string[]) => (n.length ? Math.min(...n.map((x) => runtime.visits.get(x) ?? 0)) : runtime.visits.get(runtime.current) ?? 0),
  hasVisited: (...n: string[]) => n.every((x) => (runtime.visits.get(x) ?? 0) > 0),
  clone: (o: any) => (o === undefined ? o : structuredClone(o)),
};

export const evalExpr = (src: string): any => compile(src, false)(env);
export const execStmt = (src: string): any => compile(src, true)(env);

/** Run fn with a captured set of temporary variables restored (for <<capture>>). */
export function withShadow<T>(ctx: Ctx, fn: () => T): T {
  if (!ctx.shadow) return fn();
  const saved: Record<string, any> = {};
  for (const k of Object.keys(ctx.shadow)) { saved[k] = S.t[k]; S.t[k] = ctx.shadow[k]; }
  try { return fn(); } finally { for (const k of Object.keys(saved)) S.t[k] = saved[k]; }
}

// ---------- macro registry ----------
export type MacroNode = Extract<Node, { t: 'macro' }>;
export type MacroFn = (m: MacroNode, out: ParentNode, ctx: Ctx) => void;
export const macros = new Map<string, MacroFn>();
export const defineMacro = (names: string | string[], fn: MacroFn) =>
  (Array.isArray(names) ? names : [names]).forEach((n) => macros.set(n, fn));

// ---------- parse cache ----------
const parseCache = new Map<string, Node[]>();
export function parseText(text: string, label = '', cache = true): Node[] {
  let n = cache ? parseCache.get(text) : undefined;
  if (!n) {
    // SugarCube line continuation: a backslash at the end/start of a line removes the line break
    const r = parse(text.includes('\\') ? text.replace(/\\[ \t]*\r?\n[ \t]*/g, '').replace(/\r?\n[ \t]*\\/g, '') : text);
    n = r.nodes;
    if (r.errors.length && label) runtime.errors.push(...r.errors.slice(0, 5).map((e) => `[parse ${label}] ${e}`));
    if (cache) parseCache.set(text, n);
  }
  return n;
}
export function passageText(name: string): string {
  const p = passages.get(name);
  if (!p) throw new Error(`passage "${name}" does not exist`);
  return p.tags.includes('nobr') ? applyNobr(p.text) : p.text;
}
export function parsePassage(name: string): Node[] {
  return parseText(passageText(name), name);
}

/** Parse and render a string of markup into `out`. */
export function wikify(text: string, out: ParentNode, ctx: Ctx = newCtx()) {
  renderNodes(parseText(text), out, ctx);
}

// ---------- args ----------
export type Args = any[] & { full: string; raw: string };
export function evalArgs(raw: string): Args {
  const out = [] as any as Args;
  for (const t of tokenizeArgs(raw)) {
    if (t.kind === 'str') out.push(t.v);
    else if (t.kind === 'expr') out.push(evalExpr(t.v));
    else if (t.kind === 'link') out.push(parseLinkMarkup(t.v));
    else out.push(bareValue(t.v));
  }
  out.full = raw;
  out.raw = raw;
  return out;
}
export function parseLinkMarkup(m: string): { isLink: true; text: string; link: string } {
  const body = m.replace(/^\[\[|\]\]$/g, '').replace(/\]\[.*$/s, '');
  const p = body.indexOf('|');
  const ar = body.indexOf('->');
  if (ar >= 0 && (p < 0 || ar < p)) return { isLink: true, text: body.slice(0, ar), link: body.slice(ar + 2) };
  if (p >= 0) return { isLink: true, text: body.slice(0, p), link: body.slice(p + 1) };
  const al = body.indexOf('<-');
  if (al >= 0) return { isLink: true, text: body.slice(al + 2), link: body.slice(0, al) };
  return { isLink: true, text: body, link: body };
}
export const splitTop = (s: string, sep = ','): string[] => {
  const parts: string[] = [];
  let depth = 0, q = '', cur = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { cur += c; if (c === '\\') cur += s[++i] ?? ''; else if (c === q) q = ''; continue; }
    if (c === '"' || c === "'" || c === '`') q = c;
    else if ('([{'.includes(c)) depth++;
    else if (')]}'.includes(c)) depth--;
    else if (c === sep && depth === 0) { parts.push(cur); cur = ''; continue; }
    cur += c;
  }
  if (cur.trim()) parts.push(cur);
  return parts.map((p) => p.trim());
};

// ---------- text helpers ----------
let decoder: HTMLTextAreaElement | null = null;
export function decodeEntities(s: string): string {
  if (!s.includes('&')) return s;
  decoder ??= document.createElement('textarea');
  decoder.innerHTML = s;
  return decoder.value;
}
/** SugarCube's stringFrom(): null stays null (caller decides), undefined shows as [undefined]. */
export function stringFrom(v: any): string | null {
  if (v === null) return null;
  if (v === undefined) return '[undefined]';
  return toText(v);
}
/** Output a value the way SugarCube does: the string is wikified (markup in variables is rendered). */
export function printValue(out: ParentNode, v: any, ctx: Ctx, literalIfNull = '', escape = false) {
  const str = stringFrom(v);
  if (str === null) { if (literalIfNull) out.appendChild(document.createTextNode(literalIfNull)); return; }
  if (escape || !/[<\[\]'\/$@\n_&\\]/.test(str)) { out.appendChild(document.createTextNode(str)); return; }
  renderNodes(parseText(str, '', false), out, ctx);
}
export function toText(v: any): string {
  if (v == null) return '';
  if (typeof v === 'number' && Number.isNaN(v)) return '[number NaN]';
  if (Array.isArray(v)) return v.map(toText).join(', ');
  if (typeof v === 'object') return v instanceof Date ? v.toLocaleString() : String(v);
  return String(v);
}
export const slugify = (s: string) => s.toLowerCase().replace(/[^\w]+/g, '-').replace(/^-+|-+$/g, '');

// ---------- navigation hook (set by engine.ts to avoid a cycle) ----------
export const nav: { play: (name: string, opts?: { restoring?: boolean }) => void } = { play: () => {} };

/** Run fn catching navigation signals (for deferred callbacks such as link clicks and timers). */
export function runDeferred(fn: () => void, label = '') {
  try { fn(); } catch (e) {
    if (e instanceof GotoSignal) nav.play(e.target);
    else if (e instanceof BreakSignal || e instanceof ContinueSignal) { /* ignore */ }
    else reportError(String((e as Error)?.message ?? e), label);
  }
}

// ---------- link / image creation ----------
/** Make an element behave like a SugarCube link: role, focusable, click and Enter/Space activation. */
export function ariaClick(el: HTMLElement, fn: (ev: Event) => void, role = 'link') {
  el.setAttribute('role', role);
  el.tabIndex = 0;
  el.addEventListener('click', fn);
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } });
}
/** Mark links whose only content is an image (SugarCube adds `link-image`). */
export function markImageLink(a: HTMLElement, label?: string) {
  if (label !== undefined ? /^\s*\[[<>]?img\[/.test(label) : a.firstElementChild instanceof HTMLImageElement && a.children.length === 1 && !a.textContent?.trim()) a.classList.add('link-image');
}
export const isExternal = (u: string) => /^(?:[a-z][a-z0-9+.-]*:\/\/|mailto:|\/\/)/i.test(u);
export function externalAnchor(url: string) {
  const a = document.createElement('a');
  a.className = 'link-external';
  a.href = url;
  a.tabIndex = 0;
  a.target = '_blank';
  return a;
}
export function makeLink(
  out: ParentNode, label: string | Node[], target: string, setter: string, ctx: Ctx, cls = 'link-internal'
) {
  let dest = target;
  if (/^[$_][A-Za-z_]/.test(target)) { try { dest = String(evalExpr(target)); } catch { /* keep literal */ } }
  if (isExternal(dest)) {
    const ext = externalAnchor(dest);
    if (typeof label === 'string') renderNodes(parseText(label), ext, ctx); else renderNodes(label, ext, ctx);
    markImageLink(ext);
    out.appendChild(ext);
    return ext;
  }
  if (typeof label === 'string' && /(^|[^\w])[$_][A-Za-z_]|^\s*["'`]/.test(label)) {
    try {
      const v = withShadow(ctx, () => evalExpr(label as string));
      if (v != null) label = toText(v); // undefined/null: SugarCube keeps the literal text
    } catch { /* keep literal */ }
  }
  const a = document.createElement('a');
  a.className = cls + (passages.has(dest) ? '' : ' link-broken');
  a.setAttribute('data-passage', dest);
  if (typeof label === 'string') renderNodes(parseText(label), a, ctx);
  else renderNodes(label, a, ctx);
  ariaClick(a, (ev) => {
    ev.preventDefault();
    runDeferred(() => {
      withShadow(ctx, () => { if (setter) execStmt(setter); });
      nav.play(dest);
    }, `link ${dest}`);
  });
  if (typeof label === 'string') markImageLink(a, label); else markImageLink(a);
  out.appendChild(a);
  return a;
}

function makeImage(n: Extract<Node, { t: 'img' }>, out: ParentNode, ctx: Ctx) {
  let src = n.src;
  if (/(^|[^\w])[$_][A-Za-z_]/.test(src)) { try { src = String(evalExpr(src)); } catch { /* literal */ } }
  const img = document.createElement('img');
  img.src = src.replace(/^C:\/Telsior\//i, '');
  if (n.title) img.title = n.title;
  if (n.link) {
    let dest = n.link;
    if (/^[$_][A-Za-z_]/.test(dest)) { try { dest = String(evalExpr(dest)); } catch { /* literal */ } }
    if (isExternal(dest)) {
      const ext = externalAnchor(dest);
      ext.classList.add('link-image');
      ext.appendChild(img);
      out.appendChild(ext);
      return;
    }
    const a = document.createElement('a');
    a.className = 'link-internal link-image';
    a.appendChild(img);
    a.setAttribute('data-passage', dest);
    ariaClick(a, (ev) => {
      ev.preventDefault();
      runDeferred(() => { withShadow(ctx, () => n.setter && execStmt(n.setter)); nav.play(dest); }, 'image link');
    });
    out.appendChild(a);
  } else out.appendChild(img);
}

// ---------- main renderer ----------
export function renderNodes(nodes: Node[], out: ParentNode, ctx: Ctx): void {
  for (const n of nodes) {
    switch (n.t) {
      case 'text':
        out.appendChild(document.createTextNode(decodeEntities(n.v)));
        break;
      case 'br':
        out.appendChild(document.createElement('br'));
        break;
      case 'fmt': {
        const el = document.createElement(n.tag);
        renderNodes(n.kids, el, ctx);
        out.appendChild(el);
        break;
      }
      case 'el': {
        const el = document.createElement(n.tag);
        for (const [k, v] of n.attrs) {
          try {
            if (k.startsWith('@')) el.setAttribute(k.slice(1), String(withShadow(ctx, () => evalExpr(v)))); // @attr="expression"
            else el.setAttribute(k, v);
          } catch (e) { if (k.startsWith('@')) reportError(`${k}="${v}": ${(e as Error).message}`, runtime.current); }
        }
        renderNodes(n.kids, el, ctx);
        out.appendChild(el);
        break;
      }
      case 'var':
        try {
          const val = withShadow(ctx, () => evalExpr(n.src));
          printValue(out, val == null ? null : val, ctx, n.src); // undefined/null naked variable prints its own markup
        } catch (e) { reportError(`${n.src}: ${(e as Error).message}`, runtime.current); }
        break;
      case 'link':
        makeLink(out, n.text, n.target, n.setter, ctx);
        break;
      case 'img':
        makeImage(n, out, ctx);
        break;
      case 'macro': {
        const fn = macros.get(n.name);
        if (!fn) {
          const s = document.createElement('span');
          s.className = 'error-view';
          s.textContent = `⚠ unknown macro <<${n.name}>>`;
          out.appendChild(s);
          reportError(`unknown macro <<${n.name}>> (line ${n.line})`, runtime.current);
          break;
        }
        try {
          fn(n, out, ctx);
        } catch (e) {
          if (e instanceof GotoSignal || e instanceof BreakSignal || e instanceof ContinueSignal) throw e;
          const s = document.createElement('span');
          s.className = 'error-view';
          s.title = String((e as Error).message ?? e);
          s.textContent = `⚠ <<${n.name}>>`;
          out.appendChild(s);
          reportError(`<<${n.name}${n.args ? ' ' + n.args.slice(0, 60) : ''}>> line ${n.line}: ${(e as Error).message}`, runtime.current);
        }
        break;
      }
    }
  }
}
