// Reports image/video/audio files that fail to load (typically a mod that is not installed or only partly extracted).
import { reportError } from './runtime';

export const missingAssets = new Map<string, string>(); // url -> passage where it was first requested

document.addEventListener(
  'error',
  (ev) => {
    const el = ev.target as HTMLElement | null;
    if (!el || !('src' in el)) return;
    const tag = el.tagName;
    if (tag !== 'IMG' && tag !== 'SOURCE' && tag !== 'VIDEO' && tag !== 'AUDIO') return;
    const src = (el as HTMLImageElement).getAttribute('src') ?? '';
    if (!src || missingAssets.has(src)) return;
    missingAssets.set(src, document.body.getAttribute('data-passage') ?? '');
    reportError(`missing file: ${src}`, 'assets');
  },
  true,
);

(window as any).__mor = Object.assign((window as any).__mor ?? {}, { missingAssets });
