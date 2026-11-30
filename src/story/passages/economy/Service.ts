// Migrated from Twine passage "Service" (tags: gray no-transition).
import { action, el, goto, html, image, include, link, s, show, t, text, values, video } from '../../api';

export const meta = { name: 'Service', tags: ['gray', 'no-transition'] };

export default function p_Service() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          if (s.mbjgirl !== undefined) {
            text(' ');
            t.service = true;
            text(' ');
            include('IniTop');
            text(' ');
          }
          text(' ');
          include('Checker');
          el('div', { class: 'headsign' }, () => {
            s.interacting = true;
            if (s.action1 === true) {
              text('MORNING BLOWJOB');
            }
            text(' ');
            if (s.action2 === true) {
              text('MASSAGE');
            }
            text(' ');
            if (s.action3 === true) {
              text('HEALING');
            }
          });
          if (s.action1 === true && s.action <= 2) {
            delete s.raanaLaraOfferAcceptedV16122;
            delete s.raanaLaraTitfuckV16120;
          }
          include('ServiceText');
        });
        el('div', { class: 'pic' }, () => {
          if (s.nsfw === undefined) {
            text(' ');
            if (s.action1 === true) {
              text('  ');
              if (
                t.call === 1 &&
                ((t.girlid >= 1 && t.girlid <= 18) || t.girlid === 39 || t.girlid === 42 || t.girlid === 56)
              ) {
                t.restblow = true;
                text(' ');
                t.speblow = true;
                text(' ');
                t.restblow = t.girlid;
                text('  ');
                if (s.weatherroll <= 4 && t.npc.girlid === 1) {
                  text(' ');
                  t.special2 = true;
                  text(' ');
                }
                text('  ');
              }
              text(' ');
              t.img = s.imgpath;
              text(' ');
              if (s.sandman === 1) {
                text(' ');
                if (s.state === 0) {
                  t.img = 'C:/Telsior/Mods/Sandman/Pics/';
                }
                text(' ');
                if (s.state === 1) {
                  t.img = 'Mods/Sandman/Pics/';
                }
                text(' ');
              }
              text(' ');
              if (s.macevid >= 1) {
                text(' ');
                if (s.state === 0) {
                  t.img3 = 'C:/Telsior/Mods/Animations/Pics/' + 'Av' + s.girlid + '/';
                }
                text(' ');
                if (s.state === 1) {
                  t.img3 = 'Mods/Animations/Pics/' + 'Av' + s.girlid + '/';
                }
                text('   ');
                if (t.npc.girlid <= 4 || t.npc.girlid === 11 || t.npc.girlid === 16) {
                  text(' ');
                  t.morningblow1ani = true;
                  text(' ');
                  t.morningblow1anis = t.img3 + 'morningblow1_ani.mp4';
                  text(' ');
                }
                text('  ');
                if (
                  t.npc.girlid <= 5 ||
                  t.npc.girlid === 7 ||
                  t.npc.girlid === 9 ||
                  t.npc.girlid === 10 ||
                  t.npc.girlid === 11 ||
                  t.npc.girlid === 12 ||
                  t.npc.girlid === 16 ||
                  t.npc.girlid === 17 ||
                  t.npc.girlid === 18 ||
                  t.npc.girlid === 39 ||
                  t.npc.girlid === 42 ||
                  t.npc.girlid === 56
                ) {
                  text(' ');
                  t.morningblow2ani = true;
                  text(' ');
                  t.morningblow2anis = t.img3 + 'morningblow2_ani.mp4';
                  text(' ');
                }
                text('  ');
                if (
                  t.npc.girlid <= 5 ||
                  t.npc.girlid === 7 ||
                  t.npc.girlid === 10 ||
                  t.npc.girlid === 11 ||
                  t.npc.girlid === 12 ||
                  t.npc.girlid === 14 ||
                  t.npc.girlid === 15 ||
                  t.npc.girlid === 16 ||
                  t.npc.girlid === 17 ||
                  t.npc.girlid === 18 ||
                  t.npc.girlid === 39 ||
                  t.npc.girlid === 42 ||
                  t.npc.girlid === 56
                ) {
                  text(' ');
                  t.morningblow3ani = true;
                  text(' ');
                  t.morningblow3anis = t.img3 + 'morningblow3_ani.mp4';
                  text(' ');
                }
                text('  ');
                if (
                  t.npc.girlid <= 4 ||
                  t.npc.girlid === 7 ||
                  t.npc.girlid === 9 ||
                  t.npc.girlid === 10 ||
                  t.npc.girlid === 11 ||
                  t.npc.girlid === 14 ||
                  t.npc.girlid === 15 ||
                  t.npc.girlid === 16 ||
                  t.npc.girlid === 13 ||
                  t.npc.girlid === 17 ||
                  t.npc.girlid === 18 ||
                  t.npc.girlid === 4 ||
                  t.npc.girlid === 7 ||
                  t.npc.girlid === 9 ||
                  t.npc.girlid === 14 ||
                  t.npc.girlid === 42 ||
                  t.npc.girlid === 39 ||
                  t.npc.girlid === 56
                ) {
                  text(' ');
                  t.morningblow4ani = true;
                  text(' ');
                  t.morningblow4anis = t.img3 + 'morningblow4_ani.mp4';
                  text(' ');
                }
                text(' ');
              }
              text('   ');
              if (
                s.raanaLaraTitfuckV16120 === true &&
                s.action1 === true &&
                t.npc !== undefined &&
                t.npc.raanaFirstTitan === true &&
                s.action >= 3 &&
                s.action <= 5
              ) {
                text(' ');
                image('Mods/HouseWars/AvA/titfuk.jpg');
                text(' ');
              } else if (
                s.raanaLaraTitfuckV16120 === true &&
                s.action1 === true &&
                t.npc !== undefined &&
                t.npc.raanaFirstTitan === true &&
                s.action === 6
              ) {
                text(' ');
                image('Mods/HouseWars/AvA/titfukcum.jpg');
                text(' ');
              } else if (t.speblow === true) {
                text(' ');
                if (t.restblow >= 1) {
                  text(' ');
                  if (s.action <= 3 && s.iscleaning !== true) {
                    text(' ');
                    if (t.morningblow1ani === true) {
                      text(' ');
                      video(t.morningblow1anis);
                      text(' ');
                    } else {
                      text(' ');
                      image(t.img + 'Av' + t.restblow + '/morningblow1.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.iscleaning === true) {
                    text(' ');
                    if (t.morningblow2ani === true) {
                      text(' ');
                      video(t.morningblow2anis);
                      text(' ');
                    } else {
                      text(' ');
                      if (t.special2 !== true) {
                        text(' ');
                        image(t.img + 'Av' + t.restblow + '/morningblow2.jpg');
                        text(' ');
                      } else {
                        text(' ');
                        image(t.img + 'Av' + t.restblow + '/morningblow2b.jpg');
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.action >= 4 && s.iscleaning !== true && s.action <= 5) {
                    text(' ');
                    if (t.morningblow3ani === true) {
                      text(' ');
                      video(t.morningblow3anis);
                      text(' ');
                    } else {
                      text(' ');
                      image(t.img + 'Av' + t.restblow + '/morningblow3.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.action === 6) {
                    text(' ');
                    if (t.morningblow4ani === true) {
                      text(' ');
                      video(t.morningblow4anis);
                      text(' ');
                    } else {
                      text(' ');
                      image(t.img + 'Av' + t.restblow + '/morningblow4.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.action >= 7) {
                    text(' ');
                    if (t.singlelike <= 9) {
                      text(' ');
                      image(t.img + 'Av' + t.restblow + '/mbjbad.jpg');
                      text(' ');
                    }
                    text(' ');
                    if (t.singlelike >= 10 && t.singlelike <= 49) {
                      text(' ');
                      image(t.img + 'Av' + t.restblow + '/mbjneutral.jpg');
                      text(' ');
                    }
                    text(' ');
                    if (t.singlelike >= 50) {
                      text(' ');
                      image(t.img + 'Av' + t.restblow + '/mbjgood.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text('  ');
              } else {
                text(' ');
                if (s.action !== 8) {
                  text(' ');
                  if (s.weatherroll <= 2) {
                    text(' ');
                    image(s.imgpath + 'AvGen/inbed0.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (s.weatherroll >= 3 && s.weatherroll <= 6) {
                    text(' ');
                    image(s.imgpath + 'AvGen/inbed.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (s.weatherroll >= 7) {
                    text(' ');
                    image(s.imgpath + 'AvGen/inbed2.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (s.action2 === true || s.action3 === true) {
            text(' ');
            image(s.imgpath + 'Interiors/healing.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 8) {
            text(' ');
            if (s.girlid === 1) {
              text(' ');
              image(s.imgpath + 'Av1/breakfast.jpg');
              text(' ');
            } else if (s.girlid === 11) {
              text(' ');
              image(s.imgpath + 'Av11/breakfast.jpg');
              text(' ');
            } else if (s.girlid === 39) {
              text(' ');
              image(s.imgpath + 'Av39/breakfast.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'AvGen/breakfast.jpg');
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
            if (s.action1 === true) {
              text(' ');
              if (s.action <= 2) {
                link('Start blowjob', 'Service', () => {
                  s.raanaLaraOfferAcceptedV16122 = false;
                  s.raanaLaraTitfuckV16120 = false;
                  s.action = 3;
                  s.isblowing = true;
                  s.iscleaning = false;
                });
              }
              text(' ');
              if (
                t.npc !== undefined &&
                t.npc.raanaFirstTitan === true &&
                s.action <= 2 &&
                s.arousal >= 15 &&
                t.call === 1 &&
                s.blowgirl >= 1 &&
                s.avIn_blowgirl !== 1 &&
                s.event1 <= 0
              ) {
                link('Accept the offer', 'Service', () => {
                  s.raanaLaraOfferAcceptedV16122 = true;
                  s.raanaLaraTitfuckV16120 = true;
                  s.action = 3;
                  s.isblowing = true;
                  s.iscleaning = false;
                });
              }
              text(' ');
              if (s.action === 3 || s.action === 4) {
                if (
                  s.raanaLaraOfferAcceptedV16122 === true &&
                  t.npc !== undefined &&
                  t.npc.raanaFirstTitan === true &&
                  t.call === 1 &&
                  s.blowgirl >= 1 &&
                  s.avIn_blowgirl !== 1
                ) {
                  link('Continue titfuck', 'Service', () => {
                    s.raanaLaraTitfuckV16120 = true;
                    s.action += 1;
                    s.isblowing = true;
                    s.iscleaning = false;
                  });
                }
                link('Continue blowjob', 'Service', () => {
                  s.raanaLaraTitfuckV16120 = false;
                  s.action += 1;
                  s.isblowing = true;
                  s.iscleaning = false;
                });
              }
              text(' ');
              if (s.action === 5) {
                text(' ');
                if (
                  s.raanaLaraOfferAcceptedV16122 === true &&
                  t.npc !== undefined &&
                  t.npc.raanaFirstTitan === true &&
                  t.call === 1 &&
                  s.blowgirl >= 1 &&
                  s.avIn_blowgirl !== 1
                ) {
                  link('Cum on her tits', 'Service', () => {
                    s.raanaLaraTitfuckV16120 = true;
                    s.action = 6;
                    s.cumbuild = 2;
                  });
                }
                text(' ');
                if (s.cums === 0) {
                  text(' ');
                  link(
                    () => show(s.girlnames + ' mouth', '$girlnames +" mouth"'),
                    'Service',
                    () => {
                      s.raanaLaraTitfuckV16120 = false;
                      s.cums = 1;
                      s.action = 6;
                      s.av1 = true;
                      s.cumbuild = 2;
                    },
                  );
                  text(' ');
                  link(
                    () => show(s.avIn_girlnames + ' mouth', '$avIn_girlnames +" mouth"'),
                    'Service',
                    () => {
                      s.raanaLaraTitfuckV16120 = false;
                      s.cums = 1;
                      s.action = 6;
                      s.av2 = true;
                      s.cumbuild = 2;
                    },
                  );
                  text(' ');
                } else {
                  text(' ');
                  link('Cum', 'Service', () => {
                    s.raanaLaraTitfuckV16120 = false;
                    s.action = 6;
                    s.cumbuild = 2;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.event <= 0 && s.action <= 2) {
                link('Clean my balls', 'Service', () => {
                  s.event = 1;
                  s.event1 = true;
                  s.iscleaning = true;
                  s.isblowing = false;
                });
              }
              text(' ');
              if (s.action === 6) {
                text(' ');
                if (t.goodjob === true) {
                  text(' ');
                  link('Well done!', 'Service', () => {
                    s.goodjob = true;
                  });
                  text(' ');
                }
                text(' ');
                link('Continue', 'Service', () => {
                  s.raanaLaraOfferAcceptedV16122 = false;
                  s.raanaLaraTitfuckV16120 = false;
                  s.action = 7;
                });
                text(' ');
              }
              text(' ');
              if (s.action === 7) {
                text(' ');
                t.maid = 0;
                text(' ');
                for (t.maids of values(s.npc)) {
                  text(' ');
                  if (t.maids.dayblock === 5 && t.maids.bondage <= 0 && t.maids.state >= 1) {
                    t.maid += 1;
                  }
                  text(' ');
                }
                text(' ');
                if (t.maid >= 1 && s.foodstuff >= 2) {
                  link('Order special breakfast (-2R)', 'Service', () => {
                    s.action = 8;
                    s.foodstuff -= 2;
                    s.maidbreak = t.maid;
                  });
                }
                text(' ');
                if (t.maid <= 0 && s.foodstuff >= 2) {
                  link('Serve special breakfast (-2R)', 'Service', () => {
                    s.action = 8;
                    s.foodstuff -= 2;
                  });
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action2 === true || s.action3 === true) {
              text(' ');
              if (s.action !== 1 && s.action !== 2) {
                text(' ');
                link('Receive help', 'Service', () => {
                  s.action = 1;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action === 1) {
              text(' ');
              link('Praise effort', 'Service', () => {
                s.action = 2;
                s.action1b = true;
              });
              text(' ');
              link('Criticize effort', 'Service', () => {
                s.action = 2;
                s.action2b = true;
              });
              text(' ');
            }
            text(' ');
            if (s.action === 8) {
              html('<p class="usedpass">breakfast served</p>');
              if (s.adpos !== 1) {
                link('smoke cigarillos', 'Service', () => {
                  s.adpos = 1;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action1 === true) {
              text(' ');
              if (s.action1b !== true && s.action <= 4) {
                text(' ');
                link('Compliment', 'Service', () => {
                  s.action10 = true;
                });
                text(' ');
                link('Humiliate', 'Service', () => {
                  s.action11 = true;
                });
                text(' ');
              }
              text(' ');
              if (s.action !== 5 && s.action !== 6) {
                text(' ');
                action('End session', () => {
                  text(' ');
                  goto('Home');
                  text(' ');
                  s.comesfromservice = true;
                  text(' ');
                  delete s.iscleaning;
                  text(' ');
                  delete s.isblowing;
                  text(' ');
                  delete s.blowgirl;
                  text(' ');
                  delete s.avIn_blowgirl;
                  text(' ');
                  delete s.av1;
                  text(' ');
                  delete s.av2;
                  text(' ');
                  delete s.top;
                  text(' ');
                  delete s.cums;
                  text(' ');
                  delete s.goodjob;
                  text(' ');
                  delete s.like;
                  text(' ');
                  delete s.like2;
                  text(' ');
                  s.interacting = false;
                  text(' ');
                  delete s.raanaLaraTitfuckV16120;
                  delete s.raanaLaraOfferAcceptedV16122;
                  text(' ');
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.action2 === true || s.action3 === true || s.action4 === true) {
              text(' ');
              action('End session', () => {
                text(' ');
                goto('Home');
                text(' ');
                s.comesfromservice = true;
                text(' ');
                delete s.mass1;
                text(' ');
                delete s.mass2;
                text(' ');
                delete s.iscleaning;
                text(' ');
                delete s.isblowing;
                text(' ');
                delete s.blowgirl;
                text(' ');
                delete s.avIn_blowgirl;
                text(' ');
                delete s.av1;
                text(' ');
                delete s.av2;
                text(' ');
                delete s.top;
                text(' ');
                delete s.cums;
                text(' ');
                delete s.goodjob;
                text(' ');
                delete s.like;
                text(' ');
                delete s.like2;
                text(' ');
                s.interacting = false;
                text(' ');
                delete s.raanaLaraTitfuckV16120;
                delete s.raanaLaraOfferAcceptedV16122;
                text(' ');
              });
              text(' ');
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
