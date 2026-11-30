// Migrated from Twine passage "Arena" (tags: gray no-transition nobr).
import {
  action,
  audio,
  el,
  goto,
  html,
  image,
  imageLink,
  include,
  link,
  print,
  random,
  replace,
  s,
  setup,
  show,
  t,
  text,
  textbox,
} from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'Arena', tags: ['gray', 'no-transition', 'nobr'] };

export default function p_Arena() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          if (s.managearslave === true) {
            text(' ');
            t.isinarena = true;
            text(' ');
            include('IniTop');
            text('  ');
            if (t.npc.girlid === 50 || t.npc.girlid === 215 || t.npc.girlid === 205) {
              text(' ');
              t.fightpics = true;
              text(' ');
            }
            text(' ');
            if (t.npc.tempstamina <= 0) {
              t.npc.tempstamina = 2;
            }
            text(' ');
          }
          text(' \t');
          if (s.dmname === '') {
            s.dmname = 'REDHAVEN ORIGINALS';
          }
          text(' ');
          include('GirlCheck');
          text(' ');
          s.wopos = 86;
          text(' ');
          s.inside = true;
          text(' ');
          s.noshow = true;
          text(' ');
          include('Checker');
          text(' ');
          include('WeatherTimeEffect');
          text(' ');
          if (s.arenatravel === 1) {
            text(' ');
            addmins(18);
            text(' ');
            s.daycount += 3;
            text(' ');
            s.arenatravel = 2;
            text(' ');
          }
          el('div', { class: 'headsign' }, () => {
            if (s.action1 === true) {
              text(' MY RATING ');
            } else {
              text(' CRYSTAL HILLS ARENA ');
            }
          });
          if (s.action === 0) {
            html(
              ' Leaning on a hundred year old tradition to satiate the nobility of Crystal Hills, The Arena offers daily spectacular games to its spectators. <br>' +
                '<br>' +
                ' A seasoned warrior with enough Influence can also fight single combatants or participate in lethal death matches against another crew. ',
            );
            if (s.ver >= 10830 && s.sawarena === undefined) {
              html(
                '<br><br><div class="blink_me"> <center><strong>' +
                  'The Arena added to "Jobs &amp; Titles" (NPC Menu)!</strong></center> </div>',
              );
              s.sawarena = 1;
              s.missiontake = true;
            }
            text(' ');
            s.descroll = random(1, 5);
            text(' ');
            s.descroll2 = random(1, 5);
            text(' ');
            s.descroll3 = random(1, 5);
            text(' ');
            s.descroll4 = random(1, 5);
            text(' ');
            s.descroll5 = random(14, 24);
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.signingmc === 1) {
            html(
              ' <em>' +
                ' Signing up as a combatant at the Arena will give you an active Arena Score and make you eligible for fighting in death matches and as a single combatant. </em>' +
                '<br><br>',
            );
            el('center', {}, () => {
              el('strong', {}, () => {
                text(' ');
                if (s.ranged >= 40 || s.melee >= 40) {
                  html(
                    ' You meet the minimum requirements for applying at the arena! <br><br>' +
                      ' Do you want to continue? This cannot be undone. ',
                  );
                  s.signingmc = 2;
                  text(' ');
                } else {
                  html(
                    " You don't meet the minimum requirements for fighting at the arena!<br><br>" +
                      ' Your Ranged Combat Skill or Melee Combat Skill needs to be 40 or higher. ',
                  );
                }
                text(' ');
              });
            });
          }
          text(' ');
          if (s.signingmc === 3) {
            html("<center><strong>You're now assigned as a combatant at CRYSTAL HILLS ARENA!</strong></center>");
            s.arenafights = 0;
            s.complete = true;
            s.applaud = true;
            s.arenascore = 1;
            s.dmname = 'REDHAVEN ORIGINALS';
          }
          text(' ');
          if (s.action1 === true) {
            el('center', {}, () => {
              t.credi = 0;
              text(' 1. ');
              if (s.arenascore >= 100) {
                html('<strong>CHAMPION OF EMERALD CITY</strong>');
                t.rank = 'CHAMPION OF EMERALD CITY';
                t.credi = 20;
              } else {
                text('CHAMPION OF EMERALD CITY');
              }
              html('<br> 2. ');
              if (s.arenascore >= 50 && s.arenascore <= 99) {
                html('<strong>Immortal</strong>');
                t.rank = 'Immortal';
                t.credi = 14;
              } else {
                text('Immortal');
              }
              html('<br> 3. ');
              if (s.arenascore >= 30 && s.arenascore <= 49) {
                html('<strong>Centurion</strong>');
                t.rank = 'Centurion';
                t.credi = 6;
              } else {
                text('Centurion');
              }
              html('<br> 4. ');
              if (s.arenascore >= 20 && s.arenascore <= 29) {
                html('<strong>Herald</strong>');
                t.rank = 'Herald';
                t.credi = 2;
              } else {
                text('Herald');
              }
              html('<br> 5. ');
              if (s.arenascore >= 16 && s.arenascore <= 19) {
                html('<strong>Veteran</strong>');
                t.rank = 'Veteran';
              } else {
                text('Veteran');
              }
              html('<br> 6. ');
              if (s.arenascore >= 10 && s.arenascore <= 15) {
                html('<strong>Warrior</strong>');
                t.rank = 'Warrior';
              } else {
                text('Warrior');
              }
              html('<br> 7. ');
              if (s.arenascore >= 5 && s.arenascore <= 9) {
                html('<strong>Brawler</strong>');
                t.rank = 'Brawler';
              } else {
                text('Brawler');
              }
              html('<br> 8. ');
              if (s.arenascore >= 2 && s.arenascore <= 4) {
                html('<strong>Initiate</strong>');
                t.rank = 'Initiate';
              } else {
                text('Initiate');
              }
              html('<br> 9. ');
              if (s.arenascore <= 1) {
                html('<strong>Unproven</strong>');
                t.rank = 'Unproven';
              } else {
                text('Unproven');
              }
              html('<br><br><br><strong>Team name:</strong> ');
              show(s.dmname, '$dmname');
              html('<br><strong>Current rank:</strong> ');
              show(t.rank, '_rank');
              html('<br><strong>Influence bonus:</strong> +');
              show(t.credi, '_credi');
              html('/day<br><strong>Arena score:</strong> ');
              show(s.arenascore, '$arenascore');
              text('/100 ');
            });
          }
          text(' ');
          if (s.action2 === true) {
            t.nogo = true;
            el('center', {}, () => {
              html('<strong>NEW NAME</strong><br>');
              textbox('$dmname', '');
              html('<br><br>');
              el('div', { class: 'ulvendor' }, () => {
                action('Continue', () => {
                  text(' \t');
                  s.dmname = s.dmname.trim();
                  text(' \t');
                  if (s.dmname === '') {
                    text(' \t\t');
                    replace('#input-error', () => {
                      html('<center>Please enter at least one character.</center>');
                    });
                    text(' \t');
                  } else {
                    text(' \t\t');
                    goto('Arena');
                    text(' \t\t\t\t');
                    s.action2 = false;
                    text(' \t\t\t\t');
                    s.action1 = true;
                    text(' \t');
                  }
                  text(' ');
                });
              });
              html('<span id="input-error"></span>');
            });
          }
          text(' ');
          if (s.managemcarena === true && s.action3 !== true && s.action1 !== true && s.action2 !== true) {
            text(' ');
            if (s.fightend === undefined) {
              html(
                '<center> <strong> This is where you apply to deathmatches and view your current rank. <br><br>' +
                  'All assigned followers will accompany you into combat! </strong> </center>',
              );
            }
            text(' ');
            if (s.fightend === 0) {
              if (s.savedesc3 !== undefined) {
                s.descroll3 = s.savedesc3;
                delete s.savedesc3;
              }
              html(
                '<center> <div class="red">YOU HAVE BEEN DEFEATED!</div> </center><br> A group of <em>' +
                  'Body Runners</em>' +
                  ' pull you back into the undercroft of the arena, where you spend an hour in a primitive bed, disgraced and severely injured. ',
              );
              include('CheckOut');
              text(' ');
              addhours(1);
              text(' ');
              s.daycount += 10;
              text(' ');
              if (s.combat >= 200 && s.combat <= 210) {
                s.notier2 = true;
              }
              text(' ');
              if (s.combat >= 211 && s.combat <= 220) {
                s.notier1 = true;
              }
              text(' ');
              if (s.combat >= 230) {
                s.descroll3 += 1;
                s.descroll4 += 1;
                if (s.descroll3 >= 6) {
                  s.descroll3 = 1;
                }
                if (s.descroll4 >= 6) {
                  s.descroll4 = 1;
                }
              }
              text(' ');
              delete s.fightend;
              text(' ');
            }
            text(' ');
            if (s.fightend === 1) {
              if (s.savedesc3 !== undefined) {
                s.descroll3 = s.savedesc3;
                delete s.savedesc3;
              }
              t.ran = random(1, 5);
              if (s.combat >= 200 && s.combat <= 210) {
                s.ar_tier2 += 1;
                s.arenascore += 1;
                t.inf = 50;
              }
              if (s.combat >= 211 && s.combat <= 220) {
                s.ar_tier1 += 1;
                t.inf = 30;
                if (t.ran <= 4) {
                  s.arenascore += 1;
                }
              }
              if (s.combat >= 230) {
                text(' ');
                s.descroll3 += 1;
                text(' ');
                s.descroll4 += 1;
                text(' ');
                if (s.descroll3 >= 6) {
                  s.descroll3 = 1;
                }
                text(' ');
                if (s.descroll4 >= 6) {
                  s.descroll4 = 1;
                }
                text(' ');
                t.inf = 10;
                text(' ');
                if (t.ran <= 2 && s.arenascore <= 95) {
                  s.arenascore += 1;
                }
                text(' ');
              }
              if (s.combat === 200) {
                t.inf += 50;
                s.arenascore += 1;
              }
              if (s.combat === 201) {
                t.inf += 100;
                s.arenascore += 2;
              }
              if (s.combat === 208) {
                t.inf += 600;
                if (s.arenascore <= 99) {
                  s.arenascore = 100;
                } else {
                  s.arenascore += 5;
                }
                s.winpic = true;
                s.complete = true;
              }
              if (s.combat === 218) {
                t.inf += 200;
                s.arenascore += 1;
              }
              html('<center> <div class="green blink_me">VICTORY!</div> </center><br>');
              include('CheckOut');
              text(' ');
              if (s.combat === 208) {
                html(
                  '<center> <strong>CONGRATULATIONS!<br> You are the new Champion of Emerald City! </strong> </center>' +
                    '<br><br>',
                );
                if (t.aydenhere === true) {
                  html(' <strong>Ayden:</strong> ');
                  el('em', {}, () => {
                    text('Fuck yeah! We did it, ');
                    show(s.pcFirstName, '$pcFirstName');
                    text(". We're the new kings of Ikaanos!");
                  });
                  html('<br><br>');
                }
                text(' ');
                if (s.effect === true) {
                  text(' ');
                  audio('complete', 'volume', 0.8, 'play');
                  text(' ');
                }
                text(' ');
              } else {
                text(
                  " You're congratulated by one of the arena caretakers, who also provides you with the prize money. ",
                );
              }
              html('<br>');
              el('center', {}, () => {
                el('div', { class: 'green' }, () => {
                  show(s.ar_reward, '$ar_reward');
                  text(' dollars added to inventory!');
                });
                html('<br><br> Your <strong>Influence</strong> has increased (+');
                show(t.inf, '_inf');
                text(')! ');
              });
              html('<br>');
              s.complete = true;
              s.cash += s.ar_reward;
              s.credit += t.inf;
              addmins(30);
              text(' ');
              s.daycount += 5;
              text(' ');
              delete s.fightend;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action3 === true) {
            text(' ');
            el('strong', {}, () => {
              el('center', {}, () => {
                html(" You're able to participate in two fights per day.<br><br>");
                if (s.arenafights <= 1) {
                  text(' ');
                  show(s.crewword, '$crewword');
                  text(' have ');
                  if (s.arenafights === 1) {
                    text('one remaining slot');
                  } else {
                    text('two remaining slots');
                  }
                  text('!');
                } else {
                  text("You've used all your available slots. Welcome back tomorrow.");
                }
              });
              t.delmech = 1;
              include('DelMech');
              html(
                '<br>' +
                  ' Arena deathmatches are lethal! You and your followers will suffer the same penalties as you would from an ordinary fight outside the arena. ',
              );
            });
            html('<br><br><br>');
            if (s.arenafights <= 1) {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'vendorleft' }, () => {
                  el('div', { class: 'written tex18px bold' }, () => {
                    el('center', {}, () => {
                      show(s.ar_tier2, '$ar_tier2');
                      text('/9');
                    });
                  });
                  html('<div class="tex3px"><br></div>');
                  if (s.event !== 1 && s.notier2 !== true && s.ar_tier2 <= 8) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('High tier', 'Arena', () => {
                        s.event = 1;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">High tier</p>');
                  }
                  html('<br>');
                  if (s.event !== 3) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Random', 'Arena', () => {
                        s.event = 3;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">Random</p>');
                  }
                });
                el('div', { class: 'vendorleft' }, () => {
                  el('div', { class: 'written tex18px bold' }, () => {
                    el('center', {}, () => {
                      show(s.ar_tier1, '$ar_tier1');
                      text('/9');
                    });
                  });
                  html('<div class="tex3px"><br></div>');
                  if (s.event !== 2 && s.notier1 !== true && s.ar_tier1 <= 8) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Medium tier', 'Arena', () => {
                        s.event = 2;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">Medium tier</p>');
                  }
                  html('<br>');
                  if (s.event !== 4) {
                    el('div', { class: 'ulvendor' }, () => {
                      link('Random (easy)', 'Arena', () => {
                        s.event = 4;
                      });
                    });
                  } else {
                    html('<p class="ulvendoriown">Random (easy)</p>');
                  }
                });
              });
            }
            text(' ');
          }
          text('  ');
          if (s.talk2 === true) {
            text(' ');
            t.arenasay = true;
            text(' ');
            t.blockall = true;
            text(' ');
            include('SlaveSay');
            text(' ');
          }
          text(' ');
          if (s.slavefighting === true) {
            text(' ');
            t.slavefight = true;
            text(' ');
            t.side = 1;
            text(' ');
            include('ArenaFight');
            text(' ');
          }
          text(' ');
          if (s.talk3 === true) {
            text(' ');
            t.nogo = true;
            text(' ');
            include('ArenaSex');
            text(' ');
          }
          text(' ');
          if (s.talk1 === true) {
            text(' ');
            t.arenaenc = true;
            text(' ');
            include('SlaveSay');
            text(' ');
          }
          text(' ');
          if (s.action4 === true && t.blockall !== true) {
            html(
              ' You find your champion in one of the private Gladiatrix chambers underneath the northern part of Crystal Hills Arena.  <br>' +
                '<br>',
            );
            if (s.justfight === 0) {
              text(' The critically injured girl looks both distressed and disappointed over her recent loss. ');
            }
            text(' ');
            if (s.justfight === 1) {
              text(' The juices of victory is still flowing in ');
              show(t.npc.girlnames, '_npc.girlnames');
              html(' veins, and she looks at you with an unusual confidence. <br><br>');
            }
            text(' ');
            if (s.justfight !== 0) {
              text(' ');
              if (t.npc.health >= 25) {
                text('The girl has a couple of bruises but looks to be in a normal physical state.');
              }
              text(' ');
              if (t.npc.health >= 15 && t.npc.health <= 24) {
                text("The girl has sustained a couple of nasty wounds, but she's not critically injured.");
              }
              text(' ');
              if (t.npc.health <= 14 && s.justfight !== 0) {
                text('The girl is injuried! Her wounds severely affect her success chances during arena fights.');
              }
              text(' ');
            }
            html('<br><br>');
            if (s.measure === 1) {
              text(' ');
              t.showw = '_npc.aw kg';
              text(' ');
            } else {
              text(' ');
              t.showlbs1 = t.npc.aw;
              text(' ');
              t.showlbs2 = t.showlbs1 *= 2.2;
              text(' ');
              t.showw = t.showlbs2;
              text(' ');
            }
            text(' She weighs ');
            if (s.measure === 2) {
              print(t.showw.toFixed(0));
              text(' lbs');
            } else {
              show(t.showw, '_showw');
            }
            text('. ');
            if (s.ver >= 10830) {
              text(' ');
            } else {
              el('div', { class: 'storycenterbox' }, () => {
                html('<center><strong>HEALTH</strong></center>');
                if (s.ownstimb >= 1 && t.npc.health <= t.ar_toughvalue) {
                  el('div', { class: 'lighthover scale70' }, () => {
                    imageLink(s.imgpath + 'Butt/troopbutt3.png', 'Arena', () => {
                      s.ownstimb -= 1;
                      t.npc.health += 20;
                      s.stimmed = true;
                      s.action4 = true;
                    });
                  });
                } else {
                  el('div', { class: 'opac scale70' }, () => {
                    image(s.imgpath + 'Butt/troopbutt3.png');
                  });
                }
              });
            }
            el('div', { class: 'storybottom' }, () => {
              el('center', {}, () => {
                html('<strong>OVERALL STATISTICS</strong><br><strong>Won fights:</strong> ');
                show(s.slwon, '$slwon');
                html('<br><strong>Lost fights:</strong> ');
                show(s.sllost, '$sllost');
              });
            });
            s.action4 = false;
          }
        });
        el('div', { class: 'pic' }, () => {
          if (t.isinarena === true) {
            text(' ');
            t.liking = 0;
            text(' ');
            if (t.npc.discipline >= 60) {
              t.liking += 1;
            }
            text(' ');
            if (t.npc.happiness || t.npc.masterlove >= 70) {
              t.liking += 2;
            }
            text(' ');
            if (t.npc.happiness <= 29) {
              t.liking -= 1;
            }
            text(' ');
            if (t.npc.ranged <= 29) {
              t.liking -= 1;
            }
            text(' ');
            if (t.npc.melee <= 29) {
              t.liking -= 1;
            }
            text(' ');
            if (t.npc.health <= 29) {
              t.liking -= 1;
            }
            text(' ');
            if (t.npc.girlid === 2) {
              t.liking += 1;
            }
            text(' ');
            if (t.npc.girlid === 1) {
              t.liking -= 1;
            }
            text(' ');
            if (t.npc.str <= 34) {
              t.liking -= 1;
            }
            text(' ');
            if (t.npc.ranged >= 80) {
              t.liking += 1;
            }
            text(' ');
            if (t.npc.melee >= 69) {
              t.liking += 1;
            }
            text(' ');
            if (t.npc.melee >= 80) {
              t.liking += 1;
            }
            text(' ');
            if (s.justfight === 1) {
              t.liking += 1;
            }
            text(' ');
            if (t.liking <= -2) {
              t.arimg = 1;
            } else {
              t.arimg = 2;
            }
            text(' ');
            if (s.state === 0) {
              text(' ');
              if (t.npc.girlid === 1) {
                t.img = 'C:/Telsior/Pics/Av1/';
              }
              text(' ');
              if (t.npc.girlid === 2) {
                t.img = 'C:/Telsior/Pics/Av2/';
              }
              text(' ');
              if (t.npc.girlid === 3) {
                t.img = 'C:/Telsior/Pics/Av3/';
              }
              text(' ');
              if (t.npc.girlid === 4) {
                t.img = 'C:/Telsior/Pics/Av4/';
              }
              text(' ');
              if (t.npc.girlid === 5) {
                t.img = 'C:/Telsior/Pics/Av5/';
              }
              text(' ');
              if (t.npc.girlid === 6) {
                t.img = 'C:/Telsior/Pics/Av6/';
              }
              text(' ');
              if (t.npc.girlid === 7) {
                t.img = 'C:/Telsior/Pics/Av7/';
              }
              text(' ');
              if (t.npc.girlid === 8) {
                t.img = 'C:/Telsior/Pics/Av8/';
              }
              text(' ');
              if (t.npc.girlid === 9) {
                t.img = 'C:/Telsior/Pics/Av9/';
              }
              text(' ');
              if (t.npc.girlid === 10) {
                t.img = 'C:/Telsior/Pics/Av10/';
              }
              text(' ');
              if (t.npc.girlid === 11) {
                t.img = 'C:/Telsior/Pics/Av11/';
              }
              text(' ');
              if (t.npc.girlid === 12) {
                t.img = 'C:/Telsior/Pics/Av12/';
              }
              text(' ');
              if (t.npc.girlid === 13) {
                t.img = 'C:/Telsior/Pics/Av13/';
              }
              text(' ');
              if (t.npc.girlid === 14) {
                t.img = 'C:/Telsior/Pics/Av14/';
              }
              text(' ');
              if (t.npc.girlid === 15) {
                t.img = 'C:/Telsior/Pics/Av15/';
              }
              text(' ');
              if (t.npc.girlid === 16) {
                t.img = 'C:/Telsior/Pics/Av16/';
              }
              text(' ');
              if (t.npc.girlid === 17) {
                t.img = 'C:/Telsior/Pics/Av17/';
              }
              text(' ');
              if (t.npc.girlid >= 18) {
                t.img = 'C:/Telsior/Pics/AvGen/';
              }
              text(' ');
            } else {
              text(' ');
              if (t.npc.girlid === 1) {
                t.img = 'Pics/Av1/';
              }
              text(' ');
              if (t.npc.girlid === 2) {
                t.img = 'Pics/Av2/';
              }
              text(' ');
              if (t.npc.girlid === 3) {
                t.img = 'Pics/Av3/';
              }
              text(' ');
              if (t.npc.girlid === 4) {
                t.img = 'Pics/Av4/';
              }
              text(' ');
              if (t.npc.girlid === 5) {
                t.img = 'Pics/Av5/';
              }
              text(' ');
              if (t.npc.girlid === 6) {
                t.img = 'Pics/Av6/';
              }
              text(' ');
              if (t.npc.girlid === 7) {
                t.img = 'Pics/Av7/';
              }
              text(' ');
              if (t.npc.girlid === 8) {
                t.img = 'Pics/Av8/';
              }
              text(' ');
              if (t.npc.girlid === 9) {
                t.img = 'Pics/Av9/';
              }
              text(' ');
              if (t.npc.girlid === 10) {
                t.img = 'Pics/Av10/';
              }
              text(' ');
              if (t.npc.girlid === 11) {
                t.img = 'Pics/Av11/';
              }
              text(' ');
              if (t.npc.girlid === 12) {
                t.img = 'Pics/Av12/';
              }
              text(' ');
              if (t.npc.girlid === 13) {
                t.img = 'Pics/Av13/';
              }
              text(' ');
              if (t.npc.girlid === 14) {
                t.img = 'Pics/Av14/';
              }
              text(' ');
              if (t.npc.girlid === 15) {
                t.img = 'Pics/Av15/';
              }
              text(' ');
              if (t.npc.girlid === 16) {
                t.img = 'Pics/Av16/';
              }
              text(' ');
              if (t.npc.girlid === 17) {
                t.img = 'Pics/Av17/';
              }
              text(' ');
              if (t.npc.girlid >= 18) {
                t.img = 'Pics/AvGen/';
              }
              text(' ');
            }
            text(' ');
            if (s.videos >= 1) {
              text(' ');
              if (s.state === 0) {
                text(' ');
                t.imgvid = 'C:/Telsior/Mods/Videos/';
                text(' ');
              } else {
                text(' ');
                t.imgvid = 'Mods/Videos/';
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.slavefighting === true || t.showafterpic === true) {
              text(' ');
              if (t.npc.girlid <= 99) {
                text(' ');
                if (s.state === 0) {
                  text(' ');
                  if (s.sandman >= 1) {
                    text(' ');
                    t.img = 'C:/Telsior/Mods/Sandman/Pics/';
                    text(' ');
                  } else {
                    text(' ');
                    t.img = 'C:/Telsior/Pics/';
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.sandman >= 1) {
                    text(' ');
                    t.img = 'Mods/Sandman/Pics/';
                    text(' ');
                  } else {
                    text(' ');
                    t.img = 'Pics/';
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (t.npc.girlid >= 100) {
                text(' ');
                if (s.state === 0) {
                  text(' ');
                  t.img = 'C:/Telsior/Pics/AvRan/';
                  text(' ');
                } else {
                  text(' ');
                  t.img = 'Pics/AvRan/';
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (
                t.npc.girlid <= 22 ||
                t.npc.girlid === 28 ||
                t.npc.girlid === 36 ||
                t.npc.girlid === 207 ||
                t.npc.girlid === 32 ||
                t.npc.girlid === 42 ||
                t.npc.girlid === 128 ||
                t.npc.girlid === 202 ||
                t.npc.girlid === 206 ||
                t.npc.girlid === 209 ||
                t.npc.girlid === 213 ||
                t.npc.girlid === 40 ||
                t.fightpics === true
              ) {
                text(' ');
                t.picok = true;
                text(' ');
              }
              text(' ');
              if (t.npc.girlid === 18 && s.npc.av18.age <= 17) {
                t.picok = false;
              }
              text(' ');
            }
            text(' ');
            if (s.slavefighting === true) {
              text(' ');
              if (s.slaveround !== 1 && s.slaveround !== 2) {
                text(' ');
                t.side = 2;
                text(' ');
                include('ArenaFight');
                text(' ');
              }
              text(' ');
              if (s.slaveround === 1) {
                text(' ');
                if (t.picok === true) {
                  text(' ');
                  image(
                    setup.raanaInheritedGraphicV16171(t.img + 'Av' + t.npc.girlid + '/arenafight.jpg', t.npc, false),
                  );
                  text(' ');
                } else {
                  text(' ');
                  if (s.videos === 1) {
                    text(' ');
                    if (s.weatherroll <= 5) {
                      text(' ');
                      image(t.imgvid + 'arena2.gif');
                      text(' ');
                    } else {
                      text(' ');
                      image(t.imgvid + 'arena1.gif');
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    image(setup.raanaInheritedGraphicV16171(s.imgpath + 'AvGen/arenafight.jpg', t.npc, true));
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.slaveround === 2 || t.showafterpic === true) {
                text(' ');
                if (t.picok === true) {
                  text(' ');
                  if (s.chance >= 1) {
                    text(' ');
                    image(
                      setup.raanaInheritedGraphicV16171(t.img + 'Av' + t.npc.girlid + '/arenavic.jpg', t.npc, false),
                    );
                    text(' ');
                  } else {
                    text(' ');
                    image(
                      setup.raanaInheritedGraphicV16171(t.img + 'Av' + t.npc.girlid + '/arenadef.jpg', t.npc, false),
                    );
                    text(' ');
                  }
                  text(' ');
                } else {
                  text(' ');
                  image(setup.raanaInheritedGraphicV16171(s.imgpath + 'AvGen/arenafight.jpg', t.npc, true));
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.showfinal === true) {
              text(' ');
              if (t.npc.girlid === 11888) {
                text(' ');
                if (s.chance >= 1) {
                  text(' ');
                  image(s.imgpath + 'Av11/arenavic.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'Av11/arenafight.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.inspectarena === true) {
              html('<br>');
              el('div', { class: 'padd80left' }, () => {
                include('ArenaValues');
              });
            } else {
              text(' ');
              if (s.slavefighting !== true && t.showafterpic !== true) {
                text(' ');
                if (t.npc.girlid <= 99) {
                  text(' ');
                  if (s.state === 0) {
                    text(' ');
                    if (s.sandman >= 1) {
                      text(' ');
                      t.img = 'C:/Telsior/Mods/Sandman/Pics/Av' + t.npc.girlid + '/';
                      text(' ');
                    } else {
                      text(' ');
                      t.img = 'C:/Telsior/Pics/Av' + t.npc.girlid + '/';
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    if (s.sandman >= 1) {
                      text(' ');
                      t.img = 'Mods/Sandman/Pics/Av' + t.npc.girlid + '/';
                      text(' ');
                    } else {
                      text(' ');
                      t.img = 'Pics/Av' + t.npc.girlid + '/';
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (t.arimg === 1 || t.arimg === 2) {
                text(' ');
                if (s.talk3 !== true && s.slavefighting !== true && s.talk2 === true) {
                  text(' ');
                  if (t.arimg === 1) {
                    text(' ');
                    image(t.img + 'arenabad.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (t.arimg === 2) {
                    text(' ');
                    image(t.img + 'arenaok.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.talk3 === true) {
              text(' ');
              if (s.arsexround <= 1) {
                text(' ');
                if (t.arimg === 1) {
                  text(' ');
                  image(t.img + 'arenabad.jpg');
                  text(' ');
                }
                text(' ');
                if (t.arimg === 2) {
                  text(' ');
                  image(t.img + 'arenaok.jpg');
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                image(t.img + 'arenasex.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (t.showafterpic === true) {
              text(' ');
              if (t.picok === true) {
                text(' ');
                if (s.chance >= 1) {
                  text(' ');
                  image(setup.raanaInheritedGraphicV16171(t.img + 'Av' + t.npc.girlid + '/arenavic.jpg', t.npc, false));
                  text(' ');
                } else {
                  text(' ');
                  image(setup.raanaInheritedGraphicV16171(t.img + 'Av' + t.npc.girlid + '/arenadef.jpg', t.npc, false));
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                image(setup.raanaInheritedGraphicV16171(s.imgpath + 'AvGen/arenafight.jpg', t.npc, true));
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (
            s.slavefighting !== true &&
            s.talk3 !== true &&
            s.talk2 !== true &&
            s.inspectarena !== true &&
            s.talk1 !== true &&
            s.event <= 0
          ) {
            text(' ');
            if (t.showfinal !== true) {
              text(' ');
              if (s.winpic !== true) {
                text(' ');
                if (s.daycount >= 190 || s.daycount <= 40) {
                  text(' ');
                  image(s.imgpath + 'Exterior/arena.jpg');
                  text(' ');
                } else {
                  text(' ');
                  image(s.imgpath + 'Exterior/arenaday.jpg');
                  text(' ');
                }
                text(' ');
              } else {
                text(' ');
                image(s.imgpath + 'Exterior/arenachamp.jpg');
                text(' ');
                delete s.winpic;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.talk1 === true) {
            text(' ');
            if (t.arimg === 1) {
              text(' ');
              image(t.img + 'arenabad.jpg');
              text(' ');
            }
            text(' ');
            if (t.arimg === 2) {
              text(' ');
              image(t.img + 'arenaok.jpg');
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.event >= 1 && t.incombat !== true) {
            text(' ');
            include('ArenaBattle');
            text(' ');
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (
              s.managemcarena !== true &&
              s.arenascore >= 1 &&
              s.signingslave === undefined &&
              s.managearslave !== true
            ) {
              text(' ');
              link('Manage', 'Arena', () => {
                s.managemcarena = true;
              });
              text(' ');
            }
            text(' ');
            if (
              s.arenascore === undefined &&
              s.signingmc !== 1 &&
              s.signingmc !== 2 &&
              s.signingslave === undefined &&
              s.managearslave !== true
            ) {
              text(' ');
              link('Sign up (player)', 'Arena', () => {
                s.signingmc = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.signingmc === 2) {
              text(' ');
              link('Continue', 'Arena', () => {
                s.signingmc = 3;
              });
              text(' ');
            }
            text(' ');
            if (s.managemcarena === true && s.signingslave === undefined) {
              text(' ');
              if (s.action3 !== true && s.action2 !== true) {
                link('Arrange fight', 'Arena', () => {
                  s.action3 = true;
                });
              } else {
                html('<p class="usedpass">Arrange fight</p>');
              }
              text(' ');
              if (s.action1 !== true && s.action2 !== true) {
                link('View my rating', 'Arena', () => {
                  s.action1 = true;
                  s.action3 = false;
                });
              } else {
                html('<p class="usedpass">View my rating</p>');
              }
              text(' ');
              if (s.action1 === true && s.action2 !== true) {
                text(' ');
                link('Change team name', 'Arena', () => {
                  s.action2 = true;
                });
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (
              s.avatarunc !== true &&
              s.arenaplace !== 1 &&
              s.signingslave === undefined &&
              s.managemcarena !== true &&
              s.avatars >= 1 &&
              s.dayblock !== 999 &&
              s.cash >= 95 &&
              s.ver < 10830
            ) {
              text(' ');
              link(
                () => show('sign up ' + s.girlname, '"sign up " + ($girlname)'),
                'Arena',
                () => {
                  s.signingslave = 1;
                },
              );
              text(' ');
            }
            text(' ');
            if (s.signingslave === 2) {
              text(' ');
              if (s.arenaplace !== 1 && s.avatars >= 1 && s.dayblock === 0 && s.bondage <= 0) {
                link(
                  () => show('Place ' + s.girlname, '"Place " + $girlname'),
                  'Arena',
                  () => {
                    s.inarena = 1;
                    s.signingslave = 3;
                    s.cash -= 95;
                  },
                );
              }
              text(' ');
              link('Cancel', 'Arena');
              text(' ');
            }
            text(' ');
            if (s.talkars === true) {
              text(' ');
              if (s.talk2b !== true) {
                link('Are you okay?', 'Arena', () => {
                  s.talk2 = true;
                  s.talk2b = true;
                });
              } else {
                html('<p class="usedpass">Are you okay?</p>');
              }
              text(' ');
              if (t.npc.encour !== true) {
                link('Encourage', 'Arena', () => {
                  s.talk1 = true;
                  t.npc.encour = true;
                });
              } else {
                html('<p class="usedpass">Encourage</p>');
              }
              text(' ');
            }
            text(' ');
            if (
              s.arenaplace === 1 &&
              s.managearslave === true &&
              s.slavefighting !== true &&
              s.talk3 !== true &&
              s.talkars !== true
            ) {
              text(' ');
              if (s.talkars !== true) {
                text(' ');
                link('Talk', 'Arena', () => {
                  s.talkars = true;
                });
                text(' ');
              }
              text(' ');
              if (
                s.talk3 !== true &&
                s.hascummed !== true &&
                s.refuse !== true &&
                t.blocksex2 !== true &&
                t.blocksex !== true
              ) {
                link('Request sex', 'Arena', () => {
                  s.talk3 = true;
                  s.arsexround = 0;
                });
              } else {
                html('<p class="usedpass">Request sex</p>');
              }
              text(' ');
              if (s.slavefighting !== true && s.slavefought === undefined) {
                link('Arrange fight', 'Arena', () => {
                  s.slavefighting = true;
                  s.slaveround = 0;
                });
              }
              text(' ');
              if (s.slavefought >= 1) {
                html('<p class="usedpass">Arrange fight</p>');
              }
              text(' ');
              if (s.ver >= 10830) {
                text(' ');
              } else {
                text(' ');
                if (s.arenaplace === 1 && s.inspectarena !== true) {
                  link(
                    () => show('Inspect ' + s.ar_girlname, '"Inspect " + $ar_girlname'),
                    'Arena',
                    () => {
                      s.inspectarena = true;
                      s.viewst = 1;
                    },
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.inspectarena === true) {
                el('p', { class: 'usedpass' }, () => {
                  text('Inspect ');
                  show(s.ar_girlname, '$ar_girlname');
                });
              }
              text(' ');
              if (s.ver < 10830) {
                text(' ');
                if (s.invhold >= 0) {
                  text(' ');
                  if (s.arenaplace === 1 && t.okadd === true) {
                    link(
                      () => show('Return ' + s.ar_girlname, '"Return " + $ar_girlname'),
                      'Arena',
                      () => {
                        s.inarena = 2;
                        s.managearslave = false;
                      },
                    );
                  }
                  text(' ');
                  if (s.arenaplace === 1 && s.avatars >= 2 && s.dayblock === 0) {
                    link('Swap active slave', 'Arena', () => {
                      s.arenaswap = true;
                    });
                  }
                  text(' ');
                } else {
                  text(' ');
                  if (s.arenaplace === 1 && s.avatars <= 1) {
                    link(
                      () => show('Return ' + s.ar_girlname, '"Return " + $ar_girlname'),
                      'Arena',
                      () => {
                        s.inarena = 2;
                        s.managearslave = false;
                      },
                    );
                  }
                  text(' ');
                  if (s.arenaplace === 1 && s.avatars >= 2 && s.dayblock === 0) {
                    link('Swap active slave', 'Arena', () => {
                      s.arenaswap = true;
                    });
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.managearslave !== true && s.arenaplace === 1 && s.managemcarena !== true && s.ver < 10830) {
              text(' ');
              link('Manage slave', 'Arena', () => {
                s.managearslave = true;
                s.action4 = true;
              });
              text(' ');
            }
            text(' ');
            if (s.slaveround === 1 && s.introd === true) {
              text(' ');
              link('Start!', 'Arena', () => {
                s.introd = false;
              });
              text(' ');
            }
            text(' ');
            if (s.slaveround === 1 && s.introd !== true) {
              text(' ');
              link('Continue', 'Arena', () => {
                s.slaveround = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.talk3 === true) {
              text(' ');
              if (s.arsexround === 0) {
                text(' ');
                link('Casual', 'Arena', () => {
                  s.normsuggest = true;
                  s.arsexround = 1;
                });
                text(' ');
                link('Dominant', 'Arena', () => {
                  s.domsuggest = true;
                  s.arsexround = 1;
                });
                text(' ');
              }
              text(' ');
              if (s.arsexround === 1) {
                text(' ');
                if (s.refuse !== true) {
                  text(' ');
                  link('Continue', 'Arena', () => {
                    s.arsexround = 2;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('Cancel', 'Arena', () => {
                    s.talk3 = false;
                    s.arsexround = 0;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.arsexround === 2) {
                text(' ');
                link('CUM over face!', 'Arena', () => {
                  s.arsexround = 3;
                  s.facecum = true;
                });
                text(' ');
                link('CUM!', 'Arena', () => {
                  s.arsexround = 3;
                });
                text(' ');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (s.talk3 !== true && s.talkars !== true) {
              text(' ');
              if (s.managearslave !== true && s.managemcarena !== true) {
                text(' ');
                link('Leave', 'Crystal');
                text(' ');
              } else {
                text(' ');
                if (s.slaveround <= 0 || (s.slaveround === undefined && s.action2 !== true)) {
                  text(' ');
                  if (s.ver >= 10830 && s.managearslave === true) {
                    text(' ');
                    link('Back', 'Interact', () => {
                      s.managearslave = false;
                      s.slavefighting = false;
                      s.arsexround = 0;
                      s.managemcarena = false;
                      s.action3 = false;
                      s.event = 0;
                      s.domsuggest = false;
                      s.normsuggest = false;
                      s.nodel = 1;
                      s.newimp = true;
                    });
                    text(' ');
                  } else {
                    text(' ');
                    link('Back', 'Arena', () => {
                      s.managearslave = false;
                      s.slavefighting = false;
                      s.arsexround = 0;
                      s.managemcarena = false;
                      s.action3 = false;
                      s.event = 0;
                      s.domsuggest = false;
                      s.normsuggest = false;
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
            if (s.talk3 === true) {
              text(' ');
              if (s.arsexround !== 1 && s.arsexround !== 2) {
                link('Back', 'Arena', () => {
                  s.talk3 = false;
                  s.arsexround = 0;
                });
              }
              text(' ');
            }
            text(' ');
            if (
              s.talk3 !== true &&
              s.talk2 !== true &&
              s.slavefighting !== true &&
              s.managearslave !== true &&
              s.managemcarena !== true &&
              s.action3 !== true &&
              s.event === 0 &&
              s.ver < 10830
            ) {
              text(' ');
              link('manage troop', 'Followers', () => {
                s.comesfromarena2 = true;
              });
              text(' ');
            }
            text(' ');
            if (s.talkars === true) {
              text(' ');
              link('Back', 'Arena', () => {
                s.talkars = false;
              });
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
  if (s.refuse === true || s.arsexround === 3) {
    delete s.talk3;
  }
  delete s.talk1;
  s.talk2 = false;
  s.action1 = false;
  delete s.signingmc;
  delete s.signingslave;
  delete s.inarena;
  delete s.inspectarena;
  delete s.infl;
}
