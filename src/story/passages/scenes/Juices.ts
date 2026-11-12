// Migrated from Twine passage "Juices" (tags: gray no-transition).
import { el, html, image, include, link, s, t, text } from '../../api';

export const meta = { name: 'Juices', tags: ['gray', 'no-transition'] };

export default function p_Juices() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 61;
          s.inside = true;
          html('<div class="headsign">DIVINE JUICES</div>');
          if (s.action === 0) {
            html(
              ' You step right into a tar-smelling great hall that contains a myriad of oddities, freebooters, out-of-luck workers, and other seedy people. <br>' +
                '<br>',
            );
            if (s.daycount <= 180 && s.daycount >= 70) {
              text(" It's still daytime, so the hall is only half full with guests right now. ");
            }
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action1 === true) {
            text(' ');
            if (s.startnight !== true) {
              t.remcash = s.cash;
              if (s.action1b === true) {
                t.remcash -= 4;
              }
              if (s.action2b === true) {
                t.remcash -= 50;
              }
              if (s.action3b === true) {
                t.remcash -= 5;
              }
              if (s.action5b === true) {
                t.remcash -= 50;
              }
              el('center', {}, () => {
                text(
                  "A session at Divine Juices can take anywhere from one to eight hours, depending on what activities you've planned for ",
                );
                if (s.daycount >= 180 || s.daycount <= 50) {
                  text('tonight');
                } else {
                  text('today');
                }
                text('.');
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  if (t.remcash >= 4) {
                    text(' ');
                    if (s.action1b !== true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Drink (4$)', 'Juices', () => {
                          s.action1b = true;
                        });
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.action1b === true) {
                    html('<p class="ulvendoriown">Drink (4$)</p>');
                  }
                  text(' ');
                  if (t.remcash <= 3) {
                    html('<p class="ulvendorown">Drink (4$)</p>');
                  }
                  html('<br>');
                  if (t.remcash >= 50) {
                    text(' ');
                    if (s.action2b !== true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Buy drinks (50$)', 'Juices', () => {
                          s.action2b = true;
                        });
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.action2b === true) {
                    html('<p class="ulvendoriown">Buy drinks (50$)</p>');
                  }
                  text(' ');
                  if (t.remcash <= 49 && s.action2b !== true) {
                    html('<p class="ulvendorown">Buy drinks (50$)</p>');
                  }
                  html('<br>');
                  if (t.remcash >= 5) {
                    text(' ');
                    if (s.action3b !== true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Eat food (5$)', 'Juices', () => {
                          s.action3b = true;
                        });
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.action3b === true) {
                    html('<p class="ulvendoriown">Eat food (5$)</p>');
                  }
                  text(' ');
                  if (t.remcash <= 4) {
                    html('<p class="ulvendorown">Eat food (5$)</p>');
                  }
                });
                el('div', { class: 'vendorleft' }, () => {
                  if (s.action4b !== true) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Socialize', 'Juices', () => {
                        s.action4b = true;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">Socialize</p>');
                  }
                  html('<br>');
                  if (t.remcash >= 50) {
                    text(' ');
                    if (s.action5b !== true) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Gamble (50$)', 'Juices', () => {
                          s.action5b = true;
                        });
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.action5b === true) {
                    html('<p class="ulvendoriown">Gamble (50$)</p>');
                  }
                  text(' ');
                  if (t.remcash <= 49 && s.action5b !== true) {
                    html('<p class="ulvendorown">Gamble (50$)</p>');
                  }
                  html('<br><p class="ulvendorown">Bet on fight (40$)</p><br><br>');
                });
              });
              el('div', { class: 'storybottom padd10left' }, () => {
                el('div', { class: 'ulsmall' }, () => {
                  link('Reset', 'Juices', () => {
                    s.action1b = false;
                    s.action2b = false;
                    s.action3b = false;
                    s.action4b = false;
                    s.action5b = false;
                  });
                });
                if (s.action1b === true || s.action2b === true || s.action3b === true) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Start', 'Juices', () => {
                      s.startnight = true;
                    });
                  });
                } else {
                  html('<p class="ulsmallused">Start</p>');
                }
              });
            } else {
              text(' ');
              t.nostuff = true;
              text(' ');
              include('JuiceText');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action2 === true || s.action3 === true) {
            text(' ');
            include('JuiceText');
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 1 && s.action2 !== true) {
            text(' ');
            if (s.daycount >= 60 && s.daycount <= 190) {
              text(' ');
              if (s.state === 0) {
                html('<img src="Pics/Interiors/juices.jpg">');
              }
              text(' ');
              if (s.state === 1) {
                html('<img src="Pics/Interiors/juices.jpg">');
              }
              text(' ');
            } else {
              text(' ');
              if (s.state === 0) {
                html('<img src="Pics/Interiors/juices_night.jpg">');
              }
              text(' ');
              if (s.state === 1) {
                html('<img src="Pics/Interiors/juices_night.jpg">');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action2 === true) {
            text(' ');
            if (s.event5 !== true) {
              text(' ');
              image(s.imgpath + 'Interiors/juices_prost.jpg');
              text(' ');
            }
            text(' ');
            if (s.event1 === true) {
              el('div', { class: 'vendorplace' }, () => {
                if (s.state === 0) {
                  html('<img src="Pics/qpics/char/hope.png">');
                }
                text(' ');
                if (s.state === 1) {
                  html('<img src="Pics/qpics/char/hope.png">');
                }
              });
            }
            text(' ');
            if (s.event5 === true) {
              text(' ');
              if (s.event <= 1 || s.event === 4 || s.event === 44) {
                text(' ');
                image(s.imgpath + 'Interiors/elin1.jpg');
                text(' ');
              }
              text(' ');
              if (s.event === 2) {
                text('  ');
                image(s.imgpath + 'Interiors/elin2.jpg');
                text(' ');
              }
              text(' ');
              if (s.event === 3) {
                text('  ');
                if (t.showcum !== true) {
                  text(' ');
                  image(s.imgpath + 'Interiors/elin3.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'Interiors/elin3b.jpg');
                  text(' ');
                }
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
            if (s.action2 !== true) {
              text(' ');
              if (s.action1 !== true && t.nogo !== true && s.startnight !== true) {
                link('Start session', 'Juices', () => {
                  s.action1 = true;
                  s.action3 = false;
                });
              } else {
                html('<p class="usedpass">Start session</p>');
              }
              text(' ');
              if (s.action3 !== true && t.nogo !== true) {
                link('Rumors and jobs', 'Juices', () => {
                  s.action3 = true;
                  s.action1 = false;
                  s.action1b = false;
                  s.action2b = false;
                  s.action3b = false;
                  s.action4b = false;
                  s.action5b = false;
                  s.action6b = false;
                });
              } else {
                html('<p class="usedpass">Rumors and jobs</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.action2 === true) {
              text(' ');
              if (s.event === 3 && s.event5 === true && s.hascummed !== true) {
                t.cumcom = true;
              }
              text(' ');
              if (t.cumcom === true) {
                text(' ');
                link('Cum!', 'Juices', () => {
                  s.hascummed = true;
                  s.elincum = true;
                });
                text(' ');
              }
              text(' ');
              if (
                s.event1 === true ||
                s.event2 === true ||
                s.event3 === true ||
                (s.event5 === true && t.cumcom !== true)
              ) {
                text(' ');
                if (s.talkingquest !== true) {
                  text(' ');
                  if (s.event7 !== true) {
                    link('Massage', 'Juices', () => {
                      s.event = 1;
                      s.event7 = true;
                    });
                  } else {
                    html('<p class="usedpass">Massage</p>');
                  }
                  text(' ');
                  if (s.hascummed !== true) {
                    text(' ');
                    if (s.event5 === true) {
                      text(' ');
                      link('Dominate me!', 'Juices', () => {
                        s.event = 2;
                      });
                      text(' ');
                    } else {
                      text(' ');
                      link('Sex', 'Juices', () => {
                        s.event = 2;
                      });
                      text(' ');
                    }
                    text(' ');
                    link('Blowjob', 'Juices', () => {
                      s.event = 3;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.event1 === false || s.disp_kym !== 10) {
                    text(' ');
                    if (s.event8 !== true) {
                      link('Socialize', 'Juices', () => {
                        s.event = 4;
                        s.event8 = true;
                      });
                    } else {
                      html('<p class="usedpass">Socialize</p>');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event1 === true) {
                    text(' ');
                    if (s.disp_kym === 10) {
                      link("I'm a friend of Mr. Derwin", 'Juices', () => {
                        s.talkingquest = true;
                        s.actions2 = 1;
                        s.event = 0;
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.event5 === true && s.quest_ring === 1) {
                    text(' ');
                    link('Search for ring', 'MScaving', () => {
                      s.mscaving = 5;
                      s.adpos = 0;
                      s.adpos2 = 0;
                    });
                    text(' ');
                    link('Ask about ring', 'MScaving', () => {
                      s.mscaving = 4;
                      s.adpos = 0;
                      s.adpos2 = 0;
                    });
                    text(' ');
                  }
                  text('  ');
                }
                text(' ');
                if (s.talkingquest === true) {
                  text(' ');
                  if (s.actions2 === 1) {
                    text(' ');
                    link('Ask discretely', 'Juices', () => {
                      s.actions2 = 2;
                    });
                    text(' ');
                    link('Tell her everything', 'Juices', () => {
                      s.actions2 = 3;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.actions2 === 2 || s.actions2 === 3) {
                    text(' ');
                    link('Go on', 'Juices', () => {
                      s.actions2 = 4;
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.actions2 === 4) {
                    text(' ');
                    link("Alright, I'll check it out", 'Juices', () => {
                      s.actions2 = 5;
                    });
                    text(' ');
                  }
                  text('  ');
                }
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action2 !== true && t.nogo !== true) {
              text(' ');
              if (s.onbh === 1 && s.askedbh === undefined) {
                link('Ask about bounty', 'Scaving', () => {
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.scaving = 41;
                  s.action1 = false;
                  s.action1b = false;
                  s.action2b = false;
                  s.action3b = false;
                  s.action4b = false;
                  s.action5b = false;
                  s.action6b = false;
                });
              }
              text(' ');
              if (s.quest_armand === 11) {
                text(' ');
                link('about bank robbery', 'M2Scaving', () => {
                  s.m2scaving = 49;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
              link('Private session', 'Juices', () => {
                s.action2 = true;
                s.action1 = false;
                s.action3 = false;
                s.action1b = false;
                s.action2b = false;
                s.action3b = false;
                s.action4b = false;
                s.action5b = false;
                s.action6b = false;
              });
            }
            text(' ');
            if (t.nogo === true) {
              html('<p class="usedpass">Private session</p>');
            }
            text(' ');
            if (s.action2 === true && t.nogo !== true) {
              link('Back', 'Juices', () => {
                s.action2 = false;
                s.event = 0;
                s.event1 = false;
                s.event2 = false;
                s.event3 = false;
                s.event5 = false;
                s.event7 = false;
                s.event8 = false;
              });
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
        include('Checker');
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
