// Migrated from Twine passage "RaanaCommanderMilitary" (tags: nobr gray).
import { action, capture, el, goto, html, include, link, print, s, setup, t, text, values } from '../../api';

export const meta = { name: 'RaanaCommanderMilitary', tags: ['nobr', 'gray'] };

export default function p_RaanaCommanderMilitary() {
  text('  ');
  include('MCPower');
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-garrison-layout-v1673' }, () => {
        el('div', { class: 'raana-garrison-left-v1673' }, () => {
          el('div', { class: 'raana-garrison-body-v1674' }, () => {
            html('<center><h3>- COMMANDER: MILITARY -</h3></center><hr>');
            if (setup.raanaCommanderRoleV1653() !== 'military') {
              html(' No Military Commander assigned.<br>');
            } else {
              html(' <strong>Commander:</strong> ');
              print(setup.raanaCommanderNameV1653());
              html('<br><strong>House Power:</strong> ');
              print(setup.formatNumber(s.mcpower));
              html(' &nbsp; <strong>Cash:</strong> $');
              print(setup.formatNumber(s.cash));
              html('.<br>');
              if (s.raanaCommanderLastReport !== undefined) {
                html('<br>');
                el('span', { class: 'green' }, () => {
                  print(s.raanaCommanderLastReport.message || s.raanaCommanderLastReport.reason);
                });
                html('<br>');
                delete s.raanaCommanderLastReport;
              }
              html(
                '<div class="raana-garrison-scene-v1674">' +
                  'Couriers come and go with reports from the countryside. The Commander can send a small force to harass an enemy or reinforce a House whose position is threatened.</div>' +
                  '<strong>Guerrilla operations</strong><br>',
              );
              t.milTargets = setup.raanaCommanderMilitaryTargetsV1653('guerrilla');
              if (t.milTargets.length === 0) {
                html('No enemy Houses available.<br>');
              }
              text(' ');
              for (t.target of values(t.milTargets)) {
                text(' ');
                capture(['target'], () => {
                  text(' ');
                  el('strong', {}, () => {
                    print(t.target.name);
                  });
                  text(' (Power ');
                  print(setup.formatNumber(t.target.power));
                  text('): ');
                  if (setup.raanaCommanderMilitaryPreviewV1653('guerrilla', 'light', t.target.key).ok) {
                    text(' ');
                    action('Light', () => {
                      s.raanaCommanderLastReport = setup.raanaCommanderMilitaryExecuteV1653(
                        'guerrilla',
                        'light',
                        t.target.key,
                      );
                      goto('RaanaCommanderMilitary');
                    });
                    text(' ');
                  } else {
                    html('<span class="opac">Light</span>');
                  }
                  text(' ');
                  action('?', () => {
                    setup.raanaCommanderMilitaryInfoV1653('guerrilla', 'light', t.target.name);
                  });
                  text(' ');
                  if (setup.raanaCommanderMilitaryPreviewV1653('guerrilla', 'heavy', t.target.key).ok) {
                    text(' ');
                    action('Heavy', () => {
                      s.raanaCommanderLastReport = setup.raanaCommanderMilitaryExecuteV1653(
                        'guerrilla',
                        'heavy',
                        t.target.key,
                      );
                      goto('RaanaCommanderMilitary');
                    });
                    text(' ');
                  } else {
                    html('<span class="opac">Heavy</span>');
                  }
                  text(' ');
                  action('?', () => {
                    setup.raanaCommanderMilitaryInfoV1653('guerrilla', 'heavy', t.target.name);
                  });
                  html('<br>');
                });
              }
              html('<br><strong>Reinforce a House</strong><br>');
              for (t.target of values(setup.raanaCommanderMilitaryTargetsV1653('defense'))) {
                text(' ');
                capture(['target'], () => {
                  text(' ');
                  el('strong', {}, () => {
                    print(t.target.name);
                  });
                  text(' (Power ');
                  print(setup.formatNumber(t.target.power));
                  text('): ');
                  if (setup.raanaCommanderMilitaryPreviewV1653('defense', 'light', t.target.key).ok) {
                    text(' ');
                    action('Light', () => {
                      s.raanaCommanderLastReport = setup.raanaCommanderMilitaryExecuteV1653(
                        'defense',
                        'light',
                        t.target.key,
                      );
                      goto('RaanaCommanderMilitary');
                    });
                    text(' ');
                  } else {
                    html('<span class="opac">Light</span>');
                  }
                  text(' ');
                  action('?', () => {
                    setup.raanaCommanderMilitaryInfoV1653('defense', 'light', t.target.name);
                  });
                  text(' ');
                  if (setup.raanaCommanderMilitaryPreviewV1653('defense', 'heavy', t.target.key).ok) {
                    text(' ');
                    action('Heavy', () => {
                      s.raanaCommanderLastReport = setup.raanaCommanderMilitaryExecuteV1653(
                        'defense',
                        'heavy',
                        t.target.key,
                      );
                      goto('RaanaCommanderMilitary');
                    });
                    text(' ');
                  } else {
                    html('<span class="opac">Heavy</span>');
                  }
                  text(' ');
                  action('?', () => {
                    setup.raanaCommanderMilitaryInfoV1653('defense', 'heavy', t.target.name);
                  });
                  html('<br>');
                });
              }
              text(' ');
            }
            html('<br>');
            link('Return to Commander Quarters', 'RaanaCommander');
          });
        });
        html(
          '<div class="raana-garrison-right-v1673"><img src="Mods/HouseWars/titan/commander_quarters.png">' + '</div>',
        );
      });
    });
  });
}
