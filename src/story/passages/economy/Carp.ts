// Migrated from Twine passage "Carp" (tags: gray no-transition nobr).
import { action, el, goto, html, image, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'Carp', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Carp() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.wopos = 26;
          s.inside = true;
          html('<div class="headsign">CARPENTER</div>');
          if (s.action === 1) {
            text(" You're standing in the workshop of ");
            if (s.days >= 2000) {
              text('Feltor Kai');
            } else {
              text('Lombar Kai');
            }
            text('. ');
          }
          text(' ');
          if (s.action === 0) {
            text(' You enter the workshop of ');
            if (s.days >= 2000) {
              text("Lombar Kai's son, Feltor Kai, who's recently taken over after his deceased father who specialized");
            } else {
              text('Lombar Kai - an old carpenter who specializies');
            }
            html(
              ' in many different fields of woodworking and metal craftsmanship: furniture, household appliances, vehicles and art. <br>' +
                '<br> The smell of fresh haal wood hangs like a cloud of incense in here.  ',
            );
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 2 || s.action === 3) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/armchairbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Carp');
                      text(' \t');
                      s.event = 165;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/sofabutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Carp');
                      text(' \t');
                      s.event = 166;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/luxsofabutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Carp');
                      text(' \t');
                      s.event = 167;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/bookshelfbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Carp');
                      text(' \t');
                      s.event = 168;
                      text(' \t');
                      s.action = 3;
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
                      image(s.imgpath + 'Stuff/bedsinglebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Carp');
                      text(' \t');
                      s.event = 169;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/beddoublebutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Carp');
                      text(' \t');
                      s.event = 170;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/dinnersetbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Carp');
                      text(' \t');
                      s.event = 171;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  action(
                    () => {
                      image(s.imgpath + 'Stuff/deskbutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Carp');
                      text(' \t');
                      s.event = 172;
                      text(' \t');
                      s.action = 3;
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
                      image(s.imgpath + 'Stuff/bedmegabutt.png');
                    },
                    () => {
                      text(' \t');
                      goto('Carp');
                      text(' \t');
                      s.event = 193;
                      text(' \t');
                      s.action = 3;
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Weapons/buttempty.png');
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Weapons/buttempty.png');
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  el('div', { class: 'opac' }, () => {
                    image(s.imgpath + 'Weapons/buttempty.png');
                  });
                });
              });
            });
          }
          text(' ');
          if (s.action === 99) {
            text(' You approach ');
            if (s.days >= 2000) {
              text('Feltor');
            } else {
              text('old Lombar');
            }
            html(" Kai in one of the work rooms.<br><br> He stops what he's doing and looks up at you. <br><br>");
            el('strong', {}, () => {
              if (s.days >= 2000) {
                text('Feltor');
              } else {
                text('Lombar');
              }
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.quest_catho7 >= 4) {
                text(' Greetings, brother.  ');
                t.ran = random(1, 5);
                text(' ');
                if (t.ran === 1) {
                  text("The new mill's running fine up in The Docks. Thanks for stepping in.");
                }
                text(' ');
                if (t.ran === 2) {
                  text('Again, thank you for everything.');
                }
                text(' ');
                if (t.ran === 3) {
                  text('God bless you for everything.');
                }
                text(' ');
                if (t.ran === 4) {
                  text('May the Saints guide you.');
                }
                text(' ');
                if (t.ran === 5) {
                  text("I'm happy to see you.");
                }
                text(' How can I be of service? ');
              } else if (s.mcpower >= 30) {
                text(' Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(". I didn't notice you. Terribly sorry. How can I be of assistance?");
              } else {
                text(' Yes, how can I help you?');
              }
            });
            text(' ');
          }
          text(' ');
          if (s.action === 4) {
            html(" <strong>You:</strong> <em>How's business around here? Anyone giving you a hard time?</em><br><br>");
            el('strong', {}, () => {
              if (s.days >= 2000) {
                text('Feltor');
              } else {
                text('Lombar');
              }
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.carpbus === undefined) {
                text(
                  "Yeah, all is pretty good I'd dare to say, even if the magistrate's givin' me some trouble when he's sober. But it's nothing I can't handle. ",
                );
                if (s.quest_catho7 >= 6) {
                  text("All's also quiet up at The Docks and in Whitehaven. Everything's running smoothly. ");
                  if (s.faction.ikaanos.control <= 19) {
                    text('Despite the state of things.');
                  }
                }
              } else {
                text("Oh, no, Sir. Since you stepped in, everything's been calm and quiet.");
              }
            });
            html("<br><br><strong>You:</strong> <em>That's good to hear.</em> ");
            s.action2 = true;
            text(' ');
          }
          text(' ');
          if (s.action === 5) {
            html(' <strong>You:</strong> ');
            el('em', {}, () => {
              if (s.action2 === true) {
                text('Anyway. I have another question. ');
              } else {
                text('Hello. I just wanted to ask.');
              }
              text(" You're in need of workers? I happen to specialize in that type of business.");
            });
            html('<br><br>');
            el('strong', {}, () => {
              if (s.days >= 2000) {
                text('Feltor');
              } else {
                text('Lombar');
              }
              text(':');
            });
            html(
              ' <em>' +
                'Yeah. I can use a set of helping hands around here. Mostly carrying stuff around, especially when Skyguard need their crawlers fixed. Will be tough work, but it pays good.</em>',
            );
            el('div', { class: 'storybottom' }, () => {
              el('div', { class: 'row' }, () => {
                html(
                  '<div class="vendorleft"> <center> <div class="introchofilled lefttex"> <div class="tex6px"><br>' +
                    '</div> <center><strong>WORK DETAILS</strong> </center> <div class="vsmalltex"><hr color="black">' +
                    '</div> <div class="tex6px"><br></div> <strong>Income: </strong> $40/day<br> <strong>Risks:</strong>' +
                    ' <div class="green">Low</div><br> <strong>Age:</strong> 12 or older<br> </div> </center> </div>',
                );
                el('div', { class: 'vendorright' }, () => {
                  if (s.workcarp === undefined) {
                    text(' ');
                    include('VendDisc');
                    text(' ');
                    s.workcarp = 0;
                    text(' ');
                  }
                });
              });
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action === 3) {
            text(' ');
            include('GenBuy');
            text(' ');
          } else if (s.intalk === true) {
            text(' ');
            if (s.days >= 2000) {
              text(' ');
              image(s.imgpath + 'Interiors/carp3.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/carp2.jpg');
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Interiors/carp.jpg');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action <= 1) {
              link('Browse wares', 'Carp', () => {
                s.action = 2;
              });
            }
            text(' ');
            if (s.intalk === true) {
              text(' ');
              if (s.action !== 4) {
                link("How's business?", 'Carp', () => {
                  s.action = 4;
                });
              } else {
                html('<p class="usedpass">How\'s business?</p>');
              }
              text(' ');
              if (s.workcarp === undefined) {
                text(' ');
                if (s.action !== 5) {
                  link('Need workers?', 'Carp', () => {
                    s.action = 5;
                  });
                }
                text(' ');
              }
              text('  ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.intalk !== true) {
              text(' ');
              link('Talk to owner', 'Carp', () => {
                s.action = 99;
                s.intalk = true;
              });
              text(' ');
            } else {
              text(' ');
              link('End conversation', 'Carp', () => {
                s.action = 1;
                s.intalk = false;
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
