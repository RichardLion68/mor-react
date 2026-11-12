// Migrated from Twine passage "Fish" (tags: no-transition gray).
import { el, html, include, link, s, show, text } from '../../api';

export const meta = { name: 'Fish', tags: ['no-transition', 'gray'] };

export default function p_Fish() {
  el('div', { id: 'borderwrapwborder' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 8;
          html('<div class="headsign">RED RIVER</div>');
          if (s.event7 === true && s.event7b === false && s.fish_round <= 3) {
            html(
              " You're currently walking on the old wooden piers close to Redhaven market. There are several good spots for fishing the river right here. <br>" +
                '<br>',
            );
            s.event7b = true;
          }
          text(' ');
          if (s.fish_round === 4 && s.action2 === true) {
            html(
              '<strong>' +
                "You've exhausted your possibilties to catch any more fish at this spot. Try again after you've slept!</strong>" +
                '<br><br>',
            );
          }
          text(' ');
          if (s.ownfishstick === 0) {
            html(' <strong>You need to buy some fishing gear before you can start!</strong> ');
          }
          text(' ');
          if (s.action1 === true && s.intalk === false) {
            text(' ');
            if (s.fish_round === 4 && s.action2 === false) {
              html(
                'Each fishing session takes approximately one hour. The outcome depends on a combination of skill and good luck.<br>' +
                  '<br>',
              );
            }
            text(' ');
            if (s.fish_round <= 3) {
              html(
                'Each fishing session takes approximately one hour. The outcome depends on a combination of skill and good luck.<br>' +
                  '<br>',
              );
            }
            el('div', { class: 'row' }, () => {
              el('div', { class: 'vendorleft' }, () => {
                html('<br>');
                if (s.fish_round === 0) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Session one', 'Fish', () => {
                      s.fish_round += 1;
                      s.action1 = true;
                      s.action2 = false;
                      s.event1 = false;
                      s.event2 = false;
                      s.event3 = false;
                      s.action5 = false;
                      s.action6 = false;
                      s.action7 = false;
                    });
                  });
                  html(
                    '<br><p class="ulvendorown">Session two</p><br><p class="ulvendorown">Session three</p><br>' +
                      '<p class="ulvendorown">Session four</p><br>',
                  );
                }
                text(' ');
                if (s.fish_round === 1) {
                  html('<p class="ulvendoriown">Session one</p><br>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('Session two', 'Fish', () => {
                      s.fish_round += 1;
                      s.action1 = true;
                      s.action2 = false;
                      s.event1 = false;
                      s.event2 = false;
                      s.event3 = false;
                      s.action5 = false;
                      s.action6 = false;
                      s.action7 = false;
                    });
                  });
                  html('<br><p class="ulvendorown">Session three</p><br><p class="ulvendorown">Session four</p><br>');
                }
                text(' ');
                if (s.fish_round === 2) {
                  html('<p class="ulvendoriown">Session one</p><br><p class="ulvendoriown">Session two</p><br>');
                  el('div', { class: 'ulvendor' }, () => {
                    link('Session three', 'Fish', () => {
                      s.fish_round += 1;
                      s.action1 = true;
                      s.action2 = false;
                      s.event1 = false;
                      s.event2 = false;
                      s.event3 = false;
                      s.action5 = false;
                      s.action6 = false;
                      s.action7 = false;
                    });
                  });
                  html('<br><p class="ulvendorown">Session four</p><br>');
                }
                text(' ');
                if (s.fish_round === 3) {
                  html(
                    '<p class="ulvendoriown">Session one</p><br><p class="ulvendoriown">Session two</p><br>' +
                      '<p class="ulvendoriown">Session three</p><br>',
                  );
                  el('div', { class: 'ulvendor' }, () => {
                    link('Session four', 'Fish', () => {
                      s.fish_round += 1;
                      s.action1 = true;
                      s.action2 = false;
                      s.event1 = false;
                      s.event2 = false;
                      s.event3 = false;
                      s.action5 = false;
                      s.action6 = false;
                      s.action7 = false;
                    });
                  });
                  html('<br>');
                }
                text(' ');
                if (s.fish_round === 4) {
                  html(
                    '<p class="ulvendoriown">Session one</p><br><p class="ulvendoriown">Session two</p><br>' +
                      '<p class="ulvendoriown">Session three</p><br><p class="ulvendoriown">Session four</p><br>',
                  );
                }
              });
              html('<div class="vendorright"> </div>');
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action1 === true && s.fish_round >= 1) {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'talktraitpic' }, () => {
                html('<div class="tex19px"><br></div><div class="signvendor">EVENTS</div>');
                el('div', { class: 'tex14px padd10side' }, () => {
                  include('WeatherTimeEffect');
                  text(' ');
                  include('FishText');
                });
              });
              el('div', { class: 'picstats' }, () => {
                html('<div class="signvendor">OPTIONS</div>');
                if (s.event1 === false && s.action2 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Shore fishing', 'Fish', () => {
                      s.event1 = true;
                      s.action2 = true;
                    });
                  });
                } else {
                  html('<p class="ulvendorown">Shore fishing</p>');
                }
                html('<div class="tex8px"><br></div>');
                if (s.event2 === false && s.action2 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Deep fishing', 'Fish', () => {
                      s.event2 = true;
                      s.action2 = true;
                    });
                  });
                } else {
                  html('<p class="ulvendorown">Deep fishing</p>');
                }
                html('<div class="tex8px"><br></div>');
                if (s.event3 === false && s.action2 === false) {
                  el('div', { class: 'ulvendor' }, () => {
                    link('Drift', 'Fish', () => {
                      s.event3 = true;
                      s.action2 = true;
                    });
                  });
                } else {
                  html('<p class="ulvendorown">Drift</p>');
                }
                html('<br><br><br>');
                el('center', {}, () => {
                  html("<strong>TODAY'S CATCH</strong><br><strong>Food rations:</strong> ");
                  show(s.fish_catch, '$fish_catch');
                });
              });
            });
          } else {
            text(' ');
            if (s.state === 0) {
              html('<img src="Pics/Exterior/fishing.jpg">');
            }
            text(' ');
            if (s.state === 1) {
              html('<img src="Pics/Exterior/fishing.jpg">');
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
            if (s.action1 === false && s.ownfishstick >= 1 && s.fish_round <= 3) {
              link('Start!', 'Fish', () => {
                s.action1 = true;
              });
            } else {
              html('<p class="usedpass">Start!</p>');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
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
          if (s.event7 === true) {
            include('HomeGo');
          } else {
            include('LockedPark');
          }
        });
      });
    });
  });
}
