// Migrated from Twine passage "RaanaCapturedSend" (tags: nobr).
import { goto, link, s, setup, t, text } from '../../api';

export const meta = { name: 'RaanaCapturedSend', tags: ['nobr'] };

export default function p_RaanaCapturedSend() {
  text('  ');
  if (setup.raanaModuleEnabledV16146('captive_dispatch')) {
    text(' ');
    if (s.raanaCaptDest === 'sera') {
      text(' ');
      s.cash -= 100;
      s.faction.warlord1.men += 1;
      text(' ');
      if (s.faction.warlord1.power >= 100) {
        s.faction.warlord1.standfill += 15;
      } else {
        s.faction.warlord1.standing += 1;
      }
      text(' ');
      if (s.faction.warlord1.power <= 999) {
        s.faction.warlord1.power += 1;
      }
      text(' ');
    } else if (s.raanaCaptDest === 'kahill') {
      s.cash -= 100;
      s.mch.yardslot10.other5 += 1;
      text(' ');
    } else if (s.raanaCaptDest === 'silfren') {
      s.cash -= 100;
      s.mch.yardslot11.other5 += 1;
      text(' ');
    } else if (s.raanaCaptDest === 'darkmere') {
      s.cash -= 100;
      s.mch.yardslot20.other5 += 1;
      text(' ');
    }
    text(' ');
    t.raanaMhDispatchBridge = s.raanaMhBridgeActive === true;
    text(' ');
    if (t.raanaMhDispatchBridge !== true) {
      text(' ');
      if (s.takeslot === 1) {
        s.taken.slot1.state = 0;
      } else if (s.takeslot === 2) {
        s.taken.slot2.state = 0;
      } else if (s.takeslot === 3) {
        s.taken.slot3.state = 0;
      } else if (s.takeslot === 4) {
        s.taken.slot4.state = 0;
      } else if (s.takeslot === 5) {
        s.taken.slot5.state = 0;
      } else if (s.takeslot === 6) {
        s.taken.slot6.state = 0;
      }
      text(' ');
    }
    text(' ');
    s.takensl -= 1;
    if (s.takensl < 0) {
      s.takensl = 0;
    }
    text(' ');
    delete s.newrandie;
    delete s.raanaCaptDest;
    delete s.takeslot;
    delete s.tookbody;
    text(' ');
    s.scaving = 57;
    s.action = 0;
    s.action1 = false;
    s.event = 0;
    text('  ');
    if (t.raanaMhDispatchBridge === true) {
      s.return = 'RaanaManhunterBridgeCancel';
      delete s.raanaCaptReturn;
    } else if (s.raanaCaptReturn !== undefined) {
      s.return = s.raanaCaptReturn;
      delete s.raanaCaptReturn;
    }
    text(' ');
    delete s.noclick;
    text(' ');
    goto('BusinessEngine');
    text(' ');
  } else {
    text(' ');
    delete s.raanaCaptDest;
    delete s.raanaCaptReturn;
    text(' Direct captive dispatch is disabled. ');
    link('Return', 'SlaveHall');
    text(' ');
  }
  text(' ');
}
