// Story API: the small vocabulary that passage files (src/story/passages/*.ts) are written in.
//
//   import { el, html, text, show, link, s, t, include, goto, ... } from '../api';
//   export default function Market() { html('<h3>Market</h3>'); if (s.cash > 5) link('Buy bread', 'Market', () => { s.cash -= 5; }); }
//
// A passage is a plain function that *appends output* to the current parent (el/html/text/show/link/...)
// and freely mixes in ordinary TypeScript (if / for / functions / s.<variable> assignments).
// `s` = story variables (`$x` in the old markup), `t` = temporary variables (`_x`).
import {
  S,
  runtime,
  passages,
  GotoSignal,
  BreakSignal,
  ContinueSignal,
  bus,
  fromCssTime,
  random as rtRandom,
  either,
  reportError,
} from '../engine/runtime';
import {
  env,
  setup,
  nav,
  ariaClick,
  markImageLink,
  isExternal,
  externalAnchor,
  runDeferred,
  withShadow,
  printValue,
  parseText,
  renderNodes,
  slugify,
  Ctx,
} from '../engine/render';
import { Dialog } from '../engine/dialog';
import { buildHoverTip } from '../engine/hovertip';
import { audioCore, cacheAudioCore, masterAudioCore, createPlaylistCore, playlistCore } from '../engine/audio';
import { buildMeterOpts, newMeterCore, showMeterCore, updateMeterCore } from '../engine/meter';
import type { State } from './state.gen';
import { registry } from './registry';

export type { State };
export const s: State = S.v as State;
export const t: any = S.t;
/** Sloppy-mode global scope: the old scripts created globals by assigning to bare names; `g.name` keeps that working. */
export const g: any = window;
export { setup, either };
export const random = (min: number, max?: number, ..._ignored: unknown[]): number => rtRandom(min, max);
export const { randomFloat, passage, previous, turns, tags, visited, hasVisited, clone } = env as any;
export { Dialog };
export { Story, StateApi, Save, UI, Engine, $ } from '../engine/compat';

// ---------------------------------------------------------------- output target
let cur: ParentNode = document.createDocumentFragment();
let shadow: Record<string, any> | null = null;
const ctx = (): Ctx => ({ shadow });

/** Run `fn` with `parent` as the output target. */
export function renderInto(parent: ParentNode, fn: () => void) {
  const prev = cur;
  cur = parent;
  try {
    fn();
  } finally {
    cur = prev;
  }
}
/** Current output element (escape hatch for custom DOM work). */
export const output = () => cur;

