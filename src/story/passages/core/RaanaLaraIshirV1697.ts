// Migrated from Twine passage "RaanaLaraIshirV1697" (tags: nobr gray).
import { action, el, html, include, link, s, setup, t, text } from '../../api';

export const meta = { name: 'RaanaLaraIshirV1697', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraIshirV1697() {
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
          html('<div class="headsign">ISHIR VALLEY</div>');
          t.lq = setup.raanaLaraExpeditionV1697();
          if (t.lq && !setup.raanaLaraExpeditionFollowerV1697()) {
            html('Lara must accompany you as a Follower to continue.<br>');
          } else if (t.lq && t.lq.expedition.step === 5) {
            html('The rocky formation conceals a secured entrance.<br><br>');
            if (['love', 'mercenary', 'free'].includes(t.lq.path)) {
              html('<strong>Lara:</strong> <em>Stand aside. I know the code.</em><br><br>');
              action(
                'Let Lara enter the code',
                () => {
                  setup.raanaLaraExpeditionAdvanceV1697(5, 6);
                },
                'RaanaLaraIshirV1697',
              );
              text(' ');
            } else {
              html(
                '<strong>Lara:</strong> <em>' +
                  "Don't look at me. I haven't been here in a while. I don't remember the damn code.</em><br><br><em>" +
                  'Let the bastard figure it out himself.</em><br><br>',
              );
              link('Try keypad', 'RaanaLaraIshirPadV1697');
              html('<br>');
              if (s.complevel >= 1) {
                action(
                  'Attempt hacking',
                  () => {
                    t.lqcode = setup.raanaLaraExpeditionCodeV1697(1);
                    s.termlevel = 6;
                    s.hacking = 0;
                    s.string1b = t.lqcode[0];
                    s.string2b = t.lqcode[1];
                    s.string3b = t.lqcode[2];
                    s.string4b = t.lqcode[3];
                    delete s.returnpas;
                    s.return = 'RaanaLaraIshirV1697';
                  },
                  'HackEngine',
                );
                html('<br>');
              } else {
                html('You need a computer to attempt hacking.<br>');
              }
              text(' ');
            }
            text(' ');
          } else if (t.lq && t.lq.expedition.step === 6) {
            html("The key from South Redhaven fits the chest's lock. Three rare books lie inside.<br><br>");
            action(
              'Take the books',
              () => {
                setup.raanaLaraTreasureClaimV1698();
              },
              'RaanaLaraFinalV1698',
            );
            text(' ');
          } else if (t.lq && t.lq.expedition.step === 7) {
            link('Speak to Lara', 'RaanaLaraFinalV1698');
            text(' ');
          }
          html('<br><br>');
          link('Return to Ishir Valley', 'Maps', () => {
            s.wopos = 29;
          });
        });
        el('div', { class: 'pic' }, () => {
          if (t.lq && setup.raanaLaraExpeditionFollowerV1697()) {
            if (t.lq.expedition.step === 5) {
              html(
                '<div class="center">' +
                  '<img class="raana-lara-quest-art-v1696" style="max-width:100%;max-height:520px;width:auto;height:auto;object-fit:contain" src="Mods/HouseWars/titan/zlaraquest_08_ishir_valley_spot.png" alt>' +
                  '</div>',
              );
            } else if (t.lq.expedition.step === 6) {
              html(
                '<div class="center">' +
                  '<img class="raana-lara-quest-art-v1696" style="max-width:100%;max-height:520px;width:auto;height:auto;object-fit:contain" src="Mods/HouseWars/titan/zlaraquest_09_real_treasure.png" alt>' +
                  '</div>',
              );
            }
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
