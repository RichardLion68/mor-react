// Migrated from Twine passage "Virginsimulation" (tags: gray no-transition).
import { el, html, include, link, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Virginsimulation', tags: ['gray', 'no-transition'] };

export default function p_Virginsimulation() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          text(' ');
          t.isvirgin = true;
          text(' ');
          s.virgintime = random(8, 20);
          text(' ');
          if (s.comesfromchange === false && s.virginrounds >= 2) {
            text(' ');
            s.virgintimetotal += s.virgintime;
            text(' ');
            s.stampoints -= 1;
            text(' ');
            s.fuckcount -= 1;
            text(' ');
            s.masterfilth -= 6;
            text(' ');
            s.tempstamina -= 3;
            text(' ');
            s.hygiene -= 3;
            text(' ');
            addmins(6);
            text(' ');
            s.daycount += 1;
            text(' ');
          }
          el('div', { class: 'headsign' }, () => {
            if (s.gotoanalvirgin) {
              text('ANAL SEX');
              t.anal = true;
            }
            text(' ');
            if (s.gotovirgin) {
              text('VAGINAL SEX');
              t.vag = true;
            }
          });
          include('Libido');
          text(' ');
          if (s.action4) {
            text(' You pull out your finger from ');
            show(s.girlnames, '$girlnames');
            text(' tight asshole. ');
            s.action4 = false;
            text(' ');
          }
          text(' ');
          if (s.gotoanalvirgin === true) {
            text(' ');
            if (s.arousal <= -6 && s.willpower >= 1 && s.willpower <= 39) {
              text(' ');
              s.analvirgincancel = true;
              text(' ');
              include('GenVirginDesc');
              html('<br><br>');
            }
            text(' ');
            if (s.arousal <= -4 && s.willpower >= 40 && s.willpower <= 79) {
              text(' ');
              s.analvirgincancel = true;
              text(' ');
              include('GenVirginDesc');
              html('<br><br>');
            }
            text(' ');
            if (s.arousal <= -3 && s.willpower >= 80) {
              text(' ');
              s.analvirgincancel = true;
              text(' ');
              include('GenVirginDesc');
              html('<br><br>');
            }
            text(' ');
          }
          text(' ');
          if (s.gotovirgin === true) {
            text(' ');
            if (s.arousal <= -7 && s.willpower >= 1 && s.willpower <= 39) {
              text(' ');
              s.virgincancel = true;
              text(' ');
              include('GenVirginDesc');
              html('<br><br>');
            }
            text(' ');
            if (s.arousal <= -5 && s.willpower >= 40 && s.willpower <= 79) {
              text(' ');
              s.virgincancel = true;
              text(' ');
              include('GenVirginDesc');
              html('<br><br>');
            }
            text(' ');
            if (s.arousal <= -3 && s.willpower >= 80) {
              text(' ');
              s.virgincancel = true;
              text(' ');
              include('GenVirginDesc');
              html('<br><br>');
            }
            text(' ');
          }
          text(' ');
          if (s.action3) {
            text(' ');
            include('GenVirginDesc');
            text(' ');
            s.action3 = false;
            text(' ');
          }
          text(' ');
          if (
            s.gotoanalvirgin &&
            s.fuckcount >= 1 &&
            s.stampoints >= 1 &&
            s.comesfromchange === false &&
            s.analvirgincancel === false
          ) {
            text(' ');
            include('AnalVirginEngine');
            html('<br><br>');
          }
          text(' ');
          if (
            s.gotovirgin &&
            s.fuckcount >= 1 &&
            s.stampoints >= 1 &&
            s.comesfromchange === false &&
            s.virgincancel === false
          ) {
            text(' ');
            if (s.action7b !== true) {
              s.mctakevirgin += 1;
              s.action7b = true;
            }
            text(' ');
            include('VirginEngine');
            html('<br><br>');
          }
          text(' ');
          if (s.fuckcount >= 1 && s.stampoints <= 0) {
            html(" <strong>You're totally exhausted! Cum right away or cancel the act!</strong><br><br>");
          }
          text(' ');
          if (s.fuckcount <= 0 && s.arousal <= 7) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(' is too sexy! You need to cum right now!');
            });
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
            if (s.fuckcount >= 1 && s.stampoints >= 1) {
              text(' ');
              if (s.virginrounds === 0) {
                s.pic = 102;
                link('Penetrate', 'Virginsimulation', () => {
                  s.virginrounds += 1;
                  s.pic = 103;
                });
              }
              text(' ');
              if (s.virginrounds >= 1 && s.analvirgincancel === false && s.virgincancel === false) {
                text(' ');
                link('Continue', 'Virginsimulation', () => {
                  s.comesfromchange = false;
                  s.action1 = false;
                  s.action2 = false;
                  s.virginrounds += 1;
                  s.pic = 103;
                  s.pain += 1;
                });
                text(' ');
                link('Continue hard!', 'Virginsimulation', () => {
                  s.action2 = true;
                  s.action1 = false;
                  s.comesfromchange = false;
                  s.virginrounds += 1;
                  s.pic = 104;
                  s.pain += 2;
                });
                text(' ');
                link('Continue gently', 'Virginsimulation', () => {
                  s.action1 = true;
                  s.action2 = false;
                  s.comesfromchange = false;
                  s.virginrounds += 1;
                  s.pic = 103;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.analvirgincancel === true && s.toobig === true && s.fuckcount >= 1) {
              text(' ');
              link('Cancel', 'Finishvirgin');
              text(' ');
            }
            text(' ');
            if (s.analvirgincancel === true && s.toobig === false && s.fuckcount >= 1) {
              text(' ');
              link('Cancel', 'Finishvirgin', () => {
                s.hadanalvirgin = true;
              });
              text(' ');
            }
            text(' ');
            if (s.virgincancel === true && s.toobig === false && s.fuckcount >= 1) {
              text(' ');
              link('Cancel', 'Finishvirgin', () => {
                s.hadvirgin = true;
              });
              text(' ');
            }
            text(' ');
            if (s.fuckcount <= 0 && s.stampoints >= 1) {
              text(' ');
              if (s.gotoanalvirgin === true) {
                link('Cum!', 'Cummingvirgin', () => {
                  s.hadanalvirgin = true;
                  s.action5 = true;
                });
              }
              text(' ');
              if (s.gotovirgin === true) {
                link('Cum!', 'Cummingvirgin', () => {
                  s.hadvirgin = true;
                  s.action5 = true;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.stampoints <= 0) {
              text(' ');
              if (s.gotoanalvirgin) {
                link('Finish', 'Finishvirgin', () => {
                  s.hadanalvirgin = true;
                });
              }
              text(' ');
              if (s.gotovirgin) {
                link('Finish', 'Finishvirgin', () => {
                  s.hadvirgin = true;
                });
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (
              s.fuckcount >= 1 &&
              s.stampoints >= 1 &&
              s.virginrounds >= 2 &&
              s.analvirgincancel === false &&
              s.virgincancel === false
            ) {
              text(' ');
              if (s.gotoanalvirgin === true && s.fingerbutt === 0) {
                link('Insert finger!', 'Virginsimulation', () => {
                  s.action3 = true;
                  s.comesfromchange = true;
                  s.fingerbutt = 1;
                });
              }
              text(' ');
              if (s.gotoanalvirgin === true && s.fingerbutt >= 1) {
                link('Pull out finger', 'Virginsimulation', () => {
                  s.comesfromchange = true;
                  s.fingerbutt = 0;
                  s.action4 = true;
                });
              }
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            if (s.gotoanalvirgin === true) {
              t.like = s.likeanal;
            } else {
              t.like = s.likepussy;
            }
            el('div', { class: 'interactbox' }, () => {
              el('center', {}, () => {
                el('strong', {}, () => {
                  text('DISPOSITION (');
                  if (s.gotoanalvirgin === true) {
                    text('ANAL');
                  } else {
                    text('VAGINAL');
                  }
                  text(')');
                });
                html('<br>');
                el('progress', { value: String(t.like), max: '80' });
              });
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
