// Migrated from Twine passage "CancelEngine".
import { el, html, random, s, show, t, text } from '../../api';

export const meta = { name: 'CancelEngine', tags: [] };

export default function p_CancelEngine() {
  s.descroll = random(1, 5);
  text(' ');
  s.descroll2 = random(1, 5);
  text(' ');
  if (s.event6 === true) {
    s.pic = 45;
  } else {
    s.pic = 3;
  }
  text(' ');
  if (s.oralnow === true) {
    text(' ');
    if (s.willpower <= 39) {
      text(' ');
      if (s.descroll === 1) {
        show(s.girlnames, '$girlnames');
        text(
          ' obviously not enjoying herself, growing more and more uneasy as she continues to blow your cock. She finally gathers enough courage and says:',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "The girl tries to pull through for another five minutes of her ordeal but she's obviously reached a limit and finally gathers the courage to speak out:",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'The girl pulls out your cock from her mouth and looks at you with watery eyes. Trails of saliva and precum are running down her chin as she speaks: ',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text('After trying to ride through another five minutes, ');
        show(s.girlname, '$girlname');
        text(' stops before drawing a deep breath:');
      }
      text(' ');
      if (s.descroll === 5) {
        text('The girl suddenly stops blowing you and looks up with pleading eyes: ');
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('No, please ');
          show(s.callname, '$callname');
          text(", I can't take this anymore.");
        });
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>Please... I don’t... It’s so disgusting! Can… Can't we do something else?</em>");
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text("This is so disgusting. I'm gonna puke if we don't stop. Please, ");
          show(s.callname, '$callname');
          text('!');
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
          text("I can't.... I can’t continue. Please...! No more. ");
          if (s.cock >= 3 && s.likeoral <= 19) {
            text("You're too big. And it's too disgusting taking that huge thing in my mouth.");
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
          text('Please ');
          show(s.callname, '$callname');
          text("! I feel really ill. I can't take your cock like this...");
        });
      }
      html('<br><br><strong>The girl pleads for you to stop! How do you respond?</strong> ');
      t.nopout = true;
      text(' ');
      s.pleadingfear = 1;
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && s.willpower <= 79) {
      text(' ');
      if (s.descroll === 1) {
        show(s.girlname, '$girlname');
        text(" can't take it anymore. She ejects your penis like a slimy worm and utters:");
      }
      text(' ');
      if (s.descroll === 2) {
        show(s.girlname, '$girlname');
        text(
          " ejects your cock from her mouth and spits out a large pool of saliva on the floor. She's obviously disgusted and refuses to continue!",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        show(s.girlname, '$girlname');
        text(
          ' squints her eyes and starts to slap your thighs with panicked motions. She finally pulls your cock out from her mouth while coughing violently. The girl refuses to continue!',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        show(s.girlname, '$girlname');
        text(' pulls back and shakes her head from disgust. She is very upset and yells out loud:');
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          'All of a sudden, the girl starts coughing violently after your cockhead tickles her palate in a too vomit-inducing way. She immediately pulls your cock out from her mouth and utters:',
        );
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text("Noo, please. I can't. I just can't. It's sooo disgusting! ");
          if (s.masterfilth <= 29) {
            text('And you taste really bad…');
          }
        });
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>No, I won't take that thing in my mouth anymore. We're done!</em>");
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>Eeew, that was the worst thing I've ever done. We're done here.</em>");
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>No, no, I can't, I just can't anymore… Eeeew... Fucking disgusting.</em>");
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>This is so gross! I won't suck that thing anymore. I'm done!</em>");
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 80) {
      text(' ');
      if (s.descroll === 1) {
        show(s.girlname, '$girlname');
        text(' gives you an angry glance and pulls your cock out with a loud plop.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('All of a sudden, ');
        show(s.girlname, '$girlname');
        text(
          ' starts pounding your belly in a show of panicked disgust. She pulls your cock out immediately and looks up at you:',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'Suddenly, an angry moan tears through your rather unpleasant session, caused by your cock going a bit too far down her throat. ',
        );
        show(s.girlname, '$girlname');
        text(
          " pulls out your entire shaft and shakes her head, making it clear that she's not interested in continuing.",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        show(s.girlname, '$girlname');
        text(' immediately pulls your cock out from her mouth. She refuses to continue!');
      }
      text(' ');
      if (s.descroll === 5) {
        text('Suddenly, ');
        show(s.girlname, '$girlname');
        text(' begins to retch and frown. She gives you an angry glance before pulling your cock out from her mouth.');
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>Nah, fuck this. I'm done.</em>");
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>Eew... no! This was too gross for me. I'm done, okay!</em>");
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>Fuck, no way I'm doing this anymore. </em>");
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>This was probably the last time I sucked your cock. That was really gross.</em>');
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>No! This shit ends now. It's too disgusting.</em>");
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.pussynow === true) {
    text(' ');
    if (s.willpower <= 39) {
      text(' ');
      if (s.descroll === 1) {
        show(s.girlname, '$girlname');
        text(' seems genuinely upset and is clearly hurting from your intercourse.');
      }
      text(' ');
      if (s.descroll === 2) {
        text("The girl's sobbing, clearly feeling uncomfortable. Her strained eyes look up at you when she pleads:");
      }
      text(' ');
      if (s.descroll === 3) {
        show(s.girlname, '$girlname');
        text(' looks up at you, pleading that you to stop the act immediately.');
      }
      text(' ');
      if (s.descroll === 4) {
        text('The girl seems very uncomfortable and looks at you with pleading eyes:');
      }
      text(' ');
      if (s.descroll === 5) {
        text('The girl moans from discomfort and pain. After jerking herself sideways, ');
        show(s.girlname, '$girlname');
        text(' looks ');
        if (s.pussyscene3 === false) {
          text('up at');
        } else {
          text('down on');
        }
        text(' you with pleading eyes. ');
      }
      html('<br><br>');
      if (s.willpower >= 5) {
        text(' ');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Please, it hurts. Can't we do something else?</em>");
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Please ');
            show(s.callname, '$callname');
            text(', this feels really bad... I don’t wanna do this.');
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Are you done soon? It hurts... I don't know if I can do this anymore.</em>");
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('No, ');
            show(s.callname, '$callname');
            text("... My pussy hurts...! Please, can't we do something else?");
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
            text('Please ');
            show(s.callname, '$callname');
            text(', your cock is too big. My pussy hurts! I wanna do something else.');
          });
        }
        text(' ');
      } else {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Your cock is lovely, ');
            show(s.callname, '$callname');
            text(', but… I think my body needs to rest.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('I love you with my… entire heart, ');
            show(s.callname, '$callname');
            text(", but my pussy needs to rest. It'll be all better tomorrow.");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Please, ');
            show(s.callname, '$callname');
            text(", can't we do this tomorrow? I feel kinda low today.");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text("Lord! Please. I don’t feel I'm fit enough to take your cock. Can't we do this later?");
          }
          text(' ');
          if (s.descroll2 === 5) {
            text("I… I love it when you fuck me but… my body can't take this right now. How about a blowjob instead?");
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br><strong>The girl pleads for you to stop! How do you respond?</strong> ');
      s.pleadingfear = 1;
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && s.willpower <= 79) {
      text(' ');
      if (s.descroll === 1) {
        text(
          'The girl shakes her head after uttering several painful moans. She stops your intimate act right away and looks at you with irritation.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "The girl pulls away from you, effectively ending the intercourse. She's not interested in continuing right now.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        show(s.girlname, '$girlname');
        text(' is extremely uncomfortable and expels your shaft from her pussy.');
      }
      text(' ');
      if (s.descroll === 4) {
        text('Suddenly, ');
        show(s.girlname, '$girlname');
        text(' screams out loud and pushes herself away from you. ');
      }
      text(' ');
      if (s.descroll === 5) {
        text('The girl explodes in a sudden jerk of pain. She moves away from you, screaming:');
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>No! This stops now.</em>');
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>Ouch, this hurts too much. I can't go on!</em>");
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text("Fuck! My snatch is burning. I can't... I can't continue ");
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
        html(" <em>Ahhh, fuuck... I'm burning down there. Please, I can't continue...</em>");
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>I need a rest! Fuck, it hurts so bad I don't know what to do... ooouch...</em>");
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 80) {
      text(' ');
      if (s.descroll === 1) {
        show(s.girlname, '$girlname');
        text(
          ' removes herself from you with a violent jerk. She’s clearly angered over your lack of respect and utters:',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        show(s.girlname, '$girlname');
        text(' screams at you and pushes herself away with a violent twist. She glares at you while saying:');
      }
      text(' ');
      if (s.descroll === 3) {
        text('With a determined twist, the girl ejects your ');
        if (s.cock >= 3) {
          text('massive');
        }
        text(' cock from her pussy. She then wriggles out of reach from you and stands up on her feet.');
      }
      text(' ');
      if (s.descroll === 4) {
        show(s.girlname, '$girlname');
        text(' takes a firm hold around your ');
        if (s.cock >= 3) {
          text('massive');
        }
        text(" shaft and pulls it out from her pussy. It looks like she's plucking carrots from ");
        if (s.mygarden >= 1) {
          text('one of your growing pallets');
        } else {
          text('a garden field');
        }
        text('.');
      }
      text(' ');
      if (s.descroll === 5) {
        text('Suddenly, ');
        show(s.girlname, '$girlname');
        text(
          ' flips around, making your cock snap out of her with a painful twitch. She gets up and pulls away from you while uttering:',
        );
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>No way I'm continuing this. It's fucking awful!</em>");
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Fuck, that hurt. What are you doing?</em>');
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>What do you think you're doing? That's way too hard for me!</em>");
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>This ends now! My pussy hurts really, fucking bad.</em>');
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>I'm not gonna do this with you. Never again! I'm hurting!</em>");
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.analnow === true) {
    text(' ');
    if (s.willpower <= 39) {
      text(' ');
      if (s.descroll === 1) {
        show(s.girlname, '$girlname');
        text(
          " turns around to face you. Her eyes are watery and filled with pain from the unpleasant experience she's going through.",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "The girl screams at you, obviously in great pain. Her cramping anus also tells you that it's had enough cock for today.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'The girl twitches violently, almost snapping your cock out of her anus. She turns around, with her face covered in sweat and tears:',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'The girl is arching her back, trying to avoid the pain from this agony-inducing intercourse. She screams out:',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          "The girl's sobbing, clearly feeling uncomfortable with the anal abuse you're putting her through. She looks at you and tries to plead with her most submissive voice:",
        );
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Nooo, please ');
          show(s.callname, '$callname');
          text(", I can't take more cock. Show mercy!");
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
          text('It hurts ');
          show(s.callname, '$callname');
          text(". It hurts! Please, I'll do anything. Just take it out. Take it oouut!");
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
          text("I'm hurting so bad ");
          show(s.callname, '$callname');
          text('. Please! You’re tearing me apart. Mercy!');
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
          text("Please! I think I'm gonna die if you don’t stop this. I beg you! ");
          if (s.cock >= 3 && s.body <= 2) {
            text('My body is too small for that huge cock of yours!');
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
          text('Please ');
          show(s.callname, '$callname');
          text("! Your cock is too big. It's gonna kill me! I'm gonna rip open!");
        });
      }
      html('<br><br><strong>The girl pleads for you to stop! How do you respond?</strong> ');
      s.pleadingfear = 1;
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && s.willpower <= 79) {
      text(' ');
      if (s.descroll === 1) {
        text(
          "The girl breaks free from your grip by spinning her body around. She's clearly not interested in having any more anal sex right now!",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text('The girl arches her back and effectively ejects your penis from her anus.');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "Suddenly, the girl turns around, cancelling the anal abuse you're putting her through. She looks upset when she utters:",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text('Suddenly, ');
        show(s.girlname, '$girlname');
        text(' screams out from pain and moves herself away from you. She looks really upset when she shouts out:');
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          'The girl takes hold of your shaft and pulls it out from her anus, letting it kiss her goodbye as it slides through her pussy lips for a couple of seconds. She turns around and cancels your session by saying:',
        );
      }
      if (s.willpower <= 45) {
        s.descroll2 += 1;
      }
      if (s.willpower >= 46) {
        s.descroll2 -= 1;
      }
      html('<br><br>');
      if (s.descroll2 <= 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Fuck! My ass is burning. What are you doing?</em>');
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>I'm really hurting! This ends now. I can't take it. Okay?</em>");
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>It's enough. This is really enough. My ass is burning!</em>");
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>We have to stop. I'm hurting really bad!</em>");
      }
      text(' ');
      if (s.descroll2 >= 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Please ');
          show(s.callname, '$callname');
          text(", why are you fucking me so hard? It really hurts. We can't continue!");
        });
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 80) {
      text(' ');
      if (s.descroll === 1) {
        text('The girl turns around and almost slams your cock out from her anus. She looks at you with angry eyes:');
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'The girl cancels the anal session by turning her entire body around in one determined twist. She gives you a glance of anger and distaste before saying:',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        show(s.girlname, '$girlname');
        text(' screams out in pain and turns around. She’s almost yelling at you:');
      }
      text(' ');
      if (s.descroll === 4) {
        text('With a quick jerk, ');
        show(s.girlname, '$girlname');
        text(' ejects your ');
        if (s.cock >= 3) {
          text('massive');
        }
        text(' cock from her anus and stares at you.');
      }
      text(' ');
      if (s.descroll === 5) {
        text('The girl shakes her head and moves away from you with a determined jerk.');
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>Fuck! That's NOT cool! You want to trash my ass or what?</em>");
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            "What do you think you're doing? You need to be really careful when fucking me down there! Is that too hard for you to understand?</em>",
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>Fuck! Who are you? That's not okay!</em>");
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Ouuch! You just missed all future opportunities to fuck this nice ass, mister!</em>');
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>No! That's it! No more anal for you. Never!</em>");
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.willpower >= 40) {
    html('<br><br><strong>The girl refuses to continue!</strong> ');
  }
}
