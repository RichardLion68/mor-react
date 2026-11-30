// Migrated from Twine passage "RaanaOccupiedLockedFirst" (tags: nobr gray).
import { el, html, link, s, text } from '../../api';

export const meta = { name: 'RaanaOccupiedLockedFirst', tags: ['nobr', 'gray'] };

export default function p_RaanaOccupiedLockedFirst() {
  text(' ');
  if (s.raanaNeighbor.boss === 1) {
    el('div', { id: 'borderwrapeco' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row raana-occupied-layout' }, () => {
          el('div', { class: 'raana-occupied-left' }, () => {
            html(
              '<div class="headsign">- FIRST FLOOR -</div>' +
                ' You press against the door, but it does not move. A heavy lock holds it fast. The corridor offers no clear indication of what lies beyond, and forcing it now would make enough noise to warn anyone nearby.<br>' +
                '<br>',
            );
            link('Return to first floor', 'RaanaOccupiedFirst');
          });
          html('<div class="raana-occupied-right"><img src="Mods/HouseWars/titan/empty.room2.png"></div>');
        });
      });
    });
  } else {
    link('Return to Redhaven', 'Red');
  }
  text(' ');
}
