// Migrated from Twine passage "NewCloth" (tags: nobr).
import { s, t, text } from '../../api';

export const meta = { name: 'NewCloth', tags: ['nobr'] };

export default function p_NewCloth() {
  if (s.wenttosed !== true && t.checksed === true) {
    text(' ');
    if (s.av_wear !== 'harness' && s.av_wear !== 'harness2' && s.av_wear !== 'naked') {
      text(' ');
      s.bra = 1;
      text(' ');
      s.topless = false;
      text(' ');
      s.ubody = 1;
      text(' ');
      s.panties = 1;
      text(' ');
      s.pants = 1;
      text(' ');
    }
    text(' ');
    if (s.av_wear === 'string' || s.av_wear === 'lace' || s.av_wear === 'undies') {
      text(' ');
      s.ubody = 0;
      text(' ');
      s.pants = 0;
      text(' ');
    }
    text(' ');
    if (s.av_wear === 'harness' || s.av_wear === 'harness2' || s.av_wear === 'naked') {
      text(' ');
      s.bra = 0;
      text(' ');
      s.topless = true;
      text(' ');
      s.ubody = 0;
      text(' ');
      s.panties = 0;
      text(' ');
      s.pants = 0;
      text(' ');
    }
    text(' ');
    s.wenttosed = true;
    text(' ');
  }
  if (t.nowininv === true && s.av_before !== undefined) {
    text(' ');
    t.av_before = s.av_before;
    text(' ');
  }
  if (s.getnaked === true) {
    text(' ');
    if (s.interdress === true) {
      text(' ');
      s.undress = true;
      text(' ');
      delete s.interdress;
      text(' ');
    }
    text(' ');
    if (t.isinwife === true) {
      text(' ');
      t.av_before = s.w_wear;
      text(' ');
      s.w_wear = 'naked';
      text(' ');
      s.w_naked = true;
      text(' ');
    } else {
      text(' ');
      t.av_before = s.av_wear;
      text(' ');
      s.av_wear = 'naked';
      text(' ');
      s.naked = true;
      text(' ');
    }
    text(' ');
    delete s.getnaked;
    text(' ');
  }
  if (t.av_before === 'string') {
    s.ownstring += 1;
  }
  if (t.av_before === 'lace') {
    s.ownlace += 1;
  }
  if (t.av_before === 'lake') {
    s.ownlake += 1;
  }
  if (t.av_before === 'formal') {
    s.owngown += 1;
  }
  if (t.av_before === 'formal2') {
    s.owngown2 += 1;
  }
  if (t.av_before === 'holiday') {
    s.ownholiday += 1;
  }
  if (t.av_before === 'eden') {
    s.owneden += 1;
  }
  if (t.av_before === 'riding') {
    s.ownriding += 1;
  }
  if (t.av_before === 'maid' && t.npc.sex === 0) {
    s.ownmaid += 1;
  }
  if (t.av_before === 'maid' && t.npc.sex === 1) {
    s.ownsuit += 1;
  }
  if (t.av_before === 'harness') {
    s.ownharness += 1;
  }
  if (t.av_before === 'harness2') {
    s.ownharness2 += 1;
  }
  if (t.av_before === 'hakusan') {
    s.ownhakusan += 1;
  }
  delete s.av_before;
  delete s.w_before;
  if (s.av_wear === 'harness' || s.av_wear === 'harness2' || s.av_wear === 'naked') {
    text(' ');
    s.naked = true;
    text(' ');
  } else {
    text(' ');
    s.naked = false;
    text(' ');
  }
  if (s.w_wear === 'harness' || s.w_wear === 'harness2' || s.w_wear === 'naked') {
    text(' ');
    s.w_naked = true;
    text(' ');
  } else {
    text(' ');
    s.w_naked = false;
    text(' ');
  }
}
