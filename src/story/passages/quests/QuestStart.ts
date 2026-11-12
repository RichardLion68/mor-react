// Migrated from Twine passage "QuestStart".
import { audio, el, html, s, show, t, text } from '../../api';

export const meta = { name: 'QuestStart', tags: [] };

export default function p_QuestStart() {
  el('div', { class: 'blink_me' }, () => {
    el('center', {}, () => {
      html('<strong>QUEST STARTED!</strong><br>');
      el('strong', {}, () => {
        el('em', {}, () => {
          text(' "');
          show(t.questname, '_questname');
          text('" ');
        });
      });
      html('<br><em>(See Journal for further instructions)</em>');
    });
  });
  if (s.effect === true) {
    text(' ');
    audio('missiontake', 'volume', 0.8, 'play');
    text(' ');
  }
}
