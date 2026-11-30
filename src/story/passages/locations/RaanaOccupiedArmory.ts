// Migrated from Twine passage "RaanaOccupiedArmory" (tags: nobr gray).
import { action, el, goto, html, link, s, setup, text } from '../../api';

export const meta = { name: 'RaanaOccupiedArmory', tags: ['nobr', 'gray'] };

export default function p_RaanaOccupiedArmory() {
  setup.raanaNeighborEnsureV1600();
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-occupied-layout' }, () => {
        el('div', { class: 'raana-occupied-left' }, () => {
          html('<center><h3>- ARMORY -</h3></center><hr>');
          if (s.raanaNeighbor.boss === 1) {
            text(' ');
            if (s.raanaNeighbor.armoryLooted !== true) {
              text(
                ' A reinforced door leads to a cramped weapons store. Most racks have been stripped, but beneath an oily canvas you uncover ',
              );
              if (setup.raanaExpandedEnabledV1677('katana')) {
                text('a Dual Power Katana and ');
              }
              html('a Plasma Rifle.<br><br>');
              action('Take the weapons', () => {
                text(' ');
                s.raanaNeighbor.armoryLooted = true;
                text(' ');
                if (setup.raanaExpandedEnabledV1677('katana')) {
                  s.owndualpowerkatana += 1;
                }
                s.ownplasma += 1;
                text(' ');
                goto('RaanaOccupiedArmory');
                text(' ');
              });
              text(' ');
            } else {
              text('The armory has already been emptied.');
            }
            html('<br><br>');
            link('Return to ground floor', 'RaanaOccupiedGround');
            text(' ');
          } else {
            text('The building is no longer accessible. ');
            link('Return', 'Red');
          }
        });
        html('<div class="raana-occupied-right"><img src="Mods/HouseWars/titan/armory.png"></div>');
      });
    });
  });
}
