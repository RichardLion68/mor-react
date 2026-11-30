// Where the ambush on a rival's cargo ends (the destination of the travel-ambush combat when you win).
import { el, html, link, s } from '../../api';
import { finishIntercept } from '../../lib/spy-reports';

export const meta = { name: 'SpyCargoOutcome', tags: ['gray'] };

export default function p_SpyCargoOutcome() {
  const r = finishIntercept();
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'padd20left tex14px left' }, () => {
        html(`<br><div class="headsign">AMBUSH</div><br><br>${r.text}<br><br>`);
        link('Continue', 'SpyNetwork', () => {
          s.action = 0;
        });
      });
    });
  });
}
