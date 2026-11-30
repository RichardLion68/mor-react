// Migrated from Twine passage "BondText" (tags: nobr).
import { audio, el, goto, html, include, random, s, setup, show, t, text, timed } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'BondText', tags: ['nobr'] };

export default function p_BondText() {
  if (s.endwhip !== true) {
    text(' ');
    s.descroll = random(1, 5);
    text(' ');
    s.descroll2 = random(1, 5);
    text(' ');
    s.descroll3 = random(1, 5);
    text(' ');
  }
  if (s.girlid === 13 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
    t.catun = true;
  }
  t.rann = random(1, 10);
  t.rann2 = random(1, 5);
  include('BondRules');
  text(' ');
  if (s.gagging === 1) {
    text('  ');
    t.canjade = true;
    text(' ');
    if (s.ballgag !== true) {
      text(' ');
      if (s.descroll === 1) {
        text('The girl moans out loud when you put a ball gag between her teeth.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You force a gag in between ');
        show(s.girlnames, '$girlnames');
        text(' teeth, making her screams muffled from now on.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You press a ball gag into ');
        show(s.girlnames, '$girlnames');
        text(' mouth, which will muffle her moans and make her unable to speak. ');
      }
      text(' ');
      if (s.descroll === 4) {
        text('You slip a ball gag in between ');
        show(s.girlnames, '$girlnames');
        text(' teeth and fasten it really tight behind her head.');
      }
      text(' ');
      if (s.descroll === 5) {
        text('You pry ');
        show(s.girlnames, '$girlnames');
        text(
          ' mouth open and press a ball gag in between her teeth, making her unable to scream out loud or talk to anyone.',
        );
      }
      text(' ');
      if (s.descroll === 1 || s.descroll === 4) {
        html('<br><br><strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text("That's it. Good girl. ");
            if (t.bday === true) {
              text('You don’t have to speak today. Let me do all the talking. ');
            }
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("Bite down on this. You're gonna need it, ");
            show(s.girlname, '$girlname');
            text('. ');
            if (s.age <= 18 && s.bondrounds <= 4) {
              text("And don’t think I'll go easy on you just because you're young.");
            }
            text(' ');
            if (t.bday === true) {
              text('Wow… This will be so special for you.');
            }
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("Now that's better. I like keeping things quiet.");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Mmmh… Now bite down on this');
            if (t.bday === true) {
              text(' birthday princess');
            }
            text('.');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text(' ');
            if (s.merc1state >= 1 && s.merc2state >= 1) {
              text("Let's not disturb my mercenaries with your cries. Bite down on this.");
            } else {
              if (s.avatars >= 2 && s.avIn_busy <= 0 && s.avIn_avatarunc !== true && s.avIn_likesadist <= 29) {
                text('There you go ');
                show(s.girlname, '$girlname');
                text('. We don’t want to upset ');
                show(s.avIn_girlname, '$avIn_girlname');
                text(' with your cries.');
              } else {
                text("That's a good girl. Now suck on this!");
              }
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      s.ballgag = true;
      text(' ');
      s.gagged = true;
      text(' ');
      t.justgagged = 1;
      text(' ');
      if (s.descroll2 === 4 && s.defcount >= 15) {
        s.defcount -= 1;
      }
      text(' ');
    }
    text(' ');
    if (s.ballgag === true && t.justgagged !== 1) {
      text(' ');
      if (s.descroll === 1) {
        text('You release the snap behind ');
        show(s.girlnames, '$girlnames');
        text(" head and let the ball fall out of her mouth. She's breathless and lets out a loud gasp. ");
      }
      text(' ');
      if (s.descroll === 2) {
        text('You remove the ball from ');
        show(s.girlnames, '$girlnames');
        text(' mouth and let her catch her breath for a moment.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You pull the ball out from ');
        show(s.girlname, '$girlname');
        text(' mouth and let it rest around her throat like a necklace. ');
      }
      text(' ');
      if (s.descroll === 4) {
        text('You open ');
        show(s.girlnames, '$girlnames');
        text(
          ' mouth with a sadistic squeeze, making her involuntarily spit the ball out with a cough. The girl continues to pant and moan from the disgrace.',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('You pull the ball out from ');
        show(s.girlnames, '$girlnames');
        text(' mouth, letting her move and relax her jaw for a moment.');
      }
      text(' ');
      if (s.descroll2 === 1) {
        html('<br><br> Strings of saliva connect her mouth to the gag before they snap off and land on her chin. ');
      }
      text(' ');
      if (s.descroll2 === 4) {
        html(
          '<br><br>' +
            ' A long string of saliva still connects the gag with her mouth when you remove it. It snaps after reaching a considerable length and smears her chin. ',
        );
      }
      html('<br><br>');
      if (s.willpower <= 0 && s.arousal <= 0) {
        text(' ');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Thank… Thank you for letting your slave breathe…</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Aw… Thank you, ');
            show(s.callname, '$callname');
            text('…');
          });
        }
        text(' ');
        if (s.descroll2 >= 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Sighs and inaudible mumblings.)</em>');
        }
        text(' ');
      }
      text(' ');
      if (s.arousal <= 0 && s.willpower >= 1) {
        text(' ');
        if (s.willpower <= 39 && s.willpower >= 1) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Fuck… Oww… My mouth hurts… ');
              if (s.bondage === 3) {
                text("And my ass… These dildos… They're killing me.");
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Please…. (cough) Untie me. I've had enough!</em>");
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text("(Disgraced panting) Please, I think I've had enough. Could you… Could you let me go now? ");
              if (s.bondage === 3) {
                text("This chair… It's killing me.");
              }
              text(' ');
              if (t.bday === true) {
                text('I… I don’t like my birthday present, please!');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.arousal <= -6) {
                text("Please, I'm gonna die. This feels so wrong. Untie me!");
              } else {
                text("I don’t want this… (cough) please, I've had enough.");
              }
            });
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.arousal <= -6) {
                text('Pleeeease… I beg you. Release me!');
              } else {
                text("What… (cough) Thank you… But I've… I've had enough… Please, can you release me now?");
              }
            });
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40) {
          text(' ');
          if (t.catun !== true) {
            text(' ');
            if (s.descroll2 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text("Noo! Fuck… Untie me. I'm done! ");
                if (t.bday === true) {
                  text('Who the fuck celebrate birthdays like this?');
                }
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
                text('Get… (cough) Get these ropes off now! ');
                if (t.bday === true) {
                  text("I'm done with this fucking… Celebration! Sick!");
                }
              });
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('(Disgraced panting) ');
                if (s.bondage === 3) {
                  text('Fuck! These fucking dildos. My ass and cunt are on fire… Untie me!');
                } else {
                  text("Get these fucking ropes off me now! I've had it!");
                }
                text(' ');
                if (t.bday === true) {
                  text('What kind of birthday party is this?');
                }
              });
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>(Coughing and panting) I command you to release me! Now!</em>');
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('(Irritated panting) What are you doing to me? Get these ropes off now! ');
                if (s.bondage === 3 && s.masterlove >= 10) {
                  text('My snatch hurts so much… and my ass…');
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
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 1) {
                text('Fu… ');
                show(s.pcFirstName, '$pcFirstName');
                text("… (cough) Listen to me! This is not okay. You're sick! You need help! Fuck!");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('I… (Cough) I never agreed to this! What are you doing? Please, let me go!');
              }
              text(' ');
              if (s.descroll2 >= 3) {
                if (s.masterlove >= 10) {
                  text("Please… End this depravity right now. There's still time… We don’t have to go this path…");
                } else {
                  text("(Cough) You… Fucking… Bastard… I… (cough) I… I'm gonna… (Cough)");
                }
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
      if (s.arousal >= 1 && s.willpower >= 1) {
        text(' ');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Mmmh… That was… interesting… Are we done, or do you want to continue abusing me?</em>');
        }
        text(' ');
        if (s.descroll2 === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (s.arousal >= 5) {
              text('Please… Fuck me… Abuse me… Ravage my body…');
            } else {
              text('Wow… (panting)…');
            }
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(" <em>I'm so exhausted… But this is… still interesting…</em>");
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            if (s.arousal >= 4) {
              text('I love it when you dominate me like this… Please… go on… Don’t let it be over…');
            } else {
              text("I'm so tired… You've ravaged this body… In so many… fantastic ways…");
            }
          });
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>That wasn’t so unpleasant… Wow… My feelings are so… wonderful…</em>');
        }
        text(' ');
      }
      text(' ');
      s.ballgag = false;
      text(' ');
      s.gagged = false;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.gagging === 2) {
    text('  ');
    if (s.oralgag !== true) {
      text(' ');
      t.canjade = true;
      text(' ');
      if (s.descroll === 1) {
        text('You manage to pry ');
        show(s.girlnames, '$girlnames');
        text(
          ' mouth open with an oral gag. This will make you able to face-fuck her at any time you want from now on.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text('You force an oral gag ring between ');
        show(s.girlnames, '$girlnames');
        text(' teeth, which completely opens up her mouth and makes it ready to be used as a cum-bucket.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You open ');
        show(s.girlnames, '$girlnames');
        text(
          ' mouth with an oral gag, while smiling dominantly at the girl. A stream of saliva gushes out almost immediately, making her mouth even more desirable and wet.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'The girl gasps from nervousness as you pry an oral gag over her face and open up her mouth, making it ready, like any other hole on her body.',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('You manage to pry an oral gag over ');
        show(s.girlnames, '$girlnames');
        text(' ');
        if (s.body <= 2) {
          text('little');
        }
        text(' mouth, making it open and ready for a face-fuck.');
      }
      text(' ');
      if (s.descroll === 3) {
        html('<br><br><strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('There we go. Keep that cute mouth open for your master. ');
            if (t.bday === true) {
              text("There's gotta be a lot of white cake juice for you tonight, princess. Haha.");
            }
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("That's it ");
            if (s.age <= 19) {
              text('little girl');
            } else {
              text('fuck-meat');
            }
            text(', keep your mouth open. ');
            if (t.bday === true) {
              text("Honestly, I don’t have any cake for you, but we'll fill that hole with something. I promise.");
            }
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Now be a good girl and move that tongue around for me.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text("You're so good. An obedient slave should keep her mouth open all the time.");
          }
          text(' ');
          if (s.descroll2 === 5) {
            text("That's it. I like it better when you have that mouth open.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      s.oralgag = true;
      text(' ');
      s.gagged = true;
      text(' ');
      t.justgagged = 1;
      text(' ');
    }
    text(' ');
    if (s.oralgag === true && t.justgagged !== 1) {
      text(' ');
      if (s.descroll === 1) {
        text('You remove the girl’s oral gag, which leaves a trail of saliva that smears all over her lower face.');
      }
      text(' ');
      if (s.descroll === 2) {
        text("You pry the oral gag out from the girl's teeth, letting her moan and relax her jaw for a moment.");
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'When you remove the gag, a long string of saliva leaves the girl’s mouth and lands on the floor beneath her.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text('You remove the gag from ');
        show(s.girlnames, '$girlnames');
        text(' trembling mouth. She relaxes her jaw for a second and lets out a sigh of relief. ');
      }
      text(' ');
      if (s.descroll === 5) {
        show(s.girlname, '$girlname');
        text(' sighs from relief as you remove the oral gag that’s been prying her mouth open. ');
      }
      html('<br><br>');
      if (s.willpower <= 0) {
        text(' ');
        if (s.descroll2 === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Thank… Thank you for letting me breathe properly, ');
            show(s.callname, '$callname');
            text('.');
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
            text('Thank you, ');
            show(s.callname, '$callname');
            text('.');
          });
        }
        text(' ');
        if (s.descroll2 === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>(Disgraced panting) Thank… Thank you, sir.</em>');
        }
        text(' ');
        if (s.descroll2 === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text("Oow… My jaw's hurting really bad, ");
            show(s.callname, '$callname');
            text('.');
          });
        }
        text(' ');
        if (s.descroll2 === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('Thanks… ');
            show(s.callname, '$callname');
            text("… I hope you're satisfied with me.");
          });
        }
        text(' ');
      }
      text(' ');
      if (s.arousal <= 0) {
        text(' ');
        if (s.willpower <= 39 && s.willpower >= 1) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Please, don’t do that again, okay? This is just sick… ');
              if (t.bday === true) {
                text('Who celebrates birthdays like this?');
              }
            });
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Awwh… That was really unpleasant…</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Please… Not again…</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(" <em>Aww… My jaw's cramping really bad…</em>");
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>(Irritated panting) What are you doing?</em>');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Don’t do that again, okay? ');
              if (t.bday === true) {
                text("I've had it. This is not the proper way to celebrate a birthday.");
              }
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
              text('Fuuuuck… Throw that thing away! ');
              if (s.masterlove <= 9) {
                text('asshole. Untie me, okay!');
              }
            });
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Disgraced panting) What the hell are you doing? ');
              if (t.bday === true) {
                text("I've had it with your sick… Celebrations. Untie me!");
              }
            });
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Aaawh… fuck…!</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('(Irritated panting) Not again, okay? ');
              if (s.masterlove <= 9) {
                text("Just… Just fuckin' let me go!");
              }
            });
          }
          text(' ');
        }
        text('  ');
      } else {
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text('  ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Oooh… Shit… That was… Special…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('MMmhh… Oow…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Mmh… Ahh…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Ahhh…. Oow…');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Ouch… Ahh… ');
            if (s.arousal >= 4) {
              text('(Smiling submissively)');
            }
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      s.oralgag = false;
      text(' ');
      s.gagged = false;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.folding === 1) {
    text('  ');
    if (s.blindfold !== true) {
      text(' You place blindfold over eyes. ');
      s.blindfold = true;
      text(' ');
      t.justfolded = 1;
      text(' ');
    }
    text(' ');
    if (s.ballgag === true && t.justfolded !== 1) {
      text(' You remove blindfold ');
      s.blindfold = false;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.slapping === 1) {
    text(' ');
    s.pic = 69;
    text(' ');
    s.noclick = true;
    text(' ');
    t.canjade = true;
    text(' ');
    if (s.endwhip !== true) {
      text(' ');
      timed('1.5s', () => {
        text(' ');
        goto('Bondagemaster');
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.descroll === 1) {
      text('You land a hard slap over ');
      show(s.girlnames, '$girlnames');
      text(' cheek.');
    }
    text(' ');
    if (s.descroll === 2) {
      text('You slap ');
      show(s.girlname, '$girlname');
      text(' over her cheek.');
    }
    text(' ');
    if (s.descroll === 3) {
      text('A wet, echoing smack lands over ');
      show(s.girlnames, '$girlnames');
      text(' cheek.');
    }
    text(' ');
    if (s.descroll === 4) {
      text('You strike ');
      show(s.girlname, '$girlname');
      text(' over her face with an open palm.');
    }
    text(' ');
    if (s.descroll === 5) {
      text('You punish ');
      show(s.girlname, '$girlname');
      text(' with a deafening strike over her cheek.');
    }
    text(' ');
    t.hurtroll = random(1, 15);
    text(' ');
    if (t.hurtroll === 1 && s.masterhealth >= 15 && s.gagged === true) {
      html(
        "<br><br><strong>Fuck!</strong> You cut yourself on your slave's gag. Your <strong>" +
          'Health (-1)</strong> has decreased! ',
      );
      s.masterhealth -= 1;
      text(' ');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(': ');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (s.gagged !== true) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
          text(' ');
          if (s.descroll2 === 1) {
            text('Ouch! Again, ');
            show(s.callname, '$callname');
            text('! ');
            if (s.health <= 10) {
              text("I'm really… hurt… But… I want you to continue!");
            }
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Mmmh! Oouch… Please, hurt me again, ');
            show(s.callname, '$callname');
            text('. ');
            if (t.bday === true) {
              text('This is the best birthday ever!');
            }
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('MMmmh! Oh… ');
            if (t.bday === true) {
              text('Please, I deserve this! Best gift ever!');
            }
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(' ');
            if (s.health <= 10) {
              text('Ugh… I… I love… when you… treat me… bad…');
            } else {
              text('Again, please! I love you…');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 5) {
            if (s.health <= 10) {
              text("Ouch! I'm… passing… out…");
            } else {
              text('Fuuuck! Yes…');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower <= 12 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (s.descroll2 === 1) {
            text('Ouch! Please… No…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Noo… Please, have mercy.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Why… (Sobbing)… Why ');
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('No, stop it. Please! (Sobbing)');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text("(Sniveling) No please, I beg you. I'll blow your cock. Just let me go… ");
            s.promisedoral = true;
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 13 && s.willpower <= 39 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (s.girlid !== 1) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Ouch! Please! Not again!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Ouch! Fuck…');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('(Sobbing) Ouch! Why… Are you… doing this to me?');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Ouch! F… Please… I've had enough.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Ooow! Why are you doing this?');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Ouch! (Sobbing) Please… No… Why are you doing this?');
            }
            text('  ');
            if (s.descroll2 === 2) {
              text("(Sobbing) Please… I promise I'll be a good maid. I'm so sorry if I've disappointed you.");
            }
            text('  ');
            if (s.descroll2 === 3) {
              text(
                "OUCH! (Sobbing) Please… Mr. Robert's manservant ca… can vouch for me. I'm a good girl. I don’t deserve this… I beg you…",
              );
            }
            text('  ');
            if (s.descroll2 === 4) {
              text('Ouch! Why… Why are you hurting me? I want to be a good girl... Please…');
            }
            text('  ');
            if (s.descroll2 === 5) {
              text('Oww! No, please, I don’t deserve this!');
            }
            text('  ');
          }
          text('  ');
        }
        text(' ');
        if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (s.girlid !== 2 && s.girlid !== 13 && s.girlid !== 11) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Oww! Shit!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Ouch! What the hell are you doing?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Oww. Fucking stop it!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Ouch!');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Ouch. What the fuck?');
            }
            text(' ');
          }
          text('   ');
          if (s.girlid === 2) {
            text('  ');
            if (s.descroll2 === 1) {
              text("FUCK! Don’t do that again, okay? I'll fucking stick that hand up your own ass!");
            }
            text('  ');
            if (s.descroll2 === 2) {
              text('Ouch! Asshole!');
            }
            text('  ');
            if (s.descroll2 === 3) {
              text("Aww! Fuck! (Spit) I'm gonna get you for this!");
            }
            text('  ');
            if (s.descroll2 === 4) {
              text('OW!');
            }
            text('  ');
            if (s.descroll2 === 5) {
              text("Aoow! Don't… (spit) Don’t fucking do that again! I'm warning you!");
            }
            text('  ');
          }
          text('          ');
          if (s.girlid === 13) {
            text('  ');
            if (s.descroll2 === 1) {
              text('Aww! Wh… Why are you beating me? Please, ');
              show(s.pcFirstName, '$pcFirstName');
              text(". Don’t do this! It won't serve any of us.");
            }
            text('  ');
            if (s.descroll2 === 2) {
              text("Ouch! I've done nothing to deserve this… Please.");
            }
            text('  ');
            if (s.descroll2 === 3) {
              text('OUCH! N… Not again. Please…');
            }
            text('  ');
            if (s.descroll2 === 4) {
              text("Ow! I'm begging you. This isn’t right!");
            }
            text('  ');
            if (s.descroll2 === 5) {
              text("Ouch! What the hell… Come on… You're insane!");
            }
            text('  ');
          }
          text('          ');
          if (s.girlid === 11) {
            text('  ');
            if (s.descroll2 === 1) {
              text('FUCK! Haha! Is that all you got?');
            }
            text('  ');
            if (s.descroll2 === 2) {
              text("Ouch! Asshole! You can do better. But you'll never fucking break me.");
            }
            text('  ');
            if (s.descroll2 === 3) {
              text("Aww! Fuck you! I'm gonna make an example of you one day!");
            }
            text('  ');
            if (s.descroll2 === 4) {
              text('OUCH! Haha… (spit) You punch like a 12-year-old girl.');
            }
            text('  ');
            if (s.descroll2 === 5) {
              text('Oooow! (Spit) fuck! Haha… This makes you feel powerful? ');
            }
            text('  ');
          }
          text(' ');
        }
        text('   ');
      } else {
        text(' ');
        if (s.descroll2 === 1) {
          text('Ooummppg…');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('Nnn… MMphf…');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('N… Ghh…');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('OOmphf…');
        }
        text(' ');
        if (s.descroll2 === 5) {
          text('Aahh! Mmmphf…');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
    t.rando = random(1, 8);
    text(' ');
    if (s.descroll2 >= 4) {
      s.pain += 1;
    }
    text(' ');
    if (s.humiliation <= 12 && s.descroll2 === 1) {
      s.humiliation += 1;
    }
    text(' ');
    if (s.humiliation >= 3 && s.defcount >= 1 && t.rando <= 2) {
      s.defcount -= 1;
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 35 && s.descroll2 === 1) {
      s.arousal -= 1;
    }
    text(' ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40 && s.chance >= 1 && s.arousal <= 5) {
      s.arousal += 1;
    }
    text(' ');
    t.healthdown = random(1, 5);
    text(' ');
    if (s.masterstrength >= 60) {
      t.healthdown -= 1;
    }
    text(' ');
    if (s.masterstrength >= 80) {
      t.healthdown -= 1;
    }
    text(' ');
    if (s.body <= 1) {
      t.healthdown -= 1;
    }
    text(' ');
    if (s.descroll <= 2 && s.afraid <= 40) {
      s.afraid += 1;
    }
    text(' ');
    if (t.healthdown <= 1) {
      s.health -= 1;
      s.tempstamina -= 1;
    }
    text(' ');
  }
  text(' ');
  if (s.slapping === 2) {
    text(' ');
    s.pic = 69;
    text(' ');
    s.noclick = true;
    text(' ');
    t.canjade = true;
    text(' ');
    if (s.endwhip !== true) {
      text(' ');
      timed('2s', () => {
        text(' ');
        goto('Bondagemaster');
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.descroll === 1) {
      text('You slap ');
      show(s.girlnames, '$girlnames');
      text(' ass really hard.');
    }
    text(' ');
    if (s.descroll === 2) {
      text('You land a hard slap on ');
      show(s.girlnames, '$girlnames');
      text(' buttocks.');
    }
    text(' ');
    if (s.descroll === 3) {
      text('Your slap causes the rack to clatter from the impact.');
    }
    text(' ');
    if (s.descroll === 4) {
      text("Your slap is so hard that it's echoes can be heard out in the hallway..");
    }
    text(' ');
    if (s.descroll === 5) {
      text('You land a hard slap over ');
      show(s.girlnames, '$girlnames');
      text(' shivering buttocks.');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(': ');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (s.gagged !== true) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
          text(' ');
          if (s.descroll2 === 1) {
            text('Ouch! Again, ');
            show(s.callname, '$callname');
            text('! Punish my naked ass.');
            if (s.health <= 10) {
              text("I'm really… hurt… But… I need more… ");
              if (t.bday === true) {
                text('I want to remember this birthday. As you promised!');
              }
            }
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Oouch… Please, slap my ass again, ');
            show(s.callname, '$callname');
            text('. ');
            if (t.bday === true) {
              text('Your little princess has been a very bad girl.');
            }
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('MMmh! Oh…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(' ');
            if (s.health <= 10) {
              text('Ugh… Oooh…');
            } else {
              text('Again, please! I love getting my ass spanked…');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 5) {
            if (s.health <= 10) {
              text("Ouch! I'm… almost passing… out…");
            } else {
              text('Fuuuck! Yes… My ass is burning! I love it… Please, punish me…');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower <= 12 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (t.punok === undefined) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Ouch! Please… No…');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Noo… It hurts!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Why… (Sobbing)… Why ');
              show(s.callname, '$callname');
              text('? My ass is burning.');
            }
            text(' ');
            if (s.descroll2 === 4) {
              if (s.descroll === 1) {
                text('Ouch! Not on my pussy! Please!');
              } else {
                text('No, stop it. Please! (Sobbing) My ass is burning.');
              }
            }
            text(' ');
            if (s.descroll2 === 5) {
              if (s.descroll === 1) {
                text("(Sniveling) No please, My ass… Not my ass… I'll blow your cock. Anything! Just stop this! ");
                s.promisedoral = true;
              } else {
                text('Ooouch!');
              }
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text("Ooow… I'm so, so sorry ");
              show(s.callname, '$callname');
              text('…');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Ouch!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Awww… Sorry if I've behaved badly… (faint sobbing)…");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Aww! Please…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Ouch! Th… Thank you for teaching this girl about obedience…');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 13 && s.willpower <= 39 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (t.punok === undefined) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Ouch! Please! Not again!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Ouch! Fuck…');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('(Sobbing) Ouch! Why… Please stop!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Ouch! F… Please… I've had enough.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Ooow!');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Ouch!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("Aww! I'm so sorry if I've behaved badly… Are we done?");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Ouch! Please, lesson learned!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("Oooooow! Okay, okay, I've learned my lesson.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Ouch… Da….');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (t.punok === undefined) {
            text(' ');
            if (t.catun !== true) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Oww! Shit!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Ouch! What the hell are you doing?');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Oww. Fucking stop it!');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Ouch!');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('Ouch. What the fuck?');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                text('Ouch! Stop this right now! I never agreed to this!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Get your hands off me! Why? I don’t deserve this?');
              }
              text(' ');
              if (s.descroll2 >= 3) {
                if (s.masterlove >= 10) {
                  text(
                    'Ouch! Okay… Okay, I get this. I understand you like tormenting girls… But I don’t like getting tormented, okay?',
                  );
                } else {
                  text(
                    "You… Sick bastard… Stop this! I'm not some little disobedient girl you can have your way with!",
                  );
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Fuck! Okay… Lesson learned. That was fucking too hard.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Ouch!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Awww! Fuck…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Ow… Ow… Too hard… Please…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("Aooow! Fuck! Okay, I'll improve… Don’t have to hit me so hard.");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll2 === 1) {
          text('Ooummppg…');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('Nnn… MMphf…');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('N… Ghh…');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('OOmphf…');
        }
        text(' ');
        if (s.descroll2 === 5) {
          text('Aahh! Mmmphf…');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
    if (s.endwhip !== true) {
      text(' ');
      if (s.descroll2 >= 4) {
        s.pain += 1;
      }
      text(' ');
      if (s.humiliation <= 12 && s.descroll2 === 1) {
        s.humiliation += 1;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 35 && s.descroll2 === 1) {
        s.arousal -= 1;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40 && s.chance >= 1 && s.arousal <= 5) {
        s.arousal += 1;
      }
      text(' ');
      if (s.descroll <= 2 && s.afraid <= 20 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
        s.afraid += 1;
      }
      text(' ');
      if (t.punok === true && s.defcount >= 1 && s.defcount <= 6 && s.descroll2 === 5) {
        s.defcount -= 1;
      }
      text(' ');
      t.healthdown = random(1, 7);
      text(' ');
      if (s.masterstrength >= 60) {
        t.healthdown -= 1;
      }
      text(' ');
      if (s.masterstrength >= 80) {
        t.healthdown -= 1;
      }
      text(' ');
      if (s.body <= 1) {
        t.healthdown -= 1;
      }
      text(' ');
      s.spankmarks += 1;
      text(' ');
      s.landedstrikes += 1;
      text(' ');
      if (t.healthdown <= 1) {
        s.health -= 1;
        s.tempstamina -= 1;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.whippingass === 1) {
    text(' ');
    s.pic = 69;
    text('  ');
    t.whip = true;
    text(' ');
    t.canjade = true;
    text(' ');
    include('Whipping');
    text(' ');
    s.noclick = true;
    text(' ');
    if (s.endwhip !== true) {
      text(' ');
      timed('1.5s', () => {
        text(' ');
        goto('Bondagemaster');
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.whippingass === 2) {
    text(' ');
    s.pic = 69;
    text('  ');
    t.whip = true;
    text(' ');
    t.canjade = true;
    text(' ');
    include('Whipping');
    text(' ');
    s.noclick = true;
    text(' ');
    if (s.endwhip !== true) {
      text(' ');
      timed('1.5s', () => {
        text(' ');
        goto('Bondagemaster');
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.whippingass === 3) {
    text(' ');
    s.pic = 69;
    text(' ');
    t.whip = true;
    text('  ');
    s.noclick = true;
    text(' ');
    include('Whipping');
    text(' ');
    if (s.endwhip !== true) {
      text(' ');
      timed('1.5s', () => {
        text(' ');
        goto('Bondagemaster');
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.clamping === 1) {
    text(' ');
    if (s.clamped !== true) {
      text(' ');
      t.canjade = true;
      text(' ');
      if (s.descroll === 1) {
        text('One by one, slowly and sadistically, you pinch ');
        show(s.girlnames, '$girlnames');
        text(' delicate nipples with two weighted clamps.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('Slowly and meticulously, you squeeze ');
        show(s.girlnames, '$girlnames');
        text(' nipples with two metal clamps.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('You pinch ');
        show(s.girlnames, '$girlnames');
        text(' ');
        if (s.age <= 19) {
          text('teenage');
        }
        text(
          ' nipples with slow, extended squeezes. The clamps dangle from her breasts as she responds to the pain by twisting her ',
        );
        if (s.age <= 19) {
          text('little');
        }
        text(' body and shivering uncontrollably. ');
      }
      text(' ');
      if (s.descroll === 4) {
        text('Slowly, you clamp ');
        show(s.girlnames, '$girlnames');
        text(
          ' nipples and talk to her in a dominant way during the prolonged ordeal. She moans and frowns as the pain runs through her in long agonizing waves. ',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('You pinch the tips of ');
        show(s.girlnames, '$girlnames');
        text(
          " nipples with two metal clamps. She twitches from side to side and doesn’t know how to handle the pain that's currently overwhelming her. ",
        );
      }
      text(' ');
      if (t.bday === true && s.descroll >= 4) {
        t.ran = random(1, 4);
        html('<br><br><strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Happy birthday! Oww… I think your breasts have grown, ');
            show(s.girlname, '$girlname');
            text('. How nice!');
          }
          text(' ');
          if (t.ran === 2) {
            text('Here we go, princess. Nice… Yeah… Again, happy birthday. Remember this, okay?');
          }
          text(' ');
          if (t.ran >= 3) {
            text("Mmmh… You like this! Yeah? Good, because it's my present to you (smile).");
          }
          text(' ');
        });
        text(' ');
      }
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        if (s.descroll === 2 || s.descroll === 4) {
          text(' ');
          if (s.punok === undefined) {
            s.masterlove -= 1;
          }
          text(' ');
          if (s.humiliation <= 14) {
            s.humiliation += 1;
          }
          text(' ');
          if (s.descroll2 >= 4 && s.defcount >= 7) {
            s.defcount -= 1;
          }
          text(' ');
        }
        text(' ');
      }
      if (s.pain >= 10) {
        s.chance -= 10;
      }
      if (s.chance >= 10) {
        s.arousal += 1;
      }
      if (s.chance <= 0 && s.arousal <= -5) {
        s.arousal -= 1;
      }
      if (s.descroll >= 5 && s.skillroll <= 40) {
        s.tempstamina -= 1;
      }
      if (s.descroll === 1 && s.skillroll <= 50 && s.health >= 15) {
        s.health -= 1;
      }
      if (s.chance <= -30) {
        s.likesadist -= 1;
      }
      if (s.descroll >= 3) {
        s.pain += 1;
      }
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        text(' ');
        if (s.descroll === 2 || s.descroll === 4) {
          text(' ');
          if (s.masterlove <= 79) {
            s.masterlove += 1;
          }
          text(' ');
          if (s.happiness <= 79) {
            s.happiness += 1;
          }
          text(' ');
          s.arousal += 1;
          text(' ');
        }
        text(' ');
      }
      html('<br><br>');
      if (s.nipplewear <= 2) {
        text('Her nipples are soft and fresh, without signs of abuse.');
      }
      text(' ');
      if (s.nipplewear >= 3 && s.nipplewear <= 9) {
        text('By now, her nipples are reddish and a bit sore.');
      }
      text(' ');
      if (s.nipplewear >= 10 && s.nipplewear <= 19) {
        text('Her nipples are really reddish and sore from abuse.');
      }
      text(' ');
      if (s.nipplewear >= 20 && s.nipplewear <= 39) {
        text('Your abuse has made the entire areola red and sore.');
      }
      text(' ');
      if (s.nipplewear >= 40 && s.nipplewear <= 59) {
        text("A large part of the girl's breasts are now reddish and sore from abuse.");
      }
      text(' ');
      if (s.nipplewear >= 60) {
        text('The girl’s entire breasts are red and swollen from abuse.');
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        html('<br><br>');
        if (s.gagged === false) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fuuuuck… it hurts sooo good!!</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>AH! AH! Ah, YES!</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>FUUUUCK! That feels soo nice!</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Awww…. Yeees… (moaning)</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmmh… Yeees…</em>');
          }
          text(' ');
        }
        text(' ');
        if (s.gagged === true) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmmhf!</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No...ghh... mmmmh!</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ooohhggh... N....</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ouh... ammmh...</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Pl... n....</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (
        s.willpower >= 40 &&
        s.descroll3 <= 9 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
        s.chance <= 0
      ) {
        html('<br><br>');
        if (s.gagged === false) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Fuuuuck… Get them off me! GET THEM OFF ME!</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No...ghhh… oouch! Take them off! Fuck!</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>FUUUUCK! Get them off. Get’em off or you’ll be sorry!</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>God! It fucking hurts!!</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Pleaaasee…. NO! Remove them! Fuck it hurts!</em>');
          }
          text(' ');
        }
        text(' ');
        if (s.gagged === true) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmmhf!</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>No...ghh... mmmmh!</em>');
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ooohhggh... N....</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ouh... ammmh...</em>');
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Pl... n....</em>');
          }
          html('<br><br>');
          el('strong', {}, () => {
            text("You've equipped ");
            show(s.girlname, '$girlname');
            text(' with a gag, which makes her voice inaudible.');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        html('<br><br>');
        t.bond = true;
        include('Success');
        html('<br><br>');
        if (s.descroll === 1) {
          text('The pain suddenly transforms into a delicate sensation that sends small ripples of arousal through ');
          show(s.girlnames, '$girlnames');
          text(' body.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl turns silent as she starts exploring this new forbidden, arousing sensation running through her breasts. ',
          );
          if (s.likesadist <= 39) {
            s.likesadist += 1;
          }
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The pain morphs into a strange sensation of sexual excitement, causing the girl to utter a loud and passionate moan.',
          );
          if (s.arousal <= 6) {
            s.arousal += 1;
          }
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'Suddenly, while alternating between emotions of pain and excitement, a shiver of lustful arousal hits the girl, which turns her on. ',
          );
          s.arousal += 1;
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            'Your skilled handling – pinching her nipples and fondling her breasts in a dominating, yet passionate way, transforms the girl’s pain into pure sexual pleasure.',
          );
        }
        text(' ');
        if (s.descroll === 5 && s.descroll3 === 5) {
          s.arousal += 1;
        }
        text(' ');
        if (s.descroll === 2 || s.descroll === 5) {
          if (s.nipplerounds <= 12) {
            s.arousal += 2;
          }
          text(' ');
        }
        text(' ');
        s.arousal += 1;
        text(' ');
        if (t.raise === true && s.bondskill <= 69) {
          html('<br><br> Your <strong>Bondage skill (+1)</strong> has increased! ');
          s.bondskill += 1;
          text(' ');
        }
        text('  ');
      }
      text('  ');
      if (s.skillroll <= 40 && s.pain <= 5) {
        s.pain += 1;
      }
      text(' ');
      s.nipplewear += 2;
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        s.arousal -= 1;
      }
      text(' ');
      s.clamped = true;
      text(' ');
      t.justclamped = true;
      text(' ');
    }
    text(' ');
    if (s.clamped === true && t.justclamped !== true) {
      text(' ');
      t.canjade = true;
      text(' ');
      if (s.descroll === 1) {
        text('You pull both clamps off with a painful jerk!');
        s.nipplewear += 2;
      }
      text(' ');
      if (s.descroll === 2) {
        text('You pull each clamp off with a sadistic slowness.');
        s.nipplewear += 1;
      }
      text(' ');
      if (s.descroll === 3) {
        text('You grab ');
        show(s.girlnames, '$girlnames');
        text(' ');
        if (s.body <= 2) {
          text('small');
        }
        text(' breasts firmly and pull each clamp of with a sadistic twisting motion.');
        s.nipplewear += 1;
      }
      text(' ');
      if (s.descroll === 4) {
        text('You pull each clamp off with a twisting jerk, which almost shocks the ');
        if (s.age <= 18) {
          text('young');
        }
        text(' girl with an extreme sensation of pain.');
        s.nipplewear += 1;
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          'You remove each clamp carefully, taking your time to observe and enjoy the reddish marks left behind by the clamps.',
        );
      }
      text(' ');
      if (s.descroll >= 3) {
        html('<br><br><strong>You: </strong>');
        el('em', {}, () => {
          text(' ');
          if (s.age >= 20) {
            text(' ');
            if (s.descroll2 === 1) {
              text("That's it. Good. Your boobs really needed that. A Master to show them what pain is.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('There we go. Feeling better, ');
              show(s.girlname, '$girlname');
              text('? You want daddy to put them on again?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Oooh… Your breasts are so nice to look at. Especially when they're sore.");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("That's it. Scream it out.");
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Pain is so good for you. Come on. Accept it.');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Those young breasts of yours… Looking all reddish and sore now… Wonderful.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('There we go, young lady. Feeling better? You want your daddy to put them on again?');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Yes… Good little girl…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("There we go. Now that wasn't so hard? You're so good, aren't you, young lady?");
            }
            text(' ');
            if (s.descroll2 === 5) {
              if (s.girlid === 1) {
                text('There we go ');
                show(s.girlname, '$girlname');
                text(
                  ". You never thought you'd end up in a bondage dungeon while you were scrubbing floors for Mr. Robert? (Sadistic snicker)",
                );
              } else {
                text('What a good little girl…');
              }
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.descroll >= 3) {
        s.pain += 1;
      }
      text(' ');
      if (s.skillroll <= 30 && s.stampoints >= 3) {
        s.stampoints -= 1;
      }
      text(' ');
      addmins(6);
      s.daycount += 1;
      if (s.descroll >= 5 && s.tempstamina >= 40) {
        s.tempstamina -= 1;
      }
      html('<br><br>');
      if (s.gagged === false) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 49) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.descroll2 === 2) {
                text('No, no, don’t! Ooouch…');
              } else {
                text('Fuuuck that hurts…');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 2) {
                text('No! Get them away from me!');
              } else {
                text('AAAH!!');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>OUCH!!! (sobbing)</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.descroll2 === 2) {
                text('No, don’t do that! Fucking… A….');
              } else {
                text('Ooouch… Moonshit…');
              }
            });
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ahhh! Fuck! My nipples!</em>');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.descroll2 === 2) {
                text('Ooh… Yes… Please…');
              } else {
                text('Mmmh… Ouch… Yes…');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (s.descroll2 === 2) {
                text('Yes… Please… continue… Abusing me…');
              } else {
                text('Ooow… Yes…');
              }
              text(' ');
            });
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>OUCH!!! (sobbing)</em>');
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              if (s.descroll2 === 2) {
                text('Pl… Please ');
                show(s.callname, '$callname');
                text('… Do that… Put them on… again…');
              } else {
                text('Fuuuck…. Oh… Yes….');
              }
            });
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ahhh! Fuck! Mhhh….</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.gagged === true) {
        text(' ');
        if (s.descroll === 1) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Mmmhf!</em>');
        }
        text(' ');
        if (s.descroll === 2) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>No...ghh... mmmmh!</em>');
        }
        text(' ');
        if (s.descroll === 3) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ooohhggh... N....</em>');
        }
        text(' ');
        if (s.descroll === 4) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Ouh... ammmh...</em>');
        }
        text(' ');
        if (s.descroll === 5) {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          html(' <em>Pl... n....</em>');
        }
        text(' ');
      }
      text(' ');
      s.clamped = false;
      text(' ');
      s.nipplewear += 1;
      text('  ');
    }
    text(' ');
  }
  text('  ');
  if (s.belther === true) {
    text(' ');
    if (t.rann2 === 1) {
      text('You spread ');
      show(s.girlnames, '$girlnames');
      text(
        ' legs apart, adjust the straps of the dildo belt around her waist and push the two rubber shafts into her cavities. ',
      );
    }
    text(' ');
    if (t.rann2 === 2) {
      text('You grab ');
      show(s.girlnames, '$girlnames');
      text(
        " waist before applying her butthole and pussy with some lubricants. Then, you push the dildo belt's two rubber shafts into her cavities and adjust the straps around her waist.",
      );
    }
    text(' ');
    if (t.rann2 === 3) {
      text("You push the dildo belt's two rubber shafts into ");
      show(s.girlnames, '$girlnames');
      text(' cavities before securing the device with its heavy durasteel lock.');
    }
    text(' ');
    if (t.rann2 === 4) {
      text('You place yourself behind ');
      show(s.girlname, '$girlname');
      text(
        ", push her butt upwards toward you and thrust the dildo belt's two rubber shafts into her asshole and pussy. The belt is then adjusted tightly around her waist and you secure the device with its heavy durasteel lock.",
      );
    }
    text(' ');
    if (t.rann2 === 5) {
      text("You push the dildo belt's shafts deep into ");
      show(s.girlnames, '$girlnames');
      text(' bodily cavities and secure the straps with their heavy durasteel lock. ');
    }
    text(' ');
    if (t.npc.virgin === true) {
      html('<br><br><strong>Virginity state removed!</strong> ');
      s.virgin = false;
      text(' ');
      t.npc.virgin = false;
      text(' ');
      s.pussyxp += 1;
      text(' ');
      t.npc.pussyxp += 1;
      text(' ');
      t.npc.likepussy = t.npc.likesadist;
      text(' ');
      s.likepussy = s.likesadist;
      text(' ');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (s.gagged !== true) {
        text(' ');
        if (
          t.npc.arousal >= 5 &&
          (t.npc.arousal >= 10 || setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 40)
        ) {
          text(' ');
          if (t.rann === 1) {
            text('(Moans) Mmh…. Yes…');
          }
          text(' ');
          if (t.rann === 2) {
            text('Ooh… Gods… Yes!');
          }
          text(' ');
          if (t.rann === 3) {
            text('Mmmh… Please, fuck my mouth, ');
            show(s.callname, '$callname');
            text('. I want all my holes filled!');
          }
          text(' ');
          if (t.rann === 4) {
            text("Mmh… That's it… Yes…");
          }
          text(' ');
          if (t.rann === 5) {
            text('(Lustful moans)');
          }
          text(' ');
          if (t.rann === 6) {
            text("(Shivering smiles) They're sooo big…");
          }
          text(' ');
          if (t.rann === 7) {
            text('Mmmh… Punish me… Yes…');
          }
          text(' ');
          if (t.rann === 8) {
            text("Oh, yes. That's it. I deserve a punishment.");
          }
          text(' ');
          if (t.rann === 9) {
            text('Oh, my Gods! Ooh… Yes!');
          }
          text(' ');
          if (t.rann === 10) {
            text('(Moans) Ooh, ');
            show(s.callname, '$callname');
            text('… What are you doing to me? (smiles)');
          }
          text(' ');
        } else if (t.npc.willpower >= 20) {
          text(' ');
          if (t.rann === 1) {
            text('Oooow! What the hell!');
          }
          text(' ');
          if (t.rann === 2) {
            text('No! Wait! What are you doing?');
          }
          text(' ');
          if (t.rann === 3) {
            text('OUCH! What the f…');
          }
          text(' ');
          if (t.rann === 4) {
            text("Ooow… Gods, you're gonna regret this!");
          }
          text(' ');
          if (t.rann === 5) {
            text('Noo! What the hell are you doing?');
          }
          text(' ');
          if (t.rann === 6) {
            text('(Wiggles her ass from side to side) What is that? No! Fuu…');
          }
          text(' ');
          if (t.rann === 7) {
            text('What the fuck?! Oow!');
          }
          text(' ');
          if (t.rann === 8) {
            text('What the… (tries to move from side to side) What are you doing?');
          }
          text(' ');
          if (t.rann === 9) {
            text('(Wiggles her hips) What the hell are you doing?');
          }
          text(' ');
          if (t.rann === 10) {
            text('Awww! What the hell?');
          }
          text(' ');
          if (t.npc.masterlove <= 29) {
            text(' Get that thing off me! ');
          }
          text(' ');
        } else if (t.npc.willpower >= 5) {
          text(' ');
          if (t.rann === 1) {
            text('Ouch! I dunno if… If I can take it, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.rann === 2) {
            text('(Groans) What… What… Why? Please…');
          }
          text(' ');
          if (t.rann === 3) {
            text('(Squints her eyes) MMmh… Fuck…');
          }
          text(' ');
          if (t.rann === 4) {
            text('(Surprised moans) What are you doing? Please, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.rann === 5) {
            text('(Shivering body)');
          }
          text(' ');
          if (t.rann === 6) {
            text('(Shivers and mumbles in silence)');
          }
          text(' ');
          if (t.rann === 7) {
            text("(Shivering voice) Please, I don't think I can wear it for very long…");
          }
          text(' ');
          if (t.rann === 8) {
            text('H… H… How long do I have to wear this, ');
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
          if (t.rann === 9) {
            text('Ouch! Aww…');
          }
          text(' ');
          if (t.rann === 10) {
            text("I… I don't think I'm ready for this.");
          }
          text(' ');
        } else if (t.npc.willpower <= 4) {
          text(' ');
          if (t.rann === 1) {
            text('(Shivering voice) Ouch! Thank you, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.rann === 2) {
            text('(Shivers) Aww… Mmh…');
          }
          text(' ');
          if (t.rann === 3) {
            text('(Fake, shivering smile) Thank you for training my pussy and my ass, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.rann === 4) {
            text("(Shivers) I… I don't think I can take it for very long, ");
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.rann === 5) {
            text('I… I am honored to carry your sacred device, ');
            show(s.callname, '$callname');
            text(' (squints her eyes shut)');
          }
          text(' ');
          if (t.rann === 6) {
            text('OUCH! (Shivering voice) Thank you, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.rann === 7) {
            text('(Squints her eyes shut and moans silently)');
          }
          text(' ');
          if (t.rann === 8) {
            text('(Shivering voice) You… You want me to pleasure you with my mouth, ');
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
          if (t.rann === 9) {
            text('(Shivers) Th… Thank you for allowing my ass and my pussy some... rest, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.rann === 10) {
            text('Ouch! (Fake smile) You make my… my pussy so wet, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
        }
        text(' ');
      } else {
        text('  ');
        if (t.rann === 1) {
          text('MMPHF!');
        }
        text(' ');
        if (t.rann === 2) {
          text('Oo… My… G….');
        }
        text(' ');
        if (t.rann === 3) {
          text('Oumph!');
        }
        text(' ');
        if (t.rann === 4) {
          text('Ooooow!!');
        }
        text(' ');
        if (t.rann === 5) {
          text('Mmm… W… Oo…');
        }
        text(' ');
        if (t.rann === 6) {
          text('(Loud moans)');
        }
        text(' ');
        if (t.rann === 7) {
          text('(Moans loudly)');
        }
        text(' ');
        if (t.rann === 8) {
          text('(Shivers and moans loudly)');
        }
        text(' ');
        if (t.rann === 9) {
          text('Oouphf!!');
        }
        text(' ');
        if (t.rann === 10) {
          text('Mmmhpf!');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
    if (
      t.npc.arousal >= 5 &&
      (t.npc.arousal >= 10 || setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 40)
    ) {
      text(' ');
      if (s.arousal <= 9) {
        s.arousal += 2;
      }
      text(' ');
    } else if (t.npc.willpower >= 20) {
      text(' ');
      s.arousal -= 2;
      text(' ');
      if (s.pussywear <= 59 && t.rann >= 7) {
        s.pussywear += 1;
      }
      text(' ');
      if (s.analwear <= 59 && t.rann >= 6) {
        s.analwear += 1;
      }
      text(' ');
    } else if (t.npc.willpower <= 19) {
      text(' ');
      s.arousal -= 1;
      text(' ');
      if (s.pussywear <= 59 && t.rann >= 8) {
        s.pussywear += 1;
      }
      text(' ');
      if (s.analwear <= 59 && t.rann >= 7) {
        s.analwear += 1;
      }
      text(' ');
      if (t.rann >= 6 && t.npc.traitjaded <= 99) {
        html('<br><br> Your action has increased ');
        show(s.girlnames, '$girlnames');
        html(' <strong>Jaded Trait Value (+1)</strong>! ');
        t.npc.traitjaded += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    delete s.belther;
    text(' ');
  }
  text(' ');
  if (s.hooking === 1) {
    text(' ');
    if (s.analhook !== true) {
      text(' ');
      if (s.skillroll <= 30 && s.stampoints >= 3) {
        s.stampoints -= 1;
      }
      text(' ');
      if (s.analxp <= 39) {
        s.analwear += 1;
      }
      text(' ');
      if (s.analxp <= 79) {
        s.analwear += 1;
      }
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      t.canjade = true;
      text(' ');
      if (s.analvirgin === false) {
        text(' ');
        if (s.descroll === 1) {
          text('You take a firm hold around ');
          show(s.girlnames, '$girlnames');
          text(' buttocks and start to force the hook into her anal cavity. ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('After applying some additional lubricants, you start to twist the anal hook into the girl’s ass.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(' With sadistic recklessness, you force the anal hook into ');
          show(s.girlnames, '$girlnames');
          text(" ass while holding your left hand around her waist to force the girl's hips to stay in position. ");
        }
        text(' ');
        if (s.descroll === 4) {
          text(' You stroke the polished anal hook with a sadistic slowness over ');
          show(s.girlnames, '$girlnames');
          text(
            ' back, in between her buttocks, up around her belly and back to her butt before piercing her anus with a single, violent twist. ',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text(' You take a firm hold of ');
          show(s.girlnames, '$girlnames');
          text(
            ' hips and make the girl aware of what’s coming by massaging her anus with the rounded tip of the anal hook, before pushing it into her cavity. ',
          );
        }
        text(' ');
        if (s.analxp <= 7 && s.skillroll <= 30) {
          s.analxp += 1;
          html("<br><br>The girl's <strong>Anal proficiency (+1)</strong> has increased! ");
        }
        text(' ');
      }
      text(' ');
      if (s.analvirgin === true) {
        text(' ');
        if (s.descroll === 1) {
          text('You take a firm hold around ');
          show(s.girlnames, '$girlnames');
          text(' buttocks and start inserting the hook into her virgin ass.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'After applying a good amount of lubricants, you start to twist the anal hook into the girl’s virgin ass.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('With brute, sadistic recklessness you force the anal hook into ');
          show(s.girlnames, '$girlnames');
          text(
            " virgin ass, holding your left hand really hard around her waist to make the girl's hips stay in position.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text('You stroke the stainless anal hook with sadistic slowness over ');
          show(s.girlnames, '$girlnames');
          text(
            ' back, in between her buttocks, up around her belly, and back to her butt before you start to pierce her anus slowly, as you don’t want to rupture her virgin sphincter.',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text('You take a firm hold around ');
          show(s.girlnames, '$girlnames');
          text(
            ' hips and make her aware of what’s coming up by massaging her anus with the rounded tip of the hook. Taking a girl’s anal virginity with such a sadistic device is nothing less than that of extreme sadism. Despite this, you start to work the hook deep into her rectum with a churning motion.',
          );
        }
        text(' ');
      }
      html('<br><br>');
      if (s.willpower <= 0 && s.chance <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        text(' ');
        if (s.descroll2 === 1) {
          text('The obedient girl holds still and sticks her ass out a bit to make it easier for you to hook her ass.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            "The girl's completely still, not trying to resist you or hinder you from penetrating her ass. She’s clearly sexually broken and accepts your disgraceful act without any complaints.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'Your girl is such an obedient slave – sticking her ass out really good and letting you observe the entire penetration without showing any apparent shame. ',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'The girl tries to be a good slave by sticking her ass out but hesitates and jerks away from the sensation when you begin to press the hook through her sphincter. She doesn’t resist you actively, though, letting you penetrate her after applying some more force.',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          text(
            "The girl instinctively tries to avoid the hook, but she sticks her ass out after you've hit her buttocks with a couple of slaps. You're now able to penetrate her anus without resistance. ",
          );
        }
        html('<br><br>');
        if (s.descroll === 1) {
          text(
            'But she cannot hide the pain for long and lets out a moan of pain as the invasive sensation overwhelms her.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "She's silent and continues holding still, except for a violent tremor in her legs, accompanied by a blank expression that tells you she's too broken to complain even if this would hurt.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('Despite a few attempts at controlling her pain, ');
          show(s.girlname, '$girlname');
          text(
            ' succumbs to the agony and lets out a long cry while staring up toward the ceiling. She turns silent after five seconds and plunges her motionless head down again.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'The girl remains silent and accepts the experience of having her butt violated by a crude device in the hands of a sadistic master. ',
          );
          if (s.traitsub >= 50 && s.willpower >= 19) {
            s.willpower -= 1;
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            ' After letting the unnatural feeling settle for a couple of seconds, your slave tries to please you by suggestively moving her ass with the hook inside it – making her predicament even more disgraceful; but so much more gratifying for you. ',
          );
          if (s.willpower >= 25) {
            s.willpower -= 1;
          }
        }
        text(' ');
        if (s.analxp <= 7 && s.skillroll <= 30) {
          s.analxp += 1;
          html("<br><br>The girl's <strong>Anal proficiency (+1)</strong> has increased! ");
        }
        text(' ');
        s.analhook = true;
        text(' ');
        s.analwear += 1;
        text(' ');
        if (s.descroll2 === 4 && s.defcount >= 10) {
          s.defcount -= 1;
        }
        text(' ');
        t.justhooked = true;
        text(' ');
        if (s.likesadist >= 3) {
          s.likesadist -= 1;
        }
        text(' ');
      }
      text(' ');
      if (
        s.willpower >= 1 &&
        s.willpower <= 39 &&
        s.chance <= 0 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
      ) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'The girl tries to resist you and shouts out in pain as it lands deep inside her rectal cavity. After the hook has fully penetrated her, she continues to yank and twist her hips from side to side in an attempt to eject the horrible device.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          show(s.girlname, '$girlname');
          text(
            " glares at you with furious anger, trying to avoid the device with all her strength by arching her back away from you. The metal slides in like a fish in water, however, filling up her rectal cavity and completing the disgraceful act after you've secured it by pulling the hook upward.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          show(s.girlname, '$girlname');
          text(
            ' shouts and tries to twist her hips away from the device. Your physical domination makes it an easy battle, though – you manage to slide the metal all the way inside and hook it really good against her upper rectal cavity.',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          show(s.girlnames, '$girlnames');
          text(
            ' shocked by how fast the device slides into her, causing a ten-second-long bout of frozen unresponsiveness. But after understanding her new disgraceful position, ',
          );
          show(s.girlname, '$girlname');
          text(
            ' immediately starts to twist and yank her body from side to side, trying to eject the hook from her ass.',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          show(s.girlname, '$girlname');
          text(
            ' is unable to change your mind, no matter how much she pleads  - the device easily slides inside her rectal cavity, causing a throb of pain and an unnatural feeling of expansion. The sensation quickly overwhelms ',
          );
          show(s.girlname, '$girlname');
          text(', who starts to twist and throw her body from side to side.');
        }
        html('<br><br>');
        if (s.descroll === 1) {
          text(
            'Finally, the girl succumbs, and her body turns limp except a few shivers of discomfort that continue to rock her for another minute or two.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'The girl begins to slow down after a series of complaining noises, obviously accepting her new, unavoidable predicament.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl suddenly turns limp, like she's unconscious. Her open eyes tell you that she’s awake, though, but also that she's given up on all attempts to resist you. Perhaps you'll let her go soon if she just complies.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text('After shouting a series of angry words at you, ');
          if (s.gagged === true) {
            text('with muffled, incomprehensible words due to her gag,');
          }
          text(' the girl surrenders to sobbing and avoiding all eye contact with her sadistic master. ');
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            'It only takes a couple of violent and unsuccessful attempts at getting away from the ropes before the girl surrenders and resorts to staring angrily at the opposite wall.',
          );
        }
        text(' ');
        s.analhook = true;
        text(' ');
        t.justhooked = true;
        text(' ');
        if (s.descroll2 === 4 && s.defcount >= 10) {
          s.defcount -= 1;
        }
        text(' ');
        if (s.likesadist >= 3) {
          s.likesadist -= 1;
        }
        text(' ');
      }
      text(' ');
      if (
        s.willpower >= 40 &&
        s.chance <= 0 &&
        setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
        s.continuehooking !== true
      ) {
        text(' ');
        if (s.descroll2 === 1) {
          show(s.girlname, '$girlname');
          text(
            ' resists you with all her might, throwing curses and trying to shove you away from her bound state. Putting that thing in her ',
          );
          if (s.age <= 19) {
            text('little');
          }
          text(' ass will have serious consequences. ');
        }
        text(' ');
        if (s.descroll2 === 2) {
          show(s.girlname, '$girlname');
          text(
            ' shouts at you to stop! Her eyes are teeming with anger – insulting you for even considering putting that sadistic thing in her ass.',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          show(s.girlname, '$girlname');
          text(' is very reluctant and tries to actively resist you, despite her bound state. ');
        }
        text(' ');
        if (s.descroll2 === 4) {
          show(s.girlname, '$girlname');
          text(
            ' tries to resist you, despite being bound and helpless. She’s screaming and cursing at you, making it very clear that using that device will have serious consequences. ',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          show(s.girlname, '$girlname');
          text(
            " glares at you – her expression is full of hatred and defiance. It is very clear that the girl will resist you with all her strength, despite the bound state she's currently in.",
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
          if (s.gagged !== true) {
            text(' ');
            if (s.masterlove <= 49) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Take that fucking thing away, okay?');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('No no! Take that thing away from me.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("That thing's not going inside my ass.");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("Hey, get that thing away from me or I'll shove it up your ass.");
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('No fucking way!');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                text('Hey, hey, buddy! That thing stays out, okay?');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Fuck! ');
                show(s.pcFirstName, '$pcFirstName');
                text("! No! I don't want that thing in my ass.");
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('What are you doing? Please, remove that... thing from me…');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('This is getting… Too much.');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('Sorry! No!');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Ooummppg…');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Nnn… MMphf…');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('N… Ghh…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('OOmphf…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Aahh! Mmmphf…');
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br><strong>Do you want to continue?</strong> ');
        s.refusehook = true;
        text(' ');
      }
      text(' ');
      if (s.continuehooking === true) {
        text(' ');
        t.canjade = true;
        text(' ');
        if (s.descroll === 1) {
          text('With brute violence, you grab the girl’s waist and work the anal hook deep inside her rectal cavity. ');
          show(s.girlname, '$girlname');
          text(
            ' screams in pain while twitching her body back and forth in an effort to eject the device from her ass.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('Despite ');
          show(s.girlnames, '$girlnames');
          text(
            ' ferocious resistance, you overpower her and press the anal hook deep inside her rectum, filling the girl’s ass with both disgrace and cold, hard metal. She flails her legs for a few seconds but quickly succumbs, accepting her state for now.',
          );
          s.willpower -= 1;
        }
        text(' ');
        if (s.descroll === 3) {
          text('You slap ');
          show(s.girlnames, '$girlnames');
          html(
            " buttocks several times, telling her to stick her ass up so that you can penetrate her properly. But it takes many, many slaps before she even begins to consider her predicament, and a few slaps more before the shivering girl finally stretches her reddish ass out for her master, although still very reluctantly. She's sobbing from despair and hatred – obviously broken for the moment but not yet broken in her mind. <br>" +
              '<br>',
          );
          el('strong', {}, () => {
            show(s.girlnames, '$girlnames');
            text(' WILLPOWER (-1) has decreased! ');
          });
          html('<br><br>');
          s.willpower -= 1;
        }
        text(' ');
        if (s.descroll === 4) {
          text('Shock and pain surge through ');
          show(s.girlname, '$girlname');
          text(
            ' when you press the hook all the way inside her. She tries without success to wriggle the device out from her anus with ferocious twists, throwing her hips desperately from side to side. After several minutes of muffled screams, the girl finally surrenders and hangs limp from the ropes.',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          html(
            'You impale the girl’s rectum with sadistic determination and yank the hook deep inside her rectal cavity. The girl looks up at you with ferocious eyes: <br>' +
              '<br>',
          );
          if (s.gagged === false) {
            text(' ');
            if (s.descroll2 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Noo! Stop it. Get it away from me. You fucking pervert!</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Ouuuch! You… fucking maniac! Get it out!</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>This fucking hurts. Stop it!</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Noo! You’ll be sorry for this. Fucking get it out of me!</em>');
              s.willpower += 1;
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Fuck! It hurts. Stop!</em>');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>MMmh…. Mmmh…. Mmfff!</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Fuuu….. yo……</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Aaaa…. Mmmhhh! Fu….</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Nnnnnn…. Mmmpg…</em>');
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Uggggh…. Mmmh! Fu…. Yo…</em>');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        s.analwear += 3;
        text(' ');
        if (s.analxp <= 7 && s.skillroll <= 40) {
          s.analxp += 1;
          html("<br><br>The girl's <strong>Anal proficiency (+1)</strong> has increased! ");
        }
        text(' ');
        s.arousal -= 1;
        text(' ');
        if (s.arousal >= 5) {
          s.arousal = 3;
        }
        text(' ');
        if (s.likesadist >= 3 && s.chance <= 0) {
          s.likesadist -= 1;
        }
        text(' ');
        s.analhook = true;
        text(' ');
        t.justhooked = true;
        text(' ');
        delete s.continuehooking;
        text('  ');
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            "Your knowledge in the bondage arts succeeds in driving the girl to the fringe of forbidden ecstasy – it's very painful and degrading, but also so fucking nice that she doesn’t know what to do. Her cries and trembling buttocks passionately hug the hook with cramping tugs, and her moans are clearly coming from deep, lustful arousal.",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(' At first, the girl cries out in pain, but your skillful tugs manage to stimulate ');
          show(s.girlnames, '$girlnames');
          text(
            ' anus with the hook in a way that creates vibrations of ecstasy running from her rectal muscles and up through the rest of her body. ',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('A deep, primal moan, uttered while shaking her body due to ecstatic sexual sensations, signals that ');
          show(s.girlname, '$girlname');
          text(
            ' has moved into a moment of pure arousal. The hook moves by itself from the cramps running through her sphincter and rectal muscles.',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'Your skill in the art of bondage overwhelms the girl’s experience, creating shockwaves of sexual arousal that runs from the sphincter and all the way through her upper body.',
          );
        }
        text(' ');
        if (s.descroll2 === 5) {
          text(' However, your trained hand manages to arouse ');
          show(s.girlname, '$girlname');
          text(
            " – pushing her into a state of elated pain. You expand and close the girl's sphincter by moving the ball of the hook back and forth, which stimulates her rectal muscles in a way that creates shockwaves of ecstasy, catapulting her further and further to an orgasm. ",
          );
        }
        html('<br><br>');
        if (s.descroll === 1) {
          text(
            'Before the blissful scene fades, you notice how the girl’s anus is almost blowing the inserted hook, like it’s a mouth hungrily sucking its penetrator.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'After the initial bliss of sexual passion has faded, the girl moves into a calmer state of trembling delight, still panting and shivering from the sensation in her ass.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('After a few more seconds, the girl turns almost limp, stuck in a state of sexual bliss.');
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "The girl relaxes herself after the initial sexual ecstasy fades away. However, she's still panting and uttering ",
          );
          if (s.gagged === true) {
            text('moans of delight, muffled by her gag');
          } else {
            text('repetitive words, telling you to continue her stimulating experience');
          }
          text('.');
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            "The girl relaxes herself after another wave of sexual bliss runs through her. She's still panting and moaning from delight – sounds that urge you to continue your sadistic treatment.",
          );
        }
        text(' ');
        if (s.likesadist <= 30 && s.chance >= 20 && t.npc.traitpure <= 74) {
          s.likesadist += 1;
        }
        text(' ');
        if (s.likesadist >= 31 && s.likesadist <= 45 && s.skillroll <= 6) {
          s.likesadist += 1;
          text(' ');
          if (t.npc.traitpure >= 50) {
            t.npc.traitpure -= 1;
          }
          text(' ');
        }
        text(' ');
        s.arousal += 2;
        text(' ');
        if (s.arousal <= -1) {
          s.arousal = 1;
        }
        text(' ');
        if (s.descroll >= 4) {
          s.masterlove += 1;
        }
        text(' ');
        s.analhook = true;
        text(' ');
        t.justhooked = true;
        text(' ');
        if (t.raise === true && s.bondskill <= 69) {
          html('<br><br> Your <strong>Bondage skill (+1)</strong> has increased! ');
          s.bondskill += 1;
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        text(' ');
        if (s.descroll2 === 1) {
          text("The girl shivers from pure ecstasy as she's stretching her ass out in an almost unnatural way. ");
          show(s.girlnames, '$girlnames');
          text(
            ' bent over position folds away her buttocks and completely exposes her anus – making it an easy task to slide the hook inside it.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'The girl smiles and shivers from extreme sexual excitement while the hook buries itself deep inside her rectal cavity.',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(" You're met by an outstretched ass and several welcoming moans as ");
          show(s.girlnames, '$girlnames');
          text(' sphincter embraces the cold metal hook you force inside her.');
        }
        text(' ');
        if (s.descroll2 === 4) {
          show(s.girlname, '$girlname');
          text(' shivers from sexual excitement as she feels the cold metal bury itself inside her.');
        }
        text(' ');
        if (s.descroll2 === 5) {
          show(s.girlname, '$girlname');
          text(
            ' welcomes the cold metal hook with excited moans and an outstretched ass that begs you to continue molesting it.',
          );
        }
        s.arousal += 2;
        s.analwear += 1;
        s.toolong = true;
        s.analhook = true;
        t.justhooked = true;
        html('<br><br>');
        if (s.gagged !== true) {
          text(' ');
          if (s.descroll === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ohh, yeah… this feels so good. Push it deeper!</em>');
          }
          text(' ');
          if (s.descroll === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Awww… mmmh… My ass is burning… Pull it out and put it in again, ');
              show(s.callname, '$callname');
              text('. Please!');
            });
          }
          text(' ');
          if (s.descroll === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Mmh… please, again! Pull it out and fuck me with it! Make me scream… ');
              if (s.age <= 19) {
                text("I'm your little teenage whore. Ready to please you! Come on!");
              }
            });
          }
          text(' ');
          if (s.descroll === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text('Oooh… yes, ');
              show(s.callname, '$callname');
              text(', this feels sooo good! ');
              if (s.body <= 2) {
                text('My young ass is yours to do with as you please!');
              }
            });
          }
          text(' ');
          if (s.descroll === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Please! Again, mmh… my ass is yours… USE me!</em>');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll === 1) {
            text('Oww… Sh…. Mmmphf…');
          }
          text(' ');
          if (s.descroll === 2) {
            text('Mmmpphff!');
          }
          text(' ');
          if (s.descroll === 3) {
            text('N…. OOoh…. Mmm…');
          }
          text(' ');
          if (s.descroll === 4) {
            text('G… N…. Ooow….');
          }
          text(' ');
          if (s.descroll === 5) {
            text('(Muffled moans)…');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 && s.chance <= 0) {
        text(' ');
        s.arousal -= 2;
        text(' ');
        if (s.punok === undefined) {
          s.masterlove -= 3;
        } else {
          s.masterlove -= 1;
        }
        text(' ');
        s.analwear += 2;
        text(' ');
        s.scarefactor += 1;
        text(' ');
        if (s.traitjaded <= 5) {
          s.happiness -= 3;
        } else {
          s.happiness -= 1;
        }
        text(' ');
        if (s.humiliation <= 14) {
          s.humiliation += 1;
        }
        text(' ');
        s.pain += 1;
        text(' ');
        s.stress += 1;
        text(' ');
      }
      text(' ');
      if (s.descroll === 1 && s.skillroll <= 70 && s.health >= 35) {
        s.health -= 1;
      }
      text(' ');
      if (s.descroll === 3 && s.skillroll <= 60) {
        s.tempstamina -= 1;
      }
      text('  ');
    }
    text(' ');
    if (s.analhook === true && t.justhooked !== true) {
      text(' ');
      t.canjade = true;
      text(' ');
      if (s.descroll === 1) {
        text('You pull out the device with sadistic slowness. This severely increases the pain ');
        show(s.girlnames, '$girlnames');
        text(' feeling when the ball of the hook stretches her sphincter to the point of rupturing.');
        s.analwear += 1;
      }
      text(' ');
      if (s.descroll === 2) {
        text('You pull out the hook really fast, making the girl pant from discomfort and shock.');
        s.analwear += 1;
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'You remove the hook with a firm twist, which leaves her sphincter open for a few seconds before the gap closes in contracting spasms.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'You pull out the hook with sadistic slowness, letting the ball kiss her anus before finally removing it with a quick snap.',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('You release the hook from ');
        show(s.girlnames, '$girlnames');
        text(
          ' anus by twisting it outward, trying to inflict as much pain as possible while stroking the end of the device along her g-spot.',
        );
      }
      html('<br><br>');
      if (s.descroll2 === 1) {
        text(
          "A string of lubricants and body fluids is still attached to the head. It snaps after a couple of seconds and trails down the girl's thigh.",
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'A broad string of body fluids follows the device upward, before finally snapping and landing over the girl’s buttocks.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        html(
          'The girl helps your ejection by sticking her ass out. You notice a tremor of excitement somewhere in the slur of agonizing moans and disgraced sighs. <br>' +
            '<br>',
        );
        show(s.girlnames, '$girlnames');
        html(' <strong>Corruption (+1)</strong> has increased! ');
        s.likesadist += 1;
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'A gush of lubricants streams down from her closing anus as you remove the hook. It trails down in between her pussy-lips and further along her thighs in a surprisingly wet exhibition. ',
        );
      }
      text(' ');
      if (s.descroll2 === 5) {
        text(
          'A few seconds after removing the hook, an unexpectedly large amount of lubricants stream down over the girl’s thighs and leave her lower body smeared with sticky hot liquid.',
        );
      }
      text(' ');
      if (s.descroll === 1 || s.descroll === 4) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          s.arousal -= 1;
          text(' ');
          if (s.descroll2 === 4 && s.defcount >= 10) {
            s.defcount -= 1;
          }
          text(' ');
        }
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
          text(' ');
          s.arousal += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.analhook = false;
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.nohook === true) {
    html(' <strong>You: </strong> ');
    el('em', {}, () => {
      text(' ');
      if (s.descroll2 === 1) {
        text("Okay, okay. Take it easy. I'll leave it. For now.");
      }
      text(' ');
      if (s.descroll2 === 2) {
        text("Okay. I'll go easy on you. For now.");
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('Alright, you don’t have to look so angry. This is just a game!');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text("Okay, take it easy. I'll not use it, okay. ");
        if (s.age <= 19) {
          text("You're probably too young anyway.");
        }
      }
      text(' ');
      if (s.descroll2 === 5) {
        text('Hey, ');
        show(s.girlname, '$girlname');
        text(". Chill. I'll not use the hook, okay?");
      }
      text(' ');
    });
    html('<br><br>');
    if (s.descroll === 1) {
      text('The girl manages to persuade you. She’s obviously in command despite being bound by a rope.');
    }
    text(' ');
    if (s.descroll === 2) {
      text('You hesitate and decide to cancel the act, not wanting to further anger or hurt the girl.');
    }
    text(' ');
    if (s.descroll === 3) {
      text(
        'With the hook resting between her buttocks, you decide to cancel the anal penetration of your slave and put the hook back on the table beside the rack.',
      );
    }
    text(' ');
    if (s.descroll === 4) {
      text('To ');
      show(s.girlnames, '$girlnames');
      text(
        " relief, you decide to cancel your penetration. She gives you meaningful stare, signaling that she's strong enough to decide things despite being bound by a rope. ",
      );
    }
    text(' ');
    if (s.descroll === 5) {
      text(
        'The girl is very relieved when you decide to show at least some form of humanity by cancelling the anal abuse. ',
      );
    }
    text(' ');
    if (s.descroll === 1 || s.descroll === 4) {
      html('<br><br> Her <strong>WILLPOWER (+3)</strong> has increased! ');
      s.willpower += 3;
      text(' ');
    }
    text(' ');
    if (s.descroll === 5 && s.masterlove <= 39) {
      html('<br><br> Her <strong>Affection (+1)</strong> toward you has increased! ');
      s.masterlove += 1;
      text(' ');
    }
    text(' ');
    s.willpower += 1;
    text(' ');
    s.analhook = false;
    text(' ');
  }
  text(' ');
  if (s.dildoing === 1) {
    text(' ');
    s.descroll = random(1, 3);
    text(' ');
    t.canjade = true;
    text(' ');
    if (s.activedildo === 1) {
      text(
        ' You take the smallest dildo device from your collection, less than an inch in diameter, and start pressing it through ',
      );
      show(s.girlnames, '$girlnames');
      text(' ');
      if (s.age <= 19) {
        text('tight');
      }
      text(' pussylips. ');
      if (s.skillroll <= 40) {
        t.say = random(1, 5);
        html('<br><br><strong>You: </strong>');
        el('em', {}, () => {
          text(' ');
          if (t.say === 1) {
            if (s.age <= 18) {
              text("Considering you're just a teenager, I'll go easy on you. Say thanks.");
            } else {
              if (s.arousal <= 1) {
                text('This will warm you up nicely.');
              } else {
                text("I'm gonna tickle you with this, slave.");
              }
              text(' ');
            }
          }
          text(' ');
          if (t.say === 2) {
            text("You're gonna love this ");
            if (s.age <= 19) {
              text('young lady');
            } else {
              show(s.girlname, '$girlname');
            }
            text('.');
          }
          text(' ');
          if (t.say === 3) {
            text('Time for some pussy training. Spread!');
          }
          text(' ');
          if (t.say === 4) {
            text('Spread your legs for you master now.');
          }
          text(' ');
          if (t.say === 5) {
            text("I'm gonna be kind. This will tickle.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.activedildo === 2) {
      text(' You take the normal-sized dildo, about 1.8 inches in diameter, and start pressing the thing past ');
      show(s.girlnames, '$girlnames');
      text(' pussy lips. ');
      if (s.skillroll <= 40) {
        t.say = random(1, 5);
        html('<br><br><strong>You: </strong>');
        el('em', {}, () => {
          text(' ');
          if (t.bday !== true) {
            text(' ');
            if (t.say === 1) {
              text('Now spread your legs');
              if (s.age <= 20) {
                text(' young lady');
              }
              text('.');
            }
            text(' ');
            if (t.say === 2) {
              text("We're gonna explore that ");
              if (s.age <= 19) {
                text('young');
              }
              text(" pussy of yours together. And it will probably take a long time before we're finished.");
            }
            text(' ');
            if (t.say === 3) {
              text("I'm gonna go exploring inside your pussy. Spread your little legs.");
            }
            text(' ');
            if (t.say === 4) {
              text('Ass out, spread your legs. This might hurt a little.');
            }
            text(' ');
            if (t.say === 5) {
              text('Stick your butt out and spread that pussy for me.');
            }
            text(' ');
          } else {
            text(' ');
            if (t.say === 1) {
              text("Okay, now let's try our little princess' cunt. See if it's grown some. Spread your legs!");
            }
            text(' ');
            if (t.say === 2) {
              text('This dildo here wants to celebrate too. Open your legs! Come on!');
            }
            text(' ');
            if (t.say === 3) {
              text('This is one of my many gifts to you, ');
              show(s.girlname, '$girlname');
              text('. Spread your legs and let me in. We got many hours of party left.');
            }
            text(' ');
            if (t.say >= 4) {
              text('Time to party, inside your tight, little cunt. Spread your legs for me.');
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
    if (s.activedildo === 3) {
      text(
        ' You take the largest dildo from your collection – a draconian piece measuring over 2.5 inches in diameter. ',
      );
      t.say = random(1, 5);
      html('<br><br><strong>You: </strong>');
      el('em', {}, () => {
        text(' ');
        if (t.bday !== true) {
          text(' ');
          if (t.say === 1) {
            text('Now spread your legs ');
            if (s.age <= 20) {
              text('young lady');
            }
            text('. This monster here wanna taste some pussy juice.');
          }
          text(' ');
          if (t.say === 2) {
            text("We're gonna explore that ");
            if (s.age <= 19) {
              text('young');
            }
            text(' pussy of yours together.');
          }
          text(' ');
          if (t.say === 3) {
            text("I'm gonna go exploring inside your pussy with this monster. Spread your little legs.");
          }
          text(' ');
          if (t.say === 4) {
            text('Ass out, spread your legs. This might hurt a little. ');
            if (s.age <= 19) {
              text(" And I'll not show any mercy just because you're young.");
            }
          }
          text(' ');
          if (t.say === 5) {
            text('Stick your butt out and spread that pussy for me. This will probably hurt.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.say === 1) {
            text(
              "Okay. Spread your legs really, really good now, birthday girl, this is my biggest present for you. And we're gonna play with it for hours.",
            );
          }
          text(' ');
          if (t.say === 2) {
            text(
              "This old geezer wants to party too. And he's been inside thousands of cunts. Yeah, my brother had really cool parties down here. ",
            );
            if (s.broway >= 30) {
              text('He was well-known for his sadistic ways.');
            }
            text(' Okay, spread your legs, princess.');
          }
          text(' ');
          if (t.say === 3) {
            text("Look at this. Now I'm gonna make you cum. It's my gift for a very special girl.");
          }
          text(' ');
          if (t.say >= 4) {
            text('Now let me show you how a party should really be like. Spread your legs, cunt!');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    html('<br><br>');
    if (s.activedildo === 3) {
      s.pussywear += 1;
    }
    if (s.activedildo === 3) {
      text(' ');
      if (s.likepussy <= 60 || s.pussyxp <= 19 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
        text(' ');
        s.chance -= 15;
      }
      text(' ');
    }
    if (s.pussyxp <= 19) {
      s.pussywear += 1;
    }
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br>');
      if (s.descroll === 1) {
        text(
          'You press the rod slowly and carefully all the way inside, churning and rotating it in exactly the right way to make the girl aroused.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "The girl's body involuntarily fucks the rod back as it plows inside her, looking like a nail going into soft butter. ",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('You manage to summon a primal instinct of submissiveness');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
          text(", that you've explored so many times with ");
          show(s.girlname, '$girlname');
          text(' before,');
        }
        text(' and it catapults the girl into a deep state of arousal.');
      }
      text(' ');
      s.arousal += 2;
      text(' ');
      if (t.bday === true && s.skillroll <= 30 && s.willpower >= 15) {
        s.humiliation += 1;
        s.willpower -= 1;
      }
      text(' ');
      if (s.arousal <= 0) {
        html(
          '<br><br>' +
            " There's still some work to be done, however, as your slave quickly returns to her earlier unexcited state. ",
        );
      }
      text(' ');
      if (s.likesadist <= 39 && s.descroll === 1 && s.descroll2 <= 2 && s.arousal >= 5) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Corruption (+1)</strong> has increased! ');
        s.likesadist += 1;
        text(' ');
      }
      text(' ');
      if (s.likesadist <= 79 && s.descroll === 1 && s.descroll2 === 4 && s.arousal >= 5) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Corruption (+1)</strong> has increased! ');
        s.likesadist += 1;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><br>');
      if (s.descroll === 1) {
        text("You're doing it wrong, being either too rough or scraping her uterus in a way that's very unpleasant. ");
      }
      text(' ');
      if (s.descroll === 2) {
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
          text(
            "You're probably too soft, causing your pain-worshipping slave to slide into a state of boredom and uneasiness.",
          );
        } else {
          text("You're way too rough, causing your slave to scream out in pain.");
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 3) {
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
          text("You're unable to meet your ");
          show(t.callit, '_callit');
          text("'s high demands when it comes to sadistic sex, causing her to slide into a less aroused state.");
        } else {
          text(
            'A flash of pain runs through your slave as the thing moves through her pussy lips. She arches her back and screams out in agony:',
          );
        }
        text(' ');
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 || s.scarefactor >= 4) {
        text(' ');
        if (s.punok === undefined) {
          s.masterlove -= 1;
        }
        text(' ');
        if (s.humiliation <= 14) {
          s.humiliation += 1;
        }
        text(' ');
        s.pain += 1;
        text(' ');
        if (t.bday === true && s.skillroll <= 30 && s.willpower >= 15) {
          s.humiliation += 1;
          s.willpower -= 1;
        }
        text(' ');
      }
      text(' ');
      if (s.descroll2 === 4 && s.defcount >= 10) {
        s.defcount -= 1;
      }
      text(' ');
      if (s.arousal >= 1) {
        html('<br><br> But despite this, ');
        show(s.girlname, '$girlname');
        text(' still seems pretty excited. ');
      }
      text(' ');
      s.pussywear += 1;
      text('  ');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(': ');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (s.gagged !== true) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
          text(' ');
          if (s.descroll2 === 1) {
            text('MMmh… Yes…  ');
            if (s.chance <= 0) {
              text('But you have to do it harder. Please ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Fuck me… Fuck my cunt… ');
            if (s.age <= 19) {
              text('Fuck my young pussy…');
            }
            text(' ');
            if (s.chance <= 0) {
              text('More… Harder… Please make me cum…');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('OOoh…. Mmh… Harder!');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Ooh ');
            show(s.callname, '$callname');
            text('… I love it when you treat me like a fuck toy. ');
            if (s.chance <= 0) {
              text('Please. More… Harder… Let me taste the anal hook later… Please…');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Mmmh… Yes… Please… More…');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower <= 12 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (s.arousal >= 1) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Mmmh… OOw…');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(' ');
              if (s.arousal >= 4) {
                text('Ooh… Yes… Please… More…');
              } else {
                text('MMmh…');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Easy now… Yes…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              if (s.arousal >= 4) {
                text('Please ');
                show(s.callname, '$callname');
                text(". Fuck me… I've been a bad girl…");
              } else {
                text("Take it easy… That's it… Yes…");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 5) {
              if (s.arousal >= 4) {
                text('Please… All the way inside ');
                show(s.callname, '$callname');
                text('…');
              } else {
                text("MMmh… Ooow… Feels so strange… Yes… That's it.");
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Ouch… Please be careful.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Mmmh… Oow…');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("I hope… I've satisfied you, ");
              show(s.callname, '$callname');
              text('…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('(Sobbing)… My pussy… My pussy is yours…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Ow… Oouch… Please… Take it easy ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 13 && s.willpower <= 39 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (s.arousal >= 1) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Mmh… Yes… Slowly now…');
            }
            text(' ');
            if (s.descroll2 === 2) {
              if (s.arousal >= 4) {
                text('Oow.. Fuck me… This feels so nice… Slowly… Carefully…');
              } else {
                text('MMmh… Yes… Oww.. Easy… Easy…');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Shit… Mmmh…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              if (s.arousal >= 4) {
                text('Fuck… Fuck me ');
                show(s.pcFirstName, '$pcFirstName');
                text('… Mmh… Oow…');
              } else {
                text("Ow. Easy… Yes… That's it… Take it easy…");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Ouch… Mmh… Yes… Don’t move it too fast.');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text("Ouch! I'm not feeling comfortable… ");
              if (s.scarefactor >= 2) {
                text("Please… Just let me go. I've learned my lesson.");
              }
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Aw… Aw… This doesn’t feel right.');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Could we… mmh… No… Please, could we do something else…?');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text("I've learned my lesson, okay? Please, ");
              show(s.callname, '$callname');
              text('. Let me go.');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("I'll do… Ouch… Fuuuck…");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (s.arousal >= 1) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Mmh… Easy… ');
              if (s.scarefactor >= 3 || s.masterlove <= 19) {
                text('Oww… Fuck… Stop… Ouch…');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              if (s.arousal >= 4) {
                text('Mmh… Yes… Fuck… ');
                if (s.activedildo === 3) {
                  text('Sooo big…');
                }
              } else {
                text('Oow… Easy, easy…');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (s.arousal >= 4) {
                text('Yes… Fuck me… You like playing with my pussy?');
              } else {
                text('Easy… yeah… ');
                if (s.masterlove <= 19) {
                  text('This will be the last thing you do on me. Okay, asshole?');
                }
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              if (s.masterlove <= 19) {
                text('Wow… Shit… I fucking hate you but this feels… good…');
              } else {
                text("That's it. Easy now. Good… Mmmh…");
              }
            }
            text(' ');
            if (s.descroll2 === 5) {
              text(' Oow… Yeah… ');
              if (s.scarefactor >= 3 || s.masterlove <= 19) {
                text('I fucking hate you… MMmmh… Yes…');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text(' ');
              if (s.activedildo === 3) {
                text('Fuck… So big… No.. take it out…');
              } else {
                text('Chr… Damn… Fuck… No..! Take it out.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              if (s.activedildo === 3) {
                text("Take it out! It's killing me! Fuuuck that's big!");
              } else {
                text('No… Take it out. Now, asshole!');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              if (s.activedildo === 3) {
                text('Shit! What are you doing? Take that fucking log out!');
              } else {
                text('Shit… This doesn’t feel right. Take it out. Now.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(' ');
              if (s.scarefactor >= 3 || s.masterlove <= 19) {
                text('Fucking asshole! I hate you! Take it out!');
              } else {
                text("What are you doing? Don’t move it like that. Take it out. I'm done. Okay.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text("Shiit… Fuck… You're doing it wrong… ");
              if (s.scarefactor >= 2 || s.masterlove <= 19) {
                text("I'm done anyway. Let me go!");
              }
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll2 === 1) {
          text('Ooummppg…');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('Nnn… MMphf…');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('N… Ghh…');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('OOmphf…');
        }
        text(' ');
        if (s.descroll2 === 5) {
          text('Aahh! Mmmphf…');
        }
        text(' ');
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (s.adildoing === 1) {
    text(' ');
    s.descroll = random(1, 3);
    text(' ');
    t.canjade = true;
    text(' ');
    if (s.activedildo === 1) {
      text(' You pry ');
      show(s.girlnames, '$girlnames');
      text(' ass-cheeks apart and start pushing your smallest dildo through her sphincter. ');
    }
    text(' ');
    if (s.activedildo === 2) {
      text(' You take your medium sized dildo, about 1.8 inches in diameter, and start pressing the thing past ');
      show(s.girlnames, '$girlnames');
      text(' ');
      if (s.age <= 19) {
        text('teenage');
      }
      text(' ass-cheeks.  ');
    }
    text(' ');
    if (s.activedildo === 1 || s.activedildo === 2) {
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.descroll === 1) {
          text(
            "There's something very stimulating in how you do it. The knots and ripples on the dildo, in combination with your dominant yet careful thrusts, manage to considerably entice your prisoner.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'You manage to entice the girl, who cannot hide a shiver of lust running through her body as you plant the thing deep inside her rectal cavity.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "You're doing something right while slowly letting the rod plow through her intestines. Your push is dominant, yet careful, causing a ripple of lust to run through the girl.",
          );
        }
        text(' ');
        if (s.skillroll <= 8 || s.skillroll === 55 || s.skillroll === 69 || s.skillroll === 88) {
          text(' ');
          if (s.analxp <= 89 && s.analxp >= 9) {
            s.analxp += 1;
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Anal proficiency (+1)</strong> has increased! ');
          }
          text(' ');
        }
        text(' ');
        s.arousal += 2;
        text(' ');
        s.analwear += 1;
        text(' ');
        if (s.skillroll <= 40 && s.analxp <= 8) {
          s.analxp += 1;
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Anal proficiency (+1)</strong> has increased! ');
        }
        text(' ');
        if (s.arousal <= 0) {
          html(
            '<br><br>' +
              " You need to continue working on her arousal, however, as she's still looking rather displeased. ",
          );
        }
        text(' ');
        if (t.raise === true && s.bondskill <= 69 && s.descroll === 1) {
          html('<br><br> Your <strong>Bondage skill (+1)</strong> has increased! ');
          s.bondskill += 1;
          text(' ');
        }
        text(' ');
        if (s.descroll <= 2 && s.traitvanilla >= 1) {
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Vanilla Trait Value (-1)</strong> has decreased! ');
          s.traitvanilla -= 1;
          text(' ');
        }
        text(' ');
        if (s.likesadist <= 39 && s.descroll === 1 && s.descroll2 <= 2 && s.arousal >= 5) {
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Corruption (+1)</strong> has increased! ');
          s.likesadist += 1;
          text(' ');
        }
        text(' ');
        if (s.likesadist <= 79 && s.descroll === 1 && s.descroll2 === 4 && s.arousal >= 5) {
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Corruption (+1)</strong> has increased! ');
          s.likesadist += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.descroll === 1) {
          text(
            'The girl cries out in displeasure and pain as the rod plows deeper and deeper inside her anal  cavity.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text("The girl's body shivers from discomfort as the rod expands and tear at her sensitive sphincter.");
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The girl looks displeased from having something running and tearing at her anus. You're probably doing it too roughly.",
          );
        }
        text(' ');
        if (s.skillroll <= 20 && s.analxp <= 8) {
          s.analxp += 1;
          html('<br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Anal proficiency (+1)</strong> has increased! ');
        }
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 || s.scarefactor >= 4) {
          text(' ');
          s.masterlove -= 1;
          text(' ');
          if (s.humiliation <= 14) {
            s.humiliation += 1;
          }
          text(' ');
          s.pain += 1;
          text(' ');
          if (s.traitjaded <= 5) {
            s.happiness -= 2;
          } else {
            s.happiness -= 1;
          }
          text(' ');
          if (s.scarefactor <= 2) {
            s.scarefactor += 1;
          }
          text(' ');
        }
        text(' ');
        if (s.skillroll <= 8 || s.skillroll === 55 || s.skillroll === 69 || s.skillroll === 88) {
          text(' ');
          if (s.analxp <= 89) {
            s.analxp += 1;
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Anal proficiency (+1)</strong> has increased! ');
          }
          text(' ');
        }
        text(' ');
        s.arousal -= 2;
        text(' ');
        s.analwear += 2;
        text(' ');
        if (s.arousal >= 1) {
          html("<br><br> It's not too bad, however, as ");
          show(s.girlname, '$girlname');
          text(' still seems to be in a rather excited state. ');
        }
        text(' ');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.gagged !== true) {
          text(' ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Ooh… Mmh…');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Fuuuuck!');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('Oooohh..');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Yeah… Ouch…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Mmpphpf…');
            }
            text(' ');
          }
          text(' ');
          if (s.willpower <= 12 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            text(' ');
            if (s.arousal >= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Mmmh… ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Oow… Yes…');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Oow… Ow… MMh…');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Yeees…');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('Yeah…. Mmhh… Easy… Please ');
                show(s.callname, '$callname');
                text('..');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                text('Ooh.. Take it easy ');
                show(s.callname, '$callname');
                text(". Don't hurt me.");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Oww… Ow… Slowly… Please ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('OOooh… Ouch…');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Ouch! Noo…');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('Mmmh… Careful ');
                show(s.callname, '$callname');
                text('. Please…');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (
            s.willpower >= 13 &&
            s.willpower <= 39 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
          ) {
            text(' ');
            if (s.arousal >= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Mmmh… ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Oow… ');
                if (s.scarefactor >= 2 || s.masterlove <= 29) {
                  text('Noo… I don’t… ');
                }
                text(' Ooh… Yeah… ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Easy… Yes… MMh…');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Please… Ahh… ');
                if (s.scarefactor >= 2 || s.masterlove <= 29) {
                  text('Don’t do anything stupid…');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('Oow… Mmmh… Yes… (Careful smile)');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                text('Fuuck… Ouch! Easy…');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Oow… ');
                if (s.scarefactor >= 2 || s.masterlove <= 29) {
                  text('Nahh... Remove it. Now!');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("No… Ouch… I'm too tight…");
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Aooow… ');
                if (s.scarefactor >= 2 || s.masterlove <= 29) {
                  text("No. I'm not comfortable. Take it out.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('Mmh… Oouch…');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            text(' ');
            if (s.arousal >= 1) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Fuuuck…');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Mmh… ');
                if (s.scarefactor >= 2 || s.masterlove <= 29) {
                  text("No, I'm not comfortable… Take it out. Don’t be an ass…");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Wh… Oow… ');
                if (s.scarefactor >= 2 || s.masterlove <= 29) {
                  text('Nah… Nah… No, I don’t wanna go down this road with you. Take it out.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text('Wh… Oow… Yes… Fuuck… ');
                if (s.scarefactor >= 4 || s.masterlove <= 29) {
                  text('I fucking hate you… Yeah…');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('Mmmh… ');
                if (s.scarefactor >= 2 || s.masterlove <= 29) {
                  text("Yes… Mmh… But I'm still mad at you…");
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                text('Fuck no… Nah. Out!');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Take it out. Now. ');
                if (s.scarefactor >= 2 || s.masterlove <= 29) {
                  text('I don’t want that thing in my ass.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('It fucking burns. Take it out. ');
                if (s.scarefactor >= 2 || s.masterlove <= 29) {
                  text('Now asshole.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I'm not comfortable. Take it out. ");
                if (s.scarefactor >= 2 || s.masterlove <= 29) {
                  text('Now, asshole.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('No… I don’t wanna do this.');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            text('Ooummppg…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Nnn… MMphf…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('N… Ghh…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('OOmphf…');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Aahh! Mmmphf…');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.activedildo === 3) {
      html(
        ' You take the largest dildo from your collection – a draconian piece measuring over 2.5 inches in diameter. <br>' +
          '<br>',
      );
      if (s.analxp <= 8) {
        text(' ');
        show(s.girlname, '$girlname');
        html(
          " looks with fright at the incredible piece you're moving toward her tight asshole. <br><br><strong>" +
            "And the girl's fears are justified. The dildo is too big to penetrate her sphincter!</strong>",
        );
        t.big = true;
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 || s.scarefactor >= 4) {
          text(' ');
          s.masterlove -= 1;
          text(' ');
          if (s.humiliation <= 14) {
            s.humiliation += 1;
          }
          text(' ');
        }
        if (s.analwear <= 9) {
          s.analwear += 1;
        }
        if (s.masterlove >= 20 && s.arousal <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
          s.masterlove -= 1;
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.gagged !== true) {
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Ooh… Please, ');
                show(s.callname, '$callname');
                text(', I need more training.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('(Aroused mumblings) It looks like I need more training, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('That thing is… So impressive. I want it inside me. Please.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("We can… We can try this another time. When I'm more flexible.");
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('I think ');
                show(s.callname, '$callname');
                text(' needs to train my ass more.');
              }
              text(' ');
            }
            text(' ');
            if (s.willpower <= 12 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
              text(' ');
              if (s.descroll2 === 1) {
                text('Oh please… By the Moons. I… It would kill me.');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text("No please, I'm too tight. ");
                if (s.age <= 19) {
                  text("I… And I'm not old enough to handle it.");
                }
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Ooh… Noo… It would kill me.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("I cannot take it. I'm sorry… Please… ");
                if (s.arousal <= -3) {
                  text('Let me go.');
                }
              }
              text(' ');
              if (s.descroll2 === 5) {
                text("Are we… Done? I… I'm not… trained enough. Maybe we should try another day.");
              }
              text(' ');
            }
            text(' ');
            if (
              s.willpower >= 13 &&
              s.willpower <= 39 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
            ) {
              text(' ');
              if (s.descroll2 === 1) {
                text("Get it away from me. It's too big! ");
                if (s.arousal <= -3) {
                  text('This feels so wrong. Please, untie me.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('No! That thing would kill me. ');
                if (s.arousal <= -3) {
                  text('Please just let me go.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("No way! I wouldn't be able to walk for weeks… ");
                if (s.arousal <= -3) {
                  text('Fuuck… This feels awful…');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("Take that away. It's horrible. ");
                if (s.arousal <= -3) {
                  text('Let me go!');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 5) {
                text("Take that thing away from me. It's scary. ");
                if (s.arousal <= -3) {
                  text('And I don’t wanna he here. Untie me… Now, please…');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
              text(' ');
              if (s.descroll2 === 1) {
                text('No fucking way! ');
                if (s.arousal <= -3) {
                  text('Now untie me!');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('No! ');
                if (s.arousal <= -3) {
                  text("Fucking release me. I'm done!");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text('Take that stupid thing away');
                if (s.masterlove <= 29) {
                  text(' asshole');
                }
                text('!  ');
                if (s.arousal <= -3) {
                  text('I don’t wanna be here. Untie me.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 4) {
                if (s.masterlove <= 39 && s.arousal <= 0) {
                  text('Get that stupid thing away and untie me. Now!');
                } else {
                  text('No way. That thing is for a fucking floor crawler. Not for me!');
                }
              }
              text(' ');
              if (s.descroll2 === 5) {
                if (s.masterlove <= 19) {
                  text('Fucking asshole!');
                }
                text(' What were you thinking? Get that thing away from me! ');
                if (s.arousal <= -3) {
                  text("I'm done!");
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Ooummppg…');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Nnn… MMphf…');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('N… Ghh…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('OOmphf…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Aahh! Mmmphf…');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.analxp >= 9) {
        text(' ');
        s.chance -= 15;
        text(' ');
        if (s.skillroll <= 18 && s.analxp <= 29) {
          s.analxp += 1;
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html('<br><br>');
          if (s.descroll === 1) {
            text(
              "But maybe it's the size that causes the girl to become overwhelmed by lustful tremors as the giant rod plows through her sphincter like a wrecking-machine.",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "It's an overwhelming experience getting her sphincter pried open by such a massive rod. It's size only occurs naturally in full-grown Beryll Monkey males, and causes the girl to freeze as tremors of pain and pleasure run through her body in waves.",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              "You're doing something right while slowly letting the rod plow through her shivering sphincter – that is close to rupturing. Your push is dominant, yet careful, causing a ripple of lust to run through the girl.",
            );
          }
          text(' ');
          if (s.skillroll <= 8 || s.skillroll === 55 || s.skillroll === 69 || s.skillroll === 88) {
            text(' ');
            if (s.analxp <= 89) {
              s.analxp += 1;
              html('<br><br>');
              show(s.girlnames, '$girlnames');
              html(' <strong>Anal proficiency (+1)</strong> has increased! ');
            }
            text(' ');
          }
          text(' ');
          s.arousal += 3;
          text(' ');
          s.analwear += 2;
          text(' ');
          if (s.analxp <= 50) {
            s.analwear += 1;
          }
          text(' ');
          if (s.arousal <= 0) {
            html('<br><br> You need to continue working on ');
            show(s.girlnames, '$girlnames');
            text(' arousal, however, as she still looks rather displeased. ');
          }
          text(' ');
          if (t.raise === true && s.bondskill <= 69 && s.descroll === 1) {
            html('<br><br> Your <strong>Bondage skill (+1)</strong> has increased! ');
            s.bondskill += 1;
            text(' ');
          }
          text(' ');
          if (s.descroll <= 2 && s.traitvanilla >= 1) {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Vanilla Trait Value (-1)</strong> has decreased! ');
            s.traitvanilla -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html('<br><br>');
          if (s.descroll === 1) {
            text('The size strikes the girl like lightning, causing her to scream out in pain. ');
          }
          text(' ');
          if (s.descroll === 2) {
            text("It's obviously too much for the girl, who begins to shiver from discomfort and pain.");
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              'The girl is completely overwhelmed by the grotesque size, which causes her to shiver from displeasure.',
            );
          }
          text(' ');
          if (s.skillroll === 69 && s.analxp <= 19) {
            s.analxp += 1;
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Anal proficiency (+1)</strong> has increased! ');
          }
          text(' ');
          s.arousal -= 3;
          text(' ');
          s.analwear += 3;
          text(' ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 || s.scarefactor >= 4) {
            text(' ');
            s.masterlove -= 1;
            text(' ');
            if (s.traitjaded <= 5) {
              s.happiness -= 2;
            } else {
              s.happiness -= 1;
            }
            text(' ');
            if (s.humiliation <= 14) {
              s.humiliation += 1;
            }
            text(' ');
            if (s.skillroll <= 2 && s.willpower >= 60) {
              s.willpower -= 1;
              if (s.traitsub >= 50) {
                s.willpower -= 1;
              }
              text(' ');
            }
            text(' ');
            s.pain += 2;
            text(' ');
          }
          text(' ');
          if (s.arousal >= 1) {
            html("<br><br> It's not too bad, however, as ");
            show(s.girlname, '$girlname');
            text(' still seems to be in a rather excited state. ');
          }
          text(' ');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.gagged !== true) {
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
              text(' ');
              if (s.descroll2 === 1) {
                text("Oww… It's soo big ");
                show(s.callname, '$callname');
                text('. Almost as big as your cock… MMmh… Ouch…');
              }
              text(' ');
              if (s.descroll2 === 2) {
                if (s.chance <= 0) {
                  text('OOow! The pain! Noo…. Yes… Ooouch…');
                } else {
                  text("MMmh… You're soo good ");
                  show(s.callname, '$callname');
                  text('. Slowly, painfully. I wanna have it inside me…');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text("Ooh… It's so big ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (s.descroll2 === 4) {
                text("OOouch… You're gonna kill me ");
                show(s.callname, '$callname');
                text(". It's so big…");
              }
              text(' ');
              if (s.descroll2 === 5) {
                text('Ooh yes, I love it… (Shivering voice)… Yes…');
              }
              text(' ');
            }
            text(' ');
            if (s.willpower <= 12 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
              text(' ');
              if (s.arousal >= 1) {
                text(' ');
                if (s.descroll2 === 1) {
                  if (s.chance <= 0) {
                    text('Ow, ow! Please ');
                    show(s.callname, '$callname');
                    text('. Have mercy!');
                  } else {
                    text('Oh… Please… Yes…');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text('Noo… Ahh.. Ouch…');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  if (s.chance <= 0) {
                    text('Fu… Noo! Fuu…');
                  } else {
                    text("MMmh… You're… You're not gonna hurt me…? Oow… yes…");
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  text("Ow! My ass… It's burning ");
                  show(s.callname, '$callname');
                  text('… OOw… Yes…');
                }
                text(' ');
                if (s.descroll2 === 5) {
                  text('Woow…. Ooh…');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll2 === 1) {
                  text("Noo… Ahh… It hurts. It's too big.");
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text('Ow… Ow… No, please…');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  if (s.chance <= 0) {
                    text('Nooo! Please take it away!');
                  } else {
                    text('Oow… Mmmh…');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  if (s.chance <= 0) {
                    text('Ouch! I beg you ');
                    show(s.callname, '$callname');
                    text(". It's too big!");
                  } else {
                    text('MMmh… OOuch…');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 5) {
                  text('Oh ');
                  show(s.callname, '$callname');
                  text("… It's… It's almost too big for me.");
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (
              s.willpower >= 13 &&
              s.willpower <= 39 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
            ) {
              text(' ');
              if (s.arousal >= 1) {
                text(' ');
                if (s.descroll2 === 1) {
                  if (s.chance <= 0) {
                    text('Noo... Fuck… Take it away… Too big.');
                  } else {
                    text('Mmmh… Yes… ');
                    if (s.scarefactor <= 0) {
                      text('I love this… Take it easy…');
                    }
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  text('Ooouw… So big…');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text('Shit… So fucking big…');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  if (s.chance <= 0) {
                    text('Ow! Not so fast. Please!');
                  } else {
                    text('Shit… Wow… Mmmh…');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 5) {
                  text('Oh fuck…');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll2 === 1) {
                  text("Ouch! I'm hurting really bad. Be careful.");
                }
                text(' ');
                if (s.descroll2 === 2) {
                  if (s.chance <= 0) {
                    text('No! Ouch! Take it out.');
                  } else {
                    text('Fuck… Mmmh…');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text("Shit… I… It's gonna kill me,");
                }
                text(' ');
                if (s.descroll2 === 4) {
                  if (s.chance <= 0) {
                    text("Get it out. It's too big. I'm gonna die!");
                  } else {
                    text('Mmmh… Fuck… This is too much…');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 5) {
                  text('Moonshit… Fuck…');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
              text(' ');
              if (s.arousal >= 1) {
                text(' ');
                if (s.descroll2 === 1) {
                  text('Yes… Oow… Fuck…');
                }
                text(' ');
                if (s.descroll2 === 2) {
                  if (s.chance <= 0) {
                    text('Ah! Don’t push it in so fucking fast.');
                  } else {
                    text('Ouch… Yeah… Mmmh… ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  text("Fuuuck! It's so fucking big.");
                }
                text(' ');
                if (s.descroll2 === 4) {
                  if (s.chance <= 0) {
                    text('Ouch. Fuck.');
                  } else {
                    text('Mmmh… Yeah… This is nice…');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 5) {
                  text('Chri… Shit…');
                }
                text(' ');
              } else {
                text(' ');
                if (s.descroll2 === 1) {
                  text("Fuck. I've had enough. No. It's too big. ");
                  if (s.scarefactor >= 2) {
                    text('Take it out, asshole!');
                  }
                }
                text(' ');
                if (s.descroll2 === 2) {
                  if (s.chance <= 0) {
                    text('Take it out! Take it out! Now! OUCH!');
                  } else {
                    text('OUCH! Fuck… MMh. Damn…');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 3) {
                  if (s.chance <= 0) {
                    text("OUCH! NO! It'll tear me apart! Get it out!");
                  } else {
                    text("MMmh… Noo… Shit it's too big…");
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 4) {
                  if (s.chance <= 0) {
                    text("What are you doing! Fuck! It's too big! Get it out of me!");
                  } else {
                    text('Jes… Fuck… MMmh… No…');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll2 === 5) {
                  text('No! Don’t… Take it out.');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Ooummppg… OOoww!');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Nnn… MMphf…');
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('N… Ghh…');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('OOmphf…');
            }
            text(' ');
            if (s.descroll2 === 5) {
              text('Aahh! Mmmphf…');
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
  if (t.big !== true) {
    text(' ');
    if (s.dildoing === 1 || s.adildoing === 1) {
      text(' ');
      t.ranin = random(1, 3);
      text(' ');
      s.tempstamina -= 2;
      text(' ');
      if (t.ranin === 1) {
        addmins(6);
        s.daycount += 1;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.dildoing >= 2) {
    text(' ');
    s.pic = 61;
    text(' ');
    t.ran = random(1, 3);
    text(' ');
    t.canjade = true;
    text(' ');
    if (s.pussywear >= 29) {
      s.chance -= 10;
    }
    text(' ');
    if (s.pussywear >= 69 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
      s.chance -= 10;
    }
    text(' ');
    if (s.activedildo === 1) {
      text(' ');
      if (t.ran === 1) {
        text(
          "You continue working the girl's pussy with the small dildo for another ten minutes, churning, rotating, and moving the device in and out from her womb.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "You move the dildo up and down, in and out, carefully and determinedly, exploring every part of the tied girl's delicate womb. ",
        );
        s.pussywear += 1;
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        if (s.age <= 19) {
          text(
            'You let the young girl feel every part of your dildo, and press on every point of her delicate womb while moving it around inside her. ',
          );
          s.pussywear += 1;
        } else {
          text("You continue working the girl's pussy for another ten minutes.");
        }
      }
      text(' ');
    }
    text(' ');
    if (s.activedildo === 2) {
      text(' ');
      if (t.ran === 1) {
        text('You let the sizeable dildo move in and out from  ');
        show(s.girlname, '$girlname');
        text(' pussy for another ten minutes.');
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "You continue exploring the girl's warm uterus for another ten minutes, and move the large dildo over every part of her insides.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('You let the dildo move in and out, while churning and twisting it, for another ten minutes.');
      }
      text(' ');
      s.pussywear += 1;
      text(' ');
      if (s.chance <= 0 && s.skillroll <= 20 && s.pain <= 9) {
        s.pain += 1;
        s.pussywear += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.activedildo === 3) {
      text(' ');
      if (t.ran === 1) {
        text(
          "You continue working the poor girl's pussy with your monstrous device. It almost looks like you're helping her deliver a small baby as the big thing churns in and out from her body.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "You continue tormenting the girl's pussy with your large dildo, and let it move in and out from her shivering womb like a slow-moving jackhammer. ",
        );
        s.pussywear += 1;
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text("You continue expanding the poor girl's womb with your monstrous device for another ten minutes.");
      }
      text(' ');
      s.pussywear += 1;
      text(' ');
      if (s.chance <= 0 && s.skillroll <= 30) {
        s.pain += 1;
        s.pussywear += 2;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.adildoing >= 2) {
    text(' ');
    s.pic = 61;
    text(' ');
    t.ran = random(1, 3);
    text(' ');
    if (s.analwear >= 19) {
      s.chance -= 10;
    }
    text(' ');
    if (s.analwear >= 69 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
      s.chance -= 10;
    }
    text(' ');
    if (s.activedildo === 1) {
      text(' ');
      if (t.ran === 1) {
        text("You continue working the girl's delicate sphincter with the small dildo.");
      }
      text(' ');
      if (t.ran === 2) {
        text("You spend another ten minutes working the girl's anus with your dildo.");
      }
      text(' ');
      if (t.ran === 3) {
        text("Another then minutes pass as you work the girl's anus with your twisting dildo.");
      }
      text(' ');
      if (s.analxp <= 9 && s.skillroll <= 10) {
        s.analxp += 1;
        html("<br><br>The girl's <strong>Anal proficiency (+1)</strong> has increased! ");
      }
      text(' ');
      s.analwear += 2;
      text(' ');
    }
    text(' ');
    if (s.activedildo === 2) {
      text(' ');
      if (t.ran === 1) {
        text(
          "You move the impressive dildo in and out from the girl's anus, occasionally holding it still while twisting and churning the rod from side to side.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text("You continue working the girl's sphincter for another ten minutes.");
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "You move the dildo in and out, from side to side, and up and down inside the girl's poor ass for another ten minutes.",
        );
      }
      text(' ');
      s.analwear += 3;
      text(' ');
    }
    text(' ');
    if (s.activedildo === 3) {
      text(' ');
      if (t.ran === 1) {
        text("It's like climbing a tough mountain for poor ");
        show(s.girlname, '$girlname');
        text(
          ' as you continue working her reddish sphincter with your massive device. Every minute builds up a shivering uneasiness as her body reacts to the foreign objects below.',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "The girl shivers involuntarily as you continue working her poor ass with your dragon paw of a dildo. She's sweating heavily as her body reacts to the expanding sensation that's close to rupturing her sphincter.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "You continue expanding the girl's sphincter with your massive device, churning and twisting while pulling it in and out from her rectum.",
        );
      }
      text(' ');
      s.analwear += 5;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.dildoing >= 2 || s.adildoing >= 2) {
    text(' ');
    t.ran = random(1, 3);
    text(' ');
    addmins(12);
    s.daycount += 2;
    s.tempstamina -= 2;
    if (s.skillroll <= 60 && s.stampoints >= 3) {
      s.stampoints -= 1;
    }
    if (s.masterlove <= 19 || s.scarefactor >= 2) {
      text(' ');
      if (s.masterlove >= 10 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 && s.happiness <= 60) {
        s.masterlove -= 1;
        if (s.scarefactor <= 1) {
          s.scarefactor += 1;
        }
      }
      text(' ');
    }
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br>');
      if (s.adildoing >= 2) {
        text(' ');
        if (t.ran === 1) {
          text(' ');
          if (s.activedildo === 3) {
            text("And it's probably the size that finally taunts ");
            show(s.girlname, '$girlname');
            text(' into a more aroused state.');
          } else {
            show(s.girlnames, '$girlnames');
            text(
              " tremors are far from that of someone experiencing only pain. She's actually been turned on by your dominant manners.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text('Your skilled ways of pleasuring a woman pays off. ');
          show(s.girlnames, '$girlnames');
          html(
            ' <strong>Arousal</strong>' +
              ' has increased, despite the strange feeling of something digging around deep inside her butt.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('You manage to arouse ');
          show(s.girlname, '$girlname');
          text(
            ' during your session with a combination of skillful twisting and working her clitoris with your other hand.',
          );
        }
        text(' ');
      } else {
        text(' ');
        if (t.ran === 1) {
          text(' ');
          if (s.activedildo === 3) {
            text('The massive shaft is exactly what ');
            show(s.girlname, '$girlname');
            html(' needed. Her <strong>Arousal</strong> as increased!');
          } else {
            text('You manage to arouse ');
            show(s.girlname, '$girlname');
            text(' with your skillful techniques and deep knowledge in the female sexual organ.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text(' ');
          if (s.activedildo === 3) {
            text('Despite your sadistic choice of weaponry, your skill in female anatomy pays off, causing ');
            show(s.girlnames, '$girlnames');
            html(' <strong>Arousal</strong> to increase!');
          } else {
            text("You know your way around inside a girl's vagina, which pays off by increasing ");
            show(s.girlnames, '$girlnames');
            html(' <strong>Arousal</strong>!');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 3) {
          text(' ');
          if (s.activedildo === 3) {
            text("It's probably the girth of your demonic device that stimulates ");
            show(s.girlname, '$girlname');
            text(
              " – her pussy shivers from lust and you notice how it's begun to swell, almost like it's embracing the dildo's shaft. ",
            );
            s.arousal += 1;
          } else {
            text('Your skill in female anatomy pays off as you succeed in turning ');
            show(s.girlname, '$girlname');
            text(' on with your careful, yet dominant pulls.');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.activedildo >= 2 && s.analxp <= 19 && s.skillroll <= 30) {
        s.pain += 1;
      }
      text(' ');
      s.arousal += 2;
      text(' ');
      if (t.raise === true && s.bondskill <= 69 && s.descroll === 1) {
        html('<br><br> Your <strong>Bondage skill (+1)</strong> has increased! ');
        s.bondskill += 1;
        text(' ');
      }
      text(' ');
      if (s.descroll <= 2 && s.traitvanilla >= 1) {
        html('<br><br>');
        show(s.girlnames, '$girlnames');
        html(' <strong>Vanilla Trait Value (-1)</strong> has decreased! ');
        s.traitvanilla -= 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><br>');
      if (s.adildoing >= 2) {
        text(' ');
        if (t.ran === 1) {
          text(' ');
          if (s.activedildo === 3) {
            show(s.girlname, '$girlname');
            text(
              ' shrieks out in pain as the large thing tears at her anus. The sensation is probably terrible, and you can clearly feel her tremors running through the dildo.',
            );
          } else {
            show(s.girlname, '$girlname');
            text(" moans and shrieks from discomfort. You're doing something terribly wrong.");
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          if (s.activedildo === 3) {
            text("And it's truly a session of horror as ");
            show(s.girlnames, '$girlnames');
            text(
              " anus tries, but fails, to adapt to the expanding sensation coming from something that a girl's ass never should have to take.",
            );
          } else {
            show(s.girlname, '$girlname');
            text(' is far from enjoying herself and every passing minute pulls her arousal further and further away.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 3) {
          text(' ');
          if (s.activedildo === 3) {
            text(
              "And it's nothing a woman ever should have to take. It truly feels like she's a fuck-toy to a gang of Beryll Monkeys as the enormous thing stretches out her anal cavity.",
            );
          } else {
            text("It's obvious that ");
            show(s.girlname, '$girlname');
            text(
              " is far away from enjoying herself. Her eyes are squinting and her moans tell of a girl that's experiencing something very unpleasant.",
            );
          }
          text(' ');
        }
        text(' ');
        s.arousal -= 2;
        text(' ');
        s.analwear += 1;
        text(' ');
        if (s.analxp <= 19) {
          s.analwear += 1;
        }
        text(' ');
      } else {
        text(' ');
        if (t.ran === 1) {
          text(' ');
          if (s.activedildo === 3) {
            text("Having to take such a large thing in her vagina is far from natural, and it's noticeable in ");
            show(s.girlnames, '$girlnames');
            text(' cries and moans.');
          } else {
            text("It's obvious you’re your session has considerably depleted ");
            show(s.girlnames, '$girlnames');
            text(" arousal – she's moaning from discomfort and seems very frigid.");
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          show(s.girlname, '$girlname');
          text(
            " is far away from enjoying herself right now, which you're able to tell from her moans and troubled sighs.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          show(s.girlname, '$girlname');
          text(
            " shrieks and twists, trying to lessen the depth of the expanding rod inside her. It's obvious that she's not enjoying herself right now.",
          );
        }
        text(' ');
        if (s.activedildo >= 2 && s.pussyxp <= 69 && s.skillroll <= 40 && s.pain <= 7) {
          s.pain += 1;
        }
        text(' ');
        s.pussywear += 1;
        text(' ');
      }
      text(' ');
      s.arousal -= 2;
      text(' ');
      if (s.adildoing >= 1) {
        s.pain += 1;
        if (s.analxp <= 15 && s.skillroll <= 10 && s.activedildo === 3) {
          s.analxp += 1;
          html("<br><br>The girl's <strong>Anal proficiency (+1)</strong> has increased! ");
        }
      }
      text(' ');
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(': ');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (s.gagged !== true) {
        text(' ');
        if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
          text(' ');
          if (s.descroll2 === 1) {
            text('OOw… Mmh… Please…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            if (s.chance <= 0) {
              text("Ow… Ow… Yes… You're fucking me really hard, ");
              show(s.callname, '$callname');
              text('…');
            } else {
              text("That's it. Perfect. ");
              if (s.activedildo === 3) {
                text("It's sooo big…");
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            if (s.chance <= 0) {
              text('Fuuuck… It hurts… Yes! Mmh!');
            } else {
              text('Mmh… I love you, ');
              show(s.callname, '$callname');
              text(". You're the best…");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            if (s.chance <= 0) {
              text('Ouch! I love it when you hurt me, daddy.');
              if (s.activedildo === 3) {
                text("That rod is so huge… It's tearing me apart.");
              }
              text(' ');
            } else {
              text('MMmh… You know how to please your ');
              show(t.callit, '_callit');
              text('… Thanks for fucking me…');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 5) {
            if (s.chance <= 0) {
              text('Ooow… Yes, I love it when you use my body like this.');
            } else {
              text('MMmh… Yes… ');
              show(s.callname, '$callname');
              text('…');
              if (s.activedildo === 3) {
                text(" That thing… it's so big…");
                s.pain += 1;
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower <= 12 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          t.raanaRealCorrGuard109_1 = !setup.raanaLaraPendingV1699(t.npc) || (s.willpower <= 12 && s.likesadist <= 39);
          text(' ');
          if (s.descroll2 === 1) {
            text('Mmmh… Ooow…  Jii….');
          }
          text(' ');
          if (s.descroll2 === 2) {
            if (s.chance <= 0) {
              text('Ouch! Ahh… Please be careful ');
              show(s.callname, '$callname');
              text('.');
            } else {
              text('MMmh… Ooh…');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            if (s.chance <= 0) {
              text('Ouch… Please, that hurts… Take it easy, I beg you. ');
              if (s.activedildo === 3) {
                text('That thing is so big.');
              }
              text(' ');
            } else {
              text('MMmh… Your slave… likes it when you… treat her like this…');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            if (s.chance <= 0) {
              text("Ouch… You're slave is hurting, ");
              show(s.callname, '$callname');
              text('… ');
              if (t.raanaRealCorrGuard109_1) {
                s.likesadist -= 1;
              }
            } else {
              text('MMmhh… Ooh… Thank you for… treating your slave like this…');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 5) {
            if (s.chance <= 0) {
              text('Ooow… ');
              if (t.raanaRealCorrGuard109_1) {
                s.likesadist -= 1;
              }
            } else {
              text("You're really good… making your slave… almost cum… ");
              s.arousal += 1;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 13 && s.willpower <= 39 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          t.raanaRealCorrGuard109_2 =
            !setup.raanaLaraPendingV1699(t.npc) || (s.willpower >= 13 && s.willpower <= 39 && s.likesadist <= 39);
          text(' ');
          if (s.descroll2 === 1) {
            text('OOw… Easy… Mmmh…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            if (s.chance <= 0) {
              text('Ouch. Take it easy! It hurts. ');
              if (s.activedildo === 3) {
                text('I don’t think I can take that huge thing anymore. ');
                s.analwear += 3;
              }
              text(' ');
            } else {
              text('OOw… Fuck… Yes…');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            if (s.chance <= 0) {
              text('Ouch. Ahh… Oow… No… Please be careful, okay? ');
              if (s.activedildo === 3) {
                text('That thing is so fucking big.');
              }
              text(' ');
              if (s.masterlove <= 39) {
                text('OOww… Stop it!');
              }
              text(' ');
            } else {
              text("Shiit… I… I'm… feeling… so… strange… ");
              s.arousal += 1;
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            if (s.chance <= 0) {
              text("Ouch! Fuck. That's too deep. ");
              if (t.raanaRealCorrGuard109_2) {
                s.likesadist -= 1;
              }
            } else {
              text('Take it easy, pl…. Oooh… Yes… Like that…');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 5) {
            if (s.chance <= 0) {
              text('Noo… Ahhh… That burns… ');
              if (t.raanaRealCorrGuard109_2) {
                s.likesadist -= 1;
              }
            } else {
              text("Be really care… Mmmh… yes… That's it…");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
          text(' ');
          if (s.descroll2 === 1) {
            if (s.chance <= 0) {
              text('Nah, fucking take it out, okay? OUCH!');
            } else {
              text('MMmh… Easy now…');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            if (s.chance <= 0) {
              text('OUCH! Asshole. That hurt! ');
              if (s.scarefactor >= 3 || s.masterlove <= 19) {
                text("Fucking untie me. I've had enough!");
              }
              text(' ');
            } else {
              text('Fuu… No… Yes… Oow… ');
              if (s.likesadist <= 19 && t.npc.traitpure <= 74) {
                s.likesadist += 1;
              }
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(' ');
            if (s.chance <= 0) {
              text('FUCK! That burns! ');
              if (s.scarefactor >= 3 || s.masterlove <= 19) {
                text('Take it out and release me, asshole! I command you!');
              }
              text(' ');
            } else {
              text('Take it easy… Not too… Ooow… Yes… Fuck. ');
              if (s.scarefactor >= 3 || s.masterlove <= 19) {
                text('I hate you. Why are you doing this to me? ');
                if (s.likesadist <= 19) {
                  s.likesadist += 1;
                }
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            if (s.chance <= 0) {
              text('OUCH! FUCK! Take it out! ');
              if (s.scarefactor >= 3 || s.masterlove <= 19) {
                text("I'll kill you!");
              }
              text(' ');
            } else {
              text("You're soo… fucking…. Mmmh… ");
              s.willpower -= 1;
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('OOw… Easy… Fuuuck….');
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll2 === 1) {
          text('Ooummppg…');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('Nnn… MMphf…');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('N… Ghh…');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('OOmphf…');
        }
        text(' ');
        if (s.descroll2 === 5) {
          text('Aahh! Mmmphf…');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (s.enoughdildo === true) {
    text(' ');
    t.mani = true;
    text(' ');
    include('MainThreatEngine');
    html(' You decide to end your session for now and pull the dildo out. <br><br>');
    t.ran = random(1, 5);
    html('<strong>You:</strong>');
    el('em', {}, () => {
      text(' ');
      if (s.age <= 19) {
        text(' ');
        if (t.ran === 1) {
          text("Ahh… There we go… I… I think it's time for this young lady to rest.");
        }
        text(' ');
        if (t.ran === 2) {
          text("That's it. You did good, ");
          show(s.girlname, '$girlname');
          text('. Now on to something else.');
        }
        text(' ');
        if (t.ran === 3) {
          text("You're such a good girl, ");
          show(s.girlname, '$girlname');
          text('.');
        }
        text(' ');
        if (t.ran === 4) {
          text("I'll let your little body rest for now. You've been a good girl.");
        }
        text(' ');
        if (t.ran === 5) {
          text("I'm really impressed with you, ");
          show(s.girlname, '$girlname');
          text(". You've been a good girl.");
        }
        text(' ');
      } else {
        text(' ');
        if (t.ran === 1) {
          text('Perfect. That was just what you needed, ');
          show(s.girlname, '$girlname');
          text('.');
        }
        text(' ');
        if (t.ran === 2) {
          text('Now I have to reward you for being a good slave. How should I do that?');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'Do you like the feeling of my dildos still lingering inside your body? You want us to do it all over again?',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text('Good girl, ');
          show(s.girlname, '$girlname');
          text(". I'm proud of you.");
        }
        text(' ');
        if (t.ran === 5) {
          text("That was really good. But you still have many, many more lessons before you're trained.");
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
    if (s.skillroll <= 30 && s.willpower <= 60) {
      t.ran = random(1, 4);
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your dominating personality is too much for ');
        show(s.girlname, '$girlname');
        text(", who's noticeably affected by the prolonged ");
        if (s.arousal <= -1) {
          text('and painful');
        }
        text(' dildo session. ');
        if (t.ran === 1) {
          html('<br><br> Her <strong>WILLPOWER (-1)</strong> has decreased! ');
          s.willpower -= 1;
          text(' ');
          if (s.traitsub >= 50) {
            s.willpower -= 1;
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
  if (s.dirty === 1) {
    text(' ');
    include('MainThreatEngine');
    text(' ');
    t.you = random(1, 3);
    text(' ');
    t.say = random(1, 9);
    text(' ');
    t.canjade = true;
    text(' ');
    if (s.arousal >= 5) {
      s.chance += 15;
    }
    text(' ');
    if (t.you === 1) {
      text('You exclaim a slur of demeaning words:');
    }
    text(' ');
    if (t.you === 2) {
      text('You spew out a slur of degrading words:');
    }
    text(' ');
    if (t.you === 3) {
      text('You smile sadistically and say:');
    }
    html('<br><br>');
    el('em', {}, () => {
      text(' ');
      if (t.isbelted === true) {
        text(' ');
        if (t.say === 1) {
          text(
            "You're nothing but a cum bucket, mouth ready to take my load while those two rods are stuffing your tight holes. I might let you remain here, stuffed good, for days!",
          );
        }
        text(' ');
        if (t.say === 2) {
          text(
            "(Adjusts the dildo belt) There. It's really tight now. You like it, don't you? Better get used to it, precious. I might take it off later, just to fuck you in the ass. You want that?",
          );
        }
        text(' ');
        if (t.say === 3) {
          text(
            "You're my toy, and I'm gonna make you scream from pleasure. Trust me, I've only just getting started. You're nothing more than a cum-craving little slave, aren’t you?",
          );
        }
        text(' ');
        if (t.say === 4) {
          text(
            "I'm gonna have so much fun fucking your mouth. You like getting your three, tight holes at the same time, don't you? I know you do. I might let you taste my belt later. I know you want that. And you're all mine down here.",
          );
        }
        text(' ');
        if (t.say === 5) {
          text(
            '(Adjusts the straps of the dildo belt) There you go. Those two holes of yours are gonna get stretched out really good tonight. And your snatch will be dripping from pussy-juice, begging me to fuck it. But first, maybe I should allow you to taste my cum. (Smiles) You want some delicious, oozing dinner?',
          );
        }
        text(' ');
        if (t.say === 6) {
          text("You like this, don't you? You like when I treat you as my own personal fuck-toy? I know you do.");
        }
        text(' ');
        if (t.say === 7) {
          text(
            "You like having two rods up your holes? I'm gonna leave it on and let your body feel them… for hours… for days… I think you like that, ",
          );
          show(s.girlname, '$girlname');
          text('?');
        }
        text(' ');
        if (t.say === 8) {
          text("We're only getting started. I'm gonna make you feel this for days.");
        }
        text(' ');
        if (t.say === 9) {
          text(
            " You're gonna stick that butt out when I free you from the belt, beg for my cock, and receive the whip as your most prized reward. ",
          );
        }
        text(' ');
      } else {
        text('  ');
        if (t.say === 1) {
          text(
            "You're nothing more than a fuck-toy that I can use as I wish. Accept it. I might let you stay down here for days. Weeks!",
          );
        }
        text(' ');
        if (t.say === 2) {
          text(
            "Are you daddy's little fuck meat? You like getting whipped and used like a toy? You want me to fuck you in the ass, ",
          );
          show(s.girlname, '$girlname');
          text('?');
        }
        text(' ');
        if (t.say === 3) {
          text("You're nothing more than a perverted, cum-craving slave, aren’t you?");
        }
        text(' ');
        if (t.say === 4) {
          text("You're my cum-slave. Nothing more. I'm gonna use you. Fuck you. Let you taste my belt.");
        }
        text(' ');
        if (t.say === 5) {
          text(
            "You're my slave. My toy. I might decide to keep you down here for days. And if you ask nicely, I might give you my cum for dinner tonight. Am I not a kind Master?",
          );
        }
        text(' ');
        if (t.say === 6) {
          if (s.girlid === 1) {
            text("You didn't know you'd end up down here ");
            show(s.girlname, '$girlname');
            text("? While cleaning Mr. Robart's floors as a young girl. Robart was a kind master. I'm his opposite.");
          } else {
            text('This is your new home, ');
            show(s.girlname, '$girlname');
            text(". Better get used to it. You'll see more of these walls than the skies above. Trust me.");
          }
          text(' ');
        }
        text(' ');
        if (t.say === 7) {
          if (s.girlid === 2) {
            text(
              "This is what happens when you attack Kymanto's guards. You end up in one of their bondage dungeons. And we're not done by far. We got many years together you and I.",
            );
          } else {
            text('I think you like this, ');
            show(s.girlname, '$girlname');
            text(
              ". Being tied up. Used by a man for his own pleasures. I'm gonna show you so much. And we got so many years together.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.say === 8) {
          if (s.girlid === 6) {
            text(
              "Oh, sweet, sweet Michelle. You wish you'd stayed at that laundry place, right? You didn't know this when I rescued you. You never excepted that long hours of bondage awaited that poor little girl sitting on the floor… Desperately looking for a daddy that would come in and rescue her so she could go back to the Academy.",
            );
          } else {
            text("We're just getting started. You're gonna feel this in every part of your body. For days. ");
            if (s.girlid === 11) {
              text(
                "Still no regret attacking the Mastersphere? Haha. I love foolish little girls… You'll never defeat the patriarchy!",
              );
            }
          }
          text(' ');
        }
        text(' ');
        if (t.say === 9) {
          text(
            "I've acquired you as my toy, and I'll use you as a toy. And you're gonna stick that butt out, beg for my cock, and receive the whip as the most prized reward. ",
          );
        }
        text(' ');
      }
      text('  ');
    });
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      t.mani = true;
      text(' ');
      include('Success');
      html("<br><br> Your words deeply affect the girl, who's left noticeably shaken by their resonance. ");
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        text('In ');
        show(s.girlnames, '$girlnames');
        text(" case, it's mostly in a positive way, however.");
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.gagged !== true) {
          text(' ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
            text(' ');
            if (t.say === 1) {
              text(
                "Oow… I'd love that. Make this my new home… Please… (Faint sobbing) Please teach me how to be a good whip slave, ",
              );
              show(s.callname, '$callname');
              text('…');
            }
            text(' ');
            if (t.say === 2) {
              text('You.. You know that my ass is always ready for you, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.say === 3) {
              text("No… I mean… Yes… I'm your filthy cum slave! ");
            }
            text(' ');
            if (t.say === 4) {
              text("I'd… Love that ");
              show(s.callname, '$callname');
              text(". You're the best!");
            }
            text(' ');
            if (t.say === 5) {
              text("You're… Yes… You're very kind and I'd love to eat nothing more than your spunk!");
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text('Yes, ');
                show(s.callname, '$callname');
                text(". You're my conqueror. My master. I've found my place. I'm… yours!");
              } else {
                text("I'd love that. This is where I belong.");
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text("You've taught me my lesson. And I'm yours… I'm truly… yours, ");
                show(s.callname, '$callname');
                text('… Abuse me. Punish me for my wrongdoings.');
              } else {
                text("Oh yes… Please… Let's do this every day. I need to be taught a lesson.");
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text("MMh… (Moaning) I…. I've come to the right place. You've showed this little girl so much, ");
                show(s.callname, '$callname');
                text('. And I am… So happy.');
              } else {
                text('Oh, please… Abuse me.');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              text('I will, ');
              show(s.callname, '$callname');
              text('. I promise I will!');
            }
            text(' ');
          }
          text(' ');
          if (s.willpower <= 12 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            t.raanaRealCorrGuard109_3 =
              !setup.raanaLaraPendingV1699(t.npc) || (s.willpower <= 12 && s.likesadist <= 39);
            text(' ');
            if (t.say === 1) {
              text("No… Please… I'll be a good girl… Don’t leave me here! ");
            }
            text(' ');
            if (t.say === 2) {
              if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 12 || s.arousal >= 3) {
                text('Please… I am… I am your fuck toy… (Sobbing)');
              } else {
                text("Yes! I am your fuck-toy. Teach me how to please a man. I'm ready ");
                show(s.callname, '$callname');
                text('.');
                if (t.raanaRealCorrGuard109_3) {
                  s.likesadist += 1;
                }
              }
            }
            text(' ');
            if (t.say === 3) {
              text("I… No… I'm your slave. And I love your cum. Please… Let me show it to you. ");
              s.promisedoral = true;
              text(' ');
            }
            text(' ');
            if (t.say === 4) {
              text('(Sobbing) I understand, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.say === 5) {
              text(
                "You're very kind… (Sobbing) But please, don’t leave me in here. I have chores to do, and I'll be a very, very good girl. ",
              );
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text("(Sobbing) I… I'm a good girl. I promise I'll make you happy, ");
                show(s.callname, '$callname');
                text('.');
              } else {
                text("Please… I'll be a good girl… I promise.");
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text("Okay… I've learned my lesson ");
                show(s.callname, '$callname');
                text(". Please… I'm your slave… Your… obedient cum slave…");
              } else {
                text("I'm (Sobbing) I'm looking forward spending time with you… ");
                show(s.callname, '$callname');
                text('…');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text('(Sobbing) Please, ');
                show(s.callname, '$callname');
                text(". I'm your good girl. I'm so happy that you saved me… I… Love you…");
              } else {
                text('Oh please… ');
                show(s.callname, '$callname');
                text('… I am a good girl. Always remember that…');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              if (s.girlid === 4) {
                text("You're… Okay… I promise… I'll do all that… But please… Be gentle.");
              } else {
                text('I will… (Sobbing)… I will welcome your whip, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (
            s.willpower >= 13 &&
            s.willpower <= 39 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
          ) {
            t.raanaRealCorrGuard109_4 =
              !setup.raanaLaraPendingV1699(t.npc) || (s.willpower >= 13 && s.willpower <= 39 && s.likesadist <= 39);
            text(' ');
            if (t.say === 1) {
              text("No, please… I don’t want that. I promise I'll be a good girl. ");
            }
            text(' ');
            if (t.say === 2) {
              text("No please… I'll do as you say, okay? ");
            }
            text(' ');
            if (t.say === 3) {
              text("Why are you so cruel? I'll be a good servant. I promise. ");
            }
            text(' ');
            if (t.say === 4) {
              text("MMh… Ooh… You're so… kind ");
              show(s.callname, '$callname');
              text('… ');
              if (s.descroll2 <= 2) {
                if (t.raanaRealCorrGuard109_4) {
                  s.likesadist += 1;
                }
              }
            }
            text(' ');
            if (t.say === 5) {
              text("Yes you are. You're so kind to me… I… I love you ");
              show(s.callname, '$callname');
              text(' (Shivering voice) ');
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text("No please… I'll be good. I'll do better. I promise. (Sobbing)");
              } else {
                text("But I promise I'll be a good girl. I'll be so, so good to you, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text("Alright, I've learned my lesson, okay? Fuuck… Please... ");
              } else {
                text('(Sobbing) I… I…');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text("Why… Why are you… Please… I promise I'll be a good girl… ");
                if (s.tempstamina <= 10) {
                  text("I feel so… tired… I'm gonna pass out soon…");
                }
              } else {
                text("If you let me go (Sobbing), I'll do really good. Please, please!");
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              text("(Sobbing) I'll be your good girl… I promise…");
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            text(' ');
            if (t.say === 1) {
              text('This is… This is some seriously fucked up shit… ');
            }
            text(' ');
            if (t.say === 2) {
              text('(Glaring, watery eyes) I don’t like it when you talk to me like that…');
            }
            text(' ');
            if (t.say === 3) {
              text("I… I'm ");
              show(s.girlname, '$girlname');
              text('. I don’t take shit from anyone… ');
              if (s.masterlove >= 60) {
                text('Not even from a sweetheart like you.');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 4) {
              if (s.masterlove >= 60) {
                text('Hey honey… Fuck…');
              }
              text(" Please don’t use that tone in me… I'm feeling… It feels so strange. ");
            }
            text(' ');
            if (t.say === 5) {
              if (s.masterlove >= 60) {
                text("Haha, that's gross. Oww.. Fuck… But you actually have the power to do all that…");
              } else {
                text("Fuck that's gross. Stop… Speaking like that…");
              }
              text('  ');
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text('Stop speaking like that. Please! (Sobbing)');
              } else {
                text('Fuck… What is this shit…');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text(
                  "Alright. I get it. You're really mad about that. But we had to eat, okay? Fuck… What is this… (Shivering voice)",
                );
              } else {
                text('Okay… I get it…');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text("I… I understand… You're the one in command. Like my Academy professors… I get it…");
              } else {
                text("You're tone… It's… Offensive and frightening…");
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              if (s.girlid === 11) {
                text(
                  "Fuck… You… You're just like those spheremasters who held me captive… You… You just love being in command (shivering voice).",
                );
              } else {
                text('Why… Why do you speak like that? Fuck…');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            text('Ooummppg…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Nnn… MMphf…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('N… Ghh…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('OOmphf…');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Aahh! Mmmphf…');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (s.humiliation <= 14) {
        s.humiliation += 1;
      }
      text(' ');
      if (s.skillroll === 69 || s.skillroll === 55 || s.skillroll === 22) {
        s.willpower -= 1;
        if (s.traitsub >= 50) {
          s.willpower -= 1;
        }
        text(' ');
      }
      text(' ');
      if (s.skillroll === 69 && t.npc.traitpure <= 74) {
        s.likesadist += 1;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        s.masterlove -= 1;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 && s.punok === undefined) {
        s.scarefactor -= 2;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
        if (s.traitjaded <= 5) {
          s.happiness -= 2;
        } else {
          s.happiness -= 1;
        }
      }
      text('  ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      t.mani = true;
      text(' ');
      include('Fail');
      html('<br><br> Your words fail to have any effect on the girl. ');
      if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        text('Her deeply rooted submissiveness gives you an arousing response back, however.');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.gagged !== true) {
          text(' ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
            text(' ');
            if (t.say === 1) {
              text('But… Then I couldn’t serve you upstairs, ');
              show(s.callname, '$callname');
              text('… ');
            }
            text(' ');
            if (t.say === 2) {
              text('You know that, ');
              show(s.callname, '$callname');
              text('… (Awkward silence)… ');
            }
            text(' ');
            if (t.say === 3) {
              text('Ye… Yes… I love your cum, ');
              show(s.callname, '$callname');
              text('… ');
            }
            text(' ');
            if (t.say === 4) {
              text("Oh, I'd love all that… ");
            }
            text(' ');
            if (t.say === 5) {
              text("You're so… Kind… I love you… ");
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text("You're… My Master now…");
              } else {
                text("Oh… You're scary, ");
                show(s.callname, '$callname');
                text(' (Smile)…');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text("I've learned my lesson by now, ");
                show(s.callname, '$callname');
                text('.');
              } else {
                text('I… I know… And I look forward to all those years… What you have prepared for me…');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text("I… I'm glad that I ended up with you, ");
                show(s.callname, '$callname');
                text('. Thanks for saving me…');
              } else {
                text('I… I like that, ');
                show(s.callname, '$callname');
                text('. Be inside me. Ravage me…');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              text('I will… I will do all that. I promise, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
          }
          text(' ');
          if (s.willpower <= 12 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            text(' ');
            if (t.say === 1) {
              text('Oh… Fuck… Please… ');
            }
            text(' ');
            if (t.say === 2) {
              text('No… Please… Show mercy, ');
              show(s.callname, '$callname');
              text('…');
            }
            text(' ');
            if (t.say === 3) {
              text("I… I am… But please… Be gentle… I don’t deserve this. I've been a good girl.");
            }
            text(' ');
            if (t.say === 4) {
              text("(Sobbing) I understand. But I don’t think I've deserved it… ");
              if (s.willpower <= 0) {
                text('But if you say so… Of course, ');
                show(s.callname, '$callname');
                text('. Sorry for questioning you.');
              }
            }
            text(' ');
            if (t.say === 5) {
              text("Please… Why are you doing this? I… I've had enough! ");
              t.special = true;
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text('No… This is really a nightmare… I understand that, ');
                show(s.callname, '$callname');
                text(". You've taught me well. I'm done. Please, can't you let me go?");
              } else {
                text("No… Please… I'll do good. I swear. I don’t deserve this.");
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text("Fuck… I wish… I wish I never… Alright. I understand… Can't you untie me, ");
                show(s.callname, '$callname');
                text('?');
              } else {
                text(
                  "No… I… really I don’t… I've been taught a good lesson and I appreciate all you've done to me… Please…",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text('Noo… but I understand ');
                show(s.callname, '$callname');
                text(
                  "… That I needed to be… adjusted and trained. But I don’t need it anymore. I'm a good girl! Please… ",
                );
              } else {
                text('(Sobbing) Okay… But I hope ');
                show(s.callname, '$callname');
                text(" will be gentle anyway… I don’t deserve this. I've been a good girl.");
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              text('(Sobbing) I… I understand ');
              show(s.callname, '$callname');
              text("… But I don’t know what I've done to deserve this… ");
            }
            text(' ');
          }
          text(' ');
          if (
            s.willpower >= 13 &&
            s.willpower <= 39 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
          ) {
            text(' ');
            if (t.say === 1) {
              text('No! Fuck… Why are you so cruel? Please… I don’t wanna be down here. ');
            }
            text(' ');
            if (t.say === 2) {
              text('No! Please. Don’t do that… I don’t deserve it. ');
            }
            text(' ');
            if (t.say === 3) {
              text(' ');
              if (s.willpower >= 30) {
                text('Fuck you! Stop speaking like that. I don’t like this game, okay?');
              } else {
                text('No… Please… Don’t speak like that.');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 4) {
              if (s.willpower >= 30) {
                text("No! I don’t want to. This is serious. I'm tied up… Don’t speak like that.");
              } else {
                text('Please… I… I don’t know if I want to do this anymore.');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 5) {
              if (s.masterlove >= 50) {
                text('Why… No… Please… I thought we were friends… Are you serious?');
              } else {
                text("You're kind… Okay. Enough with this fucking role play. Please… Okay?");
              }
              text(' ');
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text('Oh… Fuck… Please, Moons… Why…?');
              } else {
                text('Fuck… What have I done to deserve this? Please!');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text("Ah… Fuck… Okay, I'm sorry. Enough? Now, fucking untie me!");
              } else {
                text("No… I don’t! Can't you understand that? Release me. Please! I'll be good.");
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text("I… I'll do anything. Let me blow your cock. Okay? ");
                s.promisedoral = true;
                text(" I'll even try to swallow everything. Just let me go.");
              } else {
                text('No… Please… I… I don’t know if I want this. ');
                if (s.willpower >= 30) {
                  text('No. I don’t. Untie me. Now!');
                }
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              text('I… I don’t like… Never… Never mind… (Sobbing) ');
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            text(' ');
            if (t.say === 1) {
              text(' ');
              if (s.arousal >= 2) {
                text("I don’t think so! We're doing this only because it's fun!");
              } else {
                text("Fuck you! Untie me. I think we're done here.");
                s.masterlove -= 1;
              }
              text(' ');
            }
            text(' ');
            if (t.say === 2) {
              if (s.arousal >= 2) {
                text('That just sounds… Weird…');
              } else {
                text("That's a fucking madman talking… I think I'm done. Release me. Now.");
              }
              text('  ');
            }
            text(' ');
            if (t.say === 3) {
              if (s.arousal >= 2) {
                text("Haha, you like talking to a woman like that? Good for you that I'm tied up.");
              } else {
                text("Fuck you. You're lucky I'm tied down, asshole.");
              }
              text('  ');
            }
            text(' ');
            if (t.say === 4) {
              if (s.arousal >= 2) {
                text('I don’t mind a little bondage games every now and then, but that just sounded… pathetic… ');
              } else {
                text('Fuck you. Don’t use that tone on me again…');
              }
              text('  ');
            }
            text(' ');
            if (t.say === 5) {
              text("Haha, kind? I'm kind for not kicking you in the balls right now (Grinning). ");
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text('Yeah, he was actually much better than you. ');
                if (s.masterlove >= 60) {
                  text('(Taunting, suggestive smile)');
                }
              } else {
                text('You want this flower to die? Fuck… You sound creepy. ');
                if (s.masterlove <= 19) {
                  text('Asshole…');
                }
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text("Yeah and I'm gonna kill you once you release me from these bonds… ");
                if (s.masterlove >= 40) {
                  text("If you're not kind and do as I tell you… (Smile)");
                }
              } else {
                text('Fuck… I don’t like the sound of that… ');
                if (s.masterlove <= 29) {
                  text('Asshole…');
                }
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text("You're such a creep…");
              } else {
                text("You're really special, you know that, right? ");
                if (s.masterlove <= 29 || s.scarefactor >= 4) {
                  text('Asshole…');
                }
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              text("Don’t hit me with that thing, okay? I'm warning you!");
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            text('Ooummppg…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Nnn… MMphf…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('N… Ghh…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('OOmphf…');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Aahh! Mmmphf…');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      s.masterlove -= 1;
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 && s.punok === undefined) {
        s.masterlove -= 1;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
        s.scarefactor -= 2;
      }
      text(' ');
      if (t.special === true) {
        html('<br><br> The weakness in your voice has increased ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER</strong> by a small amount (+2)! ');
        s.willpower += 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.saydirt += 1;
    text('  ');
  }
  text(' ');
  if (s.groping === 1) {
    text(' ');
    if (s.descroll === 1) {
      text('You move your hands all over ');
      show(s.girlnames, '$girlnames');
      text(" body in a rough and dominant way. It's clear that you're the person in charge right now.");
    }
    text(' ');
    if (s.descroll === 2) {
      text('You make sure ');
      show(s.girlname, '$girlname');
      text(
        " knows who's in control by touching, groping and moving your hands all over her body in a very invasive way.",
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text('You play with ');
      show(s.girlnames, '$girlnames');
      text(
        " body for several minutes, pulling her pussylips, kissing her sweat-covered face, and groping her privates meticulously. You make it very clear that you're currently the one in command.",
      );
    }
    text(' ');
    if (s.descroll === 4) {
      text('You move your hands all over ');
      show(s.girlnames, '$girlnames');
      text(' body – pulling her neck, violating her pussy, and touching her buttocks in a very invasive way.');
    }
    text(' ');
    if (s.descroll === 5) {
      text('You invade ');
      show(s.girlnames, '$girlnames');
      text(
        ' body thoroughly by moving your hands all over her private parts. Your fingers bury themselves deep between her soft pussy-lips as your other hand gropes and pulls at her nipples, ass, and sensitive armpits. ',
      );
    }
    t.say = random(1, 5);
    html('<br><br><strong>You: </strong> ');
    el('em', {}, () => {
      text(' ');
      if (t.say === 1) {
        text('MMh… Sweet ');
        show(s.girlname, '$girlname');
        text('… ');
        if (s.age <= 19) {
          text('So young and so innocent…');
        } else {
          text('So delicious. Like a dinner for me to enjoy.');
        }
      }
      text(' ');
      if (t.say === 2) {
        text("You like getting' exposed like this? I'm in complete command… You like that… You like being my slave?");
      }
      text(' ');
      if (t.say === 3) {
        text("What's this… Are you wet? You like it when your Master takes what's his? MMh… I bet you do…");
      }
      text(' ');
      if (t.say === 4) {
        text("My sweet, sweet girl… Oh I love this body… You're mine. Only mine…");
      }
      text(' ');
      if (t.say === 5) {
        text('You like getting used like this? Like a fuck-toy? I think you do…');
      }
      text(' ');
    });
    text(' ');
    s.tempstamina -= 1;
    text(' ');
    s.stampoints -= 1;
    text(' ');
    addmins(6);
    s.daycount += 1;
    s.pussywear += 2;
    html('<br><br>');
    if (s.chance <= 0) {
      text(' ');
      t.say = random(1, 3);
      text(' ');
      t.say2 = random(1, 5);
      text(' ');
      if (s.chance <= -30) {
        s.arousal -= 1;
      }
      text(' ');
      include('Fail');
      html('<br><br>');
      if (t.say === 1) {
        text("You're either sounding pathetic, or fail to entice the girl with your sadistic roleplay.");
      }
      text(' ');
      if (t.say === 2) {
        text("You're doing something wrong. ");
        if (s.masterage >= 46) {
          text("It's probably your old age acting against you.");
        } else {
          text(
            "It might be your words, your clumsy hands, or the girl's unwillingness to participate in this invasive act.",
          );
        }
      }
      text(' ');
      if (t.say === 3) {
        text("You're unsuccessful in both enticing and scaring the girl into obedience.");
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      el('em', {}, () => {
        text(' ');
        if (s.gagged !== true) {
          text(' ');
          if (t.say2 === 1) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
              s.masterlove <= 60 &&
              s.arousal <= 1
            ) {
              text('Hey… Stop it! No! Get your filthy hands off me.');
            } else {
              text('Nooh… Ahh… Please… Stop it…');
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 2) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
              s.masterlove <= 60 &&
              s.arousal <= 1
            ) {
              text('What the hell are you doing? Please, get your hands off me! Now.');
            } else {
              text("Hey, hey… No… Wait… Ouch… That's better.");
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 3) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
              s.masterlove <= 60 &&
              s.arousal <= 1
            ) {
              text('Hey. Stop it! Now… No… What are you… Ouch!');
            } else {
              text('Alright… Eh… Fuck… This doesn’t… Mmmh…');
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 4) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
              s.masterlove <= 60 &&
              s.arousal <= 1
            ) {
              text('Ouch! Fuck. What are you doing? Asshole. Please… Noo… Oow…');
            } else {
              text('Mmh… I like this… MMh… Ouch! Not here!');
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 5) {
            text('Ouch! No… ');
            s.tempstamina -= 1;
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            text('Ooummppg…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Nnn… MMphf…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('N… Ghh…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('OOmphf…');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Aahh! Mmmphf…');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      s.masterlove -= 1;
      text(' ');
      if (s.pain <= 10) {
        s.pain += 1;
      }
      text(' ');
      if (s.scarefactor <= 2) {
        s.scarefactor += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      t.say = random(1, 3);
      text(' ');
      t.say2 = random(1, 5);
      text(' ');
      include('Success');
      html('<br><br>');
      if (t.say === 1) {
        text('Your hands are on just the right spot to both entice and lure ');
        show(s.girlname, '$girlname');
        text(' into deeper water of submissiveness.');
      }
      text(' ');
      if (t.say === 2) {
        text(
          "Your invasive fingers, your slithering tongue, and your rude comments are just the right things to both break and arouse the girl, who's noticeably affected by your actions.",
        );
      }
      text(' ');
      if (t.say === 3) {
        text('You manage to greatly entice the girl with your invasive maneuvers. ');
        s.arousal += 1;
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      el('em', {}, () => {
        text(' ');
        if (s.gagged !== true) {
          text(' ');
          if (t.say2 === 1) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
              s.masterlove <= 60 &&
              s.arousal <= 1
            ) {
              text('Ooow… Fuck… Asshole… You know… Me… Too well…');
            } else {
              text('Mmh.. There… Perfect ');
              show(s.callname, '$callname');
              text('… So… Perfect…');
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 2) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
              s.masterlove <= 60 &&
              s.arousal <= 2
            ) {
              text('Fucker… Mmmh… I wanna kill you for making me so horny…');
            } else {
              text('Mmmh…. Yes… I like this… Please don’t stop…');
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 3) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
              s.masterlove <= 60 &&
              s.arousal <= 2
            ) {
              text('I hate you… I hate you… Mmmh… Yess… Oow… Abuse me…');
            } else {
              text("You're so cruel. And I like it… Yes… There… Perfect…");
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 4) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
              s.masterlove <= 60 &&
              s.arousal <= 1
            ) {
              text("OOw… That's better… You gotta be careful…");
            } else {
              text('Wow… ');
              show(s.callname, '$callname');
              text('… You know this girl too well…');
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 5) {
            text("That's perfect… Much better… Yes…");
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            text('Ooummppg…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Nnn… MMphf…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('N… Ghh…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('OOmphf…');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Aahh! Mmmphf…');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (s.pain <= 10) {
        s.pain += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.humiliation <= 8) {
      s.humiliation += 1;
    }
    text('  ');
  }
  text(' ');
  if (s.groping === 2) {
    text(' ');
    t.bond = true;
    text(' ');
    t.bondtype = 1;
    text(' ');
    t.bond = true;
    text('  ');
    if (s.pussywear <= 12) {
      s.pussywear += 1;
    }
    text(' ');
    if (s.descroll === 1) {
      text('Exploring her body with careful hands, you try your best to stimulate ');
      show(s.girlname, '$girlname');
      text(' and make her appreciate your soft approach to bondage sex.');
    }
    text(' ');
    if (s.descroll === 2) {
      text('You stroke ');
      show(s.girlname, '$girlname');
      text(
        ' gently over her waist, up her arms, and over her armpits, before moving down to her shivering buttocks which you fondle and grope carefully',
      );
      if (s.bondage === 3) {
        text(", as they're currently busy with one of the rods");
      }
      text('. ');
    }
    text(' ');
    if (s.descroll === 3) {
      text('You smile at ');
      show(s.girlname, '$girlname');
      text(
        ' and stroke her back, thighs, and ass with gentle hands. A minute pass before they make a tour to her front, where they gently caress and stimulate her pussy with delicate and careful motions.',
      );
    }
    text(' ');
    if (s.descroll === 4) {
      text('With uttermost delicacy, you stimulate every private part of ');
      show(s.girlnames, '$girlnames');
      text(' naked body, trying to act as respectful as you possibly can, while still showing her your dominance.');
    }
    text(' ');
    if (s.descroll === 5) {
      text('You pull, twist, and fondle every part of ');
      show(s.girlnames, '$girlnames');
      text(' body, trotting along a thin line between dominance and gentleness. ');
    }
    t.say = random(1, 5);
    html('<br><br><strong>You: </strong> ');
    el('em', {}, () => {
      text(' ');
      if (t.say === 1) {
        text(' ');
        if (s.age <= 19) {
          text('This young lady deserves some pleasure. Let me be your Master for the day… Doesn’t that sound nice?');
        } else {
          text('Come on, ');
          show(s.girlname, '$girlname');
          text(". Surrender to your master… You're mine… But I'm gonna care for you… Make you scream from pleasure.");
        }
        text(' ');
      }
      text(' ');
      if (t.say === 2) {
        if (s.age <= 19) {
          text(
            "You're so young and innocent. But I'm gonna show you the way. The way to submissive pleasure and an ecstasy that no denaar resin can provide you.",
          );
        } else {
          text(
            "Come on. Let it go. Release yourself. That's it… Every part of this body is mine. But I'm gonna make you enjoy this… Oh… yes….",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.say === 3) {
        if (s.age <= 19) {
          text(
            "Oh you smell so good. So young and innocent. I love this body… And now I'm gonna have some fun with it. Of course you're in for the ride. I promise I'll make you excited.",
          );
        } else {
          text('Are you with me on this ride, ');
          show(s.girlname, '$girlname');
          text("? Are you ready? I'm gonna make you enjoy yourself.");
        }
        text(' ');
      }
      text(' ');
      if (t.say === 4) {
        text('Mmmmh… So sweet… You smell so good…  Oh this body… I love it…');
      }
      text(' ');
      if (t.say === 5) {
        text(
          "You're the sexiest fox in this entire city… And you're here, in my dungeon. Trapped… Ready for a ride of pleasure.",
        );
      }
      text(' ');
    });
    text(' ');
    s.tempstamina -= 1;
    text(' ');
    s.stampoints -= 1;
    text(' ');
    addmins(6);
    s.daycount += 1;
    html('<br><br>');
    if (s.chance <= 0) {
      text(' ');
      t.say = random(1, 3);
      text(' ');
      t.say2 = random(1, 5);
      text(' ');
      if (s.chance <= -30) {
        s.arousal -= 1;
      }
      text(' ');
      if (s.pussywear <= 25 && s.chance <= -20) {
        s.pussywear += 1;
      }
      text(' ');
      include('Fail');
      html('<br><br>');
      if (t.say === 1) {
        text("There's something that's putting ");
        show(s.girlname, '$girlname');
        text(' off. You don’t know what it is.');
      }
      text(' ');
      if (t.say === 2) {
        text("You're not doing it right, or fail to read the signs properly.");
      }
      text(' ');
      if (t.say === 3) {
        text(
          "There's either something wrong with your techniques, or the girl's willingness to actively participate in this very delicate and invasive act.",
        );
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      el('em', {}, () => {
        text(' ');
        if (s.gagged !== true) {
          text(' ');
          if (t.say2 === 1) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
              s.masterlove <= 60 &&
              s.arousal <= 1
            ) {
              text("That's… Just… Weird. Please… No… Stop it… Fucking stop it!");
            } else {
              text('Ouch… No… Not there… Ouch!');
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 2) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
              s.masterlove <= 60 &&
              s.arousal <= 1
            ) {
              text('What are you doing? This doesn’t feel right… Stop it!');
            } else {
              text('Aww… Not there…');
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 3) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
              s.masterlove <= 60 &&
              s.arousal <= 1
            ) {
              text('Mmh… No… Ouch… Please… Wait…');
            } else {
              text('Oww… Not there, please… And certainly not down there… Ouch!');
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 4) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
              s.masterlove <= 60 &&
              s.arousal <= 1
            ) {
              text("Ouch… I'm not feeling… Comfortable… With this… Please… Get your hands off me.");
            } else {
              text('Hey… No… Ouch… Not there. Still sore!');
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 5) {
            text('No… Please… Ahh… Not that place…');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            text('Ooummppg…!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Nnn… MMphf…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('N… Ghh… No…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('OOmphf…');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Aahh! Mmmphf…');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      t.say = random(1, 3);
      text(' ');
      t.say2 = random(1, 8);
      text(' ');
      include('Success');
      html('<br><br>');
      if (t.say === 1) {
        text("You're touching ");
        show(s.girlname, '$girlname');
        text(' in just the right way and succeed in getting her more excited.');
      }
      text(' ');
      if (t.say === 2) {
        text('Your skillful hands and perfectly dominant words manage to entice the girl.');
      }
      text(' ');
      if (t.say === 3) {
        text('The girl is positively affected by your gentle approach.');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      el('em', {}, () => {
        text(' ');
        if (s.gagged !== true) {
          text(' ');
          if (t.say2 === 1) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39 &&
              s.masterlove <= 60
            ) {
              text("Mmmh… That's better… Just like that…");
            } else {
              text("Ooh… You're turning me on… Please… stop…");
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 2) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
              s.masterlove <= 60
            ) {
              text('mmmh…');
            } else {
              text('Ow sweet you… Thank you ');
              show(s.callname, '$callname');
              text(' for teaching me…');
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 3) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
              s.masterlove <= 60
            ) {
              text('Mmmh… Oww… Yes…');
            } else {
              text('Thank you ');
              show(s.callname, '$callname');
              text(" for caring for me… Yes… That's… Mmh… Just like that…");
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 4) {
            if (
              s.willpower >= 30 &&
              setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
              s.masterlove <= 60 &&
              s.arousal <= 1
            ) {
              text('Much better… Mmh… Yes… Careful… Careful…');
            } else {
              text("That's perfect ");
              show(s.callname, '$callname');
              text('… Oow… I love it when you touch me there.');
            }
            text(' ');
          }
          text(' ');
          if (t.say2 === 5) {
            text('MMmh… Ooh… Yes… Careful… There…');
          }
          text(' ');
          if (t.say2 === 6) {
            if (t.npc.masterlove <= 29) {
              text('Nooo… I don’t… Ooh… Yes…');
            } else {
              text('Oh… Mmmh…');
            }
          }
          text(' ');
          if (t.say2 === 7) {
            if (t.npc.masterlove <= 29) {
              text("P… Please… no… you're making me wet…");
            } else {
              text('There… Oww…');
            }
          }
          text(' ');
          if (t.say2 === 8) {
            if (t.npc.masterlove <= 29) {
              text('(Muffled, aroused moans).');
            } else {
              text('(Aroused moaning).');
            }
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            text('Mmmh… Y….');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Nnn… MMphf… Oow…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('N… Ghh…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('OOmphf…');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Aahh! Mmmphf…');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      if (s.arousal <= 8) {
        s.arousal += 1;
      }
      text(' ');
      if (s.arousal >= 10 && s.skillroll <= 30) {
        s.arousal += 1;
      }
      text(' ');
      if (s.arousal >= 12 && s.skillroll <= 20 && s.masterlove <= 75) {
        s.masterlove += 1;
      }
      text(' ');
      if (s.traitsub >= 50 && s.skillroll === 69) {
        s.willpower -= 1;
      }
      text(' ');
      if (s.humiliation <= 2) {
        s.humiliation += 1;
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.dirty === 2) {
    text(' ');
    include('MainThreatEngine');
    text(' ');
    t.you = random(1, 3);
    text(' ');
    t.say = random(1, 8);
    text(' ');
    if (s.arousal >= 5) {
      s.chance += 15;
    }
    text(' ');
    if (t.you === 1) {
      text('You exclaim a slur of demeaning words:');
    }
    text(' ');
    if (t.you === 2) {
      text('You spew out a slur of degrading words:');
    }
    text(' ');
    if (t.you === 3) {
      text('You smile sadistically and say:');
    }
    html('<br><br>');
    el('em', {}, () => {
      text(' ');
      if (t.say === 1) {
        text(
          "You're nothing more than a fuck-toy that I can use as I wish. Accept it. I might let you stay down here for days. Weeks!",
        );
      }
      text(' ');
      if (t.say === 2) {
        text("Are you daddy's little fuck meat? You like getting whipped? You want me to fuck you in the ass, ");
        show(s.girlname, '$girlname');
        text('?');
      }
      text(' ');
      if (t.say === 3) {
        text("You're nothing more than a filthy, cum-craving slave, aren’t you?");
      }
      text(' ');
      if (t.say === 4) {
        text("You're my cum-slave. Nothing more. I'm gonna use you. Fuck you. Let you taste my belt.");
      }
      text(' ');
      if (t.say === 5) {
        text(
          "You're my slave. My toy. I might decide to keep you down here for weeks. And if you ask nicely, I might give you my cum to eat for dinner tonight. Am I not a kind Master?",
        );
      }
      text(' ');
      if (t.say === 6) {
        if (s.girlid === 1) {
          text("You didn't know you'd end up down here ");
          show(s.girlname, '$girlname');
          text(
            "? While cleaning Mr. Robart's floors as a young girl. Robart was a kind master. I'm your worst nightmare.",
          );
        } else {
          text('This is your new home, ');
          show(s.girlname, '$girlname');
          text(". Better get used to it. You'll see more of these walls than the skies above. Trust me.");
        }
        text(' ');
      }
      text(' ');
      if (t.say >= 7) {
        if (s.girlid === 2) {
          text(
            "This is what happens when you attack Kymanto's guards. You end up in one of their bondage dungeons. And we're not done by far. We got many years together you and I.",
          );
        } else {
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><br>');
    if (s.chance >= 1) {
      html(
        ' Your words deeply affect the girl, whose <strong>WILLPOWER</strong>' +
          ' has decreased by a small amount! <br><br>',
      );
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.gagged !== true) {
          text(' ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
            text(' ');
            if (t.say === 1) {
              text("Oow… I'd love that. Make this my new home… Please… (Faint sobbing) ");
            }
            text(' ');
            if (t.say === 2) {
              text('You.. You know that my ass is always ready for you, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.say === 3) {
              text("No… I mean… Yes… I'm your filthy cum slave! ");
            }
            text(' ');
            if (t.say === 4) {
              text("I'd… Love that ");
              show(s.callname, '$callname');
              text(". You're the best!");
            }
            text(' ');
            if (t.say === 5) {
              text("You're… Yes… You're very kind, and I'd love to eat nothing more you’re your spunk!");
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text('Yes, ');
                show(s.callname, '$callname');
                text(". You're my nightmare. My master. I've found my place (Sobbing). I'm yours!");
              } else {
                text("I'd love that. This is where I belong.");
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text("You've taught me my lesson. And I'm yours… I'm truly… yours, ");
                show(s.callname, '$callname');
                text('… Punish me for my wrongdoings.');
              } else {
                text("Oh yes… Please… Let's do this every day. I need to be taught a lesson.");
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text("MMh… (Moaning) I…. I've come to the right place. You've showed this little girl so much, ");
                show(s.callname, '$callname');
                text('. And I am… So happy.');
              } else {
                text('Oh, please… Abuse me.');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              text('I will, ');
              show(s.callname, '$callname');
              text('. I promise I will!');
            }
            text(' ');
          }
          text(' ');
          if (s.willpower <= 12 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            text(' ');
            if (t.say === 1) {
              text("No… Please… I'll be a good girl… Don’t leave me here! ");
            }
            text(' ');
            if (t.say === 2) {
              text('Please… I am… I am your fuck toy… (Sobbing)');
            }
            text(' ');
            if (t.say === 3) {
              text("I… No… I'm your slave. And I love your cum. Please… Let me show it to you. ");
              s.promisedoral = true;
              text(' ');
            }
            text(' ');
            if (t.say === 4) {
              text('(Sobbing) I understand, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.say === 5) {
              text(
                "You're very kind… (Sobbing) But please, don’t leave me in here. I have chores to do, and I'll be a very, very good girl. ",
              );
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text("(Sobbing) I… I'm a good girl. I promise I'll make you happy, ");
                show(s.callname, '$callname');
                text('.');
              } else {
                text("Please… I'll be a good girl… I promise.");
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text("Okay… I've learned my lesson ");
                show(s.callname, '$callname');
                text(". Please… I'm your slave… Your… obedient cum slave…");
              } else {
                text("I'm (Sobbing) I'm looking forward spending time with you… ");
                show(s.callname, '$callname');
                text('…');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text('(Sobbing) Please, ');
                show(s.callname, '$callname');
                text(". I'm your good girl. I'm so happy that you saved me… I… Love you…");
              } else {
                text('Oh please… ');
                show(s.callname, '$callname');
                text('… I am a good girl. Always remember that…');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              if (s.girlid === 4) {
                text("You're… Okay… I promise… I'll do all that… But please… Be gentle.");
              } else {
                text('I will… (Sobbing)… I will welcome your whip, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (
            s.willpower >= 13 &&
            s.willpower <= 39 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
          ) {
            text(' ');
            if (t.say === 1) {
              text("No, please… I don’t want that. I promise I'll be a good girl. ");
            }
            text(' ');
            if (t.say === 2) {
              text("No please… I'll do as you say, okay? ");
            }
            text(' ');
            if (t.say === 3) {
              text("Why are you so cruel? I'll be a good servant. I promise. ");
            }
            text(' ');
            if (t.say === 4) {
            }
            text(' ');
            if (t.say === 5) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              if (s.girlid === 4) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            text(' ');
            if (t.say === 1) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 2) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 3) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 4) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 5) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              if (s.girlid === 4) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            text('Ooummppg…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Nnn… MMphf…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('N… Ghh…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('OOmphf…');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Aahh! Mmmphf…');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (s.willpower >= 30) {
        s.willpower -= 1;
      }
      text(' ');
      if (s.traitsub >= 50 && s.willpower >= 2) {
        s.willpower -= 1;
      }
      text(' ');
      if (s.skillroll === 69 && t.npc.traitpure <= 74) {
        s.likesadist += 1;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        s.masterlove -= 1;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 && s.punok === undefined) {
        s.scarefactor -= 2;
      }
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' Your words fail to have any effect on the girl. ');
      if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
        text('Her deeply rooted submissiveness gives you an arousing response back, however.');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.gagged !== true) {
          text(' ');
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
            text(' ');
            if (t.say === 1) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 2) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 3) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 4) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 5) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              if (s.girlid === 4) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.willpower <= 12 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            text(' ');
            if (t.say === 1) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 2) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 3) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 4) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 5) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              if (s.girlid === 4) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (
            s.willpower >= 13 &&
            s.willpower <= 39 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
          ) {
            text(' ');
            if (t.say === 1) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 2) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 3) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 4) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 5) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              if (s.girlid === 4) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            text(' ');
            if (t.say === 1) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 2) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 3) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 4) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 5) {
              text('xxx ');
            }
            text(' ');
            if (t.say === 6) {
              if (s.girlid === 1) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 7) {
              if (s.girlid === 2) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 8) {
              if (s.girlid === 6) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
            if (t.say === 9) {
              if (s.girlid === 4) {
                text('zz');
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            text('Ooummppg…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Nnn… MMphf…');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('N… Ghh…');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('OOmphf…');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('Aahh! Mmmphf…');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (s.willpower >= 25) {
        s.willpower -= 1;
      }
      text(' ');
      if (s.skillroll === 69 && t.npc.traitpure <= 80) {
        s.likesadist += 1;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
        s.masterlove -= 1;
      }
      text(' ');
      if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 && s.punok === undefined) {
        s.scarefactor -= 2;
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.bondcat === 0 && s.arousal <= 9 && s.avatarunc !== true) {
    text(' ');
    if (s.arousal <= -11) {
      text(' ');
      if (s.willpower >= 5) {
        text(" The girl's moaning and yelping from discomfort. ");
      } else {
        text(
          ' The girl looks very uncomfortable but tries her best to hold back any signs of repulsiveness. She obviously doesn’t want to displease her Master. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.arousal <= -7 && s.arousal >= -10) {
      text(' ');
      if (s.willpower >= 5) {
        text(' The girl moans from discomfort, obviously not enjoying any part of her current predicament. ');
        if (t.npc.willpower <= 29) {
          text('Tears are forming in her eyes and her entire body pleads with you to let her go.');
        }
        text(' ');
      } else {
        text(' ');
        show(s.girlname, '$girlname');
        text(
          ' looks uncomfortable but is doing a pretty good job at holding back any signs or signals that could anger her ',
        );
        show(s.callname, '$callname');
        text('. ');
      }
      text(' ');
    }
    text(' ');
    if (s.arousal <= -7) {
      text(' ');
      t.ran = random(1, 22);
      text(' ');
      if (t.ran <= 5) {
        text(' ');
        if (t.npc.girlid === 138 && t.npc.willpower >= 15) {
          html('<br><br><strong>Mae:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.npc.pain <= 6 && t.npc.gagged !== true) {
              text(' ');
              if (t.ran === 1) {
                text(
                  "(Seething fury) You're such a big, bad boy! Why don't you bring Ansie in here as well so you can jerk off together!",
                );
              }
              text(' ');
              if (t.ran === 2) {
                text('I will fucking remember this, asshole… A Red Devil can never be broken.');
              }
              text(' ');
              if (t.ran === 3) {
                text('Come on, do your fucking best!');
              }
              text(' ');
              if (t.ran === 4) {
                text("I'm gonna get you one day, Ansie-lover! Trust me!");
              }
              text(' ');
              if (t.ran === 5) {
                text('(Shivering voice) Show me what you got, big boy.');
              }
              text(' ');
            } else {
              text(' Oooww… ');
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
    if (s.arousal === -6) {
      text("The girl's shivering from discomfort. ");
    }
    text(' ');
    if (s.arousal <= -3 && s.arousal >= -5) {
      text('The girl is looking very uncomfortable, obviously wanting you to let her go. ');
    }
    text(' ');
    if (s.arousal === -2) {
      show(s.girlnames, '$girlnames');
      text(' very uncomfortable. Her eyes are begging you to stop. ');
    }
    text(' ');
    if (s.arousal === -1) {
      show(s.girlnames, '$girlnames');
      text(" noticeably uncomfortable and it's obvious that she wants to end this act right away. ");
    }
    text(' ');
    if (s.arousal === 0) {
      show(s.girlname, '$girlname');
      text(' is expressionless - it’s hard to tell if she’s liking this or not. ');
    }
    text(' ');
    if (s.arousal >= 1 && s.arousal <= 2) {
      show(s.girlname, '$girlname');
      text(" seems a bit curious - it's obvious that she's liking your bondage in some way. ");
      if (s.masterlove <= 19 || s.scarefactor >= 4) {
        text(
          "There's no question that she still dislikes you, however, and the conflicting emotions seem to create an air of uncertainty around her current state.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.arousal === 3) {
      text(' ');
      if (s.masterlove <= 19 || s.scarefactor >= 4) {
        text(
          "It's obvious the girl doesn't like you, but her shivering body somehow reveals she's turned on by hanging defenseless from the rack.",
        );
      } else {
        text(" The girl's noticeably excited over her degrading situation and doesn’t want you to stop. ");
      }
      text(' ');
    }
    text(' ');
    if (s.arousal >= 4 && s.arousal <= 7) {
      text(
        "The girl's really excited and finds her bondage arousing. She's constantly shivering from lust and nervousness, feeling both fearful and curious about what's coming up next. ",
      );
      if (s.masterlove <= 19 || s.scarefactor >= 4) {
        text(
          ' Her conflicting emotions, caught between flashes of excitement and a lingering dislike toward you, make her a bit difficult to read, however.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.arousal >= 8) {
      text(
        "The girl is shivering from sexual delight and would wholeheartedly accept any depraved action that you chose to subject her to next. It doesn’t really matter since she's already in heaven. ",
      );
      if (s.bondage === 3) {
        text(
          "You catch her frequently churning and moving her hips, like she's worshipping the two large rods that bury themselves in her body.",
        );
      }
      text(' ');
    }
    text(' ');
    if (
      s.arousal <= -3 &&
      s.skillroll === 77 &&
      s.chance <= 0 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19
    ) {
      text(' ');
      s.respect -= 1;
      text(' ');
    }
    text(' ');
    if (s.traitnymfo >= 51 && s.arousal <= -10 && s.descroll <= 2) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Nymphomaniac Trait value</strong> has decreased by one point! ');
      s.traitnymfo -= 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.whiporg !== true) {
    text(' ');
    t.bondorg = true;
    text(' ');
    include('OrgEngine');
    text(' ');
  }
  text(' ');
  t.jadechance = random(1, 10);
  text(' ');
  if (t.npc.age <= 21) {
    t.jadechance -= 1;
  }
  text(' ');
  if (t.npc.kind >= 60) {
    t.jadechance -= 1;
  }
  text(' ');
  if (t.npc.battles >= 100) {
    t.jadechance += 1;
  }
  text(' ');
  if (t.npc.traitpure >= 75) {
    t.jadechance -= 1;
  }
  text(' ');
  if (s.arousal <= -16 && t.jadechance <= 2 && t.npc.traitjaded <= 99 && t.canjade === true) {
    html('<br><br>');
    show(t.girlnames, '_girlnames');
    html(' <strong>Jaded Trait Value (+1)</strong> has increased! ');
    t.npc.traitjaded += 1;
    text(' ');
  }
  text(' ');
  t.stimran = random(1, 5);
  text(' ');
  if (s.elstim === 99) {
    text(' ');
    if (s.effect === true) {
      text(' ');
      t.whiproll3 = random(1, 5);
      text(' ');
      if (t.whiproll3 === 1) {
        audio('ouch1', 'play');
      }
      text(' ');
      if (t.whiproll3 === 2) {
        audio('ouch12', 'play');
      }
      text(' ');
      if (t.whiproll3 === 3) {
        audio('ouch13', 'play');
      }
      text(' ');
      if (t.whiproll3 === 4) {
        audio('ouch14', 'play');
      }
      text(' ');
      if (t.whiproll3 === 5) {
        audio('ouch5', 'play');
      }
      text(' ');
    }
    text(" You attach the device to the metal hook that's lodged inside ");
    show(t.npc.girlnames, '_npc.girlnames');
    html(
      ' ass and switch it on. <br><br><strong>Stimulation Program 1</strong>' +
        ' begins delivering mild electrical pulses at regular intervals. ',
    );
    if (s.quest_safranek >= 2) {
      html(
        '<br><br><strong>NOTE!</strong><br>' +
          " Dr. Safranek's instructions are rather vague regarding long-term effects. You are advised to keep a close eye on ",
      );
      show(t.girlname, '_girlname');
      text("'s stats overnight. ");
    }
    html('<br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.gagged !== true) {
        text(' ');
        if (t.npc.arousal <= 1) {
          text('  ');
          if (t.npc.willpower <= 9) {
            text('  ');
            if (t.stimran === 1) {
              text('Aooow… What… What is that, ');
              show(s.callname, '$callname');
              text('?');
            }
            text(' ');
            if (t.stimran === 2) {
              text('Ooow… MMhh….');
            }
            text(' ');
            if (t.stimran === 3) {
              text('(Uncomfortable groans)…');
            }
            text(' ');
            if (t.stimran === 4) {
              text('Oow! (Pants heavily)…');
            }
            text(' ');
            if (t.stimran === 5) {
              text('(Nervous panting)…');
            }
            text(' ');
          } else {
            text('  ');
            if (t.stimran === 1) {
              text('Ouch! Remove that thing at o…. Ooow…. Mmmh…');
            }
            text(' ');
            if (t.stimran === 2) {
              text('Wh… What is that? Oooow…. Wh…..');
            }
            text(' ');
            if (t.stimran === 3) {
              text('What are you doing? Please, I…. Oooow! Shiiit!');
            }
            text(' ');
            if (t.stimran === 4) {
              text('(Moans out loud and shivers from uncontrollable emotions)…');
            }
            text(' ');
            if (t.stimran === 5) {
              text('OOOOW!');
            }
            text(' ');
          }
          text(' ');
        } else {
          text('  ');
          if (t.npc.willpower <= 9) {
            text('  ');
            if (t.stimran === 1) {
              text('Ooow…. Yes… ');
              show(s.callname, '$callname');
              text('! Mmmh…');
            }
            text(' ');
            if (t.stimran === 2) {
              text('(Shivers and screams out from uncontrollable pleasure)…');
            }
            text(' ');
            if (t.stimran === 3) {
              text('Wh…. Ooow…. Yes…. Mmmh… Oooh…');
            }
            text(' ');
            if (t.stimran === 4) {
              text('(Shivers violently) Oooow… Yes….');
            }
            text(' ');
            if (t.stimran === 5) {
              text("(Shivers) Mmmh… Ooh… it's so strong, ");
              show(s.callname, '$callname');
              text('… Ooh… Yes…');
            }
            text(' ');
          } else {
            text('  ');
            if (t.stimran === 1) {
              text('OOOW! Turn… It… Off!');
            }
            text(' ');
            if (t.stimran === 2) {
              text('OUCH! Wh… Wh… What are you doing…');
            }
            text(' ');
            if (t.stimran === 3) {
              text('(Shivers violently) Nnnn…. Nooo…. Wh….');
            }
            text(' ');
            if (t.stimran === 4) {
              text('(Shivers and clenches her teeth)…');
            }
            text(' ');
            if (t.stimran === 5) {
              text('(Clenches her teeth and moans out loud)…');
            }
            text(' ');
          }
          text(' ');
        }
        text('  ');
      } else {
        text(' ');
        if (t.stimran === 1) {
          text('Mmphf!!');
        }
        text(' ');
        if (t.stimran === 2) {
          text('(Gagged moans)…');
        }
        text(' ');
        if (t.stimran === 3) {
          text('(Bites down on gag and moans)…');
        }
        text(' ');
        if (t.stimran === 4) {
          text('Ooommmpphf!!');
        }
        text(' ');
        if (t.stimran === 5) {
          text('Mmmmhphf!');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
    s.goodhack = true;
    text(' ');
    t.npc.elstimmed = 1;
    text(' ');
  }
  text(' ');
  if (s.elstim === 1) {
    text(' ');
    if (t.npc.elstimmed > s.elstim) {
      text('You turn the dial back, reducing the electrical output to its lowest setting.');
    }
    html('<br><br><strong>Stimulation program 1 initiated.</strong> ');
    t.npc.elstimmed = 1;
    text(' ');
  }
  text(' ');
  if (s.elstim === 2) {
    text(' ');
    if (t.npc.elstimmed > s.elstim) {
      text('You lower the intensity, easing the device back to a milder setting.');
    } else {
      text('You adjust the controls, increasing the strength of the electrical pulses.');
    }
    html('<br><br><strong>Stimulation program 2 initiated.</strong> ');
    t.npc.elstimmed = 2;
    text(' ');
  }
  text(' ');
  if (s.elstim === 3) {
    text(' ');
    if (t.npc.elstimmed > s.elstim) {
      text('You dial back the current slightly, reducing the intensity of the pulses.');
    } else {
      text('You turn up the controls, increasing both the power and frequency of the electrical pulses.');
    }
    html('<br><br><strong>Stimulation program 3 initiated.</strong> ');
    t.npc.elstimmed = 3;
    text(' ');
  }
  text(' ');
  if (s.elstim === 4) {
    text(' ');
    if (s.effect === true) {
      text(' ');
      audio('ouch7', 'play');
      text(' ');
    }
    text(' ');
    if (t.npc.elstimmed > s.elstim) {
      text('You reduce the electrical output to its highest standard setting.');
    } else {
      text('You crank the controls to their maximum. The device emits a sharp beep as its electrical output surges.');
    }
    html('<br><br><strong>Stimulation program 4 initiated!</strong><br><br>');
    el('strong', {}, () => {
      show(t.girlname, '_girlname');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.gagged !== true) {
        text(' ');
        if (t.npc.arousal <= 1) {
          text('  ');
          if (t.npc.willpower <= 9) {
            text(' ');
            if (t.stimran === 1) {
              text("Aah… Wh… What's that strong feeling, ");
              show(s.callname, '$callname');
              text('?');
            }
            text(' ');
            if (t.stimran === 2) {
              text('Oooh… Nngh… Ahh… WOOOW…');
            }
            text(' ');
            if (t.stimran === 3) {
              text('(Lets out a nervous groan and squirms)…');
            }
            text(' ');
            if (t.stimran === 4) {
              text('Oow! Wait… (Pants rapidly)…');
            }
            text(' ');
            if (t.stimran === 5) {
              text('(Whimpers softly, trembling with each pulse)…');
            }
            text(' ');
          } else {
            text('  ');
            if (t.stimran === 1) {
              text('Ouch! Take that damn thing off! Aaah… Shit!');
            }
            text(' ');
            if (t.stimran === 2) {
              text("Wh… What the hell is this? Oow… Stop! It's TOO STRONG!");
            }
            text(' ');
            if (t.stimran === 3) {
              text('What are you doing to me?! I… AAH! Damn it!');
            }
            text(' ');
            if (t.stimran === 4) {
              text('(Jerks suddenly and lets out an angry groan)…');
            }
            text(' ');
            if (t.stimran === 5) {
              text('AAAH! I said turn it off!');
            }
            text(' ');
          }
          text(' ');
        } else {
          text('  ');
          if (t.npc.willpower <= 9) {
            text(' ');
            if (t.stimran === 1) {
              text('Oooh… Ahh… Yes, ');
              show(s.callname, '$callname');
              text('… Mmmh…');
            }
            text(' ');
            if (t.stimran === 2) {
              text('(Shudders repeatedly, letting out a long moan)…');
            }
            text(' ');
            if (t.stimran === 3) {
              text('Ahh… Mmmh… Oh… That feels… Oooh…');
            }
            text(' ');
            if (t.stimran === 4) {
              text('(Trembles uncontrollably) Aah… Yes… More…');
            }
            text(' ');
            if (t.stimran === 5) {
              text("(Shivers) Mmmh… It's so intense, ");
              show(s.callname, '$callname');
              text('… Ahh…');
            }
            text(' ');
          } else {
            text('  ');
            if (t.stimran === 1) {
              text('AAH! YEEES…. WOW… (Jerks back and pulls the ropes)…');
            }
            text(' ');
            if (t.stimran === 2) {
              text('Ouch! Wh… Why is my body doing that?!');
            }
            text(' ');
            if (t.stimran === 3) {
              text("(Shudders violently) Nngh… No… Stop it… It's too strong… But also… too… fantas…");
            }
            text(' ');
            if (t.stimran === 4) {
              text('(Clenches her jaw, struggling to remain composed)…');
            }
            text(' ');
            if (t.stimran === 5) {
              text('(Grits her teeth, suppressing a loud moan of pleasure)…');
            }
            text(' ');
          }
          text(' ');
        }
        text('  ');
      } else {
        text(' ');
        if (t.stimran === 1) {
          text('Mmmph! Nnngh!!');
        }
        text(' ');
        if (t.stimran === 2) {
          text('(Lets out a series of muffled groans)…');
        }
        text(' ');
        if (t.stimran === 3) {
          text('(Bites hard into her gag, whimpering)…');
        }
        text(' ');
        if (t.stimran === 4) {
          text('Nnnghh! Mmmff!!');
        }
        text(' ');
        if (t.stimran === 5) {
          text('Mmmphh… Nnngh… Mmph!');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
    t.npc.elstimmed = 4;
    text(' ');
  }
  if (s.elstim >= 1) {
    text(' ');
    if (s.elstim >= 2 && s.elstim <= 55) {
      s.eat = true;
    }
    text(' ');
    delete s.elstim;
    text(' ');
  }
}
