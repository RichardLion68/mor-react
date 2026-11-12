// Migrated from Twine passage "Hamilton" (tags: gray).
import { el, goto, hovertip, html, image, imageLink, include, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Hamilton', tags: ['gray'] };

export default function p_Hamilton() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          s.pic = 0;
          if (s.faction.ikaanos.control <= 4) {
            t.req = 10000;
          } else {
            t.req = 1500;
          }
          if (s.quest_bro === 28 || (s.mcrel.faith === 2 && s.mcrel.devotion >= 50)) {
            t.req = 0;
          }
          if (s.wopos >= 100) {
            text(' ');
            s.break = true;
            text(' ');
            s.music = 1;
            text(' ');
            addmins(30);
            text(' ');
            s.daycount += 5;
            text(' ');
          }
          text(' ');
          if (s.weatherroll <= 3 && s.masterfilth <= 20) {
            s.masterfilth += 1;
          }
          text(' ');
          include('TellCrew');
          text(' ');
          delete s.badslave;
          text(' ');
          s.inside = false;
          text(' ');
          s.interacting = false;
          text(' ');
          s.noshow = false;
          text(' ');
          s.intalk = false;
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
          s.wopos = 20;
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('Checker');
          text(' ');
          include('InHold');
          text(' ');
          include('GirlCheck');
          text(' ');
          include('FacEn');
          text(' ');
          delete s.derwin;
          text(' ');
          delete s.prowkill;
          text(' ');
          if (s.oldone3 === 3) {
            text(' ');
            s.combat = 112;
            text(' ');
            goto('CombatRoom');
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          text('  ');
          if (s.quest_bro === 27 && t.stoppe === undefined) {
            text(' ');
            goto('M4Scaving');
            text(' ');
            s.m4scaving = 13;
            text(' ');
            s.adpos = 0;
            text(' ');
          }
          text(' ');
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/hamilton.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/hamilton_night.jpg');
            text(' ');
          }
          el('div', { class: 'downright lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_reddown.png', 'Red');
          });
          el('div', { class: 'upmiddleright lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_whitehavenup.png', 'Whitehaven');
          });
          el('div', { class: 'upleft lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_crowsup.png', 'Crows');
          });
          el('div', { class: 'leftdown lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_westleft.png', 'West');
          });
          el('div', { class: 'rightup lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_docksright.png', 'Docks');
          });
          el('div', { class: 'rightdown lighthover' }, () => {
            if (s.credit >= t.req) {
              text(' ');
              imageLink(s.imgpath + 'Maps/waysign_emcityright.png', 'Crystal');
              text(' ');
            } else {
              text(' ');
              imageLink(s.imgpath + 'Maps/waysign_emcityright.png', 'Scaving', () => {
                s.scaving = 14;
              });
              text(' ');
            }
          });
          if (s.disp_kym >= 0) {
            el('div', { class: 'kymanto2 lighthover' }, () => {
              el('div', { class: 'fachead' }, () => {
                image(s.imgpath + 'Maps/fachead.png');
              });
              imageLink(s.imgpath + 'Maps/butt_kymanto.png', 'Kymanto', () => {
                s.break = true;
                s.music = 9;
              });
            });
          }
          el('div', { class: 'townhall2 lighthover' }, () => {
            if (s.daycount >= 80 && s.daycount <= 210) {
              text(' ');
              imageLink(s.imgpath + 'Maps/butt_townhall.png', 'TownHall');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/closed.png');
              text(' ');
            }
          });
          if (s.hamfire >= 1 && s.hamfire <= 89) {
            el('div', { class: 'stokkespec1' }, () => {
              image(s.imgpath + 'Maps/burned.png');
            });
          }
          text(' ');
          if (s.disp_walton === 26 && s.daycount >= 195 && s.daycount <= 222) {
            el('div', { class: 'halfwit2 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/walton1_butt.png', 'QuestRoom', () => {
                s.questgo = 4;
                s.action = 1;
              });
            });
          }
          el('div', { class: 'hamfort lighthover' }, () => {
            hovertip('Fort Hamilton', () => {
              text(' ');
              imageLink(s.imgpath + 'Maps/skyout.png', 'Factions', () => {
                s.activefac = 17;
              });
              text(' ');
            });
          });
          if (s.oldone3 === 4) {
            el('div', { class: 'thorn lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/thorndike.png', 'QuestRoom', () => {
                s.questgo = 18;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
          }
          text(' ');
          if (s.mcrel.faith >= 2 && s.mcrel.faith <= 8 && s.mcrel.faith !== 6 && t.okpreach === true) {
            el('div', { class: 'enpos6 lighthover' }, () => {
              hovertip('preach!', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/preach.png', 'M3Scaving', () => {
                  s.m3scaving = 58;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              });
            });
          }
          el('div', { class: 'hamjail lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/sgpd.png', 'SGPD');
          });
          el('div', { class: 'abandswamp lighthover' }, () => {
            hovertip('Ellen', () => {
              text(' ');
              if (s.quest_ellen === undefined) {
                text(' ');
                imageLink(s.imgpath + 'Maps/mercicon.png', 'M3Scaving', () => {
                  s.m3scaving = 8;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              } else {
                text(' ');
                if (s.npc.av50.state === 0 && s.npc.av50.age <= 69) {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av50';
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            });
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
              '<div class="utforskar_rubrik">HAMILTON SQUARE <div class="tex5px"><hr color="black"></div></div><br>' +
                '<br>',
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
