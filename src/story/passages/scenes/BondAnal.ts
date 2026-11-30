// Migrated from Twine passage "BondAnal" (tags: nobr).
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'BondAnal', tags: ['nobr'] };

export default function p_BondAnal() {
  s.descroll = random(1, 5);
  s.descrolle = random(1, 5);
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
  if (s.likeanal >= 50) {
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
    s.chance += 5;
  }
  text(' ');
  if (s.likesadist >= 35) {
    s.chance += 18;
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
  if (s.girlid === 54) {
    s.chance -= 40;
  }
  text(' ');
  if (t.npc.traitpure >= 75) {
    s.chance -= 15;
  }
  text(' ');
  if (s.traitfem >= 90 && s.willpower >= 40 && s.likesadist <= 39) {
    s.chance -= 20;
  }
  text(' ');
  if (s.traitvanilla >= 1 && s.arousal <= 5) {
    s.chance -= 10;
  }
  text(' ');
  if (s.traitvanilla >= 1) {
    s.chance -= 10;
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
  include('Mods');
  text(' ');
  if (s.fuckskill <= 39 && s.skillroll <= 7) {
    s.fuckskill += 1;
  }
  text(' ');
  if (s.action1 === true) {
    text(' ');
    s.descroll3 = random(1, 7);
    text(' ');
    if (s.descroll3 >= 6) {
      s.analwear += 1;
    }
    text(' ');
    if (s.cock >= 3 && s.descroll3 >= 5) {
      s.analwear += 1;
    }
    text(' ');
    if (s.cock >= 4 && s.descroll3 >= 6) {
      s.analwear += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.action2 === true) {
    text(' ');
    s.descroll3 = random(3, 10);
    text(' ');
    s.analwear += 1;
    text(' ');
    if (t.bres <= 2) {
      s.analwear += 1;
    }
    text(' ');
    if (t.bres <= 3) {
      s.analwear += 1;
    }
    text(' ');
    if (t.bres >= 6) {
      s.analwear -= 1;
    }
    text(' ');
    if (t.npc.traitbrat >= 51 && t.npc.traitsub >= 50) {
      s.chance += 25;
    }
    text(' ');
    if (s.skillroll <= 10 && s.analxp <= 15) {
      s.analxp += 1;
    }
    text(' ');
    if (s.descroll3 >= 9) {
      s.pain += 1;
    }
    text(' ');
    if (s.body <= 2) {
      s.analwear += 1;
    }
    text(' ');
    if (s.body === 1 && s.analxp <= 39) {
      s.analwear += 1;
      s.pain += 1;
    }
    text(' ');
    if (s.cock >= 3) {
      s.analwear += 1;
      s.pain += 1;
    }
    text(' ');
    if (s.cock >= 4 && s.descroll3 >= 6) {
      s.analwear += 1;
    }
    text(' ');
    if (s.cock >= 4 && s.body <= 2) {
      s.analwear += 1;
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
      s.arousal += 1;
      text(' ');
      s.descroll2 += 1;
      text(' ');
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
    if (s.humiliation <= 10 && s.likesadist <= 29) {
      s.humiliation += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.chance <= 0) {
    s.descroll2 -= 1;
    if (s.humiliation <= 10 && s.likesadist <= 29 && s.descroll2 === 1) {
      s.humiliation += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.descroll3 === 1) {
    text('You fuck ');
    show(s.girlnames, '$girlnames');
    text(
      " ass with a tenderness that intends to cause an emotional arousal for the both of you. Occasionally, you slow down, press yourself against her body and let your cock rest inside her while you smell and kiss the girl's neck. ",
    );
  }
  text(' ');
  if (s.descroll3 === 2) {
    text('You continue to fuck ');
    show(s.girlnames, '$girlnames');
    text(
      ' ass with long, painstaking thrusts. The girl’s tight anus stimulates your entire shaft and you greatly enjoy when her buttocks shudder as your hip claps against them. ',
    );
  }
  text(' ');
  if (s.descroll3 === 3) {
    text(' You’re fucking ');
    show(s.girlname, '$girlname');
    text(
      ' with deep, mechanical thrusts intent on primarily satisfying yourself. Getting your slave aroused would only be a bonus. ',
    );
  }
  text(' ');
  if (s.descroll3 === 4) {
    text(' You’re moving your cock in and out from ');
    show(s.girlnames, '$girlnames');
    text(
      " ass with deep thrusts but pull yourself out before every push - just to let the girl's sphincter stimulate your cockhead each time you force yourself back inside her.  ",
    );
  }
  text(' ');
  if (s.descroll3 === 5) {
    text('You continue to ass-fuck ');
    show(s.girlname, '$girlname');
    text(
      ' with rough, excruciating thrusts. The force of impact causes her head to jerk every time your hips slap against her buttocks, causing your tied-up slave to flail back and forth from the overly powerful hits you land on her. ',
    );
  }
  text(' ');
  if (s.descroll3 === 6) {
    text('Your savage thrusts hammer ');
    show(s.girlnames, '$girlnames');
    text(
      " ass with a callous and selfish hunger, causing her body to twitch from side to side. It’s almost like hitting a drum. Her cramping anus produces an extremely arousing sensation, however, and you're drawn toward an almost premature ejaculation several times.",
    );
  }
  text(' ');
  if (s.descroll3 === 7) {
    text("You're holding ");
    show(s.girlname, '$girlname');
    text(' firmly around her waist as you continue hammering her relentlessly with your ass-raping thrusts. ');
    if (s.body === 1) {
      text("You're not showing the slightest regard to the fact that ");
      show(s.girlnames, '$girlnames');
      text(" a young girl that's probably not experienced enough to take cock in such a savage way.");
    }
    html(' You further infuse the nastiness by saying: <br><br>');
    if (s.age >= 20) {
      text(' ');
      if (s.descroll === 1) {
        html(
          '<strong>You:</strong> <em>' +
            "I think you like this! I think you like being my little whore! I'm gonna fuck you really deep.</em>",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          "<strong>'You:</strong> <em>" + "I'm gonna fuck this ass for hours! And I'm gonna teach you to like it…</em>",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          '<strong>You:</strong> <em>' +
            'Ooh… your ass is sooo sweet. So tight! I’m gonna fuck it hard. I’m gonna fuck it all day!</em>',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        html('<strong>You:</strong> <em>You like your master’s cock up your ass? I think you do! Yeaah…</em>');
      }
      text(' ');
      if (s.descroll === 5) {
        html(
          '<strong>You:</strong> <em>' +
            'Come on, stick your ass out better. I wanna take this little butt deeper! Come on!</em>',
        );
      }
      text(' ');
    } else {
      text(' ');
      if (s.descroll === 1) {
        html(
          '<strong>You:</strong> <em>' +
            "Young teens are really fuckin' tight! I love this ass! I'm gonna plow it all day!</em>",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        html("<strong>You:</strong> <em>You're so sweet…. Fuuck…. I just love eating teenage ass!</em>");
      }
      text(' ');
      if (s.descroll === 3) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          if (s.masterage >= 40) {
            text('You like it when your daddy fucks you? You like getting fucked by an older man?');
          } else {
            text("Oohh… There's nothing better than fucking a tight, teenage ass…");
          }
        });
      }
      text(' ');
      if (s.descroll === 4) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text(
            "You're so fucking tight, I can barely fit inside! I'm gonna fuck this sweet teenage butt all fuckin' day! ",
          );
          if (s.masterage >= 40) {
            text("You like feeling an old man's cock inside your ass? I think you do!");
          }
        });
      }
      text(' ');
      if (s.descroll === 5) {
        html(
          '<strong>You:</strong> <em>' +
            "Your young little ass deserves this! Goin' around all day lookin' so fucking hot. It needs a good butt-fuck every now and then!</em>",
        );
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.descroll3 === 8) {
    text('You continue to fuck ');
    show(s.girlnames, '$girlnames');
    text(
      ' ass with rough, savage thrusts that go all the way inside and all the way out, causing her rectal cavity to become expanded in a highly unnatural way.',
    );
  }
  text(' ');
  if (s.descroll3 === 9) {
    text('The scene that unfolds is nothing else but a display of lustful savagery as you pound ');
    show(s.girlnames, '$girlnames');
    text(' butt with hard thrusts that shake her body senseless and make her go limp from exhaustion.');
  }
  text(' ');
  if (s.descroll3 === 10) {
    text('You continue to fuck ');
    show(s.girlname, '$girlname');
    text(
      ' anally with uncontrolled, lustful thrusts that pound the girl dizzy as you throw her body from side to side during the rough and degrading act, which goes on for almost ten minutes without losing its pace.',
    );
  }
  html('<br><br>');
  if (s.arousal <= -8) {
    text(' ');
    if (s.descroll2 <= 1) {
      text(
        'The girl moans out loud and you feel her entire body trembling in response to your thrusts - her sphincter moving in pulsating waves as it tries to embrace your cock. ',
      );
      s.fuckcount -= 1;
      text(' ');
      s.arousal -= 1;
      text(' ');
      if (s.descroll <= 2) {
        s.willpower -= 1;
      }
    }
    text(' ');
    if (s.descroll2 === 2) {
      text("The girl's experiencing a moment of utter helplessness, ");
      if (s.cock >= 2) {
        text('greatly enhanced by the massiveness of your manhood');
      } else {
        text("unable to handle the depths of depravity you're forcing her through");
      }
      text(
        ". She's holding her eyes tightly shut and moans out loud each time your ball-sack slaps against her pussy. ",
      );
      show(s.girlnames, '$girlnames');
      text(' also moving from side to side in a (fruitless) effort to eject your penis from her hurting sphincter. ');
    }
    text(' ');
    if (s.descroll2 === 3) {
      text(
        "The girl's stuck in a world of pain, feeling not even a hint of sexual self-gratification. She trembles constantly and cries out each time you bury your penis inside her. Violent twitches and fruitless attempts at pulling away from her bondage make the ordeal extra exhausting for the both of you. ",
      );
      s.tempstamina -= 1;
      text('  ');
    }
    text(' ');
    if (s.descroll2 >= 4) {
      text(
        'The girl is disgusted and yelps out in helpless disgrace as you continue fucking her body. You enter into a more mechanical thrusting after a couple of minutes, though, which offers a short break for ',
      );
      show(s.girlname, '$girlname');
      text(' and makes her predicament a bit less painful. ');
    }
    text(' ');
    s.sadistevent = 0;
    text(' ');
    s.masterlove -= 3;
    text(' ');
    s.analwear += 2;
    text(' ');
    s.likeanal -= 4;
    text(' ');
    if (t.npc.traitjaded <= 49) {
      s.happiness -= 2;
    } else {
      s.happiness -= 1;
    }
    text(' ');
  }
  text(' ');
  if (s.arousal >= -7 && s.arousal <= -4) {
    text(' ');
    if (s.descroll2 <= 1) {
      text('The girl cries out in agony and tries to absorb the worst of the pain by wiggling her ');
      if (s.age <= 18) {
        text('little');
      }
      html(
        ' butt frantically from side to side. She transforms her physical resistance into pleading yelps and sobs after a couple of minutes, trying to make you stop out of pity instead. <br>' +
          '<br>',
      );
      if (s.skillroll >= 50) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.gagged === false) {
            text(' ');
            if (s.willpower <= 39) {
              text(' ');
              if (s.descroll === 1) {
                text("Please, I can't take this! I beg you! Release me!");
              }
              text(' ');
              if (s.descroll === 2) {
                text('It hurts! Not too rough! I beg you! ');
                if (s.cock >= 2 && s.analxp <= 30) {
                  text("You're too big!");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 3) {
                text('Please, ');
                show(s.callname, '$callname');
                text(", I'll be a good girl! I beg you… stop fucking me… It hurts! ");
                if (s.descroll2 === 1) {
                  s.willpower -= 1;
                }
                text(' ');
                if (s.cock >= 2 && s.analxp <= 30) {
                  text("You're too big!");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 4) {
                text('Aww… Please, stop!');
              }
              text(' ');
              if (s.descroll === 5) {
                text('Ouch… No more, please. ');
                if (s.cock >= 3 && s.analxp <= 79) {
                  text("You're… You're too big for me.");
                }
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll === 1) {
                text("Stop! Right now, I don't want you to fuck me anymore. ");
              }
              text(' ');
              if (s.descroll === 2) {
                text('Noooo! Please, stop this right now!');
              }
              text(' ');
              if (s.descroll === 3) {
                text('What are you doing to me? This is insane! Please, it hurts!');
              }
              text(' ');
              if (s.descroll === 4) {
                text('Fuuuck! Stooop!');
              }
              text(' ');
              if (s.descroll === 5) {
                text('Nooo! I don’t wanna do this! Untie me now! It hurts!');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll === 1) {
              text('MMmhf… Pl… leeas… MMh…');
            }
            text(' ');
            if (s.descroll === 2) {
              text('Hmmfff… Pl….');
            }
            text(' ');
            if (s.descroll === 3) {
              text('Ouhh… Mmhhf… Nn…');
            }
            text(' ');
            if (s.descroll === 4) {
              text('Nn…. Pl… Ohmmm…');
            }
            text(' ');
            if (s.descroll === 5) {
              text('Uwwhh… Mmhhf…');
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
    if (s.descroll2 === 2) {
      text(
        'The girl is in obvious pain and extreme discomfort. She moans out loud each time your ball-sack slaps against her pussy and you have to press her waist against you in order to hold her in place.',
      );
    }
    text(' ');
    if (s.descroll2 === 3) {
      text(
        "The girl's sobbing quietly and twitches each time your cock goes too far inside her. She utters halfway through your abuse: ",
      );
    }
    text(' ');
    if (s.descroll2 >= 4) {
      text('The girl squeezes her eyes shut and tries to mentally move away from her current degrading situation. ');
      show(s.girlnames, '$girlnames');
      text(
        ' stiff body reveals that she’s really uncomfortable – it’s like you’re fucking a dead fish. Something makes her predicament a bit less painful after a couple of minutes, however – be it either your hand stroking her pussy, your deep, stimulating motions or the girl’s acceptance of her defenseless state. ',
      );
      s.likesadist += 1;
      text(' ');
    }
    text(' ');
    if (s.descroll2 === 3) {
      html('<br><br>');
      if (s.gagged === false) {
        text(' ');
        if (s.willpower <= 39) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Sobbing) Please, please ');
              show(s.callname, '$callname');
              text(' just let me go! It hurts too much! ');
              if (s.body === 1) {
                text("I'm really too young for this!");
              }
            });
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Nooo, please! Please let me go! My ass burns!</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>It hurts so much! Please, let me go!</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I beg you! It hurts! My ass will tear apart!</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Please, please take it slower!</em>');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) Let me go you fucking pervert! Fuck this! AAoooouch! </em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Nooo, my ass burns! Let me go! Now!</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ahhh… Nooo! It fucking hurts! LET ME GO!</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fuck, please, fuck just stop! It fucking hurts!</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Nooo! My ass burns! It burns! It BURNS!</em>');
          }
          text(' ');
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
          html(' <em>Mmmhhff! (Sobbing)</em>');
        }
        text(' ');
        if (s.descroll === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Nnn…. Pll….. (sobbing)</em>');
        }
        text(' ');
        if (s.descroll === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ooommmmh…. Nooooo… Plll….</em>');
        }
        text(' ');
        if (s.descroll === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>S….. St….. N…. Pl…</em>');
        }
        text(' ');
        if (s.descroll === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Sobbing) Mmmmmgh! Mmmfh!</em>');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.masterlove -= 2;
    text(' ');
    s.analwear += 1;
    text(' ');
    s.likeanal -= 3;
    text(' ');
    if (t.npc.traitjaded <= 49) {
      s.happiness -= 2;
    } else {
      s.happiness -= 1;
    }
    text(' ');
  }
  text(' ');
  if (s.arousal >= -3 && s.arousal <= -1) {
    text(' ');
    if (s.descroll2 <= 1) {
      text(
        ' After a minute or two of mechanical and unresponsive fucking, the girl cries out in pain as you almost rupture her sphincter with a push angled toward a sensitive area. The cry turns into a panicked rope-pulling, sobs of agony, and a short and fruitless attempt at breaking free from her bondage.',
      );
    }
    text(' ');
    if (s.descroll2 === 2) {
      text(
        ' The girl is motionless. She’s just squeezing her eyes shut and tries to clench her legs together, attempting to ease some of the pain from your thrusts.',
      );
    }
    text(' ');
    if (s.descroll2 === 3) {
      text(
        'During several fruitless attempts, the girl tries to turn her body away in response to your deeply degrading abuse. She’s mostly motionless and silent, however, but you notice small objections when it becomes too uncomfortable for her – a cry, a moan or a shriek of pain.',
      );
    }
    text(' ');
    if (s.descroll2 >= 4) {
      text('The girl ');
      if (s.bondage === 1) {
        text('stands');
      } else {
        text('lies');
      }
      text(
        " stiff and silent. She’s probably not liking her current predicament but you notice there's a battle going on inside her – parts of ",
      );
      show(s.girlname, '$girlname');
      text(" seem to actually appreciate what you're doing to her. ");
    }
    text(' ');
    s.sadistevent = 0;
    text(' ');
    s.masterlove -= 1;
    text(' ');
    s.analwear += 1;
    text(' ');
    s.likeanal -= 2;
    text(' ');
    if (t.npc.traitjaded <= 49) {
      s.happiness -= 1;
    }
    text(' ');
  }
  text(' ');
  if (s.arousal === 0) {
    text(' ');
    if (s.descroll2 <= 1) {
      text('The girl occasionally pants and moans but ');
      if (s.bondage === 1) {
        text('stands');
      } else {
        text('lies');
      }
      text(
        ' mostly stiff and unresponsive. Unfortunately, a sharp pain embeds itself from her sphincter to the rest of her body as you slam your cock in a wrongly angled way. ',
      );
    }
    text(' ');
    if (s.descroll2 === 2) {
      text('The girl ');
      if (s.bondage === 1) {
        text('stands');
      } else {
        text('lies');
      }
      text(
        ' totally unresponsive and fixed in her bound position. She’s holding her eyes closed but doesn’t seem overly uncomfortable with how things are right now. ',
      );
    }
    text(' ');
    if (s.descroll2 === 3) {
      text('The girl ');
      if (s.bondage === 1) {
        text('stands');
      } else {
        text('lies');
      }
      text(
        " motionless and unresponsive. She pulls her head back occasionally, enabling you to smell her delicate neck, and you judge that she doesn’t seem very uneasy or uncomfortable – although it's hard to tell what's going on inside her head right now.",
      );
    }
    text(' ');
    if (s.descroll2 >= 4) {
      text(
        'The girl remains mostly unresponsive but follows your thrusting with her hips in an attempt to get a good rhythm going. Judging from her relaxed sphincter, you’re currently working up a small but tangible arousal in ',
      );
      show(s.girlname, '$girlname');
      text('.');
    }
    text(' ');
  }
  text(' ');
  if (s.arousal >= 1 && s.arousal <= 3) {
    text(' ');
    if (s.descroll2 <= 1) {
      text("The girl is seemingly aroused and enjoys the anal sex she's having with you. But suddenly, ");
      show(s.girlname, '$girlname');
      text(
        ' twitches as a partial rupture causes her anus to burn from pain. Her body stiffens completely and you have to soften your thrusts if she’s to be relieved from the uncomfortable sensation spreading in her body.',
      );
    }
    text(' ');
    if (s.descroll2 === 2) {
      text(
        'The girl moans from arousal and lust as you go in and out of her rectal cavity. She’s sticking her ass out and tugging at her ropes in an attempt to dance her body suggestively for you.  ',
      );
    }
    text(' ');
    if (s.descroll2 === 3) {
      text(
        "The girl obviously enjoys herself and move her buttocks in an attempt to fuck you back as you pivot your shaft in and out of her. Sweat streams down her back and she's moaning out loud from the arousal you've managed to infuse her with.",
      );
    }
    text(' ');
    if (s.descroll2 >= 4) {
      text(
        "The girl moves her body suggestively, despite being tied up and forced into a fixed position. You're building a stronger and stronger feeling of arousal with every push that you land inside her and ",
      );
      show(s.girlnames, '$girlnames');
      text(
        ' squeezing sphincter also catapults you into a higher plane of sexual ecstasy for each minute that passes. ',
      );
    }
    text(' ');
    t.hateex = true;
    text(' ');
    s.likeanal += 1;
    text(' ');
  }
  text(' ');
  if (s.arousal >= 4 && s.arousal <= 7) {
    text(' ');
    if (s.descroll2 <= 1) {
      text(
        "The girl is swept along in a wave of arousal as you continue to fuck her anally. She’s moving her body in unison with yours and really enjoys her defenseless situation where she's dominated by her master. A few misplaced thrusts cause her delicate anus to burn in pain and unfortunately pull her away from the ecstatic sensation.",
      );
    }
    text(' ');
    if (s.descroll2 === 2) {
      text(
        'The two of you get caught in a surge of sexual ecstasy for a couple of minutes. The anal abuse becomes a sweaty and moaning dream of eroticism that drives you closer and closer to an ascending climax. ',
      );
    }
    text(' ');
    if (s.descroll2 === 3) {
      text('The girl moans out loud, caught in a swirl of lust and sexual arousal');
      if (s.body === 1) {
        text(" that's a very uncommon state for a young teenager like ");
        show(s.girlname, '$girlname');
      }
      text(
        '. You’re bringing her further and further into the chambers of forbidden bondage pleasure each time you ram her anus with your hardon. ',
      );
    }
    text(' ');
    if (s.descroll2 >= 4) {
      text(
        " Loud shrieks of pure ecstasy, trembling sensations of arousal, and a squirming body tell you that ecstatic lust now completely dominates the girl. Her arms shiver as they pull the ropes with full strength, and holding the girl’s body in place is like gripping a red iron that's hot from carnal euphoria. ",
      );
    }
    text(' ');
    t.hateex = true;
    text(' ');
    s.happiness += 1;
    text(' ');
    s.analwear += 1;
    text(' ');
    s.likeanal += 1;
    text(' ');
    s.sadistevent += 1;
    text(' ');
  }
  text(' ');
  if (s.arousal >= 8) {
    text(' ');
    if (s.descroll2 <= 1) {
      text(
        'The girl continues her ecstasy as you push your shaft in and out from her rectal cavity. Sometimes, you do it a little bit too hard – causing the girl scream out in sexual pain, but she’s still involved with your intercourse and expresses blissful arousal. ',
      );
    }
    text(' ');
    if (s.descroll2 === 2) {
      text(
        'The girl moves her naked body like a curling snake, eating away at your penis as it goes in and out from her ',
      );
      if (s.body <= 2) {
        text('tight');
      }
      text(
        ' anus. She occasionally tries to break away from the ropes – not from discomfort or pain, but so that she can use her hands to spread her buttocks wider apart. She’s obviously extremely aroused and expresses her lust in a constant tirade of moans and cries that increase in volume each time you bury the fullness of your shaft inside her.',
      );
    }
    text(' ');
    if (s.descroll2 === 3) {
      text(
        'The girl shivers from pure, sexual ecstasy. You’re feeling her entire ass trembling from arousal and she really enjoys getting her buttocks pounded while bound like this.  ',
      );
      if (s.descroll3 === 7 && s.descroll === 4) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Yes I do! Yes I DO! Please, fuck me harder! Please ');
          show(s.callname, '$callname');
          text('!');
        });
        text(' ');
        s.likeanal += 3;
        s.masterlove += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.descroll2 >= 4) {
      text('The girl has ascended to a higher plane of carnal ecstasy. ');
      show(s.girlnames, '$girlnames');
      text(
        ' eyes are shut tight and her body moves in waves of aroused shivers as your penis penetrates her anus over and over again. She utters a constant moan, almost like a stuck record, obviously mesmerized by the sexual bliss you’ve guided her into.',
      );
      s.masterlove += 1;
      text(' ');
    }
    text(' ');
    s.masterlove += 1;
    text(' ');
    s.happiness += 2;
    text(' ');
    s.analwear += 1;
    text(' ');
    s.likeanal += 3;
    text(' ');
    s.sadistevent += 1;
    text(' ');
    t.hateex = true;
    text(' ');
  }
  text(' ');
  if (s.descroll2 >= 2 && t.hateex === true && (t.npc.hate >= 2 || s.scarefactor >= 4)) {
    html('<br><br>');
    if (s.descrolle === 1) {
      text(
        "The fact that she currently hates your guts adds a layer of conflicting emotions to the entire ordeal - she's clearly enjoying being fucked right now, even if the hatred seeps through her thoughts like venom.",
      );
    }
    text(' ');
    if (s.descrolle === 2) {
      text(
        "Despite the burning hatred she feels toward you, she can't deny the excitement creeping into her chest as you continue to fuck her, the conflicting emotions almost painful to watch.",
      );
    }
    text(' ');
    if (s.descrolle === 3) {
      text(
        'Every smile she gives you feels strained by the hatred simmering underneath, but even that bitterness fails to stop her from visibly enjoying getting fucked right now.',
      );
    }
    text(' ');
    if (s.descrolle === 4) {
      text(
        'The ordeal becomes strangely intoxicating due to the hatred she carries for you, each affectionate gesture met with equal parts disgust and reluctant enjoyment as you continue to ram her.',
      );
    }
    text(' ');
    if (s.descrolle === 5) {
      text(
        'There is something deeply conflicting about the way she enjoys getting fucked while simultaneously despising you, the emotions twisting together into something clearly unstable.',
      );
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
    if (s.descroll2 >= 4) {
      s.arousal = -7;
      text(' ');
    }
    text(' ');
    s.descroll2 = 2;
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
      text(' ass is too sexy! You need to cum right now!');
    });
    text(' ');
  }
  text(' ');
  if (s.descroll2 <= 2 || s.cock >= 3) {
    t.raise = true;
  }
  text(' ');
  if (s.analxp <= 7 && t.raise === true) {
    html('<br><br>');
    show(s.girlnames, '$girlnames');
    html(' <strong>Anal proficiency (+1)</strong> has increased as your cock rips through her tight ass! ');
    s.analxp += 1;
    text(' ');
    s.analwear += 3;
    text(' ');
    s.pain += 1;
    text(' ');
    s.humiliation += 1;
    text(' ');
    if (s.descroll2 <= 2 && s.health >= 5) {
      s.health -= 1;
    }
    text(' ');
    if (s.likesadist <= 29 && s.arousal <= 1) {
      s.masterlove -= 1;
    }
    text(' ');
  }
  text(' ');
  t.analorg = true;
  text(' ');
  include('OrgEngine');
}
