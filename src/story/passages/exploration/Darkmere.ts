// Migrated from Twine passage "Darkmere" (tags: out).
import { el, hovertip, html, image, imageLink, include, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Darkmere', tags: ['out'] };

export default function p_Darkmere() {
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
          delete s.dest;
          text(' ');
          delete s.ticket;
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('Checker');
          text(' ');
          include('GirlCheck');
          text('  ');
          if (s.wopos === 160) {
            text('  ');
            addmins(30);
            text(' ');
            s.daycount += 5;
            text(' ');
            if (t.travel !== 1) {
              text('  ');
              addmins(12);
              text(' ');
              s.daycount += 2;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          s.wopos = 110;
          text(' ');
          s.pic = 0;
          text(' ');
          if (s.weatherroll <= 3 && s.masterfilth <= 20) {
            s.masterfilth += 1;
          }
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
          if (s.locdark === true) {
            text(' ');
            addmins(18);
            text(' ');
            s.daycount += 3;
            text(' ');
            delete s.locdark;
            text(' ');
          }
          text(' ');
          if (s.mch.yardslot20.type === 17 || s.mch.yardslot20.type === 0) {
            text(' ');
            image(s.imgpath + 'Maps/darkmere.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/darkmere_farm.jpg');
            text(' ');
          }
          text(' ');
          include('FacEn');
          text(' ');
          if (s.darkhigh >= 2 && s.bandits >= 10000 && s.weatherroll >= 3 && s.weatherroll <= 7) {
            el('div', { class: 'blackg1 lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/enemy.png', 'CombatRoom', () => {
                s.combat = 114;
              });
            });
          }
          el('div', { class: 'darkport lighthover' }, () => {
            hovertip('darkmere port', () => {
              text(' ');
              if (t.darkblock !== true) {
                text(' ');
                imageLink(s.imgpath + 'Maps/travel.png', 'Travel', () => {
                  s.travel = 1;
                });
                text(' ');
              } else {
                el('div', { class: 'opac' }, () => {
                  image(s.imgpath + 'Maps/travel.png');
                });
              }
              text(' ');
            });
          });
          if (s.back_hunt >= 3) {
            if (s.hunt_dark === undefined) {
              s.hunt_dark = 9;
            }
            el('div', { class: 'hunting6_number' }, () => {
              show(s.hunt_dark, '$hunt_dark');
            });
            el('div', { class: 'fishing lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/huntpelt.png', 'HuntingEngine', () => {
                s.hunting = 6;
              });
            });
          }
          el('div', { class: 'downmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_ponddown.png', 'Pond');
          });
          if (s.quest_skye === 5 && t.skyehere === true) {
            el('div', { class: 'fishing lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/warlord.png', 'MScaving', () => {
                s.mscaving = 41;
                s.adpos = 0;
              });
            });
          }
          text(' ');
          if (s.quest_interro2 === 6) {
            el('div', { class: 'fishing lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/interro.png', 'M2Scaving', () => {
                s.m2scaving = 6;
                s.adpos = 0;
                s.quest_interro2 = 0;
              });
            });
          }
          text(' ');
          if (s.quest_ms === 3) {
            el('div', { class: 'eliamb lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/ambush.png', 'ScavOut', () => {
                s.scaving = 49;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            });
          }
          el('div', { class: 'upleft lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/arvannis.png', 'Arvannis');
          });
          if (s.mch.yardslot20.type === 17) {
            el('div', { class: 'darmill' }, () => {
              hovertip(
                () => {
                  show(s.mch.yardslot20.name, '$mch.yardslot20.name');
                },
                () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/emptymap.png', 'House', () => {
                    s.action = 1;
                    s.event2 = 0;
                    s.activehslot = 20;
                    s.action2 = 0;
                  });
                  text(' ');
                },
              );
            });
          }
          text(' ');
          if (s.mch.yardslot20.level2 >= 1) {
            el('div', { class: 'darkburn' }, () => {
              hovertip('burner', () => {
                text(' ');
                image(s.imgpath + 'Maps/burner.png');
                text(' ');
              });
            });
          }
          text(' ');
          if (s.mch.yardslot20.type === 15) {
            el('div', { class: 'darmill' }, () => {
              hovertip(
                () => {
                  show(s.mch.yardslot20.name, '$mch.yardslot20.name');
                },
                () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/emptymap.png', 'House', () => {
                    s.action = 1;
                    s.event2 = 0;
                    s.activehslot = 20;
                    s.action2 = 0;
                  });
                  text(' ');
                },
              );
            });
          }
          text(' ');
          if (s.state === 0 || (t.staceyhere === true && s.quest_bro === 37)) {
            el('div', { class: 'abandswamp lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/expedition.png', 'M4Scaving', () => {
                s.m4scaving = 18;
                s.adpos = 0;
                s.adpos2 = 0;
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
            html('<div class="utforskar_rubrik">DARKMERE <div class="tex5px"><hr color="black"></div></div><br><br>');
            include('WeatherTimeEffect');
            text(' ');
            if (s.nodarkmere === 1) {
              html(
                '<center> <div class="blink_me"><strong>New stable travel location added!</strong><br> <strong>' +
                  'DARKMERE</strong> </div> </center>',
              );
              delete s.nodarkmere;
            }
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
