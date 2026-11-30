// Migrated from Twine passage "GreatOralEngine" (tags: nobr).
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'GreatOralEngine', tags: ['nobr'] };

export default function p_GreatOralEngine() {
  s.descroll = random(1, 4);
  s.descroll2 = random(1, 4);
  s.descroll4 = random(1, 8);
  s.skillroll = random(1, 100);
  t.ran = random(1, 4);
  s.chance = s.likeoral;
  s.chance -= s.skillroll;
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
  if (s.mastercharm <= 20) {
    s.chance -= 10;
  }
  if (s.mastercharm >= 80) {
    s.chance += 10;
  }
  if (s.masterbeauty <= 10) {
    s.chance -= 15;
  }
  if (s.masterbeauty <= 20) {
    s.chance -= 10;
  }
  if (s.masterbeauty <= 40) {
    s.chance -= 10;
  }
  if (s.masterbeauty >= 70) {
    s.chance += 5;
  }
  if (s.masterbeauty >= 90) {
    s.chance += 15;
  }
  if (s.masterbeauty >= 100) {
    s.chance += 15;
  }
  if (s.masterbeauty >= 120) {
    s.chance += 25;
  }
  if (s.masterfilth <= 4) {
    s.chance -= 15;
  }
  if (s.masterfilth <= 24) {
    s.chance -= 10;
  }
  if (s.masterfilth <= 49) {
    s.chance -= 10;
  }
  if (s.masterfilth >= 70) {
    s.chance += 5;
  }
  if (s.masterlove <= 0) {
    s.chance -= 10;
  }
  if (s.masterlove <= 19) {
    s.chance -= 10;
  }
  if (s.masterlove <= 39) {
    s.chance -= 12;
  }
  if (s.masterlove >= 65) {
    s.chance += 10;
  }
  if (s.masterlove >= 75) {
    s.chance += 20;
  }
  if (s.masterage >= 46) {
    s.chance -= 10;
    if (s.age <= 19) {
      s.chance -= 5;
    }
  }
  if (s.arousal <= -8) {
    s.chance -= 8;
  }
  if (s.arousal <= -7) {
    s.chance -= 5;
  }
  if (s.arousal <= -5) {
    s.chance -= 7;
  }
  if (s.arousal <= -3) {
    s.chance -= 7;
  }
  if (s.arousal <= -1) {
    s.chance -= 10;
  }
  if (s.arousal >= 1) {
    s.chance += 12;
  }
  if (s.arousal >= 2) {
    s.chance += 10;
  }
  if (s.arousal >= 4) {
    s.chance += 15;
  }
  if (s.arousal >= 6) {
    s.chance += 7;
  }
  if (s.arousal >= 8) {
    s.chance += 12;
  }
  if (s.health <= 4) {
    s.chance -= 10;
  }
  if (s.health <= 9) {
    s.chance -= 10;
  }
  if (s.health <= 14) {
    s.chance -= 10;
  }
  if (s.tempstamina <= 19) {
    s.chance -= 10;
  }
  if (s.tempstamina <= 9) {
    s.chance -= 10;
  }
  if (s.like === true) {
    s.chance += 30;
  }
  if (s.likeoral >= 50) {
    s.chance += 5;
  }
  if (s.likeoral >= 70) {
    s.chance += 5;
  }
  if (s.likeoral >= 80) {
    s.chance += 15;
  }
  if (s.likesadist <= 3) {
    s.chance -= 5;
  }
  if (s.likesadist >= 5) {
    s.chance += 5;
  }
  if (s.likesadist >= 35) {
    s.chance += 8;
  }
  if (s.likesadist >= 40) {
    s.chance += 50;
  }
  if (s.likesadist >= 50) {
    s.chance += 50;
  }
  if (s.happiness <= 19) {
    s.chance -= 6;
  }
  if (s.skillroll === 1) {
    s.chance += 60;
  }
  if (s.skillroll === 100) {
    s.chance -= 60;
  }
  if (s.likesadist <= 29 && s.arousal <= 5) {
    text(' ');
    if (s.afraid >= 3) {
      s.chance -= 10;
    }
    text(' ');
    if (s.afraid >= 8) {
      s.chance -= 10;
    }
    text(' ');
    if (s.afraid >= 15) {
      s.chance -= 20;
    }
    text(' ');
  }
  if (s.traitsize >= 5 && s.cock >= 3) {
    s.chance += 15;
  }
  if (s.traitsize >= 5 && s.cock <= 2) {
    s.chance -= 5;
  }
  if (s.mctraitugly >= 100 && t.npc.traitsu >= 75) {
    text(' ');
    s.chance -= 20;
    text(' ');
  }
  if (t.npc.traitpain >= 75 && t.npc.pain >= 4) {
    text(' ');
    s.chance += t.npc.pain * 4;
    text(' ');
  }
  if (t.npc.traitanal >= 51) {
    text(' ');
    s.chance -= 30;
    text(' ');
  }
  if (t.npc.belted >= 2) {
    text(' ');
    if (t.npc.likesadist <= 9) {
      s.chance -= 10;
    }
    text(' ');
    if (t.npc.likesadist <= 19) {
      s.chance -= 10;
    }
    text(' ');
    if (t.npc.likesadist <= 39) {
      s.chance -= 10;
    }
    text(' ');
    if (t.npc.likesadist >= 40) {
      s.chance += 10;
    }
    text(' ');
    if (t.npc.likesadist >= 60) {
      s.chance += 20;
    }
    text(' ');
    if (t.npc.likesadist >= 80) {
      s.chance += 15;
    }
    text(' ');
    if (t.npc.likesadist >= 100) {
      s.chance += 20;
    }
    text(' ');
    if (t.npc.traitperv >= 51) {
      s.chance += 10;
    }
    text(' ');
  }
  if (s.chance >= 1) {
    text(' ');
    s.arousal += 1;
    text(' ');
    s.descroll2 += 1;
    text(' ');
  }
  if (s.chance <= 0) {
    text(' ');
    if (s.descroll <= 2) {
      text(' ');
      s.arousal -= 1;
      text(' ');
    }
    text(' ');
  }
  if (t.npc.lesbian >= 25) {
    s.chance -= 25;
  }
  if (s.arousal >= 1) {
    s.pic = 20;
  } else {
    s.pic = 21;
  }
  if (s.oralxp <= 6) {
    s.descroll3 = random(0, 7);
    text(' ');
  }
  if (s.oralxp >= 7 && s.oralxp <= 12) {
    s.descroll3 = random(2, 7);
    text(' ');
  }
  if (s.oralxp >= 13 && s.oralxp <= 22) {
    s.descroll3 = random(3, 13);
    text(' ');
  }
  if (s.oralxp >= 23 && s.oralxp <= 49) {
    s.descroll3 = random(6, 17);
    text(' ');
  }
  if (s.oralxp >= 50 && s.oralxp <= 74) {
    s.descroll3 = random(8, 18);
    text(' ');
  }
  if (s.oralxp >= 75) {
    s.descroll3 = random(12, 20);
    text(' ');
  }
  if (s.betterblow === true) {
    s.descroll3 += 1;
  }
  if (s.descroll3 === 3) {
    s.fuckcount -= 1;
  }
  if (s.descroll3 >= 5) {
    s.fuckcount -= 1;
  }
  if (s.descroll3 >= 14) {
    s.fuckcount -= 1;
  }
  if (s.girlid === 13) {
    text(' ');
    if (s.masterlove <= 74 && s.likesadist <= 39 && s.likeoral <= 79 && s.quest_cat <= 22) {
      text(' ');
      s.arousal = random(0, -3);
      text(' ');
      s.sexfeel = random(-1, -3);
      text(' ');
      t.stopcat = true;
      text(' ');
    }
    text(' ');
  }
  if (s.isjerking >= 1) {
    text(' ');
    if (s.isjerking === 1) {
      text(' ');
      if (s.badblow === false) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlnames, '$girlnames');
          text(
            " skillful tongue beckons your cum to start shooting her with jizm, causing you to jerk off inside her mouth for a couple of minutes. It's too good to hold back!",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text("You can't hold back and decide to jerk off inside ");
          show(s.girlnames, '$girlnames');
          text(
            " mouth for a couple of minutes. The girl's tongue just did wonders to your cockhead and your entire body wants to shoot her full of hot, oozing jizm.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlnames, '$girlnames');
          text(' mouth is impossible to endure, so you decide to jerk off inside it for a couple of minutes.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('You grab the root of your cock and start jerking it off, while still holding the cockhead over ');
          show(s.girlnames, '$girlnames');
          text(' tongue.');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll === 1) {
          text('You decide to shorten the time ');
          show(s.girlname, '$girlname');
          text(' needs to blow you by jerking of inside her mouth for a couple of minutes.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('To enhance the somewhat lacking spirit from ');
          show(s.girlname, '$girlname');
          text(', you decide to jerk off inside her mouth.');
        }
        text(' ');
        if (s.descroll === 3) {
          text("To hasten the time it'll take before squirting ");
          show(s.girlnames, '$girlnames');
          text(' mouth with cum, you decide to jerk off inside her mouth for a couple of minutes.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('Since ');
          show(s.girlnames, '$girlnames');
          text(
            ' blowing you in a rather dull way right now, you decide to jerk off inside her mouth for a couple of minutes.',
          );
        }
        text(' ');
      }
      html('<br><br>');
      if (s.arousal <= 0) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            "However, the girl's only marginally relieved by the new approach of hurrying the spunk out from your ball-sack. It will cut the time she needs to blow you, but she's still noticeably disgusted. ",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'Despite your will to hurry yourself to an unavoidable shootout, the girl squints her eyes shut and moans from discomfort. ',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            "The girl remains motionless and rigid, with her mouth marginally open. It's obvious that she's not enjoying herself, despite your will to hurry things up.",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            "The girl moans from disgust as your cockhead bounces up against her palate with each pull you make. It's obvious she's not looking forward to the unavoidable finish you're about to summon.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll2 === 1) {
          text("The girl smiles at you and moans suggestively, waiting eagerly for the finish that's about to happen.");
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            "The girl closes her eyes and beckons your cock to erupt by teasing the cockhead's underside with her tongue.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'The girl helps out by moving her lips back and forth over your shaft as it slides in and out. Each pull you make also lands comfortably in the softness of her tongue. ',
          );
          show(s.girlnames, '$girlnames');
          text(
            ' eagerness is very enjoyable and you look with delight at how she seems to appreciate serving her master orally.',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            "The girl's tongue greets your cockhead with a flurry of motions that create a whole new enjoyable dimension to the act. She's clearly enjoying herself too.",
          );
        }
        text(' ');
      }
      text(' ');
      s.fuckcount -= 1;
      text(' ');
    }
    text(' ');
    if (s.isjerking >= 2) {
      text(' ');
      if (s.descroll4 === 1) {
        text('You continue jerking off inside ');
        show(s.girlnames, '$girlnames');
        text(
          ' mouth. It has become pleasingly sloppy by now, and your cockhead moves around like a drumstick all over her palate, slathering around the gobs of spit and precum that your act has formed.',
        );
      }
      text(' ');
      if (s.descroll4 === 2) {
        text('You prolong your jerking inside ');
        show(s.girlnames, '$girlnames');
        text(
          ' mouth, slowly moving it deeper and deeper down her throat in search for that perfect angle. It feels like your sheathing your dagger over and over again.',
        );
      }
      text(' ');
      if (s.descroll4 === 3) {
        text('You grab ');
        show(s.girlnames, '$girlnames');
        text(" head as you continue jerking off inside her mouth. You've been doing it for well over ");
        if (s.isjerking === 2) {
          text('ten');
        }
        if (s.isjerking === 3) {
          text('fifteen');
        }
        text(
          " minutes by now and it has become a shaky and messy ordeal, causing tendrils of spit to stream down over your victim's belly.",
        );
      }
      text(' ');
      if (s.descroll4 === 4) {
        text("You don’t care that you've managed scrape your shaft against ");
        show(s.girlnames, '$girlnames');
        text(" teeth. The jerking session continues relentlessly, and you've turned the girl's mouth into a ");
        if (s.masterfilth <= 20) {
          text('stinking');
        }
        text(' swimming pool of spit and precum.');
      }
      text(' ');
      if (s.descroll4 === 5) {
        if (s.body <= 1) {
          text("You've had to force ");
          show(s.girlnames, '$girlnames');
          text(
            " little mouth wide open in order to save your shaft from getting scraped bloody by her teeth. But you're determined to continue jerking off inside it.",
          );
        } else {
          text('You continue masturbating inside ');
          show(s.girlnames, '$girlnames');
          text(
            " oral cavity, and you've been doing so for over ten minutes by now. It's a messy sight - irregular streams of spit stream down from her mouth as you repeatedly hammer it with rough strokes. Over and over again.",
          );
        }
      }
      text(' ');
      if (s.descroll4 === 6) {
        text('You continue pulling at your penis, each time scraping the cockhead against ');
        show(s.girlname, '$girlname');
        text(' palate. ');
      }
      text(' ');
      if (s.descroll4 === 7) {
        text('You continue jerking off inside ');
        show(s.girlnames, '$girlnames');
        text(
          " mouth. By now, it's nothing more than a monotonous mess, with sloppy secretions streaming down all over the girl's body. But at least you're in control and know you'll cum soon. ",
        );
      }
      text(' ');
      if (s.descroll4 === 8) {
        text('You continue tugging your penis while holding it over ');
        show(s.girlnames, '$girlnames');
        text(
          " tongue. Her hands are now resting casually over her thighs and she acts more like a genuine cum dumpster than anyone who's involved in an oral session.",
        );
      }
      html('<br><br>');
      if (s.arousal <= 0) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            "It's obvious that the girl's not liking it. She closes her eyes shut and holds her mouth open, hoping that you'll relieve her from this ordeal as soon as you're done.",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            "The girl's looking at you with watery eyes, trying to keep her mouth as wide open as possible. She doesn’t like it, but this is at least not as despicable as having to blow you herself.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'Even if this is better than having to blow you herself, the girl cannot hold back her repulsiveness. You notice how the disgust causes her belly to cramp and heave uncontrollably on several occasions.',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            "The girl tries to hide her disgust by closing her eyes and holding her own feet with cramping hands. She's very uncomfortable, but this is at least not as bad as having to blow you herself.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll2 === 1) {
          text("The girl tries to smile at you and meets your eyes with a submissive gaze that's very enthralling.");
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            "You're further aroused by the girl's genuine attempts at pleasing you. She caresses your swinging ball-sack, strokes your thighs, and moans with a delightful submissiveness. ",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            "The girl's sitting completely still, content with acting as a hole where you're allowed to dump your load.",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'While holding her cramping mouth wide open, the girl spirals your lust further by moving her body suggestively and moaning with submissive undertones.',
          );
        }
        text(' ');
      }
      text(' ');
      s.fuckcount -= 2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.oralrounds === 1) {
    text(' ');
    if (s.descroll3 <= 1) {
      text('You notice immediately that ');
      show(s.girlname, '$girlname');
      text(
        " doesn’t know how to properly handle a man's penis, and the act turns monotonous and boring right away despite the sensual feeling of ",
      );
      if (s.age <= 19) {
        text("a teenager's");
      } else {
        text("a woman's");
      }
      text(' lips wrapping themselves around your shaft.');
    }
    text(' ');
    if (s.descroll3 === 2) {
      text(' ');
      show(s.girlname, '$girlname');
      text(
        " doesn't show any devotion or skill at all when she starts blowing your manhood. The only thing getting some form of attention is your cockhead, which she sucks and licks repeatedly, handling it like it's a lollipop. ",
      );
      if (s.body === 1) {
        text('This young lady still needs some serious practice.');
      }
      s.fuckcount -= 1;
      text(' ');
    }
    text(' ');
    if (s.descroll3 === 3) {
      text(' ');
      if (s.cock >= 3) {
        text(' ');
        show(s.girlnames, '$girlnames');
        text(
          " having trouble coping with the size of your penis and doesn't know how to gulp it properly. The first five minutes is a display of lackluster experience, fear, and animosity that doesn’t impress you at all. ",
        );
      } else {
        show(s.girlname, '$girlname');
        text(
          ' fails to impress after starting her blowjob and makes no effort to give you a satisfying experience during the following ten minutes. It might be because of her own inexperience, however, as you notice so many details that she needs to improve on. ',
        );
      }
    }
    text(' ');
    if (s.descroll3 === 4) {
      text(' ');
      if (s.body <= 1) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          " starts blowing your cock with lackluster dedication, devoid of both effort and real skill. It's expected from a girl so young, though, but you'd wish she'd be at least somewhat committed to her master despite her poor knowledge in male anatomy. ",
        );
      } else {
        if (s.girlid === 13) {
          text(
            'Caitlin deliberately pushes her mouth down onto your cock, but stops immediately when the tip touches the entrance to her throat. She coughs uncomfortably, pulls back and then slides her mouth slowly back down your shaft using a more careful technique that makes you crave more stimulation.',
          );
        } else {
          text("There's no skill or dedication when ");
          show(s.girlname, '$girlname');
          text(
            ' starts blowing you. She moves her head monotonously up and down and seems too uncomfortable taking your cock past her tongue, at least right now.',
          );
        }
        text(' ');
      }
    }
    text(' ');
    if (s.descroll3 === 5) {
      text(' ');
      show(s.girlname, '$girlname');
      text(
        " starts her blowjob without dedication; she's either too inexperienced or too tired to put in any real effort at the moment. The feeling of her tongue arouses you as it tickles your cockhead, but she'll have to do a lot better if she wants this to end any time soon. ",
      );
      s.fuckcount -= 1;
      text(' ');
    }
    text(' ');
    if (s.descroll3 === 6) {
      text(' ');
      if (s.age <= 18) {
        text('As ');
        show(s.girlname, '$girlname');
        html(
          ' starts the blowjob, she tries to perform adequately by looking at you with her young, teenage eyes while sticking her ass out and gulping your shaft deep enough to hopefully leave you with a lasting satisfaction. Unfortunately, she fails in most aspects.<br>' +
            '<br>' +
            " The attempt was sincere, though, and you're able to maintain your hardon by just observing her young body working away over your cock. ",
        );
        s.fuckcount -= 1;
        text(' ');
        if (t.npc.topir === 1) {
          show(t.girlnames, '_girlnames');
          text(
            ' tongue piercing also adds a pleasurable satisfaction to her lacking skills – as the ball scrapes the underside of your shaft.',
          );
        }
        text(' ');
      } else {
        show(s.girlname, '$girlname');
        text(
          " makes a half-hearted attempt at energizing the start of her blowjob, but she's either too inexperienced or too tired to surprise you in any good way. It quickly turns monotonous and boring, but you're at least somewhat satisfied by just the feeling of a young woman's tongue around your shaft. There's never anything wrong with that.",
        );
      }
    }
    text(' ');
    if (s.descroll3 === 7) {
      text('The first minute is rather pleasant, but ');
      show(s.girlname, '$girlname');
      text(
        " fails to build on her initial success as she's either too tired or too inexperienced. She can fill her entire mouth down to the uvula with your cock, but needs to improve her tongue techniques and ability to deepthroat if she wants to earn the status of a professional cocksucker.",
      );
    }
    text(' ');
    if (s.descroll3 === 8) {
      show(s.girlname, '$girlname');
      text(
        ' impresses with the first minutes of her blowjob before it turns mechanical and ordinary. But the initial success has energized you with a feeling of arousal, despite her lack of professionalism, leaving your cock throbbing and aching for more head. ',
      );
      if (t.npc.topir === 1) {
        text('Her piercing also helps propelling the act into something quite enjoyable.');
      }
      text(' ');
    }
    text(' ');
    if (s.descroll3 === 9) {
      show(s.girlname, '$girlname');
      html(
        ' starts her blowjob by satiating your cock with a thick coat of saliva, to make it easier for her mouth to take it deeper. <br>' +
          '<br>' +
          "The following ten minutes are very pleasant; she dedicates herself to your slippery shaft and blows it in a way that's perfectly balanced between satisfied monotonousness and surprise.",
      );
    }
    text(' ');
    if (s.descroll3 === 10) {
      if (s.body <= 2) {
        text('The young girl starts her blowjob in a highly gratifying way');
        if (t.npc.topir === 1) {
          text(', moving the ball of her tongue piercing up and down your shaft using long, slow motions');
        }
        text(
          ". It's not just the softness and suggestiveness that she applies to your hardon; it's also the enjoyment of feeling a young teenager doing her best to satisfy ",
        );
        if (s.masterage >= 40) {
          text('an older man');
        } else {
          text('a mature man');
        }
        text(
          ' orally. Her small body wiggles in a submissive way as she blows your cock, and you have to work hard not to cum prematurely. ',
        );
        s.fuckcount -= 1;
      } else {
        show(s.girlname, '$girlname');
        text(
          " applies just the right amount of softness around your hardon and starts her act in a very satisfying way. It turns monotonous after a couple of minutes, but in a good way - you don't want to cum prematurely.",
        );
      }
    }
    text(' ');
    if (s.descroll3 === 11) {
      if (s.cock >= 3) {
        text("Despite feeling uncertain about the massive shaft she's about to blow, ");
        show(s.girlname, '$girlname');
        text(
          ' starts by doing just the right thing when she satiates your cock with saliva and licks its underside with submissive hunger',
        );
        if (t.npc.topir === 1) {
          text(
            ' - she also knows exactly how to utilize her tongue piercing by pressing the ball tightly against the shaft',
          );
        }
        text(
          ". Three minutes later, she's gobbling the large hilt like it's something she was born to do and leaves you feeling very satisfied, despite her relatively simple techniques. ",
        );
      } else {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' starts right away by kissing and moisturizing your shaft to make it easier for her to slide the thing down to the back of her throat. She does this several times right from the start, feeling either overly-eager or just wanting to end her ordeal as fast as possible. ',
        );
      }
    }
    text(' ');
    if (s.descroll3 >= 12 && s.descroll3 <= 14) {
      show(s.girlnames, '$girlnames');
      text(
        " good at what she's doing and leaves you feeling blasted away right from the start. Your cock has been down the girl's throat at least three times before the first minutes have passed, and each part of your shaft gets to feel her soft tongue dedicating itself in a slurping, sloppy dance that satisfies you in every way. ",
      );
      if (s.oralsp2 !== true) {
        text("It's all done a bit too hurried, unfortunately, but you cannot question ");
        show(s.girlnames, '$girlnames');
        text(' devotion and skill, which is far above the average cocksucker on the street. ');
        s.oralsp2 = true;
      }
    }
    text(' ');
    if (s.descroll3 >= 15 && s.descroll3 <= 17) {
      if (s.age <= 19) {
        show(s.girlnames, '$girlnames');
        text(
          " wraps her teenage mouth around your cock like she's done nothing else in her life. She squeezes, laps, and stimulates every part of your shaft, like a ceramics master forming the last pieces of her work. The youth and narrowness of ",
        );
        show(s.girlnames, '$girlnames');
        text(
          " throat add another layer of excitement - you actually need to hold her back a bit, just to avoid a premature finish of something that's too delightful to end right now. ",
        );
      } else {
        show(s.girlname, '$girlname');
        html(
          ' wraps her mouth around your cock and starts taking it deep right away. The first five minutes are delightful. You could almost call it <em>' +
            'too delightful</em>' +
            ", as she moves her tongue in such an arousing way that you're forced to hold her back if you're not to cum prematurely. Letting her freely play around with your cock would end this wonderful session way too early.",
        );
      }
    }
    text(' ');
    if (s.descroll3 === 18) {
      if (s.girlid === 13) {
        text(
          'Caitlin’s lips plunge down the length of your shaft with such force you have to remind yourself that it’s her mouth, not her pussy, that is pushing you relentlessly toward orgasm. She glances up at you casually, watching you squirm from her ceaseless oral attention.',
        );
      } else {
        text('You wish that ');
        show(s.girlnames, '$girlnames');
        text(
          " mouth would remain permanently wrapped around your manhood when she starts blowing your cock. She uses such devotion and skill that it's almost too much; you're catapulted into an ecstasy that you know will be (unfortunately) short-lived.",
        );
      }
      s.fuckcount -= 1;
    }
    text(' ');
    if (s.descroll3 === 19) {
      if (s.cock >= 3) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' shows no signs of repulsiveness or fear as she begins her blowjob, despite having to deal with such a large cock. Instead, she handles your shaft in just the right way by smudging it with saliva and using her tongue to gulp the cockhead without suffocating herself by mistake. ',
        );
      } else {
        show(s.girlname, '$girlname');
        text(
          " starts her blowjob with unmatched professionalism. She's like the warmth of a campfire and envelops you with softness, wetness, and excitement - all directed at your groin - a place she's more familiar with than her own bedroom. ",
        );
      }
    }
    text(' ');
    if (s.descroll3 >= 20) {
      show(s.girlname, '$girlname');
      text(
        " descends on your penis like a choir of innocent academy girls. She gulps the shaft with adamant professionalism, and you're moaning like a bull when her tongue works your cockhead in an unreal manner that's only comparable with the rush of a tryptamine dream. ",
      );
      if (s.body === 1 && s.oralsp3 !== true) {
        text("That such a young girl could handle a man's penis like this is almost unbelievable. ");
        s.oralsp3 = true;
      }
    }
    text(' ');
  }
  text(' ');
  if (s.oralrounds >= 2 && s.isjerking <= 0) {
    text(' ');
    if (t.npc.topir === 1 && s.oralxp >= 70 && s.descroll <= 2) {
      s.fuckcount += 1;
    }
    text(' ');
    s.tempstamina -= 1;
    text(' ');
    t.oral = true;
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      text(' ');
    } else {
      text(' ');
      include('Fail');
      text(' ');
    }
    html('<br><br>');
    if (s.descroll3 <= 1) {
      show(s.girlname, '$girlname');
      text(
        " continues to blow your cock like a sloppy amateur. She's frequently scraping her teeth against your shaft and doesn’t use her tongue at all, making it feel more like an ordinary jerk-off.",
      );
    }
    text(' ');
    if (s.descroll3 === 2) {
      show(s.girlname, '$girlname');
      text(' tries to stimulate your shaft by running her tongue up and down its underside');
      if (s.cock >= 3) {
        text(
          " but fails miserably to handle the massiveness of your cock – she can't take it properly in her mouth and seems scared that she'll get hurt if you'd decide to deepthroat her.",
        );
      } else {
        html(
          ' while gently holding your ball-sack with her hand. <br><br>' +
            'Unfortunately, she performs an amateurish job that fails to arouse you in any noticeable way. The girl needs more practice.',
        );
      }
    }
    text(' ');
    if (s.descroll3 === 3) {
      show(s.girlname, '$girlname');
      text(
        " continues by sliding your shaft in and out from her mouth in a monotonous way that's devoid of both sexual stimulation and excitement. She does it either too rough or too soft, acting like you're some kind of milking-machine that she needs to pull a set number of times until it's done. ",
      );
    }
    text(' ');
    if (s.descroll3 === 4) {
      if (s.girlid !== 13) {
        text("There's nothing sensual happening when ");
        show(s.girlname, '$girlname');
        text(
          ' continues to blow your cock. She takes it deep a couple of times but forgets to apply a satisfying pressure with her tongue and doesn’t give a single thought to the head and its delicate areas.',
        );
      } else {
        text(
          'Caitlin slides her mouth up and down your shaft with a steady rhythm, although you would barely consider her efforts a proper blowjob. She hasn’t summoned up enough spit to properly lubricate your cock, and it occasionally grazes her teeth, making you wince.',
        );
      }
    }
    text(' ');
    if (s.descroll3 === 5) {
      if (s.girlid !== 13) {
        show(s.girlname, '$girlname');
        text(
          ' continues to blow your cock without skill and professional dedication. The only things giving you some form of arousal are her ',
        );
        if (t.npc.beauty <= 49) {
          text('impaled');
        } else {
          text('beautiful');
        }
        text(' face and the sensation of her lips running desperately up and down your shaft.');
      } else {
        text(
          'Caitlin’s head bobs in your lap, her mouth moving up and down on your cockhead. However, she does nothing with her lips or tongue to enhance your experience and your shaft is still too dry to fully enjoy her efforts.',
        );
      }
    }
    text(' ');
    if (s.descroll3 === 6) {
      text('Apart from a couple of unexpected surprises, ');
      show(s.girlnames, '$girlnames');
      text(
        ' oral skills are lackluster and do very little to stimulate you. She manages to apply enough pressure on your cockhead to make you excited a few times, but it’s probably just a coincidence as it happens too sporadically.',
      );
    }
    text(' ');
    if (s.descroll3 === 7) {
      if (s.girlid !== 13) {
        show(s.girlnames, '$girlnames');
        text(
          " doing a mediocre job by working your penis with mechanical, monotonous blows that linger too long at the wrong parts. You're pleasantly surprised on a few occasions but her display is far from professional.",
        );
      } else {
        text(
          'Caitlin performs adequately, taking your cockhead deep enough into her mouth to trigger the release of her bubbling, slick saliva. She seals her lips around your manhood and sucks hard with each pull, but the result is still mechanical, more like a machine than a woman.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.descroll3 === 8) {
      show(s.girlnames, '$girlnames');
      text(
        ' mouth takes your cock deep enough for her palate to act as a stimulating lip as it scrapes the head of your penis over and over. This creates an exciting sensation of lust in combination with her moans, which arouses you greatly.',
      );
    }
    text(' ');
    if (s.descroll3 === 9) {
      if (s.girlid !== 13) {
        text('As ');
        show(s.girlname, '$girlname');
        text(' continues to blow your cock, her tongue tickles the cockhead in such a way that you squirt ');
        if (s.action1 === false) {
          text('a droplet of precum');
        } else {
          text('another droplet of cum');
        }
        text(' into her mouth. ');
        s.action1 = true;
        text(" The following ten minutes are a slimy, throbbing marathon that's pleasantly arousing and satisfying.");
      } else {
        text(
          'Caitlin bathes your cockhead in her slick saliva, working her warm mouth up and down your shaft. It feels good, and she uses her hand to keep up the stimulation when she pulls away to catch her breath.',
        );
      }
    }
    text(' ');
    if (s.descroll3 === 10) {
      if (s.girlid !== 13) {
        if (s.action2 === false) {
          show(s.girlname, '$girlname');
          text(
            ' takes your cock deep down her throat a couple of times, attempting to show off her oral skills and make you satisfied with her performance. Your ',
          );
          show(t.callit, '_callit');
          text(
            "'s success is mediocre, but the feeling of her cramping larynx against your cockhead gives you a more than satisfying stimulation.",
          );
        } else {
          show(s.girlname, '$girlname');
          text(
            ' tries to deepthroat your cock again, this time with a more favorable outcome; she takes the entire shaft and can even use her tongue to touch your scrotum.',
          );
        }
        s.action2 = true;
      } else {
        text(
          'Caitlin vigorously applies her mouth to your sexual satisfaction as she continues to blow your hardon. She comfortably takes your cockhead right up to the entrance of her throat, bathing it in her thick, bubbling saliva while varying her rhythm enough to keep you interested.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.descroll3 === 11) {
      text(' ');
      show(s.girlname, '$girlname');
      text(
        " needs to rest her neck and stops gobbling your shaft for a couple of minutes. She hasn't halted her engagement in making her master satisfied, however",
      );
      if (s.arousal <= -4) {
        text(', despite her current distress');
      }
      text(
        '. While taking it slower, she continues to stimulate your cockhead with an eager tongue and skillful lips that leave you feeling satisfied. ',
      );
      if (t.npc.topir === 1) {
        text('She also utilizes her tongue piercing by pressing against just the right spots on your hardon.');
        s.fuckcount += 1;
      }
      text(
        ' You even have to hold her back on one occasion when you feel a dangerously large load of precum tunneling its way up your penis.',
      );
    }
    text(' ');
    if (s.descroll3 === 12) {
      text(' ');
      if (s.girlid !== 13) {
        text('While eyeing you submissively, ');
        show(s.girlname, '$girlname');
        text(
          " takes your cock out and inserts it again with each blow, making you feel every part of her mouth repeatedly. It's an overwhelming feeling of stimulation that leaves you groaning and shaking from arousal. ",
        );
        if (s.cock >= 2 && s.body === 1) {
          html('<br><br>The girth of your penis and ');
          show(s.girlnames, '$girlnames');
          text(' young age contribute to making your ');
          show(t.callit, '_callit');
          text(
            " overly-fatigued when using this technique, however, and she's panting from exhaustion after less than three minutes. ",
          );
          s.tempstamina -= 2;
          text(' ');
        }
      } else {
        text(
          'Caitlin’s lips slide up and down your spit-slick shaft while her saliva dribbles from the corners of her mouth. She services your cock with confidence, occasionally pulling it out to draw her wet tongue from the base or your balls to the tip of your cockhead, while looking up at you submissively.',
        );
      }
    }
    text(' ');
    if (s.descroll3 === 13) {
      text(' ');
      if (s.cock >= 3) {
        text(' Despite overwhelming feelings of nausea brought on by the massiveness of your cock, ');
        show(s.girlname, '$girlname');
        text(
          " continues to worship it like it's a pillar of a pagan god. She dances around it with her tongue and moans suggestively ",
        );
        if (s.arousal <= 2 || s.like === false || s.masterlove <= 19) {
          text('(but probably insincerely)');
        }
        text(' while trying to gobble it down far enough to make you satisfied. ');
      } else {
        show(s.girlname, '$girlname');
        text(
          " dances around your cock with her tongue, almost like a well-rehearsed performance. She's frequently taking it all the way down her throat",
        );
        if (s.oralxp <= 59) {
          text(
            ', and does it with satisfactory devotion that puts a sincere smile on your face. Several involuntary gagging sounds remind you that she still needs some practice to become a perfect cocksucker, however. ',
          );
        } else {
          text(
            " and doesn't even flinch as the cockhead plants itself over the larynx, smearing it with precum and oozing saliva.",
          );
        }
      }
    }
    text(' ');
    if (s.descroll3 === 14) {
      text(' ');
      show(s.girlname, '$girlname');
      text(' blows your cock with skillful variation. She moves her ');
      if (t.npc.topir === 1) {
        text('pierced ');
      }
      text('tongue all over the shaft and embraces each part of it with just the right amount of pressure. ');
      if (s.action3 === false) {
        text(
          'A few attempts at deepthroating your cock fails, however, and results in a series of violent coughs that are stimulating in their own way.',
        );
      } else {
        text('This time, ');
        show(s.girlname, '$girlname');
        text(
          ' does a more successful attempt at deepthroating your cock. She manages to take it over five times before giving up from exhaustion and lack of oxygen.',
        );
      }
      s.action3 = true;
    }
    text(' ');
    if (s.descroll3 === 15) {
      if (s.girlid === 13) {
        text(
          'Caitlin’s lips slide up and down your spit-slick shaft while her saliva dribbles from the corners of her mouth. She services your cock with confidence, occasionally pulling it out to draw her wet tongue from the base of your balls to the tip of your cockhead.',
        );
      } else {
        text(
          ' A series of determined blows work up immense arousal that tickles your manhood to the point of ejaculation. ',
        );
        show(s.girlname, '$girlname');
        text(
          ' takes your shaft halfway down her throat and embraces it with the tightness of her pharynx each time. The only thing stopping you from squirting her throat full with cum is the growing sensation of monotonousness. In all other aspects, ',
        );
        show(s.girlname, '$girlname');
        text(' gives you head like a true professional. ');
      }
    }
    text(' ');
    if (s.descroll3 === 16) {
      if (s.girlid !== 13) {
        show(s.girlname, '$girlname');
        text(' continues to blow you with an oral dexterousness that few other ');
        if (s.age <= 19) {
          text('teenage');
        }
        text(' girls can match. She knows exactly how to work her');
        if (t.npc.topir === 1) {
          text(' pierced');
        }
        text(
          ' tongue along the upper part of your penis, while using her left hand to stimulate the underside of your ball-sack. This goes on for almost ten minutes, and every second of it feels like bathing in an angelic waterfall.',
        );
      } else {
        text(
          'Caitlin’s lips plunge down the length of your shaft with such force you have to remind yourself that it’s her mouth, not her pussy, that is pushing you relentlessly toward orgasm. She glances up at you casually, watching you squirm from her ceaseless oral attention.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.descroll3 === 17) {
      if (s.girlid === 13) {
        text(
          'Caitlin’s attention to your cock with her mouth leaves you writhing in ecstasy. Then, she abruptly stops blowing you and looks up with a sly smile before moving her shivering lips down to your balls, which she starts to work hard with her tongue; hand clamped tight around the base of your shaft. ',
        );
      } else {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          " moves her tongue all over your cock with great skill and knows exactly which parts to stimulate at what time. She alternates the phenomenal blowjob by sudden shifts in her focus, like licking the shaft's underside down to its root, or deepthroating it while looking at you submissively, or bending it in just the right angle with her jaws to give you that feeling of virginal penetration. ",
        );
      }
    }
    text(' ');
    if (s.descroll3 === 18) {
      text(' ');
      if (s.body === 1) {
        text('Despite her young age, ');
        show(s.girlname, '$girlname');
        text(
          " works your cock like a goddess, moving it in and out of her little mouth in just the right way to bring you closer to an unavoidable ejaculation. But it's not just her skill, it's the scene itself - a young face, crowned by innocent eyes, working ",
        );
        if (s.masterage >= 40) {
          text(" an older man's ");
        } else {
          text("a mature man's");
        }
        text(' cock with devotion that you normally only see in more experienced girls. ');
      } else {
        text('With great effort and skill, ');
        show(s.girlname, '$girlname');
        text(
          ' continues to blow your cock like a goddess. Her wet tongue dances around the head of your penis as her lips and moan-induced vibrations work in unison to bring you closer to ejaculation. ',
        );
      }
    }
    text(' ');
    if (s.descroll3 === 19) {
      text('A strong, sexual euphoria envelops you as ');
      show(s.girlname, '$girlname');
      text(' continues to blow your cock with her ');
      if (s.body <= 2) {
        text('little');
      } else {
        text('sweet');
      }
      text(
        " mouth, in a way that's almost indescribable. It’s like standing at the bow of a ship, with the pull of the strong ocean just below your waist.",
      );
    }
    text(' ');
    if (s.descroll3 >= 20) {
      text(' The sensation of ');
      show(s.girlname, '$girlname');
      text(' giving you head, as she continues pressing her warm');
      if (s.age <= 19) {
        text(', teenage');
      }
      text(
        ' body against your legs, is like having an adolescent angel wrapped around your cock in the halls of the Gods. She moves her tongue and lips in perfect unison, enthralling every part of your cock simultaneously. ',
      );
      if (s.oralsp1 !== true) {
        html("<br><br>There's very little more she could do to make this better. You have trained your ");
        show(t.callit, '_callit');
        text(' fully in the oral arts.');
        s.oralsp1 = true;
      }
    }
    text('  ');
  }
  text(' ');
  if (s.descroll3 >= 8) {
    t.sk = 1;
    s.badblow = false;
  } else {
    t.sk = 0;
    s.badblow = true;
  }
  text(' ');
  if (s.isjerking <= 0) {
    html('<br><br>');
    if (s.arousal <= -8) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(' ');
        if (t.sk === 1) {
          text('However,');
        } else {
          text('In addition to her swaying effort');
        }
        text(
          " you notice that the girl's extremely disgusted and is obviously blowing you only out of fear of what might happen if she disobeys. There's no genuine participation coming from her at all. ",
        );
        if (t.cumaddict === true) {
          text('Despite this, she powers through, driven by her desperate need for your cum.');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(' ');
        if (t.sk === 1) {
          text('Despite her good efforts, you notice that');
        } else {
          text("If this wasn't enough, her nauseating sounds indicate that");
        }
        text(
          " the girl's extremely uncomfortable, and she's forced to take frequent pauses due to overwhelming feelings of sickness. There's not even a hint of arousal in the way she's taking your shaft. ",
        );
        if (t.cumaddict === true) {
          text('Her unsaturable need for your cum still enables her to struggle through the ordeal, however.');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 3) {
        if (t.sk === 1) {
          text(
            "The girl has to stop her act for almost a minute at one point, despite her good efforts, as she's overcome by feelings of disgust and repulsiveness toward you.",
          );
        } else {
          text(
            "The girl's lack of professionalism is exacerbated by her constant gagging. It's obvious that she's finding this ordeal very unpleasant.",
          );
        }
        html(
          '<br><br>' +
            'Tears are trailing down her cheeks in a never-ending stream, brought on by her nausea and overly hurried deepthroating. ',
        );
        if (t.cumaddict === true) {
          text(
            "You're still able to notice that she's desperate for what her struggle will yield her; your cum in her belly, a craving she's unable to fully control.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text("The girl suddenly stops for a second to catch her breath. You notice that she's very disgusted, ");
        if (t.sk === 1) {
          text('despite her good show of skill and devotion');
        } else {
          text(" which is probably why she's having trouble fully devoting herself to you");
        }
        text('. Every part of her body begs you to finish this ordeal as soon as possible.');
      }
      text(' ');
      s.masterlove -= 1;
      text(' ');
      s.oralwear += 1;
      text(' ');
      s.likeoral -= 3;
      text(' ');
      s.happiness -= 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= -7 && s.arousal <= -4) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(' ');
        if (t.sk === 1) {
          text("The girl's sobbing and moaning from disgust, however, despite her good skills.");
        } else {
          text(
            'In addition to her swaying effort, the girl cannot check her repugnance and moans and sobs uncontrollably.',
          );
        }
        text(
          " Her watery eyes also reveal a deep feeling of disgrace and aversion toward the act you're putting her through. ",
        );
        if (t.cumaddict === true) {
          html(
            'The act is <em>still</em>' +
              ' something she desperately wants, however; a craving for cum that is almost primordial. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          ' The girl performs her duties, but frequent moans of discomfort tell you that she would probably like to end this right away if given the opportunity. ',
        );
        if (t.cumaddict === true) {
          html(
            'Her desperate craving for cum means, however, that the end <em>should</em>' +
              ' entail a thick glob of manjuices in her mouth.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          "The girl does her job without interruptions. She's not looking overly pleased when your dick goes too deep but it's nothing that disturbs her actions. ",
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(
          " There's something about having a man's dick inside her mouth despite the nauseating feeling it might create; your ",
        );
        show(t.callit, '_callit');
        text(' is mysteriously enthralled');
        if (s.likesadist <= 19) {
          html(' <strong>(Corruption +1)</strong>');
          s.likesadist += 1;
        }
        text(
          " by the whole thing, which catapults her into a less agonizing state of mind. She's still finding it mostly repulsive, however. ",
        );
      }
      text(' ');
      s.masterlove -= 1;
      text(' ');
      if (s.descroll2 <= 2) {
        s.oralwear += 1;
      }
      text(' ');
      s.likeoral -= 1;
      text(' ');
      s.happiness -= 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= -7 && s.descroll <= 2) {
      text(' ');
      if (t.npc.willpower <= 0) {
        t.ran = random(1, 12);
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('(Forced smile) Mmph... I... I… love blowing your cock, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.ran === 2) {
            text('(Shivering voice) Mmm... So wonderful... Slurp… Slurp…');
          }
          text(' ');
          if (t.ran === 3) {
            text("(Fake smile) Mmph... I'm so… happy when you use me as your cum-bucket, ");
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.ran === 4) {
            text('(Fake enthusiasm) Ohh... Mmm... I love pleasing you…. (Slurps)…');
          }
          text(' ');
          if (t.ran === 5) {
            text('(Trembling voice) Mmh... Oooh… I… I love your cock, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.ran === 6) {
            text('(Trembling smile) Mmm... Y-yes! (Slurps)… I love doing this…');
          }
          text(' ');
          if (t.ran === 7) {
            text('(Nervous smile) Mmph... Oh, ');
            show(s.callname, '$callname');
            text('... You… taste… so good…');
          }
          text(' ');
          if (t.ran === 8) {
            text('(Forced smile) Mmm... (Slurps)…');
          }
          text(' ');
          if (t.ran === 9) {
            text("(Fake smile) Mmph... I'd do… Anything for you…");
          }
          text(' ');
          if (t.ran === 10) {
            text('(Slurps and moands) Mmm... So nice, ');
            show(s.callname, '$callname');
            text('...');
          }
          text(' ');
          if (t.ran === 11) {
            text('(Slurps and shivers) Mmh… I... I could… please you all day…');
          }
          text(' ');
          if (t.ran === 12) {
            text('(Forced smile) Mmph... Thank you, ');
            show(s.callname, '$callname');
            text('... (Slurps)… For using my mouth…');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.arousal >= -3 && s.arousal <= -1) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(' ');
        if (t.sk === 1) {
          text(
            "However, the girl cannot conceal her disgust when she tries to swallow the mix of saliva and precum that's formed in her mouth",
          );
          if (t.cumaddict === true) {
            text(" - even if she's in some strange way also craving for it");
          }
          text('.');
        } else {
          text(
            " The girl's inexperience is also unable to conceal her overwhelming disgust when she tries to swallow the mix of saliva and precum that's formed in her mouth. ",
          );
          if (t.cumaddict === true) {
            show(s.girlnames, '$girlnames');
            text(
              ' unnatural craving for cum still makes her power through the ordeal due to a desperate wanting for a substance that also disgusts her.',
            );
          }
          text(' ');
        }
        text(
          ' The sloppy secretions are expelled in a terrible gag and flow down in cascades over her body, smearing it with a curtain of disgrace and failure.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(' The girl is very uncomfortable but tries to hide her disgust from you. ');
        show(s.girlnames, '$girlnames');
        text(' watery eyes, staring blankly into a bush of ');
        if (s.masterfilth <= 29) {
          text('smelly');
        }
        text(
          " pubes, make her revulsion pretty apparent, however, as if the tremor running through her body wasn't enough of a sign. ",
        );
        if (t.cumaddict === true) {
          text(
            "Despite this, she's working your cock with an unexpected hunger, craving what it'll eventually produce. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'The girl seems distant. It’s obvious that she’s not genuinely into the act, probably finding it both disgusting and boring',
        );
        if (t.cumaddict === true) {
          text(' - despite her obvious, and unnatural, craving for your cum');
        }
        text('. ');
        if (s.oralsp5 !== true) {
          text(
            "For now, she's able to maintain an air of calmness, but that might change if you decide to prolong the blowjob or turn it into something more unpleasant by forcing her to deepthroat your dick. ",
          );
          s.oralsp5 = true;
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text('The girl’s eyes stare right through you, devoid of both sexual pleasure and physical excitement');
        if (t.cumaddict === true) {
          text(' - except for a deep, unnatural craving');
        }
        text(
          ". Her mind seems to have wandered off to a place that's more enjoyable and if feels like you have your penis connected to a milking machine instead of a ",
        );
        if (s.age <= 21) {
          text('young');
        }
        text(" girl's mouth. ");
      }
      text(' ');
      if (s.descroll2 <= 2) {
        s.oralwear += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.arousal === 0) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(' ');
        if (t.sk === 1) {
          text('However,');
        } else {
          text('Adding to the atmosphere of mediocre performances,');
        }
        text(
          ' the girl is devoid of any real affection while performing her duties. She fakes it pretty good, though, at times almost convincing you that she likes having your cock in her mouth. ',
        );
        if (t.cumaddict === true) {
          text(
            "The girl's frantic tugging motions do however reveal a desperate craving for what this session will eventually yield her.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          "The girl seems lost at times, obviously having trouble staying focused. You cannot tell if she's enjoying herself",
        );
        if (t.cumaddict === true) {
          text(', except for a deep, primordial craving');
        }
        text('.');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'The girl has her focus set on finishing the oral intercourse as quickly as possible. Any aroused moans or suggestive smiles she might throw your way are false and used only to stimulate you into the ejaculation that will end this ordeal',
        );
        if (t.cumaddict === true) {
          text(' and satisfy her helpless desire for cum');
        }
        text('. And that is hopefully very soon. ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(
          "The girl moans and seems relaxed, but it's hard to tell if she actually likes what the two of you are doing right now. ",
        );
        if (t.cumaddict === true) {
          text(
            "Her frantic tongue does however reveal that she's desperate for what your shaft might yield her once this ordeal is finished.",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.arousal >= 1 && s.arousal <= 3) {
      text(' ');
      if (s.descroll2 <= 1) {
        text('The girl isn’t too uncomfortable but seems to lack that genuine spirit of sexual arousal you want your ');
        show(t.callit, '_callit');
        text(' to have while working your dick. ');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          ' The girl seems genuinely satisfied, occasionally smiling and making aroused comments about your cock.  ',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        if (s.arousal >= 3) {
          text('You notice that the girl seems genuinely aroused');
          if (t.sk !== 1) {
            text(', however');
          }
          text('. She gives you a suggestive look while saying: ');
        } else {
          text(
            'The girl isn’t overly-excited but doesn’t seem to suffer from disgust. There might even be some form of excitement in the way she handles your ball-sack.',
          );
        }
      }
      text(' ');
      if (s.descroll2 >= 4) {
        if (s.arousal >= 3) {
          text('Words uttered by ');
          show(s.girlname, '$girlname');
          text(' during the act confirm a genuine commitment from her side');
          if (t.sk !== 1) {
            text(', despite the poor performance');
          }
          text(':');
        } else {
          text(
            "The girl occasionally smiles at you, even if she doesn’t seem to be completely blown away by arousal herself. It's hard to judge if she's enjoying herself.",
          );
        }
      }
      text(' ');
      if (s.descroll2 >= 3 && s.arousal >= 3) {
        html('<br><br>');
        s.descroll4 = random(1, 6);
        if (s.girlid !== 13) {
          text(' ');
          if (s.descroll4 === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Mmm… Yeah… you like this, ');
              show(s.callname, '$callname');
              text('? You like my warm mouth?');
            });
          }
          text('  ');
          if (s.descroll4 === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('You like my mouth? ');
              if (s.masterage >= 46) {
                text('You like having a young girl like me sucking your dick?');
              }
            });
          }
          text('  ');
          if (s.descroll4 === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmh… yeah… I’m gonna take it deeper this time. I love having your dick in my mouth!</em>');
          }
          text('  ');
          if (s.descroll4 === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Your cock is really hard, ');
              show(s.callname, '$callname');
              text('!');
            });
          }
          text('  ');
          if (s.descroll4 === 5) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.body >= 2) {
                text('You’re really hard! And sooo big! Almost too big for a little girl like me!');
              } else {
                text('You like it when a young girl like me blows your cock, ');
                show(s.callname, '$callname');
                text("? You're almost too big for my little mouth!");
              }
            });
          }
          text('  ');
          if (s.descroll4 === 6) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Mmh… You can cum in my mouth anytime, ');
              show(s.callname, '$callname');
              text('! I love having your cock inside me!');
            });
          }
          text('  ');
        } else {
          text(' ');
          if (s.descroll4 <= 2) {
            text('MMh… This isn’t too bad… After all…');
          }
          text(' ');
          if (s.descroll4 >= 3) {
            text('Mmh… You state surprisingly well, Sir…');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.likeoral <= 69 && s.descroll4 === 6) {
        s.likeoral += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.arousal >= 4 && s.arousal <= 7) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(
          'Aroused moans and genuine shivers of sexual pleasure confirm that the girl really likes what the two of you are doing right now.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'You observe a genuine dedication as the girl works your penis. It’s obvious that she’s enjoying herself.',
        );
      }
      text(' ');
      if (s.descroll2 >= 3) {
        text(
          "The girl's commitment reveals her true lust; she seems turned on and works your dick with a devotion that's impossible to fake",
        );
        if (t.sk !== 1) {
          text(', despite the poor performance');
        }
        text('.');
      }
      text(' ');
      if (s.traitjaded <= 49) {
        s.happiness += 1;
      }
      text(' ');
      if (s.descroll2 <= 2 || s.cock >= 3) {
        s.oralwear += 1;
      }
      text(' ');
      if (s.likeoral <= 69) {
        s.likeoral += 1;
      }
      text(' ');
      if (s.likeoral >= 70 && s.descroll4 === 6) {
        s.likeoral += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.arousal >= 8) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(
          "The girl is in heaven. She's moaning constantly, with sweat streaming down over her face, clearly aroused to the point of an orgasm and loving every second that your dick is inside her. ",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          "Without doubt, you’re observing a girl whose oral dedication and arousal is nothing more than the works of a true cum slave. She absolutely loves what she's doing and worships your cock with each pull",
        );
        if (t.sk !== 1) {
          text(', despite the poor performance');
        }
        text('. ');
      }
      text(' ');
      if (s.descroll2 >= 3) {
        text(
          'Ecstatic shivers, lustful moans, and a focus of euphoric dedication around your penis reveal that the girl has ascended to a higher plane of ecstasy. Her body could go on doing this until turning limp from exhaustion.  ',
        );
      }
      text(' ');
      if (s.masterlove <= 79) {
        if (s.traitjaded <= 49 || t.ran <= 1) {
          s.masterlove += 1;
        }
      }
      text(' ');
      if (s.traitjaded <= 49 || t.ran <= 1) {
        s.happiness += 1;
      }
      text(' ');
      if (s.descroll2 <= 2) {
        s.oralwear += 1;
      }
      text(' ');
      if (s.likeoral <= 69) {
        s.likeoral += 1;
      }
      text(' ');
      if (s.likeoral >= 70 && s.descroll4 === 6) {
        s.likeoral += 1;
      }
      text(' ');
      if (s.traitoralfix >= 50 && t.ran <= 3) {
        s.happiness += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.npc.belted >= 2 && s.beltnote === undefined) {
      html('<br><br>');
      if (t.ran === 1) {
        text('In addition to having your cock in her mouth, ');
        show(t.girlnames, '_girlnames');
        text(' dildo belt will keep her other holes busy throughout this session.');
      }
      text(' ');
      if (t.ran === 2) {
        text('At a few occasions, ');
        show(t.girlname, '_girlname');
        text(
          " moves her hips from side to side as her body is overwhelmed by the sensation of getting penetrated in all three holes at the same time, thanks to the dildo belt she's wearing.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('The dildo belt, which is strapped tightly around ');
        show(t.girlnames, '_girlnames');
        text(' hips, will keep all her holes filled throughout this session.');
      }
      text(' ');
      if (t.ran === 4) {
        show(t.girlnames, '_girlnames');
        text(" dildo belt makes sure her other holes are occupied as she's blowing your hardon.");
      }
      text(' ');
      s.beltnote = true;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (t.stopcat !== true) {
    text(' ');
    if (s.arousal <= -8) {
      text(' ');
      if (s.descroll2 <= 1) {
        s.arousal -= 1;
      }
      text(' ');
      if (s.descroll2 >= 4) {
        s.arousal = -7;
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel -= 2;
      text(' ');
      s.humiliation += 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= -7 && s.arousal <= -4) {
      text(' ');
      if (s.descroll2 <= 1) {
        s.arousal = -8;
        text('  ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(' ');
        s.arousal = -3;
        text(' ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel -= 2;
      text(' ');
      s.humiliation += 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= -3 && s.arousal <= -1) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(' ');
        s.arousal = -4;
        text(' ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(' ');
        s.arousal = 0;
        text(' ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel -= 1;
      text(' ');
    }
    text(' ');
    if (s.arousal === 0) {
      text(' ');
      if (s.descroll2 <= 1) {
        s.arousal = -1;
        text('  ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        s.arousal = 1;
        text('  ');
      }
      text(' ');
      s.descroll = 2;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 1 && s.arousal <= 3) {
      text(' ');
      if (s.descroll2 <= 1) {
        s.arousal = 0;
        text('  ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        s.arousal = 4;
        text('  ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel += 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 4 && s.arousal <= 7) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(' ');
        s.arousal = 3;
        text(' ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        s.arousal = 8;
        text('  ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel += 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 8) {
      text(' ');
      if (s.descroll2 <= 1) {
        s.arousal = 7;
        text('  ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        s.arousal += 1;
        text('  ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel += 2;
      text(' ');
      if (s.scarefactor >= 3 && s.skillroll <= 50) {
        s.scarefactor -= 1;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (
    s.tempstamina <= 5 &&
    s.arousal <= 0 &&
    s.likeoral <= 59 &&
    s.masterlove <= 99 &&
    s.happiness >= 29 &&
    s.isjerking <= 0 &&
    s.oralxp <= 19
  ) {
    html('<br><br>');
    show(s.girlname, '$girlname');
    html(' is exhausted. Her <strong>Happiness (-1)</strong> has decreased! ');
    if (s.toldjerk !== true) {
      html("<br><br>It looks like she'd appreciate if you just jerked off inside her mouth instead.");
      s.toldjerk = true;
    }
    text(' ');
    s.happiness -= 1;
    text(' ');
  }
  text(' ');
  if (s.fuckcount <= 2 && s.fuckcount >= 1) {
    html('<br><br><strong>You’re extremely aroused and will cum any second!</strong> ');
  }
  text(' ');
  if (s.fuckcount <= 0) {
    html('<br><br><strong>You need to cum right now!</strong> ');
  }
  text(' ');
  t.oralorg = true;
  text(' ');
  include('OrgEngine');
  if (s.oralrounds === 1) {
    s.oralrounds = 2;
  }
}
