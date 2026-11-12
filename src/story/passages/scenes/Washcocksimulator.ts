// Migrated from Twine passage "Washcocksimulator".
import { el, html, include, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'Washcocksimulator', tags: [] };

export default function p_Washcocksimulator() {
  s.washtimetotal += s.preoraltime;
  text(' ');
  s.descroll = random(1, 3);
  text(' ');
  s.descroll2 = random(1, 6);
  text(' ');
  s.descroll3 = random(1, 5);
  text(' ');
  include('DiceRolls');
  text(' ');
  s.chance = s.likeoral;
  text(' ');
  s.chance += s.masterfilth;
  text(' ');
  s.chance -= s.willpower;
  text(' ');
  s.chance -= s.skillroll;
  text(' ');
  if (s.ownstatue === true && s.wopos === 1) {
    s.chance += 10;
  }
  text(' ');
  if (s.incense >= 1 && s.wopos === 1) {
    s.chance += 1;
  }
  text(' ');
  if (s.masterlove >= 50) {
    s.chance += 15;
  }
  text(' ');
  if (s.masterlove >= 75) {
    s.chance += 15;
  }
  text(' ');
  if (s.likesadist >= 40) {
    s.chance += 20;
  }
  text(' ');
  if (s.likesadist >= 50) {
    s.chance += 50;
  }
  text(' ');
  if (s.willpower >= 40) {
    s.chance -= 15;
  }
  text(' ');
  if (s.washcockrounds === 3) {
    s.chance -= 15;
  }
  text(' ');
  if (s.washcockrounds === 4) {
    s.chance -= 5;
  }
  text(' ');
  if (s.washcockrounds >= 5) {
    s.chance -= 10;
  }
  text(' ');
  if (s.chance <= 0 && s.washcockrounds >= 2 && s.willpower >= 1) {
    s.washcancel = true;
    s.washcockrounds = 8;
  }
  text(' ');
  if (s.chance >= 1 && s.washcockrounds >= 3) {
    s.arousal += 1;
  }
  text(' ');
  if (s.chance >= 1 && s.skillroll <= 2 && s.washcockrounds >= 3) {
    s.likeoral += 1;
  }
  text(' ');
  if (s.washcockrounds === 1) {
    text(' ');
    if (s.firstclean === true) {
      text(' ');
      if (s.descroll === 1) {
        html(
          '<strong>You:</strong> <em>' +
            "Now I’m gonna tell you something really important. In my household, it's a fine tradition for a woman to blow her Master's, or friend's, ball-sack before the blowjob begins.<br>" +
            '<br> So get your face down there and show me what you can do with your tongue.</em>',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          '<strong>You:</strong> <em>' +
            'I really like to have my cock and ball-sack cleaned before you blow it. Let me see what you can do with your tongue!</em>',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        html('<strong>You:</strong> ');
        el('em', {}, () => {
          text('We’ll try a new thing. You’re gonna lick my balls before we begin. ');
          if (s.age <= 19) {
            text('That’s how a teenage ');
            show(t.callit, '_callit');
            text(' studies her ');
            show(t.callyou, '_callyou');
            text("'s cock! ");
          }
        });
      }
      text(' ');
    }
    text(' ');
    if (s.firstclean === false) {
      text(' ');
      if (s.descroll2 === 1) {
        html('<strong>You:</strong> <em>My cock needs a cleaning before we start.</em>');
      }
      text(' ');
      if (s.descroll2 === 2) {
        html(
          '<strong>You:</strong> <em>' +
            'I want your tongue all over my ball-sack before we begin. So get down there!</em>',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        html(
          '<strong>You:</strong> <em>' +
            'I need to get rid of all the ball-sweat before we begin. I want you to lick my cock clean! </em>',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        html('<strong>You:</strong> <em>Get your tongue down there and clean my balls first!</em>');
      }
      text(' ');
      if (s.descroll2 === 5) {
        html('<strong>You:</strong> <em>As I told you – get your face in there and lick my balls clean!</em>');
      }
      text(' ');
      if (s.descroll2 === 6) {
        html(
          '<strong>You:</strong> <em>' +
            'You know what you should do. Wrap your cute little tongue around my shaft and clean it good! </em>',
        );
      }
      text(' ');
    }
    html('<br><br>');
    if (s.willpower <= 0 || s.likesadist >= 45) {
      text(' ');
      if (s.likesadist >= 45) {
        text(' ');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Mmm… yes ');
            show(s.callname, '$callname');
            text(', I’m gonna leave you sparkling… and really satisfied!');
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
            text('I’ve been a bad girl, I deserve to clean the filth away from you, ');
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
          html(
            ' <em>' +
              'Yes, please, disgrace me with your filth! I’ve really deserved it! I’ve been having bad thoughts about your cock. I need to learn how to behave more like an innocent girl.</em>',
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
            text('Let me swallow your filth, ');
            show(s.callname, '$callname');
            text('. I’m your cum-bucket, and my tongue’s job is to clean your big cock before you fuck me.');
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
            text('Yes, of course, ');
            show(s.callname, '$callname');
            text('.');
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
            text('My tongue is ready, ');
            show(s.callname, '$callname');
            text('.');
          });
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll2 === 1) {
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Sure, ');
            show(s.callname, '$callname');
            text(". I'll do it. Gladly.");
          });
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Whatever you… Whatever you say, ');
            show(s.callname, '$callname');
            text('.');
          });
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Of course ');
            show(s.callname, '$callname');
            text('. Gladly.');
          });
          text(' ');
        }
        text(' ');
        if (s.descroll2 >= 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Long sigh)</em> ');
        }
        text(' ');
      }
      html('<br><br>');
      if (s.descroll3 === 1) {
        text('Your ');
        show(t.callit, '_callit');
        text(
          ' immediately starts stroking her tongue along your shaft, using thorough motions that arouse you faster than you expected.',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          'The girl starts to lick the underside of your cock while giving you a submissive look. Drops of precum smear all over her forehead because of the girl’s angle while cleaning your shaft, but this doesn’t distract her a bit – in fact, when ',
        );
        show(s.girlname, '$girlname');
        text(
          ' becomes aware of the slimy ordeal on her head, she moves her lips upward and gives your cockhead a good wipe with her tongue.',
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('Just like a good cock-servant should, your ');
        show(t.callit, '_callit');
        text(
          ' fondles your balls as she starts to kiss and lick the head of your shaft with wrapping, tenacious tongue motions.',
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          ' The girl immediately plants her tongue between your inner thigh and your ball-sack before slowly moving her mouth up to the shaft, where she begins slurping every little droplet of sweat that she can find. ',
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        text('With an obedient gulp, ');
        show(s.girlname, '$girlname');
        text(
          ' takes the head of your penis inside her mouth and starts licking it gently with her tongue, not leaving any part of it out.',
        );
      }
      text(' ');
      if (s.masterfilth <= 39) {
        html('<br><br>');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(
            ' does this despite your unclean cock. She’s obviously broken enough to know that complaining will only lead to punishment.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('The taste of your unclean cock doesn’t stop ');
          show(s.girlname, '$girlname');
          text(
            " at all. She's using her tongue with good effort and obediently withholds any signs of disgust as the salty, bitter taste fills her mouth.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            ' doesn’t seem to mind the pungent odor from your cock. She’s obviously broken enough to know that it’s her job to get the filth away from her master’s groin.',
          );
        }
        text(' ');
        s.humiliation += 2;
        text(' ');
      }
      text(' ');
      s.pic = 12;
      text(' ');
    }
    text(' ');
    if (s.willpower >= 1 && s.willpower <= 34 && s.likesadist <= 44) {
      text(' ');
      if (s.masterfilth <= 24) {
        text(' ');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>No, no please, you’re so cruel! You can’t force me into doin' something so disgusting!</em>");
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No! You’re disgusting! It smells really bad. I think you need to wash yourself…</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (s.body >= 2) {
              text(
                'No, please… I… I’m not crossing that line. I’m gonna throw up if I put that salty thing in my mouth!',
              );
            } else {
              text('How can you ask something so disgusting from me?');
            }
          });
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'No…! You’re a sadist… (Sobbing) Please, don’t ever ask me to do that again when you haven’t… haven’t cleaned yourself!</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>You can’t be serious? Asking me to do something so gross!</em>');
        }
        text(' ');
        if (s.descroll2 === 6) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>No, I’ll never do that. I'll blow you, but I’m not actually gonna taste you!</em>");
        }
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Affection (-3)</strong> toward you has decreased! ');
        s.washcancel = true;
        text(' ');
        s.iswashingcock = false;
        text(' ');
        s.masterlove -= 3;
        text(' ');
        s.likeoral -= 2;
        text(' ');
        s.arousal -= 2;
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.pic = 22;
        text(' ');
      }
      text(' ');
      if (s.masterfilth >= 25) {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            'The weak-minded girl gives you a submissive look as she starts licking your shaft’s underside with her tongue, carefully and obediently. ',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('The girl takes your ');
          if (s.cock >= 3) {
            text('huge');
          }
          text(
            ' cock in her hands and starts to kiss the head of the penis before moving her tongue down to the root of your shaft.',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "The girl opens her mouth after a nervous gulp and starts eating at your cockhead with her lips. She's using a gentleness that sends shivers of arousal down your legs, all while she's squirming and churning her body suggestively in front of you. ",
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          show(s.girlname, '$girlname');
          text(
            ' tries to show her obedience by fondling your scrotum while giving you a submissive look with her puppy-eyes. The girl then opens her mouth, puts her tongue out, and starts licking at the root of your shaft with unexpected thoroughness. ',
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          show(s.girlnames, '$girlnames');
          text(' nods ');
          if (s.willpower <= 14) {
            text('obediently');
          }
          text(' after a moment’s hesitation, obviously not very interested in your suggestion. She inserts your ');
          if (s.masterfilth <= 49) {
            text('musky');
          }
          html(
            ' cockhead into her mouth, however, and even takes the shaft surprisingly deep down her throat. <br>' +
              '<br>' +
              'You instantly feel the girl’s tongue rasping away at its underside – a fantastic sensation that stimulates you in a very pleasurable way. ',
          );
          s.fuckcount -= 1;
        }
        text(' ');
        s.pic = 12;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 35 && s.masterlove >= 70 && s.likesadist <= 44) {
      text(' ');
      if (s.masterfilth >= 50) {
        text(' ');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Alright! I can lick your balls if that turns you on!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Yeah, ok. I’m gonna work you up really good! Mmm! Just say Go when you want to begin!</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Mm… Yes… let me taste those delicious balls of yours!</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Sure, let me taste them! This will be really nice for you.</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Mmm… Okay, I’ll lick your balls! This is gonna feel so nice for you, dear!</em>');
        }
        text(' ');
        if (s.descroll2 === 6) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Mm… Yes… You like my tongue? I’m gonna give you something to moan about!</em>');
        }
        html('<br><br>');
        if (s.descroll3 === 1) {
          text(
            'After a few seconds, the girl starts licking your shaft with tongue motions that are immensely stimulating',
          );
          if (s.oralxp <= 19) {
            text(' despite her inexperience with oral sex');
          } else {
            text(' but also done professionally enough to not make you cum prematurely');
          }
          text('. You’re tremendously aroused, and somewhat surprised, by ');
          show(s.girlnames, '$girlnames');
          text(' quick initiative. ');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            'After giving you a smile of affection, the girl starts licking and kissing your cockhead before moving her mouth down to your scrotum, which she covers in a layer of saliva as her tongue sweeps all over it with satisfying strokes.',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          html(
            ' The girl then begins her submissive act by caressing your stomach and uttering suggestive moans, while moving her mouth further and further down toward your groin. <br>' +
              '<br>',
          );
          show(s.girlname, '$girlname');
          text(
            ' graces your hardon with a breeze of stimulating breaths before lapping the shaft’s underside with her tongue. ',
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            'The girl then moves her mouth down to your ball-sack, which she embraces with the warmth and hunger of her loving lips. She’s bordering on being too rough, but the sexual stimulation far outweighs the faint soreness your balls have to endure. ',
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            'The girl starts stimulating your cockhead with gentle, almost imperceptible kisses before sliding her lips along the underside of the shaft and slowly continuing all the way down to your balls.',
          );
        }
        text(' ');
        s.pic = 12;
        text(' ');
      }
      text(' ');
      if (s.masterfilth <= 49) {
        text(' ');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ehm, no! I’m not gonna wash that cock, honey, it fucking reeks!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'No! You’re disgusting! Your dick smells bad, and I’ll not make this blowjob longer than it needs to be!</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No fucking way! You need to shower! I won’t lick your balls if you smell like that. </em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>You’re disgusting. You really think I wanna do something so degrading?</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>You can’t be serious? Asking me to do something so gross! You're not fresh! Not at all!</em>");
        }
        text(' ');
        if (s.descroll2 === 6) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No! I will not do something so degrading! You’re not fresh!</em>');
        }
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Affection (-2)</strong> toward you has decreased! ');
        s.washcancel = true;
        text(' ');
        s.iswashingcock = false;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.likeoral -= 2;
        text(' ');
        s.pic = 22;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 35 && s.masterlove <= 69 && s.likesadist <= 44) {
      text(' ');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'You’re a real creep! You think I want to do something so disgraceful? You have to do with a blowjob!</em>',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('No! You’re disgusting! ');
          if (s.masterage >= 46) {
            text('Just a perverted old man!');
          }
          text(' I will never do something so disgraceful.');
        });
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Ewww… no, that’s a bit too intimate for me. </em>');
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Haha, I’ll never do that!</em>');
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>You can’t be serious? I’ll never do something so intimate with you.</em>');
      }
      text(' ');
      if (s.descroll2 === 6) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Haha, no, dream on! I’ll just do a regular blowjob, nothing more. Understand?</em>');
      }
      html('<br><br>');
      if (s.willpower >= 60) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Affection (-2)</strong> toward you has decreased! ');
        s.masterlove -= 2;
        text(' ');
      }
      text(' ');
      s.washcancel = true;
      text(' ');
      s.iswashingcock = false;
      text(' ');
      s.pic = 22;
      text(' ');
    }
    text(' ');
    s.arousal -= 2;
    text(' ');
    s.firstclean = false;
    text(' ');
  }
  text(' ');
  if (s.washcockrounds === 2 && s.comesfromchange === false) {
    text(' ');
    if (s.descroll2 === 1) {
      text('The girl continues to clean your ');
      if (s.masterfilth <= 49) {
        text('sweaty');
      }
      text(
        ' genitals with her mouth – focusing on licking the head while carefully caressing your ball-sack with both her hands.',
      );
    }
    text(' ');
    if (s.descroll2 === 2) {
      text(
        'The girl focuses on licking your perineum while gently raising your ball-sack with one of her hands. You shiver from sexual pleasure as ',
      );
      show(s.girlnames, '$girlnames');
      text(' ');
      if (s.body <= 2) {
        text('little');
      }
      text(' tongue goes further and further down, not stopping until it’s just an inch away from your anus.');
    }
    text(' ');
    if (s.descroll2 === 3) {
      text(
        'For another ten minutes, the girl focuses on licking and sucking your ball-sack with thorough mouthfuls, making the entire package clean from sweat and dried body fluids.',
      );
      s.masterfilth += 2;
    }
    text(' ');
    if (s.descroll2 === 4) {
      text(
        'The girl takes your entire shaft in her mouth and uses her lips to scrape off every drop of sweat from both its over- and underside. She does this over thirty times, almost simulating a real blowjob.',
      );
    }
    text(' ');
    if (s.descroll2 === 5) {
      text(
        'The girl focuses on sucking and licking the soft skin around the root of your penis, making sure every droplet of sweat and filth is washed away.',
      );
    }
    text(' ');
    if (s.descroll2 === 6) {
      text(
        'The girl lets her tongue run in the area between your genitals and inner thighs, licking away each occurrence of filth and grime.',
      );
    }
    text(' ');
    s.humiliation += 1;
    text(' ');
  }
  text(' ');
  if (s.washcockrounds === 3 && s.comesfromchange === false) {
    text(' ');
    s.descroll2 = random(1, 4);
    text(' ');
    if (s.descroll2 === 1) {
      html(
        'As you command the girl to continue, she shifts her technique by letting her tongue slide like a pendulum over your entire shaft – starting from the root and moving all the way up to your cockhead, where the stimulating act forces her to swallow a drop of salty precum. <br>' +
          '<br>',
      );
      show(s.girlname, '$girlname');
      text(
        ' then leaves your penis and uses her mouth to suck your balls clean from sweat and other amassed filth. Judging from your ',
      );
      show(t.callit, '_callit');
      text(
        "'s frowning eyes, she seems to have accidentally tasted a pungent spot of bodily grime down there as well, but that doesn’t stop her from continuing. ",
      );
    }
    text(' ');
    if (s.descroll2 === 2) {
      text('You want more, but the strain is beginning to show on ');
      show(s.girlnames, '$girlnames');
      html(
        ' brow, as she tries to fight the onset of cramps in her jaw. Despite this, the girl continues to lick and kiss your shaft, although with less effort and far more sloppiness than what she had a moment ago. <br>' +
          '<br> A coat of glistering saliva now covers most of your ball-sack and slimy tendrils connect ',
      );
      show(s.girlnames, '$girlnames');
      text(
        " chin with your genitals. The outlook is very arousing, but also humiliating for the girl who's forced to perform such a degrading act.",
      );
      s.humiliation += 1;
      text(' ');
    }
    text(' ');
    if (s.descroll2 === 3) {
      text('As ');
      show(s.girlnames, '$girlnames');
      text(
        ' ordeal continues, she increases her pace and frantically moves her tongue all over your genitals. It’s a very sloppy exhibition, but she’s not missing out on any of her master’s bodily crevasses.',
      );
    }
    text(' ');
    if (s.descroll2 === 4) {
      show(s.girlnames, '$girlnames');
      text(
        ' pace becomes far less intense. Instead of a frantic, sweat-searching stride, she uses thorough tongue motions that carefully lap every inch of your cock and cover it in a thick coat of saliva. Her effort is genuine, and she puts a lot of spirit into making you as aroused as possible. ',
      );
      s.cumbuild += 1;
    }
    text(' ');
  }
  text(' ');
  if (s.washcockrounds === 4 && s.comesfromchange === false) {
    text(' ');
    s.descroll2 = random(1, 4);
    text(' ');
    if (s.descroll2 === 1) {
      text(
        ' As you nod at the girl to proceed, she lets out a sigh of exhausted discomfort before moving your penis-head into her mouth. She starts a real blowjob that, after just a couple of seconds, ends with her lips wrapping themselves around the root of your shaft. She then moves her lips upward – slowly and carefully – scraping off every drop of sweat and filth that might still be there.   ',
      );
    }
    text(' ');
    if (s.descroll2 === 2) {
      text('As you force the ');
      if (s.age <= 19) {
        text('teenager');
      } else {
        text('girl');
      }
      text(
        ' to proceed, she shifts her focus to your belly and covers it with several sloppy kisses all the way down to your ',
      );
      if (s.masterage >= 46) {
        text('grayish');
      }
      html(' pubes.<br><br>After inhaling the musky odor from her master’s groin, ');
      show(s.girlname, '$girlname');
      html(
        ' continues her kissing until she reaches the lower part of your ball-sack which she covers with yet another layer of saliva. <br>' +
          "<br>The girl's becoming really exhausted by now.",
      );
    }
    text(' ');
    if (s.descroll2 === 3) {
      text(' With closed eyes and exhausted moans, ');
      show(s.girlname, '$girlname');
      text(
        ' covers your cock with numerous wet kisses until the entire shaft drips with saliva. She then tries her best to lap it all up with her tongue but fails as the bitterness of your manly juices overwhelms her completely. By now, you’ve pushed the limits of what the girl’s stomach can handle!   ',
      );
    }
    text(' ');
    if (s.descroll2 === 4) {
      text(' While uttering submissive moans and sticking her ass out, ');
      show(s.girlname, '$girlname');
      html(
        ' places her tongue on the lower part of your ball-sack and moves it upward in slow-motion. <br><br>' +
          'Tendrils of saliva drips from your scrotum when she deems herself done and moves up toward your shaft. But you force the girl to go down with her tongue again to clean up the mess she caused. ',
      );
    }
    text(' ');
    s.humiliation += 1;
    text(' ');
  }
  text(' ');
  if (s.washcockrounds === 5 && s.comesfromchange === false) {
    text(' ');
    s.descroll2 = random(1, 4);
    text(' ');
    if (s.descroll2 === 1) {
      text(' The weary act has been going on for quite some time by now, but you continue to force ');
      show(s.girlnames, '$girlnames');
      html(
        ' tongue to wrap itself around your shaft. <br><br>' +
          'The girl is obviously exhausted, and her actions consist of a slow-going flurry of wet kisses, randomly placed all over your shaft, creating nauseating strings of saliva between her lips and your groin. ',
      );
    }
    text(' ');
    if (s.descroll2 === 2) {
      text(' You push ');
      show(s.girlname, '$girlname');
      text(
        ' to continue her degrading act, and she tries her best to please you by lapping submissively over your shafts over- and undersides. But she’s running out of ideas – the last couple of minutes consist only of her landing random, wet kisses all over your groin, with eyes closed and strings of saliva streaming down from her lips. ',
      );
    }
    text(' ');
    if (s.descroll2 === 3) {
      text('Sweat has drenched ');
      show(s.girlnames, '$girlnames');
      html(
        ' face and her weary eyes look up at you pleadingly. You force her to continue the degrading act, however, which she now puts her final, genuine effort into. <br>' +
          '<br>' +
          'Using slow, trembling motions, the girl moves her tongue in one consistent pull from the bottom of your ball-sack up to the precum-covered cockhead that gives her a bitter-sweet taste of what’s to come when the blowjob starts. ',
      );
    }
    text(' ');
    if (s.descroll2 === 4) {
      text(' With tired motions, ');
      show(s.girlnames, '$girlnames');
      html(
        ' tongue continues to lap its way over the pungent crevasses of your groin to find any remaining salty spots that’s not yet been visited by her mouth.<br>' +
          '<br>Both your ball-sack and cock are covered in ',
      );
      if (s.age <= 19) {
        text('the teenager’s');
      } else {
        text('the girl’s');
      }
      text(' saliva and have become reddish from the long session both of you have endured by now. ');
    }
    text(' ');
    s.humiliation += 1;
    text(' ');
  }
  text(' ');
  if (s.washcockrounds === 6 && s.comesfromchange === false) {
    text(' ');
    s.descroll2 = random(1, 4);
    text(' ');
    if (s.descroll2 === 1) {
      html(
        ' You push it on even further and force the trembling girl to continue searching your ball-sack for the last streaks of filth it might carry. <br>' +
          '<br>',
      );
      show(s.girlname, '$girlname');
      text(
        ", using her last remaining stamina, forces her tongue deep below your ball-sack, not stopping until she’s just half an inch away from your anus. She temporarily parks your balls over her tongue, trying to get a moments rest from the elongated ordeal. The girl doesn’t even seem to care that her nose is buried deep into your scrotum, that's oozing with sweat and saliva. It's clear that she's given up on her last remaining pride.",
      );
      s.willpower -= 1;
      text(' ');
    }
    text(' ');
    if (s.descroll2 === 2) {
      html(
        ' As the exhausted girl tries to pass the act over to an ordinary blowjob, you force your cock out from her mouth and instruct her to continue cleaning your genitals.<br>' +
          '<br>' +
          'And it’s with a notion of tiredness that she uses her last remaining energy to move her trembling tongue up and down along your shaft’s underside. It’s a tedious act, not giving you much arousal, but you’re making sure that she’s not missing any last remaining spots of filth. ',
      );
    }
    text(' ');
    if (s.descroll2 === 3) {
      text(' You tell ');
      show(s.girlname, '$girlname');
      html(
        ' to keep on cleaning your genitals, despite her weary looks and reddish lips – which have tasted way more cock than they probably should by now.<br>' +
          '<br>' +
          "The girl’s eyes tear up, not from sadness, but because of the physical strain of continuing using her tongue. She’s haphazardly moving it up and down your shaft while constantly moaning out her troublesome predicament. The weariness forces the girl into frequent stops that's she's unable to control, just to get a few moments here and there to rest her cramping jaws. ",
      );
    }
    text(' ');
    if (s.descroll2 === 4) {
      text(' ');
      show(s.girlname, '$girlname');
      html(
        ', using all her remaining stamina, makes one last attempt at going through your genitals from top to bottom. <br>' +
          '<br>' +
          'With weary eyes, she takes the upper half of your shaft in her mouth and greets your cockhead with a fast-moving tongue that touches on every spot. The ordeal becomes a sloppy mess after a couple of minutes as she pulls out the saliva-dripping shaft and starts licking your balls one last time. ',
      );
      show(s.girlnames, '$girlnames');
      html(
        ' mouth is noticeably tired, and you feel how the pressure from her tongue turns fainter for every minute that goes by. <br>' +
          '<br>' +
          'Finally, she’s physically unable to continue and crumbles down in between your legs, eyes closed, panting from exhaustion. ',
      );
    }
    html('<br><br><b><em>You’re as clean as you’ll ever get! It’s time to start the real blowjob.</em></b> ');
  }
  text(' ');
  if (s.washcockrounds === 8) {
    html(' <b>The girl has had enough!</b><br><br>');
    if (s.descroll3 === 1) {
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(' <em>I… I can’t continue with this. Please, let me blow you instead, okay?</em>');
    }
    text(' ');
    if (s.descroll3 === 2) {
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(" <em>(Smiling)… Mmm… it’s time to blow your cock now, Sir. I think I'm finished!</em>");
    }
    text(' ');
    if (s.descroll3 === 3) {
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(' <em>Awwwgh… My tongue! It’s cramping. I’m just gonna blow you instead, okay?</em>');
    }
    text(' ');
    if (s.descroll3 === 4) {
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(' <em>This will take all day. Let’s move on, okay?</em>');
    }
    text(' ');
    if (s.descroll3 === 5) {
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(" <em>(Smiling) Now this little puppy here wanna start the real thing! You're spotless.</em>");
    }
    text(' ');
  }
  text(' ');
  if (s.washcockrounds <= 5 && s.likesadist <= 44) {
    text(' ');
    if (s.cleancounter === 4) {
      html('<br><br> Your bad hygiene has really turned ');
      show(s.girlname, '$girlname');
      text(' off. She’s repulsed by the muskiness of your cock and shows it with frequent frowns.   ');
      s.arousal -= 1;
      text(' ');
    }
    text(' ');
    if (s.cleancounter === 5) {
      html('<br><br>');
      show(s.girlname, '$girlname');
      text(
        ' can’t hide her disgust anymore as your bad hygiene completely overwhelms her. The filthiness forces her to utter gags and moans of revulsion that turn the intimacy into a deplorable scene. ',
      );
      s.masterlove -= 1;
      s.arousal -= 1;
      html('<br><br> Her <strong>Affection (-1)</strong> toward you has decreased! ');
    }
    text(' ');
    if (s.cleancounter >= 6) {
      html('<br><br> The amassed filth in her mouth makes ');
      show(s.girlname, '$girlname');
      text(
        ' terribly disgusted. She’s constantly retching and expresses severe discomfort as the taste of your penis fills her with repulsion. ',
      );
      s.masterlove -= 1;
      s.arousal -= 1;
      s.happiness -= 2;
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Affection (-1)</strong> toward you has decreased! ');
    }
    text(' ');
  }
  text(' ');
  s.tempstamina -= 1;
  text(' ');
  s.masterfilth += 1;
  text(' ');
  if (s.masterfilth <= 10) {
    s.cleancounter += 2;
  }
  text(' ');
  if (s.masterfilth <= 24) {
    s.cleancounter += 1;
  }
  text(' ');
  if (s.masterfilth <= 49) {
    s.cleancounter += 1;
  }
  text(' ');
  if (s.washcancel === false) {
    html('<br><br> Your hygiene has improved! <br><br><strong>Total wash time:</strong> ');
    show(s.washtimetotal, '$washtimetotal');
    text(' minutes. ');
    s.daycount += 2;
    text(' ');
    addmins(12);
    text(' ');
  }
}
