// Migrated from Twine passage "RaanaLaraBathV16130_4" (tags: nobr gray).
import { StateApi, el, html, image, link, s, setup, text } from '../../api';

export const meta = { name: 'RaanaLaraBathV16130_4', tags: ['nobr', 'gray'] };

export default function p_RaanaLaraBathV16130_4() {
  if (setup.raanaLaraBathContextV16130(StateApi.variables)) {
    el('div', { id: 'borderwrap' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row' }, () => {
          html(
            '<div class="story"><div class="headsign">BATHROOM</div>' +
              ' Another sphere sinks into her. Three remain outside. Lara cannot hold the performance anymore. The moan that leaves her is louder, broken, and her head drops. She stops looking at you. Her back arches hard, spine curved, ass pushed back onto the toy, and both hands brace on the rim as the next bulb begins to pry her open again. Her hole is already stretched wide around the neck of the one inside her, fluttering, struggling, then giving. You can see her stomach tighten every time a sphere shifts deeper. Sweat runs down her back into the steam.<br>' +
              '<br> She is shaking now. Not teasing. Preparing.<br><br>' +
              " Lara: Master… I can't, it's too much, it's so deep already. Three left and I can feel all of them in me, stacked, filling my ass. I'm going to take the rest. Don't look away. I want you to see me lose it. </div>",
          );
          el('div', { class: 'pic' }, () => {
            image('Mods/HouseWars/AvA/bathlarasolo3.jpg');
          });
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'acts' }, () => {
            el('div', { class: 'alt1' }, () => {
              link('Continue', 'RaanaLaraBathV16130_5');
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
