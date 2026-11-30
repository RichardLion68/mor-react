// Migrated from Twine passage "ClothReset".
import { include, s, setup, t, text } from '../../api';

export const meta = { name: 'ClothReset', tags: [] };

export default function p_ClothReset() {
  if (s.invhold >= 490) {
    text(' ');
    if (
      s.av_wear === 'naked' ||
      s.av_wear === 'harness' ||
      s.av_wear === 'harness2' ||
      s.av_wear === 'lace' ||
      s.av_wear === 'string' ||
      s.av_wear === 'undies'
    ) {
      text(' ');
      if (
        s.willpower >= 20 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
        s.bondage <= 0 &&
        s.avatarunc !== true &&
        s.masterlove <= 79
      ) {
        text(' ');
        s.av_before = s.av_wear;
        text(' ');
        s.av_wear = 'casual';
        text(' ');
        if (s.traitmat >= 60 && s.owngown2 >= 1) {
          s.owngown2 -= 1;
          s.av_wear = 'formal2';
        }
        text(' ');
      }
      text(' ');
      include('ClothCheck');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.av_wear === 'naked') {
    text(' ');
    if (
      s.willpower >= 30 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
      s.bondage <= 0 &&
      s.avatarunc !== true &&
      s.masterlove <= 79
    ) {
      text(' ');
      s.av_wear = 'casual';
      text(' ');
    }
    text(' ');
  }
}
