// Migrated from Twine passage "Phys1" (tags: gray).
import { action, el, html, imageLink, include, link, popup, s, text, timed } from '../../api';

export const meta = { name: 'Phys1', tags: ['gray'] };

export default function p_Phys1() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      include('StatsFromCre');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'sidebox' }, () => {
          html('<br><br><br><br><br>');
          el('div', { class: 'zoom' }, () => {
            if (s.state === 0) {
              text(' ');
              action(
                () => {
                  html('<img src="Pics/Butt/question.png">');
                },
                () => {
                  text(' ');
                  s.tutorial = 7;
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
                  s.tutorial = 7;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
              text(' ');
            }
          });
          html(
            '<div class="smalltex"><br></div><br><br><br><br><br><br><div class="vdsmalltex"><br></div>' +
              '<div class="vdsmalltex"><br></div>',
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
                  s.tutorial = 8;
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
                  s.tutorial = 8;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
              text(' ');
            }
          });
          html('<div class="smalltex"><br></div><br><br><br><br><br><br>');
          el('div', { class: 'zoom' }, () => {
            if (s.state === 0) {
              text(' ');
              action(
                () => {
                  html('<img src="Pics/Butt/question.png">');
                },
                () => {
                  text(' ');
                  s.tutorial = 9;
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
                  s.tutorial = 9;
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
          html('<br>');
          el('div', { class: 'fade-in1s' }, () => {
            html('<center><h3>- BODY TYPE - </h3></center>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'introcho' }, () => {
                html(
                  '<div class="vsmalltex"><br></div><center><strong>NORMAL</strong></center><div class="vsmalltex">' +
                    '<hr color="black"></div><ul> <li>DEXTERITY +0</li> <li>STRENGTH +0</li> </ul>',
                );
                if (s.event1b === false) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Select', 'Phys', () => {
                      s.event1b = true;
                      s.event2b = false;
                      s.event3b = false;
                    });
                  });
                }
                text(' ');
                if (s.event1b === true) {
                  html('<p class="ulsmallselect">Select</p>');
                }
              });
              el('div', { class: 'introcho' }, () => {
                html(
                  '<div class="vsmalltex"><br></div><center><strong>NIMBLE</strong></center><div class="vsmalltex">' +
                    '<hr color="black"></div><ul> <li>DEXTERITY +5</li> <li>STRENGTH -5</li> </ul>',
                );
                if (s.event2b === false) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Select', 'Phys', () => {
                      s.event2b = true;
                      s.event1b = false;
                      s.event3b = false;
                    });
                  });
                }
                text(' ');
                if (s.event2b === true) {
                  html('<p class="ulsmallselect">Select</p>');
                }
              });
              el('div', { class: 'introcho' }, () => {
                html(
                  '<div class="vsmalltex"><br></div><center><strong>STOCKY</strong></center><div class="vsmalltex">' +
                    '<hr color="black"></div><ul> <li>DEXTERITY -5</li> <li>STRENGTH +5</li> </ul>',
                );
                if (s.event3b === false) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Select', 'Phys', () => {
                      s.event3b = true;
                      s.event2b = false;
                      s.event1b = false;
                    });
                  });
                }
                text(' ');
                if (s.event3b === true) {
                  html('<p class="ulsmallselect">Select</p>');
                }
              });
            });
          });
          timed('0.5s', () => {
            el('div', { class: 'fade-in1s' }, () => {
              html(
                '<div class="smalltex"><br></div><center><h3>- PENIS SIZE - </h3></center><div class="vsmalltex"><br>' +
                  '</div>',
              );
              el('div', { class: 'row' }, () => {
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>NORMAL</strong></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>Diameter: 1.4" (3.5 cm)</li> <li>Length: 7" (18 cm) </li> </ul>',
                  );
                  if (s.event4 === false) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'Phys', () => {
                        s.event4 = true;
                        s.event5 = false;
                        s.event6 = false;
                      });
                    });
                  }
                  text(' ');
                  if (s.event4 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>IMPRESSIVE</strong></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>Diameter: 1.7" (4.3 cm)</li> <li>Length: 8" (20 cm)</li> </ul>',
                  );
                  if (s.event5 === false) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'Phys', () => {
                        s.event5 = true;
                        s.event4 = false;
                        s.event6 = false;
                      });
                    });
                  }
                  text(' ');
                  if (s.event5 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>MASSIVE</strong></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>Diameter: 2.2" (5.6 cm)</li> <li>Length: 10.5" (27 cm)</li> </ul>',
                  );
                  if (s.event6 === false) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'Phys', () => {
                        s.event6 = true;
                        s.event4 = false;
                        s.event5 = false;
                      });
                    });
                  }
                  text(' ');
                  if (s.event6 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                });
              });
            });
          });
          text(' ');
          timed('1s', () => {
            el('div', { class: 'fade-in1s' }, () => {
              html(
                '<div class="smalltex"><br></div><center><h3>- CUM LOAD - </h3></center><div class="vsmalltex"><br>' +
                  '</div>',
              );
              el('div', { class: 'row' }, () => {
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>NORMAL</strong></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>Load: 4 ml</li> <li>Meal count: 0.02 </li> </ul>',
                  );
                  if (s.event7 === false) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'Phys', () => {
                        s.event7 = true;
                        s.event8 = false;
                        s.event9 = false;
                      });
                    });
                  }
                  text(' ');
                  if (s.event7 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>EXTREME</strong></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>Load: 15 ml</li> <li>Meal count: 0.06 </li> </ul>',
                  );
                  if (s.event8 === false) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'Phys', () => {
                        s.event8 = true;
                        s.event7 = false;
                        s.event9 = false;
                      });
                    });
                  }
                  text(' ');
                  if (s.event8 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                });
                el('div', { class: 'introcho' }, () => {
                  html(
                    '<div class="vsmalltex"><br></div><center><strong>ABNORMAL</strong></center><div class="vsmalltex">' +
                      '<hr color="black"></div><ul> <li>Load: 70 ml</li> <li>Meal count: 0.2 </li> </ul>',
                  );
                  if (s.event9 === false) {
                    el('div', { class: 'ulsmall' }, () => {
                      link('Select', 'Phys', () => {
                        s.event9 = true;
                        s.event7 = false;
                        s.event8 = false;
                      });
                    });
                  }
                  text(' ');
                  if (s.event9 === true) {
                    html('<p class="ulsmallselect">Select</p>');
                  }
                });
              });
            });
          });
        });
        el('div', { class: 'sidebox' }, () => {
          html('<br><br><br><br><br><br><br><br><br><br><br><br><br><br>');
          el('div', { class: 'zoom' }, () => {
            if (s.comesfromen !== true) {
              text(' ');
              if (s.action1b === true) {
                text(' ');
                timed('3s', () => {
                  text(' ');
                  if (s.state === 0) {
                    imageLink('Pics/Butt/arrow.png', 'SexGood1', () => {
                      s.round = 0;
                    });
                  } else {
                    imageLink('Pics/Butt/arrow.png', 'SexGood1', () => {
                      s.round = 0;
                    });
                  }
                  text(' ');
                });
                s.action1b = false;
                text(' ');
              } else {
                text(' ');
                if (s.state === 0) {
                  imageLink('Pics/Butt/arrow.png', 'SexGood1', () => {
                    s.round = 0;
                  });
                } else {
                  imageLink('Pics/Butt/arrow.png', 'SexGood1', () => {
                    s.round = 0;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.comesfromen === true) {
              text(' ');
              if (s.action1b === true) {
                text(' ');
                timed('3s', () => {
                  text(' ');
                  imageLink(s.imgpath + 'Butt/arrow.png', 'Settings1', () => {
                    s.round = 0;
                  });
                  text(' ');
                });
                s.action1b = false;
                text(' ');
              } else {
                text(' ');
                imageLink(s.imgpath + 'Butt/arrow.png', 'Settings1', () => {
                  s.round = 0;
                });
                text(' ');
              }
              text(' ');
            }
          });
        });
      });
      html(
        '<div class="vsmalltex"><br></div><div class="row"> <div class="lowertext"> <div class="row">' +
          ' <div class="buttext"> </div> </div> </div> </div>',
      );
    });
  });
}
