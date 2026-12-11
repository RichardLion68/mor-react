// SugarCube/Twine implementation of the small part of src/story/api.ts that the Spy Network code uses.
// The Spy Network TypeScript (src/story/lib/spy*.ts, src/story/passages/spy/*.ts, npcs/Spyder.ts) is compiled for the
// original game by tools/build-twine.mjs, which swaps every `import ... from '../api'` for this file.
// Same function names and behaviour as the React port's api.ts, but they run on SugarCube's own State, Engine, Dialog and Wikifier.
/* eslint-disable @typescript-eslint/no-explicit-any */
declare const State: any;
declare const Engine: any;
declare const Dialog: any;
declare const Story: any;
declare const Wikifier: any;
declare const setup: any; // SugarCube's `setup` object (reached lexically, it is not a property of window)


// `State.variables` / `State.temporary` are replaced by SugarCube on every move, so s and t look them up each time.
const live = (get: () => any): any =>
  new Proxy(
    {},
    {
      get: (_o, k) => get()[k],
      set: (_o, k, v) => {
        get()[k] = v;
        return true;
      },
      has: (_o, k) => k in get(),
      deleteProperty: (_o, k) => delete get()[k],
      ownKeys: () => Reflect.ownKeys(get()),
      getOwnPropertyDescriptor: (_o, k) => ({ value: get()[k], enumerable: true, configurable: true, writable: true }),
    },
  );
export const s: any = live(() => State.variables);
export const t: any = live(() => State.temporary);
const setupProxy: any = live(() => setup);
export { setupProxy as setup };

export const random = (min: number, max?: number): number => {
  if (max === undefined) {
    max = min;
    min = 0;
  }
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const hasPassage = (name: string): boolean => Story.has(name);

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

// ---------------------------------------------------------------- output target
let cur: ParentNode = document.createDocumentFragment();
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
export function html(markup: string) {
  tpl.innerHTML = markup;
  cur.appendChild(tpl.content);
}
export function text(str: string) {
  cur.appendChild(document.createTextNode(str));
}
export function image(src: string, title = '') {
  const img = document.createElement('img');
  img.src = src;
  if (title) img.title = title;
  cur.appendChild(img);
}

// ---------------------------------------------------------------- navigation
// Inside a click, SugarCube's <<goto>>/links only schedule the jump: the rest of the click's code runs first.
let clickDepth = 0;
let pendingGoto: string | null = null;
export function goto(name: string): void {
  if (clickDepth > 0) pendingGoto = name;
  else Engine.play(name);
}
function runClick(fn: () => void, to?: string) {
  const outer = pendingGoto;
  pendingGoto = null;
  clickDepth++;
  try {
    fn();
  } finally {
    clickDepth--;
  }
  const target = pendingGoto ?? to ?? null;
  pendingGoto = outer;
  if (target) Engine.play(target);
}

/** Render another passage's SugarCube markup into the current output. */
export function include(name: string) {
  const p = Story.get(name);
  new Wikifier(cur as any, p.processText ? p.processText() : p.text);
}

type Label = string | (() => void);
function fillLabel(a: HTMLElement, label: Label) {
  if (typeof label === 'string') a.textContent = label;
  else renderInto(a, label);
}
function markImageLink(a: HTMLElement) {
  if (a.querySelector('img')) a.classList.add('link-image');
}

export function link(label: Label, to: string, set?: () => void) {
  const a = document.createElement('a');
  a.className = 'link-internal' + (Story.has(to) ? '' : ' link-broken');
  a.setAttribute('data-passage', to);
  fillLabel(a, label);
  markImageLink(a);
  a.addEventListener('click', (ev) => {
    ev.preventDefault();
    runClick(() => set?.(), to);
  });
  cur.appendChild(a);
}
export function imageLink(src: string, to: string, set?: () => void, title = '') {
  link(() => image(src, title), to, set);
  (cur.lastChild as HTMLElement).classList.add('link-image');
}
/** A link that runs code when clicked (the old `<<link>>`), optionally followed by navigation. */
export function action(label: Label, run: () => void, to?: string) {
  const a = document.createElement('a');
  a.className = 'link-internal macro-link';
  fillLabel(a, label);
  if (typeof label !== 'string') markImageLink(a);
  if (to !== undefined) a.setAttribute('data-passage', to);
  a.tabIndex = 0;
  a.setAttribute('role', to !== undefined ? 'link' : 'button');
  a.addEventListener('click', (ev) => {
    ev.preventDefault();
    runClick(run, to);
  });
  cur.appendChild(a);
}

// ---------------------------------------------------------------- tooltips, dialogs
let tipCounter = 0;
/** Same structure and classes as the game's own <<hovertip>> (hovertip v2.0 css is in the game already). */
export function hovertip(tip: Label, body: () => void, maxWidth?: unknown) {
  const id = ++tipCounter + 90000; // far from the ids the game's own tips use
  const host = document.createElement('span');
  host.id = 'hoverTip' + id;
  host.className = 'hoverTipTxt hoverTip';
  host.tabIndex = 0;
  renderInto(host, body);
  const box = document.createElement('span');
  box.id = 'hoverTipTxt' + id;
  box.className = 'hoverBox hoverTail';
  const mw = parseInt(String(maxWidth), 10);
  if (!isNaN(mw)) box.style.maxWidth = mw + 'px';
  if (typeof tip === 'string') box.appendChild(document.createTextNode(tip));
  else renderInto(box, tip);
  host.appendChild(box);
  const place = () => {
    let top = Math.round(-box.offsetHeight - 6);
    let left = Math.round((host.offsetWidth - box.offsetWidth) / 2);
    box.style.top = top + 'px';
    box.style.left = left + 'px';
    const r = box.getBoundingClientRect();
    if (r.top < 4) top -= r.top - 4;
    if (r.left > innerWidth - r.width - 26) left -= r.left - (innerWidth - r.width - 26);
    if (r.left < 4) left -= r.left - 4;
    box.style.top = Math.round(top) + 'px';
    box.style.left = Math.round(left) + 'px';
  };
  host.addEventListener('mouseenter', place);
  host.addEventListener('focus', place);
  cur.appendChild(host);
}

export function dialog(title: string, classes: string[], body: () => void) {
  Dialog.setup(title, [...classes, 'macro-dialog'].join(' '));
  renderInto(Dialog.body(), body);
  Dialog.open();
}
export function popup(name: string, title = '', classes: string[] = []) {
  if (!Story.has(name)) throw new Error(`the passage ${name} does not exist`);
  Dialog.setup(title, [...classes, 'macro-popup'].join(' '));
  renderInto(Dialog.body(), () => include(name));
  Dialog.open();
}
export const closeDialog = () => Dialog.close();
