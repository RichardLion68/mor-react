// Migrated from Twine passage "CreChoise1" (tags: gray).
import { action, el, goto, html, imageLink, link, popup, s, text, timed } from '../../api';

export const meta = { name: 'CreChoise1', tags: ['gray'] };

export default function p_CreChoise1() {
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
      s.event1b = true;
      s.event4 = true;
      s.event7 = true;
      html('<center><h2>- CHARACTER CREATION - </h2></center>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'sidebox' }, () => {
          html(
            '<div class="vsmalltex"><br></div><div class="vsmalltex"><br></div><div class="vsmalltex"><br></div>' +
              '<div class="vsmalltex"><br></div><div class="vsmalltex"><br></div><div class="vsmalltex"><br></div>' +
              '<div class="vsmalltex"><br></div><div class="vsmalltex"><br></div><div class="vdsmalltex"><br></div>' +
              '<div class="vdsmalltex"><br></div><br><br><br><br><br><br><br><br><br>',
          );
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
          html('<center><strong>Select THREE <em>traits</em> that distinguish your character.</strong></center><br>');
          el('div', { class: 'fade-in1s' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'introcho' }, () => {
                html(
                  '<div class="vsmalltex"><br></div><center><strong>FORTIFIED</strong></center><div class="vsmalltex">' +
                    '<hr color="black"></div><ul> <li>STRENGTH +15</li> <li>Melee combat +5</li> </ul>',
                );
                if (s.action1 === false && s.round <= 2) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Select', 'CreChoise', () => {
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
                if (s.round >= 3 && s.action1 === false) {
                  html('<p class="ulsmall">Select</p>');
                }
              });
              el('div', { class: 'introcho' }, () => {
                html(
                  '<div class="vsmalltex"><br></div><center><strong>ATTRACTIVE</strong></center><div class="vsmalltex">' +
                    '<hr color="black"></div><ul> <li>Charm +20</li> <li>Manipulate +5</li> </ul>',
                );
                if (s.action2 === false && s.round <= 2) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Select', 'CreChoise', () => {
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
                if (s.round >= 3 && s.action2 === false) {
                  html('<p class="ulsmall">Select</p>');
                }
              });
              el('div', { class: 'introcho' }, () => {
                html(
                  '<div class="vsmalltex"><br></div><center><strong>CRAFTER</strong></center><div class="vsmalltex">' +
                    '<hr color="black"></div><ul> <li>Blacksmithing +15</li> <li>Artisan +15</li> </ul>',
                );
                if (s.action3 === false && s.round <= 2) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Select', 'CreChoise', () => {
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
                if (s.round >= 3 && s.action3 === false) {
                  html('<p class="ulsmall">Select</p>');
                }
              });
              el('div', { class: 'introcho' }, () => {
                html(
                  '<div class="vsmalltex"><br></div><center><strong>WILD BORN</strong></center><div class="vsmalltex">' +
                    '<hr color="black"></div><ul> <li>Survival +15</li> <li>DEXTERITY +3</li> </ul>',
                );
                if (s.action10 === false && s.round <= 2) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Select', 'CreChoise', () => {
                      s.action10 = true;
                      s.round += 1;
                    });
                  });
                }
                text(' ');
                if (s.action10 === true) {
                  html('<p class="ulsmallselect">Select</p>');
                }
                text(' ');
                if (s.round >= 3 && s.action10 === false) {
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
                    '<div class="vsmalltex"><br></div><center><strong>WEALTHY</strong></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>CASH +$2,000</li> <li>+$15/day</li> </ul>',
                  );
                  if (s.action4 === false && s.round <= 2) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'CreChoise', () => {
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
                  if (s.round >= 3 && s.action4 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>MELEE MASTER</strong></center>' +
                      '<div class="vsmalltex"><hr color="black"></div><ul> <li>DEXTERITY +10</li> <li>Melee combat +18</li>' +
                      ' </ul>',
                  );
                  if (s.action5 === false && s.round <= 2) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'CreChoise', () => {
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
                  if (s.round >= 3 && s.action5 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>BRAINY</strong></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>INTELLIGENCE +12</li> <li>WILLPOWER +7</li> </ul>',
                  );
                  if (s.action6 === false && s.round <= 2) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'CreChoise', () => {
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
                  if (s.round >= 3 && s.action6 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>PISTOLEER</strong></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>+25 Chance bonus (pistols and revolvers)</li> </ul>',
                  );
                  if (s.action11 === false && s.round <= 2) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'CreChoise', () => {
                        s.action11 = true;
                        s.round += 1;
                      });
                    });
                  }
                  text(' ');
                  if (s.action11 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                  text(' ');
                  if (s.round >= 3 && s.action11 === false) {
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
                    '<div class="vsmalltex"><br></div><center><strong>SHARPSHOOTER</strong></center>' +
                      '<div class="vsmalltex"><hr color="black"></div><ul> <li>Start game with Rifle</li> <li>' +
                      'Ranged combat +15</li> </ul>',
                  );
                  if (s.action7 === false && s.round <= 2) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'CreChoise', () => {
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
                  if (s.round >= 3 && s.action7 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>GAMBLER</strong></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>Gambling +20</li> <li>Intelligence +5</li> </ul>',
                  );
                  if (s.action8 === false && s.round <= 2) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'CreChoise', () => {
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
                  if (s.round >= 3 && s.action8 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>NERD</strong></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>Academics +20</li> <li>Science +20</li> </ul>',
                  );
                  if (s.action9 === false && s.round <= 2) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'CreChoise', () => {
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
                  if (s.round >= 3 && s.action9 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>HEALING IMPLANT</strong></center>' +
                      '<div class="vsmalltex"><hr color="black"></div><ul> <li>+100% Health and Stamina regeneration.</li>' +
                      ' </ul>',
                  );
                  if (s.action12 === false && s.round <= 2) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'CreChoise', () => {
                        s.action12 = true;
                        s.round += 1;
                      });
                    });
                  }
                  text(' ');
                  if (s.action12 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                  text(' ');
                  if (s.round >= 3 && s.action12 === false) {
                    html('<p class="ulsmall">Select</p>');
                  }
                });
              });
            });
          });
        });
        el('div', { class: 'sidebox' }, () => {
          if (s.round === 3) {
            html(
              '<div class="vsmalltex"><br></div><div class="vsmalltex"><br></div><div class="vsmalltex"><br></div>' +
                '<div class="vsmalltex"><br></div><div class="vsmalltex"><br></div><div class="vsmalltex"><br></div>' +
                '<br><br><br><br><br><br><br><br>',
            );
            el('div', { class: 'zoom' }, () => {
              imageLink('Pics/Butt/arrow.png', 'Phys', () => {
                s.action1b = true;
              });
            });
          }
        });
      });
      html('<div class="smalltex"><br></div>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'lowertext' }, () => {
          timed('3s', () => {
            html('<br>');
            el('div', { class: 'ulvendor' }, () => {
              link('Reset', 'CreChoise', () => {
                s.round = 0;
              });
            });
          });
          html('<div class="row"> <div class="buttext"></div> <div class="buttext"> </div> </div>');
        });
      });
    });
    if (s.action === 15) {
      text(' ');
      goto('link');
      s.tutorial = 6;
      popup('QuestTexts');
      text('<</link>> ');
    }
  });
}
