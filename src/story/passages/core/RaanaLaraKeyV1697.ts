// Migrated from Twine passage "RaanaLaraKeyV1697" (tags: nobr gray).
import { el, html, include, link, s, setup, t } from '../../api';

export const meta = { name: 'RaanaLaraKeyV1697', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraKeyV1697() {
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
          html('<div class="headsign">THE KEY</div>');
          if (setup.raanaLaraExpeditionStepV1697() === 5) {
            html(
              'Gold ingots (105) and the treasure key have been recovered.<br><br><strong>You:</strong> <em>' +
                "Here's the key. Now, where are we going?</em><br><br><strong>Lara:</strong> <em>" +
                'Ishir Valley. I hid the treasure there, far from the eyes of my own men.</em><br><br>',
            );
          }
          link('Return to South Redhaven', 'Reds');
        });
        html(
          '<div class="pic"> <div class="center">' +
            '<img class="raana-lara-quest-art-v1696" style="max-width:100%;max-height:520px;width:auto;height:auto;object-fit:contain" src="Mods/HouseWars/titan/zlaraquest_07_small_chest.png" alt>' +
            '</div> </div>',
        );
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
