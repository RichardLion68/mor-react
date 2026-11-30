// Migrated from Twine passage "RaanaNinaOutcome" (tags: nobr gray).
import { el, html, link, s, text } from '../../api';

export const meta = { name: 'RaanaNinaOutcome', tags: ['nobr', 'gray'] };

export default function p_RaanaNinaOutcome() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-occupied-layout' }, () => {
        el('div', { class: 'raana-occupied-left' }, () => {
          html("<center><h3>- NINA'S FUTURE -</h3></center><hr>");
          if (s.raanaNeighbor.ninaChoice === 'skyguard') {
            html(
              " You entrust Nina to the Republic's Skyguard. The officers arrange for her protection and thank you for rescuing her and helping free Redhaven North.<br>" +
                '<br><div class="green">Republic Standing +5</div>',
            );
          } else if (s.raanaNeighbor.ninaChoice === 'adopt') {
            html(
              ' You bring Nina into your Household as your adopted daughter. For now she has somewhere safe to recover. How she grows up will depend on the life ahead of her.<br>' +
                '<br>',
            );
          } else if (s.raanaNeighbor.ninaChoice === 'servant') {
            html(
              ' Nina Vestergaard joins your Household as a servant. The girl is still shaken by what she has endured. Her future will depend on how she is treated as she grows.<br>' +
                '<br>',
            );
          } else if (s.raanaNeighbor.ninaChoice === 'slave') {
            html(
              ' Nina enters your Household as a slave. Her future will depend on how she is treated as she grows.<br>' +
                '<br>',
            );
          } else {
            html('No decision has been recorded.<br><br>');
            link('Return to Nina', 'RaanaNinaRoom');
          }
          text(' ');
          if (s.raanaNeighbor.ninaChoice) {
            link('Return to Redhaven', 'Red');
          }
        });
        html('<div class="raana-occupied-right"></div>');
      });
    });
  });
}
