// Migrated from Twine passage "Heights" (tags: gray).
import { el, hovertip, html, image, imageLink, include, s, show, t, text, values } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Heights', tags: ['gray'] };

export default function p_Heights() {
  el('div', { id: 'borderwrapex' }, () => {
    el('div', { id: 'explorewrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'explorepic2' }, () => {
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
          delete s.mercsay;
          text(' ');
          delete s.npcprice;
          text(' ');
          delete s.curprice;
          text(' ');
          delete s.myprice;
          text(' ');
          s.pic = 0;
          text(' ');
          delete s.newrandie;
          text(' ');
          delete s.gamblerdau;
          text(' ');
          include('UnsetRan');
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
          s.wopos = 92;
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
            image(s.imgpath + 'Maps/heights.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Maps/heights_night.jpg');
            text(' ');
          }
          el('div', { class: 'slavemarket lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/butt_slavemarket.png', 'SlaveMarket', () => {
              s.inside = true;
              s.wopos = 93;
            });
          });
          el('div', { class: 'doctors lighthover' }, () => {
            if (s.daycount <= 200 && s.daycount >= 60) {
              text(' ');
              imageLink(s.imgpath + 'Maps/butt_doctor.png', 'Doctors', () => {
                s.inside = true;
              });
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/closed.png');
              text(' ');
            }
          });
          el('div', { class: 'bank lighthover' }, () => {
            if (s.daycount <= 180 && s.daycount >= 80) {
              text(' ');
              imageLink(s.imgpath + 'Maps/butt_bank.png', 'Scaving', () => {
                s.scaving = 37;
                s.inside = true;
              });
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Maps/closed.png');
              text(' ');
            }
          });
          el('div', { class: 'upmiddle lighthover' }, () => {
            imageLink(s.imgpath + 'Maps/waysign_crystalup.png', 'Crystal');
          });
          if (s.quest_aria === 13 && t.ariahere === true) {
            text(' ');
            for (t.chf of values(s.npc)) {
              text(' ');
              if (
                t.chf.dayblock === 999 &&
                t.chf.girlid !== 11 &&
                t.chf.masterlove <= 59 &&
                t.chf.girlid !== 2 &&
                t.chf.girlid !== 353 &&
                t.chf.willpower >= 5 &&
                t.chf.girlid !== 39
              ) {
                text(' ');
                t.noattack = true;
                text(' ');
              }
              text(' ');
            }
            el('div', { class: 'downmiddle lighthover' }, () => {
              el('div', { class: 'nudge40right' }, () => {
                el('div', { class: 'nudge40right' }, () => {
                  el('div', { class: 'nudge40right' }, () => {
                    if (t.noattack === true) {
                      text(' ');
                      hovertip(
                        () => {
                          html(' <strong>INSUFFICIENT AFFECTION (Amiable+)!</strong><br>');
                          for (t.chf2 of values(s.npc)) {
                            text(' ');
                            if (
                              t.chf2.dayblock === 999 &&
                              t.chf2.girlid !== 11 &&
                              t.chf2.masterlove <= 59 &&
                              t.chf2.girlid !== 2 &&
                              t.chf2.girlid !== 353 &&
                              t.chf2.willpower >= 5
                            ) {
                              el('li', {}, () => {
                                show(t.chf2.girlname, '_chf2.girlname');
                                text(' ');
                                show(t.chf2.last, '_chf2.last');
                                text('.');
                              });
                            }
                          }
                        },
                        () => {
                          el('div', { class: 'opac' }, () => {
                            image(s.imgpath + 'Maps/attackpal.png');
                          });
                        },
                      );
                      text(' ');
                    } else {
                      text(' ');
                      imageLink(s.imgpath + 'Maps/attackpal.png', 'MScaving', () => {
                        s.mscaving = 54;
                        s.adpos = 0;
                        s.adpos2 = 0;
                      });
                      text(' ');
                    }
                  });
                });
              });
            });
          }
          el('div', { class: 'downmiddle lighthover' }, () => {
            if (s.quest_aria >= 17 && s.quest_aria <= 98) {
              text(' ');
              imageLink(s.imgpath + 'Maps/waysign_palacedown.png', 'Palace');
              text(' ');
            } else {
              text(' ');
              if (s.credit <= 9999 || s.gatepalace === undefined) {
                text(' ');
                imageLink(s.imgpath + 'Maps/waysign_palacedown.png', 'MScaving', () => {
                  s.mscaving = 21;
                });
                text(' ');
              } else {
                text(' ');
                imageLink(s.imgpath + 'Maps/waysign_palacedown.png', 'Palace');
                text(' ');
              }
              text(' ');
            }
          });
          if (s.quest_miche === 10) {
            el('div', { class: 'keller lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/keller.png', 'Scaving', () => {
                s.scaving = 46;
                s.adpos = 0;
              });
            });
          }
          text(' ');
          if (s.quest_catho3 === 3) {
            el('div', { class: 'encatho2b lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/hansen.png', 'M3Scaving', () => {
                s.m3scaving = 50;
                s.adpos = 0;
              });
            });
          }
          text(' ');
          if (s.ownai >= 1) {
            text(' ');
            if (s.npc.av17.state === 0 && s.npc.av17.masterlove >= 60 && s.npc.av17.age <= 40) {
              el('div', { class: 'enpos10 lighthover' }, () => {
                hovertip('Aisha', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Maps/mercicon.png', 'RoamAdd', () => {
                    s.c_npc = 'av17';
                  });
                  text(' ');
                });
              });
            }
            text(' ');
          }
          text(' ');
          if (s.quest_smr === 16 && s.daycount >= 90 && s.daycount <= 130 && s.followers <= 1) {
            el('div', { class: 'hamfort lighthover' }, () => {
              imageLink(s.imgpath + 'Maps/arizona.png', 'M3Scaving', () => {
                s.m3scaving = 17;
                s.adpos = 0;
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
              '<div class="utforskar_rubrik">CRYSTAL HEIGHTS <div class="tex5px"><hr color="black"></div></div><br>' +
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
