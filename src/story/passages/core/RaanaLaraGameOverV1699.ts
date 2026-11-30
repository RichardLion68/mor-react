// Migrated from Twine passage "RaanaLaraGameOverV1699" (tags: nobr gray).
import { Engine, action, el, html, include, s } from '../../api';

export const meta = { name: 'RaanaLaraGameOverV1699', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraGameOverV1699() {
  s.noshow = true;
  s.gotofac = false;
  s.gotoother = false;
  el('div', { class: 'raana-lara-gameover-v16118' }, () => {
    action(
      () => {
        html('<img src="Mods/HouseWars/titan/zlaraquest_12_game_over.png" title="Return to main menu">');
      },
      () => {
        // @ts-ignore -- original content bug: Property 'restart' does not exist on type '{ isIdle: () => boolean; minDomAction
        Engine.restart();
      },
    );
  });
  include('NewSounds');
}
