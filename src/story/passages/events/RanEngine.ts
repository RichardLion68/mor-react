// Migrated from Twine passage "RanEngine" (tags: menu no-transition gray).
import {
  action,
  audio,
  el,
  goto,
  hovertip,
  html,
  image,
  include,
  link,
  random,
  s,
  show,
  t,
  text,
  values,
} from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'RanEngine', tags: ['menu', 'no-transition', 'gray'] };

export default function p_RanEngine() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          if (s.killstacey === true) {
            text(' ');
            delete s.quest_staceyname;
            text(' ');
            delete s.quest_stacey;
            text(' ');
            delete s.quest_stacey2;
            text(' ');
            delete s.quest_staceyloc;
            text(' ');
            delete s.killstacey;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          delete s.checkin;
          include('GirlCheck');
          el('div', { class: 'headsign' }, () => {
            if (s.wopos === 3) {
              text('Redhaven');
              t.bloc = 1;
            }
            text(' ');
            if (s.wopos === 10) {
              text('Westside heights');
              t.bloc = 3;
              t.dan = true;
            }
            text(' ');
            if (s.wopos === 20) {
              text('Hamilton square');
              t.bloc = 2;
              t.rich = true;
            }
            text(' ');
            if (s.wopos === 25) {
              text('South Redhaven');
            }
            text(' ');
            if (s.wopos === 29) {
              text('Ishir valley');
            }
            text(' ');
            if (s.wopos === 30) {
              text('Whitehaven');
            }
            text(' ');
            if (s.wopos === 37) {
              text('North Whitehaven');
            }
            text(' ');
            if (s.wopos === 38) {
              text('Raven woods');
            }
            text(' ');
            if (s.wopos === 40) {
              text("crow's end");
            }
            text(' ');
            if (s.wopos === 45) {
              text('Procoms ');
              if (s.killedkira === undefined) {
                text(' ');
                t.dan = true;
              }
            }
            text(' ');
            if (s.wopos === 50) {
              text('the docks');
              t.bloc = 5;
              t.dan = true;
            }
            text(' ');
            if (s.wopos === 55) {
              text('Marston swamps');
              t.dan = true;
            }
            text(' ');
            if (s.wopos === 58) {
              text('The wetlands');
              t.dan = true;
            }
            text(' ');
            if (s.wopos === 59) {
              text("cole's canyon");
              t.dan = true;
              t.cave = true;
              t.gold = true;
            }
            text(' ');
            if (s.wopos === 60) {
              text('watery eyes');
              t.bloc = 6;
              t.dan = true;
            }
            text(' ');
            if (s.wopos === 65) {
              text('marston avenue');
              t.bloc = 4;
              t.dan = true;
            }
            text(' ');
            if (s.wopos === 70) {
              text('stokke hills');
              t.bloc = 7;
              t.dan = true;
            }
            text(' ');
            if (s.wopos === 75) {
              text("kasey's park");
              t.bloc = 8;
              t.dan = true;
            }
            text(' ');
            if (s.wopos === 76) {
              text('myrdalen');
            }
            text(' ');
            if (s.wopos === 80) {
              text('Raikan');
            }
            text(' ');
            if (s.wopos === 85) {
              text('crystal hills');
              t.rich = true;
            }
            text(' ');
            if (s.wopos === 92) {
              text('crystal heights');
              t.rich = true;
            }
            text(' ');
            if (s.wopos === 96) {
              text('the palace');
              t.rich = true;
            }
            text(' ');
            if (s.wopos === 100) {
              text("imogen's barrow");
              t.bloc = 9;
              t.dan = true;
              t.dengitrap = true;
            }
            text(' ');
            if (s.wopos === 105) {
              text("preacher's pond");
              t.bloc = 10;
              t.dan = true;
              t.gold = true;
            }
            text(' ');
            if (s.wopos === 110) {
              text('darkmere');
              t.dan = true;
              t.dengitrap = true;
            }
            text(' ');
            if (s.wopos === 111) {
              text('corazon');
              t.dan = true;
              t.gold = true;
            }
            text(' ');
            if (s.wopos === 112) {
              text('hamah bay');
              t.bloc = 11;
              t.dan = true;
            }
            text(' ');
            if (s.wopos === 115) {
              text('blackfang valley');
              t.dan = true;
              t.cave = true;
              t.dengitrap = true;
            }
            text(' ');
            if (s.wopos === 120) {
              text("bela's marsh");
              t.dan = true;
              t.gold = true;
            }
            text(' ');
            if (s.wopos === 130) {
              text('Kahill outpost');
              t.dan = true;
            }
            text(' ');
            if (s.wopos === 135) {
              text('Silfren Woods');
              t.dan = true;
              t.cave = true;
            }
            text(' ');
            if (s.wopos === 140) {
              text("Sewo's Bend");
              t.dan = true;
              t.cave = true;
            }
            text(' ');
            if (s.wopos === 145) {
              text('Zapin Fields');
            }
            text(' ');
            if (s.wopos === 160) {
              text('Arvannis');
            }
            text(' ');
            if (s.wopos === 170) {
              text("Gritter's Cove");
            }
            text(' ');
            if (s.wopos === 201) {
              text('Avonmore island');
            }
          });
          if (
            s.firstdesc === 1 &&
            s.action !== 5 &&
            s.boffer !== 2 &&
            s.bhvalue !== 2 &&
            s.onewithnature !== true &&
            s.action !== 6
          ) {
            text(' ');
            if (s.goldpan >= 1 || s.gemstone >= 1) {
              s.noshow = true;
            }
            text(' ');
            include('WeatherTimeEffect');
            text(' ');
          }
          text(' ');
          if (s.firstdesc === undefined) {
            text(' ');
            t.firstdesc = true;
            text(' ');
            include('RanTexts');
            text(' ');
            s.firstdesc = 1;
            text(' ');
          }
          text(' ');
          if (s.onewithnature === true) {
            text(' ');
            include('RanTexts');
            text(' ');
            delete s.onewithnature;
            text(' ');
          }
          text(' ');
          if (s.action === 1) {
            text(' ');
            t.scavscene = random(1, 8);
            text(
              " You spend one hour searching the local area for valuable goods that doesn't require you to rob, pillage or steal from another person.  ",
            );
            t.npchelp = 0;
            if (s.cs1_girlid >= 1 && s.cs1_survival >= 40) {
              t.npchelp += 5;
            }
            if (s.cs2_girlid >= 1 && s.cs2_survival >= 40) {
              t.npchelp += 5;
            }
            if (s.cs3_girlid >= 1 && s.cs3_survival >= 40) {
              t.npchelp += 5;
            }
            if (s.cs4_girlid >= 1 && s.cs4_survival >= 40) {
              t.npchelp += 5;
            }
            if (s.cs1_girlid >= 1 && s.cs1_traitscav >= 70) {
              t.npchelp += 10;
            }
            if (s.cs2_girlid >= 1 && s.cs2_traitscav >= 70) {
              t.npchelp += 10;
            }
            if (s.cs3_girlid >= 1 && s.cs3_traitscav >= 70) {
              t.npchelp += 10;
            }
            if (s.cs4_girlid >= 1 && s.cs4_traitscav >= 70) {
              t.npchelp += 10;
            }
            html('<br><br>');
            el('li', {}, () => {
              html('<strong>Survival skill:</strong> ');
              show(s.survival, '$survival');
              text('.');
            });
            if (s.mctraitscav >= 100) {
              html('<li><strong>Scavenger Trait bonus:</strong> <div class="green">+5.</div></li>');
            }
            el('li', {}, () => {
              html('<strong>Follower assistants:</strong> ');
              if (s.followers <= 0) {
                text('+0');
              } else if (s.followers >= 1) {
                if (t.npchelp >= 1) {
                  el('div', { class: 'green' }, () => {
                    hovertip(
                      () => {
                        for (t.helpy of values(s.npc)) {
                          if (
                            t.helpy.dayblock === 999 &&
                            t.helpy.scarefactor <= 2 &&
                            (t.helpy.survival >= 40 || t.helpy.traitscav >= 70)
                          ) {
                            el('li', {}, () => {
                              show(t.helpy.girlname, '_helpy.girlname');
                              text(' (');
                              if (t.helpy.traitscav <= 0) {
                                text('+5');
                              } else if (t.helpy.survival >= 40 && t.helpy.traitscav >= 70) {
                                text('+15');
                              } else {
                                text('+10');
                              }
                              text(')');
                            });
                          }
                        }
                      },
                      () => {
                        text('+');
                        show(t.npchelp, '_npchelp');
                        text('.');
                      },
                    );
                  });
                } else {
                  text('+0');
                }
              }
            });
            s.action = 1;
            addhours(1);
            text(' ');
            s.daycount += 10;
            text(' ');
            s.stampoints -= 5;
            text(' ');
            t.ran = random(1, 5);
            text(' ');
            t.ran2 = random(1, 12);
            text(' ');
            t.ran3 = random(1, 5);
            text(' ');
            t.ran6 = random(1, 15);
            text(' ');
            t.survival = true;
            text(' ');
            include('DiceRolls');
            s.chance = s.survival;
            s.chance -= s.skillroll;
            if (s.cs1_girlid >= 1 && s.cs1_survival >= 40) {
              s.chance += 5;
            }
            if (s.cs2_girlid >= 1 && s.cs2_survival >= 40) {
              s.chance += 5;
            }
            if (s.cs3_girlid >= 1 && s.cs3_survival >= 40) {
              s.chance += 5;
            }
            if (s.cs4_girlid >= 1 && s.cs4_survival >= 40) {
              s.chance += 5;
            }
            if (s.cs1_girlid >= 1 && s.cs1_traitscav >= 70) {
              s.chance += 10;
            }
            if (s.cs2_girlid >= 1 && s.cs2_traitscav >= 70) {
              s.chance += 10;
            }
            if (s.cs3_girlid >= 1 && s.cs3_traitscav >= 70) {
              s.chance += 10;
            }
            if (s.cs4_girlid >= 1 && s.cs4_traitscav >= 70) {
              s.chance += 10;
            }
            if (s.survival >= 80) {
              t.ran2 += 1;
            }
            if (t.dan !== true) {
              s.chance -= 15;
            }
            if (t.rich === true) {
              s.chance -= 25;
            }
            if (t.dan === true) {
              s.chance += 15;
              t.ran2 += 1;
            }
            html('<br>');
            if (s.chance >= 1) {
              text(' ');
              include('Success');
              html('<br><br> Your scavenger run bears fruit! <br><br>');
              el('strong', {}, () => {
                text(' ');
                if (s.wopos !== 75 && s.wopos <= 99) {
                  text(' ');
                  if (t.ran === 1) {
                    text(' ');
                    if (s.skillroll === 69) {
                      html('1 Combat knife added to Inventory.<br>');
                      s.ownknife += 1;
                    }
                    text(' ');
                    if (s.skillroll === 55 && t.dan === true) {
                      html('1 Pistol (9mm) added to Inventory.<br>');
                      s.ownpistol += 1;
                    }
                    text(' ');
                    if (s.skillroll === 52 && t.rich === true) {
                      html('1 unit of Gold added to Inventory.<br>');
                      s.gold += 1;
                    }
                    text(' ');
                    if (s.skillroll === 56) {
                      html('2 units of Silver added to Inventory.<br>');
                      s.silver += 2;
                    }
                    text(' ');
                    if (s.skillroll === 58) {
                      html('1 Power Core added to Inventory.<br>');
                      s.pcores += 1;
                    }
                    text(' ');
                    if (s.skillroll === 54) {
                      html('2 Injectors added to Inventory.<br>');
                      s.injectors += 2;
                    }
                    text(' ');
                    show(t.ran2, '_ran2');
                    text(' Merchandise added to Inventory.  ');
                    s.swag += t.ran2;
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text(' ');
                    if (s.skillroll === 69) {
                      html('1 unit of Durasteel added to Inventory.<br>');
                      s.durasteel += 1;
                    }
                    text(' ');
                    if (s.skillroll === 55) {
                      html('2 Ropes added to Inventory.<br>');
                      s.ownrope += 2;
                    }
                    text(' ');
                    if (s.skillroll === 15 && t.dan === true) {
                      html('1 Rifle (30-06) added to Inventory.<br>');
                      s.ownrifle += 1;
                    }
                    text(' ');
                    if (s.skillroll === 58) {
                      html('3 Energy Cells added to Inventory.<br>');
                      s.aenergy += 3;
                    }
                    text(' ');
                    if (s.skillroll === 44) {
                      html('1 Tendstim added to Inventory.<br>');
                      s.ownstimb += 1;
                    }
                    text(' ');
                    if (s.skillroll === 52 && t.rich === true) {
                      html('1 Gold added to Inventory.<br>');
                      s.gold += 1;
                    }
                    text(' ');
                    show(t.ran2, '_ran2');
                    text(' Scrap metal added to Inventory.  ');
                    s.scrap += t.ran2;
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text(' ');
                    if (s.skillroll === 69) {
                      html('1 Tendstim added to Inventory.<br>');
                      s.ownstimb += 1;
                    }
                    text(' ');
                    if (s.skillroll === 55) {
                      html('1 String bikini added to Inventory.<br>');
                      s.ownlace += 1;
                    }
                    text(' ');
                    if (s.skillroll === 65) {
                      html('1 unit of Silver added to Inventory.<br>');
                      s.silver += 1;
                    }
                    text(' ');
                    if (s.skillroll === 58) {
                      html('2 Energy Cells added to Inventory.<br>');
                      s.aenergy += 2;
                    }
                    text(' ');
                    if (s.skillroll === 23 && t.rich === true) {
                      html('1 unit of Durasteel added to Inventory.<br>');
                      s.durasteel += 1;
                    }
                    text(' ');
                    if (s.skillroll === 52 && t.rich === true) {
                      html('1 unit of Gold added to Inventory.<br>');
                      s.gold += 1;
                    }
                    text(' ');
                    show(t.ran2, '_ran2');
                    text(' Fasteners added to Inventory. ');
                    s.connect += t.ran2;
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 4) {
                    html(' 5 Merchandise added to Inventory.<br>');
                    if (s.skillroll === 69) {
                      html('1 Tendstim added to Inventory.<br>');
                      s.ownstimb += 1;
                    }
                    text(' ');
                    if (s.skillroll === 55) {
                      html('2 Energy cells added to Inventory.<br>');
                      s.aenergy += 2;
                    }
                    text(' ');
                    if (s.skillroll === 65) {
                      html('1 unit of Silver added to Inventory.<br>');
                      s.silver += 1;
                    }
                    text(' ');
                    if (s.skillroll === 15 && t.dan === true) {
                      html('1 Shotgun added to Inventory.<br>');
                      s.ownshotgun += 1;
                    }
                    text(' ');
                    if (s.skillroll === 52 && t.rich === true) {
                      html('1 unit of Gold added to Inventory.<br>');
                      s.gold += 1;
                    }
                    text(' ');
                    show(t.ran2, '_ran2');
                    text(' Scrap metal added to Inventory. ');
                    s.scrap += t.ran2;
                    text(' ');
                    s.swag += 5;
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    html(' 1 Scrap metal added to Inventory.<br>');
                    if (s.skillroll === 69) {
                      html('1 Tendstim added to Inventory.<br>');
                      s.ownstimb += 1;
                    }
                    text(' ');
                    if (s.skillroll === 55) {
                      html('1 Sword added to Inventory.<br>');
                      s.ownsword += 1;
                    }
                    text(' ');
                    if (s.skillroll === 15 && t.dan === true) {
                      html('25 Bolts added to Inventory.<br>');
                      s.bolts += 25;
                    }
                    text(' ');
                    if (s.skillroll === 44) {
                      html('1 unit of Durasteel added to Inventory.<br>');
                      s.durasteel += 1;
                    }
                    text(' ');
                    show(t.ran2, '_ran2');
                    text(' Merchandise added to Inventory. ');
                    s.scrap += 1;
                    text(' ');
                    s.swag += t.ran2;
                    text(' ');
                  }
                  text('  ');
                } else {
                  text(' ');
                  if (t.ran === 1) {
                    text(' ');
                    if (s.skillroll === 69) {
                      html('1 Sword added to Inventory.<br>');
                      s.ownsword += 1;
                    }
                    html(' 4 units of Scrap metal added to Inventory.<br> 3 units of Wood added to Inventory. ');
                    s.wood += 3;
                    text(' ');
                    s.scrap += 4;
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 2) {
                    text(' ');
                    if (s.skillroll === 69) {
                      html('1 Combat knife added to Inventory.<br>');
                      s.ownknife += 1;
                    }
                    text(' ');
                    if (s.skillroll === 58) {
                      html('3 Energy Cells added to Inventory.<br>');
                      s.aenergy += 3;
                    }
                    html(' 3 units of Scrap metal added to Inventory.<br>');
                    show(t.ran2, '_ran2');
                    text(' Wood added to Inventory. ');
                    s.wood += t.ran2;
                    text(' ');
                    s.scrap += 3;
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 3) {
                    text(' ');
                    if (s.skillroll === 69) {
                      html('12 Bolts added to Inventory.<br>');
                      s.bolts += 12;
                    }
                    text(' ');
                    if (s.skillroll === 59) {
                      html('1 unit of Gold added to Inventory.<br>');
                      s.gold += 1;
                    }
                    text(' ');
                    if (s.skillroll === 58) {
                      html('2 Tendstims added to Inventory.<br>');
                      s.ownstimb += 2;
                    }
                    text(' 10 units of Wood added to Inventory. ');
                    s.wood += 10;
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 4) {
                    text(' ');
                    if (s.skillroll === 69) {
                      html('12 Shotgun shells added to Inventory.<br>');
                      s.a12g += 12;
                    }
                    text(' ');
                    if (s.skillroll === 59) {
                      html('1 unit of Durasteel added to Inventory.<br>');
                      s.durasteel += 1;
                    }
                    text(' 12 units of Wood added to Inventory. ');
                    s.wood += 12;
                    text(' ');
                  }
                  text(' ');
                  if (t.ran === 5) {
                    text(' ');
                    if (s.skillroll === 59) {
                      html('1 unit of Gold added to Inventory.<br>');
                      s.gold += 1;
                    }
                    text(' ');
                    if (s.skillroll === 55) {
                      html('1 unit of Durasteel added to Inventory.<br>');
                      s.durasteel += 1;
                    }
                    text(' ');
                    show(t.ran2, '_ran2');
                    text(' Merchandice added to Inventory. ');
                    s.swag += t.ran2;
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
              if (s.followers >= 1) {
                text(' ');
                if (t.laikahere === true) {
                  html('<br><br>');
                  t.laikasay = true;
                  include('RanTexts');
                  text(' ');
                } else {
                  html('<br><br>');
                  if (t.genmerc !== undefined) {
                    text(' ');
                    t.scavsay = true;
                    text(' ');
                    include('RanTexts');
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.survival <= 79) {
                text(' ');
                if (s.skillroll <= 4 || s.skillroll === 69) {
                  html('<br><br> Your <strong>Survival skill (+1)</strong> has increased! ');
                  s.survival += 1;
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.chance <= 0) {
              text(' ');
              include('Fail');
              html('<br><br> Unfortunately, you fail to find anything interesting. ');
            }
            text(' ');
            if (t.dan === true && t.ran6 <= 3 && s.action10 !== true) {
              html('<br><br><div class="red">AMBUSH!</div><br>');
              el('strong', {}, () => {
                show(s.crewword, '$crewword');
                text(" are suddenly attacked by a gang of other scavengers! There's no way you can escape this fight.");
              });
              text(' ');
              t.fight = true;
              text(' ');
              t.nogo = true;
              text(' ');
              s.ene1 = random(1, 3);
              text(' ');
              s.ene2 = random(1, 3);
              text(' ');
              s.rempass = s.return;
              text(' ');
            }
            text(' ');
            if (t.fight !== true) {
              text(' ');
              s.action = 0;
              text(' ');
              s.action1 = false;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.boffer === 2) {
            html(
              ' <strong>You:</strong> <em>' +
                'Alright. You got a deal. I just want booze and women. 600 silver dollars can buy me that. Now get lost before I change my mind!</em>' +
                '<br><br><div class="blink_me"> <center><strong>BOUNTY MISSION CANCELLED!</strong></center> </div>',
            );
            if (s.effect === true) {
              text(' ');
              audio('complete', 'volume', 0.8, 'play');
              text(' ');
            }
            delete s.boffer;
          }
          text(' ');
          if (s.bhvalue === 2) {
            html(
              ' <strong>You:</strong> <em>' +
                "Well... Alright. Only because I'm a good fucking guy. Hand em' over. Before I change my mind.</em>" +
                '<br><br>' +
                ' The family man thanks you from the bottom of his heart and gives you a pouch of goods before the group hurries away. <br>' +
                '<br>',
            );
            t.rand = random(1, 10);
            el('strong', {}, () => {
              text(' ');
              if (t.rand === 1) {
                text('Rifle added to Inventory.');
                s.ownrifle += 1;
              }
              text(' ');
              if (t.rand === 2) {
                text('Shotgun added to Inventory.');
                s.ownshotgun += 1;
              }
              text(' ');
              if (t.rand === 3) {
                text('15 Energy cells added to Inventory.');
                s.aenergy += 15;
              }
              text(' ');
              if (t.rand === 4) {
                text('20 units of Merchandise added to Inventory.');
                s.swag += 20;
              }
              text(' ');
              if (t.rand === 5) {
                text('50 rounds of 7.62 ammo added to Inventory.');
                s.a556 += 50;
              }
              text(' ');
              if (t.rand === 6) {
                text('5 String bikinis added to Inventory.');
                s.ownlace += 5;
              }
              text(' ');
              if (t.rand === 7) {
                text('Assault rifle added to Inventory.');
                s.ownautorifle += 1;
              }
              text(' ');
              if (t.rand === 8) {
                text('2 units of Gold added to Inventory.');
                s.gold += 2;
              }
              text(' ');
              if (t.rand === 9) {
                text('2 Power cores added to Inventory.');
                s.pcores += 2;
              }
              text(' ');
              if (t.rand === 10) {
                text('100 units of Gunpowder added to Inventory.');
                s.gpow += 100;
              }
              text(' ');
            });
            html(
              '<br><br><br><div class="blink_me"> <center><strong>BOUNTY MISSION CANCELLED!</strong></center>' +
                ' </div>',
            );
            delete s.bhvalue;
          }
          text(' ');
          if (s.action === 5) {
            text(' ');
            if (s.bh1 !== undefined) {
              text(' ');
              t.name = s.bh1[0];
              text(' ');
              t.lastname = s.bh1[1];
              text(' ');
              t.crew = s.bh1[2];
              text(' ');
              t.back = s.bh1[10];
              text(' ');
              t.level = s.bh1[3];
              text(' ');
              t.occ = 1;
              text(' ');
              if (s.bh1[8] === 'Rapist') {
                t.occ = 2;
              }
              text(' ');
              if (s.bh1[8] === 'Ex-soldier' || s.bh1[8] === 'Huntsman' || s.bh1[8] === 'Raider') {
                t.occ = 3;
              }
              text(' ');
              if (s.bh1[8] === 'Merchant') {
                t.occ = 4;
              }
              text(' ');
            }
            text(' You spend an hour searching for your bounty, ');
            show(t.name, '_name');
            text(' ');
            show(t.lastname, '_lastname');
            html(', who you suspect might be hiding out somewhere in this area. <br><br>');
            if (t.bloc === s.bh_loc) {
              html('<center><div class="green">Target located!</div></center>');
              t.bhdesc = true;
              include('RanTexts');
              text(' ');
            } else {
              text(" Unfortunately, there's no sign of him ");
              if (t.crew >= 1) {
                text('or his crew');
              }
              text(' around here. ');
            }
            text(' ');
            if (s.stampoints >= 4) {
              s.stampoints -= 2;
            }
            text(' ');
            addhours(1);
            text(' ');
            s.daycount += 10;
            text(' ');
          }
          text(' ');
          if (s.action10 === true) {
            text(' You try to get your bearings again, following the vicious fight.  ');
            s.action10 = false;
            text(' ');
            s.return = s.rempass;
            text(' ');
          }
          text(' ');
          if (s.action === 6) {
            text(' ');
            t.ionalook = true;
            text(' ');
            include('RanTexts');
            text(' ');
            addhours(1);
            text(' ');
            s.daycount += 10;
            text(' ');
            s.stampoints -= 10;
            text(' ');
          }
          text(' ');
          if (s.goldpan >= 1 || s.gemstone >= 1) {
            text(' ');
            include('RanTexts');
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          t.ranloc = random(1, 4);
          if (s.goldpan >= 1 || s.gemstone >= 1) {
            text(' ');
            if (s.goldpan === 1) {
              text(' ');
              image(s.imgpath + 'Exterior/campgold.jpg');
              text(' ');
            }
            text(' ');
            if (s.goldpan === 2) {
              text(' ');
              image(s.imgpath + 'Exterior/campgold2.jpg');
              text(' ');
            }
            text(' ');
            if (s.gemstone >= 1) {
              text(' ');
              if (t.stone === undefined) {
                text(' ');
                image(s.imgpath + 'Exterior/gemstonecave.jpg');
                text(' ');
              } else if (t.stone === 1) {
                text(' ');
                image(s.imgpath + 'Exterior/gemstonecave1.jpg');
                text(' ');
              } else if (t.stone === 2) {
                text(' ');
                image(s.imgpath + 'Exterior/gemstonecave2.jpg');
                text(' ');
              } else if (t.stone === 3) {
                text(' ');
                image(s.imgpath + 'Exterior/gemstonecave3.jpg');
                text(' ');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.showpray !== true) {
              text(' ');
              if (s.wopos === 3) {
                image(s.imgpath + 'Exterior/loc_red.jpg');
              }
              text(' ');
              if (s.wopos === 10) {
                text(' ');
                image(s.imgpath + 'Exterior/loc_west' + t.ranloc + '.jpg');
                text(' ');
              }
              text(' ');
              if (s.wopos === 20) {
                image(s.imgpath + 'Exterior/loc_hamilton.jpg');
              }
              text(' ');
              if (s.wopos === 25) {
                image(s.imgpath + 'Exterior/loc_reds.jpg');
              }
              text(' ');
              if (s.wopos === 29) {
                image(s.imgpath + 'Exterior/loc_ishir.jpg');
              }
              text(' ');
              if (s.wopos === 30) {
                image(s.imgpath + 'Exterior/loc_white.jpg');
              }
              text(' ');
              if (s.wopos === 37) {
                image(s.imgpath + 'Exterior/loc_whiten.jpg');
              }
              text(' ');
              if (s.wopos === 38) {
                image(s.imgpath + 'Exterior/loc_raven.jpg');
              }
              text(' ');
              if (s.wopos === 40) {
                image(s.imgpath + 'Exterior/loc_crow.jpg');
              }
              text(' ');
              if (s.wopos === 45) {
                image(s.imgpath + 'Exterior/loc_procoms.jpg');
              }
              text(' ');
              if (s.wopos === 50) {
                image(s.imgpath + 'Exterior/loc_docks.jpg');
              }
              text(' ');
              if (s.wopos === 55) {
                image(s.imgpath + 'Exterior/loc_mar2.jpg');
              }
              text(' ');
              if (s.wopos === 58) {
                image(s.imgpath + 'Exterior/loc_wet.jpg');
              }
              text(' ');
              if (s.wopos === 59) {
                image(s.imgpath + 'Exterior/loc_cole.jpg');
              }
              text(' ');
              if (s.wopos === 60) {
                text(' ');
                t.scavscene = random(1, 8);
                text(' ');
                if (t.scavscene <= 2) {
                  text(' ');
                  image(s.imgpath + 'Exterior/loc_water.jpg');
                  text(' ');
                } else if (t.scavscene <= 3) {
                  text(' ');
                  image(s.imgpath + 'Exterior/loc_water2.jpg');
                  text(' ');
                } else if (t.scavscene <= 4) {
                  text(' ');
                  image(s.imgpath + 'Exterior/loc_water3.jpg');
                  text(' ');
                } else if (t.scavscene <= 6) {
                  text(' ');
                  image(s.imgpath + 'Exterior/loc_water4.jpg');
                  text(' ');
                } else if (t.scavscene <= 7) {
                  text(' ');
                  image(s.imgpath + 'Exterior/loc_water5.jpg');
                  text(' ');
                } else if (t.scavscene <= 9) {
                  text(' ');
                  image(s.imgpath + 'Exterior/loc_water6.jpg');
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (s.wopos === 65) {
                image(s.imgpath + 'Exterior/loc_mar.jpg');
              }
              text(' ');
              if (s.wopos === 70) {
                image(s.imgpath + 'Exterior/loc_stok.jpg');
              }
              text(' ');
              if (s.wopos === 75) {
                image(s.imgpath + 'Exterior/loc_kasey.jpg');
              }
              text(' ');
              if (s.wopos === 80) {
                image(s.imgpath + 'Exterior/loc_rai.jpg');
              }
              text(' ');
              if (s.wopos === 85) {
                image(s.imgpath + 'Exterior/loc_chills.jpg');
              }
              text(' ');
              if (s.wopos === 92) {
                image(s.imgpath + 'Exterior/loc_cheights.jpg');
              }
              text(' ');
              if (s.wopos === 96) {
                image(s.imgpath + 'Exterior/loc_palace.jpg');
              }
              text(' ');
              if (s.wopos === 100 && s.weatherroll <= 4) {
                image(s.imgpath + 'Exterior/loc_barrow.jpg');
              }
              text(' ');
              if (s.wopos === 100 && s.weatherroll >= 5) {
                image(s.imgpath + 'Exterior/loc_barrow2.jpg');
              }
              text(' ');
              if (s.wopos === 105) {
                image(s.imgpath + 'Exterior/loc_pond.jpg');
              }
              text(' ');
              if (s.wopos === 110) {
                image(s.imgpath + 'Exterior/loc_dark.jpg');
              }
              text(' ');
              if (s.wopos === 111) {
                image(s.imgpath + 'Exterior/loc_cora.jpg');
              }
              text(' ');
              if (s.wopos === 112) {
                image(s.imgpath + 'Exterior/loc_hamah.jpg');
              }
              text(' ');
              if (s.wopos === 115) {
                image(s.imgpath + 'Exterior/loc_black.jpg');
              }
              text(' ');
              if (s.wopos === 120) {
                image(s.imgpath + 'Exterior/loc_bela.jpg');
              }
              text(' ');
              if (s.wopos === 130) {
                image(s.imgpath + 'Exterior/loc_kahill.jpg');
              }
              text(' ');
              if (s.wopos === 135) {
                image(s.imgpath + 'Exterior/loc_silfren.jpg');
              }
              text(' ');
              if (s.wopos === 140) {
                image(s.imgpath + 'Exterior/loc_sewo.jpg');
              }
              text(' ');
              if (s.wopos === 145) {
                image(s.imgpath + 'Exterior/loc_zapin.jpg');
              }
              text(' ');
              if (s.wopos === 160) {
                image(s.imgpath + 'Exterior/loc_arvannis.jpg');
              }
              text(' ');
              if (s.wopos === 170) {
                image(s.imgpath + 'Exterior/gritters_town.jpg');
              }
              text(' ');
              if (s.wopos === 201) {
                image(s.imgpath + 'qpics/avonmore.jpg');
              }
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Exterior/onewithnature.jpg');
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
            if (t.fight !== true) {
              text(' ');
              if (t.bhdesc !== true && s.gemstone === undefined && s.goldpan === undefined) {
                text(' ');
                if (s.action1 !== true && s.stampoints >= 5) {
                  link('Scavenge area', 'RanEngine', () => {
                    s.action = 1;
                    s.action1 = true;
                  });
                } else {
                  html('<p class="usedpass">Scavenge area</p>');
                }
                text(' ');
                if (s.mcrel.faith === 6 && s.wopos >= 100 && s.prayers <= 4 && s.action1 !== true) {
                  link('Embrace Raana', 'RanEngine', () => {
                    s.onewithnature = true;
                  });
                }
                text('  ');
                if (t.ionago === true) {
                  text(' ');
                  link('Chase after her!', 'MScaving', () => {
                    s.mscaving = 64;
                    s.ionafirst = 99;
                    s.adpos = 0;
                  });
                  text(' ');
                }
                text(' ');
                if (s.ionafirst >= 11 && s.ionafirst <= 24) {
                  text(' ');
                  if (s.stampoints >= 12) {
                    link('Look for Iona Farley', 'RanEngine', () => {
                      s.action = 6;
                    });
                  } else {
                    html('<p class="usedpass">Look for Iona (too exhausted!)</p>');
                  }
                  text(' ');
                }
                text(' ');
                if (s.onbh === 1) {
                  text(' ');
                  if (s.bh1 !== undefined || s.bh2 !== undefined) {
                    text(' ');
                    if (s.action5 !== true) {
                      link('Track bounty', 'RanEngine', () => {
                        s.action5 = true;
                        s.action = 5;
                      });
                    } else {
                      html('<p class="usedpass">Track bounty</p>');
                    }
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (t.bhdesc === true) {
                text(' ');
                link('Fight!', 'CombatRoom', () => {
                  s.combat = 133;
                  s.rempass = s.return;
                });
                text(' ');
                if (s.boffer === 1 || s.bhvalue === 1) {
                  text(' ');
                  if (s.boffer === 1) {
                    link('Take offer (+$600)', 'RanEngine', () => {
                      s.onbh = 3;
                      s.boffer = 2;
                      s.cash += 600;
                      s.credit -= 10;
                      s.action = 0;
                    });
                  }
                  text(' ');
                  if (s.bhvalue === 1) {
                    link('Deal!', 'RanEngine', () => {
                      s.onbh = 3;
                      s.bhvalue = 2;
                      s.credit -= 10;
                      s.action = 0;
                    });
                  }
                  text(' ');
                } else {
                  text(' ');
                  link('Cancel bounty', 'RanEngine', () => {
                    s.onbh = 3;
                    s.action = 0;
                    s.prowlerbh = false;
                  });
                  text(' ');
                }
                text(' ');
              }
              text(' ');
            } else {
              html('<p class="usedpass">Scavenge area</p>');
              link('Fight!', 'CombatRoom', () => {
                s.combat = 132;
              });
              text(' ');
            }
            text(' ');
            if (s.ownprospect >= 1 && t.bhdesc !== true) {
              text(' ');
              if (t.gold === true && s.gemstone !== 1 && s.gemstone !== 2 && t.fight !== true && s.action1 !== true) {
                text(' ');
                if (s.goldpan === undefined && s.stampoints >= 5) {
                  link('Deploy camp (gold)', 'RanEngine', () => {
                    s.goldpan = 1;
                  });
                } else {
                  if (s.stampoints >= 5 && t.timeout === undefined) {
                    link('Search (gold)', 'RanEngine', () => {
                      s.goldpan = 2;
                    });
                  }
                  text(' ');
                  if (s.goldpan >= 1) {
                    text(' ');
                    action('leave camp', () => {
                      text(' ');
                      goto('RanEngine');
                      text(' ');
                      delete s.goldpan;
                      text(' ');
                    });
                    text(' ');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (t.cave === true && s.goldpan !== 1 && s.goldpan !== 2 && t.fight !== true && s.action1 !== true) {
                text(' ');
                if (s.gemstone === undefined && s.stampoints >= 5) {
                  link('Enter cave (gemstones)', 'RanEngine', () => {
                    s.gemstone = 1;
                    s.music = 6;
                    s.break = true;
                  });
                } else {
                  if (s.stampoints >= 5 && t.timeout === undefined) {
                    link('Search (gemstones)', 'RanEngine', () => {
                      s.gemstone = 2;
                    });
                  }
                  text(' ');
                  if (s.gemstone >= 1) {
                    text(' ');
                    action('exit cave', () => {
                      text(' ');
                      goto('RanEngine');
                      text(' ');
                      s.music = 1;
                      text(' ');
                      s.break = true;
                      text(' ');
                      delete s.gemstone;
                      text(' ');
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
            if (
              s.wopos === s.quest_staceyloc &&
              t.staceyhere === true &&
              s.quest_stacey === 200 &&
              t.fight !== true &&
              s.gemstone === undefined &&
              s.goldpan === undefined &&
              t.bhdesc !== true
            ) {
              text(' ');
              link('search for relic', 'M2Scaving', () => {
                s.m2scaving = 34;
                s.adpos = 0;
              });
              text(' ');
            }
            text(' ');
            if (
              s.wopos === s.quest_aes4loc &&
              s.quest_aes4 === 1 &&
              t.fight !== true &&
              s.gemstone === undefined &&
              s.goldpan === undefined &&
              t.bhdesc !== true
            ) {
              text(' ');
              link('track monster', 'M4Scaving', () => {
                s.m4scaving = 8;
                s.adpos = 0;
              });
              text(' ');
            }
            text(' ');
            if (
              s.wopos === 170 &&
              s.quest_docscav >= 1 &&
              s.quest_docscav <= 49 &&
              t.fight !== true &&
              s.gemstone === undefined &&
              s.goldpan === undefined &&
              t.bhdesc !== true
            ) {
              text(' ');
              link('gather silkleaf', 'M4Scaving', () => {
                s.m4scaving = 38;
                s.adpos = 0;
                s.music = 13;
                s.break = true;
              });
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text(' ');
            if (t.fight !== true && t.bhdesc !== true && s.gemstone !== 2 && s.gemstone !== 1) {
              text(' ');
              action(
                'Return',
                () => {
                  text(' ');
                  delete s.firstdesc;
                  text(' ');
                },
                s.return,
              );
              text(' ');
              delete s.ene1;
              text(' ');
              delete s.ene2;
              text(' ');
              delete s.rempass;
              text(' ');
            }
          });
          el('div', { class: 'alt3' }, () => {
            include('FacOver');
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
          t.spesave = true;
          include('LockedPark');
        });
        delete s.boffer;
      });
    });
  });
}
