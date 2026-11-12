// Migrated from Twine passage "PoutEngine".
import { el, html, include, random, s, show, t, text } from '../../api';

export const meta = { name: 'PoutEngine', tags: [] };

export default function p_PoutEngine() {
  include('MainThreatEngine');
  text(' ');
  if (s.like === true) {
    s.chance += 40;
  }
  text(' ');
  if (s.masterlove >= 50) {
    s.chance += 15;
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
    s.chance += 10;
  }
  text(' ');
  if (s.arousal >= 8) {
    s.chance += 10;
  }
  text(' ');
  s.descroll = random(1, 5);
  text(' ');
  s.descroll2 = random(1, 5);
  text(' ');
  s.descroll3 = random(1, 5);
  text(' ');
  s.descroll4 = random(1, 3);
  text(' ');
  if (s.saidpout === 1) {
    text(' ');
    if (s.oralnow === true) {
      text(' ');
      if (s.descroll === 1) {
        html('<strong>You:</strong> <em>Stick that ass out, bitch!</em> ');
      }
      text(' ');
      if (s.descroll === 2) {
        html('<strong>You:</strong> <em>I want you to pop that ass out really good when you’re blowing me.</em> ');
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          '<strong>You:</strong> <em>' +
            'Stick your butt out, girl. Your ass and pussy should always be ready to take cock, now that you’re only busy with your mouth.</em>' +
            ' ',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        html('<strong>You:</strong> <em>Stick your ass out! And look me in the eyes while you blow me.</em> ');
      }
      text(' ');
      if (s.descroll === 5) {
        html(
          '<strong>You:</strong> <em>' +
            "Put your ass out and make sure you're spreadin' those buttocks really good. I want to know you’re ready to take cock from behind even if you’re blowing me!</em>",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.analnow === true) {
      text(' ');
      if (s.descroll === 1) {
        html('<strong>You:</strong> <em>Stick your ass out better! Come on!</em> ');
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          '<strong>You:</strong> <em>' +
            'I want you to stick your tushy out really good. I want to see those buttocks spread open.</em> ',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        html('<strong>You:</strong> <em>Stick your butt out, bitch!</em> ');
      }
      text(' ');
      if (s.descroll === 4) {
        html('<strong>You:</strong> <em>I want that tushy sticking out really good!</em> ');
      }
      text(' ');
      if (s.descroll === 5) {
        html(
          '<strong>You:</strong> <em>' + 'I want you to push out your little hiney! You can do better than this!</em>',
        );
      }
      text(' ');
    }
    text(' ');
    t.notshow = true;
    text(' ');
    s.saidpout = 2;
    text(' ');
  }
  text(' ');
  if (s.saidpout === 2 && s.comesfromchange === false) {
    text(' ');
    if (s.willpower <= 0) {
      text(' ');
      if (s.descroll2 === 1) {
        text('Your obedient ');
        if (s.wsex >= 1) {
          text('wife');
        } else {
          text('slave');
        }
        text(' has listened to your command and sticks her butt out really good during the act.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('Your obedient ');
        if (s.wsex >= 1) {
          text('wife');
        } else {
          text('slave');
        }
        text(' tries her best to stick her ');
        if (s.body <= 2) {
          text('little');
        }
        text(' ass out during the act.');
      }
      text(' ');
      if (s.descroll2 === 3) {
        show(s.girlname, '$girlname');
        text(' is doing her best to heed your command by sticking her ass out.');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text('Your obedient girl has listened to your command and sticks her ass out really good during the act.');
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          'Your obedient girl tries her very best to stick her ass out during the act. Her hips are shivering from the effort.',
        );
      }
      text(' ');
      s.poutlearn += 1;
      text(' ');
      s.poutnow = true;
      text(' ');
      s.saidpout = 3;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && s.willpower >= 1) {
      text(' ');
      if (s.descroll2 === 1) {
        show(s.girlname, '$girlname');
        text(' listens to you command and sticks her ass out a little better');
      }
      text(' ');
      if (s.descroll2 === 2) {
        show(s.girlname, '$girlname');
        text(' does her best to obey your command – by sticking her ');
        if (s.age <= 19) {
          text('teenage');
        }
        text(' ass out a little better than before');
      }
      text(' ');
      if (s.descroll2 === 3) {
        show(s.girlname, '$girlname');
        text(' has listened to your command and sticks her ass out a little better');
      }
      text(' ');
      if (s.descroll2 === 4) {
        show(s.girlname, '$girlname');
        text(' has paid attention to your commands and sticks her ass out better');
      }
      text(' ');
      if (s.descroll2 === 5) {
        show(s.girlnames, '$girlnames');
        text(' puts some genuine effort into stretching her ass out');
      }
      text(' ');
      if (s.analnow === true) {
        text(' ');
        if (s.descroll4 === 1) {
          text(' as you continue to fuck her from behind.');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text(', enabling you to reach an inch deeper into the girl’s rectum.');
        }
        text(' ');
        if (s.descroll4 === 3) {
          text(', which exposes her ');
          if (s.analwear >= 25) {
            text('sore');
          }
          text(' anus even more to your hammering cock.');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll4 === 1) {
          text(' as she continues to blow your cock.');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text(' while uttering submissive moans that add a new layer of pleasant stimulation.');
        }
        text(' ');
        if (s.descroll4 === 3) {
          text(' as she continues to suck your penis.');
        }
        text(' ');
      }
      text(' ');
      s.poutlearn += 1;
      text(' ');
      s.poutnow = true;
      text(' ');
      if (s.descroll2 === 2) {
        s.willpower -= 1;
      }
      text(' ');
      s.saidpout = 3;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 1) {
      text(' ');
      if (s.descroll2 === 1) {
        text('You notice very little difference in ');
        show(s.girlnames, '$girlnames');
        text(' body posture. She’s obviously not taken any heed to your command.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('There is no change in ');
        show(s.girlnames, '$girlnames');
        text(' body posture – her ass is in the same position as before.');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('You have failed to affect ');
        show(s.girlname, '$girlname');
        text(' with your commands to stick her ass out. The girl’s ');
        if (s.body <= 2) {
          text('little');
        }
        text(' tushy is in the exact same spot as before.');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text('There’s no difference in ');
        show(s.girlnames, '$girlnames');
        text(' body posture. Her tushy is in the exact same position as before.');
      }
      text(' ');
      if (s.descroll2 === 5) {
        text('There’s very little difference in ');
        show(s.girlnames, '$girlnames');
        text(" body posture, she hasn't moved her ass at all.");
      }
      text(' ');
      s.saidpout = 6;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.poutnow === true && s.saidpout >= 4 && s.saidpout <= 7 && s.comesfromchange === false) {
    text(' ');
    if (s.willpower >= 35) {
      s.descroll += 1;
    }
    text(' ');
    if (s.poutlearn >= 8 && s.poutlearn <= 14 && s.descroll2 === 1) {
      s.descroll -= 1;
    }
    text('  ');
    if (s.poutlearn >= 15 && s.descroll2 <= 3) {
      s.descroll -= 1;
    }
    text('  ');
    if (s.descroll === 1) {
      show(s.girlname, '$girlname');
      text(' continues to stick her ass out, just like the obedient girl she is.');
    }
    text(' ');
    if (s.descroll === 2) {
      show(s.girlnames, '$girlnames');
      text(' hips are shaking from the effort, but she continues to stick her ass out, just as you commanded.');
    }
    text(' ');
    if (s.descroll === 3) {
      show(s.girlname, '$girlname');
      text(' sustains her body posture and sticks her ass up as ');
      if (s.oralnow) {
        text('she continues to suck your cock.');
      } else {
        text('you continue to hammer the girl’s ass with your cock.');
      }
    }
    text(' ');
    if (s.descroll === 4) {
      show(s.girlname, '$girlname');
      text(' continues to stick her ');
      if (s.body <= 2) {
        text('little');
      }
      text(" ass out – taking only a second's rest every now and then to ease a painful cramp or tremor.");
    }
    text(' ');
    if (s.descroll === 5) {
      text('You’re disappointed to see how ');
      show(s.girlname, '$girlname');
      text(' fails to sustain her body posture. Her ass is back in the same position as before you commanded her.');
      s.saidpout = 6;
      s.poutnow = false;
    }
    text(' ');
  }
  text(' ');
  if (s.saidpout === 7) {
    text(' ');
    if (s.oralnow === true) {
      text(' ');
      if (s.descroll === 1) {
        html('<strong>You:</strong> <em>Hey! Keep that fucking ass up!</em> ');
      }
      text(' ');
      if (s.descroll === 2) {
        html('<strong>You:</strong> <em>I said, stick your ass out!</em> ');
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          '<strong>You:</strong> <em>' +
            'Yeah, continue to work that cock… And keep your ass up! It’s not where I want it right now!</em> ',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        html('<strong>You:</strong> <em>Hey, move that ass up again. You’re not doing it right!</em> ');
      }
      text(' ');
      if (s.descroll === 5) {
        html(
          '<strong>You:</strong> <em>' +
            'I wanna see your butt-crack as you blow me, and I’m not seeing it now. You can do better!</em>',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.analnow === true) {
      text(' ');
      if (s.descroll === 1) {
        html(
          '<strong>You:</strong> <em>' +
            'I know my cock is hurting your ass, but you must push it out better. Pull it up against my cock!</em>' +
            ' ',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          '<strong>You:</strong> <em>' +
            'Come on, dance those buttocks around my cock! Stick your ass out better!</em> ',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          '<strong>You:</strong> <em>' +
            'I said stick your ass out! I wanna be as far inside it as I can while I fuck you!</em> ',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        html(
          '<strong>You:</strong> <em>' +
            'I want that tushy sticking out a lot better than this. Come on, bend your little hips girl!</em> ',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        html(
          '<strong>You:</strong> <em>' +
            "I’m not satisfied with how you're holding your little tushy. Come on girl, stick it out better for me!</em>",
        );
      }
      text(' ');
    }
    text(' ');
    s.saidpout = 8;
    text(' ');
  }
  text(' ');
  if (s.saidpout === 8 && s.comesfromchange === false) {
    text(' ');
    if (s.willpower <= 0) {
      text(' ');
      if (s.descroll2 === 1) {
        show(s.girlname, '$girlname');
        text(
          ' has corrected her ass-popping posture immensely, obviously afraid that she’s made you angry due to her earlier neglect of your command. ',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        show(s.girlname, '$girlname');
        text(' has made a hasty correction of her body posture and is once again sticking her ass out.');
      }
      text(' ');
      if (s.descroll2 === 3) {
        show(s.girlname, '$girlname');
        text(
          ' has corrected her body posture and is now stretching her ass out even better than before. She’s obviously afraid that her failure to listen has made you angry.',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        show(s.girlname, '$girlname');
        text(
          ' has corrected her body posture and sticks her ass out really good again, perhaps even a couple of inches better than before.',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        show(s.girlname, '$girlname');
        text(' has listened to your command and is once again sticking her tushy out in a very degrading posture, as ');
        if (s.oralnow === true) {
          text('she continues to take your cock in her mouth');
        } else {
          text('you continue to fuck her anus');
        }
        text('.');
      }
      text(' ');
      s.poutlearn += 1;
      text(' ');
      s.poutnow = true;
      text(' ');
      if (s.descroll2 === 2 || s.descroll2 === 3) {
        s.willpower -= 1;
      }
      text(' ');
      s.saidpout = 9;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && s.willpower >= 1) {
      text(' ');
      if (s.descroll2 === 1) {
        show(s.girlname, '$girlname');
        text(
          ' does another attempt and you get a pretty good result this time as her tushy goes way up, exposing the girl’s genitals completely as ',
        );
        if (s.analnow) {
          text('you continue to fuck her ');
          if (s.age <= 19) {
            text('teenage');
          }
          text(' ass with your ');
          if (s.cock >= 3) {
            text('grotesque');
          }
          text('cock.');
        } else {
          text('she continues to blow your ');
          if (s.cock >= 3) {
            text('grotesque');
          }
          text(' penis.');
        }
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('In her second attempt, ');
        show(s.girlnames, '$girlnames');
        text(
          ' ass goes all the way up and positions itself in a very satisfying way. Her butt-crack has opened up completely and you can now marvel at her most private parts without anything obstructing your view.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        show(s.girlname, '$girlname');
        text(
          ' caves and accepts your degrading command, Her tushy goes all the way up, almost causing her hips to tremble from effort.',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        show(s.girlname, '$girlname');
        text(
          " puts serious effort into a new attempt at sticking her ass out. But the girl's position is very uncomfortable - at least judging from her shivering legs. The result is satisfying, though, despite this, and her buttocks are now spread wide open and at your pleasure to gaze at.",
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text('You are satisfied with ');
        show(s.girlnames, '$girlnames');
        text(
          ' new attempt at rising her ass up. It’s now in a very outstretched position that totally exposes her genitals and butthole as ',
        );
        if (s.analnow) {
          text('you continue to ram it with your cock');
        } else {
          text('she continues to blow your penis');
        }
        text('.');
      }
      text(' ');
      s.poutlearn += 1;
      text(' ');
      s.poutnow = true;
      text(' ');
      if (s.descroll2 === 2) {
        s.willpower -= 1;
      }
      text(' ');
      s.saidpout = 9;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 1) {
      text(' ');
      if (s.willpower <= 29) {
        s.descroll2 += 1;
      }
      text(' ');
      if (s.willpower >= 40) {
        s.descroll2 -= 1;
      }
      text(' ');
      if (s.likesadist >= 20) {
        s.descroll2 += 2;
      }
      text(' ');
      if (s.descroll2 <= 1) {
        show(s.girlname, '$girlname');
        text(' ');
        if (s.analnow) {
          text('bends her head sideways and looks straight at you');
        } else {
          text('stops blowing your cock and give you an irritated glare.');
        }
        html('<br><br>');
        if (s.descroll === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'That’s it! I’ve had it with your perverse games! I’m not some fucking toy that you can play with!</em>' +
              ' ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>You’ve completely turned me off! I’m done!</em> ');
        }
        text(' ');
        if (s.descroll === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Can’t you just shut up! I’m not gonna expose myself like that!</em> ');
        }
        text(' ');
        if (s.descroll === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No! And I’m not in the mood for this anymore!</em> ');
        }
        text(' ');
        if (s.descroll === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I’ve had it! You’ve completely turned me off!</em> ');
        }
        html('<br><br><strong>The girl refuses to continue! She immediately cancels your intercourse!</strong> ');
        s.cancelact = true;
        text(' ');
        if (s.hadoral) {
          s.nooralday = true;
        }
        text(' ');
        if (s.hadanal) {
          s.noanalday = true;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower += 1;
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 2) {
        show(s.girlname, '$girlname');
        text(
          ' continues to be obstinate and does very little to perform what you’ve asked for. Her tushy remains relaxed.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('You see no change in ');
        show(s.girlnames, '$girlnames');
        text(' body posture as ');
        if (s.analnow) {
          text('you continue to ram her ass');
        } else {
          text('she continues to blow your cock');
        }
        text('. ');
      }
      text(' ');
      if (s.descroll2 === 4) {
        show(s.girlname, '$girlname');
        text(
          ' does very little to execute your commands. You notice a faint twitch in her abdominal muscles but she’s not sustaining any posture that’s even close to resembling what you asked for.',
        );
      }
      text(' ');
      if (s.descroll2 >= 5) {
        text('No matter how much you urge ');
        show(s.girlname, '$girlname');
        text(
          ' to stick her tushy up, she fails immediately to sustain it for more than five seconds each time. There’s probably nothing wrong with her will to obey – it’s more likely due to the girl’s poor endurance.',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.poutnow === true && s.saidpout === 10 && s.comesfromchange === false) {
    text(' ');
    if (s.willpower >= 35) {
      s.descroll += 1;
    }
    text(' ');
    if (s.poutlearn >= 8 && s.poutlearn <= 14 && s.descroll2 <= 2) {
      s.descroll -= 1;
    }
    text('  ');
    if (s.poutlearn >= 15 && s.descroll2 <= 3) {
      s.descroll -= 1;
    }
    text('  ');
    if (s.descroll <= 1) {
      show(s.girlname, '$girlname');
      text(' continues to stick her ass out with great effort.');
    }
    text(' ');
    if (s.descroll === 2) {
      show(s.girlname, '$girlname');
      text(
        ' continues to hold her ass out, only flinching for a couple of seconds when a trail of sweat tickles one of her pussy-lips.',
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text('Except a few shivers brought on by her over-exertion, ');
      show(s.girlname, '$girlname');
      text(' continues to hold her ass out in an unnatural position.');
    }
    text(' ');
    if (s.descroll === 4) {
      show(s.girlname, '$girlname');
      text(' continues to stick her ass out.');
    }
    text(' ');
    if (s.descroll === 5) {
      show(s.girlname, '$girlname');
      text(' really tries to stick her ass out as much as she can.');
    }
    text(' ');
    if (s.descroll >= 6) {
      text('You’re disappointed to see how ');
      show(s.girlname, '$girlname');
      text(' fails to sustain her body posture. Her ass is back in the same position as before you commanded her. ');
      s.saidpout = 11;
      s.poutnow = false;
    }
    text(' ');
  }
  text('  ');
  if (s.saidpout === 0 && s.poutlearn >= 15 && s.comesfromchange === false) {
    text(' ');
    s.saidpout = -1;
    text(' ');
    if (s.descroll2 === 1) {
      text('You no longer need to give ');
      show(s.girlname, '$girlname');
      text(
        ' the command to stick her butt out. She immediately bends her hips in a satisfying position as soon as your sexual act starts.',
      );
    }
    text(' ');
    if (s.descroll2 === 2) {
      text('Almost immediately as ');
      if (s.analnow) {
        text('you began fucking ');
        show(s.girlnames, '$girlnames');
        text(' ass');
      } else {
        show(s.girlname, '$girlname');
        text(' began sucking your cock');
      }
      text(
        ', the obedient girl sticks her ass out really good. She’s obviously adhered to your commands and no longer needs to be reminded.',
      );
    }
    text(' ');
    if (s.descroll2 === 3) {
      text('You’re pleased to see ');
      show(s.girlname, '$girlname');
      text(' sticking her ass out automatically; you obviously don’t need to command her anymore. ');
    }
    text(' ');
    if (s.descroll2 >= 4) {
      text('You’ve taught ');
      show(s.girlname, '$girlname');
      text(' well. She’s sticking her ass out really good, despite the fact that you haven’t commanded her to do so.');
    }
    text(' ');
  }
  text(' ');
  if (s.saidpout === -1 && s.comesfromchange === false) {
    text(' ');
    if (s.willpower >= 35) {
      s.descroll += 1;
    }
    text(' ');
    if (s.descroll <= 2) {
      s.willpower -= 1;
    }
    text(' ');
    if (s.descroll === 1) {
      show(s.girlname, '$girlname');
      text(' continues to stick her ass out, just like the obedient girl she is.');
    }
    text(' ');
    if (s.descroll === 2) {
      show(s.girlnames, '$girlnames');
      text(
        ' hips are shaking from the effort, but she continues to stick her ass out despite the tedious strain caused by her body posture.',
      );
    }
    text(' ');
    if (s.descroll === 3) {
      show(s.girlname, '$girlname');
      text(' sustains her body posture and sticks her ass up as ');
      if (s.oralnow) {
        text('she continues to suck your cock.');
      } else {
        text('you continue to hammer the girl’s ass with your cock.');
      }
    }
    text(' ');
    if (s.descroll === 4) {
      show(s.girlname, '$girlname');
      text(' continues to stick her ');
      if (s.body <= 2) {
        text('little');
      }
      text(' ass out – taking only a short rest for a couple of seconds every now and then.');
    }
    text(' ');
    if (s.descroll === 5) {
      show(s.girlname, '$girlname');
      text(
        ' does a great job sticking her ass out, despite the rather straining effort and degrading body posture she’s forced to endure. ',
      );
    }
    text(' ');
    if (s.descroll >= 6) {
      text('You’re very disappointed to see how ');
      show(s.girlnames, '$girlnames');
      text(' ass has reverted to a normal posture – some girls never learn!.');
      s.poutnow = false;
      s.saidpout = 6;
    }
    text(' ');
  }
}
