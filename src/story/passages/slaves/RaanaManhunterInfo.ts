// Migrated from Twine passage "RaanaManhunterInfo" (tags: nobr gray).
import { el, html, print, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'RaanaManhunterInfo', tags: ['nobr', 'gray'] };

export default function p_RaanaManhunterInfo() {
  text(' ');
  t.miNpc = null;
  text(' ');
  for (t.mi of values(s.npc)) {
    text(' ');
    if (t.mi.actnpc === s.raanaInfoNpc) {
      t.miNpc = t.mi;
    }
    text(' ');
  }
  el('div', { id: 'wrapper2' }, () => {
    html('<center><h3>- MANHUNTER -</h3></center><hr>');
    if (t.miNpc === null) {
      html('<center>No NPC selected.</center>');
    } else {
      text(' ');
      t.miPower = setup.raanaManhunterPersonalPower(t.miNpc);
      text(' ');
      t.miTeamPower = 0;
      text(' ');
      t.miCount = 0;
      text(' ');
      t.miLeaderCount = 0;
      text(' ');
      t.miActiveCount = 0;
      text(' ');
      t.miActiveLeaderCount = 0;
      text(' ');
      for (t.mt of values(s.npc)) {
        text(' ');
        if (t.mt.dayblock === 703) {
          text(' ');
          t.miCount += 1;
          text(' ');
          if (setup.raanaManhunterFitForDuty(t.mt)) {
            text(' ');
            t.miActiveCount += 1;
            text(' ');
            t.miTeamPower += setup.raanaManhunterPersonalPower(t.mt);
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.mt.dayblock === 704) {
          text(' ');
          t.miLeaderCount += 1;
          text(' ');
          if (setup.raanaManhunterFitForDuty(t.mt)) {
            text(' ');
            t.miActiveLeaderCount += 1;
            text(' ');
            t.miTeamPower += setup.raanaManhunterPersonalPower(t.mt);
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      t.miCap = 4;
      if (s.manout.dorm >= 1) {
        t.miCap = 8;
      }
      el('div', { class: 'row' }, () => {
        el('div', { class: 'questright padd70left future tex18px' }, () => {
          html('<strong>Daily income:</strong> None<br><strong>Hours:</strong> Special<br>');
          el('strong', {}, () => {
            text('Manhunter power (');
            show(t.miNpc.girlname, '_miNpc.girlname');
            text('):');
          });
          text(' ');
          show(t.miPower, '_miPower');
          html('<br><strong>Manhunter power (Team):</strong> ');
          show(t.miTeamPower, '_miTeamPower');
          html('<br><strong>Assigned Manhunters:</strong> ');
          show(t.miCount, '_miCount');
          text('/');
          show(t.miCap, '_miCap');
          html('<br>');
          t.miMembers = t.miActiveCount + t.miActiveLeaderCount;
          t.miChance = Math.min(75, t.miMembers * 10);
          html('<strong>Daily capture chance:</strong> ');
          show(t.miChance, '_miChance');
          html('%<br>');
          if (s.manout.lastcapture !== null) {
            html(' <strong>DEX/Survival avg:</strong> ');
            print(Math.round(s.manout.lastcapture.avgDexSurvival * 10) / 10);
            html('<br><strong>Manhunter avg:</strong> ');
            print(Math.round(s.manout.lastcapture.avgManhunter * 10) / 10);
            html('<br><strong>Manhunter Power avg:</strong> ');
            print(Math.round(s.manout.lastcapture.avgManhunterPower * 10) / 10);
            html('<br><strong>Quality score:</strong> ');
            print(Math.round(s.manout.lastcapture.qualityScore * 10) / 10);
            html('<br><strong>Captive grades:</strong> ');
            print(s.manout.lastcapture.qualityRolls.length ? s.manout.lastcapture.qualityRolls.join(', ') : 'None');
            html('<br>');
          }
        });
        el('div', { class: 'questleft future tex18px' }, () => {
          html(
            '<strong>Age:</strong> Any<br><strong>Risks:</strong><div class="red">High</div><br><strong>' +
              'Status:</strong> ',
          );
          if (t.miNpc.dayblock === 703) {
            text('Assigned');
          } else {
            text('Not assigned');
          }
          html('<br><strong>Leader assigned:</strong> ');
          if (t.miLeaderCount >= 1) {
            text('Yes');
          } else {
            text('No');
          }
          html('<br>');
        });
      });
      html(
        '<br>' +
          " A Manhunter is assigned to the fortified outpost in Stokke Hills. Each assigned Manhunter contributes combat strength to the Outpost's total <strong>" +
          'Manhunter Power</strong>. <br><br>' +
          ' Manhunter Power uses the same core calculation as Household Guard Power: combat skills, body type, equipment, armor, traits, age, health, Dexterity and Affection-related modifiers can all affect the final value. <br>' +
          '<br><strong>EQUIPMENT</strong><br>',
      );
      show(t.miNpc.girlname, '_miNpc.girlname');
      html(
        "'s equipment currently applies the following direct modifiers to Manhunter Power:<br><br> • <strong>" +
          'Melee weapons:</strong> +',
      );
      show(t.miNpc.meleepower, '_miNpc.meleepower');
      html('.<br> • <strong>Ranged weapons:</strong> +');
      show(t.miNpc.rangedpower, '_miNpc.rangedpower');
      html('.<br> • <strong>Armor:</strong> +');
      show(t.miNpc.armorpower, '_miNpc.armorpower');
      html(
        '.<br><br><strong>MANHUNTER POWER LEVELS</strong><br> • <strong>0-5:</strong> Amateur.<br> • <strong>' +
          '6-10:</strong> Average.<br> • <strong>11-15:</strong> Good.<br> • <strong>16-24:</strong>' +
          ' Professional.<br> • <strong>25+:</strong> Fortress.<br><br><strong>OUTPOST</strong><br> • <strong>' +
          'Dormitory capacity:</strong> ',
      );
      show(t.miCap, '_miCap');
      html(' Manhunters.<br> • <strong>Cells:</strong> ');
      show(s.manout.cells, '$manout.cells');
      html('/6.<br> • <strong>Captives currently held:</strong> ');
      show(s.manout.takensl, '$manout.takensl');
      text('/');
      print(setup.raanaManhunterPrisonCapacity());
      html('.<br>');
    }
  });
}
