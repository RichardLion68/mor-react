// Migrated from Twine passage "Velvet" (tags: no-transition gray).
import { el, html, image, include, link, s, show, t, text } from '../../api';

export const meta = { name: 'Velvet', tags: ['no-transition', 'gray'] };

export default function p_Velvet() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 52;
          if (s.event <= 0) {
            text(' ');
            if (s.plimp[2] >= 1 && s.cumbuild <= 0 && s.stampoints >= 5 && s.masterhealth >= 10) {
              s.cumbuild += 2;
              s.hascummed = false;
            }
            text(' ');
            s.noshow = true;
            text(' ');
            include('WeatherTimeEffect');
            text(' ');
          }
          if (s.velve === undefined) {
            s.velve = [0, 0, 15, 0, 15, 0, 25, 5, 12, 0, 0, 0, 0, 0, 0, 0];
          }
          t.disp_mam = s.velve[0];
          if (s.velve[0] > 100) {
            s.velve[0] = 100;
          }
          t.quest = s.velve[15];
          html('<div class="headsign">THE VELVET ROOM</div>');
          if (s.adpos === 0) {
            text(' ');
            if (s.velve[0] === 0) {
              html(
                ' You enter the renown off-island club known as The Velvet Room. This secluded establishment offers upper-class visitors from Hamilton Square and Emerald City an "unlimited carnal experience" that does not go well if put side by side with the fancy cafés of Crystal Hills. <br>' +
                  '<br>' +
                  " Here, you're able to hang out and watch whatever is up on the stage, or pay Madame Stuckey a sum to get a private, two-hour session with a slave girl inside one of the playrooms. ",
              );
              s.velve[0] = 1;
              text(' ');
            } else {
              text(" You're standing in The Velvet Room - madame Locke's exlusive club for upper-class visitors. ");
            }
            text(' ');
            s.adpos = 1;
            text(' ');
          }
          text(' ');
          if (s.adpos === 2) {
            text(' ');
            if (s.event === 0) {
              el('div', { class: 'row ulvendor' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  if (s.cash >= 900) {
                    link('Ellie ($900)', 'Velvet', () => {
                      s.event = 1;
                      s.cash -= 900;
                    });
                  } else {
                    html('<p class="ulvendorown">Ellie ($900)</p>');
                  }
                  html('<br><br>');
                  if (s.cash >= 1500) {
                    link('Freya ($1,500)', 'Velvet', () => {
                      s.event = 2;
                      s.cash -= 1500;
                    });
                  } else {
                    html('<p class="ulvendorown">Freya ($1,500)</p>');
                  }
                  html('<br><br>');
                  if (s.cash >= 2000) {
                    link('Kasey ($2,000)', 'Velvet', () => {
                      s.event = 3;
                      s.cash -= 2000;
                    });
                  } else {
                    html('<p class="ulvendorown">Kasey ($2,000)</p>');
                  }
                  html('<br><br>');
                  if (s.quest_velve >= 4 && s.quest_velve <= 7) {
                    link('The maid ($0)', 'Velvet', () => {
                      s.event = 4;
                    });
                  } else {
                    html('<p class="ulvendorown">Locked!</p>');
                  }
                });
                html(
                  '<div class="vendorleft"> <em> <strong>' +
                    ' A veteran velverette that offers a pleasant set of holes for all types of kinks! <br><br><br>' +
                    ' A young brunette for those who like a little resistance. <br><br><br>' +
                    " A highly corrupted painslut that'll beg you to strike harder! </strong> </em> </div>",
                );
              });
            }
            text('  ');
            if (s.event >= 1) {
              text(' ');
              if (s.event === 1) {
                t.name = 'Ellie';
                t.aff = s.velve[2];
                t.arousal = s.velve[3];
              }
              text(' ');
              if (s.event === 2) {
                t.name = 'Freya';
                t.aff = s.velve[4];
                t.arousal = s.velve[5];
              }
              text(' ');
              if (s.event === 3) {
                t.name = 'Kasey';
                t.aff = s.velve[6];
                t.arousal = s.velve[7];
              }
              text(' ');
              if (s.event === 4) {
                t.name = 'The maid';
                t.aff = s.velve[8];
                t.arousal = s.velve[9];
              }
              text(' ');
              include('VelvetTexts');
              text(' ');
              if (s.event === 1) {
                t.name = 'Ellie';
                t.aff = s.velve[2];
                t.arousal = s.velve[3];
                if (t.aff >= 100) {
                  s.velve[2] = 100;
                }
              }
              text(' ');
              if (s.event === 2) {
                t.name = 'Freya';
                t.aff = s.velve[4];
                t.arousal = s.velve[5];
                if (t.aff >= 100) {
                  s.velve[4] = 100;
                }
              }
              text(' ');
              if (s.event === 3) {
                t.name = 'Kasey';
                t.aff = s.velve[6];
                t.arousal = s.velve[7];
                if (t.aff >= 100) {
                  s.velve[6] = 100;
                }
              }
              text(' ');
              if (s.event === 4) {
                t.name = 'The maid';
                t.aff = s.velve[8];
                t.arousal = s.velve[9];
                if (t.aff >= 100) {
                  s.velve[8] = 100;
                }
              }
              text(' ');
              if (t.noar !== true) {
                el('div', { class: 'storybottom' }, () => {
                  el('center', {}, () => {
                    el('div', { class: 'row' }, () => {
                      el('div', { class: 'resholder' }, () => {
                        html('<strong>AROUSAL</strong><br>');
                        show(t.arousal, '_arousal');
                      });
                      el('div', { class: 'resholder' }, () => {
                        html('<strong>AFFECTION</strong><br>');
                        show(t.aff, '_aff');
                        text('/100');
                      });
                    });
                  });
                });
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.intalk === true) {
            text(' ');
            t.aff = s.velve[0];
            t.arousal = s.velve[1];
            text(' ');
            include('VelvetTexts');
            text(' ');
            if (t.noar !== true) {
              el('div', { class: 'storybottom' }, () => {
                el('center', {}, () => {
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'resholder' }, () => {
                      html('<strong>AROUSAL</strong><br>');
                      show(t.arousal, '_arousal');
                    });
                    el('div', { class: 'resholder' }, () => {
                      html('<strong>AFFECTION</strong><br>');
                      show(t.aff, '_aff');
                      text('/100');
                    });
                  });
                });
              });
            }
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.event === 0 && s.intalk !== true && s.showvelve !== true && s.nsfw === undefined) {
            text(' ');
            image(s.imgpath + 'Interiors/dock4.jpg');
            text(' ');
          }
          text(' ');
          if (s.intalk === true) {
            text(' ');
            if (t.showpic === undefined) {
              text(' ');
              image(s.imgpath + 'Interiors/madame1.jpg');
              text(' ');
            }
            text(' ');
            if (t.showpic === 1) {
              text(' ');
              image(s.imgpath + 'Interiors/madame2.jpg');
              text(' ');
            }
            text(' ');
            if (t.showpic === 2) {
              text(' ');
              image(s.imgpath + 'Interiors/madame3.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.showvelve === true && s.nsfw === undefined) {
            text(' ');
            image(s.imgpath + 'Interiors/velvefront.jpg');
            text(' ');
            delete s.showvelve;
            text(' ');
          }
          text(' ');
          if (s.event === 1 && s.nsfw === undefined) {
            text(' ');
            if (s.pic === 10) {
              text(' ');
              if (s.action8 !== true) {
                text(' ');
                image(s.imgpath + 'Interiors/ellie1.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/ellie1b.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pic === 11) {
              text(' ');
              image(s.imgpath + 'Interiors/ellie2.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 12) {
              text(' ');
              image(s.imgpath + 'Interiors/ellie3.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 13) {
              text(' ');
              image(s.imgpath + 'Interiors/ellie4.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 14) {
              text(' ');
              image(s.imgpath + 'Interiors/ellie5.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.event === 2 && s.nsfw === undefined) {
            text(' ');
            if (s.pic === 10) {
              text(' ');
              if (s.action8 !== true) {
                text(' ');
                image(s.imgpath + 'Interiors/freya1.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/freya1b.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pic === 11) {
              text(' ');
              image(s.imgpath + 'Interiors/freya2.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 12) {
              text(' ');
              image(s.imgpath + 'Interiors/freya3.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 13) {
              text(' ');
              image(s.imgpath + 'Interiors/freya4.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 14) {
              text(' ');
              image(s.imgpath + 'Interiors/freya5.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.event === 3 && s.nsfw === undefined) {
            text(' ');
            if (s.pic === 10) {
              text(' ');
              image(s.imgpath + 'Interiors/kasey1.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 11) {
              text(' ');
              image(s.imgpath + 'Interiors/kasey2.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 12) {
              text(' ');
              image(s.imgpath + 'Interiors/kasey3.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 13) {
              text(' ');
              image(s.imgpath + 'Interiors/kasey4.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 14) {
              text(' ');
              image(s.imgpath + 'Interiors/kasey5.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.event === 4 && s.nsfw === undefined) {
            text(' ');
            if (s.pic === 10) {
              text(' ');
              if (t.nosextalk === 1) {
                text(' ');
                image(s.imgpath + 'Interiors/maid1b.jpg');
                text(' ');
              }
              text(' ');
              if (t.nosextalk === undefined) {
                text(' ');
                image(s.imgpath + 'Interiors/maid1.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pic === 11) {
              text(' ');
              image(s.imgpath + 'Interiors/maid2.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 12) {
              text(' ');
              image(s.imgpath + 'Interiors/maid3.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 13) {
              text(' ');
              if (s.action5 === true) {
                text(' ');
                image(s.imgpath + 'Interiors/maid4b.jpg');
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/maid4.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pic === 14) {
              text(' ');
              image(s.imgpath + 'Interiors/maid5.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 15) {
              text(' ');
              image(s.imgpath + 'Interiors/maid1c.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 16) {
              text(' ');
              image(s.imgpath + 'Interiors/maid6.jpg');
              text(' ');
            }
            text(' ');
            if (s.pic === 17) {
              text(' ');
              image(s.imgpath + 'Interiors/maid7.jpg');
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
            if (s.intalk === true) {
              text(' ');
              if (s.quest_velve !== 2 && s.quest_velve !== 3) {
                text(' ');
                if (s.adpos2 !== 1) {
                  link('Tell me about this place', 'Velvet', () => {
                    s.adpos2 = 1;
                  });
                } else {
                  html('<p class="usedpass">Tell me about this place</p>');
                }
                text(' ');
                if (s.adpos2 !== 2) {
                  link('Need slaves?', 'Velvet', () => {
                    s.adpos2 = 2;
                  });
                } else {
                  html('<p class="usedpass">Need slaves?</p>');
                }
                text(' ');
              }
              text(' ');
              if (s.quest_velve === 1 && s.adpos3 !== 1 && s.adpos3 !== 2) {
                link('About that letter', 'Velvet', () => {
                  s.adpos3 = 1;
                  s.quest_velve = 2;
                });
              }
              text(' ');
              if (s.quest_velve === 2) {
                text(' ');
                if (s.adpos3 === 1) {
                  text(' ');
                  t.noend = true;
                  text(' ');
                  link('Alright', 'Velvet', () => {
                    s.adpos3 = 2;
                    s.quest_velve = 3;
                  });
                  text(' ');
                  link("We'll see", 'Velvet', () => {
                    s.adpos3 = 3;
                    s.quest_velve = 3;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.event >= 1) {
              text(' ');
              if (s.adpos2 === 0) {
                text(' ');
                link('Begin!', 'Velvet', () => {
                  s.adpos2 = 1;
                  s.metalstair = true;
                });
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 1) {
                text(' ');
                if (s.action1 !== true) {
                  link('Rough play', 'Velvet', () => {
                    s.action1 = true;
                  });
                }
                text(' ');
                if (s.action1 === true && s.action2 !== true) {
                  link('Rougher play!', 'Velvet', () => {
                    s.action2 = true;
                  });
                }
                text(' ');
                if (s.action2 === true) {
                  html('<p class="usedpass">rougher play!</p>');
                }
                text(' ');
                if (s.action3 !== true) {
                  link('Fuck girl', 'Velvet', () => {
                    s.action3 = true;
                  });
                } else {
                  html('<p class="usedpass">Fuck girl</p>');
                }
                text(' ');
                if (s.action5 !== true && s.action6 !== true) {
                  text(' ');
                  if (s.action3 === true || s.action2 === true) {
                    text(' ');
                    link('Cum (oral)!', 'Velvet', () => {
                      s.action4 = true;
                      s.adpos2 = 2;
                    });
                    text(' ');
                    link('Cum!', 'Velvet', () => {
                      s.action5 = true;
                      s.adpos2 = 2;
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.adpos2 === 2) {
                text(' ');
                if (s.action8 !== true && s.action9 !== true && s.event !== 4) {
                  text(' ');
                  link('Talk (dominantly)', 'Velvet', () => {
                    s.action8 = true;
                  });
                  text(' ');
                  link('Talk (kindly)', 'Velvet', () => {
                    s.action9 = true;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.event <= 0 && s.intalk !== true) {
              text(' ');
              if (s.adpos !== 2 && s.hascummed !== true) {
                link('Available slaves', 'Velvet', () => {
                  s.adpos = 2;
                  s.showvelve = true;
                });
              } else {
                html('<p class="usedpass">Available slaves</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.event === 4 && s.quest_velve >= 8 && s.adpos2 === 2) {
              text(' ');
              if (s.action9b !== true) {
                text(' ');
              } else {
                text(' ');
                link('Okay', 'Velvet', () => {
                  s.action11c = true;
                  s.action9b = false;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.event >= 1 && s.adpos2 === 2) {
              text(' ');
              if (s.event === 4 && s.quest_velve >= 8) {
                text(' ');
                if (s.action9b !== true) {
                  text(' ');
                  if (s.action11c !== true) {
                    text(' ');
                    link('Continue', 'Velvet', () => {
                      s.action9b = true;
                    });
                    text(' ');
                  }
                  text(' ');
                } else {
                  text('  ');
                }
                text(' ');
                if (s.action11c === true) {
                  text(' ');
                  link('End session', 'Velvet', () => {
                    s.event = 0;
                    s.action1 = false;
                    s.action1b = false;
                    s.adpos = 1;
                    s.adpos2 = 0;
                    s.action2 = false;
                    s.action2b = false;
                    s.action3 = false;
                    s.action3b = false;
                    s.action4 = false;
                    s.action4b = false;
                    s.action5 = false;
                    s.action5b = false;
                    s.action8 = false;
                    s.action9 = false;
                    s.action10b = false;
                    s.mouthpl = false;
                    s.action9b = false;
                  });
                  text(' ');
                  delete s.action11c;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.event === 4 && s.quest_velve <= 7) {
                text(' ');
                if (s.action9b !== true) {
                  text(' ');
                  link('Continue', 'Velvet', () => {
                    s.action9b = true;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('End session', 'Velvet', () => {
                    s.event = 0;
                    s.action1 = false;
                    s.action1b = false;
                    s.adpos = 1;
                    s.adpos2 = 0;
                    s.action2 = false;
                    s.action2b = false;
                    s.action3 = false;
                    s.action3b = false;
                    s.action4 = false;
                    s.action4b = false;
                    s.action5 = false;
                    s.action5b = false;
                    s.action8 = false;
                    s.action9 = false;
                    s.action10b = false;
                    s.mouthpl = false;
                    s.action9b = false;
                  });
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.quest_velve !== 8 || s.event <= 3) {
                  text(' ');
                  link('End session', 'Velvet', () => {
                    s.event = 0;
                    s.action1 = false;
                    s.action1b = false;
                    s.adpos = 1;
                    s.adpos2 = 0;
                    s.action2 = false;
                    s.action2b = false;
                    s.action3 = false;
                    s.action3b = false;
                    s.action4 = false;
                    s.action4b = false;
                    s.action5 = false;
                    s.action5b = false;
                    s.action8 = false;
                    s.action9 = false;
                    s.action10b = false;
                    s.mouthpl = false;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.event <= 0 && s.adpos !== 2 && t.noend !== true) {
              text(' ');
              if (s.intalk !== true) {
                text(' ');
                link('Talk to madame', 'Velvet', () => {
                  s.intalk = true;
                  s.adpos2 = 0;
                });
                text(' ');
              } else {
                text(' ');
                link('End conversation', 'Velvet', () => {
                  s.intalk = false;
                  s.adpos2 = 0;
                  s.adpos = 0;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.adpos === 2 && s.event === 0) {
              text(' ');
              link('Back', 'Velvet', () => {
                s.adpos = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.intalk !== true && s.adpos === 1 && s.event === 0) {
              text(' ');
              link('Return upstairs', 'Dockgrave', () => {
                s.action = -1;
                s.break = true;
                s.music = 12;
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
          include('LockedPark');
        });
      });
    });
  });
}
