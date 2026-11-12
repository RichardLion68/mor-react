// Drag-to-scroll for the world map (`.worldmap` container). Ported from the jQuery handlers added in game version 0.8.5.1.
interface Drag { el: HTMLElement; x: number; y: number; left: number; top: number }
let drag: Drag | null = null;

document.addEventListener('mousedown', (e) => {
  const el = (e.target as HTMLElement | null)?.closest?.('.worldmap') as HTMLElement | null;
  if (!el) return;
  drag = { el, x: e.pageX, y: e.pageY, left: el.scrollLeft, top: el.scrollTop };
  e.preventDefault(); // stops the browser starting an image drag
});
document.addEventListener('mousemove', (e) => {
  if (!drag) return;
  drag.el.scrollLeft = drag.left - (e.pageX - drag.x);
  drag.el.scrollTop = drag.top - (e.pageY - drag.y);
});
document.addEventListener('mouseup', () => { drag = null; });
