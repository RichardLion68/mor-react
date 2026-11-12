// Migrated from Twine passage "Persuade" (tags: gray no-transition).
import { el, html, include, link, random, s, show, t, text, values } from '../../api';

export const meta = { name: 'Persuade', tags: ['gray', 'no-transition'] };

export default function p_Persuade() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          text(' ');
          t.inper = true;
          text(' ');
          include('PersuadeEngine');
          s.descroll = random(1, 4);
          s.descroll2 = random(1, 4);
          s.descroll3 = random(1, 9);
          s.descroll4 = random(1, 5);
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text(' ');
          if (s.wantgift === 0 && s.action3 === false && s.action4 === false && s.action5 === false) {
            text(' ');
            include('PerText');
            text(' ');
          }
          text(' ');
          if (s.wantgift >= 1) {
            text(' ');
            include('GiftText');
            text(' ');
          }
          text(' ');
          if (t.npc.girlid === 217 && s.connorcheck === undefined) {
            text('  ');
            s.chance3 = s.chance;
            text(' ');
            include('DiceRolls');
            text(' ');
            s.chance = s.masterstealth;
            text(' ');
            s.chance += 40;
            text(' ');
            s.chance -= s.skillroll;
            text(' ');
            s.chance -= s.npc.av23.int;
            text(' ');
            t.stealth = true;
            text(' ');
            for (t.con of values(s.npc)) {
              text(' ');
              if (
                t.con.state >= 1 &&
                t.con.bondage <= 0 &&
                t.con.girlid === 23 &&
                t.con.health >= 5 &&
                t.con.traitrela === 217 &&
                t.con.dayblock !== 409 &&
                t.con.dayblock !== 413 &&
                (t.con.busy === 0 ||
                  t.con.dayblock === 15 ||
                  t.con.dayblock === 17 ||
                  t.con.dayblock === 0 ||
                  t.con.dayblock === 14 ||
                  t.con.dayblock === 15 ||
                  t.con.dayblock === 999)
              ) {
                html('<br><br>');
                if (s.chance >= 1) {
                  text(' ');
                  include('Success');
                  html(
                    '<br><br> You\'re able to hide your "romantic adventure" with Erica from her husband, Connor.  ',
                  );
                } else {
                  text(' ');
                  include('Fail');
                  html(
                    '<br><br>' +
                      ' Somehow, your romantic adventure with Erica reaches the ears of her husband, Connor Sunderland! <br>' +
                      "<br> Connor's <strong>Affection (-15)</strong> and <strong>Anger (+5)</strong> have been modified! ",
                  );
                  s.npc.av23.masterlove -= 15;
                  text(' ');
                  s.npc.av23.scarefactor += 5;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            s.chance = s.chance3;
            text(' ');
            delete s.chance3;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          include('Actives');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.fumble === true && s.action3 === false && s.action4 === false && s.action5 === false) {
              text(' ');
              if (s.willpower >= 1 && s.willpower <= 39) {
                text(' ');
                link('Abort attempt', 'Interact', () => {
                  s.willpower += 3;
                });
                text(' ');
              }
              text(' ');
              if (s.willpower <= 0) {
                text(' ');
                link('New attempt', 'Persuadeagain', () => {
                  s.action1 = true;
                });
                text(' ');
                link('Abort attempt', 'Interact', () => {
                  s.willpower += 4;
                });
                text(' ');
              }
              text(' ');
              if (s.willpower >= 40) {
                text(' ');
                link('Abort attempt', 'Interact', () => {
                  s.willpower += 2;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (
              s.chance >= 1 &&
              s.willpower >= 1 &&
              s.wantgift === 0 &&
              s.action3 === false &&
              s.action4 === false &&
              s.action5 === false
            ) {
              text(' ');
              if (s.gotooral) {
                link('Continue', 'Oralmaster');
              }
              text(' ');
              if (s.gotoanal) {
                link('Continue', 'Analmaster');
              }
              text(' ');
              if (s.gotopussy) {
                link('Continue', 'Pussymaster');
              }
              text('  ');
            }
            text(' ');
            if (s.wantgift >= 1 && s.action3 === false && s.action4 === false && s.action5 === false) {
              text(' ');
              link('Alright!', 'Persuade', () => {
                s.action3 = true;
              });
              text(' ');
              link('Sorry, no!', 'Persuade', () => {
                s.action4 = true;
              });
              text(' ');
              link('No fucking way!', 'Persuade', () => {
                s.action5 = true;
              });
              text(' ');
            }
            text(' ');
            if (s.action3 === true) {
              text(' ');
              if (s.gotooral) {
                link('Continue', 'Oralmaster', () => {
                  s.action3 = false;
                });
              }
              text(' ');
              if (s.gotoanal) {
                link('Continue', 'Analmaster', () => {
                  s.action3 = false;
                });
              }
              text(' ');
              if (s.gotopussy) {
                link('Continue', 'Pussymaster', () => {
                  s.action3 = false;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.action4 === true || s.action5 === true) {
              text(' ');
              if (s.chance >= 1) {
                text(' ');
                if (s.gotooral) {
                  link('Continue', 'Oralmaster', () => {
                    s.action4 = false;
                    s.action5 = false;
                  });
                }
                text(' ');
                if (s.gotoanal) {
                  link('Continue', 'Analmaster', () => {
                    s.action4 = false;
                    s.action5 = false;
                  });
                }
                text(' ');
                if (s.gotopussy) {
                  link('Continue', 'Pussymaster', () => {
                    s.action4 = false;
                    s.action5 = false;
                  });
                }
                text('  ');
              }
              text(' ');
              if (s.chance <= 0) {
                text(' ');
                if (s.comesfromsed === true && s.wsex !== 1) {
                  link('Cancel', 'Makeoutsimulator', () => {
                    s.action4 = false;
                    s.action5 = false;
                  });
                }
                text(' ');
                if (s.comesfromint === true && s.wsex !== 1) {
                  link('Cancel', 'Interact');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action3 === false && s.action4 === false && s.action5 === false && s.wantgift === 0) {
              text(' ');
              if (s.willpower <= 0 && s.fumble === false) {
                text(' ');
                if (s.gotooral) {
                  link('Continue', 'Oralmaster');
                }
                text(' ');
                if (s.gotoanal) {
                  link('Continue', 'Analmaster');
                }
                text(' ');
                if (s.gotopussy) {
                  link('Continue', 'Pussymaster');
                }
                text(' ');
              }
              text(' ');
              if (s.chance <= 0 && s.fumble === false && s.willpower >= 1 && s.willpower <= 79 && t.inrefuse !== true) {
                text(' ');
                link('New attempt', 'Persuadeagain', () => {
                  s.action1 = true;
                });
                text(' ');
                t.punishok = true;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (
              s.fumble === false &&
              s.action3 === false &&
              s.action4 === false &&
              s.action5 === false &&
              s.wantgift === 0
            ) {
              text(' ');
              if (s.comesfromsed === true && s.wsex !== 1) {
                link('Cancel', 'Makeoutsimulator');
              }
              text(' ');
              if (s.comesfromint === true && s.wsex !== 1) {
                link('Cancel', 'Interact');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.comesfrom === 1) {
              link('Back to oral sex', 'Oralsimulation', () => {
                s.comesfrom = 0;
              });
              html('<br>');
            }
            text(' ');
            if (s.comesfrom === 2) {
              link('Back to anal sex', 'Analsimulation', () => {
                s.comesfrom = 0;
              });
              html('<br>');
            }
            text(' ');
            if (s.comesfrom === 3) {
              link('Back to vaginal sex', 'Pussysimulation', () => {
                s.comesfrom = 0;
              });
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('BondInt');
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
        if (s.action4 === true || s.action5 === true) {
          text(' ');
          s.latentgift = 0;
          text(' ');
          s.wantgift = 0;
          text(' ');
        }
        el('div', { class: 'alt4b' }, () => {
          include('alt4');
        });
        el('div', { class: 'alt6b' }, () => {
          include('HomeGo');
        });
      });
    });
  });
  if (s.fumble === true) {
    s.fumble = false;
  }
}
