// Migrated from Twine passage "EncourEngine".
import { el, html, include, random, s, setup, show, t, text } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'EncourEngine', tags: [] };

export default function p_EncourEngine() {
  html('<br>');
  if (
    (s.action === 13 || s.action === 14 || s.action === 15 || s.action === 16 || s.action === 17) &&
    setup.raanaLaraCannotDemoteV1699(t.npc)
  ) {
    text('Lara refuses to become a slave again.');
  }
  html('<br>');
  s.descroll2 = random(1, 5);
  text(' ');
  s.descroll3 = random(1, 8);
  text(' ');
  s.skillroll = random(1, 100);
  text(' ');
  s.chance = s.mastercharm;
  text(' ');
  s.chance -= s.skillroll;
  text('  ');
  if (s.action === 1 && t.npc !== undefined) {
    s.chance += setup.raanaNinaRoleBonusV1638(t.npc, 'happiness');
  }
  text('  ');
  if (s.action === 5 && t.npc !== undefined) {
    s.chance += setup.raanaNinaMoodBonusV1641(t.npc);
  }
  text('  ');
  if (t.npc !== undefined && t.npc.raanaEvilBitch === true) {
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
    s.chance += 5;
  }
  text(' ');
  if (s.willpower >= 40) {
    s.chance -= 10;
  }
  text(' ');
  if (s.willpower >= 80) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterlove <= 9) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterlove <= 19) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterlove <= 29) {
    s.chance -= 10;
  }
  text(' ');
  if (s.masterlove <= 39) {
    s.chance -= 5;
  }
  text(' ');
  if (s.kind >= 40) {
    s.chance += 10;
  }
  text(' ');
  if (s.action !== 0 && s.action !== 2) {
    text(' ');
    s.daycount += 1;
    text(' ');
    addmins(6);
    text(' ');
  }
  text(' ');
  if (s.action === 0) {
    text(' How do you want to affect ');
    show(s.girlname, '$girlname');
    html('? <br><br>');
  }
  text(' ');
  if (s.encour === true && s.action === 0) {
    text(' ');
    el('strong', {}, () => {
      el('em', {}, () => {
        text('You cannot encourage ');
        show(s.girlname, '$girlname');
        text(' anymore today!');
      });
    });
    html('<br><br>');
  }
  text(' ');
  if (s.compliment >= 2 && s.action === 0) {
    text(' ');
    el('em', {}, () => {
      el('strong', {}, () => {
        text('You cannot compliment ');
        show(s.girlname, '$girlname');
        text(' anymore today!');
      });
    });
    html('<br><br>');
  }
  text(' ');
  if (s.action === 0) {
    text(' ');
    if (s.scarefactor >= 2 || s.hopessaidno >= 3) {
      text(' ');
      el('b', {}, () => {
        el('em', {}, () => {
          text("You've made an insensitive remark about ");
          show(s.girlname, '$girlname');
          html(
            '. Praise and encouragement will be worthless for the remainder of the day. <br><br>' +
              ' Make another attempt tomorrow or in a few days! ',
          );
        });
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 1) {
    text(' You seek to encourage ');
    show(s.girlname, '$girlname');
    text(' by using kind words, in the hope that this would result in increased happiness and affection toward her ');
    show(t.callyou, '_callyou');
    html('.  <br><br><b>You:</b> ');
    el('em', {}, () => {
      text(' ');
      if (s.descroll3 === 1) {
        text('You’re a bright girl, everything will work out for you, I promise! ');
        t.subinc = true;
        text(' You have such a strong soul.');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('You have many skills. You’re really a knowledgeable young lady. That’s one of your greatest strengths! ');
        t.subinc = true;
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('I really have the perfect ');
        if (s.age <= 20) {
          text('young');
        }
        text(' girl. You have everything a man wants. You’re a real gem!');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text('You’re so cute. So wonderful. ');
        if (t.status <= 2) {
          text('It’s sad your life turned out the way it did. But you’re with me now. Everything will be fine.');
        } else {
          text("I'm so happy our paths joined.");
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 5) {
        text(
          'I really do like you. You’re extraordinary. I’ll teach you everything I know. You’re destined to become something special! ',
        );
        t.subinc = true;
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 6) {
        if (s.age >= 20) {
          text('You’re really special. Never forget that!');
        } else {
          text(
            "You're so young and so beautiful. Good thing you're with me. There are predators out there who really like hurting young girls like you.",
          );
        }
      }
      text(' ');
      if (s.descroll3 === 7) {
        text(
          'I’m so glad I’ve found you. You’re really something special, you know that? Such a strong, young woman! ',
        );
        t.subinc = true;
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 8) {
        text(
          "I do like you. You’re a… what do you say… you're a complete package! Haha, A real diamond! Wow, I'm a fortunate guy.",
        );
      }
      text(' ');
    });
    html('<br><br>');
    if (s.willpower <= 2) {
      text(' ');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 <= 1) {
          text('Thank you kind ');
          show(s.callname, '$callname');
          text('. I’m always happy to serve you.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('Your slave thanks you for your kind words. I’m glad you think I’ve done good.');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('I just do whatever my master tells me to do. I love living with you!');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('Your slave doesn’t deserve such praise, ');
          show(s.callname, '$callname');
          text('. Thank you.');
        }
        text(' ');
        if (s.descroll2 >= 5) {
          text('I’m just… happy to be your ');
          if (s.body <= 2) {
            text('little');
          }
          text(' slave, ');
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
      });
      text(' ');
      if (s.chance >= 1 && s.skillroll <= 40) {
        html('<br><br>');
        t.wrise = 1;
        if (t.npc.traitbrat >= 51) {
          t.wrise += 1;
        }
        text(' Your words strike a chord deep inside ');
        show(s.girlname, '$girlname');
        text(', whose ');
        el('strong', {}, () => {
          text('WILLPOWER (+');
          show(t.wrise, '_wrise');
          text(')');
        });
        text(' has increased! ');
        s.willpower += t.wrise;
        text(' ');
        t.noraise = true;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1 && s.traitsub >= 30 && t.subinc === true) {
        html('<br><br> Her <strong>Submissive Trait Value (-1)</strong> has decreased! ');
        s.traitsub -= 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 3 && t.noraise !== true) {
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " You have no effect on the girl, who continues to be oblivious to her master's benevolence.  <br>" +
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
        if (s.masterlove >= 10) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 <= 1) {
              text('(Awkward smile) Okay… Well, that’s… great. I guess.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('(Yawning) Mmh… Okay. Thanks, I guess… ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Thank you… I guess.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I’m… I don’t know what to say. Thanks, I guess.');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text('How… kind of you to think that…');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove <= 9) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 <= 1) {
              text('Well fuck you too. I’m not gonna let you sweet-talk me, after what you’ve done!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Mmh… But your kind words still don’t change the fact that you’re A MONSTER!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I’m not gonna let you pretend nothing’s happened. You can’t just do good by saying kind words.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('You seem so fake… You didn’t really mean what you just said!');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text('I don’t really trust that you meant that, ');
              show(s.callname, '$callname');
              text('. After what you’ve done to me…');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 1) {
          s.masterlove -= 1;
        } else {
          html('<br><br><b><em>Your unsuccessful attempt has no effect on her attitude toward you. </em></b>');
        }
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.charm = true;
        text(' ');
        include('Success');
        html('<br><br> Your generosity strikes the proper chord, and ');
        show(s.girlname, '$girlname');
        text(' grins back at you. Her eyes are filled with sincere thanks');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(
            ', However, a brooding tenseness remains between the two of you as a result of your recent treatment of her',
          );
        }
        html('. <br><br>');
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
        if (s.masterlove >= 10) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 <= 1) {
              text('That’s kind of you to say!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('That was really kind! Thanks!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I’m glad you feel that way about me!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Thanks! It made me really happy to hear that.');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text('You’re so kind. Thank you, sir!');
            }
            text(' ');
          });
          s.masterlove += 2;
          s.happiness += 3;
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Happiness (+3)</strong>');
          if (s.kind <= 79) {
            html(', <strong>Kindness (+1)</strong>,');
          }
          html(' and <strong>Affection (+2)</strong> toward you have increased. ');
          if (s.kind <= 79) {
            s.kind += 1;
          }
          text(' ');
          if (s.chance >= 1 && s.traitsub >= 1 && t.subinc === true) {
            html('<br><br> Her <strong>Submissive Trait Value (-1)</strong> has decreased! ');
            s.traitsub -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.masterlove <= 9) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll2 <= 1) {
              text('Thanks. I hope you’ll give me more respect from now on. The respect I deserve!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Kind words. Thank you.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('That’s the kind of respect I deserve. Please, I really hope you’ll improve in that way.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Really kind of you. I’m still not happy about what you’ve done to me, but… I hope it’ll improve.');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text("Great to hear. Thanks. Respect to one another… that's how things should be around here.");
            }
            text(' ');
          });
          s.masterlove += 1;
          s.happiness += 3;
          if (s.scarefactor >= 3) {
            s.scarefactor -= 1;
          }
          t.wrise = 1;
          if (t.npc.traitbrat >= 51) {
            t.wrise += 1;
          }
          s.willpower += t.wrise;
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Happiness (+3)</strong>');
          if (s.kind <= 79) {
            html(', <strong>Kindness (+1)</strong>');
          }
          text(', ');
          el('strong', {}, () => {
            text('WILLPOWER (+');
            show(t.wrise, '_wrise');
            text(')');
          });
          html(' and <strong>Affection (+1)</strong> toward you have increased. ');
          if (s.kind <= 79) {
            s.kind += 1;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.encour = true;
    text(' ');
  }
  text(' ');
  if (s.action === 2) {
    text(' What quality do you wish to compliment? ');
  }
  text(' ');
  if (s.action === 3) {
    text(' ');
    s.compliment += 1;
    text(' You decide to compliment ');
    show(s.girlname, '$girlname');
    html(
      " on her beauty, expecting that this will increase the girl's Affection for her master.  <br><br><b>" +
        'You:</b> ',
    );
    el('em', {}, () => {
      text(' ');
      if (s.descroll3 === 1) {
        text('You’re really beautiful. Such a pearl! I’m flabbergasted every time I lay my eyes on you.');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          'Let me tell you something. You’re really dazzling! Like something from a fairytale. What a beauty you are!',
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('I’m so happy you’re here – enchanting my household with your magnificent beauty. I’m a lucky guy!');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          'I’m such a lucky guy! Having you here… Wow, you’re so beautiful I can’t even concentrate on my other business. Stop it! Become hideous! Please! (Laughter).',
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        text(
          'You’re dangerous. You’re too beautiful! I’m enchanted. Soon, you’ll have me wrapped around your finger… ',
        );
        if (s.body <= 2) {
          text('Young girls have that effect on me!');
        }
      }
      text(' ');
      if (s.descroll3 === 6) {
        text(
          'I think you’re one of the top three most beautiful women I’ve ever laid my eyes on. I’m serious. You’re really special!',
        );
      }
      text(' ');
      if (s.descroll3 === 7) {
        text(
          'You’re extremely attractive. Alluring, dazzling, enthralling. Your looks are so special. I’m shocked that no Spheremaster intervened and grabbed you before you went on the market. ',
        );
      }
      text(' ');
      if (s.descroll3 === 8) {
        text('You’re special. Pretty as a picture. Wow. You’re the finest asset in my household.');
      }
      html('<br><br>');
    });
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      t.charm = true;
      text(' ');
      include('Fail');
      html('<br><br>');
      if (s.willpower >= 5) {
        show(s.girlname, '$girlname');
        text(' demonstrates a complete lack of gratitude. Your statements have not improved her Affection at all.');
      } else {
        show(s.girlname, '$girlname');
        text(' gives you a fake smile, her words obviously not mirroring her true feelings:');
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
      if (s.masterlove <= 9) {
        text(' ');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower >= 5) {
            text(' ');
            if (s.descroll2 <= 1) {
              text(
                'What are you trying to pull? I don’t like you and I don’t fucking care what you say to me. Try it with someone else! ',
              );
              if (s.avatars >= 2) {
                text(' Go fuck with ');
                show(s.avIn_girlnames, '$avIn_girlnames');
                text(' mind instead!');
              }
            }
            text(' ');
            if (s.descroll2 === 2) {
              if (s.avatars === 2) {
                text('That might work with ');
                show(s.avIn_girlname, '$avIn_girlname');
                text(', but not with me! Please, just leave me alone!');
              } else {
                text('Your words mean nothing. You’re nothing to me. Leave me alone, please…');
              }
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Stop trying to fuck with my mind. Please. It won’t change anything.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I don’t wanna talk to you. And saying nice words won’t help.');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text('Okay. I don’t know what to say. Because I don’t believe you.');
            }
            text(' ');
          } else {
            text(' ');
            t.ran = random(1, 5);
            text(' ');
            if (t.ran === 1) {
              text('I am not worthy of such kind words, ');
              show(s.callname, '$callname');
              text('. Thank you.');
            }
            text(' ');
            if (t.ran === 2) {
              text("I… I'm so happy to hear that.");
            }
            text(' ');
            if (t.ran === 3) {
              text('Your kindness knows no limits, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.ran === 4) {
              text('You are too kind, ');
              show(s.callname, '$callname');
              text('. Thank you.');
            }
            text(' ');
            if (t.ran === 5) {
              text('Oh. Your words make me so… endlessly happy.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        s.arousal -= 2;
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
          if (s.descroll2 <= 1) {
            text('Well… Okay, thanks… I guess.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('I’ll… I’ll try to remember that…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('(Long silence) Okay. Thanks. What do you want me to say?');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('That’s… that’s nice… Thanks… (Long silence)');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text('Ah... O… Okay, thank you. (Long silence)');
          }
          text(' ');
        });
        text(' ');
        s.arousal -= 1;
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 1) {
        s.masterlove -= 1;
      } else {
        html('<br><br><b><em>Your unsuccessful attempt has no effect on her attitude toward you. </em></b>');
      }
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      html(
        ' Your pleasant comments have a genuine effect on the girl, who appears to take them to heart, therefore boosting her opinion of you slightly.  <br>' +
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
      if (s.masterlove >= 10) {
        text(' ');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text('(Blushing) Thank you! I really appreciate that. ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('That was kind. Thank you! (Smiles)');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I… I’m really happy to hear that, sir. Thank you.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Thank you for your kind words. I’m really happy to hear that.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('No! Are you really serious? Thank you. Thank you so much! I’m happy to hear that.');
          }
          text(' ');
          if (s.descroll2 >= 6) {
            text('I… Thanks, I guess! (Smiling). You’re beautiful too!');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.masterlove <= 9) {
        text(' ');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text('Well I’m glad you like the way I look.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Hmm… Yeah, I guess I should thank you. Kind words. I hope you continue to be this kind...');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Thank you. That’s… very kind.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            if (s.willpower >= 5) {
              text(
                'Thank you for showing me respect and affection. I like it. But… you have lots of other stuff to work on you know.',
              );
            } else {
              text('T… Thank you, ');
              show(s.callname, '$callname');
              text(', for appreciating me. At least in some ways (fake smile).');
            }
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text('Thank you. Very kind. I… I’m glad you appreciate me. (Awkward silence).');
          }
          text(' ');
        });
        text(' ');
      }
      s.masterlove += 1;
      s.happiness += 3;
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Happiness (+3)</strong> and <strong>Affection (+1)</strong> toward you have increased. ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 4) {
    text(' ');
    s.compliment += 1;
    text(' ');
    if (s.masterage >= 46) {
      s.chance -= 5;
    }
    text(' ');
    if (s.fuckskill >= 50) {
      s.chance += 5;
    }
    text(' You choose to complement ');
    show(s.girlnames, '$girlnames');
    html(
      " sexual characteristics in the hope that she would reciprocate your appreciation and boost her own self-esteem. This may cause both arousal and enhance the girl's sympathy for her master.  <br>" +
        '<br><b>You:</b> ',
    );
    el('em', {}, () => {
      text(' ');
      if (s.descroll3 === 1) {
        text(
          'By the Moons! You’re so sexy. Like an old-time movie star from Earth. Really, you’re so freaking hot, I think I’ll have to keep you away from the streets. (Smiling) ',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('You could wrap the mayor around your little finger, just like that. Use that sweet');
        if (s.age <= 19) {
          text(' teenage');
        }
        text(
          ' body of yours and you’ll be empress of Raana before you know it. But for now, you’re my little empress! And I love you!',
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('You’re so fucking hot! ');
        if (s.body <= 2) {
          text('I really like your sweet, teenage ass, it’s so… perfect!');
        } else {
          text('That ass of yours, it’s… perfect!');
        }
        text(' You’re worth more than this. You should be someone’s queen.');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text('There’s something really sexy about you. ');
        if (s.body <= 2) {
          text('You’re so sweet and innocent. A teenage slave that just had a bad start in life.');
        } else {
          text(' You’re so fresh and… heavenly. You’re like an angel!');
        }
      }
      text(' ');
      if (s.descroll3 === 5) {
        text('I’m enthralled by you. How can a ');
        if (s.body <= 2) {
          text('teen');
        } else {
          text('girl');
        }
        text(
          ' carry such divine beauty? You must be heaven-sent! I can’t figure out why else you ended up here with me! ',
        );
      }
      text(' ');
      if (s.descroll3 === 6) {
        text('You’re so perfect. Your lean');
        if (s.body <= 2) {
          text(', teenage');
        }
        text(
          ' body, that dazzling hair streaming down like heavenly silk, your perky breasts… Wow… just everything. You turn me into an animal!',
        );
      }
      text(' ');
      if (s.descroll3 === 7) {
        text(
          'You’re really special. Like an angel. Your body, your gaze… Everything about you is just so fucking perfect.',
        );
      }
      text(' ');
      if (s.descroll3 === 8) {
        text(
          'You know that you make me fucking crazy, right? Walking around here like a sexy goddess. Everything you touch turns into gold. I’m your servant! I worship you like an idol!',
        );
      }
      text(' ');
    });
    html('<br><br>');
    if (s.chance <= 0) {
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
      if (s.masterlove <= 14) {
        text(' ');
        if (s.willpower >= 5) {
          text('The girl resents your statements and responds ungratefully:');
        } else {
          text('The girl seems unaffected but responds obediently, with obvious fake appreciation:');
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower >= 5) {
            text(' ');
            if (s.descroll2 <= 1) {
              text('Just shut up. Your words mean nothing to me. ');
              if (s.age <= 19 && s.masterage >= 40) {
                text('You’re just a sick pedophile that’s turned on by young girls!');
              }
            }
            text(' ');
            if (s.descroll2 === 2) {
              if (s.age <= 19 && s.masterage >= 40) {
                text('You’re sick. A fucking pedophile!');
              } else {
                text('I won’t listen to you, asshole! ');
              }
              text(' Just leave me alone!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Please. You really think your words will have any effect after what you’ve done to me?');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Just leave me alone. Your words cannot affect me.');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text('Please, just… just go, will you? And leave me alone.');
            }
            text(' ');
          } else {
            text(' ');
            t.ran = random(1, 5);
            text(' ');
            if (t.ran === 1) {
              text('Well thank you ');
              show(s.callname, '$callname');
              text(". You're… the best.");
            }
            text(' ');
            if (t.ran === 2) {
              text('Oh. Your words make me so happy.');
            }
            text(' ');
            if (t.ran === 3) {
              text('Oh, I don’t deserve such nice words. But thank you, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.ran === 4) {
              text('Thank you, ');
              show(s.callname, '$callname');
              text('. I… I love you very much.');
            }
            text(' ');
            if (t.ran === 5) {
              text('Such kind words, ');
              show(s.callname, '$callname');
              text(". I'll bear them with me forever. ");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        s.arousal -= 2;
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 15) {
        text(
          ' Your remarks came out awkwardly, or the girl is not in the mood for praise and sexual adoration at the moment.  ',
        );
        if (s.masterage >= 46) {
          text(' The age gap between you two is another hurdle that is plainly difficult to overcome. ');
        }
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text('Ehh… This was awkward. Yikes. Thanks, I guess.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Okay. I’m… I’m glad you like me.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I’ll remember that. Thanks.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Yikes. Okay. Thanks. I guess.');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text('I’m really… happy that you think I’m… sexy. ');
            if (s.masterage >= 40 && s.body <= 2) {
              text("It feels a bit wrong though, you sayin' that. You could be my father.");
            }
          }
          text(' ');
        });
        text(' ');
        s.arousal -= 1;
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 1) {
        s.masterlove -= 1;
      } else {
        html('<br><br><b><em>Your unsuccessful attempt has no effect on how she feels about you. </em></b>');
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
      s.arousal += 1;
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
      if (s.masterlove <= 14) {
        text(' Despite the tension between the two of you, you succeed in influencing ');
        show(s.girlname, '$girlname');
        html(' with your well-placed comments.  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text('Thanks for the appreciation. I’m glad you… you think I’m sexy.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Thank you. I’m happy you appreciate at least something about me.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Well, thank you. I’m glad you like the way I look.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Thanks for the appreciation. I’m a bit shocked really. That you’d say something so kind.');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text('To be honest, I’m shocked by your kindness. I’m… glad I’ve seen this side of you.');
          }
          text(' ');
        });
        s.masterlove += 2;
        s.happiness += 3;
        if (s.skillroll <= 10) {
          s.willpower += 1;
        }
        t.blocknext = true;
        html(
          "<br><br> The girl's <strong>Happiness (+3)</strong> and <strong>Affection (+2)</strong>" +
            ' toward you have increased! ',
        );
        if (s.skillroll <= 10) {
          html(
            '<br><br> Your words have also strengthened her confidence and raised her <strong>' +
              'WILLPOWER (+1)</strong>! ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 15 && t.blocknext !== true) {
        html(
          ' Your remarks succeed in flattering the girl, who becomes tipsy and a little carried away by your adoration for her sexual desirability.  <br>' +
            '<br>',
        );
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text('Oh, I don’t know what to say (blushing). Thanks!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Oow… thank you. I’m glad you appreciate me!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Thank you very much. I actually don’t feel very sexy. Thanks for making me happy.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Thank you very much for your kind words. I’m glad you think that way. ');
            if (s.masterage >= 46) {
              text('You could be my father, but still, I guess I should be happy. ');
            }
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text('Thank you, ');
            show(s.callname, '$callname');
            text('. I’m glad you enjoy what you see.');
          }
          text(' ');
        });
        s.masterlove += 1;
        s.happiness += 3;
        s.arousal += 1;
        if (s.skillroll <= 10) {
          s.willpower += 1;
        }
        html(
          "<br><br> The girl's <strong>Happiness (+3)</strong> and <strong>Affection (+1)</strong>" +
            ' for you have increased! ',
        );
        if (s.skillroll <= 10) {
          html(
            '<br><br> Your words have also strengthened her confidence and raised her <strong>' +
              'WILLPOWER (+1)</strong>! ',
          );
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
    s.compliment += 1;
    text(' ');
    if (s.girlid === 1) {
      s.chance += 25;
    }
    html(
      " You decide to compliment the girl's wisdom, anticipating a neutral comment that is not sexual in nature may improve her <strong>" +
        'Affection</strong>' +
        ' toward you. You end your conversation after a minute of appreciation by saying:  <br><br>',
    );
    el('em', {}, () => {
      text(' ');
      if (s.descroll3 === 1) {
        text(
          'I think you have a sort of… gift. I noticed it the moment I laid my eyes on you. You’re more intelligent than most other girls. You can go far if you put that to use!',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          'You’re really special. You’re brainy and intelligent. Yes, it’s true. And I hope you let me show it to you. I can teach you so much about the world that you could mold into something even better.',
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.age <= 19) {
          text('You’re just a teenager');
        } else {
          text('You’re still a young woman');
        }
        text(
          ', but already possess such wits and intelligence. I notice such things you know. You can come far if you put that gift to use.',
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          "If you’d let me, I could mold you into something fantastic. You possess such intelligence. Such potential. You're a very strong, independent woman.",
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        text("You’re really intelligent. There's so much potential in you!");
      }
      text(' ');
      if (s.descroll3 === 6) {
        text('You should really put those wits of yours to use. Your intelligence is way above most other ');
        if (s.age <= 19) {
          text('young girls');
        } else {
          text('young women');
        }
        text('.');
      }
      text(' ');
      if (s.descroll3 === 7) {
        text(
          'You have a gift! Your parents left you with an intelligence that could be molded into something fantastic. Always remember that!',
        );
      }
      text(' ');
      if (s.descroll3 === 8) {
        text('If you’d let me help you, I could transform that bright mind of yours into something really special.');
      }
      text(' ');
    });
    html('<br><br>');
    if (s.chance <= 0 && s.willpower <= 0) {
      text(' You sound a little patronizing, but ');
      show(s.girlname, '$girlname');
      html(' responds with an appreciating and respectful response.  <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 <= 1) {
          text('I am just here to serve you, ');
          show(s.callname, '$callname');
          text(". I'll put it to use however I can.");
        }
        text(' ');
        if (s.descroll2 === 2) {
          text("I'm happy you think that about your slave.");
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('I am nothing compared to you, ');
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text("Well, thanks… I'm happy ");
          show(s.callname, '$callname');
          text(' likes my brain as much as my body.');
        }
        text(' ');
        if (s.descroll2 >= 5) {
          text('It makes me happy knowing that you appreciate your slave, ');
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 1) {
      text(' ');
      t.charm = true;
      text(' ');
      include('Fail');
      html(
        "<br><br> Your remarks are either suspicious, or the girl just cannot trust what you're saying.  <br>" + '<br>',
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
      if (s.masterlove >= 10) {
        text(' ');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text('Ehh… I think you’re lying. You just want to sound pleasing.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Your words won’t flatter me. Try it with someone else. ');
            if (s.avatars === 2) {
              text('Perhaps ');
              show(s.avIn_girlname, '$avIn_girlname');
              text(' would listen to you better than I.');
            }
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Please. That was awkward…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Yikes. Thanks. Okay.');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text('Ehm. What… Eh. Well. Thank you.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.masterlove <= 9) {
        text(' ');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text('Don’t try to flatter me, asshole. Just leave me alone.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('What are you trying to do? You’re really awkward.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Try it with someone else. Leave me alone. Please!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('I don’t want to listen to your false flatter. I won’t budge to such nonsense.');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text(
              'This is awkward. I know what you really think about me… Someone you can use and dominate. (long silence).',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 1 && s.masterlove >= 40) {
        s.masterlove -= 1;
      }
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      t.charm = true;
      text(' ');
      include('Success');
      html('<br><br> Your praise is effective in persuading ');
      show(s.girlname, '$girlname');
      html(' that you have great regard for her mental capabilities.  <br><br>');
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
      if (s.masterlove >= 10 && s.willpower >= 1) {
        text(' ');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text('Well thank you. Are you sure? You really mean that?');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('You really mean that? Thanks!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I’m glad you think that about me!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('You really think I’m that special? Thanks!');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text('You’re really kind, ');
            show(s.callname, '$callname');
            text('. Please, show me the way if you think I’m capable enough.');
          }
          text(' ');
        });
        s.masterlove += 3;
        s.happiness += 3;
        if (s.descroll3 >= 3) {
          text(' ');
          t.wrise = 1;
          text(' ');
          if (t.npc.traitbrat >= 51) {
            t.wrise += 1;
          }
          text(' ');
          s.willpower += t.wrise;
          text(' ');
        }
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Happiness (+3)</strong>');
        if (s.kind <= 79) {
          html(', <strong>Kindness (+1)</strong>');
        }
        if (s.descroll3 >= 3) {
          text(', ');
          el('strong', {}, () => {
            text('WILLPOWER (+');
            show(t.wrise, '_wrise');
            text(')');
          });
        }
        html(' and <strong>Affection (+3)</strong> toward you have increased. ');
        if (s.kind <= 79) {
          s.kind += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove <= 9 && s.willpower >= 1) {
        text(' ');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text(
              'Thanks! I hope you’ll show me the respect I deserve from now on. Then just maybe I’ll let you lead the way.',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('If you continue to show me that respect… I just might stop hating you.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I still hate you, but I’m happy you think so highly of me.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              'You’re still not my friend and I don’t want you to… ‘show me anything’. But I’m glad you appreciate me.',
            );
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text('Your words are very kind. I hope your actions will continue in the same direction from now on, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
        });
        s.masterlove += 2;
        s.willpower += 1;
        s.happiness += 3;
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Happiness (+3)</strong>');
        if (s.kind <= 79) {
          html(', <strong>Kindness (+1)</strong>');
        }
        html(', <strong>WILLPOWER (+1)</strong> and <strong>Affection (+2)</strong> toward you have increased. ');
        if (s.kind <= 79) {
          s.kind += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.willpower <= 0) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 1) {
            text('I don’t know what to say ');
            show(s.callname, '$callname');
            text('. Thanks!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "Your slave is very happy you think that way about her. I'm your servant, both mentally and physically.",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("I'm so happy ");
            show(s.callname, '$callname');
            text(' thinks that about his slave. Do I really deserve such praise?');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('I am eternally grateful for your words, ');
            show(s.callname, '$callname');
            text('. You make your slave happy. You do.');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text(
              'I don’t think your slave deserves such praise, but thank you. I enjoy serving you with both my body and my mind.',
            );
          }
          text(' ');
        });
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Happiness (+1)</strong>');
        if (s.kind <= 79) {
          html(', <strong>Kindness (+1)</strong>');
        }
        html(' and <strong>Affection (+1)</strong> toward you have slightly increased. ');
        if (s.kind <= 79) {
          s.kind += 1;
        }
        text(' ');
        s.happiness += 1;
        text(' ');
        s.masterlove += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.action === 10) {
    text(' In what manner do you want to try to convince ');
    show(s.girlname, '$girlname');
    html(' to join your religion? <br><br>');
    el('strong', {}, () => {
      html(
        'Note! A conversion attempt will cost <div class="red">10 Devotion points</div>' +
          ' even if you fail to persuade your ',
      );
      show(t.callit, '_callit');
      text('.');
    });
    text(' ');
  }
  text(' ');
  if (s.action === 11) {
    text(' ');
    t.int = true;
    text(' ');
    s.mcrel.devotion -= 10;
    text(' ');
    addhours(2);
    text(' ');
    s.daycount += 20;
    text(' ');
    s.stampoints -= 2;
    text(' ');
    s.tempstamina -= 10;
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.masterint;
    text(' ');
    if (s.willpower >= 31) {
      s.chance -= s.willpower;
    }
    text(' ');
    if (s.willpower <= 30) {
      s.chance -= 30;
    }
    text(' ');
    s.chance -= s.skillroll;
    text('  ');
    if (t.npc !== undefined && t.npc.raanaEvilBitch === true) {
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
    if (s.masterlove >= 70) {
      s.chance += 10;
    }
    text(' ');
    if (s.masterlove >= 90) {
      s.chance += 10;
    }
    text(' ');
    if (s.masterlove >= 120) {
      s.chance += 10;
    }
    text(' ');
    if (s.mcwear === 'robe') {
      s.chance += 10;
    }
    text(' ');
    if (s.mctraitpreach >= 40) {
      s.chance += 15;
    }
    text(' ');
    if (t.npc.traitiron >= 1) {
      s.chance -= 100;
    }
    text(' ');
    if (t.npc.devotion !== undefined) {
      s.chance -= t.npc.devotion;
    }
    text(' ');
    if (s.mcrel.faith === 8) {
      text(' ');
      if (s.traitrel === 4 || s.traitrel === 5) {
        text(' ');
        s.chance -= 40;
        text(' ');
      }
      text(' ');
      if (s.traitrel === 6) {
        text(' ');
        s.chance -= 30;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mcrel.faith === 2 || s.mcrel.faith === 3) {
      text(' ');
      if (s.traitrel === 8 || s.traitrel === 5 || s.traitrel === 2) {
        text(' ');
        s.chance -= 40;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mcrel.faith === 4) {
      text(' ');
      if (s.traitrel === 8 || s.traitrel === 5 || s.traitrel === 2) {
        text(' ');
        s.chance -= 30;
        text(' ');
      }
      text(' ');
    }
    text(' You spend over two hours discussing the benefits of joining your religion, hoping that ');
    show(s.girlnames, '$girlnames');
    html(' mind will become as clear as yours regarding the one true faith. <br><br><strong>You:</strong> ');
    el('em', {}, () => {
      text(' ');
      if (s.mcrel.faith <= 1) {
        html(
          " It's not a religion per se, unless you look at it with a scholarly view. Is it not magnificent to <em>" +
            'believe</em>' +
            " in the forces of the Universe? That humans have discovered the hidden laws of physics, dimensions and time? I'd say that's <em>" +
            'more</em> magnificent and sacred than believing in two moons or a bloodstained god of war.  ',
        );
      }
      text(' ');
      if (s.mcrel.faith === 2 || s.mcrel.faith === 3) {
        text(
          ' The power of the Two Moons goes not only through our souls, it vibrates through the entire galaxy. Why not join that wave of endless divinity?  ',
        );
      }
      text(' ');
      if (s.mcrel.faith === 4) {
        text(
          ' Odin brought us here for a reason. We are travelling on a celestial vessel – on our way to Valhalla. He will welcome all those who have faith.  ',
        );
      }
      text(' ');
      if (s.mcrel.faith === 5) {
        text(
          " God's mission is not only on Earth. His words have spread across the galaxy, incorporating many solar systems. Come, ",
        );
        show(s.girlname, '$girlname');
        text('. Join the one true faith. The faith that cradled humanity into greatness centuries ago. ');
      }
      text(' ');
      if (s.mcrel.faith === 6) {
        text(
          ' We are connected with "He Who Sleeps Below". We cannot escape his powers. We should not escape them! Why not ascend to a higher plane of existence? A new dimension! It is humanity\'s time to join the celestial dominions. Come! Follow me on this wonderful journey, ',
        );
        show(s.girlname, '$girlname');
        text('.  ');
      }
      text(' ');
      if (s.mcrel.faith === 8) {
        text(
          " Is not our grand city on Raana proof enough of Allah's greatness? The Caliphate grew to dominate all of Earth's fertile soil centuries ago. It demanded a large sacrifice but our new Mahdi reclaimed God's lands. Now it is his will that we should work here, in Ikaanos, to spread the influence of Allah. Come. Join me in this holy task! You have a place in God's great plan. ",
        );
      }
      text(' ');
    });
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br>');
      show(s.girlname, '$girlname');
      html(' finally sees the truth and decides to join your religion! <br><br>');
      s.traitrel = s.mcrel.faith;
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><br> Your words fail to affect the ');
      if (t.sex === 0) {
        text('girl');
      } else {
        text('guy');
      }
      if (s.willpower <= 4) {
        text(' even if ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' answer, soaked in false approval, tells you otherwise');
      }
      html('. <br><br>');
      t.ran = random(1, 4);
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.willpower >= 5) {
          text(' ');
          if (t.ran === 1) {
            text('Sounds great but I have other stuff to worry about right now. Okay? I hope you understand.');
          }
          text(' ');
          if (t.ran === 2) {
            text('Okay, ehm. That sounds a little too much for me. I hope you understand.');
          }
          text(' ');
          if (t.ran === 3) {
            text('I am perfectly fine with myself right now, thank you.');
          }
          text(' ');
          if (t.ran === 4) {
            text("Sounds great but I'm perfectly happy with my inner… thoughts right now. I hope you understand");
            if (t.sex === 1) {
              text(', brother');
            }
            text('.');
          }
          text(' ');
          if (s.girlid === 30) {
            text(
              "And what's all this talk about religions, bro? The Budmeister only follows the PBP faith. Pussy, Beer n' Parties!",
            );
          }
          text(' ');
        } else {
          text(' Sounds great, ');
          show(s.callname, '$callname');
          text(". I'm onboard (fake smile)! ");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 12) {
    text(' ');
    t.mani = true;
    text(' ');
    s.mcrel.devotion -= 10;
    text(' ');
    addhours(2);
    text(' ');
    s.daycount += 20;
    text(' ');
    s.stampoints -= 3;
    text(' ');
    s.tempstamina -= 10;
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.manipulate;
    text(' ');
    if (s.willpower >= 31) {
      s.chance -= s.willpower;
    }
    text(' ');
    if (s.willpower <= 30) {
      s.chance -= 30;
    }
    text(' ');
    s.chance -= s.skillroll;
    text('  ');
    if (t.npc !== undefined && t.npc.raanaEvilBitch === true) {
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
    if (s.afraid >= 5) {
      s.chance += 20;
    }
    text(' ');
    if (s.willpower <= 5) {
      s.chance += 20;
    }
    text(' ');
    if (s.masterlove >= 120) {
      s.chance += 10;
    }
    text(' ');
    if (s.mcwear === 'robe') {
      s.chance += 10;
    }
    text(' ');
    if (t.npc.devotion !== undefined) {
      s.chance -= t.npc.devotion;
    }
    text(' ');
    if (s.mcrel.faith === 8) {
      text(' ');
      if (s.traitrel === 4 || s.traitrel === 5) {
        text(' ');
        s.chance -= 40;
        text(' ');
      }
      text(' ');
      if (s.traitrel === 6) {
        text(' ');
        s.chance -= 30;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mcrel.faith === 2 || s.mcrel.faith === 3) {
      text(' ');
      if (s.traitrel === 8 || s.traitrel === 5 || s.traitrel === 2) {
        text(' ');
        s.chance -= 40;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.mcrel.faith === 4) {
      text(' ');
      if (s.traitrel === 8 || s.traitrel === 5 || s.traitrel === 2) {
        text(' ');
        s.chance -= 30;
        text(' ');
      }
      text(' ');
    }
    text(' You try to convince ');
    show(s.girlname, '$girlname');
    text(' to join your religion by using dominant words and warnings of what might happen if ');
    if (t.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    html(' remains an apostate. <br><br><strong>You:</strong> ');
    el('em', {}, () => {
      text(' ');
      if (s.mcrel.faith <= 1) {
        text(
          "Come on. Are you a child? For fuck's sake, leave all that crap and see the truth goddammit. Yeah. That's the only thing Gods are good for. Cursing.",
        );
      }
      text(' ');
      if (s.mcrel.faith <= 3 && s.mcrel.faith >= 2) {
        text('Staying unbalanced with Raana and The Moons will lead to your demise! Be so sure!');
      }
      text(' ');
      if (s.mcrel.faith === 4) {
        text(
          'Weak gods make for weak souls. That means eternal damnation. Helvegen is the only path for you unless you pay tribute to the real gods!',
        );
      }
      text(' ');
      if (s.mcrel.faith === 5) {
        text('Renounce your heathen ways and join the true faith! ');
      }
      text(' ');
      if (s.mcrel.faith === 6) {
        text(
          "You will be left alone once The Great One has come for his true believers. You'll be squatting in mud, naked, chased by lizards, if not dwelling in dark, damp caverns. Do you really want hell?",
        );
      }
      text(' ');
      if (s.mcrel.faith === 8) {
        text('Infidels are eternally damned. See the light of Allah! I implore you to open your eyes!');
      }
      text(' ');
    });
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br>');
      show(s.girlname, '$girlname');
      html(' finally sees the truth and decides to join your faith! <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text('How foolish of me. Of course, ');
        show(s.callname, '$callname');
        text(". I'm… I'm ready to renounce my old ways.");
      });
      text(' ');
      if (s.masterlove <= 74) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Affection (+5)</strong> toward you has increased! ');
        s.masterlove += 5;
      }
      text(' ');
      s.traitrel = s.mcrel.faith;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><br> Your words fail to affect ');
      show(s.girlname, '$girlname');
      html('. <br><br>');
      t.ran = random(1, 4);
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.willpower >= 10) {
          text(' ');
          if (t.ran === 1) {
            text("You'll never be able to persuade me like that! Ha.");
          }
          text(' ');
          if (t.ran === 2) {
            text('Okay. Stop screaming. Please.');
          }
          text(' ');
          if (t.ran === 3) {
            text("You think you'll be able to scare me into submission? Never.");
          }
          text(' ');
          if (t.ran === 4) {
            text("That's not gonna happen. Okay? Especially not with that attitude.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('I… I… I will think about it, okay, ');
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
          if (t.ran === 2) {
            text('I love… you and everything but my mind is too simple to take in all that. Sorry.');
          }
          text(' ');
          if (t.ran === 3) {
            text("Oh. Of course. I'll pray with you. Sure (fake smile)!");
          }
          text(' ');
          if (t.ran === 4) {
            text("I'm totally with you, ");
            show(s.callname, '$callname');
            text(' (fake smile). ');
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
  if (s.action === 13 && !setup.raanaLaraCannotDemoteV1699(t.npc)) {
    text(' In what manner do you suggest that your servant, ');
    show(s.girlname, '$girlname');
    text(', should sign a slave document and give up ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    text(' freedom? ');
  }
  text(' ');
  if ((s.action === 14 || s.action === 15) && !setup.raanaLaraCannotDemoteV1699(t.npc)) {
    text(' ');
    t.ran = random(1, 4);
    text(' ');
    include('DiceRolls');
    text(' ');
    if (s.action === 15) {
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      t.mani = true;
      text(' ');
    } else {
      s.chance = s.masterint;
      text(' ');
      t.int = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 6 || s.girlid === 18) {
      s.tpic = 1;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 4) {
      s.chance += 20;
      text(' ');
      t.tough = true;
      text(' ');
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 9) {
      s.chance += 10;
      t.tough = true;
      text(' ');
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 0) {
      s.chance += 10;
      t.tough = true;
      text(' ');
    }
    text(' ');
    s.chance -= s.willpower;
    text(' ');
    s.chance -= s.skillroll;
    text('  ');
    if (t.npc !== undefined && t.npc.raanaEvilBitch === true) {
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
    if (s.av_int >= 40) {
      s.chance -= 30;
    }
    text(' ');
    if (s.willpower <= 0) {
      s.chance += 20;
    }
    text(' ');
    if (s.masterlove <= 99) {
      s.chance -= 20;
    }
    text(' ');
    if (s.willpower >= 40) {
      s.chance -= 40;
    }
    text(' ');
    s.chance += s.afraid;
    text(' ');
    if (s.respect >= 25) {
      s.chance += 15;
    }
    text(' ');
    if (s.daysa <= 5) {
      s.chance -= 15;
    }
    text(' ');
    t.npc.enslave = true;
    text(' ');
  }
  text(' ');
  if (s.action === 14 && !setup.raanaLaraCannotDemoteV1699(t.npc)) {
    text(' ');
    if (t.ran < 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.tough === true) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Hey, I'm gonna be honest with you. We're living in tough times right now and I cannot pay for an expensive servant pool. There's one easy way to solve this problem and keep you attached to my household, however. You're not gonna like it but… if you sign this slave document and give me your so called \"freedom\", I promise I'll make a permanent place for you here. ",
            );
            if (t.sex === 0) {
              text("You'll be like a daughter to me");
            } else {
              text("We'll be like brothers!");
            }
            text(' How about it?');
          }
          text(' ');
          if (t.ran === 2) {
            text('Okay, ');
            show(s.girlname, '$girlname');
            text(
              ". I have a rather wild suggestion. We're living in difficult times right now when people of your status don’t know if they'll still have a job tomorrow. I could… end that worry if you'd agree to sign a slave contract, which binds you as an asset to my household. There will be no difference from how things are now, of course (smile). What do you say?",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('Hey, ');
            show(s.girlname, '$girlname');
            text(
              ". I want to discuss something important. And something… unpleasant. … I'm not gonna be able to keep you around for much longer. Things are getting too expensive. I've been in this situation before and I always present a generous offer to my most diligent servants. If you'd sign a slave document and become \"my property\", as it's called, heh. Oh, it means no difference to how things are now but I hope you understand. Signing yourself over to my household enables me to plan ahead. And if doing so, I promise I'll always include you in those plans. What do you say?",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('Hey, ');
            show(s.girlname, '$girlname');
            text(
              '. I have a rather wild suggestion. You want more security, right? Living as a freeborn servant has its benefits, of course, but the bad side surely outweighs the good side. Trust me. If… We were to reach a mutual agreement that would bind you to my household through a (whispering voice) slave contract, I can guarantee you safety and a warm hearth for the rest of your life. What do you say?',
            );
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    } else {
      text(' You present some ideas about ');
      show(s.girlnames, '$girlnames');
      text(' current status in your household and conclude with a suggestion that ');
      if (t.sex === 0) {
        text('she would');
      } else {
        text('he would');
      }
      text(' be better off and gain more security by accepting a slave contract that binds ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' permanently to your household.  ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br> Your words strike just in the right place and convince ');
      show(s.girlname, '$girlname');
      text(' to sign ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' freedom over to you. <br><br>');
      if (s.girlid === 18) {
        text(' ');
        s.tpic = 1;
        html(' <strong>Laika:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              "I… Well, Tuwa. You are a wise man, as always and… I guess it wouldn’t change things very much. Right? I have your word on that? Then okay, I'll agree to become your permanent servant. ",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "I guess it wouldn’t make much of a difference, right? I trust you, Tuwa. Sure. Give me the document and I'll jot down my signature. ",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'Well, why not? The things you said sound good and I don’t know much about how things work here in Ika. There will be no difference, okay? ',
            );
            if (t.npc.age >= 18 && t.npc.likesadist <= 39) {
              text("You won't turn me into a floor crawler (wry smile)?");
            }
            text(' Alright, then. I agree!');
          }
          text(' ');
          if (t.ran === 4) {
            text(
              'I am a tribalist. I know very little of how things work in Ikaanos. All this sounds good and I trust you, Tuwa. I can go to magistrate or sign document. Just tell me what to do.',
            );
          }
          text(' ');
        });
        text(' ');
      } else if (s.girlid === 19) {
        html(' <strong>Loden:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Well, sure thing, mister. You saved me from those monsters. I am in your debt.!');
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "I'm not that very good when it comes to contracts here and contracts there. Just give me the document and I'll sign it.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text('Sounds good to me! I trust you, man.');
          }
          text(' ');
        });
        text(' ');
      } else if (s.girlid === 28) {
        text(' ');
        s.tpic = 1;
        html(' <strong>Adrienne:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              'Ehh… Calling myself a "slave"? Hah. Well, I guess it won\'t make much difference and I really, really don’t have anywhere else to go. But I\'ll be mad if you start to treat me like some simple whore, okay?',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Okay, but you gotta promise there will be no difference to how things are now. I'm gonna be so pissed off if you lie to me. … Alright. And if I agree and sign this, you take me out to dinner tonight or tomorrow?",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Sure. Whatever. Sounds good. Not that I have any other place to go. But I'll never call myself a slave. You know I'm a Keller, right? ",
            );
            if (s.npc.av6.state >= 1) {
              text('Also, I wanna be where Michelle is.');
            }
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "Well, even if I'm a Keller, I guess I don’t have much choice. Sure. But don’t expect me to act like a slave, okay? ",
            );
          }
          text(' ');
        });
        text(' ');
      } else if (s.girlid === 31) {
        html(' <strong>Rifle Savant:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Oh… Ehm. Sure, Mister. I don’t think daddy would mind.');
          }
          text(' ');
          if (t.ran === 2) {
            text("Yeah, I'll do whatever you say, Mister. You're like my second daddy.");
          }
          text(' ');
          if (t.ran === 3) {
            text("Sure thing, dadd… I mean, Mister. I'll become your super servant!");
          }
          text(' ');
          if (t.ran === 4) {
            text("Thanks for keepin' me around Mister. I'll become your deep servant. No worries!");
          }
          text(' ');
        });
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
          if (s.likesadist <= 59 || t.npc.sex === 1) {
            text(' ');
            if (t.ran === 1) {
              text("Ehm… Don’t have much choice, do I? Well, let's get it over with.");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "This all sounds good. And I guess there's not gonna be much of a change? Hand me the document and I'll sign it. Something tells me that I can trust you.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "Okay, but you have to promise there won't be much of a change? I trust you. Don’t let me down. Please.",
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "Sounds great! I know things been tough lately. And as you promised, it won't change anything. Give me the document.",
              );
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text(
                "Sure thing… I never thought you'd ask. It's a lot sexier if I become your slave and personal… fuck-toy.",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text('Well, all this sounds pretty hot. ');
              show(s.girlname, '$girlname');
              text(', Mr. ');
              show(s.pcLastName, '$pcLastName');
              text("'s sex slave. I agree.");
            }
            text(' ');
            if (t.ran >= 3) {
              text("I'd love to become your sex slave, honey. Give me the document an I'll sign it right away.");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
      el('div', { class: 'blink_me' }, () => {
        el('em', {}, () => {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text('\'s Status has changed to "Slave"!');
          });
        });
      });
      t.npc.status = 2;
      t.npc.salary = 0;
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><br> Despite a well-rehearsed exposition, your words are unsuccessful in affecting ');
      show(s.girlname, '$girlname');
      html('. <br><br>');
      if (s.girlid === 18) {
        text(' ');
        s.tpic = 1;
        html(' <strong>Laika:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("No way, Tuwa. I'm not falling for that.");
          }
          text(' ');
          if (t.ran === 2) {
            text('I am a tribalist. My freedom means everything. Answer is no.');
          }
          text(' ');
          if (t.ran === 3) {
            text('No. I value my freedom too much. Have you forgotten who I am?');
          }
          text(' ');
          if (t.ran === 4) {
            text('Are you serious? Get outta my face, Tuwa.');
          }
          text(' ');
        });
        text(' ');
      } else if (s.girlid === 19) {
        html(' <strong>Loden:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Ehm. I think I'll pass on that, Sir.");
          }
          text(' ');
          if (t.ran >= 2) {
            text("Nah, I don’t think that's for me. Sorry to disappoint you, Sir. ");
          }
          text(' ');
        });
        text(' ');
      } else if (s.girlid === 28) {
        html(' <strong>Adrienne:</strong> ');
        el('em', {}, () => {
          text(' ');
          s.tpic = 1;
          text(' ');
          if (t.ran === 1) {
            text("Are you fucking serious? I don’t think it's legally possible to enslave a Keller.");
          }
          text(' ');
          if (t.ran === 2) {
            text("Hah! I'm a Keller and would never agree to that.");
          }
          text(' ');
          if (t.ran === 3) {
            text('Are you dumb? Coaxing me into becoming a fuck-toy?');
          }
          text(' ');
          if (t.ran === 4) {
            text("Eh. NO! You think I'm dumb?");
          }
          text(' ');
        });
        text(' ');
      } else if (s.girlid === 31) {
        html(' <strong>Rifle Savant:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('I… think I have to talk to daddy first, Sir. Sorry.');
          }
          text(' ');
          if (t.ran === 2) {
            text('No, these thingies are for daddy only. I have to talk to him.');
          }
          text(' ');
          if (t.ran >= 3) {
            text(
              'I think dad would be mad if I signed anything. I once gave away two of our cows by signing a stupid document to a thief. ',
            );
          }
          text(' ');
        });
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
          if (t.ran === 1) {
            text('Ehm. No thanks. I value my freedom.');
          }
          text(' ');
          if (t.ran === 2) {
            text("Eh. No. I think I'll pass. ");
          }
          text(' ');
          if (t.ran === 3) {
            text("That's not gonna happen, okay? You think I'm stupid?");
          }
          text(' ');
          if (t.ran === 4) {
            text("Nice try, Sir. But… That's a no.");
          }
          text(' ');
        });
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.action === 15 && !setup.raanaLaraCannotDemoteV1699(t.npc)) {
    text('  ');
    if (t.tough === true) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran <= 2) {
          text('Hey, ');
          show(s.girlname, '$girlname');
          html(
            ". I really don’t hope you like it here because I'm about to fire your ass. I'm pleased with you and everything but I just can't afford keepin' you as a servant during these difficult times. Sorry. <br>" +
              '<br>' +
              "Ehm. It would be another thing if you'd agree to sign a slave document. That way, I know I can count on you being here. Do that or I'm afraid I'll have to throw you out.",
          );
        }
        text(' ');
        if (t.ran >= 3) {
          text('Okay, ');
          show(s.girlname, '$girlname');
          text(
            ". It's like this. I can't keep you much longer as a servant. I'm gonna have to throw you out to the wolves. Unless, of course, you'd be willing to sign a slave contract. That means free food and lodging for the rests of your life. So… What's it gonna be?",
          );
        }
        text(' ');
      });
      text(' ');
    } else {
      text(' You utter a tirade of half-concealed threats, the dangerous aspects of Raana and ');
      show(s.girlnames, '$girlnames');
      text(' inability to survive alone in a world swarming with raiders, rapists and monsters.  ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html(
        '<br><br>' +
          ' Your words strike fear in the heart of your servant who agrees to enter your household under complete servitude. <br>' +
          '<br>',
      );
      if (s.girlid === 18) {
        html(' <strong>Laika:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Okay, Tuwa. Okay. I guess I won't even notice the difference. Sure, I'll sign the document.");
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "I don’t want to get thrown out. I'll sign it. Okay? No more living in desolate ruins with prowlers crawlin' everywhere.",
            );
          }
          text(' ');
          if (t.ran >= 3) {
            text('Alright, Tuwa. You don’t have to sound so serious. I agree. Okay.');
          }
          text(' ');
        });
        text(' ');
      } else if (s.girlid === 19) {
        html(
          ' <strong>Loden:</strong> <em>' +
            " Well, Sir, if that's what we need to do I'll do it. No problems (uneasy smile). </em> ",
        );
      } else if (s.girlid === 28) {
        html(' <strong>Adrienne:</strong> ');
        el('em', {}, () => {
          text(' ');
          s.tpic = 1;
          text(' ');
          if (t.ran === 1) {
            text('I… I don’t like your attitude but… okay… I agree. I don’t have any other place to go to.');
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "I understand you got problems here. Living in such a deplorable district as you do. Okay. I… I agree. But I hope it won't change anything.",
            );
          }
          text(' ');
          if (t.ran >= 3) {
            text("Okay, chill. Please. I'll do it. You don’t leave me much choice.");
          }
          text(' ');
        });
        text(' ');
      } else if (s.girlid === 31) {
        html(' <strong>Rifle Savant:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              "(Sobbing) I dun' wanna end up as a gutter boy. Please, I'll sign it. Don’t gonna care what daddy says.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'Oh, boy, I guess Kylie must decide. Oh, and he likes you, Sir, so I agree. What do you want me to scribble on?',
            );
          }
          text(' ');
          if (t.ran >= 3) {
            text("Daddy's gonna kill me when he hears about this. But Kyle loves you so I'll do it anyway. ");
          }
          text(' ');
        });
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
          if (t.npc.likesadist <= 49 || t.npc.sex === 1) {
            text(' ');
            if (t.ran === 1) {
              text("You leave me with very little choice… Okay. I'll do it.");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "I guess I won't even notice the difference (uneasy smile). Okay. Give me the document. I'll sign it.",
              );
            }
            text(' ');
            if (t.ran >= 3) {
              text(
                "Hard words. But… I guess I don’t have much choice, do I? Okay. I agree… Where's the fucking document?",
              );
            }
            text(' ');
          } else {
            text(' I like that thought. ');
            show(s.girlname, '$girlname');
            text(", forced into sexual slavery. I'll do it (smile). Give me the document, Master. ");
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
      el('div', { class: 'blink_me' }, () => {
        el('em', {}, () => {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text('\'s Status has changed to "Slave"!');
          });
        });
      });
      t.npc.status = 2;
      t.npc.salary = 0;
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><br> Unfortunately, your words don’t carry enough power to affect ');
      show(s.girlname, '$girlname');
      html('. <br><br>');
      if (s.girlid === 18) {
        html(' <strong>Laika:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("No way, Tuwa. I'm not falling for all that fear talk. Was that all?");
          }
          text(' ');
          if (t.ran === 2) {
            text("You think you can scare me, Tuwa? I've been through a lot worse. Trust me.");
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "(Laughter) If I survived the outskirts as a 13-year-old girl, I'm sure I can handle that place today.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "Are you serious? You can't coax me into becoming your property. We tribalists are taught about the importance of freedom when we're not even able to walk!",
            );
          }
          text(' ');
        });
        text(' ');
      } else if (s.girlid === 19) {
        html(
          ' <strong>Loden:</strong> <em>' +
            ' Ehm. Sorry, Sir. I don’t think I can do that. So… I had some… stuff to do in the yard. Catch you later. </em>' +
            ' ',
        );
      } else if (s.girlid === 28) {
        text(' ');
        s.tpic = 1;
        html(' <strong>Adrienne:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              "Excuse me, but that's a no. You think I can fall for that? Kids are still buying lattes and nice clothes at Amber Mall. The world isn’t that bad.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text("Ehm, what? I'm a Keller. I should be exalted, not demoted. You're great comedian, Sir.");
          }
          text(' ');
          if (t.ran >= 3) {
            text('You sound like a comedian. Haha. Was there something else?');
          }
          text(' ');
        });
        text(' ');
      } else if (s.girlid === 31) {
        html(' <strong>Rifle Savant:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Mister… Dad would kill me. I cannot do that.');
          }
          text(' ');
          if (t.ran >= 2) {
            text(
              "I'm sorry Mister but dad would pull my legs through Gutter swamp if he heard I'd signed a docamenter thing. (Shakes head). ",
            );
          }
          text(' ');
        });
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
          if (t.ran === 1) {
            text('(Laughter). Sorry, but no.');
          }
          text(' ');
          if (t.ran === 2) {
            text("I don’t think that's such a good idea. I'll take my chances.");
          }
          text(' ');
          if (t.ran === 3) {
            text("I…. think I'll take my chances out there if it'd ever come to that.");
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "You know what? I think you're bluffing. You really need me here. I'm not that expensive. Sorry. Answer is no.",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text('  ');
    }
    text(' ');
  }
  text('  ');
  if (s.action === 16 && !setup.raanaLaraCannotDemoteV1699(t.npc)) {
    text(' ');
    if (s.adpos === 0) {
      text(" You're about to ask ");
      show(t.girlname, '_girlname');
      text(' if ');
      if (t.sex === 0) {
        text("she's");
      } else {
        text("he's");
      }
      html(' willing to sign a slave contract.  <br><br> A successful attempt would set ');
      show(t.girlnames, '_girlnames');
      html(' <strong>salary to $0</strong> and leave ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' completely at your mercy. ');
      if (s.adpos2 >= 1) {
        html("<br><br>You're also ready to offer ");
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' a one-time sum of ');
        if (s.adpos2 === 1) {
          text('$5,000');
        } else if (s.adpos2 === 2) {
          text('$25,000');
        } else {
          text('$50,000');
        }
        text(' if ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' accepts. ');
      }
      text(' ');
    }
    html('<br><br>');
    if (t.girlid === 30) {
      html(' <strong>Bud:</strong> <em>Yeah, bro, what is it?</em> ');
    } else if (t.girlid === 32) {
      html(' <strong>Aiko:</strong> <em>Sensei?</em> ');
    } else if (t.girlid === 20) {
      html(' <strong>Loren:</strong> <em>You wanted to discuss something?</em> ');
    } else {
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 17 && !setup.raanaLaraCannotDemoteV1699(t.npc)) {
    text(' ');
    t.mani = true;
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.manipulate;
    text(' ');
    s.chance -= 100;
    text(' ');
    s.chance -= t.npc.willpower;
    text(' ');
    s.chance -= s.skillroll;
    text('  ');
    if (t.npc !== undefined && t.npc.raanaEvilBitch === true) {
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
    if (t.npc.willpower >= 80) {
      s.chance -= 20;
    }
    text(' ');
    if (t.npc.willpower >= 100) {
      s.chance -= 20;
    }
    text(' ');
    if (t.npc.traitun >= 80) {
      s.chance -= 50;
    }
    text(' ');
    if (t.npc.masterlove <= 39) {
      s.chance -= 30;
    }
    text(' ');
    if (t.npc.scarefactor >= 2) {
      s.chance -= 20;
    }
    text(' ');
    if (t.npc.scarefactor >= 5) {
      s.chance -= 60;
    }
    text(' ');
    if (t.npc.scarefactor >= 10) {
      s.chance -= 100;
    }
    text(' ');
    if (t.npc.salary >= 60) {
      s.chance -= 20;
    }
    text(' ');
    if (t.npc.salary >= 100) {
      s.chance -= 30;
    }
    text(' ');
    if (t.npc.salary >= 200) {
      s.chance -= 40;
    }
    text(' ');
    if (t.npc.salary >= 300) {
      s.chance -= 40;
    }
    text(' ');
    if (t.npc.status === 5 && t.npc.willpower >= 1) {
      s.chance -= 50;
    }
    text(' ');
    if (s.faction.ikaanos.prosp >= 20) {
      s.chance -= 20;
    }
    text(' ');
    if (s.faction.ikaanos.prosp >= 40) {
      s.chance -= 20;
    }
    text(' ');
    if (s.faction.ikaanos.prosp >= 80) {
      s.chance -= 20;
    }
    text(' ');
    if (s.faction.ikaanos.prosp >= 95) {
      s.chance -= 20;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 20) {
      s.chance -= 20;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 40) {
      s.chance -= 20;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 80) {
      s.chance -= 20;
    }
    text(' ');
    if (s.faction.ikaanos.control >= 95) {
      s.chance -= 20;
    }
    text('  ');
    s.chance += t.npc.respect;
    text(' ');
    if (t.npc.masterlove >= 75) {
      s.chance += 20;
    }
    text(' ');
    if (t.npc.masterlove >= 90) {
      s.chance += 20;
    }
    text(' ');
    if (t.npc.masterlove >= 110) {
      s.chance += 20;
    }
    text(' ');
    if (t.npc.likesadist >= 60) {
      s.chance += 20;
    }
    text(' ');
    if (t.npc.traitsub >= 51) {
      s.chance += 30;
    }
    text(' ');
    if (t.npc.traitperv >= 51) {
      s.chance += 20;
    }
    text(' ');
    if (t.npc.likesadist >= 80 && t.npc.masterlove >= 75) {
      s.chance += 20;
    }
    text(' ');
    if (t.npc.likesadist >= 95 && t.npc.masterlove >= 90) {
      s.chance += 20;
    }
    text(' ');
    if (t.npc.traitrel === s.mcrel.faith) {
      s.chance += 20;
    }
    text(' ');
    if (t.npc.traitrel === 8 && s.mcrel.faith === 8 && t.npc.devotion >= 60) {
      s.chance += 25;
    }
    text(' ');
    if (t.npc.traitrel === 9 && t.npc.devotion >= 60) {
      s.chance += 25;
    }
    text('  ');
    if (s.faction.ikaanos.prosp <= 0) {
      s.chance += 25;
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 4) {
      s.chance += 10;
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 19) {
      s.chance += 10;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 0) {
      s.chance += 20;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 4) {
      s.chance += 10;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 19) {
      s.chance += 10;
    }
    text(' ');
    if (s.state === 0) {
      s.chance += 400;
    }
    text('  ');
    if (s.adpos2 === 1) {
      s.chance += 10;
    }
    text(' ');
    if (s.adpos2 === 2) {
      s.chance += 20;
    }
    text(' ');
    if (s.adpos2 === 3) {
      s.chance += 30;
    }
    text(' ');
    t.ran = random(1, 3);
    html(' <strong>You:</strong> ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.girlid === 30) {
        text(' ');
        if (t.ran === 1) {
          text(
            "Brother. I'll get right to the point. How about signing a slave contract? There's just too much fuzz dealing with salaries, documents and other un-broish stuff. If you'd do that, I PROMISE we'll be best brothers for life, okay? Just a formality.",
          );
        }
        text(' ');
        if (t.ran >= 2) {
          html(
            "Alright, bro. This is just a formality but… You think we could move your social status a few nudges down the latter? I'm afraid I don’t have the money to enlist you at this household forever. But if you want to become my brother <strong>" +
              'forever</strong>, signing a slave contract would do just that. What do you say?',
          );
        }
        text(' ');
      } else if (t.npc.girlid === 32) {
        text(' ');
        if (t.ran === 1) {
          text(
            "I'll get right to the point, my delicate flower… I don’t have the monetary means to keep you around forever. If you'd sign a slave contract, however, I promise I'll give you a permanent position at this household. What do you say?",
          );
        }
        text(' ');
        if (t.ran >= 2) {
          text(
            "Alright. I'm only asking this because I know your people don’t see it as very large obstacle. (long pause). What would you say about signing a slave contract? It would make our union permanent. ",
          );
        }
        text(' ');
      } else if (t.npc.girlid === 20) {
        text(' ');
        if (t.ran === 1) {
          text(
            "Loren. The great hunter of Ikaanos. I'd like you to sign a contract of indentured servanthood. It's the only way I can keep you around, I'm afraid. It wouldn’t change anything (cough) other than the daily salary, which is a pain in the ass to keep track of. What do you say about that?",
          );
        }
        text(' ');
        if (t.ran >= 2) {
          text(
            "This is a wild idea, I know, but… I'd like you to sign a contract of indentured servanthood. If you'd do that, I promise your position at this household will become permanent. Safety, prosperity… You'd get the whole package.",
          );
        }
        text(' ');
      } else if (t.npc.girlid === 56) {
        text(' ');
        s.tpic = 1;
        html(
          " Kateryna… I've given this a lot of thought. The only way I can truly protect you is if you sign yourself over to me. You're still a free woman. That can get you into trouble. With your grandmother, with other factions… Trust me on this. I know how to 'play the game'. <br>" +
            '<br> Sign this slave contract, and your future will be safe here at my household. ',
        );
      } else {
        text(' ');
        if (t.ran === 1) {
          text(
            "Alright, here it goes. The only way I can keep you around is if you'd sign a contract of slavery. It would benefit the both of us. Trust me. You'd get safety, we could skip all the administrative hassle and it would cement your position in our rising business empire. What do you say?",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "Alright. This is just a suggestion. How would you feel about entering indentured servanthood? If you'd sign this contract, your position here will become permanent and we'd don't have to worry about any future economic fluctuations. Tell me what you think! ",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('This is just a humble suggestion, ');
          show(t.girlname, '_girlname');
          text(
            ", but how would you feel about signing a contract of slav… indentured servanthood? The benefits far outweighs the negatives. You'd have a safe position at our household. Everything would become so much easier. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.adpos2 >= 1) {
        text('This huge sum of money might also help convincing you (smile).');
      }
      text(' ');
    });
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      s.missiontake = true;
      text(' ');
      include('Success');
      html('<br><br> Your convincing words manage to persuade ');
      show(t.girlname, '_girlname');
      text(' into signing ');
      if (t.npc.sex === 0) {
        text('herself');
      } else {
        text('himself');
      }
      html(' over to your household!  <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.girlid === 30) {
          text(
            " Bros forever? Sign me up man. You and me! Let's conquer the world. We should go out and celebrate this! ",
          );
        } else if (t.npc.girlid === 31) {
          text(' ');
          if (t.npc.likesadist >= 60) {
            text(" Sensei… I'm willing to serve you eternally – with my mind, my body and my skills (smile). ");
          } else {
            text(' Your words are great and I would be a fool not to follow them. I accept, Sensei.  ');
          }
          text(' ');
        } else if (t.npc.girlid === 20) {
          text(' ');
          if (t.npc.likesadist >= 60) {
            text(
              ' Well, I like you and I like the kinky air surrounding the word "slave" (smile). I accept, Master. Let\'s get this paper signed and celebrate.  ',
            );
          } else {
            text(
              ' Well, alright. I had a really fucking hard time before meeting you. Things here seems okay. I accept. But don’t try anything, okay? ',
            );
          }
          text(' ');
        } else if (t.npc.girlid === 56) {
          text(' ');
          if (t.npc.likesadist >= 60) {
            text(
              ' I… Have wanted to become your slave ever since you grabbed my body at our last camp in Celior. I knew then, deep inside, that my fate was meant to be formed by a strong and resourceful man. (Smiles) I accept. I understand it is my destiny. ',
            );
          } else {
            text(
              " Oh… Well, technically, I've been a slave ever since I was born. I really don't know anything else, even if I grew up surrounded by wealth and servants. Your words are comforting… I… accept. Maybe I don’t have any other choice.  ",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.npc.likesadist >= 60 && t.npc.sex === 0) {
            text(' ');
            if (t.ran === 1) {
              text("(Smile) I'd love becoming your slave, Master. I like that word.");
            }
            text(' ');
            if (t.ran === 2) {
              text('Alright. I accept. (Long pause) and I hope you start treating me like a slave right away (wink).');
            }
            text(' ');
            if (t.ran === 3) {
              text("Alright, I'll accept your proposal. Being your slave kinda turns me on.");
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text("Things are dire. I accept. But don’t try anything, okay? I know I'm now at your mercy.");
            }
            text(' ');
            if (t.ran === 2) {
              text("Alright, alright. Give me those papers. You've convinced me.");
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "I am convinced. I've actually thought about it. I kinda like this place and wouldn’t like to leave it for the world.",
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (s.manipulate <= 99 && t.npc.salary >= 20) {
        html('<br><br> Your <strong>Manipulate (+1)</strong> skill has increased! ');
        s.manipulate += 1;
        text(' ');
      }
      text(' ');
      if (t.npc.girlid !== 40) {
        t.npc.salary = 0;
      }
      text(' ');
      t.npc.status = 2;
      text(' ');
      s.stampoints -= 3;
      text(' ');
      if (s.adpos2 === 1) {
        s.cash -= 5000;
      }
      text(' ');
      if (s.adpos2 === 2) {
        s.cash -= 25000;
      }
      text(' ');
      if (s.adpos2 === 3) {
        s.cash -= 50000;
      }
      text(' ');
    } else {
      text(' ');
      include('Fail');
      t.ran2 = random(1, 6);
      html('<br><br> Unfortunately, your words are not enough to persuade ');
      show(t.girlname, '_girlname');
      html('. <br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.girlid === 30) {
          text(' BRO? What are you suggesting? No way, dude. ');
        } else if (t.npc.willpower <= 14) {
          text(' ');
          if (t.ran2 === 1) {
            text("While I'm very happy to be part of this household, I must decline.");
          }
          text(' ');
          if (t.ran2 === 2) {
            text("Master… I… I can't. I hope you understand. ");
          }
          text(' ');
          if (t.ran2 === 3) {
            text('I cannot become your slave. Sorry, Mast… Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('I respectfully decline, Sir.');
          }
          text(' ');
          if (t.ran2 === 5) {
            text("I'm sorry but I can't accept your… generous offer.");
          }
          text(' ');
          if (t.ran2 === 6) {
            text('I don’t know what to say. I… I respectfully decline.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran2 === 1) {
            text('(Laughter) Is this a prank?');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("Seriously? I'm not some ");
            if (t.sex === 0) {
              text('urchin-sex-toy');
            } else {
              text('gutter guy');
            }
            text(' grab from the streets. Come on.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text("(Laughter) You're really funny.");
          }
          text(' ');
          if (t.ran2 === 4) {
            text("Ehm. That's a no. Okay. Go mess with someone else's head.");
          }
          text(' ');
          if (t.ran2 === 5) {
            text("You're such a funny guy (laughter).");
          }
          text(' ');
          if (t.ran2 === 6) {
            text('What are you trying to pull? No fucking way.');
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      show(t.girlnames, '_girlnames');
      html(' <strong>Affection (-3)</strong> toward you has decreased! <br><br>');
      el('strong', {}, () => {
        text('You can try to convince ');
        show(t.girlname, '_girlname');
        text(' again tomorrow!');
      });
      text(' ');
      s.stampoints -= 3;
      text(' ');
      s.masterlove -= 3;
      text(' ');
    }
    text(' ');
  }
}
