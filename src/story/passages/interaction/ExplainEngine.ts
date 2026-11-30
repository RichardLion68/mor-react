// Migrated from Twine passage "ExplainEngine" (tags: nobr).
import { el, html, include, random, s, setup, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'ExplainEngine', tags: ['nobr'] };

export default function p_ExplainEngine() {
  include('DiceRolls');
  text(' ');
  s.descroll3 = random(1, 5);
  text(' ');
  s.descroll2 = random(1, 5);
  text(' ');
  t.mani = true;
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
  if (s.willpower <= 0) {
    s.chance += 120;
  }
  text(' ');
  if (s.willpower <= 9) {
    s.chance += 10;
  }
  text(' ');
  if (s.willpower <= 19) {
    s.chance += 5;
  }
  text(' ');
  if (s.willpower >= 30) {
    s.chance -= 10;
  }
  text(' ');
  if (s.willpower >= 40) {
    s.chance -= 10;
  }
  text(' ');
  if (s.willpower >= 60) {
    s.chance -= 10;
  }
  text(' ');
  if (s.willpower >= 80) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterlove <= 9) {
    s.chance -= 24;
  }
  text(' ');
  if (s.masterlove <= 19) {
    s.chance -= 15;
  }
  text(' ');
  if (s.masterlove <= 29) {
    s.chance -= 12;
  }
  text(' ');
  if (s.masterlove <= 39) {
    s.chance -= 5;
  }
  text(' ');
  if (s.scarefactor >= 2) {
    s.chance -= 20;
  }
  text(' ');
  if (s.scarefactor >= 5) {
    s.chance -= 20;
  }
  text(' ');
  if (s.action3 === false && s.teeny >= 1 && s.age <= 19) {
    s.chance += 25;
  }
  text(' ');
  if (s.traitdom >= 51) {
    s.chance -= 25;
  }
  text(' ');
  if (s.traitdom >= 51 && s.willpower >= 60) {
    s.chance -= 10;
  }
  text(' ');
  if (s.kind >= 40) {
    s.chance += 10;
  }
  text(' ');
  if (s.action3 === false) {
    s.chance += 10;
  }
  text(' ');
  if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 15) {
    s.chance += 12;
  }
  text(' ');
  s.chance += s.respect;
  text(' ');
  if (s.goodstart === true) {
    s.chance += 2;
  }
  text(' ');
  if (s.traitdaddy >= 5 && s.masterage >= 40) {
    s.chance += 20;
  }
  text(' ');
  if (s.traitdaddy >= 5 && s.masterage >= 60) {
    s.chance += 10;
  }
  text(' ');
  if (s.traitdaddy >= 5 && s.masterage <= 24) {
    s.chance -= 20;
  }
  text(' ');
  if (s.traitfem >= 5 && s.willpower >= 40) {
    s.chance -= 20;
  }
  text(' ');
  if (s.action !== 0) {
    text(' ');
    s.daycount += 1;
    text(' ');
    addmins(6);
    text(' ');
  }
  text(' ');
  if (s.action === 0) {
    text(' ');
    el('b', {}, () => {
      text("You're currently talking in a ");
      el('em', {}, () => {
        if (s.action3 === false) {
          text('Normal');
        } else {
          text('Dominant');
        }
      });
      text(' tone.');
    });
    html('<br><br> What do you want to discuss with ');
    show(s.girlname, '$girlname');
    html('? <br><br>');
  }
  text(' ');
  if (s.action === 1) {
    text(' ');
    s.daycount += 3;
    text(' ');
    addmins(18);
    text(' ');
    if (s.action3 === false) {
      text('You sit down together with ');
      show(s.girlname, '$girlname');
      html(
        ' and start a thorough discussion about the girl’s chores and other duties in your household. You try your best to be firm and determined, without sounding too bossy or cruel.  <br>' +
          '<br> As your discussion concludes, you round it up by saying: <br><br>',
      );
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text('Now, can we agree on that? You’ll do as I tell you from now on?');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('That doesn’t sound too hard, does it?');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text('I think you could manage all that stuff just fine. I don’t ask too much from you, to be honest.');
        }
        text(' ');
        if (s.descroll3 === 4) {
          text('I think you’ll do just fine. Trust me!');
        }
        text(' ');
        if (s.descroll3 === 5) {
          text('So, I think we’re done concerning that subject. You’ll do fine! Just think about what I said, okay?');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.action3 === true) {
      text('You corner ');
      show(s.girlname, '$girlname');
      html(
        ' and reprimand the girl – telling her that she needs to perform her household duties a lot better if she’s to avoid punishment or future cruelties. By using harsh words, you hope to admonish the girl enough to break her willpower – at least to some extent.  <br>' +
          '<br> As your discussion concludes, you round it up by saying: <br><br>',
      );
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            "And my belt is never far away! In fact, it's always hungry for a slave’s cute little ass! You hear me? You better improve",
          );
          if (s.age <= 19) {
            text(', young lady');
          }
          text('!');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            'I’ll count each violation you make. For every single one, I’ll mark down five lashes. Do I make myself clear?',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text('Now, is it all clear? You wanna do good for your master?');
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            'If you misbehave or if I catch you doing something you’re not supposed to do, I’ll give you a bedtime whipping. So that you’ll fall to sleep feeling my anger over your ass! ',
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text('Is everything clear, slave? If you have any objections, you can take it up with my belt.');
        }
        text(' ');
      });
      text(' ');
    }
    html('<br><br>');
    if (s.happiness <= 9) {
      text(' ');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(
          ' is too depressed. You fail to get any response out from her except a few sobs and shivers of discomfort. ',
        );
        if (s.action3 === true) {
          html('<br><br>Your sadistic tone has further propelled her into depression.');
          s.happiness -= 3;
          s.masterlove -= 3;
          s.willpower -= 1;
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40 && s.happiness >= 10) {
      text(' ');
      show(s.girlname, '$girlname');
      html(
        ' becomes slightly aroused when you try to command her, and she gives you a playful response in return: <br>' +
          '<br>',
      );
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 <= 1) {
          text('This little slave of yours is always ready to do her duty, ');
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'Surely, master should know that his slave is always ready to attend her duties. Cleaning, cooking… spreading her butt-cheeks…',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'I’m always trying my best to please you. In all possible ways. But I think I actually deserve a punishment. A really, really cruel and really long flogging…',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('If your slave behaves badly in any way, I hope you spank her really good. She deserves a punishment.');
        }
        text(' ');
        if (s.descroll2 >= 5) {
          text('Slaves that behave badly should be flogged. And brutalized. I hope ');
          show(s.callname, '$callname');
          text(' makes sure I get my punishment if something would happen that you don’t like.');
        }
        text(' ');
      });
      text(' ');
      s.arousal += 1;
      text(' ');
    }
    text(' ');
    if (s.willpower <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 && s.happiness >= 10) {
      html(' The girl responds obediently: <br><br>');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'Master’s little slave does her best to please you! If I’ve misbehaved, I… I’m ready to taste your cane…',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'If your slave has done something bad… I… I’m ready to take my punishment. I… I’m happily… accepting your belt over my buttocks… (Sniffling)',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('If there’s something you don’t like about my chores, I’m ready to receive my punishment.');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('I’m always your humble servant, ');
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
        if (s.descroll2 === 5) {
          text('Know that I’m always ready to serve you, ');
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.happiness >= 10 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 && s.willpower >= 1) {
      text(' ');
      if (s.action3 === false) {
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html('<br><br>');
          show(s.girlname, '$girlname');
          html(' fails to heed your words properly despite your honest and respectful attitude.  <br><br>');
          if (s.willpower >= 60) {
            s.descroll2 -= 1;
          }
          if (s.willpower >= 40) {
            s.descroll2 -= 1;
          }
          if (s.willpower <= 39) {
            s.descroll2 += 1;
          }
          if (s.willpower <= 19) {
            s.descroll2 += 1;
          }
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.girlid !== 13) {
              text(' ');
              if (s.descroll2 <= 0) {
                text("I'll maybe do that when I get the time. Okay? Understood? ");
                t.def = true;
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 1) {
                text('I may be a bit off today, but you’ll just have to deal with that. ');
                t.def = true;
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('(Yawn) Well, maybe. But I’m feeling a bit under the weather today, so I’ll just chill instead.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('(Yawn) Yeah, okay, okay. I get it. ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("Okay, I’ll try to do everything you asked. But I can't promise anything.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text('Yeah, I’ll do it. Eventually. I promise.');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  "I know, I know… I'm perfectly aware of our agreement. But I don’t have arms like a Hindu God, okay? One thing at a time.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'So you want me to be in five places at the same time? Impossible. Please, be a little more realistic, okay?',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("I disagree. I believe I've become more and more settled and effective in this household. ");
                if (s.daysa <= 3) {
                  text('Despite my limited time here so far.');
                }
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("Ehm… Alright. I hear you. I'll think about it, okay? ");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  "I'll eventually come around to all that. But I am only one woman and that limits me from tending to all your rooms simultaneously, Master.",
                );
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
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              " Your approach successfully affects the girl, who'll make an honest and thoughtful attempt to review her duties toward your household. <br>" +
              '<br>',
          );
          if (s.willpower >= 60) {
            s.descroll2 -= 1;
          }
          if (s.willpower >= 40) {
            s.descroll2 -= 1;
          }
          if (s.willpower <= 39) {
            s.descroll2 += 1;
          }
          if (s.willpower <= 19) {
            s.descroll2 += 1;
          }
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 <= 0) {
              text('Okay. I get what you’re saying. At least some parts of it. I’ll make it work, I promise.');
            }
            text(' ');
            if (s.descroll2 === 1) {
              text('Okay. I promise I’ll think about it. I understand what you want from me. ');
              if (s.age <= 18) {
                text('You have to understand, ');
                show(s.callname, '$callname');
                text(", I'm still very young. It takes time to learn all this stuff, okay?");
              }
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("I’ll improve, I promise. I'll think about what you said.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'Sure I’ll think about what you said and start doing it as soon as possible. Thanks for letting me know.',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Thank you for the information, mas…, ');
              show(s.callname, '$callname');
              text('. I’ll really think about what you said.');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text('I’m sure you’ll see an improvement right away. Thank you ');
              show(s.callname, '$callname');
              text(' for giving me the heads up.');
            }
            text(' ');
          });
          text(' ');
          if (s.descroll2 >= 4 && s.av_domestic <= 79) {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Domestic skill (+1)</strong> has increased!');
            s.av_domestic += 1;
          }
          text(' ');
          if (s.skillroll <= 16 && s.discipline <= 49) {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Discipline</strong> has increased by one point!');
            s.discipline += 1;
            t.nowill = true;
          }
          text(' ');
          if (s.descroll2 >= 3 && t.nowill !== true) {
            html('<br><br>');
            t.willd = 1;
            if (s.traitsub >= 50) {
              t.willd += 1;
            }
            show(s.girlnames, '$girlnames');
            text(' ');
            el('strong', {}, () => {
              text('WILLPOWER (-');
              show(t.willd, '_willd');
              text(')');
            });
            text(' has decreased! ');
            s.willpower -= t.willd;
            text('  ');
          }
          text(' ');
          if (s.descroll2 >= 5 && s.traitsub <= 99 && s.willpower <= 29) {
            html('<br><br> Her <strong>Submissive Trait value (+1)</strong> has increased! ');
            s.traitsub += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action3 === true) {
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Fail');
          html("<br><br> Despite uttering a tirade of callous words, you're unsuccessful in steering ");
          show(s.girlname, '$girlname');
          html(' toward the direction you want her. <br><br>');
          if (s.willpower >= 60) {
            s.descroll2 -= 1;
          }
          if (s.willpower >= 40) {
            s.descroll2 -= 1;
          }
          if (s.willpower <= 39) {
            s.descroll2 += 1;
          }
          if (s.willpower <= 19) {
            s.descroll2 += 1;
          }
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 <= 0) {
              text("Haha, you’re so cute when you're mad. Don’t ever try to decide over me again, understood? ");
              if (s.masterlove <= 49) {
                text('Asshole…');
              }
              text(' ');
              t.def = true;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 1) {
              text('Haha, you’re just pathetic. Leave me alone! ');
              t.def = true;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'You’re really sick. Speaking to me like that. Who do you think I am? I’m not your obedient little slave! Just because you\'ve "acquired" me doesn’t mean I\'m some kind of domestic animal. ',
              );
              t.def = true;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Please stop speaking like that. You’re awful!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                'Please, I’ll never be your mindless slave. Try to show me some respect instead. I deserve that a lot more.',
              );
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text(
                '(Shivering voice) You’re really evil… Please, I’ll do my best, but I’ll never listen to such words.',
              );
            }
            text(' ');
          });
          text(' ');
          s.masterlove -= 3;
          text(' ');
          s.happiness -= 1;
          text(' ');
          s.kind -= 1;
          text(' ');
          s.scarefactor += 2;
          text(' ');
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Success');
          html(
            '<br><div class="tex10px"><br></div>' +
              " The girl's shivering body and scared eyes tell you that your words have touched her and that you've managed to mentally affect your servant. <br>" +
              '<div class="tex10px"><br></div>',
          );
          if (s.willpower >= 60) {
            s.descroll2 -= 1;
          }
          if (s.willpower >= 40) {
            s.descroll2 -= 1;
          }
          if (s.willpower <= 39) {
            s.descroll2 += 1;
          }
          if (s.willpower <= 19) {
            s.descroll2 += 1;
          }
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 <= 1) {
              text('(Sobbing) I… Please… No! I’ll do as you say. Just don’t hurt me!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Okay, okay, please! I’ll listen! I’ll listen to what you said, and I’ll improve.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Of… of course, ');
              show(s.callname, '$callname');
              text('. I’ll really try to be the best slave you can imagine.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('No, you don’t have to whip your slave. I’ll do really good, I swear!');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text('Your… your slave is always ready to please you... You know that.');
            }
            text(' ');
          });
          text(' ');
          if (s.skillroll <= 10 && s.manipulate <= 89) {
            html('<br><br> Your <strong>Manipulate skill (+1)</strong> has increased!');
            s.manipulate += 1;
            text(' ');
          }
          text(' ');
          if (s.skillroll <= 15 && s.discipline <= 49) {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Discipline</strong> has increased by one point!');
            s.discipline += 1;
          }
          html("<br><br> The girl's ");
          el('strong', {}, () => {
            text('WILLPOWER (-');
            if (s.traitsub <= 49) {
              text('2');
            } else {
              text('3');
            }
            text(')');
          });
          html(
            ' and <strong>Affection (-3)</strong> toward you have decreased! <br><br> Her <strong>' +
              'Fear (+1)</strong> has also increased!',
          );
          s.afraid += 1;
          text(' ');
          if (s.defcount >= 1) {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Defiance (-1)</strong> has decreased! ');
            s.defcount -= 1;
            text(' ');
          }
          text(' ');
          if (s.descroll2 >= 5 && s.traitsub <= 99 && s.willpower <= 29) {
            html('<br><br> Her <strong>Submissive Trait value (+1)</strong> has also increased! ');
            s.traitsub += 1;
            text(' ');
          }
          text(' ');
          if (s.willpower >= 15) {
            s.scarefactor += 2;
          }
          text(' ');
          s.willpower -= 2;
          text(' ');
          if (s.traitsub >= 50) {
            s.willpower -= 1;
          }
          text(' ');
          s.masterlove -= 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.talkchores = true;
    text(' ');
  }
  text('  ');
  if (s.action === 2) {
    text(' ');
    s.daycount += 3;
    text(' ');
    addmins(18);
    text(' ');
    if (s.willpower <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 59 && s.masterlove <= 79) {
      text(' ');
      el('b', {}, () => {
        el('em', {}, () => {
          show(s.girlname, '$girlname');
          text(' is already your obedient sex slave and will agree to any depraved action you have in mind.');
        });
      });
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 60) {
      text(' ');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(
          ' is already highly corrupted. Convincing or explaining sexual chores to the girl will not give any additional effects. ',
        );
      });
      text(' ');
    }
    text(' ');
    if (s.masterlove >= 80 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 59) {
      text(' ');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(
          ' is already very affectionate toward you. Convincing or explaining sexual chores to the girl will not give any additional effects. ',
        );
      });
      html('<br><br>');
      if (s.girlid === 1) {
        text(' ');
        t.ran = random(1, 4);
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              "I love you more than I ever loved Mr. Robert. Just so you know. You're my new… daddy! (laughter) Oh, sorry. That was a bad joke, dear.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              " You're my everything. You're like… my lover, my husband, my Master, my father… All baked into one, fantastic man.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text("You're my Master, my man, my guide. My everything. Thanks for taking care of me!");
          }
          text(' ');
          if (t.ran === 4) {
            text('How are you today, dear? Wanna do something? ');
            if (s.daycount >= 190) {
              text("It's getting late, but we have a few hours.");
            }
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.masterlove <= 79 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 59 && s.willpower >= 1) {
      text('  ');
      if (s.action3 === true) {
        text(' You decide to use all of your masculine domination in an attempt to convince ');
        show(s.girlname, '$girlname');
        text(' that she should always give herself sexually to her ');
        show(t.callyou, '_callyou');
        html('. <br><br> As your discussion concludes, you round it up by saying: <br><br>');
        s.descroll3 = random(1, 8);
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text('Do you understand? You’re my pet. My little sex-toy. I will do with you as I please. ');
            if (t.npc.cumpussy >= 2) {
              text(
                "I've already tasted your body and I intend to do it again. You'll throw yourself at me willingly this time.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              'So, are we clear? You’re nothing more than a cum-dumpster and I use you for my own gratification whenever I wish.',
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              'So, I don’t have to repeat all that? You understand that you’re nothing more than my cock-whore, that’s supposed to be ready whenever her master commands? ',
            );
            if (t.npc.cumpussy >= 2 || t.npc.cumass >= 2) {
              text("I know your body likes it. (Smiles) I've screwed it already. I know every part of that ");
              if (t.npc.age <= 21) {
                text('young');
              }
              text(' ass of yours.');
            }
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('It’s all clear? You’re my slave. You’re my fuck-toy. Your little ');
            if (s.age <= 19) {
              text('teenage');
            }
            text(' cunt belongs to me. ');
            if (t.npc.cumpussy >= 2) {
              text("I've already fucked you before and I don't intend to stop. ");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 5) {
            text('So I guess it’s all clear now? You’re nothing more than my ');
            if (s.age <= 19) {
              text('teenage');
            }
            text(' cock-slut, ready to take my shaft every hour of the day.');
          }
          text(' ');
          if (s.descroll3 === 6) {
            text('So, repeat after me, ');
            show(s.girlname, '$girlname');
            text(', "I don’t own this body"… "I don’t own this body"… Say it!');
          }
          text(' ');
          if (s.descroll3 === 7) {
            text(
              'There’s one mantra that’ll help you. Just repeat, "I don’t own this body" enough times and it’ll stick.',
            );
          }
          text(' ');
          if (s.descroll3 === 8) {
            text(
              'There’s one really good sayin’, "I don’t own this body"… We should tattoo it on your lower back! A good mantra! Remember it. Become it.',
            );
          }
          text(' ');
        });
        if (s.masterlove >= 60) {
          s.chance += 15;
        }
        if (s.masterlove >= 70) {
          s.chance += 15;
        }
        if (s.happiness <= 9) {
          s.chance -= 15;
        }
        if (s.afraid >= 1) {
          s.chance += s.afraid;
        }
        html('<br><br>');
        if (s.chance <= 0) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              ' The girl is unaffected by your words. She’s either too mentally strong or you didn’t muster enough power in your voice to sound determined. ',
          );
          if (s.happiness <= 9) {
            text('Her depressed state also affects her ability to take your words seriously.');
          }
          html('<br><br>');
          if (s.willpower >= 60) {
            s.descroll2 -= 1;
          }
          if (s.willpower >= 40) {
            s.descroll2 -= 1;
          }
          if (s.willpower <= 39) {
            s.descroll2 += 1;
          }
          if (s.willpower <= 19) {
            s.descroll2 += 1;
          }
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 <= 0) {
              text(
                'Are you fucking serious? What the hell are you trying to pull? You’re disgusting. Leave me alone! ',
              );
              t.def = true;
              text(' ');
              if (t.npc.hate >= 2) {
                text(
                  "You've already destroyed or relationship with the shit you've done. I thought it couldn't get any worse.",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 1) {
              text('Stop it. Just leave me alone! I’ve had enough pervs to deal with during my life. ');
              t.def = true;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'You’re a sick man. I’m not gonna give in to your fantasies. Even if you tie me up, I’ll still feel proud and free. ',
              );
              if (t.npc.hate >= 2) {
                text("(Laughs) All the things you've done to me… I'll never forget.");
              }
              text('  ');
              t.def = true;
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (s.girlid === 1 && s.willpower >= 30) {
                text(
                  "Mr. Robert's janitor tried something like this when I was a young girl. He was at me for years, but failed in his… attempts. I’m not gonna give you the satisfaction of breaking me, Sir. ",
                );
              } else {
                text('Your words are just pathetic. Leave me alone, please. ');
                if (t.npc.hate >= 2) {
                  text("I will never forget all the things you've done to me.");
                }
                text(' ');
                t.def = true;
                text(' ');
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Please… You’re scaring me! But it doesn’t matter. I’m not gonna break. I’ll never become your ');
              if (s.age <= 18) {
                text('little');
              }
              text(" whore, if that's what you think. ");
              if (s.girlid === 1) {
                text(
                  "Master Robert said something like that when I was only 14 years old, during one of his bouts of insanity. I didn’t give in then and I won't give in now. Rumblings of a mad man. That's what it is. I hope you'll come to your senses.",
                );
              } else {
                if (t.npc.cumpussy >= 2 || t.npc.cumass >= 2) {
                  text("You've been inside me before, I know, but I won't allow you inside me again!");
                }
              }
              text(' ');
              t.def = true;
              text(' ');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text('What you ask from me is… horrible. It’s sick. Please, just leave me alone, okay? ');
              if (t.npc.hate >= 2) {
                text("I… I…I'm so tired of all the things you force me to do.");
              }
              text(' ');
            }
            text(' ');
          });
          s.scarefactor += 2;
          s.masterlove -= 8;
          if (s.traitjaded >= 51) {
            s.happiness -= 1;
            t.ha = 1;
          } else {
            s.happiness -= 5;
            t.ha = 5;
          }
          if (s.happiness >= 50) {
            s.happiness = 49;
          }
          s.kind -= 1;
          html('<br><br> Her <strong>Anger (+2)</strong>, ');
          el('strong', {}, () => {
            text('Happiness (-');
            show(t.ha, '_ha');
            text(')');
          });
          html(', <strong>Kindness (-1)</strong> and <strong>Affection (-8)</strong> toward you have been modified. ');
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Success');
          html('<br><br>');
          if (s.masterlove <= 49) {
            text(' Your words manage to shock the');
            if (s.happiness <= 9) {
              text(' depressed');
            }
            text(' girl, causing frightful shivers to run through her body. ');
          }
          text(' ');
          if (s.masterlove >= 50 && s.masterlove <= 69) {
            text(' Your words manage to affect the');
            if (s.happiness <= 9) {
              text(' severely depressed');
            }
            text('  girl, who looks down on the floor with a blank expression in her face. ');
          }
          text(' ');
          if (s.masterlove >= 70) {
            text(
              ' Your words manage to affect the girl, who looks both startled and acceptant of her obvious position as your property.  ',
            );
          }
          html('<br><br>');
          if (s.willpower >= 60) {
            s.descroll2 -= 1;
          }
          if (s.willpower >= 40) {
            s.descroll2 -= 1;
          }
          if (s.willpower <= 39) {
            s.descroll2 += 1;
          }
          if (s.willpower <= 19) {
            s.descroll2 += 1;
          }
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.masterlove <= 69) {
              text(' ');
              if (s.descroll2 <= 1) {
                if (s.happiness <= 9) {
                  text('(Sobbing)');
                }
                text(' I… I don’t know what to say. It’s disgusting… I…');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('(Sobbing) Alright. I understsand. Please, just… don’t hurt me!');
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.happiness <= 9) {
                  text('(Sobbing)');
                }
                text(' What… What have I done to deserve this? Please, show mercy. I don’t wanna get hurt. ');
                if (s.happiness <= 9) {
                  text("I don't need this. I'm already so depressed…");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                if (s.happiness <= 9) {
                  text('(Tired, depressed gaze)');
                }
                text(' I… I promise I’ll be a good girl, as… as long as you don’t hurt me! ');
                if (t.npc.cumpussy >= 2 || t.npc.cumass >= 2) {
                  text("I'll… allow you to take me again. Just promise you'll be careful.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text('Please, ');
                show(s.callname, '$callname');
                text(', I… (sobbing) I do my best to be a good slave. I… I promise I’ll improve! Just don’t hurt me. ');
                if (s.happiness <= 9) {
                  text("My anxiety can't handle anymore…");
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 <= 1) {
                text('I… I didn’t… Well… I don’t know what to say, but… ');
                if (t.npc.hate >= 2) {
                  text("I know your cruelty. I understand it'll… affect me again if I disobey. I'll do my best…");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("(Sobbing) I'll try to be more accepting towards that… Just… Don’t… Hurt me, okay, dear?");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "I'll try to be a good girl… We get along so nicely together… I understand… Some parts of what you're saying.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I… I promise I’ll be a good girl. You've been so nice to me…");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text('Please, ');
                show(s.callname, '$callname');
                text(", I… understand what you're saying…");
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          if (s.scarefactor <= 1) {
            s.scarefactor += 1;
          }
          text(' ');
          s.masterlove -= 2;
          text(' ');
          if (s.traitjaded <= 49) {
            s.happiness -= 7;
            t.ha = 7;
          } else {
            s.happiness -= 2;
            t.ha = 2;
          }
          text(' ');
          if (s.happiness >= 50) {
            s.happiness = 49;
          }
          text(' ');
          s.kind -= 1;
          text(' ');
          s.afraid += 1;
          text(' ');
          if (s.traitsub >= 50) {
            s.willpower -= 1;
          }
          text(' ');
          if (s.willpower >= 10) {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>WILLPOWER (-2)</strong> has decreased! ');
            s.willpower -= 2;
            text(' ');
          }
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Fear (+1)</strong>, ');
          el('strong', {}, () => {
            text('Happiness (-');
            show(t.ha, '_ha');
            text(')');
          });
          html(', <strong>Kindness (-1)</strong> and <strong>Affection (-2)</strong> toward you have been modified! ');
          if (s.defcount >= 1) {
            html('<br><br> Her <strong>Defiance (-1)</strong> has also decreased! ');
            s.defcount -= 1;
            text(' ');
          }
          text(' ');
          s.event3 = true;
          text(' ');
        }
        text(' ');
        if (s.manipulate <= 99 && (s.skillroll <= 7 || s.skillroll === 69)) {
          html('<br><br> Your <strong>Manipulate skill (+1)</strong> has increased! ');
          s.manipulate += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action3 === false) {
        text(' You decide to use moderate and careful words in your attempt to convince ');
        show(s.girlname, '$girlname');
        html(
          ' that it would be to the benefit of both of you if she could act obediently as your mistress. You conclude your discussion by saying: <br>' +
            '<br><b>You:</b> ',
        );
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text('Sharing my bed, letting our bodies… exchange pleasurable moments... Wouldn’t that be nice? ');
            if (t.npc.age <= 19) {
              text("I know you're very young but Raana is a tough world. You grow up fast in Ikaanos.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('So, how does that make you feel? Be my lover. Sharing my bed. Us two… Together. ');
            if (t.npc.age <= 19 && s.masterage >= 30) {
              text("I know I could almost be your father but… That won't stand in our way.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 3) {
            if (t.npc.status <= 2) {
              text(
                'That is actually something that’s expected from slaves. And yes, you are a slave. But wouldn’t it be nice if you could do it voluntarily? ',
              );
              if (t.npc.status !== 10) {
                text('Become my wife?');
              }
              text(' Be my lover?');
            } else {
              text(
                " I know you're not a slave and that I can't demand it from you but it's something that would benefit your position here at my household. Share my bed, and I'll give you heaven. ",
              );
            }
          }
          text(' ');
          if (s.descroll3 === 4) {
            if (t.npc.cumpussy >= 2 || t.npc.cumpussy >= 2) {
              text(
                "I've already been inside you, and I know you enjoyed yourself. Why don't take all that to another level? ",
              );
            } else {
              text('Becoming my mistress would be the best choice. Period. Think about it.');
            }
            if (t.npc.status >= 3) {
              text(
                "You're not a slave. I cannot demand that from you. But it would give you a position here that you'll enjoy.",
              );
            }
          }
          text(' ');
          if (s.descroll3 === 5) {
            text("Think of all the pleasure you'd get. The happiness… Wow. At least give it some thought.");
          }
          text(' ');
          if (s.masterage >= 46) {
            text(' ');
            if (s.descroll2 <= 3) {
              text(' I know I’m much older than you, but there’s so much you could learn!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(' I know I could be your father. There’s an age difference. But I also know my way around a ');
              if (s.age <= 19) {
                text('teenage');
              } else {
                text('young woman’s');
              }
              text(' body as much as anyone. Give me a chance.');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text(
                ' Of course, I’m older. I could be your father. But it doesn’t matter. I am still a strong and agile man. I can make your young body tremble from delight and I can be as much fun as anyone that’s younger.',
              );
            }
            text(' ');
          }
          html('<br><br>');
        });
        text(' ');
        if (s.masterlove >= 60) {
          s.chance += 15;
        }
        text(' ');
        if (s.masterlove >= 70) {
          s.chance += 10;
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          t.charm = true;
          text(' ');
          include('Fail');
          html('<br><br>');
          if (s.girlid !== 13) {
            text(' Your words are met by indifference and coldness. It’s obvious that ');
            show(s.girlname, '$girlname');
            html(' doesn’t share your thoughts on this matter. At least not right now.  <br><br>');
            if (s.happiness <= 9) {
              html(
                ' Her depressed state makes it even harder for her to grasp and understand your suggestions.  <br>' +
                  '<br>',
              );
            }
            text(' ');
            if (s.willpower >= 60) {
              s.descroll2 -= 1;
            }
            text(' ');
            if (s.willpower >= 40) {
              s.descroll2 -= 1;
            }
            text(' ');
            if (s.willpower <= 39) {
              s.descroll2 += 1;
            }
            text(' ');
            if (s.willpower <= 19) {
              s.descroll2 += 1;
            }
            text(' ');
            if (s.state === 0) {
              s.descroll2 = 6;
            }
            text(' ');
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.girlid !== 3 && s.girlid !== 5) {
                text(' ');
                if (s.descroll2 <= 1) {
                  text('You think I wanna be your good little whore? Well, think again.');
                  if (s.masterlove <= 39) {
                    text(' Sicko. ');
                    t.def = true;
                    text(' ');
                  }
                  text(' ');
                  if (s.girlid === 2) {
                    text("I'm a girl that's lived out there. In the jungles. I cannot be tamed.");
                  }
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text(
                    'It’s appalling really. I’ll probably never become that girl you wish me to be. So why even bother? ',
                  );
                  t.def = true;
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text('You’re really awkward. I can’t… I’ll just… Well, I don’t even know what to say. ');
                  if (s.girlid === 1 && s.scarefactor <= 0 && s.masterlove >= 10) {
                    text("My old master respected my… sexual integrity. I hope you'll do that too.");
                  }
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text(
                    'Okay. That was… Awkward. I don’t know what to say. But I won’t share your bed like that. Never. ',
                  );
                  if (s.dayblock === 6 && t.npc.status >= 3 && t.npc.status !== 10) {
                    text(
                      'Besides, I would never have time for a relationship between all the exams and homework from the academy.',
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 >= 5) {
                  text("Sorry, I… I don't think I can become your… lover, or whatever you want to call it. I’m a ");
                  if (s.age <= 24) {
                    text('young girl');
                  } else {
                    text('woman');
                  }
                  text(' who just wants to work ');
                  if (t.npc.status <= 2) {
                    text('for her freedom');
                  } else {
                    text('here and make my own money');
                  }
                  text('. Please don’t ask that from me. ');
                  if (s.dayblock === 7 && t.npc.status >= 3 && t.npc.status !== 10) {
                    text(
                      "I'm currently also very busy teaching at the academy. I don't think I have time for a relationship.",
                    );
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll2 <= 1) {
                  text(
                    "I… I know that you expect that from me. But I could never do it in a genuine way. I hope you'll understand that.",
                  );
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text(
                    "I know that I'm your slave but… But I never think I could love you in a real way. I could never be your wife.",
                  );
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text(
                    "I know what's expected of me. But… I don’t think I could offer myself in that way. Emotionally. I hope you understand, ",
                  );
                  show(s.callname, '$callname');
                  text('.');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text('You own my body. I know that. But I could never be… your wife. At least not for real.');
                }
                text(' ');
                if (s.descroll2 >= 5) {
                  text(
                    "I know that I'm your sex slave and I'll do what you ask from me. Most of the time. But… But I don’t think I could please you on an emotional level, ",
                  );
                  show(s.callname, '$callname');
                  text('.');
                }
                text(' ');
              }
              text(' ');
            });
            s.happiness -= 1;
            s.masterlove -= 1;
            s.scarefactor += 1;
            html(
              '<br><br> Her <strong>Happiness (-1)</strong>, <strong>Anger (+1)</strong> and <strong>' +
                'Affection (-1)</strong> toward you have been modified! ',
            );
          } else {
            text(' ');
            show(s.girlname, '$girlname');
            html(
              ' looks at you with an awkward gaze before responding with an obvious stiffness in her voice: <br>' +
                '<br>',
            );
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text(
                  "I… I hope I get to… Enjoy it someday. You already know my offer – do not corrupt me, don’t let me taste your cane unless it's absolutely necessary, and I'll give myself sexually to you.",
                );
              }
              text(' ');
              if (s.descroll3 === 2) {
                text(
                  "I… I don’t know if… I feel anything. I mean, I'll have sex with you. It's my duty as a slave. As long as you don’t corrupt or hurt me…",
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                text(
                  "Oh… I'm really not… in a position to answer that question right now. Sir, I'm… I'm your sex slave, you can do and pretend whatever you want with me as long as you don’t corrupt my mind… Or tie me up in bondage.",
                );
              }
              text(' ');
              if (s.descroll3 === 4) {
                text(
                  "I… consider myself to be that already… Treat me kindly, don’t corrupt me, and I'll offer myself completely. You know that, Master.",
                );
              }
              text(' ');
              if (s.descroll3 === 5) {
                text(
                  'Other than being your sex slave, which I have agreed upon during certain conditions? Okay, I will… Master (fake smile).',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          t.charm = true;
          text(' ');
          include('Success');
          html('<br><br>');
          if (s.girlid !== 13) {
            text(' Some part of ');
            show(s.girlname, '$girlname');
            text(' understands your reasoning, which moves her a little bit closer toward your goal. ');
            if (s.happiness <= 9) {
              text("She is however still very depressed and can't take it all in at once.");
            }
            html('<br><br>');
            if (s.willpower >= 60) {
              s.descroll2 -= 1;
            }
            if (s.willpower >= 40) {
              s.descroll2 -= 1;
            }
            if (s.willpower <= 39) {
              s.descroll2 += 1;
            }
            if (s.willpower <= 19) {
              s.descroll2 += 1;
            }
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  'I guess you’re technically right. It would be an easy way to go. But… I… It must be real love between us first. ',
                );
                if (s.happiness <= 9) {
                  text("Sorry, I can't think straight right now. I'm feeling very low…");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('I guess you’re right. Yeah, I know what you’re saying. But… I’m not really there yet. ');
                if (s.happiness <= 9) {
                  text("And sorry but… I'm totally wrecked here. Can't think straight.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'If I someday chose to… become your mistress… do you promise I’ll be protected? That you’ll never sell me or treat me badly? ',
                );
                if (s.happiness <= 9) {
                  text('My mind is so… wrecked right now. I feel so… vulnerable.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Imagine I’d start doing all that');
                if (t.npc.cumpussy >= 2) {
                  text(' again');
                }
                text('… What happens then? How will you treat me?');
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text('I… You’re right. Of course. I still don’t know how I feel… but… (long awkward silence).');
              }
              text(' ');
            });
            html(
              '<br><br> Her <strong>WILLPOWER (-2)</strong>, <strong>Happiness (-1)</strong> and <strong>' +
                'Affection (+1)</strong> toward you have been modified! ',
            );
            s.willpower -= 2;
            text(' ');
            s.happiness -= 1;
            text(' ');
            s.masterlove += 1;
            text(' ');
          } else {
            text(' ');
            show(s.girlname, '$girlname');
            html(' looks up and nods affirmingly at your words: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text(
                  "It would be… Nice, of course, not just being your sex slave, but also a mistress. Ehm… Although… Please, let's have that conversation another day, okay, Sir? ",
                );
                if (s.happiness <= 9) {
                  text("I'm feeling so low right now.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text(
                  'Oh, I haven’t given that a thought yet, Sir. I am your sex slave; we both know that. I didn’t think you wanted anything else from me except my young body?',
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                text(
                  "Ehm… That's a really tough question to answer. I guess it comes naturally. But you're right. Of course, it would be.",
                );
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('I consider myself that already, Master. Your mistress. But thanks for reminding me.');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('Ehm… Oh, I will… Of course, Sir. I will.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          s.event3 = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.talksex = true;
    text(' ');
  }
  text('  ');
  if (s.action === 4) {
    text(' ');
    if (s.action3 === false) {
      text(' You decide to turn the angle of your approach. After gaining ');
      show(s.girlnames, '$girlnames');
      html(
        ' understanding, you’re now attempting to try her willingness by discussing the heavy burden that awaits her life as your sex slave.<br>' +
          '<br><b>You:</b> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            'As my mistress, your body should always be ready. Anally, vaginally and orally. Every hour, every day. Forever. ',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            'It will be painful. I’ll take you in the ass when you’re not in the mood. I’ll force you to eat my cum at times when you’re nauseous. Becoming my mistress is not just sweet love and red roses. It’s a commitment. ',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text('I have certain demands. You must be ready to offer yourself whenever I want to. Your ass and ');
          if (s.body <= 2) {
            text('teenage');
          }
          text(
            ' pussy is mine to violate whenever I chose. And your mouth must be ready to wrap itself around my cock. ',
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            'It’s far from shiny floors and bed sheets laden with rose pedals. I’ll use you. I’ll rape you, occasionally. You must be ready and accept that. Always.',
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            'You need to make a commitment if you are to become my mistress. A commitment where you offer your body in all perverted ways. I own you, mentally. Do you understand? You must be ready. Always.',
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html('<br><br> The girl turns stiff and uncomfortable when you speak your words.  <br><br>');
        if (s.willpower >= 60) {
          s.descroll2 -= 1;
        }
        if (s.willpower >= 40) {
          s.descroll2 -= 1;
        }
        if (s.willpower <= 39) {
          s.descroll2 += 1;
        }
        if (s.willpower <= 19) {
          s.descroll2 += 1;
        }
        if (s.descroll <= 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
        }
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.girlid !== 13) {
            text(' ');
            if (s.descroll2 <= 1) {
              text(
                'Ehh… hehe… That doesn’t sound very nice. It sounds more like you want me to become your fuck-toy. Wrapped in nice words. You’re sick! ',
              );
              t.def = true;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'I think I’ve changed my mind. Becoming your lover doesn’t sound very fun. It sounds like I’ll become part of some grotesque fantasy. Sick.',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('That’s so… twisted. No, I don’t think that’ll be me anytime soon.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              if (s.body >= 2) {
                text('Please, that… That didn’t sound very appealing. Just… twisted…');
              } else {
                text(
                  "I… How can you speak that to me? I'm just a young teenager, I could never do that… stuff you're saying I must do (Shivering voice).",
                );
              }
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('I think I’ll remain in my current position, thank you… (awkward silence).');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 <= 1) {
              text(
                "Putting everything in those words sounds… Really sick. I'll let you fuck me, but only under certain conditions, okay? You know that, Sir.",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("I'll offer myself sexually, but not in your sick fantasies, okay?");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "That doesn’t sound very appealing, Master. You know what I've agreed upon. Do not corrupt me, and I'll be your fuck-toy. Okay? But it sounds you're very close to passing that sacred line now.",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Please… I'll let you fuck me, but don’t turn me into a corrupted slut, okay?");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('You… You sound… Really twisted…');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.descroll2 >= 6) {
          show(s.girlname, '$girlname');
          text(
            ' remains silent and looks the other way. It’s obvious that your attempt has backfired but she’s too weak to give words to the awkwardness she’s feeling.',
          );
        }
        html(' Her <strong>Affection (-3)</strong> toward you has decreased! ');
        s.willpower += 1;
        text(' ');
        s.masterlove -= 3;
        text(' ');
        s.scarefactor += 2;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " The sudden shift in your attitude makes the girl shocked at first, but something inside her is still accepting the thought you're discussing. You succeed in affecting the girl even further toward your goal. <br>" +
            '<br>',
        );
        if (s.willpower >= 60) {
          s.descroll2 -= 1;
        }
        if (s.willpower >= 40) {
          s.descroll2 -= 1;
        }
        if (s.willpower <= 39) {
          s.descroll2 += 1;
        }
        if (s.willpower <= 19) {
          s.descroll2 += 1;
        }
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.girlid !== 13) {
            text(' ');
            if (s.descroll2 <= 1) {
              text(
                'Okay. We’re talking about these… "slave duties" that people have shoved in my face for so long? I don’t have much of a choice, do I? As I said, I’ll consider it. ',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('I’m just a poor ');
              if (s.body <= 2) {
                text('little');
              }
              text(
                ' girl, trapped in the web of perverts… What choice do I have? (sobbing). I’ll take your words for consideration. May I leave now?',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'I understand that you expect a lot from me. You paid for me. I’m your… property. But what you just said doesn’t sound very appealing. I promise I’ll think about it, though.',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I’ll consider your words, ');
              show(s.callname, '$callname');
              text('. But I can’t promise that I’ll throw myself at your feet. Not right now.');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text(
                'I understand. I… I don’t have much of a choice, do I? . One day… we might find a balance between us… And I might become that girl you want me to be…',
              );
            }
            text(' ');
            if (s.descroll2 >= 6) {
              text(
                'I know I have my duties as your slave. As your property. I’ll really try my hardest to please you. Once I feel love for you, master, I’ll throw myself at your feet. I promise.',
              );
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 <= 1) {
              text("(Long pause) I can't find the words... ");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'We both know I signed up to becoming your fuck-toy, okay? You don’t have to turn it into a kinky novel.',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "Are you trying to scare me with those words? You know what I'll agree upon. Fuck me however you want, but don't corrupt me, okay?",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I… Shit… I can't answer that… ");
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text(
                "I… I don’t… know how to respond to that. It's so far away from… What I consider healthy and sound.",
              );
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.girlid !== 13) {
          html('<br><br> Her <strong>WILLPOWER (-2)</strong> has decreased! ');
          s.willpower -= 2;
          text(' ');
        } else {
          html('<br><br> Her <strong>Affection (-3)</strong> toward you has decreased! ');
          s.masterlove -= 3;
          text(' ');
        }
        text(' ');
        if (s.traitsub >= 50) {
          s.willpower -= 1;
        }
        text(' ');
        if (s.skillroll <= 10 && s.manipulate <= 89) {
          html('<br><br> Your <strong>Manipulate skill (+1)</strong> has increased!');
          s.manipulate += 1;
          text(' ');
        }
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Fear (+1)</strong> has increased!');
        s.afraid += 1;
        text(' ');
        if (s.defcount >= 1) {
          html('<br><br> Her <strong>Defiance (-1)</strong> has also decreased! ');
          s.defcount -= 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.action3 === true) {
      text(' You decide to continue harassing and humiliating ');
      show(s.girlname, '$girlname');
      html(' by uttering a new series of sadistic words: <br><br><b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            'And I’ll probably spank you tonight just because I enjoy it so much. And you’ll like it eventually. I promise. You’ll like it after a thousand lashes over that sweet ',
          );
          if (s.body <= 2) {
            text('little');
          }
          text(' tushy of yours… Haha!');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            'I’m gonna tie you up and make you sleep with anal plugs the size of my arm inside your ass if you don’t do as I say. Is that clear?',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'You’ll learn to enjoy it. I’ll teach you about bodily sacrifice. I’ll invite friends that I’ll share you with. Like a dish. Like a pack of cigarettes. ',
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            "You know nothing about what I have in store for you. Oh… such naughtiness. You're gonna learn all there is to know about pleasing a master. ",
          );
          if (s.age <= 19) {
            text(
              "And I'm not going to show you any lenience because you're young. Haha, that'll only make me hornier!",
            );
          }
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            'I’ll brutalize you… In ways you can hardly imagine. I’ll throat-fuck you while on a dildo stool… For hours… I’ll do even worse. Just wait. ',
          );
          if (s.masterage >= 45 && s.age <= 19) {
            text(
              "Haha, yeah, this old guy's gonna wreck that little teenage butt of yours. You'll have my man-juices all over your innocent body!",
            );
          }
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            ' Your second tirade of degrading slurs is a bit too much. You fail to affect the girl, and her fright turns into vexation and anger instead of the submissiveness you wished she’d exhibit. <br>' +
            '<br>',
        );
        if (s.willpower >= 60) {
          s.descroll2 -= 1;
        }
        if (s.willpower >= 40) {
          s.descroll2 -= 1;
        }
        if (s.willpower <= 39) {
          s.descroll2 += 1;
        }
        if (s.willpower <= 19) {
          s.descroll2 += 1;
        }
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 0) {
            text('You’re a fucking freak! A disgusting sicko! Leave me alone! ');
            t.def = true;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 1) {
            text('Fuck… Fuck this! You’re such a sick pervert! Do us all a favor and kill yourself! ');
            t.def = true;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('You can’t be fucking serious? You’re appalling. So sick! Leave me alone, please! ');
            t.def = true;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'What kind of person are you? You’re a… You’re a degenerate! The lowest of scums! Please, just leave me alone, okay! ',
            );
            t.def = true;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('(Sobbing) I can’t believe you just said that. You need help!');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('I… I’m speechless. What kind of person are you? That was just… sick…');
          }
          text(' ');
          if (s.descroll2 >= 6) {
            text('(Sobbing) You need help! Please! Listen to me… You’re sick!');
          }
          text(' ');
        });
        html(
          '<br><br> Her <strong>Affection (-5)</strong>, <strong>Anger (+3)</strong> and <strong>' +
            'Happiness (-2)</strong> have been modified! ',
        );
        s.masterlove -= 5;
        text(' ');
        s.happiness -= 2;
        text(' ');
        s.scarefactor += 3;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            ' The second wave of degrading slurs propels the girl even further into a mind-state of fear and disgrace. You’re again successful in your attempt to affect her mentally, which becomes apparent when she responds: <br>' +
            '<br>',
        );
        if (s.willpower >= 60) {
          s.descroll2 -= 1;
        }
        if (s.willpower >= 40) {
          s.descroll2 -= 1;
        }
        if (s.willpower <= 39) {
          s.descroll2 += 1;
        }
        if (s.willpower <= 19) {
          s.descroll2 += 1;
        }
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            html('(Sobbing) Alright! I get it! I’m just a worthless whore. <br><br>Are we done here?');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "Please… I… (sobbing) I’m just an innocent girl. I've not done anything wrong. Please, don’t hurt me!",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'Please… Please don’t hurt me, mister! I’m gonna be good, I swear. Just don’t do that awful stuff to me! I beg you!',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('(Sobbing) I’m really… I’m gonna be good, I swear! Please just don’t hurt me!');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text('I beg you! I’m gonna be good. This slave will do all that you ask of her! Just don’t hurt me!');
          }
          text(' ');
        });
        s.masterlove -= 3;
        s.willpower -= 1;
        if (s.traitsub >= 50) {
          s.willpower -= 1;
        }
        s.happiness -= 10;
        s.kind -= 2;
        s.tempstamina -= 2;
        s.scarefactor += 1;
        html('<br><br> Her ');
        el('strong', {}, () => {
          text('WILLPOWER (');
          if (s.traitsub >= 50) {
            text('-2');
          } else {
            text('-1');
          }
          text(')');
        });
        html(
          ', <strong>Happiness (-10)</strong>, <strong>Kindness (-2)</strong> and <strong>' +
            'Affection (-3)</strong> toward you have decreased! ',
        );
        if (s.skillroll <= 10 && s.manipulate <= 89) {
          html('<br><br> Your <strong>Manipulate skill (+1)</strong> has increased!');
          s.manipulate += 1;
          text(' ');
        }
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Fear (+1)</strong> has increased!');
        s.afraid += 1;
        text(' ');
        if (s.defcount >= 1) {
          html('<br><br> Her <strong>Defiance (-1)</strong> has also decreased! ');
          s.defcount -= 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 5) {
    text(' ');
    if (s.action3 === true) {
      text(' As your callous attack leaves ');
      show(s.girlname, '$girlname');
      html(
        ' broken, you decide to ease her into a more comfortable state by using less harassing words.  <b>' +
          'You:</b> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text('But if you behave, things will be a lot better. It might even become pleasurable for you.');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            'I’ll leave the whip alone if you behave. If you do everything I say, there’s no need to hurt you. Just offer yourself and make me satisfied.',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'You have one choice. Make me satisfied and all bad things will go away. No ropes, not whips… You understand?',
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            'If you don’t like the whip, if you don’t like to be anally raped for hours, there’s just one simple thing you need to do. Behave. Become obedient. Do as I say. Easy, eh?',
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            'You have one way out of this. Become my obedient little whore and I promise I won’t hurt you. Not that much at least.',
          );
        }
        text(' ');
      });
      html('<br><br>');
      s.chance -= 5;
      if (s.chance <= 0) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " You're unsuccessful in your attempt to reel her in. She’s left too appalled by your first attack and can’t gather herself right now.  <br>" +
            '<br>',
        );
        if (s.willpower >= 60) {
          s.descroll2 -= 1;
        }
        if (s.willpower >= 40) {
          s.descroll2 -= 1;
        }
        if (s.willpower <= 39) {
          s.descroll2 += 1;
        }
        if (s.willpower <= 19) {
          s.descroll2 += 1;
        }
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text('Please… (sobbing) Just leave me the fuck alone, okay?');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('I… I don’t wanna talk to you right now… This is so twisted… So sick! ');
            t.def = true;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('(Sobbing) Okay… I get it. Please… can you leave me alone?');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('This is so sick… I don’t know what to say…');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text(
              'You’re really an awful man… I’ll… I’ll better myself, sure. Right now, I just want to be left alone, okay?',
            );
          }
          text(' ');
        });
        text(' ');
        s.willpower += 1;
        text(' ');
        s.happiness -= 3;
        text(' ');
        s.masterlove -= 3;
        text(' ');
        s.kind -= 1;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            ' Your first attack has left the girl dazzled and scared, and she takes the bait when you suddenly offer her comfort and sympathy.  <br>' +
            '<br>',
        );
        if (s.willpower >= 60) {
          s.descroll2 -= 1;
        }
        if (s.willpower >= 40) {
          s.descroll2 -= 1;
        }
        if (s.willpower <= 39) {
          s.descroll2 += 1;
        }
        if (s.willpower <= 19) {
          s.descroll2 += 1;
        }
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text('(Sniffling) Yeah, okay. I… I understand. I’ll really consider what you’ve just said. I promise. ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Do you promise? I mean, I’ll try to do good, I’ll really try… Just don’t hurt me!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'I really don’t deserve to be treated like that. I’m really a good girl. I’ll do my best to prove it.',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('I promise I’ll do really good. I’ll be a good girl. Just don’t ask too much from me. Please!');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text('Yes! Please, don’t hurt me. Let me prove myself… ');
            show(s.callname, '$callname');
            text('!');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action3 === false) {
      text(' As ');
      show(s.girlname, '$girlname');
      html(
        ' remains in a mind-state where she seems to understand that becoming your lover would be preferable, you continue to push your convincing discussion forward.  <br>' +
          '<br><b>You:</b> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            'You’ll like it. I promise. I’ll show you respect. I’ll make you scream from pleasure when we have sex.',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('I’ll protect you, of course. You’ll be my most valuable… asset, and I’ll hold you dear. I promise.');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'Nothing bad is ever going to happen to you. We’ll have lots of sex, but it will be enjoyable for both of us. I promise. And you’ll follow me on adventures. I’ll show you the world!',
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            'You’ll have my full protection. And you’ll have a really easy life here with me. Sure, you’ll have to offer yourself, but I’ll make it worth your while, I promise.',
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            'You’ll live an easy life. Under my protection. You’ll enjoy hot sex, good food, and everything you can hope for - money, adventure, time off! You name it.',
          );
        }
        html('<br><br>');
      });
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Fail');
        html('<br><br> As ');
        show(s.girlname, '$girlname');
        html(
          ' further considers your proposal, something in your discussion creates an uncomfortable tenseness that’s visible in the girl’s stiffening attitude. This leaves her in an awkward silence that obliterates your attempts at gaining her compassion and understanding.  <br>' +
            '<br>',
        );
        if (s.willpower >= 60) {
          s.descroll2 -= 1;
        }
        if (s.willpower >= 40) {
          s.descroll2 -= 1;
        }
        if (s.willpower <= 39) {
          s.descroll2 += 1;
        }
        if (s.willpower <= 19) {
          s.descroll2 += 1;
        }
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text('Nahh… I’m not sure you’ll do that. Let’s just continue out ways and see what things might lead.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Ehm, well. I’ll consider it. Now… I just want to be left alone, okay?');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Nah. It wouldn’t work out. There’s no real love and it would… just be… it would just feel wrong.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('This just feels wrong. Okay? I don’t wanna discuss it anymore.');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text('Okay… Well. I think we’re done now? Can I go back to my other duties, ');
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
        });
        text(' ');
        s.willpower += 2;
        text(' ');
        s.masterlove -= 1;
        text(' ');
        s.happiness -= 1;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            ' The girl gains even further appreciation of your ideas and nods approvingly when you’re done talking to her.  <br>' +
            '<br>',
        );
        if (s.willpower >= 60) {
          s.descroll2 -= 1;
        }
        if (s.willpower >= 40) {
          s.descroll2 -= 1;
        }
        if (s.willpower <= 39) {
          s.descroll2 += 1;
        }
        if (s.willpower <= 19) {
          s.descroll2 += 1;
        }
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text('It actually doesn’t sound too bad. As I said, I’ll really give it some thought.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "I know my duties… Why not make the best of it? (Smiling) I’ll really consider what you've just said.",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'I know my duties as a slave. I reckon I’d be a fool not to submit. But it’s still a large step to take.',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              'It’s a big leap… to just become one’s lover like that. Without feeling love. But I’ll let it settle. I’ll give you a chance to prove yourself.',
            );
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text(
              'It all sounds very good. I’ll give you a chance to prove yourself and we’ll see how things go. (Nervous smile)',
            );
          }
          text(' ');
        });
        html('<br><br>');
        if (s.girlid !== 13) {
          html(
            ' Her <strong>WILLPOWER (-2)</strong> has decreased, but her <strong>Affection (+4)</strong>' +
              ' toward you has <em>increased</em>! ',
          );
          s.masterlove += 4;
          text(' ');
          s.willpower -= 2;
          text(' ');
        } else {
          html(
            ' Her <strong>Humiliation (+2)</strong> has increased, but her <strong>Affection (+2)</strong>' +
              ' toward you has increased! ',
          );
          s.humiliation += 2;
          text(' ');
          s.masterlove += 2;
          text(' ');
        }
        text(' ');
        if (s.kind <= 69) {
          s.kind += 1;
        }
        text(' ');
        s.happiness += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
