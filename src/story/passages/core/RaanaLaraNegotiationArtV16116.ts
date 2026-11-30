// Migrated from Twine passage "RaanaLaraNegotiationArtV16116" (tags: nobr gray).
import { html, setup, t } from '../../api';

export const meta = { name: 'RaanaLaraNegotiationArtV16116', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraNegotiationArtV16116() {
  t.lqart = setup.raanaLaraQuestViewV1696();
  if (t.lqart !== '') {
    if (t.lqart.endsWith('_fail')) {
      html(
        '<div class="center">' +
          '<img class="raana-lara-quest-art-v1696" style="max-width:100%;max-height:510px;width:auto;height:auto;object-fit:contain" src="Mods/HouseWars/titan/zlaraquest_02_choice_fail.png" alt>' +
          '</div>',
      );
    } else {
      html(
        '<div class="center">' +
          '<img class="raana-lara-quest-art-v1696" style="max-width:100%;max-height:510px;width:auto;height:auto;object-fit:contain" src="Mods/HouseWars/titan/zlaraquest_01_choice_success.png" alt>' +
          '</div>',
      );
    }
  }
}
