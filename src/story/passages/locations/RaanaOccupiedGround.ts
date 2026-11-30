// Migrated from Twine passage "RaanaOccupiedGround" (tags: nobr gray).
import { el, html, link, s, text } from '../../api';

export const meta = { name: 'RaanaOccupiedGround', tags: ['nobr', 'gray'] };

export default function p_RaanaOccupiedGround() {
  text('  ');
  if (s.raanaNeighbor.boss === 1) {
    el('div', { id: 'borderwrapeco' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row raana-occupied-layout' }, () => {
          el('div', { class: 'raana-occupied-left' }, () => {
            html(
              '<center><h3>- GROUND FLOOR -</h3></center><hr>' +
                ' The ground-floor corridor stretches into shadow. Three doors open from the hall. You can hear the building settling around you.<br>' +
                '<br>',
            );
            link('Left', 'RaanaOccupiedArmory');
            html('<br>');
            link('Center', 'RaanaOccupiedEmptyGround');
            html('<br>');
            link('Right', 'RaanaOccupiedEmptyGroundRight');
            html('<br><br>');
            link('Back', 'RaanaOccupiedHouse');
          });
          html('<div class="raana-occupied-right"><img src="Mods/HouseWars/titan/empty.room.png"></div>');
        });
      });
    });
  } else {
    link('Return to Redhaven', 'Red');
  }
  text(' ');
}
