// Migrated from Twine passage "Deepthroat" (tags: no-transition gray).
import { el, html, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'Deepthroat', tags: ['no-transition', 'gray'] };

export default function p_Deepthroat() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          if (s.cumsave === true) {
            text(' ');
            if (s.fuckcount <= 0) {
              s.fuckcount = 1;
            }
            text(' ');
          }
          s.descroll = random(1, 6);
          s.descroll2 = random(1, 6);
          s.skillroll = random(1, 100);
          if (s.avatarunc === false) {
            text(' ');
            if (s.arousal <= -4 && s.willpower >= 80 && t.cumaddict !== true) {
              s.cancelact = true;
            }
            text(' ');
            if (s.arousal <= -6 && s.willpower >= 40 && t.cumaddict !== true) {
              s.cancelact = true;
            }
            text(' ');
            if (
              s.event5 === false &&
              s.arousal <= -5 &&
              s.willpower <= 39 &&
              s.keepdown !== true &&
              s.firstthroat !== true &&
              t.cumaddict !== true
            ) {
              s.event6 = true;
            }
            text(' ');
          }
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text(' ');
          if (s.oralwhip === 1 || s.oralwhip === 3) {
            text(' ');
            include('OraWhi');
            text(' ');
            t.readywhip = true;
            text(' ');
          }
          text(' ');
          if (
            s.event6 === true &&
            s.event5 === false &&
            s.avatarunc === false &&
            s.willpower >= 1 &&
            t.readywhip !== true
          ) {
            text(' ');
            include('DeepPlead');
            s.event5 = true;
            s.oralstate = 5;
            html('<br><br>');
          }
          text(' ');
          if (
            s.fuckcount >= 1 &&
            s.stampoints >= 1 &&
            s.event6 === false &&
            s.avatarunc === false &&
            t.readywhip !== true
          ) {
            text(' ');
            if (s.deeprounds === 1) {
              text(' You take a firm hold around ');
              show(s.girlnames, '$girlnames');
              html(
                " head and start to force your shaft deeper into her mouth. It's clear that your intention is to push it in as far as possible.<br>" +
                  '<br>',
              );
            }
            text(' ');
            if (s.deeprounds >= 2 && s.action4 === true && s.action5 === false) {
              text(' You press your ');
              if (s.cock >= 2) {
                text('huge');
              }
              text(' cock down ');
              show(s.girlnames, '$girlnames');
              html(' throat again.<br><br>');
            }
            text(' ');
            if (s.deeprounds >= 2 && s.action4 === false && s.action5 === false) {
              text(' You pull your cock out from ');
              show(s.girlnames, '$girlnames');
              html(' throat!<br><br>');
            }
            text(' ');
            include('DeepThroat');
            html('<br><br>');
            s.drool += 1;
          }
          text(' ');
          if (s.fuckcount <= 0) {
            text(' ');
            el('b', {}, () => {
              text('You need to cum right now! ');
              show(s.girlnames, '$girlnames');
              text(' ');
              if (s.body === 1) {
                text('narrow');
              }
              text(' throat is too hot!');
            });
            html('<br><br>');
          }
          text(' ');
          if (s.stampoints <= 0) {
            html(' <b>You are extremely exhausted and cannot continue!</b> ');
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
            if (s.action6 === true) {
              text(' ');
              link('Ouuch!', 'Finishsex', () => {
                s.cancelact = true;
                s.action3 = false;
                s.action4 = false;
                s.action5 = false;
              });
              text(' ');
            }
            text(' ');
            if (s.action6 === false) {
              text(' ');
              if (s.fuckcount >= 1 && s.stampoints >= 1 && s.cancelact === false && s.avatarunc === false) {
                text(' ');
                if (s.action4 === true && s.action6 === false) {
                  text(' ');
                  link('Keep it down!', 'Deepthroat', () => {
                    s.action5 = true;
                    s.action4 = false;
                    s.throatrounds += 1;
                    s.deeprounds += 1;
                    s.keepdown = true;
                    s.oralstate = 4;
                    s.oralwear += 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.action5 === true) {
                  text(' ');
                  link('Keep it down!', 'Deepthroat', () => {
                    s.throatrounds += 1;
                    s.deeprounds += 1;
                    s.keepdown = true;
                    s.oralstate = 4;
                    s.oralwear += 1;
                  });
                  text(' ');
                }
                text(' ');
                if (s.action4 === false && s.action5 === false) {
                  text('  ');
                  link('Deepthroat again', 'Deepthroat', () => {
                    s.action4 = true;
                    s.action7 = false;
                    s.deeprounds += 1;
                    s.event6 = false;
                    s.throatrounds = 0;
                    s.oralstate = 3;
                    s.pic = 23;
                    s.oralwear += 1;
                  });
                }
                text(' ');
                if (s.action4 === true || s.action5 === true) {
                  text('  ');
                  link('Pull out', 'Deepthroat', () => {
                    s.action4 = false;
                    s.action5 = false;
                    s.deeprounds += 1;
                    s.deeptime = 0;
                    s.throatrounds = 0;
                    s.keepdown = false;
                    s.cumsave = true;
                    s.oralstate = 2;
                    s.pic = 233;
                  });
                  text(' ');
                }
                text(' ');
                if (s.action4 === false && s.action5 === false) {
                  text(' ');
                  link('Back to oral', 'Oralsimulation', () => {
                    s.action4 = false;
                    s.action5 = false;
                    s.action6 = false;
                    s.oralstate = 1;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.fuckcount <= 0) {
                text(' ');
                link('CUM!', 'Cumming', () => {
                  s.hadoral = true;
                  s.deepcum = true;
                  s.action1 = false;
                  s.action2 = false;
                  s.action3 = false;
                  s.action5 = false;
                });
                text(' ');
              }
              text(' ');
              if (s.stampoints <= 0) {
                text(' ');
                link('Cancel', 'Finishsex', () => {
                  s.hadoral = true;
                });
                text(' ');
              }
              text(' ');
              if (s.cancelact === true || s.event6 === true) {
                text(' ');
                link('Cancel', 'Finishsex', () => {
                  s.hadoral = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.avatarunc === true) {
              text(' ');
              link('Fuck!', 'Finishsex', () => {
                s.hadoral = true;
                s.wentdowndeep = true;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.cancelact === false && s.avatarunc !== true && s.stampoints >= 2 && s.tempstamina >= 1) {
              text(' ');
              if (s.ownwhipstick >= 1) {
                text(' ');
                if (s.oralwhip === 0) {
                  text(' ');
                  link('Ready whip', 'Deepthroat', () => {
                    s.oralwhip = 1;
                    s.pic = 230;
                  });
                  text(' ');
                }
                text(' ');
                if (s.oralwhip === 2 && s.oralwhips <= 19) {
                  text(' ');
                  link('Strike ass!', 'Deepthroat', () => {
                    s.oralwhip = 3;
                    s.pic = 231;
                  });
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
  delete s.firstthroat;
}
