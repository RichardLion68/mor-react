// Migrated from Twine passage "Oralsimulation" (tags: no-transition gray).
import { el, html, include, link, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Oralsimulation', tags: ['no-transition', 'gray'] };

export default function p_Oralsimulation() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          text(' ');
          if (s.arousal <= -5 && s.willpower >= 80 && s.girlid !== 13 && s.girlid !== 15) {
            s.cancelact = true;
          }
          text(' ');
          if (s.arousal <= -8 && s.willpower >= 40 && s.girlid !== 13 && s.girlid !== 15) {
            s.cancelact = true;
          }
          text(' ');
          if (s.arousal <= -12 && s.willpower >= 40 && s.girlid === 13) {
            s.cancelact = true;
          }
          text(' ');
          if (s.arousal <= -15 && s.willpower >= 40 && s.girlid === 15) {
            s.cancelact = true;
          }
          text(' ');
          if (
            s.event5 === false &&
            s.arousal <= -10 &&
            s.willpower <= 39 &&
            s.comesfromchange === false &&
            s.girlid !== 15 &&
            s.willpower >= -4
          ) {
            s.event6 = true;
          }
          text(' ');
          if (
            s.event5 === false &&
            s.arousal <= -11 &&
            s.willpower <= 39 &&
            s.comesfromchange === false &&
            s.girlid === 15 &&
            s.willpower >= -4
          ) {
            s.event6 = true;
          }
          text(' ');
          if (s.event5 === false && s.arousal <= -20 && s.willpower <= -5 && s.comesfromchange === false) {
            s.event6 = true;
          }
          text('  ');
          if (t.npc.traitaddict === 66 && t.npc.traitaddictstr >= 1) {
            text(' ');
            s.event6 = false;
            text(' ');
            s.cancelact = false;
            text(' ');
          }
          text(' ');
          s.eventround1 = 0;
          text(' ');
          s.deeptime = 0;
          text(' ');
          s.throatrounds = 0;
          text(' ');
          s.washcockrounds = 0;
          text(' ');
          s.oralstate = 1;
          text(' ');
          if (s.comesfromchange === false) {
            text(' ');
            if (s.saidpout === 3) {
              s.saidpout = 4;
            }
            text(' ');
            if (s.saidpout === 9) {
              s.saidpout = 10;
            }
            text(' ');
            s.descroll = random(1, 5);
            text(' ');
            if (s.descroll <= 4 && s.event7 === true) {
              s.fuckcount += 1;
            }
            text(' ');
            if (s.event7 === true) {
              s.tempstamina += 2;
            }
            text(' ');
            addmins(6);
            text(' ');
            s.daycount += 1;
            text(' ');
            s.hygiene -= 4;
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
            s.oraltime = random(5, 8);
            text(' ');
            s.oraltimetotal += s.oraltime;
            text(' ');
            s.oralnow = true;
            text(' ');
            s.tempstamina -= 1;
            text(' ');
            if (s.oralxp <= 19 && s.descroll <= 2) {
              s.tempstamina -= 1;
            }
            text(' ');
            if (s.oralxp >= 79 && s.descroll <= 2) {
              s.tempstamina += 1;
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
          if (s.oralwhip === 1 || s.oralwhip === 3) {
            text(' ');
            include('OraWhi');
            html('<br><br>');
            t.readywhip = true;
          }
          text(' ');
          if (
            s.jumpup >= 1 &&
            s.saidpout !== 1 &&
            s.saidpout !== 7 &&
            s.comesfromchange === true &&
            t.readywhip !== true
          ) {
            text(' ');
            include('SofaFinger');
            html('<br><br>');
          }
          text(' ');
          if (s.saidpout === 1 || s.saidpout === 7) {
            text(' ');
            include('PoutEngine');
            html('<br><br>');
          }
          text(' ');
          if (s.cancelact === true && s.comesfromchange === false && t.readywhip !== true) {
            text(' ');
            include('CancelEngine');
            s.pic = 22;
            s.isjerking = 0;
            html('<br><br>');
          }
          text(' ');
          if (s.event6 === true && s.event5 === false && t.readywhip !== true) {
            text(' ');
            include('CancelEngine');
            s.event5 = true;
            s.pic = 22;
            s.isjerking = 0;
            html('<br><br>');
          }
          text(' ');
          if (
            s.fuckcount >= 1 &&
            s.cancelact === false &&
            s.comesfromchange === false &&
            s.event6 === false &&
            t.readywhip !== true
          ) {
            text(' ');
            include('GreatOralEngine');
            html('<br><br>');
          }
          text(' ');
          if (s.saidpout !== 1 && s.saidpout !== 7 && t.noput !== true && t.readywhip !== true) {
            text(' ');
            include('PoutEngine');
            text('   ');
          }
          text(' ');
          if (s.jumpup === 3 && s.comesfromchange === false) {
            text(' ');
            include('SofaFinger');
            html('<br><br>');
          }
          text(' ');
          if (s.tempstamina <= 1) {
            s.tempstamina = 2;
          }
          text(' ');
          if (s.tempstamina <= 0 && s.cancelact === false && t.readywhip !== true) {
            text(' Poor ');
            show(s.girlname, '$girlname');
            html(" can't suck cock any longer - she's totally exhausted and collapses in front of you! <br><br>");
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
          if (s.jumpup === 3) {
            s.pic = 234;
          }
          include('Actives');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.fuckcount >= 1 && s.tempstamina >= 1 && s.cancelact === false) {
              text(' ');
              link('Continue', 'Oralsimulation', () => {
                s.comesfromchange = false;
                s.event7 = false;
                s.event6 = false;
                s.isjerking = 0;
              });
              text(' ');
              if (s.comesfromchange === false) {
                text(' ');
                link('Deepthroat', 'Deepthroat', () => {
                  s.deeprounds = 1;
                  s.action4 = true;
                  s.event7 = false;
                  s.event6 = false;
                  s.firstthroat = true;
                  s.oralstate = 3;
                  s.pic = 23;
                  s.isjerking = 0;
                });
                text(' ');
                if (t.npc.belted !== 1 && t.npc.belted !== 2) {
                  text(' ');
                  link('Change sex type', 'Changeposition', () => {
                    s.comesfrom = 1;
                    s.poutass = false;
                    s.morepout = false;
                    s.event7 = false;
                    s.oralnow = false;
                    s.event6 = false;
                    s.isjerking = 0;
                  });
                  text(' ');
                }
                text(' ');
                link('Finish', 'Finishsex', () => {
                  s.hadoral = true;
                  s.action1 = false;
                  s.action2 = false;
                  s.action3 = false;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.fuckcount <= 0 && s.tempstamina >= 1) {
              text(' ');
              link('CUM!', 'Cumming', () => {
                s.hadoral = true;
                s.action1 = false;
                s.action2 = false;
                s.action3 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.tempstamina <= 0) {
              text(' ');
              link('Cum in her face!', 'CumCat', () => {
                s.hadoral = true;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (
              s.fuckcount >= 1 &&
              s.tempstamina >= 1 &&
              s.cancelact === false &&
              s.oralrounds >= 2 &&
              s.comesfromchange === false &&
              s.event6 === false
            ) {
              text(' ');
              if (s.isjerking <= 0) {
                link('Jerk off', 'Oralsimulation', () => {
                  s.isjerking += 1;
                });
              } else {
                link('Continue jerking', 'Oralsimulation', () => {
                  s.isjerking += 1;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.saidass === true) {
              text(' ');
              if (s.isjerking <= 0) {
                html('<p class="usedpass">Jerk off</p>');
              } else {
                html('<p class="usedpass">Continue jerking</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.cancelact === false && s.isjerking <= 0 && t.notshow !== true) {
              text(' ');
              if (
                s.jumpup === 0 &&
                s.sexscene === 2 &&
                s.fuckcount >= 1 &&
                s.girlid !== 7 &&
                s.girlid !== 17 &&
                s.girlid !== 4
              ) {
                text(' ');
                link('Jump up on couch!', 'Oralsimulation', () => {
                  s.jumpup += 1;
                  s.comesfromchange = true;
                });
                text(' ');
              }
              text(' ');
              if (
                s.sofafinger <= 3 &&
                s.fuckcount >= 1 &&
                s.isjerking === 0 &&
                s.jumpup !== 3 &&
                s.girlid !== 7 &&
                s.girlid <= 16 &&
                s.girlid !== 4 &&
                t.npc.belted !== 1 &&
                t.npc.belted !== 2
              ) {
                text(' ');
                link('Finger in butt', 'Oralsimulation', () => {
                  s.jumpup = 3;
                  s.comesfromchange = true;
                });
                text(' ');
              }
              text(' ');
              if (s.jumpup === 3) {
                text(' ');
                link('Pull out finger', 'Oralsimulation', () => {
                  s.jumpup += 1;
                  s.comesfromchange = true;
                });
                text(' ');
              }
              text(' ');
              if (s.sofafinger >= 4 && s.jumpup !== 3) {
                html('<p class="usedpass">Finger in butt</p>');
              }
              text(' ');
              if (
                s.fuckcount >= 1 &&
                s.tempstamina >= 1 &&
                s.cancelact === false &&
                s.saidpout === 0 &&
                s.poutlearn <= 14 &&
                s.isjerking === 0
              ) {
                text(' ');
                link('Stick your ass out!', 'Oralsimulation', () => {
                  s.saidpout = 1;
                  s.comesfromchange = true;
                  s.event7 = false;
                  s.saidass = true;
                });
              }
              text(' ');
              if (
                s.saidpout === 6 &&
                s.tempstamina >= 1 &&
                s.cancelact === false &&
                s.fuckcount >= 1 &&
                s.isjerking === 0
              ) {
                link('I said ass out!', 'Oralsimulation', () => {
                  s.saidpout = 7;
                  s.comesfromchange = true;
                  s.saidass = true;
                });
              }
              text(' ');
              if (s.saidpout === 11) {
                html('<p class="usedpass">I said ass out!</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.cancelact === true) {
              text(' ');
              link('cancel', 'Finishsex', () => {
                s.hadoral = true;
                s.action1 = false;
                s.action2 = false;
                s.action3 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.cancelact === false && s.fuckcount >= 1) {
              text(' ');
              if (s.ownwhipstick >= 1) {
                text(' ');
                if (s.oralwhip === 0 && s.isjerking === 0) {
                  text(' ');
                  if (s.saidass !== true) {
                    text(' ');
                    link('Ready whip', 'Oralsimulation', () => {
                      s.oralwhip = 1;
                      s.pic = 230;
                    });
                    text(' ');
                  } else {
                    html('<p class="usedpass">Ready whip</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.oralwhip === 2) {
                  text(' ');
                  if (s.saidass !== true && s.oralwhips <= 19) {
                    text(' ');
                    link('Strike ass!', 'Oralsimulation', () => {
                      s.oralwhip = 3;
                      s.pic = 231;
                    });
                    text(' ');
                  } else {
                    html('<p class="usedpass">Strike ass!</p>');
                  }
                  text(' ');
                }
                text(' ');
              } else {
                html('<p class="usedpass">Ready whip</p>');
              }
              text(' ');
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
        el('div', { class: 'alt4b' }, () => {
          include('alt4');
        });
        el('div', { class: 'alt6b' }, () => {
          include('HomeGo');
        });
      });
    });
  });
  if (s.pleadingfear === 1) {
    s.pleadingfear = true;
  }
  delete s.saidass;
}
