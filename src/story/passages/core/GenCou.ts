// Migrated from Twine passage "GenCou" (tags: nobr gray no-transition).
import { action, el, goto, html, image, include, link, print, s, show, t, text } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'GenCou', tags: ['nobr', 'gray', 'no-transition'] };

export default function p_GenCou() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          t.nogo = true;
          if (s.couadvance === 1) {
            text(' ');
            addhours(6);
            text(' ');
            s.daycount += 60;
            text(' ');
            s.stampoints -= 15;
            text(' ');
            if (s.stampoints <= 4) {
              s.stampoints = 5;
            }
            text(' ');
            if (s.coursenr === 1) {
              s.masterhunger += 15;
            }
            text('  ');
          }
          if (s.coursenr === 1) {
            text(' ');
            t.coursename = "HEMME'S OLD WORLD STUDIES";
            text(' ');
            t.coursenameshort = "HEMME'S STUDIES";
            text(' ');
            if (s.aca_hem2 === undefined) {
              s.aca_hem2 = 0;
            }
            text('  ');
            t.techgainmax = 6;
            text(' ');
            t.acagainmax = 5;
            text(' ');
            t.intgainmax = 2;
            text(' ');
            if (s.masterint >= 75) {
              text(' ');
              t.techgain = 6;
              text(' ');
              t.acagain = 5;
              text(' ');
              t.intgain = 2;
              text(' ');
            } else {
              text(' ');
              t.techgain = 4;
              text(' ');
              t.acagain = 3;
              text(' ');
              t.intgain = 2;
              text(' ');
            }
            text('  ');
            t.maxint = 75;
            text(' ');
            t.coumax = 4;
            text('  ');
            t.couprice = 600;
            text('  ');
            t.lecturenr = s.aca_hem2;
            text('  ');
            if (s.couini === true) {
              text(' ');
              s.aca_hem2 = 1;
              text(' ');
              delete s.couini;
              text(' ');
              s.couadvance = 0;
              text(' ');
            }
            text(' ');
          }
          el('div', { class: 'headsign' }, () => {
            if (t.coursenameshort !== undefined) {
              show(t.coursenameshort, '_coursenameshort');
            } else {
              show(t.coursename, '_coursename');
            }
          });
          include('CouTexts');
          text('  ');
          if (t.counr === 0) {
            html('<br><br>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorright' }, () => {
                html('<center><strong>YOUR GAINS</strong></center>');
                el('div', { class: 'padd70left' }, () => {
                  el('ul', {}, () => {
                    if (t.intgain >= 1) {
                      el('li', {}, () => {
                        text('+');
                        show(t.intgain, '_intgain');
                        text(' INTELLIGENCE');
                      });
                    }
                    text(' ');
                    if (t.acagain >= 1) {
                      el('li', {}, () => {
                        text('+');
                        show(t.acagain, '_acagain');
                        text(' Academics');
                      });
                    }
                    text(' ');
                    if (t.techgain >= 1) {
                      el('li', {}, () => {
                        text('+');
                        show(t.techgain, '_techgain');
                        text(' Science');
                      });
                    }
                  });
                  html('<br>');
                });
              });
              el('div', { class: 'vendorright' }, () => {
                el('center', {}, () => {
                  el('strong', {}, () => {
                    text('MAXIMUM GAINS (INT ');
                    show(t.maxint, '_maxint');
                    text('+)');
                  });
                });
                el('div', { class: 'padd70left' }, () => {
                  el('ul', {}, () => {
                    if (t.intgainmax >= 1) {
                      el('li', {}, () => {
                        text('+');
                        show(t.intgainmax, '_intgainmax');
                        text(' INTELLIGENCE');
                      });
                    }
                    text(' ');
                    if (t.acagainmax >= 1) {
                      el('li', {}, () => {
                        text('+');
                        show(t.acagainmax, '_acagainmax');
                        text(' Academics');
                      });
                    }
                    text(' ');
                    if (t.techgainmax >= 1) {
                      el('li', {}, () => {
                        text('+');
                        show(t.techgainmax, '_techgainmax');
                        text(' Science');
                      });
                    }
                  });
                  html('<br>');
                });
              });
            });
            el('div', { class: 'storybottom' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft padd5right' }, () => {
                  el('div', { class: 'ulvendor' }, () => {
                    if (s.wopos === 1) {
                      text(' ');
                      link('Back', 'Home');
                      text(' ');
                    } else if (s.wopos === 35) {
                      text(' ');
                      link('Back', 'Academy', () => {
                        s.action4 = false;
                      });
                      text(' ');
                    }
                  });
                });
                el('div', { class: 'vendorleft padd10right' }, () => {
                  el('div', { class: 'ulvendor' }, () => {
                    if (s.cash >= t.couprice) {
                      text(' ');
                      action(
                        () => {
                          text('begin ($');
                          print(t.couprice);
                          text(')');
                        },
                        () => {
                          text('     ');
                          s.cash -= t.couprice;
                          text('     ');
                          goto('GenCou');
                          text('     ');
                          s.couini = true;
                          text(' ');
                        },
                      );
                      text(' ');
                    } else {
                      html('<p class="ulvendorown">Begin (no cash!)</p>');
                    }
                  });
                });
              });
            });
          }
          text('  ');
          if (t.completegain === true) {
            html('<br><br>');
            el('strong', {}, () => {
              text('Your gains from ');
              show(t.coursename, '_coursename');
              text(':');
            });
            el('ul', {}, () => {
              if (t.intgain >= 1) {
                el('li', {}, () => {
                  text('+');
                  show(t.intgain, '_intgain');
                  text(' INTELLIGENCE');
                });
                s.masterint += t.intgain;
              }
              text(' ');
              if (t.acagain >= 1) {
                el('li', {}, () => {
                  text('+');
                  show(t.acagain, '_acagain');
                  text(' Academics');
                });
                s.aca += t.acagain;
              }
              text(' ');
              if (t.techgain >= 1) {
                el('li', {}, () => {
                  text('+');
                  show(t.techgain, '_techgain');
                  text(' Science');
                });
                s.tech += t.techgain;
              }
            });
            s.complete = true;
          }
          text(' ');
          if (s.couadvance === 2) {
            if (t.lecturenr === 1) {
              t.lecname = 'ONE';
            }
            if (t.lecturenr === 2) {
              t.lecname = 'TWO';
            }
            if (t.lecturenr === 3) {
              t.lecname = 'THREE';
            }
            if (t.lecturenr === 4) {
              t.lecname = 'FOUR';
            }
            if (t.lecturenr === 5) {
              t.lecname = 'FIVE';
            }
            if (t.lecturenr === 6) {
              t.lecname = 'SIX';
            }
            if (t.lecturenr === 7) {
              t.lecname = 'SEVEN';
            }
            el('div', { class: 'storybottom' }, () => {
              el('center', {}, () => {
                if (t.completegain === true) {
                  html(
                    '<div class="green"><strong>COURSE COMPLETED!</strong></div><br><strong>Congratulations!</strong><br>',
                  );
                } else {
                  el('div', { class: 'green' }, () => {
                    el('strong', {}, () => {
                      text('LECTURE ');
                      show(t.lecname, '_lecname');
                      text(' COMPLETED!');
                    });
                  });
                  html('<br> Course progress: <br>');
                }
                el('progress', { value: String(t.lecturenr), max: String(t.coumax) });
                s.missiontake = true;
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.coursenr === 1) {
            text(' ');
            if (s.aca_hem2 === 0) {
              text(' ');
              image(s.imgpath + 'Interiors/teach_hemme.jpg');
              text(' ');
            } else {
              text(' ');
              if (s.faction.ikaanos.corruption >= 90) {
                text(' ');
                image(s.imgpath + 'qpics/4y8.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'qpics/4y7.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.couadvance === 1) {
              text(' ');
              link('Continue', 'GenCou', () => {
                s.cougo = true;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text('  ');
            if (s.wopos === 1) {
              text(' ');
              if (s.couadvance >= 2) {
                text(' ');
                link('Back', 'Home', () => {
                  s.couadvance = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text('  ');
            if (s.wopos === 35) {
              text(' ');
              if (s.couadvance >= 2) {
                text(' ');
                link('Back', 'Academy', () => {
                  s.couadvance = 0;
                });
                text(' ');
              }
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
