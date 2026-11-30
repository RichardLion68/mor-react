// Migrated from Twine passage "RaanaManhunterLeaderInfo" (tags: nobr gray).
import { el, html, print, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'RaanaManhunterLeaderInfo', tags: ['nobr', 'gray'] };

export default function p_RaanaManhunterLeaderInfo() {
  text(' ');
  t.mlNpc = null;
  text(' ');
  for (t.ml of values(s.npc)) {
    text(' ');
    if (t.ml.actnpc === s.raanaInfoNpc) {
      t.mlNpc = t.ml;
    }
    text(' ');
  }
  el('div', { id: 'wrapper2' }, () => {
    html('<center><h3>- MANHUNTER LEADER -</h3></center><hr>');
    if (t.mlNpc === null) {
      html('<center>No NPC selected.</center>');
    } else {
      text(' ');
      t.mlPower = setup.raanaManhunterPersonalPower(t.mlNpc);
      text(' ');
      t.mlTeamPower = 0;
      text(' ');
      t.mlCount = 0;
      text(' ');
      t.mlActiveCount = 0;
      text(' ');
      t.mlActiveLeaderCount = 0;
      text(' ');
      for (t.mlt of values(s.npc)) {
        text(' ');
        if (t.mlt.dayblock === 703) {
          text(' ');
          t.mlCount += 1;
          text(' ');
          if (setup.raanaManhunterFitForDuty(t.mlt)) {
            text(' ');
            t.mlActiveCount += 1;
            text(' ');
            t.mlTeamPower += setup.raanaManhunterPersonalPower(t.mlt);
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.mlt.dayblock === 704 && setup.raanaManhunterFitForDuty(t.mlt)) {
          text(' ');
          t.mlActiveLeaderCount += 1;
          text(' ');
          t.mlTeamPower += setup.raanaManhunterPersonalPower(t.mlt);
          text(' ');
        }
        text(' ');
      }
      t.mlCap = 4;
      if (s.manout.dorm >= 1) {
        t.mlCap = 8;
      }
      t.mlRoomBonus = 0;
      if (s.manout.leaderroom >= 1) {
        t.mlRoomBonus = 5;
      }
      el('div', { class: 'row' }, () => {
        el('div', { class: 'questright padd70left future tex18px' }, () => {
          html('<strong>Daily income:</strong> None<br><strong>Hours:</strong> Special<br>');
          el('strong', {}, () => {
            text('Manhunter power (');
            show(t.mlNpc.girlname, '_mlNpc.girlname');
            text('):');
          });
          text(' ');
          show(t.mlPower, '_mlPower');
          html('<br><strong>Manhunter power (Team):</strong> ');
          show(t.mlTeamPower, '_mlTeamPower');
          html('<br><strong>Assigned Manhunters:</strong> ');
          show(t.mlCount, '_mlCount');
          text('/');
          show(t.mlCap, '_mlCap');
          html('<br><strong>Daily capture chance:</strong> ');
          print(Math.min(75, (t.mlActiveCount + t.mlActiveLeaderCount) * 10));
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
          html('<strong>Dexterity:</strong> ');
          show(t.mlNpc.dex, '_mlNpc.dex');
          html('<br><strong>Survival:</strong> ');
          show(t.mlNpc.survival, '_mlNpc.survival');
          html('<br><strong>Manhunter:</strong> ');
          show(t.mlNpc.traitman, '_mlNpc.traitman');
          html('<br><strong>Room/furniture bonus:</strong> ');
          print(setup.raanaManhunterTrainingBonus());
          html('%<br>');
        });
      });
      html(
        '<br> The Manhunter Leader supervises the Outpost squad and trains assigned Manhunters. <br><br>' +
          ' The Leader can teach <strong>Dexterity</strong>, <strong>Survival</strong>, <strong>' +
          'Discipline</strong> and the <strong>Manhunter</strong>' +
          " trait. A student can only improve up to the Leader's own value in that subject. <br><br>" +
          ' The teaching system uses the same learning-distance curve as the Classroom. A fully furnished Dormitory II adds <strong>' +
          '+5%</strong> and a fully furnished Leader Room with megabed adds another <strong>+5%</strong>. <br>' +
          '<br><strong>CURRENT TEACHING CAPS</strong><br> • <strong>Dexterity:</strong> ',
      );
      show(t.mlNpc.dex, '_mlNpc.dex');
      html('.<br> • <strong>Survival:</strong> ');
      show(t.mlNpc.survival, '_mlNpc.survival');
      html('.<br> • <strong>Discipline:</strong> ');
      show(t.mlNpc.discipline, '_mlNpc.discipline');
      html('.<br> • <strong>Manhunter:</strong> ');
      show(t.mlNpc.traitman, '_mlNpc.traitman');
      html('.<br><br><strong>EQUIPMENT</strong><br>');
      show(t.mlNpc.girlname, '_mlNpc.girlname');
      html(
        "'s equipment currently applies the following direct modifiers to Manhunter Power:<br><br> • <strong>" +
          'Melee weapons:</strong> +',
      );
      show(t.mlNpc.meleepower, '_mlNpc.meleepower');
      html('.<br> • <strong>Ranged weapons:</strong> +');
      show(t.mlNpc.rangedpower, '_mlNpc.rangedpower');
      html('.<br> • <strong>Armor:</strong> +');
      show(t.mlNpc.armorpower, '_mlNpc.armorpower');
      html('.<br>');
    }
  });
}
