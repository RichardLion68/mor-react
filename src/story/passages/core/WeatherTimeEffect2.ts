// Migrated from Twine passage "WeatherTimeEffect2" (tags: nobr).
import {
  StateApi,
  clone,
  continueLoop,
  el,
  entries,
  html,
  include,
  loop,
  random,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';
import { autoBuySupplies } from '../../lib/autobuy';
import { spyDaily } from '../../lib/spy';
import { adddays, addmins } from '../../widgets';

export const meta = { name: 'WeatherTimeEffect2', tags: ['nobr'] };

export default function p_WeatherTimeEffect2() {
  t.raanaPurchaseDayBefore130 = s.days;
  s.lossroll = random(1, 6);
  if (
    setup.raanaExpandedEnabledV1677('manhunter') &&
    s.manout !== undefined &&
    s.manout.built === 1 &&
    (s.daycount >= 120 || s.dayend === true)
  ) {
    text(' ');
    if (s.manout.captureday !== s.days) {
      setup.raanaManhunterResolveCapture();
    }
    text(' ');
  }
  if (
    setup.raanaExpandedEnabledV1677('manhunter') &&
    s.manout !== undefined &&
    s.manout.built === 1 &&
    (s.daycount >= 150 || s.dayend === true)
  ) {
    text(' ');
    if (s.manout.trainingday !== s.days) {
      setup.raanaManhunterResolveTraining();
    }
    text(' ');
  }
  if (s.dayend === true) {
    setup.raanaCompactLegacyChildSpecState();
  }
  if (
    setup.raanaExpandedEnabledV1677('manhunter') &&
    s.manout !== undefined &&
    s.manout.built === 1 &&
    s.dayend === true
  ) {
    text(' ');
    if (s.manout.leadereventday !== s.days) {
      setup.raanaManhunterResolveLeaderRoomEvent();
    }
    text(' ');
  }
  if (
    setup.raanaExpandedEnabledV1677('manhunter') &&
    s.manout !== undefined &&
    s.manout.built === 1 &&
    s.dayend === true
  ) {
    text(' ');
    if (s.manout.damageday !== s.days) {
      setup.raanaManhunterResolveDailyDamage();
    }
    text(' ');
  }
  if (
    setup.raanaExpandedEnabledV1677('manhunter') &&
    s.manout !== undefined &&
    s.manout.built === 1 &&
    s.manout.infirmary === 1 &&
    s.dayend === true
  ) {
    text(' ');
    if (s.manout.nurseday !== s.days) {
      setup.raanaManhunterResolveNurse();
    }
    text(' ');
  }
  if (
    setup.raanaExpandedEnabledV1677('manhunter') &&
    s.manout !== undefined &&
    s.manout.built === 1 &&
    s.dayend === true
  ) {
    text(' ');
    if (s.manout.dormcrawlerday !== s.days) {
      setup.raanaManhunterResolveDormFloorCrawlers();
    }
    text(' ');
  }
  if (
    setup.raanaExpandedEnabledV1677('manhunter') &&
    s.manout !== undefined &&
    s.manout.built === 1 &&
    s.dayend === true
  ) {
    text(' ');
    if (s.manout.raidday !== s.days) {
      setup.raanaManhunterResolveRaid();
    }
    text(' ');
  }
  if (setup.raanaModuleEnabledV16146('classroom') && s.mch !== undefined) {
    text(' ');
    if (
      s.mch.classroom !== undefined &&
      s.mch.classroom.level >= 1 &&
      s.mch.classroom.lessonday !== s.days &&
      (s.daycount >= 150 || s.dayend === true)
    ) {
      text(' ');
      setup.raanaClassroomResolveDay();
      text(' ');
    }
    text(' ');
  }
  include('TellCrew');
  text(' ');
  if ((s.daycount >= 220 || s.dayend === true) && s.jobtitlecheck === undefined) {
    text(' ');
    s.tired = true;
    text('     \t ');
    include('JobTitle');
    text('      ');
    s.jobtitlecheck = true;
    text('    ');
  }
  text('     ');
  s.jobsettings = [
    [80, 150, 'earlyjobs', [6, 7, 31]],
    [90, 160, 'regularjobs', [1, 2, 3, 4, 9, 13, 21, 22, 23, 24, 27, 28, 29, 30, 33, 34, 35, 36]],
    [80, 180, 'housejobs', [8, 12, 14, 15, 18, 32]],
    [80, 200, 'latehousejobs', [5, 16, 17, 19]],
    [180, 230, 'latejobs', [10, 11, 20, 25, 26, 35, 37, 370, 38, 380, 409]],
    [200, 240, 'raanaStreetJobs', [706]],
  ];
  text(' ');
  if (!setup.raanaModuleEnabledV16146('street_criminal')) {
    s.jobsettings = s.jobsettings.slice(0, -1);
  }
  text(' ');
  t.joblist = [];
  text(' ');
  for (t.setting of values(s.jobsettings)) {
    text(' \t');
    if (
      (s.daycount >= t.setting[1] || s.dayend === true) &&
      (StateApi.variables[t.setting[2]] === false || StateApi.variables[t.setting[2]] === undefined)
    ) {
      text(' \t\t');
      t.joblist = t.joblist.concat(t.setting[3]);
      text('     \t');
      StateApi.variables[t.setting[2]] = true;
      text(' \t');
    }
    text(' ');
  }
  text(' ');
  t.jobnpcs = [];
  text(' ');
  if (t.joblist.length > 0) {
    text(' \t \t     ');
    t.npc_current = s.npc;
    text('          ');
    if (s.npc_am === undefined) {
      text('\t     \t     \t');
      s.npc_am = setup.raanaReportSnapshotV16125(s.npc);
      text('   \t');
    }
    text('          ');
    t.npc_compare = s.npc_am;
    text('             \t');
    loop(entries(t.npc_current), ([k, v]) => {
      t.current = k;
      t.jobnpc = v;
      text('     \t         ');
      if (t.npc_current[t.current].girlid === undefined || t.jobnpc.state != 1) {
        text('         \t');
        continueLoop();
        text('         ');
      }
      text('              \t');
      t.currentuid = String(t.npc_current[t.current].girlid) + String(t.npc_current[t.current].actnpc);
      text('        \t');
      t.compareuid = String(t.npc_compare[t.current].girlid) + String(t.npc_compare[t.current].actnpc);
      text(' \t\t                \t');
      if (
        t.currentuid != t.compareuid ||
        (t.npc_current[t.current].state == 1 && t.npc_compare[t.current].state != 1)
      ) {
        text('         \t            \t');
        t.npc_compare[t.current] = t.npc_current[t.current];
        text('    \t  \t');
      }
      text('                \t');
      if (t.joblist.includes(t.jobnpc.dayblock) && t.jobnpc.dayoff !== 1) {
        text('       \t\t');
        t.jobnpcs.push(t.jobnpc);
        text('       \t');
      }
      text(' \t');
    });
    text(' ');
  }
  text('  ');
  t.oldnpc = t.npc;
  text(' ');
  if (t.jobnpcs.length > 0) {
    text(' \t');
    for (t.npc of values(t.jobnpcs)) {
      text('     \t');
      t.lossroll = random(1, 6);
      text(' \t\t');
      t.lossroll100 = random(1, 100);
      text('     \t');
      include('Jobs');
      text('     ');
    }
    text(' ');
  }
  text(' ');
  t.npc = t.oldnpc;
  text(' ');
  if ((s.daycount < 230 && s.daycount >= 80 && s.latejobs === true) || s.dayend === true) {
    text('   ');
    for (t.setting of values(s.jobsettings)) {
      text('       ');
      StateApi.variables[t.setting[2]] = false;
      text('   ');
    }
    text('     ');
    delete s.jobtitlecheck;
    text(' ');
  }
  text('   ');
  if (s.daycount >= 240 || s.dayend === true) {
    text('  ');
    if (s.ver >= 10830) {
      text(' ');
      t.npcs = 0;
      text(' ');
      t.okadd = false;
      text(' ');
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
    }
    text(' ');
    if (s.daycount <= 69 && s.dayend === true) {
      t.nocount = true;
    }
    text('  ');
    if (s.dayend === true) {
      text('  ');
      include('MasterSleep');
      text(' ');
      include('EndRes');
      text(' ');
      s.masterfilth -= 6;
      text(' ');
      if (s.mctraitfilth >= 75) {
        s.masterfilth -= 3;
      }
      text(' ');
      if (s.autoshower === true) {
        text(' ');
        s.masterfilth = 60;
        text(' ');
      }
      text(' ');
      if (s.daytunnel === true) {
        text(' ');
        s.masterhunger -= 5;
        text(' ');
      }
      text(' ');
      if (s.evetunnel === true) {
        text(' ');
        s.masterhunger -= 5;
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (t.nocount !== true) {
      text('   ');
      if (s.nathen === true) {
        text(' ');
        if (s.huntinggrounds && s.hunterweapon) {
          text(' \t     ');
          t.hgrounds = {};
          text('          ');
          for (t.hground of values(s.huntinggrounds)) {
            text('     \t');
            t.population = StateApi.variables[t.hground[1]];
            text('         ');
            if (t.population < 0) {
              text('         \t');
              t.population = 0;
              text('         ');
            }
            text('     \t');
            t.hgrounds[t.hground[1]] = t.population;
            text('     ');
          }
          text('          ');
          s.hunterreport = [clone(s.huntinggrounds), clone(s.hunterweapon), clone(t.hgrounds)];
          text('      ');
        }
        text('  ');
      }
      text(' ');
      include('OtherStuff');
      autoBuySupplies(); // ropes, tendstims and ointment (lib/autobuy.ts), after the day's food
      text('  ');
      include('Todays');
      text('   ');
      setup.raanaGarrisonYardTrainingTickV1647();
      text('  ');
      setup.raanaGarrisonInfirmaryDailyV1648();
      text(' ');
      if (!setup.raanaLaraGameOverCheckV1699()) {
        include('MasterMidnight');
        text(' ');
      }
      text(' ');
      include('MidRes');
      text('   ');
      include('SaveReport');
      text(' ');
      delete s.npc_pm;
      text(' ');
      delete s.report;
      text(' ');
      delete s.gathererloot;
      text(' ');
      if (s.nathen === true) {
        text('  ');
        s.npc_am = setup.raanaReportSnapshotV16125(s.npc);
        text('  ');
      }
      text('  ');
      if (s.quest_cat === 7 || s.quest_cat === 8 || s.quest_cat === 9) {
        s.quest_cat += 1;
      }
      text(' ');
      if (s.quest_cat === 10) {
        s.npc.av13.busy = 0;
      }
      text(' ');
      if (s.quest_cat === 11 || s.quest_cat === 12) {
        s.quest_cat += 1;
      }
      text(' ');
      if (s.quest_cat >= 15 && s.quest_cat <= 18) {
        s.quest_cat += 1;
        s.npc.av13.busy = 56;
      }
      text('  ');
      if (s.quest_cat === 19) {
        s.npc.av13.busy = 0;
      }
      text(' ');
      if (s.ariadays >= 1) {
        s.ariadays -= 1;
      }
      text('  ');
      if (s.credit >= -200) {
        s.creditsave = s.credit;
      }
      text(' ');
      if (s.credit === undefined) {
        text(' ');
        s.credit = s.creditsave;
        text(' ');
        s.crederror = s.days;
        text(' ');
      }
      text('  ');
      t.chgard = true;
      text('  ');
      include('Economy2');
      text(' ');
      include('PostEff');
      text('  ');
      if (s.cashtot >= -999999999999) {
        s.cash += s.cashtot;
      }
      spyDaily(); // spy network: surveillance, exposure, reports
      text(' ');
      if (s.credtot >= -999999999999) {
        s.credit += s.credtot;
      }
      text(' ');
      t.pallyt1 = 1;
      text(' ');
      t.pallyt2 = s.palcred;
      text(' ');
      if (s.palcred >= -9999999) {
      } else {
        s.palcred = 0;
      }
      text(' ');
      if (s.palcredtot >= -99999999) {
        s.palcred += s.palcredtot;
      }
      text('  ');
      if (s.credit <= 0) {
        s.credit = 0;
      }
      text(' ');
      if (s.palcred > 10000) {
        s.palcred = 10000;
      }
      text('  ');
      if (s.quest_aria >= 20 && s.quest_aria <= 98) {
        text(' ');
        if (s.npc.av11.salarynow >= 1) {
          s.faction.ikaanos.money += s.npc.av11.salarynow;
        }
      }
      text('  ');
      if (s.cash >= 15) {
        s.evict = 7;
      }
      text(' ');
      if (s.cash <= 0) {
        s.evict -= 1;
        s.credit -= 3;
        s.cash = 0;
      }
      text(' ');
      if (s.evict <= 0) {
        s.evicted = true;
      }
      text('   ');
      s.daytunnel = true;
      text(' ');
      s.evetunnel = true;
      text(' ');
      s.weatherini = false;
      text(' ');
      t.savecount = s.daycount;
      text(' ');
      s.daycount = 0;
      text(' ');
      if (s.dayend !== true) {
        text(' ');
        s.days += 1;
        text('  ');
        setup.raanaLaraControlDayTickV1661();
        text('  ');
        setup.raanaNeighborRaidDailyTickV1607();
        text(' ');
        setup.raanaHeirDailyV16143();
        text(' ');
        if (setup.raanaDailyPoliticsActive() === true) {
          include('MCPower');
          setup.raanaWarDailyTick();
          if (setup.raanaFactionAttackPending() === true) {
            include('GuardPool');
            setup.raanaFactionAttackResolvePending();
          }
        }
        setup.raanaStreetCriminalApplyControl();
        text(' ');
        include('RaanaUrbanTitanDailyResolveV1663');
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text('  ');
  if (s.dayend === true) {
    text(' ');
    s.gameDate.setHours(8);
    text(' ');
    s.gameDate.setMinutes(0);
    text(' ');
    if (t.savecount >= 70) {
      s.days += 1;
      adddays(1);
      text('  ');
      setup.raanaLaraControlDayTickV1661();
      text('  ');
      setup.raanaNeighborRaidDailyTickV1607();
      text(' ');
      setup.raanaHeirDailyV16143();
      text(' ');
      if (setup.raanaDailyPoliticsActive() === true) {
        include('MCPower');
        setup.raanaWarDailyTick();
        if (setup.raanaFactionAttackPending() === true) {
          include('GuardPool');
          setup.raanaFactionAttackResolvePending();
        }
      }
      text(' ');
      include('RaanaUrbanTitanDailyResolveV1663');
      text(' ');
      setup.raanaStreetCriminalApplyControl();
    }
    text(' ');
    s.daycount = 80;
    text(' ');
  }
  text(' ');
  if (s.days !== t.raanaPurchaseDayBefore130) {
    setup.raanaLaraPurchaseNewDayV16130(StateApi.variables);
  }
  text('  ');
  if (s.dayend === true) {
    text(' ');
    s.dayend = false;
    text(' ');
  }
  text('  ');
  if (s.daycount >= 120 && s.daytunnel === true) {
    text(' ');
    s.cumbuild += 1;
    text(' ');
    s.hascummed = false;
    text(' ');
    s.masterfilth -= 4;
    text(' ');
    if (s.mctraitfilth >= 75) {
      s.masterfilth -= 3;
    }
    text(' ');
    s.masterhunger -= 4;
    text(' ');
    s.girlphase = 2;
    text(' ');
    s.girlroll = random(1, 5);
    text(' ');
    s.girlroll2 = random(1, 4);
    text(' ');
    for (t.testnpc of values(s.npc)) {
      text('     ');
      if (t.testnpc.state >= 0) {
        text('         ');
        t.npccheck = t.testnpc;
        text(' ');
        t.npccheck.hygiene -= 3;
        text(' ');
        t.npccheck.hunger -= 4;
        text(' ');
        if (t.npccheck.tempstamina < t.npccheck.maxstamina) {
          text(' ');
          t.npccheck.tempstamina += 1;
          text(' ');
        }
        text(' ');
        if (t.npccheck.humiliation >= 1) {
          t.npccheck.humiliation -= 1;
        }
        text(' ');
        if (t.npccheck.arousal > 1) {
          t.npccheck.arousal -= 1;
        }
        text(' ');
        if (
          t.npccheck.foods >= 1 &&
          t.npccheck.hunger <= 15 &&
          t.npccheck.bondage <= 0 &&
          t.npccheck.avatarunc !== true
        ) {
          t.npccheck.hunger = 20;
        }
        text(' ');
        if (t.npccheck.busy !== 5 && t.npccheck.busy !== 10) {
          text('  ');
          if (setup.raanaModuleEnabledV16146('classroom') && t.npccheck.dayblock === 200) {
            text(' ');
            t.npccheck.tempstamina -= 10;
            text(' ');
          }
          text(' ');
          if (setup.raanaModuleEnabledV16146('classroom') && t.npccheck.dayblock === 201) {
            text(' ');
            t.npccheck.tempstamina -= 12;
            text(' ');
          }
          text(' \t');
          if (t.npccheck.program >= 1 && t.npccheck.program <= 3) {
            text(' \t');
            t.npccheck.tempstamina -= 10;
            text(' \t');
          }
          text(' \t     ');
          if (t.npccheck.program === 4) {
            text(' \t');
            if (t.npccheck.dex >= 70 || t.npccheck.acro >= 60) {
              text(' \t');
              t.npccheck.tempstamina -= 16;
              text(' \t');
            } else {
              text(' \t');
              t.npccheck.tempstamina -= 25;
              text(' \t');
            }
            text(' \t');
          }
          text(' \t');
          if (t.npccheck.tempstamina <= 8) {
            text(' \t');
            t.npccheck.tempstamina = 8;
            text(' \t');
          }
          text(' ');
        }
        text('      ');
        if (t.npccheck.busy === 5) {
          t.npccheck.tempstamina += 5;
          t.npccheck.health += 1;
        }
        text('        ');
      }
      text(' ');
    }
    text(' ');
    s.daytunnel = false;
    text(' ');
  }
  text(' ');
  if (s.daycount >= 190 && s.evetunnel === true) {
    text(' ');
    s.cumbuild += 1;
    text(' ');
    if (s.tired === true && s.stampoints >= 5) {
      text(' ');
      s.stampoints -= 3;
      text(' ');
      s.masterhealth -= 1;
      text(' ');
    }
    text(' ');
    s.girlphase = 3;
    text(' ');
    s.girlroll = random(1, 5);
    text(' ');
    s.girlroll2 = random(1, 4);
    text(' ');
    delete s.defevent;
    text(' ');
    delete s.seddown;
    text(' ');
    delete s.goodstart;
    text(' ');
    s.masterhunger -= 5;
    text(' ');
    s.masterfilth -= 4;
    text(' ');
    if (s.mctraitfilth >= 75) {
      s.masterfilth -= 3;
    }
    text(' ');
    s.hascummed = false;
    text(' ');
    s.showered = false;
    text(' ');
    s.evetunnel = false;
    text(' ');
  }
  text('   ');
  if (s.weatherini === false) {
    text(' ');
    s.weatherroll = random(1, 8);
    text(' ');
    if (s.ranroll <= 5) {
      s.weatherroll = 6;
    }
    text(' ');
    s.weatherini = true;
    text(' ');
  }
  text(' ');
  if (s.inside === true && s.intalk === false && s.noshow === false && s.useshrine !== true) {
    text(' ');
    if (s.weatherroll === 1) {
      html(
        '<div class="red">A storm rages outside!</div>' +
          " Heavy gusts of wind and rain are pounding the windows. It's not wise to leave your home right now.",
      );
    }
    text(' ');
    if (s.weatherroll === 2) {
      text("It's really windy today. Grey clouds cover the skies and heavy rain pours down on the streets outside.");
    }
    text(' ');
    if (s.weatherroll === 3) {
      text(
        "It's rainy and cold outside. Small gusts of wind and rain bash against the windows, creating trails of water that stream down in irregular patterns over the glass.",
      );
    }
    text(' ');
    if (s.weatherroll === 4) {
      text(
        'Clouds cover the skies outside and a drizzle of rain has painted the windows with small droplets of water.',
      );
    }
    text(' ');
    if (s.weatherroll === 5) {
      text('You cannot tell the weather right now. ');
      if (s.daycount >= 61 && s.daycount <= 190) {
        text("It's neither sunny nor raining outside.");
      } else {
        text("It's too dark to see anything outside the windows. ");
      }
    }
    text(' ');
    if (s.weatherroll === 6) {
      if (s.daycount >= 61 && s.daycount <= 190) {
        text(
          "It's a nice day today. Beams of sunlight are shining through the windows, adding an opulent brightness to ",
        );
        if (s.wopos === 1 || s.wopos === 100) {
          text('your home');
        } else {
          text('the building');
        }
        text('.');
      } else {
        text(
          "It's clear and chilly outside. A milky-white hue of starlight gleams through the windows, adding a drowsy and calm atmosphere to ",
        );
        if (s.wopos === 1) {
          text('your home');
        } else {
          text('the building');
        }
        text('.');
      }
    }
    text(' ');
    if (s.weatherroll === 7) {
      if (s.daycount >= 61 && s.daycount <= 190) {
        text('The sun is really hot today, with no visible overcast coming in from the Irendorian sea.');
      } else {
        text("It's a clear night outside, unusually warm, with bright stars casting their milky hue over Ikaanos.");
      }
    }
    text(' ');
    if (s.weatherroll === 8) {
      text(' ');
      if (s.daycount >= 61 && s.daycount <= 190) {
        html(
          '<div class="red">It\'s dangerously hot outside!</div>' +
            ' The sun shows no mercy today - leaving this location will quickly deplete your <strong>' +
            'Stamina points</strong>!  ',
        );
      } else {
        text(" It's a clear night outside, unusually warm, with bright stars casting their milky hue over Ikaanos. ");
      }
      text(' ');
    }
    text(' ');
    if (s.wopos === 1 && s.quest_dengi === 4) {
      html('<br><br>');
      if (s.weatherroll <= 5) {
        text(
          ' A cataclysmic atmosphere has currently engulfed Ikaanos. Not even Redhaven is spared from the thick smoke of burning buildings, caused by nearby marauding dengis. ',
        );
      } else {
        text(
          ' The nice weather is unfortunately marred by the sound of constant gunfire coming from Westside Slums, where marauding dengis are pushing themselves forward with the sole purpose of laying the city of Ikaanos to ashes.   ',
        );
      }
      text(' ');
    }
    html('<br><br>');
  }
  text(' ');
  if (s.inside === false && s.noshow === false) {
    text('  ');
    if (s.daycount <= 60 || s.daycount >= 191) {
      text(' ');
      if (s.weatherroll === 1) {
        html('<div class="red">It\'s pitch black outside and there\'s a storm raging! You should seek shelter!</div>');
        s.stampoints -= 1;
      }
      text(' ');
      if (s.weatherroll === 2) {
        text(
          "It's really windy and dark outside. Grey clouds have gathered above and heavy rain pours down in neverending streams.",
        );
      }
      text(' ');
      if (s.weatherroll === 3) {
        text("It's rainy and cold outside.");
      }
      text(' ');
      if (s.weatherroll === 4) {
        text("A drizzle of rain is pouring down. It's cold, cloudy and dark.");
      }
      text(' ');
      if (s.weatherroll === 5) {
        text("It's mostly cloudy and dark outside.");
      }
      text(' ');
      if (s.weatherroll === 6) {
        text("It's a clear night outside with stars breaking through the clouds above you.");
      }
      text(' ');
      if (s.weatherroll === 7) {
        text("It's a clear night with sparkling stars above your head.");
      }
      text(' ');
      if (s.weatherroll === 8) {
        text(
          "It's a very clear night. Raana's two moons illuminate the area around you together with a million sparkling stars.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.daycount >= 61 && s.daycount <= 190) {
      text(' ');
      if (s.weatherroll === 1) {
        html('<div class="red">There\'s a fierce storm raging! You should seek shelter! </div>');
        if (s.mcrel.faith !== 6) {
          s.stampoints -= 1;
        }
      }
      text(' ');
      if (s.weatherroll === 2) {
        text("It's really windy. Grey clouds have gathered above and heavy rain pours down over the ");
        if (s.wopos <= 99) {
          text('city');
        } else {
          text('forests');
        }
        text('.');
      }
      text(' ');
      if (s.weatherroll === 3) {
        text("It's rainy and cold outside.");
      }
      text(' ');
      if (s.weatherroll === 4) {
        text("There's a drizzle of rain pouring down. Cold winds are moving through the ");
        if (s.wopos <= 99) {
          text('streets');
        } else {
          text('trees');
        }
        text(' and clouds cover the skies above.');
      }
      text(' ');
      if (s.weatherroll === 5) {
        text("It's a normal day with some overcast.");
      }
      text(' ');
      if (s.weatherroll === 6) {
        text("It's mostly sunny and warm outside.");
      }
      text(' ');
      if (s.weatherroll === 7) {
        text("It's a sunny and warm day outside!");
      }
      text(' ');
      if (s.weatherroll === 8) {
        html('<div class="red">An excruciating heatwave torments the area. You should seek shelter!</div>');
        if (s.mcrel.faith !== 6) {
          s.stampoints -= 1;
        }
        s.masterfilth -= 3;
      }
      text(' ');
    }
    html('<br><div class="tex8px"><br></div>');
  }
  text(' ');
  if (s.loiter === true) {
    text(' ');
    el('strong', {}, () => {
      el('em', {}, () => {
        text('You kill some time by ');
        if (s.wopos <= 99) {
          text('spending half an hour walking around in the neighborhood.');
        } else {
          text('sitting down in a clearing underneath a big tree.');
        }
      });
    });
    html('<br><div class="tex8px"><br></div>');
    delete s.loiter;
    addmins(18);
    text(' ');
    s.daycount += 3;
    text(' ');
  }
  text(' ');
  if (s.noshow === false && s.intalk === false) {
    text(' ');
    if (s.masterhealth <= 9) {
      html('<div class="red">You\'re seriously hurt and need to rest!</div><br><div class="tex8px"><br></div>');
    }
    text(' ');
    if (s.tired === true) {
      html(
        '<div class="red">' +
          "You're tired and won't regain any Stamina points or Health until after you've slept.</div><br>" +
          '<div class="tex8px"><br></div>',
      );
    }
    text(' ');
    if (s.masterhunger <= 0) {
      html('<div class="red">You\'re starving to death!</div><br><br><div class="tex8px"><br></div>');
    }
    text(' ');
    if (s.cash <= 0 && s.wopos === 1) {
      html('<div class="red">Not enough cash to pay taxes and maintenance!</div>');
      s.lux = 0;
      html('<br><br> You will be evicted in ');
      show(s.evict, '$evict');
      html(
        " days! If you're evicted, <strong>the game is over!</strong><br><br>" +
          " You're currently losing <strong>Influence</strong> each day! <br><br>",
      );
      t.evicting = true;
    }
    text(' ');
  }
}
