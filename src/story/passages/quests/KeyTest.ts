// Migrated from Twine passage "KeyTest".
import { el, html, image, imageLink, s, text } from '../../api';

export const meta = { name: 'KeyTest', tags: [] };

export default function p_KeyTest() {
  s.noclick = true;
  text(' ');
  image(s.imgpath + 'Butt/term.jpg');
  el('div', { class: 'keypadholder' }, () => {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/1.png', 'QuestRoom', () => {
          s.key = 1;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/2.png', 'QuestRoom', () => {
          s.key = 2;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/3.png', 'QuestRoom', () => {
          s.key = 3;
          s.keypadbutt = true;
        });
      });
    });
    html('<div class="tex8px"><br></div>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/4.png', 'QuestRoom', () => {
          s.key = 4;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/5.png', 'QuestRoom', () => {
          s.key = 5;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/6.png', 'QuestRoom', () => {
          s.key = 6;
          s.keypadbutt = true;
        });
      });
    });
    html('<div class="tex8px"><br></div>');
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/7.png', 'QuestRoom', () => {
          s.key = 7;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/8.png', 'QuestRoom', () => {
          s.key = 8;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/9.png', 'QuestRoom', () => {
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
        imageLink(s.imgpath + 'Butt/0.png', 'QuestRoom', () => {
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
        imageLink(s.imgpath + 'Butt/enter.png', 'QuestRoom', () => {
          s.key = 99;
          s.keypadbutt = true;
        });
      });
      el('div', { class: 'resholder lighthover' }, () => {
        imageLink(s.imgpath + 'Butt/esc.png', 'QuestRoom', () => {
          s.key = -2;
          s.keypadbutt = true;
        });
      });
      html('<div> </div>');
    });
  });
}
