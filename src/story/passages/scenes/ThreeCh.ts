// Migrated from Twine passage "ThreeCh" (tags: nobr).
import { s, t, text } from '../../api';

export const meta = { name: 'ThreeCh', tags: ['nobr'] };

export default function p_ThreeCh() {
  if (
    t.npc.girlid === 1 &&
    s.npc.av20.busy === 0 &&
    s.npc.av20.state >= 1 &&
    s.npc.av20.avatarunc !== true &&
    s.npc.av20.health >= 5 &&
    s.npc.av20.tempstamina >= 5
  ) {
    text(' ');
    t.threeok = true;
    text(' ');
  }
  if (
    t.npc.girlid === 20 &&
    s.npc.av1.busy === 0 &&
    s.npc.av1.state >= 1 &&
    s.npc.av1.avatarunc !== true &&
    s.npc.av1.health >= 5 &&
    s.npc.av1.tempstamina >= 5
  ) {
    text(' ');
    t.threeok = true;
    text(' ');
  }
  text(' <</if>>');
}
