// Migrated from Twine passage "SpankPics" (tags: nobr).
import { image, s, t, text } from '../../api';

export const meta = { name: 'SpankPics', tags: ['nobr'] };

export default function p_SpankPics() {
  if (s.pic === 200) {
    text('  ');
    if (s.naked === true) {
      text(' ');
      image(t.img + 'spank1.jpg');
      text(' ');
    } else {
      text(' ');
      image(t.img + 'spank2.jpg');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.pic === 201) {
    text('  ');
    if (t.panties >= 1) {
      text('  ');
      image(t.img + 'spank3.jpg');
      text(' ');
    } else {
      text('  ');
      if (t.spankmarks <= 14) {
        text('  ');
        image(t.img + 'spank4.jpg');
        text(' ');
      } else {
        text('  ');
        image(t.img + 'spank4.jpg');
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.pic === 202) {
    text('  ');
    if (t.panties === 1) {
      text(' ');
      image(t.img + 'spank6.jpg');
      text(' ');
    } else {
      text(' ');
      image(t.img + 'spank6b.jpg');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.pic === 203) {
    text('  ');
    if (t.panties === 1) {
      text(' ');
      image(t.img + 'spank7.jpg');
      text(' ');
    } else {
      text(' ');
      image(t.img + 'spank8.jpg');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.pic === 204) {
    text('  ');
    image(t.img + 'spank9.jpg');
    text(' ');
  }
}
