// Migrated from Twine passage "Enhanced" (tags: gray no-transition).
import { action, el, html, image, link, popup, s, text } from '../../api';

export const meta = { name: 'Enhanced', tags: ['gray', 'no-transition'] };

export default function p_Enhanced() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'wrapper' }, () => {
      html('<div class="headsign">Starting templates</div>');
      el('div', { class: 'issidcenter' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'tellbox' }, () => {
            html('<div class="tex10px"><br></div><div class="signvendor">Silver tongue</div>');
            image(s.imgpath + 'Player/en1.png');
            html(' <em>One gaze can pacify an army.</em> ');
            if (s.background !== 101) {
              el('div', { class: 'ulsmall' }, () => {
                link('Select', 'Enhanced', () => {
                  s.background = 101;
                });
              });
            } else {
              html('<p class="ulsmallselect">Select</p>');
            }
            el('div', { class: 'eninfo lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 160;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
          });
          el('div', { class: 'tellbox' }, () => {
            html('<div class="tex10px"><br></div><div class="signvendor">MASTER SCHOLAR</div>');
            image(s.imgpath + 'Player/en2.png');
            html(' <em>Knowledge is power.</em> ');
            if (s.background !== 102) {
              el('div', { class: 'ulsmall' }, () => {
                link('Select', 'Enhanced', () => {
                  s.background = 102;
                });
              });
            } else {
              html('<p class="ulsmallselect">Select</p>');
            }
            el('div', { class: 'eninfo lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 161;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
          });
          el('div', { class: 'tellbox' }, () => {
            html('<div class="tex10px"><br></div><div class="signvendor">ÜBERMENSCHEN</div>');
            image(s.imgpath + 'Player/en3.png');
            html(' <em>Perfection is the only path.</em> ');
            if (s.background !== 103) {
              el('div', { class: 'ulsmall' }, () => {
                link('Select', 'Enhanced', () => {
                  s.background = 103;
                });
              });
            } else {
              html('<p class="ulsmallselect">Select</p>');
            }
            el('div', { class: 'eninfo lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 162;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
          });
        });
        html('<br><br>');
        el('div', { class: 'row' }, () => {
          el('div', { class: 'tellbox' }, () => {
            html('<div class="tex10px"><br></div><div class="signvendor">master of war</div>');
            image(s.imgpath + 'Player/en4.png');
            html(' <em>Combat is communication...</em> ');
            if (s.background !== 104) {
              el('div', { class: 'ulsmall' }, () => {
                link('Select', 'Enhanced', () => {
                  s.background = 104;
                });
              });
            } else {
              html('<p class="ulsmallselect">Select</p>');
            }
            el('div', { class: 'eninfo lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 163;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
          });
          el('div', { class: 'tellbox' }, () => {
            html('<div class="tex10px"><br></div><div class="signvendor">MAGNATE</div>');
            image(s.imgpath + 'Player/en5.png');
            html(' <em>Investment is my middle name!</em> ');
            if (s.background !== 105) {
              el('div', { class: 'ulsmall' }, () => {
                link('Select', 'Enhanced', () => {
                  s.background = 105;
                });
              });
            } else {
              html('<p class="ulsmallselect">Select</p>');
            }
            el('div', { class: 'eninfo lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 164;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
          });
          el('div', { class: 'tellbox' }, () => {
            html('<div class="tex10px"><br></div><div class="signvendor">RISE FROM ASHES</div>');
            image(s.imgpath + 'Player/en6.png');
            html(' <em>I run an Empire of dirt...</em> ');
            if (s.background !== 106) {
              el('div', { class: 'ulsmall' }, () => {
                link('Select', 'Enhanced', () => {
                  s.background = 106;
                });
              });
            } else {
              html('<p class="ulsmallselect">Select</p>');
            }
            el('div', { class: 'eninfo lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/info.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 166;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
          });
        });
      });
      s.comesfromen = true;
      s.event1b = true;
      s.event4 = true;
      s.event7 = true;
      el('div', { class: 'row' }, () => {
        el('div', { class: 'lowertext storybottom' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'buttext' }, () => {
              if (s.background >= 1) {
                el('div', { class: 'ulvendor' }, () => {
                  link('Clear', 'Enhanced', () => {
                    s.background = 0;
                  });
                });
              } else {
                html('<p class="ulvendorown">Clear</p>');
              }
            });
            el('div', { class: 'buttext' }, () => {
              if (s.background >= 1) {
                el('div', { class: 'ulvendor' }, () => {
                  link('Continue', 'Phys1');
                });
              } else {
                html('<p class="ulvendorown">continue</p>');
              }
            });
          });
        });
      });
    });
  });
}
