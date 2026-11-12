// Migrated from Twine passage "AbsoFirst" (tags: nebu).
import { audio, el, goto, html, imageLink, playlist, s, text, timed } from '../../api';

export const meta = { name: 'AbsoFirst', tags: ['nebu'] };

export default function p_AbsoFirst() {
  el('div', { id: 'firstwrapper' }, () => {
    if (s.state === 0) {
      s.imgpath = 'C:/Telsior/Pics/';
    }
    if (s.state === 1) {
      s.imgpath = 'Pics/';
    }
    audio('epicbutt', 'volume', 0.8, 'play');
    s.quest_nic = 0;
    s.music = 1;
    s.sounds = true;
    s.noclick = true;
    if (s.action2b !== true) {
      el('center', {}, () => {
        el('p', { style: 'color:white' }, () => {
          html(
            '<div class="logo">WARNING!</div><h1> <br> This game contains graphic sexual themes and images<br>' +
              ' that are not suitable for persons under the age of 18. <br> </h1><h3>' +
              ' All characters involved in sexually explicit interactions are at least 18 years old <br>' +
              ' and are shown participating in consensual sexual activities.<br> </h3><h2>' +
              ' By clicking "I understand" below, you acknowledge that you\'ve read <br>' +
              'the disclaimer and that you are at least 18 years old.<br><br> </h2>',
          );
        });
        html('<br><br><br><br>');
        el('div', { class: 'lighthover' }, () => {
          imageLink(s.imgpath + 'Butt/underbutt.png', 'AbsoFirst', () => {
            s.action2b = true;
            s.effect = true;
          });
        });
        html('<br><br>');
      });
    } else {
      text(' ');
      playlist('playlist1', 'loop', 'volume', 1, 'play');
      text('  ');
      delete s.action2b;
      text(' ');
      timed('0.5s', () => {
        text(' ');
        goto('VeryFirst');
        text(' ');
      });
      text(' ');
    }
  });
}
