// Migrated from Twine passage "PerText" (tags: nobr).
import { el, html, include, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'PerText', tags: ['nobr'] };

export default function p_PerText() {
  if (t.npc.traitaddict === 66 && t.npc.traitaddictstr >= 1) {
    text(' ');
    t.cumaddict = true;
    text(' ');
  }
  t.ranny = random(1, 3);
  if (s.girlid === 13 && s.gotoanal === true) {
    t.catanal = true;
  }
  if (s.action1 === false && s.action2 === false) {
    text(' ');
    if (s.fumble) {
      s.chance -= 1000;
      html(
        '<div class="red"><strong>Skill roll: Critical failure!</strong></div><br><br>' +
          ' Your attempt at persuading ',
      );
      show(s.girlname, '$girlname');
      text(' to ');
      if (s.gotooral === true) {
        text('engage in oral sex');
      }
      if (s.gotoanal === true) {
        text('spread her buttocks');
      }
      if (s.gotopussy === true) {
        text('have sexual intercourse');
      }
      html(' fails miserably. You stutter and sound very insecure.  <br><br>');
      if (s.willpower <= 4) {
        text(' Your otherwise obedient ');
        if (t.npc.title === 10) {
          text('wife');
        } else {
          text('slave');
        }
        html(
          ' gives you a seditious stare while her body fills up with contempt and defiance. She shakes her head, and her eyes begin to bulge with tears. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        el('em', {}, () => {
          text(' ');
          if (s.masterlove <= 74) {
            text(' ');
            if (s.descroll === 1) {
              text('Noo… I’ve had enough of you and your disgusting perversions! Leave me alone!');
            }
            text('  ');
            if (s.descroll === 2) {
              text('No… I’m sick of you! I won’t do this anymore! ');
              if (s.masterage >= 46) {
                text("You’re a filthy old man… It's wrong. All you've done to me is disgusting!");
              }
            }
            text('  ');
            if (s.descroll === 3) {
              text('No, please. I’ve had enough. I can’t take this anymore!');
            }
            text('  ');
            if (s.descroll === 4) {
              text('No… these disgusting things you put me through must end now. I can’t take it anymore!');
            }
            text('  ');
          } else {
            text(' ');
            if (s.descroll === 1) {
              text('I… I love you ');
              show(s.callname, '$callname');
              text(', but… I don’t really feel up for it right now, okay?');
            }
            text('  ');
            if (s.descroll === 2) {
              text('No… I… I actually have other stuff to do.');
            }
            text('  ');
            if (s.descroll === 3) {
              text("I'm really not in the mood right now. My body's sore and… I'm tired.");
            }
            text('  ');
            if (s.descroll === 4) {
              text('I think… I think we have to postpone that. I have other chores to attend to.');
            }
            text('  ');
          }
          text(' ');
        });
        html('<br><br> Your temporary lack of dominating leadership has strengthened ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (+2)</strong>!  ');
        s.willpower += 2;
        text(' ');
      }
      text(' ');
      if (s.willpower >= 5 && s.willpower <= 39) {
        text(' ');
        show(s.girlname, '$girlname');
        html(
          ' looks at you with defiance. Your insecurity has affected her mental stance and she’s invigorated by your temporary fall from dominance.  <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.masterlove <= 74) {
            text(' ');
            if (s.descroll === 1) {
              text('Noo... I will not... do that! ');
              if (t.cumaddict === true) {
                text("Even if something inside me can't get enough of… eh… nevermind.");
              }
              text(' ');
            }
            text('  ');
            if (s.descroll === 2) {
              text("No, this is enough... I can't take you anymore! ");
              if (t.cumaddict === true) {
                text('I feel so… drawn to that cock for some odd reason… but I… I refuse…');
              }
              text(' ');
            }
            text('  ');
            if (s.descroll === 3) {
              text('I refuse. I won’t let you touch me!');
            }
            text('  ');
            if (s.descroll === 4) {
              text('Haha, you’re… pathetic. ');
              if (s.gotoanal === true || s.gotopussy === true) {
                text('I won’t let you touch my body!');
              } else {
                text('I’ll never take that thing in my mouth.');
              }
              text(' I’ve had enough.');
            }
            text('  ');
          } else {
            text(' ');
            if (s.descroll === 1) {
              text('Ehm, you sound very weird. No, I don’t want to do that right now okay?');
            }
            text('  ');
            if (s.descroll === 2) {
              text('Nah, honey. Haha, you know you sounded really lame right now? It turned me off completely.');
            }
            text('  ');
            if (s.descroll === 3) {
              text('Ehm, no. I got other stuff to do, honey.');
            }
            text('  ');
            if (s.descroll === 4) {
              text(
                "Nah, I'm not feeling very well… And… yeah, just… I just wanna be left alone now, okay? This… feels so weird and strange…",
              );
            }
            text('  ');
          }
          text(' ');
        });
        html('<br><br>');
        el('b', {}, () => {
          el('em', {}, () => {
            text(' ');
            if (s.gotooral === true) {
              text('Your failure has turned off ');
              show(s.girlname, '$girlname');
              text(' completely regarding oral sex, and you cannot attempt to persuade her anymore today.');
              s.nooralday = true;
            }
            text(' ');
            if (s.gotoanal === true) {
              text('Your catastrophic failure has turned off ');
              show(s.girlname, '$girlname');
              text(
                ' completely regarding anal sex, and you cannot initiate another persuasion attempt today that involves this type of intercourse.',
              );
              s.noanalday = true;
            }
            text(' ');
            if (s.gotopussy === true) {
              text('Your failure has turned ');
              show(s.girlname, '$girlname');
              text(
                " off, and you won't be able to make any more persuasion attempts regarding this type of sex today!",
              );
              s.nopussyday = true;
            }
            text(' ');
          });
        });
        html('<br><br> Her <strong>Defiance (+2)</strong> has increased! ');
        s.defcount += 1;
        text(' ');
        s.willpower += 2;
        text(' ');
        s.masterlove -= 1;
        text(' ');
        s.discipline += 1;
        text(' ');
      }
      text(' ');
      if (s.willpower >= 40) {
        text(' ');
        show(s.girlname, '$girlname');
        html(' gives you a scornful laugh.  <br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.masterlove <= 59) {
            text(' ');
            if (s.descroll === 1) {
              text('Haha, don’t think so. I feel really turned off for some reason.');
            }
            text('  ');
            if (s.descroll === 2) {
              text('No, you just sound creepy. ');
            }
            text(' ');
            if (s.descroll === 3) {
              text('Nah, on second thought, I don’t want to do this.');
            }
            text(' ');
            if (s.descroll === 4) {
              text('No, not interested. Leave me alone.');
            }
            text('  ');
          } else {
            text(' ');
            if (s.descroll === 1) {
              text("(Laughter) you sound like a lame school kid. Who's never getting inside this body!");
            }
            text('  ');
            if (s.descroll === 2) {
              text('Nope. (Laughter) You sound so unattractive talking like that.');
            }
            text('  ');
            if (s.descroll === 3) {
              text("Haha, that was really lame. Come back when you've regained your manhood, okay?");
            }
            text('  ');
            if (s.descroll === 4) {
              text("That's not how a real man speaks. No, I got other stuff to do, okay?");
            }
            text('  ');
          }
          text(' ');
        });
        html("<br><br> It's currently impossible to persuade the girl right now and she'll continue her defiance");
        if (s.comesfromint === true) {
          text(' regarding that type of sexual activity');
        }
        text(' for the rest of the day. ');
        if (s.arousal >= 1) {
          s.arousal = 0;
        }
        text(' ');
        if (s.gotoanal) {
          s.noanalday = true;
        }
        text('  ');
        if (s.gotooral) {
          s.nooralday = true;
        }
        text('  ');
        if (s.gotopussy) {
          s.nopussyday = true;
        }
        text('  ');
        s.event3b = true;
        text(' ');
        s.pic = 3;
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.sadisuggest === true || s.domsuggest === true) {
      text(' ');
      if (s.girlid === 13 && s.willpower >= 7 && s.wsex !== 1) {
        t.catspec = true;
      }
      text(' ');
    }
    text(' ');
    if (t.catspec === true) {
      text(' ');
      t.ran = random(1, 6);
      text(' ');
      t.mani = true;
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> You startle ');
        show(s.girlname, '$girlname');
        html(' with your dominant approach, even if her answer clearly shows her hesitation: <br><br>');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              ' Yes, Master. My body is available to you, per our agreement – and I’ll honor my commitment. However, if you need that kind of attitude to get off, just keep it to yourself, okay? I don’t need to hear that shit.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              " I’ll fulfill my commitment to you, per our agreement. My body belongs to you. However, I feel like I’d be remiss if I didn’t point out how deeply unappealing your approach is to, well, women in general. Alright. Let's do this.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              ' Of course, Master – I’ve agreed to pleasure you with my body, and I’ll keep to that agreement. Only, I’m worried about his attitude of yours. I think all of this time you spend with whores and sex slaves is starting to warp your perspective on what women want. Here’s a tip: This isn’t it.',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              ' In spite of your creepy attitude, I’ll honor our agreement – provided you recognize that this isn’t a normal or healthy way to relate to women. You need to get out more – get some perspective. Seriously.',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              ' Okay, okay… I’ll service you, as we agreed, but next time, lose the attitude. We both know that I’m your sex slave – so you don’t need to get all creepy about it.',
            );
          }
          text(' ');
          if (t.ran === 6) {
            text(
              ' It’s my responsibility to provide you with sexual gratification, and I will, but there is no need for that kind of language. If thinking like that gets you off, I guess everybody’s got their thing, but maybe don’t share as much next time.',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html("<br><br> Caitlin lashes out with the same energy you've just tried to subdue her with: <br><br>");
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              'Not with that attitude, Mister! I’m a slave who has agreed to have sex with her Master as one of the services she renders to him – but I’m not some mindless fuck toy who is going to let herself be degraded like that.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'Try again – later. I agreed to have sex with you, any time you want, provided that you treat me with a little respect. Just in case you’ve forgotten, this isn’t what respect looks like – pretty far from it, actually.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'You know how creepy that sounds, right? Maybe you can get away with being awful and degrading like that with whores and fuck toys, but I’m neither. Adjust your attitude and try again later.',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              'Really!? I agree to suck your cock and spread my legs for you any time you want, and all you have to do in return is show me a modest degree of respect – but this is the approach you take? Wow. Just, wow.',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              'Fuck you! That’s disgusting… I’m a slave – not, well, whatever kind of person would respond positively to that shit. There are plenty of whores in this city you can treat like that for a few coins, I’m sure. Maybe try that line on one of them, because it won’t work on me.',
            );
          }
          text(' ');
          if (t.ran === 6) {
            text(
              'Ugh… Did you honestly think I was going to agree if you asked like that? You’re just… gross. Tell me what you need to get you off and I’ll do it, because that’s what I agreed to, but not with that attitude.',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 1 && s.chance >= 1 && t.catspec !== true) {
      text(' ');
      if (s.normsuggest) {
        t.charm = true;
      }
      text(' ');
      if (s.domsuggest === true || s.sadisuggest === true) {
        t.mani = true;
      }
      text(' ');
      include('Success');
      s.pic = 2;
      html('<br><br>');
      if (s.like === true && s.gotooral === true) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(' seems genuinely excited about your suggestion');
          if (s.normsuggest === false) {
            text(', despite the disrespectful attitude');
          }
          text(". She starts caressing your body while licking her mouth suggestively. The girl's obviously ");
          if (s.likesadist >= 60) {
            text('hungry for cock');
          } else {
            text('interested');
          }
          if (s.normsuggest === false) {
            text(' and your dominant suggestion has turned her on even more');
            s.arousal += 2;
          }
          text('! ');
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(' is obviously excited about your suggestion');
          if (s.normsuggest === false) {
            text(', despite your disrespectful attitude');
          }
          text('. She moves up toward you and says: ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('The girl smiles excitedly');
          if (s.normsuggest === false) {
            text(', despite your disrespectful attitude,');
          }
          text(' and looks at you with eager eyes:');
        }
        text(' ');
        if (s.descroll === 4) {
          if (s.normsuggest === false) {
            text(
              "Despite your disrespectful attitude, she's really turned on by the thought of what you just said and answers in a submissive tone:",
            );
          } else {
            text(
              'The girl begins to kiss your chest while moving her hands all over your body, obviously excited about your suggestion.',
            );
          }
        }
        html('<br><br>');
        if (s.likesadist <= 9) {
          text(' ');
          t.ran = random(1, 5);
          text(' ');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.girlid === 54) {
              text(' ');
              if (t.ran === 1) {
                text('Yes. Guide me, brother, I am ready.');
              }
              text(' ');
              if (t.ran === 2) {
                text("Of… Of course. I'd be happy to.");
              }
              text(' ');
              if (t.ran === 3) {
                text("My mouth is ready. Even if it's sinful, I'll do it in the Lord's name.");
              }
              text(' ');
              if (t.ran === 4) {
                text('Yes… Why not, brother. You know best.');
              }
              text(' ');
              if (t.ran === 5) {
                text('You are my guide and if you deem myself prepared, I can only oblige. ');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text("Sure… Why not? I'd like that. ");
                if (t.cumaddict === true) {
                  text("For some reason, I just can't get enough of your cum. Whole body's shaking.");
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 2) {
                text("Mmmh… I'd really like that (smile). ");
                if (t.cumaddict === true) {
                  text('Fill me, fill my mouth.');
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 3) {
                text("(Shivering voice) Sure, I'm all up for it. ");
                if (t.cumaddict === true) {
                  text('And please, cum in my mouth. I… I need your semen.');
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 4) {
                text("(Smile) Yeah, I can take your cock in my mouth. I hope you'll enjoy it.");
              }
              text(' ');
              if (t.ran === 5) {
                text("Sure, I'll try my best to make you cum. Just tell me when you're on your way, okay? (smile)");
              }
              html(' <em> </em>');
            }
            text('  ');
          });
        }
        text(' ');
        if (s.likesadist >= 10 && s.likesadist <= 59) {
          text(' ');
          t.ran = random(1, 5);
          text(' ');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.girlid === 54) {
              text(' ');
              if (t.ran === 1) {
                text("Yes. I'd like that. Guide me, brother ");
                show(s.pcFirstName, '$pcFirstName');
                text('. My sinful mouth is ready.');
              }
              text(' ');
              if (t.ran === 2) {
                text('Yes, please, brother ');
                show(s.pcFirstName, '$pcFirstName');
                text(". (Smiles) I'm ready to fill my mouth with sin.");
              }
              text(' ');
              if (t.ran === 3) {
                text('Yes, I am ready, brother ');
                show(s.pcFirstName, '$pcFirstName');
                text(". Even if it's sinful, we'll do it in the name of purification.");
              }
              text(' ');
              if (t.ran === 4) {
                text('My mouth is ready, Sir. Ready to clean you from sin.');
              }
              text(' ');
              if (t.ran === 5) {
                text("I'd be happy to. Allow my mouth to clean away your sin, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text("Sure. Let's do it. I'm gonna blow your mind away (smile). ");
                if (t.cumaddict === true) {
                  text("And please, cum in my mouth. I'm so ready.");
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 2) {
                text("Mmh… I'd love to take your cock in my mouth");
                if (t.npc.status === 10) {
                  text(', husband');
                } else {
                  text(', Sir');
                }
                text('. ');
                if (t.cumaddict === true) {
                  text("I… I just can't get enough of your manjuices.");
                }
                text(' ');
              }
              text(' ');
              if (t.ran === 3) {
                text('Oh… Sir! You want me to work you with my mouth? ');
                if (s.oralxp >= 60) {
                  text("I'll make you cum in no time");
                } else {
                  text("I hope I'll make you cum");
                }
                text(' (wink).');
              }
              text(' ');
              if (t.ran === 4) {
                text("I'd really like that (smile). I know my mouth is irresistible (wink).");
              }
              text(' ');
              if (t.ran === 5) {
                text("Oh, yes, let's do it. ");
                if (s.oralxp >= 50 && s.willpower >= 10) {
                  text("You're gonna worship my mouth when I'm done with you");
                } else {
                  text("I'm gonna make you really happy with my mouth, ");
                  if (t.npc.status === 10) {
                    text('husband');
                  } else {
                    text('Sir');
                  }
                }
                text('.');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.likesadist >= 60) {
          text(' ');
          if (s.descroll3 === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.body >= 2) {
                text('Mmh… Yeees… Some cock would taste really good right now.');
              } else {
                text("It feels strange but… I… I'd really want to!");
              }
            });
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Mmmh… you want my naughty, little mouth around your cock? You wanna cum in my mouth? ');
              if (t.cumaddict === true) {
                text('Yes, please do that. Satisfy me with your cum.');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Mmh, ');
              show(s.callname, '$callname');
              text(
                ', I really love your cock. I want it in my mouth! I want you to feel my tongue pressing against your shaft… Mmmh…',
              );
            });
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text("Yes, I'm ready! ");
              if (s.hastasted >= 7 && s.masterlove >= 60) {
                text("I'm so looking forward taking your load again (smile).");
              }
            });
          }
          text(' ');
          if (s.descroll3 === 5) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(
                "Yes! You want to feel my warm, juicy mouth wrapped around your shaft? I'm ready, just say the word, ",
              );
              show(s.callname, '$callname');
              text('.');
            });
          }
          text(' ');
          if (s.descroll3 === 6) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.body === 1 && s.age <= 21 && s.oralxp <= 24) {
                text(
                  "It feels both wrong and… So right to take a mature man's cock inside my little mouth. But I'm ready, more than ever. Please, teach me how to satisfy you!",
                );
              } else {
                text("Yes, I'm so ready. Let's do it!");
              }
            });
          }
          text(' ');
          if (s.descroll3 === 7) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.age >= 20) {
                text("Mmm… I’ve been thinking about your cock. I'm ready.");
              } else {
                text(
                  "You'd like my little teenage mouth to taste your cock? This girl's been having naughty thoughts about it…",
                );
              }
            });
          }
          text(' ');
          if (s.descroll3 >= 8) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Yes, that would be nice (smile)… ');
              if (t.cumaddict === true) {
                text(
                  "And please come in my mouth when you're ready. I feel… in some strange way, almost addicted to your load.",
                );
              }
              text(' ');
            });
          }
          text(' ');
        }
        text('   ');
        if (s.load >= 2 && s.likeoral >= 40 && s.hastasted >= 1) {
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text('And I can’t wait to take that huge load of yours right down my throat! ');
              if (t.cumaddict === true) {
                text(' I almost feel addicted to it.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 2) {
              text('Mmh… I can’t wait for you to splatter me with that huge load of yours… ');
              if (t.cumaddict === true) {
                text("I'm gonna swallow everything. My body needs it.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 3) {
              text('Mmmh… And I want you to fill me up with your cum. You have so much of it… ');
              if (t.cumaddict === true) {
                text('And I feel I can never get enough…');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 4) {
              text('And I can’t wait for that huge load of yours. I wanna try and swallow all of it!');
            }
            text(' ');
            if (s.hunger <= 9) {
              text("I'm also sooo hungry… My belly is craving your spunk…");
              if (s.likeoral >= 50) {
                text(" Promise me you'll cum in my mouth!");
              }
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.oralwear >= 25 && s.likesadist <= 49) {
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.load >= 2 && s.likeoral >= 40) {
              html('<br><br>');
            }
            text(' ');
            if (s.descroll2 === 1) {
              text('But you don’t have to go too deep, okay? I’m still a bit sore in my throat since last time.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('But you have to promise to be careful, I’m still sore, and my jaws hurt like shit.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('You must be careful though. My throat still hurts.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('But you must be more careful this time, okay. My throat is still sore.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.like === true && s.gotopussy === true) {
        text(' ');
        if (s.descroll === 1) {
          text('The girl seems genuinely interested');
          if (s.normsuggest === false) {
            text(', despite your disrespectful attitude,');
          }
          text(' and starts to touch her body suggestively while saying:');
        }
        text(' ');
        if (s.descroll === 2) {
          text('Smiling, the girl moves closer to you and whispers:');
        }
        text(' ');
        if (s.descroll === 3) {
          text('You notice a shiver of arousal running through ');
          show(s.girlnames, '$girlnames');
          text(' body');
          if (s.normsuggest === false) {
            text(', despite your disrespectful attitude');
          }
          text(". The girl's words further confirm her sexual excitement:");
        }
        text(' ');
        if (s.descroll === 4) {
          text('Your suggestion sends a shiver through ');
          show(s.girlnames, '$girlnames');
          text(' body');
          if (s.normsuggest === false) {
            text(', despite its disrespectful delivery');
          }
          text('. ');
          if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
            text('Her conflicting emotions toward you eventually give in to her sexual desire.');
          } else {
            text('She starts to kiss you intensively while whispering:');
          }
        }
        html('<br><br>');
        if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
          text(' ');
          t.ran = random(1, 5);
          text(' ');
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Alright, show me what you got');
              if (t.npc.willpower >= 10) {
                text(', bastard');
              } else {
                text(', ');
                show(s.callname, '$callname');
              }
              text('.');
            }
            text(' ');
            if (t.ran === 2) {
              text('(Long silence, panting) I don’t know if I should agree to this but… Alright. Fuck me.');
            }
            text(' ');
            if (t.ran === 3) {
              text(' ');
              if (t.npc.willpower >= 15) {
                text("I fucking hate you right now but I just can't… help myself. Fuck my pussy, please.");
              } else {
                text('I… Alright, ');
                show(s.callname, '$callname');
                text(". I'm ready.");
              }
            }
            text(' ');
            if (t.ran === 4) {
              if (t.npc.willpower >= 15) {
                text("(Wry smile) Show me what you're made of, asshole.");
              } else {
                text("(Nervous smile) Alright. Let's do it. Treat me like I deserve to be treated, ");
                show(s.callname, '$callname');
                text('.');
              }
            }
            text(' ');
            if (t.ran === 5) {
              if (t.npc.willpower >= 15) {
                text('You asshole… Alright. Fuck me. I wanna have you inside me, even if I don’t like you right now.');
              } else {
                text("Yes, let's do it, ");
                show(s.callname, '$callname');
                text(". I… I can't help it but you turn me on. In so many ways (nervous smile).");
              }
            }
            text(' ');
          });
          text(' ');
        } else {
          text(' ');
          if (s.descroll3 === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Yeah. And I really wanna come… Please, don’t stop until I've had an orgasm.</em>");
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I want you inside me. I want your throbbing cock to pound my pussy for hours… ');
              if (s.health <= 9) {
                text('Even if I can barely stand.');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('My pussy is more than ready to take your ');
              if (s.cock >= 3) {
                text('big');
              }
              text(' cock! This will be so nice… ');
              if (s.health <= 9) {
                text('OOw… I feel a bit dizzy. ');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text("That sound wonderful. Just thinkin' about ");
              if (s.cock >= 2) {
                text('that large cock of yours');
              } else {
                text('your cock');
              }
              text(' makes me so horny!');
            });
          }
          text(' ');
          if (s.descroll3 === 5) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text("Mmh… Sure. Let's enjoy each other, Sir. ");
              if (s.girlid === 16) {
                text('Just like we did on our first date, at my birthday. Best day of my life (smile).');
              }
            });
          }
          text(' ');
          if (s.descroll3 === 6) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Yes, please, fuck my pussy. Fuck it really good! ');
              if (s.body <= 2 && s.pussyxp <= 59) {
                text('My cunt is so tight… It has so much to learn from a man like you…');
              }
            });
          }
          text(' ');
          if (s.descroll3 === 7) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text("Mmh… I'd really like that. Having your cock inside me. ");
              if (s.girlid === 16) {
                text("I'll never forget our first time, when you screwed me on my birthday (smile).");
              }
            });
          }
          text(' ');
          if (s.descroll3 >= 8) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Smiling) Mmh… yeah, I’d really want that! ');
              if (s.health <= 9) {
                text("Even if I'm almost unconscious.");
              }
              text(' ');
            });
          }
          text(' ');
          if (s.pussywear >= 25 && s.likesadist <= 49) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('But please, don’t do me too hard, I’m still a bit sore down there.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('But you have to promise to be careful, you’ve fucked me too hard and too much lately!');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('But you must be careful, okay? It stings down there… You know, since last time…');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('I’m still sore down there, though, so you have to promise to be careful, okay?');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (s.like === true && s.gotoanal === true) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(' smiles at you, obviously excited about your suggestion');
          if (s.normsuggest === false) {
            text(', despite the disrespectful attitude');
          }
          text('. ');
          if (s.scarefactor <= 2 && s.masterlove >= 20) {
            text('She moves her hands over her body in a suggestive way while saying:');
          }
        }
        text(' ');
        if (s.descroll === 2) {
          if (s.scarefactor >= 3 || s.masterlove <= 24) {
            text('Despite ');
            show(s.girlnames, '$girlnames');
            text(" obvious resentment toward you, she's somehow turned on by your masculinity. ");
          } else {
            text(
              "The girl starts moving toward you, suggestively touching her breasts and pussy. She's obviously excited about your suggestion",
            );
            if (s.normsuggest === false) {
              text(', despite its disrespectful delivery');
            }
            text('.');
          }
        }
        text(' ');
        if (s.descroll === 3) {
          text('The girl moans in a genuinely aroused way');
          if (s.normsuggest === false) {
            text(', despite your disrespectful attitude');
          }
          text('. She turns her face toward you and says:');
        }
        text(' ');
        if (s.descroll === 4) {
          text('The girl accepts your suggestion without any doubt in her mind');
          if (s.normsuggest === false) {
            text(', despite its disrespectful delivery');
          }
          text('.');
        }
        html('<br><br>');
        if (s.scarefactor >= 2 || s.masterlove <= 24) {
          text(' ');
          t.ran = random(1, 5);
          text(' ');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("I'm still mad but you can be very… persuasive, ");
              show(s.callname, '$callname');
              text("… Let's do it.");
            }
            text(' ');
            if (t.ran === 2) {
              text("Alright, let's fuck, even if I'm still upset over what you've done.");
            }
            text(' ');
            if (t.ran === 3) {
              text("(Laughs) I really can't understand your game, ");
              show(s.callname, '$callname');
              text(". Alright, let's do it. Even if I'm still feeling upset.");
            }
            text(' ');
            if (t.ran === 4) {
              text("Damn. You're too persuasive. I hate you… Alright. Let's do it. I just can't say no.");
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "Alright, I'll give you one chance to make things right. Fuck me and we'll see how things are after we're done (wink).",
              );
            }
            text(' ');
          });
          text(' ');
        } else {
          text(' ');
          if (s.descroll3 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Yeah, I want you to fuck my ass, ');
              show(s.callname, '$callname');
              text('. Go slow, but fuck it deep.');
            });
          }
          text(' ');
          if (s.descroll3 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Yeah, ');
              show(s.callname, '$callname');
              text(', I want you inside my ass…');
            });
          }
          text(' ');
          if (s.descroll3 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Laughter) Yes ');
              show(s.callname, '$callname');
              text(', my ass is ready for you!');
            });
          }
          text(' ');
          if (s.descroll3 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Yes please… I'd really like to feel you expanding my ass!</em>");
          }
          text(' ');
          if (s.descroll3 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Of course, ');
              show(s.callname, '$callname');
              text(', my ass has been waiting for you. ');
              if (s.health <= 9) {
                text("I'm not 100% but don't let that stop you from fucking me (smiles).");
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll3 === 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.likesadist <= 29) {
                text("Alright, this will be so nice. But promise me you'll fuck me slowly, okay?");
              } else {
                text('Yes of course. And I want you to fuck me really hard this time. ');
                if (s.health <= 9) {
                  text("(Smiles) Even if I'm having trouble standing up right now.");
                }
                text(' ');
              }
            });
          }
          text(' ');
          if (s.descroll3 === 7) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.body >= 2) {
                text("Sure, I'd really like you inside me!");
              } else {
                text(
                  "I… I guess it would be alright. But it frightens me, I'm so small and you're so big. The thought gives me butterflies in my stomach.",
                );
              }
            });
          }
          text(' ');
          if (s.descroll3 === 8) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.health <= 9) {
                text('(Exhausted smile)');
              }
              text(' Yeah I’d like that… I want you inside me. ');
            });
          }
          text(' ');
          if (s.descroll3 === 9) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.health <= 9) {
                text('(Exhausted smile)');
              }
              text(
                ' Yeah, I feel up for a real ass-pounding today. I want you to fuck my cute little butt and cum inside it.',
              );
            });
          }
          text(' ');
        }
        text('  ');
        if (s.analwear >= 25 && s.likesadist <= 59) {
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('But be careful, okay? (Smiling) I’m still sore.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('But promise to take it easy, okay? My anus is really sore since last time…');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'But you have to promise to be really careful! It hurts down there. But I still want you to fuck me.',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('My butt is really sore, though, so you need to be careful!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.analwear <= 24 && s.likesadist <= 59 && s.cock >= 3 && s.traitsize <= 4) {
          html('<br><br>');
          if (s.descroll === 1) {
            text('You notice a moment of hesitation in ');
            show(s.girlnames, '$girlnames');
            text(' voice, when her eyes wander down to the incredibly large bulge between your legs.');
          }
          text(' ');
          if (s.descroll === 2) {
            text(' However, ');
            show(s.girlnames, '$girlnames');
            text(' breath takes on a more resigning pulse when her eyes stop at the massive bulge between your legs.');
          }
          text(' ');
          if (s.descroll === 3) {
            text(' However, the pleasant atmosphere quickly fades when ');
            show(s.girlnames, '$girlnames');
            text(' eyes wander down to the massive bulge between your legs.');
          }
          text(' ');
          if (s.descroll === 4) {
            text(' The pleasant air of sexual lust enters a more withheld tone, however, when ');
            show(s.girlnames, '$girlnames');
            text(" eyes land on the large bulge between your pants, that's hiding a monstrous, anus-destroying cock.");
          }
          html('<br><br>');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.analxp <= 5) {
              text(' ');
              if (s.descroll4 === 1) {
                text(
                  'But… but do you really think that thing will fit inside me? You have to be really careful, okay.',
                );
              }
              text(' ');
              if (s.descroll4 === 2) {
                text("I… I'm not sure I can take that thing just like that. Please, just promise to be careful, okay?");
              }
              text(' ');
              if (s.descroll4 === 3) {
                text(
                  'Are you sure that shaft of yours will fit inside my tight ass? You have to promise to be really ',
                );
                if (s.willpower >= 30) {
                  text('fucking');
                }
                text(' careful!');
              }
              text(' ');
              if (s.descroll4 === 4) {
                text(
                  "Sure, let's do this… but do you really think that monster-penis of yours will slip inside? I mean… I'm really tight and I've never had anything so big inside my ass before.",
                );
              }
              text(' ');
              if (s.descroll4 === 5) {
                text(
                  "But I don’t know if I can take such a large… thing… I mean, it's really a monster. Promise to be careful, okay?",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.analxp >= 6) {
              text(' ');
              if (s.descroll4 === 1) {
                text(
                  "You have to be really careful, though! That huge monster of yours… wow… I'm still having nightmares…",
                );
              }
              text(' ');
              if (s.descroll4 === 2) {
                text(
                  "But promise to be careful, okay? You're huge, and that thing could split me right open if you're not doing it right.",
                );
              }
              text(' ');
              if (s.descroll4 === 3) {
                text(
                  "Haha, but jeez, you have to take it easy with that thing, okay? I'm still having nightmares about it!",
                );
              }
              text(' ');
              if (s.descroll4 === 4) {
                text(
                  'But you must be careful, okay? I don’t wanna get hurt. I know how that fucking thing feels inside me, and I know it can cause some serious damage!',
                );
              }
              text(' ');
              if (s.descroll4 === 5) {
                text('But take it easy, okay? That thing could ');
                if (s.willpower >= 20) {
                  text('fucking');
                }
                text(" kill me if you're not careful!");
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
      if (s.like === false) {
        text(' ');
        if (s.descroll === 1) {
          show(s.girlname, '$girlname');
          text(" agrees to your proposal, even if she doesn't seem interested in the type of sex you've suggested. ");
          if (s.mctraitat >= 75 && t.atcrit === true) {
            text(
              "There's also an imperceptible feeling of primal attraction between the two of you that might've played a role in persuading the girl.",
            );
          }
          text(' ');
          if (s.masterage >= 46 && s.age <= 19 && t.atcrit !== true) {
            text(' ');
            if (s.gotooral === true && s.likeoral <= 49) {
              text(
                " Just the thought of having to take an old man's cock in her mouth makes the girl obviously nauseous.  ",
              );
            }
            text(' ');
            if (s.gotoanal === true) {
              text(
                " The thought of having a cock up her butt that's probably as old as her own father doesn’t help very well with the general air of excitement. ",
              );
            }
            text(' ');
            if (s.gotopussy === true) {
              text(
                ' Having to sleep with someone who could be her father doesn’t help much with the general air of excitement.  ',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(
            " agrees to your proposal after a moment of silence. Right now, though, she doesn't seem to be particularly interested in your suggestion. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl agrees - either out of love, mental pressure, or your well-placed words. But she doesn’t look very interested ',
          );
          if (s.gotooral === true) {
            text('in having to blow your cock');
          } else {
            text('in having to participate in that type of intercourse');
          }
          text(' right now.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('The girl is reluctant at first – she’s obviously not interested in ');
          if (s.gotooral === true) {
            text('having to take your cock in her mouth');
          } else {
            text('that type of intercourse');
          }
          text(' right now. Despite this, your convincing words make her submit and agree to your proposal. ');
        }
        text(' ');
        if (t.cumaddict === true) {
          html(
            '<br><br>There is, however, something <em>craving</em>' +
              " inside her that makes you suspect she'll work diligently to put in the work needed to make you cum.",
          );
        }
        if (s.willpower >= 7) {
          text(' ');
          if (s.daycount >= 180) {
            text(' ');
            if (s.descroll3 === 3 || s.descroll3 === 4 || s.descroll3 === 7) {
              text(' ');
              s.descroll3 = 6;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        html('<br><br>');
        if (s.willpower >= 7) {
          text(' ');
          if (s.girlid === 54) {
            text(' ');
            t.ran = random(1, 10);
            html(' <strong>Rhea:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('Of… Of course, brother ');
                show(s.pcFirstName, '$pcFirstName');
                text(". If it's the Lord's will.");
              }
              text(' ');
              if (t.ran === 2) {
                text("I… I guess I have to obey my guide, right? You know what's best.");
              }
              text(' ');
              if (t.ran === 3) {
                text("(Long silence) Alright, let's do it. Guide me through the abysses of pleasure.");
              }
              text(' ');
              if (t.ran === 4) {
                text("You know what's best for me, Sir. I agree. Lead my body and teach me the ways of carnal sin. ");
              }
              text(' ');
              if (t.ran === 5) {
                text('Yes, yes of course, brother ');
                show(s.pcFirstName, '$pcFirstName');
                text('. Lead me.');
              }
              text(' ');
              if (t.ran === 6) {
                text("(Sighs) It's… not a good day for me but I'll happily follow your command, Sir.");
              }
              text(' ');
              if (t.ran === 7) {
                text('If that is your wish. You are my rod, my comfort. I accept.');
              }
              text(' ');
              if (t.ran === 8) {
                if (s.normsuggest === true) {
                  text(
                    'I… humbly accept your proposal. Guide me. But don’t linger inside my body for too long, I beg you.',
                  );
                } else {
                  text(
                    "You speak such… vileness, brother. But I understand it's part of my training. It's the path I must walk.",
                  );
                }
              }
              text(' ');
              if (t.ran === 9) {
                if (s.normsuggest === true) {
                  text(
                    "Alright. Your manhood may pierce my body. I hope the Lord will show me something, make me feel something I'm worthy of feeling.",
                  );
                } else {
                  text("You speak vile words, but I accept. Thou art my staff, which I'll always lean upon.");
                }
              }
              text(' ');
              if (t.ran === 10) {
                if (s.normsuggest === true) {
                  text('(Long pause) Alright, I accept, brother ');
                  show(s.pcFirstName, '$pcFirstName');
                  text(". But don't let your manhood dwell inside me for too long. It is not a good day for me.");
                } else {
                  text(
                    'Why do you speak such words? (Long pause) I accept, but I hope you can show me the respect I deserve.',
                  );
                }
              }
              text(' ');
            });
            text(' ');
            t.blockbelow = true;
            text(' ');
          } else if (t.npc.afraid >= 10) {
            text(' ');
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text("Okay… Okay, please, just don’t hurt me… I'll do it.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('(Long pause) Of… Of course… Just please promise to stop acting like this.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("Alright, I will, but please, don't hurt me.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "(Shivering voice) Alright, I'll do it… I'll offer you my body… Please, just don't hurt me, okay?",
                );
              }
              text(' ');
            });
            text(' ');
            t.blockbelow = true;
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (s.girlid !== 13) {
                  if (t.npc.status === 10) {
                    text('A... Alright, husband. I am your wife. I know I have that obligation.');
                  } else {
                    text(" Well… Okay, I'll do it. ");
                  }
                } else {
                  text('Sure. And you don’t have to use ');
                  if (s.normsuggest === true) {
                    text('so many words');
                  } else {
                    text('that attitude');
                  }
                  text(". Just… tell me what you want to do. I've agreed to service you sexually.");
                }
              });
            }
            text(' ');
            if (s.descroll3 === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (s.girlid !== 13) {
                  if (t.npc.status === 10) {
                    text("(Long sigh) Alright, husband. I know it's my duty.");
                  } else {
                    text('Okay, sure, whatever… I’ll do it. ');
                  }
                } else {
                  text("I'm ready, Sir. I know it's my duty. ");
                  if (s.daysa <= 3) {
                    text(
                      'Sorry, but where do you want me? This house, and your preferences, are still very new to me.',
                    );
                  } else {
                  }
                }
                text(' ');
                if (s.normsuggest !== true && s.likesadist <= 39) {
                  text('And please, skip that attitude next time.');
                }
              });
            }
            text(' ');
            if (s.descroll3 === 3 && s.latentgift === 0) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (s.girlid !== 13) {
                  if (t.npc.title === 10) {
                    text(" Ehm… I'm not really in the mood, husband, but I'll do it. But please make it quick, okay?");
                  } else {
                    text(
                      "Actually, I’m not really in the mood today, but I’ll do it, if you leave me alone after we're done, okay? ",
                    );
                    if (s.normsuggest !== true && s.sadisuggest === true) {
                      text("If you're gonna do all that nasty shit you just said, I think I deserve it.");
                    }
                  }
                } else {
                  text(' ');
                  t.ran = random(1, 6);
                  text(' ');
                  if (t.ran === 1) {
                    text(
                      ' Of course, Master. I will fulfill my duty to service you, just as you asked. However, after you’re done with me, may I take the rest of the day off?',
                    );
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text(
                      ' I am ready to indulge you, Master – that is my responsibility under our agreement. With that said, you committed to treating me fairly, and with that in mind I’m hoping you’ll be willing to give me the rest of the day off when we’re finished. Okay?',
                    );
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text(
                      ' Sure, Master, whatever you want… Only, when we’re finished, may I please take the rest of the day off?',
                    );
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text(
                      ' Yes, Master. In your bedroom then? Afterward, I was hoping you wouldn’t mind letting me take the rest of the day off. Would that be okay with you?',
                    );
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text(
                      ' My body is available to you, of course, Master. However, after you’re finished with me, I hope you will give me the rest of the day off? That’s fair, isn’t it?',
                    );
                  }
                  text(' ');
                  if (t.ran === 6) {
                    text(
                      " I know it's my duty to serve you sexually, but I'm really feeling down today. How about I do all that, and you give me the day off after we're done? Sounds good?",
                    );
                  }
                  text(' ');
                }
                text(' ');
                s.wantgift = 2;
              });
            }
            text(' ');
            if (s.descroll3 === 3 && s.latentgift >= 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(" <em>Alright, I'll do it…</em>");
            }
            text(' ');
            if (s.descroll3 === 4 && s.latentgift === 0) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(" <em>Well, okay. Let's do it! </em>");
            }
            text(' ');
            if (s.descroll3 === 4 && s.latentgift >= 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(" <em>Alright, alright, but I'm still waiting for that gift you promised me!</em>");
            }
            text(' ');
            if (s.descroll3 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (s.girlid !== 13) {
                  text('I’ll do it for you… Don’t think about me, though, just cum inside me and be done with it. ');
                  if (s.hunger <= 9 && s.gotooral === true) {
                    text('I just want to get me something to eat… This hunger is killing me!');
                  }
                } else {
                  text("Okay. I'll make myself ready. ");
                  if (s.daysa <= 3) {
                    text(
                      "You'll have to show how you want me to blow you. I'm… not yet particularly used to agreements like this.",
                    );
                  } else {
                    text("I'll just go grab a glass of water.");
                  }
                }
              });
            }
            text(' ');
            if (s.descroll3 === 6) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (s.girlid !== 13) {
                  text(' Alright… Let’s do this and get it over with. ');
                  if (s.wsex >= 1) {
                    text('It is my… "holy duty" after all.');
                  }
                  text(' ');
                  if (s.hunger <= 9 && s.gotooral === true) {
                    text("I'll try to swallow all of it, I could really use the meal…");
                  }
                } else {
                  text("Of course. I know it's my duty. ");
                  if (t.npc.title === 10) {
                    text("Alright, husband. I'm ready. After you.");
                  }
                }
              });
            }
            text(' ');
            if (s.descroll3 === 7 && s.latentgift === 0) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (t.npc.title === 10) {
                  text("Ehm… Alright, alright. I'll do it, husband. I am your wife after all.");
                } else {
                  text(' Okay, but… Eh, never mind. Just make it quick.');
                }
              });
            }
            text(' ');
            if (s.descroll3 === 7 && s.latentgift >= 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  "Well, alright. But I'm still waiting for that thing you promised me, okay? Please, don't let me down!</em>",
              );
            }
            text(' ');
            if (s.descroll3 === 8) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('Well, okay, I’ll do it. ');
                if (s.willpower >= 24 && s.girlid !== 13) {
                  text("Just because I'm kind. ");
                  if (s.mctraitat >= 75) {
                    text("… And because you're so damn hot.");
                  }
                  text(' ');
                } else {
                  text("I know it's my duty. Lead the way.");
                  if (s.willpower >= 49) {
                    s.willpower -= 1;
                  }
                }
                text(' ');
                if (s.hunger <= 9 && s.gotooral === true && s.girlid !== 13) {
                  text("And because I'm super-hungry. I could use the meal. Please, cum inside my mouth.");
                }
                text(' ');
              });
            }
            text(' ');
            if (s.descroll3 === 9) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (s.girlid !== 13) {
                  text(' Mmh… Okay, I’ll do it. I’ll do it for you. But try to finish as quickly as possible.');
                } else {
                  text("Of course, Master. I'm ready when you are.");
                }
                text(' ');
                if (s.normsuggest !== true && s.likesadist <= 29) {
                  text("And there's no need for that attitude, okay?");
                }
                text(' ');
              });
            }
            text(' ');
          }
          text('  ');
          if (s.gotopussy === true && s.pussywear >= 25 && s.wantgift === 0) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('And be really careful, please, I’m still sore down there.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'And you have to promise to be careful, okay? It still hurts down there since last time you had sex with me.',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('But be really ');
                if (s.willpower >= 40) {
                  text('fucking');
                }
                text(' careful, okay? I’m still sore down there after last time.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('But promise to be really careful! My ');
                if (s.body <= 2) {
                  text('little');
                }
                text(' pussy is still sore since last time...');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotooral === true && s.oralwear >= 25 && s.wantgift === 0) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('But please, let’s hurry? Alright? My jaws are still aching since last time. ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'I still have cramps since last time, and my throat is really sore, so this has to be a quick one? Okay?',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'But please, don’t let it run too deep down my throat. I’m still really sore since last time I had a cock down there.',
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('And be careful! It still hurts since last time I had a cock down my throat.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (
            s.load >= 2 &&
            s.hastasted >= 1 &&
            s.likeoral <= 39 &&
            s.gotooral === true &&
            s.likesadist <= 49 &&
            s.hunger >= 10 &&
            t.blockbelow === undefined
          ) {
            text('  ');
            el('em', {}, () => {
              text(' ');
              if (t.cumaddict === true) {
                text(' ');
                if (s.descroll === 1) {
                  text("(Long pause) And… promise me you'll cum in my mouth, okay?");
                }
                text(' ');
                if (s.descroll === 2) {
                  text(
                    "Oh, and please… I'd be much more into this if you could allow me to take your load in my mouth? Even if I don't like this, I'm still desperate for… well, you know…",
                  );
                }
                text(' ');
                if (s.descroll === 3) {
                  text(
                    "Oh, and it'll be much more pleasant for me if I know you'll finish in my mouth, okay? I feel I… need another load.",
                  );
                }
                text(' ');
                if (s.descroll >= 4) {
                  text(
                    "And, ehm, this would be much more enjoyable for me if you promise you'll finish in my mouth, okay?",
                  );
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text(
                    " And ehm… Don't make me swallow that sick load of yours again, alright? Try to cum outside my mouth,",
                  );
                  if (s.willpower <= 29) {
                    text(' please!');
                  } else {
                    text(' or this might be the last time I do this!');
                  }
                }
                text(' ');
                if (s.descroll === 2) {
                  text(
                    " But… I don’t think I wanna take that huge load of yours in my mouth, okay? Remember that. It's too disgusting.",
                  );
                }
                text(' ');
                if (s.descroll === 3) {
                  if (s.willpower <= 39) {
                    text("Also… Try to cum outside my mouth, I'd hate to have to that huge amount of jizm.");
                  } else {
                    text(
                      'But don’t cum in my mouth. Your load is fucking huge and this will be the last time we do this if you make me sick, okay?',
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll === 4) {
                  if (s.willpower <= 39) {
                    text(
                      "One more thing. Can you promise not to cum in my mouth? Your load is really scary and I'll throw up if you dump it in my throat, okay?",
                    );
                  } else {
                    text("But I'll be sick if you cum in my mouth. So, don’t do that, okay? Understand?");
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotoanal === true && s.analwear >= 25) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('But promise to be careful. My ass still hurts since last time you fucked me there…');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'But please, you have to be careful and not push it in too deep. My ass is still hurting since last time.',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('You have to promise to be careful, though. My butt is still aching since last time I had anal…');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('But please, make it really quick, because my ass is still sore, okay?');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (
            s.analwear <= 24 &&
            s.likesadist <= 49 &&
            s.cock >= 3 &&
            s.gotoanal === true &&
            s.analxp <= 15 &&
            s.wantgift === 0 &&
            s.traitsize <= 4
          ) {
            html('<br><br>');
            if (s.descroll === 1) {
              text(
                " When the girl's eyes land on the incredible bulge between your legs, she seems to regret what she just said. ",
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text(' ');
              show(s.girlname, '$girlname');
              text(
                " gasps when her eyes land on the massive bulge between your legs, just a few seconds after agreeing to have anal sex. The girl's face fills up with regret and resignation.",
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text(' ');
              show(s.girlname, '$girlname');
              text(
                ' turns silent the moment her eyes land on the massive bulge between your legs. Accepting your proposal will probably cause her more pain than she initially thought. ',
              );
            }
            text(' ');
            if (s.descroll === 4) {
              text(' ');
              show(s.girlnames, '$girlnames');
              text(
                ' face fills up with regret and horror as her eyes land on the growing bulge between your legs. What has she really agreed to?',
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
              if (s.analxp <= 5) {
                text(' ');
                if (s.descroll4 === 1) {
                  text(
                    'But… but I don’t know if that thing will fit inside my ass… Are you sure? You have to be really ',
                  );
                  if (s.willpower >= 30) {
                    text('fucking ');
                  }
                  text('careful with it!');
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text(
                    "Wow… you mean you're gonna press that thing all the way inside my butt? Are you sure it'll fit? You have to be really ",
                  );
                  if (s.willpower >= 20) {
                    text('fucking');
                  }
                  text(' careful. I don’t wanna get hurt!');
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text("Man… really? Are you sure it's gonna fit?");
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text('But be careful, okay? I don’t wanna get myself injured back there.');
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text("But please, take it really slow. That thing of yours… it's grotesque.");
                }
                text(' ');
              }
              text(' ');
              if (s.analxp >= 6) {
                text(' ');
                if (s.descroll4 === 1) {
                  text(
                    "Just a really short one now, okay? That thick log you have dangling between your legs… It's gonna pry me right open!",
                  );
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text("But that shaft of yours really hurts when it's inside, so take it easy now, okay?");
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text('A quick one, okay? Then we do something else? That thing… It terrifies me.');
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text('But that thing still gives me nightmares. You have to be careful, okay?');
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text(
                    "I hope you'll be careful! That grotesque shaft of yours could kill a woman right away if you're too rough with her.",
                  );
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.noloop === undefined && s.sadisuggest === true && s.likesadist <= 39) {
            html('<br><br> Your words have left an impact on ');
            show(s.girlnames, '$girlnames');
            html(
              ' <b>WILLPOWER (-1)</b>, <strong>Happiness (-2)</strong> and <strong>Affection (-3)</strong>' +
                ' toward you! ',
            );
            s.willpower -= 1;
            text(' ');
            s.humiliation += 2;
            text(' ');
            s.happiness -= 2;
            text(' ');
            s.masterlove -= 3;
            text(' ');
            s.afraid += 1;
            text(' ');
            s.scarefactor += 1;
            text(' ');
            addmins(6);
            text(' ');
            s.daycount += 1;
            text(' ');
            if (s.stampoints >= 4) {
              s.stampoints -= 1;
            }
            text(' ');
            s.noloop = 1;
            text(' ');
          }
          text('  ');
        } else {
          text(' ');
          s.descroll3 = random(1, 9);
          text(' ');
          if (s.descroll3 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('You know I’ll do… whatever you ask from me, ');
              show(s.callname, '$callname');
              text('. ');
              if (s.normsuggest !== true) {
                text("And you… You don’t have to speak in that tone, I know what's expected of me.");
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll3 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Sure… My body is ready to please you. ');
              if (s.normsuggest !== true && s.likesadist <= 39) {
                text('Please, just don’t hurt me, okay?');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll3 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Well… Sure, I’ll do it, I’ll do it for you, ');
              show(s.callname, '$callname');
              text('. ');
              if (t.cumaddict === true) {
                text(
                  "I… I have small request, however. Please let me take your load in my mouth once you're done. Okay?",
                );
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll3 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Yes of course, ');
              show(s.callname, '$callname');
              text('. It’s my job to please you with my body… ');
              if (t.cumaddict === true) {
                text('It would also be very nice of you if you could finish in my mouth.');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll3 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Okay, ');
              show(s.callname, '$callname');
              text(". My body is here to please you, so I’m ready. I'm always ready. ");
              if (t.cumaddict === true) {
                text(
                  'I have one request, though. Finish in my mouth. I feel… almost… addicted to it in some strange way.',
                );
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll3 === 6) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Sure… I’ll… I’ll prepare myself. It’s a part of my chores here anyway so…</em>');
          }
          text(' ');
          if (s.descroll3 === 7) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Of… of course. I’ll get ready right away, ');
              show(s.callname, '$callname');
              text('. ');
              if (t.cumaddict === true) {
                text("And I'm more than ready to take your cum in my mouth once you're finished.");
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll3 === 8) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I… I’m always ready for you, ');
              show(s.callname, '$callname');
              text('. ');
              if (t.cumaddict === true) {
                text('Oh, and would it be too much to ask if you could finish in my mouth? ');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll3 === 9) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('It’s my job to please your cock with my body, ');
              show(s.callname, '$callname');
              text('. I’m ready when you are. ');
              if (t.cumaddict === true) {
                text(
                  "Can I make one request? Please let me take your cum in my mouth. I… I don't know why but I'm almost craving for it. ",
                );
              }
              text(' ');
            });
          }
          text(' ');
          s.humiliation += 1;
          text(' ');
          if (s.analwear >= 30 && s.gotoanal === true) {
            text(' ');
            el('em', {}, () => {
              text(' But… Promise to be careful? My ass is still burning from last time you ');
              if (s.scarefactor >= 3 || s.masterlove <= 9) {
                text('raped');
              } else {
                text('fucked');
              }
              text(' me anally.');
            });
            text(' ');
          }
          text(' ');
          if (s.masterlove <= 9 || s.scarefactor >= 3) {
            html('<br><br> Your ');
            if (s.wsex === 1) {
              text("wife's");
            } else {
              text("slave's");
            }
            text(
              "  meager words cannot hide her anger against you, however. It seeps through every syllable and she's noticeably uneasy as the two of you continue. ",
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.skillroll <= 3 && s.manipulate <= 99) {
        html('<br><br> Your <strong>Manipulate skill</strong> has increased by one! ');
        s.manipulate += 1;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.willpower <= 0 && s.fumble === false) {
      text(' ');
      s.pic = 2;
      text(' ');
      if (s.normsuggest === true) {
        text(' ');
        if (s.descroll2 === 1) {
          text("The girl's a broken sex slave and will fulfill whatever desire you have. ");
          if (t.npc.title === 10) {
            text("Even if she's technically your wife.");
          }
          text('  ');
        }
        text(' ');
        if (s.descroll2 === 2) {
          if (t.npc.title === 10) {
            text("Your wife sees herself as her husband's sex toy");
          } else {
            text("Your slave sees herself as her master's sex toy");
          }
          text(' and responds in accordance with this:');
        }
        text(' ');
        if (s.descroll2 === 3) {
          show(s.girlname, '$girlname');
          text(
            " understands that her emotions are not something that should affect your proposal's outcome, despite your respectful words. ",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          show(s.girlname, '$girlname');
          text(
            ' responds in accordance with your wishes. That you even phrased it as a question was entirely unnecessary. ',
          );
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text('Well of course, ');
            show(s.callname, '$callname');
            text(', you don’t have to ask me! ');
            if (s.cock >= 2 && s.gotoanal === true) {
              text("I'm ready to take your huge cock up my ass anytime.");
            }
            text(' ');
            if (t.cumaddict === true) {
              text(
                'I also have one wish, my Lord. Could you finish in my mouth? My body is longing for your delicious cum.',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 2) {
            text('Of course, ');
            show(s.callname, '$callname');
            text(', I’ll make myself ready. ');
            if (s.gotopussy === true) {
              text('I… I look forward to wrapping my pussy-lips around your cock.');
            }
            text(' ');
            if (t.cumaddict === true) {
              text('Can you… please finish in my mouth?');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 3) {
            text('Okay, I’m ready whenever you are, ');
            show(s.callname, '$callname');
            text('. Ready to please you with my ');
            if (s.age <= 19) {
              text('young');
            }
            text(' body. ');
            if (t.cumaddict === true) {
              text("I would be… very honored if you'd finish in my mouth and allow me to taste your sacred cum.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 4) {
            text('Of course, ');
            show(s.callname, '$callname');
            text('. My ');
            if (s.body <= 2) {
              text('little');
            }
            text(' body is always ready to receive you. ');
            if (s.gotooral === true && s.load <= 2) {
              text('And I… I look forward to getting my mouth filled up with your spunk.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.load >= 3 && s.gotooral === true && s.hunger <= 20 && t.cumaddict !== true) {
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text(
                "And I can’t wait to take that massive load of yours straight down to my stomach… I'm really hungry.",
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text('I’m looking forward to taking your huge load. It will fill ');
              if (t.npc.title === 10) {
                text("your dirty little wife's");
              } else {
                text("this slave's");
              }
              text(' stomach up good.');
            }
            text(' ');
            if (s.descroll === 3) {
              text('And thank you for feeding me with your huge load of cum!');
            }
            text(' ');
            if (s.descroll === 4) {
              text(
                'And I’m thankful that you want to feed your slave with that massive load of cum I know you’re blessed with.',
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.normsuggest === false) {
        text(' ');
        if (s.descroll2 === 1) {
          show(s.girlname, '$girlname');
          text(' responds with devoted quickness. ');
        }
        text(' ');
        if (s.descroll2 === 2) {
          show(s.girlname, '$girlname');
          text(" nods obediently, but you've managed to shake her with your commanding words.");
        }
        text(' ');
        if (s.descroll2 === 3) {
          show(s.girlname, '$girlname');
          text(' responds like an obedient animal. Always ready to please her owner.');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'The girl looks down on the floor, obviously shaken by your resolute words. Fear and uneasiness drape her voice when she answers: ',
          );
        }
        html('<br><br>');
        t.rand = random(1, 10);
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.rand === 1) {
            text('I… I’m ready for you… ');
            show(s.callname, '$callname');
            text('… Always. You know that. ');
            if (t.cumaddict === true) {
              text("(Gives your groin a craving look) My mouth is also ready to take your cum when you're finished.");
            }
            text(' ');
          }
          text(' ');
          if (t.rand === 2) {
            text("Oh, I'm ready, ");
            show(s.callname, '$callname');
            text('. It will be my greatest pleasure serving you. ');
            if (s.masterfilth <= 19 && s.weatherroll <= 5 && s.gotooral === true) {
              text('With my tongue…');
            }
            text(' ');
          }
          text(' ');
          if (t.rand === 3) {
            if (s.gotooral === true) {
              text('I’m ready to go down on my knees, ');
              show(s.callname, '$callname');
              text('… Anytime…');
            } else {
              text('Alright. Where… Where do you want to fuck me, ');
              show(s.callname, '$callname');
              text('?');
            }
          }
          text(' ');
          if (t.rand === 4) {
            if (s.gotooral) {
              text('My… My mouth is ready to take your shaft, ');
              show(s.callname, '$callname');
              text('.');
            } else {
              text("I’m… I'm ready… ");
              show(s.callname, '$callname');
              text('.');
            }
            if (s.scarefactor >= 1 || s.masterlove <= 19) {
              text(' (Sobbing) I… I love it when you treat me like a fuck-toy. ');
              if (t.npc.status === 10) {
                text("That is… A wife's most sacred duties.");
              }
              text(' ');
            }
          }
          text(' ');
          if (t.rand === 5) {
            text("I'd love to get… fucked by you, ");
            show(s.callname, '$callname');
            if (s.masterlove <= 29) {
              text(' (fake smile)');
            }
            text('.');
          }
          text(' ');
          if (t.rand === 6) {
            text('Th… That sounds… wonderful, ');
            show(s.callname, '$callname');
            text('. ');
            if (s.masterfilth <= 19 && s.weatherroll <= 5 && s.gotooral === true) {
              text('I guess you want my tongue cleaning your ball-sack first?');
            }
            text(' ');
          }
          text(' ');
          if (t.rand === 7) {
            text('My body is… yours to use, ');
            show(s.callname, '$callname');
            text('. ');
            if (t.cumaddict === true) {
              text(" And please, Master, finish in my mouth when you're ready.");
            }
            text(' ');
          }
          text(' ');
          if (t.rand === 8) {
            if (s.masterlove <= 39) {
              text(' (Fake smile)');
            }
            text(" I… I've been waiting for your cock, ");
            show(s.callname, '$callname');
            text('. ');
            if (t.cumaddict === true) {
              text("(Craving voice) And my mouth is ready to take your cum when you're finished.");
            }
            text(' ');
          }
          text(' ');
          if (t.rand === 9) {
            text('Your cock is my uttermost pleasure');
            if (s.masterlove <= 49) {
              text(' (fake smile)');
            }
            text('. ');
            if (t.cumaddict === true) {
              text("I'd also… enjoy it if you're able to cum in my mouth when you're finished?");
            }
            text(' ');
          }
          text(' ');
          if (t.rand === 10) {
            text('It… It would be an honor, ');
            show(s.callname, '$callname');
            text('. ');
            if (t.cumaddict === true) {
              text(' I am almost… craving your cum. I… I need it.');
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
    if (s.chance <= 0 && s.fumble === false && t.catspec !== true) {
      text(' ');
      if (s.willpower >= 1) {
        text(' ');
        if (s.normsuggest) {
          t.charm = true;
        }
        text(' ');
        if (s.domsuggest === true || s.sadisuggest === true) {
          t.mani = true;
        }
        text(' ');
        include('Fail');
        s.pic = 3;
        html('<br><br>');
      }
      text(' ');
      s.stress += 1;
      text(' ');
      if (s.willpower >= 1 && s.willpower <= 29) {
        text('  ');
        if (s.arousal <= 2) {
          text(' ');
          if (s.normsuggest === true) {
            text(' ');
            if (s.descroll2 === 1) {
              show(s.girlname, '$girlname');
              text(
                " doesn't respond at first; instead, she keeps her eyes fixed on the floor, wrestling with severe discomfort while processing your suggestion. The girl raises her gaze after a few seconds and utters:",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'Your words fill the room with an air of awkwardness, and the girl looks at you with a mix of repulsiveness and fear. However, her words are more lenient than her expression:',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'The girl looks at you with an awkward uneasiness, obviously not interested in involving herself with intimately right now. ',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('The girl shakes her head and looks at you with pleading eyes:');
            }
            html('<br><br>');
            if (t.catanal !== true) {
              text(' ');
              if (s.girlid !== 12 && s.girlid !== 3 && s.girlid !== 1) {
                text(' ');
                if (s.descroll === 1) {
                  text(' ');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    if (s.respect <= 2) {
                      text('Please, no… I… I don’t really feel like doing it right now. Okay?');
                    } else {
                      text(
                        "I know you're a great warrior and I have so much respect for you but… I don’t want to do that right now, okay? Can you please accept that?",
                      );
                    }
                  });
                }
                text('  ');
                if (s.descroll === 2) {
                  text(' ');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    if (s.respect <= 3) {
                      text('No, please can’t you just… Satisfy yourself in another way?');
                    } else {
                      text(
                        "I have such respect for you but I'm not interested right now, okay? Please, understand that. There will be other moments when I might… agree to what you just asked of me.",
                      );
                    }
                  });
                }
                text(' ');
                if (s.descroll === 3) {
                  text(' ');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text('I… I don’t want to right now, okay? Please understand that. I hope that’s okay… ');
                    if (s.respect >= 2 && s.scarefactor <= 1) {
                      text(
                        "I know you're a great fighter and… expect service from me… but right now, I'm feeling a bit down. Sorry to disappoint you.",
                      );
                    }
                  });
                }
                text(' ');
                if (s.descroll === 4) {
                  text(' ');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text('I’m not feeling very well to be honest. Could we do something else? ');
                    if (s.scarefactor <= 1 && s.masterlove >= 30) {
                      text('A dinner perhaps?');
                    }
                  });
                }
                text(' ');
              } else {
                text(' ');
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                el('em', {}, () => {
                  text(' ');
                  if (s.girlid === 1) {
                    text(' ');
                    if (s.descroll === 1) {
                      text('I… I don’t feel like doing that right now. ');
                      if (s.daysa <= 15 && s.masterlove <= 69) {
                        text("I'm used to working as a maid… Not as… As a pleasure slave.");
                      } else {
                        text('Don’t get me wrong or anything… I don’t want to upset you.');
                      }
                    }
                    text(' ');
                    if (s.descroll === 2) {
                      if (s.traitvanilla >= 20 && s.likesadist <= 29 && s.masterlove <= 59 && s.willpower >= 5) {
                        text(
                          "That's really not my thing… Pleasuring a man that commands me. Sorry. I just have to say no…",
                        );
                      } else {
                        text(
                          "I'm feeling a bit weary today. So, I think I'll have to pass. If you satisfy yourself at Furry's, I promise I'll do an extra sweep with the broom.",
                        );
                      }
                    }
                    text(' ');
                    if (s.descroll === 3) {
                      if (s.daysa <= 6 && s.masterlove <= 49) {
                        text(
                          'Sorry. No… I come from a noble household, where such things were not asked from… from girls. I hope you can understand that.',
                        );
                      } else {
                        text(
                          'Ehm… I… I don’t think I could take that right now. Maybe tomorrow, or next week. Ask again then (nervous smile).',
                        );
                      }
                    }
                    text(' ');
                    if (s.descroll === 4) {
                      if (s.normsuggest !== true && s.likesadist <= 29) {
                        text("So that's what I am to you? A simple pleasure slave? Sorry, no.");
                      } else {
                        text(
                          'I… I understand what my duties are but I have to decline. I have way to much other stuff I need to do. ',
                        );
                        if (s.daysa <= 4) {
                          text("I'm not 100% settled here yet.");
                        }
                      }
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.girlid === 3) {
                    text(' ');
                    if (s.descroll === 1) {
                      text(
                        "I understand that you want to… I've lived as a pleasure slave for a very long time… But… I just can't right now. Okay?",
                      );
                    }
                    text(' ');
                    if (s.descroll === 2) {
                      text('I have to say no. Sorry. My… Female biology makes that rather painful right now.');
                    }
                    text(' ');
                    if (s.descroll === 3) {
                      text("I know it's my duty and all but… I just can't right now, okay?");
                    }
                    text(' ');
                    if (s.descroll === 4) {
                      text(
                        "I've had too much lately so I cannot fulfil my sexual chores. You'll just be disappointed. So, sorry. But… No.",
                      );
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.girlid === 12) {
                    text(' ');
                    if (s.descroll === 1) {
                      text('I am too sickly to give you pleasure right now, Sir. I have to say no.');
                    }
                    text(' ');
                    if (s.descroll === 2) {
                      text('It is not a good day for me. Sorry.');
                    }
                    text(' ');
                    if (s.descroll === 3) {
                      text(
                        "I feel ill today. The Kamazu plant has helped a little but I'm still too dizzy. Sorry. No.",
                      );
                    }
                    text(' ');
                    if (s.descroll === 4) {
                      text(
                        "I'm sorry to disappoint you, kind Sire, but I am not fit to pleasure you right now. My apologizes, Shifu.",
                      );
                    }
                    text(' ');
                  }
                  text(' ');
                });
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll === 1) {
                text(
                  ' No. That isn’t sex – it’s physical abuse. I’m sure you can find plenty of whores and brain-addled slaves in the city who would disagree with me. If that’s what you want, go try one of them.',
                );
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  ' Maybe someday you can explain this fascination most men seem to have with the lower portion of the female digestive tract. Until then, how about you use my vagina instead? It’s been engineered by natural selection to deliver precisely the results you are looking for...',
                );
              }
              text(' ');
              if (s.descroll === 3) {
                text(
                  ' There is no such thing as ‘anal sex.’ It’s a form of abuse, and as such is beyond what I am willing to tolerate under our agreement. Try again.',
                );
              }
              text(' ');
              if (s.descroll === 4) {
                text(
                  ' I take it from your enthusiasm for this particular type of abuse you’ve never provided medical treatment for some who has suffered from a prolapse following anal penetration? I didn’t think so… Pick something else if you want to have sex with me.',
                );
              }
              text(' ');
              if (s.descroll === 5) {
                text(
                  ' Honestly, I have no idea why that sounds like fun, even to you… Anyway, it isn’t happening with me. I’m sure you can find a whore somewhere in the city who will agree to it for a few coins. Go pester her, instead.',
                );
              }
              text(' ');
              if (s.descroll === 6) {
                text(' If that’s what you want, go find a whore – because you’re not doing it with me.');
              }
              text('  ');
            }
            text('   ');
          }
          text(' ');
          if (s.normsuggest === false) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Your words fail to scare ');
              show(s.girlname, '$girlname');
              text(
                " into submission, but the girl's trembling body tells you that you're not far away from breaking her willpower.",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                "Your unmerciful words startle the girl, but they're not powerful enough to turn her into the obedient ",
              );
              if (t.npc.title === 10) {
                text('little wife');
              } else {
                text('sex slave');
              }
              text(' you want her to be.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(' The girl turns silent for several seconds, as she processes your ');
              if (s.sadisuggest) {
                text('sadistic');
              } else {
                text('dominant');
              }
              text(' words. She finally musters the strength to oppose you, despite her fear and uneasiness:');
            }
            text(' ');
            if (s.descroll2 === 4) {
              show(s.girlname, '$girlname');
              text(
                " has to pull all that's left of her mental fortitude to avoid breaking out in tears. You're met by a timid, yet determined rejection: ",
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
              if (s.descroll === 1) {
                text('No… Please, I don’t… I don’t want to, okay? ');
                if (s.wsex >= 1) {
                  text("I know I'm your wife but I have some issues down there so… Another day perhaps.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll === 2) {
                text('(Sobbing) Why are you so cruel? I will not that!');
              }
              text('  ');
              if (s.descroll === 3) {
                text(
                  'Please, no… Why do you have to be so mean? I… I will not do what you just asked of me, okay? I refuse!',
                );
              }
              text('  ');
              if (s.descroll === 4) {
                if (s.age >= 19) {
                  text('Why do you have to be so cruel? Please, just… just leave my body alone, please.');
                } else {
                  text(
                    "Stop speaking to me like that. Please! I'm just a young girl. I shouldn’t have to do stuff like that against my will.",
                  );
                }
              }
              text('    ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotopussy === true && s.pussywear >= 20) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('Besides, my snatch hurts since last time you did me. It needs to rest for a couple of days…');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "Besides, I’m feeling very uncomfortable down there. Something's not right. You’ve fucked me too hard.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('And I really need to rest my pussy. It’s sore, and it hurts when I touch it.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('You’ve been too rough anyway, I’m… I’m too sore to have sex right now.');
              }
              text(' ');
              if (s.daysa <= 2 && s.girlid === 15) {
                text("Yeah, I'm talking about last time at Furry's.");
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotooral === true && s.oralwear >= 20) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('Besides, my jaws are still cramping since last time...');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Besides, my throat is still sore...');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'Besides, there’s no way my jaws could handle oral sex right now. They’re still aching since last time.',
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'And… And I think it’s physically impossible for me to do it right now. My throat hurts and my jaws are still cramping.',
                );
              }
              text(' ');
              if (s.daysa <= 2 && s.girlid === 15) {
                text("Yeah, I'm talking about that… evening at Furry's.");
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (
            s.load >= 3 &&
            s.hastasted >= 1 &&
            s.likeoral <= 39 &&
            s.gotooral === true &&
            s.likesadist <= 49 &&
            s.hunger >= 10
          ) {
            text(' ');
            if (s.oralwear >= 20) {
              html(
                '<br><br>The girl remembers something else that further denotes her will to engage in a blowjob. <br>' +
                  '<br>',
              );
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
            }
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll === 1) {
                text(' By the way, It would just make me sick having to gulp all that semen of yours.');
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  "By the way, your huge amount of sperm…  It would just make me sick to take all that in my mouth. And I can't do my chores if I'm feeling unwell.",
                );
              }
              text(' ');
              if (s.descroll === 3) {
                text(
                  'And having to swallow your semen? It would make me unable to perform my chores. So… We better not do that, okay?',
                );
              }
              text(' ');
              if (s.descroll === 4) {
                text(" But the way, sir, your semen, there's so… much of it. It would just make me sick.");
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotoanal === true && s.analwear >= 20) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  'And besides, do you really think I’d like your cock there right now? My ass hurts since last time you fucked me…',
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Besides, my ass is really sore since last time you took me from behind. It needs to rest.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'Besides, you were too rough last time, my ass still hurts and I don’t want you in there right now.',
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('By the way, I’m also too sore down there… You did me too rough last time, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.daysa <= 2 && s.girlid === 15) {
                text("Yeah, I'm talking about that incident at Furry's.");
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.analwear <= 19 && s.likesadist <= 49 && s.cock >= 3 && s.gotoanal === true && s.traitsize <= 4) {
            html('<br><br>');
            if (s.descroll === 1) {
              text(' Your massive penis might also have something to do with her rejection, at least judging from ');
              show(s.girlnames, '$girlnames');
              text(' final words: ');
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                " A couple of seconds later, the girl looks at the massive bulge between your legs and confirms another contributing factor to why she's not interested:",
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text(' ');
              show(s.girlname, '$girlname');
              text(' strengthens her refusal by nodding at the enormous bulge between your legs:');
            }
            text(' ');
            if (s.descroll === 4) {
              text(
                " Her final words confirm another factor as to why she's not interested in having anal sex with you:",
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
              if (s.analxp <= 5) {
                text(' ');
                if (s.descroll4 === 1) {
                  text('I don’t really thing that monstrous thing of yours is gonna fit inside me anyway…');
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text(
                    "And you must understand something... I can't see that… that monster of yours pushed inside my ass. It would never fit! ",
                  );
                  if (s.age <= 18) {
                    text("I'm too young!");
                  }
                }
                text(' ');
                if (s.descroll4 === 3) {
                  if (s.age <= 18) {
                    text(
                      'And you really have to understand, I couldn’t take that huge cock of yours in my ass anyway.',
                    );
                  } else {
                    text(
                      "And you'd probably split me in two if you'd put that huge thing inside my tushy. I'm just a young teenager you know…",
                    );
                  }
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text(
                    "And I don’t think that terrifying shaft of yours would fit inside me anyway so we're better off doing something else.",
                  );
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text(
                    "And sir, to be honest, do you really think you would fit inside me? I mean, you're huge down there. ",
                  );
                  if (s.body === 1) {
                    text("And I'm just a little girl…");
                  }
                }
                text(' ');
              }
              text(' ');
              if (s.analxp >= 6) {
                text(' ');
                if (s.descroll4 === 1) {
                  text(
                    "I… I really don’t want that huge cock inside me again. I… I'm still having nightmares about it.",
                  );
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text(
                    'And please, you would rip me apart if you put that shaft inside me again. I don’t want it in my ass.',
                  );
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text(
                    'I think I would die if you pressed that huge shaft of yours inside my ass again. Last time was… Well, I felt it! I felt it pushing against my spine. Please!',
                  );
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text("And that… thing of yours… It's too massive for me. ");
                  if (s.age <= 18) {
                    text("I'm just a young girl, I could never endure that monster ");
                    if (s.analxp === 6) {
                      text('a second time!');
                    } else {
                      text('again!');
                    }
                  }
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text(
                    'Besides, that huge… thing between your legs. It would kill me! I still have nightmares about it.',
                  );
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
        if (s.arousal >= 3) {
          text(' ');
          if (s.normsuggest === true) {
            text(' ');
            if (s.descroll2 === 1) {
              text("An air of arousal surrounds the girl, but she's still not willing to have ");
              if (s.gotooral === true) {
                text('oral sex');
              } else {
                text('intercourse');
              }
              text(' with you, at least not for now.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('The girl shakes her head, ');
              if (s.masterlove >= 19 && s.scarefactor <= 1) {
                text('but with a smile');
              } else {
                text('but fails to hide a smile');
              }
              text(
                ", confirming that she's not far away from accepting your proposal. For now, however, she's still reluctant to proceed. ",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'The girl wrestles with her emotions, obviously feeling aroused, but still not ready to accept your proposal. ',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Despite showing several signs of arousal, the girl responds with dismissive words: ');
            }
            html('<br><br>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.catanal !== true) {
                text(' ');
                if (s.descroll === 1) {
                  text('I… I don’t think… Can’t we just go back to cuddling and hugging? ');
                  if (s.respect >= 3) {
                    text("And please, tell me more about that fight we did together! You're such a good fighter!");
                  }
                }
                text(' ');
                if (s.descroll === 2) {
                  text('I’m sorry, but I don’t think I’m ready yet. I hope you understand.');
                }
                text(' ');
                if (s.descroll === 3) {
                  text('You’re really hot, ');
                  show(s.callname, '$callname');
                  text(', but… but I don’t feel ready yet.');
                }
                text(' ');
                if (s.descroll === 4) {
                  text('Please, I really enjoyed what we just did. Can’t we just do that instead? ');
                  if (s.respect >= 6) {
                    text(
                      "I have such respect for you. You're not a man to argue with. But I hope you can respect my wishes too.",
                    );
                  }
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text(
                    ' No. That isn’t sex – it’s physical abuse. I’m sure you can find plenty of whores and brain-addled slaves in the city who would disagree with me. If that’s what you want, go try one of them.',
                  );
                }
                text(' ');
                if (s.descroll === 2) {
                  text(
                    ' Maybe someday you can explain this fascination most men seem to have with the lower portion of the female digestive tract. Until then, how about you use my vagina instead? It’s been engineered by natural selection to deliver precisely the results you are looking for...',
                  );
                }
                text(' ');
                if (s.descroll === 3) {
                  text(
                    ' There is no such thing as ‘anal sex.’ It’s a form of abuse, and as such is beyond what I am willing to tolerate under our agreement. Try again.',
                  );
                }
                text(' ');
                if (s.descroll === 4) {
                  text(
                    ' I take it from your enthusiasm for this particular type of abuse you’ve never provided medical treatment for some who has suffered from a prolapse following anal penetration? I didn’t think so… Pick something else if you want to have sex with me.',
                  );
                }
                text(' ');
                if (s.descroll === 5) {
                  text(
                    ' Honestly, I have no idea why that sounds like fun, even to you… Anyway, it isn’t happening with me. I’m sure you can find a whore somewhere in the city who will agree to it for a few coins. Go pester her, instead.',
                  );
                }
                text(' ');
                if (s.descroll === 6) {
                  text(' If that’s what you want, go find a whore – because you’re not doing it with me.');
                }
                text('  ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.normsuggest === false) {
            text(' ');
            s.arousal -= 1;
            text(' ');
            s.humiliation += 1;
            text(' ');
            if (s.descroll2 === 1) {
              text(
                "Your commanding words completely shatter the girl's arousal, making her both stiff and reluctant to take this act any further. ",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Your commanding words sound wrong, causing an air of awkwardness instead of pushing ');
              show(s.girlname, '$girlname');
              text(' into a more agreeable state. ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'Your dominance fails to get the desired effect. Instead, the girl turns uneasy and rejects your proposal:',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                'Your command sounds wrong, causing an atmosphere of awkwardness instead of the obedient girl you hoped to summon with words. ',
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
              if (s.descroll === 1) {
                text(
                  'Ehh… Well, I… I don’t like it when you talk to me like that. Please, you must show more respect…',
                );
              }
              text(' ');
              if (s.descroll === 2) {
                text('(Sobbing) I… I don’t want to… Please, please ');
                show(s.callname, '$callname');
                text(', respect that. My body isn’t yours to use like that. ');
              }
              text(' ');
              if (s.descroll === 3) {
                text('You… You can’t speak to me like that. It’s not right…');
              }
              text(' ');
              if (s.descroll === 4) {
                text('No…I can’t. I just can’t, okay? ');
                if (s.masterlove >= 20 && s.scarefactor <= 1) {
                  text('I thought you cared for me!');
                } else {
                  text('I never should have trusted you. You’re not a nice guy!');
                }
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotopussy === true && s.pussywear >= 20) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('Besides, I’m really sore down there! You fucked me too hard last time! ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('And besides, my snatch is still aching like shit since last time we had sex.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('And besides, my pussy needs to rest. You’ve been too rough with me…');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'Besides, you’re fucking me too hard anyway. My snatch is all red and bruised. I’ll not let anyone touch it right now!',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotooral === true && s.oralwear >= 20) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('Besides, my jaws are… ough… locked in cramps. I’ve done enough oral for now.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('My throat is too sore anyways… It needs to rest! ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'My throat is aching too much anyways. So I won’t use it for pleasuring your cock in a long while!',
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'Besides, I don’t want anything down my throat right now, it’s still sore since last time I did oral on you.',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotoanal === true && s.analwear >= 20) {
            html('<br><br>');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text("Besides, I’d never open my butt up for you right now. It's still burning from pain…");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('And my ass is still burning from pain anyway. So you’re not touching it.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('By the way, my ass is still hurting. You’ve done enough down there already!');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Besides, my ass is too sore. You’re not touching it! It needs to rest!');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.analwear <= 19 && s.likesadist <= 49 && s.cock >= 3 && s.gotoanal === true && s.traitsize <= 4) {
            html('<br><br>');
            if (s.descroll === 1) {
              text(' She looks down at you again, this time fixing her eyes on the massive bulge between your legs. ');
            }
            text(' ');
            if (s.descroll === 2) {
              text(' When she fixes her eyes on the enormous bulge between your legs, ');
              show(s.girlname, '$girlname');
              text(' is glad she had the spirit to refuse you.');
            }
            text(' ');
            if (s.descroll === 3) {
              text(" Almost forgetting that you're a well-hung monster, ");
              show(s.girlname, '$girlname');
              text(' gasps from relief, happy that she had the nerves to say no:');
            }
            text(' ');
            if (s.descroll === 4) {
              text(' ');
              show(s.girlname, '$girlname');
              text(
                ' has also had her eyes fixed on the massive bulge between your legs during the entire conversation.',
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
              if (s.analxp <= 5) {
                text(' ');
                if (s.descroll4 === 1) {
                  text(
                    "And yeah, of course, I think you'd need to call a doctor if I'd ever took that thing in my ass. It's too big!",
                  );
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text("Please, don’t get mad, but… that thing you have… Your cock… It's too big for me.");
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text('And to be honest, I don’t think that huge cock of yours would ever fit inside me.');
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text("Besides, you'd never fit that thick log of yours inside me.");
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text(
                    "And besides, having that huge cock split my buttocks open would be… No, I could never take that. You'd kill me, ",
                  );
                  show(s.callname, '$callname');
                  text('!');
                }
                text(' ');
              }
              text(' ');
              if (s.analxp >= 6) {
                text(' ');
                if (s.descroll4 === 1) {
                  text(
                    "And besides, I'm still having nightmares about that cock of yours. I'd rather have normal sex… Couldn’t we do that instead? ",
                  );
                  s.specialpussysex = true;
                  html('<br><br><b>Persuasion bonus (vaginal sex) activated!</b> ');
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text("Besides, that huge thing of yours… I'm still having nightmares about it.");
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text('And…I don’t think I could take that cock one more time. I like it… But not in my ass, okay?');
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text("And… Don’t get me wrong. I like your cock, but it's… it's too big for my ass, okay?");
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text(
                    "I hope you're not mad but… Taking that cock in my ass again… I just… I just can't right now, okay?",
                  );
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
        if (s.normsuggest === false && s.arousal <= 2) {
          s.scarefactor += 1;
          s.masterlove -= 2;
        }
        text(' ');
        if (s.sadisuggest === true) {
          s.scarefactor += 1;
          s.masterlove -= 2;
        }
        text(' ');
      }
      text('  ');
      if (s.willpower >= 30 && s.willpower <= 39) {
        text('  ');
        if (s.arousal <= 2) {
          text(' ');
          t.def = true;
          text(' ');
          if (s.normsuggest === true) {
            text(' ');
            if (s.descroll2 === 1) {
              if (s.age >= 19) {
                text('The girl takes a deep breath before rejecting your suggestion:');
              } else {
                text('Young ');
                show(s.girlname, '$girlname');
                text(' seems almost terrified, despite the lenient nature of your proposal. ');
              }
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'The girl turns silent for a couple of seconds, but her voice holds a relatively strong determination when she answers back: ',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              show(s.girlname, '$girlname');
              text(
                ' looks at you with both resentment and confusion. Her resentment wins, however, and she responds with (an almost cute) determination:',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              show(s.girlname, '$girlname');
              text(' shakes her head, obviously not interested in giving in to your suggestion.');
            }
            html('<br><br>');
            if (t.catanal !== true) {
              text(' ');
              if (s.descroll === 1) {
                text(' ');
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('Ehm, I’m not doing that… No way… ');
                  if (s.gotooral === true && s.masterfilth <= 19 && s.age <= 21) {
                    text('How long has it been since you showered? You kinda smell…');
                  }
                });
              }
              text('  ');
              if (s.descroll === 2) {
                text(' ');
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  if (s.age >= 18) {
                    text('No, I don’t want to, okay? ');
                    if (s.wsex >= 1) {
                      text("I know it's my duty but I'm a bit sore down there so… Maybe another day?");
                    }
                    text(' ');
                  } else {
                    text("No, please, I don’t want to… I'm too young for you.");
                  }
                });
              }
              text('  ');
              if (s.descroll === 3) {
                text(' ');
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text("Please, no… I don’t feel very well, to be honest, so I think I'll pass. ");
                  if (s.respect >= 5) {
                    text(
                      "I know you're not a man to argue with. I have respect for you. But a girl's no is a no! (Smiling)",
                    );
                  }
                  text(' ');
                });
              }
              text('  ');
              if (s.descroll === 4) {
                text(' ');
                el('strong', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('Ehm… I have to say no. It won’t happen, not right now. ');
                  if (s.wsex >= 1) {
                    text("I know I'm your wife but… Everything just feels a bit off right now.");
                  }
                  text(' ');
                });
              }
              text('  ');
            } else {
              text(' ');
              if (s.descroll === 1) {
                text(
                  ' No. That isn’t sex – it’s physical abuse. I’m sure you can find plenty of whores and brain-addled slaves in the city who would disagree with me. If that’s what you want, go try one of them.',
                );
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  ' Maybe someday you can explain this fascination most men seem to have with the lower portion of the female digestive tract. Until then, how about you use my vagina instead? It’s been engineered by natural selection to deliver precisely the results you are looking for...',
                );
              }
              text(' ');
              if (s.descroll === 3) {
                text(
                  ' There is no such thing as ‘anal sex.’ It’s a form of abuse, and as such is beyond what I am willing to tolerate under our agreement. Try again.',
                );
              }
              text(' ');
              if (s.descroll === 4) {
                text(
                  ' I take it from your enthusiasm for this particular type of abuse you’ve never provided medical treatment for some who has suffered from a prolapse following anal penetration? I didn’t think so… Pick something else if you want to have sex with me.',
                );
              }
              text(' ');
              if (s.descroll === 5) {
                text(
                  ' Honestly, I have no idea why that sounds like fun, even to you… Anyway, it isn’t happening with me. I’m sure you can find a whore somewhere in the city who will agree to it for a few coins. Go pester her, instead.',
                );
              }
              text(' ');
              if (s.descroll === 6) {
                text(' If that’s what you want, go find a whore – because you’re not doing it with me.');
              }
              text('  ');
            }
            text(' ');
            if (
              s.load >= 2 &&
              s.hastasted >= 1 &&
              s.likeoral <= 39 &&
              s.gotooral === true &&
              s.likesadist <= 49 &&
              s.hunger >= 10
            ) {
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll === 1) {
                  text(' Also, thinking about that huge load you dump each fucking time… No thanks. ');
                }
                text(' ');
                if (s.descroll === 2) {
                  text(' Your massive load is also… damn, it makes the whole thing so much more disgusting…');
                }
                text(' ');
                if (s.descroll === 3) {
                  text('You produce way too much cum anyway… Thinking about taking that in my mouth… nah…');
                }
                text(' ');
                if (s.descroll === 4) {
                  text('Your huge amount of jizm makes it really hard too. I’m not turned on enough to like it, okay?');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.normsuggest === false) {
            text(' ');
            if (s.descroll2 === 1) {
              text('At first, ');
              show(s.girlnames, '$girlnames');
              text(
                ' fails to respond, but she speaks out in a determined voice after letting her shock and surprise fade away:',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                "The girl doesn't know how to respond at first, but succeeds in summoning enough mental strength to refuse your proposal:",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(' Your vulgarity has clearly upset ');
              show(s.girlname, '$girlname');
              text('. ');
              if (t.npc.girlid === 138) {
                text(
                  'But despite your dominant and degrading command, the girl musters all her confidence and responds:',
                );
              } else {
                text('Her eyes quickly fill up with tears, expressing both disgust and anger:');
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Your vulgarity has both startled and annoyed ');
              show(s.girlname, '$girlname');
              text(', but you fail to push her into submission. She responds with anger:');
            }
            html('<br><br>');
            el('em', {}, () => {
              text(' ');
              if (t.npc.girlid === 138) {
                text(' ');
                if (s.descroll === 1) {
                  text(
                    "(Laughs) You sound like that baldie Ansel. You know, your best friend. Why don't you go sleep with him instead?",
                  );
                }
                text(' ');
                if (s.descroll === 2) {
                  text(
                    "(Laugs) Fuck you, okay. Even if you caught me, I'm still a Red Devil. And devils fucking sting. Remember that, asshole.",
                  );
                }
                text(' ');
                if (s.descroll === 3) {
                  text("No fucking way… (Wry smile) And don't think that attitude can curb a Red Devil.");
                }
                text(' ');
                if (s.descroll === 4) {
                  text('Are you serious? Get lost, asshole.');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text('Stop speaking like that. You can’t scare me into doing something I don’t want to! ');
                  if (s.scarefactor >= 3) {
                    text("And I fucking hate you. I'd never do something like that. ");
                    t.def = true;
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll === 2) {
                  text('Why do you have to be so ');
                  if (s.masterlove <= 29 || s.scarefactor >= 2) {
                    text('fucking');
                  }
                  text(' rude? Stop speaking like that. My answer is no! ');
                }
                text('  ');
                if (s.descroll === 3) {
                  text('No fucking way. And don’t speak to me like that. I’m a person. Not a sex-toy! ');
                  if (s.scarefactor >= 3) {
                    text('Just… Just leave me alone, asshole.');
                  }
                  text(' ');
                  t.def = true;
                  text('  ');
                  if (s.respect >= 8) {
                    text(
                      "I know you're a powerful man, a good fighter, but I just won't, no matter how brutal you can be!",
                    );
                  }
                  text(' ');
                }
                text('  ');
                if (s.descroll === 4) {
                  text('I’m not your whore! Please respect that. ');
                  if (t.npc.status <= 2) {
                    text("Even if you own me on a paper, I'm still a person.");
                  }
                  text(' ');
                }
                text('    ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotopussy === true && s.pussywear >= 20) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  'Besides, you’ve been too rough with me anyway. My snatch is still sore since last time you fucked me.',
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Besides, I’m too sore for any type of… vaginal activities… You’ve fucked me enough down there.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('And besides, my snatch is too sore for sex anyway. So it’s off limits!');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('And by the way, you fucked me too rough last time. It’s still burning down there.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotooral === true && s.oralwear >= 20) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  'And my jaws can’t take it anymore. They’re still cramping from pain after last time I had a fucking cock in my throat.',
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Besides, my throat is still too sore.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Besides, my throat is still aching from last time… It needs to rest.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'Anyways, my jaws and my throat are still sore since last time I did oral. This mouth is off limits for now.',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotoanal === true && s.analwear >= 20) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('And besides, you really think I’d let ');
                if (s.cock <= 1) {
                  text('you');
                } else {
                  text('that huge thing');
                }
                text(' inside my ass? It’s still hurting since last time I had something in there.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Besides, my ass is still too sore, so it’s off limits!');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Besides, my ass is off limits! It’s too fucking sore to take anything right now…');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'By the way, my anus is still burning like hell since last time I had something in there… It’s off limits.',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.analwear <= 19 && s.likesadist <= 49 && s.cock >= 3 && s.gotoanal === true && s.traitsize <= 4) {
            html('<br><br>');
            if (s.descroll === 1) {
              text(' ');
              show(s.girlname, '$girlname');
              text(' shakes her head even more when her eyes land on the massive bulge between your legs.');
            }
            text(' ');
            if (s.descroll === 2) {
              text(' ');
              show(s.girlname, '$girlname');
              text(
                ' confirms another contributing factor to her refusal when her eyes land on the huge bulge between your legs:',
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text(' ');
              show(s.girlnames, '$girlnames');
              text(' is further strengthened in her refusal by the grotesque member you have between your legs.');
            }
            text(' ');
            if (s.descroll === 4) {
              text(' ');
              show(s.girlnames, '$girlnames');
              text(
                ' eyes fill up with another bout of resentment as they land on the growing bulge between your legs.',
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
              if (s.analxp <= 5) {
                text(' ');
                if (s.descroll4 === 1) {
                  text("You'd really think that fucking thing would fit inside me? Are you serious?");
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text('I never could imagine that massive cock of yours splitting through my buttocks anyways.');
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text('Besides, that thing you got there. It will never fit inside my ass.');
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text(
                    "And I'm not sure that… schlong of yours would ever fit inside me. I wouldn’t like to feel the pain of it tryin'!",
                  );
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text("And that thing you got there. It will never fit! You can't be serious?");
                }
                text(' ');
              }
              text(' ');
              if (s.analxp >= 6) {
                text(' ');
                if (s.descroll4 === 1) {
                  text(
                    "And I don’t want that huge shaft inside me again. It's like getting rammed by a speeding train!",
                  );
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text(
                    "Besides, that huge cock of yours… I've tasted it in my ass before, and I'm not really interested in getting it inside me again.",
                  );
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text("I'm still scared of that huge log of yours. Please, I don’t want it inside me.");
                }
                text(' ');
                if (s.descroll4 === 4) {
                  if (s.girlid === 1) {
                    text(
                      "And please, that shaft of yours, it's the biggest I've ever seen on a living person. It's as big as the erotic statues inside my old master's timber mansion!",
                    );
                  } else {
                    text('And besides, I don’t want that big, terrible thing inside me again.');
                  }
                }
                text(' ');
                if (s.descroll4 === 5) {
                  if (s.girlid === 2) {
                    text(
                      "And to be honest, that cock of yours is crazy. I've seen members like that on animals when I lived in the jungles, but never on a guy before!",
                    );
                  } else {
                    text(
                      'Besides, that shaft of yours still terrifies me. I don’t want it inside me again. It will hurt me and I don’t want to bleed!',
                    );
                  }
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          s.arousal -= 3;
          text(' ');
          s.masterlove -= 2;
          text(' ');
          s.humiliation += 1;
          text(' ');
          s.scarefactor += 1;
          text(' ');
          if (s.sadisuggest === true) {
            s.scarefactor += 1;
          }
          text(' ');
        }
        text(' ');
        if (s.arousal >= 3) {
          text(' ');
          if (s.normsuggest === true) {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                "The girl laughs at you, dancing emotionally in the pleasurable atmosphere you've created with your seduction so far. However, she's still reluctant to ",
              );
              if (s.gotooral === false) {
                text('let you taste her body');
              } else {
                text('satisfy you orally');
              }
              text(', at least for now.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                "The girl smiles, as she's really carried away by the pleasantness you've created. Despite this, she's still unwilling to agree to your proposal.",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "Despite a refreshing air of arousal, you fail to get the girl where you want her. She's still not willing to take this further, at least not for now.",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("You're unable to persuade the girl, despite her obvious arousal.");
            }
            html('<br><br>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll === 1) {
                text('(Haha) No, not now. Let’s continue kissing for a while, okay?');
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  'Hehe, I… I don’t think I’m ready just yet. This other thing we’re doing is probably how far I want to go today, okay?',
                );
              }
              text(' ');
              if (s.descroll === 3) {
                text('No, I’m not ready, I just want to take it easy right now, okay?');
              }
              text(' ');
              if (s.descroll === 4) {
                text(
                  "Can’t we just take it slow? I don’t feel very well today… I think I’ve caught something. It's so nice just cuddling.",
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.normsuggest === false) {
            text(' ');
            s.arousal -= 2;
            text(' ');
            s.masterlove -= 1;
            text(' ');
            if (s.descroll2 === 1) {
              text(
                'Your demeaning words startle the girl, who shakes her head violently in response. She looks at you with a provocative glare that challenges your choice of approach: ',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("Your approach is not well-received by the girl, who's turned off by your demeaning words.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'The girl looks scornfully at you. Your approach receives the opposite effect; instead of an obedient ',
              );
              if (t.npc.title === 10) {
                text('wife');
              } else {
                text('slave');
              }
              text(' who sticks her butt out, a stirred');
              if (s.age <= 19) {
                text(' teenager');
              } else {
                text(' woman');
              }
              text(' yells out in anger:');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Your commanding words are not well-received. The girl shakes her head and utters:');
            }
            html('<br><br>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll === 1) {
                text('What… What are you trying to do? Don’t speak to me like that!');
              }
              text(' ');
              if (s.descroll === 2) {
                text('You really know how to spoil a good act! Never speak to me like that again, please! ');
              }
              text(' ');
              if (s.descroll === 3) {
                text('That’s very disrespectful! How rude… I refuse! ');
                t.def = true;
                text(' ');
              }
              text(' ');
              if (s.descroll === 4) {
                text("That’s really rude, speaking like that. I refuse! You're awful!");
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.normsuggest === true) {
            text(' ');
            if (s.gotopussy === true && s.pussywear >= 20) {
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll2 === 1) {
                  text('And I’m actually still too sore down there do be in the mood for that type of sex… okay?');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text('And besides, my snatch is still hurting a bit since we fucked last time…');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text('Besides, my pussy is still really numb. I think it needs to rest.');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text('Besides, I’m still really sore down there so… I think I’ll pass because of that too.');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.gotooral === true && s.oralwear >= 20) {
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll2 === 1) {
                  text(
                    'Besides, my jaws are like… cramping all the time so I really don’t think I could hold them open for very long.',
                  );
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text(
                    'And my throat is still too sore. It’s like something’s swollen down at the base of my tongue. ',
                  );
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text(
                    'And I really don’t think I could hold my jaws open for that long. They’re still numb from last time I had a cock in my mouth.',
                  );
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text(
                    'Besides, it’s like this lump in my throat. And it hurts. I think I’ve done oral too much lately.',
                  );
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.gotoanal === true && s.analwear >= 20) {
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll2 === 1) {
                  text('And besides, my ass is still burning, I’ve had too much anal sex lately. ');
                  if (s.cock >= 3) {
                    text(
                      'Just trying to press that huge boner of yours between my buttocks again would probably kill me!',
                    );
                    if (s.traitsize >= 5) {
                      text(' Hehe… Even if I… appreciate a large shaft…');
                    }
                  }
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text("Besides, my ass is way too sore… I'm gonna let it rest couple of days. ");
                  if (s.traitsize >= 5 && s.cock >= 3) {
                    text('That… juicy monster you got between your legs is rocking my world a bit too much.');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text('Besides, my ass is still burning like hell. I’m really sore since last time we did anal…');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text('You’ve already fucked me too rough anyway, my ass is still sore… ');
                  if (s.cock >= 3) {
                    text('And that monster you have between your legs has hurt me enough! ');
                    if (s.traitsize >= 5) {
                      text('Even if I… Appreciate its size… (Awkward smile)');
                    }
                    text(' ');
                  }
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.analwear <= 19 && s.likesadist <= 49 && s.cock >= 3 && s.gotoanal === true) {
              html('<br><br>');
              if (s.descroll === 1) {
                text('A couple of seconds later, ');
                show(s.girlname, '$girlname');
                text(' reveals another factor involved in her rejection.');
              }
              text(' ');
              if (s.descroll === 2) {
                show(s.girlname, '$girlname');
                text(
                  ' then takes a short glance at your pants, which are holding, but certainly not hiding, a massive penis that could scare even the hardiest ',
                );
                if (t.npc.title === 10) {
                  text('wife');
                } else {
                  text('sex slave');
                }
                text('.');
              }
              text(' ');
              if (s.descroll === 3) {
                show(s.girlname, '$girlname');
                text(' quickly reveals another factor in her rejection as she stares down at your groin.');
              }
              text(' ');
              if (s.descroll === 4) {
                show(s.girlname, '$girlname');
                text(' looks down at your pants and reveals another contributing factor to her refusal: ');
              }
              html('<br><br>');
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.analxp <= 5) {
                  text(' ');
                  if (s.descroll4 === 1) {
                    text(
                      "And to be honest, that thing between your legs. It won't fit inside my ass. I can guarantee you that. ",
                    );
                    if (s.age <= 18) {
                      text("I'm too young, and too tight.");
                    }
                  }
                  text(' ');
                  if (s.descroll4 === 2) {
                    text('And do you honestly think that huge log will fit inside me? Nah, don’t think so.');
                  }
                  text(' ');
                  if (s.descroll4 === 3) {
                    text(' ');
                    if (s.girlid === 1 && s.masterlove >= 10) {
                      text(
                        'I knew a girl who worked with me at the Timberlord’s mansion, before I came here. She once took a cock like that during a party. She couldn’t stand for days afterwards. I don’t wanna share her fate, please!',
                      );
                    } else {
                      text('And besides, that huge member of yours… I could never fit that inside me.');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.descroll4 === 4) {
                    if (s.girlid === 2) {
                      text(
                        "I'm feeling rather horny, but fucking a cock like that, in my ass… Nah, would be like to have a terrarim's boner up my butt!",
                      );
                    } else {
                      text('I like where this is going, ');
                      if (s.masterlove <= 9 || s.scarefactor >= 2) {
                        text('if you promise to behave this time,');
                      }
                      text(" but taking that up my ass. No, I think it's impossible.");
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.descroll4 === 5) {
                    if (s.girlid === 4 && s.analxp <= 9 && s.masterlove >= 15) {
                      text(
                        "Please, I'm in debt to you for getting saved from those rapist freebooters, but you're asking too much, okay? That thing won't fit inside me.",
                      );
                    } else {
                      text('And I honestly don’t think I could ever fit that thing inside me. ');
                      if (s.body <= 1) {
                        text("I'm really, really small, and you're too big for me.");
                      }
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.analxp >= 6) {
                  text(' ');
                  if (s.descroll4 === 1) {
                    if (s.masterlove >= 10) {
                      text(
                        "I'm really horny right now, but I think that thing would rip me open. I can't take it. Not in my ass!",
                      );
                    } else {
                      text(
                        "Besides, you've hurt me enough. I'm not taking that monster inside me… You'd probably have to call a doctor after we're done.",
                      );
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.descroll4 === 2) {
                    text('And the thought of having to take that thing in my ass again… No… No fucking way.');
                  }
                  text(' ');
                  if (s.descroll4 === 3) {
                    text(' ');
                    if (s.girlid === 1) {
                      text(
                        "And that thing between your legs. Please, sir, it reminds me more of the logs that made up the walls at my previous master's mansion. I can't take it in my ass again.",
                      );
                    } else {
                      text("And that cock of yours… It creeps me out. It gives me the chills. It's so… unnatural…");
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.descroll4 === 4) {
                    if (s.girlid === 2) {
                      text(
                        'One of my adventure pals actually had a boyfriend with a thing like that. She could never sit down properly.',
                      );
                    } else {
                      text(
                        "Besides, It still freaks me out thinking about that massive cock of yours inside my ass. I've had enough of it for now.",
                      );
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.descroll4 === 5) {
                    text('x');
                    if (s.girlid === 4 && s.analxp <= 9) {
                      text(
                        'One of those freebooters you rescued me from raped me once. In the ass. He had a thing that was twice that size. But it still hurt. Please, I don’t wanna rupture my ass again, okay?',
                      );
                    } else {
                      text(
                        "And I've had enough of that huge cock of yours. It hurt like hell when you have it inside my ass, okay?",
                      );
                    }
                    text(' ');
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
        }
        text(' ');
      }
      text('  ');
      if (s.willpower >= 40 && s.willpower <= 79) {
        text('  ');
        if (s.arousal <= 2) {
          text(' ');
          if (s.normsuggest === true) {
            text(' ');
            s.descroll2 = random(1, 4);
            text(' ');
            if (s.masterlove >= 50) {
              s.descroll2 -= 1;
            }
            text(' ');
            if (s.descroll2 >= 2) {
              t.def = true;
            }
            text(' ');
            if (s.descroll2 <= 1) {
              text(' The girl is not interested. She looks at you with ');
              if (s.masterlove >= 10 && s.willpower <= 59) {
                text('indifference');
              } else {
                text('defiance');
                t.def = true;
              }
              html(' and says: <br><br>');
              if (t.catanal !== true) {
                text(' ');
                if (s.descroll === 1) {
                  text(' ');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(' <em>I don’t know… Nah, I think I’ll pass.</em>');
                }
                text('  ');
                if (s.descroll === 2) {
                  text(' ');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(' <em>No... I’m not interested in sex right now, okay?</em>');
                }
                text(' ');
                if (s.descroll === 3) {
                  text(' ');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(' <em>Nope. I’m not interested, okay?</em>');
                }
                text(' ');
                if (s.descroll === 4) {
                  text(' ');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(' <em>Please, don’t bother. I’m not interested!</em>');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text(
                    ' No. That isn’t sex – it’s physical abuse. I’m sure you can find plenty of whores and brain-addled slaves in the city who would disagree with me. If that’s what you want, go try one of them.',
                  );
                }
                text(' ');
                if (s.descroll === 2) {
                  text(
                    ' Maybe someday you can explain this fascination most men seem to have with the lower portion of the female digestive tract. Until then, how about you use my vagina instead? It’s been engineered by natural selection to deliver precisely the results you are looking for...',
                  );
                }
                text(' ');
                if (s.descroll === 3) {
                  text(
                    ' There is no such thing as ‘anal sex.’ It’s a form of abuse, and as such is beyond what I am willing to tolerate under our agreement. Try again.',
                  );
                }
                text(' ');
                if (s.descroll === 4) {
                  text(
                    ' I take it from your enthusiasm for this particular type of abuse you’ve never provided medical treatment for some who has suffered from a prolapse following anal penetration? I didn’t think so… Pick something else if you want to have sex with me.',
                  );
                }
                text(' ');
                if (s.descroll === 5) {
                  text(
                    ' Honestly, I have no idea why that sounds like fun, even to you… Anyway, it isn’t happening with me. I’m sure you can find a whore somewhere in the city who will agree to it for a few coins. Go pester her, instead.',
                  );
                }
                text(' ');
                if (s.descroll === 6) {
                  text(' If that’s what you want, go find a whore – because you’re not doing it with me.');
                }
                text('  ');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(' ');
              show(s.girlnames, '$girlnames');
              html(' not interested in having sex with you right now. <br><br>');
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.catanal !== true) {
                  text(' ');
                  if (s.descroll === 1) {
                    text("Nah… I think I'll pass.");
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text("That's not gonna happen, okay?");
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text('Nope, pass. Okay? Just let me continue with my chores.');
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text("Sorry, but that's a no. Got other stuff to do.");
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      ' No. That isn’t sex – it’s physical abuse. I’m sure you can find plenty of whores and brain-addled slaves in the city who would disagree with me. If that’s what you want, go try one of them.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text(
                      ' Maybe someday you can explain this fascination most men seem to have with the lower portion of the female digestive tract. Until then, how about you use my vagina instead? It’s been engineered by natural selection to deliver precisely the results you are looking for...',
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text(
                      ' There is no such thing as ‘anal sex.’ It’s a form of abuse, and as such is beyond what I am willing to tolerate under our agreement. Try again.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text(
                      ' I take it from your enthusiasm for this particular type of abuse you’ve never provided medical treatment for some who has suffered from a prolapse following anal penetration? I didn’t think so… Pick something else if you want to have sex with me.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 5) {
                    text(
                      ' Honestly, I have no idea why that sounds like fun, even to you… Anyway, it isn’t happening with me. I’m sure you can find a whore somewhere in the city who will agree to it for a few coins. Go pester her, instead.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 6) {
                    text(' If that’s what you want, go find a whore – because you’re not doing it with me.');
                  }
                  text('  ');
                }
                text(' ');
              });
              text(' ');
              t.def = true;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              html(
                " You fail to rouse the girl's interest in having sex with you. She's impervious to your proposal and responds after a moment of awkward silence: <br>" +
                  '<br>',
              );
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.catanal !== true) {
                  text(' ');
                  if (s.descroll === 1) {
                    text("I'm sorry to let you down. But it's a no!");
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text("I'll pass, okay. I'm feeling ill anyway.");
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text('No. Not interested. I have other stuff to do, okay?');
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text("Sorry to disappoint you, but that's a no.");
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      ' No. That isn’t sex – it’s physical abuse. I’m sure you can find plenty of whores and brain-addled slaves in the city who would disagree with me. If that’s what you want, go try one of them.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text(
                      ' Maybe someday you can explain this fascination most men seem to have with the lower portion of the female digestive tract. Until then, how about you use my vagina instead? It’s been engineered by natural selection to deliver precisely the results you are looking for...',
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text(
                      ' There is no such thing as ‘anal sex.’ It’s a form of abuse, and as such is beyond what I am willing to tolerate under our agreement. Try again.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text(
                      ' I take it from your enthusiasm for this particular type of abuse you’ve never provided medical treatment for some who has suffered from a prolapse following anal penetration? I didn’t think so… Pick something else if you want to have sex with me.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 5) {
                    text(
                      ' Honestly, I have no idea why that sounds like fun, even to you… Anyway, it isn’t happening with me. I’m sure you can find a whore somewhere in the city who will agree to it for a few coins. Go pester her, instead.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 6) {
                    text(' If that’s what you want, go find a whore – because you’re not doing it with me.');
                  }
                  text('  ');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(" There's no sign that ");
              show(s.girlnames, '$girlnames');
              text(' interested in ');
              if (s.gotooral) {
                text('performing a blowjob');
              } else {
                text('having sex with you');
              }
              html(
                ", and her short response tells you that she's not feeling any real affection toward her master. <br>" +
                  '<br>',
              );
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.catanal !== true) {
                  text(' ');
                  if (s.descroll === 1) {
                    text('Sorry sir. No.');
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text("That's a no.");
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text('Hehe. No fucking way.');
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text('Not in the mood. Okay.');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      ' No. That isn’t sex – it’s physical abuse. I’m sure you can find plenty of whores and brain-addled slaves in the city who would disagree with me. If that’s what you want, go try one of them.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text(
                      ' Maybe someday you can explain this fascination most men seem to have with the lower portion of the female digestive tract. Until then, how about you use my vagina instead? It’s been engineered by natural selection to deliver precisely the results you are looking for...',
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text(
                      ' There is no such thing as ‘anal sex.’ It’s a form of abuse, and as such is beyond what I am willing to tolerate under our agreement. Try again.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text(
                      ' I take it from your enthusiasm for this particular type of abuse you’ve never provided medical treatment for some who has suffered from a prolapse following anal penetration? I didn’t think so… Pick something else if you want to have sex with me.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 5) {
                    text(
                      ' Honestly, I have no idea why that sounds like fun, even to you… Anyway, it isn’t happening with me. I’m sure you can find a whore somewhere in the city who will agree to it for a few coins. Go pester her, instead.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 6) {
                    text(' If that’s what you want, go find a whore – because you’re not doing it with me.');
                  }
                  text('  ');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (
              s.load >= 2 &&
              s.hastasted >= 1 &&
              s.likeoral <= 39 &&
              s.gotooral === true &&
              s.likesadist <= 49 &&
              s.hunger >= 10 &&
              s.descroll !== 4
            ) {
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll === 1) {
                  text('And just knowing about that massive load of yours is such a turn-off…');
                }
                text(' ');
                if (s.descroll === 2) {
                  text('And just the thought of having that huge load of yours all over me… no way.');
                }
                text(' ');
                if (s.descroll === 3) {
                  text(
                    'By the way, just thinking about the amounts of sticky, smelly goo that comes out from that sack of yours… eeew!',
                  );
                }
                text(' ');
                if (s.descroll === 4) {
                  text(
                    'By the way, I’m not really turned on when thinking about that huge amount of jizm I know you can produce. ',
                  );
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.normsuggest === false) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Your attempt at dominating ');
              show(s.girlname, '$girlname');
              text(' sound a bit lame, and she responds with a scornful laugh.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('You fail to command ');
              show(s.girlname, '$girlname');
              text(' ');
              if (s.gotooral === true) {
                text('down between your legs');
              } else {
                text('to offer her body');
              }
              text(', and she responds in a mocking voice:');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Your attempt at dominating ');
              show(s.girlname, '$girlname');
              text(
                " fails miserably. She doesn't show the slightest notion of fear. Instead, she meets you with defiance, anger, and arrogant words:",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(" You're surprised by ");
              show(s.girlnames, '$girlnames');
              text(' bold counter-attack, filled with anger and mental fortitude:');
            }
            html('<br><br>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll === 1) {
                text('What the hell? Stop speaking to me like that! Please, just… just leave me alone, okay?');
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  'Haha, you’re pathetic! Don’t think you’ll succeed in dominating me! I’m not the scared little girl you want me to be. Fucking understand that. ',
                );
                t.def = true;
                text(' ');
              }
              text('  ');
              if (s.descroll === 3) {
                text('You don’t know who you’re dealing with! Fuck off! ');
                t.def = true;
                text(' ');
              }
              text('  ');
              if (s.descroll === 4) {
                text('Haha, never! And stop speaking to me like that, asshole! ');
                t.def = true;
                text(' ');
              }
              text('    ');
            });
            text(' ');
            s.arousal -= 3;
            text(' ');
            s.masterlove -= 2;
            text(' ');
            s.humiliation += 1;
            text(' ');
            s.scarefactor += 1;
            text(' ');
            if (s.sadisuggest === true) {
              s.scarefactor += 1;
              s.masterlove -= 1;
            }
            text(' ');
          }
          text('   ');
        }
        text(' ');
        if (s.arousal >= 3) {
          text(' ');
          if (s.normsuggest === true) {
            text(' ');
            if (s.descroll2 === 1) {
              text('The girl laughs playfully and moves away from you.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              show(s.girlname, '$girlname');
              text(" fights a flurry of emotions. She's aroused, but not quite ready to ");
              if (s.gotooral === false) {
                text('involve herself in sexual intercourse');
              } else {
                text('go down on you');
              }
              text(' right now.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Your words sound lame and unerotic. The girl utters, despite her arousal:');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Instead of getting ');
              if (s.gotooral === true) {
                show(s.girlnames, '$girlnames');
                text(' mouth ready to take your cock');
              }
              if (s.gotoanal === true) {
                text('access to ');
                show(s.girlnames, '$girlnames');
                text(' ass');
              }
              if (s.gotopussy === true) {
                show(s.girlname, '$girlname');
                text(' to spread her legs for you');
              }
              text(", your words turn her off, as they're too misplaced and lame.");
            }
            html('<br><br>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll === 1) {
                text('(Laughter) Haha, no, you have to wait, mister! This body is not ready!');
              }
              text(' ');
              if (s.descroll === 2) {
                text('I’m not in the mood, okay? Can’t we just continue with what we just did?');
              }
              text(' ');
              if (s.descroll === 3) {
                text('Hey, hold your horses, mister! I’m the one calling the shots here, okay?');
              }
              text(' ');
              if (s.descroll === 4) {
                text('Haha, no sir! That’ll have to wait! (Cocky smile)');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.normsuggest === false) {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                "Your words shatter the passion you've succeeded in obtaining earlier, as they came out both lame and too weak to affect ",
              );
              show(s.girlnames, '$girlnames');
              text(' adamant willpower. ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              show(s.girlname, '$girlname');
              text(
                ' faces your commanding words with a surprisingly strong rejection. She moves away from you and yells out:',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'You stutter while exclaiming your last syllables and fail to produce that extra push needed to break through ',
              );
              show(s.girlnames, '$girlnames');
              text(' willpower.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                "The girl confronts your dominant command with anger instead of the obedience you hoped she'd display. ",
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
              if (s.descroll === 1) {
                text('Hey, what the fuck? I won’t give in to that shit. I refuse!');
              }
              text(' ');
              if (s.descroll === 2) {
                text('Haha, dream on ');
                if (s.masterlove <= 19) {
                  text('loser');
                  t.def = true;
                } else {
                  text('sir');
                }
                text('! With that attitude, you’re not getting anywhere with this girl!');
              }
              text(' ');
              if (s.descroll === 3) {
                text('Hey, why the fucking attitude? I refuse to do anything if you speak to me like that! ');
                t.def = true;
                text(' ');
              }
              text(' ');
              if (s.descroll === 4) {
                text('Don’t think that pathetic play you’re doing will turn me on! No fucking way! ');
                t.def = true;
                text(' ');
              }
              text(' ');
            });
            text(' ');
            s.arousal -= 2;
            text(' ');
            s.scarefactor += 1;
            text(' ');
            s.masterlove -= 2;
            text(' ');
            s.happiness -= 1;
            text(' ');
            if (s.sadisuggest === true) {
              s.scarefactor += 1;
              s.masterlove -= 1;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.normsuggest === true) {
          text(' ');
          if (s.gotopussy === true && s.pussywear >= 20) {
            html('<br><br>');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('Besides, I’m way too sore to even let you touch my pussy!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('And besides, I’ve had too much cock down there for a couple of days anyway so...');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'Besides, my snatch is still burning. It’s way too sore so I don’t want anyone down there right now.',
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('And right now my pussy is way too sore. It needs to rest for a couple of days…');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotooral === true && s.oralwear >= 20) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('Besides, my jaws are like… locked together and still aching. I’ve had too much oral.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('And my throat is still too sore. I won’t allow anything down there right now.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('And besides, my throat is still really fucking sore since last time I took a cock down there.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'Besides, it’s like a lump in my throat, way down, at the base of my tongue. It hurts when I press it. My throat needs to rest!',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotoanal === true && s.analwear >= 20) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('And besides, my ass is still burning after last time you fucked me.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "Besides, my ass feels like it's on fire. You’ve fucked it enough for a couple of days. So right now, it's off-limits!",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('By the way, my ass is too sore anyways. I’ll pass because of that too.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Besides, my anus is like… on fucking fire. It needs to rest for a couple of days.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.analwear <= 19 && s.likesadist <= 49 && s.cock >= 3 && s.gotoanal === true) {
            html('<br><br>');
            if (s.descroll === 1) {
              show(s.girlnames, '$girlnames');
              text(' cockiness adds further strength to her rejection when she gazes at your groin and says:');
            }
            text(' ');
            if (s.descroll === 2) {
              text('A second later, ');
              show(s.girlnames, '$girlnames');
              text(' eyes land on the massive bulge between your legs.');
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                "After another tirade of dismissive words, you understand that your massive cock hasn't made it any easier to get inside ",
              );
              show(s.girlnames, '$girlnames');
              text(' butt:');
            }
            text(' ');
            if (s.descroll === 4) {
              text('With a dismissive laugh, ');
              show(s.girlname, '$girlname');
              text(' adds further weight to her rejection by commenting on the large bulge between your legs:');
            }
            html('<br><br>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.analxp <= 5) {
                text(' ');
                if (s.descroll4 === 1) {
                  text("And I've decided – I'm never taking that huge thing in my ass. Never! It just won't fit! ");
                  if (s.likeanal <= 9) {
                    text('And I hate anal sex!');
                  }
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text("Besides, that enormous thing you got dangling there. It's coming nowhere near my butt!");
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text(
                    "Besides, taking that pole you got there between your legs… Haha, that's not gonna happen. You'll have to knock me unconscious and tie me up first!",
                  );
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text('And having that huge pole of yours inside my');
                  if (s.body <= 2) {
                    text(' tight');
                  }
                  text(' hiney? No way, mister!');
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text(
                    "And besides, I'm not letting that huge thing of yours inside my butt. Just the thought of it… Ugh…",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.analxp >= 6) {
                text(' ');
                if (s.descroll4 === 1) {
                  text(
                    "Besides, I don’t wanna get rammed by that huge pole one more time. I'm still havin' nightmares.",
                  );
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text('Besides, getting rammed by that huge cock of yours again? No way!');
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text("And I'll never, ever let you push that huge cock inside my ass again. No fucking way!");
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text("You really think I'll let that fucking monster that's between your legs inside me again?");
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text(
                    "By the way, I don’t wanna end up at the doctor! I'm still having fucking nightmares about that huge cock of yours!",
                  );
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
      }
      text(' ');
      if (s.willpower >= 80) {
        text('  ');
        if (s.arousal <= 2) {
          text(' ');
          if (s.normsuggest === true) {
            text(' ');
            show(s.girlname, '$girlname');
            text(
              ' refuses to have sex with you. She is very determined on that point and is impossible to persuade with words. ',
            );
            t.def = true;
            html('<br><br>');
            if (s.descroll === 1) {
              text(' ');
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (s.girlid !== 2 || s.masterlove >= 40) {
                  text('Haha, no way! Go jerk off or something if you can’t keep it in your pants. ');
                  t.def = true;
                  text(' ');
                } else {
                  text(
                    "Haha, not gonna happen. Normally I'd punch a guy for asking such a thing but I'll let you off the hook this time.",
                  );
                }
              });
            }
            text('  ');
            if (s.descroll === 2) {
              text(' ');
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>No. I’m not interested right now. Just somethin’ you’re gonna have to deal with. </em>');
            }
            text(' ');
            if (s.descroll === 3) {
              text(' ');
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (s.girlid !== 2) {
                  text('Haha, no fucking way! I have other stuff to do.');
                } else {
                  text(
                    "No. And don’t fucking ask me again. If I'd ever wanna do stuff like that, I'll come to you, okay?",
                  );
                }
              });
            }
            text(' ');
            if (s.descroll === 4) {
              text(' ');
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>No way. I’m just gonna take it easy right now, okay? Don’t bother me anymore.</em>');
            }
            text('  ');
          }
          text(' ');
          if (s.normsuggest === false) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Your words fail to affect ');
              show(s.girlname, '$girlname');
              text(", who's defying them like a rock hit by ocean waves. ");
            }
            text(' ');
            if (s.descroll2 === 2) {
              show(s.girlnames, '$girlnames');
              text(' willpower is unwavering, and she looks at you with a combination of defiance and pity. ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              show(s.girlnames, '$girlnames');
              text(' unwavering resolution surprises you. She turns stiff, backs away, and yells out in anger:');
            }
            text(' ');
            if (s.descroll2 === 4) {
              show(s.girlname, '$girlname');
              text(
                " breaks out in a scornful laugh and looks at you with resentment. The girl's response brings more power to the situation than what your resolute words did, effectively ending all chances of getting her where you want right now:",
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
              if (s.descroll === 1) {
                text("Haha, fuck you! This conversation is over. Go buy yourself a whore at Furry's instead!");
              }
              text(' ');
              if (s.descroll === 2) {
                text('What are you trying to pull? Don’t think I’m afraid of you, you’re just ');
                if (s.masterage >= 46) {
                  text('an old man');
                } else {
                  text('a perv');
                }
                text(' who can’t get laid. Fuck you!');
              }
              text('  ');
              if (s.descroll === 3) {
                text(
                  'Okay… Haha, I understand you like to boss girls around. But this girl will fucking pick your eyes out if you try anything! Got it?',
                );
              }
              text('  ');
              if (s.descroll === 4) {
                text('Haha, you’re such a perv. Get outta my face, asshole!');
              }
              text('   ');
              t.def = true;
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.domsuggest === true || s.sadisuggest === true) {
            s.masterlove -= 3;
            s.scarefactor += 2;
          }
          text(' ');
          if (s.sadisuggest === true) {
            s.scarefactor += 1;
            s.humiliation += 2;
          }
          text(' ');
          if (s.gotoanal) {
            s.noanalday = true;
          }
          text('  ');
          if (s.gotooral) {
            s.nooralday = true;
          }
          text('  ');
          if (s.gotopussy) {
            s.nopussyday = true;
          }
          text('  ');
          s.event3b = true;
          text(' ');
        }
        text(' ');
        if (s.arousal >= 3) {
          text(' ');
          if (s.normsuggest === true) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Despite your respectful proposal, to an obviously aroused woman, ');
              show(s.girlname, '$girlname');
              text(' displays an overly-feministic waspishness. She refuses to let you take the lead on this.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("It's obvious that ");
              show(s.girlname, '$girlname');
              text(
                " can't handle when a man tries to command her. Despite her yearning for sexual gratification, she refuses out of pure stubbornness.",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Was it something you said? Is ');
              show(s.girlname, '$girlname');
              text(' in a difficult period right now? Whatever it is, she refuses to let you take the lead on this.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              show(s.girlname, '$girlname');
              text(" doesn't like it when a man takes the lead on her. She refuses out of sheer stubbornness. ");
            }
            html('<br><br>');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll === 1) {
                text('Hey, hey, take it easy for fuck’s sake. That’s out of the question!');
              }
              text(' ');
              if (s.descroll === 2) {
                text('Hey, hush, hush! You’ll notice when I’m ready. This is not the time, so take a step back, okay?');
              }
              text(' ');
              if (s.descroll === 3) {
                text('Haha, no… I’ll agree when and if I become ready, okay. ');
              }
              text(' ');
              if (s.descroll === 4) {
                text('That’s all you ever think about? Take it easy! I’m not fucking ready, okay? ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.normsuggest === false) {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                "The girl's willpower is way too powerful to be affected by your words, and she doesn't even show the slightest sign of fear. ",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Your words are not powerful enough to get ');
              show(s.girlname, '$girlname');
              text(' where you want. In fact, they only achieve to anger her.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "You fail to get the girl where you want her. She's neither scared nor submissively aroused by your words and utter her aversion with a voice that is at least as powerful as yours: ",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                'Your words have shattered the pleasant energy surrounding the two of you, instead of scaring the girl into submission that you hoped they would. Her willpower is too robust to affect, and you get the opposite of what you wanted. ',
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
              if (s.descroll === 1) {
                text('Hey, you’re not going anywhere with that fucking attitude! Get your hands off me!');
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  'You’re pathetic! You make me laugh… Such a sad little boy… Who can’t get girls in any other way than scaring them! Haha!',
                );
              }
              text(' ');
              if (s.descroll === 3) {
                text('What the hell? Fuck off! I won’t let you speak to me like that!');
              }
              text(' ');
              if (s.descroll === 4) {
                text('What are you trying to pull? You’re really awkward! You’re not touching this body, you hear?');
              }
              text(' ');
            });
            text(' ');
            s.arousal -= 2;
            text(' ');
            s.scarefactor += 1;
            text(' ');
            s.masterlove -= 3;
            text(' ');
            if (s.gotoanal) {
              s.noanalday = true;
            }
            text('  ');
            if (s.gotooral) {
              s.nooralday = true;
            }
            text('  ');
            if (s.gotopussy) {
              s.nopussyday = true;
            }
            text(' ');
            s.event3b = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.normsuggest === true) {
          text(' ');
          if (s.gotopussy === true && s.pussywear >= 20) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  'Besides, my snatch is off limits. It’s too sore and will be available when I choose to make it so.',
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'Besides, my snatch still hurts. It’s too sore, and you’re not touching it! Unless you want me to gauge your eyes!',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('In either way, you’re not touching my pussy, it’s still too sore.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'Besides, I’m still really, fucking sore down there, so it’s totally off-limits. Unless you want your eyes scratched out.',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotooral === true && s.oralwear >= 20) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  'Besides, I don’t want anything past my lips if it’s not "sweet". Cause my jaws are still aching like hell after last time I had a cock in my throat.',
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'Besides, my throat still fucking hurts. I’m way too sore to have anything down there that’s not food.',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('And besides, I’ve had enough cock down there for now. I’ still very sore.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('And besides, I have this painful fucking lump in my throat. It needs to rest!');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.gotoanal === true && s.analwear >= 20) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('And besides, my ass is still hurting like hell since last time. It’s off-limits!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Besides, my ass is still way too fucking sore…');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'And besides, my anus is still shining red and hurting like hell. Nothing’s going in there for a very long time.',
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'Besides, my ass is still really sore. You’re not going anywhere near it with that cock of yours.',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.analwear <= 19 && s.likesadist <= 49 && s.cock >= 3 && s.gotoanal === true) {
            html('<br><br>');
            if (s.descroll === 1) {
              text('The huge thing dangling between your legs is not something that ');
              show(s.girlname, '$girlname');
              text(' would prefer in her ass right now anyway. ');
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                'And the thought of taking that monstrous thing between your legs up her ass isn’t something that helps persuading ',
              );
              show(s.girlname, '$girlname');
              text(' either! ');
            }
            text(' ');
            if (s.descroll === 3) {
              text("A second after she's exclaimed her rejection, ");
              show(s.girlname, '$girlname');
              text(
                ' looks down on the massive bulge between your legs. Her facial expression fills up with horror as she imagines the feeling of letting that monstrous thing cleave through her ',
              );
              if (s.body <= 2) {
                text('petite');
              }
              text(' buttocks. ');
            }
            text(' ');
            if (s.descroll === 4) {
              text('A couple of seconds later, ');
              show(s.girlnames, '$girlnames');
              text(
                ' unbreakable willpower expresses the first sign of fear, as she looks down at the impressive bulge between your legs, imagining the feeling of having that monster inside her. ',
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
              if (s.analxp <= 5) {
                text(' ');
                if (s.descroll4 === 1) {
                  text('And wow… I don’t… I don’t think your dick would fit inside me! Even if we tried.');
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text("Jeez… Do you really think I'd like that fucking beer can inside me? It's grotesque!");
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text('I don’t think your cock will fit, even if we tried…');
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text("Geez, I'd never agree to have that beer bottle in my butt. It's too big for me!");
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text("That shaft of yours is like a creature of its own. I don’t think it'll ever fit inside me.");
                }
                text(' ');
              }
              text(' ');
              if (s.analxp >= 6) {
                text(' ');
                if (s.descroll4 === 1) {
                  text("And that massive shaft inside me again? I'm surprised I've managed to actually take it.");
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text(
                    "I'm having nightmares about that huge cock you have there. It's incredible I've managed to take it without ripping my ass open. ",
                  );
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text('Your grotesque dick is still giving me nightmares, by the way. Fuck no!');
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text("If I take that huge shaft in my ass again, I think I'll break wide open! So fuck no!");
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text(
                    'And besides, that massive, grotesque unnatural thing you got there will probably crack me right open if I take it in my ass gain!',
                  );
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
      }
      text(' ');
      if (s.willpower >= 1 && s.willpower <= 29) {
        text(' ');
        if (s.arousal <= 2) {
          text(' ');
          if (s.normsuggest === true && s.skillroll >= 85) {
            t.inrefuse = true;
          }
          text(' ');
          if (s.normsuggest === false && s.skillroll >= 70) {
            t.inrefuse = true;
          }
          text(' ');
        }
        text(' ');
        if (s.arousal >= 3) {
          text(' ');
          if (s.normsuggest === true && s.skillroll >= 90) {
            t.inrefuse = true;
          }
          text(' ');
          if (s.normsuggest === false && s.skillroll >= 75) {
            t.inrefuse = true;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 30 && s.willpower <= 39) {
        text(' ');
        if (s.arousal <= 2) {
          text(' ');
          if (s.normsuggest === true && s.skillroll >= 75) {
            t.inrefuse = true;
          }
          text(' ');
          if (s.normsuggest === false && s.skillroll >= 50) {
            t.inrefuse = true;
          }
          text(' ');
        }
        text(' ');
        if (s.arousal >= 3) {
          text(' ');
          if (s.normsuggest === true && s.skillroll >= 80) {
            t.inrefuse = true;
          }
          text(' ');
          if (s.normsuggest === false && s.skillroll >= 60) {
            t.inrefuse = true;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 40 && s.willpower <= 79) {
        text(' ');
        if (s.arousal <= 2) {
          text(' ');
          if (s.normsuggest === true && s.skillroll >= 65) {
            t.inrefuse = true;
          }
          text(' ');
          if (s.normsuggest === false && s.skillroll >= 10) {
            t.inrefuse = true;
          }
          text(' ');
        }
        text(' ');
        if (s.arousal >= 3) {
          text(' ');
          if (s.normsuggest === true && s.skillroll >= 75) {
            t.inrefuse = true;
          }
          text(' ');
          if (s.normsuggest === false && s.skillroll >= 20) {
            t.inrefuse = true;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.inrefuse === true) {
        html('<br><br>');
        el('b', {}, () => {
          el('em', {}, () => {
            text(' ');
            if (s.gotooral === true) {
              text('Your words have completely turned off ');
              show(s.girlname, '$girlname');
              text(
                ' regarding oral sex, and you cannot make another persuasion attempt today involving that type of intercourse.',
              );
              s.nooralday = true;
            }
            text(' ');
            if (s.gotoanal === true) {
              text('Your failure has turned off ');
              show(s.girlname, '$girlname');
              text(
                ' completely regarding anal sex, and you cannot initiate another persuasion attempt involving that type of intercourse today.',
              );
              s.noanalday = true;
            }
            text(' ');
            if (s.gotopussy === true) {
              text('Your failure has turned ');
              show(s.girlname, '$girlname');
              text(
                " off, and you won't be able to make any more persuasion attempts regarding this type of sex today!",
              );
              s.nopussyday = true;
            }
            text(' ');
          });
        });
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.action1 === true) {
    text(' ');
    if (s.descroll2 === 1) {
      text(' You make another attempt at ');
      if (s.normsuggest === true) {
        text('persuading');
      } else {
        text('commanding');
      }
      text(' the girl:');
    }
    text(' ');
    if (s.descroll2 === 2) {
      text(' You try to ');
      if (s.normsuggest === true) {
        text('persuade');
      } else {
        text('command');
      }
      text(' ');
      show(s.girlname, '$girlname');
      text(' one more time:');
    }
    text(' ');
    if (s.descroll2 === 3) {
      text(' Hoping that resilience is the key to getting her more compliant, you make one more try: ');
    }
    text(' ');
    if (s.descroll2 === 4) {
      text(" You can't take no for an answer and try to ");
      if (s.normsuggest === true) {
        text('persuade');
      } else {
        text('command');
      }
      text(' the girl again:');
    }
    html('<br><br>');
    if (s.gotooral === true) {
      text(' ');
      if (s.normsuggest) {
        text(' ');
        if (s.descroll === 1) {
          html('<em>Come on, please! I can cum outside your mouth if you want?</em>');
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            '<em>' +
              'Please! You don’t have to swallow my cum... We’ll make it really nice for you too. I promise!</em>',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          html('<em>Oh come on, please! Be a sweet girl and make me happy now, okay?</em>');
        }
        text(' ');
        if (s.descroll === 4) {
          html('<em>Hmm, what if I’ll not bother you for a couple of days? No chores or anything.</em>');
        }
        text(' ');
      }
      text(' ');
      if (s.domsuggest) {
        text(' ');
        if (s.descroll === 1) {
          html(
            '<em>' +
              "A girl like you should know her place! And your place is down on your knees with my cock in your mouth. I'll give you one last chance!</em>",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          html('<em>Fuck you, open that mouth or you’ll be sorry!</em>');
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            '<em>' +
              "Don’t disobey me again! I’ll make you regret it. Open your fucking mouth and be thankful for the cum I’ll let you swallow when we're done!</em>",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          html(
            '<em>' +
              "You’ve just earned yourself a punishment, young lady. We’ll see what kind of punishment after I've gagged you with my hardon. Now get the fuck down on your knees!</em>",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.sadisuggest) {
        text(' ');
        if (s.descroll === 1) {
          html('<em>What the fuck? I’m fucking gonna thrash your throat for this. GET DOWN ON YOUR KNEES!</em>');
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            '<em>' +
              'Didn’t you hear me? I promise I’ll fuck you both anally and orally if you don’t get your little mouth around my shaft right now!</em>',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          el('em', {}, () => {
            text('What? Do I have to remind you that you’re ');
            if (t.npc.title === 10) {
              text('my wife who should do as her husband commands');
            } else {
              text('my slave');
            }
            text('? A cum bucket that’s supposed to open her mouth if I say so?');
          });
        }
        text(' ');
        if (s.descroll === 4) {
          el('em', {}, () => {
            text('I’m gonna whip your ass red after I’ve emptied my load down your throat, ');
            if (s.body <= 1) {
              text('young lady');
            } else {
              if (t.npc.title === 10) {
                text('dear wife');
              } else {
                text('slave');
              }
            }
            text('. Open up!');
          });
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.gotoanal === true) {
      text(' ');
      if (s.normsuggest) {
        text(' ');
        if (s.descroll === 1) {
          html(
            '<em>' +
              'But please… I’d be so happy if I could fuck that nice little ass of yours. I beg you! Come on!</em>',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          el('em', {}, () => {
            if (s.body === 1) {
              text(
                "I'll be really gentle. I know you're young and tight, so I'll adapt to your body completely, okay? You won't feel a moment of pain, I swear!",
              );
            } else {
              text("I'll take it really easy, okay? I promise you'll not regret it when we're finished!");
            }
            text('.');
          });
          text(' ');
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            '<em>' +
              'Now, be a really good servant and I’ll reward you. Just let me have sex with you… I’ll be really careful. I know it’s unnatural but I like anal sex and I worship your ass!</em>',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          html("<em>Oh come on, please? I’ll make it up to you. And I promise I'll be really gentle.</em>");
        }
        text(' ');
      }
      text(' ');
      if (s.domsuggest) {
        text(' ');
        if (s.descroll === 1) {
          html(
            '<em>' +
              'Your butt is mine to do with as I please. Bend over and be thankful I give you food in this household.</em>',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            '<em>' +
              'What? Defiance is punished in this household. It’s a very severe offence. Are you really sure you want to test ME?</em>',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            '<em>' +
              'I want to ass-fuck you and that’s what I’ll do. Bend over and stick that butt out or you’ll be really sorry.</em>',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          html(
            '<em>' +
              'Defiance doesn’t suit you. It will make you really unhappy and really tormented in the end. So, bend over or I’ll make you aware of how defiance feels like.</em>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.sadisuggest) {
        text(' ');
        if (s.descroll === 1) {
          html(
            '<em>' +
              'What the fuck? Ass-fucking is what I want and ass-fucking is what I’ll have. Bend over or I’ll lash your little body with my belt!</em>',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          el('em', {}, () => {
            text('You’re a ');
            if (t.npc.title === 10) {
              text('simple wife');
            } else {
              text('sex slave');
            }
            text(' and should behave like one. Do I need to spank you into obedience?');
          });
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            '<em>' +
              'I’ll think I’ll spank the disobedience out of you after this. But first, I’ll make your cute little ass really fucking sore! Bend over and spread your fucking legs!</em>',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          html(
            '<em>' +
              'Get your fucking tushy out and spread those buttocks really fucking good! Then you’ll thank your master for giving you a nice, big cock up your ass.</em>',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.gotopussy === true) {
      text(' ');
      if (s.normsuggest) {
        text(' ');
        if (s.descroll === 1) {
          html('<em>You know I could make this so pleasurable for you, right? Just let me try!</em>');
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            '<em>' +
              'I promise I’ll devote myself to your pleasure. I’ll make your entire body tingle from sexual sensations!</em>',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            '<em>' +
              "Come on, please. Do me a really nice favor, okay? This will make my day, and I'll promise you'll enjoy it too.</em>",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          el('em', {}, () => {
            if (s.body === 1) {
              text(
                "Come on, your young body is so divine and I'll be your friend for life if you let me taste it. Just a little, okay?",
              );
            } else {
              text(
                "I promise it'll be really pleasant for the both of you. I'll dedicate myself to you, I swear. You won't feel a moment of pain!",
              );
            }
          });
        }
        text(' ');
      }
      text(' ');
      if (s.domsuggest) {
        text(' ');
        if (s.descroll === 1) {
          html(
            '<em>' +
              'What? Are you defiant? I won’t elaborate on what’ll happen if you defy me again. Spread those legs. Last chance!</em>',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            '<em>' +
              'Disobedience will be punished. I’ll give you one last chance. Ready your pussy for your master right now.</em>',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          el('em', {}, () => {
            text('A ');
            if (t.npc.title === 10) {
              text('wife');
            } else {
              text('slave');
            }
            text(
              ' should know her place. Your place is with your legs wrapped around me, taking my cock deep inside your little snatch. Do you understand or do I have to be clearer with… other methods?',
            );
          });
        }
        text(' ');
        if (s.descroll === 4) {
          html(
            '<em>' +
              'If you continue to defy me, I might have to use the ropes and tie you down. You wouldn’t want that, would you?</em>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.sadisuggest) {
        text(' ');
        if (s.descroll === 1) {
          html(
            '<em>' +
              'What the fuck are you saying? Get your snatch open and ready for your master’s cock or you’ll be sorry!</em>',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          el('em', {}, () => {
            text('Don’t fucking defy me again or I’ll spank that pussy raw, ');
            if (t.npc.title === 10) {
              text('dear wife');
            } else {
              text('slave');
            }
            text('!');
          });
        }
        text(' ');
        if (s.descroll === 3) {
          el('em', {}, () => {
            text('A ');
            if (t.npc.title === 10) {
              text('little wife');
            } else {
              text('cum slave');
            }
            text(
              ' that’s defiant? Well, well, I think I’ll have to lash you after this. But first, you’re gonna spread those fucking legs and tell me how sorry you are each time I pound your pussy.',
            );
          });
        }
        text(' ');
        if (s.descroll === 4) {
          el('em', {}, () => {
            text('Get on your back and offer me your body. Now. You’re gonna be fucking sorry if you defy me again, ');
            if (t.npc.title === 10) {
              text('wife');
            } else {
              text('slave');
            }
            text('!');
          });
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action2 === true) {
    text(' ');
    s.chance -= 5;
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      if (s.normsuggest) {
        t.charm = true;
      }
      text(' ');
      if (s.domsuggest === true || s.sadisuggest === true) {
        t.mani = true;
      }
      text(' ');
      include('Fail');
      html('<br><br>');
      s.pic = 3;
      if (s.willpower >= 1 && s.willpower <= 39) {
        html('  The girl continues to be disobedient.  <br><br>');
        if (s.normsuggest) {
          text(' ');
          if (s.descroll === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('No… just listen to me! I don’t want to ');
              if (s.gotooral) {
                text('go down on');
              } else {
                text('have sex with');
              }
              text(' you! ');
              if (s.willpower <= 19) {
                text('Please, just accept that, ');
                show(s.callname, '$callname');
                text('.');
              }
            });
          }
          text('  ');
          if (s.descroll === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.age >= 19) {
                text('No, I refuse. Please… just accept that.');
              } else {
                text("No I don’t want to… It feels so wrong doing it with you. You're ");
                if (s.masterage <= 30) {
                  text('almost');
                }
                text(' old enough to be my father!');
              }
            });
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text("No… no, stop it. Please. I won't do it. ");
              if (s.age <= 19 && s.masterage >= 45 && s.masterlove <= 39) {
                text("You're too old for me anyway!");
              }
            });
          }
          text(' ');
          if (s.descroll === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I’m not in the mood, okay? You have to understand that!</em>');
          }
          text('  ');
        }
        text(' ');
        if (s.domsuggest) {
          text(' ');
          if (s.descroll === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Please, no! Stop scaring me like that. I won’t do it, okay! ');
              if (s.avIn_willpower <= 0 && s.avatars >= 2) {
                text('Why… Why don’t you try it with ');
                show(s.avIn_girlname, '$avIn_girlname');
                text(" instead? She won't disappoint you! ");
              }
              text(' ');
            });
          }
          text('  ');
          if (s.descroll === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I’m your servant, not a sex toy! You have to understand that!</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No! Please, stop it. Don’t speak to me like that.</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) I refuse. Please, stop speaking like that!</em>');
          }
          text('  ');
        }
        text(' ');
        if (s.sadisuggest) {
          text(' ');
          if (s.descroll === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) Why do you have to be so… mean? Please. I don’t want to, okay?</em>');
          }
          text('  ');
          if (s.descroll === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.body >= 2) {
                text('Stop speaking like that! I don’t want to! You… you must find help! You’re sick!');
              } else {
                text("No, please, you're scaring me! But I'll never do that. Not in a thousand years! Leave me alone!");
              }
            });
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Why are you trying to scare me? (Sobbing) I’m not interested! Please just stop!</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                '(Sobbing) You’re a horrible person. I will never agree to do that. Please… (sobbing), please just leave me alone!</em>',
            );
          }
          text('  ');
          s.scarefactor += 1;
          text(' ');
          s.masterlove -= 1;
          text(' ');
        }
        html('<br><br> You cannot persuade the girl right now. Try again later! ');
      }
      text('  ');
      if (s.willpower >= 40 && s.willpower <= 69) {
        html('  The girl refuses! She looks at you with defiance and says: <br><br>');
        if (s.normsuggest) {
          text(' ');
          if (s.descroll === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Please, stop trying, okay? I won’t change my mind!</em>');
          }
          text('  ');
          if (s.descroll === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I said no, please, just accept that. ');
              if (s.avIn_willpower <= 5 && s.avatars >= 2) {
                text('Go ask ');
                show(s.avIn_girlname, '$avIn_girlname');
                text(". She'll probably give you a more compliant answer.");
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Stop. I don’t feel like it right now, okay? ');
              if (s.masterage >= 46) {
                text('Besides, you’re an old man, and that just makes all this weird.');
              }
            });
          }
          text(' ');
          if (s.descroll === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I said no! So… just let me be, okay?</em>');
          }
          text('  ');
        }
        text(' ');
        if (s.domsuggest) {
          text(' ');
          if (s.descroll === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You don’t have to sound so rude! It won’t change my mind!</em>');
          }
          text('  ');
          if (s.descroll === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'You’re just creepy and disgusting when you sound like that. And it’s not gonna change my mind!</em>',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I said no! Stop bugging me! You can’t scare me into having sex with you!</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                '(Sigh) Please, just leave me alone, okay? You don’t have to show me who’s the boss around here, the answer is still no!</em>',
            );
          }
          text('  ');
          t.def = true;
          text(' ');
          s.masterlove -= 1;
          text(' ');
        }
        text(' ');
        if (s.sadisuggest) {
          text(' ');
          if (s.descroll === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Stop it! You’re a pervert! You’re disgusting!</em>');
          }
          text('  ');
          if (s.descroll === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Please, you don’t have to sound so fucking rude! The answer is still no!</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fuck! Just leave me alone, okay? You sound like such a perv!</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Ehm… the answer is still no. ');
              if (s.gotoanal === true || s.gotopussy === true) {
                text('You’re not getting inside my pants');
              } else {
                text(' I’ll never blow your cock');
              }
              text(' if you have that fucking attitude.');
            });
          }
          text(' ');
          t.def = true;
          text(' ');
          s.masterlove -= 1;
          text('  ');
        }
        html('<br><br> You cannot persuade ');
        show(s.girlname, '$girlname');
        text(' with words anymore! Right now, you’ve turned her off completely regarding ');
        if (s.gotoanal) {
          text('anal');
        }
        if (s.gotooral) {
          text('oral');
        }
        if (s.gotopussy) {
          text('vaginal');
        }
        text(' sex, making it impossible to coax her into that type of intercourse for the rest of the day! ');
        if (s.gotoanal) {
          s.noanalday = true;
        }
        text('  ');
        if (s.gotooral) {
          s.nooralday = true;
        }
        text('  ');
        if (s.gotopussy) {
          s.nopussyday = true;
        }
        text('  ');
        s.event3b = true;
        text(' ');
      }
      text(' ');
      if (s.willpower >= 70) {
        text('  ');
        show(s.girlname, '$girlname');
        html(' firmly refuses! She looks at you with a cocky, defiant expression and says: <br><br>');
        if (s.normsuggest) {
          text(' ');
          if (s.descroll === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('This is just pathetic! You can’t take no for an answer? ');
              if (s.avIn_willpower <= 5 && s.avatars >= 2) {
                text("I guess you're used to ");
                show(s.avIn_girlname, '$avIn_girlname');
                text(". She's compliant. Spend some quality time with her instead. I'm not interested.");
              }
              text(' ');
            });
          }
          text('  ');
          if (s.descroll === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Well, you’re someone who doesn’t understand women! No is the answer and that’s the answer you have to accept!</em>',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Haha, I said fucking no! Stop this pathetic show now, please!</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Nah. Please, accept a “no” and move on. Man!</em>');
          }
          text('  ');
        }
        text(' ');
        if (s.sadisuggest === true || s.domsuggest === true) {
          text(' ');
          if (s.descroll === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'You’re a fucking lunatic! Stop bothering me! You’ll never be able to threaten me into accepting something so sick! </em>',
            );
          }
          text('  ');
          if (s.descroll === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('You’re pathetic! Just… yikes, get outta my face and leave me alone, okay! ');
              if (s.avIn_willpower <= 5 && s.avatars >= 2) {
                text('That might work with ');
                show(s.avIn_girlname, '$avIn_girlname');
                text('. But not with me!');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Don’t threaten me again, or you’ll be sorry! I’m not a fucking cum-bucket! </em>');
          }
          text(' ');
          if (s.descroll === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(
                'Never use such words when speaking to me again! I’m not your sex slave, who you can just play around with! ',
              );
              if (s.avIn_willpower <= 5 && s.avatars >= 2) {
                text('Try that with ');
                show(s.avIn_girlname, '$avIn_girlname');
                text(". She's the cock-whore around here. Not me!");
              }
              text(' ');
              if (t.npc.title === 10) {
                text("For Moon's sake. I'm supposed to be your wife!");
              }
              text(' ');
            });
          }
          text('  ');
          s.masterlove -= 2;
          text(' ');
          t.def = true;
          text(' ');
        }
        if (s.gotoanal) {
          s.noanalday = true;
        }
        if (s.gotooral) {
          s.nooralday = true;
        }
        if (s.gotopussy) {
          s.nopussyday = true;
        }
        s.event3b = true;
        html('<br><br>');
        show(s.girlname, '$girlname');
        text(' can’t be persuaded with words and you’ve exhausted all your attempts at coaxing her into ');
        if (s.gotoanal) {
          text('anal sex');
        }
        if (s.gotopussy) {
          text('vaginal intercourse');
        }
        if (s.gotooral) {
          text('going down on you');
        }
        text('. Try again tomorrow! ');
      }
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      if (s.normsuggest) {
        t.charm = true;
      }
      text(' ');
      if (s.domsuggest === true || s.sadisuggest === true) {
        t.mani = true;
      }
      text(' ');
      include('Success');
      s.pic = 2;
      html('<br><br> The girl changes her mind and accepts your suggestion. <br><br>');
      if (s.willpower <= 39) {
        text(' ');
        if (s.normsuggest) {
          text(' ');
          if (s.descroll === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Okay… But you have to be careful. ');
              if (s.gotooral) {
                text('Not too deep down my throat!');
              } else {
                text('Not too deep inside me. Easy thrusts!');
              }
              text(' ');
            });
          }
          text('  ');
          if (s.descroll === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.masterlove >= 40 && s.scarefactor <= 2 && t.npc.hate <= 1) {
                text('You actually sound pretty sweet (smile). I’ll agree. Maybe this will be nice after all.');
              } else {
                text("(Sighs) Okay. You've convinced me. But don't get any ideas, okay? ");
                if (s.scarefactor >= 3) {
                  text('(Gives you an angry stare)');
                }
              }
            });
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.scarefactor >= 2) {
                text('(Angry gaze)');
              }
              text(' You won’t give up, will you? Well alright. But make it quick. Please.');
            });
          }
          text(' ');
          if (s.descroll === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.scarefactor <= 1 && s.masterlove >= 40) {
                text('Well if you put it like that. Sure, we can do a quick one.');
              } else {
                text("(Sighs) Okay, okay. I'll do it. But don't get any ideas.");
              }
            });
          }
          text('  ');
        }
        text(' ');
        if (s.sadisuggest === true || s.domsuggest === true) {
          text(' ');
          if (s.descroll === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Okay, okay, I’ll do it! Please, just don’t hurt me. I’m sorry if I offended you, ');
              show(s.callname, '$callname');
              text('.');
            });
          }
          text('  ');
          if (s.descroll === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing). I’m so sorry, please don’t hurt me! I’ll do as you say.</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) Okay! I’ll do it! Just… just don’t do that to me… I’m so sorry.</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Okay, please! Just don’t… just don’t hurt me! I’ll do it, I’ll do as you say.</em>');
          }
          text('  ');
          if (s.noloop === undefined) {
            html('<br><br> Your words have left a deep impact on ');
            show(s.girlnames, '$girlnames');
            html(
              ' <b>WILLPOWER (-1)</b>, <strong>Happiness (-3)</strong> and <strong>Affection (-3)</strong>' +
                ' toward you! ',
            );
            s.willpower -= 1;
            text(' ');
            s.humiliation += 2;
            text(' ');
            s.happiness -= 3;
            text(' ');
            s.masterlove -= 3;
            text(' ');
            s.afraid += 1;
            text(' ');
            s.scarefactor += 1;
            text(' ');
            addmins(6);
            text(' ');
            s.daycount += 1;
            text(' ');
            if (s.stampoints >= 4) {
              s.stampoints -= 1;
            }
            text(' ');
            s.noloop = 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 40) {
        text(' ');
        if (s.normsuggest) {
          text(' ');
          if (s.descroll === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You’re so sweet…. Hahah, and a little pathetic. But I’ll do it.</em>');
          }
          text('  ');
          if (s.descroll === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Hmm… well if it’s something in it for me,  might actually do it. Just be careful, okay? ');
              if (s.gotooral) {
                text('If you take it too deep down I’ll stop it right away.');
              }
            });
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Haha, you’re persistent. Well okay, I’ll give it a try. If I don’t like it, I’ll stop you, okay.</em>',
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Well, okay I'll give it a try. But this really has to have something in it for me!</em>");
          }
          text('  ');
          if (s.willpower >= 15) {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <b>WILLPOWER (-1)</b> has decreased! ');
            s.willpower -= 1;
            text(' ');
            s.humiliation += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.sadisuggest === true || s.domsuggest === true) {
          text(' ');
          if (s.descroll === 1) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Shit, you don’t have to sound so rude. Okay, I’ll do it! Just to get it done with!</em>');
          }
          text('  ');
          if (s.descroll === 2) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Vicious glare) Well okay. I’ll surrender, but never speak to me like that again. Please?</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Fuck! You don’t have to try and scare me like that (upset shivering). I’ll… never mind. I’ll just do it okay? You won! This time.</em>',
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Please, never speak to me like that again. Okay, I’ll do it. This time. But promise you’ll make it quick, okay?</em>',
            );
          }
          text('  ');
          if (s.noloop === undefined) {
            html('<br><br> Your words have left a deep impact on ');
            show(s.girlnames, '$girlnames');
            html(
              ' <b>WILLPOWER (-2)</b>, <strong>Happiness (-3)</strong> and <strong>Affection (-3)</strong>' +
                ' toward you! ',
            );
            s.willpower -= 2;
            text(' ');
            s.humiliation += 2;
            text(' ');
            s.happiness -= 3;
            text(' ');
            s.masterlove -= 3;
            text(' ');
            s.afraid += 1;
            text(' ');
            s.scarefactor += 1;
            text(' ');
            addmins(6);
            text(' ');
            s.daycount += 1;
            text(' ');
            if (s.stampoints >= 4) {
              s.stampoints -= 1;
            }
            text(' ');
            s.noloop = 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll <= 2 && s.manipulate <= 79) {
        html('<br><br>Your <strong>Manipulate skill</strong> has increased by one! ');
        s.manipulate += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.def === true && s.girlid !== 13) {
    html('<br><br>');
    show(s.girlnames, '$girlnames');
    html(' <strong>Defiance (+1)</strong> has increased! ');
    s.defcount += 1;
    text(' ');
  }
}
