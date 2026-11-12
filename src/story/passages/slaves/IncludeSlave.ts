// Migrated from Twine passage "IncludeSlave".
import { el, html, include, s, show, t, text } from '../../api';

export const meta = { name: 'IncludeSlave', tags: [] };

export default function p_IncludeSlave() {
  text(' ');
  include('NPCInjector');
  text(' ');
  t.girlname = s.girlname;
  text(' ');
  t.last = s.last;
  text(' ');
  if (t.noshow !== true) {
    s.missiontake = true;
    el('center', {}, () => {
      el('strong', {}, () => {
        el('div', { class: 'tex19px' }, () => {
          show(t.girlname, '_girlname');
          text(' ');
          show(t.last, '_last');
        });
        html(' Has been added to your household! <br>');
        if (t.loc !== undefined) {
          text('- ');
          show(t.loc, '_loc');
          text(' -');
        }
        text(' ');
        if (t.jor === true) {
          html('<br><br><div class="blink_me">Journal updated!</div>');
        }
        text(' ');
      });
    });
  }
}
