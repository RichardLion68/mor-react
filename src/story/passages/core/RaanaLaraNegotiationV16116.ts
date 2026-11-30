// Migrated from Twine passage "RaanaLaraNegotiationV16116" (tags: nobr gray).
import { el, html, include, link, s, setup, t, text } from '../../api';

export const meta = { name: 'RaanaLaraNegotiationV16116', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraNegotiationV16116() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          include('GirlCheck');
          t.nogo = true;
          t.nomenu = true;
          t.nointer = true;
          html('<div class="headsign">THE BLADE\'S LEGACY</div>');
          if (setup.raanaLaraQuestViewV1696() !== '') {
            el('div', { id: 'raana-lara-quest-dialogue-v1696', style: 'padding:4px 12px 4px 0' }, () => {
              include('RaanaLaraQuestDialogueV1696');
            });
            html('<br>');
            el('span', { id: 'raana-lara-exit-v16116' }, () => {
              include('RaanaLaraNegotiationExitV16116');
            });
            text(' ');
          } else {
            link('Continue', 'Maps', () => {
              s.break = true;
              s.music = 13;
              s.wopos = 115;
            });
          }
        });
        el('div', { class: 'pic' }, () => {
          el('div', { id: 'raana-lara-art-v16116' }, () => {
            include('RaanaLaraNegotiationArtV16116');
          });
        });
      });
      html(
        '<div class="row"> <div class="acts"> <div class="alt1"> </div> <div class="alt2"> </div>' +
          ' <div class="alt3"> </div> <div class="alt4"> </div> </div> </div>',
      );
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
        html('<div class="alt6b"> </div>');
      });
    });
  });
  delete s.takeloot;
}
