// Migrated from Twine passage "RaanaUrbanTitanDailyResolveV1663" (tags: nobr gray).
import { include, s, setup, t, text } from '../../api';

export const meta = { name: 'RaanaUrbanTitanDailyResolveV1663', tags: ['nobr', 'gray'] };

export default function p_RaanaUrbanTitanDailyResolveV1663() {
  if (setup.raanaNeighborRaidPendingV1607() === true) {
    text(' ');
    include('GuardPool');
    text(' ');
    t.raanaNeighborRaidResult = setup.raanaNeighborRaidResolvePendingV1607();
    text(' ');
    if (t.raanaNeighborRaidResult !== null && t.raanaNeighborRaidResult.kidnapped !== null) {
      text(' ');
      t.raanaKidKey = t.raanaNeighborRaidResult.kidnapped.key;
      text(' ');
      if (s.npc[t.raanaKidKey] !== undefined) {
        text('   ');
        t.raanaKidOldActiveV1666 = s.activenpc;
        text(' ');
        t.raanaKidVictimIndexV1666 = Object.keys(s.npc).indexOf(String(t.raanaKidKey));
        text(' ');
        if (t.raanaKidVictimIndexV1666 >= 0) {
          text(' ');
          s.activenpc = t.raanaKidVictimIndexV1666;
          text(' ');
          s.workchange = 99;
          include('MasterChange');
          text(' ');
          if (t.raanaKidOldActiveV1666 === undefined) {
            delete s.activenpc;
          } else {
            s.activenpc = t.raanaKidOldActiveV1666;
          }
          text(' ');
        }
        text('  ');
        t.raanaKidVictimV1666 = s.npc[t.raanaKidKey];
        text(' ');
        t.raanaKidVictimV1666.state = -1;
        t.raanaKidVictimV1666.dayblock = 998;
        t.raanaKidVictimV1666.busy = 0;
        t.raanaKidVictimV1666.program = 0;
        t.raanaKidVictimV1666.teacher = 0;
        text(' ');
        t.raanaKidVictimV1666.raanaTitanKidnapNeedsFinalize = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
