// Migrated from Twine passage "RaanaOccupiedFirst" (tags: nobr gray).
import { el, html, link, s, text } from '../../api';

export const meta = { name: 'RaanaOccupiedFirst', tags: ['nobr', 'gray'] };

export default function p_RaanaOccupiedFirst() {
  text('  ');
  if (s.raanaNeighbor.boss === 1) {
    el('div', { id: 'borderwrapeco' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row raana-occupied-layout' }, () => {
          el('div', { class: 'raana-occupied-left' }, () => {
            html(
              '<center><h3>- FIRST FLOOR -</h3></center><hr>' +
                ' The stairs groan under your feet. Voices sound briefly somewhere beyond the upper doors, then fall silent. The corridor is dim and carries the sharp smell of gun oil.<br>' +
                '<br>',
            );
            link('Left', 'RaanaOccupiedEmptyFirst');
            html('<br>');
            link('Center', 'RaanaOccupiedBoss');
            html('<br>');
            link('Right', 'RaanaOccupiedLockedFirst');
            html('<br><br>');
            link('Back', 'RaanaOccupiedHouse');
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
