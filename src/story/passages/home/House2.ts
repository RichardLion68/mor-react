// Migrated from Twine passage "House2" (tags: gray no-transition nobr menu).
import {
  action,
  audio,
  el,
  goto,
  hovertip,
  html,
  image,
  imageLink,
  include,
  link,
  popup,
  print,
  random,
  replace,
  s,
  setup,
  show,
  t,
  text,
  textbox,
  values,
} from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'House2', tags: ['gray', 'no-transition', 'nobr', 'menu'] };

export default function p_House2() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'introwrapper' }, () => {
      if (s.inputname2 !== true) {
        text(' ');
        s.mch.dorms.type = 44;
        text(' ');
        if (s.mch.dorms.level >= 2) {
          s.bigdorms = true;
        }
        text(' ');
        if (s.mch.dorms.level >= 3) {
          s.exhouse = true;
        }
        text(' ');
        if (s.upaction >= 0) {
          text(' ');
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          if (s.upaction <= 3) {
            text(' ');
            s.upact -= 1;
            text(' ');
          }
          text(' ');
          delete s.upaction;
          text(' ');
        }
        text(' ');
        t.testtech = s.techup;
        text('  ');
        if (s.techup === true) {
          text(' ');
          for (t.techi of values(s.npc)) {
            text(' ');
            if (
              t.techi.state >= 1 &&
              t.techi.traittech >= 51 &&
              t.techi.dayblock !== 25 &&
              t.techi.dayblock !== 26 &&
              t.techi.bondage <= 0
            ) {
              text(' ');
              t.techi.happiness += 3;
              text(' ');
              t.techi.masterlove += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          delete s.techup;
          text(' ');
        }
        text(' ');
        if (s.floor === undefined) {
          s.floor = 1;
          s.housename = 'My house';
          s.activeroom = 0;
          text(' ');
        }
        text(' ');
        include('HouseIni');
        if (!setup.raanaModuleEnabledV16146('classroom') && s.activeroom === 24) {
          s.activeroom = 0;
          s.action2 = 0;
          s.event = 0;
          s.event2 = 0;
          s.furnadd = 0;
          delete s.classroomAssistNow;
          delete s.classroomSetupMenu;
        }
        s.liveroom = s.mch.liveroom.level;
        if (s.mch.liveroom.level >= 2) {
          s.liveroom = 3;
        }
        s.bathroom = s.mch.bathroom.level;
        if (s.mch.bathroom.level >= 2) {
          s.bathroom = 3;
        }
        s.kitchen = s.mch.kitchen.level;
        if (s.mch.kitchen.level >= 2) {
          s.kitchen = 3;
        }
        el('div', { class: 'row' }, () => {
          el('div', { class: 'introleft' }, () => {
            if (s.activeroom === 1) {
              text(' ');
              t.active = s.mch.liveroom;
              text(' ');
              t.furn14ok = 1;
              text('  ');
              t.furn12ok = true;
              text('  ');
              t.furn3ok = true;
              text('  ');
              t.furn4ok = 3;
              text('  ');
              t.furn5ok = true;
              text('  ');
            }
            if (s.activeroom === 2) {
              text(' ');
              t.active = s.mch.bedroom;
              text(' ');
              t.furn14ok = 1;
              text('  ');
              t.furn13ok = 1;
              text('  ');
              t.furn12ok = true;
              text('  ');
              t.furn3ok = true;
              text('  ');
              t.furn4ok = 1;
              text('  ');
              t.furn6ok = 1;
              text('  ');
              t.furn7ok = 1;
              text('  ');
            }
            if (s.activeroom === 3) {
              text(' ');
              t.active = s.mch.office;
              text(' ');
              t.furn11ok = true;
              text('  ');
              t.furn14ok = 1;
              text('  ');
              t.furn12ok = true;
              text('  ');
              t.furn3ok = true;
              text('  ');
              t.furn4ok = 4;
              text('  ');
              t.furn8ok = true;
              text('  ');
              t.furn9ok = true;
              text('  ');
            }
            if (s.activeroom === 4) {
              text(' ');
              t.active = s.mch.kitchen;
              text(' ');
              t.furn5ok = true;
              text('  ');
            }
            if (s.activeroom === 5) {
              text(' ');
              t.active = s.mch.bathroom;
              text(' ');
              t.furn3ok = true;
              text('  ');
            }
            if (s.activeroom === 6) {
              text(' ');
              t.active = s.mch.bondroom;
              text(' ');
              t.furn3ok = 1;
              text('  ');
            }
            if (s.activeroom === 7) {
              text(' ');
              t.active = s.mch.dorms;
              text(' ');
              t.furn12ok = true;
              text('  ');
              t.furn3ok = 10;
              text('  ');
              t.furn4ok = 10;
              text('  ');
              t.furn9ok = true;
              text('  ');
            }
            if (s.activeroom === 11) {
              text(' ');
              t.active = s.mch.room1;
              text(' ');
            }
            if (s.activeroom === 12) {
              text(' ');
              t.active = s.mch.room2;
              text(' ');
            }
            if (s.activeroom === 13) {
              text(' ');
              t.active = s.mch.room3;
              text(' ');
            }
            if (s.activeroom === 14) {
              text(' ');
              t.active = s.mch.room4;
              text(' ');
            }
            if (s.activeroom === 15) {
              text(' ');
              t.active = s.mch.room5;
              text(' ');
            }
            if (s.activeroom === 16) {
              text(' ');
              t.active = s.mch.room6;
              text(' ');
            }
            if (s.activeroom === 17) {
              text(' ');
              t.active = s.mch.room7;
              text(' ');
            }
            if (s.activeroom === 18) {
              text(' ');
              t.active = s.mch.room8;
              text(' ');
            }
            if (s.activeroom === 19) {
              text(' ');
              t.active = s.mch.room9;
              text(' ');
            }
            if (s.activeroom === 20) {
              text(' ');
              t.active = s.mch.room10;
              text(' ');
            }
            if (s.activeroom === 21) {
              text(' ');
              t.active = s.mch.room11;
              text(' ');
            }
            if (s.activeroom === 22) {
              text(' ');
              t.active = s.mch.room12;
              text(' ');
            }
            if (s.activeroom === 23) {
              text(' ');
              t.active = s.mch.room13;
              text(' ');
            }
            if (s.activeroom === 24) {
              text(' ');
              t.active = s.mch.classroom;
              text('  ');
              if (t.active.level === 0) {
                t.active.occ = 0;
              }
              text(' ');
              if (t.active.level === 1) {
                t.active.occ = 4;
              }
              text(' ');
              if (t.active.level >= 2) {
                t.active.occ = 8;
              }
              text('  ');
              t.furn12ok = true;
              text(' ');
              t.furn3ok = 2;
              text(' ');
              t.furn4ok = 4;
              text('  ');
              t.noren = true;
              text('  ');
              if (s.classroomAssistNow === true) {
                text(' ');
                s.mch.classroom.assistday = s.days;
                text(' ');
                s.daycount = 150;
                text(' ');
                s.gameDate.setHours(15, 0, 0, 0);
                text(' ');
                delete s.classroomAssistNow;
                text(' ');
                setup.raanaClassroomResolveDay();
                text(' ');
              }
              text(' ');
            }
            if (s.demcom === true) {
              text(' ');
              t.active.name = 'Empty room';
              text(' ');
              t.active.type = 0;
              text(' ');
              t.active.level = 0;
              text(' ');
              t.active.level2 = 0;
              text(' ');
              t.active.furn1 = 0;
              text(' ');
              t.active.furn2 = 0;
              text(' ');
              t.active.furn3 = 0;
              text(' ');
              t.active.furn4 = 0;
              text(' ');
              t.active.furn5 = 0;
              text(' ');
              t.active.furn6 = 0;
              text(' ');
              t.active.furn7 = 0;
              text(' ');
              t.active.furn8 = 0;
              text(' ');
              t.active.furn9 = 0;
              text(' ');
              t.active.furn10 = 0;
              text(' ');
              t.active.furn11 = 0;
              text(' ');
              t.active.furn12 = 0;
              text(' ');
              t.active.furn13 = 0;
              text(' ');
              t.active.furn14 = 0;
              text(' ');
              t.active.setting1 = 0;
              text(' ');
              t.active.setting2 = 0;
              text(' ');
              t.active.occ = 0;
              text(' ');
              s.activeroom = 0;
              text(' ');
              delete s.demcom;
              text(' ');
            }
            if (s.activeroom >= 1 && s.activeroom <= 90) {
              text(' ');
              if (t.active.type === 40) {
                text(' ');
                t.furn12ok = true;
                text('  ');
                t.furn3ok = true;
                text('  ');
                t.furn4ok = 2;
                text('  ');
                t.furn6ok = 6;
                text('  ');
                t.furn7ok = 1;
                text('  ');
                t.active.occ = 0;
                text(' ');
                t.active.occ += t.active.furn6;
                text(' ');
                t.active.occ += t.active.furn7;
                text(' ');
                t.active.occ += t.active.furn7;
                text(' ');
                t.occ = t.active.occ;
                text(' ');
                if (t.active.occ >= 5) {
                  t.crammed = true;
                }
                text(' ');
              }
              text(' ');
            }
            if (s.activeroom >= 1 && s.activeroom <= 90) {
              text(' ');
              if (t.active.type === 42) {
                text(' ');
                t.furn3ok = true;
                text('  ');
                t.furn4ok = 8;
                text('  ');
              }
              text(' ');
              if (t.active.type === 45) {
                text(' ');
                t.furn6ok = 1;
                text('  ');
              }
              text('  ');
            }
            if (s.activeroom >= 1 && s.activeroom <= 90) {
              text('  ');
              if (t.active.type === 30) {
                text(' ');
                if (t.active.level === 0) {
                  t.ucost = 600;
                }
                text(' ');
                if (t.active.level === 1) {
                  t.ucost = 2500;
                }
                text(' ');
                if (t.active.level === 2) {
                  t.ucost = -99;
                }
                text(' ');
              }
              text('  ');
              if (t.active.type === 31) {
                text(' ');
                if (t.active.level === 0) {
                  t.ucost = 1500;
                }
                text(' ');
                if (t.active.level === 1) {
                  t.ucost = 2500;
                }
                text(' ');
                if (t.active.level === 2) {
                  t.ucost = -99;
                }
                text(' ');
                if (t.active.level2 === 0) {
                  t.ucost2 = 500;
                }
                text(' ');
                if (t.active.level2 === 1) {
                  t.ucost2 = 4500;
                }
                text(' ');
                if (t.active.level2 === 2) {
                  t.ucost2 = 7000;
                }
                text(' ');
                if (t.active.level2 === 3) {
                  t.ucost2 = -99;
                }
                text(' ');
              }
              text('  ');
              if (t.active.type === 32) {
                text(' ');
                if (t.active.level === 0) {
                  t.ucost = 1500;
                }
                text(' ');
                if (t.active.level === 1) {
                  t.ucost = 3500;
                }
                text(' ');
                if (t.active.level === 2) {
                  t.ucost = -99;
                }
                text(' ');
              }
              text('  ');
              if (t.active.type === 34) {
                text(' ');
                if (t.active.level === 0) {
                  t.ucost = 2500;
                }
                text(' ');
                if (t.active.level === 1) {
                  t.ucost = 25000;
                }
                text(' ');
                if (t.active.level === 2) {
                  t.ucost = -99;
                }
                text(' ');
                if (t.active.level2 === 0) {
                  t.ucost2 = 500;
                }
                text(' ');
                if (t.active.level2 === 1) {
                  t.ucost2 = 3500;
                }
                text(' ');
                if (t.active.level2 === 2) {
                  t.ucost2 = -99;
                }
                text(' ');
              }
              text('  ');
              if (t.active.type === 33) {
                text(' ');
                if (t.active.level === 0) {
                  t.ucost = 1500;
                }
                text(' ');
                if (t.active.level === 1) {
                  t.ucost = 5000;
                }
                text(' ');
                if (t.active.level === 2) {
                  t.ucost = -99;
                }
                text(' ');
                if (t.active.level2 === 0) {
                  t.ucost2 = 800;
                }
                text(' ');
                if (t.active.level2 === 1) {
                  t.ucost2 = 4500;
                }
                text(' ');
                if (t.active.level2 === 2) {
                  t.ucost2 = 15000;
                }
                text(' ');
                if (t.active.level2 === 3) {
                  t.ucost2 = -99;
                }
                text(' ');
              }
              text('  ');
              if (t.active.type === 35) {
                text(' ');
                if (t.active.level === 0) {
                  t.ucost = 2000;
                }
                text(' ');
                if (t.active.level === 1) {
                  t.ucost = -99;
                }
                text(' ');
                if (t.active.level2 === 0) {
                  t.ucost2 = 800;
                }
                text(' ');
                if (t.active.level2 === 1) {
                  t.ucost2 = 4000;
                }
                text(' ');
                if (t.active.level2 === 2) {
                  t.ucost2 = -99;
                }
                text(' ');
              }
              text('  ');
              if (t.active.type === 36) {
                text(' ');
                if (t.active.level === 0) {
                  t.ucost = 7500;
                }
                text(' ');
                if (t.active.level === 1) {
                  t.ucost = 10000;
                }
                text(' ');
                if (t.active.level === 2) {
                  t.ucost = -99;
                }
                text(' ');
                if (t.active.level2 === 0) {
                  t.ucost2 = 800;
                }
                text(' ');
                if (t.active.level2 === 1) {
                  t.ucost2 = 4500;
                }
                text(' ');
                if (t.active.level2 === 2) {
                  t.ucost2 = 25000;
                }
                text(' ');
                if (t.active.level2 === 3) {
                  t.ucost2 = 2000000;
                }
                text(' ');
                if (t.active.level2 === 4) {
                  t.ucost2 = -99;
                }
                text(' ');
              }
              text('  ');
              if (t.active.type === 40) {
                text(' ');
                if (t.active.level === 0) {
                  t.ucost = 500;
                }
                text(' ');
                if (t.active.level === 1) {
                  t.ucost = 2500;
                }
                text(' ');
                if (t.active.level === 2) {
                  t.ucost = -99;
                }
                text(' ');
                if (t.active.level2 === 0) {
                  t.ucost2 = 600;
                }
                text(' ');
                if (t.active.level2 === 1) {
                  t.ucost2 = -99;
                }
                text(' ');
              }
              text('  ');
              if (t.active.type === 42) {
                text(' ');
                if (t.active.level === 0) {
                  t.ucost = 5000;
                }
                text(' ');
                if (t.active.level === 1) {
                  t.ucost = -99;
                }
                text(' ');
                if (t.active.level2 === 0) {
                  t.ucost2 = 800;
                }
                text(' ');
                if (t.active.level2 === 1) {
                  t.ucost2 = 4500;
                }
                text(' ');
                if (t.active.level2 === 2) {
                  t.ucost2 = 25000;
                }
                text(' ');
                if (t.active.level2 === 3) {
                  t.ucost2 = 100000;
                }
                text(' ');
                if (t.active.level2 === 4) {
                  t.ucost2 = -99;
                }
                text(' ');
              }
              text('  ');
              t.libcount = 0;
              text(' ');
              s.liblevel = 0;
              text(' ');
              for (t.libcheck of values(s.mch)) {
                text(' ');
                if (t.libcheck.type === 42) {
                  text(' ');
                  t.libcount += 1;
                  text(' ');
                  if (t.libcheck.level2 >= s.liblevel) {
                    s.liblevel = t.libcheck.level2;
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text('  ');
              if (t.active.type === 44) {
                text(' ');
                if (t.active.level === 0) {
                  t.ucost = 5000;
                }
                text(' ');
                if (t.active.level === 1) {
                  t.ucost = 50000;
                }
                text(' ');
                if (t.active.level === 2) {
                  t.ucost = 50000;
                }
                text(' ');
                if (t.active.level === 3) {
                  t.ucost = -99;
                }
                text(' ');
                if (t.active.level2 === 0) {
                  t.ucost2 = 1200;
                }
                text(' ');
                if (t.active.level2 === 1) {
                  t.ucost2 = 4000;
                }
                text(' ');
                if (t.active.level2 === 2) {
                  t.ucost2 = 5000;
                }
                text(' ');
                if (t.active.level2 === 3) {
                  t.ucost2 = -99;
                }
                text(' ');
              }
              text('  ');
              if (t.active.type === 46) {
                text(' ');
                if (t.active.level === 0) {
                  t.ucost = 50000;
                }
                text(' ');
                if (t.active.level === 1) {
                  t.ucost = 200000;
                }
                text(' ');
                if (t.active.level >= 2) {
                  t.ucost = -99;
                }
                text(' ');
              }
              text('  ');
              if (t.active.type === 45) {
                text(' ');
                if (t.active.level === 0) {
                  t.ucost = 500;
                }
                text(' ');
                if (t.active.level === 1) {
                  t.ucost = -99;
                }
                text(' ');
              }
              text('  ');
            }
            text('  ');
            if (s.activeroom <= 90) {
              el('div', { class: 'paddfuck' }, () => {
                el('div', { class: 'headsign' }, () => {
                  if (s.activeroom === 0) {
                    text('Household info');
                  } else {
                    show(t.active.name, '_active.name');
                  }
                });
              });
              t.npcs = 0;
              t.okadd = false;
              for (t.testnpc of values(s.npc)) {
                text('     ');
                if (t.testnpc.state >= 1) {
                  text('         ');
                  t.npcs += 1;
                  text('     ');
                }
                text(' ');
              }
              text(' ');
              if (s.activeroom >= 1) {
                text(' ');
                include('HouseSlot');
                text(' ');
              } else {
                text(' ');
                if (s.repairhouse === true) {
                  text(' ');
                  t.rep = 1;
                  text(' ');
                  if (s.tech >= 60) {
                    t.rep += 1;
                  }
                  text(' ');
                  if (s.masterint >= 90) {
                    t.rep += 1;
                  }
                  text(' ');
                  if (s.artisan >= 90) {
                    t.rep += 1;
                  }
                  text(' ');
                  if (s.mctraiten >= 100) {
                    t.rep += 2;
                  }
                  html(
                    ' You spend an hour repairing your household. <br><div class="tex8px"><br></div><strong>' +
                      'Current Disrepair:</strong> ',
                  );
                  show(s.repairfester, '$repairfester');
                  text(' (-');
                  show(t.rep, '_rep');
                  text('). ');
                  t.ranne = random(1, 20);
                  text(' ');
                  if (t.ranne === 1 && s.artisan <= 59) {
                    s.artisan += 1;
                    html('<br><div class="tex8px"><br></div> Your <strong>Artisan skill (+1)</strong> has increased! ');
                  }
                  text(' ');
                  s.repairfester -= t.rep;
                  text(' ');
                  if (s.repairfester < 0) {
                    s.repairfester = 0;
                  }
                  text(' ');
                  if (s.effect === true) {
                    text(' ');
                    audio('hammerhit', 'play');
                    text(' ');
                  }
                  text(' ');
                  s.daycount += 10;
                  text(' ');
                  addhours(1);
                  text(' ');
                  s.stampoints -= 3;
                  text(' ');
                  s.masterfilth -= 2;
                  text(' ');
                  s.cash -= 2;
                  text(' ');
                  delete s.repairhouse;
                  text(' ');
                } else {
                  text(' ');
                  el('em', {}, () => {
                    html(
                      " Your home is a well-built pre-Severance house that's been in your family since before you were born.  <br>" +
                        '<div class="tex8px"><br></div> You\'ve currently occupied this building for ',
                    );
                    print(setup.formatNumber(s.days));
                    text(' days. There are ');
                    show(t.npcs, '_npcs');
                    html(' other people living here right now. <br><div class="tex8px"><br></div>');
                    if (s.repairfester <= 19) {
                      text('Your household is in a very good condition.');
                    }
                    text(' ');
                    if (s.repairfester >= 20 && s.repairfester <= 59) {
                      text(
                        "There's some repair work that needs to be done but the state of your household is pretty good overall. ",
                      );
                    }
                    text(' ');
                    if (s.repairfester >= 60 && s.repairfester <= 99) {
                      text(
                        'Your household is in need of repairs – there are missing tiles, broken windows and worn floors that negatively affects your Influence.',
                      );
                    }
                    text(' ');
                    if (s.repairfester >= 100) {
                      text('Your household is very run-down and in dire need of repairs! ');
                    }
                    text(' ');
                    if (s.repairfester >= 20) {
                      text('(Disrepair: ');
                      show(s.repairfester, '$repairfester');
                      text(').');
                    }
                    text(' ');
                  });
                  text(' ');
                }
                text(' ');
              }
              el('div', { class: 'houseactions<<if _active.type is 46>> raana-classroom-scroll<</if>>' }, () => {
                el('div', { class: 'row' }, () => {
                  el('div', { class: 'vendorleft ulsmall' }, () => {
                    html('<div class="signvendor">ACTIONS</div><br>');
                    if (s.activeroom >= 1) {
                      text(' ');
                      if (s.event === 0 && s.event2 === 0 && s.inputname !== true && s.furnadd !== 1) {
                        text('  ');
                        if (t.active.type === 0) {
                          text(' ');
                          if (s.action2 === 0) {
                            text(' ');
                            if (s.activeroom <= 18) {
                              text(' ');
                              link('Private room', 'House2', () => {
                                s.action2 = 1;
                              });
                              html('<div class="tex9px"><br></div>');
                            }
                            text(' ');
                            link('Library', 'House2', () => {
                              s.action2 = 2;
                            });
                            html('<div class="tex9px"><br></div>');
                            if (s.activeroom >= 20 && s.activeroom <= 22) {
                              text(' ');
                              link('Holding cell', 'House2', () => {
                                s.action2 = 3;
                              });
                              html('<div class="tex9px"><br></div>');
                            }
                            text(' ');
                            if (s.officetime === true && s.npc.av7.state >= 1 && s.nicpower === undefined) {
                              text(' ');
                              link('News office', 'House2', () => {
                                s.action2 = 4;
                              });
                              html('<div class="tex9px"><br></div>');
                            }
                            text(' ');
                          } else {
                            text(' ');
                            if (s.action2 === 1) {
                              t.ucost = 500;
                              t.newname = 'Bedroom';
                              t.type = 40;
                            }
                            text(' ');
                            if (s.action2 === 2) {
                              t.ucost = 15000;
                              t.newname = 'Library';
                              t.type = 42;
                            }
                            text(' ');
                            if (s.action2 === 3) {
                              t.ucost = 1000;
                              t.newname = 'Holding cell';
                              t.type = 45;
                            }
                            text(' ');
                            if (s.action2 === 4) {
                              t.ucost = 10000;
                              t.newname = 'News office';
                              t.type = 36;
                            }
                            text(' ');
                            if (s.upact >= 1) {
                              text(' Are you sure you want to install  ');
                              if (t.type === 40) {
                                html('<strong>a Private room</strong>');
                              }
                              text(' ');
                              if (t.type === 42) {
                                html('<strong>a Library</strong>');
                              }
                              text(' ');
                              if (t.type === 45) {
                                html('<strong>a Holding cell</strong>');
                              }
                              text(' ');
                              if (t.type === 36) {
                                html('<strong>a News office</strong>');
                              }
                              html(' in this room? <br><br><strong>Cost:</strong> $');
                              print(setup.formatNumber(t.ucost));
                              html('<br><br>');
                            } else {
                              html(' <strong>You cannot upgrade your <br> home anymore today!</strong> ');
                              t.nocon = true;
                              text(' ');
                            }
                            text(' ');
                            t.newcom = true;
                            text('  ');
                          }
                          text(' ');
                        }
                        text('   ');
                        if (t.active.type === 30) {
                          text(' ');
                          if (t.ucost !== -99) {
                            link('upgrade', 'House2', () => {
                              s.event = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          link('add furniture', 'House2', () => {
                            s.furnadd = 1;
                          });
                          html('<div class="tex9px"><br></div>');
                        }
                        text('   ');
                        if (t.active.type === 31) {
                          text(' ');
                          if (t.ucost !== -99) {
                            link('upgrade', 'House2', () => {
                              s.event = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          if (t.ucost2 !== -99) {
                            link('add appliances', 'House2', () => {
                              s.event2 = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          link('add furniture', 'House2', () => {
                            s.furnadd = 1;
                          });
                          html('<div class="tex9px"><br></div>');
                        }
                        text('   ');
                        if (t.active.type === 32) {
                          text(' ');
                          if (t.ucost !== -99) {
                            link('upgrade', 'House2', () => {
                              s.event = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          link('add furniture', 'House2', () => {
                            s.furnadd = 1;
                          });
                          html('<div class="tex9px"><br></div>');
                          if (
                            s.npc.av45.dayblock === 32 &&
                            s.npc.av45.state >= 1 &&
                            s.quest_stacey >= 1 &&
                            s.quest_stacey <= 99 &&
                            s.helpstacey === undefined
                          ) {
                            text(' ');
                            link('Help Stacey', 'House2', () => {
                              s.helpstacey = 1;
                            });
                            html('<div class="tex9px"><br></div>');
                          }
                          text(' ');
                        }
                        text('   ');
                        if (t.active.type === 33) {
                          text(' ');
                          if (t.ucost !== -99) {
                            link('upgrade', 'House2', () => {
                              s.event = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          if (t.ucost2 !== -99) {
                            link('add appliances', 'House2', () => {
                              s.event2 = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          link('add furniture', 'House2', () => {
                            s.furnadd = 1;
                          });
                          html('<div class="tex9px"><br></div>');
                        }
                        text('   ');
                        if (t.active.type === 34) {
                          text(' ');
                          if (t.ucost !== -99) {
                            link('upgrade', 'House2', () => {
                              s.event = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          if (t.ucost2 !== -99) {
                            link('add appliances', 'House2', () => {
                              s.event2 = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          link('add furniture', 'House2', () => {
                            s.furnadd = 1;
                          });
                          html('<div class="tex9px"><br></div>');
                        }
                        text('   ');
                        if (t.active.type === 35) {
                          text(' ');
                          if (t.ucost !== -99) {
                            link('upgrade', 'House2', () => {
                              s.event = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          if (t.ucost2 !== -99) {
                            link('add decor', 'House2', () => {
                              s.event2 = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          link('add furniture', 'House2', () => {
                            s.furnadd = 1;
                          });
                          html('<div class="tex9px"><br></div>');
                        }
                        text('   ');
                        if (t.active.type === 36) {
                          text(' ');
                          if (s.adpos !== 1) {
                            text(' ');
                            if (t.ucost !== -99) {
                              link('upgrade', 'House2', () => {
                                s.event = 1;
                              });
                            } else {
                              html('<p class="ulsmallselect">Max!</p>');
                            }
                            html('<div class="tex9px"><br></div>');
                            if (t.ucost2 !== -99) {
                              link('upgrade tech', 'House2', () => {
                                s.event2 = 1;
                              });
                            } else {
                              html('<p class="ulsmallselect">Max!</p>');
                            }
                            text(' ');
                            if (s.adpos !== 1 && t.active.level2 >= 2) {
                              html('<div class="tex9px"><br></div>');
                              link('force politics', 'House2', () => {
                                s.adpos = 1;
                              });
                            }
                            html('<div class="tex9px"><br></div>');
                            link('add furniture', 'House2', () => {
                              s.furnadd = 1;
                            });
                            html('<div class="tex9px"><br></div>');
                          } else {
                            text(' ');
                            link('clear', 'House2', () => {
                              s.forcepol = 0;
                            });
                            text(' ');
                            if (s.forcepol !== 2) {
                              link('Democratic', 'House2', () => {
                                s.forcepol = 2;
                              });
                            } else {
                              html('<p class="ulsmallselect">Democratic</p>');
                            }
                            text(' ');
                            if (s.forcepol !== 3) {
                              link('Authoritarian', 'House2', () => {
                                s.forcepol = 3;
                              });
                            } else {
                              html('<p class="ulsmallselect">Authoritarian</p>');
                            }
                            text(' ');
                            if (s.forcepol !== 4) {
                              link('Libertarian', 'House2', () => {
                                s.forcepol = 4;
                              });
                            } else {
                              html('<p class="ulsmallselect">Libertarian</p>');
                            }
                            text(' ');
                            if (s.forcepol !== 5) {
                              link('Rebel', 'House2', () => {
                                s.forcepol = 5;
                              });
                            } else {
                              html('<p class="ulsmallselect">Rebel</p>');
                            }
                            text(' ');
                            if (s.forcepol !== 6) {
                              link('Anarchist', 'House2', () => {
                                s.forcepol = 6;
                              });
                            } else {
                              html('<p class="ulsmallselect">Anarchist</p>');
                            }
                            html('<div class="tex9px"><br></div><br>');
                            link('back', 'House2', () => {
                              s.adpos = 0;
                            });
                            text(' ');
                            t.noren = true;
                            text(' ');
                          }
                          text(' ');
                        }
                        text('   ');
                        if (t.active.type === 40) {
                          text(' ');
                          if (t.ucost !== -99) {
                            link('upgrade', 'House2', () => {
                              s.event = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          if (t.active.setting2 === 0) {
                            text(' ');
                            link('relations (off)', 'House2', () => {
                              t.active.setting2 = 1;
                            });
                            text(' ');
                          } else {
                            text(' ');
                            link('relations (on)', 'House2', () => {
                              t.active.setting2 = 0;
                            });
                            text(' ');
                          }
                          html('<div class="tex9px"><br></div>');
                          if (s.viewocc === undefined) {
                            text(' ');
                            link('view occupants', 'House2', () => {
                              s.viewocc = true;
                            });
                            text(' ');
                          } else {
                            text(' ');
                            link('hide occupants', 'House2');
                            text(' ');
                          }
                          html('<div class="tex9px"><br></div>');
                          link('add furniture', 'House2', () => {
                            s.furnadd = 1;
                          });
                          html('<div class="tex9px"><br></div>');
                        }
                        text('   ');
                        if (t.active.type === 42) {
                          text(' ');
                          if (t.ucost !== -99) {
                            link('Decorate', 'House2', () => {
                              s.event = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Decorated!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          if (t.ucost2 !== -99) {
                            link('add collection', 'House2', () => {
                              s.event2 = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          link('add furniture', 'House2', () => {
                            s.furnadd = 1;
                          });
                          html('<div class="tex9px"><br></div>');
                        }
                        text('   ');
                        if (t.active.type === 44) {
                          text(' ');
                          if (t.active.level === 0) {
                            link('Renovate', 'House2', () => {
                              s.event = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Renovated!</p>');
                          }
                          text(' ');
                          if (t.active.level === 1) {
                            html('<div class="tex9px"><br></div>');
                            link('upgrade', 'House2', () => {
                              s.event = 1;
                              s.bigdormscoming = true;
                            });
                          }
                          text(' ');
                          if (t.active.level === 2) {
                            html('<div class="tex9px"><br></div>');
                            link('upgrade', 'House2', () => {
                              s.event = 1;
                              s.bigdormscoming2 = true;
                            });
                          }
                          text(' ');
                          if (t.active.level === 3) {
                            html('<div class="tex9px"><br></div><p class="ulsmallselect">Upgraded!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          if (t.ucost2 !== -99) {
                            link('add appliances', 'House2', () => {
                              s.event2 = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          link('add furniture', 'House2', () => {
                            s.furnadd = 1;
                          });
                          html('<div class="tex9px"><br></div>');
                        }
                        text('   ');
                        if (t.active.type === 46) {
                          text(' ');
                          if (t.active.level === 0) {
                            text(' ');
                            link('Build classroom ($50,000)', 'House2', () => {
                              s.event = 1;
                            });
                            html('<div class="tex9px"><br></div>');
                          } else if (t.active.level === 1) {
                            text(' ');
                            link('Upgrade classroom ($200,000)', 'House2', () => {
                              s.event = 1;
                            });
                            html('<div class="tex9px"><br></div>');
                            if (s.viewstudents === undefined) {
                              text(' ');
                              link('View students', 'House2', () => {
                                s.viewstudents = true;
                              });
                              text(' ');
                            } else {
                              text(' ');
                              link('Hide students', 'House2');
                              text(' ');
                            }
                            html('<div class="tex9px"><br></div>');
                            link('Add furniture', 'House2', () => {
                              s.furnadd = 1;
                            });
                            html('<div class="tex9px"><br></div>');
                            if (s.classroomSetupMenu !== true) {
                              text(' ');
                              link('Class Setup', 'House2', () => {
                                s.classroomSetupMenu = true;
                              });
                              text(' ');
                            } else {
                              text(' ');
                              link('Back', 'House2', () => {
                                s.classroomSetupMenu = false;
                              });
                              text(' ');
                            }
                            html('<div class="tex9px"><br></div>');
                            if (s.daycount < 150 && t.active.assistday !== s.days) {
                              text(' ');
                              link("Assist today's class", 'House2', () => {
                                s.classroomAssistNow = true;
                              });
                              text(' ');
                            } else if (t.active.assistday === s.days) {
                              html('<p class="ulsmallselect">Class assisted today (+5)</p>');
                            } else {
                              html('<p class="ulsmallused">Class already ended (15:00)</p>');
                            }
                            html('<div class="tex9px"><br></div>');
                          } else {
                            html('<p class="ulsmallselect">Upgraded!</p><div class="tex9px"><br></div>');
                            if (s.viewstudents === undefined) {
                              text(' ');
                              link('View students', 'House2', () => {
                                s.viewstudents = true;
                              });
                              text(' ');
                            } else {
                              text(' ');
                              link('Hide students', 'House2');
                              text(' ');
                            }
                            html('<div class="tex9px"><br></div>');
                            link('Add furniture', 'House2', () => {
                              s.furnadd = 1;
                            });
                            html('<div class="tex9px"><br></div>');
                            if (s.classroomSetupMenu !== true) {
                              text(' ');
                              link('Class Setup', 'House2', () => {
                                s.classroomSetupMenu = true;
                              });
                              text(' ');
                            } else {
                              text(' ');
                              link('Back', 'House2', () => {
                                s.classroomSetupMenu = false;
                              });
                              text(' ');
                            }
                            html('<div class="tex9px"><br></div>');
                            if (s.daycount < 150 && t.active.assistday !== s.days) {
                              text(' ');
                              link("Assist today's class", 'House2', () => {
                                s.classroomAssistNow = true;
                              });
                              text(' ');
                            } else if (t.active.assistday === s.days) {
                              html('<p class="ulsmallselect">Class assisted today (+5)</p>');
                            } else {
                              html('<p class="ulsmallused">Class already ended (15:00)</p>');
                            }
                            html('<div class="tex9px"><br></div>');
                          }
                          text(' ');
                        }
                        text('   ');
                        if (t.active.type === 45) {
                          text(' ');
                          if (t.ucost !== -99) {
                            link('upgrade', 'House2', () => {
                              s.event = 1;
                            });
                          } else {
                            html('<p class="ulsmallselect">Max!</p>');
                          }
                          html('<div class="tex9px"><br></div>');
                          link('add furniture', 'House2', () => {
                            s.furnadd = 1;
                          });
                          html('<div class="tex9px"><br></div>');
                        }
                        text('  ');
                        if (t.active.type >= 1) {
                          text(' ');
                          t.occok = true;
                          text(' ');
                          for (t.checkoc of values(s.npc)) {
                            text(' ');
                            if (t.checkoc.sleep === s.activeroom) {
                              t.occok = false;
                            }
                            text(' ');
                          }
                          text(' ');
                          if (t.active.type === 45 && t.active.occ >= 1) {
                            t.occok = false;
                          }
                          text(' ');
                          if (
                            t.active.type !== 10 &&
                            s.activeroom >= 11 &&
                            t.occok === true &&
                            t.active.type !== 36 &&
                            t.active.type !== 46
                          ) {
                            text(' ');
                            link('clear', 'House2', () => {
                              s.event = 99;
                            });
                            html('<div class="tex9px"><br></div>');
                          }
                          text(' ');
                          if (t.noren !== true) {
                            text(' ');
                            link('Rename', 'House2', () => {
                              s.inputname = true;
                            });
                            text(' ');
                          }
                          text(' ');
                        }
                        text('  ');
                      }
                      text(' ');
                      if (s.furnadd === 1) {
                        text(' ');
                        if (t.active.type === 46) {
                          text('  ');
                          t.classSofas = t.active.furn1 + t.active.furn2;
                          html(' <strong>SOFAS</strong> (');
                          show(t.classSofas, '_classSofas');
                          text(' / 2) ');
                          if (t.classSofas >= 2) {
                            html('<p class="ulsmallselect">Sofas (max)</p>');
                          } else {
                            text(' ');
                            if (s.ownsofa1 >= 1) {
                              link('Add Sofa', 'House2', () => {
                                s.ownsofa1 -= 1;
                                t.active.furn1 += 1;
                              });
                            } else {
                              html('<p class="ulsmallused">Sofa (none available)</p>');
                            }
                            text(' ');
                            if (s.ownsofa2 >= 1) {
                              link('Add Luxury sofa', 'House2', () => {
                                s.ownsofa2 -= 1;
                                t.active.furn2 += 1;
                              });
                            } else {
                              html('<p class="ulsmallused">Luxury sofa (none available)</p>');
                            }
                            text(' ');
                          }
                          html('<div class="tex9px"><br></div><strong>ARM CHAIRS</strong> (');
                          show(t.active.furn3, '_active.furn3');
                          text(' / 2) ');
                          if (t.active.furn3 >= 2) {
                            html('<p class="ulsmallselect">Arm chairs (max)</p>');
                          } else if (s.owngchair >= 1) {
                            text(' ');
                            link('Add arm chair', 'House2', () => {
                              s.owngchair -= 1;
                              t.active.furn3 += 1;
                            });
                            text(' ');
                          } else {
                            html('<p class="ulsmallused">Arm chair (none available)</p>');
                          }
                          html('<div class="tex9px"><br></div><strong>BOOK SHELVES</strong> (');
                          show(t.active.furn4, '_active.furn4');
                          text(' / 4) ');
                          if (t.active.furn4 >= 4) {
                            html('<p class="ulsmallselect">Book shelves (max)</p>');
                          } else if (s.ownshelf >= 1) {
                            text(' ');
                            link('Add book shelf', 'House2', () => {
                              s.ownshelf -= 1;
                              t.active.furn4 += 1;
                            });
                            text(' ');
                          } else {
                            html('<p class="ulsmallused">Book shelf (none available)</p>');
                          }
                          text(' ');
                        } else {
                          text(' ');
                          if (s.ownsofa1 >= 1 && t.furn12ok === true && t.active.furn1 === 0 && t.active.furn2 === 0) {
                            link('Sofa', 'House2', () => {
                              s.ownsofa1 -= 1;
                              t.active.furn1 += 1;
                            });
                          }
                          text(' ');
                          if (t.active.furn1 >= 1) {
                            html('<p class="ulsmallselect">Sofa</p>');
                          }
                          text(' ');
                          if (t.active.furn2 >= 1 && t.active.furn1 === 0) {
                            html('<p class="ulsmallused">sofa</p>');
                          }
                          text(' ');
                          if (s.ownsofa2 >= 1 && t.furn12ok === true && t.active.furn2 === 0 && t.active.furn1 === 0) {
                            link('Luxury sofa', 'House2', () => {
                              s.ownsofa2 -= 1;
                              t.active.furn2 += 1;
                            });
                          }
                          text(' ');
                          if (t.active.furn2 >= 1) {
                            html('<p class="ulsmallselect">Luxury sofa</p>');
                          }
                          text(' ');
                          if (t.active.furn1 >= 1 && t.active.furn2 === 0) {
                            html('<p class="ulsmallused">Luxury sofa</p>');
                          }
                          text(' ');
                          if (s.owngchair >= 1 && t.furn3ok >= 1 && t.active.furn3 <= 2) {
                            link('arm chair', 'House2', () => {
                              s.owngchair -= 1;
                              t.active.furn3 += 1;
                            });
                          }
                          text(' ');
                          if (t.active.furn3 >= 3) {
                            html('<p class="ulsmallselect">arm chair (max)</p>');
                          }
                          text(' ');
                          if (s.ownshelf >= 1 && t.furn4ok >= 1 && t.active.furn4 < t.furn4ok) {
                            link('book Shelf', 'House2', () => {
                              s.ownshelf -= 1;
                              t.active.furn4 += 1;
                            });
                          }
                          text(' ');
                          if (t.active.furn4 >= t.furn4ok) {
                            html('<p class="ulsmallselect">book s. (max)</p>');
                          }
                          text(' ');
                          if (s.ownapeskull >= 1 && t.furn11ok === true) {
                            link('beryll skull', 'House2', () => {
                              s.ownapeskull -= 1;
                              t.active.furn11 += 1;
                            });
                          }
                          text(' ');
                          if (s.owndinnerset >= 1 && t.furn5ok === true && t.active.furn5 <= 0) {
                            link('dinner table', 'House2', () => {
                              s.owndinnerset -= 1;
                              t.active.furn5 += 1;
                            });
                          }
                          text(' ');
                          if (t.active.furn5 >= 1) {
                            html('<p class="ulsmallselect">dinner table</p>');
                          }
                          text(' ');
                          if (s.ownbed1 >= 1 && t.furn6ok >= 1 && t.active.furn6 < t.furn6ok && t.active.furn13 <= 0) {
                            link('single bed', 'House2', () => {
                              s.ownbed1 -= 1;
                              t.active.furn6 += 1;
                            });
                          }
                          text(' ');
                          if (t.active.furn6 >= t.furn6ok) {
                            html('<p class="ulsmallselect">beds (max)</p>');
                          }
                          text(' ');
                          if (s.ownbed2 >= 1 && t.furn7ok >= 1 && t.active.furn7 < t.furn7ok && t.active.furn13 <= 0) {
                            link('double bed', 'House2', () => {
                              s.ownbed2 -= 1;
                              t.active.furn7 += 1;
                            });
                          }
                          text(' ');
                          if (t.active.furn7 >= 1) {
                            html('<p class="ulsmallselect">d. bed (max)</p>');
                          }
                          text(' ');
                          if (
                            s.ownmegabed >= 1 &&
                            t.furn13ok >= 1 &&
                            t.active.furn13 < t.furn13ok &&
                            t.active.furn7 <= 0 &&
                            t.active.furn6 <= 0
                          ) {
                            link('mega bed', 'House2', () => {
                              s.ownmegabed -= 1;
                              t.active.furn13 += 1;
                            });
                          }
                          text(' ');
                          if (t.active.furn13 >= 1) {
                            html('<p class="ulsmallselect">mega bed (max)</p>');
                          }
                          text(' ');
                          if (s.owntwins >= 1 && t.furn14ok >= 1 && t.active.furn14 < t.furn14ok) {
                            link('the twins', 'House2', () => {
                              s.owntwins -= 1;
                              t.active.furn14 += 1;
                            });
                          }
                          text(' ');
                          if (s.owndesk >= 1 && t.furn8ok === true && t.active.furn8 <= 0) {
                            link('work desk', 'House2', () => {
                              s.owndesk -= 1;
                              t.active.furn8 += 1;
                            });
                          }
                          text(' ');
                          if (t.active.furn8 >= 1) {
                            html('<p class="ulsmallselect">work desk</p>');
                          }
                          text(' ');
                          if (s.ownartifact3 >= 1 && t.furn9ok === true && t.active.furn9 <= 9) {
                            link('Rare artifact', 'House2', () => {
                              s.ownartifact3 -= 1;
                              t.active.furn9 += 1;
                            });
                          }
                          text(' ');
                          if (t.active.furn9 >= 10) {
                            html('<p class="ulsmallselect">rare artifact</p>');
                          }
                          text(' ');
                          if (s.ownart >= 1 && t.active.furn10 <= 5) {
                            link('Art', 'House2', () => {
                              s.ownart -= 1;
                              t.active.furn10 += 1;
                            });
                          }
                          text(' ');
                          if (t.active.furn10 >= 6) {
                            html('<p class="ulsmallselect">Art (max)</p>');
                          }
                          text(' ');
                        }
                        text(' ');
                      }
                      text('  ');
                      if (s.event >= 1 && s.event <= 98 && s.event !== 97) {
                        text(' ');
                        if (s.upact >= 1) {
                          text(' ');
                          el('strong', {}, () => {
                            html('Are you sure you want to <br>');
                            if (t.active.type === 46 && t.active.level === 0) {
                              text('build');
                            } else {
                              text('upgrade');
                            }
                            text(' "');
                            show(t.active.name, '_active.name');
                            text('"?');
                          });
                          html('<br><br><strong>Cost:</strong> $');
                          print(setup.formatNumber(t.ucost));
                          text(' ');
                          if (s.bigdormscoming === true) {
                            html(
                              '<br><br><strong>NOTE!</strong><br><em><strong> This action will increase<br>' +
                                " your household's NPC cap<br> to 80! </strong></em> ",
                            );
                            delete s.bigdormscoming;
                            text(' ');
                          }
                          text(' ');
                          if (s.bigdormscoming2 === true) {
                            html(
                              '<br><br><strong>NOTE!</strong><br><em><strong> This action will increase<br>' +
                                " your household's NPC cap<br> to 96! </strong></em> ",
                            );
                            delete s.bigdormscoming2;
                            text(' ');
                          }
                          text(' ');
                        } else {
                          html(' <strong>You cannot upgrade your <br> home anymore today!</strong> ');
                          t.nocon = true;
                          text(' ');
                        }
                        text(' ');
                        t.lvl1com = true;
                        text(' ');
                      }
                      text('   ');
                      if (s.event2 >= 1) {
                        text(' ');
                        if (s.upact >= 1) {
                          text(' ');
                          el('strong', {}, () => {
                            html('Are you sure you want to <br>upgrade "');
                            show(t.active.name, '_active.name');
                            text('"?');
                          });
                          html('<br><br><strong>Cost:</strong> $');
                          print(setup.formatNumber(t.ucost2));
                          text(' ');
                        } else {
                          html(' <strong>You cannot upgrade your <br> home anymore today!</strong> ');
                          t.nocon = true;
                          text(' ');
                        }
                        text(' ');
                        t.lvl2com = true;
                        text(' ');
                      }
                      text('   ');
                      if (s.event === 99) {
                        text(' ');
                        el('strong', {}, () => {
                          html('Are you sure you want to <br>demolish "');
                          show(t.active.name, '_active.name');
                          text('"?');
                        });
                        html('<br><br>');
                        if (t.active.type === 1) {
                          html('<strong>Yield:</strong> +145 Wood');
                        }
                        text(' ');
                        t.demcom = true;
                        text(' ');
                      }
                      text('   ');
                      if (
                        t.active.type === 32 &&
                        s.event === 0 &&
                        s.event2 === 0 &&
                        s.inputname !== true &&
                        s.furnadd !== 1
                      ) {
                        html('<br>');
                        if (s.quest_oldone === 1) {
                          el('center', {}, () => {
                            html('<strong>CLUES</strong>');
                            el('div', { class: 'center lighthover' }, () => {
                              link('Mysterious book', 'House2', () => {
                                s.quest_oldone = 2;
                                s.ownprowler = 1;
                                s.addingbook = 1;
                              });
                            });
                          });
                          t.clues = 1;
                        }
                        text(' ');
                        if (s.ownblackstone === 1) {
                          el('center', {}, () => {
                            if (t.clues === undefined) {
                              html('<strong>CLUES</strong>');
                            }
                            el('div', { class: 'center lighthover' }, () => {
                              link('raxior stone', 'House2', () => {
                                s.viewraxior = true;
                              });
                            });
                          });
                          t.clues = 1;
                        }
                        text(' ');
                        t.showboe = true;
                        text(' ');
                        include('InHold');
                        text('  ');
                      }
                      text(' ');
                    }
                    text('   ');
                    if (s.activeroom === 0) {
                      text(' ');
                      link('modules', 'House2', () => {
                        s.activeroom = 99;
                      });
                      html('<div class="tex9px"><br></div>');
                      link('statistics', 'House2', () => {
                        s.activeroom = 98;
                      });
                      html('<div class="tex9px"><br></div>');
                      if (s.ownbrobook2 >= 2) {
                        text(' ');
                        link('Rename', 'House2', () => {
                          s.inputname2 = true;
                        });
                        html('<div class="tex9px"><br></div>');
                      }
                      text(' ');
                      if (s.incense === 0) {
                        text(' ');
                        if (s.cash >= 5) {
                          link('incense ($5)', 'House2', () => {
                            s.incense = 1;
                            s.cash -= 5;
                          });
                        } else {
                          html('<p class="ulsmallused">incense ($5)</p>');
                        }
                        text(' ');
                      } else {
                        html('<p class="ulsmallselect">incense (active!)</p>');
                      }
                      html('<div class="tex9px"><br></div>');
                      if (s.repairfester >= 3 && s.stampoints >= 5 && s.daycount <= 220) {
                        text(' ');
                        link('Repair (-$2)', 'House2', () => {
                          s.repairhouse = true;
                        });
                        html('<div class="tex9px"><br></div>');
                      } else if (s.daycount >= 221) {
                        html('<p class="ulsmallused">too late!</p>');
                      } else if (s.stampoints <= 4) {
                        html('<p class="ulsmallused">too tired!</p>');
                      }
                      text('  ');
                    }
                  });
                  el('div', { class: 'vendorleft' }, () => {
                    html('<div class="signvendor">EFFECTS</div>');
                    if (s.activeroom >= 1) {
                      text('  ');
                      if (t.active.type === 30) {
                        html('<br>');
                        t.good = t.active.level;
                        t.influ = -2;
                        if (t.active.level >= 1) {
                          t.influ = 0;
                        }
                        if (t.active.level >= 2) {
                          t.influ = 1;
                        }
                        if (t.active.level >= 3) {
                          t.influ = 2;
                        }
                        if (t.active.furn10 >= 3) {
                          t.good += 1;
                        }
                        html('<strong>FROM ROOM</strong>');
                        el('div', { class: 'left padd50left' }, () => {
                          el('li', {}, () => {
                            html('<strong>Contentment:</strong> +');
                            show(t.good, '_good');
                            text('/day.');
                          });
                          el('li', {}, () => {
                            html('<strong>Influence:</strong> ');
                            if (t.influ >= 0) {
                              text('+');
                            }
                            show(t.influ, '_influ');
                            text('/day.');
                          });
                        });
                        html('<br>');
                      }
                      text('   ');
                      if (t.active.type === 31) {
                        html('<br>');
                        t.stam = -2;
                        if (t.active.level >= 1) {
                          t.stam += 2;
                        }
                        if (t.active.level >= 2) {
                          t.stam += 1;
                        }
                        if (t.active.level2 >= 2) {
                          t.stam += 1;
                        }
                        if (t.active.level2 >= 2) {
                          t.stam += 2;
                        }
                        html('<strong>FROM ROOM</strong>');
                        el('div', { class: 'left padd50left' }, () => {
                          el('li', {}, () => {
                            html('<strong>Stamina points:</strong> ');
                            if (t.stam >= 0) {
                              text('+');
                            }
                            show(t.stam, '_stam');
                            text('/night.');
                          });
                          el('li', {}, () => {
                            html('<strong>Occupants:</strong> You');
                            for (t.occy of values(s.npc)) {
                              if (t.occy.sleep === 1 && t.occy.state >= 1) {
                                text(', ');
                                show(t.occy.girlname, '_occy.girlname');
                                text(' ');
                                show(t.occy.last, '_occy.last');
                              }
                            }
                            text('.');
                          });
                        });
                        html('<br>');
                      }
                      text('   ');
                      if (t.active.type === 32) {
                        html('<br>');
                        t.edu = 0;
                        if (t.active.furn4 >= 2) {
                          t.edu += 1;
                        }
                        if (t.active.furn4 >= 4) {
                          t.edu += 1;
                        }
                        if (t.active.furn9 >= 2) {
                          t.edu += 1;
                        }
                        if (t.active.furn9 >= 4) {
                          t.edu += 1;
                        }
                        if (t.active.furn9 >= 6) {
                          t.edu += 1;
                        }
                        if (t.active.furn9 >= 8) {
                          t.edu += 1;
                        }
                        if (t.active.furn9 >= 10) {
                          t.edu += 1;
                        }
                        t.edu *= 0.1;
                        t.edu = Number(t.edu.toFixed(2));
                        html('<strong>FROM ROOM</strong>');
                        el('div', { class: 'left padd50left' }, () => {
                          el('li', {}, () => {
                            hovertip(
                              () => {
                                html(
                                  'The chance for household members <br>to score a +1 bonus to either<br>' +
                                    ' Academics, Administration or Science.',
                                );
                              },
                              () => {
                                html('<strong>Education:</strong>');
                              },
                            );
                            text(' ');
                            show(t.edu, '_edu');
                            text('%/day');
                          });
                        });
                        html('<br>');
                      }
                      text('   ');
                      if (t.active.type === 33) {
                        html('<br>');
                        t.con = 0;
                        t.dep = 0;
                        t.influ = 0;
                        if (t.active.level <= 0) {
                          t.dep = 1;
                          t.influ -= 1;
                        }
                        if (t.active.level >= 2) {
                          t.con += 1;
                        }
                        if (t.active.level2 >= 2) {
                          t.con += 1;
                        }
                        if (t.active.level2 >= 3) {
                          t.influ += 1;
                          t.con += 1;
                        }
                        html('<strong>FROM ROOM</strong>');
                        el('div', { class: 'left padd50left' }, () => {
                          el('li', {}, () => {
                            html('<strong>Contentment:</strong> +');
                            show(t.con, '_con');
                            text('/day.');
                          });
                          el('li', {}, () => {
                            html('<strong>Influence:</strong> ');
                            if (t.influ >= 0) {
                              text('+');
                            }
                            show(t.influ, '_influ');
                            text('/day.');
                          });
                          el('li', {}, () => {
                            html('<strong>Depravity:</strong> ');
                            if (t.dep >= 0) {
                              text('+');
                            }
                            show(t.dep, '_dep');
                            text('/day.');
                          });
                        });
                        html('<br>');
                      }
                      text('   ');
                      if (t.active.type === 34) {
                        html('<br>');
                        t.con = 0;
                        t.influ = 0;
                        if (t.active.level <= 0) {
                          t.influ = -1;
                        }
                        if (t.active.level >= 1) {
                          t.con += 1;
                        }
                        if (t.active.level >= 2) {
                          t.con += 1;
                          t.influ += 1;
                        }
                        if (t.active.level2 >= 2) {
                          t.con += 1;
                          t.influ += 1;
                        }
                        if (t.active.level2 >= 3) {
                          t.influ += 2;
                        }
                        html('<strong>FROM ROOM</strong>');
                        el('div', { class: 'left padd50left' }, () => {
                          el('li', {}, () => {
                            html('<strong>Contentment:</strong> +');
                            show(t.con, '_con');
                            text('/day.');
                          });
                          el('li', {}, () => {
                            html('<strong>Influence:</strong> ');
                            if (t.influ >= 0) {
                              text('+');
                            }
                            show(t.influ, '_influ');
                            text('/day.');
                          });
                        });
                        html('<br>');
                      }
                      text('   ');
                      if (t.active.type === 35) {
                        html('<br>');
                        t.chanceb = 0;
                        t.corr = 0;
                        if (t.active.level >= 1) {
                          t.chanceb += 6;
                        }
                        if (t.active.level2 >= 1) {
                          t.chanceb += 1;
                          t.corr += 2;
                        }
                        if (t.active.level2 >= 2) {
                          t.chanceb += 1;
                          t.corr += 2;
                        }
                        html('<strong>FROM ROOM</strong>');
                        el('div', { class: 'left padd50left' }, () => {
                          el('li', {}, () => {
                            hovertip(
                              () => {
                                html('This bonus is applied <br>to all bondage rolls in <br>the training room.');
                              },
                              () => {
                                html('<strong>Chance bonus:</strong>');
                              },
                            );
                            text(' +');
                            show(t.chanceb, '_chanceb');
                            text('/day.');
                          });
                          el('li', {}, () => {
                            hovertip(
                              () => {
                                html(
                                  'The chance for a bonded<br>NPC to score a +1 Corruption boost<br>while staying here overnight.',
                                );
                              },
                              () => {
                                html('<strong>Night Corruption:</strong>');
                              },
                            );
                            text(' ');
                            if (t.influ >= 0) {
                              text('+');
                            }
                            show(t.corr, '_corr');
                            text('%/day.');
                          });
                        });
                        html('<br>');
                      }
                      text('   ');
                      if (t.active.type === 36) {
                        text('  ');
                        include('NicPol');
                        html('<br>');
                        t.activeblock = true;
                        include('Economy2');
                        t.power = 0;
                        t.influ = 0;
                        if (s.nicpower >= -200) {
                          t.power += s.nicpower;
                        }
                        if (t.active.level2 >= 1) {
                          t.power += 5;
                        }
                        if (t.active.level2 >= 2) {
                          t.power += 15;
                        }
                        if (t.active.level2 >= 3) {
                          t.power += 50;
                        }
                        if (t.active.level2 >= 4) {
                          t.power += 500;
                          t.influ += 5;
                        }
                        if (s.npc.av7.dayblock === 8) {
                          t.oknews = true;
                        }
                        if (s.nicpower >= -100 && s.npc.av7.dayblock === 999) {
                          t.oknews = true;
                        }
                        el('center', {}, () => {
                          if (t.oknews === true) {
                            text(' ');
                            hovertip(
                              () => {
                                html(
                                  '<strong>Neutral:</strong> Random.<br><strong>Anarchist:</strong> Control(-1), Corruption(+).<br>' +
                                    '<strong>Authoritarian:</strong> Control(+).<br><strong>Democratic:</strong> Prosperity(+).<br>' +
                                    '<strong>Libertarian:</strong> Prosperity(+), Corruption(-).<br><strong>Rebel:</strong> Control(-1). ',
                                );
                              },
                              () => {
                                html('<div class="red"><strong>POLITICAL AFFILIATION</strong></div>');
                              },
                            );
                            html('<br>');
                            el('em', {}, () => {
                              el('strong', {}, () => {
                                show(t.poli, '_poli');
                              });
                            });
                            text(' ');
                          } else {
                            html(
                              '<div class="red"><strong>NOTE!</strong></div><br><em>Nicole is currently not assigned <br>' +
                                ' to this location. All effects<br>are disabled!</em> ',
                            );
                          }
                        });
                        html('<br>');
                        if (t.active.level2 >= 1 && s.techmod >= 1) {
                          t.conn = true;
                        }
                        el('div', { class: 'left padd50left' }, () => {
                          el('li', {}, () => {
                            html('<strong>Political power:</strong> ');
                            show(t.power, '_power');
                            text('.');
                          });
                          el('li', {}, () => {
                            html('<strong>Influence:</strong> ');
                            if (t.influ >= 0) {
                              text('+');
                            }
                            show(t.influ, '_influ');
                            text('/day.');
                          });
                          el('li', {}, () => {
                            html('<strong>Income:</strong> +$');
                            print(setup.formatNumber(t.newsincome));
                            text('/day.');
                          });
                          el('li', {}, () => {
                            html('<strong>Grid connection:</strong> ');
                            if (t.active.level2 <= 2 && t.conn === undefined) {
                              text('No');
                            } else {
                              html('<div class="green">Yes</div>.');
                            }
                          });
                        });
                        html('<br>');
                      }
                      text('   ');
                      if (t.active.type === 40) {
                        html('<br>');
                        t.good = 0;
                        t.edu = 0;
                        if (t.active.furn4 >= 1) {
                          t.edu += 1;
                        }
                        if (t.active.furn4 >= 2) {
                          t.edu += 1;
                        }
                        if (t.active.level >= 1) {
                          t.good = 1;
                        }
                        if (t.active.level >= 2) {
                          t.good = 2;
                        }
                        if (t.active.furn2 >= 1) {
                          t.good += 1;
                        }
                        if (t.crammed === true) {
                          t.good = 0;
                        }
                        if (s.viewocc === true) {
                          html(' <strong>OCCUPANTS</strong>');
                          el('div', { class: 'left padd50left' }, () => {
                            for (t.occy of values(s.npc)) {
                              if (t.occy.sleep === s.activeroom && t.occy.state >= 1) {
                                el('li', {}, () => {
                                  show(t.occy.girlname, '_occy.girlname');
                                  text(' ');
                                  show(t.occy.last, '_occy.last');
                                });
                              }
                            }
                          });
                        } else {
                          html(' <strong>FROM ROOM</strong>');
                          el('div', { class: 'left padd50left' }, () => {
                            el('li', {}, () => {
                              html('<strong>Happiness:</strong> ');
                              if (t.good >= 0) {
                                text('+');
                              }
                              show(t.good, '_good');
                              text('/day.');
                            });
                            el('li', {}, () => {
                              hovertip(
                                () => {
                                  html(
                                    'The chance for an occupant <br>to score a +1 bonus to either<br> INT, Academics or Science.',
                                  );
                                },
                                () => {
                                  html('<strong>Education:</strong>');
                                },
                              );
                              text(' ');
                              show(t.edu, '_edu');
                              text('%/day.');
                            });
                            el('li', {}, () => {
                              html('<strong>Occupant limit:</strong> ');
                              show(t.occ, '_occ');
                              text('.');
                            });
                            el('li', {}, () => {
                              hovertip(
                                () => {
                                  html(
                                    'An active CRAMMED effect <br>negates all Happiness gains <br> from this location.',
                                  );
                                },
                                () => {
                                  html('<strong>Crammed:</strong>');
                                },
                              );
                              text(' ');
                              if (t.crammed !== true) {
                                html('<div class="green">No.</div>');
                              } else {
                                html('<div class="red">Yes!</div>');
                              }
                            });
                            el('li', {}, () => {
                              html('<strong>Relationships:</strong> ');
                              if (t.active.setting2 === 1) {
                                hovertip(
                                  () => {
                                    html(
                                      '<center><strong>- effects -</strong></center><ul> <li>' +
                                        'Male NPCs will interact sexually with female roommates if her Beauty is 65+ <em>or</em>' +
                                        ' if his Corruption is 25+ <em>or</em> if he has the Perverted trait.</li> <li>' +
                                        "The male NPC's Status, Beauty, Charisma, Fame, Prestige and Kindness all weigh in if a female roommate will accept the relationship, as well as her Willpower, corruption, affection toward you and traits.</li>" +
                                        ' <li>' +
                                        'Female NPCs will try to initiate a sexual relationship with female roommates if her Lesbian devotion is 50+ or if her Lesbian Devotion is 5+ <em>' +
                                        'and</em> her Corruption is 80+. </li> <li>' +
                                        "The female roommate's Lesbian Devotion and Corruption decide whether she'll accept the relationship or not, as well as her other attributes and traits (Willpower, perverted, etc.).</li>" +
                                        ' </ul>',
                                    );
                                  },
                                  () => {
                                    html('<div class="green">On.</div>');
                                  },
                                );
                              } else {
                                text('Off.');
                              }
                            });
                          });
                        }
                        delete s.viewocc;
                        html('<br>');
                      }
                      text('   ');
                      if (t.active.type === 42) {
                        html('<br>');
                        t.aca = 0;
                        t.tech = 0;
                        t.occult = 0;
                        t.influ = 0;
                        t.tech += t.active.furn4;
                        t.aca += t.active.furn4;
                        if (t.active.furn4 >= 5) {
                          t.occult += 1;
                        }
                        if (t.active.furn4 >= 7) {
                          t.occult += 1;
                        }
                        if (t.active.furn9 >= 6) {
                          t.occult += 1;
                        }
                        if (t.active.furn9 >= 10) {
                          t.occult += 1;
                        }
                        if (t.active.level >= 1) {
                          t.aca += 1;
                        }
                        if (t.active.level2 >= 1) {
                          t.aca += 1;
                        }
                        if (t.active.level2 >= 2) {
                          t.aca += 1;
                        }
                        if (t.active.level2 >= 3) {
                          t.aca += 1;
                          t.occult += 1;
                        }
                        if (t.active.level2 >= 4) {
                          t.aca += 1;
                          t.occult += 1;
                        }
                        t.aca *= 0.1;
                        t.tech *= 0.1;
                        t.occult *= 0.1;
                        t.aca = Number(t.aca.toFixed(2));
                        t.tech = Number(t.tech.toFixed(2));
                        t.occult = Number(t.occult.toFixed(2));
                        el('div', { class: 'ulsmall' }, () => {
                          link('View books', 'Library', () => {
                            s.comesfromlibr = true;
                          });
                          html('<div class="tex9px"><br></div>');
                          if (s.spendlibtime !== 2 && s.libtot !== 7) {
                            link('Study books', 'House2', () => {
                              s.spendlibtime = 1;
                            });
                          } else {
                            html('<p class="ulsmallused">Study books</p>');
                          }
                        });
                        html('<br><strong>FROM ROOM</strong>');
                        el('div', { class: 'left padd50left' }, () => {
                          el('li', {}, () => {
                            hovertip(
                              () => {
                                html(
                                  'The chance for any non-bound <br>household member to score a <br>+1 bonus to Academics.',
                                );
                              },
                              () => {
                                html('<strong>Academics:</strong>');
                              },
                            );
                            text('  ');
                            show(t.aca, '_aca');
                            text('%/day.');
                          });
                          el('li', {}, () => {
                            hovertip(
                              () => {
                                html(
                                  'The chance for any non-bound <br>household member to score a <br>+1 bonus to Science.',
                                );
                              },
                              () => {
                                html('<strong>Science:</strong>');
                              },
                            );
                            text('  ');
                            show(t.tech, '_tech');
                            text('%/day.');
                          });
                        });
                        html('<br>');
                      }
                      text('   ');
                      if (t.active.type === 44) {
                        html('<br>');
                        t.good = -1;
                        t.edu = 0;
                        if (t.active.furn4 >= 3) {
                          t.edu += 1;
                        }
                        if (t.active.level >= 1) {
                          t.good = 0;
                        }
                        if (t.active.furn2 >= 1) {
                          t.good += 1;
                        }
                        if (t.active.level2 >= 3) {
                          t.good += 1;
                        }
                        if (t.crammed === true) {
                          t.good = 0;
                        }
                        html('<strong>FROM ROOM</strong>');
                        el('div', { class: 'left padd50left' }, () => {
                          el('li', {}, () => {
                            html('<strong>Happiness:</strong> ');
                            if (t.good >= 0) {
                              text('+');
                            }
                            show(t.good, '_good');
                            text('/day');
                          });
                          el('li', {}, () => {
                            hovertip(
                              () => {
                                html(
                                  'The chance for an occupant <br>to score a +1 bonus to either<br> INT, Academics or Science.',
                                );
                              },
                              () => {
                                html('<strong>Education:</strong>');
                              },
                            );
                            text(' ');
                            show(t.edu, '_edu');
                            text('%/day');
                          });
                        });
                        html('<br>');
                      }
                      text('   ');
                      if (t.active.type === 46 && t.active.level >= 1) {
                        html('<br>');
                        t.classBonus = 0;
                        if (t.active.level >= 2) {
                          t.classBonus += 5;
                        }
                        if (t.active.assistday === s.days) {
                          t.classBonus += 5;
                        }
                        if (s.classroomSetupMenu === true) {
                          el('div', { class: 'raana-class-setup' }, () => {
                            el('div', { class: 'raana-class-setup-title' }, () => {
                              action('TEACHING MODE', () => {
                                text(' ');
                                popup('ClassroomTeachingModeInfo');
                                text(' ');
                              });
                            });
                            el('div', { class: 'raana-class-choice' }, () => {
                              if (t.active.course === 5) {
                                html('<p class="ulsmallused">Loving (unavailable for Corruption)</p>');
                              } else if (t.active.mode === 1) {
                                html('<p class="ulsmallselect">Loving</p>');
                              } else {
                                link('Loving', 'House2', () => {
                                  t.active.mode = 1;
                                });
                              }
                            });
                            el('div', { class: 'raana-class-choice' }, () => {
                              if (t.active.mode === 2) {
                                html('<p class="ulsmallselect">Normal</p>');
                              } else {
                                link('Normal', 'House2', () => {
                                  t.active.mode = 2;
                                });
                              }
                            });
                            el('div', { class: 'raana-class-choice' }, () => {
                              if (t.active.mode === 3) {
                                html('<p class="ulsmallselect">Discipline</p>');
                              } else {
                                link('Discipline', 'House2', () => {
                                  t.active.mode = 3;
                                });
                              }
                            });
                            html('<div class="tex12px"><br></div>');
                            el('div', { class: 'raana-class-setup-title' }, () => {
                              action('COURSES', () => {
                                text(' ');
                                popup('ClassroomCoursesInfo');
                                text(' ');
                              });
                            });
                            el('div', { class: 'raana-class-choice' }, () => {
                              if (t.active.course === 1) {
                                html('<p class="ulsmallselect">Domestic</p>');
                              } else {
                                link('Domestic', 'House2', () => {
                                  t.active.course = 1;
                                });
                              }
                            });
                            el('div', { class: 'raana-class-choice' }, () => {
                              if (t.active.course === 2) {
                                html('<p class="ulsmallselect">Education</p>');
                              } else {
                                link('Education', 'House2', () => {
                                  t.active.course = 2;
                                });
                              }
                            });
                            el('div', { class: 'raana-class-choice' }, () => {
                              if (t.active.course === 3) {
                                html('<p class="ulsmallselect">Administration</p>');
                              } else {
                                link('Administration', 'House2', () => {
                                  t.active.course = 3;
                                });
                              }
                            });
                            el('div', { class: 'raana-class-choice' }, () => {
                              if (t.active.course === 4) {
                                html('<p class="ulsmallselect">Survival</p>');
                              } else {
                                link('Survival', 'House2', () => {
                                  t.active.course = 4;
                                });
                              }
                            });
                            el('div', { class: 'raana-class-choice' }, () => {
                              if (t.active.mode === 1) {
                                html('<p class="ulsmallused">Corruption (unavailable with Loving)</p>');
                              } else if (t.active.course === 5) {
                                html('<p class="ulsmallselect">Corruption</p>');
                              } else {
                                link('Corruption', 'House2', () => {
                                  t.active.course = 5;
                                });
                              }
                            });
                          });
                          t.noren = true;
                        } else if (s.viewstudents === true) {
                          html(' <strong>STUDENTS</strong>');
                          el('div', { class: 'left padd50left' }, () => {
                            t.classStudentCount = 0;
                            for (t.classStu of values(s.npc)) {
                              text(' ');
                              if (t.classStu.dayblock === 200) {
                                t.classStudentCount += 1;
                                el('li', {}, () => {
                                  show(t.classStu.girlname, '_classStu.girlname');
                                  text(' ');
                                  show(t.classStu.last, '_classStu.last');
                                });
                              }
                              text(' ');
                            }
                            text(' ');
                            if (t.classStudentCount === 0) {
                              html('<li>No students assigned.</li>');
                            }
                          });
                        } else {
                          html(' <strong>FROM ROOM</strong>');
                          el('div', { class: 'left padd50left' }, () => {
                            t.classStudentCount = 0;
                            t.classTeacherName = 'Not assigned';
                            for (t.classNpc of values(s.npc)) {
                              text(' ');
                              if (t.classNpc.dayblock === 200) {
                                t.classStudentCount += 1;
                              }
                              text(' ');
                              if (t.classNpc.dayblock === 201) {
                                t.classTeacherName = t.classNpc.girlname + ' ' + t.classNpc.last;
                              }
                              text(' ');
                            }
                            html('<li><strong>Class hours:</strong> 08:00-15:00.</li>');
                            el('li', {}, () => {
                              html('<strong>Teacher:</strong> ');
                              show(t.classTeacherName, '_classTeacherName');
                              text('.');
                            });
                            el('li', {}, () => {
                              html('<strong>Students:</strong> ');
                              show(t.classStudentCount, '_classStudentCount');
                              text(' / ');
                              show(t.active.occ, '_active.occ');
                              text('.');
                            });
                            el('li', {}, () => {
                              html('<strong>Course:</strong> ');
                              if (t.active.course === 0) {
                                text('Not selected');
                              } else if (t.active.course === 1) {
                                text('Domestic');
                              } else if (t.active.course === 2) {
                                text('Education');
                              } else if (t.active.course === 3) {
                                text('Administration');
                              } else if (t.active.course === 4) {
                                text('Survival');
                              } else {
                                text('Corruption');
                              }
                              text('.');
                            });
                            el('li', {}, () => {
                              html('<strong>Teaching mode:</strong> ');
                              if (t.active.mode === 0) {
                                text('Not selected');
                              } else if (t.active.mode === 1) {
                                text('Loving');
                              } else if (t.active.mode === 2) {
                                text('Normal');
                              } else {
                                text('Discipline');
                              }
                              text('.');
                            });
                            el('li', {}, () => {
                              html('<strong>Learning roll bonus:</strong> +');
                              show(t.classBonus, '_classBonus');
                              text('.');
                            });
                            if (t.active.level >= 2) {
                              html('<li>Improved Classroom: +5.</li>');
                            }
                            text(' ');
                            if (t.active.assistday === s.days) {
                              html('<li>MC assistance today: +5.</li>');
                            }
                            t.classLibraryCount = setup.raanaClassroomFullLibraryCount();
                            el('li', {}, () => {
                              html('<strong>Full Libraries:</strong> ');
                              show(t.classLibraryCount, '_classLibraryCount');
                              text(' (');
                              el('strong', {}, () => {
                                text('+');
                                print(t.classLibraryCount * 2);
                                text('% final chance');
                              });
                              text(').');
                            });
                          });
                        }
                        delete s.viewstudents;
                        html('<br>');
                      }
                      text('   ');
                      if (t.active.type === 45) {
                        html('<br>');
                        t.will = 20;
                        t.esc2 = 95;
                        if (t.active.level2 >= 1) {
                          t.esc2 += 4;
                        }
                        el('div', { class: 'ulsmall' }, () => {
                          if (t.active.setting2 === 0) {
                            text(' ');
                            link('Auto food: Off', 'House2', () => {
                              t.active.setting2 = 1;
                            });
                            text(' ');
                          } else {
                            text(' ');
                            link('Auto food: On', 'House2', () => {
                              t.active.setting2 = 0;
                            });
                            text(' ');
                          }
                          html('<div class="tex9px"><br></div>');
                          action('details', () => {
                            s.tutorial = 382;
                            popup('QuestTexts');
                          });
                        });
                        html('<div class="tex9px"><br></div><br><strong>FROM ROOM</strong>');
                        el('div', { class: 'left padd50left' }, () => {
                          el('li', {}, () => {
                            html('<strong>Escape risk:</strong> -');
                            show(t.esc2, '_esc2');
                            text('%.');
                          });
                          el('li', {}, () => {
                            html('<strong>Prisoner is fed:</strong> ');
                            if (t.active.setting2 === 0) {
                              html('<div class="red">No!</div>');
                            } else {
                              text('Yes.');
                            }
                          });
                        });
                        html('<br>');
                      }
                      text('   ');
                      if (t.active.type >= 1) {
                        html(' <strong>FURNITURE</strong> ');
                        if (t.active.type === 35) {
                          text('  ');
                          if (s.ownrack >= 1) {
                            el('div', { class: 'row' }, () => {
                              el('div', { class: 'furnholder1 left' }, () => {
                                if (s.ownrack >= 1) {
                                  el('li', {}, () => {
                                    text('Rack');
                                    if (s.ownrack >= 2) {
                                      text(' (x');
                                      show(s.ownrack, '$ownrack');
                                      text(')');
                                    }
                                    text('.');
                                  });
                                }
                              });
                              el('div', { class: 'furnholder2 opac' }, () => {
                                image(s.imgpath + 'Butt/cancel2.png');
                              });
                            });
                          }
                          text(' ');
                        }
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'furnholder1 left' }, () => {
                            if (t.active.furn1 >= 1) {
                              html('<li>Sofa (normal).</li>');
                            }
                          });
                          el('div', { class: 'furnholder2' }, () => {
                            if (t.active.furn1 >= 1) {
                              imageLink(s.imgpath + 'Butt/cancel2.png', 'House2', () => {
                                t.active.furn1 -= 1;
                                s.ownsofa1 += 1;
                              });
                            }
                          });
                        });
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'furnholder1 left' }, () => {
                            if (t.active.furn2 >= 1) {
                              html('<li>Luxury sofa.</li>');
                            }
                          });
                          el('div', { class: 'furnholder2' }, () => {
                            if (t.active.furn2 >= 1) {
                              imageLink(s.imgpath + 'Butt/cancel2.png', 'House2', () => {
                                t.active.furn2 -= 1;
                                s.ownsofa2 += 1;
                              });
                            }
                          });
                        });
                        if (t.active.type === 32) {
                          text(' ');
                          if (s.articol.length === 0) {
                          } else {
                            el('div', { class: 'row' }, () => {
                              html('<div class="furnholder1 left"> <li>Relic Collection.</li> </div>');
                              el('div', { class: 'furnholder2' }, () => {
                                hovertip('view relics', () => {
                                  text(' ');
                                  action(
                                    () => {
                                      image(s.imgpath + 'Butt/infosmall.png');
                                      text(' ');
                                    },
                                    () => {
                                      s.tutorial = 315;
                                      popup('QuestTexts');
                                    },
                                    undefined,
                                    { noImageClass: true },
                                  );
                                  text(' ');
                                });
                              });
                            });
                          }
                          text(' ');
                        }
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'furnholder1 left' }, () => {
                            if (t.active.furn3 >= 1) {
                              el('li', {}, () => {
                                text('Arm chair');
                                if (t.active.furn3 >= 2) {
                                  text(' (x_active.furn3)');
                                }
                                text('.');
                              });
                            }
                          });
                          el('div', { class: 'furnholder2' }, () => {
                            if (t.active.furn3 >= 1) {
                              imageLink(s.imgpath + 'Butt/cancel2.png', 'House2', () => {
                                t.active.furn3 -= 1;
                                s.owngchair += 1;
                              });
                            }
                          });
                        });
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'furnholder1 left' }, () => {
                            if (t.active.furn4 >= 1) {
                              el('li', {}, () => {
                                text('Book shelf');
                                if (t.active.furn4 >= 2) {
                                  text(' (x_active.furn4)');
                                }
                                text('.');
                              });
                            }
                          });
                          el('div', { class: 'furnholder2' }, () => {
                            if (t.active.furn4 >= 1) {
                              imageLink(s.imgpath + 'Butt/cancel2.png', 'House2', () => {
                                t.active.furn4 -= 1;
                                s.ownshelf += 1;
                              });
                            }
                          });
                        });
                        if (t.active.type === 44) {
                          el('div', { class: 'row' }, () => {
                            el('div', { class: 'furnholder1 left' }, () => {
                              el('li', {}, () => {
                                text('Bunk beds (');
                                if (t.active.level === 2) {
                                  text('x40');
                                } else if (t.active.level === 3) {
                                  text('x50');
                                } else {
                                  text('x32');
                                }
                                text(').');
                              });
                              el('li', {}, () => {
                                text('Bathrooms (');
                                if (t.active.level === 2) {
                                  text('x4');
                                } else if (t.active.level === 3) {
                                  text('x8');
                                } else {
                                  text('x3');
                                }
                                text(').');
                              });
                            });
                            el('div', { class: 'furnholder2 opac' }, () => {
                              image(s.imgpath + 'Butt/cancel2.png');
                            });
                          });
                        }
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'furnholder1 left' }, () => {
                            if (t.active.furn5 >= 1) {
                              html('<li>Dinner table.</li>');
                            }
                          });
                          el('div', { class: 'furnholder2' }, () => {
                            if (t.active.furn5 >= 1) {
                              imageLink(s.imgpath + 'Butt/cancel2.png', 'House2', () => {
                                t.active.furn5 -= 1;
                                s.owndinnerset += 1;
                              });
                            }
                          });
                        });
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'furnholder1 left' }, () => {
                            if (t.active.furn6 >= 1) {
                              el('li', {}, () => {
                                text('Single bed');
                                if (t.active.furn6 >= 2) {
                                  text(' (x_active.furn6)');
                                }
                                text('.');
                              });
                            }
                          });
                          el('div', { class: 'furnholder2' }, () => {
                            if (t.active.furn6 >= 1) {
                              imageLink(s.imgpath + 'Butt/cancel2.png', 'House2', () => {
                                t.active.furn6 -= 1;
                                s.ownbed1 += 1;
                              });
                            }
                          });
                        });
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'furnholder1 left' }, () => {
                            if (t.active.furn7 >= 1) {
                              el('li', {}, () => {
                                text('Double bed');
                                if (t.active.furn7 >= 2) {
                                  text(' (x_active.furn7)');
                                }
                                text('.');
                              });
                            }
                          });
                          el('div', { class: 'furnholder2' }, () => {
                            if (t.active.furn7 >= 1) {
                              imageLink(s.imgpath + 'Butt/cancel2.png', 'House2', () => {
                                t.active.furn7 -= 1;
                                s.ownbed2 += 1;
                              });
                            }
                          });
                        });
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'furnholder1 left' }, () => {
                            if (t.active.furn11 >= 1) {
                              el('li', {}, () => {
                                text('Beryll skull');
                                if (t.active.furn11 >= 2) {
                                  text(' (x_active.furn11)');
                                }
                                text('.');
                              });
                            }
                          });
                          el('div', { class: 'furnholder2' }, () => {
                            if (t.active.furn11 >= 1) {
                              imageLink(s.imgpath + 'Butt/cancel2.png', 'House2', () => {
                                t.active.furn11 -= 1;
                                s.ownapeskull += 1;
                              });
                            }
                          });
                        });
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'furnholder1 left' }, () => {
                            if (t.active.furn13 >= 1) {
                              el('li', {}, () => {
                                text('Mega bed');
                                if (t.active.furn13 >= 2) {
                                  text(' (x_active.furn13)');
                                }
                                text('.');
                              });
                            }
                          });
                          el('div', { class: 'furnholder2' }, () => {
                            if (t.active.furn13 >= 1) {
                              imageLink(s.imgpath + 'Butt/cancel2.png', 'House2', () => {
                                t.active.furn13 -= 1;
                                s.ownmegabed += 1;
                              });
                            }
                          });
                        });
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'furnholder1 left' }, () => {
                            if (t.active.furn14 >= 1) {
                              el('li', {}, () => {
                                text('The Twins');
                                if (t.active.furn14 >= 2) {
                                  text(' (x_active.furn14)');
                                }
                                text('.');
                              });
                            }
                          });
                          el('div', { class: 'furnholder2' }, () => {
                            if (t.active.furn14 >= 1) {
                              imageLink(s.imgpath + 'Butt/cancel2.png', 'House2', () => {
                                t.active.furn14 -= 1;
                                s.owntwins += 1;
                              });
                            }
                          });
                        });
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'furnholder1 left' }, () => {
                            if (t.active.furn8 >= 1) {
                              html('<li>Work desk.</li>');
                            }
                          });
                          el('div', { class: 'furnholder2' }, () => {
                            if (t.active.furn8 >= 1) {
                              imageLink(s.imgpath + 'Butt/cancel2.png', 'House2', () => {
                                t.active.furn8 -= 1;
                                s.owndesk += 1;
                              });
                            }
                          });
                        });
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'furnholder1 left' }, () => {
                            if (t.active.furn9 >= 1) {
                              el('li', {}, () => {
                                text('Rare artifacts');
                                if (t.active.furn9 >= 2) {
                                  text(' (x_active.furn9)');
                                }
                                text('.');
                              });
                            }
                          });
                          el('div', { class: 'furnholder2' }, () => {
                            if (t.active.furn9 >= 1) {
                              imageLink(s.imgpath + 'Butt/cancel2.png', 'House2', () => {
                                t.active.furn9 -= 1;
                                s.ownartifact3 += 1;
                              });
                            }
                          });
                        });
                        el('div', { class: 'row' }, () => {
                          el('div', { class: 'furnholder1 left' }, () => {
                            if (t.active.furn10 >= 1) {
                              el('li', {}, () => {
                                text('Art');
                                if (t.active.furn10 >= 2) {
                                  text(' (x_active.furn10)');
                                }
                                text('.');
                              });
                            }
                          });
                          el('div', { class: 'furnholder2' }, () => {
                            if (t.active.furn10 >= 1) {
                              imageLink(s.imgpath + 'Butt/cancel2.png', 'House2', () => {
                                t.active.furn10 -= 1;
                                s.ownart += 1;
                              });
                            }
                          });
                        });
                      }
                      text('  ');
                    }
                    text('  ');
                    if (s.activeroom === 0) {
                      t.con = 0;
                      t.dep = 0;
                      t.influ = 0;
                      if (s.mch.liveroom.level === 0) {
                        t.influ -= 2;
                      }
                      if (s.mch.liveroom.level >= 1) {
                        t.con += 1;
                      }
                      if (s.mch.liveroom.level >= 2) {
                        t.con += 1;
                        t.influ += 1;
                      }
                      if (s.mch.liveroom.furn10 >= 3) {
                        t.con += 1;
                      }
                      if (s.mch.kitchen.level === 0) {
                        t.influ -= 1;
                      }
                      if (s.mch.kitchen.level >= 1) {
                        t.con += 1;
                      }
                      if (s.mch.kitchen.level >= 2) {
                        t.con += 1;
                      }
                      if (s.mch.kitchen.level2 >= 2) {
                        t.con += 1;
                        t.influ += 1;
                      }
                      if (s.mch.kitchen.level2 >= 3) {
                        t.influ += 2;
                      }
                      if (s.mch.bathroom.level === 0) {
                        t.influ -= 1;
                        t.dep += 1;
                      }
                      if (s.mch.bathroom.level >= 2) {
                        t.con += 1;
                      }
                      if (s.mch.bathroom.level2 >= 2) {
                        t.con += 1;
                      }
                      if (s.mch.bathroom.level2 >= 3) {
                        t.influ += 1;
                        t.con += 1;
                      }
                      t.actcont = 0;
                      if (s.incense === 1) {
                        t.actcont += 1;
                      }
                      if (s.mch.stats.wood >= 2 && s.ownfusion !== 1) {
                        t.actcont += 1;
                      }
                      if (s.ownfusion >= 1) {
                        t.actcont += 2;
                      }
                      html('<br><strong>FROM ROOMS</strong><br>');
                      el('div', { class: 'padd50left left' }, () => {
                        el('li', {}, () => {
                          html('<strong>Contentment:</strong> +');
                          show(t.con, '_con');
                          text('/day.');
                        });
                        el('li', {}, () => {
                          html('<strong>Influence:</strong> ');
                          if (t.influ >= 0) {
                            text('+');
                          }
                          show(t.influ, '_influ');
                          text('/day.');
                        });
                        el('li', {}, () => {
                          html('<strong>Depravity:</strong> ');
                          if (t.dep >= 0) {
                            text('+');
                          }
                          show(t.dep, '_dep');
                          text('/day.');
                        });
                      });
                      html('<br><strong>FROM ACTIONS</strong><br>');
                      el('div', { class: 'padd50left left' }, () => {
                        el('li', {}, () => {
                          html('<strong>Contentment:</strong> +');
                          show(t.actcont, '_actcont');
                          text('/day.');
                        });
                        html('<li><strong>Depravity:</strong> +0/day.</li>');
                      });
                      html('<br><br><div class="tex5px"><br></div><strong>HEATING</strong><br>');
                      el('em', {}, () => {
                        text(' ');
                        if (s.ownfusion === undefined) {
                          html(' Wood-burning stove<br> (');
                          print(setup.formatNumber(s.mch.stats.wood));
                          text(' units) ');
                        } else {
                          html('<div class="green">Fusion-powered</div>');
                        }
                        text(' ');
                      });
                      html('<div class="tex9px"><br></div>');
                      if (s.ownfusion === undefined) {
                        if (s.wood >= 10) {
                          el('div', { class: 'ulsmall' }, () => {
                            link('Add 10w', 'House2', () => {
                              s.wood -= 10;
                              s.mch.stats.wood += 10;
                            });
                          });
                        } else {
                          html('<p class="ulsmallused">Add 10w</p>');
                        }
                      }
                      text(' ');
                    }
                  });
                });
              });
            }
            text('   ');
            if (s.activeroom === 99) {
              html('<div class="paddfuck"><div class="headsign">Household modules</div></div>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'fullslot ulsmall' }, () => {
                  html('<strong>LOOM</strong> ');
                  if (s.ownloom === undefined) {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Stuff/Materials/loom2.png');
                    });
                    if (s.cash >= 900) {
                      link('Build ($900)', 'House2', () => {
                        s.ownloom = 1;
                        s.cash -= 900;
                        s.removebutt = true;
                        s.noclick = true;
                      });
                    } else {
                      html('<p class="ulsmallused">Build ($900)</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Stuff/Materials/loom2.png');
                    html('<p class="ulsmallselect">Installed!</p>');
                  }
                  text(' ');
                  action('Info', () => {
                    s.tutorial = 240;
                    s.infostat = 1;
                    popup('QuestTexts');
                  });
                });
                el('div', { class: 'fullslot ulsmall' }, () => {
                  html('<strong>SMITHERY</strong> ');
                  if (s.ownsmith === undefined) {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Stuff/Materials/smith2.png');
                    });
                    if (s.cash >= 3500) {
                      link('Build ($3,500)', 'House2', () => {
                        s.ownsmith = 1;
                        s.cash -= 3500;
                        s.ownbrack = 1;
                        s.removebutt = true;
                        s.noclick = true;
                      });
                    } else {
                      html('<p class="ulsmallused">Build ($3,500)</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Stuff/Materials/smith2.png');
                    html('<p class="ulsmallselect">Installed!</p>');
                  }
                  text(' ');
                  action('Info', () => {
                    s.tutorial = 240;
                    s.infostat = 2;
                    popup('QuestTexts');
                  });
                });
                el('div', { class: 'fullslot ulsmall' }, () => {
                  html('<strong>FOOD SILO</strong> ');
                  if (s.ownsilo === undefined) {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Stuff/Materials/silo2.png');
                    });
                    if (s.cash >= 3000) {
                      link('Build ($3,000)', 'House2', () => {
                        s.ownsilo = 1;
                        s.cash -= 3000;
                        s.removebutt = true;
                        s.noclick = true;
                      });
                    } else {
                      html('<p class="ulsmallused">Build ($3,000)</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Stuff/Materials/silo2.png');
                    html('<p class="ulsmallselect">Installed!</p>');
                  }
                  text(' ');
                  action('Info', () => {
                    s.tutorial = 240;
                    s.infostat = 3;
                    popup('QuestTexts');
                  });
                });
              });
              html('<br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'fullslot ulsmall' }, () => {
                  html('<strong>POTTED PLANTS</strong> ');
                  if (s.ownpot === undefined) {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Stuff/Materials/pot.png');
                    });
                    if (s.cash >= 500) {
                      link('Plant ($500)', 'House2', () => {
                        s.ownpot = 1;
                        s.cash -= 500;
                        s.removebutt = true;
                        s.noclick = true;
                      });
                    } else {
                      html('<p class="ulsmallused">Plant ($500)</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Stuff/Materials/pot.png');
                    html('<p class="ulsmallselect">Installed!</p>');
                  }
                  text(' ');
                  action('Info', () => {
                    s.tutorial = 240;
                    s.infostat = 6;
                    popup('QuestTexts');
                  });
                });
                el('div', { class: 'fullslot ulsmall' }, () => {
                  html('<strong>LABORATORY</strong> ');
                  if (s.ownlab === undefined) {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Stuff/Materials/lab2.png');
                    });
                    if (s.cash >= 5000) {
                      link('Build ($5,000)', 'House2', () => {
                        s.ownlab = 1;
                        s.cash -= 5000;
                        s.removebutt = true;
                        s.noclick = true;
                      });
                    } else {
                      html('<p class="ulsmallused">Build ($5,000)</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Stuff/Materials/lab2.png');
                    html('<p class="ulsmallselect">Installed!</p>');
                  }
                  text(' ');
                  action('Info', () => {
                    s.tutorial = 240;
                    s.infostat = 4;
                    popup('QuestTexts');
                  });
                });
                el('div', { class: 'fullslot ulsmall' }, () => {
                  html('<strong>NANITE TUBES</strong> ');
                  if (s.ownnanite === undefined) {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Stuff/Materials/tube2.png');
                    });
                    if (s.cash >= 20000) {
                      link('Build ($20,000)', 'House2', () => {
                        s.ownnanite = 1;
                        s.cash -= 20000;
                        s.removebutt = true;
                        s.noclick = true;
                      });
                    } else {
                      html('<p class="ulsmallused">Build ($20,000)</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Stuff/Materials/tube2.png');
                    html('<p class="ulsmallselect">Installed!</p>');
                  }
                  text(' ');
                  action('Info', () => {
                    s.tutorial = 240;
                    s.infostat = 5;
                    popup('QuestTexts');
                  });
                });
              });
              html('<br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'fullslot ulsmall' }, () => {
                  html('<strong>FUSION REACTOR (M5)</strong> ');
                  if (s.ownfusion === undefined) {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Stuff/Materials/fusion.png');
                    });
                    if (s.cash >= 350000 && s.credit >= 50000) {
                      link('Install ($350,000)', 'House2', () => {
                        s.ownfusion = 1;
                        s.cash -= 350000;
                        s.credit -= 10000;
                        s.gateopen = true;
                      });
                    } else {
                      html('<p class="ulsmallused">Install ($350,000)</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Stuff/Materials/fusion.png');
                    html('<p class="ulsmallselect">Installed!</p>');
                  }
                  text(' ');
                  action('Info', () => {
                    s.tutorial = 240;
                    s.infostat = 7;
                    popup('QuestTexts');
                  });
                });
                el('div', { class: 'fullslot ulsmall' }, () => {
                  html('<strong>TECH MODULE</strong> ');
                  if (s.techmod === 0) {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Stuff/Materials/techmod.png');
                    });
                    if (s.cash >= 2000) {
                      link('Install ($2,000)', 'House2', () => {
                        s.techmod = 1;
                        s.cash -= 2000;
                        s.removebutt = true;
                        s.noclick = true;
                        s.techup = true;
                      });
                    } else {
                      html('<p class="ulsmallused">Install ($2,000)</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Stuff/Materials/techmod.png');
                    text(' ');
                    if (s.techmod === 1) {
                      text(' ');
                      if (s.cash >= 5000) {
                        link('upgrade ($5,000)', 'House2', () => {
                          s.techmod += 1;
                          s.cash -= 5000;
                          s.removebutt = true;
                          s.noclick = true;
                          s.techup = true;
                        });
                      } else {
                        html('<p class="ulsmallused">upgrade ($5,000)</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.techmod === 2) {
                      text(' ');
                      if (s.cash >= 15000) {
                        link('upgrade ($15,000)', 'House2', () => {
                          s.techmod += 1;
                          s.cash -= 15000;
                          s.removebutt = true;
                          s.noclick = true;
                          s.techup = true;
                        });
                      } else {
                        html('<p class="ulsmallused">upgrade ($15,000)</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.techmod === 3) {
                      text(' ');
                      if (s.cash >= 50000) {
                        link('upgr. ($50,000)', 'House2', () => {
                          s.techmod += 1;
                          s.cash -= 50000;
                          s.removebutt = true;
                          s.noclick = true;
                          s.techup = true;
                        });
                      } else {
                        html('<p class="ulsmallused">upgr. ($50,000)</p>');
                      }
                      text(' ');
                    }
                    text(' ');
                    if (s.techmod >= 4) {
                      html('<p class="ulsmallselect">Max!</p>');
                    }
                    text(' ');
                  }
                  text(' ');
                  action('Info', () => {
                    s.tutorial = 240;
                    s.infostat = 8;
                    popup('QuestTexts');
                  });
                });
                el('div', { class: 'fullslot ulsmall' }, () => {
                  html('<strong>ENSYS UNIT</strong> ');
                  if (s.ownenter === undefined) {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Stuff/Materials/ensys.png');
                    });
                    if (s.cash >= 3250) {
                      link('Install ($3,250)', 'House2', () => {
                        s.ownenter = true;
                        s.cash -= 3250;
                        s.removebutt = true;
                        s.noclick = true;
                      });
                    } else {
                      html('<p class="ulsmallused">Install ($3,250)</p>');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Stuff/Materials/ensys.png');
                    html('<p class="ulsmallselect">Installed!</p>');
                  }
                  text(' ');
                  action('Info', () => {
                    s.tutorial = 240;
                    s.infostat = 9;
                    popup('QuestTexts');
                  });
                });
              });
              el('div', { class: 'storybottom ulsmall' }, () => {
                link('Back', 'House2', () => {
                  s.activeroom = 0;
                });
              });
            }
            text(' ');
            if (s.activeroom === 98) {
              text(' ');
              t.pure = 0;
              text(' ');
              t.mal = 0;
              text(' ');
              t.warrior = 0;
              text(' ');
              t.npcs = 0;
              text(' ');
              t.ranged = 0;
              text(' ');
              t.melee = 0;
              text(' ');
              t.dis = 0;
              text(' ');
              t.int = 0;
              text(' ');
              t.likesadi = 0;
              text(' ');
              t.willy = 0;
              text(' ');
              t.bea = 0;
              text(' ');
              t.beamax2 = 0;
              text(' ');
              t.beamax = 0;
              text(' ');
              for (t.stat of values(s.npc)) {
                text(' ');
                if (t.stat.state >= 1) {
                  text(' ');
                  if (t.stat.traitpure >= 75) {
                    t.pure += 1;
                  }
                  text(' ');
                  if (t.stat.traitpure <= 24) {
                    t.mal += 1;
                  }
                  text(' ');
                  if (t.stat.traitwarrior >= 50) {
                    t.warrior += 1;
                  }
                  text(' ');
                  t.npcs += 1;
                  text(' ');
                  if (t.stat.beauty > t.beamax) {
                    t.beamax = t.stat.beauty;
                    t.beamax2 = t.beamax + ' (' + t.stat.girlname + ')';
                  }
                  text(' ');
                  t.ranged += t.stat.ranged;
                  text(' ');
                  t.melee += t.stat.melee;
                  text(' ');
                  t.dis += t.stat.discipline;
                  text(' ');
                  t.int += t.stat.int;
                  text(' ');
                  t.likesadi += t.stat.likesadist;
                  text(' ');
                  t.willy += t.stat.willpower;
                  text(' ');
                  t.bea += t.stat.beauty;
                  text(' ');
                }
                text(' ');
              }
              if (t.npcs >= 1) {
                text(' ');
                t.ranged /= t.npcs;
                text(' ');
                t.melee /= t.npcs;
                text(' ');
                t.dis /= t.npcs;
                text(' ');
                t.int /= t.npcs;
                text(' ');
                t.likesadi /= t.npcs;
                text(' ');
                t.willy /= t.npcs;
                text(' ');
                t.bea /= t.npcs;
                text(' ');
                t.ranged = Math.round(t.ranged);
                text(' ');
                t.melee = Math.round(t.melee);
                text(' ');
                t.dis = Math.round(t.dis);
                text(' ');
                t.int = Math.round(t.int);
                text(' ');
                t.willy = Math.round(t.willy);
                text(' ');
                t.likesadi = Math.round(t.likesadi);
                text(' ');
                t.bea = Math.round(t.bea);
                text(' ');
              }
              html('<div class="paddfuck"><div class="headsign">Household stats</div></div><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>PURE NPCS</strong><br>');
                  show(t.pure, '_pure');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>MALEVOLENT NPCS</strong><br>');
                  show(t.mal, '_mal');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>WARRIORS</strong><br>');
                  show(t.warrior, '_warrior');
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>AVG. MELEE SKILL</strong><br>');
                  show(t.ranged, '_ranged');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>AVG. RANGED SKILL</strong><br>');
                  show(t.melee, '_melee');
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>AVG. DISCIPLINE</strong><br>');
                  show(t.dis, '_dis');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>AVG. INTELLIGENCE</strong><br>');
                  show(t.int, '_int');
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>AVG. CORRUPTION</strong><br>');
                  show(t.likesadi, '_likesadi');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>AVG. WILLPOWER</strong><br>');
                  show(t.willy, '_willy');
                });
              });
              html('<br><br>');
              el('div', { class: 'row' }, () => {
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>AVG. BEAUTY</strong><br>');
                  show(t.bea, '_bea');
                });
                el('div', { class: 'resholderbig' }, () => {
                  html('<strong>HIGHEST BEAUTY</strong><br>');
                  show(t.beamax2, '_beamax2');
                });
              });
              el('div', { class: 'storybottom ulsmall' }, () => {
                link('Back', 'House2', () => {
                  s.activeroom = 0;
                });
              });
            }
            text(' ');
            if (s.event <= 0 && s.event2 <= 0 && s.action2 <= 0 && s.inputname !== true && s.activeroom === 0) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                if (s.comesfromyard === true) {
                  text(' ');
                  link('Exit', 'House', () => {
                    s.action = 0;
                    s.event = 0;
                    s.event2 = 0;
                  });
                  text(' ');
                } else {
                  text(' ');
                  link('Exit', 'Home', () => {
                    s.action = 0;
                    s.event = 0;
                    s.event2 = 0;
                  });
                  text(' ');
                }
              });
            }
            text(' ');
            if (t.newcom === true) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                if (t.nocon !== true) {
                  text(' ');
                  if (s.cash >= t.ucost) {
                    text(' ');
                    action('Confirm', () => {
                      text(' ');
                      goto('House2');
                      text(' ');
                      t.active.type = t.type;
                      text(' ');
                      t.active.name = t.newname;
                      text(' ');
                      s.cash -= t.ucost;
                      text('  ');
                      s.upaction = 0;
                      text(' ');
                      if (t.type === 40) {
                        t.active.furn6 = 2;
                      }
                      text(' ');
                      s.event = 0;
                      s.action2 = 0;
                      s.event2 = 0;
                      s.action = 0;
                      s.build = true;
                      text(' ');
                    });
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">No cash!</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Confirm</p>');
                }
                text(' ');
                link('Cancel', 'House2', () => {
                  s.action2 = 0;
                });
              });
            }
            text(' ');
            if (t.lvl1com === true) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                if (t.nocon !== true) {
                  text(' ');
                  if (s.cash >= t.ucost) {
                    link('Confirm', 'House2', () => {
                      t.active.level += 1;
                      s.cash -= t.ucost;
                      s.event = 0;
                      s.upaction = 1;
                    });
                  } else {
                    html('<p class="ulsmallused">No cash!</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Confirm</p>');
                }
                text(' ');
                link('Cancel', 'House2', () => {
                  s.event = 0;
                });
              });
            }
            text(' ');
            if (t.lvl2com === true) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                if (t.nocon !== true) {
                  text(' ');
                  if (s.cash >= t.ucost2) {
                    text(' ');
                    link('Confirm', 'House2', () => {
                      t.active.level2 += 1;
                      s.cash -= t.ucost2;
                      s.event2 = 0;
                      s.upaction = 2;
                    });
                    text(' ');
                  } else {
                    html('<p class="ulsmallused">No cash!</p>');
                  }
                  text(' ');
                } else {
                  html('<p class="ulsmallused">Confirm</p>');
                }
                text(' ');
                link('Cancel', 'House2', () => {
                  s.event2 = 0;
                });
              });
            }
            text(' ');
            if (t.demcom === true) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                link('Confirm', 'House2', () => {
                  s.action = 0;
                  s.demcom = true;
                  s.demolish = true;
                  s.event = 0;
                  s.upaction = 4;
                });
                text(' ');
                link('Cancel', 'House2', () => {
                  s.event = 0;
                });
              });
            }
            text(' ');
            if (s.furnadd === 1) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                action('back', () => {
                  text(' ');
                  goto('House2');
                  text(' ');
                  delete s.furnadd;
                  text(' ');
                });
              });
            }
            text(' ');
            if (
              s.event <= 0 &&
              s.event2 <= 0 &&
              s.action2 <= 0 &&
              s.inputname !== true &&
              s.activeroom >= 1 &&
              s.activeroom <= 90 &&
              s.furnadd !== 1
            ) {
              el('div', { class: 'housebottom ulsmall' }, () => {
                link('Exit', 'House2', () => {
                  s.action = 0;
                  s.event = 0;
                  s.event2 = 0;
                  s.activeroom = 0;
                });
              });
            }
          });
          el('div', { class: 'introleft' }, () => {
            if (s.activeroom >= 1 && s.activeroom <= 90) {
              html('<br><div class="tex6px"><br></div>');
              el('div', { class: 'typepic' }, () => {
                if (t.active.type === 0) {
                  text(' ');
                  image(s.imgpath + 'Home/type0b.jpg');
                  text(' ');
                }
                text('  ');
                if (t.active.type === 30) {
                  text(' ');
                  if (t.active.level <= 0) {
                    text(' ');
                    image(s.imgpath + 'Home/type30.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (t.active.level >= 1) {
                    text(' ');
                    if (t.active.furn14 >= 1) {
                      text(' ');
                      image(s.imgpath + 'Home/type30_b_twins.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'Home/type30_b.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 31) {
                  text(' ');
                  if (t.active.furn6 <= 0 && t.active.furn7 <= 0 && t.active.furn13 <= 0) {
                    text(' ');
                    image(s.imgpath + 'Home/type31no.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    if (t.active.level <= 0) {
                      text(' ');
                      image(s.imgpath + 'Home/type31.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      if (t.active.furn3 >= 1 && t.active.furn4 <= 0) {
                        text(' ');
                        image(s.imgpath + 'Home/type31c.jpg');
                        text(' ');
                      } else if (t.active.furn3 >= 1 && t.active.furn4 >= 1) {
                        text(' ');
                        image(s.imgpath + 'Home/type31d.jpg');
                        text(' ');
                      } else {
                        text(' ');
                        image(s.imgpath + 'Home/type31b.jpg');
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 32) {
                  text(' ');
                  if (s.viewraxior === true) {
                    el('div', { class: 'typepic' }, () => {
                      image(s.imgpath + 'Home/raxior.jpg');
                    });
                  } else {
                    text(' ');
                    if (t.active.level <= 0) {
                      text(' ');
                      image(s.imgpath + 'Home/type32.jpg');
                      text(' ');
                    }
                    text(' ');
                    if (t.active.level >= 1) {
                      text(' ');
                      image(s.imgpath + 'Home/type32b.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 33) {
                  text(' ');
                  if (t.active.level <= 0) {
                    text(' ');
                    image(s.imgpath + 'Home/type33.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (t.active.level === 1) {
                    text(' ');
                    image(s.imgpath + 'Home/type33b.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (t.active.level >= 2) {
                    text(' ');
                    image(s.imgpath + 'Home/type33_grand.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 34) {
                  text(' ');
                  if (t.active.level <= 0) {
                    text(' ');
                    image(s.imgpath + 'Home/type34.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (t.active.level === 1 && t.active.furn5 <= 0) {
                    text(' ');
                    image(s.imgpath + 'Home/type34b.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (t.active.level === 1 && t.active.furn5 >= 1) {
                    text(' ');
                    image(s.imgpath + 'Home/type34c.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (t.active.level >= 2) {
                    text(' ');
                    image(s.imgpath + 'Home/type34_grand.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 35) {
                  text(' ');
                  if (s.owndildo <= 0) {
                    text(' ');
                    image(s.imgpath + 'Home/type35.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Home/type35b.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 36) {
                  text(' ');
                  if (s.npc.av7.wear === 'undies') {
                    text(' ');
                    image(s.imgpath + 'Home/type36_undies.jpg');
                    text(' ');
                  } else if (s.npc.av7.wear === 'naked') {
                    text(' ');
                    image(s.imgpath + 'Home/type36_naked.jpg');
                    text(' ');
                  } else if (s.npc.av7.wear === 'harness2') {
                    text(' ');
                    image(s.imgpath + 'Home/type36_harness2.jpg');
                    text(' ');
                  } else if (s.npc.av7.wear === 'lake') {
                    text(' ');
                    image(s.imgpath + 'Home/type36_lake.jpg');
                    text(' ');
                  } else {
                    text(' ');
                    image(s.imgpath + 'Home/type36_casual.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 40) {
                  text(' ');
                  if (t.active.level <= 1) {
                    text(' ');
                    image(s.imgpath + 'Home/type40.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (t.active.level >= 2) {
                    text(' ');
                    image(s.imgpath + 'Home/type40_b.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 42) {
                  text(' ');
                  if (t.active.level <= 0) {
                    text(' ');
                    image(s.imgpath + 'Home/type42.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (t.active.level >= 1) {
                    text(' ');
                    image(s.imgpath + 'Home/type42b.jpg');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
                if (t.active.type === 44) {
                  text(' ');
                  if (s.npc.av18.sleep === 0 && s.npc.av19.sleep === 0 && s.npc.av18.bondage <= 0) {
                    t.tribe = true;
                  }
                  text(' ');
                  if (t.active.level <= 0) {
                    text(' ');
                    image(s.imgpath + 'Home/type44.jpg');
                    text(' ');
                  }
                  text(' ');
                  if (t.active.level >= 1) {
                    text(' ');
                    if (t.tribe !== true) {
                      text(' ');
                      image(s.imgpath + 'Home/type44b.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'Home/type44c.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text('  ');
                if (t.active.type === 46) {
                  el('div', { class: 'raana-classroom-typepic' }, () => {
                    if (t.active.level === 0) {
                      html(' <img src="Mods/HouseWars/classroom0.png"> ');
                    } else if (t.active.level === 1) {
                      html(' <img src="Mods/HouseWars/classroom1.png"> ');
                    } else {
                      html(' <img src="Mods/HouseWars/classroom2.png"> ');
                    }
                  });
                }
                text(' ');
                if (t.active.type === 45) {
                  text(' ');
                  if (t.active.level <= 0) {
                    text(' ');
                    if (t.active.furn6 >= 1 || t.active.furn7 >= 1) {
                      text(' ');
                      image(s.imgpath + 'Home/type45b.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'Home/type45.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.active.level >= 1) {
                    text(' ');
                    if (t.active.furn6 >= 1 || t.active.furn7 >= 1) {
                      text(' ');
                      image(s.imgpath + 'Home/type45d.jpg');
                      text(' ');
                    } else {
                      text(' ');
                      image(s.imgpath + 'Home/type45c.jpg');
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                }
              });
            } else {
              el('center', {}, () => {
                el('div', { class: 'storytop' }, () => {
                  html('<br>');
                  el('div', { class: 'row' }, () => {
                    el('div', { class: 'resholder right' }, () => {
                      html('<div class="tex5px"><br></div>');
                      if (s.floor >= 1) {
                        el('div', { class: 'lighthover' }, () => {
                          imageLink(s.imgpath + 'Butt/carrowleft.png', 'House2', () => {
                            s.floor -= 1;
                            s.softstair = true;
                          });
                        });
                      } else {
                        el('div', { class: 'opac' }, () => {
                          image(s.imgpath + 'Butt/carrowleft.png');
                        });
                      }
                    });
                    html('<div class="resholderbig"></div><div class="resholderbig"></div>');
                    el('div', { class: 'resholder left' }, () => {
                      html('<div class="tex5px"><br></div>');
                      if (s.floor <= 1) {
                        el('div', { class: 'lighthover' }, () => {
                          imageLink(s.imgpath + 'Butt/carrowright.png', 'House2', () => {
                            s.floor += 1;
                            s.softstair = true;
                          });
                        });
                      } else {
                        el('div', { class: 'opac' }, () => {
                          image(s.imgpath + 'Butt/carrowright.png');
                        });
                      }
                    });
                  });
                });
              });
              el('div', { class: 'headsign' }, () => {
                if (s.ownbrobook2 >= 2) {
                  show(s.mchouse, '$mchouse');
                } else {
                  text('My household');
                }
                html('<br><div class="tex9px"><br></div>');
                el('div', { class: 'tex15px center bold' }, () => {
                  el('em', {}, () => {
                    text(' ');
                    if (s.floor === 1) {
                      text(' Bottom floor ');
                    } else if (s.floor === 2) {
                      text(' Top floor ');
                    } else {
                      text(' Basement ');
                    }
                    text(' ');
                  });
                });
              });
              html('<br>');
              if (s.floor === 1) {
                text(' ');
                image(s.imgpath + 'Home/house.png');
                el('div', { class: 'room1 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.liveroom.name, '$mch.liveroom.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon1.png', 'House2', () => {
                        s.activeroom = 1;
                      });
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'room2 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.office.name, '$mch.office.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_office.png', 'House2', () => {
                        s.activeroom = 3;
                      });
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'room3 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.kitchen.name, '$mch.kitchen.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_kitchen.png', 'House2', () => {
                        s.activeroom = 4;
                      });
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'room4 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.room1.name, '$mch.room1.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_' + s.mch.room1.type + '.png', 'House2', () => {
                        s.activeroom = 11;
                        s.action2 = 0;
                      });
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'room5 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.bathroom.name, '$mch.bathroom.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_bath.png', 'House2', () => {
                        s.activeroom = 5;
                      });
                      text(' ');
                    },
                  );
                });
              }
              text(' ');
              if (s.floor === 2) {
                text(' ');
                image(s.imgpath + 'Home/house2.png');
                el('div', { class: 'room6 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.bedroom.name, '$mch.bedroom.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_master.png', 'House2', () => {
                        s.activeroom = 2;
                      });
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'room7 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.room2.name, '$mch.room2.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_' + s.mch.room2.type + '.png', 'House2', () => {
                        s.activeroom = 12;
                        s.action2 = 0;
                      });
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'room8 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.room3.name, '$mch.room3.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_' + s.mch.room3.type + '.png', 'House2', () => {
                        s.activeroom = 13;
                        s.action2 = 0;
                      });
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'room2 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.room4.name, '$mch.room4.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_' + s.mch.room4.type + '.png', 'House2', () => {
                        s.activeroom = 14;
                        s.action2 = 0;
                      });
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'room9 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.room5.name, '$mch.room5.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_' + s.mch.room5.type + '.png', 'House2', () => {
                        s.activeroom = 15;
                        s.action2 = 0;
                      });
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'room10 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.room6.name, '$mch.room6.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_' + s.mch.room6.type + '.png', 'House2', () => {
                        s.activeroom = 16;
                        s.action2 = 0;
                      });
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'room11 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.room7.name, '$mch.room7.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_' + s.mch.room7.type + '.png', 'House2', () => {
                        s.activeroom = 17;
                        s.action2 = 0;
                      });
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'room12 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.room8.name, '$mch.room8.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_' + s.mch.room8.type + '.png', 'House2', () => {
                        s.activeroom = 18;
                        s.action2 = 0;
                      });
                      text(' ');
                    },
                  );
                });
              }
              text(' ');
              if (s.floor === 0) {
                html('<div class="raana-basement-map"><img src="Mods/HouseWars/Home0.1.png"></div>');
                if (s.luitalk1 === 1) {
                  el('div', { class: 'blackg1 lighthover' }, () => {
                    imageLink(s.imgpath + 'Maps/lui.png', 'M3Scaving', () => {
                      s.m3scaving = 37;
                      s.adpos = 0;
                    });
                  });
                }
                el('div', { class: 'bondroom lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.bondroom.name, '$mch.bondroom.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_bond.png', 'House2', () => {
                        s.activeroom = 6;
                        s.action2 = 0;
                      });
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'dormshome lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.dorms.name, '$mch.dorms.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_dorms.png', 'House2', () => {
                        s.activeroom = 7;
                        s.action2 = 0;
                      });
                      text(' ');
                    },
                  );
                });
                if (setup.raanaModuleEnabledV16146('classroom')) {
                  el('div', { class: 'raana-classroom lighthover' }, () => {
                    hovertip('Classroom', () => {
                      text(' ');
                      imageLink('Mods/HouseWars/classroom.png', 'House2', () => {
                        s.activeroom = 24;
                        s.action2 = 0;
                      });
                      text(' ');
                    });
                  });
                }
                el('div', { class: 'croom1 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.room10.name, '$mch.room10.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_' + s.mch.room10.type + '.png', 'House2', () => {
                        s.activeroom = 20;
                        s.action2 = 0;
                      });
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'croom2 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.room11.name, '$mch.room11.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_' + s.mch.room11.type + '.png', 'House2', () => {
                        s.activeroom = 21;
                        s.action2 = 0;
                      });
                      text(' ');
                    },
                  );
                });
                el('div', { class: 'croom3 lighthover' }, () => {
                  hovertip(
                    () => {
                      show(s.mch.room12.name, '$mch.room12.name');
                    },
                    () => {
                      text(' ');
                      imageLink(s.imgpath + 'Home/icon_' + s.mch.room12.type + '.png', 'House2', () => {
                        s.activeroom = 22;
                        s.action2 = 0;
                      });
                      text(' ');
                    },
                  );
                });
              }
              text('  ');
            }
          });
        });
      } else {
        html('<br><br><br><br>');
        el('center', {}, () => {
          if (s.nopage === undefined) {
            html(' <strong>WHAT SHALL YOUR HOUSE BE CALLED?</strong><br>');
            textbox('$mchouse', '');
            html('<br><br>');
            el('div', { class: 'ulvendor' }, () => {
              action('Continue', () => {
                text(' \t');
                s.mchouse = s.mchouse.trim();
                text(' ');
                delete s.inputname2;
                text(' \t');
                if (s.mchouse === '') {
                  text(' \t\t');
                  replace('#input-error', () => {
                    html('<center>Please enter at least one character.</center>');
                  });
                  text(' \t');
                } else {
                  text(' \t\t');
                  goto('House2');
                  text(' \t');
                }
                text(' ');
              });
            });
            html('<span id="input-error"></span> ');
          }
          text(' ');
          if (s.nopage === 1) {
            html(" <strong>CHANGE NAME (NICOLE'S NEWS PAPER)</strong><br>");
            textbox('$nicpaper', '');
            html('<br><br>');
            el('div', { class: 'ulvendor' }, () => {
              action('Continue', () => {
                text(' \t');
                s.nicpaper = s.nicpaper.trim();
                text(' ');
                delete s.inputname;
                text(' ');
                delete s.nopage;
                text(' \t');
                if (s.nicpaper === '') {
                  text(' \t\t');
                  replace('#input-error', () => {
                    html('<center>Please enter at least one character.</center>');
                  });
                  text(' \t');
                } else {
                  text(' \t\t');
                  goto('House2');
                  text(' \t');
                }
                text(' ');
              });
            });
            html('<span id="input-error"></span> ');
          }
        });
      }
      text('  ');
      delete s.viewraxior;
      text(' ');
      include('NewSounds');
      s.removebutt = false;
    });
  });
}
