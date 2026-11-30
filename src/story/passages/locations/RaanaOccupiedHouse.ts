// Migrated from Twine passage "RaanaOccupiedHouse" (tags: nobr gray).
import { el, html, link, s, setup, text } from '../../api';

export const meta = { name: 'RaanaOccupiedHouse', tags: ['nobr', 'gray'] };

export default function p_RaanaOccupiedHouse() {
  text('  ');
  setup.raanaNeighborEnsureV1600();
  text(' ');
  if (
    s.raanaNeighbor.boss === 1 &&
    s.raanaNeighbor.wall === 0 &&
    s.raanaNeighbor.inner1 === 0 &&
    s.raanaNeighbor.inner2 === 0
  ) {
    el('div', { id: 'borderwrapeco' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row raana-occupied-layout' }, () => {
          el('div', { class: 'raana-occupied-left' }, () => {
            html(
              '<center><h3>- OCCUPIED MERCHANT HOUSE -</h3></center><hr>' +
                ' The street falls silent behind you as you enter the seized merchant residence. The air smells of smoke, dust and damp wood. Heavy furniture has been dragged across the entry hall; fresh bootprints disappear into the rooms beyond. Somewhere deeper inside, a floorboard creaks. <br>' +
                '<br>',
            );
            link('Ground floor', 'RaanaOccupiedGround');
            html('<br>');
            link('First floor', 'RaanaOccupiedFirst');
            html('<br>');
            link('Cellar', 'RaanaOccupiedCellar');
            html('<br><br>');
            link('Leave the building', 'Red');
          });
          html('<div class="raana-occupied-right"><img src="Mods/HouseWars/titan/damaged.entrance.png"></div>');
        });
      });
    });
  } else {
    html(' The occupied house can no longer be explored.<br><br>');
    link('Return to Redhaven', 'Red');
    text(' ');
  }
  text(' ');
}
