// Migrated from Twine passage "SpankEngine" (tags: gray no-transition).
import { el, goto, html, include, link, random, s, show, t, text, timed } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'SpankEngine', tags: ['gray', 'no-transition'] };

export default function p_SpankEngine() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          text(' ');
          t.isinspank = true;
          text(' ');
          if (s.spankwho === 1 && t.stoppa !== true) {
            text(' ');
            t.girlname = s.girlname;
            text(' ');
            t.masterlove = s.masterlove;
            text(' ');
            t.likesadist = s.likesadist;
            text(' ');
            t.tempstamina = s.tempstamina;
            text(' ');
            t.willpower = s.willpower;
            text(' ');
            t.pain = s.pain;
            text(' ');
            t.defcount = s.defcount;
            text(' ');
            t.arousal = s.arousal;
            text(' ');
            t.humiliation = s.humiliation;
            text(' ');
            t.pussywear = s.pussywear;
            text(' ');
            t.oralwear = s.oralwear;
            text(' ');
            t.analwear = s.analwear;
            text(' ');
            t.masterlove = s.masterlove;
            text(' ');
            t.avatarunc = s.avatarunc;
            text(' ');
            t.panties = s.panties;
            text(' ');
            t.spankmarks = s.spankmarks;
            text(' ');
            t.girlid = s.girlid;
            text(' ');
            t.traitperv = s.traitperv;
            text(' ');
            t.callname = s.callname;
            text(' ');
            t.traitrel = s.traitrel;
            text(' ');
            t.afraid = s.afraid;
            text(' ');
            t.scarefactor = s.scarefactor;
            text(' ');
            t.body = s.body;
            text(' ');
            t.happiness = s.happiness;
            text(' ');
            t.tempstamina = s.tempstamina;
            text(' ');
            t.maxstamina = s.maxstamina;
            text(' ');
            t.traittough = s.traittough;
            text(' ');
            t.nipplewear = s.nipplewear;
            text(' ');
          }
          text(' ');
          if (s.defcount <= 0) {
            s.defcount = 0;
          }
          text(' ');
          if (s.w_defcount <= 0) {
            s.w_defcount = 0;
          }
          text('  ');
          if (t.willpower >= 30 && s.readyspank === true && t.spankmarks >= 2 && t.likesadist <= 59) {
            text(' ');
            t.abortroll = random(1, 100);
            text(' ');
            t.abchance = t.willpower;
            text(' ');
            t.abchance += t.spankmarks;
            text(' ');
            t.abchance += t.scarefactor;
            text(' ');
            t.abchance -= t.defcount;
            text(' ');
            t.abchance -= t.defcount;
            text(' ');
            t.abchance -= t.afraid;
            text(' ');
            t.abchance -= t.likesadist;
            text(' ');
            t.abchance -= t.respect;
            text(' ');
            if (t.likesadist >= 30) {
              t.abchance -= 20;
            }
            text(' ');
            if (t.masterlove >= 70) {
              t.abchance -= 20;
            }
            text(' ');
            if (s.masterwill >= 80) {
              t.abchance -= 10;
            }
            text(' ');
            if (s.masterstrength >= 70) {
              t.abchance -= 10;
            }
            text(' ');
            if (t.abchance >= 1) {
              s.refuse = true;
              delete s.readyspank;
              delete s.picback;
              s.aborted = true;
              delete s.justspanked;
              s.action = 0;
              s.event = 0;
              s.action2 = false;
            }
            text(' ');
          }
          text(' ');
          if (s.justspanked >= 1) {
            text(' ');
            if (s.event <= 2) {
              s.justslapped = true;
            }
            text(' ');
            if (s.descroll === 1) {
              text(' ');
              addmins(6);
              text(' ');
              s.daycount += 1;
              text(' ');
              s.stampoints -= 1;
              text(' ');
            }
            text(' ');
            include('DiceRolls');
            text(' ');
            if (s.event <= 2) {
              s.chance = s.whipskill;
            } else {
              s.chance = s.bondskill;
            }
            text(' ');
            s.chance -= s.skillroll;
            text(' ');
            if (t.masterlove <= 29) {
              s.chance -= 20;
            }
            text(' ');
            if (t.masterlove >= 90) {
              s.chance += 10;
            }
            text(' ');
            if (t.likesadist <= 9) {
              s.chance -= 20;
            }
            text(' ');
            if (t.likesadist >= 10) {
              s.chance += 5;
            }
            text(' ');
            if (t.likesadist >= 15) {
              s.chance += 5;
            }
            text(' ');
            if (t.likesadist >= 30) {
              s.chance += 20;
            }
            text(' ');
            if (t.likesadist >= 50) {
              s.chance += 20;
            }
            text(' ');
            if (t.likesadist >= 80) {
              s.chance += 20;
            }
            text(' ');
            if (t.traitperv >= 51) {
              s.chance += 20;
            }
            text(' ');
            if (t.pain >= 5 && t.likesadist <= 79) {
              s.chance -= 20;
            }
            text(' ');
            if (s.event === 2) {
              s.chance -= 20;
            }
            text('  ');
            if (s.event !== 3) {
              text(' ');
              timed('1s', () => {
                text(' ');
                delete s.justspanked;
                text(' ');
                goto('SpankEngine');
                text(' ');
                s.picback = true;
                text(' ');
              });
              text(' ');
            }
            text(' ');
          }
          text(' ');
          t.checksed = true;
          text(' ');
          include('ClothCheck');
          el('div', { class: 'headsign' }, () => {
            show(t.girlname, '_girlname');
          });
          if (s.action === 0 && s.aborted !== true) {
            text(' ');
            t.inispank = true;
            text(' ');
            include('SpankTexts');
            html('<br><br> How do you declare your intention to spank ');
            show(t.girlname, '_girlname');
            text('? ');
            s.pic = 200;
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action >= 2) {
            text(' ');
            include('SpankTexts');
            text(' ');
          }
          text(' ');
          if (s.aborted === true) {
            s.abortedspank = true;
            html('<div class="red">ENOUGH!</div><br><br> Your session has become too much for ');
            show(t.girlname, '_girlname');
            html(', who ends it by wriggling herself free from your lap. <br><br>');
            t.ran = random(1, 4);
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.masterlove >= 50) {
                text(' ');
                if (t.ran === 1) {
                  text("I'm too sore. Okay! Enough.");
                }
                text(' ');
                if (t.ran === 2) {
                  text("I've had it. Sorry.");
                }
                text(' ');
                if (t.ran === 3) {
                  text('No more! Got it?');
                }
                text(' ');
                if (t.ran === 4) {
                  text('It fucking hurts, okay.');
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran === 1) {
                  text("That's enough, asshole.");
                }
                text(' ');
                if (t.ran === 2) {
                  text("You're such a creep!");
                }
                text(' ');
                if (t.ran === 3) {
                  text('Fuck you, okay!');
                }
                text(' ');
                if (t.ran === 4) {
                  text('That was too much, okay?');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
            if (s.spankwho === 1) {
              text(' ');
              s.scarefactor += 1;
              text(' ');
            }
            text(' ');
            if (s.spankwho === 2) {
              text(' ');
              s.w_scarefactor += 1;
              text(' ');
            }
            text(' ');
            s.pic = 3;
            text(' ');
          }
          text(' ');
          include('SpankSet');
          text(' ');
          if (s.stampoints <= 2 && s.justspanked === undefined) {
            html('<br><br><center> <div class="red">STAMINA POINTS DEPLETED!<br>You cannot continue!</div> </center>');
          }
          text(' ');
          if (t.nodef === undefined) {
            el('div', { class: 'storybottom future tex18px center' }, () => {
              html('<strong>Defiance:</strong> ');
              if (s.defcount >= 25) {
                el('div', { class: 'red' }, () => {
                  show(t.defcount, '_defcount');
                });
              } else {
                show(t.defcount, '_defcount');
              }
              text('/100 ');
            });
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
            if (s.readyspank !== true && s.aborted !== true) {
              text(' ');
              if (s.action <= 1) {
                text(' ');
                link('Suggestively', 'SpankEngine', () => {
                  s.action = 2;
                });
                text(' ');
                link('Dominantly', 'SpankEngine', () => {
                  s.action = 3;
                });
                text(' ');
              }
              text(' ');
              if (s.action <= 3 && t.willpower <= 39 && s.gagga === true) {
                text(' ');
                link('Brute force', 'SpankEngine', () => {
                  s.action = 4;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (
              s.stampoints >= 3 &&
              t.avatarunc !== true &&
              s.readyspank === true &&
              s.justspanked !== 1 &&
              s.justspanked !== 2 &&
              s.aborted !== true
            ) {
              text(' ');
              link('Spank!', 'SpankEngine', () => {
                s.event = 1;
                s.justspanked = 1;
                s.landedstrikes += 1;
                s.descroll = random(1, 6);
                s.descroll2 = random(1, 6);
              });
              text(' ');
              link('Spank (hard)!', 'SpankEngine', () => {
                s.event = 2;
                s.justspanked = 2;
                s.landedstrikes += 1;
                s.descroll = random(1, 6);
                s.descroll2 = random(1, 6);
              });
              text(' ');
              if (s.gropedass <= 2 && t.panties === 0) {
                link('Grope ass', 'SpankEngine', () => {
                  s.event = 3;
                  s.gropedass += 1;
                  s.justspanked = 3;
                  s.descroll = random(1, 6);
                  s.descroll2 = random(1, 8);
                });
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.justspanked === undefined || s.justspanked === 3) {
              text(' ');
              if (s.action >= 2 && s.refuse !== true && t.panties === 1 && s.aborted !== true) {
                text(' ');
                link('Remove panties', 'SpankEngine', () => {
                  s.pantiesrem = true;
                  s.action2 = true;
                  s.event = 0;
                  s.descroll2 = random(1, 8);
                });
                text(' ');
              }
              text(' ');
              if (s.spankwho === 1) {
                text(' ');
                link('Cancel', 'Interact', () => {
                  s.event = 0;
                  s.action = 0;
                  s.returned = 20;
                });
                text(' ');
              } else {
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            t.spanking = true;
            include('BondInt');
          });
          el('div', { class: 'alt4' }, () => {
            include('OptionsETC');
          });
          s.noclick = true;
          if (s.tempstamina <= 0) {
            s.tempstamina = 1;
          }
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