// ---------------------------------------------------------------- basic output
/** Create an element; `body` renders its children. Attribute values are stringified; `undefined` skips the attribute. */
export function el(tag: string, attrs: Record<string, unknown> = {}, body?: () => void): HTMLElement {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === false) continue;
    try {
      e.setAttribute(k, v === true ? '' : String(v));
    } catch {
      /* ignore invalid attribute names */
    }
  }
  cur.appendChild(e);
  if (body) renderInto(e, body);
  return e;
}
const tpl = document.createElement('template');
/** Append static HTML (no logic inside). */
export function html(markup: string) {
  tpl.innerHTML = markup;
  cur.appendChild(tpl.content);
}
/** Append plain text. */
export function text(str: string) {
  cur.appendChild(document.createTextNode(str));
}
export function br() {
  cur.appendChild(document.createElement('br'));
}
/** Print a `$variable` the way the old markup did (undefined/null variables print their own name, e.g. "$cash"). */
export function show(value: unknown, fallback = '') {
  printValue(cur, value == null ? null : value, ctx(), fallback);
}
/** `<<print>>`: like show, but undefined prints "[undefined]". Strings containing markup are rendered. */
export function print(value: unknown) {
  printValue(cur, value, ctx());
}
/** `<<- expr>>`: print with HTML escaped. */
export function printEscaped(value: unknown) {
  printValue(cur, value, ctx(), '', true);
}
/** An image: `image("Pics/Butt/save.png")`. */
export function image(src: string, title = '') {
  const img = document.createElement('img');
  img.src = src.replace(/^C:\/Telsior\//i, '');
  if (title) img.title = title;
  cur.appendChild(img);
}

// ---------------------------------------------------------------- navigation & inclusion
/** Jump to another passage immediately (the rest of the current passage is skipped). Typed `void` so TypeScript does not treat the code after it as dead. */
export function goto(name: string): void {
  // Inside a link/button click SugarCube's <<goto>> only schedules the jump: the rest of the click's code still runs first
  // (e.g. Conclude Day does `goto` and THEN sets the day-end flags). So there we just remember it; `deferred` navigates afterwards.
  if (clickDepth > 0) {
    pendingGoto = name;
    return;
  }
  throw new GotoSignal(name);
}
let clickDepth = 0;
let pendingGoto: string | null = null;
export function include(name: string) {
  const fn = registry.get(name);
  if (!fn) {
    if (passages.has(name)) return renderNodes(parseText(passages.get(name)!.text, name), cur, ctx()); // markup fallback
    throw new Error(`passage "${name}" does not exist`);
  }
  // An error inside an included passage must not take down the passage that included it (the old engine
  // only failed the single macro that broke). Navigation signals still propagate.
  try {
    fn();
  } catch (e) {
    if (e instanceof GotoSignal || e instanceof BreakSignal || e instanceof ContinueSignal) throw e;
    const span = document.createElement('span');
    span.className = 'error-view';
    span.title = String((e as Error)?.message ?? e);
    span.textContent = `⚠ ${name}`;
    cur.appendChild(span);
    reportError(`${(e as Error)?.message ?? e}`, name);
  }
}

type Label = string | (() => void);
const fillLabel = (a: HTMLElement, label: Label) =>
  typeof label === 'string' ? a.appendChild(document.createTextNode(label)) : renderInto(a, label);
const deferred = (fn: () => void, what: string) => {
  const sh = shadow;
  const body = () => {
    const outer = pendingGoto;
    pendingGoto = null;
    clickDepth++;
    try {
      withShadow({ shadow: sh }, fn);
    } finally {
      clickDepth--;
    }
    const target = pendingGoto as string | null;
    pendingGoto = outer;
    if (target !== null) throw new GotoSignal(target);
  };
  return () => runDeferred(body, what);
};

/**
 * A link to another passage, optionally changing state first:
 *   link('Buy bread', 'Market', () => { s.cash -= 5; })
 * `to` may be a passage name or an external URL.
 */
export function link(label: Label, to: string, set?: () => void) {
  if (isExternal(to)) {
    const ext = externalAnchor(to);
    fillLabel(ext, label);
    markImageLink(ext);
    cur.appendChild(ext);
    return;
  }
  const a = document.createElement('a');
  a.className = 'link-internal' + (passages.has(to) ? '' : ' link-broken');
  a.setAttribute('data-passage', to);
  fillLabel(a, label);
  markImageLink(a);
  const run = deferred(() => {
    set?.();
  }, `link ${to}`);
  ariaClick(a, (ev) => {
    ev.preventDefault();
    runDeferred(() => {
      run();
      nav.play(to);
    }, `link ${to}`);
  });
  cur.appendChild(a);
}
/** An image that is a link: `imageLink('Pics/Butt/out.png', 'Home', () => { s.x = 1 })`. */
export function imageLink(src: string, to: string, set?: () => void, title = '') {
  link(() => image(src, title), to, set);
  const a = cur.lastChild as HTMLElement;
  a.classList.add('link-image');
}
/** A link that runs code when clicked (the old `<<link>>`), optionally followed by navigation. */
export function action(label: Label, run: () => void, to?: string, opts: { noImageClass?: boolean } = {}) {
  const a = document.createElement('a');
  a.className = 'link-internal macro-link' + (to !== undefined && !passages.has(to) ? ' link-broken' : '');
  fillLabel(a, label);
  if (typeof label !== 'string' && !opts.noImageClass) markImageLink(a);
  if (to !== undefined) a.setAttribute('data-passage', to);
  const fire = deferred(run, 'link');
  ariaClick(
    a,
    (ev) => {
      ev.preventDefault();
      runDeferred(() => {
        fire();
        if (to) nav.play(to);
      }, 'link');
    },
    to !== undefined ? 'link' : 'button',
  );
  cur.appendChild(a);
}
export function button(label: Label, run: () => void, to?: string) {
  const b = document.createElement('button');
  b.className = 'macro-button' + (to !== undefined ? (passages.has(to) ? ' link-internal' : ' link-broken') : '');
  b.type = 'button';
  b.tabIndex = 0;
  b.setAttribute('role', to !== undefined ? 'link' : 'button');
  if (to !== undefined) b.setAttribute('data-passage', to);
  fillLabel(b, label);
  const fire = deferred(run, 'button');
  b.addEventListener('click', () =>
    runDeferred(() => {
      fire();
      if (to) nav.play(to);
    }, 'button'),
  );
  cur.appendChild(b);
}
/** A link that is replaced by `body` when clicked (once). */
export function linkReplace(label: Label, body: () => void, transition = false) {
  const a = document.createElement('a');
  a.className = 'link-internal macro-linkreplace';
  fillLabel(a, label);
  const insert = document.createElement('span');
  insert.className = 'macro-linkreplace-insert' + (transition ? ' macro-linkreplace-in' : '');
  const run = deferred(() => renderInto(insert, body), 'linkreplace');
  ariaClick(a, (ev) => {
    ev.preventDefault();
    run();
    a.remove();
  });
  cur.append(a, insert);
}

// ---------------------------------------------------------------- timing & effects
/** After `delay` ("2s", "500ms") run `body`; further [delay, body] pairs follow in sequence (the old <<next>>). */
export function timed(delay: string | number, body: () => void, ...next: [string | number | undefined, () => void][]) {
  const box = document.createElement('span');
  box.className = 'macro-timed';
  cur.appendChild(box);
  const first = fromCssTime(delay);
  const token = runtime.token;
  const sh = shadow;
  let acc = 0;
  [[delay, body] as [string | number | undefined, () => void], ...next].forEach(([d, fn], i) => {
    acc += d ? fromCssTime(d) : i > 0 ? first : 0;
    setTimeout(() => {
      if (token !== runtime.token) return;
      runDeferred(
        () =>
          withShadow({ shadow: sh }, () => {
            const ins = document.createElement('span');
            ins.className = 'macro-timed-insert';
            renderInto(ins, fn);
            box.appendChild(ins);
          }),
        'timed',
      );
    }, acc);
  });
}
export function fadeIn(time: string | number, body: () => void, delay?: string | number) {
  const span = document.createElement('span');
  span.className = 'macro-fadein';
  span.style.opacity = '0';
  renderInto(span, body);
  cur.appendChild(span);
  const ms = fromCssTime(time);
  setTimeout(
    () => {
      span.style.transition = `opacity ${ms}ms ease-in`;
      span.style.opacity = '1';
    },
    Math.max(delay ? fromCssTime(delay) : 0, 20),
  );
}
/** Show the n-th body on the n-th visit to this passage (the old <<first>>/<<then>>/<<finally>>). */
export function first(bodies: (() => void)[], finallyBody?: () => void) {
  const visits = (runtime.visits.get(runtime.current) ?? 1) - 1;
  const span = document.createElement('span');
  span.className = 'macro-first';
  if (visits < bodies.length) renderInto(span, bodies[visits]);
  else if (finallyBody) renderInto(span, finallyBody);
  cur.appendChild(span);
}
const edit = (mode: 'replace' | 'append' | 'prepend') => (selector: string, body: () => void) => {
  const targets = document.querySelectorAll(selector);
  if (!targets.length) throw new Error(`no elements matched "${selector}"`);
  targets.forEach((tgt) => {
    const f = document.createDocumentFragment();
    renderInto(f, body);
    if (mode === 'replace') tgt.replaceChildren(f);
    else if (mode === 'append') tgt.append(f);
    else tgt.prepend(f);
  });
};
export const replace = edit('replace');
export const append = edit('append');
export const prepend = edit('prepend');

/** Snapshot temp variables for callbacks created inside `body` (the old <<capture _x>>). */
export function capture(names: string[], body: () => void) {
  const prev = shadow;
  shadow = { ...(prev ?? {}) };
  for (const n of names) shadow[n] = t[n];
  try {
    body();
  } finally {
    shadow = prev;
  }
}

// ---------------------------------------------------------------- loops (only needed when break/continue are used)
export const values = (coll: any): any[] =>
  Array.isArray(coll)
    ? coll.slice()
    : coll instanceof Map
      ? [...coll.values()]
      : coll && typeof coll === 'object'
        ? Object.values(coll)
        : typeof coll === 'string'
          ? [...coll]
          : [];
export const entries = (coll: any): [any, any][] =>
  Array.isArray(coll)
    ? coll.map((v, i) => [i, v])
    : coll instanceof Map
      ? [...coll.entries()]
      : coll && typeof coll === 'object'
        ? Object.entries(coll)
        : typeof coll === 'string'
          ? [...coll].map((v, i) => [i, v])
          : [];
export const breakLoop = (): void => {
  throw new BreakSignal();
};
export const continueLoop = (): void => {
  throw new ContinueSignal();
};
/** Loop helper whose body may call breakLoop()/continueLoop() from anywhere inside it. */
export function loop(iterations: Iterable<unknown>, body: (item: any) => void) {
  try {
    for (const item of iterations) {
      try {
        body(item);
      } catch (e) {
        if (!(e instanceof ContinueSignal)) throw e;
      }
    }
  } catch (e) {
    if (!(e instanceof BreakSignal)) throw e;
  }
}
/** C-style loop with break/continue support. */
export function loopWhile(cond: () => boolean, step: () => void, body: () => void) {
  try {
    for (let guard = 0; cond() && guard < 100000; guard++) {
      try {
        body();
      } catch (e) {
        if (!(e instanceof ContinueSignal)) throw e;
      }
      step();
    }
  } catch (e) {
    if (!(e instanceof BreakSignal)) throw e;
  }
}

// ---------------------------------------------------------------- tooltips, dialogs, popups
/** Hover tooltip: `hovertip('Save game', () => { ...hovered content... }, maxWidth?)`. */
export function hovertip(tip: Label, body: () => void, maxWidth?: unknown) {
  buildHoverTip(
    cur,
    (host) => renderInto(host, body),
    (box) => (typeof tip === 'string' ? box.appendChild(document.createTextNode(tip)) : renderInto(box, tip)),
    maxWidth,
  );
}
/** Modal dialog with custom content. */
export function dialog(
  title: string,
  classes: string[],
  body: () => void,
  handlers: { onOpen?: () => void; onClose?: () => void } = {},
) {
  Dialog.setup(title, [...classes, 'macro-dialog'].join(' '));
  renderInto(Dialog.body(), body);
  if (handlers.onOpen) bus.one('dialogopened', () => renderInto(document.createDocumentFragment(), handlers.onOpen!));
  if (handlers.onClose) bus.one('dialogclosed', () => renderInto(document.createDocumentFragment(), handlers.onClose!));
  Dialog.open();
}
/** Show another passage in a modal dialog: `popup('QuestTexts')`. */
export function popup(name: string, title = '', classes: string[] = []) {
  if (!registry.has(name) && !passages.has(name)) throw new Error(`the passage ${name} does not exist`);
  Dialog.setup(title, [...classes, 'macro-popup'].join(' '));
  renderInto(Dialog.body(), () => include(name));
  Dialog.open();
}
export const closeDialog = () => Dialog.close();
/** True when a passage of that name exists in the game (used to detect optional mods such as HouseWars). */
export const hasPassage = (name: string): boolean => registry.has(name) || passages.has(name);

// ---------------------------------------------------------------- audio, video, meters, inputs
export const audio = (...args: any[]) => audioCore(args);
export const cacheAudio = (...args: any[]) => cacheAudioCore(args);
export const masterAudio = (...args: any[]) => masterAudioCore(args);
export const createPlaylist = (name: string, ...trackIds: string[]) => createPlaylistCore(name, trackIds);
export const playlist = (...args: any[]) => playlistCore(args);
export function video(src: string, width: string | number = '100%') {
  const v = document.createElement('video');
  v.style.width = String(width);
  v.autoplay = true;
  v.loop = true;
  v.muted = true;
  v.playsInline = true;
  const source = document.createElement('source');
  source.src = src.replace(/^C:\/Telsior\//i, '');
  v.appendChild(source);
  cur.appendChild(v);
}
type MeterClauses = { colors?: any[]; sizing?: any[]; animation?: any[]; label?: any[] };
export function newMeter(name: string, clauses: MeterClauses = {}, value?: number) {
  newMeterCore(
    name,
    buildMeterOpts(Object.entries(clauses).map(([n, args]) => ({ name: n, args: args as any[] }))),
    value,
  );
}
export const showMeter = (name: string, value?: unknown) => showMeterCore(cur, name, value);
export const updateMeter = (name: string, value: unknown) => updateMeterCore(name, value);

/** Text input bound to a variable: `textbox('pcfirstname', 'Anna')` binds `s.pcfirstname` (prefix `_` for a temp variable). */
export function textbox(variable: string, initial = '', then?: string) {
  const isTemp = variable.startsWith('_');
  const name = variable.replace(/^[$_]/, '');
  const store = isTemp ? t : s;
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'macro-textbox';
  input.id = input.name = 'textbox-' + slugify(name);
  input.setAttribute('inputmode', 'text');
  input.tabIndex = 0;
  input.value = String(initial);
  (store as any)[name] = input.value;
  input.addEventListener('input', () => {
    (store as any)[name] = input.value;
  });
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && then) runDeferred(() => nav.play(then), 'textbox');
  });
  cur.appendChild(input);
}
/** Number input bound to a variable: `numberbox('_qty', 1)` binds `t.qty` (prefix `_` for a temp variable); like SugarCube's <<numberbox>>. */
export function numberbox(variable: string, initial: number | string = 0, then?: string) {
  const isTemp = variable.startsWith('_');
  const name = variable.replace(/^[$_]/, '');
  const store = isTemp ? t : s;
  const input = document.createElement('input');
  input.type = 'number';
  input.className = 'macro-numberbox';
  input.id = input.name = 'numberbox-' + slugify(name);
  input.setAttribute('inputmode', 'decimal');
  input.tabIndex = 0;
  input.value = String(initial);
  (store as any)[name] = Number(initial);
  const sync = () => {
    (store as any)[name] = Number(input.value);
  };
  input.addEventListener('input', sync);
  input.addEventListener('change', sync);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && then) runDeferred(() => nav.play(then), 'numberbox');
  });
  cur.appendChild(input);
}
export function radiobutton(variable: string, value: unknown, checked = false) {
  const isTemp = variable.startsWith('_');
  const name = variable.replace(/^[$_]/, '');
  const store = isTemp ? t : s;
  const input = document.createElement('input');
  input.type = 'radio';
  input.name = 'radiobutton-' + slugify(variable);
  input.className = 'macro-radiobutton';
  input.addEventListener('change', () => {
    (store as any)[name] = value;
  });
  if (checked) {
    input.checked = true;
    (store as any)[name] = value;
  }
  cur.appendChild(input);
}

