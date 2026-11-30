// SugarCube built-in macros and this game's custom macros (hovertip, meters, dialogs, ...).
import {
  defineMacro, renderNodes, evalArgs, evalExpr, execStmt, parseText, passageText, withShadow, wikify, nav,
  runDeferred, ariaClick, markImageLink, splitTop, toText, printValue, slugify, parseLinkMarkup, env, setup, Ctx, MacroNode, newCtx, parsePassage,
} from './render';
import { S, runtime, passages, GotoSignal, BreakSignal, ContinueSignal, fromCssTime, bus } from './runtime';
import { tokenizeArgs } from './expr';
import { Dialog } from './dialog';
import { audioMacro, cacheAudio, masterAudio, createPlaylist, playlistMacro } from './audio';
import { meterMacros } from './meter';
import { attachHoverTip } from './hovertip';

const frag = () => document.createDocumentFragment();
const when = (ctx: Ctx, fn: () => void, label: string) => {
  const token = runtime.token;
  return () => { if (token === runtime.token) runDeferred(() => withShadow(ctx, fn), label); };
};

// ---------- logic ----------
defineMacro('if', (m, out, ctx) => {
  if (evalExpr(m.args)) return renderNodes(m.kids, out, ctx);
  for (const c of m.clauses) {
    if (c.name === 'else') return renderNodes(c.kids, out, ctx);
    if (c.name === 'elseif' && evalExpr(c.args)) return renderNodes(c.kids, out, ctx);
  }
});
defineMacro('set', (m) => { execStmt(m.args); });
defineMacro('run', (m) => { execStmt(m.args); });
defineMacro('unset', (m) => {
  for (const v of splitTop(m.args)) execStmt(`delete ${v}`);
});
// <<print>> / <<=>> wikify their output; <<->> escapes it (as SugarCube does)
defineMacro(['print', '='], (m, out, ctx) => printValue(out, evalExpr(m.args), ctx));
defineMacro('-', (m, out, ctx) => printValue(out, evalExpr(m.args), ctx, '', true));
defineMacro('nobr', (m, out, ctx) => renderNodes(m.kids, out, ctx));
defineMacro('capture', (m, out, ctx) => {
  const shadow: Record<string, any> = { ...(ctx.shadow ?? {}) };
  for (const n of splitTop(m.args)) {
    const mm = /^([$_])([A-Za-z_]\w*)$/.exec(n.trim());
    if (mm && mm[1] === '_') shadow[mm[2]] = S.t[mm[2]];
    else if (mm) shadow['$' + mm[2]] = S.v[mm[2]]; // story vars are not shadowed
  }
  const c2: Ctx = { shadow };
  renderNodes(m.kids, out, c2);
});
defineMacro('switch', (m, out, ctx) => {
  const val = evalExpr(m.args);
  let matched = false;
  for (const c of m.clauses) {
    if (c.name === 'case') {
      const vals = evalArgs(c.args);
      if (vals.some((v) => v === val)) { renderNodes(c.kids, out, ctx); matched = true; break; }
    }
  }
  if (!matched) { const d = m.clauses.find((c) => c.name === 'default'); if (d) renderNodes(d.kids, out, ctx); }
});
defineMacro('break', () => { throw new BreakSignal(); });
defineMacro('continue', () => { throw new ContinueSignal(); });
defineMacro('for', (m, out, ctx) => {
  const run = () => {
    try { renderNodes(m.kids, out, ctx); } catch (e) {
      if (e instanceof ContinueSignal) return;
      throw e;
    }
  };
  const loop = (body: () => void) => { try { body(); } catch (e) { if (!(e instanceof BreakSignal)) throw e; } };
  const rm = /^(?:(_\w+)\s*,\s*)?(_\w+)\s+range\s+([\s\S]+)$/.exec(m.args.trim());
  if (rm) {
    const coll = evalExpr(rm[3]);
    const items: [any, any][] = Array.isArray(coll)
      ? coll.map((v, i) => [i, v])
      : coll instanceof Map ? [...coll.entries()]
      : coll && typeof coll === 'object' ? Object.entries(coll)
      : typeof coll === 'string' ? [...coll].map((v, i) => [i, v]) : [];
    loop(() => {
      for (const [k, v] of items) {
        if (rm[1]) S.t[rm[1].slice(1)] = k;
        S.t[rm[2].slice(1)] = v;
        run();
      }
    });
    return;
  }
  const parts = m.args.split(';');
  if (parts.length === 3) {
    if (parts[0].trim()) execStmt(parts[0]);
    loop(() => {
      let guard = 0;
      while ((parts[1].trim() ? evalExpr(parts[1]) : true) && guard++ < 100000) {
        run();
        if (parts[2].trim()) execStmt(parts[2]);
      }
    });
    return;
  }
  const cond = parts[0].trim();
  loop(() => { let guard = 0; while (evalExpr(cond) && guard++ < 100000) run(); });
});

