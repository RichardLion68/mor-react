// Migrated from Twine passage "RaanaCommanderEconomy" (tags: nobr gray).
import { action, el, goto, html, include, link, print, s, setup, text } from '../../api';

export const meta = { name: 'RaanaCommanderEconomy', tags: ['nobr', 'gray'] };

export default function p_RaanaCommanderEconomy() {
  text('  ');
  include('GuardPool');
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-garrison-layout-v1673' }, () => {
        el('div', { class: 'raana-garrison-left-v1673' }, () => {
          el('div', { class: 'raana-garrison-body-v1674' }, () => {
            html('<center><h3>- COMMANDER: ECONOMY -</h3></center><hr>');
            if (setup.raanaCommanderRoleV1653() !== 'economy') {
              html(' No Economy Commander assigned.<br>');
            } else {
              html(
                '<div class="raana-garrison-scene-v1674">' +
                  'The commander has contacts among merchants, smugglers and hired guards. There are opportunities here for those willing to take risks.</div>' +
                  '<strong>Commander:</strong> ',
              );
              print(setup.raanaCommanderNameV1653());
              html('<br><strong>Guards available:</strong> ');
              print(setup.raanaCommanderEconomyGuardsV1655().length);
              html('.<br><br>');
              if (s.raanaCommanderLastReport !== undefined) {
                text(' ');
                print(s.raanaCommanderLastReport.message || s.raanaCommanderLastReport.reason);
                html('<br>');
                if (
                  s.raanaCommanderLastReport.ok &&
                  s.raanaCommanderLastReport.success === false &&
                  s.raanaCommanderLastReport.injuries.length > 0
                ) {
                  html(' Some of the guards returned wounded.<br>');
                }
                delete s.raanaCommanderLastReport;
                html('<br>');
              }
              html(' <strong>Criminal mission</strong> ');
              if (setup.raanaCommanderEconomyPreviewV1655().ok) {
                text(' ');
                action('Launch mission', () => {
                  s.raanaCommanderLastReport = setup.raanaCommanderEconomyRunV1655();
                  goto('RaanaCommanderEconomy');
                });
                text(' ');
              } else {
                html('<span class="opac">Launch mission — already used today</span>');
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
