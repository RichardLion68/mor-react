// Engine: loads passages, runs StoryInit, navigates between passages, exposes SugarCube-compatible globals.
import { S, passages, runtime, bus, GotoSignal, reportError, Passage, resetVars, resetTemps } from './runtime';
import { env, setup, nav, newCtx, renderNodes, parsePassage, parseText, wikify, passageText, runDeferred } from './render';
import { applyNobr } from './parser';
import '../story/index'; // registers the migrated TypeScript passages
import { registry, metas } from '../story/registry';
import { renderInto } from '../story/api';
import { init as initWidgets } from '../story/widgets';

/** Compiled TypeScript passages are the default; add ?markup to the URL to run the original SugarCube markup instead (for comparisons). */
export const useStory = !new URLSearchParams(location.search).has('markup');
const renderPassage = (name: string, into: HTMLElement | DocumentFragment) => {
  const fn = useStory ? registry.get(name) : undefined;
  if (fn) renderInto(into, fn);
  else renderNodes(parsePassage(name), into, newCtx());
};

import './assets'; // reports files that fail to load (missing mod files)
import './worldmap'; // drag-to-scroll world map
import { Story, State, Config } from './compat'; // also registers the SugarCube-compatible globals
import { startModScript } from './modscript'; // HouseWars mod runtime (setup.raana* helpers, travel-ambush hook)

// ---------- SugarCube's native-object extensions used by passages ----------
(String as any).format = (fmt: string, ...args: unknown[]) => {
  const list = args.length === 1 && Array.isArray(args[0]) ? (args[0] as unknown[]) : args;
  return String(fmt).replace(/\{(\d+)(?:,\s*(-?\d+))?\}/g, (_m, i, w) => {
    const v = String(list[Number(i)] ?? '');
    const width = w ? Number(w) : 0;
    return width > 0 ? v.padStart(width) : width < 0 ? v.padEnd(-width) : v;
  });
};
const define = (proto: object, name: string, fn: Function) => {
  if (!(name in proto)) Object.defineProperty(proto, name, { value: fn, writable: true, configurable: true });
};
define(Array.prototype, 'random', function (this: unknown[]) { return this[Math.floor(Math.random() * this.length)]; });
define(Array.prototype, 'delete', function (this: unknown[], ...items: unknown[]) {
  const out: unknown[] = [];
  for (let i = this.length - 1; i >= 0; i--) if (items.includes(this[i])) out.unshift(...this.splice(i, 1));
  return out;
});
define(Array.prototype, 'pushUnique', function (this: unknown[], ...items: unknown[]) { items.forEach((x) => this.includes(x) || this.push(x)); return this.length; });
define(Number.prototype, 'clamp', function (this: number, lo: number, hi: number) { return Math.min(hi, Math.max(lo, this)); });
define(Math, 'clamp', (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n)));

// ---------- number formatting helper (was in the user script) ----------
setup.formatNumber = (n: unknown) => (typeof n === 'number' ? new Intl.NumberFormat().format(n) : n);

// ---------- health / stamina bar helpers (ported from the user script) ----------
const bar = (cur: number, max: number, id: string, horizontal: boolean, container: ParentNode | undefined, label: string, bkgSuffix: string, bkgLabel: string) => {
  const root: ParentNode = container ?? document;
  const pct = Math.min(100, Math.max(0, Math.trunc((cur / max) * 100) || 0));
  const el = (root as any).querySelector?.('#' + id) as HTMLElement | null;
  if (el) {
    el.style[horizontal ? 'width' : 'height'] = pct + '%';
    el.title = `${cur}/${max} ${label}`;
  }
  const bkg = (root as any).querySelector?.('#' + id + bkgSuffix) as HTMLElement | null;
  if (bkg) bkg.title = `${cur}/${max} ${bkgLabel}`;
};
Object.assign(window, {
  Health: (c: number, m: number, id: string, h: boolean, ct?: any) => bar(c, m, id, h, ct, 'Health', 'bkg', 'HP'),
  Stamina: (c: number, m: number, id: string, h: boolean, ct?: any) => bar(c, m, id, h, ct, 'Stamina Points', 'bkg', 'Stamina'),
  Healthnpc: (c: number, m: number, id: string, h: boolean, ct?: any) => bar(c, m, id, h, ct, 'Health', 'bkg', 'HP'),
});

// ---------- passage playback ----------
let root: HTMLElement | null = null;

function runSilent(name: string) {
  if (!passages.has(name)) return;
  renderPassage(name, document.createElement('div'));
}

