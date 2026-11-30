// Migrated from Twine passage "ClothCheck".
import { include, s, setup, t, text } from '../../api';

export const meta = { name: 'ClothCheck', tags: [] };

export default function p_ClothCheck() {
  if (s.invhold >= 0) {
    text(' ');
    include('NewCloth');
    text(' ');
  } else {
    text('  ');
    if (t.clothi === true) {
      text(' ');
      if (s.w_wear !== s.w_cloth && s.hwife >= 1) {
        text(' ');
        if (s.w_willpower <= 9 || s.w_likesadist >= 40 || s.w_traitperv >= 100 || s.w_masterlove >= 80) {
          t.harok0 = true;
        }
        text(' ');
        if (s.w_cloth === 'casual') {
          s.w_before = s.w_wear;
          s.w_wear = 'casual';
        }
        text(' ');
        if (s.w_cloth === 'undies') {
          s.w_before = s.w_wear;
          s.w_wear = 'undies';
        }
        text(' ');
        if (s.w_cloth === 'naked' && t.harok0 === true) {
          s.w_before = s.av_wear;
          s.w_wear = 'naked';
          s.w_naked = true;
          s.w_topless = true;
          text(' ');
          s.w_lbody = true;
          text(' ');
          s.w_bra = 0;
          text(' ');
          s.w_panties = 0;
          text(' ');
          s.w_pants = 0;
          text(' ');
          s.w_ubody = 0;
          text(' ');
        }
        text(' ');
        if (s.w_cloth === 'harness' && s.ownharness >= 1 && t.harok0 === true) {
          s.w_before = s.av_wear;
          s.ownharness -= 1;
          s.w_wear = 'harness';
        }
        text(' ');
        if (s.w_cloth === 'harness2' && s.ownharness2 >= 1 && t.harok0 === true) {
          s.w_before = s.w_wear;
          s.ownharness2 -= 1;
          s.w_wear = 'harness2';
        }
        text(' ');
        if (s.w_cloth === 'formal' && s.owngown >= 1) {
          s.w_before = s.w_wear;
          s.owngown -= 1;
          s.w_wear = 'formal';
        }
        text(' ');
        if (s.w_cloth === 'formal2' && s.owngown2 >= 1) {
          s.w_before = s.w_wear;
          s.owngown2 -= 1;
          s.w_wear = 'formal2';
        }
        text(' ');
      }
      text(' ');
      if (s.av_wear !== s.av_cloth && s.avatars >= 1 && s.girlid >= 1) {
        text(' ');
        if (
          s.willpower <= 9 ||
          setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40 ||
          s.traitperv >= 100 ||
          s.masterlove >= 80
        ) {
          t.harok1 = true;
        } else {
          t.harok1 = false;
        }
        text(' ');
        if (s.av_cloth === 'casual') {
          s.av_before = s.av_wear;
          s.av_wear = 'casual';
        }
        text(' ');
        if (s.av_cloth === 'undies') {
          s.av_before = s.av_wear;
          s.av_wear = 'undies';
        }
        text(' ');
        if (s.av_cloth === 'naked' && t.harok1 === true) {
          s.av_before = s.av_wear;
          s.av_wear = 'naked';
          s.naked = true;
          s.topless = true;
          text(' ');
          s.lbody = true;
          text(' ');
          s.bra = 0;
          text(' ');
          s.panties = 0;
          text(' ');
          s.pants = 0;
          text(' ');
          s.ubody = 0;
          text(' ');
        }
        text(' ');
        if (s.av_cloth === 'harness' && s.ownharness >= 1 && t.harok1 === true) {
          s.av_before = s.av_wear;
          s.ownharness -= 1;
          s.av_wear = 'harness';
        }
        text(' ');
        if (s.av_cloth === 'harness2' && s.ownharness2 >= 1 && t.harok1 === true) {
          s.av_before = s.av_wear;
          s.ownharness2 -= 1;
          s.av_wear = 'harness2';
        }
        text(' ');
        if (s.av_cloth === 'formal' && s.owngown >= 1) {
          s.av_before = s.av_wear;
          s.owngown -= 1;
          s.av_wear = 'formal';
        }
        text(' ');
        if (s.av_cloth === 'formal2' && s.owngown2 >= 1) {
          s.av_before = s.av_wear;
          s.owngown2 -= 1;
          s.av_wear = 'formal2';
        }
        text(' ');
      }
      text(' ');
      if (s.avIn_wear !== s.avIn_cloth && s.avatars >= 2 && s.avIn_girlid >= 1) {
        text(' ');
        if (s.avIn_willpower <= 9 || s.avIn_likesadist >= 40 || s.avIn_traitperv >= 100 || s.avIn_masterlove >= 80) {
          t.harok2 = true;
        } else {
          t.harok2 = false;
        }
        text(' ');
        if (s.avIn_cloth === 'casual') {
          s.avIn_before = s.av_wear;
          s.avIn_wear = 'casual';
        }
        text(' ');
        if (s.avIn_cloth === 'undies') {
          s.avIn_before = s.av_wear;
          s.avIn_wear = 'undies';
        }
        text(' ');
        if (s.avIn_cloth === 'naked' && t.harok2 === true) {
          s.avIn_before = s.avIn_wear;
          s.avIn_wear = 'naked';
          s.avIn_naked = true;
          s.avIn_topless = true;
          text(' ');
          s.avIn_lbody = true;
          text(' ');
          s.avIn_bra = 0;
          text(' ');
          s.avIn_panties = 0;
          text(' ');
          s.avIn_pants = 0;
          text(' ');
          s.avIn_ubody = 0;
        }
        text(' ');
        if (s.avIn_cloth === 'harness' && s.ownharness >= 1 && t.harok2 === true) {
          s.avIn_before = s.avIn_wear;
          s.ownharness -= 1;
          s.avIn_wear = 'harness';
        }
        text(' ');
        if (s.avIn_cloth === 'harness2' && s.ownharness2 >= 1 && t.harok2 === true) {
          s.avIn_before = s.avIn_wear;
          s.ownharness2 -= 1;
          s.avIn_wear = 'harness2';
        }
        text(' ');
        if (s.avIn_cloth === 'formal' && s.owngown >= 1) {
          s.avIn_before = s.avIn_wear;
          s.owngown -= 1;
          s.avIn_wear = 'formal';
        }
        text(' ');
        if (s.avIn_cloth === 'formal2' && s.owngown2 >= 1) {
          s.avIn_before = s.avIn_wear;
          s.owngown2 -= 1;
          s.avIn_wear = 'formal2';
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.getnaked === true) {
      text(' ');
      s.topless = true;
      text(' ');
      s.lbody = true;
      text(' ');
      s.bra = 0;
      text(' ');
      s.panties = 0;
      text(' ');
      s.pants = 0;
      text(' ');
      s.ubody = 0;
      text(' ');
      s.av_before = s.av_wear;
      text(' ');
      s.av_wear = 'naked';
      text(' ');
      delete s.getnaked;
      text(' ');
    }
    text(' ');
    if (s.w_before === 'string') {
      s.ownstring += 1;
    }
    text(' ');
    if (s.w_before === 'lace') {
      s.ownlace += 1;
    }
    text(' ');
    if (s.w_before === 'lake') {
      s.ownlake += 1;
    }
    text(' ');
    if (s.w_before === 'formal') {
      s.owngown += 1;
    }
    text(' ');
    if (s.w_before === 'formal2') {
      s.owngown2 += 1;
    }
    text(' ');
    if (s.w_before === 'holiday') {
      s.ownholiday += 1;
    }
    text(' ');
    if (s.w_before === 'eden') {
      s.owneden += 1;
    }
    text(' ');
    if (s.w_before === 'harness') {
      s.ownharness += 1;
    }
    text(' ');
    if (s.w_before === 'harness2') {
      s.ownharness2 += 1;
    }
    text(' ');
    if (s.av_before === 'string') {
      s.ownstring += 1;
    }
    text(' ');
    if (s.av_before === 'lace') {
      s.ownlace += 1;
    }
    text(' ');
    if (s.av_before === 'lake') {
      s.ownlake += 1;
    }
    text(' ');
    if (s.av_before === 'formal') {
      s.owngown += 1;
    }
    text(' ');
    if (s.av_before === 'formal2') {
      s.owngown2 += 1;
    }
    text(' ');
    if (s.av_before === 'holiday') {
      s.ownholiday += 1;
    }
    text(' ');
    if (s.av_before === 'eden') {
      s.owneden += 1;
    }
    text(' ');
    if (s.av_before === 'harness') {
      s.ownharness += 1;
    }
    text(' ');
    if (s.av_before === 'harness2') {
      s.ownharness2 += 1;
    }
    text(' ');
    if (s.avIn_before === 'string') {
      s.ownstring += 1;
    }
    text(' ');
    if (s.avIn_before === 'lace') {
      s.ownlace += 1;
    }
    text(' ');
    if (s.avIn_before === 'lake') {
      s.ownlake += 1;
    }
    text(' ');
    if (s.avIn_before === 'formal') {
      s.owngown += 1;
    }
    text(' ');
    if (s.avIn_before === 'formal2') {
      s.owngown2 += 1;
    }
    text(' ');
    if (s.avIn_before === 'holiday') {
      s.ownholiday += 1;
    }
    text(' ');
    if (s.avIn_before === 'eden') {
      s.owneden += 1;
    }
    text(' ');
    if (s.avIn_before === 'harness') {
      s.ownharness += 1;
    }
    text(' ');
    if (s.avIn_before === 'harness2') {
      s.ownharness2 += 1;
    }
    text(' ');
    delete s.av_before;
    text(' ');
    delete s.avIn_before;
    text(' ');
    delete s.w_before;
    text('  ');
    if (s.ismaking !== true || s.wifesedcheck === true) {
      text(' ');
      if (s.av_wear === 'casual') {
        text(' ');
        s.bra = 1;
        text(' ');
        s.ubody = 1;
        text(' ');
        s.panties = 1;
        text(' ');
        s.pants = 1;
        text(' ');
        t.casual = true;
        text(' ');
      }
      text(' ');
      if (s.av_wear === 'formal') {
        text(' ');
        s.bra = 1;
        text(' ');
        s.ubody = 2;
        text(' ');
        s.panties = 1;
        text(' ');
        s.pants = 0;
        text(' ');
        t.gown = true;
        text(' ');
      }
      text(' ');
      if (s.av_wear === 'formal2' || s.av_wear === 'eden') {
        text(' ');
        s.bra = 1;
        text(' ');
        s.ubody = 3;
        text(' ');
        s.panties = 1;
        text(' ');
        s.pants = 0;
        text(' ');
        t.gown2 = true;
        text(' ');
      }
      text(' ');
      if (s.av_wear === 'riding') {
        text(' ');
        s.bra = 1;
        text(' ');
        s.ubody = 3;
        text(' ');
        s.panties = 1;
        text(' ');
        s.pants = 3;
        text(' ');
        t.riding = true;
        text(' ');
      }
      text(' ');
      if (s.av_wear === 'undies') {
        text(' ');
        s.bra = 1;
        text(' ');
        s.ubody = 0;
        text(' ');
        s.panties = 1;
        text(' ');
        s.pants = 0;
        text(' ');
        t.underwear = true;
        text(' ');
      }
      text(' ');
      if (s.av_wear === 'string' || s.av_wear === 'lace') {
        text(' ');
        s.bra = 2;
        text(' ');
        s.ubody = 0;
        text(' ');
        s.panties = 2;
        text(' ');
        s.pants = 0;
        text(' ');
        t.string = true;
        text(' ');
      }
      text(' ');
      if (s.av_wear === 'harness' || s.av_wear === 'harness2') {
        text(' ');
        s.bra = 0;
        text(' ');
        s.ubody = 0;
        text(' ');
        s.panties = 0;
        text(' ');
        s.pants = 0;
        text(' ');
        t.harness = true;
        text(' ');
      }
      text(' ');
      if (s.av_wear === 'holiday') {
        text(' ');
        s.bra = 1;
        text(' ');
        s.ubody = 1;
        text(' ');
        s.panties = 1;
        text(' ');
        s.pants = 0;
        text(' ');
        t.casual = true;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.bra === 0 && s.ubody === 0) {
      text(' ');
      s.topless = true;
      text(' ');
    }
    text(' ');
    if (s.bra >= 1 || s.ubody >= 1) {
      text(' ');
      s.topless = false;
      text(' ');
      s.naked = false;
      text(' ');
    }
    text(' ');
    if (s.panties === 0 && s.pants === 0) {
      text(' ');
      s.lbody = true;
      text(' ');
    }
    text(' ');
    if (s.panties >= 1 || s.pants >= 1) {
      text(' ');
      s.lbody = false;
      text(' ');
      s.naked = false;
      text(' ');
    }
    text(' ');
    if (s.naked !== true) {
      text(' ');
      if (s.topless === true && s.lbody === true && s.av_wear !== 'harness' && s.av_wear !== 'harness2') {
        text(' ');
        s.getnaked = true;
      } else {
        s.naked = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.getnaked === true) {
      text(' ');
      s.topless = true;
      text(' ');
      s.lbody = true;
      text(' ');
      s.bra = 0;
      text(' ');
      s.panties = 0;
      text(' ');
      s.pants = 0;
      text(' ');
      s.ubody = 0;
      text(' ');
      s.av_before = s.av_wear;
      text(' ');
      s.av_wear = 'naked';
      text(' ');
      s.naked = true;
      text(' ');
      delete s.getnaked;
      text(' ');
    }
    text(' ');
    if (s.av_before === 'string') {
      s.ownstring += 1;
    }
    text(' ');
    if (s.av_before === 'lace') {
      s.ownlace += 1;
    }
    text(' ');
    if (s.av_before === 'lake') {
      s.ownlake += 1;
    }
    text(' ');
    if (s.av_before === 'formal') {
      s.owngown += 1;
    }
    text(' ');
    if (s.av_before === 'formal2') {
      s.owngown2 += 1;
    }
    text(' ');
    if (s.av_before === 'holiday') {
      s.ownholiday += 1;
    }
    text(' ');
    if (s.av_before === 'eden') {
      s.owneden += 1;
    }
    text(' ');
    if (s.av_before === 'harness') {
      s.ownharness += 1;
    }
    text(' ');
    if (s.av_before === 'harness2') {
      s.ownharness2 += 1;
    }
    text(' ');
    if (s.av_before === 'maid') {
      s.ownmaid += 1;
    }
    text(' ');
    delete s.av_before;
    text('  ');
    if (s.topless === true) {
      text(' ');
      s.boobparts = 'naked breasts';
      text(' ');
    }
    text(' ');
    if (s.topless === false) {
      text(' ');
      s.boobparts = 'breasts';
      text(' ');
    }
    text(' ');
    if (s.lbody === true) {
      text(' ');
      s.pussypart = 'naked pussy';
      text(' ');
    }
    text(' ');
    if (s.panties === 1 && s.pants === 0) {
      text(' ');
      s.pussypart = 'panties';
      text(' ');
    }
    text(' ');
    if (s.pants === 1) {
      text(' ');
      s.pussypart = 'groin';
      text(' ');
    }
    text(' ');
    if (s.ubody === 1) {
      s.ubodypart = 'sweater';
    }
    text(' ');
    if (s.ubody === 2) {
      s.ubodypart = 'dress';
    }
    text(' ');
    if (s.ubody === 3) {
      s.ubodypart = 'riding jacket';
    }
    text(' ');
    if (s.panties === 1) {
      s.pantiespart = 'panties';
    }
    text(' ');
    if (s.panties === 2) {
      s.pantiespart = 'thongs';
    }
    text(' ');
    if (s.w_wear !== 'naked') {
      s.w_naked = false;
    }
    text(' ');
    delete s.wifesedcheck;
    text('  ');
  }
}
