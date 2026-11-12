// Migrated from Twine passage "PostEff" (tags: nobr).
import { include, s, t, text } from '../../api';

export const meta = { name: 'PostEff', tags: ['nobr'] };

export default function p_PostEff() {
  if (s.mch !== undefined) {
    text(' ');
    if (s.mch.yardslot7.type === 14) {
      text(' ');
      t.tav = s.mch.yardslot7;
      text(' ');
      t.slot7 = true;
      text(' ');
      include('TavEff');
      text(' ');
      delete t.slot7;
      text(' ');
    }
    text(' ');
    if (s.mch.yardslot8.type === 14) {
      text(' ');
      t.tav = s.mch.yardslot8;
      text(' ');
      t.slot8 = true;
      text(' ');
      include('TavEff');
      text(' ');
      delete t.slot8;
      text(' ');
    }
    text(' ');
  }
}
