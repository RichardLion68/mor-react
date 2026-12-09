// Flavour pictures for the spy network (see docs/spy-art.md): public/Pics/Spy/<place>/<n>.jpg.
// Which pictures exist is listed in spy-art.gen.ts (run `npm run spy:art` after adding some).
// A report's picture is picked from its place's pictures using the report's id, so it never changes for that report.
// A place with no pictures falls back to the `general` folder, and with none there either nothing is shown.
import { el, html, s } from '../api';
import { SPY_ART_COUNTS } from './spy-art.gen';

/** Path of the picture for a place and a seed (a report or operation id), relative to the pictures folder, or null. */
export function spyArt(place: string | undefined, seed: number): string | null {
  const folder = place && SPY_ART_COUNTS[place] > 0 ? place : SPY_ART_COUNTS.general > 0 ? 'general' : null;
  if (!folder) return null;
  const count = SPY_ART_COUNTS[folder];
  const n = (Math.imul(Math.max(1, Math.floor(seed)), 2654435761) >>> 0) % count;
  return `Spy/${folder}/${n + 1}.jpg`;
}

// If a picture file has been deleted since the table was made, hide the broken image instead of showing an error icon.
const hideIfBroken = `onerror="this.style.display='none'"`;

/** A picture banner for the top of a report page. Draws nothing when there is no picture. */
export function spyBanner(place: string | undefined, seed: number) {
  const path = spyArt(place, seed);
  if (!path) return;
  html(
    `<div style="margin:0 20px 10px 0"><img src="${s.imgpath}${path}" ${hideIfBroken} ` +
      'style="display:block;width:100%;max-height:340px;object-fit:cover;border:2px solid #5b1f1f;border-radius:2px;box-shadow:2px 2px 4px rgba(0,0,0,.35)"></div>',
  );
}

/**
 * A small thumbnail; hovering it shows the full picture in the middle of the screen (CSS in story.css: .spythumb).
 * A fixed overlay is used rather than a hover tip because the report list scrolls and would clip a tip. Draws nothing when there is no picture.
 */
export function spyThumb(place: string | undefined, seed: number) {
  const path = spyArt(place, seed);
  if (!path) return;
  const src = `${s.imgpath}${path}`;
  el('div', { class: 'spythumb' }, () => {
    html(`<img class="spysmall" src="${src}" ${hideIfBroken}><img class="spyfull" src="${src}">`);
  });
}
