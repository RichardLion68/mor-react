// Migrated from Twine passage "RaanaLaraBathV16130_2" (tags: nobr gray).
import { StateApi, el, html, image, link, s, setup, text } from '../../api';

export const meta = { name: 'RaanaLaraBathV16130_2', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraBathV16130_2() {
  if (setup.raanaLaraBathContextV16130(StateApi.variables)) {
    el('div', { id: 'borderwrap' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row' }, () => {
          html(
            '<div class="story"><div class="headsign">BATHROOM</div>' +
              ' Lara looks over her shoulder and smiles when she sees you. She does not cover herself. She rises onto her knees on the stone rim, reaches back, and drags the toy in close until the first black sphere is pressed to her ass. The head of it is smooth, heavy, and far too big. She rubs it there in a slow circle, teasing her own hole with it, eyes on you the whole time.<br>' +
              '<br>' +
              " Lara: You caught me, Master. I was going to wait. I wasn't. Look at it. Don't you wish this was you? Standing there while I open my ass for something this big… you can watch. Or you can imagine it's your cock.<br>" +
              '<br>' +
              ' She pushes, just enough for the first sphere to kiss her hole and make it give. Not in. Not yet. She wants you looking. </div>',
          );
          el('div', { class: 'pic' }, () => {
            image('Mods/HouseWars/AvA/bathlarasolo1.jpg');
          });
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'acts' }, () => {
            el('div', { class: 'alt1' }, () => {
              link('Continue', 'RaanaLaraBathV16130_3');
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
