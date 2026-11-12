// Migrated from Twine passage "FreePass".
import { el, html, include, link, random, s, show, t, text } from '../../api';

export const meta = { name: 'FreePass', tags: [] };

export default function p_FreePass() {
  if (s.freed !== true) {
    text(' ');
    if (s.freed2 !== true) {
      el('center', {}, () => {
        el('strong', {}, () => {
          text("You're about to release ");
          show(s.girlname, '$girlname');
          text(' from her slavery.');
        });
      });
      html('<br><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorleft' }, () => {
          if (s.action1c !== true && s.action2c !== true && s.cash >= 25) {
            el('div', { class: 'ulvendor' }, () => {
              link('Give money (50$)', 'Talk', () => {
                s.action1c = true;
              });
            });
          }
          text(' ');
          if (s.cash < 50 || s.action2c === true) {
            html('<p class="ulvendorown">Give money (50$)</p>');
          }
          text(' ');
          if (s.action1c === true) {
            html('<p class="ulvendoriown">Give money (50$)</p>');
          }
          html('<br>');
          if (s.action2c !== true && s.action1c !== true && s.cash >= 500) {
            el('div', { class: 'ulvendor' }, () => {
              link('Give Money (500$)', 'Talk', () => {
                s.action2c = true;
              });
            });
          }
          text(' ');
          if (s.cash < 500 || s.action1c === true) {
            html('<p class="ulvendorown">Give money (500$)</p>');
          }
          text(' ');
          if (s.action2c === true) {
            html('<p class="ulvendoriown">Give money (500$)</p>');
          }
          html('<br>');
          if (s.action3c !== true && s.foodstuff >= 5) {
            el('div', { class: 'ulvendor' }, () => {
              link('Give rations (x5)', 'Talk', () => {
                s.action3c = true;
              });
            });
          }
          text(' ');
          if (s.action3c === true) {
            html('<p class="ulvendoriown">Give rations</p>');
          }
        });
        el('div', { class: 'vendorleft' }, () => {
          if (s.action4c !== true && s.action5c !== true) {
            el('div', { class: 'ulvendor' }, () => {
              link('Wish good luck', 'Talk', () => {
                s.action4c = true;
              });
            });
          }
          text(' ');
          if (s.action4c === true) {
            html('<p class="ulvendoriown">Wish good luck</p>');
          }
          text(' ');
          if (s.action5c === true) {
            html('<p class="ulvendorown">Wish good luck</p>');
          }
          html('<br>');
          if (s.action5c !== true && s.action4c !== true) {
            el('div', { class: 'ulvendor' }, () => {
              link('Scold', 'Talk', () => {
                s.action5c = true;
              });
            });
          }
          text(' ');
          if (s.action5c === true) {
            html('<p class="ulvendoriown">Scold</p>');
          }
          text(' ');
          if (s.action4c === true) {
            html('<p class="ulvendorown">Scold</p>');
          }
          html('<br><br><br>');
        });
      });
      el('div', { class: 'storybottom padd10left' }, () => {
        el('div', { class: 'ulsmall' }, () => {
          link('Reset', 'Talk', () => {
            s.action1c = false;
            s.action2c = false;
            s.action3c = false;
            s.action4c = false;
            s.action5c = false;
          });
        });
        el('div', { class: 'ulsmall' }, () => {
          link('Free slave', 'Talk', () => {
            s.freed2 = true;
          });
        });
      });
    } else {
      if (s.freewatcher === 2) {
        s.freedslave = 2;
      }
      el('center', {}, () => {
        el('strong', {}, () => {
          text('Do you allow ');
          show(s.girlname, '$girlname');
          text(' to keep any of her clothes, armor, or weapons?');
        });
      });
      html('<br><br>');
      el('div', { class: 'ulvendor' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'vendorleft' }, () => {
            link('Keep all equipped items', 'Home', () => {
              s.keepall = true;
              s.freed = true;
            });
          });
          el('div', { class: 'vendorleft' }, () => {
            link('Only casual and undies', 'Home', () => {
              s.freed = true;
            });
          });
        });
        html('<br><br><br>');
        link('Leave Completely naked', 'Home', () => {
          s.gonaked = true;
          s.freed = true;
        });
      });
      el('div', { class: 'storybottom padd10left' }, () => {
        el('div', { class: 'ulsmall' }, () => {
          link('Reset', 'Talk', () => {
            s.action1c = false;
            s.action2c = false;
            s.action3c = false;
            s.action4c = false;
            s.action5c = false;
            s.freed2 = false;
            s.freedslave = 0;
          });
        });
      });
    }
    text(' ');
  } else {
    text(' ');
    s.descroll = random(1, 5);
    text(' ');
    s.descroll2 = random(1, 4);
    html(' <strong>You: </strong>');
    el('em', {}, () => {
      text(' ');
      if (s.action4c === true) {
        text(' ');
        if (s.daysa >= 8) {
          text(' ');
          if (s.descroll === 1) {
            text(
              "You've served me well and I'm happy for all the days we've spent together. But now, our time together is over.",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text("You've been one of my best servants. This saddens me. I'm gonna have to let you go.");
          }
          text(' ');
          if (s.descroll === 3) {
            text("You've behaved. You've tended to my household. But now I'm gonna have to let you go.");
          }
          text(' ');
          if (s.descroll === 4) {
            if (s.age <= 19 && s.oralxp >= 50 && s.masterlove >= 50) {
              text(
                "You've been a fantastic young girl, serving me with that mouth of yours in ways I never thought possible. But the time has come. I have no more room. I'm gonna have to let you go.",
              );
            } else {
              text("I'm so happy with you. Despite this, it saddens me to do this... ");
              show(s.girlname, '$girlname');
              text(". I'm letting you go. You're free.");
            }
          }
          text(' ');
          if (s.descroll === 5) {
            text("The time has finally come. And I'm sad, because you've been a great slave. I'm letting you go. ");
          }
          text(' ');
          if (s.gonaked === true) {
            text(
              " Unfortunately, you'll not be allowed to keep anything. That includes your clothes. Get em' all off.",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll === 1) {
            text(
              "You've only been here for a short while but you've proven your worth. I'm sorry but I'm gonna have to let you go. You're free.",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "Even if you've only been here for a short while, I'm satisfied by your work and how you've managed this household. I mean it. Now, unfortunately, it's time for you to leave. You're free.",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              "I'm gonna make this quick. I'm setting you free. You have an hour to gather your belongings. And it's sad, because I really enjoyed the short time we've spent together.",
            );
          }
          text(' ');
          if (s.descroll >= 4) {
            text(
              "You've been a good girl but I'm letting you go. You're free. I'm sorry, but I don't have room for you. ",
            );
            if (s.marsband1 >= 1 || s.marsband2 >= 1) {
              text("And food's really expensive now with all those raiders runnin' around.");
            }
          }
          text(' ');
          if (s.gonaked === true) {
            text(
              " I'm keeping all your clothes, though. Strip. Everything. Including your panties. I don’t have any money to spare unfortunately.",
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action5c === true) {
        text(' ');
        if (s.descroll === 1) {
          text(
            "I'm throwing you out. You're so lazy and horrible that it sickens me to even have to give you food. Get lost!",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "You're one of the laziest slaves I've ever come across. I don’t have room for you… Haha, I don’t even wanna see you again! Get lost!",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text("I'm done with you. Get out of this household! Now!");
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "You're just a spoiled little brat and don’t deserve living under this household. Get out! You have ten minutes to gather your belongings!",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text("You're done here. Get out! I never wanna see that spoiled little ass of yours again! ");
        }
        text(' ');
        if (s.gonaked === true) {
          text(
            " Oh, and one more thing. Those panties of yours will make a nice rag for my new slave I’m replacing you with. I'm keeping all your clothes. Strip!",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.action4c !== true && s.action5c !== true) {
        text(' ');
        if (s.descroll === 1) {
          text("Let's keep this professional. Your time here is done. I'm letting you go.");
        }
        text(' ');
        if (s.descroll === 2) {
          text("You're time's up. I'm terminating all obligations you have towards me. You're free to go.");
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "I've made some structural changes and I'm afraid there's no more room for you here. I'm letting you go.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text('Hey, ');
          show(s.girlname, '$girlname');
          text(
            ". There's something we need to discuss. As of now, I've terminated all obligations you have towards me. Due to some structural rearrangements. That means you're free to go.",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            "I'm letting you go. Sorry if that makes you uncomfortable but I've realized there's no room for you here anymore.",
          );
        }
        text(' ');
        if (s.gonaked === true) {
          text(" Unfortunately I'm gonna need those clothes of yours. Strip. You're leaving this place naked.");
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><br>');
    if (s.action1c === true) {
      text(' ');
      s.cash -= 50;
      text(' You hand over a small purse containing five golden coins, to ease at least some of the burdens ');
      show(s.girlnames, '$girlnames');
      text(' about to face as a free woman. ');
      if (s.action3c === true) {
        text("She's also given a small satchel with enough rations to last for three days.");
        s.foodstuff -= 5;
      }
      text(' ');
      if (s.gonaked === true) {
        text(' Your generosity is hard to grasp, however, considering you want to keep her clothes for yourself.');
      }
      html('<br><br>');
    }
    text(' ');
    if (s.action2c === true) {
      text(' ');
      s.cash -= 500;
      text(
        ' After a moments silence, you hand over a large case containing an astonishing fifty golden coins. This will make ',
      );
      show(s.girlnames, '$girlnames');
      text(' new life as a free woman considerably easier. ');
      if (s.action3c === true) {
        text("She's also given a small satchel with enough rations to last for three days.");
        s.foodstuff -= 5;
      }
      text(' ');
      if (s.gonaked === true) {
        text(' Your generosity is hard to grasp, however, considering you want to keep her clothes for yourself.');
      }
      html('<br><br>');
    }
    text(' ');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(': ');
    });
    el('em', {}, () => {
      text(' ');
      if (s.masterlove <= 9) {
        text(' ');
        if (s.willpower <= 4) {
          text(' ');
          if (s.descroll2 === 1) {
            text("I… I've enjoyed serving you, ");
            show(s.callname, '$callname');
            text('. I… really have. But if that is your wish…');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("Oh, I'm so sorry to have to leave you, ");
            show(s.callname, '$callname');
            text('. But I accept that. Thank you.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('Oh… No… That’s… unfortunate. I accept and respect your decision though.');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text("No… That makes my… slave heart ache. I'm… really… sad. But I'll respect your decision. ");
          }
          text(' ');
          if (s.gonaked === true) {
            text(" And… And of course, I'll get naked right away.");
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            text('Haha… Finally, some sense has gotten into you. Okay. So long, fuckface!');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('That doesn’t bother me at all. Trust me. Good luck with your life, asshole!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              "(Genuine smile) How unfortunate. Really… Nah, I'll be okay. Good luck with screwing and tormenting another girl.",
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('A wise decision. We never got along, did we. Haha, so long asshole!');
          }
          text(' ');
          if (s.gonaked === true) {
            text(' And you can keep your fucking clothes. They remind me too much about this place anyway!');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 10 && s.masterlove <= 34) {
        text(' ');
        if (s.willpower <= 4) {
          text(' ');
          if (s.descroll2 === 1) {
            text('That is unfortunate. I enjoyed serving your household, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('This does sadden me. But I respect your decision.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("I am truly sorry that you've made this decision, but I will respect it wholeheartedly.");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('How very unfortunate. Okay, I… let me just prepare myself.');
          }
          text(' ');
          if (s.gonaked === true) {
            text(" Here's my panties, and my shirt. I hope it's not too cold today.");
          }
          text(' ');
        } else {
          text(' ');
          if (s.action5c !== true) {
            text(' ');
            if (s.descroll2 === 1) {
              text('Thank you so much. To be honest, I never did like it here anyway.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("That's kind of you. I'll prepare myself right away.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text("Wow… I'm grateful! Thanks!");
            }
            text(' ');
            if (s.descroll2 === 4) {
              text(
                "Thanks. Why the sudden act of kindness? Ehm, don't bother answering that. I'll make myself ready right away. ",
              );
              if (s.masterlove >= 20 && s.scarefactor <= 0) {
                text("Don’t get me wrong. Things haven't been completely awful around here.");
              }
            }
            text(' ');
            if (s.action1c === true || s.action2c === true) {
              text(' And this cash will really help too. Thank you. ');
            }
            text(' ');
            if (s.gonaked === true) {
              html(
                '<br><br>' +
                  " I gotta admit though, you're a bit sick in the head, asking me to run out naked. But I'll manage. Trust me.",
              );
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll2 === 1) {
              text('Alright, fuck you too. I never liked it here anyway.');
            }
            text(' ');
            if (s.descroll2 === 2) {
              text("Things might've been different if you showed more kindness. Asshole.");
            }
            text(' ');
            if (s.descroll2 === 3) {
              text('I don’t fucking care what you call me. Okay. Thanks, I guess. Bye!');
            }
            text(' ');
            if (s.descroll2 === 4) {
              text('Haha, well, fuck you too I guess.');
            }
            text(' ');
            if (s.gonaked === true) {
              text(" And here's your fucking clothes. I don’t want anything that smells of this place anyway!");
            }
            text(' ');
            if (s.action1c === true || s.action2c === true) {
              html("<br><br> Oh, you're at least decent enough to give me some pocket money. ");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 35 && s.masterlove <= 74) {
        text(' ');
        if (s.action5c === true) {
          text(' ');
          if (s.descroll2 === 1) {
            text("Why? Eh, never mind. Alright, I'll make myself ready.");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text("Wh… Why? I thought we were doing okay. Alright… I'll… I'll leave right away.");
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("I'm sorry you feel that way. I guess… I have no other choice. Thank you.");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text("You make me sad… Okay, I'll go. ");
            if (s.willpower >= 10) {
              text('Fuck this.');
            }
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            text('Oh, okay… Well, I guess… I guess I should be thankful.');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Oh, I see. Well, thanks, I guess. I kinda liked it here.');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("That's… unfortunate. I thought we had a good thing going. Maybe our paths will cross again.");
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Okay, thanks, I guess. Maybe our roads will cross again.');
          }
          text(' ');
          if (s.gonaked === true) {
            if (s.likesadist <= 39) {
              text(" Or, on second thought, perhaps not. You're a bit sadistic asking me to leave this place naked.");
            } else {
              text(
                " And (moan) I hope I don't end up as a fuck toy to a gang of raiders, now that I have to leave this place all naked.",
              );
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.masterlove >= 75) {
        text(' ');
        if (s.action5c === true) {
          text(' ');
          if (s.descroll2 === 1) {
            text('(Sobbing) Why are you so cruel? I love you, ');
            show(s.callname, '$callname');
            text("! Please… Alright… I'll go. But… I'm ready to return anytime. Just find me.");
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "Why? Are you not happy with me? (Sobbing) Please, I thought you loved me. Okay… I'll go… Just give me a minute.",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              "No… This can't end. I love being with you… Okay, I… I'm gonna respect your choice. (Sobbing)… Just give me a couple of minutes.",
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('Stop speaking like that, ');
            show(s.callname, '$callname');
            text(
              ". You make me sad. This is serious. I don’t wanna go… But… Okay, I'll respect your decision. Come find me if you change your mind.",
            );
          }
          text(' ');
          if (s.gonaked === true) {
            text(" And yes, keep my clothes as a reminder. Maybe they'll make you miss me.");
          }
          text(' ');
          if (s.gonaked === true && s.likesadist <= 39) {
            text(
              " And (moan) I hope I don't end up as a fuck toy to a gang of raiders, now that I have to leave this place all naked.",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll2 === 1) {
            text(
              "No… Why? I thought we loved each other? I still love you! (Sobbing) But… Okay. Just… give me a second and I'll go.",
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('I… (Sobbing) I really love you, ');
            show(s.callname, '$callname');
            text(
              ". Why are you doing this? Okay, I'll go. To show you my devotion. Just say the word and I'll return.",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              "No! This can't be real… Why are you doing this? Ooh… Okay, I'll go… I'll sleep out on the streets. I know you'll change your mind and take me home again.",
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              "(Sobbing) Why? I love you! (Silence) But… I… I guess I understand your decision. I've not been good enough. Just… Just come and find me if you change your mind, okay?",
            );
          }
          text(' ');
          if (s.gonaked === true) {
            text(" And here's… here's my clothes. I'm so sorry for everything.");
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    t.para1 = 0;
    t.para2 = 0;
    t.para3 = 0;
    t.para4 = 0;
    t.para5 = 0;
    t.para6 = 0;
    t.para7 = 0;
    t.para8 = 0;
    t.para1 = s.masterlove;
    if (s.scarefactor >= 2) {
      t.para1 -= 10;
    }
    if (s.action5c === true) {
      t.para1 -= 10;
    }
    t.para2 = s.willpower;
    t.para3 = s.av_ranged;
    t.para3 += s.av_melee;
    t.para3 += s.av_str;
    t.para3 += s.av_dex;
    t.para4 = s.av_aca;
    t.para5 = s.av_tech;
    t.para6 = s.av_survival;
    t.para7 = s.av_dancing;
    t.para7 += s.av_acro;
    t.para8 = s.likesadist;
    t.para9 = s.av_int;
    t.para10 = s.pussyxp;
    t.para10 += s.analxp;
    t.para10 += s.oralxp;
    if (s.girlid === 1) {
      text(' ');
      s.lov_para1 = t.para1;
      text(' ');
      s.lov_para2 = t.para2;
      text(' ');
      s.lov_para3 = t.para3;
      text(' ');
      s.lov_para4 = t.para4;
      text(' ');
      s.lov_para5 = t.para5;
      text(' ');
      s.lov_para6 = t.para6;
      text(' ');
      s.lov_para7 = t.para7;
      text(' ');
      s.lov_para8 = t.para8;
      text(' ');
      s.lov_para9 = t.para9;
      text(' ');
      s.lov_para10 = t.para10;
      text(' ');
      s.ownlov = 2;
      text(' ');
    }
    if (s.girlid === 2) {
      text(' ');
      s.reb_para1 = t.para1;
      text(' ');
      s.reb_para2 = t.para2;
      text(' ');
      s.reb_para3 = t.para3;
      text(' ');
      s.reb_para4 = t.para4;
      text(' ');
      s.reb_para5 = t.para5;
      text(' ');
      s.reb_para6 = t.para6;
      text(' ');
      s.reb_para7 = t.para7;
      text(' ');
      s.reb_para8 = t.para8;
      text(' ');
      s.reb_para9 = t.para9;
      text(' ');
      s.reb_para10 = t.para10;
      text(' ');
      s.ownreb = 2;
      text(' ');
    }
    if (s.girlid === 3) {
      text(' ');
      s.amel_para1 = t.para1;
      text(' ');
      s.amel_para2 = t.para2;
      text(' ');
      s.amel_para3 = t.para3;
      text(' ');
      s.amel_para4 = t.para4;
      text(' ');
      s.amel_para5 = t.para5;
      text(' ');
      s.amel_para6 = t.para6;
      text(' ');
      s.amel_para7 = t.para7;
      text(' ');
      s.amel_para8 = t.para8;
      text(' ');
      s.amel_para9 = t.para9;
      text(' ');
      s.amel_para10 = t.para10;
      text(' ');
      s.ownamel = 2;
      text(' ');
    }
    if (s.girlid === 4) {
      text(' ');
      s.juno_para1 = t.para1;
      text(' ');
      s.juno_para2 = t.para2;
      text(' ');
      s.juno_para3 = t.para3;
      text(' ');
      s.juno_para4 = t.para4;
      text(' ');
      s.juno_para5 = t.para5;
      text(' ');
      s.juno_para6 = t.para6;
      text(' ');
      s.juno_para7 = t.para7;
      text(' ');
      s.juno_para8 = t.para8;
      text(' ');
      s.juno_para9 = t.para9;
      text(' ');
      s.juno_para10 = t.para10;
      text(' ');
      s.ownjuno = 2;
      text(' ');
    }
    if (s.girlid === 5) {
      text(' ');
      s.piper_para1 = t.para1;
      text(' ');
      s.piper_para2 = t.para2;
      text(' ');
      s.piper_para3 = t.para3;
      text(' ');
      s.piper_para4 = t.para4;
      text(' ');
      s.piper_para5 = t.para5;
      text(' ');
      s.piper_para6 = t.para6;
      text(' ');
      s.piper_para7 = t.para7;
      text(' ');
      s.piper_para8 = t.para8;
      text(' ');
      s.piper_para9 = t.para9;
      text(' ');
      s.piper_para10 = t.para10;
      text(' ');
      s.ownpiper = 2;
      text(' ');
    }
    if (s.girlid === 6) {
      text(' ');
      s.mich_para1 = t.para1;
      text(' ');
      s.mich_para2 = t.para2;
      text(' ');
      s.mich_para3 = t.para3;
      text(' ');
      s.mich_para4 = t.para4;
      text(' ');
      s.mich_para5 = t.para5;
      text(' ');
      s.mich_para6 = t.para6;
      text(' ');
      s.mich_para7 = t.para7;
      text(' ');
      s.mich_para8 = t.para8;
      text(' ');
      s.mich_para9 = t.para9;
      text(' ');
      s.mich_para10 = t.para10;
      text(' ');
      s.ownmich = 2;
      text(' ');
    }
    html('<br><br>');
    el('center', {}, () => {
      el('div', { class: 'tex16px' }, () => {
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(' has been removed from your household!');
        });
      });
    });
    s.noshow = true;
    include('SlaveDel');
    text(' ');
    delete s.keepall;
    text(' ');
    delete s.freed2;
    text(' ');
    delete s.freed;
    text(' ');
    delete s.free;
    text(' ');
  }
}
