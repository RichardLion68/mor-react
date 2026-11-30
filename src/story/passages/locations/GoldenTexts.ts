// Migrated from Twine passage "GoldenTexts".
import { el, html, include, random, s, show, t, text } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'GoldenTexts', tags: [] };

export default function p_GoldenTexts() {
  text('  ');
  t.ran = random(1, 5);
  text(' ');
  t.ran2 = random(1, 5);
  text(' ');
  t.ran3 = random(1, 5);
  text(' ');
  t.ran4 = random(1, 3);
  text('      ');
  if (s.slave1state >= 1 && s.slave2state >= 1) {
    t.pep = 3;
    text(' ');
  } else {
    text(' ');
    if (s.slave1state >= 1 || s.slave2state >= 1) {
      t.pep = 2;
    }
    text(' ');
  }
  text('     ');
  if (s.slave1state <= 0 && s.slave2state >= 1) {
    t.scarefactor = s.avIn_scarefactor;
    t.willpower = s.avIn_willpower;
    text(' ');
  }
  text(' ');
  if (s.slave1state >= 1) {
    t.scarefactor = s.scarefactor;
    t.willpower = s.willpower;
    text(' ');
  }
  text('      ');
  t.charm = true;
  text(' ');
  include('DiceRolls');
  text('   ');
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
  if (s.masterage <= 25) {
    s.chance += 10;
  }
  text(' ');
  if (s.goldwine >= 1) {
    s.chance += 15;
  }
  text(' ');
  if (s.goldwine >= 2) {
    s.chance += 20;
  }
  text(' ');
  if (s.first === 9111) {
    s.chance += 10;
  }
  text('     ');
  if (s.slave1state >= 1) {
    text(' ');
    s.chance -= s.willpower;
    text(' ');
    if (s.masterlove <= 9) {
      s.chance -= 20;
    }
    text(' ');
    if (s.scarefactor >= 3) {
      s.chance -= 15;
    }
    text(' ');
    if (s.happiness <= 14) {
      s.chance -= 15;
    }
    text(' ');
    if (s.happiness <= 5) {
      s.chance -= 15;
    }
    text(' ');
    if (s.masterlove <= 19 || s.scarefactor >= 2) {
      s.chance -= 15;
    }
    text(' ');
    if (s.masterlove >= 60) {
      s.chance += 15;
    }
    text(' ');
    if (s.masterlove >= 80) {
      s.chance += 25;
    }
    text(' ');
    if (s.happiness >= 60) {
      s.chance += 15;
    }
    text(' ');
    if (s.kind >= 60) {
      s.chance += 15;
    }
    text(' ');
  }
  text('   ');
  if (s.slave2state >= 1) {
    text(' ');
    s.chance -= s.avIn_willpower;
    text('   ');
    if (s.avIn_masterlove <= 9) {
      s.chance -= 20;
    }
    text(' ');
    if (s.avIn_scarefactor >= 3) {
      s.chance -= 15;
    }
    text(' ');
    if (s.avIn_happiness <= 14) {
      s.chance -= 15;
    }
    text(' ');
    if (s.avIn_happiness <= 5) {
      s.chance -= 15;
    }
    text(' ');
    if (s.avIn_masterlove <= 19 || s.avIn_scarefactor >= 2) {
      s.chance -= 15;
    }
    text(' ');
    if (s.avIn_masterlove >= 60) {
      s.chance += 15;
    }
    text(' ');
    if (s.avIn_masterlove >= 80) {
      s.chance += 25;
    }
    text(' ');
    if (s.avIn_happiness >= 60) {
      s.chance += 15;
    }
    text(' ');
    if (s.avIn_kind >= 60) {
      s.chance += 15;
    }
    text('   ');
  }
  text('   ');
  if (s.slave1state >= 1 && s.slave2state >= 1) {
    text(' ');
    if (s.avIn_masterlove >= 60 && s.masterlove >= 60) {
      s.chance -= 15;
    }
    text(' ');
    if (s.avIn_masterlove >= 60 && s.masterlove >= 80) {
      s.chance -= 25;
    }
    text('   ');
    if (s.masterlove <= 9 && s.avIn_masterlove <= 9) {
      s.chance += 20;
    }
    text(' ');
    if (s.scarefactor >= 3 && s.avIn_scarefactor >= 3) {
      s.chance += 5;
    }
    text(' ');
    if (s.happiness <= 14 && s.avIn_happiness <= 14) {
      s.chance += 5;
    }
    text(' ');
    if (s.happiness <= 5 && s.avIn_happiness <= 5) {
      s.chance += 10;
    }
    text('     ');
  }
  text('     ');
  if (s.action1b !== true && s.action2b === true && s.action3b === true) {
    text(' ');
    s.first = 9011;
    text(' ');
    s.round = 1;
    text(' ');
    s.drinkname = 'wine and a starter';
    text(' ');
    s.goldwine = 1;
    text(' ');
    s.cash -= 450;
    text(' ');
  }
  text('       ');
  if (s.action1b === true && s.action2b !== true && s.action3b !== true) {
    text(' ');
    s.first = 9100;
    text(' ');
    s.round = 1;
    text(' ');
    s.drinkname = 'some fresh sodas';
    text(' ');
    s.cash -= 260;
    text(' ');
  }
  text('   ');
  if (s.action1b === true && s.action2b === true && s.action3b !== true) {
    text(' ');
    s.first = 9110;
    text(' ');
    s.round = 1;
    text(' ');
    s.cash -= 410;
    text('   ');
    s.drinkname = 'sodas and wine';
    text(' ');
    s.goldwine = 1;
    text('     ');
  }
  text('   ');
  if (s.action1b !== true && s.action2b === true && s.action3b !== true) {
    text(' ');
    s.first = 9010;
    text(' ');
    s.round = 1;
    text(' ');
    s.cash -= 400;
    text('   ');
    s.drinkname = 'some wine';
    text(' ');
    s.goldwine = 1;
    text('   ');
  }
  text('   ');
  if (s.action1b !== true && s.action2b !== true && s.action3b === true) {
    text(' ');
    s.first = 9001;
    text(' ');
    s.round = 1;
    text(' ');
    s.drinkname = 'a nice starter';
    text(' ');
    s.cash -= 300;
    text(' ');
  }
  text('   ');
  if (s.action1b === true && s.action2b !== true && s.action3b === true) {
    text(' ');
    s.first = 9101;
    text(' ');
    s.round = 1;
    text(' ');
    s.drinkname = 'sugary sodas and a starter';
    text(' ');
    s.cash -= 310;
    text(' ');
  }
  text('       ');
  if (s.action1b === true && s.action2b === true && s.action3b === true) {
    text(' ');
    s.first = 9111;
    text(' ');
    s.round = 1;
    text(' ');
    s.drinkname = 'sodas, wine and a starter';
    text(' ');
    s.goldwine = 1;
    text(' ');
    s.cash -= 460;
    text(' ');
  }
  text('                  ');
  if (s.procbirth === 1) {
    text(' ');
    t.ran = random(1, 3);
    html(' <strong>You:</strong> ');
    el('em', {}, () => {
      text(' ');
      if (t.twobirth === true) {
        text(' ');
        if (t.ran === 1) {
          text('Wow, this is unique. We have two birthday girls here. Tonight, is your night, ');
          show(s.girlname, '$girlname');
          text(' and ');
          show(s.avIn_girlname, '$avIn_girlname');
          text('. Enjoy my generosity!');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "Let me take this moment to declare my appreciation for you two girls, who's birthdays fall on the exact same day. Hurray! I hope you'll remember this night forever (smile).",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('Today is actually your birthday. ');
          show(s.girlname, '$girlname');
          text(' and ');
          show(s.avIn_girlname, '$avIn_girlname');
          text('! I hope both of you will remember this night, and my generosity. Now, eat! Feast!');
        }
        text(' ');
      } else {
        text(' ');
        if (s.slave1state >= 1 && s.slave2state >= 1) {
          text(' ');
          if (t.ran === 1) {
            text('Girls! This is ');
            show(t.birthgirls, '_birthgirls');
            text(" big day, and we're all here to celebrate her. ");
            show(t.age, '_age');
            text(". Wow. That's a very special number. Now, enjoy my hospitality. ");
            if (t.days <= 3) {
              text('And ');
              show(t.birthname, '_birthname');
              text(", I know you just arrived, but you better get used to this. Know that I'm a very generous man.");
            }
          }
          text(' ');
          if (t.ran === 2) {
            text('Alright, silence please. Ladies. Today is ');
            show(t.birthgirls, '_birthgirls');
            text(
              ' birthday, and I want to dedicate this night in her honor. Now, enjoy the food, the drink, and my hospitality. ',
            );
            if (t.daysa <= 3) {
              text("I know that you've just arrived at our household, ");
              show(t.birthgirl, '_birthgirl');
              text(
                ", but know now that I reward good behavior. You're gonna fit right in with the rest of us. Cheers!",
              );
            }
          }
          text(' ');
          if (t.ran === 3) {
            text('A little reminder! Tonight, we celebrate ');
            show(t.birthgirl, '_birthgirl');
            text(", who's turning ");
            show(t.age, '_age');
            text('. What a big day for her. ');
            if (t.daysa <= 3) {
              text("You've recently arrived here, but I believe you'll fit right in. Now, enjoy!");
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            show(t.birthgirl, '_birthgirl');
            text(", you know why I took you out here, right? You're turning ");
            show(t.age, '_age');
            text(
              ' today. And you and I are going to celebrate that tonight. Now, enjoy. Although, the festivities doesn’t have to end here (smile).',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('Oh, sweet, sweet ');
            show(t.birthgirl, '_birthgirl');
            text('. Today is indeed a very special day – and the two of us are going to celebrate that. ');
            show(t.age, '_age');
            text(". Wow. You're growing old. Haha. Anyway, enjoy; the food, the drink and hopefully my company. ");
          }
          text(' ');
          if (t.ran === 3) {
            show(t.birthgirl, '_birthgirl');
            text(
              ", I think you deserve all this. We're celebrating you here tonight, at Ikaanos best restaurant. And don’t hold anything back. Eat as much as you want. Happy birthday, ",
            );
            if (t.age <= 19) {
              text('young lady');
            } else {
              text('girl');
            }
            text('!');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><br>');
    el('strong', {}, () => {
      show(t.birthgirl, '_birthgirl');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      t.goldenbirth = true;
      text(' ');
      include('SlaveSay');
      text(' ');
    });
    html('<br><br>');
    if (t.avbirth === true) {
      text(' ');
      if (t.twobirth === true) {
        html(
          ' Your attention and generous celebration have impressed both girls, whose <strong>' +
            'Happiness (+5)</strong> and <strong>Affection (+5)</strong> toward you have increased! ',
        );
        s.happiness += 5;
        s.masterlove += 5;
        text(' ');
        s.avIn_happiness += 5;
        s.avIn_masterlove += 5;
        text(' ');
        s.scarefactor -= 1;
        text(' ');
        s.avIn_scarefactor -= 1;
        text(' ');
      } else {
        text(' Your proclamation has impressed ');
        show(t.birthgirl, '_birthgirl');
        if (t.mad === true) {
          text(" - despite the girl's apparent anger over how you've recently treated her");
        }
        html(
          '. Her <strong>Happiness (+6)</strong> and <strong>Affection (+5)</strong>' + ' toward you have increased! ',
        );
        if (t.avbirth === true) {
          text(' ');
          s.happiness += 6;
          text(' ');
          s.masterlove += 5;
          text(' ');
        } else {
          text(' ');
          s.avIn_happiness += 6;
          text(' ');
          s.avIn_masterlover += 5;
          text(' ');
        }
        text(' ');
        if (t.avbirth === true && s.traitdaddy >= 90 && s.masterage >= 40 && t.mad !== true) {
          html('<br><br><em><strong>Special Daddy Issues Trait bonus activated!</strong></em><br><br>');
          show(s.girlname, '$girlname');
          text(' is much easier to persuade into having sex for the rest of tonight. ');
          s.specialsex = true;
          text('   ');
        }
        text(' ');
        if (t.avbirth === true && s.traitstarlet <= 90 && s.traitextro >= 50) {
          html('<br><br>');
          show(t.girlnames, '_girlnames');
          html(
            ' <strong>Starlet Trait value (+5)</strong> has increased! <br><br>' +
              ' Being in the center of attention is not that bad after all. ',
          );
          t.npc.traitstarlet += 5;
          text('   ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.round === 1 && s.saybad !== true && s.procbirth !== 1) {
    text(' ');
    s.firstsit = true;
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text(' ');
    if (s.event === 0) {
      text(' You begin with ');
      show(s.drinkname, '$drinkname');
      text(' after placing ');
      if (t.pep >= 2) {
        text('yourselves');
      } else {
        text('yourself');
      }
      text(' at a table in a secluded corner.   ');
      if (s.action3b === true) {
        text(" The food you've ordered   ");
        if (t.ran === 1) {
          text('is a bowl of roasted cashew nuts, with haalu shrimps and French bread. ');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "looks delicious, despite its rather humble size – a roasted terric crab, probably freshly caught at the reef inside the Irendorian bay. There's also some bread on the side.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text("is a green soup that smells delicious. There's also French bread on the side.");
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'is a local favorite – small pieces of herrier pork, graced with andaar seeds and soaked in a licorice sauce.',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            'is a richly decorated plate with andaar seeds, freshly picked onions and pelter flowers that are so fragile that they melt like warm fudge over your tongue. ',
          );
        }
        text('   ');
        s.masterhunger += 12;
        text(' ');
        if (s.slave1state >= 1) {
          s.hunger += 15;
        }
        text(' ');
        if (s.slave2state >= 1) {
          s.avIn_hunger += 15;
        }
        text('   ');
      }
      html('<br><div class="tex10px"><br></div>');
      if (s.action4b === true) {
        text(' ');
        s.arend = 0;
        html(
          ' You have no intention of making this a pleasurable experience for your company, however, and speak in a demeaning tone: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(' ');
            if (t.pep === 3) {
              text(
                "Nah, don’t touch the plate, slaves. You're both too fat as it is. I should've left you with a real starter before we left home.",
              );
            } else {
              text(
                "Mmh... Delicious. Too bad you're not getting any. If you behave, I might let you sleep with your panties on tonight. But I can't promise anything.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 2) {
            if (t.pep === 3) {
              text(
                " Mmmh… Are you hungry? Maybe we should save your bellies for tonight. You'll be much more… lenient and easy to persuade if you're on empty stomachs. (Laughter)",
              );
            } else {
              text(
                "No! Don’t touch that bread. Bread will make your face flabby, and it's marred enough. We want you looking younger, not older.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              " Mmmh… Wonderful… A delicious starter and delicious company sitting in front of me. Too bad I'm the only one eating this soup. There's only one soup that's good for you, and we all know what that is. ",
            );
          }
          text(' ');
          if (t.ran === 4) {
            if (t.pep === 3) {
              text(
                'Mmmh… You two should probably stay away from this sauce. I don’t want you getting too fat and too black-toothed. Haha!',
              );
            } else {
              text(
                "You're not getting any of this. Understood? I'm not pleased with you or your efforts. It's a miracle I even invited you to this expensive place.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 5) {
            text(
              'This was wonderful. A blowjob and some whipping when we get home… Would make this day perfect. What do you say',
            );
            if (t.girls2 === true) {
              text(', girls');
            }
            text('? (Laughter)');
          }
          text(' ');
        });
        text(' ');
        s.donebad = true;
        text('       ');
      } else {
        text('       ');
        if (s.slave1state >= 1) {
          t.girl = s.girlname;
          t.girlids = s.girlid;
          t.girlage = s.age;
          text(' ');
          t.malove = s.masterlove;
          text(' ');
          t.will = s.willpower;
          text(' ');
          t.sadist = s.likesadist;
          text(' ');
        }
        text(' ');
        if (s.slave1state <= 0 && s.slave2state >= 1) {
          t.girl = s.avIn_girlname;
          t.girlids = s.avIn_girlid;
          t.girlage = s.avIn_age;
          text(' ');
          t.malove = s.avIn_masterlove;
          text(' ');
          t.will = s.avIn_willpower;
          text(' ');
          t.sadist = s.avIn_likesadist;
          text(' ');
        }
        text('             ');
        if (s.slave1state >= 1) {
          text(' ');
          if (s.happiness >= 10 && s.scarefactor <= 1 && s.masterlove >= 10) {
            text(' ');
            show(s.girlname, '$girlname');
            html(
              ' tries to make some conversation while waiting for the main course to be served: <br>' +
                '<div class="tex10px"><br></div>',
            );
            t.good = true;
            t.dragonsay = true;
            el('em', {}, () => {
              text(' ');
              include('SlaveSay');
              text(' ');
            });
            text(' ');
          } else {
            text('   ');
            show(s.girlname, '$girlname');
            html(
              ' is either too upset or too depressed to add anything to the conversation while waiting for the main course to be served. <br>' +
                '<div class="tex10px"><br></div>',
            );
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('Ohh… Fucking kill me… I don’t wanna be here. ');
                s.socbad = 1;
                text(' ');
              }
              text(' ');
              if (t.ran === 2) {
                text("I don’t think I'm hungry…");
                s.socbad = 2;
                text(' ');
              }
              text(' ');
              if (t.ran === 3) {
                text('Sorry… I just… I have to use the bathroom… ');
                s.socbad = 3;
                text(' ');
              }
              text(' ');
              if (t.ran === 4) {
                text("It's so boring here… I just wanna leave this place… I'm not feeling very well… ");
                s.socbad = 4;
                text(' ');
              }
              text(' ');
              if (t.ran === 5) {
                text('This place makes me sick… ');
                s.socbad = 5;
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          html('<br><div class="tex10px"><br></div>');
        }
        text('     ');
        if (s.slave2state >= 1) {
          text(' ');
          if (s.avIn_happiness >= 10 && s.avIn_scarefactor <= 1 && s.avIn_masterlove >= 10) {
            text('   ');
            if (s.slave1state <= 0) {
              t.good = true;
            }
            text('   ');
            if (t.good === true) {
              text(' ');
              if (s.slave1state <= 0) {
                s.storegirlid = s.girlid;
                s.girlid = s.avIn_girlid;
                t.dragonsay = true;
                show(s.avIn_girlname, '$avIn_girlname');
                html(
                  ' tries to make some conversation while waiting for the main course to be served: <br>' +
                    '<div class="tex10px"><br></div>',
                );
                el('em', {}, () => {
                  include('SlaveSay');
                });
                s.girlid = s.storegirlid;
                delete s.storegirlid;
                t.only1 = true;
              }
              text('   ');
              if (t.only1 !== true) {
                text(' ');
                show(s.avIn_girlname, '$avIn_girlname');
                html(' adds to the conversation by saying: <br><div class="tex10px"><br></div>');
                el('em', {}, () => {
                  text(' ');
                  if (s.girlid === 1 && s.descroll === 1) {
                    t.spec = 99;
                  }
                  text(' ');
                  if (s.girlid === 1 && s.descroll === 2) {
                    t.spec = 1;
                  }
                  text(' ');
                  if (s.girlid === 1 && s.descroll === 4) {
                    t.spec = 2;
                  }
                  text(' ');
                  if (s.girlid === 2 && s.descroll === 2 && s.willpower >= 10) {
                    t.spec = 3;
                  }
                  text(' ');
                  if (s.girlid === 2 && s.descroll === 4 && s.willpower >= 10) {
                    t.spec = 4;
                  }
                  text(' ');
                  if (s.girlid === 3 && s.descroll === 2 && s.avIn_dayblock === 10 && s.avIn_happiness >= 10) {
                    t.spec = 5;
                  }
                  text(' ');
                  if (s.avIn_willpower >= 10) {
                    if (s.avIn_girlid === 2 || s.avIn_girlid === 10) {
                      t.rudeslaves = true;
                    }
                  }
                  text('   ');
                  if (t.spec === 99) {
                    text('And then he made ferocious love to you when you got back home to his fabulous mansion?');
                  }
                  text(' ');
                  if (t.spec === 1) {
                    text('Haha. Wood. Did you get that a lot from Mr. Roberts? ');
                  }
                  text(' ');
                  if (t.spec === 2) {
                    text(
                      "(Yawn) And on another, more interesting note… Look at that dress over there. Must've cost a fortune? What do you think, ",
                    );
                    show(s.pcFirstName, '$pcFirstName');
                    text('?');
                  }
                  text(' ');
                  if (t.spec === 3) {
                    text(
                      "Haha. Imagine. Sitting at Humanity's most expensive restaurants with a simple raider. The world is really upside down! ",
                    );
                  }
                  text(' ');
                  if (t.spec === 4) {
                    text("Well… We've survived for over three hundred years so we had to have done something right? ");
                  }
                  text(' ');
                  if (t.spec === 5) {
                    text(
                      'I haven’t seen or heard anything while working here. I know this girl, Felicia, who went there a couple of times but nobody has just disappeared like that.',
                    );
                  }
                  text(' ');
                  if (t.spec === 6 && t.rudeslaves === true) {
                    text(
                      "Oh please… You sound like Mastersphere propaganda. It's a fucking mess out there. Believe me.",
                    );
                  }
                  text(' ');
                  if (t.spec === 7) {
                    text("Haha, you could've been Ikaanos' most successful burglar.");
                  }
                  text(' ');
                  if (t.spec === 8) {
                    text('Sounds like a monster!');
                  }
                  text(' ');
                  if (t.spec === 9) {
                    text(
                      "Ehm, sounds like you've only tasted it raw. You need to fry the fish before you eat it honey (Smile).",
                    );
                  }
                  text(' ');
                  if (t.spec === 10) {
                    text('Haha, that was a good one. Wooden rack… So funny… ');
                    if (s.avIn_willpower <= 2) {
                      text("But… you're still the funniest person I know, ");
                      show(s.avIn_callname, '$avIn_callname');
                      text('.');
                    }
                  }
                  text(' ');
                  if (t.spec === 11) {
                    text(
                      "Haha, that was a funny one. But I don’t know any barmaids so I guess I'll do just fine if it ever comes to that.",
                    );
                  }
                  text(' ');
                  if (t.spec === 12) {
                    if (s.avIn_girlid === 2 && s.avIn_willpower >= 10) {
                      text("Haha, yeah, I wouldn’t be surprised. Food and pussy, that's all men ever think about.");
                      t.rebpussy = true;
                    } else {
                      text('Ehm, Sofia… Don’t speak like that in a place like this. Manners… Please. ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.spec === 13) {
                    if (s.avIn_willpower >= 10 && s.avIn_masterlove <= 49) {
                      text('You think so? Well, maybe. Who knows (awkward smile). I… I guess so…');
                    } else {
                      text("Yes, of course. He's the best! We all love ");
                      show(s.avIn_callname, '$avIn_callname');
                      text('. (Smile)');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.spec === 14) {
                    if (s.avIn_willpower >= 10 && s.avIn_masterlove <= 49) {
                      text('Yes. One could say that we are very fortunate girls, after all.');
                    } else {
                      text('Well, we have a very good Master. We should thank him for his generosity.');
                    }
                  }
                  text(' ');
                  if (t.spec === 15) {
                    if (s.avIn_girlid === 1) {
                      text(
                        "Yeah, I get that feeling too, sometimes, when I'm in special places. Like… The history and past events almost… impregnate me. ",
                      );
                    } else {
                      text('Ehm, okay… That felt super weird…');
                    }
                    text(' ');
                  }
                  text('  ');
                  if (t.spec === 16) {
                    if (s.avIn_girlid === 2) {
                      text('Oh, I hear you, sister. I completely agree. We should burn this place to the ground. ');
                      if (s.avIn_willpower <= 9) {
                        text('No offence, ');
                        show(s.avIn_callname, '$avIn_callname');
                        text('. Thanks for taking us here.');
                      }
                      text(' ');
                    } else {
                      text('Ehm (Whisper) Talk about spoiling the mood. Well, Mr. ');
                      show(s.pcLastName, '$pcLastName');
                      text(", I'm happy to be here. ");
                      if (s.avIn_willpower >= 10) {
                        if (s.avIn_scarefactor >= 2 || s.avIn_masterlove <= 9) {
                          text('Even if I don’t like your behavior in general.');
                        }
                      }
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.spec === 17) {
                    if (s.avIn_girlid === 1) {
                      if (t.wrool === true) {
                        text("Haha, you're so funny, Mai.");
                      }
                      text(
                        ' Wow, yeah, those trees are super-fancy. I think my old Master, Mr. Robert, bought some trees from you too. He allowed us girls to play with them. With our dolls. ',
                      );
                      t.dolls = true;
                    } else {
                      text('They must be really expensive. Looks that way…');
                    }
                    text(' ');
                  }
                  text('    ');
                  if (t.spec >= 1) {
                    s.socgood = t.spec;
                  }
                  text(' ');
                  if (t.spec === 6 && t.rudeslaves !== true) {
                    delete t.spec;
                  }
                  text(' ');
                  if (t.spec === undefined) {
                    text(' ');
                    delete s.socgood;
                    text(' ');
                    if (t.ran === 1) {
                      text('   ');
                      if (s.avIn_girlid === 1) {
                        text('On another subject, I do love these wall-hangings. They look so 12th century. ');
                        if (s.avIn_masterlove >= 60) {
                          text("I'd love to see those at our household, Mr. ");
                          show(s.pcLastName, '$pcLastName');
                          text('.');
                        }
                      }
                      text(' ');
                      if (s.avIn_girlid === 2) {
                        text(
                          'To steer this in another direction, how about those new rifles at Imperial Arms? Seriously? 350 years old and still kicking ass? Man, those Earth people sure knew how to make weapons. ',
                        );
                      }
                      text(' ');
                      if (s.avIn_girlid === 3) {
                        text('By the way, Mr. ');
                        show(s.pcLastName, '$pcLastName');
                        text(
                          ", how about ordering those shrimps from Crystal Docks that they serve here? Wouldn’t it be nice to have some of those for the next batch of fish I'll make in the oven?",
                        );
                      }
                      text(' ');
                      if (s.avIn_girlid === 4) {
                        text('Oh, before I forget, what are your thoughts on your current investments, ');
                        show(s.pcFirstName, '$pcFirstName');
                        text('? I have some ideas we could discuss later.');
                      }
                      text(' ');
                      if (s.avIn_girlid === 5) {
                        text(
                          "Oh, look over there. That's Thomas. The head steward. He's a customer at Devious Tools. And man, he likes to test the stuff before he buys anything. One time he spent three hours with a poor girl in one of the private chambers.",
                        );
                      }
                      text(' ');
                      if (s.avIn_girlid === 6) {
                        text(
                          "Anyway… Gosh, I love this place. I'll visit it all the time when I get older and have my own income. ",
                        );
                        if (s.avIn_willpower <= 5) {
                          text('If ');
                          show(s.avIn_callname, '$avIn_callname');
                          text(' would allow it, of course.');
                        }
                      }
                      text('   ');
                      if (s.avIn_girlid >= 7) {
                        text("Oh, look, they'll start singing soon. I wonder who'll be on tonight. ");
                        if (s.dayblock === 10) {
                          text('I know ');
                          show(s.girlnames, '$girlnames');
                          text(" busy, so it's not her. (Smile)");
                        }
                      }
                      text('     ');
                    }
                    text(' ');
                    if (t.ran === 2) {
                      text(
                        "By the way, I've heard they're planning something really special for today's main course. I overheard it from one of the waitresses. Exciting.",
                      );
                    }
                    text(' ');
                    if (t.ran === 3) {
                      text('   ');
                      if (s.avIn_girlid === 1) {
                        text(
                          'By the way, did you know that House Bellemme seized this area almost the same day they stepped off the great USS Seneca? And they still own most of this restaurant today. A quarter of a Millenia later.',
                        );
                      }
                      text(' ');
                      if (s.avIn_girlid === 2) {
                        if (s.avIn_willpower >= 10) {
                          text(
                            "Hey, look at that ugly guy over there. What's he wearing? Fucking pussy, and look at that hat!? Come on, how fucking obscene is this fucking district… Haha, I'm speechless.",
                          );
                        } else {
                          text("I'm… So glad that you've taken me here, ");
                          show(s.avIn_callname, '$avIn_callname');
                          text('. This girl… is… very happy.');
                        }
                      }
                      text(' ');
                      if (s.avIn_girlid === 3) {
                        text(
                          "By the way, have you noticed how the waitresses move around in here? Like they're floating? It's mad. I wanna learn how to walk like that.",
                        );
                      }
                      text(' ');
                      if (s.avIn_girlid === 4) {
                        text(
                          'You know if we came here to eat once per week, and stole one set of golden knives per person, we could extract the gold and use it to eat here for free. Talk about natural cycles. Haha…',
                        );
                      }
                      text(' ');
                      if (s.avIn_girlid === 5) {
                        text('On another subject. This place makes me feel so classy. Thank you for taking me here, ');
                        show(s.avIn_callname, '$avIn_callname');
                        text('. ');
                        s.avIn_happiness += 1;
                      }
                      text(' ');
                      if (s.avIn_girlid === 6) {
                        text(
                          "Oh… No… Embarrassing. That's Toyka over there. She's here all the time. An old friend of mine. Well… “Friend” is maybe a bit too generous. She saw me get imprisoned. Twice. First by Cooney and then by those laundry guys. And she has the guts to waltz in there and ask for her coat to get dry-cleaned. Fucking bitch.",
                        );
                      }
                      text('   ');
                      if (s.avIn_girlid >= 7) {
                        if (s.avIn_masterlove >= 60 || s.likesadist >= 40) {
                          text(
                            "Hey, what's a girl's best friend? A guy taking her out for dinner. Right before they become lovers (blush).",
                          );
                        } else {
                          if (s.avIn_willpower >= 40) {
                            text('Just a question, Mr. ');
                            show(s.pcLastName, '$pcLastName');
                            text('. ');
                            if (s.avIn_callname !== s.pcLastName) {
                              text("Yeah, I'm not comfortable calling you ");
                              show(s.avIn_callname, '$avIn_callname');
                              text(' just yet.');
                            }
                            text(
                              "  Why are we here? I hope you're not expecting any favors in return that involve me getting into bed with you. Just so you know, okay?",
                            );
                          } else {
                            text(
                              "This is great. So nice of you. I'll make sure to work extra hard in your household once we get back, Mr. ",
                            );
                            show(s.pcLastName, '$pcLastName');
                            text('.');
                          }
                        }
                      }
                      text('   ');
                    }
                    text('   ');
                    if (t.ran === 4) {
                      text('On another subject. ');
                      if (s.weatherroll >= 5) {
                        text(
                          'Did you see those nasty clouds just when we got through the door? It might be raining later, when we return home.',
                        );
                        s.weatherroll = 3;
                      } else {
                        text(' Things here are so pricey. I expect the main course will keep us fed for days. ');
                        if (s.avIn_girlid === 11 && s.avIn_willpower >= 10) {
                          text('Fuck. Makes me sick. The poor people of Ikaanos should have all this instead of us.');
                        }
                      }
                    }
                    text(' ');
                    if (t.ran === 5) {
                      if (t.loveit !== true) {
                        text('By the way, regarding this place.');
                      } else {
                        text('I agree about this place.');
                      }
                      text(" Whatever they're doing here, they're doing it right. I love the atmosphere. ");
                      if (s.avIn_girlid === 2 || s.avIn_girlid === 10 || s.avIn_girlid === 11) {
                        text(
                          "I'm a forest gal but I still have to admit that this damn restaurant grows on me. Must be something in the water. Haha.",
                        );
                      }
                    }
                    text('    ');
                  }
                  text('  ');
                });
              }
              text('   ');
              el('em', {}, () => {
                text('     ');
                if (t.spec === 99) {
                  html('<br><div class="tex10px"><br></div>');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(
                    ' <em>' +
                      'No… He loved his household in a fatherly manner. He saw us young kids as his daughters. Period…</em>' +
                      ' ',
                  );
                }
                text('     ');
                if (t.spec === 1) {
                  html('<br><div class="tex10px"><br></div>');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(' <em>Haha, very funny. No, he never touched me. He was a kind Master.</em> ');
                }
                text('   ');
                if (t.spec === 2) {
                  html('<br><div class="tex10px"><br></div>');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(
                    ' <em>' +
                      "Some like the study of history, some like to… indulge in more simple things… It's all in the mind. Or the lack of it. (Smirking)</em>" +
                      ' ',
                  );
                }
                text('     ');
                if (t.spec === 3) {
                  html('<br><div class="tex10px"><br></div>');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text('Sweet ');
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(
                      '. Raiders will inherit Raana one day. That I am certain of. Then little girls like you will find themselves far away from places like this.',
                    );
                  });
                  text(' ');
                }
                text('   ');
                if (t.spec === 4) {
                  html('<br><div class="tex10px"><br></div>');
                  if (s.avIn_girlid === 1) {
                    text(' ');
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    text(' ');
                    el('em', {}, () => {
                      show(s.avIn_girlname, '$avIn_girlname');
                      text(
                        ", you know nothing of the outside world. But you're still my favorite sister (Wink). Cheers to that.",
                      );
                    });
                    text(' ');
                  }
                  text('   ');
                  if (s.avIn_girlid === 4) {
                    text(' ');
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    html(
                      ' <em>' +
                        "Juno, I know you're a so-called tribalist, but you're from New Eden. The only pure place left on this godforsaken planet. You’ve not seen what I have.</em>" +
                        ' ',
                    );
                  }
                  text('   ');
                  if (s.avIn_girlid !== 1 && s.avIn_girlid !== 4) {
                    text(' ');
                    el('strong', {}, () => {
                      show(s.girlname, '$girlname');
                      text(':');
                    });
                    text(' ');
                    el('em', {}, () => {
                      show(s.avIn_girlname, '$avIn_girlname');
                      text(
                        ", you're so funny saying those words. Like it's a mantra. World's going to shit. Maybe tomorrow, or in ten years. Or… maybe in a hundred years. Who knows? But humanity is doomed either way..",
                      );
                    });
                    text(' ');
                  }
                  text('    ');
                }
                text('     ');
                if (t.spec === 7) {
                  html('<br><div class="tex10px"><br></div>');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text('(Laughter) Okaaay… I take that as a compliment, ');
                    show(s.avIn_girlname, '$avIn_girlname');
                    text('.');
                  });
                  text(' ');
                }
                text('   ');
                if (t.spec === 10 || t.spec === 11) {
                  html('<br><br>');
                  el('em', {}, () => {
                    text(' The cheerful atmosphere has increased ');
                    show(s.girlnames, '$girlnames');
                    text(' and ');
                    show(s.avIn_girlnames, '$avIn_girlnames');
                    html(' <strong>Happiness (+3)</strong>! ');
                  });
                  text(' ');
                  s.happiness += 3;
                  text(' ');
                  s.avIn_happiness += 3;
                  text(' ');
                }
                text('       ');
                if (t.spec === 12) {
                  html('<br><div class="tex10px"><br></div>');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    if (t.rebpussy === true) {
                      text("Yeah, they are. Don't you agree Mr. ");
                      show(s.pcLastName, '$pcLastName');
                      text('? Me and Rebecca here have come to a conclusion. ');
                    } else {
                      text(
                        'Haha, don’t fucking tell me what to do, okay? You know how men are, right? Come on, sister.',
                      );
                    }
                    text(' ');
                  });
                  text(' ');
                }
                text('   ');
                if (t.spec === 14) {
                  html('<br><br>');
                  show(s.girlname, '$girlname');
                  text(' and ');
                  show(s.avIn_girlname, '$avIn_girlname');
                  html(
                    ' realise that they are far better off than many other girls in and around Ikaanos. This insight has increased their <strong>' +
                      'Happiness (+2)</strong> and <strong>Affection (+2)</strong> toward you!   ',
                  );
                  s.happiness += 2;
                  text(' ');
                  s.avIn_happiness += 2;
                  text(' ');
                  s.masterlove += 2;
                  text(' ');
                  s.avIn_masterlove += 2;
                  text('   ');
                }
                text('     ');
                if (t.spec === 15 && s.avIn_girlid !== 1) {
                  html('<br><div class="tex10px"><br></div>');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text(
                      'Haha, I get it. Sometimes your mind isn’t open enough to offer that insight to people. Better luck next time, ',
                    );
                    show(s.avIn_girlname, '$avIn_girlname');
                    text(' (sarcastic smile).');
                  });
                  text(' ');
                }
                text('   ');
                if (t.dolls === true) {
                  html('<br><div class="tex10px"><br></div>');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  html(' <em>(Gasp) Ouch… Sacrilege. They are not toys!</em> ');
                }
                text('   ');
              });
            } else {
              text(' ');
              show(s.avIn_girlname, '$avIn_girlname');
              text(' notices ');
              show(s.girlnames, '$girlnames');
              html(' bad mood and tries to cheer her up by saying: <br><div class="tex10px"><br></div>');
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text('Come on ');
                  show(s.girlname, '$girlname');
                  text('. At least we can pretend to be noblewomen, right?');
                }
                text(' ');
                if (t.ran === 2) {
                  text('You will be when you see the main course. I promise!');
                }
                text(' ');
                if (t.ran === 3) {
                  text('Let me go with you ');
                  show(s.girlname, '$girlname');
                  text(", if it's okay with Mr. ");
                  show(s.pcLastName, '$pcLastName');
                  text("? We'll be right back, and I'll help her get back on her feet, I promise. ");
                  s.happiness += 2;
                  t.bathspecial = true;
                }
                text(' ');
                if (t.ran === 4) {
                  text('Hey, ');
                  show(s.girlname, '$girlname');
                  text(
                    '. Things will get better. I promise. Let me tell you a little secret that I always tell girls who are feeling down. (Incoherent whisper). ',
                  );
                  t.whisp = true;
                }
                text(' ');
                if (t.ran === 5) {
                  text(
                    'Hey, this place has nothing to do with you. Try to enjoy it instead. The good food, the nice atmosphere. The singing. Come on. Things will get better.',
                  );
                }
                text(' ');
              });
              text('    ');
            }
            text('   ');
          } else {
            text('   ');
            if (t.good === true) {
              text('  ');
              show(s.avIn_girlname, '$avIn_girlname');
              html(
                ' is unable to follow suit due to being either depressed or upset about something. She responds with a few mumbling words: <br>' +
                  '<br>',
              );
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text('   ');
                  if (s.avIn_girlid === 1) {
                    text("God… I… I just can't stand it here…");
                  }
                  text(' ');
                  if (s.avIn_girlid === 2) {
                    if (s.avIn_willpower >= 20) {
                      text('Clear this table of assholes, then we might… have a nice moment together, ');
                      show(s.girlname, '$girlname');
                      text('.');
                    } else {
                      text('I… I just wanna leave this place… Please… ');
                      show(s.callname, '$callname');
                      text('…');
                    }
                  }
                  text(' ');
                  if (s.avIn_girlid === 3) {
                    text("I… I can't stand the smell in here… It's too thick.");
                  }
                  text(' ');
                  if (s.avIn_girlid === 4) {
                    text("Sorry, I… I just have to use the bathroom. I… I'll be right back.");
                  }
                  text(' ');
                  if (s.avIn_girlid >= 5) {
                    text('What are… No… Never mind…');
                  }
                  text('   ');
                }
                text(' ');
                if (t.ran === 2) {
                  text(' ');
                  if (s.avIn_willpower >= 30) {
                    text('(Whipser) Don’t be so fucking happy, ');
                    show(s.girlname, '$girlname');
                    text(". You know what he'll probably do to us when we return home, right?");
                  } else {
                    text('I… I don’t have… anything to… (Sobbing)');
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 3) {
                  if (s.avIn_willpower >= 30) {
                    text('This is fucking creepy… What are your intentions… (faint sobbing)');
                  } else {
                    text('I… I hope… No, never mind…');
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 4) {
                  if (s.avIn_willpower >= 30) {
                    text('Please… Stop being so fucking happy, ');
                    show(s.girlname, '$girlname');
                    text('. You make me sick… ');
                    t.sick = true;
                  } else {
                    text("I'm so happy… that… No… Never mind… (faint sobbing)");
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 5) {
                  text('I just wanna go home to the guestroom… How… How long do we have to be here? ');
                  t.long = true;
                }
                text(' ');
              });
              text(' ');
            } else {
              text(' ');
              if (t.pep >= 3) {
                text(' ');
                show(s.avIn_girlname, '$avIn_girlname');
                text(' is also in a noticeably bad mood ');
                if (s.avIn_willpower <= 5) {
                  text('but tries her best to sound diligent and obedient:');
                } else {
                  text('and responds:');
                }
                html('<br><br>');
                el('em', {}, () => {
                  text(' ');
                  if (t.ran === 1) {
                    text(' ');
                    if (s.avIn_willpower <= 5) {
                      text('But I… (sobbing) I am happy… to be here, ');
                      show(s.avIn_callname, '$avIn_callname');
                      text('.');
                    } else {
                      text("Not me either. I… Can't we just go home, please?");
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    if (s.avIn_willpower <= 5) {
                      text("I… I am… And (sobbing) I'm looking forward to whatever dessert ");
                      show(s.avIn_callname, '$avIn_callname');
                      text(' has prepared for us.');
                    } else {
                      text('No, me neither… I feel sick…');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    if (s.avIn_willpower <= 5) {
                      text("And I… I'll entertain our dear Master while you're away… (faint sobbing)");
                    } else {
                      text('Please… Don’t be too long…');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 4) {
                    if (s.avIn_willpower <= 5) {
                      text("I… I'm happy that you took us here, ");
                      show(s.avIn_callname, '$avIn_callname');
                      text('. So… Happy…');
                    } else {
                      text('Same here… It might be something I ate earlier…');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    if (s.avIn_willpower <= 5) {
                      text("No… I feel… like the happiest girl alive. I'm… honestly… feeling that way.");
                    } else {
                      text("Same here. It's the smell or something…");
                    }
                    text(' ');
                  }
                  text(' ');
                });
                text(' ');
              }
              text(' ');
            }
            text('      ');
          }
          html('<br><div class="tex10px"><br></div>');
          if (t.bathspecial === true) {
            text(' ');
            show(s.avIn_girlnames, '$avIn_girlnames');
            text(' initiative has improved ');
            show(s.girlnames, '$girlnames');
            html(' <strong>Happiness</strong>! ');
          }
          text('   ');
          if (t.whisp === true) {
            text(' ');
            show(s.avIn_girlnames, '$avIn_girlnames');
            text(' initiative has improved ');
            show(s.girlnames, '$girlnames');
            html(' <strong>Happiness</strong>!   ');
            s.happiness += 2;
            text(' ');
          }
          text('   ');
          if (t.sick === true) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(': ');
            });
            el('em', {}, () => {
              text("Well, sorry if I've spoiled the mood, ");
              show(s.avIn_girlname, '$avIn_girlname');
              text(". Maybe you should make some changes in how you behave… That'd probably help you a lot.");
            });
            text('   ');
          }
          text('   ');
          if (t.long === true) {
            text(' ');
            el('strong', {}, () => {
              show(s.girlname, '$girlname');
              text(': ');
            });
            html('<em>Well, I’m not in a hurry. I like this place.</em>   ');
          }
          text('       ');
        }
        text('        ');
      }
      text('   ');
      delete s.first;
      text(' ');
      s.action1b = false;
      text(' ');
      s.action2b = false;
      text(' ');
      s.action3b = false;
      text('   ');
    }
    text('   ');
    if (s.event === 1) {
      text('  ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      html('   You decide to socialize with your company: <br><div class="tex10px"><br></div>');
      el('em', {}, () => {
        text(' ');
        if (s.socbad === undefined) {
          text(' ');
          if (s.socgood === 99) {
            text(
              "Well, I've heard a lot of stories about Mr. Robert. Is it true that his wife used to run that place? ",
            );
            t.askrobert = true;
          }
          text('   ');
          if (s.socgood === 1) {
            text(
              'Haha, that was a very funny joke. But I know Mr. Roberts was a decent man. He loved his girls. Now let me tell you a story about his neighbors… Listen to this…',
            );
          }
          text(' ');
          if (s.socgood === 2) {
            text(
              "Probably in the 500-dollar range. By the way, that reminds me of something. Let me tell you a story about Nika's. You know the guy who owns a clothing store over in the Westside? Well, the thing is…",
            );
          }
          text(' ');
          if (s.socgood === 3) {
            text("I wouldn't call her simple. And she’s a raider, nonetheless. That's fucking awesome. Haha…");
          }
          text(' ');
          if (s.socgood === 4) {
            text(
              'I partly agree. I don’t think we have anything to fear. Both Ikaanos, and the Skyguard, are stronger than ever.',
            );
          }
          text(' ');
          if (s.socgood === 5) {
            text(
              "Rumors… Girls disappearing all the time. It's called starstruck love, hormones and maybe the occasional slaver. Let me tell you something else… Here's a funny story…",
            );
          }
          text(' ');
          if (s.socgood === 6) {
            text(
              "Look, just give her that, okay? She likes being a princess. Don't all girls have that dream deep down inside? Now let me tell you a story…",
            );
          }
          text(' ');
          if (s.socgood === 7) {
            text(
              "Juno's smart, isn’t she? That's why she's here with us. So much potential. Now, there was something I'd like to discuss…",
            );
          }
          text(' ');
          if (s.socgood === 8) {
            text(
              "Oh, that's nothing compared to what's out there. Deep below, far away… This planet is fucking crazy. I could tell you so many stories. ",
            );
            if (s.cre === 4) {
              text(
                'You know I participated in that tragic expedition a few years back. The things I saw out there. They made me question the very fabric of creation.',
              );
            }
            if (s.cre === 2) {
              text('I fought The Kingdom of David. One year in the jungles… Man, the things I saw…');
            }
            text(
              " I'd like to share one thing in particular. One day, it was right after the monsoon, I was out walking…",
            );
          }
          text(' ');
          if (s.socgood === 9) {
            text('Haha, ');
            show(s.girlnames, '$girlnames');
            text(
              " the worst chef ever. No, just kidding. By the way, there's something about our kitchen that I need to discuss…",
            );
          }
          text(' ');
          if (s.socgood === 10) {
            if (s.avIn_willpower <= 2) {
              text('Haha, that was funny. Thanks, ');
              show(s.avIn_girlname, '$avIn_girlname');
              text('. I guess ');
              show(s.girlname, '$girlname');
              text(' and I could become a comedy duo one day.');
            } else {
              text("Hahah, I can't stop laughing. That was so funny. I know that joke, but it never gets old.");
            }
            text(' Let me tell you a story about a completely unrelated thing…');
          }
          text(' ');
          if (s.socgood === 11) {
            text('Sadly, I know a lot of barmaids, and the things ');
            show(s.girlname, '$girlname');
            text(
              " says are so true. Oh, I have to tell you a good story about that. My brother knew this barmaid who used to work at Moe's Bar, that place straight across from Marston Swamps in Redhaven? Locals there know how Moe is around females. Completely silent. He doesn’t know what to say and blushes all the time when he's around them. Except for his daughters… Anyway, one evening, a couple of years ago…",
            );
          }
          text(' ');
          if (s.socgood === 12) {
            if (s.avIn_girlid === 2 && s.avIn_willpower >= 10) {
              text("True. But you forgot one thing. Money. That's more important. Buys you food AND pussy.");
            } else {
              text("I love a fiery Latina. It's okay. ");
            }
            text(' By the way, this reminds me of something I’ve been meaning to discuss… ');
          }
          text(' ');
          if (s.socgood === 13) {
            if (s.avIn_willpower >= 10 && s.avIn_masterlove <= 49) {
              text(
                "Thank you, senorita. I'm glad you're at least appreciative of your very fortunate status as a member of my household. ",
              );
            } else {
              text('Oh, thank you girls. You make me blush. I love you too.');
            }
            text(" By the way, there's something important we need to discuss… A funny story really… ");
          }
          text(' ');
          if (s.socgood === 14) {
            text(
              "Thank you… For knowing what's best for you. I'm fortunate to have you two. You're an extraordinarily beautiful pair of girls.",
            );
          }
          text(' ');
          if (s.socgood === 15) {
            if (s.avIn_girlid === 1) {
              text(
                "Mmh… Nice knowing I have two very special young girls in my household. You two are not like everyone else. You're so smart.",
              );
            } else {
              text('Hey, we can’t all be made in the same mold, can we?');
            }
            text(
              ' By the way, this reminds me of something. Hear me out, this story is really special and you might learn something from it…',
            );
          }
          text(' ');
          if (s.socgood === 16) {
            if (s.avIn_girlid === 2) {
              text(
                "Hey, girls, chill, okay? I'm the one paying for tonight. Remember that. Haha, but I still love you.",
              );
            } else {
              text('There, ');
              show(s.avIn_girlname, '$avIn_girlname');
              text(
                ', everyone has a right to an opinion. And even if someone has weird or uncommon beliefs, I respect that.',
              );
            }
            text(
              ' Speaking of our beloved nobility, I have a really funny story I think both of you would appreciate. I heard this a while back. Do you know what you get if you…',
            );
          }
          text(' ');
          if (s.socgood === 17) {
            text(
              'I like them. I really do. Nice trees. Maybe I could purchase some, one day. But I have a whole garden to tend to. Oh, speaking of gardens, listen to this story…',
            );
          }
          text('  ');
          if (s.lovmark === true && s.socgood === undefined) {
            s.socgood = 98;
          }
          text('   ');
          if (s.socgood === 98) {
            text(
              " You're so cute when you talk about history, Lovisa. But yeah, that was really interesting. Knowing one's past is as important as knowing your present. Now that sounded like a cliché. Sorry. Haha… Anyway, let me steal the show here and tell you the real story about Redhaven. Now that we're on the subject. Redhaven's a place I've known for many years, for several reasons. Here it goes…   ",
            );
          }
          text('   ');
          if (s.socgood === undefined) {
            text(' ');
            if (t.ran === 1) {
              text("Speaking on another topic, I've got a really interesting story to tell. From my childhood. ");
              if (s.masterage >= 40) {
                text(
                  "Yeah, I know that's a time long, long ago, especially for girls your age, but still. Listen, okay?",
                );
              } else {
                text('You gotta hear me out, okay? This is a life lesson.');
              }
              text(
                " When I was about ten, me and my older brother had this hideout in Stokke Hills. And that's close to Kasey's Park which was even more crazy back then, with all sorts of stuff goin' on. Well, you see, one day we…",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'Hah… Interesting. Anyway, that got me thinking about my father. He was a strict man. But loving, loyal to his family and devoted to creating a name for himself. He never got to dine at places like this but he lived a rich life full of interesting anecdotes. One thing stands out in particular…',
              );
            }
            text(' ');
            if (t.ran === 3) {
              if (s.disp_kym >= 15) {
                text(
                  "Mmh… This place… Being here. It's not for everyone. Me getting associated with Kymanto has proven to be very beneficial. Fighting Cyker grunts, breaking into secret warehouses in Watery Eyes… Such adventures. But there's more coming, and we’d better all be prepared. Listen, okay, cuz' this might save your lives one day… ",
                );
              } else {
                text(
                  "(Smile) Anyway… We need to discuss something else. Those Kymanto people. They really want me to become a part of their House. That goes for all of us. If I'm in, you're in. Are you ready to get involved? I think we need to discuss this. Let me give you a rundown on Kymanto first. They were founded…",
                );
                t.kym = true;
              }
            }
            text(' ');
            if (t.ran === 4) {
              if (s.masterage >= 40) {
                if (s.slave1state >= 1 && s.slave2state >= 1) {
                  text('Are you two young ladies ready to hear a very amusing story that might teach you something?');
                } else {
                  text(
                    'My young lady, let me tell you a very amusing story. Listen carefully now because you might learn something.',
                  );
                }
              } else {
                text(
                  "Okay, let's change the subject. I'm gonna tell you a very interesting story now. It's about life and what not to do if you want to be a successful woman.",
                );
              }
              text(
                " Okay, the most important thing, for a girl, is not what you think. It's not her clothes, her husband or the act of bearing children. One could say that…",
              );
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "Haha. I don't know what to say to that. Oh, by the way, all of this reminds me of my younger sister. She was such a cutie, but completely out of her head. A dangerous girl who knew exactly how to handle men who tried to get in her way. You can take her lifestyle as both a warning and a good lesson. It all began one day, when she was walking to the local school house…",
              );
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (s.socbad === 1) {
            text(
              "Hey, this place is not that bad. Come on, cheer up will ya, okay? Let me tell you a funny story to make you a little less frustrated, okay? There's this guy I know…",
            );
          }
          text(' ');
          if (s.socbad === 2) {
            text(
              'Come on. You haven’t eaten anything today. At least try it. I know this one guy who refused to eat for two whole weeks. Let me tell you what happened to him… ',
            );
          }
          text(' ');
          if (s.socbad === 3) {
            text(
              "I hope everything went well in the bathroom? Sit, please. Enjoy this. You've earned it. Anyway, what do you think about that new song that they're playing everywhere? ",
            );
            t.song = true;
          }
          text(' ');
          if (s.socbad === 4) {
            text(
              "Boring? Hey come on, this place is better than Bianchi's. This place rocks. Let me tell you a story about one of the ",
            );
            t.ran = random(1, 4);
            text(' ');
            if (t.ran === 1) {
              text('waitresses who works here.');
            }
            text(' ');
            if (t.ran === 2) {
              text('bosses who runs this place.');
            }
            text(' ');
            if (t.ran === 3) {
              text('founders of this place.');
            }
            text(' ');
            if (t.ran === 4) {
              text('male servants who works here.');
            }
            text(' This is so funny… ');
          }
          text(' ');
          if (s.socbad === 5) {
            text(
              "You're probably just not feeling very well. I know a story that might cheer you up. There once was this   ",
            );
            t.ran = random(1, 4);
            text(' ');
            if (t.ran === 1) {
              text('guy I used to know. He was so special. One day he decided…');
            }
            text(' ');
            if (t.ran === 2) {
              text('dog that used to come by where I lived before I got the house in Redhaven. He was so…');
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "very special kid I used to know. He was only 12 but acted like he'd lived for a hundred years. One day…",
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'old fellow in Redhaven that I knew when I grew up. He was well over 130 years, taking those old meds that made people live longer. His father was from Earth and he told his son so many stories.   ',
              );
              if (t.ran4 === 1) {
                text(
                  'One was about this place called Universal, or Universe, Studios, I don’t recall the name. It was a huge amusement park, three times bigger than Ikaanos.',
                );
              }
              text(' ');
              if (t.ran4 === 2) {
                text(
                  "One was about his son's grandfather, who participated in the last world war that was fought between an eastern and a western block of lands. ",
                );
              }
              text(' ');
              if (t.ran4 === 3) {
                text(
                  "One was about the hero Daniel Esterhazy, whom you've probably heard about, and the theory that he was, in fact, an alien gate builder that was genetically implanted into a human body.",
                );
              }
              text('   ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><div class="tex10px"><br></div>');
      t.charm = true;
      if (s.chance >= 1) {
        text(' ');
        s.sucsoc = true;
        text('   ');
        include('Success');
        html('<br><div class="tex10px"><br></div>');
        if (s.slave1state >= 1) {
          t.girl = s.girlname;
        }
        if (s.slave1state <= 0 && s.slave2state >= 1) {
          t.girl = s.avIn_girlname;
        }
        if (s.slave1state >= 1 && s.slave2state >= 1) {
          t.girls2 = true;
        }
        if (t.askrobert !== true) {
          text(' ');
          if (t.girls2 === true) {
            text(' Your words affect the two girls, who listen to you with genuine attentiveness. ');
            show(s.girlname, '$girlname');
            text(' is the one who speaks out first: ');
          } else {
            text(
              " Your social manners affect the girl, who listens to you with genuine attentiveness. She speaks out after you've finished: ",
            );
          }
          text(' ');
        } else {
          text(' Your question starts a really interesting discussion. Lovisa takes the lead by saying: ');
        }
        html('<br><div class="tex10px"><br></div>');
        if (t.kym === true) {
          text(' ');
          el('strong', {}, () => {
            show(t.girl, '_girl');
            text(':');
          });
          html(
            " <em>That was… interesting. But yeah, I think I'm ready. It's better for all of us, isn’t it?</em>" +
              '   ',
          );
          if (s.girl1state >= 1) {
            html('<br><br>');
            el('strong', {}, () => {
              show(s.avIn_girlname, '$avIn_girlname');
              text(':');
            });
            html(' <em>I believe so too. You can count on me.</em>');
          }
          text(' ');
        }
        text('   ');
        if (t.song === true) {
          text(' ');
          el('strong', {}, () => {
            show(t.girl, '_girl');
            text(':');
          });
          html(
            ' <em>' +
              "Oh, I think it's great. Even if I'm not into that kind of music. It's stuck in my head, haha!</em>" +
              '   ',
          );
          if (s.girl1state >= 1) {
            html('<br><br>');
            el('strong', {}, () => {
              show(s.avIn_girlname, '$avIn_girlname');
              text(':');
            });
            html(
              ' <em>' +
                'Yeah, I mean, once every three years or so they release a track that touches everyone. This is such a song. Soo wonderful.</em>',
            );
          }
          text(' ');
        }
        text('     ');
        if (t.askrobert === true) {
          text(' ');
          el('strong', {}, () => {
            show(t.girl, '_girl');
            text(':');
          });
          html(
            ' <em>' +
              "So funny you asked that. Yeah, she was a powerful woman. We feared her more than we feared our Mast… I mean Mr. Robert. She would use the cane on our butts when we dropped something or didn't get the carpet clean enough, Mr Robert took us girls out on adventures in his garden. Gave us candy. It was great. Fortunately, Mrs. Robert travelled to Ikaanos and stayed there for six months at a time during the Monsoon season. </em>" +
              '   ',
          );
        }
        text('     ');
        if (t.kym !== true && t.song !== true && t.askrobert !== true) {
          text('  ');
          el('em', {}, () => {
            text(' ');
            if (s.socbad === 1) {
              text("Haha, that was pretty funny actually. Even if I've heard about that particular guy before.");
            }
            text(' ');
            if (s.socbad === 2) {
              text("Hehe, that doesn’t sound very pleasant. Okay, I'll take one bite.");
            }
            text(' ');
            if (s.socbad === 4) {
              text('Haha, is that really true? Wow, people… Man…');
            }
            text(' ');
            if (s.socbad === 5) {
              text('What? Is that true? Interesting. And frightening…');
            }
            text(' ');
          });
          text(' ');
          if (s.socbad === undefined) {
            text('     ');
            el('em', {}, () => {
              text('   ');
              if (t.ran === 1) {
                text('Gosh, makes you wonder what happened after all that…');
              }
              text(' ');
              if (t.ran === 2) {
                text("That's interesting. I wonder what happened…");
              }
              text(' ');
              if (t.ran === 3) {
                text('Wow, are you for real? Come on? Shit. Haha…');
              }
              text(' ');
              if (t.ran === 4) {
                text("That was both interesting and tragic. Wow… The world… It's crazy. Humanity is crazy.");
              }
              text(' ');
              if (t.ran === 5) {
                text('Are you sure it happened that way? Wow… Haha…');
              }
              text('   ');
            });
            text(' ');
          }
          text('   ');
        }
        html('<br><div class="tex10px"><br></div>');
        if (s.slave1state >= 1) {
          text(' ');
          show(s.girlnames, '$girlnames');
          text(' ');
          el('strong', {}, () => {
            text('Happiness (+');
            if (s.traitextro <= 74) {
              text('2');
            } else {
              text('3');
            }
            text(')');
          });
          html(' and <strong>Affection (+2)</strong> toward you have increased! ');
          s.masterlove += 2;
          s.happiness += 2;
          if (s.traitextro >= 75) {
            s.happiness += 1;
          }
          html('<br>');
        }
        text('   ');
        if (s.slave2state >= 1) {
          text(' ');
          show(s.avIn_girlnames, '$avIn_girlnames');
          text(' ');
          el('strong', {}, () => {
            text('Happiness (+');
            if (s.avIn_traitextro <= 74) {
              text('2');
            } else {
              text('3');
            }
            text(')');
          });
          html(' and <strong>Affection (+2)</strong> toward you have increased! ');
          s.avIn_masterlove += 2;
          s.avIn_happiness += 2;
          if (s.avIn_traitextro >= 75) {
            s.happiness += 1;
          }
          text(' ');
        }
        text('     ');
      }
      text('     ');
      if (s.chance <= 0) {
        text(' ');
        s.failedsoc = true;
        text(' ');
        include('Fail');
        html(
          '<br><div class="tex10px"><br></div>' +
            ' Your words are either too lame or too misplaced to improve your social situation. <br>' +
            '<div class="tex10px"><br></div>',
        );
        if (s.slave1state >= 1) {
          t.girl = s.girlname;
        }
        if (s.slave1state <= 0 && s.slave2state >= 1) {
          t.girl = s.avIn_girlname;
        }
        if (s.slave1state >= 1 && s.slave2state >= 1) {
          t.girls2 = true;
        }
        if (t.kym === true) {
          text(' ');
          el('strong', {}, () => {
            show(t.girl, '_girl');
            text(':');
          });
          html(
            ' <em>' +
              'I… I don’t know. That sounds really… dangerous. Why can’t we just continue living a normal life?</em>' +
              ' ',
          );
        }
        text('   ');
        if (t.song === true) {
          text(' ');
          el('strong', {}, () => {
            show(t.girl, '_girl');
            text(':');
          });
          html(
            ' <em>' +
              "I have no idea. I don't think the song you're referring to is that popular anymore. At least not among the youths.</em>" +
              ' ',
          );
        }
        text('   ');
        if (t.askrobert === true) {
          text(' ');
          el('strong', {}, () => {
            show(t.girl, '_girl');
            text(':');
          });
          html(' <em>Ehm… Don’t remember much but yeah, she was a powerful woman too.</em> ');
        }
        text('     ');
        if (t.song !== true && t.kym !== true && t.askrobert !== true) {
          text(' ');
          el('strong', {}, () => {
            show(t.girl, '_girl');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Ehm, okay. That was… awkward… Yeah.');
            }
            text(' ');
            if (t.ran === 2) {
              text('Oh… I see… A lesson for life… (yawn)');
            }
            text(' ');
            if (t.ran === 3) {
              text('Okay, I get it. Nice… I think…');
            }
            text(' ');
            if (t.ran === 4) {
              text('I don’t get it, sorry. So, it just… went away?');
            }
            text(' ');
            if (t.ran === 5) {
              text('Ah… I see… Well, things like that happen (awkward silence).');
            }
            text(' ');
          });
          text(' ');
        }
        text('       ');
      }
      text('       ');
    }
    text('     ');
    if (s.event === 2) {
      text('   ');
      if (s.slave1state >= 1) {
        t.girl = s.girlname;
      }
      text(' ');
      if (s.slave1state <= 0 && s.slave2state >= 1) {
        t.girl = s.avIn_girlname;
      }
      text('   ');
      if (s.slave1state >= 1 && s.slave2state >= 1) {
        t.girls2 = true;
      }
      text('        ');
      if (s.sucsoc === true) {
        text('   ');
        if (s.socbad === undefined) {
          html(' You decide to use this moment to tell a good joke: <br><div class="tex10px"><br></div>');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text(
                'Let me tell you another funny story. With a punchline. I used to know this ex-academic from Whitehaven. They barred him after he molested one of his students, who just happened to be a high-born noblegirl. Anyway, one day…',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Now this'll make you laugh. One day, while I was out fishing with my older brother, we met this old man who told us about…",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text("I know this one funny story. I've probably told you before, but here goes…");
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'Do you know the difference between a fat girl and a giant charuck? One of them knows how to bite. Haha!',
              );
            }
            text(' ');
            if (t.ran === 5) {
              text(
                'Do you know the difference between a Spheremaster and a wrool cat? One of them smells bad! Hoho… Haha… Man… ',
              );
            }
            text(' ');
          });
          text(' ');
        } else {
          html(' You try to stir up the mood even further with another good joke: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.socbad === 1) {
              text(
                "Yeah, he's famous. That guy. Another thing he did was accomplish this awesome feat that nobody's done before. One morning, he took his old, worn out surfboard and swam all the way to the reefs in the Irendorian bay. There he saw this…",
              );
            }
            text(' ');
            if (s.socbad === 2) {
              text(
                'Haha, even if famine is not something to laugh about, I knew this other slaver who had two girls that refused to eat his mushrooms. One day, the oldest girl took…',
              );
            }
            text(' ');
            if (s.socbad === 3) {
              text(
                "Do you know what that song reminds me of? What kind of animal? And what that animal's famous for? Well, listen…",
              );
            }
            text(' ');
            if (s.socbad === 4) {
              text(
                "Yeah, a fortune. Washed away. Haha… And do you know what's so funny about the whole thing? Listen…",
              );
            }
            text(' ');
            if (s.socbad === 5) {
              text("Let me tell you another one. You'll be laughing all the way home after you hear this…");
            }
            text(' ');
          });
          text(' ');
        }
        text('   ');
      }
      text('   ');
      if (s.failedsoc === true) {
        html(
          " You hope that a well-placed joke could neutralize your failed attempt at rousing your company's attention: <br>" +
            '<div class="tex10px"><br></div>',
        );
        el('em', {}, () => {
          text(' ');
          if (s.socbad === undefined) {
            text(' ');
            if (t.ran === 1) {
              text(
                "Okay… You're a terrible crowd today. Haha… But this one will make you laugh so hard that you'll orgasm and pee at the same time. Listen…",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text('This is DULL. Come on ');
              if (s.slave1state >= 1 && s.slave2state >= 1) {
                text('girls');
              } else {
                text('girl');
              }
              text('. Cheer up. Okay, let me tell you a funny story…');
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "Okay. Tough crowd today. This joke will cheer you up. But it's a bit nasty, so hold onto your seats. What is the difference between an adolescent and an adult slave? One of them will probably develop daddy issues! Haha! ",
              );
              t.daddy = true;
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "Okay. Time to get this party going. Let me tell you a joke. How do you tell a Spheremaster apart from a Charuk? One of them doesn't need an ion cannon to be a badass! Haha!",
              );
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "This is an oldie, but always so funny. I don’t know if I've said this one before but here it goes. What happens if…",
              );
            }
            text(' ');
          } else {
            text(' ');
            if (s.socbad === 1) {
              text(
                "Yeah, he's famous. That guy. Another thing he did was accomplish this awesome feat that nobody's done before. One morning, he took his old, worn out surfboard and swam all the way to the reefs in the Irendorian bay. There he saw this…",
              );
            }
            text(' ');
            if (s.socbad === 2) {
              text(
                'Haha, even if famine is not something to laugh about, I knew this other slaver who had two girls that refused to eat his mushrooms. One day, the oldest girl took…',
              );
            }
            text(' ');
            if (s.socbad === 3) {
              text(
                "Do you know what that song reminds me about? What kind of animal? And what that animal's famous for? Well, listen…",
              );
            }
            text(' ');
            if (s.socbad === 4) {
              text(
                "Yeah, a fortune. Washed away. Haha… And do you know what's so funny about the whole thing? Listen…",
              );
            }
            text(' ');
            if (s.socbad === 5) {
              text("Let me tell you another one. You'll be laughing all the way home after you hear this…");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      t.charm = true;
      html('<br><div class="tex10px"><br></div>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><div class="tex10px"><br></div>' + " You execute your joke perfectly. There's no other way to put it. ",
        );
        show(t.girl, '_girl');
        html(' responds after a couple of seconds of laughter: <br><div class="tex10px"><br></div>');
        el('em', {}, () => {
          text(' ');
          if (s.failedsoc === true) {
            text(' ');
            if (s.socbad === undefined) {
              text(' ');
              if (t.ran === 1) {
                text('Haha, stop it… My panties… Haha…');
              }
              text(' ');
              if (t.ran === 2) {
                text("Haha, that was funny. I'll remember that.");
              }
              text(' ');
              if (t.ran === 3) {
                text('Haha, Oww… Poor little girl… Haha… That was almost too much.');
              }
              text(' ');
              if (t.ran === 4) {
                text("Haha, yeah, that's true… Losers…");
              }
              text(' ');
              if (t.ran === 5) {
                text('No, I didn’t realize that. Haha, so funny.');
              }
              text(' ');
            } else {
              text(' ');
              if (s.socbad === 1) {
                text("Haha… Stop it… Just so you know… I'm still upset, okay?");
              }
              text(' ');
              if (s.socbad === 2) {
                text('Yeew… Nasty. Haha, pretty funny though.');
              }
              text(' ');
              if (s.socbad === 3) {
                text('Haha, that is true. Now I can never listen to that song again!');
              }
              text(' ');
              if (s.socbad === 4) {
                text("What? No way… Hahah… Funny… But don’t think everything's gonna be okay after this. ");
              }
              text(' ');
              if (s.socbad === 5) {
                text("Wow, for real? Man, that's crazy…");
              }
              text(' ');
            }
            text(' ');
          }
          text('     ');
          if (s.sucsoc === true) {
            text(' ');
            if (s.socbad === undefined) {
              text(' ');
              if (t.ran === 1) {
                text('He got what he deserved. Haha… Nice to hear that…');
              }
              text(' ');
              if (t.ran === 2) {
                text('Wow, there are so many interesting stories. And some are so funny… Haha…');
              }
              text(' ');
              if (t.ran === 3) {
                text("I've heard that one. But it's good!");
              }
              text(' ');
              if (t.ran === 4) {
                text('Ehm, okay… haha… That one was actually very funny.');
              }
              text(' ');
              if (t.ran === 5) {
                text("(Whispering laughter) Haha, they're such losers! All of them. ");
              }
              text(' ');
            } else {
              text(' ');
              if (s.socbad === 1) {
                text('Haha… The seas can be full of surprises…');
              }
              text(' ');
              if (s.socbad === 2) {
                text("Nasty… Fuck that's gross… But so funny… Haha…");
              }
              text(' ');
              if (s.socbad === 3) {
                text("Haha, it actually does. I've never thought about it.");
              }
              text(' ');
              if (s.socbad === 4) {
                text('No way? Haha… That was a good one.');
              }
              text(' ');
              if (s.socbad === 5) {
                text("Haha, funny… I'll remember that. ");
              }
              text(' ');
            }
            text(' ');
          }
          text('     ');
        });
        html('<br><div class="tex10px"><br></div>');
        if (s.slave1state >= 1) {
          text(' ');
          show(s.girlnames, '$girlnames');
          html(' <strong>Happiness (+1)</strong> and <strong>Affection (+1)</strong> toward you have increased! ');
          s.masterlove += 1;
          s.happiness += 1;
          html('<br>');
        }
        text('   ');
        if (s.slave2state >= 1) {
          text(' ');
          show(s.avIn_girlnames, '$avIn_girlnames');
          html(' <strong>Happiness (+1)</strong> and <strong>Affection (+1)</strong> toward you have increased! ');
          s.avIn_masterlove += 1;
          s.avIn_happiness += 1;
          text(' ');
        }
        text('     ');
      }
      text('         ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><div class="tex10px"><br></div>' +
            ' The joke is very misplaced and doesn’t lead to any improvement at all. ',
        );
        show(t.girl, '_girl');
        html(' speaks out after an uncomfortably long moment of silence: <br><div class="tex10px"><br></div>');
        el('em', {}, () => {
          text(' ');
          if (s.failedsoc === true) {
            text(' ');
            if (s.socbad === undefined) {
              text(' ');
              if (t.ran === 1) {
                text('Ehm… Okay… I don’t get it.');
              }
              text(' ');
              if (t.ran === 2) {
                text('Okay… I don’t get it but…');
              }
              text(' ');
              if (t.ran === 3) {
                text('That was… A… very sad joke…');
              }
              text(' ');
              if (t.ran === 4) {
                text('Ehm… Strange…');
              }
              text(' ');
              if (t.ran === 5) {
                text('Okay… That was a very… Special joke… ');
                if (t.girl === 'Sofia') {
                  text('Haha, hombre…');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.socbad === 1) {
                text('Alright, alright… ');
                if (t.girl === 'Lovisa') {
                  text("I'm usually good with jokes but…");
                }
                text(' ');
              }
              text(' ');
              if (s.socbad === 2) {
                text('Well… Okay… I get it…');
              }
              text(' ');
              if (s.socbad === 3) {
                text('Ehm, Okay.');
              }
              text(' ');
              if (s.socbad === 4) {
                text('Oh, I see. Interesting… Important to remember.');
              }
              text(' ');
              if (s.socbad === 5) {
                text('Oh, well, that’s how it goes I guess…');
              }
              text(' ');
            }
            text(' ');
          }
          text('     ');
          if (s.sucsoc === true) {
            text(' ');
            if (s.socbad === undefined) {
              text(' ');
              if (t.ran === 1) {
                text('(Yawn) Sorry… Okay, haha…');
              }
              text(' ');
              if (t.ran === 2) {
                text('Hehe… Okay… I see.');
              }
              text(' ');
              if (t.ran === 3) {
                text('Well, alright. Okay… I guess some people like that kind of humor…');
              }
              text(' ');
              if (t.ran === 4) {
                text('Oh, how… Ehm… I don’t know how to respond to that really… (blushing)');
              }
              text(' ');
              if (t.ran === 5) {
                text('What… Okay?');
              }
              text(' ');
            } else {
              text(" This isn't funny at all. Sorry. It's my stomach… ");
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><div class="tex10px"><br></div>');
        if (s.slave1state >= 1 && s.willpower >= 30 && s.likesadist <= 9 && t.daddy === true) {
          text(' ');
          show(s.girlnames, '$girlnames');
          html(' <strong>Affection (-1)</strong> toward you has decreased due to the unsavory nature of your joke! ');
          s.masterlove -= 1;
          text(' ');
        }
        text('     ');
      }
      text('       ');
      delete s.socgood;
      text(' ');
    }
    text('       ');
  }
  text('                         ');
  if (s.action9b === true && s.event === 3) {
    text('               ');
    if (s.event === 3) {
      text('   ');
      if (s.slave1state >= 1) {
        t.girl = s.girlname;
        t.girlids = s.girlid;
        t.girlage = s.age;
        text(' ');
        t.malove = s.masterlove;
        text(' ');
        t.will = s.willpower;
        text(' ');
      }
      text(' ');
      if (s.slave1state <= 0 && s.slave2state >= 1) {
        t.girl = s.avIn_girlname;
        t.girlids = s.avIn_girlid;
        t.girlage = s.avIn_age;
        text(' ');
        t.malove = s.avIn_masterlove;
        text(' ');
        t.will = s.avIn_willpower;
        text(' ');
      }
      text('   ');
      if (s.slave1state >= 1 && s.slave2state >= 1) {
        t.girls2 = true;
      }
      text('       ');
      if (t.girls2 === true) {
        text(
          ' You decide to use this moment and declare your undying love for the two very special ladies sitting in front of you: ',
        );
      } else {
        text(' You decide to use this moment and declare your love for the girl sitting in front of you: ');
      }
      html('<br><div class="tex10px"><br></div>');
      if (t.girls2 === true) {
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              'I just have to say that the two of you mean the world to me. Thank you for being part of my household. Thank you for adding such opulence to my life.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Girls… I love you. You're so special. My absolute favorites. That's why I've taken you here. I want you to enjoy yourselves and know that you can be the happiest girls in Ikaanos. There's no end to your possibilities if you're with me.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Girls… I cannot imagine being in a better place. Sitting here with you. But this place is nothing compared to your beauty. I'm a really lucky guy. Thanks to you.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              'I feel so lucky. Sitting here with you. Two wonderful girls who are prettier than any Irendorian sunset. I love you!',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text('You two are the best thing to ever happen to me. I love you. I need you to know that.');
          }
          text(' ');
        });
        html('<br><div class="tex10px"><br></div>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><div class="tex10px"><br></div>' +
              ' Your words sound sincere and kind, which noticeably affects the two girls. ',
          );
          show(t.girl, '_girl');
          html(' speaks out first: <br><div class="tex10px"><br></div>');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Thank… Thank you for… saying such kind words.');
            }
            text(' ');
            if (t.ran === 2) {
              text("Then we'll have to cherish this moment (smile). Cheers!");
            }
            text(' ');
            if (t.ran === 3) {
              text("No, you're just saying that. Well, thanks anyway (smile).");
            }
            text(' ');
            if (t.ran === 4) {
              text("Do you think? Because that's a very pretty sight. Thanks!");
            }
            text(' ');
            if (t.ran === 5) {
              text("Thank you. I guess… I guess you're important to us too. Cheers.");
            }
            text(' ');
          });
          html('<br><div class="tex10px"><br></div>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Happiness (+1)</strong> and <strong>Affection (+2)</strong> toward you have increased! ');
          s.masterlove += 2;
          s.happiness += 1;
          html('<br>');
          show(s.avIn_girlnames, '$avIn_girlnames');
          html(' <strong>Happiness (+1)</strong> and <strong>Affection (+2)</strong> toward you have increased! ');
          s.avIn_masterlove += 2;
          s.avIn_happiness += 1;
          text('   ');
        }
        text('   ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html('<br><div class="tex10px"><br></div> Your words are not received as you thought they would be. ');
          show(t.girl, '_girl');
          html(' responds after a long moment of silence: <br><div class="tex10px"><br></div>');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("That's… Ehm, kind… of you to say.");
            }
            text(' ');
            if (t.ran === 2) {
              text('Okay. I need to take some water. Will you pass it to me, ');
              show(s.avIn_girlname, '$avIn_girlname');
              text('?');
            }
            text(' ');
            if (t.ran === 3) {
              text('Hehe… Okay. ');
              show(s.avIn_girlname, '$avIn_girlname');
              text('. Will you pass the bread basket please?');
            }
            text(' ');
            if (t.ran === 4) {
              text("The water they're serving here is a bit stale. Probably river water…");
            }
            text(' ');
            if (t.ran === 5) {
              text('Oh, okay… Ehm… (cough)… Killer weather, right?');
            }
            text(' ');
          });
          text(' ');
        }
        text('   ');
      }
      text('       ');
      if (t.girls2 !== true) {
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.girlids === 1) {
            text(' ');
            if (t.ran4 === 1) {
              text(
                'Lovisa, my sweet little history nerd. I freaking love you. Your smile, your… beautiful petite body… Your kindness. Everything is so perfect about you. ',
              );
              if (s.masterage >= 40) {
                text('I could be your dad but hey… Love never grows old… ');
                t.spec = 1;
                text(' ');
              }
            }
            text(' ');
            if (t.ran4 === 2) {
              text(
                "Sorry, Lovisa… You're just so beautiful. I love you. I've always been into petite blondes but you also give me intelligence, kindness and servitude in the same package. I couldn't be happier.",
              );
            }
            text(' ');
            if (t.ran4 === 3) {
              text(
                "You make me so happy, Lovisa. Your wits, your cuteness. You're perfect. I love you with all my heart.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 2) {
            text(' ');
            if (t.ran4 === 1) {
              text(
                "My feisty forest girl… A man couldn’t wish for anything better. I love you. Not only your body and sweet face, but your character… Your history. Everything. Fuck those Kymanto slavers. You ended up here. That’s what's important. ",
              );
            }
            text(' ');
            if (t.ran4 === 2) {
              text(
                "Your getting caught by Kymanto is the best thing that ever happened to me. I love everything about you and I'm happy that you've come to me. ",
              );
              t.spec = 2;
              text(' ');
            }
            text(' ');
            if (t.ran4 === 3) {
              text(
                "You're so special… And I love it. Not like all the other cute girls… You've walked your own path in life.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 3) {
            text(' ');
            if (t.ran4 === 1) {
              text('My sweet Amelia… Why did The Moons send you to me? I am indeed a lucky ');
              if (s.masterage >= 40) {
                text('old');
              }
              text(' guy. I love you. Always know that.');
            }
            text(' ');
            if (t.ran4 === 2) {
              text(
                "I need to tell you something. You're my life, Amelia. I could never live without you. You're perfect.",
              );
            }
            text(' ');
            if (t.ran4 === 3) {
              text(
                "You're so perfect. A mature woman, always cheerful. Cute. Service-minded. I love you. In every possible way.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 4) {
            text(' ');
            if (t.ran4 === 1) {
              text(
                "I know that you probably miss your home and all that. Living in this metropolis is probably hard on you. But I'm here to help you. In any way possible. Because I love you. You're perfect.",
              );
            }
            text(' ');
            if (t.ran4 === 2) {
              text(
                "You're so perfect. Your style, your tattoos. Everything. I love you. The best girl in Ikaanos is not even from Ikaanos. Haha…",
              );
            }
            text(' ');
            if (t.ran4 === 3) {
              text(
                "Why are you so damn cute? Stop it. This guy here just can't get enough. I absolutely and wholeheartedly love you, Juno.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 5) {
            text(' ');
            if (t.ran4 === 1) {
              text(
                "Sweet Piper. The moment I saw you in Miss Devious store I knew you were mine. That I should rescue you from that place. Must've been dreadful years. Now you're here and I love every second I get to spend with you. ",
              );
              t.spec = 3;
              text(' ');
            }
            text(' ');
            if (t.ran4 === 2) {
              text(
                "I absolutely love you. And I'm not talking about those gorgeous breasts or your superstar face. I'm talking about Piper Holdman, the girl I saved. My princess. My queen.",
              );
            }
            text(' ');
            if (t.ran4 === 3) {
              text("You're fantastic. In every way. Thanks. I love you.");
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 6) {
            text(' ');
            if (t.ran4 === 1) {
              text(
                "My little Michelle. There's so much to love about you. Your quirky personality, your cute face, your determination. I love every part of you. Know that you're perfect and special.",
              );
            }
            text(' ');
            if (t.ran4 === 2) {
              text(
                "Why do you have to be so damn cute? I can't think straight. I love you, Michelle. With all my heart.",
              );
            }
            text(' ');
            if (t.ran4 === 3) {
              text(
                "I'm so happy that I saved you from that laundry place and decided to take you into my household. Because I love you. In every possible way. You're perfect.",
              );
              t.spec = 4;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 7) {
            text(' ');
            if (t.ran4 === 1) {
              text(
                "We get along so nicely together, don’t you think? You're a mature, grown woman, not one of those ghastly teenagers this city's so full of. And I absolutely love it. Getting some intellectual exchange for once. And the fact that I'm madly in love with you only make things better.",
              );
            }
            text(' ');
            if (t.ran4 === 2) {
              text("You are… Fantastic. Absolutely gorgeous. And your mind… Wow. One of Ikaanos' brightest.");
            }
            text(' ');
            if (t.ran4 === 3) {
              if (s.newsroom >= 1) {
                text(
                  "Writing any good stories lately down in that newsroom I built for you? I hardly get to see you, Nicole! And that's tough, considering I love you. Madly… Deeply.",
                );
              } else {
                text(
                  "Maybe we should build you an office. You've been scribbling all day. I guess you want to return to work? And I'd love to see you happy, because… I love you. I love you with all my heart.",
                );
              }
              text(' ');
              t.spec = 5;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 8) {
            text(' ');
            if (t.ran4 === 1) {
              text(
                "I absolutely love you. My dear, beautiful girl. You're the essence of beauty. Tall, long hair, cute face… Man… People are staring at us. Please, hide your face so we don’t get burned!",
              );
            }
            text(' ');
            if (t.ran4 === 2) {
              text(
                "You're stunning. Sitting here in that lovely dress. I absolutely adore you. Know that I'm your humble servant, your guide and your protector. Forever.",
              );
            }
            text(' ');
            if (t.ran4 === 3) {
              text(
                "I want to make you happy. I want to make you a star. You're absolutely gorgeous and I love you with all my life. What are your wishes?",
              );
              t.spec = 6;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 9) {
            text(' ');
            if (t.ran4 === 1) {
              text('My lovely Señorita. Sitting here like a queen. I love you. With all my heart.');
            }
            text(' ');
            if (t.ran4 === 2) {
              text('My fiery Señorita. Being here with you is… like a dream. I love you. I am devoted to you.');
            }
            text(' ');
            if (t.ran4 === 3) {
              text(
                "I hope life's better with me now that you've had some time to think about it? I can give you whatever you want and we could conquer the world together. I love you. With all my heart.",
              );
              t.spec = 7;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 10) {
            text(' ');
            if (t.ran4 === 1) {
              text(
                "So young… Such a tragic life. But now you're here, with me. Ready to start over. Getting snatched away like that when you were only 13… Disastrous for a young girl who just started out in the world of grown-ups. Anyway… Despite all this… I gotta say… I love you. Not just your looks but the entire package. Your brightness… Everything.",
              );
            }
            text(' ');
            if (t.ran4 === 2) {
              text(
                "I absolutely adore you. You're a brainy whiz-kid that's learned life's hard lesson. And that makes me crazy… You're the best woman I've ever had.",
              );
            }
            text(' ');
            if (t.ran4 === 3) {
              text(
                "You're so cute. I love you… Everything is so perfect about you. Your wits, your looks… Man… I'm lucky. This must be such a contrast from that prison camp you grew up in…",
              );
              t.spec = 8;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.girlids >= 11) {
            text(' ');
            if (t.ran4 === 1) {
              text("I absolutely love you. You're the best girl I've ever been with. Remember that.");
            }
            text(' ');
            if (t.ran4 === 2) {
              text("You're so fantastic in every way. So cute. So mature. I love you!");
            }
            text(' ');
            if (t.ran4 === 3) {
              text("You're the best thing that's ever happened to me. Please stay with me forever.");
            }
            text(' ');
          }
          text('   ');
        });
        html('<br><div class="tex10px"><br></div>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html('<br><div class="tex10px"><br></div> Your words sound sincere and strike ');
          show(t.girl, '_girl');
          html(' right in the heart. She responds after a second: <br><div class="tex10px"><br></div>');
          el('em', {}, () => {
            text('     ');
            t.ran4 = random(1, 3);
            text('   ');
            if (t.will >= 5) {
              text('   ');
              if (t.spec === 1) {
                text(' ');
                if (t.ran4 === 1) {
                  text(
                    "Hehe, I guess it never does… (Awkward smile). You're right, you could be my dad, but I'll never get the same intellectual exchange from a younger guy. ",
                  );
                  if (t.malove >= 60) {
                    text("And… I'm kinda into you too. I like you. A lot.");
                  } else {
                    text('And I think maybe I can learn to love you.');
                  }
                  text(' ');
                  if (t.scarefactor >= 2) {
                    text(
                      "But there are some issues we need to solve first if this should become… Genuine… I'm still kinda upset, you know.",
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran4 === 2) {
                  text(
                    "(Blushing) I… I kinda like the connection we have at least. I'm not into younger guys. I need an older man to take care of me. ",
                  );
                  if (t.scarefactor >= 2) {
                    text("But I've not forgotten about that stuff you did earlier… If you want me to speak honestly…");
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran4 === 3) {
                  text(
                    'Thanks. I… Well, I like older guys so… I guess we have something to work on, don’t we? (Smile) ',
                  );
                  if (t.malove >= 75) {
                    text('And I already love you so…');
                  }
                  text(' ');
                  if (t.scarefactor >= 2) {
                    text("But I'm still upset. Just so you know…");
                  }
                  text(' ');
                }
                text(' ');
              }
              text('   ');
              if (t.spec === 2) {
                text(' ');
                if (t.ran4 === 1) {
                  text(' ');
                  if (t.malove >= 50) {
                    text('Well… I have to say that my life has improved considerably. Thanks.');
                  } else {
                    text('You still got some stuff to prove, okay? But… Thanks… I guess.');
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran4 === 2) {
                  if (t.malove >= 50) {
                    text('I kinda like you too ');
                    show(s.pcFirstName, '$pcFirstName');
                    text(
                      ". Things have improved. I loved the jungles but not the “living like a fucking rat” part. You could say I'm better off now.",
                    );
                  } else {
                    text('I still need to be convinced before I can say the same… But… Thanks…I guess.');
                  }
                }
                text(' ');
                if (t.ran4 === 3) {
                  if (t.malove >= 50) {
                    text(
                      "I… I like you too. I guess I'm better off now instead of havin' to be chased around like a wrool cat all day.",
                    );
                  } else {
                    text(
                      "Personally, I'm not completely convinced that this life's any better. But things could change. Oh, and… Thanks. I don’t love you but it's good to know that someone cares. (Fake smile)",
                    );
                  }
                }
                text(' ');
              }
              text('   ');
              if (t.spec === 3) {
                text(' ');
                if (t.ran4 === 1) {
                  text(
                    "Thanks! Well… It was… In the way she treated us. The mind-numbing hours of orgies that never sought to pleasure the receiving side. But now I'm here… A new life.",
                  );
                }
                text(' ');
                if (t.ran4 === 2) {
                  text(
                    "Do you know that… I was scheduled for one of those 72-hour orgies they have at Dockgrave, just the day after you came and rescued me? Poor Samantha had to take that… I feel sorry for her. Well… Now I'm here. And thank you for your kind words, Sir.",
                  );
                }
                text(' ');
                if (t.ran4 === 3) {
                  text(
                    "I'm happy that I managed to stand straight when you came and rescued me. I don’t know how many plugs my ass had taken that day. Thank you. For everything.",
                  );
                }
                text(' ');
              }
              text('     ');
              if (t.spec === 4) {
                text(' ');
                if (t.ran4 === 1) {
                  text(
                    "Thanks… Even if I loved that apartment, I guess I'm better off now living in a real house. Mrs. Oakton's oldest son stared at me all the time and used to do this fucking thing with his tongue that made it really clear what he wanted to do with me. Yeew. Disgusting. Ehm, sorry. Didn’t want to spoil the mood with my old stories. Thank you for your kind words. ",
                  );
                  if (t.malove >= 70) {
                    text('I really, really like you too.');
                  }
                }
                text(' ');
                if (t.ran4 === 2) {
                  text(
                    "Thank you. I'm sooo grateful too. I think those laundry studs kept me for their boss, who was away on a long business trip to the north. That's why they didn't rape me. So I guess you arrived just in time.",
                  );
                }
                text(' ');
                if (t.ran4 === 3) {
                  text(
                    "Thank you. Very kind of you to say that. One more week there and I'd probably have killed myself. So, you arrived just in time. Thanks for that. And for your kind words.",
                  );
                }
                text(' ');
              }
              text('   ');
              if (t.spec === 5) {
                text(' ');
                if (s.newsroom >= 1) {
                  text(' Thank you. (Smile) I like you too, and you know that.   ');
                  if (t.ran === 1) {
                    text(
                      "Not much really. Been writin' a bit about those cultists who made it all the way to the city gates a couple of days back, and the shootout that followed. People like to read about stuff like that. And that happens all the time. The Skyguard sucks sometimes.",
                    );
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text(
                      "Ehm, well, yeah, Great House hostilities. Like always. But I'll not get into details right now. Not here.",
                    );
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text(
                      "I'm still working on that long essay on Molly Paine and the Empress Wars. She's a living legend. I should take a bike and visit her castle one day, to get an in-person interview.",
                    );
                  }
                  text(' ');
                  if (t.ran >= 4) {
                    text(
                      'Not much really. Some easy articles on Spheremaster happenings that will not get our house blown out by an ion cannon (smile).',
                    );
                  }
                  text('   ');
                } else {
                  text(' ');
                  if (t.ran4 === 1) {
                    text("I would love that. I'd make sure it'll benefit the whole household too, Mr. ");
                    show(s.pcLastName, '$pcLastName');
                    text('.');
                  }
                  text(' ');
                  if (t.ran4 === 2) {
                    text(
                      "That would make my life complete. I'm so close now, and we got the space. In the basement. And I'll pay you back with the extra income.",
                    );
                  }
                  text(' ');
                  if (t.ran4 === 3) {
                    text(
                      "I promise that it'll be the best investment you've ever made. I got the know-how, the wits, the contacts and the spirit to make the Redhaven Tribunal a success.",
                    );
                  }
                  text(' Oh, and thank you for your kind words, by the way! ');
                }
                text(' ');
              }
              text('   ');
              if (t.spec === 6) {
                text(' ');
                if (t.ran4 === 1) {
                  text(
                    'Oh, thank you… How very kind of you to say that. Well, ehm… Hearing my songs played on the radio perhaps? Starting my own Grid Page. Things like that would be super cool and super fun. I would call my page "Rachel Official" and write about fashion, makeup and how to make your hair look perfect. Mm… Dreams… (sad smile)',
                  );
                }
                text(' ');
                if (t.ran4 === 2) {
                  text(
                    'Oh… Ehm… Actually I\'ve been thinking about my future Grid Page. "Rachel Official". I would invest all my time in that. And I know you can, like, pay House Teresto for storage in the Flash Fort, so I can upload pics and not just texts. It\'s expensive, like 25 bucks per day. But that would be so worth it, Mr. ',
                  );
                  show(s.pcLastName, '$pcLastName');
                  text('. Oh, thank you for your kind words (smile).');
                }
                text(' ');
                if (t.ran4 === 3) {
                  text(
                    "Thank you for your kind words! Well… Except for singing in New Eden and becoming a famous pop star? I guess… That's about it (laughter). My idols are Kelly Parkman, Leslie Winnipeg, Charlie House and Loira Branmo. Standing with them would be a dream coming true for me. ",
                  );
                }
                text(' ');
              }
              text('   ');
              if (t.spec === 7) {
                text(' ');
                if (t.ran4 === 1) {
                  text('Haha, easy now, señor. ');
                  if (t.malove >= 70) {
                    text(
                      "I love you too papa, but we gotta take this slow. I got some stuff that's still hanging over my head, okay? And I love you too. Now take this bread and give me that nice smile of yours.",
                    );
                  } else {
                    text(
                      "This is going a bit too fast and I still got stuff that I'm buried in. Take it easy, okay. But thanks. I appreciate it.",
                    );
                  }
                }
                text(' ');
                if (t.ran4 === 2) {
                  text(
                    'You know your way around a lady, señor. I gotta give you that. Thanks. But spare me that conquer the world stuff. You sound like a big baby (laughter).',
                  );
                }
                text(' ');
                if (t.ran4 === 3) {
                  text(
                    "Kind words. But be honest… You want puta after this, eh? Come on? Haha, only kidding. You're okay. This is a nice date!",
                  );
                }
                text(' ');
              }
              text('   ');
              if (t.spec === 8) {
                text(' ');
                if (t.ran4 === 1) {
                  text(
                    "Thanks… Grew up? Well, I had to become an adult right then and there. And do what was expected from an adult. I don’t wanna think about it. Not here. Let's have fun instead, okay? (smile)",
                  );
                }
                text(' ');
                if (t.ran4 === 2) {
                  text(
                    "Talking about it makes it easier somehow. Being the guard master's favorite girl for three years didn't help… if you know what I mean. But playing along, acting like an obedient servant, saved me from physical scars at least. Oh, thanks! I appreciate your kind words!",
                  );
                }
                text(' ');
                if (t.ran4 === 3) {
                  text(
                    "I was lucky to be the guard master's pet. It was worse to serve in the guard barracks. Twenty men, sometimes sharing only two girls… Imagine the orgies taking place in there… No… Let's not do that. Not here. Oh thanks. Your words are warming!",
                  );
                }
                text(' ');
              }
              text('       ');
              if (t.spec === undefined) {
                text(' ');
                if (t.ran === 1) {
                  text("Oh.. Thank you… I'm blushing here.");
                }
                text(' ');
                if (t.ran === 2) {
                  text('Oww… How very kind of you to say that.');
                }
                text(' ');
                if (t.ran === 3) {
                  text("That's nice to hear. How kind of you.");
                }
                text(' ');
                if (t.ran === 4) {
                  text("Oh thank you… I'm not used to such words.");
                }
                text(' ');
                if (t.ran === 5) {
                  text('Thank you for your kind words… Mr. ');
                  show(s.pcLastName, '$pcLastName');
                  text('. Much appreciated.');
                }
                text('   ');
                if (t.malove >= 75) {
                  text(' ');
                  if (t.ran4 === 1) {
                    text('I love you too! Just so you know.');
                  }
                  text(' ');
                  if (t.ran4 === 2) {
                    text('I absolutely love you too by the way (smile)!');
                  }
                  text(' ');
                  if (t.ran4 === 3) {
                    text("You're my sweetheart. I'll always be yours.");
                  }
                  text(' ');
                }
                text(' ');
              }
              text('   ');
              if (t.malove <= 19) {
                text(' ');
                if (t.ran4 === 1) {
                  text(
                    "By the way… We still got some stuff to work on so don’t think I'm gonna be your girlfriend just yet.",
                  );
                }
                text(' ');
                if (t.ran4 === 2) {
                  text("By the way, don’t think this changes anything. I'm still not fond of you.");
                }
                text(' ');
                if (t.ran4 === 3) {
                  text("By the way, I'm far away from being your sweetheart. Just to make that clear.");
                }
                text(' ');
              }
              text('   ');
            }
            text('   ');
            if (t.will <= 4) {
              text('   ');
              if (t.ran === 1) {
                text('Oh, but great Master, I love you too. Know that.');
              }
              text(' ');
              if (t.ran === 2) {
                text('I… I absolutely love you too. I am your humble servant.');
              }
              text(' ');
              if (t.ran === 3) {
                text('You are the best, Mr. ');
                show(s.pcLastName, '$pcLastName');
                text('. I am your slave, in bed, in servitude, and in combat. And I… love it…');
              }
              text(' ');
              if (t.ran === 4) {
                text('I love you too. You are my everything, Mr. ');
                show(s.pcLastName, '$pcLastName');
                text('.');
              }
              text(' ');
              if (t.ran === 5) {
                text('Oww, you are my everything Mr. ');
                show(s.pcLastName, '$pcLastName');
                text('. I love you too.');
              }
              text('     ');
            }
            text('   ');
          });
          html('<br><div class="tex10px"><br></div>');
          if (s.slave1state >= 1) {
            text(' ');
            show(s.girlnames, '$girlnames');
            html(' <strong>Affection (+2)</strong> towards you has increased! ');
            s.masterlove += 2;
            text(' ');
          }
          text('   ');
          if (s.slave2state >= 1) {
            text(' ');
            show(s.avIn_girlnames, '$avIn_girlnames');
            html(' <strong>Affection (+2)</strong> towards you has increased! ');
            s.avIn_masterlove += 2;
            text(' ');
          }
          text('      ');
        }
        text('                               ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html(
            '<br><div class="tex10px"><br></div>' +
              " You're unsuccessful in your attempt to affect the girl, who responds",
          );
          if (t.will <= 4) {
            text(', still obediently,');
          }
          html(' after a moment\'s silence: <br><div class="tex10px"><br></div>');
          el('em', {}, () => {
            text('     ');
            if (t.will >= 5) {
              text('   ');
              if (t.ran === 1) {
                text("Ehm, okay. Thanks. Oh, look, I think the food's coming! …No, it was for the neighboring table.");
              }
              text(' ');
              if (t.ran === 2) {
                if (s.weatherroll >= 5) {
                  text('Nice weather we have today. It was a… nice walk over the bridge…');
                } else {
                  text(
                    'Horrible weather outside. Yikes… We should fetch a ride home in a cart with a roof. I don’t want to get wet. In any way.',
                  );
                }
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  "Oh… (blushing)… I… I have to say that… I'm thankful for letting… Oh, the food's coming! No… he served another table…",
                );
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  "Ehm… Thanks. Oh, by the way, did you hear about that shootout in the Westside? Not that it's… uncommon with shootouts there. But I think I heard it the other day.",
                );
              }
              text(' ');
              if (t.ran === 5) {
                text('(Blushing) Oh… Thanks… Why are people watching? I think you were too loud… Anyway…');
              }
              text('   ');
            }
            text('   ');
            if (t.will <= 4) {
              text('   ');
              if (t.ran === 1) {
                text('(Fake smile) I love you too. You know that. My body, my mind, and my heart… belongs to you.');
              }
              text(' ');
              if (t.ran === 2) {
                text('I… love… you too… Mr. ');
                show(s.pcLastName, '$pcLastName');
                text('. Always…');
              }
              text(' ');
              if (t.ran === 3) {
                text('You are my… Master and I love you, ');
                show(s.pcLastName, '$pcLastName');
                text('. With… All my heart.');
              }
              text(' ');
              if (t.ran === 4) {
                text("You're my sweetheart too… I love… you… I belong to you…");
              }
              text(' ');
              if (t.ran === 5) {
                text('Thank you… Kind Sir. I… love you too, of course (fake smile).');
              }
              text('   ');
            }
            text('   ');
          });
          text('      ');
        }
        text('                                                 ');
      }
      text('       ');
    }
    text('                      ');
  }
  text('                         ');
  if (s.round === 1 && s.saybad === true) {
    text('             ');
    include('DiceRolls');
    text('   ');
    s.chance = s.manipulate;
    text(' ');
    s.chance += 20;
    text(' ');
    if (s.arenascore >= 30) {
      s.chance += 10;
    }
    text(' ');
    t.mani = true;
    text('   ');
    if (t.pep === 3) {
      text(' ');
      s.chance -= s.willpower;
      text(' ');
      s.chance -= s.avIn_willpower;
      text(' ');
    }
    text('   ');
    if (t.pep === 2) {
      text(' ');
      s.chance -= 40;
      text(' ');
    }
    text('   ');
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
    text('               ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><br>');
      if (t.pep === 2) {
        html(
          "You're unsuccessful in affecting your dinner date, who seems more irritated than afraid after you've exclaimed your degrading words. She responds after a short moment of silence: <br>" +
            '<br>',
        );
        if (s.slave1state >= 1) {
          t.first = true;
          text(' ');
          s.sadista = s.likesadist;
          s.willp = s.willpower;
        }
        if (s.slave2state >= 1) {
          t.sec = true;
          text(' ');
          s.sadista = s.avIn_likesadist;
          s.willp = s.avIn_willpower;
        }
        el('em', {}, () => {
          text(' ');
          if (s.willp >= 30 && s.likesadist <= 39) {
            text(' ');
            s.arend -= 2;
            text(' ');
            if (t.ran === 1) {
              text("That's not the proper way to treat a lady. Fuck you too, okay?");
            }
            text(' ');
            if (t.ran === 2) {
              text("I'm not scared. I'm not some toy you can treat in whatever way you want. Remember that, okay.");
            }
            text(' ');
            if (t.ran === 3) {
              text(
                'Taking me out to an expensive restaurant and then speak to me like this? What kind of sicko are you?',
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "You're not right in the head. Taking me to a place like this and then… uttering such words. I'm a free-thinking woman, okay?",
              );
            }
            text(' ');
            if (t.ran === 5) {
              text('You sound pathetic speaking like that. Thanks for spoiling this evening.');
            }
            html('<br><br>');
            t.down = true;
            if (t.first === true) {
              s.masterlove -= 3;
              s.scarefactor += 1;
              if (s.willpower >= 40) {
                s.scarefactor += 1;
              }
            } else {
              s.avIn_masterlove -= 3;
              s.avIn_scarefactor += 1;
            }
          } else {
            text(' ');
            s.arend -= 1;
            text(' ');
            if (t.ran === 1) {
              text('Oh.. I… I guess I must improve then…');
            }
            text(' ');
            if (t.ran === 2) {
              text("I… I'm sorry you feel that way.");
            }
            text(' ');
            if (t.ran === 3) {
              text("Alright… I get it. I'll improve or whatever.");
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'But kind Sir, why speak such words in a place like this? It doesn’t suit a gentleman of your stature.',
              );
            }
            text(' ');
            if (t.ran === 5) {
              text("It's not fitting to speak like that in here, Master. Please, keep your voice down.");
            }
            text('   ');
          }
          text(' ');
        });
        text('   ');
        if (t.down === true) {
          html(' Her <strong>Affection (-3)</strong> toward you has decreased!');
        }
        text('   ');
      }
      text('   ');
      if (t.pep === 3) {
        html(
          '   The two girls are stronger when they are together, and you have no success in affecting their obedience with your dominant words. <br>' +
            '<br>' +
            ' Except for a couple of held-back comments and snarls, your slur creates nothing more than anger and loss of affection.   ',
        );
        s.arend -= 2;
        text(' ');
        s.scarefactor += 1;
        text(' ');
        s.avIn_scarefactor += 1;
        text(' ');
        s.happiness -= 1;
        text(' ');
        s.avIn_happiness -= 1;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.avIn_masterlove -= 2;
        text('     ');
      }
      text('       ');
    }
    text('                     ');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br>');
      if (t.pep === 3) {
        text("You're mentally strong enough to affect your female audience and both ");
        show(s.girlname, '$girlname');
        text(' and ');
        show(s.avIn_girlname, '$avIn_girlname');
        html(' are noticeably shaken by your act of dominance. <br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.likesadist <= 39 && s.willpower >= 4) {
            text(' ');
            s.arend -= 1;
            text(' ');
            if (t.ran === 1) {
              text('You… You don’t have to speak like that. Please, ');
              show(s.callname, '$callname');
              text('… We understand what you want, okay?');
            }
            text(' ');
            if (t.ran === 2) {
              text('No, please… Don’t… Don’t speak like that… ');
              if (s.masterlove >= 60) {
                text('I thought you… That you loved me.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text("Please… You're embarrassing us, ");
              show(s.callname, '$callname');
              text('. We understand, okay?');
              if (s.masterlove >= 60) {
                text('You know I… I like you. You don’t have to be rude.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 4) {
              text('No please… I… I know my place… Okay…');
            }
            text(' ');
            if (t.ran === 5) {
              text('Okay… I… I don’t know what to say.');
              if (s.masterlove >= 60) {
                text('I… I thought we had a thing going. You and I.');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            s.arend += 1;
            text(' ');
            if (s.likesadist >= 40) {
              s.arend += 2;
            }
            text(' ');
            if (t.ran === 1) {
              text('Oh ');
              show(s.callname, '$callname');
              text('… I love… I love it when you treat me like a whore.');
            }
            text(' ');
            if (t.ran === 2) {
              text('I am your obedient slave. You never have to speak like that. I know my place.');
            }
            text(' ');
            if (t.ran === 3) {
              text('I am your your slave. I don’t own my body. ');
              t.obody = true;
            }
            text(' ');
            if (t.ran === 4) {
              text('Mmh… This slave loves it when his master speaks like that.');
            }
            text(' ');
            if (t.ran === 5) {
              text('I am your property. You decide for me.');
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(s.avIn_girlname, '$avIn_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.avIn_likesadist <= 39 && s.avIn_willpower >= 4) {
            text(' ');
            if (t.ran === 1) {
              text("That's… So rude… But… I… I guess I should know my place.");
            }
            text(' ');
            if (t.ran === 2) {
              text("Please… You're… embarrassing us…");
            }
            text(' ');
            if (t.ran === 3) {
              text("No, please, don’t speak like that… You're embarrassing us.");
            }
            text(' ');
            if (t.ran === 4) {
              text('Why… Why do you have to be so rude? Okay. I get it.');
            }
            text(' ');
            if (t.ran === 5) {
              text('(Faint sobbing)');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('I am your humble servant, ');
              show(s.avIn_callname, '$avIn_callname');
              text('. No need to correct me or tell me what to do.');
            }
            text(' ');
            if (t.ran === 2) {
              text("I am your servant forever. I… You know I'll listen to any commands you throw at me.");
            }
            text(' ');
            if (t.ran === 3) {
              text('This ');
              if (s.age <= 19) {
                text('young');
              }
              text(' body ');
              if (t.obody === true) {
                text('also');
              }
              text(' belongs to you, ');
              show(s.avIn_callname, '$avIn_callname');
              text('. Of that you can be certain.');
            }
            text(' ');
            if (t.ran === 4) {
              text('I am your humble servant. Your will is my law.');
            }
            text(' ');
            if (t.ran === 5) {
              text(
                'This slave here is just happy to be in such a fantastic place, together… with her favorite, and only master.',
              );
            }
            text('   ');
          }
          text(' ');
        });
        text('     ');
        if (t.ran === 1 && s.willpower >= 15) {
          html('<br><br>');
          s.willpower -= 1;
          show(s.girlnames, '$girlnames');
          html(' <strong>WILLPOWER (-1)</strong> has decreased.');
        }
        text('   ');
        if (t.ran <= 2 && s.avIn_willpower >= 15) {
          html('<br><br>');
          s.avIn_willpower -= 1;
          show(s.avIn_girlnames, '$avIn_girlnames');
          html(' <strong>WILLPOWER (-1)</strong> has decreased.');
        }
        text('   ');
        s.scarefactor += 1;
        text(' ');
        s.avIn_scarefactor += 1;
        text(' ');
        s.happiness -= 1;
        text(' ');
        s.avIn_happiness -= 1;
        text(' ');
        s.masterlove -= 2;
        text(' ');
        s.avIn_masterlove -= 2;
        text('   ');
      }
      text('   ');
      if (t.pep === 2) {
        html(
          " You manage to affect your company, who's noticeably shaken by your dominant ways. The girl finally says with a timid voice: <br>" +
            '<br>',
        );
        if (s.slave1state >= 1) {
          t.first = true;
          text(' ');
          s.sadista = s.likesadist;
          s.willp = s.willpower;
        }
        if (s.slave2state >= 1) {
          t.sec = true;
          text(' ');
          s.sadista = s.avIn_likesadist;
          s.willp = s.avIn_willpower;
        }
        el('em', {}, () => {
          text(' ');
          if (s.sadista <= 39 && s.willp >= 4) {
            text(' ');
            s.arend -= 1;
            text(' ');
            if (t.ran === 1) {
              text("That's… So rude… But… I… I guess I should have known my place.");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Please… You're… embarrassing us… I think… I think those noblemen over there overheard what you said to me.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text("No, please, don’t speak like that… You're embarrassing us.");
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'Why… Why do you have to be so rude? Okay. I get it. I know your type and that I should watch myself.',
              );
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "(Faint sobbing) Please. Don’t… Don’t act like that. I beg you. I'll improve… whatever it is you want me to improve on. Just try and act nicer, okay?",
              );
            }
            text(' ');
          } else {
            text(' ');
            s.arend += 1;
            text(' ');
            if (t.ran === 1) {
              text('I am your humble servant. No need to correct me or tell me what to do.');
            }
            text(' ');
            if (t.ran === 2) {
              text("I am your servant forever. I… You know I'll listen to any commands you throw at me.");
            }
            text(' ');
            if (t.ran === 3) {
              text('This body belongs to you, Master. Of that you can be certain.');
            }
            text(' ');
            if (t.ran === 4) {
              text('I am your humble servant. Your will is my law.');
            }
            text(' ');
            if (t.ran === 5) {
              text(
                'This slave here is just happy to be in such a fantastic place, together… with her favorite, and only master.',
              );
            }
            text('   ');
          }
          text(' ');
        });
        text('   ');
        if (s.willp >= 15 && t.ran === 1) {
          html('<br><br>');
          if (t.first === true) {
            show(s.girlnames, '$girlnames');
          } else {
            show(s.avIn_girlnames, '$avIn_girlnames');
          }
          html(' <strong>WILLPOWER(-1)</strong> has decreased.   ');
          if (t.first === true) {
            s.willpower -= 1;
            s.scarefactor += 1;
            text(' ');
          } else {
            s.avIn_willpower -= 1;
            s.avIn_scarefactor += 2;
            text(' ');
          }
          text('   ');
        }
        text('   ');
        delete s.sadista;
        delete s.willp;
        text('     ');
      }
      text('   ');
    }
    text('               ');
    delete s.donebad;
    text(' ');
    delete s.saybad;
    text('     ');
  }
  text('                 ');
  if (s.round === 2 && s.event === 0 && s.event6 !== true) {
    text(' ');
    s.firstsit = true;
    text(' ');
    s.dfood = random(1, 7);
    text(' ');
    s.devent = random(1, 6);
    text(' ');
    addhours(1);
    text(' ');
    s.daycount += 10;
    text('   ');
    if (s.daycount >= 90 && s.daycount <= 160) {
      t.apwork = true;
    }
    text('   ');
    s.masterhunger += 40;
    text(' ');
    if (s.slave1state >= 1) {
      s.hunger += 30;
      if (t.ran1 >= 4) {
        s.aw += 1;
      }
      text(' ');
    }
    text('   ');
    if (s.action4b === true) {
      s.donebad2 = true;
    }
    text(
      "   After waiting for almost an hour, you're served by a pair of waitresses who bring you four large plates crammed with food. Today's special is   ",
    );
    if (s.dfood === 1) {
      text(
        '"The Voyage Underneath the Sea" – a delicious mix of steelblades, fawnfish, yellow shrimp and three other aquatic animals together with spicy sauces and domestic potatoes and broccoli crowned with garlic butter.',
      );
    }
    text(' ');
    if (s.dfood === 2) {
      text(
        '"The Age of Elvis" – consisting of over 20 hamburgers forming two small pyramids. They differ in size and seasoning and vary in composition from fully vegetarian to reptile avian. Five different types of French fries and ten colorful dips add further to the palette of deliciousness.',
      );
    }
    text(' ');
    if (s.dfood === 3) {
      text(
        "\"Esterhazy's Stews\" – the famous recipes from Earth's brainchild and tech-God are more pleasing to the taste buds than to the eye. A wide variety of vegetables and spices float around in four large kettles that take up a large portion of the table. There's also a basket of newly baked bread on the side.",
      );
    }
    text(' ');
    if (s.dfood === 4) {
      text(
        '"A Heaven of Hickory" – that transports the diner into an interesting world of grilled meat laced with unique spice mixes and seasoning. Ribs, fillet and chunks of pork float around in a haze of smoke that\'s further enhanced by the side dishes – French fries, potato salad, grilled leeks and fried chili cheese balls.',
      );
    }
    text(' ');
    if (s.dfood === 5) {
      text(
        '"The World of Raana" – an interesting mix of over 35 mini dishes that takes the table guests on a remarkable journey from New Eden, to the outposts of Gandaria, deep into the swamps of Westside and then back through the sophisticated districts of Crow\'s End and North Whitehaven. There\'s something for everyone.',
      );
    }
    text(' ');
    if (s.dfood === 6) {
      text(
        '"The Golden Dragon" – a sophisticated 19th century inspired dinner with grilled dragon eel, smoked salmon, leeks, lettuce and Hasselback potatoes. It feels like you\'re really dining in a restaurant from the late 1800s, as even the plates are guaranteed to be of genuine age, imported from Earth centuries ago when the gates were still open.',
      );
    }
    text(' ');
    if (s.dfood === 7) {
      text(
        '"Pizza Time" – consisting of an age-old bread-based delicacy that was very popular during the 21st century. Eight smaller dishes honor crusty pan pizzas, the Scandinavian "kebabpizzan" and Italian variants with lots of pepperoni and mozzarella cheese. Additional bread, five different sauces and bowls of spices make room for a lot of experimentation that\'ll leave every guest satisfied.',
      );
    }
    html('<br><br><strong>Staff: </strong> ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('There we go, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(". Enjoy. Let us know if there's something else you need.");
      }
      text(' ');
      if (t.ran === 2) {
        text('There. Enjoy. Just holler if you need anything.');
      }
      text(' ');
      if (t.ran === 3) {
        text('I hope this will prove satisfactory, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('. Let us know of you need anything.');
      }
      text(' ');
      if (t.ran === 4) {
        text("And here's a pair of napkins. You'll need them. Trust me. Enjoy, Sir.");
      }
      text(' ');
      if (t.ran === 5) {
        text('There. Let me refill your glasses. Enjoy, and please let us know if you need anything.');
      }
      text(' ');
    });
    html('<br><br>');
    if (s.devent === 1) {
      text(' ');
      if (t.girlbusy >= 1) {
        t.proud = true;
        text('You knew this would happen, and you bask in the glory it gives you. ');
        show(t.singer, '_singer');
        text(
          " enters the stage just a moment after you've taken your first bite. She puts on a show together with a couple of other girls, singing, dancing and showing their gorgeous bodies to the crowd – in a very sophisticated manner.",
        );
      } else {
        text(
          "The cha-cha girls are on stage today, hopping, dancing and playing strange instruments, dressed in 1920s clothing that makes them look almost alien. The fact that they're so cute saves this act from being nothing more than annoying.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.devent === 2) {
      text(
        "Michael Twain enters the scene 15 minutes after you've been served and lets his lonely guitar take the audience away into a dreamy and highly pleasant atmosphere. His good looks and cheerful, yet polite, character add even more to the highly gratifying ambience in the great hall. You know a professional when you see one.",
      );
    }
    text(' ');
    if (s.devent === 3) {
      text(
        "The Roxettes are on the stage tonight, singing, dancing and entertaining the crowd in various ways. You're thrown between comedy acts, decent ballads and sexy, yet sophisticated dancing numbers. ",
      );
      if (t.girlbusy === 1) {
        show(t.singer, '_singer');
        text(
          ' is one of The Roxettes tonight, and she seems to actually enjoy herself while performing together with the other girls.',
        );
      }
    }
    text(' ');
    if (s.devent === 4) {
      text(
        "The main star for tonight is Leslie Winnipeg, one of Ikaanos' most famous ballad singers. The overly-sexy 22-year-old woman enters the stage in a gown that looks like a million stars and instantly becomes the audience's sweetheart. Her unique, somewhat nasally voice expresses her dignified approach to a new wave of folk ballads that have recently come to life in Westside's lower classes. You enjoy every second of it.",
      );
    }
    text(' ');
    if (s.devent === 5) {
      if (t.girlbusy >= 1) {
        t.proud = true;
        text('Your girl, ');
        show(t.singer, '_singer');
        text(
          ", takes the stage today and makes everyone aware that she's your girl by throwing you a professional kiss before the act begins. She then entertains the crowd in a highly affluent way by singing, dancing and telling a few careful jokes that create a few heartwarming chuckles. ",
        );
      } else {
        text(
          'Dolores Hannigan takes the stage today – a girl of Irish descent who plays sad songs from her ancestral home. The tunes are very fitting in a place like this and her angelic voice almost takes you away to a dreamy place for the next two hours. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.devent === 6) {
      text(
        "A popular duo will entertain the guests today – Lambar Henzel, a famous piano player, age 19, and his little sister, 13-year-old Amanda Henzel, who's even more famous for her quick violin fingers. The brother-sister duo plays classic ballads focusing on the 21st and 22nd century, and are as skilled as they are cute to look at.",
      );
    }
    text('     ');
    t.ran = random(1, 4);
    text(' ');
    if (s.boueat === true && t.ran <= 2 && t.proud !== true) {
      html(
        '<br><br>' +
          ' Unfortunately, your association with a woman that has been shunned by Ikaanos’ socialites (Nicole Boulay), causes a heavy drop in <strong>' +
          'Influence!</strong> ',
      );
      s.credit -= 100;
      text(' ');
    }
    text('     ');
    if (t.proud === true) {
      html(
        '<br><br> Everyone in this room knows that the main actress is your girl, which raises your <strong>' +
          'Influence (+100)</strong> by a considerable amount! ',
      );
      s.credit += 100;
      text(' ');
    }
    text('   ');
    if (s.slave1state >= 1 && s.happiness <= 69) {
      html('<br><br>');
      show(s.girlnames, '$girlnames');
      html(' <strong>Happiness (+1)</strong> has increased! ');
      s.happiness += 1;
      text(' ');
    }
    text('   ');
    if (s.slave2state >= 1 && s.avIn_happiness <= 69) {
      html('<br><br>');
      show(s.avIn_girlnames, '$avIn_girlnames');
      html(' <strong>Happiness (+1)</strong> has increased! ');
      s.avIn_happiness += 1;
      text(' ');
    }
    text('        ');
    delete s.boueat;
    text(' ');
    delete s.drinkname;
    text(' ');
  }
  text('       ');
  if (s.round === 2 && s.event >= 1) {
    text('   ');
    if (s.slave1state >= 1) {
      t.girl = s.girlname;
      t.girlids = s.girlid;
      t.girlage = s.age;
      text(' ');
      t.malove = s.masterlove;
      text(' ');
      t.will = s.willpower;
      text('   ');
      if (s.likesadist >= 40 && s.happiness >= 10 && s.scarefactor <= 1) {
        t.sexfeel = true;
      }
      text(' ');
      if (s.likepussy >= 70 && s.masterlove >= 75 && s.happiness >= 10 && s.scarefactor <= 1) {
        t.sexfeel = true;
      }
      text(' ');
      if (s.willpower <= 0 && s.likesadist <= 39) {
        t.sexfeelmeh = true;
      }
      text('   ');
    }
    text('   ');
    if (s.slave1state <= 0 && s.slave2state >= 1) {
      t.girl = s.avIn_girlname;
      t.girlids = s.avIn_girlid;
      t.girlage = s.avIn_age;
      text(' ');
      t.malove = s.avIn_masterlove;
      text(' ');
      t.will = s.avIn_willpower;
      text('   ');
      if (s.avIn_likesadist >= 40 && s.avIn_happiness >= 10 && s.avIn_scarefactor <= 1) {
        t.sexfeel = true;
      }
      text(' ');
      if (s.avIn_likepussy >= 70 && s.avIn_masterlove >= 75 && s.avIn_happiness >= 10 && s.avIn_scarefactor <= 1) {
        t.sexfeel = true;
      }
      text(' ');
      if (s.avIn_willpower <= 0 && s.avIn_likesadist <= 39) {
        t.sexfeelmeh = true;
      }
      text('   ');
    }
    text('   ');
    if (s.slave1state >= 1 && s.slave2state >= 1) {
      t.girls2 = true;
    }
    text('             ');
    if (s.event === 1) {
      text('   ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      html(
        '      You try to socialize even if the hearty meal and loud entertainment is a bit distracting: <br>' +
          '<div class="tex10px"><br></div>',
      );
      el('em', {}, () => {
        text('   ');
        if (s.devent === 1) {
          text('   ');
          if (t.girlbusy >= 1) {
            text(' ');
            if (t.ran4 === 1) {
              text("She's so perfect. Our beautiful ");
              show(t.singer, '_singer');
              text(
                " up there on the stage. I feel so proud. And look over there… It's Lord Commander Salmore! I hope he'll take notice of our Household after this. ",
              );
              s.credit += 5;
            }
            text(' ');
            if (t.ran4 === 2) {
              text('Look at her… Acting all professional. We sure are blessed.');
            }
            text(' ');
            if (t.ran4 === 3) {
              text('Our own ');
              show(t.singer, '_singer');
              text("! Look at her go. Damn, we're getting famous. Haha.");
            }
            text(
              ' But we have to discuss some stuff about our household and its future. What my goals are. Okay, listen, this is important… ',
            );
          } else {
            text(' ');
            if (t.ran4 === 1) {
              text('Mmh… Delicious. ');
              if (s.dfood === 3) {
                text('We should cook more of these stews at home.');
              }
              text(
                " Anyway, I need to tell you an interesting story about me and my brother. Before I forget it. It's about Crystal Hills really. The guards saw us as urchins despite our upper-middle-class background, so we never got past the bridge. But one day, my brother stole a rowboat… ",
              );
              t.spec = 1;
              text(' ');
            }
            text(' ');
            if (t.ran4 === 2) {
              text(
                "This food reminds me of a friend I used to have. He was a real wannabe Spheremaster… You should've met this guy; he was fucking crazy. Started his career as a DuraSteel pointer at Westside Assembly Plant. Haha, one day he…",
              );
            }
            text(' ');
            if (t.ran4 === 3) {
              text(
                "Hey listen… Damn. They're too loud. (Raises voice) Anyway, listen, I’ve got this theory that I need you to hear. About what's really happening with the Spheremasters… ",
              );
              t.spec = 2;
              text(' ');
            }
            text(' ');
          }
          text('   ');
        }
        text(' ');
        if (s.devent === 2) {
          if (s.dfood === 2) {
            text(
              "You can't beat a good burger. But hey, I think that Jensen's serves better burgers than this. Okay, the French Fries are okay here but still… Too dry. ",
            );
          } else {
            text('Delicious. One of my favorite dishes.');
          }
          text(
            ' Oh, by the way, let me tell you a story. I used to date this girl from Whitehaven Academy and one day… ',
          );
          t.spec = 3;
          text(' ');
        }
        text(' ');
        if (s.devent === 3) {
          if (s.dfood === 4) {
            text('Grilled ribs… Juicy meat… Man… The taste is… heavenly. I love it. ');
          } else {
            text('This is fantastic. Mmh… ');
            if (s.goldwine >= 1) {
              text('I need to enslave the cooks of The Golden Dragon. Give me a collar, ');
              show(t.girl, '_girl');
              text(
                ", and join the fight… Haha… Sorry, I've almost finished an entire bottle of wine all by myself… Pardon me. ",
              );
              t.spec = 4;
            } else {
              text(
                'We should be inspired by the cooks of The Golden Dragon. They are the best humanity has to offer. Mmh… By the Moons…',
              );
            }
          }
          text(
            ' Anyway… All this talk reminds me of an old friend and what he used to say… Listen carefully because this is a good lesson.',
          );
        }
        text(' ');
        if (s.devent === 4) {
          if (s.dfood === 1) {
            text(
              "Seafood. Mmmh… The foundation of Ikaanos’ unprecedented growth and prosperity. We're lucky it's so fucking delicious. ",
            );
          } else {
            text('Oh I love this… Mmh… The spices… Everything is blended to perfection.');
          }
          text(
            " By the way, I was meaning to bring this up. And I've probably told this before. But… This Leslie girl, she's super-famous, right? On the fucking radio all the time? Wringing her body for carefree upper-class teens at Amber Mall when they have shows there? Well, it wasn’t always like that. My father told me about the years when he grew up, and how much more civilized certain parts of Ikaanos have become, just… during my lifetime. My father said that they used to…    ",
          );
        }
        text(' ');
        if (s.devent === 5) {
          text('   ');
          if (t.girlbusy >= 1) {
            text(' ');
            if (t.ran4 === 1) {
              text(' ');
              if (s.dfood === 7) {
                text('Mmm… Pizza. I love this.');
              } else {
                text("This is delicious. Mmh… 2,000 calories each or I won't let you leave this place! (smile)");
              }
              text(' Oh, look at her. Our own ');
              show(t.singer, '_singer');
              text(". One of Ikaanos' jewels. We're lucky to have her in our household. ");
              t.spec = 5;
            }
            text(' ');
            if (t.ran4 === 2) {
              text('Look at our lovely ');
              show(t.singer, '_singer');
              text(
                ". She's grown since she started here. That girl can aim for the stars. I know it. Anyway, that reminds me of a story of a girl that was not so fortunate. Okay, listen.",
              );
            }
            text(' ');
            if (t.ran4 === 3) {
              text('This is godly. Our lovely ');
              show(t.singer, '_singer');
              text(
                " up on stage, while we're eating this delicious meal. I am the luckiest guy alive. Mmh… Speaking of luck. I met a friend yesterday while I was out walking. Let me tell you his story because it's amazing. ",
              );
              t.spec = 6;
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran4 === 1) {
              text(
                "We're having so much fun… I love this place. But I'm gonna let you in on a little secret. A secret about this place that they don’t want you to know. Okay, the thing is…",
              );
            }
            text(' ');
            if (t.ran4 === 2) {
              text(
                "Hey, do you want me to let you in on a little secret? I've heard some rumors lately that something's about to happen in Crystal Hills. Between two Great Houses. It could erupt in a month or next year… Who knows…? Anyway, the thing is…",
              );
            }
            text(' ');
            if (t.ran4 === 3) {
              text(
                'Oh look at that redhead. I could fu… Mmmh… I love her. By the way, all this dreamy music reminds me of something. Let me tell you a little story about a girl I used to know. ',
              );
            }
            text(' ');
          }
          text('   ');
        }
        text(' ');
        if (s.devent === 6) {
          text('   ');
          if (t.ran4 === 1) {
            if (s.dfood === 6) {
              text('This is classy. 600-year-old China plates, ');
              if (s.goldwine >= 1) {
                text('a bottle of Côtes-de-Rouge');
              } else {
                text('fresh spring water');
              }
              text(' and piano music in the background. ');
            } else {
              text('Mmmh… I love ');
              if (s.goldwine >= 1) {
                text("this Côtes-de-Rouge… It's one of a kind.");
              } else {
                text('this food. I can never have enough.');
              }
            }
            if (s.goldwine >= 1) {
              t.spec = 7;
            }
            text(
              " And look at that little girl playing. By The Moons, she's marvelous! This restaurant can really pull in a crowd. Despite their prices. I guess they know what they're doing. It gets me thinking. Why not set up a business like this? Listen, I got some ideas…",
            );
          }
          text(' ');
          if (t.ran4 === 2) {
            text('Look at those kids playing. ');
            if (s.masterage <= 23) {
              text("Well, kids and kids, the guy's almost my age, but his face is that of a ten-year-old. Haha…");
            }
            text(
              " Man, I could sit here smiling all night. People say their mother's Russian, so I guess that's where they got those fingers from. ",
            );
            if (t.girlids === 1 || t.girlids === 10) {
              t.spec = 8;
            }
          }
          text(' ');
          if (t.ran4 === 3) {
            text(
              "I can't believe this is real. Listen… That duo is so fantastic. It gets me thinking. The importance of being coordinated and learning about each other. How we function. Physically, mentally and spiritually. Exploring each other's limits, bodies and beliefs. It will strengthen us as a team. ",
            );
            t.spec = 9;
          }
          text('     ');
        }
        text(' ');
      });
      html('<br><div class="tex10px"><br></div>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><div class="tex10px"><br></div> Your company follows you with genuine interest and ');
        show(t.girl, '_girl');
        html(' responds almost immediately: <br><div class="tex10px"><br></div>');
        el('em', {}, () => {
          text(' ');
          if (t.spec === 1) {
            text(
              'And you just rowed around the Irendorian bay? For an entire day? Well, I gotta say… Skyguard knows how to teach trespassers a lesson. Haha… So funny…',
            );
          }
          text(' ');
          if (t.spec === 2) {
            text(
              'Do you think? Yeah, the Mastersphere losing one of its main reactors would explain the surprisingly large presence of Spheremasters lately. What are they up to?',
            );
          }
          text(' ');
          if (t.spec === 3) {
            text(
              "Haha… I believe I've heard that before. Or a similar story. Anyway, gosh, poor girl. Good luck finding her again.",
            );
          }
          text(' ');
          if (t.spec === 4) {
            text("Haha, no worries. You're so funny when you're drunk!");
          }
          text(' ');
          if (t.spec === 5) {
            text(
              "Yeah, she's gorgeous. We should all try to… stick together. Be nice to one another. It'll strengthen our bond and our outward power. ",
            );
          }
          text(' ');
          if (t.spec === 6) {
            text("Oh, really? And he's… A Skyguard General now? Amazing.");
          }
          text(' ');
          if (t.spec === 7) {
            text('    ');
            if (t.girlids === 1) {
              text("Oh, yes, I love classy wine. And this is from Red River's best vineyards.");
            }
            text(' ');
            if (t.girlids === 2) {
              text("Wine's okay, I guess. A gin and tonic would have been even better.");
            }
            text(' ');
            if (t.girlids === 3) {
              text('I like a good glass of wine. But just one…');
            }
            text(' ');
            if (t.girlids === 4) {
              text("I don’t like wine at all, but I agree it's a symbol of the old world.");
            }
            text(' ');
            if (t.girlids === 5) {
              text("I've been sober for so long with Miss Devious that any alcohol makes me dizzy. Sorry about that.");
            }
            text(' ');
            if (t.girlids === 6) {
              text("Yeew, I hate wine. So… Sorry for saying that out loud, but it's true.");
            }
            text(' ');
            if (t.girlids >= 7) {
              text('A glass or two makes a girl much happier.');
            }
            text(' Anyway, that other stuff you talked about… Interesting… We should discuss it again sometime…   ');
          }
          text(' ');
          if (t.spec === 8) {
            text("Haha, that's probably why. But allow me to correct you, Mr. ");
            show(s.pcLastName, '$pcLastName');
            text(', they’re called Pan-Asians since the 22nd century. "Russians" is a dated word (careful smile).');
          }
          text(' ');
          if (t.spec === 9) {
            text(
              "Yeah, I get what you're saying. It's smart… really. I cannot really say anything against that. This world is crazy if you think about it. Sometimes you just have to… work as a team no matter what.",
            );
          }
          text('     ');
          if (t.spec === undefined) {
            text(' ');
            if (t.ran === 1) {
              text(' ');
              if (t.sexfeel === true) {
                text(
                  "(Whisper) This is so nice… And you're so smart… It makes this girl all wet… I hope you've got something planned for tonight? (Smile)",
                );
              } else {
                text("Oh that's really interesting. I agree. MMh… This is so nice. I love this place.");
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 2) {
              text("Haha, that's so true. Gosh, I'm feeling so good right now. Thanks.");
            }
            text(' ');
            if (t.ran === 3) {
              if (t.sexfeel === true) {
                text(
                  "You're so funny… Haha… (Whisper) Let me... satisfy you when we return home, okay? I need to pay you back. Like your little whore who's just been fed… (Naughty smile).",
                );
              } else {
                text("MMh… Haha… Interesting. Gosh, I'm feeling so relaxed right now. I love this. ");
                if (t.scarefactor >= 2 && t.willpower >= 10) {
                  text("But don’t think I've forgotten about what you've done to me.");
                }
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 4) {
              text("Haha, interesting. But I feel there's more to this… story or whatever you wanna call it…");
            }
            text(' ');
            if (t.ran === 5) {
              if (t.sexfeel === true && t.scarefactor <= 1) {
                text(
                  "Haha… that's so cool. (Whisper) Hey, Master… (Smile) I'm so horny right now. I could just go down on you underneath the table and take your load for dessert. But I know it's against the rules here so we'll have to wait…",
                );
              } else {
                text(
                  "Haha, that leaves you wondering. MMh… It's so nice here. And the entertainment. I'll never forget this evening. ",
                );
                if (t.scarefactor >= 2) {
                  text("Even if I'm still upset!");
                }
              }
              text(' ');
            }
            text(' ');
          }
          text('     ');
        });
        text('   ');
        if (t.spec === 2 && s.slave2state >= 1 && s.avIn_willpower >= 40 && s.avIn_girlid !== 1) {
          html('<br><div class="tex10px"><br></div>');
          el('strong', {}, () => {
            show(s.avIn_girlname, '$avIn_girlname');
            text(':');
          });
          html(
            ' <em>' +
              "It's either that or the fact that those old coots are getting too horny. So they come looking for real pussy down on Raana.</em>" +
              ' ',
          );
        }
        text('   ');
        if (t.spec === 3 && s.slave2state >= 1 && s.avIn_willpower >= 40 && s.avIn_girlid !== 1) {
          html('<br><div class="tex10px"><br></div>');
          el('strong', {}, () => {
            show(s.avIn_girlname, '$avIn_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text("A normal girl, who's not a slave, would call that offensive… Mr. ");
            show(s.pcLastName, '$pcLastName');
            text('... (smirk)');
          });
          text(' ');
        }
        text('     ');
        if (t.spec === 5 && s.slave2state >= 1 && s.avIn_willpower >= 40 && s.avIn_girlid === 2) {
          html('<br><div class="tex10px"><br></div>');
          el('strong', {}, () => {
            show(s.avIn_girlname, '$avIn_girlname');
            text(':');
          });
          html(" <em>And power is all that matters in this godforsaken world. Believe me. I'm an ex-raider.</em> ");
        }
        text('   ');
        if (t.spec === 8 && s.slave2state >= 1 && s.avIn_willpower >= 30) {
          html('<br><div class="tex10px"><br></div>');
          el('strong', {}, () => {
            show(s.avIn_girlname, '$avIn_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text("You're so cute ");
            show(t.girl, '_girl');
            text(', always the little history nerd. Cheers! Or should we say zda-ró-vye? Haha…');
          });
          text(' ');
        }
        text('   ');
        if (t.spec === 9 && s.slave2state >= 1 && s.avIn_willpower >= 40 && s.avIn_likesadist <= 19) {
          html('<br><div class="tex10px"><br></div>');
          el('strong', {}, () => {
            show(s.avIn_girlname, '$avIn_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('(Whisper) Hey ');
            show(s.girlname, '$girlname');
            text(", he just wants to get laid. That's a fancy way of asking for sex (giggle).");
          });
          text(' ');
        }
        text('       ');
        if (s.slave1state >= 1 && s.happiness <= 69) {
          html('<br><div class="tex10px"><br></div>');
          show(s.girlnames, '$girlnames');
          text(' ');
          el('strong', {}, () => {
            text('Happiness (+');
            if (s.traitextro <= 74) {
              text('1');
            } else {
              text('2');
            }
            text(')');
          });
          text(' has increased! ');
          s.happiness += 1;
          text(' ');
          if (s.traitextro >= 75) {
            s.happiness += 1;
          }
          text(' ');
        }
        text('   ');
        if (s.slave2state >= 1 && s.avIn_happiness <= 69) {
          html('<br><div class="tex10px"><br></div>');
          show(s.avIn_girlnames, '$avIn_girlnames');
          text(' ');
          el('strong', {}, () => {
            text('Happiness (+');
            if (s.avIn_traitextro <= 74) {
              text('1');
            } else {
              text('2');
            }
            text(')');
          });
          text(' has increased! ');
          s.avIn_happiness += 1;
          text(' ');
          if (s.avIn_traitextro >= 75) {
            s.happiness += 1;
          }
          text(' ');
        }
        text('     ');
      }
      text('     ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><div class="tex10px"><br></div>' +
            " You're unsuccessful in entertaining your crowd as your words are either too lame or just plain awkward. ",
        );
        show(t.girl, '_girl');
        html(' responds after a moment\'s silence: <br><div class="tex10px"><br></div>');
        el('em', {}, () => {
          text(' ');
          if (t.will >= 5) {
            text(' ');
            if (t.spec === 1) {
              text('And you just rowed around the Irendorian bay? Sounds very… unrealistic… ');
              t.row = true;
            }
            text(' ');
            if (t.spec === 2) {
              text("Ehm… Okay… I don’t care so much about what's going on up there…");
              t.mastercare = true;
            }
            text(' ');
            if (t.spec === 3) {
              text('Okay… Well... I guess I should say… Poor girl…');
            }
            text(' ');
            if (t.spec === 5) {
              text('Okay… I see… Well…');
            }
            text(' ');
            if (t.spec === 6) {
              text('(Yawn) Sorry… Didn’t hear that last sentence…');
            }
            text(' ');
            if (t.spec === 7) {
              text('Ehm, you’ve probably had enough of that…');
            }
            text(' ');
            if (t.spec === 8) {
              text("Okay… That's a weird thing to say…");
            }
            text(' ');
            if (t.spec === 9) {
              text('Ehm… Okay… Bodies…? I think I know where this is going… ');
              t.laid = true;
            }
            text(' ');
            if (t.spec === 4) {
              text("Ehm… Please… You're embarrassing us…");
            }
            text(' ');
            if (t.spec === undefined) {
              text(' (Yawn) Okay… I see… Well… Interesting… ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.spec === 1) {
              text('(Yawn) HA. HA. What a nice… story…');
            }
            text(' ');
            if (t.spec === 2) {
              text('Oh! So… interesting. (Tired smile)');
            }
            text(' ');
            if (t.spec === 3) {
              text('(Yawn) Ouch. So sad to hear that…');
            }
            text(' ');
            if (t.spec === 5) {
              text('Okay… I see… Well…');
            }
            text(' ');
            if (t.spec === 6) {
              text("(Yawn) Sorry… I'm not tired and you're super-interesting. The best date a girl could have.");
            }
            text(' ');
            if (t.spec === 7) {
              text("Wine is… a girl's best friend, Master. (yawn)");
            }
            text(' ');
            if (t.spec === 8) {
              text("Ha. Ha. You're soo cool, Master.");
            }
            text(' ');
            if (t.spec === 9) {
              text('I am… ready to join with you, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('… Always…');
            }
            text(' ');
            if (t.spec === 4) {
              text("Haha. You're so funny… I love you, ");
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.spec === undefined) {
              text(" (Yawn) Okay… I see… Oh, you're soooo interesting… (Fake smile)   ");
            }
            text(' ');
          }
          text(' ');
        });
        text('       ');
        if (
          t.laid === true &&
          s.slave2state >= 1 &&
          s.avIn_willpower >= 30 &&
          s.avIn_likesadist <= 19 &&
          s.avIn_masterlove <= 59 &&
          s.avIn_happiness >= 10
        ) {
          html('<br><div class="tex10px"><br></div>');
          el('strong', {}, () => {
            show(s.avIn_girlname, '$avIn_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text('(Whispering) Haha, yeah, watch it ');
            show(s.girlname, '$girlname');
            text(', he just wants to get laid.');
          });
          text(' ');
        }
        text('   ');
        if (
          t.row === true &&
          s.slave2state >= 1 &&
          s.avIn_willpower >= 30 &&
          s.avIn_happiness >= 10 &&
          s.avIn_int >= 40 &&
          s.avIn_masterlove <= 49
        ) {
          html('<br><div class="tex10px"><br></div>');
          el('strong', {}, () => {
            show(s.avIn_girlname, '$avIn_girlname');
            text(':');
          });
          html(
            ' <em>' +
              'Haha, no I don’t think any man could row 200 miles with a boat just like that. Prove me wrong, but it just doesn’t add up.</em>' +
              ' ',
          );
        }
        text('   ');
        if (
          t.mastercare === true &&
          s.slave2state >= 1 &&
          s.avIn_willpower >= 30 &&
          s.avIn_happiness >= 10 &&
          s.avIn_int <= 39
        ) {
          html('<br><div class="tex10px"><br></div>');
          el('strong', {}, () => {
            show(s.avIn_girlname, '$avIn_girlname');
            text(':');
          });
          html(' <em>Not me either. Just old, boring men doing boring stuff…</em> ');
        }
        text('   ');
      }
      text('       ');
    }
    text('     ');
    if (s.event === 2) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text('    ');
      if (t.girls2 === true) {
        text(' You turn to ');
        show(s.girlname, '$girlname');
        text(", who's sitting closest to you, and ask the girl a rather personal question: ");
      } else {
        text(' You lean over toward your date and ask her a rather personal question: ');
      }
      html('<br><div class="tex10px"><br></div>');
      t.ran = random(1, 2);
      el('em', {}, () => {
        text(' ');
        if (t.girlids === 1) {
          text(' ');
          if (t.ran === 1) {
            text(
              'Hey, Lovisa, that Mr. Roberts guy… Did he really treat you as a daughter…? I know he… looked at adolescent girls in a very… special way… Are you sure… that… he…',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'I heard some rumors at Kymanto that you were… destined for another… place… Another Master…? Right before I bought you. Can you tell me a little about that?',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.girlids === 2) {
          text(' ');
          if (t.ran === 1) {
            text(
              'I heard from a Kymanto slaver that you were… a target of other guys… Guards… Who wanted to punish you? I hope he… saved you from all that?',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "How was life out in the jungles…? Be honest now, okay? I mean, it can't all be as good as the tribalists want us to believe.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.girlids === 3) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Can you tell me any more details on that first owner of yours? Who bought you when you were 13? I'd like to know… See it as a professional question.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "How was life under that Spheremaster you used to serve? I know you confronted him and signed a life-time slave document voluntarily. Why? That's very uncommon.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.girlids === 4) {
          text(' ');
          if (t.ran === 1) {
            text(
              'I know this is hard, but it might help you to… deal with it. What happened during those weeks you spent with them raider thugs I saved you from?',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'What are your plans here in Ikaanos? Really? What are your dreams? And I COMMAND you to speak like a free woman now and not as a servant. (Smile)',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.girlids === 5) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Sorry to ask this but… What's the worst thing that ever happened to you at Miss Devious? You don’t have to answer.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "It's strange talking about this here at The Golden Dragon but… I know sexual service has been… your life, since an early age… How did you get along with Mr. Fallon? Your first Master, right? Did he tell you anything interesting about his adventures?",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.girlids === 6) {
          text(' ');
          if (t.ran === 1) {
            html(
              "Tell me about your life in the dorms at Whitehaven Academy. I'd very much like to know how it is inside a <strong>" +
                "girl's house</strong> as I'm not allowed to stay there (laughter).",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'What did that old Cyker guy promise you when you signed that contract that meant he was to pay for your tuition in exchange for services?',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.girlids === 7) {
          text(' ');
          if (t.ran === 1) {
            text('Who were your parents? Nicole Boulay is like a blank sheet. I want to know more.');
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Have you ever been in love? When did you get your first boyfriend? I bet you've had plenty of those.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.girlids === 8) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Rachel, I know you've lived several years in the jungles, together with some of the most… intriguing cults that have ever existed. A marvelous adventure. To say the least. Did you see anything strange out there?",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'Tell me more about this cult that you belonged to before Kymanto hunted it down and took you all as prisoners.',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.girlids === 9) {
          text(' ');
          if (t.ran === 1) {
            text('What is your dream? What do you want to do with your life?');
          }
          text(' ');
          if (t.ran === 2) {
            text('Tell me more about this kingpin boyfriend of yours, who went down in a blaze of glory.');
          }
          text(' ');
        }
        text(' ');
        if (t.girlids === 10) {
          text(' ');
          if (t.ran === 1) {
            text(
              "I know it's hard talking about that prison camp, but… Did you experience any kindness from the guards? Did you make any friends? Tell me more about it.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Why did the Academy banish a 13-year-old girl? Something must've happened. I know about your background, and why you ended up in that prison camp. But why would the Academy attack a child like that?",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.girlids === 11) {
          text(' ');
          if (t.ran === 1) {
            text(
              'Okay, just trying some casual conversation here. What did you do while sitting for all those months up at the Mastersphere? In that prison cell? And the guards… did they treat you badly?',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Okay, let's discuss politics. Why did you join the rebellion? What made you leave that fancy life of yours and head out in the jungles? For real.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.girlids === 12) {
          text(' So, tell me about Raikan! That Asian district. It sounds like a really interesting place. ');
        }
        text(' ');
        if (t.girlids === 13) {
          text(' Tell me about your parents, Caitlin. ');
          if (s.daysa <= 3) {
            text('From what the slave keeper told me, I understand they were very special people');
          } else {
            text('It sounds like they were very special people');
          }
          text('. ');
        }
        text(' ');
        if (t.girlids === 14) {
          text(' ');
          if (s.broway <= 19) {
            text(
              'So… I know my brother was a kind man. Especially toward his slaves. But what was the nicest thing he ever did? And did he really treat all his slaves like he treated you? I mean, you were really young. And exceptionally cute.',
            );
          }
          text(' ');
          if (s.broway >= 20 && s.broway <= 29) {
            text(
              "Okay, this might be hard to talk about, but I believe it could make me a better slave keeper and make the two of us know each other better. What part of my brother's training did you like the least? What was her really… bad at?",
            );
          }
          text(' ');
          if (s.broway >= 30) {
            text('I know my brother was a strict man… Especially toward his slaves. Did he have any qualities at all?');
          }
          text(' ');
        }
        text(' ');
        if (t.girlids === 15) {
          text(
            ' So, Eliana. This might be awkward to talk about, but… Ehm, I think we can be open with each other, right? Tell me about your most affluent customer. Someone who came back, except me, of course, and made an impression in a special way. ',
          );
        }
        text(' ');
        if (t.girlids === 16) {
          text(
            ' So, Dakota. Tell me something personal about you. I just love getting into that cute little head of yours (smile).  ',
          );
        }
        text(' ');
        if (t.girlids === 17) {
          text(
            ' So, Aisha. Tell me about your mother and father. How was it like growing up in the palace district?  ',
          );
        }
        text(' ');
        if (t.girlids === 51) {
          text(' Tell me something more about the Adler family. How is your relationship with Arizona? ');
        }
        text(' ');
        if (t.girlids === 54) {
          text(' So, Rhea. Are you still hearing those voices? ');
        }
        text(' ');
        if (t.girlids === 56) {
          text(
            ' After you came to my household, desperately asking me to take you in, how… did you talk to Iryna about that? (Laughs) To my surprise, she gave you up willingly, treating you almost like an asset. ',
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (t.girlids === 1 && t.ran === 1) {
        s.chance -= 30;
      }
      if (t.will <= 2) {
        s.chance += 30;
      }
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> The girl takes a deep breath and responds: ');
        el('em', {}, () => {
          html('<br><br>');
          if (t.girlids === 1) {
            text(' ');
            if (t.ran === 1) {
              text(
                "He… Ehm… Now that I'm older… I guess… I understand that… He touched some of his girls in a very inappropriate way. Well, not inappropriate for a slave owner. I mean, I guess he could do whatever he wanted to do with us. If… I should be… very… honest… I think that Mrs. Roberts knew this and saved us somehow by holding back her husband. She was a stout advocate for feminine power. But she was still a crazy old bitch that tormented us. Maybe that was because she wanted to make us stronger (long sigh). I don’t know…",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Yeah, I overheard the slave keeper talking to a soldier that an older guy in Crow's End showed some interest in me. I also heard from Amelia that he was a creep, so I guess you did save me there… (Incomprehensible slurs) … H… His name was Francis DeLorn. Came to look… at me once. He terrified me with his… manners… ",
              );
              if (t.will >= 5) {
                text('I should check up on him and see what kind of a guy he really is.');
              } else {
                text(
                  "But now I have you… Master… Everything is… fine. I don't really know much about him. Don't care…",
                );
              }
              text(
                " All I heard was that he's had this other slave placed at the Crystal Hills arena for several years. Linn, something. ",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 2) {
            text(' ');
            if (t.ran === 1) {
              text(
                "Haha… I was a very strong girl back then… I would've clawed their eyes out. But I did get overpowered once. By five guys who entered my cell at night. ",
              );
              if (s.ownlov !== 1) {
                text('That blonde girl, Lovisa,');
              } else {
                text('Lovisa');
              }
              text(' actually saved me by screaming loud enough for the slave keeper to wake up. ');
              if (s.ownlov === 1) {
                text("That's why I see that little girl as my sister!");
              }
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Honest? Well. It was shit. (Slurred voice) But… remember I was born in the city. I'm not a real forest-gal. I was a strong girl, though, so I managed. And I had my raider buddies.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 3) {
            text(' ');
            if (t.ran === 1) {
              text("Haha, professional. You're funny, Mr. ");
              show(s.pcLastName, '$pcLastName');
              text(
                ". You're talking about Mr. Halmar. In Whitehaven? Okay. Well, my entire family sold themselves in my early teens. We were starving and I weighed less than 80 pounds when that old man bought me. But he… kept me busy right from the start. It was hard at first but I adapted. Mr. Halmar was almost 60 years old but lived like he was 20. Drugs, orgies, gunfights. And that eventually claimed his life. I was his only slave and since he had no family left the local sheriff declared me as a free woman.",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'Those years are… Hard to speak about… I… guess I learned about the arts of pleasing a man… Oh… Why did I do it? Well… My earlier master, Mr. Halmar was a patriarch that made me feel safe in a way. I had to serve him for hours each day, but I enjoyed it. Strangely enough, and… Missed it terribly when he was killed. I remember I cried for days. Getting released from slavery made me… Depressed…',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 4) {
            text(' ');
            if (t.ran === 1) {
              text(
                'Ehm… That\'s a very personal question. Okay. We got wine. Here it is. They… pulled me between places… had their fun with me… Forced me to dance naked in front of their fire at nights, and spoke highly of their plans. One day, they could speak about how they had a buyer for me, but the next day they planned to keep me as their toy “for the remainder of my life" – whatever they meant by that. I understood that they had monetary problems and had to break into places and scavenge. That intensified until you came along and… saved me…',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Really? Okay. Here it goes. My plans are, or were, to strengthen the influence of my country, “KOD”, The Kingdom of David. I mean, we're a small state and we’re forced to fight for our survival. My real plans… Oops, almost falling from the table here… Haha… This wine… Okay, my real mission in Ikaanos was as an agent. We're infiltrating… No, I shouldn’t speak any more about this… (giggle). Well… We won the Borderwars, in my opinion, but there are many more ways to wage war, right?",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 5) {
            text(' ');
            if (t.ran === 1) {
              text(
                'Haha…I actually like to speak about it. Makes it easier to process. Well… Hmm… That bi… Miss Devious sent me away on a weeklong orgy once. I had to serve 12 old men all alone, in a secluded mansion outside the city. I don’t have to go into details but I didn’t eat any food while I was there, but I was still full when I got back to Ikaanos…',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'I joined his household almost eleven years ago. Don’t remember everything I\'m afraid. But… Okay… I know we played "dog" every April and May. "Down on your knees, ass ready, tongue out" as he used to scream out on April 1st. Haha… But adventures… Hmm… He was never away that much. I spent my life underneath his desk, with his dick in my mouth. I could be there for up to eight hours. Buried in the warmth of his manhood. I knew the underside of that desk better than my own room. Every scratch, every discoloration. ',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 6) {
            text(' ');
            if (t.ran === 1) {
              text(
                'Oh it was the best time of my life. Let’s just pour me another glass of wine here… Oh… A gentleman. Thank you, Mr. ',
              );
              show(s.pcLastName, '$pcLastName');
              text(
                '. Anyway, we danced through the nights, played the radio, went to Amber Mall to shop for clothes. Suddenly I found myself living an upper-class life, thanks to the money from Mr. Cyker. But it was just for a short time…',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'He paid my tuition, the dorm, all the food and gave me an amazing $20 PER DAY for extra spending. I lived like a queen. I just had to sign this long document that tied me to his household somehow. Didn’t read it all but he promised me I would "fit right in" and "enjoy the juices of the nobility". I was young so I didn’t care much. Just had to finish that stupid program and then I\'d be ready to be his "desk maid" as he called his secretaries. But then the old guy had to go and die… I could\'ve become a queen… A real queen… (sigh)',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 7) {
            text(' ');
            if (t.ran === 1) {
              text(
                "Haha, I see. Well… A fitting question for a place like this. Well, okay. My parents are dead, obviously, or I wouldn’t have found myself in that terrible situation. They died when I went to the Academy… Lancer Boulay and Noora Boulay. Long-time exposure to poisonous materials as the doctor said. I don’t know the whole story. I've been trying to find out more about it, though, but the case file is slim at the moment. My parents were leather tanners when House Boulay was a powerful entity during the dark years and it rose to its absolute height around 2380. But it all went downhill after that.",
              );
            }
            text(' ');
            if (t.ran === 2) {
              if (t.will <= 4) {
                text("You're my only love, Mr. ");
                show(s.pcLastName, '$pcLastName');
                text(". I've never had any other man of importance.");
              } else {
                text(
                  "I had a couple of guys at the school. My first one was… Henzel Dewmer. Or “Goldilocks” as the other guys called him. He had this fantastic hair that made even the girls jealous. We broke up, he became an assistant professor at the school. He married this dumb bimbo bitch from Crow's End that has never lifted a finger in her life. Got two kids already. Fuck… I need more wine… ",
                );
              }
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 8) {
            text(' ');
            if (t.ran === 1) {
              text('Let me just take another glass of wine… ');
              if (t.will <= 4) {
                text("If it's okay with you, Mr. ");
                show(s.pcLastName, '$pcLastName');
                text('?');
              }
              text(
                " I'm not into stuff like that really. Old stuff and such… But I know this one thing the elders used to talk about. And I saw it too. Like they said that someone had landed here on Raana and built an outpost or a city or something… We had ceremonies there and we walked up this ancient paved road into a mountain. It was all covered in moss and trees. But it was not natural. I could maybe take you there one day. ",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'It was a nice time. I spent the last year as The Sage\'s girlfriend, which was an honor, even if he smelled terrible. But he mostly did other stuff, and he had… problems getting it up if you know what I mean (giggle). Anyway, there were maybe 30 of us at the most. Sang, danced… I didn’t understand their scriptures really, I was just there for the show. But we sang for the return of "The Illuminated". The saviors of the galaxy.',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 9) {
            text(' ');
            if (t.ran === 1) {
              if (t.will <= 3) {
                text("Oh… Eh… señor, to… to serve you with my body. That's all I want (smile).");
              } else {
                text(
                  "Straight question, hombre. I'll give you a straight answer. I want to start a real business. Importing goods from off-city plants. My old boyfriend had contacts in New Tokyo that I'd like to pick up. I want to reach my first million before turning 30.",
                );
              }
            }
            text(' ');
            if (t.ran === 2) {
              if (t.will <= 3) {
                text('No, he was nothing compared to you, señor. You are everything that matters now.');
              } else {
                text(
                  "He was too hot headed for his own good. But he was a tiger. Good in bed, strong in his heart. I admired some parts of him, and despised others. I could've formed him into… Well… Something better… But they took him away too early. ",
                );
              }
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 10) {
            text(' ');
            if (t.ran === 1) {
              html(
                'No. They were never nice. We were their stable of fuck-toys, servants and errand runners. I was lucky, as I belonged to the guard captain. The other guards never touched me. At least not after he claimed me as his. But I got along with the other prisoners. We had to. <br>' +
                  '<br>' +
                  'Best thing was when they took us out on the fields. That meant we got away from the camp for a couple of months per year and stayed in a large communal barracks together with other slaves from different places. We exchanged news, healed our sore holes and had proper meals.',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "I want to ask them the same question. I guess I was a very mature girl back then and stood up for my patron, Prof. Ekker. A bit too much for them to feel comfortable about it. I disputed his withdrawal and even stormed into Professor Wolf's room once. Wolf was his adversary and the very reason I ended up at that prison camp. They couldn’t keep me at The Academy because I was too vocal over the whole thing. So, they threw me out. And Professor Ekker couldn’t take me under his wings. That made me an easy grab for slave hunters… ",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 11) {
            text(' ');
            if (t.ran === 1) {
              text(' ');
              if (s.quest_aria >= 99) {
                html(
                  " (Long pause) No, they treated me with… respect. I… enjoyed every part of it and I'm sorry they didn't punish me harder for all the sins I committed.  <br>" +
                    '<br>' +
                    ' I know some of them wanted to but The Honorable High Chancellor Mordecai, Moons protect and instill his soul with power, kept them at bay. ',
                );
              } else {
                html(
                  " Ehm… Now we're getting really personal here. Okay, to answer your second question. The Space Marines that guarded me were assholes. They never raped me or anything, but they used every moment to harass and grope me, and came up with various excuses to take my clothes off. One time, I was butt-naked for a whole week. <br>" +
                    '<br>' +
                    ' Your first question… Hmm… It was a rather big cell. I mean, larger than your living room and bedroom combined. I had a table, chairs, a bed. And an exclusive view of Raana. The bed was right next to this big window and I could sit for hours just staring out over the vast jungles down there. Ikaanos is just a tiny dot in all that unused, unexplored land. If humans would just pull their rape-stick out from their asses, we could start building a civilization and harness this planet. <br>' +
                    '<br>' +
                    " No… They're just fine with sitting there in that smelly excuse of a city, fucking young girls, getting wasted with denaar and… Sorry… Thinking about it just makes me so upset… ",
                );
              }
              text('  ');
            }
            text(' ');
            if (t.ran === 2) {
              text(' ');
              if (s.quest_aria >= 99) {
                html(
                  " I don't know what I was thinking, Sir. I was a young, foolish girl that didn't know better. Just the thought of hurting The Great and Honorable Chancellor makes me sick. I am no longer that person. <br>" +
                    '<br>' +
                    " But as The Esteemed Chancellor said, the very first day I entered his noble harem; it was all meant to occur. I am The Swallow, the young bird who became an example of how disobedience can be transformed into OBEDIENCE. I am so grateful for everything I experienced under his hands – all the days spent pleasing his Mistresses, all the divine orgasms I had, pushing me into and beyond the fabric of what makes up the sacred web of Raana's true mysteries.  ",
                );
              } else {
                html(
                  " Ehm… Interesting question. Why? You really need me to answer that? Have you not seen the world out there? It's fundamentally wrong. We're all governed by a bunch of old Spheremasters who threaten us with their ion-cannons. Cannons that haven't been used for over a generation.  <br>" +
                    '<br>' +
                    ' So, this group of men dictate our lives, fuck our daughters and take most of our heard-earned gold. As long as we fear them, they have us under their control.  <br>' +
                    '<br>' +
                    " (Whisper) And I'm not going to accept that! That space station needs to come down. The day we see that ugly piece of metal disintegrates in Raana's atmosphere is the dawning of a new age. And I'm gonna make sure that day comes sooner rather than later. Trust me. ",
                );
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.girlids === 12) {
            html(
              ' Oh, of course, Master. My father calls Raikan "The shrouded jewel of Ikaanos". Shrouded in a blanket of overgrown vines and Dungah Moss. … It\'s beautiful. It\'s my home and it has a very special place in my heart.  <br>' +
                '<br>' +
                ' But life has been tough for us Raikans. For a long time now. I was born into the last years of prosperity, before the gangs came. Before the curse of Westside swallowed us. Raikans allied with the Scandinavians, but they are also brutes, uncaring about the… "finer" kind of life we want to live. Raikans trusted the Scandis with protection, but they failed to deliver what we needed, and our Budokai is just a handful of swordsmen, not strong enough to combat hundreds of raiders. <br>' +
                '<br> Talking about this makes me sad… Sorry, Master. I didn’t mean to spoil this fine moment. ',
            );
          }
          text(' ');
          if (t.girlids === 13) {
            html(
              ' That’s one word for it, I guess. No… Seriously, they were wonderful people – maybe too wonderful for this shitty world. I always thought my family was special, I guess every kid does, right? But, now, especially since I’m a slave, seeing Raana for what it truly is – I mean, wow. It’s like they didn’t belong here. <br>' +
                '<br>' +
                ' Part of me wonders if the whole Severance was just a giant anthropological experiment, and they were actually sent from Earth to check up on how we’re doing. I don’t really believe that, of course, but sometimes it seemed like they were from a better world than this one. <br>' +
                '<br>' +
                ' Once you know that, the rest of it is pretty simple. My father grew up poor on Marston Avenue, met and married my Mom. They were both smart, but that isn’t a quality most people in Ikaanos give a damn about unless it’s paired with wealth or beauty. Of course, if you have wealth or beauty, nobody gives a damn about anything else, so… I don’t know. <br>' +
                '<br>' +
                ' Anyway, somebody clearly saw potential in them, because they were both granted admission to the medical school at Whitehaven on a scholarship from an anonymous patron. They never found out who it was, or if they did – they never told me. <br>' +
                '<br>' +
                ' After that, they both felt like it was their responsibility to share their good fortune with others, starting out with people just like them. They probably would have spent their whole lives in that little clinic on Marston Avenue if it wasn’t for that rich idiot almost getting himself killed on that hunting trip. <br>' +
                '<br>' +
                ' They would still be alive. I would still be free… It can drive you crazy sometimes, thinking about how one incident – maybe even something that has got nothing to do with you, not really – can change your whole life. <br>' +
                '<br> Can we get some more of this wine, please? ',
            );
          }
          text(' ');
          if (t.girlids === 14) {
            text(' ');
            if (s.broway <= 19) {
              html(
                'Hehe… Ehm… I guess he had a special eye for me. He said he wanted me to become his wife one day. Before all that crazy stuff happened. But he was a really kind man, up until the end, when he wanted to sell us. … Sell me… His sweetheart. To finance his expedition. It really broke my heart. I didn’t want to live. <br>' +
                  '<br>' +
                  ' Sorry… Ehm… But he… Was kind to the others too; Sara, and Vexia, that redhair who stayed with us for just a year. ',
              );
            }
            text(' ');
            if (s.broway >= 20 && s.broway <= 29) {
              html(
                "Ehm… Oh… Let me try to answer that question in a way that's appropriate here at this… fancy restaurant (shy smile). Let me just take a mouthful of this fine wine first. <br>" +
                  '<br>' +
                  ' Okay… Well… Your brother was not… A sadist, but he used to do this awful thing if we did something he deemed as fundamentally wrong. ',
              );
              if (s.broway === 21) {
                text("Like damaging expensive kitchen equipment or ruining tonight's dinner.");
              }
              text(' ');
              if (s.broway === 22) {
                text('Like failing to learn an important combat move after days of practice. ');
              }
              text(' ');
              if (s.broway === 23) {
                text('Like failing the midterm test or embarrassing him by performing poorly at the Academy.');
              }
              text(' ');
              if (s.broway === 24) {
                text(
                  "Like if I would bite him accidentally while training my deepthroat techniques, or if I hadn't shaved myself properly.",
                );
              }
              text(' ');
              if (s.broway === 25) {
                text('Like if I broke my crossbow while out hunting, or spoiled a carcass while skinning it.');
              }
              html(
                '<br><br>' +
                  " He would… Let his friends have their way with us. I could be sent off overnight to… Either this old professor who used me in his… depraved roleplays… Or be forced to act as a floor crawler to some Scandi mercenaries he'd hired for protection. There were over ten different cocks I had to… serve in this way. And I didn’t like it. At all. Fortunately, it didn’t occur that often. But often enough to… Nah, never mind. Sorry for the sad story, Master (smile).  ",
              );
            }
            text(' ');
            if (s.broway >= 30) {
              html(
                'Oh… Your dear… Brother… Qualities? Well… Let me think. He did travel a lot. Which was nice… Gave us girls time to recover. That was one of his qualities – he bound us together. Made us depend on each other to endure the hardships at that place. <br>' +
                  '<br>' +
                  ' One thing he did like was abusing us sexually. That happened… Daily. But he… enjoyed making us… (blush) You know… Having an orgasm… And, ehm… That was nice. For a brief couple of seconds. Sometimes I came… 15 or 20 times in one night. Left me wasted. But eventually, all that stuff caused my… snatch to become really wet the moment he said it was time for… "a power fuck" as he always called it. Oh, sorry for all the details…  ',
              );
            }
            text(' ');
          }
          text('  ');
          if (t.girlids === 15) {
            html(
              ' Haha. Well. Okay, you want me to be honest? There were so many of them. I guess I was special somehow. My girlish appearance was appreciated and I heard that a lot, especially from elderly men. <br>' +
                '<br>' +
                ' The most affluent one, who came back many times, at least 50 or so, must be Spheremaster Rancor Dama. A really special, old case. Not THAT old for a Spheremaster. Okay, he smelled like an old man and was in his early 90s, but he sure could raise his spirits if you know what I mean. For the first 30 minutes, he always wanted me to tickle him – his soles, his knees, and up toward his elbows. Then, after I was done with him, he wanted to punish me for my sins by spanking my ass, groping my buttocks and fingering my pussy, saying all sorts of nasty things that made me believe he had some really serious issues growing up.  <br>' +
                '<br>' +
                " After an oral finish, yeah, he never technically fucked me, he'd tip me up to a hundred bucks and leave, saying he'd never return. Haha. That went on for 1.5 years. I actually did him two days before the carriage incident.   <br>" +
                '<br> Alright. Now you know. Cheers! ',
            );
          }
          text('   ');
          if (t.girlids === 16) {
            html(
              '  Yeah, you seem like a guy who likes to push yourself into a lot of stuff (smile). <br><br>' +
                " Oh, I have one. This is more of an anecdote than something personal. Maybe I've told you this already but you know about that deranged kid up in Stokke? He was actually the son of a great nobleman living in Hamilton Square. <br>" +
                '<br>' +
                ' His father was Rutger Billows, the famous scientist that was part of that team who made fast-growing nanites available for almost anyone outside The Mastersphere? <br>' +
                '<br> They say Rutger, his wife and their two kids grew mad from all the fumes. ',
            );
          }
          text(' ');
          if (t.girlids === 17) {
            html(
              '  Oh, really now, you probably already know how that was. My father and mother treated me like a princess. They spent gold, jewels and a lot of their time tending to me, satisfying my every desire that money could buy. <br>' +
                '<br>' +
                ' I guess it made me somewhat undisciplined but at least I enjoyed life. That\'s what matters, right? They were never mad that I spent time with friends or went to wild parties. They always trusted me and I made sure I\'d never destroy that trust. One could say we had a… "union of trust" that worked great. ',
            );
          }
          text('  ');
          if (t.girlids === 51) {
            html(
              ' "The Adlers". Sounds like an old-Earth TV-show. My brother has spawned a lot of children. The pace began to speed up approximately 50 years ago. He\'s not always been like that. I remember a time when he saw kids as unnecessary obstacles. (Laughs) I know it\'s hard to believe considering where we are today.  <br>' +
                '<br>' +
                " His youngest children are Arizona and Virginia. And speaking of Arizona, I do have a special bond with her, as you might've noticed already. I admire that young lady. She was in the same position I was – Mordecai told her to marry a careless Cyker boy, in yet another attempt to form an alliance that would strengthen his precious House. … But something bad happened and Arizona decided to cancel the marriage, which of course made Mordecai furious. I actually managed to convince my brother to hold his fury at bay when I reminded him of my own fate. That actually made him see things differently and he went down another path regarding Arizona. Now, he views her as a budding statewoman who'll remain as an independent asset to the Adler family; he's given her a space to utilize and grow her own personal traits. <br>" +
                '<br>' +
                " Arizona never knew of our conversation, or that I had saved her behind the curtains. Mordecai's plans for Arizona, after she went against his grand plans, were not particularly fatherly. ",
            );
          }
          text('  ');
          if (t.girlids === 54) {
            html(
              " …It's strange. Even after everything that happened, I still find myself wondering about the true nature of what I've experienced. We've been through much. My mind's been through so much… Since everything started. <br>" +
                '<br>' +
                " I try to piece together what they were, where they came from… what they wanted. And you ask me if I still hear them, but… no. Not anymore. Not in any way that resembles what it used to be. I don't know if that's good or bad. If whatever they did to me down there in the dungeon made them stop, or if it is the Lord who's guided me into a new path.  ",
            );
          }
          text('   ');
          if (t.girlids === 56) {
            html(
              ' (Long pause) Let me start from the beginning. When I returned from Celior, she wanted to know everything. What I had learned about Roman Wernadskiy, Joseph... and, of course, you. <br>' +
                '<br> I told her what I knew, and she spent a very long time thinking about it. <br><br>' +
                " Eventually, she said she believed Roman had been killed by the Dagosa Cult, some two hundred years ago. She also suspected that the cult might somehow be connected to the Severance, somehow, though she wouldn't explain exactly why. <br>" +
                '<br>' +
                ' According to her, Joseph later stumbled upon the same enemy while trying to discover what had happened to Roman, and that was what doomed him. <br>' +
                '<br>' +
                " I didn't understand much of it at the time. I still don't, but some of what she said has begun to make more sense. <br>" +
                '<br>' +
                ' She was particularly interested in you, though. She said that if Ikaanos were to fall, any hope of restoring the SWG would fall with it, and that House Wernadskiy could not afford to stand without allies. She saw you as a possible ally.  <br>' +
                '<br>' +
                " To be frank, our house doesn't have many allies left. It's been politically and economically shrouded for the past century with very few resources left.  <br>" +
                '<br>' +
                ' (Takes a sip from her drink) She told me that I would soon have to fulfill my duty to the family. I knew what she meant, of course. She has been preparing me for that possibility since I was a little girl. <br>' +
                '<br> I also told her about our kiss. <br><br>' +
                ' I expected a lecture in response. Or at least one of those long, disappointed silences she is so good at. Instead, she just smiled. Not a polite smile; she seemed genuinely pleased, which actually surprised me. <br>' +
                '<br>' +
                ' She said that perhaps I was finally beginning to understand that duty and personal happiness need not always be enemies. <br>' +
                '<br>' +
                " I know Iryna can be manipulative, Sir. I am not quite as blind as I once was. She has a way of making her own wishes sound like 'the natural order of the universe'. She's very, very smart. <br>" +
                '<br> (Takes a bit from her meal) <br><br>' +
                ' But I do believe she sincerely regards the Dagosa Leader as an enemy. Whatever else she may be planning, there was nothing calculated about the way she spoke of him. For a moment, she sounded almost... afraid - and Iryna is not a woman who frightens easily. <br>' +
                '<br> And all I know for certainty now is that House ',
            );
            show(s.pcLastName, '$pcLastName');
            html(
              ' and House Wernadskiy have a common enemy.  <br><br>' +
                " (Long pause) I actually think Iryna would offer herself to you if she believed it would benefit our House. And knowing her, she would probably call it a 'matter of family duty'. <br>" +
                '<br>' +
                ' I based that assumption on the fact that she speaks of you differently now. Your accomplishments, your position and what you have managed to build... she seems to regard them as proof that you possess qualities our House are currently lacking. <br>' +
                '<br>' +
                ' Grandmother has always believed that bloodlines matter, but lately she has become rather interested in what might come of joining ours with yours. <br>' +
                '<br>' +
                " But I believe it's something more than just a political union; I can tell it from that little sparkle in her eyes when she talks about you. Eh… It is difficult to explain, but I have seen it before when she discusses something she wants very badly and is trying not to show it. <br>" +
                '<br><em> </em>',
            );
          }
          text('  ');
        });
        text(' ');
      }
      text('   ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br>');
        show(t.girl, '_girl');
        html(" is unfortunately not interested in sharing anything about her life's story right now: <br><br>");
        el('em', {}, () => {
          text('                 ');
          if (t.ran2 === 1) {
            text('   ');
            if (t.girlids <= 3) {
              text(' ');
              if (t.girlids === 1) {
                text(' ');
                if (t.girlids === 1 && t.ran === 1) {
                  text("No… That's too personal. Mr. Robert was a fine gentleman. He was just a bit odd…");
                } else {
                  text('I don’t know. He was probably a nobody…');
                }
                text(' ');
              }
              text(' ');
              if (t.girlids === 2) {
                text(' ');
                if (t.girlids === 2 && t.ran === 1) {
                  text("Discussing gangbangs here? No, Sir. I don’t think it's proper taking that route right now.");
                } else {
                  text('It was great… Nothing to discuss…');
                }
                text(' ');
              }
              text(' ');
              if (t.girlids === 3) {
                text(' ');
                if (t.girlids === 3 && t.ran === 1) {
                  text('I know where this is going… But I don’t want to discuss it, please…');
                } else {
                  text(
                    "It's very personal and I experienced stuff that I don’t want to talk about. It's too embarrassing…",
                  );
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' Sorry. Too personal. And completely at the wrong moment. Please, another time perhaps. ');
            }
            text('   ');
          }
          text('   ');
          if (t.ran2 === 2) {
            text("No sorry, that's too personal. ");
            if (t.will >= 50 && t.girlids !== 9) {
              text('And obscene. Please…');
            }
          }
          text(' ');
          if (t.ran2 === 3) {
            text("No, let's talk about something else. Did we order dessert or not?");
          }
          text(' ');
          if (t.ran2 === 4) {
            text('   ');
            if (t.girlids === 1 || t.girlids === 6 || t.girlids === 7) {
              text(' ');
              if (t.girlids === 1) {
                text(' ');
                if (t.girlids === 1 && t.ran === 1) {
                  text('I… I don’t want to answer that question. He never put his hands inside my panties, okay?');
                }
                text(' ');
              }
              text(' ');
              if (t.girlids === 6) {
                text(' ');
                if (t.girlids === 6 && t.ran === 1) {
                  text('To be honest… I don’t know where to begin. It was fun… Okay?');
                } else {
                  text("I don’t remember. I was too young… It didn’t end well, that's for sure.");
                }
                text(' ');
              }
              text(' ');
              if (t.girlids === 7) {
                text(' ');
                if (t.girlids === 7 && t.ran === 1) {
                  text('No. I have not healed those wounds yet… Sorry… ');
                } else {
                  text('I don’t remember. Too long ago… (yawn)');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' I… I don’t want to discuss that right now, please… ');
              if (t.will <= 3) {
                text('I am very sorry to upset you, Master, but I don’t want to embarrass you in a place like this.');
              }
              text(' ');
            }
            text('   ');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('   ');
            if (t.girlids >= 8) {
              text(' ');
              if (t.girlids === 8) {
                text(' ');
                if (t.girlids === 8 && t.ran === 1) {
                  text('It was just… trees everywhere… Nothing interesting…');
                } else {
                  text('It wasn’t anything special. I was only there for a short while.');
                }
                text(' ');
              }
              text(' ');
              if (t.girlids === 9) {
                text(' ');
                if (t.girlids === 9 && t.ran === 1) {
                  text('A lot. But this is not the place to discuss that. ');
                  if (t.will <= 3) {
                    text("I'm sorry, Master, but I… serve only you so… It's nothing of interest.");
                  }
                } else {
                  text('He was a loser, okay? Nothing to discuss… ');
                }
                text(' ');
              }
              text(' ');
              if (t.girlids === 10) {
                text(' ');
                if (t.girlids === 10 && t.ran === 1) {
                  text('No… Please… Not here…');
                } else {
                  text('Tragic. Old fucking professors with their minds all messed up. Go ask them…');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' I don’t want to discuss that right now… Sorry. ');
            }
            text('   ');
          }
          text('   ');
        });
        text('   ');
      }
      text('                                 ');
    }
    text('     ');
    if (s.event === 4) {
      text(' ');
      s.removebutt = true;
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      html('   You call for one of the waitresses and ask: <br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('More wine, please. A bottle of the Côtes-de-Rouge. The ‘85 vintage if you have it.');
        }
        text(' ');
        if (t.ran === 2) {
          text("I need another bottle of the house's finest wine. ");
        }
        text(' ');
        if (t.ran === 3) {
          text('Could you bring us a bottle of Prometheus wine? A Zinfandel if you have any.');
        }
        text(' ');
        if (t.ran === 4) {
          text('A bottle of your best Tarnazok wine, please.');
        }
        text(' ');
        if (t.ran === 5) {
          text('We need another bottle of the Côtes-de-Rouge here, please. ');
        }
        text('   ');
      });
      html('<br><br><strong>Staff:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Absolutely. We do have that vintage. One moment, Sir.');
        }
        text(' ');
        if (t.ran === 2) {
          text('Of course, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. One moment, please.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Yes, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(', Prometheus it is. One moment.');
        }
        text(' ');
        if (t.ran === 4) {
          text("I'll get you one, Sir. We have a few left.");
        }
        text(' ');
        if (t.ran === 5) {
          text('Certainly, one moment, Sir.');
        }
        text(' ');
      });
      html(
        '<br><br>' + ' Three minutes later, a waitress comes back with your order and pours a glass of wine for you ',
      );
      if (t.girls2 === true) {
        text('and your two companions');
      } else {
        text('and ');
        show(t.girl, '_girl');
      }
      html('. <br><br><strong>Staff:</strong> ');
      el('em', {}, () => {
        text('There we go. Enjoy, Sir. ');
        if (t.girls2 === true) {
          text('And ladies.');
        } else {
          text('And lady.');
        }
      });
      text('       ');
    }
    text('                ');
  }
  text('     ');
  if (s.action4b === true && s.event6 === true && s.round === 2) {
    text('         ');
    if (s.slave1state >= 1) {
      t.girl = s.girlname;
      t.girlids = s.girlid;
      t.girlage = s.age;
      text(' ');
      t.malove = s.masterlove;
      text(' ');
      t.will = s.willpower;
      text(' ');
      t.sadist = s.likesadist;
      text('   ');
      if (s.likesadist >= 40 && s.happiness >= 10 && s.scarefactor <= 1) {
        t.sexfeel = true;
      }
      text(' ');
      if (s.likepussy >= 70 && s.masterlove >= 75 && s.happiness >= 10 && s.scarefactor <= 1) {
        t.sexfeel = true;
      }
      text(' ');
      if (s.willpower <= 0 && s.likesadist <= 39) {
        t.sexfeelmeh = true;
      }
      text('   ');
    }
    text('   ');
    if (s.slave1state <= 0 && s.slave2state >= 1) {
      t.girl = s.avIn_girlname;
      t.girlids = s.avIn_girlid;
      t.girlage = s.avIn_age;
      text(' ');
      t.malove = s.avIn_masterlove;
      text(' ');
      t.will = s.avIn_willpower;
      text(' ');
      t.sadist = s.avIn_likesadist;
      text('   ');
      if (s.avIn_likesadist >= 40 && s.avIn_happiness >= 10 && s.avIn_scarefactor <= 1) {
        t.sexfeel = true;
      }
      text(' ');
      if (s.avIn_likepussy >= 70 && s.avIn_masterlove >= 75 && s.avIn_happiness >= 10 && s.avIn_scarefactor <= 1) {
        t.sexfeel = true;
      }
      text(' ');
      if (s.avIn_willpower <= 0 && s.avIn_likesadist <= 39) {
        t.sexfeelmeh = true;
      }
      text('   ');
    }
    text('   ');
    if (s.slave1state >= 1 && s.slave2state >= 1) {
      t.girls2 = true;
    }
    text('       ');
    include('DiceRolls');
    text('   ');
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
    t.mani = true;
    text('   ');
    if (t.will <= 9) {
      s.chance += 15;
    }
    text(' ');
    if (t.will >= 30) {
      s.chance -= 10;
    }
    text(' ');
    if (t.will >= 60) {
      s.chance -= 15;
    }
    text(' ');
    if (t.will >= 80) {
      s.chance -= 30;
    }
    text(' ');
    if (t.malove <= 29) {
      s.chance -= 10;
    }
    text('   ');
    if (s.slave2state >= 1 && s.slave1state >= 1) {
      text(' ');
      if (s.avIn_willpower >= 40) {
        s.chance -= 10;
      }
      text(' ');
      if (s.avIn_willpower >= 60) {
        s.chance -= 10;
      }
      text(' ');
    }
    text('         Despite your ');
    if (t.girls2 === true) {
      text("company's");
    } else {
      text("date's");
    }
    text(" arousal for tonight's entertainment, you continue to degrade and humiliate ");
    if (t.girls2 === true) {
      text('them');
    } else {
      text('her');
    }
    text(', hoping that ');
    if (t.girls2 === true) {
      text("they'll");
    } else {
      text("she'll");
    }
    html(' learn a thing or two about obedience:   <br><div class="tex10px"><br></div>');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('Small bites now. ');
        if (t.girls2 === true) {
          text(
            'Okay girls? And keep a good posture. Asses out. Show those breasts. Chirp like little birds so everybody knows that you two are my obedient fuck-toys.',
          );
        } else {
          text('And keep that ass in a good position. Look like a fancy, obedient fuck-toy, okay?');
        }
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "I'll let you eat this time, but I'll require that you pay me back. I don’t know how yet, though. Maybe I'll play with the whip or have you tied up for some pussy stretching tonight. We'll see…",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('Sitting here, displaying my obedient ');
        if (t.girls2 === true) {
          text('girls');
        } else {
          text('slave');
        }
        text(
          " to the rest of the world. Ahh… Life's good. And tonight's gonna be a very special night. I'm gonna call in this favor. ",
        );
      }
      text(' ');
      if (t.ran === 4) {
        if (t.girls2 === true) {
          text(
            "My two lovely little darlings. Keep a good posture now and rub those pussies against the chair. They need to get warmed up. I have somethin' special planned for tonight.",
          );
        } else {
          text(
            "Mmh… Soo juicy… I love this food. I'm gonna assume that I'll get to experience the same juices flowing from your cunt tonight. Yes. This date is far from finished…",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 5) {
        if (t.girls2 === true) {
          text(
            "Mmmh… This is nice… Eat up now, girls. Don’t know when you'll get proper food next time. Oh, and don’t get too comfortable with your little cunts restin' against these stuffed chairs. Your asses gonna get a good, hard pounding tonight. Be certain of that.",
          );
        } else {
          text('You like the chairs, ');
          show(t.girl, '_girl');
          text(
            "? They're comfortable. Nice against your butt-cheeks. But don’t get too comfortable. That ass of yours is in for a hard pounding tonight. Eat up. I can barely wait.",
          );
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><div class="tex10px"><br></div>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><div class="tex10px"><br></div> Your demeaning words strike ');
      if (t.girls2 === true) {
        text('the two girls');
      } else {
        text('your date');
      }
      text(' with force. ');
      show(t.girl, '_girl');
      html(' responds after a short while: <br><div class="tex10px"><br></div>');
      el('em', {}, () => {
        text(' ');
        if (t.will >= 10 && t.sadist <= 39) {
          text(' ');
          s.arend -= 1;
          text(' ');
          if (t.ran === 1) {
            text("Ehm… Take it easy… Please… I'll stretch my back, okay? Are you happy?");
          }
          text(' ');
          if (t.ran === 2) {
            text("Why… Why are you so cruel? Okay… I'll be good. I swear…");
          }
          text(' ');
          if (t.ran === 3) {
            text('…Please… I… don’t hurt ');
            if (t.girls2 === true) {
              text('us…');
            } else {
              text('me…');
            }
            text(" I'll be good, okay? I'll be your little gem and smile at everyone.");
          }
          text(' ');
          if (t.ran === 4) {
            text("I… Okay… I'll do that but please… Don’t… don’t hurt me, okay? ");
            if (t.will >= 40) {
              text('I don’t fucking deserve it.');
            }
          }
          text(' ');
          if (t.ran === 5) {
            text("I… I don’t… Please… Spare my ass… I've done nothing bad… ");
            if (t.will >= 40) {
              text('Fuck… this is insane… ');
              if (t.girls2 === true) {
                text('(Whispers toward ');
                show(s.avIn_girlname, '$avIn_girlname');
                text(") He's a fucking maniac…");
                t.spec = 1;
              }
            }
          }
          text(' ');
        } else {
          text(' ');
          s.arend += 1;
          text(' ');
          if (t.ran === 1) {
            text('I… I will, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(". I'm your little princess. Your… toy… People should know that.");
          }
          text(' ');
          if (t.ran === 2) {
            text("I… I'm ready for whatever you've planned, Sir.");
          }
          text(' ');
          if (t.ran === 3) {
            text("Of course… I'm ready for whatever you had in mind, Master. ");
            t.spec = 2;
          }
          text(' ');
          if (t.ran === 4) {
            text("Of course… I'll start rubbing my pussy right away. It'll be warm and moist for you, Sir.");
          }
          text(' ');
          if (t.ran === 5) {
            text('My ass is ready. Always, Master. Just say the word.');
          }
          text(' ');
        }
        text(' ');
      });
      text('       ');
      if (t.girls2 === true) {
        html('<br><div class="tex10px"><br></div>');
        el('strong', {}, () => {
          show(s.avIn_girlname, '$avIn_girlname');
          text(':');
        });
        text('   ');
        el('em', {}, () => {
          text(' ');
          if (s.avIn_willpower >= 10 && s.avIn_likesadist <= 39) {
            text(' ');
            if (t.ran === 1) {
              text('Shit… This is… Weird… So fucked-up…');
            }
            text(' ');
            if (t.ran === 2) {
              text('(Gulp) Okay, whatever you say…');
            }
            text(' ');
            if (t.ran === 3) {
              text('Fu… (Whisper to ');
              show(s.girlname, '$girlname');
              text(') Who is this guy? For real?');
            }
            text(' ');
            if (t.ran === 4) {
              text('(Whisper to ');
              show(s.girlname, '$girlname');
              text(') This guy is… mad…! Who says such a thing? (Shaking from fear)');
            }
            text(' ');
            if (t.ran === 5) {
              if (t.spec === 1) {
                text('(Whisper) I know… He has… certain tastes that are… hard to accept…');
              } else {
                text('Fuck… Okay… I get it too. Just don’t be… too hard on us. Please…');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('(Smile) Right away. Is this good, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('?');
            }
            text(' ');
            if (t.ran === 2) {
              text("Oh I love the sting of your whip, Sir. Please… know that I'll happily accept it.");
            }
            text(' ');
            if (t.ran === 3) {
              if (t.spec === 2) {
                text("I'm ready too, Mr. ");
                show(s.pcLastName, '$pcLastName');
                text('. This is so exciting. ');
                if (s.avIn_age <= 19) {
                  text('My teenage ass will happily accept your manhood!');
                }
                text(' ');
              } else {
                text("I don’t mind if you hurt me, Sir. I'm ready.");
              }
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "Mmh… I don’t have to because my pussy is already soaking wet. It always is when I'm with our Master…",
              );
            }
            text(' ');
            if (t.ran === 5) {
              if (t.spec === 1) {
                text(
                  '(Whisper) Just do as he says… Your life will be so much easier… Swallow his juices, stick that ass out… It is our purpose…',
                );
              } else {
                text('xx');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        });
        text('   ');
      }
      html('<br><div class="tex10px"><br></div>');
      if (s.slave1state >= 1) {
        text(' ');
        show(s.girlnames, '$girlnames');
        html(' <strong>WILLPOWER (-1)</strong> ');
        if (s.likesadist <= 29) {
          html('and <strong>Affection (-2)</strong> toward you have ');
          s.masterlove -= 2;
          s.scarefactor += 1;
        } else {
          text('has');
        }
        html(' decreased! <br>');
        s.willpower -= 1;
      }
      text('   ');
      if (s.slave2state >= 1) {
        text(' ');
        show(s.avIn_girlnames, '$avIn_girlnames');
        html(' <strong>WILLPOWER (-1)</strong> ');
        if (s.avIn_likesadist <= 29) {
          html('and <strong>Affection (-2)</strong> toward you have ');
          s.avIn_masterlove -= 2;
          s.avIn_scarefactor += 1;
        } else {
          text('has');
        }
        html(' decreased! <br>');
        s.avIn_willpower -= 1;
      }
      text('       ');
    }
    text('             ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html('<br><div class="tex10px"><br></div> Your words are not strong enough to dominate your follower');
      if (t.girls2 === true) {
        text('s');
      }
      text('. The slur of degradation only acts as a shroud of awkwardness that counteracts your attempt. ');
      show(t.girl, '_girl');
      html(' responds after a short moment: <br><div class="tex10px"><br></div>');
      el('em', {}, () => {
        text(' ');
        if (t.will >= 10 && t.sadist <= 39) {
          text(' ');
          if (t.ran === 1) {
            text("I… I don’t know what to say… Fucked up… You're fucked up… Haha…");
          }
          text(' ');
          if (t.ran === 2) {
            text('I can only… I can only laugh in response to that… Not cool, okay?');
          }
          text(' ');
          if (t.ran === 3) {
            text('I don’t wanna be addressed in that way, okay? Not here.');
          }
          text(' ');
          if (t.ran === 4) {
            text('I don’t want you to speak like that? At The Golden Dragon of all places? Man… Fucked up.');
          }
          text(' ');
          if (t.ran === 5) {
            if (t.will >= 40) {
              text("You're so fucked-up… Haha… Pathetic…");
            } else {
              text('Not cool, okay? Now, I just want to enjoy my dinner…');
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text("I… I love you but… is this the right moment to speak like that? We're in public… Sir…");
          }
          text(' ');
          if (t.ran === 2) {
            text('I… I understand…');
          }
          text(' ');
          if (t.ran === 3) {
            text("Alright… I see… Well… I… I'm prepared.");
          }
          text(' ');
          if (t.ran === 4) {
            text("That'll just soil the seats, Master.");
          }
          text(' ');
          if (t.ran === 5) {
            text("Okay… I… I hope you'll go easy on… ");
            if (t.girls2 === true) {
              text('Our asses, Master…');
            } else {
              text('My ass, Sir.');
            }
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><div class="tex10px"><br></div>');
      if (s.slave1state >= 1) {
        text(' ');
        show(s.girlnames, '$girlnames');
        html(' <strong>Happiness (-1)</strong> ');
        if (s.likesadist <= 29) {
          html('and <strong>Affection (-2)</strong> toward you have ');
          s.masterlove -= 2;
          s.scarefactor += 1;
        } else {
          text('has');
        }
        html(' decreased! <br>');
        s.happiness -= 1;
      }
      text('   ');
      if (s.slave2state >= 1) {
        text(' ');
        show(s.avIn_girlnames, '$avIn_girlnames');
        html(' <strong>Happiness (-1)</strong> ');
        if (s.avIn_likesadist <= 29) {
          html('and <strong>Affection (-2)</strong> toward you have ');
          s.avIn_masterlove -= 2;
          s.avIn_scarefactor += 1;
        } else {
          text('has');
        }
        html(' decreased! <br>');
        s.avIn_happiness -= 1;
      }
      text('       ');
    }
    text('                                     ');
    s.event6 = false;
    text(' ');
  }
  text('                   ');
  if (s.round === 3) {
    text('       ');
    s.dfood = random(1, 7);
    text(" You decide to call in the desserts you've ordered earlier. ");
    s.cash -= 70;
    text(' ');
    addhours(1);
    text(' ');
    s.daycount += 10;
    text(' ');
    if (s.dfood === 1) {
      text(
        'Tonight is ice cream night – a large plate with over ten different bowls of ice cream that you and your company can indulge yourselves with. Chocolate sauce, waffles and caramel sprinkles further adds to the deliciousness.',
      );
    }
    text(' ');
    if (s.dfood === 2) {
      text(
        "Tonight's sugary treat is a large half-pound waffle with maple syrup and a hearty bowl of vanilla ice cream on the side. One for each table, that is. ",
      );
    }
    text(' ');
    if (s.dfood === 3) {
      text(
        "Tonight's sugary treat is a chocolate cake with caramel sprinkles, hot fudge and an obscene amount of drakkar sauce – a ginger-based delicacy from the 22nd century. ",
      );
    }
    text(' ');
    if (s.dfood === 4) {
      text(
        "Tonight's treat is a classic apple pie, about the size of a large pizza. You're served a pitcher with half a gallon of vanilla sauce on the side and as much caffe-latte as you want.",
      );
    }
    text(' ');
    if (s.dfood === 5) {
      text(
        "Tonight's special is a coffee pie, stuffed with cola and berries. The waitresses leave a large pitcher of vanilla cream on the side.",
      );
    }
    text(' ');
    if (s.dfood >= 6) {
      text(
        "Tonight's special is a large Budapest pastry, filled with cream, crispy meringue and clementines. You're served \"a man's arm\" – which is an 8000 calorie beast that'll hardly have shrunk in size after you and your company are done with it.",
      );
    }
    html('<br><div class="tex10px"><br></div>');
    if (s.action4b !== true) {
      text('   ');
      if (s.slave1state >= 1 && s.happiness >= 10 && s.masterlove >= 10 && s.scarefactor <= 2) {
        text('   ');
        show(s.girlname, '$girlname');
        html(' speaks out halfway through the gluttonous ordeal: <br><div class="tex10px"><br></div>');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("I'm hurting badly… My stomach… I feel ten pounds heavier…");
          }
          text(' ');
          if (t.ran === 2) {
            text('This is… This is too much… Wow… But soo good… ');
            if (s.dfood === 5) {
              text('I just love the taste of Mocha in my mouth… ');
              if (s.willpower <= 3 || s.likesadist >= 40) {
                text('(Whisper) Almost as much as I love your cock deep down my throat, ');
                show(s.callname, '$callname');
                text('…');
              }
            }
          }
          text(' ');
          if (t.ran === 3) {
            text('Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(
              ". This was delicious. I almost suspect that you want to make your servants fat. Is that true? (Smile) No, just kidding. I'm so grateful…",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text("This rocks. Fantastic. I'm full. And I've only ate a small bit.");
          }
          text(' ');
          if (t.ran === 5) {
            text('This is almost too much, haha… After that delicious dinner.');
          }
          text(' ');
        });
        t.spec = t.ran;
        html('<br><div class="tex10px"><br></div>');
      }
      text('   ');
      if (s.slave1state >= 1) {
        text('   ');
        if (s.happiness <= 9 || s.masterlove <= 9 || s.scarefactor >= 3) {
          text(' ');
          show(s.girlname, '$girlname');
          html(
            " doesn’t look very happy, despite all you've thrown at her. She eats her dessert without saying a word.   <br>" +
              '<div class="tex10px"><br></div>',
          );
          t.firstbad = true;
        }
        text(' ');
      }
      text('   ');
      if (s.slave2state >= 1 && s.avIn_happiness >= 10 && s.avIn_masterlove >= 10 && s.avIn_scarefactor <= 2) {
        text(' ');
        if (t.spec >= 1) {
          text(' After eating silently for a couple of minutes, ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(' says: <br><div class="tex10px"><br></div>');
          el('em', {}, () => {
            text('   ');
            if (t.spec === 1) {
              text('Ten? I feel more like a hundred… Haha this is fantastic…');
            }
            text(' ');
            if (t.spec === 2) {
              text('Gotta agree on all points there, ');
              show(s.girlname, '$girlname');
              text('…');
            }
            text(' ');
            if (t.spec === 3) {
              text("Hehe, we've discovered the secret of Mr. ");
              show(s.pcLastName, '$pcLastName');
              text('. ');
              if (s.avIn_willpower <= 2) {
                text('Just kidding, ');
                show(s.avIn_callname, '$avIn_callname');
                text(". You're the best.");
              }
            }
            text(' ');
            if (t.spec === 4) {
              text("No… I can't eat anymore either… It's just too much. Thank you, Sir…");
            }
            text(' ');
            if (t.spec === 5) {
              text("I've been poisoned with calories… Almighty God… ");
              if (s.avIn_willpower <= 3) {
                text('Seriously though. Thanks. I love you, ');
                show(s.avIn_callname, '$avIn_callname');
                text('. I was only kidding.');
              }
            }
            text(' ');
          });
          text('  ');
        }
        text(' ');
        if (t.spec === undefined) {
          text(' ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(' speaks out halfway through the gluttonous ordeal: <br><div class="tex10px"><br></div>');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('This was great… But I cannot eat any more…');
            }
            text(' ');
            if (t.ran === 2) {
              text("I've had enough, and I've barely touched that first plate… Haha…");
            }
            text(' ');
            if (t.ran === 3) {
              text('By the Moons… This is… mighty…');
            }
            text(' ');
            if (t.ran === 4) {
              text('This is so good. I could just sit here all day.');
            }
            text(' ');
            if (t.ran === 5) {
              text('Wow, this was delicious. Thanks ');
              show(s.pcFirstName, '$pcFirstName');
              text(', I mean, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. Forgot this was a formal place.');
            }
            text(' ');
          });
          text(' ');
        }
        html('<br><div class="tex10px"><br></div>');
      }
      text('     ');
      if (s.slave2state >= 1) {
        text('   ');
        if (s.avIn_happiness <= 9 || s.avIn_masterlove <= 9 || s.avIn_scarefactor >= 3) {
          text('   ');
          if (t.firstbad === true) {
            text(' ');
            show(s.avIn_girlname, '$avIn_girlname');
            html(' is also still in a bad mood and eats her dessert in silence. <br><div class="tex10px"><br></div>');
          } else {
            text(' ');
            show(s.avIn_girlname, '$avIn_girlname');
            html(' is still in a bad mood and eats her dessert in silence. <br><div class="tex10px"><br></div>');
          }
          text('   ');
        }
        text(' ');
      }
      text('       ');
      if (s.slave1state >= 1 && s.happiness <= 89) {
        text(' ');
        show(s.girlnames, '$girlnames');
        html(' <strong>Happiness (+1)</strong> has increased! <br>');
        s.happiness += 1;
      }
      text('   ');
      if (s.slave2state >= 1 && s.avIn_happiness <= 89) {
        text(' ');
        show(s.avIn_girlnames, '$avIn_girlnames');
        html(' <strong>Happiness (+1)</strong> has increased! ');
        s.avIn_happiness += 1;
        text(' ');
      }
      text('          ');
    }
    text('       ');
    if (s.action4b === true) {
      text('           ');
      if (s.slave1state >= 1) {
        t.girl = s.girlname;
        t.girlids = s.girlid;
        t.girlage = s.age;
        text(' ');
        t.malove = s.masterlove;
        text(' ');
        t.will = s.willpower;
        text(' ');
        t.sadist = s.likesadist;
        text('   ');
        if (s.likesadist >= 40 && s.happiness >= 10 && s.scarefactor <= 1) {
          t.sexfeel = true;
        }
        text(' ');
        if (s.likepussy >= 70 && s.masterlove >= 75 && s.happiness >= 10 && s.scarefactor <= 1) {
          t.sexfeel = true;
        }
        text(' ');
        if (s.willpower <= 0 && s.likesadist <= 39) {
          t.sexfeelmeh = true;
        }
        text('   ');
      }
      text('   ');
      if (s.slave1state <= 0 && s.slave2state >= 1) {
        t.girl = s.avIn_girlname;
        t.girlids = s.avIn_girlid;
        t.girlage = s.avIn_age;
        text(' ');
        t.malove = s.avIn_masterlove;
        text(' ');
        t.will = s.avIn_willpower;
        text(' ');
        t.sadist = s.avIn_likesadist;
        text('   ');
        if (s.avIn_likesadist >= 40 && s.avIn_happiness >= 10 && s.avIn_scarefactor <= 1) {
          t.sexfeel = true;
        }
        text(' ');
        if (s.avIn_likepussy >= 70 && s.avIn_masterlove >= 75 && s.avIn_happiness >= 10 && s.avIn_scarefactor <= 1) {
          t.sexfeel = true;
        }
        text(' ');
        if (s.avIn_willpower <= 0 && s.avIn_likesadist <= 39) {
          t.sexfeelmeh = true;
        }
        text('   ');
      }
      text('   ');
      if (s.slave1state >= 1 && s.slave2state >= 1) {
        t.girls2 = true;
      }
      text('                        ');
      include('DiceRolls');
      text('   ');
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
      t.mani = true;
      text('   ');
      if (t.will <= 9) {
        s.chance += 15;
      }
      text(' ');
      if (t.will >= 30) {
        s.chance -= 10;
      }
      text(' ');
      if (t.will >= 60) {
        s.chance -= 15;
      }
      text(' ');
      if (t.will >= 80) {
        s.chance -= 30;
      }
      text(' ');
      if (t.malove <= 29) {
        s.chance -= 10;
      }
      text('   ');
      if (s.slave2state >= 1 && s.slave1state >= 1) {
        text(' ');
        if (s.avIn_willpower >= 40) {
          s.chance -= 10;
        }
        text(' ');
        if (s.avIn_willpower >= 60) {
          s.chance -= 10;
        }
        text(' ');
      }
      text('     ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><div class="tex10px"><br></div> Your slurs of degradation continue and manage to affect ');
        if (t.girls2 === true) {
          text('the shaking girls even further.');
        } else {
          text('your poor date even further.');
        }
        text(' ');
        show(t.girl, '_girl');
        html(' speaks out after a short while: <br><div class="tex10px"><br></div>');
        el('em', {}, () => {
          text(' ');
          if (t.will >= 10 && t.sadist <= 39) {
            text(' ');
            if (t.ran === 1) {
              text(
                "I don’t know what to say but… This evening has proven to be more than I can handle… Please… Stop it… I beg you… I'll be a good girl, okay?",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Please… I've had enough of this, okay? I'm gonna do all that and I'm very grateful. Just… Don’t hurt me, please…",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text("I don’t want you to hurt me, please… I'll do whatever you want.");
            }
            text(' ');
            if (t.ran >= 4) {
              text("Please… Stop it… I'll be a good girl, okay?");
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text("I know that my body belongs to you and I'll happily offer myself in any way…");
            }
            text(' ');
            if (t.ran === 2) {
              text('I… I love it so much when you degrade me, Master.');
            }
            text(' ');
            if (t.ran === 3) {
              text("I am your obedient fuck-doll and I'll do whatever you say, okay?");
            }
            text(' ');
            if (t.ran >= 4) {
              text('I… I love you, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(". You're the… best thing that's ever happened to me.");
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><div class="tex10px"><br></div>');
        if (s.slave1state >= 1) {
          text(' ');
          show(s.girlnames, '$girlnames');
          html(' <strong>WILLPOWER (-1)</strong> ');
          if (s.likesadist <= 29) {
            html('and <strong>Affection (-2)</strong> toward you have ');
            s.masterlove -= 2;
            s.scarefactor += 1;
          } else {
            text('has');
          }
          html(' decreased! <br>');
          s.willpower -= 1;
        }
        text('   ');
        if (s.slave2state >= 1) {
          text(' ');
          show(s.avIn_girlnames, '$avIn_girlnames');
          html(' <strong>WILLPOWER (-1)</strong> ');
          if (s.avIn_likesadist <= 29) {
            html('and <strong>Affection (-2)</strong> toward you have ');
            s.avIn_masterlove -= 2;
            s.avIn_scarefactor += 1;
          } else {
            text('has');
          }
          html(' decreased! <br>');
          s.avIn_willpower -= 1;
        }
        text('           ');
      }
      text('                         ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><div class="tex10px"><br></div> You\'re unsuccessful in affecting your ');
        if (t.girls2 === true) {
          text("company's");
        } else {
          text("date's");
        }
        text(' obedience as you continue your acts of degradation against ');
        if (t.girls2 === true) {
          text('the two silent-stricken girls');
        } else {
          text('the now very silent girl');
        }
        html('. <br><div class="tex10px"><br></div>');
        if (s.slave1state >= 1) {
          text(' ');
          show(s.girlnames, '$girlnames');
          html(' <strong>Happiness (-1)</strong> ');
          if (s.likesadist <= 29) {
            html('and <strong>Affection (-2)</strong> toward you have ');
            s.masterlove -= 2;
            s.scarefactor += 1;
          } else {
            text('has');
          }
          html(' decreased! <br>');
          s.happiness -= 1;
        }
        text('   ');
        if (s.slave2state >= 1) {
          text(' ');
          show(s.avIn_girlnames, '$avIn_girlnames');
          html(' <strong>Happiness (-1)</strong> ');
          if (s.avIn_likesadist <= 29) {
            html('and <strong>Affection (-2)</strong> toward you have ');
            s.avIn_masterlove -= 2;
            s.avIn_scarefactor += 1;
          } else {
            text('has');
          }
          html(' decreased! <br>');
          s.avIn_happiness -= 1;
        }
        text('     ');
      }
      text('                                       ');
    }
    text('     ');
    s.masterhunger += 20;
    text(' ');
    if (s.slave1state >= 1) {
      s.hunger += 10;
      if (t.ran1 >= 3) {
        s.aw += 1;
        text(' ');
      }
    }
    text(' ');
    if (s.slave2state >= 1) {
      s.avIn_hunger += 10;
      if (t.ran1 >= 3) {
        s.avIn_aw += 1;
      }
      text(' ');
    }
    text('       ');
  }
  text('       ');
  if (s.intalk === true) {
    text('   ');
    if (s.action11 !== true && s.action12 !== true) {
      html(
        " You tell the host that you want to speak with someone in charge. Ten minutes later, you're approached by Deniz Bellemme, who introduces himself as the staff manager before asking: <br>" +
          '<div class="tex10px"><br></div>',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('How may I be of assistance, Sir?');
        }
        text(' ');
        if (t.ran === 2) {
          text('Did you want to ask something, Sir?');
        }
        text(' ');
        if (t.ran >= 3) {
          text('How can I help you… Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('?');
        }
        text(' ');
      });
      text(' ');
    }
    text('   ');
    if (s.action11 === true) {
      html(
        ' <strong>You:</strong> <em>' +
          'I am a freelance adventurer, soldier and problem solver. Do you need help with… well… anything, I am your man.</em>' +
          '<br><div class="tex10px"><br></div><strong>Deniz:</strong> <em>' +
          "Sorry, Sir, but we're doing fine at the moment. Skyguard handles security and we got our own agents that work for us.</em>" +
          '   ',
      );
      s.event5 = true;
      text(' ');
      s.action11b = true;
      text(' ');
    }
    text('   ');
    if (s.action12 === true) {
      html(' <strong>You:</strong> ');
      if (s.event5 === true) {
        html(
          ' <em>' +
            'Oh, I see. Yes, this is a rather safe place compared to the rest of Ikaanos. Anyway, do you need any performers for your establishment?</em>' +
            ' ',
        );
      } else {
        html(' <em>A quick question, what are your preferences for hiring performers? Age? Gender? Skill?</em> ');
      }
      html(
        '<br><div class="tex10px"><br></div><strong>Deniz:</strong> <em>' +
          'We only hire singers and dancers of sophisticated nature. No whores. They must be able to perform on stage, fully dressed, and we guarantee her father, owner or patron that there will be no bodily violations. We do demand a certain set of skills, however, and a charming personality. They can range in age from 16 to 45.</em>' +
          '<br><div class="tex10px"><br></div><center><strong>' +
          'A girl assigned to "The Golden Dragon" generates +2 Influence per day!</strong></center>',
      );
      el('div', { class: 'storybottom' }, () => {
        el('div', { class: 'row' }, () => {
          html(
            '<div class="vendorleft"> <center> <div class="introchofilled lefttex"> <div class="tex6px"><br>' +
              '</div> <center><strong>WORK DETAILS</strong> </center> <div class="vsmalltex"><hr color="black">' +
              '</div> <div class="tex6px"><br></div> <strong>Income: </strong> $150/day<br> <strong>' +
              'Minimum Beauty: </strong>60<br> <strong>Minimum Charisma: </strong>60<br> <strong>' +
              'Performance/Dancing: </strong>70+<br> </div> </center> </div>',
          );
          el('div', { class: 'vendorright' }, () => {
            el('div', { class: 'padd10right' }, () => {
              if (s.workgolden === undefined) {
                text(' ');
                include('VendDisc');
                text(' ');
                s.workgolden = 0;
                text(' ');
              }
            });
          });
        });
      });
      s.action12b = true;
    }
    text('     ');
  }
  text('       ');
  if (s.action14 === true) {
    html(
      ' You end your dinner and prepare to head back out on the streets of Crystal Hills. <br>' +
        '<div class="tex10px"><br></div>',
    );
    if (s.action4b !== true) {
      text('   ');
      if (s.slave1state >= 1) {
        text(' ');
        if (s.happiness >= 10 && s.masterlove >= 15) {
          text(' ');
          show(s.girlname, '$girlname');
          html(
            ' expresses gratitude for this very special occasion and speaks out: <br><div class="tex10px"><br>' +
              '</div>',
          );
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Thank you, this was awesome. I don’t have to eat for days now.');
            }
            text(' ');
            if (t.ran === 2) {
              text('This was great. Thank you (smile).');
            }
            text(' ');
            if (t.ran === 3) {
              text('I loved this. Classy as always.');
            }
            text(' ');
            if (t.ran === 4) {
              text('This was fantastic. The best Ikaanos has to offer.');
            }
            text(' ');
            if (t.ran === 5) {
              text('You know how to throw a date, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(' (smile). Thank you so much.');
            }
            text(' ');
          });
          text(' ');
          t.saygood = true;
          text(' ');
          if (s.traitmat >= 75) {
            html('<br><br>');
            show(s.girlnames, '$girlnames');
            html(
              ' <strong>Materialistic trait</strong> provides her with a <strong>Happiness (+1)</strong>' +
                ' and <strong>Affection (+1)</strong> boost! ',
            );
            s.happiness += 1;
            text(' ');
            s.masterlove += 1;
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          show(s.girlname, '$girlname');
          text(' is still upset about something and expresses very little gratitude. ');
        }
        html('<br><div class="tex10px"><br></div>');
      }
      text('         ');
      if (s.slave2state >= 1) {
        text(' ');
        if (s.avIn_happiness >= 10 && s.avIn_masterlove >= 15) {
          text(' ');
          el('strong', {}, () => {
            show(s.avIn_girlname, '$avIn_girlname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.saygood === true) {
              text(' ');
              if (t.ran === 1) {
                text("Me neither. Shit, I've gained three pounds… At least…");
              }
              text(' ');
              if (t.ran === 2) {
                text('Yeah, thank you… Very much…');
              }
              text(' ');
              if (t.ran === 3) {
                text('Yeah, one can never beat The Golden Dragon.');
              }
              text(' ');
              if (t.ran === 4) {
                text("Indeed. Way better than Bianchi's.");
              }
              text(' ');
              if (t.ran === 5) {
                text('Oh… Even a double date. Thanks!');
              }
              text(' ');
            } else {
              text(' ');
              if (s.avIn_scarefactor <= 1 || s.avIn_willpower <= 9) {
                text(' ');
                if (t.ran === 1) {
                  text('This was great. Thanks.');
                }
                text(' ');
                if (t.ran === 2) {
                  text("I loved this. Thank you. I'm so full now…");
                }
                text(' ');
                if (t.ran === 3) {
                  text('This was fantastic. And the entertainment… Man… Wow…');
                }
                text(' ');
                if (t.ran === 4) {
                  text("I'll remember this. Thanks a lot. Appreciate it.");
                }
                text(' ');
                if (t.ran === 5) {
                  text('Wow this was great. The best Ikaanos has to offer.');
                }
                text(' ');
              } else {
                text(' ');
                if (t.ran === 1) {
                  text("Alright. Heading straight home? I'm having some migraines…");
                }
                text(' ');
                if (t.ran === 2) {
                  text("This was alright. I'm still upset, though…");
                }
                text(' ');
                if (t.ran === 3) {
                  text("(Yawn) It's chilly outside. And a long walk home… ");
                }
                text(' ');
                if (t.ran === 4) {
                  text(
                    "I feel a bit better, but you still have some work to do if you want me to feel truly happy. I guess that's why you brought me here? ",
                  );
                  if (s.avIn_girlid === 1) {
                    text('By the way, Mr. Robert always ordered in double desserts to show his love to me.');
                  }
                }
                text(' ');
                if (t.ran === 5) {
                  text('I feel sick… Think I ate too much…');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
          if (s.avIn_traitmat >= 75) {
            html('<br><br>');
            show(s.avIn_girlnames, '$avIn_girlnames');
            html(
              ' <strong>Materialistic trait</strong> provides her with a <strong>Happiness (+1)</strong>' +
                ' and <strong>Affection (+1)</strong> boost! ',
            );
            s.avIn_happiness += 1;
            text(' ');
            s.avIn_masterlove += 1;
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          show(s.avIn_girlname, '$avIn_girlname');
          text(' is still upset over something and remains silent as you leave your table. ');
        }
        text(' ');
      }
      text('   ');
    }
    text('     ');
    if (s.action4b === true) {
      text('    ');
      if (s.slave1state >= 1) {
        t.girl = s.girlname;
      }
      text(' ');
      if (s.slave1state <= 0 && s.slave2state >= 1) {
        t.girl = s.avIn_girlname;
      }
      text('   ');
      if (s.arend >= 2) {
        text(' ');
        el('strong', {}, () => {
          show(t.girl, '_girl');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('I… I hope our night doesn’t end now, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('? (Smile)');
          }
          text(' ');
          if (t.ran === 2) {
            text("Now… I'm ready for that thing you mentioned earlier… Master…");
          }
          text(' ');
          if (t.ran === 3) {
            text('(Shaking nervously) Thank you for taking me out on a dinner, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(". I'm ready for whatever… you have in store later tonight.");
          }
          text(' ');
          if (t.ran === 4) {
            text("Thank you so much, Sir. I… I guess we should… do that thing you said earlier… I'm ready.");
          }
          text(' ');
          if (t.ran === 5) {
            text("I… I'll be ready to show you my gratitude when we return home, Mr. ");
            show(s.pcLastName, '$pcLastName');
            text('.');
          }
          text(' ');
        });
        text('   ');
        if (s.slave1state >= 1 && s.likesadist >= 30) {
          s.arousal += 3;
        }
        text(' ');
        if (s.slave1state <= 0 && s.slave2state >= 1 && s.avIn_likesadist >= 30) {
          s.avIn_arousal += 3;
        }
        text('   ');
      }
      text('   ');
      if (s.arend === 1) {
        text(' ');
        el('strong', {}, () => {
          show(t.girl, '_girl');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('This was… A very special… date…');
          }
          text(' ');
          if (t.ran === 2) {
            text("I'll take my coat… I don’t need any help…");
          }
          text(' ');
          if (t.ran === 3) {
            text("Okay… I'm feeling a bit tired… Let's take the shortest route home, please?");
          }
          text(' ');
          if (t.ran === 4) {
            text('I have no words… Thanks for the dinner but… The rest… Wow…');
          }
          text(' ');
          if (t.ran === 5) {
            text('Just wow… This was special… Sir…');
          }
          text(' ');
        });
        text(' ');
      }
      text('   ');
      if (s.arend <= 0) {
        text(' ');
        el('strong', {}, () => {
          show(t.girl, '_girl');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('This was sooo weird. I don’t know what to say… Fucked up…');
          }
          text(' ');
          if (t.ran === 2) {
            text('This was really… fucked up… Well… Thanks for the expensive dinner at least.');
          }
          text(' ');
          if (t.ran === 3) {
            text('Wow, I don’t know what to say… Fuck… ');
            if (s.arend <= -2) {
              text('Some of the things you said back there were so disgusting…');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "This was the weirdest luxury dinner I've ever been to. Really crazy… Now I'm tired… I need to sleep…",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text("Please… don’t touch me… I'll get the door…");
          }
          text(' ');
        });
        text(' ');
      }
      text('         ');
      delete s.arend;
      text(' ');
    }
    text('         ');
  }
  text('    ');
}
