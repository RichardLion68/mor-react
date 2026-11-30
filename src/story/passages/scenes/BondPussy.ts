// Migrated from Twine passage "BondPussy" (tags: nobr).
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'BondPussy', tags: ['nobr'] };

export default function p_BondPussy() {
  s.descroll = random(1, 4);
  s.descrolle = random(1, 4);
  s.descroll2 = random(1, 4);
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
  if (s.bondboost === true) {
    s.chance += 30;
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
  if (s.manipulate >= 70) {
    s.chance += 10;
  }
  text(' ');
  if (s.bondskill >= 50) {
    s.chance += 15;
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
  if (s.likepussy >= 50) {
    s.chance += 5;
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
  if (s.likesadist >= 5) {
    s.chance += 5;
  }
  text(' ');
  if (s.likesadist >= 15) {
    s.chance += 5;
  }
  text(' ');
  if (s.likesadist >= 35) {
    s.chance += 18;
  }
  text(' ');
  if (s.girlid === 54) {
    s.chance -= 40;
  }
  text(' ');
  if (t.npc.elstimmed >= 1) {
    text(' ');
    s.chance += 15;
    text(' ');
  }
  text(' ');
  if (t.npc.elstimmed >= 2 && s.arousal >= 1 && s.arousal <= 3) {
    text(' ');
    s.chance += 75;
    text(' ');
  }
  text(' ');
  if (t.npc.elstimmed >= 4) {
    text(' ');
    s.chance += 15;
    text(' ');
    s.tempstamina -= 1;
    text(' ');
  }
  text(' ');
  if (s.sadistevent === 1) {
    s.chance += 20;
    s.likesadist += 1;
  }
  text(' ');
  if (s.sadistevent === 2) {
    s.chance += 15;
    text(' ');
    s.likesadist += 1;
  }
  text(' ');
  if (s.sadistevent === 3) {
    s.chance += 15;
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
  if (s.masterlove <= 39) {
    s.chance -= 12;
  }
  text(' ');
  if (s.masterlove >= 75) {
    s.chance += 10;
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
  if (s.skillroll === 100) {
    s.chance -= 60;
  }
  text(' ');
  if (s.traitvanilla >= 1 && s.arousal <= 2) {
    s.chance -= 10;
  }
  text(' ');
  if (s.traitvanilla >= 1) {
    s.chance -= 10;
  }
  text(' ');
  if (s.traitfem >= 90 && s.willpower >= 40 && s.likesadist <= 39) {
    s.chance -= 20;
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
    s.chance -= 30;
    text(' ');
  }
  text(' ');
  if (s.action1 === true) {
    text(' ');
    s.descroll3 = random(3, 10);
    text(' ');
    if (s.descroll3 >= 7) {
      s.pussywear += 1;
    }
    text(' ');
    if (t.bres <= 2) {
      s.pussywear += 1;
    }
    text(' ');
    if (t.bres <= 3) {
      s.pussywear += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.action2 === true) {
    text(' ');
    include('Mods');
    text(' ');
    s.descroll3 = random(1, 7);
    text(' ');
    if (t.npc.traitbrat >= 51 && t.npc.traitsub >= 50) {
      s.chance += 25;
    }
    text(' ');
    s.pussywear += 1;
    text(' ');
    if (s.cock >= 3 && s.body <= 2) {
      s.pussywear += 1;
    }
    text(' ');
    if (s.cock >= 4) {
      s.pussywear += 1;
    }
    text(' ');
    if (s.likesadist <= 39) {
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.descroll -= 1;
      text(' ');
    } else {
      text(' ');
      s.arousal += 1;
      text(' ');
      s.descroll += 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.chance >= 1) {
    text(' ');
    s.arousal += 1;
    text(' ');
    s.descroll += 1;
    text(' ');
    if (s.likesadist <= 29 && s.descroll3 <= 3) {
      s.humiliation += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.chance <= 0) {
    s.descroll -= 1;
    if (s.likesadist <= 29 && s.descroll3 <= 3) {
      s.humiliation += 1;
    }
  }
  text(' ');
  if (s.descroll3 === 1) {
    text('You continue to fuck the girl’s pussy with determined thrusts and show no regard to either her emotions or ');
    if (s.body <= 2) {
      text('young age');
    } else {
      text('bodily integrity');
    }
    text('. ');
  }
  text(' ');
  if (s.descroll3 === 2) {
    text('You’re fucking ');
    show(s.girlname, '$girlname');
    text(' with extreme viciousness, hammering her over and over with thrusts that cause her ');
    if (s.body <= 1) {
      text('little');
    }
    text(' body to ripple from each impact. ');
  }
  text(' ');
  if (s.descroll3 === 3) {
    text('As you continue to fuck ');
    show(s.girlname, '$girlname');
    text(
      ', you pull your cock out before attacking the girl with a new thrust, forcing her to feel the pain of penetration over and over again.',
    );
  }
  text(' ');
  if (s.descroll3 === 4) {
    text('You bury your cock inside ');
    show(s.girlnames, '$girlnames');
    text(
      ' pussy with thrusts that are vicious in both depth and depravity. You’re constantly holding her body in an overly-painful way and use her like a disposable sex-doll. ',
    );
    if (s.cock >= 3) {
      text(
        "She's further ravaged by the size of your penis, as it thrashes her vaginal orifice like an old-school mining machine. ",
      );
    }
  }
  text(' ');
  if (s.descroll3 === 5) {
    text("It's a show of degradation and abuse as you continue to fuck ");
    show(s.girlname, '$girlname');
    text(
      " with dominating force. You're either holding the girl's waist, buttocks, or neck in a firm grip while relentlessly thrusting her cunt. There's no slowing down for well over ten minutes and you leave her pussy even more reddish than it was before. ",
    );
    s.pussywear += 1;
  }
  text(' ');
  if (s.descroll3 === 6) {
    text('After licking ');
    show(s.girlnames, '$girlnames');
    text(
      ' neck and smelling her hair, you continue to fuck the girl vaginally with selfish domination. You make sure that you enjoy her ',
    );
    if (s.age <= 19) {
      text('teenage');
    }
    text(
      ' body in every possible way by fondling her breasts and groping her ass, while constantly fucking her brutally from behind.',
    );
  }
  text(' ');
  if (s.descroll3 === 7) {
    text('You continue to fuck ');
    show(s.girlname, '$girlname');
    text(
      " with determined thrusts and bend and twist yourself from side to side to make your penis feel the entirety of her vaginal cavity. This puts a great amount of physical stress on your slave's body and she'll certainly feel the imprint left by your shaft for many hours after you've finished. ",
    );
    s.pussywear += 1;
  }
  text(' ');
  if (s.descroll3 === 8) {
    text('You fuck ');
    show(s.girlnames, '$girlnames');
    text(
      " pussy slowly and firmly while whispering dirty words in her ear, making sure that you don’t hurt her too much but still get to fully enjoy her body. You’re also stroking the girl's boobs and caress her waist with a sensual, yet aggressive touch during your session. ",
    );
  }
  text(' ');
  if (s.descroll3 === 9) {
    text('You continue to fuck ');
    show(s.girlname, '$girlname');
    text(
      ' with thrusts that are both careful and firm. You bury your cock deep inside her pussy each time but try to avoid causing her too much pain or physical stress.',
    );
  }
  text(' ');
  if (s.descroll3 >= 10) {
    text('You’re fucking ');
    show(s.girlname, '$girlname');
    text(
      " with thrusts that are caring and gentle but still deep enough to fill her pussy with the massiveness of your shaft. There's also a touch of occasional loving tenderness as you want her to be as aroused as you are. ",
    );
  }
  text(' ');
  if (t.npc.elstimmed >= 3 && (s.pussynoted <= 1 || s.pussynoted === undefined)) {
    html('<br><br>');
    t.ran = random(1, 10);
    if (t.ran === 1) {
      text('You can also feel a faint electrical current passing through ');
      show(t.girlname, '_girlname');
      text("'s womb, originating from the hook connected to the ENS module.");
    }
    text(' ');
    if (t.ran === 2) {
      text('A subtle electrical pulse runs through ');
      show(t.girlname, '_girlname');
      text("'s womb, apparently generated by the hook attached to the ENS module.");
    }
    text(' ');
    if (t.ran === 3) {
      text('You notice a faint tingling sensation coming from ');
      show(t.girlname, '_girlname');
      text("'s womb as the ENS module sends electrical impulses through its connected hook.");
    }
    text(' ');
    if (t.ran === 4) {
      text('A weak but steady electrical current seems to be flowing through ');
      show(t.girlname, '_girlname');
      text("'s womb, transmitted by the hook connected to the ENS module.");
    }
    text(' ');
    if (t.ran === 5) {
      text('You can feel occasional electrical pulses passing through ');
      show(t.girlname, '_girlname');
      text("'s womb, each one originating from the ENS module's attached hook.");
    }
    text(' ');
    if (t.ran === 6) {
      text('A faint vibration, accompanied by a slight electrical tingling, can be felt around ');
      show(t.girlname, '_girlname');
      text("'s womb. The sensation appears to come from the ENS hook.");
    }
    text(' ');
    if (t.ran === 7) {
      text('The hook connected to the ENS module sends a series of gentle electrical impulses through ');
      show(t.girlname, '_girlname');
      text("'s womb, producing a noticeable tingling sensation.");
    }
    text(' ');
    if (t.ran === 8) {
      text('You detect a weak electrical current moving through ');
      show(t.girlname, '_girlname');
      text("'s womb. It seems to be coming directly from the hook attached to the ENS module.");
    }
    text(' ');
    if (t.ran === 9) {
      text('A faint, rhythmic electrical pulse passes through ');
      show(t.girlname, '_girlname');
      text("'s womb, suggesting that the ENS module is actively transmitting impulses through its hook.");
    }
    text(' ');
    if (t.ran === 10) {
      text('You can feel a gentle electrical sensation deep within ');
      show(t.girlname, '_girlname');
      text("'s womb, caused by the steady current flowing from the ENS module's connected hook.");
    }
    text(' ');
    if (s.pussynoted === undefined) {
      s.pussynoted = 0;
    }
    text(' ');
    s.pussynoted += 1;
    text(' ');
  }
  html('<br><br>');
  if (s.arousal <= -8) {
    text(' ');
    if (s.descroll <= 1) {
      text(
        "The girl screams as you fuck her twitching body over and over again. She's throwing herself from side to side in a panicked attempt to get away from her agonizing position. ",
      );
      s.arousal -= 1;
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        "The girl moans from discomfort and uses her entire arsenal of expressions and yelps in an attempt to plead for you to stop fucking her. The girl’s sweaty body shivers violently and you're having some trouble keeping your shaft inside her as panicked twists keeps accidentally throwing it out.",
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text('You hear a shriek of shock each time you slide your ');
      if (s.cock >= 3) {
        text('big');
      }
      text(
        " penis inside her. Gushes of sweat stream down over the girl's body as it twists and throws itself from side to side in an attempt to get away from you.",
      );
    }
    text(' ');
    if (s.descroll >= 4) {
      text("The girl's terrified and pulls her ropes while moaning out loud from discomfort. Suddenly, ");
      show(s.girlname, '$girlname');
      text(
        ' goes limb and expressionless as a shiver of bodily excitement runs through her body. Did something just turned her on? ',
      );
      s.arousal += 1;
      text(' ');
      s.likepussy += 1;
      text(' ');
    }
    text(' ');
    s.masterlove -= 3;
    text(' ');
    if (t.npc.traitjaded <= 49) {
      s.happiness -= 2;
    } else {
      s.happiness -= 1;
    }
    text(' ');
    s.pussywear += 2;
    text(' ');
    s.likepussy -= 2;
    text(' ');
    s.sadistevent = 0;
    text(' ');
    if (s.descroll2 === 1) {
      s.scarefactor += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.arousal >= -7 && s.arousal <= -4) {
    text(' ');
    if (s.descroll <= 1) {
      text(
        'The girl cries from pain each time the tip of your cock prods her cervix – as if the feeling of getting her ',
      );
      if (s.body <= 2) {
        text('teenage pussy');
      } else {
        text('pussy');
      }
      text(' completely filled by ');
      if (s.masterage >= 40) {
        text("an old man's");
      } else {
        text("man's");
      }
      html(
        " shaft wasn't enough. <br><br>" +
          "Even after another five minutes of relentless fucking, she's still twitching her body from side to side as it's ravaged by tremors of despair and agony.",
      );
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        'While spasmodically pulling her ropes and clenching her fists, the girl continues to moan and cry from discomfort. ',
      );
      show(s.girlname, '$girlname');
      text(
        " shivers violently each time your balls slap against her pussy and she's clearly not relaxed enough to let a big cock tear through her vagina in an exposed state like this.",
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text('The girl squeezes her eyes shut and moans from discomfort as you continue to pull your ');
      if (s.cock >= 3) {
        text('massive');
      }
      text(
        ' shaft in and out of her body.  You slip your penis out intentionally a couple of times and stroke it against her butt before thrusting it back inside her again.',
      );
    }
    text(' ');
    if (s.descroll >= 4) {
      text(
        'A sudden and unplanned shift in your focus makes her a bit more relaxed and transforms the moaning girl into a silent and motionless kitten that stares blankly into space. You’re now allowed to manually raise her hips a bit more, making you able to subject her to deeper thrusts.',
      );
    }
    text(' ');
    if (s.masterlove >= 10) {
      s.masterlove -= 2;
    }
    text(' ');
    if (t.npc.traitjaded <= 49) {
      s.happiness -= 2;
    } else {
      s.happiness -= 1;
    }
    text(' ');
    s.pussywear += 2;
    text(' ');
    s.likepussy -= 2;
    text(' ');
    s.sadistevent = 0;
    text(' ');
    if (s.descroll2 === 1) {
      s.scarefactor += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.arousal >= -3 && s.arousal <= -1) {
    text(' ');
    if (s.descroll <= 1) {
      text(
        'The girl bursts out in a shriek when you scrape her vaginal walls a bit too hard with one of your thrusts. Her lower body begins to cramp and she tries to eject your penis by jerking from side to side. But ',
      );
      show(s.girlnames, '$girlnames');
      text(' bound state makes it impossible for her to do anything else than resign to your mercy. ');
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        'The girl seems really uncomfortable and moves between clasping apathy and a shivering rope-pulling agony. Your ',
      );
      show(t.callit, '_callit');
      text(
        " calms down and stiffens her body after you've tightened your grip around her waist; she understands that there's nothing she can do right now other than enduring her ordeal.",
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text('The girl squeezes her eyes shut and moans from discomfort as your');
      if (s.cock >= 3) {
        text(' massive');
      }
      text(
        ' penis hammers her cervix over and over again. She occasionally grasps her ropes in order to brace herself but moves deeper and deeper into a motionless state the longer you fuck her. ',
      );
    }
    text(' ');
    if (s.descroll >= 4) {
      text('The girl ');
      if (s.bondage === 1) {
        text('stands');
      } else {
        text('lies');
      }
      text(
        ' completely motionless except an occasional jerk or sudden twist when something becomes a bit too painful or uncomfortable. After a couple of minutes of mechanically moving in and out of her ',
      );
      if (s.body <= 2) {
        text('teenage');
      }
      text(' pussy, you suddenly notice a shiver of lust running through ');
      show(s.girlnames, '$girlnames');
      text(
        " body that ripples itself all the way up to her head. It's confirmed by a passionate moan, telling you that she’s not entirely obliterated by your abuse, but in fact finds it a bit arousing. ",
      );
      s.likepussy += 1;
      s.masterlove += 1;
    }
    text(' ');
    if (s.masterlove >= 10) {
      s.masterlove -= 1;
    }
    text(' ');
    if (t.npc.traitjaded <= 49) {
      s.happiness -= 1;
    }
    text(' ');
    s.pussywear += 1;
    text(' ');
    s.likepussy -= 1;
    text(' ');
    s.sadistevent = 0;
    text(' ');
    if (s.descroll <= 1) {
      s.scarefactor += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.arousal === 0) {
    text(' ');
    if (s.descroll <= 1) {
      text(
        'After a minute of relative easiness and silence, the girl screams out in pain as you shift your posture in order to reach deeper inside her. The pain also summons a tirade of agonized moans and yelps that cause her body to shiver from discomfort.',
      );
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        ' The girl occasionally gasps as your cock goes too deep inside, but other than that, there’s very little response from her, except a growing stiffness and an almost conscious apathy. ',
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text('The girl ');
      if (s.bondage === 1) {
        text('stands');
      } else {
        text('lies');
      }
      text(
        ' motionless and silent. She counters your thrusts with stiff jerks but doesn’t express either discomfort or arousal as you move your cock in and out of her lubricated pussy. ',
      );
    }
    text(' ');
    if (s.descroll >= 4) {
      text(
        'The girl moans out loud as you manage to combine a methodical and rough thrusting with an arousing touch. You let your fingers wander all over her ',
      );
      if (t.npc.age <= 19) {
        show(t.npc.age, '_npc.age');
        text('-year-old');
      } else {
        text('outstretched');
      }
      text(
        ' body as your cock scrapes her vaginal walls with an unending determination that is both painful and pleasant.',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.arousal >= 1 && s.arousal <= 3) {
    text(' ');
    if (s.descroll <= 1) {
      text(
        'The girl shouts out in agony as your cock plows deep into her pussy and slams its head up against her cervix. She begins to pull her ropes but calms down after a few seconds when the painful sensation fades.',
      );
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        "The girl moans as she shifts between pain and sexual arousal, obviously having trouble deciding whether this is pleasant or uncomfortable. You fuck her a little too rough, but it seems like she's finding it enjoyable when moving in unison with your thrusts. ",
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text(
        'The girl moans from lust as your thrusts move her back and forth in waves of arousal. Her wet and swollen vagina welcomes your hardon with a sincere warmth that turns you on and makes this an enjoyable experience for the both of you',
      );
      if (s.scarefactor >= 2 || s.masterlove <= 14) {
        text(' - despite ');
        show(s.girlnames, '$girlnames');
        text(' general resentment toward her master');
      }
      text('.');
    }
    text(' ');
    if (s.descroll >= 4) {
      text(
        'The girl bends herself back and forth as shivers rock her body in a never-ending stream of arousal. You stimulate her in just the right spots and she continues to pant heavily from sexual lust during the following ten minutes.',
      );
    }
    text(' ');
    s.likepussy += 1;
    text(' ');
  }
  text(' ');
  if (s.arousal >= 4 && s.arousal <= 7) {
    text(' ');
    if (s.descroll <= 1) {
      text(
        "The girl shivers from awkward arousal and lust in response to the degrading way you're fucking her. However, after a few minutes, ",
      );
      show(s.girlname, '$girlname');
      text(
        " cries out in pain and clenches her thighs together as you thrust her a bit too rough. You're saddened as you feel her aroused body closing itself like a withering flower. ",
      );
      s.arousal -= 1;
      text(' ');
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        "Your intimate session is an ecstatic dance of passion and sexual pleasure. The girl's welcoming vagina almost pushes you over the edge as you thrust it in and out from her body repeatedly. It's sensationally pleasant for the both of you, further confirmed by the never-ending tirade of lustful moans that echo throughout the building.",
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text(
        'The two of you move in ecstatic unison – your deep thrusts create waves of sexual pleasure that bounces between yourself and the girl. The feeling of her warm pussy clenching hungrily around the root of your cock drives you closer and closer to an explosive orgasm.',
      );
    }
    text(' ');
    if (s.descroll >= 4) {
      text(
        'The girl is ecstatic and screams out loud from an almost uncontrollable sexual lust. Even if you thrust into her brutally, she’s able to find pleasure in her helplessness and welcomes your cock with her entire body. ',
      );
      show(s.girlnames, '$girlnames');
      text(' state of constant shivers and tremors tells you that she’s close to an orgasm! ');
      s.sadistevent += 1;
      text(' ');
    }
    text(' ');
    s.masterlove += 1;
    text(' ');
    s.happiness += 1;
    text(' ');
    s.pussywear += 1;
    text(' ');
    s.likepussy += 2;
    text(' ');
    s.sadistevent += 1;
    text(' ');
  }
  text(' ');
  if (s.arousal >= 8) {
    text(' ');
    if (s.descroll <= 1) {
      text(
        'Pure sexual ecstasy has caught the girl in its grip and her vagina welcomes your cock with a satiated wetness. However, a period of mechanized thrusting finally moves her down to a more stable state, but she’s still moaning and yelping from lustful arousal. ',
      );
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        'The girl dances in sexual bliss. Her stomach convulses from aroused cramps and she’s almost screaming out her lust as you thrust your cock in and out of her ',
      );
      if (s.body <= 2) {
        text('teenage');
      }
      text(
        ' pussy. Your session has also turned into a slithering mess as secretions, lubricants, and sweat mix together when your bodies glide against each other.',
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text(
        'The girl screams out loud with explosive lust each time your cock bumps against her swollen cervix. Her shivering hips and bloated pussy also welcome your shaft each time, and work it like a well-lubricated water pump.',
      );
    }
    text(' ');
    if (s.descroll >= 4) {
      text(
        " You've succeeded in moving the girl into bondage heaven with your thrusts, that manage to touch her on just the right spots. She’s continuously pulling her ropes and moans out loud each time you land inside her. It's not a moan from pain, but from trying to stay conscious as the combined sensations of roughness, ecstasy, and arousal almost make her faint. ",
      );
      s.sadistevent += 1;
      s.likesadist += 1;
    }
    text(' ');
    s.masterlove += 1;
    text(' ');
    s.happiness += 2;
    text(' ');
    s.pussywear += 1;
    text(' ');
    s.likepussy += 2;
    text(' ');
  }
  text(' ');
  if (s.arousal <= -8) {
    text(' ');
    if (s.descroll <= 1) {
      s.arousal -= 1;
    }
    text(' ');
    if (s.descroll >= 4) {
      s.arousal = -7;
      text(' ');
    }
    text(' ');
    s.descroll = 2;
    text(' ');
  }
  text(' ');
  if (s.arousal >= -7 && s.arousal <= -4) {
    text(' ');
    if (s.descroll <= 1) {
      s.arousal = -8;
      text('  ');
    }
    text(' ');
    if (s.descroll >= 4) {
      text(' ');
      s.arousal = -3;
      text(' ');
    }
    text(' ');
    s.descroll = 2;
    text(' ');
  }
  text(' ');
  if (s.arousal >= -3 && s.arousal <= -1) {
    text(' ');
    if (s.descroll <= 1) {
      text(' ');
      s.arousal = -4;
      text(' ');
    }
    text(' ');
    if (s.descroll >= 4) {
      text(' ');
      s.arousal = 0;
      text(' ');
    }
    text(' ');
    s.descroll = 2;
    text(' ');
  }
  text(' ');
  if (s.arousal === 0) {
    text(' ');
    if (s.descroll <= 1) {
      s.arousal = -1;
      text('  ');
    }
    text(' ');
    if (s.descroll >= 4) {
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
    if (s.descroll <= 1) {
      s.arousal = 0;
      text('  ');
    }
    text(' ');
    if (s.descroll >= 4) {
      s.arousal = 4;
      text('  ');
    }
    text(' ');
    s.descroll = 2;
    text(' ');
  }
  text(' ');
  if (s.arousal >= 4 && s.arousal <= 7) {
    text(' ');
    if (s.descroll <= 1) {
      text(' ');
      s.arousal = 3;
      text(' ');
    }
    text(' ');
    if (s.descroll >= 4) {
      s.arousal = 8;
      text('  ');
    }
    text(' ');
    s.descroll = 2;
    text(' ');
  }
  text(' ');
  if (s.arousal >= 8) {
    text(' ');
    if (s.descroll <= 1) {
      s.arousal = 7;
      text('  ');
    }
    text(' ');
    if (s.descroll >= 4) {
      s.arousal += 1;
      text('  ');
    }
    text(' ');
    s.descroll = 2;
    text(' ');
  }
  text(' ');
  if (s.fuckcount <= 2 && s.fuckcount >= 1) {
    html('<br><br><strong>You’re extremely aroused and will cum any second!</strong> ');
  }
  text(' ');
  if (s.fuckcount <= 0) {
    html('<br><br>');
    el('strong', {}, () => {
      show(s.girlnames, '$girlnames');
      text(' pussy is too sexy! You need to cum right now!');
    });
    text(' ');
    if (s.pussyxp <= 14) {
      s.pussyxp += 1;
    }
    text(' ');
  }
  text(' ');
  t.pussyorg = true;
  text(' ');
  include('OrgEngine');
}
