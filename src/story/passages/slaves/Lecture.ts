// Migrated from Twine passage "Lecture" (tags: nobr gray no-transition menu).
import { el, html, image, include, link, s, show, t, text, values } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'Lecture', tags: ['nobr', 'gray', 'no-transition', 'menu'] };

export default function p_Lecture() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          t.nointer = true;
          if (s.lectures === undefined) {
            s.lectures = 3;
          }
          include('GenBusy');
          t.shrinebonus = s.mch.shrine.level;
          t.shrinebonus += s.mch.shrine.level2;
          t.shrinebonus += s.mch.shrine.level2;
          if (s.swamploot2 >= 2 && s.mcrel.faith === 5) {
            t.shrinebonus += 5;
          }
          if (s.masterstamina <= 3) {
            s.masterstamina = 3;
          }
          html('<div class="headsign">Sermons &amp; lectures</div>');
          if (s.adpos5 === undefined) {
            s.adpos5 = 0;
          }
          if (s.adpos === 0) {
            text(' ');
            if (s.daycount <= 200 && s.daycount >= 80) {
              text(' ');
              include('LoadFollow');
              el('center', {}, () => {
                text(' A lecture takes roughly one hour. You have ');
                show(s.lectures, '$lectures');
                text(' lecture sessions left. ');
              });
            } else {
              el('center', {}, () => {
                el('strong', {}, () => {
                  text("It's too ");
                  if (s.daycount >= 240 || s.daycount <= 30) {
                    text('late');
                  } else {
                    text('early');
                  }
                  text(' to start a sermon right now!');
                });
              });
              t.notraining = true;
            }
            html('<br><br>');
            if (s.lectures >= 1) {
              text(' ');
              if (s.adpos2 === 0) {
                el('div', { class: 'row ulvendor padd30right' }, () => {
                  el('div', { class: 'resholderbig' }, () => {
                    link('Anti Decadence', 'Lecture', () => {
                      s.adpos2 = 1;
                    });
                  });
                  el('div', { class: 'resholderbig' }, () => {
                    link('Anti Willpower', 'Lecture', () => {
                      s.adpos2 = 2;
                    });
                  });
                  el('div', { class: 'resholderbig' }, () => {
                    if (s.mcrel.faith >= 2) {
                      link('Devotion', 'Lecture', () => {
                        s.adpos2 = 3;
                      });
                    } else {
                      html('<p class="ulvendorown">Unavailable</p>');
                    }
                  });
                });
                el('div', { class: 'row ulvendor padd30right' }, () => {
                  el('div', { class: 'resholderbig' }, () => {
                    link('Pro Decadence', 'Lecture', () => {
                      s.adpos2 = 4;
                    });
                  });
                  el('div', { class: 'resholderbig' }, () => {
                    link('Pro Willpower', 'Lecture', () => {
                      s.adpos2 = 5;
                    });
                  });
                  html('<div class="resholderbig"><p class="ulvendorown">Unavailable</p></div>');
                });
              }
              text(' ');
            } else {
              html(
                '<br><br><div class="tex16px"> <center><strong>You can only arrange three lectures per day!</strong>' +
                  '</center> </div>',
              );
            }
            text(' ');
            if (s.adpos2 >= 1) {
              el('div', { class: 'row ulvendor padd30right' }, () => {
                if (s.adpos2 === 3 || s.adpos2 === 5) {
                  el('div', { class: 'resholderbig' }, () => {
                    if (s.adpos3 === 0) {
                      if (s.stampoints >= 15 && s.adpos2 !== 5) {
                        link('Use Fury!', 'Lecture', () => {
                          s.adpos3 = 1;
                        });
                      } else {
                        html('<p class="ulvendorown">Fury!</p>');
                      }
                    }
                    if (s.adpos3 === 1) {
                      html('<p class="ulvendoriown">Using Fury!</p>');
                    }
                    html('<strong><em>(-10 Stamina points)</em></strong>');
                  });
                  el('div', { class: 'resholderbig' }, () => {
                    if (s.mcrel.devotion >= 10 && s.adpos2 !== 5) {
                      text(' ');
                      if (s.adpos4 === 0) {
                        link('Religious Zeal', 'Lecture', () => {
                          s.adpos4 = 1;
                        });
                      } else {
                        html('<p class="ulvendoriown">Religions zeal!</p>');
                      }
                      text(' ');
                    } else {
                      html('<p class="ulvendorown">Religious zeal</p>');
                    }
                    html(' <strong><em>(-10 Devotion points)</em></strong>');
                  });
                  el('div', { class: 'resholderbig' }, () => {
                    if (s.adpos5 === 0) {
                      if (s.cash >= 250) {
                        link('Enhance', 'Lecture', () => {
                          s.adpos5 = 1;
                        });
                      } else {
                        html('<p class="ulvendorown">Enhance</p>');
                      }
                    }
                    if (s.adpos5 === 1) {
                      html('<p class="ulvendoriown">Enhanced!</p>');
                    }
                    html('<strong><em>(-$250)</em></strong>');
                  });
                } else {
                  html(
                    '<div class="resholderbig"><p class="ulvendorown">Use fury!</p></div><div class="resholderbig">' +
                      '<p class="ulvendorown">Religious zeal!</p></div><div class="resholderbig"><p class="ulvendorown">' +
                      'Enhance</p></div>',
                  );
                }
              });
            }
            text(' ');
          }
          text(' ');
          if (s.adpos >= 1) {
            text(' ');
            if (s.repeatcom === true) {
              text(' ');
              addhours(1);
              text(' ');
              s.daycount += 10;
              text(' ');
              if (s.adpos3 === 1) {
                s.stampoints -= 10;
              }
              text(' ');
              if (s.adpos4 === 1) {
                s.mcrel.devotion -= 10;
              }
              text(' ');
              if (s.adpos5 === 1) {
                s.cash -= 250;
              }
              text(' ');
              s.lectures -= 1;
              text(' ');
              delete s.repeatcom;
              text(' ');
            }
            text(' ');
            t.sermon = true;
            text(' ');
            include('RanTexts');
            text(' ');
          }
          text(' ');
          t.npcs = 0;
          text(' ');
          for (t.np of values(s.npc)) {
            text(' ');
            if (t.np.bondage <= 0 && t.np.busy === 0 && t.np.health >= 1 && t.np.state >= 1) {
              text(' ');
              t.npcs += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.hiderep !== true) {
            el('div', { class: 'storybottom padd40left padd40right' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig tex16px' }, () => {
                  html('<strong>SHRINE BONUS</strong><br>');
                  if (t.shrinebonus >= 0) {
                    text('+');
                  }
                  show(t.shrinebonus, '_shrinebonus');
                });
                el('div', { class: 'resholderbig ulsmall' }, () => {
                  el('center', {}, () => {
                    if (s.lectures >= 1) {
                      if (s.adpos2 >= 1) {
                        if (s.adpos >= 1) {
                          link('Repeat', 'Lecture', () => {
                            s.repeatcom = true;
                          });
                        } else {
                          if (t.notraining !== true) {
                            link('Start!', 'Lecture', () => {
                              s.adpos = 1;
                              s.repeatcom = true;
                            });
                          } else {
                            html('<p class="ulsmallused">Start!</p>');
                          }
                        }
                      }
                    } else {
                      html('<br><div class="tex4px"><br></div>');
                    }
                    link('Reset', 'Lecture', () => {
                      s.adpos = 0;
                      s.adpos2 = 0;
                      s.adpos3 = 0;
                      s.adpos4 = 0;
                    });
                  });
                });
                el('div', { class: 'resholderbig tex16px' }, () => {
                  html('<strong>WINDS OF FAITH</strong><br>');
                  if (s.relwinds >= 0) {
                    text('+');
                  }
                  show(s.relwinds, '$relwinds');
                });
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.adpos3 === 1) {
            text(' ');
            image(s.imgpath + 'Home/type13_99.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Home/type13_99b.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (t.hiderep === true) {
              text(' ');
              if (s.lectures >= 1) {
                link('Repeat', 'Lecture', () => {
                  s.repeatcom = true;
                });
              } else {
                html('<p class="usedpass">Repeat</p>');
              }
              text(' ');
              link('Reset', 'Lecture', () => {
                s.adpos = 0;
                s.adpos2 = 0;
                s.adpos3 = 0;
                s.adpos4 = 0;
                s.adpos5 = 0;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.mch !== undefined && s.comesfromyard === true) {
              link('Back (Shrine)', 'House', () => {
                s.action = 1;
                s.adpos = 0;
                s.adpos2 = 0;
              });
            }
            text(' ');
            link('Back (Home)', 'Home');
          });
          el('div', { class: 'alt3' }, () => {
            el('div', { class: 'interactbox' }, () => {
              html('<strong>- ACTIVE PARTICIPANTS -</strong><br>');
              el('div', { class: 'written tex16px left padd70left' }, () => {
                show(s.pcFirstName, '$pcFirstName');
                html(' <strong>(Preacher)</strong><br>');
                if (s.classe === 1) {
                  text(' ');
                  if (s.cslot1 >= 1) {
                    show(s.cs1_name, '$cs1_name');
                    html('<br>');
                  }
                  text(' ');
                  if (s.cslot2 >= 1) {
                    show(s.cs2_name, '$cs2_name');
                    html('<br>');
                  }
                  text(' ');
                  if (s.cslot3 >= 1) {
                    show(s.cs3_name, '$cs3_name');
                    html('<br>');
                  }
                  text(' ');
                  if (s.cslot4 >= 1) {
                    show(s.cs4_name, '$cs4_name');
                    html('<br>');
                  }
                  text(' ');
                } else {
                  text(' ');
                  show(t.npcs, '_npcs');
                  text(' household members. ');
                }
              });
            });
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
