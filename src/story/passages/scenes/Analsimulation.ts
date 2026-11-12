// Migrated from Twine passage "Analsimulation" (tags: no-transition gray).
import { el, html, include, link, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Analsimulation', tags: ['no-transition', 'gray'] };

export default function p_Analsimulation() {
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
            s.arousal <= -9 &&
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
          s.analtime = random(5, 7);
          text(' ');
          s.credroll = random(1, 10);
          text(' ');
          s.credsuccessroll = random(1, 100);
          text(' ');
          s.analnow = true;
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
            if (s.saidpout === 3) {
              s.saidpout = 4;
            }
            text(' ');
            if (s.saidpout === 9) {
              s.saidpout = 10;
            }
            text(' ');
            s.fuckcount -= 1;
            text(' ');
            s.stampoints -= 1;
            text(' ');
            s.tempstamina -= 1;
            text(' ');
            s.masterfilth -= 2;
            text(' ');
            s.hygiene -= 3;
            text(' ');
            s.analtimetotal += s.analtime;
            text(' ');
            addmins(6);
            text(' ');
            s.daycount += 1;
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
          text(' ');
          if (s.analrounds <= 3 && s.comesfromchange === false) {
            text('  ');
          }
          text(' ');
          if (s.saidpout === 1 || s.saidpout === 7) {
            text(' ');
            include('PoutEngine');
            html('<br><br>');
          }
          text(' ');
          if (s.action3 === true && s.fingerbutt <= 0) {
            text(' ');
            include('GenSexDesc');
            text(' ');
          }
          text(' ');
          if (s.action4) {
            text(' ');
            include('CredEngine');
            text(' ');
            s.action4 = false;
            text(' ');
          }
          text(' ');
          if (s.cancelact === true && s.comesfromchange === false) {
            text(' ');
            include('CancelEngine');
            html('<br>');
          }
          text(' ');
          if (s.event6 === true && s.event5 === false && s.comesfromchange === false) {
            text(' ');
            include('CancelEngine');
            s.event5 = true;
            html('<br>');
          }
          text(' ');
          if (s.fuckcount >= 1 && s.stampoints >= 1) {
            text(' ');
            if (s.comesfromchange === false && s.cancelact === false && s.event6 === false) {
              text(' ');
              include('GreatAnalEngine');
              s.action1 = false;
              s.action2 = false;
              html('<br><br>');
            }
            text(' ');
          }
          text('  ');
          if (s.fuckcount <= 0) {
            el('strong', {}, () => {
              show(s.girlnames, '$girlnames');
              text(' butt is too nice! You need to cum right now!');
            });
            html('<br><br>');
          }
          text(' ');
          if (s.stampoints <= 0 && s.fuckcount >= 1) {
            html("You're completely exhausted! Cum now or finish the sex immediately.<br><br>");
          }
          text(' ');
          if (s.tempstamina <= 3 && s.tempstamina >= 1) {
            html('<br>');
            show(s.girlname, '$girlname');
            html(' is very exhausted! <br><br>');
          }
          text(' ');
          if (s.pleadingfear === true) {
            text(' ');
            delete s.pleadingfear;
            text(' Your continued abuse has increased ');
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
            if (s.fuckcount >= 1 && s.stampoints >= 1 && s.tempstamina >= 1 && s.cancelact === false) {
              text(' ');
              link('Continue (careful)', 'Analsimulation', () => {
                s.analrounds += 1;
                s.comesfromchange = false;
                s.actway = 1;
                s.event6 = false;
                s.orgcont = true;
              });
              text(' ');
              link('Continue (normal)', 'Analsimulation', () => {
                s.analrounds += 1;
                s.comesfromchange = false;
                s.actway = 2;
                s.event6 = false;
                s.orgcont = true;
              });
              text(' ');
              link('Continue (Hard!)', 'Analsimulation', () => {
                s.analrounds += 1;
                s.comesfromchange = false;
                s.actway = 3;
                s.event6 = false;
                s.orgcont = true;
              });
              text(' ');
              if (s.arousal >= 6 && s.analrounds >= 2) {
                link('Hold it', 'Analsimulation', () => {
                  s.stoporg = 2;
                  s.comesfromchange = false;
                });
              }
              text(' ');
              if (s.stoporg === undefined) {
                text(' ');
                link('Change sex type', 'Changeposition', () => {
                  s.comesfrom = 2;
                  s.fingerinbutt = false;
                  s.comesfromchange = false;
                  s.poutanal = false;
                  s.morepoutanal = false;
                  s.event6 = false;
                  s.analnow = false;
                  s.action1 = false;
                  s.action2 = false;
                });
                text(' ');
              }
              text(' ');
              link('Finish', 'Finishsex', () => {
                s.hadanal = true;
                s.action1 = false;
                s.action2 = false;
                s.action3 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.fuckcount <= 0) {
              text(' ');
              link('CUM!', 'Cumming', () => {
                s.hadanal = true;
                s.comesfromchange = false;
                s.analnow = false;
                s.action1 = false;
                s.action2 = false;
                s.action3 = false;
                s.action12 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.stampoints <= 0 && s.fuckcount >= 1) {
              text(' ');
              link('Abort', 'Finishsex', () => {
                s.comesfromchange = false;
                s.hadanal = true;
                s.analnow = false;
              });
              text(' ');
              link('Cum!', 'Cumming', () => {
                s.hadanal = true;
                s.comesfromchange = false;
                s.analnow = false;
                s.action1 = false;
                s.action2 = false;
                s.action3 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.cancelact === true) {
              text(' ');
              link('Abort', 'Finishsex', () => {
                s.hadanal = true;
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
            if (s.fuckcount >= 1 && s.stampoints >= 1 && s.cancelact === false && s.event6 === false) {
              text(' ');
              if (s.gaveanalcred_once === false) {
                link('Compliment', 'Analsimulation', () => {
                  s.comesfromchange = true;
                  s.action4 = true;
                  s.gaveanalcred_once = true;
                });
              } else {
                html('<p class="usedpass">Compliment</p>');
              }
              text(' ');
              if (s.makeoutrounds === 0) {
                link('Make out', 'Makeout');
              } else {
                html('<p class="usedpass">Make out</p>');
              }
              text(' ');
              if (s.analfinger <= 4 && s.stoporg === undefined) {
                text(' ');
                if (s.action3 === false) {
                  link('Insert finger', 'Analsimulation', () => {
                    s.action3 = true;
                    s.comesfromchange = true;
                    s.pic = 26;
                  });
                } else {
                  link('Pull out finger', 'Analsimulation', () => {
                    s.action3 = false;
                    s.comesfromchange = true;
                    s.fingerbutt = 0;
                    s.analfinger += 1;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (
              s.fuckcount >= 1 &&
              s.tempstamina >= 1 &&
              s.cancelact === false &&
              s.saidpout === 0 &&
              s.poutlearn <= 14 &&
              s.stoporg === undefined
            ) {
              text(' ');
              link('Stick your ass out!', 'Analsimulation', () => {
                s.saidpout = 1;
                s.comesfromchange = true;
                s.event7 = false;
              });
            }
            text(' ');
            if (
              s.saidpout === 6 &&
              s.tempstamina >= 1 &&
              s.cancelact === false &&
              s.fuckcount >= 1 &&
              s.stoporg === undefined
            ) {
              link('I said - ass out!', 'Analsimulation', () => {
                s.saidpout = 7;
                s.comesfromchange = true;
              });
            }
            text(' ');
            if (s.saidpout >= 10 && s.stoporg === undefined) {
              html('<p class="usedpass">You can do better!</p>');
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
