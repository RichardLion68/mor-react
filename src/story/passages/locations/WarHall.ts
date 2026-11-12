// Migrated from Twine passage "WarHall" (tags: gray no-transition).
import { el, html, image, include, link, s, t, text } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'WarHall', tags: ['gray', 'no-transition'] };

export default function p_WarHall() {
  el('div', { id: 'borderwrap' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'story' }, () => {
          s.inside = true;
          s.wopos = 62;
          if (s.mcrel.faith === 4) {
            t.sac = true;
          }
          html('<div class="headsign">WARRIOR\'S HALL </div><div class="tex6px"><br></div>');
          if (s.action !== 2) {
            text(
              " You're standing inside the great Warrior's Hall of Watery Eyes. This towering building is also known as The Uppsala Fortress - featuring a large temple dedicated to the pantheon of Aesir gods that've festered in this neighborhood since before the dark ages.   ",
            );
          }
          text(' ');
          if (s.action === 0) {
            text(' ');
            s.crowd = true;
            text(' ');
            s.action = 1;
            text(' ');
          }
          text(' ');
          if (s.action === 2) {
            html(
              ' You spend an hour paying homage to the great Aesir gods over at the main altar.  <br><br>' +
                ' Your <strong>Devotion (+1)</strong> has increased! ',
            );
            s.mcrel.devotion += 1;
            text(' ');
            addhours(1);
            text(' ');
            s.daycount += 10;
            text(' ');
            s.action = 0;
            text(' ');
          }
        });
        el('div', { class: 'pic' }, () => {
          image(s.imgpath + 'Interiors/warrior.jpg');
        });
      });
      el('div', { class: 'row' }, () => {
        el('div', { class: 'acts' }, () => {
          el('div', { class: 'alt1' }, () => {
            include('OptionsMain');
            text(' ');
            if (t.sac === true) {
              text(' ');
              if (s.prayers <= 4) {
                link('Pray to the gods', 'WarHall', () => {
                  s.prayers += 1;
                  s.action = 2;
                });
              } else {
                html('<p class="usedpass">Pray to the gods</p>');
              }
              text(' ');
            }
          });
          el('div', { class: 'alt2' }, () => {
            include('OptionsOther');
            text('  ');
            if (s.ver >= 10830 && s.disp_dv >= 30) {
              text(' ');
              include('Black');
              text(' ');
              if (s.npc.av23.state === 0) {
                text(' ');
                link('Hire Black Guard', 'RoamAdd', () => {
                  s.c_npc = 'av23';
                });
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
            }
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
}
