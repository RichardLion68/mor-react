// Migrated from Twine passage "HuntingEngine" (tags: no-transition menu out).
import { action, el, html, image, include, link, s, t, text } from '../../api';

export const meta = { name: 'HuntingEngine', tags: ['no-transition', 'menu', 'out'] };

export default function p_HuntingEngine() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          if (s.hunt_cora === undefined) {
            s.hunt_cora = 8;
          }
          html('<div class="headsign">HUNTING</div>');
          if (s.hunting === 1 && s.hunt_imogen <= 0) {
            t.dep = true;
          }
          if (s.hunting === 2 && s.hunt_avon <= 0) {
            t.dep = true;
          }
          if (s.hunting === 3 && s.hunt_cora <= 0) {
            t.dep = true;
          }
          if (s.hunting === 4 && s.hunt_black <= 0) {
            t.dep = true;
          }
          if (s.hunting === 5 && s.hunt_wet <= 0) {
            t.dep = true;
          }
          if (s.hunting === 6 && s.hunt_dark <= 0) {
            t.dep = true;
          }
          if (s.newweapons === true) {
            text(' ');
            if (
              s.mcwpslot1 === 'rifle' ||
              s.mcwpslot2 === 'rifle' ||
              s.mcwpslot3 === 'rifle' ||
              s.mcwpslot4 === 'rifle'
            ) {
              t.ownrifle = 1;
            }
            text(' ');
            if (
              s.mcwpslot1 === 'shotgun' ||
              s.mcwpslot2 === 'shotgun' ||
              s.mcwpslot3 === 'shotgun' ||
              s.mcwpslot4 === 'shotgun'
            ) {
              t.ownshotgun = 1;
            }
            text(' ');
            if (
              s.mcwpslot1 === 'crossbow' ||
              s.mcwpslot2 === 'crossbow' ||
              s.mcwpslot3 === 'crossbow' ||
              s.mcwpslot4 === 'crossbow'
            ) {
              t.owncrossbow = 1;
            }
            text(' ');
          } else {
            text(' ');
            t.ownrifle = s.ownrifle;
            text(' ');
            t.ownshotgun = s.ownshotgun;
            text(' ');
            t.owncrossbow = s.owncrossbow;
            text(' ');
          }
          if (s.ishunting !== 1) {
            text(' ');
            if (s.stampoints <= 6 || s.daycount >= 200 || s.daycount <= 40 || t.dep === true) {
              html('<br>');
              el('center', {}, () => {
                el('strong', {}, () => {
                  text(' ');
                  if (t.dep === true) {
                    html(
                      ' This hunting spot has been depleted! <br>' +
                        "You need to let it regrow before you're be able to hunt here again.<br><br>",
                    );
                    t.nodark = true;
                    t.nostam = true;
                  }
                  text(' ');
                  if (s.stampoints <= 6 && t.nostam !== true) {
                    html(" You're too tired to hunt right now.<br> Try again after you've slept! <br><br>");
                    t.nodark = true;
                  }
                  text(' ');
                  if (t.nodark !== true) {
                    text(' ');
                    if (s.daycount >= 200 || s.daycount <= 40) {
                      html(" It's too dark to hunt right now.<br> Try again after daybreak! ");
                    }
                    text(' ');
                  }
                  text(' ');
                });
                t.nohunt = true;
              });
            }
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                if (t.nohunt !== true) {
                  text(' ');
                  if (t.ownrifle >= 1 && s.a306 <= 0) {
                    html('<div class="huntammo1"><strong><em>No <br>ammo!</em></strong></div>');
                    if (s.huntweapon === 1) {
                      s.huntweapon = 0;
                    }
                  }
                  text(' ');
                  if (t.ownshotgun >= 1 && s.a12g <= 0) {
                    html('<div class="huntammo2"><strong><em>No <br>ammo!</em></strong></div>');
                    if (s.huntweapon === 2) {
                      s.huntweapon = 0;
                    }
                  }
                  text(' ');
                  if (t.owncrossbow >= 1 && s.bolts <= 0) {
                    html('<div class="huntammo3"><strong><em>No <br>ammo!</em></strong></div>');
                    if (s.huntweapon === 3) {
                      s.huntweapon = 0;
                    }
                  }
                  html('<center><strong>WEAPON</strong></center><br>');
                  if (t.ownrifle >= 1 && s.a306 >= 1) {
                    if (s.huntweapon !== 1) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Use rifle', 'HuntingEngine', () => {
                          s.huntweapon = 1;
                        });
                      });
                    } else {
                      html('<p class="ulvendoriown">Use rifle</p>');
                    }
                  } else {
                    html('<p class="ulvendorown">Use rifle</p>');
                  }
                  html('<br>');
                  if (t.ownshotgun >= 1 && s.a12g >= 1) {
                    if (s.huntweapon !== 2) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Use shotgun', 'HuntingEngine', () => {
                          s.huntweapon = 2;
                        });
                      });
                    } else {
                      html('<p class="ulvendoriown">Use shotgun</p>');
                    }
                  } else {
                    html('<p class="ulvendorown">Use shotgun</p>');
                  }
                  html('<br>');
                  if (t.owncrossbow >= 1 && s.bolts >= 1) {
                    if (s.huntweapon !== 3) {
                      el('div', { class: 'ulvendor' }, () => {
                        link('Use crossbow', 'HuntingEngine', () => {
                          s.huntweapon = 3;
                        });
                      });
                    } else {
                      html('<p class="ulvendoriown">Use crossbow</p>');
                    }
                  } else {
                    html('<p class="ulvendorown">Use crossbow</p>');
                  }
                  text(' ');
                }
              });
              el('div', { class: 'vendorleft' }, () => {
                if (t.nohunt !== true) {
                  html('<center><strong>STRATEGY</strong></center><br>');
                  if (s.huntmeth !== 1) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Search prey', 'HuntingEngine', () => {
                        s.huntmeth = 1;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">Search prey</p>');
                  }
                  html('<br>');
                  if (s.huntmeth !== 2) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Stand hunting', 'HuntingEngine', () => {
                        s.huntmeth = 2;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">Stand hunting</p>');
                  }
                  html('<br>');
                  if (s.huntmeth !== 3) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Decoy', 'HuntingEngine', () => {
                        s.huntmeth = 3;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">Decoy</p>');
                  }
                  text(' ');
                }
              });
            });
            if (t.nohunt !== true) {
              el('div', { class: 'storybottom padd10left' }, () => {
                el('div', { class: 'ulsmall' }, () => {
                  link('Reset', 'HuntingEngine', () => {
                    s.huntmeth = 0;
                    s.huntweapon = 0;
                  });
                });
                if (s.huntmeth >= 1 && s.huntweapon >= 1 && s.daycount <= 200) {
                  el('div', { class: 'ulsmall' }, () => {
                    link('Start', 'HuntingEngine', () => {
                      s.ishunting = 1;
                    });
                  });
                } else {
                  html('<p class="ulsmallused">Start</p>');
                }
              });
            }
            text(' ');
          } else {
            text(' ');
            t.nostuff = true;
            text(' ');
            include('HuntingText');
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.hunting === 1) {
            text(' ');
            if (s.daycount <= 199) {
              text(' ');
              image(s.imgpath + 'Exterior/imogen.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Exterior/imogen_night.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.hunting === 2) {
            text(' ');
            if (s.daycount <= 199) {
              text(' ');
              image(s.imgpath + 'Exterior/avon.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Exterior/imogen_night.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.hunting === 3) {
            text(' ');
            if (s.daycount <= 199) {
              text(' ');
              image(s.imgpath + 'Exterior/cora.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Exterior/cora_night.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.hunting === 4) {
            text(' ');
            if (s.daycount <= 199) {
              text(' ');
              image(s.imgpath + 'Exterior/black.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Exterior/black_night.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.hunting === 5) {
            text(' ');
            if (s.daycount <= 199) {
              text(' ');
              image(s.imgpath + 'Exterior/hunt_wet.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Exterior/black_night.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.hunting === 6) {
            text(' ');
            if (s.daycount <= 199) {
              text(' ');
              image(s.imgpath + 'Exterior/hunt_dark.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Exterior/black_night.jpg');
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
            if (s.daycount <= 200 && s.ishunting !== undefined && s.ishunting !== 0) {
              text(' ');
              link('Try again', 'HuntingEngine', () => {
                s.ishunting = 0;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            action(
              'Return',
              () => {
                delete s.noclick;
                delete s.ishunting;
                delete s.huntweapon;
                delete s.huntmeth;
              },
              s.return,
            );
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
