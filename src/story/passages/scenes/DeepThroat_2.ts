// Migrated from Twine passage "DeepThroat" (tags: nobr).
import { el, html, random, s, show, t, text } from '../../api';

export const meta = { name: 'DeepThroat', tags: ['nobr'] };

export default function p_DeepThroat_2() {
  s.descroll = random(1, 6);
  s.descroll2 = random(1, 6);
  s.descroll4 = random(15, 25);
  s.skillroll = random(1, 100);
  if (s.action4 === true || s.action5 === true) {
    s.deeptime += s.descroll4;
  }
  if (s.action4 === true && s.action5 === false) {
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
    if (s.willpower >= 60) {
      s.chance -= 5;
    }
    text(' ');
    if (s.willpower >= 80) {
      s.chance -= 5;
    }
    text(' ');
    if (s.arousal <= -10) {
      s.chance -= 15;
    }
    text(' ');
    if (s.arousal <= -4) {
      s.chance -= 15;
    }
    text(' ');
    if (s.arousal <= -3) {
      s.chance -= 10;
    }
    text(' ');
    if (s.arousal <= -2) {
      s.chance -= 5;
    }
    text(' ');
    if (s.arousal <= -1) {
      s.chance -= 5;
    }
    text(' ');
    if (s.arousal <= 0) {
      s.chance -= 5;
    }
    text(' ');
    if (s.arousal >= 2) {
      s.chance += 15;
    }
    text(' ');
    if (s.arousal >= 4) {
      s.chance += 15;
    }
    text(' ');
    if (s.arousal >= 6) {
      s.chance += 15;
    }
    text(' ');
    if (s.throatrounds >= 4) {
      s.chance -= 5;
    }
    text(' ');
    if (s.throatrounds >= 6) {
      s.chance -= 5;
    }
    text(' ');
    if (s.throatrounds >= 8) {
      s.chance -= 5;
    }
    text(' ');
    if (s.throatrounds >= 12) {
      s.chance -= 5;
    }
    text(' ');
    if (s.throatrounds >= 14) {
      s.chance -= 15;
    }
    text(' ');
    if (s.throatrounds >= 15) {
      s.chance -= 5;
    }
    text(' ');
    if (s.throatrounds >= 16) {
      s.chance -= 15;
    }
    text(' ');
    if (s.throatrounds >= 20) {
      s.chance -= 5;
    }
    text(' ');
    if (s.throatrounds >= 25) {
      s.chance -= 5;
    }
    text(' ');
    if (s.throatrounds >= 30) {
      s.chance -= 15;
    }
    text(' ');
    if (s.throatrounds >= 35) {
      s.chance -= 50;
    }
    text(' ');
    if (s.masterlove >= 75) {
      s.chance += 12;
    }
    text(' ');
    if (s.likeoral >= 90) {
      s.chance += 30;
    }
    text(' ');
    if (s.likesadist >= 20) {
      s.chance += 30;
    }
    text(' ');
    if (s.likesadist >= 30) {
      s.chance += 30;
    }
    text(' ');
    if (s.likesadist >= 50) {
      s.chance += 60;
    }
    text(' ');
    if (s.masterage >= 46 && s.age <= 19) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterfilth <= 24) {
      s.chance -= 10;
    }
    text(' ');
    if (s.traitvanilla >= 50) {
      s.chance -= 15;
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      if (s.descroll >= 3) {
        text(' ');
        s.arousal -= 1;
        text(' ');
        s.sexfeel -= 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      if (s.descroll >= 3) {
        text(' ');
        s.arousal += 1;
        text(' ');
        s.sexfeel += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  if (s.descroll >= 5 && s.cumsave === true) {
    s.stampoints -= 1;
    s.fuckcount -= 1;
  }
  delete s.cumsave;
  if (t.npc.deepxp <= 5) {
    s.descroll -= 1;
  }
  if (t.npc.deepxp <= 10) {
    s.descroll -= 1;
  }
  if (t.npc.deepxp >= 25) {
    s.descroll += 1;
  }
  if (t.npc.deepxp >= 30 && s.tempstamina >= 3) {
    s.descroll += 1;
  }
  if (t.npc.deepxp >= 60 && s.tempstamina >= 6) {
    s.descroll += 1;
  }
  if (t.npc.deepxp >= 80 && s.throatrounds <= 6) {
    s.descroll += 1;
  }
  if (s.betterblow === true) {
    s.descroll += 1;
  }
  if (s.throatrounds >= 2 && s.oralxp >= 50) {
    s.descroll -= 1;
  }
  if (s.throatrounds >= 4) {
    s.descroll -= 1;
  }
  if (s.throatrounds >= 6) {
    s.descroll -= 1;
  }
  if (s.throatrounds >= 8) {
    s.descroll -= 1;
  }
  if (s.throatrounds >= 10) {
    s.descroll -= 1;
  }
  if (s.throatrounds >= 15) {
    s.descroll -= 1;
  }
  if (s.throatrounds >= 25) {
    s.descroll -= 1;
  }
  if (t.npc.deepxp <= 5) {
    s.descroll2 -= 1;
  }
  if (t.npc.deepxp >= 25) {
    s.descroll2 += 1;
  }
  if (t.npc.deepxp >= 30) {
    s.descroll2 += 1;
  }
  if (t.npc.deepxp >= 60) {
    s.descroll2 += 1;
  }
  if (t.npc.deepxp >= 80) {
    s.descroll2 += 1;
  }
  if (s.betterblow === true) {
    s.descroll2 += 1;
  }
  if (s.chance <= 0 && s.likesadist <= 49) {
    text(' ');
    if (s.willpower <= 9) {
      text(' ');
      if (s.action4 === true) {
        text(' ');
        if (s.descroll <= 1) {
          html(
            "The girl's gag reflex hinders your cock from going all the way down. You're only able to churn and move your cockhead in the area under her uvula for now. <br>" +
              '<br>' +
              "It looks like you're deepthroating her, however, as a cascade of saliva and mucus streams down from her chin in a display of unpleasant degradation.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('The girl coughs violently as you force your ');
          if (s.cock >= 3) {
            text('massive');
          }
          text(
            ' shaft all the way down her throat. Waves of cramps continue to rock her stomach as it tries to regurgitate your shaft. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "You feel a violent convulsion ripping through the girl's upper body the moment your ball-sack hits her chin. It's almost as if her throat is blowing you instead of her mouth. ",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            " The girl takes your shaft without much obstruction. However, when your balls hit her chin, a series of jerking coughs almost expel your penis as she's seized by uncontrollable nausea and repugnance. She's able to hold it down, thankfully, and her continued coughing blesses you with an immensely stimulating experience. ",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text(' ');
          if (s.age >= 18) {
            text(
              "The girl utters a loud retch when you slide your cock down her throat. You're able to park your cockhead over her larynx and hold it there, but the continued coughing is both painful and pleasurable for your part, as her chin slaps against your ball-sack each time her belly wants to regurgitate.",
            );
          } else {
            text(
              "You overwhelm the young teenager with disgust, but she's able to hold your cock down for now. You're forced to bend the shaft for it to fit, however, as ",
            );
            show(s.girlnames, '$girlnames');
            text(" throat is very narrow and not developed enough to take the length of a mature man's dick.");
          }
        }
        text(' ');
        if (s.descroll === 6) {
          text(
            " The girl lets out a series of cramping gags as her body attempts, but fails, to throw up the invasive rod that's now lodged in her throat. It goes all the way down, without facing any obstructions except the initial regurgitation. ",
          );
        }
        text(' ');
        if (s.descroll === 7) {
          text(
            " The girl opens her jaws up completely, as she's able to read the signs of a forthcoming throat-rape thanks to her oral experience. Your cock slides down with ease, causing only a panicked gasp when it blocks ",
          );
          show(s.girlnames, '$girlnames');
          text(' ability to breathe. ');
        }
        text(' ');
        if (s.descroll === 8) {
          text(
            "Your cock slips down the girl’s throat with ease. Her eyes immediately fill up with tears, but she's experienced enough to hold your cock down without any other bodily reactions. ",
          );
        }
        text(' ');
        if (s.descroll >= 9) {
          text(
            'There is no resistance in the girl’s throat as you slide your cock down as easy as a sword being sheathed inside it’s scabbard.',
          );
        }
        html('<br><br>');
        if (s.descroll <= 1) {
          text(' ');
          if (s.descroll2 <= 1) {
            show(s.girlnames, '$girlnames');
            text(
              ' continues to cry and moan as the excretions land on the floor beneath her -while trying her best to maintain your shaft inside her mouth. ',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            show(s.girlname, '$girlname');
            text(
              ' squints her eyes shut to numb the suffocating discomfort but tries her best to hold your shaft down. ',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'The shaft continues to bounce against her inner throat as you try over and over to force its entire length inside. Your crying ',
            );
            if (s.wsex >= 1) {
              text('wife');
            } else {
              text('slave');
            }
            text(
              ' tries to please you with a submissive, tear-filled gaze during your vicious attempt to violate her orally, but you cannot call this a real deepthroat.',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            show(s.girlname, '$girlname');
            text(
              ' doesn’t actively resist you but her constant coughing makes it harder to even maintain your shaft past her lips.',
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            text(' ');
            show(s.girlname, '$girlname');
            text(
              ", smeared in wet excretions, tries to maintain her suggestive posture. But as coughs and retches continues to shake the girl's body, her attempts look rather pathetic and you fail to get your shaft past the back of her throat. ",
            );
          }
          text(' ');
          if (s.descroll2 >= 6) {
            text('Fortunately, ');
            show(s.girlname, '$girlname');
            text(
              ' regains her focus and manages to push the entire shaft inside her throat after taking a deep breath. Her tear-filled eyes are fixed at you all the time.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll >= 2 && s.descroll <= 5) {
          text(' ');
          if (s.descroll2 <= 1) {
            show(s.girlname, '$girlname');
            text(
              ' tries to maintain a submissive posture with her eyes fixed on you and her body bent in a suggestive way. But the disgust is unfortunately so overwhelming that it turns the act into a sloppy mess right away. You observe how cascades of saliva splatter out around the root of your shaft and how ',
            );
            show(s.girlname, '$girlname');
            text(' retches terribly at having the taste of your precum coming up from her throat.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            show(s.girlname, '$girlname');
            text(' calms down eventually and regains some control, trying her best to be a good, master-pleasing ');
            show(t.callit, '_callit');
            html('. <br><br>The girl even gives you a suggestive gaze and sticks her ass out. ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Thankfully, ');
            show(s.girlname, '$girlname');
            text(
              ' manages to hold still as the seconds start to pass, and she gazes at you obediently without showing signs of having to throw up.',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(' ');
            show(s.girlname, '$girlname');
            text(
              ' squints her eyes shut and starts to tremble from bodily discomfort. That are all the signs of distress she’s showing, however. Your ',
            );
            show(t.callit, '_callit');
            text(' is able to maintain a firm composure and tries her best not to displease you by losing control. ');
          }
          text(' ');
          if (s.descroll2 === 5) {
            show(s.girlnames, '$girlnames');
            text(
              ' bodily reactions subsides, eventually, and she maintains a rigid, suggestive composure – obedient eyes fixed on you all the time, and her ass sticking out submissively.',
            );
          }
          text(' ');
          if (s.descroll2 >= 6) {
            text('You’re delighted to see ');
            show(s.girlnames, '$girlnames');
            text(' entire body bending in a submissive way as she regains control over the situation. Your ');
            show(t.callit, '_callit');
            text(
              ' has her eyes fixed on you and tries her best to add a pleasing, erotic atmosphere with suggestive moans and arousing strokes. ',
            );
            if (s.masterlove <= 19 || s.scarefactor >= 2) {
              s.willpower -= 2;
            }
          }
          text(' ');
        }
        text(' ');
        if (s.descroll >= 6) {
          text(' ');
          s.willpower -= 1;
          text(' ');
          if (s.descroll2 <= 1) {
            show(s.girlname, '$girlname');
            text(
              ' does a half-hearted attempt at maintaining a pleasing posture. After a few seconds, however, she’s overtaken by a new series of coughs and uncontrollable gags that are annoying, but quite understandable in her current situation. ',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('The scene turns into a sloppy mess a few seconds later when ');
            show(s.girlname, '$girlname');
            text(
              ', despite her ability to continue deepthroating your cock, expels large amounts of saliva that stream down over your scrotum and onto her belly.',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            show(s.girlname, '$girlname');
            text(
              " holds your shaft lodged inside her, obediently, showing no signs that's she's about to throw it up. She even gives you a stomach rub, in an effort to please and arouse her master further. ",
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            show(s.girlname, '$girlname');
            text(
              " manages to hold your entire shaft inside her, despite the tears that’re streaming down her cheeks and the girl's obvious discomfort of getting deepthroated like this. ",
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Despite going through a tear-smeared ordeal, spiced with moans of discomfort and disgrace, ');
            show(s.girlname, '$girlname');
            text(
              " maintains a suggestive posture while you're holding your dick lodged inside her. She's sticking her ass out and has her with eyes fixed on you all the time.",
            );
          }
          text(' ');
          if (s.descroll2 >= 6) {
            text('Your ');
            if (s.wsex >= 1) {
              text("wife's");
            } else {
              text("slave's");
            }
            text(
              " oral skills are superb. She's able to hold your entire shaft without any objections, and even finds the time to caress your ball-sack with her tongue.",
            );
          }
          text(' ');
        }
        text(' ');
        s.masterlove -= 1;
        text(' ');
        s.likeoral -= 1;
        text(' ');
        s.arousal -= 1;
        text(' ');
        s.oralwear += 2;
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.stress += 1;
        text(' ');
      }
      text(' ');
      if (s.action4 === false && s.action5 === false && s.action7 === false && s.deeprounds >= 2) {
        text(' ');
        if (t.npc.deepxp <= 10) {
          s.descroll -= 1;
        }
        text(' ');
        if (t.npc.deepxp >= 30) {
          s.descroll += 1;
        }
        text(' ');
        if (t.npc.deepxp >= 60) {
          s.descroll += 1;
        }
        text(' ');
        if (t.npc.deepxp >= 80) {
          s.descroll += 1;
        }
        text(' ');
        s.pic = 233;
        text(' ');
        if (s.descroll <= 1) {
          show(s.girlname, '$girlname');
          text(
            ' involuntarily vomits a large glob of saliva as she expulses your cock from her throat. The girl continues with a degrading exhibition of violent coughs that splatters both you and her with a drops of mucus.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(
            ' pants and sobs from extreme discomfort. Large amounts of saliva stream down over her chin and leave her soaked in bodily fluids.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            ' gulps for air and coughs violently. She tries to maintain a submissive posture but her panic completely overtakes the situation.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          show(s.girlname, '$girlname');
          text(
            ' takes a deep breath and spits out a glob of saliva that lands on the floor between her legs. She looks at you while saying:',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text('After coughing for a couple of seconds, the girl utters in a raspy voice:');
        }
        text(' ');
        if (s.descroll === 6) {
          text(' A long glob of saliva connects your cock with ');
          show(s.girlnames, '$girlnames');
          text(' mouth as it leaves her throat. She fills her lungs with air before saying, in a raspy voice: ');
        }
        text(' ');
        if (s.descroll >= 7) {
          text('Your shaft leaves ');
          show(s.girlnames, '$girlnames');
          text(' throat with slippery ease. She doesn’t even cough.');
        }
        text(' ');
        if (s.descroll === 4 || s.descroll === 5 || s.descroll === 6) {
          html('<br><br>');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Thank... (cough) thank you ');
              show(s.callname, '$callname');
              text('. Thank you for training my throat with your cock.');
            });
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text("(Sobbing) I'm... I'm ready for more cock, ");
              show(s.callname, '$callname');
              text('.');
            });
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('This mouth is ready to eat more cock ');
              show(s.callname, '$callname');
              text('.');
            });
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Sobbing) Please, ');
              show(s.callname, '$callname');
              text(". Please, am I a good girl? Please say I've taken enough cock!");
            });
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Have I... (cough) have I've been a good girl now?</em>");
          }
          text(' ');
          if (s.descroll2 === 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text("Thank you! I've surely been a bad girl. I've learned my lesson now, ");
              show(s.callname, '$callname');
              text('. You don’t have to do that again.');
            });
          }
          text(' ');
          if (s.descroll2 <= 3) {
            html(
              '<br><br>' +
                ' Then, while eyeing you submissively, she opens her mouth and pulls out her tongue, ready to take your shaft down her throat again. ',
            );
            if (s.willpower >= 10) {
              s.willpower -= 1;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 10 && s.willpower <= 39) {
      text(' ');
      s.descroll2 = random(1, 4);
      text(' ');
      if (s.action4 === true) {
        text(' ');
        if (s.descroll <= 0) {
          text(
            'It’s impossible to hold down your shaft for longer than a few seconds. The girl reacts instantly with laryngeal spasms and expels your cock the moment it passes her uvula. ',
          );
          s.pic = 233;
        }
        text(' ');
        if (s.descroll === 1) {
          text('You feel a violent resistance in ');
          show(s.girlnames, '$girlnames');
          text(
            ' gullet and it hinders your cock from going all the way down. The girl eventually ejects your shaft in response to the terrible sensation, leaving it dripping with saliva in front of her face. ',
          );
          s.pic = 233;
          text('  ');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "It's a real struggle just to force yourself past the girl's tongue. Her intense coughing makes it hard to maintain it in position, and she expulses your penis along with a glob of saliva after a vicious 15-second fight. ",
          );
          s.pic = 233;
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl almost expulses the shaft as it slides down. You manage to maintain it inside her after a short struggle, however, and enjoy the fruit of your labor as her laryngeal spasms create stimulating waves that entice you greatly. ',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "A primal regurgitation almost expulses your shaft, and it takes a short but vicious struggle before you're able to slap your balls against the girl’s chin. Her stomach continues to cramp and she flails her arms violently against your thighs in response to the choking sensation. ",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            "You reach all the way down and enjoy the feeling of her chin slapping against your sweaty ball-sack. Her violent coughing makes the act rather unpleasant, however, but you're able to hold your cock lodged in position for now. ",
          );
        }
        text(' ');
        if (s.descroll === 6) {
          text(
            'There’s very little resistance as you slide your shaft all the way down to her gullet. A loud retch reveals the girl’s discomfort, however, and she tries to push you away with her hands in a bout of panic. ',
          );
        }
        text(' ');
        if (s.descroll === 7) {
          text(
            'The girl’s oral skill is well-developed. She takes your entire shaft with one go and utters only a short gulp of shock and discomfort when her nose becomes buried in your pubic hair. ',
          );
        }
        text(' ');
        if (s.descroll >= 8) {
          text(
            " You slip your cock down with ease, reaching her gullet in one, quick push. The girl’s trained throat is as calm as the sleeve of a shirt – nothing's obstructing you, and there's not even a single flinch in her eyes.",
          );
        }
        html('<br><br>');
        if (s.descroll <= 2) {
          text(' ');
          if (s.descroll2 === 1) {
            show(s.girlname, '$girlname');
            text(' stares at you with shock and disbelief as she continues to draw breath. That was not cool!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('The girl pants violently while shouting out:');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('The girl coughs up another chunk of saliva before saying:');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('After drawing a few panicked breaths, the girl yells out loud:');
          }
          text(' ');
          if (s.descroll2 >= 2) {
            s.descroll2 = random(1, 5);
            html('<br><br>');
            if (s.descroll2 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>What was that? You’re insane!</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(" <em>I'm... I can’t take it that deep. Please, don’t do that again!</em>");
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Please, please, no, don’t! Th… That was terrible!</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('(Sobbing) ');
                if (s.body >= 2) {
                  text('I… I couldn’t breathe! Please, don’t do that again.');
                } else {
                  text("Please, I'm just a young girl, I can't take your cock like that. I beg you!");
                }
              });
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('That was awful. Please, not again, don’t do that! ');
                if (s.willpower >= 30) {
                  text('Not cool at all!');
                }
              });
            }
            text(' ');
          }
          text(' ');
          s.masterlove -= 1;
          text(' ');
          s.likeoral -= 2;
          text(' ');
          s.deeptime = 0;
          text(' ');
          s.oralstate = 2;
          text(' ');
          s.humiliation += 1;
          text(' ');
          s.action4 = false;
          text(' ');
          s.action7 = true;
          text(' ');
        }
        text(' ');
        if (s.descroll >= 3 && s.descroll <= 6) {
          text(' ');
          if (s.descroll2 === 1) {
            show(s.girlname, '$girlname');
            text(' regains her composure but utters a constant tirade of moans.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'The girl surrenders and embraces your penis after several desperate attempts at getting your shaft out from her mouth. You feel her resignation in the slowing of her gag reflexes, that pulled frantically at your cockhead just a few seconds ago. Tears are still streaming down her cheeks, however, and her butt continues to tremble from discomfort. ',
            );
            s.willpower -= 1;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('You have to keep ');
            show(s.girlname, '$girlname');
            text(' firmly in place as her entire body tries to expel you from her gullet. ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('You sadistically pat ');
            show(s.girlname, '$girlname');
            text(
              ' on the head as she tries to expel your manhood from her throat. Streams of saliva pours down from the root of your penis as her mouth desperately cramps around it. ',
            );
            s.willpower -= 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll >= 7) {
          text(' ');
          if (s.descroll2 === 1) {
            show(s.girlname, '$girlname');
            text(' closes her eyes and tries to wait out the uncomfortable posture she’s currently forced into. ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Except a couple of gulps, ');
            show(s.girlname, '$girlname');
            text(
              ' retains her position and moves your penis as little as possible to avoid summoning another gag reflex. ',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            show(s.girlname, '$girlname');
            text(
              ' succeeds in remaining still, despite signs of great discomfort, with her watery eyes constantly fixed on you. ',
            );
            s.willpower -= 1;
          }
          text(' ');
          if (s.descroll2 === 4) {
            show(s.girlnames, '$girlnames');
            text(
              ' gaze tells you that she’s very uncomfortable. Her experience in oral sex manages to hold back all gag reflexes, however; at least for now.',
            );
          }
          text(' ');
        }
        text(' ');
        s.arousal -= 1;
        text(' ');
        s.masterlove -= 1;
        text(' ');
        s.likeoral -= 1;
        text(' ');
        s.oralwear += 2;
        text(' ');
      }
      text(' ');
      if (s.action4 === false && s.action5 === false && s.action7 === false && s.deeprounds >= 2) {
        text(' ');
        if (t.npc.deepxp <= 10) {
          s.descroll -= 1;
        }
        text(' ');
        if (t.npc.deepxp >= 30) {
          s.descroll += 1;
        }
        text(' ');
        if (t.npc.deepxp >= 60) {
          s.descroll += 1;
        }
        text(' ');
        if (t.npc.deepxp >= 80) {
          s.descroll += 1;
        }
        text(' ');
        s.pic = 233;
        text(' ');
        if (s.descroll <= 1) {
          show(s.girlname, '$girlname');
          text(
            ' involuntarily vomits a large glob of saliva as she expulses your cock from her throat. The girl continues with a series of violent coughs and expresses extreme discomfort before yelling:',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(' pants and sobs from extreme discomfort. A thick coat of saliva streams down slowly over her chin. ');
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            ' gulps for air and coughs violently. She gives you a short glare of hatred before looking down, afraid that showing signs of defiance would anger you.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          show(s.girlname, '$girlname');
          text(' takes a deep breath and expectorates a small amount of saliva. She looks at you while yelling:');
        }
        text(' ');
        if (s.descroll === 5) {
          text('After a few coughs, the girl utters:');
        }
        text(' ');
        if (s.descroll === 6) {
          text(' A glob of saliva connects your cock with ');
          show(s.girlnames, '$girlnames');
          text(' mouth as it leaves her throat. She fills her lunges with air before saying in a raspy voice: ');
        }
        text(' ');
        if (s.descroll >= 7) {
          text('Your shaft leaves ');
          show(s.girlnames, '$girlnames');
          text(
            ' throat with slippery ease. She doesn’t even let out a single cough. She doesn’t look very pleased, though, expressing signs of extreme discomfort and irritation.',
          );
        }
        text(' ');
        if (s.descroll <= 1 || s.descroll === 4 || s.descroll === 5 || s.descroll === 6) {
          s.descroll2 = random(1, 6);
          html('<br><br>');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) No more! Okay!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>That was gross! Please, don’t do that again!</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Please, I’ve had enough, okay!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Sobbing) Please, ');
              show(s.callname, '$callname');
              text('. Please, don’t do that again!');
            });
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I couldn’t breathe! Please, never do that again!</em>');
          }
          text(' ');
          if (s.descroll2 >= 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>What the hell was that? Please, no more! I've had enough!</em>");
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40) {
      text(' ');
      if (s.action4 === true) {
        text(' ');
        s.pic = 233;
        text(' ');
        if (s.descroll <= 1) {
          text(
            "The girl’s initial shock transforms into anger before your shaft even has gone halfway down. She's seized by determination and pushes you away.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "Shock and disgust overwhelms the girl as you bury your cock almost all the way down. You're immediately expulsed, however, and she looks at you with panicked anger. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The shaft goes almost all the way down and you manage to hold her head in position for several seconds before she punches herself free. ',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "You slip your shaft all the way down and bury the girl's nose in a tangle of male pubic hair. A second later, ",
          );
          show(s.girlnames, '$girlnames');
          text(" teeth clamps around your shaft and you're forced to pull away from her! She's just bitten you! ");
          s.action6 = true;
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            'You have to push hard, but manage to bury your shaft all the way down. The feeling of your ball-sack against her chin is wonderful, and you bathe in that ecstasy for about three seconds before the girl bites down on your penis! ',
          );
          s.action6 = true;
        }
        text(' ');
        if (s.descroll === 6) {
          text(
            'The shaft slips down immediately but is expulsed only a second later when overwhelming disgust and shock seize your ',
          );
          show(t.callit, '_callit');
          text('.');
        }
        text(' ');
        if (s.descroll === 7) {
          show(s.girlnames, '$girlnames');
          text(
            ' experience with oral sex makes it easy to force your shaft all the way down. She doesn’t share your current craving for rough sex, however, a notion that becomes clear as she pushes you away with surprising force.',
          );
        }
        text(' ');
        if (s.descroll >= 8) {
          show(s.girlnames, '$girlnames');
          text(
            " throat is extremely well-trained, and you're able to slide your shaft all the way down to her gullet. She doesn’t seem to appreciate your dominating action, however, and ejects your shaft by pulling her head away.",
          );
        }
        text(' ');
        if (s.descroll !== 4 && s.descroll !== 5) {
          s.descroll2 = random(1, 6);
          html('<br><br>');
          if (s.descroll2 <= 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fuck! What are you doing? No, I’m done!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>What the hell do you think you’re doing? I don’t like it when you take liberties with me!</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>What the hell are you doing? I’ve had enough!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Don't skull-fuck me like that. No fucking way I'll accept that. I'm done with this.</em>");
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>That’s fucking too far… Gross! I'm done!</em>");
          }
          text(' ');
          if (s.descroll2 >= 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>What the hell was that? I’ve had enough.</em>');
          }
          text(' ');
          if (t.cumaddict === true) {
            html(
              ' <em>' +
                "I'll give you one more chance. Let. Me. Blow you… Okay? I need that spunk, even if you're terrible at delivering it.</em>" +
                ' ',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 4 || s.descroll === 5) {
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Defiance (+4)</strong> has increased! ');
          s.defcount += 4;
          text(' ');
        }
        text(' ');
        s.deeptime = 0;
        text(' ');
        if (t.cumaddict !== true) {
          text(' ');
          s.cancelact = true;
          text(' ');
          s.action5 = false;
          text(' ');
        }
        text(' ');
        s.arousal -= 2;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.likeoral -= 1;
        text(' ');
        s.oralwear += 2;
        text(' ');
        s.scarefactor += 1;
        text(' ');
        s.humiliation += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.chance >= 1 || s.likesadist >= 50) {
    text(' ');
    if (t.npc.deepxp <= 10) {
      s.descroll -= 1;
    }
    text(' ');
    if (t.npc.deepxp >= 30) {
      s.descroll += 1;
    }
    text(' ');
    if (t.npc.deepxp >= 60) {
      s.descroll += 1;
    }
    text(' ');
    if (t.npc.deepxp >= 80) {
      s.descroll += 1;
    }
    text(' ');
    if (s.give === 5) {
      s.happiness += 1;
    }
    text(' ');
    if (s.action4 === true) {
      text(' ');
      if (s.descroll <= 0) {
        html(
          'The girl cannot manage your shaft for longer than a couple of seconds. She involuntarily throws up the moment it goes past her uvula. <br>' +
            '<br>',
        );
        s.descroll2 = random(1, 3);
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Coughing) It feels so gross, but I can try it again!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Again! Come on, I’m gonna do it!</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Let’s do it one more time!</em>');
        }
        text(' ');
        s.deeptime = 0;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action7 = true;
        text(' ');
        s.oralstate = 2;
        text(' ');
        s.pic = 233;
        text(' ');
      }
      text(' ');
      if (s.descroll === 1) {
        text(
          'The girl’s excitement becomes too much for her untrained throat to handle. Tremors and uncontrollable coughs immediately seize ',
        );
        show(s.girlname, '$girlname');
        html(', forcing her to expel your cock despite her willingness to hold it down. <br><br>');
        s.pic = 233;
        s.descroll2 = random(1, 3);
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Coughing) Again! Let’s (cough), let’s try again!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I… I can do it! (coughing). Let’s try it one more time!</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I… I’ll try to relax more, ok? Try me again!</em>');
        }
        text(' ');
        s.deeptime = 0;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action7 = true;
        text(' ');
        s.oralstate = 2;
        text(' ');
      }
      text(' ');
      if (s.descroll === 2) {
        text('There’s nothing wrong with ');
        show(s.girlnames, '$girlnames');
        text(
          " willingness as she eagerly gulps your shaft all the way down to her gullet. Unfortunately, she's not able to keep it there for longer than a few seconds before throwing it up together with a slimy chunk of mucus and saliva. ",
        );
        s.pic = 233;
        html('<br><br>');
        s.descroll2 = random(1, 3);
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Coughing) Again! Let’s (cough), let’s try again!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Just let me… just let me catch my breath. Then we can try again.</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('The girl continues to cough for almost half a minute, but looks eager to try it again.');
        }
        text(' ');
        s.deeptime = 0;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action7 = true;
        text(' ');
        s.oralstate = 2;
        text(' ');
      }
      text(' ');
      if (s.descroll === 3) {
        text('Despite some initial resistance, you manage to slip your ');
        if (s.cock >= 3) {
          text('huge');
        }
        text(' shaft almost all the way down ');
        show(s.girlnames, '$girlnames');
        text(
          ' gullet. She tries to maintain her composure and seems genuinely excited about getting degraded like this, judging from her aroused moans and submissive eyes.  ',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        show(s.girlname, '$girlname');
        text(
          ' coughs violently as you drive your shaft down to her gullet in three consecutive thrusts. The girl’s stomach continues to cramp after you park your cockhead over her laryngeal opening, but she’s still enticed enough to rub your ball-sack and moan from sexual pleasure.',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          "You have to plow through a gauntlet of spasms and muscular tensions before feeling the girl's pharynx against your cockhead. She continues to secrete a viscous fluid of saliva and precum, but seems to handle the lodged shaft rather well for now. ",
        );
      }
      text(' ');
      if (s.descroll === 6) {
        text(
          'The girl expels a few retches and coughs before her gullet adapts to the foreign object. Her involuntary resistance ejects large amounts of saliva that stream down over her chin and onto the floor beneath you.',
        );
      }
      text(' ');
      if (s.descroll === 7) {
        text('A faint gag reflex is all that defends ');
        show(s.girlnames, '$girlnames');
        text(' gullet from becoming violated by your ');
        if (s.cock === 3) {
          text('grotesquely large');
        } else if (s.cock >= 4) {
          text('inhumanly large');
        } else {
        }
        text(' shaft – but you manage to slide all of it down with ease.');
        s.fuckcount -= 1;
      }
      text(' ');
      if (s.descroll === 8) {
        text('Your shaft goes down without resistance. ');
        show(s.girlname, '$girlname');
        text(
          ' pants as your ball-sack slaps against her chin, but she seems to welcome your penis, something that she eagerly shows by stroking and massaging the root with her lips.',
        );
      }
      text(' ');
      if (s.descroll === 9) {
        text(
          'You easily slide your penis all the way down her throat, without even felling a notion of resistance. After you’ve landed your balls on ',
        );
        show(s.girlnames, '$girlnames');
        text(
          " chin, she stimulates your shaft with vibrating moans and a hungry tongue that tries to smear every inch of flesh that's parked itself inside her mouth.",
        );
      }
      text(' ');
      if (s.descroll >= 3) {
        s.throatrounds += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.action4 === false && s.action5 === false && s.deeprounds >= 2 && s.action7 === false) {
      text(' ');
      if (t.npc.deepxp <= 10) {
        s.descroll -= 1;
      }
      text(' ');
      if (t.npc.deepxp >= 30) {
        s.descroll += 1;
      }
      text(' ');
      if (t.npc.deepxp >= 60) {
        s.descroll += 1;
      }
      text(' ');
      s.pic = 233;
      text(' ');
      if (s.descroll <= 1) {
        text(
          'The girl draws her breath like she’s been underwater for several minutes. Her inhalations are interrupted by violent coughs that splatters her lower body with saliva.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "The girl pants heavily and is close to a panic attack. She's able to calm down but looks like she’s been a Dockgrave-slave for several weeks – with tears all over her face, and trails of saliva streaming down her body. ",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'Despite a few coughs and tear-soaked cheeks, the girl looks excited and would probably not mind another throat-fuck.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text('The girl draws one deep breath as your shaft leaves her throat. She says with an eager voice:');
      }
      text(' ');
      if (s.descroll === 5) {
        text('A thick string of saliva connects your penis with ');
        show(s.girlnames, '$girlnames');
        text(' mouth for a couple of seconds. As it snaps and lands on her chin, the girl utters in a smeary voice: ');
      }
      text(' ');
      if (s.descroll >= 6) {
        text(
          'You remove your shaft with ease, like pulling a dagger from its sheath. Globs of saliva still cling to your penis and the girl almost summons it back with her lustful moans:',
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        s.descroll2 = random(1, 6);
        html('<br><br>');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Mmh… I like your cock, ');
            show(s.callname, '$callname');
            text('. I really, really do! (Cough) Again. Please…');
          });
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Oh… Yes… I like it when you do that to me… Again… Mmmh…</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Please, do that again! (Cough) I love it when you force your cock down my throat!</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Mmh.. does my mouth please you, ');
            show(s.callname, '$callname');
            text('?');
          });
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              '(Cough) I like it when you make me take it deep like that. Oow… I worship your cock! Again… Please…</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 6) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>You want me to take it again? I’ll use my tongue really good this time.</em>');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action5 === true && s.avatarunc === false) {
    text(' ');
    s.skillroll = random(1, 100);
    text(' ');
    if (s.chance >= 1) {
      s.chance = 50;
    }
    text(' ');
    s.chance += s.likeoral;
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
    if (s.willpower >= 60) {
      s.chance -= 5;
    }
    text(' ');
    if (s.willpower >= 80) {
      s.chance -= 5;
    }
    text(' ');
    if (s.arousal <= -10) {
      s.chance -= 15;
    }
    text(' ');
    if (s.arousal <= -4) {
      s.chance -= 15;
    }
    text(' ');
    if (s.arousal <= -3) {
      s.chance -= 10;
    }
    text(' ');
    if (s.arousal <= -2) {
      s.chance -= 5;
    }
    text(' ');
    if (s.arousal <= -1) {
      s.chance -= 5;
    }
    text(' ');
    if (s.arousal <= 0) {
      s.chance -= 5;
    }
    text(' ');
    if (s.arousal >= 2) {
      s.chance += 10;
    }
    text(' ');
    if (s.arousal >= 4) {
      s.chance += 10;
    }
    text(' ');
    if (s.arousal >= 6) {
      s.chance += 15;
    }
    text(' ');
    if (s.masterlove >= 75) {
      s.chance += 10;
    }
    text(' ');
    if (s.likeoral >= 90) {
      s.chance += 30;
    }
    text(' ');
    if (s.likesadist >= 45) {
      s.chance += 60;
    }
    text(' ');
    if (s.skillroll === 100) {
      s.chance -= 60;
    }
    text(' ');
    if (s.skillroll === 1) {
      s.chance += 30;
    }
    text(' ');
    if (s.deeptime >= 30) {
      s.chance -= 15;
    }
    text(' ');
    if (s.deeptime >= 60) {
      s.chance -= 20;
    }
    text(' ');
    if (s.deeptime >= 90) {
      s.chance -= 20;
    }
    text(' ');
    if (s.deeptime >= 120) {
      s.chance -= 30;
    }
    text(' ');
    if (s.deeptime >= 180) {
      s.chance -= 30;
    }
    text(' ');
    if (s.throatrounds === 1) {
      s.tempstamina -= 5;
    }
    text(' ');
    if (s.throatrounds >= 2) {
      s.tempstamina -= 5;
    }
    text(' ');
    if (s.throatrounds >= 4) {
      s.tempstamina -= 5;
    }
    text(' ');
    if (s.throatrounds >= 6) {
      s.tempstamina -= 5;
    }
    text(' ');
    if (s.tempstamina <= 0) {
      s.avatarunc = true;
    }
    text(' ');
    if (s.willpower <= 19) {
      s.descroll2 -= 2;
    }
    text(' ');
    if (s.willpower <= 39) {
      s.descroll2 -= 1;
    }
    text(' ');
    if (s.willpower >= 60) {
      s.descroll2 += 1;
    }
    text(' ');
    if (s.willpower >= 80) {
      s.descroll2 += 1;
    }
    text(' ');
    if (s.masterlove >= 75) {
      s.descroll2 -= 2;
    }
    text(' ');
    if (s.masterlove >= 90) {
      s.descroll2 -= 2;
    }
    text(' ');
    if (s.likesadist >= 45) {
      s.descroll2 -= 4;
    }
    text(' ');
    if (s.arousal >= 1) {
      s.descroll2 -= 1;
    }
    text(' ');
    if (s.arousal >= 4) {
      s.descroll2 -= 1;
    }
    text(' ');
    if (s.arousal >= 8) {
      s.descroll2 -= 1;
    }
    text(' ');
    if (s.throatrounds === 1) {
      text('You decide to test ');
      show(s.girlnames, '$girlnames');
      text(
        ' ability to hold her breath by maintaining her in a deepthroated position, with your hands wrapped firmly around your ',
      );
      if (s.wsex >= 1) {
        text("wife's");
      } else {
        text("slave's");
      }
      text(' head.');
    }
    text(' ');
    if (s.throatrounds === 2) {
      text('You continue to force ');
      show(s.girlnames, '$girlnames');
      text(' head against your groin without giving her any respite.');
    }
    text(' ');
    if (s.throatrounds === 3) {
      text('As the seconds amount to a full minute, you continue to let your cock rest in ');
      show(s.girlnames, '$girlnames');
      text(' cramping throat. ');
    }
    text(' ');
    if (s.throatrounds === 4) {
      text('You prolong ');
      show(s.girlnames, '$girlnames');
      text(" ordeal into the next minute, bordering on what a human being can handle when it's denied oxygen. ");
    }
    text(' ');
    if (s.throatrounds === 5) {
      show(s.girlnames, '$girlnames');
      text(' face has turned completely red, but you continue her throat-training by pushing your ');
      show(t.callit, '_callit');
      text("'s head even harder against your groin.");
    }
    text(' ');
    if (s.throatrounds >= 6) {
      text('Your perverted actions have turned into a show of sadistic brutality as you continue to choke ');
      show(s.girlname, '$girlname');
      text(
        ' with your cock. The act is now a sloppy mess of saliva, moans and involuntary spasms that does very little to satisfy anyone except a hardcore sadist. ',
      );
    }
    html('<br><br>');
    if (s.willpower <= 0) {
      text(' ');
      if (s.descroll <= -1) {
        text(
          "Disgust has overwhelmed the girl completely and she resorts to panicked resistance by flailing her arms around. Fortunately, she's finally able push herself out from the terrible ordeal. ",
        );
        s.pic = 233;
        s.action5 = false;
      }
      text(' ');
      if (s.descroll === 0) {
        text(
          "After a few seconds, the girl's panic and inexperience expels your shaft, along with a watery swirl of saliva that creates a deplorable mess on the floor.",
        );
        s.action5 = false;
        s.pic = 233;
      }
      text(' ');
      if (s.descroll === 1) {
        text(
          "The girl cannot physically handle what you're doing to her and she twists away from your cock with surprising strength, invigorated by an adrenaline-soaked survival instinct. ",
        );
        s.action5 = false;
        s.pic = 233;
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "The girl tries to please you by stretching her ability to remain conscious to its limit. Ultimately, she's forced to expel your shaft, along with a gush of slimy secretions that stream down over her naked body. ",
        );
        s.action5 = false;
        text(' ');
        s.pic = 233;
        text(' ');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'A gag reflex, that pinches your shaft a bit too hard between her teeth, signals an inevitable expulsion of your cock. You apply some additional pressure over the back of her head, and manage to hold your shaft down a few seconds more before she ejects a cascade of mucus and saliva along with your penis. ',
        );
        s.action5 = false;
        s.pic = 233;
      }
      text(' ');
      if (s.descroll === 4) {
        text('The girl is obviously terrified but manages to hold your shaft down for now.');
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          "Your obedient girl manages to hold your cock down without resorting to physical resistance. She's not looking particularly comfortable, however.",
        );
      }
      text(' ');
      if (s.descroll >= 6) {
        text(
          'Your girl is well-trained in the oral arts and manages to hold your cock down without any objections or signs of discomfort.',
        );
      }
      text(' ');
      if (s.descroll <= 3) {
        s.descroll2 = random(1, 6);
        if (s.tempstamina <= 6) {
          s.tempstamina = 7;
        }
        html('<br><br>');
        if (s.descroll2 <= 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('(Coughing) I… I… I’m (cough) I’m sorry, ');
            show(s.callname, '$callname');
            text(". My… my throat is ready if you want to try again. I'll really try to hold it longer this time.");
          });
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text("(Sobbing) I… I’m sorry… That wasn't my intention… I'm sorry if I’ve displeased you, ");
            show(s.callname, '$callname');
            text('. ');
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Thank you… (cough) Thank you for training my throat, ');
            show(s.callname, '$callname');
            text(". I… I'm ready again whenever you are.");
          });
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Please, ');
            show(s.callname, '$callname');
            text(', please, I’ll do anything. Please have mercy on me. Don’t suffocate me again!');
          });
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I hope… I hope my throat has pleased you, ');
            show(s.callname, '$callname');
            text("! I'm… I'm sorry (coughing) I… couldn’t hold your cock long enough…");
          });
        }
        text(' ');
        if (s.descroll2 === 6) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('(Sobbing) Please, please show mercy to your ');
            if (s.wsex >= 1) {
              text('wife');
            } else {
              text('slave');
            }
            text(', ');
            show(s.callname, '$callname');
            text('. Don’t let me take your cock like that again!');
          });
        }
        text(' ');
        s.deeptime = 0;
        text(' ');
        s.throatrounds = 0;
        text(' ');
        s.oralstate = 2;
        text(' ');
        if (s.descroll2 === 3) {
          s.willpower -= 1;
        }
        text(' ');
      }
      text(' ');
      if (s.descroll >= 4) {
        s.descroll2 = random(1, 6);
        if (t.npc.deepxp <= 10) {
          s.descroll2 -= 1;
        }
        if (t.npc.deepxp >= 30) {
          s.descroll2 += 1;
        }
        if (t.npc.deepxp >= 60) {
          s.descroll2 += 1;
        }
        if (t.npc.deepxp >= 80) {
          s.descroll2 += 1;
        }
        html('<br><br>');
        if (s.descroll2 <= 1) {
          show(s.girlname, '$girlname');
          text(
            " grows more and more terrified as the seconds pass, however. With squinting eyes, trembling limbs, and trails of saliva streaming down her body, she tries her best to endure the act and not lose control. But you deem it best to hold one hand on the back of her head, just in case she'd try to regurgitate your shaft or pull herself away. ",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          show(s.girlname, '$girlname');
          text(
            " draws closer to the verge of a panic attack for every second, while her body gasps for oxygen. She's able to keep her posture, even sticking her ass out in a suggestive way, but she's shivering too much to look like a real professional.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          show(s.girlname, '$girlname');
          text(
            " gulps for air, terrified and confused. She's able to keep her posture, but just barely, and has to squeeze her watery eyes shut in order to endure the discomfort.",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          show(s.girlname, '$girlname');
          text(
            " remains in position, only uttering a few moans of discomfort. She's putting complete trust in her master, hoping he'll not suffocate her or pull this into dangerous water.",
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          show(s.girlname, '$girlname');
          text(' manages to remain silent – except for a few gagging sounds as her throat adapts to your shaft.');
        }
        text(' ');
        if (s.descroll2 >= 6) {
          show(s.girlnames, '$girlnames');
          text(' throat remains warm and relaxed with no signs of regurgitating your shaft anytime soon.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 1 && s.willpower <= 39) {
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        if (s.descroll <= 1) {
          text(
            'The girl tries to maintain her composure but fails after just a couple of seconds. She expels your shaft with a series of panicked coughs.',
          );
          s.action5 = false;
          text(' ');
          s.pic = 233;
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'After your shaft has choked the girl for an agonizingly long time, a rush of fear and panic overwhelms her completely. She pushes herself away with surprising strength and liberates her throat from the foreign object that has denied her oxygen for what feels like an eternity. ',
          );
          s.action5 = false;
          s.pic = 233;
          text(' ');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl maintains her posture. It’s obvious that she’s in great discomfort, however, as she's not able to stop gagging. A never-ending flow of saliva streams down over her body, smearing both herself and the floor where she's kneeling.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'The girl moans from discomfort but is able to stay in position, with your cock all the way down her throat.',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text('The girl maintains both her composure and calmness.');
        }
        text(' ');
        if (s.descroll >= 6) {
          text('The girl is well-trained in the oral arts and holds your cock down with ease.');
        }
        text(' ');
        if (s.descroll <= 2) {
          if (s.throatrounds >= 2 && s.tempstamina <= 29) {
            s.tempstamina += 5;
          }
          html('<br><br>');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Coughing) That didn’t go well at all...</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) Ehhww… please, please do we really have to do this?</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Heavy panting) Do you really have to… push it down so deep?</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Was that… (cough) Was that really necessary?</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>My… My throat hurts. Please, you’re too big!</em>');
          }
          text(' ');
          if (s.descroll2 === 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Sobbing) ');
              if (s.cock >= 3) {
                text('Please, please show mercy (coughing), your cock is too big. My throat (cough) can’t take it!');
              } else {
                text('Please, can’t we do something else instead?');
              }
              s.willpower -= 1;
              text(' ');
            });
          }
          text(' ');
          s.deeptime = 0;
          text(' ');
          s.arousal -= 1;
          text(' ');
          s.oralstate = 2;
          text(' ');
        }
        text(' ');
        s.arousal += 1;
        text(' ');
        s.likeoral += 1;
        text(' ');
        s.oralwear += 1;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        if (s.descroll <= 0) {
          text("Unfortunately, she's not able to hold it down");
          if (s.throatrounds >= 2) {
            text(' any longer');
          }
          text('. A loud retch is all it takes to expulse your shaft, leaving you and ');
          show(s.girlname, '$girlname');
          text(
            ' connected with strings of mucus and saliva. After regaining her ability to speak, the girl utters in a raspy voice:',
          );
          s.action5 = false;
          text(' ');
          s.pic = 233;
        }
        text(' ');
        if (s.descroll === 1) {
          text(
            'A terrible retch suddenly expels your shaft, along with large amounts of mucus and saliva that stream down irregularly over her body. The girl coughs and crawls a few steps away from you, as if that would magically make you disappear.',
          );
          s.action5 = false;
          s.pic = 233;
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl expels your cock with a violent retch and crawls into a heap of coughing and saliva-soaked flesh on the floor. She regains her strength eventually and looks up at you:',
          );
          s.action5 = false;
          s.pic = 233;
        }
        text(' ');
        if (s.descroll === 3) {
          text('The girl reacts violently and ejects your shaft by pushing you away from her.');
          s.action5 = false;
          s.pic = 233;
          text(' ');
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'The girl does a rather good job at holding your cock down, at least for the first ten seconds. She can’t endure it any longer than that, though, and expels your shaft with a violent cough.',
          );
          s.action5 = false;
          s.pic = 233;
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            'The girl is extremely uncomfortable and coughs constantly as your shaft continues to prowl and throb inside her. Despite an exhibition of streaming tears and painful moans, ',
          );
          show(s.girlnames, '$girlnames');
          text(' oral experience manages to keep your penis down for now.');
        }
        text(' ');
        if (s.descroll === 6) {
          text(
            "The girl musters all her remaining endurance and relaxes her throat enough to avoid a panic attack. She's holding it down, at least for now.",
          );
        }
        text(' ');
        if (s.descroll >= 7) {
          text(
            'The girl knows exactly how to control her gag reflexes – even when she’s almost overcome by coughs and uncontrollable discomfort. Your shaft remains in her throat, at least for now.',
          );
        }
        text(' ');
        if (s.descroll <= 4) {
          t.brdown = true;
          if (s.throatrounds >= 2 && s.tempstamina <= 29) {
            s.tempstamina += 5;
          }
          s.descroll2 = random(1, 6);
          html('<br><br>');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Coughing) Please, my throat can’t take it anymore!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) No… please, no… no more… I just can’t take it!</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                "(Heavy panting) I can’t take it. It’s too disgusting. I can't breathe. I'm just gonna throw it up!</em>",
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Was that… (cough) Was that really necessary? ');
              if (s.willpower >= 30) {
                text('Fuck!');
              }
            });
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>My… My throat hurts! Please, you’re too big! You’re gonna hurt me! </em>');
          }
          text(' ');
          if (s.descroll2 === 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) I can’t… I can’t take it like that. </em>');
          }
          text(' ');
        }
        text(' ');
        s.arousal -= 1;
        text(' ');
        s.likeoral -= 1;
        text(' ');
        s.oralwear += 3;
        text(' ');
      }
      text(' ');
      if (s.descroll <= 4 && s.chance <= 0) {
        s.deeptime = 0;
        s.oralstate = 2;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.willpower >= 40) {
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        if (s.descroll <= 1) {
          text(
            'The girl really tries her best at maintaining your shaft in her throat but is too inexperienced to fight the onset of nausea caused by this ordeal. She immediately ejects it with one, loud retch. ',
          );
          s.action5 = false;
          s.pic = 233;
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl immediately throws up your shaft, along with a sludge of saliva that streams down over her body. ',
          );
          s.action5 = false;
          s.pic = 233;
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl remains in position, despite a series of violent coughs, and is able hold your shaft down for now. Tears are streaming down her face and she's beset by unimaginable discomfort. ",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text('The girl overcomes an unexpected onset of nausea and manages to hold it down for now. ');
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            'The girl takes your shaft without resistance. Her body shivers, faintly, but remains in a relaxed position.',
          );
        }
        text(' ');
        if (s.descroll >= 6) {
          if (s.throatrounds === 1) {
            text('The girl takes your shaft without effort, slipping it down almost too easily.');
          } else {
            text('The girl maintains your shaft in her throat without a flinch. ');
          }
        }
        text(' ');
        if (s.descroll <= 2) {
          if (s.throatrounds >= 2 && s.tempstamina <= 29) {
            s.tempstamina += 5;
          }
          html('<br><br>');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Coughing) Fuck! Don’t shove it down so damn hard!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You… (cough) You have to be more careful! Don’t push it so hard.</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                '(Heavy panting) Fuck that was really awful… You have to be really careful when holding it down like that.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Whoa! No, fuck I couldn’t take it anymore! I need to breathe!</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>That was really… (cough), that was really uncomfortable! Fuck… (cough)</em>');
          }
          text(' ');
          if (s.descroll2 === 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Coughing and sobbing) No fucking way I’m doing this! I’m not in the mood anymore.</em>');
          }
          text(' ');
          if (t.cumaddict === true) {
            html(" <em>Just let me blow you instead. I need that cum. FAST. Don't try and deepthroat me again.</em> ");
            t.brdown = true;
            text(' ');
          }
          text(' ');
          s.deeptime = 0;
          text(' ');
          if (s.descroll2 === 6) {
            text(' ');
            s.arousal -= 2;
            text(' ');
            s.oralwear += 2;
            text(' ');
            if (t.cumaddict !== true) {
              text(' ');
              s.nooralday = true;
              text(' ');
              s.cancelact = true;
              text(' ');
            }
            text(' ');
            s.masterlove -= 1;
            text(' ');
            s.humiliation += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        s.descroll = random(1, 4);
        text(' ');
        if (s.masterlove <= 0) {
          s.descroll += 1;
        }
        text(' ');
        if (s.masterlove <= 19) {
          s.descroll += 1;
        }
        text(' ');
        if (s.masterlove >= 75) {
          s.descroll -= 2;
        }
        text(' ');
        s.pic = 233;
        text(' ');
        if (s.descroll <= 1) {
          text(
            'The girl immediately ejects your shaft along with a large slush of saliva. She looks at you with an angry glare:',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            'The girl coughs and starts to hammer your legs with furious strength, trying to pull herself away from the foreign object that occupies her throat. Then, suddenly, she throws herself backward, along with a surprisingly thick glob of saliva that smears her upper body as your cock slips out. <br>' +
              '<br>',
          );
          show(s.girlname, '$girlname');
          text(' transforms her seething anger into words a few seconds later:');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl begins to moan and cough violently. Her tear-filled glare reveals that she’s extremely upset – an indignation that’s felt when she pushes you away with surprising strength. ',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'After uttering a panicked moan, the girl resorts to the fastest way out of her choking predicament, and that is by using her teeth! ',
          );
          t.brdown = true;
          text(' ');
          s.action6 = true;
        }
        text(' ');
        if (s.action6 === false) {
          if (s.tempstamina <= 6) {
            s.tempstamina = 7;
          }
          html('<br><br>');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Coughing) No! I’ve had enough! Fuck this!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You… (cough) You’re doing it really wrong! My throat… I can’t… I can barely speak!</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Heavy panting) Fuck! No way I’m doing this. I’ve had enough.</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Fuck! I… My throat… my throat is too sore! (Coughing) I'm done!</em>");
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>That was too much! I’ve had enough!</em>');
          }
          text(' ');
          if (s.descroll2 === 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Cough) No way I’m doing this anymore!</em>');
          }
          text(' ');
          if (t.cumaddict === true) {
            html(" <em>Let me blow you instead? I need that fix. Please, don't deepthroat me again.</em> ");
          }
          text(' ');
        }
        text(' ');
        s.deeptime = 0;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.scarefactor += 1;
        text(' ');
        s.likeoral -= 2;
        text(' ');
        s.arousal -= 2;
        text(' ');
        s.oralwear += 3;
        text(' ');
        if (t.cumaddict !== true) {
          text(' ');
          s.nooralday = true;
          text(' ');
          s.cancelact = true;
          text(' ');
        }
        text(' ');
        s.action5 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.tempstamina <= 0) {
    text(' ');
    s.avatarunc = true;
    text(' ');
  } else {
    text(' ');
    s.avatarunc = false;
    text(' ');
  }
  text(' ');
  if (s.avatarunc === true) {
    html('<br><br>');
    el('strong', {}, () => {
      text('You have suffocated ');
      show(s.girlname, '$girlname');
      text('! She’s temporarily unconscious!');
    });
    text(' ');
    if (s.likesadist <= 29) {
      s.masterlove -= 2;
      s.scarefactor += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.cancelact === true && s.action6 === false) {
    html('<br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(' refuses to continue!');
    });
    text(' ');
  }
  text(' ');
  if (s.cancelact === false) {
    text(' ');
    if (s.action4 === true || s.action5 === true) {
      html('<br><br><strong>Time:</strong> ');
      show(s.deeptime, '$deeptime');
      html(' seconds.<br>');
      t.showtime = true;
      if (t.npc.deeptime === undefined) {
        text(' ');
        t.npc.deeptime = s.deeptime;
        text(' ');
      }
      if (s.deeptime > t.npc.deeptime) {
        t.npc.deeptime = s.deeptime;
      }
      html('<strong>Deepthroat record:</strong> ');
      show(t.npc.deeptime, '_npc.deeptime');
      text(' seconds. ');
    }
    text(' ');
  }
  text(' ');
  if (s.throatrounds >= 1 || s.action4 === true) {
    text(' ');
    t.deepxpchance = s.throatrounds;
    text(' ');
    t.deepxpchance -= random(1, 10);
    text(' ');
    if (t.npc.deepxp <= 2) {
      t.deepxpchance += 1;
    }
    text(' ');
    if (t.npc.deepxp <= 4) {
      t.deepxpchance += 1;
    }
    text(' ');
    if (t.npc.deepxp <= 9) {
      t.deepxpchance += 1;
    }
    text(' ');
    if (t.npc.deepxp <= 19) {
      t.deepxpchance += 1;
    }
    text(' ');
    if (t.npc.deepxp <= 39) {
      t.deepxpchance += 1;
    }
    text(' ');
    if (t.npc.deepxp >= 60) {
      t.deepxpchance -= 1;
    }
    text(' ');
    if (t.npc.deepxp >= 70) {
      t.deepxpchance -= 1;
    }
    text(' ');
    if (t.npc.deepxp >= 90) {
      t.deepxpchance -= 1;
    }
    text(' ');
    if (s.mctraitharem >= 100) {
      t.deepxpchance += 5;
    }
    text(' ');
  }
  text(' ');
  if (s.throatrounds >= 1 && t.deepxpchance >= 1 && t.npc.deepxp <= 129) {
    text(' ');
    if (t.showtime === true || t.brdown === true) {
      html('<br><br>');
    }
    text(' ');
    show(s.girlnames, '$girlnames');
    html(' <strong>Deepthroat skill (+1)</strong> has increased! ');
    t.npc.deepxp += 1;
    text(' ');
  }
}
