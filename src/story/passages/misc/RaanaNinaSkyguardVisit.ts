// Migrated from Twine passage "RaanaNinaSkyguardVisit" (tags: nobr gray).
import { el, html, link, s, setup, text } from '../../api';

export const meta = { name: 'RaanaNinaSkyguardVisit', tags: ['nobr', 'gray'] };

export default function p_RaanaNinaSkyguardVisit() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-occupied-layout' }, () => {
        el('div', { class: 'raana-occupied-left' }, () => {
          html('<center><h3>- A FAMILIAR FACE -</h3></center><hr>');
          if (s.raanaNinaSkyguardExitPending === true && setup.raanaNinaSkyguardDueV1640()) {
            text(' ');
            setup.raanaNinaSkyguardCompleteV1640();
            html(
              ' As you leave your house, you see Nina waiting outside. She recognizes you immediately and thanks you for helping her when the Skyguard took her into their care.<br>' +
                '<br>' +
                " She explains that she and her uncle have rebuilt the family's merchant business. Trade has been going well, and she wants to share some of its profits with the person who helped her start over.<br>" +
                '<br><div class="green">Permanent income: +$200 per day.</div><br>',
            );
            link('Continue', 'Red');
            text(' ');
          } else {
            text(' ');
            delete s.raanaNinaSkyguardExitPending;
            text(' ');
            link('Continue', 'Red');
            text(' ');
          }
        });
        html('<div class="raana-occupied-right"></div>');
      });
    });
  });
}
