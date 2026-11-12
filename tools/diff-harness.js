// Browser-side harness for differential testing. Load it (eval) in BOTH the original SugarCube page and the
// React port, then call __h.run(kind, saveJson, names) -> [{n,f,h,l}] and __h.get(kind, saveJson, name) -> normalized DOM string.
(() => {
  const mulberry = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const reviveVal = (_k, v) => {
    if (Array.isArray(v) && v.length === 2 && typeof v[0] === 'string' && v[0].startsWith('(revive:')) {
      if (v[0] === '(revive:date)') return new Date(v[1]);
      if (v[0] === '(revive:set)') return new Set(v[1]);
      if (v[0] === '(revive:map)') return new Map(v[1]);
      return v[1] === 'NaN' ? NaN : undefined;
    }
    return v;
  };
  const ser = (n) => {
    if (n.nodeType === 3) { const t = n.textContent.replace(/\s+/g, ' '); return t.trim() ? t.trim() + '\u0001' : ''; }
    if (n.nodeType !== 1) return '';
    const hb = n.classList.contains('hoverBox');
    const attrs = [...n.attributes].filter((a) => !(a.name === 'onmouseenter' || (hb && a.name === 'style') || (a.name === 'id' && /^hoverTip/.test(a.value)) || a.name === 'data-src' || a.name === 'loading'))
      .map((a) => a.name === 'style' ? 'style=' + a.value.split(';').map((x) => x.trim()).filter((x) => x && !/^transition/.test(x)).sort().join(';') : a.name === 'class' ? 'class=' + a.value.split(/\s+/).filter(Boolean).sort().join(' ') : a.name + '=' + a.value.replace(/\s+/g, ' ')).sort();
    let kids = ''; n.childNodes.forEach((c) => (kids += ser(c)));
    return `<${n.tagName.toLowerCase()} ${attrs.join(' ')}>${kids}</>`;
  };
  const hash = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); };
  const api = (kind) => kind === 'orig'
    ? { vars: () => SugarCube.State.variables, play: (n) => SugarCube.Engine.play(n), cur: () => SugarCube.State.passage, close: () => SugarCube.Dialog.close() }
    : { vars: () => __mor.S.v, play: (n) => __mor.play(n), cur: () => __mor.runtime.current, close: () => document.getElementById('ui-dialog-close')?.click() };
  const reset = (a, json) => {
    const vars = JSON.parse(json, reviveVal).state.delta[0].variables;
    const cur = a.vars();
    if (cur === undefined) return;
    Object.keys(cur).forEach((k) => delete cur[k]);
    Object.assign(cur, vars);
  };
  const one = async (kind, json, name) => {
    const a = api(kind);
    reset(a, json);
    Math.random = mulberry(12345);
    try { a.play(name); } catch (e) { return { n: name, f: 'THROW ' + e.message, h: '', l: 0, s: '' }; }
    await new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); }); // yield without timers (hidden tabs throttle them)
    const root = document.getElementById('passages'); root.normalize();
    const s = [...root.firstElementChild.childNodes].map(ser).join('');
    try { a.close(); } catch (e) { /* ignore */ }
    return { n: name, f: a.cur(), h: hash(s), l: s.length, e: root.querySelector('.error-view') ? 1 : 0, s };
  };
  const RELAY = 'http://127.0.0.1:8082/';
  window.__bg = (kind, sv) => {
    // fire-and-forget: results are posted to the relay as res-<kind>-<sv>-<offset>, then done-<kind>-<sv>
    (async () => {
      const json = await (await fetch(RELAY + 'sv-' + sv)).text();
      const names = await (await fetch(RELAY + 'names')).json();
      for (let a = 0; a < names.length; a += 120) {
        const res = await window.__h.run(kind, json, names.slice(a, a + 120));
        await fetch(`${RELAY}res-${kind}-${sv}-${a}`, { method: 'POST', body: JSON.stringify(res) });
      }
      await fetch(`${RELAY}done-${kind}-${sv}`, { method: 'POST', body: 'done' });
    })();
    return 'started';
  };
  // Random-walk bot (port only): clicks real links/buttons from a save for N steps and reports engine errors with the path that led there.
  window.__fuzz = async (json, steps, seed) => {
    const rnd = mulberry(seed);
    Math.random = mulberry(seed + 1);
    window.confirm = () => false; window.alert = () => {};
    if (!window.__stOrig) window.__stOrig = window.setTimeout;
    window.setTimeout = (f, d, ...a) => { const c = new MessageChannel(); c.port1.onmessage = () => f(...a); c.port2.postMessage(0); return 0; };
    const yieldNow = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); });
    const save = JSON.parse(json, reviveVal).state.delta[0];
    const S = __mor.S; Object.keys(S.v).forEach((k) => delete S.v[k]); Object.assign(S.v, save.variables);
    __mor.runtime.errors.length = 0;
    __mor.play(save.title);
    await yieldNow();
    let sameFor = 0; const clicks = new Map(); const trail = [save.title]; const buckets = {}; const visited = new Set([save.title]); let stuck = 0, errSeen = 0;
    for (let i = 0; i < steps; i++) {
      document.getElementById('ui-dialog-close')?.click();
      const cands = [...document.querySelectorAll('#passages a:not(.link-external), #passages button')];
      if (!cands.length) { stuck++; __mor.play('Home'); await yieldNow(); trail.push('Home*'); continue; }
      // novelty-seeking: prefer the least-clicked control (keyed by passage + label + image) so the walk explores widely
      const sig = (e) => (e.dataset?.passage || '') + '|' + (e.textContent || '').trim().slice(0, 30) + '|' + (e.querySelector?.('img')?.getAttribute('src') || '') + '|' + __mor.runtime.current;
      let best = Infinity, pool = [];
      const nav = cands.filter((c) => c.dataset?.passage && c.dataset.passage !== __mor.runtime.current);
      const fresh = nav.filter((c) => !visited.has(c.dataset.passage));
      sameFor = trail.length > 1 && trail[trail.length - 1] === trail[trail.length - 2] ? sameFor + 1 : 0;
      if (fresh.length && rnd() < 0.7) { cands.length = 0; cands.push(...fresh); }
      else if (sameFor >= 5) { if (nav.length) { cands.length = 0; cands.push(...nav); } else { __mor.play('Home'); await yieldNow(); trail.push('Home*'); sameFor = 0; continue; } }
      for (const c of cands) { const n = clicks.get(sig(c)) || 0; if (n < best) { best = n; pool = [c]; } else if (n === best) pool.push(c); }
      const el = pool[Math.floor(rnd() * pool.length)];
      clicks.set(sig(el), (clicks.get(sig(el)) || 0) + 1);
      try { el.click(); } catch (e) { __mor.runtime.errors.push('CLICK THROW ' + e.message); }
      await yieldNow(); await yieldNow();
      trail.push(__mor.runtime.current); visited.add(__mor.runtime.current);
      window.__onStep?.(__mor.runtime.current);
      const errs = __mor.runtime.errors;
      for (; errSeen < errs.length; errSeen++) {
        const e = errs[errSeen]; if (/unclosed|missing <</.test(e)) continue;
        const key = e.replace(/line \d+/, 'line N').replace(/\d+/g, 'N').slice(0, 160);
        (buckets[key] ||= { count: 0, trail: trail.slice(-5).join(' > '), ex: e.slice(0, 200) }).count++;
      }
      if (errs.length > 400) { errs.splice(0, 200); errSeen = Math.max(0, errSeen - 200); }
    }
    return { visited: visited.size, stuck, trail: trail.slice(0, 70).join(' > '), errors: Object.values(buckets).sort((a, b) => b.count - a.count).slice(0, 25) };
  };
  window.__h = {
    run: async (kind, json, names) => { const out = []; for (const n of names) { const r = await one(kind, json, n); delete r.s; out.push(r); } return out; },
    vars: async (kind, json, name) => { await one(kind, json, name); return JSON.stringify(api(kind).vars(), (k, v) => (typeof v === 'number' && !Number.isFinite(v) ? String(v) : v)); },
    get: async (kind, json, name) => (await one(kind, json, name)).s,
  };
})();
