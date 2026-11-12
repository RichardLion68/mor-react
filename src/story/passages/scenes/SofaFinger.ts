// Migrated from Twine passage "SofaFinger".
import { el, html, random, s, show, text } from '../../api';

export const meta = { name: 'SofaFinger', tags: [] };

export default function p_SofaFinger() {
  s.descroll = random(1, 5);
  text(' ');
  s.descroll2 = random(1, 5);
  text(' ');
  s.skillroll = random(1, 100);
  text(' ');
  s.chance = s.likeanal;
  text(' ');
  s.chance += s.likesadist;
  text(' ');
  s.chance -= s.skillroll;
  text(' ');
  if (s.likesadist >= 40) {
    s.chance += 20;
  }
  text(' ');
  if (s.masterlove >= 50) {
    s.chance += 10;
  }
  text(' ');
  if (s.likeanal <= 9) {
    s.chance -= 10;
  }
  text(' ');
  if (s.likeanal <= 19) {
    s.chance -= 10;
  }
  text(' ');
  if (s.likeanal >= 50) {
    s.chance += 10;
  }
  text(' ');
  if (s.likeanal >= 75) {
    s.chance += 10;
  }
  text(' ');
  if (s.likeanal >= 90) {
    s.chance += 15;
  }
  text(' ');
  if (s.arousal <= -8) {
    s.chance -= 10;
    text(' ');
  }
  text(' ');
  if (s.arousal <= -6) {
    s.chance -= 10;
    text('  ');
  }
  text(' ');
  if (s.arousal <= -5) {
    s.chance -= 10;
    text('  ');
  }
  text(' ');
  if (s.arousal <= -1) {
    s.chance -= 10;
    text('  ');
  }
  text(' ');
  if (s.arousal >= 1) {
    s.chance += 10;
    text('  ');
  }
  text(' ');
  if (s.arousal >= 3) {
    s.chance += 10;
    text(' ');
  }
  text(' ');
  if (s.arousal >= 6) {
    s.chance += 10;
    text('  ');
  }
  text(' ');
  if (s.arousal >= 8) {
    s.chance += 10;
    text(' ');
  }
  text(' ');
  s.descroll3 = random(1, 5);
  text(' ');
  if (s.willpower <= 0) {
    s.descroll3 -= 2;
  }
  text(' ');
  if (s.willpower <= 9) {
    s.descroll3 -= 1;
  }
  text(' ');
  if (s.willpower <= 39) {
    s.descroll3 -= 1;
  }
  text(' ');
  if (s.willpower >= 40) {
    s.descroll3 += 1;
  }
  text(' ');
  if (s.willpower >= 80) {
    s.descroll3 += 2;
  }
  text(' ');
  if (s.likesadist >= 35) {
    s.descroll3 -= 1;
  }
  text(' ');
  if (s.masterlove >= 50) {
    s.descroll3 -= 1;
  }
  text(' ');
  if (s.arousal >= 3) {
    s.descroll3 -= 1;
  }
  text(' ');
  if (s.jumpup === 1) {
    text(' ');
    if (s.descroll === 1) {
      html(
        '<strong>You:</strong> <em>' +
          "Get up on the couch and bend yourself over my lap. We're gonna try another position.</em> ",
      );
    }
    text(' ');
    if (s.descroll === 2) {
      html('<strong>You:</strong> <em>Get up here and blow me from the couch instead!</em> ');
    }
    text(' ');
    if (s.descroll === 3) {
      html('<strong>You:</strong> ');
      el('em', {}, () => {
        if (s.body >= 3) {
          text('I want you up here beside me.');
        } else {
          text('Get your little hiney up on the couch. I want you to blow me in another position.');
        }
      });
      text(' ');
    }
    text(' ');
    if (s.descroll === 4) {
      html('<strong>You:</strong> ');
      el('em', {}, () => {
        text('Hey, get your ');
        if (s.body <= 2) {
          text('little');
        }
        text(" ass up on the couch. We're gonna try something more intimate.");
      });
      text(' ');
    }
    text(' ');
    if (s.descroll === 5) {
      html('<strong>You:</strong> <em>Hey, get up here.</em><br><br>You point at the seat next to you. ');
    }
    html('<br><br>');
    if (s.descroll3 <= 1) {
      text('The obedient girl doesn’t even flinch at your command. ');
      show(s.girlname, '$girlname');
      text(
        " stops blowing you and jumps up on the couch in one fast move. She's wrapped her mouth around your cock again after just a few seconds. ",
      );
    }
    text(' ');
    if (s.descroll3 === 2) {
      text('You hear a smacking sound when ');
      show(s.girlname, '$girlname');
      text(
        ' ejects your cock from her depressurized oral cavity. She hurries into position and wraps her lips around your shaft again after positioning herself like you commanded.',
      );
    }
    text(' ');
    if (s.descroll3 === 3) {
      show(s.girlname, '$girlname');
      text(
        ' listens to your command immediately and pulls your cock out from her mouth before crawling up onto the couch, where she resumes her earlier position.',
      );
    }
    text(' ');
    if (s.descroll3 === 4) {
      show(s.girlname, '$girlname');
      text(' crawls into her new position without objections. ');
    }
    text(' ');
    if (s.descroll3 >= 5) {
      show(s.girlname, '$girlname');
      text(
        ' turns a bit uneasy, obviously not happy about someone commanding her like that. She takes part in the sexual act, though, and crawls up on the couch.',
      );
    }
    text(' ');
    s.jumpup = 2;
    text(' ');
  }
  text(' ');
  if (s.jumpup === 3 && s.comesfromchange === true) {
    text(' ');
    s.sofafinger += 1;
    text(' ');
    s.analwear += 1;
    text(' ');
    if (s.descroll === 1) {
      text('After stroking ');
      show(s.girlnames, '$girlnames');
      text(' protruding buttocks for half a minute, you decide to push your index finger into her ass.');
    }
    text(' ');
    if (s.descroll === 2) {
      text('You make ');
      show(s.girlname, '$girlname');
      text(
        ' shiver as you stroke her perineum with your fingertips. Then, suddenly and without warning, you push through the girl’s anus with two of your fingers, not stopping until they’re both all the way inside her cavity.',
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text('You begin to stroke ');
      show(s.girlnames, '$girlnames');
      html(
        " back but move your hand closer and closer toward her ass. This sends a clear signal of what's about to happen, especially when you start rubbing her anus. <br>" +
          '<br>' +
          'Then, with one push, you let the index finger slide through her anal opening until you feel her sphincter wrapping itself around your knuckle. ',
      );
    }
    text(' ');
    if (s.descroll === 4) {
      text('After letting your nails scratch ');
      show(s.girlnames, '$girlnames');
      text(
        " back, you move your hand down between the girl's outstretched buttocks and force two of your fingers inside her anus until it wraps itself around your knuckles.",
      );
    }
    text(' ');
    if (s.descroll === 5) {
      text('With one hand around ');
      show(s.girlnames, '$girlnames');
      text(
        ' bobbing neck, you move the other hand closer and closer toward her ass. Then, after stroking and tickling her perineum for a minute, you thrust two of your fingers past her anus and bury them all the way inside.',
      );
    }
    html('<br><br>');
    if (s.chance <= 0) {
      text(' ');
      if (s.descroll3 <= 0) {
        text('She continues to blow you without any objections, despite a long-lasting shiver of discomfort.');
      }
      text(' ');
      if (s.descroll3 === 1) {
        text(
          'She utters a shiver of discomfort and squeezes her eyes shut for a couple of seconds. Her blowjob is only interrupted for a short while, though, and she continues to work your cock just as before.',
        );
        s.willpower -= 1;
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('The ');
        if (s.body === 1) {
          text('young');
        }
        text(
          ' girl becomes upset by your sudden invasion, obviously not comfortable with the growing degradation you’re putting her through. She wiggles her ass to show you her objection, but continues to blow you just as she did before.',
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('The girl is not happy having to put up with your degrading abuse');
        if (s.body === 1) {
          text(', especially not from someone so much older than her');
        }
        text(
          ". Feeling both your cock and your fingers inside her body makes her twitch in discomfort. She continues to blow you, though, obviously not strong enough to physically object the molestation you're putting her through.",
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          'The girl utters a moan of discomfort and removes your hand from her ass with one quick twitch, but continues to blow you just like before. ',
        );
        s.jumpup = 2;
        s.masterlove -= 1;
      }
      text(' ');
      if (s.descroll3 === 5) {
        html(
          'The girl becomes really upset and removes your hand from her ass immediately. <br><br>' +
            'She pulls your cock out from her mouth and looks up at you: <br><br>',
        );
        if (s.descroll === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>That’s not okay! Don’t do that again!</em> ');
        }
        text(' ');
        if (s.descroll === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Hey, that’s a bit too kinky for me! Don’t do that gain, okay?</em> ');
        }
        text(' ');
        if (s.descroll === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Hey! Not there! Got it?</em> ');
        }
        text(' ');
        if (s.descroll === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Don’t do that again, okay!</em> ');
        }
        text(' ');
        if (s.descroll === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Hey, what’s the matter with you? I’m not that kinky!</em> ');
        }
        html(
          '<br><br>' +
            ' She continues to blow you after her angry exclamation, although with much less intensiveness than before. ',
        );
        if (s.masterlove >= 50) {
          s.masterlove -= 1;
        }
        text(' ');
        s.arousal -= 1;
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.jumpup = 2;
        text(' ');
      }
      text(' ');
      if (s.descroll3 >= 6) {
        text('Your actions upset the girl, who pushes your hand away from her ass and stops blowing you. ');
        if (s.masterlove >= 50) {
          s.descroll += 2;
        }
        html('<br><br>');
        if (s.descroll === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>What the hell? You’ve really turned me off! That's it! I'm done.</em> ");
        }
        text(' ');
        if (s.descroll === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Hey, I didn’t fucking agree to that! I'm done!</em> ");
        }
        text(' ');
        if (s.descroll === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No! That’s it! I’ve had enough!</em> ');
        }
        text(' ');
        if (s.descroll === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>What the hell are you doing? That's not okay! I think we're done here. That fucking hurt!</em> ");
        }
        text(' ');
        if (s.descroll >= 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Hey! I’m not some sex-toy you can just play with! I’ve had enough! And that hurt!</em> ');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' refuses to continue!');
        });
        text(' ');
        s.cancelact = true;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.noanalday = true;
        text(' ');
        s.nooralday = true;
        text(' ');
        s.willpower += 1;
        text(' ');
      }
      text(' ');
      if (s.likeanal <= 50) {
        s.masterlove -= 1;
      }
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.analwear += 2;
      text(' ');
      s.pain += 1;
      text(' ');
      s.humiliation += 1;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      if (s.descroll2 === 1) {
        text('An excited moan reveals that your unforeseen penetration has successfully stimulated the girl.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'The girl utters a moan of sexual excitement as your fingers scrape against her rectal walls and touch the g-spot perfectly.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          ' The girl is turned on by your poking fingers as they wiggle away inside her tight butthole. A series of shivers and moans tell you that she’s deeply aroused and currently has her anal g-spot activated. ',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          "A sensual pleasure flows through the girl and you're able to feel her shivering with your fingers. She’s really turned on by having herself degraded like this and her tightening mouth around your cock adds a new depth of pleasure for you as well. ",
        );
        s.arousal += 2;
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          ' You sense a pulse of arousal emanating from the girl’s sphincter as your finger rests inside her rectum. A moan of pleasure further confirms her heightened lust, and you feel a wave of ecstasy that plants itself all over your groin as her mouth pulls at your cock like never before. ',
        );
        s.arousal += 1;
        s.likeanal += 1;
      }
      text(' ');
      s.arousal += 1;
      text(' ');
      if (s.likeanal <= 59) {
        s.likeanal += 1;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.jumpup === 3 && s.poutnow === true && s.comesfromchange === false) {
    text(' ');
    if (s.descroll2 <= 1) {
      text('You’re also holding your finger lodged deep inside her rectal cavity, adding to her humiliation.');
    }
    text(' ');
    if (s.descroll2 === 2) {
      text('To add to her degradation, you’re also holding your fingers pushed deep inside her anal cavity.');
    }
    text(' ');
    if (s.descroll2 === 3) {
      text('You’re also holding your fingers pressed inside her ');
      if (s.body === 1) {
        text('little');
      }
      text(' anus.');
    }
    text(' ');
    if (s.descroll2 === 4) {
      text('You’re simultaneously pressing your fingers deeper and deeper inside her anal opening.');
    }
    text(' ');
    if (s.descroll2 === 5) {
      text('Adding further to her humiliation, you’re also holding your fingers lodged inside the girl’s anus.');
      s.analwear += 1;
      text(' ');
      if (s.likesadist <= 29) {
        text(
          ' You notice a twitch of discomfort as you hook her sphincter a bit too hard on one occasion, causing a drop in ',
        );
        show(s.girlnames, '$girlnames');
        text(' arousal!');
        s.arousal -= 1;
      }
    }
    text(' ');
    if (s.descroll2 >= 6) {
      text(
        'This, and the fact that you have your fingers lodged inside her ass, becomes too much for the girl to endure. She immediately pushes your hand away and seems to have lost all will to stick her ass out as well. ',
      );
      s.poutnow = false;
      s.saidpout = 6;
      s.jumpup = 2;
      s.arousal -= 1;
      s.sofafinger = 5;
    }
    text(' ');
  }
  text(' ');
  if (s.jumpup === 3 && s.poutnow === false && s.comesfromchange === false) {
    text(' ');
    if (s.likeanal <= 19) {
      s.descroll2 += 1;
    }
    text(' ');
    if (s.arousal <= -3) {
      s.descroll2 += 1;
    }
    text(' ');
    if (s.arousal >= 2) {
      s.descroll2 -= 2;
    }
    text(' ');
    if (s.willpower <= 0) {
      s.descroll2 -= 2;
    }
    text(' ');
    if (s.willpower >= 40) {
      s.descroll2 += 1;
    }
    text(' ');
    if (s.descroll2 <= 1) {
      text('Your fingers are also hooking ');
      show(s.girlnames, '$girlnames');
      text(' rectal cavity with an expanding brutality. ');
    }
    text(' ');
    if (s.descroll2 === 2) {
      text('You’re holding your fingers lodged deep inside ');
      show(s.girlnames, '$girlnames');
      text(' tight little ass, while she’s involuntarily sticking her butt out.');
      s.analwear += 1;
    }
    text(' ');
    if (s.descroll2 === 3) {
      text('You’re also ravaging ');
      show(s.girlnames, '$girlnames');
      text(' ');
      if (s.age <= 19) {
        text('teenage');
      }
      text(' anus with your fingers.');
    }
    text(' ');
    if (s.descroll2 === 4) {
      text('Your fingers are also forcing ');
      show(s.girlnames, '$girlnames');
      text(' anus open in an additional display of brutal degradation.');
    }
    text(' ');
    if (s.descroll2 === 5) {
      show(s.girlname, '$girlname');
      text(' continues to have her ');
      if (s.body === 1) {
        text('tight');
      }
      text(" anus abused by your fingers, which you've lodged deep inside her ass. ");
      if (s.likesadist <= 29) {
        text(
          "You notice a twitch of discomfort as you pull the girl's sphincter a bit too hard on one occasion. She’s obviously not liking this!",
        );
        s.arousal -= 1;
      }
    }
    text(' ');
    if (s.descroll2 >= 6) {
      text(' ');
      show(s.girlname, '$girlname');
      text(
        ' can’t stand your groping fingers anymore. She pushes your hand away, which immediately dislodges your fingers from her anus. ',
      );
      s.jumpup = 2;
      s.arousal -= 1;
      s.sofafinger = 5;
    }
    text(' ');
  }
  text(' ');
  if (s.jumpup === 4) {
    text(' You pull out your finger from ');
    show(s.girlnames, '$girlnames');
    text(' ass. ');
    s.descroll2 = random(1, 7);
    html('<br><br>');
    if (s.descroll2 === 1) {
      text(
        ' A sticky trail of lubricants follows your finger for a couple of inches before tearing apart and landing on the back of her thighs. ',
      );
    }
    text(' ');
    if (s.descroll2 === 2) {
      text('The girl’s sphincter closes slowly as it settles after the sadistic penetration. ');
      if (s.body === 1) {
        text("Her young body shivers in reaction to what she's just had to endure.");
      }
    }
    text(' ');
    if (s.descroll2 === 3) {
      text(
        'A splash of lubricants ejects from her sphincter as it slowly closes. It amounts to a large trail of fluids that settles between the girl’s pussy-lips and smears her groin with a mix of body liquids.',
      );
    }
    text(' ');
    if (s.descroll2 === 4) {
      text(
        'The girl utters a moan, either from arousal or relief, as her sphincter is finally free from the foreign object. ',
      );
    }
    text(' ');
    if (s.descroll2 === 5) {
      text(
        'The girl’s sphincter stays open for several seconds before retracting to its natural state. It remains open long enough for a stream of lubricants to trail down and settle between her pussy-lips.',
      );
    }
    text(' ');
    if (s.sofafinger >= 4) {
      html('<br><br>');
      el('strong', {}, () => {
        show(s.girlnames, '$girlnames');
        text(' ass needs to rest!');
      });
      text(' ');
    }
    text(' ');
    s.jumpup = 2;
    text(' ');
  }
}
