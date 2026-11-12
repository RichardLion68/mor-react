// Migrated from Twine passage "PartyUnsetter".
import { s, t, text, values } from '../../api';

export const meta = { name: 'PartyUnsetter', tags: [] };

export default function p_PartyUnsetter() {
  delete s.pfocus;
  text(' ');
  delete s.infgain;
  text(' ');
  delete s.guests;
  text(' ');
  delete s.outguests;
  text(' ');
  delete s.guesthold1;
  text(' ');
  delete s.guesthold2;
  text(' ');
  delete s.checkguest1;
  text(' ');
  delete s.checkguest2;
  text(' ');
  delete s.badnight;
  text(' ');
  delete s.budparty;
  text(' ');
  delete s.anselparty;
  text(' ');
  delete s.rooparty;
  text(' ');
  delete s.timparty;
  text(' ');
  delete s.joke;
  text(' ');
  delete s.chance2;
  text(' ');
  delete s.name1;
  text(' ');
  delete s.name2;
  text(' ');
  delete s.name3;
  text(' ');
  delete s.name4;
  text(' ');
  delete s.name5;
  text(' ');
  delete s.name6;
  text(' ');
  delete s.name7;
  text(' ');
  delete s.sexfocus;
  text(' ');
  delete s.chance2;
  text(' ');
  delete s.chanceadd;
  text(' ');
  delete s.officetv;
  text(' ');
  delete s.apparty;
  text(' ');
  delete s.apcheck;
  text(' ');
  delete s.aphold;
  text(' ');
  delete s.pquest;
  text(' ');
  delete s.partsoc;
  text(' ');
  delete s.fcevent;
  text(' ');
  delete s.sayevent;
  text(' ');
  delete s.gamez;
  text(' ');
  delete s.moviez;
  text(' ');
  for (t.cp of values(s.npc)) {
    text(' ');
    if (t.cp.atparty >= 1) {
      t.cp.atparty = 0;
    }
    text(' ');
  }
}
