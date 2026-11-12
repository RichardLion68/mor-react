// <<cacheaudio>>, <<audio>>, <<masteraudio>> on top of HTMLAudioElement.
import { MacroFn, evalArgs } from './render';

const tracks = new Map<string, HTMLAudioElement>();
const master = { volume: 1, muted: false };
const ACTIONS = new Set(['play', 'pause', 'stop', 'loop', 'unloop', 'volume', 'mute', 'unmute', 'fadein', 'fadeout', 'fadeto', 'fadeoverto', 'time', 'goto', 'skip']);

export const cacheAudio: MacroFn = (m) => cacheAudioCore(evalArgs(m.args));
export function cacheAudioCore(a: any[]) {
  const id = String(a[0]);
  const el = new Audio();
  el.preload = 'none';
  el.src = String(a[1]);
  (el as any)._base = 1;
  tracks.set(id, el);
}
const applyVol = (el: HTMLAudioElement, v: number) => {
  (el as any)._base = v;
  el.volume = Math.min(1, Math.max(0, v * master.volume));
};
const fade = (el: HTMLAudioElement, from: number, to: number, secs: number, after?: () => void) => {
  const steps = Math.max(1, Math.round(secs * 20));
  let i = 0;
  const t = setInterval(() => {
    i++;
    applyVol(el, from + ((to - from) * i) / steps);
    if (i >= steps) { clearInterval(t); after?.(); }
  }, 50);
};

export const audioMacro: MacroFn = (m) => audioCore(evalArgs(m.args));
export function audioCore(a: any[]) {
  const ids: string[] = [];
  let i = 0;
  while (i < a.length && !(typeof a[i] === 'string' && ACTIONS.has(a[i]))) ids.push(String(a[i++]));
  const list: HTMLAudioElement[] = [];
  for (const id of ids) {
    if (id === ':all' || id === ':playing') { tracks.forEach((t) => (id === ':all' || !t.paused) && list.push(t)); continue; }
    const t = tracks.get(id);
    if (t) list.push(t);
    else console.warn(`<<audio>>: unknown track "${id}"`);
  }
  let willPlay = false;
  for (; i < a.length; i++) {
    const act = a[i];
    switch (act) {
      case 'volume': list.forEach((t) => applyVol(t, Number(a[++i]))); i += 0; break;
      case 'loop': list.forEach((t) => (t.loop = true)); break;
      case 'unloop': list.forEach((t) => (t.loop = false)); break;
      case 'mute': list.forEach((t) => (t.muted = true)); break;
      case 'unmute': list.forEach((t) => (t.muted = false)); break;
      case 'play': willPlay = true; break;
      case 'pause': list.forEach((t) => t.pause()); break;
      case 'stop': list.forEach((t) => { t.pause(); t.currentTime = 0; }); break;
      case 'time': list.forEach((t) => (t.currentTime = Number(a[++i]))); break;
      case 'fadeoverto': { const secs = Number(a[++i]); const to = Number(a[++i]); list.forEach((t) => fade(t, (t as any)._base ?? 1, to, secs, to === 0 ? () => { t.pause(); t.currentTime = 0; } : undefined)); break; }
      case 'fadein': list.forEach((t) => { applyVol(t, 0); t.play().catch(() => {}); fade(t, 0, 1, 5); }); break;
      case 'fadeout': list.forEach((t) => fade(t, (t as any)._base ?? 1, 0, 5, () => { t.pause(); t.currentTime = 0; })); break;
      default: break;
    }
  }
  if (willPlay) list.forEach((t) => { if (t.currentTime > 0 && t.ended) t.currentTime = 0; t.play().catch(() => { /* blocked until user gesture */ }); });
}

export const masterAudio: MacroFn = (m) => masterAudioCore(evalArgs(m.args));
export function masterAudioCore(a: any[]) {
  for (let i = 0; i < a.length; i++) {
    if (a[i] === 'volume') {
      master.volume = Math.min(1, Math.max(0, Number(a[++i])));
      tracks.forEach((t) => applyVol(t, (t as any)._base ?? 1));
    } else if (a[i] === 'mute') { master.muted = true; tracks.forEach((t) => (t.muted = true)); }
    else if (a[i] === 'unmute') { master.muted = false; tracks.forEach((t) => (t.muted = false)); }
    else if (a[i] === 'stop') tracks.forEach((t) => { t.pause(); t.currentTime = 0; });
  }
}
export const audioTracks = tracks;

// ---------- playlists: <<createplaylist>> ... <<track "id">> ... <</createplaylist>> and <<playlist "name" actions>> ----------
interface Playlist { ids: string[]; idx: number; loop: boolean; shuffle: boolean; volume: number; playing: boolean }
const playlists = new Map<string, Playlist>();

export const createPlaylist: MacroFn = (m) =>
  createPlaylistCore(String(evalArgs(m.args)[0]), m.clauses.filter((c) => c.name === 'track').map((c) => String(evalArgs(c.args)[0])));
export function createPlaylistCore(name: string, ids: string[]) {
  playlists.set(name, { ids, idx: 0, loop: false, shuffle: false, volume: 1, playing: false });
}

function playCurrent(pl: Playlist) {
  const el = tracks.get(pl.ids[pl.idx]);
  if (!el) return;
  applyVol(el, pl.volume);
  el.loop = false;
  el.onended = () => {
    if (!pl.playing) return;
    pl.idx = pl.shuffle ? Math.floor(Math.random() * pl.ids.length) : pl.idx + 1;
    if (pl.idx >= pl.ids.length) {
      if (!pl.loop) { pl.playing = false; pl.idx = 0; return; }
      pl.idx = 0;
    }
    playCurrent(pl);
  };
  el.play().catch(() => { /* blocked until user gesture */ });
}

export const playlistMacro: MacroFn = (m) => playlistCore(evalArgs(m.args));
export function playlistCore(a: any[]) {
  const pl = playlists.get(String(a[0]));
  if (!pl) throw new Error(`playlist "${a[0]}" does not exist`);
  let doPlay = false;
  for (let i = 1; i < a.length; i++) {
    switch (a[i]) {
      case 'loop': pl.loop = true; break;
      case 'unloop': pl.loop = false; break;
      case 'shuffle': pl.shuffle = true; break;
      case 'unshuffle': pl.shuffle = false; break;
      case 'volume': pl.volume = Number(a[++i]); { const el = tracks.get(pl.ids[pl.idx]); if (el) applyVol(el, pl.volume); } break;
      case 'play': doPlay = true; break;
      case 'pause': pl.playing = false; tracks.get(pl.ids[pl.idx])?.pause(); break;
      case 'stop': pl.playing = false; { const el = tracks.get(pl.ids[pl.idx]); if (el) { el.pause(); el.currentTime = 0; } } pl.idx = 0; break;
      case 'skip': pl.idx = (pl.idx + 1) % pl.ids.length; if (pl.playing) playCurrent(pl); break;
      default: break;
    }
  }
  if (doPlay) { pl.playing = true; playCurrent(pl); }
}
