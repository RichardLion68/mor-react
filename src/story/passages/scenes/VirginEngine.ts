// Migrated from Twine passage "VirginEngine".
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'VirginEngine', tags: [] };

export default function p_VirginEngine() {
  s.descroll = random(1, 8);
  text(' ');
  s.descroll2 = random(1, 8);
  text(' ');
  s.descroll3 = random(1, 4);
  text(' ');
  if (s.virginrounds === 0) {
    text(' You walk the girl over to your ');
    if (s.bedroom <= 1) {
      text('dilapidated');
    }
    text(' bedroom where she places herself next the bed and starts to undress. ');
    if (s.likesadist <= 29) {
      text('She’s doing it slowly and hesitantly – obviously trying to prolong her inevitable fate. ');
    } else {
      text("She's both nervous and eager, obviously looking forward to finally getting her virginity taken.");
    }
    html('<br><br> After putting her naked body on top of the bedsheets, ');
    show(s.girlname, '$girlname');
    html(
      " spreads her legs and reveals a beautiful, virgin pussy that’s beckoning you like a siren's song. <br>" +
        '<br><b>Note!</b> Your choice of dominance and gentleness will form ',
    );
    show(s.girlnames, '$girlnames');
    text(' disposition toward vaginal sex! ');
  }
  text(' ');
  if (s.virginrounds === 1) {
    text(' ');
    if (s.cock >= 3) {
      text(' ');
      if (s.descroll3 === 1) {
        text(
          "You put your massive shaft right over the girl’s pussy-lips and push it inside her with determined force. It feels like plowing through an unbroken field, requiring a thrust that's painful for both you and the girl, but with the subtle reward of wet, fertile soil.",
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('The sensation of your grotesque shaft being pushed inside her pussy causes ');
        show(s.girlname, '$girlname');
        text(
          " to scream and moan from pain. As you plow through the girl's hymen, you’re greatly aroused by a surprising tightness that wraps around your cock like a hangman's noose.",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(
          "The sensation of rupturing a virgin is something you rarely get to experience. It's a unique mix of tightness, nervous tremors and the feeling of entering a cavity that no other man has entered before. Your cock adds further to the narrowness, causing the girl to whimper from pain as she tried to embrace the girth of the massive thing that's now lodged inside her.",
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        text('You break through ');
        show(s.girlnames, '$girlnames');
        text(' hymen with a determined thrust, causing the girl to whimper from pain. ');
      }
      html('<br><br>');
      if (s.girlid === 17) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Noooo! By the grace of Allah! Pleeeaase….</em> ');
      } else {
        text(' ');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Noooo!!! Ouch!! Careful!</em> ');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>OUCH!! It hurts! It really hurts! You’re too big… ooohh….</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Careful! You’re so big!</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Nooo! My pussy’s bleeding! I’m gonna die! You’re too big!</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>I'm gonna break! OUCH!</em>");
        }
        text(' ');
        if (s.descroll2 === 6) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No... no! It hurts! You have to pull it out, it’s too big!</em>');
        }
        text(' ');
        if (s.descroll2 === 7) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>OUCH! Nooo!!! Fuck, it hurts!</em>');
        }
        text(' ');
        if (s.descroll2 === 8) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Please! No! You’re too big... Aawh…</em>');
        }
        text(' ');
      }
      text(' ');
      s.pussywear += 5;
      text(' ');
    }
    text(' ');
    if (s.cock <= 2) {
      text(' ');
      if (s.descroll3 === 1) {
        text('You start to push your cock through ');
        show(s.girlnames, '$girlnames');
        text(
          ' tight pussy with slow determination – maybe partly to ease her pain, but mostly so that you get to prolong the sensation of giving a virgin her very first thrust. ',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('You push yourself through ');
        show(s.girlnames, '$girlnames');
        text(
          " tight pussy with one determined thrust. It slips inside with ease, despite the girl's shivering tightness, causing your shaft to become completely lodged inside her.",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('It’s a delightful experience, to plow through ');
        show(s.girlnames, '$girlnames');
        text(
          ' hymen and burying your shaft all the way inside her pussy. The girl shivers from nervousness and doesn’t really know how to relate to this new sensation.',
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          'After letting your shaft rub her pussy-lips for a minute, you angle your cock downwards and thrust yourself inside her with one push. ',
        );
        show(s.girlname, '$girlname');
        text(' lets out a cry of pain as you rupture her hymen and fill her narrow cavity with your manhood.');
      }
      html('<br><br>');
      if (s.girlid === 17) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>OOww… Please… By the sacred Walis! Be careful!</em> ');
      } else {
        text(' ');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Noooo! Ouch. Careful!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>OUCH! Fuuuuck!</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Careful, careful… Ahhh!</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Shit. This really hurts!</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ah, ah, ah… Careful, careful!</em>');
        }
        text(' ');
        if (s.descroll2 === 6) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No... no! Careful!</em>');
        }
        text(' ');
        if (s.descroll2 === 7) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Wooow… shit…</em>');
        }
        text(' ');
        if (s.descroll2 === 8) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Chhi…. Thhhw… Ouch… Yeah…</em>');
        }
        text(' ');
      }
      text(' ');
      s.pussywear += 2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.virginrounds >= 2) {
    text(' ');
    s.descroll = random(1, 5);
    text(' ');
    s.descroll2 = random(1, 4);
    text(' ');
    s.descroll4 = random(1, 8);
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.fuckskill;
    text(' ');
    s.chance -= s.skillroll;
    text('  ');
    if (t.npc !== undefined && t.npc.raanaVeraKestrel === true && t.npc.raanaEvilBitch === true) {
      text(' ');
      if (s.masterwill < t.npc.willpower) {
        s.chance -= 100;
        text(' ');
      } else if (s.masterwill < t.npc.willpower + 40) {
        s.chance -= 30;
        text(' ');
      }
    }
    text(' ');
    if (s.mastercharm <= 20) {
      s.chance -= 10;
    }
    text(' ');
    if (s.mastercharm >= 70) {
      s.chance += 10;
    }
    text(' ');
    if (s.arousal <= -8) {
      s.chance -= 8;
    }
    text(' ');
    if (s.arousal <= -7) {
      s.chance -= 10;
    }
    text(' ');
    if (s.arousal <= -5) {
      s.chance -= 9;
    }
    text(' ');
    if (s.arousal <= -3) {
      s.chance -= 10;
    }
    text(' ');
    if (s.arousal <= -1) {
      s.chance -= 8;
    }
    text(' ');
    if (s.arousal >= 2) {
      s.chance += 5;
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
    if (s.likesadist <= 3) {
      s.chance -= 5;
    }
    text(' ');
    if (s.likesadist >= 5) {
      s.chance += 5;
    }
    text(' ');
    if (s.likesadist >= 35) {
      s.chance += 8;
    }
    text(' ');
    if (s.likesadist >= 50) {
      s.chance += 20;
    }
    text(' ');
    if (s.masterlove <= 0) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterlove <= 19) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterlove <= 49) {
      s.chance -= 12;
    }
    text(' ');
    if (s.masterlove >= 75) {
      s.chance += 25;
    }
    text(' ');
    if (s.masterlove >= 95) {
      s.chance += 20;
    }
    text(' ');
    if (s.masterlove >= 110) {
      s.chance += 25;
    }
    text(' ');
    if (s.masterage >= 46) {
      s.chance -= 3;
    }
    text(' ');
    if (s.willpower >= 74 && s.masterlove <= 49) {
      s.chance -= 8;
    }
    text(' ');
    if (s.happiness <= 19) {
      s.chance -= 6;
    }
    text(' ');
    if (s.cock >= 4) {
      s.pussywear += 1;
      s.chance -= 15;
    }
    text(' ');
    if (s.skillroll === 1) {
      s.chance += 60;
    }
    text(' ');
    if (s.skillroll === 100) {
      s.chance -= 60;
    }
    text('  ');
    if (s.action2 !== true || s.likesadist >= 60) {
      text(' ');
      t.mcvirgin = 0;
      text(' ');
      t.mcvirgin += s.mctakevirgin;
      text(' ');
      t.mcvirgin += s.mctakeanalvirgin;
      text(' ');
      if (t.mcvirgin >= 15) {
        s.chance += 30;
      }
      text(' ');
    }
    text(' ');
    if (s.action1 === true) {
      text(' ');
      s.descroll3 = random(0, 5);
      text(' ');
      if (s.chance >= 1) {
        s.descroll2 += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.action1 === false && s.action2 === false) {
      text(' ');
      s.descroll3 = random(1, 8);
      text(' ');
    }
    text(' ');
    if (s.action2 === true) {
      text(' ');
      s.descroll3 = random(4, 9);
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.descroll2 -= 1;
      text(' ');
      s.willpower -= 1;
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
    if (s.chance >= 20) {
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
    if (s.chance <= -20) {
      text(' ');
      s.descroll2 -= 1;
      text(' ');
    }
    text(' ');
    if (s.descroll3 <= 1) {
      text(
        'You continue to fuck the girl’s pussy with tender thrusts while also trying to ease her with calming words and gentle caressing as she goes through this new experience.',
      );
      s.descroll2 += 1;
    }
    text(' ');
    if (s.descroll3 === 2) {
      text(
        'You’re moving your cock in and out of the girl’s pussy with deep, careful thrusts, trying to find a balance between not hurting her too much while still getting the most out of fucking her.',
      );
    }
    text(' ');
    if (s.descroll3 === 3) {
      text(
        'You continue to fuck the girl with slow, careful thrusts. Sometimes you get a little carried away and plow yourself too deep inside her, but you make it up by kind words and passionate kisses.',
      );
    }
    text(' ');
    if (s.descroll3 === 4) {
      text(
        "You cause the girl to whimper a couple of times as you continue to fuck her tight pussy with determined thrusts. You’re trying your best not to hurt her, but the sensation of her tightness summons an uncontrollable lust inside you that's probably a bit too much for a virgin of ",
      );
      show(s.girlnames, '$girlnames');
      text(' status. ');
    }
    text(' ');
    if (s.descroll3 === 5) {
      text(
        'You continue to fuck the girl’s tight pussy with determined thrusts, moving in and out, bathing in the sensation of her cramping vaginal canal.',
      );
    }
    text(' ');
    if (s.descroll3 === 6) {
      text('You’re working the girl’s pussy really hard as you continue to hammer her with deep, thorough thrusts.');
    }
    text(' ');
    if (s.descroll3 === 7) {
      text('  ');
      if (s.descroll === 1) {
        html('<strong>You:</strong> <em>Oh God! Your pussy is so tight! I’m in fucking heaven!</em>');
      }
      text(' ');
      if (s.descroll === 2) {
        html("<strong>'You:</strong> <em>This is a fucking great day. You’re so tight!</em>");
      }
      text(' ');
      if (s.descroll === 3) {
        html('<strong>You:</strong> <em> Come on! Spread those legs! I want to go deeper…</em>');
      }
      text(' ');
      if (s.descroll === 4) {
        html(
          '<strong>You:</strong> <em>' +
            "Oh by the Moons! You're squeezing my cock really hard. Man, you’re a tight little virgin!</em>",
        );
      }
      text(' ');
      if (s.descroll === 5) {
        html(
          '<strong>You:</strong> <em>' +
            'Hush! Yeah, take my cock! You’ve just lost your innocence! Oh yeah, this is fucking heaven.</em>',
        );
      }
      html(
        '<br><br>' +
          ' You utter your words as you continue to fuck the girl with rough thrusts, whose sole purpose is only to satisfy you, not caring a moment on how ',
      );
      show(s.girlname, '$girlname');
      text(
        ' feels. And you are indeed enjoying taking her virginity, even if the poor girl rocks back and forth from the force of impact as you slam her pussy with your cock.  ',
      );
    }
    text(' ');
    if (s.descroll3 === 8) {
      text(
        'With sadistic brutality, you continue to hammer the girl’s pussy. You’re also caressing her body with a selfish brutality, making sure you get to enjoy the poor girl thoroughly by pulling her nipples, biting her neck and squeezing her buttocks really hard. ',
      );
    }
    text(' ');
    if (s.descroll3 >= 9) {
      text(
        'You continue to ram the poor virgin with brutal savagery. Each thrust makes her body shake from the impact and you show no mercy over the fact that her pussy’s never taken cock before. ',
      );
    }
    html('<br><br>');
    if (s.arousal <= -8) {
      text(' ');
      if (s.descroll2 <= 1) {
        show(s.girlname, '$girlname');
        text(
          ' is in severe pain and cries constantly. You’ve really abused her body and the girl’s expression reveals that you’ve scarred her sexual experience permanently.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        show(s.girlname, '$girlname');
        text(
          ' is extremely uncomfortable! Her body shivers from the abuse and a continuous tirade of shouts and cries tell you that she would like to end this right now. After a minute of constant pain, the girl utters:',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('There is nothing enjoyable in this for ');
        show(s.girlname, '$girlname');
        text(' – she’s very uncomfortable and has her face  locked in a very painful expression.');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        show(s.girlname, '$girlname');
        text(
          ' tries to hold her cries back but it becomes too difficult as your cock scrapes her tight pussy on all sides. She gets a short respite a couple of times when you slow down your thrusts, but it doesn’t help to ease the sensation of overwhelming discomfort.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        html('<br><br>');
        if (s.descroll4 === 1) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Nooo! I’m breaking! Please stop!!!</em>');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oooouch! It burns! IT BURNS!</em>');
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
            text('Please, stop, ');
            show(s.callname, '$callname');
            text('! It really hurts!');
          });
        }
        text(' ');
        if (s.descroll4 === 4) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Nooo! I’m gonna die! It hurts too much!</em>');
        }
        text(' ');
        if (s.descroll4 === 5) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              "No, please! I'll do anything, if you just stop! I’ll… I’ll suck your cock really good! Please! (sobbing)</em>",
          );
          s.promisedoral = true;
        }
        text(' ');
        if (s.descroll4 === 6) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ouch! It’s too fast! I think I’m hurt! My ass is on fire!</em>');
        }
        text(' ');
        if (s.descroll4 === 7) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oowww... It stings! Please! Please stop!</em>');
        }
        text(' ');
        if (s.descroll4 === 8) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Nooo! I can’t take this anymore!</em>');
        }
        text(' ');
      }
      text(' ');
      s.masterlove -= 1;
      text(' ');
      s.pussywear += 5;
      text(' ');
      s.likepussy -= 5;
      text(' ');
      s.happiness -= 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= -7 && s.arousal <= -4) {
      text(' ');
      if (s.descroll2 <= 1) {
        show(s.girlname, '$girlname');
        text(
          " expresses great discomfort as your cock thrashes her virgin pussy over and over. She's not enjoying herself in any way right now.",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        show(s.girlname, '$girlname');
        text(' is really uncomfortable – a condition that’s further confirmed by constant moans and whimpers of pain.');
      }
      text(' ');
      if (s.descroll2 === 3) {
        show(s.girlnames, '$girlnames');
        text(
          ' cramping pussy is a clear sign that she’s really having a bad experience right now. She’s also squeezing her eyes while holding her hands tightly around the bed poles. ',
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text('After many minutes of uncomfortable moans and yelps of pain, you manage to ease ');
        show(s.girlnames, '$girlnames');
        text(
          ' agony somewhat by changing to a downward position that saves the girl from the pain of having your cockhead hammering her cervix.',
        );
      }
      text(' ');
      s.masterlove -= 1;
      text(' ');
      s.pussywear += 4;
      text(' ');
      s.likepussy -= 3;
      text(' ');
      s.happiness -= 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= -3 && s.arousal <= -1) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(
          'The otherwise silent and motionless girl lets out a cry of pain as you go too deep inside her. A long tremor of discomfort follows and drags the poor girl down into an even worse state than before.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        show(s.girlname, '$girlname');
        text(
          ' seems pretty uncomfortable and stiff. She doesn’t give much response in return but it’s quite clear that she’s not enjoying her initiation rite at all.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('Except a few sobs and cries of pain, ');
        show(s.girlname, '$girlname');
        text(" doesn’t express anything that truly reveals how she's feeling right now.");
      }
      text(' ');
      if (s.descroll2 >= 4) {
        show(s.girlname, '$girlname');
        text(
          " feels and looks very nervous, her body being locked in a stiffness that makes her pussy even tighter than when you plowed through her a couple of minutes ago. It's hard to determine what she really feels right now.",
        );
      }
      text(' ');
      s.pussywear += 2;
      text(' ');
    }
    text(' ');
    if (s.arousal === 0) {
      text(' ');
      if (s.descroll2 <= 1) {
        show(s.girlname, '$girlname');
        text(
          " remains silent. A few twitches and frowns reveal that you’re occasionally thrusting her a bit too hard, though, and that she's not in state where she's enjoying herself.",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        show(s.girlname, '$girlname');
        text(
          ' is completely motionless and devoid of any expressions. You can’t tell if she’s enjoying herself or experiences discomfort right now.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('It’s really hard to interpret ');
        show(s.girlnames, '$girlnames');
        text(
          ' expressions. Sometimes she’s frowning and whimpering, obviously from discomfort, but you also perceive a faint shiver of arousal running through her body a couple of times.',
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text('You’re using ');
        show(s.girlname, '$girlname');
        text(
          " like a fuck-doll - she’s just lying there, relaxed and unmoving. The girl is obviously wrestling with a set of sensations she's never felt before. After a couple of minutes, however, a shiver of arousal tells you that she’s suddenly embraced by a wave of sexual lust. ",
        );
        s.likepussy += 1;
      }
      text(' ');
      s.pussywear += 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 1 && s.arousal <= 3) {
      text(' ');
      if (s.descroll2 <= 1) {
        show(s.girlname, '$girlname');
        text(
          ' goes through a long wave of aroused lust. Having her virginity taken is both exciting and scary. Occasional flashes of pain as your penis scrapes her sensitive parts hinder the girl from reaching higher ecstasy right now, however. ',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        show(s.girlnames, '$girlnames');
        text(
          ' virgin pussy embraces your shaft with aroused nervousness. It’s enrolled in a series of intense shivers, caused by both pain and lust, shivers that drive you closer and closer to ejaculation. ',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        show(s.girlnames, '$girlnames');
        text(
          " expressions shift between painful uneasiness and lustful pleasure. She’s having trouble grasping the new sensations she's currently going through, but her virgin pussy is obviously accepting your cock as it continues to ram her.",
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text('After you’ve rammed ');
        show(s.girlname, '$girlname');
        text(
          ' for over ten minutes, you manage to arouse her greatly when you shift your position sideways. A moan of sexual lust is followed by a delightful shiver that runs through the girl’s entire body, even planting itself deep inside you.',
        );
      }
      text(' ');
      s.pussywear += 1;
      text(' ');
      s.likepussy += 3;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 4 && s.arousal <= 7) {
      text(' ');
      if (s.descroll2 <= 1) {
        show(s.girlname, '$girlname');
        text(
          ' is extremely aroused, up until one of your thrusts becomes too powerful for the girl’s pussy to handle. A long cry of pain is followed by a subsiding shiver of discomfort as she tries to gather herself again.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        show(s.girlname, '$girlname');
        text(
          ' shifts between trembling sensations of sexual lust and more uneasy, nervous shivers as your thrusts continue to hammer her delicate insides.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        show(s.girlname, '$girlname');
        text(
          " is raised higher and higher into a state of pure sexual ecstasy as you ram her virginity away. The girl doesn’t really know what to do with her flashing emotions of lust – she’s uttering uneasy moans of arousal and squeezes her eyes shut, obviously afraid of viewing the man that's taking her into this new world of perverted sex. ",
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text('After stimulating her in just the right spot for several minutes, you manage to propel ');
        show(s.girlname, '$girlname');
        text(' into a crying, shivering state of sexual ecstasy. ');
      }
      text(' ');
      s.happiness += 1;
      text(' ');
      s.pussywear += 1;
      text(' ');
      s.likepussy += 7;
      text(' ');
      s.likesadist += 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 8) {
      text(' ');
      if (s.descroll2 <= 1) {
        text('After bathing in a blissful state for several long minutes, ');
        show(s.girlname, '$girlname');
        text(
          ' gets pulled back when you thrust her too deep with your manhood. Fortunately, the painful cry dies out relatively fast. ',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        show(s.girlname, '$girlname');
        text(
          ' is constantly rocked by shivers of lustful arousal. She’s crying out loud each time your shaft slams against her cervix - she’s obviously finding extreme pleasure in getting rammed, despite the growing soreness in her vaginal cavity. ',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        show(s.girlname, '$girlname');
        text(
          ' doesn’t know where to put her arms or how to hold her legs properly – she’s extremely aroused and flails around constantly, unable to settle herself in this new sensation. If it wasn’t for your firm hold, the girl would probably fall down onto the floor.',
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(
          "A tirade of lustful cries reveal that you’ve managed to drive the virgin into a state of pure, lustful ecstasy. She couldn’t dream of a better initiation – your cock has permanently cemented a state of corruption inside her that'll make the girl more positively inclined toward sexual acts in the future. ",
        );
        s.fuckcount -= 2;
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Corruption (+5)</strong> has increased! ');
        s.likesadist += 5;
        text(' ');
      }
      text(' ');
      s.masterlove += 1;
      text(' ');
      s.happiness += 2;
      text(' ');
      s.pussywear += 1;
      text(' ');
      s.likepussy += 10;
      text(' ');
      s.likesadist += 1;
      text(' ');
    }
    text(' ');
    if (s.arousal <= -8) {
      text(' ');
      if (s.descroll2 <= 1) {
        s.arousal -= 1;
      }
      text(' ');
      if (s.descroll2 >= 4) {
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
      s.descroll2 = 2;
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
        s.arousal += 2;
        text('  ');
      }
      text(' ');
      s.descroll2 = 2;
      text(' ');
      s.sexfeel += 2;
      text(' ');
    }
    text(' ');
    if (s.fuckcount <= 2 && s.fuckcount >= 1 && s.arousal <= 8) {
      html('<br><br><strong>You’re extremely aroused and will cum any second!</strong> ');
    }
    text(' ');
    if (s.stampoints <= 0) {
      html(' <strong>You’re too exhausted and cannot continue!</strong> ');
    }
    text(' ');
    if (s.arousal >= 9) {
      html('<br><br>');
      el('em', {}, () => {
        text('Suddenly, ');
        show(s.girlname, '$girlname');
        text(
          " burst out in a loud scream as she's ridden by an orgasm! You can feel her virgin pussy pulling together in delicious cramps as it tightens around your shaft.",
        );
      });
      text(' ');
      if (s.fuckcount <= 0) {
        html('<br><br><em>You also manage to time her orgasm with your ejaculation!</em>');
      }
      text(' ');
      s.masterlove += 2;
      text(' ');
      s.likepussy += 10;
      text(' ');
      s.arousal = 0;
      text('  ');
      if (t.npc.orgtoday === undefined) {
        t.npc.orgtoday = 0;
      }
      text(' ');
      if (t.npc.orgtot === undefined) {
        t.npc.orgtot = 0;
      }
      text(' ');
      t.npc.orgtoday += 1;
      text(' ');
      t.npc.orgtot += 1;
      text(' ');
    }
    text(' ');
    s.virgin = false;
    text(' ');
  }
}