// ---------- navigation / inclusion ----------
defineMacro('include', (m, out, ctx) => {
  const a = evalArgs(m.args);
  const name = typeof a[0] === 'object' && a[0]?.isLink ? a[0].link : String(a[0]);
  if (!passages.has(name)) throw new Error(`passage "${name}" does not exist`);
  if (a[1]) {
    const el = document.createElement(String(a[1]));
    renderNodes(parsePassage(name), el, ctx);
    out.appendChild(el);
  } else renderNodes(parsePassage(name), out, ctx);
});
defineMacro('goto', (m) => {
  const a = evalArgs(m.args);
  const name = typeof a[0] === 'object' && a[0]?.isLink ? a[0].link : String(a[0]);
  throw new GotoSignal(name);
});

function linkText(a: any[], raw = ''): { text: string; passage?: string; quoted: boolean } {
  const first = a[0];
  const quoted = /^\s*["'`]/.test(raw);
  if (first && typeof first === 'object' && first.isLink) return { text: first.text, passage: first.link, quoted: false };
  return { text: toText(first), passage: a[1] != null ? String(a[1]) : undefined, quoted };
}
defineMacro('link', (m, out, ctx) => {
  const { text, passage, quoted } = linkText(evalArgs(m.args), m.args);
  const el = document.createElement('a');
  el.className = 'link-internal macro-link' + (passage && !passages.has(passage) ? ' link-broken' : '');
  wikify(text, el, ctx);
  markImageLink(el, quoted ? '' : text);
  if (passage) el.setAttribute('data-passage', passage);
  ariaClick(el, (ev) => {
    ev.preventDefault();
    runDeferred(() => {
      withShadow(ctx, () => { if (m.kids.length) renderNodes(m.kids, frag(), ctx); });
      if (passage) nav.play(passage);
    }, 'link');
  }, passage ? 'link' : 'button');
  out.appendChild(el);
});
defineMacro('button', (m, out, ctx) => {
  const { text, passage } = linkText(evalArgs(m.args));
  const b = document.createElement('button');
  b.className = 'macro-button';
  wikify(text, b, ctx);
  b.addEventListener('click', () => runDeferred(() => {
    withShadow(ctx, () => { if (m.kids.length) renderNodes(m.kids, frag(), ctx); });
    if (passage) nav.play(passage);
  }, 'button'));
  out.appendChild(b);
});
defineMacro('linkreplace', (m, out, ctx) => {
  const a = evalArgs(m.args);
  const el = document.createElement('a');
  el.className = 'link-internal macro-linkreplace';
  wikify(toText(a[0]), el, ctx);
  // SugarCube keeps an empty insert span after the link; clicking swaps the link for the filled span
  const insert = document.createElement('span');
  insert.className = 'macro-linkreplace-insert' + (a.slice(1).some((x) => x === 't8n' || x === 'transition') ? ' macro-linkreplace-in' : '');
  ariaClick(el, (ev) => {
    ev.preventDefault();
    runDeferred(() => {
      withShadow(ctx, () => renderNodes(m.kids, insert, ctx));
      el.remove();
    }, 'linkreplace');
  });
  out.append(el, insert);
});
const targetOp = (mode: 'replace' | 'append' | 'prepend') => (m: MacroNode, _out: ParentNode, ctx: Ctx) => {
  const sel = String(evalArgs(m.args)[0]);
  const targets = document.querySelectorAll(sel);
  if (!targets.length) throw new Error(`no elements matched "${sel}"`);
  targets.forEach((t) => {
    const f = frag();
    renderNodes(m.kids, f, ctx);
    if (mode === 'replace') t.replaceChildren(f);
    else if (mode === 'append') t.append(f);
    else t.prepend(f);
  });
};
defineMacro('replace', targetOp('replace'));
defineMacro('append', targetOp('append'));
defineMacro('prepend', targetOp('prepend'));

defineMacro('timed', (m, out, ctx) => {
  const container = document.createElement('span');
  container.className = 'macro-timed';
  out.appendChild(container);
  const segs = [{ delay: fromCssTime(evalArgs(m.args)[0]), kids: m.kids }, ...m.clauses.filter((c) => c.name === 'next').map((c) => ({ delay: c.args ? fromCssTime(evalArgs(c.args)[0]) : 0, kids: c.kids }))];
  let acc = 0;
  segs.forEach((seg, i) => {
    acc += seg.delay || (i > 0 ? segs[0].delay : 0);
    setTimeout(when(ctx, () => {
      const ins = document.createElement('span');
      ins.className = 'macro-timed-insert';
      renderNodes(seg.kids, ins, ctx);
      container.appendChild(ins);
    }, 'timed'), acc);
  });
});
defineMacro('fadein', (m, out, ctx) => {
  const a = evalArgs(m.args);
  const time = fromCssTime(a[0]);
  const delay = a.length > 1 ? fromCssTime(a[1]) : 0;
  const span = document.createElement('span');
  span.className = 'macro-fadein';
  span.style.opacity = '0';
  renderNodes(m.kids, span, ctx);
  out.appendChild(span);
  setTimeout(() => {
    span.style.transition = `opacity ${time}ms ease-in`;
    span.style.opacity = '1';
  }, Math.max(delay, 20));
});
defineMacro('first', (m, out, ctx) => {
  const visits = (runtime.visits.get(runtime.current) ?? 1) - 1;
  const parts = [m.kids, ...m.clauses.map((c) => c.kids)];
  const span = document.createElement('span');
  span.className = 'macro-first';
  const last = m.clauses[m.clauses.length - 1];
  if (visits < parts.length && !(last?.name === 'finally' && visits >= parts.length - 1)) renderNodes(parts[visits], span, ctx);
  else if (last?.name === 'finally') renderNodes(last.kids, span, ctx);
  out.appendChild(span);
});

// ---------- widgets ----------
defineMacro('widget', (m) => {
  const name = evalArgs(m.args)[0];
  registerWidget(String(name), m.kids);
});
export function registerWidget(name: string, kids: MacroNode['kids']) {
  defineMacro(name, (m, out, ctx) => {
    const oldT = S.t.args, oldV = S.v.args;
    const args = evalArgs(m.args);
    S.t.args = args;
    S.v.args = args; // legacy `$args` form, still used by this game's clock widgets
    try { renderNodes(kids, out, ctx); } finally { S.t.args = oldT; if (oldV === undefined) delete S.v.args; else S.v.args = oldV; }
  });
}

// ---------- script ----------
defineMacro('script', (m) => {
  const fn = new Function('Dialog', 'Story', 'State', 'UI', 'Save', 'Engine', 'setup', '$', 'jQuery', 'Health', 'Stamina', m.raw ?? '');
  fn(env.Dialog, env.Story, env.State, env.UI, env.Save, env.Engine, setup, env.$, env.$, (window as any).Health, (window as any).Stamina);
});

// ---------- form inputs ----------
defineMacro('textbox', (m, out) => {
  const a = evalArgs(m.args);
  const varName = String(a[0]).replace(/^[$_]/, '');
  const store = String(a[0]).startsWith('_') ? S.t : S.v;
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'macro-textbox';
  input.id = input.name = 'textbox-' + slugify(String(a[0]).replace(/^[$_]/, ''));
  input.setAttribute('inputmode', 'text');
  input.tabIndex = 0;
  input.value = toText(a[1] ?? '');
  store[varName] = input.value;
  input.addEventListener('input', () => { store[varName] = input.value; });
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && a[2]) runDeferred(() => nav.play(String(a[2])), 'textbox');
  });
  out.appendChild(input);
});
defineMacro('numberbox', (m, out) => {
  const a = evalArgs(m.args);
  const varName = String(a[0]).replace(/^[$_]/, '');
  const store = String(a[0]).startsWith('_') ? S.t : S.v;
  const input = document.createElement('input');
  input.type = 'number';
  input.className = 'macro-numberbox';
  input.id = input.name = 'numberbox-' + slugify(varName);
  input.setAttribute('inputmode', 'decimal');
  input.tabIndex = 0;
  input.value = String(a[1] ?? 0);
  store[varName] = Number(a[1] ?? 0);
  const sync = () => { store[varName] = Number(input.value); };
  input.addEventListener('input', sync);
  input.addEventListener('change', sync);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && typeof a[2] === 'string' && a[2] !== 'autofocus') runDeferred(() => nav.play(String(a[2])), 'numberbox');
  });
  out.appendChild(input);
});
defineMacro('radiobutton', (m, out) => {
  const a = evalArgs(m.args);
  const varName = String(a[0]).replace(/^[$_]/, '');
  const store = String(a[0]).startsWith('_') ? S.t : S.v;
  const input = document.createElement('input');
  input.type = 'radio';
  input.name = 'radiobutton-' + slugify(String(a[0]));
  input.className = 'macro-radiobutton';
  input.addEventListener('change', () => { store[varName] = a[1]; });
  if (a.includes('checked')) { input.checked = true; store[varName] = a[1]; }
  out.appendChild(input);
});

