// Migrated from Twine passage "BondCum" (tags: nobr).
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'BondCum', tags: ['nobr'] };

export default function p_BondCum() {
  s.descroll = random(1, 5);
  s.descroll2 = random(1, 5);
  s.descroll3 = random(1, 3);
  t.ran = random(1, 10);
  if (s.event1 === true) {
    text(' ');
    t.npc.cumass += 1;
    text(' ');
    if (s.descroll === 1) {
      text('You thrust your ');
      if (s.masterfilth <= 4) {
        text('filthy');
      }
      if (s.masterfilth >= 5 && s.masterfilth <= 24) {
        text('dirty');
      }
      text(' cock deep inside her rectal cavity one more time before filling it with a ');
      if (s.load >= 2) {
        text('huge');
      }
      text(' sludge of cum.');
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        "You start to cum while still thrashing her asshole with your thrusts, causing a large amount of semen to ooze out from the girl's anus while still having your cock inside her.",
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text('You bury your cock deep inside her asshole before squirting her rectal cavity full of semen.');
    }
    text(' ');
    if (s.descroll === 4) {
      text(' You slow down your thrusts but continue to abuse ');
      show(s.girlnames, '$girlnames');
      text(
        ' ass with deep strokes that reaches parts of her intestines that have been left untouched up until now. There, in those deep hallows, your cock squirts ',
      );
      if (s.cum >= 3) {
        text('a large load');
      } else {
        text('a warm load');
      }
      text(" of semen that'll leave your slave's butt dripping with sticky goo for hours.");
    }
    text(' ');
    if (s.descroll === 5) {
      text('You grab ');
      show(s.girlname, '$girlname');
      text(' by the pussy and press her hips toward you while filling her rectal cavity with ');
      if (s.cum === 3) {
        text('a large load');
      } else {
        text('a sticky load');
      }
      text(' of semen.');
    }
    html('<br><br>');
    if (s.descroll3 === 1) {
      text(
        "A string of manly-juices and lubricants connects your cock with her ass for a couple of inches after you've pulled out.",
      );
    }
    text(' ');
    if (s.descroll3 === 2) {
      text(
        ' Her ass is still gaping after you pull out and remains open for almost ten seconds before closing in pulsating spasms. ',
      );
    }
    text(' ');
    if (s.descroll3 === 3) {
      text('Her ');
      if (s.body <= 2) {
        text('little');
      }
      text(
        ' ass remains open for a couple of seconds after you pull out, causing a string of cum to stream down over her thigh.',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.event2 === true) {
    text(' ');
    t.npc.seload += 1;
    text(' ');
    if (s.load >= 2) {
      t.npc.seload += 1;
    }
    text(' ');
    t.npc.cumpussy += 1;
    text(' ');
    if (s.descroll === 1) {
      text('You thrust your cock deep into ');
      show(s.girlnames, '$girlnames');
      text(' pussy before squirting its insides with a sticky sludge of cum.');
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        " You continue to thrust into her pussy as you’re cumming, causing gushes of semen to splatter outside, where it'll leave a sticky imprint of your desecration until she's able to wash it away. ",
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text(
        'You shoot an impressive load deep inside her pussy, which you continue to thrust as your cock slowly turns flaccid.',
      );
    }
    text(' ');
    if (s.descroll === 4) {
      text('You moan a tirade of dirty words in ');
      show(s.girlnames, '$girlnames');
      text(' ear as you cum and fill her ');
      if (s.age >= 20) {
        text('vaginal cavity');
      } else {
        text('teenage pussy');
      }
      text(' with ');
      if (s.cum === 3) {
        text('an overflowing slush of semen that streams out along the root of your shaft.');
      } else {
        text('your semen.');
      }
      html('<br><br><strong>You: </strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 === 1) {
          text("Ooww… yeah… that's a juicy cunt!");
        }
        text(' ');
        if (s.descroll2 === 2) {
          text("Mmmh… yeah…. Oww… there's nothing like cummin' in ");
          if (s.age <= 19) {
            text('a teenage');
          } else {
            text("your slave's");
          }
          text(' cunt! So fucking nice…');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text("That's it… Yeah… Owww… Take my juice, slave!");
        }
        text(' ');
        if (s.descroll2 === 4) {
          text("Oow…. Yeah… That's it, feel my cum inside you!");
        }
        text(' ');
        if (s.descroll2 === 5) {
          text('Yeeeah…. There we go… Take my cum! Feel it inside you…');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.descroll === 5) {
      text('You fill ');
      show(s.girlname, '$girlname');
      text(
        ' with several squirts of semen and continue to hold your penis inside her for over a minute before pulling out.',
      );
      s.willpower -= 1;
    }
    text(' ');
  }
  text(' ');
  if (s.event2 === true || s.event1 === true) {
    html('<br><br>');
    if (s.likesadist <= 39 && s.arousal <= -1) {
      text(' ');
      if (s.descroll2 === 1) {
        text(
          "The girl takes a breath of relief as she's thinking her ordeal is finally over. The question is, will her ",
        );
        show(t.callyou, '_callyou');
        text(' release her or continue holding her tied up like this?');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('The girl pants and ');
        if (s.bondage === 1) {
          text('hangs');
        } else {
          text('lies');
        }
        text(' completely motionless. ');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('The girl ');
        if (s.bondage === 1) {
          text('hangs');
        } else {
          text('lies');
        }
        text(" completely still, except her heaving chest that moves up and down like a blacksmith's bellow.");
      }
      text(' ');
      if (s.descroll2 === 4) {
        text('The girl continues to ');
        if (s.bondage === 1) {
          text('hang');
        } else {
          text('lie');
        }
        text(" still. She's completely expressionless.");
      }
      text(' ');
      if (s.descroll2 === 5) {
        text('The girl ');
        if (s.bondage === 1) {
          text('hangs');
        } else {
          text('lies');
        }
        text(
          " still after you’ve pulled your cock out from her. Shivers of disgrace and discomfort reveal that she’s still suffering from the ordeal you’ve put her through, however, and she's far away from feeling even the slightest form of arousal.",
        );
        s.willpower -= 1;
      }
      text(' ');
    }
    text(' ');
    if (s.likesadist <= 39 && s.arousal === 0) {
      text(' The girl hangs motionless, showing neither signs of discomfort or obvious arousal as you pull your ');
      if (s.cock >= 3) {
        text('massive');
      }
      text(' cock out of her cavity. ');
    }
    text(' ');
    if (s.likesadist >= 40 || s.arousal >= 1) {
      text(' ');
      if (s.descroll2 === 1) {
        text(
          "The girl continues to pant after you've pulled your cock out from her. She moves her hips in a suggestive way and it’s obvious that she, or at least her body, wants you to fuck her again.",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          " The girl laughs and smiles - your rough intercourse has positively affected her, and she's currently floating in a sea of ecstatic passion.",
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          "As you end the torment of your slave's body, she moans out loud and moves her hips in a suggestive way – almost pleading you to fuck her again.",
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          "You've succeeded in greatly arousing the girl, who continues to shiver from sexual lust while suggestively moving herself from side to side. ",
        );
        if (s.arousal >= 5) {
          text("She can't wait for you to stick something invasive inside her ");
          if (s.body <= 2) {
            text('teenage');
          }
          text(' body again!');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          "The girl's enjoyed herself and continues to shiver for several minutes after you've pulled out from her. Feeling your cum dripping out from her ",
        );
        if (s.pussynow === true) {
          text('vagina');
        } else {
          text('ass');
        }
        text(
          " makes the girl’s body tremble even more – it is almost as if it's begging you to stick something up her ",
        );
        if (s.pussynow === true) {
          text('pussy');
        } else {
          text('butt');
        }
        text(' again! ');
      }
      text(' ');
      s.masterlove += 1;
      text(' ');
      s.arousal += 1;
      text(' ');
      s.happiness += 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.event3 === true) {
    text(' ');
    if (s.descroll === 1) {
      text('You pull your penis out and spray a cascade of man-juice all over ');
      show(s.girlnames, '$girlnames');
      text(
        " ass and lower back. Rivulets of cum stream down between your slave's buttocks and gather in the crevasses surrounding her pussy.",
      );
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        'You manage to aim high and squirt all over the girl’s back instead of her ass. Rivulets of cum stream down and form a curtain of degradation over ',
      );
      show(s.girlnames, '$girlnames');
      text(" rear before eventually reaching her butt. She's completely soaked in cum and sweat!");
    }
    text(' ');
    if (s.descroll === 3) {
      text("You aim right in between the girl's buttocks and dump your load all over her ");
      if (s.age <= 19) {
        text('teenage');
      }
      text(' ass in ');
      if (s.cum === 3) {
        text('seven');
      } else {
        text('three');
      }
      text(' consecutive squirts. ');
      show(s.girlnames, '$girlnames');
      text(
        ' entire groin drips from cum after a couple of seconds, as most of your man-juice streams down and gathers along her thighs.',
      );
    }
    text(' ');
    if (s.descroll === 4) {
      text('You pull out your cock and squirt wildly over ');
      show(s.girlnames, '$girlnames');
      text(" entire ass and back. She pants from shock as she's completely engulfed by your load of man-juice.");
      s.willpower -= 1;
    }
    text(' ');
    if (s.descroll === 5) {
      text('You degrade ');
      show(s.girlname, '$girlname');
      text(
        ' one last time by ejecting your cum right over her ass. The sticky mess slowly streams down and eventually reach her pussy where it leaves a dried-up imprint of your heinous act. ',
      );
    }
    s.coveredsemen = true;
    html('<br><br>');
    if (s.likesadist <= 39 && s.arousal <= 1) {
      text(' ');
      if (s.descroll2 === 1) {
        text('The girl shivers as the sensation of oozing jizm spreads down over her thighs.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'The girl lets out a moan of disgust and shivers at the sensation of your semen spreading itself more and more over her delicate areas. ',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('The girl utters a moan of disgust as the cum spreads itself over her delicate areas. ');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text('The sensation of dripping cum makes the girl moan from disgust.');
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(' The girl pants and moans in disgust as the sensation of dripping cum overwhelms her completely. ');
        if (s.willpower >= 10) {
          text("She's repulsed and cannot believe you’ve disgraced her even more by finishing in such a depraved way.");
        } else {
          text(
            'However, your slave is obedient enough not to direct her aversion toward you, despite the degradation of her integrity.',
          );
        }
        s.willpower -= 1;
      }
      text(' ');
      s.masterlove -= 5;
      text(' ');
      s.happiness -= 3;
      text(' ');
      s.humiliation += 4;
      text(' ');
    }
    text(' ');
    if (s.likesadist >= 40 || s.arousal >= 2) {
      text(' ');
      if (s.descroll2 === 1) {
        text(
          "The girl lets out a moan of arousal. You've succeeded in turning her on even further with your degrading act.",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          " The girl doesn’t object or express any form of disgust. On the contrary, she seems to be content with your finish and even suggestively moves her smeared hips to give you one last show of the cavities you've just abused with your shrinking hardon. ",
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          ' The girl remains motionless as the semen continues to stream down over her body. However, she doesn’t look very disgraced, and you see those almost unnoticeable signs a woman does when she likes something - a faint moan, goosebumps, satisfied tremors, and similar expressions. ',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'A series of aroused moans reveal that your act has turned her on and that she finds your dripping cum exciting and pleasurable. ',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          'The girl shivers violently from lust as your semen smears itself out over her delicate areas. She’s obviously very aroused and finds your degrading treatment exciting. ',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.event4 === true) {
    text(' ');
    t.npc.cummouth += 1;
    text(' ');
    if (s.gagged === true) {
      text(' ');
      if (s.descroll === 1) {
        text('You’re holding the girl’s head really tight as you start to shoot your semen over her tongue.');
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "You thrust your cock a few more times against the back of the girl's throat before releasing a load of cum right over her tongue. She's forced to feel several squirts filling her mouth before you finally pull out.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "You pull your cock out with haste and force the girl's head back so that you can squirt down into her open mouth like it's a cum-bucket. It's filled with ",
        );
        if (s.cum === 3) {
          text('an unfathomable amount of man-juice');
        } else {
          text('three large loads of man-juice');
        }
        text(' and you take a moment to observe the white sludge as it gathers at the back of her tongue. ');
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          ' You ejaculate a large load over the girl’s tongue before pulling your cock out. You then bend her head up toward you and put your shaft back in so she can take those last drops of semen that still clings on to the cockhead. ',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          'You take a firm hold around the girl’s head and start squirting her pried-open mouth with a sludge of sticky semen.',
        );
      }
      text(' ');
    } else {
      text('  ');
      if (s.descroll === 1) {
        text("Without giving her any heads up, you start to fill the girl's mouth with your semen");
        if (s.cum === 3) {
          text(
            ". It's a nauseating ordeal, even for the hardiest slave, as it's more like giving her a mouth-shower due to the abnormal amount of cum you're able to produce.",
          );
        } else {
          text(
            ' in a highly degrading way, as you decide to push it an inch deeper inside right before the first squirt paints her tongue.',
          );
        }
        text('  ');
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'You grab the girl’s chin and tilt her head up before filling her mouth with cum. She has to endure five large squirts that completely drown her tongue in foul-tasting jizm.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'The girl moans and makes herself ready as your precum begins to drip out from the head of your penis. You fire the real cannon just a few seconds later by pumping several loads of foul-tasting semen right onto her tongue.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'You continue to thrust your cock in and out of the girl’s mouth while squirting it full with your foul-tasting jizm. Her tongue drowns in a pool of stickiness after a couple of seconds.',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          "A second after your precum creates that nasty salt-like taste on your slave's tongue, you grab her head really hard and start to squirt ",
        );
        if (s.cum === 3) {
          text('eight unbearable');
        } else {
          text('four large');
        }
        text(' loads of semen inside her mouth.');
      }
      text(' ');
    }
    html('<br><br>');
    if (s.arousal >= 1) {
      text(' ');
      if (s.likesadist >= 40 || s.likeoral >= 80 || t.cumaddict === true) {
        text(' ');
        if (s.descroll2 === 1) {
          show(s.girlname, '$girlname');
          text(' welcomes your load with aroused moans. She swallows it all in a couple of lustful gulps. ');
          if (t.cumaddict === true) {
            text(
              "After a couple of seconds, her body becomes limp, shivering excitedly as if she's just been hit by a denaar rush.",
            );
          }
        }
        text(' ');
        if (s.descroll2 === 2) {
          show(s.girlname, '$girlname');
          text(
            " is such a good girl – she swallows your entire load and wiggles her tongue after she's done just to make sure there are no drops of man-juice left.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            "After swallowing your load, the girl begins to move her tongue around the head of your penis just to make sure she didn't miss any drops of your man-juice.",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'The girl moans out loud from lust and willingly swallows your load. She continues to utter arousing pants for another minute, bathing in the passion left behind by your abusive actions. ',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          show(s.girlname, '$girlname');
          text(
            ' swallows your entire load with a hunger that clearly reveals her aroused state. Her body continues to shiver from sexual excitement for several minutes and your actions have made a lasting impact on her affection toward oral sex.',
          );
        }
        text(' ');
        if (t.cumaddict === true && s.gagged !== true) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("(Cum dripping from her lips) Mmmh… I'm… I'm in heaven…");
            }
            text(' ');
            if (t.ran === 2) {
              text('(Tongue moves frantically around her lips) Oh… Yes… This is so good…');
            }
            text(' ');
            if (t.ran === 3) {
              text('(Laughs to herself) Mmh… Oh… Yes…');
            }
            text(' ');
            if (t.ran === 4) {
              text('MMmh… Ooh… That was so wonderful…');
            }
            text(' ');
            if (t.ran === 5) {
              text('Ooh… Yes… I desperately needed that…');
            }
            text(' ');
            if (t.ran === 6) {
              text('Mmh… Just… Just what I needed… Thank you…');
            }
            text(' ');
            if (t.ran === 7) {
              text('Ooh… Yes… Your cum-bucket is so satisfied right now…');
            }
            text(' ');
            if (t.ran === 8) {
              text('Mmmh… Please, can I have some more cum soon? This feels so wonderful…');
            }
            text(' ');
            if (t.ran >= 9) {
              text('(Mumbles) Oh… yes… This girl feels so wonderful right now…');
            }
            text(' ');
          });
          text(' ');
          if (t.npc.hate >= 2 || t.npc.scarefactor >= 3) {
            html('<br><br><strong>Semen Addiction Effect!</strong><br>');
            if (t.npc.hate >= 2) {
              show(s.girlnames, '$girlnames');
              html(' <strong>Hate (-1)</strong> has decreased!');
              t.bel = true;
              t.npc.hate -= 1;
            }
            text(' ');
            if (t.npc.scarefactor >= 3) {
              if (t.bel === true) {
                html('<br>');
              }
              show(s.girlnames, '$girlnames');
              html(' <strong>Anger (-1)</strong> has decreased!');
              s.scarefactor -= 1;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll2 === 1) {
          show(s.girlname, '$girlname');
          text(
            " takes your load, although with a slight effort. She's clearly turned on right now but still has some difficulty managing the situation of being helplessly tied up like this.",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          show(s.girlname, '$girlname');
          text(
            ' is a good girl – she takes your load and swallows it, even if her body is shivering due to the situation of being tied up like this.',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('Even if ');
          show(s.girlname, '$girlname');
          text(
            " isn't a fully corrupted girl, she obediently takes your load and swallows it, shivering from the conflicting emotions of arousal and helplessness. ",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'The girl moans out loud and attempts to swallow your load with one gulp. She fails at first, retching and coughing, but eventually manages to take it all down.',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          show(s.girlname, '$girlname');
          text(
            " swallows your entire load, although with some effort. She's clearly aroused but still a bit unused to getting treated like this; being helplessly tied up, having to act like a simple cum-bucket. ",
          );
        }
        text(' ');
      }
      text('  ');
      include('Swallow');
      text(' ');
      if (s.masterlove <= 74) {
        s.masterlove += 1;
        html('<br><br>Her <strong>Affection (+1)</strong> toward you has increased!');
      }
      text(' ');
      if (s.likeoral <= 118) {
        s.likeoral += 2;
        html('<br><br>Her <strong>Disposition (+2)</strong> toward oral sex has increased!');
      }
      text(' ');
    }
    text('  ');
    if (s.arousal <= 0) {
      text(' ');
      if (s.descroll2 === 1) {
        text(
          "The girl retches from discomfort and disgusted agony. She ejects most of your cum with spasmodic coughs and begins to sob due to the terrible predicament that's made her your prisoner. ",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('You make ');
        show(s.girlname, '$girlname');
        text(
          " go through a hell of disgust. She retches terribly when the cum begins to eat into her taste buds and stream down over her chin. The girl's face is a complete mess, smeared in sweat, tears, and sticky manjuice that reeks of foulness.",
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        show(s.girlname, '$girlname');
        text(
          ' coughs and moans in response to the extreme disgust you’re exposing her to, which has destroyed her feelings for oral sex. ',
        );
        s.likeoral -= 4;
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          "The girl moans and cries from agony and disgust. Her mouth becomes a slimy cum-dripping mess as her tongue tries to eject most of the salty sludge you've dumped there.",
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        show(s.girlname, '$girlname');
        text(' begins to shiver violently as the sensation of having her tongue bathe in ');
        if (s.masterage >= 46) {
          text('an old man’s');
        }
        text(
          " cum becomes more and more unbearable. Waves of cramps run through her abdomen as she retches and tries to eject the sludge you've left in her mouth.",
        );
      }
      text(' ');
      t.onlyhalf = true;
      text('  ');
      include('Swallow');
      text(' ');
      s.willpower -= 1;
      text(' ');
      s.masterlove -= 8;
      text(' ');
      s.happiness -= 8;
      text(' ');
      s.likeoral -= 5;
      text(' ');
      s.humiliation += 2;
      text(' ');
    }
    text('  ');
    if (s.oralxp <= 119 && s.girlid !== 16) {
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>Oral skill (+1)</strong> has increased! ');
      s.oralxp += 1;
      text(' ');
    }
    text(' ');
    if (s.girlid === 16) {
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>Oral skill (+1)</strong> has increased! ');
      s.oralxp += 1;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.event4b === true) {
    text(' ');
    t.npc.cumthroat += 1;
    text(' ');
    if (s.descroll === 1) {
      text(
        'You’re firmly holding around the girl’s head as you shoot your semen down her throat. You let it pump out ',
      );
      if (s.cum === 3) {
        text('nine');
      } else {
        text('four');
      }
      text(' massive load of cum straight into her stomach before pulling out.');
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        'You thrust your cock all the way past the oral ring and let it encircle the root of your shaft as you dump ',
      );
      if (s.cum === 3) {
        text('nine');
      } else {
        text('four');
      }
      text(' loads of semen straight down ');
      show(s.girlnames, '$girlnames');
      text(' throat.');
    }
    text(' ');
    if (s.descroll === 3) {
      text('You force your cock down ');
      show(s.girlnames, '$girlnames');
      text(
        ' throat as you feel the precum tunneling up through your shaft. There, securely lodged like a sword in its sheath, you let it drop ',
      );
      if (s.cum === 3) {
        text('an unfathomable amount of semen that completely fills');
      } else {
        text('four large loads of semen that completely fill');
      }
      text(" your slave's esophagus.");
    }
    text(' ');
    if (s.descroll === 4) {
      text(
        "Your cock slides down the girl's throat with one firm push and doesn’t stop until your ball-sack slaps against her chin with an audible smack. ",
      );
      show(s.girlnames, '$girlnames');
      text(' entire face feels your genitals throb as they dump ');
      if (s.load === 3) {
        text('a large amount of');
      } else {
        text('a sludge of hot');
      }
      text(' semen straight down to her stomach. ');
    }
    text(' ');
    if (s.descroll === 5) {
      text(
        "Feeling secured by the oral gag, you thrust your cock all the way down the girl's throat and begin to pump her stomach ",
      );
      if (s.load >= 2) {
        text('full');
      }
      text(
        ' with semen. After her esophagus has milked the last drops of cum from your cockhead, you let your shaft remain in her throat for an additional twenty seconds.',
      );
    }
    html('<br><br>');
    if (s.descroll2 === 1) {
      text(
        'The girl almost retches her guts out from the ordeal and continues to cough for almost a minute after you’ve pulled out your shaft.',
      );
    }
    text(' ');
    if (s.descroll2 === 2) {
      text(
        "The girl moans out loud from the suffocating experience after you've pulled your cock out. Her open mouth looks like a slimy hole, stringed with cum and saliva.",
      );
    }
    text(' ');
    if (s.descroll2 === 3) {
      text(
        'It feels like forever, but you eventually pull it out from her gullet, leaving the girl panting and coughing from the unnatural experience of having something ',
      );
      if (s.cock >= 3) {
        text('so grotesque');
      }
      text(
        ' lodged down her throat. Thick strings of cum and saliva stream down from her wide-open mouth and she continues to cough for almost a minute.',
      );
    }
    text(' ');
    if (s.descroll2 === 4) {
      text('Your act has almost incapacitated the girl physically');
      if (s.arousal >= 1) {
        text(
          ', but not mentally, as something inside her seems to have enjoyed the suffocating experience, despite its near-death conclusion',
        );
      } else {
        text(' and mentally due to its near-death conclusion');
      }
      text(
        ". Currently, she can't find a grip on reality and reacts instinctively by retching, coughing up dollops of semen and spit that stayed behind in her throat. ",
      );
    }
    text(' ');
    if (s.descroll2 === 5) {
      text(
        'The girl moans tirelessly as she tries to regain her grip on reality. Your abrupt conclusion almost suffocated ',
      );
      show(s.girlname, '$girlname');
      text(' who needs at least a minute to regain full consciousness.');
    }
    text(' ');
    s.willpower -= 1;
    text(' ');
    if (s.likesadist <= 35) {
      s.masterlove -= 10;
      s.scarefactor += 2;
    } else {
      s.masterlove -= 2;
    }
    text(' ');
    s.happiness -= 10;
    text(' ');
    s.likeoral -= 5;
    text(' ');
    include('Swallow');
    text(' ');
    if (t.npc.deepxp <= 119) {
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>Deepthroat skill (+1)</strong> has increased! ');
      t.npc.deepxp += 1;
      text(' ');
    }
    text(' ');
    s.humiliation += 4;
    text(' ');
  }
  text(' ');
  if (s.event5 === true) {
    text(' ');
    t.npc.cumface += 1;
    text(' ');
    if (s.descroll === 1) {
      text('You pull your cock out from her mouth and coat ');
      show(s.girlnames, '$girlnames');
      text(' face with hot gushes of semen.');
    }
    text(' ');
    if (s.descroll === 2) {
      text('You pull your cock out right in time to squirt ');
      show(s.girlnames, '$girlnames');
      text(
        ' face full with cum. A curtain of semen streams down her chins and leaves long strings of white goo over her breasts and belly.',
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text('You manage to pull out your cock right in time to degrade ');
      show(s.girlname, '$girlname');
      text(' by splashing large amounts of semen right in her surprised face.');
    }
    text(' ');
    if (s.descroll === 4) {
      text('You pull your throbbing cock out and work it with your hand for a few seconds before painting ');
      show(s.girlnames, '$girlnames');
      text(' face full with semen.');
    }
    text(' ');
    if (s.descroll === 5) {
      show(s.girlname, '$girlname');
      text(
        ' frowns from the bitter taste of precum as your ejaculation becomes imminent. She’s surprised when you suddenly pull your cock out and ejaculate right onto her face instead.',
      );
    }
    html('<br><br>');
    if (s.likesadist >= 40) {
      text(' ');
      if (s.descroll2 === 1) {
        text(
          "But the girl enjoys your degrading treatment of her and even tries to catch the drops of cum that's still lingers in her face. You've done exactly what she wanted you to do. ",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text("However, your slave enjoys what you're doing and smiles as your jizm smears her face.");
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'However, the girl greets your degradation with suggestive arousal and tries her best to catch every drop of your hot man-juice with her tongue. This is the kind of deplorable treatment ',
        );
        show(s.girlname, '$girlname');
        text(' likes!');
      }
      text(' ');
      if (s.descroll2 >= 4) {
        text(
          " However, there's not even a hint of discomfort or unhappiness in your slave. On the contrary, this is what she wants, and her hungry tongue moves over her face in an attempt to catch the remaining drops of man-juice. ",
        );
        s.likeoral += 1;
        text(' ');
      }
      text(' ');
      s.arousal += 1;
      text(' ');
      s.humiliation += 1;
      text(' ');
      if (s.masterlove <= 39) {
        s.masterlove += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.likesadist <= 39 && s.willpower <= 39) {
      text(' ');
      if (s.descroll2 <= 3) {
        text('The girl gasps from shock and finds your action heinous and degrading. ');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'The girl cries out in shock and disgrace as the cum drills itself into her skin. Over 30 seconds pass before she regains control over her coughs and moans, but you leave her feeling even more miserable than before.',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          'Your conclusion makes the girl extremely disgusted and she moans from discomfort and revulsion for over five minutes before going silent.',
        );
        s.willpower -= 1;
      }
      text(' ');
      s.masterlove -= 8;
      text(' ');
      s.happiness -= 3;
      text(' ');
      s.likeoral -= 5;
      text(' ');
      s.humiliation += 3;
      text(' ');
    }
    text(' ');
    if (s.likesadist <= 39 && s.willpower >= 40) {
      text(' ');
      if (s.descroll2 <= 3) {
        text(
          'The girl moans out in shock and anger – your action was obviously more of an ordeal than the kinky experience you’d hoped it would be. ',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          "The girl yells out in anger as the semen streams down her cheeks in a display of utter degradation. You've disgraced her completely and she's having trouble calming her body down as it's rocked by seething fury – directed toward you.",
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          " The girl shouts out in agony as your cum-shower covers her eyes and cheeks and finds its way into her mouth. She lets out a tirade of moans and angry yells after you've finished splashing her, and she'll probably continue spitting out her fury toward you for the remainder of this session. ",
        );
        s.willpower -= 1;
      }
      text(' ');
      if (s.descroll2 <= 3) {
        html('<br><br>');
        if (s.gagged === false) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Gaaah! What the hell are you doing? This is so disgusting! You fucking maniac!</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Gaah! Are you fucking insane? You fucking asshole! This is not okay!</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) Eeew, what the hell did you just do? You’re insane! Fucking lunatic!</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>What the hell? Untie me! Fucking untie me, right now!</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You’re insane! You sick pervert! Untie me! This is over, you hear?</em>');
          }
          text(' ');
        }
        text(' ');
        if (s.gagged === true) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmmmpf! Fu….</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>OOoougggh… Mmmhf!</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fuu… Ouuu…. Mhhhf---!</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Y…. ouuuf…. Fuu…</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmmhp! Guuu… Gull… Fu…</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll <= 2) {
        s.willpower -= 1;
      }
      text(' ');
      s.masterlove -= 10;
      text(' ');
      s.happiness -= 5;
      text(' ');
      s.likeoral -= 5;
      text(' ');
      s.humiliation += 3;
      text(' ');
    }
    text(' ');
    s.coveredsemen = true;
    text(' ');
  }
  s.hascummed = true;
  s.cumbuild = 0;
}
