// Migrated from Twine passage "HackEngine" (tags: gray no-transition menu).
import { action, el, goto, html, imageLink, include, random, s, show, t, text, values } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'HackEngine', tags: ['gray', 'no-transition', 'menu'] };

export default function p_HackEngine() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          t.nogo = true;
          s.skillroll = random(1, 100);
          s.chance = s.tech;
          s.chance -= s.skillroll;
          if (s.termlevel === 1) {
            s.chance += 10;
          }
          if (s.termlevel === 2) {
            s.chance -= 10;
          }
          if (s.termlevel === 3) {
            s.chance -= 35;
          }
          if (s.termlevel === 4) {
            s.chance -= 60;
          }
          if (s.termlevel === 5) {
            s.chance -= 80;
          }
          if (s.termlevel === 6) {
            s.chance -= 110;
          }
          if (s.termlevel === 7) {
            s.chance -= 130;
          }
          if (s.termlevel === 8) {
            s.chance -= 150;
          }
          if (s.mctraittech >= 75) {
            s.chance += 20;
          }
          if (s.owngridkey >= 1) {
            s.chance += 4;
          }
          if (s.owngridkey >= 2) {
            s.chance += 4;
          }
          if (s.owngridkey >= 3) {
            s.chance += 4;
          }
          if (s.owngridkey >= 4) {
            s.chance += 4;
          }
          if (s.owngridkey >= 5) {
            s.chance += 4;
          }
          if (s.complevel >= 2) {
            s.chance += 15;
          }
          if (s.complevel >= 3) {
            s.chance += 15;
          }
          if (s.mcsynth >= 50) {
            text(' ');
            s.chance += 20;
            text(' ');
          }
          for (t.tech of values(s.npc)) {
            text(' ');
            if (t.tech.state >= 1 && t.tech.health >= 5 && t.tech.dayblock === 999) {
              text('  ');
              if (t.tech.traittech >= 51) {
                text(' ');
                s.chance += 15;
                text(' ');
              }
              text('  ');
              if (t.tech.girlid === 56) {
                text(' ');
                s.chance += 30;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          html('<div class="headsign">PHANTOM INTERFACE</div>');
          el('div', { class: 'terminaltest computer' }, () => {
            el('center', {}, () => {
              if (s.hacking === 2) {
                text(' ');
                t.tech = true;
                text(' ');
                addmins(6);
                text(' ');
                s.daycount += 1;
                text(' ');
                if (s.skillroll >= 50 && s.stampoints >= 3) {
                  s.stampoints -= 1;
                }
                text(' ');
                if (s.chance >= 1) {
                  text(' ');
                  include('Success');
                  html('<br><br> Overload attack successfully completed.<br> Code snippet revealed. ');
                  if (s.press1 === 1) {
                    s.press1 = 2;
                  }
                  text(' ');
                  if (s.press2 === 1) {
                    s.press2 = 2;
                  }
                  text(' ');
                  if (s.press3 === 1) {
                    s.press3 = 2;
                  }
                  text(' ');
                  if (s.press4 === 1) {
                    s.press4 = 2;
                  }
                  text(' ');
                  s.goodhack = true;
                  text(' ');
                }
                text(' ');
                if (s.chance <= 0) {
                  text(' ');
                  include('Fail');
                  html('<br><br> Overload attack unsuccessful. ');
                  if (s.press1 === 1) {
                    s.press1 = 0;
                  }
                  text(' ');
                  if (s.press2 === 1) {
                    s.press2 = 0;
                  }
                  text(' ');
                  if (s.press3 === 1) {
                    s.press3 = 0;
                  }
                  text(' ');
                  if (s.press4 === 1) {
                    s.press4 = 0;
                  }
                  text('  ');
                }
                text(' ');
              }
              text(' ');
              if (s.hacking === 0) {
                html(
                  ' STARTING INTERFACE<br> PLEASE HOLD<br><br> PRESS INTEGRER HOLDER TO INITIATE OVERLOAD ATTACK<br>' +
                    '<br><br><br><strong>TERMINAL SECURITY LEVEL:</strong> ',
                );
                if (s.termlevel === 1) {
                  el('div', { class: 'green' }, () => {
                    show(s.termlevel, '$termlevel');
                  });
                }
                if (s.termlevel === 2) {
                  text('2');
                }
                if (s.termlevel === 3) {
                  html('<div class="red">3</div>');
                }
                if (s.termlevel >= 4) {
                  el('div', { class: 'red' }, () => {
                    show(s.termlevel, '$termlevel');
                  });
                }
                html('<br><strong>USER COMPUTER LEVEL:</strong> ');
                show(s.complevel, '$complevel');
                text('  ');
                s.press1 = 0;
                text(' ');
                s.press2 = 0;
                text(' ');
                s.press3 = 0;
                text(' ');
                s.press4 = 0;
                text(' ');
                s.opencomp = true;
                text(' ');
                s.hacking = 1;
                text(' ');
              }
            });
          });
        });
        el('div', { class: 'pic' }, () => {
          html('<br><br><br><br><br><br><br>');
          if (s.stampoints >= 4) {
            el('div', { id: 'greatstringholder' }, () => {
              el('div', { class: 'stringholder lighthover' }, () => {
                if (s.press1 === 0) {
                  el('div', { class: 'padd20top' }, () => {
                    imageLink(s.imgpath + 'Butt/error.png', 'HackEngine', () => {
                      s.press1 = 1;
                      s.hacking = 2;
                    });
                  });
                }
                text(' ');
                if (s.press1 === 2) {
                  text(' ');
                  show(s.string1b, '$string1b');
                  text(' ');
                }
              });
              el('div', { class: 'stringholder lighthover' }, () => {
                if (s.press2 === 0) {
                  el('div', { class: 'padd20top' }, () => {
                    imageLink(s.imgpath + 'Butt/error.png', 'HackEngine', () => {
                      s.press2 = 1;
                      s.hacking = 2;
                    });
                  });
                }
                text(' ');
                if (s.press2 === 2) {
                  text(' ');
                  show(s.string2b, '$string2b');
                  text(' ');
                }
              });
              el('div', { class: 'stringholder lighthover' }, () => {
                if (s.press3 === 0) {
                  el('div', { class: 'padd20top' }, () => {
                    imageLink(s.imgpath + 'Butt/error.png', 'HackEngine', () => {
                      s.press3 = 1;
                      s.hacking = 2;
                    });
                  });
                }
                text(' ');
                if (s.press3 === 2) {
                  text(' ');
                  show(s.string3b, '$string3b');
                  text(' ');
                }
              });
              el('div', { class: 'stringholder lighthover' }, () => {
                if (s.press4 === 0) {
                  el('div', { class: 'padd20top' }, () => {
                    imageLink(s.imgpath + 'Butt/error.png', 'HackEngine', () => {
                      s.press4 = 1;
                      s.hacking = 2;
                    });
                  });
                }
                text(' ');
                if (s.press4 === 2) {
                  text(' ');
                  show(s.string4b, '$string4b');
                  text(' ');
                }
              });
            });
          } else {
            html(
              "<center> <strong><em>You're too wasted to focus on hacking this device!<br>" +
                "Try again after you've slept!</em></strong> </center>",
            );
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.returnpas === undefined) {
              text(' ');
              action(
                'Return',
                () => {
                  delete s.noclick;
                  delete s.press1;
                  delete s.press2;
                  delete s.press3;
                  delete s.press4;
                  delete s.hacking;
                  delete s.termlevel;
                  delete s.string1b;
                  delete s.string2b;
                  delete s.string3b;
                  delete s.string4b;
                },
                s.return,
              );
              text(' ');
            }
            text(' ');
            if (s.returnpas === 1) {
              text(' ');
              action('Return', () => {
                goto('MScaving');
                delete s.noclick;
                delete s.press1;
                delete s.press2;
                delete s.press3;
                delete s.press4;
                delete s.hacking;
                delete s.termlevel;
                delete s.string1b;
                delete s.string2b;
                delete s.string3b;
                delete s.string4b;
              });
              text(' ');
            }
            text(' ');
            if (s.returnpas === 2) {
              text(' ');
              action('Return', () => {
                goto('ScavOut');
                delete s.noclick;
                delete s.press1;
                delete s.press2;
                delete s.press3;
                delete s.press4;
                delete s.hacking;
                delete s.termlevel;
                delete s.string1b;
                delete s.string2b;
                delete s.string3b;
                delete s.string4b;
                delete s.returnpas;
              });
              text(' ');
            }
            text(' ');
            if (s.returnpas === 3) {
              text(' ');
              action('Return', () => {
                goto('MScaving');
                delete s.noclick;
                delete s.press1;
                delete s.press2;
                delete s.press3;
                delete s.press4;
                delete s.hacking;
                delete s.termlevel;
                delete s.string1b;
                delete s.string2b;
                delete s.string3b;
                delete s.string4b;
                delete s.returnpas;
              });
              text(' ');
            }
            text(' ');
            if (s.returnpas === 4) {
              text(' ');
              action('Return', () => {
                goto('MScaving');
                delete s.noclick;
                delete s.press1;
                delete s.press2;
                delete s.press3;
                delete s.press4;
                delete s.hacking;
                delete s.termlevel;
                delete s.string1b;
                delete s.string2b;
                delete s.string3b;
                delete s.string4b;
                delete s.returnpas;
              });
              text(' ');
            }
            text(' ');
            if (s.returnpas === 5) {
              text(' ');
              action('Return', () => {
                goto('MScaving');
                delete s.noclick;
                delete s.press1;
                delete s.press2;
                delete s.press3;
                delete s.press4;
                delete s.hacking;
                delete s.termlevel;
                delete s.string1b;
                delete s.string2b;
                delete s.string3b;
                delete s.string4b;
                delete s.returnpas;
              });
              text(' ');
            }
            text(' ');
            if (s.returnpas === 6) {
              text(' ');
              action('Return', () => {
                goto('M2Scaving');
                delete s.noclick;
                delete s.press1;
                delete s.press2;
                delete s.press3;
                delete s.press4;
                delete s.hacking;
                delete s.termlevel;
                delete s.string1b;
                delete s.string2b;
                delete s.string3b;
                delete s.string4b;
                delete s.returnpas;
              });
              text(' ');
            }
            text(' ');
            if (s.returnpas === 7) {
              text(' ');
              action('Return', () => {
                goto('M3Scaving');
                delete s.noclick;
                delete s.press1;
                delete s.press2;
                delete s.press3;
                delete s.press4;
                delete s.hacking;
                delete s.termlevel;
                delete s.string1b;
                delete s.string2b;
                delete s.string3b;
                delete s.string4b;
                delete s.returnpas;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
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
