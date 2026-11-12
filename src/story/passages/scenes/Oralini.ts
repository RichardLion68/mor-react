// Migrated from Twine passage "Oralini" (tags: gray no-transition).
import { el, html, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'Oralini', tags: ['gray', 'no-transition'] };

export default function p_Oralini() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          s.preoraltime = random(4, 14);
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text(' ');
          if (s.quickbj === true) {
            text(' ');
            t.ranq = random(1, 10);
            html(' <strong>You:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ranq === 1) {
                text('Alright, I have enough time for a quick one. Follow me.');
              }
              text(' ');
              if (t.ranq === 2) {
                text("(Smiles) We'll have to do something about that, won't we?");
              }
              text(' ');
              if (t.ranq === 3) {
                text("You're so sweet when your begging me. Alright, follow me.");
              }
              text(' ');
              if (t.ranq === 4) {
                text('Alright. I never say no to a girl who wants something. Follow me.');
              }
              text(' ');
              if (t.ranq === 5) {
                text("You've been good. Time for your reward. Follow me.");
              }
              text(' ');
              if (t.ranq === 6) {
                text("You've earned it. Follow me. I'll make your day into a pleasant one.");
              }
              text(' ');
              if (t.ranq === 7) {
                text('Of course. How could I say no to you, ');
                show(s.girlname, '$girlname');
                text('?');
              }
              text(' ');
              if (t.ranq === 8) {
                text("(Laughs) You're too sweet, ");
                show(s.girlname, '$girlname');
                text('. Alright, follow me.');
              }
              text(' ');
              if (t.ranq === 9) {
                text("Alright, I'll give you a really juicy shot of cum. You've been a good girl.");
              }
              text(' ');
              if (t.ranq === 10) {
                text("You've been such a good girl. (Nods) Alright, follow me. Let's make your day a little better.");
              }
              text(' ');
            });
            html('<br><br>');
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ranq === 1) {
                text('(Shivering voice) Th... Thank you, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (t.ranq === 2) {
                text('(Craving voice) Please, be quick. I need it badly.');
              }
              text(' ');
              if (t.ranq === 3) {
                text('(Relieved smile) Thank you, ');
                show(s.callname, '$callname');
                text('...');
              }
              text(' ');
              if (t.ranq === 4) {
                text("(Craving voice) You're... a good man... Thank you...");
              }
              text(' ');
              if (t.ranq === 5) {
                text('Thank you. My head feels so... strange...');
              }
              text(' ');
              if (t.ranq === 6) {
                text('(Shivers and follows you like a puppy)...');
              }
              text(' ');
              if (t.ranq === 7) {
                text('Thank you, my Lord. I will make you cum in no time, I promise.');
              }
              text(' ');
              if (t.ranq === 8) {
                text('(Relived sigh) Thank you... I crave it so badly.');
              }
              text(' ');
              if (t.ranq === 9) {
                text('(Relived sigh) Lead the way, Sir...');
              }
              text(' ');
              if (t.ranq === 10) {
                text('I am thankful. I will make it quick. I promise.');
              }
              text(' ');
            });
            html('<br><br>');
            delete s.quickbj;
          }
          text(' ');
          if (s.iswashingcock === false && s.putin === false && s.event7 === false && s.action2 === false) {
            text(' ');
            t.pic = 3;
            text(' ');
            include('IniDescs');
            html('<br><br>');
          }
          text(' ');
          if (s.iswashingcock === false && s.event7 === false && s.action2 === false) {
            text(' ');
            include('PutinTexts');
            text(' ');
          }
          text(' ');
          if (s.iswashingcock === true && s.comesfromchange === false && s.action5 === false) {
            text(' ');
            t.pic = 8;
            text(' ');
            include('Washcocksimulator');
            text(' ');
          }
          text(' ');
          if (s.iswashingcock === true || s.action5 === true) {
            text(' ');
            include('WashcockThreat');
            text(' ');
          }
          text(' ');
          if (s.action2 === true && s.action5b === false) {
            text(' ');
            include('GenSexDesc');
            text(' ');
            s.action1 = false;
            text(' ');
          }
          text(' ');
          if (s.tempstamina <= 3 && s.tempstamina >= 1) {
            html('<br><br>');
            show(s.girlname, '$girlname');
            text(' is very exhausted! ');
          }
          text(' ');
          if (s.tempstamina <= 0) {
            html('<br><br>Poor ');
            show(s.girlname, '$girlname');
            text(' is totally exhausted and collapses in front of you! ');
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
            if (s.refuseoral === false && s.tempstamina >= 1) {
              text(' ');
              if (s.putin === false) {
                text(' ');
                if (s.iswashingcock === true && s.action5 === false && s.washcockrounds <= 5) {
                  link('Continue licking!', 'Oralini', () => {
                    s.washcockrounds += 1;
                    s.comesfromchange = false;
                  });
                }
                text(' ');
                link('Put it in your mouth', 'Oralini', () => {
                  s.putin = true;
                  s.iswashingcock = false;
                  s.comesfromchange = false;
                });
                text(' ');
                if (s.washcancel === false) {
                  text(' ');
                  if (s.iswashingcock === false && s.action5 === false) {
                    text(' ');
                    link('Lick my balls!', 'Oralini', () => {
                      s.iswashingcock = true;
                      s.washcockrounds += 1;
                      s.comesfromchange = false;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.putin === true && s.action5 === false) {
                link('Start blowjob', 'Oralsimulation', () => {
                  s.comesfromchange = false;
                  s.event7 = false;
                  s.oralrounds = 1;
                });
              }
              text('  ');
            }
            text(' ');
            if (s.action4 === true && s.action5 === true && s.action5b === false && s.washcockrounds <= 0) {
              link('Put it in your mouth', 'Oralini', () => {
                s.comesfromchange = false;
                s.iswashingcock = false;
                s.action2 = false;
                s.putin = true;
                s.action5 = false;
                s.refuseoral = false;
              });
            }
            text('  ');
            if (s.action4 === true && s.action5 === true && s.action5b === false && s.washcockrounds >= 1) {
              link('put it in your mouth', 'Oralini', () => {
                s.comesfromchange = false;
                s.iswashingcock = false;
                s.action5b = true;
              });
            }
            text('  ');
            if (s.action4 === true && s.action5 === true && s.action5b === true) {
              link('Start blowjob', 'Oralsimulation', () => {
                s.comesfromchange = false;
                s.event7 = false;
                s.action1 = false;
                s.action2 = false;
                s.action3 = false;
                s.action4 = false;
                s.action5 = false;
                s.oralrounds = 1;
              });
            }
            text('  ');
            if (s.refuseoral === true && s.action1 === true) {
              text(' ');
              link('Threaten', 'Oralini', () => {
                s.action2 = true;
              });
              text(' ');
            }
            text(' ');
            if (s.action2 === true && s.action5 === false) {
              text(' ');
              link('Continue', 'Oralini', () => {
                s.action5 = true;
              });
              text(' ');
            }
            text(' ');
            if (s.refuseoral === true && s.action4 === false && s.action2 === false) {
              text(' ');
              if (s.wsex !== 1) {
                text(' ');
                link('back', 'Interact');
                text(' ');
              } else {
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.tempstamina <= 0) {
              text(' ');
              if (s.wsex !== 1) {
                text(' ');
                link('back', 'Interact');
                text(' ');
              } else {
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action5 === true) {
              text(' ');
              if (s.washcancel === false) {
                text(' ');
                if (s.iswashingcock === false && s.action5b === false && t.nolick !== true) {
                  text(' ');
                  link('Lick my balls clean!', 'Oralini', () => {
                    s.iswashingcock = true;
                    s.washcockrounds += 1;
                    s.comesfromchange = false;
                  });
                }
                text(' ');
              }
              text(' ');
              if (s.iswashingcock === true && s.washcockrounds <= 4) {
                link('Continue licking!', 'Oralini', () => {
                  s.washcockrounds += 1;
                  s.comesfromchange = false;
                });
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
}
