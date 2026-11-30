// Migrated from Twine passage "CommandSed".
import { el, html, include, s, setup, show, t, text } from '../../api';

export const meta = { name: 'CommandSed', tags: [] };

export default function p_CommandSed() {
  if (s.action6) {
    text(' ');
    include('SedRules');
    text(' ');
    if (s.event === 10) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 === 1) {
          text('Get all of your clothes off! I want your ass completely naked!');
        }
        text(' ');
        if (s.descroll2 === 2) {
          if (s.age >= 19) {
            text('Get naked! Come on!');
          } else {
            text('I want that sweet, teenage ass of yours completely naked! Take your clothes off!');
          }
        }
        text(' ');
        if (s.descroll2 === 3) {
          text("I want you naked! There shouldn't be a single thread ");
          if (s.body >= 2) {
            text('on your body');
          } else {
            text('on that cute little body of yours!');
          }
          text('! ');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('Get undressed! Now! I wanna thoroughly inspect my property.');
        }
        text(' ');
        if (s.descroll2 === 5) {
          text('Lose that stuff. I want ');
          if (s.age >= 20) {
            text('you');
          } else {
            text('your teenage tits bouncing around');
          }
          text(' naked! Come on!');
        }
        text(' ');
      });
      html('<br><br>');
      if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        text(' ');
        if (s.descroll === 1) {
          text('Your obedient ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(' reacts instantly and removes all of her clothes. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('There’s no hesitation as your ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(' starts to strip her garments.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('The girl listens to your command without any hesitation and immediately sheds her clothes. ');
        }
        text(' ');
        if (s.descroll >= 4) {
          text('The girl ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
            text('seems to shiver from arousal and looks at you with a suggestive gaze');
          } else {
            text('shivers and hesitates for a moment');
          }
          text(' before removing her clothes.');
        }
        html('<br><br>');
        show(s.girlname, '$girlname');
        text(' is now completely naked.  ');
        s.ubody = 0;
        text(' ');
        s.bra = 0;
        text(' ');
        s.panties = 0;
        text(' ');
        s.pants = 0;
        text(' ');
        if (s.descroll >= 4 && s.willpower >= 20) {
          html('<br><br>Her <strong>WILLPOWER</strong> has decreased!');
          s.willpower -= 1;
          text(' ');
          if (s.traitsub >= 50) {
            s.willpower -= 1;
          }
          text(' ');
        }
        text(' ');
        s.getnaked = true;
        text(' ');
        s.humiliation += 1;
        text(' ');
      }
      text(' ');
      if (
        s.chance <= 0 &&
        s.willpower >= 1 &&
        s.willpower <= 29 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
      ) {
        text(' ');
        if (s.descroll <= 2) {
          s.event = 11;
        }
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl reacts with horror as the humiliating command sinks in, but instead of obeying, she looks at you with pleading eyes: ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl’s face fills up with fear in response to your humiliating command. She shakes her head and looks at you with pleading eyes:',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('Your command terrifies the girl, who begins to ');
          if (s.arousal <= 1) {
            text('sob and shiver from fear');
          } else {
            text('shiver from both fear and excitement');
          }
          text(
            ". But she understands that there's little to do about it and starts removing her clothes, slowly and hesitantly. ",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          show(s.girlname, '$girlname');
          text(' freezes as your dominant words strike her right down to her soul. The ');
          if (s.arousal <= 0) {
            text('sobbing');
          }
          text(' girl gives in after a moment of hesitation and starts to undress. ');
        }
        text(' ');
        if (s.event === 11) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Please, do I really have to? It doesn’t feel right!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('No please, I don’t want you to… to rape me! I beg you! ');
              if (s.body === 1 && s.masterage >= 40) {
                text("I'm just a young girl and you're an old man… This is so wrong!");
              }
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('This isn’t right, please ');
              show(s.callname, '$callname');
              text('… Please stop talking to me like that.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                'What are you trying to do? What do you want to do with me? Please, just… Can’t we do something else?',
              );
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Please, I… I don’t want to! I beg you! Are you… are you going to rape me?');
            }
            text(' ');
          });
          text(' ');
          s.arousal -= 1;
          text(' ');
        }
        text(' ');
        if (s.descroll >= 3) {
          html('<br><br>');
          show(s.girlname, '$girlname');
          text(' is now completely naked.  ');
          s.ubody = 0;
          text(' ');
          s.bra = 0;
          text(' ');
          s.panties = 0;
          text(' ');
          s.pants = 0;
          text(' ');
          s.getnaked = true;
          text(' ');
        }
        text(' ');
        if (s.descroll >= 4 && s.willpower >= 14) {
          html('<br><br>Her <strong>WILLPOWER</strong> has decreased!');
          s.willpower -= 1;
          text(' ');
          if (s.traitsub >= 50) {
            s.willpower -= 1;
          }
          text('  ');
        }
        text(' ');
        s.humiliation += 3;
        text(' ');
        s.masterlove -= 4;
        text(' ');
        s.stampoints -= 1;
        text(' ');
        if (s.traitjaded <= 5) {
          s.happiness -= 5;
        } else {
          s.happiness -= 2;
        }
        text(' ');
        s.scarefactor += 1;
        text(' ');
        s.arousal -= 1;
        text(' ');
      }
      text(' ');
      if (
        s.chance <= 0 &&
        s.willpower >= 30 &&
        s.willpower <= 39 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
      ) {
        text(' ');
        if (s.descroll === 1) {
          text('The girl looks at you with both fear and resentment. She’s obviously not going to follow your orders.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('The girl shakes her head and gives you an angry look.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('The girl crosses her arms in an obvious display of disobedience.');
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'The girl doesn’t know whether to laugh or display fear; but she’s obviously not going to obey any of your commands right now.',
          );
        }
        html('<br><br>');
        if (s.arousal <= 2 && s.masterlove <= 59) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('No… Please, don’t ask me to do that again! Ever.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('I… I… refuse! I don’t like it when you talk to me like that!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (s.masterlove >= 10) {
                text('You don’t have to sound so rude. That attitude will never get a woman to take her clothes off!');
              } else {
                text('Fuck you asshole! You don’t own me!');
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('You gotta be kidding me? Please… No, I refuse!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('No… No way I’m gonna do that just because you command me!');
            }
            text(' ');
          });
          text(' ');
          s.masterlove -= 2;
          text(' ');
          if (s.traitjaded <= 5) {
            s.happiness -= 2;
          } else {
            s.happiness -= 1;
          }
          text(' ');
          s.scarefactor += 1;
          text(' ');
        }
        text(' ');
        if (s.arousal >= 3 || s.masterlove >= 60) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('You’re rushing it! Please, let’s just take it slow, okay?');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('No… Not yet! Can’t we… just cuddle instead?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I… I don’t like it when you talk to me in that tone.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('You’re moving too fast! Let’s cuddle some more first, okay?');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('I don’t like that attitude… It’s a real turn-off!');
            }
            text(' ');
          });
          text(' ');
        }
        s.masterlove -= 2;
        s.humiliation += 1;
        s.stress += 1;
        s.event = 13;
        html('<br><br>');
        show(s.girlname, '$girlname');
        html(' refuses to remove her clothes. Her <strong>Affection (-2)</strong> toward you has decreased! ');
      }
      text(' ');
      if (s.chance <= 0 && s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        if (s.descroll === 1) {
          text('The ');
          if (s.body <= 1) {
            text('little');
          }
          text(' girl takes a few steps back and looks at you with anger and discontent.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'Your words lack sufficient impact, and the girl can easily shake them off. She gives you an overconfident grin while saying: ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'You fail to dominate the girl, who interrupts your attempt at scolding her with an even more powerful set of words:',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'The girl just laughs and looks at you with pity and resentment. She answers you in a contemptuous tone:',
          );
        }
        html('<br><br>');
        if (s.masterlove <= 9) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('You’re pathetic! ');
              if (s.masterage >= 46) {
                text('An old perv,');
              } else {
                text('A fucking lunatic');
              }
              text(' that can’t get laid! Just leave me alone, okay!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('You’re just ');
              if (s.masterage >= 46) {
                text('an old creep');
              } else {
                text('a fucking nobody');
              }
              text(' and you’ll never have power over me!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Just leave me the fuck alone, okay, asshole!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                'You… You’re such a fucking asshole, and I’ll never… OBEY you or become your fucking sex slave. You hear that?',
              );
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('I’ll never do as you say. Fucking perv! Just leave me alone!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 10) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text("Nope, ain't gonna happen! You’ll have to visit Furry’s if you’re gonna pull that shit on a girl…");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('You really don’t fucking know how to treat a girl, do you? Just… No, just get out of my face!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('You’re really awkward! Do you think I wanna fuck with you now, after you said that shit?');
            }
            text(' ');
            if (s.descroll2 === 4) {
              if (s.girlid !== 2) {
                text('Stop it! Just leave me alone, please!');
              } else {
                text(
                  "What's this? Haha, I've had many men on the streets begging for me to strip. If you're not careful, I'll give your balls a good stomping with my boot!",
                );
              }
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('You’re really creepy… That shit won’t work on this girl! Better learn that!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        s.masterlove -= 8;
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.stress += 1;
        text(' ');
        s.scarefactor += 2;
        text(' ');
        s.arousal -= 4;
        text(' ');
        s.refuse6 = true;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        t.raanaRealCorrGuard109_8 =
          !setup.raanaLaraPendingV1699(t.npc) || (s.chance >= 1 && s.willpower >= 1 && s.likesadist <= 39);
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl becomes overly excited as you sound just dominating enough to arouse her. She starts to undress with shivering hands…',
          );
          s.arousal += 2;
          if (t.raanaRealCorrGuard109_8) {
            s.likesadist += 1;
          }
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl actually takes her clothes off, either out of fear or because of an embarrassing arousal, and positions her naked body just a few feet away from you.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(' There’s something in your voice that forces ');
          show(s.girlname, '$girlname');
          text(
            " to obey. She slowly takes her clothes off and positions her shivering body, which's now completely nude, just a few yards away from you. The girl isn’t shy; she’s just standing there and doesn't even attempt to cover her body's more private parts. ",
          );
          s.arousal += 2;
          if (t.raanaRealCorrGuard109_8) {
            s.likesadist += 1;
          }
          text(' ');
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'You notice a strained expression of fear running through the girl’s face. And after letting out a troublesome sigh, she actually starts to undress.',
          );
        }
        html('<br><br>');
        show(s.girlname, '$girlname');
        text(' is now completely naked.  ');
        s.ubody = 0;
        text(' ');
        s.bra = 0;
        text(' ');
        s.panties = 0;
        text(' ');
        s.pants = 0;
        text(' ');
        if (s.willpower >= 10 && s.descroll === 3) {
          html('<br><br>Her <strong>WILLPOWER (-1)</strong> has decreased!');
        }
        text(' ');
        if (s.afraid <= 4) {
          html('<br><br> You have increased ');
          show(s.girlnames, '$girlnames');
          html(' <strong>Fear (+1)</strong>! ');
          s.afraid += 1;
          text(' ');
        }
        text(' ');
        if (s.traitsub >= 50) {
          s.willpower -= 1;
        }
        text(' ');
        if (s.willpower >= 10 && s.descroll === 3) {
          s.willpower -= 1;
        }
        text(' ');
        s.getnaked = true;
        text(' ');
        s.masterlove -= 1;
        text(' ');
        s.humiliation += 4;
        text(' ');
        s.stampoints -= 1;
        text(' ');
        s.arousal -= 1;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.event === 12) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'Your master wants your ass ready to take whenever I want to use it! Get naked now or fucking face the consequences!',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('I won’t ask you again, ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text('. Get your ass naked!');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'I’ll punish you severely if you don’t obey. Now I’ll ask you again. Get your clothes off. Immediately!',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('You want me to rip your clothes off instead? Get your butt naked, ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text('! Or face the consequences!');
        }
        text(' ');
        if (s.descroll2 === 5) {
          text('I am your owner, and your body belongs to me. Now get naked, or you’ll be sorry.');
        }
        text(' ');
      });
      html('<br><br>');
      if (s.descroll === 1) {
        text('Your determination overwhelms the girl who finally complies and starts to remove her clothes.');
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          ' Your words are enough to startle the girl, and she starts to remove her clothes while shivering from despair and resignation. ',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          ' The girl twitches in fear and becomes overwhelmed by your masculine dominance. She complies and starts to undress. ',
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        text(
          'Your booming words overwhelm the girl, and she takes a few steps back from the unexpected flash of dominance. However, the fear of repercussions becomes too great, causing her to slowly undress.',
        );
      }
      html('<br><br>');
      show(s.girlname, '$girlname');
      text(' is now completely naked.  ');
      s.ubody = 0;
      s.bra = 0;
      s.panties = 0;
      s.pants = 0;
      html('<br><br> Her <strong>Affection (-6)</strong> toward you has significantly decreased! ');
      if (s.descroll4 >= 4 && s.willpower >= 10) {
        html('<br><br>The girl’s <strong>WILLPOWER</strong> has decreased!');
        s.willpower -= 1;
        if (s.traitsub >= 50) {
          s.willpower -= 1;
        }
        text(' ');
      }
      text(' ');
      s.masterlove -= 6;
      text(' ');
      if (s.traitjaded <= 5) {
        s.happiness -= 3;
      } else {
        s.happiness -= 1;
      }
      text(' ');
      s.scarefactor += 1;
      text(' ');
      s.stampoints -= 1;
      text(' ');
      s.event = 0;
      text(' ');
    }
    text(' ');
    if (s.event === 14) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'That attitude’s gonna earn you some new lashes. If you don’t get those fucking clothes off right away!',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('Hey ');
          if (s.body === 1) {
            text('little');
          }
          text(
            ' princess, I’m your fucking master and you’re gonna do as I tell you! Get that cute butt of yours naked and ready, or you’ll be fucking sorry!',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('I wanna see that ');
          if (s.age <= 18) {
            text('young');
          }
          text(' body stripped right away! Don’t mess with me, or you’ll be sorry!');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('That sweet ');
          if (s.body <= 2) {
            text('little');
          }
          text(
            " mouth of yours needs a good washin'! I‘m gonna cleanse it with my cum if you don’t get naked right away!",
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          text(
            'Don’t disobey me again! Do you wanna spend the night getting lashed by my belt? I can make it happen if you don’t fucking do as I tell you!',
          );
        }
        html('<br><br>');
      });
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl begins to sob and yelp as your words have their desired effect on her. She starts to undress with hurried motions and stands exposed in front of you after less than 15 seconds. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl backs away, overwhelmed by fear and anxiety. She starts to undress while asking for your forgiveness: ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl cannot withstand your dominating stare and avoids your glare. Eyes downcast, she starts to undress while begging for your forgiveness:',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text('The girl understands that she’s treading on thin ice and immediately starts to undress. ');
        }
        text(' ');
        if (s.descroll >= 2) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('I… I’m so sorry… I’ll get on it right away. Please, don’t just hurt me!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Okay, okay, I get it. I get it! I’m really sorry if I’ve upset you! ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I’m sorry, ');
              show(s.callname, '$callname');
              text(', I’ll do it. I’ll do as you say!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I… I’m sorry if I’ve offended you. I need to learn how to show you more respect…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Please, I’ll do it, just don’t hurt me! I’m sorry if I’ve offended you… ');
            }
            text(' ');
          });
          text(' ');
        }
        html('<br><br>');
        show(s.girlname, '$girlname');
        text(' is now completely naked.  ');
        s.ubody = 0;
        s.bra = 0;
        s.panties = 0;
        s.pants = 0;
        html('<br><br>');
        if (s.descroll2 === 5) {
          html(
            'Her <strong>WILLPOWER (-2)</strong> and her <strong>Affection (-3)</strong>' +
              ' toward you have decreased!',
          );
        }
        text(' ');
        if (s.afraid <= 6) {
          html('<br><br> You have managed to increase ');
          show(s.girlnames, '$girlnames');
          html(' <strong>Fear (+1)</strong>! ');
          s.afraid += 1;
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 5 && s.willpower >= 20) {
          s.willpower -= 2;
        }
        text(' ');
        s.getnaked = true;
        text(' ');
        s.humiliation += 4;
        text(' ');
        s.stampoints -= 1;
        text(' ');
        s.masterlove -= 3;
        text(' ');
        if (s.traitjaded <= 5) {
          s.happiness -= 3;
        } else {
          s.happiness -= 1;
        }
        text(' ');
        s.scarefactor += 1;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl remains unaffected, looking at you with even more resentment than before. You’ve obviously failed to dominate her.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('Your words sound hollow and fail to affect the girl, who remains defiant.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You fail to crush ');
          show(s.girlnames, '$girlnames');
          text(
            ' disobedience. She remains in her defiant posture and looks at you with even more resentment than before.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'The girl starts to shiver from a mix of anger and fear. She still resists your commands, however, and will not agree to get naked in front of you!',
          );
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('You’re such a loser! Don’t try to scare me like that again!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('You’re really lame, you know that? Just leave me alone, okay!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Leave me alone, please! You’re not scaring me, loser!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Just get off my face, asshole! I won’t listen to you!');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('You’re really pathetic! Just leave me alone, okay?');
          }
          text(' ');
        });
        html('<br><br>');
        el('b', {}, () => {
          el('em', {}, () => {
            text('You cannot continue to threat or persuade ');
            show(s.girlname, '$girlname');
            text(' with words! She will not agree to your commands. Her WILLPOWER is still too high.');
          });
        });
        text(' ');
        s.refuse6 = true;
        text(' ');
        s.arousal -= 3;
        text(' ');
        s.masterlove -= 6;
        text(' ');
        if (s.traitjaded <= 5) {
          s.happiness -= 3;
        } else {
          s.happiness -= 1;
        }
        text(' ');
        s.scarefactor += 2;
        text(' ');
        s.humiliation += 3;
        text(' ');
        s.stress += 2;
        text(' ');
      }
      text(' ');
      s.event = 0;
      text(' ');
      s.aggroround = 0;
      text(' ');
      s.talkround = 0;
      text(' ');
    }
    text(' ');
    if (s.event === 20) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 === 1) {
          text('Turn around, bend over and spread your butt for me. I wanna inspect your little hiney! ');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('Now I wanna see and inspect some ');
          if (s.age <= 18) {
            text('teenage');
          } else {
            text('sweet');
          }
          text(' ass. Turn around and spread your ');
          if (s.body <= 3) {
            text('little');
          }
          text(' butt for me! ');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('Bend over ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(', and spread those asscheeks for me!');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('Turn around and open your buttocks! I’m gonna look at your ass!');
        }
        text(' ');
        if (s.descroll2 === 5) {
          text(
            'Now that you’re naked, I want you to turn around and bend over for me. Make sure you spread those sweet buttocks of yours, I wanna look at some ass!',
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        text(' ');
        if (s.descroll === 1) {
          text('Your undressed ');
          if (s.body <= 2) {
            text('little');
          }
          text(' ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(' turns around immediately and bends over.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('There’s no hesitation as the girl turns around and sticks her ass out really good. ');
          if (s.body <= 1 && s.analxp <= 20 && s.analwear <= 14) {
            text("It's tiny and tight, obviously still unabused by her master's cock.");
          }
        }
        text(' ');
        if (s.descroll === 3) {
          text('The girl turns around and bends over ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            text('after a long, agonizing sigh');
          } else {
            text('after taking a few breaths of almost uncontrollable arousal');
          }
          text('.');
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'The embarrassed and naked girl accepts that you’re about to humiliate her even more as she turns around and bends over, while touching herself in a suggestive way.',
          );
        }
        html('<br><br>');
        if (s.descroll2 === 1) {
          text('She then spreads her buttocks apart and reveals every crevice of her anal and vaginal cavity to you.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('She then uses her hands to pull her ');
          if (s.body <= 2) {
            text('small');
          }
          text(' buttocks apart, revealing a well-lubricated anus and the slit of a juicy, pinkish pussy.');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'She then spreads her buttocks apart, using both of her hands, allowing you to inspect every small crevice of her anus and pussy.',
          );
        }
        text(' ');
        if (s.descroll2 >= 4) {
          text(
            'She then exposes her anus and pussy in front of you by pulling one of her butt-cheeks to the side with her hand.',
          );
        }
        text(' ');
        if (s.descroll2 <= 3) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll4 === 1) {
              text('I’m ready for you, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll4 === 2) {
              text('You like your ');
              if (s.wsex >= 1) {
                text("wife's");
              } else {
                text("slave's");
              }
              text(' ass, ');
              show(s.callname, '$callname');
              text('?');
            }
            text(' ');
            if (s.descroll4 === 3) {
              text('Do you want to… fuck my little ass, ');
              show(s.callname, '$callname');
              text('?');
            }
            text(' ');
            if (s.descroll4 === 4) {
              text('Am I pleasing to you, ');
              show(s.callname, '$callname');
              text('? ');
              if (s.body <= 2) {
                text('You like my tight little ass?');
              }
            }
            text(' ');
            if (s.descroll4 === 5) {
              text('Do you like my pussy, master?');
            }
            text(' ');
          });
          text(' ');
        }
        html('<br><br>');
        s.pic = 74;
      }
      text(' ');
      if (
        s.chance <= 0 &&
        s.willpower >= 1 &&
        s.willpower <= 39 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
      ) {
        text(' ');
        if (s.descroll === 1) {
          text('The girl shakes her head. She’s not interested in your proposal and refuses to obey!');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'There girl looks at you in terror but refuses to obey. Her anger over the lewd command is obviously greater than her fright.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The naked girl doesn’t know what to do at first. But your lewdness summons an anger inside her that ultimately causes her to launch into protest:',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          show(s.girlname, '$girlname');
          text(
            ' becomes nauseous as you overwhelm her with your despicable proposal. She shakes her head and backs away while shouting:',
          );
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll4 === 1) {
            text('No, I refuse. Please! Stop tormenting me. I’m not your fuck-toy!');
          }
          text(' ');
          if (s.descroll4 === 2) {
            text('You ');
            if (s.masterage >= 46) {
              text('old');
            } else {
              text('sick');
            }
            text(' perv! I’ll never do that!');
          }
          text(' ');
          if (s.descroll4 === 3) {
            text('Please, no. I’m not a fuck-toy. I… You must respect that!');
          }
          text(' ');
          if (s.descroll4 === 4) {
            text('Are you serious? I’m not your cattle. Please, just leave me alone!');
          }
          text(' ');
          if (s.descroll4 === 5) {
            text('You can’t be serious. I beg you. Don’t do this to me!');
          }
          text(' ');
        });
        text(' ');
        s.event = 21;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.scarefactor += 2;
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.arousal -= 2;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0 && s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        if (s.descroll === 1) {
          text('The girl looks at you with defiance and dismay.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('The girl gasps in shock at the lewdness of your command.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('The butt-naked girl backs away and looks at you with anger and resentment.');
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "Your lewdness shocks the girl but she's courageous enough to laugh in response to your command. She utters in a defying voice:",
          );
        }
        html('<br><br>');
        if (s.masterlove <= 9) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll4 === 1) {
              text('Haha. Pathetic! I won’t let you treat me like some piece of fuck-meat! This ends now!');
            }
            text(' ');
            if (s.descroll4 === 2) {
              text('Shut the fuck up! I’ll never do something like that, not in front of you!');
            }
            text(' ');
            if (s.descroll4 === 3) {
              text('Haha! You can’t be fucking serious, you ');
              if (s.masterage >= 46) {
                text('old');
              } else {
                text('sick');
              }
              text(' perv! Leave me alone!');
            }
            text(' ');
            if (s.descroll4 === 4) {
              text('Fucking loser. I’ll never do something so humiliating like that. Who do you think you are?');
            }
            text(' ');
            if (s.descroll4 === 5) {
              text('I regret ever getting my butt naked for you! This is over!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 10) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll4 === 1) {
              text('You’re really kinky! Haha, no, I won’t do it. It’s too much!');
            }
            text(' ');
            if (s.descroll4 === 2) {
              text('Haha! That’s a little too much for me, okay? ');
            }
            text(' ');
            if (s.descroll4 === 3) {
              text(
                'Hey, this is going too far. Then what? You just gonna fuck my ass? Spank me? I’m not up for that right now.',
              );
            }
            text(' ');
            if (s.descroll4 === 4) {
              text('Haha! Hey, you just want an excuse to butt-fuck me. Not gonna happen, mister!');
            }
            text(' ');
            if (s.descroll4 === 5) {
              text('What? Haha, no. That’s just… No, this doesn’t feel right. I won’t let you humiliate me like that.');
            }
            text(' ');
          });
          text(' ');
        }
        html('<br><br>');
        el('b', {}, () => {
          el('em', {}, () => {
            show(s.girlname, '$girlname');
            text(" refuses! Threats cannot affect her WILLPOWER. It's still too high!  ");
          });
        });
        text(' ');
        s.refuse6 = true;
        text(' ');
        s.masterlove -= 4;
        text(' ');
        s.scarefactor += 2;
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.happiness -= 1;
        text(' ');
        s.arousal -= 3;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        t.raanaRealCorrGuard109_9 =
          !setup.raanaLaraPendingV1699(t.npc) || (s.chance >= 1 && s.willpower >= 1 && s.likesadist <= 39);
        text(' ');
        s.pic = 74;
        text(' ');
        if (s.descroll === 1) {
          text(
            "The girl is either awkwardly aroused or too afraid to object. She turns her naked body around, bends over, and spreads her buttocks wide open in front of you. Her anus and pussy are now completely exposed, and you're able to appreciate the entirety of ",
          );
          show(s.girlnames, '$girlnames');
          text(' fuck-holes.');
          s.arousal += 2;
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "You notice a spark of something submissively arousing in the girl’s eyes as your dominating words sink in. She turns around, bends over, and spreads her buttocks apart without hesitation. It's obvious that by her reaction she is agreeable, and her body almost begs you to continue degrading her.",
          );
          s.arousal += 3;
          if (t.raanaRealCorrGuard109_9) {
            s.likesadist += 2;
          }
        }
        text(' ');
        if (s.descroll === 3) {
          text('Fear and terror saturates ');
          show(s.girlnames, '$girlnames');
          text(
            " face as your words sink in. She has no other choice than to turn over and do as you say. A few seconds after you've issued your command, the girl, trembling with nervousness, pulls away her two butt-cheeks and reveal a pair of pinkish holes.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            ' A mix of fear and submissiveness saturates the girl as your words sink in, but she complies and bends over. However, ',
          );
          show(s.girlname, '$girlname');
          text(
            " needs to take a firm hold around her buttocks to make you pleased with her exposure, and you demand an almost painful butt-spreading before the girl's beautiful body crevasses open themselves in a satisfying way. ",
          );
        }
        html('<br><br>');
        if (s.descroll <= 2) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll4 === 1) {
              text('Please… be gentle…');
            }
            text(' ');
            if (s.descroll4 === 2) {
              text('You… (sigh) You like… what you see?');
            }
            text(' ');
            if (s.descroll4 === 3) {
              text('Mmh…. You like what you see? Is this enough?');
            }
            text(' ');
            if (s.descroll4 === 4) {
              text('Is this good enough? Aoow… (whispering) please… fuck me hard… take me in the ass… ');
              s.specialsex = true;
            }
            text(' ');
            if (s.descroll4 === 5) {
              text('This feels so embarrassing… but also so… nice… mmmh…');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.descroll >= 3) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll4 === 1) {
              text('Please… I… Don’t hurt me, okay? You… You have to promise that!');
            }
            text(' ');
            if (s.descroll4 === 2) {
              text("I’m really uncomfortable. Please, just take a quick look… It's really embarrassing!");
            }
            text(' ');
            if (s.descroll4 === 3) {
              text('Are you satisfied? Please, I beg you, this is really awkward.');
            }
            text(' ');
            if (s.descroll4 === 4) {
              text('Mmh… Oww… (frowning) I… This doesn’t feel right. I feel so embarrassed.');
            }
            text(' ');
            if (s.descroll4 === 5) {
              text("This feels really wrong. Please, sir, are you done? I'm really embarrassed.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.event === 22) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'I said bend the fuck over and spread that butt open! You’ll be fucking sorry if you don’t do as I say!',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('I’ll tie you up then and whip that disobedient ');
          if (s.age <= 19) {
            text('teenage');
          }
          text(' ass of yours! You want that? You’ll get it if you don’t bend over right fucking now! ');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('I’ll make you beg me to fuck your ');
          if (s.age <= 19) {
            text('teenage');
          }
          text(' ass if you don’t do as I say… Right now! You want me to fetch my belt? I can do that right away! ');
          if (s.ownwhipstick === true) {
            text('Or the whip? Would you like to get lashed by my cane?');
          }
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'You have to learn how to obey! I’ll whip you really fucking hard next time you refuse me! Now, bend the fuck over!',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          text(
            "If you don’t do as I say, I'll whip you so hard that you'll be beggin' me to fuck you! You want that? You want me to tie you up like a real fuck-toy?",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'Your words succeed in dominating the girl, who starts to whimper. She turns around, bends over, and reluctantly opens her ass, making you able to see every crease of her anal and vaginal cavity.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "Your dominance completely overwhelms the girl, who quickly caves in to her master's will. She begs for mercy as she turns around and opens her buttocks for you:",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl surrenders and starts to sob as your dominating presence completely overwhelms her. She turns around, bends over, and opens her butt in front of you.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'The girl quickly surrenders, turns around, bends over, and spreads her buttocks wide apart. You notice how her hands are trembling from fear and regret for ever having opposed you.',
          );
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll4 === 1) {
            text('Please… (sob). Please, I beg you, don’t rape me… ');
            if (s.body <= 1) {
              text('I’m too young, my body won’t be able to take it!');
            }
          }
          text(' ');
          if (s.descroll4 === 2) {
            text(
              '(Sobbing) Please, don’t rape me in the ass. I beg you, take my pussy if you’re gonna fuck me… Take me in the pussy, please. ',
            );
            s.specialpussysex = true;
          }
          text(' ');
          if (s.descroll4 === 3) {
            text('(Sobbing) What… what are you gonna do to me?');
          }
          text(' ');
          if (s.descroll4 === 4) {
            text('I’m so scared, ');
            show(s.callname, '$callname');
            text('. Please, don’t hurt me! Sorry for everything, I didn’t mean to offend you!');
          }
          text(' ');
          if (s.descroll4 === 5) {
            text('I’m… (sobbing) I’m really sorry if I’ve offended you! Please forgive me!');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.descroll4 === 5) {
          show(s.girlnames, '$girlnames');
          text(' ');
          el('strong', {}, () => {
            text('WILLPOWER (');
            if (s.traitsub <= 49) {
              text('-2');
            } else {
              text('-3');
            }
            text(')');
          });
          text(' has decreased!');
        }
        text(' ');
        if (s.afraid <= 6) {
          html('<br><br> You have also increased ');
          show(s.girlnames, '$girlnames');
          html(' <strong>Fear (+1)</strong>! ');
          s.afraid += 1;
          text(' ');
        }
        text(' ');
        if (s.traitsub >= 50) {
          s.willpower -= 1;
        }
        text(' ');
        s.humiliation += 4;
        text(' ');
        if (s.descroll4 === 5 && s.willpower >= 20) {
          s.willpower -= 2;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        if (s.traitjaded <= 5) {
          s.happiness -= 5;
        } else {
          s.happiness -= 2;
        }
        text(' ');
        s.stress += 1;
        text(' ');
        s.stampoints -= 1;
        text(' ');
        s.arousal -= 1;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        if (s.descroll === 1) {
          text('The girl is on the border of breaking but succeeds in withstanding your attempt at dominating her.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You cannot break the girl’s willpower. She continues to be disobedient. ');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'You’re not able to scare the girl into submission. She stares at you with a defiant look and says aloud:',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text('The girl is unyielding and refuses to take the humiliation you have thrust upon her.');
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll4 === 1) {
            text('I WON’T DO IT! Is that too hard to understand?');
          }
          text(' ');
          if (s.descroll4 === 2) {
            text('Stop it! Just fucking leave me alone!');
          }
          text(' ');
          if (s.descroll4 === 3) {
            text('You’re just a pathetic loser! Stop telling me what to do!');
          }
          text(' ');
          if (s.descroll4 === 4) {
            text('I fucking hate you! Leave me alone!');
          }
          text(' ');
          if (s.descroll4 === 5) {
            text('You’re just a sad, little man, that’s never gonna get laid!');
          }
          text(' ');
        });
        text(' ');
        s.masterlove -= 9;
        text(' ');
        if (s.traitjaded <= 5) {
          s.happiness -= 3;
        } else {
          s.happiness -= 1;
        }
        text(' ');
        s.scarefactor += 2;
        text(' ');
        s.willpower += 1;
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.stress += 2;
        text(' ');
        s.arousal -= 2;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    s.aggroround = 0;
    text(' ');
    s.talkround = 0;
    text(' ');
  }
}
