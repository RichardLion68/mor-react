// Migrated from Twine passage "Home" (tags: gray nobr).
import {
  action,
  either,
  el,
  goto,
  hovertip,
  html,
  image,
  imageLink,
  include,
  link,
  popup,
  random,
  s,
  show,
  t,
  text,
  values,
} from '../../api';
import { addhours, addmins } from '../../widgets';
import { daysLeftOf, openOps, unreadCount } from '../../lib/spy-reports';
import { arc as spyderArc, trapStatus } from '../../lib/spy-spyder';

export const meta = { name: 'Home', tags: ['gray', 'nobr'] };

export default function p_Home() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'storynoscroll' }, () => {
          if (s.state === 0) {
            s.imgpath = 'C:/Telsior/Pics/';
          }
          delete s.dids;
          if (s.startcheck === undefined) {
            text(' ');
            include('FirstChecker');
            text(' ');
            s.startcheck = true;
            text(' ');
          }
          text('  ');
          include('GenBusy');
          text(' ');
          include('HealthCalc');
          text(' ');
          include('HouseIni');
          text(' ');
          include('GuardPool');
          text(' ');
          delete s.ticket;
          text(' ');
          delete s.kidarray;
          text(' ');
          s.firstsay = true;
          text(' ');
          delete s.activeslot;
          text(' ');
          delete s.cprem;
          text(' ');
          delete s.cprem2;
          text(' ');
          delete s.uncheck;
          text(' ');
          if (s.respro === 3) {
            text(' ');
            delete s.respro;
            text(' ');
            delete s.respro2;
            text(' ');
          }
          text(' ');
          if (s.state === 0) {
            s.upact = 99;
          }
          text(' ');
          delete s.traits;
          text(' ');
          delete s.nicsu;
          text(' ');
          delete s.nicsu2;
          text(' ');
          delete s.strippedsl;
          text(' ');
          delete s.inauto;
          text(' ');
          delete s.buyeth;
          text(' ');
          delete s.slesc;
          text(' ');
          delete s.deathevent;
          text(' ');
          delete s.checkingstats;
          text(' ');
          delete s.comesfromyard;
          text(' ');
          delete s.enhanced;
          text(' ');
          delete s.saying;
          text(' ');
          delete s.wasino;
          text(' ');
          delete s.cs1_combatprow;
          text(' ');
          delete s.cs2_combatprow;
          text(' ');
          delete s.cs3_combatprow;
          text(' ');
          delete s.cs4_combatprow;
          text(' ');
          delete s.showstudy;
          text(' ');
          delete s.showteach;
          text(' ');
          delete s.fcevent;
          text('   ');
          s.ranan = either(0, 1, 4, 6, 11, 12, 13, 16, 17, 20, 27, 30, 42, 55);
          text(' ');
          if (s.quest_dengi === 4) {
            s.checkdengihome = true;
          }
          text(' ');
          delete s.event0done;
          text(' ');
          delete s.event0bdone;
          text(' ');
          delete s.event1done;
          text(' ');
          delete s.event1bdone;
          text(' ');
          delete s.event2done;
          text(' ');
          delete s.event2bdone;
          text(' ');
          delete s.event3done;
          text(' ');
          delete s.event3bdone;
          text(' ');
          delete s.event4done;
          text(' ');
          delete s.event4bdone;
          text(' ');
          delete s.event5done;
          text(' ');
          delete s.event5bdone;
          text(' ');
          delete s.event66done;
          text(' ');
          delete s.event66bdone;
          text(' ');
          delete s.npc2;
          text(' ');
          if (s.nathen !== true) {
            text(' ');
            delete s.npc_am;
            text(' ');
            delete s.npc_pm;
            text(' ');
          }
          text(' ');
          s.tryingplug = 0;
          text(' ');
          delete s.say0;
          text(' ');
          delete s.say1;
          text(' ');
          delete s.say2;
          text(' ');
          delete s.say3;
          text(' ');
          delete s.say4;
          text(' ');
          delete s.say5;
          text(' ');
          delete s.say6;
          text(' ');
          delete s.say66;
          text(' ');
          delete s.abortedspank;
          text(' ');
          delete s.serfsay;
          text(' ');
          delete s.pname;
          text(' ');
          delete s.pnames;
          text(' ');
          delete s.checkbusy;
          text(' ');
          delete s.bondrounds2;
          text(' ');
          delete s.noloop;
          text(' ');
          delete s.wasinw;
          text(' ');
          delete s.refuse;
          text(' ');
          delete s.arenatravel;
          text(' ');
          if (s.battleship === 1) {
            s.battleship = 2;
          }
          text(' ');
          if (s.repairfester < 0) {
            s.repairfester = 0;
          }
          text(' ');
          s.pic = 0;
          text(' ');
          if (s.longtravel === true) {
            text(' ');
            addmins(6);
            text(' ');
            s.daycount += 1;
            text(' ');
            delete s.longtravel;
            text(' ');
          }
          text(' ');
          if (s.addtime === true) {
            text(' ');
            s.daycount += 10;
            text(' ');
            addhours(1);
            text(' ');
            s.girlroll = random(1, 5);
            text(' ');
            s.girlroll2 = random(1, 4);
            text(' ');
            delete s.addtime;
            text(' ');
          }
          text(' ');
          if (s.state === 1) {
            s.imgpath = 'Pics/';
          }
          text(' ');
          include('InHold');
          text(' ');
          include('Checker');
          text(' ');
          include('ResetAllValues');
          text(' ');
          include('TellCrew');
          text(' ');
          if (s.quest_bro === undefined) {
            s.quest_bro = 0;
          }
          text(' ');
          if (s.oldone4 === 16) {
            s.wolfletter2 = true;
          }
          text(' ');
          s.hchore = random(1, 4);
          text(' ');
          s.girlroll3 = random(1, 4);
          text(' ');
          s.girlrollhp = random(1, 5);
          text(' ');
          if (s.girlroll3 === 1 && s.endevent === 0) {
            text(' ');
            s.girlroll = random(1, 5);
            text(' ');
            s.girlroll2 = random(1, 4);
            text(' ');
          }
          text('  ');
          if (s.mcpower <= 150) {
            s.masteradmin = s.mcpower;
          } else {
            s.masteradmin = 150;
          }
          text(' ');
          s.masteradmin += s.masterint;
          text(' ');
          s.masteradmin += s.aca;
          text(' ');
          s.masteradmin += s.tech;
          text(' ');
          s.masteradmin -= 10;
          text(' ');
          s.masteradmin /= 4;
          text(' ');
          s.masteradmin = Math.round(s.masteradmin);
          text('   ');
          if (s.wopos === 3) {
            text(' ');
            addmins(6);
            text(' ');
            s.daycount += 1;
            text(' ');
          }
          text(' ');
          if (s.wopos >= 10 && s.wopos <= 59) {
            text(' ');
            addmins(30);
            text(' ');
            s.daycount += 5;
            text(' ');
          }
          text('  ');
          if (s.wopos === 92 || s.wopos === 94) {
            text(' ');
            addmins(30);
            text(' ');
            s.daycount += 5;
            text(' ');
            t.blocktime = true;
            text(' ');
          }
          text(' ');
          if (s.wopos >= 60 && s.wopos !== 99 && s.wopos !== 86 && s.wopos !== 89 && t.blocktime !== true) {
            text(' ');
            addhours(1);
            text(' ');
            s.daycount += 10;
            text(' ');
            if (s.wopos === 75) {
              text(' ');
              addmins(18);
              text(' ');
              s.daycount += 3;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.wopos === 80) {
            text(' ');
            addmins(60);
            text(' ');
            s.daycount += 10;
            text(' ');
          }
          text('  ');
          if (s.wopos === 29 || s.wopos >= 100) {
            text(' ');
            s.break = true;
            text(' ');
            s.music = 1;
            text(' ');
          }
          text(' ');
          s.intalk = false;
          text(' ');
          s.inside = true;
          text(' ');
          s.noshow = false;
          text(' ');
          if (t.dive === true) {
            s.noshow = true;
          }
          text(' ');
          s.interacting = false;
          text(' ');
          s.wopos = 1;
          text(' ');
          t.ishome = true;
          text(' ');
          s.sexacts = false;
          text(' ');
          s.saydirt = 0;
          text(' ');
          delete s.notier1;
          text(' ');
          delete s.notier2;
          text(' ');
          delete s.wpic;
          text(' ');
          s.comesfromint = false;
          text(' ');
          s.comesfromsed = false;
          text(' ');
          if (s.outtafood === true) {
            s.noshow = true;
          }
          text(' ');
          s.returned = 0;
          text('  ');
          include('ServiceEngine');
          text('  ');
          if (s.dreamchecker === true && s.mcautoshower === true && t.gombj !== true) {
            text(' ');
            addmins(12);
            text(' ');
            s.daycount += 2;
            text(' ');
            s.masterfilth = 60;
            text(' ');
            delete s.dreamchecker;
            text(' ');
          }
          text(' ');
          if (t.dive !== true) {
            el('div', { class: 'padd5right' }, () => {
              el('div', { class: 'headsign' }, () => {
                if (s.mchouse === undefined) {
                  text('YOUR HOME');
                } else {
                  show(s.mchouse, '$mchouse');
                }
              });
            });
          }
          text(' ');
          if (s.ver < 10830) {
            html(
              '<center> <div class="red tex18px">WARNING!<br> Incompatible save!</div> <br><br> <strong>' +
                'PLEASE USE AN OLDER VERSION (0.8.3.3) OF MOR TO PATCH YOUR SAVE!</strong> </center><br><br>',
            );
          }
          text(' ');
          if (s.freed === true) {
            text(' ');
            include('FreePass');
            text(' ');
          }
          text('  ');
          if (s.plimp !== undefined) {
            text(' ');
            if (s.plimp[2] >= 1 && s.cumbuild <= 0 && s.stampoints >= 5 && s.masterhealth >= 10) {
              s.cumbuild += 2;
              s.hascummed = false;
            }
            text(' ');
            if (s.plimp[2] >= 1 && s.hascummed === true && s.stampoints >= 5 && s.masterhealth >= 10) {
              s.hascummed = false;
            }
            text(' ');
          }
          text(' ');
          if (s.applied !== true) {
            text(' ');
            if (s.gotofac !== true && s.gotoother !== true) {
              text(' ');
              include('WeatherTimeEffect');
              text(' ');
              if (s.tavernroom === undefined) {
                include('RaanaLaraPurchaseV16130');
              }
              text(' ');
              if (s.mbjgo === true) {
                text(' ');
                t.ranor = random(1, 5);
                text(' ');
                if (t.ranor === 1) {
                  text('You wake up to find ');
                  show(s.girlname, '$girlname');
                  text(
                    ' beneath the sheets, giving you the intimate morning attention you requested the night before.',
                  );
                }
                text(' ');
                if (t.ranor === 2) {
                  show(s.girlname, '$girlname');
                  text(
                    ' gives you a very pleasant start to the day, waking you with some intimate attention before you get out of bed.',
                  );
                }
                text(' ');
                if (t.ranor === 3) {
                  text("You're still half-asleep when ");
                  show(s.girlname, '$girlname');
                  text(
                    " begins attending to you beneath the sheets, making sure you're fully awake and emptied before breakfast.",
                  );
                }
                text(' ');
                if (t.ranor === 4) {
                  show(s.girlname, '$girlname');
                  text(
                    " is already awake when you open your eyes. She's decided to start the morning by giving you some oral attention, just as instructed.",
                  );
                }
                text(' ');
                if (t.ranor === 5) {
                  text('Your morning begins with ');
                  show(s.girlname, '$girlname');
                  text(' tending to your intimate needs with her mouth.');
                }
                html('<br>');
                if (s.mbjbad >= 1) {
                  html('<br>Her ');
                  el('strong', {}, () => {
                    text('Affection (-');
                    show(s.mbjbad, '$mbjbad');
                    text(')');
                  });
                  text(' toward you has decreased!');
                }
                text(' ');
                if (s.mbjbad2 >= 1) {
                  html('<br>Her ');
                  el('strong', {}, () => {
                    text('Anger (+');
                    show(s.mbjbad2, '$mbjbad2');
                    text(')');
                  });
                  text(' has increased!');
                }
                text(' ');
                if (s.mbjhapp >= 1) {
                  html('<br>Her ');
                  el('strong', {}, () => {
                    text('Happiness (+');
                    show(s.mbjhapp, '$mbjhapp');
                    text(')');
                  });
                  text(' has increased!');
                }
                text(' ');
                if (s.mbjoral >= 1) {
                  html('<br>Her ');
                  el('strong', {}, () => {
                    text('Oral skill (+');
                    show(s.mbjoral, '$mbjoral');
                    text(')');
                  });
                  text(' has increased!');
                }
                text(' ');
                if (t.ranor === 5 && s.masterwill <= 49) {
                  html('<br>Your <strong>WILLPOWER (+1)</strong> has increased!');
                  s.masterwill += 1;
                }
                text(' ');
                s.hascummed = true;
                text(' ');
                s.cumbuild = 0;
                text(' ');
                addmins(12);
                text(' ');
                s.daycount += 2;
                text(' ');
              }
              text(' ');
              delete s.mbjgo;
              text(' ');
              delete s.mbjbad;
              text(' ');
              delete s.mbjoral;
              text(' ');
              delete s.mbjbad2;
              text(' ');
              delete s.mbjhapp;
              text(' ');
              if (s.foodget <= 0 && s.foodstuff <= 0 && s.noshow !== true) {
                html(
                  '<br><br><center> <div class="red"> OUT OF FOOD!<br>' +
                    ' Your household is starving. Enable Auto Buy rations (Economy And Influence&gt;Food)<br>' +
                    ' or procure enough rations to feed yourself and your minions! </div> </center>',
                );
                t.stopfoode = true;
              }
              text('  ');
              if (s.newsoff !== true && t.stopfoode !== true && s.masterhunger >= 1 && t.evicting !== true) {
                text(' ');
                // spy network: new reports and anything waiting on you (shown with the other news)
                if (unreadCount() > 0 || openOps().length || spyderArc()?.stage === 'hunt') {
                  html(' <strong>THE SPY NETWORK</strong><br>');
                  if (unreadCount() > 0) html(`<strong>New reports:</strong> ${unreadCount()}<br>`);
                  if (spyderArc()?.stage === 'hunt') {
                    const trap = trapStatus(spyderArc());
                    if (trap.state === 'waiting')
                      html(
                        `<strong>The Spyder:</strong> trap ready in ${trap.toReady} day${trap.toReady === 1 ? '' : 's'}<br>`,
                      );
                    else if (trap.state === 'ready')
                      html(
                        `<strong>The Spyder:</strong> <span class="${trap.left <= 1 ? 'red' : 'green'}">trap ready, ${trap.left} day${trap.left === 1 ? '' : 's'} left</span><br>`,
                      );
                    else html('<strong>The Spyder:</strong> <span class="green">found, ready to be taken</span><br>');
                  }
                  for (const op of openOps()) {
                    const left = daysLeftOf(op);
                    html(
                      `<strong>${op.title}:</strong> <span class="${left <= 1 ? 'red' : ''}">${left} day${left === 1 ? '' : 's'} left</span><br>`,
                    );
                  }
                  html('<br>');
                }
                text(' ');
                if (s.gym1 >= -5) {
                  html(' <strong>THE GYMNASIUM</strong><br><strong>Days until semi finals:</strong> ');
                  if (s.gym1 <= 0 && s.gym2 >= 1) {
                    html('<div class="green">Today!</div>');
                  } else {
                    show(s.gym1, '$gym1');
                    text('.');
                  }
                  html('<br><strong>Days until grand finals:</strong> ');
                  if (s.gym2 <= 0) {
                    html('<div class="green">Today!</div>');
                  } else {
                    show(s.gym2, '$gym2');
                    text('.');
                  }
                  html('<br><br>');
                }
                text(' ');
                if (s.courtxp >= 1) {
                  html(' <strong>THE SENATE</strong><br><strong>Next meeting:</strong>  ');
                  if (s.courtday === 0) {
                    html('<div class="green">Today!</div> (between ');
                    if (s.clock === 1) {
                      text('13:00 and 18:00');
                    } else {
                      text('1 pm and 6 pm');
                    }
                    text(').');
                  } else {
                    text('In ');
                    show(s.courtday, '$courtday');
                    text(' day');
                    if (s.courtday >= 2) {
                      text('s');
                    }
                    text('.');
                  }
                  html('<br><br>');
                }
                text(' ');
              }
              text(' ');
              if (s.foodlow === true && t.stopfoode !== true) {
                html(
                  '<br><center> <div class="red"> FOOD SUPPLIES LOW! </div> <br>' +
                    ' Some NPCs are not getting enough food!  <br><em><strong>' +
                    'Increase your ration stock immediately!</strong></em> </center>',
                );
                if (s.foodget <= 0 && s.foodstuffadd < 0) {
                  t.modfood = s.foodstuffadd;
                  t.modfood *= -1;
                  el('center', {}, () => {
                    el('strong', {}, () => {
                      text(' ');
                      if (t.modfood > s.foodstuff) {
                        text(' Not enough ');
                        el('div', { class: 'red' }, () => {
                          text('rations (');
                          show(s.foodstuffadd, '$foodstuffadd');
                          text('/');
                          show(s.foodstuff, '$foodstuff');
                          text(')');
                        });
                        text(' for today. ');
                      } else if (t.modfood === s.foodstuff) {
                        text(" There's only enough ");
                        el('div', { class: 'red' }, () => {
                          text('rations (');
                          show(s.foodstuffadd, '$foodstuffadd');
                          text('/');
                          show(s.foodstuff, '$foodstuff');
                          text(')');
                        });
                        text(' for today. ');
                      } else if (t.modfood * 2 > s.foodstuff) {
                        text(' Rations will run out in about ');
                        el('div', { class: 'red' }, () => {
                          text('2 days! (');
                          show(s.foodstuffadd, '$foodstuffadd');
                          text('/');
                          show(s.foodstuff, '$foodstuff');
                          text(')');
                        });
                      } else if (t.modfood * 2 === s.foodstuff) {
                        text(' Rations will run out in exactly ');
                        el('div', { class: 'red' }, () => {
                          text('2 days! (');
                          show(s.foodstuffadd, '$foodstuffadd');
                          text('/');
                          show(s.foodstuff, '$foodstuff');
                          text(')');
                        });
                      } else if (t.modfood * 3 > s.foodstuff) {
                        text(' Rations will run out in about ');
                        el('div', { class: 'red' }, () => {
                          text('3 days! (');
                          show(s.foodstuffadd, '$foodstuffadd');
                          text('/');
                          show(s.foodstuff, '$foodstuff');
                          text(')');
                        });
                      } else if (t.modfood * 3 === s.foodstuff) {
                        text(' Rations will run out in exactly ');
                        el('div', { class: 'red' }, () => {
                          text('3 days! (');
                          show(s.foodstuffadd, '$foodstuffadd');
                          text('/');
                          show(s.foodstuff, '$foodstuff');
                          text(')');
                        });
                      }
                      text(' ');
                    });
                  });
                  html('<br>');
                }
                text('  ');
              }
              text(' ');
            } else {
              text(' ');
              if (s.gotoother !== true) {
                html(
                  ' Your home offers a wide range of possibilities. <br><br>' +
                    'From this interaction screen, you have access to crafting stations, your bathroom, and <strong>' +
                    'The Grid.</strong><br><br>' +
                    ' Note that some facilities require you to upgrade specific house modules before becoming available.  ',
                );
              }
              text(' ');
            }
            text(' ');
          } else {
            text(
              " A much-needed tendstim unit offers you some relief from the pain and trauma you're currently experiencing. Your injury is still severe, and it'll take a couple of days to regain all Health points. ",
            );
            s.stimmed = true;
            text(' ');
            delete s.warning;
            text(' ');
            delete s.applied;
            text(' ');
            s.masterhealth += 25;
            text(' ');
            if (s.ownstimb >= 1) {
              s.ownstimb -= 1;
              t.healed = true;
            }
            text(' ');
            if (s.ownstim >= 1 && t.healed !== true) {
              s.ownstim -= 1;
              s.masterhealth += 5;
            }
            text(' ');
          }
          text(' ');
          if (s.outtafood === true && s.foodstuff <= 0) {
            t.nofood = true;
          }
          text(' ');
          if (s.outtafood === true) {
            html(' <strong>One food ration removed from inventory!</strong> ');
            delete s.outtafood;
            text(' ');
            s.noshow = false;
            text(' ');
          }
          text(' ');
          if (s.quest_tut === undefined) {
            s.quest_tut = 0;
          }
          text(' ');
          if (s.quest_tut === 0) {
            html('<br>');
            t.questname = 'Getting my bearings';
            include('QuestStart');
            text(' ');
            s.quest_tut = 1;
            text(' ');
          }
          text(' ');
          include('Chargain');
          text(' ');
          if (s.state === 0 && s.adssa === true) {
            text(' ');
            action('check npcs', () => {
              text(' ');
              goto('MScaving');
              text(' ');
              s.mscaving = 999;
              text(' ');
            });
            text(' ');
          }
          if (s.quest_aria === 18 && s.rebpro === undefined && t.gombj !== true) {
            text(' ');
            goto('MScaving');
            text(' ');
            s.mscaving = 58;
            text(' ');
            s.adpos = 0;
            text(' ');
            s.rebpro = 1;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          if (s.quest_black === 5 && t.stoppe === undefined && t.gombj !== true && s.npc.av23.state >= 1) {
            text(' ');
            goto('M2Scaving');
            text(' ');
            s.m2scaving = 15;
            text(' ');
            s.adpos = 0;
            text(' ');
            s.quest_black = 6;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          if (s.quest_bro === 23 && t.stoppe === undefined && t.gombj !== true) {
            text('  ');
            goto('M2Scaving');
            text(' ');
            s.m2scaving = 32;
            text(' ');
            s.adpos = 0;
            text(' ');
            s.quest_bro = 24;
            text(' ');
            t.stoppe = true;
            text(' ');
          }
          if (s.quest_ellen === 10 && t.stoppe === undefined && t.gombj !== true) {
            text('  ');
            if (s.npc.av50.state === 1 && s.npc.av50.health >= 1 && s.npc.av50.bondage <= 0) {
              text(' ');
              goto('M3Scaving');
              text(' ');
              s.m3scaving = 11;
              text(' ');
              s.adpos = 0;
              text(' ');
              s.quest_ellen = 11;
              text(' ');
              t.stoppe = true;
              text(' ');
            }
            text(' ');
          }
          if (
            s.quest_aes3 === 4 &&
            s.npc.av55.state >= 1 &&
            s.quest_valk === 7 &&
            s.daycount >= 150 &&
            s.daycount <= 230 &&
            t.stoppe === undefined &&
            t.gombj !== true
          ) {
            text(' ');
            s.quest_valk = 8;
            text(' ');
            s.m4scaving = 6;
            text(' ');
            goto('M4Scaving');
            text(' ');
            s.adpos = 0;
            text(' ');
          }
          if (
            s.quest_tori === 11 &&
            s.npc.av1.state >= 1 &&
            s.npc.av1.bondage <= 0 &&
            s.npc.av42.state >= 1 &&
            s.npc.av42.bondage <= 0 &&
            s.helm1 === undefined &&
            s.helm2 === undefined &&
            t.gombj !== true &&
            t.stoppe === undefined
          ) {
            text(' ');
            s.quest_tori = 12;
            text(' ');
            s.m2scaving = 3;
            text(' ');
            goto('M2Scaving');
            text(' ');
            s.adpos = 0;
            text(' ');
          }
          if (s.quest_oldone >= 9 || s.quest_oldone === undefined) {
            t.oldokay = true;
          }
          if (s.ownpentacle >= 0 && s.oldone2 === undefined && t.oldokay === true) {
            t.noted = true;
          }
          if (s.quest_bro === 4) {
            t.noted = true;
          }
          if (s.velve[0] >= 40 && s.quest_velve === undefined) {
            t.noted = true;
          }
          if (s.facgreet === 1) {
            t.noted = true;
          }
          if (s.budcall === undefined) {
            t.noted = true;
          }
          if (s.oldone4 === 4) {
            t.noted = true;
          }
          if (s.quest_smr === 25 || (s.quest_smr === 48 && s.arriletter === undefined)) {
            t.noted = true;
          }
          if (s.quest_smr >= 63 && s.adlers >= 1 && s.hawaii === undefined && s.npc.av52.state >= 1) {
            t.noted = true;
          }
          if (s.quest_ai === undefined && s.credit >= 10000) {
            text(' ');
            if (s.bhpoints >= 12 || s.disp_kym >= 15) {
              text(' ');
              t.noted = true;
              text(' ');
            }
            text(' ');
          }
          if (s.quest_ai === 6 && s.amirdays === undefined) {
            text(' ');
            t.noted = true;
            text(' ');
          }
          if (s.oldone4 === 16) {
            text(' ');
            t.noted = true;
            text(' ');
          }
          if (s.quest_bro === 51) {
            text(' ');
            t.noted = true;
            text(' ');
          }
          if (s.quest_sera === undefined) {
            text(' ');
            if (s.credit >= 1000 && s.ranged >= 50 && s.background === 21) {
              t.ceraback = true;
            }
            text(' ');
            if (s.credit >= 4000 || t.ceraback === true) {
              t.noted = true;
            }
            text(' ');
          }
          el('div', { class: 'bellplace3 lighthover highest' }, () => {
            if (t.noted === true) {
              text(' ');
              hovertip("you've got mail!", () => {
                text(' ');
                imageLink(s.imgpath + 'ch/bellon.png', 'Notes');
                text(' ');
              });
              text(' ');
            } else {
              text(' ');
              hovertip('mail box', () => {
                text(' ');
                imageLink(s.imgpath + 'ch/bell.png', 'Notes');
                text(' ');
              });
              text(' ');
            }
          });
          el('div', { class: 'newsplace lighthover higher' }, () => {
            hovertip('News', () => {
              text(' ');
              action(
                () => {
                  image(s.imgpath + 'ch/news.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 353;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
              text(' ');
            });
          });
          if (s.nathen === true && s.npc_am !== undefined) {
            el('div', { class: 'progress lighthover' }, () => {
              hovertip('npc log', () => {
                text(' ');
                action(
                  () => {
                    image(s.imgpath + 'ch/progress.png');
                  },
                  () => {
                    text('      ');
                    popup('ShowReport');
                    text(' ');
                  },
                );
                text(' ');
              });
            });
            el('div', { class: 'gatherer lighthover higher' }, () => {
              hovertip('Gatherer Report', () => {
                text(' ');
                action(
                  () => {
                    image(s.imgpath + 'ch/gatherer.png');
                  },
                  () => {
                    text('      ');
                    popup('ShowGathererReport');
                    text(' ');
                  },
                );
                text(' ');
              });
            });
          }
          el('div', { class: 'wifeplace' }, () => {
            el('div', { class: 'nudge10right' }, () => {
              include('HomeGroup');
            });
          });
          if (s.travelbarhide === undefined && s.warning !== true) {
            text(' ');
            include('TravelBar');
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          include('HomePics');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1home' }, () => {
            include('OptionsMain');
            text(' ');
            t.linemod = s.linemod;
            text('  ');
            if (s.debugg === true) {
              delete t.linemod;
              s.gotoother = true;
            }
            text(' ');
            if (s.warning === true) {
              delete t.linemod;
            }
            text(' ');
            if (s.warning !== true && t.linemod === true) {
              text(' ');
              include('LineMod');
              text(' ');
            }
            text(' ');
            if (s.ownstimb >= 1 || s.ownstim >= 1) {
              text(' ');
              if (s.warning === true && s.masterhealth <= 0) {
                el('div', { class: 'ul' }, () => {
                  link('Apply Tendstim!', 'Home', () => {
                    s.applied = true;
                  });
                });
              }
              text(' ');
            }
            text(' ');
            if (
              s.gotofac !== true &&
              s.warning !== true &&
              s.gotoother !== true &&
              s.gotoman !== true &&
              s.cheats !== true &&
              t.linemod !== true
            ) {
              el('div', { class: 'ul' }, () => {
                link('Manage', 'Home1', () => {
                  s.gotoman = true;
                });
                text(' ');
                link('Facilities', 'Home1', () => {
                  s.gotofac = true;
                });
                text(' ');
                link('Actions & Events', 'Home1', () => {
                  s.gotoother = true;
                });
              });
            }
            text(' ');
            if (s.gotofac === true) {
              html('<div class="tex8px"><br></div>');
              el('div', { class: 'row padd40side' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  hovertip('Bathroom', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Butt/manbuttbath.png', 'Bathroom', () => {
                      s.pic = 85;
                    });
                    text(' ');
                  });
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  hovertip('Crafting', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Butt/manbuttcraft.png', 'Crafting', () => {
                      s.craftstage = 0;
                    });
                    text(' ');
                  });
                });
                el('div', { class: 'resholder opac' }, () => {
                  image(s.imgpath + 'Butt/manbutt.png');
                });
              });
              html('<div class="tex12px"><br></div>');
              el('div', { class: 'row padd40side' }, () => {
                if (s.techmod >= 1) {
                  el('div', { class: 'resholder lighthover' }, () => {
                    hovertip('The grid', () => {
                      text(' ');
                      imageLink(s.imgpath + 'Butt/manbuttgrid.png', 'Grid', () => {
                        s.opencomp = true;
                      });
                      text(' ');
                    });
                  });
                } else {
                  el('div', { class: 'resholder opac' }, () => {
                    image(s.imgpath + 'Butt/manbuttgrid.png');
                  });
                }
                el('div', { class: 'resholder lighthover' }, () => {
                  hovertip('Library', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Butt/sidebuttlib.png', 'Library');
                    text(' ');
                  });
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  hovertip('Prostitution ring', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Butt/manbuttprosti.png', 'ProstEngine');
                    text(' ');
                  });
                });
              });
            }
            text(' ');
            if (s.gotoman === true) {
              html('<div class="tex8px"><br></div>');
              el('div', { class: 'row padd40side' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  hovertip('Economy & Influence', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Butt/manbuttman.png', 'EcoList');
                    text(' ');
                  });
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  hovertip('Followers', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Butt/manbuttparty.png', 'Followers', () => {
                      s.comesfromhouse = true;
                    });
                    text(' ');
                  });
                });
                el('div', { class: 'resholder' }, () => {
                  if (s.ver >= 10830) {
                    text(' ');
                    hovertip('NPCs', () => {
                      el('div', { class: 'lighthover' }, () => {
                        imageLink(s.imgpath + 'Butt/manbuttannex.png', 'SMenu2');
                      });
                    });
                    text(' ');
                  } else {
                    text(' ');
                    hovertip('household', () => {
                      el('div', { class: 'lighthover' }, () => {
                        imageLink(s.imgpath + 'Butt/manbuttannex.png', 'Issid', () => {
                          s.activeissid = 0;
                        });
                      });
                    });
                    text(' ');
                  }
                });
              });
              html('<div class="tex12px"><br></div>');
              el('div', { class: 'row padd40side' }, () => {
                el('div', { class: 'resholder lighthover' }, () => {
                  hovertip('Manage house', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Butt/manbutthouse.png', 'House2', () => {
                      s.activehouse = 1;
                      s.event2 = 0;
                      s.event = 0;
                    });
                    text('  ');
                  });
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  hovertip('Manage yard', () => {
                    text(' ');
                    imageLink(s.imgpath + 'Butt/manbuttyard.png', 'House', () => {
                      s.activehouse = 1;
                      s.event2 = 0;
                      s.event = 0;
                    });
                    text(' ');
                  });
                });
                el('div', { class: 'resholder lighthover' }, () => {
                  if (s.ver >= 10830) {
                    text(' ');
                    hovertip('Nursery', () => {
                      text(' ');
                      imageLink(s.imgpath + 'Butt/manbuttnurse.png', 'Nursery2');
                      text(' ');
                    });
                    text(' ');
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/manbuttnurse.png');
                    });
                  }
                });
              });
            }
            text(' ');
            if (s.gotoother === true) {
              text(' ');
              if (s.debugg !== true) {
                html('<div class="tex8px"><br></div>');
                el('div', { class: 'row padd40side' }, () => {
                  el('div', { class: 'resholder lighthover' }, () => {
                    hovertip('Arrange event', () => {
                      text(' ');
                      delete s.mainactive;
                      text(' ');
                      imageLink(s.imgpath + 'Butt/manbuttevent.png', 'Party', () => {
                        s.guests = 0;
                        s.outguests = 0;
                      });
                      text(' ');
                    });
                  });
                  el('div', { class: 'resholder lighthover' }, () => {
                    hovertip('Training', () => {
                      text(' ');
                      if (s.trained <= 1) {
                        imageLink(s.imgpath + 'Butt/manbutttrain.png', 'EduMaster');
                      } else {
                        el('div', { class: 'opac' }, () => {
                          image(s.imgpath + 'Butt/manbutttrain.png');
                        });
                      }
                      text(' ');
                    });
                  });
                  el('div', { class: 'resholder lighthover' }, () => {
                    hovertip('Religion', () => {
                      text(' ');
                      imageLink(s.imgpath + 'Butt/manbuttrel.png', 'Religion');
                      text(' ');
                    });
                  });
                });
                html('<div class="tex12px"><br></div>');
                el('div', { class: 'row padd40side' }, () => {
                  el('div', { class: 'resholder opac' }, () => {
                    image(s.imgpath + 'Butt/manbutt.png');
                  });
                  el('div', { class: 'resholder lighthover' }, () => {
                    hovertip('debug', () => {
                      text(' ');
                      imageLink(s.imgpath + 'Butt/debugg.png', 'Home1', () => {
                        s.debugg = true;
                      });
                      text(' ');
                    });
                  });
                  if (s.ownbooster >= 1) {
                    el('div', { class: 'resholder lighthover' }, () => {
                      hovertip('Take DX', () => {
                        text(' ');
                        imageLink(s.imgpath + 'Butt/manbuttneedle.png', 'Home', () => {
                          s.boosting = true;
                        });
                        text(' ');
                      });
                    });
                  } else {
                    el('div', { class: 'resholder opac' }, () => {
                      image(s.imgpath + 'Butt/manbutt.png');
                    });
                  }
                });
              } else {
                el('div', { class: 'ul' }, () => {
                  if (s.crawlskillkill === true) {
                    delete s.crawlskill;
                    delete s.crawlskillkill;
                  }
                  action('clear captured', () => {
                    text(' ');
                    goto('Home1');
                    text(' ');
                    delete s.taken;
                    text(' ');
                    s.takensl = 0;
                    text(' ');
                  });
                  text(' ');
                  if (s.ownclea === undefined && s.invhold >= 45) {
                    link('clea', 'RoamAdd', () => {
                      s.c_npc = 'av39';
                      s.adpos = 0;
                      s.ownclea = 1;
                    });
                  }
                  text(' ');
                  if (s.postcre === undefined) {
                    link('pick traits', 'Ntrait', () => {
                      s.postcre = 1;
                      s.crepage = 3;
                    });
                  }
                  text(' ');
                  if (s.ver >= 10830) {
                    text(' ');
                    if (s.childnr >= 1) {
                      text(' ');
                      action('Patch kids', () => {
                        text(' ');
                        goto('Home1');
                        text(' ');
                        s.gateopen = true;
                        text(' ');
                        if (s.childnr >= 1) {
                          text(' ');
                          if (s.is_41[4] === 1) {
                            text(' ');
                            include('Girl');
                            text(' ');
                            s.npc.av36.girlname = s.is_41[2];
                            text(' ');
                            s.npc.av36.age = s.is_41[3];
                            text(' ');
                            s.npc.av36.masterlove = s.is_41[14];
                            text(' ');
                            s.npc.av36.toughness = s.is_41[21];
                            text(' ');
                            s.npc.av36.str = s.is_41[5];
                            text(' ');
                            s.npc.av36.dex = s.is_41[7];
                            text(' ');
                            s.npc.av36.ranged = s.is_41[11];
                            text(' ');
                            s.npc.av36.melee = s.is_41[12];
                            text(' ');
                            s.npc.av36.int = s.is_41[8];
                            text(' ');
                            s.npc.av36.age = s.is_41[3];
                            text(' ');
                            s.npc.av36.survival = s.is_41[13];
                            text(' ');
                            s.npc.av36.aca = s.is_41[9];
                            text(' ');
                            s.npc.av36.domestic = s.is_41[10];
                            text(' ');
                            s.npc.av36.likesadist = s.is_41[16];
                            text(' ');
                            s.npc.av36.willpower = s.is_41[17];
                            text(' ');
                            s.npc.av36.armorwear = s.is_41[18];
                            text(' ');
                            s.npc.av36.weapon = s.is_41[19];
                            text(' ');
                            s.npc.av36.meleeweapon = s.is_41[20];
                            text(' ');
                          } else {
                            text(' ');
                            include('Boy');
                            text(' ');
                            s.npc.av37.girlname = s.is_41[2];
                            text(' ');
                            s.npc.av37.age = s.is_41[3];
                            text(' ');
                            s.npc.av37.masterlove = s.is_41[14];
                            text(' ');
                            s.npc.av37.toughness = s.is_41[21];
                            text(' ');
                            s.npc.av37.str = s.is_41[5];
                            text(' ');
                            s.npc.av37.dex = s.is_41[7];
                            text(' ');
                            s.npc.av37.ranged = s.is_41[11];
                            text(' ');
                            s.npc.av37.melee = s.is_41[12];
                            text(' ');
                            s.npc.av37.int = s.is_41[8];
                            text(' ');
                            s.npc.av37.age = s.is_41[3];
                            text(' ');
                            s.npc.av37.survival = s.is_41[13];
                            text(' ');
                            s.npc.av37.aca = s.is_41[9];
                            text(' ');
                            s.npc.av37.domestic = s.is_41[10];
                            text(' ');
                            s.npc.av37.likesadist = s.is_41[16];
                            text(' ');
                            s.npc.av37.willpower = s.is_41[17];
                            text(' ');
                            s.npc.av37.armorwear = s.is_41[18];
                            text(' ');
                            s.npc.av37.weapon = s.is_41[19];
                            text(' ');
                            s.npc.av37.meleeweapon = s.is_41[20];
                            text(' ');
                          }
                          text(' ');
                        }
                        text(' ');
                        if (s.childnr >= 2) {
                          text(' ');
                          if (s.is_42[4] === 1) {
                            text(' ');
                            include('Girl');
                            text(' ');
                            s.npc.av36.girlname = s.is_42[2];
                            text(' ');
                            s.npc.av36.age = s.is_42[3];
                            text(' ');
                            s.npc.av36.masterlove = s.is_42[14];
                            text(' ');
                            s.npc.av36.toughness = s.is_42[21];
                            text(' ');
                            s.npc.av36.str = s.is_42[5];
                            text(' ');
                            s.npc.av36.dex = s.is_42[7];
                            text(' ');
                            s.npc.av36.ranged = s.is_42[11];
                            text(' ');
                            s.npc.av36.melee = s.is_42[12];
                            text(' ');
                            s.npc.av36.int = s.is_42[8];
                            text(' ');
                            s.npc.av36.age = s.is_42[3];
                            text(' ');
                            s.npc.av36.survival = s.is_42[13];
                            text(' ');
                            s.npc.av36.aca = s.is_42[9];
                            text(' ');
                            s.npc.av36.domestic = s.is_42[10];
                            text(' ');
                            s.npc.av36.likesadist = s.is_42[16];
                            text(' ');
                            s.npc.av36.willpower = s.is_42[17];
                            text(' ');
                            s.npc.av36.armorwear = s.is_42[18];
                            text(' ');
                            s.npc.av36.weapon = s.is_42[19];
                            text(' ');
                            s.npc.av36.meleeweapon = s.is_42[20];
                            text(' ');
                          } else {
                            text(' ');
                            include('Boy');
                            text(' ');
                            s.npc.av37.girlname = s.is_42[2];
                            text(' ');
                            s.npc.av37.age = s.is_42[3];
                            text(' ');
                            s.npc.av37.masterlove = s.is_42[14];
                            text(' ');
                            s.npc.av37.toughness = s.is_42[21];
                            text(' ');
                            s.npc.av37.str = s.is_42[5];
                            text(' ');
                            s.npc.av37.dex = s.is_42[7];
                            text(' ');
                            s.npc.av37.ranged = s.is_42[11];
                            text(' ');
                            s.npc.av37.melee = s.is_42[12];
                            text(' ');
                            s.npc.av37.int = s.is_42[8];
                            text(' ');
                            s.npc.av37.age = s.is_42[3];
                            text(' ');
                            s.npc.av37.survival = s.is_42[13];
                            text(' ');
                            s.npc.av37.aca = s.is_42[9];
                            text(' ');
                            s.npc.av37.domestic = s.is_42[10];
                            text(' ');
                            s.npc.av37.likesadist = s.is_42[16];
                            text(' ');
                            s.npc.av37.willpower = s.is_42[17];
                            text(' ');
                            s.npc.av37.armorwear = s.is_42[18];
                            text(' ');
                            s.npc.av37.weapon = s.is_42[19];
                            text(' ');
                            s.npc.av37.meleeweapon = s.is_42[20];
                            text(' ');
                          }
                          text(' ');
                        }
                        text(' ');
                        s.childnr = 0;
                        text(' ');
                      });
                      text('  ');
                    }
                    text(' ');
                    if (s.childnr <= 0) {
                      text(' ');
                      if (s.npc.av36.state === 0) {
                        text(' ');
                        link('Add daughter', 'RoamAdd', () => {
                          s.c_npc = 'av36';
                          s.npc.av36.girlnames = s.npc.av36.girlname + "'s";
                        });
                        text(' ');
                      }
                      text(' ');
                      if (s.npc.av37.state === 0) {
                        text(' ');
                        link('Add son', 'RoamAdd', () => {
                          s.c_npc = 'av37';
                          s.npc.av37.girlnames = s.npc.av37.girlname + "'s";
                        });
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                    action('reset all masters', () => {
                      text(' ');
                      goto('Home');
                      text(' ');
                      for (t.bug112 of values(s.npc)) {
                        text(' ');
                        if (t.bug112.dayblock === 19) {
                          t.bug112.dayblock = 0;
                        }
                        text(' ');
                        if (t.bug112.assigned >= 0) {
                          t.bug112.assigned = -1;
                        }
                        text(' ');
                        s.maxmasters = 0;
                        text(' ');
                      }
                      text(' ');
                    });
                    text(' ');
                    action('clear all titles', () => {
                      text(' ');
                      goto('Home');
                      text(' ');
                      for (t.titles of values(s.npc)) {
                        text(' ');
                        if (t.titles.state >= 0) {
                          t.titles.title = 0;
                        }
                        text(' ');
                      }
                      text(' ');
                      s.pantry = 0;
                      text(' ');
                      delete s.pantryskill;
                      text(' ');
                      s.quarter = 0;
                      text(' ');
                      delete s.qtech;
                      text(' ');
                      delete s.gardenskill;
                      text(' ');
                      delete s.accountskill;
                      text(' ');
                      s.headmaid = 0;
                      text(' ');
                      delete s.headwill;
                      text(' ');
                      delete s.headdis;
                      text(' ');
                      delete s.headmal;
                      text('  ');
                      delete s.headchef;
                      text('  ');
                      s.butler = 0;
                      text(' ');
                      delete s.butlerwill;
                      text(' ');
                      delete s.butlerdis;
                      text(' ');
                      delete s.butlerpure;
                      text('   ');
                      delete s.butlerkind;
                      text('   ');
                    });
                    text(' ');
                    action('clear all followers', () => {
                      text(' ');
                      goto('Home');
                      text(' ');
                      s.followers = 0;
                      text(' ');
                      for (t.delfol of values(s.npc)) {
                        text(' ');
                        if (t.delfol.dayblock === 999) {
                          t.delfol.dayblock = 0;
                        }
                        text(' ');
                        t.delfol.daybef = 0;
                        text(' ');
                      }
                      text(' ');
                      s.foslots = { slot1: -1, slot2: -1, slot3: -1, slot4: -1 };
                      text(' ');
                      include('LoadFollow');
                      text(' ');
                    });
                    text(' ');
                  } else {
                    text(' ');
                  }
                });
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (
              s.gotofac !== true &&
              s.gotoother !== true &&
              s.gotoman !== true &&
              s.cheats !== true &&
              t.linemod !== true
            ) {
              text(' ');
              if (s.stampoints >= 1) {
                link('Spend time', 'Home', () => {
                  s.addtime = true;
                });
              }
              text(' ');
              include('Conclude');
              text(' ');
            }
            text(' ');
            if (s.state === 0 && t.linemod !== true) {
              text(' ');
              link('Cash/stuff', 'Home', () => {
                s.cash += 5000;
                s.ownrevolver += 2;
                s.a45 = 19;
                s.ownholiday = 1;
                s.owngown = 1;
                s.moeday = 4;
                s.owndildost = 1;
                s.ownbuttplug = 1;
                s.ownteddy = 1;
                s.ownchoco = 1;
                s.owncandybowl = 1;
                s.ownrope = 1;
                s.owncamp = 1;
                s.ownbackback = 1;
                s.owncuffs = 1;
                s.ownanalhook = 1;
                s.ownfishstick = 1;
                s.ownhandcomp1 = 1;
                s.ownhandcomp2 = 1;
                s.ownsledge = 1;
                s.ownslcombat += 1;
                s.ownhandcomp1 = 1;
                s.tech = 79;
                s.complevel = 1;
                s.dice = 2;
                s.ownwhipstick = 1;
                s.owngags = 1;
                s.ownanalhook = 1;
                s.owndildo = 1;
                s.owndildost = 1;
                s.ownslcombat = 23;
                s.meat = 42;
                s.cloth = 16;
                s.skins = 12;
                s.scrap = 22;
                s.cboards = 56;
                s.leather = 55;
                s.textile = 55;
                s.gold = 55;
                s.steel = 46;
                s.ownknife += 200;
                s.credit = 9000;
                s.owngown = 2;
                s.owngown2 = 2;
                s.owneden = 5;
                s.ownstring = 44;
                s.ownpowerkatana += 1;
                s.owncoil += 10;
                s.ownplasma += 2;
                s.aenergy = 90;
                s.acoil = 6652;
                s.disp_dv = 1000;
                s.ownslduraplate = 5;
                s.ownslweave = 2;
                s.ownlace = 4;
                s.ownharness = 1;
                s.ownharness2 = 1;
                s.ownslduraplate = 3;
                s.ownpistol = 4;
                s.ownslpadded = 3;
                s.ownslleather = 3;
                s.ownslhleather = 3;
                s.ownslstealth = 4;
                s.ownplasma = 4;
                s.owncoil = 4;
                s.ownpowerkatana = 4;
                s.leathersoak = 4;
                s.durasoak = 32;
                s.cprice = 1;
                s.ownrifle += 100;
                s.ownpentacle = 1;
                s.ownbooster = 3;
                s.celior = true;
                s.cash += 50000;
                s.ownduraplate = true;
                s.a9mm = 4302;
                s.bolts = 2213;
                s.aenergy = 772;
                s.a45 = 20;
                s.ownshotgun = 15;
                s.ownautorifle = 75;
                s.ownsword = 75;
                s.ownpowerkatana = 55;
                s.ownstaff = 55;
                s.ownsledge = 55;
                s.ownweave = true;
                s.ownhleather = true;
                s.ownleather = true;
                s.ownpadded = true;
                s.owncombat = true;
                s.foodstuff = 764;
                s.durasteel = 55;
                s.a12g = 555;
                s.a306 = 553;
                s.ownrevolver = 5;
                s.credit = 20000;
                s.swag = 6434;
                s.wood = 66;
                s.steel = 55;
                s.connect = 55;
                s.nanites = 55;
                s.injectors = 55;
                s.gpow = 55;
                s.owncrossbow = 20;
                s.paddedsoak = 5;
                s.owngridkey = 3;
                s.liveroom = 4;
                s.ownenter = true;
                s.ownstimb = 876;
                s.ownaplug1 = 5;
                s.ownaplug2 = 1;
                s.ownaplug3 = 2;
                s.durasteel = 1000;
                s.connect = 1000;
                s.days = 43;
                s.own50c = 6;
                s.ownprifle = 5;
                s.owngsword = 66;
                s.a50 = 3;
                s.bedroom = 4;
                s.ownnipplechains = 5;
                s.owncollar = 66;
                s.ownointment = 55;
                s.ownbreaker = 5;
                s.meat = 5549;
                s.skins = 5594;
                s.foodstuff += 1000;
                s.ownhulcparts += 5;
                s.pcores += 5;
                s.owngl = 5;
                s.agl = 66;
                s.ownhaze = 55;
                s.ownneura = 55;
                s.bhpoints = 13;
                s.hulcmaxsoak = 50;
                s.ownslhulc = 55;
                s.ownimpflowers = 55;
                s.ownyouth = 50;
                s.disp_dv = 500;
                s.tech = 25;
                s.owntext2 = 1;
                s.leathersoak = 6;
                s.ownhulcparts = 55;
                s.pcores = 55;
                s.ownrrc = 1;
                s.wood = 543;
                s.credit = 2000000000;
                s.ownwega = true;
                s.wegasoak = 43;
                s.ownslwega = 55;
                s.ownsofa1 = 4;
                s.ownsofa2 = 4;
                s.ownshelf = 599;
                s.owngchair = 4;
                s.owndinnerset = 5;
                s.ownaeryn = 5;
                s.ownprerug = 5;
                s.ownpredec = 4;
                s.ownart += 66;
                s.ownbed1 = 5;
                s.ownbed2 = 5;
                s.owndesk = 6;
                s.ownartifact3 = 66;
                s.mcpower = 5;
                s.owncrossbow += 1000;
                s.ownstima = 600;
                s.owncyber += 5;
                s.awega += 1;
                s.cash += 10000000;
                s.tech = 70;
                s.ranged = 88;
                s.staart = 1;
                s.ownfelani = 5;
                s.ownkessian = 1;
                s.faction.ikaanos.standing = 65;
                s.faction.ikaanos.lib = 45;
                s.acabook5 = 88;
                s.techbook5 = 98;
                s.manibook5 = 68;
                s.bondbook5 = 70;
                s.medbook5 = 77;
                s.ownminigun = 5;
                s.ownmal = 5;
                s.acabook1 = 1;
                s.acabook2 = 1;
                s.acabook3 = 1;
                s.ownkessian = 100;
                s.ownmal = 1;
                s.wrool = 6;
                s.diamond += 9996;
                s.embryl += 9993;
                s.copper += 155;
                s.emerald += 9992;
                s.gold = 545234324;
                s.silver += 5253;
                s.silverore = 555;
                s.goldore = 44444;
                s.copperore = 22222;
                s.ownprospect = 1;
                s.owngaxe = 4;
                s.ownneme = 4;
                s.a50srr = 532;
                s.owniceblade = 5;
                s.ownnecklace3 = 19;
                s.ownnecklace4 = 19;
                s.ownnecklace5 = 19;
                s.ownriding = 5;
                s.ownazuk = 66;
                s.ownmaid = 5;
                s.tobacco = 55;
                s.ownlesano = 666;
                s.ownr55 = 5;
              });
              text(' ');
              link('Skills', 'Home', () => {
                s.manipulate = 90;
                s.masterwill = 90;
                s.masterint = 90;
                s.ownstimb = 143;
                s.mastercharm = 90;
                s.masterint = 55;
                s.aca = 96;
                s.ranged = 120;
                s.disp_dv = 600;
                s.ownsmith = 1;
                s.ownlab = 1;
                s.ownbrack = 1;
                s.medicine = 90;
                s.masterstamina = 90;
                s.artisan = 102;
                s.blacksmith = 98;
                s.tech = 100;
                s.melee = 120;
                s.masterstrength = 120;
                s.mcrel.devotion = 130;
                s.medicine = 60;
                s.knowunder = true;
                s.gambling = 55;
                s.whipskill = 120;
                s.augirls = 99;
                s.repairfester += 15;
                s.quest_nic = 9;
                s.mctraitbrain = 100;
                s.mctraitat = 100;
                s.mctraittough = 100;
                s.hroo_disp = 600;
                s.hwalton_disp = 600;
                s.mybattles = 266;
                s.masterhealth -= 20;
                s.masterint = 100;
                s.medicine = 100;
                s.med = 111;
                s.ranged = 100;
                s.masterstamina = 100;
                s.quest_skye = 2;
                s.skye_disp = 5;
                s.occult = 85;
                s.occult2 = 100;
                s.occult4 = 100;
                s.occult3 = 100;
                s.occult5 = 100;
                s.occult6 = 100;
                s.ownkessian = 100;
                s.mctraitmountain = 100;
                s.mctraittask = 100;
                s.mctraitpin = 100;
                s.bondskill = 120;
                s.mctraitdefender = 100;
                // @ts-ignore -- original content bug: Cannot find name 'swa'.
                s.swag += swa;
              });
              text(' ');
              link('Combat', 'CombatRoom', () => {
                s.combat = 199;
                s.neen = 56;
              });
              text(' ');
              link('Conclude cheat', 'Autosave2', () => {
                s.eventroll66 = 11;
                s.rannpc = 1;
                s.eventroll0 = 30;
                s.eventroll1 = random(91, 91);
                s.pollroll = either(105, 105);
                s.dayend = true;
                s.tired = false;
                s.action = 1;
                s.endtunnel = true;
                s.randesc = random(1, 4);
                s.descroll = random(1, 4);
                s.goweather = 1;
              });
              text(' ');
              include('Kateryna');
              text(' ');
              link('npc', 'RoamAdd', () => {
                s.c_npc = 'av56';
              });
              text(' ');
              link('GenCou', 'GenCou', () => {
                s.coursenr = 1;
              });
              text(' ');
            }
            text(' ');
            if (
              s.gotofac === true ||
              s.gotoother === true ||
              s.gotoman === true ||
              s.cheats === true ||
              s.debugg === true
            ) {
              text(' ');
              if (s.debugg === true) {
                text(' ');
                action('clear Arena', () => {
                  text(' ');
                  goto('Home');
                  text(' ');
                  for (t.bug111 of values(s.npc)) {
                    text(' ');
                    if (t.bug111.dayblock === 25) {
                      t.bug111.dayblock = 0;
                    }
                    text(' ');
                  }
                  text(' ');
                  s.arenanpcs = 0;
                  text(' ');
                });
                text(' ');
                if (s.disp_hk === undefined && s.quest1 >= 9) {
                  text(' ');
                  action('reset headkiller', () => {
                    text(' ');
                    goto('Home');
                    text(' ');
                    s.disp_hk = 1;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
                action('clear RM (Zapin)', () => {
                  text(' ');
                  goto('Home');
                  text(' ');
                  for (t.bug111 of values(s.npc)) {
                    text(' ');
                    if (t.bug111.dayblock === 409) {
                      t.bug111.dayblock = 0;
                    }
                    text(' ');
                  }
                  text(' ');
                  s.mch.yardslot9.other7 = 0;
                  text(' ');
                });
                text(' ');
                action('clear foreman (Kah)', () => {
                  text(' ');
                  goto('Home');
                  text(' ');
                  for (t.bug112 of values(s.npc)) {
                    text(' ');
                    if (t.bug112.dayblock === 413) {
                      t.bug112.dayblock = 0;
                    }
                    text(' ');
                  }
                  text(' ');
                  s.mch.yardslot10.other7 = 0;
                  text(' ');
                });
                text('  ');
                if (s.npc.av1.state >= 1 && s.npc.av42.state >= 1) {
                  text(' ');
                  action('Tori-Lovisa age', () => {
                    text(' ');
                    goto('Home');
                    text(' ');
                    s.npc.av42.agedays = s.npc.av1.agedays;
                    text(' ');
                    s.npc.av42.age = s.npc.av1.age;
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              link('Return', 'Home1', () => {
                s.gotofac = false;
                s.gotoother = false;
                s.gotoman = false;
                s.cheats = false;
                s.debugg = false;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
          });
          el('div', { class: 'alt4' }, () => {
            delete t.travel;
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
    delete s.comesfromload;
    delete s.freewatcher;
    delete s.freedslave;
    delete s.slavechange;
    delete s.comesfromservice;
    delete s.comesfromslave;
    delete s.gonaked;
    s.noshow = false;
    delete s.noblow;
    delete s.justmarried;
    delete s.comesfromdream;
    delete s.cumaddictevent;
  });
}
