// Core runtime state shared by the whole engine: variables, passages, event bus, helpers.
export interface Passage { name: string; tags: string[]; text: string; pid?: number }

/** S.v = story variables ($x), S.t = temporary variables (_x). */
export const S: { v: Record<string, any>; t: Record<string, any> } = { v: {}, t: {} };
/** Replace all story variables in place (S.v keeps its identity so compiled passages can hold a reference). */
export function resetVars(next: Record<string, any> = {}) {
  for (const k of Object.keys(S.v)) delete S.v[k];
  Object.assign(S.v, next);
}
export function resetTemps() {
  for (const k of Object.keys(S.t)) delete S.t[k];
}
export const passages = new Map<string, Passage>();
export const runtime = {
  current: '',
  previous: '',
  turns: 0,
  visits: new Map<string, number>(),
  token: 0, // bumped every navigation; deferred work from an old passage compares against it
  errors: [] as string[],
  config: { start: 'Start', name: '' },
};

export class GotoSignal { constructor(public target: string) {} }
export class BreakSignal {}
export class ContinueSignal {}

export function reportError(msg: string, where?: string) {
  const line = where ? `[${where}] ${msg}` : msg;
  runtime.errors.push(line);
  if (runtime.errors.length > 500) runtime.errors.shift();
  console.warn(line);
  bus.trigger('error', { message: line });
}

// ---- tiny event bus (replaces jQuery document events such as :passagestart)
type Handler = (ev: any) => void;
class Bus {
  private h = new Map<string, { fn: Handler; once: boolean }[]>();
  on(name: string, fn: Handler, once = false) {
    const k = name.replace(/^:/, '').split('.')[0];
    if (!this.h.has(k)) this.h.set(k, []);
    this.h.get(k)!.push({ fn, once });
  }
  one(name: string, fn: Handler) { this.on(name, fn, true); }
  off(name: string) { this.h.delete(name.replace(/^:/, '').split('.')[0]); }
  trigger(name: string, ev: any = {}) {
    const k = name.replace(/^:/, '');
    const list = this.h.get(k);
    if (!list) return;
    for (const e of [...list]) {
      if (e.once) this.h.set(k, this.h.get(k)!.filter((x) => x !== e));
      try { e.fn({ type: k, ...ev }); } catch (err) { reportError(String(err), 'event:' + k); }
    }
  }
}
export const bus = new Bus();

export const fromCssTime = (s: unknown): number => {
  const m = /^([+-]?(?:\d*\.)?\d+)\s*(m?s)?$/i.exec(String(s).trim());
  if (!m) return 0;
  return m[2]?.toLowerCase() === 'ms' ? Number(m[1]) : Number(m[1]) * 1000;
};

export const random = (a: number, b?: number): number => {
  if (b === undefined) { b = a; a = 0; }
  if (a > b) [a, b] = [b, a];
  return Math.floor(Math.random() * (Math.floor(b) - Math.ceil(a) + 1)) + Math.ceil(a);
};
export const either = (...args: any[]) => {
  const list = args.flat();
  return list[Math.floor(Math.random() * list.length)];
};

export const processText = (p: Passage, applyNobr: (s: string) => string) =>
  p.tags.includes('nobr') ? applyNobr(p.text) : p.text;
