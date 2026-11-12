// Migrated from Twine passage "LockedPark".
import { UI, action, el, html, image, imageLink, s, t, text } from '../../api';

export const meta = { name: 'LockedPark', tags: [] };

export default function p_LockedPark() {
  el('div', { class: 'homebutt opac' }, () => {
    image(s.imgpath + 'Butt/drugsmall.png');
  });
  el('div', { class: 'homebutt opac' }, () => {
    image(s.imgpath + 'Butt/tendsmall.png');
  });
  el('div', { class: 'homebutt opac' }, () => {
    image(s.imgpath + 'Butt/rationsmall.png');
  });
  html(
    '<div class="homebutt"></div><div class="homebutt"></div><div class="homebutt"></div>' +
      '<div class="homebutt"></div>',
  );
  if (t.spesave === true) {
    el('div', { class: 'homebutt lighthover' }, () => {
      action(
        () => {
          image(s.imgpath + 'Butt/save.png');
        },
        () => {
          UI.saves();
        },
      );
    });
  } else {
    el('div', { class: 'homebutt opac' }, () => {
      image(s.imgpath + 'Butt/save.png');
    });
  }
  el('div', { class: 'homebutt opac' }, () => {
    image(s.imgpath + 'Butt/opt.png');
  });
  if (t.speout === undefined) {
    el('div', { class: 'homebutt opac' }, () => {
      image(s.imgpath + 'Butt/out.png');
    });
  } else {
    text(' ');
    if (t.speout === 4) {
      el('div', { class: 'homebutt' }, () => {
        imageLink(s.imgpath + 'Butt/out.png', 'Stokke');
      });
    }
    text(' ');
  }
  html('<div class="homebutt"></div>');
}
