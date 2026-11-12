// Migrated from Twine passage "MaleYouthTexts" (tags: nobr).
import { el, html, random, s, show, t, text } from '../../api';

export const meta = { name: 'MaleYouthTexts', tags: ['nobr'] };

export default function p_MaleYouthTexts() {
  t.ran = random(1, 5);
  t.ran2 = random(1, 5);
  if (t.girlid === 353) {
    text(' ');
    show(t.girlname, '_girlname');
    html(
      " is idling in a corner, looking like he's completely unaware of his surroundings. <br><br><strong>" +
        'Prowler:</strong> ',
    );
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('(Low, grumbling sound)');
      }
      text(' ');
      if (t.ran === 2) {
        text('Uuhh..');
      }
      text(' ');
      if (t.ran === 3) {
        text('Uuuuuuuuuuu...');
      }
      text(' ');
      if (t.ran === 4) {
        text('Grrahh...');
      }
      text(' ');
      if (t.ran === 5) {
        text('Uuuuuuggghhh...');
      }
      text(' ');
    });
    t.imprisononly = true;
    t.nointer = true;
    html('<br><br>');
    el('strong', {}, () => {
      el('em', {}, () => {
        text('NOTE! The presence of ');
        show(t.girlname, '_girlname');
        text(
          " negatively affects all living household NPC's Happiness (-2/day) down to a minimum of 50 - if their WILLPOWER is 39 or less!",
        );
      });
    });
    text('  ');
  } else if (t.age <= 17) {
    text(' ');
    show(t.girlname, '_girlname');
    text(' is currently  ');
    if (t.npc.discipline <= 29) {
      text(' ');
      if (s.girlroll3 === 1) {
        text('occupying the sofa inside your living room.');
      }
      text(' ');
      if (s.girlroll3 === 2) {
        text('moving randomly between the living room and your kitchen.');
      }
      text(' ');
      if (s.girlroll3 === 3) {
        text('trying to start a project of an unknown nature outside in your yard.');
      }
      text(' ');
      if (s.girlroll3 === 4) {
        text('taking a short rest inside one of your guest rooms.');
      }
      text(' ');
    } else if (t.npc.discipline <= 59) {
      text(' ');
      if (s.girlroll3 === 1) {
        text('performing ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' expected chores outside in the yard.');
      }
      text(' ');
      if (s.girlroll3 === 2) {
        text('cleaning the hallway with a broomstick.');
      }
      text(' ');
      if (s.girlroll3 === 3) {
        text('watering some plants in one of your many rooms.');
      }
      text(' ');
      if (s.girlroll3 === 4) {
        text('taking a short rest inside your living room.');
      }
      text(' ');
    } else {
      text(' ');
      if (s.girlroll3 === 1) {
        text('performing ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' her duty as your servant by wiping the floor spotless in one of your many rooms.');
      }
      text(' ');
      if (s.girlroll3 === 2) {
        text('going through an old supply chest, sorting and throwing away things that are broken or out of use.');
      }
      text(' ');
      if (s.girlroll3 === 3) {
        text('showing ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' diligence by cleaning one of your many rooms.');
      }
      text(' ');
      if (s.girlroll3 === 4) {
        text('outside in your yard, diligently performing a randomly chosen maintenance task. ');
      }
      text(' ');
    }
    text(' ');
  } else {
    text('  ');
    if (t.npc.willpower >= 10) {
      text(' ');
      if (t.npc.scarefactor >= 4 || t.npc.masterlove <= 9 || t.npc.defcount >= 20) {
        t.badboy = true;
      }
      text(' ');
    }
    text(' ');
    if (t.girldo === -99) {
      text(" You've just merged ");
      show(t.girlname, '_girlname');
      text(" to your household and he's currently busy accepting and assimilating to his new position.   ");
      if (t.npc.girlid >= 334 && t.npc.girlid <= 337) {
        t.ranred = random(1, 12);
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ranred === 1) {
            text('(Bows his head) I am your servant, daimyo. The Oracle demands it.');
          }
          text(' ');
          if (t.ranred === 2) {
            text('Your banner now flies above me. I will not dishonor it.');
          }
          text(' ');
          if (t.ranred === 3) {
            text("The Oracle's sight stretches far beyond the sea. Perhaps this was always my destined path.");
          }
          text(' ');
          if (t.ranred === 4) {
            text('(Keeps his eyes lowered) I am still learning the customs of this household, daimyo. Know that I, ');
            show(t.girlname, '_girlname');
            text(' ');
            show(t.last, '_last');
            text(', is now your eternal servant.');
          }
          text(' ');
          if (t.ranred === 5) {
            text('The Red Tide teaches obedience. I intend to honor my ways.');
          }
          text(' ');
          if (t.ranred === 6) {
            text('(Bows his head) I am yours, Dono. The Oracle demands it.');
          }
          text(' ');
          if (t.ranred === 7) {
            text('Each dawn, I will ask The Oracle for guidance. For now, I am your servant.');
          }
          text(' ');
          if (t.ranred === 8) {
            text(
              'Dono. (Nods his head in respect) Many of my brothers would rather die than serve a foreign lord. I am however not that fortunate.',
            );
          }
          text(' ');
          if (t.ranred === 9) {
            text(
              '(Straightens his posture) I am now a Kagemono. That means I am bound to serving you, Lord of Redhaven.',
            );
          }
          text(' ');
          if (t.ranred === 10) {
            text(
              'The great northern lake carries warriors wherever it pleases. Today, its currents have brought me here. I am now your servant.',
            );
          }
          text(' ');
          if (t.ranred === 11) {
            text(
              '(Nods in respect) Daimyo. If The Oracle wished me elsewhere, it would have shown me another path. Now I am here, a Kagemono, ready to serve you.',
            );
          }
          text(' ');
          if (t.ranred === 12) {
            text('(Respectful bow) I am bound to serving you, Dono. Wherever you want me, I will go.');
          }
        });
        text(' ');
      }
      text('  ');
      if (s.girlid === 362 && s.helm1say === true && t.npc.daysa <= 2) {
        html('<br><br>');
        if (s.techmod >= 2) {
          text(
            "You catch Mr. Helm admiring your tremendously expensive tech module that's set up close to your office. The man is almost twitching from excitement, as if he's fighting an urge to throw himself over it like a hungry wrool cat being offered food.",
          );
        } else {
          text(
            "You catch Gregory outside on your walls where he's looking out over Ikaanos with an longing, almost depressed look on his face.",
          );
        }
        html('<br><br><strong>Gregory:</strong> ');
        el('em', {}, () => {
          if (s.techmod >= 2) {
            text(
              'A magnificent piece, Sir. Do you know how to use it? I can help you – not only with navigating The Grid but also if you need assistance out on the field. ',
            );
          } else {
            text('Oh, Sorry, ');
            show(s.callname, '$callname');
            text(
              '. (Long pause) So much has changed since I was a free man, before the Robárt household. This city is not moving in the right direction.',
            );
          }
        });
        text('  ');
        t.nospells = true;
        text(' ');
        if (s.techmod >= 2) {
          html(
            "<br><br> Gregory's <strong>Respect (+3)</strong> and <strong>Happiness (+4)</strong>" +
              ' have increased! ',
          );
          s.respect += 3;
          text(' ');
          s.happiness += 4;
          text(' ');
          t.npc.respect += 3;
          text(' ');
          t.npc.happiness += 4;
          text(' ');
        }
        text(' ');
        delete s.helm1say;
        text(' ');
      }
      text('  ');
    } else if (t.girldo >= -4 && t.badboy === true) {
      text(' ');
      if (s.girlroll3 === 1) {
        show(t.girlname, '_girlname');
        text(" is walking around with a confident smile on his face, like he's planning something. ");
        t.rant = random(1, 8);
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (t.rant === 1) {
            text('What the fuck do you want?');
          }
          text(' ');
          if (t.rant === 2) {
            text('What?');
          }
          text(' ');
          if (t.rant === 3) {
            text('What!?');
          }
          text(' ');
          if (t.rant === 4) {
            text("Fuck you, okay. I won't be staying long.");
          }
          text(' ');
          if (t.rant === 5) {
            text("Get lost. You can't persuade me.");
          }
          text(' ');
          if (t.rant === 6) {
            text('What do you want, fuck-face?');
          }
          text(' ');
          if (t.rant === 7) {
            text("You won't get me next time, asshole.");
          }
          text(' ');
          if (t.rant === 8) {
            text("What do you want? I'm not your fucking slave, asshole.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.girlroll3 === 2) {
        text('You catch ');
        show(t.girlname, '_girlname');
        text(" idling in the foyer, like he's waiting for something.  ");
        t.rant = random(1, 8);
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (t.rant === 1) {
            text('(Whisper) Bitch…');
          }
          text(' ');
          if (t.rant === 2) {
            text('Oh, hello. What?');
          }
          text(' ');
          if (t.rant === 3) {
            text('What?');
          }
          text(' ');
          if (t.rant === 4) {
            text('You want something, assh… Master?');
          }
          text(' ');
          if (t.rant === 5) {
            text('Yeah, what is it?');
          }
          text(' ');
          if (t.rant === 6) {
            text('What do you want, asshole?');
          }
          text(' ');
          if (t.rant === 7) {
            text("I won't be staying long. Rest assured.");
          }
          text(' ');
          if (t.rant === 8) {
            text("Don’t think you own me. I'll escape when the time is right.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.girlroll3 >= 3) {
        text(' ');
        show(t.girlname, '_girlname');
        text(' is currently idling in your yard, underneath the old oak tree, sporting a wry, suspicious smile. ');
        t.rant = random(1, 8);
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (t.rant === 1) {
            text("What's with the face, asshole?");
          }
          text(' ');
          if (t.rant === 2) {
            text("Yeah? Can't a guy take a short fiver?");
          }
          text(' ');
          if (t.rant === 3) {
            text('What do you want?');
          }
          text(' ');
          if (t.rant === 4) {
            text('What the fuck is it?');
          }
          text(' ');
          if (t.rant === 5) {
            text('Yeah? What is it?');
          }
          text(' ');
          if (t.rant === 6) {
            text('(Laughter) You better stay the fuck away from me, asshole.');
          }
          text(' ');
          if (t.rant === 7) {
            text("I'm not your fucking ");
            show(t.callit, '_callit');
            text('. Got it?');
          }
          text(' ');
          if (t.rant === 8) {
            text('What the fuck do you want?');
          }
          text(' ');
        });
        text('  ');
      }
      text(' ');
    } else if (t.girldo <= 1) {
      text(' ');
      if (s.girlroll3 === 1) {
        show(t.girlname, '_girlname');
        text(
          " isn't doing very much right now, just idling in your living room where he's reading some old magazines.",
        );
      }
      text(' ');
      if (s.girlroll3 === 2) {
        show(t.girlname, '_girlname');
        text(
          ' seems to be pretty occupied with himself right now – fixing his gear, mending his clothes and watching dreamily out through one of the windows.',
        );
      }
      text(' ');
      if (s.girlroll3 >= 3) {
        text('You catch ');
        show(t.girlname, '_girlname');
        text(" in your living room where he's sitting ");
        if (s.mch.liveroom.furn3 >= 1) {
          text('in one of the armchairs');
        } else {
          text('comfortably in the sofa');
        }
        text('  ');
        if (s.girlroll2 === 1) {
          text("reading one of your brother's old books.");
        }
        text(' ');
        if (s.girlroll2 === 2) {
          text('fiddling with some empty cartridges.');
          if (t.masterlove <= 19 || t.scarefactor >= 3) {
            text(' He gives you a wry smile while inspecting a 7.62 case. ');
          }
        }
        text(' ');
        if (s.girlroll2 === 3) {
          text('reading through some old magazines.');
        }
        text(' ');
        if (s.girlroll2 >= 4) {
          text('reading an old history compendium.');
        }
        text(' ');
        if (s.girlroll2 >= 3 && t.npc.traitnerd >= 80 && s.firstsay === true) {
          html('<br><br>');
          t.ranbook = random(1, 6);
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ranbook === 1) {
              text('Wow. This article here says WW3 actually "started" in the Middle East! ');
            }
            text(' ');
            if (t.ranbook === 2) {
              text(
                'Yikes. Did you know they used AI-controlled robot crawlers during the invasion of Belarus back in the late 2020s?',
              );
            }
            text(' ');
            if (t.ranbook === 3) {
              text('(Faint mumblings) Shit… The PAC had 83,000 tanks…! Ah, Sir. What is it?');
            }
            text(' ');
            if (t.ranbook === 4) {
              text('Oh, sorry, Sir, I was just reading about The Empress Wars here. How can I help you?');
            }
            text(' ');
            if (t.ranbook === 5) {
              text('Oh. Hey, ');
              show(s.callname, '$callname');
              text('. You should really read this article about WW3. Very interesting theories. ');
            }
            text(' ');
            if (t.ranbook === 6) {
              text('Hello, Sir. How can I help you?');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
    } else if (t.girldo <= 2) {
      text(' ');
      if (s.girlroll3 === 1) {
        text('You catch ');
        show(t.girlname, '_girlname');
        text(
          " outside in your yard, where he's performing some casual cleaning chores. His strokes with the broomstick are heavy, however, suggesting he's not particularly amused about his current position. ",
        );
      }
      text(' ');
      if (s.girlroll3 === 2) {
        show(t.girlname, '_girlname');
        text(' is currently outside in your yard, doing some minor maintenance chores. ');
        if (t.masterlove <= 19) {
          text("His eyes sometimes wander between his tasks and the top of your walls, like he's planning something. ");
        }
      }
      text(' ');
      if (s.girlroll3 >= 3) {
        text(
          "Your slave is currently inside one of your sheds, where he's trying to perform or trying to look like he's performing something important.",
        );
      }
      text(' ');
      if (s.girlroll3 >= 3 && s.firstsay === true) {
        text(' ');
        if (t.npc.traittech >= 80 || t.npc.traitnerd >= 80) {
          html('<br><br>');
          t.ranbook = random(1, 6);
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ranbook === 1) {
              text(
                "Oh, hello. I'm just trying to rewire the connector here. Must've been dead for centuries. Look at all this verdigris.",
              );
            }
            text(' ');
            if (t.ranbook === 2) {
              text('Hello, ');
              show(s.callname, '$callname');
              text('. I just fixed this wall-hanger here. Yepp!');
            }
            text(' ');
            if (t.ranbook === 3) {
              text('(Startled voice) Oh, ');
              show(s.callname, '$callname');
              text('. Just getting some tools!');
            }
            text(' ');
            if (t.ranbook === 4) {
              text('Greetings, my Lord! These tools here weren’t properly arranged. Fixed now. ');
              if (s.npc.av30.state >= 1 && s.girlid !== 30) {
                text("Bud's probably been keeping himself busy in here (nervous laughter).");
              }
              text(' ');
            }
            text(' ');
            if (t.ranbook === 5) {
              text(
                "Hey, my Lord. I'm just admiring the beams supporting the roof here. They're made from Renner Haal wood. That means they were cut down before The Severance. You got a quarter-of-a-millennia old structure here. Quite impressive!",
              );
            }
            text(' ');
            if (t.ranbook === 6) {
              text("Greetings. I'm just trying to remove these ");
              if (s.npc.av30.state >= 1 && s.girlid !== 30) {
                text(
                  'poorly written scribblings here… "Budmaster outpost". "Bud\'s Crib"… I think we all know who\'s to blame.',
                );
              } else {
                text("old scribblings here. They're really offensive. Gets into my personal sphere a little too much.");
              }
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
    } else if (t.girldo <= 3) {
      text(' ');
      if (s.girlroll3 === 1) {
        show(t.girlname, '_girlname');
        html(
          " is currently performing some maintenance chores outside in your yard. He's working with a surprising diligence that leaves a satisfying smile on your face. <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.girlroll2 === 1) {
            text("This roof would've collapsed within five years. Better fix it now.");
          }
          text(' ');
          if (s.girlroll2 === 2) {
            text('Sooner is better than too late. Right, ');
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
          if (s.girlroll2 === 3) {
            text("We might have to demolish this shed. I'm doin' my best to salvage it. The roof's most important.");
          }
          text(' ');
          if (s.girlroll2 === 4) {
            text("I'll finish decking this roof before my coffee-break, ");
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.girlroll3 === 2) {
        text('You catch ');
        show(t.girlname, '_girlname');
        text(" outside in your yard, where he's performing some heavier cleaning chores.");
      }
      text(' ');
      if (s.girlroll3 >= 3) {
        show(t.girlname, '_girlname');
        text(' is currently inside your house, looking for anything that needs fixing or his attention in any way.');
      }
      text(' ');
    } else if (t.girldo <= 5) {
      text(' ');
      if (s.girlroll3 === 1) {
        show(t.girlname, '_girlname');
        html(' is close at hand, ready to act on any command you might issue him. <br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.girlroll2 === 1) {
            text('Yeah? How can I help?');
          }
          text(' ');
          if (s.girlroll2 === 2) {
            text('You need something, ');
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
          if (s.girlroll2 >= 3) {
            text('Yes, ');
            show(s.callname, '$callname');
            text('? ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.girlroll3 === 2) {
        text('You catch ');
        show(t.girlname, '_girlname');
        text(
          " performing some cleaning chores inside your house. He's doing them with uttermost diligence, leaving no spot untouched. ",
        );
      }
      text(' ');
      if (s.girlroll3 >= 3) {
        text('Right now, ');
        show(t.girlname, '_girlname');
        text(
          ' is busy going in and out of your house, either occupying himself with yard-based chores or other tasks inside one of your rooms.',
        );
      }
      text(' ');
    } else {
      text('  ');
      if (s.girlroll3 === 1) {
        text('You find ');
        show(t.girlname, '_girlname');
        html(' close by, ready to heed any command you might throw at him. <br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.girlroll2 === 1) {
            text('Sir! Yes, Sir!');
          }
          text(' ');
          if (s.girlroll2 === 2) {
            show(s.callname, '$callname');
            text('? ');
            if (t.npc.lesbian >= 80) {
              text('You want my bodily services?');
            }
            text(' ');
          }
          text(' ');
          if (s.girlroll2 === 3) {
            text('How may I serve you? ');
            if (t.npc.lesbian >= 80) {
              text('Know that I am ready, both with body and mind.');
            }
          }
          text(' ');
          if (s.girlroll2 === 4) {
            text("Please, let me know what you need and I'll get it, ");
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.girlroll3 === 2) {
        text('You catch ');
        show(t.girlname, '_girlname');
        text(' jogging between chores outside in your yard. His diligence is almost too much.');
      }
      text(' ');
      if (s.girlroll3 >= 3) {
        show(t.girlname, '_girlname');
        html(
          " is currently performing one of his many self-assigned chores, which he's doing with uttermost diligence.  <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.girlroll2 === 1) {
            text('Sir!');
          }
          text(' ');
          if (s.girlroll2 === 2) {
            show(s.callname, '$callname');
            text('? ');
          }
          text(' ');
          if (s.girlroll2 === 3) {
            text('I like to do everything twice, even if the first attempt was done with perfection.');
          }
          text(' ');
          if (s.girlroll2 === 4) {
            text('How may I serve you, ');
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
