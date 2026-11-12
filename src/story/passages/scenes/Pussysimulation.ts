// Migrated from Twine passage "Pussysimulation" (tags: no-transition gray).
import { el, html, include, link, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Pussysimulation', tags: ['no-transition', 'gray'] };

export default function p_Pussysimulation() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          text(' ');
          if (s.orgcont === true) {
            text(' ');
            delete s.stoporg;
            text(' ');
            delete s.orgcont;
            text(' ');
            delete s.stoporgrounds;
            text(' ');
          }
          text(' ');
          t.pussysex = true;
          text(' ');
          if (
            s.arousal <= -5 &&
            s.willpower >= 80 &&
            s.comesfromchange === false &&
            s.girlid !== 13 &&
            s.girlid !== 15
          ) {
            s.cancelact = true;
          }
          text(' ');
          if (
            s.arousal <= -8 &&
            s.willpower >= 40 &&
            s.comesfromchange === false &&
            s.girlid !== 13 &&
            s.girlid !== 15
          ) {
            s.cancelact = true;
          }
          text(' ');
          if (s.arousal <= -15 && s.willpower >= 40 && s.comesfromchange === false && s.girlid === 13) {
            s.cancelact = true;
          }
          text(' ');
          if (s.arousal <= -15 && s.willpower >= 40 && s.girlid === 15) {
            s.cancelact = true;
          }
          text(' ');
          if (
            s.arousal <= -6 &&
            s.willpower >= 40 &&
            s.comesfromchange === false &&
            s.girlid === 13 &&
            s.actway === 3
          ) {
            s.cancelact = true;
          }
          text(' ');
          if (
            s.event5 === false &&
            s.arousal <= -10 &&
            s.willpower <= 39 &&
            s.comesfromchange === false &&
            s.willpower >= -4
          ) {
            s.event6 = true;
          }
          text(' ');
          if (s.event5 === false && s.arousal <= -20 && s.willpower <= -5 && s.comesfromchange === false) {
            s.event6 = true;
          }
          text(' ');
          s.pussytime = random(5, 8);
          text(' ');
          s.credroll = random(1, 10);
          text(' ');
          s.credsuccessroll = random(1, 100);
          text(' ');
          s.pussynow = true;
          text(' ');
          if (s.comesfromchange === false) {
            text(' ');
            t.sexbuild = random(1, 10);
            text(' ');
            if (s.arousal <= -4) {
              t.sexbuild -= 1;
            }
            text(' ');
            if (s.arousal <= 0) {
              t.sexbuild -= 1;
            }
            text(' ');
            if (s.arousal >= 5) {
              t.sexbuild += 1;
            }
            text(' ');
            if (s.arousal >= 8) {
              t.sexbuild += 1;
            }
            text(' ');
            if (s.masterlove >= 110) {
              t.sexbuild += 1;
            }
            text(' ');
            if (t.sexbuild >= 7) {
              s.cumbuild += 1;
            }
            text(' ');
            if (s.credroll <= 5) {
              s.tempstamina -= 1;
            }
            text(' ');
            s.fuckcount -= 1;
            text(' ');
            s.stampoints -= 1;
            text(' ');
            s.masterfilth -= 1;
            text(' ');
            s.hygiene -= 3;
            text(' ');
            addmins(6);
            text(' ');
            s.daycount += 1;
            text(' ');
            s.pussytimetotal += s.pussytime;
            text(' ');
            if (s.stampoints <= 1) {
              s.stampoints = 1;
            }
            text(' ');
          }
          if (s.tempstamina <= 0) {
            s.tempstamina = 5;
          }
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text('  ');
          if (s.gavecred) {
            include('CredEngine');
          }
          text(' ');
          if (s.cancelact === true && s.comesfromchange === false) {
            text(' ');
            include('CancelEngine');
            html('<br><br>');
          }
          text(' ');
          if (s.event6 === true && s.event5 === false && s.comesfromchange === false) {
            text(' ');
            include('CancelEngine');
            s.event5 = true;
            html('<br><br>');
          }
          text(' ');
          if (s.fuckcount >= 1 && s.stampoints >= 1 && s.tempstamina >= 1) {
            text(' ');
            if (s.comesfromchange === false && s.cancelact === false && s.event6 === false) {
              text(' ');
              include('GreatPussyEngine');
              html('<br><br>');
            }
            text(' ');
          }
          text(' ');
          if (s.gavecred) {
            include('CredEngine');
          }
          text(' ');
          if (s.stampoints <= 0 && s.fuckcount >= 1) {
            el('strong', {}, () => {
              text('You are totally exhausted! Cum right now or cancel your session with ');
              show(t.girlname, '_girlname');
              text('!');
            });
            html('<br><br>');
          }
          text(' ');
          if (s.fuckcount <= 0) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlnames, '$girlnames');
              text(' pussy is too wonderful! You need to cum right now!');
            });
            html('<br><br>');
          }
          text(' ');
          if (s.pleadingfear === true) {
            text(' ');
            delete s.pleadingfear;
            text(' Your choice to continue the act has increased ');
            show(s.girlnames, '$girlnames');
            html(' <strong>Fear (+1)</strong>');
            if (s.defcount >= 1) {
              html(' and lowered her <strong>Defiance (-1)</strong>');
              s.defcount -= 1;
            }
            text('! ');
            s.afraid += 1;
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
            if (s.fuckcount >= 1 && s.stampoints >= 1 && s.cancelact === false) {
              text(' ');
              if (s.pussyscene3 === true) {
                text(' ');
                link('Continue', 'Pussysimulation', () => {
                  s.comesfromchange = false;
                  s.event6 = false;
                  s.pussyrounds += 1;
                });
                text(' ');
              }
              text(' ');
              if (s.pussyscene3 === false) {
                text(' ');
                link('Continue (careful)', 'Pussysimulation', () => {
                  s.comesfromchange = false;
                  s.event6 = false;
                  s.actway = 1;
                  s.pussyrounds += 1;
                  s.orgcont = true;
                });
                text(' ');
                link('Continue (normal)', 'Pussysimulation', () => {
                  s.comesfromchange = false;
                  s.event6 = false;
                  s.actway = 2;
                  s.pussyrounds += 1;
                  s.orgcont = true;
                });
                text(' ');
                link('Continue (Hard!)', 'Pussysimulation', () => {
                  s.comesfromchange = false;
                  s.event6 = false;
                  s.actway = 3;
                  s.pussyrounds += 1;
                  s.orgcont = true;
                });
                text(' ');
                if (s.arousal >= 6 && s.pussyrounds >= 2) {
                  link('Hold it', 'Pussysimulation', () => {
                    s.stoporg = 1;
                    s.comesfromchange = false;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.fuckcount <= 0) {
              text(' ');
              link('cum!', 'Cumming', () => {
                s.hadpussy = true;
                s.comesfromchange = false;
                s.pussynow = false;
                s.action1 = false;
                s.action2 = false;
                s.action3 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.stampoints <= 0 && s.fuckcount >= 1) {
              text(' ');
              link('Abort', 'Finishsex', () => {
                s.comesfromchange = false;
                s.hadpussy = true;
                s.pussynow = false;
                s.action1 = false;
                s.action2 = false;
                s.action3 = false;
              });
              text(' ');
              link('Cum!', 'Cumming', () => {
                s.hadpussy = true;
                s.comesfromchange = false;
                s.pussynow = false;
                s.action1 = false;
                s.action2 = false;
                s.action3 = false;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.event6 === false && s.cancelact === false && s.fuckcount >= 1 && s.stoporg === undefined) {
              text(' ');
              link('Change sex type', 'Changeposition', () => {
                s.comesfrom = 3;
                s.event6 = false;
                s.comesfromchange = false;
                s.pussynow = false;
              });
              text(' ');
              if (s.makeoutrounds === 0) {
                link('Make out', 'Makeout');
              }
              text(' ');
              if (s.makeoutrounds === 1) {
                html('<p class="usedpass">Make out</p>');
              }
              text(' ');
              if (s.gavepussycred_once === false && s.fuckcount >= 1) {
                text(' ');
                link('Compliment', 'Pussysimulation', () => {
                  s.comesfromchange = true;
                  s.gavecred = true;
                  s.pussycred = true;
                  s.gavepussycred_once = true;
                });
              } else {
                html('<p class="usedpass">Compliment</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.fuckcount >= 1 || s.cancelact === true) {
              text(' ');
              link('Finish', 'Finishsex', () => {
                s.comesfromchange = false;
                s.hadpussy = true;
                s.pussynow = false;
                s.action1 = false;
                s.action2 = false;
                s.action3 = false;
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
        if (s.pleadingfear === 1) {
          s.pleadingfear = true;
        }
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
