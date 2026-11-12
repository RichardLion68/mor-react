// Migrated from Twine passage "SexGood1" (tags: gray).
import { action, el, html, imageLink, link, popup, s, text, timed } from '../../api';

export const meta = { name: 'SexGood1', tags: ['gray'] };

export default function p_SexGood1() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      if (s.round === 0) {
        text(' ');
        s.action1 = false;
        text(' ');
        s.action2 = false;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        s.action6 = false;
        text(' ');
        s.action7 = false;
        text(' ');
        s.action8 = false;
        text(' ');
        s.action9 = false;
        text(' ');
        s.action10 = false;
        text(' ');
        s.action11 = false;
        text(' ');
        s.action12 = false;
        text(' ');
        s.action13 = false;
        text(' ');
        s.action14 = false;
        text(' ');
        s.action15 = false;
        text(' ');
      }
      html('<center><h2>- CHARACTER CREATION - </h2></center>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'sidebox' }, () => {
          html('<br><br><br><br><br><br><br><br><br><br><br><div class="vdsmalltex"><br></div>');
          el('div', { class: 'zoom' }, () => {
            if (s.state === 0) {
              text(' ');
              action(
                () => {
                  html('<img src="Pics/Butt/question.png">');
                },
                () => {
                  text(' ');
                  s.tutorial = 6;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
              text(' ');
            } else {
              text(' ');
              action(
                () => {
                  html('<img src="Pics/Butt/question.png">');
                },
                () => {
                  text(' ');
                  s.tutorial = 6;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
              text(' ');
            }
          });
        });
        el('div', { class: 'introbox' }, () => {
          html('<center><strong>Select TWO <em>sexual traits</em> for your character.</strong></center><br>');
          el('div', { class: 'fade-in1s' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'introcho' }, () => {
                html(
                  '<div class="vsmalltex"><br></div><center><strong>MASTER OF THE TONGUE</strong></center>' +
                    '<div class="vsmalltex"><hr color="black"></div><ul> <li>Cunnilingus +30</li> <li>Copulation +5</li>' +
                    ' </ul>',
                );
                if (s.action1 === false && s.round <= 1) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Select', 'SexGood', () => {
                      s.action1 = true;
                      s.round += 1;
                    });
                  });
                }
                text(' ');
                if (s.action1 === true) {
                  html('<p class="ulsmallselect">Select</p>');
                }
                text(' ');
                if (s.round >= 2 && s.action1 === false) {
                  html('<p class="ulsmall">Select</p>');
                }
              });
              el('div', { class: 'introcho' }, () => {
                html(
                  '<div class="vsmalltex"><br></div><center><strong>PUSSY PLEASER</strong></center>' +
                    '<div class="vsmalltex"><hr color="black"></div><ul> <li>Cunnilingus +15</li> <li>Copulation +20</li>' +
                    ' </ul>',
                );
                if (s.action2 === false && s.round <= 1) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Select', 'SexGood', () => {
                      s.action2 = true;
                      s.round += 1;
                    });
                  });
                }
                text(' ');
                if (s.action2 === true) {
                  html('<p class="ulsmallselect">Select</p>');
                }
                text(' ');
                if (s.round >= 2 && s.action2 === false) {
                  html('<p class="ulsmall">Select</p>');
                }
              });
              el('div', { class: 'introcho' }, () => {
                html(
                  '<div class="vsmalltex"><br></div><center><strong>WORD PLEASER</strong></center>' +
                    '<div class="vsmalltex"><hr color="black"></div><ul> <li>Manipulate +10</li> <li>Charm +10</li> </ul>',
                );
                if (s.action3 === false && s.round <= 1) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Select', 'SexGood', () => {
                      s.action3 = true;
                      s.round += 1;
                    });
                  });
                }
                text(' ');
                if (s.action3 === true) {
                  html('<p class="ulsmallselect">Select</p>');
                }
                text(' ');
                if (s.round >= 2 && s.action3 === false) {
                  html('<p class="ulsmall">Select</p>');
                }
              });
              el('div', { class: 'introcho' }, () => {
                html(
                  '<div class="vsmalltex"><br></div><center><strong>FRIGHTENING</strong></center>' +
                    '<div class="vsmalltex"><hr color="black"></div><ul> <li>Manipulate +25</li> <li>Charm -10</li> </ul>',
                );
                if (s.action14 === false && s.round <= 1) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Select', 'SexGood', () => {
                      s.action14 = true;
                      s.round += 1;
                    });
                  });
                }
                text(' ');
                if (s.action14 === true) {
                  html('<p class="ulsmallselect">Select</p>');
                }
                text(' ');
                if (s.round >= 2 && s.action14 === false) {
                  html('<p class="ulsmall">Select</p>');
                }
              });
            });
            html('<div class="vsmalltex"><br></div><br><div class="vsmalltex"><br></div>');
          });
          timed('0.5s', () => {
            el('div', { class: 'fade-in1s' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>SWEET KISSER</strong></center>' +
                      '<div class="vsmalltex"><hr color="black"></div><ul> <li>Kissing +20</li> <li>Charm +5</li> </ul>',
                  );
                  if (s.action4 === false && s.round <= 1) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'SexGood', () => {
                        s.action4 = true;
                        s.round += 1;
                      });
                    });
                  }
                  text(' ');
                  if (s.action4 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                  text(' ');
                  if (s.round >= 2 && s.action4 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>DOMINANT</strong></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>Manipulate +15</li> <li>WILLPOWER +3</li> </ul>',
                  );
                  if (s.action5 === false && s.round <= 1) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'SexGood', () => {
                        s.action5 = true;
                        s.round += 1;
                      });
                    });
                  }
                  text(' ');
                  if (s.action5 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                  text(' ');
                  if (s.round >= 2 && s.action5 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>TRUE LOVE</strong></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>Charm +30</li> <li>Manipulate -10</li> </ul>',
                  );
                  if (s.action6 === false && s.round <= 1) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'SexGood', () => {
                        s.action6 = true;
                        s.round += 1;
                      });
                    });
                  }
                  text(' ');
                  if (s.action6 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                  text(' ');
                  if (s.round >= 2 && s.action6 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>TEEN SUBDUER</strong></center>' +
                      '<div class="vsmalltex"><hr color="black"></div><ul> <li>+30 Charm when interacting with teens.</li>' +
                      ' </ul>',
                  );
                  if (s.action13 === false && s.round <= 1) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'SexGood', () => {
                        s.action13 = true;
                        s.round += 1;
                      });
                    });
                  }
                  text(' ');
                  if (s.action13 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                  text(' ');
                  if (s.round >= 2 && s.action13 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
              });
              html('<div class="vsmalltex"><br></div><br><div class="vsmalltex"><br></div>');
            });
          });
          text(' ');
          timed('1s', () => {
            el('div', { class: 'fade-in1s' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>MASTER OF THE WHIP</strong></center>' +
                      '<div class="vsmalltex"><hr color="black"></div><ul> <li>Flagellation +25</li> <li>Bondage +5</li>' +
                      ' </ul>',
                  );
                  if (s.action7 === false && s.round <= 1) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'SexGood', () => {
                        s.action7 = true;
                        s.round += 1;
                      });
                    });
                  }
                  text(' ');
                  if (s.action7 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                  text(' ');
                  if (s.round >= 2 && s.action7 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>MASTER OF THE ROPES</strong></center>' +
                      '<div class="vsmalltex"><hr color="black"></div><ul> <li>Bondage +25</li> <li>Flagellation +5</li>' +
                      ' </ul>',
                  );
                  if (s.action8 === false && s.round <= 1) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'SexGood', () => {
                        s.action8 = true;
                        s.round += 1;
                      });
                    });
                  }
                  text(' ');
                  if (s.action8 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                  text(' ');
                  if (s.round >= 2 && s.action8 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>BODY OF ADONIS</strong></center>' +
                      '<div class="vsmalltex"><hr color="black"></div><ul> <li>STRENGTH +5</li> <li>STAMINA +7</li> </ul>',
                  );
                  if (s.action9 === false && s.round <= 1) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'SexGood', () => {
                        s.action9 = true;
                        s.round += 1;
                      });
                    });
                  }
                  text(' ');
                  if (s.action9 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                  text(' ');
                  if (s.round >= 2 && s.action9 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>AROUSER</strong></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>Increased arousal chance for partner.</li> </ul>',
                  );
                  if (s.action15 === false && s.round <= 1) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'SexGood', () => {
                        s.action15 = true;
                        s.round += 1;
                      });
                    });
                  }
                  text(' ');
                  if (s.action15 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                  text(' ');
                  if (s.round >= 2 && s.action15 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
              });
            });
          });
        });
        el('div', { class: 'sidebox' }, () => {
          if (s.round === 2) {
            html(
              '<div class="vsmalltex"><br></div><div class="vsmalltex"><br></div><div class="vsmalltex"><br></div>' +
                '<div class="vsmalltex"><br></div><div class="vsmalltex"><br></div><div class="vsmalltex"><br></div>' +
                '<br><br><br><br><br><br><br><br>',
            );
            el('div', { class: 'zoom' }, () => {
              if (s.state === 0) {
                text(' ');
                imageLink('Pics/Butt/arrow.png', 'AgeCho1');
                text(' ');
              } else {
                text(' ');
                imageLink('Pics/Butt/arrow.png', 'AgeCho1');
                text(' ');
              }
            });
          }
        });
      });
      html('<div class="smalltex"><br></div>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'lowertext' }, () => {
          html('<br>');
          timed('2s', () => {
            el('div', { class: 'ulvendor' }, () => {
              link('Reset', 'SexGood', () => {
                s.round = 0;
              });
            });
          });
          html('<div class="row"> <div class="buttext"></div> <div class="buttext"> </div> </div>');
        });
      });
    });
  });
}
