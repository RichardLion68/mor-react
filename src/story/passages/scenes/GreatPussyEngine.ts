// Migrated from Twine passage "GreatPussyEngine" (tags: nobr).
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'GreatPussyEngine', tags: ['nobr'] };

export default function p_GreatPussyEngine() {
  s.descroll = random(1, 4);
  s.descroll2 = random(1, 5);
  s.descroll4 = random(1, 8);
  t.ran1 = random(1, 4);
  t.ran2 = random(1, 6);
  s.skillroll = random(1, 100);
  include('DiceRolls');
  text(' ');
  s.chance = s.fuckskill;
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
  if (s.pussyscene3 !== true) {
    text(' ');
    if (s.skillroll <= 10 && s.fuckskill <= 49) {
      t.inc = true;
    }
    text(' ');
    if (s.skillroll <= 7 && s.fuckskill <= 79) {
      t.inc = true;
    }
    text(' ');
    if (s.skillroll <= 5 && s.fuckskill <= 99) {
      t.inc = true;
    }
    text(' ');
  }
  text(' ');
  if (s.mastercharm <= 20) {
    s.chance -= 10;
  }
  text(' ');
  if (s.mastercharm >= 80) {
    s.chance += 10;
  }
  text(' ');
  if (s.masterbeauty <= 10) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterbeauty <= 20) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterbeauty <= 40) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterbeauty >= 70) {
    s.chance += 5;
  }
  text(' ');
  if (s.masterbeauty >= 90) {
    s.chance += 15;
  }
  text(' ');
  if (s.masterbeauty >= 100) {
    s.chance += 15;
  }
  text(' ');
  if (s.masterbeauty >= 120) {
    s.chance += 25;
  }
  text(' ');
  if (s.manipulate >= 70) {
    s.chance += 5;
  }
  text(' ');
  if (s.masterstrength >= 75) {
    s.chance += 10;
  }
  text(' ');
  if (s.lickskill >= 50) {
    s.chance += 5;
  }
  text(' ');
  if (s.lickskill >= 90) {
    s.chance += 5;
  }
  text(' ');
  if (s.masterage <= 25) {
    s.chance += 6;
  }
  text(' ');
  if (s.masterage >= 46) {
    s.chance -= 3;
  }
  text(' ');
  if (s.arousal <= -12) {
    s.chance -= 8;
  }
  text(' ');
  if (s.arousal <= -8) {
    s.chance -= 8;
  }
  text(' ');
  if (s.arousal <= -7) {
    s.chance -= 5;
  }
  text(' ');
  if (s.arousal <= -5) {
    s.chance -= 5;
  }
  text(' ');
  if (s.arousal <= -3) {
    s.chance -= 5;
  }
  text(' ');
  if (s.arousal <= -1) {
    s.chance -= 10;
  }
  text(' ');
  if (s.arousal >= 1) {
    s.chance += 8;
  }
  text(' ');
  if (s.arousal >= 2) {
    s.chance += 8;
  }
  text(' ');
  if (s.arousal >= 4) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 6) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 8) {
    s.chance += 12;
  }
  text(' ');
  if (s.like === true) {
    s.chance += 10;
  }
  text(' ');
  if (s.like === false) {
    s.chance -= 20;
  }
  text(' ');
  if (s.likepussy <= 10) {
    s.chance -= 5;
  }
  text(' ');
  if (s.likepussy <= 20) {
    s.chance -= 5;
  }
  text(' ');
  if (s.likepussy >= 40) {
    s.chance += 5;
  }
  text(' ');
  if (s.likepussy >= 50) {
    s.chance += 5;
  }
  text(' ');
  if (s.likepussy >= 70) {
    s.chance += 15;
  }
  text(' ');
  if (s.likepussy >= 80) {
    s.chance += 15;
  }
  text(' ');
  if (s.likesadist <= 3) {
    s.chance -= 5;
  }
  text(' ');
  if (s.likesadist >= 35) {
    s.chance += 8;
  }
  text(' ');
  if (s.likesadist >= 60) {
    s.chance += 20;
  }
  text(' ');
  if (s.likesadist >= 80) {
    s.chance += 20;
  }
  text(' ');
  if (s.masterlove <= 0) {
    s.chance -= 20;
  }
  text(' ');
  if (s.masterlove <= 9) {
    s.chance -= 20;
  }
  text(' ');
  if (s.masterlove <= 19 && s.fuckskill <= 69) {
    s.chance -= 20;
  }
  text(' ');
  if (s.masterlove <= 49 && s.fuckskill <= 69) {
    s.chance -= 12;
  }
  text(' ');
  if (s.masterlove >= 75) {
    s.chance += 10;
  }
  text(' ');
  if (s.pussyscene3 !== true) {
    text(' ');
    if (s.fuckskill >= 90) {
      s.chance += 10;
    }
    text(' ');
    if (s.fuckskill >= 120) {
      s.chance += 10;
    }
    text(' ');
  }
  text(' ');
  if (s.mctraitugly >= 100 && t.npc.traitsu >= 75) {
    text(' ');
    s.chance -= 20;
    text(' ');
  }
  text(' ');
  if (t.npc.traitanal >= 51) {
    text(' ');
    s.chance -= 30;
    text(' ');
  }
  text(' ');
  if (s.health <= 4) {
    s.chance -= 10;
  }
  text(' ');
  if (s.health <= 9) {
    s.chance -= 10;
  }
  text(' ');
  if (s.health <= 14) {
    s.chance -= 10;
  }
  text(' ');
  if (s.willpower >= 74) {
    s.chance -= 8;
  }
  text(' ');
  if (s.happiness <= 19) {
    s.chance -= 10;
  }
  text(' ');
  if (s.skillroll === 1) {
    s.chance += 60;
  }
  text(' ');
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
      s.chance -= 10;
    }
    text(' ');
  }
  text(' ');
  if (s.likesadist <= 74) {
    text(' ');
    if (s.pussywear >= 25) {
      s.chance -= 10;
    }
    text(' ');
    if (s.pussywear >= 50) {
      s.chance -= 10;
    }
    text(' ');
    if (s.pussywear >= 75) {
      s.chance -= 15;
    }
    text(' ');
    if (s.analwear >= 25) {
      s.chance -= 10;
    }
    text(' ');
  }
  text(' ');
  if (t.npc.traitpain >= 75 && t.npc.pain >= 4) {
    text(' ');
    s.chance += t.npc.pain * 4;
    text(' ');
  }
  text(' ');
  if (s.traitnymfo >= 51) {
    s.chance += 20;
  }
  text(' ');
  if (t.npc.lesbian >= 25) {
    s.chance -= 25;
  }
  text(' ');
  if (s.cock >= 3 && s.skillroll <= 5 && s.willpower >= 25 && t.npc.status !== 5 && t.npc.ostatus !== 5) {
    s.willpower -= 1;
  }
  text(' ');
  if (s.traitsize >= 5 && s.cock >= 4 && s.masterlove >= 20) {
    s.chance += 18;
  }
  text(' ');
  if (s.traitsize >= 5 && s.cock >= 3 && s.masterlove >= 20) {
    s.chance += 18;
  }
  text(' ');
  if (s.traitsize >= 5 && s.cock <= 2) {
    s.chance -= 8;
  }
  text(' ');
  if (s.traitdelicate >= 50 && s.likesadist <= 19 && s.cock >= 2) {
    s.chance -= 20;
  }
  text(' ');
  if (s.actway === 1) {
    text(' ');
    s.descroll3 = random(0, 9);
    text(' ');
    if (s.pussyscene1 === true) {
      s.pic = 28;
    }
    text(' ');
    if (s.pussyscene2 === true) {
      s.pic = 30;
    }
    text(' ');
    if (s.traitdelicate >= 50) {
      s.pussywear += 1;
    }
    text(' ');
    if (s.cock >= 2 && s.descroll <= 2 && s.pussywear <= 24) {
      s.pussywear += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.actway >= 2) {
    text(' ');
    if (t.bres <= 2) {
      s.pussywear += 1;
    }
    text(' ');
    if (t.bres <= 3) {
      s.pussywear += 1;
    }
    text(' ');
    if (s.actway === 2) {
      text(' ');
      s.descroll3 = random(6, 12);
      text(' ');
      if (s.pussyscene1 === true) {
        s.pic = 28;
      }
      text(' ');
      if (s.pussyscene2 === true) {
        s.pic = 30;
      }
      text(' ');
      if (s.descroll === 1 && s.pussywear <= 25) {
        s.pussywear += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.actway === 3) {
      text(' ');
      s.descroll3 = random(11, 16);
      text(' ');
      if (s.descroll === 1 && s.pussywear <= 55) {
        s.pussywear += 1;
      }
      text(' ');
      if (s.pussyscene1 === true) {
        s.pic = 29;
      }
      text(' ');
      if (s.pussyscene2 === true) {
        s.pic = 31;
      }
      text(' ');
      if (s.traitdelicate >= 50 && s.cock >= 2 && s.pussyxp <= 40) {
        s.pussywear += 1;
      }
      text(' ');
      if (s.traitdelicate >= 50 && s.cock >= 3 && s.pussyxp <= 29) {
        s.health -= 1;
        s.pain += 1;
      }
      text(' ');
      if (s.traitdelicate >= 50 && s.cock >= 4) {
        s.pussywear += 2;
        s.pain += 1;
        s.health -= 1;
      }
      text(' ');
      if (s.cock >= 4) {
        s.pussywear += 2;
        s.pain += 1;
        s.health -= 1;
      }
      text(' ');
      if (s.traitvanilla >= 50) {
        s.chance -= 15;
      }
      text(' ');
      if (t.npc.traitbrat >= 51 && t.npc.traitsub >= 50) {
        s.chance += 25;
      }
      text(' ');
    }
    text(' ');
    if (s.cock >= 2 && s.descroll === 1) {
      s.pussywear += 1;
    }
    text(' ');
    if (s.likesadist >= 15) {
      s.descroll2 += 1;
    }
    text(' ');
    if (s.traitdelicate >= 50 && s.cock >= 2 && s.descroll <= 2 && s.pussywear <= 19) {
      s.pussywear += 1;
    }
    text(' ');
    if (s.traitdelicate >= 50 && s.cock >= 3 && s.pussyxp <= 60 && s.descroll <= 2) {
      s.pussywear += 1;
    }
    text(' ');
    if (s.likesadist <= 39) {
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.descroll2 -= 1;
      text(' ');
    } else {
      text(' ');
      s.descroll2 += 1;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && s.likesadist >= 15 && s.arousal <= 2) {
      s.arousal += 1;
    }
    text(' ');
    if (s.give === 5 && s.descroll3 >= 12 && s.traitjaded <= 49) {
      s.happiness += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.chance >= 1) {
    text(' ');
    s.arousal += 1;
    text(' ');
    s.descroll2 += 1;
    text(' ');
  }
  text(' ');
  if (s.chance >= 40) {
    text(' ');
    s.arousal += 1;
    text(' ');
    s.descroll2 += 1;
    text(' ');
  }
  text(' ');
  if (s.chance <= 0) {
    text(' ');
    s.descroll2 -= 1;
    text(' ');
  }
  text(' ');
  if (s.chance <= -50) {
    text(' ');
    s.descroll2 -= 1;
    text(' ');
    s.arousal -= 1;
    text(' ');
  }
  text(' ');
  if (s.descroll4 === 1 && t.npc.clitpir === 1 && s.arousal <= 2) {
    s.arousal += 1;
  }
  text(' ');
  if (s.girlid === 13) {
    text(' ');
    if (s.masterlove <= 74 && s.likesadist <= 39 && s.likepussy <= 79) {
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
  text(' ');
  if (s.pussyscene3 === false) {
    text(' ');
    if (s.pussyrounds === 1) {
      text(' ');
      t.fuck = true;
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
        text('You begin your lovemaking with ');
        show(s.girlname, '$girlname');
        text(
          " using the uttermost care and respect, focusing solely on her well-being instead of your own self-gratification. It's sometimes hard to tell if your cock is even moving since you're sawing into her womb with such tenderness. ",
        );
        if (s.cock >= 3 && s.likesadist <= 29) {
          html('<br><br>But despite all your softness and care, ');
          show(s.girlname, '$girlname');
          text(
            " moans from discomfort when your large shaft expands her in a way that's physically impossible to ignore, no matter how careful you are.",
          );
          s.arousal -= 1;
        }
      }
      text(' ');
      if (s.descroll3 === 2) {
        text("You're careful when you begin your lovemaking and move your shaft in and out of ");
        show(s.girlnames, '$girlnames');
        text(
          ' pussy with a devout tenderness that puts her before your own gratification. You increase your pace after a couple of minutes but slow down the moment you notice any signs of discomfort from your partner.',
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('You try your best to make ');
        show(s.girlname, '$girlname');
        text(' feel relaxed and comfortable');
        if (s.age <= 20 && s.masterage >= 46) {
          text(
            ', especially since your age difference makes such emotions harder to summon in intimate situations like this',
          );
        } else {
          text(" by using a tenderness that's solely focused on gratifying your partner");
        }
        text(
          ". The girl's experience shifts between a gentle cradling, draped in aroused sweat, and devotional pauses where you stop moving your cock and focus on caressing and kissing her ",
        );
        if (s.age <= 19) {
          text('young');
        }
        text(' body instead.');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text('You start your intercourse rather intensively and fuck ');
        show(s.girlnames, '$girlnames');
        text(
          " pussy with deep thrusts that she's able to feel through her entire body. However, there's nothing wrong with your attitude - you show your ",
        );
        show(t.callit, '_callit');
        text(' your fullest respect and slow down when she seems uncomfortable or utters a painful moan.  ');
      }
      text(' ');
      if (s.descroll3 === 5) {
        text('You land your first thrusts slowly and carefully deep inside ');
        show(s.girlnames, '$girlnames');
        text(
          " pussy before increasing your power. You slow down if you notice she's feeling uncomfortable but maintain a rather intense pace during the following ten minutes.",
        );
      }
      text(' ');
      if (s.descroll3 === 6) {
        if (s.cock >= 3) {
          show(s.girlname, '$girlname');
          text(
            ' lets out a shriek of surprise when you park your huge cock over her cervix and push it deeper into her womb. Your ',
          );
          show(t.callit, '_callit');
          text(' is obviously having trouble coping with its size, and it ');
          if (s.arousal >= 1) {
            text("doesn't matter how aroused she is");
          } else {
            text("wouldn't matter even if she'd be aroused");
          }
          text(', your enormity makes it physically impossible to react in any other way.');
        } else {
          text(' You park your cock deep inside ');
          show(s.girlnames, '$girlnames');
          html(
            ' pussy with a vigorous push, but give her a couple of seconds to adapt and embrace your manhood before continuing. <br>' +
              '<br>' +
              'The following ten minutes are both loving and intense. You thrust her deeply, and caress her body in all sorts of ways, hoping that a joint excitement will bring the best outcome. ',
          );
        }
      }
      text(' ');
      if (s.descroll3 === 7) {
        if (s.age <= 19) {
          text('You embrace ');
          show(s.girlnames, '$girlnames');
          text(
            ' teenage body and wallow in its youth as you begin thrusting her with your cock; in a careful way, of course, but also deep and thoroughly. ',
          );
        } else {
          text('You wrap your arms around ');
          show(s.girlnames, '$girlnames');
          text(' body and begin working her pussy with deep, slow-moving thrusts. ');
        }
        html(
          '<br><br>' +
            "The following ten minutes are rather intense. The girl's thrown back and forth as you increase your rhythm, only held in place by your resolute grasp. The mixed noises of ",
        );
        show(s.girlnames, '$girlnames');
        text(
          " cries, your masculine moans, and the wet sound from when your bodies hit each other create a cacophony of lewdness that's heard by anyone passing your building on the outside.",
        );
      }
      text(' ');
      if (s.descroll3 === 8) {
        text('You squeeze your body tight against ');
        show(s.girlname, '$girlname');
        text(', trying to increase the passion between the two of you');
        if (s.arousal >= 1) {
          text(' even further');
        } else {
          text(', especially now when she seems to be slipping away');
        }
        text(
          '. Your new position makes it difficult to fuck her thoroughly, so you focus on holding still during longer intervals, which gives ',
        );
        show(s.girlname, '$girlname');
        text(' a chance to feel your cock throbbing and pulsating inside her. ');
      }
      text(' ');
      if (s.descroll3 === 9) {
        if (s.girlid === 1) {
          show(s.girlnames, '$girlnames');
          text(
            ' pussy is unusually slick, with barely defined pussy-lips, and plowing through it feels more like fucking a mouth than a vagina. ',
          );
        } else {
          text(' ');
          show(s.girlnames, '$girlnames');
          text(
            " pussy wraps itself around your cock more and more with every thrust, and you've built up gratifying wetness after only 30 seconds of fucking. ",
          );
        }
        html('<br><br>The following ten minutes see a wide variety of focuses and degrees of savagery. You fuck ');
        show(s.girlname, '$girlname');
        text(
          ' with deep thrusts that hammer against her cervix repeatedly, but you also shift your rhythm and coarseness between slow-paced passion and fast-moving roughness.  ',
        );
      }
      text(' ');
      if (s.descroll3 === 10) {
        if (s.cock >= 3) {
          show(s.girlname, '$girlname');
          text(
            ' moans out loud from shock and discomfort as you lodge your massive cock inside her pussy. Unfortunately, its size is physically difficult to handle for the girl, no matter how experienced or aroused she is.',
          );
          s.pussywear += 1;
        } else {
          show(s.girlname, '$girlname');
          text(' moans when your lodge your cock inside her pussy with one quick push.');
        }
        text(
          ' You vary your intensity and depth during the following ten minutes, always careful not to cause her too much pain while still trying to enjoy the act yourself.',
        );
      }
      text(' ');
      if (s.descroll3 === 11) {
        text('You put yourself first and try to get as much gratification as possible from your intercourse with ');
        show(s.girlname, '$girlname');
        text(
          ". You're not abusing the girl as you start ramming her pussy, but don't pay too much attention to smaller signs of discomfort, like when you fuck her a bit too rough or act on her in an unpleasant way.",
        );
      }
      text(' ');
      if (s.descroll3 === 12) {
        text("You're not overly-brutal, but you still use ");
        show(s.girlnames, '$girlnames');
        text(
          " body to satisfy your own sexual needs, with no thoughts on the girl's feelings or emotions. After plowing through your ",
        );
        show(t.callit, '_callit');
        text(
          "'s pussy and squeezing her naked breast in a display of hungry arousal, you begin to ram her over and over in a prolonged act that lasts for almost fifteen minutes. ",
        );
        if (s.body === 1) {
          show(s.girlnames, '$girlnames');
          text(
            ' young pussy has trouble taking a mature manhood like yours and cramps involuntarily for a moment before adapting to the girth of your member.',
          );
          s.pain += 1;
          s.pussywear += 1;
        }
      }
      text(' ');
      if (s.descroll3 === 13) {
        text('Your first thrust is very painful and slams against ');
        show(s.girlnames, '$girlnames');
        text(
          " cervix with such power that her entire body trembles from the impact. The following ten minutes are rough, sweaty, and brutally passionate as you're almost punching your ",
        );
        show(t.callit, '_callit');
        text("'s pussy with your hips. Streaming sweat joins with ");
        show(s.girlnames, '$girlnames');
        text(" pussy-juice, creating a glistening hue that makes it look like you've been on it for hours already. ");
        s.pain += 1;
      }
      text(' ');
      if (s.descroll3 === 14) {
        text('You jump ');
        show(s.girlname, '$girlname');
        text(
          ' like a predator attacking its prey and immediately jolt your cock deep inside her womb. The following twelve minutes are far from calm. as you ram your ',
        );
        show(t.callit, '_callit');
        text(' over and over in a display of hungry arousal. ');
      }
      text(' ');
      if (s.descroll3 >= 15) {
        text('You invade ');
        show(s.girlnames, '$girlnames');
        text(
          " pussy right from the start and penetrate it with such power that she gasps for air. The following ten minutes are a display of an unusual sexual hunger as you plow her womb with your cock over and over, solely thinking about your own gratification with no respect or care for the one you're fucking.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.pussyrounds >= 2 && s.stoporg === undefined) {
      text(' ');
      t.fuck = true;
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
        text('You continue to fuck ');
        show(s.girlnames, '$girlnames');
        text(
          ' pussy with long, tender thrusts, careful not to push your cock too deep inside or cause her any unnecessary pain.',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('While caressing ');
        show(s.girlnames, '$girlnames');
        text(
          ' hips and smelling her bodily scent, you continue to fuck her pussy, slowly and methodically, mixing depth and thoroughness with tenderness and compassion.',
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('You caress ');
        show(s.girlnames, '$girlnames');
        text(
          ' inner thighs while fucking her pussy with deep, careful thrusts, aiming to bring her as much satisfaction as possible. ',
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        text('Your continue to hammer ');
        show(s.girlnames, '$girlnames');
        text(
          ' pussy in a passionate way, trying to enjoy the moment yourself while still adapting to any yelps or uncomfortable twitches from your ',
        );
        show(t.callit, '_callit');
        text('.');
      }
      text(' ');
      if (s.descroll3 === 5) {
        text('You continue to churn your cock inside ');
        show(s.girlnames, '$girlnames');
        text(' ');
        if (s.age <= 19) {
          text('teenage');
        }
        text(
          ' pussy and enjoy the wetness it has built up during the past minutes – especially when you feel trails of sweat and pussy-juice streaming down her inner thighs. ',
        );
      }
      text(' ');
      if (s.descroll3 === 6) {
        text('You continue to hammer ');
        show(s.girlnames, '$girlnames');
        text(
          ' pussy with fast and determined thrusts. Her body trembles from the force of impact and you enjoy the view of her ',
        );
        if (s.body <= 2) {
          text('small');
        }
        text(' boobs bouncing as your hips slam against her over and over again. ');
      }
      text(' ');
      if (s.descroll3 === 7) {
        text('You continue to fuck ');
        show(s.girlname, '$girlname');
        html(
          ' with determined thrusts that mix tenderness with raw force. <br><br>' +
            ' At one occasion, your lust breaks out in a loud cry: <br><br>',
        );
        if (s.descroll === 1) {
          html('<strong>You:</strong> <em>By the fucking Moons. Your pussy is so wonderful.</em>');
        }
        text(' ');
        if (s.descroll === 2) {
          html("<strong>'You:</strong> <em>Ohhh, I could fuck you all day… Mmh…</em>");
        }
        text(' ');
        if (s.descroll === 3) {
          html('<strong>You:</strong> <em>Yeah. Oh, yeah, this is fucking heaven…</em>');
        }
        text(' ');
        if (s.descroll === 4) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text('Yeah… Your ');
            if (s.body <= 2) {
              text('little');
            }
            text(' pussy is the best thing I know. ');
            if (s.body <= 2) {
              text('So fucking tight… Wow…');
            } else {
              text('So wet… So fucking warm…');
            }
          });
        }
        text(' ');
        if (s.descroll === 5) {
          html('<strong>You:</strong> ');
          el('em', {}, () => {
            text("Oh, yeah… This is wonderful. I love bangin' your ");
            if (s.body === 1) {
              text(' tight');
            }
            text('pussy!');
          });
        }
        text('  ');
      }
      text(' ');
      if (s.descroll3 === 8) {
        text('You continue to plow your cock deep inside ');
        show(s.girlnames, '$girlnames');
        text(' pussy and make her feel the fullness of your manhood with every thrust you execute.');
      }
      text(' ');
      if (s.descroll3 === 9) {
        text(
          ' Your intercourse shifts between softer and rougher intervals. You occasionally slow down and enjoy the smell of ',
        );
        show(s.girlnames, '$girlnames');
        text(
          ' hair as you move your cock in and out of her pussy with caring gentleness. A minute later, you’re thrusting your shaft with relentless vigor and pound her cervix with the head of your penis, being way too enchanted with lust to have any thought on how your ',
        );
        show(t.callit, '_callit');
        text(' is feeling about it. ');
      }
      text(' ');
      if (s.descroll3 === 10) {
        text('The intercourse moves on into a more mechanical ordeal as you fuck ');
        show(s.girlnames, '$girlnames');
        text(
          ' pussy monotonously for a long period. You’ve found just the right spot that stimulates you in a very wonderful way, and continue using your ',
        );
        show(t.callit, '_callit');
        text(' to build on that feeling. ');
      }
      text(' ');
      if (s.descroll3 === 11) {
        text('You press yourself closer to ');
        show(s.girlname, '$girlname');
        text(" as you continue to fuck her with deep, determined thrusts. It's really delightful");
        if (s.arousal <= 0) {
          text(', at least for your part,');
        }
        text(
          ' and you enjoy the smell of her freshness and the feeling of every tremor – either of arousal or discomfort - that runs through her body.',
        );
      }
      text(' ');
      if (s.descroll3 === 12) {
        text('You continue to fuck ');
        show(s.girlname, '$girlname');
        text(
          ' in a hungry and dominating manner; pulling her hair, biting her neck and slapping and squeezing her buttocks in an invasive way that demotes her to something resembling a fuck-toy. If this wasn’t enough, you’re also pounding her ',
        );
        if (s.age <= 20) {
          text('tight');
        }
        text(' pussy with heavy thrusts that slam against the opening of her cervix.');
      }
      text(' ');
      if (s.descroll3 === 13) {
        show(s.girlname, '$girlname');
        text(
          " is thrown into a deep, submissive state, created by your selfish search for lust and gratification. Her pussy is nothing more than a cum-bucket and you fuck it like it's a tool you can dispose of after finishing your act.",
        );
      }
      text(' ');
      if (s.descroll3 === 14) {
        text(' You continue to fuck ');
        show(s.girlname, '$girlname');
        text(' with savagery, only thinking about your own sexual gratification and that your ');
        show(t.callit, '_callit');
        text(' is nothing more than a tool to accomplish it. ');
      }
      text(' ');
      if (s.descroll3 >= 15) {
        text('You fuck ');
        show(s.girlname, '$girlname');
        text(
          ' in a way that makes her body fling violently back and forth each time you hit her with one of your heavy thrusts. The impacts are so great that they splatter drops of pussy-juice and sweat over the surface below. ',
        );
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.pussyscene3 === true) {
    text('  ');
    if (s.pussyxp <= 9) {
      s.descroll3 = random(0, 7);
    }
    text('  ');
    if (s.pussyxp >= 10 && s.pussyxp <= 19) {
      s.descroll3 = random(2, 8);
    }
    text('  ');
    if (s.pussyxp >= 20 && s.pussyxp <= 39) {
      s.descroll3 = random(3, 13);
    }
    text('  ');
    if (s.pussyxp >= 40 && s.pussyxp <= 79) {
      s.descroll3 = random(10, 18);
    }
    text('  ');
    if (s.pussyxp >= 80) {
      s.descroll3 = random(12, 20);
    }
    text('  ');
    if (s.skillroll <= 49) {
      s.pic = 32;
    }
    text(' ');
    if (s.skillroll >= 50) {
      s.pic = 33;
    }
    text(' ');
    if (s.pussyrounds >= 1) {
      s.tempstamina -= 1;
    }
    text(' ');
    if (s.pussyrounds === 1) {
      text(' ');
      if (s.descroll3 <= 1) {
        show(s.girlname, '$girlname');
        text(
          " is a true novice when it comes to riding a man. She's even having trouble getting started and needs to push and twist your cock before she's able to fit it properly inside her ",
        );
        if (s.body === 1) {
          text('little');
        }
        text(" pussy. It's an unpleasant experience");
        if (s.age <= 18) {
          text(", and if it weren't for your ");
          show(t.callit, '_callit');
          text("'s youthful cuteness, you'd scold her for her lack of skill.");
        } else {
          text(' and you express your irritation with a meaningful glare.');
        }
      }
      text(' ');
      if (s.descroll3 === 2) {
        show(s.girlname, '$girlname');
        text(
          " doesn't notice that she's insufficiently lubricated, causing your penis a flash of pain as she slides it inside her pussy. She continues after adjusting herself but fails to repair the damage caused by her inexperience. Your next ten minutes are nothing more than a burning and uncomfortable session of monotonous riding that provides you with very little satisfaction. ",
        );
        s.fuckcount += 1;
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('The following ten minutes are monotonous and boring. ');
        show(s.girlnames, '$girlnames');
        text(
          " devoid of both skill and effort, almost riding your cock like it's her first time. You constantly need to adjust her; she's either too dry, or she's arching her back in a way that makes the experience more painful than pleasurable.",
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        show(s.girlnames, '$girlnames');
        html(
          ' having trouble finding a satisfying pace with her hips after settling herself, but eventually gets the hang of it, with some help from you. <br>' +
            '<br>' +
            "The following ten minutes are decent but far from exceptional. She's stiff and uneasy, focusing entirely on moving her pussy-lips up and down your cock, which leaves out all those important little details - like stroking her hands over your chest, rubbing your hips, or giving you a passionate gaze.",
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        show(s.girlnames, '$girlnames');
        text(
          " a little rough around the edges but performs adequately. She starts with slow-going motions before working up a faster pace that leaves you feeling somewhat satisfied. Involuntary shivers and grimaces tell you that she needs to build more muscle mass in her hips, however, and she's not doing anything spectacular during the following ten minutes.",
        );
      }
      text(' ');
      if (s.descroll3 === 6) {
        if (s.cock >= 3) {
          show(s.girlname, '$girlname');
          text(
            " is still a bit too inexperienced to handle the massiveness you possess between your legs and has to adjust and twist before finding herself in a position that's not overly painful. ",
          );
        } else {
          show(s.girlname, '$girlname');
          text(
            " has to adjust and twist herself before finding a not too-uncomfortable position with your manhood inside her. She's able to start her act almost right away, though, and provides you with a decent feeling of satisfaction as the wetness inside her womb embraces your cock. ",
          );
        }
        html(
          '<br><br>' +
            " The following ten minutes are rather good but lacking in anything even close to being advanced or devotional. But you're luckier than most guys when you think about it. Right now, a ",
        );
        if (s.age <= 19) {
          text('young,');
        }
        text(
          ' naked girl is sitting on top of you, trying her best to please and satiate your sexual desires with her body. ',
        );
      }
      text(' ');
      if (s.descroll3 === 7) {
        if (s.cock >= 3) {
          show(s.girlname, '$girlname');
          text(' moans deeply as your huge rod begins to move in and out of her pussy.');
          if (s.girlid === 1) {
            text(
              " It's more reminiscent of a timber log in the house of her former master than a male penis, and she's not experienced enough to handle it properly. ",
            );
          }
        } else {
          show(s.girlname, '$girlname');
          text(
            " begins to move back and forth a bit too hastily, but adjusts her pace accordingly after you've corrected the position of her hips and pressed her deeper down over your cock.",
          );
        }
        text(
          ' The following eight minutes are perfectly okay but far from extraordinary. She cannot maintain a satisfying rhythm due to her lack of proficiency, but the constant change in speed makes the act pretty interesting and varied.',
        );
      }
      text(' ');
      if (s.descroll3 === 8) {
        if (s.age <= 19) {
          show(s.girlname, '$girlname');
          text(
            " begins to move her teenage body like she's riding a horse at Whitehaven stables. The sight of her youthful figure is enough to make you forgive every mistake and every sudden jerk that she does when she tries to adjust her pace.",
          );
        } else {
          show(s.girlname, '$girlname');
          text(
            " straddles you like she's riding a horse and shows a determination that's both stout and pleasing. Every thrust she does take the fullness of your cock and leaves no part of your manhood untouched. ",
          );
        }
        text(
          " The following ten minutes are rather intense, and a glistening hue of sweat quickly covers your partner's body as she continues jumping on top of you. It's a bit monotonous, but still exceptionally pleasant. ",
        );
      }
      text(' ');
      if (s.descroll3 === 9) {
        text('What follows is a sweat-covered and sweet-smelling ordeal of heated passion');
        if (s.arousal <= 0) {
          text(', at least for you, ');
        }
        text(' as ');
        show(s.girlname, '$girlname');
        text(' offers her entire arsenal - a churning, naked body');
        if (s.age <= 19) {
          text(', dangerously youthful and pleasant');
        }
        text(', long-going thrusts with her hips, and ');
        if (s.age >= 20) {
          text('bouncing, delicious breasts');
        } else {
          text(' high-pitched moans');
        }
        html('. <br><br>The act goes on for almost ten minutes and leaves you feeling very satisfied.');
      }
      text(' ');
      if (s.descroll3 === 10) {
        show(s.girlname, '$girlname');
        text(
          " builds up momentum during the first minutes and moves into a speedier ride after she's lubricated her pussy enough to take the fullness of your cock in a not-too-painful way. She's good, there's no doubt about it, but seeing her young body working on top of you adds as much to your satisfaction as the feeling of her cunt muscles tightening around your shaft.",
        );
      }
      text(' ');
      if (s.descroll3 === 11) {
        show(s.girlname, '$girlname');
        text(
          ' builds up a satisfying pace almost right away and cradles you into a heated dance that goes on for over five minutes before she switches to a more slow-going but still very gratifying ride. ',
        );
        if (s.age <= 19) {
          text('A glistening hue of sweat covers her teenage body after the lustful swirl. ');
          show(s.girlname, '$girlname');
          text(' has outdone herself again.');
        }
      }
      text(' ');
      if (s.descroll3 >= 12 && s.descroll3 <= 14) {
        show(s.girlname, '$girlname');
        text(
          " knows what she's doing, there's no doubt about it, and except for a somewhat rushed start, her skill and devotion are enthrallingly pleasant. She's doing the first five minutes with arms raised high above her head, giving you a clear, and almost painfully exciting, view of her ",
        );
        if (s.age <= 19) {
          text('teenage');
        }
        text(' body.');
      }
      text(' ');
      if (s.descroll3 === 15 || s.descroll3 === 16) {
        show(s.girlname, '$girlname');
        text(
          ' shoves you into a lustful swirl of sweat-covered passion right away. Her body sits on top of you and rides your cock like a true professional that excels in all aspects: excellent muscular movements, perfect wetness, and with hands always touching you on the right spots.',
        );
      }
      text(' ');
      if (s.descroll3 === 17 || s.descroll3 === 18) {
        show(s.girlname, '$girlname');
        text(
          " excels herself again when she starts to ride your cock, showing a professional devotion that's nothing else than superb. Everything is so delightful, the churning motions from her hips, the wetness of her pussy, and the enthralling ",
        );
        if (s.age <= 19) {
          text('teenage');
        }
        text(' body displayed in front of you, writhing back and forth in a dance of lust and sweat.');
      }
      text(' ');
      if (s.descroll3 >= 19) {
        show(s.girlnames, '$girlnames');
        text(
          " skills are beyond top-grade. You moan like a bull when her pussy welcomes your cock with the touch of a hundred massaging hands, and it's impossible to control your legs as they start to tremble from desire. The next ten minutes are like a wet dream - the combination of ",
        );
        show(s.girlnames, '$girlnames');
        text(' soft strokes and her writhing');
        if (s.age <= 18) {
          text(', teenage');
        }
        text(" body on top of you is mesmerizing beyond a normal man's understanding. ");
      }
      text(' ');
    }
    text(' ');
    if (s.pussyrounds >= 2) {
      text(' ');
      if (s.descroll3 <= 1) {
        show(s.girlname, '$girlname');
        text(
          " moves her hips with the stiffness of a true amateur. You’re getting very little stimulation as her pussy either is placed too high or too low on your shaft, when it's not occupied with having to take your cock again after accidentally pushing it out.",
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        show(s.girlname, '$girlname');
        text(
          " continues to ride your shaft with a noticeable stiffness. She doesn’t know what she’s doing and keeps your shaft too far inside her to offer you any real satisfaction. She's only giving herself unnecessary pain with her current technique, while also failing to pleasure you in a satisfactorily way. ",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('You fail to get any satisfaction when ');
        show(s.girlname, '$girlname');
        text(
          ' tries to find a better rhythm by moving her hips in a more upturned way. She’s also shaking from the effort, as if a corporal spasm is about to overtake her body. The girl’s obviously very untrained.',
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        show(s.girlname, '$girlname');
        text(
          ' stretches her back upward, trying to get a heavier thrust over your cock. Her amateurish performance makes you even less satisfied than before, however, and only succeeds in bruising your shaft when she’s rubbing her cervix way too rough over its head. ',
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        text('Your intercourse is stiff and provides you with very little stimulation. ');
        show(s.girlname, '$girlname');
        text(
          ' rides your cock with amateurish sloppiness and has no idea how to apply the right amount of thrust or weight over your shaft. It’s only the scene of her wonderful ',
        );
        if (s.age <= 19) {
          text('teenage');
        }
        text(' body bobbing in front of you that keeps your hardon stable. ');
      }
      text(' ');
      if (s.descroll3 === 6) {
        if (s.girlid !== 13) {
          show(s.girlname, '$girlname');
          text(
            " continues to ride your cock with reckless, disorganized movements. You’re enjoying her jerking hips a bit, but she's using the wrong technique to really turn you on and forgets all the other important details to make this interesting.",
          );
        } else {
          text(
            'Caitlin’s vaginal canal spasms as it expands to embrace your rigid member. She’s wet enough for a good fuck, but she is moving much too slowly – afraid that her discomfort will be transformed into actual pain if she increases the pace.',
          );
        }
      }
      text(' ');
      if (s.descroll3 === 7) {
        show(s.girlname, '$girlname');
        text(
          ' rides your cock with good effort. She’s breaking a sweat as she moves her hips and really tries to please you by showing off her body. Her movements are a bit too short to really bring you on, however.',
        );
      }
      text(' ');
      if (s.descroll3 === 8) {
        if (s.girlid !== 13) {
          show(s.girlname, '$girlname');
          text(
            " continues to ride your cock with long and thorough thrusts that are really satisfying. Your penis snaps out a couple of times but she's able to insert it immediately without breaking her rhythm or causing an unpleasant pause. Every movement turns you on, not just from having your cock inside her pussy, it's also the display of her body when it works and rides eagerly in front of you.",
          );
        } else {
          text(
            'Caitlin’s vaginal lips slide up and down your manhood as she works to relax the powerful muscles of her birthing canal. Her rhythm, taking your rigid shaft into her wet, inner embrace is too slow for you to consider a proper fuck, but she is working hard to stretch her sex to your needs.',
          );
        }
      }
      text(' ');
      if (s.descroll3 === 9) {
        if (s.girlid !== 13) {
          show(s.girlnames, '$girlnames');
          text(
            " continuous efforts are giving you a good ride and stimulates your cock’s entire length with long, thorough strokes that are genuinely satisfying. She's bending herself forward a bit too much occasionally, but it's not something that displease you in any way.",
          );
        } else {
          text(
            'Your slave takes your cock into her cunt with a smooth, regular rhythm. It’s stimulating, even if she misses the opportunity to enhance your pleasure using the muscles in her vaginal walls, or by changing the timing or angle of the insertions.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 10) {
        if (s.girlid !== 13) {
          show(s.girlname, '$girlname');
          text(
            ' rocks her hips in just the right way as she continues to fuck your shaft. She doesn’t take it deep enough a couple of times, but you’re fast at hand, helping her by grabbing her buttocks and increasing the intensity of your intercourse.',
          );
        } else {
          text(
            'You feel the heat and wetness of Caitlin’s pussy as she slides up and down your shaft. She’s comfortable with the feeling of your rigid male organ inside her, taking it from the tip to the base of your shaft with each movement.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 11) {
        show(s.girlname, '$girlname');
        text(
          ' rides your cock in a satisfying way. You can really relax as you pull your arms upward and leave the entire act to her.',
        );
      }
      text(' ');
      if (s.descroll3 === 12) {
        show(s.girlname, '$girlname');
        text(
          ' arches herself backward and displays her naked body in a very gratifying way. You have to hold firmly around her waist so that she doesn’t fall away from your shaft, but she manages to stimulate you immensely in this position, both with her hips and by exposing her ',
        );
        if (s.age <= 19) {
          text('teenage');
        }
        text(' boobs.');
      }
      text(' ');
      if (s.descroll3 === 13) {
        show(s.girlname, '$girlname');
        text(
          ' shifts her position several times and manages to stimulate your cock from all sides. Her sensual motions make you extremely aroused.',
        );
      }
      text(' ');
      if (s.descroll3 === 14) {
        if (s.girlid !== 13) {
          show(s.girlname, '$girlname');
          text(
            ' uses her hands to caress your chest and belly with skillful passion. She’s also moving her hips in a delightful way and manages to drive you a great deal closer to an orgasm.',
          );
        } else {
          text(
            'Caitlin is aggressively riding your cock while kneeling astride your hips. It feels like she is trying to pull the cum right out of your balls. You gasp, grabbing at the bed sheets as you try to hold back and enjoy the divine sensation a little bit longer.',
          );
        }
      }
      text(' ');
      if (s.descroll3 === 15) {
        text('Your cock is throbbing intensively as ');
        show(s.girlname, '$girlname');
        text(' continues to ride it. She also lets you touch her body wherever you like – you’re able to enjoy her');
        if (s.age <= 19) {
          text(' youthful');
        }
        text(
          ' breasts, her belly, and the trembling buttocks that’s working your shaft closer and closer to ejaculation.',
        );
      }
      text(' ');
      if (s.descroll3 === 16) {
        show(s.girlname, '$girlname');
        text(
          ' builds on your sexual sensation as she continues to ride your cock. She does it with great skill and knows exactly how to pressure and angle herself correctly.',
        );
      }
      text(' ');
      if (s.descroll3 === 17) {
        show(s.girlname, '$girlname');
        text(' bends and wriggles her ');
        if (s.body <= 2) {
          text('little');
        }
        text(' body in just the right way as your intercourse continues. Your ');
        show(t.callit, '_callit');
        text(
          " is a professional, there's no doubt about it, and you're painfully aroused by every little churning motion she does.",
        );
      }
      text(' ');
      if (s.descroll3 === 18) {
        if (s.girlid !== 13) {
          show(s.girlname, '$girlname');
          text(
            ' continues to ride you with long, well-practiced strokes. She’s making the entire shaft stimulated and knows exactly how to caress your penis-head with her pussy-lips to give your intercourse that special angelic touch.',
          );
        } else {
          text(
            'Caitlin is working your shaft hard with her hot, wet pussy, sliding up and down its length while the powerful muscles in her vaginal walls massage your cockhead. Her eyes are closed, head tossed back as she teases her own nipples to stiff peaks while you watch her writhing body doing what it was created for.',
          );
        }
      }
      text(' ');
      if (s.descroll3 === 19) {
        if (s.girlid !== 13) {
          show(s.girlname, '$girlname');
          text(
            ' moves her hips with devoted professionalism and lets her pussy-lips gently squeeze around your shaft, almost like a mouth blowing it. She’s also moaning with passion and caresses other parts of your body in a way that reveals her familiarity of male anatomy.',
          );
        } else {
          text(
            'Caitlin slams her pussy down to the base of your shaft with each thrust, deliberately clenching the strong muscles of her birthing canal around your cockhead. The sensation is exquisite – like claiming the virginity of a new girl over and over again as you tunnel into your slave’s belly. You groan, overwhelmed by the wonderful sensation.',
          );
        }
      }
      text(' ');
      if (s.descroll3 >= 20) {
        show(s.girlname, '$girlname');
        text(
          ' rides your throbbing shaft like a true goddess. She’s able to move you into a state of pure bliss by working her pussy, belly, and hips in a divine unison that propels you into something that resembles an opioid dream. It’s almost like having a teenage angel blowing your cock.',
        );
        s.fuckcount += 1;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.stoporg === undefined) {
    html('<br><br>');
    if (s.arousal <= -8) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(
          'The girl is having a nightmare and yelps from discomfort almost constantly. It feels like your penis is manhandling her pussy and a shriek of agony answers each ',
        );
        if (s.pussyscene3 === false) {
          text('thrust you plow into her womb');
        } else {
          text('pull she’s making with her hips');
        }
        text('.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'The girl is very uncomfortable and you can feel her dissatisfaction as a constant tremor inside her pussy.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          "The girl experiences an almost unbearable sensation. She twitches from pain each time your cock plows through her pussy and there's not even a faint indication that this is in any way pleasant for your partner.",
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text("The girl's uttering constant moans of discomfort");
        if (s.pussyscene3 === true) {
          text(' while sitting on top of you');
        }
        text(
          '. She’s obviously finding the entire ordeal unbearable and her twitching body tries to eject your penis each time it parks itself inside her.',
        );
      }
      text(' ');
      if (s.descroll2 >= 5) {
        text(
          "The girl's moaning and crying in pain as your penis ravages her womb in a very unpleasant way. You’re able to find a somewhat less agonizing position as you move your hips sideways, but ",
        );
        show(s.girlnames, '$girlnames');
        text(' continuous tremors still reveal her discomfort.');
      }
      text(' ');
      s.masterlove -= 1;
      text(' ');
      s.pussywear += 1;
      text(' ');
      if (s.cock >= 3 && s.pussywear <= 49) {
        s.pussywear += 1;
      }
      text(' ');
      s.likepussy -= 3;
      text(' ');
      s.happiness -= 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= -7 && s.arousal <= -4) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(
          'A deep push with your penis causes the girl to twitch violently and utter a shriek. Her discomfort doesn’t subside until after almost a minute, when you feel her stiffness subsiding. ',
        );
        s.pain += 1;
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'The girl is really uncomfortable. Your penis causes her inner uterine walls to cramp and her facial expressions are constantly shifting between frowning, gasping and shivering distortions of agony.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'The girl lets out several cries of pain as your penis slams her in all the wrong ways possible. She’s finding your intercourse almost unbearable and shivers constantly.',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          "You’re the only one enjoying your sexual act right now. Contrary to you, the girl lets out a constant tirade of moans and yelps, caused by the unpleasantness she's currently feeling. ",
        );
        show(s.girlnames, '$girlnames');
        text(' hips are shivering');
        if (s.pussyscene3 === true) {
          text(' as she continues to ride your cock,');
        }
        text(' and her gaze tells you that she’d be very happy to end this as soon as possible.');
      }
      text(' ');
      if (s.descroll2 >= 5) {
        text(
          'You manage to push the girl into a better position and free her from a ten-minute-long scene of discomfort. This relives her from some of her pain and increases your own stimulation as a stream of pussy-juice embraces your penis.',
        );
        if (s.willpower >= 1) {
          text(' ');
          show(s.girlname, '$girlname');
          text(' is obviously still very uncomfortable though, and she utters:');
        }
      }
      text(' ');
      if (s.descroll2 >= 5 && s.willpower >= 1) {
        html('<br><br>');
        if (s.descroll4 === 1) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Yeah… please, stay there. I’m hurting really bad.</em>');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Please, please, take it slow. My snatch is really sore. I think you’re too big. But this is better… Yes…</em>',
          );
        }
        text(' ');
        if (s.descroll4 === 3) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('It hurts really bad. This is better. Go ');
            if (s.willpower >= 26) {
              text('fucking');
            }
            text(' slow now, okay.');
          });
        }
        text(' ');
        if (s.descroll4 === 4) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ahhh! No, please just, just be still now, okay. Like that… Better…</em>');
        }
        text(' ');
        if (s.descroll4 === 5) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>This is better but… Can't we do something else? I could blow your cock instead?</em>");
          s.promisedoral = true;
        }
        text(' ');
        if (s.descroll4 === 6) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Ouch! You're fucking me too fast. It hurts! Take it slow. That's it.</em>");
        }
        text(' ');
        if (s.descroll4 === 7) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oowww... It stings! Please, be more careful.</em>');
        }
        text(' ');
        if (s.descroll4 === 8) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Go easy now, okay. Oow…</em>');
        }
        text(' ');
      }
      text(' ');
      s.masterlove -= 1;
      text(' ');
      s.pussywear += 1;
      text(' ');
      s.likepussy -= 2;
      text(' ');
      s.happiness -= 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= -3 && s.arousal <= -1) {
      text(' ');
      if (s.descroll2 <= 1) {
        text("It's not hard to tell that the girl experiences great discomfort and her pain increases even further ");
        if (s.pussyscene3 === true) {
          text('when you grab her buttocks and press them deeper down over your shaft');
        } else {
          text('when you get a little carried away while moving your hips');
        }
        text('. She expels a loud cry and starts to shiver.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'The girl is mostly silent during your act. Occasional frowns of discomfort and sporadic moans of pain reveal that she’s not enjoying herself that much, though. ',
        );
        s.likepussy -= 1;
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'The girl tries to avoid all eye contact. She’s obviously not aroused by the mutual intercourse and your throbbing penis doesn’t entice her in any way.',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          "The girl seems distant. It looks like she's doing a shift at the assembly plant with her mind far away from your physical interaction. It's obvious that she’s ",
        );
        if (s.pussyscene3 === true) {
          text('riding your cock');
        } else {
          text('spreading her legs');
        }
        text(' just to please you and not herself.');
      }
      text(' ');
      if (s.descroll2 >= 5) {
        text(
          'Your cock manages to hit the girl in just the right spot, which turns her on for a few seconds. The rigid stiffness continues thereafter, though, and it’s obvious that she’s far away from truly enjoying herself. ',
        );
      }
      text(' ');
      if (s.cock >= 3 || s.pussywear <= 49) {
        s.pussywear += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.arousal === 0) {
      text(' ');
      if (s.descroll2 <= 1) {
        text('The girl expresses a mechanical stiffness and ');
        if (s.pussyscene3 === true) {
          text('rides your penis');
        } else {
          text('spreads her legs');
        }
        text(
          ' only to get the job done as quickly as possible. You’re getting more and more aroused, however, and manage to grab her a bit too hard, causing ',
        );
        show(s.girlname, '$girlname');
        text(' to scream out in pain as your cock slams into her cervix in a way that no girl is able to handle.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('You’re not getting any response from the girl, she’s closed her eyes and seems to drift away mentally.');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'After she’s had her eyes closed for several minutes, the girl opens them up and looks at you with an aroused gaze. It’s pretty obvious that she’s faking it, though, perhaps playing along just to drive you faster to an ejaculation.',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'You get nothing more than a few moans from the otherwise silent girl. It’s hard to tell if she’s enjoying herself.',
        );
      }
      text(' ');
      if (s.descroll2 >= 5) {
        text(
          "A wave of lustful tremors unexpectedly catch the girl after she's been silent for several minutes. An ensuing long moan confirms that she’s becoming genuinely aroused by your act. ",
        );
      }
      text(' ');
      if (s.pussyxp <= 25) {
        s.pussywear += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.arousal >= 1 && s.arousal <= 3) {
      text(' ');
      if (s.descroll2 <= 1) {
        text('After she’s expressed a series of delightful moans, the ');
        if (s.cock >= 3) {
          text('massiveness of your penis');
        } else {
          text('size of your penis');
        }
        text(' overwhelms the girl as you thrust yourself a bit too hard');
        if (s.pussyscene3) {
          text(' upward');
        }
        text('. She lets out a cry of pain and freezes for a couple of seconds before the agony subsides.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'You manage to lead the girl into a delightful sexual arousal after a couple of minutes and she seems genuinely turned on by your intercourse, although not in a heavenly way. ',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'The girl seems to have relaxed herself and fallen into an aroused state. She’s uttering moans of lust and moves her hips in unison with your penis.',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'The girl’s obviously enjoying the feeling of your throbbing penis expanding her pussy, telling from her aroused moans and lustful shivers.',
        );
      }
      text(' ');
      if (s.descroll2 >= 5) {
        html(
          'You manage to drive the girl into a state of rushing arousal for a couple of seconds as you hit her g-spot perfectly with your penis. She lets out a moan of lust and utters: <br>' +
            '<br>',
        );
        if (s.descroll4 === 1) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Yeah… please, please, just like that. Go on..!</em>');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Please, please, take me harder.</em>');
        }
        text(' ');
        if (s.descroll4 === 3) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Yees! Please, fuck me!</em>');
        }
        text(' ');
        if (s.descroll4 === 4) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Ahhh! Oooh… yes. Fuck my pussy, ');
            show(s.callname, '$callname');
            text('… Please, fuck me harder!');
          });
        }
        text(' ');
        if (s.descroll4 === 5) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>That’s it! Just like that. Please, take my pussy!</em>');
        }
        text(' ');
        if (s.descroll4 === 6) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oooh… I love it. Just like that!</em>');
        }
        text(' ');
        if (s.descroll4 === 7) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Yeah. That’s perfect. Just like that!</em>');
        }
        text(' ');
        if (s.descroll4 === 8) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oh… you’re soo deep inside me. It feels so great!</em>');
        }
        text(' ');
      }
      text(' ');
      if (s.pussyxp <= 50 || s.descroll === 1) {
        s.pussywear += 1;
      }
      text(' ');
      s.likepussy += 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 4 && s.arousal <= 7) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(
          "You've turned the girl on, and she makes you aware of your successful mission by uttering a continuous stream of moans. You respond by fucking her more intensively but accidentally drills her pussy a bit too hard with your cock, causing a drop in ",
        );
        show(s.girlnames, '$girlnames');
        text(' arousal.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'Your intercourse continues to drive the girl deeper and deeper into sexual ecstasy. She’s moaning passionately and her entire body language – moving hips, pouting lips, and caressing hands – beg you to fuck her harder.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'After a timeless moment of mutual bliss, you have to stop yourself for a bit as you’re driving both of you too close to a simultaneous orgasm.',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text('The girl screams out in arousal as your ');
        if (s.cock >= 3) {
          text('massive');
        }
        html(' penis stimulates her deeper and deeper into a state of uncontrollable lust.<br><br>');
        if (s.pussyscene3 !== true) {
          text(
            "She begs you to take it easier, afraid of what might happen if you'd push her into a world of carnal savagery that she might not be able to handle. ",
          );
        }
      }
      text(' ');
      if (s.descroll2 >= 5) {
        text(
          "A long, moaning howl reveals that the girl's closing in on an ultimate climax. She’s extremely aroused and her hips shiver intensively ",
        );
        if (s.pussyscene3) {
          text('as they ride your cock');
        } else {
          text('as your penis drills her pussy with an ongoing consistency');
        }
        text('.');
      }
      text(' ');
      if (s.traitjaded <= 49 || t.ran1 <= 2) {
        s.happiness += 1;
      }
      text(' ');
      if (s.pussyxp <= 50 || s.descroll === 1) {
        s.pussywear += 1;
      }
      text(' ');
      if (s.cock >= 3 && s.traitdelicate >= 51) {
        s.pussywear += 1;
      }
      text(' ');
      if (s.likepussy <= 79) {
        s.likepussy += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.arousal >= 8) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(
          'A wave of sexual ecstasy grips the girl and she extrudes deep moans of lust each time your penis hits her cervix. A few hits become too hard, though, temporarily throwing her out from her blissful state. ',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'It’s obvious that the girl is on the verge of a powerful climax! She’s moaning out loud with her mouth gaping, while shivers of strong arousal rocks her body in constant waves.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'The girl works her hips intensively, wanting just more and more of your cock, deeper and deeper inside her. ',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'The intensity of the girl’s aroused state is extreme – loud shrieks and violent tremors constantly rock ',
        );
        show(s.girlnames, '$girlnames');
        text(' body. She wants nothing else than your throbbing hardon and her pussy welcomes it like a hungry mouth.');
      }
      text(' ');
      if (s.descroll2 >= 5) {
        text(
          'The girl has reached a state of constant, lustful screaming. She’s immensely aroused and her entire body tells you of an impending climax. ',
        );
      }
      text(' ');
      if (s.masterlove <= 79) {
        s.masterlove += 1;
      }
      text(' ');
      if (s.traitjaded <= 49 || t.ran1 <= 2) {
        s.happiness += 1;
      }
      text(' ');
      if (s.pussyxp <= 50 || s.descroll <= 2) {
        s.pussywear += 1;
      }
      text(' ');
      if (s.likepussy <= 99) {
        s.likepussy += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.arousal <= -8) {
      text(' ');
      if (s.descroll2 <= 1) {
        s.arousal -= 1;
      }
      text(' ');
      if (s.descroll2 >= 5) {
        s.arousal = -7;
        text(' ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel -= 2;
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
      if (s.descroll2 >= 5) {
        text(' ');
        s.arousal = -3;
        text(' ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel -= 2;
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
      if (s.descroll2 >= 5) {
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
      if (s.descroll2 >= 5) {
        s.arousal = 1;
        text('  ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      if (s.descroll4 === 7) {
        s.arousal += 2;
      }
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
      if (s.descroll2 >= 5) {
        s.arousal = 4;
        text('  ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      if (s.descroll4 === 8) {
        s.arousal += 2;
      }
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
      if (s.descroll2 >= 5) {
        s.arousal = 8;
        text('  ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel += 2;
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
      if (s.descroll2 >= 5) {
        s.arousal += 1;
        text('  ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel += 2;
      text(' ');
    }
    text(' ');
    if (s.age <= 19 || t.npc.traitpure >= 75) {
      t.purefall = true;
    }
    text(' ');
    if (
      t.purefall === true &&
      s.happiness >= 10 &&
      s.actway >= 2 &&
      s.likesadist <= 29 &&
      s.descroll <= 2 &&
      s.arousal <= -5
    ) {
      s.happiness -= 2;
      s.masterlove -= 1;
      if (s.willpower >= 10) {
        s.willpower -= 1;
      }
    }
    text(' ');
    if (t.inc === true) {
      html('<br><br> Your <strong>Copulation skill (+1)</strong> has increased! ');
      s.fuckskill += 1;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.stoporg >= 1) {
    text(' ');
    include('StopOrg');
    text(' ');
  }
  text(' ');
  if (s.fuckcount <= 2 && s.fuckcount >= 1) {
    html('<br><br><strong>You’re extremely aroused and will cum any second!</strong> ');
  }
  text('  ');
  if (t.orgstopped === undefined) {
    text(' ');
    t.pussyorg = true;
    text(' ');
    include('OrgEngine');
    text(' ');
  }
}
