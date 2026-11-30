// Migrated from Twine passage "IniDescs" (tags: nobr).
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'IniDescs', tags: ['nobr'] };

export default function p_IniDescs() {
  s.descroll = random(1, 5);
  s.descroll2 = random(1, 4);
  s.descroll3 = random(1, 3);
  s.bedroom = s.mch.bedroom.level;
  s.bedroom += 1;
  s.liveroom = s.mch.liveroom.level;
  s.liveroom += 1;
  s.bathroom = s.mch.bathroom.level;
  s.bathroom += 1;
  if (s.action12 === true && s.action6 === false) {
    text(' ');
    if (s.sexscene === 1) {
      text(' ');
      s.pic = 4;
      text(' ');
      if (s.bedroom === 1) {
        text('You lead ');
        show(s.girlname, '$girlname');
        text(' over to your small bedroom, intent on letting the ');
        if (s.oralnow) {
          text('blowjob');
        } else {
          text('intercourse');
        }
        html(' take place there. <br><br>');
        if (s.descroll3 === 1) {
          text(
            'A fluorescent strip light creates a sharp glow that does very little to hide the moldy spots on the ceiling. ',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('The dirty walls around you bathe in a grayish hue, illuminated by a lonely ceiling lamp. ');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'The room is in dire need of an upgrade. Parts of the concrete walls have crumbled and much of the original paint has folded away.',
          );
        }
        html('<br><br> After filling your nostrils with the room’s somewhat stale odor, you turn toward the ');
        if (s.arousal <= 0) {
          text('nervous');
        }
        if (s.arousal >= 5) {
          text('aroused');
        }
        html(' girl. <br><br>');
        el('strong', {}, () => {
          text('The squalor has negatively affected ');
          show(s.girlnames, '$girlnames');
          text(' arousal!');
        });
        text(' ');
        s.arousal -= 1;
        text(' ');
      }
      text(' ');
      if (s.bedroom === 2) {
        text('You bring ');
        show(s.girlname, '$girlname');
        html(
          ' down the corridor and in to your bedroom in the farthest end of the house. <br><br>' +
            ' After removing some pillows from the bed and putting on an extra sheet, you turn your hungry gaze toward the girl.  ',
        );
      }
      text(' ');
      if (s.bedroom >= 3) {
        text("You're standing inside your luxurious bedroom together with ");
        show(s.girlname, '$girlname');
        text(", hoping that she'll appreciate its grandeur while ");
        if (s.oralnow) {
          text('blowing your cock');
        }
        if (s.analnow) {
          text('taking your cock up her ass');
        }
        if (s.pussynow) {
          text("you're fucking her");
        }
        html('. <br><br>');
        if (s.descroll3 === 1) {
          html(
            ' The lights automatically dim themselves when you walk inside the suite, and an almost imperceptible humming tells you that the climate controls have begun to work toward a more proper temperature. <br>' +
              '<br>After taking a few delightful breaths of the fresh air, you turn toward the girl. ',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          html(
            ' You immediately activate the ambiance system, which projects colorful landscapes on the wall opposite your large bed.<br>' +
              '<br>' +
              ' After appreciating them for a couple of seconds, you turn toward the girl with a confident smile. ',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'After removing some decoration pillows from the top of your bed, you turn toward the girl with a hungry gaze.',
          );
        }
        text(' ');
        if (s.bedroom === 4) {
          html('<br><br><strong>The overwhelming luxury has increased the girl’s arousal!</strong>');
          s.arousal += 2;
        }
        text(' ');
      }
      text(' ');
      if (s.like === false && s.bedroom !== 4 && s.arousal <= 2) {
        html('<br><br>');
        if (s.descroll3 === 1) {
          show(s.girlnames, '$girlnames');
          text(" uneasiness tells you that she's not looking forward to what's coming up next. ");
        }
        text(' ');
        if (s.descroll3 === 2) {
          show(s.girlname, '$girlname');
          text(
            " seems uneasy, moving restlessly from side to side. It's obvious that she's not looking forward to what's about to happen to her. ",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text("You'll be working uphill if your goal is to make ");
          show(s.girlname, '$girlname');
          text(" interested because right now, she's both uneasy and uncomfortable, obviously not looking forward to ");
          if (s.oralnow === true) {
            text('taking your dick in her mouth');
          }
          if (s.analnow === true) {
            text('having her ass fucked by you');
          }
          if (s.pussynow === true) {
            text('having sex with you');
          }
          text('.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 2) {
      text(' ');
      s.pic = 6;
      text(' ');
      if (s.liveroom === 1) {
        text('You’re standing together with ');
        show(s.girlname, '$girlname');
        text(' in your derelict living room, right next to your couch. ');
        if (s.descroll3 === 1) {
          text(
            'Both of you can hear a faint clicking noise from a family of cockroaches, feasting on leftovers in the shadows.',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            "As you sit down on the pillows, a loud squeak from a loose spring in the middle seat reveals the furniture's obvious bad state.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'An old blanket covers the seat, desperately trying to hide all cigarette burns and unremovable stains it has procured over the years.',
          );
        }
        html(
          '<br><br>' +
            " Despite an atmosphere of dilapidation, you smile confidently at the girl, hoping she'll appreciate ",
        );
        if (s.oralnow) {
          text('giving you a blowjob here anyway');
        }
        if (s.analnow) {
          text("having anal sex in your couch even if it's something a middle-class person would throw away");
        }
        if (s.pussynow) {
          text("having some sex in your sofa even if it's worn and smelly");
        }
        text('. ');
        if (s.willpower >= 5 && s.masterlove >= 20 && s.scarefactor <= 1) {
          html('<br><br>');
          s.descroll = random(1, 5);
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              if (s.girlid === 1) {
                text(
                  'Eh… This is… rustic. You know, Master Robert had sofas made of Delmer pelts. They were so comfy. ',
                );
              } else {
                text('Eeew… Look at that bug. So gross…');
              }
            }
            text(' ');
            if (s.descroll === 2) {
              if (s.girlid === 2) {
                text("(Laughter) This is like having sex out on the jungle floor. Something I'm actually used to.");
              } else {
                text('Are you sure about this?');
              }
            }
            text(' ');
            if (s.descroll === 3) {
              if (s.girlid === 6) {
                text('Look at those bugs. Larger than the ones you could find in the Academy basement. So gross!');
              } else {
                text("You should really consider a home makeover… This looks like a squatter's house.");
              }
            }
            text(' ');
            if (s.descroll === 4) {
              text('You have a very… austere household. For being a slavemaster I mean. ');
              if (s.girlid === 2 && s.willpower >= 30) {
                text("Not that I'm your slave in any way.");
              } else {
                text('Upgrading this place would make things a lot better.');
              }
            }
            text(' ');
            if (s.descroll === 5) {
              text("There's something rotten in here. Can't you smell it?");
            }
            text(' ');
          });
          text(' ');
        }
        html('<br><br>');
        el('strong', {}, () => {
          text('The squalor has negatively affected ');
          show(s.girlnames, '$girlnames');
          text(' arousal!');
        });
        text(' ');
        s.arousal -= 1;
        text(' ');
      }
      text(' ');
      if (s.liveroom === 2) {
        text("You're inside your living room together with ");
        show(s.girlname, '$girlname');
        html(', hoping that the upgraded furniture will please her enough. <br><br>');
        s.descroll3 = random(1, 4);
        if (s.descroll3 === 1) {
          text(
            " After making yourself comfortable on your couch, you move your eyes over the newly painted walls and marvel at the two oriental wall hangings you bought on Redhaven market. Your focus then lands on the girl’s body, that's standing ",
          );
          if (s.arousal <= 2) {
            text('nervously');
          }
          text(' in front of you. ');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('After placing yourself on the comfortable couch, you turn toward the girl with a confident smile.');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'You move your eyes between an erotic painting on the wall and the girl’s body, before permanently fixing your gaze on her. ',
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            ' After drawing all the curtains to give the forthcoming session some privacy, you walk over to the girl and fix your eyes on her ',
          );
          if (s.age >= 20) {
            text('delicious');
          } else {
            text('young');
          }
          text(' body.');
        }
        text(' ');
      }
      text(' ');
      if (s.liveroom >= 3) {
        text(
          "You’re standing in your luxurious living room that's adorned with expensive wall hangings, furniture, and state of the art technology. ",
        );
        s.descroll3 = random(1, 4);
        text(' ');
        if (s.descroll3 === 1) {
          text(
            'As usual, the lights dim themselves when you clap your hands – creating a much better atmosphere for erotic pleasures.',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          if (s.ownenter === true) {
            text(
              "Right now, your ENSYS unit displays colorful pictures of Raana's oceanic scenery and deep jungles, adding a tremendous gleam of opulence to the forthcoming act.",
            );
          } else {
            text(
              "Right now, the iridescent glow from your couch looks like a thousand diamonds, creating an atmosphere of wealthy opulence that you know will impress even a maid who's visited the Mastersphere.",
            );
          }
          text(' Your eyes are however fixed on the much more interesting girl in front of you.');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "Your installed AI system has begun creating a perfect atmosphere of dimmed lights and ambient temperature. The girl in front of you bathes in a dreamy shimmer that's profoundly arousing. ",
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(' ');
          if (s.ownenter === true) {
            text(
              'After starting a set of calming projections on your ENSYS unit, you turn toward the girl with a hungry gaze.',
            );
          } else {
            text('After drawing the curtains, not wanting someone to observe the forthcoming ');
            if (s.oralnow) {
              text('blowjob');
            }
            if (s.analnow) {
              text('anal intercourse');
            }
            if (s.pussynow) {
              text('sexual carnage');
            }
            text(', you sit down on your couch and look up at the ');
            if (s.arousal <= 0) {
              text('nervous');
            }
            text(' girl in front of you.');
          }
          text('  ');
        }
        text(' ');
      }
      text(' ');
      if (s.like === false && s.arousal <= 2) {
        html('<br><br>');
        if (s.descroll3 === 1) {
          text('Unfortunately, ');
          show(s.girlname, '$girlname');
          text(" seems uneasy and misplaced. It's obvious that she's not looking forward to what's coming up.");
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('Unfortunately, ');
          show(s.girlname, '$girlname');
          text(
            " seems a bit uneasy right now. It's evident that she's not looking forward to what's about to happen. But things might change if you play your cards right.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text("You'll be working uphill if your goal is to make ");
          show(s.girlname, '$girlname');
          text(" interested because right now, she's both uneasy and uncomfortable, obviously not looking forward to ");
          if (s.oralnow === true) {
            text('taking your dick in her mouth');
          }
          if (s.analnow === true) {
            text('having her ass fucked by you');
          }
          if (s.pussynow === true) {
            text('having sex with you');
          }
          text('.');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.sexscene === 3) {
      text(' ');
      s.pic = 8;
      text(' ');
      if (s.kitchen === 1) {
        text(
          'The two of you are standing in your rundown kitchen, illuminated by a lonely loose-hanging strip-light. ',
        );
        if (s.descroll3 === 1) {
          text(
            "You turn toward the girl and gaze at her body after hastily removing some utensils from the rusty sink. It's always something laying around in here that makes the lacking scenery even more depressing.",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          html(
            'You turn toward the girl after crushing a roach with your foot, and let your eyes wander over her beautiful frame. <br>' +
              "<br>There's such contrast – a ",
          );
          if (s.body <= 1) {
            text('young, teenage');
          }
          if (s.body === 2) {
            text('slender');
          }
          if (s.body >= 3) {
            text('chiseled female');
          }
          text(' body, perfectly created by God, with a background of squalor and decrepitude. ');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "The room turns completely black when the decade-old light above you flickers for a couple of seconds. But you're able to fix your gaze on the ",
          );
          if (s.age <= 19) {
            text('young');
          }
          text(' girl after the X-LED capacitors have charged up again.');
        }
        html('<br><br>');
        el('strong', {}, () => {
          text('The misery has negatively affected ');
          show(s.girlnames, '$girlnames');
          text(' arousal!');
        });
        text(' ');
        s.arousal -= 1;
        text(' ');
      }
      text(' ');
      if (s.kitchen === 2) {
        text('You’re standing in your kitchen together with ');
        show(s.girlname, '$girlname');
        text('. ');
        if (s.descroll3 === 1) {
          text(
            'After removing some old plates from the dining table, you pull the girl toward you and look her straight in the eyes.',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('After closing some open dressers, you pull the girl toward you and look at her with a hungry gaze.');
        }
        text(' ');
        if (s.descroll3 === 3) {
          if (s.arousal <= 2) {
            text("She's looking nervously at you, unknowing of what's about to happen.");
          } else {
            text("She's looking at you with a hungry gaze, obviously aroused and ready to take you on.");
          }
        }
        text(' ');
      }
      text(' ');
      if (s.kitchen >= 3) {
        text('You and ');
        show(s.girlname, '$girlname');
        text(' are standing together in your luxurious kitchen, adorned with subtle art and advanced technology.  ');
        if (s.descroll3 === 1) {
          html(
            "A pleasurable humming noise emanates from the cleaning system, that's busy with yesterday’s dishes. The girl in front of you is a much more pleasurable sight, however, and your gaze wanders all over her body with an appreciative hunger. <br>" +
              '<br><strong>You: </strong> ',
          );
          el('em', {}, () => {
            text(' ');
            if (s.normsuggest === true) {
              text(' ');
              if (s.descroll2 === 1) {
                text("Look, everything's nice and tidy. We got time to enjoy this, ");
                show(s.girlname, '$girlname');
                text('.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "You're so beautiful. I could have upgraded this kitchen a thousand times and you'd still be its centerpiece.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("You're the prettiest girl I've ever rested my eyes on. There's no comparison.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("Oh, I'm such a lucky guy, having you here. ");
                if (s.girlid === 1) {
                  text(
                    "I know you're used to grandeur, coming from a Timberlord's mansion and all. That's why I did this. To make you more at ease.",
                  );
                }
                if (s.girlid === 2) {
                  text("I know you're a woman that's hard to impress, but I hope you're feeling at home here.");
                }
                text(" Let's begin.");
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                text("Perfect. Let's get this started.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('I like what I see. A dutiful maid.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("Now show me what a maid's supposed to do.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "Ah, this is where you belong. My kitchen. It got holes and deliciousness to saturate a man's every desire.",
                );
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            'The atmosphere is very relaxing, and you gaze confidently toward the girl, feeling backed up by the wealthy opulence around you.',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'You take a glass of ice-cold water from the automatic filler and swallow it with two gulps. Feeling refreshed, you then turn your eyes toward the ',
          );
          if (s.body === 1) {
            text('young');
          }
          text(' girl. ');
        }
        text(' ');
      }
      text(' ');
      if (s.like === false && s.arousal <= 2) {
        html('<br><br>');
        if (s.descroll3 === 1) {
          text(
            "Unfortunately, it's obvious that the girl's not looking forward to what's coming up. She moves around restlessly an seems uneasy.",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          show(s.girlname, '$girlname');
          text(
            " seems uneasy. It's clear that she's not looking forward to what's about to happen and that you'll have to make a real effort to turn her willingness around.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text("You'll be working uphill if your goal is to make ");
          show(s.girlname, '$girlname');
          text(" interested because right now, she's both uneasy and uncomfortable, obviously not looking forward to ");
          if (s.oralnow === true) {
            text('taking your dick in her mouth');
          }
          if (s.analnow === true) {
            text('having her ass fucked by you');
          }
          if (s.pussynow === true) {
            text('having sex with you');
          }
          text('.');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.sexscene === 5) {
      text(' ');
      s.pic = 8;
      text(
        " You're standing inside your old office. Massive shelves with pre-severance books, century-old wall hangings and other artifacts from your family's past cover the walls around you.  ",
      );
      t.ran = random(1, 6);
      text(' ');
      if (s.girlid === 7 && s.masterlove >= 50 && s.scarefactor <= 1 && s.happiness >= 10 && t.ran <= 4) {
        html('<br><br><strong>Nicole:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              "Wow. Is that… \"Henry Swanson's Encyclopedic edition? Do you know what that's worth to the right buyer?",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('You come from a distinguished line of collectors, Sir (smile).');
          }
          text(' ');
          if (t.ran === 3) {
            text('This room is so special. You can virtually touch history in here.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Wow. This feels like making love in a museum. I like it (smile).');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 4) {
      text(' ');
      s.pic = 8;
      text(' ');
      if (s.mch.room1.type === 42) {
        t.libc = true;
      }
      text(' ');
      if (s.mch.room2.type === 42) {
        t.libc = true;
      }
      text(' ');
      if (s.mch.room3.type === 42) {
        t.libc = true;
      }
      text(' ');
      if (s.mch.room4.type === 42) {
        t.libc = true;
      }
      text(' ');
      if (s.mch.room5.type === 42) {
        t.libc = true;
      }
      text(' ');
      if (s.mch.room6.type === 42) {
        t.libc = true;
      }
      text(' ');
      if (s.mch.room7.type === 42) {
        t.libc = true;
      }
      text(' ');
      if (s.mch.room8.type === 42) {
        t.libc = true;
      }
      text(' ');
      if (s.mch.room9.type === 42) {
        t.libc = true;
      }
      text(' ');
      if (s.mch.room10.type === 42) {
        t.libc = true;
      }
      text(' ');
      if (s.mch.room11.type === 42) {
        t.libc = true;
      }
      text(' ');
      if (s.mch.room12.type === 42) {
        t.libc = true;
      }
      text(' ');
      if (s.mch.room13.type === 42) {
        t.libc = true;
      }
      text(' ');
      if (t.libc === true) {
        text(' You take ');
        show(t.girlname, '_girlname');
        html(
          " into your newly built library, where it's hard not to get engulfed by the scent of expensive, leather-bound books. <br>" +
            '<br>',
        );
        if (t.npc.traitnerd >= 70) {
          show(t.girlnames, '_girlnames');
          html(' <strong>Happiness (+1)</strong> has increased!');
          s.happiness += 1;
        }
        text(' ');
      } else {
        text(' You decide to take ');
        show(t.girlname, '_girlname');
        text(
          ' into an old room that your brother used as a library back in the days before he decided to sell everything off. The shelves are half-empty, with only cheap paperbacks and shallow encyclopedias left. ',
        );
      }
      text(' ');
    }
    html('<br><br>');
  }
  text(' ');
  if (s.action6 === true && s.undressed !== true) {
    text(' ');
    t.ran = random(1, 10);
    text(' ');
    t.ran2 = random(1, 7);
    text(' ');
    if (t.fearcock === true) {
      text(' ');
      if (t.npc.arousal >= 1) {
        text(' ');
        if (t.ran === 1) {
          text('The sheer girth of your manhood catches ');
          show(s.girlname, '$girlname');
          text(
            ' off guard. Her eyes widen, and she instinctively draws back, looking visibly nervous when eying the monster hanging between your legs.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          show(s.girlname, '$girlname');
          text(
            ' suddenly stops and stares at your massive cock for several seconds, apparently struggling to find the right words. Her expression shifts from fear and primal excitement.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('A startled gasp escapes ');
          show(s.girlname, '$girlname');
          text(
            ' as she takes in the proportions of your massive manhood. She looks up at you with a mixture of disbelief and concern.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          show(s.girlname, '$girlname');
          text(
            "'s aroused confidence seems to almost vanish as you slip your gigantic manhood out from your pants. She swallows nervously, clearly intimidated by what she sees.",
          );
        }
        text(' ');
        if (t.ran === 5) {
          text('The sight of your manhood as you slip the monster out of your pants leaves ');
          show(s.girlname, '$girlname');
          text(
            ' momentarily speechless. She glances between you and the log hanging between your legs, her expression betraying a growing sense of unease.',
          );
        }
        text(' ');
        if (t.ran === 6) {
          show(s.girlname, '$girlname');
          text(
            ' takes one look at your massive manhood and instinctively retreats a few inches. Whatever confidence she had a moment ago appears to have deserted her.',
          );
        }
        text(' ');
        if (t.ran === 7) {
          text('A nervous little laugh escapes ');
          show(s.girlname, '$girlname');
          text(' as she realizes just how well-equipped you are');
          if (t.npc.cumass >= 1 || t.npc.cumpuss >= 1) {
            text(", despite the fact that you've taken her before");
          }
          text('. The laughter quickly fades, replaced by an uncertain expression.');
        }
        text(' ');
        if (t.ran === 8) {
          show(s.girlname, '$girlname');
          text(
            ' freezes for a moment, staring in obvious disbelief at the monster hanging between your legs. She eventually looks away, her cheeks flushed and her nervousness becoming increasingly apparent.',
          );
        }
        text(' ');
        if (t.ran === 9) {
          text('The unexpected proportions of your cock seem to overwhelm ');
          show(s.girlname, '$girlname');
          if (t.npc.cumass >= 1 || t.npc.cumpuss >= 1) {
            text(" - despite the fact that you've fucked her before");
          }
          text(". She draws a sharp breath and looks up at you, clearly wondering what she's gotten herself into.");
        }
        text(' ');
        if (t.ran === 10) {
          show(s.girlname, '$girlname');
          text(
            "'s eyes widen considerably as she studies your imposing manhood as it slips out of your pants. Her initial curiosity gives way to nervous hesitation, and she shifts uneasily in place.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (t.ran === 1) {
          text('Already lacking any desire for intimacy, ');
          show(s.girlname, '$girlname');
          text(
            ' looks visibly uncomfortable at the sight of your massive manhood as you take it out of your bulging pants.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          show(s.girlname, '$girlname');
          text(
            ", who's already a bit uneasy, stops and places herself on the bed, shivering. She glances at your impressive proportions with obvious reluctance, showing no signs of excitement or curiosity – just fear and uncertainty.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('A nervous sigh escapes ');
          show(s.girlname, '$girlname');
          text(
            ' as she takes in the size of your manhood. She was hardly in the mood to begin with, and the sight does nothing to improve her enthusiasm.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          show(s.girlname, '$girlname');
          text(
            ' stares at your massive cock as it escapes your pants, her expression revealing a mixture of discomfort and fear. Your considerable girth seems to intimidate rather than impress her.',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text('The sight of your manhood earns little more than a worried frown from ');
          show(s.girlname, '$girlname');
          text('. She shifts uneasily, clearly wishing she were somewhere else right now.');
        }
        text(' ');
        if (t.ran === 6) {
          show(s.girlname, '$girlname');
          text(
            ' suddenly freezes and studies your proportions with a troubled expression. Without the slightest hint of arousal, she seems more concerned about what might happen next than anything else.',
          );
        }
        text(' ');
        if (t.ran === 7) {
          text('A brief look of surprise crosses ');
          show(s.girlname, '$girlname');
          text(
            "'s face as you unsheathe your cock, before giving way to obvious reluctance. She presses her lips together, looking distinctly worried about the situation.",
          );
        }
        text(' ');
        if (t.ran === 8) {
          show(s.girlname, '$girlname');
          text(' instinctively draws back, her shoulders stiffening as she notices your size');
          if (t.npc.cumass >= 1 || t.npc.cumpuss >= 1) {
            text(" - despite the fact that she's felt you inside her before");
          }
          text(". There's no excitement in her expression, only growing unease and uncertainty.");
        }
        text(' ');
        if (t.ran === 9) {
          text('Your considerable proportions do little to change ');
          show(s.girlname, '$girlname');
          text(
            "'s lack of interest. She avoids your gaze and folds her arms, looking increasingly uncomfortable and scared.",
          );
        }
        text(' ');
        if (t.ran === 10) {
          show(s.girlname, '$girlname');
          text(
            " lets out a quiet, frustrated sigh. She wasn't feeling particularly aroused in the first place, and your intimidating size only makes the prospect seem less appealing.",
          );
        }
        text(' ');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.willpower >= 10) {
          text(' ');
          if (t.ran2 === 1) {
            text("(Looks at you nervously) That's... quite something, ");
            show(s.callname, '$callname');
            text('. ');
            if (t.npc.cumass >= 1 || t.npc.cumpuss >= 1) {
              text("I must've forgotten how big you were since our last session together.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("(Nervous smile) Well, you're certainly not lacking in that department… ");
            if (t.npc.cumass >= 1 || t.npc.cumpuss >= 1) {
              text('I will never get used to your size…');
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('(Swallows nervously)…');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('(Frowns slightly and takes a deep breath)…');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('(Shifts uncomfortably) Oh, come on...');
          }
          text(' ');
          if (t.ran2 === 6) {
            text('(Glances away) Right... (Clears her throat)…');
          }
          text(' ');
          if (t.ran2 === 7) {
            text('(Lets out a nervous sigh) Goodness…');
          }
          text(' ');
        } else {
          text('  ');
          if (t.ran2 === 1) {
            text('(Forces a nervous smile) Oh... ');
            show(s.callname, '$callname');
            text(". You're... You're so impressive. Really impressive... ");
            if (t.npc.cumass >= 1 || t.npc.cumpuss >= 1) {
              text('I still feel you from… from our last session…');
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('(Smiles awkwardly) W… wow, ');
            show(s.callname, '$callname');
            text('. You must be very proud... And I… Am very proud to be the receiver. ');
            if (t.npc.cumass >= 1 || t.npc.cumpuss >= 1) {
              text('I am always shocked when I see you… in your full glory.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 3) {
            text("(Attempts an enthusiastic smile) Oh, my... You're so... I'm very lucky, aren't I? ");
            if (t.npc.cumass >= 1 || t.npc.cumpuss >= 1) {
              text('I still feel you inside me since last time…');
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('(Forced smile) Oh, goodness!');
            if (t.npc.cumass >= 1 || t.npc.cumpuss >= 1) {
              text("I'm always so… shocked by your size, my Lord.");
            }
            text(" You're certainly a... a very impressive man, ");
            show(s.callname, '$callname');
            text('... I… I like it.');
          }
          text(' ');
          if (t.ran2 === 5) {
            text("(Smiles nervously, avoiding your gaze) That's... wonderful, ");
            show(s.callname, '$callname');
            text(". Really wonderful. I... I don't know what to say...");
          }
          text(' ');
          if (t.ran2 === 6) {
            text('(Struggles to maintain a cheerful expression)…');
          }
          text(' ');
          if (t.ran2 === 7) {
            text(
              "(Forced, shivering smile) I'm sure any woman would be delighted to... to take that… that thing… inside her. ",
            );
            if (t.npc.cumass >= 2 || t.npc.cumpuss >= 1) {
              text('I have come to… appreciate it myself.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (s.afraid <= 3 && s.willpower <= 29) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Fear (+1)</strong> has increased! ');
        s.afraid += 1;
        text(' ');
      }
      html('<br><br>');
      s.descroll2 = 0;
      t.ran3 = random(1, 10);
      if (t.ran3 === 1) {
        show(s.girlname, '$girlname');
        html(
          " begins removing her clothes, although there's a noticeable hesitation in her movements.<br><br>" +
            "Almost a minute passes before she's standing naked in front of you.",
        );
      }
      text(' ');
      if (t.ran3 === 2) {
        text('After a brief pause, ');
        show(s.girlname, '$girlname');
        html(
          " starts undressing. Her movements are slow and deliberate, as though she's giving herself time to prepare.<br>" +
            '<br>' +
            'Eventually, she removes the last of her clothing and stands before you, shifting her weight nervously.',
        );
      }
      text(' ');
      if (t.ran3 === 3) {
        show(s.girlname, '$girlname');
        html(
          ' begins slipping out of her clothes, stopping once or twice to glance at your manhood again.<br><br>' +
            "She seems a little hesitant but continues until she's completely naked and ready in front of you.",
        );
      }
      text(' ');
      if (t.ran3 === 4) {
        text('With a quiet sigh, ');
        show(s.girlname, '$girlname');
        text(
          " starts removing her garments one by one. She doesn't appear particularly eager to hurry things along but once she's finished, she straightens her posture and gives you a somewhat uncertain look.",
        );
      }
      text(' ');
      if (t.ran3 === 5) {
        show(s.girlname, '$girlname');
        html(
          ' hesitates for several seconds before reaching for her clothes. She begins undressing at a measured pace, occasionally pausing to adjust her garments.<br>' +
            "<br>By the time she's standing naked before you, nearly a minute has passed.",
        );
      }
      text(' ');
      if (t.ran3 === 6) {
        text("There's a moment of hesitation before ");
        show(s.girlname, '$girlname');
        html(
          ' starts undressing. She casts another glance at your considerable girth, then returns her attention to the task.<br>' +
            '<br>She eventually finishes and stands quietly in front of you, waiting for your next move.',
        );
      }
      text(' ');
      if (t.ran3 === 7) {
        show(s.girlname, '$girlname');
        html(
          ' slowly removes her clothes, taking considerably longer than necessary. Her occasional glances toward your manhood suggest that its size is still weighing on her mind.<br>' +
            '<br>Finally, she sets her remaining garments aside and stands naked before you.',
        );
      }
      text(' ');
      if (t.ran3 === 8) {
        text('After shifting uneasily on her feet, ');
        show(s.girlname, '$girlname');
        html(
          ' begins to undress. She pauses halfway through, takes a quiet breath, and continues.<br><br>' +
            'Once the last garment has been removed, she folds her hands in front of herself and looks toward you.',
        );
      }
      text(' ');
      if (t.ran3 === 9) {
        show(s.girlname, '$girlname');
        html(
          ' spends a few moments gathering herself before she starts removing her clothes. Her movements are careful, with a certain reluctance that slows the whole process.<br>' +
            "<br>Eventually, she's completely undressed, standing before you with a slightly tense posture.",
        );
      }
      text(' ');
      if (t.ran3 === 10) {
        show(s.girlname, '$girlname');
        html(
          ' glances briefly at your proportions before beginning to undress. She takes her time, stopping occasionally as though reconsidering how to proceed.<br>' +
            '<br>' +
            'After a lengthy minute, she finally finishes and stands naked in front of you, awaiting further instructions.',
        );
      }
      html('<br><br>');
    }
    text(' ');
    s.undressed = true;
    text(' ');
    s.pic = 9;
    text(' ');
    if (s.naked === false) {
      text(' ');
      if (s.arousal <= -1) {
        text(' ');
        if (s.descroll2 === 1) {
          show(s.girlname, '$girlname');
          html(
            ' starts removing her clothes after some hesitation.<br><br>' +
              ' It’s a tedious show to watch, however, and almost a minute pass before she’s standing naked and ready in front of you. ',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          html(
            "The girl starts to undress. Her hesitation shows that she's not comfortable and would probably be happy if you decided to do something else that didn’t involve sex. <br>" +
              '<br>You marvel at the sight when ',
          );
          show(s.girlnames, '$girlnames');
          text(' body finally stands naked in front of you - ');
          if (s.age <= 18) {
            text('a sweet, teenage girl, ready to be taken by her master.');
          }
          text(' ');
          if (s.age >= 19 && s.age <= 21) {
            text('a delicate youngster, ready to involve herself sexually with her master.');
          }
          text(' ');
          if (s.age >= 22) {
            text('a young woman, ready to satisfy her master.');
          }
        }
        text(' ');
        if (s.descroll2 === 3) {
          show(s.girlname, '$girlname');
          html(
            ' starts to undress.<br><br>' +
              ' Her hesitation and slowness are almost unbearable. It’s painful to see such a ',
          );
          if (s.age <= 19) {
            text('young');
          } else {
            text('beautiful');
          }
          text(' body taking so long to get ready.');
        }
        text(' ');
        if (s.descroll2 === 4) {
          show(s.girlname, '$girlname');
          html(' is reluctant at first, but your resilience has won and the girl starts to undress.<br><br> Her ');
          if (s.body <= 2) {
            text('petite');
          }
          if (s.body === 3) {
            text('naked');
          }
          if (s.body === 4) {
            text('curvaceous');
          }
          if (s.body === 5) {
            text('voluptuous');
          }
          text(' body is a fantastic sight, and you gaze at its ');
          if (s.body <= 3) {
            text('delicate');
          } else {
            text('rounded');
          }
          text(' forms as she exposes herself.');
        }
        text(' ');
      }
      text('  ');
      if (s.arousal >= 0 && s.arousal <= 2) {
        text(' ');
        if (s.descroll2 === 1) {
          show(s.girlname, '$girlname');
          html(
            ' undresses without any objections or hesitation.<br><br>' +
              " After throwing her clothes aside, she walks slowly toward you, wiggling her naked body like a crawling snake moving in on its prey. The sexual atmosphere jumps to new heights when you're able to smell the girl’s ",
          );
          if (s.age <= 19) {
            text('innocent, teenage');
          } else {
            text('feminine');
          }
          text(" exudation after she's placed herself just a few inches away from you. ");
        }
        text('  ');
        if (s.descroll2 === 2) {
          show(s.girlname, '$girlname');
          text(
            ' starts to undress rather hurriedly, standing completely naked in front of you after less than fifteen seconds.',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          if (s.arousal === 0) {
            text('With an expressionless face, ');
            show(s.girlname, '$girlname');
            text(' starts to take her clothes off.');
          } else {
            show(s.girlname, '$girlname');
            text(' quickly pulls her clothes off, obviously feeling eager to get this show on the road.');
          }
          html(
            '<br><br>' +
              'She’s completely naked after only twenty seconds, ready to start whatever carnal session you had in mind.',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          show(s.girlname, '$girlname');
          text(
            " removes her garments, one by one, before standing completely naked in front of you. The girl's body is now ready to satisfy her master's desires, even if a slight shiver reveals that there's more nervousness than arousal running through her right now.",
          );
        }
        text(' ');
        if (t.npc.scarefactor >= 3 || t.npc.masterlove <= 24) {
          html(
            '<br><br>' +
              " There's also a tense atmosphere surrounding the girl – it's obvious her dislike toward you creates conflicting emotions that she's having trouble controlling. ",
          );
        }
        text(' ');
        if (s.girlid === 16 && s.daysa <= 10) {
          html('<br><br><strong>Dakota:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text("Okay. I'm still a little nervous here. We're no longer doing this on my turf (smile).");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Wow… This feels so far away from that alley where I used to blow your cock. Haha.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I still have a lot to teach, don’t I, ');
              show(s.callname, '$callname');
              text('? (suggestive smile)');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('(Smile) I wonder how Aimee would react if she saw us now, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.arousal >= 3) {
        text(' ');
        if (s.descroll2 === 1) {
          text('Clearly aroused, ');
          show(s.girlname, '$girlname');
          text(
            ' removes her clothes hurriedly and stands completely naked in front of you after less than fifteen seconds.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            "Excited and aroused, the girl starts to undress, touching herself suggestively after getting naked, ready to throw herself into whatever's coming up next.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(' Clearly excited, ');
          show(s.girlname, '$girlname');
          text(
            " starts to undress, throwing all her clothes aside in less than ten seconds. She's trembling from arousal while walking up toward you and dives directly into your embrace by wrapping her naked thighs around your legs.",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(' ');
          show(s.girlname, '$girlname');
          html(
            ' starts to undress with hurried excitement, not wanting to miss out a second of the sexual orgy that she hopes will start right away.  <br>' +
              '<br>' +
              " The warm feeling of her naked body, pressing itself against you, brings on an excitement that's hard to control. It's even further fueled into insurmountable lust as she looks up at you submissively and whispers: <br>" +
              '<br>',
          );
          if (s.like === true && t.fearcock !== true) {
            text(' ');
            if (s.analnow) {
              text(' ');
              if (s.descroll3 === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('I’m so looking forward to this. ');
                  if (s.likesadist >= 60) {
                    text('Please… take me hard…');
                  }
                });
              }
              text(' ');
              if (s.descroll3 === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('This is gonna be so wonderful. ');
                  if (s.likesadist >= 50) {
                    text('To have your cock stretching my ');
                    if (s.body <= 2) {
                      text('little');
                    }
                    text(' ass out!');
                  } else {
                    text('Don’t fuck my ass too hard though, promise that, okay (smile). ');
                  }
                });
              }
              text(' ');
              if (s.descroll3 === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('My ');
                  if (s.body <= 3) {
                    text('cute little ass');
                  }
                  text(' is ready for you, ');
                  show(s.callname, '$callname');
                  text('.');
                });
              }
              html('<br><br>');
            }
            text(' ');
            if (s.oralnow) {
              text(' ');
              if (s.girlid !== 13) {
                text(' ');
                if (s.descroll3 === 1) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    if (s.likesadist >= 60) {
                      text("I want your big fat, cock in my mouth! I'm soo… hungry…");
                    } else {
                      text("Alright, shall we begin? (smile) I'll open up (laughter).");
                    }
                  });
                }
                text(' ');
                if (s.descroll3 === 2) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text('You know I’m gonna ');
                    if (s.likesadist <= 49 || s.oralxp <= 19) {
                      text('try');
                    }
                    text(" swallow your cum when I’m finished! I'm looking forward to it.");
                  });
                }
                text(' ');
                if (s.descroll3 === 3) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text('Are you ready to put your cock in my mouth, ');
                    show(s.callname, '$callname');
                    text('?');
                  });
                }
                text(' ');
              } else {
                text(' ');
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text(' ');
                  if (s.descroll3 === 1) {
                    text("I… I think I'm actually gonna enjoy this (careful smile).");
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text("Oh… Look… I can see it growing. (Smile) You're really well-equipped, Sir.");
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text(
                      "Ehm, Sir… (Suggestive smile) I don’t think it's healthy having such a hard… hardon. (Laughter)",
                    );
                  }
                  text(' ');
                });
                text(' ');
              }
              html('<br><br>');
            }
            text(' ');
            if (s.pussynow) {
              text(' ');
              if (s.descroll3 === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('Please, fuck me hard! Show my ');
                  if (s.body <= 3) {
                    text('tight');
                  }
                  text(' pussy who’s the master in this house.');
                });
              }
              text(' ');
              if (s.descroll3 === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Promise you’ll try to make me cum? I’d really like to have an orgasm.</em>');
              }
              text(' ');
              if (s.descroll3 === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('My ');
                  if (s.body <= 2) {
                    text('cute little');
                  }
                  text(' pussy is ready for you, ');
                  show(s.callname, '$callname');
                  text('. Come take it!');
                });
              }
              html('<br><br>');
            }
            text(' ');
            if (s.willpower >= 5) {
              if (s.scarefactor >= 3 || s.masterlove <= 9) {
                html("<em> Right now, I don’t care that you've been an asshole… I'm too fucking horny.</em>");
              }
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Be careful now, okay?</em>');
            }
            text(' ');
            if (s.descroll3 === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(" <em>Let's do this… I trust you'll be kind to me.</em>");
            }
            text(' ');
            if (s.descroll3 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(" <em>Promise to be careful, okay? I'm… I'm ready.</em>");
            }
            html('<br><br>');
          }
          text('  ');
        }
        text('  ');
      }
      text(' ');
      if (t.npc.belted >= 2) {
        html('<br><br>');
        if (s.descroll === 1) {
          show(t.girlname, '_girlname');
          text(
            " adjusts the strap around her waist, knowing that she'll soon get stuffed in all three holes simultaneously.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          show(t.girlname, '_girlname');
          text(
            ' moves her hips from side to side, feeling the churning dildos that are currently stuffing her other two holes.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(t.girlname, '_girlname');
          text(
            " is not completely naked, however, as she's still wearing a dildo belt, with two rubber rods penetrating her cavities.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text('The sight of ');
          show(t.girlnames, '_girlnames');
          text(
            ' tightly fitted dildo belt turns you on even more, especially knowing that the girl will soon get her mouth stuffed as well as her other holes.',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          show(t.girlname, '_girlname');
          text(" looks a bit stiff, probably due to the tightly fitted dildo belt she's currently wearing. ");
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  include('ClothCheck');
  text(' ');
  if (s.pussynow === true && s.penetratepussy === false) {
    text(' ');
    if (s.sexscene === 1) {
      s.scene = 'the bed';
    }
    text(' ');
    if (s.sexscene === 2) {
      s.scene = 'the couch';
    }
    text(' ');
    if (s.sexscene === 3) {
      s.scene = 'the floor';
    }
    text(' ');
    if (s.action11 === true) {
      s.descroll3 += 3;
    }
    text(' ');
    if (s.pussyscene1) {
      text(' ');
      s.pic = 16;
      text(' ');
      if (s.descroll3 === 1) {
        text('You push ');
        show(s.girlname, '$girlname');
        text(" down on her back and let the girl's legs welcome you as they fall apart, exposing her ");
        if (s.shave <= 2) {
          text('well-shaved');
        }
        text(' pussy.');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('You press ');
        show(s.girlname, '$girlname');
        text(
          " down with a determined thrust, pull the girl's knees apart, and move your swelling cock in over her pussy.",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('Confidently, but with careful tenderness, you push ');
        show(s.girlname, '$girlname');
        text(
          " downward and begin working yourself deeper in between her legs, where you're able to gaze at your long-sought prize – a wet, ",
        );
        if (s.age <= 19) {
          text('teenage');
        } else {
          text('tight');
        }
        text(' pussy that shines with a welcoming hue. ');
      }
      text(' ');
      if (s.descroll3 >= 4) {
        text('You throw ');
        show(s.girlname, '$girlname');
        text(
          " down and pin her with your muscular body. You continue your spree of dominance by recklessly yanking the girl's legs apart, exposing her naked pussy and causing her to scream out loud in shock.",
        );
        if (s.likesadist >= 30) {
          text(' However, telling from ');
          show(s.girlnames, '$girlnames');
          text(' aroused gaze, she really likes it when you take her hard!');
          s.arousal += 2;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.pussyscene2) {
      text(' ');
      s.pic = 74;
      text(' ');
      if (s.descroll3 === 1) {
        text(' After caressing ');
        show(s.girlnames, '$girlnames');
        text(
          ' shoulders, you turn the girl around and press her neck down while lifting her hips in position. The girl’s naked body is now positioned on all fours, serving your eyes with two exposed body-openings that are ready to take your cock. ',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(' After serving ');
        show(s.girlnames, '$girlnames');
        text(
          " mouth with a flurry of kisses, you turn the girl around and place her in position, lifting her hips up so that she's exposing her anus and pussy while on all fours. ",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(' You feel all over ');
        show(s.girlnames, '$girlnames');
        html(
          " naked tushy while attacking her face and neck with smothering kisses. You're eating her like she's a ripe, delicious apple.<br>" +
            '<br> After satisfying your tongue with the taste of ',
        );
        if (s.age <= 19) {
          text('teenage youth');
        } else {
          text('feminine youth');
        }
        text(', you turn ');
        show(s.girlname, '$girlname');
        text(
          ' around and give the girl a light push, causing her to expose her genitals as she falls down on all fours. ',
        );
      }
      text(' ');
      if (s.descroll3 >= 4) {
        text(' You mercilessly bite ');
        show(s.girlnames, '$girlnames');
        text(
          ' throat as your desire to taste her feminine youth goes a little too far. A minute of recklessness passes before you push the girl down and pull her tushy up against your groin. ',
        );
        show(s.girlnames, '$girlnames');
        text(' ass and genitals are now totally exposed, ready to take your cock.');
      }
      text(' ');
    }
    text(' ');
    if (s.pussyscene3) {
      text(' ');
      s.pic = 19;
      text(' ');
      if (s.descroll3 === 1) {
        text(' You put your hands over your head and relax as ');
        show(s.girlname, '$girlname');
        text(
          " moves into position. The softness of her legs as they straddle you summons an ecstasy that's close to unbearable, especially after her perky nipples join the fray and tickle your face as she searches for a comfortable angle to insert your penis. ",
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(' You close your eyes and lay back as ');
        show(s.girlname, '$girlname');
        text(' begins to straddle you with her ');
        if (s.body <= 2) {
          text('nimble');
        }
        html(
          ' legs. <br><br>' +
            "A flash of immense arousal fills your body when the girl tries to better disperse the lubricants by using your shaft to smear the wetness between her pussy lips. You're throbbing! Right now, nothing is more important than being inside her womb.",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(' You carefully lift ');
        show(s.girlname, '$girlname');
        text(
          " on top of you and let her nimble legs fall on either side of your hips. She allows her pussy-lips to envelop your hardon like the bread around a hotdog and strokes the shaft for a minute to disperse the lubricants better. You're also able to taste her nipples for a few seconds while she's bending down, trying to insert your cock into her pussy. ",
        );
      }
      text(' ');
      if (s.descroll3 >= 4) {
        text(' After commanding ');
        show(s.girlname, '$girlname');
        text(
          ' to straddle you with her legs, you grab her soft tushy and squeeze it with one of your hands – almost slipping a finger inside her anus. You’re also holding her head pressed downward, enabling you to taste her lips and bite her neck as she inserts your cock. ',
        );
      }
      html('<br><br>');
    }
    text(' ');
    if (s.sexscene === 5) {
      text('  ');
      s.sexscene = 1;
      text(' ');
      s.officenow = true;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.analnow === true && s.penetrateanal === false && s.action12 === false) {
    text(' ');
    s.pic = 74;
    text(' ');
    if (s.action11 === true) {
      s.descroll3 += 3;
    }
    text(' ');
    if (s.sexscene === 1) {
      s.scene = 'the bed';
    }
    text(' ');
    if (s.sexscene === 2) {
      s.scene = 'the couch';
    }
    text(' ');
    if (s.sexscene === 3) {
      s.scene = 'the dressers';
    }
    text(' ');
    if (s.officenow === true) {
      s.scene = 'the floor';
    }
    text(' ');
    if (s.sexscene === 1) {
      text(' ');
      if (s.descroll3 === 1) {
        text(' After hungrily feeling all over ');
        show(s.girlnames, '$girlnames');
        text(' body, you turn the girl around and press her down on ');
        show(s.scene, '$scene');
        html(
          " using a determination that's both commanding and careful. <br><br>" +
            'Her ass and genitals become involuntarily exposed as you pull her hips upward with the same resolution',
        );
        if (s.arousal >= 1) {
          text('. Right now, ');
          show(s.girlname, '$girlname');
          text(
            " is in on it despite your dominant manners, and she's excited and ready to indulge herself in whatever you had in mind",
          );
        } else {
          text(' - that is, unfortunately, just a little too much for ');
          show(s.girlname, '$girlname');
          text(' to take, judging from her growing uneasiness');
        }
        text('. She’s now on all fours,');
        if (s.arousal <= 0) {
          text(' however,');
        }
        text(' ready to take your cock up her ass. ');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(' After squeezing all over ');
        show(s.girlnames, '$girlnames');
        text(
          " tushy in a moment of aroused madness, you turn the girl around and push her down on all fours. Her new position forces her butt into an outstretched position, giving you a clear view over her anus that's looming like a pinkish gateway ready to sail you into a world of hardcore sex. ",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(
          " You turn the girl around and kiss her neck passionately while feeling all over her naked body with your hands. It's an intense moment",
        );
        if (s.arousal <= 0) {
          text(', that ');
          show(s.girlname, '$girlname');
          text(
            " doesn't seem to appreciate very much. Still, it doesn't stop you from gently pushing the girl down on all fours and positioning her in just the right way to take your cock up her ass.",
          );
        } else {
          text(', that further excites ');
          show(s.girlname, '$girlname');
          text(', ending in her standing on all fours, ready to take your cock up her ass. ');
        }
      }
      text(' ');
      if (s.descroll3 >= 4) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' gasps in shock as you launch out, turn her around, push her down on all fours, and lift her hips into position. ',
        );
        if (s.likesadist >= 25) {
          text("It's obvious that she likes it when someone dominates her - your brutal manners have increased ");
          show(s.girlnames, '$girlnames');
          text(" arousal and she's now shivering even more from sexual excitement!");
          s.arousal += 1;
        } else {
          text(
            "Your dominating personality doesn't arouse the girl at all, you've actually turned her off using your unmerciful manners, and she grows considerable more uneasy.",
          );
          s.arousal -= 3;
          if (s.willpower >= 60) {
            s.willpower -= 1;
          }
          s.humiliation += 1;
        }
        s.pain += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 2) {
      text(' ');
      if (s.descroll3 === 1) {
        text(' After turning ');
        show(s.girlnames, '$girlnames');
        text(' body around, you push her gently down on your ');
        if (s.liveroom === 1) {
          text('filthy');
        }
        text(
          " couch and start rubbing her buttocks with your hands. You open them up and expose the girl's lubricated anus – an action so arousing that you're trembling when you move your swelling hardon toward it.",
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(' With the both of you naked on the ');
        if (s.liveroom === 1) {
          text('filthy');
        }
        text(' couch, a hasty make-out session');
        if (s.arousal <= 0) {
          text(", that's not appreciated by the girl,");
        }
        text(' transforms into a physical spectacle of aroused manhandling that ends with ');
        show(s.girlname, '$girlname');
        html(
          ' becoming pressed deep into the pillows, face down and with her ass sticking out. <br><br>' +
            ' Then, aroused with selfish lust, you pull her buttocks apart and expose a lubricated anus that pulls you toward it like a beckoning phantasm.',
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(' The sofa acts as a medieval torture instrument when you position ');
        show(s.girlname, '$girlname');
        html(
          " over the back and pull her hips into position. You take a moment to gaze at the girl's lubricated anus and let your hands move over her ass with an invasiveness that leaves no part of her perineum untouched. <br>" +
            '<br>' +
            "The girl's buttocks are almost begging you to plow your cock in between them and bury yourself in their softness",
        );
        if (s.arousal <= 0) {
          text(' - at least in your fantasies, as ');
          show(s.girlname, '$girlname');
          text(" doesn't seem particularly excited right now");
        }
        text('.');
      }
      text(' ');
      if (s.descroll3 >= 4) {
        text(' ');
        show(s.girlname, '$girlname');
        text(' yelps as you push her down onto the couch with savage brutality');
        if (s.liveroom === 1) {
          text(', causing particles of mold and filth to leave the pillows and hurl around in the room for a moment');
        } else {
          text('causing pillows to fly out and springs to squeak loudly');
        }
        html(
          '. <br><br>' +
            "You continue your degrading act by turning the girl around and straddling her body. Then, with slow, sadistic selfishness, you move your hands down to her buttocks, which you pull apart to expose the lubricated anus you're determined to penetrate ",
        );
        if (s.daycount >= 60 && s.daycount <= 180) {
          text('today');
        } else {
          text('tonight');
        }
        text('!');
        s.pain += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 3) {
      text(' ');
      if (s.descroll3 === 1) {
        text(' After kissing ');
        show(s.girlname, '$girlname');
        text(" passionately all over her face, you grab the girl's shoulders and turn her ");
        if (s.body <= 1) {
          text('frail');
        }
        text(' body around so that she faces the kitchen sink. ');
        if (s.kitchen === 1) {
          text(
            "A putrid smell of old sewers rises from the dishing bowl beneath her – further lowering the sexual excitement you're trying to build up.",
          );
          s.arousal -= 1;
        }
        html(
          '<br><br>' +
            " You let your hardon slide up and down between the girl's buttocks for a couple of seconds before putting it inside her, ",
        );
        if (s.arousal >= 2) {
          text(
            "and it seems that she's looking forward to it, considering the outstretched, almost beckoning state of her ass. ",
          );
        } else {
          text("but there's still some work to do if you want her more aroused, judging from ");
          show(s.girlnames, '$girlnames');
          text(' shivering and nervous body posture');
        }
        text('. ');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(' You turn ');
        show(s.girlname, '$girlname');
        text(
          " around so that she faces the kitchen dresses, and press yourself tightly against her so that she's able to feel your growing hardon against her ass. ",
        );
        if (s.kitchen === 1) {
          text(
            'Your cupboards emit a foul odor of mildew, grown out of control due to continuous water leakages from the roof.',
          );
        }
        html(
          '<br><br>' +
            "After absorbing the youthful smell around the girl's neck, you move your hands down to her outstretched buttocks, which you grab and squeeze thoroughly. They’re wonderfully soft, and their perfect roundness makes it impossible to hold back your lust. you split her tushy apart and gaze at the mesmerizing anus that looms lubricated and ready right in front of you. ",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(' You move your hands lovingly over the girl’s body while giving her a long, passionate tongue-kiss');
        if (s.arousal >= 2) {
          text(" that's answered back with at least some sincere excitement");
        } else {
          text(
            ", that's unfortunately a bit too intimate for the girl right now. She allows you to kiss her, but her mind seems to be elsewhere",
          );
        }
        html('. <br><br> After turning ');
        show(s.girlname, '$girlname');
        text(
          " around, you kick her legs apart and pull her hips backward toward you, revealing a pinkish anus that's ready to have a cock rammed through it.",
        );
      }
      text(' ');
      if (s.descroll3 >= 4) {
        text(' A savage push is all it takes to nail ');
        show(s.girlname, '$girlname');
        text(
          " tightly against the kitchen sink. She's like a mouse caught in a mousetrap. You continue your brutality by grabbing the girl's buttocks after kicking her legs apart, and split them open without any thoughts on her sexual integrity. This is your moment, and she should act as your ",
        );
        if (s.wsex === 1) {
          text('obedient wife');
        } else {
          text('slave');
        }
        html(' .<br><br>');
        show(s.girlnames, '$girlnames');
        text(' anus is now totally exposed and ready to be penetrated.');
        s.pain += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 5) {
      text(' ');
      if (s.descroll3 <= 3) {
        text(' You turn ');
        show(s.girlname, '$girlname');
        text(
          ' around so that she faces the office desk, where her outstretched butt-checks become an easy target for your growing hardon.  ',
        );
      }
      text(' ');
      if (s.descroll3 >= 4) {
        text(' A savage push is all it takes to nail ');
        show(s.girlname, '$girlname');
        text(
          " tightly against the office desk, looking almost like a mouse caught in a mousetrap. You continue your brutality by grabbing the girl's buttocks after kicking her legs apart, and split them open without any thoughts on her sexual integrity. This is your moment, and she should act as your ",
        );
        if (s.wsex === 1) {
          text('obedient wife');
        } else {
          text('slave');
        }
        html(' .<br><br>');
        show(s.girlnames, '$girlnames');
        text(' anus is now totally exposed and ready to be penetrated.');
        s.pain += 1;
      }
      text(' ');
      s.sexscene = 1;
      text(' ');
      s.officenow = true;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.oralnow === true && s.putin === false && s.action12 === false) {
    text(' ');
    if (s.sexscene === 1) {
      text(' ');
      s.pic = 10;
      text('   ');
      if (s.descroll3 === 1) {
        show(s.girlname, '$girlname');
        text(' has placed herself at the foot end of the bed and moves her face slowly toward your ');
        if (s.cock >= 3) {
          text('massive');
        }
        text(' hardon.');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          'After exchanging a couple of kisses with the girl, she moves down to the end of the bed and places herself right above your cock. ',
        );
        if (s.cock >= 3) {
          show(s.girlname, '$girlname');
          text(' utters a sigh of nervousness as her mind grasps the size of your massive penis.');
        }
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('After you’ve stretched yourself out on your ');
        if (s.bedroom === 1) {
          text('old');
        }
        text(' bed, ');
        show(s.girlname, '$girlname');
        html(
          ' starts caressing your belly and genitals with a gentle, arouse-inducing touch. <br><br>' +
            'She continues by moving her mouth further and further down toward your groin, almost a bit too slow, ',
        );
        if (s.like === false) {
          text("maybe because she's reluctant to the whole thing");
        } else {
          text('probably just to tease you');
        }
        text('. However, feeling her breath against your hardon was well worth the wait. ');
      }
      text(' ');
      if (s.descroll3 >= 4) {
        text('After you’ve sat yourself against the top end of your bed, you command ');
        show(s.girlname, '$girlname');
        text(
          ' to move her head between your legs and start doing her job. You use a dominating force to shove the girl into position, and enjoy the sensation of her panting breath against your genitals. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 2) {
      text(' ');
      s.pic = 10;
      text(' ');
      if (s.descroll3 === 1) {
        text("You've made yourself ready in the living room as ");
        show(s.girlname, '$girlname');
        text(
          ' crawls into position between your legs. Her face is now right in front of your cock and she lets out a ',
        );
        if (s.arousal <= 0) {
          text('sigh of discomfort');
        } else {
          text('moan of arousal');
        }
        text(" when she understands what's about to happen.");
      }
      text(' ');
      if (s.descroll3 === 2) {
        show(s.girlname, '$girlname');
        text(' goes down on her knees and moves in between your legs');
        if (s.arousal <= 0) {
          text(' with a slow, hesitant crawl');
        } else {
          text(' with a suggestive crawl');
        }
        html(
          '.<br><br>' +
            ' After letting her breath brush against your genitals, she starts to move her half-open mouth toward the cockhead that so desperately wants to explode and splatter its filth inside her. ',
        );
        if (s.girlid === 10 && s.willpower <= 49 && s.arousal <= 0) {
          html('<br><br><strong>You:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                "There we go. I'm so fucking hard right now. Hey, what's with the sobbing attitude? Close your eyes and imagine you're back at that prison camp, okay?",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                "Alright, Averil. I know you'd rather be somewhere else right now. Unfortunately, this will be a long session. That ",
              );
              if (s.age <= 19) {
                text('little teenage');
              } else {
                text('lovely');
              }
              text(' mouth of yours will be down there for hours. Just take it and swallow it, okay?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "Okay, Averil. Close your eyes and pretend you're back in that prison camp. This is your duty, just as it was back then.",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Are you ready? … What do you say, cutie? Let's break a record ");
              if (s.daycount >= 60 && s.daycount <= 180) {
                text('today');
              } else {
                text('tonight');
              }
              text('!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.girlid === 15 && s.masterlove >= 45 && s.scarefactor <= 1 && s.daysa <= 12) {
          html('<br><br><strong>Eliana:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                "Mmmh… Wow. This reminds me of when we first met at Furry's. You were so hard, baby. Just like you are now.",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                "Oh, you're so big, Sir. Mmmh… I remember the first time you fucked me at Furry's. I was sore for days.",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Oh, I can't wait to shove this big thing down my throat.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Mmh… I'm so happy that you saved me, Sir. I'm all yours now.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(
          'The two of you have a short moment of making out on the sofa, tongues kissing, naked bodies rubbing against each other, before you let ',
        );
        if (s.age >= 20) {
          text('the girl');
        } else {
          text('the teenager');
        }
        html(
          " know that it's time to perform her oral duties. <br><br>" +
            ' After crawling down on her knees right in front of you, ',
        );
        show(s.girlname, '$girlname');
        text(' moves in between your legs and readies herself for the forthcoming session. ');
      }
      text(' ');
      if (s.descroll3 >= 4) {
        text('You shove ');
        show(s.girlname, '$girlname');
        html(
          ' mercilessly down onto the floor in front of you and pull her face toward your genitals while yelling: <br>' +
            '<br>',
        );
        s.descroll4 = random(1, 4);
        if (s.descroll4 === 1) {
          html(
            '<strong>You:</strong> <em>' +
              "Now show me that tongue of yours! You're gonna blow this cock for hours. Open wide!</em>",
          );
        }
        text(' ');
        if (s.descroll4 === 2) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text('Open your mouth, ');
            if (s.wsex === 1) {
              text('wife');
            } else {
              text('slave');
            }
            text("! We're gonna have a long and filthy oral session together you and I!");
          });
        }
        text(' ');
        if (s.descroll4 === 3) {
          html('<strong>You:</strong> <em>I’m ready. What are you waiting for?</em>');
        }
        text(' ');
        if (s.descroll4 === 4) {
          html(
            '<strong>You:</strong> <em>' +
              "This is where you're supposed to be. Obediently crawling between a man's legs. This is what you were born to do! Now, take my cock in your mouth!</em>",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.sexscene === 3) {
      text(' ');
      s.pic = 10;
      text(' ');
      if (s.descroll3 === 1) {
        show(s.girlname, '$girlname');
        text(" crawls toward your hardon underneath the table after you've placed yourself on one of ");
        if (s.kitchen <= 2) {
          text('the kitchen chairs');
        } else {
          text('the luxurious chairs');
        }
        text('. She positions herself right in front of your ');
        if (s.cock >= 3) {
          text('monstrous');
        }
        text(' cock and prepares to put ');
        if (s.cock !== 3) {
          text('it');
        } else {
          text('the thing');
        }
        text(' in her mouth.');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('After giving ');
        show(s.girlname, '$girlname');
        text(' a passionate kiss');
        if (s.like === false || s.masterlove <= 39 || s.scarefactor >= 2) {
          text(", that's not genuinely returned");
        }
        text(
          ', you place yourself on one of the kitchen chairs. As the girl goes down on all fours and crawls suggestively toward you over the ',
        );
        if (s.kitchen === 1) {
          text('dirty');
        }
        html(
          " floor, you're infused with an unbearable arousal that almost turns you into an animal that's ready to grab her and plow your dick down her throat. <br>" +
            '<br>' +
            "The table obstructs your view as she moves underneath it, but you’re again set ablaze with lust as you feel the girl's breath panting right over your penis. She's ready to begin.",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('You’ve seated yourself at the kitchen table and gaze at ');
        show(s.girlnames, '$girlnames');
        html(
          ' naked body as it crawls underneath it. <br><br>' +
            "She moves slowly toward where you're sitting, before finally gliding in with her mouth directly over your cock.",
        );
      }
      text(' ');
      if (s.descroll3 >= 4) {
        text('You place yourself on a chair at the ');
        if (s.kitchen === 1) {
          text('dirty');
        }
        text(' kitchen table and tell ');
        show(s.girlname, '$girlname');
        html(
          ' to crawl underneath it. When she’s positioned herself between your legs, you grab her head and pull it toward your hardon. <br>' +
            '<br>',
        );
        s.descroll4 = random(1, 4);
        if (s.descroll4 === 1) {
          html('<strong>You:</strong> <em>There we go, get that mouth open so you can start sucking my cock.</em>');
        }
        text(' ');
        if (s.descroll4 === 2) {
          html("<strong>You:</strong> <em>Open your mouth! It's time to perform your oral duties.</em>");
        }
        text(' ');
        if (s.descroll4 === 3) {
          html(
            '<strong>You:</strong> <em>' +
              "Take my cock down your throat. Come on, open up! We're gonna be here for hours!</em>",
          );
        }
        text(' ');
        if (s.descroll4 === 4) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text("It's time for you to eat. Suck my cock – I might give you my cum if you do it properly. ");
            if (s.age <= 19) {
              text("Oh Yeah, it's so fucking sexy when a teenager has her mouth full of ");
              if (s.masterage >= 40) {
                text("an old man's juices");
              } else {
                text('manjuice');
              }
              text('!');
            }
          });
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.sexscene === 4) {
      text('  ');
      if (s.descroll3 === 1) {
        text("You're standing on the floor in front of ");
        show(s.girlname, '$girlname');
        text(', who goes down on her knees and puts her head a couple of inches away from your growing hardon.');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('The hallway casts long shadows over ');
        show(s.girlnames, '$girlnames');
        text(' sexy');
        if (s.body <= 2) {
          text(', teenage');
        }
        text(' body as she goes down on her knees and crawls into position in front of your penis.');
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('After you’ve given ');
        show(s.girlname, '$girlname');
        text(' a wet, deep kiss, you push her gently down on her knees and move your ');
        if (s.cock >= 2) {
          text('massive');
        }
        text(' penis right in front of her face. ');
        if (s.cock >= 2) {
          text('She’s immediately overwhelmed by ');
          if (s.likesadist <= 49) {
            text('fear');
          } else {
            text('lust');
          }
          text(' as she sees your huge cock up close.');
        }
      }
      text(' ');
      if (s.descroll3 >= 4) {
        text('With sadistic determination, you push ');
        show(s.girlname, '$girlname');
        html(
          ' down on her knees, which crashes painfully right onto the hard hallway surface. You shove your genitals right into her face and say with a lustful smile: <br>' +
            '<br>',
        );
        s.descroll4 = random(1, 4);
        if (s.descroll4 === 1) {
          html('<strong>You:</strong> <em>There we go, get that mouth open so you can start sucking my cock.</em>');
        }
        text(' ');
        if (s.descroll4 === 2) {
          html('<strong>You:</strong> <em>Open your mouth!</em>');
        }
        text(' ');
        if (s.descroll4 === 3) {
          html('<strong>You:</strong> <em>Take it deep down your throat. Come on, open up!</em>');
        }
        text(' ');
        if (s.descroll4 === 4) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text('Take it in your mouth, ');
            if (s.wsex === 1) {
              text('dear wife');
            } else {
              text('slave');
            }
            text('!');
          });
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.sexscene === 5) {
      text(' ');
      s.pic = 10;
      text(' ');
      t.ran = random(1, 6);
      text(' ');
      show(s.girlname, '$girlname');
      text(
        ' goes down on her knees and crawls up toward you at the office table. Her face is hovering just an inch away from your ',
      );
      if (s.masterfilth <= 19) {
        text('smelly');
      } else {
        text('throbbing');
      }
      text(' hardon. ');
      if (t.ran <= 4) {
        html('<br><br><strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('I need to look at our accounting ledger but keep yourself busy down there in the meantime, okay?');
          }
          text(' ');
          if (t.ran === 2) {
            text("That's it. Perfect.");
          }
          text(' ');
          if (t.ran === 3) {
            text("I have to study these new books I've just acquired. But, ehm, don’t let that stop you, okay?");
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "There you go. I've locked the door. Nobody's gonna disturb us in here for at least a couple of hours.",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      s.sexscene = 1;
      text(' ');
      s.officenow = true;
      text(' ');
    }
    text(' ');
  }
}
