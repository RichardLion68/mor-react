// Migrated from Twine passage "CumEngine" (tags: nobr).
import { el, html, include, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'CumEngine', tags: ['nobr'] };

export default function p_CumEngine() {
  s.descroll = random(1, 4);
  s.descroll2 = random(1, 6);
  if (t.npc.traitaddict === 66 && t.npc.traitaddictstr >= 1) {
    text(' ');
    t.cumaddict = true;
    text(' ');
  }
  if (s.action11 === true) {
    s.descroll = 4;
  }
  if (s.hadoral === true) {
    text(' ');
    if (s.throatcum === true || s.mouthcum === true) {
      text(' ');
      if (s.oralxp <= 9) {
        s.descroll2 -= 1;
        s.chance -= 10;
        text(' ');
      }
      text(' ');
      if (s.oralxp <= 19) {
        s.descroll2 -= 1;
        s.chance -= 10;
      }
      text(' ');
      if (s.oralxp >= 40) {
        s.descroll2 += 1;
        s.chance += 10;
      }
      text(' ');
      if (s.oralxp >= 60) {
        s.descroll2 += 1;
        s.chance += 10;
      }
      text(' ');
      if (s.oralxp >= 90) {
        s.descroll2 += 1;
        s.chance += 10;
        text(' ');
      }
      text(' ');
      if (s.traitoralfix >= 90) {
        s.descroll2 += 1;
        s.chance += 25;
      }
      text(' ');
      if (s.afraid >= 6) {
        s.descroll2 += 1;
        s.chance += 15;
      }
      text(' ');
      if (t.npc.traitaddict === 66 && t.npc.traitaddictstr >= 1) {
        text(' ');
        s.chance += 20;
        text(' ');
        s.chance += t.npc.traitaddictstr;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.likeoral <= 9) {
      s.chance -= 10;
    }
    text(' ');
    if (s.likeoral <= 19) {
      s.chance -= 10;
    }
    text(' ');
    if (s.likeoral >= 50) {
      s.chance += 10;
    }
    text(' ');
    if (s.likeoral >= 75) {
      s.chance += 10;
    }
    text(' ');
    if (s.likeoral >= 90) {
      s.chance += 15;
    }
    text(' ');
  }
  if (s.arousal <= -8) {
    s.chance -= 10;
    text(' ');
  }
  if (s.arousal <= -6) {
    s.chance -= 10;
    text('  ');
  }
  if (s.arousal <= -5) {
    s.chance -= 10;
    text('  ');
  }
  if (s.arousal <= -1) {
    s.chance -= 10;
    text('  ');
  }
  if (s.arousal >= 1) {
    s.chance += 10;
    text('  ');
  }
  if (s.arousal >= 3) {
    s.chance += 10;
    text(' ');
  }
  if (s.arousal >= 6) {
    s.chance += 10;
    text('  ');
  }
  if (s.arousal >= 8) {
    s.chance += 10;
    text(' ');
  }
  if (s.sexfeel <= 0) {
    s.chance -= 10;
  }
  if (s.sexfeel <= -1) {
    s.chance -= 10;
  }
  if (s.sexfeel <= -5) {
    s.chance -= 10;
  }
  if (s.sexfeel <= -8) {
    s.chance -= 20;
  }
  if (s.sexfeel <= -10) {
    s.chance -= 30;
  }
  s.descroll3 = random(1, 6);
  if (s.willpower <= 0) {
    s.descroll3 -= 2;
  }
  if (s.willpower <= 9) {
    s.descroll3 -= 2;
  }
  if (s.willpower <= 29) {
    s.descroll3 -= 1;
  }
  if (s.willpower >= 40) {
    s.descroll3 += 1;
  }
  if (s.willpower >= 60) {
    s.descroll3 += 1;
  }
  if (s.willpower >= 80) {
    s.descroll3 += 2;
  }
  if (s.throatcum === true) {
    text(' ');
    t.npc.cumthroat += 1;
    text(' ');
    if (s.girlid !== 13) {
      text(' ');
      if (s.descroll === 1) {
        text('You push your cock an inch deeper down ');
        show(s.girlnames, '$girlnames');
        text(' throat and start spraying it with man-juice ');
        if (s.load === 1) {
          text('that completely drenches her larynx in a bubbling, whitish mess. ');
        } else {
          text(
            "that splatters her wind-pipe with a bubbling, whitish mess. Trails of the oozing mess exit around the root of your shaft and smears her upper body before she's even able to catch her breath.",
          );
        }
        text('  ');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You grab ');
        show(s.girlname, '$girlname');
        text(' by her temples and start pumping your semen down her throat.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You take a firm hold around ');
        show(s.girlnames, '$girlnames');
        text(' head and fill her throat with hot cum, pumping it down in ');
        if (s.load === 1) {
          text('three');
        } else {
          text('seven');
        }
        text(' large squirts. ');
      }
      text(' ');
      if (s.descroll === 4) {
        text('After screaming out in a satisfying release, you press ');
        show(s.girlnames, '$girlnames');
        text(
          ' mouth closer to you than ever before, causing her nose to disappear in a tangle of pubic hair. While holding the girl in this position, you pump her throat full of cum and make sure she receives every last droplet before even considering pulling out from her.',
        );
        s.descroll2 -= 1;
        s.chance -= 15;
      }
      text(' ');
    } else {
      text(' ');
      if (s.descroll === 1) {
        html(
          ' You hold Caitlin’s head in your strong hands like a vise, giving her no choice but to take the full length of your shaft deep into her throat. Her eyes are pinched shut, wet with tears, as you drive relentlessly toward your release. <br>' +
            '<br>' +
            ' As you start to cum, you press her all the way down, using her gullet to deliver your milky white seed directly into her belly. ',
        );
        if (s.likesadist <= 39) {
          text(
            'Her eyes snap open when she realizes what is happening and she struggles uselessly to pull away. Finally satisfied, you release her trembling head from your firm grip.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          ' You know that you have held Caitlin’s head down on your thick shaft for too long now, but the desperate spasms of her throat around your cock head feels too good to stop – so you keep her there a moment more, until her frantic struggle for oxygen brings on an explosive orgasm. <br>' +
            '<br>' +
            ' You ejaculate forcefully, pumping your milky white load directly into her stomach while the girl thrashes around in your lap. After a few seconds of pure ecstasy, you relent. Her head snaps back and she falls to the ground, coughing violently. ',
        );
      }
      text(' ');
      if (s.descroll >= 3) {
        text(
          ' As you feel slipping toward orgasm, you grab a handful of Caitlin’s hair and force your sex organ down into her throat. ',
        );
        if (s.likesadist <= 39) {
          text(
            'Knowing what will inevitably follow, she tries to twist away, but you grab hold of her jaw with your other hand, ensuring that she will have no choice about where your hot, sticky load goes once your cock begins to spurt.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    html('<br><br>');
    if (s.girlid !== 13888) {
      text(' ');
      if (s.descroll2 <= 0) {
        text(
          'The girl immediately loses control as tremors of extreme bodily revulsion overwhelm her, brought on by the choking sensation from your sickening load. ',
        );
        if (s.load >= 2) {
          text('Trails of white goo stream down over ');
          show(s.girlnames, '$girlnames');
          text(' body as she throws up everything you dumped in her throat.');
        }
      }
      text(' ');
      if (s.descroll2 === 1) {
        text(
          "The girl's oral experience is not enough to take your load in such a disgraceful – and difficult – way. She immediately throws up everything you dumped in her throat, and coughs violently for over 30 seconds before regaining control. ",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'Unfortunately, your act ends in a total mess, as the girl throws up the load the moment your cock exits her throat.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'The girl fails to hold it down, but isn’t completely overcome by shock and disgust. She spits your load out while controlling her expression before looking up at you with a glistening face, covered in tears and sweat.',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'The girl twitches her eyes and gags in response to your heinous act. But she manages to swallow most of it without any serious bodily rejections. ',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          'The girl manages to hold her gullet wide open, enabling you to dump your load directly into her stomach instead of letting it swirl around over her vocal cords. ',
        );
      }
      text(' ');
      if (s.descroll2 >= 6) {
        text(
          'The experienced girl gulps all of it down using her trained swallowing muscles. She doesn’t even flinch. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 13888) {
      text(' ');
      if (s.sexfeel >= -1 && s.likesadist <= 29) {
        s.sexfeel -= 1;
      }
      text(' ');
      if (s.descroll === 1) {
        text(
          ' She leaps to her feet, using her hand to cover her mouth and runs to the bathroom. You hear a terrible, retching noise and then the sound of the toilet being flushed. Still trembling, she walks back into the room where she left you – her cheeks wet with tears. ',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          ' Getting up on all fours, she experiences dry heaves as her body makes a futile effort to expel your load. Eventually, she settles down, recognizing that it is now inevitable: she will digest your semen, making it part of herself. Having reconciled herself to that fact, she calmly stands up and turns to face you. ',
        );
      }
      text(' ');
      if (s.descroll >= 3) {
        html(
          ' <em>Nnnn…</em><br><br>' +
            '  Caitlin says before you drive your cock head all the way down, past her esophagus. <br><br>' +
            ' After that, all you hear are the wet sounds of her trying unsuccessfully to breathe. In its frantic struggle for air, her throat involuntarily milks your shaft. The sensation is exquisite, and you explode deep inside her, delivering a heavy load directly into her belly. <br>' +
            '<br>' +
            ' Satisfied, you let her go. She turns away, coughing violently, before starting to retch. As you watch, she manages to regurgitate your thick, white cream onto the floor. <br>' +
            '<br> She looks at the mess she made, then back at you. ',
        );
        t.catsay = true;
        text(' ');
      }
      text(' ');
      s.chance = -100;
      text(' ');
    }
    text(' ');
    if (s.descroll2 <= 0) {
      s.hygiene -= 7;
    }
    text(' ');
    if (s.descroll2 === 1) {
      s.hygiene -= 2;
    }
    text(' ');
    if (s.descroll2 === 2) {
      s.hygiene -= 2;
    }
    text(' ');
    if (s.descroll2 === 3) {
      t.onlyhalf = true;
      text(' ');
      s.swollowit = true;
      text(' ');
      include('Swallow');
      s.hygiene -= 2;
    }
    text(' ');
    if (s.descroll2 >= 4) {
      include('Swallow');
      s.swollowit = true;
      text(' ');
    }
    html('<br><br>');
    if (s.descroll2 <= 3) {
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        s.arousal += 2;
        text(' ');
        s.likeoral += 2;
        text(' ');
        if (s.likesadist <= 29) {
          s.likesadist += 3;
        }
        text(' ');
        if (s.descroll3 <= 0) {
          text('Despite having semen smeared all over her face, your ');
          show(t.callit, '_callit');
          text(' seems to have appreciated your disgraceful treatment – at least judging from her words:');
        }
        text(' ');
        if (s.descroll3 === 1) {
          text('But ');
          show(s.girlname, '$girlname');
          html(
            ' seems to shiver from excitement as the semen forms into sticky trails that run slowly down her chin and naked breasts. <br>' +
              '<br>' +
              "She’s been turned on by the degrading act and gives you an aroused smile in return for the humiliation you've splattered over her face.",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            'The coughing girl seems to bathe in an undefinable wave of arousal, despite having warm semen streaming down over her body. She’s obviously been turned on by your degrading finish.',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(' Even though she’s having semen splattered all over her body, ');
          show(s.girlname, '$girlname');
          text(' seems to shiver from sexual arousal. The girl’s trembling words also confirm her arousal: ');
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(' Despite having semen smeared over large parts of her body, ');
          show(s.girlname, '$girlname');
          text(
            " looks aroused by the degrading dump-scene you've exposed her to. She gives you a lustful gaze and says: ",
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          show(s.girlname, '$girlname');
          text(
            ' lets out a sigh of relief as waves of sexual arousal run through her body. She gives you a suggestive smile and utters:',
          );
        }
        text(' ');
        if (s.descroll3 >= 6) {
          show(s.girlname, '$girlname');
          text(
            ' breaks out in a smile while still coughing violently. She’s obviously turned on by your degrading finish.',
          );
        }
        text(' ');
        if (s.descroll3 <= 1) {
          s.descroll4 = random(1, 5);
          html('<br><br>');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Cough) Thank you… thank you ');
              show(s.callname, '$callname');
              text(' for giving me your cum. It feels so good against my skin. ');
              if (t.cumaddict === true) {
                text("(Sad voice) I wish I could've swallowed it…");
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I really, really liked that, ');
              show(s.callname, '$callname');
              text(". I'll try better next time.");
            });
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Thank you, master. Your cum tastes so good. I’m sorry… I’m sorry I couldn’t swallow all of it. ');
              if (t.cumaddict === true) {
                text('You know I wanted to…');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Coughing) I’m so sorry, ');
              show(s.callname, '$callname');
              text('. I’m sorry I couldn’t hold your cum inside me. ');
              if (t.cumaddict === true) {
                text('(Sad eyes) Can we try again soon? I need my fix.');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Please… please forgive me for throwing up your cum, ');
              show(s.callname, '$callname');
              text('. I really wanted to swallow it.');
            });
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 >= 3 && s.descroll3 <= 5) {
          s.descroll4 = random(1, 5);
          html('<br><br>');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Wow… That was messy. But I liked it! It was really awesome. ');
              if (t.cumaddict === true) {
                text('(Sad eyes) And I REALLY wanted that spunk in my belly.');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Gods! That was… very special. I’ll try and do better next time (smiling). ');
              if (t.cumaddict === true) {
                text('Can we try again soon? (Sad eyes) I need a fix.');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I just couldn’t… I just couldn’t hold it down. Sorry. I really wanted to, though. ');
              if (t.cumaddict === true) {
                text('I need my fix of cum…');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Oh Gods! That (cough)… that felt really… special. Mmh… ');
              if (t.cumaddict === true) {
                text("I'm so sorry I couldn't take it. (Craving voice= You know I want to…");
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(
                '(Smile) I’ll really try and do better next time. I would be soooo turned on if you managed to pump it directly into my belly. ',
              );
              if (t.cumaddict === true) {
                text('My belly desperately needs it…');
              }
              text('  ');
            });
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        if (s.sexfeel >= -1 && s.likesadist <= 39) {
          s.sexfeel -= 3;
        }
        text(' ');
        if (s.descroll3 <= 1) {
          show(s.girlnames, '$girlnames');
          text(
            " disgust is clearly noticeable, even if she tries to hide it with all her resilience. But the scene speaks for itself: shivers of revulsion paint the girl's face with distaste and her semen-smeared belly heaves and trembles by waves of withheld retching. Despite all this, however, ",
          );
          show(s.girlname, '$girlname');
          text(' puts on a fake smile and says: ');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(' Never-ending coughs continue to shake ');
          show(s.girlnames, '$girlnames');
          html(
            ' body. But she tries to gather herself despite her apparent revulsion – while having to fight the urge to puke when feeling your warm semen covering more and more of her body as it streams down toward the floor. <br>' +
              '<br>',
          );
          show(s.girlname, '$girlname');
          text(
            ' is not at all happy with your choice of ejaculation, but her low willpower moves her into an accepting silence. ',
          );
        }
        text('  ');
        if (s.descroll3 === 3) {
          show(s.girlname, '$girlname');
          text(
            ' is extremely disgusted and lets out a series of coughs as the semen streams down over her body. She looks at you with revulsion and says: ',
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          show(s.girlname, '$girlname');
          text(
            " tries to scold you for your choice of degrading with such a distasteful act, but she's cut short by a sludge of cum that's stuck in her windpipe. After clearing her throat, the semen-smeared girl finally utters:",
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          show(s.girlname, '$girlname');
          text(
            ' cries out in disgust and disgrace – not at all happy about having herself smeared by your semen in this highly degrading way. The stickiness has not left any part of the girl alone; it’s stuck in her windpipe, pressed in between her teeth, and dotted all over her breasts. ',
          );
        }
        text(' ');
        if (s.descroll3 >= 6) {
          show(s.girlname, '$girlname');
          text(' feels very repulsed after having her trachea violated by your semen. After coughing up a ');
          if (s.load >= 2) {
            text('large');
          }
          text(' sludge of cum, she looks at you with distaste: ');
        }
        text(' ');
        if (s.descroll3 <= 1) {
          s.descroll4 = random(1, 5);
          html('<br><br>');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Cough) Th… Tha… (cough) Thank you for letting me taste (cough) your cum, ');
              show(s.callname, '$callname');
              text('. (Sobbing)');
            });
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I… I thank you… (cough) I thank you for fucking my throat, master.</em>');
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Sobbing) Please, please I feel so ill. I think your ');
              if (s.wsex >= 1) {
                text('wife');
              } else {
                text('slave');
              }
              text(' needs to throw up. Can we be done now, ');
              show(s.callname, '$callname');
              text('? ');
            });
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Coughing and sobbing) I’m… I’m sorry ');
              show(s.callname, '$callname');
              text('.');
            });
          }
          text(' ');
          if (s.descroll4 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Please… please no more, ');
              show(s.callname, '$callname');
              text(". I've really tried my best! ");
              if (s.age <= 18) {
                text("I'm too young for this! It's impossible!");
              }
            });
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 >= 3 && s.descroll3 <= 4) {
          s.descroll4 = random(1, 5);
          html('<br><br>');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Coughing and sobbing) What the hell are you doing? Never try that again!</em>');
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.girlid !== 13) {
                text('Oh God. I feel so ill! Never ever do that again! ');
              } else {
                text(
                  'You’re a real bastard! You know that, right? I said you could use me for sex, not whatever this freaky shit is… Don’t do this to me again. Do you understand?',
                );
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.girlid !== 13) {
                text('Fuck… I’m gonna throw up again. What… (cough) What the hell do you think you’re doing? ');
              } else {
                text(
                  'You’re a real bastard! You know that, right? I said you could use me for sex, not whatever this freaky shit is… Don’t do this to me again. Do you understand?',
                );
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Oh God! I thought I was… I thought I was going to die. Never choke me like that again! Awful.</em>',
            );
          }
          text(' ');
          if (s.descroll4 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'What the fuck was that? (Sobbing and moaning). Never do that again! It was awful! I think I’m gonna be sick. </em>',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 >= 5) {
          s.descroll4 = random(1, 5);
          html('<br><br>');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Cough) We’re fucking done. You’re such an asshole!</em>');
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.girlid !== 13) {
                text('If you do that again I’m gonna bite your cock, asshole. Fuck! ');
              } else {
                text(
                  'You’re a real bastard! You know that, right? I said you could use me for sex, not whatever this freaky shit is… Don’t do this to me again. Do you understand?',
                );
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.girlid !== 13) {
                text('What the fuck are you doing? Are you crazy? No one… (cough) No one can take it like that. ');
              } else {
                text(
                  'You’re a real bastard! You know that, right? I said you could use me for sex, not whatever this freaky shit is… Don’t do this to me again. Do you understand?',
                );
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Are you fucking insane? I’ll bite you if you do that again. Fucking pervert!</em>');
          }
          text(' ');
          if (s.descroll4 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                '(Coughing and sobbing) I… I fucking hate you. Do you think I’m your toy that you can use as you wish? You’re an asshole!</em>',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.descroll2 >= 4) {
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        if (s.descroll3 <= 1) {
          text('After using her esophagus to steer your semen down to her belly, ');
          show(s.girlname, '$girlname');
          text(
            ' remains still, letting you slowly pull your shaft out from her oral cavity without causing anything that would upset her master. ',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          show(s.girlname, '$girlname');
          text(
            " moans from unexpected arousal, obviously finding her degrading situation exciting. She's stroking her tongue along your shaft as you slowly pull it out.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "She's also able to stay still, letting you dump the last droplets of semen while slowly pulling your shaft out from her throat. ",
          );
          show(s.girlname, '$girlname');
          text(
            " gives you a genuine smile before she's interrupted by a new series of coughs caused by some displaced cum drops.",
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            'An unexpected attack of coughs starts right after you’ve pulled your shaft out from her throat. When the girl’s tremors settle after a minute, a genuine smile and a wheezy voice reveal her arousal:  ',
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          show(s.girlname, '$girlname');
          text(
            ' moans from arousal as your shaft leaves her mouth and she succeeds in maintaining her position without resorting to panic. ',
          );
        }
        text(' ');
        if (s.descroll3 >= 6) {
          text('After you’ve pulled your throbbing shaft out from her throat, ');
          show(s.girlname, '$girlname');
          text(
            ' gives you a satisfied smile that reveals her arousal. She obviously liked getting her throat pumped with semen, no matter how degrading it was.',
          );
        }
        text('  ');
        if (s.descroll3 <= 2) {
          s.descroll4 = random(1, 5);
          html('<br><br>');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Cough) Thank you, ');
              show(s.callname, '$callname');
              text(' for your tasty cum!.');
            });
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I really liked that, ');
              show(s.callname, '$callname');
              text('. My throat is always ready for you!');
            });
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Did I do well, ');
              show(s.callname, '$callname');
              text('?');
            });
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Coughing) I hope I’ve pleased you, ');
              show(s.callname, '$callname');
              text('?');
            });
          }
          text(' ');
          if (s.descroll4 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Mmh… ');
              show(s.callname, '$callname');
              text(', I really like the taste of your cum!');
            });
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 >= 4) {
          s.descroll4 = random(1, 5);
          html('<br><br>');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>That was really tasty, sir.</em> ');
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>MMh… I liked that. Your spunk tastes really good.</em>');
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Smiling) I really like what I can do with my throat! I hope you think I did good.</em>');
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Smiling) Oh that really made me wet! I’m sooo aroused right now.</em>');
          }
          text(' ');
          if (s.descroll4 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I really, really liked that! I hope my throat made you satisfied, ');
              show(s.callname, '$callname');
              text('.');
            });
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        if (s.sexfeel >= -1 && s.likesadist <= 39) {
          s.sexfeel -= 3;
        }
        text(' ');
        if (s.descroll3 <= 1) {
          text(' However, after pulling out from ');
          show(s.girlnames, '$girlnames');
          text(
            " throat, a nauseating wave of repulsion and despair immediately overwhelms her. She tries to hide it, fearing that her strong reaction might offend her master, but it's impossible to conceal as she's continuously retching and squinting her eyes. Her words sound very fake when she finally comments what just happened: ",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(' The disgust becomes too much for ');
          show(s.girlname, '$girlname');
          text(
            ' to handle, despite her adamant oral skills. She tries to gulp everything down, but uncontrollable retching and coughing interrupts her constantly, causing most of the semen to stream down over her body instead. She tries but is unable to regain the calmness exhibited before. ',
          );
        }
        text('  ');
        if (s.descroll3 === 3) {
          text('After swallowing the last drops of semen, ');
          show(s.girlname, '$girlname');
          text(
            " can’t maintain her focus and lets out a horrible retch in response to the taste and the degradation you've put her through. She shakes her head and stares at you with anger.",
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text('After you’ve pulled out your shaft from ');
          show(s.girlnames, '$girlnames');
          text(
            " throat, she manages to stay focused for a couple of seconds before a wave of nausea overwhelms her. Over a minute pass before she's able to spit out the last remaining semen from between her teeth and underneath her tongue. ",
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          show(s.girlname, '$girlname');
          text(
            ' continues to remain in control after you’ve pulled out your throbbing shaft from her throat. She’s however extremely angry, a state that’s confirmed by her shouting words:',
          );
        }
        text(' ');
        if (s.descroll3 >= 6) {
          show(s.girlname, '$girlname');
          text(
            ' utters a long, irritated sigh as your shaft leaves her throat. She maintains her focus just to be able to scold you as quickly as possible after having her windpipe cleared:',
          );
        }
        text('  ');
        if (s.descroll3 <= 1) {
          s.descroll4 = random(1, 5);
          html('<br><br>');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Cough) Thank you… thank you ');
              show(s.callname, '$callname');
              text(' for giving me your cum.');
            });
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I… I hope I’ve pleased you, ');
              show(s.callname, '$callname');
              text('. ');
            });
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Thank… thank you, sir. </em>');
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Coughing) I’m so… I’m so glad you gave me some food, ');
              show(s.callname, '$callname');
              text('. Your cum tastes really well.');
            });
          }
          text(' ');
          if (s.descroll4 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I… (sobbing)… I’m proud to be your cum-bucket, ');
              show(s.callname, '$callname');
              text('.');
            });
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 >= 4) {
          s.descroll4 = random(1, 5);
          html('<br><br>');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fuck, are you crazy? I almost choked! </em>');
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>God! That was so fucking sick! Never do that again.</em>');
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Fuck that was… (cough) That was really fucking bad. Lucky for you I managed to swallow most of it, or I’d have vomited all over you. Never again, okay! </em>',
            );
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Oh God that was… that was so fucking disgusting.</em>');
          }
          text(' ');
          if (s.descroll4 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Coughing) That was really not okay!</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.npc.deepxp <= 99 && s.descroll2 <= 2) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Deepthroat skill (+1)</strong> has increased! ');
      t.npc.deepxp += 1;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.mouthcum === true) {
    text(' ');
    if (s.action10 === true) {
      text(' ');
      s.skillroll = random(1, 55);
      text(' ');
      s.chance = s.likeoral;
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
      if (s.mastercharm >= 50) {
        s.chance += 10;
      }
      text(' ');
      if (s.manipulate >= 50) {
        s.chance += 10;
      }
      text(' ');
      if (s.masterlove <= 9) {
        s.chance -= 10;
      }
      text(' ');
      if (s.masterlove <= 19) {
        s.chance -= 5;
      }
      text(' ');
      if (s.masterlove <= 39) {
        s.chance -= 8;
      }
      text(' ');
      if (s.masterlove >= 75) {
        s.chance += 10;
      }
      text(' ');
      if (s.willpower <= 0 || s.likesadist >= 50) {
        s.chance += 69;
      }
      text(' ');
      if (s.willpower <= 39) {
        s.chance += 20;
      }
      text(' ');
      if (s.willpower >= 40) {
        s.chance -= 10;
      }
      text(' ');
      if (s.willpower >= 80) {
        s.chance -= 10;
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
      if (s.hadanal) {
        text(' ');
        if (s.descroll === 1) {
          text('You pull out your throbbing cock out of ');
          show(s.girlnames, '$girlnames');
          text(' ');
          if (s.age <= 19) {
            text('teenage');
          }
          text(' ass and press it up against her mouth instead.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You pull out from ');
          show(s.girlnames, '$girlnames');
          text(' anus with a quick twitch that leaves it gaping and then grab her head and pull it toward your cock.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('While your dick starts to eject its first drops of cum, you pull it out from ');
          show(s.girlnames, '$girlnames');
          text(' ');
          if (s.age <= 19) {
            text('teenage');
          }
          text(' ass and place the cockhead right in front of her mouth.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('As your cock begins to shoot the first drops of cum, you pull it out from ');
          show(s.girlnames, '$girlnames');
          text(' ass and place it right in front of her face instead.');
        }
        text(' ');
      }
      text(' ');
      if (s.hadpussy) {
        text(' ');
        if (s.descroll === 1) {
          text('You pull out from ');
          show(s.girlnames, '$girlnames');
          text(' snatch and immediately force her face down toward your penis.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You immediately pull your shaft out from ');
          show(s.girlnames, '$girlnames');
          text(' ');
          if (s.age <= 19) {
            text('teenage');
          }
          text(
            ' pussy and place it right in front of her mouth. A string of pussy-juice and precum dangles from the cockhead.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('With one quick pull, you manage to move your cock up to ');
          show(s.girlnames, '$girlnames');
          text(' face and signal to the girl to open her mouth.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('As your cock starts to eject its first drops of cum, you pull it out from ');
          show(s.girlnames, '$girlnames');
          text(" pussy and shove her head down so that she's facing it instead.");
        }
        text(' ');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        t.npc.cummouth += 1;
        text(' ');
        s.descroll4 = random(1, 4);
        text(' ');
        if (s.descroll4 === 1) {
          text('The girl opens her lips');
          if (t.cumaddict === true) {
            text(' wide, welcoming it wholeheartedly');
          }
          text(', enabling you to easily force it inside.');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text('The girl relaxes her jaw and allows you to push your penis past her lips. ');
          if (t.cumaddict === true) {
            text("She does it with a strange, relaxed smile on her face, like she's almost craving your cum.");
          }
          text('  ');
        }
        text(' ');
        if (s.descroll4 === 3) {
          if (s.hadpussy === true) {
            text('Despite the pungent smell of pussy-juice');
          } else {
            text("Despite having to take a penis that's been inside her ass");
          }
          text(', your ');
          if (t.npc.status === 10) {
            text('wife');
          } else {
            show(t.callit, '_callit');
          }
          text(' actually opens up and takes it without objections. ');
          if (t.cumaddict === true) {
            text(
              'You notice how her lips are trembling, excited about getting another fix of the cum she so desperately craves.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll4 === 4) {
          text('The girl just goes with it and allows you to slip it through her lips without objections. ');
          if (t.cumaddict === true) {
            text("In fact, her body even seems to welcome it, like she's about to get the treat of her life.");
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        s.descroll4 = random(1, 4);
        html(' <strong>Unfortunately, the girl refuses to open her mouth!</strong><br><br>');
        if (s.descroll4 === 1) {
          text(
            " A few seconds later, the refusal forces you to spray your bucket-load of cum all over her face and body instead. It's a deplorable scene, looking at the oozing sludge as it streams down over the girl’s breasts and gathers along her abdominal love lines. You sense a flicker of regret in ",
          );
          show(s.girlnames, '$girlnames');
          text(' eyes – this is almost worse than to take the load and just swallow it. ');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text(
            'And the refusal turns nasty almost immediately as she barely manages to get away as you ejaculate your cum all over her body instead of dumping it in her mouth. ',
          );
        }
        text(' ');
        if (s.descroll4 === 3) {
          text(
            "One second later, she's forced to pay the price for not going with the flow as a surprisingly big load of oozing jizm hits her right in the face. After gasping in disgust over the terrible ordeal, ",
          );
          show(s.girlname, '$girlname');
          text(' frantically starts clearing her eye sockets from the sticky sludge.');
        }
        text(' ');
        if (s.descroll4 === 4) {
          text(
            "You dump your load all over the place instead, smearing her flailing arms, the floor, and your own legs. It's a deplorable scene to witness.",
          );
        }
        html('<br><br>');
        s.descroll3 = random(1, 6);
        if (s.descroll4 === 1 || s.descroll4 === 3) {
          s.descroll3 += 2;
        }
        if (s.masterlove <= 49 && s.willpower >= 40) {
          text(' ');
          if (s.descroll3 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>What the hell was that?</em>');
          }
          text(' ');
          if (s.descroll3 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (t.cumaddict === true) {
                text('Fuck… I really needed that…');
              } else {
                text(
                  'What the hell are you doing? I’m not… I’m not gonna take it in my mouth. And now this mess? Fuck!',
                );
              }
            });
          }
          text(' ');
          if (s.descroll3 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>That was fucking disgusting…</em>');
          }
          text(' ');
          if (s.descroll3 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Coughing) What the fuck? Why did you do that for? ');
              if (t.cumaddict === true) {
                text('I want to take it, but not like that…');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll3 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Oow… That was awful!</em>');
          }
          text(' ');
          if (s.descroll3 === 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>What the hell? Damn, that wasn't very pleasant.</em>");
          }
          text(' ');
          if (s.descroll3 >= 7) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Nooo! What the fuck? What are you doing? You’re sick. You're a fucking idiot!</em>");
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll3 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>What the hell?</em>');
          }
          text(' ');
          if (s.descroll3 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>What… Why did you do that for?</em>');
          }
          text(' ');
          if (s.descroll3 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>This didn’t end good… Fuck… disgusting…</em>');
          }
          text(' ');
          if (s.descroll3 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Aaahw… Shit… What the hell?</em>');
          }
          text(' ');
          if (s.descroll3 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No fucking way… This is just... disgusting.</em>');
          }
          text(' ');
          if (s.descroll3 === 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No, no, no! I… I think I’m gonna get sick. Disgusting!</em>');
          }
          text(' ');
          if (s.descroll3 >= 7) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Nooo! What the fuck? Please, help me. It’s all over my body. Get me a towel, please.</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action12 === true && s.holdrounds <= 0) {
      text(' ');
      t.npc.cummouth += 1;
      text(' ');
      if (s.descroll === 1) {
        text('You release a large load of cum over ');
        show(s.girlnames, '$girlnames');
        text(' tongue and fill her mouth up with hot, oozing jizm.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You squirt several loads of hot cum right up ');
        show(s.girlnames, '$girlnames');
        text(' palate while sliding your throbbing cock back and forth over her tongue.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You quickly stuff ');
        show(s.girlnames, '$girlnames');
        text(' ');
        if (s.body <= 2) {
          text('little');
        }
        text(' mouth with cum as you squirt ');
        if (s.load === 1) {
          text('three');
        } else {
          text('six');
        }
        text(' loads over her tongue.');
      }
      text(' ');
      if (s.descroll === 4) {
        text('After letting out a loud grunt, you grab ');
        show(s.girlnames, '$girlnames');
        text(
          ' head and begin stuffing her mouth with cum – squirting it all over her palate and tongue in four surprisingly large loads.',
        );
      }
      text(' ');
      if (s.likesadist >= 40 || s.willpower <= 0) {
        html('<br><br>');
        if (s.descroll === 1) {
          text('The girl squirms obediently as the taste of your manjuices fills her entire world.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl tries her best to smile and look at you with an obedient gaze as your salty manjuices overwhelms her completely.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl moans and tries her best to maintain her position as your salty manjuice completely overwhelms her tastebuds.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'The girl gazes into the tangle of pubes surrounding your cock as it fills her mouth with the bitter taste of manjuice. ',
          );
        }
        text(' ');
        if (t.cumaddict === true) {
          text(' ');
          if (s.likesadist <= 39 && s.arousal <= 0) {
            html('<br><br> Despite ');
            show(s.girlnames, '$girlnames');
            html(
              ' obnoxious state, her trembling mouth almost welcomes it, as if something inside her is craving your cum. <br>' +
                '<br> Her <strong>Happiness (+2)</strong> has unexpectedly increased! ',
            );
            s.happiness += 2;
            text(' ');
          }
          text(' ');
          if (s.arousal >= 3) {
            html('<br><br>');
            show(s.girlname, '$girlname');
            html(
              ' is suddenly overwhelmed by a wave of ecstasy as her tongue feels your warm load landing inside her mouth.  <br>' +
                '<br> Her <strong>Happiness (+2)</strong> has increased! ',
            );
            s.happiness += 2;
            text(' ');
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
    }
    text(' ');
    if (s.action1 === true) {
      text(' ');
      s.descroll4 = random(1, 8);
      text(' ');
      if (s.descroll4 === 1) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text('Swallow everything now, every last drop. ');
          if (s.girlid === 15) {
            text("Just like the good Furry's girl you are.");
          }
          text(' ');
        });
      }
      text(' ');
      if (s.descroll4 === 2) {
        html('<strong>You:</strong> <em>I want you to swallow all of it. My entire load!</em>');
      }
      text(' ');
      if (s.descroll4 === 3) {
        html('<strong>You:</strong> <em>That’s it. Now swallow.</em>');
      }
      text(' ');
      if (s.descroll4 === 4) {
        html('<strong>You:</strong> <em>Swallow all of it. This will be your only meal for now.</em>');
      }
      text(' ');
      if (s.descroll4 === 5) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text('Now, swallow. ');
          if (t.npc.girlid === 1 && t.npc.masterlove <= 29) {
            text('(Smiles) If not for me, swallow for Mr. Robert.');
          }
          text(' ');
        });
      }
      text(' ');
      if (s.descroll4 === 6) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text('Make sure you swallow every last drop now. ');
          if (s.girlid === 15) {
            text("Shouldn’t be so hard for one of Furry's old girls.");
          }
          text(' ');
        });
      }
      text(' ');
      if (s.descroll4 === 7) {
        html('<strong>You:</strong> <em>That’s it. Take it. Gulp it all down.</em>');
      }
      text(' ');
      if (s.descroll4 === 8) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text("I hope you’re hungry, because you're gonna swallow all of it. Come on! ");
          if (s.girlid === 15) {
            text('I know you have the skills, Eli.');
          }
          text(' ');
        });
      }
      html('<br><br>');
      s.chance = s.manipulate;
      s.chance += s.likeoral;
      s.chance -= s.willpower;
      if (s.credit >= 300) {
        s.chance += 10;
      }
      if (s.build === 3) {
        s.chance += 10;
      }
      if (s.willpower <= 0) {
        s.chance += 30;
      }
      if (s.likesadist >= 40) {
        s.chance += 40;
      }
      if (s.likesadist >= 60) {
        s.chance += 20;
      }
      if (s.likesadist >= 80) {
        s.chance += 25;
      }
      if (s.masterlove <= 19) {
        s.chance -= 20;
      }
      if (s.masterlove <= 49) {
        s.chance -= 10;
      }
      if (s.masterlove >= 75) {
        s.chance += 20;
      }
      if (s.arousal <= 0) {
        s.chance -= 10;
      }
      if (s.arousal <= -5) {
        s.chance -= 10;
      }
      if (s.arousal <= -10) {
        s.chance -= 20;
      }
      if (s.happiness <= 9) {
        s.chance -= 10;
      }
      if (s.masterage >= 40 && s.body <= 2) {
        s.chance -= 10;
      }
      if (s.likeoral >= 60) {
        s.chance += 10;
      }
      if (s.oralxp >= 60) {
        s.chance += 10;
      }
      if (s.afraid >= 6) {
        s.chance += 15;
      }
      if (t.cumaddict === true) {
        s.chance += 60;
      }
      if (s.chance >= 1) {
        text(' ');
        s.swollowit = true;
        text(' ');
        if (s.descroll3 <= 0) {
          text('Your obedient ');
          if (t.npc.status === 10) {
            text('wife');
          } else {
            text('slave');
          }
          text(' consumes your semen in one easy gulp while looking at you submissively.');
        }
        text(' ');
        if (s.descroll3 === 1) {
          text('The girl gulps all of it down with ease. She exclaims while rubbing her belly suggestively:');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('With just a slight effort, ');
          show(s.girlname, '$girlname');
          text(' consumes your entire load in one gulp.');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text('After gathering herself, ');
          show(s.girlname, '$girlname');
          text(
            " consumes your semen. She has to swallow two times, however, as she's unable to take it all in one gulp.",
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          show(s.girlname, '$girlname');
          text(' obeys your command and gulps it all down.');
        }
        text(' ');
        if (s.descroll3 === 5) {
          show(s.girlname, '$girlname');
          text(" gulps it all down and even shows her empty mouth after she's done.");
        }
        text(' ');
        if (s.descroll3 >= 6) {
          text('With an aroused smile, ');
          show(s.girlname, '$girlname');
          text(' slurps all of it down without a flinch.');
        }
        text(' ');
        if (s.descroll3 <= 1) {
          s.descroll4 = random(1, 5);
          html('<br><br>');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Cough) Thank you… thank you ');
              show(s.callname, '$callname');
              text(' for giving me your cum.');
            });
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I… I hope I’ve pleased you, ');
              show(s.callname, '$callname');
              text('. ');
              if (s.girlid === 15) {
                text("I'm so happy I'm able to focus on just you now, and not all those other men.");
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Thank… thank you, Sir. ');
              if (t.cumaddict === true) {
                text('That was… fantastic…');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Coughing) I’m so… I’m glad you gave me some food, ');
              show(s.callname, '$callname');
              text('. Your spunk will do me good. ');
              if (t.cumaddict === true) {
                text('More than you could possibly imagine…');
              }
              text(' ');
              if (s.girlid === 15) {
                text("I'm a tiny girl. I need food.");
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I like it when you use me as your cum-bucket, ');
              show(s.callname, '$callname');
              text('.');
            });
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 >= 5) {
          s.descroll4 = random(1, 5);
          html('<br><br>');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Cough) That wasn’t too bad actually.</em>');
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Mmh… In some way, I actually find your spunk tasty. ');
              if (t.cumaddict === true) {
                text('My body really needs it.');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Wow… that was… that was fucking hot.</em>');
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Drinking your manjuice like that really turns me on.</em>');
          }
          text(' ');
          if (s.descroll4 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Wow… that was so fulfilling. I love drinking your spunk like that!</em>');
          }
          text(' ');
        }
        text(' ');
        include('Swallow');
        text(' ');
        if (s.likesadist <= 29) {
          s.likesadist += 1;
        }
        text(' ');
        if (s.willpower >= 20) {
          s.willpower -= 1;
        }
        text(' ');
        s.arousal += 1;
        text(' ');
        if (s.likeoral <= 79) {
          s.likeoral += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        if (s.sexfeel >= -1 && s.likesadist <= 39) {
          s.sexfeel -= 2;
        }
        text(' ');
        if (s.descroll3 <= 2) {
          show(s.girlname, '$girlname');
          text(' tries to swallow it but fails miserably. She spits it out and begins to cough violently.');
        }
        text(' ');
        if (s.descroll3 === 3) {
          show(s.girlname, '$girlname');
          text(' is too disgusted to obey you. She immediately spits it out and shakes her head in repulsion.');
        }
        text(' ');
        if (s.descroll3 === 4) {
          show(s.girlname, '$girlname');
          text(' glares at you and immediately spits it out, not the least intent on doing as you commanded her.');
        }
        text(' ');
        if (s.descroll3 === 5) {
          show(s.girlname, '$girlname');
          text(
            ' moans in disgust and spits it all out, spraying the floor with a bubbling mixture of saliva and cum. She could barely hold it in her mouth for more than two seconds.',
          );
        }
        text(' ');
        if (s.descroll3 >= 6) {
          show(s.girlname, '$girlname');
          text(
            ' glares at you – not at all intent on heeding your command. She spits it all out and wipes her chin from a couple of remaining drops.',
          );
        }
        text(' ');
        if (s.descroll3 >= 5) {
          s.descroll4 = random(1, 5);
          html('<br><br>');
          if (t.cumaddict === true) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll4 === 1) {
                text('(Disappointed cry) Noo… Fuck… I needed that…');
              }
              text(' ');
              if (s.descroll4 === 2) {
                text('Fuck… I really… really needed that…');
              }
              text(' ');
              if (s.descroll4 === 3) {
                text('(Groans in disappointment) Damn… I was so close.');
              }
              text(' ');
              if (s.descroll4 === 4) {
                text(
                  '(Coughs in disgust but tries to gather spilled spunk with her trembling hands) Noo… I… I want it… ',
                );
              }
              text(' ');
              if (s.descroll4 === 5) {
                text('(Cough) I… I really… felt I needed that. ');
                if (s.arousal <= 0) {
                  text('Can we try again later? Please. Damn. I feel so awful… ');
                  if (s.willpower >= 15) {
                    text('So disgraced. Like a junkie. ');
                  }
                }
              }
              text(' ');
            });
            text(' ');
          } else {
            text(' ');
            if (s.descroll4 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>(Cough) No fucking way. No!</em>');
            }
            text(' ');
            if (s.descroll4 === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>You taste really bad. No way I could have taken that load of yours. </em>');
            }
            text(' ');
            if (s.descroll4 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>That was so fucking gross…</em>');
            }
            text(' ');
            if (s.descroll4 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Fuck! No way. It was too much. I could never eat all that spunk!</em>');
            }
            text(' ');
            if (s.descroll4 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Fuck… Disgusting. And I don’t fucking like it when you speak to me in that way.</em>');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        s.masterlove -= 1;
        text(' ');
        s.arousal -= 2;
        text(' ');
        s.happiness -= 1;
        text(' ');
        s.likeoral -= 2;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.action2 === true) {
      text(' ');
      if (s.holdrounds === 1) {
        text(' ');
        s.timeheld = 0;
        text(' ');
        s.descroll4 = random(1, 4);
        text(' ');
        if (s.descroll4 === 1) {
          html(
            '<strong>You:</strong> <em>' +
              'Now that’s a good girl! I want you to hold it in your mouth until I say otherwise.</em>',
          );
        }
        text(' ');
        if (s.descroll4 === 2) {
          html(
            '<strong>You:</strong> <em>' +
              'Now hold your mouth open so I can see your tongue bathe in my cum. You’re not allowed to swallow it until I give you permission!</em>',
          );
        }
        text(' ');
        if (s.descroll4 === 3) {
          html(
            '<strong>You:</strong> <em>' +
              'Keep your chin up and have your fucking mouth open. You’re gonna hold my jizm on your tongue for now, just like the cum-bucket you are. Don’t swallow until I say so.</em>',
          );
        }
        text(' ');
        if (s.descroll4 === 4) {
          html('<strong>You:</strong> <em>Hold it! Don’t swallow until I say you’re allowed to.</em>');
        }
        html('<br><br>');
        s.skillroll = random(1, 60);
        t.event = true;
        s.chance = s.manipulate;
        s.chance += s.likeoral;
        s.chance -= s.willpower;
        s.chance -= s.skillroll;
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
        if (s.likesadist >= 40) {
          s.chance += 30;
        }
        if (s.willpower <= 0) {
          s.chance += 60;
        }
        if (s.willpower <= 0 && s.afraid >= 10) {
          s.chance += 80;
        }
        if (s.traitnymfo >= 51) {
          s.chance += 30;
        }
        if (s.masterlove <= 19) {
          s.chance -= 20;
        }
        if (s.masterlove <= 49) {
          s.chance -= 10;
        }
        if (s.masterlove >= 75) {
          s.chance += 20;
        }
        if (s.masterlove >= 85) {
          s.chance += 10;
        }
        if (s.load === 2) {
          s.chance -= 10;
        }
        if (s.load === 3) {
          s.chance -= 20;
        }
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html('<br><br>');
          s.action12 = false;
          if (s.willpower >= 20) {
            text('The girl refuses and spits it out immediately.');
          } else {
            text(' The girl tries her best but ultimately fails and has no choice but to spit it out.');
          }
          html('<br><br>');
          s.descroll4 = random(1, 4);
          if (s.willpower >= 40) {
            s.descroll4 += 2;
          }
          if (t.npc.willpower <= 19) {
            text(' ');
            t.ran = random(1, 8);
            text(' ');
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('(Coughs)…. Sorry… For making such a mess…');
              }
              text(' ');
              if (t.ran === 2) {
                text("(Coughs and wipes her mouth clean)… I… I just couldn't… Sorry, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (t.ran === 3) {
                text("(Catches her breath)… Oh… I'm sorry, ");
                show(s.callname, '$callname');
                text('… Just give me a moment…');
              }
              text(' ');
              if (t.ran === 4) {
                text('(Wipes her chin)… Mmh… Sorry about that… I tried, I really did…');
              }
              text(' ');
              if (t.ran === 5) {
                text("(Coughs repeatedly)… Ugh… Excuse me… I didn't mean to make such a mess…");
              }
              text(' ');
              if (t.ran === 6) {
                text('(Forced smile)… Sorry, ');
                show(s.callname, '$callname');
                text("… That didn't go very well…");
              }
              text(' ');
              if (t.ran === 7) {
                text("(Breathes shakily)… I… I need a second… Sorry… I'll clean everything up…");
              }
              text(' ');
              if (t.ran === 8) {
                text("(Wipes her mouth with trembling fingers)… Oh, goodness… I'm terribly sorry, ");
                show(s.callname, '$callname');
                text('…');
              }
              text(' ');
            });
            text(' ');
          } else {
            text(' ');
            if (s.descroll4 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>No, that’s just gross!</em>');
            }
            text(' ');
            if (s.descroll4 === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(" <em>(Cough) You can't be serious?</em>");
            }
            text(' ');
            if (s.descroll4 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('No, I just couldn’t hold it. The taste… it was too awful! ');
                if (s.body === 1) {
                  text("I'm too young for doing gross stuff like this. Please!");
                }
              });
            }
            text(' ');
            if (s.descroll4 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>No! I don’t wanna taste that goo any more than necessary.</em>');
            }
            text(' ');
            if (s.descroll4 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Are you fucking serious? That was so gross!</em>');
            }
            text(' ');
            if (s.descroll4 === 6) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>No fucking way! Don’t try and tell me what to do!</em>');
            }
            text(' ');
          }
          text(' ');
          s.masterlove -= 2;
          text(' ');
          s.willpower += 1;
          text(' ');
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html('<br><br> The girl listens to your command and tries to hold your load ');
          if (s.willpower <= 4) {
            text('obediently');
          }
          text(' in her mouth. ');
          if (s.likesadist <= 19 && s.likeoral <= 59) {
            text("There's an air of reluctance and nausea in her eyes, however.");
          }
          text(' ');
          if (s.willpower >= 20 && s.likesadist <= 29) {
            s.willpower -= 1;
            html('<br><br> Her <strong>WILLPOWER (-1)</strong> has decreased! ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.holdrounds >= 2) {
        text(' ');
        s.skillroll = random(1, 50);
        text(' ');
        s.chance = s.likeoral;
        text(' ');
        if (s.oralxp >= 50) {
          s.chance += 10;
        }
        text(' ');
        if (s.oralxp >= 70) {
          s.chance += 10;
        }
        text(' ');
        s.chance += s.skillroll;
        text(' ');
        if (s.willpower >= 10) {
          s.chance -= s.willpower;
        }
        text(' ');
        if (s.load === 2) {
          s.chance -= 10;
        }
        text(' ');
        if (s.load === 3) {
          s.chance -= 20;
        }
        text(' ');
        if (s.tempstamina <= 13) {
          s.chance -= 10;
        }
        text(' ');
        if (s.tempstamina <= 10) {
          s.chance -= 40;
        }
        text(' ');
        if (s.tempstamina <= 13) {
          s.chance -= 10;
        }
        text(' ');
        if (s.tempstamina <= 5) {
          s.chance -= 40;
        }
        text(' ');
        if (s.willpower <= 0) {
          s.chance += 15;
        }
        text(' ');
        if (s.traitperv >= 90) {
          s.chance += 25;
        }
        text(' ');
        if (s.traitoralfix >= 90) {
          s.chance += 15;
        }
        text(' ');
        if (s.afraid >= 3) {
          s.chance += 10;
        }
        text(' ');
        if (s.afraid >= 30) {
          s.chance += 10;
        }
        text(' ');
        if (s.holdrounds >= 3) {
          s.chance -= 15;
        }
        text(' ');
        if (s.holdrounds >= 4) {
          s.chance -= 10;
        }
        text(' ');
        if (s.holdrounds >= 6) {
          s.chance -= 10;
        }
        text(' ');
        if (s.holdrounds >= 7) {
          s.chance -= 15;
        }
        text(' ');
        if (s.holdrounds >= 9) {
          s.chance -= 15;
        }
        text(' ');
        if (s.holdrounds >= 10) {
          s.chance -= 15;
        }
        text(' ');
        if (s.holdrounds >= 15) {
          s.chance -= 15;
        }
        text(' ');
        if (s.holdrounds >= 19) {
          s.chance -= 15;
        }
        text(' ');
        if (s.holdrounds >= 29) {
          s.chance -= 25;
        }
        text(' ');
        if (s.holdrounds >= 39) {
          s.chance -= 35;
        }
        text(' ');
        if (s.holdrounds >= 49) {
          s.chance -= 65;
        }
        text(' ');
        s.timeheldroll = random(5, 6);
        text(' ');
        addmins(6);
        text(' ');
        s.daycount += 1;
        text(' ');
        s.timeheld += s.timeheldroll;
        text(' ');
        s.tempstamina -= 1;
        html(' <strong>Time passed:</strong> ');
        show(s.timeheld, '$timeheld');
        html(' minutes. <br><br>');
        if (s.chance >= 1) {
          text(' ');
          if (s.descroll3 <= 0) {
            text('Your obedient ');
            if (s.wsex >= 1) {
              text('wife');
            } else {
              text('slave');
            }
            text(' manages to hold your semen with ease, showing no signs of neither disgust or lack of control.');
          }
          text(' ');
          if (s.descroll3 === 1) {
            show(s.girlname, '$girlname');
            text(
              ' continues to hold your semen. Her expression seems focused, showing no signs of repulsion or distraught. ',
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            show(s.girlname, '$girlname');
            text(' holds her mouth open really good, letting you see the bubbling semen bathing around her tongue.');
          }
          text(' ');
          if (s.descroll3 === 3) {
            show(s.girlname, '$girlname');
            text(" kneels, completely still, and shows no apparent signs that she's close to losing control.");
          }
          text(' ');
          if (s.descroll3 === 4) {
            show(s.girlname, '$girlname');
            text(' closes her eyes and continues to exhibit your semen as it bathes around inside her mouth.');
          }
          text(' ');
          if (s.descroll3 === 5) {
            show(s.girlname, '$girlname');
            text(
              ' manages to hold your cum for now. She occasionally plays with her tongue and churns her jaw, trying to avoid unpleasant cramps.',
            );
          }
          text(' ');
          if (s.descroll3 >= 6) {
            show(s.girlname, '$girlname');
            text(
              ' smiles at you while rolling her tongue around inside her mouth. The motion transforms your spunk into sticky, whitish bubbles.',
            );
          }
          text(' ');
          if (s.descroll2 === 1 && s.willpower >= 15) {
            html('<br><br> Her <strong>WILLPOWER (-1)</strong> has decreased! ');
            s.willpower -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          s.action12 = false;
          text(' ');
          if (s.descroll3 <= 0) {
            text('Suddenly, a wave of uncontrollable disgust forces your ');
            show(t.callit, '_callit');
            text(' to eject the mess from her mouth. ');
          }
          text(' ');
          if (s.descroll3 === 1) {
            show(s.girlname, '$girlname');
            text(
              ' cannot hold your spunk any longer. A wave of disgust and abdominal cramps overwhelm the girl completely and she spits it all out, looking like a newly opened and well-shaken soda bottle. ',
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(' ');
            show(s.girlname, '$girlname');
            text(
              ' spits your spunk out from her mouth with a loud retch. A few drops of semen remain on her chin, but the rest lies in a pool on the floor. ',
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('Suddenly, ');
            show(s.girlname, '$girlname');
            text(
              ' cries out in disgust and spits it out, leaving a pool of slimy spunk streaming down over her breasts.',
            );
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('Without any notice, ');
            show(s.girlname, '$girlname');
            text(
              ' spits it out after an uncontrollable wave of disgust came over her like a flying demon. She coughs for a couple of seconds before looking up at you.',
            );
          }
          text(' ');
          if (s.descroll3 === 5) {
            text('A wave of disgust suddenly hits ');
            show(s.girlname, '$girlname');
            text(
              ' who immediately spits it out. A mix of saliva and semen lies awkwardly between her knees as she looks up at you with shivering eyes.',
            );
          }
          text(' ');
          if (s.descroll3 >= 6) {
            text('An overwhelming sickness suddenly engulfs ');
            show(s.girlname, '$girlname');
            text(
              ' and she throws up a large sludge of saliva and cum that smears her surroundings with a deplorable stickiness. ',
            );
          }
          text(' ');
          if (s.descroll3 <= 1) {
            html('<br><br>');
            s.descroll4 = random(1, 4);
            if (s.descroll4 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('(Coughing) I’m so sorry, ');
                show(s.callname, '$callname');
                text('. Please, please, don’t punish me. I really tried.');
              });
            }
            text(' ');
            if (s.descroll4 === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>(Cough) I’m sorry, I couldn’t… (sob) I just couldn’t hold it.</em>');
            }
            text(' ');
            if (s.descroll4 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('Sorry ');
                show(s.callname, '$callname');
                text('. I didn’t mean to.');
              });
            }
            text(' ');
            if (s.descroll4 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('(Sobbing) I’m sorry if your ');
                if (s.wsex >= 1) {
                  text('wife');
                } else {
                  text('slave');
                }
                text(' has disappointed you, ');
                show(s.callname, '$callname');
                text('. I can stick my ass out if you want to spank me?');
              });
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 >= 4) {
            html('<br><br>');
            s.descroll4 = random(1, 6);
            if (s.descroll4 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>(Coughing) Oooh fuck… I just couldn’t hold it.</em>');
            }
            text(' ');
            if (s.descroll4 === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>(Cough) Fuck that was gross. (Heavy panting). Eeew…</em>');
            }
            text(' ');
            if (s.descroll4 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Oh God. So fucking disgusting!</em>');
            }
            text(' ');
            if (s.descroll4 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>That was really fucking awful. Never again. Fuck…</em>');
            }
            text(' ');
            if (s.descroll4 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Fuck no. I’ve had enough. I don’t care if you’re angry. This was awful.</em>');
            }
            text(' ');
            if (s.descroll4 === 6) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I couldn’t hold it any longer! Shit, that was disgusting…</em>');
            }
            text(' ');
          }
          text(' ');
          s.likeoral -= 2;
          text(' ');
          s.masterlove -= 1;
          text(' ');
        }
        text(' ');
        if (s.action12 === true) {
          html('<br><br>');
          if (s.holdrounds === 2) {
            text('A couple of drops have left the girl’s mouth and begun to trail down over her chin.');
          }
          text(' ');
          if (s.holdrounds === 3) {
            text('A few drops of spit have now left the girl’s chin and created wet dots between her knees.');
          }
          text(' ');
          if (s.holdrounds === 4) {
            text('A string of saliva leaves the girl’s chin and lands between her legs.');
          }
          text(' ');
          if (s.holdrounds === 5) {
            text("Drops and strings of saliva are now clutching and dangling from the girl's face. ");
          }
          text(' ');
          if (s.holdrounds === 6) {
            text(
              ' Trails of saliva-drenched cum stream down over the girl’s torso, covering her breasts with a glistening hue.',
            );
          }
          text(' ');
          if (s.holdrounds === 7) {
            text('By now, saliva and other manly juices cover the girl’s lower face and most of her upper body.');
          }
          text(' ');
          if (s.holdrounds >= 8) {
            text(
              "By now, trails of cum and saliva are streaming down the girl's torso. She's covered in a glistening hue of body juices that are trailing like an oozing brook from her mouth. ",
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action3 === true) {
      text(' ');
      include('Swallow');
      text(' ');
      s.descroll4 = random(1, 8);
      text(' ');
      if (s.descroll4 === 1) {
        html('<strong>You:</strong> <em>Aaand… Swallow!</em>');
      }
      text(' ');
      if (s.descroll4 === 2) {
        html('<strong>You:</strong> <em>That’s it… good girl. You may swallow.</em>');
      }
      text(' ');
      if (s.descroll4 === 3) {
        html('<strong>You:</strong> <em>That’s it, now swallow!</em>');
      }
      text(' ');
      if (s.descroll4 === 4) {
        html('<strong>You:</strong> <em>What a good girl. Now swallow, you’ve deserved your spunky treat. </em>');
      }
      text(' ');
      if (s.descroll4 === 5) {
        html('<strong>You:</strong> <em>Now, swallow. Good girl!</em>');
      }
      text(' ');
      if (s.descroll4 === 6) {
        html('<strong>You:</strong> <em>And… now, swallow. Every last drop…</em>');
      }
      text(' ');
      if (s.descroll4 === 7) {
        html('<strong>You:</strong> <em>That’s it! Take it.</em>');
      }
      text(' ');
      if (s.descroll4 === 8) {
        html(
          '<strong>You:</strong> <em>' +
            'Now, you’ve made me proud. Swallow. And thank your master for your treat!</em>',
        );
      }
      html('<br><br>');
      if (s.likesadist >= 40 || s.likeoral >= 80) {
        s.descroll3 -= 4;
      }
      if (s.load >= 2) {
        s.descroll3 += 1;
      }
      if (s.load >= 3) {
        s.descroll3 += 2;
      }
      if (s.descroll3 <= 0) {
        text('Obedient and hungry, ');
        show(s.girlname, '$girlname');
        text(' swallows the entire load and gives you a suggestive smile after finishing.');
      }
      text(' ');
      if (s.descroll3 === 1) {
        show(s.girlname, '$girlname');
        text(" gulps all of it down obediently. She even opens her mouth to let you inspect it after she's done.");
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('After some hesitation, ');
        show(s.girlname, '$girlname');
        text(' takes the slimy sludge in one gulp.');
      }
      text(' ');
      if (s.descroll3 === 3) {
        show(s.girlname, '$girlname');
        text(
          ' takes it all in one gulp. She is a bit overwhelmed by how much the sludge has grown but manages to suppress the onset of nausea.',
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        show(s.girlname, '$girlname');
        text(' gulps it all down, obviously glad it’s over.');
      }
      text(' ');
      if (s.descroll3 === 5) {
        text('In one longed-for gulp, ');
        show(s.girlname, '$girlname');
        text(
          " swallows the entire mess. Her lips are shivering after she's done, but she's able to repress the onset of nausea.",
        );
      }
      text(' ');
      if (s.descroll3 === 6) {
        show(s.girlname, '$girlname');
        text(
          ' takes it all in one gulp. She doesn’t look very pleased but holds back the onset of nausea and disgust created by the taste ',
        );
        if (s.load >= 2) {
          text(' - and unnatural amount –');
        }
        text(' of your semen. ');
        s.masterlove -= 2;
      }
      text(' ');
      if (s.descroll3 >= 7) {
        if (s.load >= 2) {
          text("The unnatural amount of cum you're able to produce throws ");
          show(s.girlname, '$girlname');
          text(
            " into a wave of disgust and repulsion. She's able to swallow most of it but looks genuinely sick when she gazes up at you.",
          );
        } else {
          show(s.girlname, '$girlname');
          text(
            ' is overcome by disgust as the warm sludge travels down her throat. She barely avoids a fit of uncontrollable heaving and retching before it finally settles her belly.',
          );
        }
      }
      text(' ');
      if (s.descroll3 <= 1 && s.descroll4 !== 8) {
        s.descroll4 = random(1, 6);
        html('<br><br>');
        if (s.descroll4 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I hope you’re pleased with me, ');
            show(s.callname, '$callname');
            text('?');
          });
        }
        text(' ');
        if (s.descroll4 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Cough) Thank you for letting me taste your cum.</em>');
        }
        text(' ');
        if (s.descroll4 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Thank you, ');
            show(s.callname, '$callname');
            text('. Thank you for letting me taste your man-juice.');
          });
        }
        text(' ');
        if (s.descroll4 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Thank you for your delicious cum, ');
            show(s.callname, '$callname');
            text('.');
          });
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 <= 1 && s.descroll4 === 8) {
        s.descroll4 = random(1, 4);
        html('<br><br>');
        if (s.descroll4 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Thank you for my meal, kind sir.</em>');
        }
        text(' ');
        if (s.descroll4 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Thank you, thank you so much, ');
            show(s.callname, '$callname');
            text('. My treat tasted really good.');
          });
        }
        text(' ');
        if (s.descroll4 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Thank you, ');
            show(s.callname, '$callname');
            text(', for your treat. Your ');
            if (t.npc.status === 10) {
              text('wife');
            } else {
              text('servant');
            }
            text(' is very happy and will always accept any treat you might have for me.');
          });
        }
        text(' ');
        if (s.descroll4 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Thank you, kind sir, your treat tasted so good!</em>');
        }
        text(' ');
      }
      text(' ');
      s.willpower -= 1;
      text(' ');
      if (s.load === 3) {
        s.willpower -= 1;
      }
      text(' ');
    }
    text(' ');
    if (s.action12 === false && s.action9 === true) {
      text(' ');
      s.skillroll = random(1, 59);
      text(' ');
      s.chance = s.oralxp;
      text(' ');
      s.chance += s.likeoral;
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
      if (s.arousal <= -2) {
        s.chance -= 15;
      }
      text(' ');
      if (s.arousal <= -5) {
        s.chance -= 25;
      }
      text(' ');
      if (s.willpower <= 0) {
        s.chance += 15;
      }
      text(' ');
      if (s.masterlove <= 0) {
        s.chance -= 10;
      }
      text(' ');
      if (s.masterlove <= 9) {
        s.chance -= 10;
      }
      text(' ');
      if (s.masterlove <= 19) {
        s.chance -= 10;
      }
      text(' ');
      if (s.masterlove >= 50) {
        s.chance += 10;
      }
      text(' ');
      if (s.masterlove >= 75) {
        s.chance += 10;
      }
      text(' ');
      if (s.happiness <= 9) {
        s.chance -= 10;
      }
      text(' ');
      if (s.willpower <= 0 || s.likesadist >= 40) {
        s.chance += 50;
      }
      text(' ');
      if (s.afraid >= 2) {
        s.chance += 10;
      }
      text(' ');
      if (s.afraid >= 6) {
        s.chance += 20;
      }
      text(' ');
      if (t.cumaddict === true) {
        s.chance += 60;
      }
      text(' ');
      if (s.load === 2) {
        s.chance -= 10;
      }
      text(' ');
      if (s.load === 3) {
        s.chance -= 20;
      }
      text(' ');
      if (s.likesadist >= 40) {
        s.descroll3 -= 3;
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.oral = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.descroll3 <= 0) {
          text('With a submissive glance, your ');
          show(t.callit, '_callit');
          text(' swallows the entire load in one loud gulp. ');
          if (t.cumaddict === true) {
            text("She can't hide her relieved smile as the oozing jizm reaches her stomach.");
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 1) {
          text(
            "The obedient girl gulps your entire load, even licking her lips after she's done to make sure nothing's left behind.",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('The girl gives you a quick smile before swallowing it all down in one hungry gulp. ');
          if (t.cumaddict === true) {
            text(
              "A few seconds later, she's hit by an unusually strong rush of ecstasy that causes her entire body to shiver.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'With some hesitation, the girl manages to swallow your semen in one, tedious gulp. She seems uncomfortable and is forced squint her eyes shut when the sludge travels down her throat. ',
          );
          if (t.cumaddict === true) {
            text('A few seconds later, she looks unusually relieved and smiles for herself.');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            'You feel the girl’s swallowing reflexes gulping your spunk down her gullet. She eyes you all the time, creating a perfect finish that gives you an appetite for more.',
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text('The girl takes your spunk and swallows all of it without showing any signs of disgust. ');
          if (t.cumaddict === true) {
            text(
              "A few seconds later, she closes her eyes and opens up in a big smile, as if she's just been hit by a denaar rush.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 >= 6) {
          if (s.arousal >= 2) {
            text('With an aroused moan, the');
          } else {
            text('The');
          }
          text(' girl swallows your spunk in one gulp. She ');
          if (s.arousal <= -2) {
            text('gives you a fake smile');
          } else {
            text('smiles suggestively at you');
          }
          text(' and pulls your shaft back and forth a few times before leaving it alone. ');
          if (s.arousal <= -2) {
          }
        }
        text(' ');
        include('Swallow');
        text(' ');
        s.likeoral += 1;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        t.oral = true;
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.descroll3 <= 1) {
          text(
            'The girl tries but fails to swallow your semen. After ten seconds of fruitless attempts, while tears stream down her face, ',
          );
          show(s.girlnames, '$girlnames');
          text(
            ' untrained belly forces the spunk out from her mouth. The depressing show leaves a deplorable mess of white goo on the floor, that someone will have to clean up later. ',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            " The girl tries to please you by maintaining your semen in her mouth, but fails to initiate a swallowing motion because of its salty taste. Instead, she rejects the sludge from her mouth, causing it to stream down over her belly in slimy gushes, before it lands on the floor in a bubbling mess. She's shivering in disgust but tries to remain calm, and bent in a submissive position. ",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'The girl tries to hold it in and has the resilience to taste your semen for about five seconds before spewing it all out on the floor. She’s extremely repulsed and must spit at least half a dozen times to rid most of it from her mouth. ',
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text('The girl moans in disgust and spews all of it out the second your cock leaves her lips');
          if (t.cumaddict === true) {
            text(', much to her own disappointment.');
          }
          text(". She's ");
          if (t.cumaddict === true) {
            text('slightly');
          } else {
            text('extremely');
          }
          text(
            ' repulsed and glares at you, obviously upset and shocked over the unexpected acridness you decided to drop in her mouth.',
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            'The girl is overcome by disgust and immediately spits it out, leaving a pool of white sludge on the floor. ',
          );
          if (t.cumaddict === true) {
            text('In some way, she looks disappointed, almost as if she WANTED to take your load.');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 >= 6) {
          text(
            'The girl spits it out right away – almost panicky – and tries to grope out the remaining residue with her fingers.',
          );
        }
        text(' ');
        if (s.descroll3 <= 2) {
          s.descroll4 = random(1, 4);
          html('<br><br>');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I’m sorry I made such a mess, ');
              show(s.callname, '$callname');
              text('. ');
              if (t.cumaddict === true) {
                text("I'm very disappointed in myself…");
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I… I promise I’ll do better next time… ');
              if (t.cumaddict === true) {
                text('(Shivers like a junkie and tries to lick up the semen from the floor).');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I hope… I hope you’re not too mad at me?</em>');
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I hope you can forgive me, I really promise I’ll do better next time. ');
              if (t.cumaddict === true) {
                text('(Sobbing) That spunk was meant for me…');
              }
              text(' ');
            });
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 >= 5) {
          s.descroll4 = random(1, 4);
          html('<br><br>');
          if (t.npc.afraid <= 3) {
            text(' ');
            if (t.cumaddict === true) {
              text(' ');
              el('strong', {}, () => {
                show(t.girlname, '_girlname');
                text(':');
              });
              html(' <em>(Disappointed) Fuck… (Whispers) I really needed that.</em> ');
            } else {
              text(' ');
              if (s.descroll4 === 1) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Was that really necessary?</em>');
              }
              text(' ');
              if (s.descroll4 === 2) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Fuck! Eeeew…</em>');
              }
              text(' ');
              if (s.descroll4 === 3) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>That was so gross!</em>');
              }
              text(' ');
              if (s.descroll4 === 4) {
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>What are you doing? Taking liberties just like that?</em>');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll4 === 1) {
                text('(Shivering voice) I… Just couldn’t… Please don’t be mad. ');
                if (t.cumaddict === true) {
                  text('I really wanted to take it, trust me.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll4 === 2) {
                text('(Shivering voice) God… That was gross… ');
                if (t.cumaddict === true) {
                  text('But I… wanted it so badly…');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll4 === 3) {
                text('(Coughing and moaning)');
              }
              text(' ');
              if (s.descroll4 === 4) {
                text('I couldn’t hold it, okay? Fuck… ');
                if (t.cumaddict === true) {
                  text('I really tried. Trust me.');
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
        if (s.likeoral >= 5) {
          s.likeoral -= 2;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.facecum === true) {
    text(' ');
    t.npc.cumface += 1;
    text(' ');
    s.skillroll = random(20, 120);
    text(' ');
    s.chance = s.likeoral;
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
    s.chance += s.likesadist;
    text(' ');
    if (s.likesadist >= 80) {
      s.chance += 25;
    }
    text(' ');
    if (s.masterlove <= 9) {
      s.chance -= 15;
    }
    text(' ');
    if (s.masterlove <= 19) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterlove <= 39) {
      s.chance -= 10;
    }
    text(' ');
    if (s.willpower >= 40) {
      s.chance -= 10;
    }
    text(' ');
    if (t.cumaddict === true) {
      text(' ');
      s.chance -= 60;
      text(' ');
      if (t.npc.traitaddictgood <= 0) {
        s.chance -= t.npc.traitaddictstr;
      }
      text(' ');
    }
    text(' ');
    if (s.hadoral === false) {
      text(' ');
      if (s.descroll === 1) {
        text(' You pull out your cock from ');
        show(s.girlnames, '$girlnames');
        text(' ');
        if (s.hadanal) {
          text('butt');
        }
        if (s.hadpussy) {
          text('pussy');
        }
        text(', grab her by the neck, and shove your penis right in front of her face before ejaculating all over it.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('After pulling out from ');
        show(s.girlnames, '$girlnames');
        text(' ');
        if (s.hadanal) {
          text('butt');
        }
        if (s.hadpussy) {
          text('pussy');
        }
        text(
          ', you grab her gently by the hair and push your throbbing penis in front of her face right before squirting several loads of hot semen over it.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('You pull your throbbing cock out from ');
        show(s.girlname, '$girlname');
        text(' and move it up to her face instead – right before emptying your sack in ');
        if (s.load === 1) {
          text('three');
        } else {
          text('seven');
        }
        text(' consecutive squirts');
        if (s.load >= 2) {
          text(' that feel and act more like a shower than a normal load of semen');
        }
        text('.');
      }
      text(' ');
      if (s.descroll === 4) {
        text('You pull out from ');
        show(s.girlnames, '$girlnames');
        text(
          ' body, grab her by the hair, and viciously force her down to your cock, which paints her face with a sticky, whitish mess of semen.',
        );
      }
      text(' ');
    } else {
      text(' ');
      if (s.descroll === 1) {
        text('You exit ');
        show(s.girlnames, '$girlnames');
        text(
          ' mouth just in time to squirt her face full of semen, which coats her eyelids and nostrils with a hot sludge of sticky goo. ',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text('You pull your throbbing cock out from ');
        show(s.girlnames, '$girlnames');
        text(' mouth and squirt your semen all over her face. ');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You exit ');
        show(s.girlnames, '$girlnames');
        text(
          ' mouth and squirt a surprisingly large load of semen all over her face. It gets in her hair, her nostrils, and even back into her mouth.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text('You pull your cock out from ');
        show(s.girlnames, '$girlnames');
        text(
          ' mouth right after grabbing her hair with a violent twist. While holding the girl’s head bent backward, you shower her face with semen, causing it to enter her nostrils, mouth, and eyes.',
        );
      }
      text(' ');
    }
    s.hygiene -= 5;
    html('<br><br>');
    if (s.chance <= 0) {
      text(' ');
      t.oral = true;
      text(' ');
      include('Fail');
      html('<br><br>');
      s.likeoral -= 1;
      s.masterlove -= 1;
      s.humiliation += 2;
      if (s.sexfeel >= 5) {
        s.sexfeel = 2;
      }
      if (s.descroll3 <= 1) {
        text(
          'The girl expresses both shock and disgust but her obedience makes her totally devoid of complaints or objections. She resorts to clearing her eyes out from the oozing spunk, using slow, meticulous strokes. ',
        );
        show(s.girlnames, '$girlnames');
        text(
          ' panting heavily, however, trying to regain some form of control after the vicious degradation you thought would be a pleasant end to your act.',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          'The girl utters a cry of disgust when her eyelids are layered with spunk. And as the oozing jizm streams down to her mouth and over her chin, ',
        );
        show(s.girlname, '$girlname');
        text(
          ' is beset by an even worse state of dismay, while desperately trying to get rid of the mess in her face.',
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(
          'She moans out loud as your degrading act concludes and leaves her totally smeared in man-juices. The terrified girl utters, while still having hot spunk streaming down her cheeks:',
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          'She remains silent for a couple of seconds, obviously shocked from having her face sprayed with hot, smelly spunk in such a degrading way. The disgrace infuses the girl with more and more anger, though, and after clearing her eyes, she looks at you with an irritated glare:',
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        text(
          'The girl cries out from shock as the steaming man-juice flows down over her cheeks, mouth, and chin. She removes it with a few panicked strokes before glaring at you, looking very upset and angry. ',
        );
        s.masterlove -= 1;
      }
      text(' ');
      if (s.descroll3 >= 6) {
        text(
          'The girl immediately reacts and shoves you away furiously before standing up. Her face is a total mess. ',
        );
        s.masterlove -= 1;
      }
      text(' ');
      if (s.descroll3 <= 1) {
        s.descroll4 = random(1, 4);
        html('<br><br>');
        if (s.descroll4 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('(Sobbing) Thank you… thank you for letting me bathe in your cum. ');
            if (t.cumaddict === true) {
              text(
                "(Craving voice) I would've… been much happier if you'd honored my mouth with your sacred manjuices though. Please, allow me to swallow it next time.",
              );
            }
            text(' ');
          });
        }
        text(' ');
        if (s.descroll4 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I hope you’re pleased with me, ');
            show(s.callname, '$callname');
            text('. Thank you for honoring my face with your cum. ');
            if (t.cumaddict === true) {
              text("(Shivering) I would've been… much happier if you'd cum in my mouth though.");
            }
            text(' ');
          });
        }
        text(' ');
        if (s.descroll4 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('(Sobbing) I… I’m… Thank you, ');
            show(s.callname, '$callname');
            text(", thank you for your wonderful cum. I'll smear it in. It's good for… it's good for a woman's skin…");
          });
        }
        text(' ');
        if (s.descroll4 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I Hope I… (sobbing) I Hope I haven’t been disobedient or anything. I don’t think your ');
            if (s.wsex >= 1) {
              text('wife');
            } else {
              text('slave');
            }
            text(' deserves this, ');
            show(s.callname, '$callname');
            text('. Please forgive me if I have offended you in any way.');
          });
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 3 || s.descroll3 === 4) {
        s.descroll4 = random(1, 4);
        html('<br><br>');
        if (s.descroll4 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oow… Was that really necessary?</em>');
        }
        text(' ');
        if (s.descroll4 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Fuck! It’s so gross. Please, I need to shower. Can I go? </em>');
        }
        text(' ');
        if (s.descroll4 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Eeew… I… I’m so… This is so fucking disgusting. I need to shower right away…</em>');
        }
        text(' ');
        if (s.descroll4 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Sobbing) Fuck… I… hate… you…</em>');
        }
        text(' ');
        if (t.cumaddict === true) {
          html("<em>And why didn't you cum in my mouth? You know I need it.</em>");
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 >= 5) {
        s.descroll4 = random(1, 4);
        html('<br><br>');
        if (s.descroll4 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>What the hell was that? You're fucking disgusting!</em>");
        }
        text(' ');
        if (s.descroll4 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>What… what the hell do you think you’re doing?</em>');
        }
        text(' ');
        if (s.descroll4 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oow.. fuck. I need to wash this shit away! What the hell are you doing?</em>');
        }
        text(' ');
        if (s.descroll4 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Shit! What the hell? (Sickly gags) It's fucking everywhere! </em>");
        }
        text(' ');
        if (t.cumaddict === true) {
          html('<em>We both know I needed that load. Why? This day is the worst.</em>');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      s.likesadist += 2;
      text(' ');
      s.likeoral += 1;
      text(' ');
      s.willpower -= 1;
      text(' ');
      t.oral = true;
      text(' ');
      include('Success');
      html('<br><br>');
      if (s.descroll2 <= 1) {
        text(
          'The girl holds her face bent upward, letting your jizm stream down over her cheeks, shoulders, and nipples. It moves slowly, like a closing curtain, that runs down over her entire body. After a long, degrading silence of trickling stickiness, ',
        );
        show(s.girlname, '$girlname');
        text(' utters: ');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'The girl seems genuinely aroused by having herself degraded like this and lingers in the sensation of sexual submissiveness for almost a minute before turning toward you:',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          "A shiver of arousal reveals that your degrading ejaculation has turned the girl on. She even plays with the cum after you're done – smearing it into her skin and tasting it with her fingers.",
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'Shivers of lust and aroused moans reveal that the girl enjoyed your powerful ejaculation. She even tastes a couple of cum trails that are still clinging to her lips.',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          "Your ejaculation has completely embraced the girl, who moans submissively as she's smearing the cum deeper into her skin before licking her sticky fingers clean.",
        );
      }
      text(' ');
      if (s.descroll2 >= 6) {
        text(
          'Your powerful ejaculation has completely enveloped the girl, who builds on your degrading act by smearing the cum all over her face and upper body in a show of complete submissiveness.',
        );
        if (s.likesadist <= 39 && s.willpower >= 20) {
          s.willpower -= 1;
        }
      }
      text(' ');
      if (s.descroll2 <= 2) {
        s.descroll4 = random(1, 4);
        html('<br><br>');
        if (s.girlid !== 13) {
          text(' ');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Mmh… I like the taste of your manhood, ');
              show(s.callname, '$callname');
              text('.');
            });
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Thank you for your delicious man-juice, ');
              show(s.callname, '$callname');
              text('. It will make my skin look a lot better.');
            });
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Mmh… I’ll let this cum sink in. It will improve my skin. Thank you, ');
              show(s.callname, '$callname');
              text('.');
            });
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Thank you so much, sir. Your cum will do good things to my skin.</em>');
          }
          text(' ');
        } else {
          html(
            ' <strong>Caitlin:</strong> <em>' +
              'Fu… I… Never knew… I could appreciate something as twisted as this… (nervous smile)</em> ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 >= 5) {
        s.descroll4 = random(1, 4);
        html('<br><br>');
        if (s.girlid !== 13) {
          text(' ');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Oh God! I’m so fucking horny right now. I just love the taste of man-juice!</em>');
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fuck, I need to have an orgasm. This was… this was so sick. But also so fucking great!</em>');
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmh… Oh shit... This was… Wow…</em>');
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Shit! You really know how to degrade a girl. (Smiling) I like it!</em>');
          }
          text(' ');
        } else {
          html(
            ' <strong>Caitlin:</strong> <em>' +
              'Oh… Fuck… (aroused, nervous giggle)… Why am I feeling like this… Mmmh… Yes…</em> ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.asscum === true) {
    text(' ');
    t.npc.cumass += 1;
    text(' ');
    s.descroll = random(1, 6);
    text(' ');
    if (s.descroll === 1) {
      text('You pump your hot jizm into ');
      show(s.girlnames, '$girlnames');
      text(
        ' intestines and let your cock rest inside her for a minute – just to make sure you’ve unloaded every drop of semen in your ',
      );
      if (s.wsex >= 1) {
        text("wife's");
      } else {
        text("slave's");
      }
      text(' belly. ');
    }
    text(' ');
    if (s.descroll === 2) {
      text('You grab ');
      show(s.girlnames, '$girlnames');
      text(
        ' waist for one last push before pumping her ass full of your slimy cum. After pulling out, you’ve managed to empty ',
      );
      if (s.load === 1) {
        text('three');
      } else {
        text('seven');
      }
      text(
        ' large loads inside her rectal cavity and observe how a stream of creamy spunk gushes out from her closing sphincter. ',
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text('You begin to pump ');
      show(s.girlnames, '$girlnames');
      text(
        ' ass with hot semen, while still thrusting it with your cock. As the last gush leaves your shaft, her closing sphincter kisses your glans goodbye with a wet, creamy mess that flows downward and disappears between her pussy-lips.',
      );
    }
    text(' ');
    if (s.descroll === 4) {
      text('You leave a hot sludge of semen inside ');
      show(s.girlnames, '$girlnames');
      text(' rectal cavity as you fill her up ');
      if (s.cum === 1) {
        text('with four');
      } else {
        text('with an incredible nine massive');
      }
      text(' loads. ');
    }
    text(' ');
    if (s.descroll === 5) {
      show(s.girlname, '$girlname');
      html(
        " utters a series of faint moans, strangely synchronized with each one of your squirts. It's like you're shooting the girl's intestines powerful enough for her to feel the cum hitting the walls of her rectal cavity. <br>" +
          '<br>' +
          'A gush of white sludge leaves her closing sphincter after you pull out, and the trailing liquid disappears between her pussy-lips. ',
      );
    }
    text(' ');
    if (s.descroll === 6) {
      text('You fill ');
      show(s.girlnames, '$girlnames');
      text(
        ' rectal cavity with five large loads of semen, and continue to ram her for almost a minute before your penis turns flaccid.',
      );
    }
    text(' ');
    if (s.descroll !== 2 && s.descroll !== 3 && s.descroll !== 5) {
      s.descroll = random(1, 4);
      html('<br><br>');
      if (s.descroll === 1) {
        text(
          "As you pull out from the girl’s ass, you notice how trails of lubricants and other body fluids stream down along her inner thighs, which are shaking from the prolonged tension she's endured during your anal intercourse.",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text('Drops of sweat and lubricants continue to trail down the girl’s inner thighs after you’ve pulled out.');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "Trails of sweat and lubricants cover the girl's inner thighs, and the mess continues to gush out from her gaping anus after you've pulled out.",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'When you pull out from the girl’s ass, you’re almost instantly turned on again as you observe trails of lubricants gushing down her thighs and settling between her pussy-lips.',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.buttcum === true) {
    text(' ');
    s.skillroll = random(1, 100);
    text(' ');
    s.chance = s.likeanal;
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
    s.chance += s.likesadist;
    text(' ');
    if (s.likesadist >= 50) {
      s.chance += 75;
    }
    text(' ');
    if (s.masterlove <= 9) {
      s.chance -= 15;
    }
    text(' ');
    if (s.masterlove <= 19) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterlove <= 39) {
      s.chance -= 10;
    }
    text(' ');
    if (s.willpower >= 40) {
      s.chance -= 10;
    }
    text(' ');
    s.hygiene -= 4;
    text(' ');
    if (s.descroll === 1) {
      text('You pull out from ');
      show(s.girlnames, '$girlnames');
      text(' anus and immediately splatter her buttocks with your ');
      if (s.cum >= 3) {
        text('large load of');
      }
      text(' semen.');
    }
    text(' ');
    if (s.descroll === 2) {
      text('Right before the first load leaves your penis, you pull it out from ');
      show(s.girlnames, '$girlnames');
      text(' anus and let it, along with four additional squirts, land over her buttocks instead. ');
    }
    text(' ');
    if (s.descroll === 3) {
      text('You decide to pull out from ');
      show(s.girlnames, '$girlnames');
      text(
        ' anus and shower her buttocks with man-juice instead. The act turns into a splattering mess immediately as you extrude ',
      );
      if (s.load === 1) {
        text('four');
      } else {
        text('eight');
      }
      text(' impressive loads over your surprised victim.');
    }
    text(' ');
    if (s.descroll === 4) {
      text(' You split ');
      show(s.girlnames, '$girlnames');
      text(
        ' buttocks open with an unintentionally painful jerk and pull your cock out from her anus. You then immediately shower her entire ass with ',
      );
      if (s.load === 1) {
        text('four');
      } else {
        text('seven');
      }
      text(' large loads that leave most of it covered in a curtain of glistening semen. ');
      s.pain += 1;
    }
    text(' ');
    s.descroll4 = random(1, 4);
    text(' ');
    if (s.descroll4 === 1) {
      text(
        'A few seconds later, the cum starts to trail down between the girl’s thighs and manages to smear her entire pussy as well.',
      );
    }
    text(' ');
    if (s.descroll4 === 2) {
      text(
        'Some of your cum also trails over her butt and down to her lower back, making the scene even more degrading and dirty.',
      );
    }
    text(' ');
    if (s.descroll4 === 3) {
      html(
        '<br><br>' +
          'Some of your cum also manages to slip back into the girl’s gaping sphincter, leaving a sensation of stickiness on both her inside and outside .',
      );
    }
    text(' ');
    if (s.descroll4 === 4) {
      html(
        '<br><br>' +
          'The mess is further enhanced when a sludge of cum manages to search its way down between her thighs and smear her pussy with slimy spunk as well.',
      );
    }
    html('<br><br>');
    if (s.chance <= 0) {
      text(' ');
      if (s.descroll3 <= 0) {
        text('A shiver of disgust gives away the girl’s aversion to having her ass covered by your semen. ');
        show(s.girlname, '$girlname');
        text(' is too obedient to protest, however, and even sports a fake smile as she says:');
      }
      text(' ');
      if (s.descroll3 === 1) {
        text(
          'The girl remains silent while the last trails leave her thighs. You notice her aversion toward the deplorable end, however, at least judging from the uneasiness and general sensation of discomfort.',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          'The girl is not pleased. She glares at you, obviously feeling both uncomfortable and disgusted from having your jizm searching its way into her bodily crevasses like this. ',
        );
        show(s.girlnames, '$girlnames');
        text(' mind is too weak to give out any more protests, though, so her aversion stops at that. ');
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('After looking at the mess herself, the girl signals that she’s not liking your insolent act by saying:');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          "The girl's both shocked and disgusted by your display of lacking sympathy. She gives you a long glare and utters:",
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        text(
          'When realizing what causes the wet, oozing sensation in her rear, the girl looks directly up at you with an angry gaze. ',
        );
      }
      text(' ');
      if (s.descroll3 >= 6) {
        text(
          'The girl becomes extremely disgusted when she realizes what’s causing the wet sensation between her butt-cheeks. ',
        );
      }
      text(' ');
      if (s.descroll3 <= 0) {
        s.descroll4 = random(1, 4);
        html('<br><br>');
        if (s.descroll4 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Mmh… I… Thank you, ');
            show(s.callname, '$callname');
            text(' for smearing my ass with your cum. ');
          });
        }
        text(' ');
        if (s.descroll4 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Thank you for… thank you for letting me feel your cum outside my ass, ');
            show(s.callname, '$callname');
            text('.');
          });
        }
        text(' ');
        if (s.descroll4 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('MMmh… ');
            show(s.callname, '$callname');
            text(' really knows how to make a sweet little girl horny. You want me to wash your cock now, Sir?');
          });
        }
        text(' ');
        if (s.descroll4 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Thank you… Thank you for fucking my ass and sanctifying it with your holy cum.</em>');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 3 || s.descroll3 === 4) {
        s.descroll4 = random(1, 4);
        html('<br><br>');
        if (s.descroll4 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Was that necessary? It’s so sticky… (Sigh) I really need to hit the showers now, okay?</em>');
        }
        text(' ');
        if (s.descroll4 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oh fuck! Did you really have to do that?</em>');
        }
        text(' ');
        if (s.descroll4 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>What the hell..? Are you serious? I need to shower right away. </em>');
        }
        text(' ');
        if (s.descroll4 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Eeew… This is so gross. Did you really have to pull it out?</em>');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 >= 5) {
        s.descroll4 = random(1, 4);
        html('<br><br>');
        if (s.masterlove <= 49) {
          text(' ');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>What the fuck? Are you serious?</em>');
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You’re disgusting! What kind of a sick pervert does something like this?</em>');
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fucking idiot. I don’t want your smelly mess on my body!</em>');
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You’re sick! What the fuck did you just do? Can’t you control yourself?</em>');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll4 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>What the fuck? Are you serious?</em>');
          }
          text(' ');
          if (s.descroll4 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Was that really fucking necessary? So gross!</em>');
          }
          text(' ');
          if (s.descroll4 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Haha… That was not okay! Fuck. I need to hit the shower right away. Move!</em>');
          }
          text(' ');
          if (s.descroll4 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              " <em>Oh! Thank you very much! (Sarcastic tone) What the hell did you just do? It's all over me…</em>",
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      s.arousal += 2;
      text(' ');
      if (s.descroll3 <= 0) {
        text(
          "Your show of degradation succeeds in turning the girl on and she immediately starts to smear the semen over her ass to absorb the moment fully. There's not even a sign of disgust from having your man-juice all over her legs and butt-cheeks like this, and she smiles at you with genuine arousal. ",
        );
      }
      text(' ');
      if (s.descroll3 === 1) {
        text(
          'The girl starts to smudge her ass with your cum and even presses some of the sticky goo back inside her anus. Finally, when a glistening hue of man-juice covers most her ass, ',
        );
        show(s.girlname, '$girlname');
        text(' says in a submissive voice:  ');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('The girl touches her right buttock suggestively and works your cum deeper into her skin. ');
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(
          'While having jizm trickling down like dreadlocks over her buttocks and inner thighs, the girl wiggles her ',
        );
        if (s.age <= 19) {
          text('teenage');
        }
        text(' ass from side to side, clearly aroused by the degrading act.');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          'The girl gives you a suggestive smile while smearing the cum deeper into her skin. It’s obvious that you’ve succeeded in turning her on with your degrading deed.',
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        text(
          'A flurry of moans and lustful sighs show that your degrading deed has turned the girl on. She continues to hold her outstretched position for several minutes, bathing in the sensation of having your man-juice sticking against her privates.',
        );
      }
      text(' ');
      if (s.descroll3 >= 6) {
        text('During the entire cum session, ');
        show(s.girlname, '$girlname');
        text(
          ' shows that your white-drooling shower has aroused her greatly. She moves her ass back and forth and utters many enticing words:',
        );
      }
      text(' ');
      if (s.descroll3 === 1 || s.descroll3 === 2) {
        s.descroll4 = random(1, 4);
        html('<br><br>');
        if (s.descroll4 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Ohh, thank you ');
            show(s.callname, '$callname');
            text('. My skin will look much better after this. I’ll smear your juice all over my body.');
          });
        }
        text(' ');
        if (s.descroll4 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('You know, ');
            show(s.callname, '$callname');
            text(", I actually like the smell of your cum. It’s so delicious. Too bad I can't eat it now…");
          });
        }
        text(' ');
        if (s.descroll4 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>MMmh… Your juice really turns me on. </em>');
        }
        text(' ');
        if (s.descroll4 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Thank you so much, ');
            show(s.callname, '$callname');
            text('. I really love having your cum all over me.');
          });
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 >= 6) {
        s.descroll4 = random(1, 4);
        html('<br><br>');
        if (s.descroll4 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>MMmh… Next time, spray me even more… I love it. It's so warm… Smells so good…</em>");
        }
        text(' ');
        if (s.descroll4 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>That was really nice. I love it when you treat me like that. Like… Like your cum-bucket.</em>');
        }
        text(' ');
        if (s.descroll4 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Wow… You’ve really turned me on. I like it when you use me as your cum bucket!</em>');
        }
        text(' ');
        if (s.descroll4 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>That was incredible. I feel so… I feel so used. I love it! I want more of this next time.</em>');
        }
        text(' ');
        s.likesadist += 3;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.pussycum === true) {
    text(' ');
    t.npc.cumpussy += 1;
    text(' ');
    if (s.descroll === 1) {
      text('You bathe ');
      show(s.girlnames, '$girlnames');
      text(' cervix in ');
      if (s.load === 1) {
        text('three');
      } else {
        text('five massive');
      }
      text(
        ' squirts of semen and continue thrusting her for half a minute, feeling your cock turning more and more flaccid as it swims in a mix of cum and pussy-juice.',
      );
    }
    text(' ');
    if (s.descroll === 2) {
      text('You empty your load in ');
      if (s.load <= 2) {
        text('three');
      } else {
        text('seven large,');
      }
      text(' powerful squirts that fill her ');
      if (s.age <= 19) {
        text('teenage');
      }
      text(' pussy with a surprisingly large amount of oozing cum. ');
    }
    text(' ');
    if (s.descroll === 3) {
      text(
        "You continue to thrust your cock back and forth as you're squirting her tight pussy with load after load of cum. The semen oozes out around your shaft as it slowly turns flaccid, while a finishing gush of spunk paints ",
      );
      if (t.npc.status === 10) {
        text("your wife's");
      } else {
        show(s.girlnames, '$girlnames');
      }
      text(' inner thighs in a hot drapery of whitish goo.');
    }
    text(' ');
    if (s.descroll === 4) {
      text('You park your cock deep up against ');
      show(s.girlnames, '$girlnames');
      text(' cervix with one last push and splatter it with ');
      if (s.load === 1) {
        text('three');
      } else {
        text('seven massive');
      }
      text(' loads of cum. ');
    }
    text(' ');
    t.rands = random(1, 5);
    text(' ');
    if (s.girlid === 42 && s.likesadist >= 40 && s.masterlove >= 60 && s.arousal >= 2) {
      html('<br><br><strong>Tori:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.rands === 1) {
          text('Oh MOONS! Fuuuck…');
        }
        text(' ');
        if (t.rands === 2) {
          text("Oooh… Mmm… Please don’t say it's over. I want you to fuck me again.");
        }
        text(' ');
        if (t.rands === 3) {
          text('YEES! Pump me full of it!');
        }
        text(' ');
        if (t.rands === 4) {
          text('Ooh… Gods!');
        }
        text(' ');
        if (t.rands === 5) {
          text('(Long cry of pleasure)…');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.girlid !== 42 && s.arousal >= 3 && (t.npc.likesadist >= 40 || t.npc.masterlove >= 75)) {
      t.rands = random(1, 10);
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.rands === 1) {
          text('Mmmh… Oh yes…');
        }
        text(' ');
        if (t.rands === 2) {
          text('(Long moan of pleasure)…');
        }
        text(' ');
        if (t.rands === 3) {
          text('(Moans) Ohh… Yes…');
        }
        text(' ');
        if (t.rands === 4) {
          text("That's it… Fill me up… Mmmh…");
        }
        text(' ');
        if (t.rands === 5) {
          text("Mmmh… (Smiles) Don't say it's over already… ");
        }
        text(' ');
        if (t.rands === 6) {
          text('(Moans of pleasure) Oh… shit… ');
        }
        text(' ');
        if (t.rands === 7) {
          text("Mmh… You're so good, ");
          show(s.callname, '$callname');
          text('…');
        }
        text(' ');
        if (t.rands === 8) {
          text("(Panting) Wow… I thought you'd go on forever, ");
          show(s.callname, '$callname');
          text('…');
        }
        text(' ');
        if (t.rands === 9) {
          text("Mmh… Please… Don't stop…");
        }
        text(' ');
        if (t.rands === 10) {
          text('Oh… yes… I love the feeling of being stuffed like this…');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    t.npc.seload += 1;
    text(' ');
    if (s.load >= 2) {
      t.npc.seload += 1;
    }
    text(' ');
  }
}
