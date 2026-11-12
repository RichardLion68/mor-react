// Migrated from Twine passage "GrIni" (tags: nobr).
import { include, s, t, text, values } from '../../api';

export const meta = { name: 'GrIni', tags: ['nobr'] };

export default function p_GrIni() {
  if (s.groadd >= 1) {
    text(' ');
    if (s.groadd === 1) {
      s.gr1.state = 1;
    }
    text(' ');
    if (s.groadd === 2) {
      s.gr2.state = 1;
    }
    text(' ');
    if (s.groadd === 3) {
      s.gr3.state = 1;
    }
    text(' ');
    if (s.groadd === 4) {
      s.gr4.state = 1;
    }
    text(' ');
    if (s.groadd === 5) {
      s.gr5.state = 1;
    }
    text(' ');
    if (s.groadd === 6) {
      s.gr6.state = 1;
    }
    text(' ');
    for (t.add of values(s.npc)) {
      text(' ');
      if (t.add.dayblock === 999 && s.groadd === 1) {
        t.add.group1 = 1;
      }
      text(' ');
      if (t.add.dayblock === 999 && s.groadd === 2) {
        t.add.group2 = 1;
      }
      text(' ');
      if (t.add.dayblock === 999 && s.groadd === 3) {
        t.add.group3 = 1;
      }
      text(' ');
      if (t.add.dayblock === 999 && s.groadd === 4) {
        t.add.group4 = 1;
      }
      text(' ');
      if (t.add.dayblock === 999 && s.groadd === 5) {
        t.add.group5 = 1;
      }
      text(' ');
      if (t.add.dayblock === 999 && s.groadd === 6) {
        t.add.group6 = 1;
      }
      text(' ');
    }
    text(' ');
    delete s.groadd;
    text(' ');
  }
  text('  ');
  if (s.groass >= 1) {
    text('  ');
    delete s.cs1_combatprow;
    text(' ');
    delete s.cs2_combatprow;
    text(' ');
    delete s.cs3_combatprow;
    text(' ');
    delete s.cs4_combatprow;
    text('  ');
    include('DelAll');
    text('   ');
    if (s.groass === 1) {
      text(' ');
      for (t.ass of values(s.npc)) {
        text(' ');
        delete t.dayblocked;
        text(' ');
        if (s.diff >= 3) {
          text(' ');
          if (t.ass.busy >= 1 && t.ass.busy !== 4) {
            t.dayblocked = true;
          }
          text('  ');
        }
        text('  ');
        delete t.catbusy2;
        text(' ');
        if (s.quest_cat >= 15 && s.quest_cat <= 18 && t.ass.girlid === 13) {
          t.catbusy2 = true;
        }
        text(' ');
        if (
          t.ass.group1 === 1 &&
          t.ass.bondage <= 0 &&
          t.ass.dayblock !== 25 &&
          t.ass.dayblock !== 26 &&
          t.ass.dayblock !== 409 &&
          t.ass.dayblock !== 410 &&
          t.ass.dayblock !== 411 &&
          t.ass.dayblock !== 412 &&
          t.ass.dayblock !== 413 &&
          t.ass.dayblock !== 414 &&
          t.ass.dayblock !== 415 &&
          t.dayblocked !== true &&
          t.ass.dayblock !== 600 &&
          t.ass.dayoff !== 1 &&
          t.catbusy2 !== true &&
          t.ass.health >= 1
        ) {
          t.asse = t.ass.actnpc;
          t.asse += 1;
          s.followcommand = 'av' + t.asse;
          t.followcommand2 = s.npc[s.followcommand];
          include('MasterChange');
          s.followers += 1;
          delete t.stop;
        }
        text(' ');
      }
      text(' ');
      t.assigned1 = true;
      text(' ');
    }
    text('   ');
    if (s.groass === 2) {
      text(' ');
      for (t.ass of values(s.npc)) {
        text(' ');
        delete t.dayblocked;
        text(' ');
        if (s.diff >= 3) {
          text(' ');
          if (t.ass.busy >= 1 && t.ass.busy !== 4) {
            t.dayblocked = true;
          }
          text('  ');
        }
        text('  ');
        delete t.catbusy2;
        text(' ');
        if (s.quest_cat >= 15 && s.quest_cat <= 18 && t.ass.girlid === 13) {
          t.catbusy2 = true;
        }
        text(' ');
        if (
          t.ass.group2 === 1 &&
          t.ass.bondage <= 0 &&
          t.ass.dayblock !== 25 &&
          t.ass.dayblock !== 26 &&
          t.ass.dayblock !== 409 &&
          t.ass.dayblock !== 410 &&
          t.ass.dayblock !== 411 &&
          t.ass.dayblock !== 412 &&
          t.ass.dayblock !== 413 &&
          t.ass.dayblock !== 414 &&
          t.ass.dayblock !== 415 &&
          t.dayblocked !== true &&
          t.ass.dayblock !== 600 &&
          t.ass.dayoff !== 1 &&
          t.catbusy2 !== true &&
          t.ass.health >= 1
        ) {
          t.asse = t.ass.actnpc;
          t.asse += 1;
          s.followcommand = 'av' + t.asse;
          t.followcommand2 = s.npc[s.followcommand];
          include('MasterChange');
          s.followers += 1;
          delete t.stop;
        }
        text(' ');
      }
      text(' ');
      t.assigned2 = true;
      text(' ');
    }
    text('   ');
    if (s.groass === 3) {
      text(' ');
      for (t.ass of values(s.npc)) {
        text(' ');
        delete t.dayblocked;
        text(' ');
        if (s.diff >= 3) {
          text(' ');
          if (t.ass.busy >= 1 && t.ass.busy !== 4) {
            t.dayblocked = true;
          }
          text('  ');
        }
        text('  ');
        delete t.catbusy2;
        text(' ');
        if (s.quest_cat >= 15 && s.quest_cat <= 18 && t.ass.girlid === 13) {
          t.catbusy2 = true;
        }
        text(' ');
        if (
          t.ass.group3 === 1 &&
          t.ass.bondage <= 0 &&
          t.ass.dayblock !== 25 &&
          t.ass.dayblock !== 26 &&
          t.ass.dayblock !== 409 &&
          t.ass.dayblock !== 410 &&
          t.ass.dayblock !== 411 &&
          t.ass.dayblock !== 412 &&
          t.ass.dayblock !== 413 &&
          t.ass.dayblock !== 414 &&
          t.ass.dayblock !== 415 &&
          t.dayblocked !== true &&
          t.ass.dayblock !== 600 &&
          t.ass.dayoff !== 1 &&
          t.catbusy2 !== true &&
          t.ass.health >= 1
        ) {
          t.asse = t.ass.actnpc;
          t.asse += 1;
          s.followcommand = 'av' + t.asse;
          t.followcommand2 = s.npc[s.followcommand];
          include('MasterChange');
          s.followers += 1;
          delete t.stop;
        }
        text(' ');
      }
      text(' ');
      t.assigned3 = true;
      text(' ');
    }
    text('   ');
    if (s.groass === 4) {
      text(' ');
      for (t.ass of values(s.npc)) {
        text(' ');
        delete t.dayblocked;
        text(' ');
        if (s.diff >= 3) {
          text(' ');
          if (t.ass.busy >= 1 && t.ass.busy !== 4) {
            t.dayblocked = true;
          }
          text('  ');
        }
        text('  ');
        delete t.catbusy2;
        text(' ');
        if (s.quest_cat >= 15 && s.quest_cat <= 18 && t.ass.girlid === 13) {
          t.catbusy2 = true;
        }
        text(' ');
        if (
          t.ass.group4 === 1 &&
          t.ass.bondage <= 0 &&
          t.ass.dayblock !== 25 &&
          t.ass.dayblock !== 26 &&
          t.ass.dayblock !== 409 &&
          t.ass.dayblock !== 410 &&
          t.ass.dayblock !== 411 &&
          t.ass.dayblock !== 412 &&
          t.ass.dayblock !== 413 &&
          t.ass.dayblock !== 414 &&
          t.ass.dayblock !== 415 &&
          t.dayblocked === undefined &&
          t.ass.dayblock !== 600 &&
          t.ass.dayoff !== 1 &&
          t.catbusy2 !== true &&
          t.ass.health >= 1
        ) {
          t.asse = t.ass.actnpc;
          t.asse += 1;
          s.followcommand = 'av' + t.asse;
          t.followcommand2 = s.npc[s.followcommand];
          include('MasterChange');
          s.followers += 1;
          delete t.stop;
        }
        text(' ');
      }
      text(' ');
      t.assigned4 = true;
      text(' ');
    }
    text('   ');
    if (s.groass === 5) {
      text(' ');
      for (t.ass of values(s.npc)) {
        text(' ');
        delete t.dayblocked;
        text(' ');
        if (s.diff >= 3) {
          text(' ');
          if (t.ass.busy >= 1 && t.ass.busy !== 4) {
            t.dayblocked = true;
          }
          text('  ');
        }
        text('  ');
        delete t.catbusy2;
        text(' ');
        if (s.quest_cat >= 15 && s.quest_cat <= 18 && t.ass.girlid === 13) {
          t.catbusy2 = true;
        }
        text(' ');
        if (
          t.ass.group5 === 1 &&
          t.ass.bondage <= 0 &&
          t.ass.dayblock !== 25 &&
          t.ass.dayblock !== 26 &&
          t.ass.dayblock !== 409 &&
          t.ass.dayblock !== 410 &&
          t.ass.dayblock !== 411 &&
          t.ass.dayblock !== 412 &&
          t.ass.dayblock !== 413 &&
          t.ass.dayblock !== 414 &&
          t.ass.dayblock !== 415 &&
          t.dayblocked === undefined &&
          t.ass.dayblock !== 600 &&
          t.ass.dayoff !== 1 &&
          t.catbusy2 !== true &&
          t.ass.health >= 1
        ) {
          t.asse = t.ass.actnpc;
          t.asse += 1;
          s.followcommand = 'av' + t.asse;
          t.followcommand2 = s.npc[s.followcommand];
          include('MasterChange');
          s.followers += 1;
          delete t.stop;
        }
        text(' ');
      }
      text(' ');
      t.assigned5 = true;
      text(' ');
    }
    text('   ');
    if (s.groass === 6) {
      text(' ');
      for (t.ass of values(s.npc)) {
        text(' ');
        delete t.dayblocked;
        text(' ');
        if (s.diff >= 3) {
          text(' ');
          if (t.ass.busy >= 1 && t.ass.busy !== 4) {
            t.dayblocked = true;
          }
          text('  ');
        }
        text('  ');
        delete t.catbusy2;
        text(' ');
        if (s.quest_cat >= 15 && s.quest_cat <= 18 && t.ass.girlid === 13) {
          t.catbusy2 = true;
        }
        text(' ');
        if (
          t.ass.group6 === 1 &&
          t.ass.bondage <= 0 &&
          t.ass.dayblock !== 25 &&
          t.ass.dayblock !== 26 &&
          t.ass.dayblock !== 409 &&
          t.ass.dayblock !== 410 &&
          t.ass.dayblock !== 411 &&
          t.ass.dayblock !== 412 &&
          t.ass.dayblock !== 413 &&
          t.ass.dayblock !== 414 &&
          t.ass.dayblock !== 415 &&
          t.dayblocked === undefined &&
          t.ass.dayblock !== 600 &&
          t.ass.dayoff !== 1 &&
          t.catbusy2 !== true &&
          t.ass.health >= 1
        ) {
          t.asse = t.ass.actnpc;
          t.asse += 1;
          s.followcommand = 'av' + t.asse;
          t.followcommand2 = s.npc[s.followcommand];
          include('MasterChange');
          s.followers += 1;
          delete t.stop;
        }
        text(' ');
      }
      text(' ');
      t.assigned6 = true;
      text(' ');
    }
    text('  ');
    include('LoadFollow');
    text(' ');
    delete s.groass;
    text(' ');
  }
  text(' ');
  if (s.cleargroup === 1) {
    text(' ');
    t.holder = s.gr1.name;
    text('  ');
    s.gr1 = { name: t.holder, state: 0, p1: -1, p2: -1, p3: -1, p4: -1 };
    text(' ');
  }
  text(' ');
  if (s.cleargroup === 2) {
    text(' ');
    t.holder = s.gr2.name;
    text('  ');
    s.gr2 = { name: t.holder, state: 0, p1: -1, p2: -1, p3: -1, p4: -1 };
    text(' ');
  }
  text(' ');
  if (s.cleargroup === 3) {
    text(' ');
    t.holder = s.gr3.name;
    text('  ');
    s.gr3 = { name: t.holder, state: 0, p1: -1, p2: -1, p3: -1, p4: -1 };
    text(' ');
  }
  text(' ');
  if (s.cleargroup === 4) {
    text(' ');
    t.holder = s.gr4.name;
    text('  ');
    s.gr4 = { name: t.holder, state: 0, p1: -1, p2: -1, p3: -1, p4: -1 };
    text(' ');
  }
  text(' ');
  if (s.cleargroup === 5) {
    text(' ');
    t.holder = s.gr5.name;
    text('  ');
    s.gr5 = { name: t.holder, state: 0, p1: -1, p2: -1, p3: -1, p4: -1 };
    text(' ');
  }
  text(' ');
  if (s.cleargroup === 6) {
    text(' ');
    t.holder = s.gr6.name;
    text('  ');
    s.gr6 = { name: t.holder, state: 0, p1: -1, p2: -1, p3: -1, p4: -1 };
    text(' ');
  }
  text(' ');
  if (s.cleargroup >= 1) {
    text(' ');
    if (s.cleargroup === 1) {
      text(' ');
      for (t.clear of values(s.npc)) {
        text(' ');
        if (t.clear.group1 === 1) {
          t.clear.group1 = 0;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.cleargroup === 2) {
      text(' ');
      for (t.clear of values(s.npc)) {
        text(' ');
        if (t.clear.group2 === 1) {
          t.clear.group2 = 0;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.cleargroup === 3) {
      text(' ');
      for (t.clear of values(s.npc)) {
        text(' ');
        if (t.clear.group3 === 1) {
          t.clear.group3 = 0;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.cleargroup === 4) {
      text(' ');
      for (t.clear of values(s.npc)) {
        text(' ');
        if (t.clear.group4 === 1) {
          t.clear.group4 = 0;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.cleargroup === 5) {
      text(' ');
      for (t.clear of values(s.npc)) {
        text(' ');
        if (t.clear.group5 === 1) {
          t.clear.group5 = 0;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.cleargroup === 6) {
      text(' ');
      for (t.clear of values(s.npc)) {
        text(' ');
        if (t.clear.group6 === 1) {
          t.clear.group6 = 0;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    delete s.cleargroup;
    text(' ');
  }
}
