// Migrated from Twine passage "MissionComp".
import { audio, el, html, print, s, setup, t, text } from '../../api';

export const meta = { name: 'MissionComp', tags: [] };

export default function p_MissionComp() {
  if (s.effect === true) {
    text(' ');
    audio('complete', 'volume', 0.8, 'play');
    text(' ');
  }
  if (t.reward === undefined) {
    t.reward = 0;
  }
  el('div', { class: 'center' }, () => {
    el('div', { class: 'blink_me green' }, () => {
      if (t.main === true) {
        text('MAIN ');
      }
      text('QUEST COMPLETED');
      if (t.reward >= 1) {
        text(' (+$');
        print(setup.formatNumber(t.reward));
        text(')');
      }
      text('!');
    });
  });
  s.cash += t.reward;
  if (t.credgain >= 1) {
    html('<div class="tex2px"><br></div>');
    el('center', {}, () => {
      html(' Your <strong>Influence</strong> has increased (+');
      print(setup.formatNumber(t.credgain));
      text(')! ');
    });
    s.credit += t.credgain;
  }
}
