// Migrated from Twine passage "RaanaLaraBathV16130_3" (tags: nobr gray).
import { StateApi, el, html, image, link, s, setup, text } from '../../api';

export const meta = { name: 'RaanaLaraBathV16130_3', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraBathV16130_3() {
  if (setup.raanaLaraBathContextV16130(StateApi.variables)) {
    el('div', { id: 'borderwrap' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row' }, () => {
          html(
            '<div class="story"><div class="headsign">BATHROOM</div>' +
              ' Lara bears down. The first sphere forces her open, slow, obscene, her ass stretching around the glossy black curve until it pops inside and her hole snaps shut on the narrow neck beneath it. She moans, low and shaky, and does not look away from you. The second follows the same way. You watch her take it, inch by inch, the thick bulb prying her apart, her rim whitening around it, then swallowing it with a wet sound. The third goes in harder. Her thighs tremble. Four spheres are still outside, a black column standing up between her cheeks, the base planted on the stone.<br>' +
              '<br>' +
              ' She keeps her eyes on you. Her mouth is open. One hand reaches back and spreads herself so you can see exactly what she is doing.<br>' +
              '<br>' +
              " Lara: Gods… Master, it's so thick. Every one of them opens me and then my ass just… takes it. Feel that? I wish it was you. I wish you were the one stuffing me like this. Four left. Are you hard yet? You should be. </div>",
          );
          el('div', { class: 'pic' }, () => {
            image('Mods/HouseWars/AvA/bathlarasolo2.jpg');
          });
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'acts' }, () => {
            el('div', { class: 'alt1' }, () => {
              link('Continue', 'RaanaLaraBathV16130_4');
            });
          });
        });
      });
    });
  } else {
    text(' ');
    link('Return', 'Home', () => {
      s.raanaLaraBathInviteKeyV16130 = null;
    });
    text(' ');
  }
}
