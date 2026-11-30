// Migrated from Twine passage "RaanaLaraRedhavenV1697" (tags: nobr gray).
import { action, el, html, image, include, link, s, setup, t, text } from '../../api';

export const meta = { name: 'RaanaLaraRedhavenV1697', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraRedhavenV1697() {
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
          html('<div class="headsign">URBAN TITAN HIDEOUT</div>');
          t.lqstep = setup.raanaLaraExpeditionStepV1697();
          if (t.lqstep >= 0 && !setup.raanaLaraExpeditionFollowerV1697()) {
            html('Lara must accompany you as a Follower to continue.<br>');
          } else if (t.lqstep === 0) {
            html(
              'Lara leads you to a concealed hatch. Below, a dark corridor stretches into the old hideout. A barricade blocks the way, and the Titans open fire.<br>' +
                '<br>',
            );
            link('Fight through the barricade', 'CombatRoom', () => {
              s.combat = 92;
            });
            text(' ');
          } else if (t.lqstep === 1) {
            html('The barricade is silent. Two doors lead off the corridor.<br><br>');
            link('Search the first room', 'RaanaLaraEmptyV1697');
            html('<br>');
            link('Enter the room at the end of the corridor', 'RaanaLaraRoomV1697');
            text(' ');
          } else if (t.lqstep === 2) {
            html(
              'The room is cleared. A heavy security door leads to the vault.<br><br><strong>Lara:</strong> <em>' +
                "They've changed the code. I don't know the new one.</em><br><br>",
            );
            link('Try keypad', 'RaanaLaraVaultPadV1697');
            html('<br>');
            if (s.complevel >= 1) {
              action(
                'Attempt hacking',
                () => {
                  t.lqcode = setup.raanaLaraExpeditionCodeV1697(0);
                  s.termlevel = 6;
                  s.hacking = 0;
                  s.string1b = t.lqcode[0];
                  s.string2b = t.lqcode[1];
                  s.string3b = t.lqcode[2];
                  s.string4b = t.lqcode[3];
                  delete s.returnpas;
                  s.return = 'RaanaLaraRedhavenV1697';
                },
                'HackEngine',
              );
              html('<br>');
            } else {
              html('You need a computer to attempt hacking.<br>');
            }
            text(' ');
          } else if (t.lqstep === 3) {
            html('The heavy door is open. The last squad of Titans is waiting inside.<br><br>');
            link('Enter the vault', 'CombatRoom', () => {
              s.combat = 94;
            });
            text(' ');
          } else if (t.lqstep === 4) {
            html('A small chest stands among the supplies.<br><br>');
            action(
              'Open the chest',
              () => {
                setup.raanaLaraExpeditionChestV1697();
              },
              'RaanaLaraKeyV1697',
            );
            text(' ');
          } else {
            text('There is nothing left to recover here. ');
          }
          html('<br><br>');
          link('Return to South Redhaven', 'Reds');
        });
        el('div', { class: 'pic' }, () => {
          if (t.lqstep === 0 && setup.raanaLaraExpeditionFollowerV1697()) {
            html(
              '<div class="center">' +
                '<img class="raana-lara-quest-art-v1696" style="max-width:100%;max-height:520px;width:auto;height:auto;object-fit:contain" src="Mods/HouseWars/titan/zlaraquest_03_barricade_corridor.png" alt>' +
                '</div>',
            );
          } else if (t.lqstep === 1 && setup.raanaLaraExpeditionFollowerV1697()) {
            html(
              '<div class="center">' +
                '<img class="raana-lara-quest-art-v1696" style="max-width:100%;max-height:520px;width:auto;height:auto;object-fit:contain" src="Mods/HouseWars/titan/zlaraquest_04_empty_room.png" alt>' +
                '</div>',
            );
          } else if (t.lqstep === 2 && setup.raanaLaraExpeditionFollowerV1697()) {
            el('div', { class: 'raana-hideout-door-v16117' }, () => {
              image(s.imgpath + 'Interiors/hunt6.jpg');
            });
          } else if (t.lqstep === 3 && setup.raanaLaraExpeditionFollowerV1697()) {
            html(
              '<div class="center">' +
                '<img class="raana-lara-quest-art-v1696" style="max-width:100%;max-height:520px;width:auto;height:auto;object-fit:contain" src="Mods/HouseWars/titan/zlaraquest_06_vault_room.png" alt>' +
                '</div>',
            );
          } else if (t.lqstep === 4 && setup.raanaLaraExpeditionFollowerV1697()) {
            html(
              '<div class="center">' +
                '<img class="raana-lara-quest-art-v1696" style="max-width:100%;max-height:520px;width:auto;height:auto;object-fit:contain" src="Mods/HouseWars/titan/zlaraquest_07_small_chest.png" alt>' +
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
