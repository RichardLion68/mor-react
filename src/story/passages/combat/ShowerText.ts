// Migrated from Twine passage "ShowerText" (tags: nobr).
import { el, html, include, random, s, setup, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'ShowerText', tags: ['nobr'] };

export default function p_ShowerText() {
  s.descroll = random(1, 3);
  s.descroll2 = random(1, 5);
  s.descroll3 = random(1, 5);
  if (s.action10 === true) {
    include('MainThreatEngine');
  }
  text(' ');
  if (s.action10 === false) {
    include('MainAffectEngine');
  }
  text(' ');
  if (s.masterfilth <= 4) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterfilth <= 14) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterhealth <= 9 && s.scarefactor <= 1 && s.masterlove >= 20 && s.sorry !== true) {
    s.chance += 60;
  }
  text(' ');
  if (s.masterlove <= 9 && s.willpower >= 20) {
    s.chance -= 35;
  }
  text(' ');
  if (s.masterlove >= 65) {
    s.chance += 10;
  }
  text(' ');
  if (s.masterlove >= 80) {
    s.chance += 50;
  }
  text(' ');
  if (s.masterlove >= 90) {
    s.chance += 20;
  }
  text(' ');
  if (s.traitnymfo >= 70 && s.scarefactor <= 2) {
    s.chance += 70;
  }
  text(' ');
  if (s.happiness >= 50) {
    s.chance += 10;
  }
  text(' ');
  if (s.kind >= 60) {
    s.chance += 10;
  }
  text(' ');
  if (s.hygiene <= 9 && s.masterlove >= 10) {
    s.chance += 15;
  }
  text(' ');
  if (s.bathroom === 1) {
    s.chance -= 10;
  }
  text(' ');
  if (s.bathroom === 3) {
    s.chance += 5;
  }
  text(' ');
  if (s.bathroom === 4) {
    s.chance += 18;
  }
  text(' ');
  if (
    s.masterlove >= 20 &&
    s.girlid === 13 &&
    s.scarefactor <= 2 &&
    setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
    s.action >= 3 &&
    s.masterlove <= 74 &&
    s.action10 === false
  ) {
    s.chance = random(5, 56);
    t.catspec = true;
  }
  text(' ');
  if (s.action === 0) {
    text(' ');
    if (s.bathroom === 1) {
      html(
        " You’re inside your run-down bathroom. It's covered in a nauseating squalor; water-damaged floorboards, leaking pipes, and embedded grime from decades of neglect. <br>" +
          '<br>' +
          'The deteriorated atmosphere makes you reluctant to stay here for any longer than what is absolutely necessary. ',
      );
    }
    text(' ');
    if (s.bathroom === 2) {
      text(
        "You’re inside your bathroom. It's a simple but clean lavatory with a small shower cabin. It has all the necessary equipment installed: a new faucet, a polished mirror with a cabinet, and three hangers for clothes and bath towels. ",
      );
    }
    text(' ');
    if (s.bathroom === 3) {
      html(
        " You’re standing inside your luxurious bathroom. Dimmed lights, visually eye-pleasing decorations, and scented candles all add to a meditative atmosphere that's perfect for anyone in need of rejuvenation. <br>" +
          '<br> Bathing in this bathroom will give you small <strong>Stamina point</strong> bonus each day.',
      );
    }
    text(' ');
    if (s.bathroom === 4) {
      html(
        'You’re rejoicing inside your magnificent bathroom. Scented candles, lavishly decorated mirrors and an enormous bathtub stand ready to please, unwind and thrill every visitor to your home. <br>' +
          '<br> Bathing in this bathroom will give you a <strong>Stamina point</strong>' +
          ' bonus and heal your <strong>Health</strong>' +
          ' by a small amount. The surrounding opulence will also boost persuasion attempts when trying to persuade NPCs to take a bath with you.',
      );
    }
    text(' ');
    if (s.mcautoshower === true) {
      html(
        '<br><br><strong>AUTO SHOWER ENABLED!</strong><br><em>' +
          "You're currently spending 12 minutes taking a shower at the start of each new day.</em> ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.action === 1) {
    text(' ');
    addmins(18);
    text(' ');
    s.daycount += 3;
    text(' ');
    if (s.bathroom === 1) {
      text(' ');
      if (s.descroll === 1) {
        html(
          "You're forced to endure a cold shower today as the water takes too long to get warm. It’s over in less than three minutes and leaves you feeling at least somewhat refreshed. <br>" +
            '<br>The unpleasant experience costs one <b>Stamina point!</b> ',
        );
        s.masterfilth = 40;
        s.stampoints -= 1;
        if (s.stampoints <= 0) {
          s.stampoints = 1;
        }
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          ' The water refuses to turn clear, forcing you to wash in the rusty slur that your century-old pipes have collected during its lifetime. You’re clean-ish, but a faint smell of metal will surround you for the rest of the day. ',
        );
        s.masterfilth = 33;
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          ' You take a quick shower that leaves a refreshing feeling of cleanliness. Another minute under the nozzle would have made it even better, but the surrounding dilapidation forces you to leave the room as soon as possible. ',
        );
        s.masterfilth = 50;
      }
      text(' ');
    }
    text(' ');
    if (s.bathroom === 2) {
      text(' ');
      if (s.descroll === 1) {
        text(
          'You take a long shower that washes away all grime and sweat from your body. The 30 minute-session leaves you feeling refreshed and clean, ready to take on ',
        );
        if (s.daycount >= 200) {
          text("tonight's");
        } else {
          text("today's");
        }
        text(' duties with a rejuvenated spirit. ');
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'You enter the shower and let hot water stream down over your head for almost thirty minutes. The hot fumes peel away all grime from your body and leave you feeling refreshed and clean. ',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('You reward yourself with a long, hot shower that leaves a feeling of rejuvenation and clarity.');
      }
      html('<br><br> You have regained <strong>2 Stamina points</strong>! ');
      if (s.masterhealth <= s.mastermaxhealth) {
        s.masterhealth += 1;
      }
      text(' ');
      s.stampoints += 2;
      text(' ');
      s.masterfilth = 60;
      text(' ');
    }
    text(' ');
    if (s.bathroom === 3) {
      text(' ');
      if (s.descroll === 1) {
        text(
          'You place yourself in the bathtub and drift away in your own thoughts - regaining some focus and strength while lying soaked with hot, steaming water. ',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'You close your eyes and drift away in a delightful solitude after placing yourself in the steaming bathtub. It feels like you’re floating in an endless space of tranquility, and you let the hot water peel away every piece of grime on your body. ',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'The hot bath is like a woman’s womb – moist, pleasant and enjoyable. You drift away in your seclusion and have time to think things through during the long session you spend submerged in water.',
        );
      }
      html(
        '<br><br> After half an hour, you get up feeling refreshed and clean!  <br><br><b>' +
          'You have regained <strong>4 Stamina points</strong> and <strong>2 Health points</strong>!</b> ',
      );
      s.masterfilth += 70;
      text(' ');
      s.stampoints += 4;
      text(' ');
      if (s.stampoints >= s.masterstamina) {
        s.stampoints = s.masterstamina;
      }
      text(' ');
      if (s.masterhealth <= s.mastermaxhealth) {
        s.masterhealth += 2;
      }
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
    }
    text(' ');
    if (s.bathroom === 4) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
      if (s.descroll === 1) {
        text(
          'The long bath is a pleasant and enjoyable experience – you stretch out in the large steel bathtub and drift away in your own thoughts – surely helped by the scented candles, which bless you with a semi-psychedelic relaxation as they emit their vapors all over the bathroom.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'This must be as close to heaven as you can get – steaming, hot water and scented, tryptamine-infused candles working in unison to flush out from your body both physical and mental grime.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'You enter the spacious steel bathtub and drift away as the bubbling, aroma-soaked waters start to clean your body. The experience is almost comparable to having sexual intercourse with a young woman. Wonderful! ',
        );
      }
      html(
        '<br><br> After half-an-hour has passed, you get up feeling very refreshed and mentally sharp!<br>' +
          '<br><b>You have regained <strong>6 Stamina Points</strong> and <strong>4 Health points</strong>!</b>' +
          ' ',
      );
      s.masterfilth = 75;
      text(' ');
      s.masterhealth += 4;
      text(' ');
      if (s.masterhealth >= s.mastermaxhealth) {
        s.masterhealth = s.mastermaxhealth;
      }
      text(' ');
      s.stampoints += 6;
      text(' ');
      if (s.stampoints >= s.masterstamina) {
        s.stampoints = s.masterstamina;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 2) {
    text(' With what kind of attitude do you summon ');
    show(s.girlname, '$girlname');
    html(' to your bathroom?<br><br>');
    if (s.scarefactor >= 2) {
      el('b', {}, () => {
        el('em', {}, () => {
          text('Note! You’ve recently done something that has upset ');
          show(s.girlname, '$girlname');
          text(', which makes all persuasion attempts much more difficult.');
        });
      });
    }
    text(' ');
  }
  text(' ');
  if (s.action === 3 || s.action === 4) {
    text(' ');
    if (s.action === 3) {
      text(' ');
      if (s.slavehere !== true) {
        text(' You shove ');
        show(s.girlname, '$girlname');
        text(' toward the bathroom and command her: ');
      } else {
        text(' You glare dominantly at your ');
        show(t.callit, '_callit');
        text(' and command her: ');
      }
      html('<br><br>');
    }
    text(' ');
    if (s.action === 4) {
      text(' ');
      if (s.slavehere !== true) {
        text(' You summon ');
        show(s.girlname, '$girlname');
        text(' to your bathroom and ask her: ');
      } else {
        text(' You smile at your ');
        show(t.callit, '_callit');
        text(' and say: ');
      }
      html('<br><br>');
    }
    text(' ');
    if (s.action === 3) {
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.bathroom <= 2) {
          text(' ');
          if (s.slavehere !== true) {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                "Make yourself ready. You're gonna perform your cleaning duties. On your master's body. Get undressed",
              );
              if (s.age <= 19) {
                text(' and put that teenage hiney of yours inside the shower cabin');
              }
              text('!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Take your clothes off and get in the shower. Now!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'It’s time to perform your cleaning duties. Master is filthy. Come on. Get that butt naked and step into the shower.',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('You’re gonna make your master clean. Time to hit the shower!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("It's time to make your master clean, ");
              show(s.girlname, '$girlname');
              text('! Get in the shower! ');
              if (s.age <= 19) {
                text("I hope your young body won't give me a raging hardon. You know what'll happen then!");
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Right on time. My obedient little fuck-toy, and personal cleaner. Get inside!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Ahh.. An obedient little cunt. Get inside. Now.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Well look who's here. Yes. Get inside. Now.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Yes, you're gonna make your master really clean. And that tongue of yours is doin' all the work.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              html(
                "Yes, we're gonna have a juicy time together. And that tongue of yours<strong>" +
                  ' do all the work. Get in!</strong>',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.bathroom >= 3) {
          text(' ');
          if (s.slavehere !== true) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Get your ');
              if (s.age <= 19) {
                text('teenage');
              } else {
                text('little');
              }
              text(' ass in the bathtub, you’re gonna work your master’s body and make it sparkling clean!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('I want your little ass in the tub. It’s time to clean your master.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Get in the bath with me, ');
              show(t.callit, '_callit');
              text('. I need to get myself cleaned.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I want your hands working my body. I need to get clean. Get in the fucking tub right now!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('You’re gonna give your master a luxury treatment. Do your ');
              show(t.callit, '_callit');
              text(' duties and get in the tub.  Now!');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('My obedient little ');
              show(s.girlname, '$girlname');
              text('. Yes. Time to perform your duties. Get in the tub!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Oh look what we got here. My favorite little fuck-toy. Get in.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "Oh, if it isn't my favorite little cunt. I was just about to fetch you. I've missed that tongue of yours. Get in!",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Yes. Get in. Now!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              if (s.naked !== true) {
                text('Yes. Lose those panties and get in the tub, cunt.');
              } else {
                text('Oh, my obedient little whore. All naked and ready. Yes, get in!');
              }
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.action === 4) {
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.bathroom <= 2) {
          text(' ');
          if (s.slavehere !== true) {
            text(' ');
            if (s.descroll2 === 1) {
              text('You wanna hit the shower with me?');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Hey, ');
              show(s.girlname, '$girlname');
              text(', let’s get in the shower together.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('You want to take a shower with me?');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Let’s take a shower together. It'll go grab some soap.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("I think it's time for us to take a shower together. Follow me (smile).");
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Oh that would be lovely. Sure.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("Fantastic. Yes. I'd like that.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Wonderful. Let's get inside. I so need to get ourselves a tub.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Fantastic. Just the person I was looking for. I'd very much like that.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('How obedient of you. Sure. Get in! Ladies first.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.bathroom >= 3) {
          text(' ');
          if (s.slavehere !== true) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Lets grab a nice, long bath together. Come with me.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              if (s.girlid !== 18) {
                text("Hey, what about a bath? I'll make it ready.");
              } else {
                text(
                  'I know you tribalists like to skinny-dip in secluded springs… But this is the best I can do. A nice, warm bath. With me. What do you say?',
                );
                t.saidreb = true;
              }
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Alright, I think both of us would feel good after a long, hot bath. I'll ready the water.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Let's share a bath together. ");
              if (s.age <= 19 && s.masterage >= 40 && s.masterlove <= 49) {
                text("I know I'm old enough to be your father and all that so I understand if it's awkward.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('How do you fancy a long, hot bath… together? ');
              if (s.age <= 19 && s.masterage >= 40 && s.masterlove <= 49) {
                text("If you're feeling up for hittin' the tub with an old guy like me that is.");
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text("Oh, I can't think of a better way to make this day perfect.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("Wonderful. Yes, let's get inside.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Of course, that'd be lovely. Let's get inside. I love this tub!");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("How thoughtful of you. Haha, you make me so horny. Let's jump in.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("You're a mind reader ");
              show(s.girlname, '$girlname');
              text(". Sure, let's hop in.");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    html('<br><br>');
    if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
      text(' ');
      if (s.slavehere !== true) {
        text(' ');
        show(s.girlname, '$girlname');
        text(' is an obedient sex ');
        if (t.npc.status <= 3) {
          text('slave');
        } else {
          text('partner');
        }
        text(' and doesn’t object to your');
        if (s.action === 3) {
          text(' command');
        } else {
          text(' suggestion');
        }
        text('. ');
      } else {
        text(' ');
        show(s.girlname, '$girlname');
        text(' nods obediently and readies herself. ');
      }
      html('<br><br>');
      if (s.bathroom === 1) {
        s.pic = 80;
        text(' ');
      }
      if (s.bathroom === 2) {
        s.pic = 80;
      }
      if (s.bathroom >= 3) {
        s.pic = 83;
      }
      if (s.action === 3 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        text(' ');
        if (s.descroll === 1) {
          text('Your dominating personality turns the girl on and she utters submissively:');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You turn the girl on with your dominating personality.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('The girl likes your dominance and starts to wiggle her naked butt as she walks toward the ');
          if (s.bathroom <= 2) {
            text('shower');
          } else {
            text('bathtub');
          }
          text('. She turns her head and smiles at you:');
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text('Of course! I’m ready to serve you in any way you want.');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('I’m gonna use every part of my body to clean you, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('Sure, ');
            show(s.callname, '$callname');
            text('. And I’m certain you’ll punish me really hard if I fail to get you spotless, right?');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('I’m ready to serve you, ');
            show(s.callname, '$callname');
            text('! Gladly.');
          }
          text(' ');
          if (s.descroll3 === 5) {
            text(
              'Let me lick your entire body clean. It must be oozing with pussy-juice and other fluids from when you fucked me last time. I’m ready whenever you are, ',
            );
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
        });
        text(' ');
        s.arousal += 2;
        text(' ');
        s.humiliation += 1;
        text(' ');
      }
      text(' ');
      if (s.action === 3 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.slavehere !== true) {
            text(' ');
            if (s.descroll3 === 1) {
              text('Of course ');
              show(s.callname, '$callname');
              text(', I’m always ready to serve you in any way possible.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('Yes, ');
              show(s.callname, '$callname');
              text('! I’m ready.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('I… I’m always ready to clean my master’s body. Just tell me what to do.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Of… Of course. Just tell me what to do.');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('Of course, ');
              show(s.callname, '$callname');
              text(", I’m… I'm always ready to make you satisfied in any way you want.");
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 === 1) {
              text('Of course, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('I… I… I will… Thank you, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Oh… Yes. I will, right away.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('My pleasure… ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text("It's my pleasure, ");
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.action === 4) {
        text(' ');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.slavehere !== true) {
            text(' ');
            if (s.descroll3 === 1) {
              text('Yes of course, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('You sound so kind, ');
              show(s.callname, '$callname');
              text('. I’m always happy to share the water with you.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('I’m always interested in serving you, ');
              show(s.callname, '$callname');
              text('. I’m ready whenever you are.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Of course, ');
              show(s.callname, '$callname');
              text('. Your suggestion sounds fantastic as always.');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('You don’t have to ask me, ');
              show(s.callname, '$callname');
              text('. I’m always happy to… to serve you, even in the bathroom. In any way you wish.');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('As I said, ');
              show(s.callname, '$callname');
              text(". I'm ready. Let's get this started.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('(Smile)');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('(Submissive smile)');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Of course… (Submissive smile)');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Right away, ');
              show(s.callname, '$callname');
              text(' (Smile).');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
    }
    text(' ');
    if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text('  ');
      if (s.bathroom === 1) {
        s.pic = 80;
        text(' ');
      }
      text(' ');
      if (s.bathroom === 2) {
        s.pic = 80;
      }
      text(' ');
      if (s.bathroom >= 3) {
        s.pic = 83;
      }
      text(' ');
      s.sorry = true;
      text(' ');
      if (s.action === 3 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.masterlove -= 1;
        text(' ');
        t.mani = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.descroll === 1) {
          text(
            'You succeed in dominating girl enough to make her uncertain and bewildered – which results in her acceptance of your proposal, although with an awkward and lingering reluctancy. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'You succeed in dominating the girl and she agrees to your proposal. An air of uneasiness and hesitation conceals if she’s genuinely aroused by the thought of a joint session, however, but it doesn’t stop her from readying herself ',
          );
          if (s.bathroom <= 2) {
            text('for the shower');
          } else {
            text('for the bathtub');
          }
          text('.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "She's distraught by your words but fails to give a confident answer back. This eventually makes her succumb and agree to your proposal.",
          );
        }
        html('<br><br>');
        if (s.descroll === 3) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              if (t.npc.afraid >= 8) {
                text('(Terrified voice) ');
              }
              text('Yeah, okay. ');
              if (s.willpower >= 10) {
                text('But you don’t have to sound so rude.');
              } else {
                text('If… If you say so (faint sobbing).');
              }
            }
            text(' ');
            if (s.descroll3 === 2) {
              if (t.npc.afraid >= 8) {
                text('(Trembling voice) ');
              }
              text(' Well… if you say so…');
            }
            text(' ');
            if (s.descroll3 === 3) {
              if (t.npc.afraid >= 8) {
                text('(Shaky voice) ');
              }
              text(' Okay, okay. ');
              if (s.willpower >= 10 && t.npc.afraid <= 7) {
                text('Just take it easy. You don’t have to sound so dominant.');
              } else {
                text("I'll do it.");
              }
            }
            text(' ');
            if (s.descroll3 === 4) {
              if (t.npc.afraid >= 8) {
                text("(Shivering voice) I will do it! Please, just don't hurt me.");
              } else {
                text('Alright (long sigh)… Sure.');
              }
            }
            text(' ');
            if (s.descroll3 === 5) {
              if (s.willpower >= 10 && t.npc.afraid <= 7) {
                text('Take it easy, man! I’ll do it. Just… just don’t command me like that, please.');
              } else {
                text("Please, don't hurt me. I'll do as you say, ");
                show(s.callname, '$callname');
                text('.');
              }
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 4) {
        text(' ');
        s.arousal += 1;
        text(' ');
        s.refuseshower = false;
        text(' ');
        t.charm = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.masterlove >= 20 && s.scarefactor <= 1) {
          text(' ');
          if (t.catspec !== true) {
            text(' ');
            if (s.descroll === 1) {
              text('The girl seems genuinely excited about taking a ');
              if (s.bathroom <= 2) {
                text('shower');
              } else {
                text('bath');
              }
              text(' with you and responds with positive words: ');
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                'There is no hesitation as the girl agrees to your proposal. Her tone even suggests that she’s looking forward to sharing a ',
              );
              if (s.bathroom <= 2) {
                text('shower');
              } else {
                text('bath');
              }
              text(' with you. ');
            }
            text(' ');
            if (s.descroll === 3) {
              text('The girl agrees, without showing any signs of hesitation.');
            }
            text(' ');
          } else {
            text(' The girl agrees, without any noticeable hesitation. It is her duty, after all. ');
          }
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.masterhealth <= 9) {
              text('   ');
              if (s.descroll3 === 1) {
                text("Sure. And you'll need some tending to as well. You're seriously hurt. ");
                if (s.girlid === 13) {
                  text('That wound there might get infected if you don’t let me take a lot at it.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("Sure. Let me help you with all that blood. You're really hurt.");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("Of course, I'll help you. You look almost dead. Let me take care of that blood. ");
                if (s.girlid === 13) {
                  text(
                    "Oh. It looks like you've severed a tendon in your arm here. We need to inject some nanites if you want that to heal properly.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text("Sure. That looks painful. You're seriously hurt. Don’t you have a tendstim somewhere?");
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("Yeah, let's clean you up. Then you'll some stitches. Here. Let me help. Get in.");
              }
              text(' ');
            } else {
              text(' ');
              if (s.girlid !== 13) {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Sure! That’d be lovely!');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('I’d really like that. Let’s do it. ');
                  if (t.saidreb === true) {
                    text("I'm not technically a tribalist, but… okay.");
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('Sure, why not? I could use a relaxing break. ');
                  if (t.saidreb === true) {
                    text("But how many times do I have to tell you? I'm not a tribalist. I'm a second waver.");
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text('That’d be great. Let me just pee first, okay?');
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text('That’d be wonderful. Let’s do it.');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll <= 2) {
                  text('Sure. After you.');
                }
                text(' ');
                if (s.descroll === 3) {
                  text("Let me just prepare some towels. I'm ready in a minute.");
                }
                text(' ');
                if (s.descroll >= 4) {
                  text('Ehm, of course. ');
                  if (s.naked === true) {
                    text("I'm naked and ready.");
                  } else {
                    text("Let me just take my clothes off and I'll be ready.");
                  }
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 20 && s.scarefactor >= 2) {
          text(' ');
          s.refuseshower = false;
          text(' ');
          if (s.descroll === 1) {
            text('The girl seems interested in sharing ');
            if (s.bathroom <= 2) {
              text('the shower');
            } else {
              text('the bathtub');
            }
            text(' with you, but she’s still noticeably impacted by your recent cruelty toward her. ');
          }
          text(' ');
          if (s.descroll === 2) {
            text('Despite your recent cruelty toward ');
            show(s.girlname, '$girlname');
            text(', she responds with an accepting tone and agrees to your proposal.');
          }
          text(' ');
          if (s.descroll === 3) {
            text('The girl agrees to take a ');
            if (s.bathroom <= 2) {
              text('shower');
            } else {
              text('bath');
            }
            text(' with you. But her tone is still a bit off due to your recent behavior. ');
          }
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text('Okay, I’ll do it. But don’t do anything stupid, okay? ');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('I’m still mad at you, but I’ll do it. Just don’t let it take too long.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('I’m still upset, but I’ll do it. I really need to wash myself.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('I’m just gonna pee, then I’m ready. Don’t try anything stupid, okay?');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text(
                'Well… Okay. I’ll do it. But I’m still mad at you, so don’t think I’m just gonna pretend that nothing happened.',
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove <= 19) {
          text(' Your persuasion attempt is successful - ');
          show(s.girlname, '$girlname');
          text(' agrees to take a ');
          if (s.bathroom <= 2) {
            text('shower');
          } else {
            text('bath');
          }
          html(' with her master, despite the lackluster respect between the two of you. <br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text('Well, okay. Sure. (Nervous smile)');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('Sure, okay. I’ll give it a chance.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Sure, why not? I could use a relaxing break.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('I guess we could try it. But don’t do anything stupid, okay?');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('Alright, I’ll do it. Together with you. It could be nice, just don’t do anything stupid.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      s.arousal -= 1;
      text(' ');
      if (s.action === 3) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.willpower >= 25) {
          text(' ');
          if (s.descroll === 1) {
            text('The girl crosses her arms and gives you a defiant stare in response to your words.');
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'The girl shakes her head and looks at you with defiance and disdain. Your demeaning attitude didn’t have the effect you thought it would.',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text("Your words upset the girl, who looks at you defiantly. She's not agreeing to your proposal.");
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll === 1) {
            text(
              'Your demeaning attitude scares the girl. She looks at you with tear-bulging eyes but finds enough mental strength to turn your proposal down.',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'The girl takes a step back and looks at you with fear. She doesn’t know what to say at first but finds enough strength to turn your demeaning suggestion down. ',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              "Your demeaning approach scares the girl, there's no question about it, but she's still strong enough to turn your decision down.",
            );
          }
          text(' ');
        }
        html('<br><br>');
        if (s.willpower <= 39) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text("No. I won’t do it! Sorry, but that's just the way it is.");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('No… Sorry, I’m not in the mood for it right now.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('No, please. I don’t feel like it. I hope you can respect that.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('I don’t like it when you try to command me. So, the answer’s no. Okay?');
            }
            text(' ');
            if (s.descroll3 === 5) {
              if (s.girlid === 1) {
                text("The Timberlord tried that with me once. The thought sickens me. The answer's no.");
              } else {
                text('I won’t do it. It just sounds so disgusting when you say it like that.');
              }
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.girlid !== 13) {
              text(' ');
              if (s.descroll3 === 1) {
                text('Are you fucking serious? No way! ');
                if (t.saidreb === true) {
                  text("And I'm not a fucking tribalist, okay!");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('In your dreams man! Just fucking leave me alone, okay?');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Woow... Hold your horses. You’re not gonna get me under the water if you speak to me like that.');
              }
              text(' ');
              if (s.descroll3 === 4) {
                if (s.girlid === 2) {
                  text(
                    "No way, this isn’t a jungle swim. It's a crammed bathroom. I'll not do it! Especially not when you have such a rude attitude!",
                  );
                } else {
                  text('No fucking way. I won’t do it!');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 5) {
                if (s.girlid === 2) {
                  if (t.saidreb === true) {
                    text("Yeah, that's true, we");
                  } else {
                    text('We');
                  }
                  text(
                    ' took showers in the waterfalls together in the wild, when I used to live there. But I’ll not cram myself in here with you. Dream on!',
                  );
                } else {
                  text('Never! It won’t happen. Just leave me alone.');
                }
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll <= 2) {
                text('Certainly not if you have that attitude. I have more important chores to attend to. Good bye.');
              }
              text(' ');
              if (s.descroll === 3) {
                text(
                  "I'm just gonna close the door behind me. That attitude will not get you anywhere. I'll be in the kitchen.",
                );
              }
              text(' ');
              if (s.descroll >= 4) {
                text(
                  "Haha, I'm not some broken, teenage slut that you can command in whatever way you want. I'll be in the living room.",
                );
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action === 4) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.descroll === 1) {
          text("The girl's clearly not interested, despite your casual suggestion.");
        }
        text(' ');
        if (s.descroll === 2) {
          if (s.bathroom <= 2) {
            text('The girl is not interested in sharing a shower right now');
          } else {
            text("The girl's not interested in taking a bath with her master right now");
          }
          text('.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You get no positive response, despite your choice of careful words.');
        }
        html('<br><br>');
        if (s.masterlove <= 9) {
          text(' ');
          if (s.willpower >= 40) {
            s.descroll3 -= 1;
          }
          text(' ');
          if (s.willpower >= 60) {
            s.descroll3 -= 1;
          }
          text(' ');
          if (s.willpower <= 29) {
            s.descroll3 += 1;
          }
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 <= 1) {
              text('You must be stupid to think I’d like to ');
              if (s.bathroom <= 2) {
                text('go inside that chamber');
              } else {
                text('climb into that tub');
              }
              text(' together with you… a sick, fucking pervert! ');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('You make me nauseous. I’d never agree to something like that. Just leave me alone, you sicko!');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Ehm. No. Never. Not with you.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('You… (Shakes head). No… just… Leave me alone, please.');
            }
            text(' ');
            if (s.descroll3 >= 5) {
              text('I’ll never sink to that… a degrading act. After what you’ve done to me.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 10) {
          text(' ');
          if (s.willpower >= 40) {
            s.descroll3 -= 1;
          }
          text(' ');
          if (s.willpower >= 60) {
            s.descroll3 -= 1;
          }
          text(' ');
          if (s.willpower <= 29) {
            s.descroll3 += 1;
          }
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 <= 1) {
              text('Ehm, No. Honestly, I’m not interested. I’d rather just do it myself. ');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('Haha, no. You have to use your own hands to clean yourself, okay?');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('No. I’m not interested. I’m just gonna leave you alone now, okay?');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(
                'I’m sorry but… but I don’t feel like it right now. I hope you respect that. I’m gonna go back, to what I was doing…',
              );
            }
            text(' ');
            if (s.descroll3 >= 5) {
              text('I’m really sorry but I just can’t. I’m not comfortable with that. Not right now.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      html('<br><br>');
      el('em', {}, () => {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(' refuses! You can try to persuade her again tomorrow.');
        });
      });
      text(' ');
      s.refuseshower = true;
      text(' ');
      s.defcount += 2;
      text(' ');
      s.action = 0;
      text(' ');
      if (s.action10 === true) {
        s.masterlove -= 1;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 5) {
    text(' ');
    if (
      s.action1 === false &&
      s.action2 === false &&
      s.action3 === false &&
      s.action4 === false &&
      s.action5 === false &&
      s.action6 === false
    ) {
      text('  ');
      if (s.bathroom >= 3) {
        s.pic = 83;
      } else {
        s.pic = 80;
      }
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      s.hygiene = 70;
      text(' ');
      if (s.bathroom === 1) {
        html(
          ' You manage to get the water spurting out from the shower nozzle above your head after hitting the pipes a few times.<br>' +
            '<br>',
        );
        if (s.descroll === 1) {
          text(
            ' The two of you then cram yourselves together in the corner that supposedly acts as a shower in your rundown bathroom. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('It’s nice to stand next to ');
          show(s.girlnames, '$girlnames');
          text(' shivering');
          if (s.body <= 2) {
            text(', teenage');
          }
          text(
            ' body – in contrast to the filthy floor beneath your feet, that’s slippery brownish from chunks of grime.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The cramp corner underneath the leaky spigot becomes a temporary sanctuary for the two of you – as the lukewarm water starts to wash away the grime from your naked bodies.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.bathroom === 2) {
        text(
          ' After undressing and waiting for the water to get the right temperature, you walk inside your shower cabin together with ',
        );
        show(s.girlname, '$girlname');
        html('.<br><br>');
        if (s.descroll === 1) {
          text(
            "It's a wonderful feeling when the warmth rinses away the filth from your naked bodies and release the muscle tensions in your back. ",
          );
          show(s.girlname, '$girlname');
          text(' stands next to you and has begun to wash her face and breasts with a chunk of soap.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'A relief of warmth starts to stream down over the two of you inside the small shower chamber. The girl’s ',
          );
          if (s.body <= 2) {
            text('teenage');
          }
          text(
            ' body stands just a couple of inches away, and it’s hard to conceal your swelling penis as it responds to her presence. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            ' Both of you let out a sigh of relief as the hot water starts streaming down over your naked bodies. It’s a godly relief that even makes you forget the presence of your female companion, who’s started to wash her groin and ',
          );
          if (s.body <= 2) {
            text('petite');
          }
          text(' breasts with a chunk of soap. ');
        }
        text(' ');
      }
      text(' ');
      if (s.bathroom >= 3) {
        text(
          ' You have no hurry undressing, as it takes a couple of minutes for the tub to fill up with water. After checking your beard in the mirror and observe how your ',
        );
        show(t.callit, '_callit');
        html(
          ' loosens her hair and adds a few drops of essential oils to the bath, the two of you climb into the oozing bubbles.<br>' +
            '<br>',
        );
        if (s.descroll === 1) {
          text('After you’ve placed yourself comfortably on the right end of the bathtub, you watch as ');
          show(s.girlnames, '$girlnames');
          text(' naked');
          if (s.body <= 2) {
            text(', teenage');
          }
          text(
            ' body descends into the water and places itself on the opposite side. As your muscles start to relax, you notice with growing arousal how your female companion also smears her upper body in essential oils, making her shimmer like an elven princess.',
          );
        }
        text('  ');
        if (s.descroll === 2) {
          text(
            'As the two of you place yourselves on opposite sides of the bathtub, you manage to forget about your young companion for a moment, and drift away in a tranquil meditation created by the hot water.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('After you’ve placed yourselves in the hot water, ');
          show(s.girlname, '$girlname');
          text(
            ' also starts to smear her body with the essential oils, probably trying to get as much positive stimulation as possible from this ',
          );
          if (s.masterlove <= 39) {
            text('ordeal');
          } else {
            text('wonderful session');
          }
          html(
            ' you asked her to participate in. <br><br>' +
              'Watching her shimmering breasts and naked belly catapults you into a throbbing lustfulness that’s hard to conceal when your hardon rises like an ascending iceberg from underneath the surface. ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action1 === true) {
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      if (s.bathroom <= 2) {
        s.pic = 81;
      } else {
        s.pic = 82;
      }
      text(' ');
      if (s.action10 === true) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 && s.willpower >= 40) {
          s.scarefactor += 1;
        }
        html(' <b>You:</b> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text(
              "Take the soap and clean my body. Do it properly or I’ll have to punish you. And trust me, you don’t want me doin' that.",
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text("I want your little hands to start working my body. Get me really clean and you'll avoid punishment.");
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('Clean my body really good. Take the soap! ');
            if (s.body <= 1) {
              text('I want your tiny hands working every part of me. You understand?');
            }
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('Girl! Wash away my filth. Get your hands working!');
          }
          text(' ');
          if (s.descroll3 === 5) {
            text(
              'I want your hands working all over my body. Take the soap and make me clean. And no fucking half-measures now, understood?',
            );
          }
          text(' ');
        });
        html('<br><br>');
        s.chance += 20;
        if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 14) {
          text(' ');
          if (s.descroll === 1) {
            html(
              'The girl succumbs to your dominating words and starts to rub your back, arms, and lower body with shivering hands. It’s obvious she’s forced to do something that she doesn’t like – her motions are stiff and not thorough at all. <br>' +
                '<br>You’re at least a bit cleaner than before. ',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            show(s.girlname, '$girlname');
            text(
              ' surrenders and starts rubbing your body with a sponge, making sure that she doesn’t miss any larger spots of dirt. It’s obvious that she’s doing it out of fear, though, and not out of compassion or love for you. ',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            html(
              'The girl sighs in response to your degrading commands – but you’ve successfully made her fear the consequences if she doesn’t obey. <br>' +
                '<br>' +
                'She starts to rub your body clean after taking a sponge and milking it with soap. Her technique shows no compassion or intimacy – it’s forced and hurried – but manages to take away the worsts spots of grime.  ',
            );
          }
          html('<br><br>');
          if (s.willpower >= 40) {
            text(' After less than ten minutes of scrubbing, ');
            show(s.girlname, '$girlname');
            html(' says: <br><br>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text('There. Are you satisfied?');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('That’s enough. I think you’re clean now.');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('(Ironic smile) Are you satisfied, dear master?');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('I think that’s enough. It’ll have to do.');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('I can’t do anything more to make you cleaner. You’re done.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.willpower <= 19) {
            text(' You’re pleased with your ');
            show(t.callit, '_callit');
            html(
              '’s work, despite the awkwardness surrounding the demeaning command you issued. After almost twenty minutes of scrubbing, with several fondling visits to your groin, the girl utters: <br>' +
                '<br>',
            );
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text('I hope you’re satisfied, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('There. Are you satisfied? Have I done a good job?');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('I think I’ve touched on every part of your body by now, sir. I hope you’re satisfied.');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('I don’t think I can do anything more now, ');
                show(s.callname, '$callname');
                text('. I hope you’re satisfied.');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('I can’t do anything more to make you cleaner. You’re sparkling clean, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
            });
            text(' ');
          }
          if (s.masterhealth <= s.mastermaxhealth) {
            s.masterhealth += 2;
          }
          if (s.masterhealth >= s.mastermaxhealth) {
            s.masterhealth = s.mastermaxhealth;
          }
          if (s.stampoints <= s.masterstamina) {
            s.stampoints += 2;
          }
          if (s.stampoints >= s.masterstamina) {
            s.stampoints = s.masterstamina;
          }
          html(
            '<br><br> You regain a small amount of <strong>Health (+2)</strong> and <strong>' +
              'Stamina points (+2)</strong>. ',
          );
          if (s.willpower >= 15 && s.descroll2 === 1) {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>WILLPOWER (-1)</strong> has decreased! ');
            s.willpower -= 1;
            text(' ');
          }
          text(' ');
          s.arousal -= 1;
          text(' ');
          s.humiliation += 1;
          text(' ');
        }
        text(' ');
        if (
          s.chance >= 1 &&
          s.willpower >= 1 &&
          setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
          setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 15
        ) {
          text(' ');
          if (s.descroll === 1) {
            text(
              " The girl sighs and starts to rub your body clean. But you suspect that she's not entirely turned off by your dominant commands, as her hands frequently end up around your shaft and rinse it with a thoroughness that can only come from someone who wants to take this one step further.",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            html(
              ' The girl makes a rather hurried work, seeming both distant and uneasy. She soaps your body entirely in less than three minutes and rinses the bubbles off with a wet sponge. <br>' +
                '<br>',
            );
            if (s.bathroom >= 3) {
              text(
                "But her hands are focusing an awful lot around your penis, which almost breaks the bathtub’s surface as it grows more and more for each touch. It's clear that she's not finding this ordeal too disgusting after all.",
              );
            } else {
              text(
                " But she's intentionally pressing her naked body against yours on several occasions, making it obvious that she's not finding this too disgusting after all",
              );
            }
            text('.');
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              " After eyeing you submissively, the girl starts to rub your body with a thoroughness that's both forced and excited. She cannot decide whether this is nice or disgusting and moves between the two states as she rinses your body with a wet sponge. ",
            );
          }
          html(
            '<br><br> You regain a small amount of <strong>Health (+3)</strong> and <strong>' +
              'Stamina points (+2)</strong>. ',
          );
          if (s.willpower >= 25 && s.descroll2 === 1) {
            html('<br><br>');
            el('b', {}, () => {
              el('em', {}, () => {
                show(s.girlnames, '$girlnames');
                text(' WILLPOWER (-1) has decreased!');
              });
            });
            text(' ');
          }
          text(' ');
          if (s.masterhealth <= s.mastermaxhealth) {
            s.masterhealth += 3;
          }
          text(' ');
          if (s.masterhealth >= s.mastermaxhealth) {
            s.masterhealth = s.mastermaxhealth;
          }
          text(' ');
          if (s.stampoints <= s.masterstamina) {
            s.stampoints += 2;
          }
          text(' ');
          if (s.stampoints >= s.masterstamina) {
            s.stampoints = s.masterstamina;
          }
          text(' ');
          s.cumbuild += 2;
          text(' ');
          s.hascummed = false;
          text(' ');
          s.arousal += 1;
          text(' ');
          if (s.arousal <= 0) {
            s.arousal = 0;
          }
          text(' ');
          s.humiliation += 1;
          text(' ');
          if (s.willpower >= 25 && s.descroll2 === 1) {
            s.willpower -= 1;
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (s.descroll === 1) {
            text(
              "There's only defiance in response to your command. The girl glares at you and makes no indication that she’ll obey.",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text('Instead of acting like a good servant and heed your command, ');
            show(s.girlname, '$girlname');
            text(
              " lets out a sigh of anger and irritation, showing no intention that she'll obey. Your words fail to dominate her in the way you intended.",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text('Your words fail to dominate ');
            show(s.girlname, '$girlname');
            text(
              '. The only result is a lingering awkwardness that makes both you and the girl uneasy. She responds after thirty seconds:',
            );
          }
          html('<br><br>');
          if (s.willpower >= 40) {
            s.descroll3 -= 1;
          }
          if (s.willpower >= 60) {
            s.descroll3 -= 1;
          }
          if (s.willpower <= 19) {
            s.descroll3 += 1;
          }
          if (s.masterlove >= 20) {
            text(' ');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 <= 1) {
                text('Nah… I’m not gonna do anything if you speak to me like that.');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('You’re not coming anywhere with me if you have that attitude!');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('No. Sorry I’m not your… tool! You’re gonna have to clean yourself.');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('No. I won’t do it. Not today. ');
                if (s.body <= 2 && s.masterage >= 40 && s.masterlove <= 39 && s.willpower >= 30) {
                  text("It's disgusting as it is being here with an old guy like you, pressed against my body…");
                }
              }
              text(' ');
              if (s.descroll3 >= 5) {
                text(
                  'Please. I don’t like it when you speak to me in that tone. Maybe another time. If you show me some respect. ',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.masterlove <= 19) {
            text(' ');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 <= 1) {
                text('Fuck you! I’m not doing anything if you have that attitude.');
                s.scarefactor += 1;
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('In your dreams, asshole. I’m not gonna touch you!');
                s.scarefactor += 1;
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("Haha, no! You'll have to clean yourself. I’m not gonna touch you just because you command me!");
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Are you serious? No way. You’re gonna have to clean yourself.');
              }
              text(' ');
              if (s.descroll3 >= 5) {
                text('Please. No. I’m not doing it. You’ll have to clean yourself, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
            });
            text(' ');
          }
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Affection (-2)</strong> toward you has decreased! ');
          s.masterlove -= 2;
          text(' ');
          s.arousal -= 1;
          text(' ');
          s.humiliation += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action10 === false) {
        html(' <b>You:</b> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text('Could you clean me, please? Here, take the scrub and move it over my back!');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              "Here, take the soap. I’d really appreciate if you could scrub my back. Afterall, you’re my servant and it's your job to clean stuff (friendly smile)!",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('I’m really dirty. Would you like to help me? Help me with the soap?');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('I’d appreciate if you could scrub my back. I wanna get myself clean.');
          }
          text(' ');
          if (s.descroll3 === 5) {
            text("If you clean me, I could clean you after you're done. Here. Take the soap!");
          }
          text(' ');
        });
        html('<br><br>');
        s.chance += 20;
        if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 49) {
          text(' ');
          if (t.catspec !== true) {
            text(' ');
            if (s.descroll === 1) {
              text('The girl doesn’t object to your proposal and starts moving the sponge over your body. ');
              if (s.bathroom <= 2) {
                text(
                  'The tight shower cabin makes the act almost erotic as your naked bodies touch each other on several occasions as she moves around inside the small area.',
                );
              } else {
                text('The splashing water from when ');
                show(s.girlname, '$girlname');
                text(
                  ' moves around in the bathtub makes her naked body dripping with water – an erotic sight that’s very enthralling to observe.',
                );
              }
              html(
                '<br><br>' +
                  ' After 15 minutes, the girl’s hands have touched your hardon over half a dozen times, signaling that she’s at least somewhat aroused by the act.',
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text(' There’s no hesitation when ');
              show(s.girlname, '$girlname');
              text(
                " starts to clean your body with a soap-drenched sponge, which the girl runs through every crevasse that she can find. It doesn’t take long before she’s pulling at your cock, making sure it's clean and hoping it'll make you more satisfied with her work. ",
              );
            }
            text(' ');
            if (s.descroll === 3) {
              html(
                " The girl hurries to her new assignment and does a thorough job by sponging every crevasse that she can find on your body. She's also enticing you sexually by letting her hands caress and pull at your penis in an overly-active way if it's only for making it clean. <br>" +
                  '<br>Suddenly, an electrically charged smile from ',
              );
              show(s.girlname, '$girlname');
              text(' sends a spark of arousal through the ');
              if (s.bathroom <= 2) {
                text('both of you');
              } else {
                text('bathtub');
              }
              text(", revealing that you're not the only one with lust churning inside. ");
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll === 1) {
              text(
                "The woman doesn’t object to your proposal and starts rubbing your back and chest area with professional thoroughness. There's no question you're getting treated by a medic – her touch is almost divine – but unfortunately lacking in sexual tension.",
              );
            }
            text(' ');
            if (s.descroll >= 2) {
              text(
                'The woman takes the sponge and starts wiping your body clean, thoroughly and almost too hard, but with a professional touch that frees you from every last fragment of filth. Unfortunately, she avoids touching your body in a way that might arouse you sexually.',
              );
            }
            text(' ');
          }
          html(
            '<br><br> You regain a small amount of <strong>Health (+4)</strong> and <strong>' +
              'Stamina points (+2)</strong>! ',
          );
          if (s.masterhealth <= s.mastermaxhealth) {
            s.masterhealth += 4;
          }
          text(' ');
          if (s.masterhealth >= s.mastermaxhealth) {
            s.masterhealth = s.mastermaxhealth;
          }
          text(' ');
          if (s.stampoints <= s.masterstamina) {
            s.stampoints += 2;
          }
          text(' ');
          if (s.stampoints >= s.masterstamina) {
            s.stampoints = s.masterstamina;
          }
          text(' ');
          s.cumbuild += 3;
          text(' ');
          s.hascummed = false;
          text(' ');
          s.masterlove += 1;
          text(' ');
          s.arousal += 2;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (s.descroll === 1) {
            text('The girl squints her eyes and looks at you with an awkward uneasiness.');
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'Your words have only made the girl uncomfortable. She will obviously not agree to do what you just asked from her.',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text('The scene turns awkwardly silent after you expressed your desire to get a sponge rub from ');
            show(s.girlname, '$girlname');
            text('.');
          }
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text('I… I don’t know. I think I’m just gonna (spits water) let you clean yourself.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('Let’s just clean ourselves, okay? ');
              if (s.masterlove <= 49) {
                text('It just doesn’t feel right touching you in such an intimate way.');
              } else {
                text("I'm not in the mood to get intimate right now, okay?");
              }
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Nah, I don’t wanna do that right now, okay?');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("I think I’ll pass. You'll have to do that yourself.");
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('(Spits water and shakes head) Let’s just tend to ourselves okay?');
            }
            text(' ');
          });
          s.arousal -= 1;
          s.defcount += 1;
          html(
            '<br><br><b><em>' +
              'The girl is not interested. Her affection toward you remains unchanged, thanks to your careful attitude.</em>' +
              '</b> ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(' starts to wash your body with a sponge and some liquid soap ');
          if (s.bathroom <= 2) {
            text('that emits a sticky smell of detergents');
          } else {
            text('that smells from expensive herbs');
          }
          text(
            ". The girl's obviously interested in pleasing her master as she does it with a devoted thoroughness. Her hands are everywhere – over your back, buttocks and thighs, and shamelessly fondling your genitals. ",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            ' goes down on her knees and starts to wash you thoroughly – focusing mostly on your lower body. While eyeing you obediently, her hands work your ball-sack and swelling shaft with submissive determination, making sure to remove every drop of lingering pussy-juice. Wonderful! ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(' heeds your command with instant obedience and places her ');
          if (s.age <= 19) {
            text('teenage');
          } else {
            text('naked');
          }
          html(
            ' body behind you. Then, slowly and almost teasingly, she begins to caress your intimate parts, causing a delightful feeling that ensures you the girl was worth every dollar you spent on her. <br>' +
              '<br>Your ',
          );
          show(t.callit, '_callit');
          text(' continues doing her duties for almost half an hour.');
        }
        html(
          '<br><br> You regain a small amount of <strong>Health (+4)</strong> and <strong>' +
            'Stamina points (+2)</strong> from the pleasurable experience. ',
        );
        if (s.action10 === true) {
          s.humiliation += 1;
          if (s.willpower >= 19 && s.descroll2 === 1) {
            s.willpower -= 1;
          }
        }
        text(' ');
        if (s.masterhealth <= s.mastermaxhealth) {
          s.masterhealth += 4;
        }
        text(' ');
        if (s.masterhealth >= s.mastermaxhealth) {
          s.masterhealth = s.mastermaxhealth;
        }
        text(' ');
        if (s.stampoints <= s.masterstamina) {
          s.stampoints += 2;
        }
        text(' ');
        if (s.stampoints >= s.masterstamina) {
          s.stampoints = s.masterstamina;
        }
        text(' ');
        s.masterfilth -= 2;
        text(' ');
      }
      text(' ');
      s.action1 = false;
      text(' ');
    }
    text(' ');
    if (s.action2 === true) {
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      if (s.bathroom <= 2) {
        s.pic = 81;
      } else {
        s.pic = 82;
      }
      text(' ');
      if (s.action10 === true) {
        html(' <b>You:</b> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text('Turn around, I’m gonna rinse your ass. I want my girls to be fresh and sparkling clean.');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('I want your ');
            if (s.body === 1) {
              text('little');
            }
            text(" ass and snatch as clean as possible. Spread your legs. I'll give it a rundown with the sponge.");
          }
          text(' ');
          if (s.descroll3 === 3) {
            if (s.age >= 18) {
              text('Turn around. I’m gonna clean my fuck toy! Yeah, that means you. Spread your legs!');
            } else {
              text(
                'This little body of yours… I want it clean. Spread your legs and stick that kiddy ass out for me! Now!',
              );
            }
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('Spread your legs. Your snatch’s gonna smell rosery after I’m done with you.');
          }
          text(' ');
          if (s.descroll3 === 5) {
            text('I have something special planned for tonight. Turn around and let me clean you.');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.bathroom <= 2) {
          text(' ');
          if (s.descroll === 1) {
            text('You shove ');
            show(s.girlname, '$girlname');
            text(
              ' around and start working the sponge over her back before moving down toward her buttocks - which you violate with invasive thrusts that cause as much pain as they make her clean.',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(' You grab ');
            show(s.girlnames, '$girlnames');
            text(
              ' shoulders and push her up against the concrete wall inside the shower cabin. In this exposed position, you work the sponge deep in between the girl’s legs after kicking them apart and press the raspy thing tight against her pussy. Your meticulous abuse leaves her cunt-lips reddish and sore - but also sparkling clean. ',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text('You immediately push ');
            show(s.girlname, '$girlname');
            text(
              ' up against the wall inside the shower cabin, grab the sponge, and begin to violate her lower body with rough sweeps.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.bathroom >= 3) {
          text(' ');
          if (s.descroll === 1) {
            text('You’re almost assaulting ');
            show(s.girlname, '$girlname');
            text(
              ' with the sponge as you push it beneath the water and up against her pussy, while holding a firm grip around her hip. ',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(' You move over to ');
            show(s.girlnames, '$girlnames');
            text(
              " side in the bathtub and grapple her soapy body with a determined semi-chokehold. With the girl locked in this position, you're given complete access to her body, which you invade with a sponge that searches itself into every crevasse.",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(' You turn ');
            show(s.girlname, '$girlname');
            text(
              ' around and start scrubbing her back with dominant determination. It only takes a couple of second before your hands are all over her lower body as well, searching their way into her groin and anal cavity. ',
            );
          }
          text(' ');
        }
        html('<br><br>');
        if (s.chance <= 0 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (s.willpower >= 30) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Unfortunately, you fail to subjugate ');
              if (s.body <= 1) {
                text('the young teenager');
              } else {
                text('her');
              }
              text(' - ');
              show(s.girlname, '$girlname');
              text(" twitches away from you and hurries into a position that's too defensive for you to continue. ");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('But her response is far from submissive – she pushes you away immediately and ');
              if (s.bathroom <= 2) {
                text('steps out of the shower');
              } else {
                text('gets out of the bathtub');
              }
              text('. Your session together has met an abrupt end. ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'Unfortunately, you fail to maintain your dominant hold on her – she immediately moves away from you and exclaims great irritation and anger:',
              );
            }
            text(' ');
            if (s.descroll2 >= 4) {
              text(
                " But it only takes a couple of seconds before she’s had enough and pulls away from your invasive act that's obviously far from pleasurable. The girl stares angrily at you and immediately ",
              );
              if (s.bathroom <= 2) {
                text('steps out of the shower');
              } else {
                text('gets out of the bathtub');
              }
              text('.');
            }
            html('<br><br>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text('What do you think you’re doing');
                if (s.willpower >= 40) {
                  text(', asshole?!');
                } else {
                  text(', sir?');
                }
                text(' I’m done with this!');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('Are you serious? What the hell was that? I’ve had enough of this.');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('You creep! You can’t do that to me! No, that’s it. I’m done.');
              }
              text(' ');
              if (s.descroll3 === 4) {
                if (s.willpower >= 40) {
                  text('Leave me alone, sicko! I’m not going through with this. Get outta my way!');
                } else {
                  text("Please, this is too much, I can't take it. Sorry, but I'm done!");
                }
              }
              text(' ');
              if (s.descroll3 === 5) {
                if (s.body >= 2) {
                  text('You’re disgusting. That’s no way to treat a woman. I’ve had enough!');
                } else {
                  text(
                    "This is wrong! I'm just a small girl and you're a grown man – you shouldn't treat me like some… like some play toy!",
                  );
                }
              }
              text(' ');
            });
            html('<br><br>');
            show(s.girlname, '$girlname');
            html(' refuses to continue! Her <strong>Affection (-3)</strong> toward you has decreased! ');
            s.refuseshower = true;
            text(' ');
            s.scarefactor += 1;
            text(' ');
            s.masterlove -= 3;
            text(' ');
            s.willpower += 1;
            text(' ');
            s.arousal -= 2;
            text(' ');
            s.humiliation += 2;
            text(' ');
            s.stress += 1;
            text(' ');
          }
          text(' ');
          if (s.willpower <= 29) {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                " The girl turns stiff and moves into a defensive posture as your hands shamelessly run up and down her perineum. Her confidence is not high enough to offer any physical resistance, however, except the rigid response she's showing. ",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(' Feelings of aversion and disgust completely overwhelm the ');
              if (s.body === 1) {
                text('young');
              }
              html(
                ' girl. Despite this, she allows you to continue moving your hands shamelessly over her naked body because she’s not mentally strong enough to offer physical resistance. <br>' +
                  '<br>' +
                  "You rub her pussy with the sponge for almost five minutes - like it's running a gauntlet between two meat pies. Her ",
              );
              if (s.body === 1) {
                text('little');
              }
              text(' snatch has turned reddish and sore, but also sparkling clean after you consider yourself done. ');
              s.pussywear += 5;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                " The girl crosses her legs and holds them tight together, hoping that it'll make it too difficult for you to reach her intimate parts. But it's an easy task with a slippery soap - that enables your fingers to search their way past ",
              );
              show(s.girlnames, '$girlnames');
              html(
                ' buttocks and into her anus without much difficulty. <br><br>' +
                  "But aside from cleaning the girl's tushy, you’re also focusing on her shoulders and breasts that receive a thorough run-thru that leaves no respite to your ",
              );
              show(t.callit, '_callit');
              text("'s integrity. ");
            }
            text(' ');
            if (s.descroll2 >= 4) {
              text(
                ' At first, the girl tries to endure the invasiveness of your slithering hands, but the discomfort builds up and finally overwhelms her, causing ',
              );
              show(s.girlname, '$girlname');
              text(
                ' to squint her legs together and crawl into a passive-defensive position. However, she offers no actual physical resistance, allowing you to continue touching her rigid body unhindered. ',
              );
            }
            text(' ');
            if (s.willpower >= 20 && s.descroll2 === 1) {
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' <strong>WILLPOWER</strong> and <strong>Affection (-3)</strong> toward you have decreased! ');
            }
            text(' ');
            s.pain += 1;
            text(' ');
            s.scarefactor += 1;
            text(' ');
            s.masterlove -= 3;
            text(' ');
            if (s.willpower >= 20 && s.descroll2 === 1) {
              s.willpower -= 1;
            }
            text(' ');
            s.arousal -= 2;
            text(' ');
            s.humiliation += 4;
            text(' ');
            s.stress += 1;
            text(' ');
            s.happiness -= 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              ' Your physical superiority pacifies the girl, who remains compliant as you continue to abuse her in the ',
            );
            if (s.bathroom <= 2) {
              text('shower');
            } else {
              text('bathtub');
            }
            text(
              '. She spreads her legs when you command it, holds her arms up so that you can move unhindered over her dripping nipples, and responds only with shocked gasps as you run your fingers between her butt-cheeks and pussy-lips.  ',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              " She's shockingly surprised but otherwise compliant as you continue to abuse her. The humiliation is extreme - ",
            );
            show(s.girlname, '$girlname');
            text(
              " offers every last piece of decency to her master - you're allowed to stroke the girl’s pussy, finger her anus, and grab her boobs without facing any physical resistance or objections. ",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              ' Except for frequent moans that tell of her discomfort, you’re allowed to continue the molestation of ',
            );
            show(s.girlnames, '$girlnames');
            html(
              ' body unhindered, thanks to your dominant personality. <br><br>' +
                ' The unfortunate girl has to leave all decency behind as you scrub every part of her body clean – her vaginal and anal cavities, her ',
            );
            if (s.body === 1) {
              text('almost non-existent');
            }
            text(' breasts, and all other physical places that you want to explore on your ');
            show(t.callit, '_callit');
            text('. ');
          }
          text(' ');
          if (s.descroll2 >= 4) {
            text(" She's overwhelmed by tremors as her frightened");
            if (s.body <= 2) {
              text(' little');
            }
            html(
              " body has to adapt to the abuse you're putting her through. Your dominance succeeds in pacifying the girl, and you’re free to wallow yourself in her feminine features without resistance.  <br>" +
                '<br>' +
                ' After ten agonizingly long minutes, your hands have touched on every part of her naked body and forced ',
            );
            show(s.girlname, '$girlname');
            text(' to give up all feelings of self-decency. ');
          }
          text(' ');
          if (s.willpower >= 25 || s.skillroll <= 7 || s.skillroll === 69) {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>WILLPOWER (-1)</strong> and <strong>Affection (-4)</strong> toward you have decreased! ');
            s.willpower -= 1;
            text(' ');
          }
          text(' ');
          s.pain += 1;
          text(' ');
          s.masterlove -= 4;
          text(' ');
          s.arousal -= 2;
          text(' ');
          s.humiliation += 6;
          text(' ');
          t.justlow = true;
          text(' ');
        }
        text(' ');
        if (t.justlow !== true) {
          text(' ');
          if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                'Your actions face no resistance – she lets you freely wallow yourself in her feminine features as you move the sponge all over her body.',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'She offers no resistance – in fact, the girl’s obedience is so strong that she’s actually helping you reach deeper into her anal and vaginal cavities by sticking her ass out and spreading her butt-cheeks far apart.',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(' Your ');
              show(t.callit, '_callit');
              text(
                " is very obedient and offers no resistance despite the degrading actions you expose her to. She meets you with total compliance and lifts her arms, spreads her legs apart, and sticks her ass out when you command it. Every cavity of the girl's body is open for your pleasure, and you’re free to squeeze and linger over her most private parts for as long as you want. ",
              );
            }
            text(' ');
            if (s.descroll2 >= 4) {
              text(
                ' You’re met by total compliance. She allows her body to be squeezed and harassed in any way you like, even the private parts, and except surprised moans when your fingers penetrate her anus, ',
              );
              show(s.girlname, '$girlname');
              text(' remains silent and positioned as you’ve commanded her – with her butt sticking out obediently.');
              s.pain += 1;
            }
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
              text(' ');
              s.masterlove -= 1;
              text(' ');
              s.willpower -= 1;
              text(' ');
              s.arousal -= 2;
              text(' ');
            } else {
              text(' ');
              s.arousal += 2;
              text(' ');
            }
            text(' ');
            s.humiliation += 6;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action10 === false) {
        text(' ');
        if (s.bathroom <= 2) {
          text(' ');
          s.pic = 81;
          text(' ');
          if (s.descroll === 1) {
            text('You try to gain ');
            show(s.girlnames, '$girlnames');
            text(' permission to clean her by using a casual tone.');
          }
          text(' ');
          if (s.descroll === 2) {
            text('You pull up behind ');
            show(s.girlname, '$girlname');
            text(' in the shower and place both your hands on her shoulders.');
          }
          text(' ');
          if (s.descroll === 3) {
            text('With hot water streaming down over the two of you, you place your hand on the sides of ');
            show(s.girlnames, '$girlnames');
            text(' ');
            if (s.body === 1) {
              text('little');
            } else {
              text('naked');
            }
            text(' belly and ask:');
          }
          text(' ');
        }
        text(' ');
        if (s.bathroom >= 3) {
          text(' ');
          s.pic = 82;
          text(' ');
          if (s.descroll === 1) {
            text('By using a casual tone, you try to gain ');
            show(s.girlnames, '$girlnames');
            text(' permission to clean her.');
          }
          text(' ');
          if (s.descroll === 2) {
            text('You move over to ');
            show(s.girlnames, '$girlnames');
            text(' side in the bathtub and start rubbing her shoulders while asking:');
          }
          text(' ');
          if (s.descroll === 3) {
            text('You move up beside ');
            show(s.girlname, '$girlname');
            text(' in the bathtub and pull back a tangle of wet hair that’s fallen over her eyes.');
          }
          text(' ');
        }
        html('<br><br><b>You:</b> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text('You want me to rub your back and clean you up?');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('You want a massage? I could use the sponge on your back.');
          }
          text(' ');
          if (s.descroll3 === 3) {
            if (s.age >= 20 && s.masterage <= 30) {
              text('Let me give you a nice massage with the sponge! You’re gonna like it. I promise.');
            } else {
              text('You want me to give your little body a good run-thru with the sponge? ');
            }
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('What do you say if I’d use the sponge on you? Come here.');
          }
          text(' ');
          if (s.descroll3 === 5) {
            if (s.body >= 2) {
              text("You want me to scrub your back? I think you'll feel great. Turn around.");
            } else {
              text(
                'Young ladies like you need to be clean. Let me rub your body with the sponge. Come on. Turn around (smile).',
              );
            }
          }
          text(' ');
        });
        html('<br><br>');
        s.chance += 20;
        if (s.chance <= 0 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (s.descroll === 1) {
            text('At first, ');
            show(s.girlname, '$girlname');
            text(
              ' doesn’t answer back, creating an awkward silence that makes the atmosphere even more tense than before. Finally, she responds:',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            show(s.girlname, '$girlname');
            text(' lets out an awkward sigh before rejecting your proposal:');
          }
          text(' ');
          if (s.descroll === 3) {
            text('Despite your apparent kindness, ');
            show(s.girlname, '$girlname');
            text(' rejects the offer by saying:');
          }
          html('<br><br>');
          if (s.masterlove <= 19) {
            text(' ');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('Nah, I don’t think I want you to touch me. Let’s just get this ');
                if (s.bathroom <= 2) {
                  text('shower');
                } else {
                  text('bath');
                }
                text(' over with ');
                if (s.daycount >= 40 && s.daycount <= 190) {
                  text('and move on with the day');
                } else {
                  text('and go to bed');
                }
                text('.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('I… No, I don’t really feel comfortable with you touching me.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'I don’t think so! I don’t really like you and I don’t actually know why I agreed to this. You’re not gonna touch me!',
                );
              }
              text(' ');
              if (s.descroll2 >= 4) {
                text(' ');
                if (s.body >= 2) {
                  text('I prefer not. I hope you understand that.');
                } else {
                  text(
                    "No, I don’t want you to touch my body… I'm too young for you and I don’t want this to lead to something unpleasant…",
                  );
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.masterlove >= 20) {
            text(' ');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('I’m… No, I’m not comfortable with that. Sorry… Just let me do it myself.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('No, I’m too mentally tense to be intimate right now… Sorry, I’ll do it myself.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.body >= 2) {
                  text(
                    'No, I’m not in the mood for anything that’s even remotely intimate. I hope you’re not offended.',
                  );
                } else {
                  text('Nah, I don’t want you to touch me. Please. I… I just want this moment for me, okay?');
                }
              }
              text(' ');
              if (s.descroll2 >= 4) {
                text('I don’t want to offend you - thanks for the offer, but I think I’ll pass.');
              }
              text(' ');
            });
            text(' ');
          }
          html('<br><br>');
          show(s.girlname, '$girlname');
          html(
            " won’t let you touch her. The girl's <strong>Affection</strong>" +
              ' toward you remains unchanged thanks to your casual tone and show of respect. ',
          );
        }
        text(' ');
        if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (t.catspec !== true) {
            text(' ');
            if (s.descroll2 === 1) {
              html('The girl smiles back and allows you to clean her. <br><br>');
              show(s.girlname, '$girlname');
              text(
                ' seems relaxed and moans from pleasure as you knead her tense back and stroke her neck with your compassionate touch. This was a great idea! ',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'The girl becomes genuinely happy and allows you to move your hands all over her upper body. A series of moans tell you that she’s liking it and you’re pleased by having a ',
              );
              if (s.masterlove <= 49) {
                text('temporary');
              }
              text(' bond of intimacy right there in the ');
              if (s.bathroom <= 2) {
                text('shower cabin');
              } else {
                text('bathtub');
              }
              text(' together with your ');
              show(t.callit, '_callit');
              text('.');
              s.arousal += 1;
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('The girl welcomes your proposal by sticking her shoulders out and waiting for you to begin. ');
              show(s.girlname, '$girlname');
              text(
                ' actually becomes turned on when your hands start kneading her body – she’s moaning and crying from relieving pleasure, as her tense back loosens up by your touch.',
              );
              s.arousal += 1;
              text(' ');
            }
            text(' ');
            if (s.descroll2 >= 4) {
              text('The girl welcomes your proposal and allows you to freely knead her ');
              if (s.body <= 2) {
                text('little');
              }
              html(
                ' body – even if you try not to get too far down with the sponge, at least not yet. <br><br>' +
                  'It’s hard to resist the urge to just force yourself over her right there in the ',
              );
              if (s.bathroom <= 2) {
                text('shower');
              } else {
                text('bathtub');
              }
              text(', as you run your hands over ');
              show(s.girlnames, '$girlnames');
              text(' body. Feeling the girl’s feminine features is overwhelmingly arousing.');
            }
            s.masterlove += 1;
            s.arousal += 1;
            s.happiness += 2;
            s.health += 2;
            s.tempstamina += 3;
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Health (+2)</strong> and <strong>Stamina (+3)</strong> have increased! ');
          } else {
            text(' ');
            if (s.descroll2 <= 2) {
              text(
                "The young woman allows you to clean her but she remains stiff and uneasy during the entire act, clearly showing that she's doing it out of servitude and not from any genuine arousal.",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "The woman lets you rub her back and lower body clean. There's no genuine arousal, however, and she remains stiff and silent during the entire act.",
              );
            }
            text(' ');
            if (s.descroll2 >= 4) {
              text(
                "The woman doesn’t object to you touching her – she's taking her obligations toward you quite seriously – but there's no hint of genuine arousal coming from her as you rub her naked body with the sponge.",
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              'The girl responds with apparent obedience and spreads her legs far apart. After scrubbing her delicate areas for a few minutes, you continue up to her boobs, and she shows no hesitation as she lifts her arms up all the way and gives you full access to her upper body as well.',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'The girl transforms into an accessible fuck-doll by spreading her legs and arms far apart, giving you access to every crevasse of her ',
            );
            if (s.age <= 19) {
              text('teenage');
            }
            text(
              ' body. She moans from either true or faked arousal as you slide the sponge between her pussy and anus, and she responds immediately when you command the girl to move into a new position.',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'The girl accepts without any objections – either out of fear or submissive arousal. You scrape her body with the raspy sponge and make every delicate area sparkling clean.  ',
            );
          }
          text(' ');
          if (s.descroll2 >= 4) {
            html('The girl gives you a submissive response: <br><div class="tex10px"><br></div>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text('Well of course, ');
                show(s.callname, '$callname');
                text(', if you want to clean my body, then you should just do it. Make my ');
                if (s.body <= 2) {
                  text('little');
                }
                text(' pussy fresh and clean. Like you want it.');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('Master is very kind if he wants to make his ');
                if (s.body === 1) {
                  text('little');
                }
                text(' slave clean and more acceptable. ');
                if (s.event4 === false) {
                  text("I could clean your cock with my mouth after you're done, if ");
                  show(s.callname, '$callname');
                  text(' wishes');
                } else {
                  text(
                    'I still have the taste of your cock in my mouth, so perhaps my filthy tongue needs an extra cleaning too',
                  );
                }
                text('.');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('I’m really grateful that you want to clean me, ');
                show(s.callname, '$callname');
                text('. Make sure you take pleasure in my body while doing it.');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Of course, ');
                show(s.callname, '$callname');
                text('. How kind of you.');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('Thanks, ');
                show(s.callname, '$callname');
                text('. I know my body needs to be clean and ready. Ready to pleasure you in any way.');
              }
              text(' ');
            });
            html(
              '<br><div class="tex10px"><br></div>' +
                ' She opens completely and allows you to squeeze and feel all her bodily cavities. You move your fingers gently in and out of her pussy and plow through the girl’s anus several times, just to make sure she’s clean and ready for whatever you have in store for her later during the evening.  <br>' +
                '<div class="tex10px"><br></div> And she doesn’t even flinch, despite the humiliating ordeal. ',
            );
            show(s.girlnames, '$girlnames');
            text(' obviously ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
              text('accepting whatever act you want to perform on her');
            } else {
              text(' excited about someone taking their liberties with her like this');
            }
            text('.  ');
          }
          s.health += 2;
          s.tempstamina += 3;
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Health (+2)</strong> and <strong>Stamina (+3)</strong> have increased! ');
        }
        text(' ');
      }
      text(' ');
      s.action2 = false;
      text(' ');
    }
    text(' ');
    if (s.action3 === true) {
      text(' ');
      if (s.bathroom <= 2) {
        text(' ');
        s.pic = 81;
        html(
          ' <b><em>' +
            'You’re not able to start a longer conversation inside a shower cabin. This feature is only enabled when taking baths.</em>' +
            '</b> ',
        );
      }
      text(' ');
      if (s.bathroom >= 3) {
        text(' ');
        addmins(18);
        text(' ');
        s.daycount += 3;
        text(' ');
        if (s.action10 === true) {
          text(' ');
          s.pic = 82;
          text(' You start a random conversation with ');
          show(s.girlname, '$girlname');
          html(
            ', where you try to sound lewd and demeaning in an attempt to make her more obedient.<br><br>' +
              ' After fifteen minutes, you conclude the discussion by saying: <br><br><b>You:</b> ',
          );
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text(
                'I’ve told this story so many times to so many different people, but it’s a fantastic example of what might happen if a servant tries to challenge the system. The poor girl is still sucking cock at Dockgrave tavern from what I’ve heard – and she’s been doin’ it for over five years. Imagine how many gallons of spunk she’s had to swallow! ',
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                'I’ll say it again – it’s a general fact that whipping a servant for the sake of whipping might be the best way to subjugate a disobedient girl. To get her accustomed to the feeling of pain. That’ll also make her do wonderful things for her master, by constantly pushing the limit of what her body can endure.',
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              text(
                'Well, everyone needs to hear it – it’s a good lesson… To please and to serve those above you is nature’s law. For a ',
              );
              if (s.body <= 2) {
                text('young');
              }
              text(
                ' girl like you to offer her body to me, to her master, is as natural as a paid mercenary to fire at what I command him to fire at. ',
              );
            }
            text(' ');
            if (s.descroll3 >= 4) {
              text(
                'I know it’s something people discuss, but I find it really interesting. And I stand by my own opinion, that’s backed up by science – a girl that’s on a 100% cum-diet is not only healthy and lean, but also more mentally fresh and compliant. It’ll take over 30 blowjobs a day for her to get the nutrition she needs. But still! Interesting! What do you say about that?',
              );
            }
            text(' ');
          });
          html('<br><br>');
          if (
            s.chance <= 0 &&
            s.willpower >= 1 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 59 &&
            s.happiness >= 10
          ) {
            text(' ');
            if (s.descroll === 1) {
              text('You appall ');
              show(s.girlname, '$girlname');
              text(' with your sick choice of conversation. ');
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                'Contrary to your hopes on successfully dominating the girl, your topic of conversation has appalled and upset her.',
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text('You’ve only made ');
              show(s.girlname, '$girlname');
              text(' upset and appalled and fail to get her more into your sway by your sick choice of conversation.');
            }
            html('<br><br>');
            if (s.willpower >= 60) {
              s.descroll3 -= 1;
            }
            if (s.willpower >= 40) {
              s.descroll3 -= 1;
            }
            if (s.willpower <= 39) {
              s.descroll3 += 1;
            }
            if (s.willpower <= 9) {
              s.descroll3 += 1;
            }
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 <= 1) {
                text('That’s just sick. What kind of person are you? You can’t be serious, talking like that.');
              }
              text(' ');
              if (s.descroll3 === 2) {
                if (s.age <= 19) {
                  text(
                    'It’s not healthy to gloat in such perverted situations. It’s just sick! To treat someone like that…',
                  );
                } else {
                  text('Eeew… You speak like some… sick old guy… I don’t know what to say.');
                }
              }
              text(' ');
              if (s.descroll3 === 3) {
                if (s.age <= 18) {
                  text('That’s just disgusting. I don’t wanna hear more, please.');
                } else {
                  text('Stop it. I don’t wanna hear about it.');
                }
              }
              text(' ');
              if (s.descroll3 === 4) {
                if (s.age >= 18) {
                  text('Are you serious? I hope you’re not gloating over such matters. It’s not right.');
                } else {
                  text(
                    "You scare me… Are you talking about…? Are you talking about me? Please, I'm just a young girl! ",
                  );
                }
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("That's just…. just wrong. It makes me sick hearing you talk in that way. ");
                if (s.willpower >= 20) {
                  text("You're an expert at making people dislike you!");
                }
              }
              text(' ');
              if (s.descroll3 >= 6) {
                text("You're… You're scaring me… Please, don’t speak like that.");
              }
              text(' ');
            });
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Affection (-2)</strong> toward you has decreased! ');
            s.scarefactor += 1;
            text(' ');
            s.arousal -= 2;
            text(' ');
            s.humiliation += 1;
            text(' ');
            s.masterlove -= 2;
            text(' ');
            s.defcount += 1;
            text(' ');
          }
          text(' ');
          if (
            s.chance >= 1 &&
            s.willpower >= 1 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
            s.happiness >= 10
          ) {
            text(' ');
            if (s.descroll === 1) {
              show(s.girlname, '$girlname');
              text(
                ' turns silent for almost a minute. Her face is red from awkwardness and fear – it’s obvious that you’ve affected the girl in some way.',
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text(' Your choice of conversation has disgusted ');
              show(s.girlname, '$girlname');
              text(
                " - but the subject touches her profoundly and causes an overwhelming sensation of fear of what might happen if she'd get on the wrong side with her master. ",
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text('You’ve managed to affect ');
              show(s.girlname, '$girlname');
              text(
                " – she turns uncomfortable as she moves around in the bathtub, and it’s obvious that she's struggling to find a good response to your statement.",
              );
            }
            html('<br><br>');
            if (s.willpower >= 60) {
              s.descroll3 -= 1;
            }
            if (s.willpower >= 40) {
              s.descroll3 -= 1;
            }
            if (s.willpower <= 39) {
              s.descroll3 += 1;
            }
            if (s.willpower <= 19) {
              s.descroll3 += 1;
            }
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 <= 1) {
                text('I guess I… I don’t know what to say. It just sounds so wrong.');
              }
              text(' ');
              if (s.descroll3 === 2) {
                if (s.willpower >= 20) {
                  text('It’s repulsive…');
                } else {
                  text('I… I don’t know what to say (shivering voice).');
                }
                text(' It sounds so… depraved…');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('I… I don’t know what to say. It sounds horrible.');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text(
                  'I don’t wanna be that girl. I don’t wanna end up in that situation. But… But now I’m here, with you. And I hope you’ll treat me with respect. I deserve that!',
                );
              }
              text(' ');
              if (s.descroll3 >= 5) {
                text(
                  '(Sobbing) I… I don’t wanna upset you. Please, just… just give me a chance to prove myself. I’ll do good. I swear.',
                );
              }
              text(' ');
            });
            text(' ');
            if (s.skillroll <= 7 && s.willpower >= 20) {
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' <strong>WILLPOWER (-2)</strong> has decreased! ');
              s.willpower -= 2;
              text(' ');
            }
            text(' ');
            s.arousal -= 1;
            text(' ');
            s.humiliation += 3;
            text(' ');
            s.masterlove -= 1;
            text(' ');
            s.happiness -= 1;
            text(' ');
            s.happiness -= 3;
            text(' ');
            s.kind -= 1;
            text(' ');
          }
          text(' ');
          if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 60) {
            text(' ');
            show(s.girlname, '$girlname');
            html(' is an obedient sex slave and responds in just the way you thought she would: <br><br>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text('Your words are my law, ');
                show(s.callname, '$callname');
                text('. I will listen and learn. My body is yours to do with as you please. But we already know that.');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('Thank you for your wisdom, ');
                show(s.callname, '$callname');
                text('. I’m happy you want to educate me in the ways of a servant, and what her duties are.');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Thank… Thank you ');
                show(s.callname, '$callname');
                text(' for telling me. I’ll listen and learn.');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Interesting. ');
                if (s.body >= 2) {
                  text('I hope you think that I’m a good little cunt, ');
                  show(s.callname, '$callname');
                  text(". I'd be happy to be on a cum diet. ");
                  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
                    text('It… would… be… an honor…');
                  }
                } else {
                  text(
                    "I hope my little body is pleasing enough for you. Even if I'm still very young… I hope… I hope you're satisfied with my efforts.",
                  );
                }
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('Whatever you decide to do with me, ');
                show(s.callname, '$callname');
                text(', I’ll obey and be a good little girl. You know that.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.happiness <= 9 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 59 && s.willpower >= 1) {
            html(
              ' <b><em>' +
                'The girl is too depressed to give you any comments or even respond to the conversation. She remains catatonic during your demeaning stream of words.</em>' +
                '</b>  ',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.action10 === false) {
          text(' ');
          s.pic = 82;
          text(
            ' You start a random conversation in the bathtub and try to be as entertaining as you possibly can – hoping that ',
          );
          show(s.girlnames, '$girlnames');
          html(
            ' opinion of you will improve as a result. After ten minutes of talking, mostly from your side, you conclude the conversation by saying: <br>' +
              '<br><b>You:</b> ',
          );
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text(
                'Whoa! I don’t know any more jokes. I’ve exhausted myself! But now you know what to do if you run into a silver dragon!',
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                'Phew! That’s it, I don’t know any more jokes. I’m exhausted. But now you know what to do if you ever find yourself in the Kingdom of David!',
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              if (s.kitchen <= 2) {
                text(
                  "I’ve been talking about it for ages, but we really need to get a fancy kitchen in here so that we don't create a scandal for any prominent guests. And it will be much more convenient for you to work in such an environment – with washing machines, fancy lightning, and other cool stuff.",
                );
              } else {
                text(
                  'But I’m really satisfied with our kitchen. That’s something to be proud about! And I guess you agree with me, using all the high-tech stuff and getting the meals ready in no-time. Really convenient!',
                );
              }
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(
                'Yeah, doing an expedition run northward is always profitable if you hunt for some pelts along the way. Snakeskin is especially sought after down here in the city. I’ve heard that up in the Mastersphere they dress their slaves in snakeskin bikinis and other strange creations. How odd!',
              );
            }
            text(' ');
            if (s.descroll3 === 5) {
              text(
                " I’ve told people this I don't know many times but it’s a good lesson in the correct tactics in combat. For the best outcome when facing off against enemies, you have to have at least three people. At least!",
              );
            }
            text(' ');
          });
          html('<br><br>');
          if (s.chance >= 1 && s.happiness >= 10) {
            text(' ');
            if (s.descroll === 1) {
              show(s.girlname, '$girlname');
              text(
                ' has involved herself in the conversation and the two of you share a pleasurable fifteen minutes together in the bathtub. She responds to your last words by saying:',
              );
            }
            text(' ');
            if (s.descroll === 2) {
              show(s.girlname, '$girlname');
              text(
                ' laughs and responds with genuine interest on several occasions during the conversation. The two of you share a pleasurable moment together that strengthens your bond.',
              );
            }
            text(' ');
            if (s.descroll === 3) {
              show(s.girlname, '$girlname');
              text(
                ' has responded with unfeigned interest and made several witty comments during your conversation. You’ve shared a great moment together that has strengthened your bond to a small degree.',
              );
            }
            text(' ');
            if (s.girlid <= 500) {
              t.bathtalk = true;
              html('<br><br>');
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(': ');
              });
              el('em', {}, () => {
                text(' ');
                include('SlaveSay');
                text(' ');
              });
              text(' ');
            }
            html('<br><br>');
            if (s.scarefactor >= 2 || s.masterlove <= 14) {
              text(' There’s still a lingering sense of uneasiness between the two of you, however, despite ');
              show(s.girlnames, '$girlnames');
              html(' casual response. She hasn’t forgotten your recent cruelty toward her. <br><br>');
            }
            text(' ');
            if (s.scarefactor >= 2 || s.masterlove <= 14) {
              text('Despite this, ');
            }
            show(s.girlnames, '$girlnames');
            html(' <strong>Happiness</strong> ');
            if (s.masterlove <= 69) {
              html('and <strong>Affection</strong> for you');
              t.both = true;
            }
            text(' ');
            if (t.both === true) {
              text('have');
            } else {
              text('has');
            }
            text(' increased! ');
            if (s.masterlove <= 69) {
              s.masterlove += 2;
            }
            text(' ');
            s.stress -= 2;
            text(' ');
            s.happiness += 1;
            text(' ');
          }
          text(' ');
          if (s.chance <= 0 && s.willpower >= 1 && s.happiness >= 10) {
            text(' ');
            if (s.descroll === 1) {
              text(
                ' Your conversation fails to create any sincere laughs or comments from the girl, who repeatedly needs to hide her yawns during the 20-minute tirade of uninterested gossip. ',
              );
            }
            text(' ');
            if (s.descroll === 2) {
              show(s.girlname, '$girlname');
              text(
                ' remains almost completely silent during the conversation. You’ve also noticed how her mind frequently wanders off, and that she’s unaware of what you’re actually talking about when you ask her a question. ',
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text('There’s no sincere response at all from ');
              show(s.girlname, '$girlname');
              text(", who fails to appreciate or understand what you're talking about.");
            }
            text(' ');
          }
          text(' ');
          if (s.chance <= 0 && s.willpower <= 0) {
            text(' ');
            if (s.descroll === 1) {
              show(s.girlname, '$girlname');
              text(
                ' laughs and answers back with an intensiveness that’s almost too much. It’s obvious that she’s not genuinely taken by your conversation; instead just responding like an obedient ',
              );
              if (s.age <= 19) {
                text('little');
              }
              text(' girl should do to socially please her master.');
            }
            text(' ');
            if (s.descroll === 2) {
              text(' ');
              show(s.girlname, '$girlname');
              text(
                ' is pleasing and gives you several compliments and much appreciative response. But it’s a bit too much. You suspect that she’s doing it just to please you, and any signs that she’s genuinely interested in your conversation remains buried under her adamant sense of duty. ',
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text(' ');
              show(s.girlname, '$girlname');
              html(
                ' responds with laughs that are unmistakably feigned. She’s showing her entire row of teeth and sits with her back straight and her ass bent outward, just like an obedient fuck-doll. <br>' +
                  '<br>' +
                  "She's fully aware that you own her body, but it’s still hard to reach the girl’s personal mind and please her in a genuine way.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.happiness <= 9 && s.willpower >= 1) {
            text(' ');
            show(s.girlname, '$girlname');
            text(
              ' is too depressed to give you any response back. She’s borderline catatonic and has probably not listened to a word you’ve said. ',
            );
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
      s.action3 = false;
      text(' ');
    }
    text('  ');
    if (s.action4 === true) {
      text(' ');
      s.skillroll = random(1, 100);
      text(' ');
      s.chance = s.likeoral;
      text(' ');
      s.chance -= s.skillroll;
      text('  ');
      if (t.npc !== undefined && t.npc.raanaVeraKestrel === true && t.npc.raanaEvilBitch === true) {
        text(' ');
        if (s.masterwill < t.npc.willpower) {
          text(' ');
          s.chance -= 100;
          text(' ');
        } else if (s.masterwill < t.npc.willpower + 40) {
          text(' ');
          s.chance -= 30;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      t.oral = true;
      text('  ');
      if (s.action10 === true) {
        text(' ');
        t.mani = true;
        text(' ');
        delete t.oral;
        text(' ');
        include('MainThreatEngine');
        text(' ');
        if (s.manipulate >= 60) {
          s.chance += 10;
        }
        text(' ');
        if (s.manipulate >= 80) {
          s.chance += 15;
        }
        text(' ');
        s.chance += s.afraid;
        text(' ');
        if (s.afraid >= 10) {
          s.chance += 20;
        }
        text(' ');
        if (s.afraid >= 10 && s.willpower <= 19) {
          s.chance += 40;
        }
        text(' ');
        if (s.afraid >= 20) {
          s.chance += 20;
        }
        text(' ');
        if (s.afraid >= 30) {
          s.chance += 50;
        }
        text(' ');
      }
      text(' ');
      if (s.happiness <= 9) {
        s.chance -= 3;
      }
      text(' ');
      if (s.masterlove <= 19) {
        s.chance -= 25;
      }
      text(' ');
      if (s.masterlove <= 29) {
        s.chance -= 15;
      }
      text(' ');
      if (s.afraid >= 8) {
        s.chance += 20;
      }
      text(' ');
      if (s.masterlove >= 40) {
        s.chance += 5;
      }
      text(' ');
      if (s.masterlove >= 60) {
        s.chance += 15;
      }
      text(' ');
      if (s.masterlove >= 80) {
        s.chance += 25;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 10) {
        s.chance += 15;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30) {
        s.chance += 25;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 50) {
        s.chance += 65;
      }
      text(' ');
      if (s.arousal <= -5) {
        s.chance -= 15;
      }
      text(' ');
      if (s.arousal <= -3) {
        s.chance -= 15;
      }
      text(' ');
      if (s.arousal <= -1) {
        s.chance -= 15;
      }
      text(' ');
      if (s.arousal >= 1) {
        s.chance += 15;
      }
      text(' ');
      if (s.arousal >= 3) {
        s.chance += 15;
      }
      text(' ');
      if (s.arousal >= 5) {
        s.chance += 15;
      }
      text(' ');
      if (s.arousal >= 7) {
        s.chance += 15;
      }
      text(' ');
      if (t.cumaddict === true) {
        text(' ');
        s.chance += 60;
        text(' ');
        if (t.npc.traitaddictgood <= 0) {
          s.chance += t.npc.traitaddictstr;
        }
        text(' ');
      }
      text(' ');
      if (s.masterage >= 46 && s.age <= 19) {
        s.chance -= 10;
      }
      text(' ');
      if (
        s.masterlove >= 20 &&
        s.girlid === 13 &&
        s.scarefactor <= 2 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
        s.action >= 3 &&
        s.masterlove <= 74 &&
        s.action10 === false
      ) {
        s.chance = random(5, 56);
        t.catspec = true;
      }
      text(' ');
      if (s.action10 === false) {
        html(' <b>You:</b> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text('You’d know what would make me a happy man? Your nice little mouth going down on me…');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('I feel really clean, but I could be a lot cleaner. What do you say (wink)?');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('You know what would make my day? Your beautiful lips wrapped around my shaft. (smile)');
          }
          text(' ');
          if (s.descroll3 === 4) {
            if (s.masterage >= 46) {
              text('I know I’m an old guy');
              if (s.age <= 19) {
                text(', and you’re just a teenager');
              }
              text(', but I would love it if you’d wrap those cute little lips around my cock. What do you say?');
            } else {
              text('You know what would make my day? A nice, wet blowjob. What do you say? You’d do that for me?');
            }
          }
          text(' ');
          if (s.descroll3 === 5) {
            text('Those young lips of yours are really something. Wanna put them to use and make me happy?');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.chance >= 1) {
          s.pic = 85;
        } else {
          s.pic = 81;
        }
        if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
          text(' ');
          s.action5b = true;
          text(' ');
          include('Success');
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.catspec !== true) {
              text(' ');
              if (s.masterlove >= 10 && s.scarefactor <= 1) {
                text(' ');
                if (s.descroll === 1) {
                  text('Well… sure, why not? ');
                  if (t.cumaddict === true) {
                    text("(Craving voice) I'll blow you, and take your load in my mouth.");
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll === 2) {
                  text('(Smile) Okay, I’ll do it. A quick one, okay?');
                }
                text(' ');
                if (s.descroll === 3) {
                  text('I actually had the same thought! (smiling) ');
                  if (t.cumaddict === true) {
                    text('I actually feel in desperate need of some cum right now.');
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text("Well.. Okay, I'll do it. But don’t try anything stupid. ");
                  if (t.cumaddict === true) {
                    text(
                      "(Craving) Can you… cum in my mouth when you're done? That would, in some strange way, make me happy.",
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll === 2) {
                  text("I don’t think you deserve it, but I'll do it out of duty. ");
                  if (t.cumaddict === true) {
                    text('(Craving voice) And because I need your cum…');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll === 3) {
                  text("Well, a quick one then. Just because I'm nice. And please, ");
                  if (t.cumaddict === true) {
                    text("I… I would appreciate if you'd allow me to swallow. I feel… that would make me happy.");
                  } else {
                    text('don’t cum in my mouth, okay?');
                  }
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll === 1) {
                text(
                  'Yes. Of course. I know my duties. Even if I believe the water here is sufficient to clean your genital area.',
                );
              }
              text(' ');
              if (s.descroll === 2) {
                text('Ehm, okay. I have a rather busy mouth it seems.');
              }
              text(' ');
              if (s.descroll === 3) {
                text("Yeah, sure. I'll get down on my knees. Let me just… Catch my breath, okay.");
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br>');
          if (s.bathroom <= 2) {
            text(' ');
            if (s.descroll3 === 1) {
              text('With water streaming over her ');
              if (s.body === 1) {
                text('petite');
              }
              text(' body, ');
              show(s.girlname, '$girlname');
              text(' goes down on her knees and takes your cock in her mouth with surprising quickness. ');
            }
            text(' ');
            if (s.descroll3 === 2) {
              show(s.girlname, '$girlname');
              text(
                ' wiggles her ass as she goes down on her knees right in front of you. She works your ball-sack and pulls your hardon for a couple of seconds before inserting the shaft in her mouth.',
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('While kneeling in front of you, ');
              show(s.girlname, '$girlname');
              text(
                ' begins to kiss and taste the tip of your penis before she decides to insert the shaft in her mouth and wrap her lips around it.',
              );
            }
            text(' ');
            if (s.descroll3 === 4) {
              show(s.girlname, '$girlname');
              text(
                ' begins her oral act by kissing your lips and stroking your hardon against her belly. Then, she moves herself downward, kissing your chest, stomach, and thighs along the way to her rock-hard goal, that you’re almost forcing inside her mouth as the playful teasing becomes close to unbearable.',
              );
            }
            text(' ');
            if (s.descroll3 === 5) {
              show(s.girlname, '$girlname');
              text(
                ' grabs your thighs and starts the act by kissing the underside of your shaft, before taking a tour down with her tongue to your balls. You’re overwhelmed by a wave of lust when the girl’s mouth finally swallows your shaft and slides it down to the back of her throat.',
              );
            }
            text(' ');
            if (s.masterfilth <= 9) {
              html('<br><br>Amassed filth and dried pussy-juice still lingers behind your foreskin, despite the ');
              if (s.bathroom <= 2) {
                text('shower');
              } else {
                text('bath');
              }
              text(
                " you're currently having. This is brought to your attention when the girl frowns over the unexpectedly salty taste.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.bathroom >= 3) {
            text(' ');
            s.pic = 84;
            text(' ');
            if (s.descroll3 === 1) {
              text('After you’ve raised your hips to the surface of the water, ');
              show(s.girlname, '$girlname');
              text(
                ' begins to tug at your cock with playful bites and kisses. The girl takes the upper half of your shaft inside her mouth and starts pounding it with her tongue two minutes later.',
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              show(s.girlname, '$girlname');
              text(
                ' chokes on a mouthful of dirty water, despite your effort to raise your hips upward a bit so that she’s not forced to go under the surface. The coughing leaves a tendril of saliva that smears the head of your penis and makes it easier for the girl to push it inside to the back of her throat.',
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              show(s.girlname, '$girlname');
              text(
                ' moves over to your side, where you’ve placed yourself on a bench inside the bathtub, and starts her oral act by overwhelming your hardon with playful kisses. After amassing a large amount of saliva in her mouth, the two of you work the throbbing shaft into the back of her throat with a simultaneous push. The over-hurried penetration causes a disruption of panicked coughs, but it doesn’t stop her from initiating the blowjob.',
              );
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(
                ' The young girl moves over to your side, straddles her legs over your cock, and begins to satiate your face with a myriad of playful kisses. Her mouth works itself down over your chest, slowly and carefully, until it finally arrives at your groin, where it envelops your cock. ',
              );
            }
            text(' ');
            if (s.descroll3 === 5) {
              text(' You place yourself on a bench inside the bathtub and motion at ');
              show(s.girlname, '$girlname');
              text(
                " to begin the act she’s agreed to do. And it’s obviously something that she’ll undertake with genuine effort - her suggestive crawl through the swirling water, before welcoming your hardon with her mouth, is incredibly arousing to watch and dramatically shortens the time it'll take for you to ejaculate. ",
              );
            }
            text(' ');
          }
          text(' ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0 && s.willpower >= 10 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
          text(' ');
          include('Fail');
          html('<br><br>');
          if (s.descroll === 1) {
            show(s.girlname, '$girlname');
            text(
              ' meets your suggestion of oral intimacy with an awkward silence. She crawls into a stiffness that’s impossible to break through and you realize that her mouth will not go down on you anytime soon.',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            show(s.girlname, '$girlname');
            text(' ');
            if (s.bathroom <= 2) {
              text('takes a few steps back');
            } else {
              text('leans herself away from you, grabs the sides of the bathtub,');
            }
            text(' and gives you an awkward look. It’s obvious that she’s not interested in your suggestion.');
          }
          text(' ');
          if (s.descroll === 3) {
            show(s.girlname, '$girlname');
            text(
              ' shows no interest in your suggestion – she doesn’t even respond at first, creating an awkward silence that kills all chances of an intimate act happening anytime soon. ',
            );
            if (s.masterage >= 46 && s.body <= 2) {
              text(
                'It might be because of your difference in age. You should probably be satisfied that you, an old man, has succeeded in luring a teenage girl into the shower – and going further without first making her an obedient slave is probably close to impossible.',
              );
            }
          }
          html('<br><br>');
          if (s.willpower >= 40) {
            s.descroll2 -= 1;
          }
          if (s.willpower <= 39) {
            s.descroll2 += 1;
          }
          if (s.willpower <= 19) {
            s.descroll2 += 1;
          }
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 <= 1) {
              text('That’s just disgusting. I think I’m done now. I’m gonna leave you here alone. ');
              s.scarefactor += 1;
              s.nooralday = true;
              s.refuseshower = true;
              s.masterlove -= 1;
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Ehm… No. I’m not interested. You have to respect that.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('No, I’m not gonna do it. Let’s just clean ourselves and get out, okay?');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('No way, I’m not doing that to you. I’m really not in the mood. Please respect that.');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              if (s.body >= 2) {
                text('No… Sorry. I’m not in the mood right now. I hope you can respect that.');
              } else {
                text("That's just sick! You're so much older than me. I won't do it, okay?");
              }
            }
            text(' ');
          });
          html('<br><br>');
        }
        text(' ');
      }
      text(' ');
      if (s.action10 === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You pull ');
          show(s.girlname, '$girlname');
          text(' toward you and utter dominantly:');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You take a firm hold around ');
          show(s.girlnames, '$girlnames');
          text(' neck and say:');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You give ');
          show(s.girlname, '$girlname');
          text(' a confident glare and say:');
        }
        html('<br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text('Your little lips are gonna taste my cock. Get down and suck it, girl!');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('I want your tushy sticking out while you’re cleaning my cock with your tongue. Start working, ');
            if (s.body === 1) {
              text('little lady');
            } else {
              show(t.callit, '_callit');
            }
            text('!');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('Cleaning my cock is the most important job you have - and you’re gonna do it with your tongue. ');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text("It's time for this ");
            if (s.age <= 19) {
              text('little cutie');
            } else {
              text('little lady');
            }
            text(
              ' to wrap those lips around my shaft. Make me really clean now and you might get rewarded with more than just my cum.',
            );
          }
          text(' ');
          if (s.descroll3 === 5) {
            text('(Smile) I want to feel your warm ');
            if (s.body === 1) {
              text('little');
            }
            text(' mouth wrapped around my cock. Get down and start blowing me.');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.chance >= 1) {
          s.pic = 84;
        }
        if (s.chance >= 1 && s.willpower >= 10 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
          text(' ');
          s.action5b = true;
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              " Your dominance is too much for the girl to handle. She turns stiff and uneasy but realizes that she's under your control. <br>" +
              '<br>',
          );
          if (s.bathroom <= 2) {
            text(' ');
            s.pic = 85;
            text(' ');
            if (s.descroll3 === 1) {
              text('You have no trouble pushing ');
              show(s.girlname, '$girlname');
              text(
                ' down on her knees as she’s already accepted and come to terms with what is about to happen. She hesitates for a few seconds, forcing you to guide your cock into the girl’s mouth in order for her to start.',
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('You force your pacified ');
              show(t.callit, '_callit');
              text(
                ' down on her knees and observe how she grows more and more terrified by the realization of what’s coming up next. Despite this, she begins to kiss your shaft obediently, and inserts it in her mouth after less than 30 seconds. ',
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('An abusive scene then unfolds. ');
              show(s.girlname, '$girlname');
              text(
                ' tries to find her balance on the slippery floor after you’ve pushed her down, and you’re holding your penis shoved into her face for almost a minute before you finally feel her throat clamping itself around the head of your penis.',
              );
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('The ordeal becomes exactly what ');
              show(s.girlname, '$girlname');
              html(
                ' feared – you push her down on the floor and start fucking her orally with your manhood, causing the girl to moan from discomfort and panic. <br>' +
                  '<br>After skull-fucking her for over two minutes, you leave it to ',
              );
              show(s.girlname, '$girlname');
              text(' to continue her duties with her wet mouth.');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('After groping ');
              show(s.girlnames, '$girlnames');
              text(
                ' pussy and ass, like if the insight of what she’s about to perform wasn’t enough to lower her spirits, you push the girl down on her knees and force your penis right into her face. She tries to start her oral duties but your sexual dominance and ',
              );
              show(s.girlnames, '$girlnames');
              html(
                ' more delicate approach prolongs the initiation with several minutes.<br><br>' +
                  ' You have to grab her head and push yourself inside before you’re finally able to feel the girl’s tongue wrapping itself around your shaft.',
              );
            }
            text(' ');
            if (t.cumaddict === true) {
              html('<br><br>For some reason, however, ');
              show(s.girlnames, '$girlnames');
              text(
                " cum-craving tongue accepts it wholeheartedly, wrapping itself around your shaft like there's no tomorrow.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.bathroom >= 3) {
            text(' ');
            if (s.descroll3 === 1) {
              text(' The ordeal becomes exactly what ');
              show(s.girlname, '$girlname');
              html(
                ' feared – she’s pushed down between your legs, underneath the surface, where she accidentally gulps a large amount of water that sends violent coughs through her body. <br>' +
                  '<br>' +
                  'You decide to pull her up by her hair and place yourself on the bench inside the bathtub - to make it easier for the girl to perform her oral duties.<br>' +
                  '<br>Your ',
              );
              show(t.callit, '_callit');
              text(
                ' begins to blow your cock with faint tugs after spitting out the last drops of water that seeped into her lungs. ',
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                ' The first couple of minutes are a show of utter depravity where you combine the degrading act of a rough blowjob with the fear of drowning, as you push ',
              );
              show(s.girlnames, '$girlnames');
              html(
                ' head down underneath the surface for 30 seconds at a time, while her mouth is wrapped tight around the root of your manhood. She’s not allowed up to catch her breath before you’ve felt her make a serious attempt at blowing your cock.<br>' +
                  '<br> When you’re finally satisfied and have ',
              );
              show(s.girlname, '$girlname');
              text(' panting between your legs, you let the girl begin her real blowjob. ');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text(
                'You put yourself on the bench inside the bathtub and drag the girl toward your groin. There, you begin the act by smearing your wet penis around in ',
              );
              show(s.girlnames, '$girlnames');
              html(
                " face, allowing her to really <em>feel</em> who's in command. <br><br>" +
                  ' Finally, after commanding her to stick her ass out, you force the girl to start her oral duties, warning her not to mess it up.',
              );
            }
            text(' ');
            if (s.descroll3 >= 4) {
              text(' ');
              show(s.girlname, '$girlname');
              html(
                " doesn’t start her oral duties fast enough, so you pull her in between your legs, grab her chin and push your cock inside her mouth, not allowing the girl to catch her breath before you've felt her tongue devotedly dancing around your throbbing shaft for at least thirty seconds. <br>" +
                  '<br>' +
                  "The act moves on to a more traditional blowjob after a couple of minutes, even if your hand is ready to pull the girl's head closer toward your groin if you feel she's not performing adequately.",
              );
            }
            text(' ');
            if (t.cumaddict === true) {
              html('<br><br>Despite the rather awkward scene, ');
              show(s.girlnames, '$girlnames');
              text(
                ' cum-craving mouth accepts your cock like a sugar-addict licks a lollipop, working it with frantic pulls, almost begging it to fill her mouth with a good amount of manjuice.',
              );
            }
            text(' ');
          }
          text(' ');
          s.scarefactor += 1;
          text(' ');
          if (t.cumaddict !== true) {
            text(' ');
            s.masterlove -= 4;
            text(' ');
            s.happiness -= 4;
            text(' ');
            s.kind -= 1;
            text(' ');
          }
          text(' ');
          s.humiliation += 7;
          text(' ');
          if (s.skillroll <= 4 || s.skillroll === 69) {
            s.willpower -= 1;
            t.ran = 1;
          }
          text(' ');
          s.arousal -= 3;
          text(' ');
          s.stress += 2;
          text(' ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          text(' ');
          if (t.ran === 1) {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>WILLPOWER (-1)</strong> has decreased! ');
          }
          text(' ');
          if (t.cumaddict !== true) {
            html('<br><br> Her <strong>Affection (-4)</strong> toward you has decreased! ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0 && s.willpower >= 10 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
          text(' ');
          include('Fail');
          html('<br><br>');
          if (s.descroll === 1) {
            text(
              'You fail to affect the girl with your domination attempt and realize that insisting would probably result in a painful bite.',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            show(s.girlname, '$girlname');
            text(' is unaffected by your dominant approach. She sneers at you and yells back:');
          }
          text(' ');
          if (s.descroll === 3) {
            show(s.girlname, '$girlname');
            text(' is utterly shocked by your insensitive words and says out loud:');
          }
          if (s.willpower >= 40) {
            s.descroll2 -= 1;
          }
          if (s.willpower <= 39) {
            s.descroll2 += 1;
          }
          if (s.willpower <= 19) {
            s.descroll2 += 1;
          }
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 <= 1) {
              text("(Laughter) Not gonna happen. I think I'm done. Good bye.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('(Laughter). No way… (long pause) Alright, I think I’m done here. You can jerk off in here alone.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I’m not gonna break, if that’s your intention. ');
              if (s.willpower >= 20) {
                text('I’m done here. You can finish yourself.');
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I won't! Not in here.");
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text("I… I just can't. Okay? You can punish me if you want but I'll still refuse.");
            }
            text(' ');
          });
          if (s.willpower >= 20) {
            s.refuseshower = true;
          }
          s.masterlove -= 5;
          s.scarefactor += 1;
          s.happiness -= 1;
          s.kind -= 1;
          s.humiliation += 2;
          s.arousal -= 3;
          html('<br><br>');
          if (s.willpower >= 20) {
            show(s.girlname, '$girlname');
            html(
              ' has left you alone in your bathroom.<br><br> Her <strong>Affection (-5)</strong>' +
                ' toward you has decreased.',
            );
          } else {
            show(s.girlnames, '$girlnames');
            html(' <strong>Affection (-5)</strong> toward you has decreased and she refuses to give you a blowjob!');
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.willpower <= 9 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30) {
        text(' ');
        s.action5b = true;
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' responds with obedience and readies herself for her oral duties without any signs of hesitation or complaint. ',
        );
        if (t.cumaddict === true) {
          text('She almost looks like a junkie, her cum-craving lips shivering from excitement.');
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.masterlove <= 19 || s.scarefactor >= 4) {
            text(' ');
            if (s.willpower >= 10) {
              text(' ');
              if (t.cumaddict === true) {
                text(" (Awkwardness) Yes. I'll blow you. Because I… I feel I need it. ");
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text('Alright, just to get this thing over with.');
                }
                text(' ');
                if (s.descroll === 2) {
                  text("(Angry stare) Alright, I'll do it, just to shut you up.");
                }
                text(' ');
                if (s.descroll === 3) {
                  text("(Angry voice) Alright, alright. Don't be in a hurry.");
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll === 1) {
                text('(Fake smile) Of course, ');
                show(s.callname, '$callname');
                text('. I am your obedient servant. ');
                if (t.cumaddict === true) {
                  text('A servant that I hope deserves your delicious cum…');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 2) {
                text('(Fake smile) Yes, ');
                show(s.callname, '$callname');
                text('. I… was looking forward to clean your cock with my mouth. ');
                if (t.cumaddict === true) {
                  text('And swallow your cum.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 3) {
                text('(Fake smile) My mouth is always ready to… to receive you, ');
                show(s.callname, '$callname');
                text('. ');
                if (t.cumaddict === true) {
                  text('(Looks at cock-head with a hungry gaze) And to drink your sacred cum.');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.willpower <= 3 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
              text(' ');
              if (s.descroll === 1) {
                text('Of course, ');
                show(s.callname, '$callname');
                text('!');
              }
              text(' ');
              if (s.descroll === 2) {
                text('I will do my best, ');
                show(s.callname, '$callname');
                text('. Your cock is my God. ');
                if (t.cumaddict === true) {
                  text('And your cum is my life-blood.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 3) {
                text('If that is your wish, ');
                show(s.callname, '$callname');
                text('. ');
                if (t.cumaddict === true) {
                  text("I'll gladly swallow your cum.");
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll === 1) {
                text("I'll… do my best, ");
                show(s.callname, '$callname');
                text('. ');
                if (t.cumaddict === true) {
                  text("I hope… I'm allowed to swallow.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 2) {
                text("Okay… I'm ready. ");
                if (t.cumaddict === true) {
                  text('(Craving gaze) More… than ready.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 3) {
                text('Please, could you try and cum as quickly as possible? ');
                if (t.cumaddict === true) {
                  text("I'll swallow everything. I promise.");
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.bathroom <= 2) {
          text(' ');
          s.pic = 85;
          text(' ');
          if (s.descroll3 === 1) {
            text(
              'The girl kneels immediately and starts tugging at your cock with her lips. She’s a bit overeager and retches loudly when the tip of your penis goes past her uvula.',
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              " The girl suggestively touches herself - just to arouse her master and make you understand that you're her deity. While fingering her pussy, ",
            );
            show(s.girlname, '$girlname');
            text(
              ' goes down on her knees and swallows your cock in one gulp. She ignores an initial gag reflex from when the head of your penis accidentally goes too far down her throat during the first pull. ',
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(' Your command whips ');
            show(s.girlname, '$girlname');
            text(
              ' into action and she’s on you right away by overwhelming your mouth, chest, and belly with submissive kisses, before moving her face down to your penis, which she takes in her mouth without a flinch.',
            );
          }
          text(' ');
          if (s.descroll3 >= 4) {
            show(s.girlname, '$girlname');
            text(
              ' follows your hand without resistance as you shove her down onto the hard surface. She quickly enters a submissive posture and looks up at you with big, pleading eyes. The girl has her mouth wide open just in time for you to insert your ',
            );
            if (s.cock >= 3) {
              text('huge');
            }
            html(' shaft, which slides over her tongue all the way to the back of her throat. <br><br>');
            show(s.girlnames, '$girlnames');
            text(' eyes instantly fill up with tears, before the water washes them away.');
          }
          text(' ');
        }
        text(' ');
        if (s.bathroom >= 3) {
          text(' ');
          s.pic = 84;
          text(' ');
          if (s.descroll3 === 1) {
            text(' ');
            show(s.girlname, '$girlname');
            html(
              ' can really hold her breath, which she quickly draws before you push her down under the surface. After having the girl’s lips wrapped around your shaft for over 30 seconds, her tushy begins to wiggle right above the water, signaling that she’s running out of oxygen. <br>' +
                '<br>' +
                'You let her little butt-dance continue for another 15 seconds before releasing your hold and letting the girl up above water to pull a few breaths of air.  ',
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              'You’ve placed yourself on the bench inside your bathtub and signal for the girl to begin her oral duties. She crawls submissively through the whirling water before reaching your ',
            );
            if (s.cock >= 3) {
              text('huge');
            }
            text(
              ' hardon, which she takes entirely after giving your penis-head a couple of kisses that make it lubricated enough to deepthroat. ',
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(' The abuse that follows is nothing but a display of cruelty as ');
            show(s.girlname, '$girlname');
            text(
              ' gulps a mixture of dirty water along with your cock, which rests halfway up through the water’s surface. Despite the horrendous struggle that your ',
            );
            show(t.callit, '_callit');
            html(
              ' has to endure, she doesn’t stop or object – a sign of her total submission and obedience. <br><br>' +
                'The oral act enters a more lenient nature after you’ve placed yourself on the bench inside the bathtub, where ',
            );
            show(s.girlname, '$girlname');
            text(' continues to blow your cock with as much eagerness as before. ');
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text(' The water whirls and splashes out from the bathtub as your actions force ');
            show(s.girlname, '$girlname');
            html(
              ' down under the surface, where she’s held firmly in place until you feel the girl’s lips wrap themselves around the root of your penis.<br>' +
                '<br>' +
                ' You show mercy after 30 seconds by pulling the shivering girl up from underneath the water and commanding her to blow you in a more regular fashion. ',
            );
          }
          text(' ');
        }
        text(' ');
        addmins(18);
        text(' ');
        s.daycount += 3;
        text(' ');
      }
      text(' ');
      s.action4 = false;
      text(' ');
    }
    text(' ');
    if (s.action5 === true) {
      text(' ');
      if (s.oralxp <= 7) {
        s.descroll2 -= 1;
      }
      text(' ');
      if (s.oralxp <= 13) {
        s.descroll2 -= 1;
      }
      text(' ');
      if (s.oralxp >= 15) {
        s.descroll2 += 1;
      }
      text(' ');
      if (s.oralxp >= 35) {
        s.descroll2 += 1;
      }
      text(' ');
      if (s.descroll2 <= 1) {
        text('The following ten minutes are not very pleasurable. ');
        show(s.girlnames, '$girlnames');
        html(
          ' oral skill is lackluster and she’s either scraping you with her teeth or sucking you too softly. This girl needs some serious training!<br>' +
            '<br>' +
            'She’s not able to summon an ejaculation, and you’re forced to jerk off with the tip of your penis inside her mouth before feeling the oozing precum catapulting its way up your penis.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        show(s.girlname, '$girlname');
        html(
          ' is still in need of improving her oral skills, which are amateurish and sloppy. She lacks the ability to attune with her male partner and fails to match her tongue’s movements with the tremors that run through your penis.<br>' +
            '<br>' +
            'It takes a 25-minute-long monotonous head-job before you finally feel the shivering sensation of an ejaculation. ',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        show(s.girlname, '$girlname');
        html(
          " performs a decent blowjob, but it’s nothing sensational or ecstatic. She's continually holding her tongue pressed up against the underside of your shaft, and although she's creating a stimulating sensation with this technique, she could do much more with her mouth that would cut the time of her performance by half. <br>" +
            '<br>' +
            "The blowjob has turned monotonous after 20 minutes, and it's not before you've helped the act by jerking off that you're able to welcome the relieving feeling of an ejaculation. ",
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        show(s.girlname, '$girlname');
        html(
          ' uses a skillful combination of tongue and lips to quickly catapult you into a sexual ecstasy that almost forces you to hold her back if you’re not to cum prematurely.<br>' +
            '<br>' +
            'But the intense flurry of wetness and lust is too glorious to fight, and your hot jizm starts to squirt up your cock after only seven minutes!',
        );
      }
      text(' ');
      if (s.descroll2 >= 5) {
        show(s.girlnames, '$girlnames');
        text(
          " mouth is a divine opening that embraces your cock with a wet warmness, instantly causing your eyes to roll back. Her tongue creates shivers of lust that run through your body, and you’re almost moaning like a pregnant woman giving birth when your cum starts to shoot up and ejects its first drops over your servant's palate. ",
        );
      }
      text(' ');
      s.action5 = false;
      text(' ');
    }
    text(' ');
    if (s.action6 === true) {
      text(' ');
      if (s.event5 === true) {
        text(' ');
        s.showerblockcum = true;
        text(' ');
        if (s.facecum === true) {
          text(' ');
          t.npc.cumface += 1;
          text(' ');
          t.cum = true;
          text(' You pull out from ');
          show(s.girlnames, '$girlnames');
          html(' mouth and dump your load over her face in a splattering display of humiliation. <br><br>');
          if (s.willpower <= 5 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30 || s.likeoral >= 60) {
            text(' ');
            if (s.descroll === 1) {
              text(
                ' And the girl just takes it – every drop of semen, without expressing any aversion over the disgraceful act. ',
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                'Except for a panicked breath, the girl takes it all and remains still as you smear her cheeks with white jizm. She’s even holding her mouth open and lets a few drops search their way to the root of her tongue.',
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                'The girl closes her eyes, but lets you freely smear her cheeks with your spunk. She’s not appalled by the demeaning act – or at least she doesn’t seem to be, judging from her stillness and resignation as trails of semen stream down her face without getting wiped off. ',
              );
            }
            text(' ');
            if (s.skillroll <= 7) {
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' <strong>WILLPOWER (-1)</strong> and <strong>Affection (-2)</strong> toward you has decreased. ');
              s.willpower -= 1;
              text(' ');
            }
            text(' ');
            if (s.skillroll <= 35 && s.oralxp <= 49) {
              s.oralxp += 1;
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' <strong>Oral experience</strong> has increased! ');
            }
            text(' ');
            s.masterlove -= 2;
            text(' ');
            s.humiliation += 7;
            text(' ');
            s.happiness -= 2;
            text(' ');
          } else {
            text(' ');
            if (s.willpower >= 6 && s.willpower <= 39) {
              text(' ');
              if (s.descroll === 1) {
                text(
                  'She immediately turns her head away, causing your last squirts of spunk to land on her body instead of over her cheeks. The girl looks at you with disappointed eyes.',
                );
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  'The girl lets out a gasp of disgust. Having her cheeks splashed by a warm and smelly sludge like this is too much for her stomach to take. She pulls back, shivering, and looks up at you with disappointment and irritation.',
                );
              }
              text(' ');
              if (s.descroll === 3) {
                html(
                  'The disgust is overwhelming as parts of your spunk enter her nostrils and fill her world with a smell of salty bitterness. She pulls back, while writhing and coughing, having lost all control over her bodily senses.  <br>' +
                    '<br>A minute pass before ',
                );
                show(s.girlname, '$girlname');
                text(' regains her posture. She looks up at you with tears streaming down her face.');
              }
              html('<br><br>');
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll2 === 1) {
                  text('Please… Please, don’t, don’t ever do that again. That was disgusting!');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text('I… I’m sorry I lost control. You should have told me you were about to cum!');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text('Fuck.. That was… unexpected. You should have told me! I feel so sick right now…');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text('(Sobbing) That was so gross… I think I’m gonna be sick.');
                }
                text(' ');
                if (s.descroll2 === 5) {
                  text('That was so disgusting! Why did you do that? I never wanted to take your load in my face!');
                }
                text(' ');
              });
              text(' ');
              if (s.willpower >= 34) {
                html('<br><br>');
                show(s.girlnames, '$girlnames');
                html(' <strong>WILLPOWER (-1)</strong> and <strong>Affection (-3)</strong> toward you has decreased. ');
                s.willpower -= 1;
                text(' ');
              }
              text(' ');
              s.masterlove -= 3;
              text(' ');
              s.humiliation += 7;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 40) {
              text(' ');
              if (s.descroll === 1) {
                text(
                  'The girl is first relieved when you pull out, probably hoping that the act is about to finish. But a second later, the squirting, white jizm invades her like a storm, and she’s forced into a sad display of coughs and tremors as the stickiness streams down over her body.',
                );
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  'Your choice of oral conclusion appalls the girl. She wipes your cum away with frantic pulls while looking at you angrily.  ',
                );
              }
              text(' ');
              if (s.descroll === 3) {
                text(
                  'The girl gasps as the hot sludge smears onto her face like a cobweb. The initial shock changes into anger and disgust almost right away.',
                );
              }
              html('<br><br>');
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll2 === 1) {
                  text('You fucking asshole, why did you do that for? I’m done. I’ve had enough of this.');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text("Are you out of your fucking mind? You're pathetic! I'm done with you!");
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text('You’re disgusting. That was not okay!');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text('Do you think you’re sexy when you do that? It’s just disgusting and mean. I’ve had enough!');
                }
                text(' ');
                if (s.descroll2 === 5) {
                  text('What the hell are you doing? I’m done with this. Move, I’m getting out.');
                }
                text(' ');
              });
              html('<br><br>');
              show(s.girlname, '$girlname');
              html(
                ' refuses to continue! Her <strong>Affection (-4)</strong> toward you has decreased.  <br><br>' +
                  ' Her <strong>Humiliation (+6)</strong> has increased! ',
              );
              s.masterlove -= 4;
              text(' ');
              s.humiliation += 6;
              text(' ');
              if (s.scarefactor <= 1) {
                s.scarefactor += 2;
              } else {
                s.scarefactor += 1;
              }
              text(' ');
              s.refuseshower = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.mouthcum === true) {
          text(' ');
          t.npc.cummouth += 1;
          text('  ');
          t.cum = true;
          text(' You let your throbbing cock rest inside ');
          show(s.girlnames, '$girlnames');
          text(' mouth while filling it with hot spunk in ');
          if (s.load === 1) {
            text('three');
          } else {
            text('six');
          }
          html(' consecutive squirts. <br><br>');
          if (
            s.likeoral >= 50 ||
            s.masterlove >= 60 ||
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30 ||
            s.willpower <= 5
          ) {
            text(' ');
            if (s.descroll === 1) {
              text(
                'She swallows your load without hesitation and licks her lips suggestively at you while standing up. ',
              );
              if (s.load >= 3) {
                text(
                  "The unnatural amount of fluid you're able to produce causes some of it to trail down her chin, however.",
                );
              }
              text(' ');
              if (t.cumaddict === true) {
                show(s.girlname, '$girlname');
                text(
                  " looks unusually satisfied and leans back with a broad smile on her face – a smile that doesn't fade for several minutes.",
                );
              }
              text(' What a good girl.');
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                'The girl takes your load and maintains your cock over her tongue for a good 15 seconds before you pull it out yourself. ',
              );
              show(s.girlname, '$girlname');
              text(' swallows the ');
              if (s.load >= 3) {
                text('massive amount of ');
              }
              text('oozing sludge in one gulp after displaying it ');
              if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30 || s.willpower <= 10) {
                text('obediently');
              }
              text(' in her wide-open mouth. ');
              if (t.cumaddict === true) {
                text(
                  "A few seconds later, she falls back and let out a sigh of relief, like she's just taken a hit of denaar.",
                );
              }
              text(' ');
              s.arousal += 1;
              s.likeoral += 1;
            }
            text(' ');
            if (s.descroll === 3) {
              text('Despite a couple of muffled coughs, ');
              show(s.girlname, '$girlname');
              text(' manages to swallow your entire load');
              if (s.load >= 3) {
                text(
                  ' - a surprisingly diligent feat, considering the unnatural amount of ejaculatory fluid your prostate produces',
                );
              }
              text('. ');
              if (t.cumaddict !== true && (s.arousal <= 0 || s.likeoral <= 9)) {
                text('She’s noticeably nauseous but holds back the urge to puke.');
              }
            }
            text(' ');
            include('Swallow');
            text(' ');
            if (s.skillroll <= 35 && s.oralxp <= 49) {
              s.oralxp += 1;
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' <strong>Oral experience (+1)</strong> has increased! ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll === 1) {
              text(
                "The girl becomes nauseous as the taste of semen embraces her tongue with a saltiness that she's unable to handle. She spits it out almost immediately and hurries to wipe her mouth from the last remaining drops. ",
              );
              if (s.load >= 3) {
                text('The massive amount of semen probably had something to do with her failed attempt.');
              }
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                ' The girl lets your spunk stream out along the sides of your cock while still holding it inside her mouth. She has no intention of swallowing your load as she quickly expels the remaining semen, causing it to mix with the ',
              );
              if (s.bathroom <= 2) {
                text('water at your feet');
              } else {
                text('water in the tub');
              }
              text('. ');
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                ' The girl has to fight the urge to puke but manages to hold her breath long enough for you to dump your load over her tongue. She quickly expels the salty sludge after you’ve pulled out – and continues to spit, cough, and curse for another 30 seconds.',
              );
            }
            text(' ');
            if (s.skillroll <= 35 && s.oralxp <= 49) {
              s.oralxp += 1;
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' <strong>Oral experience (+1)</strong> has increased! ');
            }
            text(' ');
            s.arousal -= 1;
            text(' ');
            s.masterlove -= 1;
            text(' ');
            s.humiliation += 3;
            text(' ');
            s.likeoral -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        s.action5 = false;
        text(' ');
        s.action5b = false;
        text(' ');
        s.action6 = false;
        text(' ');
        s.hascummed = true;
        text(' ');
        s.cumbuild = 0;
        text(' ');
        s.event5 = false;
        text(' ');
      }
      text(' ');
      if (s.event6 === true) {
        text(' ');
        s.showerblockcum = true;
        text(' You decide to end the blowjob before ejaculating, saving your load for another occasion. ');
        if (s.bathroom <= 2) {
          s.pic = 81;
        } else {
          s.pic = 82;
        }
        text(' ');
        s.action5 = false;
        text(' ');
        s.action5b = false;
        text(' ');
        s.action6 = false;
        text(' ');
        s.event6 = false;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
}
