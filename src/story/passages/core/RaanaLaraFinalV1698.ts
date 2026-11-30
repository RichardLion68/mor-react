// Migrated from Twine passage "RaanaLaraFinalV1698" (tags: nobr gray).
import { action, el, html, include, link, s, setup, t, text } from '../../api';

export const meta = { name: 'RaanaLaraFinalV1698', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraFinalV1698() {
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
          html('<div class="headsign">THE REAL TREASURE</div>');
          t.lq = setup.raanaLaraExpeditionV1697();
          if (t.lq && t.lq.expedition.step === 7) {
            html(' You recover three rare books.<br><br>');
            if (t.lq.path === 'love') {
              html(
                ' <strong>Lara:</strong> <em>' +
                  "So, will you set me free now? Or at least stop treating me like a slave? As you've seen, I'm far more useful as a warrior.</em>" +
                  '<br><br>',
              );
            } else if (t.lq.path === 'dominant') {
              html(
                ' <strong>Lara:</strong> <em>' +
                  'There you go, bastard. Try not to hang yourself with all that rope. Actually, do whatever you want with it.</em>' +
                  '<br><br>',
              );
            } else if (t.lq.path === 'willpower') {
              html(
                " <strong>Lara:</strong> <em>There. You've got what you wanted, Master. Anything else?</em><br><br>" +
                  ' Lara lowers her head, barely concealing her contempt. ',
              );
            } else if (t.lq.path === 'mercenary') {
              html(
                " <strong>Lara:</strong> <em>I've kept my end of the bargain. I expect you to keep yours.</em><br>" +
                  '<br>',
              );
            } else if (t.lq.path === 'neutral') {
              html(
                " <strong>Lara:</strong> <em>I've kept my word. Let's see if you're capable of keeping yours.</em>" +
                  "<br><br><em>And if you're not, I'll find a way to make you.</em> ",
              );
            } else if (t.lq.path === 'free') {
              html(
                ' <strong>Lara:</strong> <em>' +
                  "I've kept my end of the bargain, and you've kept yours. We have nothing more to discuss. Farewell.</em>" +
                  '<br><br> Lara turns around and walks away without looking back. ',
              );
            }
            text(' ');
            action(
              'Continue',
              () => {
                text(' ');
                t.npc = setup.raanaLaraTreasureNpcV1698();
                text(' ');
                if (t.npc && setup.raanaLaraTreasureFinishV1698()) {
                  text(' ');
                  if (t.npc.raanaLaraQuestV1696.path === 'free') {
                    t.npc.state = 0;
                    t.clearslot = t.npc.actnpc + 1;
                    s.menus = 0;
                    include('ClearSlot');
                    delete s.activenpc;
                    delete s.activeslot;
                  }
                  text(' ');
                }
                text(' ');
                s.wopos = 29;
              },
              'Maps',
            );
            text(' ');
          } else {
            link('Return to Ishir Valley', 'Maps', () => {
              s.wopos = 29;
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          if (t.lq && t.lq.expedition.step === 7) {
            if (['willpower', 'dominant'].includes(t.lq.path)) {
            } else if (t.lq.path === 'free') {
              html(
                '<div class="center">' +
                  '<img class="raana-lara-quest-art-v1696" style="max-width:100%;max-height:520px;width:auto;height:auto;object-fit:contain" src="Mods/HouseWars/titan/zlaraquest_11_final_farewell.png" alt>' +
                  '</div>',
              );
            } else {
              html(
                '<div class="center">' +
                  '<img class="raana-lara-quest-art-v1696" style="max-width:100%;max-height:520px;width:auto;height:auto;object-fit:contain" src="Mods/HouseWars/titan/zlaraquest_10_final_deal.png" alt>' +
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
