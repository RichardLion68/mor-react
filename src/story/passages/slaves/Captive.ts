// Migrated from Twine passage "Captive" (tags: nobr).
import { html, include, s, t, text } from '../../api';

export const meta = { name: 'Captive', tags: ['nobr'] };

export default function p_Captive() {
  t.iscap = true;
  if (s.state === 0) {
    html(' <strong>ENGINE EXECUTED:</strong> Captives.<br><br>');
  }
  text('  ');
  t.noroll = true;
  text(' ');
  t.testno = t.noroll;
  text(' ');
  if (s.adisplay >= 100 && s.adisplay <= 199) {
    delete t.noroll;
    s.asex = 0;
    t.capisfem = true;
  }
  text(' ');
  if (s.adisplay >= 300 && s.adisplay <= 330) {
    delete t.noroll;
    s.asex = 1;
    t.capismale = true;
  }
  text(' ');
  if (s.adisplay === 138) {
    t.noroll = true;
  }
  text('  ');
  if (t.noroll === undefined) {
    text(' ');
    t.capto = true;
    text(' ');
    s.newrandie = true;
    text('      ');
    t.testid = t.takenid;
    text('     ');
    s.aback4 = 0;
    text('     ');
    include('NewRan');
    text(' ');
  }
}
