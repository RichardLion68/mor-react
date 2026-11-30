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
                  if (s.optionspage <= 4) {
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
              el('div', { class: 'resholder' }, () => {
                if (s.pregage !== 100) {
                  text(' ');
                  link('x100', 'OptionsMenu2', () => {
                    s.pregage = 100;
                  });
                } else {
                  html('<p class="ulvsmallselect">x100</p>');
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
                    hovertip('x30 aging speed up until the age of 18 (all NPCs).', () => {
                      text('KIDS AGE x30');
                    });
                  });
                });
              });
              el('div', { class: 'resholder' }, () => {
                if (s.speedkids === 2) {
                  link('off', 'OptionsMenu2', () => {
                    s.speedkids = 0;
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.speedkids !== 2) {
                  text(' ');
                  link('On', 'OptionsMenu2', () => {
                    s.speedkids = 2;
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
                      'Temporary test mode: x100 aging until age 18. Normal birthday checks are preserved.',
                      () => {
                        text('KIDS AGE x100 (TEST)');
                      },
                    );
                  });
                });
              });
              el('div', { class: 'resholder' }, () => {
                if (s.speedkids === 3) {
                  link('off', 'OptionsMenu2', () => {
                    s.speedkids = 0;
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.speedkids !== 3) {
                  link('On', 'OptionsMenu2', () => {
                    s.speedkids = 3;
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
          text('  ');
          if (s.optionspage === 5) {
            el('div', { class: 'headsign' }, () => {
              html('HOUSE WARS<br><div class="tex5px"><br></div>');
              el('div', { class: 'tex15px' }, () => {
                html('<strong>PAGE</strong> ');
                show(s.optionspage, '$optionspage');
              });
            });
            html(
              '<br><div class="tex12px" style="margin:0 24px 16px 24px">' +
                'Choose which additions to include in this game. Settings are saved with your playthrough.</div>',
            );
            el('div', { class: 'row ulvsmall padd70right raana-expanded-row-v1679' }, () => {
              el('div', { class: 'resholderbig tex16px future padd10left' }, () => {
                el('div', { class: 'left raana-expanded-label-v1679' }, () => {
                  html('<div class="tex4px"><br></div><strong>MANHUNTER OUTPOST</strong> ');
                  el('span', { class: 'raana-expanded-help-v1679' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/question.png');
                      },
                      () => {
                        popup('RaanaExpandedHelpManhunterV1677');
                      },
                    );
                  });
                });
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('manhunter')) {
                  html('<p class="ulvsmallused">off</p>');
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('manhunter')) {
                  html('<p class="ulvsmallselect">on</p>');
                } else {
                  action('on', () => {
                    setup.raanaExpandedSetV1677('manhunter', true);
                    goto('OptionsMenu2');
                  });
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right raana-expanded-row-v1679' }, () => {
              el('div', { class: 'resholderbig tex16px future padd10left' }, () => {
                el('div', { class: 'left raana-expanded-label-v1679' }, () => {
                  html('<div class="tex4px"><br></div><strong>GARRISON</strong> ');
                  el('span', { class: 'raana-expanded-help-v1679' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/question.png');
                      },
                      () => {
                        popup('RaanaExpandedHelpGarrisonV1677');
                      },
                    );
                  });
                });
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('garrison')) {
                  html('<p class="ulvsmallused">off</p>');
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('garrison')) {
                  html('<p class="ulvsmallselect">on</p>');
                } else {
                  action('on', () => {
                    setup.raanaExpandedSetV1677('garrison', true);
                    goto('OptionsMenu2');
                  });
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right raana-expanded-row-v1679' }, () => {
              el('div', { class: 'resholderbig tex16px future padd10left' }, () => {
                el('div', { class: 'left raana-expanded-label-v1679' }, () => {
                  html('<div class="tex4px"><br></div><strong>CHILDREN &amp; GENETICS</strong> ');
                  el('span', { class: 'raana-expanded-help-v1679' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/question.png');
                      },
                      () => {
                        popup('RaanaExpandedHelpChildrenV1677');
                      },
                    );
                  });
                });
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('children')) {
                  html('<p class="ulvsmallused">off</p>');
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('children')) {
                  html('<p class="ulvsmallselect">on</p>');
                } else {
                  action('on', () => {
                    setup.raanaExpandedSetV1677('children', true);
                    goto('OptionsMenu2');
                  });
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right raana-expanded-row-v1679' }, () => {
              el('div', { class: 'resholderbig tex16px future padd10left' }, () => {
                el('div', { class: 'left raana-expanded-label-v1679' }, () => {
                  html('<div class="tex4px"><br></div><strong>DUAL POWER KATANA</strong> ');
                  el('span', { class: 'raana-expanded-help-v1679' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/question.png');
                      },
                      () => {
                        popup('RaanaExpandedHelpKatanaV1677');
                      },
                    );
                  });
                });
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('katana')) {
                  html('<p class="ulvsmallused">off</p>');
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('katana')) {
                  html('<p class="ulvsmallselect">on</p>');
                } else {
                  action('on', () => {
                    setup.raanaExpandedSetV1677('katana', true);
                    goto('OptionsMenu2');
                  });
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right raana-expanded-row-v1679' }, () => {
              el('div', { class: 'resholderbig tex16px future padd10left' }, () => {
                el('div', { class: 'left raana-expanded-label-v1679' }, () => {
                  html('<div class="tex4px"><br></div><strong>URBAN TITANS</strong> ');
                  el('span', { class: 'raana-expanded-help-v1679' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/question.png');
                      },
                      () => {
                        popup('RaanaExpandedHelpUrbanWarningV1677');
                      },
                    );
                  });
                });
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('urban')) {
                  html('<p class="ulvsmallused">off</p>');
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('urban')) {
                  html('<p class="ulvsmallselect">on</p>');
                } else {
                  action('on', () => {
                    setup.raanaExpandedSetV1677('urban', true);
                    goto('OptionsMenu2');
                  });
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right raana-expanded-row-v1679' }, () => {
              el('div', { class: 'resholderbig tex16px future padd10left' }, () => {
                el('div', { class: 'left raana-expanded-label-v1679' }, () => {
                  html('<div class="tex4px"><br></div><strong>TRAVEL AMBUSH</strong> ');
                  el('span', { class: 'raana-expanded-help-v1679' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/question.png');
                      },
                      () => {
                        popup('RaanaExpandedHelpAmbushV1677');
                      },
                    );
                  });
                });
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('ambush')) {
                  action('off', () => {
                    setup.raanaExpandedSetV1677('ambush', false);
                    goto('OptionsMenu2');
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('ambush')) {
                  html('<p class="ulvsmallselect">on</p>');
                } else {
                  action('on', () => {
                    setup.raanaExpandedSetV1677('ambush', true);
                    goto('OptionsMenu2');
                  });
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right raana-expanded-row-v1679' }, () => {
              el('div', { class: 'resholderbig tex16px future padd10left' }, () => {
                el('div', { class: 'left raana-expanded-label-v1679' }, () => {
                  html('<div class="tex4px"><br></div><strong>HOUSE WARS</strong> ');
                  el('span', { class: 'raana-expanded-help-v1679' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/question.png');
                      },
                      () => {
                        popup('RaanaExpandedHelpWarsV1677');
                      },
                    );
                  });
                });
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('wars')) {
                  action('off', () => {
                    setup.raanaExpandedSetV1677('wars', false);
                    goto('OptionsMenu2');
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('wars')) {
                  html('<p class="ulvsmallselect">on</p>');
                } else {
                  action('on', () => {
                    setup.raanaExpandedSetV1677('wars', true);
                    goto('OptionsMenu2');
                  });
                }
              });
            });
            el('div', { class: 'row ulvsmall padd70right raana-expanded-row-v1679' }, () => {
              el('div', { class: 'resholderbig tex16px future padd10left' }, () => {
                el('div', { class: 'left raana-expanded-label-v1679' }, () => {
                  html('<div class="tex4px"><br></div><strong>MINE EXPANSIONS</strong> ');
                  el('span', { class: 'raana-expanded-help-v1679' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Butt/question.png');
                      },
                      () => {
                        popup('RaanaExpandedHelpMinesV1677');
                      },
                    );
                  });
                });
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('mines')) {
                  action('off', () => {
                    setup.raanaExpandedSetV1677('mines', false);
                    goto('OptionsMenu2');
                  });
                } else {
                  html('<p class="ulvsmallselect">off</p>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (setup.raanaExpandedEnabledV1677('mines')) {
                  html('<p class="ulvsmallselect">on</p>');
                } else {
                  action('on', () => {
                    setup.raanaExpandedSetV1677('mines', true);
                    goto('OptionsMenu2');
                  });
                }
              });
            });
            html(
              '<div style="margin:8px 30px;font-size:13px">' +
                'Structural expansions remain ON once enabled. Ambushes, House Wars and Mine Expansions can be switched at any time.</div>',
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
