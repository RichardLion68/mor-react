// Migrated from Twine passage "First" (tags: nebu).
import { UI, action, audio, el, goto, html, image, imageLink, popup, s, text, timed } from '../../api';

export const meta = { name: 'First', tags: ['nebu'] };

export default function p_First() {
  el('div', { id: 'firstwrapper' }, () => {
    s.noclick = true;
    s.comesfromload = true;
    if (s.action1 !== true) {
      el('div', { class: 'logo' }, () => {
        html('<br>');
        el('center', {}, () => {
          el('div', { class: 'fade-in2s' }, () => {
            el('div', { class: 'zoomer' }, () => {
              image(s.imgpath + 'Butt/moh_sign.png');
            });
          });
        });
      });
      el('div', { class: 'fade-in2s' }, () => {
        html('<br><br><br>');
        el('center', {}, () => {
          el('div', { class: 'linkfirstplace lighthover' }, () => {
            imageLink(s.imgpath + 'Butt/startbutt.png', 'Intro', () => {
              s.action1 = true;
              s.epic = true;
              s.noclick = true;
            });
          });
          html('<div class="tex13px"><br></div>');
          el('div', { class: 'linkfirstplace lighthover' }, () => {
            action(
              () => {
                image(s.imgpath + 'Butt/loadbutt.png');
              },
              () => {
                UI.saves();
              },
            );
          });
          html('<div class="tex13px"><br></div>');
          el('div', { class: 'linkfirstplace lighthover' }, () => {
            action(
              () => {
                image(s.imgpath + 'Butt/credbutt.png');
              },
              () => {
                text('      ');
                popup('Credits');
                text(' ');
              },
            );
          });
        });
      });
      text(' </div> ');
    } else {
      el('div', { class: 'fade-in2s' }, () => {
        el('div', { class: 'white tex18px center' }, () => {
          delete s.epic;
          audio('epicbutt', 'volume', 0.8, 'play');
        });
      });
      timed('4s', () => {
        text(' ');
        goto('Start');
        text(' ');
      });
      text(' ');
      delete s.action1;
      text(' ');
    }
  });
}
