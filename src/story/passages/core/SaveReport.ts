// Migrated from Twine passage "SaveReport" (tags: nobr).
import { clone, continueLoop, entries, loop, s, t, text } from '../../api';

export const meta = { name: 'SaveReport', tags: ['nobr'] };

export default function p_SaveReport() {
  t.npc_current = s.npc;
  t.npc_compare = s.npc_am;
  loop(entries(t.npc_current), ([k, v]) => {
    t.current = k;
    t.chs = v;
    text('        ');
    if (t.npc_current[t.current].girlid === undefined || t.chs.state != 1) {
      text('    \t');
      continueLoop();
      text('    ');
    }
    text('        ');
    t.currentuid = String(t.npc_current[t.current].girlid) + String(t.npc_current[t.current].actnpc);
    text('    ');
    t.compareuid = String(t.npc_compare[t.current].girlid) + String(t.npc_compare[t.current].actnpc);
    text('       ');
    if (t.currentuid != t.compareuid) {
      text('   \t');
      continueLoop();
      text('   ');
    }
    text('      ');
    t.chs.reports = [];
    text('   ');
    t.chs.reports.push([], [], [], []);
    text('     ');
    if (s.gathererloot) {
      text('     ');
      if (t.currentuid in s.gathererloot) {
        text('       ');
        t.chs.reports[s.gathererloot[t.currentuid][0]] = clone(s.gathererloot[t.currentuid][1]);
        text('     ');
      }
      text('   ');
    }
    text('          ');
    if (t.npc_compare) {
      text('   ');
      t.chs2 = t.npc_compare[t.current];
      text('            ');
      if (t.chs.state >= 1) {
        text('     ');
        t.attributes = [
          ['health', 'Health:'],
          ['tempstamina', 'Stam. Points:'],
          ['masterlove', 'Affection:'],
          ['respect', 'Respect:'],
          ['afraid', 'Fear:'],
          ['scarefactor', 'Anger:'],
          ['hate', 'Hate:'],
          ['happiness', 'Happiness:'],
          ['likesadist', 'Corruption:'],
          ['lesbian', 'Lesbian Devotion:'],
          ['aca', 'Academics:'],
          ['tech', 'Science:'],
          ['admin', 'Administration:'],
          ['med', 'Medicine:'],
          ['discipline', 'Discipline:'],
          ['domestic', 'Domestic:'],
          ['acro', 'Acrobatics:'],
          ['ranged', 'Ranged combat:'],
          ['melee', 'Melee combat:'],
          ['dancing', 'Dancing:'],
          ['per', 'Performance:'],
          ['singing', 'Singing:'],
          ['occult', 'Occult:'],
          ['garden', 'Gardening:'],
          ['survival', 'Survival:'],
          ['pussyxp', 'Vaginal skill:'],
          ['analxp', 'Anal proficiency:'],
          ['oralxp', 'Oral skill:'],
          ['deepxp', 'Deepthroat skill:'],
          ['kissingxp', 'Kissing skill:'],
          ['str', 'Strength:'],
          ['dex', 'Dexterity:'],
          ['maxstamina', 'Stamina:'],
          ['int', 'Intelligence:'],
          ['willpower', 'Willpower:'],
          ['kind', 'Kindness:'],
          ['charisma', 'Charisma:'],
          ['aw', 'Weight:'],
          ['warfame', 'Fame:'],
          ['prest', 'Prestige:'],
          ['prostscore', 'Notoriety:'],
        ];
        text('          ');
        for ([t.counter, t.attr] of entries(t.attributes)) {
          text('       ');
          t.key = t.attr[0];
          text('       ');
          t.label = t.attr[1];
          text('                    ');
          t.diff = t.chs[t.key] - t.chs2[t.key];
          text('              ');
          if (!t.chs.reports[0].includes(t.label)) {
            text('         ');
            t.chs.reports[0].push(t.label);
            text('       \t');
            t.chs.reports[1].push(t.diff);
            text('        ');
          } else {
            text('       \t');
            t.chs.reports[1][t.counter] += t.diff;
            text('       ');
          }
          text('                      ');
        }
        text('         ');
      }
      text('   ');
    }
    text('    ');
  });
}