// ---------- media ----------
defineMacro('video', (m, out) => {
  const a = evalArgs(m.args);
  const v = document.createElement('video');
  v.width = 0;
  v.style.width = String(a[1] ?? '100%');
  v.autoplay = true; v.loop = true; v.muted = true; v.playsInline = true;
  const src = document.createElement('source');
  src.src = String(a[0]);
  v.appendChild(src);
  out.appendChild(v);
});
defineMacro('audio', audioMacro);
defineMacro('cacheaudio', cacheAudio);
defineMacro('masteraudio', masterAudio);
defineMacro('createplaylist', createPlaylist);
defineMacro('playlist', playlistMacro);
defineMacro('track', () => { /* handled by <<createplaylist>> */ });

// ---------- game-specific macros ----------
defineMacro('hovertip', (m, out, ctx) => {
  const a = evalArgs(m.args);
  if (!a.length) return renderNodes(m.kids, out, ctx);
  attachHoverTip(out, m.kids, toText(a[0]), a[1], ctx);
});
defineMacro('dialog', (m, out, ctx) => {
  const a = evalArgs(m.args);
  Dialog.setup(toText(a[0] ?? ''), [...a.slice(1).flat(), 'macro-dialog'].join(' '));
  renderNodes(m.kids, Dialog.body(), ctx);
  const on = m.clauses.find((c) => c.name === 'onopen');
  const off = m.clauses.find((c) => c.name === 'onclose');
  if (on) bus.one('dialogopened', () => renderNodes(on.kids, frag(), ctx));
  if (off) bus.one('dialogclosed', () => renderNodes(off.kids, frag(), ctx));
  Dialog.open();
});
defineMacro('popup', (m) => {
  const a = evalArgs(m.args);
  const name = String(a[0]);
  if (!passages.has(name)) throw new Error(`the passage ${name} does not exist`);
  Dialog.setup(toText(a[1] ?? ''), [...a.slice(2).flat(), 'macro-popup'].join(' '));
  Dialog.wiki(passageText(name));
  Dialog.open();
});
defineMacro('dialogclose', () => Dialog.close());
meterMacros(defineMacro);

