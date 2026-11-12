// Migrated from Twine passage "YardFood" (tags: nobr).
import { include, s, t, text } from '../../api';

export const meta = { name: 'YardFood', tags: ['nobr'] };

export default function p_YardFood() {
  t.yardfood = 0;
  s.byards = 0;
  if (s.mch.yardslot1.type === 9) {
    text(' ');
    t.food = s.mch.yardslot1;
    text(' ');
    include('FoodEf');
    text(' ');
    s.byards += 1;
    text(' ');
  }
  text(' ');
  if (s.mch.yardslot2.type === 9) {
    text(' ');
    t.food = s.mch.yardslot2;
    text(' ');
    include('FoodEf');
    text(' ');
    s.byards += 1;
    text(' ');
  }
  text(' ');
  if (s.mch.yardslot3.type === 9) {
    text(' ');
    t.food = s.mch.yardslot3;
    text(' ');
    include('FoodEf');
    text(' ');
    s.byards += 1;
    text(' ');
  }
  text(' ');
  if (s.mch.yardslot4.type === 9) {
    text(' ');
    t.food = s.mch.yardslot4;
    text(' ');
    include('FoodEf');
    text(' ');
    s.byards += 1;
    text(' ');
  }
  text(' ');
  if (s.mch.yardslot5.type === 12) {
    text(' ');
    t.food = s.mch.yardslot5;
    text(' ');
    include('FoodEf');
    text(' ');
    s.byards += 1;
    text(' ');
  }
  if (s.mch.yardslot1.type === 1 && s.mch.yardslot1.level >= 1) {
    t.yardfood += 3;
  }
  if (s.quest_ave >= 3 && s.mch.yardslot9.level2 >= 1) {
    text(' ');
    if (s.mch.yardslot9.type === 15) {
      text(' ');
    }
    text(' ');
  }
  if (s.ownpot >= 1) {
    t.yardfood += 1;
  }
  if (s.gardenskill >= 25 && s.gardenskill <= 49) {
    t.yardfood *= 1.25;
  }
  if (s.gardenskill >= 50 && s.gardenskill <= 74) {
    t.yardfood *= 1.5;
  }
  if (s.gardenskill >= 75 && s.gardenskill <= 129) {
    t.yardfood *= 2;
  }
  if (s.gardenskill >= 130) {
    t.yardfood *= 3;
  }
  if (s.gardenskill === undefined && s.didgarden === undefined) {
    t.yardfood *= 0.75;
  }
  t.yardfood = Math.round(t.yardfood);
  t.finalyard = t.yardfood;
  s.foodstuffadd += t.yardfood;
}
