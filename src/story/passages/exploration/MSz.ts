// Migrated from Twine passage "MSz" (tags: nobr nebu2).
import { el, goto, html, imageLink, include, s, text, timed } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'MSz', tags: ['nobr', 'nebu2'] };

export default function p_MSz() {
  el('div', { id: 'firstwrapper' }, () => {
    html('<br><br><br>');
    el('center', {}, () => {
      el('div', { class: 'zoomer3 lighthover' }, () => {
        imageLink(s.imgpath + 'Exterior/msz.png', 'MS', () => {
          s.msloc = 5;
          s.music = 18;
          s.break = true;
          s.spaceland = true;
        });
      });
    });
  });
  s.noshow = true;
  addhours(2);
  text(' ');
  s.daycount += 20;
  text(' ');
  include('WeatherTimeEffect');
  text(' ');
  addhours(2);
  text(' ');
  s.daycount += 20;
  text(' ');
  include('WeatherTimeEffect');
  text(' ');
  addhours(2);
  text(' ');
  s.daycount += 20;
  text(' ');
  include('WeatherTimeEffect');
  text(' ');
  addhours(2);
  text(' ');
  s.daycount += 20;
  text(' ');
  include('WeatherTimeEffect');
  text(' ');
  timed('25s', () => {
    text(' ');
    goto('MS');
    text(' ');
    s.msloc = 5;
    s.music = 18;
    s.break = true;
    s.spaceland = true;
    text(' ');
  });
  text(' ');
  include('NewSounds');
}
