// SugarCube-compatible API objects (Story, State, Save, UI, Engine, $) that legacy <<script>> bodies and a few
// expressions still use. Kept in their own module so both the markup engine and the compiled story code can import them.
import { S, passages, runtime, bus } from './runtime';
import { env, setup, nav } from './render';
import { Dialog } from './dialog';
import { openSavesDialog, saveToSlot, restartGame } from './saves';
import { applyNobr } from './parser';

const Story = {
  get: (name: string) => {
    const p = passages.get(name);
    if (!p) throw new Error(`passage "${name}" does not exist`);
    return { title: p.name, tags: p.tags, text: p.text, processText: () => (p.tags.includes('nobr') ? applyNobr(p.text) : p.text) };
  },
  has: (name: string) => passages.has(name),
};
const State = {
  get variables() { return S.v; },
  get temporary() { return S.t; },
  get passage() { return runtime.current; },
  get turns() { return runtime.turns; },
  get length() { return runtime.turns; },
  expired: [] as unknown[],
};
const Save = { slots: { save: (slot: number, desc?: string) => saveToSlot(slot, desc) } };
const UI = { saves: openSavesDialog, restart: restartGame, alert: (m: string) => window.alert(m) };
const Engine = { isIdle: () => true, minDomActionDelay: 40, play: (n: string) => nav.play(n) };

// Minimal jQuery-ish `$` for the few `$(document).one(':passagerender', fn)` calls in passages.
const $: any = (target: unknown) => ({
  on: (ev: string, fn: any) => bus.on(ev, fn),
  one: (ev: string, fn: any) => bus.one(ev, fn),
  off: (ev: string) => bus.off(ev),
  trigger: (ev: string) => bus.trigger(ev),
});
// Config.navigation.override(title) may return another passage title; engine.play() consults it (as SugarCube's Engine.play does).
const Config: { navigation: { override?: (title: string) => string | void | null | undefined } } = { navigation: {} };
Object.assign(env, { Dialog, Story, State, Save, UI, Engine, $, Config, setup });
(window as any).Dialog = Dialog;
(window as any).setup = setup;


(window as any).Dialog = Dialog;
(window as any).setup = setup;

export { Story, State, Save, UI, Engine, $, Config };
export const StateApi = State;
