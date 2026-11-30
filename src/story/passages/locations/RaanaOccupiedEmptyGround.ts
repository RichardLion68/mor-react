// Migrated from Twine passage "RaanaOccupiedEmptyGround" (tags: nobr gray).
import { el, html, link } from '../../api';

export const meta = { name: 'RaanaOccupiedEmptyGround', tags: ['nobr', 'gray'] };

export default function p_RaanaOccupiedEmptyGround() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-occupied-layout' }, () => {
        el('div', { class: 'raana-occupied-left' }, () => {
          html(
            'The door swings open into a narrow reception room. Papers and overturned chairs litter the floor; dust has gathered over an abandoned ledger. You search the drawers and shelves, but anything useful has already been carried away.<br>' +
              '<br>',
          );
          link('Return to ground floor', 'RaanaOccupiedGround');
        });
        html('<div class="raana-occupied-right"><img src="Mods/HouseWars/titan/empty.room.png"></div>');
      });
    });
  });
}
