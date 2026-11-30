// Migrated from Twine passage "RaanaLaraRoomV1697" (tags: nobr gray).
import { el, html, include, link, s, setup, t } from '../../api';

export const meta = { name: 'RaanaLaraRoomV1697', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraRoomV1697() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          t.nogo = false;
          t.nomenu = true;
          t.nointer = true;
          s.interacting = false;
          s.intalk = false;
          html('<div class="headsign">INNER ROOM</div>');
          if (setup.raanaLaraExpeditionStepV1697() === 1) {
            html('A squad of Urban Titans is gathered in the room at the end of the corridor.<br><br>');
            link('Fight', 'CombatRoom', () => {
              s.combat = 93;
            });
            html('<br>');
          }
          link('Return to the corridor', 'RaanaLaraRedhavenV1697');
        });
        el('div', { class: 'pic' }, () => {
          if (setup.raanaLaraExpeditionStepV1697() === 1) {
            html(
              '<div class="center">' +
                '<img class="raana-lara-quest-art-v1696" style="max-width:100%;max-height:520px;width:auto;height:auto;object-fit:contain" src="Mods/HouseWars/titan/zlaraquest_05_inner_room.png" alt>' +
                '</div>',
            );
          }
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
          });
          el('div', { class: 'alt3' }, () => {
            include('InteractStart');
          });
          el('div', { class: 'alt4' }, () => {
            include('OptionsETC');
          });
        });
      });
      el('div', { class: 'acts2' }, () => {
        el('div', { class: 'alt1b' }, () => {
          include('HealthSystem');
        });
        el('div', { class: 'alt2b' }, () => {
          include('StamSystem');
        });
        el('div', { class: 'alt3b' }, () => {
          include('Time');
        });
        el('div', { class: 'alt4b' }, () => {
          include('alt4');
        });
        el('div', { class: 'alt6b' }, () => {
          include('HomeGo');
        });
      });
    });
  });
  delete s.takeloot;
}
