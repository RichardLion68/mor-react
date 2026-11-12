// SugarCube passage markup -> AST. Only the subset used by this game is implemented.
export type Clause = { name: string; args: string; kids: Node[] };
export type Node =
  | { t: 'text'; v: string }
  | { t: 'br' }
  | { t: 'el'; tag: string; attrs: [string, string][]; kids: Node[] }
  | { t: 'fmt'; tag: string; kids: Node[] }
  | { t: 'var'; src: string }
  | { t: 'macro'; name: string; args: string; kids: Node[]; clauses: Clause[]; raw?: string; line?: number }
  | { t: 'link'; text: string; target: string; setter: string }
  | { t: 'img'; src: string; title: string; link: string; setter: string };

/** Block macros and the clause names that split their payload. */
export const BLOCKS: Record<string, string[]> = {
  if: ['elseif', 'else'], for: [], capture: [], nobr: [], timed: ['next'], linkreplace: [], replace: [],
  append: [], prepend: [], fadein: [], hovertip: [], widget: [], script: [], switch: ['case', 'default'],
  createplaylist: ['track'], newmeter: ['animation', 'sizing', 'colors', 'label'], dialog: ['onopen', 'onclose'],
  first: ['then', 'finally'], on: ['which'], one: ['which'], event: ['which'], link: [], button: [],
};
const OPTIONAL_BLOCK = new Set(['link', 'button']); // may be used without a closing tag
const VOID = new Set(['br', 'hr', 'img', 'input', 'meta', 'link', 'source', 'wbr', 'area', 'col', 'embed', 'track']);

/** Exactly what SugarCube does for `nobr`-tagged passages and <<nobr>>: trim edge newlines, newline runs -> one space. */
export function applyNobr(s: string): string {
  return s.replace(/^\n+|\n+$/g, '').replace(/\n+/g, ' ');
}

