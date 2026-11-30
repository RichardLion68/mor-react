// Migrated from Twine passage "GreatAnalEngine" (tags: nobr).
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'GreatAnalEngine', tags: ['nobr'] };

export default function p_GreatAnalEngine() {
  s.descroll = random(1, 4);
  s.descroll2 = random(1, 4);
  s.descroll4 = random(1, 8);
  t.ran = random(1, 5);
  include('DiceRolls');
  text(' ');
  if (s.skillroll <= 8 && s.fuckskill <= 49) {
    t.inc = true;
  }
  text(' ');
  if (s.skillroll <= 6 && s.fuckskill <= 79) {
    t.inc = true;
  }
  text(' ');
  if (s.skillroll <= 3 && s.fuckskill <= 99) {
    t.inc = true;
  }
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
  if (s.mastercharm <= 20) {
    s.chance -= 10;
  }
  text(' ');
  if (s.mastercharm >= 80) {
    s.chance += 10;
  }
  text(' ');
  if (s.manipulate >= 70) {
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
  if (s.arousal <= -12) {
    s.chance -= 10;
  }
  text(' ');
  if (s.arousal <= -8) {
    s.chance -= 10;
  }
  text(' ');
  if (s.arousal <= -7) {
    s.chance -= 6;
  }
  text(' ');
  if (s.arousal <= -5) {
    s.chance -= 5;
  }
  text(' ');
  if (s.arousal <= -3) {
    s.chance -= 7;
  }
  text(' ');
  if (s.arousal <= -1) {
    s.chance -= 8;
  }
  text(' ');
  if (s.arousal >= 1) {
    s.chance += 8;
  }
  text(' ');
  if (s.arousal >= 2) {
    s.chance += 5;
  }
  text(' ');
  if (s.arousal >= 4) {
    s.chance += 10;
  }
  text(' ');
  if (s.arousal >= 6) {
    s.chance += 12;
  }
  text(' ');
  if (s.arousal >= 8) {
    s.chance += 12;
  }
  text(' ');
  if (s.health <= 4) {
    s.chance -= 10;
  }
  text(' ');
  if (s.health <= 9) {
    s.chance -= 15;
  }
  text(' ');
  if (s.health <= 14) {
    s.chance -= 15;
  }
  text(' ');
  if (s.like === true) {
    s.chance += 20;
  }
  text(' ');
  if (s.like === false) {
    s.chance -= 10;
  }
  text(' ');
  if (s.likeanal <= 9) {
    s.chance -= 5;
  }
  text(' ');
  if (s.likeanal <= 19) {
    s.chance -= 5;
  }
  text(' ');
  if (s.likeanal >= 30) {
    s.chance += 5;
  }
  text(' ');
  if (s.likeanal >= 80) {
    s.chance += 15;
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
  if (s.likesadist >= 15) {
    s.chance += 8;
  }
  text(' ');
  if (s.likesadist >= 25) {
    s.chance += 8;
  }
  text(' ');
  if (s.likesadist >= 60) {
    s.chance += 40;
  }
  text(' ');
  if (s.likesadist >= 80) {
    s.chance += 40;
  }
  text(' ');
  if (s.likesadist >= 100) {
    s.chance += 20;
  }
  text(' ');
  if (s.masterlove <= 0) {
    s.chance -= 20;
  }
  text(' ');
  if (s.masterlove <= 19) {
    s.chance -= 20;
  }
  text(' ');
  if (s.masterlove <= 39) {
    s.chance -= 12;
  }
  text(' ');
  if (s.masterlove >= 75) {
    s.chance += 10;
  }
  text(' ');
  if (s.masterage >= 46 && s.likesadist <= 29) {
    s.chance -= 3;
    if (s.age <= 19) {
      s.chance -= 5;
    }
  }
  text(' ');
  if (s.willpower >= 74) {
    s.chance -= 8;
  }
  text(' ');
  if (s.happiness <= 19) {
    s.chance -= 6;
  }
  text(' ');
  if (s.skillroll === 1) {
    s.chance += 60;
  }
  text(' ');
  if (s.traitsize <= 4 && s.cock >= 4) {
    s.chance -= 15;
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
      s.chance -= 20;
    }
    text(' ');
  }
  text(' ');
  if (s.likesadist <= 74) {
    text(' ');
    if (s.analwear >= 25) {
      s.chance -= 15;
    }
    text(' ');
    if (s.analwear >= 50) {
      s.chance -= 15;
    }
    text(' ');
    if (s.analwear >= 75) {
      s.chance -= 20;
    }
    text(' ');
    if (s.pussywear >= 25) {
      s.chance -= 10;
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
  if (t.npc.traitpain >= 75 && t.npc.pain >= 4) {
    text(' ');
    s.chance += t.npc.pain * 4;
    text(' ');
  }
  text(' ');
  if (t.npc.traitanal >= 51) {
    text(' ');
    s.chance += 30;
    text(' ');
  }
  text(' ');
  if (s.traitnymfo >= 51) {
    s.chance += 20;
  }
  text(' ');
  if (s.traitdelicate >= 50 && s.likesadist <= 19 && s.cock >= 2) {
    s.chance -= 23;
  }
  text(' ');
  if (s.fuckskill <= 39 && s.skillroll <= 7) {
    s.fuckskill += 1;
  }
  text(' ');
  if (s.cock >= 3 && s.skillroll <= 6 && s.willpower >= 25 && t.npc.status !== 5) {
    s.willpower -= 1;
    text(' ');
    if (s.traitsub >= 50) {
      s.willpower -= 1;
    }
    text(' ');
  }
  text(' ');
  if (s.traitsize >= 5 && s.cock >= 4) {
    s.chance += 15;
  }
  text(' ');
  if (s.traitsize >= 5 && s.cock >= 3) {
    s.chance += 15;
  }
  text(' ');
  if (s.traitsize >= 5 && s.cock <= 2) {
    s.chance -= 5;
  }
  text(' ');
  if (s.analwear >= 60 && s.arousal >= 4) {
    s.arousal -= 1;
  }
  text(' ');
  if (s.actway === 1) {
    text(' ');
    s.descroll3 = random(0, 9);
    text(' ');
    if (s.descroll3 >= 8 && s.analwear <= 25) {
      s.analwear += 1;
    }
    text(' ');
    if (s.traitdelicate >= 50 && s.analwear <= 29 && s.descroll3 <= 6) {
      s.analwear += 1;
    }
    text(' ');
    s.pic = 24;
    text(' ');
  }
  text(' ');
  if (s.actway >= 2) {
    text(' ');
    if (s.traitdelicate >= 50) {
      s.analwear += 1;
    }
    text(' ');
    if (t.bres <= 2) {
      s.analwear += 1;
    }
    text(' ');
    if (t.bres <= 3) {
      s.analwear += 1;
    }
    text(' ');
    if (s.actway === 2) {
      text(' ');
      s.descroll3 = random(4, 13);
      text(' ');
      if (s.descroll3 >= 13) {
        s.pain += 1;
      }
      text(' ');
      s.pic = 24;
      text(' ');
      if (s.analwear <= 45 && s.descroll3 >= 9) {
        s.analwear += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.actway === 3) {
      text(' ');
      s.descroll3 = random(11, 16);
      text(' ');
      s.pain += 1;
      text(' ');
      s.pic = 25;
      text(' ');
      if (s.cock >= 2 && s.descroll === 1) {
        s.analwear += 1;
      }
      text(' ');
      if (s.traitdelicate >= 50 && s.cock >= 4) {
        s.analwear += 2;
        s.pain += 1;
        s.health -= 1;
      }
      text(' ');
      if (s.cock >= 4) {
        s.analwear += 4;
        s.pain += 1;
        s.health -= 1;
      }
      text(' ');
      if (s.traitdelicate >= 50 && s.cock >= 3) {
        s.analwear += 2;
        s.pain += 1;
        s.health -= 1;
      }
      text(' ');
      if (s.traitdelicate >= 50 && s.cock >= 3 && s.analxp <= 29) {
        s.health -= 1;
      }
      text(' ');
    }
    text(' ');
    if (s.traitdelicate >= 50 && s.cock >= 3 && s.analxp <= 60) {
      s.analwear += 1;
      s.pain += 1;
      text(' ');
      if (t.npc.traitbrat >= 51 && t.npc.traitsub >= 50) {
        s.chance += 25;
      }
      text(' ');
      if (s.traitvanilla >= 1) {
        s.chance -= 15;
      }
      text(' ');
      if (s.descroll3 >= 13) {
        s.analwear += 1;
      }
      text('  ');
    }
    text(' ');
    if (s.traitdelicate >= 50 && s.cock >= 2) {
      s.analwear += 1;
    }
    text(' ');
    if (s.likesadist >= 15 && s.arousal <= 4) {
      s.descroll2 += 1;
    }
    text(' ');
    if (t.npc.lesbian >= 25) {
      s.chance -= 25;
    }
    text(' ');
    if (s.likesadist <= 34) {
      text(' ');
      s.arousal -= 1;
      text(' ');
      if (s.actway === 3) {
        s.arousal -= 1;
      }
      text(' ');
      s.descroll2 -= 1;
      text(' ');
    } else {
      text(' ');
      if (s.likeanal >= 40) {
        text(' ');
        s.arousal += 1;
        text(' ');
        s.descroll2 += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.actway >= 2) {
      text(' ');
      if (s.chance >= 1 && s.likesadist >= 25 && s.arousal <= 3) {
        s.arousal += 1;
      }
      text(' ');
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
  if (s.chance >= 80) {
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
    s.arousal -= 1;
    text(' ');
  }
  text(' ');
  if (s.fingerbutt === 2) {
    text(' ');
    s.arousal -= 1;
    text(' ');
    s.analwear += 1;
    text(' ');
  }
  text(' ');
  if (s.fingerbutt === 1 && s.descroll2 <= 2) {
    text(' ');
    s.arousal += 1;
    text(' ');
  }
  text(' ');
  if (s.girlid === 13) {
    text(' ');
    if (s.masterlove <= 74 && s.likesadist <= 39 && s.likeanal <= 79) {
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
  if (s.analrounds === 1) {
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
      text('You start out carefully, not wanting to hurt or upset ');
      show(s.girlname, '$girlname');
      text(
        " while doing something so delicate as anal sex. You're only moving your cock half-way in for the first five minutes, and use one of your hands to gently touch and stroke her pussy.",
      );
    }
    text(' ');
    if (s.descroll3 === 2) {
      text(
        "You start out carefully, sawing your cock all the way inside with such slowness that it's hard to tell if it's even moving. The following ten thrusts are as tender as the first – your shaft fills her ",
      );
      if (s.body === 1) {
        text('little');
      }
      text(" ass up entirely, but you're showing the uttermost respect and delicacy while doing it. ");
    }
    text(' ');
    if (s.descroll3 === 3) {
      text(' You begin moving your cock with delicate slowness, feeling and appreciating ');
      show(s.girlnames, '$girlnames');
      text(
        " sphincter as it tries to adapt to the sensation of a foreign object pushing and stretching it out. A couple of minutes later, you're fucking her more resolutely, plowing yourself deeper and deeper while still trying to adapt and show respect to any yelps or cries of pain you might hear from her. ",
      );
    }
    text(' ');
    if (s.descroll3 === 4) {
      text('After only four careful thrusts, you begin to plow ');
      show(s.girlnames, '$girlnames');
      text(
        ' ass with more resolution, but still try to avoid fucking her too viciously. You answer every shriek of pain by immediately stopping yourself, and try your best not to hold her down or obstructing her in any way. ',
      );
    }
    text(' ');
    if (s.descroll3 === 5) {
      text(
        ' You plow her deep, right from the beginning, but avoid thrusting it too viciously, as you don’t want to upset or cause her any unnecessary pain. Holding ',
      );
      show(s.girlnames, '$girlnames');
      text(' ');
      if (s.body === 1) {
        text('petite');
      }
      text(
        " hips and feeling her anus squeezing your hardon while you're slowly churning her ass is enough to get out precisely what you want for the moment. ",
      );
    }
    text(' ');
    if (s.descroll3 === 6) {
      text(' You grab ');
      show(s.girlnames, '$girlnames');
      text(
        " shoulders and thrust yourself inside by moving her body back and forth. Taking the girl like this infuses you with a feeling of sexual power that's profoundly arousing. It's almost like forcing her to fuck you with her anus. ",
      );
      s.analsp1 = true;
      text(' ');
    }
    text(' ');
    if (s.descroll3 === 7) {
      text('You give ');
      show(s.girlname, '$girlname');
      text(
        " a minute's respite, so she's able to adapt and relax her sphincter before you begin to ram her more methodically. Each thrust plows the fullness of your cock inside her",
      );
      if (s.cock >= 3) {
        if (s.body === 1) {
          text(
            ", filling the young girl's rectal cavity in a way that cannot cause anything other than pain, no matter how experienced she is or how careful you are. ",
          );
          if (s.willpower >= 20) {
            s.willpower -= 1;
          }
          text(' ');
        } else {
          text(' and she moans from shock and surprise as your huge rod fills her up the first couple of times');
          if (s.analxp >= 40) {
            text(' - despite her built-up experience in anal sex');
          }
        }
        text('.');
      } else {
        text(
          " and it only takes a minute before you've painted her pussy wet with your sweat-covered ball-sack as it slams against it repeatedly.",
        );
      }
    }
    text(' ');
    if (s.descroll3 === 8) {
      text(' ');
      if (s.girlid === 1) {
        show(s.girlnames, '$girlnames');
        text(
          ' perineum bulges in a unique, sexy way, and it embraces your ball-sack each time you park your cock inside her. Especially now, in the beginning, before your sweat will turn it slippery and relaxed. ',
        );
      } else {
        text('You plow through ');
        show(s.girlnames, '$girlnames');
        text(
          ' butt right from the start but park your cock inside to give the girl some time to adapt and relax her sphincter. Then, slowly, you build up a slippery wetness inside her anus, which you use to propel the act into something faster.',
        );
      }
      html(
        '<br><br>' +
          "The following ten minutes are like a delirious dream of hot, steaming sex as you continue to ram the girl's ass. You're both careful and determined, mixing slow-going thrusts with more savage pushes that jerk ",
      );
      show(s.girlnames, '$girlnames');
      text(' body back and forth. ');
    }
    text(' ');
    if (s.descroll3 === 9) {
      text('You push yourself against ');
      show(s.girlnames, '$girlnames');
      text(
        ' buttocks and park your first thrust all the way inside her. The following ten thrusts are a repetition of the first - you slowly pull yourself out before inserting your entire cock again. ',
      );
      if (s.body === 1) {
        text("Even if she'd be excited and aroused, ");
        show(s.girlnames, '$girlnames');
        text(
          ' young age makes it hard for her to relax enough to have anal sex in this fashion, causing her body to shiver involuntarily for the first minute or two.',
        );
      }
      html(
        '<br><br>' +
          "After having rammed her 50-or-so times, a much more loosened sphincter embraces your cock. By now, you're able to turn your movements up a notch and reach for that satisfying excitement you hope ",
      );
      show(s.girlnames, '$girlnames');
      if (s.age <= 18) {
        text(' little');
      }
      text(' body will provide.');
    }
    text(' ');
    if (s.descroll3 === 10) {
      text("You don't give ");
      show(s.girlnames, '$girlnames');
      text(
        " sphincter much time to adapt. After fifteen seconds, you're ramming her ass as if you're in the middle of a long anal session with a prostitute. However, a good amount of lubrication, and that you at least show some form of leniency, save her from sustaining any serious injuries. ",
      );
    }
    text('  ');
    if (s.descroll3 >= 11) {
      s.hardanal = true;
    }
    text(' ');
    if (s.descroll3 === 11) {
      text(
        "You selfishly plow your cock deep inside the girl and begin to fuck her ass right away. Your motions are penetrating and mean, showing no mercy or care toward the woman, who flails around like a puppet each time you hit her with a hard thrust. For now, you're holding your most savage actions at bay, as an injured ",
      );
      show(s.girlname, '$girlname');
      text(' would likely end this wonderful session prematurely.  ');
    }
    text(' ');
    if (s.descroll3 === 12) {
      text('You press yourself firmly against ');
      show(s.girlname, '$girlname');
      text(
        " and grab her body in a demeaning way as you begin to ass-fuck her. You're doing it selfishly, only seeking your own gratification, with no regard to how your partner feels or thinks about the intercourse you're forcing her through. ",
      );
    }
    text(' ');
    if (s.descroll3 === 13) {
      text(
        "There's no thought on your partner when you plow your cock deep inside her ass and begin to fuck it with savage thrusts",
      );
      if (s.age <= 19) {
        text(", paying no regard to the girl's young age");
      }
      text(". You're also holding your arms firmly around ");
      show(s.girlnames, '$girlnames');
      text(
        ' body, pressing her neck and butt upward in a highly degrading way. She looks more like a fuck-toy than a consensual partner.  ',
      );
    }
    text('  ');
    if (s.descroll3 === 14) {
      text(' Your ');
      show(t.callit, '_callit');
      html(
        " experiences her master's most sadistic savagery right from the beginning. You open the girl's ass like it's a magazine and plow your cock deep into her intestines. <br>" +
          "<br>There's no rest for ",
      );
      show(s.girlname, '$girlname');
      text(
        " during the following ten minutes when you continue your act of cruelty and use her like a disposable sex-doll. It's hot and brutal, enveloped by a cacophony of cries, yelps, and the sound of your two bodies slamming against each other. ",
      );
    }
    text(' ');
    if (s.descroll3 >= 15) {
      text(" There's no mercy for ");
      show(s.girlname, '$girlname');
      text(
        " today. You throw yourself over her poor little ass and begin to fuck it with unimaginable savagery. Your first thrust goes all the way in and slaps your ball-sack against her pussy with a painful smack. She's flailing like a puppet during the following five minutes, and you're using her like a fuck-toy that you can throw away after finishing. ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.analrounds >= 2 && s.stoporg === undefined) {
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
      if (s.hardanal === true) {
        text('The shift in savagery is like the sun breaking through stormy clouds. You continue the act by fucking ');
        show(s.girlnames, '$girlnames');
        text(' ass with');
        delete s.hardanal;
      } else {
        text('You continue to fuck ');
        show(s.girlnames, '$girlnames');
        text(' ass with');
      }
      text(
        " slow thrusts, frequently stopping yourself as you don't want her to feel pain or discomfort. It's a tender and loving scene",
      );
      if (s.arousal >= 1) {
        text(', filled with respect and carnal devotion that both of you enjoy');
      } else {
        text(', at least for you');
      }
      text('. ');
    }
    text(' ');
    if (s.descroll3 === 2) {
      text(' As the anal intercourse continues, ');
      if (s.hardanal === true) {
        text('you decide to slow down your savage pace and do it more');
        delete s.hardanal;
      } else {
        text(" you're doing it");
      }
      text(' carefully and tenderly, moving in and out of ');
      show(s.girlnames, '$girlnames');
      text(
        " ass with unhurried but deep-reaching thrusts. You're also scratching the girl's back with your fingernails and occasionally let your hand drop down to her buttocks, which you squeeze and fondle thoroughly.",
      );
    }
    text(' ');
    if (s.descroll3 === 3) {
      text(' You’re holding ');
      show(s.girlname, '$girlname');
      text(' in a firm grip while you continue to fuck her ');
      if (s.analxp <= 20) {
        text('tight');
        if (s.body <= 2) {
          text(', little');
        }
      } else {
        text('in the');
      }
      text(
        ' ass. She gets to feel the fullness of your cock as you move it all the way in with every thrust; sometimes letting it rest in a parked position, with your ball-sack laid over her pussy like a bag of potatoes.',
      );
    }
    text(' ');
    if (s.descroll3 === 4) {
      text(' You continue to fuck ');
      show(s.girlnames, '$girlnames');
      text(
        " ass with methodical and careful thrusts. However, to get more out of this occasion, you frequently stop hammering the girl's butt and let your shaft rest inside her while focusing on touching, squeezing, and feeling her pussy, in an almost too invasive way.",
      );
      s.analwear += 1;
    }
    text(' ');
    if (s.descroll3 === 5) {
      text(
        'The anal intercourse continues as a prolonged, mechanical act. You’re fucking her ass repeatedly, not changing either your stance or the speed of your thrusts, making it look like ',
      );
      show(s.girlnames, '$girlnames');
      text(' caught in a drop forging machine.');
    }
    text(' ');
    if (s.descroll3 === 6) {
      html(
        "You continue your thrusting in a mixed pace; sometimes moving slowly in and out of the girl's ass before building up a more relentless churning that buries your cock all the way inside her. <br>" +
          '<br> After slowing down to caress and squeeze ',
      );
      show(s.girlnames, '$girlnames');
      text(' buttocks, you move one of your hands up to her shoulders ');
      if (s.analsp1 === true) {
        text('again ');
        delete s.analsp1;
      }
      text(
        'and use them as a leverage in an invigorated display of fuck-power that forces her to bend her ass up against your cock.',
      );
    }
    text(' ');
    if (s.descroll3 === 7) {
      text('Your thrusts end with a loud smacking sound each time your hips join with ');
      show(s.girlnames, '$girlnames');
      html(
        " ass, which adds to the aroused atmosphere. It's raw, mechanical, and dominant. In a good, respectful way. <br>" +
          '<br>',
      );
      if (s.descroll === 1) {
        html('<strong>You:</strong> <em>Mm… I think you like this, right?</em>');
      }
      text(' ');
      if (s.descroll === 2) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text('Oh man! What an ass. I could fuck you all day! ');
          if (s.girlid === 1 && s.age <= 19) {
            text("There's nothing better than a tight, teenage Scandinavian butt. Oh, yeah…");
          }
        });
      }
      text(' ');
      if (s.descroll === 3) {
        html("<strong>You:</strong> <em>Ooh… you're so fucking sweet. I love taking you in the ass!</em>");
      }
      text(' ');
      if (s.descroll === 4) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text("There's nothing I love more than a sweet ");
          if (s.age <= 19) {
            text('teenage');
          }
          text(' ass. You like feeling my cock inside you?');
        });
      }
      text(' ');
      if (s.descroll === 5) {
        html(
          '<strong>You:</strong> <em>' +
            'Your butt is so fucking fantastic. I’m a lucky man. You like having me inside your ass?</em>',
        );
      }
      text('  ');
    }
    text(' ');
    if (s.descroll3 === 8) {
      text('You continue to ass-fuck ');
      show(s.girlname, '$girlname');
      text(
        ' with deep thrusts while moving your hands all over her body in an invasive way, making sure that you get to enjoy every part of your ',
      );
      show(t.callit, '_callit');
      text('. ');
    }
    text(' ');
    if (s.descroll3 === 9) {
      text('You continue to fuck ');
      show(s.girlname, '$girlname');
      text(' with deep thrusts that are careful but also raw');
      if (s.body === 1) {
        text(', trying to both enjoy and stay attentive of her young and fragile age');
      }
      text(
        '. She moans each time you push your dick inside her, either from excitement of from the sheer power of your cock',
      );
      if (s.body === 1) {
        text(" - that's a bit too big for such a petite butt as ");
        show(s.girlnames, '$girlnames');
      }
      text('. ');
    }
    text(' ');
    if (s.descroll3 === 10) {
      text('You’re squeezing ');
      show(s.girlnames, '$girlnames');
      text(
        ' waist hard as you continue to fuck her ass with determined thrusts. Each impact from your groin slamming against her asscheeks creates ripples that cause her buttocks to tremble in a very satisfying way. ',
      );
    }
    text(' ');
    if (s.descroll3 === 11) {
      text(' You’re groping ');
      show(s.girlname, '$girlname');
      text(
        ' intensively as you continue to fuck her anally. Your powerful movements and your partners flailing body transform the act into an exhausting ordeal that covers both of you in a glistening hue of sweat. ',
      );
      s.tempstamina -= 1;
      s.fuckcount -= 1;
      text(' ');
    }
    text(' ');
    if (s.descroll3 === 12) {
      text(' Your brutal thrusts make ');
      show(s.girlnames, '$girlnames');
      text(
        ' body twitch back and forth as you continue fucking her. The impacts are so hard that they would daze even a trained sphere slave. ',
      );
    }
    text(' ');
    if (s.descroll3 === 13) {
      text(' You fuck ');
      show(s.girlnames, '$girlnames');
      text(" ass with rough, selfish thrusts. There's not a hint of mercy or compassion as you push through her");
      if (s.analxp <= 39) {
        text('sensitive ');
      }
      text(' sphincter, searching solely for your own gratification. ');
    }
    text(' ');
    if (s.descroll3 === 14) {
      text(' You continue to fuck ');
      show(s.girlname, '$girlname');
      text(
        ' with such rawness that she loses control over her body, which twists back and forth each time you park your cock inside her. The assfuck is more abuse than an intercourse, and you have to hold the woman firmly in place to prevent her from tumbling down on the floor.',
      );
    }
    text(' ');
    if (s.descroll3 >= 15) {
      text('You’ve locked ');
      show(s.girlname, '$girlname');
      html(
        " in a firm choke-hold as you continue to fuck her with deep, agonizing thrusts. There's no mercy and your abusive manners make her ass more and more sore for every second that passes. <br>" +
          '<br>' +
          "It's really a display of utter savagery, as each plowing push ends with your ball-sack slapping against her trembling pussy-lips, and the girl's sphincter has no other option than to embrace your cock as it repeatedly parks itself inside her. ",
      );
    }
    text('  ');
  }
  text(' ');
  if (s.action3 === true) {
    text(' ');
    if (s.descroll3 <= 3) {
      text(' ');
      if (s.descroll <= 2) {
        text(
          "You've added a sadistic twist to the kindness you're showing, though, by expanding the girl’s anus with one finger lodged inside it together with your cock.",
        );
      }
      text(' ');
      if (s.descroll >= 3) {
        text('Your careful approach is somewhat corrupted by having one of your fingers pressed inside ');
        show(s.girlnames, '$girlnames');
        text(' anus while fucking it.');
      }
      text(' ');
    }
    text(' ');
    if (s.descroll3 >= 4 && s.descroll3 <= 11 && s.descroll3 !== 7) {
      text(' The finger you’re holding inside ');
      show(s.girlnames, '$girlnames');
      text(' anus adds further to the expanding sensation that she’s feeling. ');
    }
    text(' ');
    if (s.descroll3 >= 12) {
      text(' ');
      if (s.descroll <= 2) {
        text(
          "To add to the girl's predicament, your finger is constantly stretching her anus to the point of tearing it",
        );
        if (s.cock >= 3) {
          text(" - as if your huge cock wasn't enough of a punishment to take.");
        } else {
          text(", viciously increasing the girth she's forced to take.");
        }
      }
      text(' ');
      if (s.descroll >= 3) {
        text(
          'Your sadistic choice of fucking the girl with one of your fingers lodged inside her anus intensifies the horrible ordeal even more.',
        );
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
          "The girl yelps from discomfort and squints her eyes tightly shut. It's almost too hard keeping her in the same position, as her body twitches each time your shaft tunnels its way inside her ass. ",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          ' The girl closes her eyes shut and tries to drift away – but a tirade of constant moans and yelps clearly reveal that she’s uncomfortable with having your ',
        );
        if (s.cock >= 3) {
          text('huge');
        }
        text(' cock continuously hammering her ass. ');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          ' The girl shouts out in pain when your penis grounds itself inside her and she tries fruitlessly to hold you at some distance with her arms and legs, not wanting to take your cock too deep as it might hurt her even more.  ',
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(
          " The girl lets out a yelp of discomfort each time your shaft parks itself inside her. She’s also holding her eyes squeezed shut, trying to mentally escape the act you're putting her through. ",
        );
        s.likeanal -= 1;
        text(' ');
      }
      text(' ');
      s.masterlove -= 1;
      text(' ');
      s.analwear += 1;
      text(' ');
      s.likeanal -= 3;
      text(' ');
      s.happiness -= 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= -7 && s.arousal <= -4) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(
          "She tries everything to ease the pain - arching her back, twisting her butt and uttering pleads to make you fuck her more carefully. It's obvious that the girl's feeling great discomfort and doesn’t like this at all. ",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(' ');
        if (s.body === 1) {
          text('The young girl');
        }
        if (s.body >= 2) {
          text('The girl');
        }
        text(
          " whimpers from pain each time you bury your shaft inside her. She's very uncomfortable and every part of her body pleads for you to stop.",
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          " You're received by a constant tirade of moans and yelps; the girl's clearly uncomfortable in her current position and squints her eyes shut each time you launch a new attack with your ",
        );
        if (s.cock >= 3) {
          text('grotesquely large');
        } else {
          text('throbbing');
        }
        text(' shaft. ');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(
          "It feels like you're fucking a vibrator machine; the girl trembles from discomfort and twitches her ass back and forth, desperately trying to avoid taking your shaft too deep. ",
        );
      }
      text(' ');
      if (s.descroll2 <= 2) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower >= 4) {
            text(' ');
            if (s.willpower <= 10) {
              s.descroll4 -= 1;
            }
            text(' ');
            if (s.willpower <= 29) {
              s.descroll4 -= 1;
            }
            text(' ');
            if (s.willpower >= 30) {
              s.descroll4 += 1;
            }
            text(' ');
            if (s.willpower >= 40) {
              s.descroll4 += 1;
            }
            text(' ');
            if (s.willpower >= 60) {
              s.descroll4 += 1;
            }
            text(' ');
            if (s.descroll4 <= 1) {
              text('Awww… Noo…. Not like that! It hurts!');
            }
            text(' ');
            if (s.descroll4 === 2) {
              text('Please…. Nooo. It hurts! Mercy!');
            }
            text(' ');
            if (s.descroll4 === 3) {
              text("Please stop! You're fucking me too hard!");
            }
            text(' ');
            if (s.descroll4 === 4) {
              text("Take it easier! My ass' burning. I'm gonna crack right open!");
            }
            text(' ');
            if (s.descroll4 === 5) {
              text("Hey, fuck…. Take it easier. You're killing me!");
            }
            text(' ');
            if (s.descroll4 === 6) {
              text("Hey, stop that! You're too rough.");
            }
            text(' ');
            if (s.descroll4 === 7) {
              text('Fuuuuck! What the fuck are you doing? It hurts!');
            }
            text(' ');
            if (s.descroll4 >= 8) {
              text('What the fuck are you doing! Take it easier!');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll4 <= 1) {
              text('(Sobbing) Thank…. Thank you for fucking my ass, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll4 === 2) {
              text('(Sobbing) Please, ');
              show(s.callname, '$callname');
              text(
                ", I love… I love when you take my ass, but please, take it easier… I'll crack if you fuck me like this!",
              );
            }
            text(' ');
            if (s.descroll4 === 3) {
              text('(Sobbing) Please, ');
              show(s.callname, '$callname');
              text(", take it slower. I'll be injured if you fuck me like this!");
            }
            text(' ');
            if (s.descroll4 === 4) {
              text('No, please, I beg you, take it easier. I know ');
              show(s.callname, '$callname');
              text(' can be very kind…. Mercy!');
            }
            text(' ');
            if (s.descroll4 === 5) {
              text('Please, show mercy on my ass, ');
              show(s.callname, '$callname');
              text('. It burns!');
            }
            text(' ');
            if (s.descroll4 === 6) {
              text("You'll kill me if you continue fucking me like this. I beg you, ");
              show(s.callname, '$callname');
              text('! Take it easier!');
            }
            text(' ');
            if (s.descroll4 === 7) {
              text('Please, please go easier on my ass, ');
              show(s.callname, '$callname');
              text('!');
            }
            text(' ');
            if (s.descroll4 >= 8) {
              text("I beg you! Show mercy! You're destroying my ass. Oww…");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      s.masterlove -= 1;
      text(' ');
      s.likeanal -= 2;
      text(' ');
      s.happiness -= 1;
      text('  ');
    }
    text(' ');
    if (s.arousal >= -3 && s.arousal <= -1) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(
          "The girl tries to stop you from getting too deep inside by arching her back. She's also searching for a less uncomfortable position by wiggling her ",
        );
        if (s.body <= 2) {
          text('little');
        }
        text(" butt from side to side. She's sweating from exhaustion and are very far away from enjoying herself. ");
        s.masterlove -= 1;
        s.likeanal -= 1;
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          "The girl is silent, fallen into a state of apathy. She's mostly holding her eyes shut; they’re only instinctively opened when she’s hit by a thrust that's too painful to absorb with her fleeing mind state. ",
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          "The girl is mostly quiet but seems generally uneasy and uncomfortable. It's obvious that she's not enjoying herself right now.",
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(' ');
        if (s.body === 1) {
          text(' The young girl');
        } else {
          text(' The young woman');
        }
        text(" holds her head down and squeezes her eyes shut. It's impossible to tell if she's enjoying herself. ");
      }
      text(' ');
    }
    text(' ');
    if (s.arousal === 0) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(
          "The girl moans and pants out loud each time your shaft stretches her anus, but it's hard to tell if she's enjoying any of it. She seems to be drifting in and out of pain and a subtle state of attempted appreciation. ",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'The girl is mostly silent and stiff. You can’t figure out if she’s feeling pain or pleasure, and her faint, infrequent yelps are too hard to read. ',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          "You're unable to read how the girl's taking it. She's not saying much, and her body feels a bit stiff at the moment. She doesn’t seem particularly aroused but you're not detecting any signs of mind-shattering agony either. ",
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(" It's hard to tell if the ");
        if (s.body === 1) {
          text('young girl');
        } else {
          text('girl');
        }
        text(
          " enjoys herself. Sporadic moans indicate that she's drifting between pain and lust, and you're able to detect a faint tremor running through her sphincter a couple of times. You suspect that she's probably closer to excitement than agony. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.arousal >= 1 && s.arousal <= 3) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(
          " The girl's obviously finding this pleasurable, at least to some extent, as she's moaning and writhing her body in a way that's both relaxed and joyful. Sometimes, though, you're fucking her a bit too rough, and unintentionally push her into a more painful state that breaks the arousal you've managed to build up. ",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'You push the girl further and further into sexual ecstasy. Both her body and ass feel relaxed, and are whole-heartedly accepting your shaft as it plows repeatedly through her buttocks. ',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'The girl moans from lust and sexual pleasure as your shaft rams her anus over and over. She’s enjoying herself, and tries to rock her hips in unison with your thrusts, obviously looking for sexual gratification. ',
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(
          'The girl cries out loud as she’s overcome by strong, arousing sensations. Her entire body shivers from ecstasy and you feel how pleasurable tremors rock ',
        );
        show(s.girlnames, '$girlnames');
        text(' anus as your shaft continues to ram her.');
      }
      text(' ');
      s.likeanal += 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 4 && s.arousal <= 7) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(
          "It's obvious that your fuck-partner finds your intercourse arousing. The girl caresses her buttocks and belly intensively, while letting her fingers run a gauntlet between her pussy-lips. She's constantly yelping and moaning as feelings of submissiveness and sexual ecstasy mix into an orgy of sweat, tears, and arching backs. ",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          " is obviously enjoying herself. She's moaning from aroused pleasure and welcomes your shaft by spreading her buttocks far apart, squeezing and pulling at them hungrily. After a couple of minutes, she moves down and mushes her fingers into the wetness of her pussy instead. ",
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          " The girl screams out loud and seems to whole-heartedly enjoy herself as you're ramming her ass over and over. It's wonderful. A relaxed anus welcomes your shaft with such delight that you frequently have stop yourself to avoid a premature ejaculation. ",
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(
          "The girl holds her ass wide open and welcomes your shaft with such intensity that she's crying and screaming out loud. It doesn’t matter that you reach way too deep inside her bowels – she wants you to continue fucking her just like you're doing now. ",
        );
      }
      text(' ');
      if (s.traitjaded <= 49) {
        s.happiness += 1;
      }
      text(' ');
      s.likeanal += 1;
      text(' ');
    }
    text(' ');
    if (s.arousal >= 8) {
      text(' ');
      if (s.descroll2 <= 1) {
        text(
          "The girl’s mind is dancing in a state of pure, sexual bliss and every part of her body enjoys the feeling of your shaft ravaging its way through her anus. She's pulled back into reality as your cock twists in a way that's too painful even for ",
        );
        show(s.girlname, '$girlname');
        text(
          " to enjoy, but the pain subsides after a few seconds and she's able to shake the agonizing feeling rather quickly. ",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          ' The girl is extremely aroused and moans out loud each time she feels the stone-hard veins of your shaft plowing irregularly through her anus. The vibrations from ',
        );
        show(s.girlnames, '$girlnames');
        text(" constant cries make her ass feel like a mouth that's blowing your cock instead of receiving it. ");
      }
      text(' ');
      if (s.descroll2 === 3) {
        html(
          ' The girl shivers uncontrollably from tremendous lust and ecstasy. Your shaft works her like a magic wand that touches on just the right spots in every way possible. <br>' +
            '<br>She’s crying out loud with each breath, reaching closer and closer to orgasm. ',
        );
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(
          'With eyes tightly shut, her head bent upward, and a never-ending tremor of aroused pleasure, it’s clear that the girl is stuck in a wave of heavenly ecstasy. ',
        );
        if (s.fuckskill <= 49 && s.skillroll <= 14) {
          s.fuckskill += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove <= 79) {
        s.masterlove += 1;
      }
      text(' ');
      if (s.traitjaded <= 49 || t.ran <= 2) {
        s.happiness += 1;
      }
      text(' ');
      s.likeanal += 1;
      text(' ');
    }
    text(' ');
    t.tchance = random(1, 100);
    text(' ');
    t.tear = 0;
    text(' ');
    if (s.body === 1) {
      t.tear += 50;
    }
    text(' ');
    if (s.body === 2) {
      t.tear += 30;
    }
    text(' ');
    if (s.body >= 3) {
      t.tear += 20;
    }
    text(' ');
    if (s.actway === 1) {
      t.tear -= 30;
    }
    text(' ');
    if (s.actway === 2) {
      t.tear += 15;
    }
    text(' ');
    if (s.actway === 3) {
      t.tear += 35;
    }
    text(' ');
    if (s.analxp <= 9) {
      t.tear += 10;
    }
    text(' ');
    if (s.analxp <= 19) {
      t.tear += 5;
    }
    text(' ');
    if (s.analxp <= 29) {
      t.tear += 10;
    }
    text(' ');
    if (s.analxp >= 80) {
      t.tear -= 20;
    }
    text(' ');
    if (s.cock === 2) {
      t.tear += 12;
    }
    text(' ');
    if (s.cock >= 3) {
      t.tear += 20;
    }
    text(' ');
    if (s.cock >= 3 && s.body === 1) {
      t.tear += 10;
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
      s.pain += 1;
      text(' ');
      t.tear += 20;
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
      s.pain += 1;
      text(' ');
      t.tear += 15;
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
      t.tear += 10;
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
        s.arousal += 1;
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
        s.arousal += 1;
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
    }
    text(' ');
    t.tear -= t.tchance;
    text(' ');
    if (t.tear >= 1) {
      s.analwear += 1;
    }
    text(' ');
    if (t.tear >= 50) {
      s.analwear += 1;
    }
    text(' ');
    if (t.tear >= 100) {
      s.analwear += 1;
    }
    text(' ');
    if (t.inc === true) {
      html('<br><br> Your <strong>Copulation skill</strong> has increased by one point! ');
      s.fuckskill += 1;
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
    if (s.fuckcount <= 2 && s.fuckcount >= 1) {
      html('<br><br><strong>You’re extremely aroused and will cum any second!</strong> ');
      t.nocum = true;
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
  text('  ');
  if (t.orgstopped === undefined) {
    text(' ');
    t.analorg = true;
    text(' ');
    include('OrgEngine');
    text(' ');
  }
}
