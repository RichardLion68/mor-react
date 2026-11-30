// Migrated from Twine passage "RaanaOccupiedEmptyGroundRight" (tags: nobr gray).
import { el, html, link, s, text } from '../../api';

export const meta = { name: 'RaanaOccupiedEmptyGroundRight', tags: ['nobr', 'gray'] };

export default function p_RaanaOccupiedEmptyGroundRight() {
  text(' ');
  if (s.raanaNeighbor.boss === 1) {
    el('div', { id: 'borderwrapeco' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row raana-occupied-layout' }, () => {
          el('div', { class: 'raana-occupied-left' }, () => {
            html(
              '<div class="headsign">- GROUND FLOOR -</div>' +
                ' The room has been used as an improvised dormitory. Blankets and empty bottles are scattered beneath a boarded window; a broken lamp lies beside the wall. You look beneath the makeshift beds, but find nothing useful.<br>' +
                '<br>',
            );
            link('Return to ground floor', 'RaanaOccupiedGround');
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
