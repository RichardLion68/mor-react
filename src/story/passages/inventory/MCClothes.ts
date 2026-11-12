// Migrated from Twine passage "MCClothes" (tags: nobr).
import { s, t } from '../../api';

export const meta = { name: 'MCClothes', tags: ['nobr'] };

export default function p_MCClothes() {
  t.mastercharm = s.mastercharm;
  t.masterbeauty = s.masterbeauty;
  if (s.mcwear === 'robe') {
    t.mastercharm += 1;
  }
  if (s.mcwear === 'suit') {
    t.mastercharm += 2;
    t.masterbeauty += 2;
  }
  if (s.mcwear === 'ironcape') {
    t.mastercharm += 2;
    t.masterbeauty += 1;
  }
  if (s.mcjew === 'necklace3') {
    t.mastercharm += 1;
    t.masterbeauty += 2;
  }
  if (s.mcjew === 'necklace4') {
    t.mastercharm += 2;
    t.masterbeauty += 2;
  }
  if (s.mcjew === 'necklace5') {
    t.mastercharm += 3;
    t.masterbeauty += 3;
  }
  if (s.mcjew === 'herald') {
    t.mastercharm += 5;
    t.masterbeauty += 1;
  }
}
