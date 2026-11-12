// Migrated from Twine passage "Stations" (tags: gray no-transition menu).
import { action, audio, el, goto, html, image, link, s, text } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'Stations', tags: ['gray', 'no-transition', 'menu'] };

export default function p_Stations() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'wrapper' }, () => {
      html('<br><br>');
      if (s.buyeq === 1) {
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        text(' ');
        if (s.stampoints >= 4) {
          s.stampoints -= 2;
        }
        text(' ');
        delete s.buyeq;
        text(' ');
      }
      text(' ');
      if (s.buyeq === 2) {
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        text(' ');
        if (s.stampoints >= 8) {
          s.stampoints -= 6;
        }
        text(' ');
        delete s.buyeq;
        text(' ');
      }
      el('div', { class: 'row padd20left' }, () => {
        el('div', { class: 'fullslot' }, () => {
          el('div', { class: 'padd20left' }, () => {
            html('<strong>LOOM</strong> ');
            if (s.ownloom === undefined) {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Stuff/Materials/loom.png');
              });
            } else {
              text(' ');
              image(s.imgpath + 'Stuff/Materials/loom.png');
              text(' ');
            }
          });
          el('div', { class: 'padd80left left' }, () => {
            html(
              '<li><strong>Enables cloth refinement</strong></li><li><strong>Enables textile production</strong>' +
                '</li><li><strong>Crafting (clothes)</strong></li><li><strong>Required skill:</strong> Artisan</li>',
            );
            if (s.ownloom === undefined) {
              html('<li><strong>Cost:</strong> $500</li>');
            } else {
              html('<li><strong>INSTALLED</strong></li><br><br><div class="tex6px"><br></div>');
            }
          });
          if (s.ownloom === undefined) {
            html('<br>');
            el('div', { class: 'padd10right' }, () => {
              el('div', { class: 'ulsmall' }, () => {
                if (s.cash >= 500) {
                  link('Construct', 'Stations', () => {
                    s.ownloom = 1;
                    s.buyeq = 1;
                    s.cash -= 500;
                    s.removebutt = true;
                    s.noclick = true;
                  });
                } else {
                  html('<p class="ulsmallused">Construct</p>');
                }
              });
            });
          }
          html('<br><br>');
          el('div', { class: 'padd20left' }, () => {
            html('<strong>FOOD SILO</strong> ');
            if (s.ownsilo === undefined) {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Stuff/Materials/silo.png');
              });
            } else {
              text(' ');
              image(s.imgpath + 'Stuff/Materials/silo.png');
              text(' ');
            }
          });
          el('div', { class: 'padd80left left' }, () => {
            html(
              '<li><strong>Increases food storage (7,500)</strong></li><li><strong>Required skill:</strong>' +
                ' None</li>',
            );
            if (s.ownsilo === undefined) {
              html('<li><strong>Cost:</strong> $1500</li>');
            } else {
              html('<li><strong>INSTALLED</strong></li>');
            }
          });
          if (s.ownsilo === undefined) {
            html('<br>');
            el('div', { class: 'padd10right' }, () => {
              el('div', { class: 'ulsmall' }, () => {
                if (s.cash >= 1500) {
                  link('Construct', 'Stations', () => {
                    s.ownsilo = 1;
                    s.cash -= 1500;
                    s.removebutt = true;
                    s.noclick = true;
                    s.buyeq = 2;
                  });
                } else {
                  html('<p class="ulsmallused">Construct</p>');
                }
              });
            });
          }
        });
        el('div', { class: 'fullslot' }, () => {
          el('div', { class: 'padd20left' }, () => {
            html('<strong>SMITHERY</strong> ');
            if (s.ownsmith === undefined) {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Stuff/Materials/smith.png');
              });
            } else {
              text(' ');
              image(s.imgpath + 'Stuff/Materials/smith.png');
              text(' ');
            }
          });
          el('div', { class: 'padd80left left' }, () => {
            html(
              '<li><strong>Enables scrap refinement</strong></li><li><strong>Enables c-board extraction</strong>' +
                '</li><li><strong>Crafting (weapons &amp; armors)</strong></li><li><strong>Required skill:</strong>' +
                ' Blacksmithing</li>',
            );
            if (s.ownsmith === undefined) {
              html('<li><strong>Cost:</strong> $2300</li>');
            } else {
              html('<li><strong>INSTALLED</strong></li>');
            }
          });
          if (s.ownsmith === undefined) {
            html('<br>');
            el('div', { class: 'padd10left' }, () => {
              el('div', { class: 'ulsmall' }, () => {
                if (s.cash >= 2300) {
                  link('Construct', 'Stations', () => {
                    s.ownsmith = 1;
                    s.buyeq = 2;
                    s.cash -= 2300;
                    s.removebutt = true;
                    s.noclick = true;
                  });
                } else {
                  html('<p class="ulsmallused">Construct</p>');
                }
              });
            });
          }
        });
        el('div', { class: 'fullslot' }, () => {
          el('div', { class: 'padd20left' }, () => {
            html('<strong>LABORATORY</strong> ');
            if (s.ownlab === undefined) {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Stuff/Materials/lab.png');
              });
            } else {
              text(' ');
              image(s.imgpath + 'Stuff/Materials/lab.png');
              text(' ');
            }
          });
          el('div', { class: 'padd80left left' }, () => {
            html(
              '<li><strong>Enables medical crafting</strong></li><li><strong>Enables advanced crafting</strong>' +
                '</li><li><strong>Enables gunpowder processing</strong></li><li><strong>Required skill:</strong>' +
                ' Special</li>',
            );
            if (s.ownlab === undefined) {
              html('<li><strong>Cost:</strong> $5000</li>');
            } else {
              html('<li><strong>INSTALLED</strong></li>');
            }
          });
          if (s.ownlab === undefined) {
            html('<br>');
            el('div', { class: 'padd10left' }, () => {
              el('div', { class: 'ulsmall' }, () => {
                if (s.cash >= 5000) {
                  link('Construct', 'Stations', () => {
                    s.ownlab = 1;
                    s.buyeq = 2;
                    s.cash -= 5000;
                    s.removebutt = true;
                    s.noclick = true;
                  });
                } else {
                  html('<p class="ulsmallused">Construct</p>');
                }
              });
            });
          }
        });
        el('div', { class: 'fullslot' }, () => {
          el('div', { class: 'padd20left' }, () => {
            html('<strong>AMMO BENCH</strong> ');
            if (s.ownbrack === undefined) {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Stuff/Materials/ammob.png');
              });
            } else {
              text(' ');
              image(s.imgpath + 'Stuff/Materials/ammob.png');
              text(' ');
            }
          });
          el('div', { class: 'padd80left left' }, () => {
            html(
              '<li><strong>Enables ammo crafting</strong></li><li><strong>Required skill:</strong>' +
                ' Blacksmithing</li>',
            );
            if (s.ownbrack === undefined) {
              html('<li><strong>Cost:</strong> $900</li>');
            } else {
              html('<li><strong>INSTALLED</strong></li><br><br><br><br><div class="tex6px"><br></div>');
            }
          });
          if (s.ownbrack === undefined) {
            html('<br><br><br>');
            el('div', { class: 'padd10left' }, () => {
              el('div', { class: 'ulsmall' }, () => {
                if (s.cash >= 900) {
                  link('Construct', 'Stations', () => {
                    s.ownbrack = 1;
                    s.cash -= 900;
                    s.removebutt = true;
                    s.noclick = true;
                    s.buyeq = 2;
                  });
                } else {
                  html('<p class="ulsmallused">Construct</p>');
                }
              });
            });
          }
          html('<br><br>');
          el('div', { class: 'padd20left' }, () => {
            html('<strong>NANITE TUBE</strong> ');
            if (s.ownnanite === undefined) {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Stuff/Materials/tube.png');
              });
            } else {
              text(' ');
              image(s.imgpath + 'Stuff/Materials/tube.png');
              text(' ');
            }
          });
          el('div', { class: 'padd80left left' }, () => {
            html('<li><strong>Grows nanites (2-15/day)</strong></li><li><strong>Required skill:</strong> None</li>');
            if (s.ownnanite === undefined) {
              html('<li><strong>Cost:</strong> $7000</li>');
            } else {
              html('<li><strong>INSTALLED</strong></li>');
            }
          });
          if (s.ownnanite === undefined) {
            html('<br>');
            el('div', { class: 'padd10left' }, () => {
              el('div', { class: 'ulsmall' }, () => {
                if (s.cash >= 7000) {
                  link('Construct', 'Stations', () => {
                    s.ownnanite = 1;
                    s.cash -= 7000;
                    s.removebutt = true;
                    s.noclick = true;
                    s.buyeq = 2;
                  });
                } else {
                  html('<p class="ulsmallused">Construct</p>');
                }
              });
            });
          }
        });
        if (s.removebutt === true && s.effect === true) {
          text(' ');
          audio('buy', 'play');
          text(' ');
          delete s.removebutt;
          text(' ');
          s.noclick = true;
          text(' ');
        }
      });
      el('div', { class: 'lowbottom2 ulvendor' }, () => {
        action('Return', () => {
          text(' ');
          goto('Crafting');
          text(' ');
        });
      });
    });
  });
}
