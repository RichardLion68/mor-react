// Migrated from Twine passage "OptionsMenu2" (tags: no-transition gray menu).
import {
  UI,
  action,
  audio,
  el,
  goto,
  hovertip,
  html,
  image,
  imageLink,
  include,
  legacy,
  link,
  masterAudio,
  popup,
  print,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';

export const meta = { name: 'OptionsMenu2', tags: ['no-transition', 'gray', 'menu'] };

export default function p_OptionsMenu2() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      if (s.birthsex === undefined) {
        s.birthsex = 2;
      }
      if (s.duck1 === undefined) {
        s.duck1 = 0;
      }
      if (s.duck2 === undefined) {
        s.duck2 = 0;
      }
      if (s.relsound === undefined) {
        s.relsound = 0;
      }
      if (s.epic === true) {
        text(' ');
        audio('epicbutt2', 'volume', 1.2, 'play');
        text(' ');
        delete s.epic;
        text(' ');
      }
      if (s.musicturn === 0) {
        text(' ');
        audio(':playing', 'stop');
        text(' ');
        delete s.musicturn;
        text(' ');
      }
      if (s.musicturn === 1) {
        text(' ');
        s.break = true;
        text(' ');
        s.music = 1;
        text(' ');
        include('NewSounds');
        text(' ');
        delete s.musicturn;
        text(' ');
      }
      s.noclick = true;
      el('div', { class: 'row' }, () => {
        el('div', { class: 'introleft padd50left' }, () => {
          el('div', { class: 'padd100right' }, () => {
            html('<div class="headsign">MAIN MENU</div>');
            el('center', {}, () => {
              el('div', { class: 'bigtex tex15px uppernocut' }, () => {
                text(' (');
                if (s.invhold === 5) {
                  text('Tier2+');
                }
                if (s.invhold === 10) {
                  text('Tier3+');
                }
                if (s.invhold === 25) {
                  text('Tier4+');
                }
                if (s.invhold === 0) {
                  text('Public');
                }
                text(' VERSION) ');
              });
              el('div', { class: 'scale50' }, () => {
                image(s.imgpath + 'Butt/optholder.png');
              });
              html('<br>');
              el('div', { class: 'ulvendor' }, () => {
                action('REstart game', () => {
                  text(' ');
                  // Legacy SugarCube script kept as-is (modernise when convenient):
                  legacy(() => {
                    UI.restart();
                  });
                  text(' ');
                });
                html('<br>');
                action('Save game', () => {
                  UI.saves();
                });
                html('<br>');
                action('credits', () => {
                  text('      ');
                  popup('Credits');
                  text(' ');
                });
              });
              html('<br>');
              el('div', { class: 'scale50' }, () => {
                image(s.imgpath + 'Butt/optholder2.png');
              });
            });
          });
          html('<br><br><br><div class="tex12px"><br></div>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorright' }, () => {
              if (s.diff === undefined) {
                s.diff = 2;
              }
              html('<div class="signvendor">DIFFICULTY</div>');
              if (s.diff !== 3) {
                text(' ');
                if (s.diff !== 1) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Sandbox', 'OptionsMenu2', () => {
                      s.diff = 1;
                    });
                  });
                } else {
                  html('<p class="ulsmallselect">sandbox</p>');
                }
                text(' ');
              } else {
                html('<p class="ulsmallused">sandbox</p>');
              }
              text(' ');
              if (s.diff !== 3) {
                text(' ');
                if (s.diff !== 2) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('normal', 'OptionsMenu2', () => {
                      s.diff = 2;
                    });
                  });
                } else {
                  html('<p class="ulsmallselect">normal</p>');
                }
                text(' ');
              } else {
                html('<p class="ulsmallused">normal</p>');
              }
              text(' ');
              if (s.diff !== 3) {
                el('div', { class: 'ulsmall' }, () => {
                  link('grimdark', 'OptionsMenu2', () => {
                    s.diff = 3;
                    s.epic = true;
                  });
                });
              } else {
                html('<p class="ulsmallselect">grimdark</p>');
              }
              html('<br><br>');
            });
            el('div', { class: 'vendorleft' }, () => {
              html('<div class="signvendor">DICE ROLLS</div>');
              if (s.dice !== 1) {
                el('div', { class: 'ulsmall' }, () => {
                  link('1D100', 'OptionsMenu2', () => {
                    s.dice = 1;
                  });
                });
              } else {
                html('<p class="ulsmallselect">1D100</p>');
              }
              text(' ');
              if (s.dice !== 2) {
                el('div', { class: 'ulsmall' }, () => {
                  link('2D50', 'OptionsMenu2', () => {
                    s.dice = 2;
                  });
                });
              } else {
                html('<p class="ulsmallselect">2D50</p>');
              }
              text(' ');
              if (s.dice !== 3) {
                el('div', { class: 'ulsmall' }, () => {
                  link('5D20', 'OptionsMenu2', () => {
                    s.dice = 3;
                  });
                });
              } else {
                html('<p class="ulsmallselect">5D20</p>');
              }
              html('<br>');
            });
          });
          el('div', { class: 'lowbottom' }, () => {
            el('center', {}, () => {
              el('div', { class: 'ulvendor' }, () => {
                if (s.dev !== true) {
                  text(' ');
                  action(
                    'Return',
                    () => {
                      delete s.noclick;
                    },
                    s.return,
                  );
                  text(' ');
                } else {
                  text(' ');
                  action('Back', () => {
                    text(' ');
                    goto('OptionsMenu2');
                    text(' ');
                    delete s.dev;
                    text(' ');
                  });
                  text(' ');
                }
              });
            });
          });
        });
        el('div', { class: 'introrightscroll' }, () => {
          if (s.optionspage === undefined) {
            s.optionspage = 1;
          }
          el('center', {}, () => {
            el('div', { class: 'storytop' }, () => {
              html('<br>');
              el('div', { class: 'row' }, () => {
                html('<div class="resholder"></div>');
                el('div', { class: 'resholder right' }, () => {
                  html('<div class="tex5px"><br></div>');
                  if (s.optionspage >= 2) {
                    el('div', { class: 'lighthover' }, () => {
                      imageLink(s.imgpath + 'Butt/carrowleft.png', 'OptionsMenu2', () => {
                        s.optionspage -= 1;
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/carrowleft.png');
                    });
                  }
                });
                html('<div class="resholderbig"></div><div class="resholderbig"></div>');
                el('div', { class: 'resholder left' }, () => {
                  html('<div class="tex5px"><br></div>');
                  if (s.optionspage <= 9) {
                    el('div', { class: 'lighthover' }, () => {
                      imageLink(s.imgpath + 'Butt/carrowright.png', 'OptionsMenu2', () => {
                        s.optionspage += 1;
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/carrowright.png');
                    });
                  }
                });
                html('<div class="resholder"></div>');
              });
            });
          });
          if (s.optionspage === 1) {
            el('div', { class: 'headsign' }, () => {
              html('GAME SETTINGS<br><div class="tex5px"><br></div>');
              el('div', { class: 'tex15px' }, () => {
                html('<strong>PAGE</strong> ');
                show(s.optionspage, '$optionspage');
              });
            });
            html('<br>');
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex19px future left padd20left"><div class="left"><strong>MUSIC</strong>' +
                  '</div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.sounds === true) {
                  text(' ');
                  link('Off', 'OptionsMenu2', () => {
                    s.sounds = false;
                    s.musicturn = 0;
                  });
                } else {
                  html('<p class="ulvsmallselect">Off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.sounds === false) {
                  link('On', 'OptionsMenu2', () => {
                    s.sounds = true;
                    s.musicturn = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">On</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex19px future padd20left"><div class="left"><strong>SOUND EFFECTS</strong>' +
                  '</div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.effect === true) {
                  text(' ');
                  link('Off', 'OptionsMenu2', () => {
                    s.effect = false;
                  });
                } else {
                  html('<p class="ulvsmallselect">Off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.effect === false) {
                  link('On', 'OptionsMenu2', () => {
                    s.effect = true;
                  });
                } else {
                  html('<p class="ulvsmallselect">On</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex19px future padd20left"><div class="left"><strong>SEX SOUNDS</strong>' +
                  '</div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.sexeffect === true || s.sexeffect === undefined) {
                  text(' ');
                  link('Off', 'OptionsMenu2', () => {
                    s.sexeffect = false;
                  });
                } else {
                  html('<p class="ulvsmallselect">Off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.sexeffect === false) {
                  link('On', 'OptionsMenu2', () => {
                    s.sexeffect = true;
                  });
                } else {
                  html('<p class="ulvsmallselect">On</p>');
                }
              });
            });
            if (s.vol === 1) {
              t.volshow = 10;
            }
            if (s.vol === 2) {
              t.volshow = 25;
            }
            if (s.vol === 3) {
              t.volshow = 50;
            }
            if (s.vol === 4) {
              t.volshow = 75;
            }
            if (s.vol === 5) {
              t.volshow = 100;
            }
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              el('div', { class: 'resholderbig tex19px future padd20left' }, () => {
                el('div', { class: 'left' }, () => {
                  el('strong', {}, () => {
                    text('VOLUME (');
                    show(t.volshow, '_volshow');
                    text('%)');
                  });
                });
              });
              el('div', { class: 'resholder' }, () => {
                if (s.vol >= 2) {
                  text(' ');
                  link('-', 'OptionsMenu2', () => {
                    s.vol -= 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">-</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.vol <= 4) {
                  link('+', 'OptionsMenu2', () => {
                    s.vol += 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">Max!</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex19px future padd20left"><div class="left"><strong>NSFW PICS</strong>' +
                  '</div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.nsfw === 1) {
                  text(' ');
                  action('show', () => {
                    text(' ');
                    goto('OptionsMenu2');
                    text(' ');
                    delete s.nsfw;
                    text(' ');
                  });
                } else {
                  html('<p class="ulvsmallselect">show</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.nsfw === undefined) {
                  link('hide', 'OptionsMenu2', () => {
                    s.nsfw = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">hide</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex19px future padd20left"><div class="left"><strong>MEASUREMENT</strong>' +
                  '</div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.measure === 1) {
                  text(' ');
                  link('imperial', 'OptionsMenu2', () => {
                    s.measure = 2;
                  });
                } else {
                  html('<p class="ulvsmallselect">imperial</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.measure === 2) {
                  link('metric', 'OptionsMenu2', () => {
                    s.measure = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">metric</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex19px future padd20left"><div class="left"><strong>CLOCK</strong></div>' +
                  '</div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.clock === 1) {
                  text(' ');
                  link('12-hour', 'OptionsMenu2', () => {
                    s.clock = 2;
                  });
                } else {
                  html('<p class="ulvsmallselect">12-hour</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.clock === 2) {
                  link('24-hour', 'OptionsMenu2', () => {
                    s.clock = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">24-hour</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex19px future padd20left"><div class="left"><strong>AUTOSAVE</strong>' +
                  '</div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.autosave !== 0) {
                  text(' ');
                  link('Off', 'OptionsMenu2', () => {
                    s.autosave = 0;
                  });
                } else {
                  html('<p class="ulvsmallselect">Off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.autosave !== 1) {
                  text(' ');
                  link('On', 'OptionsMenu2', () => {
                    s.autosave = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">On</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex19px future padd20left"><div class="left"><strong>' +
                  'AUTOSAVE PERIOD</strong></div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.autosaveperiod !== 1) {
                  text(' ');
                  link('Daily', 'OptionsMenu2', () => {
                    s.autosaveperiod = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">Daily</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.autosaveperiod !== 2) {
                  text(' ');
                  link('Weekly', 'OptionsMenu2', () => {
                    s.autosaveperiod = 2;
                  });
                } else {
                  html('<p class="ulvsmallselect">Weekly</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.autosaveperiod !== 3) {
                  text(' ');
                  link('Monthly', 'OptionsMenu2', () => {
                    s.autosaveperiod = 3;
                  });
                } else {
                  html('<p class="ulvsmallselect">Monthly</p>');
                }
              });
            });
          }
          text(' ');
          if (s.optionspage === 2) {
            el('div', { class: 'headsign' }, () => {
              html('HOUSEHOLD<br><div class="tex5px"><br></div>');
              el('div', { class: 'tex15px' }, () => {
                html('<strong>PAGE</strong> ');
                show(s.optionspage, '$optionspage');
              });
            });
            html('<br>');
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex19px future padd20left"><div class="left"><strong>NURSERY AGING</strong>' +
                  '</div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.nurseage !== 1) {
                  text(' ');
                  link('Normal', 'OptionsMenu2', () => {
                    s.nurseage = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">normal</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.nurseage !== 10) {
                  text(' ');
                  link('x10', 'OptionsMenu2', () => {
                    s.nurseage = 10;
                  });
                } else {
                  html('<p class="ulvsmallselect">x10</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.nurseage !== 100) {
                  text(' ');
                  link('x100', 'OptionsMenu2', () => {
                    s.nurseage = 100;
                  });
                } else {
                  html('<p class="ulvsmallselect">x100</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex19px future padd20left"><div class="left"><strong>PREGNANCIES</strong>' +
                  '</div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.pregage !== 1) {
                  text(' ');
                  link('Normal', 'OptionsMenu2', () => {
                    s.pregage = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">normal</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.pregage !== 2) {
                  text(' ');
                  link('x2', 'OptionsMenu2', () => {
                    s.pregage = 2;
                  });
                } else {
                  html('<p class="ulvsmallselect">x2</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.pregage !== 10) {
                  text(' ');
                  link('x10', 'OptionsMenu2', () => {
                    s.pregage = 10;
                  });
                } else {
                  html('<p class="ulvsmallselect">x10</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex19px future padd20left"><div class="left"><strong>OFFSPRING</strong>' +
                  '</div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.birthsex !== 1) {
                  text(' ');
                  link('75% girls', 'OptionsMenu2', () => {
                    s.birthsex = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">75% girls</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.birthsex !== 2) {
                  text(' ');
                  link('Equal', 'OptionsMenu2', () => {
                    s.birthsex = 2;
                  });
                } else {
                  html('<p class="ulvsmallselect">Equal</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.birthsex !== 3) {
                  text(' ');
                  link('75% boys', 'OptionsMenu2', () => {
                    s.birthsex = 3;
                  });
                } else {
                  html('<p class="ulvsmallselect">75% boys</p>');
                }
              });
            });
            html('<div class="headsign">MC</div>');
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex19px future padd20left"><div class="left"><strong>' +
                  'AGING (MC only)</strong></div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.stopage === 1) {
                  text(' ');
                  action('normal', () => {
                    text(' ');
                    goto('OptionsMenu2');
                    text(' ');
                    delete s.stopage;
                    text(' ');
                  });
                } else {
                  html('<p class="ulvsmallselect">normal</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.stopage === undefined) {
                  link('freeze', 'OptionsMenu2', () => {
                    s.stopage = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">freeze</p>');
                }
              });
            });
          }
          text(' ');
          if (s.optionspage === 3) {
            el('div', { class: 'headsign' }, () => {
              html('MODS<br><div class="tex5px"><br></div>');
              el('div', { class: 'tex15px' }, () => {
                html('<strong>PAGE</strong> ');
                show(s.optionspage, '$optionspage');
              });
            });
            html('<br>');
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex16px future padd10left"><div class="left"><div class="tex4px"><br></div>' +
                  '<strong>NPC HEALTH BAR</strong></div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.duck1 === 0) {
                  link('off', 'OptionsMenu2', () => {
                    s.duck1 = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.duck1 === 1) {
                  text(' ');
                  link('On', 'OptionsMenu2', () => {
                    s.duck1 = 0;
                  });
                } else {
                  html('<p class="ulvsmallselect">on</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex16px future padd10left"><div class="left"><div class="tex4px"><br></div>' +
                  '<strong>RELIGION SOUNDS</strong></div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.relsound === 0) {
                  link('off', 'OptionsMenu2', () => {
                    s.relsound = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.relsound === 1) {
                  text(' ');
                  link('On', 'OptionsMenu2', () => {
                    s.relsound = 0;
                  });
                } else {
                  html('<p class="ulvsmallselect">on</p>');
                }
              });
            });
            if (s.invhold >= 25) {
              el('div', { class: 'row ulvsmall padd70right' }, () => {
                html(
                  '<div class="resholderbig tex16px future padd10left"><div class="left"><div class="tex4px"><br></div>' +
                    '<strong>x3 UPGRADE ACTIONS</strong></div></div>',
                );
                el('div', { class: 'resholder' }, () => {
                  if (s.duck2 === 1) {
                    link('off', 'OptionsMenu2', () => {
                      s.duck2 = 0;
                    });
                  } else {
                    html('<p class="ulvsmallselect">off</p>');
                  }
                });
                el('div', { class: 'resholder' }, () => {
                  if (s.duck2 === 0) {
                    text(' ');
                    link('On', 'OptionsMenu2', () => {
                      s.duck2 = 1;
                    });
                  } else {
                    html('<p class="ulvsmallselect">on</p>');
                  }
                });
              });
            }
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex16px future padd10left"><div class="left"><div class="tex4px"><br></div>' +
                  '<strong>LINEMOD</strong></div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.linemod === true) {
                  link('off', 'OptionsMenu2', () => {
                    s.linemod = false;
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.linemod !== true) {
                  text(' ');
                  link('On', 'OptionsMenu2', () => {
                    s.linemod = true;
                    s.gotofac = false;
                    s.gotoother = false;
                    s.gotoman = false;
                    s.cheats = false;
                    s.debugg = false;
                  });
                } else {
                  html('<p class="ulvsmallselect">on</p>');
                }
              });
            });
            if (s.checksand === true) {
              text(' ');
              if (s.sandman2 === 1) {
                text(' ');
                for (t.sand of values(s.npc)) {
                  text(' ');
                  t.sand.sandman = 1;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.sandman2 === 0) {
                text(' ');
                for (t.sand of values(s.npc)) {
                  text(' ');
                  t.sand.sandman = 0;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              delete s.checksand;
              text(' ');
            }
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex16px future padd10left"><div class="left"><div class="tex4px"><br></div>' +
                  "<strong>SANDMAN'S PICS</strong></div></div>",
              );
              el('div', { class: 'resholder' }, () => {
                if (s.sandman2 === 1) {
                  link('off', 'OptionsMenu2', () => {
                    s.sandman2 = 0;
                    s.checksand = true;
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.sandman2 !== 1) {
                  text(' ');
                  link('On', 'OptionsMenu2', () => {
                    s.sandman2 = 1;
                    s.checksand = true;
                  });
                } else {
                  html('<p class="ulvsmallselect">on</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              el('div', { class: 'resholderbig tex16px future padd10left' }, () => {
                el('div', { class: 'left' }, () => {
                  html('<div class="tex4px"><br></div>');
                  el('strong', {}, () => {
                    hovertip('x10 aging speed up until the age of 18 (all NPCs).', () => {
                      text('KIDS AGE x10');
                    });
                  });
                });
              });
              el('div', { class: 'resholder' }, () => {
                if (s.speedkids === 1) {
                  link('off', 'OptionsMenu2', () => {
                    s.speedkids = 0;
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.speedkids !== 1) {
                  text(' ');
                  link('On', 'OptionsMenu2', () => {
                    s.speedkids = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">on</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              el('div', { class: 'resholderbig tex16px future padd10left' }, () => {
                el('div', { class: 'left' }, () => {
                  html('<div class="tex4px"><br></div>');
                  el('strong', {}, () => {
                    hovertip('Auto-unassign followers at Conclude day.', () => {
                      text('DISMISSED!');
                    });
                  });
                });
              });
              el('div', { class: 'resholder' }, () => {
                if (s.dissa === 1) {
                  link('off', 'OptionsMenu2', () => {
                    s.dissa = 0;
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.dissa !== 1) {
                  text(' ');
                  link('On', 'OptionsMenu2', () => {
                    s.dissa = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">on</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              el('div', { class: 'resholderbig tex16px future padd10left' }, () => {
                el('div', { class: 'left' }, () => {
                  html('<div class="tex4px"><br></div>');
                  el('strong', {}, () => {
                    hovertip(
                      () => {
                        html(
                          '<center>Replace various generic images with animations.<br>' +
                            'Requires separate mod archive download!</center>',
                        );
                      },
                      () => {
                        text('ANIMATIONS');
                      },
                    );
                  });
                });
              });
              el('div', { class: 'resholder' }, () => {
                if (s.macevid === 1) {
                  link('off', 'OptionsMenu2', () => {
                    s.macevid = 0;
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.macevid !== 1) {
                  text(' ');
                  link('On', 'OptionsMenu2', () => {
                    s.macevid = 1;
                  });
                } else {
                  html('<p class="ulvsmallselect">on</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex16px future padd10left"><div class="left"><div class="tex4px"><br></div>' +
                  '<strong>OLD MENU ARROWS</strong></div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.nogroups === true) {
                  link('Off', 'OptionsMenu2', () => {
                    s.nogroups = false;
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.nogroups !== true) {
                  text(' ');
                  link('on', 'OptionsMenu2', () => {
                    s.nogroups = true;
                  });
                } else {
                  html('<p class="ulvsmallselect">on</p>');
                }
              });
            });
          }
          text('  ');
          if (s.optionspage === 4) {
            el('div', { class: 'headsign' }, () => {
              html('MODS II<br><div class="tex5px"><br></div>');
              el('div', { class: 'tex15px' }, () => {
                html('<strong>PAGE</strong> ');
                show(s.optionspage, '$optionspage');
              });
            });
            html('<br>');
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex16px future padd10left"><div class="left"><div class="tex4px"><br></div>' +
                  '<strong>NEW WEAPON SLOTS</strong></div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.newweapons === true) {
                  link('Off', 'OptionsMenu2', () => {
                    s.newweapons = false;
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.newweapons !== true) {
                  text(' ');
                  link('on', 'OptionsMenu2', () => {
                    s.newweapons = true;
                  });
                } else {
                  html('<p class="ulvsmallselect">on</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex16px future padd10left"><div class="left"><div class="tex4px"><br></div>' +
                  '<strong>SALARY DEMANDS</strong></div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.demandsal === true) {
                  link('Off', 'OptionsMenu2', () => {
                    s.demandsal = false;
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.demandsal !== true) {
                  text(' ');
                  link('on', 'OptionsMenu2', () => {
                    s.demandsal = true;
                  });
                } else {
                  html('<p class="ulvsmallselect">on</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              html(
                '<div class="resholderbig tex16px future padd10left"><div class="left"><div class="tex4px"><br></div>' +
                  '<strong>HOME NEWS</strong></div></div>',
              );
              el('div', { class: 'resholder' }, () => {
                if (s.newsoff !== true) {
                  link('hide', 'OptionsMenu2', () => {
                    s.newsoff = true;
                  });
                } else {
                  html('<p class="ulvsmallselect">hide</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.newsoff === true) {
                  text(' ');
                  link('show', 'OptionsMenu2', () => {
                    s.newsoff = false;
                  });
                } else {
                  html('<p class="ulvsmallselect">show</p>');
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right' }, () => {
              if (s.quest_dengi === undefined) {
                if (s.dengi_init === true) {
                  text(' ');
                  s.dengi_days = 500;
                  text(' ');
                  s.dengi_days += s.days;
                  text(' ');
                  delete s.dengi_init;
                  text(' ');
                }
                t.ddays = s.dengi_days;
                t.ddays -= s.days;
                if (t.ddays < 0) {
                  t.ddays = 0;
                }
                el('div', { class: 'resholderbig tex16px future padd10left' }, () => {
                  el('div', { class: 'left' }, () => {
                    html('<div class="tex4px"><br></div>');
                    el('strong', {}, () => {
                      if (s.dengi_days >= 0) {
                        el('div', { class: 'tex14px' }, () => {
                          text('INVASION IN ');
                          print(setup.formatNumber(t.ddays));
                          text(' DAYS!');
                        });
                      } else {
                        text('DENGI INVASION ');
                      }
                    });
                  });
                });
                if (s.dengi_days === undefined) {
                  el('div', { class: 'resholder' }, () => {
                    if (s.dengi_days >= 0) {
                      link('Off', 'OptionsMenu2', () => {
                        s.nogroups = false;
                      });
                    } else {
                      html('<p class="ulvsmallselect">off</p>');
                    }
                  });
                  el('div', { class: 'resholder' }, () => {
                    if (s.dengi_days === undefined) {
                      text(' ');
                      link('on', 'OptionsMenu2', () => {
                        s.dengi_init = true;
                      });
                    } else {
                      html('<p class="ulvsmallselect">on</p>');
                    }
                  });
                }
                text(' ');
                if (s.dengi_days >= 0) {
                  el('div', { class: 'resholder' }, () => {
                    if (s.dengi_days >= 26) {
                      link('-25 days', 'OptionsMenu2', () => {
                        s.dengi_days -= 25;
                      });
                    } else {
                      html('<p class="ulvsmallselect">-25 days</p>');
                    }
                  });
                  el('div', { class: 'resholder' }, () => {
                    link('+25 days', 'OptionsMenu2', () => {
                      s.dengi_days += 25;
                    });
                  });
                }
                text(' ');
              }
            });
          }
          text('    ');
          if (s.optionspage === 5) {
            el('div', { class: 'headsign' }, () => {
              html('HOUSE WARS MODULES<br>');
              el('div', { class: 'tex15px' }, () => {
                text('PAGE ');
                show(s.optionspage, '$optionspage');
              });
            });
            html('<div class="signvendor" style="margin:10px 0 12px">Family &amp; Genetics</div>');
            el(
              'div',
              {
                class: 'raana-module-scroll-v16154',
                style:
                  'max-height:570px;overflow-y:auto;overflow-x:hidden;box-sizing:border-box;padding:0 15px 12px 8px;',
              },
              () => {
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    el(
                      'div',
                      {
                        class: 'tex16px future',
                        style:
                          'min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;',
                      },
                      () => {
                        html('<strong>GENETICS</strong> ');
                        el('span', { class: 'raana-help-v170' }, () => {
                          action(
                            () => {
                              image(s.imgpath + 'Butt/question.png');
                            },
                            () => {
                              popup('RaanaExpandedHelpChildrenV1677');
                            },
                          );
                        });
                        html(
                          '<br>' +
                            '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                            'Inherited potential and genetic bonuses. OFF removes unapplied potential.</span>',
                        );
                      },
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('children')) {
                        action('off', () => {
                          setup.raanaGeneticsRequestOffV16150();
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('children')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaExpandedSetV1677('children', true);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>NPC PREGNANCY</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Allow new NPC-to-NPC conceptions. Existing pregnancies continue.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('npc_pregnancy')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('npc_pregnancy');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('npc_pregnancy')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('npc_pregnancy', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>CHILD DEVELOPMENT</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable new weapon specializations and Stage Prodigy (genetic parent data required). Nitōjutsu also requires Dual Power Katana.</span>' +
                        '</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('child_development')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('child_development');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('child_development')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('child_development', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>DYNASTIC TRAITS</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable dynastic inheritance and effects. Existing carriers remain recorded.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('dynasty')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('dynasty');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('dynasty')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('dynasty', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>FACTION SEND-OFF</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable House send-offs. OFF removes newly tracked income and unprotected Loyalty gains; older untracked rewards remain.</span>' +
                        '</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('sendoff')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('sendoff');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('sendoff')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('sendoff', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>GENEALOGY</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Show Father and Family Tree. Family records remain.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('genealogy')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('genealogy');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('genealogy')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('genealogy', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>INHERITED APPEARANCE</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'New descendants may inherit an original ancestor’s appearance every third generation. Adult artwork only. OFF prevents new inheritance; existing references remain.</span>' +
                        '</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('inherited_appearance')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('inherited_appearance');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('inherited_appearance')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('inherited_appearance', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>NURSERY EXPANSION</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Allow new rooms. Existing rooms remain.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('nursery')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('nursery');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('nursery')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('nursery', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>HEIR</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable the title and daily benefits. OFF revokes the title.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('heir')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('heir');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('heir')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('heir', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                html(
                  '<div class="tex12px" style="margin:12px 8px">' +
                    'Settings are saved with your playthrough. Destructive changes require confirmation.</div>',
                );
              },
            );
          }
          text(' ');
          if (s.optionspage === 6) {
            el('div', { class: 'headsign' }, () => {
              html('HOUSE WARS MODULES<br>');
              el('div', { class: 'tex15px' }, () => {
                text('PAGE ');
                show(s.optionspage, '$optionspage');
              });
            });
            html('<div class="signvendor" style="margin:10px 0 12px">Household</div>');
            el(
              'div',
              {
                class: 'raana-module-scroll-v16154',
                style:
                  'max-height:570px;overflow-y:auto;overflow-x:hidden;box-sizing:border-box;padding:0 15px 12px 8px;',
              },
              () => {
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    el(
                      'div',
                      {
                        class: 'tex16px future',
                        style:
                          'min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;',
                      },
                      () => {
                        html('<strong>MANHUNTER OUTPOST</strong> ');
                        el('span', { class: 'raana-help-v170' }, () => {
                          action(
                            () => {
                              image(s.imgpath + 'Butt/question.png');
                            },
                            () => {
                              popup('RaanaExpandedHelpManhunterV1677');
                            },
                          );
                        });
                        html(
                          '<br>' +
                            '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                            'Outpost property, jobs and facilities. Empty all dedicated slots before OFF.</span>',
                        );
                      },
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('manhunter')) {
                        action('off', () => {
                          setup.raanaPropertyRequestOffV16155('manhunter');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('manhunter')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaExpandedSetV1677('manhunter', true);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    el(
                      'div',
                      {
                        class: 'tex16px future',
                        style:
                          'min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;',
                      },
                      () => {
                        html('<strong>GARRISON</strong> ');
                        el('span', { class: 'raana-help-v170' }, () => {
                          action(
                            () => {
                              image(s.imgpath + 'Butt/question.png');
                            },
                            () => {
                              popup('RaanaExpandedHelpGarrisonV1677');
                            },
                          );
                        });
                        html(
                          '<br>' +
                            '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                            'Redhaven military property. Empty all dedicated slots before OFF.</span>',
                        );
                      },
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('garrison')) {
                        action('off', () => {
                          setup.raanaPropertyRequestOffV16155('garrison');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('garrison')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaExpandedSetV1677('garrison', true);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>HOUSE RULES</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable additional adult Family controls.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('house_rules')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('house_rules');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('house_rules')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('house_rules', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>NPC GENERATION</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Remove final random Melee and Dexterity caps.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('npc_generation')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('npc_generation');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('npc_generation')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('npc_generation', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>CLASSROOM</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable the Household classroom and its jobs. OFF removes room investments and assignments.</span>' +
                        '</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('classroom')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('classroom');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('classroom')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('classroom', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>NPC TITLES</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Allow the Manny title. OFF revokes existing Mannies; Nanny and Heir are unaffected.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('npc_titles')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('npc_titles');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('npc_titles')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('npc_titles', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                html(
                  '<div class="tex12px" style="margin:12px 8px">' +
                    'Settings are saved with your playthrough. Destructive changes require confirmation.</div>',
                );
              },
            );
          }
          text(' ');
          if (s.optionspage === 7) {
            el('div', { class: 'headsign' }, () => {
              html('HOUSE WARS MODULES<br>');
              el('div', { class: 'tex15px' }, () => {
                text('PAGE ');
                show(s.optionspage, '$optionspage');
              });
            });
            html('<div class="signvendor" style="margin:10px 0 12px">Economy &amp; Properties</div>');
            el(
              'div',
              {
                class: 'raana-module-scroll-v16154',
                style:
                  'max-height:570px;overflow-y:auto;overflow-x:hidden;box-sizing:border-box;padding:0 15px 12px 8px;',
              },
              () => {
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    el(
                      'div',
                      {
                        class: 'tex16px future',
                        style:
                          'min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;',
                      },
                      () => {
                        html('<strong>MINE EXPANSIONS</strong> ');
                        el('span', { class: 'raana-help-v170' }, () => {
                          action(
                            () => {
                              image(s.imgpath + 'Butt/question.png');
                            },
                            () => {
                              popup('RaanaExpandedHelpMinesV1677');
                            },
                          );
                        });
                        html(
                          '<br>' +
                            '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                            'Extra mine production, transport, relocation and security.</span>',
                        );
                      },
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('mines')) {
                        action('off', () => {
                          setup.raanaExpandedSetV1677('mines', false);
                          goto('OptionsMenu2');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('mines')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaExpandedSetV1677('mines', true);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>SCAVENGER</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable the Dexterity Merchandise multiplier.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('scavenger')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('scavenger');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('scavenger')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('scavenger', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>CUSTOM TRADING</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable custom purchase quantities in supported shops.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('custom_trading');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('custom_trading')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('custom_trading', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>CAPTIVE DISPATCH</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Allow direct captive transfers to unlocked destinations.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('captive_dispatch')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('captive_dispatch');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('captive_dispatch')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('captive_dispatch', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>STREET CRIMINAL</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable the job. OFF removes current and remembered assignments.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('street_criminal')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('street_criminal');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('street_criminal')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('street_criminal', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>ZAPIN FIELDS</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable additional guard transfers and previews. OFF retains existing guards and Stability.</span>' +
                        '</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('zapin')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('zapin');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('zapin')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('zapin', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                html(
                  '<div class="tex12px" style="margin:12px 8px">' +
                    'Settings are saved with your playthrough. Destructive changes require confirmation.</div>',
                );
              },
            );
          }
          text(' ');
          if (s.optionspage === 8) {
            el('div', { class: 'headsign' }, () => {
              html('HOUSE WARS MODULES<br>');
              el('div', { class: 'tex15px' }, () => {
                text('PAGE ');
                show(s.optionspage, '$optionspage');
              });
            });
            html('<div class="signvendor" style="margin:10px 0 12px">Combat &amp; Story</div>');
            el(
              'div',
              {
                class: 'raana-module-scroll-v16154',
                style:
                  'max-height:570px;overflow-y:auto;overflow-x:hidden;box-sizing:border-box;padding:0 15px 12px 8px;',
              },
              () => {
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    el(
                      'div',
                      {
                        class: 'tex16px future',
                        style:
                          'min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;',
                      },
                      () => {
                        html('<strong>DUAL POWER KATANA</strong> ');
                        el('span', { class: 'raana-help-v170' }, () => {
                          action(
                            () => {
                              image(s.imgpath + 'Butt/question.png');
                            },
                            () => {
                              popup('RaanaExpandedHelpKatanaV1677');
                            },
                          );
                        });
                        html(
                          '<br>' +
                            '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                            'Dual Power Katana and Nitōjutsu access. Unequip the weapon before OFF.</span>',
                        );
                      },
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('katana')) {
                        action('off', () => {
                          setup.raanaKatanaRequestOffV16163();
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('katana')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaExpandedSetV1677('katana', true);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    el(
                      'div',
                      {
                        class: 'tex16px future',
                        style:
                          'min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;',
                      },
                      () => {
                        html('<strong>URBAN TITANS</strong> ');
                        el('span', { class: 'raana-help-v170' }, () => {
                          action(
                            () => {
                              image(s.imgpath + 'Butt/question.png');
                            },
                            () => {
                              popup('RaanaExpandedHelpUrbanWarningV1677');
                            },
                          );
                        });
                        html(
                          '<br>' +
                            '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                            'Story and unique NPCs. Reset requires confirmation; pending events may block OFF.</span>',
                        );
                      },
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('urban')) {
                        action('off', () => {
                          setup.raanaUrbanRequestOffV16164();
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('urban')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaExpandedSetV1677('urban', true);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    el(
                      'div',
                      {
                        class: 'tex16px future',
                        style:
                          'min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;',
                      },
                      () => {
                        html('<strong>TRAVEL AMBUSH</strong> ');
                        el('span', { class: 'raana-help-v170' }, () => {
                          action(
                            () => {
                              image(s.imgpath + 'Butt/question.png');
                            },
                            () => {
                              popup('RaanaExpandedHelpAmbushV1677');
                            },
                          );
                        });
                        html(
                          '<br>' +
                            '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                            'Random travel ambushes. Existing encounters can finish.</span>',
                        );
                      },
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('ambush')) {
                        action('off', () => {
                          setup.raanaExpandedSetV1677('ambush', false);
                          goto('OptionsMenu2');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('ambush')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaExpandedSetV1677('ambush', true);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>WEALTH-BASED RAIDS</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable triple wealth-related raid modifiers. OFF restores the original modifiers.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('wealth_raids')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('wealth_raids');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('wealth_raids')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('wealth_raids', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>NPC COMBAT IMPROVEMENTS</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable the extra Aesir follower damage bonus at Devotion 100. OFF restores vanilla damage.</span>' +
                        '</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('npc_combat')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('npc_combat');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('npc_combat')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('npc_combat', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>SOCIAL EVENTS</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable the independent social proposal roll engine. No automatic events are currently attached.</span>' +
                        '</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('social_events')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('social_events');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('social_events')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('social_events', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                html(
                  '<div class="tex12px" style="margin:12px 8px">' +
                    'Settings are saved with your playthrough. Destructive changes require confirmation.</div>',
                );
              },
            );
          }
          text(' ');
          if (s.optionspage === 9) {
            el('div', { class: 'headsign' }, () => {
              html('HOUSE WARS MODULES<br>');
              el('div', { class: 'tex15px' }, () => {
                text('PAGE ');
                show(s.optionspage, '$optionspage');
              });
            });
            html('<div class="signvendor" style="margin:10px 0 12px">Factions &amp; Politics</div>');
            el(
              'div',
              {
                class: 'raana-module-scroll-v16154',
                style:
                  'max-height:570px;overflow-y:auto;overflow-x:hidden;box-sizing:border-box;padding:0 15px 12px 8px;',
              },
              () => {
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    el(
                      'div',
                      {
                        class: 'tex16px future',
                        style:
                          'min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;',
                      },
                      () => {
                        html('<strong>HOUSE WARS</strong> ');
                        el('span', { class: 'raana-help-v170' }, () => {
                          action(
                            () => {
                              image(s.imgpath + 'Butt/question.png');
                            },
                            () => {
                              popup('RaanaExpandedHelpWarsV1677');
                            },
                          );
                        });
                        html(
                          '<br>' +
                            '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                            'House warfare and related restrictions. Pending events may block OFF.</span>',
                        );
                      },
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('wars')) {
                        action('off', () => {
                          if (setup.raanaExpandedSetV1677('wars', false)) {
                            goto('OptionsMenu2');
                          } else {
                            setup.raanaWarOffDialogV16161();
                          }
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaExpandedEnabledV1677('wars')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaExpandedSetV1677('wars', true);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>GREAT HOUSE DONATIONS</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Allow additional donations to Cyker, Bellemme and Teresto. Existing Standing and Power remain.</span>' +
                        '</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('house_donations')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('house_donations');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('house_donations')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('house_donations', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>HOUSE POLITICS</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable the daily civic politics roll and policy menu. Existing city values and policies remain. Wars and Garrison effects are independent.</span>' +
                        '</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('house_politics')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('house_politics');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('house_politics')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('house_politics', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>FACTION INCOME</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable additional Standing-100 income and Loyalty income scaling. OFF restores vanilla income calculations; war restrictions remain.</span>' +
                        '</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('faction_income')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('faction_income');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('faction_income')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('faction_income', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>DECLARE MASTER</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Allow new faction takeovers. OFF preserves conquered factions and their existing effects; resolve scheduled takeovers first.</span>' +
                        '</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('declare_master')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('declare_master');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('declare_master')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('declare_master', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>EXTENDED STANDING</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Remove selected vanilla Standing-70 caps. OFF preserves previously reached values and Heir rewards.</span>' +
                        '</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('standing_caps')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('standing_caps');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('standing_caps')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('standing_caps', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>FACTION LOYALTY</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable Loyalty scaling, ordinary Loyalty changes, low-Loyalty raids and Loyalty-based takeovers. OFF preserves saved values and Heir rewards.</span>' +
                        '</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('faction_loyalty')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('faction_loyalty');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('faction_loyalty')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('faction_loyalty', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                html(
                  '<div class="tex12px" style="margin:12px 8px">' +
                    'Settings are saved with your playthrough. Destructive changes require confirmation.</div>',
                );
              },
            );
          }
          text(' ');
          if (s.optionspage === 10) {
            el('div', { class: 'headsign' }, () => {
              html('HOUSE WARS MODULES<br>');
              el('div', { class: 'tex15px' }, () => {
                text('PAGE ');
                show(s.optionspage, '$optionspage');
              });
            });
            html('<div class="signvendor" style="margin:10px 0 12px">Interface &amp; Utilities</div>');
            el(
              'div',
              {
                class: 'raana-module-scroll-v16154',
                style:
                  'max-height:570px;overflow-y:auto;overflow-x:hidden;box-sizing:border-box;padding:0 15px 12px 8px;',
              },
              () => {
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>UNIQUE NPC INDICATOR</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Show the gold star for unique NPCs. Identity records are retained.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('unique_indicator')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('unique_indicator');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('unique_indicator')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('unique_indicator', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>QUICK SAVE / LOAD</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Enable F6/F7 protected quick save and load. Existing quick saves remain.</span></div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('quick_save')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('quick_save');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('quick_save')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('quick_save', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    class: 'raana-module-row-v16154',
                    style:
                      'display:grid;grid-template-columns:minmax(0,1fr) 98px 98px;align-items:center;gap:8px;min-height:72px;padding:10px 4px;border-bottom:1px solid #8885;box-sizing:border-box;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future" style="min-width:0;text-align:left;overflow-wrap:anywhere;white-space:normal;line-height:1.25;">' +
                        '<strong>NPC REPORTS</strong><br>' +
                        '<span class="tex12px" style="font-weight:normal;text-transform:none;letter-spacing:normal;white-space:normal">' +
                        'Show relationships and birthdays before individual NPC changes. OFF restores the original order.</span>' +
                        '</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('npc_reports')) {
                        action('off', () => {
                          setup.raanaModuleRequestOffV16146('npc_reports');
                        });
                      } else {
                        html('<p class="ulvsmallselect">off</p>');
                      }
                    });
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      if (setup.raanaModuleEnabledV16146('npc_reports')) {
                        html('<p class="ulvsmallselect">on</p>');
                      } else {
                        action('on', () => {
                          setup.raanaModuleSetV16146('npc_reports', true, false);
                          goto('OptionsMenu2');
                        });
                      }
                    });
                  },
                );
                el(
                  'div',
                  {
                    style:
                      'margin:12px 4px;padding:12px 4px;border-bottom:1px solid #8885;text-align:left;line-height:1.35;',
                  },
                  () => {
                    html(
                      '<div class="tex16px future"><strong>SAVE STORAGE</strong></div>' +
                        '<div class="tex12px" style="margin:6px 0 10px;">' +
                        'Independent save-slot compression is ON by default. The vanilla game cannot read the compressed browser archive in the same browser profile. Before returning to vanilla, restore its original save format. This affects all browser slots, including autosave and quick saves, and disables automatic compression in this browser profile. It does not remove mod data from saves. Close other game tabs first and export important saves before continuing.</div>',
                    );
                    el('div', { class: 'ulvsmall', style: 'text-align:center;' }, () => {
                      action('Restore Vanilla Save Format', () => {
                        setup.raanaRestoreVanillaSaveFormatV16171();
                      });
                    });
                  },
                );
                html(
                  '<div class="tex12px" style="margin:12px 8px">' +
                    'Settings are saved with your playthrough. Destructive changes require confirmation.</div>',
                );
              },
            );
          }
          if (s.vol === 1) {
            text(' ');
            masterAudio('volume', 0.1);
            text(' ');
          }
          if (s.vol === 2) {
            text(' ');
            masterAudio('volume', 0.25);
            text(' ');
          }
          if (s.vol === 3) {
            text(' ');
            masterAudio('volume', 0.5);
            text(' ');
          }
          if (s.vol === 4) {
            text(' ');
            masterAudio('volume', 0.75);
            text(' ');
          }
          if (s.vol === 5) {
            text(' ');
            masterAudio('volume', 1);
            text(' ');
          }
        });
      });
    });
  });
  s.wasino = true;
}
