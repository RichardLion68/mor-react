// Migrated from Twine passage "OptionsMenu" (tags: gray no-transition menu).
import { UI, action, audio, el, goto, html, image, include, legacy, link, masterAudio, popup, s, text } from '../../api';

export const meta = { name: 'OptionsMenu', tags: ['gray', 'no-transition', 'menu'] };

export default function p_OptionsMenu() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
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
        el('div', { class: 'introleft' }, () => {
          el('div', { class: 'padd20left' }, () => {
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
                    link('Sandbox', 'OptionsMenu', () => {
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
                    link('normal', 'OptionsMenu', () => {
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
                  link('grimdark', 'OptionsMenu', () => {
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
                  link('1D100', 'OptionsMenu', () => {
                    s.dice = 1;
                  });
                });
              } else {
                html('<p class="ulsmallselect">1D100</p>');
              }
              text(' ');
              if (s.dice !== 2) {
                el('div', { class: 'ulsmall' }, () => {
                  link('2D50', 'OptionsMenu', () => {
                    s.dice = 2;
                  });
                });
              } else {
                html('<p class="ulsmallselect">2D50</p>');
              }
              text(' ');
              if (s.dice !== 3) {
                el('div', { class: 'ulsmall' }, () => {
                  link('5D20', 'OptionsMenu', () => {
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
                    goto('OptionsMenu');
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
        el('div', { class: 'introright' }, () => {
          html('<div class="headsign">GAME SETTINGS</div><br><div class="tex12px"><br></div>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorleft' }, () => {
              if (s.dev !== true) {
                html('<div class="signvendor">MUSIC</div>');
                if (s.sounds === true) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Off', 'OptionsMenu', () => {
                      s.sounds = false;
                      s.musicturn = 0;
                    });
                  });
                } else {
                  html('<p class="ulsmallselect"> Off </p>');
                }
                text(' ');
                if (s.sounds === false) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('On', 'OptionsMenu', () => {
                      s.sounds = true;
                      s.musicturn = 1;
                    });
                  });
                } else {
                  html('<p class="ulsmallselect">On</p>');
                }
                html('<br><br><div class="signvendor">SOUND EFFECTS</div>');
                if (s.effect === true) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Off', 'OptionsMenu', () => {
                      s.effect = false;
                    });
                  });
                } else {
                  html('<p class="ulsmallselect"> Off </p>');
                }
                text(' ');
                if (s.effect === false) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('On', 'OptionsMenu', () => {
                      s.effect = true;
                    });
                  });
                } else {
                  html('<p class="ulsmallselect">On</p>');
                }
                text(' ');
              }
              html('<br><br><div class="signvendor">NSFW PICS</div>');
              if (s.nsfw === undefined) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Hide', 'OptionsMenu', () => {
                    s.nsfw = 1;
                  });
                });
              } else {
                html('<p class="ulsmallselect">Hide</p>');
              }
              text(' ');
              if (s.nsfw === 1) {
                el('div', { class: 'ulsmall' }, () => {
                  action('show', () => {
                    text(' ');
                    goto('OptionsMenu');
                    text(' ');
                    delete s.nsfw;
                    text(' ');
                  });
                });
              } else {
                html('<p class="ulsmallselect">Show</p>');
              }
              html('<br>');
            });
            el('div', { class: 'vendorright' }, () => {
              html('<div class="signvendor">MEASUREMENT</div>');
              if (s.measure === 1) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Imperial', 'OptionsMenu', () => {
                    s.measure = 2;
                  });
                });
              } else {
                html('<p class="ulsmallselect">Imperial</p>');
              }
              text(' ');
              if (s.measure === 2) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Metric', 'OptionsMenu', () => {
                    s.measure = 1;
                  });
                });
              } else {
                html('<p class="ulsmallselect">Metric</p>');
              }
              html('<br><br><div class="signvendor">CLOCK</div>');
              if (s.clock === 1) {
                el('div', { class: 'ulsmall' }, () => {
                  link('12-hour', 'OptionsMenu', () => {
                    s.clock = 2;
                  });
                });
              } else {
                html('<p class="ulsmallselect">12-hour</p>');
              }
              text(' ');
              if (s.clock === 2) {
                el('div', { class: 'ulsmall' }, () => {
                  link('24-hour', 'OptionsMenu', () => {
                    s.clock = 1;
                  });
                });
              } else {
                html('<p class="ulsmallselect">24-hour</p>');
              }
              html('<br><br><div class="signvendor">AGING</div>');
              if (s.stopage === undefined) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Freeze', 'OptionsMenu', () => {
                    s.stopage = 1;
                  });
                });
              } else {
                html('<p class="ulsmallselect">Freeze</p>');
              }
              text(' ');
              if (s.stopage === 1) {
                el('div', { class: 'ulsmall' }, () => {
                  action('On', () => {
                    text(' ');
                    delete s.stopage;
                    text(' ');
                    goto('OptionsMenu');
                    text(' ');
                  });
                });
              } else {
                html('<p class="ulsmallselect">On</p>');
              }
            });
          });
          el('div', { class: 'buttbottomtext' }, () => {
            html('<div class="signvendor">MASTER VOLUME</div>');
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholder' }, () => {
                if (s.vol !== 1) {
                  el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                    link('10%', 'OptionsMenu', () => {
                      s.vol = 1;
                    });
                  });
                } else {
                  html('<div class="sellbutt ulvendorhalfown">10%</div>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.vol !== 2) {
                  el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                    link('25%', 'OptionsMenu', () => {
                      s.vol = 2;
                    });
                  });
                } else {
                  html('<div class="sellbutt ulvendorhalfown">25%</div>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.vol !== 3) {
                  el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                    link('50%', 'OptionsMenu', () => {
                      s.vol = 3;
                    });
                  });
                } else {
                  html('<div class="sellbutt ulvendorhalfown">50%</div>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.vol !== 4) {
                  el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                    link('75%', 'OptionsMenu', () => {
                      s.vol = 4;
                    });
                  });
                } else {
                  html('<div class="sellbutt ulvendorhalfown">75%</div>');
                }
              });
              el('div', { class: 'resholder' }, () => {
                if (s.vol !== 5) {
                  el('div', { class: 'sellbutt ulvendorhalf' }, () => {
                    link('100%', 'OptionsMenu', () => {
                      s.vol = 5;
                    });
                  });
                } else {
                  html('<div class="sellbutt ulvendorhalfown">100%</div>');
                }
              });
            });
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
  });
  s.wasino = true;
}
