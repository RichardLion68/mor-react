// Migrated from Twine passage "Bathroom" (tags: no-transition gray).
import { action, el, goto, html, image, include, link, s, t, text } from '../../api';

export const meta = { name: 'Bathroom', tags: ['no-transition', 'gray'] };

export default function p_Bathroom() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.bathroom = 1;
          if (s.mch.bathroom.level >= 1) {
            s.bathroom = 2;
          }
          if (s.mch.bathroom.level >= 2) {
            s.bathroom = 3;
            t.both = true;
          }
          if (s.mch.bathroom.level >= 2 && s.mch.bathroom.level2 >= 2) {
            s.bathroom = 4;
            t.max = true;
          }
          if (s.dids === 1) {
            s.bathroom = 2;
          }
          if (s.dids === 2) {
            s.bathroom = 3;
            if (t.max === true) {
              s.bathroom = 4;
            }
          }
          t.inshower = true;
          if (s.gonnashower === true) {
            text(' ');
            include('NewLoad');
            text(' ');
          }
          s.interacting = true;
          if (s.ver >= 10830) {
            s.avatars = 0;
          }
          if (s.refuseshower === true) {
            text(' ');
            s.event1 = true;
            text(' ');
            s.event2 = true;
            text(' ');
            s.event3 = true;
            text(' ');
            s.event4 = true;
            text(' ');
          }
          html('<div class="headsign">BATHROOM</div>');
          if (s.action === 2) {
            delete s.raanaLaraBathInviteKeyV16130;
          }
          include('ShowerText');
          text(' ');
          if (s.exitshower === true && s.masterhealth <= 19) {
            html('<br><br>');
            if (s.bathroom <= 2) {
              text(' ');
              s.masterhealth += 3;
              html(
                ' <strong>Some of your most serious injures feel a little better after the shower. <br><br>' +
                  "You've regained 3 Health points!</strong> ",
              );
            }
            text(' ');
            if (s.bathroom >= 3) {
              text(' ');
              s.masterhealth += 5;
              html(
                ' <strong>The bath has taken the edge away from some of your most painful injuries. <br><br>' +
                  "You've regained 5 Health points!</strong> ",
              );
            }
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action >= 3 && s.refuseshower === false && s.nsfw === undefined) {
            text(' ');
            include('Actives');
            text(' ');
          } else {
            text(' ');
            if (s.mch.bathroom.level <= 0) {
              text(' ');
              image(s.imgpath + 'Home/bathroom1s.jpg');
              text(' ');
            }
            text(' ');
            if (s.mch.bathroom.level === 1) {
              text(' ');
              image(s.imgpath + 'Home/bathroom1sb.jpg');
              text(' ');
            }
            text(' ');
            if (s.mch.bathroom.level >= 2) {
              text(' ');
              image(s.imgpath + 'Home/bathroom2s.jpg');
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
            if (s.action <= 1 && s.gonnashower !== true) {
              text(' ');
              if (s.avatars === 0) {
                text(' ');
                if (t.both === true) {
                  text(' ');
                  if (s.action === 0) {
                    link('Shower', 'Bathroom', () => {
                      s.action = 1;
                      s.startshowering = true;
                      s.dids = 1;
                    });
                  } else {
                    html('<p class="usedpass">Shower</p>');
                  }
                  text(' ');
                  if (s.action === 0) {
                    link('Take a bath', 'Bathroom', () => {
                      s.action = 1;
                      s.startshowering = true;
                      s.dids = 2;
                    });
                  } else {
                    html('<p class="usedpass">Take a bath</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (t.both !== true) {
                  text(' ');
                  if (s.bathroom <= 2) {
                    text(' ');
                    if (s.action === 0) {
                      link('Shower', 'Bathroom', () => {
                        s.action = 1;
                        s.startshowering = true;
                      });
                    } else {
                      html('<p class="usedpass">Shower</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.action === 0) {
                      link('Take a bath', 'Bathroom', () => {
                        s.action = 1;
                        s.startshowering = true;
                      });
                    } else {
                      html('<p class="usedpass">Take a bath</p>');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.avatars >= 1) {
                text(' ');
                if (s.bathroom <= 2) {
                  text(' ');
                  if (s.action === 0) {
                    link('Shower alone', 'Bathroom', () => {
                      s.action = 1;
                      s.startshowering = true;
                    });
                  } else {
                    html('<p class="usedpass">Shower alone</p>');
                  }
                  text(' ');
                  if (
                    s.action === 0 &&
                    s.showered === false &&
                    s.refuseshower === false &&
                    s.avatarunc === false &&
                    s.health >= 1
                  ) {
                    link('Shower with slave', 'Bathroom', () => {
                      s.action = 2;
                    });
                  } else {
                    html('<p class="usedpass">Shower with slave</p>');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.action === 0) {
                    link('Bathe alone', 'Bathroom', () => {
                      s.action = 1;
                      s.startshowering = true;
                    });
                  } else {
                    html('<p class="usedpass">Bathe alone</p>');
                  }
                  text(' ');
                  if (s.action === 0 && s.showered === false && s.refuseshower === false && s.health >= 1) {
                    link('Bathe with slave', 'Bathroom', () => {
                      s.action = 2;
                    });
                  } else {
                    html('<p class="usedpass">Bathe with slave</p>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (s.refuseshower !== true) {
              text(' ');
              if (s.action === 3 || s.action === 4) {
                text(' ');
                link('Continue', 'Bathroom', () => {
                  s.action = 5;
                  s.startshowering = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 2 && s.dids >= 1) {
              text(' ');
              link('Normal', 'Bathroom', () => {
                s.action = 4;
                s.action10 = false;
              });
              text(' ');
              link('Dominant', 'Bathroom', () => {
                s.action = 3;
                s.action10 = true;
              });
              text(' ');
            }
            text(' ');
            if (s.action === 5 && s.action5 === false && s.action5b === false && s.action6 === false) {
              text(' ');
              if (s.event1 === false && s.refuseshower === false) {
                link('Scrub me', 'Bathroom', () => {
                  s.action1 = true;
                  s.event1 = true;
                });
              } else {
                html('<p class="usedpass">Scrub me</p>');
              }
              text(' ');
              if (s.event2 === false && s.refuseshower === false) {
                link('Scrub her', 'Bathroom', () => {
                  s.action2 = true;
                  s.event2 = true;
                });
              } else {
                html('<p class="usedpass">Scrub her</p>');
              }
              text(' ');
              if (s.event3 === false && s.refuseshower === false) {
                link('Talk', 'Bathroom', () => {
                  s.action3 = true;
                  s.event3 = true;
                });
              } else {
                html('<p class="usedpass">Talk</p>');
              }
              text(' ');
              if (s.event4 === false && s.refuseshower === false) {
                link('Blowjob', 'Bathroom', () => {
                  s.action4 = true;
                  s.event4 = true;
                });
              } else {
                html('<p class="usedpass">Blowjob</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.action5b === true && s.action5 === false && s.action6 === false) {
              text(' ');
              link('Continue', 'Bathroom', () => {
                s.action5 = true;
                s.action6 = true;
              });
              text(' ');
            }
            text(' ');
            if (s.action6 === true && s.event5 === false && s.event6 === false) {
              text(' ');
              link('Cum in mouth', 'Bathroom', () => {
                s.event5 = true;
                s.mouthcum = true;
              });
              text(' ');
              link('Cum over face', 'Bathroom', () => {
                s.event5 = true;
                s.facecum = true;
              });
              text(' ');
              link('Pull out', 'Bathroom', () => {
                s.event6 = true;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action5b === false && s.action6 === false) {
              text(' ');
              if (s.action === 1 || s.action === 5) {
                text(' ');
                if (s.bathroom <= 2) {
                  text(' ');
                  link('Exit shower', 'Bathroom', () => {
                    s.action = 0;
                    s.showered = true;
                    s.masterfilth = 60;
                    s.refuseoral = false;
                    s.exitshower = true;
                  });
                  text(' ');
                }
                text(' ');
                if (s.bathroom >= 3) {
                  text(' ');
                  link('Get up', 'Bathroom', () => {
                    s.action = 0;
                    s.showered = true;
                    s.masterfilth = 70;
                    s.refuseoral = false;
                    s.exitshower = true;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 0 && s.gonnashower !== true) {
              text(' ');
              action('Leave bathroom', () => {
                text(' ');
                goto('Home');
                text(' ');
                s.facecum = false;
                text(' ');
                s.mouthcum = false;
                text(' ');
                delete s.sorry;
                text(' ');
              });
              text(' ');
              if (s.mcautoshower === true) {
                link('Auto shower off', 'Bathroom', () => {
                  s.mcautoshower = false;
                });
              } else {
                link('Auto shower on', 'Bathroom', () => {
                  s.mcautoshower = true;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.gonnashower === true && s.action === 0) {
              text(' ');
              action('Return', () => {
                text(' ');
                if (s.comesfromintera === true) {
                  goto('Interact');
                } else {
                  goto('SMenu2');
                }
                text(' ');
                s.facecum = false;
                text(' ');
                s.mouthcum = false;
                text(' ');
                delete s.sorry;
                text(' ');
                delete s.comesfromintera;
                text(' ');
              });
              text(' ');
            }
          });
          html('<div class="alt3"> </div>');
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
  s.noshow = true;
  include('WeatherTimeEffect');
}
