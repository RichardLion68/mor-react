// Migrated from Twine passage "RandomEngine".
import {
  action,
  el,
  hovertip,
  html,
  image,
  include,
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

export const meta = { name: 'RandomEngine', tags: [] };

export default function p_RandomEngine() {
  t.smallcall = true;
  text('   ');
  t.numnpcs2 = 0;
  text(' ');
  if (s.ver >= 10830) {
    text(' ');
    if (s.pollapp === undefined) {
      text('  ');
      if (s.escapeevent >= 0) {
        text(' ');
        s.rannpc = s.escapeevent;
        text(' ');
      }
      text(' ');
      if (s.deathevent >= 0) {
        text(' ');
        delete s.escapeevent;
        text(' ');
        s.rannpc = s.deathevent;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.deathevent >= 0) {
      text(' ');
      for (t.testnpc of values(s.npc)) {
        text('     ');
        if (t.testnpc.actnpc === s.rannpc) {
          text(' ');
          t.domnpc = t.testnpc;
          text(' ');
          s.stopcheck = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      for (t.testnpc of values(s.npc)) {
        text('     ');
        if (
          t.testnpc.state >= 1 &&
          t.testnpc.bondage <= 0 &&
          t.testnpc.avatarunc !== true &&
          t.testnpc.actnpc === s.rannpc &&
          t.testnpc.girlid !== 353 &&
          t.testnpc.dayblock !== 25 &&
          t.testnpc.dayblock !== 26 &&
          (t.testnpc.dayblock <= 400 || t.testnpc.dayblock === 999)
        ) {
          text(' ');
          t.domnpc = t.testnpc;
          text(' ');
          s.stopcheck = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.domnpc === undefined) {
      s.eventroll66 = 99;
    }
    text(' ');
    t.mercs = 0;
    text(' ');
    for (t.testnpc of values(s.npc)) {
      text('     ');
      if (t.testnpc.state >= 1 && t.testnpc.status === 4 && t.testnpc.avatarunc !== true) {
        text(' ');
        t.mercs += 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.pollapp === undefined) {
      text('    ');
      if (s.eventroll66 <= 10) {
        text(' ');
        if (
          t.domnpc.dayblock === 25 ||
          t.domnpc.dayblock === 26 ||
          (t.domnpc.dayblock >= 409 && t.domnpc.dayblock <= 650)
        ) {
          text(' ');
          s.eventroll66 = 100;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.eventroll66 === 2) {
        text(' ');
        if (t.domnpc.status === 4 || t.domnpc.status === 5) {
          text(' ');
          if (t.domnpc.age <= 15) {
            s.eventroll66 = 100;
          }
          text(' ');
          if (t.domnpc.willpower <= 5) {
            s.eventroll66 = 100;
          }
          text(' ');
          if (t.domnpc.masterlove <= 15) {
            s.eventroll66 = 100;
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.eventroll66 === 10) {
        text(' ');
        if (t.domnpc.status === 5 || t.domnpc.ostatus === 5) {
          text(' ');
          s.eventroll66 = 100;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.eventroll66 === 1) {
        text(' ');
        if (t.domnpc.status === 9) {
          text(' ');
          if (t.domnpc.age >= 17) {
            s.eventroll66 = 100;
          }
          text(' ');
          if (t.domnpc.willpower <= 24) {
            s.eventroll66 = 100;
          }
          text(' ');
          if (t.domnpc.traitpure >= 60) {
            s.eventroll66 = 100;
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.eventroll66 <= 11) {
      text(' ');
      t.event66 = s.eventroll66;
      text(' ');
      t.events += 1;
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.mctraitpin >= 100) {
    text(' ');
    if (s.eventroll0 === 2 || s.eventroll0 === 4 || s.eventroll0 === 5) {
      text(' ');
      t.event0 = 99;
      text(' ');
      s.eventroll0 = 99;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.eventroll0 === 37 && s.mctraitjinx !== 100) {
    text(' ');
    t.event0 = 99;
    text(' ');
    s.eventroll0 = 99;
    text(' ');
  }
  text('  ');
  if (s.eventroll0 === 38) {
    text(' ');
    if (s.mch.yardslot10.type !== 16 || s.mch.yardslot10.setting1 === 1 || s.mch.yardslot10.goldoreav <= 599) {
      text(' ');
      t.event0 = 99;
      text(' ');
      s.eventroll0 = 99;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.eventroll0 === 39) {
    text(' ');
    if (
      s.mch.yardslot11.type !== 16 ||
      s.mch.yardslot11.setting1 === 1 ||
      s.silfen5 >= 1 ||
      s.mch.yardslot11.goldoreav <= 599
    ) {
      text(' ');
      t.event0 = 99;
      text(' ');
      s.eventroll0 = 99;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.checkraid === undefined) {
    text(' ');
    s.checkraid = true;
    text(' ');
    t.atch = random(1, 100);
    text(' ');
    if (s.diff <= 1) {
      t.atch += 30;
    }
    text(' ');
    if (s.diff <= 2) {
      t.atch += 20;
    }
    text(' ');
    if (s.diff >= 3) {
      t.atch -= 5;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 0) {
      t.atch -= 10;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 4) {
      t.atch -= 5;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 9) {
      t.atch -= 8;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 19) {
      t.atch -= 3;
    }
    text(' ');
    if (s.faction.ikaanos.prosp <= 9) {
      t.atch -= 5;
    }
    text(' ');
    if (s.mcpower >= 500) {
      t.atch += 8;
    }
    text(' ');
    if (s.gold >= 1000) {
      t.atch -= 1;
    }
    text(' ');
    if (s.gold >= 10000) {
      t.atch -= 1;
    }
    text(' ');
    if (s.silver >= 10000) {
      t.atch -= 1;
    }
    text(' ');
    if (s.credit <= 999) {
      t.atch += 1;
    }
    text(' ');
    if (s.credit <= 1499) {
      t.atch += 2;
    }
    text(' ');
    if (s.cash <= 1999) {
      t.atch += 2;
    }
    text(' ');
    if (s.cash <= 9999) {
      t.atch += 1;
    }
    text(' ');
    if (s.guardpool >= 10) {
      t.testy = s.guardpool / 20;
      t.atch += s.guardpool / 20;
    }
    text('  ');
    if (setup.raanaModuleEnabledV16146('wealth_raids')) {
      text(' ');
      if (s.mcpower <= 99 && s.cash >= 1000000) {
        t.atch -= 9;
      }
      text(' ');
      if (s.cash >= 50000) {
        t.atch -= 3;
      }
      text(' ');
      if (s.cash >= 100000) {
        t.atch -= 3;
      }
      text(' ');
      if (s.cash >= 10000000) {
        t.atch -= 6;
      }
      text(' ');
    } else {
      text(' ');
      if (s.mcpower <= 99 && s.cash >= 1000000) {
        t.atch -= 3;
      }
      text(' ');
      if (s.cash >= 50000) {
        t.atch -= 1;
      }
      text(' ');
      if (s.cash >= 100000) {
        t.atch -= 1;
      }
      text(' ');
      if (s.cash >= 10000000) {
        t.atch -= 2;
      }
      text(' ');
    }
    text(' ');
    if (s.faction.bandit.standing >= 5) {
      t.atch += 1;
    }
    text(' ');
    if (s.faction.bandit.standing >= 15) {
      t.atch += 2;
    }
    text(' ');
    if (s.faction.bandit.standing >= 50) {
      t.atch += 3;
    }
    text(' ');
    if (s.wopos !== 1) {
      t.atch += 500;
    }
    text('   ');
    if (s.days <= 5) {
      t.atch += 5;
    }
    text(' ');
    if (s.days <= 15) {
      t.atch += 3;
    }
    text('  ');
    if (s.marspro >= 1 && t.atch <= 1) {
      text(' ');
      t.marran = random(1, 10);
      text(' ');
      if (t.marran <= 9) {
        t.atch = 999;
      }
      text(' ');
    }
    text(' ');
    t.atch = Math.round(t.atch);
    text('  ');
    if (t.atch <= 1) {
      t.event0 = 40;
      s.eventroll0 = 40;
    }
    text(' ');
    s.raidch = t.atch;
    text(' ');
    if (s.raidch === 1) {
      s.raidch = 0;
    }
    text(' ');
  }
  text('   ');
  if (s.eventroll0 === 40 && (s.faction.ikaanos.control >= 40 || s.noraiders === true || s.diff <= 1)) {
    text(' ');
    t.event0 = 99;
    text(' ');
    s.eventroll0 = 99;
    text(' ');
  }
  text('  ');
  if (s.eventroll0 === 41 && s.diff <= 2) {
    text(' ');
    t.event0 = 99;
    text(' ');
    s.eventroll0 = 99;
    text(' ');
  }
  text('  ');
  if (s.eventroll0 <= 41 && t.events <= 2) {
    text(' ');
    t.event0 = s.eventroll0;
    text(' ');
    t.events += 1;
    text(' ');
    t.in2 = true;
    text(' ');
  }
  text(' ');
  if (t.callplace === 0) {
    text('  ');
    if (t.event0 >= 1 && s.eventroll0 !== 99) {
      el('div', { class: 'eventholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'eventholderbody2' }, () => {
            include('EventStories');
          });
          el('div', { class: 'eventoption2 ulsmall' }, () => {
            html('<div class="tex9px"><br></div>');
            el('div', { class: 'padd99left' }, () => {
              html('<center><strong>- EFFECTS -</strong></center><div class="tex4px"><br></div>');
              el('div', { class: 'tex12px left padd20left' }, () => {
                if (t.cashdec >= 0) {
                  el('li', {}, () => {
                    html('<strong>Cash:</strong> -$');
                    print(setup.formatNumber(t.cashdec));
                    text('.');
                  });
                }
                text(' ');
                if (t.infdec >= 0) {
                  el('li', {}, () => {
                    html('<strong>Influence:</strong> -');
                    show(t.infdec, '_infdec');
                    text('.');
                  });
                }
                text(' ');
                if (t.cashinc >= 0) {
                  el('li', {}, () => {
                    html('<strong>Cash:</strong> +$');
                    print(setup.formatNumber(t.cashinc));
                    text('.');
                  });
                }
                text(' ');
                if (t.infinc >= 0) {
                  el('li', {}, () => {
                    html('<strong>Influence:</strong> +');
                    show(t.infinc, '_infinc');
                    text('.');
                  });
                }
                text(' ');
                if (t.intinc >= 1) {
                  el('li', {}, () => {
                    html('<strong>INTELLIGENCE:</strong> +');
                    show(t.intinc, '_intinc');
                    text('.');
                  });
                }
                text(' ');
                if (t.staminc >= 1) {
                  el('li', {}, () => {
                    html('<strong>Stam. Points:</strong> +');
                    show(t.staminc, '_staminc');
                    text('.');
                  });
                }
                text(' ');
                if (t.stamdec >= 1) {
                  el('li', {}, () => {
                    html('<strong>Stam. Points:</strong> -');
                    show(t.stamdec, '_stamdec');
                    text('.');
                  });
                }
                text(' ');
                if (t.devinc >= 1) {
                  el('li', {}, () => {
                    html('<strong>Devotion:</strong> +');
                    show(t.devinc, '_devinc');
                    text('.');
                  });
                }
                text(' ');
                if (t.gencordec >= 1) {
                  el('li', {}, () => {
                    html('<strong>Corruption (all):</strong> -');
                    show(t.gencordec, '_gencordec');
                    text('.');
                  });
                }
                text(' ');
                if (t.acainc >= 1) {
                  el('li', {}, () => {
                    html('<strong>Academics skill:</strong> (+');
                    show(t.acainc, '_acainc');
                    text(').');
                  });
                }
                text(' ');
                if (t.techinc >= 1) {
                  el('li', {}, () => {
                    html('<strong>Science skill:</strong> (+');
                    show(t.techinc, '_techinc');
                    text(').');
                  });
                }
                text(' ');
                if (t.guardxp >= 1) {
                  el('li', {}, () => {
                    html('<strong>Combat skills:</strong> ');
                    hovertip('50% chance, Cap: 100.', () => {
                      text('+1');
                    });
                    text('.');
                  });
                }
                text(' ');
                if (t.guardhp >= 1) {
                  html('<li><strong>Health loss:</strong> <div class="red">random.</div></li>');
                }
                text(' ');
                if (t.golddec >= 1) {
                  html('<li><strong>Gold:</strong> -35.</li>');
                }
                text(' ');
                if (t.silverdec >= 1) {
                  html('<li><strong>Silver:</strong> -35.</li>');
                }
                text(' ');
                if (t.steeldec >= 1) {
                  html('<li><strong>Steel:</strong> -350.</li>');
                }
                text(' ');
                if (t.copperdec >= 1) {
                  html('<li><strong>Copper:</strong> -350.</li>');
                }
                text(' ');
                if (t.swaginc >= 0) {
                  el('li', {}, () => {
                    html('<strong>Merchandise:</strong> +');
                    show(t.swaginc, '_swaginc');
                    text('.');
                  });
                }
                text(' ');
                if (t.fooddec >= 0) {
                  el('li', {}, () => {
                    html('<strong>Food rations:</strong> -');
                    show(t.fooddec, '_fooddec');
                    text('.');
                  });
                }
                text(' ');
                if (t.girl1def >= 0) {
                  html('<br>');
                  el('li', {}, () => {
                    el('strong', {}, () => {
                      text('Defiance (');
                      show(s.girlname, '$girlname');
                      text('):');
                    });
                    text(' +');
                    show(t.girl1def, '_girl1def');
                    text('.');
                  });
                }
              });
              if (s.killwrool === undefined && t.event0 === 10) {
                html('<br>');
                el('div', { class: 'enbutt2' }, () => {
                  link('Exterminate', 'Autosave2', () => {
                    s.killwrool = 1;
                  });
                });
              }
              text(' ');
              if (s.killurch === undefined && t.event0 === 19 && s.urchevent <= 4) {
                html('<br>');
                el('div', { class: 'enbutt2' }, () => {
                  link('Exterminate', 'Autosave2', () => {
                    s.killurch = 1;
                  });
                });
              }
              text(' ');
              if (s.killurch === undefined && t.event0 === 19 && s.urchevent >= 5) {
                html('<br>');
                el('div', { class: 'enbutt2' }, () => {
                  link('Offer help', 'Autosave2', () => {
                    s.killurch = 99;
                  });
                });
              }
              text(' ');
              if (t.event0 === 40 && s.raiderattack === undefined) {
                html('<br>');
                el('div', { class: 'enbutt2' }, () => {
                  html('<div class="tex11px"><br></div>');
                  link('Resolve!', 'Autosave2', () => {
                    s.raiderattack = 1;
                  });
                });
              }
              text(' ');
              if (t.event0 === 40 && s.raiderattack === 2) {
                html('<br>');
                el('div', { class: 'enbutt2' }, () => {
                  html('<div class="tex11px"><br></div>');
                  action('view report', () => {
                    s.tutorial = 312;
                    popup('QuestTexts');
                  });
                });
              }
              text(' ');
              if (s.listenlon === undefined && t.event0 === 17 && s.comesfromcamp === true) {
                html('<br>');
                el('div', { class: 'enbutt2' }, () => {
                  link('Invite!', 'Autosave2', () => {
                    s.listenlon = 1;
                  });
                });
              }
              text(' ');
              if (t.event0 === 20 || t.event0 === 25 || t.event0 === 29) {
                text(' ');
                if (s.buyeth === undefined) {
                  html('<br>');
                  if (s.cash >= t.cashmin) {
                    el('div', { class: 'enbutt2' }, () => {
                      link('Buy!', 'Autosave2', () => {
                        s.buyeth = 1;
                        s.removebutt = true;
                      });
                    });
                  } else {
                    html('<center><strong><em>No cash!</em></strong></center>');
                  }
                  text(' ');
                }
                text(' ');
              }
              text(' ');
              if (t.event0 === 24 && s.action5b !== true) {
                html('<br>');
                el('div', { class: 'enbutt2' }, () => {
                  link('Spin ($20)!', 'Autosave2', () => {
                    s.action5b = true;
                    s.removebutt = true;
                    s.cash -= 20;
                  });
                });
                if (s.cash >= 20) {
                  text(' ');
                } else {
                  html('<center><strong><em>No cash!</em></strong></center>');
                }
                text(' ');
              }
              text(' ');
              if (s.jugmatch === undefined && t.event0 === 27 && t.nojug !== true) {
                html('<br>');
                el('div', { class: 'enbutt2' }, () => {
                  link('Accept!', 'Autosave2', () => {
                    s.jugmatch = 1;
                  });
                });
              }
              text(' ');
              if (s.event0roll === undefined && t.event0 === 28) {
                html('<br>');
                el('div', { class: 'enbutt2' }, () => {
                  link('Accept!', 'Autosave2', () => {
                    s.event0roll = random(1, 4);
                    s.cash += 2000;
                    s.removebutt = true;
                    s.ownidol -= 1;
                  });
                });
              }
              text(' ');
              if (t.event0 === 33 && t.conf === true && s.buyeth === undefined) {
                html('<br>');
                el('div', { class: 'enbutt2' }, () => {
                  link('Confront!', 'Autosave2', () => {
                    s.buyeth = 1;
                  });
                });
              }
              text(' ');
              if (t.event0 === 34 && t.dexhere === true && s.buyeth === undefined) {
                html('<br>');
                el('div', { class: 'enbutt2' }, () => {
                  link("Let's talk", 'Autosave2', () => {
                    s.buyeth = 1;
                  });
                });
              }
              text(' ');
              if (t.event0 === 34 && t.dexhere === undefined && s.buyeth === undefined && s.cash >= 2500) {
                html('<br>');
                el('div', { class: 'enbutt2' }, () => {
                  link('Accept!', 'Autosave2', () => {
                    s.buyeth = 1;
                  });
                });
              }
              text('  ');
              if (t.event0 === 36) {
                t.genbuyeth = true;
              }
              text(' ');
              if (t.genbuyeth === true && s.buyeth === undefined) {
                html('<br>');
                el('div', { class: 'enbutt2' }, () => {
                  link('Accept!', 'Autosave2', () => {
                    s.buyeth = 1;
                  });
                });
              }
              text(' ');
              if (t.event0 === 35 && s.buyeth === undefined) {
                html('<br>');
                if (s.foodstuff >= 2) {
                  el('div', { class: 'enbutt2' }, () => {
                    link('Give 3R', 'Autosave2', () => {
                      s.buyeth = 1;
                      s.foodstuff -= 3;
                    });
                  });
                }
                text(' ');
              }
            });
          });
        });
      });
      html('<div class="tex10px"><br></div>');
    }
    text(' ');
  }
  text('  ');
  if (
    t.callplace === 0 &&
    s.manout !== undefined &&
    s.manout.lastraid !== null &&
    s.manout.lastraid.day === s.days &&
    s.manout.lastraid.attacked === true
  ) {
    el('div', { class: 'eventholder' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'eventholderpic raana-mh-domestic-raid-pic' }, () => {
          if (s.manout.lastraid.destroyed === true) {
            html(' <img src="Mods/HouseWars/Man.out/Critical_Raid.png"> ');
          } else {
            html(' <img src="Mods/HouseWars/Man.out/outpost_raid.png"> ');
          }
        });
        el('div', { class: 'eventholderbody' }, () => {
          html(
            '<center><strong>- MANHUNTER OUTPOST RAID -</strong></center><div class="tex6px"><br></div>' +
              ' A raiding force attacked your Manhunter Outpost in Stokke Hills during the night.<br><br><strong>' +
              'Raid strength:</strong> ',
          );
          show(s.manout.lastraid.raidStrength, '$manout.lastraid.raidStrength');
          html('.<br><strong>Outpost defence:</strong> ');
          show(s.manout.lastraid.defence.total, '$manout.lastraid.defence.total');
          html('.<br>');
          if (s.manout.lastraid.won === true) {
            html('<div class="green">The Manhunters repelled the attack.</div>');
          } else if (s.manout.lastraid.destroyed === true) {
            html(
              '<div class="red">' +
                'The defenders were overwhelmed. The Outpost was set ablaze and razed to the ground.</div>',
            );
          } else {
            html('<div class="red">The raiders overran the Outpost.</div>');
          }
        });
        el('div', { class: 'eventoption2 ulsmall' }, () => {
          html('<div class="tex9px"><br></div>');
          el('div', { class: 'padd99left' }, () => {
            html('<center><strong>- EFFECTS -</strong></center><div class="tex4px"><br></div>');
            el('div', { class: 'tex12px left padd20left' }, () => {
              if (s.manout.lastraid.won === true) {
                html('<li><strong>Result:</strong> Repelled.</li>');
                if (s.manout.lastraid.loot !== null) {
                  el('li', {}, () => {
                    html('<strong>Merchandise:</strong> +');
                    show(s.manout.lastraid.loot.merchandise, '$manout.lastraid.loot.merchandise');
                    text('.');
                  });
                  if (s.manout.lastraid.loot.tendstims >= 1) {
                    el('li', {}, () => {
                      html('<strong>Tendstims:</strong> +');
                      show(s.manout.lastraid.loot.tendstims, '$manout.lastraid.loot.tendstims');
                      text('.');
                    });
                  }
                  text(' ');
                  if (s.manout.lastraid.loot.artifactCommon >= 1) {
                    el('li', {}, () => {
                      html('<strong>Artifact (common):</strong> +');
                      show(s.manout.lastraid.loot.artifactCommon, '$manout.lastraid.loot.artifactCommon');
                      text('.');
                    });
                  }
                  text(' ');
                  if (s.manout.lastraid.loot.artifactUncommon >= 1) {
                    el('li', {}, () => {
                      html('<strong>Artifact (uncommon):</strong> +');
                      show(s.manout.lastraid.loot.artifactUncommon, '$manout.lastraid.loot.artifactUncommon');
                      text('.');
                    });
                  }
                  text(' ');
                  if (s.manout.lastraid.loot.weapon !== null) {
                    el('li', {}, () => {
                      html('<strong>Weapon:</strong> +1 ');
                      show(s.manout.lastraid.loot.weapon, '$manout.lastraid.loot.weapon');
                      text('.');
                    });
                  }
                  text(' ');
                }
                text(' ');
              } else {
                el('li', {}, () => {
                  html('<strong>Captives lost:</strong> ');
                  show(s.manout.lastraid.captivesLost, '$manout.lastraid.captivesLost');
                  text('.');
                });
                el('li', {}, () => {
                  html('<strong>Influence:</strong> -');
                  show(s.manout.lastraid.influenceLost, '$manout.lastraid.influenceLost');
                  text('.');
                });
                html('<li><strong>Outpost staff:</strong> Wounded and knocked unconscious.</li>');
                if (s.manout.lastraid.destroyed === true) {
                  html('<li><strong>Outpost:</strong> Destroyed.</li>');
                }
                text(' ');
              }
            });
          });
        });
      });
    });
    html('<div class="tex10px"><br></div>');
  }
  text(' ');
  if (t.callplace === 66) {
    text('  ');
    if (t.event66 >= -1) {
      el('div', { class: 'eventholder' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'eventholderpic' }, () => {
            t.callid = t.domnpc.girlid;
            t.callage = t.domnpc.age;
            t.smallcall2 = true;
            html('<br><div class="tex6px"><br></div>');
            if (s.deathevent >= 0) {
              el('div', { class: 'baw' }, () => {
                t.raanaLaraCallPicOwner = t.domnpc;
                include('CallPic');
                delete t.raanaLaraCallPicOwner;
              });
            } else {
              text(' ');
              t.raanaLaraCallPicOwner = t.domnpc;
              text(' ');
              include('CallPic');
              text(' ');
              delete t.raanaLaraCallPicOwner;
              text(' ');
            }
          });
          el('div', { class: 'eventholderbody' }, () => {
            include('EventStories');
          });
          el('div', { class: 'eventoption ulsmall' }, () => {
            if (t.effects !== true) {
              html('<br><div class="tex6px"><br></div>');
            }
            text(' ');
            if (
              s.say66 === undefined &&
              t.nosay66 !== true &&
              t.acceptsay !== true &&
              t.escapeaction === undefined &&
              t.deathevent === undefined
            ) {
              text(' ');
              link('Endorse', 'Autosave2', () => {
                s.say66 = 1;
              });
              html('<br>');
              link('Reprimand', 'Autosave2', () => {
                s.say66 = 2;
              });
              text(' ');
            }
            text(' ');
            if (t.effects === true) {
              html('<div class="tex9px"><br></div>');
              el('div', { class: 'padd20left' }, () => {
                html('<center><strong>- EFFECTS -</strong></center><div class="tex4px"><br></div>');
                el('div', { class: 'tex12px' }, () => {
                  if (t.happinc >= 1) {
                    el('strong', {}, () => {
                      text('Happiness (+');
                      show(t.happinc, '_happinc');
                      text(')');
                    });
                    html('<br>');
                  }
                  text(' ');
                  if (t.event66 === 9) {
                    el('strong', {}, () => {
                      text('Sexual wear (');
                      show(t.crawname, '_crawname');
                      text(')');
                    });
                  }
                });
              });
            }
            text(' ');
            if (s.say66 === undefined && t.cashgive === true) {
              text(' ');
              if (s.cash >= s.event3roll) {
                text(' ');
                link('Accept!', 'Autosave2', () => {
                  s.say66 = 1;
                  s.cash -= s.event3roll;
                });
                text(' ');
              } else {
                html('<center> <strong>No cash!</strong> </center>');
              }
              text(' ');
            }
            text(' ');
            if (s.say66 === undefined && t.buyask === true && s.cash >= t.cash) {
              text(' ');
              link('Purchase', 'Autosave2', () => {
                s.say66 = 1;
                s.cash -= t.cash;
              });
              text(' ');
            }
            text(' ');
            if (s.say66 === undefined && t.crime66 === true) {
              text(' ');
              if (t.kelly === true) {
                text(' ');
                link('Enslave', 'Autosave2', () => {
                  s.say66 = 1;
                  s.ownkelly = -1;
                });
                text(' ');
              } else {
                text(' ');
                link('Chase away', 'Autosave2', () => {
                  s.say66 = 1;
                });
                text(' ');
              }
              html('<br>');
              link('Turn in', 'Autosave2', () => {
                s.say66 = 2;
              });
              text(' ');
            }
            text(' ');
            if (
              s.say66 === undefined &&
              t.othersay66 === true &&
              t.escapeaction === undefined &&
              t.deathevent === undefined
            ) {
              text(' ');
              link('Yes!', 'Autosave2', () => {
                s.say66 = 1;
              });
              html('<br>');
              link('No', 'Autosave2', () => {
                s.say66 = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.say66 === undefined && t.acceptsay === true && t.escapeaction === undefined) {
              text(' ');
              link('Accept!', 'Autosave2', () => {
                s.say66 = 1;
              });
              text(' ');
            }
            text(' ');
            if (t.deathevent >= 0) {
              text(' ');
              if (s.cash >= 300) {
                link('Burial ($300)', 'Autosave2', () => {
                  s.say66 = 1;
                  s.cash -= 300;
                });
              } else {
                html('<p class="ulsmallused">Buial ($300)</p>');
              }
              html('<br>');
              link('Discard', 'Autosave2', () => {
                s.say66 = 2;
              });
              text(' ');
            }
            text(' ');
            if (s.say66 === undefined && t.escapeaction === true) {
              text(' ');
              link('Let go', 'Autosave2', () => {
                s.say66 = 1;
              });
              html('<br>');
              if (t.domnpc.status <= 2) {
                text(' ');
                t.npcflee = s.npc;
                text(' ');
                t.skeys = Object.keys(t.npcflee);
                text(' ');
                link('Stop!', 'Scaving', () => {
                  s.scaving = 73;
                  s.adpos = 0;
                  s.adpos2 = 0;
                  s.slesc = 3;
                  s.useguard = 1;
                  s.usehounds = 1;
                  s.usemyself = 1;
                  s.c_npc = t.skeys[t.domnpc.actnpc];
                });
                text(' ');
              }
              text(' ');
            }
          });
        });
      });
      html('<div class="tex10px"><br></div>');
    }
    text(' ');
  }
  text(' ');
  if (s.childevent !== undefined && t.callplace === 66) {
    t.events += 1;
    el('div', { class: 'eventholderthin' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'eventholderpic' }, () => {
          html('<div class="tex4px"><br></div>');
          image(s.imgpath + 'Butt/star.png');
        });
        el('div', { class: 'eventholderbody' }, () => {
          html('<strong>MAY THE GODS REJOICE!</strong><br>');
          el('em', {}, () => {
            show(s.childevent, '$childevent');
            text(' is with child!');
          });
        });
        html('<div class="eventoption ulsmall"> </div>');
      });
    });
  }
  text(' ');
  if (s.childevent !== undefined && t.callplace === 66) {
    html('<div class="tex10px"><br></div>');
  }
  text(' ');
  if (s.childevent2 !== undefined && t.callplace === 66) {
    t.events += 1;
    el('div', { class: 'eventholderthin' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'eventholderpic' }, () => {
          html('<div class="tex4px"><br></div>');
          image(s.imgpath + 'Butt/baby.png');
        });
        el('div', { class: 'eventholderbody' }, () => {
          html('<strong>NEW HOUSEHOLD MEMBER!</strong><br>');
          el('em', {}, () => {
            show(s.childevent2, '$childevent2');
            text(' has delivered a ');
            if (s.childevent2sex === 0) {
              text('beautiful baby girl!');
            } else {
              text('healthy baby boy!');
            }
          });
        });
        html('<div class="eventoption ulsmall"> </div>');
      });
    });
  }
  text(' ');
  if (s.childevent2 !== undefined && t.callplace === 66) {
    html('<div class="tex10px"><br></div>');
  }
  text(' ');
  if (s.nicsu >= 1 || s.nicsu2 >= 1) {
    t.nicsu = true;
  }
  text(' ');
  if (t.nicsu === true && t.callplace === 66) {
    t.events += 1;
    el('div', { class: 'eventholderthin2' }, () => {
      el('div', { class: 'eventholderbodyfull' }, () => {
        html('<strong>POLITICAL EFFECTS!</strong><br>');
        el('em', {}, () => {
          text('An article in the ');
          show(s.newspaper, '$newspaper');
          text(' has directly affected our great city.');
        });
        html('<br><div class="tex5px"><br></div>');
        if (s.nicsu === 1) {
          html('<li><strong>Control (Ikaanos):</strong> <div class="red">-1.</div></li>');
        }
        text(' ');
        if (s.nicsu === 2) {
          html('<li><strong>Control (Ikaanos):</strong> <div class="green">+1.</div></li>');
        }
        text(' ');
        if (s.nicsu === 3) {
          html('<li><strong>Prosperity (Ikaanos):</strong> <div class="green">+1.</div></li>');
        }
        text(' ');
        if (s.nicsu === 4) {
          html('<li><strong>Prosperity (Ikaanos):</strong> <div class="red">-1.</div></li>');
        }
        text(' ');
        if (s.nicsu === 6) {
          html('<li><strong>Corruption (Ikaanos):</strong> <div class="red">-1.</div></li>');
        }
        text(' ');
        if (s.nicsu === 7) {
          html('<li><strong>Corruption (Ikaanos):</strong> <div class="green">+1.</div></li>');
        }
        text(' ');
        if (s.nicsu2 === 1) {
          html('<li><strong>Control (Ikaanos):</strong> <div class="red">-1.</div></li>');
        }
        text(' ');
        if (s.nicsu2 === 2) {
          html('<li><strong>Control (Ikaanos):</strong> <div class="green">+1.</div></li>');
        }
        text(' ');
        if (s.nicsu2 === 3) {
          html('<li><strong>Prosperity (Ikaanos):</strong> <div class="green">+1.</div></li>');
        }
        text(' ');
        if (s.nicsu2 === 4) {
          html('<li><strong>Prosperity (Ikaanos):</strong> <div class="red">-1.</div></li>');
        }
        text(' ');
        if (s.nicsu2 === 6) {
          html('<li><strong>Corruption (Ikaanos):</strong> <div class="red">-1.</div></li>');
        }
        text(' ');
        if (s.nicsu2 === 7) {
          html('<li><strong>Corruption (Ikaanos):</strong> <div class="green">+1.</div></li>');
        }
        text(' ');
        if (s.faction.ikaanos.state === 2) {
          text(' ');
          if (s.nicsu === 1 || s.nicsu === 4 || s.nicsu2 === 1 || s.nicsu2 === 4) {
            html('<li><strong>Affection (Chancellor Aria):</strong> <div class="red">-4.</div></li>');
          }
          text(' ');
          if (s.nicsu === 2 || s.nicsu === 2 || s.nicsu2 === 3 || s.nicsu2 === 3) {
            html('<li><strong>Affection (Chancellor Aria):</strong> <div class="green">+3.</div></li>');
          }
          text(' ');
        }
      });
    });
  }
  text(' ');
  include('NewSounds');
}
