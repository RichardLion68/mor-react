// Migrated from Twine passage "Transit" (tags: gray no-transition nobr).
import { action, el, goto, html, image, include, link, s, setup, text } from '../../api';

export const meta = { name: 'Transit', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Transit() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 97;
          if (!setup.raanaExpandedEnabledV1677('katana') && s.event === 186) {
            s.event = 0;
            delete s.seestuff;
            delete s.removebutt;
          }
          s.inside = true;
          if (s.ownbreaker === undefined) {
            s.ownbreaker = 0;
          }
          html('<div class="headsign">TRANSIT DEPARTMENT</div>');
          if (s.action === 0) {
            html(
              ' You enter the great bastion used for preparing goods that are about to be shipped between The Mastersphere and Ikaanos. This powerful fortress is also a storage facility for confiscated gear, dangerous chemicals and pre-Severance artifacts. <br>' +
                '<br>' +
                ' It\'s possible for a person of great influence to acquire items stored at this location - as long as they\'re used for "scientific purposes".   ',
            );
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 1 && s.cstook === true) {
            html(
              ' <strong>Cpt. Thorndyke:</strong> <em>Here you go, commander!</em><br><br><strong>' +
                'x5 Combat Tendstims added to Inventory!</strong> ',
            );
          }
          text(' ');
          delete s.cstook;
          text(' ');
          if (s.action === 2) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/hazebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Transit');
                      text(' \t');
                      s.event = 123;
                      text(' ');
                    },
                  );
                });
                if (s.mctraitlaw >= 100) {
                  el('div', { class: 'resholder opac' }, () => {
                    image(s.imgpath + '/Weapons/buttempty.png');
                  });
                } else {
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + 'Stuff/documentbutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Transit');
                        text(' \t');
                        s.event = 180;
                        text(' ');
                      },
                    );
                  });
                }
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Weapons/buttempty.png');
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + '/Weapons/buttempty.png');
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/neurabutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Transit');
                      text('     \t');
                      s.event = 120;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/breakerbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Transit');
                      text('     \t');
                      s.event = 121;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/gateartbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Transit');
                      text('     \t');
                      s.event = 122;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/youthbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Transit');
                      text('     \t');
                      s.event = 18;
                      text(' ');
                    },
                  );
                });
              });
            });
          }
          text(' ');
          if (s.action === 3) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/hulcbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Transit');
                      text(' \t');
                      s.event = 110;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/hulcbuttsl.png');
                    },
                    () => {
                      text(' \t');
                      goto('Transit');
                      text(' \t');
                      s.event = 111;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Weapons/plasmabutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Transit');
                      text(' \t');
                      s.event = 113;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/hulcparts.png');
                    },
                    () => {
                      text(' \t');
                      goto('Transit');
                      text(' \t');
                      s.event = 124;
                      text(' ');
                    },
                  );
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/wegabutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Transit');
                      text(' \t');
                      s.event = 184;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/wegabuttnpc.png');
                    },
                    () => {
                      text(' \t');
                      goto('Transit');
                      text(' \t');
                      s.event = 185;
                      text(' ');
                    },
                  );
                });
                if (setup.raanaExpandedEnabledV1677('katana')) {
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        html('<img src="Mods/HouseWars/Dual-Katana_slot.png">');
                      },
                      () => {
                        text(' \t');
                        goto('Transit');
                        text(' \t');
                        s.event = 186;
                        text(' ');
                      },
                    );
                  });
                }
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + '/Stuff/gpowbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Transit');
                      text('     \t');
                      s.event = 3;
                      text(' ');
                    },
                  );
                });
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.event <= 0) {
            text(' ');
            image(s.imgpath + 'Interiors/transit.jpg');
            text(' ');
          }
          text(' ');
          if (s.event >= 1) {
            text(' ');
            include('GenBuy');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action !== 2) {
              link('miscellaneous', 'Transit', () => {
                s.action = 2;
              });
            } else {
              html('<p class="usedpass">miscellaneous</p>');
            }
            text(' ');
            if (s.action !== 3) {
              link('Armor & weapons', 'Transit', () => {
                s.action = 3;
              });
            } else {
              html('<p class="usedpass">Armor &amp; weapons</p>');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.cstims === 1) {
              link('+5 Combat tendstims', 'Transit', () => {
                s.ownstima += 5;
                s.cstims = 7;
                s.take = 1;
                s.cstook = true;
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
