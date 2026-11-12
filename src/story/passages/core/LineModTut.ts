// Migrated from Twine passage "LineModTut" (tags: nobr).
import { el, hovertip, html, image, s, t, text } from '../../api';

export const meta = { name: 'LineModTut', tags: ['nobr'] };

export default function p_LineModTut() {
  if (s.debugg !== true) {
    el('div', { class: 'linemodholder' }, () => {
      el('div', { class: 'row' }, () => {
        t.step = 0;
        if (s.tut === 2 && s.action === 0) {
          t.step = 1;
        }
        if (s.tut === 2 && s.action === 2) {
          t.step = 2;
        }
        if (s.tut === 2 && s.action === 3) {
          t.step = 3;
        }
        el('div', { class: 'resholder lighthover' }, () => {
          if (t.step === 1) {
            text(' ');
            hovertip('Economy & Influence', () => {
              text(' ');
              image(s.imgpath + 'Butt/manbuttman.png');
              text(' ');
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/manbuttman.png');
            });
          }
        });
        el('div', { class: 'resholder lighthover' }, () => {
          if (t.step === 2) {
            text(' ');
            hovertip('Bathroom', () => {
              text(' ');
              image(s.imgpath + 'Butt/manbuttbath.png');
              text(' ');
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/manbuttbath.png');
            });
          }
        });
        el('div', { class: 'resholder lighthover' }, () => {
          if (t.step === 2) {
            text(' ');
            hovertip('Crafting', () => {
              text(' ');
              image(s.imgpath + 'Butt/manbuttcraft.png');
              text(' ');
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/manbuttcraft.png');
            });
          }
        });
        el('div', { class: 'resholder lighthover' }, () => {
          if (t.step === 3) {
            text(' ');
            hovertip('Training', () => {
              el('div', { class: 'blink_once' }, () => {
                image(s.imgpath + 'Butt/manbutttrain.png');
              });
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/manbutttrain.png');
            });
          }
        });
        el('div', { class: 'resholder lighthover' }, () => {
          if (t.step === 2) {
            text(' ');
            hovertip('Library', () => {
              text(' ');
              image(s.imgpath + 'Butt/sidebuttlib.png');
              text(' ');
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/sidebuttlib.png');
            });
          }
        });
        el('div', { class: 'resholder opac' }, () => {
          image(s.imgpath + 'Butt/manbuttprosti.png');
        });
        el('div', { class: 'resholder lighthover' }, () => {
          if (t.step === 1) {
            text(' ');
            hovertip('Followers', () => {
              text(' ');
              image(s.imgpath + 'Butt/manbuttparty.png');
              text(' ');
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/manbuttparty.png');
            });
          }
        });
        el('div', { class: 'resholder opac' }, () => {
          image(s.imgpath + 'Butt/manbuttannex.png');
        });
      });
      html('<div class="tex8px"><br></div>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'resholder lighthover' }, () => {
          if (t.step === 1) {
            text(' ');
            hovertip('Manage house', () => {
              text(' ');
              image(s.imgpath + 'Butt/manbutthouse.png');
              text(' ');
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/manbutthouse.png');
            });
          }
        });
        el('div', { class: 'resholder lighthover' }, () => {
          if (t.step === 1) {
            text(' ');
            hovertip('Manage yard', () => {
              text(' ');
              image(s.imgpath + 'Butt/manbuttyard.png');
              text(' ');
            });
            text(' ');
          } else {
            el('div', { class: 'opac' }, () => {
              image(s.imgpath + 'Butt/manbuttyard.png');
            });
          }
        });
        el('div', { class: 'resholder lighthover' }, () => {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + 'Butt/manbuttnurse.png');
          });
        });
        el('div', { class: 'resholder opac' }, () => {
          image(s.imgpath + 'Butt/manbuttevent.png');
        });
        el('div', { class: 'resholder opac' }, () => {
          image(s.imgpath + 'Butt/manbuttrel.png');
        });
        el('div', { class: 'resholder opac' }, () => {
          image(s.imgpath + 'Butt/debugg.png');
        });
        el('div', { class: 'resholder opac' }, () => {
          image(s.imgpath + 'Butt/manbuttgrid.png');
        });
        el('div', { class: 'resholder opac' }, () => {
          image(s.imgpath + 'Butt/manbuttmap.png');
        });
      });
      html('<div class="row ul"> <p class="usedpass">Spend time</p> <p class="usedpass">conclude day</p> </div>');
    });
  }
}
