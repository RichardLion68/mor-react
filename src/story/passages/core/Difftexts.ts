// Migrated from Twine passage "Difftexts" (tags: nobr).
import { el, html, s, text } from '../../api';

export const meta = { name: 'Difftexts', tags: ['nobr'] };

export default function p_Difftexts() {
  if (s.diff === 1) {
    html(
      ' <strong>SANDBOX DIFFICULTY</strong><br>' +
        " A casual playthrough. Good for beginners or for those who don't want a challenge. <br>",
    );
    el('ul', {}, () => {
      html(
        '<li>Retainer (+$150/day).</li><li>+$10,000 starting cash.</li><li>Easier combat rolls.</li><li>' +
          'Reduced enemy damage (-20%).</li>',
      );
      if (s.ironman >= 1) {
        html('<li><strong>Ironman:</strong> NPC are killed if they reach -20 HP.</li>');
      }
    });
  }
  text(' ');
  if (s.diff === 2) {
    html(
      ' <strong>NORMAL DIFFICULTY</strong><br>' +
        ' No active effects. Raana can be relatively forgiving but offers a decent challenge for beginners or intermediate players. ',
    );
    if (s.ironman >= 1) {
      html('<br><li><strong>Ironman:</strong> NPC are killed if they reach -20 HP.</li>');
    }
    html('<br>');
  }
  text(' ');
  if (s.diff === 3) {
    html(
      ' <strong>GRIMDARK DIFFICULTY</strong><br>' +
        ' A grittier experience that provides a nice challenge without increasing the grind. <br>',
    );
    el('ul', {}, () => {
      html(
        '<li>' +
          'Vendor prices and incomes are more realistic, adding additional strategy to economy management.</li>' +
          '<li>' +
          'A batch of "tough" Political Events that could have a noticeable impact on Ikaanos\' Control and Prosperity.</li>' +
          '<li>Slightly increased spawn rate for certain bandit groups.</li>',
      );
      if (s.ironman >= 1) {
        html('<li><strong>Ironman:</strong> NPC are killed if they reach -20 HP.</li>');
      }
    });
  }
  text(' ');
  if (s.worldstart === 1) {
    html(
      ' <strong>Active effect:</strong> <em>A Dying World.</em><br>' +
        ' The Ikaaian Republic is on the brink of collapse, experiencing its second Dark Age. <ul> <li>' +
        'City Control and Prosperity start at 5.</li> <li>' +
        'Energy cell, durasteel and most other materials have their market supply decreased by up to 80% and only three ultra-tier HULC armors remain at The Transit Department.</li>' +
        ' <li>Food market replenish rate reduced by 50%.</li> </ul>',
    );
  }
}
