// Migrated from Twine passage "RaanaCommanderRole" (tags: nobr gray).
import { action, el, goto, html, link, s, setup, t, text } from '../../api';

export const meta = { name: 'RaanaCommanderRole', tags: ['nobr', 'gray'] };

export default function p_RaanaCommanderRole() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-garrison-layout-v1673' }, () => {
        el('div', { class: 'raana-garrison-left-v1673' }, () => {
          el('div', { class: 'raana-garrison-body-v1674' }, () => {
            html('<center><h3>- ASSIGN GARRISON COMMANDER -</h3></center><hr>');
            t.raanaCareer = setup.raanaCommanderCareerV1653(s.raanaCommanderCandidate);
            if (setup.raanaCommanderCanOfferV1653(s.raanaCommanderCandidate) !== true) {
              html(' This member of your Household is not yet ready to take command.<br>');
            } else {
              html(
                ' Three different paths lie open before the new Commander. The decision will shape their duties for years to come.<br>' +
                  '<br>',
              );
              if (t.raanaCareer === '' || t.raanaCareer === 'military') {
                text(' ');
                action('Military', () => {
                  s.raanaCommanderAssignmentResult = setup.raanaCommanderAssignV1653(
                    s.raanaCommanderCandidate,
                    'military',
                  );
                  goto('RaanaCommander');
                });
                text(' ');
              } else {
                html('<span class="opac">Military</span>');
              }
              html(' — oversee expeditions against rival Houses.<br>');
              if (t.raanaCareer === '' || t.raanaCareer === 'politics') {
                text(' ');
                action('Politics', () => {
                  s.raanaCommanderAssignmentResult = setup.raanaCommanderAssignV1653(
                    s.raanaCommanderCandidate,
                    'politics',
                  );
                  goto('RaanaCommander');
                });
                text(' ');
              } else {
                html('<span class="opac">Politics</span>');
              }
              html(' — seek allies and influence decisions in Redhaven.<br>');
              if (t.raanaCareer === '' || t.raanaCareer === 'economy') {
                text(' ');
                action('Economy', () => {
                  s.raanaCommanderAssignmentResult = setup.raanaCommanderAssignV1653(
                    s.raanaCommanderCandidate,
                    'economy',
                  );
                  goto('RaanaCommander');
                });
                text(' ');
              } else {
                html('<span class="opac">Economy</span>');
              }
              html(" — manage the garrison's more discreet enterprises.<br>");
            }
            html('<br>');
            link('Return to Household', 'SMenu2');
            text('   ');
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
