// Migrated from Twine passage "Che" (tags: nobr).
import { el, html, s, show, t, text, values } from '../../api';

export const meta = { name: 'Che', tags: ['nobr'] };

export default function p_Che() {
  el('div', { id: 'wrapper2' }, () => {
    t.npcs = 0;
    for (t.che of values(s.npc)) {
      text(' ');
      if (t.che.state === 1) {
        t.npcs += 1;
        text(' (no: ');
        show(t.npcs, '_npcs');
        text(') ');
        show(t.che.girlname, '_che.girlname');
        text(', state: ');
        show(t.che.state, '_che.state');
        text(', dblock: ');
        show(t.che.dayblock, '_che.dayblock');
        text(', actnpc: ');
        show(t.che.actnpc, '_che.actnpc');
        text(', girlid: ');
        show(t.che.girlid, '_che.girlid');
        text(', health: ');
        show(t.che.health, '_che.health');
        text(' busy: ');
        show(t.che.busy, '_che.busy');
        text(' salarynow: ');
        show(t.che.salarynow, '_che.salarynow');
        text(' salary: ');
        show(t.che.salary, '_che.salary');
        html('<br>');
      }
      text(' ');
    }
    html('<br><br>');
    show(t.npcs, '_npcs');
  });
}
