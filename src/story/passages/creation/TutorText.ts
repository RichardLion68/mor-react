// Migrated from Twine passage "TutorText" (tags: nobr).
import { el, html, include, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'TutorText', tags: ['nobr'] };

export default function p_TutorText() {
  t.temp = 0;
  include('DiceRolls');
  text(' ');
  if (s.action7 === false) {
    s.descroll = random(1, 4);
  }
  text(' ');
  s.descroll2 = random(1, 4);
  text(' ');
  s.descroll3 = random(1, 4);
  text(' ');
  s.descroll4 = random(1, 3);
  text(' ');
  s.chance = 0;
  text(' ');
  if (s.action === 1) {
    text(' ');
    if (s.badfesterlesson === undefined) {
      text(' ');
      s.badfesterlesson = 0;
      text(' ');
    }
    text(' ');
    if (s.action7 === true) {
      text(' ');
      if (s.action5 === true) {
        text(' ');
        if (t.npc.likesadist <= 39) {
          text(' ');
          s.badfesterlesson += 1;
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        delete s.badfesterlesson;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.badfesterlesson >= 10) {
    text(' ');
    s.badfester += 5;
    text(' ');
    delete s.badfesterlesson;
    text(' ');
  }
  text(' ');
  if (s.traitperf >= 90) {
    s.chance -= 20;
  }
  text(' ');
  if (s.action2 === true) {
    text(' ');
    if (s.event === 1) {
      text(' ');
      s.chance += s.aca;
      text(' ');
      s.chance -= s.av_aca;
      text('  ');
    }
    text(' ');
    if (s.event === 2) {
      text(' ');
      s.chance += s.medicine;
      text(' ');
      s.chance -= s.av_med;
      text('  ');
    }
    text(' ');
    if (s.event === 3) {
      text(' ');
      s.chance += s.tech;
      text(' ');
      s.chance -= s.av_tech;
      text('  ');
    }
    text(' ');
    if (s.event === 4) {
      text(' ');
      s.chance += 40;
      text(' ');
      s.chance -= s.av_domestic;
      text('  ');
    }
    text(' ');
    if (s.event === 5) {
      text(' ');
      s.chance += s.masterdex;
      text(' ');
      s.chance -= s.av_acro;
      text('  ');
    }
    text(' ');
    if (s.event === 6) {
      text(' ');
      s.chance += 40;
      text(' ');
      s.chance -= s.av_dancing;
      text('  ');
    }
    text(' ');
    if (s.event === 7) {
      text(' ');
      s.chance += s.masteradmin;
      text(' ');
      s.chance -= t.npc.admin;
      text(' ');
      if (s.back_bus >= 3) {
        s.chance += 20;
      }
      text('  ');
    }
    text(' ');
    s.chance += t.focusgive;
    text(' ');
    if (s.afraid >= 6) {
      s.chance += 10;
    }
    text(' ');
    if (s.action5 === true && s.action7 === true) {
      text(' ');
      if (s.likesadist >= 40) {
        s.arousal += 2;
        s.masterlove += 1;
        s.happiness += 1;
      }
      text(' ');
    }
    text(' ');
    if (s.action7 === true && s.edunaked === true && s.likesadist <= 34) {
      text(' ');
      s.humiliation += 3;
      text(' ');
    }
    text(' ');
    if (s.event === 5 && s.action5 === true) {
      text(' ');
      s.chance += 10;
      text(' ');
    }
    text(' ');
    if (s.girlid === 3 && s.masterlove >= 10 && s.happiness >= 10) {
      s.chance += 18;
    }
    text(' ');
    if (s.sl_starving === true) {
      s.chance -= 15;
    }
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
    text('  ');
    if (s.skillroll <= 5) {
      text(' ');
      s.chance += 30;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.action7 === true && s.event >= 1 && s.event <= 8) {
    text(' ');
    if (s.event === 1) {
      t.raanaTutorKeyV1564 = 'aca';
      t.raanaTutorValueV1564 = s.av_aca;
      t.raanaTutorCapV1564 = 130;
    }
    text(' ');
    if (s.event === 2) {
      t.raanaTutorKeyV1564 = 'med';
      t.raanaTutorValueV1564 = s.av_med;
      t.raanaTutorCapV1564 = 130;
    }
    text(' ');
    if (s.event === 3) {
      t.raanaTutorKeyV1564 = 'tech';
      t.raanaTutorValueV1564 = s.av_tech;
      t.raanaTutorCapV1564 = 130;
    }
    text(' ');
    if (s.event === 4) {
      t.raanaTutorKeyV1564 = 'domestic';
      t.raanaTutorValueV1564 = s.av_domestic;
      t.raanaTutorCapV1564 = 130;
    }
    text(' ');
    if (s.event === 5) {
      t.raanaTutorKeyV1564 = 'acro';
      t.raanaTutorValueV1564 = s.av_acro;
      t.raanaTutorCapV1564 = 130;
    }
    text(' ');
    if (s.event === 6) {
      t.raanaTutorKeyV1564 = 'dancing';
      t.raanaTutorValueV1564 = s.av_dancing;
      t.raanaTutorCapV1564 = 130;
    }
    text(' ');
    if (s.event === 7) {
      t.raanaTutorKeyV1564 = 'admin';
      t.raanaTutorValueV1564 = t.npc.admin;
      t.raanaTutorCapV1564 = 130;
    }
    text(' ');
    if (s.event === 8) {
      t.raanaTutorKeyV1564 = 'occult';
      t.raanaTutorValueV1564 = t.npc.occult;
      t.raanaTutorCapV1564 = 100;
    }
    text(' ');
    t.raanaTutorBeforeV1564 = t.raanaTutorValueV1564;
    text(' ');
    t.raanaTutorAttemptV1564 = setup.raanaInheritedTrainingAttemptV1564(
      t.npc,
      t.raanaTutorKeyV1564,
      t.raanaTutorValueV1564,
      t.raanaTutorCapV1564,
      s.chance >= 1,
      'mc',
    );
    text(' ');
    if (t.raanaTutorAttemptV1564.success === true) {
      s.chance = 1;
    } else {
      s.chance = 0;
    }
    text(' ');
  }
  text(' ');
  if (s.action1 === true && s.action1b === false) {
    text(' You prepare ');
    if (s.event === 1) {
      text('an academically focused homeschooling class for ');
      show(s.girlname, '$girlname');
      text(', and arrange a bench with the necessary materials for ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('him');
      }
      text(" to take notes and read up on today's subjects. ");
      t.acadisc = true;
      text(' ');
    }
    text(' ');
    if (s.event === 2) {
      text('to let ');
      show(s.girlname, '$girlname');
      text(' study the art of medicine under your guidance and arrange a bench with the necessary writing materials.');
    }
    text(' ');
    if (s.event === 3) {
      show(s.girlname, '$girlname');
      text(
        ' for a lecture in scientific subjects and arrange a bench in one of your rooms, organized with all necessary reading and writing materials to make the most out of the following hours.',
      );
    }
    text(' ');
    if (s.event === 4) {
      text('to teach ');
      show(s.girlname, '$girlname');
      text(" a thing or two about taking care of a master's household.");
    }
    text(' ');
    if (s.event === 5) {
      text('to let ');
      show(s.girlname, '$girlname');
      text(' execute an acrobatics session under your supervision, aiming to improve ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' plasticity and general dexterity. ');
      t.beltgone = true;
    }
    text(' ');
    if (s.event === 6) {
      text('to let ');
      show(s.girlname, '$girlname');
      text(' show you what ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' can do with ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      text(' dancing skills. ');
      t.beltgone = true;
    }
    text(' ');
    if (s.event === 7) {
      text('a course on Administration, hoping that your lecture might make ');
      show(s.girlname, '$girlname');
      text(' a more valuable asset in your ');
      if (s.mcpower <= 9) {
        text('future');
      } else {
        text('budding');
      }
      text(' business empire.');
    }
    text(' ');
    if (s.event === 8) {
      text('to let ');
      show(s.girlname, '$girlname');
      text(
        ' delve deeper into the secrets of Raana today, dedicating her studies to the occult arts, touching on topics such as ancient cults, forbidden doctrines, cryptic symbols and shadowy rituals.',
      );
    }
    text(' ');
    if (t.beltgone === true && t.npc.belted >= 1) {
      html('<br><br>');
      el('div', { class: 'blink_me' }, () => {
        el('strong', {}, () => {
          show(s.girlnames, '$girlnames');
          text(' ');
          if (t.npc.belted >= 2) {
            text('dildo');
          } else {
            text('chastity');
          }
          text(' belt has been temporarily removed!');
        });
      });
    }
    html('<br><br>');
    if (t.acadisc === true) {
      text(' ');
      t.ran = random(1, 5);
      text('  ');
      if (t.npc.girlid === 45 && t.npc.masterlove >= 40 && t.npc.scarefactor <= 1) {
        text(' ');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              "This should be fun. You know I've already devoured every part of the Ikaanian encyclopedia of History, right?",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('I think this is a waste of time, ');
            show(s.pcFirstName, '$pcFirstName');
            text(". It's better I spend the next couple of hours investigating a lead.");
          }
          text(' ');
          if (t.ran === 3) {
            text('(Laughter) Maybe we both can learn something from each other.');
          }
          text(' ');
          if (t.ran === 4) {
            text(' ');
            if (t.npc.likesadist >= 80) {
              text("(Smile) I'm already a scholar. Why not spend the next couple of hours fucking each other?");
            } else {
              text("You do know I'm already a glorified scholar, right?");
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 5) {
            if (t.npc.likesadist >= 80) {
              text(
                '(Smile) This is pointless. Why don’t you fuck me instead? That is something I want to know more about. ',
              );
            } else {
              text(
                "Alright. Let's see if there are any blank spots left in my inner academic world (smile). I doubt it but let's give it a shot.",
              );
            }
            text(' ');
          }
          text(' ');
        });
      }
      text(' ');
    }
    text(' ');
    if (t.sex === 1) {
      text(' ');
      t.serfdia = 105;
      text('  ');
      include('SerfSay');
      html('<br><br>');
    }
    text(' ');
    if (s.refuseclass === true) {
      text(' ');
      el('strong', {}, () => {
        el('em', {}, () => {
          text("You've upset ");
          show(s.girlname, '$girlname');
          text(' during your earlier class and ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' refuses to let you teach ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          html(' anything more today! Try again tomorrow.<strong><em> </em></strong>');
        });
      });
    }
    text(' ');
    if (s.refuseclass === false) {
      text(' ');
      if (s.pussywear >= 50 || s.analwear >= 50 || s.oralwear >= 50) {
        text(' ');
        if (s.pussywear >= 50 && s.analwear >= 50) {
          html('<strong>NOTE!</strong> ');
          show(s.girlname, '$girlname');
          text(' is suffering from the complications of vaginal and anal abuse, which currently affects ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' ability to learn. <br>');
        }
        text(' ');
        if (s.pussywear >= 50 && s.analwear <= 49) {
          html('<strong>NOTE!</strong> ');
          show(s.girlname, '$girlname');
          text(' is suffering from the complications of vaginal abuse, which currently affects ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' ability to perform adequately. <br>');
        }
        text(' ');
        if (s.pussywear <= 49 && s.analwear >= 50) {
          html('<strong>NOTE!</strong> ');
          show(s.girlname, '$girlname');
          text(' is suffering from the complications of anal abuse, which currently affects ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          html(' ability to learn.<br>');
        }
        text(' ');
        if (s.oralwear >= 50) {
          text(' ');
          if (s.pussywear >= 50 || s.analwear >= 50) {
            html('<br>');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' also suffers from recent oral abuse, which further complicates ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' absorption of knowledge.');
          } else {
            html('<strong>NOTE!</strong> ');
            show(s.girlname, '$girlname');
            text(' is suffering from the complications of oral abuse, which currently affects ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' ability to learn.');
          }
          html('<br>');
        }
        html('<br>');
      }
      text(' ');
    }
    text(' ');
    s.action1b = true;
    text('  ');
  }
  text(' ');
  if (s.action4 === true && s.action4b === false) {
    text(' ');
    s.chance = s.manipulate;
    text(' ');
    if (s.willpower <= 0) {
      s.chance += 100;
    }
    text(' ');
    if (s.willpower <= 9) {
      s.chance += 10;
    }
    text(' ');
    if (s.willpower >= 20) {
      s.chance -= 20;
    }
    text(' ');
    if (s.willpower >= 40) {
      s.chance -= 35;
    }
    text(' ');
    if (s.willpower >= 80) {
      s.chance -= 60;
    }
    text(' ');
    if (s.masterlove <= 19) {
      s.chance -= 15;
    }
    text(' ');
    if (s.masterlove >= 75) {
      s.chance += 25;
    }
    text(' ');
    if (s.girlid === 15 || s.girlid === 2 || s.girlid === 4 || s.girlid === 212) {
      s.chance += 60;
    }
    text(' ');
    if (s.arousal >= 3) {
      s.chance += 20;
    }
    text(' ');
    if (t.npc.traitshame >= 75) {
      s.chance -= 30;
    }
    text(' ');
    if (t.npc.traitshame <= 24) {
      s.chance += 30;
    }
    text(' ');
    if (s.likesadist <= 10) {
      s.chance -= 20;
    }
    text(' ');
    if (s.likesadist >= 60) {
      s.chance += 20;
    }
    text(' ');
    if (s.likesadist >= 80) {
      s.chance += 120;
    }
    text(' ');
    if (s.masterage >= 46) {
      s.chance -= 10;
    }
    text(' ');
    if (s.masterage <= 24) {
      s.chance += 5;
    }
    text(' ');
    if (s.masterwill >= 60) {
      s.chance += 5;
    }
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
    html(' <b>You: </b> ');
    el('em', {}, () => {
      text(' ');
      if (t.npc.daysa <= 2) {
        text("You're new here so I'm gonna run down the rules really quick. I prefer to have my ");
        show(t.callthem, '_callthem');
        text(
          " completely naked when I educate them. It'll teach you a humility – the most important lesson in my household. Clothes off. Now.",
        );
      }
      text(' ');
      if (t.npc.daysa >= 3) {
        text(' ');
        if (s.event !== 5 && s.event !== 6) {
          text(' ');
          if (s.descroll === 1) {
            text('Alright, get your clothes off. I want you naked and ready in one minute. ');
            if (s.event === 2) {
              text("(Smiles) We're studying medicine, after all.");
            }
          }
          text(' ');
          if (s.descroll === 2) {
            text('Get your clothes off, I want to look at your body while I teach you. ');
            if (s.event === 2) {
              text("It'll also benefit today's medicine focus.");
            }
          }
          text(' ');
          if (s.descroll === 3) {
            text('Off with your clothes. Come on. You have one minute.');
          }
          text(' ');
          if (s.descroll === 4) {
            text('Now, I want that cute ');
            if (s.body <= 2) {
              text('little');
            }
            text(' butt of yours naked. Get everything off. Now!');
          }
          text(' ');
        }
        text(' ');
        if (s.event === 5) {
          text(' ');
          if (s.descroll === 1) {
            text("You know it's best to perform acrobatics naked. Get your little panties off. Now!");
          }
          text(' ');
          if (s.descroll === 2) {
            if (s.age >= 19) {
              text('I want to look at that naked body of yours while we do this. Get your clothes off.');
            } else {
              text("There's something special lookin' at a teenager working ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' butt off. Especially if ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'s naked. Undress! Now.");
            }
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              "I want every last piece of thread removed from your body. They'll just be in the way when you start your exercise. ",
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              "I want to view your little hiney when you're wiggling it. Get your clothes off. And I mean everything!",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.event === 6) {
          text(' ');
          if (s.descroll === 1) {
            text('A dancing class should be done naked. Get your clothes off!');
          }
          text(' ');
          if (s.descroll === 2) {
            text("You know, I'd really prefer you naked, so that I can observe every move you make.");
          }
          text(' ');
          if (s.descroll === 3) {
            text('Get your clothes off before we start. I wanna enjoy that ');
            if (s.age <= 19) {
              text('young');
            }
            text(' body of yours when you swirl it around.');
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              'You know I want you naked… so… just get that shit off and start dancing like the two moons created you. ',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><br>');
    if (s.willpower <= 0) {
      text(' ');
      if (s.descroll2 === 1) {
        text('The ');
        if (t.sex === 0) {
          text('girl');
        } else {
          text('man');
        }
        text(' doesn’t hesitate. ');
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(' removes ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' clothes instantly and exposes ');
        if (t.sex === 0) {
          text('herself');
        } else {
          text('himself');
        }
        text(' without showing any signs of shame or humiliation.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('Showing nothing but pure obedience, ');
        show(s.girlname, '$girlname');
        text(' begins to strip right in front of you, without hesitation, until ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text("'s completely unclothed. ");
        show(s.girlname, '$girlname');
        text("'s gazing at you all the time, ready to respond to any further commands you might throw at ");
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text('. ');
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('The ');
        if (t.sex === 0) {
          text('girl');
        } else {
          text('man');
        }
        text('responds instantly and strips down to ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' skin in less than thirty seconds. When done, ');
        if (t.sex === 0) {
          text('she');
        } else {
          text('he');
        }
        text(' looks at you with obedient eyes and says:');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text('The ');
        if (t.sex === 0) {
          text('girl');
        } else {
          text('man');
        }
        text('starts to strip immediately and shows no signs of humiliation over ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(' forced exposure. ');
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(' responds with a submissive voice: ');
      }
      text(' ');
      if (s.descroll2 >= 3) {
        html('<br><br>');
        el('em', {}, () => {
          text(' ');
          t.ran = random(1, 20);
          text(' ');
          if (t.ran === 1) {
            text("I… I'm ready whenever you are, ");
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.ran === 2) {
            text('There… Is this how you wanted me, ');
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
          if (t.ran === 3) {
            text('My mind and body are yours to command, ');
            show(s.callname, '$callname');
            text('…');
          }
          text(' ');
          if (t.ran === 4) {
            text("I'm naked and ready… Just tell me what you want me to do.");
          }
          text(' ');
          if (t.ran === 5) {
            text("All right… I've done as you asked. What happens next, ");
            show(s.callname, '$callname');
            text('?');
          }
          text(' ');
          if (t.ran === 6) {
            text('I hope this pleases you, ');
            show(s.callname, '$callname');
            text(". I'm ready for whatever comes next.");
          }
          text(' ');
          if (t.ran === 7) {
            text("There… I've prepared myself, just like you instructed. I'm naked and ready.");
          }
          text(' ');
          if (t.ran === 8) {
            text("(Touches inner thighs) I'm a little nervous, ");
            show(s.callname, '$callname');
            text("… But I'll do my best.");
          }
          text(' ');
          if (t.ran === 9) {
            text('You have my full attention, ');
            show(s.callname, '$callname');
            text('. What would you like me to do? Get down on all fours?');
          }
          text(' ');
          if (t.ran === 10) {
            text("I… I think I'm ready now. You can begin whenever you wish.");
          }
          text(' ');
          if (t.ran === 11) {
            text('Is this position all right, ');
            show(s.callname, '$callname');
            text('? I can adjust if you want.');
          }
          text(' ');
          if (t.ran === 12) {
            text("There you go… Nothing left to hide. I hope you're satisfied.");
          }
          text(' ');
          if (t.ran === 13) {
            text("I've followed your instructions, ");
            show(s.callname, '$callname');
            text(". I'm waiting for your next command.");
          }
          text(' ');
          if (t.ran === 14) {
            text("All right… I'm completely undressed now. Is there anything else?");
          }
          text(' ');
          if (t.ran === 15) {
            text("I'm ready to cooperate, ");
            show(s.callname, '$callname');
            text('. Just tell me what you need.');
          }
          text(' ');
          if (t.ran === 16) {
            text("I… I hope you're satisfied, my Lord.");
          }
          text(' ');
          if (t.ran === 17) {
            text('Here I am, ');
            show(s.callname, '$callname');
            text('. Just as you requested, nude and ready to be used.');
          }
          text(' ');
          if (t.ran === 18) {
            text("I'm ready now. Please let me know if there's something I should do differently, my Lord.");
          }
          text(' ');
          if (t.ran === 19) {
            text("There… I'm totally naked now. I'm waiting for your command, ");
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.ran === 20) {
            text('Everything is ready, ');
            show(s.callname, '$callname');
            text(". I'll follow your instructions as best I can.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      s.edunaked = true;
      text(' ');
    }
    text(' ');
    if (s.chance >= 1 && s.willpower >= 1) {
      text(' ');
      if (s.arousal >= 3 || s.likesadist >= 50) {
        text(' ');
        if (s.descroll2 === 1) {
          text("There's something about your command that turns ");
          show(s.girlname, '$girlname');
          text(' on. The ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text("'s looking very eager as ");
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' starts to undress, and ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' fails to conceal the shivering arousal in ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' voice: ');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('Your dominant command turns the ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(' on, and ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' becomes sexually aroused by the thought on having to go through the ');
          if (s.event <= 4) {
            text('homeschooling class');
          } else {
            text('training session');
          }
          text(' naked');
          if (s.scarefactor >= 2) {
            text(', despite your recent behavior');
          }
          text('. Less than 30 seconds later, ');
          show(s.girlname, '$girlname');
          text(' stands completely unsheathed in front of you.');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('You succeed in turning ');
          show(s.girlname, '$girlname');
          text(' on');
          if (s.scarefactor >= 2) {
            text(', despite your recent behavior');
          }
          text('. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(
            ' responds immediately to your command and stands completely undressed in front of you after less than thirty seconds. ',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(' ');
          show(s.girlname, '$girlname');
          text(
            ' starts to undress after a moment of hesitation; slowly, and with a hint of submissive roleplay, indicating that your dominating words have turned ',
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' on');
          if (s.scarefactor >= 2) {
            text(", despite the recent abuse you've put the ");
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            text(' through');
          }
          text('. ');
        }
        html('<br><br>');
        if (s.masterlove >= 10 && s.scarefactor <= 1) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text('  ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text('(Laughs) Alright. Are you sure you can keep your hands away from this ');
              if (s.body <= 2) {
                text('tight, little ass');
              } else {
                text('nice ass of mine');
              }
              text(' now, sir?');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('You like to study me while I study under you, ');
              show(s.callname, '$callname');
              text('? Well… look on. I hope you like what you see…  ');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('There… you like what you see?');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Of course, Sir. I was getting a bit hot anyway (smile). ');
              s.arousal += 1;
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text('  ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text('Mmm… Your words are so… powerful. Too bad you don’t know how to treat a ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(' properly. ');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("You've been an asshole before, but… I kinda like this… (smiling) ");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text("I… I'm ready to proceed. (Nervous smile)");
              if (s.willpower >= 10) {
                text("Even if you've acted like an asshole.");
              }
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Mmmh… I like this… But please, promise to be kind this time, okay?');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.arousal <= 2 && s.likesadist <= 49) {
        text(' ');
        if (s.descroll2 === 1) {
          text('Despite an apparent unwillingness to get ');
          if (t.sex === 0) {
            text('herself');
          } else {
            text('himself');
          }
          text(' undressed, ');
          show(s.girlname, '$girlname');
          text(' obeys your command and removes all ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' clothes after about a minute of awkward pulling. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(' lets out a yielding sigh and stares down at the floor.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('The ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(' shakes ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(
            " head at first, obviously feeling unwilling to endure the humiliation of having to be naked during the long session of education you're about to give ",
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text('. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(' eventually succumbs to your dominant aura, however, and starts to take ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' clothes off, but only after one last unsuccessful attempt at pleading to you to let ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' off the hook.');
        }
        text(' ');
        if (s.descroll2 === 3) {
          show(s.girlname, '$girlname');
          text(' finds your suggestion awkward and appalling. The ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(' tries to persuade you, but ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(
            " eventually succumbs after understanding that there's no way out of this ordeal. It takes two minutes before ",
          );
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text("'s standing naked in front of you, and ");
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text("'s deliberately concealing ");
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' private parts to make it impossible for you to view ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' entirely. ');
        }
        text(' ');
        if (s.descroll2 === 4) {
          show(s.girlname, '$girlname');
          text(
            ' is very reluctant to follow your suggestion. However, the dominance in your voice and the steadiness in your body make ',
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(" understand that it's not actually a suggestion, but a command that ");
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          html('\'ll need to adhere to. <br><div class="vdsmalltex"><br></div> A couple of minutes later, ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text("'s standing butt-naked and ready to begin ");
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' education.');
        }
        text(' ');
        s.willpower -= 1;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.scarefactor += 1;
        text(' ');
        s.happiness -= 2;
        text(' ');
        s.humiliation += 4;
        text(' ');
        s.stress += 1;
        text(' ');
      }
      text(' ');
      s.edunaked = true;
      text('  ');
    }
    text(' ');
    if (s.chance <= 0 && s.willpower >= 1) {
      text(' ');
      if (s.willpower <= 19) {
        text(' ');
        if (s.descroll2 === 1) {
          text('The ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(' is both shaken and disturbed by the unnecessary perverseness in your suggestion. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(' refuses to comply, despite ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' apparent fear of you, and remains with ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' clothes on.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('You notice how ');
          show(s.girlnames, '$girlnames');
          text(' eyes begin to tear up as ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text("'s shaking ");
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' head in response to your perverted suggestion. Fear, anger, and resentment rock the ');
          if (t.sex === 0) {
            text("girl'");
          } else {
            text("guy'");
          }
          text('s emotions, but the more decisive part of ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('him');
          }
          text(' finally wins, and the ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(' looks back at you with surprisingly strong defiance:');
        }
        text(' ');
        if (s.descroll2 === 3) {
          show(s.girlname, '$girlname');
          text(' shuts ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' eyes to hide that ');
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text("'s close to tears. But somehow, ");
          if (t.sex === 0) {
            text('she');
          } else {
            text('he');
          }
          text(' manages to muster a portion of unexpected mental strength, which gives ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' response a strong and defiant tone:');
        }
        text(' ');
        if (s.descroll2 === 4) {
          show(s.girlname, '$girlname');
          text(' backs away, obviously shaken and disturbed by your perverted suggestion. ');
          if (s.masterage >= 46 && s.age <= 19) {
            text('Having an old, pussy-obsessed man drooling over ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' teenage body would just be too much.');
          } else {
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(' refuses to take ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' clothes off, despite ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' apparent fear. The ');
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            text(' remains in a defiant posture a couple of yards away, staring angrily at you.');
          }
        }
        html('<br><br>');
        if (s.masterlove >= 10 && s.scarefactor <= 1) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text('  ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text("No, please, just stop it… That's… That's not gonna happen, okay?");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                "You have to… you have to respect my bodily integrity, okay? That won't happen. Please, try to understand that.",
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              text(
                'Please, no, I don’t want to! I have my own free will and I will not comply to something so degrading.',
              );
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("This feels … so wrong. Why should I do that? It's just sick…");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text('  ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text(
                "You're really mean to me. Please, why do you have to torture me like this? Well… that's a no! Just accept it!",
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              text('Stop being so mean. (sobbing) I hate it when you treat me like this!');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text(
                "You are the one who needs a lesson in humility. This is just wrong! You're… You're not right in the head.",
              );
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("Why do you have to abuse me like this? And say such… perverseness? Can't you just leave me alone?");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 20 && s.willpower <= 39) {
        text(' ');
        if (s.descroll2 === 1) {
          text('The ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(
            ' gasps from the lewdness in your proposal and is not even remotely interested in setting it in motion.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('The ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(" laughs at the apparent sickness in your proposal and doesn't even take it for real. ");
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(' shakes ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' head and answers defiantly: ');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('The ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(' backs away and looks at you with resentment. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(
            "'s not even remotely interested in doing anything that would make you feel like you're in charge of the situation.",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('Your words fail to affect ');
          show(s.girlname, '$girlname');
          text('. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text("'s much more angered than afraid of your command and answers back:");
        }
        html('<br><br>');
        if (s.masterlove >= 10 && s.scarefactor <= 1) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text('  ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text(
                'No, come on. For real? That would just make the whole session harder to go through. You realize that, right?',
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("You can't be serious? Come on! I won't, okay?");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text("Haha, never. I'll not let you treat me like this. I refuse!");
            }
            text(' ');
            if (s.descroll3 === 4) {
              text('Are you serious? No way! Just let us get through this now, okay?');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text('  ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text("You're sick. That's just another pin on my wall for everything you've done wrong to me!");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("You're such a sicko, you know that right?");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text("Please, just fucking stop it. I've had enough of you and your perverted ideas!");
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("Watch it, asshole, or I might just run away from this shit place! I'm warning you!");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.willpower >= 40) {
        text(' ');
        if (s.descroll2 === 1) {
          show(s.girlname, '$girlname');
          text(' laughs out loud. ');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('The ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(" smiles at you with the sharp confidence of a woman who's not taking shit from anyone. ");
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('The ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(
            " looks at you with defiance and anger. There's not a remote possibility that you'll be able to get even a single thread off from ",
          );
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' body.');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('The ');
          if (t.sex === 0) {
            text('girl');
          } else {
            text('guy');
          }
          text(' looks at you with scornful pity and shakes ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' head. ');
          if (t.sex === 0) {
            text('She');
          } else {
            text('He');
          }
          text(
            "'ll not adhere to anything you've just said, and the suggestion probably hurt your relationship more than the willpower you're trying to break down. ",
          );
        }
        html('<br><br>');
        if (s.masterlove >= 10 && s.scarefactor <= 1) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text('  ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text("Dream on, dude! That's not gonna work on me.");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("HA. You're such a loser… just get on with the session, okay? Shall we start?");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text('And THAT is not a good way to get ladies to open up. Take my words.');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("(Laughs) you're crazy. That's not gonna happen, okay? Shall we start?");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(' ');
          el('b', {}, () => {
            show(s.girlname, '$girlname');
            text(':');
          });
          text('  ');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text("You're such a fucking asshole! One more word like that and you'll be sorry, okay?");
            }
            text(' ');
            if (s.descroll3 === 2) {
              text("(Nervous laughter) You're pathetic and crazy. Your words mean nothing.");
            }
            text(' ');
            if (s.descroll3 === 3) {
              text("(Shakes head) You're incredible… This is unbelievable.");
            }
            text(' ');
            if (s.descroll3 === 4) {
              text("Ehm, no, sicko. I'll never become little house slave. Doesn’t matter how much you try.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.masterlove -= 2;
      text(' ');
      s.scarefactor += 1;
      text(' ');
    }
    text(' ');
    if (s.saidnaked >= 0) {
      s.saidnaked += 1;
    }
    text(' ');
    s.action4b = true;
    text(' ');
  }
  text(' ');
  if (s.action5b === true && s.action5 === false) {
    html(' <strong>Discipline focus deactivated.</strong> ');
    s.action5b = false;
    text(' ');
  }
  text(' ');
  if (s.action5 === true && s.action5b === false) {
    html(
      ' <strong>Discipline focus activated.</strong><br><br><strong><em>' +
        'You decide to run a session with extreme discipline and will not take any mistakes lightly.</em>' +
        '</strong><br><br> Using a <em><strong>discipline focus</strong></em> will increase ',
    );
    show(s.girlnames, '$girlnames');
    text(' experience gain, but it might also negatively affect your relationship with ');
    if (t.sex === 0) {
      text('her');
    } else {
      text('him');
    }
    text('. ');
    s.action5b = true;
    text(' ');
  }
  text(' ');
  if (s.action2 === true) {
    text(' ');
    if (s.event === 1) {
      text(' ');
      if (s.action7 === false) {
        text(' ');
        if (s.action5 === false) {
          text(' ');
          if (s.descroll === 1) {
            text('After inviting ');
            show(s.girlname, '$girlname');
            text(' over to your library, you let the');
            if (s.edunaked === true) {
              text(' naked');
            }
            text(
              " girl read out loud from an old history compendium, and the two of you start discussing each chapter in chronological order. The last part of your class involves drawing lines on a homemade map that represents the borders between Raana's human factions. ",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "After moving over to the Library, the two of you start delving deep into Ikaanos' civics and political structures by reading from a bunch of old magazines that feature information about elections, mayoral intrigues and the great houses. ",
            );
            if (s.edunaked === true) {
              show(s.girlnames, '$girlnames');
              text(' naked');
              if (s.age <= 21) {
                text(' young');
              }
              text(' body is a bit distracting, but you try your best to focus on the subject.');
            }
          }
          text(' ');
          if (s.descroll === 3) {
            if (s.acabook2 >= 1) {
              html(
                "Earth's history is on the table for today, and you have a very good book about the subject in your library. <br>" +
                  '<br>',
              );
              if (s.descroll3 === 1) {
                text(
                  'The two of you focus on the technological advances made in the age of prosperity during the 2200:s. Your class also dabbles in the skill of Science as you continue to discuss and try to understand the structures of fusion reactors, anti-gravity fields, nanotechnology, and quantum computers.',
                );
              }
              text(' ');
              if (s.descroll3 === 2) {
                text(
                  "The following hours is all about the industrial revolution on Earth during the years 1790-1900. This ancient period, on a long-lost mythical planet, eerily resembles today's crumbling society on Raana to such an extent that it might as well be you who're walking around in the book.",
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                text(
                  'Your focus during the following hours is about the popular Viking era, which has made a noticeable impact on Raanic art and social structures. It is therefore paramount to study if you want to get yourself appreciated at social events or when trying to raise your standing at the historical society. ',
                );
              }
              text(' ');
              if (s.descroll3 === 4) {
                text(
                  'The following hours are all about the World Wars, the advent of the first and second conflict, and their relationship with the third war in 2048. ',
                );
              }
              text(' ');
            } else {
              text(' You lecture ');
              show(s.girlname, '$girlname');
              html(
                " on Earth's history today, and try to remember everything you've learned about humanity's original planet and what happened there that lead to the colonization of Raana.<br>" +
                  '<div class="vdsmalltex"><br></div>' +
                  " Despite being severed from your home world for over two centuries, it's still important to appreciate and remember your race's legacy. ",
              );
            }
          }
          text(' ');
          if (s.descroll === 4) {
            text(' Geography is on the table today, and you let ');
            show(s.girlname, '$girlname');
            text(" look in an old map-book that you've prepared for occasions like this. After ");
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text("'s made notes and observed them thoroughly, you question ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' about towns, cities, and countries – both on Earth and here on Raana. ');
          }
          text(' ');
        }
        text(' ');
        if (s.action5 === true) {
          text(' ');
          if (s.descroll === 1) {
            text('Today, ');
            show(s.girlname, '$girlname');
            text(
              ' needs to repeat every important year from the coming of the first wave up until the recent Border Wars. Each time ',
            );
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' makes a mistake or forgets a year, you tell the ');
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            text(' to stand up so that you can give ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' buttocks a light swat.');
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "Geography is on the table today, with a couple of old maps scattered on a bench in the middle of the classroom. The plans, originating from the second wave's first scientific expeditions, give a detailed view of the Irendorian continent.  And you're doing your best to scare the information into ",
            );
            show(s.girlnames, '$girlnames');
            text(' memory; while ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text("'s exploring the old papers, you walk around the table and give the ");
            if (t.sex === 0) {
              text("girl'");
            } else {
              text("guy'");
            }
            text('s butt a light stroke with ');
            if (s.ownwhipstick >= 1) {
              text('your whipping cane');
            } else {
              text('your hand');
            }
            text(' each time you pass ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(" from behind, signaling that you're ready to execute a punishment if ");
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text("'s not attentive.");
          }
          text(' ');
          if (s.descroll === 3) {
            text("There's a mixed civics class on the table today, and you try to teach ");
            show(s.girlname, '$girlname');
            html(
              ' everything you know about the great houses, politics, and parallels between Ikaanian and earthly civics. <br>' +
                "<br>Your belt's placement marks how crucial it is that the ",
            );
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            text(" should stay attentive. It's rolled up just two feet in front of ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(', ready to be used on a couple of disobedient');
            if (s.edunaked === true) {
              text(', naked');
            }
            text(" buttocks if you'd find it necessary.");
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              "You decide to start a class in general history, focused on Earth's past. The lecture tries to improve ",
            );
            show(s.girlnames, '$girlnames');
            text(
              " grasp of the historical epochs, and how they affected the development of humankind's society. You're using a mixture of scolding and humiliation, however, attempting to get ",
            );
            show(s.girlname, '$girlname');
            text(' to feel amateurish and lacking in ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' academic skills. Physical cruelty is also a reoccurring feature during the class; each time ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(
              ' responds in a non-adequate way, you let out a loud lash with your folded belt – signaling that corporal punishment is just a word away.',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action7 === true) {
        text(' ');
        s.tempstamina -= 5;
        if (s.tempstamina <= 0) {
          s.tempstamina = 1;
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          if (s.action5 === true) {
            text(' ');
            s.descroll3 += 2;
            text(' ');
            if (s.descroll2 <= 2) {
              text('Your strict discipline pays off. ');
              show(s.girlname, '$girlname');
              text(
                " has adapted, either out of fear or out of respect, and actually learnt something from today's lesson.",
              );
            }
            text(' ');
            if (s.descroll2 >= 3) {
              if (s.likesadist <= 39) {
                text('Your strictness has either scared or activated ');
                show(s.girlnames, '$girlnames');
                text(' survival instincts and managed to force some knowledge into ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' ');
                if (s.body <= 2) {
                  text('little');
                } else {
                  text('troubled');
                }
                text(' head.');
              } else {
                text('Your strictness is exactly what ');
                show(s.girlname, '$girlname');
                text(' needed to get ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(" interest up for today's class. You've actually succeeded in enticing ");
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('him');
                }
                text(' sexually as a bonus.');
                s.arousal += 2;
              }
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === false) {
            text(' ');
            if (s.descroll2 <= 2) {
              html('The class was a great <strong>success</strong>! ');
              show(s.girlname, '$girlname');
              text(' managed to learn something and you notice how ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' interest in history and civics has grown by a small bit. ');
              if (s.edunaked === true) {
                html('<br><br>The fact that ');
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text(' had to endure the lesson naked doesn’t seem to have bothered ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('him');
                }
                text(' at all.');
              }
            }
            text(' ');
            if (s.descroll2 >= 3) {
              text('The ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(
                " stayed attentive for most of today's class, and seems to have absorbed a considerable amount of knowledge",
              );
              if (s.edunaked === true) {
                text(' - despite having to endure the entire lesson naked');
              }
              text('.');
            }
            text(' ');
          }
          html('<br><br>');
          s.av_aca += 1;
          t.temp += 1;
          if (s.descroll3 >= 4) {
            s.av_aca += 1;
            t.temp += 1;
          }
          if (s.traitperf >= 90) {
            s.av_aca += 1;
            t.temp += 1;
          }
          s.av_aca = setup.raanaInheritedClampV1564(t.npc, 'aca', s.av_aca, 130);
          t.temp = Math.max(0, s.av_aca - t.raanaTutorBeforeV1564);
          el('strong', {}, () => {
            show(s.girlnames, '$girlnames');
            text(' Academics skill has increased by ');
            show(t.temp, '_temp');
            text(' point');
            if (t.temp >= 2) {
              text('s');
            }
            text('! ');
          });
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          if (s.action5 === false) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Unfortunately, ');
              show(s.girlname, '$girlname');
              text(' becomes less and less attentive as the hours move on, and ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              html(" <b>fails</b> to absorb more than just a few fragments of knowledge from today's class.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              show(s.girlname, '$girlname');
              text(
                ' seemed attentive for the first hour, but it was either out of an unexpected sprout of energy, or as an attempt to please you, because ',
              );
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' fades into a state of yawning and boredom shortly after. The ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              html(" <b>fails</b> to absorb any knowledge from today's class.");
            }
            text(' ');
            if (s.descroll2 >= 3) {
              show(s.girlname, '$girlname');
              text(' seemed a bit off right from the start and ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' falls deeper and deeper into this state as the hours pass. When you question ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' right before concluding the class, you notice how ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              html(
                "'s <b>failed</b>" +
                  ' to absorb anything more than a few words and perhaps a name or two of an important historical person.',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === true) {
            text(' ');
            if (s.descroll2 === 1) {
              text('As the hours go by, ');
              show(s.girlnames, '$girlnames');
              text(" butt becomes more and more reddish as you're forced to strike it repeatedly, due to ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              html(
                ' <b>failure</b>' +
                  " to absorb anything from today's class. The beating doesn’t make things better, though, and ",
              );
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' leaves the class with nothing more than a few lines on ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' buttocks. ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              show(s.girlnames, '$girlnames');
              text(' ignorance and laziness repeatedly force you to pull the ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(' up from ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' bench and graze ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' buttocks with a couple of stinging lashes. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              html(
                ' has <b>failed</b>' +
                  ' to grasp anything from your lecture, other than a few grains of knowledge that will not make any difference to ',
              );
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' skill. ');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              text('Despite your threat of serious consequences, ');
              show(s.girlname, '$girlname');
              html(
                ' <b>fails</b>' +
                  " to grasp the lecture's contents, which forces you to execute your adamant discipline on at least three occasions.",
              );
            }
            html('<br><div class="vdsmalltex"><br></div>');
            if (s.willpower <= 0 || s.likesadist >= 40) {
              text(' However, the ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(' has taken the punishment like an obedient ');
              show(t.callit, '_callit');
              text(' without a single rejection or complaint. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(' knows ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' deserves it. ');
              s.pain += 3;
              text(' ');
              s.humiliation += 2;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 39) {
              text(' The punishment has caused both tears, anger and resentment, but the ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(" really pushed herself through today's agony as ");
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'s too afraid to find out what would happen if ");
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' just left the classroom. ');
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              html(' <strong>Affection (-2)</strong> toward you has decreased! ');
              s.masterlove -= 2;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 1;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 4;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 40 && s.likesadist <= 39) {
              text(' Your choice to enact corporal punishment has caused many angry shouts, cries, and threats from ');
              show(s.girlname, '$girlname');
              text(', and you have to cut an hour from the class as ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(" storms out before you've finished the last questioning. ");
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              html(' <strong>Affection (-7)</strong> toward you has decreased! ');
              s.masterlove -= 7;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 2;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 2;
              text(' ');
              s.refuseclass = true;
              text(' ');
              s.whipmarks -= 2;
              text(' ');
            }
            text(' ');
            s.whipmarks += 3;
            text(' ');
            s.spankmarks += 2;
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
      if (s.action7 === false) {
        text(' ');
        if (s.action5 !== true) {
          text(' ');
          if (s.descroll === 1) {
            text('The basics are the foundation of knowledge – you lead ');
            if (s.edunaked === true) {
              text('the naked girl');
            } else {
              text(' ');
              show(s.girlname, '$girlname');
            }
            html(
              ' through a detailed lecture touching on everything from anatomy to the practice of medicinal herbs.   <br>' +
                '<div class="vdsmalltex"><br></div>You also insist that ',
            );
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' should take careful notes and try to repeat the formulas inside ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(
              " head while writing them down. You end the course by studying the digestive tract, printed on an old poster that you've put up on the wall inside the lecture room. ",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text('You give ');
            show(s.girlname, '$girlname');
            text(
              ' a couple of first-aid magazines and step back, acting as a silent observer for a couple of hours while ',
            );
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' takes notes and tries to understand the logic behind tendstim application and basic operations.');
          }
          text(' ');
          if (s.descroll === 3) {
            html(
              'After pulling out some old books detailing nanite reactions inside the body, the two of you delve into several chemical reactions, used in the creation of the accelerated healing paste found in TendStims. This is a vital and modern form of witchcraft, and a sought-after skill among simpler people, including the forest-dwellers outside Ikaanos. <br>' +
                '<div class="vdsmalltex"><br></div>' +
                "Today's lesson is not about making TendStims, however, but trying to understand the process behind it.",
            );
          }
          text(' ');
          if (s.descroll === 4) {
            html(
              'You start a rather interesting lesson about making poisons, serums, and other reactive compounds that are vital for longer ventures in the jungles outside Ikaanos. <br>' +
                '<div class="vdsmalltex"><br></div> After instructing ',
            );
            show(s.girlname, '$girlname');
            text(" about today's creations, you pull back and observe ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' for a couple of hours as ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' attempts to recreate the mixtures theoretically. ');
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(' gets reprimanded for every wrong step, but also praised when successfully completing a potion. ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll === 1) {
            text('Female anatomy is on the table today, and you make sure that ');
            show(s.girlname, '$girlname');
            text(
              " fully understands the muscle mass and fat reserves of the buttocks, as you're ready to slap them each time ",
            );
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            html(
              ' answers incorrectly or seems unfocused. <br><div class="vdsmalltex"><br></div>' +
                ' After a painfully detailed and awkward hour that goes into the structure of the vaginal orifice, you spend the second part of your lecture discussing the chemical composition of the important TendStim unit.  ',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            html(
              'You start a general medicine lecture that touches a on a wide variety of focuses like anatomy, bodily secretions, healing ointments and diagnosing various afflictions.  <br>' +
                '<div class="vdsmalltex"><br></div> You continually inject sadistic comments, stroke ',
            );
            show(s.girlnames, '$girlnames');
            text(' buttocks and perform other actions that clearly show your intent to punish the girl, should ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' act in a manner that displeases you.  ');
          }
          text(' ');
          if (s.descroll === 3) {
            html(
              "There's a heavy focus on the mind today and how various mental and psychological actions or afflictions could affect the body. You make several parallels to the importance of corporal punishments and how they can be positively used to improve a human's learning curve.  <br>" +
                '<div class="vdsmalltex"><br></div>' +
                ' Your message is made even more clear by the fact that a whipping stick stands just a couple of feet in front of ',
            );
            show(s.girlname, '$girlname');
            text(' during the entire lecture.   ');
          }
          text(' ');
          if (s.descroll === 4) {
            text("Operations and wound treatments are on the table today and you're almost terrorizing poor ");
            show(s.girlname, '$girlname');
            html(
              " with your harsh attitude – hoping that it'll mimic the stressful situation found on the battlefield.  <br>" +
                '<div class="vdsmalltex"><br></div> Stroking ',
            );
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(" trembling buttocks with the lecturer's cane and forcing ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' to stand up while answering you clearly shows your intent to lash the ');
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            text(' if anything wrong would come out from ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' mouth. ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action7 === true) {
        text(' ');
        s.tempstamina -= 6;
        if (s.tempstamina <= 0) {
          s.tempstamina = 1;
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          if (s.action5 !== true) {
            text(' ');
            if (s.descroll2 === 1) {
              html(
                'The lecture is a <strong>success</strong>. Your pupil absorbs several strands of new knowledge that ',
              );
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'ll be able to put into use when the time comes.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              text(
                ' seems genuinely interested and absorbs a considerable amount of medicinal knowledge during the lecture.',
              );
            }
            text(' ');
            if (s.descroll2 >= 3) {
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              text(
                "  is attentive during most of today's lecture and absorbs a great deal of knowledge that'll be beneficial for ",
              );
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' future as a doctor.');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('And your turpitude pays off! ');
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              text(' absorbs your harsh words and has learned a lot of new stuff that might come to use one day.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("You're only forced to lash your devoted ");
              show(t.callit, '_callit');
              text(' at one occasion – ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(" actually nails the rest of today's class. What a good pupil! ");
              s.whipmarks += 2;
              s.pain += 1;
            }
            text(' ');
            if (s.descroll2 >= 3) {
              text("Your wickedness was indeed the right way to handle today's class as your ");
              show(t.callit, '_callit');
              text(' successfully absorbs several strands of useful knowledge.');
            }
            text(' ');
          }
          html('<br><br>');
          s.av_med += 1;
          t.temp += 1;
          if (s.descroll3 >= 4) {
            s.av_med += 1;
            t.temp += 1;
          }
          if (s.traitperf >= 90) {
            s.av_med += 1;
            t.temp += 1;
          }
          s.av_med = setup.raanaInheritedClampV1564(t.npc, 'med', s.av_med, 130);
          t.temp = Math.max(0, s.av_med - t.raanaTutorBeforeV1564);
          show(s.girlnames, '$girlnames');
          html(' <strong>Medicine skill</strong> has increased by ');
          show(t.temp, '_temp');
          text(' point');
          if (t.temp >= 2) {
            text('s');
          }
          text('! ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          if (s.action5 !== true) {
            text(' ');
            if (s.descroll2 === 1) {
              text(
                'Unfortunately, your lecture creates more questions than answers, and you don’t have enough time, or patience, to sort out all of today’s information. ',
              );
              show(s.girlname, '$girlname');
              html(' <b>fails</b> to increase ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' knowledge in Medicine. At tops, ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text('’s managed to learn one or two new names of the female body, but that’s about it. ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              if (s.descroll === 3) {
                text('Creating healing paste is indeed tedious work. Today, ');
                show(s.girlname, '$girlname');
                html(
                  ' is not really focused enough to delve into all parts of the creation process, and <b>fails</b>' +
                    ' to gain any new knowledge in Medicine.',
                );
              } else {
                show(s.girlname, '$girlname');
                text(
                  ' has trouble focusing during the first hour of the class, making it hard to grasp the latter half of today’s lecture as there’s a lot of new information ',
                );
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text(' doesn’t understand. Therefore, ');
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                html(' <b>fails</b> to increase ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' knowledge in Medicine.');
              }
            }
            text(' ');
            if (s.descroll2 >= 3) {
              show(s.girlname, '$girlname');
              text(' is a bit off today, making it hard for ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' to absorb any new knowledge. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              html(' <b>fails</b> to increase ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              html(' <strong>Medicine skill</strong>.');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              show(s.girlnames, '$girlnames');
              text(' ass shines red from over twenty lashes as your lecture comes to an end. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(
                "'s completely failed to absorb anything useful from today and leaves the room limping and sobbing in pain. ",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              if (s.likesadist <= 39) {
                text("You're forced to terminate today's class 30 minutes earlier as ");
                show(s.girlname, '$girlname');
                text(' completely loses ');
                if (t.sex === 0) {
                  text('herself');
                } else {
                  text('himself');
                }
                text('; sobbing frantically from pain, humiliation and fear.');
              } else {
                text('While ');
                show(s.girlname, '$girlname');
                text(' seems to enjoy ');
                if (t.sex === 0) {
                  text('herself');
                } else {
                  text('himself');
                }
                text(' when you lash ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' ');
                if (s.age <= 19) {
                  text('teenage');
                }
                text(' butt, ');
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text(
                  " stays unfocused during most of today's lecture and fails to absorb anything useful – except maybe a name or two of an important bodily function.",
                );
              }
            }
            text(' ');
            if (s.descroll2 >= 3) {
              text(
                'The lecture derails into a bondage session after just 30 minutes and becomes a competition of endurance more than the medicine class that was originally intended. ',
              );
              show(s.girlnames, '$girlnames');
              text(' ass shines red from more than 20 lashes as ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' finally limps out from the classroom, without learning any new knowledge whatsoever. ');
            }
            s.whipmarks += 14;
            s.humiliation += 4;
            s.pain += 4;
            html('<br><div class="vdsmalltex"><br></div>');
            if (s.willpower <= 0 || s.likesadist >= 40) {
              text(' However, the ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(' has taken the punishment like an obedient ');
              show(t.callit, '_callit');
              text(' without a single rejection or complaint. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(' knows that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'s deserved it. ");
              s.pain += 3;
              text(' ');
              s.humiliation += 2;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 39) {
              text(' The punishment has caused both tears, anger and resentment, but the ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(' really pushed ');
              if (t.sex === 0) {
                text('herself');
              } else {
                text('himself');
              }
              text(" through today's agony as ");
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'s too afraid to find out what would happen if ");
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' just left the classroom. ');
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              html(' <strong>Affection (-2)</strong> toward you has decreased! ');
              s.masterlove -= 2;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 1;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 4;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 40 && s.likesadist <= 39) {
              text(' Your choice to enact corporal punishment has caused many angry shouts, cries, and threats from ');
              show(s.girlname, '$girlname');
              text(', which has significantly decreased ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              html(' <strong>Affection (-7)</strong> toward you! ');
              s.masterlove -= 7;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 2;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 2;
              text(' ');
              s.refuseclass = true;
              text(' ');
              s.whipmarks -= 2;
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
    text('  ');
    if (s.event === 3) {
      text(' ');
      if (s.action7 === false) {
        text(' ');
        if (s.action5 === false) {
          text(' ');
          if (s.descroll === 1) {
            text(
              'Understanding science is all about understanding the almost-magical processes occurring inside computers. Since the severance, Ikaanos has been unable to reverse-engineer computers, making today’s remaining frameworks more than 250 years old. Mapping and analyzing quantum iterations is therefore a standard procedure when studying science and you let ',
            );
            show(s.girlname, '$girlname');
            text(' rummage through some old magazines and notations you’ve prepared for today’s lecture. ');
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'The lecture’s focus lies on historical science, starting with Isaac Newton and continuing through the pre-digital age all the way to Daniel Eszterhasy, the brainchild of the era-changing nanites and the first fusion reactor. You let ',
            );
            show(s.girlname, '$girlname');
            text(' read through some notes you’ve prepared, and the lesson concludes with an extensive written test.');
          }
          text(' ');
          if (s.descroll === 3) {
            if (s.techmod >= 2) {
              text(' You’ve carefully opened up your computer module at home, and let the ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(
                ' take a closer look at its components. The lecture focuses on building, repairing, and maintaining computer hardware, and the final test involves ',
              );
              show(s.girlname, '$girlname');
              text(
                ' taking out the CPU, ejecting RAM-modules, and disconnecting and reconnecting the CetiForged flash drive.',
              );
            } else {
              text('The lesson focuses on computer hardware, and you let ');
              show(s.girlname, '$girlname');
              text(' read through some old magazines and books you have lying around, before testing ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(
                ' knowledge with a written text that involves questions about building and maintaining a computer. ',
              );
            }
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              'You start a lesson about general scientific knowledge including everything from computers, nanotechnology, and maintaining the critically important energy modules that supply Ikaanos with power. Your aim is to increase ',
            );
            show(s.girlnames, '$girlnames');
            text(' know-how and develop ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' insight when it comes to building/repairing technology and similar scientific subjects. ');
          }
          text(' ');
        }
        text(' ');
        if (s.action5 === true) {
          text(' ');
          if (s.descroll === 1) {
            text(
              'You have your belt wrapped around your hand during the first hour of today’s scientific lecture, signaling that ',
            );
            show(s.girlname, '$girlname');
            text(' will face grave consequences if ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(
              '’s not attentive enough. Occasionally, you transform your threat from corporal to sexual by squeezing one of ',
            );
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' buttocks when ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text('’s standing up reciting information from a textbook.');
          }
          text(' ');
          if (s.descroll === 2) {
            text(' While making ');
            show(s.girlname, '$girlname');
            text(' read out loud from an old book concerning technical constructions, you walk around the ');
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            text(' in circles, ');
            if (s.ownwhipstick >= 1) {
              text('and let the tip of your cane grace lightly over ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' buttocks.');
            } else {
              text("and make occasional cracking sounds with your belt, which you're holding in your hands.");
            }
            text(" It's a constant reminder that physical pain is just a word away. ");
          }
          text(' ');
          if (s.descroll === 3) {
            text('You split the lesson into eight parts, and finish each part with a long questioning. ');
            show(s.girlname, '$girlname');
            text(' needs to stand up while answering, ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' back straight and ass bent outward. You punish each error with a light ');
            if (s.ownwhipstick >= 1) {
              text('lash');
            } else {
              text('belt lash');
            }
            text(' over ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(' butt. <br><br>');
            if (s.descroll3 === 1) {
              text(
                'Today, your round of lessons are all about computer hardware and how to repair electrical machines.',
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                'This lecture concerns scientific progress during the past 500 years – starting with the late industrial revolution. The questions ',
              );
              show(s.girlname, '$girlname');
              text(
                ' has to endure are tedious and boring, but involve excellent know-how in the understanding of technological evolution. ',
              );
            }
            text(' ');
            if (s.descroll3 >= 3) {
              text(
                'You focus mostly on late high-tech today including, but not limited to nanotechnology, fusion power cells and nuclear fission.',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 4) {
            text('You demand a lot from ');
            show(s.girlname, '$girlname');
            text(' today. After reading through some advanced material provided by ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' master, the ');
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            text(' has to explain the complete function and structures of what the books or magazines contain. ');
            if (s.descroll3 === 1) {
              text('For this lesson, ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' needs to grasp and figure out the reactions and procedures inside a fusion reactor.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                'Today’s learning is about grasping and understanding how a computer works, which includes software, hardware, and its power supply.',
              );
            }
            text(' ');
            if (s.descroll3 >= 3) {
              text(
                ' For this lesson, it’s mostly about understanding the inventions of combustion engines and other mechanical technology.',
              );
            }
            html('<br><br>');
            if (s.ownwhipstick >= 1) {
              text('Your cane leans against the ');
              if (t.sex === 0) {
                text("girl'");
              } else {
                text("guy'");
              }
              text('s desk during the entire lecture, ready to be lashed over ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' buttocks if you notice the slightest form of inattentiveness.');
            } else {
              text('Your belt lies neatly rolled on ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' desk during the entire lecture; ready to be used should you notice any signs of inattentiveness.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action7 === true) {
        text(' ');
        s.tempstamina -= 5;
        if (s.tempstamina <= 0) {
          s.tempstamina = 1;
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          if (s.action5 === true) {
            text(' ');
            s.descroll3 += 2;
            text(' ');
            if (s.descroll2 <= 2) {
              text(" Perhaps it's your disciplinary procedure or the ");
              if (t.sex === 0) {
                text("girl'");
              } else {
                text("guy'");
              }
              html('s outright fear – in either way, you <strong>succeed</strong> in chasing some new knowledge into ');
              show(s.girlnames, '$girlnames');
              text(' head. ');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              html(
                ' Your cruel lecture finally comes to an end and you <strong>succeed</strong>' +
                  ' in either scaring or hammering some new knowledge into ',
              );
              show(s.girlnames, '$girlnames');
              text(' head, despite a tremulous couple of hours. ');
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === false) {
            text(' ');
            if (s.descroll2 <= 2) {
              text(' ');
              show(s.girlname, '$girlname');
              html(
                ' stays attentive throughout most of the lesson, and <strong>manages</strong>' +
                  ' to stuff some new information into ',
              );
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' ');
              if (s.age <= 19) {
                text('young');
              }
              text(' head');
              if (t.npc.masterlove <= 9 && t.npc.willpower >= 5) {
                text(' - despite her apparent aversion toward you');
              }
              text('. ');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              html(' Your lesson is a <strong>success</strong>, and you find pleasure in noticing that ');
              show(s.girlname, '$girlname');
              text(
                " has stayed attentive during most of today's lecture – either out of respect, the will to learn, or from the sheer interest of scientific matters. ",
              );
            }
            text(' ');
          }
          html('<br><br>');
          s.av_tech += 1;
          t.temp += 1;
          if (s.descroll3 >= 4) {
            s.av_tech += 1;
            t.temp += 1;
          }
          if (s.traitperf >= 90) {
            s.av_tech += 1;
            t.temp += 1;
          }
          s.av_tech = setup.raanaInheritedClampV1564(t.npc, 'tech', s.av_tech, 130);
          t.temp = Math.max(0, s.av_tech - t.raanaTutorBeforeV1564);
          el('strong', {}, () => {
            show(s.girlnames, '$girlnames');
            text(' Science skill has increased by ');
            show(t.temp, '_temp');
            text(' point');
            if (t.temp >= 2) {
              text('s');
            }
            text('! ');
          });
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          if (s.action5 === false) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Unfortunately, ');
              show(s.girlname, '$girlname');
              html(' <b>fails</b> to increase ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' knowledge in science. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text("'s either yawning or staring blankly into space, with thoughts occupied elsewhere.");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Despite a genuine attempt at staying attentive during the first half-hour, ');
              show(s.girlname, '$girlname');
              text(' quickly falls into boredom and a state of constant distraction. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(' fiddles ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' nails, whirls ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' hair, or occupies ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              html(' growing restlessness with everything <em>but</em> the science lecture, which ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'s not finding interesting at all. ");
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                if (t.sex === 0) {
                  text('Her');
                } else {
                  text('His');
                }
                text(' resentment toward you might also negatively affect ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' willingness to listen.');
              }
              html('<br><div class="vdsmalltex"><br></div>');
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              html(' <b>fails</b> to raise ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' science skill.');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              text('You notice it right from the start: ');
              show(s.girlname, '$girlname');
              text(
                ' has no intention to listen or absorb anything of the beautiful scientific things you try to teach ',
              );
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text('. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              html(
                "'s distracted, bored, and restless throughout the entire lesson, and <b>fails</b>" +
                  ' to gain any knowledge other than perhaps the name of a technological component. ',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === true) {
            text(' ');
            if (s.descroll2 === 1) {
              show(s.girlname, '$girlname');
              text(' finds it hard to absorb all the stuff you try to teach ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(
                ', despite your threats of disciplinary actions. Finally, you have no other option than to use your ',
              );
              if (s.ownwhipstick >= 1) {
                text('whip');
              } else {
                text('belt');
              }
              text(' and force the ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(' to take a series of lashes, as you deem ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' unsuccessful in answering satisfactorily. ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'After failing to answer correctly during your second questioning, you have no other option than to use your ',
              );
              if (s.ownwhipstick >= 1) {
                text('cane');
              } else {
                text('belt');
              }
              text(' on ');
              if (t.sex === 0) {
                text('the poor girl');
              } else {
                text('guy');
              }
              text('. You force ');
              show(s.girlname, '$girlname');
              text(' to bend over and stick ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(
                ' ass out before executing a series of lashes that you hope will make the next lesson more attentive. ',
              );
            }
            text(' ');
            if (s.descroll2 >= 3) {
              show(s.girlname, '$girlname');
              text(' is hopeless. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              html(
                ' <b>fails</b>' +
                  " to absorb any essential knowledge from your lecture, either out of boredom, stubbornness, or stupidity. You've lashed ",
              );
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' buttocks at least a couple of times halfway through the lesson but the pain fails to change ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' attitude.');
            }
            s.whipmarks += 3;
            s.spankmarks += 2;
            html('<br><div class="vdsmalltex"><br></div>');
            if (s.willpower <= 0 || s.likesadist >= 40) {
              text(' Fortunately, your ');
              show(t.callit, '_callit');
              text(' is very obedient and understands that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' deserves every strike ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' tutor lands on ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' ass. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              html(' even says <em>thank you</em> after each lash and promises that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'ll do better next time. ");
              s.pain += 3;
              text(' ');
              s.humiliation += 2;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 39) {
              text(" It's been a tough session for your pupil, whose eyes are as red as ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' butt. ');
              show(s.girlname, '$girlname');
              text(' managed to pull through, however, and leaves ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              html(' desk shaking from pain and relief. <br><br>');
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              html(' <strong>Affection (-2)</strong> toward you has decreased! ');
              s.masterlove -= 2;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 1;
              text(' ');
              if (t.sex === 1) {
                s.scarefactor += 1;
              }
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 4;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 40 && s.likesadist <= 39) {
              text(' ');
              show(s.girlname, '$girlname');
              text(' is a tough nut to crack – ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(
                ' takes the first punishment, but utters a tirade of angry shouts and storms out from the classroom when you tell ',
              );
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(" it's time to receive ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' second beating. The lesson ends prematurely. ');
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              html(' <strong>Affection (-5)</strong> toward you has decreased! ');
              s.masterlove -= 5;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 1;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 3;
              text(' ');
              s.refuseclass = true;
              text(' ');
              s.whipmarks -= 2;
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
    text('  ');
    if (s.event === 4) {
      text(' ');
      if (s.action7 === false) {
        text(' ');
        if (s.action5 === false) {
          text(' ');
          if (s.descroll === 1) {
            text('Teaching ');
            show(s.girlname, '$girlname');
            text(" about domestic knowledge inside the very household that's employed ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(" creates a perfect classroom. Today's lesson includes a rundown of all the stuff ");
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(" needs to know, and it's more of an inspection than a real lecture. You stalk ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' like a cat when ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' cooks dinner, fluffs the pillows, cleans the living room carpet, and makes your bed.');
          }
          text(' ');
          if (s.descroll === 2) {
            text("Today's domestic class takes place in your ");
            if (s.kitchen === 1) {
              text('dilapidated');
            }
            if (s.kitchen >= 3) {
              text('fabulous');
            }
            text(' kitchen. ');
            show(s.girlname, '$girlname');
            text(' is about to try a couple of new recipes and read some magazines on spicing up the food ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text("'s obliged to cook each day.");
          }
          text(' ');
          if (s.descroll === 3) {
            text('This domestic class takes place at ');
            show(s.girlnames, '$girlnames');
            text(' bench, where you tell ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            html(
              ' to read a couple of magazines detailing suggestions and methods about tending to a home. <br><br>' +
                'The lesson concludes with a hearing, where the ',
            );
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            text(' will present improvements and recommendations about increasing ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(" household's opulence.");
          }
          text(' ');
          if (s.descroll === 4) {
            if (s.lessons === 1) {
              text(' As this is your second lecture for today, you and ');
              show(s.girlname, '$girlname');
              text(' focus on preparing dinner. You task the ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(
                ' with producing a fancy banquet, including not only the food but also setting the table, create festive decorations, and other details. ',
              );
            } else {
              text('A perfect maid should be able to fold perfectly - including ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(
                " master's wardrobe and bed, but also the many little things in a household, like the carpets, blankets, and pillows. That is your focus for today, and you task ",
              );
              show(s.girlname, '$girlname');
              text(' with creating "a perfect home" as ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' assignment. ');
            }
          }
          text(' ');
        }
        text(' ');
        if (s.action5 === true) {
          text(' ');
          if (s.descroll === 1) {
            if (s.lessons === 0) {
              text(" Today, you're instructing ");
              show(s.girlname, '$girlname');
              text(' about the tenure of a household – ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(
                " should know how to check the window locks, inspect the plumbing, and how to replace lamps and X-LED strips if they'd ever malfunction. You're doing it with sadistic scrutiny, and make sure ",
              );
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' understands that any sloppiness will be punished, either sexually or with the whip. ');
            } else {
              text("It's your last lesson for today, and it's almost dinner time. Therefore, you shove ");
              show(s.girlname, '$girlname');
              text(' to the kitchen and let ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              html(
                ' prepare a delicious feast under your supervision. <br><br>' +
                  'As a reminder that any sloppiness will face consequences, you occasionally ',
              );
              if (s.ownwhipstick >= 1) {
                text(' press your cane up between ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' legs when ');
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text("'s tending to the food.");
              } else {
                text('squeeze and slap ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' buttocks when ');
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text("'s standing at the kitchen sink.");
              }
              text(' ');
            }
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'A household member can never get too many lectures on recipes, and dinner preparations are best done from the heart, without using a cookbook. Therefore, you instruct ',
            );
            show(s.girlname, '$girlname');
            text(' to read up on many different dishes and later question ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' about their ingredients. For each error or mistake ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(" makes regarding the meal's composition, you write down one mark on a paper. ");
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(' knows that ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text("'ll later receive one lash for every mark that you've made during the lesson.");
          }
          text(' ');
          if (s.descroll === 3) {
            text('This lesson involves a total scrub-down of your ');
            if (s.bathroom <= 1) {
              text('dilapidated');
            }
            text(' bathroom and kitchen, and you aim to give ');
            show(s.girlname, '$girlname');
            text(' a good instruction in everything from taking care of plumbing to the use of strong detergents. ');
            if (s.edunaked === true) {
              text('This is a messy ordeal, but as the ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(' is already naked, you let ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' get right on it by handing out all necessary equipment from the cleaning closet. ');
            } else {
              text('You persuade ');
              if (t.sex === 0) {
                text('the girl');
              } else {
                show(s.girlname, '$girlname');
              }
              text('  to remove all ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' clothes except ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(
                ' underwear, as this is about to get messy, and later hand out necessary equipment from your cleaning closet.',
              );
            }
            text(' ');
            if (t.sex === 0) {
              text('She');
            } else {
              text('He');
            }
            text(' spends the first hour on ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' knees, scrubbing and wiping the tiled floor, the toilet seat, and ');
            if (s.bathroom === 1) {
              text('inside the shower cabin');
            } else {
              text('the inside of your bathtub');
            }
            text('. You then shove ');
            show(s.girlname, '$girlname');
            text(
              " to the kitchen where you go through everything technical that's behind the cupboards before you task ",
            );
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' with cleaning out the oven, ejecting and inserting the fluoride lamp, and sorting the trash.  ');
          }
          text(' ');
          if (s.descroll === 4) {
            text('Your current lesson focuses mostly on exterior chores in the yard, garden, and around your house. ');
            if (s.weatherroll <= 4) {
              text('Despite the obnoxious weather');
            } else {
              text('With the ');
              if (s.daycount <= 190) {
                text('sun');
              } else {
                text('stars');
              }
              text(' occasionally gleaming down over your heads');
            }
            text(', you go outside and start the domestic lecture by letting ');
            show(s.girlname, '$girlname');
            text(' dig through the earth in your garden');
            if (s.body <= 1) {
              text(', which is heavy work for a ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(' with such a weak frame');
            }
            text(". You're also instructing ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(
              " on checking the flood drains, lubricating the hinges on your gate, and other weekly maintenance chores that a good maid should know about. It's all done with ",
            );
            if (s.ownwhipstick >= 1) {
              text('your cane');
            } else {
              text('a twig');
            }
            text(' close at hand, and you make occasional sadistic remarks on lacing the ');
            if (t.sex === 0) {
              text("girl'");
            } else {
              text("guy'");
            }
            text("s butt if you'd ever find out ");
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text("'s broken something.");
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action7 === true) {
        text(' ');
        s.tempstamina -= 5;
        if (s.tempstamina <= 0) {
          s.tempstamina = 1;
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          if (s.action5 === true) {
            text(' ');
            s.descroll3 += 2;
            text(' ');
            if (s.descroll2 <= 2) {
              show(s.girlname, '$girlname');
              text(' is either terrified or very focused. In any case, your discipline pays off. The ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(' deepens ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' knowledge in domestic art.');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              if (s.likesadist >= 40) {
                text('Despite the growing arousal from being under constant threat of corporal punishment');
              } else {
                text('Despite the constant threat of corporal punishment');
              }
              text(', ');
              show(s.girlname, '$girlname');
              text(' maintains ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' focus and actually learns something from today’s class.');
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === false) {
            text(' ');
            if (s.descroll2 <= 2) {
              if (s.masterlove >= 10 && s.happiness >= 10 && s.scarefactor <= 2) {
                show(s.girlname, '$girlname');
                text(' actually finds the lesson fun, and listens carefully to everything you tell ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('him');
                }
                text('.');
              } else {
                text('Despite showing signs of resignation and contempt, ');
                show(s.girlname, '$girlname');
                text(" seems to appreciate parts of today's class. If not for ");
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(" own enjoyment, it's at least a distraction from the everyday gloominess ");
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text("'s expressed lately.");
              }
              text(' ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(' succeeds in absorbing some new bits of information that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' might put to practical use one day.');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              text('The final hearing was a success. ');
              show(s.girlname, '$girlname');
              text(
                " has paid attention during today's domestic class and absorbed some strains of useful knowledge that ",
              );
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' might put into practical use one day. ');
              if (s.masterlove <= 9) {
                if (t.sex === 0) {
                  text('She');
                } else {
                  text('He');
                }
                text("'s been able to do this despite ");
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' obvious resentment toward you.');
              }
            }
            text(' ');
          }
          html('<br><br>');
          s.av_domestic += 1;
          t.temp += 1;
          if (s.descroll3 >= 4) {
            s.av_domestic += 1;
            t.temp += 1;
          }
          if (s.traitperf >= 90) {
            s.av_domestic += 1;
            t.temp += 1;
          }
          s.av_domestic = setup.raanaInheritedClampV1564(t.npc, 'domestic', s.av_domestic, 130);
          t.temp = Math.max(0, s.av_domestic - t.raanaTutorBeforeV1564);
          el('strong', {}, () => {
            show(s.girlnames, '$girlnames');
            text(' Domestic skill has increased by ');
            show(t.temp, '_temp');
            text(' point');
            if (t.temp >= 2) {
              text('s');
            }
            text('! ');
          });
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          if (s.action5 === false) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Despite your show of patience and kindness, ');
              show(s.girlname, '$girlname');
              html(' yawns through most of the lecture, and <b>fails</b> to absorb any useful knowledge. ');
              if (s.masterlove <= 9 && s.happiness >= 10) {
                text("It's probably due to ");
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(" resentment toward you, which creates a barrier that's hard to penetrate.");
              }
              if (s.happiness <= 9) {
                text('Your ');
                show(t.callit, '_callit');
                text(
                  "'s gloomy, depressed state has probably something to do with it; it's no lie that your recent abuse makes it hard for the ",
                );
                if (t.sex === 0) {
                  text('girl');
                } else {
                  text('guy');
                }
                text(' to focus.');
              }
            }
            text(' ');
            if (s.descroll2 === 2) {
              show(s.girlname, '$girlname');
              text(' seems occupied elsewhere for the entirety of your domestic class. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(' does ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              html(' assignments, but <b>fails</b> to absorb any useful knowledge. ');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              text('After less than thirty minutes, ');
              show(s.girlname, '$girlname');
              html(' <b>fails</b> to maintain ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' focus, and you catch ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(
                ' frequently drifting away, occupied with thoughts that have nothing to do with the contents of your domestic class. ',
              );
              if (t.sex === 0) {
                text('her');
              } else {
                text('His');
              }
              text(' household skills have not improved the slightest. ');
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === true) {
            text(' ');
            if (s.descroll2 === 1) {
              text('The domestic lecture becomes a dreadful experience for ');
              show(s.girlname, '$girlname');
              text(
                ', who fails to stay attentive enough to make her presence satisfactory. You enact corporal punishment on a couple of occasions, and the ',
              );
              if (t.sex === 0) {
                text("girl'");
              } else {
                text("guy'");
              }
              text('s ass has turned markedly red mid-way through the class.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('As the ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              html(
                ' <b>fails</b>' +
                  ' again and again to stay attentive in a satisfactory way, you have no other option than to lash ',
              );
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' buttocks with your ');
              if (s.ownwhipstick >= 1) {
                text('cane');
              } else {
                text('belt');
              }
              text(
                '. The lecture continues to spiral into a dreadful soup of pain and humiliation, as the beating pushes ',
              );
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' focus away completely. ');
              if (s.likesadist >= 35) {
                text('On a sexual level, however, the experience seems more welcomed than feared.');
                if (s.skillroll <= 20) {
                  s.likesadist += 1;
                }
              }
            }
            text(' ');
            if (s.descroll2 >= 3) {
              show(s.girlname, '$girlname');
              text(' is not the attentive pupil you require ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' to be, and you have to use your ');
              if (s.ownwhipstick >= 1) {
                text('cane');
              } else {
                text('belt');
              }
              text(' on the ');
              if (t.sex === 0) {
                text("girl'");
              } else {
                text("guy'");
              }
              text('s ass to steer ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' concentration toward a more desired path. However, ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              html(' <b>fails</b> to absorb any new knowledge. ');
            }
            s.whipmarks += 4;
            s.spankmarks += 2;
            html('<br><div class="vdsmalltex"><br></div>');
            if (s.willpower <= 0 || s.likesadist >= 40) {
              text(' As the obedient ');
              show(t.callit, '_callit');
              text(' ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' is, ');
              show(s.girlname, '$girlname');
              text(' sticks ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' ass out each time you declare it’s time for a correction, and ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' even thanks you for each lash. ');
              s.pain += 3;
              text(' ');
              s.humiliation += 2;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 39) {
              text(' ');
              show(s.girlname, '$girlname');
              text(' doesn’t agree that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' deserves this, so you have to drag ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' into position or lash ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' from a distance when you want to correct ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' behavior with your ');
              if (s.ownwhipstick >= 1) {
                text('cane');
              } else {
                text('belt');
              }
              text('. Your ');
              show(t.callit, '_callit');
              html("'s <strong>Affection (-3)</strong> toward you has decreased! ");
              s.masterlove -= 3;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 1;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 4;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 40 && s.likesadist <= 39) {
              text(' ');
              show(s.girlname, '$girlname');
              text(' becomes more and more agitated for each correction you execute on ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' body, until ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' finally explodes in a bout of anger and storms away, ending the session prematurely. Your ');
              show(t.callit, '_callit');
              html("'s <strong>Affection (-6)</strong> toward you has decreased! ");
              s.masterlove -= 6;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 1;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 3;
              text(' ');
              s.refuseclass = true;
              text(' ');
              s.whipmarks -= 2;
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
    if (s.event === 5) {
      text(' ');
      if (s.action7 === false) {
        text(' ');
        if (s.descroll <= 3) {
          text(' ');
          if (s.weatherroll <= 4) {
            text('Despite the pouring rain');
          }
          if (s.weatherroll === 5) {
            text('Under the threat of dark clouds');
          }
          if (s.weatherroll >= 6 && s.daycount <= 190) {
            text('With the sun shining above your heads');
          }
          if (s.weatherroll >= 6 && s.daycount >= 191) {
            text('With stars glistering above');
          }
          text(', the two of you move out into your yard for a long bout of acrobatics training. ');
        }
        text(' ');
        if (s.action5 === false) {
          text(' ');
          if (s.descroll === 1) {
            html(
              '<br><br>' +
                "Today, you choose a grassy spot in the corner to practice backflips and advanced somersaults. You're also focusing on stretching and increasing your pupil’s placidity by doing some semi-advanced exercises. ",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text('You decide to instruct ');
            show(s.girlname, '$girlname');
            html(
              ' through the eight sessions of <b>The fiery maiden</b>' +
                ', a popular training program at Whitehaven Academy. Completing all eight is a sign that a pupil has reached a state of acrobatic mastery. The first sessions include simple placidity, stretching, and somersaults, but each new session transforms into something more advanced up until the final eighth level.',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            html('<br><br>This session focuses on combat acrobatics and includes practicing the ');
            if (t.sex === 0) {
              text("girl'");
            } else {
              text("guy'");
            }
            text("s reflexes and ability to dodge incoming blows. It's tough, and ");
            show(s.girlname, '$girlname');
            text(' becomes bruised early on, even as you try not to cause ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' any serious injuries.');
          }
          text(' ');
          if (s.descroll === 4) {
            text('You decide to let ');
            show(s.girlname, '$girlname');
            text(' do ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' acrobatics training inside today, focusing on increasing ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' placidity. The first hour is all about stretching and expanding ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' ');
            if (s.body <= 2) {
              text('already slender');
            }
            text(" hips' flexibility before you move on to endurance training and telling ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' to do flips and elastic dance moves in your living room.');
            if (s.edunaked === true) {
              html('<br><br>');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(
                "'s performing the entire session naked and you're having a hard time controlling yourself while watching ",
              );
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' sweat-covered body moving around.');
            }
          }
          text(' ');
        }
        text(' ');
        if (s.action5 === true) {
          text(' ');
          if (s.descroll === 1) {
            text('On a secluded spot, filled with sharp gravel, you intend to drill ');
            show(s.girlname, '$girlname');
            html(
              ' through the eight sessions of <b>The fiery maiden</b>' +
                ", not accepting anything else than one hundred and ten percent. You make it clear that you'll punish any signs of hesitation, and you enhance your threat by fiddling and swinging ",
            );
            if (s.ownwhipstick >= 1) {
              text('a cane');
            } else {
              text('a twig');
            }
            text(' in your hands as you instruct the ');
            if (s.age <= 19) {
              text('young');
            }
            text(' girl.');
          }
          text(' ');
          if (s.descroll === 2) {
            html('<br><div class="tex10px"><br></div>In a secluded corner, you start drilling ');
            show(s.girlname, '$girlname');
            html(
              ' through the meticulous <b>Prancing horse</b>' +
                ', a cruel training method used to shape slaves into elite acrobats. ',
            );
            if (t.sex === 0) {
              text('The girl');
            } else {
              show(s.girlname, '$girlname');
            }
            text(' does a series of moves and you continuously harass ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' with lashes and rough nudges to keep ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(
              ' body from diverting away from the millimeter-precise dance. Your pupil has to pull through an exhaustively long campaign before finally getting a chance to wind down.',
            );
            s.phorse = true;
          }
          text(' ');
          if (s.descroll === 3) {
            text('You want ');
            show(s.girlname, '$girlname');
            text(' to focus on refining what is beautiful in acrobatics by practicing pirouettes and working ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(
              " arms, hands and back in unison to create that air of fairy-magic that presents itself when a skilled acrobat performs. It's all done under direct threat of sexual and corporal punishment, as you grab, grope, and harass the ",
            );
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            text(' as soon as you spot the slightest error in ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' training.');
          }
          text(' ');
          if (s.descroll === 4) {
            text('You decide to execute an acrobatics class inside your living room and start the lesson by letting ');
            show(s.girlname, '$girlname');
            text(
              ' go through a tedious warmup, involving a humiliating stretching session, in which you repeatedly grope ',
            );
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(
              ' inner thighs under the disguise of applying massage. <br><div class="vdsmalltex"><br></div>' +
                'As the lecture commences, you allow ',
            );
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' to practice ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' general agility, with your hands continuously messing around over ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' private parts. You aim to increase the ');
            if (t.sex === 0) {
              text("girl'");
            } else {
              text("guy'");
            }
            text('s physical dexterity as much as you want to train ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' into accepting that ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' body belongs to you.');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action7 === true) {
        text(' ');
        s.tempstamina -= 10;
        if (s.tempstamina <= 0) {
          s.tempstamina = 1;
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          if (s.edunaked === true) {
            s.humiliation += 2;
          }
          text(' ');
          if (s.action5 === true) {
            text(' ');
            s.descroll3 += 2;
            text(' ');
            if (s.descroll2 <= 2) {
              if (s.phorse === true) {
                show(s.girlname, '$girlname');
                text(' succeeds in adapting ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' body and mind to the harrowing experience and molds ');
                if (t.sex === 0) {
                  text('herself');
                } else {
                  text('himself');
                }
                text(' into a better acrobat during today’s session. ');
              } else {
                text("The agony and humiliation finally pay off. Today's session molds ");
                show(s.girlname, '$girlname');
                text(' into a better acrobat and ');
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text(' does ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' final stretch feeling a bit more flexible than before.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              if (s.phorse === true) {
                text("It's live or die. ");
                show(s.girlname, '$girlname');
                html(' adapts to the exhausting experience of <strong>The prancing horse</strong> by sharpening ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' senses enough to perform well over your expectations. ');
              } else {
                text('Despite the dominating treatment from ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' trainer, ');
                show(s.girlname, '$girlname');
                text(' adapts and pulls through the ordeal with excellence. ');
              }
              text(' ');
            }
            text(' ');
            if (s.masterlove <= 12) {
              text('There is still a lingering sense of tenseness between the two of you, however, and ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' talks very little about ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' experience after the training lesson is over.');
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === false) {
            text(' ');
            if (s.descroll2 <= 2) {
              text('Both of you have a nice flow today, ');
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text('despite the ');
                if (t.sex === 0) {
                  text("girl'");
                } else {
                  text("guy'");
                }
                text('s resentment over your recent behavior, ');
              }
              text('and you notice how ');
              show(s.girlname, '$girlname');
              text(' finds the training both fun and relaxing. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(' pulls through with excellence and sharpens ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(" body's agility by a small degree.");
            }
            text(' ');
            if (s.descroll2 >= 3) {
              show(s.girlname, '$girlname');
              text(' is enjoying it');
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text(', despite the recent mishaps between the two of you');
              }
              text(', and ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' performs well over expectations, causing a noticeable improvement in ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' agility.');
            }
            text(' ');
          }
          html('<br><br>');
          s.av_acro += 1;
          t.dexroll = random(5, 99);
          t.dexroll -= s.av_dex;
          if (t.dexroll >= 1) {
            s.av_dex += 1;
            t.dextoo = true;
          }
          t.stamroll = random(1, 100);
          t.stamroll -= s.maxstamina;
          if (s.maxstamina <= 99 && t.stamroll >= 1) {
            t.stamup = true;
            s.maxstamina += 1;
          }
          if (s.traitperf >= 90 && s.av_acro <= 119) {
            s.av_acro += 1;
            t.oka = true;
          }
          s.av_acro = setup.raanaInheritedClampV1564(t.npc, 'acro', s.av_acro, 130);
          if (s.edunaked === true) {
            s.humiliation += 2;
          }
          show(s.girlnames, '$girlnames');
          text(' ');
          el('strong', {}, () => {
            text('Acrobatics skill (');
            if (t.oka === true) {
              text('+2');
            } else {
              text('+1');
            }
            text(')');
          });
          text(' ');
          if (t.stamup === true) {
            html(' and <strong>STAMINA (+1)</strong> ');
            if (t.dextoo !== true) {
              text('have');
            }
          }
          text(' ');
          if (t.dextoo === true) {
            html('and <strong>DEXTERITY (+1)</strong> have');
          } else if (t.stamup !== true) {
            text('has');
          }
          text(' increased! ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          if (s.action5 === false) {
            text(' ');
            if (s.descroll2 === 1) {
              show(s.girlname, '$girlname');
              html(' is unfocused today and <b>fails</b> to perform adequately. Your ');
              show(t.callit, '_callit');
              text("'s skill in acrobatics remains unchanged");
              if (s.maxstamina <= 79) {
                text(', but the exhausting workout has increased ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                html(' <strong>STAMINA (+1)</strong>.');
                s.maxstamina += 1;
              } else {
                text('.');
              }
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('However, ');
              show(s.girlname, '$girlname');
              html(' <b>fails</b> to perform convincingly, and you grow more and more disappointed over ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              html(' lack of devotion. <br><br>The ');
              if (t.sex === 0) {
                text("girl'");
              } else {
                text("guy'");
              }
              text('s mind seems occupied elsewhere and ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'s not able to maintain that focus needed to develop ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' acrobatic skills.');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              show(s.girlname, '$girlname');
              text(' makes no lasting progress as ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              html("'s too unfocused on today's lesson, and thus <b>fails</b> to increase ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' acrobatics skill. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(' does ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' jumps and stretches ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              html(' legs properly, but the <em>spirit</em> is really never there.');
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === true) {
            text(' ');
            if (s.descroll2 === 1) {
              if (s.phorse === true) {
                text('Unfortunately, ');
                show(s.girlname, '$girlname');
                text(' cannot control ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(
                  ' body well enough to endure the pain and humiliation involved in such an advanced training session. You must have slapped ',
                );
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('him');
                }
                text(' at least fifty times, and ');
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text('’s only managed to exhaust ');
                if (t.sex === 0) {
                  text('herself');
                } else {
                  text('himself');
                }
                text(', without gaining any new insights.');
              } else {
                show(s.girlname, '$girlname');
                text(
                  ' is too unfocused to endure your high-demanding acrobatics workout, and the entire ordeal plummets down to a crying standstill as the pain and exhaustion overwhelms ',
                );
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('him');
                }
                text(' completely. ');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(' ');
              if (s.phorse === true) {
                text('Your act demands the impossible from ');
                show(s.girlname, '$girlname');
                text(', and ');
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text(
                  " cannot muster the strength needed to do all the acrobatic stunts and withstand your whip simultaneously. You've covered ",
                );
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(
                  ' ass and inner thighs with light-red marks after dealing almost twenty lashes during the first two hours. ',
                );
                if (t.sex === 0) {
                  text('The girl');
                } else {
                  show(s.girlname, '$girlname');
                }
                html(" hasn't learned anything new, and <b>fails</b> to increase ");
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' acrobatic skills. ');
                s.whipmarks += 5;
              } else {
                text('Your acrobatics class transforms into a bout of agony and tears. ');
                show(s.girlname, '$girlname');
                text(" isn't performing adequately, and all your attempts to physically steer ");
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('him');
                }
                html(' into a more focused body stance <b>fails</b> completely. ');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              text(' ');
              if (s.phorse === true) {
                show(s.girlname, '$girlname');
                text(" tries really hard at first, and you're somewhat impressed that ");
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text("'s pushing ");
                if (t.sex === 0) {
                  text('herself');
                } else {
                  text('himself');
                }
                text(' almost all the way. However, when you correct ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' stances with your whip, the pain makes ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('him');
                }
                text(' slip, and the agony overtakes ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('him');
                }
                text(' completely, causing a quick deterioration in focus. ');
                if (t.sex === 0) {
                  text('She');
                } else {
                  text('He');
                }
                text(' never regains what ');
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                html(' had an hour before and <b>fails</b> to increase ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' acrobatics skill. ');
              } else {
                show(s.girlname, '$girlname');
                text(' has trouble finding ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(" focus. It's either a lack of spirits, ");
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' shortage in devotion to the art of acrobatics, or the growing pain from having to taste your ');
                if (s.ownwhipstick >= 1) {
                  text('cane');
                } else {
                  text('belt');
                }
                text(" over and over again. After one hour, you've striped ");
                show(s.girlnames, '$girlnames');
                text(' ass red with over twenty lashes in total. ');
                s.whipmarks += 5;
              }
              text(' ');
            }
            s.whipmarks += 3;
            s.spankmarks += 2;
            html('<br><div class="vdsmalltex"><br></div>');
            if (s.willpower <= 0 || s.likesadist >= 40) {
              text(' ');
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              text(' acknowledges ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' lacking ambition, however. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(' sticks ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' ass out and takes whatever punishment you think ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' deserves. ');
              s.pain += 3;
              text(' ');
              s.humiliation += 2;
              text(' ');
              if (s.edunaked === true) {
                s.humiliation += 2;
              }
              text(' ');
            }
            text(' ');
            if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 39) {
              text(' Despite ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(" master's cruel tutorship, the ");
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(' pushes through. But just barely. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text("'s panting heavily from pain and exhaustion when you throw one last tirade of disappointment at ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(" during the lesson's conclusion. ");
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              html(' <strong>Affection (-2)</strong> toward you has decreased! ');
              s.masterlove -= 2;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 1;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 4;
              text(' ');
              if (s.edunaked === true) {
                s.humiliation += 2;
              }
              text(' ');
            }
            text(' ');
            if (s.willpower >= 40 && s.likesadist <= 39) {
              text(' ');
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              text(' cannot take the way you try to lecture ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(
                ' and ends the session prematurely by storming away, shouting and cursing at your neglect and cruelty. ',
              );
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              html(' <strong>Affection (-6)</strong> toward you has decreased! ');
              s.masterlove -= 6;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 2;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 3;
              text(' ');
              s.whipmarks -= 2;
              text(' ');
              s.refuseclass = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      delete s.phorse;
      text(' ');
    }
    text(' ');
    if (s.event === 6) {
      text(' ');
      if (s.action7 === false) {
        text(' ');
        if (s.action5 === false) {
          text(' ');
          if (s.descroll === 1) {
            text('You let ');
            show(s.girlname, '$girlname');
            text(' move through a classical set of ballet dancing today');
            if (s.edunaked === true) {
              text(' - completely naked, which will allow you to observe ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' muscular motions more thoroughly');
            } else {
              text(', hoping that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'ll refine ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' agility even better');
            }
            text('.');
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'This lesson involves a mixed set of dancing, starting with the basics of ballet for warmup, classic pop-dance as the main act and concluding with ',
            );
            if (t.npc.age >= 18 && t.npc.sex === 0 && t.npc.mychild !== true) {
              text('a couple of erotic numbers – ');
              if (s.edunaked === true) {
                text('which excite you enormously because of ');
                show(s.girlnames, '$girlnames');
                text(' nakedness');
              } else {
                text("during which you're having trouble hiding a growing hard-on in your pants");
              }
            } else {
              text('a plasticity session');
            }
            text('.');
          }
          text(' ');
          if (s.descroll === 3) {
            text("You've scheduled the highly popular contemporary dance style for this lesson and let ");
            show(s.girlname, '$girlname');
            text(' start right away with an intense warmup.');
            if (t.blocksex !== true) {
              html('<br><br>');
              if (s.edunaked === true) {
                text('Seeing ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(
                  " naked body wringing itself is a massive turn-on and you're having trouble controlling yourself from steering this into a sexual act instead of the training session you meant for it to be",
                );
              } else {
                text(' Watching ');
                show(s.girlnames, '$girlnames');
                text(' muscles play underneath ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' skin as ');
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text(' does ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(
                  ' careful movements is as beautiful as it is sexually exciting, causing yourself a momentary loss in focus',
                );
              }
              text(
                '. The act grows more intense later on, and you guide your pupil through a long session of dancing that eventually covers ',
              );
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' panting body in sweat.');
            }
          }
          text(' ');
          if (s.descroll === 4) {
            if (t.blocksex !== true) {
              text('A ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(
                " can come a long way after mastering the art of erotic dance, which is on the schedule for today's class. ",
              );
              if (s.edunaked === true) {
                text(' Thankfully, ');
                show(s.girlname, '$girlname');
                text(' is already naked and have no further needs to dress up or expose ');
                if (t.sex === 0) {
                  text('herself');
                } else {
                  text('himself');
                }
              } else {
                text(' You convince ');
                show(s.girlname, '$girlname');
                text(' to wear just ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' underwear, pressing on the importance of feeling comfortable with ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' body exposed during a performance');
              }
              text('. For the next two and a half hours, your ');
              show(t.callit, '_callit');
              text(' churns ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' body in unison to a list of popular teen-songs, ');
              if (t.sex === 0) {
                text('which gives you an inevitable and rather disturbing hardon');
              } else {
                text('which creates a rather odd "bro moment" between the two of you');
              }
              text('. ');
              if (s.descroll2 <= 2) {
                text('After a short break, you finish up by letting ');
                show(s.girlname, '$girlname');
                text(' do some classic belly-dancing in the center of your living room');
              } else {
                text(' After a much-needed break, you try to get a bit more physical by letting ');
                show(s.girlname, '$girlname');
                text(' do some twerking, with your hands guiding ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' movements carefully');
              }
            } else {
              text("Today's class is all about plasticity and its importance in tuning ");
              show(s.girlnames, '$girlnames');
              text(' skills in many different kinds of dancing techniques');
            }
            text('.');
          }
          text(' ');
        }
        text(' ');
        if (s.action5 === true) {
          text(' ');
          if (s.descroll === 1) {
            text("Ballet is on the schedule for today and it's under constant supervision by your ");
            if (s.ownwhipstick >= 1) {
              text('dreadful cane');
            } else {
              text('belt');
            }
            text(", that's ready to guide the ");
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            text(" should the need arise. You're also very physical during the lecture and shamefully grope ");
            show(s.girlnames, '$girlnames');
            text(' body or lash ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' ass when you spot an error or mistake. ');
            if (s.edunaked === true) {
              if (s.likesadist <= 39) {
                text('If the ordeal of ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(" sadistic tutor wasn't enough, ");
                show(s.girlname, '$girlname');
                text(' also has to perform the entire session naked.');
              } else {
                if (t.sex === 0) {
                  text('Her');
                } else {
                  text('His');
                }
                text(' forced nudity transforms the class into an erotic swirl, as ');
                show(s.girlname, '$girlname');
                text(' becomes more and more excited over ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' exposed state. In the end, ');
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text(' almost begs you to force yourself over ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('him');
                }
                text(' and put an end to the build-up of restrained lust. ');
              }
            }
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "Today's class is a nightmare, as you declare that erotic dance is on the schedule, and that you'll expect nothing else than total, sexual submission from your student. ",
            );
            if (s.edunaked === true) {
              show(s.girlnames, '$girlnames');
              text(' nudity fits the bell perfectly and you shove ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' into action right away by pushing ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' out in the middle of your living room.');
            } else {
              text('Before starting, you force ');
              show(s.girlname, '$girlname');
              text(' to wear nothing more than ');
              if (t.sex === 0) {
                text('her panties and bra');
              } else {
                text('his underwear');
              }
              text(', as bodily exposure is a vital part to embrace when it comes to performing on stage.');
            }
            text(
              ' The lecture quickly transforms into an orgy of excessive groping and sexual molestation, as your hands are everywhere trying to correct and embrace the ',
            );
            if (t.sex === 0) {
              text("girl'");
            } else {
              text("guy'");
            }
            text('s muscular thighs and waist, with the purpose of increasing ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' skill and decreasing ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' sexual integrity. ');
          }
          text(' ');
          if (s.descroll === 3) {
            show(s.girlname, '$girlname');
            text(" won't get away easy. You aim to drill ");
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' hard and expect nothing else than ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(
              ' uttermost perseverance. The class contains a mix of contemporary dance and ballet, starting right after a tedious warmup that leaves the ',
            );
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            text(
              ' exhausted and glistering from sweat before the actual dancing begins. With shouts, threats, and scolding words, you then push ',
            );
            show(s.girlname, '$girlname');
            text(' through a hellish act that repeatedly brings ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' close to collapsing. ');
            if (s.edunaked === true) {
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              text(" doesn't even have time pondering over ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' humiliating nudity – ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' just wants the lesson to be over.');
            }
          }
          text(' ');
          if (s.descroll === 4) {
            text('You leave the initiative to ');
            show(s.girlname, '$girlname');
            text(', and let ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('him');
            }
            text(' show you what ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            html("'s learned so far when it comes to the art of dancing.<br><br>");
            if (s.av_dancing <= 24) {
              text("You're not impressed. ");
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              text(' lacks the foundation of good performance and does most of ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' steps without soul or real effort. You let ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' know your disappointment when your ');
              if (s.ownwhipstick >= 1) {
                text('cane');
              } else {
                text('belt');
              }
              text(' lands over ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' buttocks, together with a tirade of scolding words. ');
            } else {
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              text(" has some experience, and you're satisfied to observe that ");
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'s managed to increase ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' skill while under your supervision. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(' has a light air about ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(', and ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' dancing looks natural and eye-pleasing. Despite this, you correct some of ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' mistakes and let ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' know that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'s still far from perfection.");
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action7 === true) {
        text(' ');
        s.tempstamina -= 10;
        if (s.tempstamina <= 0) {
          s.tempstamina = 1;
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          if (s.action5 === true) {
            text(' ');
            s.descroll3 += 2;
            text(' ');
            if (s.descroll2 <= 2) {
              text('Your unforgiving methods pay off. ');
              show(s.girlname, '$girlname');
              text(' takes heed to many of your commands and absorbs them like a young child learning to speak.');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              text("Sometimes, a drillmaster is a dancer's best tutor. ");
              show(s.girlname, '$girlname');
              text(' adapts to your cruelty and turns the horrible experience into an academy of learning. ');
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === false) {
            text(' ');
            if (s.descroll2 <= 2) {
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              text(' seems to really enjoy dancing and uses the occasion to stretch, improve, and push ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' agility into new boundaries. ');
              if (s.masterlove >= 10 && s.scarefactor <= 0) {
                if (t.sex === 0) {
                  text('She');
                } else {
                  text('He');
                }
                text(
                  ' smiles at you at the end of the class, and ask if the two of you could do this again sometime. Hopefully very soon!',
                );
              } else {
                text('Despite the tenseness between the two of you, ');
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text(' gives you a nod of approval as the lecture concludes.');
                s.masterlove += 2;
                text(' ');
              }
              text('   ');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              text('The lesson has made ');
              show(s.girlname, '$girlname');
              text(' happy, and ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' breaks out laughing and smiling on several occasions during the two-hour run. This doesn’t stop ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' from learning, though, and you rejoice when you spot several improvements in ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' performance.');
              s.happiness += 3;
              s.masterlove += 1;
              s.stress -= 2;
              if (s.stress <= 0) {
                s.stress = 0;
              }
            }
            text(' ');
          }
          html('<br><br>');
          s.av_dancing += 1;
          t.temp += 1;
          if (s.descroll3 >= 4) {
            s.av_dancing += 1;
            t.temp += 1;
          }
          if (s.traitperf >= 90) {
            s.av_dancing += 1;
            t.temp += 1;
          }
          s.av_dancing = setup.raanaInheritedClampV1564(t.npc, 'dancing', s.av_dancing, 130);
          t.temp = Math.max(0, s.av_dancing - t.raanaTutorBeforeV1564);
          t.stamroll = random(1, 100);
          t.stamroll -= s.maxstamina;
          if (s.maxstamina <= 99 && t.stamroll >= 1) {
            t.stamup = true;
            s.maxstamina += 1;
          }
          show(s.girlnames, '$girlnames');
          el('strong', {}, () => {
            text(' Dancing skill (+');
            show(t.temp, '_temp');
            text(')');
          });
          text(' ');
          if (t.stamup === true) {
            html('and <strong>STAMINA (+1)</strong> have');
          } else {
            text('has');
          }
          text(' increased! ');
          if (s.descroll3 >= 3 && s.av_per <= 59) {
            html('<br>');
            if (t.sex === 0) {
              text('Her');
            } else {
              text('His');
            }
            html(' <strong>Performance skill (+1)</strong> has also increased!');
            s.av_per += 1;
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          if (s.action5 === false) {
            text(' ');
            if (s.descroll2 === 1) {
              show(s.girlname, '$girlname');
              text(' lacks enough focus to improve ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' technique, and ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              html(" <b>fails</b> to absorb anything special from today's dancing class. ");
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              text(' leaves the room with nothing more than a tired and aching body.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("It's a good workout but ");
              show(s.girlname, '$girlname');
              text(' only maintains ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              html(' skills, and <b>fails</b> to improve or absorb any new techniques. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(' leaves the room exhausted, searching for a place to lie down and rest.');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              text('The session is exhausting and surely increases ');
              show(s.girlnames, '$girlnames');
              html(' endurance by a small degree. <br><br>Unfortunately, you cannot observe any improvements in ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' dancing techniques. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text("'s either too unfocused or too tired to add that extra spirit needed to sharpen ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' bodily motions. ');
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                text("You're quite sure that the ");
                if (t.sex === 0) {
                  text("girl'");
                } else {
                  text("guy'");
                }
                text('s resentment toward you has something to do with ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' faltering progress as well. ');
              }
              text(' ');
              if (s.edunaked === true) {
                if (s.likesadist <= 14) {
                  text('Doing the entire lesson naked also added a flavor of awkwardness that probably affected ');
                  if (t.sex === 0) {
                    text('her');
                  } else {
                    text('him');
                  }
                  text(' negatively.');
                } else {
                  text('The fact that the ');
                  if (t.sex === 0) {
                    text('girl');
                  } else {
                    text('guy');
                  }
                  text(
                    ' has been naked during your lecture also added a sexual nervousness to the session, as much arousing as it was humiliating; but certainly distracting enough to affect ',
                  );
                  if (t.sex === 0) {
                    text('her');
                  } else {
                    text('him');
                  }
                  text(' negatively.');
                }
                text(' ');
              }
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === true) {
            text(' ');
            if (s.descroll2 === 1) {
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              text(" isn't mentally strong enough to withstand the brutality of your lecture and ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(
                " faltering focus forces you to increase your pressure as the lecture proceeds. After one hour, you've striped ",
              );
              show(s.girlnames, '$girlnames');
              text(' ');
              if (s.age <= 19) {
                text('teenage');
              }
              text(" ass with several red lines, and you've scolded ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' at least a dozen times. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              html(' <b>fails</b> completely to absorb anything more than the sting of your ');
              if (s.ownwhipstick >= 1) {
                text('whip');
              } else {
                text('belt');
              }
              text('.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              if (s.likesadist >= 40) {
                text('With shivers of arousal running through ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' body');
              } else {
                text('With tears streaming down ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' face');
              }
              text(', ');
              show(s.girlname, '$girlname');
              text(
                ' tries to keep up with your savage pace, but halters after just fifteen minutes. The following hours are an exhibition of ',
              );
              if (s.likesadist <= 39) {
                text('agony and resignation, as ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' failure forces you to enact corporal punishment in an attempt to get the ');
                if (t.sex === 0) {
                  text('girl');
                } else {
                  text('guy');
                }
                text(' on the right track again.');
              } else {
                text('pain and screams, but also a pleasurable sexual lust, as ');
                show(s.girlname, '$girlname');
                text(' finds your rather generous whipping exciting.');
              }
              text(' In the end, you conclude that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              html("'s <b>failed</b> to absorb any new techniques");
              if (s.likesadist >= 40) {
                text(', however');
              }
              text('.');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              html(' <b>fails</b> to keep up with your relentless pace and succumbs to the pain of your ');
              if (s.ownwhipstick >= 1) {
                text('whip');
              } else {
                text('belt');
              }
              text(", as you're forced to punish ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his ');
              }
              text(" lack of devotion and respect. It's not a pretty sight, as ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' ');
              if (s.edunaked === true) {
                text('naked');
              }
              text(' butt shines from several red lines even before the first hour has passed. ');
              if (s.likesadist >= 40) {
                text("However, you've managed to wake a continuous shiver of sexual lust, as ");
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text("'s obviously having trouble hiding ");
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' love for getting ass-whipped. ');
              }
            }
            s.whipmarks += 3;
            s.spankmarks += 2;
            html('<br><div class="vdsmalltex"><br></div>');
            if (s.willpower <= 0 || s.likesadist >= 40) {
              text(' ');
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              text(' knows that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'s done far from what's expected from ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' and welcomes each lash ');
              if (t.npc.likesadist <= 39) {
                text('by obediently stretching');
                if (t.sex === 0) {
                  text(' her');
                } else {
                  text(' his');
                }
                text(' ass out');
              } else {
                text('with thankfulness and an outstretched ass');
              }
              text('. ');
              s.pain += 3;
              text(' ');
              s.humiliation += 2;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 39) {
              text(' ');
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              text(
                ' pushes through, but just barely, and sighs from relief when you declare that the lesson is over. ',
              );
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              text(' eyes are as red as ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' ass, and ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' leaves the room after giving you a hateful glare.  ');
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              html(' <strong>Affection (-2)</strong> toward you has decreased! ');
              s.masterlove -= 2;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 1;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 4;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 40 && s.likesadist <= 39) {
              text(' You reach the limit of what the ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(' can handle after giving ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' ass one lash too many. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(
                ' screams in anger and storms out from the room, ending the lecture prematurely after only an hour has passed. ',
              );
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              html(' <strong>Affection (-6)</strong> toward you has decreased! ');
              s.masterlove -= 6;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 2;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 3;
              text(' ');
              s.refuseclass = true;
              text(' ');
              s.whipmarks -= 2;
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
    text('  ');
    if (s.event === 7) {
      text(' ');
      if (s.action7 === false) {
        text(' ');
        if (s.action5 === false) {
          text(' ');
          if (s.descroll === 1) {
            text(
              "Today's lecture is all about building armies and setting up supply chains between off-city installations. You lecture ",
            );
            show(t.girlname, '_girlname');
            text(
              ' about vanguard deployment, cost-efficiency strategies and other factors involving a large business empire that has to fend off external threats.',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'You dive deep into the mathematical part of building a household – using spreadsheets, calculation formulas and how to balance incomes and expenditures. ',
            );
          }
          text(' ');
          if (s.descroll >= 3) {
            html(
              "Today's administration lecture touches on a wide variety of subjects ranging from negating expenditures to recruiting the right type of people for transporting goods between production facilities and the main household. You also spend an hour debating the best way to set up ledgers in a <em>" +
                'universal way</em> that can be used between different foremen and ranch masters.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.action5 === true) {
          text(' ');
          if (s.descroll === 1) {
            text(
              'You have your belt wrapped around your hand during the first hour of today’s administration lecture, signaling that ',
            );
            show(s.girlname, '$girlname');
            text(' will face grave consequences if ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(
              '’s not attentive enough. Occasionally, you transform your threat from corporal to sexual by squeezing one of ',
            );
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' buttocks when ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text('’s standing up reciting information from a textbook.');
          }
          text(' ');
          if (s.descroll === 2) {
            text(' While making ');
            show(s.girlname, '$girlname');
            text(' read out loud from an old book concerning the administration of farms, you walk around the ');
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            text(' in circles, ');
            if (s.ownwhipstick >= 1) {
              text('and let the tip of your cane grace lightly over ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' buttocks.');
            } else {
              text("and make occasional cracking sounds with your belt, which you're holding in your hands.");
            }
          }
          text(' ');
          if (s.descroll === 3) {
            text('You split the lesson into three parts, and finish each part with a long questioning. ');
            show(s.girlname, '$girlname');
            text(' needs to stand up while answering, ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' back straight and ass bent outward. You punish each error with a light ');
            if (s.ownwhipstick >= 1) {
              text('lash');
            } else {
              text('belt lash');
            }
            text(' over ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            html(' butt. <br><br>');
            if (s.descroll3 === 1) {
              text('Today, your focus lies on the administration of farms, mines and sawmills.');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(
                'This lecture concerns everything from running a small household to building a successful empire of slaves.',
              );
            }
            text(' ');
            if (s.descroll3 >= 3) {
              text("The focus of today's lecture is the mathematical aspect of running a household.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 4) {
            text('You demand a lot from ');
            show(s.girlname, '$girlname');
            text(
              ' today. After reading through some advanced books concerning state affairs and administration techniques, the ',
            );
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            html(
              ' has to explain the content thoroughly while you walk around her with your cane ready to punish any error. <br>' +
                '<br>',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action7 === true) {
        text(' ');
        s.tempstamina -= 5;
        if (s.tempstamina <= 0) {
          s.tempstamina = 1;
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          if (s.action5 === true) {
            text(' ');
            s.descroll3 += 2;
            text(' ');
            if (s.descroll2 <= 2) {
              text(" Perhaps it's your disciplinary procedure or the ");
              if (t.sex === 0) {
                text("girl'");
              } else {
                text("guy'");
              }
              html('s outright fear – in either way, you <strong>succeed</strong> in chasing some new knowledge into ');
              show(s.girlnames, '$girlnames');
              text(' head. ');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              html(
                ' Your cruel lecture finally comes to an end and you <strong>succeed</strong>' +
                  ' in either scaring or hammering some new administration knowledge into ',
              );
              show(s.girlnames, '$girlnames');
              text(' head, despite a tremulous couple of hours. ');
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === false) {
            text(' ');
            if (s.descroll2 <= 2) {
              text(' ');
              show(s.girlname, '$girlname');
              html(
                " stays attentive throughout most of today's lesson and <strong>manages</strong>" +
                  ' to stuff some new information into ',
              );
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' ');
              if (s.age <= 19) {
                text('young');
              }
              text(' head. ');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              html(' Your lesson is a <strong>success</strong>, and you find pleasure in noticing that ');
              show(s.girlname, '$girlname');
              text(
                " has stayed attentive during most of today's lecture – either out of respect, the will to learn or from the sheer interest of studying business.  ",
              );
              if (s.edunaked === true) {
                text(' ');
                if (t.npc.likesadist <= 14) {
                  text(' Having to go through hours of being naked in front of her ');
                  show(t.callyou, '_callyou');
                  html(' has however been a tremendously <strong>humiliating (+5)</strong> experience.');
                  s.humiliation += 5;
                  text(' ');
                } else if (t.npc.likesadist <= 39) {
                  html(
                    ' It has been a quite <strong>humiliating (+1)</strong>' +
                      ' experience to go through the session wearing nothing on ',
                  );
                  if (t.sex === 0) {
                    text('her');
                  } else {
                    text('his');
                  }
                  text(' body, however.');
                  s.humiliation += 1;
                  text(' ');
                } else {
                  html(
                    ' It has also been a pretty thrilling <strong>(Arousal +3)</strong>' +
                      ' experience to go through the entire session naked.',
                  );
                  s.arousal += 3;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          html('<br><br>');
          t.npc.admin += 1;
          t.temp += 1;
          if (s.traitperf >= 90) {
            t.npc.admin += 1;
            t.temp += 1;
          }
          t.npc.admin = setup.raanaInheritedClampV1564(t.npc, 'admin', t.npc.admin, 130);
          t.temp = Math.max(0, t.npc.admin - t.raanaTutorBeforeV1564);
          show(s.girlnames, '$girlnames');
          text(' ');
          el('strong', {}, () => {
            text('Administration skill (+');
            show(t.temp, '_temp');
            text(')');
          });
          text(' has increased! ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          if (s.action5 === false) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Unfortunately, ');
              show(s.girlname, '$girlname');
              html(' <b>fails</b> to increase ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' administration competence. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(
                "'s either yawning or staring blankly into space, with thoughts that are far away from anything even remotely business-related.",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text('Despite a genuine attempt at staying attentive during the first half-hour, ');
              show(s.girlname, '$girlname');
              text(' quickly falls into boredom and a state of constant distraction. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              text(' fiddles ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' nails, whirls ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' hair, or occupies ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              html(' growing restlessness with everything <em>but</em> the administration lecture, which ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'s not finding interesting at all. ");
              if (s.masterlove <= 9 || s.scarefactor >= 2) {
                if (t.sex === 0) {
                  text('Her');
                } else {
                  text('His');
                }
                text(' resentment toward you might also negatively affect ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' willingness to listen.');
              }
              html('<br><div class="vdsmalltex"><br></div>');
              if (t.sex === 0) {
                text('The girl');
              } else {
                show(s.girlname, '$girlname');
              }
              html(' <b>fails</b> to raise ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' Administration skill!');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              text('You notice it right from the start: ');
              show(s.girlname, '$girlname');
              text(' has no intention to listen or absorb anything of the important things you try to teach ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' today. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              html(
                "'s distracted, bored and restless throughout the entire lesson, and <b>fails</b>" +
                  ' completely to gain any knowledge other than perhaps the name of a distant warlord. ',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === true) {
            text(' ');
            if (s.descroll2 === 1) {
              show(s.girlname, '$girlname');
              text(' finds it hard to absorb all the stuff you try to teach ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(
                ', despite your threats of disciplinary punishments. Finally, you have no other option than to use your ',
              );
              if (s.ownwhipstick >= 1) {
                text('whip');
              } else {
                text('belt');
              }
              text(' and force the ');
              if (t.sex === 0) {
                text('girl');
              } else {
                text('guy');
              }
              text(' to take a series of lashes, as you deem ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(" unsuccessful in today's task. ");
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                'After failing to answer correctly during your second questioning, you have no other option than to use your ',
              );
              if (s.ownwhipstick >= 1) {
                text('cane');
              } else {
                text('belt');
              }
              text(' on the poor girl. You force ');
              show(s.girlname, '$girlname');
              text(' to bend over and stick ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(
                ' ass out before executing a series of lashes that you hope will make the next lesson more attentive. ',
              );
            }
            text(' ');
            if (s.descroll2 >= 3) {
              show(s.girlname, '$girlname');
              text(' is hopeless. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              html(
                ' <b>fails</b>' +
                  " to absorb any essential knowledge from your lecture, either out of boredom, stubbornness or sheer stupidity. You've lashed ",
              );
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' buttocks at least a dozen times halfway through the lesson but the pain fails to change ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' attitude. ');
              s.whipmarks += 6;
            }
            s.whipmarks += 3;
            s.spankmarks += 2;
            html('<br><div class="vdsmalltex"><br></div>');
            if (s.willpower <= 0 || s.likesadist >= 40) {
              text(' Fortunately, your ');
              show(t.callit, '_callit');
              text(' is very obedient and understands that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' deserves every strike ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' tutor lands on ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' ass. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              html(' even says <em>thank you</em> after each lash, while promising that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'ll do better next time. ");
              s.pain += 3;
              text(' ');
              s.humiliation += 2;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 39) {
              text(" It's been a tough session for your pupil, whose eyes are as red as ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' butt when you finally complete the lesson. ');
              show(s.girlname, '$girlname');
              text(' managed to pull through, however, and leaves ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              html(' desk shaking from pain and relief. <br><br>');
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              html(' <strong>Affection (-3)</strong> toward you has decreased! ');
              s.masterlove -= 3;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 1;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 4;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 40 && s.likesadist <= 39) {
              text(' ');
              show(s.girlname, '$girlname');
              text(' is really tough and is able to take the first punishment. But ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text('  utters a tirade of angry shouts and storms out from the classroom when you tell ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' bend over and receive ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' second beating. The lesson ends prematurely. ');
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              html(' <strong>Affection (-6)</strong> toward you has also decreased! ');
              s.masterlove -= 6;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 1;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 3;
              text(' ');
              s.refuseclass = true;
              text(' ');
              s.whipmarks -= 2;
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
    text('   ');
    if (s.event === 8) {
      text(' ');
      if (s.action7 === false) {
        text('   ');
        if (s.action5 === false) {
          text(' ');
          if (s.descroll === 1) {
            text(
              " You present a collection of rare tomes, weathered manuscripts and curious occult artifacts that'll be used in today's lesson, which focuses on forbidden cults and their beliefs. Together, you examine the apocalyptic prophecies of the Disciples of Adem, the hedonistic and carnal traditions practiced by the Sisters of Lesano and the mysterious Hindu sect known as the Children of Kali, whose influence has grown noticeably throughout Ikaanos in recent years. Though much of the material is disturbing, it offers valuable insight into the darker faiths that thrive beyond the reach of conventional religion.",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "Today's lesson focuses on obscure and forbidden rituals practiced by various occult traditions in Ikaanos and beyond. Together, you study ancient summoning rites, the blood-bound oaths of the Aesir, erotic dances and ceremonial offerings meant to appease the unseen powers of Raana. Many of the accounts are either fragmented or contradictory, but they provide a fascinating glimpse into the strange practices that have survived in secret circles for centuries. ",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(' You escort ');
            show(s.girlname, '$girlname');
            text(
              " to your library, where several rare books and recovered historical texts have been prepared for today's lesson. The focus is on the occult traditions of Old Earth and the strange rituals once practiced by secret societies and esoteric orders. After a short introduction, you benig studying ceremonial magic, spirit invocations, séances protective sigils and attempts at divination through tarot cards, crystal gazing and astrology. Though many of Ikaanos' scholars dismiss such practices as superstition, the rituals offer a fascinating insight into the hidden beliefs of ancient civilizations. ",
            );
            t.ran = random(1, 8);
            html('<br><br><strong>You:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text(
                  ' The Hermetic Order of the Golden Dawn inspired countless occult movements despite its relatively brief existence. ',
                );
              }
              text(' ');
              if (t.ran === 2) {
                text(
                  ' The ancient practice of alchemy sought not only to transmute metals, but also to perfect the human soul. ',
                );
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  ' Many medieval scholars secretly studied astrology, believing the stars influenced the fate of nations and kings. ',
                );
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  ' The Oracle of Delphi was once regarded as the most important prophetic voice in the ancient world. Now we have a new oracle, worshipped by The Red Tide.',
                );
              }
              text(' ');
              if (t.ran === 5) {
                text(
                  " The Knights Templar became the subject of numerous occult legends long after the order's destruction. ",
                );
              }
              text(' ');
              if (t.ran === 6) {
                text(
                  " Spiritualist séances became immensely popular during the nineteenth century, particularly among Europe's upper classes. ",
                );
              }
              text(' ');
              if (t.ran === 7) {
                text(
                  ' Ancient mystery cults such as those of Isis and Mithras promised initiates secret knowledge unavailable to ordinary worshippers. ',
                );
              }
              text(' ');
              if (t.ran === 8) {
                text(
                  " The Salem witch trials remain one of history's most striking examples of mass hysteria and superstition. But was there some truth to it?",
                );
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (s.descroll >= 4) {
            text(
              "Today's lesson explores the history of occultism, tracing its development across different cultures and eras. The two of you examine the origins of ancient mystery cults, the rise of alchemy and astrology, medieval beliefs surrounding magic and witchcraft and the secret societies that flourished in later centuries, tracing fragments that are still usd by the modern occultists of Ikaanos.",
            );
          }
          text(' ');
        }
        text('   ');
        if (s.action5 === true) {
          text(' ');
          if (s.descroll === 1) {
            text(
              'You have your belt tightly wrapped around your hand during the first hour of today’s occult lecture, signaling that ',
            );
            show(s.girlname, '$girlname');
            text(' will face grave consequences if ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(
              '’s not attentive enough. Occasionally, you transform your threat from corporal to sexual by squeezing one of ',
            );
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' buttocks when ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text('’s standing up reciting hymns and secret rituals from an old grimoire.');
          }
          text(' ');
          if (s.descroll === 2) {
            text(' While making ');
            show(s.girlname, '$girlname');
            text(' repeat the ten most influential cults from an old book, you walk around the ');
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            text(' in circles, ');
            if (s.ownwhipstick >= 1) {
              text('and let the tip of your cane grace lightly over ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' buttocks.');
            } else {
              text("and make occasional cracking sounds with your belt, which you're holding in your hands.");
            }
          }
          text(' ');
          if (s.descroll === 3) {
            text('You split the occult lesson into three parts, and finish each part with a long questioning. ');
            show(s.girlname, '$girlname');
            text(' needs to stand up while answering, ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' back straight and ass bent outward. You punish each error with a light ');
            if (s.ownwhipstick >= 1) {
              text('lash');
            } else {
              text('belt lash');
            }
            text(' over ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' butt. ');
          }
          text(' ');
          if (s.descroll === 4) {
            text('You demand a lot from ');
            show(s.girlname, '$girlname');
            text(' today. After reading through some old books delving into the concept of occultism, the ');
            if (t.sex === 0) {
              text('girl');
            } else {
              text('guy');
            }
            text(
              ' has to explain the content thoroughly while you walk around her with your cane ready to punish any error.',
            );
          }
          html('<br><br>');
          if (s.descroll3 === 1) {
            text(
              "Today's lesson focuses on spiritual knowledge and the adaptation of old Earth occult arts on Raana, mostly concerning rituals, the use of astral projection and how modern cults have transformed this knowledge based on the prerequisites of a new planet.",
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              "Today's lecture focuses on old Earth occult traditions and their usage in modern Ikaanian cults. You delve into rituals, arcane symbols and the use of hallucinogenic drugs to reach states beyond normal consciousness.  ",
            );
          }
          text(' ');
          if (s.descroll3 >= 3) {
            text(
              'The focus of today is Ikaanian cults and their growing influence over the human population on Raana. You force ',
            );
            show(s.girlname, '$girlname');
            text(
              ' to recite the basics of the Disciples of Adem, the horrifying rituals of The Sisters of Lesano and the tech-hybrid rituals of lesser cults.',
            );
          }
          text(' ');
        }
        text('  ');
      }
      text('  ');
      if (s.action7 === true) {
        text(' ');
        s.tempstamina -= 5;
        if (s.tempstamina <= 0) {
          s.tempstamina = 1;
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          if (s.action5 === true) {
            text(' ');
            s.descroll3 += 2;
            text(' ');
            if (s.descroll2 <= 2) {
              text(" Perhaps it's your disciplinary procedure or the ");
              if (t.sex === 0) {
                text("girl'");
              } else {
                text("guy'");
              }
              html(
                's outright fear – in either way, you <strong>succeed</strong>' +
                  ' in chasing some new, secret knowledge into ',
              );
              show(s.girlnames, '$girlnames');
              text(' head. ');
            }
            text(' ');
            if (s.descroll2 >= 3) {
              html(
                ' Your cruel lecture finally comes to an end and you <strong>succeed</strong>' +
                  ' in either scaring or hammering some new occult knowledge into ',
              );
              show(s.girlnames, '$girlnames');
              text(' head, despite a tremulous couple of hours. ');
            }
            text(' ');
          }
          text(' ');
          if (s.action5 === false) {
            text(' ');
            if (s.descroll2 <= 2) {
              text(' ');
              show(s.girlname, '$girlname');
              html(
                " stays attentive throughout most of today's lesson and <strong>successfully</strong>" +
                  ' learns some new occult knowledge. ',
              );
            }
            text(' ');
            if (s.descroll2 >= 3) {
              html(' Your lesson is a <strong>success</strong>, and you find pleasure in noticing that ');
              show(s.girlname, '$girlname');
              text(
                " has stayed attentive during most of today's lecture – either out of respect, the will to learn or from the sheer interest of studying the secrets of Raana.  ",
              );
              if (s.edunaked === true) {
                text(' ');
                if (t.npc.likesadist <= 14) {
                  text(' Having to go through hours of being naked in front of her ');
                  show(t.callyou, '_callyou');
                  html(' has however been a tremendously <strong>humiliating (+5)</strong> experience.');
                  s.humiliation += 5;
                  text(' ');
                } else if (t.npc.likesadist <= 39) {
                  html(
                    ' It has been a quite <strong>humiliating (+1)</strong>' +
                      ' experience to go through the session wearing nothing on ',
                  );
                  if (t.sex === 0) {
                    text('her');
                  } else {
                    text('his');
                  }
                  text(' body, however.');
                  s.humiliation += 1;
                  text(' ');
                } else {
                  html(
                    ' It has also been a pretty thrilling <strong>(Arousal +3)</strong>' +
                      ' experience to go through the entire session naked.',
                  );
                  s.arousal += 3;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          html('<br><br>');
          t.npc.occult += 1;
          t.temp += 1;
          t.npc.occult = setup.raanaInheritedClampV1564(t.npc, 'occult', t.npc.occult, 100);
          t.temp = Math.max(0, t.npc.occult - t.raanaTutorBeforeV1564);
          show(s.girlnames, '$girlnames');
          text(' ');
          el('strong', {}, () => {
            text('Occult skill (+');
            show(t.temp, '_temp');
            text(')');
          });
          text(' has increased! ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          if (s.action5 === false) {
            text(' ');
            if (t.npc.occult > s.occult) {
              text(' Unfortunately, ');
              show(s.girlname, '$girlname');
              html(' <strong>fails</strong> to raise ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' occult skill. You understand that ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(" knowledge already exceeds yours and that you're only providing ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              html(" with basic information that won't lead to any improvement. <br><br>");
              t.ran = random(1, 6);
              el('strong', {}, () => {
                show(s.girlname, '$girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.npc.willpower <= 4) {
                  text(' ');
                  if (t.ran === 1) {
                    text("(Fake smile) You're so knowledgeable, ");
                    show(s.callname, '$callname');
                    text(". I will… take today's class with me.");
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text("It's my fault, ");
                    show(s.callname, '$callname');
                    text(". Don't blame yourself.");
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text(
                      "I've studied long and hard to appease you, my Lord. That's all. I'm sorry if my knowledge has offended you.",
                    );
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text('It was not my intent to offend you, ');
                    show(s.callname, '$callname');
                    text('. Use my knowledge. I can… teach you, perhaps?');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text(
                      '(Fake smile) Wow, this was really interesting. Thanks for… rearranging everything in my head.',
                    );
                  }
                  text(' ');
                  if (t.ran === 6) {
                    text('This was a great rehearsal, ');
                    show(s.callname, '$callname');
                    text('. Thank you for your time.');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.ran === 1) {
                    text('(Yawns) Yeah. Well, we could call it a rehearsal?');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('This was a good… rehearsal. Thank you.');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text("You can't perform enough rehearsals, right? This will do good, in some way.");
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text('(Yawns) Maybe I could… take these books and study them in my designated room?');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text('This was interesting in many ways. I hope you learned something too.');
                  }
                  text(' ');
                  if (t.ran === 6) {
                    text(
                      "(Hands you a pair of papers) Here, I've written some stuff down. You could study this if you want. It delves deeper into the subjects of today.",
                    );
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
              if (t.ran === 6 && s.lossroll <= 2 && t.npc.willpower >= 5) {
                html('<br><br> Your <strong>Occult skill (+1)</strong> has improved! ');
                s.occult += 1;
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                text('Unfortunately, ');
                show(s.girlname, '$girlname');
                html(' <b>fails</b> to increase ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' occult knowledge today. ');
                if (t.sex === 0) {
                  text('She');
                } else {
                  text('He');
                }
                text(
                  "'s either yawning or staring blankly into space, with thoughts that are more closer to real-life matters.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text('Despite a genuine attempt at staying attentive during the first half-hour, ');
                show(s.girlname, '$girlname');
                text(
                  ' quickly falls into boredom and a state of constant distraction. Absorbing occult knowledge is just too strenuous. ',
                );
                if (t.sex === 0) {
                  text('She');
                } else {
                  text('He');
                }
                text(' fiddles ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' nails, whirls ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' hair, or occupies ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                html(' growing restlessness with everything <em>but</em> the occult lecture, which ');
                if (t.sex === 0) {
                  text('she');
                } else {
                  text('he');
                }
                text("'s not finding interesting at all. ");
                if (s.masterlove <= 9 || s.scarefactor >= 2) {
                  if (t.sex === 0) {
                    text('Her');
                  } else {
                    text('His');
                  }
                  text(' resentment toward you might also negatively affect ');
                  if (t.sex === 0) {
                    text('her');
                  } else {
                    text('his');
                  }
                  text(' willingness to listen.');
                }
                html('<br><div class="vdsmalltex"><br></div>');
                if (t.sex === 0) {
                  text('The girl');
                } else {
                  show(s.girlname, '$girlname');
                }
                html(' <b>fails</b> to raise ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' Occult skill!');
              }
              text(' ');
              if (s.descroll2 >= 3) {
                text('You notice it right from the start: ');
                show(s.girlname, '$girlname');
                text(' has no intention to listen or absorb anything of the world-shattering things you try to teach ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('him');
                }
                text(' today. ');
                if (t.sex === 0) {
                  text('She');
                } else {
                  text('He');
                }
                html(
                  "'s distracted, bored and restless throughout the entire lesson, and <b>fails</b>" +
                    ' completely to gain any knowledge other than perhaps the name of a ritual or obscure cult. ',
                );
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.action5 === true) {
            text(' ');
            if (t.npc.occult > s.occult) {
              text(' You understand that ');
              show(s.girlnames, '$girlnames');
              text(' occult skills dwarf your own understanding about the matter and that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              html(" <strong>won't absorb anything</strong> useful. Despite this, you decide to give ");
              if (t.sex === 0) {
                text('the girl');
              } else {
                text('the guy');
              }
              text(" a series of lashes – explaining that the material is there and that it's ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' duty to improve regardless of who is teaching ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text('. ');
            } else {
              text(' ');
              if (s.descroll2 === 1) {
                show(s.girlname, '$girlname');
                text(' finds it hard to absorb all the stuff you try to teach ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('him');
                }
                text(
                  ', despite your threats of disciplinary punishments. Finally, you have no other option than to use your ',
                );
                if (s.ownwhipstick >= 1) {
                  text('whip');
                } else {
                  text('belt');
                }
                text(' and force the ');
                if (t.sex === 0) {
                  text('girl');
                } else {
                  text('guy');
                }
                text(' to take a series of lashes, as you deem ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('him');
                }
                text(" unsuccessful in today's task. ");
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'After failing to answer correctly during your second questioning, you have no other option than to use your ',
                );
                if (s.ownwhipstick >= 1) {
                  text('cane');
                } else {
                  text('belt');
                }
                text(' on the poor girl. You force ');
                show(s.girlname, '$girlname');
                text(' to bend over and stick ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(
                  ' ass out before executing a series of lashes that you hope will make the next lesson more attentive. ',
                );
              }
              text(' ');
              if (s.descroll2 >= 3) {
                show(s.girlname, '$girlname');
                text(' is hopeless. ');
                if (t.sex === 0) {
                  text('She');
                } else {
                  text('He');
                }
                html(
                  ' <b>fails</b>' +
                    " to absorb any essential knowledge from your lecture, either out of boredom, stubbornness or sheer stupidity. You've lashed ",
                );
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' buttocks at least a dozen times halfway through the lesson but the pain fails to change ');
                if (t.sex === 0) {
                  text('her');
                } else {
                  text('his');
                }
                text(' attitude. ');
                s.whipmarks += 6;
              }
              text(' ');
            }
            s.whipmarks += 3;
            s.spankmarks += 2;
            html('<br><div class="vdsmalltex"><br></div>');
            if (s.willpower <= 0 || s.likesadist >= 40) {
              text(' Fortunately, your ');
              show(t.callit, '_callit');
              text(' is very obedient and understands that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text(' deserves every strike ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' tutor lands on ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' ass. ');
              if (t.sex === 0) {
                text('She');
              } else {
                text('He');
              }
              html(' even says <em>thank you</em> after each lash, while promising that ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text("'ll do better next time. ");
              s.pain += 3;
              text(' ');
              s.humiliation += 2;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 1 && s.willpower <= 39 && s.likesadist <= 39) {
              text(" It's been a tough session for your pupil, whose eyes are as red as ");
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' butt when you finally complete the lesson. ');
              show(s.girlname, '$girlname');
              text(' managed to pull through, however, and leaves ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              html(' desk shaking from pain and relief. <br><br>');
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              html(' <strong>Affection (-3)</strong> toward you has decreased! ');
              s.masterlove -= 3;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 1;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 4;
              text(' ');
            }
            text(' ');
            if (s.willpower >= 40 && s.likesadist <= 39) {
              text(' ');
              show(s.girlname, '$girlname');
              text(' is really tough and is able to take the first punishment. But ');
              if (t.sex === 0) {
                text('she');
              } else {
                text('he');
              }
              text('  utters a tirade of angry shouts and storms out from the classroom when you tell ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('him');
              }
              text(' bend over and receive ');
              if (t.sex === 0) {
                text('her');
              } else {
                text('his');
              }
              text(' second beating. The lesson ends prematurely. ');
              if (t.sex === 0) {
                text('Her');
              } else {
                text('His');
              }
              html(' <strong>Affection (-6)</strong> toward you has also decreased! ');
              s.masterlove -= 6;
              text(' ');
              s.happiness -= 3;
              text(' ');
              s.scarefactor += 1;
              text(' ');
              s.humiliation += 2;
              text(' ');
              s.pain += 3;
              text(' ');
              s.refuseclass = true;
              text(' ');
              s.whipmarks -= 2;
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
    text('  ');
    if (s.action7 === true && t.npc.sex === 0 && s.mctraittask >= 100 && s.chance >= 1) {
      html('<br>');
      t.task = random(1, 9);
      s.tempstamina -= 5;
      if (t.task >= 3 && s.action5 === true) {
        t.task -= 2;
        text(' ');
        s.tempstamina -= 2;
        text(' ');
      }
      if (t.task === 1 && t.npc.traitperf <= 99) {
        t.npc.traitperf += 1;
        html('Her <strong>Perfectionist trait value (+1)</strong> has also increased!');
      }
      text(' ');
      if (t.task === 2 && t.npc.traitsub <= 99) {
        t.npc.traitsub += 1;
        html('Her <strong>Submissive trait value (+1)</strong> has also increased!');
        s.traitsub += 1;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  include('ClothCheck');
}
