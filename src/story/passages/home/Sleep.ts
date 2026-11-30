// Migrated from Twine passage "Sleep" (tags: gray no-transition).
import { el, html, image, include, link, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'Sleep', tags: ['gray', 'no-transition'] };

export default function p_Sleep() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          t.ran = random(1, 2);
          el('div', { class: 'headsign' }, () => {
            show(s.girlname, '$girlname');
          });
          if (s.action === 0) {
            text(' Carefully, you sneak up toward the sleeping ');
            if (s.age <= 21) {
              text('girl');
            } else {
              text('woman');
            }
            text('. ');
            if (t.ran === 1) {
              text(
                "She looks almost like doll lying there, completely immovable, with only a faint breath telling you she's actually alive.",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text('Her calmness is an unbelievably pretty sight, looking like a painting more than a real person.');
            }
            text(' ');
            s.action = 1;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          t.tempgirlid = s.girlid;
          if (s.state === 0) {
            text(' ');
            if (t.tempgirlid === 1) {
              t.img = 'C:/Telsior/Pics/Av1/';
            }
            text(' ');
            if (t.tempgirlid === 2) {
              t.img = 'C:/Telsior/Pics/Av2/';
            }
            text(' ');
            if (t.tempgirlid === 3) {
              t.img = 'C:/Telsior/Pics/Av3/';
            }
            text(' ');
            if (t.tempgirlid === 4) {
              t.img = 'C:/Telsior/Pics/Av4/';
            }
            text(' ');
            if (t.tempgirlid === 5) {
              t.img = 'C:/Telsior/Pics/Av5/';
            }
            text(' ');
            if (t.tempgirlid === 6) {
              t.img = 'C:/Telsior/Pics/Av6/';
            }
            text(' ');
            if (t.tempgirlid === 7) {
              t.img = 'C:/Telsior/Pics/Av7/';
            }
            text(' ');
            if (t.tempgirlid === 8) {
              t.img = 'C:/Telsior/Pics/Av8/';
            }
            text(' ');
            if (t.tempgirlid === 9) {
              t.img = 'C:/Telsior/Pics/Av9/';
            }
            text(' ');
            if (t.tempgirlid === 10) {
              t.img = 'C:/Telsior/Pics/Av10/';
            }
            text(' ');
            if (t.tempgirlid === 11) {
              t.img = 'C:/Telsior/Pics/Av11/';
            }
            text(' ');
            if (t.tempgirlid === 12) {
              t.img = 'C:/Telsior/Pics/Av12/';
            }
            text(' ');
            if (t.tempgirlid === 13) {
              t.img = 'C:/Telsior/Pics/Av13/';
            }
            text(' ');
            if (t.tempgirlid === 14) {
              t.img = 'C:/Telsior/Pics/Av14/';
            }
            text(' ');
            if (t.tempgirlid === 15) {
              t.img = 'C:/Telsior/Pics/Av15/';
            }
            text(' ');
            if (t.tempgirlid === 16) {
              t.img = 'C:/Telsior/Pics/Av16/';
            }
            text(' ');
            if (t.tempgirlid === 17) {
              t.img = 'C:/Telsior/Pics/Av17/';
            }
            text(' ');
            if (t.tempgirlid === 18) {
              t.img = 'C:/Telsior/Pics/Av18/';
            }
            text(' ');
            if (t.tempgirlid >= 100) {
              t.img = 'C:/Telsior/Pics/AvGen1/';
            }
            text(' ');
          } else {
            text(' ');
            if (t.tempgirlid === 1) {
              t.img = 'Pics/Av1/';
            }
            text(' ');
            if (t.tempgirlid === 2) {
              t.img = 'Pics/Av2/';
            }
            text(' ');
            if (t.tempgirlid === 3) {
              t.img = 'Pics/Av3/';
            }
            text(' ');
            if (t.tempgirlid === 4) {
              t.img = 'Pics/Av4/';
            }
            text(' ');
            if (t.tempgirlid === 5) {
              t.img = 'Pics/Av5/';
            }
            text(' ');
            if (t.tempgirlid === 6) {
              t.img = 'Pics/Av6/';
            }
            text(' ');
            if (t.tempgirlid === 7) {
              t.img = 'Pics/Av7/';
            }
            text(' ');
            if (t.tempgirlid === 8) {
              t.img = 'Pics/Av8/';
            }
            text(' ');
            if (t.tempgirlid === 9) {
              t.img = 'Pics/Av9/';
            }
            text(' ');
            if (t.tempgirlid === 10) {
              t.img = 'Pics/Av10/';
            }
            text(' ');
            if (t.tempgirlid === 11) {
              t.img = 'Pics/Av11/';
            }
            text(' ');
            if (t.tempgirlid === 12) {
              t.img = 'Pics/Av12/';
            }
            text(' ');
            if (t.tempgirlid === 13) {
              t.img = 'Pics/Av13/';
            }
            text(' ');
            if (t.tempgirlid === 14) {
              t.img = 'Pics/Av14/';
            }
            text(' ');
            if (t.tempgirlid === 15) {
              t.img = 'Pics/Av15/';
            }
            text(' ');
            if (t.tempgirlid === 16) {
              t.img = 'Pics/Av16/';
            }
            text(' ');
            if (t.tempgirlid === 17) {
              t.img = 'Pics/Av17/';
            }
            text(' ');
            if (t.tempgirlid >= 100) {
              t.img = 'Pics/AvGen1/';
            }
            text(' ');
          }
          if (setup.raanaLaraOwnerV1691(s.npc, s.girlid, s.girlname)) {
            html(' <img src="setup.raanaLaraScenePicV16119(&quot;sleep1.jpg&quot;, &quot;AvGen/sleep1.jpg&quot;)"> ');
          } else if (t.tempgirlid === 1 || t.tempgirlid === 6) {
            text(' ');
            image(t.img + 'sleep1.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'AvGen/sleep1.jpg');
            text(' ');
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
            text(' ');
            link('Leave', 'Interact');
          });
          html('<div class="alt3"> </div>');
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
          include('LockedPark');
        });
      });
    });
  });
}
