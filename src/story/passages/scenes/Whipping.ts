// Migrated from Twine passage "Whipping" (tags: nobr).
import { el, html, include, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'Whipping', tags: ['nobr'] };

export default function p_Whipping() {
  t.ran = random(1, 5);
  if (s.endwhip !== true) {
    include('DiceRolls');
    s.descroll3 = random(1, 10);
    text(' ');
  }
  text(' ');
  if (s.whippingass >= 1) {
    t.whip = true;
    s.chance = s.whipskill;
    if (s.justwhipped === true) {
      s.holdvalue = s.skillroll;
    }
    if (s.endwhip === true) {
      s.skillroll = s.holdvalue;
    }
    s.chance -= s.skillroll;
    s.chance += setup.raanaNinaMCSlaveRollBonusV1642(t.npc, 'dominance');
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
    if (s.bondboost === true) {
      s.chance += 20;
    }
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19 && s.plimp[5] >= 1) {
      s.chance += 40;
    }
    if (s.mastercharm <= 20) {
      s.chance -= 10;
    }
    if (s.mastercharm >= 70) {
      s.chance += 10;
    }
    if (s.arousal <= -8) {
      s.chance -= 8;
    }
    if (s.arousal <= -7) {
      s.chance -= 5;
    }
    if (s.arousal <= -5) {
      s.chance -= 5;
    }
    if (s.arousal <= -3) {
      s.chance -= 7;
    }
    if (s.arousal <= -1) {
      s.chance -= 10;
    }
    if (s.arousal >= 1) {
      s.chance += 8;
    }
    if (s.arousal >= 3) {
      s.chance += 8;
    }
    if (s.arousal >= 6) {
      s.chance += 5;
    }
    if (s.arousal >= 9) {
      s.chance += 5;
    }
    if (s.arousal >= 12) {
      s.chance += 12;
    }
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 1) {
      s.chance -= 15;
    }
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 3) {
      s.chance -= 15;
    }
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 5) {
      s.chance -= 15;
    }
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 10) {
      s.chance += 1;
    }
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 20) {
      s.chance += 5;
    }
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 30) {
      s.chance += 5;
    }
    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 50) {
      s.chance += 25;
    }
    if (s.masterlove <= 9) {
      s.chance -= 15;
    }
    if (s.masterlove <= 19) {
      s.chance -= 15;
    }
    if (s.masterlove <= 39) {
      s.chance -= 10;
    }
    if (s.willpower >= 74) {
      s.chance -= 5;
    }
    if (s.happiness <= 19) {
      s.chance -= 6;
    }
    if (s.girlid === 54) {
      s.chance += 30;
    }
    if (s.willpower >= 30 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 5) {
      s.chance -= 20;
    }
    if (s.masterage >= 40 && s.age <= 19 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 10) {
      s.chance -= 15;
    }
    if (s.thrash === true) {
      s.chance -= 75;
    }
    if (s.traitvanilla >= 5) {
      s.chance -= 15;
    }
    if (s.traitvanilla >= 50) {
      s.chance -= 15;
    }
    if (s.traitfem >= 5 && s.willpower >= 25 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      s.chance -= 25;
    }
    if (s.traitsub >= 5) {
      s.chance += 15;
    }
    if (s.traitsub >= 65) {
      s.chance += 10;
    }
    if (s.hatemod === true) {
      text(' ');
      if (t.npc.arousal <= -6 && t.ran <= 1 && t.npc.masterlove <= 19) {
        t.npc.hate += 1;
      }
      text(' ');
    }
    if (s.skillroll === 1 || s.skillroll === 69) {
      s.chance += 100;
    }
    if (s.skillroll === 120) {
      s.chance -= 60;
    }
    el('center', {}, () => {
      if (s.chance <= 0) {
        text(' ');
        t.whip = true;
        text(' ');
        include('Fail');
        html('<br>');
        if (s.endwhip !== true) {
          text(' ');
          if (s.likesadist >= 9 && t.ran >= 3) {
            s.likesadist -= 1;
          }
          text(' ');
          if (s.chance <= -30 && s.skillroll >= 60 && s.happiness >= 10) {
            s.happiness -= 1;
          }
          text(' ');
          if (
            s.age <= 19 &&
            s.thrash !== true &&
            s.happiness >= 10 &&
            t.ran <= 2 &&
            s.chance <= -30 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29
          ) {
            s.happiness -= 1;
          }
          text(' ');
          if (s.thrash === true) {
            s.health -= 1;
            s.tempstamina -= 1;
            text(' ');
            if (s.age <= 19 && s.happiness >= 10 && t.ran <= 2) {
              s.happiness -= 1;
            }
            text(' ');
          }
          text(' ');
          if (s.thrash === true && s.masterstrength >= 80 && t.ran <= 2) {
            s.health -= 1;
            s.tempstamina -= 1;
          }
          text(' ');
          if (s.chance <= -15 && s.arousal >= -6) {
            s.arousal -= 1;
          }
          text(' ');
          if (s.defcount >= 1 && t.ran === 1) {
            s.defcount -= 1;
          }
          text(' ');
          if (s.defcount >= 10 && t.ran === 2) {
            s.defcount -= 1;
          }
          text(' ');
          if (s.defcount >= 1 && t.ran === 4 && s.thrash === true) {
            s.defcount -= 1;
          }
          text(' ');
          if (s.defcount >= 2 && t.ran === 3 && s.thrash === true) {
            s.defcount -= 1;
          }
          text(' ');
          if (s.defcount >= 35 && t.ran >= 3) {
            s.defcount -= 1;
          }
          text(' ');
          if (s.defcount <= 3 && t.ran >= 5) {
            s.masterlove -= 1;
          }
          text(' ');
          if (s.defcount <= 3 && t.ran === 4 && s.scarefactor <= 5) {
            s.masterlove -= 1;
          }
          text(' ');
        }
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        t.whip = true;
        text(' ');
        include('Success');
        text(' ');
        if (s.endwhip !== true) {
          text(' ');
          s.arousal += 1;
          text(' ');
          if (s.mctraitrope >= 100) {
            s.arousal += 1;
          }
          text(' ');
          if (s.likesadist <= 34) {
            if (s.skillroll === 69 || s.skillroll === 1 || s.skillroll === 55) {
              s.likesadist += 1;
            }
          }
          text(' ');
          if (s.thrash === true) {
            s.health -= 1;
            s.tempstamina -= 1;
            s.arousal += 1;
          }
          text(' ');
          if (s.defcount >= 1 && t.ran === 1) {
            s.defcount -= 1;
          }
          text(' ');
        }
        text(' ');
      }
    });
    html('<br>');
    if (s.endwhip !== true) {
      text(' ');
      t.painroll = random(1, 10);
      text(' ');
      if (s.whippingass === 3) {
        s.pain += 1;
        s.chance -= 20;
      }
      text(' ');
      if (s.whippingass !== 3 && t.painroll <= 5) {
        s.pain += 1;
      }
      text(' ');
      if (t.painroll <= 5) {
        s.tempstamina -= 1;
      }
      text(' ');
      if (t.painroll <= 2) {
        s.stampoints -= 1;
      }
      text(' ');
      if (t.painroll <= 2) {
        s.health -= 1;
      }
      text(' ');
      if (s.whippingass === 3 && t.painroll <= 3) {
        s.health -= 1;
      }
      text(' ');
      if (t.painroll <= 2) {
        s.humiliation += 1;
      }
      text(' ');
      if (t.painroll >= 8 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 9) {
        s.humiliation += 1;
      }
      text(' ');
      s.landedstrikes += 1;
      text(' ');
      s.whipmarks += 1;
      text('  ');
      if (t.npc.whipmarkstot === undefined) {
        t.npc.whipmarkstot = 0;
      }
      text(' ');
      t.npc.whipmarkstot += 1;
      text(' ');
      if (t.npc.traitrhea >= 1) {
        t.npc.traitrhea -= 5;
      }
      text(' ');
      if (t.npc.traitrhea < 0) {
        t.npc.traitrhea = 0;
      }
      text(' ');
    }
  }
  text(' ');
  if (s.whippingass === 1) {
    text('  ');
    if (s.endwhip !== true) {
      text(' ');
      s.descroll = random(1, 5);
      text(' ');
      if (s.whipmarks >= 9) {
        s.descroll += 3;
      }
      text(' ');
    }
    text(' ');
    if (s.willpower <= 0 && s.chance <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll === 1) {
        text('The girl utters a loud cry in response to your ');
        if (s.thrash === true) {
          text('vicious');
        }
        text(' strike.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('The girl jerks her body in agony as your ');
        if (s.thrash === true) {
          text('hard');
        }
        text(' strike slashes her ass red.');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "The girl jerks her body in agony but tries to maintain her ass in an outstretched way that'll satisfy you.",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text('The girl utters a scream and shivers intensely but tries to maintain her position.');
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          'The girl takes your strike like a good slave. A clenched moan and a faint shiver are all that reveal her pain.',
        );
      }
      text(' ');
      if (s.descroll === 6) {
        text(
          'The girl reacts with a sweaty, agonizing jerk a second after you land your strike. Your punishment is taking its toll on ',
        );
        show(s.girlname, '$girlname');
        text('. ');
      }
      text(' ');
      if (s.descroll === 7) {
        text('The girl’s body twitches as yet another strike overwhelms her with pain.');
      }
      text(' ');
      if (s.descroll === 8) {
        text(
          'The girl tries to maintain her sweaty body in a pleasurable position, but trembles intensely in response to the impact.',
        );
      }
      text(' ');
      if (s.descroll2 <= 2) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.gagged === false) {
            text(' ');
            if (s.girlid === 54) {
              text(' ');
              if (s.descroll3 === 1) {
                text('OUCH!');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('Aww! Again!');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('MMphf!');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('(Silence)');
              }
              text(' ');
              if (s.descroll3 === 5) {
                if (s.traitrel === 5) {
                  text('(Faint prayers)');
                } else {
                  text('(Silence)');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 6) {
                if (s.traitrel === 5) {
                  text('Lord, receive my pain!');
                } else {
                  text('(Whimpering)');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 7) {
                text('OOOUCH!');
              }
              text(' ');
              if (s.descroll3 === 8) {
                text('Awww!');
              }
              text(' ');
              if (s.descroll3 >= 9) {
                text(' ');
                if (s.traitrel === 5) {
                  text('Ouch! Lord!');
                } else {
                  text('Ouch!');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll3 === 1) {
                text('Oow…. Thank… you…');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('Ouuch! Thank you for spanking your slave ');
                show(s.callname, '$callname');
                text('… (Sobbing)');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Ooooch… Thank you, ');
                show(s.callname, '$callname');
                text('!');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('OUCH! Ahh… Fuck…');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('Aiii… Your slave promises to be good…');
              }
              text(' ');
              if (s.descroll3 === 6) {
                text("Oow! I swear I'll be good… I swear…");
              }
              text(' ');
              if (s.descroll3 === 7) {
                text('Aaahhh! Thank you so much master!');
              }
              text(' ');
              if (s.descroll3 === 8) {
                text('Ooouch! Thank you for punishing me!');
              }
              text(' ');
              if (s.descroll3 >= 9) {
                text('Awww…. Shi….');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 <= 3) {
              text('MMmh… Mmhf…');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('OOuuufhh… Mmhf…');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('Fooo… M…');
            }
            text(' ');
            if (s.descroll3 >= 6) {
              text('Ooow… Mmpf…');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.whipskill <= 79 && s.endwhip !== true) {
        text(' ');
        if (s.skillroll === 69 || s.skillroll === 1) {
          html('<br><br> Your <strong>Flagellation skill (+1)</strong> has increased!  ');
          s.whipskill += 1;
          text(' ');
        }
        text(' ');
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
      if (s.descroll === 1) {
        text('The girl twitches in agony as your ');
        if (s.thrash === true) {
          text('ferocious');
        }
        text(' strike fills her with pain. ');
      }
      text(' ');
      if (s.descroll === 2) {
        text('The girl bends her ass forward and screams out loud in response to your ');
        if (s.thrash === true) {
          text('agonizing');
        }
        text(' strike.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('The girl wiggles her ass in a panicked response to the pain.');
      }
      text(' ');
      if (s.descroll === 4) {
        text('The girl screams out loud in agony. Her ');
        if (s.body <= 2) {
          text('little');
        }
        text(
          ' ass shivers violently in response to the pain and you overhear some faint, pleading sobs as she tries to focus again.',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('Your strike causes the girl to cry out in pain.');
      }
      text(' ');
      if (s.descroll === 6) {
        text('The girl twitches and moves her shivering ass from side to side in response to the pain.');
      }
      text(' ');
      if (s.descroll === 7) {
        text(
          'The girl pants silently and twitches in pain. She’s exhausted from the beating you’re putting her through. ',
        );
      }
      text(' ');
      if (s.descroll === 8) {
        text('The girl takes your strike without any noticeable reaction. Her body is severely exhausted.');
      }
      text(' ');
      if (s.descroll2 <= 4) {
        if (s.endwhip !== true) {
          s.descroll3 = random(1, 10);
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.gagged === false) {
            text(' ');
            if (s.punok === undefined) {
              text('  ');
              if (s.girlid === 54) {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Ouch!');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('OOow!');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text("Ouch! (Whimpers) By all that's sacred!");
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text("(Sobbing) Ouch! One more… then I'm done!");
                }
                text(' ');
                if (s.descroll3 === 5) {
                  if (s.traitrel === 5) {
                    text('Ouch! Lord, have mercy!');
                  } else {
                    text('OUCH! Sorry Lord for abandoning you!');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 6) {
                  if (s.traitrel === 5) {
                    text('Ooww! Lord, receive my sinful flesh!');
                  } else {
                    text('Awww!');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 7) {
                  text('Ooow! A… Again! ');
                }
                text(' ');
                if (s.descroll3 === 8) {
                  text('(Whimpering)');
                }
                text(' ');
                if (s.descroll3 >= 9) {
                  text(' ');
                  if (s.traitrel === 5) {
                    text('Ouch! Lord, receive me!');
                  } else {
                    text('OOOUCH!');
                  }
                  text(' ');
                }
                text(' ');
              } else if (s.girlid !== 1) {
                text('  ');
                if (s.descroll3 === 1) {
                  text('Ouch! Please, no more!');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('I understand! Please, no more, I beg you!');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('Ooouch! Please….');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text('Nnooww… Please…');
                }
                text(' ');
                if (s.descroll3 === 5) {
                  text(' ');
                  if (s.willpower >= 30) {
                    text('Fuck! Stop it! Ooouch…');
                  } else {
                    text('Ouch! Please ');
                    show(s.callname, '$callname');
                    text(', no more… ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 6) {
                  if (s.willpower >= 30) {
                    text('Noo! Stop it!');
                  } else {
                    text('Ouch! Please, no more… ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 7) {
                  if (s.willpower >= 30) {
                    text('Aiiih… No more! Stop it!');
                  } else {
                    text("Oww… Please, I've learned my lesson! ");
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 8) {
                  text('Please ');
                  show(s.callname, '$callname');
                  text(', I beg you! No more!');
                }
                text(' ');
                if (s.descroll3 >= 9) {
                  text('AAuuwh… Please not again!');
                }
                text(' ');
              } else {
                text('   ');
                if (s.thrash !== true) {
                  text('  ');
                  if (s.descroll3 === 1) {
                    text('Aiii! Noo… Please…');
                  }
                  text('  ');
                  if (s.descroll3 === 2) {
                    text('Ouch! Please… daddy… no more…');
                  }
                  text('  ');
                  if (s.descroll3 === 3) {
                    text('OW! Ah… F…');
                  }
                  text('  ');
                  if (s.descroll3 === 4) {
                    text("Ouch! Please, I've had enough.");
                  }
                  text('  ');
                  if (s.descroll3 === 5) {
                    text("Aww! Please father… I've learned my lesson… (sobbing)");
                  }
                  text('  ');
                  if (s.descroll3 === 6) {
                    text("OUCH! (sobbing) Please, my body can't take this… I'm too fragile…");
                  }
                  text('  ');
                  if (s.descroll3 === 7) {
                    text("Ouch… Please… I've had enough. I'm gonna pass out (sobbing)");
                  }
                  text('  ');
                  if (s.descroll3 === 8) {
                    text('Aww… (sobbing) Why… Why are you doing this?');
                  }
                  text('  ');
                  if (s.descroll3 === 9) {
                    text("Oww! P… Pl… (sobbing) Please… I'm gonna die if you continue with this.");
                  }
                  text('  ');
                  if (s.descroll3 === 10) {
                    text("Please! I'll do anything! ");
                    if (s.promisedoral !== true) {
                      text("I'll blow your penis. Anything! ");
                      s.promisedoral = true;
                    } else {
                      text("I'll be your good little girl!");
                      s.defcount -= 1;
                    }
                  }
                  text('  ');
                } else {
                  text('   ');
                  if (s.descroll3 === 1) {
                    text('OUCH! NOOO!!');
                  }
                  text('  ');
                  if (s.descroll3 === 2) {
                    text('AWW! IT BURNS!');
                  }
                  text('  ');
                  if (s.descroll3 === 3) {
                    text("Oooow! PLEASE! I'm gonna die if you hit me this hard! (sobbing)");
                  }
                  text('  ');
                  if (s.descroll3 === 4) {
                    text("OWWW! NO! I'm… You're gonna kill me!");
                  }
                  text('  ');
                  if (s.descroll3 === 5) {
                    text('OUCH! (Sobbing) Please, not SO HARD! I BEG YOU, MASTER!');
                  }
                  text('  ');
                  if (s.descroll3 === 6) {
                    text("OOW! Please! I'll do anything! ");
                    s.promisedoral = true;
                  }
                  text('  ');
                  if (s.descroll3 === 7) {
                    text('OOW! NO… I BEG YOU! (sobbing)');
                  }
                  text('  ');
                  if (s.descroll3 === 8) {
                    text('OOOUCH! PLEASE. Master… (sobbing) Please…');
                  }
                  text('  ');
                  if (s.descroll3 === 9) {
                    text('AWW! (Panicked sobbing) NO… N… Noo…');
                  }
                  text('  ');
                  if (s.descroll3 >= 10) {
                    text('EEEIIH! P… P… Please… (Sobbing)');
                  }
                  text('  ');
                }
                text('  ');
              }
              text('  ');
            } else {
              text('  ');
              if (s.descroll3 === 1) {
                if (s.landedstrikes <= 9) {
                  text("OUCH! I'm so sorry for disobeying you… (sobbing)…");
                } else {
                  text("Aww! I've learned my lesson! Please, no more…");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('OUCH! Please, ');
                show(s.callname, '$callname');
                text('… ');
                if (s.thrash === true) {
                  text('Please! Not so hard!');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 3) {
                if (s.landedstrikes <= 9) {
                  text('Aw! Aw! Fu…');
                } else {
                  text('Aw! There… I know better now… Pl… Please… ');
                  if (s.thrash === true) {
                    text("You're gonna kill me!");
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('OOW!');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('Ouch… ');
                show(s.callname, '$callname');
                text('… Please. ');
                if (s.thrash === true) {
                  text('Please, not so hard!');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 6) {
                if (s.landedstrikes === 10) {
                  text("Ouu! There… Ten. Ten lashes. I've learned my lesson!");
                } else {
                  text('Ouch! Aww… ');
                  if (s.thrash === true) {
                    text('FUCK!');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 7) {
                if (s.landedstrikes === 10) {
                  text("Ouch! Okay, ten strikes! Please, no more. I'll be a good little girl… I promise…");
                } else {
                  text('Fuu! Oooow…');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 8) {
                text('Ouch! It burns!');
              }
              text(' ');
              if (s.descroll3 >= 9) {
                text('Oww! Not too hard, please…');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 <= 3) {
              text('MMghf…');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Ouhmmmf…');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('OOuughff…');
            }
            text(' ');
            if (s.descroll3 >= 6) {
              text('Vo… Mas… Oummff..');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.whipskill <= 79 && s.endwhip !== true) {
        text(' ');
        if (s.skillroll === 69 || s.skillroll === 1) {
          html('<br><br> Your <strong>Flagellation skill (+1)</strong> has increased!  ');
          s.whipskill += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && s.chance <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll === 1) {
        text('The girl twitches her body violently in response to your strike and screams out loud:');
      }
      text(' ');
      if (s.descroll === 2) {
        text('The girl screams out loud in agony as your ');
        if (s.thrash === true) {
          text('vicious');
        }
        text(' hit stripes her ');
        if (s.body <= 2) {
          text('little');
        }
        text(' ass red. ');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'Your slashing strike makes the girl arch her back in pain. Her ass trembles violently for a few seconds before it returns to its former position.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text("The girl screams out in pain but tries to maintain her focus. She's hoping it'll be over soon.");
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          'The girl screams out loud in agony and closes her eyes shut. A tremor of pain runs through her limbs and she has to gather all her mental strength to endure her predicament.',
        );
      }
      text('\t ');
      if (s.descroll === 6) {
        text('The girl twitches her sweat-covered body in response to your ');
        if (s.thrash === true) {
          text('vicious');
        }
        text(
          ' hit. She breathes heavily in order to control the pain – which has almost overtaken her completely by now.',
        );
      }
      text(' ');
      if (s.descroll === 7) {
        text(
          'The girl delays her reaction and twitches a long second after your strike falls. She’s obviously exhausted from all her lashes and cannot endure much more of this. ',
        );
        if (s.willpower >= 50) {
          html('<br><br>');
          show(s.girlname, '$girlname');
          text(' screams out after a squirt of adrenaline-induced energy suddenly hits her:');
        }
      }
      text(' ');
      if (s.descroll === 8) {
        text(
          'The exhausted girl twitches randomly in one direction as your strike bruises and torments her with yet another thwack.',
        );
      }
      text(' ');
      if (s.descroll <= 4 || s.descroll === 7) {
        html('<br><br>');
        if (s.gagged === false && s.bondage >= 1) {
          text(' ');
          if (s.punok === undefined) {
            text(' ');
            if (s.girlid !== 11) {
              text(' ');
              if (s.girlid === 54) {
                text(' ');
                if (s.descroll3 === 1) {
                  text('Ouch! Take away my sin!');
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text('(Whimpers) Ouch! Receive me, Lord!');
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text('Awww!');
                }
                text(' ');
                if (s.descroll3 === 4) {
                  text('Ouuuf!');
                }
                text(' ');
                if (s.descroll3 === 5) {
                  if (s.traitrel === 5) {
                    text('Ouch! Save me, Lord!');
                  } else {
                    text('(Whimpers) Sorry for abandoning you lord…');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 6) {
                  if (s.traitrel === 5) {
                    text('LORD! Receive me!');
                  } else {
                    text('OUCH!');
                  }
                  text(' ');
                }
                text(' ');
                if (s.descroll3 === 7) {
                  text('Awww! Please… ');
                }
                text(' ');
                if (s.descroll3 === 8) {
                  text('OUCH!');
                }
                text(' ');
                if (s.descroll3 >= 9) {
                  text(' ');
                  if (s.traitrel === 5) {
                    text('Ouch! Christ! Have mercy!');
                  } else {
                    text('OOOW!');
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text('  ');
                if (s.descroll2 <= 2 && s.happiness >= 40 && s.arousal <= 1) {
                  s.happiness -= 1;
                }
                text('  ');
                if (s.descroll2 === 1) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text('Fuuuuck. It hurts! ');
                    if (t.npc.status === 10) {
                      text("I beg you, husband. Don't hit me so hard!");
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
                    if (t.npc.status !== 10) {
                      text('You fucking ');
                      if (s.masterage >= 46) {
                        text('old');
                      }
                      text(' pervert!');
                    } else {
                      text("Please, husband. I've had enough.");
                    }
                    text(' Let me go!');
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
                    text('OOOUCH! ');
                    if (s.thrash === true) {
                      text("You'll tear my skin off!");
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
                    text('OUCH! Fuck! Why are you fucking doing this to me? ');
                    if (t.npc.status === 10) {
                      text('Please, husband! No more!');
                    }
                    text(' ');
                  });
                }
                text(' ');
                if (s.descroll2 === 5) {
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(' <em>Fuuuck! Stop! Fucking stop it! It hurts!</em>');
                }
                text(' ');
              }
              text('  ');
            } else {
              text('  ');
              if (s.endwhip !== true) {
                s.descroll3 = random(1, 10);
              }
              text(' ');
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              el('em', {}, () => {
                text(' ');
                if (s.thrash !== true) {
                  text('  ');
                  if (s.descroll3 === 1) {
                    text('Ouch! F… Fuck…');
                  }
                  text('  ');
                  if (s.descroll3 === 2) {
                    text('Oow! (grinning) Haha… Fucking loser.');
                  }
                  text('  ');
                  if (s.descroll3 === 3) {
                    text('Hmmpf…');
                  }
                  text('  ');
                  if (s.descroll3 === 4) {
                    text('Hmm..! (Laughs)…');
                  }
                  text('  ');
                  if (s.descroll3 === 5) {
                    text('Ow!');
                  }
                  text('  ');
                  if (s.descroll3 === 6) {
                    text('Ai! ');
                    if (s.landedstrikes <= 5) {
                      text('Haha, I barely felt that.');
                    } else {
                      text('Ah… Fuck… (heavy breathing)');
                    }
                  }
                  text('  ');
                  if (s.descroll3 === 7) {
                    text('Ow! Fucking asshole.');
                  }
                  text('  ');
                  if (s.descroll3 === 8) {
                    text(' ');
                    if (s.landedstrikes <= 2) {
                      text('Ow! Haha, is that the best you can do?');
                    } else {
                      text('Ouch! Sh… Fuck…');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.descroll3 === 9) {
                    if (s.landedstrikes <= 2 && s.masterlove <= 59) {
                      text("Hmf! Haha! You're not stronger than my little sister. Asshole…");
                    } else {
                      text('Ow! F…');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (s.descroll3 === 10) {
                    if (s.landedstrikes <= 2 && s.masterlove <= 59) {
                      text("Ow! Haha, you're such a strong and powerful man, aren’t you? Asshole.");
                    } else {
                      text('Ouf! (spit) …You… Can never break me.');
                    }
                    text(' ');
                  }
                  html('  <em> </em>');
                } else {
                  text('  ');
                  el('em', {}, () => {
                    text(' ');
                    if (s.descroll3 === 1) {
                      text('OUCH! (Panicked breathing)');
                    }
                    text('  ');
                    if (s.descroll3 === 2) {
                      text('AW! FUCK! F… F… (Panicked cries)');
                    }
                    text('  ');
                    if (s.descroll3 === 3) {
                      text('OOOOW! FUCK! ARE YOU TRYING TO KILL ME? ');
                      s.pain += 1;
                      text(' ');
                    }
                    text('  ');
                    if (s.descroll3 === 4) {
                      text('OUCH! NO! Please!');
                    }
                    text('  ');
                    if (s.descroll3 === 5) {
                      text("AII! FUCK! Okay, okay, I get it. You're mad at me… Fuck… I'm gonna feel this for weeks…");
                    }
                    text('  ');
                    if (s.descroll3 === 6) {
                      text('OUCH! WHAT THE FUCK! (faint sobbing) ');
                      s.pain += 1;
                      text(' ');
                    }
                    text('  ');
                    if (s.descroll3 === 7) {
                      text('OW! (Panicked breathing)');
                    }
                    text('  ');
                    if (s.descroll3 === 8) {
                      text('AOOW! FUCK YOU…');
                    }
                    text('  ');
                    if (s.descroll3 === 9) {
                      text('Ouch! Fuck! That burns!');
                    }
                    text('  ');
                    if (s.descroll3 === 10) {
                      text('OUCH! Come on… Please… (sobbing)');
                      s.pain += 1;
                      text(' ');
                    }
                    text('  ');
                  });
                  text(' ');
                }
                text('  ');
              });
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 === 1) {
              if (s.landedstrikes <= 9) {
                text('Ouch! Hey! Fuck.. That was too hard!');
              } else {
                text("OUCH! Fuck! It's enough! I've taken enough lashes!");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('OOw! Fuck!');
            }
            text(' ');
            if (s.descroll3 === 3) {
              if (s.landedstrikes === 10) {
                text("OUCH! Okay, that's ten. I'm done!");
              } else {
                text('Ouch! Are you fucking trying to kill me?');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Aww! ');
              if (s.thrash === true) {
                text('Fuck! Are you trying to kill me?');
              }
              text(' Okay, are we done now? Fuuuck….');
            }
            text(' ');
            if (s.descroll3 === 5) {
              if (s.landedstrikes === 10) {
                text("OUCH! Okay. I've had ten lashes. Enough!");
              } else {
                text('OUCH! Come on… Fuck…');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 6) {
              if (s.landedstrikes === 10) {
                text("Craaap! Okay! I'm done. That's ten lashes.");
              } else {
                text('Ouch! Fuck!');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 7) {
              text("Oow! That's too fucking hard. I can feel it on my bones!");
            }
            text(' ');
            if (s.descroll3 === 8) {
              text('OUCH! Please, what the hell… Stop striking me so hard.');
            }
            text(' ');
            if (s.descroll3 >= 9) {
              text('OUCH! Fuck you!');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.gagged === true && s.bondage >= 1) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>MMmh…</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Nnnn…. Pl……</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ummmpf….. Nnnnn!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ahhhh…. Mmm… N….Nnnn!</em>');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmmh… N… Pl… m…. Nooou!</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.whipskill <= 79 && s.endwhip !== true) {
        text(' ');
        if (s.skillroll === 69 || s.skillroll === 1) {
          html('<br><br> Your <strong>Flagellation skill (+1)</strong> has increased!  ');
          s.whipskill += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      t.raanaRealCorrGuard109_11 = !setup.raanaLaraPendingV1699(t.npc) || (s.chance >= 1 && s.likesadist <= 39);
      html('<br>');
      if (s.descroll === 1) {
        text('You place your agonizing thrash with such skill that the soaring pain infuses ');
        show(s.girlname, '$girlname');
        text(
          ' with a strong, churning arousal. She remains stiff, but it’s obvious that she just became overrun by shameful feelings of lust.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text('A perfectly placed strike, not far from ');
        show(s.girlnames, '$girlnames');
        text(
          ' perineum, causes a sensual, ecstatic arousal that runs through her entire body. The girl shivers from excitement and sticks her ass out a little bit more to invite another strike. ',
        );
        if (s.endwhip !== true) {
          s.arousal += 1;
        }
      }
      text(' ');
      if (s.descroll === 3) {
        text('The agonizing thrash creates a deep sensual pain as it rocks the girl’s ass, catapulting ');
        show(s.girlname, '$girlname');
        text(
          ' straight into bondage ecstasy for a few seconds. Tremors of aroused delight run through her in waves for several seconds before the feeling dissipates. ',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'Your strike summons an intimate, shameful arousal that rocks the girl for a few seconds. A moan of lustful curiosity further reveals her excitement. ',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('Tremors of shameful excitement runs through the girl after your strike thrashes her ass.');
      }
      text(' ');
      if (s.descroll === 6) {
        text(
          'You execute your strike with such perfection that it cannot cause anything else than sexual excitement. ',
        );
      }
      text(' ');
      if (s.descroll === 7) {
        text(
          'Your strike causes the girl’s sweaty ass to tremble from aroused delight. She lets out an exhausting moan of lust and sexual pleasure.',
        );
      }
      text(' ');
      if (s.descroll === 8) {
        text(
          "Your skillfully placed strike, one of many strikes that she's had to take during this session, summons a primal excitement inside the girl, who trembles intensely in response to the pain. ",
        );
      }
      text(' ');
      if (s.gagged !== true) {
        text(' ');
        if (s.girlid === 54 && t.ran <= 2) {
          html('<br><br><strong>Rhea:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll === 1) {
              text('Ouch! Yes… ');
              if (s.traitrel === 5) {
                text('Lord, show mercy. Receive my sinful flesh!');
              } else {
                text('Forgive me lord for abandoning you…');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 2) {
              text('Ooow! ');
              if (s.traitrel === 5) {
                text('Lord, receive me!');
              } else {
                text('Forgive me, Lord…');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 3) {
              text('OOouf! ');
              if (s.traitrel === 5) {
                text("Strike me again, I shall receive the Lord's rod!");
              } else {
                text('Again! I deserve it!');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll === 4) {
              text('Ouch! Thank you, brother ');
              show(s.pcFirstName, '$pcFirstName');
              text('.');
            }
            text(' ');
            if (s.descroll === 5) {
              text('(Whimpers) OOow… Yes…');
            }
            text(' ');
            if (s.descroll === 6) {
              text('(Faint prayers)');
            }
            text(' ');
            if (s.descroll === 7) {
              text("Oooooow! Again, I'll really stick my butt for the next strike, brother ");
              show(s.pcFirstName, '$pcFirstName');
              text('.');
            }
            text(' ');
            if (s.descroll === 8) {
              text('OUCH! Punish me!');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.endwhip !== true) {
        text(' ');
        s.arousal += 1;
        text(' ');
        if (s.mctraitrope >= 100) {
          s.arousal += 1;
        }
        text(' ');
        if (s.descroll === 8) {
          if (t.raanaRealCorrGuard109_11) {
            s.likesadist += 1;
          }
        }
        text(' ');
        if (s.skillroll <= 3 || s.skillroll === 69) {
          if (t.raanaRealCorrGuard109_11) {
            s.likesadist += 1;
          }
        }
        text(' ');
      }
      text(' ');
      if (s.whipskill <= 119 && s.endwhip !== true) {
        text(' ');
        if (s.skillroll === 69 || s.skillroll === 55 || s.skillroll === 1) {
          html('<br><br> Your <strong>Flagellation skill (+1)</strong> has increased! ');
          s.whipskill += 1;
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
        text('The girl absorbs the intense pain from your strike and transforms it into sexual ecstasy. ');
      }
      text(' ');
      if (s.descroll === 2) {
        text('The girl bends her entire body in lust, while still sticking her ass out. ');
      }
      text(' ');
      if (s.descroll === 3) {
        text('The girl twitches from both pain and sexual pleasure when your strike thrashes her ass.');
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'The girl screams out loud when your strike lands on her ass. She’s not moving her hips a bit, however, despite the intense pain.',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('The girl scream out loud in response to your agonizing strike.');
      }
      text(' ');
      if (s.descroll === 6) {
        text('The sweaty girl takes yet another lash but continues to stick her reddish ass out like the obedient ');
        if (t.npc.status <= 2) {
          text('slave');
        } else {
          text('girl');
        }
        text(' she is.');
      }
      text(' ');
      if (s.descroll === 7) {
        text(
          'With dreamy moans, ignited by yet another strike from you, the girl tells you she’s still overflowing in ecstasy. Her body is not far from giving up – glistening from sweat and trembling intensely due to her extended punishment.',
        );
      }
      text(' ');
      if (s.descroll === 8) {
        text(
          'The girl jerks randomly from side to side as your strike bruises her ass once again. She’s almost unconscious but you can still notice aroused shivers and lustful moans coming from her. ',
        );
      }
      text(' ');
      if (s.endwhip !== true) {
        text(' ');
        s.arousal += 1;
        text(' ');
        if (s.chance >= 1) {
          s.arousal += 1;
          if (s.mctraitrope >= 100) {
            s.arousal += 1;
          }
        }
        text(' ');
        if (s.chance <= -10 && (s.descroll === 4 || s.descroll === 6)) {
          s.arousal -= 1;
          t.badsay = true;
        }
        text(' ');
        if (s.descroll === 8 && s.masterlove <= 89) {
          s.masterlove += 1;
        }
        text(' ');
      }
      text(' ');
      if (t.badsay === true && s.gagged !== true) {
        html('<br><br>');
        t.rand = random(1, 8);
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.rand === 1) {
            text('OUCH! Too hard, ');
            show(t.callyou, '_callyou');
            text('! ');
            if (s.happiness >= 50) {
              s.happiness -= 1;
            }
            text(' ');
          }
          text(' ');
          if (t.rand === 2) {
            text('OOOW! Not too hard, please. ');
            if (s.happiness >= 50) {
              s.happiness -= 1;
            }
            text(' ');
          }
          text(' ');
          if (t.rand === 3) {
            if (s.arousal <= 2) {
              text('Almost enough…! Take it easy, ');
              show(t.callyou, '_callyou');
              text('!');
            } else {
              text('Ouch! Not like that.');
            }
          }
          text(' ');
          if (t.rand === 4) {
            text('(Painful cry) Fuuuuck! ');
            if (s.happiness >= 50) {
              s.happiness -= 1;
            }
            text(' ');
          }
          text(' ');
          if (t.rand === 5) {
            text('Ooow!');
          }
          text(' ');
          if (t.rand === 6) {
            text('Ouch! Easy! Please!');
          }
          text(' ');
          if (t.rand === 7) {
            text('Please, ');
            show(t.callyou, '_callyou');
            text(", don't hit me too hard!");
          }
          text(' ');
          if (t.rand === 8) {
            text('OUCH! That hurt!');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.descroll === 2 || s.descroll === 3 || s.descroll === 5) {
        html('<br><br>');
        if (s.gagged === false) {
          text(' ');
          if (s.girlid === 54) {
            text(' ');
            if (s.descroll3 === 1) {
              text('Ouch! Yes! Again, brother ');
              show(s.pcFirstName, '$pcFirstName');
              text('!');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("(Shivering voice) Again. Don't stop! Cleanse me from sin!");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('OUCH! Receive my sin, oh Lord!');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('(Smiles) Again!');
            }
            text(' ');
            if (s.descroll3 === 5) {
              if (s.traitrel === 5) {
                text('Yes! In the name of the Lord! Harder!');
              } else {
                text('OUCH! Again!');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 6) {
              if (s.traitrel === 5) {
                text('Ouch! Mmm… Receive my sinful flesh, Lord…');
              } else {
                text('OOW! Mmmh…');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 7) {
              text('MMphf!');
            }
            text(' ');
            if (s.descroll3 === 8) {
              text('Aww! Again, brother!');
            }
            text(' ');
            if (s.descroll3 >= 9) {
              text(' ');
              if (s.traitrel === 5) {
                text('YES! Lord, accept my penance!');
              } else {
                text('OOOW!');
              }
              text(' ');
            }
            text(' ');
          } else {
            text('  ');
            if (s.descroll2 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Yeeeees! Again!</em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Oh whip me again! I’ve been so naughty!</em>');
            }
            text(' ');
            if (s.descroll2 === 3) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>OOOUCH!</em>');
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Aahhh!!! Fuck!</em>');
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Ooooch! Yes, yes!</em>');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.gagged === true) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>MMm!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ghhh… Ghhnnn….</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ummmpf….. Nnnnn!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ahhhh…. Mmm… N….Nnnn!</em>');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmm! GGhh…!</em>');
          }
          html('<br><br><strong>Voice inaudible due to gag!</strong>  ');
        }
        text(' ');
      }
      text(' ');
      if (s.whipskill <= 119 && s.endwhip !== true) {
        text(' ');
        if (s.skillroll === 69 || s.skillroll === 1) {
          html('<br><br> Your <strong>Flagellation skill (+1)</strong> has increased! ');
          s.whipskill += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.whippingass === 2) {
    text(' ');
    if (s.endwhip !== true) {
      text(' ');
      s.descroll = random(1, 5);
      text(' ');
      if (s.whipmarks >= 9) {
        s.descroll += 3;
      }
      text(' ');
    }
    text(' ');
    if (s.willpower <= 0 && s.chance <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll === 1) {
        text('The girl screams out in pain as your belt lands over her buttocks.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('The girl jerks her body in agony as your belt thrashes her ass.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('The girl cries out in pain!');
      }
      text(' ');
      if (s.descroll === 4) {
        text('Your belt causes the girl to moan out in agony.');
      }
      text(' ');
      if (s.descroll === 5) {
        text('The girl ');
        if (s.ballgag === true) {
          text('bites down on her gag');
        } else {
          text('closes her eyes and moans out loud');
        }
        text(' in an attempt to alleviate the pain from your lashing belt.');
      }
      text(' ');
      if (s.descroll === 6) {
        text(
          'The girl reacts with a sweaty agonizing jerk a second after you land your belt. Your punishment is taking its toll on ',
        );
        show(s.girlname, '$girlname');
        text('. ');
      }
      text(' ');
      if (s.descroll === 7) {
        text('The girl’s agonized body twitches violently as yet another strike overwhelms her with pain. ');
        if (s.girlid === 1 && s.skillroll === 69) {
          text('What a nightmare poor, little ');
          show(s.girlnames, '$girlnames');
          text(' ended up in.');
        }
      }
      text(' ');
      if (s.descroll === 8) {
        text('The girl, obviously fatigued by your many strikes, moans silently as your belt lands over her butt.');
      }
      text(' ');
      if (s.descroll2 <= 2) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.gagged === false) {
            text(' ');
            if (s.descroll3 === 1) {
              text('Oow…. Thank… you…');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('Ouuch! Thank you for spanking your slave ');
              show(s.callname, '$callname');
              text('… (Sobbing)');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('Ooooch… Thank you, ');
              show(s.callname, '$callname');
              text('!');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Awww…. Ahh… Fuck… I love your belt, ');
              show(s.callname, '$callname');
              text('…');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('Aiii… Your slave promises to be good…');
            }
            text(' ');
            if (s.descroll3 === 6) {
              text("Oow! I swear I'll be good… I swear…");
            }
            text(' ');
            if (s.descroll3 === 7) {
              text('Aaahhh! Thank you so much master!');
            }
            text(' ');
            if (s.descroll3 === 8) {
              text('Ooouch! Thank you for punishing me!');
            }
            text(' ');
            if (s.descroll3 >= 9) {
              text('Awww…. Shi…. MMpph…');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 <= 3) {
              text('MMmh… Mmhf…');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('OOuuufhh… Mmhf…');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('Fooo… M…');
            }
            text(' ');
            if (s.descroll3 >= 6) {
              text('Ooow… Mmpf…');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.whipskill <= 79 && s.endwhip !== true) {
        text(' ');
        if (s.skillroll === 69 || s.skillroll === 1) {
          html('<br><br> Your <strong>Flagellation skill (+1)</strong> has increased!  ');
          s.whipskill += 1;
          text(' ');
        }
        text(' ');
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
      if (s.descroll === 1) {
        text('The girl twitches in agony as your belt lashes her butt. ');
      }
      text(' ');
      if (s.descroll === 2) {
        text('The girl bends her ass forward and screams out loud in response to your strike.');
      }
      text(' ');
      if (s.descroll === 3) {
        text('The girl wiggles her ass in a panicked response to the pain.');
      }
      text(' ');
      if (s.descroll === 4) {
        text('The girl screams out loud in agony. Her ');
        if (s.body <= 2) {
          text('little');
        }
        text(
          ' ass shivers violently in response to the pain and you overhear some faint, pleading sobs as she tries to focus again.',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('Your strike causes the girl to cry out in pain.');
      }
      text(' ');
      if (s.descroll === 6) {
        text('The girl twitches and moves her shivering ass from side to side in response to the agonizing pain.');
      }
      text(' ');
      if (s.descroll === 7) {
        text(
          "The girl pants silently and twitches in pain. She’s exhausted from all the lashes you've unleashed on her. ",
        );
      }
      text(' ');
      if (s.descroll === 8) {
        text('The girl takes your strike without any noticeable reaction. Her body is severely exhausted.');
      }
      text(' ');
      if (s.descroll2 <= 2) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.gagged === false) {
            text(' ');
            if (
              s.avatars >= 2 &&
              s.avIn_busy === 0 &&
              s.avIn_likesadist <= 39 &&
              s.avIn_avatarunc !== true &&
              t.ran === 1 &&
              s.avIn_afraid <= 9 &&
              s.avIn_traitjaded <= 49
            ) {
              s.avIn_afraid += 1;
            }
            text(' ');
            if (s.punok === undefined) {
              text(' ');
              if (s.descroll3 === 1) {
                text('Ouch! Please… No more!');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text('I understand! Please, no more, I beg you!');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text('Ooouch! Please…. I promise to be good…');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Nooo… Please…');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text(' ');
                if (s.willpower >= 30) {
                  text('Fuck! Ass… Stop it! Ooouch…');
                } else {
                  text('Ouch! Please ');
                  show(s.callname, '$callname');
                  text(', no more… ');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 6) {
                if (s.willpower >= 30) {
                  text("Noo! Stop it! I've had enough.");
                } else {
                  text('Ouch! Please, no more… ');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 7) {
                if (s.willpower >= 30) {
                  text('Aiiih… No more! Stop it!');
                } else {
                  text("Oww… Please, I've learned my lesson! I'll do good. Don’t hit me again, please ");
                  show(s.callname, '$callname');
                  text('.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 8) {
                text('Please ');
                show(s.callname, '$callname');
                text(', I beg you! No more!');
              }
              text(' ');
              if (s.descroll3 >= 9) {
                text('AAuuwh… Please not again!');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll3 === 1) {
                text("OUCH! Okay, okay… I'll do better now. I promise.");
              }
              text(' ');
              if (s.descroll3 === 2) {
                if (s.landedstrikes === 10) {
                  text("Awww! There… I think that's close to ten. I get it… Please… No more.");
                } else {
                  text("Ouch! I get it! Please, I've learned my lesson!");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text("OOww! Fuck… My ass… I'm so sorry. I'll do better.");
              }
              text(' ');
              if (s.descroll3 === 4) {
                if (s.landedstrikes === 10) {
                  text("Aw! Aw! I think that's ten. Are we done? Please say we're done…");
                } else {
                  text('Fu…. Ouch!');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('Ouch! Please…');
              }
              text(' ');
              if (s.descroll3 === 6) {
                text('Shit… Ooow!');
              }
              text(' ');
              if (s.descroll3 === 7) {
                if (s.landedstrikes === 15) {
                  text("Oouch! Okay, that's fifteen. Please… Please… Sir… I've learned my lesson.");
                } else {
                  text('No! Ouch! Fuck…');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 8) {
                if (s.landedstrikes === 50) {
                  text("Awww… (Tired sigh)… That's… 50… I… I've learned my… lesson… Please…");
                } else {
                  text('Ouch! Fuck… Please… No more.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 >= 9) {
                if (s.landedstrikes === 75) {
                  text(
                    "Ow… Aiie… Please… That's over 75 lashes… I'm almost unc… Please… I'll be a good, good girl (sobbing)…",
                  );
                } else {
                  text("OUH! Okay, that's enough! Please…");
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll3 <= 3) {
              text('MMghf…');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Ouhmmmf…');
            }
            text(' ');
            if (s.descroll3 === 5) {
              text('OOuughff…');
            }
            text(' ');
            if (s.descroll3 >= 6) {
              text('Vo… Mas… Oummff..');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.whipskill <= 79 && s.endwhip !== true) {
        text(' ');
        if (s.skillroll === 69 || s.skillroll === 1) {
          html('<br><br> Your <strong>Flagellation skill (+1)</strong> has increased!  ');
          s.whipskill += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && s.chance <= 0 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      if (s.descroll === 1) {
        text('The girl twitches her body violently in response to your strike and screams out loud:');
      }
      text(' ');
      if (s.descroll === 2) {
        text('The girl screams out loud in agony as your hit stripes her ');
        if (s.body <= 2) {
          text('little');
        }
        text(' ass red. ');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'Your slashing belt makes the girl arch her back in pain. Her ass trembles violently for a few seconds before it returns to its former position.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text('The girl screams out in pain but tries to maintain her focus. ');
      }
      text(' ');
      if (s.descroll === 5) {
        text(
          'The girl screams out loud in agony and closes her eyes shut. A tremor of pain runs through her limbs and she has to gather all her mental strength to endure her predicament.',
        );
      }
      text('\t ');
      if (s.descroll === 6) {
        text(
          'The girl twitches her sweat-covered body in response to your hit. She breathes heavily in order to control the pain – which has almost overtaken her completely by now.',
        );
      }
      text(' ');
      if (s.descroll === 7) {
        text(
          'The girl delays her reaction and twitches a long second after your strike falls. She’s obviously exhausted from all her lashes and cannot endure much more of this. ',
        );
        if (s.willpower >= 50) {
          html('<br><br>');
          show(s.girlname, '$girlname');
          text(' screams out after a squirt of adrenaline-induced energy suddenly hits her:');
        }
      }
      text(' ');
      if (s.descroll === 8) {
        text(
          'The exhausted girl twitches randomly in one direction as your strike bruises and torments her with yet another thwack.',
        );
      }
      text(' ');
      if (s.descroll === 1 || s.descroll === 2 || s.descroll === 7) {
        html('<br><br>');
        if (s.gagged === false && s.bondage >= 1) {
          text(' ');
          if (
            s.avatars >= 2 &&
            s.avIn_busy === 0 &&
            s.avIn_likesadist <= 39 &&
            s.avIn_avatarunc !== true &&
            t.ran === 1 &&
            s.avIn_afraid <= 9
          ) {
            s.avIn_afraid += 1;
          }
          text(' ');
          if (s.punok === undefined) {
            text(' ');
            if (s.descroll2 === 1) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Fuuuuck! That fuuucking hurt! </em>');
            }
            text(' ');
            if (s.descroll2 === 2) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text('You fucking ');
                if (s.masterage >= 46) {
                  text('old');
                }
                text(' pervert! Let me go!');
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
                text('OOOUCH! ');
                if (s.masterlove <= 59) {
                  text('You asshole!');
                }
              });
            }
            text(' ');
            if (s.descroll2 === 4) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>OUCH! Fuck! Why are you fucking doing this to me?</em>');
            }
            text(' ');
            if (s.descroll2 === 5) {
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              html(' <em>Fuuuck! Stop! Fucking stop it! It hurts!</em>');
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
              text(' ');
              if (s.descroll3 === 1) {
                text(' ');
                if (s.landedstrikes === 10) {
                  text("Ouch! Fuck! That's it. Ten. Right? Enough! I've learned my fucking lesson, okay?");
                } else {
                  text('Aww! Shit… Fuck…');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 2) {
                if (s.landedstrikes === 50) {
                  text("Awww…. Pl… That's… 50 lashes… Please… No more… I'll be a good fucking girl…");
                } else {
                  text('Ouch! Fuuck…');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 3) {
                if (s.landedstrikes === 10) {
                  text("Aww! Ten! That's ten. Enough. Let me go!");
                } else {
                  text('Ouch! Okay, okay, that one fucking hurt… Are you done?');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text('Ouch! Moonshit…');
              }
              text(' ');
              if (s.descroll3 === 5) {
                text('OUCH!');
              }
              text(' ');
              if (s.descroll3 === 6) {
                if (s.landedstrikes === 10) {
                  text('OUCH! Okay, ');
                  if (s.masterlove <= 49) {
                    text('asshole');
                  } else {
                    text('man');
                  }
                  text("! That's ten! Enough! Please, come on!");
                } else {
                  text("Ouch! Seriously! That's too hard!");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 7) {
                if (s.landedstrikes === 10) {
                  text("Aww… Fuuuuck… There! Enough! I've had ten lashes. Let me go! ");
                } else {
                  text("OUCH! Fuck… I've had enough… That was way too fucking hard.");
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 8) {
                text('OUCH! Seriously! Not too hard!');
              }
              text(' ');
              if (s.descroll3 >= 9) {
                text('FUUCK! OUCH!');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.gagged === true && s.bondage >= 1) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>MMmh…</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Nnnn…. Pl……</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ummmpf….. Nnnnn!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ahhhh…. Mmm… N….Nnnn!</em>');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmmh… N… Pl… m…. Nooou!</em>');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.whipskill <= 79 && s.endwhip !== true) {
        text(' ');
        if (s.skillroll === 69 || s.skillroll === 1) {
          html('<br><br> Your <strong>Flagellation skill (+1)</strong> has increased!  ');
          s.whipskill += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      t.raanaRealCorrGuard109_12 = !setup.raanaLaraPendingV1699(t.npc) || (s.chance >= 1 && s.likesadist <= 39);
      html('<br>');
      if (s.descroll === 1) {
        text('You place your agonizing thrash with such skill that the soaring pain infuses ');
        show(s.girlname, '$girlname');
        text(
          ' with a strong, churning arousal. She remains stiff, but it’s obvious that she just became overrun by shameful feelings of lust.',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text('A perfectly placed strike, not far from ');
        show(s.girlnames, '$girlnames');
        text(
          ' perineum, causes a sensual, ecstatic arousal that runs through her entire body. The girl shivers from excitement and sticks her ass out a little bit more to invite another strike. ',
        );
        s.arousal += 1;
        if (s.mctraitrope >= 100 && s.endwhip !== true) {
          s.arousal += 1;
        }
      }
      text(' ');
      if (s.descroll === 3) {
        text('Your belt creates a deep sensual pain as it rocks the girl’s ass, catapulting ');
        show(s.girlname, '$girlname');
        text(
          ' straight into bondage ecstasy for a few seconds. Tremors of aroused delight run through her in waves for several seconds before the feeling dissipates. ',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'Your strike summons an intimate, shameful arousal that rocks the girl for a few seconds. A moan of lustful curiosity further reveals her excitement. ',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('Tremors of shameful excitement runs through the girl after your strike thrashes her ass.');
      }
      text(' ');
      if (s.descroll === 6) {
        text(
          'You execute your strike with such perfection that it cannot cause anything else than sexual excitement. ',
        );
      }
      text(' ');
      if (s.descroll === 7) {
        text(
          'Your belt causes the girl’s sweaty ass to tremble from aroused delight. She lets out an exhausting moan of lust and sexual pleasure.',
        );
      }
      text(' ');
      if (s.descroll === 8) {
        text(
          "Your skillfully placed strike, one of many strikes that she's had to take during this session, summons a primal excitement inside the girl, who trembles intensely in response to the pain. ",
        );
      }
      text(' ');
      if (s.endwhip !== true) {
        text(' ');
        s.arousal += 1;
        text(' ');
        if (s.descroll === 8 && s.pain <= 9) {
          if (t.raanaRealCorrGuard109_12) {
            s.likesadist += 1;
          }
        }
        text(' ');
        if (s.skillroll <= 3 || s.skillroll === 69) {
          if (t.raanaRealCorrGuard109_12) {
            s.likesadist += 1;
          }
        }
        text(' ');
      }
      text(' ');
      if (s.whipskill <= 119 && s.endwhip !== true) {
        text(' ');
        if (s.skillroll === 69 || s.skillroll === 1) {
          html('<br><br> Your <strong>Flagellation skill (+1)</strong> has increased! ');
          s.whipskill += 1;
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
        text('The girl absorbs the intense pain from your strike and transforms it into sexual ecstasy. ');
      }
      text(' ');
      if (s.descroll === 2) {
        text('The girl bends her entire body in lust, while still sticking her ass out. ');
      }
      text(' ');
      if (s.descroll === 3) {
        text('The girl twitches from both pain and sexual pleasure when your strike thrashes her ass.');
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'The girl screams out loud when your strike lands on her ass. She’s not moving her hips a bit, however, despite the intense pain.',
        );
      }
      text(' ');
      if (s.descroll === 5) {
        text('The girl scream out loud in response to your agonizing strike.');
      }
      text(' ');
      if (s.descroll === 6) {
        text(
          'The sweaty girl takes yet another thrash, but continues to stick her reddish ass out like the obedient slave she is.',
        );
      }
      text(' ');
      if (s.descroll === 7) {
        text(
          'With dreamy moans, ignited by yet another strike from you, the girl tells you she’s still overflowing in ecstasy. Her body is not far from giving up – glistening from sweat and trembling intensely due to her extended punishment.',
        );
      }
      text(' ');
      if (s.descroll === 8) {
        text(
          'The girl jerks randomly from side to side as your strike bruises her ass once again. She’s almost unconscious but you can still notice aroused shivers and lustful moans coming from her. ',
        );
      }
      text(' ');
      if (s.endwhip !== true) {
        text(' ');
        s.arousal += 1;
        text(' ');
        if (s.chance >= 1) {
          s.arousal += 1;
          if (s.mctraitrope >= 100) {
            s.arousal += 1;
          }
        }
        text(' ');
        if (s.descroll === 8 && s.masterlove <= 89) {
          s.masterlove += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 2 || s.descroll === 3 || s.descroll === 5) {
        html('<br><br>');
        if (s.gagged === false) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Yeeeees! Again!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Oh whip me again! I’ve been so naughty!</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>OOOUCH!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Aahhh!!! Fuck!</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ooooch! Yes, yes!</em>');
          }
          text(' ');
        }
        text(' ');
        if (s.gagged === true) {
          text(' ');
          if (s.descroll2 === 1) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>MMm!</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ghhh… Ghhnnn….</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ummmpf….. Nnnnn!</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Ahhhh…. Mmm… N….Nnnn!</em>');
          }
          text(' ');
          if (s.descroll2 >= 5) {
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            html(' <em>Mmm! GGhh…!</em>');
          }
          html('<br><br><strong>Voice inaudible due to gag!</strong>  ');
        }
        text(' ');
        if (s.whipskill <= 79 && s.endwhip !== true) {
          text(' ');
          if (s.skillroll === 69 || s.skillroll === 1) {
            html('<br><br> Your <strong>Flagellation skill (+1)</strong> has increased!  ');
            s.whipskill += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  delete t.bondorg;
  text(' ');
  if (s.whippingass === 1 || s.whippingass === 2) {
    text(' ');
    if (s.endwhip === true) {
      text(' ');
      t.whiporg = true;
      text(' ');
      include('OrgEngine');
      text(' ');
    }
    text(' ');
    t.stamran = random(1, 100);
    text(' ');
    if (s.maxstamina <= 29) {
      t.stamran -= 1;
    }
    text(' ');
    if (s.maxstamina >= 70) {
      t.stamran += 1;
    }
    text(' ');
    if (t.stamran <= 2 && s.maxstamina <= 99 && s.endwhip !== true && s.landedstrikes >= 8) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>STAMINA (+1)</strong> has increased! ');
      s.maxstamina += 1;
      text(' ');
    }
    text('  ');
    t.willran = random(1, 100);
    text(' ');
    if (t.npc.traitun >= 75) {
      t.willran += 2;
    }
    text(' ');
    if (t.npc.traitsub >= 50) {
      t.willran -= 2;
    }
    text(' ');
    if (s.diff <= 1) {
      t.willran -= 2;
    }
    text(' ');
    if (s.thrash === true) {
      t.willran -= 5;
    }
    text(' ');
    if (t.willran <= 5 && s.willpower >= -14 && s.endwhip === true) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>WILLPOWER (-1)</strong> has decreased! ');
      s.willpower -= 1;
      text(' ');
    }
    text(' ');
    if (s.punok >= 1 && s.defcount >= 1 && t.ran === 1 && s.afraid <= 12) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Fear (+1)</strong> has increased! ');
      s.afraid += 1;
      text(' ');
      t.stopey = true;
      text(' ');
    }
    text(' ');
    if (t.stopey !== true && t.ranny <= 10 && s.afraid <= 20) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Fear (+1)</strong> has increased! ');
      s.afraid += 1;
      text(' ');
    }
    text(' ');
  }
}
