// Modal dialog (replacement for SugarCube's Dialog API, same DOM ids so the original CSS applies).
import { bus } from './runtime';
import { wikify, newCtx, Ctx } from './render';

let overlay: HTMLElement, dialog: HTMLElement, title: HTMLElement, bodyEl: HTMLElement;
let built = false;
function build() {
  if (built) return;
  built = true;
  overlay = Object.assign(document.createElement('div'), { id: 'ui-overlay', className: 'ui-close' });
  dialog = Object.assign(document.createElement('div'), { id: 'ui-dialog' });
  const bar = Object.assign(document.createElement('div'), { id: 'ui-dialog-titlebar' });
  title = Object.assign(document.createElement('h1'), { id: 'ui-dialog-title' });
  const close = Object.assign(document.createElement('button'), { id: 'ui-dialog-close', className: 'ui-close', textContent: '×' });
  bodyEl = Object.assign(document.createElement('div'), { id: 'ui-dialog-body' });
  bar.append(title, close);
  dialog.append(bar, bodyEl);
  document.body.append(overlay, dialog);
  overlay.addEventListener('click', () => Dialog.close());
  close.addEventListener('click', () => Dialog.close());
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && Dialog.isOpen()) Dialog.close(); });
  window.addEventListener('resize', () => Dialog.isOpen() && layout());
}
function layout() {
  const bar = dialog.firstElementChild as HTMLElement;
  bodyEl.style.height = 'auto';
  dialog.style.height = 'auto';
  dialog.style.left = '0px';
  const maxH = window.innerHeight - 100;
  const want = bar.offsetHeight + bodyEl.scrollHeight + 4;
  dialog.style.height = Math.min(want, maxH) + 'px';
  bodyEl.style.height = '';
  dialog.style.left = Math.max(0, Math.round((window.innerWidth - dialog.offsetWidth) / 2)) + 'px';
}

export const Dialog = {
  setup(t = '', classes = '') {
    build();
    title.textContent = t;
    bodyEl.replaceChildren();
    dialog.className = (dialog.classList.contains('open') ? 'open ' : '') + classes;
    return Dialog;
  },
  body() { build(); return bodyEl; },
  wiki(text: string, ctx: Ctx = newCtx()) { build(); wikify(text, bodyEl, ctx); return Dialog; },
  append(...n: Node[]) { build(); bodyEl.append(...n); return Dialog; },
  open() {
    build();
    overlay.classList.add('open');
    dialog.classList.add('open');
    document.documentElement.setAttribute('data-dialog', '');
    layout();
    requestAnimationFrame(layout);
    bus.trigger('dialogopened');
    return Dialog;
  },
  close() {
    if (!built) return Dialog;
    overlay.classList.remove('open');
    dialog.classList.remove('open');
    document.documentElement.removeAttribute('data-dialog');
    bodyEl.replaceChildren();
    bus.trigger('dialogclosed');
    return Dialog;
  },
  isOpen: () => built && dialog.classList.contains('open'),
};
