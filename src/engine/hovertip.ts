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
  let box: DOMRect | null = null;
  let p: HTMLElement | null = parent;
  while (p && p.parentElement && p.parentElement !== document.documentElement) {
    const z = getComputedStyle(p.parentElement).zIndex;
    if (z !== 'auto' && parseInt(z, 10) > 0) { box = parent.getBoundingClientRect(); break; }
    p = p.parentElement;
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
