// Migrated from Twine passage "Finishvirgin" (tags: gray no-transition).
import { el, html, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'Finishvirgin', tags: ['gray', 'no-transition'] };

export default function p_Finishvirgin() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('NewLoad');
          s.gotoanalvirgin = false;
          s.gotovirgin = false;
          s.passionsex = false;
          if (s.hadanalvirgin === true) {
            text(' ');
            s.analvirgin = false;
            text(' ');
            s.analxp += 1;
            text(' ');
          }
          if (s.hadvirgin === true) {
            text(' ');
            s.virgin = false;
            text(' ');
            s.pussyxp += 1;
            text(' ');
          }
          if (s.tempstamina <= 0) {
            text(' ');
            s.tempstamina = 3;
            text(' ');
          }
          s.descroll2 = random(1, 5);
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          include('Libido');
          text(' ');
          if (s.analvirgincancel === true && s.toobig === false && s.hascummed === false) {
            text(' Despite ');
            show(s.girlnames, '$girlnames');
            text(' unwillingness to continue, you did at least get the honor of taking her anal virginity. ');
            s.analvirgincancel = false;
            html('<br><br>');
          }
          text(' ');
          if (s.analvirgincancel === true && s.hascummed === true) {
            text(' Despite ');
            show(s.girlnames, '$girlnames');
            html(
              ' abrupt refusal to continue, you did get the honor of taking her anal virginity and spraying her buttocks with your cum. <br>' +
                '<br>',
            );
          }
          text(' ');
          if (s.virgincancel === true && s.hascummed === false) {
            text(' Despite ');
            show(s.girlnames, '$girlnames');
            text(' unwillingness to continue, you did get the honor of taking her virginity. ');
            s.virgincancel = false;
            html('<br><br>');
          }
          text(' ');
          if (s.virgincancel === true && s.hascummed === true) {
            text(' Despite ');
            show(s.girlnames, '$girlnames');
            text(
              ' abrupt refusal to continue, you did get the honor of taking her virginity and soiling her body with your cum. ',
            );
            s.virgincancel = false;
            html('<br><br>');
          }
          text(' ');
          if (s.toobig !== true) {
            text(' ');
            if (s.action13 === true) {
              text(' ');
              include('GenVirginDesc');
              html('<br><br>');
            }
            text(' ');
            if (s.sexfeel <= -2) {
              s.pic = 42;
            }
            text(' ');
            if (s.sexfeel >= -1 && s.sexfeel <= 2) {
              s.pic = 41;
            }
            text(' ');
            if (s.sexfeel >= 3) {
              s.pic = 40;
            }
            text(' ');
            if (s.sexfeel <= -8) {
              text(
                'The girl is totally destroyed by the brutal abuse you’ve subjected her to. She probably couldn’t imagine, not even in her wildest fantasies, that losing her virginity would be such a terrible experience.',
              );
            }
            text(' ');
            if (s.sexfeel === -7 || s.sexfeel === -6) {
              text(
                'The girl has crawled into a fetal position and lies motionless, obviously terrified and mentally destroyed by the extreme degradation and humiliation she’s been subjected to by her ',
              );
              show(t.callyou, '_callyou');
              text('. ');
              if (s.willpower >= 1) {
                html('<br><br>');
                if (s.girlid === 54) {
                  html(" <strong>Rhea:</strong> <em>I… I must've deserved that… Oh Lord, have mercy on me…</em> ");
                } else if (t.npc.girlid === 56) {
                  html(
                    '<strong>Kateryna:</strong> <em>' +
                      "(Sobbing faintly) That… That was not how I imagined it. And you're too big… it hurts… </em> ",
                  );
                } else {
                  text(' ');
                  if (s.descroll2 === 1) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>Please… I’m in such pain… Why… Why did you fuck me so hard? </em>');
                  }
                  text(' ');
                  if (s.descroll2 === 2) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>(Sobbing) Why… I… I feel sick…</em>');
                  }
                  text(' ');
                  if (s.descroll2 === 3) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>I’m… I’m really… hurt! That was awful!</em>');
                  }
                  text(' ');
                  if (s.descroll2 === 4) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>Why did you have to hurt me like that?</em>');
                  }
                  text(' ');
                  if (s.descroll2 === 5) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>I never want to do that again… please… this is all over now…</em>');
                  }
                  text(' ');
                }
                html('<br><br>');
                show(s.girlnames, '$girlnames');
                html(' <strong>WILLPOWER (-3)</strong> has decreased! ');
                s.willpower -= 3;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.sexfeel === -5 || s.sexfeel === -4) {
              html(
                'The girl is very uncomfortable. It’s obvious that she didn’t enjoy her session and you’ve probably scarred her experience in a way that’ll take many months to recover. <br>' +
                  '<br>',
              );
              show(s.girlnames, '$girlnames');
              html(' <strong>WILLPOWER (-2)</strong> has decreased! ');
              s.willpower -= 2;
              text(' ');
            }
            text(' ');
            if (s.sexfeel === -3 || s.sexfeel === -2) {
              text(
                'The girl didn’t like this at all. She expresses serious discomfort and aversion to the act you just subjected her to and you’re really made her start off on the wrong foot concerning ',
              );
              if (s.hadanalvirgin) {
                text('anal sex');
              } else {
                text('vaginal sex');
              }
              text('.  ');
              if (s.willpower >= 1) {
                html('<br><br>');
                if (s.girlid === 54) {
                  html(
                    ' <strong>Rhea:</strong> <em>' +
                      "That wasn't what I expected… But I guess it's all part of God's plan.</em> ",
                  );
                } else if (t.npc.girlid === 56) {
                  html('<strong>Kateryna:</strong> <em>(Long sigh) I guess… It takes some time getting used to…</em> ');
                } else {
                  text(' ');
                  if (s.descroll2 === 1) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>That was really awful. Every thrust was… so painful… so powerful…</em>');
                  }
                  text(' ');
                  if (s.descroll2 === 2) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(
                      ' <em>That was really painful. Did you have to do me so hard? I thought I was going to die!</em> ',
                    );
                  }
                  text(' ');
                  if (s.descroll2 === 3) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>I… I hope I don’t have to do that again. I hope it’s all over. Please…</em>  ');
                  }
                  text(' ');
                  if (s.descroll2 === 4) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(
                      ' <em>Why did you do me like that? It was really painful. Didn’t you notice how I cried?</em>',
                    );
                  }
                  text(' ');
                  if (s.descroll2 === 5) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>I never thought it would feel so awful. I feel… Really injured…</em>');
                  }
                  text(' ');
                }
                html('<br><br>');
                show(s.girlnames, '$girlnames');
                html(' <strong>WILLPOWER (-1)</strong> has decreased! ');
                s.willpower -= 1;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.sexfeel === -2 || s.sexfeel === -1) {
              text(
                'The girl seems uncomfortable and lies stiff and motionless, crawled into a fetal position. When asked, ',
              );
              show(s.girlname, '$girlname');
              text(' turns her head and says: ');
              if (s.willpower >= 1) {
                html('<br><br>');
                if (s.girlid === 54) {
                  html(
                    ' <strong>Rhea:</strong> <em>' +
                      'That felt really strange, brother. You were rough, like an Arvannian plow, surging through my body… (Long silence)</em>' +
                      ' ',
                  );
                } else if (t.npc.girlid === 56) {
                  html('<strong>Kateryna:</strong> ');
                  el('em', {}, () => {
                    text('You were too… rough, ');
                    show(s.callname, '$callname');
                    text('. And the whole act felt too invasive. I don’t know how I am going to get used to this….');
                  });
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll2 === 1) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>It was… it felt strange… I don’t know…</em>');
                  }
                  text(' ');
                  if (s.descroll2 === 2) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>No, I didn’t like it at all. You did it too rough.</em> ');
                  }
                  text(' ');
                  if (s.descroll2 === 3) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(
                      ' <em>' +
                        'If you would’ve done it a bit gentler, I think I’d enjoyed it more. But now… now I’m just sore and feel ill.</em>' +
                        '  ',
                    );
                  }
                  text(' ');
                  if (s.descroll2 === 4) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>I don’t know how I feel. I didn’t find it nice at all, to be honest.</em>');
                  }
                  text(' ');
                  if (s.descroll2 === 5) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(
                      ' <em>Meh, it was… it was nothing special. Just a tingling sensation of pain and discomfort.</em>',
                    );
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.sexfeel >= 0 && s.sexfeel <= 2) {
              text(
                'It’s really hard to tell if the girl has enjoyed herself.  She’s silent but also seems comfortable and relaxed, maybe just due to the relief that the whole thing is over?',
              );
            }
            text(' ');
            if (s.sexfeel >= 3 && s.sexfeel <= 5) {
              text(
                'The girl seems to have enjoyed herself. She’s smiling and stroking her naked body, obviously very curious about the new sensations that’s rocked her body for the last hour or so. When she turns her head towards you, a relaxed slur of mumbling words confirms her blissful state: ',
              );
              if (s.willpower >= 1) {
                html('<br><br>');
                if (s.girlid === 54) {
                  html(
                    ' <strong>Rhea:</strong> <em>' +
                      "I… I enjoyed that. In a strange way. (Long pause) I hope I'm allowed to enjoy it.</em> ",
                  );
                } else if (t.npc.girlid === 56) {
                  html(
                    '<strong>Kateryna:</strong> <em>' +
                      "That was… fun… and exciting. (Smiles) I hope we can try it again sometime? I'm a bit sore at the moment, so we probably have to wait a couple of days.</em>" +
                      ' ',
                  );
                } else {
                  text(' ');
                  if (s.descroll2 === 1) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>Mmmh… that was really nice. Thank you for showing me!</em>');
                  }
                  text(' ');
                  if (s.descroll2 === 2) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>By the Moons. I loved it!</em> ');
                  }
                  text(' ');
                  if (s.descroll2 === 3) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(
                      ' <em>You’ve really showed me something I never thought I’d actually like. But this was… Wow!</em>  ',
                    );
                  }
                  text(' ');
                  if (s.descroll2 === 4) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(
                      ' <em>I hope we… I hope we can do it again someday? I really, really liked it! (Smiling)</em>',
                    );
                  }
                  text(' ');
                  if (s.descroll2 === 5) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>I never thought I’d like it this much! Thank you for showing me, Sir. (wink)</em>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.sexfeel >= 6 && s.sexfeel <= 7) {
              text(
                'The girl is still very aroused, stroking her naked body intensively while giving you a long, suggestive smile. You’ve really managed to arouse her curiosity, creating a perfect growing-ground for future ',
              );
              if (s.hadanalvirgin) {
                text('anal sex');
              } else {
                text('vaginal sex');
              }
              text('. ');
              if (s.willpower >= 1) {
                html('<br><br>');
                if (s.girlid === 54) {
                  html(
                    ' <strong>Rhea:</strong> <em>' +
                      "Wow. I… felt as if the Heavens embraced me. That was delightful. Please, let's try it again sometime. I hope feeling like this isn't a sin.</em>" +
                      '<br><br><strong>You:</strong> ',
                  );
                  el('em', {}, () => {
                    text("It isn't. Enjoy the moment. It is");
                    if (s.mcrel.faith !== 5) {
                      text(' your');
                    }
                    text(" God's true force you're feeling. He created you. Remember. What you do is his will.");
                  });
                  text(' ');
                } else if (t.npc.girlid === 56) {
                  html(
                    '<strong>Kateryna:</strong> <em>WOW! That was… wonderful. Thank you, thank you for everything.</em> ',
                  );
                } else {
                  text(' ');
                  if (s.descroll2 === 1) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    text(' ');
                    el('em', {}, () => {
                      text(
                        'I… I think I’m in love. A man such as you, who can fuck a woman like this. Wow, I’m so lucky! ',
                      );
                      s.masterlove += 20;
                    });
                  }
                  text(' ');
                  if (s.descroll2 === 2) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>I think I love you! That was… that was Heaven!</em>');
                  }
                  text(' ');
                  if (s.descroll2 === 3) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    text(' ');
                    el('em', {}, () => {
                      text('Fucking Moons. This was the greatest thing I’ve ever experienced. Thank you, ');
                      show(s.callname, '$callname');
                      text('! You took me to heaven and back. Haha…');
                    });
                    text('  ');
                  }
                  text(' ');
                  if (s.descroll2 === 4) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(' <em>Wow! Just wow. I never knew sex could be so fucking awesome.</em>');
                  }
                  text(' ');
                  if (s.descroll2 === 5) {
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(
                      ' <em>Wow! Thank you for turning this little girl into a woman (laughter). I really am lucky!</em>',
                    );
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.sexfeel >= 8) {
              text('She couldn’t get off with a better start for her ');
              if (s.hadanalvirgin === true) {
                text('anal');
              } else {
                text('sexual');
              }
              html(
                " debut. You’ve managed to arouse her greatly – telling from her lustful shivers and moans. The girl is all over you, like you're still having sex, wrapping her legs and arms around your body and stroking your genitals with enticed pleasure.  <br>" +
                  '<br>',
              );
              if (s.girlid === 54) {
                html(' <strong>Rhea:</strong> ');
                el('em', {}, () => {
                  text(
                    '(Crying in happiness) It was… It was as if I danced with the angels of Heaven. Thank you, brother ',
                  );
                  show(s.pcFirstName, '$pcFirstName');
                  text(
                    ', for showing me this new world. I hope I can continue traversing it without committing sin.  ',
                  );
                });
                html('<br><br><strong>You:</strong> ');
                el('em', {}, () => {
                  text("You're safe Rhea. It's all part of ");
                  if (s.mcrel.faith !== 5) {
                    text('your');
                  }
                  text(" God's plan.");
                });
                text(' ');
              } else if (t.npc.girlid === 56) {
                html(
                  '<strong>Kateryna:</strong> <em>' +
                    "Ooow…. Yes… I've never… ever experienced something like that before. Feeling you inside me… I want you to fuck me again. Please, even if it hurts… I'm such a lucky girl!</em>" +
                    ' ',
                );
              } else {
                text(' ');
                if (s.descroll2 === 1) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(' <em>Please, please, oh please, can’t we do this again? Tonight? Tomorrow?</em>');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text(
                      'You’ve made me so happy! Thank you for persuading me and showing me this world of pleasure. I’m so lucky to be your ',
                    );
                    if (s.wsex >= 1) {
                      text('wife');
                    } else {
                      text('servant');
                    }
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
                  html(' <em>This… That was… Wow! I’m really lucky to be… to be yours!</em> ');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text('Wow, I think I’m in love. You’ve made me so happy! Mmmh! Thank you for this.');
                    s.masterlove += 15;
                  });
                }
                text(' ');
                if (s.descroll2 === 5) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(
                    ' <em>' +
                      'I never thought it would be like this. I’m so fucking lucky! Wow! I’m still tingling down there.</em>',
                  );
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.analvirgincancel === true && s.toobig === true) {
            text(' Unfortunately, your massive shaft is too big to enter ');
            show(s.girlnames, '$girlnames');
            text(
              " virgin ass. The girl's sphincter needs to be trained with dildos or butt plugs before you can have anal sex with her.  ",
            );
            if (s.girlid === 54) {
              html('<br><br><strong>Rhea:</strong> <em>God does not want it.</em> ');
            }
            text(' ');
            s.pic = 41;
            text(' ');
            s.analvirgincancel = false;
            s.toobig = false;
            text(' ');
          }
          s.hadanalvirgin = false;
          s.hadvirgin = false;
        });
        el('div', { class: 'pic' }, () => {
          include('Actives');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.wsex >= 1) {
              text(' ');
              link('Continue', 'WInt');
              text(' ');
            } else {
              text(' ');
              link('Continue', 'Interact');
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
          });
          el('div', { class: 'alt4' }, () => {
            include('OptionsETC');
          });
        });
      });
      el('div', { class: 'acts2' }, () => {
        el('div', { class: 'alt1b' }, () => {
          include('HealthSystem');
        });
        el('div', { class: 'alt2b' }, () => {
          include('StamSystem');
        });
        el('div', { class: 'alt3b' }, () => {
          include('Time');
        });
        el('div', { class: 'alt4b' }, () => {
          include('alt4');
        });
        el('div', { class: 'alt6b' }, () => {
          include('HomeGo');
        });
      });
    });
  });
}
