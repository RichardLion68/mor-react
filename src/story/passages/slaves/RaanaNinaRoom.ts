// Migrated from Twine passage "RaanaNinaRoom" (tags: nobr gray).
import { action, el, goto, html, include, link, s, setup, t, text } from '../../api';

export const meta = { name: 'RaanaNinaRoom', tags: ['nobr', 'gray'] };

export default function p_RaanaNinaRoom() {
  setup.raanaNeighborEnsureV1600();
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row raana-occupied-layout' }, () => {
        el('div', { class: 'raana-occupied-left' }, () => {
          html("<center><h3>- THE MERCHANT'S DAUGHTER -</h3></center><hr>");
          if (s.raanaNeighbor.houseUnlocked === true && s.raanaNeighbor.boss === 0 && !s.raanaNeighbor.ninaChoice) {
            html(
              '  You find Nina alone in the room where the Titans left her. Her clothes are torn and she looks exhausted. She watches you quietly, unwilling to speak about what happened.<br>' +
                '<br> She has no family waiting for her here. You must decide what happens next.<br><br>',
            );
            if (setup.raanaNinaCanChooseV1637('slave')) {
              text(' ');
              action('Enslave', () => {
                text(' ');
                s.raanaNinaRescueRole = 'slave';
                s.raanaMerchantDaughterAdding = true;
                t.outadd = 372;
                t.noshow = true;
                text(' ');
                include('IncludeSlave');
                text(' ');
                setup.raanaNinaCommitHouseholdV1637('slave');
                text(' ');
                delete t.outadd;
                delete t.noshow;
                delete s.raanaNinaRescueRole;
                text(' ');
                goto('RaanaNinaOutcome');
                text(' ');
              });
              text(' ');
            } else {
              html('<span class="opac">Enslave (Household full)</span>');
            }
            html('<br>');
            if (setup.raanaNinaCanChooseV1637('adopt')) {
              text(' ');
              action('Adopt', () => {
                text(' ');
                s.raanaNinaRescueRole = 'adopt';
                s.raanaMerchantDaughterAdding = true;
                t.outadd = 372;
                t.noshow = true;
                text(' ');
                include('IncludeSlave');
                text(' ');
                setup.raanaNinaCommitHouseholdV1637('adopt');
                text(' ');
                delete t.outadd;
                delete t.noshow;
                delete s.raanaNinaRescueRole;
                text(' ');
                goto('RaanaNinaOutcome');
                text(' ');
              });
              text(' ');
            } else {
              html('<span class="opac">Adopt (Household full)</span>');
            }
            html('<br>');
            if (setup.raanaNinaCanChooseV1637('servant')) {
              text(' ');
              action('Servant', () => {
                text(' ');
                s.raanaNinaRescueRole = 'servant';
                s.raanaMerchantDaughterAdding = true;
                t.outadd = 372;
                t.noshow = true;
                text(' ');
                include('IncludeSlave');
                text(' ');
                setup.raanaNinaCommitHouseholdV1637('servant');
                text(' ');
                delete t.outadd;
                delete t.noshow;
                delete s.raanaNinaRescueRole;
                text(' ');
                goto('RaanaNinaOutcome');
                text(' ');
              });
              text(' ');
            } else {
              html('<span class="opac">Servant (Household full)</span>');
            }
            html('<br>');
            action("Send her to the Republic's Skyguard", () => {
              text(' ');
              setup.raanaNinaSendToSkyguardV1637();
              text(' ');
              goto('RaanaNinaOutcome');
              text(' ');
            });
            html('<br><br>');
            link('Leave the room', 'Red');
            text(' ');
          } else {
            html('Nina is no longer waiting in this room.<br><br>');
            link('Return to Redhaven', 'Red');
          }
        });
        el('div', { class: 'raana-occupied-right' }, () => {
          if (s.raanaNeighbor.houseUnlocked === true && s.raanaNeighbor.boss === 0 && !s.raanaNeighbor.ninaChoice) {
            html('<img src="Mods/HouseWars/titan/nina_merchant_daughter.png">');
          }
        });
      });
    });
  });
}
