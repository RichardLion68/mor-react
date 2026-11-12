// Migrated from Twine passage "NicPol" (tags: nobr).
import { random, s, t, text } from '../../api';

export const meta = { name: 'NicPol', tags: ['nobr'] };

export default function p_NicPol() {
  t.poli = 'Neutral';
  t.poli2 = 1;
  if (s.npc.av7.kind >= 60 && s.npc.av7.willpower >= 5 && s.npc.av7.willpower <= 59 && s.npc.av7.likesadist <= 74) {
    t.poli = 'Democratic';
    t.poli2 = 2;
  }
  if (s.npc.av7.likesadist >= 75 && s.npc.av7.willpower <= 25) {
    t.poli = 'Authoritarian';
    t.poli2 = 3;
  }
  if (s.npc.av7.willpower >= 60 && s.npc.av7.likesadist <= 49) {
    t.poli = 'Libertarian';
    t.poli2 = 4;
  }
  if (s.npc.av7.willpower >= 60 && s.npc.av7.likesadist <= 39 && s.freedomfester >= 50) {
    t.poli = 'Rebel';
    t.poli2 = 5;
  }
  if (s.npc.av7.willpower >= 60 && s.npc.av7.likesadist >= 40 && s.freedomfester >= 50) {
    t.poli = 'Anarchist';
    t.poli2 = 6;
  }
  if (s.npc.av7.willpower <= 4) {
    t.poli = 'Authoritarian';
    t.poli2 = 3;
  }
  if (s.forcepol === 2 && t.poli2 !== 2) {
    t.poli = 'Democratic (forced)';
  }
  if (s.forcepol === 3 && t.poli2 !== 3) {
    t.poli = 'Authoritarian (forced)';
  }
  if (s.forcepol === 4 && t.poli2 !== 4) {
    t.poli = 'Libertarian (forced)';
  }
  if (s.forcepol === 5 && t.poli2 !== 5) {
    t.poli = 'Rebel (forced)';
  }
  if (s.forcepol === 6 && t.poli2 !== 6) {
    t.poli = 'Anarchist (forced)';
  }
  if (t.endday === true && s.nicsu === undefined) {
    text(' ');
    s.nicsu = 0;
    text(' ');
    t.nicroll = random(45, 3500);
    text(' ');
    t.nicchance = s.nicpower;
    text(' ');
    t.nicchance += s.npc.av7.discipline;
    text(' ');
    t.nicchance += s.npc.av7.int;
    text(' ');
    t.nicchance -= t.nicroll;
    text(' ');
    if (s.npc.av7.prest >= 100) {
      t.nicchance += 5;
    }
    text(' ');
    if (s.npc.av7.prest >= 500) {
      t.nicchance += 5;
    }
    text(' ');
    if (s.npc.av7.prest >= 1000) {
      t.nicchance += 5;
    }
    text(' ');
    if (s.npc.av7.warfame >= 100) {
      t.nicchance += 5;
    }
    text(' ');
    if (s.npc.av7.bondage >= 1) {
      t.nicchance -= 10000;
    }
    text(' ');
    if (s.forcepol >= 1 && s.forcepol !== t.poli2 && s.npc.av7.willpower >= 5) {
      t.nicchance -= 75;
      if (s.npc.av7.happiness >= 51) {
        s.npc.av7.happiness -= 2;
      }
      t.poli2 = s.forcepol;
    }
    text(' ');
    if (s.forcepol >= 1) {
      t.poli2 = s.forcepol;
    }
    text(' ');
    if (t.nicchance >= 1) {
      text(' ');
      if (t.poli2 === 1) {
        text(' ');
        if (s.lossroll === 1) {
          s.faction.ikaanos.control -= 1;
          t.aria = -4;
          s.nicsu = 1;
        }
        text(' ');
        if (s.lossroll === 2) {
          s.faction.ikaanos.control += 1;
          t.aria = 3;
          s.nicsu = 2;
        }
        text(' ');
        if (s.lossroll === 3) {
          s.faction.ikaanos.prosp += 1;
          t.aria = 3;
          s.nicsu = 3;
        }
        text(' ');
        if (s.lossroll === 4) {
          s.faction.ikaanos.prosp -= 1;
          s.nicsu = 4;
          t.aria = -4;
        }
        text(' ');
        if (s.lossroll === 5) {
          s.faction.ikaanos.corruption -= 1;
          s.nicsu = 6;
        }
        text(' ');
        if (s.lossroll === 6) {
          s.faction.ikaanos.corruption += 1;
          s.nicsu = 7;
        }
        text(' ');
      }
      text(' ');
      if (t.poli2 === 2) {
        text(' ');
        if (s.faction.ikaanos.prosp <= 89) {
          s.faction.ikaanos.prosp += 1;
          s.nicsu = 3;
          t.aria = 3;
        }
        text(' ');
      }
      text('  ');
      if (t.poli2 === 3) {
        text(' ');
        if (s.faction.ikaanos.control <= 89) {
          s.faction.ikaanos.control += 1;
          s.nicsu = 2;
          t.aria = 3;
        }
        text(' ');
      }
      text(' ');
      if (t.poli2 === 4) {
        text(' ');
        if (s.faction.ikaanos.prosp <= 89) {
          s.faction.ikaanos.prosp += 1;
          s.nicsu = 3;
          t.aria = 3;
        }
        text(' ');
        if (s.faction.ikaanos.corruption >= 20) {
          s.faction.ikaanos.corruption -= 1;
          s.nicsu2 = 6;
        }
        text(' ');
      }
      text(' ');
      if (t.poli2 === 5) {
        text(' ');
        if (s.faction.ikaanos.state === 1) {
          text(' ');
          s.faction.ikaanos.control -= 1;
          s.nicsu = 1;
          text(' ');
        } else {
          text(' ');
          s.faction.ikaanos.control += 1;
          s.nicsu = 2;
          t.aria = 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.poli2 === 6) {
        text(' ');
        s.faction.ikaanos.control -= 1;
        s.nicsu = 1;
        t.aria = -4;
        text(' ');
        if (s.faction.ikaanos.corruption <= 89) {
          s.nicsu2 = 7;
          s.faction.ikaanos.corruption += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.faction.ikaanos.state === 2 && t.aria !== undefined) {
        text(' ');
        s.npc.av11.masterlove += t.aria;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
}
