// Migrated from Twine passage "RaanaManhunterNurseInfo" (tags: nobr gray).
import { el, html, s, show, t, text, values } from '../../api';

export const meta = { name: 'RaanaManhunterNurseInfo', tags: ['nobr', 'gray'] };

export default function p_RaanaManhunterNurseInfo() {
  text(' ');
  t.mnNpc = null;
  for (t.mn of values(s.npc)) {
    if (t.mn.actnpc === s.raanaInfoNpc) {
      t.mnNpc = t.mn;
    }
  }
  el('div', { id: 'wrapper2' }, () => {
    html('<center><h3>- OUTPOST NURSE -</h3></center><hr>');
    if (t.mnNpc === null) {
      html('<center>No NPC selected.</center>');
    } else {
      html(' <strong>Hours:</strong> 18:00-24:00<br><strong>Medicine:</strong> ');
      show(t.mnNpc.med, '_mnNpc.med');
      html(
        '<br><strong>Patients:</strong> Manhunter Leader + assigned Manhunters only.<br><br>' +
          ' The Nurse remains a Household resident and is unavailable only during working hours. At day end, every injured Outpost patient receives +20 Health; Medicine 100 or more raises this to +40 Health. If Tendstim use is enabled in the Infirmary, available Tendstims are then consumed as needed to restore patients to their individual Toughness. The Leader is treated first.<br>' +
          '<br> Each shift has a 5% chance to gain +1 Medicine, capped at 60. ',
      );
    }
  });
}
