// Migrated from Twine passage "KeyPadAll" (tags: nobr).
import { el, html, image, imageLink, passage, s } from '../../api';

export const meta = { name: 'KeyPadAll', tags: ['nobr'] };

export default function p_KeyPadAll() {
  s.passa = passage();
  s.noclick = true;
  image(s.imgpath + 'Butt/term.jpg');
  el('div', { class: 'keypadholder' }, () => {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/1.png', s.passa, () => {
          s.key = 1;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/2.png', s.passa, () => {
          s.key = 2;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/3.png', s.passa, () => {
          s.key = 3;
          s.keypadbutt = true;
        });
      });
    });
    html('<div class="tex8px"><br></div>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/4.png', s.passa, () => {
          s.key = 4;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/5.png', s.passa, () => {
          s.key = 5;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/6.png', s.passa, () => {
          s.key = 6;
          s.keypadbutt = true;
        });
      });
    });
    html('<div class="tex8px"><br></div>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/7.png', s.passa, () => {
          s.key = 7;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/8.png', s.passa, () => {
          s.key = 8;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/9.png', s.passa, () => {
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
        imageLink(s.imgpath + 'Butt/0.png', s.passa, () => {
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
        imageLink(s.imgpath + 'Butt/enter.png', s.passa, () => {
          s.key = 99;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/esc.png', s.passa, () => {
          s.key = -2;
          s.keypadbutt = true;
        });
      });
      html('<div> </div>');
    });
  });
}
