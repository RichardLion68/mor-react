// Migrated from Twine passage "RaanaOccupiedBoss" (tags: nobr gray).
import { action, el, goto, html, link, s, text } from '../../api';

export const meta = { name: 'RaanaOccupiedBoss', tags: ['nobr', 'gray'] };

export default function p_RaanaOccupiedBoss() {
  text('  ');
  if (s.raanaNeighbor.boss === 1) {
    el('div', { id: 'borderwrapeco' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row raana-occupied-layout' }, () => {
          el('div', { class: 'raana-occupied-left' }, () => {
            html(
              '<center><h3>- THE FIRST TITAN -</h3></center><hr>' +
                '  The door opens onto a spacious room lit by a single lamp. Lara Veyr lounges in an enormous armchair, her twin power katanas resting across her lap. Three men and a woman turn their weapons toward you.<br>' +
                '<br>' +
                ' "So, you\'ve made it this far. Shall we settle this between ourselves, or are you going to hide behind your people? Or perhaps... did you come here looking for something else?"<br>' +
                '<br>' +
                '  She stands, opens the front of her top, and slowly slides a hand down her stomach and into her pants. She moves sensually toward you, her eyes locked on yours, while her hand slips farther down inside her pants. She bites her lower lip.<br>' +
                '<br>',
            );
            action('Accept the duel', () => {
              s.raanaLaraRoute = 'duel';
              s.combat = 49;
              goto('CombatRoom');
            });
            html('<br>');
            action('Attack Lara and her guards', () => {
              s.raanaLaraRoute = 'attack';
              s.combat = 47;
              goto('CombatRoom');
            });
            html('<br>');
            link('Take her offer', 'RaanaLaraBetrayal');
            html('<br>');
            link('Step back', 'RaanaOccupiedFirst');
          });
          html('<div class="raana-occupied-right"><img src="Mods/HouseWars/titan/lara_room_intro.png"></div>');
        });
      });
    });
  } else {
    link('Return', 'Red');
  }
  text(' ');
}
