// Migrated from Twine passage "RaanaTitanAmbushIntroV1680" (tags: nobr gray).
import { action, el, goto, html, link, s, text } from '../../api';

export const meta = { name: 'RaanaTitanAmbushIntroV1680', tags: ['nobr', 'gray'] };

export default function p_RaanaTitanAmbushIntroV1680() {
  text('  ');
  if (s.raanaNeighbor.ambushPending === true) {
    el('div', { id: 'borderwrapeco' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row raana-occupied-layout raana-titan-ambush-v1683' }, () => {
          el('div', { class: 'raana-occupied-left' }, () => {
            html(
              '<center><h3>- AMBUSH! -</h3></center><hr>' +
                ' A band of armed Titans cuts across your path as you leave the house. More figures appear behind you, closing the street. You barely have time to reach for your weapons.<br>' +
                '<br>',
            );
            action('Defend yourself', () => {
              s.combat = 48;
              goto('CombatRoom');
            });
          });
          html('<div class="raana-occupied-right"><img src="Mods/HouseWars/titan/ambush.titan.png"></div>');
        });
      });
    });
  } else {
    link('Return to Redhaven', 'Red');
  }
  text(' ');
}
