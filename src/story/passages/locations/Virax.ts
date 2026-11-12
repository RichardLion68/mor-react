// Migrated from Twine passage "Virax" (tags: gray no-transition).
import { el, goto, html, image, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'Virax', tags: ['gray', 'no-transition'] };

export default function p_Virax() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.inside = true;
          s.wopos = 88;
          if (s.torilov === undefined) {
            text(' ');
            if (s.cs1_girlid === 1 || s.cs2_girlid === 1 || s.cs3_girlid === 1 || s.cs4_girlid === 1) {
              text(' ');
              s.torilov = 1;
              text(' ');
              s.m2scaving = 1;
              text(' ');
              s.adpos = 0;
              text(' ');
              goto('M2Scaving');
              text(' ');
            }
            text(' ');
          }
          html('<div class="headsign">VIRAX SPRINGS</div>');
          if (s.action === 0) {
            html(
              " You enter the fabulous establishment called Virax Springs -  one of Ikaanos' most renowned spas.<br>" +
                '<br>' +
                ' This establishment is run by the Brotherhood of Ryzaan and one of their caretakers greets you out in the entry hall. <br>' +
                '<br>',
            );
            if (s.arenascore <= 49 || s.arenascore === undefined) {
              t.noarena = true;
            }
            t.ran = random(1, 5);
            html('<strong>Monk: </strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.noarena === true && s.credit <= 2999) {
                text(' ');
                if (t.ran === 1) {
                  if (s.slave1state >= 1 || s.slave2state >= 1) {
                    text(
                      'Welcome, friends of Ikaanos. How may I help you? A bath for you and your beautiful company, Sir?',
                    );
                  } else {
                    text('May Ryzaan and The Moons bless you, traveller. How may I be of service?');
                  }
                }
                text(' ');
                if (t.ran === 2) {
                  if (s.slave1state >= 1 || s.slave2state >= 1) {
                    text('Welcome, fellow Ikaanians. ');
                    if (s.masterage >= 40) {
                      text('A bath for you and your daughter');
                      if (s.slave1state >= 1 && s.slave2state >= 1) {
                        text('s');
                      }
                      text(', Sir?');
                    }
                  } else {
                    text('Welcome to Virax Springs. You want one of our beautiful girls to take care of you?');
                  }
                }
                text(' ');
                if (t.ran === 3) {
                  if (s.slave1state >= 1 || s.slave2state >= 1) {
                    text('I bid you welcome, Sir. And to the lad');
                    if (s.slave1state >= 1 && s.slave2state >= 1) {
                      text('ies');
                    } else {
                      text('y');
                    }
                    text('.');
                  } else {
                    text('Welcome, friend, to our fine establishment. A bath perhaps?');
                  }
                }
                text(' ');
                if (t.ran === 4) {
                  text("Welcome to Virax Springs. Don't mind the cats. They are as obedient as our masseuses.");
                }
                text(' ');
                if (t.ran === 5) {
                  text('Welcome, Sir.');
                }
                text(' Just let me know if you need anything. ');
              }
              text(' ');
              if (t.noarena === true && s.credit >= 3000) {
                text(' ');
                if (t.ran === 1) {
                  if (s.slave1state >= 1 || s.slave2state >= 1) {
                    text('Mr. ');
                    show(s.pcLastName, '$pcLastName');
                    text(
                      ', is it? Welcome to Virax Springs. Do you want me to prepare a bath for you and your beautiful company?',
                    );
                  } else {
                    text('Welcome, Mr. ');
                    show(s.pcLastName, '$pcLastName');
                    text('.');
                  }
                }
                text(' ');
                if (t.ran === 2) {
                  if (s.slave1state >= 1 || s.slave2state >= 1) {
                    if (s.aca_work >= 1) {
                      text('Professor');
                    } else {
                      text('Mr.');
                    }
                    text(' ');
                    show(s.pcLastName, '$pcLastName');
                    text('. You bless us with your precense and your beautiful company.');
                  } else {
                    if (s.aca_work >= 1) {
                      text('Professor');
                    } else {
                      text('Mr.');
                    }
                    text(' ');
                    show(s.pcLastName, '$pcLastName');
                    text('. Welcome.');
                  }
                }
                text(' ');
                if (t.ran === 3) {
                  if (s.slave1state >= 1 || s.slave2state >= 1) {
                    text(
                      "Welcome. I'm glad this beautiful company wants to bless Virax springs with their presence today.",
                    );
                  } else {
                    text('My dear friend. Welcome to Virax Springs.');
                  }
                }
                text(' ');
                if (t.ran === 4) {
                  if (s.aca_work >= 1) {
                    text('Professor');
                  } else {
                    text('Mr.');
                  }
                  text(' ');
                  show(s.pcLastName, '$pcLastName');
                  text(". I'm happy you've chosen our establishment today.");
                }
                text(' ');
                if (t.ran === 5) {
                  if (s.aca_work >= 1) {
                    text('Professor');
                  } else {
                    text('Mr.');
                  }
                  text(' ');
                  show(s.pcLastName, '$pcLastName');
                  text(". I hope your day's been well so far.");
                }
                text(" Shout out if there's anything you need. ");
              }
              text(' ');
              if (s.arenascore >= 50) {
                text(' ');
                if (t.ran === 1) {
                  if (s.crew >= 2) {
                    text(
                      "By The Moons. It's you. I saw you at the arena the other day. Welcome. Make yourself comfortable. I'll bring some refreshments to you and your company.",
                    );
                  } else {
                    text('Welcome, great warrior. You bless us with your presence.');
                  }
                }
                text(' ');
                if (t.ran === 2) {
                  if (s.crew >= 2) {
                    text('The Moons bless us. Warrior ');
                    show(s.pcFirstName, '$pcFirstName');
                    text(
                      ", welcome. I'll make sure that you and your beautiful company will leave here with a smile on your faces.",
                    );
                  } else {
                    text('Welcome! A champion of the arena always has a home at Virax Springs.');
                  }
                }
                text(' ');
                if (t.ran === 3) {
                  text('Great warrior of Ikaanos! Welcome.');
                }
                text(' ');
                if (t.ran === 4) {
                  text('You bless us with your presence, great warrior. Welcome.');
                }
                text(' ');
                if (t.ran === 5) {
                  show(s.pcFirstName, '$pcFirstName');
                  text('! The famous warrior. Welcome.');
                }
                text(" Just shout if there's anything we can help you with during your stay here. ");
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          include('ViraxTexts');
        });
        el('div', { class: 'pic' }, () => {
          if (s.action <= 0) {
            text(' ');
            image(s.imgpath + 'Interiors/virax_greet.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 1 && s.action14 !== true && s.event === 0 && s.action1 !== true) {
            text(' ');
            image(s.imgpath + 'Interiors/virax.jpg');
            text(' ');
          }
          text(' ');
          if (s.action === 1 && s.action14b === true && s.event === 0 && s.action1 !== true) {
            text(' ');
            image(s.imgpath + 'Interiors/virax.jpg');
            text(' ');
          }
          text(' ');
          if (s.action14 === true && s.action14b !== true) {
            text(' ');
            image(s.imgpath + 'Interiors/virax_bath.jpg');
            text(' ');
            s.action14b = true;
            text(' ');
          }
          text(' ');
          if (s.action1 === true && s.nsfw === undefined) {
            text(' ');
            image(s.imgpath + 'Interiors/viraxslaves.jpg');
            text(' ');
          }
          text(' ');
          if (s.action2 === true && s.nsfw === undefined) {
            text(' ');
            if (s.event === 1) {
              text(' ');
              image(s.imgpath + 'Interiors/viraxmass1.jpg');
              text(' ');
            }
            text(' ');
            if (s.event === 2) {
              text(' ');
              image(s.imgpath + 'Interiors/viraxmass2.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action3 === true || s.action5 === true) {
            text(' ');
            if (s.event === 1 && s.nsfw === undefined && t.noblow !== true) {
              text(' ');
              image(s.imgpath + 'Interiors/viraxblow1.jpg');
              text(' ');
            }
            text(' ');
            if (t.noblow === true) {
              text(' ');
              image(s.imgpath + 'Interiors/viraxblow1_no.jpg');
              text(' ');
            }
            text(' ');
            if (s.event === 2 && s.nsfw === undefined) {
              text(' ');
              image(s.imgpath + 'Interiors/viraxblow2.jpg');
              text(' ');
            }
            text(' ');
            if (s.action5 === true) {
              text(' ');
              s.event = 0;
              text(' ');
              s.action5 = false;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action4 === true) {
            text('  ');
            if (s.event === 1 && s.nsfw === undefined) {
              text(' ');
              image(s.imgpath + 'Interiors/viraxdegrade1.jpg');
              text(' ');
            }
            text(' ');
            if (s.event === 2 && s.nsfw === undefined) {
              text(' ');
              image(s.imgpath + 'Interiors/viraxdegrade2.jpg');
              text(' ');
            }
            text(' ');
            s.event = 0;
            text(' ');
            s.action4 = false;
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action1 !== true && s.event === 0) {
              text(' ');
              if (s.action13 !== true) {
                link('Get a massage', 'Virax', () => {
                  s.action1 = true;
                });
              } else {
                html('<p class="usedpass">Get a massage</p>');
              }
              text(' ');
              if (s.action14 !== true && s.cash >= 50) {
                link('Take a bath ($50)', 'Virax', () => {
                  s.action14 = true;
                  s.cash -= 50;
                  s.bath = true;
                });
              } else {
                html('<p class="usedpass">Take a bath ($50)</p>');
              }
              text(' ');
              if (s.quest_tori === 1) {
                link('About Tori Helm', 'M2Scaving', () => {
                  s.m2scaving = 1;
                  s.adpos = 3;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.action1 === true) {
              text(' ');
              if (s.cash >= 200 && s.npc.av42.state === 0) {
                link('Tori ($200)', 'Virax', () => {
                  s.action2 = true;
                  s.action1 = false;
                  s.event = 1;
                });
              } else {
                html('<p class="usedpass">Tori ($200)</p>');
              }
              text(' ');
              if (s.cash >= 250) {
                link('Cersei ($250)', 'Virax', () => {
                  s.action2 = true;
                  s.action1 = false;
                  s.event = 2;
                });
              } else {
                html('<p class="usedpass">Cersei ($250)</p>');
              }
              text(' ');
            }
            text(' ');
            if (s.action2 === true) {
              text('  ');
              link('Blowjob', 'Virax', () => {
                s.action3 = true;
                s.action2 = false;
              });
              text(' ');
              link('Finish', 'Virax', () => {
                s.action2 = false;
                s.event = 0;
              });
              text(' ');
            }
            text(' ');
            if (s.action3 === true) {
              text(' ');
              if (t.noblow !== true) {
                text(' ');
                link('Cum! (degrading)', 'Virax', () => {
                  s.action4 = true;
                  s.action3 = false;
                });
                text(' ');
                link('Cum!', 'Virax', () => {
                  s.action5 = true;
                  s.action3 = false;
                });
                text(' ');
              } else {
                text(' ');
                link('Finish', 'Virax', () => {
                  s.action2 = false;
                  s.event = 0;
                  s.action3 = false;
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
              link('Back', 'Virax', () => {
                s.action1 = false;
              });
            }
            text(' ');
            if (s.action1 !== true && s.action2 !== true) {
              text(' ');
              include('Ayden');
              text(' ');
              include('Tori');
              text(' ');
              if (s.npc.av27.state === 0) {
                text(' ');
                link('Hire Ayden', 'RoamAdd', () => {
                  s.c_npc = 'av27';
                });
                text(' ');
              }
              text(' ');
              if (s.npc.av42.state === 0 && s.quest_tori >= 2) {
                text(' ');
                link('Hire Tori', 'RoamAdd', () => {
                  s.c_npc = 'av42';
                });
                text(' ');
              }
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
        if (s.action === 0) {
          text(' ');
          s.action = 1;
          text(' ');
        }
      });
    });
  });
}
