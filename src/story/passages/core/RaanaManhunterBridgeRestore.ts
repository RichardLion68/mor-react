// Migrated from Twine passage "RaanaManhunterBridgeRestore" (tags: nobr gray).
import { s, text } from '../../api';

export const meta = { name: 'RaanaManhunterBridgeRestore', tags: ['nobr', 'gray'] };

export default function p_RaanaManhunterBridgeRestore() {
  text('  ');
  if (s.raanaMhBridgeActive === true) {
    text('  ');
    if (s.raanaMhSavedManout !== undefined) {
      s.manout = s.raanaMhSavedManout;
    }
    text(' ');
    if (s.raanaMhSavedTakenUndefined === true) {
      delete s.taken;
    } else {
      s.taken = s.raanaMhSavedTaken;
    }
    text(' ');
    s.takensl = s.raanaMhSavedTakensl;
    text(' ');
    s.wopos = s.raanaMhSavedWopos;
    text(' ');
    if (s.raanaMhSavedReturn !== undefined) {
      s.return = s.raanaMhSavedReturn;
    } else {
      delete s.return;
    }
    text(' ');
    s.scaving = 57;
    text(' ');
    s.pic = 87;
    text(' ');
    s.action = 0;
    text(' ');
    s.action1 = false;
    text(' ');
    s.event = 0;
    text(' ');
    delete s.takeslot;
    text(' ');
    delete s.tookbody;
    text(' ');
    delete s.newrandie;
    text(' ');
    delete s.noclick;
    text(' ');
    delete s.raanaMhBridgeActive;
    text(' ');
    delete s.raanaMhBridgeCommitted;
    text(' ');
    delete s.raanaMhSavedTakenUndefined;
    text(' ');
    delete s.raanaMhSavedTaken;
    text(' ');
    delete s.raanaMhSavedTakensl;
    text(' ');
    delete s.raanaMhSavedWopos;
    text(' ');
    delete s.raanaMhSavedManout;
    text(' ');
    delete s.raanaMhSavedReturn;
    text(' ');
    delete s.raanaMhBridgeSourceSlot;
    text(' ');
    delete s.raanaMhBridgeSourceBed;
    text(' ');
    delete s.raanaMhBridgeGrade;
    text(' ');
    delete s.raanaMhBridgeSex;
    text(' ');
    delete s.raanaMhBridgeMap;
    text(' ');
    delete s.raanaMhBridgeGroup;
    text(' ');
  }
  text(' ');
}
