// Save slots (localStorage) and disk saves. Disk saves use SugarCube's own format
// (LZ-string base64 of {id, state:{index, delta:[{title, variables}]}}), so saves are interchangeable
// with the original Twine build in both directions.
import LZString from 'lz-string';
import { S, runtime, passages, resetVars } from './runtime';
import { Dialog } from './dialog';
import { nav } from './render';

const KEY = 'mor.save.';
export const SLOTS = 13;
const STORY_ID = 'slavemasters-of-haalu';

interface ScSave { id: string; state: { index: number; delta: { title: string; variables: Record<string, unknown> }[] } }
interface Slot { title: string; date: number; payload: string; turns: number; visits: [string, number][]; previous: string }

// ---- SugarCube "serial" encoding for types JSON can't carry
export function stringify(value: unknown): string {
  return JSON.stringify(value, function (this: any, key: string, val: unknown) {
    const raw = this[key];
    if (raw instanceof Date) return ['(revive:date)', raw.toISOString()];
    if (raw instanceof Set) return ['(revive:set)', [...raw]];
    if (raw instanceof Map) return ['(revive:map)', [...raw]];
    if (raw === undefined && Array.isArray(this)) return ['(revive:eval)', 'undefined'];
    if (typeof raw === 'number' && !Number.isFinite(raw)) return ['(revive:eval)', String(raw)];
    return val;
  });
}
const EVALS: Record<string, unknown> = { undefined: undefined, NaN: NaN, Infinity: Infinity, '-Infinity': -Infinity };
export function revive(text: string): any {
  return JSON.parse(text, (_k, val) => {
    if (Array.isArray(val) && val.length === 2 && typeof val[0] === 'string' && val[0].startsWith('(revive:')) {
      switch (val[0]) {
        case '(revive:date)': return new Date(val[1]);
        case '(revive:set)': return new Set(val[1]);
        case '(revive:map)': return new Map(val[1]);
        case '(revive:eval)': return Object.hasOwn(EVALS, val[1]) ? EVALS[val[1]] : undefined;
      }
    }
    return val;
  });
}

const makeSave = (): ScSave => ({
  id: STORY_ID,
  state: { index: 0, delta: [{ title: runtime.current, variables: S.v }] },
});

/** Replace the running game with a parsed SugarCube save. */
export function applySave(save: ScSave, extra?: Partial<Pick<Slot, 'visits' | 'turns' | 'previous'>>) {
  if (!save?.state?.delta?.length) throw new Error('not a SugarCube save');
  const entry = save.state.delta[Math.min(save.state.index ?? 0, save.state.delta.length - 1)];
  if (!passages.has(entry.title)) throw new Error(`saved passage "${entry.title}" no longer exists`);
  resetVars(entry.variables as Record<string, any>);
  runtime.visits = new Map(extra?.visits ?? [[entry.title, 1]]);
  runtime.turns = extra?.turns ?? 1;
  runtime.previous = extra?.previous ?? '';
  nav.play(entry.title, { restoring: true });
}

/** Accepts either a SugarCube `.save` file (LZ base64) or plain JSON of the same shape. */
export function importSaveText(text: string) {
  const t = text.trim();
  const json = t.startsWith('{') ? t : LZString.decompressFromBase64(t);
  if (!json) throw new Error('could not decompress save file');
  applySave(revive(json));
}
export const exportSaveText = () => LZString.compressToBase64(stringify(makeSave()));

export function saveToSlot(slot: number, title = `Save ${slot + 1}`) {
  const s: Slot = { title, date: Date.now(), payload: stringify(makeSave()), turns: runtime.turns, visits: [...runtime.visits], previous: runtime.previous };
  localStorage.setItem(KEY + slot, JSON.stringify(s));
}
const readSlot = (i: number): Slot | null => {
  try { return JSON.parse(localStorage.getItem(KEY + i) ?? 'null'); } catch { return null; }
};
export function loadSlot(i: number) {
  const s = readSlot(i);
  if (!s) throw new Error('empty slot');
  applySave(revive(s.payload), s);
}
export function restartGame() {
  if (confirm('Restart the game? Unsaved progress will be lost.')) location.reload();
}

export function openSavesDialog() {
  Dialog.setup('Saves', 'saves');
  const body = Dialog.body();
  const btn = (label: string, fn: () => void) => Object.assign(document.createElement('button'), { textContent: label, onclick: fn });
  const render = () => {
    body.replaceChildren();
    const table = document.createElement('div');
    for (let i = 0; i < SLOTS; i++) {
      const d = readSlot(i);
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:8px;align-items:center;margin:4px 0';
      const lbl = document.createElement('span');
      lbl.style.flex = '1';
      lbl.textContent = `${i + 1}. ${d ? `${d.title} — ${new Date(d.date).toLocaleString()}` : '(empty)'}`;
      row.append(lbl, btn('Save', () => { saveToSlot(i); render(); }));
      if (d) row.append(btn('Load', () => { Dialog.close(); loadSlot(i); }), btn('Delete', () => { localStorage.removeItem(KEY + i); render(); }));
      table.append(row);
    }
    const tools = document.createElement('div');
    tools.style.marginTop = '12px';
    tools.append(
      btn('Save to disk', () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([exportSaveText()], { type: 'text/plain' }));
        a.download = `slavemasters-of-haalu-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '')}.save`;
        a.click();
      }),
      btn('Load from disk', () => {
        const inp = Object.assign(document.createElement('input'), { type: 'file', accept: '.save,.json,.txt' });
        inp.onchange = async () => {
          const f = inp.files?.[0];
          if (!f) return;
          try { const text = await f.text(); Dialog.close(); importSaveText(text); } catch (e) { alert('Could not load save: ' + (e as Error).message); }
        };
        inp.click();
      })
    );
    body.append(table, tools);
  };
  render();
  Dialog.open();
}

(window as any).__mor = Object.assign((window as any).__mor ?? {}, { importSaveText, exportSaveText });
