// Migrated from Twine passage "Makeout" (tags: no-transition gray).
import { el, html, include, link, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'Makeout', tags: ['no-transition', 'gray'] };

export default function p_Makeout() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('DiceRolls');
          text(' ');
          s.descroll = random(1, 3);
          text(' ');
          s.descroll2 = random(1, 3);
          text(' ');
          s.comesfromchange = true;
          text(' ');
          include('NewLoad');
          if (t.npc.girlid <= 17 || t.npc.girlid === 42 || t.npc.girlid === 45 || t.npc.girlid === 52) {
            text(' ');
            s.pic = 35;
            text(' ');
          }
          s.chance = s.kisskill;
          if (s.masterlove <= 9) {
            s.chance -= 20;
          }
          if (s.masterlove <= 19) {
            s.chance -= 10;
          }
          if (s.masterlove <= 39) {
            s.chance -= 15;
          }
          if (s.scarefactor >= 1) {
            s.chance -= 10;
          }
          if (s.scarefactor >= 2) {
            s.chance -= 20;
          }
          if (s.age <= 19 && s.masterage >= 46) {
            s.chance -= 10;
          }
          if (s.masterfilth <= 19) {
            s.chance -= 14;
          }
          if (s.masterlove >= 50) {
            s.chance += 15;
          }
          if (s.masterlove >= 70) {
            s.chance += 15;
          }
          if (s.masterlove >= 80) {
            s.chance += 15;
          }
          if (s.happiness >= 50) {
            s.chance += 15;
          }
          if (s.mastercharm >= 50) {
            s.chance += 15;
          }
          if (s.mastercharm >= 80) {
            s.chance += 15;
          }
          if (s.dommake === true) {
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 19) {
              s.chance -= 20;
            }
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 40) {
              s.chance += 20;
            }
            text(' ');
            if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) >= 50) {
              s.chance += 180;
            }
            text(' ');
          }
          if (s.pain >= 5) {
            s.chance -= 10;
          }
          if (s.arousal >= 1) {
            s.chance += 10;
          }
          if (s.arousal >= 3) {
            s.chance += 10;
          }
          if (s.arousal >= 5) {
            s.chance += 15;
          }
          if (s.arousal >= 8) {
            s.chance += 20;
          }
          if (s.traitoralfix >= 5) {
            s.chance += 15;
          }
          s.chance -= s.skillroll;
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
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          if (s.makeoutrounds === 0) {
            text(' In what manner do you kiss ');
            show(s.girlname, '$girlname');
            text('? ');
          }
          text(' ');
          if (s.makeoutrounds === 1) {
            text(' ');
            s.fuckcount += 2;
            text(' ');
            if (s.pussynow) {
              text(' ');
              if (s.pussyscene1 || s.pussyscene3) {
                text(' ');
                if (s.passmake === true) {
                  text(' You move your head down over ');
                  show(s.girlnames, '$girlnames');
                  text(' face and begin to kiss her passionately. ');
                } else {
                  text(' You dive down on ');
                  show(s.girlnames, '$girlnames');
                  text(
                    ' mouth like a hawk attacking its prey, and smother her with kisses that are both painful and invasive. ',
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.pussyscene2) {
                text(' ');
                if (s.passmake === true) {
                  text(' You lift ');
                  show(s.girlnames, '$girlnames');
                  text(' body up carefully, so that her arching back meets your ');
                  if (s.masterage >= 46 && s.masterstrength <= 49) {
                    text('protruding ');
                  }
                  text(
                    'belly like two pieces of a puzzle. You then start to kiss her with heated passion, while still having your cock inside her ',
                  );
                  if (s.body <= 2) {
                    text('tight');
                  }
                  text(' pussy. ');
                } else {
                  text(' ');
                  show(s.girlname, '$girlname');
                  text(
                    ' yelps out loud when you raise her body up toward your chest with a violent jerk. You twist her neck around and slide your tongue inside her mouth, like a tentacle searching for food. ',
                  );
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.analnow) {
              text(' ');
              if (s.passmake === true) {
                text(' You move your hands down over ');
                show(s.girlnames, '$girlnames');
                text(
                  " body and grab her gently around the shoulders. Then, carefully, you start to lift her upward so that her arching back meets your chest. Your tongue has started to lick the girl's neck in a matter of seconds, before seeking its way over to her mouth, which you begin to pry open. ",
                );
              } else {
                text(' You still have your cock buried deep inside ');
                show(s.girlnames, '$girlnames');
                text(
                  " ass when you suddenly pull the girl's body up like you're shouldering a rifle. She's only able to gasp for a second before you grab her by the neck, turn her head around and start to stroke your tongue all over her facial features. ",
                );
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.makeoutrounds === 2) {
            text(' ');
            if (s.willpower <= 0 && s.masterlove <= 74) {
              text(' ');
              show(s.girlname, '$girlname');
              text(
                " answers your kiss obediently. She opens her mouth completely and allows you to freely taste her youth and feminine flavors. The girl lacks real compassion, though. It's obvious that she's just a broken sex-slave and not your real partner.  ",
              );
              if (s.skillroll <= 10 && s.kissingxp <= 99) {
                html('<br><br>');
                show(s.girlnames, '$girlnames');
                html(' <strong>Kissing skill (+1)</strong> has increased!');
                s.kissingxp += 1;
              }
              text(' ');
            }
            text(' ');
            if (s.willpower <= 0 && s.masterlove >= 75) {
              text(' ');
              show(s.girlname, '$girlname');
              text(
                " answers your kiss by opening her mouth up obediently. You're able to taste every part of her, and you notice a somewhat heated response in return, at least in the small things, like the twitching muscles in her ",
              );
              if (s.pussynow) {
                text('pussy');
              } else {
                text('anus');
              }
              text(
                " and the intensity of her tongue. Even though she's your subordinate, the girl seems to have feelings for you and genuinely appreciates what's going on right now. ",
              );
              if (s.skillroll <= 10 && s.kissingxp <= 99) {
                html('<br><br>');
                show(s.girlnames, '$girlnames');
                html(' <strong>Kissing skill (+1)</strong> has increased!');
                s.kissingxp += 1;
              }
              text(' ');
            }
            text(' ');
            if (s.willpower >= 1) {
              text(' ');
              if (s.chance >= 1) {
                text(' ');
                t.kiss = true;
                text(' ');
                include('Success');
                html('<br><br>');
                if (s.passmake === true) {
                  text(' ');
                  if (s.descroll === 1) {
                    show(s.girlname, '$girlname');
                    text(' answers back with the same heated passion,');
                    if (s.arousal <= 0) {
                      text('despite her current lack of arousal,');
                    }
                    text(
                      ' moving her trembling lips carefully over yours as you exchange kisses for a couple of minutes.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text('You receive the same passion in return. ');
                    show(s.girlname, '$girlname');
                    text(' allows your tongue to dance inside her mouth, greeting the heated initiative with ');
                    if (s.arousal <= 4) {
                      text('a somewhat surprised');
                    } else {
                      text('an expected');
                    }
                    text(' eagerness.');
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text('The girl greets your initiative with almost the same passion,');
                    if (s.arousal <= 0) {
                      text('despite her current lack of arousal,');
                    }
                    text(' and the two of you spend several minutes kissing each other intensively.');
                  }
                  t.ran = random(1, 5);
                  html('<br><br>');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    if (s.willpower <= 4) {
                      text(' ');
                      if (t.ran === 1) {
                        text('Oh, ');
                        show(s.callname, '$callname');
                        text("… You… Mmh…. Mmh… You're the best. I love you.");
                      }
                      text(' ');
                      if (t.ran === 2) {
                        text('I love you so much, ');
                        show(s.callname, '$callname');
                        text(". You're my everything… Mmh… yes…");
                      }
                      text(' ');
                      if (t.ran === 3) {
                        text("You… Mm… Mmh… You taste so good, Sir. I can't wait for you to cum in my mouth…");
                      }
                      text(' ');
                      if (t.ran === 4) {
                        text(
                          'Mmmh… I love you so much… You taste so good. Mmmh! I want… I want to take your cum in my mouth. ',
                        );
                        if (
                          setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29 &&
                          s.likeoral <= 79 &&
                          s.masterlove <= 69
                        ) {
                          text('(Fake smile)');
                        }
                      }
                      text(' ');
                      if (t.ran === 5) {
                        text('Mmmh… I love your lips, ');
                        show(s.callname, '$callname');
                        text('… I… I love everything about you. Mmm…. You taste so good.');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.willpower >= 5 && s.willpower <= 39) {
                      text(' ');
                      if (s.masterlove >= 25 && s.scarefactor <= 1) {
                        text(' ');
                        if (t.ran === 1) {
                          text('Mmmh… Haha… You taste… So manly… Haha…');
                        }
                        text(' ');
                        if (t.ran === 2) {
                          text(' ');
                          if (s.girlid === 1) {
                            text(
                              'Mmmh… Yes, mmmh… Kiss me, daddy… Hold me… Take your big arm around me and hold me tight.',
                            );
                          } else {
                            text('Mmmh… I love you… Yes… You taste really good (laughter)');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 3) {
                          text(
                            "Mmmh… You really know how to turn a girl on. And you're so big… I love the feeling of you inside me.",
                          );
                        }
                        text(' ');
                        if (t.ran === 4) {
                          if (s.girlid === 1) {
                            text(
                              'Mmm… Yes… I just… Love the feeling of a big man inside my tight, little pussy. Please, daddy, take me… Kiss me… Eat me… Mmmh…',
                            );
                          } else {
                            text("MMmh… You're so big… And taste so good…");
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 5) {
                          text("MMmh… Stop it… You're turning me on, Sir. Haha.");
                        }
                        text(' ');
                      } else {
                        text('  ');
                        if (t.ran === 1) {
                          text('Mmmh… Yes… I hate you… Haha… Mmmh…');
                        }
                        text(' ');
                        if (t.ran === 2) {
                          text(' ');
                          if (s.girlid === 1) {
                            text("Yeah… mmmh… I like this. Please. Can't you always be this kind?");
                          } else {
                            text("Mmmh… I'm still…. Mmh… Yes…. Mmmh… I'm still mad. Just so you know that.");
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 3) {
                          text("Mmmh… Yes… I'm still mad at you… But this is… So good.");
                        }
                        text(' ');
                        if (t.ran === 4) {
                          if (s.girlid === 1) {
                            text(
                              "Please, daddy… Please, be kind to me. I beg you… Mmmh… You can be so gentle sometimes. Ooh… Yes… You're so big. And I'm so very, very small… I just love the feeling of you inside me.",
                            );
                          } else {
                            text("You're sooo fucking big… Too bad you… Mmh…. Yes… I love this… Fuck…");
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 5) {
                          text('Mmmh…. ');
                          show(s.callname, '$callname');
                          text(". Please, can't you always be this kind? OOoh… Yes… Mmmh…");
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.willpower >= 40) {
                      text(' ');
                      if (s.masterlove >= 25 && s.scarefactor <= 1) {
                        text(' ');
                        if (t.ran === 1) {
                          text('Fuck yeah… Mmh… This feels so good…. Fuck my pussy… Yeah…');
                        }
                        text(' ');
                        if (t.ran === 2) {
                          text(' ');
                          if (s.girlid === 1) {
                            text(
                              "Oh… Sir! Haha… You're so big. Mmmh… Yes, that's it. Kiss me daddy… I love feeling your tongue raping my mouth…",
                            );
                          } else {
                            text("Ooh… Yes… Mmmh… I… I'm so horny right now. ");
                            s.arousal += 2;
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 3) {
                          text("Yeah… That's it… Kiss me… Mmmh… More… Yees!");
                        }
                        text(' ');
                        if (t.ran === 4) {
                          if (s.girlid === 1) {
                            text("Daddy… Mmhh… you're so big.  Ooh… yeah, that's it.");
                            if (s.arousal >= 5 && s.masterlove >= 60) {
                              text(' I love feeling your cock inside my tight, teenage pussy… Mmh… Yes!');
                            }
                          } else {
                            text("Oooh… Yeah… MMmh… That's it.");
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 5) {
                          text("MMmh… Come on. Kiss me more. Kiss my body… Yeah, that's it.");
                        }
                        text(' ');
                      } else {
                        text('  ');
                        if (t.ran === 1) {
                          text("Yeah, that's it. Eat me… You should be serving me after all the shit you've done.");
                        }
                        text(' ');
                        if (t.ran === 2) {
                          text(' ');
                          if (s.girlid === 1) {
                            text("Mmmh… Yeah… I like this man. He's so kind… Mmmh… ");
                          } else {
                            text('Fuuuck… I hate you but… This is… So good…');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 3) {
                          text(
                            "Oooh… What's this. Mr. Badguy trying to act good? Mmmh… You gonna treat me better from now on, asshole? MMmh… I hope so.",
                          );
                        }
                        text(' ');
                        if (t.ran === 4) {
                          if (s.girlid === 11) {
                            text("Fuck you…. Mmmh… Damn… You're too hot… Mmmh… I… Hate… you…");
                          } else {
                            text('Mmh… is this your way of saying sorry… Yeah… Mmh…');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 5) {
                          text('I like this… Mmmh… You make me wet, asshole. Hahah…');
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  });
                  text(' ');
                  if (s.scarefactor >= 2) {
                    html('<br><br>');
                    show(s.girlnames, '$girlnames');
                    html(' <strong>Anger (-1)</strong> has decreased!');
                    s.scarefactor -= 1;
                  }
                  text(' ');
                  if (s.skillroll <= 15 && s.kissingxp <= 99) {
                    html('<br><br>');
                    show(s.girlnames, '$girlnames');
                    html(' <strong>Kissing skill (+1)</strong> has increased!');
                    s.kissingxp += 1;
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.descroll === 1) {
                    show(s.girlname, '$girlname');
                    text(
                      ' greets your initiative with lustful eagerness, despite your dominant nature, and allows you to treat her like a submissive slave pet.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text('Your dominant approach is more enticing than scary for ');
                    show(s.girlname, '$girlname');
                    text('. She allows you to dominate her in whatever way you want');
                    if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 24) {
                      text(', at least for now,');
                    }
                    text(' and you can freely ravage her body for the next ten minutes.');
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text('Your dominant approach turns ');
                    show(s.girlname, '$girlname');
                    text(
                      " on and she's bending and writhing her body in a suggestive way as you violate it with your mouth.",
                    );
                  }
                  t.rande = random(1, 2);
                  s.pain += 1;
                  if (t.rande === 1) {
                    if (s.likesadist <= 59) {
                      s.likesadist += 1;
                    }
                  } else {
                    s.arousal += 1;
                  }
                  t.ran = random(1, 5);
                  html('<br><br>');
                  el('strong', {}, () => {
                    show(s.girlname, '$girlname');
                    text(':');
                  });
                  text(' ');
                  el('em', {}, () => {
                    text(' ');
                    if (s.willpower <= 4) {
                      text(' ');
                      if (t.ran === 1) {
                        text('Mmmh… Yes ');
                        show(s.callname, '$callname');
                        text('… Yes… Eat me… Use me…');
                      }
                      text(' ');
                      if (t.ran === 2) {
                        text('mmmh… Ouch… Yeah… Aw… MMmh!');
                      }
                      text(' ');
                      if (t.ran === 3) {
                        text('I love you ');
                        show(s.callname, '$callname');
                        text('. Ouch! Yes… Mmh…');
                      }
                      text(' ');
                      if (t.ran === 4) {
                        text("Ouch… Mmmh! You're the best, ");
                        show(s.callname, '$callname');
                        text('. I… Ooow… I… love you.');
                      }
                      text(' ');
                      if (t.ran === 5) {
                        text('Mmmh… Yes, ');
                        show(s.callname, '$callname');
                        text('. You know how to make me horny…');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.willpower >= 5 && s.willpower <= 39) {
                      text(' ');
                      if (s.masterlove >= 25 && s.scarefactor <= 1) {
                        text(' ');
                        if (t.ran === 1) {
                          text('Ouch…. Aww… yes… Mmm…');
                        }
                        text(' ');
                        if (t.ran === 2) {
                          text(' ');
                          if (s.girlid === 1) {
                            text(
                              "Please daddy, be gentle… Mmh… That's it… I like when you take advantage of me, Mr Rob.… ",
                            );
                            show(s.callname, '$callname');
                            text('… Mmmh!');
                          } else {
                            text('You like the taste of me? You like to… take me like this? Mmmh… Yes!');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 3) {
                          text("Mmpphf! I love it when you're rough like this… Mmmh… ");
                          if (setup.raanaEffectiveCorruptionV16109(t.npc, s.likesadist) <= 29) {
                            text('But not too rough… This is perfect.');
                          }
                        }
                        text(' ');
                        if (t.ran === 4) {
                          if (s.girlid === 1) {
                            text("Mmmh…. Yes daddy… Mmmh… Please be careful… I'm… I'm so small… Mmmh… Yes!");
                          } else {
                            text("Wow… Mmh… You're so… powerful…");
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 5) {
                          text("Oh, you're so powerful, ");
                          show(s.callname, '$callname');
                          text('… I love feeling your power inside me.');
                        }
                        text(' ');
                      } else {
                        text('  ');
                        if (t.ran === 1) {
                          text('Fuck you… Mmmh… Yeees….');
                        }
                        text(' ');
                        if (t.ran === 2) {
                          text(' ');
                          if (s.girlid === 1) {
                            text("You're so… powerful… Mmmh… Please… Don’t… Ouch… Yes… (blushing face)");
                          } else {
                            text('Mmmmh… I hate… you… Mmh, yes…');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 3) {
                          text('Oh, yes… Take me… I still hate… Mmh… Yes… What are you doing to me… mmmh…');
                        }
                        text(' ');
                        if (t.ran === 4) {
                          if (s.girlid === 1) {
                            text("Fuck… Mmh… you're turning me into aslutty bitch… Stop it, please daddy… Mmmh…");
                          } else {
                            text('Fuck… you… Mmmh…');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 5) {
                          text('Mmmh… This is… Mmmh… Stop… Mmm…');
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.willpower >= 40) {
                      text(' ');
                      if (s.masterlove >= 25 && s.scarefactor <= 1) {
                        text(' ');
                        if (t.ran === 1) {
                          text('Mmmh… Yes… I love powerful guys… Come on… Yeah…');
                        }
                        text(' ');
                        if (t.ran === 2) {
                          text(' ');
                          if (s.girlid === 1) {
                            text("Mmmh… You're so powerful, daddy. Please… Mr. Robert… Mmmh… yes…");
                          } else {
                            text('Fuck… Ouch… Yeah… Bite me… take me!');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 3) {
                          text('This feels so… Mmmh… Powerful… Mmmh.. Yes…');
                        }
                        text(' ');
                        if (t.ran === 4) {
                          if (s.girlid === 1) {
                            text("Stop it daddy… You're break…. Mmmh… Yes… Mmmh…");
                          } else {
                            text("You're gonna punish me? Mmh.. Yes? You like this? MMh… You're so big and powerful…");
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 5) {
                          text('Mmmh… Yes… My powerful stallion… Mmmh!');
                        }
                        text(' ');
                      } else {
                        text('  ');
                        if (t.ran === 1) {
                          text(
                            "You're gonna break my fucking neck? Mmmh…. You gonna do that? I…. hate… you…. Mmh… But this feels… So good…",
                          );
                        }
                        text(' ');
                        if (t.ran === 2) {
                          text(' ');
                          if (s.girlid === 1) {
                            text(
                              "Mmmh… Yes… You like treating me like a toy, daddy? Mmmh… Fuck… Please… You're so powerful…",
                            );
                          } else {
                            text("Fuck… I hate you… Mmmh…. But… Mmh… Yes. That's it…");
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 3) {
                          text('Mmmh… Fucking bastard… Mmmh… Yeah…');
                        }
                        text(' ');
                        if (t.ran === 4) {
                          if (s.girlid === 1) {
                            text("You're so cruel, daddy… Mmmh… But… I like when you try to teach me… love… Mmmh…");
                          } else {
                            text("Mmmh… You're still a bastard… Okay? Mmmh… Yees…");
                          }
                          text(' ');
                        }
                        text(' ');
                        if (t.ran === 5) {
                          text(
                            'So powerful… Mmmh… I like this. Even if I don’t like your attitude… Hahah… Ooh… There… Yes…',
                          );
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  });
                  text(' ');
                  s.arousal += 1;
                  text(' ');
                  s.humiliation += 1;
                  text(' ');
                  if (s.likesadist <= 19) {
                    html('<br><br>');
                    show(s.girlnames, '$girlnames');
                    text(' ');
                    el('strong', {}, () => {
                      text('Corruption (+');
                      if (t.rande === 1) {
                        text('2');
                      } else {
                        text('1');
                      }
                      text(')');
                    });
                    text(' has increased!');
                    s.likesadist += 1;
                  }
                  text(' ');
                  if (s.skillroll <= 15 && s.kissingxp <= 99) {
                    html('<br><br>');
                    show(s.girlnames, '$girlnames');
                    html(' <strong>Kissing skill (+1)</strong> has increased!');
                    s.kissingxp += 1;
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.chance <= 0) {
                text(' ');
                if (s.willpower >= 1 && s.willpower <= 19) {
                  text(' ');
                  if (s.descroll === 1) {
                    show(s.girlname, '$girlname');
                    text(
                      " remains docile but has trouble giving back the response that's expected of her. She's holding her mouth slightly open, but you're not able to taste her entirely.",
                    );
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text('Your attempt doesn’t entice ');
                    show(s.girlname, '$girlname');
                    text(' at all and she remains stiff and nervous throughout the two-minute ordeal.');
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    text('You fail in your attempt at spicing things up. ');
                    show(s.girlname, '$girlname');
                    text(
                      " greets your initiative with resentment and awkwardness. But she's too mentally weak to object, and you're free to taste every part of her facial features for the next couple of minutes. It's terribly one-sided, however. ",
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (s.willpower >= 20 && s.willpower <= 39) {
                  text(' ');
                  if (s.descroll === 1) {
                    show(s.girlname, '$girlname');
                    text(' pulls her head away but doesn’t verbally or physically object to your ');
                    if (s.dommake) {
                      text('sadistic');
                    }
                    text(" initiative. You're unable to taste her for longer than a couple of seconds, however.");
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text('Unfortunately, you only get a couple of seconds inside ');
                    show(s.girlnames, '$girlnames');
                    text(
                      ' sweet-tasting mouth before she pulls her head away. She doesn’t like your initiative at all.',
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    show(s.girlname, '$girlname');
                    text(
                      " moves her head away after less than ten seconds. You've managed to turned her off and her arousal has decreased ",
                    );
                    if (s.arousal <= 0) {
                      text('even further');
                    } else {
                      text('by a small amount');
                    }
                    text(' due to your botched attempt.');
                  }
                  text(' ');
                }
                text(' ');
                if (s.willpower >= 40) {
                  text(' ');
                  if (s.descroll === 1) {
                    text('The girl is not interested in joining tongues with you and twitches her head away.');
                    if (s.dommake === true) {
                      text(" She's obviously upset over your dominant approach and glares at you for several seconds.");
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.descroll === 2) {
                    text('Your actions do nothing more than turning ');
                    show(s.girlname, '$girlname');
                    text(
                      " off - she pulls her head away and makes it impossible to even get a second's taste of her mouth.",
                    );
                  }
                  text(' ');
                  if (s.descroll === 3) {
                    show(s.girlname, '$girlname');
                    html(
                      ' doesn’t appreciate your initiative and twists her head away, making it impossible to reach her mouth. <br>' +
                        '<br>',
                    );
                    el('b', {}, () => {
                      show(s.girlname, '$girlname');
                      text(': ');
                    });
                    text(' ');
                    el('em', {}, () => {
                      text(' ');
                      if (s.dommake === true) {
                        text(' ');
                        if (s.descroll2 === 1) {
                          text("What the fuck are you doing? Stop that or you'll be sorry, okay?");
                        }
                        text('  ');
                        if (s.descroll2 === 2) {
                          text("Hey, fucking stop that! Don’t treat me like I'm your fuck-toy, okay?");
                        }
                        text('  ');
                        if (s.descroll2 === 3) {
                          text("What are you up to? That's not my game, okay?");
                        }
                        text('  ');
                      } else {
                        text(' ');
                        if (s.descroll2 === 1) {
                          if (s.masterfilth <= 19) {
                            text("You're too smelly, okay? I don’t want to kiss you.");
                          } else {
                            text('Please, I don’t want your mouth all over me right now, alright?');
                          }
                        }
                        text('  ');
                        if (s.descroll2 === 2) {
                          if (s.masterfilth <= 19) {
                            text('Your breath stinks! Take that pie-hole away from me, please!');
                          } else {
                            text(
                              "No, stop it. I don’t want to kiss you right now, let's just focus on what we were doin', okay?",
                            );
                          }
                        }
                        text('  ');
                        if (s.descroll2 === 3) {
                          text('Hey… Stop it… ');
                        }
                        text('  ');
                      }
                      text(' ');
                    });
                    text(' ');
                  }
                  text(' ');
                  if (s.dommake === true) {
                    s.scarefactor += 1;
                  }
                  text(' ');
                }
                text(' ');
                s.arousal -= 1;
                text(' ');
                s.humiliation += 1;
                text(' ');
                if (s.dommake === true) {
                  s.masterlove -= 1;
                }
                text(' ');
              }
              text('  ');
            }
            text(' ');
            if (s.kisskill <= 119) {
              text(' ');
              if (s.skillroll <= 3 || s.skillroll === 69) {
                html('<br><br>');
                if (s.chance <= 0) {
                  text('Despite your failure to arouse ');
                  show(s.girlname, '$girlname');
                  html(", you've increased your <strong>Kissing skill</strong> by one point!");
                } else {
                  html("You've increased your <strong>Kissing skill</strong> by one point!");
                }
                text(' ');
                s.kisskill += 1;
                text(' ');
              }
              text(' ');
            }
            text('  ');
            delete s.dommake;
            text(' ');
            delete s.passmake;
            text(' ');
          }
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
            if (s.makeoutrounds === 0) {
              text(' ');
              link('Passionately', 'Makeout', () => {
                s.passmake = true;
                s.makeoutrounds += 1;
              });
              text(' ');
              link('Dominant', 'Makeout', () => {
                s.dommake = true;
                s.makeoutrounds += 1;
              });
              text(' ');
            }
            text(' ');
            if (s.makeoutrounds === 1) {
              text(' ');
              link('Continue', 'Makeout', () => {
                s.makeoutrounds += 1;
              });
              text(' ');
            }
            text(' ');
            if (s.makeoutrounds === 2) {
              text(' ');
              if (s.pussynow) {
                link('Resume sex', 'Pussysimulation');
              }
              text(' ');
              if (s.analnow) {
                link('Resume sex', 'Analsimulation', () => {
                  s.comesfromchange = false;
                });
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
          });
          el('div', { class: 'alt3' }, () => {
            include('BondInt');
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
