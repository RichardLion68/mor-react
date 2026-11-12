// Migrated from Twine passage "Lost" (tags: gray).
import { UI, action, el, html, image, include, link, s, show, t, text, timed } from '../../api';

export const meta = { name: 'Lost', tags: ['gray'] };

export default function p_Lost() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      el('div', { class: 'intropics' }, () => {
        if (s.indeath === true) {
          text(' ');
          image(s.imgpath + 'death.png');
          text(' ');
        } else {
          text(' ');
          image(s.imgpath + 'intro1.png');
          text(' ');
        }
      });
      s.noshow = true;
      el('div', { class: 'bottomtext center' }, () => {
        s.gotofac = false;
        s.gotoother = false;
        if (s.stam0 === true) {
          s.stampoints = 0;
          delete s.stam0;
        }
        if (s.health0 === true) {
          s.masterhealth = 0;
          delete s.health0;
        }
        if (s.stampoints <= 0) {
          t.states = 1;
        }
        if (s.masterhealth <= 0) {
          t.states = 2;
        }
        if (s.evicted === true) {
          t.states = 3;
        }
        if (s.indeath === true) {
          t.states = 4;
        }
        if (s.ariadeath === true) {
          t.states = 5;
        }
        if (s.willdeath === true) {
          t.states = 6;
          delete s.indeath;
        }
        if (s.dengi === true) {
          t.states = 7;
          delete s.dengi;
        }
        el('b', {}, () => {
          el('div', { class: 'fade-in2s' }, () => {
            if (t.states <= 2) {
              html('<div class="headsign">NOTE!</div>');
            }
            text(' ');
            if (t.states === 3 || t.states === 4 || t.states === 5 || t.states === 6 || t.states === 7) {
              html('<div class="headsign">GAME OVER!</div>');
            }
            text(' ');
            if (t.states === 1) {
              html(
                '<div class="tex14px red"> STAMINA POINTS DEPLETED! </div><br>' +
                  ' You are mentally and physically exhausted. <br>',
              );
              if (s.wopos !== 1 && s.wopos <= 99) {
                text("There's no other option than returning home for a long night's rest.");
              }
              if (s.wopos === 1) {
                text("There's no other option than hitting the bed for a good night's rest.");
              }
              html("<br><em>All other actions are disabled until you've slept!</em> ");
            }
            text(' ');
            if (t.states === 2) {
              html(
                '<div class="tex14px red"> HEALTH DANGEROUSLY LOW! </div><br>' +
                  ' You are seriously injured and in need of immediate medical attention!<br>',
              );
              if (s.wopos !== 1 && s.wopos <= 99) {
                text("There's no other option left than to return home and recuperate.");
              }
              html(
                "<br><br><em>All other actions are disabled until you've regained enough HEALTH to<br>" +
                  ' stand on your feet again!</em> ',
              );
            }
            text(' ');
            if (t.states === 3) {
              html(
                '<div class="tex14px red"> EVICTED! </div><br>' +
                  " You're thrown out of your house after failing to pay property tax. <br>" +
                  ' With just a few belongings in your backpack, you walk<br>' +
                  " away to join the destitute masses of Ikaanos' slaves and misfits. ",
              );
            }
            text(' ');
            if (t.states === 4) {
              html(
                '<div class="tex14px red"> ATTRIBUTE DEPLETION! </div><br>' +
                  ' You have succumbed to injuries or old age!  <br><br>',
              );
              if (s.credit < 500) {
                html(
                  ' Unfortunately, your legacy enters the shrouded shadows <br>' +
                    'of oblivion after just a few days. You leave no mark in <br>the history books of Ikaanos. ',
                );
              } else if (s.credit < 1000) {
                html(
                  ' Your legacy will live on for a couple of years but there are no <br>' +
                    "significant accomplishments that'll solidify your place in history. ",
                );
              } else if (s.credit < 15000) {
                text(' The legacy of ');
                show(s.pcFirstName, '$pcFirstName');
                text(' ');
                show(s.pcLastName, '$pcLastName');
                html(
                  " will live on for many years <br>as you've scored quite a few accomplishments during your days <br>" +
                    'as an adventurer. ',
                );
              } else if (s.credit < 50000) {
                html(
                  ' The history books will remember you for centuries <br>thanks to your many solid accomplishments. ',
                );
              } else {
                html(
                  ' Fortunately, your legacy will continue to live on in eternity <br>' +
                    "as you've solidified your place among the legendary heroes of Ikaanos. ",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.states === 5) {
              html(
                '<div class="tex14px red"> HEROIC DEATH! </div><br>' +
                  ' You fail in your endeavor to take The Mastersphere! ',
              );
            }
            text(' ');
            if (t.states === 6) {
              html('<div class="tex14px red"> INSANITY! </div><br> Your mind has collapsed ');
              if (s.ownkessian >= 100) {
                html(
                  'after traveling too deep into the dark forces of Raana. <br>' +
                    "During the last second before entering a permanent state of oblivion, you're able to feel how <em>" +
                    'something else</em> is taking over your body. ',
                );
                s.break = true;
                s.music = 22;
              } else {
                text('after experiencing a massive mental trauma.');
              }
              text(' ');
            }
            text(' ');
            if (t.states === 7) {
              html(
                '<div class="tex14px red"> THE ASHES OF A DEAD EMPIRE! </div><br>' +
                  ' The Dengi king Azuk and his army of degenerates have successfully <br>' +
                  "invaded Ikaanos. Those who're not fortunate enough to be eaten alive by the creatures <br>" +
                  "are enslaved and taken back to their putrid swamp valleys, where they'll live<br>" +
                  ' out their miserable lives as either breeding cattle or food reserves. ',
              );
            }
            html('<br><br>');
            timed('2s', () => {
              text(' ');
              if (t.states <= 2) {
                el('div', { class: 'ulvendor downbutton' }, () => {
                  link('Continue', 'Home', () => {
                    s.warning = true;
                    s.comesfromout = true;
                    s.break = true;
                    s.music = 1;
                  });
                });
              }
              text(' ');
              if (t.states === 3 || t.states === 4 || t.states === 5 || t.states === 6 || t.states === 7) {
                el('div', { class: 'ulvendor downbutton' }, () => {
                  action('Restart', () => {
                    UI.restart();
                  });
                });
              }
              text(' ');
            });
          });
          include('NewSounds');
          text(' ');
        });
      });
    });
  });
}
