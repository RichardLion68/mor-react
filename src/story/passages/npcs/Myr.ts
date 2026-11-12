// Migrated from Twine passage "Myr" (tags: nobr gray).
import { el, hovertip, html, image, imageLink, include, s, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Myr', tags: ['nobr', 'gray'] };

export default function p_Myr() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          delete s.mercsay;
          include('TellCrew');
          text(' ');
          s.interacting = false;
          text(' ');
          s.inside = false;
          text(' ');
          s.intalk = false;
          text(' ');
          s.noshow = false;
          text(' ');
          include('Checker');
          text(' ');
          s.wopos = 76;
          text(' ');
          s.pic = 0;
          text(' ');
          if (s.wasino !== true) {
            text(' ');
            s.daycount += 3;
            text(' ');
            addmins(18);
            text(' ');
          }
          text(' ');
          delete s.wasino;
          text(' ');
          include('ResetAllValues');
          text(' ');
          image(s.imgpath + 'Maps/myrdalen.jpg');
          el('div', { class: 'ale lighthover' }, () => {
            if (s.daycount >= 120 && s.daycount <= 240) {
              text(' ');
              imageLink(s.imgpath + 'Maps/butt_alebarrel.png', 'Ale', () => {
                s.music = 12;
                s.break = true;
              });
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/closed.png');
              text(' ');
            }
          });
          el('div', { class: 'oden lighthover' }, () => {
            el('div', { class: 'fachead' }, () => {
              image(s.imgpath + 'Maps/fachead.png');
            });
            imageLink(s.imgpath + 'Maps/butt_odensborg.png', 'Oden');
          });
          el('div', { class: 'enpos11 lighthover' }, () => {
            hovertip("Warrior's monument", () => {
              text(' ');
              imageLink(s.imgpath + 'Maps/poiicon.png', 'M4Scaving', () => {
                s.m4scaving = 1;
                s.adpos = 0;
              });
              text(' ');
            });
          });
          if (s.npc.av55.state === 0 && s.quest_aes3 === 4) {
            el('div', { class: 'kelly lighthover' }, () => {
              el('div', { class: 'nudge40left' }, () => {
                hovertip('The Valkyria', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av55';
                  });
                  text(' ');
                });
              });
            });
          }
          el('div', { class: 'downright lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_waterydown.png', 'Watery');
          });
          el('div', { class: 'rightdown lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_raikanright.png', 'Raikan');
          });
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'altexploreright' }, () => {
            include('ExOpt');
          });
          el('div', { class: 'altexplore' }, () => {
            html('<div class="utforskar_rubrik">MYRDALEN <div class="tex5px"><hr color="black"></div></div><br><br>');
            include('WeatherTimeEffect');
          });
          el('div', { class: 'alt4' }, () => {
            include('OptionsETC');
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
          include('HomeGo');
        });
      });
    });
  });
}
