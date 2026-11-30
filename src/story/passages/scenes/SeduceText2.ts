// Migrated from Twine passage "SeduceText2".
import { el, html, include, s, setup, show, t, text } from '../../api';

export const meta = { name: 'SeduceText2', tags: [] };

export default function p_SeduceText2() {
  include('SedRules');
  text(' ');
  if (s.action10 === true) {
    text(' ');
    if (s.action10b === true) {
      s.chance += 15;
    }
    text(' ');
    if (s.massageround === 0) {
      text(' ');
      if (s.action === 0) {
        text('You start to rub ');
        show(s.girlnames, '$girlnames');
        text(' neck with thorough motions, that are both gentle and firm. ');
      }
      text(' ');
      if (s.action === 1) {
        text('After covering ');
        show(s.girlnames, '$girlnames');
        text(
          ' face with a series of loving kisses, you aim to improve her well-being even further by rubbing her neck instead.',
        );
      }
      text(' ');
      if (s.action === 2) {
        text('After moving your tongue over ');
        show(s.girlnames, '$girlnames');
        text(' body for a couple of more minutes, you decide to work the upper part of it with your hands instead. ');
      }
      text(' ');
      if (s.action === 3) {
        text('After ravaging ');
        show(s.girlnames, '$girlnames');
        text(' body, you decide to completely shift your focus by giving her a thorough neck rub instead.  ');
      }
      text(' ');
      if (s.action === 4) {
        text('As you’re holding ');
        show(s.girlname, '$girlname');
        text(' in your embrace, you move your arms upward and start to rub her neck.  ');
      }
      text(' ');
      if (s.action === 6) {
        text('You remove your hands from ');
        show(s.girlnames, '$girlnames');
        text(' breasts and start to rub her neck and upper back instead.');
      }
      text(' ');
      if (s.action === 7) {
        text('After having your mouth buried between ');
        show(s.girlnames, '$girlnames');
        text(' pussy lips, you decide to rest your tongue for now and concentrate on rubbing her neck instead. ');
      }
      text(' ');
      if (s.action === 8) {
        text('After caressing and squeezing ');
        show(s.girlnames, '$girlnames');
        text(' ');
        show(s.pussypart, '$pussypart');
        text(', you move your hands up instead and start to rub her back with thorough motions. ');
      }
      text(' ');
    }
    text(' ');
    if (s.massageround === 1) {
      text(' You continue to knead ');
      show(s.girlnames, '$girlnames');
      text(' ');
      if (s.age <= 19) {
        text('teenage');
      }
      text(' body with thorough strokes, attempting to remove as much tension as possible from her. ');
    }
    text(' ');
    if (s.massageround >= 2) {
      text(' You decide to continue rubbing ');
      show(s.girlnames, '$girlnames');
      text(' back. You’ve also had time to work her ');
      if (s.pants === 0) {
        text('naked');
      }
      text(' legs and give her buttocks some much-needed stimulation. ');
    }
    html('<br><br>');
    if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
      text(' ');
      if (s.massageround === 0) {
        text(' ');
        if (s.descroll <= 2) {
          text(' You don’t know if ');
          show(s.girlname, '$girlname');
          text(
            ' really enjoys the massage. She’s just lying still and seems to focus more on making her body accessible to you, rather than getting some good out of this for herself. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            " The girl lies completely still, except when she's sticking her butt up to make it easier for you to grab her pussy if you'd choose to shift your focus into something more sexual.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(' Your obedient ');
          if (s.wsex >= 1) {
            text('wife');
          } else {
            text('slave');
          }
          text(
            " finds it rather strange to be on the receiving side of things, but she tries her best to sound and act appreciative. However, it's impossible to know is she's genuinely getting something good out of this.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.massageround === 1) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            "The girl seems to have wound down a bit, but it's still impossible to tell if you've made any lasting progress on enticing or relaxing her.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl's body is still a bit tense, and you notice how she doesn't even react when you tickle her on her sides or underneath her feet. ",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text('The girl utters a faint gasp when you unintentionally tickle her ');
          if (s.topless === true) {
            text('naked');
          }
          text(" sides, but she doesn't speak, moan, or make any other physical complaints about the massage.");
        }
        text(' ');
      }
      text(' ');
      if (s.massageround === 2) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            "You don't know if it's the girl's uneasiness or arousal that suddenly increases her tenseness, but you get some hint of what it is when she says:",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl is now considerably less stressed, and you feel how your massage has had the desired effect on her body. However, she hasn’t said or demanded anything for the past 15 minutes, probably still thinking her position as a receiver is somewhat strange.',
          );
          s.stress -= 1;
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'She lets out a series of moans as you push your knuckles deep into her gluteal muscles. A couple of minutes later, she looks up at you and says:',
          );
        }
        text(' ');
        if (s.descroll <= 2 || s.descroll >= 4) {
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
              text(' ');
              if (s.descroll2 === 1) {
                text('M… Master, I… Maybe I should do something for you instead?');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('You’re too kind… Should I do something for you instead?');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Please, ');
                show(s.callname, '$callname');
                text(', your ');
                if (s.wsex >= 1) {
                  text('wife');
                } else {
                  text('slave');
                }
                text(' doesn’t demand this from you. Let me serve you instead.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Just tell me, ');
                show(s.callname, '$callname');
                text(', just tell me when we’re finished so I can serve you instead.');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('You don’t… You don’t have to do this, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
            }
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  'Mmm…. I’d really like those strong, manly hands to control me when you pound my ass later… Mmmh… Yes…',
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Yeeah… Please, stick your big, hard cock inside me… Come on, ');
                show(s.callname, '$callname');
                text('…');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('This is great… But please, ');
                show(s.callname, '$callname');
                text(', please, don’t forget to violate me. You must get something outta this too…');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "Yeah, work my body… Work it good before fucking it… I’m ready when you are… My pussy's wet. My ass is warm and lubricated… Mmhh…",
                );
              }
              text(' ');
              if (s.descroll2 === 5) {
                text("Mmm… Yes… This body's ready to take your cock anytime, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.arousal < t.sedarousalcap) {
                s.arousal += 2;
              }
              text(' ');
              s.stress -= 1;
              text(' ');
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
    if (s.chance <= 0 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.willpower <= 39 || s.masterlove >= 40) {
        text(' ');
        if (s.massageround === 0) {
          text(' ');
          if (s.descroll <= 2) {
            text(
              ' The girl frowns and jerks her body in response to your touch. You have failed to give her any positive relief. ',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              " The girl moans more out of pain and discomfort than from the satisfaction you're trying to give her. You're probably working her body a bit too hard or managed to upset her somehow with your choice of intimacy.",
            );
          }
          text(' ');
          if (s.descroll >= 4) {
            text(
              ' Despite your careful and indulging hands, the girl becomes even more uncomfortable than what she was before the massage started.',
            );
          }
          html(
            '<br><br>' +
              ' However, she’s either too kind, too stressed out, or too afraid to physically reject your touch. ',
          );
          s.arousal -= 1;
          text(' ');
          s.stress += 1;
          text(' ');
        }
        text(' ');
        if (s.massageround === 1 && s.action10b === false) {
          text(' ');
          if (s.descroll <= 3) {
            text(
              "You're too hard, and make the girl cry out in pain on several occasions. She's accumulated a great deal of stress by now, that will hurt any seducing attempts made during the following couple of hours.",
            );
            s.pain += 1;
            s.stress += 1;
          }
          text(' ');
          if (s.descroll >= 4) {
            text('You touch on a very sensitive part of ');
            show(s.girlnames, '$girlnames');
            html(' body, causing her to twitch and moan from pain.  <br><br>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('Ouch! Fuck! Not there!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('AAaaooow!');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Fuck, that hurt!');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Ouch, take it easy, please!');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('Ow, ow, ow! No, not there, please…');
              }
              text(' ');
            });
            text(' ');
            s.pain += 1;
            text(' ');
            s.arousal -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.massageround === 1 && s.action10b === true) {
          text(' ');
          if (s.descroll <= 3) {
            text(
              "You botch your earlier progress by pushing too hard on the girl's spine, making her cry out in agony. She remains stiff and irritated even after the pain subsides but allows you to continue.",
            );
            s.pain += 1;
          }
          text(' ');
          if (s.descroll >= 4) {
            text(
              "You did good at first, but work her back too monotonous to get any positive response in the long run. The girl remains at ease, and she probably enjoys the touch, but you're not getting any more stress out of her right now. ",
            );
          }
          text(' ');
          s.action10b = false;
          text(' ');
        }
        text(' ');
        if (s.massageround === 2 && s.action10b === false) {
          text(
            " Instead of pounding the accumulated tenseness away, you succeed in increasing the girl's stress and pain, as you push your thumbs too deep into her back muscles. ",
          );
          s.stress += 1;
          text(' ');
          s.arousal -= 1;
          text(' ');
          s.pain += 1;
          text(' ');
        }
        text(' ');
        if (s.massageround === 2 && s.action10b === true) {
          text(
            ' You fail to build on your earlier progress. Instead of appraising your touch, the girl turns silent and stiff - either from pain or from feeling uneasy. ',
          );
          s.arousal -= 1;
          text(' ');
          s.action10b = false;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (
      s.chance <= 0 &&
      s.willpower >= 40 &&
      s.masterlove <= 39 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
    ) {
      text(' ');
      if (s.massageround === 0) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            'The girl gives it a couple of minutes but is too stressed out, or too uninterested in letting you rub her. She wriggles herself free and turns around toward you.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "You're only able to massage her back for 30 seconds before she turns around and says with unappreciative words:",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "The girl shoves your hands away almost immediately. She's not interested in getting a neck-rub right now and gives you a meaningful look that asks you to leave her alone.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.massageround >= 1) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            "Unfortunately, your massage has become too much by now, and the girl effectively ends your session by turning around so that she's facing you.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The massage was good at first but the girl seems to have lost interest after another 15 minutes of rubbing. You've probably touched her in a wrong way or worked her too hard.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "Despite your initial success, you've failed to deliver any lasting enjoyment for the strong-willed girl, who grows more and more uncomfortable. She effectively ends the massage by turning around and pushing your arms away from her.",
          );
        }
        text(' ');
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
          text('No, I don’t want you to do that. You’re too rough!');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('Stop it! You’re hurting me… I’m too tight, and this just feels… wrong.');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('Noo! That’s really uncomfortable. I don’t want you to touch me like that.');
        }
        text(' ');
        if (s.descroll2 === 4) {
          if (s.masterlove >= 20) {
            text('Please… No… No more, okay.');
          } else {
            text('I don’t feel comfortable with your hands on my body, okay?');
          }
        }
        text(' ');
        if (s.descroll2 === 5) {
          text('I’m too tense… Sorry, I think you’d only make things worse by touching me.');
        }
        text(' ');
      });
      text(' ');
      s.stress += 1;
      text(' ');
      s.refuse10 = true;
      text(' ');
      s.arousal -= 1;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.massageround === 0) {
        text(' ');
        if (s.descroll === 1) {
          text('You’re delighted about your success as you feel how the tensions trickle out of ');
          show(s.girlnames, '$girlnames');
          text(' body and leave it considerably less stressed than before. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "You succeed in giving the girl precisely what she needed, and she's enjoying it - at least judging from her delighted moans and sighs.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl lets out a long sigh of relief when you push on just the right spots. Her tensions melt away, and you leave her considerably less stressed than before.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'Your skill at pressing on just the right spots is exactly what the girl needed. Her tensions melt away like ice and leave her considerably less stressed than before.',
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
            text('Mmh…. Yes… Perfect.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('That’s it… Right there… Mm…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Wow… Yeah… just like that…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Mmh… This is soo lovely…');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Ooww… Yeah, there… a bit harder, please… Mmh…');
          }
          text(' ');
        });
        text(' ');
        if (s.arousal < t.sedarousalcap) {
          s.arousal += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.massageround === 1 && s.action10b === false) {
        text(' ');
        if (s.descroll <= 3) {
          text(
            "The initial stiffness has faded away from the girl, and she's now uttering pleasurable moans as you knead her tight spots in just the right way.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            " The girl releases her initial stress and is now considerably less tense than just a moment ago. She's moaning from delight, and your fingers work magic as they knead their way up and down her back.  ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.massageround === 1 && s.action10b === true) {
        text(' ');
        if (s.descroll <= 3) {
          text(
            "While working your magic, you manage to release even more stress from the girl. She's purring from delight and seems to drift in and out of a meditative sleep.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'Your massage works wonders. The girl has wound down and seems to be drifting in and out of a meditative sleep. This will greatly reduce her stress and leave a lasting impact on her Happiness. ',
          );
          s.happiness += 1;
          s.stress -= 1;
        }
        text(' ');
        if (s.arousal < t.sedarousalcap) {
          s.arousal += 1;
        }
        text(' ');
        s.pain -= 1;
        text(' ');
        if (s.happiness <= 79) {
          s.happiness += 1;
        }
        text(' ');
        if (s.descroll >= 3 && s.masterlove <= 74) {
          s.masterlove += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.massageround === 2 && s.action10b === false) {
        text(' ');
        if (s.descroll <= 3) {
          text(
            "The girl's discomfort has faded, and she's now completely relaxed, making it much easier for you to work on her tense back and plow your knuckles over her youthful skin.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'Any signs of discomfort are now gone, as you succeed in adapting your touch to her current state of tenseness. ',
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
            text('Mmh…. Yes… Perfect…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('That’s it… Right there… Mm…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Wow… Yeah… just like that…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Mmh… Oww… There… Yes…');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Yeah, there… harder, please… Mmh…');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.massageround === 2 && s.action10b === true) {
        text(' ');
        if (s.descroll <= 3) {
          text(
            "You work her body into an even deeper state of dreamy blissfulness. She's very relaxed by now, and you've succeeded in relieving a great amount of stress for her with your massage.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "The girl's body is now a warm heap of contentment. You've managed to thrust her into a state of pure relaxation that has done wonders for ",
          );
          show(s.girlnames, '$girlnames');
          text(' well-being. ');
          if (s.happiness <= 79) {
            s.happiness += 1;
          }
          s.pain -= 1;
        }
        text(' ');
        if (s.descroll >= 3 && s.masterlove <= 74) {
          s.masterlove += 1;
        }
        text(' ');
      }
      text(' ');
      s.action10b = true;
      text(' ');
      s.stress -= 2;
      text(' ');
      if (s.happiness <= 79) {
        s.happiness += 1;
      }
      text(' ');
      if (s.descroll === 5 && s.masterlove <= 74) {
        s.masterlove += 1;
      }
      text(' ');
      s.refuse1 = false;
      text(' ');
      s.refuse2 = false;
      text(' ');
      s.refuse3 = false;
      text(' ');
      s.refuse4 = false;
      text(' ');
      s.refuse6 = false;
      text(' ');
      s.refuse7 = false;
      text(' ');
      s.refuse7c = false;
      text(' ');
      s.refuse8a = false;
      text(' ');
      s.refuse8 = false;
      text(' ');
      s.refuse9 = false;
      text(' ');
    }
    text(' ');
    s.massageround += 1;
    text(' ');
    s.kissround = 0;
    text(' ');
    s.caressround = 0;
    text(' ');
    s.bodykissround = 0;
    text(' ');
    s.boobfondleround = 0;
    text(' ');
    s.lickround = 0;
    text(' ');
    s.talkround = 0;
    text(' ');
    s.action10 = false;
    text(' ');
    s.action = 5;
    text(' ');
  }
  text(' ');
  if (s.action7 === true) {
    text(' ');
    s.ubodypart = 'shirt';
    text(' ');
    if (s.action === 0) {
      text('You wrap your arms around ');
      show(s.girlname, '$girlname');
      text(', with the intention of removing her ');
      show(s.ubodypart, '$ubodypart');
      text('.');
    }
    text(' ');
    if (s.action === 1) {
      text('After covering ');
      show(s.girlnames, '$girlnames');
      text(' face with a series of loving kisses, you begin to remove her ');
      show(s.ubodypart, '$ubodypart');
      text('.');
    }
    text(' ');
    if (s.action === 2) {
      text('After tasting ');
      show(s.girlnames, '$girlnames');
      text(' body for a couple of minutes, you want to increase your access to it by removing her ');
      show(s.ubodypart, '$ubodypart');
      text('.');
    }
    text(' ');
    if (s.action === 3) {
      text('After ravaging and pulling at ');
      show(s.girlnames, '$girlnames');
      text(' body, you start to remove her ');
      show(s.ubodypart, '$ubodypart');
      text(' with intense pulls.');
    }
    text(' ');
    if (s.action === 4) {
      text('After caressing ');
      show(s.girlnames, '$girlnames');
      text(' back with a couple of seductive strokes, you begin to pull her ');
      show(s.ubodypart, '$ubodypart');
      text(
        " off carefully, trying not to rush it or make any mistakes that'll thwart your attempt at getting her naked. ",
      );
    }
    text(' ');
    if (s.action === 5) {
      text('You stop kneading ');
      show(s.girlnames, '$girlnames');
      text(' back momentarily, instead focusing on pulling her ');
      show(s.ubodypart, '$ubodypart');
      text(
        ' off. The piece was making the massage difficult anyway, and she’s much more exposed and available without it.',
      );
      s.action15 = true;
    }
    text(' ');
    if (s.action === 7) {
      text('After having your mouth buried between ');
      show(s.girlnames, '$girlnames');
      text(' pussy lips for a couple of minutes, you decide to make your ');
      if (s.wsex >= 1) {
        text('wife');
      } else {
        text('slave');
      }
      text(' completely naked by removing her ');
      show(s.ubodypart, '$ubodypart');
      text('. t. ');
    }
    text(' ');
    if (s.action === 8) {
      text('After caressing and squeezing ');
      show(s.girlnames, '$girlnames');
      text(' pussy, you move your hands up instead and start to remove her ');
      show(s.ubodypart, '$ubodypart');
      text('. ');
    }
    html('<br><br>');
    if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
      text(' ');
      if (s.descroll <= 2) {
        text('You have no trouble making the girl comply. She even helps you undressing herself.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('The girl helps you undress herself, while speaking out submissively:');
      }
      text(' ');
      if (s.descroll >= 4) {
        text(
          "There's no trouble getting the girl's upper body undressed. She's very compliant and even gives you a suggestive smile. ",
        );
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(
            'Her eyes tell a different story, though; seeping with hatred and revulsion whenever your hands accidentally touch her naked skin. ',
          );
        }
      }
      text(' ');
      if (s.descroll === 3) {
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('I love… getting naked in front of you, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('My body is ready to serve you, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I hope you like your ');
            if (s.wsex >= 1) {
              text("wife's");
            } else {
              text("slave's");
            }
            text(' body, ');
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('I hope you like what you see, sir?');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('I’m ready for you, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      s.ubody = 0;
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
        text(
          'The girl is reluctant at first, but her willpower is no match for your resilience, causing her to stand ',
        );
        if (s.bra <= 0) {
          text('topless');
        } else {
          text('in only her bra');
        }
        text(' after a minute has passed.');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "The girl isn't up for it but doesn't physically reject the undressing of her upper body. However, the incident has made her stiff and uneasy.",
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        text(
          'You have to persuade the girl for over a minute before she finally complies and removes the garment herself. However, she remains uneasy and a bit uncomfortable in her new, less-clothed condition.',
        );
        s.masterlove -= 1;
      }
      text(' ');
      s.ubody = 0;
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.humiliation += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 30 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll <= 2) {
        text('The girl refuses!');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "You're met by a rejection of unexpected fortitude. The girl refuses to remove her upper garment and says with noticeable irritation in her voice: ",
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        text('The girl pushes your hands away and refuses to undress, ');
        if (s.arousal >= 0) {
          text('at least for now');
        } else {
          text('obviously not feeling like this is going in the right direction');
        }
        text('.');
      }
      html('<br><br>');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(' ');
          if (s.descroll2 === 1) {
            text('Hey, mutt-face, don’t fucking try it!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('You’re not getting me naked anytime soon, asshole!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('What the fuck are you trying to do? Get your hands off me!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Hey, stop it, okay! I don’t want your hands on me!');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Don’t fucking touch me, creep!');
          }
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 10 && s.scarefactor <= 1) {
          text(' ');
          if (s.descroll2 === 1) {
            text('No… Please, not now!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Hey, stop it! I don’t wanna do that, okay?');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Please… Don’t do that!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Hey… Stop pushing it! I don’t wanna do that.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('No. I’m not ready for that. Not yet okay?');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      s.arousal -= 1;
      text(' ');
      if (s.arousal >= 4) {
        s.arousal -= 1;
      }
      text(' ');
      s.masterlove -= 1;
      text(' ');
      s.humiliation += 1;
      text(' ');
      s.stress += 1;
      text(' ');
      s.refuse7 = true;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll <= 2) {
        text(
          "The girl doesn't resist you. Instead, you're met by a pair of eager and nervous eyes that beg you to take this one step further, at least if you tread carefully.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "The girl welcomes your act and doesn't try to resist you. On the contrary, a pair of nervous and aroused eyes beckons you to move this one careful step further.",
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        html('The girl welcomes your action, confirming it with an eager voice: <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Ooh… It’s a bit chilly, would you mind making me warmer? (Smiling)');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Ooww… I’m so nervous… (smile)');
          }
          text(' ');
          if (s.descroll2 === 3) {
            if (s.age >= 19) {
              text('Soo… ehm… This feels nice…');
            } else {
              text('You like the sight of my young body, ');
              show(s.callname, '$callname');
              text('?');
            }
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Heey… You like what you see? ');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text("You like me? You think my body's hot?");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      s.kissround = 0;
      text(' ');
      s.caressround = 0;
      text(' ');
      s.bodykissround = 0;
      text(' ');
      s.boobfondleround = 0;
      text(' ');
      s.ubody = 0;
      text(' ');
      s.arousal += 1;
      text(' ');
      if (s.masterlove <= 19 && s.willpower >= 15) {
        s.willpower -= 1;
      }
      text(' ');
    }
    text(' ');
    s.action = 0;
    text(' ');
  }
  text(' ');
  if (s.action7b === true) {
    text(' ');
    s.chance -= 10;
    text(' ');
    if (s.action === 0) {
      text('You begin to stroke ');
      show(s.girlnames, '$girlnames');
      text(" shoulders with gentle eagerness, slowly moving down toward her bra's clasp, intent on taking it off. ");
    }
    text(' ');
    if (s.action === 1) {
      text('After covering ');
      show(s.girlnames, '$girlnames');
      text(' face with a series of loving kisses, you move your hands behind her neck and start to unclasp her bra. ');
    }
    text(' ');
    if (s.action === 2) {
      text('After covering ');
      show(s.girlnames, '$girlnames');
      text(' body with kisses and suction marks, you want to gain access to her ');
      if (s.age >= 18) {
        text('naked');
      } else {
        text('little');
      }
      text(' breasts by trying to unbuckle her bra. ');
    }
    text(' ');
    if (s.action === 3) {
      text(
        "After ravaging the girl's body for several minutes, you feel you want better access to her nipples and start to undo her bra from behind. ",
      );
    }
    text(' ');
    if (s.action === 4) {
      text('After hugging and kissing ');
      show(s.girlnames, '$girlnames');
      text(' warm, almost topless body, you intend to make the upper part completely accessible by undoing her bra. ');
    }
    text(' ');
    if (s.action === 5) {
      text('You stop kneading ');
      show(s.girlnames, '$girlnames');
      text(
        ' back temporarily, just to get off her bra – the last obstacle before having her entire upper body free and accessible. ',
      );
      s.action15 = true;
    }
    text(' ');
    if (s.action === 7) {
      text(' While having your tongue running a gauntlet between ');
      show(s.girlnames, '$girlnames');
      text(
        ' pussy lips, you feel the need to remove her bra. After wiping some girl-juice away from your lips, you move your hands upward and begin to release it. ',
      );
    }
    text(' ');
    if (s.action === 8) {
      text('After caressing and squeezing ');
      show(s.girlnames, '$girlnames');
      text(' ');
      show(s.pussypart, '$pussypart');
      text(', you feel the urge to have her ');
      if (s.age <= 19) {
        text('teenage');
      } else {
        text('perky');
      }
      text(
        ' breasts hanging free without any clothes obstructing them. Thus, you start to unhook her bra by using careful motions. ',
      );
    }
    html('<br><br>');
    if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
      text(' ');
      if (s.descroll <= 2) {
        text(
          " The girl doesn't object at all as she's either too obedient or too horny to put up any resistance. Her breasts are free and naked in no time, and she displays them fully by raising her arms. ",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(' The girl smiles at you all the time, ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
          text('probably eager to see what nastiness you might try next');
        } else {
          text(
            "but the insincerity in her eyes tells you that it's probably out of pure obedience and not consensual arousal",
          );
        }
        text('.');
      }
      text(' ');
      if (s.descroll >= 4) {
        html(
          ' The girl instantly raises her arms, making it easier for you to take it off. She says in a submissive voice: <br>' +
            '<br>',
        );
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('You like them, ');
            show(s.callname, '$callname');
            text('? You like it when I display my boobs for you?');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('My naked body is ready to serve you, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('You want to bite my nipples? Pin them? I’m ready to be tied up if you want to… abuse me… ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
              text('(faint sobbing)');
              s.willpower -= 1;
            }
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('If ');
            show(s.callname, '$callname');
            text(' wants, I could go topless all day… Just command me.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Just tell me what to do next, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 60 && s.arousal <= 9) {
        s.arousal += 1;
      }
      text(' ');
      s.bra = 0;
      text(' ');
    }
    text(' ');
    if (
      s.chance <= 0 &&
      s.willpower >= 1 &&
      s.willpower <= 24 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
    ) {
      text(' ');
      if (s.descroll <= 2) {
        text(
          'The girl makes a futile attempt at resisting you by pulling her arms together, but quickly succumbs to the fear of making you disappointed. Her breasts become entirely exposed after less than 30 seconds, and she continues to shiver from the uneasiness and discomfort brought on by the nonconsensual undressing you just did. ',
        );
        s.arousal -= 1;
        s.humiliation += 1;
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "She allows you to make her topless, but the undressing infuses her with both humiliation and fear. This is obviously nothing she wants right now, but she acknowledges to herself that she's not strong enough to fight you, either mentally or physically. ",
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        text(
          "You're allowed to undress her, but only after having pulled at her arms a couple of times. She's currently not in the mood for this but is too afraid to make you disappointed. ",
        );
      }
      text(' ');
      s.bra = 0;
      text(' ');
      s.humiliation += 2;
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.stress += 1;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 25 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll <= 2) {
        text("You're instantly pushed away by the girl! She refuses to let you take off her bra, at least for now. ");
      }
      text(' ');
      if (s.descroll === 3) {
        text('The girl shoves your hands away and gives you a loud remark: ');
      }
      text(' ');
      if (s.descroll >= 4) {
        text(
          "You're not allowed to take it off - the girl removes your hands with unsuspected physical strength and says out loud:",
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
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(' ');
          if (s.descroll2 === 1) {
            text('No, get your hands off me! I don’t want to show them to you!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('What the hell are you trying to do? I’m not getting naked.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Haha, nice try, my bra stays on! ');
            if (s.age <= 22 && s.masterage >= 40) {
              text('I don’t want an old man touching my boobies!');
            }
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('No, asshole, that’s out of your reach. My breasts stay in my bra!');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('No-no, that area is forbidden! No assholes allowed!');
          }
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 10 && s.scarefactor <= 1) {
          text(' ');
          if (s.descroll2 === 1) {
            text('No… Please, don’t, okay?');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Hey, you’re moving too fast. Stop it. ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('No… I think I want my bra on for now, okay?');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Hey, stop it… I want it on, okay?');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Hey! Stop! I don’t want to take it off. You have to respect that.');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      s.refuse7b = true;
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.masterlove -= 1;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll <= 2) {
        text(' The girl smiles as you start to undress her. After less than 15 seconds, a pair of  ');
        if (s.body <= 1) {
          text('small kiwi-sized breasts');
        }
        text(' ');
        if (s.body === 2) {
          text('apple-sized breasts');
        }
        text(' ');
        if (s.body === 3) {
          text('deliciously perky breasts');
        }
        text(' ');
        if (s.body >= 4) {
          text(' voluptuous breasts');
        }
        text('  pop out and line themselves up in front of you.');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "The girl seems very eager, and she even tries to help you with the clasp. She's topless after less than five seconds, and you delight in the sight of her ",
        );
        if (s.age <= 19) {
          text('teenage');
        } else {
          text('perky');
        }
        text(' breasts lining up in front of you.');
      }
      text(' ');
      if (s.descroll >= 4) {
        text('The girl stops you in the act and removes them herself - obviously eager to get things moving forward.');
      }
      text(' ');
      s.kissround = 0;
      text(' ');
      s.caressround = 0;
      text(' ');
      s.bodykissround = 0;
      text(' ');
      s.boobfondleround = 0;
      text(' ');
      s.bra = 0;
      text(' ');
      if (s.arousal < t.sedarousalcap) {
        s.arousal += 2;
      }
      text(' ');
    }
    text(' ');
    s.action = 0;
    text(' ');
  }
  text(' ');
  if (s.action8a === true) {
    text(' ');
    if (s.action === 0) {
      text('After giving ');
      show(s.girlname, '$girlname');
      text(' a quick hug, you work your hands down with the intention of removing her bottoms. ');
    }
    text(' ');
    if (s.action === 1) {
      text('While still kissing ');
      show(s.girlname, '$girlname');
      text(', you work your hands down to her ass, and start to pull her bottoms off. ');
    }
    text(' ');
    if (s.action === 2) {
      text('After smothering ');
      show(s.girlname, '$girlname');
      text(' with intense kisses, you grab the sides of her bottoms and start to pull them off.');
    }
    text(' ');
    if (s.action === 3) {
      text('You pause your dominant manhandling of ');
      show(s.girlname, '$girlname');
      text(' and start to pull her bottoms off, as you want to get her entirely naked. ');
    }
    text(' ');
    if (s.action === 4) {
      text(' After caressing ');
      show(s.girlnames, '$girlnames');
      text(
        " back with a couple of seductive strokes, you place your hands on her ass, work yourself out toward her bottoms' sides, and give the garment a determined pull downwards. ",
      );
    }
    text(' ');
    if (s.action === 5) {
      text('You stop massaging ');
      show(s.girlnames, '$girlnames');
      text(' body for a moment, just to pull off her bottoms. This will give you better access to her ass and thighs.');
      s.action15 = true;
    }
    html('<br><br>');
    if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
      text(' ');
      if (s.descroll <= 2) {
        text(' The girl smiles submissively as you strip her lower body and expose her ');
        show(s.pussypart, '$pussypart');
        text('. ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
          text(
            "Her smile looks very artificial, however, and you suspect that she's complying only out of fear of what you might do if she objects.",
          );
        } else {
          text(' A shiver of arousal reveals that this is going exactly in the direction she wants. ');
        }
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          " The girl complies and even helps you with the undressing. She doesn't object at all, and even smiles up at you when you throw the garment away. ",
        );
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 34) {
          text('However, the smile holds as much fear as it does obedience and tells you pretty much about ');
          show(s.girlnames, '$girlnames');
          text(' real emotions right now.');
        }
      }
      text(' ');
      if (s.descroll >= 4) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(
            "The girl looks the other way with her eyes closed. She doesn't resist you while undressing her, but it's obvious that she's not particularly fond of being your sex-toy right now. However, the",
          );
        } else {
          text(
            "The girl shivers from sexual delight and wriggles suggestively while you're pulling her bottoms further and further down toward her ankles. The",
          );
        }
        text(
          ' undressing is as easy as pulling a knife, and you gaze delightfully at the sight of her youthful, naked legs. ',
        );
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 49 && s.chance <= 0) {
        s.arousal -= 2;
        s.humiliation += 2;
      }
      text(' ');
      s.pants = 0;
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 50 && s.arousal <= 10) {
        s.arousal += 2;
      }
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
        if (s.age <= 19) {
          text('The teenager');
        } else {
          text('The girl');
        }
        text(' finds the ordeal rather uncomfortable, ');
        if (s.masterage >= 46 && s.age <= 19) {
          text('especially having such an old man, that could be her father, trying to get her clothes off.');
        } else {
          text('having a dominant man pulling at her bottoms in an attempt to get her clothes off.');
        }
        text(
          " However, she's too afraid of what might happen if she disappoints you and remains compliant, even if her body language reveals that she'd like to keep her garment on for now.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          ' The girl tries to stop you with a couple of faint "no\'s", but you persuade her with ease, and eventually succeed in undressing her lower body.',
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        html(
          " The girl is a bit reluctant at first, but you manage to persuade her with your indomitable will. A sign of discomfort lingers even after she's undressed, however. <br>" +
            '<br>',
        );
        show(s.girlname, '$girlname');
        text(' continues to be uneasy and thinks the entire situation has become awkward and embarrassing.');
      }
      text(' ');
      s.pants = 0;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 30 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll <= 2) {
        text(
          ' However, the girl is not interested in getting naked so soon and pushes your hands away almost immediately. ',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(" The girl glares at you as she pushes your arms away from her. She's not letting this happen right now!");
      }
      text(' ');
      if (s.descroll >= 4) {
        text(' The girl gives you a cocky smile as she shoves your hands away. ');
      }
      html('<br><br>');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.masterlove <= 9 || s.scarefactor >= 1) {
          text(' ');
          if (s.descroll2 === 1) {
            text('No, get your hands off me!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('What the hell are you trying to do? That stays on!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I’m not letting you get inside my pants, mister! Keep away!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Stop it, asshole! You’re not welcome in there!');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Hey! Don’t think you’re allowed to be inside my pants.');
          }
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 10 && s.scarefactor <= 0) {
          text(' ');
          if (s.descroll2 === 1) {
            text('No… Please, don’t, okay?');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('No… Ehh, I want them to stay on, okay? Don’t push it.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Ehm, I’m not comfortable with taking them off right now, okay?');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Hey, stop it… I want them on, okay?');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text("That's a no... Please respect that. I want them on, okay!");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      s.refuse8a = true;
      text(' ');
      s.arousal -= 1;
      text(' ');
      s.masterlove -= 1;
      text(' ');
      s.humiliation += 1;
      text(' ');
      s.happiness -= 1;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll <= 2) {
        text(
          'The girl embraces the idea of getting her lower part naked; therefore, you have no trouble getting her bottoms off. ',
        );
        show(s.girlnames, '$girlnames');
        text(
          ' slender legs are a delightful sight to behold, and they build up uncontrollable arousal inside you as your eyes follow them up toward her groin.',
        );
        s.cumbuild += 2;
      }
      text(' ');
      if (s.descroll === 3) {
        text('The girl welcomes your attempt to undress her, and you have no trouble wiggling her bottoms off. ');
      }
      text(' ');
      if (s.descroll >= 4) {
        text(
          "You have no problem getting the girl's leggings off - in fact, she seems to welcome the initiative with a suggestive smile that begs you to thread into even deeper waters, at least if you do it carefully.",
        );
      }
      text(' ');
      s.pants = 0;
      text(' ');
      if (s.arousal < t.sedarousalcap) {
        s.arousal += 2;
      }
      text(' ');
      s.kissround = 0;
      text(' ');
      s.caressround = 0;
      text(' ');
      s.bodykissround = 0;
      text(' ');
      s.boobfondleround = 0;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action8 === true) {
    text(' ');
    s.chance -= 15;
    text(' ');
    if (s.action === 0) {
      text('You let your hands slide down along ');
      show(s.girlnames, '$girlnames');
      text(' sides until they reach her panties, which you slowly and carefully begin to pull down. ');
    }
    text(' ');
    if (s.action === 1) {
      text('While kissing ');
      show(s.girlname, '$girlname');
      text(' gently on her cheeks, you move your hands down until they reach the elastic band holding up her ');
      show(s.pantiespart, '$pantiespart');
      text(', which you start to pull off. ');
    }
    text(' ');
    if (s.action === 2) {
      text('After slurping all over ');
      show(s.girlnames, '$girlnames');
      text(' body for a couple of minutes, you want to increase your access to it by removing her ');
      show(s.pantiespart, '$pantiespart');
      text('.');
    }
    text(' ');
    if (s.action === 3) {
      text('After several minutes of physically abusing ');
      show(s.girlname, '$girlname');
      text(', you want to make her lower body completely naked by removing her ');
      show(s.pantiespart, '$pantiespart');
      text('. ');
    }
    text(' ');
    if (s.action === 4) {
      text('After carefully stroking and holding ');
      show(s.girlnames, '$girlnames');
      text(' body, you move your hands to the sides of her ');
      show(s.pantiespart, '$pantiespart');
      text(' and start to pull them down. ');
    }
    text(' ');
    if (s.action === 5) {
      text('You stop your massage for a short moment, just to pull off ');
      show(s.girlnames, '$girlnames');
      text(' ');
      show(s.pantiespart, '$pantiespart');
      text('. This will leave her entire lower body free of obstacles and give you access to her most private parts. ');
      s.action15 = true;
    }
    html('<br><br>');
    if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
      text(' ');
      if (s.descroll <= 2) {
        text(
          'You have no trouble getting the girl’s undies away – she’s either too aroused or too obedient to say otherwise.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'Undressing the girl is like taking off clothes from a doll – she’s totally unresponsive and allows you to jerk, snap, and pull at her body in any way you want. ',
        );
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 && s.arousal <= 0) {
          text(
            'She feels distant, however, making you suspect that her hidden emotions don’t think too highly about getting her pussy exposed like this.',
          );
        }
      }
      text(' ');
      if (s.descroll >= 4) {
        text(
          'You’re not met by any resistance as you start to undress the girl, in fact, she’s even helping you by kicking her undies away once they reach her ankles.',
        );
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40 && s.arousal <= 9) {
        s.arousal += 1;
      }
      text(' ');
      s.humiliation += 1;
      text(' ');
      s.panties = 0;
      text(' ');
    }
    text(' ');
    if (
      s.chance <= 0 &&
      s.willpower >= 1 &&
      s.willpower <= 24 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
    ) {
      text(' ');
      if (s.descroll <= 2) {
        text(
          'The girl is very reluctant to letting you take her undies off, and she even tries to plead with you to leave them on for now. Her weak mind is easy to persuade, however, and your wish is fulfilled after a minute of nagging.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'The girl uses her entire arsenal of yelps and bodily reactions to tell you that this isn’t something she wants. ',
        );
        show(s.girlnames, '$girlnames');
        html(
          ' willpower isn’t strong enough to withstand the mental pressure you subjugate her to, however, and you succeed in getting her undies off eventually. <br>' +
            '<br>You fail in your endeavor to arouse the girl, though. ',
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        text(' ');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('No, please… Come on… No…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('I don’t… I don’t know if I want to… Please… can’t we just…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("Hey…. Please… it's embarrassing…");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('No… I… I don’t feel comfortable…');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('I don’t… I don’t think I want to… Please, can’t we just…');
          }
          text(' ');
        });
        html('<br><br> Despite ');
        show(s.girlnames, '$girlnames');
        html(
          ' pleading words and obvious discomfort over having to remove her undies, you manage to persuade her to take them off after less than a minute’s harrying. <br>' +
            '<br> She’s very regretful and feels embarrassed after getting naked in front of you. ',
        );
        if (s.age <= 19 && s.masterage >= 46) {
          text(
            " The fact that you're old enough to be her father doesn’t help soothing the tense awkwardness either. ",
          );
        }
        text(' ');
      }
      text(' ');
      s.humiliation += 2;
      text(' ');
      s.masterlove -= 1;
      text(' ');
      s.happiness -= 1;
      text(' ');
      s.arousal -= 2;
      text(' ');
      s.panties = 0;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 25 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll <= 2) {
        text(
          'However, you fail to get your desires fulfilled. The girl refuses and pushes your hands away when you come too close to her middle parts.',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('Despite putting on your most ');
        if (s.action !== 3) {
          text('confident');
        } else {
          text('dominating');
        }
        text(
          " smile, you fail to gain the girl's permission. She physically rejects your attempt and waves her finger as if you've just put your hand too deep down the cookie jar. ",
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        text(
          'Unfortunately, you fail to get the girl’s permission - instead, you’ve made her both upset and uneasy. She refuses to let you pull them off.',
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
        if (s.masterlove <= 14 || s.scarefactor >= 2) {
          text(' ');
          if (s.descroll2 === 1) {
            text('Get your fucking hands off me, asshole!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('No! You’re not getting inside my panties, asshole.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Fuck you, you’re not touching me again, you hear?');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Stop it! Those are not coming down any time soon, mister!');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Get your fingers away from me! You’re disgusting.');
          }
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 15 && s.scarefactor <= 1) {
          text(' ');
          if (s.descroll2 === 1) {
            text('Ehm, no, please, stop it. I’m not taking them off.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Hehe, no, stop it. Just let them be, okay?');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('No, no, no sir, that’s not possible. Get your paws away from me.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Stop being such a perv… (laughter)… That ain’t happening!');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Sorry. NO! Stop it, okay?');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (s.masterlove <= 19) {
        s.scarefactor += 1;
      }
      text(' ');
      s.refuse8 = true;
      text(' ');
      s.arousal -= 2;
      text(' ');
      s.masterlove -= 2;
      text(' ');
      s.humiliation += 2;
      text(' ');
      s.happiness -= 1;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll <= 2) {
        text(
          'You’re not met by any obstructions, just a suggestive smile, when you wiggle her undies away from her ankles. The girl is both nervous and aroused – she’s lingering in a state where you have the possibility to catapult this into something ecstatic, but also botch everything if you make the wrong move. ',
        );
        if (s.arousal <= 0) {
          s.arousal = 2;
        }
      }
      text(' ');
      if (s.descroll === 3) {
        if (s.scarefactor <= 1 && s.masterlove >= 20) {
          text(
            'The girl giggles as you pull her undies off and both of you laugh when they become stuck on one of her toes.',
          );
        } else {
          text(
            'Despite your earlier wrong-doings toward the girl, she’s letting this one slip – probably due to a growing need for sexual satisfaction that she hopes will make things better for both of you.',
          );
        }
        text(
          ' After getting naked, she pulls her legs together like a mermaid, signaling that she’s not quite ready to let you thrust yourself into her pussy.',
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        text(
          'The girl doesn’t object as you pull them off, but seems a bit uneasy about it. However, she fails to hide her arousal - you notice a shivering flare running through her face when her pussy becomes exposed. ',
        );
      }
      text(' ');
      s.panties = 0;
      text(' ');
      if (s.arousal < t.sedarousalcap) {
        s.arousal += 2;
      }
      text(' ');
      s.refuse1 = false;
      text(' ');
      s.refuse2 = false;
      text(' ');
      s.refuse3 = false;
      text(' ');
      s.kissround = 0;
      text(' ');
      s.caressround = 0;
      text(' ');
      s.bodykissround = 0;
      text(' ');
      s.boobfondleround = 0;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action7c === true) {
    text('\t ');
    if (s.boobfondleround === 0) {
      text(' ');
      if (s.action === 0) {
        text('You put your hands against ');
        show(s.girlnames, '$girlnames');
        text(' naked breasts and start to fondle and squeeze them with a gentle touch. ');
      }
      text(' ');
      if (s.action === 1) {
        text('While continuing to kiss and make out with ');
        show(s.girlname, '$girlname');
        text(', you decide to fondle her naked breasts, hoping it will entice her further.');
      }
      text(' ');
      if (s.action === 2) {
        text('While covering ');
        show(s.girlnames, '$girlnames');
        text(' body with smothering kisses, you turn the act up a notch by grabbing her breasts.');
      }
      text(' ');
      if (s.action === 3) {
        text('You shift your focus to ');
        show(s.girlnames, '$girlnames');
        text(' breasts, which you begin to pinch and squeeze thoroughly. ');
      }
      text(' ');
      if (s.action === 4) {
        text('While hugging and touching ');
        show(s.girlnames, '$girlnames');
        text(
          ' topless body, you move your hands down to her breasts, which you start to squeeze with enticing gentleness. ',
        );
      }
      text(' ');
      if (s.action === 5) {
        text('You move your hands slowly up toward the front of ');
        show(s.girlnames, '$girlnames');
        text(
          ' torso, and start to massage her breasts, giving them all of your focus instead of the rest of her body.',
        );
        s.action15 = true;
      }
      text(' ');
      if (s.action === 7) {
        text(' While still letting your tongue splatter girly-juice up and down ');
        show(s.girlnames, '$girlnames');
        text(
          ' pussy, you stretch your hands all the way up until you feel her naked breasts settling inside your palms. ',
        );
      }
      text(' ');
      if (s.action === 8) {
        text('You shift your focus to ');
        show(s.girlnames, '$girlnames');
        text(' breasts instead of her pussy and start to squeeze them with enticing, yet careful motions.');
        s.action = 6;
        text(' ');
      }
      html('<br><br>');
      if (s.body <= 1) {
        text(
          ' The girl’s boobs are almost non-existent because of her young age and lean body figure. They fit comfortably between your thumb and index finger, and a great deal of the boob-meat you catch consists of surrounding skin. ',
        );
      }
      text(' ');
      if (s.body === 2) {
        text(
          'The girl’s boobs are very petite, like medium-sized apples, and fit comfortably in your hands without spilling over. ',
        );
      }
      text(' ');
      if (s.body === 3) {
        text(
          'The girl’s boobs are round and firm, like two oranges, creating a delightful filling sensation as you hold them in your hands.',
        );
      }
      text(' ');
      if (s.body >= 4) {
        text(
          'The girl’s boobs are big, like the size of a soft, squishy cantaloupe, and your hands are almost buried in their voluptuousness as you grab them. ',
        );
      }
      html('<br><br>');
    }
    text(' ');
    if (s.boobfondleround === 1) {
      text(' You continue to fondle the girl’s breasts, ');
      if (s.action === 3) {
        text(
          'using wild, stimulating pulls in an attempt to make her enjoy the savageness you’re overwhelming her with',
        );
      } else {
        text('lightly pinching, sucking, and holding them in an attempt to arouse her further');
      }
      html('. <br><br>');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40 || s.willpower <= 0) {
      text(' ');
      if (s.boobfondleround === 0) {
        text(' ');
        if (s.descroll <= 2) {
          show(s.girlname, '$girlname');
          text(
            " is either too afraid or too submissive to make any objections. On the contrary, she's actually helping you get a better grip of them by pressing her bosom further out. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You can freely wallow in their soft wonderfulness since ');
          show(s.girlname, '$girlname');
          text(' is either too obedient or too submissive to even think about resisting you. ');
        }
        text(' ');
        if (s.descroll >= 4) {
          show(s.girlname, '$girlname');
          text(' smiles at you and thrusts her bosom outward to make it easier for you to indulge in its softness. ');
        }
        text(' ');
      }
      text(' ');
      if (s.boobfondleround === 1) {
        text(' ');
        if (s.descroll <= 2) {
          text("Even as they're turning reddish and sore, ");
          show(s.girlname, '$girlname');
          text(' endures your protracted feast on her bosom and still gives you full access to her upper body. ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            text("However, it's hard to tell if she actually likes it.");
          } else {
            text(
              "An enticed, submissive look confirms that you've also succeeded in taking her lust several steps forward with your actions.",
            );
            if (s.arousal <= 10) {
              s.arousal += 1;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlnames, '$girlnames');
          text(
            " nipples are getting more and more reddish from your feasting, but she's not pulling her upper body away, despite the obvious pain she must be feeling. This confirms the girl's obedience once again. ",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          show(s.girlname, '$girlname');
          text(
            " leans her head backward and gives herself away to your reveling in her upper body's features, despite a noticeable soreness turning visible around her areolas. ",
          );
        }
        text(' ');
      }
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
      if (s.boobfondleround === 0) {
        text(' ');
        if (s.descroll <= 2) {
          show(s.girlname, '$girlname');
          text(
            " tries to fold herself away, enough to make it hard for you to reach them, but your determination eventually makes her submit. There's a sense of uneasiness growing stronger and stronger for every minute, however, and you understand that you've failed to entice her. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(' You botch your attempt at enticing ');
          show(s.girlname, '$girlname');
          html(' when you bite her nipples way too hard, causing the girl to scream out in pain. <br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Ooww! Fuck, that hurt! You’re not careful enough!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Ouch! Please, they’re sensitive! You have to be careful!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Ouch! What are you doing? Please, you don’t know how sensitive they are!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Fuck that hurt! What are you doing? They’re not caramels!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Ooouch! Fuck, why did you bite me so hard? ');
            }
            text(' ');
          });
          html('<br><br><b><em>You have failed miserably and the girl refuses to continue!</em></b> ');
          s.refuse7c = true;
          text(' ');
          s.arousal -= 2;
          text(' ');
          s.pain += 1;
          text(' ');
          if (s.arousal >= 5) {
            s.arousal = 2;
          }
          text(' ');
        }
        text(' ');
        if (s.descroll >= 4) {
          html(
            " You're way too sloppy and way too rough, causing the girl more pain than pleasure. Your failure doesn't make her push you away, however, at least not for now. <br>" +
              '<br>The ordeal has made ',
          );
          show(s.girlname, '$girlname');
          text(
            ' severely stressed, though, and there are no good things coming out from this other than the view and taste of her delicate boobies.',
          );
          s.stress += 2;
          text(' ');
        }
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.masterlove -= 1;
        text(' ');
        s.arousal -= 1;
        text(' ');
      }
      text(' ');
      if (s.boobfondleround === 1 && s.action7d === false) {
        text(' ');
        if (s.descroll <= 1) {
          show(s.girlname, '$girlname');
          html(
            ' finally finds the strength to object her unpleasant ordeal. She pushes your hands away and covers her tits with her arms while uttering. <br>' +
              '<br>',
          );
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Please, no more, okay?');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("I’ve had enough. It's painful. They're very sensitive today.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('My nipples are hurting. No more, please!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I can’t stand this, it hurts too much, please let's do something else…");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('I don’t want to continue… It’s not pleasant, okay?');
            }
            text(' ');
          });
          text(' ');
          s.pain += 1;
          text(' ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('Your snarfing on ');
          show(s.girlnames, '$girlnames');
          text(
            ' nipples has turned into a sloppy display of reddish hue and moist skin, as your second attempt at arousing the girl fails. The discomfort makes her spin around, causing an abrupt end to the delightful intercourse you had with her boobs. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('The painful and unpleasant ordeal has become too much for ');
          show(s.girlname, '$girlname');
          text(' to stand. She suddenly jolts away from you and covers her naked breasts with her arms.');
        }
        text(' ');
        if (s.descroll >= 4) {
          text("By now, you've been able to feast on them for many minutes, but the ordeal ends abruptly when ");
          show(s.girlname, '$girlname');
          html(' suddenly pushes you away and says out loud: <br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text("This isn’t comfortable. It hurts! I don’t want you doin' that, okay?");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Please, no more, they’re sore and I’m feeling really dizzy…');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Please, stop it… They’re hurting.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('No more, okay? Please, they’re really sore today…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("I don’t want to continue… It’s not pleasant, okay? You're too rough and they're so sensitive.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        s.refuse7c = true;
        text(' ');
        s.arousal -= 1;
        text(' ');
        s.pain += 1;
        text(' ');
        s.masterlove -= 1;
        text(' ');
      }
      text(' ');
      if (s.boobfondleround === 1 && s.action7d === true) {
        text(' ');
        if (s.descroll <= 2) {
          text('You believe that ');
          show(s.girlname, '$girlname');
          text(
            " no longer finds your focus on her tits pleasing, at least judging from her growing uneasiness. You're probably too rough or have managed to make the ordeal a bit too lengthy for her to enjoy.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            " is no longer interested but allows you to touch her tits for a couple of more minutes. They're reddish from too many pinches, and you guess that you've driven this ordeal a bit too far, which is why the girl wants it to stop. ",
          );
          s.nipplewear += 1;
          text(' ');
        }
        text(' ');
        if (s.descroll >= 4) {
          text('Despite sharing a dance of arousal with ');
          show(s.girlname, '$girlname');
          text(
            " only a couple of minutes ago, her lust has transformed into feelings of uneasiness and discomfort. You're either too rough or too eager for her to appreciate the intimacy right now.",
          );
        }
        text(' ');
        s.arousal -= 1;
        text(' ');
        s.pain += 1;
        text(' ');
      }
      text(' ');
      s.action7d = false;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 30 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.boobfondleround === 0) {
        text(' ');
        if (s.descroll <= 2) {
          show(s.girlname, '$girlname');
          text(" isn't interested at all and immediately pushes your hands away. She refuses to continue.");
        }
        text(' ');
        if (s.descroll === 3) {
          text('But you only get to wallow in ');
          show(s.girlnames, '$girlnames');
          text(' boobish features for a couple of seconds before she pushes your hands away.');
        }
        text(' ');
        if (s.descroll >= 4) {
          text('However, you get to caress them for no longer than five seconds before ');
          show(s.girlname, '$girlname');
          text(' finds it too uncomfortable and invasive. She pushes your hands away and says out loud:');
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.masterlove >= 10 && s.scarefactor <= 1) {
            text(' ');
            if (s.descroll2 === 1) {
              text("No. You’re hands ain't goin’ there…");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Nope, that’s access denied, sir! (cocky smile)');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Hey, stop it! Those are very delicate… (smile)');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Hey mister, that’s a no!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Nope, ah-ah! Stop it!');
            }
            text(' ');
          }
          text(' ');
          if (s.masterlove <= 9 || s.scarefactor >= 2) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Get your filthy hands off me!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('What the fuck are you trying to do, asshole?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I don’t want your fucking hands on me!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Stop it, asshole!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('No fuckin’ way you’re touching my tits!');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        s.masterlove -= 1;
        text(' ');
      }
      text(' ');
      if (s.boobfondleround === 1 && s.action7d === true) {
        text(' ');
        if (s.descroll <= 2) {
          text('Despite her earlier show of positive enticement, ');
          show(s.girlname, '$girlname');
          text(' has lost interest in letting you touch her boobs.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(" You've gone too far or become too rough - causing ");
          show(s.girlname, '$girlname');
          text(' to end your wallowing by pushing your hands away from her.');
        }
        text(' ');
        if (s.descroll >= 4) {
          text('You fail to build on ');
          show(s.girlnames, '$girlnames');
          text(
            ' arousal by becoming overly-eager and selfish. The girl pushes your hands away after you fail to heed her third warning.',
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
            text('No, stop. I’m hurting, okay?');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('What are you doing? Stop pinching me like that. My boobs are all red and sore! ');
            s.nipplewear += 1;
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('This is becoming a bit too much for me… Look at them, all reddish and sore!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text("My boobs feel sore today, I don’t want you to touch them… They're already red from your pinching! ");
            s.nipplewear += 1;
          }
          text(' ');
          if (s.descroll2 === 5) {
            text("Please, that’s enough… I'm too sore to go through with this, okay?");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      s.arousal -= 2;
      text(' ');
      s.humiliation += 1;
      text(' ');
      s.nipplewear += 1;
      text(' ');
      s.action7d = false;
      text(' ');
      s.refuse7c = true;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.boobfondleround === 0) {
        text(' ');
        if (s.descroll <= 2) {
          text('Her reaction to your touch is an expression of pleasure that ');
          if (s.arousal <= 0) {
            text('re-aligns');
          } else {
            text('adds further to');
          }
          text(' her sexual arousal.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Your delightful touch succeeds in ');
          if (s.arousal <= 0) {
            text(' re-aligning ');
            show(s.girlnames, '$girlnames');
            text(' sexual emotions into something more positive and relaxed');
          } else {
            text('rising ');
            show(s.girlnames, '$girlnames');
            text(' arousal to an even higher ground than before');
          }
          text('.');
        }
        text(' ');
        if (s.descroll >= 4) {
          text('You make your move to her boobs in just the right time and succeed in arousing her interest ');
          if (s.arousal >= 1) {
            text('even further');
          } else {
            text('from the somewhat rigid tenseness she felt before');
          }
          text('.');
        }
        text(' ');
      }
      text(' ');
      if (s.boobfondleround === 1 && s.action7d === true) {
        text(' ');
        if (s.descroll <= 2) {
          text("Your boob-fondling transpires into a lengthy act that's also grown into a real feast of lustfulness. ");
          show(s.girlname, '$girlname');
          text(" continues to moan and utter pleasurable sounds as you pinch, lick, and kiss the girl's nipples and ");
          if (s.body <= 2) {
            text('skinny breasts');
          } else {
            text('voluptuous breasts');
          }
          text('.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Your pleasurable act continues, and you increase the moistness and redness on ');
          show(s.girlnames, '$girlnames');
          text(
            ' breast as you smother them with even more delicate kisses and bites. The girl answers your stimulation with sighs and moans of excitement. ',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "Your act borders to that of lechery, but you're knowledgeable enough in bosom anatomy to know the limit of when a bite becomes too hard, or a pinch too painful. Instead of screams, ",
          );
          show(s.girlname, '$girlname');
          text(' answers your intense wallowing with sighs of ');
          if (s.arousal >= 3) {
            text('unbearable lust');
          } else {
            text('growing lust');
          }
          text(' and high-pitched moans.');
        }
        text(' ');
      }
      text(' ');
      if (s.boobfondleround === 1 && s.action7d === false) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            'With a lesson learned from your earlier mishap, you change your tactics and succeed in arousing the girl. Her nipples turn from little nubs into throbbing, engorged teats and your "bosom blowjob" stimulates her into a more positive mood.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            ' becomes more relaxed as her nipples adjust to your maneuvers, which turns the rather unpleasant situation earlier into a stimulating act that propels your seduction in the right direction.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text('You avoid the parts of ');
          show(s.girlnames, '$girlnames');
          text(
            ' breasts that expressed discomfort and soreness earlier and succeed in regaining what you lost during your first mistake. The girl is now much calmer and welcomes your tongue as it gropes and twists itself around her nipples. ',
          );
        }
        text(' ');
      }
      text(' ');
      s.action7d = true;
      text(' ');
      if (s.arousal < t.sedarousalcap) {
        s.arousal += 1;
      }
      text(' ');
    }
    text(' ');
    s.boobfondleround += 1;
    text(' ');
    s.kissround = 0;
    text(' ');
    s.caressround = 0;
    text(' ');
    s.bodykissround = 0;
    text(' ');
    s.lickround = 0;
    text(' ');
    s.talkround = 0;
    text(' ');
    s.action = 6;
    text(' ');
  }
  text(' ');
  if (s.action9 === true) {
    text(' ');
    if (s.lickround === 0) {
      text(' ');
      if (s.action === 0) {
        text('With ');
        if (s.naked === true) {
          show(s.girlname, '$girlname');
          text(' completely naked');
        } else {
          show(s.girlnames, '$girlnames');
          text(' lower body completely naked');
        }
        text(
          ', you hurry down on your knees and start overwhelming her pussy with teasing bites and a thorough tongue.  ',
        );
      }
      text(' ');
      if (s.action === 1) {
        text('After passionately kissing ');
        show(s.girlnames, '$girlnames');
        text(' face, you go down on your knees and bury your tongue between her naked pussy lips. ');
      }
      text(' ');
      if (s.action === 2) {
        text('While moving your tongue over ');
        show(s.girlnames, '$girlnames');
        text(
          ' naked body, you go further and further down before making a quick launch that buries your mouth between her pussy lips. ',
        );
      }
      text(' ');
      if (s.action === 3) {
        text(' Your abuse of ');
        show(s.girlname, '$girlname');
        text(
          ' shifts its focus to her lower body as you go down with your tongue to her pussy and start to lick and bite every delicate part of it.  ',
        );
      }
      text(' ');
      if (s.action === 4) {
        text(' You momentarily release ');
        show(s.girlname, '$girlname');
        text(
          ' from your embrace and move further down, until your tongue is right over her naked pussy, which you start to lick and kiss with loving devotion. ',
        );
      }
      text(' ');
      if (s.action === 5) {
        text(' You make sure ');
        show(s.girlname, '$girlname');
        text(
          " lies comfortably on her back as you start massaging her calves, thighs, and lower body. It's all a precursor to a bolder move, however, which is set into action when you drop a couple of kisses right above the girl's clitoris. Your tongue buries itself in the softness of her naked pussy a second later, and it plows through her labia in a wet display of hunger and delicacy. ",
        );
      }
      text(' ');
      if (s.action === 6) {
        text(' You decide to leave ');
        show(s.girlnames, '$girlnames');
        text(
          ' boobs and start to move your tongue down over her naked belly instead. A couple of intense seconds later, you make an even bolder move and bury your mouth deep inside her pussy, which you begin to lick and kiss with furious passion. ',
        );
      }
      text(' ');
      if (s.action === 8) {
        text(" You're already fingering ");
        show(s.girlnames, '$girlnames');
        text(' pussy, ');
        if (s.arousal <= 0) {
          text('trying to make her uneasiness dissipate');
        } else {
          text(', but to take her lust to a whole new level');
        }
        text(', you decide to place your head between her legs and bury your tongue deep inside her labia. ');
      }
      html('<br><br>');
      if (s.arousal <= -1) {
        text("The girl's pussy is dry and shriveled, far away from bearing any form of enticement and sexual lust. ");
      }
      text(' ');
      if (s.arousal === 0) {
        text(
          "The girl's pussy is dry and unwelcoming. You have some work to do here if you want to stir her sexual lust into something interesting. ",
        );
      }
      text(' ');
      if (s.arousal >= 1 && s.arousal <= 3) {
        text(
          "The girl's pussy is wet, and her labia has begun to swell. It's clear that she feels some form of sexual enticement.",
        );
      }
      text(' ');
      if (s.arousal >= 4) {
        text(
          "The girl's vagina drips with pussy-juice! She's very aroused, and her entire body starts to shiver from uncontrollable lust when it notices your attempt to stimulate her orally. ",
        );
      }
      html('<br><br>');
    }
    text(' ');
    if (s.lickround === 1) {
      text(' ');
      if (s.descroll2 <= 2) {
        text('You continue to let your tongue run a gauntlet between ');
        show(s.girlnames, '$girlnames');
        text(' pussy lips, increasing both your intensity and the pressure against her clitoris.');
      }
      text(' ');
      if (s.descroll2 >= 3) {
        text('You decide to continue running your mouth up and down ');
        show(s.girlnames, '$girlnames');
        text(' labia, shifting between licking it with your tongue and placing careful bites and strategic kisses. ');
      }
      html('<br><br>');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40 || s.willpower <= 0) {
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        s.humiliation += 2;
      }
      text(' ');
      if (s.chance >= 1) {
        s.arousal += 2;
      }
      text(' ');
      if (s.chance <= 0) {
        s.arousal -= 2;
      }
      text(' ');
      if (s.lickround === 0) {
        text(' ');
        if (s.descroll <= 2) {
          show(s.girlname, '$girlname');
          text(
            " isn’t making any signs of resisting - you're fully invited as she spreads her legs wide apart and bends her ",
          );
          if (s.naked === true) {
            text('naked');
          }
          text(' body into an arch to give you full access. ');
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            ' welcomes your tongue, either out of obedience, or from the pleasure of becoming sexually abused in a rather strange but still potentially stimulating way.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text("You face no resistance or rejecting comments. There's no doubt that ");
          show(s.girlname, '$girlname');
          text(' is your ');
          if (s.wsex >= 1) {
            text('obedient wife');
          } else {
            text('slave');
          }
          text(', and that you can do whatever you want with her ');
          if (s.age <= 19) {
            text('teenage');
          }
          text(' body.');
        }
        text(' ');
      }
      text(' ');
      if (s.lickround === 1) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            'The girl screams and jerks her body from side to side in response to the oral stimulation. You have to hold her waist in a firm grip to proceed uninterrupted. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            "The girl doesn't know what to do with her arms; she's flailing them from side to side, occasionally letting them rest on the top of your head or over her outstretched legs. <br>" +
              '<br>' +
              'Her body continuously arches itself in uncontrollable bouts, and she lets out screams of what you perceive as a passionate response to your tongue, as it writhes itself around her clitoris.',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "The girl proceeds with her unyielding offering to her master, lying exposed, outstretched, and entirely accessible to you. She's also wiggling her body from side to side while uttering faint moans of what you recognize as positive sexual stimulation.",
          );
        }
        html('<br><br>');
        if (s.arousal <= 0 && s.chance <= 0) {
          text('However, all signs of arousal are fake. ');
          show(s.girlnames, '$girlnames');
          text(
            ' pussy is moist from saliva, but also shriveled and devoid of the natural swelling that comes from real sexual stimulation.',
          );
        }
        text(' ');
        if (s.arousal >= 2 && s.chance >= 1) {
          text(
            'Your slave enjoys herself, confirmed by several signs of sexual enticement: a swollen labia, a seeping wetness, and shivers of arousal that rock her lower body when you move your tongue over the right spots.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (
      s.chance <= 0 &&
      s.willpower >= 1 &&
      s.willpower <= 19 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
    ) {
      text(' ');
      if (s.lickround === 0) {
        text(' ');
        if (s.arousal >= 1) {
          html(
            'Unfortunately, your skill in licking pussy is not good enough to build on her current arousal, causing the magic to fade fast.<br>' +
              '<br>',
          );
        }
        text(' ');
        if (s.descroll <= 2) {
          show(s.girlname, '$girlname');
          text(' is uneasy and uncomfortable with having you, ');
          if (s.masterage >= 46) {
            text('an old man');
          } else {
            text('a reckless man');
          }
          text(', eating away at her ');
          if (s.age <= 19) {
            text('teenage');
          }
          text(
            " pussy like it's a meal. However, the girl's low willpower makes her succumb to your desires, and she doesn't resist you other than with occasional yelps.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlname, '$girlname');
          text(
            " finds this very awkward and not stimulating or pleasing at all. She's holding her hands over her face and lies motionless as you try your best to arouse her sexually - without success. ",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          show(s.girlname, '$girlname');
          text(
            " is distraught and uncomfortable, but too weak to physically resist you. She's pleading with you to stop, but you make one last attempt at turning the table around by going all-in with your tongue. This fails, though, leaving the girl even less aroused than before. ",
          );
        }
        text(' ');
        s.arousal -= 2;
        text(' ');
        s.masterlove -= 1;
        text(' ');
        s.humiliation += 2;
        text(' ');
      }
      text(' ');
      if (s.lickround === 1 && s.action9b === false) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            'The girl becomes terrified when she understands that her predicament is far from over. She holds her posture for another five minutes, letting you "do her" pussy, but the unpleasantness eventually becomes too much to handle, forcing ',
          );
          show(s.girlname, '$girlname');
          text(" to cancel the act altogether, as she's no longer able to physically control herself.");
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl yelps from terror as you grab her waist and signal that the unpleasant act isn't over yet. Despite your attempt to shift strategies concerning your angle of oral approach, you fail to arouse ",
          );
          show(s.girlname, '$girlname');
          html(
            " - instead, she's left even more uncomfortable than before. <br><br>" +
              'After ten minutes of continuous agony, the girl pushes your head away and says out loud:',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          html(
            "The girl twists from side to side, making it difficult for you to focus on one spot. And her churnings are not from sexual ecstasy. She's moving restlessly due to severe discomfort and an unpleasant ticklish sensation that's driving her mad. <br>" +
              '<br>' +
              "You're allowed to moist her little pussy for ten more minutes before she's forced to cancel the act by pushing your head away.",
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
            text('Hey… No, please… stop. I can’t take it!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Please! No! It’s too unpleasant! I can’t have you down there… ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I… I’m sorry but I just can’t, I just can’t let you continue. It’s impossible!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('I can’t stand it any longer! I’m sorry but… But it’s too much.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('I’m sorry but this is uncomfortable and I don’t want you to continue… okay? Please.');
          }
          text(' ');
        });
        text(' ');
        s.arousal -= 2;
        text(' ');
        s.humiliation += 2;
        text(' ');
        s.refuse9 = true;
        text(' ');
      }
      text(' ');
      if (s.lickround === 1 && s.action9b === true) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            "The earlier build-up of arousal fades away, and you're not gaining any ground when you work the girl's pussy. She's mostly silent, and probably doesn't find it too unpleasant, but you get no response from her labia and feel no sensations of excited tremors in her body.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "Painful cramps suddenly overwhelm your tongue and you fail to build on the arousal created just a few minutes ago. The cramping makes it impossible to stimulate the girl's labia with any advanced moves. She still allows you to do her, but has turns silent, finding the act both monotonous and dull, but probably not too unpleasant.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "The girl tries her best to sound aroused, but both of you notice that your tongue is losing energy fast. It's beset by cramps and fatigue, unable to propel this act much further, at least not for now.",
          );
        }
        text(' ');
      }
      text(' ');
      s.action9b = false;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 20 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.lickround === 0) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            'Your act stuns the girl at first, but she quickly regains her ability to act and pushes you away, letting you place just a couple of wet strokes over her labia.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl's quick - just two seconds after you've pulled your tongue between her pussy lips, the girl pushes your head away and says:",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "The girl grabs you by the temples and shoves your head away, just a second after you've begun your oral act.",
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
            text('Hey hey, no… Not there, okay? ');
            if (s.willpower >= 40 && s.masterlove <= 49) {
              text('Fuck, that was gross!');
            }
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Hey! I don’t want your tongue there, okay?');
          }
          text(' ');
          if (s.descroll2 === 3) {
            if (s.arousal <= 0 && s.masterlove <= 39) {
              text('Hey, what the hell are you doing? Asshole! Don’t even think about it.');
            } else {
              text('Hehe, no, stop it! Not there, okay?');
            }
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Hey, what the hell? No, not here… That’s… disgusting.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            if (s.age >= 19) {
              text('No, please, don’t go there, okay… I’m not comfortable with that!');
            } else {
              text("Noo… Please. I don’t want you down there, okay? That's my private area…");
            }
          }
          text(' ');
        });
        text(' ');
        s.arousal -= 2;
        text(' ');
        s.masterlove -= 1;
        text(' ');
        if (s.masterlove <= 29) {
          s.scarefactor += 1;
        }
        text(' ');
        s.humiliation += 1;
        text(' ');
        s.stress += 1;
        text(' ');
        s.action = 0;
        text(' ');
      }
      text(' ');
      if (s.lickround === 1 && s.action9b === true) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            "The act has become too monotonous by now, and your slave is no longer interested in having you between her legs. She squeezes them together and ejects your head like she's giving birth to a baby.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'Unfortunately, you make one wrong move that causes her significant discomfort and pain. She pushes your head away and says out loud:',
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "Sadly, you're not able to build on your previous gains. The girl's arousal plummets when you become too monotonous and too reckless. Finally, she grabs your head and pushes it away, effectively ending the oral act you're doing on her.",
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
            text('Hey, that hurt! You have to be ');
            if (s.willpower >= 40) {
              text('fucking');
            }
            text(' careful when you’re down on me, okay?');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Fuck! That really hurt! I don’t like it when you suckle on my pussy, okay?');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Hey! You can’t use your ');
            if (s.willpower >= 40) {
              text('fucking');
            }
            text(' teeth! Not like that!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('No, no, this is too uncomfortable. I don’t want you down there, okay!');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Please, please, you have to stop! ');
            if (s.masterage >= 46 && s.masterlove <= 44) {
              text(
                " Your… seeing your gray hair is a real turn off, I’m not too keen on havin’ an old guy like you doin' me down there, okay.",
              );
            } else {
              text('You’re not doing it right, okay!');
            }
          }
          text(' ');
        });
        text(' ');
        s.arousal -= 2;
        text(' ');
        s.action9b = false;
        text(' ');
      }
      text(' ');
      s.refuse9 = true;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.lickround === 0) {
        text(' ');
        if (s.arousal <= 0) {
          text('Despite a difficult start, your tongue succeeds in gaining ground, stimulating ');
          show(s.girlname, '$girlname');
          text(' into a state of less uneasiness than before.');
        }
        text(' ');
        if (s.arousal >= 1) {
          text('Your tongue arrives in just the right time, and succeeds in arousing ');
          show(s.girlname, '$girlname');
          text(' even further into the whirling dance of carnal desires. ');
        }
        html('<br><br>');
        if (s.descroll <= 2) {
          text(
            "She's writhing her body in response and has trouble keeping still, forcing you to hold her around her waist to secure the continuation of your oral act.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          if (t.cat2 === true) {
            text(
              'She draws up her legs, wrapping them tight around your head and you suddenly realize with a jolt of adrenaline that you aren’t able to breathe. Caitlin’s lust-soaked pussy has become your entire universe and you service it frantically, hoping you get her off before you pass out from a lack of oxygen. ',
            );
            t.catspec = true;
            text(' ');
          } else {
            text(
              "She's begun to yelp and moan as the oral stimulation pulls her closer and closer to an orgasm. You've managed to press on just the right spots inside her vagina, whose throbbing response sends a clear signal that you're doing everything right.",
            );
            s.arousal += 1;
          }
        }
        text(' ');
        if (s.descroll >= 4) {
          if (t.cat2 === true) {
            text(
              ' No sooner have you embraced Caitlin’s pussy with your lips than you feel her hands grasp the back of your head and she pushes you down deeper into the space between her hips. Her clitoris is firm as a pebble and her ample wetness flows over your face and the insides of her thighs. ',
            );
            t.catspec = true;
            text(' ');
          } else {
            text(
              "Her response is animalistic; she's arching her back and continuously thrusting her pussy against your face, almost attempting to squeeze it inside your mouth. ",
            );
          }
        }
        text(' ');
        if (t.catspec === true) {
          html('<br><br><strong>Caitlin:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 <= 3) {
              text(' Fuck! Fuck! Eat me, boy! Eat me! I’m going to cream on your face! Fuuuuuck!');
            }
            text(' ');
            if (s.descroll2 >= 4) {
              text(' Fuck! I need more! I need more! Ohhh… Fuck!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.lickround === 1 && s.action9b === true) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            "The lustful carnage moves forward as you succeed in propelling the girl into an even deeper state of enticement. She's now trapped by sexually induced tremors moving up and down her body like ocean waves.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'Your skill in stimulating girls orally succeeds in propelling her into an even deeper state of sexual desire. The sinful desires that you awake inside ',
          );
          show(s.girlname, '$girlname');
          html(' transform her into a writhing and slutty bitch that screams out her lust: <br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Ooow… Fuuuck! Yees!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Mmmh… Yes, take me… Lick my pussy!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (s.willpower >= 40) {
                text('Oow, yes! Come on! You’re my slave! My cunt-licking slave! Go on! Yeees!');
              } else {
                text('Mmh… This is so fucking… Mmm…. Great!');
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Ooww…. Yeeees!! ');
              if (s.age <= 18) {
                text('Lick my little teenage pussy! Come on! Taste my youth!');
              }
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('That’s it… Go on…. Yes!! Mmmh!');
              if (s.willpower >= 40 && s.girlid === 2) {
                text("You're my slave, pleasuring me! Lick that pussy… Mmmmphf…");
              }
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "Once again, you take control of the girl's sexuality and drive her into a new state of passion. Trails of saliva and pussy-juice flow down in never-ending streams between her buttocks, and you feel how her arousal continuously shakes her body and propels it closer and closer to an orgasm.",
          );
        }
        html(
          '<br><br>' +
            ' Unfortunately, cramps from over-exertion now impairs your ability to use your tongue. You need to let it rest! ',
        );
      }
      text(' ');
      if (s.lickround === 1 && s.action9b === false) {
        text(' ');
        if (s.descroll <= 2) {
          text(
            " Finally, the girl begins to loosen up, and you feel how her vagina responds by starting to excrete its juices and throb in a way that tells you that you're doing things right. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            " The girl's earlier uneasiness fades, and she's now beset by tremors as the sexual stimulation propels her into a new state of arousal. Her body wriggles from side to side, causing her wet pussy to brush your lips and smear the pussy-juice all over your face. ",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            " This time, you succeed in chasing the girl's uneasiness away. Instead of stiffness and objection, a sexual eagerness transforms the act into a display of animalistic savagery when ",
          );
          show(s.girlname, '$girlname');
          text(
            " grabs your head and tries to press your mouth deeper into her pussy. You're almost suffocated by the wetness!",
          );
        }
        html(
          '<br><br>' +
            ' Unfortunately, cramps from over-exertion now impairs your ability to use your tongue. You need to let it rest! ',
        );
      }
      text(' ');
      s.action9b = true;
      text(' ');
      s.arousal += 3;
      text(' ');
      if (s.masterlove <= 74) {
        s.masterlove += 1;
      }
      text(' ');
      if (s.happiness <= 69) {
        s.happiness += 1;
      }
      text(' ');
    }
    text('  ');
    t.lickorg = true;
    text(' ');
    include('OrgEngine');
    text(' ');
    s.massageround = 0;
    text(' ');
    s.kissround = 0;
    text(' ');
    s.caressround = 0;
    text(' ');
    s.bodykissround = 0;
    text(' ');
    s.boobfondleround = 0;
    text(' ');
    s.lickround += 1;
    text(' ');
    s.talkround = 0;
    text(' ');
    if (s.descroll >= 4) {
      s.stampoints -= 1;
    }
    text(' ');
    s.action9 = false;
    text(' ');
    s.action = 7;
    text(' ');
  }
  text(' ');
}
