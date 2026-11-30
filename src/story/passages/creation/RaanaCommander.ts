// Migrated from Twine passage "RaanaCommander" (tags: nobr gray).
import { action, el, html, image, link, popup, print, s, setup, text } from '../../api';

export const meta = { name: 'RaanaCommander', tags: ['nobr', 'gray'] };

export default function p_RaanaCommander() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-garrison-layout-v1673' }, () => {
        el('div', { class: 'raana-garrison-left-v1673' }, () => {
          el('div', { class: 'raana-garrison-body-v1674' }, () => {
            html(
              '<center><h3>- COMMANDER QUARTERS -</h3></center><hr><div class="raana-garrison-scene-v1674">' +
                "Maps and dispatches cover a large oak desk. The noise from the courtyard fades behind the thick walls of the former merchant's chambers.</div>",
            );
            el('span', { class: 'raana-garrison-info-v1674' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/question.png');
                },
                () => {
                  popup('RaanaGarrisonCommanderInfoV1674');
                },
              );
            });
            html('<br><br>');
            if (setup.raanaCommanderQuartersBuiltV1653() !== true) {
              html('Commander Quarters have not been constructed.<br>');
            } else {
              html(' <strong>Assigned Commander:</strong> ');
              print(setup.raanaCommanderNameV1653());
              html('<br>');
              if (setup.raanaCommanderLiveV1653()) {
                html(' <strong>Permanent specialization:</strong> ');
                print(setup.raanaCommanderRoleV1653());
                html('.<br>');
                if (setup.raanaCommanderRoleV1653() === 'military') {
                  link('Military operations', 'RaanaCommanderMilitary');
                  html('<br>');
                } else if (setup.raanaCommanderRoleV1653() === 'politics') {
                  link('Politics operations', 'RaanaCommanderPolitics');
                  html('<br>');
                } else {
                  link('Economy operations', 'RaanaCommanderEconomy');
                  html('<br>');
                }
                html(
                  ' To appoint a new Commander, first relieve the current one through City Properties in the Household work assignments.<br>',
                );
              } else {
                html(
                  " The commander's chair stands empty. You can appoint a successor from the Household's Redhaven city properties assignments.<br>",
                );
                if (setup.raanaCommanderCanReplaceV1653() !== true) {
                  html('<span class="opac">The 30-day appointment cooldown is still active.</span>');
                }
                html('<br>');
              }
              text(' ');
            }
            html('<br>');
            link('Return to Garrison', 'RaanaGarrison');
          });
        });
        html(
          '<div class="raana-garrison-right-v1673"><img src="Mods/HouseWars/titan/commander_quarters.png">' + '</div>',
        );
      });
    });
  });
}
