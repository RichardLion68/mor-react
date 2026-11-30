// Migrated from Twine passage "RaanaGarrisonInfirmaryChoose" (tags: nobr gray).
import { action, capture, el, goto, html, link, print, s, setup, t, text, values } from '../../api';

export const meta = { name: 'RaanaGarrisonInfirmaryChoose', tags: ['nobr', 'gray'] };

export default function p_RaanaGarrisonInfirmaryChoose() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-garrison-layout-v1673' }, () => {
        el('div', { class: 'raana-garrison-left-v1673' }, () => {
          el('div', { class: 'raana-garrison-body-v1674' }, () => {
            html('<center><h3>- CHOOSE INFIRMARY MEDIC -</h3></center><hr>');
            if (setup.raanaGarrisonInfirmaryBuiltV1648() !== true) {
              html(' Infirmary is unavailable.<br>');
            } else {
              text(' ');
              t.eligibleMedics = setup.raanaGarrisonInfirmaryCandidatesV1648();
              text(' ');
              t.totalMedicPages = Math.max(1, Math.ceil(t.eligibleMedics.length / 12));
              text(' ');
              if (
                s.raanaInfirmarySelectPage === undefined ||
                s.raanaInfirmarySelectPage < 0 ||
                s.raanaInfirmarySelectPage >= t.totalMedicPages
              ) {
                s.raanaInfirmarySelectPage = 0;
              }
              text(' ');
              if (t.eligibleMedics.length === 0) {
                html('No eligible Household members available.<br>');
              }
              text(' ');
              for (t.choice of values(
                t.eligibleMedics.slice(s.raanaInfirmarySelectPage * 12, (s.raanaInfirmarySelectPage + 1) * 12),
              )) {
                text(' ');
                capture(['choice'], () => {
                  text(' ');
                  print(t.choice.name);
                  text(' — Medicine ');
                  print(t.choice.med);
                  text('   ');
                  action('Assign', () => {
                    setup.raanaGarrisonInfirmaryAssignV1648(t.choice.id);
                    goto('RaanaGarrisonInfirmary');
                  });
                  html('<br>');
                });
              }
              text(' ');
              if (s.raanaInfirmarySelectPage > 0) {
                action('Previous', () => {
                  s.raanaInfirmarySelectPage -= 1;
                  goto('RaanaGarrisonInfirmaryChoose');
                });
              }
              text(' Page ');
              print(s.raanaInfirmarySelectPage + 1);
              text(' / ');
              print(t.totalMedicPages);
              text(' ');
              if (s.raanaInfirmarySelectPage < t.totalMedicPages - 1) {
                action('Next', () => {
                  s.raanaInfirmarySelectPage += 1;
                  goto('RaanaGarrisonInfirmaryChoose');
                });
              }
              text(' ');
            }
            html('<br>');
            link('Return to Infirmary', 'RaanaGarrisonInfirmary');
          });
        });
        html('<div class="raana-garrison-right-v1673"><img src="Mods/HouseWars/titan/infirmary.png"></div>');
      });
    });
  });
}
