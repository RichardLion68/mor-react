// Migrated from Twine passage "VelvetTexts".
import { el, html, include, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'VelvetTexts', tags: [] };

export default function p_VelvetTexts() {
  t.ran = random(1, 3);
  text(' ');
  t.ran1 = random(1, 4);
  text(' ');
  t.ran2 = random(1, 6);
  text(' ');
  if (s.event === 4) {
    t.noar = true;
  }
  text(' ');
  if (s.event >= 1) {
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.bondskill;
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    if (t.arousal >= 2) {
      s.chance -= 15;
    }
    text(' ');
    if (t.arousal <= 0) {
      s.chance -= 15;
    }
    text(' ');
    if (t.arousal <= -2) {
      s.chance -= 15;
    }
    text(' ');
    if (s.event === 2) {
      s.chance -= 15;
    }
    text(' ');
    if (s.event === 3) {
      s.chance += 25;
    }
    text(' ');
    if (s.adpos2 === 0) {
      text(' ');
      s.pic = 10;
      text(' ');
      if (s.event === 1) {
        text('  ');
        if (t.ran === 1) {
          text(
            "You decide to pick the blond bimbo-looking girl, Ellie. She looks like she in her mid-20s, carrying a blank expression that tells you she must've been doing this for at least half a decade.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "You decide on the blond girl, Ellie, a woman in her mid-20s with a blank stare suggesting she's been doing this for several years.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('You decide to enjoy Ellie tonight, a blond, bimbo-looking girl in her mid-20s with a cute ponytail.');
        }
        html('<br><br><strong>Ellie:</strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text(
              "G… Good choice, Sir. I'll put myself on The Horse as soon as you're ready. F… Feel free to enjoy my body. Don’t hold back on anything.",
            );
          }
          text(' ');
          if (t.ran1 === 2) {
            text(
              "I'll happily serve you, Sir. Thank… Thank you for picking me. I happen to be very hungry, so… I'd really appreciate if Master could cum in my mouth when we're done.",
            );
            s.mouthpl = true;
          }
          text(' ');
          if (t.ran1 === 3) {
            text("I'm very, very happy you chose me, Sir. (fake smile). I promise my body will serve you well.");
          }
          text(' ');
          if (t.ran1 === 4) {
            text("Thank you for choosing me, Sir. I hope I'll be able to satisfy you.");
          }
          text(' ');
        });
        text(' ');
        if (s.credit <= 25000) {
          html('<br><br> Your lavish spending has increased your <strong>Influence (+10)</strong>! ');
          s.credit += 10;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        text('  ');
        if (t.ran === 1) {
          text(
            'Your choice lands on the scared-looking petite girl in the middle, a brunette in her late teens or early twenties.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "You choose the nervous-looking brunette as your plaything for tonight. She's a young woman with a very petite frame and delightful, apple-shaped breasts.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text("You decide to pick Freya, a teenage brunette, for tonight's fun.");
        }
        html('<br><br><strong>Freya:</strong>');
        el('em', {}, () => {
          text(' ');
          if (s.velve[4] <= 4) {
            text(' ');
            if (t.ran1 === 1) {
              text('Not you… Again. Fuck… Please.');
            }
            text(' ');
            if (t.ran1 === 2) {
              text(
                '(Scared look). No please, Madame. Not this man again. Oww… Fuck. Please, be careful this time. I beg you, Mr. ',
              );
              show(s.pcLastName, '$pcLastName');
              text('.');
            }
            text(' ');
            if (t.ran1 === 3) {
              text('(Whisper) Fuck. Not this one again…');
            }
            text(' ');
            if (t.ran1 === 4) {
              text('No. Not this man again!');
            }
            text(' ');
          }
          text(' ');
          if (s.velve[4] >= 5 && s.velve[4] <= 23) {
            text(' ');
            if (t.ran1 === 1) {
              text('Fuck (inaudible mumblings)…');
            }
            text(' ');
            if (t.ran1 === 2) {
              text('(Gulp). Ehm… I… I hope this will be quick.');
            }
            text(' ');
            if (t.ran1 === 3) {
              text('(Long, painful silence)…');
            }
            text(' ');
            if (t.ran1 === 4) {
              text(
                "I… I… I'm actually not suited for this. Please, be careful, okay? I'm very delicate… down there. I prefer if you finish in my mouth. It hurts less.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.velve[4] >= 24) {
            text(' ');
            if (t.ran1 === 1) {
              text(
                "Oh… Hello, again. Thanks. The one you didn’t pick will serve Nakamura's awful son. He's… Really special.",
              );
            }
            text(' ');
            if (t.ran1 === 2) {
              text(
                "Oh, hello again, Sir. (smile). Let's move into the room. I'll place myself on the horse and… just trust you'll treat me good as you always do. Okay?",
              );
            }
            text(' ');
            if (t.ran1 === 3) {
              text('Oh, my favorite. Thanks. Thanks for picking me. Being with you is… like a breath of fresh air.');
            }
            text(' ');
            if (t.ran1 === 4) {
              text("(Sigh) Oh. Thank The Moons. A good man for a change. Let's move this to the… playroom shall we.");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.credit <= 25000) {
          html('<br><br> Your lavish spending has increased your <strong>Influence (+15)</strong>! ');
          s.credit += 15;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        text('  ');
        if (t.ran === 1) {
          text(
            "You decide to pick the heavily pierced woman, whose genuine smile tells you she's looking forward to whatever things will happen for the next sixty minutes.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text("Your pick lands on the heavily pierced woman, Kasey, who's a known painslut at this establishment.");
        }
        text(' ');
        if (t.ran === 3) {
          text("You choose to indulge yourself with Kasey tonight, a famous painslut that'll not hold anything back.");
        }
        html('<br><br><strong>Kasey:</strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text(
              "Mmmh… I hope you trash me up good, Sir. And don’t hesitate to use the whip. I worship it, just as I worship your cock. Come, let's go to the playroom.",
            );
          }
          text(' ');
          if (t.ran1 === 2) {
            text(
              "Hehe. Oh, Sir. I hope you'll leave my butt red and face covered in tears and sweat tonight. I've been looking forward to this (genuine smile).",
            );
          }
          text(' ');
          if (t.ran1 === 3) {
            text(
              "Well, well… You look like a well-hung man. I hope that big thing of yours is gonna make me scream tonight. Let's move over to the playroom, shall we?",
            );
          }
          text(' ');
          if (t.ran1 === 4) {
            text('Just the man I wanted. Come, follow me. And Sir? Don’t hold back on anything, okay? (smile)');
          }
          text(' ');
        });
        text(' ');
        if (s.credit <= 25000) {
          html('<br><br> Your lavish spending has increased your <strong>Influence (+20)</strong>! ');
          s.credit += 20;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        text('  ');
        t.nosextalk = 1;
        text(' ');
        if (t.ran === 1) {
          text('You decide to have your "freebie" Avery today, the maid who\'s been offered to you by Madame Stuckey.');
        }
        text(' ');
        if (t.ran >= 2) {
          text(
            "You decide to pick Avery, the daughter of Madame Stuckey's old boss Frank Dixon - a girl who's been offered to you by the Madame herself after you've spent many, long nights at The Velvet Room.",
          );
        }
        html('<br><br>');
        if (s.quest_velve >= 5) {
          html(
            " Madame Stuckey summons Avery once again, informing her it's time to do her duty as a fucktoy down on the basement. <br>" +
              '<br><strong>Avery:</strong> ',
          );
          if (s.quest_velve === 5) {
            html(
              ' <em>' +
                " Please… No. I'm so sorry if I screwed up last time. (Long silence). I promise I'll do really good this time – you have to let me go. I beg you! </em>" +
                '<br><br><strong>Madame:</strong> <em>' +
                "Alright, doll. Don’t overdo it. I'm sure everything will be fine this time. Just stick your ass out a little better, okay? I noticed how you flinched last time and that's against the rules. Understood?</em>" +
                ' ',
            );
          }
          text('  ');
          if (s.quest_velve === 6) {
            html(
              '<em>' +
                'Please… I… I don’t know if I can take this anymore. You promised to let me go last time. What did I do wrong?</em>' +
                '<br><br><strong>Madame:</strong> <em>' +
                "I thought you'd begun to like this, doll. Am I wrong? Well, to tell you the truth there were some rule-breaking events last time – for one, you didn’t devote yourself properly. Both I and our stallion here want PURE devotion. Is that understood? Now, let's go!</em>" +
                ' ',
            );
          }
          text(' ');
          if (s.quest_velve === 7) {
            html(
              "<em>I… I'm ready, Madame. Ready to lick your pussy and take our stallion's jizm down my throat.</em>" +
                '<br><br><strong>Madame:</strong> <em>' +
                "That's the spirit, doll. We're all gonna enjoy this. Haha. Okay, let's go!</em> ",
            );
          }
          html(' <em> </em>');
        }
        text(' ');
        if (s.quest_velve === 4) {
          text(' ');
          t.noar = true;
          html(
            " There's a catch, however. You must screw Avery together with Madame Stuckey, who obviously has a grudge against the young girl for some reason. <br>" +
              "<br> The Madame rushes to your side when she realizes you're about to claim your prize. <br><br>" +
              '<strong>Madame:</strong> ',
          );
          el('em', {}, () => {
            text('Okay, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(
              ". This will be the ride of your life. Trust me. We're gonna corrupt this young lady in ways that these chambers have never seen before. She'll be screaming for more cock and pussy when we're done with her.",
            );
          });
          html("<br><br><strong>Avery:</strong> <em>Wh… What's happening, Madame?</em> ");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 1 && s.action10b !== true) {
      text(' ');
      if (s.event === 1) {
        html(
          "  You turn left and walk down a narrow staircase that looks like something from a medieval tower building. After descending at least three meters underneath the ground, you're finally standing together with Ellie in the playroom – a primitive stone chamber without windows. <br>" +
            '<br>' +
            ' A contraption used for tying up an unfortunate victim, called "The Bondage Horse", dominates the room together with some basic furniture and tables with various accessories. <br>' +
            '<br><strong>Ellie:</strong>',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text("Alright. I'll get on the horse. The tools are over there.");
          }
          text(' ');
          if (t.ran1 === 2) {
            text("Okay, Sir. Strap me down. I'm ready for you (fake smile).");
          }
          text(' ');
          if (t.ran1 === 3) {
            text(
              "Again, I hope you'll feel more than satisfied once we're done. I promise I'll stick my ass out really good if you want to spank me.",
            );
          }
          text(' ');
          if (t.ran1 === 4) {
            text("Here we are, Sir. I'll get on The Horse. Start when you're ready (fake smile).");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        html(
          "  After walking down through a narrow staircase, you're finally standing together with Freya in one of the many playrooms that exist down here. The girl shivers, either from nervousness of the damp coldness down in the basement.  <br>" +
            '<br><strong>Freya:</strong>',
        );
        el('em', {}, () => {
          text(' ');
          if (s.velve[4] <= 4) {
            text(' ');
            if (t.ran1 === 1) {
              text(
                "Okay. I'll get on The Horse. Please, be quick. And… Don’t be too… rough this time. I beg you. I'll swallow your load really good. I promise.",
              );
            }
            text(' ');
            if (t.ran1 === 2) {
              text("I'll be a good girl. Just treat me well, okay?.");
            }
            text(' ');
            if (t.ran1 === 3) {
              text("Okay… There's no running away. Strap me down. I… I'm ready.");
            }
            text(' ');
            if (t.ran1 === 4) {
              text(
                "I… I promise you this… If you do something bad…, I'll come after you once I'm free. Just… Fuck me and be done with it.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.velve[4] >= 5 && s.velve[4] <= 23) {
            text(' ');
            if (t.ran1 === 1) {
              text(
                "Alright. Nothing will benefit me by holding this off. I'll get on the horse. And… do me a favor… Cum in my mouth after fucking me from behind. Okay?",
              );
            }
            text(' ');
            if (t.ran1 === 2 || t.ran1 === 3) {
              text(
                "You'd… You'd be doing me a great favor if you'd cum as quickly as possible. I could use a nap before the next customer. If… If that's possible.",
              );
            }
            text(' ');
            if (t.ran1 === 4) {
              text("(Shivering voice) I… I guess I'm ready.");
            }
            text(' ');
          }
          text(' ');
          if (s.velve[4] >= 24) {
            text(' ');
            if (t.ran1 === 1) {
              text(
                "(Smile) Finally some time alone. Thank you again for picking me. Maybe I could sneak in a small nap before my next customer. I know you're mostly kind to me. And… And I'm very grateful for that.",
              );
            }
            text(' ');
            if (t.ran1 === 2) {
              text(
                "Okay, I'll jump up on The Horse (careful smile). I guess I owe you my pussy for a quickie after paying that huge sum. Haha.",
              );
            }
            text(' ');
            if (t.ran1 === 3) {
              text(
                "Alright. Here we are, again (smile). I'm just gonna go wash my face off and get a glass of water. I really need this break.",
              );
            }
            text(' ');
            if (t.ran1 === 4) {
              text(
                "Let me just go wash off and catch a breather, okay. I'll give you some pussy later, I promise. I guess I owe it to you for paying nine hundred bucks (smile).",
              );
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        html(
          "  After walking down through a narrow stairwell, past other playrooms hiding muffled moans from depraved orgies, you're finally standing inside your designated chamber together with the eager-looking Kasey.  <br>" +
            '<br><strong>Kasey:</strong>',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text(
              "I'll jump up on The Horse right away. Make sure to give me a really, really hard whipping if I don’t stick my butt out in a satisfying way, okay?",
            );
          }
          text(' ');
          if (t.ran1 === 2) {
            text("Mmmh… Strap me down, please. I wanna feel pain from all my holes after you're done with me, Sir.");
          }
          text(' ');
          if (t.ran1 === 3) {
            text(
              "OOw… I can't wait. My ass… It's so sore from earlier today. But that only means you gotta fuck it harder!",
            );
          }
          text(' ');
          if (t.ran1 === 4) {
            text(
              'I only have one request, other than that you abuse me as hard as you can, and that is… please… cum in my mouth. I wanna taste you. I wanna… get my face all messy with your manjuice. ',
            );
            s.mouthpl = true;
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        text('  ');
        t.noar = true;
        text(' ');
        if (s.quest_velve >= 5) {
          html(
            ' Your party of three once again make it down to the basement, entering a very familiar chamber that still holds the memories from your last session together. <br>' +
              '<br>',
          );
        }
        text(' ');
        if (s.quest_velve === 5) {
          html(
            ' <strong>Madame:</strong> <em>' +
              'Okay. Session number two. Remember, girl, arching that back like a cat and sticking your tongue deep inside my pussy will help making you a free woman. (Smiles) I promise.</em>' +
              '<br><br><strong>Avery:</strong> <em>' +
              "Oh… Alright. I'll do my best. I swear. (Shivering smile) You're gonna feel my pretty little tongue good this time, Madame.</em>" +
              ' ',
          );
        }
        text(' ');
        if (s.quest_velve === 6) {
          html(
            ' <strong>Madame:</strong> <em>' +
              "Right. Here we are. (Laughs) How unfortunate. For some of us. Okay. Devotion, young girl. That's all I'm asking for. Can you score it this time?</em>" +
              '<br><br><strong>Avery:</strong> <em>' +
              "(Sigh) I… I'll do nothing else than devote myself entirely to you, Madame. And to our stallion. I promise. I really do! I'll lick your cunt and take his load. Like a really, really good slave girl.</em>" +
              '<br><br><strong>Madame:</strong> <em>' +
              "I'm sure you will, doll. (Smiles and pauses for a couple of seconds) Okay. Let's begin.</em> ",
          );
        }
        text(' ');
        if (s.quest_velve === 7) {
          html(
            ' <strong>Madame:</strong> <em>Alright. Here we are, again. How are you feeling, girl?</em><br><br>' +
              '<strong>Avery:</strong> <em>' +
              "Stra… I'm feeling… It's odd. My body trembles like it's… going on a trip or something. I'm nervous. But also… Eh, nevermind.</em>" +
              '<br><br><strong>Madame:</strong> <em>' +
              "Interesting. I believe that's the corruption seeping through your veins. You're exploring your inner depths. Just as any girl your age should do.</em>" +
              '<br><br>' +
              ' Madame Stuckey turns her head and looks out through one of the small brick-sized ventilation windows. <br>' +
              '<br><strong>Madame:</strong> <em>' +
              "(Low voice) Mr. Dixon. Do not worry. We're taking good care of your daughter. She's doing just fine. Oh yeah. A promising, young woman.<br>" +
              "<br>Alright, let's begin!</em> ",
          );
        }
        text(' ');
        if (s.quest_velve === 4) {
          html(
            " Madame grabs the startled maid and pushes her down into the basement, with you following closely behind. A moment later, you're all standing in a designated room filled with bondage paraphernalia and other sinister decorations. The young woman, who's tonight's big centerpiece, gazes nervously at the thick whipping canes and girthy dildos looming like hungry demons on the walls.  <br>" +
              '<br><strong>Madame:</strong> <em>Undress, girl, and make yourself ready.</em><br><br><strong>' +
              'Maid:</strong> <em>' +
              "Oh… Okay, ma'am. But… I… Please, promise you'll be careful? Promise me you'll let me go after we're done! As you said you would!</em>" +
              '<br><br><strong>Madame:</strong> <em>' +
              "That's right, doll. You're free to go after we've finished down here. Just spread those legs properly and stick your ass out for our stallion. If either of us is not pleased with your efforts, we'll have another go. You know the deal.</em>" +
              '<br><br><strong>Maid:</strong> <em>' +
              "Ehm. Yes. Yes, of course, Madame. I'll do really good. I know you'll let me go so I won't hold back on anything.</em>" +
              '<br><br><strong>Madame:</strong> <em>' +
              "Mmh… I know you won't. And I'm so gonna enjoy that little tongue of yours. See it as paying back for everything you owe me.</em>" +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
      s.action10b = true;
      text(' ');
    }
    text('  ');
    if (s.action1 === true && s.action1b !== true) {
      text(' ');
      s.pic = 11;
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      if (s.stampoints >= 5) {
        s.stampoints -= 3;
      }
      text('  ');
      if (s.event === 1) {
        text(' ');
        s.velve[0] += 2;
        text('  ');
        if (t.ran === 1) {
          text(
            "You indulge yourself in Ellie's ass for almost half an hour, smacking, spanking and squeezing it, harder and harder as it's turning red.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "You place yourself behind Ellie and decide to give her well-oiled buttocks a good spanking. Ten, twenty, thirty-five, fifty… The slaps, and Ellie's moans, echo out into the hallway past the closed door as her body tries to absorb the degradation you're causing it. ",
          );
          if (s.weatherroll <= 6) {
            text(
              "For a moment, it's hard to imagine she's been doing this for five years – Ellie looks as startled and exhausted as a newly captured slave.",
            );
          }
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "You decide to enjoy Ellie's tight ass for half an hour, squeezing, slapping and touching it, with fingers slithering into her cavities when not landing deafening strikes over her reddish butt-cheeks. ",
          );
        }
        html('<br><br><strong>Ellie:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('OUCH! Ahh. Oww…');
          }
          text(' ');
          if (t.ran1 === 2) {
            text('OUCH! Am… Am I a good girl, Sir?');
          }
          text(' ');
          if (t.ran1 === 3) {
            text('(Sobbing) Fuu…! Awww… Please… A… Again…');
          }
          text(' ');
          if (t.ran1 === 4) {
            text('(Sobbing) OUCH! Aww… Please… I… Am I a good girl, Sir? My ass is yours! You own my ass!');
          }
          text(' ');
        });
        text(' ');
        s.velve[3] -= 1;
        text(' ');
        s.velve[2] -= 2;
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        text(' ');
        s.velve[0] += 2;
        text('  ');
        if (t.ran === 1) {
          text(
            'Freya will not escape your hunger for teenage ass tonight. For almost twenty minutes, while pressing her hips upward, you smack her ass with countless strikes, watching how it turns red.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "There's no running away for Freya – while squeezing her pussy with one hand, the other lands a series of strikes over her buttocks. This goes on for almost twenty minutes and you quickly lose track of how many slaps her ass has received.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          html(
            "Freya cannot avoid her Master's hunger for tonight. With one hand constantly holding her butt as outstretched as possible, the other lands a series of strikes – 20, 40, 60… up until you lose count. <br>" +
              '<br>' +
              'This goes on for well over fifteen minutes, leaving your hand almost as red as her ass when you decide to take a break. ',
          );
        }
        html('<br><br><strong>Freya:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('Ooh… F… F… Fuck…');
          }
          text(' ');
          if (t.ran1 === 2) {
            text("Please… No… I'll take your load like a good slave. I promise.");
          }
          text(' ');
          if (t.ran1 === 3) {
            text('Ouch! Fu…');
          }
          text(' ');
          if (t.ran1 === 4) {
            text('OOW… Please… Ouch!');
          }
          text(' ');
        });
        text(' ');
        s.velve[5] -= 4;
        text(' ');
        s.velve[4] -= 4;
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        text('  ');
        if (t.ran === 1) {
          html(
            "You decide to show Kasey who's in charge – and the girl doesn’t hold her arousal back an inch after you've started abusing her body. <br>" +
              "<br>While not smacking Kasey's already-bruised ass red, your ",
          );
          if (s.cock >= 3) {
            text('huge');
          } else {
            text('throbbing');
          }
          text(
            " manhood plows through her pussy like a warship ramming a small fishing boat, cheered on by the girl's yelps and moaning cries.",
          );
        }
        text(' ');
        if (t.ran >= 2) {
          text(
            "You decide to focus your attention to Kasey's tight ass, which already holds scars and bruises from earlier sessions. For fifteen agonizing minutes, your hands grant it a new, fresh layer of reddishness, when they're not busy exploring her moist holes, which you're able to stretch out way more than what is physically normal.",
          );
        }
        html('<br><br><strong>Kasey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('Oooh… yes… Deeper. Deeper, Sir! Punish me!');
          }
          text(' ');
          if (t.ran1 === 2) {
            text("Yes… That's it. Punish my little ass. I've been so naughty. Please! Don’t stop…");
          }
          text(' ');
          if (t.ran1 === 3) {
            text("Oh, yes. That's it. That's it! Deeper. Please. I've been such a bad girl!");
          }
          text(' ');
          if (t.ran1 === 4) {
            text('Mmmh… you make me so aroused. I feel… So filthy! My ass needs to be punished.');
          }
          text(' ');
        });
        text(' ');
        s.velve[7] += 6;
        text(' ');
        s.velve[6] += 4;
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        text(' ');
        t.noar = true;
        text('  ');
        if (t.ran === 1) {
          text(
            "After pushing the unprepared girl down on her knees, Madame Stuckey forces her face deep into her own pussy. Avery's nose is instantly buried in a tangle of pubic hair as she's forced to work her middle-aged boss' clit with her tongue.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          html(
            "Madame Stuckey pushes Avery down on her knees and press the girl's face deep in between her pussy lips, with you firmly holding her arms and head, making sure there's no escaping her duty as the Madame's plaything. <br>" +
              '<br>' +
              "The middle-aged woman's cunt envelops around the maid's face like a mask, quickly soaking it in pussy juice.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "There's no mercy for Avery today. Madame Stuckey forces her down on her knees and presses the startled girl's face deep into her own pussy. Here, for a good 15 minutes, the young girl is forced to work her middle aged boss' clit with her tongue. ",
          );
        }
        html('<br><br>');
        if (s.quest_velve === 4) {
          html(
            " <strong>Madame:</strong> <em>Mmh… Taste it. MMh… Yes… That's a good girl…</em><br><br><strong>" +
              'Avery:</strong> <em>Oummmf… Ugh…</em> ',
          );
        }
        text(' ');
        if (s.quest_velve === 5) {
          html(
            ' <strong>Madame:</strong> <em>' +
              "That's it. Work it really well. Stick that tongue deep inside my pussy. It'll get better once you make me wet. Come on!</em>" +
              '<br><br><strong>Avery:</strong> <em>Mmpphh!</em> ',
          );
        }
        text(' ');
        if (s.quest_velve >= 6) {
          html(
            ' <strong>Madame:</strong> <em>' +
              "Yeah. That tongue of yours is really something special. I'm gonna miss it the day you're freed. Haha! MMh… Good. Deeper… There… Yes…</em>" +
              '<br><br>' +
              ' Avery holds her tear-filled gaze constantly focused at her boss – looking like an obedient puppy. <br>' +
              '<br><strong>Avery:</strong> <em>Mmmh… Ouum… Mmm… (slurping sounds)</em> ',
          );
        }
        text(' ');
      }
      text(' ');
      s.action1b = true;
      text(' ');
    }
    text('  ');
    if (s.action2 === true && s.action2b !== true) {
      text(' ');
      s.pic = 12;
      text(' ');
      if (s.stampoints >= 5) {
        s.stampoints -= 3;
      }
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      if (s.event === 1) {
        text(' ');
        s.velve[0] += 6;
        text('  ');
        if (t.ran === 1) {
          text(
            "You decide to take Ellie's degradation one step further by placing yourself in front of the woman and force your throbbing manhood deep down her throat. ",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "Ellie will remember, and feel, this night for many days to come after your depraved mind decides to take her degradation one step further. After placing yourself in front of the woman, you press your manhood deep down her throat. It's slippery and warm, feeling like a newly-oiled sword sheath.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "There's no question Ellie will feel this night for many days to come. After spanking her ass red, you place yourself in front of the exhausted woman, force her jaws open and press your manhood all the way down her throat. It almost feels like sheathing your blade after a long and successful fight.",
          );
        }
        html(
          '<br><br>' +
            ' You then continue to face-fuck her in this position for almost ten minutes, painting the floor beneath her with a pool of bodily fluids. <br>' +
            '<br><strong>Ellie:</strong>',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('No… Pl… Ummgph…');
          }
          text(' ');
          if (t.ran1 === 2) {
            text('(Surprised shriek) Hmmppf…');
          }
          text(' ');
          if (t.ran1 === 3) {
            text('N-n-n… Ummgh…');
          }
          text(' ');
          if (t.ran1 === 4) {
            text('No… I… Mmppphf…');
          }
          text(' ');
        });
        text(' ');
        s.velve[3] -= 1;
        text(' ');
        s.velve[2] -= 1;
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        text(' ');
        s.velve[0] += 8;
        text('  ');
        if (t.ran === 1) {
          text(
            "You decide to pick up a large anal bead hook that you immediately press deep inside Freya's rectal cavity. Fortunately, the girl's TotaLube pills make her ass slippery enough to take the thing without causing any serious discomfort. ",
          );
        }
        text(' ');
        if (t.ran >= 2) {
          text(
            "You decide to pierce Freya's ass with one of the many sex toys that lies on a table next to the Bondage Horse. It goes all the way inside, completely filling up her rectal cavity.",
          );
        }
        html('<br><br><strong>Freya:</strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('Nooooo! Fuuck!');
          }
          text(' ');
          if (t.ran1 === 2) {
            text('Fuuu…. Nooo! Please, Ouch! Take it out!');
          }
          text(' ');
          if (t.ran1 === 3) {
            text('NOO! OUCH! F… Please, Sir. Take it out!');
          }
          text(' ');
          if (t.ran1 === 4) {
            text('OUCH! No. Please! Take it out! ');
          }
          text(' ');
        });
        text(' ');
        s.velve[4] -= 3;
        text(' ');
        s.velve[5] -= 5;
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        text('  ');
        s.velve[0] += 3;
        html(
          " Wanting to take Kasey's degradation one step further, you grab one of the many frightening whips placed on the wall opposite your slave. <br>" +
            '<br>' +
            ' For the next ten minutes, you deliver countless lashes over her outstretched ass, which shivers from upbuilt ecstasy and arousal. <br>' +
            '<br>',
        );
        if (t.ran === 1) {
          text('You believe Kasey orgasms at least five times – despite the relatively short whipping session.');
        }
        text(' ');
        if (t.ran === 2) {
          text('Despite the relatively short whipping session – Kasey orgasms at least three times.');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'Judging from her sudden, loud cries, you believe you bring her to orgasm at least four times, despite the relatively short whipping session.',
          );
        }
        html('<br><br><strong>Kasey:</strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('OUCH! Again! I didn’t put my ass out properly.');
          }
          text(' ');
          if (t.ran1 === 2) {
            text('Please! Hit me in the pussy. Again! Please! Mmmmh…');
          }
          text(' ');
          if (t.ran1 === 3) {
            text("OUCH! F… FUCK. Yes. That's it!");
          }
          text(' ');
          if (t.ran1 === 4) {
            text('(Sobbing) OUCH! More, please… More…');
          }
          text(' ');
        });
        text(' ');
        s.velve[6] += 5;
        text(' ');
        s.velve[7] += 5;
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        text(' ');
        t.noar = true;
        html(
          '  Madame Stuckey tells you to sit down on the chair while instructing Avery to start walking on all four towards you. There, she forces the exhausted girl to blow your cock while making sure her ass is in a satisfactory position during the entire ordeal. <br>' +
            '<br>' +
            " Your cock grows instantly hard as the girl's lips start working it. Her skills are mediocre – but madame Stuckey's cruel \"surveillance\" makes sure there's nothing wrong with her devotion. <br>" +
            '<br>',
        );
        if (s.quest_velve === 4) {
          html(
            ' <strong>Madame:</strong> <em>' +
              'Okay. This is it. The grand test. Stick your ass out really good now. Okay? Eyes on him. Shaft deep down your throat. I said ass out! I wanna see those pussy lips spread like a flower. Got it?</em>' +
              '<br><br><strong>Avery:</strong> <em>Mmmphf… Yes, Madame…. Mmmh…</em><br><br>' +
              " Five seconds later, Madame Stuckey lands a hard blow across Avery's butt-cheeks. <br><br><strong>" +
              "Madame:</strong> <em>That's not enough. Stick it out. Bend that back! Come on!</em><br><br><strong>" +
              'Avery:</strong> <em>MMPHFF! (panicked sobbing)</em><br><br>' +
              ' The Madame\'s "instructions" continue for at least ten minutes and the girl receives over two dozen lashes before her boss decides the session is over. ',
          );
        }
        text(' ');
        if (s.quest_velve === 5) {
          html(
            ' <strong>Madame:</strong> <em>' +
              "You can do better. I wanna see those butt-checks spread out like a split haalwood log, okay? That's it!</em>" +
              '<br><br><strong>Avery:</strong> <em>Mmmhpf… Yes, Madame… (slurping sounds)</em><br><br>' +
              " You'd probably judge Avery's ass-spreading satisfactory, but you don't seem to share that view with Madame, who lands at least a dozen lashes over the young woman's butt during the twenty minutes she's working your hardon. ",
          );
        }
        text(' ');
        if (s.quest_velve >= 6) {
          html(' <strong>Madame:</strong> ');
          el('em', {}, () => {
            text('Good. But you can do better. Now take Mr. ');
            show(s.pcLastName, '$pcLastName');
            text("'s cock all the way down your throat and prepare for a couple of strikes, as a performance booster.");
          });
          html(
            '<br><br><strong>Avery:</strong> <em>(Scared eyes) MMmppg…</em><br><br>' +
              " Avery does a surprisingly good job at holding still as the Madame lashes her butt red, while deepthroating your hardon the entire time. It's tremendously arousing to see her ass jerking when Madame Stuckey lands her strikes and you cannot keep yourself from landing a few squirts of precum before Avery finally gets a short breathing pause. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.bondskill <= 69 && t.ran1 === 1) {
        html('<br><br> Your <strong>Bondage skill (+1)</strong> has increased! ');
        s.bondskill += 1;
        text(' ');
      }
      text(' ');
      if (s.whipskill <= 69 && t.ran1 === 4) {
        html('<br><br> Your <strong>Flagellation skill (+1)</strong> has increased! ');
        s.whipskill += 1;
        text(' ');
      }
      text(' ');
      s.action2b = true;
      text(' ');
    }
    text('  ');
    if (s.action3 === true && s.action3b !== true) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.fuckskill;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (t.arousal >= 2) {
        s.chance -= 15;
      }
      text(' ');
      if (t.arousal <= 0) {
        s.chance -= 15;
      }
      text(' ');
      if (t.arousal <= -2) {
        s.chance -= 15;
      }
      text(' ');
      if (s.event === 2) {
        s.chance -= 15;
      }
      text(' ');
      if (s.event === 3) {
        s.chance += 25;
      }
      text(' ');
      s.pic = 13;
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      if (s.stampoints >= 5) {
        s.stampoints -= 2;
      }
      text(' ');
      if (s.event === 1) {
        text('  ');
        if (t.ran === 1) {
          text(
            'You grab hold of Ellies tight ass and fuck her holes for a good thirty minutes, alternating between deep, slow-moving thrust to outright mechanical motions that bring you dangerously close to ejaculation.',
          );
        }
        text(' ');
        if (t.ran >= 2) {
          html(
            "Ellie's tight, little ass needs a good pounding, especially considering how much you've paid for this privilege. <br>" +
              '<br>' +
              'For the next 25 minutes, you dive deep into her well-lubricated cavities, thrusting yourself into her in rough, mechanical motions that cause her to flicker and shriek almost every time.',
          );
        }
        text(' ');
        if (s.chance >= 1 && t.aff <= 70) {
          t.fuck = true;
          html('<br><br>');
          include('Success');
          html('<br><br>');
          show(t.name, '_name');
          html("'s <strong>Arousal (+2)</strong> and <strong>Affection (+1)</strong> toward you have increased! ");
          s.velve[2] += 1;
          text(' ');
          s.velve[3] += 2;
          text(' ');
        }
        html('<br><br><strong>Ellie:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('Mmmh… Ouuch… Mmmh… Yeah… (fake moan).');
          }
          text(' ');
          if (t.ran1 === 2) {
            text("(Fake smile) Oow… You're so big, Mister. Take me… Take me harder.");
          }
          text(' ');
          if (t.ran1 === 3) {
            text('Mmmh… oooh… Yes…. Mmmh… Ouch… Mmh…');
          }
          text(' ');
          if (t.ran1 === 4) {
            text("Wow… You're so… You're so… Big… Mmh…");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        text('  ');
        if (t.ran === 1) {
          html(
            'You place yourself behind Freya and thrust your manhood deep inside her ass – causing the girl to utter a loud shriek of surprise. Or at least you thought it was her ass – the tightness of her pussy as it envelops around your manhood feels almost like a clenching sphincter. <br>' +
              '<br>' +
              "Poor girl – it's obvious she's of the delicate sort, highly unsuited for a life tied to bondage devices down in deep cellars.",
          );
        }
        text(' ');
        if (t.ran >= 2) {
          text(
            "You place yourself behind the girl and carefully thrust your manhood inside her pussy, which opens after some initial resistance. It's delightfully tight, in a way that's more pleasing to customers than Freya herself. It cannot be easy being so delicate when working as a velverette.",
          );
        }
        html('<br><br><strong>Freya:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('Aw… Aw… Mmmh… Easy… Please.');
          }
          text(' ');
          if (t.ran1 === 2) {
            text("Please… Take it easy. OOUCH! That's my cervix. Too deep. Please.");
          }
          text(' ');
          if (t.ran1 === 3) {
            text('Okay… Slowly… SLOW DOWN! Ouch!');
          }
          text(' ');
          if (t.ran1 === 4) {
            text('MMmh… (moan of discomfort)… Ooow… Easy, please, Sir.');
          }
          text(' ');
        });
        text(' ');
        if (s.chance >= 1 && t.aff <= 70) {
          html('<br><br>');
          t.fuck = true;
          include('Success');
          html('<br><br>');
          show(t.name, '_name');
          html("'s <strong>Arousal (+2)</strong> and <strong>Affection (+1)</strong> toward you have increased! ");
          s.velve[4] += 1;
          text(' ');
          s.velve[5] += 4;
          text(' ');
        }
        text(' ');
        s.velve[5] -= 2;
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        text('  ');
        if (t.ran === 1) {
          text(
            'Kasey begs you to take her in the ass as you make your intentions clear. And not wanting to disappoint your squirming victim, you press your ',
          );
          if (s.cock >= 3) {
            text('huge');
          } else {
            text('throbbing');
          }
          html(
            ' manhood deep inside her rectal cavity, causing her to utter a loud shriek of both pain and excitement. <br>' +
              '<br>' +
              ' You continue fucking her for a good 20 minutes, alternating between slower motions and rougher thrusts, carefully keeping yourself just below the point of dipping over.',
          );
        }
        text(' ');
        if (t.ran >= 2) {
          text(
            'You decide to fuck Kasey the old-fashioned way – from behind, and start by tasting both her cavities with your throbbing manhood. Your initiative is wholeheartedly welcomed by Kasey, who squirms and moans from pleasure as you pound her – for a good 30 minutes before you come too close to ejaculation and have to pull out. ',
          );
        }
        text(' ');
        if (s.chance >= 1 && t.aff <= 70) {
          html('<br><br>');
          t.fuck = true;
          include('Success');
          html('<br><br>');
          show(t.name, '_name');
          html("'s <strong>Arousal (+3)</strong> and <strong>Affection (+3)</strong> toward you have increased! ");
          s.velve[6] += 3;
          text(' ');
          s.velve[7] += 3;
          text(' ');
        }
        html('<br><br><strong>Kasey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('Oooh… Fuck… Yess…. Mmmh…');
          }
          text(' ');
          if (t.ran1 === 2) {
            text("That's it… You're so big, Sir. I love your cock.");
          }
          text(' ');
          if (t.ran1 === 3) {
            text('Mmmmh… Please, let me taste your juice. Cum in my face. I beg you.');
          }
          text(' ');
          if (t.ran1 === 4) {
            text(
              "Please… Please, Sir, let me taste your manjuice. I haven't eaten proper food for days. I'm so…. Mmmh… Hungry…",
            );
          }
          text(' ');
        });
        text(' ');
        s.velve[7] += 3;
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        html('  <strong>Madame:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.quest_velve === 4) {
            text(
              "Okay, doll, it's time to show our stallion how good you are. Get down here and work my wet pussy while Mr. ",
            );
            show(s.pcLastName, '$pcLastName');
            text(' takes you in the ass. Move it.');
          }
          text(' ');
          if (s.quest_velve === 5) {
            text(
              "Okay. It's time to get intimate again. Crawl down here to mommy and get that tongue working, doll. Oh, by the way - how's that butt of yours feeling? I forgot to congratulate you on losing your anal virginity last time. What a thing! You can count yourself as an adult now. Well. It's time for our stallion to try it out one more time.",
            );
          }
          text(' ');
          if (s.quest_velve >= 6) {
            text('You know the drill, girl. Crawl down here and lick my pussy. While Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(" explores your ass again. Mmmh… Yeah. That's it. Give mommy a wet, soaking kiss, will you?");
          }
          text(' ');
        });
        html('<br><br><strong>Avery:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.quest_velve === 4) {
            text(
              "(Scared eyes) No… Please. Okay, but promise he'll be careful. I've never had a man inside my butt before. Please! I'm so tight. ",
            );
            if (s.cock >= 3) {
              text("And… And he's huge!");
            }
          }
          text(' ');
          if (s.quest_velve === 5) {
            text("It's still very sore, mo… Madame. I… I don’t know if… Alright. But he must be careful. Okay, Mr. ");
            show(s.pcLastName, '$pcLastName');
            text("? I'm ready. Let me just… park my tongue where it belongs first.");
          }
          text(' ');
          if (s.quest_velve >= 6) {
            text('Yes, Madame. My ass and tongue are both ready for you. F… Fuck me really good now, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. Don’t hold back on anything.');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.quest_velve === 4) {
          text(
            "The girl didn’t lie - pressing through Avery's ass is indeed a challenge and she squirms from pain and discomfort as you lodge your cock deep inside her intestines. Her tightness works to her advantage, however; you have to be really careful and slow, as speeding up your thrusts would make you ejaculate in no time. ",
          );
          s.mctakeanalvirgin += 1;
        }
        text(' ');
        if (s.quest_velve >= 5) {
          text(
            "Planting yourself inside Avery's tight asshole is a delightful experience. But once again, the risk of a premature ejaculation holds you back – just watching the young girl licking a woman more than twice her age is enough to make precum start oozing out from your shaft.",
          );
        }
        text(' ');
      }
      text(' ');
      s.action3b = true;
      text(' ');
    }
    text('  ');
    if (s.action4 === true && s.action4b !== true) {
      text(' ');
      s.pic = 14;
      text(' ');
      s.hascummed = true;
      text(' ');
      s.cumbuild = 0;
      text(' ');
      if (s.event === 1) {
        html(
          "  After almost bursting out of control, you press your manhood deep into Ellie's mouth – deep enough to fill it up good but not too deep to spare her from tasting your juices. <br>" +
            '<br>' +
            ' She holds her mouth open obediently, trying to get every last droplet down her throat, desperately trying to avoid any disappointment from her customer. <br>' +
            '<br><strong>Ellie:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('(Fake smile) Mmmh… you taste so good. Thank you.');
          }
          text(' ');
          if (t.ran1 === 2) {
            text('(Nauseating, fake smile) Thank you, Sir. That t… Taste so good.');
          }
          text(' ');
          if (t.ran1 === 3) {
            text("Mmmh… You're not only big, Sir, you have the largest load I've ever tasted (fake smile).");
          }
          text(' ');
          if (t.ran1 === 4) {
            text('Thank you, Sir. Thank you so much. Are we… done?');
          }
          text(' ');
        });
        text(' ');
        if (s.mouthpl === true) {
          text(' ');
          s.velve[2] += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        html(
          "  Tears from both disgust and relief begin to swell in Freya's eyes as you press the tip of your cock into her mouth, filling it up good with four large squirts of bubbling manjuice. <br>" +
            '<br>' +
            ' She tries desperately to gulp it all down, only leaving a few drops on the floor beneath the Bondage Horse. <br>' +
            '<br><strong>Freya:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('(Faint sobbing). Oooh… God… I feel… ill…');
          }
          text(' ');
          if (t.ran1 === 2) {
            text('Please… (Gulp) Can you let me go?');
          }
          text(' ');
          if (t.ran1 === 3) {
            text("Now… Please. Let me go. I beg you. I've done everything.");
          }
          text(' ');
          if (t.ran1 === 4) {
            text('A… Are we done, Sir? Please. I feel ill. I need to lay down.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        text('  ');
        s.velve[6] += 1;
        text(' ');
        s.velve[7] += 2;
        html(
          " You decide to end your session by spraying Kasey's face, as well as the inside of her mouth, with five large squirts of manjuice. <br>" +
            '<br>' +
            " She holds her mouth wide-open, like a net, trying to catch every drop of semen her tongue manages to reach. It's obvious that she enjoys being both degraded and stuffed with her Master's spunk like a true cum-bucket. <br>" +
            '<br><strong>Kasey:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('Mmmh… Noo… I don’t want it to be over…');
          }
          text(' ');
          if (t.ran1 === 2) {
            text('Mmmh… You taste so good. Like the nectar of the Gods… Thank you, Sir.');
          }
          text(' ');
          if (t.ran1 === 3) {
            text("Mmh… Yes. Please, rub it in good. I've deserved it. I deserve punishment.");
          }
          text(' ');
          if (t.ran1 === 4) {
            text("Yeah… I'm a filthy whore… Please… Punish me. Rub it in good…");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        html(
          '  Everything is delightfully served as you make your intentions clear – Madame Stuckey pushes the tired girl toward you and holds her face in a firm grip as you dump your load into her mouth. <br>' +
            '<br><strong>Madame:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (s.quest_velve === 4) {
            text(
              "Open wide. Take your stallion's load. Yeah... That's it. Better get used to the taste of cum now, you hear? Haha… Swallow… Every last drop. Good girl!",
            );
          }
          text(' ');
          if (s.quest_velve === 5) {
            text(
              "Okay, Avery. Open wide. Yeah, that's it. Take it all. Don’t leave a single drop on the floor. You know what that means. You'll be licking cunt for ten hours straight.",
            );
          }
          text(' ');
          if (s.quest_velve >= 6) {
            text("MMmh… Open wide, girl. That's it. Take it all down your throat. You like this don’t you? Haha.");
          }
          text(' ');
        });
        html('<br><br><strong>Maid:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.quest_velve === 4) {
            text('Mmppg…');
          }
          text(' ');
          if (s.quest_velve === 5) {
            text('Mmmpph!');
          }
          text(' ');
          if (s.quest_velve >= 6) {
            text('Mmmh… Th... Thank you, Mr., ');
            show(s.pcLastName, '$pcLastName');
            text('. I love your cum so much. ');
          }
          text(' ');
        });
        html('<br><br>');
        s.quest_velve += 1;
      }
      text(' ');
      s.action4b = true;
      text(' ');
    }
    text('  ');
    if (s.action5 === true && s.action5b !== true) {
      text(' ');
      s.pic = 13;
      text(' ');
      s.hascummed = true;
      text(' ');
      s.cumbuild = 0;
      text('  ');
      if (s.event === 1) {
        html(
          "  You decide to end the session by pressing your manhood deep inside Ellie's warm pussy, filling it up with six surprisingly large squirts of manjuice. <br>" +
            '<br>' +
            ' The girl immediately starts relaxing her body when the ordeal is over, her chest heaving up and down from both relief and exhaustion. <br>' +
            '<br><strong>Ellie:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text("Mmmh… I hope I've satisfied you, Sir. Please… Don’t hesitate to ask for me again (fake smile).");
          }
          text(' ');
          if (t.ran1 === 2) {
            text('Thank you, Sir. Thank you…');
          }
          text(' ');
          if (t.ran1 === 3) {
            text('Mmmh….');
          }
          text(' ');
          if (t.ran1 === 4) {
            text('(Awkward silence).');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        html(
          "  You end Freya's agony by pressing your cock all the way inside her pussy in one, forceful push. There, parked against her cervix, you dump five large loads of manjuice that coat her womb with a whiteish mess that'll trickle out from her for hours after this session is over. <br>" +
            '<br><strong>Freya:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('(Faint sobbing).');
          }
          text(' ');
          if (t.ran1 === 2) {
            text('There… Okay. I can feel it running down my belly. Please. Untie me. I really need a break.');
          }
          text(' ');
          if (t.ran1 === 3) {
            text(
              "I… I hope I've been a good girl. So… Please… Untie me. I need to get away from this horrible device.",
            );
          }
          text(' ');
          if (t.ran1 === 4) {
            text("(Long sigh) OOw… Please. I've been a good girl. Please, untie me! It hurts being in this position.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        html(
          "  With one powerful thrust, you press yourself deep inside Kasey's butthole, which envelops around your cock in a cramping motion that almost feels like a blowjob. There, tightly parked, while feeling her sphincter moving up and down your shaft, you dump five large loads of manjuice that coat her intestines with a white mess that'll trickle down on the inside of her thighs for hours.   <br>" +
            '<br><strong>Kasey:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('Mmmh… Now… You and I are one, Master. We have joined.');
          }
          text(' ');
          if (t.ran1 === 2) {
            text('Ooh… Please. Keep it inside me. Just a little while longer.');
          }
          text(' ');
          if (t.ran1 === 3) {
            text('Mmh… I love having you inside me…');
          }
          text(' ');
          if (t.ran1 === 4) {
            text('Wow… I feel so… stuffed. I love it when a Master fills up my ass like that. Thank you!');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        html(
          "  Both you and Madame Stuckey would be considered professionals in the art of hardcore sex and there's no problem matching your orgasms as the inevitable end approaches. <br>" +
            '<br>' +
            " Madame Stuckey's pussy churns and pulsates in waves as she presses Avery's mouth harder than ever before into her wet groin – while you dump a large load inside the girl's cramping asshole.  <br>" +
            '<br><strong>Madame:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (s.quest_velve === 4) {
            text(
              "Ooh… Yeah… That's it, my dear. That's good! Work it more. Lick it clean… Mmh… Don’t be afraid. Tongue out. We're not finished. One more minute.",
            );
          }
          text(' ');
          if (s.quest_velve === 5) {
            text(
              "That's it. YEEES! Work your tongue down in mommy's pussy. That's good… Mmmh… Continue… Yeah… One more minute. You know the drill.",
            );
          }
          text(' ');
          if (s.quest_velve >= 6) {
            text(
              "Mmh… You're such a good little whore. You really love pussy don’t you? MMh… Yes! A little bit more… Mmmh…",
            );
          }
          text(' ');
        });
        html('<br><br><strong>Maid:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.quest_velve === 4) {
            text('OOooww!');
          }
          text(' ');
          if (s.quest_velve === 5) {
            text('Nn…. Mmpph… (faint sobbing)');
          }
          text(' ');
          if (s.quest_velve >= 6) {
            text('Mmmh… Ye…. Mmmh… You taste so good, mommy. Mmmh… Yees… (slurping sounds).');
          }
          text(' ');
        });
        html('<br><br>');
        s.quest_velve += 1;
      }
      text(' ');
      s.action5b = true;
      text(' ');
    }
    text(' ');
    if (s.action8 === true) {
      text(' ');
      s.pic = 10;
      html('  You decide to scold the girl with a slur of degrading words: <br><br>');
      if (s.event === 1) {
        text('  ');
        s.velve[2] -= 1;
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text(
              "Hmm… I think I'm relatively satisfied, but I didn’t like how you kept flinching and pulling your ass away. I'll let Madame know. She should consider a punishment for that behavior.",
            );
          }
          text(' ');
          if (t.ran1 === 2) {
            text(
              "You were okay, for a Dockgrave whore, but this wasn't worth $500. I'd wanted something more. You're a worthless pain slut. I'm gonna hire you again and make sure you get a real punishment. Just wait for me.",
            );
          }
          text(' ');
          if (t.ran1 === 3) {
            text(
              "There's still some manjuice left on the Bondage Horse. Get down and clean that up with your tongue. There shouldn’t be a trace left of me in here, understood?",
            );
          }
          text(' ');
          if (t.ran1 === 4) {
            text(
              "Alright. Get down on your knees and clean my cock. Now. It's still moist and filthy. I want it fresh and ready for my next victim. Move it!",
            );
          }
          html('<br><br>');
        });
        html(' <strong>Ellie:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text("(Empty eyes). Understood, Sir. I'll re… take any punishment that she sees fit.");
          }
          text(' ');
          if (t.ran1 === 2) {
            text(
              "I… I… I promise I'll improve. I promise. Just don’t say anything to Madame! She'll force me to eat her cunt for hours. While whipping my pussy. I beg you.",
            );
          }
          text(' ');
          if (t.ran1 === 3) {
            text('Of… of course, Sir. (Slurping and moaning sounds as Ellie does as you command her).');
          }
          text(' ');
          if (t.ran1 === 4) {
            text('Of course, right away, Sir. ');
            t.cockc = true;
          }
          html('<br><br>');
        });
        text(' ');
        if (t.cockc === true) {
          text(
            ' Ellie spends another ten minutes licking your cock and ball-sack clean from any bodily remains. She does it while constantly looking up at you with empty, obedient eyes. ',
          );
          addmins(12);
          text(' ');
          s.daycount += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        text('  ');
        s.velve[4] -= 4;
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text(
              "That ass of yours. Man… I'm gonna return. Many times. Abusing it, exploring the depths of your body. Haha!",
            );
          }
          text(' ');
          if (t.ran1 === 2) {
            text(
              "You're such a cute, young girl. I'm gonna return, for sure. Plowing through that body of yours was a grand experience.",
            );
          }
          text(' ');
          if (t.ran1 === 3) {
            text(
              "I think you need to ramp up your training, young lady. I've met many teenagers that are much, much more compliant than you. I'll speak to Madame, make sure she… fills up your schedule.",
            );
          }
          text(' ');
          if (t.ran1 === 4) {
            text(
              "I enjoyed abusing you. I'll return. For sure. That ass of yours have made me a habitué – so, you'll see a lot more of me (evil smile).",
            );
          }
          html('<br><br>');
        });
        html(' <strong>Freya:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text("Damn… You're… sick. Perverted. Just like the rest of all men here in Ikaanos.");
          }
          text(' ');
          if (t.ran1 === 2) {
            text(
              "Fuck y… Hah. You're just like the rest. A Spheremaster, for sure. The rotten fruits of Raana. Please. Leave me alone. I need to clean myself up.",
            );
          }
          text(' ');
          if (t.ran1 === 3) {
            text('No, please. Don’t do that! My body is already pushed to its breaking point! Damn you!');
          }
          text(' ');
          if (t.ran1 === 4) {
            text('Yeah… Okay… (Whisper) Fuck you too…');
          }
          html('<br><br>');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        text('  ');
        s.velve[6] += 2;
        text(' ');
        s.velve[7] += 2;
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text(
              "You really are a true pain slut, aren’t you? Well, next time, I'm gonna push you to the limits. Trust me. And you're gonna love it.",
            );
          }
          text(' ');
          if (t.ran1 === 2) {
            text(
              "Oh, you cum-loving, ass-stretching little bitch. This was a true pleasure. Next time, I'm gonna push you into an ecstasy you've never felt before.",
            );
          }
          text(' ');
          if (t.ran1 === 3) {
            text(
              "Oh, we're not finished. Lick my balls clean while I indulge in this fine whiskey someone left down here.",
            );
          }
          text(' ');
          if (t.ran1 === 4) {
            text(
              "You did good. But not good enough for two thousand bucks. I'm gonna speak to Madame and make sure she punishes you. I be you're gonna like that.",
            );
          }
          html('<br><br>');
        });
        html(' <strong>Kasey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text("Oh, I'm so looking forward to that, Sir (smile). You're welcome back any time.");
          }
          text(' ');
          if (t.ran1 === 2) {
            text(
              "Oh, I'd love that. Make sure to abuse me, really, really hard, okay. Please, promise me that! (smile)",
            );
          }
          text(' ');
          if (t.ran1 >= 3) {
            text('Of course, Sir. My pleasure (smile).');
            t.oralf = true;
          }
          text(' ');
        });
        text(' ');
        if (t.oralf === true) {
          html(
            '<br><br>' +
              " For almost twenty minutes, while drinking your complimentary whiskey, the sweat-covered, but still very eager girl, performs an exquisite blowjob, using her tongue to clean up every single drop of sweat and other body-fluids from your flaccid hardon. It's another delightful experience that puts your mind at ease. <br>" +
              '<br> You have regained <strong>3 Stamina Points!</strong>',
          );
          s.stampoints += 3;
          text(' ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        text('  ');
        if (s.quest_velve === 5) {
          text(' XXX Talk after first session. ');
        }
        text(' ');
        t.nosextalk = 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action9 === true) {
      text(' ');
      s.pic = 10;
      html(
        ' You spend roughly ten minutes talking to the exhausted girl, trying to sound as relaxed and compassionate as you possibly can: <br>' +
          '<br>',
      );
      if (t.aff >= 40) {
        t.noar = true;
      }
      if (s.event === 1) {
        text('  ');
        s.velve[2] += 2;
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 <= 2) {
            text(
              "So… For how long have you worked here? What's your background before becoming a famous velverette (smile)?",
            );
          }
          text(' ');
          if (t.ran1 >= 3) {
            text('What do you think about this place? Mr. Finnegan? Madame? They treat you nicely?');
          }
          text(' ');
        });
        html('<br><br><strong>Ellie:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 <= 2) {
            if (t.aff >= 40) {
              html(
                'Well… I\'ve been here for over six years. Yeah. Six years ago, I came here. My former Master sold me. They made me into one of Nakamura\'s escorts. Then, he… grew tired of me and I was sent into the "stables", as they call this place. <br>' +
                  '<br>' +
                  " And there's not much to talk about my past, really. My parents were poor. We lived in a sod house out on the plains between Lake City and Ikaanos, farming the lands, caring for the cattle. Then, one day… my asshole of a father decided to sell me, because I was blond and he… said blond kids are more valuable. He also said that my mother's been with another man because my hair was too bright. The man who purchased me was the same Master who made me end up here… <br>" +
                  "<br> Yeah. That's my story.",
              );
            } else {
              html(
                "Oh… I was just a simple girl. Nothing worth mentioning. Been here for a couple of years I think. Well… Okay. Need to… prepare myself for another customer. If you'd excuse me.<br>" +
                  '<br>',
              );
              el('strong', {}, () => {
                text('You need to raise ');
                show(t.name, '_name');
                text("'s Affection if you want to reveal more information!");
              });
            }
          }
          text(' ');
          if (t.ran1 >= 3) {
            if (t.aff >= 40) {
              html(
                "Nicely? I'm gonna be honest with you, Sir, because I like you. You're a regular that's not too… rough with me. I… (whisper) despise them. We're about half a dozen girls down here and we have to service at least twenty men every single day. We're tested to our absolute physical limits, if you know what I mean. (sigh) <br>" +
                  '<br>' +
                  "And Mr. Finnegan… he's… a sad creature, really, more interested in money than pussy. The Asians are taking over his business, they're devouring the last strong Irish bastion in Ikaanos. Finnegans, Walsh House, The O'Connors – all slowly eaten alive by House Nakamura.",
              );
            } else {
              html(
                "Ooh. Yeah. They're the best. Treat me kindly (fake smile). Okay. I need to go. Could… please excuse me?<br>" +
                  '<br>',
              );
              el('strong', {}, () => {
                text('You need to raise ');
                show(t.name, '_name');
                text("'s Affection if you want to reveal more information!");
              });
            }
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        text('  ');
        s.velve[4] += 3;
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 <= 2) {
            text(
              'So… How long have you been here? You look a bit misplaced. Who were you before deciding on becoming a velverette?',
            );
          }
          text(' ');
          if (t.ran1 >= 3) {
            text("How's Madame and Mr. Finnegan treating you? And Nakamura's men? They're okay?");
          }
        });
        html('<br><br><strong>Freya:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 <= 2) {
            if (t.aff >= 40) {
              text('Okay, Mr. ');
              show(s.pcLastName, '$pcLastName');
              html(
                '. I\'m gonna be honest with you. I\'ve been here for over a year now. I, ehm, started as an escort and blowjob artist up in The Velvet Room but was sent down here some months ago to… "improve" my training and obedience. Haha. Fuck. <br>' +
                  '<br>' +
                  " I was sentenced to life, as I've probably mentioned before… For… Fighting for the people of Ikaanos. I was there! Up in the Mastersphere. Together with Commander Bianchi. I was one of her soldiers. One of the few who survived. Now… I'm paying the price for that. ",
              );
            } else {
              html(
                "Deciding? Ha. I was imprisoned for life – for a crime I don’t even consider a crime. Well. Thanks for asking. Most guys treat me like a sex toy. Haha. I guess that's technically what I am. (long pause) Excuse me, I need to get back to my chambers.<br>" +
                  '<br>',
              );
              el('strong', {}, () => {
                text('You have to raise ');
                show(t.name, '_name');
                text("'s Affection if you want to reveal more information!");
              });
            }
          }
          text(' ');
          if (t.ran1 >= 3) {
            if (t.aff >= 40) {
              html(
                "Haha! Again, with all these jokes. I'm gonna speak in a normal tone here. They can't make my life any worse. I have nothing to do with Mr. Finnegan. He's a businessman upstairs. My \"mistress\" is Madame Stuckey, and she's the cruelest bitch you can imagine. Sometimes, she picks out unfortunate girls and have sex with them, down here.<br>" +
                  '<br>' +
                  " And Nakamura? Well, he and his men have free access to us. Fortunately, they like blond girls so it's Ellie, Fiona and Marabelle who take the most pounding, if you know what I mean. <br>" +
                  '<br>' +
                  " Oh, God, I can't wait to get out of here. Madame Stuckey said our contract expires when we reach 35. Haha. Damn. More than 16 years left.",
              );
            } else {
              html(
                'Haha! That was the funniest joke I\'ve heard in years. … Okay. Excuse me. I have to prepare myself. You never know what\'s coming up next in a place like this. And, ehm, thanks for seeing me as "some form" of person, at least.<br>' +
                  '<br>',
              );
              el('strong', {}, () => {
                text('You need to raise ');
                show(t.name, '_name');
                text("'s Affection if you want to reveal more information!");
              });
            }
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        text('  ');
        s.velve[6] += 2;
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 <= 5) {
            text(
              "So, please, tell me, Kasey, how long have you worked here? How many men have you serviced? What's your record? Haha. If you don’t mind me asking.",
            );
          }
          text(' ');
        });
        html('<br><br><strong>Kasey:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 <= 5) {
            if (t.aff >= 40) {
              html(
                'Oh, no worries at all, Sir. <br><br>' +
                  " I've been a velverette for almost five years now. And I'm loving every minute of it. My former Master trained me well in how to… appreciate corrupted acts so I dived straight into the snake pit as I came here. <br>" +
                  '<br> And records? Well… ',
              );
              if (t.ran1 === 1) {
                html(
                  'Oh. This one time, during a grand Skyguard celebration upstairs, I took over 80 loads of cum in a single night. Haha. I didn’t have to eat the next day. I was so full.  <strong>' +
                    '(1/4)</strong>',
                );
              }
              text(' ');
              if (t.ran1 === 2) {
                html(
                  "Hmm. Oh, this one time, a duo of Spheremasters hired me for three days down here in one of the playrooms. You'd imagine they'd eventually pass out or take a night break. But no… They were shooting Denar-X, fucking me senseless for 72 hours straight. That really put my corruption to the test. It was three years ago, so I was younger than what I am now, but still… They made me orgasm at least fifty times. Haha. Oh. Shit. I still remember it so vividly. <strong>" +
                    '(2/4)</strong>',
                );
              }
              text(' ');
              if (t.ran1 === 3) {
                html(
                  'Oh. Mr. Sullivan. One of my former patrons. Speaking of records! He, ehm, hired me, sometimes daily; obsessed with trying to find out my limits and pushing the female body to its breaking point. <br>' +
                    '<br>' +
                    "He was especially interested in improving my ability to hold my breath. 20 or 30 times per session, he'd push his manhood down my throat, slowly counting the seconds. He said \"wiggle your little ass if you're close to passing out\", which I did, often without any reaction. But it trained me. At my prime, I could hold my breath for almost five minutes (proud smile). Yeah. I could probably not top that today, I'm afraid.  <strong>" +
                    '(3/4)</strong>',
                );
              }
              text(' ');
              if (t.ran1 === 4) {
                html(
                  'Oh. This isn’t a record belonging to me, specifically, but I was sort of exposed to it. You\'ve ever heard of Tommy Reingard? The man with Ikaanos biggest cock? He was here once, asking Madame for a girl whose butt could take his manhood. Of course, I was the one who took it, its complete "girth", haha, fully inserted all the way up my ass (smile).<br>' +
                    '<br>Ehm, people say its diameter was ',
                );
                if (s.measure === 1) {
                  text('nine centimeters');
                } else {
                  text('3.5 inches');
                }
                html(
                  " and that he's 1/16 beryll monkey. Haha, that's what I heard! Honestly! Oh, and my ass? It… became a bit sore, sure, but getting pounded by Tommy Reingard was one of my most special experiences ever and I really enjoyed it. <strong>" +
                    '(4/4)</strong>',
                );
              }
              text(' ');
            } else {
              html(
                'Haha. No worries, Sir (smile).<br><br>' +
                  " Well, I can't tell you my trade secrets now, can I? And besides, time's running out. I need to prepare myself for another customer. Take care, love, and please, come again.<br>" +
                  '<br>',
              );
              el('strong', {}, () => {
                text('You need to raise ');
                show(t.name, '_name');
                text("'s Affection if you want to reveal more information!");
              });
            }
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        text('  ');
        t.nosextalk = 2;
        text(' ');
        if (s.quest_velve >= 6) {
          text(' Talk after multiple sessions. ');
          if (t.ran === 1) {
            text('xx');
          }
          text(' ');
          if (t.ran === 2) {
            text('xx');
          }
          text(' ');
          if (t.ran === 3) {
            text('xx');
          }
          text(' ');
        }
        text(' ');
        if (s.quest_velve === 5) {
          text(' XXX Talk after first session. ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action9b === true) {
      text(' ');
      t.noar = true;
      text(' ');
      s.pic = 15;
      text(' ');
      if (s.quest_velve === 5) {
        html(
          ' Avery has crawled into a corner, desperately trying to rid herself from the juices you and Madame Stuckey have left all over, and inside, her young body. <br>' +
            '<br>' +
            ' She does it with a nervous determination, eyes hopeful, knowing that her chores are permanently done here at The Velvet Room. <br>' +
            '<br>' +
            " Or at least she thought they were – until Madame Stuckey's words pull her down into despair once again: <br>" +
            '<br><strong>Madame:</strong> <em>' +
            "I'm not satisfied, Miss Dixon. You were sobbing, trembling and hesitating. Far from what we agreed upon. When our Stallion is ready, we'll have one other session. Hopefully the last one. Okay?</em>" +
            '<br><br><strong>Avery:</strong> <em>' +
            "(Sobbing) You… You can't be serious! I took his load. I took… I pressed my tongue so deep into your old snatch I couldn’t breathe!</em>" +
            '<br><br><strong>Madame:</strong> <em>' +
            "One more word from you and I'll cancel our deal, okay? You want to go work with Freya and the other girls?</em>" +
            '<br><br><strong>Avery:</strong> <em>' +
            "Eh… No… Sorry, Madame. I'm really sorry. I'll go to my chores now. Please, forgive me.</em> ",
        );
      }
      text(' ');
      if (s.quest_velve === 6) {
        html(
          ' After fighting a wave of nausea, lying curled up on the floor, Avery straightens her back and looks up at Madame Stuckey with hopeful eyes. <br>' +
            '<br><strong>Madame:</strong> <em>' +
            "What? Oh… Sorry, I don’t know how to say this, doll, but unfortunately, we'll have to do all this one more time. It's getting better. Just not good enough. Next time will be the last. I promise.</em>" +
            '<br><br><strong>Avery:</strong> <em>' +
            "(Faint sobbing) I… I've done everything my body can endure. Wh… What more do you ask from me?</em>" +
            '<br><br><strong>Madame:</strong> <em>' +
            "It's the smaller things. The position of your butt-checks, your inability to hold your breath. The fact that your tongue is not deep enough inside my pussy. You'll get there next time. I believe in you.</em>" +
            '<br><br><strong>Avery:</strong> <em>' +
            "Oh… Okay… Whatever, Madame. I'll get back to my chambers now. I need to clean myself up.</em> ",
        );
      }
      text(' ');
      if (s.quest_velve === 7) {
        html(
          " Avery lies still on the floor, completely exhausted. When she looks up at Madame Stuckey, her gaze tells you nothing; there's no despair, no hope. Not even disgust. <br>" +
            '<br> The Madame moves over to the cum-soaked girl and squats right next to her. <br><br><strong>' +
            'Madame:</strong> <em>' +
            "Avery… Listen to me. You've been a really, really good girl. We'll have one more session. The last one. Okay? I promise. I know you'll reach perfection next time. It's so close!</em>" +
            '<br><br><strong>Avery:</strong> <em>Mmh… Yes, Madame. Whenever you deem me ready. May I go?</em><br>' +
            '<br><strong>Madame:</strong> <em>' +
            "Yes. Go grab yourself some big carrots, a cucumber and a banana from the girl's food storage. You've earned it.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.quest_velve === 8) {
        text(' ');
        s.action11b = true;
        html(
          " For some reason, Avery doesn’t want it to end. When you pull your throbbing hardon out from her body, she continues to cling onto you, desperately seeking the same satisfaction she's just granted her abusers. <br>" +
            '<br><strong>Avery:</strong> <em>' +
            "Please, please, Sir. I want more. I want to… have… release. My body feels so strange. It's tingling all over…</em>" +
            '<br><br><strong>Madame:</strong> <em>' +
            "There, there, Avery. Slow down. You're not having an orgasm until I say you're allowed. Got it?</em>" +
            "<br><br><strong>Avery:</strong> <em>Yes, yes ma'am.</em><br><br><strong>Madame:</strong> <em>" +
            "Oh my sweet, little girl. You have so much to learn. But you're already so good. You've passed the test. You're free to go.</em>" +
            '<br><br><strong>Avery:</strong> <em>' +
            "I… I'll go… But… not yet. I don’t feel… finished here. I feel there's something stuck inside me. Like a wild animal that needs to get out!</em>" +
            '<br><br><strong>Madame:</strong> <em>' +
            "You don’t have to worry. We'll release that animal. Eventually. I'll help you.</em><br><br>" +
            ' Madame Stuckey then looks up at you and says: <br><br>',
        );
        el('em', {}, () => {
          text('Thank you for your help, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ". Your services will no longer be required. Miss Dixon here is now my own private little… matter. You know the way out. You're welcome back anytime if you want to use our regular girls.",
          );
        });
        text(' ');
        s.pic = 16;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action11c === true) {
      html(
        ' <strong>You:</strong> <em>' +
          "I… I thought this was a long-term project? I must've misheard you. I'll be wholeheartedly sorry if I never get to see Avery again.</em>" +
          '<br><br><strong>Madame:</strong> <em>' +
          "Oh, don't cry over spilled milk, my friend. There are thousands of fuckgirls out there. For a man like you, a horde of young pussy stands ready, waiting to fill out that void of yours.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "I guess you're right. Anyway, thank you. I'd lie if I said I was leaving this place without inspiration.</em>" +
          '<br><br><strong>Madame:</strong> ',
      );
      el('em', {}, () => {
        text("Yes. And we'll meet again, Mr. ");
        show(s.pcLastName, '$pcLastName');
        text('. Don’t worry.');
      });
      html(
        '<br><br><br><center> <div class="green blink_me">NEW TRAIT GAINED!<br> (Touch of Adonis)</div>' + ' </center>',
      );
      s.plimp[5] = 1;
      s.pic = 17;
      s.action11b = false;
    }
    text(' ');
  }
  text(' ');
  if (s.intalk === true) {
    text(' ');
    if (s.adpos2 === 0 && s.adpos3 === undefined) {
      html(
        " You notify the barkeeper that you'd like to have a word with Madame Stuckey, proprietrix of The Velvet Room. <br>" +
          '<br>' +
          ' It takes less than thirty seconds before the tall, aging woman emerges from a hidden door behind the counter. <br>' +
          '<br><strong>Madame Stuckey:</strong>',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Yes, how may I help you?');
        }
        text(' ');
        if (t.ran === 2) {
          text('Hello, Sir. How may I assist you?');
        }
        text(' ');
        if (t.ran >= 3) {
          text('Ah. Yes. ');
          if (t.disp_mam <= 15) {
            text('Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(' is it?');
          } else {
            text('Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. You honor me. How can I help you?');
          }
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 1 && s.adpos3 === undefined) {
      html(
        ' <strong>You:</strong> <em>' +
          "I'd like to know more about this place. It's very… unique. Almost fascinating.</em><br><br><strong>" +
          'Madame Stuckey:</strong> <em>' +
          "Oh. (laughter). The Velvet Room fascinates a lot of people. From all parts of society. This room can house any person from brimstone foremen to a member of the high nobility. I've seen, and served, all sorts of men here. <br>" +
          '<br>' +
          " And we've been around for ages. At least thirty years. If not more. Mr. Finnegan's father founded The Velvet Room around the same time Emerald City started to become… too posh for housing establishments like this one. What we offer here is an exotic experience. A journey into the boundaries of depravity. You'll have to go to The Mastersphere in order to find something that could match what we offer. And I've worked here for over 15 years. Never as a velverette, fortunately, but I do pull the strings in many of the games paying customers come here for. </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos2 === 2 && s.adpos3 === undefined) {
      html(
        '<strong>You:</strong> <em>' +
          "So, ma'am, you don't happen to be in need of any slaves at the moment?</em><br><br><strong>" +
          'Madame Stuckey:</strong> <em>' +
          'Sorry, Mr. Finnegan supplies me with whatever I need "downstairs". Speak to him if you want to sell any of your merchandise.</em>' +
          ' ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.adpos3 >= 1) {
    text(' ');
    t.noar = true;
    text(' ');
    if (s.quest_velve === 2) {
      text(' ');
      t.showpic = 1;
      html(
        ' <strong>You:</strong> <em>' +
          "Madame Stuckey. A pleasure to meet you again. I received your letter and now I'm here, as you wished. What matter was it that you wanted to discuss?</em>" +
          '<br><br>' +
          ' Madame Stuckey smiles and immediately starts guiding you over to one of the unoccupied booths in the great hall. <br>' +
          '<br><strong>Madame:</strong> ',
      );
      el('em', {}, () => {
        text("(Low voice) I'm glad you could make it, Mr. ");
        show(s.pcLastName, '$pcLastName');
        html(
          ". Let me start by saying how glad I am to have you as one of our prominent customers. You've really familiarized yourself with… the girls working here. My lovely velverettes. Haha. <br>" +
            '<br>' +
            ' I especially like the way you\'ve been treating some of them – how you… "handle" Freya and little Blondie, if you know what I mean. Ehm. I won\'t get into any details but… I was wondering if you, as a token of my appreciation, would like to indulge in a private session together with me and another girl that regular customers never get to touch. <br>' +
            '<br>' +
            " I've been searching for a good match in regards to this lovely little threesome and I think you'd fit the bill just perfectly. ",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.quest_velve === 3) {
      text(' ');
      t.showpic = 2;
      text(' ');
      if (s.adpos3 === 2) {
        html(
          ' <strong>You:</strong> <em>That sounds delightful. Count me in, Madame (smile).</em><br><br><strong>' +
            'Madame:</strong> ',
        );
        el('em', {}, () => {
          html(
            "Lovely. The girl I'm referring to works as a cleaning maid here at The Velvet Room. In fact, she's the daughter of Mr. Dixon, my former boss and… haha… tormentor, before the old geezer got himself \"purged\" after the Bianchi incident. I'd love to introduce her to the depravity she's been forced to clean up for these past one and a half years she's been my employee.<br>" +
              '<br>' +
              " Oh, here she is. Avery! Come. I've finally found our stallion. Delightful, isn’t it? (sinister smile) <br>" +
              "<br> Alright. Whenever you're ready, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text('!');
        });
        html(
          '<br><br><strong>Avery:</strong> <em>' +
            "(Nervous smile) H… Hello, mister. I'm happy to make your acquaintance.</em><br><br><br>" +
            '<div class="blink_me"><center><strong>New Velverette option unlocked!</strong></center></div>',
        );
        s.quest_velve = 4;
        delete s.adpos3;
      }
      text(' ');
      if (s.adpos3 === 3) {
        html(
          ' <strong>You:</strong> <em>' +
            "Hmm… I prefer to be alone with whomever I'm using. I don’t like sharing power, f you know what I mean. We'll see. Thank you for the offer, Madame.</em>" +
            '<br><br><strong>Madame:</strong> ',
        );
        el('em', {}, () => {
          html(
            "I see. Well, the girl I'm referring to works as a cleaning maid here at The Velvet Room. In fact, she's the daughter of my former boss, before the old man got himself \"purged\" after that stupid Aria Bianchi incident. I'd love to introduce her to the depravity she's been forced to clean up for these past one and a half years she's been my employee.<br>" +
              '<br>' +
              "  Oh, here she is. Avery! Come. I've finally found our stallion. Sexy, isn’t he? (sinister smile) <br>" +
              '<br> Alright. Whenever you change your mind, Mr. ',
          );
          show(s.pcLastName, '$pcLastName');
          text('!');
        });
        html(
          '<br><br><br><div class="blink_me"><center><strong>New Velverette option unlocked!</strong></center>' +
            '</div><br><br> Your <strong>Influence (+100)</strong> has increased!<br>',
        );
        s.credit += 100;
        s.quest_velve = 4;
        delete s.adpos3;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.dockprost === true) {
    text(' ');
    addmins(18);
    text(' ');
    s.daycount += 3;
    text(' ');
    if (s.npc.av20.dayblock !== undefined) {
      text(' ');
      if (s.npc.av20.dayblock === 11 && s.daycount <= 200) {
        t.lorenwhore = true;
      }
      text(' ');
    }
    text(' ');
    if (s.npc.av22.dayblock !== undefined) {
      text(' ');
      if (s.npc.av22.dayblock === 11 && s.daycount <= 200) {
        t.enyawhore = true;
      }
      text(' ');
    }
    text(' ');
    if (s.npc.av18.dayblock !== undefined) {
      text(' ');
      if (s.npc.av18.dayblock === 11 && s.daycount <= 200) {
        t.laikawhore = true;
      }
      text(' ');
    }
    html(' You look around the great hall for a hole that can offer you a quick release.<br><br>');
    if (t.ran2 === 1) {
      text(
        " Two minutes later, you're able to catch one of the many denaar whores that roam this location looking for enough gold to purchase their next fix.",
      );
    }
    text(' ');
    if (t.ran2 === 2) {
      if (t.enyawhore === true) {
        text(
          'By chance, Enya, one of your assigned prostitutes, is currently working this location. She moves over to you after understanding your desire to get your load off.',
        );
        t.enya = true;
        text(' ');
      } else {
        text(
          "A meager-looking girl who's currently working this location immediately understands your intentions and moves over to you. She's probably here to provide for her family as there's no sign of drug addiction in her surprisingly clean-looking face. ",
        );
      }
    }
    text(' ');
    if (t.ran2 === 3) {
      if (t.laikawhore === true) {
        t.laika = true;
        text(
          "By chance, Laika, one of your assigned whores, is currently working at Dockgrave Tavern. She moves over to you, slowly and hesitantly, more or less forced to satisfy you with her mouth. A freelance whore that won't accept a customer in a place like this will get instantly booted – even if her customer would reek like a dead corpse.",
        );
      } else {
        text(
          "After your intentions become clear, a cute-looking girl, who's probably older than what she appears, beckons you to a secluded corner further inside the tavern. Her eyes are heavy with experience and tough life-lessons, with a mouth that's extremely appealing.",
        );
      }
    }
    text(' ');
    if (t.ran2 === 4) {
      if (t.lorenwhore === true) {
        text(
          "By chance, Loren, a woman you've recently been pimping in The Docks neighborhood, happens to be active inside Dockgrave Tavern. She moves over to you with a broad smile on her face, ready to clean your cock with her tongue just like she'd do with any other customer.",
        );
        t.loren = true;
        text(' ');
      } else {
        text(
          'It takes less than half a minute before your caught by one of the many scanty, yet youthful whores working this location. Her resin-soaked eyes looks up at you, framed by an obsequious smile.',
        );
      }
    }
    text(' ');
    if (t.ran2 === 5) {
      text('It takes less than a minute before one of the more experienced whores approaches you with a wry smile.');
    }
    text(' ');
    if (t.ran2 === 6) {
      text(
        "You're soon approached by one of Mr. Finnegan's own whores, who's adorned with a green medallion telling the rougher clientele to keep their hands away. She looks at you with a wry smile while inspecting your body from head to toe.",
      );
    }
    text(' ');
    if (t.ran2 === 2 && t.enya === true) {
      t.stop = true;
      html('<br><br><strong>Enya:</strong>');
      el('em', {}, () => {
        text(' ');
        if (t.ran1 === 1) {
          text(
            "Hey, boss. Let's move over here, to my own little booth (smile). Haha. Didn’t expect to catch you here of all places. I thought you were a Furry guy?",
          );
        }
        text(' ');
        if (t.ran1 === 2) {
          text('Wow. Didn’t expect to see you here. Okay. You know the drill (smile).');
        }
        text(' ');
        if (t.ran1 === 3) {
          text('Ooh… Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ". My pimp out inspectin' his workers? Haha, so.. You want a taste of the merchandise? Come, I'll blow your cock over here in the corner.",
          );
        }
        text(' ');
        if (t.ran1 === 4) {
          text(
            "Hey, if it isn’t Master pimp, out inspecting his wares. Okay, I know what you want. Let's move over here, get some privacy. I need a good chunk. Starting to get hungry.",
          );
        }
        text(' ');
      });
      html(
        '<br><br>' +
          ' There\'s no doubt about it – the girl is a skilled blowjob artist and moves her "customer" into a state of frantic ecstasy almost right away, stroking her tongue around your shaft like a snake caught in a trap.  ',
      );
    }
    text(' ');
    if (t.ran2 === 3 && t.laika === true) {
      t.stop = true;
      html('<br><br><strong>Laika:</strong>');
      el('em', {}, () => {
        text(' ');
        if (t.ran1 === 1) {
          text("Hey, Tuwa. Need a release, I see? Let's move into a more secluded corner. Here, follow me.");
        }
        text(' ');
        if (t.ran1 === 2) {
          text(
            "Oh, Master. I… I did not expect to see you here. Are you in need of satisfaction? Come, let's get inside the corridor over there.",
          );
        }
        text(' ');
        if (t.ran1 === 3) {
          text(
            'Master Tuwa. Welcome to my place. Are you in need of satisfaction? I am your girl, it seems (awkward smile).',
          );
        }
        text(' ');
        if (t.ran1 === 4) {
          text('So, Master. You want me to satisfy you, I guess? Okay. Follow me.');
        }
        text(' ');
      });
      html(
        '<br><br>' +
          ' Laika takes you into a secluded part of Dockgrave Tavern, where her narrow throat immediately offers you exactly what was needed. Despite her awkward unwillingness to satisfy you, the motions are tremendously pleasant and move you into a state of ecstasy right away. ',
      );
    }
    text(' ');
    if (t.loren === true && t.ran2 === 4) {
      t.stop = true;
      html('<br><br><strong>Loren:</strong>');
      el('em', {}, () => {
        text(' ');
        if (t.ran1 === 1) {
          text(
            'Hey, Mister, you look weary? Been losing too many poker games? Haha. Let me give you some balm for that.',
          );
        }
        text(' ');
        if (t.ran1 === 2) {
          text("Oh, Master. Look who's here. My favorite customer. Haha.");
        }
        text(' ');
        if (t.ran1 === 3) {
          text('Well, well, if it isn’t Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            " himself, strolling around inspecting his workers? I have to admit I'm getting fairly used to this (smile).",
          );
        }
        text(' ');
        if (t.ran1 === 4) {
          text('Wow. Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. What are you doing here? Haha. Guess we both are in luck.');
        }
        text(' Follow me. ');
      });
      html(
        '<br><br>' +
          ' Loren takes you to one of the corners behind the bar, where she drops her revealing panties and top before moving down on her knees. After giving your sweat-covered ballsack a good run-through with her tongue, she takes the entire manhood inside her mouth and blows you for a good ten minutes. <br>' +
          '<br>' +
          ' Those ten minutes feel like just one second, however, and you drop your load over her tongue with a sigh of disappointment.  ',
      );
    }
    text(' ');
    if (t.stop !== true) {
      t.ordi = true;
      html('<br><br><strong>Girl:</strong>');
      el('em', {}, () => {
        text(' ');
        if (t.ran1 === 1) {
          text(
            "Hey, Mister, come, let me satisfy you. I can tell you're looking for some… oral action tonight. And I happen to be a very, very hungry girl (fake smile).",
          );
        }
        text(' ');
        if (t.ran1 === 2) {
          text(
            "So, Mister, I guess you're in need of my services? I'll just fall to my knees right here on the main floor. Let me remove those pants, okay?",
          );
        }
        text(' ');
        if (t.ran1 === 3) {
          text(
            "Oh, you look so big. So hard… This will be a difficult session for me but I promise you'll leave with a feeling of satisfaction (smile).",
          );
        }
        text(' ');
        if (t.ran1 === 4) {
          text("Okay, Sir. Let's head over to that corner, in the shadows. MMh… let me unbuckle you.");
        }
        text(' ');
      });
      html(
        '<br><br>' +
          " You get exactly what you expected after the girl wraps her lips around your shaft. It's pleasant and arousing but far from the professional experience you'd get from a fully trained slave. Half of these girls are probably even freewomen. ",
      );
    }
    text(' ');
    if (t.loren !== true) {
      html(
        '<br><br>' +
          ' Roughly ten sloppy minutes pass before you finally release your load into her mouth, which she gulps down with a satisfying sound. ',
      );
    }
    text(' ');
  }
}
