// Migrated from Twine passage "ServiceEngine" (tags: nobr).
import { goto, include, random, s, setup, t, text } from '../../api';

export const meta = { name: 'ServiceEngine', tags: ['nobr'] };

export default function p_ServiceEngine() {
  if (s.quest_aria === 18 && s.rebpro === undefined) {
    t.blocks = true;
  }
  if (s.cancombj === true && s.comesfromdream === true) {
    text(' ');
    t.final = s.mbjid.random();
    text(' ');
    t.final += 1;
    text(' ');
    s.mbjgirl = 'av' + t.final;
    text(' ');
  }
  if (
    s.mbjgirl !== undefined &&
    s.mbjid.length >= 1 &&
    s.comesfromdream === true &&
    t.blocks === undefined &&
    t.final >= 0
  ) {
    text(' ');
    t.service = true;
    text(' ');
    include('IniTop');
    text(' ');
    s.avatars = 1;
    text(' ');
  }
  if (t.service === true && s.comesfromdream === true && s.noblow !== true) {
    text('  ');
    if (s.morningblow === true && s.busy !== 55 && s.busy !== 56) {
      s.blowgirl = 0;
    }
    text(' ');
    s.descroll = random(1, 4);
    text(' ');
    s.descroll2 = random(1, 4);
    text('  ');
    if (
      s.girlid === 13 &&
      s.masterlove >= 20 &&
      s.scarefactor <= 2 &&
      s.quest_cat <= 18 &&
      s.busy !== 55 &&
      s.busy !== 56
    ) {
      s.blowgirl = 1;
    }
    text(' ');
    if (s.morningblow === true && s.avatarunc !== true && s.bondage <= 0 && s.busy !== 55 && s.busy !== 56) {
      text(' ');
      if (
        s.willpower <= 19 ||
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 50 ||
        s.likeoral >= 75 ||
        t.catspec1 === true ||
        s.afraid >= 20
      ) {
        s.blowgirl = 1;
        s.blowngirl = 1;
      }
      text('  ');
      if (s.willpower >= 10 && s.afraid <= 19 && (s.scarefactor >= 3 || s.masterlove <= 9)) {
        s.blowgirl = 0;
      }
      text(' ');
      if (
        s.willpower >= 20 &&
        s.masterlove >= 75 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 49 &&
        s.likeoral <= 74
      ) {
        s.blowgirl = 1;
      }
      text(' ');
      if (s.scarefactor <= 24 && t.npc.traitaddict === 66 && t.npc.traitaddictstr >= 1) {
        if (s.blowgirl !== 1) {
          s.cumaddict = true;
        }
        s.blowgirl = 1;
      }
      text('  ');
      if (s.dayblock === 25 || s.dayblock === 26) {
        s.blowgirl = 0;
      }
      text(' ');
      if (s.dayblock >= 409 && s.dayblock <= 415) {
        s.blowgirl = 0;
      }
      text(' ');
    }
    text(' ');
    if (s.blowgirl >= 1) {
      text(' ');
      if (s.quickmbj !== true) {
        text(' ');
        s.action1 = true;
        text(' ');
        goto('Service');
        text(' ');
        t.gombj = true;
        text('  ');
      } else {
        text(' ');
        if (t.npc.oralxp <= 79) {
          t.npc.oralxp += 1;
          s.mbjoral = 1;
        }
        text(' ');
        s.mbjgo = true;
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) <= 39 && t.npc.masterlove <= 59) {
          text(' ');
          t.npc.masterlove -= 2;
          s.mbjbad = 2;
          text(' ');
          if (t.npc.willpower >= 1 || t.npc.scarefactor <= 2) {
            t.npc.scarefactor += 1;
            s.mbjbad2 = 1;
          }
          text(' ');
        }
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 75 || t.npc.likeoral >= 100) {
          text(' ');
          t.npc.happiness += 2;
          s.mbjhapp = 2;
          text(' ');
        }
        text(' ');
        t.npc.oralwear += 1;
        text(' ');
        if (s.cock >= 3) {
          t.npc.oralwear += 1;
        }
        text(' ');
        if (s.load >= 3 && t.npc.oralxp >= 40) {
          t.npc.semenswallowed += 70;
          t.npc.cummouth += 1;
        }
        text(' ');
        if (s.load <= 2 && t.npc.oralxp >= 10) {
          t.npc.semenswallowed += 3;
          t.npc.cummouth += 1;
        }
        text(' ');
        s.comesfromservice = true;
        text(' ');
        delete s.iscleaning;
        text(' ');
        delete s.isblowing;
        text(' ');
        delete s.blowgirl;
        text(' ');
        delete s.avIn_blowgirl;
        text(' ');
        delete s.av1;
        text(' ');
        delete s.av2;
        text(' ');
        delete s.top;
        text(' ');
        delete s.cums;
        text(' ');
        delete s.goodjob;
        text(' ');
        delete s.like;
        text(' ');
        delete s.like2;
        text(' ');
        s.interacting = false;
        text(' ');
      }
      text(' ');
      s.mbjav = s.girlid;
      text(' ');
    }
    text(' ');
    if (s.morningblow === true && s.blowgirl !== 1) {
      text(' ');
      t.noblow = true;
      text(' ');
    }
    text('  ');
    delete s.comesfromdream;
    text(' ');
  }
  delete s.avIn_morningblow;
}
