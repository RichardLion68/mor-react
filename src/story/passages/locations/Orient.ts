// Migrated from Twine passage "Orient" (tags: gray no-transition nobr).
import { el, html, image, include, link, print, s, setup, t, text } from '../../api';

export const meta = { name: 'Orient', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Orient() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          s.wopos = 99;
          html('<div class="headsign">THE ORIENT</div>');
          include('OrientTexts');
        });
        el('div', { class: 'pic' }, () => {
          if (t.call === undefined) {
            text(' ');
            image(s.imgpath + 'Interiors/orient.jpg');
            text(' ');
          }
          text(' ');
          if (t.call === 1) {
            text(' ');
            image(s.imgpath + 'Interiors/av1_orient.jpg');
            text(' ');
          }
          text(' ');
          if (t.call === 11) {
            text(' ');
            image(s.imgpath + 'Interiors/av11_orient.jpg');
            text(' ');
          }
          text(' ');
          if (t.call === 99 || t.call === 66) {
            text(' ');
            image(s.imgpath + 'Interiors/av99_orient.jpg');
            text(' ');
          }
          text(' ');
          if (t.call === 999) {
            text(' ');
            image(s.imgpath + 'Interiors/orient_bar.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action === 1) {
              text(' ');
              if (s.hadodinner === undefined) {
                link('dinner table', 'Orient', () => {
                  s.action = 2;
                });
              } else {
                html('<p class="usedpass">dinner table</p>');
              }
              text(' ');
              link('the bar', 'Orient', () => {
                s.action = 3;
                s.event2 = 0;
              });
              text(' ');
              if (s.daycount >= 200 && s.daycount <= 210 && s.gagga === true) {
                link('show', 'Orient', () => {
                  s.action = 4;
                });
              } else {
                html('<p class="usedpass">Enjoy show (WIP)</p>');
              }
              text(' ');
              if (s.quest_clea === 3 && s.daycount >= 165 && s.daycount <= 205) {
                link('Clea Vallas (talk)', 'M2Scaving', () => {
                  s.m2scaving = 12;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.adpos3 = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 2) {
              text(' ');
              if (s.event <= 0) {
                link('Look at menu', 'Orient', () => {
                  s.event = 1;
                });
              } else {
                html('<p class="usedpass">Look at menu</p>');
              }
              text(' ');
              if (s.adpos >= 1 || s.adpos2 >= 1 || s.adpos3 >= 1) {
                t.mealok = true;
              }
              text(' ');
              if (s.cash >= t.orientcash && s.event <= 1 && t.orientcash >= 100 && t.mealok === true) {
                link('Start session!', 'Orient', () => {
                  s.event = 2;
                  s.cash -= t.orientcash;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.action === 3) {
              text(' ');
              if (s.event <= 0 && t.stopdrink !== true) {
                text(' ');
                if (s.cash >= 30) {
                  link('simple ale ($30)', 'Orient', () => {
                    s.event = 1;
                    s.cash -= 30;
                  });
                } else {
                  html('<p class="usedpass">simple ale ($30)</p>');
                }
                text(' ');
                if (s.cash >= 90) {
                  link('expensive ale ($90)', 'Orient', () => {
                    s.event = 2;
                    s.cash -= 90;
                  });
                } else {
                  html('<p class="usedpass">expensive ale ($90)</p>');
                }
                text(' ');
                if (s.cash >= 250) {
                  link("house's wine ($250)", 'Orient', () => {
                    s.event = 3;
                    s.cash -= 250;
                  });
                } else {
                  html('<p class="usedpass">house\'s wine ($250)</p>');
                }
                text(' ');
                if (s.cash >= 500) {
                  link('expensive wine ($500)', 'Orient', () => {
                    s.event = 4;
                    s.cash -= 500;
                  });
                } else {
                  html('<p class="usedpass">expensive wine ($500)</p>');
                }
                text(' ');
                if (s.cash >= 150) {
                  link('whiskey ($150)', 'Orient', () => {
                    s.event = 5;
                    s.cash -= 150;
                  });
                } else {
                  html('<p class="usedpass">whiskey ($150)</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.event >= 1) {
                text(' ');
                if (s.event2 !== 1) {
                  link('Socialize', 'Orient', () => {
                    s.event2 = 1;
                  });
                } else {
                  html('<p class="usedpass">Socialize</p>');
                }
                text(' ');
                link('Order new drink', 'Orient', () => {
                  s.event2 = 0;
                  s.event = 0;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action === 1) {
              text(' ');
              if (s.npc.av39.state === 0 && s.npc.av39.age <= 59 && s.quest_clea >= 4 && s.quest_aria <= 98) {
                text(' ');
                link('Hire Clea Vallas', 'RoamAdd', () => {
                  s.c_npc = 'av39';
                });
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (s.action === 2 && s.event <= 1) {
              link('Back', 'Orient', () => {
                s.action = 1;
                s.event = 0;
              });
            }
            text(' ');
            if (s.action === 2 && s.event === 2) {
              t.nogo = true;
              link('End dinner', 'Orient', () => {
                s.action = 1;
                s.event = 0;
                s.hadodinner = 1;
              });
            }
            text(' ');
            if (s.action === 3) {
              link('Return', 'Orient', () => {
                s.action = 1;
                s.event = 0;
              });
            }
          });
          el('div', { class: 'alt3' }, () => {
            if (s.palcred >= 10000) {
              s.palcred = 10000;
            }
            el('div', { class: 'interactbox tex17px' }, () => {
              html('<strong>PALACE RATING</strong><br>');
              print(setup.formatNumber(s.palcred));
              text('/10,000 ');
            });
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
