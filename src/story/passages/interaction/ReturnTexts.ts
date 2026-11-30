// Migrated from Twine passage "ReturnTexts" (tags: nobr).
import { el, html, include, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'ReturnTexts', tags: ['nobr'] };

export default function p_ReturnTexts() {
  if (s.returned === 1) {
    text(' You return home from your walk and ');
    show(s.girlname, '$girlname');
    text(' continues with whatever ');
    if (t.sex === 0) {
      text('she');
    } else {
      text('he');
    }
    text(' was doing before. ');
    t.ran = random(1, 5);
    html('<br><br>');
    if (t.npc.willpower <= 0 && t.npc.masterlove <= 29 && t.npc.sex === 0) {
      text(' ');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('(Fake smile) Thank you, ');
          show(s.callname, '$callname');
          text('. That was wonderful. ');
          if (t.npc.belted >= 2) {
            text(
              'And thanks for the… opportunity to wear a dildo belt. It exhausted me, quite a lot, but I am honored.',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text('I had a wonderful time, ');
          show(s.callname, '$callname');
          text('. (Shivering voice) Am I allowed to continue with my other chores now?');
        }
        text(' ');
        if (t.ran === 3) {
          if (t.npc.wear === 'naked') {
            text(
              'Thank you for displaying my body out on the streets. I hope the patrons of Ikaanos… appreciated what they sawy. I should head back to my chores.',
            );
          } else {
            text('Thank you. I had a great time walking the streets with you, ');
            show(s.callname, '$callname');
            text('.');
          }
        }
        text(' ');
        if (t.ran === 4) {
          if (t.npc.wear === 'naked') {
            text('It was an honor walking around naked at your side, ');
            show(s.callname, '$callname');
            text(
              ". I hope my body wasn't a… disappointment. Anyway, I have chores to do. Let me know if you need anything.",
            );
          } else {
            text('(Fake smile) I am such a… lucky girl. Thank you for the attention. See you soon, ');
            show(s.callname, '$callname');
            text('.');
          }
        }
        text(' ');
        if (t.ran === 5) {
          text('(Fake smile) What a… great trip. Thank you, ');
          show(s.callname, '$callname');
          text('. ');
          if (t.npc.belted >= 2) {
            text("I need to go and adjust the dildo belt a bit. It's… getting sore. ");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.masterlove >= 30 && t.npc.scarefactor <= 1) {
      text(' ');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.npc.girlid === 50) {
          text(' ');
          if (t.ran === 1) {
            text('Alright, Sir. I should get back to my duties. Catch you later.');
          }
          text(' ');
          if (t.ran === 2) {
            text('Thanks. That was refreshing. Seeing the city again. Later, Sir!');
          }
          text(' ');
          if (t.ran === 3) {
            text('Nothing beats a good patrol. See you later.');
          }
          text(' ');
          if (t.ran === 4) {
            text('Patrol completed (smile). Returning to my duties.');
          }
          text(' ');
          if (t.ran === 5) {
            if (t.npc.dayblock === 16 || t.npc.dayblock === 17 || t.npc.dayblock === 35) {
              text(
                ' Alright. I’m heading out for another patrol around the neighborhood. Spotted some suspicious activity when we got back to Redhaven. Probably urchins. See you later, Sir.',
              );
            } else {
              text('Alright. Catch you later, Sir!');
            }
          }
          text(' ');
        } else if (t.npc.girlid === 13) {
          text(' ');
          if (t.ran === 1) {
            text('Okay. That was nice. Even if I prefer walking in the woods. See you later, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.ran === 2) {
            text('I have some medical duties to attend to before I get back to my other chores. See you later, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.ran === 3) {
            text('That was nice. The Ikaanian air was unusually fresh today. Catch you later.');
          }
          text(' ');
          if (t.ran === 4) {
            text(
              'Thanks. I think we both needed that. You should take a look at that sore foot, though, Sir. I can help you later.',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text('See you later, Sir.');
          }
          text(' ');
        } else if (t.npc.girlid === 56) {
          text(' ');
          if (t.ran === 1) {
            text('That was fun. Although our Celior expedition is hard to match (laughs). Alright. See you around. ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 75) {
              text('(Winks) Let me know if you want to do something… exciting later.');
            }
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'Phew… The cobblestones of Ikaanos can be more exhausting than one might think. (Laughs) Anyway, catch you later.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text("That was a good walk. Soo… Anything else planned for today? I'll be in my room if you need me. ");
            if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 75) {
              text('(Winks) If you need me… for anything… And I mean it, ');
              show(s.callname, '$callname');
              text('. ');
            }
          }
          text(' ');
          if (t.ran === 4) {
            if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 75) {
              text('So… What happens now? Shall we continue our journey down to the… basement? (winks)');
            } else {
              text("Phew. I'm exhausted. (Smiles) I'll be in the kitchen, drinking a gazillion glasses of water.");
            }
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "Ooh… I'm still thinking about that wrool cat kitten we saw… I hope she made it. Alright. I'll be in the kitchen. (Smiles) Let's do something later",
            );
            if (t.status === 10) {
              text(', dear');
            } else {
              text(', Sir');
            }
            text('.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('That was nice. ');
            if (s.weatherroll <= 3) {
              text('Despite the weather');
            } else {
              text('Nothing beats some sunlight');
            }
            text('. Alright, ');
            show(s.callname, '$callname');
            text('. I have some stuff to do. ');
            if (t.npc.status === 10) {
              text('Let me know if you want to go grab a dinner later (smile).');
            }
          }
          text(' ');
          if (t.ran === 2) {
            text("Alright, Sir, I'll return to my duties. ");
            if (s.dayblock === 0) {
              text('Which is currently "occupying the living room" (smile).');
            }
          }
          text(' ');
          if (t.ran === 3) {
            text("Thanks. I'm gonna go grab some water. Catch you later.");
          }
          text(' ');
          if (t.ran === 4) {
            if (t.npc.dayblock === 16 || t.npc.dayblock === 17) {
              text("Alright. Thanks for the walk. I'll be in the guard tower if you need me.");
            } else {
              text('That was unusually refreshing. Alright, catch you later.');
            }
          }
          text(' ');
          if (t.ran === 5) {
            if (s.weatherroll <= 3) {
              text("Damn. I'm soaking wet. I think I need a towel. See you later, ");
              show(s.callname, '$callname');
              text('. ');
              if (t.npc.willpower <= 4) {
                text('Let me know if you need me for anything.');
              }
            } else {
              text('That was nice and sunny. Just what I needed. Thanks!');
            }
          }
          text(' ');
        }
        text(' ');
        if (t.cumaddict === true) {
          text(' (Throws a craving look at your groin) By the way, let me know if… you need a blowjob soon, ');
          show(s.callname, '$callname');
          text('. ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.npc.belted >= 2 && s.tempstamina >= 6) {
      html('<br><br> Walking around with a dildo belt has drained ');
      show(s.girlnames, '$girlnames');
      html(' <strong>Stamina points (-5)</strong>! ');
      s.tempstamina -= 5;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.returned === 2) {
    text(' ');
    s.descroll = random(1, 5);
    html(' You return home from doing some stargazing and prepare for the night ahead. <br><br>');
    if (s.masterlove >= 10 && s.scarefactor <= 1 && t.sex === 0) {
      text(' ');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.masterlove <= 74) {
          text(' ');
          if (s.descroll <= 1) {
            text('I didn’t know that the night sky could be so clear in the city… It was nice. ');
            if (s.masterlove <= 49) {
              text('Well okay, I think I have something else to do. Excuse me.');
            }
          }
          text(' ');
          if (s.descroll === 2) {
            text(' ');
            if (s.girlid === 1) {
              text('I remember the stars out by Prometheus Lake. Much better than this. But this was good too.');
            } else {
              text("Okay, thanks. I'm gonna head back and do some last chores now, okay?");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            if (s.girlid === 2) {
              text(
                "By the way, this was nothing compared to how the stars look from a cliff when you're out in the jungles.",
              );
            } else {
              text("I'm really tired. I think I'm gonna relax for a moment.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 4) {
            text(' ');
            if (s.girlid === 5) {
              text("That was nice. I'm gonna do some more chores now before sleep, ");
              show(s.callname, '$callname');
              text('. Thanks for the moment together.');
            } else {
              text("Thank you. I'll be around for an hour or so before I go to bed.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll >= 5) {
            text('I just love the stars. Thanks for taking the initiative. ');
            if (s.masterlove >= 30 && s.scarefactor <= 0 && t.blocksex !== true && t.age >= 18) {
              text('Hey, by the way… this little trip really turned me on. What do you say? (Smile) ');
              t.special = true;
            }
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll <= 1) {
            text('Oh dear, that was really special. Thanks.');
          }
          text(' ');
          if (s.descroll === 2) {
            text(' ');
            if (s.girlid === 1) {
              text(
                'That was spectacular. Wonder how the stars will look if we go to the Maiden Islands. They say the air is super clear out there.',
              );
            } else {
              text(
                "That was refreshing, dear. Thanks. If you wanna do something more tonight, I… I think I'm in the mood to perform some bodily gazing too. Just say the word. (Smile) ",
              );
              t.special = true;
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 3) {
            text(' ');
            if (s.girlid === 2) {
              if (s.willpower >= 10) {
                text(
                  "What's the matter with guys tryin' to take me out to look at the stars? You think this will get me into bed faster? (Smile) ",
                );
              } else {
                text("You're really special, ");
                show(s.callname, '$callname');
                text('. Taking a girl out for a walk like this. I love you.');
              }
            } else {
              text("Thanks for the little trip. I'm going to bed soon, dear. This has been a very long day.");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll === 4) {
            text(' ');
            if (s.girlid !== 5) {
              text("Wow. Thanks for taking me out. One really wonders what's up there. ");
              if (s.girlid === 16) {
                text(
                  "Did I tell you that Aimee actually believes that there are Gods living up there? Haha. Maybe she's right.",
                );
              }
            } else {
              text('Thank you for taking your devoted slave on such a tranquil journey, ');
              show(s.callname, '$callname');
              text('. You know how to water a delicate plant. (Smile)');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll >= 5) {
            text('That was really special, honey. Not the stars themselves, but doing this with you.');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.special === true && t.blocksex !== true && t.age >= 18) {
      html('<br><br><strong>Special bonus activated!</strong> ');
      show(s.girlname, '$girlname');
      text(
        ' is now much easier to persuade into having vaginal intercourse. The bonus will last until you go to sleep.  ',
      );
      s.specialpussysex = true;
      text(' ');
    }
    text(' ');
    if (t.sex === 1) {
      text(' ');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      html(' <em>Thanks, man. That was cool.</em> ');
    }
    text(' ');
  }
  text(' ');
  if (s.returned === 3) {
    text(' You return home from the diner');
    if (s.hadfood === true) {
      text(', satiated by the delicious meal. ');
      t.ran = random(1, 10);
      text(' ');
      if (t.npc.masterlove >= 30) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.sex === 0) {
            text(' ');
            if (t.npc.willpower >= 10) {
              text(' ');
              if (t.ran === 1) {
                text(
                  "(Laughs) You always eat like you're in a food competition. That's a healthy sign, I guess. Anyway, thanks for the dinner, ",
                );
                show(s.callname, '$callname');
                text('!');
              }
              text(' ');
              if (t.ran === 2) {
                text('That was really nice. Thanks!');
              }
              text(' ');
              if (t.ran === 3) {
                text('So... do you always tip like that, or were you trying to impress me (wink)?');
              }
              text(' ');
              if (t.ran === 4) {
                text("You're lucky I like going out with you (wink). Thanks!");
              }
              text(' ');
              if (t.ran === 5) {
                text('Alright, better get back to my chores. See you later.');
              }
              text(' ');
              if (t.ran === 6) {
                if (t.npc.masterlove >= 75) {
                  text('(Smiles) That waitress kept smiling at you. Should I be jealous or just amused?');
                } else {
                  text("I'm glutted. Thanks for the initiative. I won't be starving tonight. That's for sure.");
                }
              }
              text(' ');
              if (t.ran === 7) {
                text("Let's do this again sometime.");
              }
              text(' ');
              if (t.ran === 8) {
                text('This was nice. Thanks!');
              }
              text(' ');
              if (t.ran === 9) {
                text('I actually enjoyed that. Thanks for taking me.');
              }
              text(' ');
              if (t.ran === 10) {
                text(
                  'Next time maybe we skip the diner and go somewhere that doesn’t serve everything with extra grease.',
                );
              }
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text("I'm very glad you let me come with you, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (t.ran === 2) {
                text('You always make the right choices. Thanks for taking me, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (t.ran === 3) {
                text('Thank you, ');
                show(s.callname, '$callname');
                text(', for taking me out like this.');
              }
              text(' ');
              if (t.ran === 4) {
                text("You're a very kind companion, ");
                show(s.callname, '$callname');
                text('. Thanks for taking me out.');
              }
              text(' ');
              if (t.ran === 5) {
                text(
                  "Alright. I should return back to my chores. If you ever need anything, anything at all, just say the word. I'm here for you.",
                );
              }
              text(' ');
              if (t.ran === 6) {
                text('I like being with you like this. Thanks, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (t.ran === 7) {
                text('I am a lucky girl to have you as my dinner companion, ');
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (t.ran === 8) {
                text("I hope I didn't do anything wrong tonight. I really tried to be good for you, ");
                show(s.callname, '$callname');
                text('.');
              }
              text(' ');
              if (t.ran === 9) {
                text('Thank you for taking your ');
                show(t.callit, '_callit');
                text(' out like this. I really enjoyed it.');
              }
              text(' ');
              if (t.ran === 10) {
                text('I hope that I and the dinner were a pleasing experience for you, ');
                show(s.callname, '$callname');
                text('. Now, I must return to my chores.');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text("Thanks. I don't think I've ever eaten that fast before.");
            }
            text(' ');
            if (t.ran === 2) {
              text('You saw the look the waitress gave you, right? She was definitely flirting.');
            }
            text(' ');
            if (t.ran === 3) {
              text("Man, I shouldn't have gone for that third drink. But my stomach's not happy.");
            }
            text(' ');
            if (t.ran === 4) {
              text("I still can't believe you ordered that extra side-dish. I'm stuffed..");
            }
            text(' ');
            if (t.ran === 5) {
              text('Thanks, catch you later, brother.');
            }
            text(' ');
            if (t.ran === 6) {
              text("I think the cook recognized us. He gave you some extras, didn't he?");
            }
            text(' ');
            if (t.ran === 7) {
              text('Damn, I spilled sauce all over my shirt. Need to hit the bathroom. Thanks for the dinner!');
            }
            text(' ');
            if (t.ran === 8) {
              text('I forgot how much I missed just hanging out like this.');
            }
            text(' ');
            if (t.ran === 9) {
              text('Did you notice how quiet it got when that couple started arguing?');
            }
            text(' ');
            if (t.ran === 10) {
              text("Next time, I'm picking the place. But it was nice. Thanks!");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      if (s.willpower >= 10) {
        html('<br><br>However, your ');
        if (t.sex === 0) {
          text('date');
        } else {
          text('friend');
        }
        text(', ');
        show(s.girlname, '$girlname');
        text(", is very upset that you didn't order any food!");
      } else {
        html("<br><br>Unfortunately, you didn't order any food and ");
        show(s.girlnames, '$girlnames');
        text(' feeling very moody after having to look at so many delicious dishes without tasting any of them.');
      }
      text(' ');
      if (s.happiness >= 10 && t.sex === 0) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower >= 10) {
            text(' ');
            if (s.descroll4 === 1) {
              text(
                "That wasn't particularly nice. How could you take me out without giving me something to eat? And to a diner of all places…",
              );
            }
            text(' ');
            if (s.descroll4 === 2) {
              text(
                "Hmm… I'm still hungry. I'll rummage through the kitchen... If you have anything left at all to spare.",
              );
            }
            text(' ');
            if (s.descroll4 === 3) {
              text('That was actually mean. ');
              if (s.hunger <= 9) {
                text("I'm starving!");
              } else {
                text("I'm still hungry.");
              }
            }
            text(' ');
            if (s.descroll4 === 4) {
              text("Was that really necessary? We could've just taken a walk instead.");
            }
            text(' ');
            if (s.descroll4 === 5) {
              text(
                "You know how to spoil a girl's experience! That was awful! Looking at so many delicious things without getting a chance to taste any of it.",
              );
            }
            text(' ');
            if (s.descroll4 >= 6) {
              text(
                'That was torture! I understand that cash is hard to get by, but never ask me out again without buying some food!',
              );
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll4 === 1) {
              text('Thank you for… for the date, ');
              show(s.callname, '$callname');
              text('. I understand that you think I should lose weight. Since… Since you didn’t give me any food.');
            }
            text(' ');
            if (s.descroll4 === 2) {
              text('Thank you for the walk, ');
              show(s.callname, '$callname');
              text(". I think I'll rummage through the kitchen and see if I can find something to eat.");
            }
            text(' ');
            if (s.descroll4 === 3) {
              text('That was… a very special experience, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll4 === 4) {
              text('Thank you, ');
              show(s.callname, '$callname');
              text(". I understand our household needs to watch our budget. I promise I'll do my best to help.");
            }
            text(' ');
            if (s.descroll4 === 5) {
              text("Thank you for the date. I'll return to my chambers…");
            }
            text(' ');
            if (s.descroll4 >= 6) {
              text("Well… I guess I'll see you later, ");
              show(s.callname, '$callname');
              text(". I'll go to the kitchen… I have some chores to do.");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.sex === 1) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(" <em>Okay… (fake smile) I'm getting a bit hungry. Catch you later.</em> ");
      }
      text(' ');
      if (s.traitjaded <= 49) {
        html('<br><br>');
        if (t.npc.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(' <strong>Affection (-2)</strong> toward you has decreased!');
        s.masterlove -= 2;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    t.raad = random(1, 3);
    text(' ');
    if (s.hadfood === true && s.girlid >= 300 && t.raad <= 2 && s.masterlove <= 14) {
      html('<br><br> Your surprising act of brotherly kindness will leave a small but noticeable mark on ');
      show(t.girlnames, '_girlnames');
      html(' <strong>Affection (+2)</strong> toward you. ');
      s.masterlove += 2;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.returned === 4) {
    html(
      " You return home after a visit to the old cinematic house in <em>Crow's End</em>" +
        ' and prepare for the night ahead.  ',
    );
  }
  text(' ');
  if (s.returned === 14) {
    text(' ');
    s.descroll = random(1, 4);
    text(' ');
    if (s.wentdowndeep === true) {
      text(' ');
      show(s.girlname, '$girlname');
      text(' regains consciousness after less than a minute. ');
      if (t.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      text(' says, looking dazed and confused: ');
      el('em', {}, () => {
        html('<br><br>');
        if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 60) {
          text(' ');
          if (s.descroll === 1) {
            text("I… I'm sorry I wasn’t strong enough, ");
            show(s.callname, '$callname');
            text(". I'll do better next time. I promise.");
          }
          text(' ');
          if (s.descroll === 2) {
            text("Ugh… (Cough) I… I'm sorry I failed you, ");
            show(s.callname, '$callname');
            text(". My stamina wasn't good enough. I promise I'll practice deepthroating when I have some spare time.");
          }
          text(' ');
          if (s.descroll === 3) {
            text('(Cough)… Sorry…');
          }
          text(' ');
          if (s.descroll === 4) {
            text('(Cough) Let… Just let your ');
            show(t.callit, '_callit');
            text(" get back on her feet… I'll be ready serving you again soon.");
          }
          text(' ');
        } else {
          text(' ');
          if (s.willpower >= 1 && s.willpower <= 39) {
            text(' ');
            if (s.descroll === 1) {
              text('That was… Horrible… I… I thought I was about to die. ');
              if (s.girlid === 15) {
                text("I might be an old Furry's whore, but that doesn’t mean you can use me like that.");
              }
            }
            text(' ');
            if (s.descroll === 2) {
              text('Please… Never do that again! ');
              if (s.girlid === 15) {
                text("I've done a ton of those passing-out deepthroat games at Furry's but I don’t like it, okay!");
              }
            }
            text(' ');
            if (s.descroll === 3) {
              text("That's… That's really dangerous. Never do that again. Please!");
            }
            text(' ');
            if (s.descroll === 4) {
              text('What… Where…? What happened?');
            }
            text(' ');
          } else {
            text(' ');
            if (s.descroll === 1) {
              text('(Cough) Not fucking cool, okay?');
            }
            text(' ');
            if (s.descroll === 2) {
              text("Hey, don't you ever do that again! I might not wake up next time.");
            }
            text(' ');
            if (s.descroll === 3) {
              text("That… (cough) That was really fucking stupid! Don't do that again, okay?");
            }
            text(' ');
            if (s.descroll === 4) {
              if (s.masterlove <= 39) {
                text("Fuuck… Asshole! What the hell was that? Don’t do that again or you'll be fucking sorry.");
              } else {
                text('Not cool! Are you trying to kill me? Stupid.');
              }
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      delete s.wentdowndeep;
    }
    text(' You part ways after finishing your intercourse and ');
    if (t.npc.status === 10) {
      text('your wife');
    } else if (t.npc.age <= 29) {
      text('the girl');
    } else {
      text('the woman');
    }
    text(' continues with whatever she was doing before. ');
    t.clothi = true;
    text(' ');
    include('ClothCheck');
    text(' ');
    s.hadanal = false;
    text(' ');
    s.hadpussy = false;
    text(' ');
    s.hadoral = false;
    text(' ');
    if (
      t.npc.status === 10 &&
      t.npc.masterlove >= 75 &&
      t.npc.scarefactor <= 1 &&
      t.npc.arousal >= 2 &&
      setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 20 &&
      t.npc.willpower >= 20
    ) {
      t.ran = random(1, 6);
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Thanks, husband. I love you (wink).');
        }
        text(' ');
        if (t.ran === 2) {
          text("That was great, husband. Let's fuck again soon (wink).");
        }
        text(' ');
        if (t.ran === 3) {
          text("You really know how to fuck your wife (smile). Let's do this again soon.");
        }
        text(' ');
        if (t.ran === 4) {
          text('Alright, husband, I have some chores to do. Love you (smile).');
        }
        text(' ');
        if (t.ran === 5) {
          text('You really know how to treat your wife (wink). ');
        }
        text(' ');
        if (t.ran === 6) {
          text('(Smile) Why don’t we do this again ');
          if (s.daycount >= 200) {
            text('tomorrow');
          } else {
            text('tonight');
          }
          text('? See you soon, husband.');
        }
        text(' ');
      });
      text(' ');
    } else if (t.npc.willpower <= 4) {
      t.ran = random(1, 12);
      html('<br><br>');
      el('strong', {}, () => {
        show(t.npc.girlname, '_npc.girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Thank you, ');
          show(s.callname, '$callname');
          text('. That was… great! ');
        }
        text(' ');
        if (t.ran === 2) {
          if (t.npc.arousal <= 0) {
            text('(Fake smile)');
          }
          text(' I had a wonderful time, ');
          show(s.callname, '$callname');
          text('. Thank you very much.');
        }
        text(' ');
        if (t.ran === 3) {
          if (t.npc.arousal <= 0) {
            text('(Fake smile)');
          }
          text(' I really love your cock, ');
          show(s.callname, '$callname');
          text('. Thanks for fucking me.');
        }
        text(' ');
        if (t.ran === 4) {
          if (t.npc.arousal <= 0 || t.npc.masterlove <= 19) {
            text('(Fake smile)');
          }
          text(' I love you, ');
          show(s.callname, '$callname');
          text('. Let me know if you need me again. ');
        }
        text(' ');
        if (t.ran === 5) {
          if (t.npc.arousal <= 0) {
            text(' (Fake expression)');
          }
          text(' That was wonderful, ');
          show(s.callname, '$callname');
          text('. ');
          if (t.npc.arousal <= 0) {
            text('Thank you… for… for fucking me.');
          }
          text(" I hope I'll see you again soon.");
        }
        text(' ');
        if (t.ran === 6) {
          if (t.npc.arousal <= 0) {
            text('(Fake smile)');
          }
          text(' Thank you for fucking me, ');
          show(s.callname, '$callname');
          text('. I really, really love your cock. ');
          if (t.npc.masterlove <= 19) {
            text('And I… enjoy being your ');
            show(t.callit, '_callit');
            text('.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 7) {
          if (t.npc.arousal <= 0) {
            text('(Fake, shivering smile)');
          }
          text(' That was absolutely wonderful, ');
          show(s.callname, '$callname');
          text(". You're so good and I'm so grateful. ");
          if (t.npc.masterlove <= 19) {
            text('I… am… honored to… be your fucktoy.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 8) {
          if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 4) {
            text('(Fake smile) Let me know if you need me again. I am… always ready to serve you with my ');
            if (t.npc.age <= 21) {
              text('young');
            } else {
              text('unworthy');
            }
            text(' body.');
          } else {
            text('That was great, ');
            show(s.callname, '$callname');
            text('. Your cock… I worship it.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 9) {
          if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 4) {
            text('Thank you, ');
            show(s.callname, '$callname');
            text(
              '. Offering my body is… a chore I will never fail at. Let me know if I can satisfy you again. I will always be ready.',
            );
          } else {
            text('Every time you fuck me, I feel so honored. Let me know if you need me again, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 10) {
          if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 4) {
            text('(Fake smile) It still feels as if your cock is inside me. I will… carry that sensation with honor. ');
          } else {
            text('(Bows her head) Thank you, ');
            show(s.callname, '$callname');
            text('. I will return to my chores now.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 11) {
          if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 4) {
            text(
              '(Fake smile) There is… nothing better than getting fucked by you, my Lord. Let me know… if you need my holes again. I am always here for you. ',
            );
          } else {
            text('(Bows her head in respect) That was… profoundly delightful. Thank you, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 12) {
          if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 4) {
            text('(Fake smile) Thank you for taking my body, ');
            show(s.callname, '$callname');
            text('. I enjoyed it… very much.');
          } else {
            text('I really love devoting myself fully to you, ');
            show(s.callname, '$callname');
            text('. I hope you enjoyed me as much as I enjoyed you. ');
            if (s.cock >= 3) {
              text('(Smiles) I still feel your massive cock inside my body.');
            }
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
  if (s.returned === 15) {
    text(' ');
    s.descroll4 = random(1, 5);
    text(' ');
    el('b', {}, () => {
      el('em', {}, () => {
        text(" You've turned off ");
        show(s.girlname, '$girlname');
        text(
          ' while attempting to seduce her, making all forms of cuddling impossible for at least a couple of hours!',
        );
      });
    });
    html('<br><br>');
    if (s.willpower <= 14) {
      html(' She gives you an awkward look before turning her gaze down on the floor. <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(' ');
          if (s.descroll4 === 1) {
            text(
              "I'm sorry… but this whole thing just sickens me. You've treated me… so bad lately and I can't get it outta my head.",
            );
          }
          text(' ');
          if (s.descroll4 === 2) {
            text("Sorry I just… I just couldn’t go on. I'll return to my chores now… ");
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (s.descroll4 === 3) {
            text("I'm feeling really ill… I can't stand when you try to seduce me, okay?");
          }
          text(' ');
          if (s.descroll4 === 4) {
            text(
              "I don’t want this. You have to leave me alone now, okay? I'll do my chores. I promise. But I can't do what you ask of me, sexually…",
            );
          }
          text(' ');
          if (s.descroll4 === 5) {
            if (s.body <= 1) {
              text(
                "No. Sorry, I can't. You shouldn’t try to have your way with me. I'm just a young girl and this is wrong.",
              );
            } else {
              text("Can't you find something else to do? Please. This just makes me sick.");
            }
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll4 === 1) {
            text(
              "I'm sorry but I don’t feel very well… I'll just finish up my chores and take a nap if that's okay with you.",
            );
          }
          text(' ');
          if (s.descroll4 === 2) {
            text("This doesn't feel right. Maybe another day… But not now. Sorry if I've upset you.");
          }
          text(' ');
          if (s.descroll4 === 3) {
            text('Don’t take me wrong, ');
            show(s.callname, '$callname');
            text(". I just can't do this right now. I think I might have the flu or somethin'.");
          }
          text(' ');
          if (s.descroll4 === 4) {
            text("I just… I have to go, okay? It's urgent.");
          }
          text(' ');
          if (s.descroll4 === 5) {
            text("Please. I can't continue. I hope you're not mad at me. We'll have other… opportunities. ");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.willpower >= 15 && s.willpower <= 29) {
      html(
        " The girl takes a few steps back while giving you a gaze that's both determined and frightful.  <br>" + '<br>',
      );
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(' ');
          if (s.descroll4 === 1) {
            text("Just leave me alone, okay! You've hurt me enough and this shit won't make things better!");
          }
          text(' ');
          if (s.descroll4 === 2) {
            text('You make me sick. Just leave me alone!');
          }
          text(' ');
          if (s.descroll4 === 3) {
            text('Your ways… just make me sick. Leave me alone, please.');
          }
          text(' ');
          if (s.descroll4 === 4) {
            text("Don’t bother, okay. I'm never gonna like you. ");
            if (s.scarefactor >= 4) {
              text("You're a fucking maniac!");
            }
            text(' ');
          }
          text(' ');
          if (s.descroll4 === 5) {
            text("I'm still very upset, okay? ");
            if (s.scarefactor >= 4) {
              text("After all that shit you've done to me.");
            }
            text(' This just feels wrong.');
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll4 === 1) {
            text("Your ways are… too invasive, okay? I can't go on with this.");
          }
          text(' ');
          if (s.descroll4 === 2) {
            text("I'm just not in the mood, okay? You'll have to occupy yourself with someone else for now.");
          }
          text(' ');
          if (s.descroll4 === 3) {
            text('I really just wanna be left alone right now, okay? ');
            if (s.masterlove >= 50) {
              text('I like you, but… this is not the time');
            }
          }
          text(' ');
          if (s.descroll4 === 4) {
            if (s.masterlove >= 55) {
              text('I like you and all that but… I wanna have some alone time, okay?');
            } else {
              text(
                "This isn't right. We're not lovers, okay? Let me just do my domestic chores instead. That's why I'm here.",
              );
            }
          }
          text(' ');
          if (s.descroll4 === 5) {
            text("You're really desperate! But it's a no! We're not doing this right now, okay?");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.willpower >= 30) {
      html(
        ' The girl takes a couple of steps back and gives you a determined gaze that clearly shows her unwillingness to continue. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.masterlove <= 9 || s.scarefactor >= 2) {
          text(' ');
          if (s.descroll4 === 1) {
            text("Just leave me alone, asshole! I'm never gonna be your lover! ");
            if (s.scarefactor >= 5) {
              text("Not after what you've done to me!");
            }
          }
          text(' ');
          if (s.descroll4 === 2) {
            text("You're just a sick");
            if (s.masterage >= 46) {
              text(', old');
            }
            text(
              " perv who'll never get laid, the normal way. Go on! Rape me if you have the guts. But you're gonna regret it.",
            );
          }
          text(' ');
          if (s.descroll4 === 3) {
            text("Just leave me alone, okay? I'm not interested!");
          }
          text(' ');
          if (s.descroll4 === 4) {
            text("You can't be fucking serious. Leave me alone, or you'll be sorry.");
          }
          text(' ');
          if (s.descroll4 === 5) {
            text("You're not right in the head! Who do you think you are? Leave me alone!");
          }
          text(' ');
        } else {
          text(' ');
          if (s.descroll4 === 1) {
            text("That's enough, okay? ");
            if (t.npc.willpower >= 50) {
              text("I want some alone time now and that's the way it's gonna be.");
            }
            text(' ');
            if (t.npc.traitrela >= 1) {
              text("Besides, I'm in a relationship with ");
              show(t.relaname, '_relaname');
              text('. I hope you can respect that.');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll4 === 2) {
            text('No, I don’t wanna do this. ');
            if (t.npc.willpower >= 40) {
              text('Fucking respect that, okay?');
            } else {
              text('Please… I hope you can respect that.');
            }
            text(' ');
            if (s.daysa <= 3) {
              text('And we barely know each other.');
            }
          }
          text(' ');
          if (s.descroll4 === 3) {
            text('You have to slow down. I don’t like it when someone rush in like that. ');
            if (s.daysa <= 2) {
              text('And we barely know each other. I just got here.');
            }
            text(' ');
            if (t.npc.traitrela >= 1) {
              text("Besides, I'm in a relationship with ");
              show(t.relaname, '_relaname');
              text(' so this is never going to work.');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll4 === 4) {
            if (s.masterlove >= 55) {
              text(
                "I have to admit, I like you, but I'm not really feeling like bein' intimate right now. You'll just have to go and jerk off in ",
              );
              if (s.bathroom <= 1) {
                text('that piss-pit of a bathroom');
              } else {
                text('the bathroom');
              }
              text(' instead, okay?');
            } else {
              text("Hold your horses! You can't take a no?");
            }
          }
          text(' ');
          if (s.descroll4 === 5) {
            if (s.masterlove >= 55) {
              text("We'll have to slow down, hun. I don’t wanna be intimate right now, okay?");
            } else {
              text("You'll have to learn how to read the fucking signs, okay? ");
              if (t.npc.willpower >= 40) {
                text('A no is a fucking no!');
              }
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
  }
  text(' ');
  if (
    s.returned === 16 &&
    setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 30 &&
    s.bondage <= 0 &&
    s.willpower >= 5
  ) {
    text(' ');
    show(s.girlname, '$girlname');
    html(
      " didn’t receive a punishment but she's still very upset that you considered flogging her. <br><br>" +
        "The girl's trust and disposition toward you have decreased.<br><br>",
    );
    s.masterlove -= 6;
    s.scarefactor += 1;
    s.descroll = random(1, 5);
    if (s.willpower >= 15 && s.willpower <= 39 && s.masterlove <= 49) {
      text(' ');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      el('em', {}, () => {
        text(' ');
        if (s.descroll === 1) {
          text("You're sick. Never try that again, okay!");
        }
        text(' ');
        if (s.descroll === 2) {
          text('Please, just leave me alone, okay?');
        }
        text(' ');
        if (s.descroll === 3) {
          text('I don’t know what I did to deserve that. Good you got your senses back.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('Thanks for not being an asshole. Still, that was not okay!');
        }
        text(' ');
        if (s.descroll === 5) {
          text('I… I don’t know what to say. That was not okay.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && s.masterlove <= 49) {
      text(' ');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(': ');
      });
      el('em', {}, () => {
        text(' ');
        if (s.descroll === 1) {
          text("Asshole! Leave me alone! You're sick!");
        }
        text(' ');
        if (s.descroll === 2) {
          text("Never try pullin' something like that again!");
        }
        text(' ');
        if (s.descroll === 3) {
          if (s.girlid === 2) {
            text("Yeah, this tushy stays untouched, you hear? You're just another Kymanto grunt!");
          } else {
            text('Asshole. Now, leave me alone.');
          }
        }
        text(' ');
        if (s.descroll === 4) {
          text("Don’t think I'll feel okay after this, even if you changed your mind.");
        }
        text(' ');
        if (s.descroll === 5) {
          text("(Laughter) Thank you for changing your mind. But you're still a fucking jerk.");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.returned === 17) {
    text(' You stop your attempts to seduce ');
    show(s.girlname, '$girlname');
    text('. ');
    if (s.arousal <= 0) {
      text("She doesn't seem particularly interested in being intimate with you anyway.");
    }
    if (s.arousal >= 1 && s.arousal <= 4) {
      text('Even though her arousal is growing steadily right now!');
    }
    if (s.arousal >= 5) {
      text(
        "Although you're having trouble getting rid of her - since she's burning from desire and wants nothing more than to continue the act of intimacy with you!",
      );
    }
    text(' ');
  }
  text('  ');
  if (s.returned === 18) {
    text(' ');
    t.bondblock = true;
    text(' ');
    s.descroll = random(1, 3);
    text(' ');
    if (s.bondage <= 9) {
      text(' You decide to release ');
      show(s.girlname, '$girlname');
      text(' from her ');
      if (s.arousal <= -9) {
        text('excruciating');
      }
      text(' bonds. ');
    } else {
      text(' You decide to release ');
      show(s.girlname, '$girlname');
      text(' from ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' prison cell. <br><br>');
      if (t.sex === 0) {
        text("She's");
      } else {
        text("He's");
      }
      text(' been incarcerated for ');
      show(t.npc.prisdays, '_npc.prisdays');
      text(' days. ');
      t.npc.prisdays = 0;
      text(' ');
      if (s.bondage === 10) {
        s.mch.room10.occ = 0;
      }
      text(' ');
      if (s.bondage === 11) {
        s.mch.room11.occ = 0;
      }
      text(' ');
      if (s.bondage === 12) {
        s.mch.room12.occ = 0;
      }
      text(' ');
    }
    html('<br><br>');
    if (s.avataruncpass === true) {
      text(' ');
      s.avatarunc = true;
      text(' ');
      delete s.avataruncpass;
      text(' ');
    }
    if (s.bondage <= 2 && s.avatarunc === false) {
      text(' ');
      if (s.procbondbirth === 1) {
        s.procbondbirth = 2;
      }
      text(' ');
      s.busy = 0;
      text(' ');
      if (s.arousal <= -16) {
        html(
          " The girl's trembling from the exhausting ordeal and she looks up at you with such hatred that one could think a demon had possessed her. <br>" +
            '<br>',
        );
        if (s.willpower <= 4) {
          show(s.girlnames, '$girlnames');
          html(' words contradict what her eyes try to tell you, however:<br><br>');
        }
        text(' ');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower <= 4) {
            text(' ');
            if (s.descroll === 1) {
              text("I… (Sobbing)… I'm thankful…. ");
              show(s.callname, '$callname');
              text('…');
            }
            text(' ');
            if (s.descroll === 2) {
              if (s.age >= 20) {
                text("I promise I'll… I'll do nothing more that'll upset you…");
              } else {
                text("This little girl knows now… that you're her master. Her daddy. Her guardian. You own me…");
              }
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                "Your slave knows… She knows that you're her master… No more pain… I beg you… My body will serve you…",
              );
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 5 && s.willpower <= 39) {
            text(' ');
            if (t.npc.status === 10) {
              text(' ');
              if (s.descroll === 1) {
                text('(Sobbing) Why… husband… Why?');
              }
              text(' ');
              if (s.descroll === 2) {
                text('(Sobbing) This is… This is now how you treat your wife…');
              }
              text(' ');
              if (s.descroll === 3) {
                text('Why… Why are you doing this to me?');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll === 1) {
                text("You're… You're horrible… (Sobbing)");
              }
              text(' ');
              if (s.descroll === 2) {
                text('Why… Why are you so cruel?');
              }
              text(' ');
              if (s.descroll === 3) {
                text('What… What have I done to deserve this? Please… No more…');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40) {
            text(' ');
            if (t.npc.status === 10) {
              text(' ');
              if (s.descroll === 1) {
                text("(Sobbing) I thought… I've married a monster…");
              }
              text(' ');
              if (s.descroll === 2) {
                text("I hate you! I don't want to be your wife anymore.");
              }
              text(' ');
              if (s.descroll === 3) {
                text('(Sobbing) Why, husband? What the hell have I done to you?');
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll === 1) {
                text('I… Fucking… hate you… Monster.');
              }
              text(' ');
              if (s.descroll === 2) {
                text("You're… You're a monster… Fuck. You… (Sobbing)");
              }
              text(' ');
              if (s.descroll === 3) {
                text("You're… Pathetic… I hate… You…");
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
      if (s.arousal <= -8 && s.arousal >= -15) {
        text(
          " Your depraved actions have managed to shatter her mental fortitude. She's trembling from discomfort while staggering away from ",
        );
        if (s.bondage === 1) {
          text('the sweat-stained floor');
        } else {
          text('the bed');
        }
        html(" that's been her prison for what feels like a thousand years. <br><br>");
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower <= 4) {
            text(' ');
            if (s.descroll === 1) {
              text("I… I hope I've… proven myself… Please, ");
              show(s.callname, '$callname');
              text(". No more. I'll do anything. ");
            }
            text(' ');
            if (s.descroll === 2) {
              text('(Sobbing) Your ');
              show(t.callit, '_callit');
              text(' will do good. I swear. I will do nothing to upset you from now on.');
            }
            text(' ');
            if (s.descroll === 3) {
              text("(Sobbing) I'll do anything ");
              show(s.callname, '$callname');
              text(' says from now on. Anything.');
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 5 && s.willpower <= 39) {
            text(' ');
            if (s.descroll === 1) {
              text("That was… (Sobbing)… You're… Insane.");
            }
            text(' ');
            if (s.descroll === 2) {
              text("I promise… I promise I'll do anything… Anything from now on…");
              s.willpower -= 1;
            }
            text(' ');
            if (s.descroll === 3) {
              text("You're… You're a monster… Why did you do this to me? (Sobbing)");
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40) {
            text(' ');
            if (s.descroll === 1) {
              text("(Sobbing) Fucking asshole! I hate you. One day… One day I'll make you pay!");
            }
            text(' ');
            if (s.descroll === 2) {
              text("You're nothing but a monster! And I hate you. Please… Leave me alone!");
            }
            text(' ');
            if (s.descroll === 3) {
              text("You're fucking insane! Leave me alone, monster!");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.arousal <= 0 && s.arousal >= -7) {
        text(' ');
        t.ran = random(1, 7);
        html(
          " She's relieved, but also very uneasy and uncomfortable, feeling her wrists and rubbing her body where the tight ropes held her earlier.<br>" +
            '<br>',
        );
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text('  ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower <= 4 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
            text(' ');
            if (t.ran === 1) {
              text('Thank you… for releasing me, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.ran === 2) {
              text("I hope you've found this pleasing, ");
              show(s.callname, '$callname');
              text(". I'm… happy that I could serve you.");
            }
            text(' ');
            if (t.ran === 3) {
              text('Thank you, ');
              show(s.callname, '$callname');
              text(", thank you for letting me go! I… I'm happy to be of service");
              if (s.arousal <= -5) {
                text(' (faint sobbing)');
              }
              text('.');
            }
            text(' ');
            if (t.ran === 4) {
              text("I hope I've pleased you, ");
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.ran === 5) {
              text("I… I hope I've been a good girl, ");
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.ran === 6) {
              text('Thank you for teaching me, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (t.ran === 7) {
              text('I hope my body has pleased you, ');
              show(s.callname, '$callname');
              text(". I'm ready again… just say the word.");
            }
            text(' ');
          }
          text(' ');
          if (
            s.willpower >= 5 &&
            s.willpower <= 39 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
          ) {
            text(' ');
            if (s.descroll === 1) {
              text('That was terrible! Please, never do that again.');
            }
            text(' ');
            if (s.descroll === 2) {
              text('Fuck that was so scary… Please, never, ever do that again!');
            }
            text(' ');
            if (s.descroll === 3) {
              text('Fuck, that really hurt! Please, never do that again! ');
              if (s.body === 1) {
                text('Those things you did… You scared me…');
              }
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            text(' ');
            if (s.descroll === 1) {
              text("That was fucking awful! Who do you think you are? I'll never allow you to do that again!");
            }
            text(' ');
            if (s.descroll === 2) {
              text('Fucking asshole! You could have released me sooner! That was awful!');
            }
            text(' ');
            if (s.descroll === 3) {
              text("You're a dick! Why did you tie me up and abuse me like that? ");
              if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 9) {
                text('I fucking hate you!');
              }
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.arousal >= 1) {
        html(
          " The girl exhibits a show of conflicting emotions as you pull the ropes away from her wrists; she's relieved that she's no longer tied up, but there's something inside her that wants the degrading bondage to continue. <br>" +
            '<br>',
        );
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text('  ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 60) {
            text(' ');
            if (s.descroll === 1) {
              text("I… I'm ready again anytime, ");
              show(s.callname, '$callname');
              text('. Just say the word.');
            }
            text(' ');
            if (s.descroll === 2) {
              text('Thank you… Just tell me when you want to tie me up again, ');
              show(s.callname, '$callname');
              text(". I'll be ready");
              if (s.arousal >= 5) {
                text(' (smile)');
              }
              text('.');
            }
            text(' ');
            if (s.descroll === 3) {
              text('Mmh… That was… exciting, ');
              show(s.callname, '$callname');
              text('. ');
            }
            text(' ');
          }
          text(' ');
          if (
            s.willpower >= 1 &&
            s.willpower <= 39 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 59
          ) {
            text(' ');
            if (s.descroll === 1) {
              text('Wow… That was really something… I don’t know what to say.');
            }
            text(' ');
            if (s.descroll === 2) {
              text('Shit, I don’t know what to say… I… I have to go, okay?');
            }
            text(' ');
            if (s.descroll === 3) {
              if (s.arousal >= 4) {
                text("I'm embarrassed to say this but that was… really hot!");
              } else {
                text('I have no idea what just happened. Shit… I… I… (Silence)');
              }
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 59) {
            text(' ');
            if (s.descroll === 1) {
              text(
                'Mmhh… I kinda liked that, but next time, if we ever do it again, don’t tie my wrists so hard, okay?',
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text('Wow… Shit…');
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                "That was really… Wow… Just don't tie me so hard next time, okay? If there'll ever be a next time that is.",
              );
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
    if (s.bondage === 3 && s.avatarunc === false) {
      text(' ');
      if (s.procbondbirth === 1) {
        s.procbondbirth = 2;
      }
      text(' ');
      if (s.arousal <= -16) {
        html(
          " She doesn’t have the power to pull herself up from the massive dildos, so you're forced to lift her away from the device and place her trembling body next to the sweat-covered stool. <br>" +
            '<br> She lays motionless for another ten seconds before uttering: <br><br>',
        );
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower <= 0) {
            text(' ');
            if (s.descroll === 1) {
              text("I… I… I'm happy ");
              show(s.callname, '$callname');
              text(' is finished with me…');
            }
            text(' ');
            if (s.descroll === 2) {
              text("I… I hope you've finished and… and that you're pleased with my sacrifice… ");
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
            if (s.descroll === 3) {
              text("(Sobbing) This slave has learned… Learned her lesson. Please… No more… I'll do… I'll do anything.");
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 1 && s.willpower <= 39) {
            text(' ');
            if (s.descroll === 1) {
              text("You're despicable… I… hate you…");
            }
            text(' ');
            if (s.descroll === 2) {
              text("(Sobbing) You're insane… Please, just kill me next time…");
            }
            text(' ');
            if (s.descroll === 3) {
              text('(Sobbing) Why are you… Why are you so cruel…? What have I done to deserve this?');
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40) {
            text(' ');
            if (s.descroll === 1) {
              text('(Sobbing) Just leave me here… Let me catch my breath… You fucking monster…');
            }
            text(' ');
            if (s.descroll === 2) {
              text('Monster… Leave me… Leave me alone… Please… I hate you…');
            }
            text(' ');
            if (s.descroll === 3) {
              text("You're a… You're just a pathetic loser… Leave me alone… Let me… let me rest… Fucking monster…");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.arousal >= -15 && s.arousal <= -7) {
        html(
          ' She slips on her own sweat and pussy-juice while desperately trying to pull herself away from the massive dildos. They finally leave her cavities with a smacking sound as she crashes down on the floor, gasping in relief. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(': ');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower <= 0) {
            text(' ');
            if (s.descroll === 1) {
              text(
                "(Sobbing) I'm… I'm very tired… but I can resume my normal duties now… And… And I promise to be a good slave.",
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text("(Sobbing) Your slave didn’t deserve this… Please… I'll do my best from now on… I promise…");
            }
            text(' ');
            if (s.descroll === 3) {
              text('I hope… I hope ');
              show(s.callname, '$callname');
              text(" is happy and that… I've served you good…");
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 1 && s.willpower <= 39) {
            text(' ');
            if (s.descroll === 1) {
              text("You're not… You're not right in the head… Why…?");
            }
            text(' ');
            if (s.descroll === 2) {
              text('That was… Insane… Please… What have I done to deserve this?');
            }
            text(' ');
            if (s.descroll === 3) {
              text("You're sick… A depraved human being… Please, just leave me alone, okay?");
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40) {
            text(' ');
            if (s.descroll === 1) {
              text("You're a sick, fucking maniac! I'll never let you do that to me again!");
            }
            text(' ');
            if (s.descroll === 2) {
              text("Fucking sicko! Why didn’t you release me… sooner? I'm… I think I'm really hurt…");
              s.health -= 5;
              if (s.health <= 0) {
                s.health = 2;
              }
            }
            text(' ');
            if (s.descroll === 3) {
              text("You need help… You're fucking insane! A fucking maniac!");
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.arousal <= 0 && s.arousal >= -6) {
        html(
          " It looks like the girl is giving birth to two giant worms as she stands up with shivering legs and moves away from the horrible device you've used on her. She looks at you with reddish eyes: <br>" +
            '<br>',
        );
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text('  ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
            text(' ');
            if (s.descroll === 1) {
              text("Thank you… thank you for letting me go. My… Your slave's body needs to rest now, ");
              show(s.callname, '$callname');
              text(". Please! I'll be up and cleaning your household again soon, I promise.");
            }
            text(' ');
            if (s.descroll === 2) {
              text('(Sobbing) That… That really hurt, ');
              show(s.callname, '$callname');
              text(", but I'm happy that I could… be of service to you. ");
            }
            text(' ');
            if (s.descroll === 3) {
              text('Please, ');
              show(s.callname, '$callname');
              text(". I need to rest… I'm so exhausted. ");
            }
            text(' ');
          }
          text(' ');
          if (
            s.willpower >= 1 &&
            s.willpower <= 39 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
          ) {
            text(' ');
            if (s.descroll === 1) {
              text('Don’t ever… fucking do that again, okay?');
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                "That was… that was just awful. Please, promise you'll never to that again! I've learned my lesson, if I ever did something to offend you!",
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                "Please, please, I'll do whatever you say… just don’t put me on that chair again, okay? I've learned my lesson.",
              );
            }
            text(' ');
            s.willpower -= 1;
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            text(' ');
            if (s.descroll === 1) {
              text("Fucking asshole! You're dead to me! Don’t ever force me like that again!");
            }
            text(' ');
            if (s.descroll === 2) {
              text('Fucking asshole! I hate you!');
            }
            text(' ');
            if (s.descroll === 3) {
              text('I curse you, fucking asshole!');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.arousal >= 1) {
        text(
          " The girl lets the two rods rest inside her for another minute before standing up. You understand that she's found some part of her disturbing predicament enticing - as a string of pussy-juice connects ",
        );
        show(s.girlnames, '$girlnames');
        html(
          " cunt with the front rod for a couple of seconds after she's ejected the double dildo from her cavities.<br>" +
            '<br>',
        );
        el('b', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text('  ');
        el('em', {}, () => {
          text(' ');
          if (s.willpower <= 0 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
            text(' ');
            if (s.descroll === 1) {
              text(
                "This slave really likes getting her holes used… Please, don’t wait. I'm ready again whenever you want to violate me!",
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text('I need to rest now, ');
              show(s.callname, '$callname');
              text(", but I'm soon ready if you want to violate and degrade me again.");
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                "My body is aching. Let me rest. But I'll be ready whenever you feel like degrading and using me again, ",
              );
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
          }
          text(' ');
          if (
            s.willpower >= 1 &&
            s.willpower <= 39 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39
          ) {
            text(' ');
            if (s.descroll === 1) {
              text("I'm hurting really bad right now… Those rods, man… They're so big!");
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                'That was… Fulfilling… I don’t know what else to call it. But I think I need to lay down now for few minutes, okay?',
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text('By the Moons… That was like riding a… a tentacle monster… ');
            }
            text(' ');
          }
          text(' ');
          if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
            text(' ');
            if (s.descroll === 1) {
              text('Shit that was… That was scary! But not all too bad. Wow… Yikes…');
            }
            text(' ');
            if (s.descroll === 2) {
              text('Wow that was really fulfilling! But it hurts… Those rods expanded me to my fucking limits. ');
              if (s.body <= 2) {
                text('My snatch is too young for this shit.');
              }
            }
            text(' ');
            if (s.descroll === 3) {
              if (s.body <= 1) {
                text(
                  "Fuck… I'm just a small girl, I shouldn’t be able to take both of them like that… But shit… what a feeling…",
                );
              } else {
                text('Fuck, it hurts… But… My body feels empty without those rods deep inside me…');
              }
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
    if (s.bondage === 10 || s.bondage === 11 || s.bondage === 12) {
      text(' ');
    }
    text(' ');
    if (s.avatarunc === true) {
      text(" The girl is unconscious so you place her inside one of your bedrooms, hoping she'll recover shortly. ");
      t.noworke = true;
      text(' ');
    }
    text(' ');
    s.busy = 0;
    text(' ');
    s.bondage = 0;
    text(' ');
  }
  text(' ');
  if (s.returned === 19) {
    text(' ');
    s.descroll = random(1, 4);
    text(' You decide to cancel the act before even having the chance to tie ');
    show(s.girlname, '$girlname');
    html(' up.<br><br>');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(': ');
    });
    text(' ');
    if (s.willpower <= 2 || setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll === 1) {
          text("I hope I didn't offend my master in any way…");
        }
        text(' ');
        if (s.descroll === 2) {
          text("I'm ready… I'm ready again whenever you want to exploit and degrade my body.");
        }
        text(' ');
        if (s.descroll === 3) {
          text('Why did ');
          show(s.callname, '$callname');
          text(" change is mind? I hope you're still happy you’re your slave.");
        }
        text(' ');
        if (s.descroll === 4) {
          text("I hope I haven't offended you. I'm ready again whenever you want.");
        }
        text(' ');
      });
      html(
        '<br><br>' +
          ' The girl returns to whatever she was doing before, with her ass swaying suggestively from side to side as she walks away. ',
      );
    }
    text(' ');
    if (s.willpower >= 3 && s.willpower <= 39 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll === 1) {
          text("That's… That's good! Now, if you excuse me…");
        }
        text(' ');
        if (s.descroll === 2) {
          text('(Sobbing) I don’t know what to say… I have to go.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Excuse me… I… I have to go…');
        }
        text(' ');
        if (s.descroll === 4) {
          text('What… What was that, really? I need to go now.');
        }
        text(' ');
      });
      html('<br><br> The girl walks away and returns to whatever she was doing before. ');
    }
    text(' ');
    if (s.willpower >= 40 && setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 39) {
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.descroll === 1) {
          text('Asshole! Never again! Fuck off.');
        }
        text(' ');
        if (s.descroll === 2) {
          text("You're not right in the head. ");
          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
            text("I'm not into that shit, okay?");
          }
        }
        text(' ');
        if (s.descroll === 3) {
          text("That's not how I want to be treated, okay? Fuck off.");
        }
        text(' ');
        if (s.descroll === 4) {
          text("You're fucking insane! That was really humiliating. Excuse me.");
        }
        text(' ');
      });
      html('<br><br> She remains agitated and upset as she runs of to whatever she was doing before. ');
    }
    text(' ');
  }
  text(' ');
  if (s.returned === 20 && s.abortedspank !== true && s.spankmarks >= 1) {
    text(' ');
    t.ran = random(1, 3);
    text(' ');
    if (s.stampoints >= 3) {
      text(' ');
      if (t.ran === 1) {
        text('You decide ');
        show(s.girlname, '$girlname');
        text(' has received enough slaps for now and release her from your grip.');
      }
      text(' ');
      if (t.ran >= 2) {
        text('You decide to end ');
        show(s.girlnames, '$girlnames');
        text(' spanking session for now. ');
      }
      text(' ');
    } else {
      text(' With hands throbbing from exhaustion, you have no other option to release ');
      show(s.girlname, '$girlname');
      text(' from your lap. ');
    }
    html('<br><br>');
    if (s.arousal <= -4) {
      html(
        ' The girl looks relieved as you proclaim her punishment to be over – this ordeal has obviously left a negative mark on her spirits. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.willpower >= 5) {
          text(' ');
          if (
            s.willpower >= 15 &&
            s.scarefactor >= 3 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 14
          ) {
            text(' ');
            if (t.ran === 1) {
              text('Damn you (angry stare). Never do that again.');
            }
            text(' ');
            if (t.ran === 2) {
              text("Fucking asshole. I'm not a little girl! That was awful.");
            }
            text(' ');
            if (t.ran === 3) {
              text('Fuck you okay. That was the most embarrassing moment in my life. Never again!');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('That was awful! Never again. Promise that.');
            }
            text(' ');
            if (t.ran === 2) {
              text("Fuck… I… I can't walk.");
            }
            text(' ');
            if (t.ran === 3) {
              text('What that really necessary? You feel powerful now?');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('(Fake smile) I am so, so pl… pleased that you taught me that lesson, ');
            show(s.callname, '$callname');
            text('. Thank you.');
          }
          text(' ');
          if (t.ran === 2) {
            text('Thank you for spanking me, ');
            show(s.callname, '$callname');
            text('. I… I really deserved that.');
          }
          text(' ');
          if (t.ran === 3) {
            text("Thank you. I've learned my lesson now, ");
            show(s.callname, '$callname');
            text('. I swear.');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.arousal >= -3 && s.arousal <= 0) {
      html(
        " The girl gets back up on her feet after you proclaim the session to be over. You're able to perceive a slight shiver running through her body as she turns toward you. The ordeal has obviously left a mark on your slave. <br>" +
          '<br>',
      );
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.willpower >= 5) {
          text(' ');
          if (
            s.willpower >= 15 &&
            s.scarefactor >= 3 &&
            setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 14
          ) {
            text(' ');
            if (t.ran === 1) {
              text('Fuck you, okay. Don’t do that again.');
            }
            text(' ');
            if (t.ran === 2) {
              text('Don’t ever do that again, okay?');
            }
            text(' ');
            if (t.ran === 3) {
              text('That was the last time, you hear me? Never again.');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text("Okay… I'll get back… To what I was doing before.");
            }
            text(' ');
            if (t.ran === 2) {
              text('There. Are you happy? I\'ve "learned" my lesson.');
            }
            text(' ');
            if (t.ran === 3) {
              text('(Faint mumblings)');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('T… Thank you, ');
            show(s.callname, '$callname');
            text(', for teaching me a valuable lesson.');
          }
          text(' ');
          if (t.ran === 2) {
            text('(Fake smile) Thanks, ');
            show(s.callname, '$callname');
            text(". I'll know better now.");
          }
          text(' ');
          if (t.ran === 3) {
            text('I… I really enjoyed that. Thank you, ');
            show(s.callname, '$callname');
            text(' (fake smile).');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.arousal >= 1 && s.arousal <= 6) {
      html(
        " You notice how the girl's shivering as she gets back up on her feet. It's mostly from excitement, however, and not the pain you would expect a girl would feel after having her ass spanked. <br>" +
          '<br>',
      );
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
            text("Ooh… Wow. I… I'll get back to what I was doing before. Okay (smile).");
          }
          text(' ');
          if (t.ran === 2) {
            text("Heh, I'll… try to stay away from trouble. But I can't promise anything.");
          }
          text(' ');
          if (t.ran === 3) {
            text('Th… I had that coming, I guess. Okay. Better get back.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('Thank you, ');
            show(s.callname, '$callname');
            text('. I really, really deserved that.');
          }
          text(' ');
          if (t.ran === 2) {
            text('I had that coming, Sir. Thanks for punishing me.');
          }
          text(' ');
          if (t.ran === 3) {
            text('(Nervous voice) I… I guess… I had that coming. Thanks for… teaching me about discipline, Sir.');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.arousal >= 7) {
      html(
        " The girl has obviously been turned on by your dominant act. She's shivering from excitement and exclaims her arousal as she gets back up on her feet. <br>" +
          '<br>',
      );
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
            text('Wow. That was… Hot.');
          }
          text(' ');
          if (t.ran === 2) {
            text("MMh… I'm gonna take this sore, little hiney and get back to what I was doing before (smile).");
          }
          text(' ');
          if (t.ran === 3) {
            text("Damn. I'm not gonna get anything properly done today (smile).");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('Thank you, ');
            show(s.callname, '$callname');
            text('. That was… very special (smile).');
          }
          text(' ');
          if (t.ran === 2) {
            text("I'll try not to do something disobedient again, Sir. Although that's going to be hard (smile).");
          }
          text(' ');
          if (t.ran === 3) {
            text('I really, really deserved that. Thanks, ');
            show(s.callname, '$callname');
            text('.');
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
  if (s.returned === 21) {
    text(' ');
    t.ranhey = random(1, 6);
    text(' ');
    el('strong', {}, () => {
      show(s.girlname, '$girlname');
      text(':');
    });
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.girlid <= 17) {
        text(' ');
        if (t.npc.willpower <= 4 && t.npc.masterlove <= 29) {
          text(' ');
          if (t.ranhey === 1) {
            text('Thank you, ');
            show(s.callname, '$callname');
            text('. I… Really enjoyed spending time with you.');
          }
          text(' ');
          if (t.ranhey === 2) {
            text('You are… very nice, ');
            show(s.callname, '$callname');
            text('. Thank you.');
          }
          text(' ');
          if (t.ranhey === 3) {
            text('Thank you so much for giving me the honor of your presence, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.ranhey === 4) {
            text('I hope you enjoyed me, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.ranhey === 5) {
            text("I hope you've enjoyed yourself… ");
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
          if (t.ranhey === 6) {
            text('Thank you, ');
            show(s.callname, '$callname');
            text(', for spending time with me. (fake smile)');
          }
          text(' ');
        } else if (t.npc.masterlove <= 24) {
          text(' ');
          if (t.ranhey === 1) {
            text('(Long pause) Alright, back to it. See you later (fake smile).');
          }
          text(' ');
          if (t.ranhey === 2) {
            text('(Silence)');
          }
          text(' ');
          if (t.ranhey === 3) {
            text('(Awkward silence) Alright. Catch you later…');
          }
          text(' ');
          if (t.ranhey === 4) {
            text('Okay. I have other stuff to do (fake smile).');
          }
          text(' ');
          if (t.ranhey === 5) {
            text('(Fake smile) Thanks.');
          }
          text(' ');
          if (t.ranhey === 6) {
            text('… See you later. Perhaps.');
          }
          text(' ');
        } else if (t.npc.scarefactor >= 2) {
          text(' That wasn’t too bad, after all. See you later. ');
        } else {
          text(' ');
          if (t.ranhey === 1) {
            text('See you later, ');
            show(s.pcFirstName, '$pcFirstName');
            text('.');
          }
          text(' ');
          if (t.ranhey === 2) {
            text('Catch you later, ');
            if (t.npc.willpower <= 14) {
              show(s.callname, '$callname');
            } else {
              show(s.pcFirstName, '$pcFirstName');
            }
            text('.');
          }
          text(' ');
          if (t.ranhey === 3) {
            text('I actually enjoyed that. Thanks. Catch you later.');
          }
          text(' ');
          if (t.ranhey === 4) {
            text('(Smile) Later.');
          }
          text(' ');
          if (t.ranhey === 5) {
            text('Two hours? That felt like 30 minutes max. ');
          }
          text(' ');
          if (t.ranhey === 6) {
            if (t.npc.masterlove <= 34) {
              text('(Fake smile) ');
            }
            text('Have a nice day, ');
            if (t.npc.status === 10) {
              text('husband');
            } else if (t.npc.status === 9) {
              text('dad');
            } else {
              text('Sir');
            }
            text('.');
          }
          text(' ');
        }
        text(' ');
      } else if (s.girlid === 18) {
        text(' ');
        if (t.ranhey === 1) {
          text('Thanks Tuwa. Haila-Mari!');
        }
        text(' ');
        if (t.ranhey === 2) {
          text('The Eye be with you, Tuwa. Thanks.');
        }
        text(' ');
        if (t.ranhey === 3) {
          text('Thank you. This was needed for me.');
        }
        text(' ');
        if (t.ranhey === 4) {
          text('I actually had fun. For a city adventure.');
        }
        text(' ');
        if (t.ranhey >= 5) {
          text('Catch you later, T!');
        }
        text(' ');
      } else if (s.girlid >= 19) {
        text(' ');
        if (t.ranhey === 1) {
          text('That wasn’t too bad. Catch you later.');
        }
        text(' ');
        if (t.ranhey === 2) {
          text('Okay, catch you later.');
        }
        text(' ');
        if (t.ranhey === 3) {
          text("Take care. You know where you'll find me.");
        }
        text(' ');
        if (t.ranhey === 4) {
          text('Thanks. Have a good day, Sir.');
        }
        text(' ');
        if (t.ranhey >= 5) {
          text("Let's do this again sometime. Take care!");
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (s.returned === 22) {
    text(' You emerge from the cellar together with Celeste, who looks both embarrassed and ');
    if (setup.raanaEffectiveCorruptionV16109(t.npc, t.npc.likesadist) >= 60) {
      text('disappointed');
    } else {
      text('relieved');
    }
    text('. ');
    t.ran = random(1, 10);
    html('<br><br><strong>Celeste:</strong> ');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('I should… return to my room.');
      }
      text(' ');
      if (t.ran === 2) {
        text("(Awkward silence)… That's… my dad…");
      }
      text(' ');
      if (t.ran === 3) {
        text('Ehm… Okay, see you later.');
      }
      text(' ');
      if (t.ran === 4) {
        text("I hope you're not too mad at him. He's always protected me like that.");
      }
      text(' ');
      if (t.ran === 5) {
        text("I hope… this won't get dad into any kind of trouble.");
      }
      text(' ');
      if (t.ran === 6) {
        text("He's always been my guardian angel. I hope you're not too mad at him.");
      }
      text(' ');
      if (t.ran === 7) {
        text('(Nervous voice) Is he in trouble now?');
      }
      text(' ');
      if (t.ran >= 8) {
        text("He's always been like that… Protecting me. I hope he's not in any trouble now.");
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (s.returned === 23) {
    html(
      ' You exit the office together with Stacey, who turns around with an excited smile on her face: <br>' +
        "<br><em>So it begins. I'll be in my room. Let me know when you're ready.</em> ",
    );
  }
  text('  ');
  if (t.noworke !== true) {
    text('  ');
    if (s.daycount >= 0 && s.daycount <= 64 && t.nosleep !== true) {
      html('<br><br> Considering it’s getting late, ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      text(' goes to bed just a few minutes later and falls asleep.  ');
      t.justwbed = true;
      text(' ');
    }
    text(' ');
    if (s.dayblock === 1 && s.daycount >= 90 && s.daycount <= 150) {
      html('<br><br>');
      el('strong', {}, () => {
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(
          " hurries off to her job at Roo's general store, hoping that the old man won't get mad because she's late.",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.dayblock === 2 && s.daycount >= 90 && s.daycount <= 150) {
      html(
        '<br><br><strong>' +
          "She hurries off to her job at Devious Tools, hoping that she'll not have to taste the whip for being late.</strong>" +
          ' ',
      );
    }
    text(' ');
    if (s.dayblock === 3 && s.daycount >= 90 && s.daycount <= 150) {
      html(
        '<br><br><strong>' +
          "She hurries off to her job at the Secret Garden Bookstore, hoping that her female co-workers won't be mad because she's late.</strong>" +
          ' ',
      );
    }
    text(' ');
    if (s.dayblock === 4 && s.daycount >= 90 && s.daycount <= 150) {
      html('<br><br>');
      el('strong', {}, () => {
        if (t.sex === 0) {
          text('She');
        } else {
          text('He');
        }
        text(' hurries off to ');
        if (t.sex === 0) {
          text('her');
        } else {
          text('his');
        }
        text(" job at Walton's Smithery, hoping that the old weapons' dealer won't slap ");
        if (t.sex === 0) {
          text('her');
        } else {
          text('him');
        }
        text(' for being late.');
      });
      text(' ');
    }
    text(' ');
  }
  delete s.hadfood;
}
