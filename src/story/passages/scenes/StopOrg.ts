// Migrated from Twine passage "StopOrg" (tags: nobr).
import { either, el, hovertip, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'StopOrg', tags: ['nobr'] };

export default function p_StopOrg() {
  include('DiceRolls');
  text(' ');
  t.fuck = true;
  text(' ');
  s.chance = s.fuckskill;
  text(' ');
  t.ran5 = random(1, 5);
  text(' ');
  t.ran52 = random(1, 5);
  text(' ');
  t.ran10 = random(1, 5);
  text(' ');
  t.dispskill = 0;
  text(' ');
  t.dispresp = 0;
  text(' ');
  t.preresp = t.npc.respect;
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
  if (s.dice >= 2) {
    text(' ');
    s.chance -= t.npc.arousal * 3;
    text(' ');
    t.dispar = t.npc.arousal * 3;
    text('  ');
  } else {
    text(' ');
    s.chance -= t.npc.arousal * 2;
    text(' ');
    t.dispar = t.npc.arousal * 2;
    text('  ');
  }
  text(' ');
  if (t.npc.arousal >= 18) {
    text(' ');
    s.chance -= 10;
    text(' ');
    t.dispar += 10;
    text(' ');
  }
  text(' ');
  if (s.stoporg === 1) {
    text(' ');
    if (t.npc.pussyxp >= 60) {
      s.chance += 5;
      t.dispskill += 5;
    }
    text(' ');
    if (t.npc.pussyxp >= 90) {
      s.chance += 8;
      t.dispskill += 8;
    }
    text(' ');
    if (t.npc.pussyxp >= 120) {
      s.chance += 8;
      t.dispskill += 8;
    }
    text(' ');
  } else if (s.stoporg === 2) {
    text(' ');
    if (t.npc.analxp >= 60) {
      s.chance += 5;
      t.dispskill += 5;
    }
    text(' ');
    if (t.npc.analxp >= 90) {
      s.chance += 8;
      t.dispskill += 8;
    }
    text(' ');
    if (t.npc.analxp >= 120) {
      s.chance += 8;
      t.dispskill += 8;
    }
    text(' ');
  }
  text('  ');
  if (t.npc.respect >= 5) {
    text(' ');
    if (t.preresp > 20) {
      t.preresp = 20;
    }
    text(' ');
    s.chance += t.preresp;
    t.dispresp += t.preresp;
    text(' ');
  }
  text(' ');
  if (s.stoporgrounds === undefined) {
    s.stoporgrounds = 0;
  }
  text('  ');
  if (s.stoporg === 1 && t.pussysex === true) {
    text(' ');
    if (s.stoporgrounds === 0) {
      text(' ');
      if (t.ran5 === 1) {
        text('You slow down your thrusts for a couple of minutes, moving carefully in and out of ');
        show(s.girlnames, '$girlnames');
        text(' pussy, trying your best to keep her from coming too early.');
      }
      text(' ');
      if (t.ran5 === 2) {
        text('You park your shaft deep inside ');
        show(s.girlnames, '$girlnames');
        text(
          ' pussy and let it rest there for a short moment. When you feel her climax moving a bit further away, you start moving it carefully in and out, alternating between gentle thrust and rubbing her clitoris.',
        );
      }
      text(' ');
      if (t.ran5 === 3) {
        text('You suddenly stop fucking ');
        show(s.girlnames, '$girlnames');
        text(
          ' pussy and let your shaft rest deep inside her pussy, moving only when you feel the fleeting motion of an impending climax fading away.',
        );
      }
      text(' ');
      if (t.ran5 === 4) {
        text('You push yourself deep inside ');
        show(s.girlname, '$girlname');
        text(
          " and park your cock on the top of her cervix, moving only when you feel she's not about to break out in a climax.",
        );
      }
      text(' ');
      if (t.ran5 === 5) {
        text('You utter a loud moan and park your shaft inside ');
        show(s.girlnames, '$girlnames');
        text(
          " pussy, moving it gently an inch or two, but only when you're certain she's not about to burst out in a climax.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.stoporgrounds >= 1) {
      text(' You continue to let your shaft rest inside ');
      show(s.girlnames, '$girlnames');
      text(" pussy, only moving when you're certain she's not about to climax. ");
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      hovertip(
        () => {
          html(' <strong>Base chance:</strong> ');
          show(s.fuckskill, '$fuckskill');
          html('.<br><strong>Skill roll:</strong> -');
          show(s.skillroll, '$skillroll');
          html('.<br><strong>Arousal modifier:</strong> -');
          show(t.dispar, '_dispar');
          html('.<br><strong>Vaginal skill modifier:</strong> +');
          show(t.dispskill, '_dispskill');
          html('.<br><strong>Respect modifier:</strong> +');
          show(t.dispresp, '_dispresp');
          html('.<br>');
        },
        () => {
          include('Success');
        },
      );
      html('<br><br>');
      if (t.ran52 === 1) {
        text(
          "You succeed in pulling the girl away from orgasm. She's moaning loud, however, and every fibre of her being wants you to fuck her harder.",
        );
      }
      text(' ');
      if (t.ran52 === 2) {
        text('Your experience in fucking ');
        if (s.age <= 21) {
          text('young girls');
        } else {
          text('lust craving women');
        }
        text(" excels; you're able to keep her from orgasm, at least for now.");
      }
      text(' ');
      if (t.ran52 === 3) {
        text('The girl continues to moan and presses her thighs together, shivering from sexual delight.');
      }
      text(' ');
      if (t.ran52 === 4) {
        text('The girl turns her head and looks at you with begging, craving eyes.');
      }
      text(' ');
      if (t.ran52 === 5) {
        text(
          "You're able to keep her from having an orgasm. It's almost like a carnal  dance - the girl looks at you with her sweat-covered face, moving her tongue across her lips, begging you to fuck her harder.",
        );
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.willpower <= 4 || t.npc.likesadist >= 60) {
          text(' ');
          if (t.ran10 === 1) {
            text('Oh... ');
            show(s.callname, '$callname');
            text(". I'm such a lucky girl... Please, make me... make me come... I beg you...");
          }
          text(' ');
          if (t.ran10 === 2) {
            text('Oh... ');
            show(s.callname, '$callname');
            text('... Your cock is my God. I worship you. Please... Fuck me...');
          }
          text(' ');
          if (t.ran10 === 3) {
            text('I love your cock, ');
            show(s.callname, '$callname');
            text('. Fuck me... I deserve it.');
          }
          text(' ');
          if (t.ran10 === 4) {
            text('(Shivering voice) I worship your cock, ');
            show(s.callname, '$callname');
            text('. I want nothing more than getting fucked... Fucked hard... Please...');
          }
          text(' ');
          if (t.ran10 === 5) {
            text("Oh... you're so good, ");
            show(s.callname, '$callname');
            text('. Fuck me... Yeah... Fuck me, please.');
          }
          text(' ');
          if (t.ran10 === 6) {
            text('(Loud moans)...');
          }
          text(' ');
          if (t.ran10 === 7) {
            text('Give it to me. Fuck me, ');
            show(s.callname, '$callname');
            text('... Fuck me with your ');
            if (s.cock >= 3) {
              text('huge');
            }
            text(' cock...');
          }
          text(' ');
          if (t.ran10 === 8) {
            text('I want you... ');
            show(s.callname, '$callname');
            text('... ooh... Yes...');
          }
          text(' ');
          if (t.ran10 === 9) {
            text("You're so good... Fuck me harder... Please...");
          }
          text(' ');
          if (t.ran10 === 10) {
            text("Mmmh... Yes... You're my God, ");
            show(s.callname, '$callname');
            text('...');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran10 === 1) {
            text("Please... Don't stop...");
          }
          text(' ');
          if (t.ran10 === 2) {
            text('Mmmh... Come on, fuck me, you bastard...');
          }
          text(' ');
          if (t.ran10 === 3) {
            text('Ooh... Yes... I want to come... Fuck me again, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.ran10 === 4) {
            text("Mmmh... I like this... You're so fucking good.");
          }
          text(' ');
          if (t.ran10 === 5) {
            text('Mmmh... Continue, please. I want to come...');
          }
          text(' ');
          if (t.ran10 === 6) {
            text("Bastard... (Smiles) Don't stop.. I'm so close..");
          }
          text(' ');
          if (t.ran10 === 7) {
            text("Oooh... I'm so close... Please, fuck me...");
          }
          text(' ');
          if (t.ran10 === 8) {
            text("I'm really close and I want to come... Mmmh... Fuck me again.");
          }
          text(' ');
          if (t.ran10 === 9) {
            text('Oow... Why did you stop? I want you to fuck me.');
          }
          text(' ');
          if (t.ran10 === 10) {
            text("(Laughs) Don't stop... Mmh... You're so big...");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      t.orgstopped = true;
      text(' ');
    } else {
      text(' ');
      include('Fail');
      html('<br><br> You fail to keep ');
      show(s.girlname, '$girlname');
      text(
        " from having an orgasm. Her body starts to shiver and you feel how she's moving closer to an impending climax. ",
      );
    }
    text('  ');
  }
  text('   ');
  if (s.stoporg === 2) {
    text(' ');
    if (s.stoporgrounds === 0) {
      text(' ');
      if (t.ran5 === 1) {
        text('You suddenly stop fucking ');
        show(s.girlnames, '$girlnames');
        text(' ');
        if (t.npc.analxp <= 29) {
          text('tight');
        }
        text(
          " asshole and park your shaft fully inserted - only using careful, slow motions when you're certain she won't climax.",
        );
      }
      text(' ');
      if (t.ran5 === 2) {
        text('You push yourself deep inside ');
        show(s.girlnames, '$girlnames');
        text(
          ' ass and let your throbbing hardon rest inside her for awhile, hopefully pulling the girl away from having a premature climax. ',
        );
      }
      text(' ');
      if (t.ran5 === 3) {
        text(' You bury your hardon inside ');
        show(s.girlnames, '$girlnames');
        text(
          ' ass with one last thrust and let your throbbing shaft rest inside her for a short moment. While performing only small motions with your hips, you alternate between touching her ',
        );
        if (t.npc.age <= 21) {
          text('young ');
        } else {
        }
        html(
          'breasts and carefully rubbing her clitoris, not wanting the girl to come prematurely. <br><br>' +
            '<strong>You:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran52 === 1) {
            text("Mmh... That's it... You like it when I'm touching you?");
          }
          text(' ');
          if (t.ran52 === 2) {
            text("This ass is so wonderful. It's really tight... ");
            if (t.npc.status <= 2) {
              text('(Smile) I am a very happy owner.');
            }
          }
          text(' ');
          if (t.ran52 === 3) {
            if (t.npc.girlid === 1) {
              text(
                "Ohh yeah... You never thought you'd be screaming from pleasure while getting fucked in the ass when we first met at Kymanto hall... Right? I know you love this, ",
              );
              show(s.girlname, '$girlname');
              text('.');
            } else if (t.npc.girlid === 11) {
              text("I can't get enough of this rebel ass... I could fuck it all day.");
            } else if (t.npc.girlid === 52) {
              text("MMh... I love fucking the republic's most precious ass... I could do this all day...");
            } else if (t.npc.girlid === 13) {
              text("Mmh... This is what I call a real slave's chore... You did the right thing signing up with me, ");
              show(s.girlname, '$girlname');
              text('.');
            } else {
              text('Mmh... Your ass is so tight... I love how it begs me to fuck it hard.');
            }
          }
          text(' ');
          if (t.ran52 === 4) {
            if (t.npc.age <= 21) {
              text("Mmh... There's nothing like fucking a young piece of ass... This is heaven.");
            } else {
              text("You're not having a climax on my watch, ");
              show(s.girlname, '$girlname');
              text(". This fuck is going to take hours... And you'll enjoy every second.");
            }
          }
          text(' ');
          if (t.ran52 === 5) {
            text("I know you love getting fucked in the ass... Let's not end this too soon...");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.ran5 === 4) {
        text('You stop hammering ');
        show(s.girlnames, '$girlnames');
        text(
          " ass and let your shaft rest inside her for a short moment, prolonging something that the girl's body so desperately wants.",
        );
      }
      text(' ');
      if (t.ran5 === 5) {
        text('You grab ');
        show(s.girlnames, '$girlnames');
        text(' hips and park your shaft deep inside her ass, alternating between touching her ');
        if (t.npc.body <= 2) {
          text('petite');
        }
        text(' breasts and stroking your fingers carefully across her wet pussy lips.');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.willpower <= 4 || t.npc.likesadist >= 60) {
          text(' ');
          if (t.ran10 === 1) {
            text('Mmmh... Oooh... Yes... I love you, ');
            show(s.callname, '$callname');
            text('... Fuck... me...');
          }
          text(' ');
          if (t.ran10 === 2) {
            text('Mmh... You own my ass, ');
            show(s.callname, '$callname');
            text('... Fuck it... Harder... please...');
          }
          text(' ');
          if (t.ran10 === 3) {
            text('Mmh... My ass is yours... Please, fuck it... harder...');
          }
          text(' ');
          if (t.ran10 === 4) {
            text("Oooww... Aww... You're so good, ");
            show(s.callname, '$callname');
            text('. Please, continue fucking my ass... I want you to.');
          }
          text(' ');
          if (t.ran10 === 5) {
            text('Mmh... I love having your cock in my ass, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.ran10 === 6) {
            text('Oooh.. Yes... I worship your cock... I want it inside me...');
          }
          text(' ');
          if (t.ran10 === 7) {
            text('Mmmh... I want you inside me forever, ');
            show(s.callname, '$callname');
            text('. I am your ');
            if (t.npc.body <= 2) {
              text('little ');
            }
            text('fuck-toy...');
          }
          text(' ');
          if (t.ran10 === 8) {
            text('Mmh... Use me... Fuck me, ');
            show(s.callname, '$callname');
            text('...');
          }
          text(' ');
          if (t.ran10 === 9) {
            text('Oooh... Yeah... Yes... Mmh...');
          }
          text(' ');
          if (t.ran10 === 10) {
            text('MMh... I exist only to please you, ');
            show(s.callname, '$callname');
            text('... Fuck me, please...');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran10 === 1) {
            text("OOh... Yes... That's it... Don't stop...");
          }
          text(' ');
          if (t.ran10 === 2) {
            text('MMmh... (Bends her head up and tries to kiss you)...');
          }
          text(' ');
          if (t.ran10 === 3) {
            text('(Faint moans)...');
          }
          text(' ');
          if (t.ran10 === 4) {
            text('Why did you stop... (Smiles) Come on, fuck me, please...');
          }
          text(' ');
          if (t.ran10 === 5) {
            text("Ooow... Harder... Don't stop...");
          }
          text(' ');
          if (t.ran10 === 6) {
            text("I'm so fucking close... (Smiles) Please, don't stop...");
          }
          text(' ');
          if (t.ran10 === 7) {
            if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3 || t.npc.hate >= 3) {
              text("(Exhausted gaze) I fucking... hate you... But you're too skilled for my own good...");
            } else {
              text('Ooh... Yes.. Continue... Fuck me....');
            }
          }
          text(' ');
          if (t.ran10 === 8) {
            if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3 || t.npc.hate >= 3) {
              text("(Sad look) You're so evil... Why are you doing this to me? Mmmh... Yes...");
            } else {
              text("No... Mmh.. Don't stop...");
            }
          }
          text(' ');
          if (t.ran10 === 9) {
            if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3 || t.npc.hate >= 3) {
              text("(Closes her eyes) I hate you... But I can't get enough...");
            } else {
              text("OOH... Yes... That's it...");
            }
          }
          text(' ');
          if (t.ran10 === 10) {
            if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3 || t.npc.hate >= 3) {
              text(
                "(Gives you a wry look) Don't... Don't think this changes anything... I still hate you... Mmmh... Yes...",
              );
            } else {
              text('MMmh... Right there... Yes... Fuck me, please... Fuck me!');
            }
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.stoporgrounds >= 1) {
      text(' You continue to let your shaft rest inside ');
      show(s.girlnames, '$girlnames');
      text(" butt, only moving when you're certain she's not about to climax. ");
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      hovertip(
        () => {
          html(' <strong>Base chance:</strong> ');
          show(s.fuckskill, '$fuckskill');
          html('.<br><strong>Skill roll:</strong> -');
          show(s.skillroll, '$skillroll');
          html('.<br><strong>Arousal modifier:</strong> -');
          show(t.dispar, '_dispar');
          html('.<br><strong>Anal skill modifier:</strong> +');
          show(t.dispskill, '_dispskill');
          html('.<br><strong>Respect modifier:</strong> +');
          show(t.dispresp, '_dispresp');
          html('.<br>');
        },
        () => {
          include('Success');
        },
      );
      html('<br><br>');
      if (t.ran52 === 1) {
        text(
          "You succed in keeping the girl from having an orgasm. Her shivers and delightful moans confirm that you're doing the right thing - even if every inch of her seems desperate to finally break apart in ecstasy.",
        );
      }
      text(' ');
      if (t.ran52 === 2) {
        text(
          "You're really skilled in the arts of fucking a woman - your strategy successfully keeps the girl from experiencing an orgasm. You can almost sense the throbbing energy inside her, however, ready to explode at any second.",
        );
      }
      text(' ');
      if (t.ran52 === 3) {
        text("You're just a second away from throwing ");
        show(s.girlname, '$girlname');
        text(
          ' into an orgasm but succeed in pulling her back into that perfect borderline state between pleasure and ecstatic release. ',
        );
      }
      text(' ');
      if (t.ran52 === 4) {
        text('Just as ');
        show(s.girlname, '$girlname');
        text(
          ' is about to throw herself from a tall ladder of built up energy, you manage to pull her back into a state of blissful ecstasy, just an inch away from a powerful orgasm.',
        );
      }
      text(' ');
      if (t.ran52 === 5) {
        text('You succeed in keeping ');
        show(s.girlname, '$girlname');
        text(
          ' from experiencing a powerful orgasm. Her entire body is engulfed in perverted bliss, just a second away from climaxing.',
        );
      }
      text(' ');
      t.orgstopped = true;
      text(' ');
    } else {
      text(' ');
      include('Fail');
      html("<br><br> Even if you did your best, you're unsuccessful in keeping ");
      show(s.girlname, '$girlname');
      text(
        " from having an orgasm. While being deeply lodged inside her ass, you're able to feel how the girl's pussy starts to constrict, moving closer to an impending climax. ",
      );
    }
    text(' ');
  }
  if (s.stoporg >= 1) {
    text(' ');
    if (s.fuckcount <= 5) {
      s.fuckcount += either(0, 1, 2);
    }
    text(' ');
  }
  s.stoporgrounds += 1;
}
