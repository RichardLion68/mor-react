// Migrated from Twine passage "RaanaLaraBathV16130_5" (tags: nobr gray).
import { StateApi, el, html, image, link, s, setup, text } from '../../api';

export const meta = { name: 'RaanaLaraBathV16130_5', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraBathV16130_5() {
  if (setup.raanaLaraBathContextV16130(StateApi.variables)) {
    el('div', { id: 'borderwrap' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row' }, () => {
          html(
            '<div class="story"><div class="headsign">BATHROOM</div>' +
              ' Lara drives herself down. The fifth sphere pops in and she cries out. The sixth forces her open wider than before, her ass straining around the glossy black curve, and she does not stop. She sinks, screaming, until the last sphere spreads her to the limit and disappears, her hole closing over it and coming to rest against the flat base. All eight are inside her. The column is gone. Only the base shows, pressed to her ass, her rim stretched tight around the neck of the final bulb.<br>' +
              '<br>' +
              ' Her whole body locks. Back arched, mouth open, a raw sound tearing out of her as the weight of it settles deep. She stays there, impaled to the base, shaking, steam curling off her skin.<br>' +
              '<br>' +
              " Lara: Master! All of it, I took all of it, it's in my ass, every sphere, I can feel them, oh gods, I wish it was you, I wish you were this deep in me! </div>",
          );
          el('div', { class: 'pic' }, () => {
            image('Mods/HouseWars/AvA/bathlarasolo4.jpg');
          });
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'acts' }, () => {
            el('div', { class: 'alt1' }, () => {
              link('Continue', 'Bathroom', () => {
                s.action = 5;
                s.startshowering = true;
                s.raanaLaraBathInviteKeyV16130 = null;
              });
            });
          });
        });
      });
    });
  } else {
    text(' ');
    link('Return', 'Home', () => {
      s.raanaLaraBathInviteKeyV16130 = null;
    });
    text(' ');
  }
}
