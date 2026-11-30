// Migrated from Twine passage "RaanaOccupiedEmptyFirst" (tags: nobr gray).
import { el, html, link } from '../../api';

export const meta = { name: 'RaanaOccupiedEmptyFirst', tags: ['nobr', 'gray'] };

export default function p_RaanaOccupiedEmptyFirst() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-occupied-layout' }, () => {
        el('div', { class: 'raana-occupied-left' }, () => {
          html(
            'A gust of stale air slips through a cracked window. A mattress lies on the floor beside a broken chair. Someone has searched the cupboards in a hurry, leaving clothes scattered across the boards. Nothing worth taking remains.<br>' +
              '<br>',
          );
          link('Return to first floor', 'RaanaOccupiedFirst');
        });
        html('<div class="raana-occupied-right"><img src="Mods/HouseWars/titan/empty.room.png"></div>');
      });
    });
  });
}