const TOKEN = /<<|@@|\[\[|\[[<>]?img\[|<\/?[A-Za-z][\w-]*|\/\*|<!--|''|\/\/|\$[A-Za-z_]|(?<![\w$.])_[A-Za-z_]|\n/g;
const VAR_RE =
  /\$[A-Za-z_]\w*(?:\.[A-Za-z_]\w*|\[\d+\]|\["(?:\\.|[^"\\])+"\]|\['(?:\\.|[^'\\])+'\]|\[[$_][A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*\])*/y;
const TEMP_RE =
  /_[A-Za-z_]\w*(?:\.[A-Za-z_]\w*|\[\d+\]|\["(?:\\.|[^"\\])+"\]|\['(?:\\.|[^'\\])+'\]|\[[$_][A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*\])*/y;

type Stop = { kind: 'macro'; names: Set<string> } | { kind: 'fmt'; tok: string } | { kind: 'html'; tag: string };
type Ended = { stop: Stop; name?: string; args?: string; pos: number; end: number } | null;

class Parser {
  constructor(private s: string, private errors: string[]) {}

  private lines: number[] | null = null;
  private lineAt(pos: number): number {
    if (!this.lines) {
      this.lines = [];
      for (let k = this.s.indexOf('\n'); k >= 0; k = this.s.indexOf('\n', k + 1)) this.lines.push(k);
    }
    let lo = 0, hi = this.lines.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (this.lines[mid] < pos) lo = mid + 1; else hi = mid; }
    return lo + 1;
  }

  /** Read `<<name args>>` at pos; returns null if malformed. */
  private macroTag(pos: number): { close: boolean; name: string; args: string; end: number } | null {
    const s = this.s;
    let i = pos + 2;
    const close = s[i] === '/';
    if (close) i++;
    const m = /^(?:[A-Za-z][\w-]*|[=-])/.exec(s.slice(i, i + 40));
    if (!m) return null;
    const name = m[0];
    i += name.length;
    let q = '';
    const start = i;
    while (i < s.length) {
      const c = s[i];
      if (q) {
        if (c === '\\') i++;
        else if (c === q) q = '';
      } else if (c === '"' || c === "'" || c === '`') q = c;
      else if (c === '>' && s[i + 1] === '>') return { close, name, args: s.slice(start, i).trim(), end: i + 2 };
      i++;
    }
    // fallback: unterminated quote; retry ignoring quotes
    const e = s.indexOf('>>', start);
    return e < 0 ? null : { close, name, args: s.slice(start, e).trim(), end: e + 2 };
  }

  /** Index of the `]` that closes the `[` at `open`, honouring nested brackets and quotes; -1 if none. */
  private balanced(open: number): number {
    let depth = 0, q = '';
    for (let k = open; k < this.s.length; k++) {
      const c = this.s[k];
      if (q) { if (c === '\\') k++; else if (c === q) q = ''; continue; }
      if (c === '"' || c === "'") q = c;
      else if (c === '[') depth++;
      else if (c === ']') { depth--; if (depth === 0) return k; }
    }
    return -1;
  }

  private hasClose(name: string, from: number): boolean {
    const re = new RegExp(`<<(/?)${name}\\b`, 'g');
    re.lastIndex = from;
    let depth = 1;
    let m: RegExpExecArray | null;
    while ((m = re.exec(this.s))) {
      depth += m[1] ? -1 : 1;
      if (!depth) return true;
    }
    return false;
  }

  seq(pos: number, stops: Stop[]): { kids: Node[]; ended: Ended; pos: number } {
    const s = this.s;
    const kids: Node[] = [];
    let text = '';
    const flush = () => {
      if (text) { kids.push({ t: 'text', v: text }); text = ''; }
    };
    let i = pos;
    while (i < s.length) {
      TOKEN.lastIndex = i;
      const m = TOKEN.exec(s);
      if (!m) { text += s.slice(i); i = s.length; break; }
      text += s.slice(i, m.index);
      i = m.index;
      const tok = m[0];

      // ---- check stops first
      if (tok === '<<') {
        const mt = this.macroTag(i);
        if (mt) {
          for (let k = stops.length - 1; k >= 0; k--) {
            const st = stops[k];
            if (st.kind === 'macro' && st.names.has((mt.close ? '/' : '') + mt.name)) {
              flush();
              return { kids, ended: { stop: st, name: (mt.close ? '/' : '') + mt.name, args: mt.args, pos: i, end: mt.end }, pos: i };
            }
          }
        }
      } else if (tok === '//' || tok === "''" || tok === '@@') {
        // like SugarCube, only the innermost open construct's terminator ends it
        const st = stops[stops.length - 1];
        if (st && st.kind === 'fmt' && st.tok === tok) { flush(); return { kids, ended: { stop: st, pos: i, end: i + 2 }, pos: i }; }
      } else if (tok.startsWith('</')) {
        const tag = tok.slice(2).toLowerCase();
        const st = stops[stops.length - 1];
        if (st && st.kind === 'html' && st.tag === tag) {
          flush();
          const gt = s.indexOf('>', i);
          return { kids, ended: { stop: st, pos: i, end: gt + 1 }, pos: i };
        }
      }

      // ---- parse the token
      if (tok === '\n') { flush(); kids.push({ t: 'br' }); i++; continue; }
      if (tok === '/*') {
        const e = s.indexOf('*/', i + 2);
        i = e < 0 ? s.length : e + 2;
        continue;
      }
      if (tok === '<!--') {
        const e = s.indexOf('-->', i + 4);
        i = e < 0 ? s.length : e + 3;
        continue;
      }
      if (tok === '@@') {
        const spec = /^@@([^@\n;]*(?:;[^@\n;]*)*?;)?/.exec(s.slice(i, i + 300));
        const hasStop = stops.some((x) => x.kind === 'fmt' && x.tok === '@@');
        void hasStop;
        const styleText = spec?.[1] ?? '';
        const attrs: [string, string][] = [];
        let styles = '';
        for (const part of styleText.split(';').map((x) => x.trim()).filter(Boolean)) {
          if (part.startsWith('#')) attrs.push(['id', part.slice(1)]);
          else if (part.startsWith('.')) attrs.push(['class', part.split('.').filter(Boolean).join(' ')]);
          else if (part.includes(':')) styles += part + ';';
        }
        if (styles) attrs.push(['style', styles]);
        const sub = this.seq(i + (spec ? spec[0].length : 2), [...stops, { kind: 'fmt', tok: '@@' }]);
        flush();
        if (sub.ended && sub.ended.stop.kind === 'fmt' && sub.ended.stop.tok === '@@') {
          kids.push({ t: 'el', tag: 'span', attrs, kids: sub.kids });
          i = sub.ended.end;
          continue;
        }
        kids.push({ t: 'el', tag: 'span', attrs, kids: sub.kids });
        if (sub.ended) return { kids, ended: sub.ended, pos: sub.pos };
        i = s.length;
        break;
      }
      if (tok === "''" || tok === '//') {
        const sub = this.seq(i + 2, [...stops, { kind: 'fmt', tok }]);
        flush();
        if (sub.ended && sub.ended.stop.kind === 'fmt' && sub.ended.stop.tok === tok) {
          kids.push({ t: 'fmt', tag: tok === "''" ? 'strong' : 'em', kids: sub.kids });
          i = sub.ended.end;
          continue;
        }
        // unterminated: SugarCube still opens the element and it runs to the end of this chunk
        kids.push({ t: 'fmt', tag: tok === "''" ? 'strong' : 'em', kids: sub.kids });
        if (sub.ended) return { kids, ended: sub.ended, pos: sub.pos };
        i = s.length;
        break;
      }
      if (tok === '[[') {
        // end of the link body: first `]` at bracket depth 0 (so `[[$a[10]|Target]]` works)
        let be = -1;
        for (let k = i + 2, depth = 0; k < s.length; k++) {
          const c = s[k];
          if (c === '\n') break;
          if (c === '[') depth++;
          else if (c === ']') { if (depth === 0) { be = k; break; } depth--; }
        }
        if (be < 0) { text += '[['; i += 2; continue; }
        let end = be + 2;
        let setter = '';
        const body = s.slice(i + 2, be);
        if (s[be + 1] === '[') {
          // bracket-balanced setter: [[a|b][$x to $y[1]]]
          const k = this.balanced(be + 1);
          if (k < 0 || s[k + 1] !== ']') { text += '[['; i += 2; continue; }
          setter = s.slice(be + 2, k);
          end = k + 2;
        } else if (s[be + 1] !== ']') { text += '[['; i += 2; continue; }
        let t = body, target = body;
        const p = body.indexOf('|');
        const ar = body.indexOf('->');
        const al = body.indexOf('<-');
        if (ar >= 0 && (p < 0 || ar < p)) { t = body.slice(0, ar); target = body.slice(ar + 2); }
        else if (p >= 0) { t = body.slice(0, p); target = body.slice(p + 1); }
        else if (al >= 0) { target = body.slice(0, al); t = body.slice(al + 2); }
        flush();
        kids.push({ t: 'link', text: t, target, setter });
        i = end;
        continue;
      }
      if (/^\[[<>]?img\[$/.test(tok)) {
        // [img[title|src][link][setter]]
        const be = s.indexOf(']', i + tok.length);
        if (be < 0) { text += tok; i += tok.length; continue; }
        let body = s.slice(i + tok.length, be), title = '', link = '', setter = '';
        let pos = be + 1;
        const groups: string[] = [];
        while (s[pos] === '[' && groups.length < 2) {
          const k = this.balanced(pos);
          if (k < 0) break;
          groups.push(s.slice(pos + 1, k));
          pos = k + 1;
        }
        if (s[pos] !== ']') { text += tok; i += tok.length; continue; }
        [link = '', setter = ''] = groups;
        const p = body.indexOf('|');
        if (p >= 0) { title = body.slice(0, p); body = body.slice(p + 1); }
        flush();
        kids.push({ t: 'img', src: body, title, link, setter });
        i = pos + 1;
        continue;
      }
      if (tok === '$' + s[i + 1] || /^\$/.test(tok)) {
        VAR_RE.lastIndex = i;
        const v = VAR_RE.exec(s);
        if (v) { flush(); kids.push({ t: 'var', src: v[0] }); i += v[0].length; continue; }
        text += '$'; i++; continue;
      }
      if (tok[0] === '_') {
        TEMP_RE.lastIndex = i;
        const v = TEMP_RE.exec(s);
        if (v) { flush(); kids.push({ t: 'var', src: v[0] }); i += v[0].length; continue; }
        text += '_'; i++; continue;
      }
      if (tok === '<<') {
        const mt = this.macroTag(i);
        if (!mt || mt.close) { text += '<<'; i += 2; continue; }
        flush();
        i = this.macro(mt, i, kids, stops);
        continue;
      }
      // html tag
      const hm = /^<([A-Za-z][\w-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/.exec(s.slice(i, i + 3000));
      if (!hm) { text += '<'; i++; continue; }
      flush();
      const tag = hm[1].toLowerCase();
      const attrs: [string, string][] = [];
      const are = /([^\s=/"'<>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
      let am: RegExpExecArray | null;
      while ((am = are.exec(hm[2]))) attrs.push([am[1], am[2] ?? am[3] ?? am[4] ?? '']);
      i += hm[0].length;
      if (VOID.has(tag) || hm[0].endsWith('/>')) {
        kids.push({ t: 'el', tag, attrs, kids: [] });
        continue;
      }
      const sub = this.seq(i, [...stops, { kind: 'html', tag }]);
      kids.push({ t: 'el', tag, attrs, kids: sub.kids });
      if (sub.ended && sub.ended.stop.kind === 'html' && sub.ended.stop.tag === tag) {
        i = sub.ended.end;
      } else {
        // unterminated element: closes where an enclosing construct ends (lenient)
        this.errors.push(`unclosed <${tag}> near "${s.slice(Math.max(0, i - 30), i).replace(/\n/g, ' ')}"`);
        i = sub.pos;
        if (sub.ended) return { kids, ended: sub.ended, pos: i };
        break;
      }
    }
    flush();
    return { kids, ended: null, pos: s.length };
  }

  private macro(mt: { name: string; args: string; end: number }, start: number, out: Node[], stops: Stop[]): number {
    const { name, args } = mt;
    const line = this.lineAt(start);
    const clauseNames = BLOCKS[name];
    const isBlock = clauseNames !== undefined && (!OPTIONAL_BLOCK.has(name) || this.hasClose(name, mt.end));
    if (!isBlock) {
      out.push({ t: 'macro', name, args, kids: [], clauses: [], line });
      return mt.end;
    }
    if (name === 'nobr') {
      const re = /<<(\/?)nobr\b/g;
      re.lastIndex = mt.end;
      let depth = 1, m: RegExpExecArray | null, close = -1;
      while ((m = re.exec(this.s))) {
        depth += m[1] ? -1 : 1;
        if (!depth) { close = m.index; break; }
      }
      const rawEnd = close < 0 ? this.s.length : close;
      const sub = new Parser(applyNobr(this.s.slice(mt.end, rawEnd)), this.errors).seq(0, []);
      out.push({ t: 'macro', name, args, kids: sub.kids, clauses: [], line });
      return close < 0 ? this.s.length : close + '<</nobr>>'.length;
    }
    if (name === 'script') {
      const e = this.s.indexOf('<</script>>', mt.end);
      const raw = this.s.slice(mt.end, e < 0 ? this.s.length : e);
      out.push({ t: 'macro', name, args, kids: [], clauses: [], raw, line });
      return e < 0 ? this.s.length : e + 11;
    }
    const names = new Set<string>(['/' + name, ...clauseNames]);
    const myStops: Stop[] = [{ kind: 'macro', names }]; // payloads are independent chunks (as in SugarCube)
    let pos = mt.end;
    const node: Node = { t: 'macro', name, args, kids: [], clauses: [], line };
    let cur: Node[] = node.kids;
    let cl: Clause | null = null;
    for (;;) {
      const r = this.seq(pos, myStops);
      cur.push(...r.kids);
      const e = r.ended;
      if (!e) { this.errors.push(`<<${name}>> at line ${line} is missing <</${name}>>`); break; } // EOF
      if (e.stop.kind === 'macro' && e.stop.names === names) {
        if (e.name === '/' + name) { pos = e.end; break; }
        cl = { name: e.name!, args: e.args!, kids: [] };
        node.clauses.push(cl);
        cur = cl.kids;
        pos = e.end;
        continue;
      }
      break;
    }
    out.push(node);
    return pos;
  }
}

export function parse(text: string): { nodes: Node[]; errors: string[] } {
  const errors: string[] = [];
  const p = new Parser(text, errors);
  const r = p.seq(0, []);
  return { nodes: r.kids, errors };
}
