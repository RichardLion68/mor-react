// Migrated from Twine passage "KeyPad".
import { el, html, image, imageLink, s, text } from '../../api';

export const meta = { name: 'KeyPad', tags: [] };

export default function p_KeyPad() {
  s.noclick = true;
  text(' ');
  image(s.imgpath + 'Butt/term.jpg');
  el('div', { class: 'keypadholder' }, () => {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/1.png', 'Scaving', () => {
          s.key = 1;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/2.png', 'Scaving', () => {
          s.key = 2;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/3.png', 'Scaving', () => {
          s.key = 3;
          s.keypadbutt = true;
        });
      });
    });
    html('<div class="tex8px"><br></div>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/4.png', 'Scaving', () => {
          s.key = 4;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/5.png', 'Scaving', () => {
          s.key = 5;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/6.png', 'Scaving', () => {
          s.key = 6;
          s.keypadbutt = true;
        });
      });
    });
    html('<div class="tex8px"><br></div>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/7.png', 'Scaving', () => {
          s.key = 7;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/8.png', 'Scaving', () => {
          s.key = 8;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/9.png', 'Scaving', () => {
          s.key = 9;
          s.keypadbutt = true;
        });
      });
    });
    html('<div class="tex8px"><br></div>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder opac' }, () => {
        image(s.imgpath + 'Butt/keynull.png');
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/0.png', 'Scaving', () => {
          s.key = 0;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder opac' }, () => {
        image(s.imgpath + 'Butt/keynull.png');
      });
    });
  });
  el('div', { class: 'enterholder' }, () => {
    image(s.imgpath + 'Butt/padtext.png');
    html('<br>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/enter.png', 'Scaving', () => {
          s.key = 99;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/esc.png', 'Scaving', () => {
          s.key = -2;
          s.keypadbutt = true;
        });
      });
      html('<div> </div>');
    });
  });
}
