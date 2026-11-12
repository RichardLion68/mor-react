// <<hovertip "text" [maxWidth]>>content<</hovertip>> — tooltip shown above the content.
import { Node } from './parser';
import { Ctx, renderNodes, wikify } from './render';

let counter = 0;

export function attachHoverTip(out: ParentNode, kids: Node[], tip: string, maxWidth: unknown, ctx: Ctx) {
  buildHoverTip(out, (host) => renderNodes(kids, host, ctx), (box) => wikify(tip, box, ctx), maxWidth);
}

/** Build the tooltip structure; `body` fills the hovered element, `tip` fills the tooltip box. */
export function buildHoverTip(out: ParentNode, body: (host: HTMLElement) => void, tip: (box: HTMLElement) => void, maxWidth: unknown) {
  const id = ++counter;
  const host = document.createElement('span');
  host.id = 'hoverTip' + id;
  host.className = 'hoverTipTxt hoverTip';
  host.tabIndex = 0;
  body(host);
  const box = document.createElement('span');
  box.id = 'hoverTipTxt' + id;
  box.className = 'hoverBox hoverTail';
  const mw = parseInt(String(maxWidth), 10);
  if (!isNaN(mw)) box.style.maxWidth = mw + 'px';
  tip(box);
  host.appendChild(box);
  const reposition = () => position(host, box);
  host.addEventListener('mouseenter', reposition);
  host.addEventListener('focus', reposition);
  out.appendChild(host);
}

/** Port of the original UpdateHoverTipTxt(): keeps the tooltip inside the viewport and any dialog box. */
function position(parent: HTMLElement, el: HTMLElement) {
  let top = Math.round(-el.offsetHeight - 6);
  let left = Math.round((parent.offsetWidth - el.offsetWidth) / 2);
  el.style.top = top + 'px';
  el.style.left = left + 'px';
  // Only containers stacked above the tooltip itself (dialogs) constrain it. `walk` is the child of that container,
  // exactly like the original script (it re-assigned `parent` while climbing), so the tooltip stays inside the dialog.
  let box: DOMRect | null = null;
  const tipZ = parseInt(getComputedStyle(el).zIndex, 10) || 0;
  let walk: HTMLElement = parent;
  while (walk.parentElement && walk.parentElement !== document.documentElement) {
    const z = getComputedStyle(walk.parentElement).zIndex;
    if (z !== 'auto' && parseInt(z, 10) > tipZ) { box = walk.getBoundingClientRect(); break; }
    walk = walk.parentElement;
  }
  let r = el.getBoundingClientRect();
  if (r.top > innerHeight - r.height - 10) top -= r.top - (innerHeight - r.height - 10);
  if (r.top < 4) top -= r.top - 4;
  if (r.left > innerWidth - r.width - 26) left -= r.left - (innerWidth - r.width - 26);
  if (r.left < 4) left -= r.left - 4;
  el.style.top = Math.round(top) + 'px';
  el.style.left = Math.round(left) + 'px';
  if (box) {
    r = el.getBoundingClientRect();
    if (r.top > box.bottom - r.height - 10) top -= r.top - (box.bottom - r.height - 10);
    if (r.top < box.top + 4) top -= r.top - (box.top + 4);
    if (r.left > box.right - r.width - 26) left -= r.left - (box.right - r.width - 26);
    if (r.left < box.left + 4) left -= r.left - box.left - 4;
    el.style.top = Math.round(top) + 'px';
    el.style.left = Math.round(left) + 'px';
  }
}
