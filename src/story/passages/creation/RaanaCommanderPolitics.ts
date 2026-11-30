// Migrated from Twine passage "RaanaCommanderPolitics" (tags: nobr gray).
import { action, capture, el, goto, html, link, print, s, setup, t, text, values } from '../../api';

export const meta = { name: 'RaanaCommanderPolitics', tags: ['nobr', 'gray'] };

export default function p_RaanaCommanderPolitics() {
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-garrison-layout-v1673' }, () => {
        el('div', { class: 'raana-garrison-left-v1673' }, () => {
          el('div', { class: 'raana-garrison-body-v1674' }, () => {
            html('<center><h3>- COMMANDER: POLITICS -</h3></center><hr>');
            if (setup.raanaCommanderRoleV1653() !== 'politics') {
              html(' No Politics Commander assigned.<br>');
            } else {
              html(' <strong>Commander:</strong> ');
              print(setup.raanaCommanderNameV1653());
              html('<br><strong>Influence:</strong> ');
              print(setup.formatNumber(s.credit));
              html(' &nbsp; <strong>Cash:</strong> $');
              print(setup.formatNumber(s.cash));
              html('.<br><br>');
              if (s.raanaCommanderLastReport !== undefined) {
                text(' ');
                el('span', { class: 'green' }, () => {
                  print(s.raanaCommanderLastReport.message || s.raanaCommanderLastReport.reason);
                });
                html('<br>');
                delete s.raanaCommanderLastReport;
              }
              html(
                '<div class="raana-garrison-scene-v1674">' +
                  "Letters from the city chambers lie waiting on the desk. The Commander can approach influential figures, propose concessions and press for changes in Redhaven's affairs.</div>",
              );
              for (t.proposal of values(setup.raanaCommanderPoliticsOptionsV1654())) {
                text(' ');
                capture(['proposal'], () => {
                  text(' ');
                  el('strong', {}, () => {
                    print(t.proposal.name);
                  });
                  text(' — $');
                  print(setup.formatNumber(setup.raanaCommanderPoliticsCostsV1654(t.proposal.id).cash));
                  text(' + ');
                  print(setup.formatNumber(setup.raanaCommanderPoliticsCostsV1654(t.proposal.id).influence));
                  text(' Influence. ');
                  if (setup.raanaCommanderPoliticsPreviewV1654(t.proposal.id).ok) {
                    text(' ');
                    action('Execute', () => {
                      s.raanaCommanderLastReport = setup.raanaCommanderPoliticsRunV1654(t.proposal.id);
                      goto('RaanaCommanderPolitics');
                    });
                    text(' ');
                  } else {
                    html('<span class="opac">Execute</span>');
                  }
                  text(' ');
                  action('?', () => {
                    setup.raanaCommanderPoliticsInfoV1654(t.proposal.id);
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
