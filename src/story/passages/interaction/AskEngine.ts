// Migrated from Twine passage "AskEngine" (tags: nobr).
// @ts-nocheck -- passage is too large for TypeScript control-flow analysis (TS2563); consider splitting it into smaller passages
import { action, el, html, include, link, popup, random, s, setup, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'AskEngine', tags: ['nobr'] };

export default function p_AskEngine() {
  s.descroll = random(1, 4);
  s.descroll2 = random(1, 5);
  s.descroll3 = random(1, 5);
  if (s.afraid >= 10 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 && s.willpower >= 10) {
    t.fear = true;
  }
  if (t.npc.daysa <= 2 && t.npc.status <= 7) {
    text(' ');
    t.firstdays = true;
    text(' ');
  }
  include('DiceRolls');
  text(' ');
  t.charm = true;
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
  if (s.manipulate >= 50) {
    s.chance += 15;
  }
  text(' ');
  if (s.kind >= 40) {
    s.chance += 5;
  }
  text(' ');
  if (s.willpower >= 70) {
    s.chance -= 5;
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
  text('  ');
  if (s.action === 1 && t.npc !== undefined) {
    s.chance += setup.raanaNinaMoodBonusV1641(t.npc);
  }
  text(' ');
  if (s.action === 1) {
    text(' ');
    s.daycount += 1;
    text(' ');
    addmins(6);
    text(' ');
    if (s.scarefactor >= 2 || s.hopessaidno >= 2) {
      text(' You decide to inquire about your ');
      show(t.callit, '_callit');
      html("'s feelings. <br><br>");
      el('b', {}, () => {
        text("Since you've recently been awkward or mean to ");
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(', ');
        show(s.girlname, '$girlname');
        text(' is very hesitant to talk to you about ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        html(' feelings. <br><br>Try again tomorrow or in a couple of days!  ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 1 && s.scarefactor <= 1 && s.hopessaidno <= 1) {
    text(' You inquire about your ');
    show(t.callit, '_callit');
    html('\'s current state of mind.  <br><div class="tex10px"><br></div>');
    if (s.happiness <= 0) {
      text(' Unfortunately, ');
      show(s.girlname, '$girlname');
      text(' suffers from major depression. ');
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      text(' expression is nothing more than a blank stare, devoid of all emotions except bitter resentment toward ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' current situation. <br><br>');
      if (s.willpower <= 3) {
        text(' ');
        if (s.descroll === 1) {
          text(' But the duty ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' is obligated to do suddenly comes to mind and ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text('  drags herself out of the gloom and attempts to provide you with a gratifying response. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'But the stare morphs into an obedient smile, which is obviously fake but nevertheless an indication that ',
          );
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text('  knows ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text('  place in your household. ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Despite ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' obvious plight, your ');
          show(t.callit, '_callit');
          text(' begins answering your inquiry with a (false) smile: ');
        }
        text(' ');
        if (s.descroll === 4) {
          text('Despite ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' resentful body language, your ');
          show(t.callit, '_callit');
          text(' flashes you a broad (and fake) smile before saying:  ');
        }
        html('<br><br>');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' Your… ');
            show(s.callname, '$callname');
            text(', your ');
            show(t.callit, '_callit');
            text(' is content. I am delighted to offer you my body and ');
            if (s.maid === true) {
              text('as a maid in your household');
            } else {
              text('to assist you in the management of your household ');
            }
            text('.');
          });
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text("I… I'm a fulfilled servant. I have no wishes other than... than ");
            if (t.sex === 0) {
              text("to dance around my master's cock");
            } else {
              text('serve you as a brother and comrade.');
            }
            text('. ');
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I… I am very happy to be in your household, ');
            show(s.callname, '$callname');
            text('.');
          });
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>(In a trembling voice) I'm your servant and I'm... I'm... That makes me very happy. </em>");
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I wish nothing more than to serve you, ');
            show(s.callname, '$callname');
            text('. And that… That makes me very happy.');
          });
        }
        text(' ');
        if (s.hunger <= 0 && t.sex === 0) {
          html('<br><br>');
          if (s.descroll3 === 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Your slave, on the other hand, is ravenous. Do you have anything I could eat, sir? </em>');
          }
          text(' ');
          if (s.descroll3 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'But I… I would really like to have something to eat, please! I can eat anything… Leftovers… Or… Perhaps even your cum, if you’d just give me something.</em>',
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('But I… I’m really, really hungry… Just give me some of your cum! I’ll take anything, please, ');
              show(s.callname, '$callname');
              text('!');
            });
          }
          text(' ');
          if (s.descroll3 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(
                "But could you please feed your slave? I'm on the verge of collapsing... Then... I'm afraid I won't be able to assist you, ",
              );
              show(s.callname, '$callname');
              text('. ');
            });
          }
          text(' ');
          if (s.descroll3 === 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('But I’m also very hungry, if ');
              show(s.callname, '$callname');
              text(' have some leftovers for me?');
            });
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 4) {
        text(' ');
        if (s.masterlove <= 0) {
          text(' ');
          if (s.willpower >= 60) {
            s.descroll -= 1;
          }
          text(' ');
          if (s.descroll <= 1) {
            if (t.sex === 0) {
              text('The girl');
            } else {
              text('The man');
            }
            text(" looks up at you, disgusted and repulsed, clearly angry at what you've put ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text("  through thus far. It's also clear that ");
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text('  holds you responsible for ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' mental breakdown. ');
          }
          text(' ');
          if (s.descroll === 2) {
            text('Your ');
            show(t.callit, '_callit');
            text(" scorns you with a venomous gaze a few seconds after you've posed your question, responding with: ");
          }
          text(' ');
          if (s.descroll === 3) {
            if (t.sex === 0) {
              text('The girl');
            } else {
              show(s.girlname, '$girlname');
            }
            text(' remains silent. ');
            if (t.sex === 0) {
              text("She's");
            } else {
              text("He's");
            }
            text(' not interested in responding to something that should be evident – the terrifying depths of ');
            show(s.girlnames, '$girlnames');
            text(" sadness, and the fact that it's mostly your fault. ");
          }
          text(' ');
          if (s.descroll === 4) {
            if (t.sex === 0) {
              text('The girl');
            } else {
              show(s.girlname, '$girlname');
            }
            text(
              ' turns away, disinterested in reacting or paying any attention to you, given the fact that you are to responsible for her mental breakdown and current sadness.  ',
            );
          }
          text(' ');
          if (s.descroll <= 2) {
            html('<br><br>');
            if (s.willpower >= 40) {
              s.descroll2 -= 1;
            }
            if (s.willpower >= 60) {
              s.descroll2 -= 1;
            }
            if (s.willpower <= 39) {
              s.descroll2 += 1;
            }
            if (s.willpower <= 19) {
              s.descroll2 += 1;
            }
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Fuck you! You’re a monster and I don’t want to talk to you okay?</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>So… You think I believe that you actually care how I feel? Just leave me alone!</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('Just leave me alone, okay? I don’t want to… Want to talk to you in any way! ');
                if (s.body === 1 && s.masterage >= 40) {
                  text("You're just a mean old man who likes to torment young girls. I hate you!");
                }
              });
              t.def = true;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(
                  "(Sobbing) What do you think? What do you really think? After all I’ve gone through? After all you've done? Leave me ",
                );
                if (s.body >= 2) {
                  text('the fuck');
                }
                text(' alone, please!');
              });
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('(Sobbing) Please, just leave me alone! I don’t wanna talk to you! ');
                if (s.body === 1) {
                  text("How can you treat me like this? I'm just a young girl!");
                }
              });
            }
            text(' ');
            if (s.descroll2 >= 6) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text("How can you… No, I'm not gonna answer. Just leave me alone. Please. ");
                if (s.body === 1 || s.traitdaddy >= 80) {
                  text("I… Almost hoped that you'd be like a father to me. How wrong I was.");
                }
              });
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 1 && s.masterlove <= 19) {
          text(' ');
          if (s.willpower >= 60) {
            s.descroll -= 1;
          }
          text(' ');
          if (s.willpower <= 19) {
            s.descroll += 1;
          }
          text(' ');
          if (s.descroll <= 1) {
            text('Despite ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' melancholy, your ');
            show(t.callit, '_callit');
            text(' manages to respond with a sarcastic comment that shows ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' contempt for you: ');
          }
          text(' ');
          if (s.descroll === 2) {
            text('Your ');
            show(t.callit, '_callit');
            text(" lets out a long sigh. It's difficult to express oneself when one is in such a state of misery as ");
            show(s.girlname, '$girlname');
            text(', but ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text('  manages to summon ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' willpower and tell you how ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text('  feels.  ');
          }
          text(' ');
          if (s.descroll === 3) {
            text('Your ');
            show(t.callit, '_callit');
            text(" doesn't answer; instead, ");
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' stares blankly into space, revealing nothing about ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' current feelings or emotions. ');
          }
          text(' ');
          if (s.descroll >= 4) {
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(" doesn't respond verbally at all - it's now impossible to approach ");
            if (t.sex === 0) {
              text('the girl');
            } else {
              text('the guy');
            }
            text(' at a mental level that would allow you to correctly examine ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' psyche. ');
          }
          text(' ');
          if (s.descroll <= 2) {
            if (s.willpower >= 60) {
              s.descroll2 -= 1;
            }
            if (s.willpower <= 19) {
              s.descroll2 += 1;
            }
            html('<br><br>');
            if (s.descroll2 === 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Just leave me alone! Fucking asshole!</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I don’t like you and I don’t want to talk to you!</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>(Sobbing) Please, just… just leave me alone, okay?</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>You’ve done nothing to help me… You’re such an… an asshole. Just… Leave me alone!</em> ');
              t.def = true;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I don’t want to… I don’t want to talk to you, okay? (Sobbing) Please, fucking respect that…</em>',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.hunger <= 4) {
            html('<br><br>');
            show(s.girlname, '$girlname');
            text(' is starving, which has a negative impact on ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' mood!  ');
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              text('If you want to be able to persuade ');
              show(s.girlname, '$girlname');
              text(' to feel better, you need to increase ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' Affection toward you! ');
            });
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 20 && s.masterlove <= 49) {
          text(' ');
          if (s.descroll === 1) {
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(" doesn't appear to carry any grudges against you, but ");
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text("'s impervious to any attempts to get under ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(" skin, making it tough to figure out what's troubling ");
            if (s.age <= 19) {
              text('the teenager');
            } else {
              text('your ');
              show(t.callit, '_callit');
            }
            text(' right now.');
          }
          text(' ');
          if (s.descroll === 2) {
            text('There’s no noticeable response to your question. ');
            if (t.sex === 0) {
              text('The girl');
            } else {
              show(s.girlname, '$girlname');
            }
            text(' just continues to dwell in ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' catatonic state for now.');
          }
          text(' ');
          if (s.descroll === 3) {
            text('Your ');
            show(t.callit, '_callit');
            text(' is really difficult to decipher. ');
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text("'s still rigid and catatonic, and all ");
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' does is shake ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' head in response to your question. ');
          }
          text(' ');
          if (s.descroll === 4) {
            text('The ');
            if (s.age <= 20) {
              text('young');
            }
            text(' ');
            if (t.sex === 0) {
              text('girl');
            } else {
              text('man');
            }
            text(' throws you an irritated look, but remains in her catatonic state.  ');
          }
          text(' ');
          if (s.hunger <= 4) {
            html('<br><br>');
            el('em', {}, () => {
              show(s.girlname, '$girlname');
              text(' is really hungry, which has a negative impact on ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' mood!');
            });
            text(' ');
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              text('If you want to persuade ');
              show(s.girlname, '$girlname');
              text(' to feel better, you need to increase ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' Affection! ');
            });
          });
          text(' ');
          if (s.chance >= 1) {
            html('<br><br>');
            el('b', {}, () => {
              text('Your wonderful charisma and compassionate remarks, on the other hand, have had an effect on ');
              if (t.sex === 0) {
                text('the girl');
              } else {
                text('the guy');
              }
              text(' and ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              html(' <strong>Affection (+1)</strong> toward you has increased! ');
            });
            text(' ');
            s.masterlove += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 50) {
          text(' ');
          if (s.descroll === 1) {
            text("After you've sat down next to ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(', ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' leans against your shoulder and soaks your shirt with a shower of trailing tears, indicating that ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' likes you. ');
          }
          text(' ');
          if (s.descroll === 2) {
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(' begins to cry as you place yourself next to ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text('. Your presence puts ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' at ease and allows ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' to release some of ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' worry, which manifests itself in trailing tears and a trembling body.  ');
          }
          text(' ');
          if (s.descroll === 3) {
            text('As you show your willingness to give ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' some much-needed care, ');
            show(s.girlname, '$girlname');
            text(' wraps herself around your arms.  ');
            if (t.sex === 0) {
              text('Her');
            } else {
              text('His');
            }
            text(' ');
            if (s.age <= 18) {
              text('youthful');
            }
            text(" face wets your shirt instantaneously, and it's clear that ");
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' believes in your ability to provide comfort and care.  ');
          }
          text(' ');
          if (s.descroll === 4) {
            show(s.girlname, '$girlname');
            text(' glances up at you with sorrowful eyes. ');
            if (t.sex === 0) {
              text('Her');
            } else {
              text('His');
            }
            text('  catatonic state is temporarily broken by your attention, and ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' appears willing to be cared for and soothed. ');
          }
          html('<br><br>');
          if (s.descroll2 === 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Please… I… I feel so low. I can’t get through another day like this…</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'I’ve reached the bottom… I… I just can’t feel happiness any longer. No matter how hard I try.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I feel so sad… I just can’t stop crying!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Please, I… I need help. I can’t go on feeling like this.</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing)I feel so fucking low. I need someone to care for me.</em>');
          }
          text(' ');
          if (s.hunger <= 4) {
            html('<br><br> /');
            show(s.girlname, '$girlname');
            text(' is really hungry, which has a negative impact on ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(' mood!<em> </em>');
          }
          text(' ');
          if (s.chance >= 1) {
            html('<br><br>');
            t.charm = true;
            include('Success');
            html('<br><br>  Your tender remarks have an impact on ');
            if (t.sex === 0) {
              text('the girl');
            } else {
              show(s.girlname, '$girlname');
            }
            html('.  <br><br>');
            if (t.sex === 0) {
              text('Her');
            } else {
              text('His');
            }
            html(' <strong>Affection (+1)</strong> toward you has increased. ');
            s.masterlove += 1;
            text(' ');
          }
          text(' ');
          s.event1 = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.happiness >= 1 && s.happiness <= 19) {
      text(' ');
      show(s.girlname, '$girlname');
      text(' is feeling miserable. ');
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      text(' deteriorating mental health is evident in everything ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' does. ');
      if (t.sex === 0) {
        text('The girl');
      } else {
        text('The guy');
      }
      text(' is exhausted, on the verge of passing out, and has little interest in doing ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' tasks.    <br><br>');
      if (s.willpower <= 0) {
        text(' ');
        if (s.descroll === 1) {
          text('When you inquire about ');
          show(s.girlnames, '$girlnames');
          text(' well-being, ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' offers you an obedient response: ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('The melancholy, on the other hand, is not reflected in ');
          show(s.girlnames, '$girlnames');
          text(' steadfast and unwavering obedience. ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('When you ask your obedient ');
          show(t.callit, '_callit');
          text(' about ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' well-being, however, you get the expected response:  ');
        }
        text(' ');
        if (s.descroll === 4) {
          text(' The depression in ');
          show(s.girlnames, '$girlnames');
          text(" hollow eyes is visible, but the obedience you've instilled in your ");
          show(t.callit, '_callit');
          text(' utterly rules ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(':  ');
        }
        html('<br><br>');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I am… I am happy, ');
            show(s.callname, '$callname');
            text('. I am happy to be your ');
            if (s.maid === true) {
              text('house maid');
            } else {
              text('servant');
            }
            text('.');
          });
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I have nothing to complain about. You… you treat me well, ');
            show(s.callname, '$callname');
            text('. I love serving you ');
            if (t.sex === 0) {
              text('with my body');
            }
            text('… I love serving your household.');
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'I am happy with having you as my master. I serve you in any way I can. And… And that makes me content. </em>',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I am very happy to be a part of your household, ');
            show(s.callname, '$callname');
            text('. ');
            if (s.girlid === 11) {
              text("Forget about all that freedom stuff. I'm here now, as your obedient slave.");
            }
            text(' ');
            if (s.girlid === 14) {
              text("Just as I was a part of your brother's harem in an earlier life. Serving the ");
              show(s.pcLastName, '$pcLastName');
              text(' family is my destiny.');
            }
            text('  ');
          });
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(
              'There’s nothing to complain about. I love my master and how you… how you treat me. I am luckier than many other ',
            );
            if (t.sex === 0) {
              text('girls');
            } else {
              text('guys');
            }
            text(' …');
          });
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 1) {
        text(' ');
        if (s.masterlove <= 0) {
          text(' ');
          if (s.descroll === 1) {
            text('Her feelings for you are also tinged with dislike, a sentiment ');
            if (t.sex === 0) {
              text("she's");
            } else {
              text("he's");
            }
            text(' quick to express: ');
          }
          text(' ');
          if (s.descroll === 2) {
            text("What you've put ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' through has had a significant impact on ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' current state of mind, which ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' confirms with harsh words: ');
          }
          text(' ');
          if (s.descroll === 3) {
            text('Your previous treatment of your servant has had a significant role in ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' current circumstances, as ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' statements make clear: ');
          }
          text(' ');
          if (s.descroll === 4) {
            if (s.age <= 19) {
              text('The teenager');
            } else {
              text('Your ');
              show(t.callit, '_callit');
            }
            text(' gives you a brash response after a couple of seconds, which confirms ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' dislike for you:');
          }
          html('<br><br>');
          if (s.willpower >= 40) {
            s.descroll2 -= 1;
          }
          if (s.willpower >= 60) {
            s.descroll2 -= 1;
          }
          if (s.willpower <= 19) {
            s.descroll2 += 1;
          }
          if (s.descroll2 <= 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fuck you! Just leave me alone, okay?</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You ask me that…? After what you’ve done…? Just leave me alone! Asshole.</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I don’t want to talk to you, just let me be, okay?</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Just leave me alone, please! You make me sick… and I don’t want to talk to you!</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Please, I don’t want to talk to you right now, okay?</em>');
          }
          text(' ');
          if (s.descroll2 >= 6) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Please, just leave me alone. I don’t wanna talk to you!</em>');
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              text('You need to increase ');
              show(s.girlnames, '$girlnames');
              text(' Affection if you want your caring words to have any effect on ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text('! ');
            });
          });
          text(' ');
        }
        text('  ');
        if (s.masterlove >= 1 && s.masterlove <= 19) {
          text(' ');
          if (s.descroll === 1) {
            text('Your inquiries for ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' well-being also reveals ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' contempt for you and the reality that you are mostly responsible for ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' current state of mind: ');
          }
          text(' ');
          if (s.descroll === 2) {
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(' gives you a grumpy, ungrateful response to your questions:  ');
          }
          text(' ');
          if (s.descroll === 3) {
            text("Your inquiries are met with disdain. There's an awkward quiet at first before ");
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' responds, and ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(" remarks reinforce that you're the one who's causing the tension between you. ");
          }
          text(' ');
          if (s.descroll === 4) {
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(' responds to your question in a tone that implies you are to blame for ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' mental breakdown:  ');
          }
          html('<br><br>');
          if (s.willpower >= 40) {
            s.descroll2 -= 1;
          }
          if (s.willpower >= 60) {
            s.descroll2 -= 1;
          }
          if (s.willpower <= 19) {
            s.descroll2 += 1;
          }
          if (s.descroll2 <= 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I don’t want to talk to you. Your words mean nothing to me. </em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Just leave me alone, okay? You don’t care how I feel, and I don’t want to talk to you.</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Just… leave me alone. I don’t want to talk to you!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I… I don’t feel so well. But that doesn’t concern you, does it?</em>');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                "I’m not feeling well. But I’ll manage myself. I'm not really… interested in talking to you. </em>",
            );
          }
          text(' ');
          if (
            s.av_wear === 'string' ||
            s.av_wear === 'harness' ||
            s.av_wear === 'lace' ||
            s.av_wear === 'harness2' ||
            s.av_wear === 'hakusan'
          ) {
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
              text('  ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll3 === 1) {
                  text("And… I don’t like wearing this stupid thing. I'm cold.");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("Besides, you're just a dirty ");
                  if (s.masterage >= 40) {
                    text('old creep');
                  } else {
                    text('creep');
                  }
                  text(', asking me to wear this stupid thing.');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text(
                    "And I don’t like having this shit on me all the time. I'm feeling too exposed and uncomfortable.",
                  );
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text("And it's so stupid that I have to wear this thing… Why can't I just put on normal clothes?");
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text(
                    "And I don’t wanna wear this stupid thing. Why won't you let me have some normal clothes instead?",
                  );
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.av_wear === 'naked') {
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
              text('  ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll3 === 1) {
                  text("And it's really not okay forcing me to walk around naked.");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('Besides, it doesn’t make me feel any better when I have to walk around naked like this. Why?');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("And I'm never gonna feel better if you keep forcing me to walk around naked like this. ");
                  if (s.masterage >= 40 && s.age <= 19 && s.willpower >= 15 && t.sex === 0) {
                    text("Come on, please. I know why. You're an old, dirty guy who just wanna drool over my body.");
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text("And you're not helping by forcing me to walk around naked like this.");
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text("And it'll never improve as long as you force me to walk around naked. ");
                  if (s.masterage >= 40 && s.age <= 19) {
                    text('Please, you could be my father. I don’t feel comfortable with this.');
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
        if (s.masterlove >= 20 && s.masterlove <= 49) {
          text(' ');
          if (s.masterlove >= 30) {
            s.descroll2 -= 1;
          }
          text(' ');
          if (s.masterlove >= 40) {
            s.descroll2 -= 1;
          }
          text(' ');
          if (s.masterlove <= 25) {
            s.descroll2 += 1;
          }
          text('  ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          el('em', {}, () => {
            text(' ');
            if (s.girlid === 1) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  "Please, you have to help me. I'm feeling so low right now. I just feel like… vanishing into thin air.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('I don’t think I deserve feeling like this.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I feel so sad… And… I don’t deserve that.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Sometimes, I think I was better off at Prometheus Lake. At least it was pretty.');
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  'I… I don’t really know what to say. I miss working for Mr. Robert. I miss my family. I think about them all the time. I don’t know where they are.',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 2) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  "You're a… somewhat nice guy. But to be honest, I don’t belong here. I need to get out from this fucking city.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "The only thing that could cheer me up right now is 50 miles away, deep inside the hidden valleys of Beryll. I… I'm not a city girl. This place is killing me.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("There's nothing here for me. I feel so low. So fucking… foggy.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('I hate this fucking city. I don’t belong here.');
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  'I fucking hate this shithole. I was better off out in the forests. There, I was happy. And with friends.',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 3) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  "I know I should find peace and comfort in servitude, but… I… I just can't. There's this hole inside me.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "I know my purpose. I know I should serve my master… But I find no joy in it. Not here. Not now. Not with you. I'm so sorry.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("I'm sorry my mood disappoints you, ");
                show(s.callname, '$callname');
                text(", but I can't find a way out from this… dark place I'm in right now.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I'm in a very dark place, ");
                show(s.callname, '$callname');
                text(". I'm sorry if I… if I can't perform better. (Sobbing)");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I don’t know what to say. I'm just empty inside. Far away from… happiness.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 4) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  "I don’t know what it is. I just… I just can't find my place here. In this city. Everything is just dark.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "Everything is so… dark. I'm far away from my home, and there's this black hole inside me. So, no I'm not happy.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "I don’t feel at home here, okay. Ikaanos never was home. And now there's this dark hole inside me that devours my soul.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Everything just feels so… dead. I have no joy left.');
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I feel so lost… I'm empty inside.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 5) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  'I thought getting away from Miss Devious would make my life better but… It still feels the same.',
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "I have no energy left. I'm so sorry. I feel like throwing myself from Crystal bridge right now. ",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "I'm sorry to have disappointed you. I know you paid a big sum for me. But… I have no energy left. No happiness at all.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "I don’t know if this life's better than getting raped by customers all day. I still feel the same. The same emptiness.",
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  "I don’t know if there's much difference between this place and that rape camp you bought me from. I'm still feeling empty inside.",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 6) {
              text(' ');
              if (s.descroll2 <= 1) {
                text("I feel so miserable. There's just emptiness inside me.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I actually don’t even have energy to talk. I'm hurting so bad inside. ");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('I just wanna be with my old friends, okay? Not here. This place makes me feel so miserable.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('I miss my old life. My friends. The Academy. Without them, I have nothing.');
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  'Right now, I feel the same as before. Like I did when I was with those criminals you saved me from. Unhappy.',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 7) {
              text(' ');
              if (s.descroll2 <= 1) {
                text("I'm sorry but I have no energy to do what you demand from me. Not right now.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I just need to rest, okay. I'm feeling so miserable.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'I just have some catching up to do. There are a lot of demons in my head right now. From my earlier life. They… make me so sad.',
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(' ');
                if (s.newsroom >= 1) {
                  text(
                    "I'm grateful for the opportunity to pursue my dreams but… right now, there's only emptiness inside. I feel so low.",
                  );
                } else {
                  text("I'm feeling really low right now. I have dreams but… they are so far away right now.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 >= 5) {
                if (s.newsroom >= 1) {
                  text(
                    "I'm happy that you've built an office for me but there are so many other things that have to work for me to be happy. Right now, there's just darkness inside me.",
                  );
                } else {
                  text('I have dreams. Or had. They feel so far away right now… ');
                }
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 8) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  'Normally, singing makes me happy but not even that would help right now. I feel so low. So spaced out.',
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I'm spaced, okay. Totally. There's nothing inside me that feels happy.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("I've tried everything. Singing… Listening to music. It's just darkness inside me. ");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(' ');
                if (s.analwear >= 25 || s.pussywear >= 25) {
                  text(
                    "I can't feel joy anymore. And I'm feeling so sore down there… There are so many things right now that pull me down.",
                  );
                } else {
                  text("What do you want me to say? I'm hurting, on my inside. I feel so empty.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  'I miss my old life. Sometimes I just wanna run back out in the jungles and take all my clothes off. Ikaanos makes me so unhappy.',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 9) {
              text(' ');
              if (s.descroll2 <= 1) {
                text('Ooh… ');
                if (s.masterage >= 40) {
                  text('Tío');
                } else {
                  text('Hermano');
                }
                text(", I don’t know what to say. I'm not feeling okay.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("What do you want me to say, Hermano? I'm fucking dying here, okay?");
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.willpower >= 15) {
                  text(
                    "Okay, listen. I'm probably unhappy because there's a man here who's not carin' for his girls. Do something about it.",
                  );
                } else {
                  text(
                    "Señor, I… I'm unhappy. Okay? I don’t know what to do about it. I feel like there's darkness inside me.",
                  );
                }
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "There's nothing here in this house that can cheer me up right now. This girl just feels empty inside.",
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I have no muchacha power left. It's all empty.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 10) {
              text(' ');
              if (s.descroll2 <= 1) {
                text('What can I say. My mind is in shambles.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                if (s.analwear >= 25 || s.pussywear >= 25) {
                  text("I'm not feeling okay. My body's been abused, and my mind is completely messed up.");
                } else {
                  text("What can I do? I'm depressed and completely out of energy. There's nothing left.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'Sometimes, my mind returns to that camp. The prison camp. And the guards… And what they did to us.',
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                if (s.analwear >= 25 || s.pussywear >= 25) {
                  text("My body's aching from the sex we had and I also have to deal with this. Depression… Fuck…");
                } else {
                  text("I feel purposeless. There's nothing for me to strive for right now.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I'm far away from okay. It feels like my mind has been hit by a shrapnel grenade.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 11) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(' ');
                if (s.whipmarks >= 20) {
                  text(
                    'I… I don’t feel so well. My ass is still burning from when you whipped me and… Troublesome thoughts haunt me all the time.',
                  );
                } else {
                  text(
                    'I feel so lost. I don’t know what to do with my life. I had a calling, but right now, I don’t feel strong enough to go through with it.',
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I'm completely out of energy. I guess things could be worse but… I'm really depressed.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text(
                    "Well, I'm still very sore… Down there. And I don’t have enough energy to push myself away from all these dark thoughts.",
                  );
                } else {
                  text(
                    "I… I don’t know. I have all these dark thoughts and I can't find my inner strength anymore. I guess things could be worse, but… They're still very bad.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'I don’t really like it here. If you want my honest opinion. Ikaanos brings me down. I need to return to Celior.',
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  'I hate it here. This town, this house. It brings me down. I feel trapped. Just like in that prison before they sold me at the slave auction.',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 12) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(' ');
                if (s.whipmarks >= 20) {
                  text(
                    "You want an honest answer? I'm hurt. My skin burns from your lashes. I feel tired. Sick. But it's okay. It's not that I'm contemplating on Jigaki. ",
                  );
                } else {
                  text(
                    "I feel not so okay, Sir. But no worry about me. Although I'm far from being happy right now. I am like the turning of the seasons.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "I'm in a bad mood right now. It feels like autumn inside me. Like I'm going to sleep. It's very hard to describe. My father, Hiroshi, said that I was like a leaf, driven by the wind.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text('My private parts still hurt after… Well, you know, Sir. That adds badly to an already tired ');
                  show(s.girlname, '$girlname');
                  text('.');
                } else {
                  text('Oh, little ');
                  show(s.girlname, '$girlname');
                  text(' is tired and feeling a bit down right now. I hope things get better soon.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('I have to be honest – I don’t really like it here. I feel like a trapped butterfly.');
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  "I really don’t like it here and I'm feeling low in my spirit. I'm sorry for my honesty. I guess my father's teachings are to blame for that.",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 13) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(' ');
                if (s.whipmarks >= 20) {
                  text("I'm feeling really low. Especially after getting whipped like that… ");
                } else {
                  text("I'm really depressed. Don’t know what it is. And mindfulness doesn’t work. ");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "I… I'm trying to clean my mental state from bad thoughts but… It's hard. I'm having trouble getting to sleep… I'm depressed… Everything is just so… gray.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text("I'm feeling terribly sore… and depressed. I just need some time to recover. Please, Master.");
                } else {
                  text(
                    "I'm not feeling very well. But I'll try to get it sorted out. I don’t want to develop a clinical depression. ",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "I'm… I'm far from okay… Thanks… For asking. Ever since my parents died, I've never felt truly happy. There's so much things I need to process.",
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  "I'm feeling so low… Bad thoughts… I haven’t processed my parent's death properly. I've… Just… Had other stuff to think about.",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 14) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(' ');
                if (s.whipmarks >= 20) {
                  text("I'm really not okay, my butt hurts… My soul hurts… I need help… Some cheering up.");
                } else {
                  text('I feel so low… I don’t know why… Or, maybe we both know why…');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "I have so many dark thoughts right now. I've been with your family for more than half a decade but I've always felt like I… never was enough… (faint sobbing)",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text(
                    "I feel so… sore… All the stuff you've done to me… On top of that, I'm really, really depressed too.",
                  );
                } else {
                  text("I'm feeling really low right now. Okay? I don’t know what to do.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "I'm depressed, okay? Nothing you or your brother did have helped me reaching through to my inner soul. Who is ",
                );
                show(s.girlname, '$girlname');
                text("? I'm wondering that too. Please. I need some time alone.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I think I need some time alone. I'm really depressed… My head hurts… Everything is just… Fuck…");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 99) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(' ');
                if (s.whipmarks >= 20) {
                  text('xx');
                } else {
                  text('xx');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text('xx');
                } else {
                  text('xx');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
              }
              text(' ');
              if (s.descroll2 >= 5) {
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 15) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  " I'm feeling really low, to be honest. I… never expected it to be like this when I asked you to save me. I still like you. Nothing bad about you. ",
                );
                if (s.whipmarks >= 20) {
                  text("Might be my sore ass that's hurting too. From when you… whipped me earlier.");
                } else {
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Dunno what it is. It feels like one of those bad Furry days. Didn’t expect that to happen here.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("I'm really low, Sir. This is how I felt after a really bad day at Furry's.");
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text("You've also fucked me so hard recently. My entire lower body's sore.");
                } else {
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('I think I need some time alone. Okay? I feel really empty inside right now.');
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  "Please, Sir… I'm feeling really low. I'm happy that you saved me and all but… things are not the way I thought they'd be here. Okay. Sorry.",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 16) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  "I… I'm not okay. If you wanna know truth. Don’t think I miss Stokke Hills or anything it's just… I feel rootless.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "You really wanna hear this? I'm far from okay. I thought getting here would make me feel better but… obviously it didn’t. ",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "I'm really depressed, Sir. Feeling so low. It's not that I miss Aimee or anything… It's just… an empty hole inside me.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'I feel so damn terrible. Worse than a really boring day down in Stokke Hills in that damp room of mine.',
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text('I feel I just wanna start crying. Dunno why. A lot of factors I guess.');
              }
              text(' ');
            }
            text(' ');
            if (s.girlid >= 17) {
              text(' ');
              if (t.sex === 0) {
                text(' ');
                if (s.descroll2 <= 1) {
                  text(
                    "I'm not okay. There are just dark thoughts in my mind right now and I don’t know what to do about them.",
                  );
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text("I'm trying… But I can't get away from this black hole inside me.");
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text("It feels like there's a demon inside. I don’t know how to get free.");
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text("There's no joy left. Only darkness.");
                }
                text(' ');
                if (s.descroll2 >= 5) {
                  text('I feel so empty inside. I go to sleep crying.');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll2 <= 1) {
                  text("Hey man, I'm not really okay. Dunno what it is.");
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text(
                    "Hey, brother… I'm trying here. But I can't get away from this black hole that's eating me up from inside. ",
                  );
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text('Thanks for asking but I don’t think I wanna talk about it.');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text("It's not good. If I should be honest. ");
                }
                text(' ');
                if (s.descroll2 >= 5) {
                  text('I feel so empty inside. Fuck. I need a girlfriend. A real girlfriend.');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          if (
            s.av_wear === 'string' ||
            s.av_wear === 'harness' ||
            s.av_wear === 'lace' ||
            s.av_wear === 'harness2' ||
            s.av_wear === 'hakusan'
          ) {
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
              text('  ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll3 === 1) {
                  text("And this… This piece you're asking me to wear… Why? Doesn’t make things better.");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('Besides, forcing me to wear this… this thing just feels so wrong.');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('And it doesn’t get any better when you force me to wear this stupid thing!');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text(
                    "And please, could I take this stupid thing off? I feel like a walking sex toy, and it won't make things better.",
                  );
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text('Eh… And… Wearing this thing for you? Come on, how do you think that makes me feel?');
                }
                text(' ');
              });
              text(' ');
              t.despite = true;
              text(' ');
              s.chance -= 10;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.av_wear === 'naked') {
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
              text('  ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll3 === 1) {
                  text('And besides, asking me to walk around naked like this? Not okay.');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("By the way, it's not helping me at all that I have to walk around naked like this.");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text(
                    'Besides, it doesn’t feel any better when you make me walk around naked like this. Not at all to be honest. ',
                  );
                  if (s.masterage >= 40 && s.age <= 19) {
                    text("You shouldn’t ask that from a young girl like me. You're old enough to be my uncle.");
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  if (s.girlid === 2 && s.willpower >= 40) {
                    text(
                      "And why do you fucking force me to walk around naked like this? We're not living in the jungles. ",
                    );
                  } else {
                    text(
                      "And… And why do you force me walking around naked like this? I don’t enjoy it, and it'll not improve my mood.",
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text(
                    'And why do you want me walking around without my clothes? It doesn’t feel right, and it doesn’t make things better. ',
                  );
                  if (s.masterage >= 40 && s.age <= 19) {
                    text("You're old enough to be my father.");
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
              t.despite = true;
              text(' ');
              s.chance -= 10;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.nightblock >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 <= 3) {
                text(' ');
                if (s.willpower <= 20) {
                  text(
                    "Also… This… This thing I have in my ass. Please. Can't you let me off the hook? It's not very comfortable.",
                  );
                } else {
                  text('Also, this fucking butt plug I have to walk around with. Why?');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 >= 4) {
                if (s.willpower <= 20) {
                  text(
                    "Also, I… I don’t feel very happy about this thing that's inside my ass. Please, can't we just… remove it for now?",
                  );
                } else {
                  text(
                    "Also! I'd be much less depressed if I wasn’t forced to walk around with this butt plug all day. Come on. Seriously? I thought the dark age of slavery was over.",
                  );
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.chance >= 1 && t.sex === 0) {
            html('<br><br>');
            t.charm = true;
            include('Success');
            html('<br><br>');
            if (t.despite === true) {
              text('Despite her "unclothed" predicament, your');
            } else {
              text('Your');
            }
            text(' caring words have an impact on your ');
            show(t.callit, '_callit');
            text('. ');
            if (t.sex === 0) {
              text('Her');
            } else {
              text('His');
            }
            html(' <strong>Happiness (+1)</strong> and <strong>Affection (+1)</strong> toward you have increased! ');
            s.masterlove += 1;
            text(' ');
            s.happiness += 1;
            text(' ');
          }
          text(' ');
          s.event1 = true;
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 50) {
          text(' ');
          if (s.descroll === 1) {
            text('Your sincere friendship allows ');
            if (t.sex === 0) {
              text('the girl');
            } else {
              text('the guy');
            }
            text(' to open up about ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' emotions: ');
          }
          text(' ');
          if (s.descroll === 2) {
            text('Due to the ');
            if (s.masterlove >= 70) {
              text('strong');
            }
            text(' friendship you share with ');
            show(s.girlname, '$girlname');
            text(', ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' decides to tell you about ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' feelings and responds with sincerity: ');
          }
          text(' ');
          if (s.descroll === 3) {
            text('Strengthened by your good relationship with your ');
            show(t.callit, '_callit');
            text(', you can easily persuade ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(" to reveal what's bothering ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(': ');
          }
          text(' ');
          if (s.descroll === 4) {
            text('Your ');
            show(t.callit, '_callit');
            text(" doesn't hold back ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' sentiments when ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' responds, thanks to your friendship: ');
          }
          if (s.masterlove <= 74) {
            s.descroll2 -= 1;
          }
          if (s.masterlove >= 80) {
            s.descroll2 += 1;
          }
          html('<br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.girlid === 1) {
              text(' ');
              if (s.descroll2 <= 1) {
                text('I don’t know what to do with my life. ');
                if (t.status <= 2) {
                  text("I've been a ");
                  show(t.callit, '_callit');
                  text(' for so long. Since I was a child. It makes me sad just thinking about it.');
                }
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "It's like… This big hole inside me that's eating me alive. I feel so low. A long walk along the beaches of Prometheus Lake used to help me feeling better. But we're far away from there right now.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("I'm feeling really down right now. I'm sorry if I've upset you,");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I'm so low right now. I miss the countryside. This city's strangling me.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  "Oh, dear, I don’t know what to say. I know you can make me happy, but there are things inside me I don’t understand. It's so dark.",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 2) {
              text(' ');
              if (s.descroll2 <= 1) {
                text("I fucking hate this city. And I fucking hate my life. I'm just… Nah, I'm nothing.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "I'm so fed up with my life right now. I just wanna get outta here. Go on a two-week expedition somewhere. Gah. I'm so low.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "I don’t think I belong here. There's something in this city that's sucking my life away. Slowly.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "I don’t know what I've done to deserve this. I never killed those guards we attacked. I was just a young girl back then. Gah, I don’t know how to fight these feelings.",
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I'm really low. And sad. Things feel so gray right now.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 3) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  "I don’t know what to do about my life. Is servitude my purpose? I'm sorry, but I'm feeling really, really low. A lot of stuff tormenting my mind right now.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('I have no energy left at all. Just emptiness. I feel like I wanna die.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "Sometimes I wish I was older. Not young and desirable. People would leave me alone. Right now, I wanna be left alone. I'm feeling so depressed.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I'm really depressed right now. I'm sorry. I… I can't get these feelings out of my head.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  "I'm sorry dear, if I've disappointed you with my gloominess. To be honest, I'm feeling depressed right now. There's just darkness inside me. ",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 4) {
              text(' ');
              if (s.descroll2 <= 1) {
                text('I miss New Eden. I miss my family… Everything here just feels so dark.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'Sometimes I just wanna run away. Not from you, but from everything. Right now, my life makes me so empty inside.',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("I have these dark thoughts. And I feel terrible. There's no joy inside me.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I don’t know what it is. It's just dark inside.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("Dear, I don’t know what to say. I'm depressed. I'm feeling nothing inside. No emotions at all.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 5) {
              text(' ');
              if (s.descroll2 <= 1) {
                text("No matter where I end up, there's never any joy for poor Piper. That makes me sad.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "I hate my life and I hate these feelings burrowing inside me. It's like one of Miss Devious' big anal plugs thrusting deeper and deeper into my brain.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "I'm empty inside. Whenever I close my eyes, I see Miss Devious there. Holding a large dildo in her hands. A dildo reserved for my ass. Ooww… I feel so miserable.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "I'm just empty inside. Maybe I lost my true feelings when I was a slave for Miss Devious. So, it's really not your fault. But… Still… ",
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("Dear, I… I don’t know what to say. I'm severely depressed. Life just feels empty.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 6) {
              text(' ');
              if (s.descroll2 <= 1) {
                text("There's nothing to say really. I'm depressed and I wanna be left alone.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("There's only darkness inside me. I'll probably never be able to laugh again.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "What have I done to deserve this? I've never been bad to anyone. But I still have to live like this. Depressed and angry.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I only feel darkness inside. I've lost the ability to feel love and joy. ");
                if (s.avatars >= 2 && t.sectraitpure <= 19) {
                  text('By the way. That bitch ');
                  show(t.secgirlname, '_secgirlname');
                  text(". She's making my life a living hell.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I miss my old life. But it's never coming back. I like you… but I don’t know what's wrong.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 7) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  "Everything shitty that's happened has made me lose my goals. It feels like it doesn’t matter anymore. ",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("It's pitch black. No feelings. Other than darkness.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "I don’t know what I've done to deserve this. In every relationship I end up in, things go straight down the drain.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "I think it's my fault. Everything. Not you. My feelings are so smashed. I felt like this in my earlier relationship too. With that News boss I dated.",
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I love you but there's something we're doing wrong. ");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 8) {
              text(' ');
              if (s.descroll2 <= 1) {
                text("My mind spaces out. All the time. And it's killing me. I feel so low.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I'm… I'm feeling so depressed. Something's not right. I hope you understand that.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "I don’t know what it is. I like you but there's something wrong. Maybe you're not treating me right… Please consider that.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("It's… I don’t know… It's just a black hole inside me that never goes away.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I love you but… If this love's gonna be genuine, something's gotta change.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 9) {
              text(' ');
              if (s.descroll2 <= 1) {
                if (s.willpower >= 10) {
                  text(
                    "Hombre, you and I. We might have had something but right now, you're doing it wrong. A girl shouldn’t have to feel like this, ta bien?",
                  );
                } else {
                  text("I'm just darkness, tío. Nothing can make things right.");
                }
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('I don’t like feeling like this. I just wanna die!');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("This is not okay. A woman shouldn’t have to feel like this. It's just darkness in my head.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('You shouldn’t let your woman feel like this. You have to do something about it.');
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("Hey, cariño, you have to help me. I'm feeling so low right now. Just darkness.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 10) {
              text(' ');
              if (s.descroll2 <= 1) {
                text("My life feels so shattered. It's in a thousand pieces and I can't get it back together again.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('It feels like a dark void inside me. Devouring every last emotion. I feel so… depressed. ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "I would consider myself clinically depressed. I don’t know what to do about it. It's just empty inside.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("It's dark. I have to admit that. Dark, depressing, and sorrowful. I'm far away from okay.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I like you very much but… I'm on my own… I have to solve this myself.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 11) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  " I feel so terrible… Everything feels so pointless. I've lost my cause. My energy. Please, I need to get it back…",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "I feel so low. You're my only hope of getting my spirits back. That's why the forces sent me to you.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text(
                    "Oh… All this fucking… I feel so sore… And so low… I'm depressed… I just think I need to be left alone.",
                  );
                } else {
                  text("I'm not feeling good right now, okay? I'm really depressed.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("My cause, my spirits… My energy. It's all gone. I'm empty inside.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  "Oh, honey, I feel so depressed… I don’t know what to do. The calling… The fucking Mastersphere… They've won. What am I doing? (sobbing)",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 12) {
              text('  ');
              if (s.descroll2 <= 1) {
                text(' ');
                if (s.whipmarks >= 20) {
                  text(
                    "You want me to be honest? I'm still very sore from all the whipping I've received. And I'm feeling really sad. Not even poems seem to help right now.",
                  );
                } else {
                  text(
                    "I am very depressed. I've tried everything. Poems, meditation, thinking about my father. Nothing helps.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "I'm really sad. It doesn’t even help if I meditate on my departed mother. Maybe she is dead after all…. (Faint sobbing). ",
                );
                if (s.avatars >= 2 && t.sectraitpure <= 19) {
                  text('And… And that… bitch ');
                  show(t.secgirlname, '_secgirlname');
                  text(". She's really evil, making my life an even worse hell.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text("I feel terrible. I've been raped, and… And I'm really sore. ");
                } else {
                  text("I'm very, very depressed, Sir. Sorry for my frankness. It doesn’t help meditating.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'Not even a long meditation could pull me out from this miserable state. I don’t know what to do.',
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  "I've been trying everything, Sir, but I cannot shake this feeling of… of depression that's hanging over me. Like a wet, Raikan carpet.",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 13) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(' ');
                if (s.whipmarks >= 20) {
                  text('My ass hurts… My mind is shattered… I don’t know what to do with myself.');
                } else {
                  text("I haven’t had time to process my… my unfortunate fate… Now it's coming back. With full force.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "Aww, fuck… I don’t… I feel severely depressed. I'll try to mix some herbs later that might make me better. But… I have no energy right now.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text(
                    "I've been abused… Mentally tormented… Mostly by my own, inner darkness. So… That's how I feel. Completely shattered.",
                  );
                } else {
                  text('I have so much to process. I… feel really low at the moment. Sorry for that, ');
                  show(s.callname, '$callname');
                  text('.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "I'm terribly sad… Depressed even. I know I could brew some herbs to pull me away from the worst dark thoughts but… I just don’t have the energy.",
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  'I have no energy left. My serotonin levels are at an all-time low right now. I… I just need enough time for my brain to recover. Okay?',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 14) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(' ');
                if (s.whipmarks >= 20) {
                  text('My butt hurts, my mind hurts… I don’t know what to say, really… Feeling awful…');
                } else {
                  text("I'm so low right now. I don’t know what to do. I think I need… Help…");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'I feel so depressed, okay… I don’t know what to do about my life. I made your brother angry somehow. Why else did he want to sell me? ',
                );
                if (s.broway >= 30) {
                  text('He tormented me for so long. I tried to be his obedient little girl… I really did.');
                }
                text(' (faint sobbing)');
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text('I feel raped, abused… Sore… And my head hurts… My emotions are in shambles.');
                } else {
                  text("I feel so low… Really, really low. Everything I do is… just… wrong. I'm a complete failure. ");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "What can I say? I'm… I'm trapped inside a deep well. I guess my soul is still out there in Marston Swamps. Slowly rotting away.",
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("Oh, dear… I don’t know what to say. I need to be cheered up. I'm feeling awful. ");
                if (s.broway >= 30) {
                  text(
                    "But know that you're a much better Master you’re your brother. I guess his torture still lingers inside my head somehow.",
                  );
                }
              }
              text(' ');
            }
            text(' ');
            if (s.girlid >= 15) {
              text(' ');
              if (s.descroll2 <= 1) {
                text("Hey, I don’t know what to say. I'm severely depressed. Just empty inside.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "I'm thinking very dark thoughts. About taking my own life. About why I'm feeling like this. Just darkness. ",
                );
                if (s.girlid === 16) {
                  text("Maybe if Aimee… No, neer mind. She can't help.");
                }
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "I can't get my head straight. I wish… I wish I was somewhere else. Far away. Now I'm stuck here. ",
                );
                if (s.girlid === 16) {
                  text("But I don’t wanna go back to Aimee, okay. Don’t tell her about how I'm feeling.");
                }
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Poor, little ');
                show(s.girlname, '$girlname');
                text("… I'm just a sad girl who's not getting any help. Feeling moody and depressed.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text('I don’t think I deserve this. What have I done? But here I am. Depressed and tired.');
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 99) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(' ');
                if (s.whipmarks >= 20) {
                  text('xx');
                } else {
                  text('xx');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text('xx');
                } else {
                  text('xx');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
              }
              text(' ');
              if (s.descroll2 >= 5) {
              }
              text(' ');
            }
            text(' ');
          });
          text('  ');
          if (
            s.av_wear === 'string' ||
            s.av_wear === 'harness' ||
            s.av_wear === 'lace' ||
            s.av_wear === 'harness2' ||
            s.av_wear === 'hakusan'
          ) {
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 && s.masterlove <= 74) {
              text('  ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll3 === 1) {
                  if (s.girlid === 1 && s.stable <= 0 && s.descroll2 === 5) {
                    text(
                      "By the way, Mr. Robert never forced me to wear… outfits like these. Come on, please, can't I just wear normal clothes instead?",
                    );
                  } else {
                    text(' Wearing this stupid thing doesn’t make things better.');
                  }
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('Besides, forcing me to wear this thing just feels so wrong.');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('And it doesn’t get any better when you force me to wear this stupid thing!');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text(
                    " It would be really kind of you if I could get out of this thing you asked me to wear… I'm cold.",
                  );
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text(
                    " And I really don’t like wearing this… revealing thing on me. Please, can't I just dress in normal clothes?",
                  );
                }
                text(' ');
              });
              text(' ');
              t.despite = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.av_wear === 'naked') {
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 && s.masterlove <= 69) {
              text('  ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Having to walk around naked doesn’t help things either. Just so you know.');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text(' ');
                  if (s.girlid === 3) {
                    text(
                      "And… We both know that I'm used to sexual slavery, but that doesn’t mean I like walking around naked all day. I will not improve my mood.",
                    );
                  } else {
                    text(
                      "And things will have a hard time improving when you force me to walk around naked like this. I'm freezing.",
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("And it's not pleasant walkin' around naked like this. I hope you can understand that.");
                  if (s.masterage >= 40 && s.age <= 19 && s.masterlove <= 69) {
                    text("I don’t like exposing myself in front of you. I mean, you're old enough to be my father.");
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text(' ');
                  if (s.girlid === 5) {
                    text(
                      "And making me walk around naked like this? I might as well return to Miss Devious. There's no difference.",
                    );
                  } else {
                    text(
                      "And I'm sorry but… I don’t like walking around naked all day. I hope that you can understand that.",
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 5) {
                  if (s.masterage >= 40 && s.age <= 19 && s.masterlove <= 69) {
                    text(
                      'And… Having an old man forcing me to walk around naked is not very helpful either, to be honest. ',
                    );
                  } else {
                    text(
                      "And I have to say this, I'm not comfortable walking around naked all day. I hope that you understand that.",
                    );
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
              t.despite = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.nightblock >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 <= 3) {
                text(' ');
                if (s.willpower <= 20) {
                  text('And please, ');
                  show(s.callname, '$callname');
                  text(". I can't stand having this butt plug inside me. I beg you… Remove it.");
                } else {
                  text("Also, this fucking toy you force me to wear? Not cool. I can't feel my ass anymore.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 >= 4) {
                if (s.willpower <= 20) {
                  text(
                    'And I… I might feel a bit better if you could just… remove this awful thing from my ass. I beg you.',
                  );
                } else {
                  text("And removing the stupid thing you've put in my ass would not make things worse!");
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.chance >= 1) {
            html('<br><br>');
            t.charm = true;
            include('Success');
            html('<br><br>');
            if (t.despite === true) {
              text("Despite her Master's choice of apparel for her, your");
            } else {
              text('Your');
            }
            text(' caring words have an impact on ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' which has increased ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(' <strong>Affection (+1)</strong> toward you! ');
            s.masterlove += 1;
            text(' ');
          }
          text(' ');
          s.event1 = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.happiness >= 20 && s.happiness <= 34) {
      text(" You've seen that ");
      show(s.girlname, '$girlname');
      text(' is far from being happy. ');
      if (t.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      text(' manages to get through ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' everyday routines without suffering any serious consequences but ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' acts are devoid of genuine effort and spirit.   <br><div class="tex10px"><br></div>');
      if (s.hunger <= 4) {
        text(' ');
        el('em', {}, () => {
          show(s.girlname, '$girlname');
          text(' is also really hungry, which has a negative impact on ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' mood! ');
        });
        html('<br><div class="tex10px"><br></div>');
      }
      text(' ');
      if (s.willpower <= 4) {
        text(' ');
        if (s.descroll === 1) {
          text('Despite ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' obvious hardship, your ');
          show(t.callit, '_callit');
          text(' offers you the exact response you want to hear: ');
        }
        text(' ');
        if (s.descroll === 2) {
          if (s.age <= 19) {
            text('The teenager');
          } else {
            text('Your ');
            show(t.callit, '_callit');
          }
          text(', taking care not to enrage you, responds with a respectful tone, confirming that ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' understands ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' place: ');
        }
        text(' ');
        if (s.descroll === 3) {
          if (t.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          text(' moodiness is not apparent in her response, however, which is full of respect and obedience: ');
        }
        text(' ');
        if (s.descroll === 4) {
          text('The obedient ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(" gives you the exact response you'd expect, however: ");
        }
        html('<br><br>');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I’m… I’m happy with what I have, ');
            show(s.callname, '$callname');
            text('. There’s nothing to complain about.');
          });
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('All the hardship I have to endure, I endure for my master’s sake. I… I am happy to be your ');
            show(t.callit, '_callit');
            text('.');
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Your ');
            show(t.callit, '_callit');
            text(' is very… happy to be a part of your household, ');
            show(s.callname, '$callname');
            text('. There is nothing more to say.');
          });
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I have nothing to say. I am… I am happy.</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text("Whatever hardship you inflict on me, I am sure that I am deserving of it. I'm happy to be your... ");
            show(t.callit, '_callit');
            text('... ');
            show(s.callname, '$callname');
            text('. ');
          });
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 5) {
        text(' ');
        if (s.masterlove <= 0) {
          text(' ');
          if (s.descroll === 1) {
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(' is repulsed by the situation and clearly despises ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' ');
            show(t.callyou, '_callyou');
            text(', reluctant to speak anything but a tirade of scolding words: ');
          }
          text(' ');
          if (s.descroll === 2) {
            show(s.girlnames, '$girlnames');
            text(' connection with ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' ');
            show(t.callyou, '_callyou');
            text(' has been significantly harmed as a result of your previous treatment of ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(', prompting ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' to say the following words of contempt and hatred: ');
          }
          text(' ');
          if (s.descroll === 3) {
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(
              " responds with a venomous silence. It's clear that your shattered relationship makes it impossible for you to approach ",
            );
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' right now. ');
          }
          text(' ');
          if (s.descroll === 4) {
            text('Your question doesn’t receive a response. Based on ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(" silent look, it's evident that your ");
            show(t.callit, '_callit');
            text(' despises you.  ');
          }
          text(' ');
          if (s.descroll <= 2) {
            html('<br><br>');
            if (s.willpower >= 40) {
              s.descroll2 -= 1;
            }
            if (s.willpower >= 60) {
              s.descroll2 -= 1;
            }
            if (s.willpower <= 19) {
              s.descroll2 += 1;
            }
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Fuck you. I don’t want your disgusting words prodding my brain right now. Get lost!</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('What the hell do you think? They way you’ve been treating me? Get out of my face! ');
                if (s.girlid === 1 || s.girlid === 11) {
                  text('We used to kill idiots like you out in the jungles!');
                }
              });
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>(Sigh) Can’t you just leave me alone? I don’t want to fucking talk to you right now!</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'Please, just leave me alone, okay? I don’t believe that you really care about me. The way you’ve used me so far… It’s… I don’t have words for it.</em>',
              );
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I… I don’t feel like talking right now. It’s strange that you even try to care about me… Considering what you’ve done!</em>',
              );
            }
            text(' ');
            if (
              s.av_wear === 'string' ||
              s.av_wear === 'harness' ||
              s.av_wear === 'lace' ||
              s.av_wear === 'harness2' ||
              s.av_wear === 'hakusan'
            ) {
              text(' ');
              if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
                text('  ');
                el('em', {}, () => {
                  text(' ');
                  if (s.descroll3 === 1) {
                    text('And this… This ');
                    if (s.willpower >= 40) {
                      text('fucking');
                    }
                    text(" garment you're asking me to wear… Why? It doesn’t make things better.");
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    if (s.willpower >= 25) {
                      text("Besides, forcing me to wear this stupid thing just confirms that you're a major asshole.");
                    } else {
                      text('And wearing this stupid thing doesn’t make things better.');
                    }
                  }
                  text(' ');
                  if (s.descroll3 >= 3) {
                    text('Besides, it doesn’t get any better by forcing me to wear this stupid thing. ');
                    if (s.age <= 19 && s.masterage >= 40 && s.willpower >= 20) {
                      text(" It's not right that an old man should dress up his teenage servant like this!");
                    }
                  }
                  text(' ');
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.av_wear === 'naked') {
              text(' ');
              if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
                text('  ');
                el('em', {}, () => {
                  text(' ');
                  if (s.descroll3 === 1) {
                    text("And you're not helping by asking me to walk around naked.");
                  }
                  text(' ');
                  if (s.descroll3 === 2) {
                    text('Besides, asking me to walk around naked like this? Hah, just… sick…');
                  }
                  text(' ');
                  if (s.descroll3 === 3) {
                    text('By the way, it doesn’t help with anything that I have to walk around naked all day. ');
                    if (s.masterage >= 40 && s.age <= 19) {
                      text("You're drooling over me all the time. Come on, you're old enough to be my father.");
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.descroll3 === 4) {
                    text(
                      "Besides, it's really stupid that you force me to walk around naked like this. For what purpose?",
                    );
                  }
                  text(' ');
                  if (s.descroll3 === 5) {
                    text(
                      'Besides, it doesn’t help making things better when you force me to walk around naked like this. ',
                    );
                    if (s.masterage >= 40 && s.age <= 19) {
                      text('A man your age should get someone older to drool over.');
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
        text(' ');
        if (s.masterlove >= 1 && s.masterlove <= 19) {
          text(' ');
          if (s.descroll === 1) {
            text('The obviously fractured relationship leaves you with very few options for reaching your ');
            show(t.callit, '_callit');
            text('. Except for a few mumbled, inaudible remarks, ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(" doesn't respond to your question. ");
          }
          text(' ');
          if (s.descroll === 2) {
            text("It's impossible to get thru to your ");
            show(t.callit, '_callit');
            text(' right now due to the general lack of trust. ');
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(' responds with a shrug and a few inaudible phrases before moving ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' gaze away from you.  ');
          }
          text(' ');
          if (s.descroll === 3) {
            text("Because you don't really have any sort of relationship worth mentioning with ");
            show(s.girlname, '$girlname');
            text(" right now, it's hard to obtain an honest response or anything remotely understandable about ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' current state of mind. ');
          }
          text(' ');
          if (s.descroll === 4) {
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(
              " responds to your question with a few mumbled words that are devoid of sincerity and empathy. It's clear that your strained relationship makes talking about feelings and other personal matters impossible right now. ",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 20 && s.masterlove <= 49) {
          text(' ');
          if (s.descroll === 1) {
            text(' Your ');
            show(t.callit, '_callit');
            text(' seems apprehensive about discussing personal topics, but your persistence wins ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' over, and you get at least a brief response to your question:  ');
          }
          text(' ');
          if (s.descroll === 2) {
            text('Your ');
            show(t.callit, '_callit');
            text(' turns toward you and utters:');
          }
          text(' ');
          if (s.descroll === 3) {
            if (s.age <= 19) {
              text('The teenager');
            } else {
              text('Your ');
              show(t.callit, '_callit');
            }
            text(' pauses what ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' is doing as you approach ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' with your question.');
          }
          text(' ');
          if (s.descroll === 4) {
            if (t.sex === 0) {
              text('The girl');
            } else {
              text('The guy');
            }
            text(' sighs, clearly not in the mood to talk about such things right now. ');
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(' eventually responds to your question, however: ');
          }
          html('<br><br>');
          if (s.willpower >= 40) {
            s.descroll2 += 1;
          }
          if (s.willpower >= 70) {
            s.descroll2 += 1;
          }
          if (s.willpower <= 29) {
            s.descroll2 -= 1;
          }
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          el('em', {}, () => {
            text(' ');
            if (s.girlid === 1) {
              text(' ');
              if (s.descroll2 <= 1) {
                text('I guess things could be better. I don’t know… But… They could also be worse.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('I feel a bit lost… I don’t know why… ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("I feel a bit sick. Maybe my period's coming. Oh, wait. You make me eat those pills… Never mind.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "Something's not right. I don’t know what it is though. I just need to clear my head. Go for a walk or something.",
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I guess things could be better. There's no happiness in my life right now.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 2) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  "I'm so sick of everything. Really. Come on. What kind of life is this? Living like a simple servant. ",
                );
                if (s.masterage >= 40 && s.pussywear >= 15) {
                  text('A servant to an old dude who likes to fuck teens. No offence.');
                }
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("Nah, it's far from okay. ");
                if (s.avatars >= 2 && s.avIn_scarefactor >= 4 && s.avIn_happiness <= 19) {
                  text("And I'm not that happy about how you're treating ");
                  show(s.avIn_girlname, '$avIn_girlname');
                  text(". She's really depressed.");
                } else {
                  text("I'm not sure what it is but you're probably doing something wrong.");
                }
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "If you can't see what it is, we'll not make any progress here, okay. I'm not happy. That's a fact.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I don't enjoy living here. I'll tell you the truth. That's the simplest way to explain it. ");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text('I don’t know… Things could be worse. But they could be a lot better too. Think about that.');
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 3) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  "I'm glad I've not ended up someplace worse, but there is room for improvements here too. So many smaller things.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I'm a bit low today. Don’t know why.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("Thanks for asking, but… don’t worry. I'll do my chores. I'm just a little low.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "I'll still do my duties, if that's what you're worried about. I'm just feeling a little off today.",
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text('You don’t have to worry, ');
                show(s.callname, '$callname');
                text(". I'll still be dutiful, even if I'm feeling like this.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 4) {
              text(' ');
              if (s.descroll2 <= 1) {
                text("Things could be much better. But lately, I've gotten used to feeling like this. ");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I'm feeling down today. Everything just feels so gray.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("I don't know why I'm feeling like this. But I'll probably be okay.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I'm having a bad day today. It's something you'll have to get used to. ");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  "Really, I'm at a loss for words. Today I'm having a bad day. Things aren't looking so hot right now. ",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 5) {
              text(' ');
              if (s.descroll2 <= 1) {
                text("I'm getting by. You don’t have to worry. Things could be worse.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I'm used to much worse than this. But still, things could be better.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'I guess… I guess I should be happy that I don’t have five old men standing in line to inspect my anal cavity. But I have to admit, things are not very good right now.',
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I'll manage. Don’t worry. But you might notice that I'm feeling down today.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  'Things could be better. I haven’t had time to think things through. Honestly, I don’t know what it is. ',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 6) {
              text(' ');
              if (s.descroll2 <= 1) {
                text("I'll try to pull through today. But it'll be hard. Sorry…");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "I'm feeling a bit down today. I'm thinking about my old life a lot. But I don’t think it's because of that.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("Thanks for asking, but I don’t wanna talk about it. I'm just down, okay…");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("It's been a tough couple of days. I don’t feel very well.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I've had a tough time. Both here and before I came to you. Right now, I don’t know what it is.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 7) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  "I don’t know what to say… I'm feeling down today. I think I'm having my period. Oh, wait. That's impossible after you gave me that pill. ",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I'm feeling a bit down today.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "It's better living here instead of being hassled by four brutes from the Docks. But still, I'm not really okay. ",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I'm a bit off today. I guess you've noticed.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("Alright, I understand why you're asking. Things are not okay, and I think you understand why. ");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 8) {
              text(' ');
              if (s.descroll2 <= 1) {
                text("I'll probably feel better tomorrow. Today is really not a good day.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "I'm not sure I'm comfortable talking about it, but hey, things could be worse. Between the two of us. ",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("You're kind to ask, but I'm not sure what's making me feel this way. ");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I'm sorry if I've spoiled the mood here with my spacing out and stuff. But… It is what it is.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I'm sorry. I don’t know why I'm feeling like this. ");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 9) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  "Okay, I guess it's just one of those days when this chick wants to be left alone. I'm not feeling well. ",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I'm not feeling well. Okay.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("So you can tell that I'm not doing well. Well, good for you, hombre. ");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("Are you serious? I think you saw this coming. I'm not okay.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("No, I'm not feeling okay.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 10) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  "It's probably just my head spinning too much. But I don’t know. It's hard to… get things straight sometimes.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I'm a bit depressed, yes. I'm not gonna kill myself, but things could be much better than this.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("I'm used to much worse… But I thought things were about to change once I came here.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "I was hoping things would change once I came here. But I'm… I'm gonna have to get used feeling like this I guess. ",
                );
                if (s.masterlove >= 20) {
                  text('Not that living here is worse than that prison camp…');
                }
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text('I guess feeling good is not something you should get used to. Today is not a good day.');
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 11) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(' ');
                if (s.whipmarks >= 20) {
                  text(
                    "I'm not really happy, no… And I don’t know if it's because I'm still feeling the lashes from when you whipped me… Does that answer your question? ",
                  );
                  if (s.willpower >= 25) {
                    text(" Haha… You're a Spheremaster's pet. ");
                  }
                } else {
                  text(
                    "I've gotten used to not being happy all the time. Spending six months alone in a prison cell on the Mastersphere did its trick.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('I don’t know what to say. No, I guess things could be better.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text(
                    "Are you feeling sorry for fucking me too hard? Yeah, I can still feel it, okay? And no, I'm not very happy about other stuff either.",
                  );
                } else {
                  text('I feel a bit low. But a great training session could probably improve things.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I really feel like doing a workout session right now. That'd improve this low mood I'm feeling.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  "Shit, what is there to be happy about? The Mastersphere keeps on raping the population of Ikaanos and there's no end in sight.",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 12) {
              text(' ');
              if (s.descroll2 <= 1) {
                text("I've been doing some mediation. Made me feeling a bit better, but I'm still far away from good.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'I shouldn’t complain. Many slaves are far worse off than me. But I would be lying to you, Master, if I said I was happy.',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text("Considering my body's been ravaged, I'm feeling a bit off. The pain is very unpleasant.");
                } else {
                  text(
                    "I did feel okay after my morning mediation, but right now, things are not that good. But I'll manage. Don’t worry about me.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "I'm far from happy, but I manage myself, Sir. My father taught me ways to deal with bad thoughts.",
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I don’t know what to say. I'm not feeling okay. I guess we both know why.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 13) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(' ');
                if (s.whipmarks >= 20) {
                  text(
                    "I guess I'm almost okay. Still feeling sore on my ass. Don’t think the… whipping was all that… necessary, but… I'm happy that you… didn’t kill me. ",
                  );
                } else {
                  text("I'm a bit low but I'll manage. Nothing compared to what I've been through before coming here.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I'm fine. Not… that I'm feeling overly-happy but… I'll manage.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text(
                    "Well, besides the soreness between my legs, things are… almost okay. I'm a bit low but I'll manage.",
                  );
                } else {
                  text(
                    "Well, far from okay. But trust me, I've been through worse. And I've seen worse. Raana is a shitty world.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'I don’t feel like shit, so I guess I should consider myself as "okay". Right. I am a slave after all.',
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  "I acknowledge that a sex slave shouldn’t feel okay all the time. So… I'm perfectly fine with how things are (fake smile).",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 14) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(' ');
                if (s.whipmarks >= 20) {
                  text("I'm feeling a bit low… Must be all the lashes on my butt…");
                } else {
                  text("I'm not really… Happy with my life but… I guess I'll survive. Somehow.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                if (s.broway >= 20) {
                  text(
                    "I… I guess it's normal. How I'm feeling. I've never been truly happy in this household before. It's just how it is.",
                  );
                } else {
                  text(
                    "I'm feeling a bit… low. I lived such a happy life here before your brother changed, and… I guess I expect you to be as good as he was. Which is wrong of me. I'm sorry for that.",
                  );
                }
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text(
                    "I… I'm hurting, from all the sexual abuse… And… On top of that, I'm feeling a bit depressed. It'll clear, ",
                  );
                  show(s.callname, '$callname');
                  text('. I hope so…');
                } else {
                  text("I'm far from fine. But I'm in no danger of losing it. Okay. Don’t worry.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I think I need some time for myself today. I'm far from happy.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text("I'm really not feeling well. Might be the flu or something. I think I need to rest.");
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 15) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(" Feeling a bit low today… Dunno why. Lots of memories from Furry's maybe. ");
                if (s.whipmarks >= 20) {
                  text('Having a sore ass from all that whipping doesn’t help either.');
                } else {
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("Not my best of days, Sir. Sorry. I'll be back to normal soon. I hope.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text(
                    "Well, I… I guess I'm a bit grumpy because my body's feeling really sore. After all that fucking we've done. Sorry.",
                  );
                } else {
                  text("I don’t know why but I'm having a bad day right now. Sorry, I'll try to disguise it.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "I… I just have one of those days, okay. Lots of memories flashing by. Didn’t sleep very well. My mind keeps wandering back to my brother. I really would like to know if he's okay.",
                );
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text(
                  "Yeah, sorry for being low today. I'm still grateful for everything you've done. I… I like you. It's not that I'm ungrateful or anything. ",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 16) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(
                  " Ehm… It's not my best day, Sir. No. I don’t miss Aimee or anything, it's just that I wanna do stuff all the time and not get bored. ",
                );
                if (s.whipmarks >= 20) {
                  text(
                    "Of course, my ass is hurting since you… whipped me so… I can't do anything that involves walking over 500 feet from this building.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("It's not my day today. Damn. I just wanna scream! I'm so bored.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text(
                    "I don’t think I… Eh, never mind. At least I'm well-fucked, right? You like taking advantage of me? (angry stare)",
                  );
                } else {
                  text(
                    "I've felt better. This feels just like a normal, boring day together with Aimee. It's what I tried to escape from!",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 >= 4) {
                text(
                  "Another day. Another boring drab. Yeah. Why don’t we do something? And I'm not talking about sex. I mean… go out on adventures!",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.girlid === 99) {
              text(' ');
              if (s.descroll2 <= 1) {
                text(' ');
                if (s.whipmarks >= 20) {
                  text('xx');
                } else {
                  text('xx');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
              }
              text(' ');
              if (s.descroll2 === 3) {
                if (s.pussywear >= 50 || s.analwear >= 50) {
                  text('xx');
                } else {
                  text('xx');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
              }
              text(' ');
              if (s.descroll2 >= 5) {
              }
              text(' ');
            }
            text(' ');
            if (s.girlid >= 17) {
              text(' ');
              if (s.descroll2 <= 1) {
                text('Things could be better, I guess. I don’t know what it is. ');
                if (s.girlid === 17) {
                  text('Maybe I miss my old house.');
                }
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I'm having a bad day. A really bad day.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("This is just… a bad, horrible day that'll never end.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I just hope this day ends soon. I'm feeling so low.");
              }
              text(' ');
              if (s.descroll2 >= 5) {
                text('I just wanna disappear… Get away from all this.');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          if (
            s.av_wear === 'string' ||
            s.av_wear === 'harness' ||
            s.av_wear === 'lace' ||
            s.av_wear === 'harness2' ||
            s.av_wear === 'hakusan'
          ) {
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 && s.girlid !== 16) {
              text('  ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll3 === 1) {
                  text("Maybe it's because I have to wear this stupid thing. I feel so… exposed. ");
                  if (s.av_wear === 'hakusan') {
                    text(
                      "I know it's a very special and expensive dress, but I don't think I'm the right girl for it.",
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text("Maybe it's because I have to wear this thing… I don’t like it. It feels so… revealing.");
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('And it doesn’t get any better when you force me to wear this stupid thing!');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text("Maybe it's because I'm forced to walk around in this… revealing garment. I don’t like it.");
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text(
                    "Maybe it's because I have to walk around in this… thing you told me to put on. I don’t like it at all.",
                  );
                }
                text(' ');
              });
              text(' ');
              t.despite = true;
              text(' ');
              s.chance -= 10;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.av_wear === 'naked') {
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 && s.girlid !== 16) {
              text('  ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll3 === 1) {
                  text("Maybe it's because you force me to walk around naked. I'm not comfortable with that.");
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text(
                    'By the way, you should reconsider something. That I don’t like to walk around naked like this. It makes me uncomfortable.',
                  );
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("Maybe it's because I have to walk around without clothes. It's uncomfortable. ");
                  if (s.masterage >= 40 && s.age <= 19) {
                    text("You're so much older than me and that makes it even more wrong.");
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text(
                    "And things are not gonna get better if you keep forcing me to walk around naked like this. It's really uncomfortable. ",
                  );
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text("By the way, you're not helping me by forcing me to walk around with no clothes on. ");
                  if (s.masterage >= 40 && s.age <= 19) {
                    text("It's really cold… And you're old enough to be my father.");
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
              t.despite = true;
              text(' ');
              s.chance -= 10;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.nightblock >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 <= 3) {
                text("Also, this thing I have up my ass? It's a serious mood killer.");
              }
              text(' ');
              if (s.descroll3 >= 4) {
                text(
                  'And, ehm… Removing this awful… thing you forced up my ass earlier. That would probably make stuff less worse.',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.chance >= 1) {
            html('<br><div class="tex10px"><br></div>');
            t.charm = true;
            include('Success');
            html('<br><div class="tex10px"><br></div>');
            el('strong', {}, () => {
              if (t.despite === true) {
                text('Despite ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' lack of clothes, your');
              } else {
                text('Your');
              }
              text(' caring words positively affect your ');
              show(t.callit, '_callit');
              text(' and make ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' a little less unhappy (+1).');
            });
            text(' ');
            if (s.happiness <= 33) {
              s.happiness += 1;
            }
            text(' ');
          }
          text(' ');
          s.event1 = true;
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 50) {
          text(' ');
          if (s.descroll === 1) {
            text("In light of the positive relationship you've built with ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(', ');
            if (t.sex === 0) {
              text('the girl');
            } else {
              text('the guy');
            }
            text(' gives you an honest response: ');
          }
          text(' ');
          if (s.descroll === 2) {
            text(' Your ');
            show(t.callit, '_callit');
            text(' has no trouble responding honestly:  ');
          }
          text(' ');
          if (s.descroll === 3) {
            text(' Because you and ');
            show(s.girlname, '$girlname');
            text(' have a rather good relationship, ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' responds with sincerity:  ');
          }
          text(' ');
          if (s.descroll === 4) {
            text('Because of your solid and healthy friendship, ');
            show(s.girlname, '$girlname');
            text(' responds to your question with sincere words: ');
          }
          html('<br><br>');
          if (s.descroll2 === 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                "I’m not really okay to be honest. I don’t know what it is. I'd really appreciate if we did something together.</em>",
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'I’ve been so down lately, I think I’m getting depressed. I can’t figure out how to get away from it…</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                "I don’t feel so good… I’ve had trouble sleeping and my mind is always somewhere else. I've tried living in the present moment but I… I just can't get my head straight.</em>",
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'I’m having a hard time focusing, and my mind is just a mess, with a lot of… strange thoughts that never leave me alone.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Thanks for caring about me… I’m not that happy to be honest. I’m feeling so down and don’t know how to get away from my own thoughts. Could we do something fun together? An activity?</em>',
            );
          }
          text(' ');
          if (s.nightblock >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 <= 3) {
                text("And, by the way. This thing I have up my ass? It's a serious mood killer.");
              }
              text(' ');
              if (s.descroll3 >= 4) {
                text(
                  'By the way, Sir, ehm… Removing this awful… thing you forced up my ass earlier. That would be of considerable help.',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.chance >= 1) {
            html('<br><br>');
            t.charm = true;
            include('Success');
            html('<br><br>Your kind remarks have had a noticeable impact on ');
            if (t.sex === 0) {
              text('the girl');
            } else {
              text('the guy');
            }
            text('.  ');
            if (s.happiness <= 33) {
              s.happiness += 2;
              html('<br><br>');
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              html(' <strong>Happiness (+2)</strong> has increased!');
            }
            text(' ');
          }
          text(' ');
          s.event1 = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.happiness >= 35 && s.happiness <= 59) {
      text(' ');
      if (t.status <= 3) {
        text(' ');
        show(s.girlname, '$girlname');
        text(' appears to be in a healthy mental state, feeling neither depressed nor too enthusiastic. ');
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(' goes about ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' daily routines without incident and exhibits no symptoms of breakdown or melancholy.  ');
      }
      text(' ');
      if (t.status === 4 || t.status === 5) {
        text(' Your ');
        show(t.callit, '_callit');
        text(' appears to have a relatively normal mind state, looking neither depressed or overly enthusiastic. ');
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(
          ' appears just like your typical gun-for-hire, knowing that death and sorrows are just one gunshot away. ',
        );
      }
      text(' ');
      if (t.status >= 6) {
        text(' Your ');
        show(t.callit, '_callit');
        text(' appears to be relatively content with ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(" life's situation right now.  ");
      }
      text(' ');
      if (s.masterlove >= 50 && t.status <= 3) {
        html('<br><br>');
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(' is fortunate to have a master who is so concerned about ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' well-being. ');
      }
      html('<br><br>');
      if (s.masterlove >= 16 && s.scarefactor <= 1) {
        text(' ');
        if (s.girlid !== 5) {
          text(' ');
          t.normalsay = true;
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(': ');
          });
          el('em', {}, () => {
            text(' ');
            include('SlaveSay');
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
            if (s.descroll2 === 1) {
              text(
                "I like it here. I guess. It's better than standing with a butt-plug lodged inside my ass all day. ",
              );
              if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 45) {
                text(
                  "That's not a very bad feeling, though, but it must be a real man that forces it inside me. Not some selfish bastard from Whitehaven.",
                );
              }
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                "I've never really lived in a normal household as an adult. I've been a slave for over eight years. But I guess… This is a good place to stay at.",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("There's nothing to complain about. I'm happy to be your slave.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I have nothing to say really. Things are good here. ');
              if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
                text('Compared to what Miss Devious did to me when I wasn’t behaving properly.');
              }
            }
            text(' ');
            if (s.descroll2 === 5) {
              if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 50) {
                text("I like it here. Serving you, with my body. In every possible way. You've taught me so much, ");
                show(s.callname, '$callname');
                text('.');
              } else {
                text('I like it here, ');
                show(s.callname, '$callname');
                text(". I have nothing to complain about. You're better than what Miss Devious ever was.");
              }
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (
          s.av_wear === 'string' ||
          s.av_wear === 'harness' ||
          s.av_wear === 'lace' ||
          s.av_wear === 'harness2' ||
          s.av_wear === 'hakusan'
        ) {
          text(' ');
          if (
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 &&
            s.girlid !== 5 &&
            s.masterlove <= 69 &&
            s.willpower >= 10
          ) {
            text('  ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text("But I don’t like wearing this stupid thing. It's too cold in here.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('But what are you trying to prove by telling me to wear this thing all day? I don’t like it. ');
                if (s.av_wear === 'hakusan') {
                  text('This strap is buried deep inside my pussy all the time. So uncomfortable.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text(
                  "But things would be even better if you'd agree that I don’t have to wear this thing. It's too revealing. ",
                );
                if (s.av_wear === 'hakusan') {
                  text("And the strap? Come on, it's killing my pussy.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text("But I don’t like having to walk around in this. It's too revealing for me. ");
                if (s.willpower >= 20) {
                  text("I feel like a waiter at Furry's tavern.");
                }
              }
              text(' ');
              if (s.descroll3 === 5) {
                text(
                  "But I'm not happy about walking around in this thing you told me to put on. I mean, look at it. Who even likes to wear this? ",
                );
                if (s.av_wear === 'hakusan') {
                  text("A strap that goes inside the pussy? Must've been created by a real pervert.");
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
            t.despite = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.av_wear === 'naked') {
          text(' ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 && s.girlid !== 5) {
            text('  ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text('But I don’t like walking around naked like this.');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('But I… I don’t like walking around uncovered like this.');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("Ehm, but… I'm not happy about having to walk around naked like this. ");
                if (s.masterage >= 40 && s.age <= 19 && s.masterlove <= 64 && s.willpower >= 20) {
                  text(
                    "I mean, come on. I understand why. You're an old guy and I'm just a teenager. You wanna look at me.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text("But I'd really appreciate if I could put my clothes on again. I'm cold.");
              }
              text(' ');
              if (s.descroll3 === 5) {
                text("But I'd appreciate if I could fetch my clothes again. I don’t like walking around naked. ");
                if (s.masterage >= 40 && s.age <= 19 && s.willpower >= 10) {
                  text('Especially not in front of you. I… I could be your daughter.');
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
            t.despite = true;
            text(' ');
          }
          text(' ');
        }
        t.ran = random(1, 5);
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html('<br><br> Your concern for ');
          if (t.sex === 0) {
            text('the girl');
          } else {
            text('the guy');
          }
          html("'s well-being makes you look like a true gentleman. <br><br>");
          if (t.ran === 1) {
            text(' ');
            show(s.girlnames, '$girlnames');
            html(' <strong>Affection (+1)</strong> toward you has increased!');
            s.masterlove += 1;
            text(' ');
          }
          text(' ');
          if (t.ran === 2) {
            text(' ');
            if (s.scarefactor <= 0 && s.masterlove >= 55 && t.sex === 0 && s.age >= 18) {
              el('strong', {}, () => {
                el('em', {}, () => {
                  show(s.girlname, '$girlname');
                  text(
                    " is so affected by your apparent kindness that she'll be a little easier to persuade (+20) into having sex for the rest of today!",
                  );
                  el('strong', {}, () => {
                    s.specialsex = true;
                  });
                });
              });
            } else {
              show(s.girlnames, '$girlnames');
              html(' <strong>Affection (+1)</strong> toward you has increased!');
              s.masterlove += 1;
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 3) {
            if (s.respect <= 10) {
              show(s.girlnames, '$girlnames');
              html(' <strong>Respect (+1)</strong> toward you has increased!');
              s.respect += 1;
            } else {
              if (s.masterlove <= 89) {
                show(s.girlnames, '$girlnames');
                html(' <strong>Affection (+2)</strong> toward you has increased! ');
                s.masterlove += 2;
              } else {
                t.ran = 5;
              }
            }
          }
          text(' ');
          if (t.ran >= 4) {
            text('Unfortunately, there are no lasting positive effects, even if your kindness is duly noted.');
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html('<br><br> Unfortunately, ');
          if (t.sex === 0) {
            text('the girl');
          } else {
            show(s.girlname, '$girlname');
          }
          text(' takes no special notice of your concern. ');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove <= 15 || s.scarefactor >= 2) {
        text(' Despite ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(
          " apparent calm presence, there's a lingering sensation of nervous tension and dislike between the two of you. ",
        );
        show(s.girlname, '$girlname');
        text(' clearly despises ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' ');
        show(t.callyou, '_callyou');
        html('.  <br><br>');
        if (t.status === 9) {
          html(' <em>I don’t care what you think, dad. Okay? Leave me alone. Please.</em> ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Do you really care? Well… I’m okay, I guess.</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Thanks for asking. But I’m fine. May I continue with my chores?</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'There’s nothing to complain about… (long pause)… except a few smaller things but let’s just leave it at that.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>If I’m okay? Well, yeah. I guess. Pretty good considering…</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Well, even if things are a bit rough around here, I guess I’m fine.</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.happiness >= 60 && s.happiness <= 79) {
      text(' ');
      show(s.girlname, '$girlname');
      text(' appears to be in good spirits. You notice ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' smiling regularly and ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' appears content with the way ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' life is going right now.  <br><br>');
      if (s.willpower <= 0) {
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Well, ');
            show(s.callname, '$callname');
            text(', I feel great comfort in having you as my ');
            show(t.callyou, '_callyou');
            text('. You are my entire life, and I’m happy with that.');
          });
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Serving you, ');
            show(s.callname, '$callname');
            text(', is my entire life. I like everything about it and there’s nothing your ');
            show(t.callit, '_callit');
            text(' wants to complain about.');
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I am happy to be your ');
            show(t.callit, '_callit');
            text(', and I trust that you’ll treat me well, if I deserve it. Which I hope I do!');
          });
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I have nothing to complain about, ');
            show(s.callname, '$callname');
            text(
              ". Everything is just fine, and I trust that you’ll use my body and my skills in a way that'll please the both of us.",
            );
          });
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I like it here, working as your ');
            show(t.callit, '_callit');
            text(' and doing the chores you command me to do. There’s nothing to complain about.');
          });
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 1 && s.masterlove >= 20) {
        text('  ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.girlid === 1) {
            text(' ');
            if (s.descroll2 <= 1) {
              text("I guess I'm a lucky girl, living here with you. There's nothing to complain about.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('I have no complaints. None at all. ');
              if (t.sex === 0) {
              } else {
                text('Your like a brother to me.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Being here is the best assignment I've had.(Smile) ");
              if (t.sex === 0) {
              } else {
                text('Thanks, brother.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('My life is wonderful. And I guess I have you to thank for that.');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text(
                "I must've made the gods happy because very few people live as well as I do. And I'm grateful for that.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 2) {
            text(' ');
            if (s.descroll2 <= 1) {
              text(
                "I guess you're an okay guy. (Smile) There's nothing serious to complain about here. I live a good life",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Alright, I admit. There are guys out there who are worse than you. So I count myself lucky.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("It's okay. No complaints. (Smiling)");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I feel okay, I guess. I've had worse days in my life.");
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text("I'm not complaining, so obviously everything's fine.");
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 3) {
            text(' ');
            if (s.descroll2 <= 1) {
              text("Oh, I'm so happy here. I've finally found myself a home.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("I like it here. And I enjoy my life. There's not much more to say.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Things are close to perfect right now, I enjoy serving you, and I enjoy living here.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('What can I say? I like it here. I think I may have found my place.');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text(
                "I'm finally satisfied with my own life, after having satisfied so many men before having a chance to take care of myself.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 4) {
            text(' ');
            if (s.descroll2 <= 1) {
              text(
                "I'm so at peace with my life that I forget about New Eden sometimes. I never thought I could find such happiness in Ikaanos.",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                "Being content with my life here is dangerous. I'm almost forgetting about New Eden, my real home. ",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "There's really nothing to complain about. Right now, things are suspiciously good. But I try to enjoy it as long as I can.",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I'm feeling great. You don’t have to worry about me. (Smile)");
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text('What can I say? Things are great!');
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 5) {
            text(' ');
            if (s.descroll2 <= 1) {
              text("I'm loving it here. You're ");
              if (s.masterlove <= 69) {
                text('pretty');
              }
              text(
                " kind to me and provide everything I need. There's such contrast between you and Miss Devious. She was a bitch. To put it mildly.",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('  ');
              if (s.sleep === 1) {
                text(
                  "What can I say? I like it here. I like sleeping next to you at night. It gives me comfort. Which I'm not used to, coming from Miss Devious and all.  ",
                );
              } else if (s.sleep >= 11 && s.sleep <= 18) {
                text(
                  "Things are splendid here. I have my own room, I have privacy, and a master that cares for me. I'm a lucky girl. ",
                );
              } else if (s.sleep === 3) {
                text("I enjoy my life. Even if I'm forced to sleep on the floor next to your bed.  ");
              } else {
                text(
                  ' I am very much enjoying living here, in Redhaven. Things are going well for me, thanks for asking. ',
                );
              }
              text('  ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'Compared to Miss Devious, living with you is such a contrast. Even if I appreciate sensual experiences, she was not a woman who catered to the needs of others. ',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(' ');
              if (s.sleep === 1) {
                text('Things are great. Waking up next to you every day. Life is looking good for ');
                show(s.girlname, '$girlname');
                text('. Especially compared to the life I lived earlier, before you saved me from Miss Devious. ');
              } else if (s.sleep >= 11 && s.sleep <= 18) {
                text(
                  ' I feel such gratitude. You provide me with my own room. My own bed. I don’t have to share it with three other girls. Girls who moaned themselves to sleep from having to endure what Miss Devious did to them during daytime.  ',
                );
              } else if (s.sleep === 3) {
                text(
                  " My life is fantastic. Even if I have to sleep on the floor. I'm used to living under much worse conditions. ",
                );
              } else {
                text(' Thanks to you, ');
                show(s.callname, '$callname');
                text(", my life is fantastic. I hope I'm showing my gratitude by serving you faithfully. ");
              }
              text('  ');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text("What can I say? I'm happy. You saved me from a world of painful dildos and zinging canes. ");
              if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
                text(
                  'Of course, I enjoy it when a man treats me like a fuck-toy, but Miss Devious never had it in her to think about us girls.',
                );
              }
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 6) {
            text(' ');
            if (s.descroll2 <= 1) {
              text(
                "Haha, I'm fine. Really. I could be standing in a laundry shop, wearing a bondage harness… Now I'm living here with you. Much better.",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("Life's great. I have no complaints at all.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("It's great. I never thought I could be this happy again. ");
              if (s.masterage >= 40) {
                text("You're like a father figure to me. I feel so safe here. ");
                if (s.pussyxp >= 15 || s.analxp >= 15) {
                  text("Even if you're fucking me. (Smile)");
                }
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              if (s.masterage >= 45) {
                text("It's great here. Even if living with an old guy feels weird sometimes.");
              } else {
                text("It's absolutely great. I have no complaints.");
              }
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text("Whatever you're doing, keep doing it. This girl's happy with her life. Right now.");
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 7) {
            text(' ');
            if (s.descroll2 <= 1) {
              text('Finally, things are looking bright in my life.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('My dreary life has turned up straight again. Finally.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I have so much energy. I could conquer the planet. ');
              if (s.masterlove >= 60) {
                text('Why don’t we do that together? (Smile)');
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Everything is so nice right now, I can't believe it's true.");
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text('I don’t know what to say. Things are great!');
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 9) {
            text(' ');
            if (s.descroll2 <= 1) {
              text(
                "You're doing something right with this muchacha. I'm happy. I could be happier, but I'm satisfied right now.",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("You're my hombre. My friend. You're making this girl very satisfied.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I have no complaints. Keep on making me satisfied, hombre.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("You see how I shine. I'm like a blossoming Peldar flower. ");
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text("I shine like a perfect statue. It's my satisfaction you're seeing. You should be proud.");
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 8) {
            text(' ');
            if (s.descroll2 <= 1) {
              text("It's great. I feel I have energy to catch my dreams now. Thanks.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("My life's great in every way. ");
              if (s.masterlove >= 45) {
                text("You're like that father I never had. ");
                if (s.pussyxp >= 10 || s.analxp >= 10 || s.oralxp >= 15) {
                  text('Except that we have sex together.');
                }
              } else {
                text('I couldn’t dream about this a couple of months ago.');
              }
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (s.masterlove >= 60) {
                text('I love it here, and I like you very much. Things couldn’t be better.');
              } else {
                text(
                  "It's great. I mean, there are not many teenage slave girls who are living like this. Who are this fortunate.",
                );
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I'm a very fortunate girl. And I feel that I've found my place.");
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text("I'm so fortunate. Things are great and I don’t want them to change.");
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 10) {
            text(' ');
            if (s.descroll2 <= 1) {
              text(
                "If this little girl knew she'd be in this fine household a year ago… Wow… Would have made all those terrible nights in the camp a lot easier to endure.",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("Things are looking really bright right now. I'm a fortunate girl.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('So many young girls my age live a much worse life than me. I consider myself lucky.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("There aren't any complaints. The satisfaction I'm experiencing is nearly scary at times. ");
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text(
                'This is as far away from that terrible prison camp I can imagine myself. Things are really, really bright right now. In comparison. ',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 11) {
            text(' ');
            if (s.descroll2 <= 1) {
              text(' ');
              if (s.whipmarks >= 20) {
                text(
                  "Despite all these whip marks that make it hard to walk, I'm feeling genuinely happy right now. There's something you're doing right, after all.",
                );
              } else {
                text(
                  "Everything's going in the right direction and I feel so happy about being free… Free from that prison. ",
                );
                if (s.willpower >= 50) {
                  text("Now, it's just the cause left to concern about.");
                }
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('I really don’t have anything to complain about. ');
              if (s.willpower >= 25) {
                text("The cause is burning inside me. I'm gonna get those fuckers. Soon.");
              } else {
                text("My new life is… a different experience than what I'm used to but I'm getting the hang of it.");
              }
              text(" And there's so much other interesting stuff to look forward to.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (s.pussywear >= 50 || s.analwear >= 50) {
                text(
                  "Apart from being sore, down there, well, you know why, things are really looking good for this girl. The warrior princess of Celior. Haha… She's on the rise. ",
                );
                if (s.willpower <= 20) {
                  text('With… Her new Master, of course.');
                }
              } else {
                text(
                  "I'm content with life. I have my cause, but also so much other stuff to look forward to. Thanks for not being a complete asshole (Smile).",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I'm genuinely happy and there's so much energy burning inside me right now. That'll put to use.");
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text(
                "What can I say? Fate smiles upon me. The spirit of Celior clears my path and I'm ready to walk where ever it commands me.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 12) {
            text(' ');
            if (s.descroll2 <= 1) {
              text("I'm feeling great. Didn’t know a slave could find this kind of happiness. Thank you, kind Sir.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("I am grateful for the life I'm able to live here, Sir. Arigato.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (s.pussywear >= 50 || s.analwear >= 50) {
                text(
                  'Except a tingling sensation of pain down in my female parts, I feel perfectly fine. Thank you for making that happen, Sir.',
                );
              } else {
                text('I am in debt to you, kind Sir, for giving me this opportunity. I feel very good. ');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I feel fine. Great, in fact. Things are going in the right direction right now.');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text("Everything's fine. Thank you for asking. ");
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 14) {
            text(' ');
            if (s.descroll2 <= 1) {
              text(' ');
              if (s.broway <= 19) {
                text(
                  'Things are so good right now. You have the same warmth as you brother did, and I consider myself to be one of the luckiest girls alive. Thank you, thank you Mr. ',
                );
                show(s.pcLastName, '$pcLastName');
                text('.');
              } else {
                text("Things couldn’t be better. I'm used to your brother's… inhumane ways. But you're… Different.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(' ');
              if (s.broway <= 19) {
                text(
                  'I feel like a princess. Again. Haha… Your brother treated me well, and you follow his example. Thanks for that.',
                );
              } else {
                text("I feel fantastic. You're not the same mons… man as your brother, and I'm happy for that.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('  ');
              if (s.broway <= 19) {
                show(s.girlname, '$girlname');
                text(
                  " is back. You're like an incarnation of your brother. You have the same warmth. Guess you had good parents or something (smile). Thank you!",
                );
              } else {
                text(
                  "I'm feeling awkwardly happy. Nothing I'm used to in this household, to be honest. Thanks for that.",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I couldn’t feel better. Life is easy, I have dreams, I like it here… Wow… The list just goes on.');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text(
                "I'm feeling both mentally and physically satisfied. There's really nothing to complain about. Thanks for everything!",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 13) {
            text(' ');
            if (s.descroll2 <= 1) {
              text(" I'm feeling warm inside. A happiness I never thought I'd experience again. ");
              if (s.whipmarks >= 20) {
                text("I have to admit that I'm a bit sore on my butt since our last session, but it doesn’t matter.");
              } else {
                text("I'm having so much energy and inspiration right now.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                "I feel inspired, happy… Free… Almost… Not that I intend to escape, Master. I'm perfectly happy here with you.",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (s.pussywear >= 50 || s.analwear >= 50) {
                text(
                  "Despite the soreness between my legs, I'm a very happy woman right now. And I guess… I have you to thank for that.",
                );
              } else {
                text(
                  "I'm grateful that you allow me to feel this well, Master. Nothing I ever thought would be possible when that slave keeper put me on top of that mirrored pedestal. ",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I'm so happy I found my way here, to your household. Thanks for everything, Sir.");
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text("I'm very content with my life. I have so much energy. Energy that I want to give to others.");
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 15) {
            text(' ');
            if (s.descroll2 <= 1) {
              text(
                " I'm really happy! Thanks to you. Saving me from living a decade as a sex slave out in the middle of nowhere. ",
              );
              if (s.whipmarks >= 20) {
                text('Even if my butt gets a good share of whipping in this household too. Haha. But I can take it.');
              } else {
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("I've slept well, I feel energized and really happy. All thanks to you, ");
              show(s.callname, '$callname');
              text('. Thank you!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Thank you for making me feel like this. You're the best. My savior. My knight in shiny armor.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("You're my hero. Thanks to you, I'm living in a dream.");
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text(
                "I'm feeling really good right now. Furry's just around the corner, but still a million miles away. Kinda like the Mastersphere. Haha. Thanks for everything, honey.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 16) {
            text(' ');
            if (s.descroll2 <= 1) {
              text(
                "I'm happy. There's absolutely nothing wrong with this little girl. Aimee is three healthy districts away and I have all I need right here.",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("I'm really happy. Thanks to you. Living my luxury life here in Redhaven. Mmh… I enjoy it.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (s.pussywear >= 50 || s.analwear >= 50) {
                text(
                  "What can I say? I'm well-fucked, happy, content and grateful that you took me in, away from that horrible Stokke Hills place.",
                );
              } else {
                text("I'm really happy. Yeah. And that's the moon-honest truth.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                "I couldn’t be happier now that I'm here with you. Aimee was okay, I guess, but living here is like a dream coming true.",
              );
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text(
                "Can't you see I'm smiling all the time? This is… Dakota's big dream coming true. Having her sister at a healthy distance, with a man that loves her. Mmh… I'm in Heaven.",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 99) {
            text(' ');
            if (s.descroll2 <= 1) {
              text(' ');
              if (s.whipmarks >= 20) {
                text('xx');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (s.pussywear >= 50 || s.analwear >= 50) {
                text('xx');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
            }
            text(' ');
            if (s.descroll2 >= 5) {
            }
            text(' ');
          }
          text(' ');
          if (s.girlid >= 17) {
            text(' ');
            if (s.descroll2 === 1) {
              text('I’m happy to be here. Nothing to complain about. In general.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('I’m happy with my life. No complaints at all! ');
              if (s.sleep === 1 && s.masterlove >= 75) {
                text("Waking up next to you every day. It's better than what I was used to before.");
              }
              text(' ');
              if (s.sleep === 2) {
                text('And I have my own room.');
              }
              if (s.sleep === 3) {
                text("The floor inside your bedroom is a bit rough, but I' getting the hang of it.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I’m really okay. ');
              if (s.masterlove >= 75) {
                text('I like it here and I hope I can stay with you for a long time.');
              } else {
                text("Far from depressed, if you're concerned about that.");
              }
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Things are splendid right now. I’m happy with everything. No complaints at all… ');
              if (s.sleep === 1 && s.masterlove >= 75) {
                text('I sleep next to a warm body that cares for me. ');
                if (s.bedroom === 1) {
                  text('Although, an upgraded bed would make things even better. (Smile)');
                }
              }
              text(' ');
              if (s.sleep === 2) {
                text('I have my own accommodations and cherish my privacy.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('(Smiling) I’m feeling really good right now, thanks for asking. ');
              if (s.masterlove >= 60) {
                text(
                  'There’re no complaints at all. And I hope you’re happy with me and how I do things here in your household.',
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
      if (s.willpower >= 1 && s.masterlove <= 19) {
        text(' But, despite ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(" seeming calm, there's a palpable sense of tension and distaste between the two of you. ");
        show(s.girlname, '$girlname');
        text(' is clearly displeased with ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' ');
        show(t.callyou, '_callyou');
        html('.  <br><br>');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Do you really care? Well… I’m actually really happy with the direction my life is going. Thanks for asking.</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I’m fine. Just fine! Can I continue with my chores now?</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'There’s really nothing to complain about… I’m happy. (long pause)… except a few smaller things but let’s just leave it at that.</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I’m okay. Really. You don’t have to bother asking. Please.</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I honestly don’t believe that you care but yeah, I’m actually feeling very good right now.</em>');
        }
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        html('<br><br>');
        t.charm = true;
        include('Success');
        html('<br><br> Your caring words have increased ');
        show(s.girlnames, '$girlnames');
        html(' <strong>Happiness (+1)</strong>! ');
        if (s.happiness <= 78) {
          s.happiness += 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.happiness >= 80) {
      text(' ');
      show(s.girlname, '$girlname');
      text(' is content with ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' life and is quite happy. ');
      if (t.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      text(' is frequently overjoyed and smiles ');
      if (s.scarefactor <= 1 && s.masterlove >= 30) {
        text('while in your presence');
      } else {
        text('while performing ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' tasks in your household');
      }
      html('.   <br><br>');
      if (s.willpower <= 0) {
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I am so grateful to be your ');
            show(t.callit, '_callit');
            text(', ');
            show(s.callname, '$callname');
            text('. ');
            if (t.sex === 0) {
              text('Promise me that you’ll always keep me in your household.');
            }
          });
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Aww… I love my life to the fullest! ');
            if (t.sex === 0) {
              text(
                'When your cock is deep down my throat, I worship it, when it’s in my ass, I bend down to honor it… And you’re my one and only God. ',
              );
            }
            text(' ');
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (t.sex === 0) {
              text(
                'You’ve made me so happy! You and your cock are all that exist to me. That’s all that matters. And my mission here on Raana is to serve you to the fullest. ',
              );
              if (s.body === 1) {
                text("Even if I'm young and a bit inexperienced, I put myself fully at your service.");
              }
            } else {
              text("I'm overjoyed, brother. And I believe you are to blame for that (laughter).");
            }
            text(' ');
          });
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I am so happy that I’ve found my place, as your ');
            show(t.callit, '_callit');
            text('. There’s nothing I want changed. Nothing at all. ');
            if (t.sex === 0) {
              text('Your cock is my altar. ');
            }
          });
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'I’m extremely fortunate to be your slave. I worship you and I am so happy that I’m able to serve my God every day; using my body, my skills and my servitude.</em>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 1) {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        el('em', {}, () => {
          text(' ');
          if (s.girlid === 8) {
            text(' ');
            if (s.descroll2 <= 1) {
              text("I'm so happy I think I'm gonna burst. I feel like singing all the time!");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("I have… like butterflies in my stomach. All the time. It's a great feeling.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("It's super-super great!");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I'm feeling so great I just wanna shout it out loud.");
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text("I'm so satisfied with everything. Thank you for buying me. Thank you for saving me.");
            }
            text(' ');
          }
          text(' ');
          if (s.girlid === 3) {
            text(' ');
            if (s.descroll2 <= 1) {
              text("You know how to make a slave content. Now… I'm truly yours. Your servant. Your friend.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("You've made me so satisfied. I cannot begin describing how I feel.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("I've served with several masters, but I've never felt like this.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I never thought I could feel like this.');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text("These feelings inside me. They are… godly… I'm so satisfied right now. Thank you.");
            }
            text(' ');
          }
          text(' ');
          if (s.girlid !== 8 && s.girlid !== 3) {
            text(' ');
            if (s.descroll2 <= 1) {
              text('My life is perfect in every way. Thank you!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("I don’t know what you've done but I owe you.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Life is great. In a super-fantastic way.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I don’t know where to begin. Life's marvelous.");
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text("I'm very grateful for this life. Nothing to complain about!");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.chance >= 30) {
        html('<br><br>');
        t.charm = true;
        include('Success');
        html('<br><br> Your kind comments have increased ');
        show(s.girlnames, '$girlnames');
        html(' <strong>Affection (+1)</strong> toward you! ');
        s.masterlove += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.okanswer = true;
    text(' ');
  }
  text(' ');
  if (s.action === 7) {
    text(' ');
    s.daycount += 1;
    text(' ');
    addmins(6);
    text(' ');
    if (s.descroll === 1) {
      html('<b>You:</b> <em>What can I do to help you?</em>');
    }
    text(' ');
    if (s.descroll === 2) {
      html('<b>You:</b> <em>Do you need something to feel better? How can I help you?</em>');
    }
    text(' ');
    if (s.descroll === 3) {
      html('<b>You:</b> <em>Tell me, is there anything I can do?</em>');
    }
    text(' ');
    if (s.descroll === 4) {
      html("<b>You:</b> <em>Just let me know if there's anything I can do for you. </em>");
    }
    html('<br><br>');
    if (s.masterlove >= 20 && s.masterlove <= 49 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 49) {
      text(' ');
      if (s.girlid !== 1) {
        text(' ');
        if (s.descroll2 <= 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (s.daycount <= 150) {
              text('I’d really like to catch a movie at the theater. Could we do that? ');
              if (s.girlid === 9) {
                text('This girl will owe you one, hombre. Flashy screens… They impress me. ');
              }
              s.give = 2;
            } else {
              text(
                "I'd really like to… Just take the rest of the afternoon off… Is that possible? Read a book… Just sitting and looking out on the streets…",
              );
              s.give = 3;
            }
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'If you could just give me the day off. That’d be so nice. I need some time to think things over.</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(
              'You know what I’d like? Eating at a restaurant. I’d be so nice just to have someone else serving me. ',
            );
            if (s.girlid === 2 && s.willpower >= 10) {
              text("And always nice visiting a place I know I've robbed back in the days. Haha!");
            }
          });
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I’d really appreciate a day’s rest. Just give me some alone time to think things over.');
            s.give = 3;
          });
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
          if (s.descroll2 === 1) {
            text(
              "I don’t know… I used to take long walks along the beaches of Prometheus Lake when I felt like this. But that place is far away. Maybe we could… Go to the market instead? That'd take the edge of things. ",
            );
            s.give = 1;
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'Maybe… Hmm… Maybe a visit to the market would cheer me up. I always liked going there when I lived at Prometheus Lake and visited Ikaanos. ',
            );
            s.give = 1;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I just need to get outta here. Take a long walk along the boardwalks. I could use the day off. ');
            s.give = 3;
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              'I… I love talking long walks. Maybe if you could give me the day off? I need to think. And get some fresh air. ',
            );
            s.give = 3;
          }
          text(' ');
          if (s.descroll2 === 5) {
            text(
              "There's nothing better than taking a long walk when I'm feeling like this. It'll cheer me up. Maybe you could give me the day off?",
            );
            s.give = 3;
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
    }
    text(' ');
    if (s.masterlove >= 50 && s.happiness <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 49) {
      text(' ');
      if (s.descroll2 === 1) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('I don’t know. I just… I just want to die! Please, leave me alone.');
          s.event10 = true;
        });
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>There’s nothing you can do. I’m dead inside!</em>');
        s.event10 = true;
      }
      text(' ');
      if (s.descroll2 === 3 || s.descroll2 === 4) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'I… I’d really like to get away from here. Perhaps… go to a restaurant and eat something really nice? </em>',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(
            'If I could just escape this fucking dreary world for a while. Could we go to the movies, maybe? That’d take the edge of this hell for a couple of hours. ',
          );
          s.give = 2;
        });
      }
      html('<br><br>');
      if (s.event10 === true) {
        text(" Right now, you can't help ");
        show(s.girlname, '$girlname');
        text(' with her mental issues. Try again tomorrow.  ');
        s.event10 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.masterlove >= 50 && s.happiness >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 49) {
      text(' ');
      if (s.descroll2 === 1) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('You’re so kind to ask! I’d really like to visit the movies. Could we do that? Please? ');
          s.give = 2;
        });
      }
      text(' ');
      if (s.descroll2 === 2 || s.descroll2 === 3) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(
            'Aww… you really do care about me. That’s nice to know. Well… I’d really like to have a day off, is that possible?',
          );
          s.give = 3;
        });
      }
      text(' ');
      if (s.descroll2 >= 4) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Well… A day’s rest would be awesome. That’d probably work wonders for my health. ');
          s.give = 3;
        });
      }
      html('<br><br>');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 50) {
      text(' ');
      if (s.descroll2 === 1) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('You know, I’d really like to visit the movies. Could we do that? That’d cheer me up.');
          s.give = 2;
        });
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Aww… you really do care about me, ');
          show(s.callname, '$callname');
          text(
            '! That’s nice to know. Well… I’d really like to have a day off, is that possible? My body needs to rest, but then I’ll be refreshed and ready again for that brutal sex both of us like! ',
          );
          s.give = 3;
        });
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(
            'Just… Could you just fuck me senseless? Fuck me really, really hard in the ass… or maybe deepthroat me until I faint? You know that’d make me really happy and cheer me up.',
          );
          s.give = 5;
        });
      }
      text(' ');
      if (s.descroll2 >= 4) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'You know how to make this girl happy. Take my body. Ravage it! Make me scream. That’d cheer me up…</em>',
        );
        s.give = 5;
      }
      html('<br><br>');
    }
    text(' ');
    if (s.give === 1) {
      html(' <b>Special event unlocked:</b><br><br> Before you leave for the day, take ');
      show(s.girlname, '$girlname');
      html(
        " to the market to offer her some free time. This will increase the girl's <strong>" +
          'Happiness,</strong> as well as her affection for you.  ',
      );
    }
    text(' ');
    if (s.give === 2) {
      html(' <b>Special event unlocked:</b><br><br> Take ');
      show(s.girlname, '$girlname');
      html(
        " to the movies before ending the day and have a pleasant evening with her. This will increase the girl's <strong>" +
          'Happiness</strong> and <strong>Affection</strong> toward you.  ',
      );
    }
    text(' ');
    if (s.give === 3) {
      html(' <b>Special event unlocked:</b><br><br> Give ');
      show(s.girlname, '$girlname');
      html(
        " a full day off and relieve her of all existing responsibilities. This will increase the girl's <strong>" +
          'Happiness</strong> and <strong>Affection</strong> toward you. ',
      );
    }
    text(' ');
    if (s.give === 5) {
      html(' <b>Special event unlocked:</b><br><br>');
      show(s.girlnames, '$girlnames');
      html(
        ' wish for rough sex now grants her a significant <strong>Happiness</strong>' +
          ' bonus ("Hard" Intercourse Option).  ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.action === 8) {
    text(' ');
    s.daycount += 1;
    text(' ');
    addmins(6);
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
    if (s.willpower >= 29) {
      s.chance -= 15;
    }
    text(' ');
    if (s.willpower >= 40) {
      s.chance -= 15;
    }
    text(' ');
    if (s.willpower >= 70) {
      s.chance -= 15;
    }
    html(
      ' You decide to chastise the girl, believing that her guilt will wear down her <b>WILLPOWER</b>' +
        ' and lead to a higher level of obedience.  <br><div class="tex10px"><br></div>',
    );
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll === 1) {
        html(
          '<b>You:</b> <em>' +
            'It’s your own fucking fault! I guarantee that if you serve me, you will be free of all anxiety and worry. Believe me! Have faith in your master! </em>',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          '<b>You:</b> <em>' +
            "Learn to serve me. Surrender your body and mind wholeheartedly. That's what you're doing wrong. Know your place as my sex-slave, and everything will be OK! </em>",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        html('<b>You:</b> ');
        el('em', {}, () => {
          text(
            'It’s your own fault! You need to learn the art of contentment. Know your place as my servant. Satisfy me with your services – both domestic and sexually. I promise you’ll feel much better. ',
          );
          if (s.age <= 19) {
            text("You're a teenager, I know your body aches for cock. It shouldn’t be so hard. Just accept it.");
          }
        });
      }
      text(' ');
      if (s.descroll === 4) {
        html(
          '<b>You:</b> <em>' +
            "You're depressed because you're still struggling with your new life as my servant and fuck-toy. Simply get used to it and be satisfied with what you have. It could be a lot worse. Much, much worse! </em>",
        );
      }
      html('<br><br>');
      if (s.masterlove <= 49 && s.masterlove >= 20) {
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Success');
          html('<br><div class="tex10px"><br></div>');
          if (s.descroll === 1) {
            text('Your harsh statements have left ');
            show(s.girlname, '$girlname');
            text(
              ' stunned. After a few deep breaths and allowing her mind to dwell on this shocking announcement, she responds: ',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            show(s.girlname, '$girlname');
            text(' has been affected by your harsh statements. In a shaky voice, she says: ');
          }
          text(' ');
          if (s.descroll === 3) {
            show(s.girlname, '$girlname');
            text(" responds with a shaky voice, clearly affected by the harsh words you've used to subdue her: ");
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              'You shock the girl with this realization, and she has no idea what to say. Her trembling voice finally exclaims after more than 30 seconds: ',
            );
          }
          html('<br><div class="tex10px"><br></div>');
          if (s.descroll2 === 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>(Sobbing) I… I don’t know what to say. I… Maybe you're right…</em>");
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>What… What do you… Do you really mean that? I guess you're right in some ways…</em>");
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I’m… I understand what you’re saying… but… it sounds so awful…</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) Is that really my future? Is this for real? I don’t know what to say…</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              " <em>I can’t believe you just said that… Do you really mean I have no alternative? That's… Wow…</em>",
            );
          }
          html('<br><div class="tex10px"><br></div>');
          el('b', {}, () => {
            el('em', {}, () => {
              html(
                "You have successfully influenced the girl's thinking and have significantly reduced her <b>" +
                  'WILLPOWER</b> and <b>HAPPINESS</b>. The way ',
              );
              show(s.girlname, '$girlname');
              text(' feels about you has decreased as well. ');
            });
          });
          text(' ');
          s.scarefactor += 2;
          text(' ');
          s.willpower -= 2;
          text(' ');
          s.happiness -= 3;
          text(' ');
          s.masterlove -= 3;
          text(' ');
          s.humiliation += 2;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Fail');
          html('<br><div class="tex10px"><br></div>');
          if (s.willpower >= 60) {
            s.descroll2 -= 1;
          }
          if (s.willpower >= 40) {
            s.descroll2 -= 1;
          }
          if (s.willpower <= 19) {
            s.descroll2 += 1;
          }
          if (s.willpower <= 39) {
            s.descroll2 += 1;
          }
          if (s.descroll2 <= 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Haha, what? No! Fuck you. You can’t treat me like that. Who do you think you are?</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You’re pathetic! A monster. Just leave me alone, okay?</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No… Never. I’ll never become that girl you want me to be.</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I’m not gonna listen to you anymore. You’re really… just an awful,');
              if (s.masterage >= 46) {
                text(' old man');
              } else {
                text(' creepy person');
              }
              text('!');
            });
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'No, please! Don’t talk like that. You scare me. That’ll never happen, I hope you get that. Please, leave me alone!</em>',
            );
          }
          text(' ');
          if (s.descroll2 >= 6) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                "Stop speaking like that! Please. That’ll never happen. I hope you understand that. You're… You're scaring me.</em>",
            );
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              text('Because of your failed skill roll, ');
              show(s.girlnames, '$girlnames');
              text(' affection for you has decreased significantly. ');
            });
          });
          text(' ');
          s.masterlove -= 5;
          text(' ');
          s.scarefactor += 2;
          text(' ');
          s.humiliation += 1;
          text(' ');
          s.defcount += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 50 && s.happiness <= 0) {
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Success');
          html('<br><br>');
          if (s.descroll === 1) {
            text(
              "Using harsh words toward such a distraught girl has consequences. She's horrified that someone she believed cared about her could conceive such cruelty.  ",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text('In response to your dreadful words, ');
            show(s.girlname, '$girlname');
            text(
              ' gasps. She stares up at you with teary eyes, absolutely taken aback by your vileness and sadism. Although the girl is speechless, her expression indicates that your statement has had the desired effect.  ',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              'The girl is stunned by your words, and she gasps in disbelief at the vileness you have directed at her.  ',
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text('The already depressed ');
            if (s.age <= 19) {
              text('teenager');
            } else {
              text('girl');
            }
            text(
              ' becomes even more stricken as your words sink in. She answers you in a trembling voice, clearly terrified by your message:',
            );
          }
          text(' ');
          if (s.descroll >= 3) {
            html('<br><br>');
            if (s.descroll2 === 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I… thought… we were friends. How… how could you… say such wickedness?</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(" <em>(Sobbing) No, please… I don’t want to become that girl. I've already suffered enough… </em>");
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Wha… What..? (Sobbing) I never…</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text("No, please… Don’t… Don't speak to me like that… Well… Perhaps that would end my suffering… ");
                s.willpower -= 2;
              });
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('(Sobbing) No, I… I… Maybe… Who knows what’s best for me…');
                s.willpower -= 2;
              });
            }
            text(' ');
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              html(
                "You have successfully influenced the girl's psyche, drastically reducing her <b>WILLPOWER</b>" +
                  ' and <b>HAPPINESS</b>. The attitude of ',
              );
              show(s.girlname, '$girlname');
              text(' toward you has also decreased slightly. ');
            });
          });
          text(' ');
          s.willpower -= 3;
          text(' ');
          s.happiness -= 3;
          text(' ');
          s.masterlove -= 2;
          text(' ');
          s.scarefactor += 1;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Fail');
          html('<br><br>');
          if (s.descroll === 1) {
            text(
              'Your terrible statements make the already despondent girl even more anxious. Her newfound dislike for you is reflected in her frown. She is otherwise deafeningly quiet. ',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "In response to your horrific nature, the terrified girl gasps. She can't believe what you've just said and puts her head between her knees to avoid the unpleasant situation you've caused with your sadistic remarks. ",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              ' The girl remains silent in return, turning the atmosphere into an awkward tension that has no positive impact on her. You catch her bitter stare glaring up at you for a few seconds before turning away, and judging by ',
            );
            show(s.girlnames, '$girlnames');
            text(
              " rigid body-stance, you've just managed to damage your relationship rather than bend it in the direction you wanted.  ",
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              "You're not sure if the girl even heard what you said at first. But, based on a deepening stiffness in her body posture, ",
            );
            show(s.girlname, '$girlname');
            text(' appears to have reacted to your message, although without submission or readiness to cooperate.  ');
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              text('Because of your failed skill roll, ');
              show(s.girlnames, '$girlnames');
              text(' affection for you has waned significantly. ');
            });
          });
          text(' ');
          s.masterlove -= 5;
          text(' ');
          if (s.masterlove >= 50) {
            s.masterlove = 49;
          }
          text(' ');
          s.scarefactor += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 50 && s.happiness >= 1) {
        text(' ');
        s.chance -= 10;
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Success');
          html('<br><br>');
          if (s.descroll === 1) {
            show(s.girlname, '$girlname');
            text(
              " is influenced by your harsh words. You've hit her pride directly in the heart, as evidenced by her empty gaze and facial expression. ",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            show(s.girlname, '$girlname');
            text(
              ", who'd just shown you her trust, gasps in astonishment as you hurl your tirade of vile words; nonetheless, it's clear that you've had an impact on her. ",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            show(s.girlname, '$girlname');
            text(
              ' is stunned and terrified by your statements, especially since she has just given you her complete faith. ',
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text('Your cruel remarks have a profound effect on ');
            show(s.girlname, '$girlname');
            text(', who says, after a brief moment of shock and unease: ');
          }
          html('<br><br>');
          if (s.descroll2 === 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Why… You mean I should… just offer myself? That sounds really… scary…</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No… I… I don’t know what to say.</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'I… I don’t think I’d like that… But… I don’t know… I… I mean I like you but what you’re asking of me is… so much!</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'I don’t know if I could… manage such slavery… But… I don’t know what’s right. I mean, I trust you. I think I do.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) That’s so… No, I don’t know if I could do such a thing.</em>');
          }
          html("<br><br><b><em>The girl's <b>WILLPOWER</b> has decreased significantly.</em></b> ");
          s.willpower -= 4;
          text(' ');
          s.happiness -= 1;
          text(' ');
          s.masterlove -= 2;
          text(' ');
          s.scarefactor += 1;
          text(' ');
          s.humiliation += 2;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          t.mani = true;
          text(' ');
          include('Fail');
          html('<br><br>');
          if (s.descroll === 1) {
            text(
              'You are confronted with a frown from the girl. Her anxiety and loathing for your degrading words are clearly visible in her eyes. ',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text('Your harsh statements elicit a gasp from the girl. She takes a step back from you and says: ');
          }
          text(' ');
          if (s.descroll === 3) {
            text('The girl stares at you with contempt as she shakes her head. ');
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              "Your horrible remarks have left the girl speechless, and she can't believe what you've said, especially considering she's just given you her trust. ",
            );
          }
          html('<br><br>');
          if (s.willpower >= 60) {
            s.descroll2 -= 1;
          }
          if (s.willpower >= 40) {
            s.descroll2 -= 1;
          }
          if (s.willpower <= 19) {
            s.descroll2 += 2;
          }
          if (s.descroll2 <= 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>And I thought we were friends! Fuck you!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Haha, are you fucking serious? I thought you liked me for who I am? Fuck you. I will never do that!</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Just stop it. I’m not someone’s fuck-toy. Get used to that.</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Are you serious? You’re really scaring me! I thought you loved me?</em>');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Sobbing) Please, you can’t be serious? This was… I didn’t expect to hear that from you!</em>');
          }
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Affection (-6)</strong> toward you has decreased! ');
          s.masterlove -= 6;
          text(' ');
          s.scarefactor += 2;
          text(' ');
          s.humiliation += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
      text(' ');
      if (s.descroll === 1) {
        html(
          '<b>You:</b> <em>' +
            "You're a good fuck-slave, but you need to kick it up a notch. I promise you'll be happier if you surrender both mentally and physically to me. </em>",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          '<b>You:</b> <em>' +
            "You are the cause of your own sorrow. It's all your fault! You must do more - you must allow me to ravage you in ways I have never ravaged you before. Surrender entirely, and all anxiety will fade away. I guarantee it! </em>",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          '<b>You:</b> <em>' +
            'Take my word for it. There is only one way to relieve your current anxiety — totally give your body and mind to me and let me ravage you. Become a good household slave. One I can be proud of.</em>',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        html(
          '<b>You:</b> <em>' +
            "You're still dwelling on outmoded notions of liberty. You're doing well so far, but you must let go of your ego and truly surrender. You must grow into a proper fuck-slave. You are made up of three holes into which I can dump my load. You nothing more than that. </em>",
        );
      }
      html('<br><br> With a trembling voice, the girl replies:  <br><br>');
      if (s.descroll2 === 1) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('I know… I know… I promise I’ll try my best to surrender. Just give me time, ');
          show(s.callname, '$callname');
          text('.');
        });
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'I like it so much when you rape me. When you brutalize me. But I still can’t shake this strange feeling inside me. Please, just give me time, and continue to abuse my body. My happiness will return. I’m sure of it.</em>',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'I’m sorry… I’ve failed you. I promise I’ll do better. I promise I’ll listen to your words and become an egoless fuck-slave. Just give me some time, okay?</em>',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            "I want nothing more than to become my master's permanent fuck-toy. I like it when you brutalize me, and… and I know it’s the path I have to take. I just need some time to adjust. </em>",
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('I’m sorry, ');
          show(s.callname, '$callname');
          text('. I promise I’ll do better.');
        });
      }
      html('<br><br>');
      el('b', {}, () => {
        el('em', {}, () => {
          text('Your words just serve to reaffirm ');
          show(s.girlnames, '$girlnames');
          text(' intentions and do little to weaken her WILLPOWER. ');
        });
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 3) {
    text(' ');
    s.daycount += 1;
    text(' ');
    addmins(6);
    text(' You inquire about ');
    show(s.girlnames, '$girlnames');
    html(' aspirations and plans for the future.  <br><div class="tex9px"><br></div>');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 90) {
      text(' ');
      if (t.sex === 1) {
        text(' ');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          if (t.blocksex === true) {
            text(
              "Oh, I dunno… Okay, I'm gonna be serious with you. I know I'm young but I can only think about grown-up stuff like booze, denaar… and of course girls. Especially girls. I think about that a lot. Or all the time to be honest.",
            );
          } else {
            text(
              '(Laughter) You know what I wanna do. You want a serious answer? Well, the only thing I want to do is fuck girls in the ass, fuck their pussies and finishing off shooting my cum down their throats.',
            );
          }
        });
        text(' ');
      } else {
        text(' ');
        if (t.blocksex !== true && t.blocksex2 !== true) {
          text(' ');
          if (t.npc.girlid === 56) {
            text(' ');
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('I have no other dream than offering my body to House ');
                show(s.pcLastName, '$pcLastName');
                text('.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "Our Houses have joined, you own me, and are free to use me in any way you want. My only dream is to fulfill my grandmother's wish.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  '(Lustful smile) I have come to understand my ultimate purpose, what Grandmother intended me for. My only dream is to offer my young body to you, ',
                );
                show(s.callname, '$callname');
                text(
                  '. I take pleasure in getting rammed by your cock and swallowing your load. There is nothing more I want.',
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('All I want is your manhood inside my tight body, ');
                show(s.callname, '$callname');
                text('. That is my only true purpose in life. ');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('My only dream is to continue being your cum-bucket, ');
                show(s.callname, '$callname');
                text('. Grandmother sold me to House ');
                show(s.pcLastName, '$pcLastName');
                text(' and you are therefore free to use my body in any depraved way imaginable. ');
              }
              text(' ');
            });
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I don’t want anything else than to have your cock deep inside my ass, ramming me over and over.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('I hope to become your whip-slave, ');
                show(s.callname, '$callname');
                text('. For the rest of my life. Complete servitude is my only wish.');
              });
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>You know I dream of nothing else than to serve you. For the rest of my life.</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('You know the answer to that, ');
                show(s.callname, '$callname');
                text('. I want you to use my body in any way you want - every day for the rest of my life!');
              });
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(
                  'There’s nothing else I want than to taste your hot cum each morning and feel your huge cock inside my little asshole. You know that ',
                );
                show(s.callname, '$callname');
                text('.');
              });
            }
            text(' ');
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
            text(
              "There's only one thing I want to do – partying and filling my body with all sorts of stimulating stuff. ",
            );
            if (t.blocksex === true) {
              text('When I… become older, of course (wry smile).');
            }
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.girlid === 2) {
        html(
          ' <em>' +
            "There's one thing I'd like to help you with, however, as long as you continue fucking me, Master.</em>" +
            '<br><br>',
        );
        if (s.rebbus === undefined) {
          html(
            ' Rebecca has offered her knowledge if you’d wish to indulge yourself in the business of trading. If you accept, her participation will greatly increase the profits from any trades or businesses you choose to invest in. It will not take up any work or activity slots from her current schedule. <br>' +
              '<br>',
          );
          el('center', {}, () => {
            el('div', { class: 'ulvendor' }, () => {
              link('Invite Rebecca', 'Talk', () => {
                s.rebbus = 1;
                s.take = 1;
              });
            });
          });
        } else {
          html(
            ' <strong><em>' +
              'Rebecca is currently providing you with business advice. Her bonus will immediately cease if her Affection for you drops below "Friendly".</em>' +
              '</strong> ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 89) {
      text(' ');
      t.rano = random(1, 10);
      text(' ');
      if (t.blocksex !== true) {
        text(' ');
        if (t.rano === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I wanna be your special ');
            show(t.callit, '_callit');
            text(' for the rest of my life, ');
            show(s.callname, '$callname');
            text(', and serve you diligently with my body.');
          });
        }
        text(' ');
        if (t.rano === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I… I want to continue to serve you with my body. That… That is all I ever think about. ');
            if (s.masterlove <= 19) {
              text('(Faint shiver of disgust)');
            }
          });
        }
        text(' ');
        if (t.rano === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Well, I’m not hoping for anything to happen. Other than to continue serving you, ');
            show(s.callname, '$callname');
            text('.');
          });
        }
        text(' ');
        if (t.rano === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I want to… To continue serving you with my body, ');
            show(s.callname, '$callname');
            text('.');
          });
        }
        text(' ');
        if (t.rano === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I… I wanna continue to be your special ');
            show(t.callit, '_callit');
            text(', ');
            show(s.callname, '$callname');
            text('. I’m… destined to serve you, ');
            if (t.sex === 1) {
              text('as a brother and friend, forever');
            } else {
              text('with my body, forever');
            }
            text('.');
          });
        }
        text(' ');
        if (t.rano >= 6) {
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
        }
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.rano === 6) {
            if (t.sex === 0) {
              text('I want to serve you with my body – forever. You are my sole purpose in life, ');
              show(s.callname, '$callname');
              text('.');
            } else {
              text("I am your servant. That's all that matters for me, Sir.");
            }
          }
          text(' ');
          if (t.rano === 7) {
            if (t.sex === 0) {
              text('Th… This filthy little slut just wants to service you, ');
              show(s.callname, '$callname');
              text('.');
            } else {
              text('I am your eternal brother, my Lord. And my service to you is all I want in life.');
            }
          }
          text(' ');
          if (t.rano === 8) {
            if (t.sex === 0) {
              text('I am yours, forever, and serving you is my only purpose in life.');
            } else {
              text('My only purpose is to continue serving you, my Lord.');
            }
          }
          text(' ');
          if (t.rano === 9) {
            if (t.sex === 0) {
              text('I only want to continue serving you with my body, ');
              show(s.callname, '$callname');
              text(". That's all that matters to me.");
            } else {
              text('Lord commander! You are my only calling in life.');
            }
          }
          text(' ');
          if (t.rano === 10) {
            if (t.sex === 0) {
              text("I… I want to continue serving you with my mouth, my pussy and my ass. That's my destiny");
              if (t.masterlove <= 19) {
                text(' (faint shiver of disgust)');
              }
              text('.');
            } else {
              text('Serving you and your family is my sole purpose in life, Lord Commander!');
            }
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
        html(' <em>The only thing I dream about is serving you, my Lord.</em> ');
      }
      text(' ');
    }
    text(' ');
    if (s.scarefactor >= 2 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 89) {
      text(' ');
      el('b', {}, () => {
        el('em', {}, () => {
          text("Because you've been awkward or said something that has upset ");
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(', your ');
          show(t.callit, '_callit');
          html(' is hesitant to discuss this with you. <br><br>Try again tomorrow or in a few days!  ');
        });
      });
      text(' ');
    }
    text(' ');
    if (
      s.scarefactor <= 1 &&
      s.willpower >= 1 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 89 &&
      s.hopessaidno <= 0
    ) {
      text(' ');
      if (s.masterlove <= 9) {
        text(' ');
        if (s.willpower >= 60) {
          s.descroll2 -= 1;
        }
        text(' ');
        if (s.willpower >= 40) {
          s.descroll2 -= 1;
        }
        text(' ');
        if (s.willpower <= 19) {
          s.descroll2 += 2;
        }
        text(' ');
        if (s.descroll2 <= 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Do you really fucking care? Just leave me alone, asshole! I have other stuff to do.</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'I don’t wanna discuss that with you. You don’t care about me, you just wanna use me. Asshole.</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I don’t want to discuss that with you!</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I… really don’t know and I don’t want to talk to you about it.</em>');
        }
        text(' ');
        if (s.descroll2 >= 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I… I don’t know. Do you really care?</em>');
        }
        html('<br><br>');
        el('b', {}, () => {
          el('em', {}, () => {
            show(s.girlname, '$girlname');
            text(' is reluctant to share anything about ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' hopes and dreams. You need to raise ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' affection if you want to learn more. ');
          });
        });
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 10 && s.masterlove <= 39) {
        text(' ');
        if (t.status >= 4 && t.status <= 7) {
          text(' ');
          el('strong', {}, () => {
            show(t.npc.girlname, '_npc.girlname');
            text(':');
          });
          html(' <em>Commander? I don’t believe I want to discuss that.</em> ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I don’t know. A fresh start perhaps? (Shrugs).</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('To be honest, I don’t really know… To get out of here one day? ');
              if (t.girlid === 10) {
                text('Heading back to the Academy would be my first choice.');
              }
            });
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('I don’t want to discuss that right now. I don’t feel anything, I guess? ');
              if (t.girlid === 1) {
                text(
                  "Oh. There's a job position open at the Tillingasts here in Redhaven. If you'd ever decide to release me, I believe I'd go there. They're offering four dollars per day plus lodging and food.",
                );
              }
            });
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Dunno… What do you want me to say? (shrugs)</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                '(Shrugs) I don’t know, okay? Maybe… save up for my own place. I don’t wanna be stuck here for the rest of my life.</em>',
            );
          }
          text(' ');
        }
        html('<br><br>');
        el('b', {}, () => {
          el('em', {}, () => {
            show(s.girlname, '$girlname');
            text(' seems reluctant to share anything vital about ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' hopes and dreams. You need to raise ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' affection if you want to learn more.');
          });
        });
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 40 && s.hopessaidno <= 0) {
        text(' ');
        include('GirlHistory');
        text(' ');
        s.event2 = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (
      s.hopessaidno >= 1 &&
      s.scarefactor <= 1 &&
      s.willpower >= 1 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 89
    ) {
      text(' ');
      if (s.masterlove <= 9) {
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Why do you fucking ask me again? I don’t wanna discuss this with you. You’re just a sick pervert trying to break me down!</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Just leave me alone. You’ve crushed my hopes with this… sadistic thing you try to dominate me with. Asshole!</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Stop trying to be friendly! I know you’re your real intentions are. You’re just trying to break me down!</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Just leave me the fuck alone, okay? If I tell you again, I know you’ll just try and make me cry. Asshole!</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Just stop it! I’m not gonna let you disappoint me again…</em>');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 10) {
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>You’re so mean. I don’t wanna talk to you. You’ll just make me sad again.</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Why do you ask when we both know you’ll just give me a mean response again?</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Leave me alone, okay? You’re just gonna be mean again.</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Don’t ask again, please.</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'I’ve given you my answer. You’ll just answer back with meaner words, and I don’t wanna hear them.</em>',
          );
        }
        text(' ');
      }
      html('<br><br>');
      el('b', {}, () => {
        el('em', {}, () => {
          text("You've been disrespectful to ");
          show(s.girlname, '$girlname');
          text(' and ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' currently refusing to discuss ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' hopes and dreams with you. Try again tomorrow.  ');
        });
      });
      text(' ');
    }
    text(' ');
    s.hopesanswer = true;
    text(' ');
  }
  text(' ');
  if (s.action === 9) {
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
    if (s.willpower >= 40) {
      s.chance -= 10;
    }
    text(' ');
    if (s.willpower <= 19) {
      s.chance += 15;
    }
    text(' ');
    if (s.willpower <= 3) {
      s.chance += 30;
    }
    text(' ');
    if (s.willpower <= 0) {
      s.chance += 50;
    }
    text(' ');
    if (s.traitjaded >= 50) {
      s.chance -= 10;
    }
    text(' ');
    s.daycount += 1;
    text(' ');
    addmins(6);
    text(' You try to scold ');
    show(s.girlname, '$girlname');
    text(' by using degrading words in an attempt to raise ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('his');
    }
    html(' obedience. <br><br>');
    t.mani = true;
    if (s.girlid === 1) {
      text(' ');
      if (s.descroll3 === 1) {
        html(
          '<b>You:</b> <em>' +
            'That’s never gonna happen. A slave-girl like you will have to live this life forever. Grow up and accept it!</em>',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        html(
          '<b>You:</b> <em>' +
            "With that childish attitude, the colonists will surely enslave and ass-fuck you for the rest of your life! Better stay here, with your real master and be content with what you have. Wouldn't like to be a gritter, or a floor crawler at Furry's, would ya?</em>",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        html(
          '<b>You:</b> <em>' +
            'Stupid. You’re living in a fairytale. You’ll never be able to reach the colonies. It’s too far away. The best thing you could do is to stay here and serve your master instead.</em>',
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        html(
          '<b>You:</b> <em>' +
            'Those lips of yours talk such nonsense. They should be wrapped around my cock instead of uttering childish dreams. Accept that and get on with your life.</em>',
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        html(
          '<b>You:</b> <em>' +
            "Haha, you’ll never be able to reach the colonies. You’ll probably get yourself enslaved again before even gettin' to the docks. Stupid! </em>",
        );
      }
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('has');
        } else {
          text('have');
        }
        html(' decreased!  <br><br>');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Stop being such a jerk! Just leave me alone!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>That was very mean! Shut up! I don’t wanna talk to you!</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Sobbing) Stop being such a fucking asshole! I hate you!</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Sobbing) Just stop it! You’ll see! I’ll get there one day, and I’ll send you a postcard!</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Fucking jerk! Just leave me alone…</em>');
        }
        text(' ');
        s.scarefactor += 1;
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Sobbing) Stop it… Just… stop it…</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              '(Sobbing) (Long pause) I… I guess you’re right. I’ve always been such an idiot… Never mind what I just said.</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Crying) I… I guess you’re right, I’m just a little girl wanting too much. </em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            "Except for a series of soft sobs, the girl remains silent. She's unable to respond to your disparaging statements. ",
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              "(Crying) Okay! I get it. I’m just a stupid little girl. Fuck… I just… I just like to dream, alright? Can't your slave at least be allowed to do that?</em>",
          );
        }
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 5;
        text(' ');
        s.scarefactor += 1;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 2) {
      text(' ');
      if (s.descroll3 === 1) {
        html(
          '<b>You:</b> <em>' +
            "Haha! Look what that business did to you! No, you would be the last person I would listen to. Instead of giving foolish advice, your mouth should really be wrapped around your master's cock. Serving it. Accepting it. </em>",
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        html(
          '<b>You:</b> <em>' +
            "And we all know how the story ended. You've gone out of business and are now my little fuck-toy. Good job!</em>",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        html(
          '<b>You:</b> <em>' +
            'Haha, you’re such a childish little girl. Your mouth is just a hole to dump my cum in, not talking about business. Leave that to the ones who really know the trade.</em>',
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        html(
          '<b>You:</b> <em>' +
            'You’re entertaining to listen to. Haha! But in the end, you’re nothing more than a fuck-slave. Sentenced for life and devoid of all rights. Better stay that way, so no one else ends up as a cum-dumpster.</em>',
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        html('<b>You:</b> ');
        el('em', {}, () => {
          text('Haha… Sweet, little ');
          show(s.girlname, '$girlname');
          text('. You do entertain me. Both with your ');
          if (s.age <= 19) {
            text('teenage');
          }
          text(' body and with your fairytales.');
        });
      }
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('has');
        } else {
          text('have');
        }
        html(' decreased!  <br><br>');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Aah… Fuck you! Asshole.</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Never mind. I know what I’m talking about! I’ve run that business for many years! Asshole. It’s your loss!</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Fuck. Just leave me alone, okay? Idiot.</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>It’s your loss! Stupid not to listen to me!</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Fuck this. Never mind. I know what I’m talking about.</em>');
        }
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
        s.scarefactor += 1;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Sobbing) Just... Aww, fuck! Leave me alone, please!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Sobbing) I’m… I’m not gonna listen to that… You cannot mean it.</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              '(Sobbing) Perhaps… I know… You’re right. I’ve done one huge mistake and I’m gonna pay for it for the rest of my miserable life.</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Crying) I guess… I guess you’re right. I’ve fucked up. I’m fucked!</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Sobbing) (Long pause) I… I know I’m fucked. It’s so silly… I know… Just forget about it.</em>');
        }
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 5;
        text(' ');
        s.scarefactor += 1;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 3) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text('Learning? Haha, the only thing you need to learn is to get better at blowing my cock!');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            ' Don’t bother. You’re a slave, and your place is between my legs with my dick down your throat. Haha, learning and education. Stupid…',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'Yeah, I’m gonna homeschool you, but it’ll involve lectures on sticking your butt out and how to deepthroat my shaft!',
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text('Yeah, I’m going to lecture you. In the art of pleasing a man with your body!');
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            'That’s just stupid. You’ll never become a researcher! Your place is on all fours, blowing cock and washing my floor!',
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('has');
        } else {
          text('have');
        }
        html(' decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Fuck you. Get lost, okay!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Stop speaking to me like that! Jerk!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('You’re really mean! I won’t listen to you!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('I… I hope you’re joking. I’ve had enough of blowing selfish, girl-degrading cock to be honest!');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('I won’t listen to you! I know I’m better than this.');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
        s.scarefactor += 1;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('That’s… a horrible thing to say… But perhaps you’re right…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "I… I don’t know what to say… Perhaps you’re right… I’m nothing more than a simple cock-slave. That's my destiny…",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I don’t know… Maybe you’re right…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Well… I’ve always been a dreamer… Perhaps you’re right. But that was a really mean thing to say.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            html(
              'That was really mean… But… But perhaps you’re right. Perhaps I should know my place. <br><br><b>' +
                'You:</b> <em>Yes. A good girl do knows her place, and it’s not at the Academy!</em> ',
            );
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 4) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text('New Eden is for dreamers! Your choice to move here ended that dream. You’re stuck with me!');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('I forbid you to go there. You’re here with me, and I’m just fine with things as they are!');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'Stupid dreams… You’d probably die on the way there, or get captured and gang-banged by raiders. You’re better off with me!',
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            'New Eden is not a place for me, and I refuse to take you there. Living here is just fine, and since I’ve saved you, you’ve forfeited your right to decide such a thing.',
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            'Sorry girl, you’re stuck here with me. Living as a servant in The Great City is better than trying your luck in that destitute place of dreamers!',
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('has');
        } else {
          text('have');
        }
        html(' decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            html(
              'I’ll live there some day. I know it! <br><br><b>You:</b> <em>' +
                'Haha, yeah, when you’re 40 years old and I’ve grown tired of you!</em> ',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('No, I don’t believe you! I’ll be with my family again soon!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Don’t speak like that. I know I’ll return there someday.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Stop it! I know I’ll return someday.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            if (s.willpower >= 20) {
              text('Fuck you');
            } else {
              text('Don’t speak like that, please');
            }
            text('. One day, I know I’ll return!');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
        s.scarefactor += 1;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text("I guess… I guess I'm just a girl with vivid fantasies. Perhaps I'm stuck here.");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("Sigh… Maybe you're right… Maybe I'm too unrealistic.");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("You're my only hope in getting there… So I guess I'm stuck in this godforsaken city forever. Nice… ");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              "You're really honest… Well, I guess you're right. It's too dangerous and too expensive for me to even try.",
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            text("I guess you're right… Perhaps I should just accept how things are and start from there.");
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 5) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            "I might take you along for a trip, but that'll not be as my adventure partner. You'll be my tent-slave, cum-bucket, and cook. Haha!",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            "The only thing I'll take you on, is a ride of perverted and animalistic sex! I know you like that more than anything else! Haha!",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text("The only trip you'll ever get is on my dick, shoved deep inside your pussy!");
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            "Your place is here, not out there. You're too expensive to risk losing on an expedition. I've invested a lot of fucking cash in that sweet body of yours!",
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            "Your place, Piper, is as a slave in my household and nothing more. The only trip you'll take is in your imagination, when I tell you about my adventures during a blowjob!",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('has');
        } else {
          text('have');
        }
        html(' decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Alright. I understand, ');
            show(s.callname, '$callname');
            text('. (Sarcastic smile).');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("Okay, the wise has spoken. (Sarcastic smile). I'll adhere to your words.");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              "Let me talk to you about Mr. Fallon, my first master. I served him adamantly, because he gave me what I desired. I'll do the same to you if you treat me like a prized possession.",
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              'A slave will do her best if also her master provides for her. Not just with cum down her throat. But also by stimulating her life and filling it with unexpected flavors.',
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Alright, ');
            show(s.callname, '$callname');
            text('. But know that a happy slave is a good slave, so you better treat this one good. ');
          }
          text(' ');
        });
        text(' ');
        s.scarefactor += 1;
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 3;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text("I'm sorry if I've offended you with my dreams. My desire is only to serve you.");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "I know, I know my place is not out there. Let me make it up to you. I'm really sorry if I've offended you, ",
            );
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("Sorry, I know you're right. Please, punish my mouth for talking about such selfish desires. ");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              "Yes, I know. That was really selfish of me. You're right, I'm your servant and I should know my place. I'm just talking nonsense.",
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            text("I didn’t mean to offend you. I'm happy with how things are, ");
            show(s.callname, '$callname');
            text('. With your cock deep down my throat.');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 6) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            "Haha, the only walk you'll ever get is between my kitchen and my bed. Dream on. I saved you from getting a daily gangbang at that laundry and I want you to show some gratitude for that.",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            "A normal life? Haha, that's only for very, very lucky girls. You're lucky enough you ended up here. I'm gonna use you however I please. You'll make this your home, and it might not be too unpleasant if you just behave properly.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "Haha, visiting the movies? We'll do that someday, but you might have to give me a blowjob midway through the show.",
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            'Playing games? The only play I have in store for you is when both of us are naked. Involved in intimate matters. Then you can play. I promise.',
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            "You stopped having a normal life the moment you wrote that document with Mr. Cyker. Now you're property. And you should behave like property.",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('has');
        } else {
          text('have');
        }
        html(' decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Damn you for speaking such words! I refuse to become that girl!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              'Just because you saved my ass from that laundry shop doesn’t mean you can use me however you like! Stop speaking like that!',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("That's just wrong! Where's your decency? You're just like all the other assholes in this city.");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text("I won't listen to you. You're just a perv, like all other guys.");
          }
          text(' ');
          if (s.descroll2 === 5) {
            text("You're such an idiot speaking to me like that. I'll never become that girl, you hear?");
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower >= 5) {
            text(' ');
            if (s.descroll2 === 1) {
              text('I… I don’t know what to say… I guess I owe you. (Sobbing)');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('I don’t know what to say to that… Please, I just want to… I just want everyone to be happy.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "Well I guess I owe you for what you did to me. I hope you'll not treat me worse than the Pantoons…",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("(Sobbing) I promise I'll behave…");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text(
                "You're really mean. But… I guess this is my destiny. To serve men. I don’t seem to be able to get myself free from that duty.",
              );
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text("I… I know that you're my master. I'll behave. Don’t worry.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Yes, ');
              show(s.callname, '$callname');
              text('. Of course.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('You… You don’t have to worry, ');
              show(s.callname, '$callname');
              text(". I'll do my duty.");
            }
            text(' ');
            if (s.descroll2 >= 4) {
              text("I'll be yours forever. I'll behave and be good, I promise.");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 7) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            "Haha, you're a feisty little rebel, aren’t you? Well, in this household, I'll never allow something like that. Do you understand?",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            "You're fighting dragons. Pathetic. You're just a small girl in a large, dangerous world. Good thing for you that you ended up with me. I'll put a leash on you.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text("You need a leash. Like a dog. You're barking too loud.");
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            "Haha! You're funny. That was probably the most pathetic, naive thing I've ever heard. Good thing you're with me.",
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            "A little rebel. Trying to overthrow the Mastersphere. So cute. So stupid. Good thing I have a leash on you. You're gonna stay here for the remainder of your life! And there will be no such foolishness. ",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        el('b', {}, () => {
          el('em', {}, () => {
            show(s.girlname, '$girlname');
            text(' remains unaffected by your harsh words.');
          });
        });
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Just… Just leave me alone, okay!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Fuck you too. I don’t wanna talk anymore.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("You're… nah, I don’t wanna waste my energy on you.");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Fuck you, okay? Just leave me alone.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text("You can't talk to me like that. I'm a grown woman. Not some child you can boss around.");
          }
          text(' ');
        });
        text(' ');
        s.masterlove -= 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text("I… I guess you're right… I don’t know…");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("I… I don’t know what to say… Maybe you're right.");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("Stop it. Maybe you're right. But… I refuse to lose hope.");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text("You're really cruel. Maybe you're right. I don’t know… Ah, fuck this.");
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Why are you so cruel? Just… Just shut up, okay… And leave me alone.');
          }
          text(' ');
        });
        text(' ');
        s.happiness -= 5;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 8) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            'Haha, I might let you sing, if I need the cash. But that cute mouth of yours must prioritize another chores first, and you know what that is.',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('So you wanna be a famous popstar singer, right? Never gonna happen!');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "Such sweet, innocent dreams. You must think highly about yourself. Well, it's not gonna happen. That mouth of yours is too busy serving me, so you can drop all that shit and move back to reality.",
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            "Haha! You're good, but not that good. Your purpose is serving me, and nothing else. Learn to accept that.",
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            "Nobody wants a slave-gone-tribalist! Forget it. You're my servant and there are so many other duties you should focus on here in life. Performing is not one of them, other than in bed with me.",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('have');
        } else {
          text('has');
        }
        html(' decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text("Stop speaking like that! You're pathetic!");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("You're cruel… Just… Just leave me alone, okay!");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I will not listen to you. I know I can be Ikaanos most famous singer if I just put my mind to it.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              "My past life has given me such strength and devotion to what I'm good at. Your despicable words will not crush my dreams. Asshole.",
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            text("What a mean thing to say! You're pathetic. Leave me alone.");
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text("(Sigh) Maybe you're right… Maybe I'm worthless…");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("Why… Why do you speak like that? Maybe… Maybe you're right… I'm nothing. I'm nobody.");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("I… I don’t know what to say. Maybe you're right.");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text("That was really mean… (sobbing) But… Maybe you're right. I'm worthless.");
          }
          text(' ');
          if (s.descroll2 === 5) {
            text("(Sobbing) You… Why are you so cruel? Well, maybe you're right. Maybe people would just laugh at me.");
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 3;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 9) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            "Looks like your other boyfriend spoiled you. Well, that's not gonna happen here. You're gonna serve me, naked, without your belly full of candy. Is that understood?",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            "That's an unhealthy life. And expensive. Not gonna happen here. Forget it. Maybe I should increase your chores! Hah, lazy putas are not something I like.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "Maybe your last boyfriend spoiled you, but that's not gonna happen here. I don’t want you getting fat, and I certainly don’t want you eating up all my hard-earned dollars. The only treat you'll get is what I squirt from my hardon.",
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            "Forget it. Gruel, hard labor, and a throbbing hardon is all you'll get in life livin' here with me. Better get used to it, puta! ",
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            "Aww, my black-haired little angel. You're not gonna stuff that belly full of sweets around here. Forget it. And fancy clothes? Hah, you'll be walking around mostly unclothed from now on.",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('have');
        } else {
          text('has');
        }
        html(' decreased!  <br><br>');
        if (s.willpower >= 40) {
          s.descroll2 -= 1;
        }
        if (s.willpower >= 60) {
          s.descroll2 -= 1;
        }
        if (s.willpower <= 30) {
          s.descroll2 += 1;
        }
        if (s.willpower <= 20) {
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
            text("Hey, pendejo! Don’t fuck around with me, okay? You'll be fucking sorry.");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("You're gonna regret your words, hombre. Fucking asshole.");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Are you for real? Asqueroso! Leave me alone!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text("You're not right in the head. Please, stop speaking to me like that.");
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text("Stop speaking like that to me, okay! You're an idiot.");
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        if (s.willpower >= 40) {
          s.descroll2 -= 1;
        }
        if (s.willpower >= 60) {
          s.descroll2 -= 1;
        }
        if (s.willpower <= 30) {
          s.descroll2 += 1;
        }
        if (s.willpower <= 20) {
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
            text("You're pavoroso… And disgusting… Just… Leave me alone. Okay!");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("Fuck… Okay, okay, I get it. I know I'm your esclava. You don’t have to shove it up my face.");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Maybe your right… Maybe I should just get used to my new life here… With… you…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text("I… I don’t know what to say… I guess… You're right… I've lost everything.");
          }
          text(' ');
          if (s.descroll2 >= 5) {
            text("I'm sorry if I have dreams, okay… I guess you're right, I have nothing left.");
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 10) {
      text(' ');
      s.descroll2 = random(1, 5);
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            "The Academy? Nah, too expensive. You're stuck here with me. I heard you're pretty comfortable being a prisoner so that shouldn't be too bad for ya.",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            "You're not gonna fill that cute little head of yours with mathematics. The only thing circulating in there should be an image of your master's hardon. The Academy is too expensive.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            "Don’t bother with science. You need to focus on your master and how to pleasure him. That's your main calling in life. I have a signed document bonding you to me!",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'Young girls like you shouldn’t work their heads around science and mathematics. No, focus on me. On my household. Focus on pleasuring your master with your body and with your labor.',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          text(
            'All that science shit will only make you depressed. No, your focus here in life is your master, and how to properly pleasure him.',
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        html('<br><br>');
        include('Fail');
        text(' You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('have');
        } else {
          text('has');
        }
        html('  decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text("Absolutely not. I know my calling in life. And it's not as some… teenage whore!");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "You really know how to bring down the mood. I'm not gonna listen to you at all. I know what's best for me.",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("I'm not gonna stay here as your whore if that's what you think. I have a higher purpose in life. ");
            if (s.descroll3 !== 1) {
              text("I've been through something awful, but that has just made me stronger.");
            }
          }
          text(' ');
          if (s.descroll2 === 4) {
            text("I'm not gonna listen to you. I know what's best for me and I'm aim for it.");
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Please, I tell you what I want and this is the response I get? Nah, are we done here?');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text("Maybe you're right… I was expelled after all… The master's never gonna see me as one of their own.");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "Maybe… Maybe you're right… My mind is not sharp enough… I've made some bad choices and now they're stuck with me.",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('I guess… Maybe your right. I have no chances left…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              "I guess I'm screwed. I signed with the wrong party and now my life in the academic world is over. For good.",
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            text(
              "Yeah… I… I guess you're right, in away. I'll give you that. And I'm probably not bright enough anyway.",
            );
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 3;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 11) {
      text(' ');
      s.descroll2 = random(1, 5);
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 === 1) {
          if (s.daysa <= 9) {
            text(
              "(Laugh) you're wonderful. Barely 18 but still speaking like a grown woman. It's too bad you're so cute. Some people will surely fall for all that nonsense. But not me. In this household, we follow my rules. Here, every little girl needs to learn her place.",
            );
          } else {
            text(
              'Nah, all that is just childhood fantasies. A little girl who got carried away and just managed to kill a dozen of her friends on a sacred mission that was bound to fail. Now find your penance working your remaining years as my servant.',
            );
          }
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            "(Laugh) that's nonsense. All good you ever did was to kill a bunch of your friends on a foolish mission. No. You're gonna stay here with me until that cute little mouth of yours learns how to say \"yes ",
          );
          show(s.callname, '$callname');
          text(', do you want to fuck my pussy again?"');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            "You gotta skip all that freedom crap, okay? You've wasted your life away! All good that slim Italian body will ever do is working as my sex slave. Better get used to it!",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            "Hey, honey, listening to all these stories is fantastic, but you gotta face the facts. You're just a young, foolish girl who managed to recruit a group of guys who only wanted to get inside your panties. It's nonsense. ",
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          text(
            "I'm very happy to have you here with me, the famous Aria Bianchi. But I still see we got some work to do in regards to your attitude. All this freedom nonsense has to go. Okay? You'll be a well-drilled little obedient slave in a couple of years. I promise. ",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('have');
        } else {
          text('has');
        }
        html('  decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower >= 25) {
            text(' ');
            if (s.descroll2 === 1) {
              if (s.daysa <= 9) {
                text(
                  "(Laughs) You're pathetic. Yeah, I might be young, but I've experienced more than what most Ikaanians ever have. I've seen the truth. … Too bad some are too busy dealing with themselves to wake up.",
                );
              } else {
                text("(Shivering voice) You're pathetic. A Spheremaster's dog. Get lost, will you?");
              }
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                "If I hear that fucking attitude from you again, I'll… I'll cut your fucking dick off and make you eat it! ",
              );
              s.defcount += 1;
              t.def = true;
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('(Sobbing) Fucking asshole. Don’t ever speak like that again, okay? ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                "You have no fucking idea what you're talking about. Just a lay-ass Ikaanian who thinks he's the Master of Raana. Get lost.",
              );
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Haha, in your dreams. ');
              if (s.masterlove <= 49) {
                text('Asshole.');
              }
              text(' That shit will not work on me, okay?');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              if (s.daysa <= 9) {
                text(
                  "I… I will not… I refuse to do that, okay? I'll work for you, but you can never take away my dreams, okay?",
                );
              } else {
                text("(Sobbing) Stop it! You're really mean. I just want to be left alone, okay?");
              }
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("Stop speaking like that! (Sobbing) You're really cruel. A fucking asshole!");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Stop speaking like that… Please… You can take my body, but you'll never own my soul!");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('I refuse to listen to you. Please, just leave me alone.');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text(
                "That's so unfair… (Sobbing) Why do you have to be such an ass? I want to be left alone now, okay? ",
              );
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower >= 25) {
            text(' ');
            if (s.descroll2 === 1) {
              if (s.daysa <= 9) {
                text(
                  "Alright, I get it. You paid a fucking huge amount for me. But that was a risk investment, and I don’t think you'll get what you expect in return.",
                );
              } else {
                text('(Trembling voice) Don’t you ever talk about my friends like that again, okay? Don’t!');
              }
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Fuck… Stop speaking like that! ');
              if (s.masterlove <= 49) {
                text("You'll never get inside my pants, okay?");
              } else {
                text('I didn’t know you could be such a dick. (Faint sobbing)');
              }
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Please don’t speak to me like that. Okay? You're… Disgusting..!");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('(Laughs) you… You don’t understand shit, okay? Leave me alone, please.');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text(
                'Drilled? I think you have to drill something into your skull… (Faint sobbing)… Please, just… Just leave me alone.',
              );
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              if (s.daysa <= 9) {
                text('Okay… I… I get it… But… I… Please, just leave me alone…');
              } else {
                text(
                  "(Sobbing) I… I guess I should've done things differently… But it's too late now… Fuck, why did you have to say that?",
                );
              }
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                '(Long sigh) I… I don’t know how to respond to that… You can rape me all you want, but my soul will never be yours.',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('(Sigh) I… I don’t know what to say… Please, can you… just leave me alone?');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I… I guess you're right. I've been such a fool and… Now all those people are dead.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text(
                "(Long pause) I guess… I guess I've been a foolish girl… Involving friends… That got killed because of me. Please, I need some time alone… Okay, ",
              );
              show(s.callname, '$callname');
              text('?');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        s.happiness -= 5;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 3;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 12) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            "(Laugh) start up a business? The only business you'll be involved in is my prostitution ring, offering your cunt, ass and mouth to paying customers. Is that understood?",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            "Are you serious? I paid big money for you. And you're gonna earn that, times ten, before we could even consider doing anything with your old father.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            "Haha, that old man? You'll just be lost and confused if I released you. No, you're with me. Leave your old life behind.",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            "Haha, a lonely girl and an old man? With all those raiders in Marston Swamps? You'll just end up as their rape pet. Stop those childhood fantasies, okay?",
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          text(
            "You're funny. Haha… No, you, dear Mai-Lynn is just a simple slave, and that's all you'll ever be. Understood?",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('have');
        } else {
          text('has');
        }
        html(' decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Oh, you speak such vile words. Please, just leave me alone.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Sorry… I don’t… I don’t like your cruelty… Could I be left alone?');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'I cannot except that, sorry. (Faint sobbing) One day, I will be free. And I will return to my father.',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('I am in fact a strong girl. I can manage. Trust me. Was it something else?');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('You don’t know my plans, Sir. If you excuse me. I have some chores to attend.');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              "(Gasp) I… I don’t know what to say… Maybe you're right. Sorry. But… But please, don’t do that to me. I'll be more obedient. I promise! No more dreams.",
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("I… I'm sorry if I've been dreaming too much. I will earn my own upkeep. And more. I promise.");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("(Sobbing) Sorry… Maybe you're right… I… I need to focus on what lies ahead instead.");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              "I guess that's… What… I guess you're right. Sorry for being so… unrealistic. I will improve. I will be more obedient.",
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('(Gasp) Y… Yes, ');
            show(s.callname, '$callname');
            text('. I understand. And I will stop dreaming. It was wrong of me to have such foolish thoughts. ');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 14) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.broway === 11) {
          text(' ');
          if (s.descroll3 <= 2) {
            text(
              "Maid? Are you for real? The only thing you'll ever be good at is as a fuck-hole, tied to the rack down in our basement.",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              "You're not good enough for that. Right now, you're just a fuck-hole and a cum-dumpster. We'll see about your maidly dreams once go learn something useful for once in your life.",
            );
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text(
              "All that sounds really fancy, but you're not good enough. I don’t think I want to let you loose just yet, with all that responsibility. ",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.broway === 13) {
          text(' ');
          if (s.descroll3 <= 2) {
            text(
              "Haha, scholar? You're a maid, bed slave and a gardener. Forget about all that. Your brain is not quick enough.",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('I don’t think you have the brains for that. Sorry, ');
            show(s.girlname, '$girlname');
            text(". You're a maid. Nothing else.");
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text(
              'Haha, a scholar. Are you for real? Why don’t you aim for an Astro-traveler? Or a quantum physicist? Haha… Stupid…',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.broway === 12) {
          text(' ');
          if (s.descroll3 <= 2) {
            text('Ehm… What? Haha. ');
            show(s.girlname, '$girlname');
            text(
              "… You're a small girl. You should stay away from all that involves fighting. No, I got better use for you here. In the kitchen. In my bed.",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text("Haha, so cute. Ikaanos top gladiatrix. Well, that'll remain a dream. You're not fit for fighting.");
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text(
              "Haha, you're so funny. No, fighting is not your alley. Being a maid, bed slave and gardener, on the other hand… Now that's your future. Until you grow old.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.broway === 14) {
          text(' ');
          if (s.descroll3 <= 2) {
            text(
              "Mmh… I like what I hear. Too bad you're such a worthless fuck-slave. We need to train you better. Down in the dungeon.",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              "That all sounds good, but you're far away from knowing how to really, really serve a man. I'll teach you. One day, you'll be a perfect sex slave. I promise.",
            );
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text(
              "Haha, you have no idea what I have in store for you. You're still worthless. Even with your tight, little pussy. But we'll change that. Just give me time, and lubricants. Haha…",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.broway === 15) {
          text(' ');
          if (s.descroll3 <= 2) {
            text(
              'Well, I might let you follow me outside, but only to act as my tent slave and fuck toy. Your dreams are so childish… Haha…',
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              "Nah, I don’t like my bed slaves full with red mosquito bites. You're gonna stay here, cleaning my rooms, having that ass ready for your Master.",
            );
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text(
              "Haha, like a real Rambo-chick. No, sorry to disappoint you. You're not good enough. You're a maid, bed slave and maybe, just maybe a gardener. And that's the only green stuff you'll ever see.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.broway >= 21) {
          text(' ');
          if (s.descroll3 <= 2) {
            text('Oh by the Moons. A new Mrs. Keenan. You gonna save all those children? Haha… Sweet ');
            show(s.girlname, '$girlname');
            text('. That orphanage is just a breeding chamber for future slaves. Better accept that.');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              "Haha… You're so cute. And so childish. All those kids will end up in slavery. Just like you did. And it will continue like that. For generations. Better just accept that, pick up the broomstick and stick your ass out. That's all you're good at.",
            );
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text('Oh, sweet, sweet ');
            show(s.girlname, '$girlname');
            text(
              ". You're so… childish. That'll never happen. That place continues to be a breeding ground for future slaves. That's how orphanages work. Understood?",
            );
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('have');
        } else {
          text('has');
        }
        html(' decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Please… Stop speaking like that… Okay… Just… Please, leave me alone…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("I'm not gonna listen to you. You're just a mean… Ah, never mind.");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("I'm not going to listen to you… Okay… I have other chores to do. Excuse me.");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Why are you so mean? Ah, never mind.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Stop speaking like that. I don’t like it!');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text("(Sobbing) Maybe you're… Right… Fuck… I have some chores to do. Excuse me.");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('(Sobbing) Pl… Please… I… I don’t… No…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Stop… Please… Stop speaking… Like that to me… (faint sobbing)');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Why… Are you so… cruel? Please… just leave me alone…');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('(Sobbing) No… Please, you don’t mean that… ');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 99) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text('xx');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('xx');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text('xx');
        }
        text(' ');
        if (s.descroll3 === 4) {
          text('xx');
        }
        text(' ');
        if (s.descroll3 === 5) {
          text('xx');
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('have');
        } else {
          text('has');
        }
        html('  decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('xx');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('xx');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('xx');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('xx');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('xx');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('xx');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('xx');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('xx');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('xx');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('xx');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 15) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            "Haha? Us too, a couple? Well, you were born a sex slave, and you'll be a sex slave all your life. Don’t expect me to treat you differently. You have an obligation towards me, okay?",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            "Haha. You're so cute. The only thing you're good at is serving a man's cock. And that's what you'll continue doing, okay? Don’t get your hopes up.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "Ooh… So, the little princess is dreaming about her prince? Never gonna happen. You're useless outside the fuck-hole department. Your three openings are the only things of value I see here. I'll use them for their purpose. There are countless smarter girls with wider hips I'd choose to be my wife before you. ",
          );
        }
        text(' ');
        if (s.descroll3 >= 4) {
          text(
            "Sorry to disappoint you but my interest here is purely sexual. I'll continue using you for that purpose until I grow tired of those fuck-holes of yours. That's the grim truth. You should be happy that you have roof over your head and can sleep through the night without serving old men with smelly hard-ons at Furry's. ",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('have');
        } else {
          text('has');
        }
        html(' decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text("Haha… Sorry for showing my emotions. Won't happen again!");
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              "Ehm. Okay? Why the sudden turnaround? Fuck you! You only wanted my key. Right? Damn. I'm such a fool.",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text("You're such a disgusting person. I knew it. I got fooled again...! No mercy for little girls.");
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text(
              "Sorry if I've offended you in some way. I guess your mother never taught you about humility and emotions. Sad, really. ",
            );
            t.def = true;
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text(
              "Ehm… Yes… yes I know I have that. I'm totally at your mercy. Sorry if I offended you with my dreams. I'll never mention them again.",
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text("Of course not, Sir. I'm sorry. I know my obligations.");
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              '(Faint sobbing) Sorry… I thought… Never mind. I know my purpose. I know men like to abuse my body. You have the same right as all my previous owners.',
            );
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text("Yeah, I'm very happy for that, Sir. I'm sorry if I offended you. I'll be good. I swear.");
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 13) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            "Haha… Starting up a clinic. Are you insane? Who should pay for all that? Me? Well, maybe, just maybe, after I've pimped you for 100K on the market. Then you'll probably be old enough to not be of sexual interest any longer. Haha… ",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            "You're so cute. I'm gonna fuck that tushy of yours for a couple of years first, then we can talk about it again.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "Haha… All you girls with all your big dreams. I want something back from my investment first. And then I'm talking about young, female flesh, not some potential revenue from a private clinic. ",
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            "Haha, Caitlin… You're such a dreamer. First, I want to you to stay true to your words; open your holes, take your Master's cock, say thank you, and crawl back to your spot until I summon you again. Is that understood? Let's talk about this in a year or two. If you behave properly.",
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            "You're both cute and completely insane. Haha… a clinic. The only clinic you'll ever visit is Nika's basement, when it's time to pierce your clit!",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        el('b', {}, () => {
          el('em', {}, () => {
            text('You are unable to influence ');
            show(s.girlname, '$girlname');
            text('. Her Affection (-4) toward you has dramatically deteriorated! ');
          });
        });
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text('I… I can wait… But… Don’t speak to me like that, okay? Please!');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              "You… You don’t have to put it like that. Please… Just respect me and I'll give you everything. Just as I said I would… (faint sobbing)",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              "Of course I'll stay true to my words… But don’t speak to me like that. Being disrespectful will never lead to anything… Is that understood? ",
            );
            t.def = true;
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(
              "(Sigh)… Yes, Master, you'll get all that. We've already discussed it. But I have to say, I don’t like your tone. Please, try to be a gentleman… At least once in your life. ",
            );
            t.def = true;
            text(' ');
          }
          text(' ');
          if (s.descroll3 === 5) {
            text("(Long sigh) You're such… Such a scumbag! Just like all the other beryl gorillas around here. ");
            t.def = true;
            text(' ');
          }
          text(' ');
        });
        text(' ');
        s.happiness -= 2;
        text(' ');
        s.masterlove -= 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        el('b', {}, () => {
          el('em', {}, () => {
            text('Your hurtful remarks have a negative impact on ');
            show(s.girlnames, '$girlnames');
            text(' WILLPOWER (-3), Happiness (-3) and Affection (-2) toward you! ');
          });
        });
        html('<br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text("I… I guess you're right. It's very expensive… It's too much of me to demand that from you…");
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              "Your words are cruel but also completely legitimate. I'll take a step back. Sorry… Master (faint sobbing) if I've acted too independently. It was wrong of me seeing us as equal friends.",
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('I… I… I understand. My sexual services come first. I should know my manners.');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(
              "Of… Of course, Sir. I'm… ready… (faint sobbing) to satisfy you right now, if… you want me to? Sorry if I've behaved badly.",
            );
          }
          text(' ');
          if (s.descroll3 === 5) {
            text(
              '(Sobbing) Please, my hopes and dreams are maybe childish… I… I hope I haven’t offended you in any way. Please, forgive me, ',
            );
            show(s.callname, '$callname');
            text('!');
          }
          text(' ');
        });
        text(' ');
        s.happiness -= 3;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 3;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 16) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            "Haha. Thirst for information? Dakota, the main reason I allow you to stay here is because I like your ass. And that cute little mouth of yours. The only thirst we'll be putting to rest here is your thirst for my cum, which I know you love.",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            "Haha. You're so funny. Staying here comes at a price. You're gonna serve me, with your body, in all possible ways, not cost me money or use up expensive books. I hope you realize that?",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "You're so cute, Dakky. Thirst for information. You sound like a professor! I don’t think we can afford it, I'm afraid.",
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text("Oh? You're just a useless");
          if (s.age <= 19) {
            text(', teenage');
          }
          text(
            ' slut. There will be no information-gathering here, young lady. You got one purpose and you know what that is.',
          );
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            "You're really cute. Haha. Thirst for information. I know that mouth of yours is thirsty, but for an entirely different kind of… juice. We'll stick to that. Okay?",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('have');
        } else {
          text('has');
        }
        html('  decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text("(Sigh) You're so stupid. Stop speaking like that. Please.");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('What? Why are speaking like that? You sound just like my sister. ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Ehh… Okay. So this whole mansion thing is just a paper wall? Got it.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Fuck you. Okay? I don’t like getting spoken to like that.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text("Haha. You're funny. And an asshole at the same time. Cute (ironic smile).");
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-3)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text("I… I know. I… I do… Ehm, sorry for trying to be something I'm not. Please forgive me.");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("O… Of course, I know that. And… you know I'm happy with just the sex part. ");
            if (s.cock >= 3) {
              text('Even if your huge cock hurts me sometimes.');
            }
            text(' I just… never mind. Sorry to have brought it up.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              "Oh. Oh, yeah, I realize that. Sorry for having dreams. I'll not bring it up again. Unless you ask, of course.",
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              "(Faint sobbing) Oh… Sorry to have offended you. I didn’t mean it. I know what my purpose is and I'll get better doing it. I promise.",
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            text(
              "(Long silence) O… O… Of course, Sir. I didn’t mean to offend you. I know what my purpose is here. And I'm grateful for you saving me and everything.",
            );
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 3;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 18) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            'Stop Tuwa me, okay? You little bitch, your parents threw you out for a good reason. Now, the gods have brought you hear to get some proper training.',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            "If you call me Tuwa one more time, I'll fucking throw you over my lap and spank your ass red. Got it? No, your parents are long gone and you're here to learn some proper manners under a real, civilized houselord. Is that understood?",
          );
        }
        text(' ');
        if (s.descroll3 >= 3) {
          text(
            "(Laughter) You can forget about your parents. I'll not throw a jot at finding them. No, you and your brother have come to Ikaanos to learn some proper manners, under a real lord. Just give in and wash away that tribal filth. Okay?",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-8)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('have');
        } else {
          text('has');
        }
        html(' decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Fuck you… Tuwa!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Ha! May all the lizards eat you alive, asshole.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Never! I am a free woman and so will I remain. Asshole.');
          }
          text(' ');
          if (s.descroll2 >= 4) {
            text("Haha. Never! I'm not a simple toy for you, Tuwa. Get lost.");
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 8;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('(Sobbing) Please. I beg you. I am all alone. Don’t be so hard, T… Sir.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("I… I don’t know what to say. Perhaps you're right. (faint sobbing)");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("Please… I… I beg forgiveness if I've done something, T… ");
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (s.descroll2 >= 4) {
            text('(Sobbing) I… I get it… Okay. Just… Leave me alone. Please.');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 26) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 <= 2) {
          text(
            "Hey, homie. Stop that crap, okay? You're just a lousy tent-dweller that I don’t care about. I give you shelter because we're old friends. That's it. Understood?",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "Ow, fuck. Shut up about that, okay? Pussy? You can go court the swamp-dwellers in Marston for all I care. Went really well last time, right? My girls are pristine stock meant for me only. If you touch one of my girls, I'll rip your cock off. Got it?",
          );
        }
        text(' ');
        if (s.descroll3 >= 3) {
          text(
            "You and me are nothing alike. We used to hang, sure, but I'm a respected nobleman and you're just a sell-sword who didn’t even have his own fucking sword for crying out loud. Cut that crap. And stay away from my girls, got it?",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. His ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-15)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('have');
        } else {
          text('has');
        }
        html('  decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 2) {
            text(
              "Fuck you. And your brother! You'll end up as him eventually if you continue with that attitude. Insane and dead!",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              "Yeah, you can try, asshole. I'll claw your fucking eyes out. The little Ansie soldier down here is my most precious thing. Fuck you!",
            );
          }
          text(' ');
          if (s.descroll2 >= 4) {
            text("You're as insane as your fucking brother. Leave me alone, asshole.");
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 15;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-6)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 <= 2) {
            text(
              "Okay, okay… Understood goddamit. You're having a bad day (shivering voice). I'll… return to my chambers, Sir.",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              "(Shivering voice) Please… I didn’t mean… You know how precious that thing is. I'll stay away. I promise. Okay?",
            );
          }
          text(' ');
          if (s.descroll2 >= 4) {
            text(
              "(On the verge of crying) I… I'll not try anything, okay. Sorry if I upset you. I'm your elite soldier. Nothing more. Sorry for… everything.",
            );
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 6;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 28) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 <= 2) {
          text(
            "A life of luxury? Never going to happen. You're here with your tight little ass to serve me, in any way I want. What's your alternative? Gold-walking? I can make that happen.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "(Laughter) You're such a spoiled little bitch. No, the only thing you'll be bathing in is your own sweat after serving me. Understood?",
          );
        }
        text(' ');
        if (s.descroll3 >= 4) {
          text(
            "(Laughter) You're such a spoiled little brat. I got plans for you, and you're not gonna like it. Well, maybe after 1,000 forced orgasms – then you'll want nothing more than your Master's cock up your ass.",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-7)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('have');
        } else {
          text('has');
        }
        html(' decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 <= 2) {
            text('Yeah, try me, asshole. Get lost.');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('Playing a tough guy are we? I don’t wanna talk to you. Get lost.');
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text('Ha. I know guys like you. Big mouths. Little dicks. Get lost, looser. ');
            t.def = true;
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 7;
        text(' ');
        s.scarefactor += 2;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-3)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 <= 2) {
            text("Okay, okay, I got it. Yikes. Please, don’t hurt me. I'll try better to fit in, okay?");
          }
          text(' ');
          if (s.descroll3 === 3) {
            text("Sorry… But… But can't a young girl just dream a little? (sobbing)");
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text("(Sobbing) No, please, don’t punish me for saying all that. I get it. Okay. I'll improve.");
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 3;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 30) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 <= 2) {
          text(
            "Oh, for fuck's sake, Bud. I've had enough of your shit. You're such a dork. I let you stay here because you're a Walton. And that's it, okay? Please, your attitude is more invasive than fucking dungah moss.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "I'm not your fucking homie, okay? And definitely not your brother. Get in line like the rest, take your salary and be fucking content. Got it?",
          );
        }
        text(' ');
        if (s.descroll3 >= 4) {
          text(
            'You think I want to be a "homie" with a fucking dork? You\'re under my skin all the fucking time, BRO! Get some common sense into that thick skull of yours and stop acting like a child. Got it?',
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. His ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-18)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('have');
        } else {
          text('has');
        }
        html(' decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 <= 2) {
            text(
              "(Faint sobbing) I… I know you don’t mean that but it's fucking rude, okay, bro? I'll… be waiting for an apology.",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              "Hey, bro, what the fuck? I demand an apology, yo. I'll fucking quit if you don’t give it to me! Moon honest truth I will!",
            );
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text(
              "Hey, man, what the hell? Apologize, yo. That's not how you treat one of your best friends! I'll quit if you don’t say sorry! I swear by The Moons!",
            );
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 18;
        text(' ');
        s.scarefactor += 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-10)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 <= 2) {
            text('(Sobbing) I… I get it, yo. Sorry for being a friend…');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('(Sobbing) Okay… Okay, I get it. What did I do wrong? I can improve. I wanna be your friend!');
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text(
              "(Sobbing) Oookay… Some harsh words here. I'll take them… And learn from them. I… I don’t know what I did wrong. Please. I'm your friend, you.",
            );
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 10;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text(' ');
    if (s.girlid === 99) {
      html(' <b>You:</b> ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 <= 2) {
          text('xx');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text('xx');
        }
        text(' ');
        if (s.descroll3 >= 4) {
          text('xx');
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> You are unable to influence ');
        show(s.girlname, '$girlname');
        text('. Her ');
        if (s.traitjaded <= 49) {
          html('<strong>Happiness (-2)</strong> and');
        }
        html(' <strong>Affection (-4)</strong> toward you ');
        if (s.traitjaded <= 49) {
          text('have');
        } else {
          text('has');
        }
        html(' decreased!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 <= 2) {
            text('xx');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('xx');
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text('xx');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 2;
        }
        text(' ');
        s.masterlove -= 4;
        text(' ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your cruel remarks have a negative impact on ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-5)</strong>');
        if (s.traitjaded <= 49) {
          html(', <strong>Happiness (-5)</strong>');
        }
        html(' and <strong>Affection (-2)</strong> toward you!  <br><br>');
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 <= 2) {
            text('xx');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('xx');
          }
          text(' ');
          if (s.descroll3 >= 4) {
            text('xx');
          }
          text(' ');
        });
        text(' ');
        if (s.traitjaded <= 49) {
          s.happiness -= 5;
        }
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.willpower -= 5;
        text(' ');
      }
      text(' ');
      s.hopessaidno = 3;
      text(' ');
      s.hopesmean = true;
      text(' ');
    }
    text('  ');
    if (s.willpower >= 10) {
      text(' ');
      s.scarefactor += 2;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Fear (+1)</strong> has increased!');
      s.afraid += 1;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.action === 10) {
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
    if (s.masterlove <= 9) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterlove <= 19) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterlove >= 60) {
      s.chance += 15;
    }
    text(' ');
    if (s.willpower >= 40) {
      s.chance -= 10;
    }
    text(' ');
    if (s.willpower <= 19) {
      s.chance += 15;
    }
    text(' ');
    if (s.happiness >= 35) {
      s.chance += 10;
    }
    text(' ');
    if (s.kind >= 50) {
      s.chance += 10;
    }
    text(' ');
    if (s.hopesmean === true) {
      s.chance -= 20;
    }
    text(' ');
    s.daycount += 1;
    text(' ');
    addmins(6);
    text(' You encourage ');
    show(s.girlname, '$girlname');
    text(' and try to persuade ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    html(' that good behavior will be rewarded: <br><br>');
    el('em', {}, () => {
      text(' ');
      if (t.status <= 3) {
        text(' ');
        if (s.descroll2 === 1) {
          text("That's all gonna happen. If you behave properly and give me what I want. ");
        }
        text(' ');
        if (s.descroll2 === 2) {
          text("I will provide for you. If you provide for me and do what's expected from someone in your position.");
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            "I assure you, that's all gonna happen. But you're still in debt to me. Just pay that off first and we'll work something out.",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            "If you continue working for me, a year or two, and do what's expected, I'll guarantee you that all that'll come true.",
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          text(
            "That's no problem. As long as you do what's expected from someone in your position. I'm not a mean guy. I promise. ",
          );
          if (s.scarefactor >= 2 && s.willpower >= 10 && s.masterlove <= 74) {
            text("You might think that I'm an asshole right now, but we've just misunderstood each other.");
          }
        }
        text(' ');
      }
      text(' ');
      if (t.status >= 4 && t.status <= 8) {
        text(' ');
        if (s.descroll2 === 1) {
          text("Report anything that you suspect might hurt this household and I'm happy. Loyalty is everything.");
        }
        text(' ');
        if (s.descroll2 === 2) {
          text("Remain loyal and I can assure you there's no end to what we can accomplish here.");
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'That might indeed happen. All I ask from you in return is loyalty and diligence. Not that hard to conjure up, right?',
          );
        }
        text(' ');
        if (s.descroll2 >= 4) {
          text('As long as you display loyalty to my household, everything will turn out fine for you. I promise.');
        }
        text(' ');
      }
      text(' ');
      if (t.status === 9) {
        text(' ');
        if (t.sex === 0) {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              "I love you. You're my daughter. If you behave in a proper way, there's no end to what might happen. Okay?",
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "Just behave like a dutiful and loyal household member and everything will turn out fine for you. I promise. You're my daughter for Moon's sake! I know you have it in you.",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('If you behave like a proper daughter, everything will turn out just fine.');
          }
          text(' ');
          if (s.descroll2 >= 4) {
            text('Just continue acting like a loyal daughter and everything will be okay. I promise.');
          }
          text(' ');
        } else {
          text(
            " Just bear our household's name with pride, act loyally to your father and use diligence in everything you do and all that will come true. I promise. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.status === 10) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'Just continue being what you are – a good wife to me, and everything will turn out just fine. I promise.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            "There's no end to what we can accomplish. You and me, husband and wife. Act through that thought and all our dreams will come true.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('Just play your role as a good wife and everything will turn out just fine. I promise.');
        }
        text(' ');
        if (s.descroll2 >= 4) {
          text(
            'You have a great responsibility as my wife. Shoulder that task with diligence and everything will turn out just fine. All dreams will come true and so forth.',
          );
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><br>');
    if (s.chance <= 0 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 59) {
      text(' ');
      t.mani = true;
      text(' ');
      include('Fail');
      html('<br><br> Your remarks come out as deceptive, implying that all you want is for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(' to give more of ');
      if (t.sex === 0) {
        text('herself');
      } else {
        text('himself');
      }
      html(' and that you have no intention of staying true to your promises.  <br><br>');
      show(s.girlnames, '$girlnames');
      text(' Affection toward has not changed.  ');
    }
    text(' ');
    if (s.chance >= 1 && s.willpower >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 59) {
      text(' ');
      t.mani = true;
      text(' ');
      include('Success');
      html('<br><br>');
      el('b', {}, () => {
        el('em', {}, () => {
          text('Your statements succeed in influencing your ');
          show(t.callit, '_callit');
          text(', making ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' believe that good service will eventually lead to a better life. ');
        });
      });
      text(' ');
      t.ran = random(1, 15);
      text(' ');
      if (t.npc.masterlove >= 30 && t.npc.scarefactor <= 1) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("That's good to know.");
          }
          text(' ');
          if (t.ran === 2) {
            text('Alright. Sounds good.');
          }
          text(' ');
          if (t.ran === 3) {
            text("I hear you. I'll do my part.");
          }
          text(' ');
          if (t.ran === 4) {
            text("If that's how it is, I'll see it through.");
          }
          text(' ');
          if (t.ran === 5) {
            text("Then I'll make sure not to disappoint.");
          }
          text(' ');
          if (t.ran === 6) {
            text('I can live with that. Fair words.');
          }
          text(' ');
          if (t.ran === 7) {
            text('That gives me something to work toward.');
          }
          text(' ');
          if (t.ran === 8) {
            text("Thank you. I won't forget what you said.");
          }
          text(' ');
          if (t.ran === 9) {
            text("If there's a chance, I'll take it.");
          }
          text(' ');
          if (t.ran === 10) {
            text("Alright. I'll do what is expected of me.");
          }
          text(' ');
          if (t.ran === 11) {
            text("Then I'll keep my head down and my hands busy.");
          }
          text(' ');
          if (t.ran === 12) {
            text('Thanks. I appreciate the honesty.');
          }
          text(' ');
          if (t.ran === 13) {
            text("Of course. I'll earn it, one way or another.");
          }
          text(' ');
          if (t.ran === 14) {
            text('Sounds good. That is more than I hoped for.');
          }
          text(' ');
          if (t.ran === 15) {
            text('Thank you… I will not waste this chance.');
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>WILLPOWER (-1)</strong> has decreased! ');
      s.willpower -= 1;
      text(' ');
      if (s.kind <= 59 && t.ran >= 10) {
        html('<br><br>');
        if (t.npc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>Kindness (+1)</strong> has also increased!');
        s.kind += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 60) {
      text(' ');
      if (t.sex === 0) {
        text(' Your faithful ');
        show(t.callit, '_callit');
        html(' expresses no emotions other than perfect servitude. <br><br>');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('My… My only reward ');
            if (t.blocksex !== true && t.sex === 0) {
              text('is your cock lodged deep inside my ass, ');
              show(s.callname, '$callname');
              text('.');
            } else {
              text("is your smile after I've done my duties. I live for that.");
            }
          });
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('But… But your ');
            show(t.callit, '_callit');
            text("'s only reward should be to ");
            if (t.blocksex !== true && t.sex === 0 && t.mychild !== true) {
              text('drink your cum');
            } else {
              text("the food she's given");
            }
            text(' if she’s behaved well.');
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I am happy to serve you. That is all I want, ');
            show(s.callname, '$callname');
            text('!');
          });
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Fulfilling my duties is all my life’s about, ');
            show(s.callname, '$callname');
            text('!');
          });
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (t.blocksex !== true && t.sex === 0) {
              text('Your ');
              show(t.callit, '_callit');
              text(' needs nothing more than your hot, throbbing cock inside her.');
            } else {
              text('Your ');
              show(t.callit, '_callit');
              text(' needs nothing more than those words. I am very content with my life.');
            }
          });
        }
        text(' ');
      } else {
        text(' Your ');
        show(t.callit, '_callit');
        html(' gives you a nod of genuine appreciation.<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(" <em>We're all good, brother. Thank you for everything.</em> ");
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 4) {
    text(' ');
    s.daycount += 1;
    text(' ');
    addmins(6);
    text(' You inquire about ');
    show(s.girlnames, '$girlnames');
    text(' feelings about ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    text(' ');
    show(t.callyou, '_callyou');
    html("'s generosity.  <br><br>");
    if (s.willpower <= 0) {
      text(' ');
      show(s.girlname, '$girlname');
      html(' responds quickly and accurately, giving you exactly what you want: <br><br>');
      if (t.sex === 0) {
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Well, I… I really love you, ');
            show(s.callname, '$callname');
            text('.');
          });
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Your ');
            show(t.callit, '_callit');
            text(' is very deeply invested in you, ');
            show(s.callname, '$callname');
            text('. How could I even think about another ');
            show(t.callyou, '_callyou');
            text('.');
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (s.body >= 2) {
              text('I have the utter most respect and love for you, ');
              show(s.callname, '$callname');
              text('.');
            } else {
              text('You are my mentor in life. A mentor that I serve and think highly about. A father I always obey.');
            }
          });
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Your ');
            show(t.callit, '_callit');
            text(' worships you… ');
            if (t.blocksex !== true) {
              text('and your cock, ');
              show(s.callname, '$callname');
              text('.');
            }
          });
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text("You're very nice to me and I'm fortunate to have you as my guardian. ");
            if (s.age <= 19 && t.blocksex !== true && t.mychild !== true) {
              text('My young body is always ready to satisfy you.');
            }
            text(' ');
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
          text("You're my bro-Master. Listen… I am your eternal homie, ");
          show(s.callname, '$callname');
          text('.');
        });
        text(' ');
      }
      html('<br><br>');
      if (s.masterlove <= 0) {
        text(' As ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' responds to your query, you detect a flicker of fiery hatred leaking through ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' eyes.  ');
      }
      text(' ');
      if (s.masterlove >= 1 && s.masterlove <= 19) {
        text(' ');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        text(' words are stiff and dishonest. Your ');
        show(t.callit, '_callit');
        text("'s true feelings for you are likely very different from what ");
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' says.  ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 1) {
      text(' ');
      if (s.scarefactor >= 2 || s.hopessaidno >= 2) {
        text(' ');
        el('b', {}, () => {
          el('em', {}, () => {
            text("It's difficult to determine how ");
            show(s.girlname, '$girlname');
            text(" feels about you right now because you've recently behaved bad toward ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            html('. <br><br> Ask again tomorrow or in a few of days once ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' resentment has subsided. ');
          });
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 1 && s.scarefactor <= 1 && s.hopessaidno <= 1) {
      text(' ');
      if (s.masterlove <= 0) {
        text(' In every expression and sentence, ');
        show(s.girlnames, '$girlnames');
        text(" venomous hatred for you shines through. You've obviously been very cruel to ");
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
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
        if (s.descroll2 <= 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Fuck off! I hate you! Leave me alone!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I hope you end up dead! You’re a scum! A fucking asshole! </em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Leave me the fuck alone, okay? I hate you!</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Get away from me, you sicko! I hate you!</em>');
        }
        text(' ');
        if (s.descroll2 >= 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Please, just leave me alone. You’re the meanest person I’ve known!</em>');
        }
        text(' ');
      }
      text('  ');
      if (s.masterlove >= 1 && s.masterlove <= 9) {
        text(' ');
        show(s.girlname, '$girlname');
        text(' despises you and becomes nauseated when you ask ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        html(' a question of such a private nature. <br><br>');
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
        if (s.descroll2 <= 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Get away from me, you sick asshole!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>You’re a sicko, and I fucking hate you!</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Just leave me alone, please!</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I don’t want to talk to you, okay? Leave me alone!</em>');
        }
        text(' ');
        if (s.descroll2 >= 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Leave me alone!</em>');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 10 && s.masterlove <= 19) {
        text(" It's clear that ");
        show(s.girlname, '$girlname');
        text(" doesn't like you. ");
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        html(' keeps the conversation brief by avoiding all needless responses to the questions you pose. <br><br>');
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
        if (t.fear !== true) {
          text(' ');
          if (s.descroll2 <= 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Ehm… You want me to be honest? Didn’t think so. You know the answer');
              if (t.npc.sex === 1) {
                text(', brother (sarcastic wink)');
              }
              text('.');
            });
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>We're not friends. Okay?</em>");
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (t.sex === 0) {
                text(
                  'I think there’s a lot of room for improvement. You’re just like everyone else, a horny, self-centered guy. There! A straight, honest answer!',
                );
              } else {
                text(
                  'Hey, "brother". I don’t like you, and you probably don’t like me. Let\'s just leave it at that, okay?',
                );
              }
            });
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I don’t know, really. I… I don’t wanna answer that question.</em>');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (t.sex === 0) {
                text('I don’t wanna talk to you, okay? Could you leave me alone, please?');
              } else {
                text('Hey man, I have nothing to say to you, okay? ');
              }
            });
          }
          text(' ');
        } else {
          text(' ');
          t.ran = random(1, 3);
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          el('em', {}, () => {
            text('  ');
            if (t.ran === 1) {
              text("(Shaky voice) I… I respect you and all, but… You've been… far from good to me lately. ");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Ehm… You want me to be honest? And please, don’t hurt me, okay? You're… just like any other houselord I guess. Demanding. Self-centered.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text("I… I will not answer that question… Please. I know you'll just do mean things to me. Again.");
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
      if (s.masterlove >= 20 && s.masterlove <= 24) {
        text(' ');
        show(s.girlname, '$girlname');
        text(" isn't particularly fond of you. ");
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(' tries to avoid bumping into ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' ');
        show(t.callyou, '_callyou');
        text(' at all costs and does everything ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        html(' can to appear occupied elsewhere.  <br><br>');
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
        if (s.willpower <= 9) {
          s.descroll2 += 1;
        }
        if (s.descroll2 <= -1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Don’t bother me, okay? I just want to be by myself right now. ');
            if (t.sex === 0) {
              text('I hope you can accept that.');
            } else {
              text('Alright, "brother"?');
            }
          });
        }
        text(' ');
        if (s.descroll2 === 0) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('What do you think? That I enjoy being your ');
            show(t.callit, '_callit');
            text('? Sorry but… No. ');
            if (t.npc.sex === 0 && t.npc.status <= 2) {
              text(' ');
              if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 25) {
                text(
                  'I like it when a man dominates me, but this "household shit" everyone talks about? Nah. Not for me.',
                );
              } else {
                text('If you wanna be my friend, unlock the gates and let me go.');
              }
              text(' ');
            }
            text(' ');
            if (t.npc.sex === 1) {
              text('You better improve your manners, brother.');
            }
            text(' ');
          });
        }
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('I cannot answer that question. I just want to be by myself. ');
            if (t.npc.status <= 2) {
              text('Free and unbound');
            } else {
              text("I'm actually thinking about terminating my employment.");
            }
            text('. ');
            if (s.willpower >= 40 && t.npc.status <= 2) {
              text("Don’t bother me, and I'll not bother you, okay?");
            }
            text(' ');
          });
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (s.body >= 3) {
              text('Could you just… get out of my personal space, please?');
            } else {
              text('Please, I just wanna be left alone, okay? ');
              if (s.masterage >= 40 && t.npc.sex === 0) {
                text("And it just sounds creepy when you ask a question like that. You're too old to be my boyfriend.");
              }
            }
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I have no opinion, okay?</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I don’t think I wanna comment on that. Can I continue with what I was doing?</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              '(Shrugs) I dunno. I can’t answer that. Did you need anything, or may I continue with what I was doing?</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 6) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'I don’t know how to answer that question. There are certain things that need to improve but… I guess things could be worse…</em>',
          );
        }
        text(' ');
        if (s.descroll2 >= 7) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text("I'm happy to serve you… but… I… I still think we need to work through a few things… ");
            show(s.callname, '$callname');
            text('…');
          });
        }
        text(' ');
        if (s.willpower >= 16) {
          if (s.scarefactor >= 1 || s.hopessaidno >= 1) {
            html(' <em>By the way, that shit you pulled earlier… Not cool! Not cool at all!</em>');
          }
        }
        text(' ');
        s.event3 = true;
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 25 && s.masterlove <= 49) {
        text(' ');
        if (t.firstdays === true) {
          text(' ');
          show(s.girlname, '$girlname');
          text(" hasn't known you for very long and still isn't sure whether ");
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' likes you or not. ');
        } else {
          text(' ');
          show(s.girlname, '$girlname');
          text(' is undecided on whether ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(" likes or dislikes you. You're ");
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' ');
          show(t.callyou, '_callyou');
          text(', and ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' just doing ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' job as a ');
          show(t.callit, '_callit');
          html(', showing no personal feelings for you at the moment.  <br><br>');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(
            " isn't displaying any ferocious aggression or resentment, however, implying that you aren't quite as horrible after all",
          );
          if (t.fear === true) {
            text(', despite your recent attempts at frightening ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
          }
          text('.   ');
        }
        html('<br><br>');
        s.descroll2 = random(1, 9);
        if (t.firstdays === true) {
          text(' ');
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.willpower <= 14) {
              text(' ');
              if (s.descroll2 === 1) {
                text("I don't know if I can answer that question. I... I just got here, ");
                show(s.callname, '$callname');
                text('. I really hope I can make you happy. Please forgive me if I do something wrong.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I don't know you very well yet, ");
                show(s.callname, '$callname');
                text(", but I'll do my very best to be obedient and useful to you.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("I believe you to be a benevolent Houselord, Sir. I hope you don't find me troublesome, ");
                show(s.callname, '$callname');
                text(". I'll try to stay out of your way unless you need me.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I… I'm sorry I can't truthfully answer that question yet. Please be patient with me, ");
                show(s.callname, '$callname');
                text(". I'm still learning how things work here, but I promise I'll do whatever you ask.");
              }
              text(' ');
              if (s.descroll2 === 5) {
                text(
                  "So far, you have been… a most pleasant Lord to be around. I... I also hope you think I'm a good girl, ",
                );
                show(s.callname, '$callname');
                text('. Your opinion means a lot to me, even though we barely know each other.');
              }
              text(' ');
              if (s.descroll2 === 6) {
                text("I'm a little nervous around you, ");
                show(s.callname, '$callname');
                text(
                  ". Not because you've done anything wrong! I just... I really don't want to disappoint you. I think, so far, you've been a good Lord.",
                );
              }
              text(' ');
              if (s.descroll2 === 7) {
                text('You seem like a good Master, ');
                show(s.callname, '$callname');
                text(". I... I hope you'll think I'm worthy of serving you someday. I really do.");
              }
              text(' ');
              if (s.descroll2 === 8) {
                text("I don't know you very well yet, ");
                show(s.callname, '$callname');
                text(', but you seem like someone who deserves my respect. I hope we can get along.');
              }
              text(' ');
              if (s.descroll2 === 9) {
                text("I'm still a little nervous around you, ");
                show(s.callname, '$callname');
                text(
                  ". But I think you're a good man, and I hope you'll be pleased with me as you get to know me better.",
                );
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                text(
                  "I... I just got here. I… hope we can work things out. There's so much I regret about my past life...",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("I don't really know what to think of you yet. I guess we'll just have to see how things go.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "You've been decent to me so far, but... I don't know. It's a little too early to trust you completely.",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "I hope we can get along. I'm not asking for much, just a little respect and some time to settle in.",
                );
              }
              text(' ');
              if (s.descroll2 === 5) {
                text(
                  "I… I don't think I can answer that question just yet, Sir. We'll see how things evolve from here.",
                );
              }
              text(' ');
              if (s.descroll2 === 6) {
                text(
                  "I'm still getting used to this place. And to you, I suppose. Everything feels a little strange right now.",
                );
              }
              text(' ');
              if (s.descroll2 === 7) {
                text(
                  "Do you actually care about the people living here? Sorry, I shouldn't ask that. I barely know you.",
                );
              }
              text(' ');
              if (s.descroll2 === 8) {
                text(
                  "I don't have anything against you. Not really. I just prefer getting to know someone before deciding what I think of them.",
                );
              }
              text(' ');
              if (s.descroll2 === 9) {
                text(
                  "Maybe we'll become friends someday. Or maybe we won't. I suppose that depends on how you treat me… Sir.",
                );
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        } else {
          text(' ');
          if (t.fear !== true) {
            text(' ');
            if (t.sex === 0 && t.status !== 10) {
              text(' ');
              if (s.descroll2 === 1) {
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(
                  ' <em>I guess things are okay around here. They could be much worse. You could be much worse. </em>',
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('There’s nothing really awkward to complain about. ');
                  if (s.happiness >= 20) {
                    text('I enjoy working here.');
                  }
                  text(' ');
                });
              }
              text(' ');
              if (s.descroll2 === 3) {
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(
                  ' <em>' +
                    "Ehm, I guess I should be happy about how you’re treating me. There's nothing really to complain about.</em>",
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>There’s nothing to complain about right now, I guess.</em>');
              }
              text(' ');
              if (s.descroll2 === 5) {
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>Well, things are okay. I guess I’m fine with how you’re treating me.</em>');
              }
              text(' ');
              if (s.descroll2 === 6) {
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(
                  ' <em>I have no serious complaints. There are girls out there that are much worse off than me.</em>',
                );
              }
              text(' ');
              if (s.descroll2 === 7) {
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(" <em>I dunno, I guess it's fine…</em>");
              }
              text(' ');
              if (s.descroll2 === 8) {
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(
                  ' <em>I have nothing to say really, things are what they are… And I guess I’m fairly content. </em>',
                );
              }
              text(' ');
              if (s.descroll2 === 9) {
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(
                  ' <em>' +
                    "I… I don’t know how to respond to that question. I guess there’s nothing seriously wrong with you or how you're treating me right now.</em>",
                );
              }
              text(' ');
            } else {
              text(' ');
              if (t.status === 9) {
                t.callyou = 'dad';
              } else {
                t.callyou = 'boss';
              }
              text(' ');
              if (t.status === 10) {
                t.callyou = 'husband';
              }
              text(' ');
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (s.descroll2 <= 1) {
                  text("It's all fine, ");
                  show(t.callyou, '_callyou');
                  text('.');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text('Well, ');
                  show(t.callyou, '_callyou');
                  text(", I guess I'm good. Why?");
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text("Everything's cool between us, ");
                  show(t.callyou, '_callyou');
                  text('.');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text('Nothing to complain about, ');
                  show(t.callyou, '_callyou');
                  text('.');
                }
                text(' ');
                if (s.descroll2 === 5) {
                  text("I guess everything's okay.");
                }
                text(' ');
                if (s.descroll2 === 6) {
                  text('Nothing to complain about, ');
                  show(t.callyou, '_callyou');
                  text('.');
                }
                text(' ');
                if (s.descroll2 === 7) {
                  text("Everything's fine, I guess. Why you wondering?");
                }
                text(' ');
                if (s.descroll2 >= 8) {
                  text('I don’t have any serious issues to complain about. At the moment. ');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            t.ran = random(1, 3);
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            el('em', {}, () => {
              text('  ');
              if (t.ran === 1) {
                text(
                  "I… I don’t know. I guess everything's okay… Please, just… don’t scare me again. I'm trying to improve!",
                );
              }
              text(' ');
              if (t.ran === 2) {
                text("Hey… I'm trying to improve, okay? Please, just… don’t try to scare me again…");
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  '(Startled voice) Oh… I… I don’t know, but I guess things are okay right now. Between us (fake smile).',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text('  ');
        if (s.scarefactor >= 1 || (s.hopessaidno >= 1 && t.fear !== true)) {
          html(
            ' <em>' +
              'But that shit you pulled earlier… No way, I don’t want to have to take such crap. Not even from you!</em>',
          );
        }
        text(' ');
        s.event3 = true;
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 50 && s.masterlove <= 59) {
        text(' ');
        show(s.girlname, '$girlname');
        text(' likes ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' ');
        show(t.callyou, '_callyou');
        text('. You know how to make ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' laugh and the two of you frequently share lighthearted jokes and amusing anecdotes. ');
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(" hasn't expressed any feelings or expressed any genuine affection, however, at least not yet. ");
        if (t.fear === true) {
          text('Your recent attempts at frightening ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' has unfortunately made your ');
          show(t.callit, '_callit');
          text(' a bit uneasy when ');
          if (t.sex === 0) {
            text("she's");
          } else {
            text("he's");
          }
          text(' around you.');
        }
        html('<br><br>');
        if (t.fear !== true) {
          text(' ');
          if (t.sex === 0) {
            text(' ');
            if (s.descroll2 === 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Haha! (Smile) Well, I like it here. And you’re treating me okay. </em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  '(Smiling) I’m happy with you. I’m content with what I have and there’s nothing at all I want to complain about.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I have no complaints. I’ve seen how other servant girls are treated and I know I belong to a lucky few.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I’m fine, and I hope things will remain like this. I’m really lucky! It could be much worse.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'You’re an okay household master (smile). I really have nothing to complain about right now.</em>',
              );
            }
            text(' ');
          } else {
            text(' ');
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.girlid === 30) {
                text(" I'm a lucky bro, yo, livin' under the Redhaven Duke's roof. No complaints, Sir! ");
              } else if (t.girlid === 26) {
                text(" (Laughter) Dude. How many times do I have to say thank you? I'm doing fine here. Chill! ");
              } else if (t.girlid === 31) {
                text(
                  " I is the luckiest boy in Marston Avenue. But… This isn’t Marston Avenue. So, I guess I'm the luckiest guy in whole Ika. Daddy's so proud of me! ",
                );
              } else {
                text(" I'm doing fine, Sir. Thanks for asking. ");
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.girlid === 6) {
            text(' ');
            if (s.descroll2 === 1) {
              html(' <em>  A lot better than both Mr. Cooney and the guards at that awful place in Whitehaven. </em> ');
            }
            text(' ');
            if (s.descroll2 === 5) {
              html(
                " <em>  And I'm still very grateful for you saving me from that miserable place in Whitehaven.  </em>" +
                  ' ',
              );
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          t.ran = random(1, 3);
          text(' ');
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          el('em', {}, () => {
            text('  ');
            if (t.ran === 1) {
              text("(Startled voice) Oh, hello! Ehm… Well, I'm doing alright. (Long silence) You're an okay ");
              show(t.callyou, '_callyou');
              text('. I guess I should consider myself lucky.');
            }
            text(' ');
            if (t.ran === 2) {
              text("Ehm… I… I guess I'm a pretty lucky ");
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(' after all. It could be worse, I mean.');
            }
            text(' ');
            if (t.ran === 3) {
              text("Oh. Sorry. You startled me. I think I'm better off than most ");
              show(t.callit, '_callit');
              text('. And I guess I should be… thankful for everything (awkward silence).');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.scarefactor >= 1 || (s.hopessaidno >= 1 && t.fear !== true)) {
          html(
            ' <em>' +
              'But you should consider avoiding doing mean stuff. I didn’t like that thing you pulled earlier!</em>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 60 && s.masterlove <= 79) {
        text(' ');
        show(s.girlname, '$girlname');
        text(' holds ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' ');
        show(t.callyou, '_callyou');
        text(
          ' in high regard and the two of you have built a genuine bond. You can chat about anything and you frequently joke about current events or gossip from the city. ',
        );
        if (t.fear === true && s.happiness >= 20) {
          text('Your attempts at putting ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' in place have made your ');
          show(t.callit, '_callit');
          text(' a bit uneasy lately, however.');
        }
        html('<br><br>');
        if (s.happiness <= 19) {
          text('Unfortunately, ');
          if (t.sex === 0) {
            text("the girl's");
          } else {
            text("the guy's");
          }
          text(
            ' current misery has placed your excitement on hold. In order to reclaim the beneficial changes brought about by your relationship, you should increase ',
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' <em>Happiness</em>. ');
        }
        text(' ');
        if (s.happiness >= 20) {
          text(' ');
          t.ran = random(1, 6);
          text(' ');
          if (t.fear !== true) {
            text(' ');
            if (t.npc.girlid === 26) {
              html('  <strong>Ansel:</strong> ');
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text(
                    "What do I think? I'll tell you what I think! (Holds up a cheap bottle of beer) Got a few more of these stashed away if you wanna hang out sometime, brother. That's what I think!",
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  text(
                    "We're brothers, man. Brothers for life! I love being here, and I love hanging out with you. What more is there to say?",
                  );
                }
                text(' ');
                if (t.ran === 3) {
                  text(
                    "You don't even have to ask, brother. I got your back through mud, rain and every fucking fancy bar we're gonna stumble into. You can count on that!",
                  );
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    "Hell, I'm glad to be here, brother! Beats freezing my balls off in that miserable old tent, that's for damn sure.",
                  );
                }
                text(' ');
                if (t.ran === 5) {
                  text(
                    'You dragged my sorry ass out of a cold, leaky tent and gave me a proper home. Of course I like you, brother! What kind of question is that?',
                  );
                }
                text(' ');
                if (t.ran === 6) {
                  text(
                    "You know what your problem is, brother? You think too damn much! (Laughs) Grab a beer, find yourself a pretty, young girl and enjoy life a little. You've got old Ansel watching your back, remember?",
                  );
                }
                text(' ');
              });
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>I really like you! Promise me we’ll always be friends like this!</em>');
              }
              text(' ');
              if (s.descroll2 === 2) {
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('(Smiling) I’m really happy with how things are right now. ');
                  if (t.sex === 1) {
                    text('You feel like a brother to me, man.');
                  }
                });
              }
              text(' ');
              if (s.descroll2 === 3) {
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('I couldn’t be happier! I really, really like you. ');
                  if (t.sex === 1) {
                    text('As a brother!');
                  }
                  text(' ');
                });
              }
              text(' ');
              if (s.descroll2 === 4) {
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                html(' <em>I’m very happy with how things are. Thanks for showing me so much respect.</em>');
              }
              text(' ');
              if (s.descroll2 === 5) {
                el('b', {}, () => {
                  show(s.girlname, '$girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text('I’m very content with my life. And it’s all thanks to you! ');
                  if (t.sex === 1) {
                    text('Brothers for life, man.');
                  }
                  text(' ');
                });
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            t.ran = random(1, 3);
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            el('em', {}, () => {
              text('  ');
              if (t.ran === 1) {
                text("I… I guess I like you. Yeah. You've been treating me okay.");
              }
              text(' ');
              if (t.ran === 2) {
                text("You've been treating me very… Good. So I consider myself lucky (uneasy smile).");
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  'You are a good house lord and I should consider myself lucky. At least I try to think that. Every day.',
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.scarefactor >= 1 || (s.hopessaidno >= 1 && t.fear !== true)) {
            html(
              ' <em>' +
                'But you should work on that stupid habit you have sometimes, saying and doing mean stuff. I didn’t like what you did to me earlier!</em>',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 80) {
        text(' ');
        show(s.girlname, '$girlname');
        text(' adores you.  ');
        if (t.sex === 0 && t.npc.age >= 18) {
          text(
            "The two of you are often hugging and kissing one other, and she can't get enough of her master's presence. You've got her wrapped around your little finger, and she'll do practically anything you ask.",
          );
        }
        text(' ');
        if (t.sex === 0 && t.npc.age <= 17) {
          text(
            " You're of a guiding presence in her life – someone she looks up to for support, protection and direction. She stays close, trusting your judgment and often seeking reassurance, seeing you as a steady figure in an otherwise uncertain world.",
          );
        }
        text(' ');
        if (t.sex === 1) {
          text('The two of you are like brothers and can joke about practically anything.');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        el('em', {}, () => {
          text(' ');
          if (t.sex === 0 && t.npc.age >= 18) {
            text(' ');
            if (s.descroll2 <= 1) {
              text("I never thought I'd meet someone like you.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('My life is complete with you.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("I never thought I'd meet somebody like you. A precious, wonderful guy that I love. Deeply.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Aww, you know that I love you. How can you even ask? (Smile)');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text("You don’t have to ask, dear. You know that you're the only man in my life.");
            }
            text(' ');
          }
          text(' ');
          if (t.sex === 0 && t.npc.age <= 17) {
            text(' ');
            if (s.descroll2 <= 1) {
              text("I never thought I'd meet someone I could trust like this.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("Things feel… safer when you're around.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("I didn't expect to find someone who actually looks out for me. It means a lot.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("You always know what to do… I'm glad I have you. (Smile)");
            }
            text(' ');
            if (s.descroll2 >= 5) {
              text("I don't say it enough, but… I really rely on you. You're the one I trust most.");
            }
            text(' ');
          }
          text(' ');
          if (t.sex === 1) {
            text(' ');
            if (s.descroll2 <= 1) {
              text('Blood-brothers forever, right?');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('That fight we did a couple of days ago. Thanks for stimming me. ');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              text('What we have is something special. We support each other and we share everything.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
      if (s.masterlove <= 29 && t.sex === 0) {
        text(' ');
        if (s.masterbeauty <= 29) {
          text(
            "Your physical appearance also doesn't help. If you want to build her affection and attraction for you, you'll have to put in a lot of effort. ",
          );
        }
        text(' ');
        if (s.masterbeauty >= 30 && s.masterbeauty <= 59) {
          text('Your unremarkable appearance neither aids nor hinders your efforts to win her approval. ');
        }
        text(' ');
        if (s.masterbeauty >= 60 && s.masterbeauty <= 79) {
          text(
            "Given how she's stared at your masculine features a few times, you assume she's at least somewhat attracted to you physically. ",
          );
        }
        text(' ');
        if (s.masterbeauty >= 80) {
          text("It's a pity, because there's no denying that ");
          show(s.girlname, '$girlname');
          text(" thinks you're really hot, based on how she's looked at you on occasion. ");
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 39 && s.masterlove <= 49 && t.sex === 0) {
        text(' ');
        if (s.masterbeauty <= 29) {
          text("Unfortunately, you've noticed how your physical features have turned off ");
          show(s.girlname, '$girlname');
          text(
            " on multiple occasions. When it comes to improving her appreciation for you, your appearance and social skills aren't helpful at all. ",
          );
        }
        text(' ');
        if (s.masterbeauty >= 50 && s.masterbeauty <= 79) {
          text(
            'However, your fine appearance and pleasant demeanor would be accentuated if you made an attempt to attract her attention. ',
          );
        }
        text(' ');
        if (s.masterbeauty >= 80) {
          text("You don't have to work hard to win her affection. There's no doubt in ");
          show(s.girlnames, '$girlnames');
          text(
            " mind that your physical appearance and social abilities are attractive. She recognizes you as one of Ikaanos' most appealing men. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 50 && t.sex === 0 && t.npc.age >= 18) {
        text(' ');
        if (s.masterbeauty <= 29) {
          text(
            "She seems to ignore the reality that your lack of physical attractiveness frequently places the two of you in uncomfortable circumstances. Isn't that a proof of genuine devotion? ",
          );
        }
        text(' ');
        if (s.masterbeauty >= 50 && s.mastercharm <= 89) {
          text("There's no doubt that ");
          show(s.girlname, '$girlname');
          text(" admires your physical appearance. She's sexually attracted to her ");
          show(t.callyou, '_callyou');
          text(', which makes things a lot easier for you. ');
        }
        text(' ');
        if (s.masterbeauty >= 90) {
          text(
            "You suspect that her physical attraction toward you has been heightened by your distinctive physical attributes. Both of you are well aware that you're one of Ikaanos' most attractive men. ",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.event3 === true && s.improve === true) {
      html('<br><br>');
      el('strong', {}, () => {
        el('em', {}, () => {
          text("You've already discussed ways to improve yourself with ");
          show(s.girlname, '$girlname');
          text('. You can try again tomorrow! ');
        });
      });
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.action === 11) {
    text(' ');
    include('DiceRolls');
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
    if (s.masterlove <= 19) {
      s.chance -= 15;
    }
    text(' ');
    if (s.masterlove <= 29) {
      s.chance -= 5;
    }
    text(' ');
    if (s.willpower >= 40) {
      s.chance -= 5;
    }
    text(' ');
    if (s.manipulate >= 60) {
      s.chance += 15;
    }
    text('  ');
    if (t.npc !== undefined) {
      s.chance += setup.raanaNinaMoodBonusV1641(t.npc);
    }
    text(' ');
    s.daycount += 2;
    text(' ');
    addmins(12);
    text(' ');
    t.charm = true;
    text(' You strive to give the appearance that you genuinely want to develop yourself by paying attention to ');
    show(s.girlnames, '$girlnames');
    html(' wants and desires.   <br><br>');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html(
        '<br><br>' +
          ' Unfortunately, you get no reaction from the girl, who gives you short answers that lack empathy and interest.  ',
      );
      if (s.skillroll >= 95) {
        html('<br><br> Her <strong>Affection (-1)</strong> toward you has decreased! ');
        s.masterlove -= 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br> You manage to get a few suggestions out of ');
      show(s.girlname, '$girlname');
      html(
        ', and the two of you engage in a serious discussion. You make a convincing enough argument to leave her believing that her opinions are being heard and that she has some say in her situation. <br>' +
          '<br> You also manage to convince the ',
      );
      if (s.age <= 27) {
        text('girl');
      } else {
        text('woman');
      }
      html(
        " that things between you could improve considerably if she's willing to give you a chance and place a little more trust in you. <br>" +
          '<br>',
      );
      show(s.girlnames, '$girlnames');
      html(' <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong> toward you have increased! ');
      s.happiness += 2;
      text(' ');
      s.masterlove += 1;
      text(' ');
      if (t.firstdays === true) {
        t.ran = random(1, 10);
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("I... I suppose you're right, ");
            show(s.callname, '$callname');
            text(". I'll try to give you a chance.");
          }
          text(' ');
          if (t.ran === 2) {
            text('Well, that does sound reasonable. Thank you for taking your time.');
          }
          text(' ');
          if (t.ran === 3) {
            text('I guess we could try that, ');
            show(s.callname, '$callname');
            text('. It would certainly make things easier for me around here.');
          }
          text(' ');
          if (t.ran === 4) {
            text("Thank you for listening to me. I wasn't really expecting you to care about my opinions.");
          }
          text(' ');
          if (t.ran === 5) {
            text('You make some good points, ');
            show(s.callname, '$callname');
            text(". Maybe things won't be so bad here after all…");
          }
          text(' ');
          if (t.ran === 6) {
            text("I... I hadn't thought about it that way. I suppose I could try trusting you a little more.");
          }
          text(' ');
          if (t.ran === 7) {
            text("I'm willing to give this a chance. I hope I won't regret it.");
          }
          text(' ');
          if (t.ran === 8) {
            text('That actually sounds fair to me. I feel a little better about everything now.');
          }
          text(' ');
          if (t.ran === 9) {
            text('I appreciate you taking the time to talk to me, ');
            show(s.callname, '$callname');
            text('. Maybe we just need to get to know each other better.');
          }
          text(' ');
          if (t.ran === 10) {
            text('All right, ');
            show(s.callname, '$callname');
            text(". I'll do my best to cooperate with you. ");
            if (t.npc.willpower >= 15) {
              text('I suppose we both have something to gain from getting along.');
            } else {
              text('I will also try to show you my uttermost obedience.');
            }
          }
          text(' ');
        });
        html(
          '<br><br><div class="green">NEW ARRIVAL EFFECT!</div><br> Her <strong>Affection (+2)</strong>' +
            ' toward you has increased! ',
        );
        s.masterlove += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.improve = true;
    text(' ');
  }
  text(' ');
  if (s.action === 6) {
    text(' ');
    if (s.spokensex <= 2) {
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
      html('<br><br> What kind of sex do you want to explore with ');
      show(s.girlname, '$girlname');
      html('? <br><br>');
      s.daycount += 1;
      addmins(6);
      text(' ');
      if (s.tutorial === true) {
        el('b', {}, () => {
          el('em', {}, () => {
            action('?', () => {
              s.history = 9;
              popup('History');
            });
          });
        });
      }
      html('<br><br>');
      if (s.scarefactor >= 2 || s.hopessaidno >= 2) {
        el('b', {}, () => {
          text('Now is not the moment to bring up the subject of sex with ');
          show(s.girlname, '$girlname');
          html(
            ". She's annoyed by something you've said or done.  <br><br>" +
              ' Try again tomorrow or in a couple of days!',
          );
        });
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 12) {
    text(' ');
    s.spokensex += 1;
    text(' ');
    s.chance -= 5;
    text(' ');
    if (s.action3 === true) {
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
      if (s.willpower <= 19) {
        s.chance += 20;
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
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 10) {
        s.chance += 10;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30) {
        s.chance += 15;
      }
      text(' ');
      if (s.masterlove <= 39) {
        s.chance -= 10;
      }
      text(' ');
      if (s.masterlove <= 19) {
        s.chance -= 10;
      }
      text(' ');
    }
    text(' ');
    if (s.action3 === true) {
      html(' You frame your question in a belittling manner:  <br><br><b>You: </b>');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            'How do you like it when someone slams your cunt really hard? It turns you on? Does it drench your pussy-lips?',
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            "You like it when a man fucks your cunt? I bet you like it! I know you get all moist down there thinkin' about my cock.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'Are you turned on when a huge cock rams your pussy? Please tell me! All the details. How does it feel? A slave should love her master’s shaft. She should worship it!',
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text('You like it when someone slams your ');
          if (s.age <= 19) {
            text('teenage');
          }
          text(' cunt? You like the feeling of a powerful man inside you?');
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            'I bet your pussy gets all soaking wet when you think about cock. You like it when a man rams you over and over again?',
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.action3 === false) {
      text(' You ask ');
      show(s.girlname, '$girlname');
      text(
        " about her thoughts on vaginal sex in a casual, thoughtful manner, as you don't want to appear too invasive when discussing such sensitive issues.  ",
      );
    }
    html('<br><br>');
    if (s.willpower <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.action3 === true) {
        html('The girl responds obediently, showing no evidence of being offended by your comments. <br><br>');
      }
      text(' ');
      if (s.descroll2 === 1) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('My pussy loves it when ');
          show(s.callname, '$callname');
          text(' pounds it with his cock.');
        });
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Of course, I love it when ');
          show(s.callname, '$callname');
          text(' fucks my little pussy.');
        });
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('I… I love it, ');
          show(s.callname, '$callname');
          text('. ');
          if (s.age <= 19) {
            text("I'm your teenage sex-slave and I scream out in… in pleasure when you ram me.");
          }
        });
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Your slave loves it when you take her in her pussy, ');
          show(s.callname, '$callname');
          text(',');
        });
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('My pussy belongs to you, and it will always welcome your cock, ');
          show(s.callname, '$callname');
          text('.');
        });
      }
      html('<br><br>');
      if (s.likepussy <= 9) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' comes across as phony. She had to struggle to say those things, and based on her stiff posture, you can deduce that she loathes vaginal sex.  ',
        );
      }
      text(' ');
      if (s.likepussy >= 10 && s.likepussy <= 19) {
        text(" When she replies to your question, she sounds a little strange. It's not difficult to deduce that ");
        show(s.girlname, '$girlname');
        text(
          ' probably just said what you wanted to hear, and that having sex with you is both awkward and repulsive to her.  ',
        );
      }
      text(' ');
      if (s.likepussy >= 50) {
        text(' As she replies to your question, you sense a shiver of excitement surging through ');
        show(s.girlnames, '$girlnames');
        text("' body.   ");
      }
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
      text(' ');
      show(s.girlname, '$girlname');
      text(' responds with genuine delight');
      if (s.action3 === true) {
        text(', and seems even more turned on after your humiliating approach');
      }
      html(': <br><br>');
      if (s.descroll2 === 1) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' + 'As long as you brutalize me, I will scream out my pleasure and show you how much I love it!</em>',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>This naughty girl loves it when master fucks her little pussy!</em>');
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('My tight pussy is always happy to be fucked by you, ');
          show(s.callname, '$callname');
          text('.');
        });
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Of course, ');
          show(s.callname, '$callname');
          text('! Having you inside me in any way is pure ecstasy for me.');
        });
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            "I absolutely love it when you thrash my pussy! I'm ready to take your cock whenever you want.</em>",
        );
      }
      text(' ');
    }
    text(' ');
    if (
      s.likepussy >= 80 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
      s.happiness <= 9 &&
      s.willpower >= 1
    ) {
      text(' ');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(' adores sex but is currently too depressed to provide you with a genuine or meaningful response. ');
      });
      text(' ');
    }
    text(' ');
    if (s.likepussy >= 80 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 && s.happiness >= 10) {
      text(' ');
      if (s.action3 === true) {
        text('Because she is completely overcome by nymphomaniac shivers as your words mention her vagina, ');
        show(s.girlname, '$girlname');
        text(' is unaffected by your demeaning approach. ');
      }
      text(' ');
      if (s.action3 === false) {
        show(s.girlname, '$girlname');
        text(' is clearly a nymphomaniac, since even the mention of her vagina causes her to tremble with pleasure. ');
      }
      html('<br><br>');
      if (s.masterlove >= 15) {
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Oh… Yes! I find that really juicy! There's nothing better than hot, sweaty sex.</em>");
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I really, really love it! It takes me to a place that’s greater than heaven!</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Very, very much! It takes me to a place greater than heaven!</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              "It really turns me on. It makes me so horny just to think about a guy that's ramming my pussy. </em>",
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Yeah. It’s the best thing I know. It really turns me on!</em>');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove <= 14) {
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Yeah, I really like it. But to be honest, I’m not that into having sex with you.</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Yeah… (Smile) But… I don’t know if I want to discuss that with you right now.</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              "Yeah, sex is great. But… with the right person of course. Or a total stranger that's never been mean to me…</em>",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>It’s great. Really, really great. I love it. With the right kind of person.</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Yeah, it’s really… Wow. But if feels awkward discussing this with you right now. I don’t want to have sex with you, I think… (blushing).</em>',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (
      s.happiness <= 19 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
      s.willpower >= 1 &&
      s.likepussy <= 79
    ) {
      text(' ');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        html(
          ' is currently too depressed to discuss this with you! Before you ask again, try to increase her <strong>' +
            'Happiness.</strong> ',
        );
      });
      text(' ');
    }
    text(' ');
    if (
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
      s.likepussy <= 79 &&
      s.willpower >= 1 &&
      s.happiness >= 20
    ) {
      text(' ');
      if (s.action3 === false || s.chance >= 1) {
        text(' ');
        if (s.masterlove <= 9 && s.action3 === false) {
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
          if (s.girlid === 13) {
            text(' ');
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            html(
              ' <em>' +
                ' Sir… I understand my duties, I really do. But this situation is unbearably awkward. And I think you’re fully aware of how I feel about you (venomous glare).</em>' +
                ' ',
            );
          } else {
            text(' ');
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (s.willpower >= 70) {
                  text('Fuck you!');
                }
                text(' What a stupid question. I don’t want to talk about that with you. ');
                if (s.willpower >= 70) {
                  text('Asshole.');
                }
              });
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>You’re really awkward. Leave me alone!</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Ehm, no. I don’t want to talk about that with you!</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I don’t want to talk about it.</em>');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I… I don’t feel comfortable enough to talk about that.</em>');
            }
            text(' ');
          }
          s.chance = 0;
          html('<br><br> You need to increase ');
          show(s.girlnames, '$girlnames');
          html(' <strong>Affection</strong> in order to reveal her sexual preferences. ');
        }
        text('  ');
        if (s.masterlove >= 10 && s.masterlove <= 19 && s.action3 === false) {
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
          if (s.girlid === 13) {
            text(' ');
            el('strong', {}, () => {
              show(t.girlname, '_girlname');
              text(':');
            });
            html(
              ' <em>' +
                " I know what I agreed to, but I'm not comfortable discussing it with you. And frankly, you haven't been the kind of Master I expected.</em>" +
                ' ',
            );
          } else {
            text(' ');
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>What a stupid question. Get lost and just leave me alone. Please!</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>You really think I want to discuss that with you?</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Ehm… I won’t answer that. You’re really awkward.</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I’m… I’m not really comfortable talking about that with you.</em>');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Sorry… I… I don’t want to discuss that with you.</em>');
            }
            text(' ');
          }
          s.chance = 0;
          html('<br><br> You need to increase ');
          show(s.girlnames, '$girlnames');
          html(' <strong>Affection</strong> in order to reveal her sexual preferences. ');
        }
        text('  ');
        if (s.masterlove >= 20 && s.masterlove <= 59 && s.action3 === false) {
          text(' ');
          if (s.descroll2 === 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ehm, no, I don’t wanna discuss that, okay?</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Blushing) Please, that was an awkward question. I don’t wanna discuss it with you. ');
              if (s.willpower <= 39) {
                text('Please respect that.');
              } else {
                text('Fucking respect that, okay?');
              }
            });
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Blushing) Please, I… I don’t think I can answer that. It’s way too personal.</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Do we really have to talk about such stuff? I don’t feel comfortable sharing that with you.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Blushing) I’m… I… I don’t know what to say. This was really awkward.</em>');
          }
          s.chance = 0;
          html('<br><br> You need to increase ');
          show(s.girlnames, '$girlnames');
          html(' <strong>Affection</strong> in order to reveal her sexual preferences. ');
        }
        text('  ');
        if (s.masterlove >= 60 || s.chance >= 1) {
          text(' ');
          if (s.action3 === false) {
            text('Your relationship with ');
            show(s.girlname, '$girlname');
            text(
              ' is strong enough for her to offer you an open and honest answer regarding her feelings about having sex.',
            );
          }
          text(' ');
          if (s.action3 === true) {
            text(
              'You succeed in dominating the girl by employing intimidating remarks that catch her off guard. She feels compelled to respond to your question.  ',
            );
            s.willpower -= 1;
          }
          html('<br><br>');
          if (s.likepussy <= 9) {
            text(' ');
            if (s.descroll2 === 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I really, really hate it. It hurts and makes me nauseous.</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Ehm, to be honest. It’s awful. Really awful. Maybe I’m too tense. I don’t know…</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'Wow… ehm, to be honest, I hate it. It stings and I freeze up every time something goes in there.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I really hate it. Even with lubes it just feels wrong. I’m also really tight down there, which makes it more painful.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'It’s one of the worst things I know. It’s painful… and a real turn-off. I only like when a guy licks my pussy…</em>',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.likepussy >= 10 && s.likepussy <= 19) {
            text(' ');
            if (s.descroll2 === 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(" <em>Nah, I don’t like it. Not at all. I’m too tight and it always hurts after I've had sex.</em>");
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It’s really not something I prefer, no.</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I’m not into that kind of sex. It’s a shame, but it just feels wrong pushing something in there.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I’ll do it if I’m gonna have kids someday, but I don’t really get turned on by it.</em>');
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I’m way too tense down there. I don’t like having someone or something poking around in my pussy. It just… feels wrong.</em>',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.likepussy >= 20 && s.likepussy <= 39) {
            text(' ');
            if (s.descroll2 === 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I don’t know. I guess it’s okay, but it doesn’t really turn me on that much.</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It’s okay, I guess. But it’s not very special or something I think about all day. </em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  "I’m often a bit too tense down there, but occasionally, it can turn me on when I'm having sex.</em>",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Sex can be nice, but it must be with the right person... and at the right time.</em>');
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  "Having sex is okay, but I’m often turned off by something when I do it so it's always mediocre.</em>",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.likepussy >= 40 && s.likepussy <= 59) {
            text(' ');
            if (s.descroll2 === 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It’s okay, I like it. Most of the time anyway.</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I like having sex - if everything around the occasion is cozy and quiet.</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I like it, if a guy is passionate and starts of by rubbing my back or kissing me. You know, make it really romantic.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'If it’s romantic, sex can really turn me on. I like to kiss and hug first and take it slow. If the sex is rushed… Naah…</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'Sex can be so wonderful and romantic under the right circumstances. So yeah, I guess I find it nice.</em>',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.likepussy >= 60 && s.likepussy <= 79) {
            text(' ');
            if (s.descroll2 === 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I really, really like it! It turns me on thinking about a guy ramming my pussy. I could have sex almost anywhere… (smiling)</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(
                  'It’s really special. I love it. Sex in the kitchen, sex in bed, or on the couch… Wow. Thinking about it makes me a bit turned on actually.',
                );
                if (s.masterlove >= 75) {
                  text('(Wink!)');
                  s.specialsex = true;
                }
              });
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Having my pussy fucked is among the best things I know. It really turns me on.</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I… I… I love it! It’s as simple as that. I really like to experiment with it too. Different places, different positions… Mmh…</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Sex turns me on. It makes me almost… animalistic!</em>');
            }
            text(' ');
            if (s.specialsex === true && s.age >= 18 && t.sex === 0) {
              html('<br><br>');
              el('b', {}, () => {
                html('Special bonus activated!<br><br>');
                show(s.girlname, '$girlname');
                text(' is considerably easier to persuade into having sex for the rest of the day!');
              });
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action3 === true && s.chance <= 0) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " Your attempt to dominate the girl fails. You misspoke, or she's too psychologically tough to be affected by your remarks.  <br>" +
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
        if (s.descroll2 <= -1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>What? Stop speaking to me like that! Fucking asshole.</em>');
        }
        text(' ');
        if (s.descroll2 === 0) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>What are you trying to say? Stop talking like that, asshole. I’m nobody’s slave.</em>');
        }
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>That was really fucking rude! Don’t talk to me like that! I’m not your slave!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>That was awkward. Saying something like that to me... What the fuck do you want?</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Really? You like to talk dirty? Well, I’m not up for it right now! Get lost.</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ehm, please. That was really awkward. May I go?</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I… I don’t want to discuss this. Did you want to ask something else or are we done?</em>');
        }
        text(' ');
        if (s.descroll2 >= 6) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Please, don’t speak like that. It’s really degrading.</em>');
        }
        text(' ');
        s.spokensex = 10;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.scarefactor += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 13) {
    text(' ');
    s.spokensex += 1;
    text(' ');
    s.chance -= 5;
    text(' ');
    if (s.action3 === true) {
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
      if (s.willpower <= 19) {
        s.chance += 20;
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
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 10) {
        s.chance += 10;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30) {
        s.chance += 15;
      }
      text(' ');
      if (s.masterlove <= 39) {
        s.chance -= 10;
      }
      text(' ');
      if (s.masterlove <= 19) {
        s.chance -= 10;
      }
      text(' ');
    }
    text(' ');
    if (s.action3 === true) {
      html(' You frame your question in a belittling manner:  <br><br><b>You: </b>');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text('You like to get your ass pounded really hard? You like it when a master fucks you anally?');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('You like it when someone rams your ass? It turns you on, right? I think it does (smile).');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text('So, what does ');
          if (s.body <= 2) {
            text('this little');
          } else {
            text('my dear');
          }
          text(' ');
          show(t.callit, '_callit');
          text(' think about anal sex? You like getting your ass stretched out by a large manhood?');
        }
        text(' ');
        if (s.descroll3 === 4) {
          text('Tell me, does my little ');
          show(t.callit, '_callit');
          text(' like it when a guy fucks her in the ass? I bet you do! (Winks) I know it.');
        }
        text(' ');
        if (s.descroll3 === 5) {
          text('So, I reckon a good ass-fuck turns you on? (Smiles) I think you like it when a guy pounds your ass.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.action3 === false) {
      text(' You ask specifically about ');
      show(s.girlnames, '$girlnames');
      text(
        " opinion on anal sex in a casual, thoughtful approach, as you don't want to come across as odd or pushy.  ",
      );
    }
    html('<br><br>');
    if (s.willpower <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.action3 === true) {
        html(
          'Despite your demeaning approach, the girl responds politely and without showing any signs of offended by your statements. <br>' +
            '<br>',
        );
      }
      text(' ');
      if (s.descroll2 === 1) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Of course ');
          show(s.callname, '$callname');
          text(', my little ass is always open for your cock.');
        });
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Know that my butt cheeks are always ready to be spread open for master’s cock.</em>');
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('This little ass begs for your cock, ');
          show(s.callname, '$callname');
          text('. It loves… it loves it.');
        });
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Of… of course, ');
          show(s.callname, '$callname');
          text('. This little slave really likes getting… her ass violated by you.');
        });
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Of course. You want me to spread it open right now? Just say the words…</em>');
      }
      html('<br><br>');
      if (s.likeanal <= 9) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          " doesn't really seem to be sincere. She had to struggle to speak those words, thus you can assume that the girl detests it when someone anally fucks her.  ",
        );
      }
      text(' ');
      if (s.likeanal >= 10 && s.likeanal <= 19) {
        text(
          " When she replies to your question, she sounds a little uncomfortable. It's not difficult to discern that ",
        );
        show(s.girlname, '$girlname');
        text(
          ' probably just said what you wanted to hear, and that having anal sex is both painful and nasty to her.  ',
        );
      }
      text(' ');
      if (s.likeanal >= 50) {
        text(' As she responds to your question, you perceive a shiver of anticipation rippling through ');
        show(s.girlnames, '$girlnames');
        text(' body.  ');
      }
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
      text(' ');
      show(s.girlname, '$girlname');
      text(' responds with genuine excitement');
      if (s.action3 === true) {
        text(', which is heightened by your condescending attitude');
      }
      html(': <br><br>');
      if (s.descroll2 === 1) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Mmmh! Of course! Getting ass-raped is the best thing I know!</em>');
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>I love it when you violate my ass! When you stretch it out and almost tear it open!</em>');
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('I absolutely love those long, hot and juicy anal assaults that you make me suffer through sometimes. ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 50) {
            text('Especially when you tie me up.');
          }
        });
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Please, my ass is always open for your cock, ');
          show(s.callname, '$callname');
          text('.');
        });
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'An ass rape really makes this girl horny. I’m daddy’s little girl, always, and her ass often needs a punishment.</em>',
        );
      }
      text(' ');
    }
    text(' ');
    if (
      s.likeanal >= 80 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
      s.happiness <= 9 &&
      s.willpower >= 1
    ) {
      text(' ');
      el('b', {}, () => {
        show(s.girlname, '$girlname');
        text(' enjoys anal sex but is currently too depressed to provide you with a genuine or meaningful response.  ');
      });
      text(' ');
    }
    text(' ');
    if (s.likeanal >= 80 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 && s.happiness >= 10) {
      text(' ');
      if (s.action3 === true) {
        text('Your degrading manner has no effect on ');
        show(s.girlname, '$girlname');
        text(' because she is completely engulfed by nympho shivers when you mention her ass. ');
      }
      text(' ');
      if (s.action3 === false) {
        text('The mere mention of ');
        show(s.girlnames, '$girlnames');
        text(' ass causes her to tremble with sexual desire, indicating that she is an anal sex addict. ');
      }
      html('<br><br>');
      if (s.masterlove >= 20) {
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Having anal is… divine. You touch on something really… tender inside me. And it makes me absolutely wild!</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I just love it. It’s the best thing I know.</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I can’t explain it in words. It’s just, heavenly. My ass is… Wow… My own personal gateway…</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              "I absolutely love it. Just a few minutes of it gives me an orgasm and I'm constantly thinking about cocks that are shoved up my ass.</em>",
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'There’s something in anal that’s so… pleasing. I don’t know what it is. I can’t really explain it.</em>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove <= 19) {
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I… I love it. With the right person of course. Anal is so personal.</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I like it. But… I don’t think I want to have it with you if that’s what you’re suggesting?</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>It’s lovely. With the right person at the right time. </em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'I… I mean I love it but with the right person. It can be so fantastic. It’s the best thing I know.</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'It’s absolutely wonderful. With someone you care for and appreciate. And… And someone who’s careful. Someone who knows how to give me an orgasm.</em>',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (
      s.happiness <= 19 &&
      s.likeanal <= 79 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
      s.willpower >= 1
    ) {
      text(' ');
      el('b', {}, () => {
        el('em', {}, () => {
          text('Right now, ');
          show(s.girlname, '$girlname');
          text(' is too depressed to talk about it with you! Before you ask again, try to increase her Happiness. ');
        });
      });
      text(' ');
    }
    text(' ');
    if (
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
      s.likeanal <= 79 &&
      s.willpower >= 1 &&
      s.happiness >= 20
    ) {
      text(' ');
      if (s.action3 === false || s.chance >= 1) {
        text(' ');
        if (s.masterlove <= 9 && s.action3 === false) {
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
          if (s.descroll2 <= 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Leave me the fuck alone! Do you really think I want to discuss something so intimate with you? Asshole.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'You’re so awkward. Asking me about anal sex? I mean, come on. Who do you think you are? I fucking hate you.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Leave me alone, please! You have to live in a real fantasy if you think I’m gonna answer such an intimate question.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Please, are you serious? How I think about taking it in my… butt? I’m not discussing that with you.</em>',
            );
          }
          text(' ');
          if (s.descroll2 >= 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Please, sir… You can’t be serious? Asking me such a… such a personal question. And after what you’ve done to me!</em>',
            );
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              text('Your relationship with ');
              show(s.girlname, '$girlname');
              text(
                " is at an all-time low. If you want an honest answer about her feelings about anal intercourse, you'll need to increase it significantly. ",
              );
            });
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 10 && s.masterlove <= 19 && s.action3 === false) {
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
          if (s.descroll2 <= 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fuck off! I’m not answering such a personal question!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Just leave me alone. Do you really think I’ll answer that?</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You can’t be serious? I’m… I’m speechless. No, I’m not gonna answer that.</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Are you serious? Really? Please, just leave me alone.</em>');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Blushing) Ehm… No… It’s too personal, sir. I can’t answer that.</em>');
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              text('Your relationship with ');
              show(s.girlname, '$girlname');
              text(
                ' is at an all-time low. If you want to talk about anything so intimate with her, it needs to be higher. ',
              );
            });
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 20 && s.masterlove <= 44 && s.action3 === false) {
          text(' ');
          if (s.descroll2 === 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ehm, no, I’m not that comfortable to talk about such things with you.</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No, please, that was an awkward question. I don’t want to talk about it with you.</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                '(Blushing) Please, I… I don’t think I can answer that. It’s way too personal to talk about my ass.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Do we really have to talk about such… awkward stuff? I actually don’t feel comfortable sharing that with you.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                '(Blushing) I’m… I… I don’t know what to say. This is really awkward. I don’t…I can’t answer that. Sorry.</em>',
            );
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              text('If you wish to talk such an intimate issue as anal sex with ');
              show(s.girlname, '$girlname');
              text(', her Affection toward you must be improved. ');
            });
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 45 || s.chance >= 1) {
          text(' ');
          if (s.action3 === false) {
            text('Your relationship with ');
            show(s.girlname, '$girlname');
            text(
              ' is strong enough for her to provide you an honest answer about her feelings towards anal intercourse. ',
            );
          }
          text(' ');
          if (s.action3 === true) {
            text(
              'You succeed in dominating the girl by employing authoritative words that catch her off guard. She feels compelled to answer to your question. ',
            );
            s.willpower -= 1;
          }
          html('<br><br>');
          if (s.likeanal <= 9) {
            text(' ');
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'Ehh… I… I hate it. I mean, it’s unnatural and it hurts like hell. So, no, nothing’s going in my ass, that’s for sure.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I hate it! It’s disgusting and unnatural. Period.</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'It’s awful. When something’s… in there, my ass feels like it’s on fire. And it’s so disgusting too!</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>I really hate it! To be honest, I can’t understand how someone likes it. Sooo disgusting!</em>',
              );
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It’s awful and disgusting. And very unnatural. I hate it!</em>');
            }
            text(' ');
          }
          text(' ');
          if (s.likeanal >= 10 && s.likeanal <= 19) {
            text(' ');
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I… no. It’s wrong and I don’t get aroused by it at all.</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'It’s awful and… just wrong. I’m also way too tight so it feels like my ass is on fire when something’s in there.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It’s awful. I find it unnatural and disgusting.</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I don’t like it. I mean, it’s not supposed to be used as a fuck-hole, so I don’t really see the point of anal sex.</em>',
              );
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It doesn’t turn me on. In fact, I find it rather disgusting and very unnatural.</em>');
            }
            text(' ');
          }
          text(' ');
          if (s.likeanal >= 20 && s.likeanal <= 39) {
            text(' ');
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I… I don’t know. I haven’t felt any true excitement when having it. Maybe if someone really put his effort into it… then perhaps.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I’m pretty so-so. I mean, I could do it, but I would probably prefer something else. </em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I’d do it if the right person asks, but I would probably not enjoy much of it.</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'It’s… I don’t know. I haven’t felt any true arousal while having it. But it’s not awfully bad either. So… I’m pretty neutral I guess.</em>',
              );
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I really can’t say if I dislike or like it. It’s not awful, but it’s far from great. </em>');
            }
            text(' ');
          }
          text(' ');
          if (s.likeanal >= 40 && s.likeanal <= 59) {
            text(' ');
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(" <em>Well sure, I can enjoy it. I can even have an orgasm if it's properly done.</em>");
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  "This feels rather awkward (Smile). I… I think I like it. Yeah, it can get me turned on. There's nothing bad about it. </em>",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I like it. When done properly and with the right person. A guy has to be really careful in the beginning… and… ehm, not start out too fast or too rough.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>(Blushing) Ehm, hehe, yeah… I guess I like it. It can turn me on if done right.</em>');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>(Blushing) I think I like it. Yeah, I can enjoy anal. If it’s done carefully.</em>');
            }
            text(' ');
          }
          text(' ');
          if (s.likeanal >= 60 && s.likeanal <= 79) {
            text(' ');
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I really, really like it. There’s something inside me that just goes… Wow, when someone fucks me from behind.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  '(Blushing) Hehe, well, I… love it. It’s really fantastic and it can turn me on and transform me into… Hehe, I don’t know, but it’s a bliss for me.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I absolutely love it. It’s such a wonderful feeling when my anus is stretched and it’s… wow… (Blushing).</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('I love it. My ass used as a fuck-toy. Just talking about it makes me so horny.');
                if (s.masterlove >= 75) {
                  s.specialsex = true;
                }
              });
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It’s fantastic. It turns me on, and I get so much pleasure from it.</em>');
            }
            text(' ');
            if (s.specialsex === true) {
              html('<br><br>');
              el('b', {}, () => {
                html('Special bonus activated!<br><br> For the remainder of the day, persuading ');
                show(s.girlname, '$girlname');
                text(' to have sex is a breeze! ');
              });
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action3 === true && s.chance <= 0) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " Your attempt to dominate the girl fails. It all came out wrong, or she's too mentally tough to be influenced by your comments. <br>" +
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
        if (s.descroll2 <= -1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>What? Stop speaking to me like that. You really think I’m gonna let you fuck my ass?</em>');
        }
        text(' ');
        if (s.descroll2 === 0) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('What are you trying to say? Stop talking like that. I’m nobody’s sex slave. ');
            if (s.masterlove <= 29) {
              text('Especially not to a perv like you!');
            }
          });
        }
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>That was really fucking rude! Don’t talk to me like that! I’m not your sex slave!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Are you serious? If you ever gonna take a girl’s ass, you have to improve your choice of words. ');
            if (s.masterlove <= 19 && s.willpower >= 15) {
              text('Idiot.');
            }
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Haha, that almost sounded funny. But it was mostly pathetic. ');
            if (s.masterlove <= 29) {
              text('And very stupid!');
            }
          });
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Ehm, I’m not really comfortable discussing this with you. (Blushing). Did you want something, or may I leave?</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>I… Shit, this was awkward. I think I’m gonna go now. I can't answer that question.</em>");
        }
        text(' ');
        if (s.descroll2 >= 6) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Please, you… don’t have to use such words. Besides, I’m really not gonna tell you. Not when you speak like that.</em>',
          );
        }
        text(' ');
        s.spokensex = 10;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.scarefactor += 2;
        text(' ');
        s.humiliation += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 14) {
    text(' ');
    s.spokensex += 1;
    text(' ');
    s.chance -= 5;
    text(' ');
    if (s.action3 === true) {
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
      if (s.willpower <= 19) {
        s.chance += 20;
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
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 10) {
        s.chance += 10;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30) {
        s.chance += 15;
      }
      text(' ');
      if (s.masterlove <= 39) {
        s.chance -= 10;
      }
      text(' ');
      if (s.masterlove <= 19) {
        s.chance -= 10;
      }
      text(' ');
    }
    text(' ');
    if (s.action3 === true) {
      html(' You express your question in a belittling manner:  <br><br><b>You: </b>');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text('You like to blow your master’s cock? You get wet doing your slave-duties down between my legs?');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            'I hope my slave likes to wrap her lips around my cock? Please, tell me, does it make you wet thinking about my cum spraying your mouth?',
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text('Do you get wet when you use those lips to blow your master’s cock? Please tell me, in detail!');
        }
        text(' ');
        if (s.descroll3 === 4) {
          text('I hope my ');
          if (s.body === 1) {
            text('little');
          }
          text(" slave likes the taste of cock in the mouth? You like swallowing your master's cum? ");
        }
        text(' ');
        if (s.descroll3 === 5) {
          text('Are you turned on when a guy rams his cock down your ');
          if (s.age <= 18) {
            text('little');
          }
          text(' throat? Do you get horny doing your slave-duties down on your knees? ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.action3 === false) {
      text(' You ask ');
      show(s.girlname, '$girlname');
      text(
        ' about her feelings regarding oral sex in a casual, thoughtful approach so as not to offend her or intrude on her privacy.  ',
      );
    }
    html('<br><br>');
    if (s.willpower <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.action3 === true) {
        html(
          'Despite your demeaning approach, the girl responds politely and without showing any signs of offence at your words. <br>' +
            '<br>',
        );
      }
      text(' ');
      if (s.descroll2 === 1) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('Blowing your cock ');
          show(s.callname, '$callname');
          text(' is my focus in life. It’s the most… important thing your slave does.');
        });
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('I love it when you dump your load in my mouth. It’s… fantastic, ');
          show(s.callname, '$callname');
          text('.');
        });
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('It’s… wonderful, ');
          show(s.callname, '$callname');
          text('. Your cock is my God.');
        });
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('My master’s cock is my God. I worship it and I serve it with my ');
          if (s.age <= 18) {
            text('teenage');
          }
          text(' lips whenever you ask for me, ');
          show(s.callname, '$callname');
          text('.');
        });
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'There’s nothing more important for this slave than her master’s cock. I love to serve it. And I worship every vein on your shaft.</em>',
        );
      }
      html('<br><br>');
      if (s.likeoral <= 9) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' comes across as phony. She had to struggle hard to deliver those lines, and her strained demeanor suggests that she despises oral sex.  ',
        );
      }
      text(' ');
      if (s.likeoral >= 10 && s.likeoral <= 19) {
        text(" When she responds to your question, she sounds kind of odd. It's not difficult to deduce that ");
        show(s.girlname, '$girlname');
        text(' probably just stated what you wanted to hear and considers oral sex degrading and nasty.  ');
      }
      text(' ');
      if (s.likeoral >= 50) {
        text(' As she responds to your question, you sense a shudder of excitement flowing through ');
        show(s.girlnames, '$girlnames');
        text("' body.   ");
      }
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
      text(' ');
      show(s.girlname, '$girlname');
      text(' responds with real joy');
      if (s.action3 === true) {
        text(' - which is heightened by your demeaning approach.');
      }
      html(': <br><br>');
      if (s.descroll2 === 1) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('There’s nothing more I love than to get choked by your shaft, ');
          show(s.callname, '$callname');
          text('.');
        });
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Aww… It’s wonderful. Especially when you deepthroat me!</em>');
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'I absolutely love it! A real face-fuck is so degrading and so wonderful and it makes my pussy wet like a streaming waterfall!</em>',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            "I can’t think of anything better than tasting your juicy manhood. And getting that hot, oozing dessert after you're done… Mmh!</em>",
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'Having a huge cock in my mouth makes me really aware of my slave-duties… And it gives me dirty thoughts that requires a severe punishment! </em>',
        );
      }
      text(' ');
    }
    text(' ');
    if (
      s.likeoral >= 80 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
      s.happiness <= 9 &&
      s.willpower >= 1
    ) {
      text(' ');
      el('b', {}, () => {
        el('em', {}, () => {
          show(s.girlname, '$girlname');
          text(' enjoys oral sex but is currently too depressed to respond in a genuine or meaningful way. ');
        });
      });
      text(' ');
    }
    text(' ');
    if (s.likeoral >= 80 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 && s.happiness >= 10) {
      text(' ');
      if (s.action3 === true) {
        show(s.girlname, '$girlname');
        text(
          ' is unaffected by your demeaning approach since she is completely overtaken with sexual tremors when you bring up the topic featuring your cock and her mouth. ',
        );
      }
      text(' ');
      if (s.action3 === false) {
        show(s.girlname, '$girlname');
        text(' is clearly a nymphomaniac, as the mere notion of oral sex causes her to tremble with excitement. ');
      }
      html('<br><br>');
      if (s.masterlove >= 20) {
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'I absolutely love it! The taste of a man’s cock… And his cum – it’s like whipped cream. Mmmh!</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Sometimes I can’t sleep because I think too much about blowing cock. When a guy cums in my mouth… It always makes me have an orgasm! I love it!</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'I don’t know what it is, but I love it! It’s a combo of the taste, the warmth… and the degradation, perhaps? I don’t know, but it’s heaven!</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'It’s heavenly! Working a man’s cock, making it hard, blowing it until it bursts out with hot man-juice all over my face. And cum tastes so fucking great! It’s like candy.</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'It’s among the best things I know! It makes me complete. I can have several orgasms as I blow a man’s cock.</em>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove <= 19) {
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Eh, yeah, I love it. With someone I trust and with someone who tends to his hygiene.</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>It’s really nice! But I… I don’t do it with just any guy. It has to be with the right one.</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I’m not saying I want to blow you, but I do love it. It’s the best thing I know.</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Ehm, yeah, I love it. Really… But… I don’t mean I want to do it with you just because I find it nice.</em>',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'It’s nice. I mean, really nice. I love the feeling, the taste… the warmth… Everything about it.</em>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.masterfilth <= 14) {
        html('<br><br> Your awful hygiene makes the discussion uneasy, which ');
        show(s.girlname, '$girlname');
        text(" recognizes after she's delivered her eager remarks.  ");
      }
      text(' ');
    }
    text(' ');
    if (
      s.happiness <= 19 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
      s.likeoral <= 79 &&
      s.willpower >= 1
    ) {
      text(' ');
      el('b', {}, () => {
        el('em', {}, () => {
          show(s.girlname, '$girlname');
          text(' is currently too sad to talk to you about it! Before you ask again, try to boost her Happiness. ');
        });
      });
      text(' ');
    }
    text(' ');
    if (
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
      s.likeoral <= 79 &&
      s.willpower >= 1 &&
      s.happiness >= 20
    ) {
      text(' ');
      if (s.action3 === false || s.chance >= 1) {
        text(' ');
        if (s.masterlove <= 9 && s.action3 === false) {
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
          if (s.descroll2 <= 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>Haha, fuck you. I don’t even want to have this conversation. After what you’ve done to me.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Are you fucking serious? Leave me alone, okay?</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Please, that’s personal. I only blow those I actually love. And that doesn’t include you!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                "Just leave me alone, okay? I don’t wanna answer that question. Especially not when you're asking it. Please!</em>",
            );
          }
          text(' ');
          if (s.descroll2 >= 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Please, are you serious? I’m not gonna answer that. It's too personal.</em>");
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              text(' ');
              show(s.girlnames, '$girlnames');
              text(
                ' Affection for you is too low. It needs to be higher if you want any meaningful response coming out from your slave. ',
              );
            });
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 10 && s.masterlove <= 19 && s.action3 === false) {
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
          if (s.descroll2 <= 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You’re so awkward. Just leave me alone, okay? Stupid question.</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>That’s really, fucking awkward. I’m not gonna answer that.</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>I’m not going to answer that question. It’s too personal.</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Ehm, just… no. Please, leave me alone, okay? That's way too personal.</em>");
          }
          text(' ');
          if (s.descroll2 >= 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>You have to respect my personal space. That involves questions like that. Please!</em>');
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              show(s.girlnames, '$girlnames');
              text(
                ' Affection for you is too low. It needs to be higher if you want any meaningful response coming out from your slave. ',
              );
            });
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 20 && s.masterlove <= 39 && s.action3 === false) {
          text(' ');
          if (s.descroll2 === 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ehm, no, I’m not comfortable enough to talk about such things with you.</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Hehe, please, that was an awkward question. I don’t want to talk about that with you. Please respect my integrity, okay.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Blushing) Please, I… I don’t think I can answer that. It’s way too personal.</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Do we really have to talk about such stuff? I don’t feel comfortable sharing that information with you.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Blushing) I’m… I… I don’t know what to say. What an awkward question.</em>');
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              text('If you wish to discuss private matters with ');
              show(s.girlname, '$girlname');
              text(', her attitude toward you must be more favorable. ');
            });
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 40 || s.chance >= 1) {
          text(' ');
          if (s.action3 === false) {
            text('Your relationship with ');
            show(s.girlname, '$girlname');
            text(
              ' is strong enough for her to offer you an open and honest answer regarding her feelings towards oral sex. ',
            );
          }
          text(' ');
          if (s.action3 === true) {
            text(
              "You succeed in your attempt to dominate the girl by using strategically placed words delivered with an imperious demeanor. She's caught off guard and feels compelled to answer to your question. ",
            );
            s.willpower -= 1;
          }
          html('<br><br>');
          if (s.likeoral <= 9) {
            text(' ');
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Ehh.. I hate it. Why? Why even take a disgusting piss-rod in my mouth? Eeew!</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>I really hate it! Who likes the taste of piss and sweat? Well, just weirdos and whackos. </em>',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I don’t understand why someone would like it. It’s disgusting!</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'Ok, the guy might like it, I understand that, but the girl? It’s fucking disgusting for her!</em>',
              );
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It’s awful, unnatural and disgusting! No thanks!</em>');
            }
            text(' ');
          }
          text(' ');
          if (s.likeoral >= 10 && s.likeoral <= 19) {
            text(' ');
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I really don’t like it. It’s unnatural and wrong. I don’t see the point!</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Licking a guy’s sweaty balls? Taking his jizm? The thought makes me nauseous.</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  "It doesn’t interest me. I don’t like it at all. I might do it for someone I love but I'll never take the initiative. </em>",
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>That’s nothing that arouses me in any way, no. </em>');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'It’s a big turn-off. I just want to get it over and done with when someone persuades me to do it.</em>',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.likeoral >= 20 && s.likeoral <= 39) {
            text(' ');
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I really don’t get much from doing it. It’s just a… bridge a girl has to take sometimes to proceed with the sex.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It’s not totally awful but it’s not a big turn-on for me either.</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'It doesn’t turn me on really, but it could spice things up sometimes and of course, if I’m really aroused, blowing the guy’s cock is pretty sexy.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It’s not something I enjoy very much no, but I guess it’s okay sometimes.</em>');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(" <em>I could do it. But if I'll enjoy it depends on the situation.</em>");
            }
            text(' ');
          }
          text(' ');
          if (s.likeoral >= 40 && s.likeoral <= 59) {
            text(' ');
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I like it. It can spice things up, and to be honest, a nice, clean cock is pretty juicy to have in my mouth.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I guess I like it. It can actually turn me on as long as it’s clean and the guy is not too rough.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'It’s a great thing to do as foreplay. It gets me and, obviously, the guy aroused. Yeah, you could say it spices things up.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I really like it as foreplay. It turns me on and hopefully also the guy I’m blowing.</em>');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'It’s nice. I like having a clean cock in my mouth – it makes me able to… taste the sex! Which turns me on!</em>',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.likeoral >= 60 && s.likeoral <= 79) {
            text(' ');
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I love it. It’s… juicy (laughter) and I think I get turned on by being submissive, which is a girl’s natural position during blowjobs.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'Wow, it really turns me on. Great starter during sex… and sometimes it’s hot to swallow a load of cum as a finish too!</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>A thick, clean cock is so arousing! It makes me wanna eat it right away.</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I really like it. I like the taste of cock, the feeling of it growing inside my mouth… well, yeah, I like everything about oral!</em>',
              );
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'It’s really, really nice. I absolutely love having a big cock in my mouth. The taste of it makes me submissive and that can be so hot!</em>',
              );
            }
            text(' ');
            if (s.specialsex === true && t.blocksex !== true && t.sex === 0) {
              html('<br><br>');
              el('b', {}, () => {
                html('Special bonus activated!<br><br>');
                show(s.girlname, '$girlname');
                text(' is a lot easier to persuade into having sex for the rest of the day!');
              });
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action3 === true && s.chance <= 0) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " You've failed in your endeavor to dominate the girl. Either it came out inadequately, or she is too psychologically strong for your remarks to have any impact on her.  <br>" +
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
        if (s.descroll2 <= -1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>What? I don’t like that fucking tone! Just leave me alone, please! Asshole.</em>');
        }
        text(' ');
        if (s.descroll2 === 0) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>What are you trying to say? Stop talking like that, asshole. I’m nobody’s sex slave.</em>');
        }
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>That was really fucking rude! Don’t talk to me like that! I’m not your sex slave!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Are you fucking serious? Please, just… Eeew… Leave me alone!</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Are you serious? You’re pathetic. Leave me alone.</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ehm, this is… so fucking awkward. I don’t want to discuss this with you.</em>');
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(
            ' <em>' +
              'I… I don’t know what to say. (Cringing) I’m really upset that you use such words when talking to me.</em>',
          );
        }
        text(' ');
        if (s.descroll2 >= 6) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>Please. I really don’t want to discuss that. Especially not when you're using that tone!</em>");
        }
        text(' ');
        s.spokensex = 10;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.scarefactor += 2;
        text(' ');
        s.defcount += 1;
        text(' ');
        s.humiliation += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 15) {
    text(' ');
    s.spokensex += 1;
    text(' ');
    s.chance -= 5;
    text(' ');
    if (s.action3 === true) {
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
      if (s.willpower <= 19) {
        s.chance += 20;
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
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 10) {
        s.chance += 10;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30) {
        s.chance += 15;
      }
      text(' ');
      if (s.masterlove <= 39) {
        s.chance -= 10;
      }
      text(' ');
      if (s.masterlove <= 19) {
        s.chance -= 10;
      }
      text(' ');
    }
    text(' ');
    if (s.action3 === true) {
      html(' You pose your question in derogatory language:  <br><br><b>You: </b>');
      el('em', {}, () => {
        text(' ');
        if (s.descroll3 === 1) {
          text(
            "Do you like it when your master uses his whip? Are you turned on? You know it’s supposed to be part of your slave-duties? To receive the whip at your master's desire? It's my choice – I can make you a grit slave, or a floor crawler, just say the word.",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text("You like gettin' blindfolded and degraded? Do you enjoy the feeling of a whip lashing that ");
          if (s.body <= 2) {
            text('little');
          } else {
            text('sweet');
          }
          text(' butt of yours?  I bet me just speaking makes you all wet and juicy?');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            'You like it when someone spreads those buttocks of yours and whip your pussy raw? I bet that makes you really wet. I just know it turns you on.',
          );
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(
            'Since you’re nothing more than a dirty fuck-slave, I guess you’ve learned to appreciate the whip? You like to take a few lashes every morning? I can fulfill your desires! I could tie your ',
          );
          if (s.body <= 2) {
            text('little');
          }
          text(' body up and ravage it.');
        }
        text(' ');
        if (s.descroll3 === 5) {
          text(
            'Since you’re such a naughty little girl, I reckon you scream from pleasure when your master whips your ',
          );
          if (s.body === 2) {
            text('teenage');
          }
          if (s.body === 1) {
            text('little');
          }
          text(' ass? You really like that, hey?');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.action3 === false) {
      text(' You question ');
      show(s.girlname, '$girlname');
      text(
        " about her ideas on bondage sex in a casual and considerate manner, since you don't want to offend her or invade her privacy.  ",
      );
    }
    html('<br><br>');
    if (s.willpower <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 69) {
      text(' ');
      if (s.action3 === true) {
        html(
          'Despite your demeaning approach, the girl responds politely and without showing any signs of offence. <br>' +
            '<br>',
        );
      }
      text(' ');
      if (s.descroll2 === 1) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>I… (sobbing) I really like it when you spank me and show me how a slave should be treated…</em>');
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>It… (sobbing) It makes daddy’s little slave really turned on. I promise.</em>');
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('I really… enjoy getting my ass spanked by you, ');
          show(s.callname, '$callname');
          text('. I… love… it… (sobbing).');
        });
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            '(Sobbing) As your slave… I’ve learned to… take your lashes with my ass sticking out… like an obedient girl-slave should… do.</em>',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('This slave loves it when her master spanks her ass. It’s always ready to be… lashed if ');
          show(s.callname, '$callname');
          text(' wishes. ');
        });
      }
      html('<br><br>');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 0) {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' comes across as phony. She had to work hard to utter those words, which leads you to believe that the prospect of having to suffer bondage sex with her lord is terrifying to her.  ',
        );
      }
      text(' ');
      if (
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 1 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 12
      ) {
        text(" When she responds to your query, she sounds a little weird. It's easy to deduce that ");
        show(s.girlname, '$girlname');
        text(
          ' probably just said what you wanted to hear, that she finds bondage sex both repulsive and terrifying.  ',
        );
      }
      text(' ');
      if (
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 13 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29
      ) {
        text(
          ' Although the girl is clearly attempting to seem as pleasant as possible, you can detect some genuine curiosity in her tone.  ',
        );
      }
      text(' ');
      if (
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 69
      ) {
        text(' You notice a shudder of arousal travelling through ');
        show(s.girlnames, '$girlnames');
        text(' body as she responds to your question.  ');
      }
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 70) {
      text(' ');
      if (s.action3 === true) {
        text('Because she is completely overtaken with blissful tremors as soon as you mention the word bondage, ');
        show(s.girlname, '$girlname');
        text(' is unaffected by your degrading approach. ');
      }
      text(' ');
      if (s.action3 === false) {
        text('The mere mention of the word bondage makes ');
        show(s.girlname, '$girlname');
        text(' tremble with anticipation, indicating that she is a real masochist. ');
      }
      html("<br><br> You've determined that ");
      show(s.girlnames, '$girlnames');
      html(
        " is totally committed to bondage sex and has embraced suffering as a normal and joyful part of life. She'll react strongly to any type of degrading treatment, and as long as you mistreat and humiliate her, you'll have her utmost devotion.  <br>" +
          '<br>',
      );
      if (s.descroll2 === 1) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>Submissive sex is my pill. My ecstasy! I would love it even if you whipped me unconscious!</em>');
      }
      text(' ');
      if (s.descroll2 === 2) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'It’s heaven. Plain and simple. It propels me into an ecstasy that I cannot find anywhere else.</em>',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            "It’s absolutely fantastic. I love it when you lash my sweet buttocks over and over. I love to scream out in pleasure when you thrust yourself inside me while I'm just hanging there...</em>",
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(
          ' <em>' +
            'It’s truly the greatest of things. I can’t get enough of it. I… I’m in heaven when someone exploits me with them.</em>',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        html(' <em>It’s pure ecstasy. Better than any drug or any other pleasure I know of!</em>');
      }
      text(' ');
    }
    text(' ');
    if (s.happiness <= 14 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 69 && s.willpower >= 1) {
      text(' ');
      el('b', {}, () => {
        el('em', {}, () => {
          text('Right now, ');
          show(s.girlname, '$girlname');
          text(' is too depressed to talk to you about it! Before you ask again, try to boost her Happiness. ');
        });
      });
      text(' ');
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 69 && s.willpower >= 1 && s.happiness >= 15) {
      text(' ');
      if (s.action3 === false || s.chance >= 1) {
        text(' ');
        if (s.masterlove <= 9 && s.action3 === false) {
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
          if (s.descroll2 <= 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Haha! Are you fucking serious? I’m not even gonna answer that stupid question. Leave me alone!</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>This can’t be for real! Just leave me alone, sicko!</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.age >= 20) {
                text('What a perverted question. I… I don’t know what to say. Just… get out of my way!');
              } else {
                text(
                  "(Sobbing) That's just…. Sick… I'm too young to even have an opinion about that… I can't answer that question.",
                );
              }
            });
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Leave me the fuck alone, please!</em>');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>What a stupid question. Asking that after what you’ve done to me. Please, leave me alone!</em>');
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              text(' ');
              show(s.girlnames, '$girlnames');
              text(
                ' Affection toward you is too low. If you want to talk about something as intimate and perverse as bondage sex, it needs to be substantially higher.  ',
              );
            });
          });
          text(' ');
          s.scarefactor += 2;
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 10 && s.masterlove <= 19 && s.action3 === false) {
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
          if (s.descroll2 <= 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Wow, you really know how to make a situation awkward. Please, just leave me alone, okay?</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Shit, that was a stupid question. Do you really think I can give you an answer to that? I don’t even like you. Please, just leave me alone…</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>This was really awkward. I just… I can’t continue this discussion. Just leave me alone!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                "(Blushing) I… I don’t know what to say. I’m not discussing this with you. We're not even friends.</em>",
            );
          }
          text(' ');
          if (s.descroll2 >= 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Blushing) I’m really not… comfortable enough to have this conversation with you.</em>');
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              text(' ');
              show(s.girlnames, '$girlnames');
              text(
                " Affection toward you is too low. If you're going to talk about something as personal and perverse as bondage sex, it needs to be higher. ",
              );
            });
          });
          text(' ');
          s.scarefactor += 2;
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 20 && s.masterlove <= 44 && s.action3 === false) {
          text(' ');
          if (s.descroll2 === 1) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ehm, no, I’m not comfortable talking to you about such things.</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                "Please, you're really awkward. I don’t want to talk about it with you. I hope you can respect that.</em>",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Blushing) Please, I… I don’t think I can answer that. It’s way too personal.</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Do we really have to talk about such stuff? I don’t feel comfortable sharing that with you.</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('b', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Blushing) I’m… I… I don’t know what to say. This was really awkward.</em>');
          }
          html('<br><br>');
          el('b', {}, () => {
            el('em', {}, () => {
              show(s.girlnames, '$girlnames');
              text(
                " Affection toward you is too low. If you're going to talk about something as personal and perverse as bondage sex, it needs to be higher. ",
              );
            });
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove >= 45) {
          text(' ');
          if (s.action3 === false) {
            text('Your relationship with ');
            show(s.girlname, '$girlname');
            text(
              ' is strong enough for her to offer you an open and honest answer regarding her feelings towards bondage sex. ',
            );
          }
          text(' ');
          if (s.action3 === true) {
            text(
              "By strategically placing phrases said with an imperious attitude, you succeed in your attempt to dominate the girl. She's caught off guard and feels compelled to respond to your question. ",
            );
            s.willpower -= 1;
          }
          html('<br><br>');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 2) {
            text(' ');
            show(s.girlname, '$girlname');
            html(
              ', on the other hand, is as bland and boring as a girl can be. Even thinking about the realm of bondage and demeaning sex makes her sick to her stomach.  <br>' +
                '<br>',
            );
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'Ehm, I don’t know what to say other than it’s twisted, perverted and unhealthy. Why should I even have an opinion?</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'Ehm, I don’t know what to say really. It’s totally unnatural to like anything that’s not nice or common. I mean, what healthy person likes getting her ass whipped?</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (s.body >= 3) {
                  text(
                    'Why… I’m having trouble understanding the question. It’s sick and degrading. So, no, I don’t like it. No one should!',
                  );
                } else {
                  text(
                    "I really don’t have an opinion. I'm still too young to… to discuss stuff like that. I think it's something mostly adults do.",
                  );
                }
              });
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It’s sick! It’s something made up by perverted, old men with too little stuff to do.</em>');
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>I find it appalling! And disgusting! Just thinking about it gives me the shivers!</em>');
            }
            text(' ');
            if (s.willpower >= 10 && s.action3 === true && s.masterlove <= 49) {
              html(' <em>And I don’t like it when you speak to me in that tone!</em>');
            }
            text(' ');
          }
          text(' ');
          if (
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 3 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 12
          ) {
            text(' Degrading sex may have turned on ');
            show(s.girlname, '$girlname');
            html(
              " a few times, but she's still not comfortable with going all the way and letting herself be tied up.  <br>" +
                '<br>',
            );
            if (s.chance >= 1 && s.masterlove >= 50 && s.scarefactor <= 1 && s.traitvanilla !== true) {
              t.try = true;
            }
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It’s unhealthy and wrong. So no, I don’t like it!</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (t.try === true) {
                  text(
                    "I don’t know really… You mean you want us to try it? Then you'd have to be really careful, okay?",
                  );
                  s.bondboost = true;
                } else {
                  text('How can pain be good? I mean, it’s just wrong!');
                }
              });
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It’s evil. It’s twisted and it’s totally unnatural. It should be made illegal!</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (t.try === true) {
                  text(
                    'Hmm… I guess I know where this is leading. You want to try it… with me? Okay, I trust you and all that, but you have to be really careful, okay?',
                  );
                  s.bondboost = true;
                } else {
                  text('At first, I didn’t even know about it to be something people did. I mean, it’s sick. Right?');
                }
              });
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It’s just wrong. I can’t imagine how someone might actually enjoy it.</em>');
            }
            text(' ');
            if (s.willpower >= 10 && s.action3 === true && s.masterlove <= 49 && t.try !== true) {
              html(" <em>By the way, it's not necessary to speak to me in that tone!</em>");
            }
            text(' ');
            if (t.try === true) {
              html('<br><br><strong>Special event enabled!</strong><br><br>');
              show(s.girlnames, '$girlnames');
              text(' sudden curiosity provides a +30 chance bonus to all bondage rolls for a couple of hours!  ');
            }
            text(' ');
          }
          text(' ');
          if (
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 13 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29
          ) {
            html(
              " The girl is undecided about whether she like bondage sex or not. There's a glimmer of interest, but she's a long way from comprehending the actual depths of depravity.  <br>" +
                '<br>',
            );
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I don’t know. I guess I like it sometimes when the guy is dominant. But… real pain…? Blood? No, that’s a bit too much for me.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I like to be dominated sometimes, if it doesn’t go too far. But whipping? No! A spanking can be nice if done properly, but I’ll never go further than that.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'Having a dominant guy is hot sometimes but I don’t think taking it beyond a spanking would do it for me. I don’t really like getting tied up and left defenseless. </em>',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (s.action3 === false) {
                  text('I need some control. I can take a dominant guy, but he’s not supposed to hurt me for real.');
                } else {
                  text(
                    "You don’t have to speak to me like that… Anyway, yes, I do like it when a man's dominant, but he shouldn’t hurt me, strangle me, or do something that's sick.",
                  );
                }
              });
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (s.action3 === false) {
                  text(
                    'I don’t wanna lose control. I like it when a guy grabs me by the waist and fucks me, and slaps my ass a few times but… Whips? Hooks? Nah. Not for me really.',
                  );
                } else {
                  text(
                    "Why the attitude? You think I'm gonna like it more just because you speak in that tone? Well, I… I guess I like a passionate spanking, and dominant guys are hot, if they don’t overdo it. That's all I have to say.",
                  );
                }
              });
            }
            text(' ');
          }
          text(' ');
          if (
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 34
          ) {
            html(
              " Depravity and abuse have piqued the girl's interest, and she's starting to believe that bondage is a pleasurable experience.  <br>" +
                '<br>',
            );
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                if (s.action3 === false) {
                  text(
                    'I enjoy a session of spanking sometimes, sure, or a few lashes with the whip if it’s not done too hard.',
                  );
                } else {
                  text(
                    '(Silence) That was a straight-up question… Ehm, well, yeah, I guess I like it. I don’t know my limits yet but a dominant guy causing me pain is a real turn-on if done right. I don’t wanna bleed or get seriously hurt, though.',
                  );
                }
                text(' ');
              });
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I find getting tied up pretty arousing. The guy’s not supposed to go sadistic all over me, but a blindfold, a few rough thrusts – sure! I can handle that.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I can take it if a guy dominates me and takes the lead. I like getting taken. But as long as it doesn’t hurt too much.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I can appreciate a good spanking. Or getting tied up. As long as it’s not too rough. No real whips or chains or anything like that… I don’t wanna bleed.</em>',
              );
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'As long as I’m not put on a dildo stool or get tied up and whipped, I can enjoy a lighter bondage session, sure. </em>',
              );
            }
            text(' ');
          }
          text(' ');
          if (
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 35 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
          ) {
            text(' ');
            if (s.descroll2 <= 1) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I find it pretty arousing. I’d love to experiment further, with someone who knows what he’s doing.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I find the depravity… stimulating… arousing. I’m really interested in taking it a step further.</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>It’s very enthralling. I like the feeling but I’m still unsure about where my limit is.</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I think I could endure a bondage session pretty far. I fantasize about all sorts of stuff, but I’m not sure I’d enjoy them for real.</em>',
              );
            }
            text(' ');
            if (s.descroll2 >= 5) {
              el('b', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(
                ' <em>' +
                  'I think about it a lot. I’d really try to take it one step further. I find the pain very… relieving. It arouses me, almost more than ordinary sex.</em>',
              );
            }
            html('<br><br>');
            el('b', {}, () => {
              el('em', {}, () => {
                show(s.girlname, '$girlname');
                text(
                  " is on the verge of succumbing to genuine masochism, in which she will be forever vulnerable to her master's sexual dominance. ",
                );
              });
            });
            text(' ');
          }
          text(' ');
          if (
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 69
          ) {
            text(' ');
            s.arousal += 1;
            text(' Bondage and demeaning sex are ');
            show(s.girlnames, '$girlnames');
            html(
              " thing. You can push the girl to the limit without turning her off, and she'll willingly submit her body to practically any depraved deed.  <br>" +
                '<br>',
            );
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(': ');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text("It's wonderful. Turns me on more than anything else!");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "I'm dreaming about it, thinking about it. I'm almost obsessed. It's the best form of sex. Everything is better when I'm tied up!",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'As long as it doesn’t kill me, I don’t think I have a limit. I like the cane. I like the belt. I can even take hanging from the rack overnight. ',
                );
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  "I love it. Gettin' tied up, abused and fucked hard. It's a special feeling just… letting go and trust another person – your Master or Mistress.",
                );
              }
              text(' ');
              if (s.descroll2 === 5) {
                text(
                  "To be honest, it's the best thing I know when it comes to sex. I'm not a vanilla girl, I love kinky stuff and I love gettin' dominated by another person.",
                );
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
      if (s.action3 === true && s.chance <= 0) {
        text(' ');
        t.mani = true;
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " In your endeavor to dominate the girl, you've failed miserably. You misspoke, or she's too strong psychologically to be influenced by your remarks.  <br>" +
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
        if (s.descroll2 <= -1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>What? Stop speaking to me like that! You’re sick!</em>');
        }
        text(' ');
        if (s.descroll2 === 0) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>What are you trying to say? Stop talking like that, asshole. I’m nobody’s slave.</em>');
        }
        text(' ');
        if (s.descroll2 === 1) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>That was really fucking rude! Don’t talk to me like that! I’m not your slave!</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>You sick bastard! Leave me alone!</em>');
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Are you for real? Fucking sicko!</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('You’re just a perverted ');
            if (s.masterage >= 46) {
              text('old');
            }
            text(' man and I refuse to talk to you! Leave me alone!');
          });
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I… I don’t know what to say. You’re really awkward. Please. Leave me alone.</em>');
        }
        text(' ');
        if (s.descroll2 >= 6) {
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>I’m appalled. This is so… wrong. Please, just leave me alone, okay?</em>');
        }
        text(' ');
        s.spokensex = 10;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.scarefactor += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
