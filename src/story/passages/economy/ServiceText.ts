// Migrated from Twine passage "ServiceText" (tags: nobr).
import { el, html, include, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'ServiceText', tags: ['nobr'] };

export default function p_ServiceText() {
  s.descroll = random(1, 4);
  s.descroll2 = random(1, 4);
  s.descroll3 = random(1, 5);
  if (s.action1 === true) {
    text('  ');
    if (s.blowgirl === 1 && s.avIn_blowgirl === 1) {
      t.call = 2;
    } else {
      t.call = 1;
    }
    text(' ');
    if (s.blowgirl !== 1 && s.avIn_blowgirl === 1) {
      s.blowname = s.avIn_girlname;
      text(' ');
      t.blowlove = s.avIn_masterlove;
      t.blowscarefactor = s.avIn_scarefactor;
      text(' ');
      t.blownames = s.avIn_girlnames;
      text(' ');
      t.blowxp = s.avIn_oralxp;
      text(' ');
      t.blowsadist = s.avIn_likesadist;
      text(' ');
      t.blowwillpower = s.avIn_willpower;
      text(' ');
      t.girlid = s.avIn_girlid;
      text(' ');
      t.daysa = s.avIn_daysa;
      text(' ');
    }
    text(' ');
    if (s.blowgirl === 1 && s.avIn_blowgirl !== 1) {
      s.blowname = s.girlname;
      text(' ');
      t.blowlove = s.masterlove;
      t.blowscarefactor = s.scarefactor;
      text(' ');
      t.blownames = s.girlnames;
      text('  ');
      t.blowxp = s.oralxp;
      text(' ');
      t.blowsadist = s.likesadist;
      text(' ');
      t.blowwillpower = s.willpower;
      t.girlid = s.girlid;
      text(' ');
      t.daysa = s.daysa;
      text(' ');
    }
    text(' ');
    if (s.action === 0 && s.event1 !== true && s.action3b !== true) {
      text(' ');
      include('Currentfeelingengine');
      text(' ');
      s.gameDate.setHours(7);
      text(' ');
      s.daycount = 70;
      text(' ');
      if (s.blowgirl >= 1 && s.avIn_blowgirl >= 1) {
        text(' ');
        if (s.avIn_analwear >= 20 && s.avIn_willpower >= 1 && s.avIn_masterlove <= 69 && s.analspecialmb !== true) {
          s.descroll = 5;
        }
        text(' ');
        if (s.descroll === 1) {
          text('You wake up feeling ');
          show(s.girlname, '$girlname');
          text(' and ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            ' crawling underneath the blanket, making themselves ready to satisfy you orally. <br><br>' +
              "Seeing the two girls taking their morning duties so seriously is a delightful sight that immediately turns you rock hard. Performing morning blowjobs on the household's patriarch is, after all, an ancient tradition in Ikaanos.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            "You're awoken by four hands moving meticulously over your body, coming from two warm girls that're lying on either side of you. <br>" +
              '<br>' +
              "You're indeed a lucky guy – both of your slaves are here, in your bed, ready to satisfy you orally. It's also a wonderful insight that the girls are heeding the ancient Ikaanian tradition of providing their master with a blowjob. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text("It's still early in the morning and you're just about to wake up when you feel ");
          show(s.girlname, '$girlname');
          text(' and ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            ' nudging themselves deeper and deeper underneath your blanket, eager to satisfy you orally. <br><br>' +
              "Their four hands are all over your body, performing a warmup that's close to divine.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          html(
            'Suddenly, you emerge from your slumber feeling two girls making themselves ready to perform their morning duties. <br>' +
              '<br>',
          );
          show(s.girlnames, '$girlnames');
          text(' hands are all over your body');
          if (s.avIn_masterlove <= 39) {
            text(', while ');
            show(s.avIn_girlname, '$avIn_girlname');
            text(
              ' tries to show you her affection with hungry kisses and moans, that unfortunately feel both fake and forced.',
            );
          } else {
            text(' while ');
            show(s.avIn_girlname, '$avIn_girlname');
            text(
              ' shifts between kissing you passionately and mumbling dirty words into your ear. This is beyond fantastic.',
            );
          }
        }
        text(' ');
        if (s.descroll === 5) {
          html(
            ' The first rays of dawn disturb your contented slumber. You peek through hooded eyelids at your two nubile slave girls, who are holding hands and whispering to each other in your bed. <br>' +
              '<div class="tex10px"><br></div>',
          );
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>"How are you feeling this morning, Sweetheart?"</em><br><div class="tex10px"><br></div>');
          el('strong', {}, () => {
            show(s.avIn_girlname, '$avIn_girlname');
            text(':');
          });
          html(' <em>"Sore. He fucked my ass so hard I could barely walk."</em><br><div class="tex10px"><br></div>');
          show(s.girlname, '$girlname');
          html(
            ' says, while kissing her sister on the forehead: <br><div class="tex10px"><br></div><em>' +
              '"Poor baby. But don\'t worry; you\'ll get used to it."</em><br><div class="tex10px"><br></div>',
          );
          el('strong', {}, () => {
            show(s.avIn_girlname, '$avIn_girlname');
            text(':');
          });
          html(
            ' <em>' +
              "\"I don't want to get used to it! I told him a long time ago that he wasn't getting into my ass, but he kept on trying until he finally got what he wanted. And…. Fu… He… He's waking up…\"</em>" +
              ' ',
          );
          s.analspecialmb = true;
          text(' ');
        }
        html('<br><br>');
        if (s.descroll2 <= 2) {
          text(' ');
          if (s.likesadist <= 49 && s.willpower >= 1) {
            text(' ');
            if (s.masterlove <= 69) {
              text(' ');
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(': ');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll3 === 1) {
                  text("Good morning… Sir. Okay. Let's get this over with.");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("We're… We're ready, ");
                  show(s.callname, '$callname');
                  text('. Shall we begin?');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("Ehm… You… You smell bad. We'll make this quick, okay? Shall we begin?");
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text('Are you ready, sir?');
                }
                text(' ');
                if (s.descroll3 === 5) {
                  if (s.willpower >= 15) {
                    text("(Sigh) Alright. Let's do this. We both have a lotta chores today.");
                  } else {
                    text('Good morning, ');
                    show(s.callname, '$callname');
                    text('...');
                  }
                }
                text(' ');
              });
              text(' ');
            } else {
              text(' ');
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(': ');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Good morning, ');
                  show(s.callname, '$callname');
                  text("! I hope you'll enjoy this. We have until midday, so no rush.");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("Hello. I hope you've slept well, ");
                  show(s.callname, '$callname');
                  text('.');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("Good morning, dear. It's time to wake you up. (Smiling)");
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text(
                    "Good morning. We're looking forward to starting this day pleasantly for our master. Are you ready?",
                  );
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text("We hope you've slept well, ");
                  show(s.callname, '$callname');
                  text(". We're here to give you the best wakeup a man can get.");
                }
                text(' ');
              });
              text(' ');
              if (s.avIn_happiness >= 10 && s.avIn_masterlove >= 40 && s.descroll === 1) {
                html('<br><br>');
                show(s.avIn_girlname, '$avIn_girlname');
                text(' smiles at you from the other side and starts rubbing your ball-sack gently. ');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(': ');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text('(Whisper) Your slaves are here to please you, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('Your slaves are ready to begin, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("I hope you've slept well, ");
                show(s.callname, '$callname');
                text('. How do you want us?');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Our tongues are ready, ');
                show(s.callname, '$callname');
                text('. Do you want us to begin?');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("We're ready, ");
                show(s.callname, '$callname');
                text('. Ready to clean your cock and ball-sack with our tongues.');
              }
              text(' ');
            });
            text(' ');
            if (s.avIn_willpower >= 13 && s.avIn_likeoral <= 49 && s.avIn_likesadist <= 49) {
              html('<br><br> Sadly, your other slave, ');
              show(s.avIn_girlname, '$avIn_girlname');
              text(', is not on the same level as ');
              show(s.girlname, '$girlname');
              text(
                " right now. She frowns at her sister's words, that speak of a devotion that she's not ready to undertake. ",
              );
              t.bad = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.masterfilth <= 19) {
            html(
              '<br><br><strong>' +
                "Your cock reeks of dried body fluids and sweat. Having the girl's licking or blowing it might lower their affection for you.</strong>" +
                ' ',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.blowgirl >= 1 && s.avIn_blowgirl === 0) {
        text(' ');
        s.gotooral = true;
        text(' ');
        include('Currentfeelingengine');
        text(' ');
        t.stopbelow = true;
        text(' Only ');
        show(s.girlname, '$girlname');
        text(" seems to follow her master's rules today. ");
        show(s.avIn_girlname, '$avIn_girlname');
        html(' is nowhere to be seen. <br><br>');
        if (s.descroll === 1) {
          text(
            "After letting you stir for a couple of minutes, the girl positions herself down at the bed's foot end and crawls up toward your groin, slowly and ",
          );
          if (s.like === true) {
            text('thoroughly');
          } else {
            text('hesitantly');
          }
          text('. ');
        }
        text(' ');
        if (s.descroll === 2) {
          if (s.like === true) {
            text(
              'However, the only obedient girl in your household smiles at you and hovers her face over your groin, ready to begin.',
            );
          } else {
            text("There's not much genuine arousal in ");
            show(s.girlnames, '$girlnames');
            text(
              " face, however. You understand that it's her obedience and not her own interest that brought her to your bed this morning. The girl sighs, obviously feeling reluctant and disgusted about what she's about to perform.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The girl is instantly over your groin, however, tugging at your ball-sack and stroking your belly thoroughly with her hands.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "And there's no apparent hesitation as your obedient slave starts working her hands over your ball-sack, while smiling at you passionately. ",
          );
          if (s.scarefactor >= 2 || s.masterlove <= 9) {
            html("<br><br>It's all just a show, however. ");
            show(s.girlnames, '$girlnames');
            text(
              ' resentment seeps out through her grinning face despite her attempt at looking like a perfect, happy girl.',
            );
          }
        }
        text(' ');
        if (s.masterfilth <= 19) {
          html('<br><br>');
          el('strong', {}, () => {
            text('Your cock reeks of dried body fluids and sweat. Its unwashed state will severely affect ');
            show(s.girlnames, '$girlnames');
            text(' experience. Continuing might lower her affection for you.');
          });
          text(' ');
        }
        html('<br><br>');
        show(s.avIn_girlnames, '$avIn_girlnames');
        html(' <strong>Defiance (+1)</strong> has increased! ');
        s.avIn_defcount += 2;
        text(' ');
      }
      text(' ');
      if (s.blowgirl === 0 && s.avIn_blowgirl >= 1) {
        text(' ');
        t.stopbelow = true;
        text(' Only ');
        show(s.avIn_girlname, '$avIn_girlname');
        text(' is obedient enough to follow the ancient tradition of waking up her master with a diligent mouth. ');
        show(s.girlname, '$girlname');
        html(' is nowhere to be seen. <br><br>');
        if (s.descroll === 1) {
          text("You're happy that your shaft will get some form of attention this morning at least. ");
          show(s.avIn_girlname, '$avIn_girlname');
          text(' crawls underneath your blanket immediately and blows out her moist, warm breath over your groin.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "Your good slave prepares herself at the bed's foot end, however, and moves her face down toward your groin. ",
          );
          if (s.like !== true) {
            text("She's doing it hesitantly, obviously not very pleased with what is about to happen.");
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "And your good slave is instantly down over your groin, prepared and ready to start what's expected from her.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "The abiding occupant of your household is instantly down at the bed's foot end, however, ready to start her morning duties.",
          );
        }
        text(' ');
        if (s.masterfilth <= 19) {
          html('<br><br>');
          el('strong', {}, () => {
            text('Your cock reeks of dried body fluids and sweat. Your hygiene will severely affect ');
            show(s.avIn_girlnames, '$avIn_girlnames');
            text(' experience. Continuing might lower her affection for you.');
          });
          text(' ');
        }
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Defiance (+1)</strong> has increased! ');
        s.defcount += 2;
        text(' ');
      }
      text('  ');
      if (s.blowgirl >= 1 && s.avIn_morningblow !== true && t.stopbelow !== true) {
        text(' ');
        s.gotooral = true;
        text(' ');
        include('Currentfeelingengine');
        text(' ');
        if (t.daysa <= 1 && t.girlid === 3) {
          t.say = true;
        }
        text(' ');
        if (t.daysa <= 1 && t.girlid === 5) {
          t.say = true;
        }
        text(' ');
        if (s.descroll === 1) {
          show(s.girlnames, '$girlnames');
          text(' kisses and warm hands are the first things you get to experience this ');
          if (s.weatherroll <= 4) {
            text('rainy');
          } else {
            text('beautiful');
          }
          html(
            ' morning. <br><br>' +
              'And you smile satisfactorily when you feel her mouth moving further and further down toward your groin, where it parks itself, ready to take whatever manjuice you decide to dump inside.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.girlname, '$girlname');
          text(' has positioned ');
          if (s.age >= 20) {
            text('herself');
          } else {
            text('her little young body');
          }
          text(' down at the foot end of your bed, where she readies herself to perform her morning duties. ');
          if (t.girlid !== 5) {
            html('<br><br>What a way to wake up.');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 3) {
          show(s.girlnames, '$girlnames');
          html(
            ' mouth, tugging gently at your ball-sack, is the first thing you get to experience this morning. <br>' +
              '<br>' +
              "As you gaze up dreamily, you observe how the young girl's preparing herself to satisfy her master orally. There's no denying that this day has started rather pleasant.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text('You wake up feeling ');
          show(s.girlnames, '$girlnames');
          html(
            ' hands moving frantically over your belly, while her head slowly searches its way down in between your legs. <br>' +
              '<br>' +
              'The feeling of her wet lips and warm breath against your body is so divine that you almost start to shake from an overload of pleasantness.',
          );
        }
        text('  ');
        if (t.girlid === 5) {
          html('<br><br>');
          if (s.descroll === 1) {
            text(' You notice ');
            show(s.girlname, '$girlname');
            text(
              "'s wearing a particularly revealing pair of panties, which she gently slips off as she settles between your legs.",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(' For the occasion of waking you up, ');
            show(s.girlname, '$girlname');
            text(
              ' has dressed herself in a revealing set of panties. With a bit of flair, she eventually slips them off using her feet, making sure she’s fully naked before beginning her task of satisfying you.',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            show(s.girlname, '$girlname');
            text(
              ' has dressed herself in a set of revealing panties for the occasion. She skids them off using her feet before crawling up next to you.',
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              "You get a short moment to take it all in when the girl slips of the set of very revealing panties she's dressed herself in for the occasion.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll2 >= 2) {
          html('<br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.say !== true) {
              text(' ');
              if (s.scarefactor <= 2 && s.masterlove >= 10) {
                text(' ');
                if (s.girlid !== 13) {
                  text(' ');
                  if (s.descroll3 === 1) {
                    text('Mmmh… So… ');
                    show(s.callname, '$callname');
                    text('?');
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text('Mmmh… (Continued moans)…');
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text('(Smiling) Just give me the word…');
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    text('No rush, ');
                    show(s.callname, '$callname');
                    text(". I'll take it slow, okay?");
                  }
                  text(' ');
                  if (s.descroll3 === 5) {
                    text('Good morning. Let me wake you up properly, ');
                    show(s.callname, '$callname');
                    text('…');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.willpower >= 15) {
                    text(' ');
                    if (s.descroll3 <= 2) {
                      text("Alright, let's get this day started. I have a lot on my plate.");
                    }
                    text(' ');
                    if (s.descroll3 === 3) {
                      text('Okay, this will be over really quick. Lay still now, Master.');
                    }
                    text(' ');
                    if (s.descroll3 >= 4) {
                      if (s.daysa <= 3) {
                        text(
                          "Are you awake? Okay. So, let's hope I'll eventually get the hang of this… Odd morning routine. Lay still now. ",
                        );
                      } else {
                        text('Good morning, ');
                        show(s.callname, '$callname');
                        text(". I'm here to satisfy you. Please, be still.");
                      }
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.descroll3 <= 2) {
                      text("Okay, Sir. I'm… Ready. To… Perform my duties and satisfy you.");
                    }
                    text(' ');
                    if (s.descroll3 === 3) {
                      text('Good morning, ');
                      show(s.callname, '$callname');
                      text(". Sleep well? I'm… Ready. Just give me the word.");
                    }
                    text(' ');
                    if (s.descroll3 >= 4) {
                      text('Good morning. Alright… Sir. Allow me to wake you up properly.');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                t.rand2 = random(1, 10);
                text(' ');
                if (t.rand2 === 1) {
                  text('Good… Good morning, ');
                  show(s.callname, '$callname');
                  text('… ');
                  if (t.cumaddict === true) {
                    text("(Shivering voice) I'm ready to take your cum in my mouth.");
                  }
                  text(' ');
                }
                text(' ');
                if (t.rand2 === 2) {
                  text('I… I hope this will satisfy you, ');
                  show(s.callname, '$callname');
                  text('. ');
                  if (t.cumaddict === true) {
                    text('I hope… you will honor my mouth with your cum.');
                  }
                  text(' ');
                }
                text(' ');
                if (t.rand2 === 3) {
                  text("Mmphff… I… I'm here to serve you, ");
                  show(s.callname, '$callname');
                  text('… ');
                  if (t.cumaddict === true) {
                    text('And to get a load of your sacred cum.');
                  }
                  text(' ');
                }
                text(' ');
                if (t.rand2 === 4) {
                  text('Mmmh… I hope this will make you happier, ');
                  show(s.callname, '$callname');
                  text('. ');
                  if (t.cumaddict === true) {
                    text('I will be a happy ');
                    show(t.callit, '_callit');
                    text(' if you honor me with your cum.');
                  }
                  text(' ');
                }
                text(' ');
                if (t.rand2 === 5) {
                  text('(Displeased moans and sighs)… ');
                  if (t.cumaddict === true) {
                    text('I am here, for my morning meal, ');
                    show(s.callname, '$callname');
                    text('. And to satisfy you.');
                  }
                  text(' ');
                }
                text(' ');
                if (t.rand2 === 6) {
                  text("Good morning, my lord. I'm ready to serve you with my mouth.");
                }
                text(' ');
                if (t.rand2 === 7) {
                  text('(Fake, shivering smile) I hope you slept well, ');
                  show(s.callname, '$callname');
                  text('. Let me wake you up with my mouth.');
                }
                text(' ');
                if (t.rand2 === 8) {
                  text('Good morning, ');
                  show(s.callname, '$callname');
                  text('. Let me help you wake up…');
                }
                text(' ');
                if (t.rand2 === 9) {
                  text("I am happy that… you're awake. ");
                  if (t.cumaddict === true) {
                    text('(Shivering, craving voice) ');
                  }
                  text('Let me service you with my mouth.');
                }
                text(' ');
                if (t.rand2 === 10) {
                  text('(Long sighs) ');
                  if (t.cumaddict === true) {
                    text('I am here to worship your cock, ');
                    show(s.callname, '$callname');
                    text(
                      ". (Casts a hungry gaze at your cock) And please, cum in my mouth. That'll make this girl very happy.",
                    );
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.say === true) {
              text(' ');
              if (s.descroll3 === 1) {
                text('Good morning, ');
                show(s.callname, '$callname');
                text(
                  ". I'm still new around here but I hope my mouth will please you. This is how I'm used to doing this.",
                );
              }
              text(' ');
              if (s.descroll3 === 2) {
                text(
                  "Sir…? I'm here for my first morning… Together with your cock. I know it's my sacred duty. I'll start right away if it's okay?",
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                text(
                  "This is my first time doing this… I… I hope I'll not disappoint you. I know it's my duty and everything.",
                );
              }
              text(' ');
              if (s.descroll3 >= 4) {
                text(
                  "I'm here to start my… sacred morning duties. I know what's expected of me. And please, tell me if I'm doing something… in the wrong way. I'm still unfamiliar with how your cock wants it.",
                );
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterfilth <= 19) {
          html('<br><br>');
          el('strong', {}, () => {
            text('Your cock reeks of dried body fluids and sweat. Your hygiene will severely affect ');
            show(s.girlnames, '$girlnames');
            text(' experience. Continuing might lower her affection for you.');
          });
          text(' ');
        }
        text(' ');
        if (s.cumaddict === true) {
          html('<br><br><strong>Semen Addict Effect!</strong><br>');
          if (s.descroll2 === 1) {
            text('You notice how ');
            show(s.girlname, '$girlname');
            text(
              " is shivering, like she's craving for something. It's quite obvious she's only here to get her morning fix; under normal circumstances, she'd probably never wake you up like this.",
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            show(s.girlname, '$girlname');
            text(
              " looks pale, as if she's sick. You notice how her shivering body is almost craving your cock, and that any pleasantries uttered is only a tool to get her morning fix as quickly as possible.",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            show(s.girlname, '$girlname');
            text(
              " looks like she's in a hurry, her entire body craving to get a taste of the semen she's so addicted to.",
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text("It's obvious ");
            show(s.girlname, '$girlname');
            text(
              " is only here to get a morning injection of the semen she's addicted to. Under normal circumstances, you'd probably never find her on the foot-end of the bed, waking you up like this. ",
            );
          }
          text(' ');
          delete s.cumaddict;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.avIn_blowgirl >= 1 && s.morningblow !== true && t.stopbelow !== true) {
        text(' ');
        if (t.daysa <= 1 && t.girlid === 3) {
          t.say = true;
        }
        text(' ');
        if (t.daysa <= 1 && t.girlid === 5) {
          t.say = true;
        }
        text(' ');
        if (s.descroll === 1) {
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            " has placed herself at the bed's foot end and begun to stroke your thighs with her warm hands. <br>" +
              '<br>What a sight to wake up to. An obedient, happy slave. Fantastic.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          show(s.avIn_girlnames, '$avIn_girlnames');
          text(
            " tugging hands merge with your dreams and cradles you over to reality in a highly satisfying way. You're fully awake when you feel her mouth moving down toward your groin, which she showers with a warm, lust-inducing breath.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('You wake up feeling ');
          show(s.avIn_girlnames, '$avIn_girlnames');
          html(
            ' young hands underneath the blanket, moving slowly and carefully over your naked body. <br><br>' +
              'The scene enters a new dimension of stirring arousal as her mouth positions itself right above your groin. <br>' +
              '<br>The girl is ready to perform her morning duties.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text('You wake up to ');
          show(s.avIn_girlnames, '$avIn_girlnames');
          text(
            " tugging mouth, as it bites and kisses its way down toward your manhood. She's also moving her hands slowly and carefully over your belly, which cradles you out from the last strands of slumber in a way that's close to perfect.",
          );
        }
        text(' ');
        if (s.descroll2 >= 2) {
          html('<br><br>');
          el('strong', {}, () => {
            show(s.avIn_girlname, '$avIn_girlname');
            text(': ');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.say !== true) {
              text(' ');
              if (s.avIn_scarefactor <= 2 && s.avIn_masterlove >= 10) {
                text(' ');
                if (s.avIn_girlid !== 13) {
                  text(' ');
                  if (s.descroll3 === 1) {
                    text("I… I'm ready to begin. Just say the word.");
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text('You want me to… take it in my mouth right away?');
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text("You're really hard. This won't take long.");
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    text('Oww… ');
                    if (s.descroll !== 1) {
                      text('What a hardon');
                    } else {
                      text('So hard…');
                    }
                    text(". You're loving this, aren’t you, ");
                    show(s.avIn_callname, '$avIn_callname');
                    text('?');
                  }
                  text(' ');
                  if (s.descroll3 === 5) {
                    text("I'll make this perfect for you, ");
                    show(s.avIn_callname, '$avIn_callname');
                    text('.');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll3 <= 2) {
                    text(
                      "Alright, Master. Lay still now. I'll make it quick. I guess we both have more important matters to attend to than this.",
                    );
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text('Good morning, Master. Now, close your eyes, drift away and enjoy this. ');
                  }
                  text(' ');
                  if (s.descroll3 >= 4) {
                    text(
                      "Sir? Are you awake? Good. Sorry if I'm ten minutes late. Had a lot to attend to this morning.",
                    );
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll3 === 1) {
                  text('(Displeased moans)…');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('Mmmh… (shivering sigh)…');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('Nnn… Mmh… (sigh)');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text('(Sigh) I… Okay… Shall we… begin? ');
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text("I… I'm ready, ");
                  show(s.avIn_callname, '$avIn_callname');
                  text('.');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.say === true) {
              text(' ');
              if (s.descroll3 === 1) {
                text('Good morning, ');
                show(s.callname, '$callname');
                text(
                  ". I'm still new around here but I hope my mouth will please you. This is how I'm used to doing this.",
                );
              }
              text(' ');
              if (s.descroll3 === 2) {
                text(
                  "Sir…? I'm here for my first morning… Together with your cock. I know it's my sacred duty. I'll start right away if it's okay?",
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                text(
                  "This is my first time doing this… I… I hope I'll not disappoint you. I know it's my duty and everything.",
                );
              }
              text(' ');
              if (s.descroll3 >= 4) {
                text(
                  "I'm here to start my… sacred morning duties. I know what's expected of me. And please, tell me if I'm doing something… in the wrong way. I'm still unfamiliar with how your cock wants it.",
                );
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterfilth <= 19) {
          html('<br><br>');
          el('strong', {}, () => {
            text('Your cock reeks of dried body fluids and sweat. Your hygiene will severely affect ');
            show(s.avIn_girlnames, '$avIn_girlnames');
            text(' experience. Continuing might lower her affection for you.');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.action3b = true;
      text(' ');
      s.moblow = 0;
      text(' ');
    }
    text(' ');
    if (s.action10 === true && s.action1b !== true) {
      text(' You smile at ');
      if (t.call === 2) {
        text('the two girls');
      } else {
        show(s.blowname, '$blowname');
      }
      html(' and say: <br><br>');
      if (s.iscleaning === true) {
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text("Mmh… You're doing such good work with your tongue");
            if (t.call === 2) {
              text('s');
            }
            text('. Making me really clean…');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text("Yeah, that's it. ");
            if (t.call === 1) {
              text("Your tongue all over my ball-sack. You're wonderful. A treasure.");
            } else {
              text("The two of you… Man… I'm a lucky guy. Mmh… ");
              show(s.girlname, '$girlname');
              text(', clean my cockhead, and ');
              show(s.avIn_girlname, '$avIn_girlname');
              text(', go deeper down, below my ball-sack. Yeah… Mmh…');
            }
          }
          text(' ');
          if (s.descroll3 === 3) {
            text("Mmh… That's it. Fantastic. You're doing such a good job. ");
            if (t.call === 2) {
              text('Both of you.');
            }
          }
          text(' ');
          if (s.descroll3 === 4) {
            text("This is so sweet. Yeah, I'm really lucky to have you. ");
            if (t.call === 2) {
              text('Two wonderful girls.');
            }
          }
          text(' ');
          if (s.descroll3 === 5) {
            text("I'm so lucky… Mmh… Having you ");
            if (t.call === 2) {
              text('two');
            }
            text(" making my life so perfect. You're really special… yeah…");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.isblowing === true) {
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text("Oh, yeah, work my cock. Perfect… You're so… perfect… ");
            if (t.call === 2 && s.age <= 19 && s.avIn_age <= 19) {
              text("Feels so great havin' two beautiful women, parked over my groin like this… Mmmh…");
            }
          }
          text(' ');
          if (s.descroll3 === 2) {
            text("You're so perfect. You're the reason I'm still alive. Yeah… You mean everything to me.");
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('Wow, having ');
            if (t.call === 1) {
              text('a sweet-faced girl');
            } else {
              text('two wonderful girls');
            }
            text(" blowing me like this. You can't find a better life… You mean everything to me.");
          }
          text(' ');
          if (s.descroll3 === 4) {
            text("Oow… So perfect. You're the best… So wonderful…");
          }
          text(' ');
          if (s.descroll3 === 5) {
            text("I really love this. You should know that. What you're doing… Makes me so happy.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.isblowing !== true && s.iscleaning !== true) {
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text("Wow, waking up to this. I can't find a better place to be right now. I love you.");
          }
          text(' ');
          if (s.descroll3 === 2) {
            if (t.call === 2) {
              text(
                'MMh… Looking at you two, ready to satisfy me with your mouths. So perfect. I love both of you so, so much.',
              );
            } else {
              text("There's nothing better than waking up to a lovely girl that's about to make her master so happy.");
            }
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('Oh, I love you so much. You make my life perfect.');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text("This is heaven. And you're responsible. I'm so thankful. I love you.");
          }
          text(' ');
          if (s.descroll3 === 5) {
            text("I'm the luckiest man alive. And it's all thanks to you. I can't wait…");
          }
          text(' ');
        });
        text(' ');
      }
      s.skillroll = random(1, 100);
      s.chance = s.mastercharm;
      s.chance -= s.skillroll;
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
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (t.call === 2) {
          text('The two girls genuinely appreciate');
        } else {
          show(s.blowname, '$blowname');
          text(' genuinely appreciates');
          s.masterlove += 1;
        }
        text(' your words. ');
        if (t.call === 2) {
          text('Their');
        } else {
          text('Her');
        }
        html(' <strong>Affection (+1)</strong> toward you has increased! ');
        if (t.call === 2) {
          s.masterlove += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Fail');
        html('<br><br>');
        if (t.call === 2) {
          text('The two girls are not affected by your words.');
        } else {
          text('The girl is not affected at all by your kind words.');
        }
        text(' ');
        if (s.blowgirl === 1 && s.willpower >= 5) {
          html('<br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text('Hmm… (strained smile)… How… Nice…');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('Okay…');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text("I'm… glad that you're happy.");
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Ehm… Good…');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('Ehm… Alright…');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      delete s.iscleaning;
      text(' ');
      delete s.isblowing;
      text(' ');
      s.action1b = true;
      text(' ');
    }
    text(' ');
    if (s.action11 === true && s.action1b !== true) {
      html(' You put on your cruelest smirk and speak out in a demeaning tone: <br><br>');
      if (s.iscleaning === true) {
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.call === 1) {
            text(' ');
            if (s.descroll3 === 1) {
              text("That's it. Clean those sweaty, smelly balls. It's your duty. Every morning.");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                "I don’t need to shower anymore. I have your filthy, little mouth, begging me to use it as a dumpster. You like this? You like cleaning your master's sweat away?",
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              text(
                "Yeah… Having a young mouth doing the only thing it's supposed to do. Go on. Lower… I wanna feel your tongue touching my asshole.",
              );
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("Yeah, that's good. Work my ball-sack with your little mouth. Do what a slave's supposed to do.");
            }
            text(' ');
            if (s.descroll3 === 5) {
              text("Mmh… Yeah, go on… Make me really clean. This is your duty. Tasting your master's cock every day.");
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 === 1) {
              text(
                "Yeah, work your tongues. That's it. Good. Taste your master's sweaty balls… You're lovin' this, aren’t you?",
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("This is where you're supposed to be, every morning. Both of you. Making your master really clean.");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Go on. ');
              show(s.girlname, '$girlname');
              text(
                ", move your tongue higher. Clean my cockhead. There's a lot of precum waitin' for you up there. And ",
              );
              show(s.avIn_girlname, '$avIn_girlname');
              text(", get your slutty little mouth down over my ball-sack again. Yeah. That's it.");
            }
            text(' ');
            if (s.descroll3 === 4) {
              show(s.girlname, '$girlname');
              text(
                ", I want more tongue. Stick it out. All the way. Get a real taste of your master's filthy ball-sack. And ",
              );
              show(s.avIn_girlname, '$avIn_girlname');
              text(
                ", move higher. I want your tongue wrapping itself around my cockhead. Move, slaves! You're not doing it right.",
              );
            }
            text(' ');
            if (s.descroll3 === 5) {
              show(s.girlname, '$girlname');
              text(', what are you doing? Get down there. Stick your nose deep into my ball-sack. ');
              show(s.avIn_girlnames, '$avIn_girlnames');
              text(" actually doing good. Learn from your sister. Yeah… That's it… ");
              t.special = true;
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (t.special === true) {
          html('<br><br>');
          show(s.girlname, '$girlname');
          html(': <em>Mmmppf… Nn…</em> ');
        }
        text(' ');
      }
      text(' ');
      if (s.isblowing === true) {
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.call === 1) {
            text(' ');
            if (s.descroll3 === 1) {
              text('Looking at you now, ');
              show(s.blowname, '$blowname');
              text(
                ", blowing my dick, make me realize that it's the only fucking thing you're meant to do in your life. You'll be my cock-slave forever.",
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("Yeah, that's it. Take it deeper. Get it down your narrow, filthy throat and choke on it.");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Take it all the way down. Choke on it. Come in, slave. Do as your master commands.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("Yeah. You're my filthy, little cock-slut. Always ready… Wonderful…");
            }
            text(' ');
            if (s.descroll3 === 5) {
              text("This is so fucking good. Having a filthy, little slave blowing me… That's it… Take it deeper…");
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 === 1) {
              show(s.girlname, '$girlname');
              text(', lick my balls while ');
              show(s.avIn_girlname, '$avIn_girlname');
              text(' blows me… Go on. Get your filthy little slut-mouth down there.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                'Seeing the two of you… Mmh… My obedient cock-slaves. Ready for a life in servitude. Until I grow tired of you.',
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              text(
                "Mmh… What a sight. Two obedient cock-slaves, working their master's dick. Like it's all they know.",
              );
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("That's it. Good girls… Do what The Two Moons created you for. Serving a man's dick. Mmh… ");
            }
            text(' ');
            if (s.descroll3 === 5) {
              text(
                "Yeah… That's it. You're nothing more than two cock-hungry sluts, begging for their master's shaft up their asses. You'll get your share of ass-fucking. Don’t worry.",
              );
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.isblowing !== true && s.iscleaning !== true) {
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.call === 1) {
            text(' ');
            if (s.descroll3 === 1) {
              text(
                "That's it… Good. Prepare yourself… You're in for a long, juicy blowjob, girl. And I'll ass-fuck you later if you don’t perform adequately.",
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                "I wanna see that cute little hiney sticking out good while you're blowing me. Is that understood? A slave should always be prepared and ready for an ass-fuck.",
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              text(
                "Yeah, that's it. Prepare yourself. You're a cock-hungry slut that'll get her good share of manhood today. Don’t worry. I've got something special planned.",
              );
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(
                "A slave's mind should only revolve around her master's cock. She dreams about it, thinks about it, fears it… Praises it… Understood?",
              );
            }
            text(' ');
            if (s.descroll3 === 5) {
              text("A cock-worshipping slut, ready to blow her master's cock. What could be better?");
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 === 1) {
              text(
                "Two cock-hungry girls… What a sight. And you're in for a long, sweaty morning. If you don’t behave, I have my belt right here on the table. Don’t disappoint me.",
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                "Don’t disappoint me. You'll be sorry. Both of you. Now, blow your master like it's all you've ever done in your miserable lives.",
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              text(
                "Man… Looking at a pair of wet, cock-hungry lips just waitin' to wrap themselves around their master's cock… That's a sight for sure. Now, put them to use, or you'll be really, fucking sorry.",
              );
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(
                "You two look so fucking cute and innocent, staring up at your master, ready to blow his cock when he commands it. And it's something you better get used to. You're nothing more than a pair of cum-dumpsters whose only purposes are eating spunk and crawling around on all fours.",
              );
            }
            text(' ');
            if (s.descroll3 === 5) {
              text(
                "Two cock-hungry girls… What a sight. And you'll get your share of dick today. I have plans for you. Oh yeah, just wait. Your bodies will shiver from exhaustion. I promise.",
              );
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      include('DiceRolls');
      s.chance = s.mastercharm;
      s.chance -= s.skillroll;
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
      if (s.willpower <= 19) {
        s.chance -= 15;
      }
      if (s.willpower <= 9) {
        s.chance -= 20;
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (t.call === 1) {
          html(
            'Your words affect the girl with their vulgarity. <br><br><strong>' +
              'Her WILLPOWER has decreased!</strong>',
          );
        } else {
          html('Your words affect the two girls. <br><br><strong>Their WILLPOWER has decreased!</strong>');
        }
        text(' ');
        if (s.descroll3 === 4 && t.call === 1) {
          html('<br><br>');
          el('strong', {}, () => {
            show(s.blowname, '$blowname');
            text(': ');
          });
          el('em', {}, () => {
            text('Yes, I understand, ');
            show(s.callname, '$callname');
            text('. Your cock is my… My God.');
          });
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 2 && t.call === 2) {
          html('<br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          el('em', {}, () => {
            text('Yes, I understand, ');
            show(s.callname, '$callname');
            text('.');
          });
          html('<br><br>');
          el('strong', {}, () => {
            show(s.avIn_girlname, '$avIn_girlname');
            text(': ');
          });
          text(' ');
          el('em', {}, () => {
            text("We'll make you proud, ");
            show(s.avIn_callname, '$avIn_callname');
            text(', don’t worry.');
          });
          text(' ');
        }
        text(' ');
        if (s.blowgirl === 1) {
          s.willpower -= 1;
        }
        if (s.avIn_blowgirl === 1) {
          s.avIn_willpower -= 1;
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html('<br><br> Your slaves are already too devoted, or you lack the necessary power to dominate your ');
        if (t.call === 1) {
          text('victim');
        } else {
          text('victims');
        }
        html(' right now. <br><br>');
        if (t.call === 1) {
          html(" <strong>The girl's affection for you has decreased!</strong> ");
        } else {
          html(" <strong>The girls' affection for you has decreased!</strong> ");
        }
        text('   ');
        if (s.willpower >= 20 && s.likesadist <= 39 && s.masterlove <= 59 && s.blowgirl === 1) {
          html('<br><br>');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text("Don’t use that fucking tone again, okay? This might be the last time I'm doing this.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('You should be happy ');
              if (t.call === 2) {
                text("we're");
              } else {
                text("I'm");
              }
              text(" here doing this at all. I'm this close to changing my mind!");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "If you're gonna have that attitude, I might just leave now and come back when you're acting kinder, okay?",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                "Are you serious? I'm this close to just get up and leave this room. Don’t treat me like some fuck-toy, okay?",
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.blowgirl === 1) {
          s.masterlove -= 2;
          s.scarefactor += 1;
          text(' ');
        }
        if (s.avIn_blowgirl === 1) {
          s.masterlove -= 2;
          s.avIn_scarefactor += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      delete s.iscleaning;
      text(' ');
      delete s.isblowing;
      text(' ');
      s.action1b = true;
      text(' ');
    }
    text('  ');
    if (
      t.npc !== undefined &&
      t.npc.raanaFirstTitan === true &&
      s.action1 === true &&
      s.action <= 2 &&
      s.arousal >= 15 &&
      t.call === 1 &&
      s.blowgirl >= 1 &&
      s.avIn_blowgirl !== 1 &&
      s.event1 !== true &&
      s.raanaLaraTitfuckV16120 !== true
    ) {
      html(
        '<br><br><strong>Lara: </strong> <em>' +
          'Good morning, Master, what if I please you with something different today? *she squeezes her boobs together while watching you*</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.action10 !== true && s.action11 !== true) {
      text(' ');
      if (s.event1 !== true) {
        text(' ');
        if (s.raanaLaraTitfuckV16120 === true && s.action === 3) {
          html(
            ' Lara is on her back beneath you, both hands pressed into the sides of her breasts, holding them tight around your cock. The flesh gives and closes every time you push forward, soft and hot, and the head of your cock keeps breaking out between them, wet with her spit. She watches it happen with her mouth open and her eyes half-lidded, a filthy little smile on her face.<br>' +
              '<br>' +
              'She does not wait to be told. Her tongue comes out and drags over the glans whenever it rises to her lips, slow and greedy, tasting you before you sink back into her cleavage. Her thumbs dig in. She squeezes harder, offering her tits up to you, begging with her whole body.<br>' +
              '<br>Lara:  <em>' +
              "Please, Master… fuck them. They're yours. Use my tits. I want to feel your cock between them.</em> ",
          );
          addmins(18);
          text(' ');
          s.daycount += 3;
          text(' ');
        } else if (s.action === 3) {
          text(' ');
          if (s.event2 === true) {
            text(' ');
            t.wascleaning = true;
            html(' <strong>You: </strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.call === 1) {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Alright. Good girl. Now, move on. I wanna feel your throat taking my cock.');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("That's it. Good. Well done. Now, take my cock in your mouth and start blowing me.");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("Mmmh… Wonderful. A girl's tongue is better than taking a bath. Now, blow me.");
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text("You're a very special girl. Good work. Now, blow my cock.");
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text("That's it. Wonderful. I feel a lot cleaner now. Alright, take my cock in your mouth.");
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Good girls. Wonderful. Now, I want the two of you to give me a good blowjob.');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("Alright. Good girls! You're done. With the first part. Now, give your master a nice blowjob.");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("Perfect. I'm satisfied. Now take my cock in your mouths and start blowing me.");
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text("That's perfect. Now, blow my cock.");
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text("That's it. You've both done a good job. Now, blow my cock so we can get this day started.");
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          } else {
            html(' <strong>You: </strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.call === 1) {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Alright, sweetheart. I want your tongue wrapped around my shaft… You may begin.');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("Mmmh… Yes, you're allowed to start.");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('Yes. Begin.');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text('You may begin.');
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text("Alright. I'm gonna close my eyes. You may begin.");
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll3 === 1) {
                  text("Alright. Give my dick a good blow with your mouths. I've been waiting for this.");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('You may begin. Put it in your mouths.');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('Begin. And ');
                  show(s.girlname, '$girlname');
                  text(', I want your little ass sticking out really good now, you hear? ');
                  t.ass = true;
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text('Alright girls, begin.');
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text('Alright. You may begin.');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          s.event2 = false;
          html('<br><br>');
          if (t.call === 1) {
            text(' ');
            if (s.masterfilth <= 19) {
              text(' ');
              if (t.wascleaning === true) {
                text(' ');
                if (s.descroll2 === 1) {
                  show(s.blowname, '$blowname');
                  text(' sighs from relief and ');
                  if (t.npc.deepxp >= 60) {
                    text('takes your cock deep down her throat almost instantly');
                  } else {
                    text("starts licking your cockhead's underside with her shivering tongue");
                  }
                  html(
                    ". You're also relieved over finally having her mouth working your manhood without forcing yourself to hold anything back. Letting her clean your balls like that was, after all, painfully arousing. <br>" +
                      '<br>' +
                      " Most of your filth has ended up inside her belly by now, making the girl's task a bit less nauseating. She's actually able to do a half-decent blowjob, despite having to go through with a bittersweet ball-licking as her first meal this morning.  ",
                  );
                }
                text(' ');
                if (s.descroll2 === 2) {
                  show(s.girlname, '$girlname');
                  html(
                    " takes one last, good lap over your cock's underside, before pushing it past her shivering lips. Her entire body is actually shaking, either from arousal, relief, or just from the foresight of having to go through yet another nauseating experience. <br>" +
                      '<br>' +
                      " You're getting your cock juicily blown, however, and she works your glans meticulously for over ten minutes before taking a short break to catch her breath. ",
                  );
                }
                text(' ');
                if (s.descroll2 >= 3) {
                  text(
                    "Two strings of saliva cling to the girl's chin as she jerks away from your pungent ball-sack and looks at you with a mix of relief and disgust. ",
                  );
                  show(s.blowname, '$blowname');
                  html(
                    " doesn’t say anything, however. She just bends over, sticks her butt out, and casually takes your throbbing shaft past her lips. It looks like she's sheathing a hunting knife, and she does it surprisingly deep. <br>" +
                      '<div class="tex10px"><br></div>' +
                      " You're blessed with a ten-minute session that blows away all the steam you've built up during the earlier cleaning session. It's fantastic in every way. Just not the feeling of her warm mouth, but also the sight of her bobbing head working away over your cock. ",
                  );
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll2 === 1) {
                  show(t.blownames, '_blownames');
                  text(
                    " entire body shivers as it's forced to inhale the musky scent surrounding your genitals. But a deep breath it all it takes for the girl to muster enough mental strength and take the stinking shaft past her lips ",
                  );
                  if (t.npc.deepxp >= 60) {
                    text('all the way down to the back of her throat');
                  } else {
                    text("and begin working the cockhead's tip with her tongue");
                  }
                  html(
                    '. <br><div class="tex10px"><br></div>' +
                      ' The following three minutes are rather nauseating. She retches several times, and even holds her nose to get through the worst part of it. After five minutes, ',
                  );
                  show(t.blownames, '_blownames');
                  html(
                    " managed to swallow most of the salty bitterness, which transforms the blowjob into a rather normal experience that'll leave a nice feeling of satisfaction. <br>" +
                      '<div class="tex10px"><br></div><strong>Your hygiene has improved!</strong> ',
                  );
                  s.masterfilth += 5;
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  show(s.blowname, '$blowname');
                  text(
                    ' has to mentally prepare herself for the daunting task ahead. But she pulls through and takes your reeking shaft ',
                  );
                  if (t.npc.deepxp <= 59) {
                    text('surprisingly');
                  }
                  html(
                    ' deep down her throat almost immediately. <br><br>' +
                      " The following fifteen minutes are both pleasant and arousing. Her tongue works wonders all over your shaft and the sensation of her shivering lips creates a satisfaction that'll make a lasting impact throughout the day.  ",
                  );
                  if (s.masterwill <= 89 && s.descroll >= 2) {
                    html('<br><br>The scene in front of you has increased your <strong>WILLPOWER (+1)</strong>!');
                    s.masterwill += 1;
                  }
                  text('  ');
                }
                text(' ');
                if (s.descroll2 >= 3) {
                  show(s.blowname, '$blowname');
                  text(' frowns as she grabs your reeking shaft and pulls it toward her mouth. ');
                  if (s.cock >= 2) {
                    text(
                      "It's a very lust-inducing sight, seeing her small hands lifting such a massive manhood, almost like she's handling a large sledgehammer inside a smithery. ",
                    );
                  } else {
                    text(
                      "It's so filthy that strings of old precum create a slimy web between it and your lower belly after she's clasped her hands around the thing.",
                    );
                  }
                  html(
                    '<br><br>' +
                      ' You then get to experience a fantastic twenty minutes of shivering, wet lips that work your manhood thoroughly. ',
                  );
                  show(s.blowname, '$blowname');
                  text(
                    " does a good job overcoming her nausea, like it's just a new kind of flavor she has to assimilate with her tastebuds. ",
                  );
                }
                text(' ');
              }
              text(' ');
            } else {
              text('  ');
              if (t.wascleaning === true) {
                text(' ');
                if (s.descroll2 === 1) {
                  show(s.blowname, '$blowname');
                  text(' smiles at you and nods obediently before taking the ');
                  if (s.cock >= 3) {
                    text('massive');
                  }
                  text(' shaft past her lips and down her throat. ');
                  if (t.npc.deepxp <= 59) {
                    html(
                      'It goes a bit too far, however, causing her to cough violently and splatter a burst of tears over your stomach. <br>' +
                        '<br>' +
                        " She's probably just eager to get this thing done with, as her jaws are cramping from overexertion already. The girl is however at it right away again, blowing your cock like it's a dinner she needs to finish before someone else takes it. ",
                    );
                  } else {
                    text(
                      " The girl's skills at deepthroating your manhood doesn’t disappoint you – she moves it in and out of her gullet like a warrioress sheathes and unsheathes her sword. ",
                    );
                  }
                  text('  ');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  show(s.blowname, '$blowname');
                  html(
                    " takes one last mouthful of balls before she ascends to the top of your shaft and pushes it past her lips. Her tongue goes at it right away, dancing around your cock's over- and underside like it's a pole at Furry's tavern. <br>" +
                      '<br>' +
                      " After five minutes of monotonous but pleasant blowing, the girl shifts her focus to your cockhead, which she explores thoroughly with every part of her mouth. You're left with an almost electrical feeling of satisfaction that'll give a slight bonus to everything you undertake for the first half of today. ",
                  );
                  if (s.masterwill <= 89 && s.descroll >= 2) {
                    html('<br><br>The scene in front of you has also increased your <strong>WILLPOWER (+1)</strong>!');
                    s.masterwill += 1;
                  }
                  text(' ');
                  s.goodstart = true;
                  text('  ');
                }
                text(' ');
                if (s.descroll2 >= 3) {
                  show(s.blowname, '$blowname');
                  html(
                    " swallows the gathering of salty ball-sweat that's still lingering in her mouth and moves her lips up right above your cockhead. After smiling submissively, she takes it in one gulp and sheathes it slowly down to the back of her throat. <br>" +
                      '<br>' +
                      " The following fifteen minutes are a dreamy experience that almost pulls you back into a deep sleep. You feel your slave's lips moving diligently up and down your shaft, while her tongue dances all over its underside, like a little mouse climbing a haal-tree. ",
                  );
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll2 === 1) {
                  show(s.blowname, '$blowname');
                  html(
                    " smiles at you but doesn’t seem to be in a hurry. She massages your ball-sack and let out a cascade of arouse-inducing breaths all over your groin, like she's preparing you for a sacred ritual. <br>" +
                      '<br>' +
                      " It grows to an almost painful experience eventually, while still being overwhelmingly pleasant. You have to motion the girl to start if you're not gonna cum prematurely like a wuss that's just discovered the world of sexual pleasure. ",
                  );
                }
                text(' ');
                if (s.descroll2 === 2) {
                  show(s.blowname, '$blowname');
                  html(
                    " yawns and looks at you with a dreamy gaze that's hard to interpret. She could either be overwhelmed by arousal herself, or just still be weary from rising early in the morning. <br>" +
                      '<br>' +
                      " She goes right at it, however, gulping your shaft with surprisingly deep swallows that make you both satisfied and pleased. The experience also leaves you with an almost electrical feeling of pleasure, that'll give a slight bonus to everything you undertake for the first half of today. ",
                  );
                  s.goodstart = true;
                  text(' ');
                }
                text(' ');
                if (s.descroll2 >= 3) {
                  show(s.blowname, '$blowname');
                  html(
                    ' gets up on her knees, stretches her slender body to its full extent, and then dives down over your hardon like an elegant eagle. <br>' +
                      '<br>' +
                      "Her show blows you away right from the start. A thorough tongue dances around your manhood like it's a sacred totem, and her hands shift between massaging your ball-sack and stroking diligently over your belly. <br>" +
                      '<br>' +
                      " The act continues for almost twenty minutes and leaves you with a feeling of pure satisfaction. The girl's hands work with surprising assiduousness, pulling your ",
                  );
                  if (s.cock >= 2) {
                    text('large');
                  }
                  html(
                    " shaft like it's a milking machine. But it's all done in a good way that doesn’t hurt or feel too stressful.  <br>" +
                      '<br>',
                  );
                  if (t.blowxp <= 24) {
                    text("You're surprised by ");
                    show(t.blownames, '_blownames');
                    text(
                      " effort. She's not that very skilled when it comes to blowing a man, so this is really a sign that she's getting the hang of it.",
                    );
                  } else {
                    show(t.blownames, '_blownames');
                    text(
                      " effort doesn’t surprise you, however, as she's getting rather experienced when it comes to blowing a man.",
                    );
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text('  ');
          } else {
            text(' ');
            if (t.wascleaning === true) {
              text(' ');
              if (s.descroll2 === 1) {
                text("Like two sheep following their shepherd's cane, ");
                show(s.girlname, '$girlname');
                text(' and ');
                show(s.avIn_girlname, '$avIn_girlname');
                text(
                  " end their scrupulous cleaning duties and gulp your manhood from two different directions. One of the girls takes the cockhead deep into her mouth, while the other folds her lips around the root of your shaft. You're instantly blown away and can't stop your legs from trembling. ",
                );
                if (s.happiness >= 10 && s.masterlove >= 40 && s.scarefactor <= 1) {
                  show(s.girlname, '$girlname');
                  text(" snickers at your surprised reaction to the wonderfulness she's able to summon over you.");
                }
                html(
                  '<br><br>' +
                    " They continue to work your cock for almost twenty minutes. And every minute gives you a new sort of experience from having so many variables that constantly alter the course of how you'd perceive a normal blowjob. ",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                if (s.masterfilth <= 15) {
                  text(
                    'The two girls instantly pull their bitter-filled mouths away from your ball-sack and dive down over your cockhead instead. They almost look like two wrool cats fighting over leftovers on the street when trying to push the manhood past their lips. But you suspect that both just want this ordeal to end as quickly as possible. ',
                  );
                } else {
                  show(s.girlnames, '$girlnames');
                  text(
                    " lips are shivering as she pulls her mouth away from the ball-sack she's been working meticulously for the last ten minutes. ",
                  );
                  show(s.avIn_girlname, '$avIn_girlname');
                  text(
                    ' on the other hand has had a more lenient task and finds the strength to take your cockhead in her mouth and start blowing it right away. Her sister soon joins in, with her tongue taking long strokes along the shaft, not caring that it constantly ends up over ',
                  );
                  show(s.avIn_girlnames, '$avIn_girlnames');
                  text(
                    ' lips. A mix of precum, sweat, and spit from two slaves soon form a bubbling mess that streams down along the sides of your balls.',
                  );
                }
                html(
                  '<br><br>' +
                    ' Another ten glorious minutes then pass. And you have to fight hard not to cum prematurely. It would actually be tough to hold back your cum even if your slaves would possess no form of oral experience whatsoever. The scene in front of you is enough to pull out even the most resilient load from a man. ',
                );
              }
              text(' ');
              if (s.descroll2 >= 3) {
                show(s.girlname, '$girlname');
                html(
                  " has to stretch her back before she's able to continue, but her sister is right at it, gulping your manhood with a pair of wet, reddish lips that've already done such a good work this morning. <br>" +
                    '<br>',
                );
                if (s.age <= 19 && s.avIn_age <= 19) {
                  text('The two young women');
                } else {
                  text('The two girls');
                }
                text(
                  ' then move in unison to push this act further to its climax. And you have to admit that they do a rather good effort together',
                );
                if (s.oralxp <= 19 || s.avIn_oralxp <= 19) {
                  text(' despite the lacking skill from at least one of your slaves');
                } else {
                  text(' thanks to both being experienced in the art of oral pleasures');
                }
                text('.  ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.masterfilth <= 19) {
                text(' ');
                if (s.descroll2 === 1) {
                  text(
                    'The two girls look at each other, with their daunting task right in front of them. After a moment of hesitation, ',
                  );
                  show(s.girlname, '$girlname');
                  html(
                    " goes down first and takes the musky top of your penis in her mouth. She's not able to hold back a retch as the foulness explodes inside her, but her sister's firm hold on the back of her head enables the girl to pull through and assimilate the bitterness after a couple of seconds. <br>" +
                      '<br>',
                  );
                  show(s.avIn_girlname, '$avIn_girlname');
                  html(
                    " soon joins in, and you're blown away immediately by their frantic work. It's highly pleasant, at least for you. <br>" +
                      '<br>The ',
                  );
                  if (s.age <= 19 && s.avIn_age <= 19) {
                    text('young women');
                  } else {
                    text('women');
                  }
                  text(
                    ' are however constantly frowning and yelping as they explore and move deeper into the bitter crevasses of your manhood. Even the most resilient and devoted cocksucker would have trouble keeping her bodily reactions at bay in a situation like this. ',
                  );
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text("They've both had time to discover the putrid smell from your lower parts by now");
                  if (s.likesadist <= 49 && s.willpower >= 1) {
                    text(', and ');
                    show(s.girlname, '$girlname');
                    text(" looks at you with a nauseating gaze when you tell them what's about to happen");
                  } else {
                    text(', but that doesn’t seem to bother ');
                    show(s.girlname, '$girlname');
                    text(
                      ' at all. She smiles at you submissively, ready to perform whatever her master tells her to do',
                    );
                    if (t.ass === true) {
                      text(
                        ". The girl heeds you command and sticks her butt out as she moves down toward the thing that's about to blow her away",
                      );
                    }
                  }
                  html(
                    '. <br><br>' +
                      ' The following fifteen minutes feel like floating in a tranquil river, as the two girls blow away every last tension from your body. ',
                  );
                }
                text(' ');
                if (s.descroll2 >= 3) {
                  if (s.avIn_likesadist <= 49 && s.willpower >= 1) {
                    text("The girl's look at each other, and then back at you. A second later, ");
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(
                      " frowns as her sister gently pushes her forward. It's a silent nudge, pleading her to be the first who gulps that nauseating shaft of yours.",
                    );
                  } else {
                    text('Both you and ');
                    show(s.girlname, '$girlname');
                    text(' allows ');
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(" to be the first girl who tastes her master's sweat-covered shaft");
                    if (s.cock >= 3) {
                      text(
                        ". And it's a terribly large thing that's rising up in front of her, forcing the trembling girl to contemplate over which part to gulp first.",
                      );
                    } else {
                      text(', that looks like a rising serpent, growing larger and larger for every passing second.');
                    }
                    html('<br><br> But ');
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(
                      ' doesn’t seem to mind. She takes the cockhead obediently in her mouth and forces it all the way down her throat at once, causing a loud retch that almost deafens her sister.',
                    );
                  }
                  html(
                    '<br><br>' +
                      " The following twenty minutes cannot be compared to even the most expensive orgy at Furry's tavern. It's a divine experience in every way. Its' the crystallized essence of a male body's most appreciated state of physical stimulation. You get to experience the whole palette of what it means to be a master to obedient slaves – deep gulps, shivering lips, and prodding hands that move in unison with the slurps of two wonderful mouths. ",
                  );
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll2 === 1) {
                  if (s.age <= 19 && s.avIn_age <= 19) {
                    text(
                      'The two young women, eager to either get their share of manhood or just finish this as quickly as possible, fail to synchronize their movements when diving down on your shaft. It takes almost a minute before they have satisfying rhythm; ',
                    );
                    show(s.girlname, '$girlname');
                    text(' munching at the top and ');
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(' slurping and licking further down. ');
                  } else {
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(' takes the initiative to kiss ');
                    show(s.girlname, '$girlname');
                    text(
                      " before they move down, causing a surge of arousal to shoot up inside you. Then, they're at it right away, slurping and tasting your throbbing manhood like it's a lollipop at Redhaven market.",
                    );
                  }
                  html(
                    '<br><br>' +
                      " Fifteen minutes then quickly pass, leaving you both satisfied and fully awake. The girls lose their focus a couple of times but you're quick to steer their heads back into a pleasurable position. The fact that a thick layer of spit covers your cock perhaps makes it a bit tricky to handle. ",
                  );
                }
                text(' ');
                if (s.descroll2 === 2) {
                  show(s.avIn_girlname, '$avIn_girlname');
                  text(' dives down first but leaves the left part of your shaft for ');
                  show(s.girlname, '$girlname');
                  html(
                    ". She comes from a different angle, perfectly synchronized with how her sister's holding her mouth, and satiates your lower cockhead with a frantic tongue that leaves no part untouched. <br>" +
                      '<br>' +
                      " You're immensely aroused and feel like a very fortunate master. But it's not about your slaves' skills. It's about having two girls at the same time, and the arsenal of surprises this can produce during a blowjob. ",
                  );
                }
                text(' ');
                if (s.descroll2 >= 3) {
                  if (s.avIn_likesadist <= 49 && s.avIn_willpower >= 1) {
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(
                      ' takes the initiative and gulps your shaft after letting out a deep sigh of morning weariness. She doesn’t push it past her uvula, but holds it in her mouth and cradles the cockhead gently with her tongue.',
                    );
                  } else {
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(
                      ' smiles at you and pushes the entire shaft down her throat at once, causing ripples of cramps to move through her body in response to the choking sensation. Despite this, she does it again, and again, just like an obedient cock-whore who knows her place in your bed.',
                    );
                    t.good = true;
                  }
                  text(' ');
                  show(s.girlname, '$girlname');
                  text(' soon joins the show and gets a share of your manhood by taking turns with her sister. ');
                  if (t.good === true) {
                    text('The new star doesn’t deepthroat like ');
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(', but does at least a satisfying effort to please you.');
                  } else {
                    text(
                      "The new star is considerably more eager than her sister, and churns her master's cock a bit further down her throat, giving you a varying experience that's surprisingly pleasing.",
                    );
                  }
                  html(
                    '<br><br> The following fifteen minutes create a tremendously gratifying show in front of you. ',
                  );
                  if (s.masterwill <= 34) {
                    html(
                      'It makes you feel a lot better about yourself, and gives a good, permanent boost to your <strong>' +
                        'WILLPOWER</strong>.',
                    );
                    s.masterwill += 1;
                  } else {
                    html(
                      "It makes you feel like a king, with obedient minions below your feet, serving their master's desires in every way possible. The feeling is unfortunately not enough to raise your <strong>" +
                        'WILLPOWER</strong> this time.',
                    );
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          text(' ');
          s.moblow = 1;
          text(' ');
        }
        text(' ');
        if (s.raanaLaraTitfuckV16120 === true && s.action === 4) {
          html(
            " Your cock slides through the tight channel of Lara's breasts, slick with spit, and she keeps them crushed together so you never lose that soft grip. Every stroke makes her chest jump. She looks wrecked already: flushed cheeks, wet mouth, green eyes fixed on what you are doing to her, like nothing else in the bed matters.<br>" +
              '<br>' +
              'She licks her lips and lets out a shaky moan, then presses her tits even higher, pleading without shame. The head of your cock bumps her chin. She chases it with her tongue, eyes closing for a second at the taste, then opening again so you can see exactly how much she wants this.<br>' +
              '<br>Lara:  <em>' +
              "Mmh, Master… yes. Just like that. Fuck my tits. Don't stop, please. I love having your cock right here.</em>" +
              ' ',
          );
          s.tempstamina -= 5;
          text(' ');
          if (s.oralxp <= 49 && s.weatherroll <= 5) {
            s.oralxp += 1;
          }
          text(' ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          text(' ');
          if (s.blowgirl === 1) {
            s.oralwear += 1;
          }
          text(' ');
        } else if (s.action === 4) {
          text(' ');
          if (t.call === 1) {
            text(' ');
            if (s.descroll2 === 1) {
              html(' <strong>You: </strong> ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll === 1) {
                  text("Good… But we're not done yet. Go on.");
                }
                text(' ');
                if (s.descroll === 2) {
                  text('Good girl. Yeah, this is so perfect…');
                }
                text(' ');
                if (s.descroll === 3) {
                  if (s.masterfilth <= 19) {
                    text(
                      "This isn’t so bad. Tasting your master like this. Go on. We're not done yet. I have some juice left in my balls.",
                    );
                  } else {
                    text("Go on. There's a treat coming, perhaps, but it's not due yet.");
                  }
                }
                text(' ');
                if (s.descroll === 4) {
                  text("Wonderful. Now, go on… We're not done yet.");
                }
                text(' ');
              });
              html('<br><br>');
              show(s.blowname, '$blowname');
              html(
                " takes a deep breath and continues with her chore, slurping, licking, and sucking your shaft like it's her breakfast. <br>" +
                  '<br>' +
                  " You try to control yourself by stopping the girl when a surge of precum starts tunneling up through your penis, forcing her to go through an accumulating monotonousness that's putting its strain on her neck. ",
              );
              s.tempstamina -= 3;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(" You close your eyes and drift away even further, signaling that you're not done with ");
              show(s.blowname, '$blowname');
              html(
                " anytime soon. She gets the point and continues blowing you with an increasing sloppiness, that's both messy and arousing. <br>" +
                  '<br>',
              );
              if (s.descroll <= 2) {
                html('At one point, the girl looks up at you and says:<br><br>');
              }
              text(' ');
              if (s.descroll >= 3) {
                el('strong', {}, () => {
                  show(s.blowname, '$blowname');
                  text(': ');
                });
              }
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.masterlove >= 60 || s.willpower <= 0 || s.likesadist >= 50) {
                  text(' ');
                  if (s.descroll === 1) {
                    text('Mmh… You like this, ');
                    show(s.callname, '$callname');
                    text('? (smile)');
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text('Mmm… I love satisfying you with my tongue, ');
                    show(s.callname, '$callname');
                    text('… You taste so good… ');
                    if (s.masterfilth <= 19) {
                      text('(Faint gulp of disgust).');
                    }
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text('Mmmppph…. Yes… I love your cock…');
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text('Mmm… (slurp) (slurp)…');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll === 1) {
                    text("It's taking forever… I'm beginning to cramp…");
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text('Mmm… (sigh) Will you cum soon?');
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text('Mmm… (slurp) Ooouf!');
                  }
                  text(' ');
                  if (s.descroll === 4) {
                    text('Mppph… (slurp) Mmmh… (slurp)…');
                  }
                  text(' ');
                }
                text(' ');
              });
              html(
                '<br><br>' +
                  " The girl reinvigorates her efforts after another couple of minutes, either from arousal or from getting really sick of blowing you. The increased pace turns your hardon reddish from scraping teeth and tightly sealed lips, but it's too fantastic to interrupt right now. ",
              );
              s.stampoints -= 1;
              text(' ');
              s.oralwear += 1;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('You spread your legs even further apart, motioning ');
              show(s.blowname, '$blowname');
              html(' to continue her blowjob. <br><br>');
              if (t.blowsadist <= 29 && t.blowwillpower >= 1) {
                text(
                  "The girl finds your act a bit degrading, however, causing her to let out a troublesome moan in response to the now rather lengthy act you're pulling her through. She follows your desire eventually, and buries her face again in the throbbing warmth of her master's genitals.",
                );
              } else {
                text(
                  "And the girl follows your will without interruptions, ready to satisfy her master's cock throughout the day if that'd be your wish. Her slurping obedience is nothing else than pristine.",
                );
              }
              html('<br><br> Another twenty minutes then pass, causing ');
              show(s.blowname, '$blowname');
              text(
                " some serious reddishness around her lips, that've now been working steadily over every part of your groin. ",
              );
              s.oralwear += 5;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('You don’t signal that ');
              show(s.blowname, '$blowname');
              html(
                " should end her morning chore anytime soon, hoping she'll continue the act without succumbing to fatigue or overexertion. And the girl actually carries on with surprising diligence. <br>" +
                  '<br>' +
                  "Your slave's oral techniques are a bit watered out by now, but her tongue movements still give you tremendous pleasure that'll leave a lasting mark during the first half of this day. ",
              );
              s.goodstart = true;
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              html(
                "The two girls continue with what they're doing, hopefully oblivious to how much time that has actually passed. <br>" +
                  '<br>' +
                  " Their joint effort eases their growing fatigue and dreariness somewhat, as they're able to take turns on who's working your shaft from the top down. They continue with this strategy for several minutes, which is delightfully pleasing for the one they're blowing. Two eager tongues. And two pairs of deliciously wet lips.  ",
              );
              s.tempstamina -= 3;
              text(' ');
              s.oralwear += 2;
              text('  ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              html("You moan out loud, seemingly satisfied by the girls' effort: <br><br>");
              el('em', {}, () => {
                text(' ');
                if (s.descroll === 1) {
                  text('Ahh… So fucking nice. Go on. Take it slower.');
                }
                text(' ');
                if (s.descroll === 2) {
                  text('Not too fast. I don’t wanna cum just yet.');
                }
                text(' ');
                if (s.descroll === 3) {
                  text(
                    "This is so nice. Don’t work it too hard, though. I know you're hungry for my spunk, but I don’t want this to end.",
                  );
                }
                text(' ');
                if (s.descroll === 4) {
                  if (s.hunger <= 10 && s.avIn_hunger <= 10) {
                    text(
                      "I know you're starving, and there’s gonna be some spunk for you if you behave. But we're not done yet. Take it easy. Slowdown.",
                    );
                  } else {
                    text("Hey, slow down. We're not done yet.");
                  }
                }
                text(' ');
              });
              html(
                '<br><br>' +
                  ' The girls heed your command, although with a slight notion of disappointment. At least one of them just want to get on with the day and finish this act as quickly as possible. <br>' +
                  '<br>' +
                  " In either way, their warm mouths bless you with another fantastic 20 minutes when they work your shaft from two different directions, producing an almost painful sensation. Your cock's aching for an ejaculation!   ",
              );
            }
            text(' ');
            if (s.descroll2 >= 3) {
              html(
                "As you spot a couple of seconds of dreary hesitation, you rise to a sitting position, grab the girls' heads, and pull them gently down toward your groin again. They understand that they're not finished. <br>" +
                  '<br>' +
                  " You have no trouble reinvigorating their efforts, however, and they continue working your shaft like it's a contest to see who gets the first drops of spunk in her mouth. ",
              );
              if (s.willpower >= 60) {
                html('<br><br>');
                show(s.girlnames, '$girlnames');
                html(' <strong>WILLPOWER (-1)</strong> has decreased! ');
                s.willpower -= 1;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.weatherroll <= 5 && s.oralxp <= 49) {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Oral skill (+1)</strong> has increased! ');
            s.oralxp += 1;
            text(' ');
          }
          text(' ');
          addmins(18);
          text(' ');
          s.daycount += 3;
          text(' ');
          if (s.blowgirl === 1) {
            s.tempstamina -= 2;
            s.oralwear += 1;
          }
          text(' ');
          if (s.avIn_blowgirl === 1) {
            s.avIn_tempstamina -= 2;
            s.oralwear += 1;
          }
          text(' ');
        }
        text(' ');
        if (s.raanaLaraTitfuckV16120 === true && s.action === 5) {
          html(
            ' Lara holds her breasts locked around your shaft and works them with you, lifting, squeezing, guiding every thrust into the heat of her cleavage. Spit shines on her skin. Your cock disappears between her tits and comes back out against her tongue, and she meets it every time, licking the head, kissing it, moaning into it like she cannot get enough.<br>' +
              '<br>' +
              'Her face is pure need. Brows drawn, mouth open, a desperate little smile breaking through whenever you push deep enough to reach her lips. She looks up at you and begs, voice thin, tits offered, body laid out for you to use.<br>' +
              '<br>Lara:  <em>' +
              "Master… please. Harder. Fuck them. I woke up wanting this. I want your cock between my tits until you can't take it anymore.</em>" +
              ' ',
          );
          addmins(12);
          text(' ');
          s.daycount += 2;
          text(' ');
          if (s.cums !== 0 && s.cums !== 1) {
            s.cums = 1;
          }
          text(' ');
        } else if (s.action === 5) {
          text(' ');
          if (t.call === 1) {
            text(' ');
            if (s.descroll2 === 1) {
              text('You force ');
              show(s.blowname, '$blowname');
              html(
                " to continue for yet another ten minutes, despite a growing notion of exhaustion from your slave. It's remedied by taking a firm hold around her neck, both to invigorate the girl's efforts and ascertain her that she stops only when you deem her finished.  <br>" +
                  "<br> The dominant act makes her even more weary and sore, however. And it's not even noon yet. <br>" +
                  '<br>' +
                  ' Suddenly, as she gulps your cock amazingly deep, the first squirt of manjuice starts tunneling its way up your shaft. <br>' +
                  '<br><strong>You need to cum!</strong> ',
              );
              s.tempstamina -= 2;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(' ');
              show(s.blowname, '$blowname');
              html(
                ' is only able to blow you for another ten minutes before a surge of spunk starts tunneling its way up your shaft. <br>' +
                  '<br><strong>You need to cum right now!</strong> ',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              show(s.blowname, '$blowname');
              html(
                ' continues blowing you with monotone techniques that now begin to show her failing endurance. <br>' +
                  '<br>' +
                  "But it's not boring in any way. This is exactly what you want after such a lengthy act of oral devotion.  <br>" +
                  '<br><strong>' +
                  'Then finally, you have to release yourself, after fighting the urge to cum for over five minutes!</strong>' +
                  ' ',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(' ');
              show(t.blownames, '_blownames');
              html(
                " body endures another fifteen minutes of tedious work over your cockhead, slurping, sucking, and tasting it thoroughly. Her efforts have turned into a rather sloppy mess by now. The girl's failure to keep her mouth closed has formed a pool of spit underneath your thighs, and a coat of sticky saliva now covers your entire genital area. <br>" +
                  '<br>' +
                  ' But it feels good, having that warm mouth of hers skidding around, up and down over your slime-drenched cock.  <br>' +
                  '<br> Suddenly, a burst of precum joins the sludge of bodily fluids! <br><br><strong>' +
                  'You need to cum right now!</strong> ',
              );
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              html(
                'The girls continue their work for another ten minutes, moving more determinedly now when they begin to feel the first salty drops of precum forming on your cockhead. <br>' +
                  '<br>',
              );
              show(s.girlname, '$girlname');
              html(
                ' does the most work on top, moving her tongue in thorough swipes over your glans, while her sister resorts to kindling your balls inside her mouth. <br>' +
                  "<br><strong>Suddenly, a growing surge tells you that it's time to spray your load!</strong> ",
              );
              s.top = 1;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              html(
                'Another ten meditative minutes go by, feeling like just a second and an eternity of bliss at the same time.  <br>' +
                  '<br>' +
                  " By now, a beautiful, glistening hue of sweat covers both girls, who are obviously weary after such a lengthy act of oral devotion. Despite this, they perform adequately, either aroused enough or too afraid of what might happen if they'd disappoint their master.  <br>" +
                  '<br>',
              );
              show(s.avIn_girlname, '$avIn_girlname');
              text(' focuses mostly on your cockhead, while ');
              show(s.girlname, '$girlname');
              html(
                " jumps between your shaft and ball-sack. They look like two synchronized assembly workers who've had the same assignment for thirty years. <br>" +
                  '<br><strong>' +
                  'Suddenly, a slush of cum starts building up, and you feel an immediate urge to cum!</strong> ',
              );
              s.top = 2;
              text(' ');
              s.tempstamina -= 2;
              text(' ');
              s.avIn_tempstamina -= 2;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(' Suddenly, ');
              show(s.girlname, '$girlname');
              text(' takes the lead after ');
              show(s.avIn_girlname, '$avIn_girlname');
              html(
                " begins to show signs of overwhelming weariness. She blows your cockhead like it's a candy bar, while looking submissively at you all the time.  <br>" +
                  '<br><strong>The scene eventually becomes too much, summoning forth a massive surge of cum!</strong> ',
              );
              s.top = 1;
              text(' ');
              s.tempstamina -= 2;
              text(' ');
              s.avIn_tempstamina -= 2;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              html(
                " There's no mercy today, for either girl. While still being gentle and non-violent, you pull their sweat-covered heads closer to your groin, signaling that you want more of the good stuff. And they get to it, despite a growing lack of endurance. <br>" +
                  '<br>',
              );
              show(s.avIn_girlname, '$avIn_girlname');
              html(
                ' is the one who ends up over your cockhead, which she blesses with slow-moving tongue strokes, fueled by the last strains of energy left in her body. <br>' +
                  '<br> But feeling the soft texture of ',
              );
              show(s.avIn_girlnames, '$avIn_girlnames');
              text(' mouth, combined with ');
              show(s.girlnames, '$girlnames');
              html(
                ' lapping tongue over your ball-sack, eventually becomes too much. <br><br><strong>' +
                  'You need to cum right now!</strong> ',
              );
            }
            html("<br><br> Which lucky girl gets to taste her master's spunk this morning? ");
          }
          text(' ');
          addmins(12);
          text(' ');
          s.daycount += 2;
          text(' ');
          if (s.cums !== 0 && s.cums !== 1) {
            text(' ');
            if (s.blowgirl === 1 && s.avIn_blowgirl === 1) {
              text(' ');
              s.cums = 0;
              text(' ');
            } else {
              text(' ');
              s.cums = 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.raanaLaraTitfuckV16120 === true && s.action === 6 && s.goodjob !== true) {
          text(' ');
          t.npc.cumface += 1;
          html(
            " You bury your cock between Lara's tits and cum. It hits hard, thick ropes spilling over the top of her breasts, striping her throat, her chin, her open mouth. She does not let go. She keeps her tits squeezed tight around you while you keep coming, and the next pulses land higher: across her cheek, over her nose, into her hair, a heavy white mess painted through the hairs and down one side of her face.<br>" +
              '<br>' +
              'She gasps, then laughs, wrecked and shining, tongue out to catch what she can. Cum drips from her lower lip onto the slick valley of her breasts. She smears nothing away. She holds herself there, covered, looking up at you like this is exactly what she asked for.<br>' +
              '<br>Lara:  <em>' +
              "Yes, Master… all of it. Cover me. My tits, my face… gods, there's so much. Thank you.</em> ",
          );
        } else if (s.action === 6 && s.goodjob !== true) {
          text(' ');
          if (s.cums === 1) {
            text('  ');
            t.npc.cummouth += 1;
            text(' ');
            if (t.call === 1) {
              text(' ');
              if (t.blowxp <= 19) {
                text(' ');
                if (s.descroll2 === 1) {
                  text(' You surprise ');
                  show(s.blowname, '$blowname');
                  text(' with your ');
                  if (s.cum >= 2) {
                    text('massive');
                  }
                  html(
                    " ejaculation, and she can't control herself when the salty sludge sprays straight into her mouth. <br>" +
                      '<br>' +
                      ' The girl jumps back, with sticky goo streaming down over her body. The jizm makes a deplorable mess on your bed, which will be the first thing ',
                  );
                  show(s.blowname, '$blowname');
                  html(' needs to tend to after this is over. <br><br>');
                  if (s.willpower <= 10) {
                    s.descroll3 -= 1;
                  }
                  if (s.willpower <= 0) {
                    s.descroll3 -= 1;
                  }
                  if (s.willpower >= 40) {
                    s.descroll3 += 1;
                  }
                  el('strong', {}, () => {
                    show(s.blowname, '$blowname');
                    text(': ');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    if (s.descroll3 <= 1) {
                      text("I… I'm sorry, sir… I will perform better next time, I swear.");
                    }
                    text(' ');
                    if (s.descroll3 === 2) {
                      text("I'm so sorry I couldn’t… Couldn’t hold it, ");
                      show(s.callname, '$callname');
                      text(". I'll do better next time.");
                    }
                    text(' ');
                    if (s.descroll3 === 3) {
                      text("I… Fuck… I didn’t mean to make such a mess. I'm sorry, ");
                      show(s.callname, '$callname');
                      text('…');
                    }
                    text(' ');
                    if (s.descroll3 === 4) {
                      text("God... That was awful… Sorry for the mess… I'll take care of it later.");
                    }
                    text(' ');
                    if (s.descroll3 === 5) {
                      text('You have to give me the heads-up next time, okay? That was not okay.');
                    }
                    text(' ');
                    if (s.descroll3 >= 6) {
                      text("Was that necessary? You have to fucking tell me when you're about to cum.");
                    }
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  html(
                    "The girl squints her eyes shut and squeezes her lips around your cockhead, trying desperately to hold the warm mess inside while you're pumping it into her mouth. <br>" +
                      '<br>' +
                      ' Unfortunately, your slave fails in her attempt. It looks like she pulls the plug from a bathtub when she, instead of swallowing, opens her mouth over your shaft and lets the sludge stream down over it like a thick coat of slime. <br>' +
                      '<br>',
                  );
                  if (s.willpower <= 10) {
                    s.descroll3 -= 1;
                  }
                  if (s.willpower <= 0) {
                    s.descroll3 -= 1;
                  }
                  if (s.willpower >= 40) {
                    s.descroll3 += 1;
                  }
                  el('strong', {}, () => {
                    show(s.blowname, '$blowname');
                    text(': ');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    if (s.descroll3 <= 1) {
                      text("(Cough) I… I'm so sorry, ");
                      show(s.callname, '$callname');
                      text('. I… I just couldn’t…');
                    }
                    text(' ');
                    if (s.descroll3 === 2) {
                      text("I… (Cough) I'm sorry, ");
                      show(s.callname, '$callname');
                      text(". I'll do better next time. I promise.");
                    }
                    text(' ');
                    if (s.descroll3 === 3) {
                      text("Wh… Fuck that was so disgusting. I'm sorry… I just couldn’t hold it.");
                    }
                    text(' ');
                    if (s.descroll3 === 4) {
                      text("I'm terribly sorry. I… I'll make your bed clean later. I promise.");
                    }
                    text(' ');
                    if (s.descroll3 === 5) {
                      text('Fuck… You didn’t give me any heads up. I wasn’t prepared.');
                    }
                    text(' ');
                    if (s.descroll3 >= 6) {
                      text("(Cough)… Fucking disgusting. You're making your own bed after this. I wasn’t prepared.");
                    }
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text(' ');
                  show(s.blowname, '$blowname');
                  text(' moans out loud as she feels the warm sludge fill up her mouth in ');
                  if (s.load >= 2) {
                    text('seven');
                  } else {
                    text('four');
                  }
                  html(
                    ' consecutive squirts. <br><br>' +
                      " She's able to keep it in, and eventually swallow the entire load in one, difficult gulp. ",
                  );
                  if (s.blowgirl === 1) {
                    text(' ');
                    include('Swallow');
                    text(' ');
                    if (s.descroll3 <= 2) {
                      s.oralxp += 1;
                      html('<br><br>');
                      show(s.girlnames, '$girlnames');
                      html(' <strong>Oral skill (+1)</strong> has increased! ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  show(t.blownames, '_blownames');
                  html(
                    ' prepared and gulps the warm sludge of semen hastily. <br><br>' +
                      " Her eyes are watery and there's an obvious notion of nausea, but she's able to contain herself and even smile at you after getting the last viscous slime down her gullet. <br>" +
                      '<br>',
                  );
                  if (s.willpower <= 10) {
                    s.descroll3 -= 1;
                  }
                  if (s.willpower <= 0) {
                    s.descroll3 -= 1;
                  }
                  if (s.willpower >= 40) {
                    s.descroll3 += 1;
                  }
                  el('strong', {}, () => {
                    show(s.blowname, '$blowname');
                    text(': ');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    if (s.descroll3 <= 0) {
                      text('Thank you, ');
                      show(s.callname, '$callname');
                      text(". Now I've had my breakfast. (Smile)");
                    }
                    text(' ');
                    if (s.descroll3 === 1) {
                      text('Mmh… That was… yummy… ');
                      if (s.likeoral <= 29) {
                        text('(disgusting frown)');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.descroll3 === 2) {
                      text('Oh… I got it… I took all of it…');
                    }
                    text(' ');
                    if (s.descroll3 === 3) {
                      text('Mmh… Are you satisfied now, ');
                      show(s.callname, '$callname');
                      text('?');
                    }
                    text(' ');
                    if (s.descroll3 === 4) {
                      text("I hope I've pleased you now, sir. I have chores to do. Am I excused?");
                    }
                    text(' ');
                    if (s.descroll3 === 5) {
                      text('There… Now maybe you wanna do something for me?');
                    }
                    text(' ');
                    if (s.descroll3 >= 6) {
                      text('Alright. Now you owe me one, okay? (Smile)');
                    }
                    text(' ');
                  });
                  text(' ');
                  t.goodjob = true;
                  text(' ');
                  if (s.blowgirl === 1) {
                    text(' ');
                    include('Swallow');
                    text(' ');
                  } else {
                    text(' ');
                    s.avIn_semenswallowed += 10;
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (t.blowxp >= 40) {
                  s.descroll2 += 1;
                }
                text(' ');
                if (s.descroll2 === 1) {
                  text('Your jizm hits ');
                  show(s.blowname, '$blowname');
                  html(
                    ' unprepared and she gets some of it stuck over her windpipe as she takes a breath at the wrong moment. The girl coughs violently and creates a deplorable mess all over your bed after discharging the remaining spunk. <br>' +
                      '<br>',
                  );
                  if (s.willpower <= 10) {
                    s.descroll3 -= 1;
                  }
                  if (s.willpower <= 0) {
                    s.descroll3 -= 1;
                  }
                  if (s.willpower >= 40) {
                    s.descroll3 += 1;
                  }
                  el('strong', {}, () => {
                    show(s.blowname, '$blowname');
                    text(': ');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    if (s.descroll3 <= 1) {
                      text("Aww… Sh… (Cough) I'm sorry, ");
                      show(s.callname, '$callname');
                      text(". It got in my throat. I'll clean up after we're finished. I promise.");
                    }
                    text(' ');
                    if (s.descroll3 === 2) {
                      text("(Cough) Shit… I'm so sorry, ");
                      show(s.callname, '$callname');
                      text('. I didn’t mean to… ');
                      if (t.cumaddict === true) {
                        text('I really needed that.');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.descroll3 === 3) {
                      text('I… I don’t know what to say. (Cough) I… It got stuck in my throat. ');
                      if (t.cumaddict === true) {
                        text('And I needed it so badly…');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.descroll3 === 4) {
                      text('(Cough) Fuck! That was disgusting. You have to tell me next time, okay? ');
                      if (t.cumaddict === true) {
                        text("I… I don't want to miss anything.");
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.descroll3 >= 5) {
                      text('What the fuck are you doing? I wasn’t ready! (Cough) ');
                      if (t.cumaddict === true) {
                        text('You know I needed that…');
                      }
                      text(' ');
                    }
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text('You shoot a surprisingly large load of jizm straight up ');
                  show(t.blownames, '_blownames');
                  html(
                    ' palate. It fills her mouth completely, and you feel her tongue bathe around in the bubbling cum as it continues to massage the underside of your cock for a moment. <br>' +
                      '<br> She soon swallows the load in a perfectly controlled manner',
                  );
                  if (t.cumaddict === true) {
                    text(' - followed by a facial expression of total ecstasy');
                  }
                  text('. ');
                  if (s.willpower <= 10) {
                    s.descroll3 -= 1;
                  }
                  if (s.willpower <= 0) {
                    s.descroll3 -= 1;
                  }
                  if (s.willpower >= 40) {
                    s.descroll3 += 1;
                  }
                  html('<br><br>');
                  el('strong', {}, () => {
                    show(s.blowname, '$blowname');
                    text(': ');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    if (s.descroll3 <= -1) {
                      text("I hope I've satisfied you, ");
                      show(s.callname, '$callname');
                      text('. And that you get a really good day.');
                    }
                    text(' ');
                    if (s.descroll3 === 0) {
                      text('May the Gods bless you, ');
                      show(s.callname, '$callname');
                      text('. Thank you.');
                    }
                    text(' ');
                    if (s.descroll3 === 1) {
                      text('There… Thank you, ');
                      show(s.callname, '$callname');
                      text('. Thank you for providing me with breakfast.');
                    }
                    text(' ');
                    if (s.descroll3 === 2) {
                      text("I hope you're satisfied, ");
                      show(s.callname, '$callname');
                      text('?');
                    }
                    text(' ');
                    if (s.descroll3 === 3) {
                      text("Mmmh… I hope I've satisfied you…");
                    }
                    text(' ');
                    if (s.descroll3 === 4) {
                      text('There… Now, I need to go. I have some chores. Okay?');
                    }
                    text(' ');
                    if (s.descroll3 >= 5) {
                      text("Man, you're salty today (Smile). Alright, I have other stuff to do. Catch you later.");
                    }
                    text(' ');
                  });
                  text(' ');
                  t.goodjob = true;
                  text(' ');
                  if (s.blowgirl === 1) {
                    text(' ');
                    include('Swallow');
                    text(' ');
                  } else {
                    text(' ');
                    s.avIn_semenswallowed += 10;
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  show(s.blowname, '$blowname');
                  html(
                    ' has to close her eyes and focus on holding her lips tightly sealed around your shaft as you start painting her palate with a nauseating amount of hot spunk. <br>' +
                      '<br>' +
                      ' She takes it like a professional, however, without spilling anything on the bed or over your legs. <br>' +
                      '<br> After gulping the last tendrils of slime, ',
                  );
                  show(s.blowname, '$blowname');
                  text(" looks up at you and smiles, searching for confirmation that she's performed adequately.  ");
                  if (t.cumaddict === true) {
                    html("<br><br>The girl also looks unusually relieved, as if she's just taken a hit of denaar.");
                  }
                  text(' ');
                  t.goodjob = true;
                  text(' ');
                  if (s.blowgirl === 1) {
                    text(' ');
                    include('Swallow');
                    text(' ');
                  } else {
                    text(' ');
                    s.avIn_semenswallowed += 10;
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 >= 4) {
                  text(' ');
                  show(s.blowname, '$blowname');
                  text(' continues uninterrupted as you shoot her mouth full of warm manjuice in ');
                  if (s.load <= 2) {
                    text('five');
                  } else {
                    text('eight');
                  }
                  html(
                    ' consecutive squirts. She works her mouth up and down in complete unison with each one of them, and pulls away at precisely the right moment before your cock turns too sensitive. <br>' +
                      '<br>',
                  );
                  if (s.willpower <= 10) {
                    s.descroll3 -= 1;
                  }
                  if (s.willpower <= 0) {
                    s.descroll3 -= 1;
                  }
                  if (s.willpower >= 40) {
                    s.descroll3 += 1;
                  }
                  el('strong', {}, () => {
                    show(s.blowname, '$blowname');
                    text(': ');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    if (s.descroll3 <= -1) {
                      text('Thank… Thank you, ');
                      show(s.callname, '$callname');
                      text('. I wish you a very good day today.');
                    }
                    text(' ');
                    if (s.descroll3 === 0) {
                      text('I love the taste of your cum in the morning, ');
                      show(s.callname, '$callname');
                      text('. Thank you.');
                    }
                    text(' ');
                    if (s.descroll3 === 1) {
                      text(' ');
                      t.ran = random(1, 3);
                      text(' ');
                      if (t.ran === 1) {
                        text("Mmh… You're extra spicy today, ");
                        show(s.callname, '$callname');
                        text('. Thank you.');
                      }
                      text(' ');
                      if (t.ran === 2) {
                        text('I love the taste of your cum, ');
                        show(s.callname, '$callname');
                        text('. Thank you very much.');
                      }
                      text(' ');
                      if (t.ran === 3) {
                        text('Mmh, I hope you have a perfect day, ');
                        show(s.callname, '$callname');
                        text('.');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.descroll3 === 2) {
                      text('I hope I gave you a good start today, ');
                      show(s.callname, '$callname');
                      text('.');
                    }
                    text(' ');
                    if (s.descroll3 === 3) {
                      text("There. I hope you're satisfied. ");
                      if (s.scarefactor <= 1) {
                        text('(Smiling)');
                      }
                    }
                    text(' ');
                    if (s.descroll3 === 4) {
                      text('Mmh… I hope that was satisfying enough.');
                    }
                    text(' ');
                    if (s.descroll3 >= 5) {
                      text("Oh, I'm good at this. Consider yourself a very lucky guy. (Cocky smile)");
                    }
                    text(' ');
                  });
                  text(' ');
                  t.goodjob = true;
                  text(' ');
                  if (s.blowgirl === 1) {
                    text(' ');
                    include('Swallow');
                    text(' ');
                  } else {
                    text(' ');
                    s.avIn_semenswallowed += 10;
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
            } else {
              text(' ');
              if (s.av1 === true) {
                text(' ');
                if (s.top === 1) {
                  text('  ');
                  if (s.descroll3 === 1) {
                    text("You decide to let the girl who's already at it take your load. After all, she deserves it.");
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text('You force ');
                    show(s.girlnames, '$girlnames');
                    text(
                      ' head down even harder over your cock, and start shooting her little mouth with a nauseating amount of jizm that paints her palate completely white.',
                    );
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    show(s.girlname, '$girlname');
                    text(
                      ' really deserves it, after working your cockhead in such a fantastic way. You grab her temples and start shooting her mouth full of oozing jizm.',
                    );
                  }
                  text(' ');
                  if (s.descroll3 >= 4) {
                    show(s.girlname, '$girlname');
                    html(
                      ", who's working so enthusiastically over your cockhead, is the one who gets to taste her master's treat. <br>" +
                        '<br>' +
                        'After spraying her tongue with two drops of precum, you release your entire load in her mouth and fill it completely.',
                    );
                  }
                  text(' ');
                } else {
                  text('  ');
                  if (s.descroll3 <= 1) {
                    text('You suspect that ');
                    show(s.girlnames, '$girlnames');
                    text(
                      " not interested in tasting her master's spunk today, but she's not the one who decides who gets what. You shove ",
                    );
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(' away, grab ');
                    show(s.girlname, '$girlname');
                    html(
                      ' by her neck, and pull the startled slave down over your cock instead. <br><br>' +
                        ' The switching takes too long, though, causing the first squirt to spray over ',
                    );
                    show(s.girlnames, '$girlnames');
                    text(" face before you're able to dump the rest in her mouth. ");
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text('You push ');
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(' away and pull ');
                    show(s.girlname, '$girlname');
                    text(
                      ' down over your cock instead. The startled girl gets to taste a surprisingly large amount of jizm that fills her mouth up completely in ',
                    );
                    if (s.load === 1) {
                      text('four');
                    } else {
                      text('nine');
                    }
                    text(' consecutive squirts.');
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text('You beckon ');
                    show(s.girlname, '$girlname');
                    text(' to place herself next to ');
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(
                      ", who's blowing you so diligently. When you feel your load thrusting itself up your shaft, which accidentally dumps the first squirt inside ",
                    );
                    show(s.avIn_girlnames, '$avIn_girlnames');
                    text(' mouth, you shift their places and shoot the rest of the bubbling mess straight over ');
                    show(s.girlnames, '$girlnames');
                    text(' tongue instead.');
                  }
                  text(' ');
                  if (s.descroll3 >= 4) {
                    show(s.avIn_girlnames, '$avIn_girlnames');
                    html(
                      " performed well, but her sister is the one who's tasked with taking their master's load this morning. <br>" +
                        '<br> You push your more enthusiastic slave away and pull ',
                    );
                    show(s.girlname, '$girlname');
                    text(
                      ' toward your cockhead, which you plow through her lips the moment you begin ejecting a surprisingly large load of cum. ',
                    );
                  }
                  text(' ');
                }
                text(' ');
                t.swallower = 1;
                text(' ');
                t.blowxp = s.oralxp;
                text(' ');
              } else {
                text(' ');
                if (s.top === 1) {
                  text('  ');
                  if (s.descroll3 === 1) {
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(" probably needs a taste of her master's jizm better than ");
                    show(s.girlname, '$girlname');
                    text(', so you pull away your more diligent slave and force ');
                    show(s.avIn_girlnames, '$avIn_girlnames');
                    html(
                      ' head down over your shaft instead. <br><br>' +
                        ' A bubbling mess of spunk fills up her mouth completely a couple of seconds later. ',
                    );
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text('You decide to shove ');
                    show(s.girlname, '$girlname');
                    text(' away and pull ');
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(
                      ' over your cockhead instead, just seconds before dropping a large load of oozing jizm inside her mouth. ',
                    );
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(" won't get away that easily. You push ");
                    show(s.girlname, '$girlname');
                    text(
                      " aside and snatch her sister up from below instead. The startled girl ends up with her mouth over your cockhead, which ejaculates a large load of cum right up her palate just a second after you've forced her to gulp ",
                    );
                    if (s.cock >= 3) {
                      text('the monstrous thing');
                    } else {
                      text('it');
                    }
                    text('.');
                  }
                  text(' ');
                  if (s.descroll3 >= 4) {
                    show(s.girlnames, '$girlnames');
                    html(
                      " been a good girl, but she won't get a treat from her master today, instead, you let her exchange places with her sister, who looks startled when you pull her down over your cockhead. <br>" +
                        '<br> Then, with ',
                    );
                    show(s.girlname, '$girlname');
                    text(' gulping your ball-sack, you spray ');
                    show(s.avIn_girlnames, '$avIn_girlnames');
                    text(
                      " mouth full of hot jizm. Her sister's able to feel the contractions moving through your scrotum, perhaps thinking herself lucky that she's not the one who gets your load this morning. ",
                    );
                  }
                  text(' ');
                } else {
                  text('  ');
                  if (s.descroll3 === 1) {
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(
                      " is such a good girl, so you decide that she'll be the lucky one today. Her mouth fills up with spunk a couple of seconds later, as you spray it with an impressive seven squirts that's been growing idly in your prostate during the night.",
                    );
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(
                      ' is lucky today when you decide to provide her with some delicious manjuice, which you spray straight into her mouth in five huge squirts.',
                    );
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text(
                      'Servitude should always pay off, so you decide to reward your most enthusiastic slave this morning. ',
                    );
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(
                      ' feels how your hands wrap themselves around her temples just seconds before you fill her mouth with ',
                    );
                    if (s.load === 1) {
                      text('three');
                    } else {
                      text('seven');
                    }
                    text(' large squirts.');
                  }
                  text(' ');
                  if (s.descroll3 >= 4) {
                    text('You let yourself drift away just seconds before a large amount of sperm starts filling ');
                    show(s.avIn_girlnames, '$avIn_girlnames');
                    text(
                      ' mouth. Both of you are surprised by the massiveness of your load, which paints her mouth in a coat of sticky goo.',
                    );
                  }
                  text(' ');
                }
                text(' ');
                t.swallower = 2;
                text(' ');
                t.blowxp = s.avIn_oralxp;
                text(' ');
              }
              html('<br><br>');
              if (t.blowxp <= 19) {
                text(' ');
                if (s.descroll2 === 1) {
                  html(
                    'The surprised girl is unfortunately not skilled enough to hold it down. <br><br>' +
                      'She coughs the entire mess up just a second later, and splatters your bed, her sister, and your legs with the white sludge instead. <br>' +
                      '<br>',
                  );
                  if (t.swallower === 2) {
                    el('strong', {}, () => {
                      show(s.avIn_girlname, '$avIn_girlname');
                      text(': ');
                    });
                  } else {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(': ');
                    });
                  }
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    if (s.avIn_willpower >= 10) {
                      text('  ');
                      if (s.descroll3 === 1) {
                        text("Oooow… (Cough) I'm sorry…");
                      }
                      text(' ');
                      if (s.descroll3 === 2) {
                        text("(Cough) Fu… Wh… Oh, I'm sorry.");
                      }
                      text(' ');
                      if (s.descroll3 === 3) {
                        text("(Cough) Th… That was disgusting… I'm sorry, but I couldn’t swallow it.");
                      }
                      text(' ');
                      if (s.descroll3 === 4) {
                        text('(Cough) I… (Cough) I wasn’t prepared. Sorry, but I just couldn’t.');
                      }
                      text(' ');
                      if (s.descroll3 === 5) {
                        text('Th… (Cough) That was awful. I could never had swallowed that filth!');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      if (s.descroll3 === 1) {
                        text("I… I'm sorry, ");
                        show(s.avIn_callname, '$avIn_callname');
                        text('. Please, don’t… (Cough) Don’t punish me.');
                      }
                      text(' ');
                      if (s.descroll3 === 2) {
                        text("(Cough) I… I'm terribly sorry. I'll clean it up… Don’t worry.");
                      }
                      text(' ');
                      if (s.descroll3 === 3) {
                        text('(Cough) Th… Thank you for giving me your spunk, ');
                        show(s.avIn_callname, '$avIn_callname');
                        text('. Sorry I couldn’t hold it down.');
                      }
                      text(' ');
                      if (s.descroll3 === 4) {
                        text('Th… (Cough) Thank you, ');
                        show(s.avIn_callname, '$avIn_callname');
                        text(". Sorry I wasn’t strong enough to swallow. I'll do better next time.");
                      }
                      text(' ');
                      if (s.descroll3 === 5) {
                        text(
                          "Oh, I'm so sorry. Please, I'll… I'll clean it up after we're done. It will never happen again. I swear.",
                        );
                      }
                      text(' ');
                    }
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  html(
                    "Unfortunately, the girl's not able to hold in down, causing a considerable amount of the mess to splatter all over your lower body instead. <br>" +
                      '<br> This was not a good way to end this fine moment. ',
                  );
                }
                text(' ');
                if (s.descroll2 === 3) {
                  html(
                    ' The girl really tries to gulp it all down, and succeeds, if not counting the string of cum that seeps through her lips right before she swallows. <br>' +
                      '<br> What a good girl! ',
                  );
                  if (t.swallower === 2) {
                    text(' ');
                    s.avIn_semenswallowed += 10;
                    text(' ');
                    if (s.descroll3 <= 2) {
                      s.avIn_oralxp += 1;
                      html('<br><br>');
                      show(s.avIn_girlnames, '$avIn_girlnames');
                      html(' <strong>Oral skill (+1)</strong> has increased! ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    include('Swallow');
                    text(' ');
                    if (s.descroll3 <= 2) {
                      s.oralxp += 1;
                      html('<br><br>');
                      show(s.girlnames, '$girlnames');
                      html(' <strong>Oral skill (+1)</strong> has increased! ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text(
                    'The girl outperforms herself, despite the rather hurried ejaculation she had to experience. After letting the sludge extrude itself completely from your manhood, she swallows the entire load in one gulp. ',
                  );
                  if (t.swallower === 2) {
                    text(' ');
                    s.avIn_semenswallowed += 10;
                    text(' ');
                    if (s.descroll3 <= 2) {
                      s.avIn_oralxp += 1;
                      html('<br><br>');
                      show(s.avIn_girlnames, '$avIn_girlnames');
                      html(' <strong>Oral skill (+1)</strong> has increased! ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    include('Swallow');
                    text(' ');
                    if (s.descroll3 <= 2) {
                      s.oralxp += 1;
                      html('<br><br>');
                      show(s.girlnames, '$girlnames');
                      html(' <strong>Oral skill (+1)</strong> has increased! ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll2 === 1) {
                  if (s.avIn_oralxp >= 50) {
                    text(
                      "The girl is trained enough to take a man's spunk without even a flicker of hesitation. She eyes you obediently as you empty yourself inside her and takes it all in one, quick gulp.",
                    );
                  } else {
                    html(
                      "The girl should know how to take a man's spunk, but something nauseating causes her to spit it all out over your bed instead, causing a deplorable mess that'll take at least an hour to clean up. <br>" +
                        '<br> A fantastic moment with a bad ending.',
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text(
                    'The girl takes your load, obediently and professionally, with a gulp that only leaves her chin trembling slightly for a couple of seconds. ',
                  );
                  if (t.swallower === 2) {
                    text(' ');
                    s.avIn_semenswallowed += 10;
                    text(' ');
                    if (s.descroll3 <= 2) {
                      s.avIn_oralxp += 1;
                      html('<br><br>');
                      show(s.avIn_girlnames, '$avIn_girlnames');
                      html(' <strong>Oral skill (+1)</strong> has increased! ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    include('Swallow');
                    text(' ');
                    if (s.descroll3 <= 2) {
                      s.oralxp += 1;
                      html('<br><br>');
                      show(s.girlnames, '$girlnames');
                      html(' <strong>Oral skill (+1)</strong> has increased! ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text(
                    'The girl lingers over your cock, giving you enough time to squirt out every last remaining drop of semen. She removes her mouth in just the right time and swallows your load with ease. ',
                  );
                  if (t.swallower === 2) {
                    text(' ');
                    s.avIn_semenswallowed += 10;
                    text(' ');
                    if (s.descroll3 <= 2) {
                      s.avIn_oralxp += 1;
                      html('<br><br>');
                      show(s.avIn_girlnames, '$avIn_girlnames');
                      html(' <strong>Oral skill (+1)</strong> has increased! ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    include('Swallow');
                    text(' ');
                    if (s.descroll3 <= 2) {
                      s.oralxp += 1;
                      html('<br><br>');
                      show(s.girlnames, '$girlnames');
                      html(' <strong>Oral skill (+1)</strong> has increased! ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text(
                    'The girl knows how to please a man, both before, during, and after a blowjob. She pulls out at precisely the right moment, leaving your cock sparkling clean, and swallows the load submissively in front of you. ',
                  );
                  if (t.swallower === 2) {
                    text(' ');
                    s.avIn_semenswallowed += 10;
                    text(' ');
                    if (s.descroll3 <= 2) {
                      s.avIn_oralxp += 1;
                      html('<br><br>');
                      show(s.avIn_girlnames, '$avIn_girlnames');
                      html(' <strong>Oral skill (+1)</strong> has increased! ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    include('Swallow');
                    text(' ');
                    if (s.descroll3 <= 2) {
                      s.oralxp += 1;
                      html('<br><br>');
                      show(s.girlnames, '$girlnames');
                      html(' <strong>Oral skill (+1)</strong> has increased! ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          s.moblow = 2;
          text(' ');
          addmins(6);
          text(' ');
          s.daycount += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event1 === true) {
        text(' ');
        if (s.event === 1) {
          text(' ');
          if (s.action >= 2) {
            text(' Stop blowing and clean my balls. ');
          }
          text(' ');
          if (s.action <= 1) {
            text(' ');
            if (s.descroll3 <= 3) {
              text(' You spread your legs and look at ');
              if (t.call === 1) {
                text('the girl');
              } else {
                text('the girls');
              }
              html(' with a dreamy gaze: <br><br>');
            }
            text(' ');
            if (t.call === 1) {
              text(' ');
              if (s.descroll3 === 1) {
                html(
                  '<em>' +
                    'Take a good sweep with your tongue before we begin. I want you to lick my balls and give my cock a good rundown first.</em>' +
                    ' ',
                );
              }
              text(' ');
              if (s.descroll3 === 2) {
                html("<em>You know what I like, right? Your tongue cleaning my ball-sack. We'll start there.</em> ");
              }
              text(' ');
              if (s.descroll3 === 3) {
                html('<em>Give my ball-sack a good sweep before we begin.</em> ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll3 === 1) {
                html(
                  '<em>' +
                    'I want two tongues working my ball-sack and cockhead before we begin. Give them a good swipe.</em> ',
                );
              }
              text(' ');
              if (s.descroll3 === 2) {
                html(
                  '<em>' +
                    'Get your little asses on either side of me. I want you to clean my cockhead and my balls really good before we begin.</em>' +
                    ' ',
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                html(
                  '<em>' +
                    'Both of you, get down between my legs and lick that ball-sack before we begin. I want it sparkling clean, okay?</em>' +
                    ' ',
                );
              }
              text(' ');
            }
            text(' ');
            if (t.call === 1) {
              text(' ');
              if (s.descroll3 === 4) {
                text('You motion for the girl to start licking your ball-sack before the actual blowjob begins.');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text(
                  'You tell the girl to go over your sweaty ball-sack with her tongue before starting the actual blowjob. ',
                );
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll3 === 4) {
                text(
                  'You motion for the two girls to go down with their tongues and give your sweaty groin a good sweep before the actual blowjob starts.',
                );
              }
              text(' ');
              if (s.descroll3 === 5) {
                text(
                  'You order the two girls to go down with their tongues over your ball-sack before the actual blowjob begins.',
                );
              }
              text(' ');
            }
            html('<br><br>');
            if (t.call === 1) {
              text(' ');
              if (s.masterfilth <= 19) {
                text(' ');
                if (s.descroll === 1) {
                  if (s.descroll3 >= 4) {
                    text('Unfortunately, ');
                  }
                  show(s.blowname, '$blowname');
                  text(' hesitates as her nostrils fill up with the smell from your unwashed penis. ');
                  if (s.likesadist <= 49) {
                    text(
                      'But fearing that something much more unpleasant might happen if she refuses makes her go through with the act anyway.',
                    );
                  } else {
                    text(
                      "But it's just a physical barrier that she quickly overcomes. There's no doubt that the girl's turned on by your sickening act of forcing her to clean you with her tongue.",
                    );
                  }
                  html('<br><br> Fifteen ');
                  if (s.likesadist <= 49) {
                    text('grueling');
                  } else {
                    text('interesting');
                  }
                  text(' minutes pass, with ');
                  show(s.blowname, '$blowname');
                  html(
                    " deep down in the musky softness of your ball-sack, where she moves her lips like an old vacuum cleaner. The girl doesn’t leave a crevasse untouched, and gets to experience her master's entire palette of salty bitterness before you're satisfied with her effort. <br>" +
                      '<br><strong>Your hygiene has improved!</strong> ',
                  );
                  s.masterfilth += 5;
                  text('  ');
                  addmins(12);
                  text(' ');
                  s.daycount += 2;
                  text(' ');
                }
                text(' ');
                if (s.descroll === 2) {
                  text(' ');
                  if (s.likeoral >= 80 || s.likesadist >= 50) {
                    show(s.blowname, '$blowname');
                    text(
                      " doesn’t hesitate, despite the musky odor surrounding your penis. She's too turned on about the thought on lapping the groin of her master to even bother.",
                    );
                  } else {
                    text('The masculine smell from your penis hits ');
                    show(s.blowname, '$blowname');
                    text(
                      ' like a wall of fire. She pulls her head away and looks at you with distaste. But she somehow gathers herself and decides to pull through, landing her fist lap over the underside of your throbbing shaft.',
                    );
                  }
                  html(
                    '<br><br>' +
                      " The girl continues for almost 20 minutes. The bitterness causes her to frown repeatedly, however, like she's tasting a way-too-strong licorice at Redhaven Market. ",
                  );
                  if (s.likesadist >= 50 || s.likeoral >= 80) {
                    text(
                      "But she doesn’t mind. On the contrary, your sickening act of forcing the girl to clean her master's dirty manhood has raised her affection for kinky sex by a small degree",
                    );
                    s.likesadist += 1;
                  } else {
                    text(
                      "And her reluctance also forces you to pull her head down again and again, as she tries to stop the act before you're satisfied enough",
                    );
                  }
                  html('. <br><br><strong>Your hygiene has improved!</strong> ');
                  s.masterfilth += 5;
                  text('  ');
                  addmins(18);
                  text(' ');
                  s.daycount += 3;
                  text(' ');
                }
                text(' ');
                if (s.descroll >= 3) {
                  if (s.likeoral >= 80 || s.likesadist >= 50) {
                    show(s.blowname, '$blowname');
                    text(
                      ' inhales the muskiness that rises from your penis, almost appreciating it. She goes down with her tongue just a few seconds later, shivering from arousal and expectancy, hoping this will be as much enjoyable for her as it will be for you.',
                    );
                  } else {
                    show(s.blowname, '$blowname');
                    text(
                      " has to hide a retch as she inhales the muskiness that rises from her master's penis. It then takes a full minute before she's able to gather herself and bury her head in the warmness of your groin, that's throbbing from arousal.",
                    );
                  }
                  html(
                    '<br><div class="tex10px"><br></div>' +
                      " Almost twenty minutes pass, giving the girl enough time to lap every salty crevasse of your lower body clean. She's holding her butt out all the time, either unknowingly or from obedience, causing an atmosphere of divine lust that's very satisfying. <br>" +
                      '<div class="tex10px"><br></div><strong>Your hygiene has improved!</strong> ',
                  );
                  if (s.masterwill <= 34) {
                    html(
                      '<br><div class="tex10px"><br></div><strong>' +
                        'The scene has strengthened your low WILLPOWER by one point!</strong>',
                    );
                    s.masterwill += 1;
                  }
                  text(' ');
                  s.masterfilth += 5;
                  text('  ');
                  addmins(18);
                  text(' ');
                  s.daycount += 3;
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text(' ');
                  if (t.blowlove <= 39 || t.blowscarefactor >= 2) {
                    text(' ');
                    show(s.blowname, '$blowname');
                    text(
                      " smiles at you one last time, in a service minded way that's devoid of real affection, before landing the first lap over your warm manhood. You're able to feel her tongue working slowly and meticulously deeper down between your balls, in a way that's unfortunately also lacking in devotion.",
                    );
                  } else {
                    text(
                      "The girl looks at you, smiling genuinely, before landing the first lap over your groin with surprising devotion. She's holding your cock in a soft, lust-inducing way while working her tongue pleasantly between each one of your balls. The sensation cannot be described; it's feels almost like an army of angels that cradle you in a swirling, tryptamine dream.",
                    );
                  }
                  html('<br><br> Almost 25 minutes pass, under which ');
                  show(s.blowname, '$blowname');
                  text(
                    " has enough time to go over your groin with her wet lips in every possible way. She's covered your cock's under- and overside, and your balls, with a shiny coat of saliva when you finally deem her work satisfying enough to move on. ",
                  );
                  addmins(24);
                  text(' ');
                  s.daycount += 4;
                  text(' ');
                  if (t.cumaddict === true) {
                    t.ran = random(1, 4);
                    html('<br><br>');
                    el('strong', {}, () => {
                      show(t.girlname, '_girlname');
                      text(':');
                    });
                    text(' ');
                    el('em', {}, () => {
                      text(' ');
                      if (t.ran === 1) {
                        text('(Shivering voice) You want me to start blowing you? I need your cum…');
                      }
                      text(' ');
                      if (t.ran === 2) {
                        text("(Looks hungerly at your cock) That should've increased your load, ");
                        show(s.callname, '$callname');
                        text('. You want me to continue blowing you now?');
                      }
                      text(' ');
                      if (t.ran === 3) {
                        text(
                          "(Shivering, craving voice) Alright. I think I've earned your load now, Sir. Let me make you cum.",
                        );
                      }
                      text(' ');
                      if (t.ran === 4) {
                        text('(Shivering voice) Have I earned your cum now, Sir?');
                      }
                      text(' ');
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll === 2) {
                  if (t.blowlove <= 39 || t.blowscarefactor >= 2) {
                    show(s.blowname, '$blowname');
                    text(
                      " sighs as she understands that this won't end anytime soon, goes down hesitantly and wraps her tongue around the root of your cock. She starts moving it slowly from side to side, like a newly awakened snake, absorbing the first drops of salty sweat that'll soon fill her mouth completely.",
                    );
                  } else {
                    show(s.blowname, '$blowname');
                    text(
                      " smiles at you before moving down her tongue to the root of your shaft. She wraps her lips further around your manhood and starts working it with a thorough devotion that's highly satisfying. ",
                    );
                  }
                  html(
                    '<br><br>' +
                      " Almost fifteen minutes pass before you deem her finished. The girl gazes up at you with tired, reddish lips, looking like she's just gone through a two-hour blowjob at Redhaven market. ",
                  );
                  if (t.cumaddict === true) {
                    t.ran = random(1, 4);
                    html('<br><br>');
                    el('strong', {}, () => {
                      show(t.girlname, '_girlname');
                      text(':');
                    });
                    text(' ');
                    el('em', {}, () => {
                      text(' ');
                      if (t.ran === 1) {
                        text('MMhh… Your ballsack feels really full. You want me to empty it?');
                      }
                      text(' ');
                      if (t.ran === 2) {
                        text('(Shaky voice) Let me empty your ball sack. I need my morning fix.');
                      }
                      text(' ');
                      if (t.ran === 3) {
                        text("You're really hard. Allow me to make you cum. I… I'm desperate…");
                      }
                      text(' ');
                      if (t.ran === 4) {
                        text("(Sighs) There we go. Your ball sack is so huge. I need what's inside it. Please.");
                      }
                      text(' ');
                    });
                    text(' ');
                  }
                  text(' ');
                  s.oralwear += 5;
                  text(' ');
                  addmins(12);
                  text(' ');
                  s.daycount += 2;
                  text(' ');
                }
                text(' ');
                if (s.descroll >= 3) {
                  if (t.blowlove <= 39 || t.blowscarefactor >= 2) {
                    show(s.blowname, '$blowname');
                    text(
                      " moans uncomfortably as she understands this'll take longer than expected. She goes down, however, slowly and hesitantly, and you groan satisfactorily as her warmth embraces the root of your shaft. There's no doubt that this will be a juicy experience. ",
                    );
                  } else {
                    el('strong', {}, () => {
                      show(s.blowname, '$blowname');
                      text(': ');
                    });
                    el('em', {}, () => {
                      text("You're gonna enjoy this. Let my lips satisfy you, ");
                      show(s.callname, '$callname');
                      text('.');
                    });
                    html(
                      '<br><br>' +
                        "The girl smiles as she moves down and engulfs your cockhead with the wet warmness of her mouth. It's a tremendous experience, that grows in intensity for every new part of your groin that her tongue satiates.",
                    );
                  }
                  html(
                    '<br><br>' +
                      " The girl continues for over 15 minutes, lapping and slurping like she's forming a ceramic vase with her mouth. ",
                  );
                  show(s.blowname, '$blowname');
                  text(
                    " finally looks up after finishing her dutiful work, with lips shining surprisingly red, like she's tried to outperform herself. ",
                  );
                  if (t.cumaddict === true) {
                    t.ran = random(1, 4);
                    html('<br><br>');
                    el('strong', {}, () => {
                      show(t.girlname, '_girlname');
                      text(':');
                    });
                    text(' ');
                    el('em', {}, () => {
                      text(' ');
                      if (t.ran === 1) {
                        text('There you go, ');
                        show(s.callname, '$callname');
                        text('. (Desperate voice) Can I take your load now?');
                      }
                      text(' ');
                      if (t.ran === 2) {
                        text("(Desperate voice) Now, please, allow me to empty your sack. I… I need what's inside.");
                      }
                      text(' ');
                      if (t.ran === 3) {
                        text(
                          "(Desperate voice) Have I been a good girl? Allow me to take your load. I won't function well otherwise.",
                        );
                      }
                      text(' ');
                      if (t.ran === 4) {
                        text(
                          "(Shivering voice) You're so hard. So… full of cum. Please, allow me to empty your ball sack. ",
                        );
                      }
                      text(' ');
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.masterwill <= 34) {
                    html(
                      '<br><br>The scene has considerably strengthened your general well-being <strong>' +
                        '(WILLPOWER +1)</strong>. ',
                    );
                    s.masterwill += 1;
                    text('  ');
                  }
                  text(' ');
                  s.oralwear += 4;
                  text(' ');
                  addmins(18);
                  text(' ');
                  s.daycount += 3;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.masterfilth <= 19) {
                text(' ');
                if (s.descroll === 1) {
                  text(
                    'The two girls move down, slowly and hesitantly, before they hover over your pungent groin like a pair of confused dogs. ',
                  );
                  show(s.girlname, '$girlname');
                  text(' dives over your cockhead while ');
                  show(s.avIn_girlname, '$avIn_girlname');
                  html(
                    " tries her best to satisfy your lower parts, that still reeks from yesterday's sweat. <br><br>" +
                      " Over 20 heavenly minutes pass. You're instantly mesmerized as you look at the two bobbing heads below, trying to reach every filthy crevasse of your lower parts. They produce constant moans and sighs of discomfort and overwhelmed taste buds, but do a surprisingly meticulous work, that leaves you much less filthy than before they started.  <br>" +
                      '<br><strong>Your hygiene has improved.</strong> ',
                  );
                  s.masterfilth += 6;
                  text(' ');
                  addmins(24);
                  text(' ');
                  s.daycount += 4;
                  text(' ');
                  if (s.likesadist <= 9) {
                    s.scarefactor += 1;
                  }
                  text(' ');
                  if (s.avIn_likesadist <= 9) {
                    s.avIn_happiness -= 1;
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll === 2) {
                  show(s.girlname, '$girlname');
                  text(' and ');
                  show(s.avIn_girlname, '$avIn_girlname');
                  text(
                    ' move down, one of them rather hesitantly, and engulf a part each of your stomach-churning groin. ',
                  );
                  show(s.girlname, '$girlname');
                  text(
                    " is obviously hungrier today, as she takes the lead and strokes her entire outstretched tongue meticulously over your cock's underside even before ",
                  );
                  show(s.avIn_girlname, '$avIn_girlname');
                  html(
                    ' has reached your sweaty balls. <br><br>' +
                      " The salty bitterness creates sporadic retches of disgust during the following 15 minutes. But it's a delightful moment - at least for you. Feeling the long hair from two girls moving ticklishly over your lower body makes it hard not to force your shaft all the way down one of their throats. <br>" +
                      '<br><strong>Your hygiene has improved.</strong> ',
                  );
                  s.masterfilth += 5;
                  text('  ');
                  addmins(18);
                  text(' ');
                  s.daycount += 3;
                  text(' ');
                }
                text(' ');
                if (s.descroll >= 3) {
                  text(
                    "The two girls look at each other, like they're about to step into a stinking boulevard manhole. ",
                  );
                  if (s.masterage >= 46) {
                    text(
                      "And it's not far from it - having to clean an old man's reeking groin with their tongues is at least as stomach-churning as having to bathe in a sewer.",
                    );
                  }
                  html(
                    " However, they begin to move down, slowly and hesitantly, taking one piece of it each in their mouths, like they're distributing various parts of a boring job assignment. <br>" +
                      '<br>' +
                      ' An amazing 25 minutes then passes, with two diligent girls doing their duties despite the nauseating palette of muskiness they have to endure.  <br>' +
                      '<br><strong>Your hygiene has improved.</strong> ',
                  );
                  s.masterfilth += 6;
                  text(' ');
                  addmins(24);
                  text(' ');
                  s.daycount += 4;
                  text(' ');
                  if (s.likesadist <= 19) {
                    s.masterlove -= 2;
                    s.scarefactor += 1;
                    s.happiness -= 2;
                    if (s.willpower >= 20) {
                      s.willpower -= 1;
                    }
                  }
                  text(' ');
                  if (s.avIn_likesadist <= 19) {
                    s.avIn_masterlove -= 3;
                    s.avIn_scarefactor += 1;
                    s.avIn_happiness -= 2;
                    if (s.avIn_willpower >= 20) {
                      s.avIn_willpower -= 1;
                    }
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  show(s.girlname, '$girlname');
                  html(
                    " nods. Her sister follows her lead and both get to their assignment immediately with surprising diligence. They try to make the best of the situation, laughing and snickering quietly between themselves, while working your manhood in a way that's very pleasing. <br>" +
                      '<br>' +
                      " The threesome actually has a rather nice time together, and you're catapulted between various stages of ecstasy during the 20 minutes it takes for you to deem your slaves finished with their cleaning duties. ",
                  );
                  if (s.scarefactor >= 1 || s.avIn_scarefactor >= 2) {
                    html(
                      '<br><br><em><strong>' +
                        'The scene has slightly improved the somewhat lackluster situation between you and at least one of your slaves.</strong>' +
                        '</em>',
                    );
                    if (s.scarefactor >= 1) {
                      s.scarefactor -= 1;
                    }
                    if (s.avIn_scarefactor >= 1) {
                      s.avIn_scarefactor -= 1;
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll === 2) {
                  text(
                    'The girls nod obediently like two eager puppies, and then move down to your groin, which they begin to satiate in a highly gratifying way. ',
                  );
                  show(s.girlname, '$girlname');
                  text(' works wonders with her tongue around your ball-sack, while ');
                  show(s.avIn_girlname, '$avIn_girlname');
                  html(
                    " does what she can with your cock's under- and overside. <br><br>" +
                      " You're unable to control yourself for longer than ten minutes before signaling that their work is finished. The scene is impossible to endure. Your cock throbs painfully, in a way that's impossibly both unpleasant and divine. ",
                  );
                }
                text(' ');
                if (s.descroll >= 3) {
                  if (s.scarefactor >= 2 || s.avIn_scarefactor >= 2) {
                    text(
                      'There exists a notion of discontent among at least one of your slaves, probably left by your recent bad behavior. It spills over to her sister, and the duo of naked man-pleasers take a long time to move down and begin their work. But something finally gets them going, be it either a hidden arousal or just a wish to get this over with as quickly as possible.',
                    );
                    t.sad = true;
                  } else {
                    text(
                      "Trying their best to satisfy you, the duo of naked man-pleasers move down devotionally, stroking your legs and biting playfully around your pubes. It's almost impossible to endure, but also highly gratifying. Your price comes quickly, however, when you feel their tongues wrapping themselves around your mansack and cockhead like a hungry octopus.",
                    );
                  }
                  html(
                    '<br><br>' +
                      " The pleasantness dissolves every thought on the world outside, and you're able to drift away into a timeless state of bliss. You discover that almost 30 minutes have passed when your privates begin to ache from soreness and uncontrollable arousal. Your snapping fingers signal that you're pleased with their effort. <br>" +
                      '<br>',
                  );
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.event === 2) {
          text(' ');
          if (s.action >= 2) {
            html(' Stop blowing. More cleaning to do. Not satisfied. <br><br>');
          }
          text(' Continue cleaning my balls. ');
          s.event = 3;
          text(' ');
        }
        text(' ');
        s.event2 = true;
        text(' ');
        s.event1 = false;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.goodjob === true) {
      html(' <strong>You: </strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            "You're such a good girl. Taking my cum like that. We'll see if I'll have something nice for you today.",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('Excellent. Yes, I consider myself to be a very lucky guy indeed.');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text('Well done, ');
          show(s.blowname, '$blowname');
          text(". I'll most certainly owe you something for this.");
        }
        text(' ');
        if (s.descroll3 === 4) {
          text("You're really special. And good at what you're doing. A girl like you could go far.");
        }
        text(' ');
        if (s.descroll3 === 5) {
          text("What a good girl. Yeah. I'm really lucky to have to. You're perfect in every way. ");
        }
        text(' ');
      });
      s.skillroll = random(1, 100);
      s.chance = s.mastercharm;
      s.chance -= s.skillroll;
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
      if (s.masterlove <= 19) {
        s.chance -= 10;
      }
      if (s.scarefactor >= 2) {
        s.chance -= 10;
      }
      if (s.scarefactor >= 5) {
        s.chance -= 20;
      }
      if (s.masterlove >= 60) {
        s.chance += 15;
      }
      if (s.masterwill >= 60) {
        s.chance += 10;
      }
      if (s.manipulate >= 75) {
        s.chance += 10;
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.descroll <= 2) {
          text('Your words sound true and appreciative, giving ');
          show(s.blowname, '$blowname');
          text(" a slight boost to everything she'll undertake today. The girl responds ");
          if (s.willpower <= 19) {
            text('with a submissive voice');
          } else {
            text('in a positive tone');
          }
          text(':');
        }
        text(' ');
        if (s.descroll >= 3) {
          text(' The girl wipes some manjuice away from her lips and responds: ');
        }
        text(' ');
        el('em', {}, () => {
          html('<br><br>');
          if (t.blowwillpower <= 19) {
            text(' ');
            if (t.blowscarefactor >= 2 || t.blowlove <= 9) {
              text(' ');
              if (s.descroll3 === 1) {
                text('Ehm… Thank you… ');
                show(s.callname, '$callname');
                text(". That's very kind of you. I don’t demand much…");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('You… You should, ');
                show(s.callname, '$callname');
                text('. The two moons must have sent me to you.');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Ehm… No, ');
                show(s.callname, '$callname');
                text(
                  ". I… I'm fortunate to be your slave. That's all that matters. Perhaps you could show me some leniency in the future, that'd make this slave a lot happier.",
                );
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('I… I only want to serve you, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('Thank you for your kind words, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll3 === 1) {
                text('Thank you… The only thing you have to give me is your affection, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("I'm happy when you're happy, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("No, that's not necessary. All I want is my master's kindness. And you provide that already.");
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Oww… Thank you, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("That's very kind to say, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.blowscarefactor >= 2 || t.blowlove <= 9) {
              text(' ');
              if (s.descroll3 === 1) {
                text("Yeah, I really deserve that. It's not always a treat to leave here in your household you know.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('Ehm, thanks. I hope I could say the same about me and my position.');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Thanks. Well… Ehm, how about treating me better from now on?');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Ehm, thanks, I guess.');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("Thank you for your kind words. I hope you'll begin to cherish what you've got.");
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll3 === 1) {
                text("(Laughter) Thank you, dear. That wasn't too bad actually.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("I'm glad to hear that. I guess I'm rather lucky too. (Smile)");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Thanks. (Smile) A treat would be nice. Or a dinner date perhaps?');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text(
                  'Thank you. Well, I have some plans, actually. We could discuss that over dinner someday. (Smile)',
                );
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("(Blushing) Oww, thank you. I don’t know what to say. I'm glad you appreciate me.");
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
      if (s.chance <= 0) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Fail');
        html("<br><br> Your words don't carry the necessary weight to affect ");
        show(s.blowname, '$blowname');
        text(' right now. ');
        if (s.willpower <= 19) {
          text('But she responds satisfactorily anyway:');
        } else {
          text('She responds in a rather uninterested tone:');
        }
        text(' ');
        el('em', {}, () => {
          html('<br><br>');
          if (t.blowwillpower <= 19) {
            text(' ');
            if (t.blowscarefactor >= 2 || t.blowlove <= 9) {
              text(' ');
              if (s.descroll3 === 1) {
                text("Eh… I… I guess I'm… Thank you, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("(Fake smile) I… I'm lucky too…");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Thank you, kind master… I… I don’t demand much, though.');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('I… I… I know that my place is here with you. (Fake smile)');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('Th… Thank you, ');
                show(s.callname, '$callname');
                text(". You're so kind. (Fake smile)");
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll3 === 1) {
                text("I'm always happy after I've tasted you, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('And I am lucky too, of course. Living… here with you.');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Ehm… Thank you… I guess…');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Ow… You say so, ');
                show(s.callname, '$callname');
                text('? I didn’t know.');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('Very… Very kind of you to say so…');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.blowscarefactor >= 2 || t.blowlove <= 9) {
              text(' ');
              if (s.descroll3 === 1) {
                text("Well that'd be a change for once. I'd really deserve that.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('Hmm… Good for you…');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("Wow, that'd be a first. Thanks…");
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('(Awkward smile). You could never imagine what plans I have…');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("How… awkward… You think so, after all you've said to me? How nice of you. (Sarcastic smile)");
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll3 === 1) {
                text("Haha, I'll believe that when I see it.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("That's good for you. Good that someone's lucky around here. (Sarcastic smile)");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("I'll hug you when I see it…");
              }
              text(' ');
              if (s.descroll3 === 4) {
                text("Stop speaking like that. I've taken your load, not won the academy dancing contest…");
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("Haha, you sound so lame… You're just saying that because I took your load.");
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
      delete s.goodjob;
      text(' ');
    }
    text(' ');
    if (s.action === 7) {
      text(' ');
      if (s.descroll === 1) {
        text(
          "You lean back in your bed and let out a long sigh, feeling strangely pleased and at ease. Right now, life's not that bad.",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text('You pat ');
        if (s.blowgirl === 1 && s.avIn_blowgirl === 1) {
          text('both girls on their heads');
        } else {
          text('your diligent slave on the head');
        }
        text(' and fall back into your soft pillow for a while, feeling both drowsy and invigorated at the same time.');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'You lean back over your bed an almost fall asleep again, feeling terribly drowsy after having depleted yourself already.',
        );
      }
      text(' ');
      if (s.descroll >= 4) {
        text(
          'You let out a long grunt and fall back into your pillows, feeling very invigorated and proud about your life. ',
        );
      }
      text(' ');
      if (s.blowgirl >= 1) {
        html('<br><br>');
        s.like = s.likeoral;
        if (s.likesadist <= 9) {
          s.like -= 10;
        }
        if (s.likesadist >= 30) {
          s.like += 15;
        }
        if (s.likesadist >= 40) {
          s.like += 15;
        }
        if (s.likesadist >= 50) {
          s.like += 15;
        }
        if (s.masterlove <= 9) {
          s.like -= 12;
        }
        if (s.masterlove <= 19) {
          s.like -= 12;
        }
        if (s.masterlove <= 39) {
          s.like -= 12;
        }
        if (s.scarefactor >= 2) {
          s.like -= 10;
        }
        if (s.masterlove >= 60) {
          s.like += 10;
        }
        if (s.masterlove >= 80) {
          s.like += 25;
        }
        if (s.happiness >= 60) {
          s.like += 10;
        }
        t.singlelike = s.like;
        if (s.like <= 0) {
          text("It's obvious that ");
          show(s.girlnames, '$girlnames');
          text(
            ' only done this to please her master and not for her own sexual gratification, however. She looks very nauseous and uncomfortable while lying beside you on the bed and you perceive a faint retch from the girl as she tries to get her emotions straight. ',
          );
          s.happiness -= 2;
          s.arousal -= 5;
          t.bad = true;
          text(' ');
        }
        text(' ');
        if (s.like >= 1 && s.like <= 9) {
          show(s.girlname, '$girlname');
          text(
            ' put on a good show, because right now, with the taste of your sperm still inside her mouth, she looks noticeably disgusted. The girl even turns her head away when you try to catch her eyes. ',
          );
          s.happiness -= 1;
          s.arousal -= 5;
          text(' ');
          t.bad = true;
          text(' ');
        }
        text(' ');
        if (s.like >= 10 && s.like <= 29) {
          show(s.girlnames, '$girlnames');
          text(
            " lying motionless to your left, expressing neither discontent or satisfaction over what she's just gone through. It's pretty clear that she's done this out of ",
          );
          if (s.masterlove <= 69) {
            text('duty');
          } else {
            text('love');
          }
          text(' and not for her own sexual gratification, however. ');
          s.arousal -= 1;
          text(' ');
        }
        text(' ');
        if (s.like >= 30 && s.like <= 49) {
          show(s.girlname, '$girlname');
          text(
            ", who's lying motionless to your right, looks pretty satisfied with herself as well. She even smiles and nod approvingly when you catch her eyes, revealing that this has not been an unpleasant experience. ",
          );
        }
        text(' ');
        if (s.like >= 50 && s.like <= 79) {
          show(s.girlnames, '$girlnames');
          text(
            " looks very satisfied too and smiles at you when you land your eyes on her. It's obvious that she's enjoyed herself. ",
          );
        }
        text(' ');
        if (s.like >= 80) {
          show(s.girlnames, '$girlnames');
          text(
            " still shaking from arousal. It's obvious that she wouldn't mind taking this one step further. Too bad you've just depleted yourself. ",
          );
          s.masterlove += 1;
          s.happiness += 1;
          text(' ');
          t.good = true;
        }
        text('\t ');
      }
      text(' ');
      if (s.avIn_blowgirl >= 1) {
        html('<br><br>');
        s.like2 = s.avIn_likeoral;
        if (s.avIn_likesadist <= 9) {
          s.like2 -= 5;
        }
        if (s.avIn_likesadist >= 30) {
          s.like2 += 15;
        }
        if (s.avIn_likesadist >= 50) {
          s.like2 += 15;
        }
        if (s.avIn_masterlove <= 19) {
          s.like2 -= 12;
        }
        if (s.avIn_masterlove <= 39) {
          s.like2 -= 10;
        }
        if (s.avIn_scarefactor >= 2) {
          s.like2 -= 10;
        }
        if (s.avIn_masterlove >= 60) {
          s.like2 += 10;
        }
        if (s.avIn_masterlove >= 80) {
          s.like2 += 25;
        }
        if (s.avIn_happiness >= 60) {
          s.like2 += 10;
        }
        t.singlelike = s.like2;
        if (s.like2 <= 0) {
          text('Unfortunately, ');
          show(s.avIn_girlname, '$avIn_girlname');
          text(' has ');
          if (t.bad === true) {
            text('also');
          }
          text(
            " had a terrible experience. She's crawled up in a fetal position and shivers in disgust, with eyes tightly shut. ",
          );
          s.avIn_arousal -= 6;
          s.avIn_happiness -= 2;
          s.avIn_masterlove -= 1;
          text(' ');
        }
        text(' ');
        if (s.like2 >= 1 && s.like2 <= 9) {
          if (s.blowgirl === 1) {
            if (t.bad === true) {
              text('The same goes for ');
              show(s.avIn_girlname, '$avIn_girlname');
              text(
                ", who's also terribly appalled by what she's just been forced to endure. It's a good thing that she's so dutiful. A normal girl would never let herself go through such a heinous experience. ",
              );
            } else {
              show(s.avIn_girlname, '$avIn_girlname');
              text(
                ' feels a bit more relaxed, however, even if she doesn’t express any signs of finding this overly-cheerful. The girl can at least control herself.',
              );
            }
          } else {
            show(s.avIn_girlname, '$avIn_girlname');
            text(
              " hasn’t enjoyed herself at all, however. She's having trouble keeping herself from running to the bathroom and turns her head away when you try to catch her eyes.",
            );
          }
          s.avIn_arousal -= 4;
          s.avIn_happiness -= 1;
        }
        text(' ');
        if (s.like2 >= 10 && s.like2 <= 29) {
          show(s.avIn_girlname, '$avIn_girlname');
          text(
            " has parked herself at your left side, where she's crawled up in a fetal position underneath a blanket. She's expressionless, but doesn’t seem too overly disgusted by the whole act.",
          );
        }
        text(' ');
        if (s.like2 >= 30 && s.like2 <= 59) {
          show(s.avIn_girlname, '$avIn_girlname');
          text(" smiles at you as you catch her eyes. It's obvious that your little session hasn’t disgusted her");
          if (t.bad === true) {
            text(', at least.');
          }
          text(' She even laughs when you say something funny or make a witty remark.');
        }
        text(' ');
        if (s.like2 >= 60 && s.like2 <= 79) {
          if (t.bad === true) {
            text('Contrary to her sister, ');
          }
          show(s.avIn_girlname, '$avIn_girlname');
          text(' is ');
          if (t.good === true) {
            text('also ');
          }
          text(
            "remarkably affected by your lustful session and seems genuinely aroused by the long-drawn oral sojourn she's been pleasantly forced through. ",
          );
          s.avIn_arousal += 2;
          s.avIn_happiness += 1;
        }
        text(' ');
        if (s.like2 >= 80) {
          if (t.bad === true) {
            text('Contrary to her sister, ');
          }
          show(s.avIn_girlname, '$avIn_girlname');
          text(' ');
          if (t.good === true) {
            text('also ');
          }
          text(
            "bathes in a dreamy dimension of lust that'll leave a lasting mark on her for the rest of today. You can feel her body trembling in arousal, begging someone to penetrate her so that she can join you in the heavens of recent orgasms. ",
          );
          s.avIn_arousal += 6;
          s.avIn_happiness += 2;
          s.avIn_masterlove += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.action === 8) {
      text(' ');
      if (s.adpos !== 1) {
        text(' ');
        if (s.maidbreak === 1) {
          text(' You call on your designated maid to bring in some food for you and ');
          if (t.npc.status <= 3) {
            show(s.girlname, '$girlname');
          } else {
            text(' your ');
            show(t.callit, '_callit');
          }
          text(' . ');
        } else if (s.maidbreak >= 2) {
          text(' You call on one of your appointed maids and tell her to bring in some breakfast for you and ');
          if (t.npc.status <= 3) {
            show(s.girlname, '$girlname');
          } else {
            text(' your ');
            show(t.callit, '_callit');
          }
          text('. ');
        } else {
          text(' You leave the room for a couple of minutes and return with a large plate of food for you and ');
          show(s.girlname, '$girlname');
          text(' to eat. ');
        }
        t.ran = random(1, 3);
        html('<br><br>');
        if (t.ran === 1) {
          text(
            "You're able to enjoy two cups of coffee, cereals, cheese and a loaf of bread stuffed with berries and figs.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text("You'll be enjoying a large bowl of berries, two apples, a hearty can of coffee and some cornbread.");
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'Before you on the bed are two hot cups of coffee, dark bread with galdar ham and a bowl of delicious berries.',
          );
        }
        html('<br><br>');
        t.ran2 = random(1, 4);
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.masterlove <= 29 && s.willpower <= 5) {
            text(' ');
            if (t.ran2 === 1) {
              text('Wow (fake smile). This looks… delicious. Almost as delicious as you, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.ran2 === 2) {
              text('Oh, ');
              show(s.callname, '$callname');
              text(' doesn’t have to be so generous. Thank you.');
            }
            text(' ');
            if (t.ran2 === 3) {
              text('Wow. This looks f… fantastic, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.ran2 === 4) {
              text('You are a very kind Lord (fake smile).');
            }
            text(' ');
            t.badob = true;
            text(' ');
          } else if (s.masterlove >= 30 && s.masterlove <= 74) {
            text(' ');
            if (t.ran2 === 1) {
              text('Oh. Wow, thanks!');
            }
            text(' ');
            if (t.ran2 === 2) {
              text('Hmm… Interesting. I really need this coffee.');
            }
            text(' ');
            if (t.ran2 === 3) {
              text('Just what I needed. My mouth is a bit too salty.');
            }
            text(' ');
            if (t.ran2 === 4) {
              text('Oh, thanks, ');
              show(s.callname, '$callname');
              text('. Kind of you.');
            }
            text(' ');
          } else if (s.masterlove >= 75) {
            text(' ');
            if (t.ran2 === 1) {
              text('Aww. This is lovely! Thank you.');
            }
            text(' ');
            if (t.ran2 === 2) {
              text("Just what I needed. Here's your coffee.");
            }
            text(' ');
            if (t.ran2 === 3) {
              text('Oh, this is wonderful, ');
              if (t.npc.status === 10) {
                text('husband');
              } else {
                text('my dear');
              }
              text('. Nothing beats breakfast after sex, right?');
            }
            text(' ');
            if (t.ran2 === 4) {
              text("You read my mind, love. Here's your coffee. ");
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran2 === 1) {
              text('Oh. Is this my pay for what I did? (sarcastic smile) Thanks.');
            }
            text(' ');
            if (t.ran2 === 2) {
              text('Lovely (fake smile).');
            }
            text(' ');
            if (t.ran2 === 3) {
              text("I'll sit over there on the chair if it's okay?");
            }
            text(' ');
            if (t.ran2 === 4) {
              text("You must've read my mind. This will rid the salty taste I have in my mouth.");
            }
            text(' ');
            t.badb = true;
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        if (t.badb === true) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            ' seems to be enjoying her breakfast, at least half-heartedly, despite the air of tenseness surrounding your relationship. ',
          );
        } else if (t.badob === true) {
          text(' ');
          show(s.girlnames, '$girlnames');
          text(
            ' appreciation doesn’t seem genuine but she smiles obediently and at least tries to honor your initiative by taking small bites from a piece of bread.  ',
          );
        } else {
          text(' ');
          show(s.girlname, '$girlname');
          text(' seems relaxed and happy about your initiative and eats the breakfast with a healthy appetite. ');
        }
        text(' ');
        if (s.happiness <= 79) {
          html('<br><br>Her <strong>Happiness (+1)</strong> has increased!');
          s.happiness += 1;
          t.hap = true;
        }
        text(' ');
        if (s.masterlove <= 59 && s.weatherroll <= 7) {
          html('<br><br>Her <strong>Affection (+1)</strong> toward you has ');
          if (t.hap === true) {
            text('also');
          }
          text(' increased!');
          s.masterlove += 1;
        }
        text(' ');
        s.hunger += 10;
        text(' ');
        s.masterhunger += 10;
        text(' ');
        delete s.maidbreak;
        text(' ');
      }
      text('  ');
      if (s.adpos === 1) {
        text(' ');
        if (s.weatherroll <= 2) {
          t.brand = "Jensen's no. 1 Cigars";
        }
        text(' ');
        if (s.weatherroll === 3) {
          t.brand = "Marel's finest";
        }
        text(' ');
        if (s.weatherroll >= 4) {
          t.brand = 'Lake slims';
        }
        text(' You grab a pack of ');
        show(t.brand, '_brand');
        html(' and ask the girl: <br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text('You wanna share a smoke?');
          }
          text(' ');
          if (s.descroll === 2) {
            text('A blowjob goes well with a smoke. Want one?');
          }
          text(' ');
          if (s.descroll === 3) {
            text("I'm gonna take a smoke. You want one? Old fashioned Prometheus Lake tobacco. The finest.");
          }
          text(' ');
          if (s.descroll >= 4) {
            text('Prometheus Lake tobacco. The best you can get. Want one too?');
          }
          text(' ');
        });
        html('<br><br>');
        if (t.npc.traitpure >= 75 && s.age <= 19) {
          text(' ');
          show(s.girlname, '$girlname');
          html(' responds in an almost frightened tone:  <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 === 1) {
              text('Ehm… No, I don’t like to smoke. It hurts my throat.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("I… I think I'll pass. But thank you, sir.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("I… I'm too young to do stuff like that. I'll pass. But… Thank you.");
            }
            text(' ');
            if (s.descroll2 >= 4) {
              text("No. I'm fine. It's okay.");
            }
            text(' ');
          });
          html('<br><br>');
        } else {
          text(' ');
          show(s.girlname, '$girlname');
          html(' responds almost immediately:  <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.willpower <= 9) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Oh. Thanks, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("That's generous of you, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Oh. Thanks. I… appreciate your generosity.');
              }
              text(' ');
              if (s.descroll2 >= 4) {
                text("You're very kind. Thank you.");
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                if (s.like <= 9) {
                  text('I could really use it. I feel terrible. My mouth…. Ough…');
                }
                if (s.like >= 10 && s.like <= 29) {
                  text('Oh. Perfect. Thanks.');
                }
                text(' ');
                if (s.like >= 30) {
                  text('A perfect ending! Thanks.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Yes, I can take one. Thanks.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.like <= 9) {
                  text('Yeah… (Sigh) I could really use one.');
                }
                if (s.like >= 10 && s.like <= 29) {
                  text('Yeah. Thanks. Just what I needed actually.');
                }
                text(' ');
                if (s.like >= 30) {
                  text("That'd be so nice. Thank you!");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 >= 4) {
                if (s.like <= 9) {
                  text('Ooh… Yeah, thanks. I feel terrible. I need something to remove this taste from my mouth.');
                }
                if (s.like >= 10 && s.like <= 29) {
                  text('Yes, I can take one. Thanks.');
                }
                text(' ');
                if (s.like >= 30) {
                  text('Ooh, yeah. Just perfect. Thank you.');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Happiness (+1)</strong> has increased! ');
          s.happiness += 1;
          html('<br><br>');
          if (s.masterlove <= 29 && s.willpower <= 5) {
            text(
              ' You spend some quality time with the girl, who smiles at you in faked gratitude, while trying to answer politely to any questions or ideas you might share during this special moment. ',
            );
          } else if (s.masterlove >= 30 && s.masterlove <= 74) {
            text(' You spend around 15 minutes together with ');
            show(s.girlname, '$girlname');
            text(", talking about everything from politics to what's happening later today. ");
          } else if (s.masterlove >= 75) {
            text(
              ' You spend some quality time together with the girl, talking and laughing about unimportant subjects, until thick tobacco smoke covers the entire bedroom. ',
            );
          } else {
            text(' The girl is noticeably quiet while enjoying her cigar. ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
    }
    text('   ');
    s.action10 = false;
    text(' ');
    s.action11 = false;
    text(' ');
  }
  text(' ');
  if (s.action2 === true && s.action === 0) {
    text(' ');
    if (s.mass1 === true && s.mass2 !== true) {
      text(" You're approached by ");
      show(s.girlname, '$girlname');
      text(' shortly after returning home. She looks at you with a service minded smile');
      if (s.scarefactor >= 2 || s.masterlove <= 9) {
        text(', that is both fake and ingratiating');
      }
      html(': <br><br>');
      el('em', {}, () => {
        text(' ');
        if (s.willpower <= 9) {
          text(' ');
          if (s.scarefactor >= 2 || s.masterlove <= 9) {
            text(' ');
            if (s.descroll3 === 1) {
              text("We… Welcome back… You… You look like you'd need to relax. How about I give you a massage, ");
              show(s.callname, '$callname');
              text('?');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('You look a bit weary, ');
              show(s.callname, '$callname');
              text('. Do you want your slave to give you a massage? ');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('I… I hope your trip was pleasant, ');
              show(s.callname, '$callname');
              text('. Let me… provide you with a massage.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("I hope you've… succeeded in your endeavors, ");
              show(s.callname, '$callname');
              text('. You look like you need to relax… Let me give you a massage.');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('Welcome home. (Long silence). How… about I give you a massage? You look a bit weary.');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 === 1) {
              text('Welcome home, ');
              show(s.callname, '$callname');
              text('. Your slave would love to provide you with a nice massage. Please, let me help you. ');
              if (s.masterlove <= 19) {
                text('(Fake smile).');
              }
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("I hope you've fared well, ");
              show(s.callname, '$callname');
              text('. You need to relax?');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Welcome back, ');
              show(s.callname, '$callname');
              text('. Let me make you relax. How about a massage?');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("I hope your trip was pleasant! I'm all yours, ");
              show(s.callname, '$callname');
              text('. How about a nice massage?');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('You look weary, ');
              show(s.callname, '$callname');
              text('. How about I give you a nice massage?');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.scarefactor >= 2 || s.masterlove <= 9) {
            text(' ');
            if (s.descroll3 === 1) {
              text("I don’t think you deserve it, but it's my duty. I… I could give you a massage if you'd like?");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("I don’t know why I'm offering myself, but… You look like you'd need a massage… How about it?");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text(
                "Welcome back. Ehm… You want me for something? A massage perhaps? But you'll have to leave me alone after we're done.",
              );
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("You've not earned it, but I know my place around here. Let me give you a massage. You look weary.");
            }
            text(' ');
            if (s.descroll3 === 5) {
              text(
                "Haha, you look like you've been chased all over Ikaanos. You probably had it coming. Anyways, let me do my chores and give you a massage.",
              );
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 === 1) {
              text('Welcome home! You want me to do something? A massage perhaps? ');
              if (s.bathroom >= 3) {
                text('Pour you a nice bath?');
              }
              text(' You look weary.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                "Welcome home. Come, let us go to the bedroom. I'll give you a massage. Let me just fetch you a beer first.",
              );
              s.saidbeer = true;
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('How was your trip? You look tired. Let me give you a massage.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(
                "Welcome back. I hope you've fared well. Let me give you a massage. You look like you could use it.",
              );
            }
            text(' ');
            if (s.descroll3 === 5) {
              text(
                "Hello. You look weary. Let me make you relax. You'll find me in the bedroom. I'll just fetch some oil.",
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
    if (s.mass2 === true && s.mass1 !== true) {
      text(' After removing some of your adventure gear in the hallway, ');
      show(s.avIn_girlname, '$avIn_girlname');
      html(' walks up toward you with an ingratiating smile. <br><br>');
      el('em', {}, () => {
        text(' ');
        if (s.avIn_willpower <= 9) {
          text(' ');
          if (s.avIn_scarefactor >= 2 || s.avIn_masterlove <= 9) {
            text(' ');
            if (s.descroll3 === 1) {
              text('Master looks… like he needs some help? Want me to… please you with a massage?');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('Let me… help you, ');
              show(s.callname, '$callname');
              text('. Let me give you a massage over those weary shoulders.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('You… You look weary, ');
              show(s.callname, '$callname');
              text('. Let me help you.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("What's happen to you, ");
              show(s.callname, '$callname');
              text("? You're all covered in dust. Let me give you a neck rub.");
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('Welcome back, ');
              show(s.callname, '$callname');
              text('. Do you want a neck rub?');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 === 1) {
              text('Welcome back, dear ');
              show(s.callname, '$callname');
              text(". I see you've had a rough day. Let me take some strain away by giving you a neck rub.");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                "Welcome back! Let me help you with that. Just go sit down in the bedroom and wait for me. I'll give you a nice massage.",
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              text(
                "I hope your day's been pleasant so far. Let me satisfy you. Go lay down in the bedroom. I'll fetch some oils.",
              );
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(
                "Welcome home. We've been waiting for you. Here, let me help with that jacket. Oww… You look tense. Want me to give you a neck rub?",
              );
            }
            text(' ');
            if (s.descroll3 === 5) {
              text(
                "You look like you could use a neck rub. Let me fetch some oils and I'll give your body a rundown. What do you say?",
              );
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.avIn_scarefactor >= 2 || s.avIn_masterlove <= 9) {
            text(' ');
            if (s.descroll3 === 1) {
              text('Oh, look what the wrool cat dragged in. So… You need me for anything? A massage?');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                "Welcome… back… We thought you'd be away longer. So, you look weary. Need me to ease some of that pain?",
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Already back? Okay… So, you need my services? A backrub? You look weary.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              html('Welcome home, sir. Let me take that for you. <br><br>How can I be of service? A backrub?');
            }
            text(' ');
            if (s.descroll3 === 5) {
              html(
                'Already back? Okay. Let me help you with that. <br><br>' +
                  "Can I give you something? A backrub? Not that you deserve it, but I know it's my duties.",
              );
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 === 1) {
              text(
                'Welcome back. We missed you. You look weary. Let me help you with that coat. And just say the word if I could offer you something. A backrub?',
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                "Welcome home! Let me help you with that coat. I'd be glad to offer you a massage later if you'd like? ",
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              text(
                "Welcome back, sir. Let me help you with that bag. By the way, just tell me if you want me to rub your back once you've settled.",
              );
            }
            text(' ');
            if (s.descroll3 >= 4) {
              text(
                'Welcome home. You look weary. Let me help you. And you look lie you could use a massage later. Just say the word.',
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
    if (s.mass2 === true && s.mass1 === true) {
      text(' A short moment after returning home, ');
      show(s.girlname, '$girlname');
      text(' and ');
      show(s.avIn_girlname, '$avIn_girlname');
      text(' greets you with a hearty ');
      if (s.avIn_masterlove <= 14 || s.masterlove <= 14) {
        text('(but obviously fake)');
      }
      html(' smile. <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      el('em', {}, () => {
        html('Let us help you with that jacket. <br><br>');
        show(s.avIn_girlname, '$avIn_girlname');
        text(
          ", go get some oils. I'll see to it that our lord prepares himself for a much-needed massage. You look like you could use it.",
        );
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action3 === true && s.action === 0) {
    text(' ');
    if (s.mass1 === true && s.mass2 !== true) {
      text(' ');
      show(s.girlname, '$girlname');
      html(
        " walks hurriedly into the hallway just seconds after you've stumbled through the door. She gives you a troubled look and says: <br>" +
          '<br>',
      );
      if (s.sawhurt !== 1) {
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower <= 9) {
            text(' ');
            if (s.scarefactor >= 2 || s.masterlove <= 9) {
              text(' ');
              if (s.descroll3 === 1) {
                text("Master is hurt… So… Unfortunate. Let me help you. I'll fetch some needle and thread.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('What happened? Good luck you made it out alive… (sigh)');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Oh, ');
                show(s.callname, '$callname');
                text(". You're hurt. That's very… unfortunate.");
              }
              text(' ');
              if (s.descroll3 === 4) {
                text("Let me help you. I… I see you've been hurt.");
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('What happened to you, ');
                show(s.callname, '$callname');
                text("? I'm… I'm happy that you're alive.");
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll3 === 1) {
                text('Oh, ');
                show(s.callname, '$callname');
                text("! You're hurt. Here, let your slave help you.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('What happened, ');
                show(s.callname, '$callname');
                text("? Come, I'll help you. Let's get you into bed. I'll fetch some water.");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('What happened to you, ');
                show(s.callname, '$callname');
                text('? Here, let me help you.');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Welcome… back… Hey, what happened, ');
                show(s.callname, '$callname');
                text("? Follow me to your bedroom. I'll tend to your injuries.");
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("Welcome home… You… You look hurt! Let me help you. I'll fetch some needle and thread.");
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.scarefactor >= 2 || s.masterlove <= 9) {
              text(' ');
              if (s.descroll3 === 1) {
                text(
                  "How unfortunate… You're back. And hurt, too. I know my duties. Let me get some needle and thread.",
                );
              }
              text(' ');
              if (s.descroll3 === 2) {
                text(
                  "Ooh… You made it back alive. Looks like you've been mugged. Okay, let me help you. You're making a mess all over the house.",
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Oow… You made it back. And your hurt. Need any help?');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Welcome… back. You want any help?');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("Welcome home. Sir. I see you've been up to some mischief. Let me help you.");
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll3 === 1) {
                text("No! What happened to you? Let me help. Get into your bed. I'll fetch some hot water.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("You're seriously hurt. Let me help you. Come, walk with me to your bed.");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('What happened to you, ');
                show(s.callname, '$callname');
                text("? You're all messed up! Let me help you.");
              }
              text(' ');
              if (s.descroll3 === 4) {
                text("Welcome… Wh… What happened to you? You're all bruised up. Let me help you.");
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("Hey… Wh… What happened? You're seriously hurt. Let me help you!");
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        });
        text('  ');
      }
      text(' ');
      if (s.sawhurt === 1) {
        html(" <em>You really need to fix those injuries. Let me help you. It's my duty. I insist.</em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.mass2 === true && s.mass1 !== true) {
      text(' After removing some of your adventure gear in the hallway, ');
      show(s.avIn_girlname, '$avIn_girlname');
      html(' walks up toward you with a troubled look in her face: <br><br>');
      if (s.sawhurt !== 1) {
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower <= 9) {
            text(' ');
            if (s.scarefactor >= 2 || s.masterlove <= 9) {
              text(' ');
              if (s.descroll3 === 1) {
                text("What happened here? You're seriously hurt. Let me fetch some needle and thread.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('Oh, ');
                show(s.callname, '$callname');
                text(". You're hurt. W… Want me to help you?");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Oh no… What happened to you, ');
                show(s.callname, '$callname');
                text('? Let… Let me help you.');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('This is not good, ');
                show(s.callname, '$callname');
                text(". Someone's been bad to you. Let me help. ");
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('Do… Do you need any help… ');
                show(s.callname, '$callname');
                text("? I see you're hurt.");
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll3 === 1) {
                text('What happened to you, ');
                show(s.callname, '$callname');
                text('? Please, let me help you.');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text(
                  "Let me help you with that. Lay down on your bed and I'll fetch some needle and thread. You're all messed up.",
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Oh no, ');
                show(s.callname, '$callname');
                text('! What happened to you? Let me help.');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text("Please, let me help you with that. You're all bruised up. I'll fetch some needle and thread. ");
                if (s.avatars === 2 && s.avatarunc !== true && s.happiness >= 11 && s.busy === 0) {
                  show(s.girlname, '$girlname');
                  text('! Come quick. Bring some water into ');
                  show(s.callname, '$callname');
                  text(" 's bedroom.");
                }
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('What happened, ');
                show(s.callname, '$callname');
                text('? Please, let me help you!');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.scarefactor >= 2 || s.masterlove <= 9) {
              text(' ');
              if (s.descroll3 === 1) {
                text('Oh, you made it back. And all bruised up. Excellent… More work to do. You need any help?');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text(
                  "Oh, you're making a mess all over the floor. I'll be the one who'll have to wipe this up. Okay, okay… You need any help with those injuries?",
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('What happened to you? Need any help?');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text(
                  "Oh. You're back. How nice. And all bruised up. (Sigh) Here, come on, let me help you. You're making a mess.",
                );
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("Welcome… Welcome back, sir. You're all bruised up. Let me help you.");
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll3 === 1) {
                text("Oh, no! What happened to you? I'll fetch some needle and thread. Get into bed at once.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text("Fuck. You need help. Get into bed and I'll fetch some hot water.");
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("What happened here? You're hurt. I'll help you, come, let's get you into bed.");
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Oh, shit. Come here… Let me get you into bed and patch you up.');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("Oh, fuck, what happened to you? Let's get that body into bed. I'll try to patch you up.");
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        });
        text('  ');
      }
      text(' ');
      if (s.sawhurt === 1) {
        html(" <em>We should fix those injuries of yours. Here, come with me. I'll try to patch you up.</em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.mass2 === true && s.mass1 === true) {
      html(' You stumble into your hallway, injured and disoriented. <br><br>');
      show(s.girlname, '$girlname');
      text(' and ');
      show(s.avIn_girlname, '$avIn_girlname');
      html(
        ' are at you at once, trying to pull you into your bedroom so that they can tend to your injuries. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(s.avIn_girlname, '$avIn_girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text('This is not good, ');
        show(s.callname, '$callname');
        text('. Come. Let us… perform our duties and patch you up.');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 1) {
    text(' ');
    if (s.action2 === true) {
      text(' ');
      if (s.mass1 === true && s.mass2 !== true) {
        html(' <strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text(" Sure, I'm all yours. (Smile)");
          }
          text(' ');
          if (s.descroll === 2) {
            text('Well that sounds really pleasant. After you.');
          }
          text(' ');
          if (s.descroll === 3) {
            text("Sure. That'd be… lovely.");
          }
          text(' ');
          if (s.descroll === 4) {
            text('Alright. Lead the way.');
          }
          text(' ');
        });
        html('<br><br>');
        show(s.girlname, '$girlname');
        text(
          ' leads you over to your bedroom, where she spends half an hour kneading your troubled body free from tensions and pain. ',
        );
        s.chance = s.masterlove;
        s.chance += s.kind;
        s.chance /= 2;
        if (s.masterlove >= 75 && s.happiness >= 10) {
          s.chance += 20;
        }
        html('<br><br>');
        if (s.chance <= 19) {
          html(
            " Unfortunately, her efforts lack all forms of compassion and devotion. She's doing it just because it's her chores. <br>" +
              '<br> The session only provides you with a <strong>+2 Stamina Point</strong>' +
              ' boost. You feel at least slightly better than before. ',
          );
          s.stampoints += 2;
          text(' ');
        }
        text(' ');
        if (s.chance >= 20 && s.chance <= 39) {
          html(
            ' Her efforts are satisfactory, giving you some much needed relief and recovery. <br><br>' +
              ' The pleasant session boosts your <strong>Stamina Points (+5)</strong>. ',
          );
          s.stampoints += 5;
          text(' ');
        }
        text(' ');
        if (s.chance >= 40 && s.chance <= 69) {
          html(
            'Her efforts are delightfully genuine. The girl gives you her fullest attention and you receive exactly what your body needed. <br>' +
              '<br> You regain 7 <strong>Stamina Points</strong> from a well-performed massage session. ',
          );
          s.stampoints += 7;
          text(' ');
        }
        text(' ');
        if (s.chance >= 70) {
          html(
            " She devotes herself completely to your satisfaction and gives her master some much needed relief. You're able to feel the love and care she holds for you with every stroke. <br>" +
              '<br> The wonderful session considerably boosts your <strong>Stamina points (+9)!</strong>. ',
          );
          s.stampoints += 9;
          text(' ');
        }
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
      }
      text(' ');
      if (s.mass1 !== true && s.mass2 === true) {
        html(' <strong>You: </strong>');
        el('em', {}, () => {
          text('Sure thing, ');
          show(s.avIn_girlname, '$avIn_girlname');
          text(". I'll follow you.");
        });
        html('<br><br>');
        show(s.avIn_girlname, '$avIn_girlname');
        html(
          ' takes your hand and leads you over to the bedroom, where she provides you with half an hour of much needed massage. <br>' +
            '<br>',
        );
        s.chance = s.avIn_masterlove;
        s.chance += s.avIn_kind;
        s.chance /= 2;
        if (s.avIn_masterlove >= 75 && s.avIn_happiness >= 10) {
          s.chance += 20;
        }
        html('<br><br>');
        if (s.chance <= 19) {
          html(
            " Unfortunately, her efforts lack all forms of compassion and devotion. She's doing it just because it's her chores. <br>" +
              '<br> The session only provides you with a <strong>+2 Stamina Point</strong> boost. ',
          );
          s.stampoints += 2;
          text(' ');
        }
        text(' ');
        if (s.chance >= 20 && s.chance <= 39) {
          html(
            ' Her efforts are satisfactory, giving you some much needed relief and recovery. <br><br>' +
              ' The session boosts your <strong>Stamina Points</strong> by five! ',
          );
          s.stampoints += 5;
          text(' ');
        }
        text(' ');
        if (s.chance >= 40 && s.chance <= 69) {
          html(
            'Her efforts are delightfully genuine. The girl gives you her fullest attention and you receive exactly what your body needed. <br>' +
              '<br> You regain 7 <strong>Stamina Points</strong> after a wonderful half hour of massage. ',
          );
          s.stampoints += 7;
          text(' ');
        }
        text(' ');
        if (s.chance >= 70) {
          html(
            " She devotes herself completely to your satisfaction and gives her master some much needed relief. You're able to feel the love and care she holds for you with every stroke. <br>" +
              '<br> The wonderful session considerably boosts your <strong>Stamina points (+9)!</strong>. ',
          );
          s.stampoints += 9;
          text(' ');
        }
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
      }
      text(' ');
      if (s.mass1 === true && s.mass2 === true) {
        html(
          ' You stretch yourself out in your bed and wait for the girls to start rubbing your body free from tension and stress. <br>' +
            '<br>',
        );
        s.chance = s.masterlove;
        s.chance += s.masterlove;
        s.chance += s.kind;
        s.chance += s.avIn_kind;
        s.chance /= 4;
        if (s.masterlove >= 75 && s.happiness >= 10) {
          s.chance += 20;
        }
        if (s.avIn_masterlove >= 75 && s.avIn_happiness >= 10) {
          s.chance += 20;
        }
        if (s.chance <= 19) {
          html(
            " Unfortunately, at least one of your slaves makes such a bad performance that she spoils whatever little you thought you'd get out from this. <br>" +
              '<br> The somewhat lackluster session only provides you with a <strong>+2 Stamina Point</strong>' +
              ' boost. ',
          );
          s.stampoints += 2;
          text(' ');
        }
        text(' ');
        if (s.chance >= 20 && s.chance <= 39) {
          html(
            " You're satisfied with their efforts, but at least one of your slaves could've performed better. There's nothing overly-bad to complain about, however. <br>" +
              '<br> The session boosts your <strong>Stamina Points</strong> by five! ',
          );
          s.stampoints += 5;
          text(' ');
        }
        text(' ');
        if (s.chance >= 40 && s.chance <= 69) {
          html(
            "Their efforts are delightfully genuine, and you're given the girl's fullest attention. <br><br>" +
              ' You regain 7 <strong>Stamina Points</strong>' +
              ' from the wonderful experience, that leaves you feeling very refreshed and ready for new adventures. ',
          );
          s.stampoints += 7;
          text(' ');
        }
        text(' ');
        if (s.chance >= 70) {
          html(
            " Your slaves provide you with a loving care that'll leave a lasting mark for the rest of the day. Their master's body gets exactly what it needed, and you feel rejuvenated after they've finished their work.  <br>" +
              '<br> The fantastic session provides you with <strong>+9 Stamina points!</strong>. ',
          );
          s.stampoints += 9;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action3 === true) {
      text(' ');
      if (s.mass1 === true && s.mass2 !== true) {
        text(' ');
        t.tempheal = s.av_med;
        text(' ');
        show(s.girlname, '$girlname');
        html(' does what she can to tend to your injuries.  <br><br>');
        if (t.tempheal <= 19) {
          text(
            "Unfortunately, her knowledge in medicine is very basic and only provides you with limited results. She's not even skilled enough to close your wounds. ",
          );
          s.skillroll = random(2, 7);
        }
        text(' ');
        if (t.tempheal >= 20 && t.tempheal <= 39) {
          text(
            " Her knowledge at applying first aid is mediocre at best and you only get limited results from the girl's work. She's at least able to stop you from bleeding. ",
          );
          s.skillroll = random(5, 9);
        }
        text(' ');
        if (t.tempheal >= 40 && t.tempheal <= 59) {
          text(
            " The girl is fortunately skilled in the arts of healing and closes your wounds after applying some basic stim paste that'll accelerate your recovery. ",
          );
          s.skillroll = random(7, 11);
        }
        text(' ');
        if (t.tempheal >= 60 && t.tempheal <= 79) {
          text(
            ' Fortunately, your slave is a practicing doctor that knows precisely how to close a wound and apply bandages.  ',
          );
          s.skillroll = random(12, 15);
          text(' ');
        }
        text(' ');
        if (t.tempheal >= 80) {
          text(
            " Fortunately, your slave is a professional doctor that knows exactly how to close wounds, apply stim paste, and bandage a wound. You feel that you're in good hands. ",
          );
          s.skillroll = random(13, 25);
          text(' ');
        }
        html('<br><br> You regain ');
        el('strong', {}, () => {
          show(s.skillroll, '$skillroll');
          text(' Health points');
        });
        text(' after about half an hour of');
        if (t.tempheal >= 20) {
          text(' stitching,');
        }
        text(' bandaging and pain-relieving ointments. ');
        s.masterhealth += s.skillroll;
        text(' ');
      }
      text(' ');
      if (s.mass1 !== true && s.mass2 === true) {
        text(' ');
        t.tempheal = s.avIn_med;
        text(' ');
        show(s.avIn_girlname, '$avIn_girlname');
        html(' does what she can to tend to your injuries.  <br><br>');
        if (t.tempheal <= 19) {
          text(
            "Unfortunately, her knowledge in medicine is very basic and only provides you with limited results. She's not even skilled enough to close your wounds. ",
          );
          s.skillroll = random(5, 7);
        }
        text(' ');
        if (t.tempheal >= 20 && t.tempheal <= 39) {
          text(
            " Her knowledge at applying first aid is mediocre at best and you only get limited results from the girl's work. She's at least able to stop you from bleeding. ",
          );
          s.skillroll = random(6, 9);
        }
        text(' ');
        if (t.tempheal >= 40 && t.tempheal <= 59) {
          text(
            " The girl is fortunately skilled in the arts of healing and closes your wounds after applying some basic stim paste that'll accelerate your recovery. ",
          );
          s.skillroll = random(7, 11);
        }
        text(' ');
        if (t.tempheal >= 60 && t.tempheal <= 79) {
          text(
            ' Fortunately, your slave is a practicing doctor that knows precisely how to close a wound and apply bandages.  ',
          );
          s.skillroll = random(8, 12);
          text(' ');
        }
        text(' ');
        if (t.tempheal >= 80) {
          text(
            " Fortunately, your slave is a professional doctor that knows exactly how to close wounds, apply stim paste, and bandage a wound. You feel that you're in good hands. ",
          );
          s.skillroll = random(12, 25);
          text(' ');
        }
        html('<br><br> You regain ');
        el('strong', {}, () => {
          show(s.skillroll, '$skillroll');
          text(' Health points');
        });
        text(' after about half an hour of');
        if (t.tempheal >= 20) {
          text(' stitching,');
        }
        text(' bandaging and pain-relieving ointments. ');
        s.masterhealth += s.skillroll;
        text(' ');
      }
      text(' ');
      if (s.mass1 === true && s.mass2 === true) {
        text(' ');
        if (s.av_med > s.avIn_med) {
          t.chief = '$girlname';
          t.tempheal = s.av_med;
          text(' ');
        } else {
          t.chief = '$avIn_girlname';
          t.tempheal = s.avIn_med;
          text(' ');
        }
        text(' ');
        if (t.tempheal <= 19) {
          s.skillroll = random(5, 9);
        }
        text(' ');
        if (t.tempheal >= 20) {
          s.skillroll = random(7, 11);
        }
        text(' ');
        if (t.tempheal >= 40) {
          s.skillroll = random(9, 13);
        }
        text(' ');
        if (t.tempheal >= 60) {
          s.skillroll = random(10, 14);
        }
        text(' ');
        if (t.tempheal >= 80) {
          s.skillroll += 4;
        }
        text(' ');
        show(t.chief, '_chief');
        html(
          ", who's the girl with the highest <strong>Medicine skill</strong>" +
            ', takes the lead and does what she can to heal your injuries. <br><br> You regain ',
        );
        el('strong', {}, () => {
          show(s.skillroll, '$skillroll');
          text(' Health points');
        });
        text(' after about half an hour of');
        if (t.tempheal >= 20) {
          text(' stitching,');
        }
        text(' bandaging and pain-relieving ointments. ');
        s.masterhealth += s.skillroll;
        text(' ');
      }
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 2) {
    text(' ');
    if (s.action1b === true) {
      text(' ');
      if (s.action2 === true) {
        text('  ');
        if (s.mass1 === true && s.mass2 !== true) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.mastercharm;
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
          if (s.masterlove <= 19 || s.scarefactor >= 2) {
            s.chance -= 15;
          }
          text(' ');
          if (s.masterlove <= 9) {
            s.chance -= 10;
          }
          text(' ');
          if (s.masterlove <= 39) {
            s.chance -= 10;
          }
          text(' You smile at ');
          show(s.girlname, '$girlname');
          html(' and say: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text("Thanks. You're good at this. Just what I needed.");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("Oh, that was perfect. I'm fortunate to have you, ");
              show(s.girlname, '$girlname');
              text('.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('This is just what I needed. Thank you so much.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("Just perfect. I'm so happy that you helped me. I will not forget this. Thanks.");
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('That was so nice. I owe you one. Thank you!');
            }
            text(' ');
          });
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            t.charm = true;
            text(' ');
            include('Success');
            html('<br><br> Your words genuinely affect ');
            show(s.girlname, '$girlname');
            text(", who's happy that you appreciated her services. ");
            if (s.scarefactor >= 2 || s.masterlove <= 9) {
              text(
                "But there's something that's not quite right. You sense it in the way she looks at you. It's obvious that you've upset her with your behavior and that she's mad over how her master's been treating her lately.",
              );
            }
            html('<br><br>');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(': ');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.scarefactor >= 2 || s.masterlove <= 9) {
                text(' ');
                if (s.willpower <= 14) {
                  text(' ');
                  if (s.descroll === 1) {
                    text("I'm… ehm, glad to help. ");
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text("Ehm… It's… Just me, doin' my chores…");
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text("You're welcome, ");
                    show(s.callname, '$callname');
                    text(". I'll retire now. I have some chores to take care of.");
                  }
                  text(' ');
                  if (s.descroll >= 4) {
                    text("It's nothing really. Glad I could help.");
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      "I don’t think you deserve it. But hey, I hope we'll turn the page on everything and start anew. What do you say?",
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text("Alright. It's just my duty. Don’t think I did it because I like you.");
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text("I didn’t do this because I like you. No way. It's just my duty.");
                  }
                  text(' ');
                  if (s.descroll >= 4) {
                    text("I'm bound by duty to you so… I should do what's expected. This was nothing personal.");
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text('Glad I could help. You look a lot more energized now.');
                }
                text(' ');
                if (s.descroll === 2) {
                  text("Oh, it's nothing. Just glad I could help out.");
                }
                text(' ');
                if (s.descroll === 3) {
                  if (s.willpower <= 0) {
                    text('Your slave is always ready to serve you. In any way possible.');
                  } else {
                    text("I'm just glad I could help. (Smile)");
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll >= 4) {
                  if (s.willpower <= 0) {
                    text('Always ready to serve you, ');
                    show(s.callname, '$callname');
                    text('. With every part of my body.');
                  } else {
                    text("Oh, it's nothing. I just like helping people.");
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
            if (s.happiness <= 60) {
              html("<br><br> The girl's <strong>Happiness</strong> has increased by one point. ");
              s.happiness += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            t.charm = true;
            text(' ');
            include('Fail');
            html('<br><br> Your words don’t have any positive effect on ');
            show(s.girlname, '$girlname');
            text('. She nods that she heard you and retires to the living room shortly after. ');
          }
          text(' ');
        }
        text(' ');
        if (s.mass1 !== true && s.mass2 === true) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.mastercharm;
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
          if (s.avIn_masterlove <= 19 || s.avIn_scarefactor >= 2) {
            s.chance -= 15;
          }
          text(' ');
          if (s.avIn_masterlove <= 9) {
            s.chance -= 10;
          }
          text(' ');
          if (s.avIn_masterlove <= 39) {
            s.chance -= 10;
          }
          text(' You smile at ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(' and say: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text("You're good at this. Thanks!");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('Just what I needed. Thank you.');
            }
            text(' ');
            if (s.descroll3 === 3) {
              if (s.avIn_girlid === 5) {
                text('Wow. Miss Devious really taught you a thing or two about pleasing a man… Thank you so much.');
              } else {
                text('Really… Wonderful. Thank you, ');
                show(s.avIn_girlname, '$avIn_girlname');
                text('.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 4) {
              if (s.avIn_girlid === 1) {
                text(
                  "You're such a fine addition to my household, Lovisa. I'm fortunate that timber baron went bankrupt.",
                );
              } else {
                text("That was so pleasant. I'm lucky to have you.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 5) {
              if (s.avIn_girlid === 2) {
                text("You're a tough girl. I can feel it all over my body, haha. Wonderful. Thanks.");
              } else {
                text('You really know how to please a man. Thank you.');
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            t.charm = true;
            text(' ');
            include('Success');
            html('<br><br> Your words genuinely affect ');
            show(s.avIn_girlname, '$avIn_girlname');
            text(", who's happy that you appreciated her services. ");
            if (s.avIn_scarefactor >= 2 || s.avIn_masterlove <= 9) {
              text(
                "You did sense an awkward tension of resentment during the act, however, confirming that you've done something that's upset her.",
              );
            }
            html('<br><br>');
            el('strong', {}, () => {
              show(s.avIn_girlname, '$avIn_girlname');
              text(': ');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.avIn_scarefactor >= 2 || s.avIn_masterlove <= 9) {
                text(' ');
                if (s.avIn_willpower <= 14) {
                  text(' ');
                  if (s.descroll === 1) {
                    text('Just my duty… ');
                    show(s.avIn_callname, '$avIn_callname');
                    text(". I have to go now, if you'd excuse me.");
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text('Always ready to serve you…');
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text("It's my duty… There's nothing more to say really…");
                  }
                  text(' ');
                  if (s.descroll >= 4) {
                    text('Oh, ');
                    show(s.avIn_callname, '$avIn_callname');
                    text('. Don’t speak such kind words. It was just my duty. (Fake smile)');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      "Yeah. Fine. But you didn’t deserve this. I just did it hoping you'll leave me alone for the rest of today.",
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text("Alright. Fine. You're welcome.");
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text('Yeah, yeah, whatever. I… need to… go to the bathroom. Catch you later.');
                  }
                  text(' ');
                  if (s.descroll >= 4) {
                    text("Whatever. I have stuff to do so I'll just leave you here now, okay.");
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text("Oh it's nothing. I like helping people out.");
                }
                text(' ');
                if (s.descroll === 2) {
                  text("That was kind of you to say. We should help each other. It's important to have friends.");
                }
                text(' ');
                if (s.descroll === 3) {
                  text("I just do my duty. (Smile) And I'm happy to help people.");
                }
                text(' ');
                if (s.descroll >= 4) {
                  text("This was a nice moment. I'm glad you're satisfied. (Smile)");
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
            if (s.avIn_happiness <= 60) {
              html("<br><br> The girl's <strong>Happiness</strong> has increased by one point. ");
              s.avIn_happiness += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            t.charm = true;
            text(' ');
            include('Fail');
            html('<br><br> Your words don’t have any lasting positive effect on ');
            show(s.avIn_girlname, '$avIn_girlname');
            text(', however, and she retires to the guestroom a minute later. ');
          }
          text(' ');
        }
        text(' ');
        if (s.mass1 === true && s.mass2 === true) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.mastercharm;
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
          if (s.avIn_masterlove <= 19 || s.avIn_scarefactor >= 2) {
            s.chance -= 15;
          }
          text(' ');
          if (s.masterlove <= 19 || s.scarefactor >= 2) {
            s.chance -= 15;
          }
          html(' You smile at the two girls and say: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text("Thanks. Both of you. I'm such a lucky guy. I'll owe you two something special after this.");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("I'm fortunate to have such wonderful girls around. Thank you so much.");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('That was special. Thank you. Both of you did… a good job.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("Thank you. I'm a fortunate guy.");
            }
            text(' ');
            if (s.descroll3 === 5) {
              text("I liked that. Both of you are so service minded. I'm a lucky guy indeed.");
            }
            text(' ');
          });
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            t.charm = true;
            text(' ');
            include('Success');
            html(
              '<br><br>' +
                " Your words have genuinely affected them and they are pleased to hear that you've appreciated their services. ",
            );
            if (s.willpower >= 1 && s.avIn_willpower >= 1) {
              if (s.scarefactor >= 3 || s.avIn_scarefactor >= 3) {
                text(
                  "At least one of your slaves has to make a hard effort keeping up appearances, however, as there's still a lingering tension of anger after your recent behavior towards her.",
                );
              }
            }
            text(' ');
            if (s.happiness <= 60) {
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' <strong>Happiness</strong> has increased by one point. ');
              s.happiness += 1;
              text(' ');
            }
            text(' ');
            if (s.avIn_happiness <= 60) {
              html('<br><br>');
              show(s.avIn_girlnames, '$avIn_girlnames');
              html(' <strong>Happiness</strong> has increased by one point. ');
              s.avIn_happiness += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            t.charm = true;
            text(' ');
            include('Fail');
            html(
              '<br><br>' +
                ' Your words don’t have any positive effect on them. They retire a minute later and leave you alone lying on your bed. ',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action3 === true) {
        text('  ');
        if (s.mass1 === true && s.mass2 !== true) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.mastercharm;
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
          if (s.masterlove <= 19 || s.scarefactor >= 2) {
            s.chance -= 15;
          }
          text(' ');
          if (s.masterlove <= 9) {
            s.chance -= 10;
          }
          text(' ');
          if (s.masterlove <= 39) {
            s.chance -= 10;
          }
          text(' You smile at ');
          show(s.girlname, '$girlname');
          html(' and say: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text('Ouch… That was… incredible. Good thing I keep you around. Thanks for helping me out.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("Aw… Aw… Nice. I'm feeling better already. Thank you. I won't forget this.");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Thank you for helping me. I owe you one, okay.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Ouch… It still hurts a little, but it feels a lot better.');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text("That's much better. Thank you. I'm lucky to have you.");
            }
            text(' ');
          });
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            t.charm = true;
            text(' ');
            include('Success');
            html('<br><br> Your words genuinely affect ');
            show(s.girlname, '$girlname');
            text(", who's happy that you appreciated her services. ");
            if (s.scarefactor >= 2 || s.masterlove <= 9) {
              text(
                "There's a lingering tension in the room, however, that tells of your slave's resentment toward you.",
              );
            }
            html('<br><br>');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(': ');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.scarefactor >= 2 || s.masterlove <= 9) {
                text(' ');
                if (s.willpower <= 14) {
                  text(' ');
                  if (s.descroll === 1) {
                    text("I… I'm glad I could be of service. May I retire now?");
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text("(Fake smile) I'm glad that you're satisfied, ");
                    show(s.callname, '$callname');
                    text('.');
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text("That… That's very nice to hear, ");
                    show(s.callname, '$callname');
                    text('. May I retire now?');
                  }
                  text(' ');
                  if (s.descroll >= 4) {
                    text('Wonderful… That you liked my handiwork. (Fake smile)');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll === 1) {
                    text('Good for you. I hope the favor will be returned. By acting kindlier in the future.');
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text("I don’t know if you deserve it, but yeah, you're welcome.");
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text(
                      "You're welcome. I hope you'll consider doing something kind towards me now that you owe me one?",
                    );
                  }
                  text(' ');
                  if (s.descroll >= 4) {
                    text('Oh, a change in attitude. How quaint. ');
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.girlid !== 13) {
                  text(' ');
                  if (s.descroll === 1) {
                    text("Thank you, and yeah, you're welcome.");
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text("Good folks help each other out. That's the way it is.");
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text(
                      "We should help each other. Raana is a dangerous world. You can't get enough friends. (Smiling)",
                    );
                  }
                  text(' ');
                  if (s.descroll >= 4) {
                    text("It's important to help each other. I just did what I felt was right.");
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll === 1) {
                    text(
                      "Thanks. But it's perfectly fine. I am a medic and you're my… so called Master. It is the least I can do.",
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text("Thanks, but it was nothing. I've done this hundreds of times.");
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text(
                      "Haha. It's really nothing. I've been stitching up careless men like you since I was eleven years old. ",
                    );
                  }
                  text(' ');
                  if (s.descroll >= 4) {
                    text("Thank you, Master, but it's the least I can do. I am a medic, after all.");
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
            if (s.happiness <= 60) {
              html("<br><br> The girl's <strong>Happiness</strong> has increased by one point. ");
              s.happiness += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            t.charm = true;
            text(' ');
            include('Fail');
            html('<br><br> Your words don’t have any positive effect on ');
            show(s.girlname, '$girlname');
            text('. ');
          }
          text(' ');
        }
        text(' ');
        if (s.mass1 !== true && s.mass2 === true) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.mastercharm;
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
          if (s.avIn_masterlove <= 9) {
            s.chance -= 10;
          }
          text(' ');
          if (s.avIn_masterlove <= 39) {
            s.chance -= 10;
          }
          text(' ');
          if (s.avIn_masterlove <= 19 || s.avIn_scarefactor >= 2) {
            s.chance -= 15;
          }
          text(' You smile at ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(' and say: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text("Much better, thank you. I'll keep this bandage on for a couple of days.");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("Ouch… Yeah. I'm still sore but this is much better.");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Wonderful, thank you.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("That's perfect. You did a good job with me.");
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('Excellent work. This will heal up in no time.');
            }
            text(' ');
          });
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            t.charm = true;
            text(' ');
            include('Success');
            html('<br><br> Your words genuinely affect ');
            show(s.avIn_girlname, '$avIn_girlname');
            text(", who's happy that you appreciated her services. ");
            if (s.avIn_scarefactor >= 2 || s.avIn_masterlove <= 9) {
              text(
                "There's however a lingering tension of coldness between the two of you. It's obvious that you've done something that's upset her.",
              );
            }
            html('<br><br>');
            el('strong', {}, () => {
              show(s.avIn_girlname, '$avIn_girlname');
              text(': ');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.avIn_scarefactor >= 2 || s.avIn_masterlove <= 9) {
                text(' ');
                if (s.avIn_willpower <= 14) {
                  text(' ');
                  if (s.descroll === 1) {
                    text('Okay. May I retire now?');
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text("I'm glad to be of service. (Fake smile)");
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text("I just did my what I'm supposed to do.");
                  }
                  text(' ');
                  if (s.descroll >= 4) {
                    text("(Fake smile) I always help people out. It's what I was born to do.");
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll === 1) {
                    text('Yeah, you owe me one after this. Remember that.');
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text('Now you owe me one, asshole.');
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text("I'll remember this. You owe me one.");
                  }
                  text(' ');
                  if (s.descroll >= 4) {
                    text("Yeah. I hope you'll remember this later, when you contemplate on being an asshole again.");
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text("That's nice to hear, but really, it's nothing. We should help each other out. (Smile)");
                }
                text(' ');
                if (s.descroll === 2) {
                  text("Oh, it's nothing. (Smile). We should help each other out. ");
                  if (s.avIn_masterlove >= 60) {
                    text("We're practically family.");
                  }
                }
                text(' ');
                if (s.descroll === 3) {
                  text(
                    "Oh, it's nothing. We should always help each other out. I'll be expecting a tendstim in my butt next time I'm hurt. (Smile)",
                  );
                }
                text(' ');
                if (s.descroll >= 4) {
                  text('That was nothing. I like helping people. (Smile)');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
            if (s.avIn_happiness <= 60) {
              html("<br><br> The girl's <strong>Happiness</strong> has increased by one point. ");
              s.avIn_happiness += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            t.charm = true;
            text(' ');
            include('Fail');
            html('<br><br> Your words don’t have any positive effect on ');
            show(s.avIn_girlname, '$avIn_girlname');
            text('. She retires after giving you a nod that confirms that she at least heard you. ');
          }
          text(' ');
        }
        text(' ');
        if (s.mass1 === true && s.mass2 === true) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.mastercharm;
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
          if (s.avIn_masterlove <= 19 || s.avIn_scarefactor >= 2) {
            s.chance -= 15;
          }
          text(' ');
          if (s.masterlove <= 19 || s.scarefactor >= 2) {
            s.chance -= 15;
          }
          text(' ');
          s.chance -= 5;
          html(' You smile at the two girls and say: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text('Thanks for helping me. You work great together.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("Thanks. Both of you. I'm lucky to have you girls around.");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text("That's wonderful. Thank you. I feel much better.");
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("Perfect, I'll heal up in no time. Both of you did a good job. I owe you one.");
            }
            text(' ');
            if (s.descroll3 === 5) {
              text("Thanks. I'll owe both of you something for this.");
            }
            text(' ');
          });
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            t.charm = true;
            text(' ');
            include('Success');
            html(
              '<br><br>' +
                " Your words have genuinely affected them and they are pleased to hear that you've appreciated their services. ",
            );
            if (s.happiness <= 60) {
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' <strong>Happiness</strong> has increased by one point. ');
              s.happiness += 1;
              text(' ');
            }
            text(' ');
            if (s.avIn_happiness <= 60) {
              html('<br><br>');
              show(s.avIn_girlnames, '$avIn_girlnames');
              html(' <strong>Happiness</strong> has increased by one point. ');
              s.avIn_happiness += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            t.charm = true;
            text(' ');
            include('Fail');
            html(
              '<br><br>' +
                ' Your words don’t have any positive effect on them and they retire a minute later, leaving you alone to recuperate. ',
            );
          }
          text(' ');
        }
        text('  ');
      }
      text('  ');
    }
    text(' ');
    if (s.action2b === true) {
      text(' ');
      if (s.action2 === true) {
        text('  ');
        if (s.mass1 === true && s.mass2 !== true) {
          text(' ');
          include('DiceRolls');
          text(' ');
          s.chance = s.manipulate;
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
          if (s.respect >= 10) {
            s.chance += 15;
          }
          text(' You look at ');
          show(s.girlname, '$girlname');
          html(' and say: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text(
                "You're not doing it right. That was terrible. Haha. Wow. Incredible! I'm actually feeling worse than before.",
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("You really need to improve your techniques. That was terrible. You're terrible!");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('No, no, stop it. What are you doing? Planting crops? Get away from me. I don’t need you anymore.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(
                "What are you trying to do? Placing fence poles? By the Moons, you've just made it worse. Get out of my face. I'm done with you.",
              );
            }
            text(' ');
            if (s.descroll3 === 5) {
              text(
                'Stop! Stop it! What are you doing? That was terrible. Leave. I don’t need any more of your services.',
              );
            }
            text(' ');
          });
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            t.mani = true;
            text(' ');
            include('Success');
            html('<br><br> Your scolding words deeply affect ');
            show(s.girlname, '$girlname');
            html(", who's remarkably shaken when she responds: <br><br>");
            el('em', {}, () => {
              text(' ');
              if (s.willpower <= 19) {
                text(' ');
                if (s.descroll === 1) {
                  text("I… I'm sorry, ");
                  show(s.callname, '$callname');
                  text(". I'm sorry if I've disappointed you. (Faint sobbing)");
                }
                text(' ');
                if (s.descroll === 2) {
                  text("I'm terribly sorry (sobbing). Please, don’t be upset. I'll do better next time.");
                }
                text(' ');
                if (s.descroll === 3) {
                  text("I'm very sorry, ");
                  show(s.callname, '$callname');
                  text('. I didn’t mean to hurt you in any way.');
                }
                text(' ');
                if (s.descroll >= 4) {
                  text('I… I didn’t mean to hurt you. Please forgive me.');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text("You're really ungrateful, aren’t you? Fine. I'll leave.");
                }
                text(' ');
                if (s.descroll === 2) {
                  text("How rude. You make me sad speaking like that. Okay. I'll leave.");
                }
                text(' ');
                if (s.descroll === 3) {
                  text("You're so rude. I… I just… No, I don’t know what to say. I'll just go.");
                }
                text(' ');
                if (s.descroll >= 4) {
                  text("Okay… Well… I'll just… leave then…");
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
            if (s.willpower <= 40 && s.skillroll <= 20) {
              html("<br><br> The girl's <strong>WILLPOWER</strong> has decreased by one point. ");
              s.willpower -= 1;
              text(' ');
            } else {
              html(
                '<br><br> Your imperious attack is not enough to decrease her <strong>WILLPOWER</strong>, however. ',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            t.mani = true;
            text(' ');
            include('Fail');
            html('<br><br> Your callous words don’t have any effect on ');
            show(s.girlname, '$girlname');
            html('. She looks at you expressionlessly and utters: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (s.willpower <= 19) {
                text(' ');
                if (s.descroll === 1) {
                  text("I'm sorry, ");
                  show(s.callname, '$callname');
                  text(". I'll leave you alone.");
                }
                text(' ');
                if (s.descroll === 2) {
                  text("I'm terribly sorry, ");
                  show(s.callname, '$callname');
                  text(". I'll just leave you alone.");
                }
                text(' ');
                if (s.descroll === 3) {
                  text("I'm sorry if I've done anything to hurt you. It was not my intention. I'll leave you alone.");
                }
                text(' ');
                if (s.descroll >= 4) {
                  text("I'll retire to the guestroom, ");
                  show(s.callname, '$callname');
                  text(". I'm terribly sorry that you feel that way.");
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text("How rude. Okay. Fine. I'll just leave.");
                }
                text(' ');
                if (s.descroll === 2) {
                  text('You shouldn’t speak like that when someone tries to help you. Very rude.');
                }
                text(' ');
                if (s.descroll === 3) {
                  text(
                    'What are you trying to tell me? I do my best around here! Please, don’t speak to me like that again.',
                  );
                }
                text(' ');
                if (s.descroll >= 4) {
                  text(
                    "Are you serious? That's very rude of you. I was just trying to help. Fine. Have it your way. I'll leave.",
                  );
                }
                text(' ');
              }
              text(' ');
            });
            html('<br><br><strong>Her affection for you has decreased!</strong> ');
            s.masterlove -= 2;
            text(' ');
            s.scarefactor += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.mass1 !== true && s.mass2 === true) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.manipulate;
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
          if (s.avIn_respect >= 10) {
            s.chance += 15;
          }
          text(' You look at ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(' and say: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text("What are you trying to do? Kill me? Get lost. You've only made it worse.");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("Hey! It feels like I'm stuck in a fucking meat grinder. Get lost. You're only doing it worse.");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text("Ouch! Not there. Not my fucking spine. Are you trying to cripple me? Get lost. I'm done here.");
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('That was awful. Incredibly stupid. You don’t have any tact.');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text("Fuck. You've only made it worse. This will have consequences.");
            }
            text(' ');
          });
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            t.mani = true;
            text(' ');
            include('Success');
            html('<br><br> Your scolding words deeply affect ');
            show(s.avIn_girlname, '$avIn_girlname');
            html('.  <br><br>');
            el('strong', {}, () => {
              show(s.avIn_girlname, '$avIn_girlname');
              text(': ');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.avIn_willpower <= 19) {
                text(' ');
                if (s.descroll === 1) {
                  text("I… I'm sorry, ");
                  show(s.avIn_callname, '$avIn_callname');
                  text(". I'm sorry if I've disappointed you.");
                }
                text(' ');
                if (s.descroll === 2) {
                  text('I didn’t mean to hurt you. Please, don’t punish me.');
                }
                text(' ');
                if (s.descroll === 3) {
                  text("I'm so sorry… ");
                  if (s.avIn_promisedoral !== true) {
                    text('Let me make it up to you. Let me give you a blowjob. Anything! Just come ask for it. ');
                    s.avIn_promisedoral = true;
                    t.showblow = true;
                  }
                }
                text(' ');
                if (s.descroll >= 4) {
                  text("I'm so sorry, ");
                  show(s.avIn_callname, '$avIn_callname');
                  text('. I didn’t mean to hurt you (faint sobbing).');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text("Fine. Okay. I'm worthless. I got your point.");
                }
                text(' ');
                if (s.descroll === 2) {
                  text("I guess… I need some more practice. Sorry if I've done something wrong. I'll retire for now.");
                }
                text(' ');
                if (s.descroll === 3) {
                  text("I… I'm sorry you feel that way. Okay… I'll just… I'll just go.");
                }
                text(' ');
                if (s.descroll >= 4) {
                  text("I… I don’t know what to say. I'm sorry, okay? Fine. I'll just go.");
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
            if (s.avIn_willpower <= 40 && s.skillroll <= 20) {
              html("<br><br> The girl's <strong>WILLPOWER</strong> has decreased by one point. ");
              s.avIn_willpower -= 1;
              text(' ');
            } else {
              html("<br><br> However, it's not enough to decrease her <strong>WILLPOWER</strong> this time. ");
            }
            text(' ');
            if (s.avIn_promisedoral === true && t.showblow === true) {
              html('<br><br><strong>Special event unlocked!</strong> ');
              show(s.avIn_girlname, '$avIn_girlname');
              text(' will now be much easier to persuade into having oral sex. The effect will last for one day. ');
            }
            text(' ');
            s.avIn_scarefactor += 1;
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            t.mani = true;
            text(' ');
            include('Fail');
            html('<br><br> Your words don’t have any effect on ');
            show(s.avIn_girlname, '$avIn_girlname');
            html(', who responds expressionlessly: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (s.avIn_willpower <= 19) {
                text(' ');
                if (s.descroll === 1) {
                  text("I… I'm sorry. It was never my intention to hurt you.");
                }
                text(' ');
                if (s.descroll === 2) {
                  text("I'm sorry if I've upset you, ");
                  show(s.avIn_callname, '$avIn_callname');
                  text(". I'll leave.");
                }
                text(' ');
                if (s.descroll === 3) {
                  text("I'm very sorry, ");
                  show(s.avIn_callname, '$avIn_callname');
                  text('. Let me fetch my gear and leave you alone.');
                }
                text(' ');
                if (s.descroll >= 4) {
                  text('That was never my intention. I… I apologize.');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text('Fine. Have it your way. No more help from me.');
                }
                text(' ');
                if (s.descroll === 2) {
                  text("As you wish. I'll leave. I can't stand your rudeness anyway!");
                }
                text(' ');
                if (s.descroll === 3) {
                  text("Are you serious? I was just trying to help. Fine, I'll go!");
                }
                text(' ');
                if (s.descroll >= 4) {
                  text("How rude. Well, I've had enough of this anyway. I'll leave you alone.");
                }
                text(' ');
              }
              text(' ');
            });
            html('<br><br><strong>Her affection for you has decreased!</strong> ');
            s.avIn_masterlove -= 2;
            text(' ');
            s.avIn_scarefactor += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.mass1 === true && s.mass2 === true) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.mastercharm;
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
          if (s.willpower <= 19) {
            s.chance -= 15;
          }
          text(' ');
          if (s.avIn_masterlove <= 19 || s.avIn_scarefactor >= 2) {
            s.chance -= 15;
          }
          text(' ');
          if (s.masterlove <= 19 || s.scarefactor >= 2) {
            s.chance -= 15;
          }
          html(' You look at the two girls and say: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              if (s.girlid === 6 || s.avIn_girlid === 6) {
                text(
                  "Hey, Michelle. You're not hammering bags of cotton at the Laundry anymore. Fuck. You're awful. I'm done with this.",
                );
              } else {
                text("That was awful. Your hands are all over the wrong places. I'm done.");
              }
            }
            text(' ');
            if (s.descroll3 === 2) {
              if (s.girlid === 2 || s.avIn_girlid === 2) {
                text(
                  "Hey, Rebecca, are you trying to kill me? Watch it or I'll call on those Kymanto brutes who'd really appreciate havin' a go at you. Fuck. This was awful. You're both awful.",
                );
              } else {
                text(
                  "To be honest, this was fucking terrible. You're really just two stupid nobodies who can't get nothing right.",
                );
              }
            }
            text(' ');
            if (s.descroll3 === 3) {
              if (s.girlid === 5 || s.avIn_girlid === 5) {
                text(
                  "Ouch, fuck! Piper! Pull those fucking butt plugs out from your ass. Miss Devious wants them back. There's gotta be something in that little hiney of yours that's bothering you, or else you wouldn’t be so fucking careless. You're both worthless. This was terrible.",
                );
              } else {
                text("Ouch! You've just made things worse. I'm done here. Leave me alone.");
              }
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(
                "This was really fucking terrible. Four hands, and not one of them knows how to please a man. Get lost. I'm done.",
              );
            }
            text(' ');
            if (s.descroll3 === 5) {
              text("Two worthless girls… You did nothing right! Get outta my sight. I'm done here.");
            }
            text(' ');
          });
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            t.mani = true;
            text(' ');
            include('Success');
            html(
              '<br><br>' +
                " Your mean words have struck a deep dent in their self-esteem. The girl's leave you alone after collecting their stuff and excusing whatever injuries they might have caused. ",
            );
            if (s.willpower <= 40 && s.skillroll <= 20) {
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' <strong>WILLPOWER</strong> has decreased by one point. ');
              s.willpower -= 1;
              text(' ');
            } else {
              html('<br><br> Your words are not enough to affect ');
              show(s.girlnames, '$girlnames');
              html(' <strong>WILLPOWER</strong> right now, however. ');
            }
            text(' ');
            if (s.avIn_willpower <= 40 && s.skillroll <= 15) {
              html('<br><br>');
              show(s.avIn_girlnames, '$avIn_girlnames');
              html(' <strong>WILLPOWER</strong> has decreased by one point. ');
              s.avIn_willpower -= 1;
              text(' ');
            } else {
              html('<br><br> Your words are not enough to affect ');
              show(s.avIn_girlnames, '$avIn_girlnames');
              html(' <strong>WILLPOWER</strong> right now, however. ');
            }
            text(' ');
            s.scarefactor += 1;
            text(' ');
            s.avIn_scarefactor += 1;
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            t.mani = true;
            text(' ');
            include('Fail');
            html(
              '<br><br>' +
                ' Your words don’t have any effect on the two girls, who retreat silently after collecting their equipment. <br>' +
                '<br><strong>Their affection toward you have decreased!</strong> ',
            );
            s.masterlove -= 1;
            text(' ');
            s.scarefactor += 1;
            text(' ');
            s.avIn_masterlove -= 1;
            text(' ');
            s.avIn_scarefactor += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action3 === true) {
        text('  ');
        if (s.mass1 === true && s.mass2 !== true) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.manipulate;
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
          if (s.respect >= 10) {
            s.chance += 15;
          }
          text(' You look sharply at ');
          show(s.girlname, '$girlname');
          html(' and utter: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text("What the fuck are you trying to do? I feel even worse than before. You're such an idiot.");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("Idiot! I'm not some coat you're trying to repair. Leave me alone. I can do better myself.");
            }
            text(' ');
            if (s.descroll3 === 3) {
              if (s.girlid === 5) {
                text(
                  "Fuck! You might know how to insert a butt plug in your little ass, but you know nothing about caring for someone who actually needs help. Leave me alone. You're worthless!",
                );
              } else {
                text('Idiot! Are you trying to kill me? Get lost. I can do this better myself.');
              }
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("Damn. You're worse than a rat-eaten tendstim. Pathetic. Leave me alone.");
            }
            text(' ');
            if (s.descroll3 === 5) {
              text("Are you trying to kill me? Leave me alone. You're worthless!");
            }
            text(' ');
          });
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            t.mani = true;
            text(' ');
            include('Success');
            html('<br><br> Your words deeply affect ');
            show(s.girlname, '$girlname');
            html(", who's remarkably shaken by their venomousness. <br><br>");
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(': ');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.willpower <= 19) {
                text(' ');
                if (s.descroll === 1) {
                  text("I…I didn’t mean to hurt you. I'm sorry, ");
                  show(s.callname, '$callname');
                  text('! (Sobbing)');
                }
                text(' ');
                if (s.descroll === 2) {
                  text('No, please, don’t punish me. It was not my intention to hurt you!');
                }
                text(' ');
                if (s.descroll === 3) {
                  text("I'm so sorry, ");
                  show(s.callname, '$callname');
                  text(". I hope you're not too angry with me. I did my best!");
                }
                text(' ');
                if (s.descroll >= 4) {
                  text('Please… I beg you. Don’t be mad. Let me make it up to you. ');
                  if (s.promisedoral !== true) {
                    text("I'll give you a blowjob! ");
                    s.promisedoral = true;
                    t.showblow = true;
                  }
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text(
                    "I'm terribly sorry, I… I didn’t mean to hurt you. But please. I… It was not my intentions. You gotta realize that.",
                  );
                }
                text(' ');
                if (s.descroll === 2) {
                  text(
                    'Sorry… But… You have to realize it was not my intention to cause more injuries. Besides, it looks good to me.',
                  );
                }
                text(' ');
                if (s.descroll === 3) {
                  text("I… I'm sorry, okay? I'm truly sorry.");
                }
                text(' ');
                if (s.descroll >= 4) {
                  text("Fuck… I didn’t mean to hurt you. I'm so, so sorry…");
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
            if (s.willpower <= 39 && s.skillroll <= 20) {
              t.suc = true;
            }
            text(' ');
            if (t.suc === true || s.descroll >= 4) {
              html("<br><br> The girl's <strong>WILLPOWER</strong> has decreased by one point. ");
              s.willpower -= 1;
              text(' ');
            } else {
              html('<br><br> Your words are not sharp enough to affect ');
              show(s.girlnames, '$girlnames');
              html(' <strong>WILLPOWER</strong>, however. ');
            }
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            t.mani = true;
            text(' ');
            include('Fail');
            html('<br><br> Your words are not strong enough to damage ');
            show(s.girlnames, '$girlnames');
            html(' mental state. She responds in a cold voice: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (s.willpower <= 19) {
                text(' ');
                if (s.descroll === 1) {
                  text("I'm sorry if I've caused you hurt. It was not my intentions, ");
                  show(s.callname, '$callname');
                  text('.');
                }
                text(' ');
                if (s.descroll === 2) {
                  text("I'm very sorry, ");
                  show(s.callname, '$callname');
                  text(". I'll… I'll just leave you alone so that I won't cause you any more injuries.");
                }
                text(' ');
                if (s.descroll === 3) {
                  text('Sorry… I will not disturb you anymore right now. You can find me in the guestroom.');
                }
                text(' ');
                if (s.descroll >= 4) {
                  text('I apologize. It was never my intention to hurt you.');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text(
                    "That's very rude. I did what I could. I'm not like the nanites in a tendstim unit. I can't do magic.",
                  );
                }
                text(' ');
                if (s.descroll === 2) {
                  text('Hey, don’t be so rude. I did my best, okay?');
                }
                text(' ');
                if (s.descroll === 3) {
                  text("Are you serious? I think I did a pretty good job with you. Fine. I'll go. Have it your way.");
                }
                text(' ');
                if (s.descroll >= 4) {
                  text(
                    "Wow… I don’t have to take that from you. You're all patched up. I did work here. Fine. I'll leave you to yourself.",
                  );
                }
                text(' ');
              }
              text(' ');
            });
            html('<br><br><strong>Her affection for you has decreased!</strong> ');
            s.masterlove -= 2;
            text(' ');
          }
          text(' ');
          if (s.promisedoral === true && t.showblow === true) {
            html('<br><br><strong>Special event unlocked!</strong> ');
            show(s.girlname, '$girlname');
            text(' will now be much easier to persuade into having oral sex. The effect will last for one day. ');
          }
          text(' ');
          s.scarefactor += 1;
          text(' ');
        }
        text(' ');
        if (s.mass1 !== true && s.mass2 === true) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.manipulate;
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
          if (s.avIn_respect >= 10) {
            s.chance += 15;
          }
          text(' You look venomously at ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(' and say: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text('Ouch! Who are you? A novice leather tanner? Get away from me you idiot!');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("This bandage looks incredibly amateurish. I'll have to consider caning you for this. Idiot.");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text(
                "This was not what I expected. This was actually one of the worst bandages I've ever seen. What are you good for, really?",
              );
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(
                "You'll have to do better next time. This was incredibly amateurish. My bandage is already falling off.",
              );
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('This looks like something a child could do. ');
              if (s.avIn_age <= 18) {
                text("Eh, I forgot, you're practically a child. What should I've expected.");
              }
              text(' Incredibly stupid.');
            }
            text(' ');
          });
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            t.mani = true;
            text(' ');
            include('Success');
            html('<br><br> Your scolding words deeply affect ');
            show(s.avIn_girlname, '$avIn_girlname');
            html(", who's remarkably shaken by them. She responds in a frightful tone: <br><br>");
            el('em', {}, () => {
              text(' ');
              if (s.avIn_willpower <= 19) {
                text(' ');
                if (s.descroll === 1) {
                  text("(Sobbing) I… I'm very sorry, ");
                  show(s.avIn_callname, '$avIn_callname');
                  text('. It was not my intention to hurt you.');
                }
                text(' ');
                if (s.descroll === 2) {
                  if (s.descroll3 === 2) {
                    text('(Sniveling) Please, don’t punish me. Please!');
                  } else {
                    text("I'm so sorry. It… It was never my intention to hurt you.");
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll === 3) {
                  text('But… B… I never meant to hurt you. Please forgive me, ');
                  show(s.avIn_callname, '$avIn_callname');
                  text('!');
                }
                text(' ');
                if (s.descroll >= 4) {
                  if (s.descroll3 === 2) {
                    text("No… (sniveling) Not the cane. Please, I'll do better next time. I promise.");
                  } else {
                    text(
                      'I did what I could! Please, show mercy on me… If… If you find my work that bad. It was never my intentions to perform poorly.',
                    );
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text('I… I did my best. I promise. ');
                  if (s.avIn_scarefactor >= 5 || s.avIn_masterlove <= 9) {
                    text(
                      "We both know that you've treated me like an animal, but… I'd never try doing something bad to you.",
                    );
                  }
                  text(' Please, forgive me.');
                }
                text(' ');
                if (s.descroll === 2) {
                  if (s.descroll3 === 2) {
                    text('No! Please. I don’t deserve a punishment for this. I did what I could.');
                  } else {
                    text('Forgive me. But… I did what I could. Please, don’t be upset.');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll === 3) {
                  text("I… I don’t know what to say. I'm terribly sorry.");
                }
                text(' ');
                if (s.descroll >= 4) {
                  if (s.descroll3 === 2) {
                    text('Please, don’t threaten me. I don’t deserve a whipping. I did what I could!');
                  } else {
                    text('Accept my apology. I never meant to hurt you in any way.');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
            if (s.avIn_willpower <= 40 && s.skillroll <= 20) {
              html("<br><br> The girl's <strong>WILLPOWER</strong> has decreased by one point. ");
              s.avIn_willpower -= 1;
              text(' ');
            } else {
              html('<br><br> Your attack is however not enough to lower her <strong>WILLPOWER</strong> right now. ');
            }
            text(' ');
            s.avIn_scarefactor += 1;
            text(' ');
            s.avIn_happiness -= 1;
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            t.mani = true;
            text(' ');
            include('Fail');
            html('<br><br> Your words sound too lame to have any effect on ');
            show(s.avIn_girlname, '$avIn_girlname');
            html('. She responds with a surprisingly calm voice: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (s.willpower <= 19) {
                text(' ');
                if (s.descroll === 1) {
                  text(
                    "I… I'm sorry. I'll retire to the guestroom. You can find me there if you need me for anything.",
                  );
                }
                text(' ');
                if (s.descroll === 2) {
                  text('So, so… I think you need to sleep, ');
                  show(s.avIn_callname, '$avIn_callname');
                  text(". I'll leave you to it.");
                }
                text(' ');
                if (s.descroll === 3) {
                  text(
                    "There, there… I thing you need to rest, sir. Please. Just lay down and relax. I'll check in on you later.",
                  );
                }
                text(' ');
                if (s.descroll >= 4) {
                  text("I'm sorry, ");
                  show(s.avIn_callname, '$avIn_callname');
                  text(". I'll… I'll go. And leave you alone. You need to rest.");
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll === 1) {
                  text("That's very rude of you. I just saved your life. Fine. Thanks for nothing!");
                }
                text(' ');
                if (s.descroll === 2) {
                  text(
                    "I don’t want to take this from someone I just saved from the clutches of death. I'll… I'll retire to the kitchen and clean my equipment. Goodbye.",
                  );
                }
                text(' ');
                if (s.descroll === 3) {
                  text(
                    "I'm sorry, but… I did my best. To be honest, I think I performed adequately. Your bandages look good.",
                  );
                }
                text(' ');
                if (s.descroll >= 4) {
                  text(
                    'I think I performed better that that. Please, don’t be rude. Not in a serious situation like this.',
                  );
                }
                text(' ');
              }
              text(' ');
            });
            html('<br><br><strong>Her affection for you has decreased!</strong> ');
            s.avIn_masterlove -= 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.mass1 === true && s.mass2 === true) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.manipulate;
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
          if (s.respect >= 10) {
            s.chance += 15;
          }
          text(' ');
          if (s.avIn_respect >= 10) {
            s.chance += 15;
          }
          text(' ');
          s.chance -= 20;
          html(' You look angrily at the two girls and burst out: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text("You're worthless. Both of you. Get outta my sight!");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("Worthless! You're both worthless. Please, just leave me alone.");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text("What's this? My bandage is already falling off. You're terrible. Get lost, both of you!");
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(
                "This was incredibly amateurish. You can't do one thing right, even if the two of you help each other out. Leave me alone!",
              );
            }
            text(' ');
            if (s.descroll3 === 5) {
              text(
                'Amateurs! It feels worse than before you laid your stupid hands on me. Now, get lost. I don’t wanna see you!',
              );
            }
            text(' ');
          });
          html('<br><br>');
          if (s.chance >= 1) {
            text(' ');
            t.mani = true;
            text(' ');
            include('Success');
            html(
              '<br><br>' +
                ' Your scrupulous words deeply affect your slaves, who backs away, almost afraid of what you might do next. ',
            );
            if (s.willpower >= 20 && s.skillroll <= 20) {
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' <strong>WILLPOWER</strong> has decreased by one point. ');
              s.willpower -= 1;
              text(' ');
              t.also = true;
              text(' ');
            }
            text(' ');
            if (s.avIn_willpower >= 20 && s.skillroll <= 10) {
              html('<br><br>');
              show(s.avIn_girlnames, '$avIn_girlnames');
              html(' <strong>WILLPOWER</strong> has ');
              if (t.also === true) {
                text('also ');
              }
              text('decreased by one point. ');
              s.avIn_willpower -= 1;
              text(' ');
            }
            html(
              '<br><br>' +
                " The girls leave the room in a hurry a couple of seconds later and you're left alone to recuperate. ",
            );
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            t.mani = true;
            text(' ');
            include('Fail');
            html(
              '<br><br>' +
                " Your words are too lame or too sick-stricken to have any effect on them. The girls leave the room in a hurry a couple of seconds later and you're left alone to recuperate. <br>" +
                '<br><strong>Their affection toward you have decreased!</strong> ',
            );
            s.masterlove -= 1;
            text(' ');
            s.avIn_masterlove -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
