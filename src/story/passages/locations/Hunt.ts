// Migrated from Twine passage "Hunt" (tags: gray no-transition nobr).
import { action, el, goto, html, image, include, link, passage, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Hunt', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Hunt() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.inside = true;
          if (s.gonnahunt === true) {
            text(' ');
            if (s.slavemiss === 99) {
              s.justsold = true;
            }
            text(' ');
            include('NewLoad');
            text(' ');
            s.action = 2;
            text(' ');
          }
          s.passa = passage();
          t.huntpic = 0;
          s.wopos = 91;
          if (s.ownikoria >= 1 && s.owndanugah >= 1 && s.ownletric >= 1 && s.quest_mai <= 6) {
            s.quest_mai = 7;
          }
          html('<div class="headsign">HUNT RESEARCH</div>');
          if (s.action === 0) {
            html(
              ' You enter the alien-like facility formerly known as <em>Hunt Laboratories</em>' +
                '. Most of this building is off-limits to normal civilians. ',
            );
            if (s.huntslave <= 3) {
              html(
                '<br><br><strong><em>' +
                  " There's an active supply mission available here for all slave traders with an Influence of 6,000+ (NPC Menu &gt; Actions &gt; Project Erebos). </em>" +
                  '</strong> ',
              );
            }
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.adpos === 1) {
            text(' ');
            if (s.mcpower <= 69) {
              el('center', {}, () => {
                el('div', { class: 'red tex18px' }, () => {
                  text('Insufficient Power Value (');
                  show(s.mcpower, '$mcpower');
                  text('/70)!');
                });
              });
              html("<br><br> You're not influential enough to get an audience with HRF's chief engineer! ");
            } else {
              el('center', {}, () => {
                el('div', { class: 'green tex18px' }, () => {
                  text('Sufficient Power Value (');
                  show(s.mcpower, '$mcpower');
                  text('/70)!');
                });
              });
              html(
                '<br><br>' +
                  " While it's far from the normal procedure of a strictly governed research facility that still adheres to pre-Severance corporate standards, the chief-engineer of HRF is willing to have a sit-down with a man of your status.  <br>" +
                  '<br>' +
                  " After asking about an audience, it only takes ten minutes before you're guided into Doctor Colton's office. <br>" +
                  '<br><strong>Doctor Colton:</strong> ',
              );
              el('em', {}, () => {
                text('Yes, So... Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(
                  "! What an honor to have you here. Even if we're not technically in the same business (smile). How can I help you?",
                );
              });
              text(' ');
              t.huntpic = 1;
              text(' ');
              s.maiseedask = 1;
              text(' ');
              s.daycount += 2;
              text(' ');
              addmins(12);
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.adpos === 2) {
            text(' ');
            t.huntpic = 1;
            html(' <strong>You:</strong> ');
            el('em', {}, () => {
              html(
                "Ah, doctor. I'm very sorry to disturb you. First of all, lovely office. It's good to see that our old home, Earth, still has a presence among all the decay that is Ikaanos today. Let me keep myself short. I know you're a busy man. <br>" +
                  '<br> I want to ask a service from you. Between House ',
              );
              show(s.pcLastName, '$pcLastName');
              html(
                " and Hunt Research Laboratories. I cannot go into any details I'm afraid but I'll make it worth your while. Trust me. <br>" +
                  '<br>' +
                  " I need some samples, or seeds, to be more preciecly. I'm talking about the fabled Ikoria, the Danugah mushroom and the Letric specimen from Gandaria.  ",
              );
            });
            html('<br><br><strong>Doctor Colton:</strong> ');
            el('em', {}, () => {
              text(' Letric seeds? What does House ');
              show(s.pcLastName, '$pcLastName');
              html(
                " want Letric seeds for? (Smile) Am I perhaps not in a position to inquire about that? You're not the first great house that has come to this facility, asking for favors. We here at HRF lie like a dragon ontop of a treasure hoard of biological specimens.   <br>" +
                  '<br>' +
                  " Anyway. To get to the point (long silence). In these troublesome times, there's always a solution to every problem, especially between gentlemen like us, and, ehm, that donation (wink) we talked about earlier would really come to use now that Project Hyperion and Project Terra are about to begin. I'll arrange an exchange later today (smile). <br>" +
                  '<br>Always a pleasure, Mr. ',
              );
              show(s.pcLastName, '$pcLastName');
              text('!');
            });
            html(
              '<br><br><div class="blink_me"> <strong>Journal updated!</strong> </div><br><strong>' +
                'New location interaction options available!</strong> ',
            );
            s.adpos = 0;
            text(' ');
            s.intalk = false;
            text(' ');
            s.maiprice = 3;
            text(' ');
          }
          text(' ');
          if (s.adpos === 3) {
            text(' ');
            t.huntpic = 1;
            html(' <strong>You:</strong> ');
            el('em', {}, () => {
              html(
                "Ah, doctor. I'm sorry to disturb you. Ehm. First of all, lovely office. It's good to see that our old home, Earth, still has a presence among all the decay that is Ikaanos today. But let me keep myself short. I know you're a busy man. <br>" +
                  '<br>' +
                  " I know this Raikan fellow, Mr. Oshiro, who's one of Raana's greatest gardeners. I'm interested in employing him for House ",
              );
              show(s.pcLastName, '$pcLastName');
              html(
                "'s future business endevours. That's also something that would benefit Ikaanos and The Republic - more taxes, better supplies and secure trade routes. <br>" +
                  '<br>' +
                  " Anyway, he asked for some specimens that I know you keep in storage here. Letric seeds, Danugah spores and Ikoria seeds. I'd need to get a small sample of them - about 400 seeds per plant or so. If that could be arranged, you and Hunt Laboratories would definitely become House ",
              );
              show(s.pcLastName, '$pcLastName');
              text("'s future allies (smile). ");
            });
            html('<br><br><strong>Doctor Colton:</strong> ');
            el('em', {}, () => {
              html(
                "Wow. Okay. That's a pretty heavy list. Letric seeds? You know what those can do to your mind? Hmm... However... I believe I remember this fellow, Oshiro. Toshi Oshiro, right? I know about his legend even if it's a long time since he did any real business. I actually made a field-study down in Raikan about two decades ago and met him and his wife. Lovely couple. Wonderful tea. Had an almost  imperceivable psychedelic effect if I remember correctly. <br>" +
                  '<br>' +
                  " Anyway. To get to the point (long silence). In these troublesome times, there's always a solution to every problem, especially between gentlemen like us, and, ehm, that donation (wink) we talked about earlier would really come in handy now that Project Hyperion and Project Terra are about to begin. I'll arrange an exchange later today (smile). <br>" +
                  '<br>Always a pleasure, Mr. ',
              );
              show(s.pcLastName, '$pcLastName');
              text('!');
            });
            html(
              '<br><br><div class="blink_me"> <strong>Journal updated!</strong> </div><br><strong>' +
                'New location interaction options available!</strong> ',
            );
            s.adpos = 0;
            text(' ');
            s.intalk = false;
            text(' ');
            s.maiprice = 4;
            text(' ');
          }
          text(' ');
          if (s.action === 3) {
            el('div', { class: 'storybox' }, () => {
              el('div', { class: 'row' }, () => {
                if (s.ownikoria === undefined) {
                  el('div', { class: 'resholder lighthover' }, () => {
                    action(
                      () => {
                        image(s.imgpath + '/Stuff/ikoriabutt.png');
                      },
                      () => {
                        text(' \t');
                        goto('Hunt');
                        text(' \t');
                        s.event = 92;
                        text(' ');
                      },
                    );
                  });
                } else {
                  el('div', { class: 'resholder opac' }, () => {
                    image(s.imgpath + '/Stuff/ikoriabutt.png');
                  });
                }
                text(' ');
                if (s.owndanugah === undefined) {
                  el('div', { class: 'resholder' }, () => {
                    el('div', { class: 'lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/danugahbutt.png');
                        },
                        () => {
                          text(' \t');
                          goto('Hunt');
                          text(' \t');
                          s.event = 93;
                          text(' ');
                        },
                      );
                    });
                  });
                } else {
                  el('div', { class: 'resholder opac' }, () => {
                    image(s.imgpath + '/Stuff/danugahbutt.png');
                  });
                }
                text(' ');
                if (s.ownletric === undefined) {
                  el('div', { class: 'resholder' }, () => {
                    el('div', { class: 'lighthover' }, () => {
                      action(
                        () => {
                          image(s.imgpath + '/Stuff/lectricbutt.png');
                        },
                        () => {
                          text(' \t');
                          goto('Hunt');
                          text(' \t');
                          s.event = 94;
                          text(' ');
                        },
                      );
                    });
                  });
                } else {
                  el('div', { class: 'resholder opac' }, () => {
                    image(s.imgpath + '/Stuff/lectricbutt.png');
                  });
                }
              });
            });
          }
          text(' ');
          if (s.action === 2) {
            text(' ');
            include('SlaveMiss');
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.action !== 2) {
            text(' ');
            if (s.event <= 0) {
              text(' ');
              if (t.huntpic === 0) {
                text(' ');
                image(s.imgpath + 'Interiors/hunt1.jpg');
                text(' ');
              }
              text(' ');
              if (t.huntpic === 1) {
                text(' ');
                image(s.imgpath + 'Interiors/hunt2.jpg');
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              include('GenBuy');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action === 2) {
            text(' ');
            if (t.prow === undefined) {
              text(' ');
              if (s.huntslave === 1) {
                text(' ');
                image(s.imgpath + 'Interiors/huntsl1.jpg');
                text(' ');
              }
              text(' ');
              if (s.huntslave === 2) {
                text(' ');
                image(s.imgpath + 'Interiors/huntsl2.jpg');
                text(' ');
              }
              text(' ');
              if (s.huntslave >= 3) {
                text(' ');
                image(s.imgpath + 'Interiors/huntsl3.jpg');
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Interiors/prow.jpg');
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
            if (s.action === 1 && s.adpos === 0) {
              text(' ');
              if (s.credit >= 6000 && s.huntslave === undefined) {
                link('Available missions', 'Hunt', () => {
                  s.action = 2;
                });
              } else {
                html('<p class="usedpass">Available missions</p>');
              }
              text(' ');
            }
            text(' ');
            if (t.con === true) {
              text(' ');
              link('Start!', 'Hunt', () => {
                s.action = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.adpos === 1 && s.mcpower >= 70) {
              text(' ');
              link("Present your case (don't tell the truth)", 'Hunt', () => {
                s.adpos = 2;
              });
              text(' ');
              link('Present your case (tell the truth)', 'Hunt', () => {
                s.adpos = 3;
              });
              text(' ');
            }
            text(' ');
            if (s.adpos >= 3) {
              text(' ');
              link('Alright, thanks!', 'Hunt', () => {
                s.adpos = 0;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.maiseedask === undefined && s.adpos === 0 && s.action === 1 && s.quest_mai >= 2 && s.quest_mai <= 6) {
              link("Inquire about Mr. Oshiro's seeds", 'Hunt', () => {
                s.adpos = 1;
                s.intalk = true;
              });
            }
            text(' ');
            if (s.adpos === 1 && s.mcpower <= 69) {
              link('Nevermind', 'Hunt', () => {
                s.adpos = 0;
                s.intalk = false;
              });
            }
            text(' ');
            if (s.adpos === 0 && s.action === 1 && s.action !== 3) {
              text(' ');
              if (s.quest_mai >= 2 && s.quest_mai <= 6 && s.maiseedask >= 1) {
                link("acquire Oshiro's seeds", 'Hunt', () => {
                  s.action = 3;
                });
              }
              text(' ');
            }
            text(' ');
            if (s.ver >= 10830) {
              text(' ');
              if (s.gonnahunt === true) {
                text(' ');
                link('Return', 'SMenu2', () => {
                  s.action = 0;
                });
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.action === 3 || s.action === 2) {
                text(' ');
                link('Back', 'Hunt', () => {
                  s.action = 1;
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
      });
    });
  });
  s.removebutt = false;
}
