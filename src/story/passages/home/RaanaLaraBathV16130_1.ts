// Migrated from Twine passage "RaanaLaraBathV16130_1" (tags: nobr gray).
import { StateApi, el, html, image, link, s, setup, text } from '../../api';

export const meta = { name: 'RaanaLaraBathV16130_1', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraBathV16130_1() {
  if (setup.raanaLaraBathContextV16130(StateApi.variables)) {
    el('div', { id: 'borderwrap' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row' }, () => {
          html(
            '<div class="story"><div class="headsign">BATHROOM</div>' +
              ' You step into the bathroom and the heat hits you first. Steam hangs over the stone tub, rose petals drifting on the water, and Lara is sitting naked on the rim with her back half-turned to the door. Between her thigh and the stone stands the toy. It is a column of glossy black spheres, eight of them, each one thick enough to fill a hand, joined by short narrow necks and set on a wide flat base. It is almost as tall as her torso.<br>' +
              '<br>' +
              ' She has not started. One hand rests on the shaft, steadying it, water shining on her skin, blue streaks stuck to her neck. For a moment she is only a woman on the edge of a bath, breathing slow, looking at the thing she brought in here. Then she hears you. </div>',
          );
          el('div', { class: 'pic' }, () => {
            image('Mods/HouseWars/AvA/bathlarasolo.jpg');
          });
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'acts' }, () => {
            el('div', { class: 'alt1' }, () => {
              link('Continue', 'RaanaLaraBathV16130_2');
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
