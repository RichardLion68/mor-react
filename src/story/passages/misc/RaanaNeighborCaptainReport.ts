// Migrated from Twine passage "RaanaNeighborCaptainReport" (tags: nobr).
import { el, html, link, s, setup, show, t, text } from '../../api';

export const meta = { name: 'RaanaNeighborCaptainReport', tags: ['nobr'] };

export default function p_RaanaNeighborCaptainReport() {
  setup.raanaNeighborEnsureV1600();
  t.raanaCaptain = setup.raanaNeighborGuardCaptainV1600();
  setup.raanaNeighborStartAssaultV1600();
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-occupied-layout' }, () => {
        el('div', { class: 'raana-occupied-left' }, () => {
          html('<center><h3>- GUARD CAPTAIN REPORT -</h3></center><hr><br>');
          el('strong', {}, () => {
            show(t.raanaCaptain.girlname, '_raanaCaptain.girlname');
            text(':');
          });
          html(
            " Boss, we managed to repel the assault, but the building next to us has been occupied. They've barricaded themselves behind the walls, and the place is crawling with armed gangs. We need to clear them out if we don't want them attacking us again. <br>" +
              '<br>',
          );
          link('Continue', 'Red', () => {
            s.break = true;
            s.music = 1;
          });
        });
        html('<div class="raana-occupied-right"><img src="Mods/HouseWars/titan/ambush.titan.png"></div>');
      });
    });
  });
}
