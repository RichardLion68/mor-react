// Migrated from Twine passage "Whitehaven" (tags: gray).
import { el, goto, hovertip, html, image, imageLink, include, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Whitehaven', tags: ['gray'] };

export default function p_Whitehaven() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
          include('SmallReset');
          text(' ');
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
          if (s.daycount >= 50 && s.daycount <= 200) {
            text(' ');
            image(s.imgpath + 'Maps/whitehaven.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/whitehaven_night.jpg');
            text(' ');
          }
          text(' ');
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
          s.wopos = 30;
          text(' ');
          delete s.wintontalk;
          text(' ');
          include('FacEn');
          text(' ');
          s.pic = 0;
          text(' ');
          delete s.merchtaking;
          text(' ');
          delete s.yidtalk;
          text(' ');
          delete s.wiltontalk;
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
          if (s.quest_book3 === 2) {
            text(' ');
            goto('M2Scaving');
            text(' ');
            s.quest_book3 = 3;
            text(' ');
            s.adpos = 0;
            text(' ');
            s.adpos2 = 0;
            text(' ');
            s.m2scaving = 22;
            text(' ');
          }
          el('div', { class: 'downmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_hamiltondown.png', 'Hamilton');
          });
          el('div', { class: 'leftdown lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_crowsleft.png', 'Crows');
          });
          el('div', { class: 'leftmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_ravenleft.png', 'Raven');
          });
          el('div', { class: 'rightdown lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_docksright.png', 'Docks');
          });
          if (s.quest_smr === 27 && t.kansashere === true) {
            el('div', { class: 'enpos1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/haay.png', 'M3Scaving', () => {
                s.m3scaving = 24;
                s.adpos = 0;
              });
            });
          }
          text(' ');
          if (s.disp_kym === 3) {
            el('div', { class: 'grandwell lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/grandwell.png', 'QuestRoom', () => {
                s.questgo = 1;
              });
            });
          }
          text(' ');
          if (s.atlow === 2) {
            el('div', { class: 'kymanto lighthover higher' }, () => {
              imageLink(s.imgpath + 'Maps/atlow.png', 'Scaving', () => {
                s.scaving = 67;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
          }
          text(' ');
          if (s.quest_book3 === 1 && s.daycount >= 170 && s.daycount <= 189) {
            el('div', { class: 'barrowvillage lighthover' }, () => {
              el('div', { class: 'nudge40right' }, () => {
                imageLink(s.imgpath + 'Maps/bookwoman.png', 'M2Scaving', () => {
                  s.m2scaving = 21;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
              });
            });
          }
          text(' ');
          if (s.delivery2 >= 1 && s.delivery2 <= 2) {
            el('div', { class: 'shroombar2 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/shroombar.png', 'QuestRoom', () => {
                s.questgo = 6;
                s.action1 = true;
                s.action = 1;
                s.inside = true;
              });
            });
          }
          text(' ');
          if (s.delivery2 >= 1 && s.delivery2 <= 3) {
            el('div', { class: 'tunnels2 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/tunnels.png', 'QuestRoom', () => {
                s.questgo = 6;
                s.action2 = true;
                s.action = 1;
              });
            });
          }
          el('div', { class: 'history2 lighthover' }, () => {
            el('div', { class: 'fachead' }, () => {
              image(s.imgpath + 'Maps/fachead.png');
            });
            if (s.daycount >= 220 || s.daycount <= 60) {
              text(' ');
              image(s.imgpath + 'Maps/closed.png');
              text(' ');
            } else {
              text(' ');
              imageLink(s.imgpath + 'Maps/butt_historical.png', 'HisSoc');
              text(' ');
            }
          });
          el('div', { class: 'whiteaca2 lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/butt_academy.png', 'Academy');
          });
          if (s.oldone4 === 6) {
            el('div', { class: 'void lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/void.png', 'MScaving', () => {
                s.mscaving = 69;
                s.adpos = 0;
                s.adpos3 = 0;
                s.adpos2 = 0;
                s.break = true;
                s.music = 5;
              });
            });
          }
          el('div', { class: 'books2 lighthover' }, () => {
            if (s.daycount <= 200 && s.daycount >= 60) {
              text(' ');
              imageLink(s.imgpath + 'Maps/butt_bookstore.png', 'Book', () => {
                s.bell = true;
                s.noclick = true;
              });
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/closed.png');
              text(' ');
            }
          });
          el('div', { class: 'bdsm2 lighthover' }, () => {
            if (s.daycount <= 220 && s.daycount >= 80) {
              text(' ');
              imageLink(s.imgpath + 'Maps/butt_devious.png', 'Devious', () => {
                s.bell = true;
                s.noclick = true;
              });
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/closed.png');
              text(' ');
            }
          });
          if (s.disp_walton === 36 || s.disp_walton === 101) {
            el('div', { class: 'laundry2 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/walton3_butt.png', 'QuestRoom', () => {
                s.questgo = 4;
                s.action = 1;
              });
            });
          }
          text(' ');
          if (s.ver >= 10830 && s.ownaveril >= 1) {
            text(' ');
            if (s.npc.av10.state === 0 && s.npc.av10.masterlove >= 30) {
              el('div', { class: 'fishing lighthover' }, () => {
                hovertip('Averil', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av10';
                    s.pic = 1;
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.npc.av45.state === 0 && s.quest_bro >= 23) {
            el('div', { class: 'fishing lighthover' }, () => {
              el('div', { class: 'nudge40right' }, () => {
                hovertip('Stacey', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av45';
                    s.pic = 1;
                  });
                  text(' ');
                });
              });
            });
          }
          text(' ');
          if (s.mad1 >= 1) {
            el('div', { class: 'mad1 lighthover' }, () => {
              hovertip('Denaar addicts', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                  s.combat = 17;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.oldone4 === 17 && s.daycount >= 190 && s.daycount <= 234) {
            el('div', { class: 'dajin lighthover' }, () => {
              hovertip('Dajin gardens', () => {
                text(' ');
                imageLink(s.imgpath + 'Maps/aurora.png', 'MScaving', () => {
                  s.mscaving = 76;
                  s.adpos = 0;
                  s.adpos2 = 0;
                });
                text(' ');
              });
            });
          }
          text(' ');
          if (s.quest_miche >= 3 && s.quest_miche <= 5 && t.michhere === true) {
            el('div', { class: 'dorms lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/dorms.png', 'Scaving', () => {
                s.scaving = 44;
                s.adpos = 0;
                s.adpos3 = 0;
                s.pic = 47;
                s.noclick = true;
              });
            });
          }
          text(' ');
          if (s.daycount >= 160 || s.daycount <= 59) {
            t.timeok = true;
          }
          text(' ');
          if (s.quest_miche >= 6 && s.quest_miche <= 8 && t.michhere === true && t.timeok === true) {
            el('div', { class: 'belows2 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/belows.png', 'Scaving', () => {
                s.scaving = 45;
                s.adpos = 0;
                s.adpos3 = 0;
                s.pic = 47;
                s.noclick = true;
                s.music = 5;
                s.break = true;
              });
            });
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'altexploreright' }, () => {
            include('ExOpt');
          });
          el('div', { class: 'altexplore' }, () => {
            html(
              '<div class="utforskar_rubrik">WHITEHAVEN DISTRICT <div class="tex5px"><hr color="black"></div></div>' +
                '<br><br>',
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
