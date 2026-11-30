// Migrated from Twine passage "Autosave2" (tags: gray no-transition menu nobr).
import {
  Save,
  StateApi,
  action,
  capture,
  el,
  goto,
  hovertip,
  html,
  image,
  include,
  legacy,
  link,
  popup,
  print,
  random,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';
import { date } from '../../widgets';

export const meta = { name: 'Autosave2', tags: ['gray', 'no-transition', 'menu', 'nobr'] };

export default function p_Autosave2() {
  el('div', { id: 'borderwrapem' }, () => {
    el('div', { id: 'wrapper' }, () => {
      s.noshow = true;
      setup.raanaTitanReportLifecycleV1687();
      t.events = 0;
      if (s.nathen === true) {
        text(' ');
        if (s.npc2) {
          text(' ');
          delete s.npc2;
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.npc2 === undefined && s.firstlogload === undefined) {
          text(' ');
          s.npc2 = s.npc;
          text(' ');
        }
        text(' ');
      }
      s.firstlogload = true;
      s.dreamchecker = true;
      if (s.inve.bura === undefined) {
        text(' ');
        s.inve.bura = { money: 0, main: 0, sec: 0, three: 0, four: 0, storage: 0, standing: 0, yield: 0, soldiers: 0 };
        text(' ');
      }
      if (s.marsband1 >= 1 || s.marsband2 >= 1 || s.marsband3 >= 1) {
        text(' ');
        t.marseffect = true;
        text(' ');
      }
      if (s.stokkeband1 >= 1 || s.stokkeband2 >= 1 || s.stokkeband3 >= 1 || s.stokkeband4 >= 1) {
        text(' ');
        t.stokkeeffect = true;
        text(' ');
      }
      if (s.goweather === 1) {
        text(' ');
        include('WeatherTimeEffect');
        text('   ');
        if (s.autosave === undefined) {
          text(' \t');
          s.autosave = 1;
          text(' ');
        }
        text(' ');
        if (s.autosaveperiod === undefined) {
          text(' \t');
          s.autosaveperiod = 1;
          text(' ');
        }
        text(' ');
        if (s.autosave >= 1) {
          text('   ');
          t.saveslot = 0;
          text('   ');
          if (s.autosave == 2) {
            text('   \t');
            if (s.rollingsave === undefined) {
              text('   \t\t');
              s.rollingsave = 1;
              text('   \t');
            } else {
              text('   \t\t');
              s.rollingsave = s.rollingsave % 2;
              text('   \t');
            }
            text('     ');
            t.saveslot = s.rollingsave;
            text('   ');
          } else {
            text('   \t');
            delete s.rollingsave;
            text('   ');
          }
          text('   ');
          t.save = true;
          text('      ');
          if (s.autosaveperiod > 1) {
            text('   \t');
            if (s.autosaveperiod == 2 && s.gameDate.getDay() != 0) {
              text('     \t');
              t.save = false;
              text('     ');
            } else if (s.autosaveperiod == 3 && s.gameDate.getDate() != 1) {
              text('     \t');
              t.save = false;
              text('     ');
            }
            text('   ');
          }
          text('      ');
          if (s.noautosave !== true && t.save) {
            text('       ');
            // Legacy SugarCube script kept as-is (modernise when convenient):
            legacy(() => {
              const slot = StateApi.temporary.saveslot;
              setTimeout(() => {
                Save.slots.save(slot, 'Autosave ' + (slot + 1));
              }, 100);
            });
            text('   ');
          }
          text('   ');
          if (s.rollingsave !== undefined) {
            text('   \t');
            s.rollingsave = s.rollingsave + 1;
            text('   ');
          }
          text(' ');
        }
        text('  ');
      }
      if (s.pollapp === undefined && t.deathevent === undefined && s.comesfromcamp !== true) {
        text(' ');
        t.esc1roll = random(1, 50);
        text(' ');
        t.esc2roll = random(1, 50);
        text(' ');
        t.esc3roll = random(1, 100);
        text(' ');
        t.esc4roll = random(1, 100);
        text(' ');
        t.esc5roll = random(1, 100);
        text(' ');
        t.esc6roll = random(1, 100);
        text(' ');
        t.esc7roll = random(1, 100);
        text(' ');
        t.esc8roll = random(1, 100);
        text('  ');
      }
      delete s.esc1;
      delete s.esc2;
      el('div', { class: 'row' }, () => {
        el('div', { class: 'introleft2' }, () => {
          el('div', { class: 'paddstory2' }, () => {
            el('div', { class: 'headsign' }, () => {
              if (s.comesfromcamp === true) {
                text('CAMP EVENTS');
              } else {
                text('DOMESTIC EVENTS');
              }
            });
          });
          el('div', { class: 'padd20right' }, () => {
            el('style', {}, () => {
              text(
                '.raana-domestic-events-scroll{width:calc(100% + 90px);max-height:600px;overflow-y:auto;overflow-x:hidden;padding-right:10px;box-sizing:border-box}.raana-street-crime-event img{width:450px;max-width:100%;height:auto}',
              );
            });
            el('div', { class: 'raana-domestic-events-scroll' }, () => {
              t.callplace = 0;
              include('RandomEngine');
              text(' ');
              t.callplace = 66;
              text(' ');
              include('RandomEngine');
              text('  ');
              if (s.raanaHeirEventV16143 !== undefined) {
                t.events += 1;
                t.critevent = true;
                t.nobutts = true;
                t.nocont = true;
                el('div', { class: 'center padd20right' }, () => {
                  html('<div class="headsign">A Profitable Investment</div> Your heir, ');
                  print(s.raanaHeirEventV16143.name);
                  text(
                    ', has taken the initiative and made a particularly profitable investment on behalf of your House. ',
                  );
                  print(s.raanaHeirEventV16143.name);
                  html(
                    ' now reports the success to you and suggests using the profits to strengthen your ties with another House. <br>' +
                      '<br>',
                  );
                  if (s.raanaHeirEventV16143.open !== true) {
                    el('div', { class: 'enbutt2' }, () => {
                      action('Resolve!', () => {
                        s.raanaHeirEventV16143.open = true;
                        goto('Autosave2');
                      });
                    });
                  } else {
                    html(' <strong>Which House would you like to favor?</strong><br><br>');
                    for (t.raanaHeirChoice of values(setup.raanaHeirFactionsV16143())) {
                      text(' ');
                      capture(['raanaHeirChoice'], () => {
                        action(
                          () => show(t.raanaHeirChoice.name),
                          () => {
                            setup.raanaHeirResolveV16143(t.raanaHeirChoice.key);
                            goto('Autosave2');
                          },
                        );
                      });
                      html(' (+1 Standing, +5 Loyalty)<br>');
                    }
                    text(' ');
                  }
                });
                html('<br>');
              }
              text(' ');
              if (
                s.raanaStreetReportDay === s.days &&
                s.raanaStreetCaught !== undefined &&
                s.raanaStreetCaught.length > 0
              ) {
                text(' ');
                for (t.streetCaught of values(s.raanaStreetCaught)) {
                  el('div', { class: 'raana-street-crime-event center padd20right' }, () => {
                    html('<img src="Mods/HouseWars/Street_crim.png"><br><br>');
                    el('span', { class: 'red' }, () => {
                      el('strong', {}, () => {
                        show(t.streetCaught.name, '_streetCaught.name');
                        text(' was caught committing street crimes! (STR -1, DEX -1, STM -1)');
                      });
                    });
                    html(
                      '<br><br>Your Household lost <strong>500 Influence</strong> and paid a <strong>$2,500 fine</strong>. ',
                    );
                  });
                  html('<br>');
                }
                text(' ');
              }
              text(' ');
              if (
                s.comesfromcamp !== true &&
                s.tavernroom === undefined &&
                setup.raanaLaraPurchasePendingV16130(StateApi.variables)
              ) {
                text(' ');
                include('RaanaLaraPurchaseV16130');
                text(' ');
                t.events += 1;
                text(' ');
              }
              text('  ');
              if (setup.raanaLaraQuestHintV1696()) {
                setup.raanaLaraQuestShowHintV1696();
                html(
                  '<br><strong>Lara:</strong> <em>' +
                    "I've heard there are creatures worth hunting in Blackfang Valley. Something more challenging than the usual pathetic bandits we keep killing. That is, if you have the courage.</em>" +
                    '<br><br>',
                );
              }
              text(' ');
              if (
                t.events === 0 &&
                !(
                  s.raanaStreetReportDay === s.days &&
                  s.raanaStreetCaught !== undefined &&
                  s.raanaStreetCaught.length > 0
                ) &&
                !setup.raanaLaraQuestHintV1696()
              ) {
                el('div', { class: 'center tex18px padd40left' }, () => {
                  if (s.comesfromcamp === true) {
                    html(' <em><strong>Nothing special happened in your camp tonight!</strong></em> ');
                  }
                  text(' ');
                  if (s.comesfromcamp !== true && s.tavernroom >= 1) {
                    html(' <em><strong>Nothing special happened at the tavern tonight!</strong></em> ');
                  }
                  text(' ');
                  if (s.comesfromcamp !== true && s.tavernroom === undefined) {
                    html(' <em><strong>Nothing special happened in your household today!</strong></em> ');
                  }
                });
              }
            });
            el('div', { class: 'endbutthold' }, () => {
              if (s.esc1 !== 1 && s.esc2 !== 1 && s.esc3 !== 1 && s.esc4 !== 1 && t.deathpro !== true) {
                html('<br>');
              }
              html('<br><div class="tex7px"><br></div>');
              if (s.foodget <= 0 && s.foodstuff <= 0 && s.comesfromcamp !== true && s.tavernroom === undefined) {
                html('<center> <div class="red"> OUT OF FOOD!<br> Day cycling disabled! </div> </center>');
                t.nobutts = true;
              }
              text(' ');
              if (
                s.esc1 === 1 ||
                s.esc2 === 1 ||
                t.deathpro === true ||
                t.escapeaction === true ||
                t.deathevent === true ||
                t.critevent === true
              ) {
                html(
                  '<center> <div class="red"> CLEAR ALL CRITICAL EVENTS<br>BEFORE CONTINUING! </div> <br><br> </center>',
                );
              }
              text(' ');
              if (t.nobutts !== true && s.comesfromcamp !== true && s.tavernroom === undefined) {
                el('div', { class: 'row padd40right' }, () => {
                  hovertip('New day', () => {
                    el('div', { class: 'resholder lighthover scale70' }, () => {
                      action(
                        () => {
                          image(s.imgpath + 'Butt/manbutthouse.png');
                        },
                        () => {
                          text(' ');
                          t.checkfirst = true;
                          text('  ');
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
                          delete s.esc1;
                          text(' ');
                          delete s.esc2;
                          text(' ');
                          delete s.esc3;
                          text(' ');
                          delete s.esc4;
                          text(' ');
                          delete s.esc5;
                          text(' ');
                          delete s.esc6;
                          text(' ');
                          delete s.esc7;
                          text(' ');
                          delete s.esc8;
                          text(' ');
                          delete s.event66done;
                          text(' ');
                          delete s.event66bdone;
                          text(' ');
                          delete s.say66;
                          text(' ');
                          delete s.pollapp;
                          text(' ');
                          delete s.pushcash;
                          text(' ');
                          delete s.buyeth;
                          text(' ');
                          delete s.w_pers;
                          text(' ');
                          delete s.av_pers;
                          text(' ');
                          delete s.avIn_pers;
                          text(' ');
                          delete s.jugmatch;
                          text(' ');
                          delete s.listenlon;
                          text(' ');
                          delete s.idolstuck;
                          text(' ');
                          delete s.escapeevent;
                          text(' ');
                          delete s.deathevent;
                          text(' ');
                          delete s.childevent;
                          text(' ');
                          delete s.childevent2;
                          text(' ');
                          delete s.childevent2sex;
                          text(' ');
                          delete s.nicsu;
                          text(' ');
                          delete s.nicsu2;
                          text(' ');
                          s.descroll3 = 0;
                          text(' ');
                          s.totswagin = 0;
                          text(' ');
                          s.tendswag = 0;
                          text(' ');
                          s.energyswag = 0;
                          text(' ');
                          s.duraswag = 0;
                          text(' ');
                          s.art1swag = 0;
                          text(' ');
                          s.art2swag = 0;
                          text(' ');
                          s.art3swag = 0;
                          text(' ');
                          delete s.cname;
                          text(' ');
                          delete s.cname2;
                          text(' ');
                          delete s.raiderattack;
                          text(' ');
                          delete s.raidloot;
                          text(' ');
                          delete s.raidchance;
                          text(' ');
                          delete s.checkraid;
                          text(' ');
                          delete s.raidedgold;
                          text(' ');
                          delete s.raidedsilver;
                          text(' ');
                          delete s.raidedfood;
                          text(' ');
                          delete s.raidedswag;
                          text(' ');
                          delete s.bedslavesex;
                          text(' ');
                          delete s.raidrepair;
                          text(' ');
                          delete s.stokkeen4holder;
                          text('  ');
                          goto('Autosave2');
                          text(' ');
                          if (s.battleship === 1) {
                            s.battleship = 2;
                          }
                          text(' ');
                          s.eventroll0 = random(1, 100);
                          text(' ');
                          s.eventroll1 = random(1, 100);
                          text(' ');
                          s.eventroll2 = random(1, 100);
                          text(' ');
                          s.eventroll3 = random(1, 100);
                          text(' ');
                          s.eventroll4 = random(1, 100);
                          text(' ');
                          s.eventroll5 = random(1, 100);
                          text(' ');
                          if (s.ver >= 10830) {
                            text(' ');
                            s.eventroll66 = random(1, 11);
                            text(' ');
                            if (s.ownkelly === undefined) {
                              s.eventroll66 = 6;
                            }
                            text(' ');
                            t.vempo = random(1, 3);
                            text(' ');
                            if (t.vempo <= 2) {
                              s.rannpc = random(0, 36);
                            }
                            text(' ');
                            if (t.vempo >= 3) {
                              s.rannpc = random(100, 200);
                            }
                            text('  ');
                          }
                          text(' ');
                          s.action8b = false;
                          text('  ');
                          t.raanaDeferredPoliticalRoll = setup.raanaGlobalEventAdvance();
                          text(' ');
                          if (t.raanaDeferredPoliticalRoll === null) {
                            text(' ');
                            s.pollroll = random(1, 130);
                            text(' ');
                            if (s.diff >= 3) {
                              s.pollroll += 2;
                            }
                            text(' ');
                          } else {
                            text(' ');
                            s.pollroll = t.raanaDeferredPoliticalRoll;
                            text(' ');
                          }
                          text(' ');
                          if (s.respro === 3) {
                            text(' ');
                            delete s.respro;
                            text(' ');
                            delete s.respro2;
                            text(' ');
                          }
                          text(' ');
                          if (s.paineevent === 1) {
                            s.paineevent = 2;
                          }
                          text(' ');
                          delete s.onlyonce;
                          text(' ');
                          s.randesc = random(1, 4);
                          text(' ');
                          s.dayend = true;
                          text(' ');
                          s.tired = false;
                          text(' ');
                          s.action = 1;
                          text(' ');
                          s.goweather = 1;
                          text(' ');
                          s.endtunnel = true;
                          text(' ');
                          include('ResetAllValues');
                          text(' ');
                        },
                      );
                    });
                  });
                  text(' ');
                  hovertip('Log', () => {
                    el('div', { class: 'resholder scale70 lighthover padd10right' }, () => {
                      if (s.nathen === true) {
                        text(' ');
                        action(
                          () => {
                            image(s.imgpath + 'Butt/manbuttman.png');
                          },
                          () => {
                            text(' ');
                            popup('ShowReport');
                          },
                          undefined,
                          { noImageClass: true },
                        );
                        text(' ');
                      } else {
                        text(' ');
                        action(
                          () => {
                            image(s.imgpath + 'Butt/manbuttman.png');
                          },
                          () => {
                            s.tutorial = 1;
                            text(' ');
                            popup('QuestTexts');
                          },
                          undefined,
                          { noImageClass: true },
                        );
                        text(' ');
                      }
                    });
                  });
                  text(' ');
                  if (s.nathen === true) {
                    el('div', { class: 'resholder lighthover' }, () => {
                      hovertip('Gatherer report!', () => {
                        el('div', { class: 'scale70' }, () => {
                          action(
                            () => {
                              image(s.imgpath + 'Butt/manbuttscav.png');
                            },
                            () => {
                              popup('ShowGathererReport');
                            },
                            undefined,
                            { noImageClass: true },
                          );
                        });
                      });
                    });
                  } else {
                    text(' ');
                    if (
                      s.totswagin >= 1 ||
                      s.tendswag >= 1 ||
                      s.duraswag >= 1 ||
                      s.energyswag >= 1 ||
                      s.totmeat >= 1 ||
                      s.totfood >= 1 ||
                      s.totskin >= 1 ||
                      s.totpelt >= 1
                    ) {
                      el('div', { class: 'resholder lighthover' }, () => {
                        hovertip('Scavenger report!', () => {
                          el('div', { class: 'scale70' }, () => {
                            action(
                              () => {
                                image(s.imgpath + 'Butt/manbuttscav.png');
                              },
                              () => {
                                s.tutorial = 238;
                                text(' ');
                                popup('QuestTexts');
                              },
                              undefined,
                              { noImageClass: true },
                            );
                          });
                        });
                      });
                    } else {
                      el('div', { class: 'resholder scale70 opac' }, () => {
                        image(s.imgpath + 'Butt/manbuttscav.png');
                      });
                    }
                    text(' ');
                  }
                  html('<div class="resholder scale70 lighthover"> </div>');
                });
              }
            });
            el('div', { class: 'downbutton' }, () => {
              el('div', { class: 'row' }, () => {
                el('div', { class: 'infodomholder resholderbig3 padd10left' }, () => {
                  el('div', { class: 'tex14px' }, () => {
                    html('<strong>Date:</strong> ');
                    date();
                    html('<br><strong>Days:</strong> ');
                    print(setup.formatNumber(s.days));
                    html('<br><strong>MC age:</strong> ');
                    show(s.masterage, '$masterage');
                    text(' (+');
                    show(s.mastage, '$mastage');
                    html(' days)<br><strong>Cash:</strong> $');
                    print(setup.formatNumber(s.cash));
                  });
                });
                el('div', { class: 'resholderbig ulvendor' }, () => {
                  html('<br><br>');
                  if (t.nocont !== true) {
                    text(' ');
                    if (s.comesfromcamp !== true) {
                      text(' ');
                      if (s.tavernroom === undefined) {
                        text(' ');
                        link('Continue', 'Home', () => {
                          s.comesfromdream = true;
                          s.comesfrombed = true;
                        });
                        text(' ');
                      } else {
                        text(' ');
                        if (s.tavernroom === 1) {
                          text(' ');
                          link('Continue', 'Shun');
                          text(' ');
                        }
                        text(' ');
                        if (s.tavernroom === 2) {
                          text(' ');
                          link('Continue', 'ScavOut');
                          text(' ');
                        }
                        text(' ');
                        if (s.tavernroom === 3) {
                          text(' ');
                          link('Continue', 'MS', () => {
                            s.mssleep2 = s.mssleep;
                          });
                          text(' ');
                        }
                        text(' ');
                        if (s.tavernroom === 4) {
                          text(' ');
                          link('Continue', 'Sultan');
                          text(' ');
                        }
                        text(' ');
                      }
                      text(' ');
                    } else {
                      text(' ');
                      link('Continue', 'Camp', () => {
                        s.comesfromdream = true;
                      });
                      text(' ');
                    }
                    text(' ');
                  }
                });
                html('<div class="resholderbig"> </div>');
              });
              html('<br>');
            });
          });
        });
        el('div', { class: 'introleft2' }, () => {
          el('div', { class: 'padd20left' }, () => {
            html('<div class="headsign">POLITICAL EVENTS</div>');
            t.vadf4 = s.quest_dengi;
            delete t.callplace;
            t.callplace2 = 1;
            el('style', {}, () => {
              text(
                ' .raana-political-events-scroll-v1667 {     max-height: 600px;     overflow-y: auto;     overflow-x: hidden;     padding-right: 10px;     box-sizing: border-box;     scrollbar-gutter: stable; } ',
              );
            });
            el('div', { class: 'raana-political-events-scroll-v1667' }, () => {
              include('EventStories');
            });
          });
        });
        delete s.goweather;
      });
    });
  });
}
