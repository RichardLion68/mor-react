// Migrated from Twine passage "PutinTexts" (tags: nobr).
import { el, html, random, s, show, t, text } from '../../api';

export const meta = { name: 'PutinTexts', tags: ['nobr'] };

export default function p_PutinTexts() {
  s.descroll = random(1, 4);
  s.descroll2 = random(1, 4);
  s.descroll3 = random(1, 5);
  s.descroll4 = random(1, 6);
  if (s.toobig === true) {
    text(' ');
    if (s.descroll === 1) {
      text(
        "You attempt to ease the girl’s tight anus for a couple of seconds by stroking your massive cock up and down her butt-crack. Then suddenly, you make an unexpected quick thrust, hoping that she'll take the shaft better if you do it without the anxiety of preparing her for it. ",
      );
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        'You understand that the girl’s untrained ass will be stretched to its limit if you force your massive shaft inside her. Knowing this, you start massaging her butthole carefully with your fingers before attempting to force yourself through it. ',
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text(
        " You place your massive shaft between the girl’s buttocks and try to force it through her anus with speed, hoping she'll be less obstructive if you do it unexpectedly. ",
      );
    }
    text(' ');
    if (s.descroll === 4) {
      text('After massaging the girl’s ');
      if (s.body <= 1) {
        text('tiny');
      }
      text(
        ' anus with your thumb for a minute, you start forcing your massive cock inside her by churning and twisting it.',
      );
    }
    html('<br><br>');
    if (s.descroll2 === 1) {
      if (s.body <= 1) {
        show(s.girlnames, '$girlnames');
        text(
          " smallish features are not just in her appearance, however, they're also in her crevasses. You just can't fit your thick log inside the poor girl, no matter how much you push it back and forth over her sphincter.",
        );
      } else {
        show(s.girlnames, '$girlnames');
        text(
          " sphincter is cramping violently, though, making it impossible to penetrate her right now. You're too big!",
        );
      }
    }
    text(' ');
    if (s.descroll2 === 2) {
      text(' However, ');
      show(s.girlname, '$girlname');
      text(
        " screams out loud as her sphincter becomes strained to its absolute limit, and after a couple of more unsuccessful attempts, you understand that you're too big to penetrate her anally. ",
      );
    }
    text(' ');
    if (s.descroll2 === 3) {
      show(s.girlnames, '$girlnames');
      text(
        " sphincter trembles as your penis tries to pry it open, however, and you suspect that this'll require more than what the inexperienced girl can handle. You’re like a battering ram thrusting her anus repeatedly, and after several unsuccessful attempts, you understand that it’s physically impossible to penetrate her with your shaft right now. ",
      );
    }
    text(' ');
    if (s.descroll2 === 4) {
      text(' However, ');
      show(s.girlname, '$girlname');
      text(
        " is way too tight. You try to penetrate her repeatedly, but it's physically impossible to fit something so large inside such an untrained ass. ",
      );
    }
    html('<br><br> You need to increase ');
    show(s.girlnames, '$girlnames');
    html(
      ' <strong>Anal proficiency</strong>' +
        '! Use butt plugs to make her ass more flexible as your cock is too wide to fit. ',
    );
    s.pain += 1;
    text(' ');
  }
  text(' ');
  if (s.penetrateanal === true) {
    text(' ');
    if (s.analxp <= 5) {
      text(' ');
      show(s.girlnames, '$girlnames');
      text(
        ' so tight that you have to push and twist your cockhead repeatedly before her sphincter finally opens up. But your prize is worth it. A divine tightness embraces your cock as you slip inside the girl, in a way that you only get to feel when fucking inexperienced youngsters like this. ',
      );
      s.pain += 2;
    }
    text(' ');
    if (s.analxp >= 6 && s.analxp <= 9) {
      text(' ');
      show(s.girlnames, '$girlnames');
      text(
        " anus is very tight, and it's not without some effort that you push through her sphincter, which reluctantly opens with a gripping sensation that sends shivers through your cock as it slides deeper and deeper inside. ",
      );
      s.pain += 2;
    }
    text('  ');
    if (s.analxp >= 10 && s.analxp <= 19) {
      text('You push through ');
      show(s.girlnames, '$girlnames');
      text(
        " anus with some effort. It's still untrained and deliciously tight, kneading your shaft with slight cramps as the huge thing slides inside and buries itself deep in her intestines. ",
      );
      s.pain += 1;
    }
    text(' ');
    if (s.analxp >= 20 && s.analxp <= 29) {
      show(s.girlnames, '$girlnames');
      text(
        " ass is still tight and the girl's sphincter has some trouble taking your cock, judging from the flurry of spasms that runs along it when you bury yourself deep inside her. ",
      );
      s.pain += 1;
      text(' ');
    }
    text(' ');
    if (s.analxp >= 30 && s.analxp <= 35) {
      text(
        "The girl's ass is tight but has no trouble taking your cock after you've warmed it up with your thumb for a couple of seconds. It feels like a rubber band around your shaft after you've slipped it inside her – a perfect combination of anal experience and firmness.",
      );
    }
    text(' ');
    if (s.analxp >= 36 && s.analxp <= 49) {
      text('You have to do some churning over ');
      show(s.girlnames, '$girlnames');
      text(
        " butthole before your penis slips through the girl's anus and buries itself in her intestines. Her ass is tight, but no longer unfamiliar with taking cock.",
      );
    }
    text(' ');
    if (s.analxp >= 50 && s.analxp <= 79) {
      text(' You slip inside ');
      show(s.girlnames, '$girlnames');
      text(
        " anus with relative ease. It still offers you a sensation of tightness, but it's clear that her anal cavity is getting used to taking cock by now.",
      );
    }
    text(' ');
    if (s.analxp >= 80 && s.analxp <= 99) {
      text('Your cock slips inside ');
      show(s.girlnames, '$girlnames');
      text(
        " rectal cavity easily – it's clear that her ass is used to taking cock and that it has lost its youthful tightness.",
      );
    }
    text(' ');
    if (s.analxp >= 100) {
      text('Your penis slides into ');
      show(s.girlnames, '$girlnames');
      text(
        " rectum without resistance. It's like entering a well-trained and well-lubed pussy that opens up the moment your cockhead knocks on the door.",
      );
    }
    html('<br><br>');
    if (s.willpower <= 0) {
      text(' ');
      if (s.like === false) {
        text(' ');
        if (s.descroll === 1) {
          text('The girl shivers from discomfort but doesn’t object or resist in any way.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('She moans from discomfort but continues to hold her ass stretched out like an obedient fuck-toy.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl is clearly not comfortable. She's shivering and squinting her eyes shut as the sensation of your large shaft expands her beyond of what's natural. Despite this, she continues holding her ass out obediently.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text('She continues sticking her ass out just like the obedient ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(" you've trained her to be, despite obvious signs of discomfort and pain.");
        }
        html('<br><br>');
        if (s.descroll4 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Mmh... take my ass, ');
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
          html(' <em>Ahhh... ouch...</em>');
        }
        text(' ');
        if (s.descroll4 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            show(s.callname, '$callname');
            text('... Please be careful...');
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
            text('My ass is ready to be fucked, ');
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
            text('(Sobbing) My little ass is ready for you, ');
            show(s.callname, '$callname');
            text('... Aww… Oow…');
          });
        }
        text(' ');
        if (s.descroll4 === 6) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (s.age <= 19) {
              text('My teenage ass is… ');
              if (s.analwear >= 40) {
                text('oouch…');
              }
              text(' is ready to be fucked, ');
              show(s.callname, '$callname');
              text('.');
            } else {
              text('Oow… Take my ass, ');
              show(s.callname, '$callname');
              text('.');
            }
          });
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll === 1) {
          text(
            "The girl yelps as she's opened up from behind, but her ass remains stretched out, almost beckoning your penis to start fucking it.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "The girl turns her face toward you, smiling suggestively with an air of genuine arousal. She's probably looking forward to having her ass fucked.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('The girl turns her head and smiles at you, ready to begin.');
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "The girl lets out a sigh filled with suggestive arousal. She's probably looking forward to having her ass fucked.",
          );
        }
        html('<br><br>');
        if (s.descroll >= 2 && s.descroll !== 4) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll4 === 1) {
              text('Mmmh… Fuck me deep, daddy… Please, do me hard… Take my ass…');
            }
            text(' ');
            if (s.descroll4 === 2) {
              if (s.body === 1) {
                text('You must be careful, ');
                show(s.callname, '$callname');
                text(". My body is so small… I hope you'll enjoy fucking it.");
              } else {
                text('I love it when you fuck me in the ass, ');
                show(s.callname, '$callname');
                text('. Please, make me scream.');
              }
            }
            text(' ');
            if (s.descroll4 === 3) {
              if (s.cock >= 3) {
                text('Ooow… Your huge cock feels so good. It really fills me… Please, fuck me hard!');
              } else {
                text(
                  "Mmh… I love the feeling of your cock in my ass. Please, fuck me hard! Promise you'll fuck me hard, ",
                );
                show(s.callname, '$callname');
                text('!');
              }
            }
            text(' ');
            if (s.descroll4 === 4) {
              if (s.body <= 2 && s.analxp <= 49) {
                text('My little ass is really tight. Be careful fucking it!');
              } else {
                text('Oow, I love it when you butt-fuck me, ');
                show(s.callname, '$callname');
                text('. Take me hard!');
              }
            }
            text(' ');
            if (s.descroll4 === 5) {
              if (s.body <= 1) {
                text('My young, teenage body is yours to abuse, ');
                show(s.callname, '$callname');
                text('. Make me scream.');
              } else {
                text('I love the feeling of your cock in my ass, ');
                show(s.callname, '$callname');
                text('.');
              }
            }
            text(' ');
            if (s.descroll4 === 6) {
              text('This feels so good, ');
              show(s.callname, '$callname');
              text(". I hope you'll fuck your ");
              show(t.callit, '_callit');
              text(' for several hours! (Smiles) I deserve it.');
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
    if (s.willpower >= 1) {
      text(' ');
      if (s.like === false) {
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.pain += 1;
        text(' ');
        if (s.descroll === 1) {
          text(
            'The girl is clearly uncomfortable but doesn’t object other than becoming even more uneasy than before.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            ' The girl is stiff, uneasy, and not at all comfortable having your cock tunneling its way up her ass. But she remains intent on honoring her agreement to have anal sex with you and stays in her bent-down posture for now. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(' The girl squints her eyes shut, feeling very uncomfortable and uneasy. ');
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "The girl yelps out in discomfort when your cock starts slithering itself inside her ass. She's not liking this at all but is intent on honoring her agreement with you and remains with her ass stretched out.",
          );
          s.willpower -= 1;
        }
        html('<br><br>');
        if (s.descroll4 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Mm… No, be careful… Not too fast!</em>');
        }
        text(' ');
        if (s.descroll4 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ahhh... ouch...</em>');
        }
        text(' ');
        if (s.descroll4 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Please be careful now okay?</em>');
        }
        text(' ');
        if (s.descroll4 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Promise to be careful now, okay? My ass is hurting already.</em>');
        }
        text(' ');
        if (s.descroll4 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Do this really quick now, okay? My ass is already burning. ');
            if (s.cock >= 3) {
              text("You're actually too big for me.");
            }
          });
        }
        text(' ');
        if (s.descroll4 === 6) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (s.body <= 2) {
              text('Oow… Shit… I don’t like this. I don’t like this at all! Please be quick!');
            } else {
              text('You have to promise to be careful and not fuck me too hard now, okay?');
            }
          });
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll === 1) {
          text(
            "You feel a tremor running through the girl's legs as you park your ball-sack against her perineum. Judging from her continued outstretched ass, however, some part of ",
          );
          show(s.girlname, '$girlname');
          text(" is looking forward to what's about to happen.");
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl begins to touch herself as you park your ball-sack against her perineum, intent on letting this be a joyful ride for the both of you.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(" The girl begins to touch herself immediately after you've parked yourself inside her. ");
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "The girl welcomes your hardon with a moan of arousal. It's obvious that she's looking forward to what's about to happen.",
          );
        }
        html('<br><br>');
        if (s.descroll >= 3) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll4 === 1) {
              text('Yes fuck me hard… Mmmh…');
            }
            text(' ');
            if (s.descroll4 === 2) {
              text('Oh… My ass is sooo ready for you, ');
              show(s.callname, '$callname');
              text('…');
            }
            text(' ');
            if (s.descroll4 === 3) {
              text('Yess… Take me… Take me hard…');
            }
            text(' ');
            if (s.descroll4 === 4) {
              text('Wooo… Yeees… Please… fuck me hard in the ass…');
            }
            text(' ');
            if (s.descroll4 === 5) {
              text('Fuck me deep… Please, make me cum…');
            }
            text(' ');
            if (s.descroll4 === 6) {
              text('I wanna come… Please, fuck me deep… Fuck me deep in my ass…');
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
  }
  text(' ');
  if (s.penetratepussy === true) {
    text(' ');
    if (s.pussyscene3 === false) {
      text(' ');
      if (s.pussyscene1 === true) {
        s.pic = 17;
      }
      text(' ');
      if (s.pussyscene2 === true) {
        s.pic = 74;
      }
      text(' ');
      if (s.descroll === 1) {
        text('You push through ');
        show(s.girlnames, '$girlnames');
        text(
          " pussy-lips and feel them closing tightly around your shaft. You don’t stop until you reach the point of the girl's cervix, which pokes your cockhead the moment your ball-sack slaps against her perineum. ",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text('You plow through ');
        show(s.girlnames, '$girlnames');
        text(' ');
        if (s.body <= 2) {
          text('little');
        }
        text(' pussy and become incredibly aroused by the warm sensation as it embraces your shaft. ');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You split through ');
        show(s.girlnames, '$girlnames');
        text(' ');
        if (s.age <= 19) {
          text('teenage');
        }
        text(' pussy with your cock and bury its entire length inside her.');
      }
      text(' ');
      if (s.descroll === 4) {
        text(' Pushing through ');
        show(s.girlnames, '$girlnames');
        text(
          ' pussy is like opening a flower, whose petals stimulate the entire length of your shaft as you plow through her until you feel your cockhead poking her cervix. ',
        );
      }
      html('<br><br>');
      if (s.like === false && s.arousal <= 2) {
        text(' ');
        if (s.descroll2 === 1) {
          text("The girl's silent, probably preparing her mind for the intercourse that she agreed to participate in.");
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            " The girl has her eyes closed and seems to be drifting away mentally from your interaction – obviously not keen on participating emotionally in what's coming up. ",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('The girl looks uneasy and moans from pain as the sensation of your ');
          if (s.cock >= 2) {
            text('large');
          }
          text(' cock creates ripples of discomfort that run through her body.');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            "The girl shivers, obviously not at ease with what's coming up – but she's intent on honoring her duties and the agreement to have sex with you. ",
          );
          if (s.body === 1 && s.masterage >= 40 && s.likesadist <= 19) {
            text('However, the feeling of having an older man inside her is really appalling, especially considering ');
            show(s.girlnames, '$girlnames');
            text(" young age, and you notice that she's trembling from discomfort.");
          }
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            "She closes her eyes and smiles. The sensation of cock filling her womb with an alien warmth has rocked the girl's body with overwhelming arousal. ",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('The throbbing body of your ');
          show(t.callit, '_callit');
          text(', sealed together with her ');
          show(t.callyou, '_callyou');
          text(
            " through carnal penetration, beckons you to begin fucking her. She's obviously looking forward to what's coming up.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            "She reaches down to her pussy and pulls her fingers over the clitoris – obviously enticed and ready to participate in the carnal savagery that's coming up next.",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          html('The girl, feeling overly aroused, clears her throat and speaks out: <br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll4 === 1) {
              text('Please, fuck me, master, I beg you… Make me scream…');
            }
            text(' ');
            if (s.descroll4 === 2) {
              text('Oh… This will be so nice… I love it...');
            }
            text(' ');
            if (s.descroll4 === 3) {
              text('Yes… Take me… Take me hard…');
            }
            text(' ');
            if (s.descroll4 === 4) {
              text('Wooo… Yeees… Please… fuck my pussy…');
            }
            text(' ');
            if (s.descroll4 === 5) {
              text('Fuck me deep… Please, make me come!');
            }
            text(' ');
            if (s.descroll4 === 6) {
              text('I wanna cum… Please, ');
              show(s.callname, '$callname');
              text(', make me cum…');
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
    if (s.pussyscene3 === true) {
      text(' ');
      if (s.cock >= 3) {
        if (s.pussyxp >= 50) {
          s.descroll2 -= 1;
        }
        s.pussywear += 1;
        html('<br><br>');
        if (s.descroll2 <= 1) {
          text(
            " She lets out a shriek of pain as your massive cock opens her up completely. Her vagina adapts and embraces the log-like thing, but a shiver of uneasiness and discomfort continues to rock her hips after she's inserted it. ",
          );
          s.pussywear += 1;
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'She lets out a painful moan as the sensation of your enormous cock settles inside. Her knees clap against both sides of your torso, and her entire body shakes from discomfort for almost a minute after inserting your shaft.',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'Your massiveness overwhelms the girl, who starts trembling violently in response to the broadening sensation. ',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          html(
            'She crashes forward on top of you as the broadening sensation of your shaft becomes too much to handle. You have to help her back in position; a painful and trembling journey that resembles strapping an unwilling victim to an interrogation chair. <br>' +
              '<br>' +
              'But the ordeal concludes after 30 seconds, and her pussy can finally embrace your massive hardon – although with great uneasiness.',
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll2 === 1) {
          text('The girl sighs, either from discomfort or arousal, as your cock slides inside her.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            "It takes a couple of pushes before your cock plows through the girl's pussy and buries itself all the way to her cervix.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            "The girl moans as the sensation of your large cock settles inside her. It takes a couple of thrusts before the entire shaft nestles inside, and when it's settled, she bends forward, shaking, and gives you ",
          );
          if (s.like === false || s.masterlove <= 29) {
            text('an obedient');
          } else {
            text('a passionate');
          }
          text(' kiss on the lips.');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'The girl slides your shaft inside her pussy and lets it settle against the tip of her cervix. She moans, ',
          );
          if (s.like === false) {
            text('probably from discomfort,');
          } else {
            text('obviously aroused,');
          }
          text(' while slowly beginning to move her hips back and forth.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.putin === false && s.oralnow === true && t.cumaddict === undefined) {
    text(' ');
    if (s.masterfilth <= 49 && s.masterfilth >= 25) {
      html(' Your cock is unclean. It’s sweaty and emits an unpleasant odor. <br><br>');
      if (s.willpower >= 40 && s.willpower <= 69 && s.likesadist <= 49) {
        text(' ');
        if (s.descroll === 1) {
          text(' You notice a frown of disgust in ');
          show(s.girlnames, '$girlnames');
          text(
            " face, but she's holding her ground and makes herself ready to put it in her mouth despite the musky smell. ",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(
            ' lets out a sigh as the muskiness seeps through her nostrils and into her lungs. But she doesn’t protest, obviously still determined to go through with the oral act she agreed to participate in. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            ' makes a notion of disgust as she becomes aware of the musky smell, but it doesn’t seem to stop her from doing what she promised.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          show(s.girlname, '$girlname');
          text(
            ' squeezes her eyes shut as she inhales the musky odor. The girl swallows hard before indicating that she’ll go through with the oral sex, despite her notion of disgust.  ',
          );
        }
        text(' ');
        s.arousal -= 2;
        text(' ');
      }
      text(' ');
      if (s.willpower >= 70 && s.likesadist <= 49) {
        text(' ');
        if (s.descroll === 1) {
          text('You notice a frown of repulsed disgust from ');
          show(s.girlname, '$girlname');
          text('. Determined and stout, she stands up in front of you, shaking her head.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl backs away immediately, obviously so disgusted by the muskiness that she refuses to continue.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(' twitches away from your groin after inhaling the unpleasant smell.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('The girl makes a strong notion of disgust and crawls away from your groin immediately.');
        }
        html('<br><br>');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Lets go wash that cock off first. I promise I will blow you after that, if you hurry! ');
            s.promisedoral = true;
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
            text("Ehh... No! Go and clean that cock first and then I'll do it.");
            s.promisedoral = true;
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Ehm, actually, I'm no longer in the mood for oral sex. Let’s do something else.</em>");
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              "No, I've lost all my lust! You have to fucking clean yourself! Let's do something else instead, or just leave me alone.</em>",
          );
        }
        html('<br><br><strong><em>She refuses to give you a blowjob right now!</em></strong> ');
        s.refuseoral = true;
        text(' ');
        s.arousal -= 3;
        text(' ');
        s.pic = 22;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.masterfilth <= 24 && s.masterfilth >= 5) {
      html(
        ' Your cock is very unclean. It smells from sweat, urine, and old body fluids. You should take a shower! <br>' +
          '<br>',
      );
      if (s.willpower <= 0 || s.likesadist >= 50) {
        text(' ');
        if (s.descroll === 1) {
          text('But despite the obnoxious odor, ');
          show(s.girlname, '$girlname');
          text(
            ' holds your filthy penis obediently in her hands, showing no signs of backing away from her commitment. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('But ');
          show(s.girlname, '$girlname');
          text(
            " opens her mouth obediently, despite your penis' unwashed state, and prepares to take it in her mouth.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('But despite the sweaty, stomach-churning stench that fills her nostrils, ');
          show(s.girlname, '$girlname');
          text(
            ' takes your ball-sack in one hand and your shaft in the other. She then opens her mouth and gives you a submissive gaze, ready for your next move.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            " takes your filthy penis in one hand while caressing your ball-sack with the other. She's constantly holding her mouth open – ready to gulp it on your command – and seemingly untouched by having to inhale the musky odor from your groin. ",
          );
        }
        text(' ');
        if (s.likesadist <= 49) {
          s.arousal -= 4;
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 49) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(' looks at you with disgust. She shakes her head and backs away, obviously turned off by the stench.');
        }
        text('  ');
        if (s.descroll === 2) {
          text(
            'The girl looks at you with sad eyes. She tries to endure the bitter stench of man-sweat for a couple of seconds, but her body refuses to taste that visibly dirty thing hanging between your legs. ',
          );
          show(s.girlname, '$girlname');
          text(' crawls away and utters:');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl lets out a retch as she inhales the musky odor. Her stomach pulsates in cramps as she looks at you and exclaims:',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          show(s.girlname, '$girlname');
          text(' frowns strongly in reaction to the horrible odor. She takes a few steps back and says:');
        }
        html('<br><br>');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Ehm, ');
            show(s.callname, '$callname');
            text(', maybe, maybe you should wash first? I can’t take that thing in my mouth!');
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
            text('Sorry, I… I can’t take that thing in my mouth! ');
            if (s.willpower >= 20) {
              text("How… How did you even think I'd do something so disgusting?");
            }
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Eeew… Please, please, I can’t take that thing in my mouth. I'll throw up!</em>");
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Noo, I think I’d be sick if I take that thing in my mouth! No way, I'm sorry!</em>");
        }
        html('<br><br><b><em>She refuses to give you a blowjob!</em></b> ');
        s.refuseoral = true;
        text(' ');
        s.pic = 22;
        text(' ');
        s.arousal -= 3;
        text(' ');
        if (s.arousal >= 3) {
          s.arousal = 2;
        }
        text(' ');
        s.action1 = true;
        text(' ');
      }
      text(' ');
      if (s.willpower >= 40 && s.willpower <= 79 && s.likesadist <= 49) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(' moves away in a hurry and looks at you with disgust as she notices the horrid state of your penis.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('The girl utters a sigh of disgust and moves away from you.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl twitches aversely as she gets too close to your stinking penis. She backs away immediately and jumps up on her feet, looking at you with disgust.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          show(s.girlname, '$girlname');
          text(
            ' becomes extremely disgusted when she inhales the smell of your penis. She immediately backs away and exclaims:',
          );
        }
        html('<br><br>');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Ehm, no, I'm not putting that disgusting thing in my mouth! Never!</em>");
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              "I think you have to wash first before I do that! This really turned me off, though! Horrible. How could you ever believe that I'd be okay with this?</em>",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              "Eww... no, I just, I just can’t do it. I’ve changed my mind! How could you even think I'd ever take that piss-drenched shit in my mouth?</em>",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Noo, I will be sick if I put that in my mouth. This is so disgusting. You really don’t know how to take care of your hygiene!</em>',
          );
        }
        html('<br><br><b><em>She refuses to give you a blowjob!</em></b> ');
        s.refuseoral = true;
        text(' ');
        s.arousal -= 3;
        text(' ');
        s.pic = 22;
        text(' ');
        if (s.arousal >= 3) {
          s.arousal = 2;
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 80) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(
            ' frowns as she notices the stench from your penis. She quickly jumps up on her feet and looks at you with disgust.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "The girl's lips manage to touch the head of your penis – right before she becomes aware of its unclean state – and the horrible experience of salty bitterness almost causes her to throw up. After moving away and jumping up on her feet, ",
          );
          show(s.girlname, '$girlname');
          text(' looks at you with disgust.');
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            ' utters a sigh as her nostrils fill up with the musky odor from your unwashed penis. She backs away immediately and jumps on her feet.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'The girl releases your cock immediately as she becomes aware of the horrible smell. She glares at you while saying:',
          );
        }
        html('<br><br>');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Nope. Wash first, I'm not gonna to suck that thing today... It’s disgusting!</em>");
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Please, you should take care of your hygiene before asking me to blow you! This is over!</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              "No way I'm ever gonna blow that cock! It smells! You really know how to turn off a girl, don’t you?</em>",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Haha, that thing's not going into my mouth. You've missed your chance, mister!</em>");
        }
        html('<br><br><b><em>She refuses to give you a blowjob!</em></b> ');
        s.masterlove -= 2;
        text(' ');
        s.refuseoral = true;
        text(' ');
        s.arousal -= 5;
        text(' ');
        s.pic = 22;
        text(' ');
        s.respect -= 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.masterfilth <= 4) {
      html(
        " Your cock reeks of foulness! It's visually dirty from dried body fluids, with slimy precum dripping from the head.  <br>" +
          '<br>',
      );
      if (s.willpower <= 0 || s.likesadist >= 50) {
        text(' ');
        if (s.descroll === 1) {
          text('But ');
          show(s.girlname, '$girlname');
          text(
            ' holds your penis in her hands with just a slight twitch of disgust in her eyes, despite the horrible smell. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('Your obedient ');
          if (t.npc.status === 10) {
            text('wife');
          } else {
            text('slave');
          }
          text(
            ' sticks her tongue out to catch the foul-smelling droplet of slime before opening her mouth to the horrid, stinking shaft. Trembling and with eyes tightly shut, the girl now awaits your next move.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          html(
            ' gently embraces your shaft and doesn’t seem to care about its horrible smell. It’s only after a failed attempt at hiding a retch of disgust that the girl reveals her true feelings about this ordeal. <br>' +
              '<br>Your obedient ',
          );
          if (t.npc.status === 10) {
            text('wife');
          } else {
            text('slave');
          }
          text(
            ' wouldn’t dare to object physically or verbally, however, and opens her mouth in preparation for your next action. ',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          show(s.girlname, '$girlname');
          text(
            " grabs your throbbing penis with her mouth wide open, ready to take it deep down her throat at your command. She's rocked by uncontrollable shivers of disgust, however, signaling that she finds this ordeal both horrible and revolting. ",
          );
        }
        text(' ');
        s.arousal -= 5;
        text(' ');
        if (s.arousal >= 3) {
          s.arousal = 2;
        }
        text(' ');
        if (s.likesadist <= 39) {
          s.masterlove -= 1;
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 49) {
        text(' ');
        if (s.descroll === 1) {
          text('The girl pulls away when her nostrils fill up with the musky smell emanating from your groin. ');
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(
            ' frowns in disgust as the slimy head bounces against her lips. She crawls backward and looks at you with panicked eyes.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl gags violently when the intense muskiness fills her nostrils. She crawls backward and utters a yelping petition:',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          show(s.girlname, '$girlname');
          text(' pulls back frantically and looks up at you with pleading eyes. She’s really close to throwing up.');
        }
        html('<br><br>');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No, please, please, I’m gonna vomit if I take that in my mouth! I beg you!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Eeew, it’s so filthy! I can’t! I just can’t!</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Eww... please, ');
            show(s.callname, '$callname');
            text(', this won’t work!');
          });
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Noo… (sobbing) It smells so bad! Please, can't you let me off the hook this time?</em>");
        }
        html('<br><br><b><em>She refuses to give you a blowjob!</em></b> ');
        s.refuseoral = true;
        text(' ');
        s.action1 = true;
        text(' ');
        if (s.likesadist <= 39) {
          s.masterlove -= 1;
        }
        text(' ');
        s.arousal -= 5;
        text(' ');
        s.pic = 22;
        text(' ');
        if (s.arousal >= 3) {
          s.arousal = 2;
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 40 && s.willpower <= 79 && s.likesadist <= 49) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(' immediately moves away and looks at you angrily:');
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(
            " yanks away from you like she's electrocuted, obviously repulsed by your unwashed body. She looks at you and utters:",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(' is struck by utter revulsion and almost pushes you away in response to the pungent smell.');
        }
        text(' ');
        if (s.descroll === 4) {
          show(s.girlname, '$girlname');
          text(
            ' is close to vomiting when the pungent smell seeps into her nostrils. She jumps to her feet and looks at you with disgust.',
          );
        }
        html('<br><br>');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Ehm, no, I'm not putting that thing in my mouth! It's disgusting!</em>");
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              "What the hell? Sorry, I think I will throw up if I blow that cock... Please, can't you shower first?</em>",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Eww... No, no this will not work! You smell like a sewer!</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Are you crazy, that thing smells like a sewer!</em>');
        }
        html('<br><br><b><em>She refuses to give you a blowjob!</em></b> ');
        s.refuseoral = true;
        text(' ');
        s.arousal -= 5;
        text(' ');
        s.pic = 22;
        text(' ');
        s.respect -= 1;
        text(' ');
        if (s.arousal >= 3) {
          s.arousal = 2;
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 80 && s.likesadist <= 49) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(
            ' curses as she notices the horrible mess that covers your penis. She quickly pulls away and jumps up on her feet.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('The girl shouts out in response to the horrid smell and crawls away from you immediately.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            " Your bad hygiene overwhelms the girl with disgust. She gives you a look of total repulsion while crawling away, and it's not only because of the horrible smell, but also to you as a person, thinking that she'd even be remotely interested in blowing that sewer-smelling thing between your legs.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            ' The girl retches violently as the tip of your penis accidentally touches her lips, leaving a string of precum that snaps over her chin. She quickly removes the pungent mess from her face and stands up, looking extremely upset. ',
          );
        }
        html('<br><br>');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Are you fucking crazy? You want me to put that in my mouth? Never!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Fuck! You really disgust me! Who do you think I am? This is over! I'm leaving!</em> ");
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>No way I'm ever going to suck that cock! It smells like garbage. We're done!</em>");
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Haha, no way I'm ever putting that in my mouth. Just the thought of it makes me sick!</em>");
        }
        html(
          '<br><br><strong><em>She refuses to give you a blowjob!</em></strong><br><br> Her <strong>' +
            'Affection (-3)</strong> toward you has decreased! ',
        );
        s.masterlove -= 3;
        text(' ');
        s.refuseoral = true;
        text(' ');
        s.arousal -= 5;
        text(' ');
        s.pic = 22;
        text(' ');
        s.respect -= 1;
        text(' ');
        if (s.arousal >= 3) {
          s.arousal = 2;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.putin === true && s.oralnow === true) {
    text(' ');
    if (s.descroll === 1) {
      html('<b>You:</b> <em>Alright, take my cock in your mouth.</em>');
    }
    text(' ');
    if (s.descroll === 2) {
      html(
        '<b>You:</b> <em>' +
          "Mmmh, That mouth of yours… So delicious. It's time to give it a good feel with my cock.</em>",
      );
    }
    text(' ');
    if (s.descroll === 3) {
      html(
        '<b>You:</b> <em>' +
          'My hardon really wants to be inside that warm little mouth of yours! Take it. Slowly.</em>',
      );
    }
    text(' ');
    if (s.descroll === 4) {
      html('<b>You:</b> ');
      el('em', {}, () => {
        text('Mmh! It’s time. Take my cock in your ');
        if (s.body <= 2) {
          text('sweet, little');
        }
        text(' mouth!');
      });
    }
    html('<br><br> You signal that you want the girl to begin her blowjob. <br><br>');
    s.pic = 11;
    if (s.willpower <= 0 || s.likesadist >= 50) {
      text(' ');
      if (s.masterfilth <= 24) {
        text(' ');
        if (s.descroll === 1) {
          text(" Like the excellent cum slave you've taught her to be, ");
          show(s.girlname, '$girlname');
          text(
            ' takes your cock in her hands and wraps her lips around the reeking shaft before sinking it to the back of her throat. ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(' Except a faint twitch in her eyes, ');
          show(s.girlname, '$girlname');
          html(
            ' doesn’t reveal how she feels about taking your filthy cock in her mouth. She rests it over her tongue for a moment – while giving you an obedient, puppy-eyed look – before sliding it down to the back of her throat.<br>' +
              "<br> What a good girl, taking that disgusting meat and just eating it like it's all she knows.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The obedient girl takes your acrid penis in one gulp, inserting the first half of the shaft without any thought on the filth that's covering it. Your shaft fills her mouth completely, and she's eyeing you all the time while doing it.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          show(s.girlname, '$girlname');
          html(
            ' looks up at you obediently as she inserts the filthy penis in her mouth and slides it down to the back of her throat. She retches as the taste activates her gag reflexes, but she overcomes the horrible sensation and settles the shaft firmly along her tongue. <br>' +
              '<br>',
          );
          s.descroll2 = random(1, 6);
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Goo… Mmpph..');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Oouww… G…');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Goo… Mmphf…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('J… G… Mmphf…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('(Shivering voice) Mm… You… Mmphf… You taste so good, Sir.');
            }
            text(' ');
            if (s.descroll2 === 6) {
              text("Mmh… I'm gonna… Ugh… Make this so nice for you, ");
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        s.arousal -= 2;
        text(' ');
        if (s.arousal >= 3) {
          s.arousal = 2;
        }
        text(' ');
      }
      text(' ');
      if (s.masterfilth >= 25 && s.masterfilth <= 49) {
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(
            ' takes your penis between her lips without hesitation and slides it into her mouth, all the way to the palate.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('Despite the noticeable filth covering your hardon, ');
          show(s.girlname, '$girlname');
          text(
            ' doesn’t protest at all – in fact, she welcomes your shaft with her mouth and lets it slide all the way down to her gullet.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('Her obedience is way stronger than her personal opinions; ');
          show(s.girlname, '$girlname');
          text(
            ' inserts your filthy shaft without even a flinch and lodges it deep down her throat. She’s looking you straight in the eyes the entire time, ready to respond to any command as fast as possible. ',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          show(s.girlname, '$girlname');
          text(
            ' doesn’t react at all when her mouth tastes your sweat-covered cock. She inserts it really deep, like a good ',
          );
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(
            ' should, and presses her soft tongue against the underside of your shaft while it slowly lodges itself in her throat.',
          );
        }
        text(' ');
        s.arousal -= 2;
        text(' ');
        if (s.arousal >= 3) {
          s.arousal = 2;
        }
        text(' ');
      }
      text(' ');
      if (s.masterfilth >= 50) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(
            " takes the full length of your penis in her mouth while eyeing you obediently. She's caressing it gently with her lips while sliding the shaft slowly into the soft warmness of her palate.",
          );
        }
        text('  ');
        if (s.descroll === 2) {
          text('With her right hand holding your ball-sack, and with her eyes fixed at you, ');
          show(s.girlname, '$girlname');
          text(' inserts the entire');
          if (s.cock >= 3) {
            text(', massive');
          }
          text(' shaft in her mouth, without any hesitation or obvious disgust.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('She inserts a substantial part of your shaft after giving the cockhead a flurry of welcoming kisses. ');
          if (s.arousal >= 4 && s.likesadist >= 25) {
            text(
              "You're able to feel her entire mouth tremble from arousal – it's obvious she's looking forward to blowing your cock.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 4) {
          text(" There's no hesitation when ");
          show(s.girlname, '$girlname');
          text(" tucks your penis into her mouth and squeezes her lips around the shaft. It's delightful to see your ");
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(' so full of devotion and obedience. ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 49) {
      text(' ');
      if (s.masterfilth <= 49) {
        text(' ');
        if (s.descroll === 1) {
          text('Trying her best not to think about the taste of your musky');
          if (s.masterlove >= 46) {
            text(', old');
          }
          text(' penis, ');
          show(s.girlname, '$girlname');
          text(" inserts a large part of it and wraps her shivering tongue around the shaft's underside.");
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(
            ' utters a moan of disgust as she becomes aware of your penis’ pungent taste. She squeezes her eyes shut and takes a deep breath, hoping for the acridness to hastily go away as she begins to shower the shaft with saliva-drenched kisses.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You hear a moan of disgust as she inserts your shaft in her mouth. ');
          show(s.girlnames, '$girlnames');
          text(
            " feeling very uncomfortable over the taste that's just filled her world with an unexpected filthiness.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text('You hear a sigh of disgust as your penis invades ');
          show(s.girlnames, '$girlnames');
          text(
            ' mouth with a sour vileness. She almost pulls it out but manages to restrain herself and continue with the oral act she agreed to perform.',
          );
        }
        text(' ');
        s.arousal -= 2;
        text(' ');
        if (s.arousal >= 3) {
          s.arousal = 2;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && s.masterfilth <= 49 && s.likesadist <= 49) {
      text(' ');
      if (s.descroll === 1) {
        text('The girl is further disgusted as she has to taste your penis with her mouth. ');
        show(s.girlname, '$girlname');
        text(
          ' twitches violently in response to the horror as the shaft moves over her tongue, painting it with your manly secretions.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "The girl makes a sigh of disgust as the taste of your penis fills her mouth. She slides it over her tongue reluctantly and utters a retch as the slimy head bumps against her uvula. She's intent on letting this ordeal proceed, however.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          ' The girl is disgusted by the taste of your genitals in her mouth – she even throws the shaft up unexpectedly but hurries it back inside again, obviously intent on not letting you down. ',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          ' The girl coughs in response to the awful taste that fills her mouth. She’s clearly disgusted and fights hard to maintain your penis inside her, but she intends to proceed with the oral act for now, despite your bad hygiene. ',
        );
      }
      text(' ');
      s.arousal -= 2;
      text(' ');
      if (s.arousal >= 3) {
        s.arousal = 2;
      }
      text(' ');
    }
    text(' ');
    if (s.masterfilth >= 50 && s.willpower >= 1 && s.likesadist <= 49) {
      text(' ');
      if (s.descroll2 === 1) {
        show(s.girlname, '$girlname');
        text(
          ' takes a soft hold of your balls before gulping your shaft with her mouth – inserting it almost to the back of her throat where it lodges itself like a dagger in its sheath.',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' starts lapping your shaft with her tongue while massaging your balls. After you command her to begin, she moves the act forward by letting her lips dance on the top of your penis for a moment, preparing it with enough wetness to make the insertion as frictionless as possible. ',
        );
      }
      text('  ');
      if (s.descroll2 === 3) {
        show(s.girlname, '$girlname');
        text(
          ' takes the shaft in her mouth without hesitation. Her tongue is instantly all over your cockhead, giving it a quick warmup. Then, after almost a minute, you feel the girl’s lips scraping down along the sides of your penis in the blowjob’s first pull.',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        show(s.girlname, '$girlname');
        text(
          " embraces the upper half of your shaft before sliding it down over her tongue. She's not stopping until you feel her uvula grazing the top of your cockhead. ",
        );
      }
      text(' ');
    }
    text(' ');
  }
}
