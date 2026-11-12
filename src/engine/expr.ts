// TwineScript (SugarCube expression dialect) -> JavaScript translation and evaluation.
// `$name` -> S.v.name (story variable), `_name` -> S.t.name (temporary variable).

const WORDS: Record<string, string> = {
  is: '===', isnot: '!==', eq: '==', neq: '!=', gt: '>', gte: '>=', lt: '<', lte: '<=',
  and: '&&', or: '||', not: '!', to: '=',
};
const isWord = (c: string) => /[A-Za-z0-9_$]/.test(c);

export function toJs(src: string): string {
  let out = '';
  let i = 0;
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === '"' || c === "'" || c === '`') {
      let j = i + 1;
      while (j < n && src[j] !== c) j += src[j] === '\\' ? 2 : 1;
      out += src.slice(i, j + 1);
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
    const afterDot = prev === '.' || isWord(prev);
    if ((c === '$' || c === '_') && !afterDot && /[A-Za-z_]/.test(src[i + 1] ?? '')) {
      let j = i + 1;
      while (j < n && /\w/.test(src[j])) j++;
      out += (c === '$' ? 'S.v.' : 'S.t.') + src.slice(i + 1, j);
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
      // `is not`-style two word forms don't exist in SugarCube; only map single words.
      out += Object.hasOwn(WORDS, w) ? ` ${WORDS[w]} ` : w;
      i = j;
      continue;
    }
    out += c;
    i++;
  }
  return out;
}

const cache = new Map<string, Function>();

export function compile(src: string, asStatement: boolean): Function {
  const key = (asStatement ? 's:' : 'e:') + src;
  let fn = cache.get(key);
  if (!fn) {
    const js = toJs(src);
    const body = asStatement ? `with(__env){ ${js}\n}` : `with(__env){ return (${js}\n); }`;
    try {
      fn = new Function('__env', body);
    } catch (e) {
      const err = e as Error;
      fn = () => {
        throw new Error(`bad expression "${src.trim().slice(0, 80)}": ${err.message}`);
      };
    }
    cache.set(key, fn);
  }
  return fn;
}

/** Split text into argument tokens the way SugarCube does (quotes, backticks, [[links]], vars, barewords). */
export function tokenizeArgs(raw: string): { kind: 'str' | 'expr' | 'link' | 'bare'; v: string }[] {
  const toks: { kind: 'str' | 'expr' | 'link' | 'bare'; v: string }[] = [];
  let i = 0;
  const n = raw.length;
  while (i < n) {
    const c = raw[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '"' || c === "'") {
      let j = i + 1;
      let s = '';
      while (j < n && raw[j] !== c) {
        if (raw[j] === '\\' && j + 1 < n) { s += raw[j + 1]; j += 2; } else { s += raw[j++]; }
      }
      toks.push({ kind: 'str', v: s });
      i = j + 1;
      continue;
    }
    if (c === '`') {
      let j = i + 1;
      while (j < n && raw[j] !== '`') j += raw[j] === '\\' ? 2 : 1;
      toks.push({ kind: 'expr', v: raw.slice(i + 1, j) });
      i = j + 1;
      continue;
    }
    if (c === '[' && raw[i + 1] === '[') {
      const j = raw.indexOf(']]', i);
      const end = j < 0 ? n : j + 2;
      toks.push({ kind: 'link', v: raw.slice(i, end) });
      i = end;
      continue;
    }
    // bare token (var path, number, word). Respect bracket depth so $a[$b] stays together.
    let j = i;
    let depth = 0;
    while (j < n) {
      const ch = raw[j];
      if (ch === '[' || ch === '(') depth++;
      else if (ch === ']' || ch === ')') depth--;
      else if (/\s/.test(ch) && depth <= 0) break;
      j++;
    }
    const w = raw.slice(i, j);
    toks.push({ kind: /^[$_][A-Za-z_]/.test(w) ? 'expr' : 'bare', v: w });
    i = j;
  }
  return toks;
}

export function bareValue(w: string): unknown {
  if (/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(w)) return Number(w);
  if (w === 'true') return true;
  if (w === 'false') return false;
  if (w === 'null') return null;
  if (w === 'undefined') return undefined;
  if (w === 'NaN') return NaN;
  return w;
}
