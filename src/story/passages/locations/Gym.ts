// Migrated from Twine passage "Gym" (tags: gray no-transition nobr).
import {
  audio,
  capture,
  el,
  hovertip,
  html,
  image,
  include,
  link,
  print,
  random,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'Gym', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Gym() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.inside = true;
          if (s.gym1 === undefined) {
            text(' ');
            s.gym1 = 12;
            text(' ');
            s.gym2 = 25;
            text(' ');
          }
          html('<div class="headsign">THE GYMNASIUM</div>');
          if (s.action === 0) {
            text(' ');
            if (s.gympart === undefined) {
              text(' ');
              s.gympart = {
                g1: { name: 'Pussie', age: 18, points: 2, skill: 90, score: 0 },
                g2: { name: 'Moleste', age: 26, points: 5, skill: 97, score: 0 },
                g3: { name: 'Modice', age: 16, points: 5, skill: 77, score: 0 },
                g4: { name: 'Runka', age: 15, points: 6, skill: 87, score: 0 },
                g5: { name: 'Raven', age: 25, points: 12, skill: 112, score: 0 },
                g6: { name: 'Elin', age: 12, points: 1, skill: 90, score: 0 },
                g7: { name: 'Taylor', age: 20, points: 15, skill: 110 },
                g8: { name: 'Franica', age: 18, points: 10, skill: 97, score: 0 },
                g9: { name: 'Erica', age: 16, points: 4, skill: 90, score: 0 },
                g10: { name: 'Donvesa', age: 22, points: 6, skill: 90, score: 0 },
                g11: { name: 'Anna', age: 20, points: 2, skill: 90, score: 0 },
                g12: { name: 'Telegia', age: 20, points: 0, skill: 75, score: 0 },
                g13: { name: 'Mey', age: 22, points: 0, skill: 80, score: 0 },
                g14: { name: 'Moria', age: 19, points: 5, skill: 69, score: 0 },
              };
              text('            ');
            }
            html(
              " You enter the halls of Ikaanos' old gymnasium. This was once a distinguished school for younger pupils, now it's best known of hosting The Great Gymnastics Competition, which brings honor, influence and wealth to the winner - and her manager. <br>" +
                '<br><strong>Days until semi finals:</strong> ',
            );
            if (s.gym1 <= 0 && s.gym2 >= 1) {
              html('<div class="green">Imminent!</div>');
            } else {
              show(s.gym1, '$gym1');
              text('.');
            }
            html('<br><strong>Days until grand finals:</strong> ');
            if (s.gym2 <= 0) {
              html('<div class="green">Imminent!</div>');
            } else {
              show(s.gym2, '$gym2');
              text('.');
            }
            html(
              '<br><br><em>One</em> assigned <strong>female</strong> Follower with<strong> Acrobatics 60+</strong>' +
                ' can participate in the games as long as your Influence is 1,000+. Signing up a participant costs $500. ',
            );
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action >= 2 && s.action <= 10) {
            text('  ');
            for (t.acros of values(s.npc)) {
              text(' ');
              if (s.acronpc === t.acros.actnpc) {
                text(' ');
                t.npc = t.acros;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.npc.prest === undefined) {
              t.npc.prest = 0;
            }
            text('  ');
            if (
              t.npc.girlid === 218 ||
              t.npc.girlid === 1 ||
              t.npc.girlid === 15 ||
              t.npc.girlid === 16 ||
              t.npc.girlid === 41 ||
              t.npc.girlid === 42 ||
              t.npc.girlid === 56 ||
              t.npc.girlid === 18 ||
              t.npc.girlid === 128 ||
              t.npc.girlid === 204
            ) {
              text(' ');
              t.gymgo = true;
              text(' ');
              if (t.npc.girlid === 18 && t.npc.age <= 17) {
                delete t.gymgo;
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.action >= 2 && s.action <= 5) {
            text(' ');
            if (s.adpos === 0) {
              text(' You decide to sign up ');
              show(t.npc.girlname, '_npc.girlname');
              text(' (age ');
              show(t.npc.age, '_npc.age');
              html(') to the semi finals! <br>');
              t.ran = random(1, 5);
              html('<br><br>');
              el('strong', {}, () => {
                show(t.npc.girlname, '_npc.girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.npc.masterlove >= 60) {
                  text(' ');
                  if (t.ran === 1) {
                    text('I will win this! I promise!');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('This will be a piece of cake.');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text('Alright. Bring it on!');
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text("I'm so excited. ");
                    if (t.npc.girlid === 1) {
                      text(
                        "Mr. Robert and I used to watch these competitions when I was younger. I never imagined I'd be participating myself.",
                      );
                    }
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text("I'm sooo ready! This will be fun!");
                  }
                  text(' ');
                } else if (t.npc.willpower <= 4) {
                  text(' ');
                  if (t.ran === 1) {
                    text('I... will do my best, Master (fake smile).');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text("I hope you won't be disappointed, Master.");
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text('Oh, ');
                    show(t.npc.callname, '_npc.callname');
                    text('. Thank you for signing me up. I will not disappoint you (fake smile).');
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text("(Long silence) I hope you won't punish me if I fail, ");
                    show(t.npc.callname, '_npc.callname');
                    text('.');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text('I hope not to fail you, Master.');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.ran === 1) {
                    text("Alright. Let's hope I don't sprain my ankle again.");
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('Looks like tough competition, Sir.');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text('(Nervous sigh) I wonder what the competition is.');
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text('Alright. Wish me luck.');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text("I'm gonna need a lot of luck today.");
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              html(' Other participants: <br><br>');
              el('strong', {}, () => {
                text(' ');
                if (s.weatherroll <= 4) {
                  text(' ');
                  s.gympart.g1.gymhere = 1;
                  text(' ');
                  s.gympart.g2.gymhere = 1;
                  text(' ');
                  s.gympart.g3.gymhere = 1;
                  text(' ');
                  s.gympart.g4.gymhere = 1;
                  text(' ');
                  s.gympart.g5.gymhere = 1;
                  text(' ');
                  s.gympart.g6.gymhere = 1;
                  text(' ');
                  s.gympart.g7.gymhere = 1;
                  text(' ');
                  s.gympart.g8.gymhere = 0;
                  text(' ');
                  s.gympart.g9.gymhere = 0;
                  text(' ');
                  s.gympart.g10.gymhere = 0;
                  text(' ');
                  s.gympart.g11.gymhere = 0;
                  text(' ');
                  s.gympart.g12.gymhere = 0;
                  text(' ');
                  s.gympart.g13.gymhere = 0;
                  text(' ');
                  s.gympart.g14.gymhere = 0;
                  text(' ');
                  for (t.here of values(s.gympart)) {
                    text(' ');
                    if (t.here.gymhere === 1) {
                      el('li', {}, () => {
                        show(t.here.name, '_here.name');
                        text(' (skill: ');
                        show(t.here.skill, '_here.skill');
                        text(')');
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                } else if (s.weatherroll >= 5) {
                  text(' ');
                  s.gympart.g1.gymhere = 0;
                  text(' ');
                  s.gympart.g2.gymhere = 0;
                  text(' ');
                  s.gympart.g3.gymhere = 0;
                  text(' ');
                  s.gympart.g4.gymhere = 0;
                  text(' ');
                  s.gympart.g5.gymhere = 0;
                  text(' ');
                  s.gympart.g6.gymhere = 0;
                  text(' ');
                  s.gympart.g7.gymhere = 0;
                  text(' ');
                  s.gympart.g8.gymhere = 1;
                  text(' ');
                  s.gympart.g9.gymhere = 1;
                  text(' ');
                  s.gympart.g10.gymhere = 1;
                  text(' ');
                  s.gympart.g11.gymhere = 1;
                  text(' ');
                  s.gympart.g12.gymhere = 1;
                  text(' ');
                  s.gympart.g13.gymhere = 1;
                  text(' ');
                  s.gympart.g14.gymhere = 1;
                  text(' ');
                  for (t.here of values(s.gympart)) {
                    text(' ');
                    if (t.here.gymhere === 1) {
                      el('li', {}, () => {
                        show(t.here.name, '_here.name');
                        text(' (skill: ');
                        show(t.here.skill, '_here.skill');
                        text(')');
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
              s.action = 3;
              text(' ');
            }
            text(' ');
            if (s.action === 4) {
              text(' ');
              addhours(1);
              text(' ');
              s.daycount += 10;
              text(' ');
              s.stampoints -= 2;
              text(' ');
              include('DiceRolls');
              text(' ');
              s.chance = t.npc.acro;
              text(' ');
              s.chance += t.npc.dex;
              text(' ');
              s.chance /= 2;
              text(' ');
              s.chance = Math.round(s.chance);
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
              if (t.npc.masterlove >= 60) {
                s.chance += 5;
              }
              text(' ');
              if (t.npc.masterlove >= 90) {
                s.chance += 5;
              }
              text(' ');
              if (t.npc.masterlove >= 110) {
                s.chance += 5;
              }
              text(' ');
              if (t.npc.traitperf >= 90) {
                s.chance += 15;
              }
              text(' ');
              if (t.npc.body <= 2) {
                s.chance += 15;
              }
              text(' ');
              if (t.npc.body <= 2 && t.npc.str >= 65) {
                s.chance += 15;
              }
              text(' ');
              if (t.npc.body >= 4) {
                s.chance -= 15;
              }
              text(' ');
              if (t.npc.girlid === 218) {
                s.chance += 15;
              }
              text(' ');
              if (t.npc.discipline >= 60) {
                s.chance += 10;
              }
              text(' ');
              if (t.npc.discipline >= 80) {
                s.chance += 20;
              }
              text(' ');
              if (t.npc.dancing >= 60) {
                s.chance += 10;
              }
              text(' ');
              if (t.npc.dancing >= 80) {
                s.chance += 20;
              }
              text(' ');
              if (t.npc.wear === 'riding') {
                s.chance += 5;
              }
              text(' ');
              if (t.npc.pregnant >= 100) {
                s.chance -= 20;
              }
              text(' ');
              if (t.npc.pregnant >= 220) {
                s.chance -= 20;
              }
              text(' ');
              if (t.npc.aw >= 60) {
                s.chance -= 10;
              }
              text(' ');
              if (t.npc.aw >= 70) {
                s.chance -= 20;
              }
              text(' ');
              if (t.npc.aw >= 80) {
                s.chance -= 20;
              }
              text(' ');
              if (t.npc.happiness <= 9) {
                s.chance -= 20;
              }
              text(' ');
              if (t.npc.age <= 19) {
                s.chance += 3;
              }
              text(' ');
              if (t.npc.age >= 25) {
                s.chance -= 3;
              }
              text(' ');
              if (t.npc.age >= 30) {
                s.chance -= 6;
              }
              text(' ');
              if (t.npc.age >= 35) {
                s.chance -= 6;
              }
              text(' ');
              if (t.npc.age >= 40) {
                s.chance -= 6;
              }
              text(' ');
              if (t.npc.age >= 45) {
                s.chance -= 6;
              }
              text(' ');
              if (t.npc.maxstamina >= 80) {
                s.chance += 5;
              }
              text(' ');
              if (t.npc.maxstamina >= 100) {
                s.chance += 5;
              }
              text(' ');
              if (t.npc.maxstamina >= 120) {
                s.chance += 15;
              }
              text('  ');
              if (s.days >= 500) {
                s.chance -= 10;
              }
              text(' ');
              if (s.days >= 1500) {
                s.chance -= 10;
              }
              text(' ');
              t.acro = true;
              text(' ');
              if (s.chance >= 1) {
                include('Success');
                html('<br><br>');
              }
              text(' ');
              if (s.chance >= 90) {
                text(' The judges are VERY impressed with ');
                show(t.npc.girlnames, '_npc.girlnames');
                text(
                  " performance. She'll move to the final rounds with a big advantage over her other participants.  ",
                );
              } else if (s.chance >= 70) {
                text(' The judges are impressed with ');
                show(t.npc.girlnames, '_npc.girlnames');
                text(
                  " performance. She'll move to the final rounds with a noticeable advantage over her other participants.  ",
                );
              } else if (s.chance >= 40) {
                text(' ');
                show(t.npc.girlname, '_npc.girlname');
                html(
                  ' performs well. It\'s nothing that "wows" the crowd, but still well enough to give her a slight advantage over the other <em>' +
                    'intermediate</em> participants in the final rounds.  ',
                );
              } else if (s.chance >= 1) {
                text(' ');
                show(t.npc.girlnames, '_npc.girlnames');
                text(
                  " performance is mediocre. She doesn't botch or perform any serious flaws but she's not done anything that'll help her during the final round.  ",
                );
              } else {
                text(' ');
                include('Fail');
                html('<br><br> Unfortunately, ');
                show(t.npc.girlname, '_npc.girlname');
                text(
                  " doesn't impress the judges due to several flaws when performing advanced techniques. She receives a small penalty in the final round. ",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.action === 5) {
              text(' ');
              s.gym1 = 25;
              text(' ');
              s.chance *= 1.5;
              text(' ');
              s.chance = Math.round(s.chance);
              text(' ');
              addhours(1);
              text(' ');
              s.daycount += 10;
              text(' ');
              s.stampoints -= 2;
              text(' ');
              if (s.weatherroll <= 4) {
                text(' ');
                s.gympart.g1.score = s.gympart.g1.skill + random(1, 70);
                text(' ');
                s.gympart.g2.score = s.gympart.g2.skill + random(1, 77);
                text(' ');
                s.gympart.g3.score = s.gympart.g3.skill + random(1, 76);
                text(' ');
                s.gympart.g4.score = s.gympart.g4.skill + random(1, 70);
                text(' ');
                s.gympart.g5.score = s.gympart.g5.skill + random(1, 70);
                text(' ');
                s.gympart.g6.score = s.gympart.g6.skill + random(1, 100);
                text(' ');
                s.gympart.g7.score = s.gympart.g7.skill + random(1, 100);
                text(' ');
              } else {
                text(' ');
                s.gympart.g8.score = s.gympart.g8.skill + random(1, 100);
                text(' ');
                s.gympart.g9.score = s.gympart.g9.skill + random(1, 100);
                text(' ');
                s.gympart.g10.score = s.gympart.g10.skill + random(1, 70);
                text(' ');
                s.gympart.g11.score = s.gympart.g11.skill + random(1, 80);
                text(' ');
                s.gympart.g12.score = s.gympart.g12.skill + random(1, 70);
                text(' ');
                s.gympart.g13.score = s.gympart.g13.skill + random(1, 100);
                text(' ');
                s.gympart.g14.score = s.gympart.g14.skill + random(1, 80);
                text(' ');
              }
              text(' ');
              t.score = 0;
              text(' ');
              t.scoremax = 0;
              text(' ');
              for (t.gym of values(s.gympart)) {
                text(' ');
                t.rand = random(1, 5);
                text(' ');
                if (t.gym.score > t.scoremax && t.gym.gymhere === 1) {
                  t.scoremax = t.gym.score;
                  t.scorename = t.gym.name + ' (Chance: +' + t.scoremax + ')';
                }
                text('  ');
                if (t.rand === 1) {
                  t.gym.skill += 1;
                }
                text(' ');
              }
              text(' After another round of tight, sweaty performances, the judges declare  ');
              if (s.chance >= t.scoremax) {
                el('div', { class: 'green' }, () => {
                  show(t.npc.girlname, '_npc.girlname');
                  text(' (Chance: +');
                  show(s.chance, '$chance');
                  text(')');
                });
              } else {
                el('div', { class: 'red' }, () => {
                  show(t.scorename, '_scorename');
                });
              }
              html(" as the winner of today's semi finals! <br><br>");
              if (s.chance < t.scoremax) {
                el('strong', {}, () => {
                  show(t.npc.girlnames, '_npc.girlnames');
                  text(' final chance score:');
                });
                text(' ');
                if (s.chance >= 0) {
                  text('+');
                }
                show(s.chance, '$chance');
                html('.<br><br>');
              }
              text(' ');
              if (s.chance >= t.scoremax) {
                text(' ');
                t.pay = 12000;
                text(' ');
                if (s.chance >= 100) {
                  t.pay += 2000;
                  t.plus = 1;
                }
                text(' ');
                if (s.chance >= 180) {
                  t.pay += 2000;
                  t.plus = 2;
                }
                html(' Your <strong>Influence (+700)</strong> has increased! <br><br>');
                s.credit += 700;
                s.cash += t.pay;
                show(t.npc.girlnames, '_npc.girlnames');
                html(
                  ' <strong>Happiness (+5)</strong>, <strong>Prestige (+1)</strong> and <strong>WILLPOWER (+1)</strong>' +
                    ' have increased! ',
                );
                t.npc.happiness += 5;
                text(' ');
                t.npc.willpower += 1;
                text(' ');
                t.npc.prest += 1;
                text(' ');
                if (s.effect === true) {
                  text(' ');
                  audio('complete', 'volume', 0.8, 'play');
                  text(' ');
                }
                text(' ');
                s.applaud = true;
                text(' ');
                if (s.chance >= 100 && t.npc.acro <= 119) {
                  html('<br> Her <strong>Acrobatics (+1)</strong> skill has also increased! ');
                  t.npc.acro += 1;
                  text(' ');
                }
                text(' ');
                if (s.chance >= 180 && t.npc.dex <= 119) {
                  html('<br> Her <strong>DEXTERITY (+1)</strong> has also increased! ');
                  t.npc.dex += 1;
                  text(' ');
                }
                el('div', { class: 'storybottom' }, () => {
                  el('center', {}, () => {
                    el('div', { class: 'tex18px' }, () => {
                      html('<strong>PRIZE MONEY</strong><br> $');
                      print(setup.formatNumber(t.pay));
                      if (t.pay >= 1) {
                        hovertip('Excellence bonus!', () => {
                          el('div', { class: 'green' }, () => {
                            if (t.plus === 1) {
                              text('+');
                            } else if (t.plus === 2) {
                              text('++');
                            }
                          });
                        });
                      }
                    });
                  });
                  html('<br><br>');
                });
              } else {
                text(' ');
                show(t.npc.girlname, '_npc.girlname');
                text(' finished in ');
                el('strong', {}, () => {
                  text(' ');
                  if (s.chance >= 140) {
                    text(' 2nd ');
                  } else if (s.chance >= 115) {
                    text(' 3rd ');
                  } else if (s.chance >= 95) {
                    text(' 4th ');
                  } else if (s.chance >= 65) {
                    text(' 5th ');
                  } else if (s.chance >= 45) {
                    text(' 6th ');
                  } else {
                    text(' last ');
                  }
                  text(' place! ');
                });
                html('<br><br>');
                show(t.npc.girlnames, '_npc.girlnames');
                html(' <strong>Happiness (-5)</strong> has decreased! ');
                t.npc.happiness -= 5;
                text(' ');
                if (s.chance >= 1 && t.npc.acro <= 99) {
                  html('<br><br> Her <strong>Acrobatics (+1)</strong> skill has increased! ');
                  t.npc.acro += 1;
                  text(' ');
                }
                html('<br><br>');
                t.ran = random(1, 5);
                el('strong', {}, () => {
                  show(t.npc.girlname, '_npc.girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text(' ');
                  if (t.npc.willpower <= 9) {
                    text(' ');
                    if (t.ran === 1) {
                      text("I'm so, so sorry, ");
                      show(t.npc.callname, '_npc.callname');
                      text('.');
                    }
                    text(' ');
                    if (t.ran === 2) {
                      text("It was impossible to win, Sir. I'm so sorry.");
                    }
                    text(' ');
                    if (t.ran === 3) {
                      text('I have disappointed you. Punish me in anyway you seem fit, ');
                      show(t.npc.callname, '_npc.callname');
                      text('.');
                    }
                    text(' ');
                    if (t.ran === 4) {
                      text("I'm terribly sorry. I'm such a sloppy girl... (sobbing)");
                    }
                    text(' ');
                    if (t.ran === 5) {
                      text('(Sobbing) Am I in trouble now, Master?');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (t.ran === 1) {
                      text('Damn. That girl was too tough to beat.');
                    }
                    text(' ');
                    if (t.ran === 2) {
                      text("I didn't stand a chance. Sorry to disappoint you, ");
                      show(t.npc.callname, '_npc.callname');
                      text('.');
                    }
                    text(' ');
                    if (t.ran === 3) {
                      text("(Nervous eyes) I hope I'm not in trouble now, Sir?");
                    }
                    text(' ');
                    if (t.ran === 4) {
                      text('No luck today. Damn it.');
                    }
                    text(' ');
                    if (t.ran === 5) {
                      text("Someone must've cheated. ");
                      if (t.npc.willpower >= 40) {
                        text("That bitch. I don't trust her at all.");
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
          }
          text('   ');
          if (s.action >= 6 && s.action <= 10) {
            text(' ');
            if (s.adpos === 0) {
              text(' You decide to sign up ');
              show(t.npc.girlname, '_npc.girlname');
              text(' (age ');
              show(t.npc.age, '_npc.age');
              text(') to the grand finals! ');
              t.ran = random(1, 5);
              html('<br><br>');
              el('strong', {}, () => {
                show(t.npc.girlname, '_npc.girlname');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.npc.masterlove >= 60) {
                  text(' ');
                  if (t.ran === 1) {
                    text("Fuck. I'm so nervous. But I will win this! I promise!");
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text('Here we go...');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text("Alright. The finals are here. I'm ready!");
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text("I'm so excited. And nervous. ");
                    if (t.npc.girlid === 1) {
                      text("Promise me we'll take a long walk around Red River after we're done here?");
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text('COME ON! For House ');
                    show(s.pcLastName, '$pcLastName');
                    text('!');
                  }
                  text(' ');
                } else if (t.npc.willpower <= 4) {
                  text(' ');
                  if (t.ran === 1) {
                    text("This is it. I won't let you down, ");
                    show(t.npc.callname, '_npc.callname');
                    text('.');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text("I... I'm so nervous, ");
                    show(t.npc.callname, '_npc.callname');
                    text('.');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text("I hope I'll win this. For you, Master.");
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text('(Shivering voice) Nothing bad will happen if I lose this, right, ');
                    show(t.npc.callname, '_npc.callname');
                    text('?');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text("I... I think I'm ready.");
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (t.ran === 1) {
                    text("Alright. Let's get this over with. Grand finals...");
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text("I'm so ready for this! Let's bring the great throphy home!");
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text("Woho! Let's do this!");
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text("I thought I'd be more nervous. We got this!");
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text("I'm gonna need a lot of luck today.");
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.adpos === 1) {
              html(' Other participants: <br><br>');
              el('strong', {}, () => {
                text(' ');
                s.gympart.g1.gymhere = 1;
                text(' ');
                s.gympart.g2.gymhere = 1;
                text(' ');
                s.gympart.g3.gymhere = 1;
                text(' ');
                s.gympart.g4.gymhere = 1;
                text(' ');
                s.gympart.g5.gymhere = 1;
                text(' ');
                s.gympart.g6.gymhere = 1;
                text(' ');
                s.gympart.g7.gymhere = 1;
                text(' ');
                s.gympart.g8.gymhere = 1;
                text(' ');
                s.gympart.g9.gymhere = 1;
                text(' ');
                s.gympart.g10.gymhere = 1;
                text(' ');
                s.gympart.g11.gymhere = 1;
                text(' ');
                s.gympart.g12.gymhere = 1;
                text(' ');
                s.gympart.g13.gymhere = 1;
                text(' ');
                s.gympart.g14.gymhere = 1;
                text(' ');
                for (t.here of values(s.gympart)) {
                  text(' ');
                  if (t.here.gymhere === 1) {
                    el('li', {}, () => {
                      show(t.here.name, '_here.name');
                      text(' (skill: ');
                      show(t.here.skill, '_here.skill');
                      text(')');
                    });
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
              s.action = 8;
              text(' ');
            }
            text(' ');
            if (s.action === 9) {
              text(' ');
              addhours(1);
              text(' ');
              s.daycount += 10;
              text(' ');
              s.stampoints -= 2;
              text(' ');
              include('DiceRolls');
              text(' ');
              s.chance = t.npc.acro;
              text(' ');
              s.chance += t.npc.dex;
              text(' ');
              s.chance /= 2;
              text(' ');
              s.chance = Math.round(s.chance);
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
              if (t.npc.masterlove >= 60) {
                s.chance += 5;
              }
              text(' ');
              if (t.npc.masterlove >= 90) {
                s.chance += 5;
              }
              text(' ');
              if (t.npc.masterlove >= 110) {
                s.chance += 5;
              }
              text(' ');
              if (t.npc.traitperf >= 90) {
                s.chance += 15;
              }
              text(' ');
              if (t.npc.body <= 2) {
                s.chance += 15;
              }
              text(' ');
              if (t.npc.body <= 2 && t.npc.str >= 65) {
                s.chance += 15;
              }
              text(' ');
              if (t.npc.body >= 4) {
                s.chance -= 15;
              }
              text(' ');
              if (t.npc.girlid === 218) {
                s.chance += 15;
              }
              text(' ');
              if (t.npc.discipline >= 60) {
                s.chance += 10;
              }
              text(' ');
              if (t.npc.discipline >= 80) {
                s.chance += 20;
              }
              text(' ');
              if (t.npc.dancing >= 60) {
                s.chance += 10;
              }
              text(' ');
              if (t.npc.dancing >= 80) {
                s.chance += 20;
              }
              text(' ');
              if (t.npc.wear === 'riding') {
                s.chance += 5;
              }
              text(' ');
              if (t.npc.aw >= 60) {
                s.chance -= 10;
              }
              text(' ');
              if (t.npc.aw >= 70) {
                s.chance -= 20;
              }
              text(' ');
              if (t.npc.aw >= 80) {
                s.chance -= 20;
              }
              text(' ');
              if (t.npc.happiness <= 9) {
                s.chance -= 20;
              }
              text(' ');
              if (t.npc.age <= 19) {
                s.chance += 3;
              }
              text(' ');
              if (t.npc.age >= 25) {
                s.chance -= 3;
              }
              text(' ');
              if (t.npc.age >= 30) {
                s.chance -= 6;
              }
              text(' ');
              if (t.npc.age >= 35) {
                s.chance -= 6;
              }
              text(' ');
              if (t.npc.age >= 40) {
                s.chance -= 6;
              }
              text(' ');
              if (t.npc.age >= 45) {
                s.chance -= 6;
              }
              text(' ');
              if (t.npc.maxstamina >= 80) {
                s.chance += 5;
              }
              text(' ');
              if (t.npc.maxstamina >= 100) {
                s.chance += 5;
              }
              text(' ');
              if (t.npc.maxstamina >= 120) {
                s.chance += 15;
              }
              text(' ');
              if (t.npc.pregnant >= 100) {
                s.chance -= 20;
              }
              text(' ');
              if (t.npc.pregnant >= 220) {
                s.chance -= 20;
              }
              text('  ');
              if (s.days >= 500) {
                s.chance -= 10;
              }
              text(' ');
              if (s.days >= 1500) {
                s.chance -= 10;
              }
              text(' ');
              t.acro = true;
              text(' ');
              if (s.chance >= 1) {
                include('Success');
                html('<br><br>');
              }
              text(' ');
              if (s.chance >= 90) {
                text(' The finale judges are thoroughly impressed with ');
                show(t.npc.girlnames, '_npc.girlnames');
                text(
                  " performance. She'll move to the final rounds with a big advantage over her other participants.  ",
                );
              } else if (s.chance >= 70) {
                text(' The judges are relatively impressed with ');
                show(t.npc.girlnames, '_npc.girlnames');
                text(
                  " performance. She'll move to the final rounds with a noticeable advantage over her other participants.  ",
                );
              } else if (s.chance >= 40) {
                text(' ');
                show(t.npc.girlname, '_npc.girlname');
                html(
                  ' performs well. It\'s nothing that "wows" the crowd, but still well enough to give her a slight advantage over the other <em>' +
                    'intermediate</em> participants in the final rounds.  ',
                );
              } else if (s.chance >= 1) {
                text(' ');
                show(t.npc.girlnames, '_npc.girlnames');
                text(
                  " performance is mediocre to poor. She doesn't botch or perform any serious flaws but she's not done anything that'll help her during the final round.  ",
                );
              } else {
                text(' ');
                include('Fail');
                html('<br><br> Unfortunately, ');
                show(t.npc.girlname, '_npc.girlname');
                text(
                  " doesn't impress the judges due to several flaws when performing advanced techniques. She receives a small penalty in the final round. ",
                );
              }
              text(' ');
            }
            text(' ');
            if (s.action === 10) {
              text(' ');
              s.gym2 = 50;
              text(' ');
              s.chance *= 1.5;
              text(' ');
              s.chance = Math.round(s.chance);
              text(' ');
              addhours(1);
              text(' ');
              s.daycount += 10;
              text(' ');
              s.stampoints -= 3;
              text(' ');
              s.gympart.g1.score = s.gympart.g1.skill + random(1, 100);
              text(' ');
              s.gympart.g2.score = s.gympart.g2.skill + random(1, 77);
              text(' ');
              s.gympart.g3.score = s.gympart.g3.skill + random(1, 86);
              text(' ');
              s.gympart.g4.score = s.gympart.g4.skill + random(1, 70);
              text(' ');
              s.gympart.g5.score = s.gympart.g5.skill + random(1, 80);
              text(' ');
              s.gympart.g6.score = s.gympart.g6.skill + random(1, 100);
              text(' ');
              s.gympart.g7.score = s.gympart.g7.skill + random(1, 100);
              text(' ');
              s.gympart.g8.score = s.gympart.g8.skill + random(1, 100);
              text(' ');
              s.gympart.g9.score = s.gympart.g9.skill + random(1, 100);
              text(' ');
              s.gympart.g10.score = s.gympart.g10.skill + random(1, 90);
              text(' ');
              s.gympart.g11.score = s.gympart.g11.skill + random(1, 90);
              text(' ');
              s.gympart.g12.score = s.gympart.g12.skill + random(1, 90);
              text(' ');
              s.gympart.g13.score = s.gympart.g13.skill + random(1, 105);
              text(' ');
              s.gympart.g14.score = s.gympart.g14.skill + random(1, 80);
              text(' ');
              t.score = 0;
              text(' ');
              t.scoremax = 0;
              text(' ');
              for (t.gym of values(s.gympart)) {
                text(' ');
                t.rand = random(1, 5);
                text(' ');
                if (t.gym.score > t.scoremax && t.gym.gymhere === 1) {
                  t.scoremax = t.gym.score;
                  t.scorename = t.gym.name + ' (Chance: +' + t.scoremax + ')';
                }
                text('  ');
                if (t.rand === 1) {
                  t.gym.skill += 1;
                }
                text(' ');
              }
              text(' After another round of extremely well-rehearsed performances, the judges declare  ');
              if (s.chance >= t.scoremax) {
                el('div', { class: 'green' }, () => {
                  show(t.npc.girlname, '_npc.girlname');
                  text(' (Chance: +');
                  show(s.chance, '$chance');
                  text(')');
                });
              } else {
                el('div', { class: 'red' }, () => {
                  show(t.scorename, '_scorename');
                });
              }
              html(" as the winner of Crow's End's grand Gymnastics finals! <br><br>");
              if (s.chance < t.scoremax) {
                el('strong', {}, () => {
                  show(t.npc.girlnames, '_npc.girlnames');
                  text(' final chance score:');
                });
                text(' ');
                if (s.chance >= 0) {
                  text('+');
                }
                show(s.chance, '$chance');
                html('.<br><br>');
              }
              text(' ');
              if (s.chance >= t.scoremax) {
                text(' ');
                t.pay = 25000;
                text(' ');
                if (s.chance >= 100) {
                  t.pay += 5000;
                  t.plus = 1;
                }
                text(' ');
                if (s.chance >= 180) {
                  t.pay += 5000;
                  t.plus = 2;
                }
                html(' Your <strong>Influence (+2,000)</strong> has increased! <br><br>');
                s.credit += 2000;
                s.cash += t.pay;
                show(t.npc.girlnames, '_npc.girlnames');
                html(
                  ' <strong>Happiness (+8)</strong>, <strong>Prestige (+4)</strong> and <strong>WILLPOWER (+5)</strong>' +
                    ' have increased! ',
                );
                t.npc.happiness += 8;
                text(' ');
                t.npc.willpower += 5;
                text(' ');
                t.npc.prest += 4;
                text(' ');
                if (s.effect === true) {
                  text(' ');
                  audio('complete', 'volume', 0.8, 'play');
                  text(' ');
                }
                text(' ');
                s.applaud = true;
                text(' ');
                if (s.chance >= 100 && t.npc.acro <= 119) {
                  html('<br> Her <strong>Acrobatics skill (+1)</strong> has also increased! ');
                  t.npc.acro += 1;
                  text(' ');
                }
                text(' ');
                if (s.chance >= 150 && t.npc.acro >= 120 && t.npc.acro <= 129) {
                  html('<br> Her <strong>Acrobatics skill (+1)</strong> has also increased! ');
                  t.npc.acro += 1;
                  text(' ');
                }
                text(' ');
                if (s.chance >= 100 && t.npc.dancing <= 119) {
                  html('<br> Her <strong>Dancing skill (+1)</strong> has also increased! ');
                  t.npc.dancing += 1;
                  text(' ');
                }
                text(' ');
                if (s.chance >= 180 && t.npc.dex <= 118) {
                  html('<br> Her <strong>DEXTERITY (+2)</strong> has also increased! ');
                  t.npc.dex += 2;
                  text(' ');
                }
                text(' ');
                if (t.npc.traitperf <= 99) {
                  html('<br> Her <strong>Perfectionist trait value (+2)</strong> has also increased! ');
                  t.npc.traitperf += 2;
                  text(' ');
                }
                el('div', { class: 'storybottom' }, () => {
                  el('center', {}, () => {
                    el('div', { class: 'tex18px' }, () => {
                      html('<strong>PRIZE MONEY</strong><br> $');
                      print(setup.formatNumber(t.pay));
                      if (t.pay >= 1) {
                        hovertip('Excellence bonus!', () => {
                          el('div', { class: 'green' }, () => {
                            if (t.plus === 1) {
                              text('+');
                            } else if (t.plus === 2) {
                              text('++');
                            }
                          });
                        });
                      }
                    });
                  });
                  html('<br><br>');
                });
              } else {
                text(' ');
                show(t.npc.girlname, '_npc.girlname');
                text(' finished in ');
                el('strong', {}, () => {
                  text(' ');
                  if (s.chance >= 150) {
                    text(' 2nd ');
                  } else if (s.chance >= 135) {
                    text(' 3rd ');
                  } else if (s.chance >= 120) {
                    text(' 4th ');
                  } else if (s.chance >= 110) {
                    text(' 5th ');
                  } else if (s.chance >= 85) {
                    text(' 6th ');
                  } else if (s.chance >= 70) {
                    text(' 7th ');
                  } else if (s.chance >= 60) {
                    text(' 8th ');
                  } else if (s.chance >= 50) {
                    text(' 9th ');
                  } else if (s.chance >= 40) {
                    text(' 10th ');
                  } else if (s.chance >= 20) {
                    text(' 11th ');
                  } else {
                    text(' last ');
                  }
                  text(' place! ');
                });
                html('<br><br>');
                show(t.npc.girlnames, '_npc.girlnames');
                html(' <strong>Happiness (-10)</strong> and <strong>WILLPOWER (-2)</strong> have decreased! ');
                t.npc.happiness -= 10;
                text(' ');
                t.npc.willpower -= 2;
                text(' ');
                if (t.npc.acro <= 99) {
                  html('<br><br> Her <strong>Acrobatics (+1)</strong> skill has increased! ');
                  t.npc.acro += 1;
                  text(' ');
                }
                html('<br><br>');
                t.ran = random(1, 5);
                el('strong', {}, () => {
                  show(t.npc.girlname, '_npc.girlname');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text(' ');
                  if (t.npc.willpower <= 9) {
                    text(' ');
                    if (t.ran === 1) {
                      text("I'm so, so sorry, ");
                      show(t.npc.callname, '_npc.callname');
                      text('.');
                    }
                    text(' ');
                    if (t.ran === 2) {
                      text("It was impossible to win, Sir. I'm so sorry.");
                    }
                    text(' ');
                    if (t.ran === 3) {
                      text('I have disappointed you. Punish me in anyway you seem fit, ');
                      show(t.npc.callname, '_npc.callname');
                      text('.');
                    }
                    text(' ');
                    if (t.ran === 4) {
                      text("I'm terribly sorry. I'm such a sloppy girl... (sobbing)");
                    }
                    text(' ');
                    if (t.ran === 5) {
                      text('(Sobbing) Am I in trouble now, Master?');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (t.ran === 1) {
                      text('Damn. That girl was too tough to beat.');
                    }
                    text(' ');
                    if (t.ran === 2) {
                      text("I didn't stand a chance. Sorry to disappoint you, ");
                      show(t.npc.callname, '_npc.callname');
                      text('.');
                    }
                    text(' ');
                    if (t.ran === 3) {
                      text("(Nervous eyes) I hope I'm not in trouble now, Sir?");
                    }
                    text(' ');
                    if (t.ran === 4) {
                      text('No luck today. Damn it.');
                    }
                    text(' ');
                    if (t.ran === 5) {
                      text("Someone must've cheated. ");
                      if (t.npc.willpower >= 40) {
                        text("That bitch. I don't trust her at all.");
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
          }
        });
        el('div', { class: 'pic' }, () => {
          if (s.scoreview === true) {
            text(' ');
            t.combatants = Object.keys(s.gympart);
            text(' ');
            t.combatants.sort((a, b) => s.gympart[b].points - s.gympart[a].points);
            text(' ');
            delete s.scoreview;
            text(' ');
          } else {
            text(' ');
            if (s.action <= 2) {
              text(' ');
              image(s.imgpath + 'Interiors/gym.jpg');
              text(' ');
            } else if (s.action >= 6 && s.action <= 7) {
              text(' ');
              image(s.imgpath + 'Interiors/gym2.jpg');
              text(' ');
            } else {
              text('  ');
              if (t.gymgo === true) {
                text(' ');
                if (t.npc.girlid >= 100) {
                  text(' ');
                  if (s.state === 0) {
                    text(' ');
                    t.img = 'C:/Telsior/Pics/AvRan/Av' + t.npc.girlid + '/';
                    text(' ');
                  } else {
                    text(' ');
                    t.img = 'Pics/AvRan/Av' + t.npc.girlid + '/';
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.state === 0) {
                    text(' ');
                    t.img = 'C:/Telsior/Pics/Av' + t.npc.girlid + '/';
                    text(' ');
                  } else {
                    text(' ');
                    t.img = 'Pics/Av' + t.npc.girlid + '/';
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                image(setup.raanaLaraAvAPicV1690(t.img, 'gym.jpg', t.npc));
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Interiors/gym.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (s.action === 1) {
              text(' ');
              if (s.gym1 <= 0 && s.gym2 >= 1) {
                text(' ');
                for (t.acros of values(s.npc)) {
                  text(' ');
                  if (
                    t.acros.dayblock === 999 &&
                    t.acros.acro >= 60 &&
                    s.cash >= 500 &&
                    s.credit >= 1000 &&
                    t.acros.sex === 0
                  ) {
                    text(' ');
                    capture(['acros.actnpc'], () => {
                      link(
                        () => show('Assign ' + t.acros.girlname, '"Assign " +_acros.girlname'),
                        'Gym',
                        () => {
                          s.action = 2;
                          s.acronpc = t.acros.actnpc;
                          s.adpos = 0;
                          s.adpos2 = 0;
                          s.cash -= 500;
                        },
                      );
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (s.gym2 <= 0) {
                text(' ');
                for (t.acros of values(s.npc)) {
                  text(' ');
                  if (
                    t.acros.dayblock === 999 &&
                    t.acros.acro >= 60 &&
                    s.cash >= 500 &&
                    s.credit >= 1000 &&
                    t.acros.sex === 0
                  ) {
                    text(' ');
                    capture(['acros.actnpc'], () => {
                      link(
                        () => show('Assign ' + t.acros.girlname, '"Assign " +_acros.girlname'),
                        'Gym',
                        () => {
                          s.action = 6;
                          s.acronpc = t.acros.actnpc;
                          s.adpos = 0;
                          s.adpos2 = 0;
                          s.cash -= 500;
                        },
                      );
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text('   ');
            if (s.action === 2) {
              text(' ');
              link('Continue', 'Gym', () => {
                s.adpos += 1;
              });
              text(' ');
            }
            text(' ');
            if (s.action === 3) {
              html('<p class="usedpass">continue</p>');
              link('Start', 'Gym', () => {
                s.action = 4;
                s.adpos = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.action === 4) {
              text(' ');
              link('Conclude', 'Gym', () => {
                s.action = 5;
              });
              text(' ');
            }
            text('  ');
            if (s.action === 6) {
              text(' ');
              link('Continue', 'Gym', () => {
                s.adpos += 1;
              });
              text(' ');
            }
            text(' ');
            if (s.action === 8) {
              html('<p class="usedpass">continue</p>');
              link('Start', 'Gym', () => {
                s.action = 9;
                s.adpos = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.action === 9) {
              text(' ');
              link('Conclude', 'Gym', () => {
                s.action = 10;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.action === 1 || s.action === 5 || s.action === 10) {
              text('  ');
              link('Exit', 'Crows');
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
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