export function play(name: string, opts: { restoring?: boolean } = {}) {
  // SugarCube's Config.navigation.override: a mod may redirect navigation (not applied when restoring a save)
  const override = Config.navigation.override;
  if (!opts.restoring && typeof override === 'function') {
    try {
      const target = override(name);
      if (target && passages.has(target)) name = target;
    } catch (e) {
      reportError(String((e as Error)?.stack ?? e), 'Config.navigation.override');
    }
  }
  const p = passages.get(name);
  if (!p) { reportError(`cannot navigate: passage "${name}" does not exist`); return; }
  if (!root) root = document.getElementById('passages');
  if (!root) throw new Error('#passages element not found');
  runtime.token++;
  resetTemps();
  if (!opts.restoring) {
    runtime.previous = runtime.current;
    runtime.turns++;
    runtime.visits.set(name, (runtime.visits.get(name) ?? 0) + 1);
  }
  runtime.current = name;
  // SugarCube mirrors the passage's tags onto <html>/<body> so story CSS can key off them (body.gray { ... })
  const tags = p.tags.filter((t) => t !== 'nobr');
  document.body.setAttribute('data-passage', name);
  document.body.setAttribute('data-tags', p.tags.join(' '));
  document.documentElement.setAttribute('data-tags', p.tags.join(' '));
  document.body.className = tags.join(' ');
  bus.trigger('passagestart', { passage: p });
  // original user script: remember last non-menu passage as $return
  if (!p.tags.includes('menu')) S.v.return = p.name;

  const el = document.createElement('div');
  el.id = 'passage-' + name.toLowerCase().replace(/[^\w]+/g, '-').replace(/^-+|-+$/g, '');
  el.className = ['passage', ...p.tags.filter((t) => t !== 'nobr')].join(' ');
  el.setAttribute('data-passage', name);
  el.setAttribute('data-tags', p.tags.join(' '));
  root.replaceChildren(el);
  try {
    runSilent('PassageReady');
    renderPassage(name, el);
    bus.trigger('passagerender', { content: el, passage: p });
    runSilent('PassageDone');
    bus.trigger('passagedisplay', { content: el, passage: p });
  } catch (e) {
    if (e instanceof GotoSignal) { play(e.target); return; }
    // The rest of this passage is skipped; leave a visible marker where it stopped (hover for details).
    const marker = document.createElement('span');
    marker.className = 'error-view';
    marker.title = String((e as Error)?.message ?? e);
    marker.textContent = `⚠ ${name}`;
    el.appendChild(marker);
    reportError(String((e as Error)?.message ?? e), name);
  }
  window.scrollTo(0, 0);
  bus.trigger('passageend', { content: el, passage: p });
}
nav.play = (n, o) => play(n, o);

// ---------- boot ----------
export async function loadStory(url = '/passages.json') {
  const data = await (await fetch(url)).json();
  passages.clear();
  for (const p of data.passages as Passage[]) passages.set(p.name, p);
  runtime.config.start = data.start;
  runtime.config.name = data.name;
  syncCompiledPassages();
  startModScript();
}

/** Compiled passages are the source of truth for names and tags; this also makes brand-new passages (no Twine text) known to the engine. */
function syncCompiledPassages() {
  for (const m of metas.values()) {
    const old = passages.get(m.name);
    passages.set(m.name, { name: m.name, tags: m.tags, text: old?.text ?? '', pid: old?.pid });
  }
}

// Live reload while authoring: a passage file was edited -> pick up new names/tags and redraw the current passage.
window.addEventListener('story-updated', () => {
  syncCompiledPassages();
  if (runtime.current) play(runtime.current, { restoring: true });
});

/** SugarCube evaluates every passage tagged `widget` at startup: defines the widgets and runs top-level code. */
function registerWidgets() {
  if (useStory) { runDeferred(() => initWidgets(), 'widgets init'); return; }
  for (const p of passages.values()) {
    if (p.tags.includes('widget')) runDeferred(() => runSilent(p.name), `widget passage ${p.name}`);
  }
}

export function startGame() {
  resetVars();
  resetTemps();
  runtime.visits.clear();
  runtime.turns = 0;
  runtime.current = '';
  runtime.previous = '';
  registerWidgets();
  runDeferred(() => runSilent('StoryInit'), 'StoryInit');
  play(runtime.config.start);
}

export { Story, State, passageText, parseText, wikify };

// Debug handle for the dev console / automated checks.
(window as any).__mor = Object.assign((window as any).__mor ?? {}, { S, runtime, passages, play, useStory });
