// One open spy item (a warning to counter, an operation, leverage): what it is, the time left, and your choices.
import { el, html, link, s } from '../../api';
import { daysLeftOf, findOp, opActions } from '../../lib/spy-reports';
import { net } from '../../lib/spy';
import { spyBanner } from '../../lib/spy-art';

export const meta = { name: 'SpyOp', tags: ['gray', 'no-transition'] };

export default function p_SpyOp() {
  const n = net();
  const op = findOp(n.view);
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        // left page: what it is
        el('div', { class: 'slavesides' }, () => {
          html(
            `<div class="paddstory2"> <div class="headsign">${op ? op.type.toUpperCase() : 'SPY NETWORK'}</div> </div><br>`,
          );
          el('div', { class: 'padd20left tex14px left', style: 'padding-right:20px' }, () => {
            if (!op) {
              html('<em>Nothing is waiting here any more.</em>');
              return;
            }
            spyBanner(op.target, op.id); // flavour picture of the place (public/Pics/Spy)
            const left = daysLeftOf(op);
            html(
              `<strong>${op.title}</strong><br><em>${left} day${left === 1 ? '' : 's'} left</em><br><br>${op.text}<br><br>`,
            );
            if (op.step === 'combat') html('<em>Your ambush is set; their guards are waiting.</em>');
          });
        });
        // right page: your choices
        el('div', { class: 'slavesides' }, () => {
          html('<div class="paddstory2"> <div class="headsign">YOUR OPTIONS</div> </div><br>');
          el('div', { class: 'padd20left tex14px left' }, () => {
            if (s.spymsg) {
              html(`<div class="red"><strong>${s.spymsg}</strong></div><br>`);
              delete s.spymsg;
            }
            if (op) {
              for (const a of opActions(op)) {
                el('div', { class: 'padd10left', style: 'margin-bottom:12px' }, () => {
                  link(a.label, a.goto ?? 'SpyOp', () => {
                    s.spymsg = a.run();
                  });
                  html(`<br><span class="tex12px"><em>${a.hint}</em></span>`);
                });
              }
            }
          });
          el('div', { class: 'lowbottom ulsmall padd20left' }, () => {
            link('Return', 'SpyNetwork');
          });
        });
      });
    });
  });
}
