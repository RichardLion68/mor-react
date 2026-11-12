// Migrated from Twine passage "Raven" (tags: gray nobr).
import { el, hovertip, html, image, imageLink, include, s, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Raven', tags: ['gray', 'nobr'] };

export default function p_Raven() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          delete s.mercsay;
          if (s.mcrel.faith === 6 && s.wopos !== 110) {
            s.stampoints += 1;
          }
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
          s.wopos = 38;
          text(' ');
          s.pic = 0;
          text(' ');
          if (s.weatherroll <= 3 && s.masterfilth <= 20) {
            s.masterfilth += 1;
          }
          text(' ');
          if (s.wasino !== true) {
            text(' ');
            s.daycount += 1;
            text(' ');
            addmins(6);
            text(' ');
          }
          text(' ');
          delete s.wasino;
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('Checker');
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/raven.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/raven_night.jpg');
            text(' ');
          }
          el('div', { class: 'sentinel lighthover' }, () => {
            hovertip('sentinel hill', () => {
              text(' ');
              imageLink(s.imgpath + 'Maps/poiicon.png', 'MScaving', () => {
                s.mscaving = 78;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
              });
              text(' ');
            });
          });
          el('div', { class: 'ravenhouse lighthover' }, () => {
            hovertip("Cob's homestead", () => {
              text(' ');
              imageLink(s.imgpath + 'Maps/poiicon.png', 'MScaving', () => {
                s.mscaving = 79;
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
              });
              text(' ');
            });
          });
          el('div', { class: 'leftmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_crowsleft.png', 'Crows');
          });
          el('div', { class: 'rightmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_whitehavenright.png', 'Whitehaven');
          });
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'altexploreright' }, () => {
            include('ExOpt');
          });
          el('div', { class: 'altexplore' }, () => {
            html(
              '<div class="utforskar_rubrik">RAVEN WOODS <div class="tex5px"><hr color="black"></div></div><br><br>',
            );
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
