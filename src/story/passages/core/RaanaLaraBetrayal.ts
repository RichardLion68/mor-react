// Migrated from Twine passage "RaanaLaraBetrayal" (tags: nobr gray).
import { action, el, goto, html } from '../../api';

export const meta = { name: 'RaanaLaraBetrayal', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraBetrayal() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-occupied-layout raana-lara-trap-v1682' }, () => {
        el('div', { class: 'raana-occupied-left' }, () => {
          html(
            "<center><h3>- LARA'S TRAP -</h3></center><hr>" +
              " You accept Lara's offer and approach her. She lets you come close enough to touch her chest, her expression unchanged. Then, without warning, her blade flashes across your throat.<br>" +
              '<br> You collapse before you can react.<br><br>',
          );
          el('center', {}, () => {
            el('h3', {}, () => {
              action('GAME OVER', () => {
                goto('Start');
              });
            });
          });
        });
        html('<div class="raana-occupied-right"><img src="Mods/HouseWars/titan/lara_betrayal.png"></div>');
      });
    });
  });
}