// ---------- events / hotkeys ----------
const evNs = 'macro-event';
const docListeners: { type: string; fn: EventListener }[] = [];
defineMacro(['event', 'on', 'one'], (m, _out, ctx) => {
  const a = evalArgs(m.args);
  const type = String(a[0]).replace(/^:/, '');
  const once = a.includes('once') || m.name === 'one';
  const code = m.kids;
  const whichClauses = m.clauses.filter((c) => c.name === 'which');
  const fn = ((e: KeyboardEvent) => {
    const kids = [...code];
    for (const c of whichClauses) { const w = evalArgs(c.args); if (w.includes(e.which) || w.includes(e.keyCode)) kids.push(...c.kids); }
    if (once) document.removeEventListener(type, fn as EventListener);
    runDeferred(() => withShadow(ctx, () => renderNodes(kids, frag(), ctx)), 'event');
  }) as EventListener;
  document.addEventListener(type, fn);
  docListeners.push({ type: type + '.' + evNs, fn });
});
defineMacro('off', (m) => {
  const type = String(evalArgs(m.args)[0]).replace(/^:/, '');
  for (let i = docListeners.length - 1; i >= 0; i--) {
    if (docListeners[i].type.split('.')[0] === type || type === evNs) { document.removeEventListener(docListeners[i].type.split('.')[0], docListeners[i].fn); docListeners.splice(i, 1); }
  }
});
defineMacro('trigger', (m) => { document.dispatchEvent(new Event(String(evalArgs(m.args)[0]))); });
