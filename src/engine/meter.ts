// Port of the "meters.js" (Chapel) bars used for health/stamina: <<newmeter>>, <<showmeter>>, <<updatemeter>>.
import { MacroFn, evalArgs, wikify, newCtx } from './render';
import { fromCssTime } from './runtime';

interface Settings { full: string; empty: string; back: string; height: string; width: string; animate: number; text: string; label: string; align: string }
const defaults: Settings = { full: '#2ECC40', empty: '#FF4136', back: '#DDDDDD', height: '12px', width: '180px', animate: 400, text: '#111111', label: '', align: 'center' };
const ease = (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);

class Meter {
  settings: Settings;
  value = 1;
  el: HTMLElement; top: HTMLElement; bottom: HTMLElement; label: HTMLElement;
  constructor(public name: string, opts: Partial<Settings>, value?: number) {
    this.settings = { ...defaults, ...opts };
    const v = Number(value);
    this.value = Number.isNaN(v) ? 1 : Math.min(1, Math.max(0, v));
    const s = this.settings;
    this.el = Object.assign(document.createElement('div'), { className: 'chapel-meter' });
    this.el.setAttribute('data-val', String(this.value));
    this.el.setAttribute('data-label', s.label);
    Object.assign(this.el.style, { position: 'relative', borderRadius: '5px', backgroundColor: s.back, height: s.height, width: s.width, overflow: 'hidden' });
    this.label = Object.assign(document.createElement('div'), { className: 'meter-label' });
    Object.assign(this.label.style, { top: '0', right: '0', fontWeight: 'bold', width: '100%', height: '100%', borderRadius: '5px', verticalAlign: 'middle', textAlign: s.align, color: s.text, zIndex: '1', position: 'relative', bottom: '100%', lineHeight: s.height });
    this.top = Object.assign(document.createElement('div'), { className: 'meter-top' });
    Object.assign(this.top.style, { backgroundColor: s.full, opacity: String(ease(this.value)), width: '100%', borderRadius: '5px', height: '100%', zIndex: '0' });
    this.bottom = Object.assign(document.createElement('div'), { className: 'meter-bottom' });
    Object.assign(this.bottom.style, { position: 'absolute', top: '0', left: '0', borderRadius: '5px', backgroundColor: s.empty, opacity: '1', width: this.value * 100 + '%', height: '100%', zIndex: '0', overflow: 'hidden' });
    this.bottom.appendChild(this.top);
    this.el.append(this.label, this.bottom);
    this.renderLabel();
  }
  renderLabel() {
    this.label.replaceChildren();
    wikify(this.settings.label, this.label, newCtx());
  }
  val(n: number) {
    n = Number(n);
    this.value = Number.isNaN(n) ? 1 : Math.min(1, Math.max(0, n));
    this.el.setAttribute('data-val', String(this.value));
    const t = `${this.settings.animate}ms`;
    this.bottom.style.transition = `width ${t}`;
    this.top.style.transition = `opacity ${t}`;
    this.bottom.style.width = this.value * 100 + '%';
    this.top.style.opacity = String(ease(this.value));
    this.renderLabel();
  }
  place(out: ParentNode, id: string) {
    const w = document.createElement('span');
    w.className = 'macro-showmeter';
    w.id = id;
    w.appendChild(this.el);
    out.appendChild(w);
    this.renderLabel();
  }
}
const meters = new Map<string, Meter>();

export type MeterOpts = Partial<Settings>;
/** Turn `<<colors>> <<sizing>> <<animation>> <<label>>` clause arguments into meter settings. */
export function buildMeterOpts(clauses: { name: string; args: any[] }[]): MeterOpts {
  const opts: MeterOpts = {};
  for (const c of clauses) {
    const ca = c.args;
    if (c.name === 'colors') {
      if (ca.length === 1) { opts.empty = ca[0]; opts.full = 'transparent'; }
      else if (ca.length === 2) { opts.full = ca[0]; opts.empty = ca[1]; }
      else { opts.full = ca[0]; opts.empty = ca[1]; opts.back = ca[2]; }
    } else if (c.name === 'sizing') {
      // The original takes args[0] as width and args[1] as height verbatim; with `width: 5px length: 5px` that yields
      // an invalid width (ignored by CSS) and height 5px. Kept identical so existing meters look the same.
      if (ca[0] !== undefined) opts.width = String(ca[0]);
      if (ca[1]) opts.height = String(ca[1]);
    } else if (c.name === 'animation') {
      opts.animate = ca[0] === false ? 0 : fromCssTime(ca[0]);
    } else if (c.name === 'label') {
      opts.label = String(ca[0]).trim();
      if (ca[1]) opts.text = String(ca[1]);
      if (ca[2]) opts.align = String(ca[2]);
    }
  }
  return opts;
}
export function newMeterCore(name: string, opts: MeterOpts, value?: number) {
  meters.set(name.trim(), new Meter(name.trim(), opts, value));
}
export function showMeterCore(out: ParentNode, name: string, value?: unknown) {
  const meter = meters.get(String(name).trim());
  if (!meter) throw new Error(`meter "${name}" does not exist`);
  if (typeof value === 'number') meter.val(value);
  meter.place(out, 'meter-' + String(name).trim().toLowerCase().replace(/[^\w]+/g, '-'));
}
export function updateMeterCore(name: string, value: unknown) {
  const meter = meters.get(String(name).trim());
  if (!meter) throw new Error(`meter "${name}" does not exist`);
  meter.val(Number(value));
}

export function meterMacros(define: (n: string, f: MacroFn) => void) {
  define('newmeter', (m) => {
    const a = evalArgs(m.args);
    newMeterCore(String(a[0]), buildMeterOpts(m.clauses.map((c) => ({ name: c.name, args: evalArgs(c.args) }))), a[1]);
  });
  define('showmeter', (m, out) => {
    const a = evalArgs(m.args);
    const name = String(a[0]).trim();
    const meter = meters.get(name);
    if (!meter) throw new Error(`meter "${name}" does not exist`);
    if (typeof a[1] === 'number') meter.val(a[1]);
    meter.place(out, 'meter-' + name.toLowerCase().replace(/[^\w]+/g, '-'));
  });
  define('updatemeter', (m) => {
    const a = evalArgs(m.args);
    const meter = meters.get(String(a[0]).trim());
    if (!meter) throw new Error(`meter "${a[0]}" does not exist`);
    meter.val(a[1]);
  });
}