// ---------------------------------------------------------------- events / hotkeys
const listeners: { type: string; fn: EventListener }[] = [];
/** Keyboard/DOM event handler on the document: `onEvent('keydown', () => {...}, { once: true, which: [[[49], () => ...]] })`. */
export function onEvent(
  type: string,
  body: () => void,
  opts: { once?: boolean; which?: [number[], () => void][] } = {},
) {
  const sh = shadow;
  const fn = ((e: KeyboardEvent) => {
    if (opts.once) document.removeEventListener(type, fn as EventListener);
    runDeferred(
      () =>
        withShadow({ shadow: sh }, () => {
          const f = document.createDocumentFragment();
          renderInto(f, body);
          for (const [keys, extra] of opts.which ?? [])
            if (keys.includes(e.which) || keys.includes(e.keyCode)) renderInto(f, extra);
        }),
      'event',
    );
  }) as EventListener;
  document.addEventListener(type, fn);
  listeners.push({ type, fn });
}
export function offEvent(type: string) {
  for (let i = listeners.length - 1; i >= 0; i--) {
    if (listeners[i].type === type) {
      document.removeEventListener(type, listeners[i].fn);
      listeners.splice(i, 1);
    }
  }
}
export const triggerEvent = (type: string) => document.dispatchEvent(new Event(type));

// ---------------------------------------------------------------- escape hatch for legacy <<script>> bodies
export const legacy = (fn: () => void) => {
  try {
    fn();
  } catch (e) {
    if (e instanceof GotoSignal) throw e;
    reportError(String((e as Error)?.message ?? e), 'legacy script');
  }
};

/** Emitted by the migration for original expressions that were not valid JavaScript; fails when the passage reaches it (as the old engine did). */
export function broken(source: string): never {
  throw new Error(`invalid expression in original passage: ${source}`);
}
