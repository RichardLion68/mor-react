// Migrated from Twine passage "TutHome" (tags: gray no-transition).
import { el, html, image, include, s, text } from '../../api';

export const meta = { name: 'TutHome', tags: ['gray', 'no-transition'] };

export default function p_TutHome() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          if (s.startcheck === undefined) {
            text(' ');
            include('FirstChecker');
            text(' ');
            s.startcheck = true;
            text(' ');
          }
          s.inside = true;
          s.wopos = 1;
          s.action1 = false;
          if (s.tut === 0) {
            s.noshow = false;
          } else {
            s.noshow = true;
          }
          s.interacting = false;
          html('<div class="headsign">PLAYER HOME</div>');
          if (s.tut >= 1) {
            text(' ');
            include('TutText');
            text(' ');
            if (s.tut === 0) {
              include('WeatherTimeEffect');
            }
            text(' ');
          }
          text(' ');
          if (s.endtunnel === true && s.tut === 0) {
            text(' ');
          }
          text(' ');
          include('Checker');
        });
        el('div', { class: 'pic' }, () => {
          image(s.imgpath + 'Interiors/house1d.jpg');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1home' }, () => {
            include('LineModTut');
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
          });
          html('<div class="alt3"> </div>');
          el('div', { class: 'alt4' }, () => {
            if (s.tut === 3 && s.blinkonce === 2) {
              el('div', { class: 'blink_me' }, () => {
                include('OptionsETC');
              });
            }
            text(' ');
            if (s.tut >= 4) {
              include('OptionsETC');
            }
          });
        });
      });
      el('div', { class: 'acts2' }, () => {
        el('div', { class: 'alt1b' }, () => {
          include('HealthSystem');
        });
        el('div', { class: 'alt2b' }, () => {
          include('StamSystem');
        });
        el('div', { class: 'alt3b' }, () => {
          include('Time');
        });
        el('div', { class: 'alt4b' }, () => {
          include('alt4');
        });
        el('div', { class: 'alt6b' }, () => {
          if (s.tut === 5) {
            el('div', { class: 'blink_me' }, () => {
              include('LockedPark');
            });
          }
          text(' ');
          if (s.tut === 6) {
            text(' ');
            include('HomeGo');
            text(' ');
          }
        });
      });
    });
  });
  if (s.blinkonce === 0) {
    s.blinkonce = 1;
  }
  if (s.blinkonce === 2) {
    s.blinkonce = 3;
  }
}
