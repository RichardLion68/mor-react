// Migrated from Twine passage "ManhunterWalls" (tags: nobr gray).
import { el, html, include, link, s, setup, text } from '../../api';

export const meta = { name: 'ManhunterWalls', tags: ['nobr', 'gray'] };

export default function p_ManhunterWalls() {
  if (setup.raanaExpandedEnabledV1677('manhunter')) {
    text(' ');
    el('div', { id: 'borderwrap' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'story' }, () => {
            html('<div class="headsign">OUTPOST DEFENCES</div>');
            include('RaanaManhunterInit');
            s.inside = true;
            s.wopos = 70;
            html('<br><br>');
            el('center', {}, () => {
              if (s.manout.walls <= -1) {
                text(' No dedicated perimeter walls have been built yet. ');
              } else if (s.manout.walls === 0) {
                html(' <strong>Walls:</strong> Level 0.<br><br> The outpost has a basic defensive perimeter. ');
              } else if (s.manout.walls === 1) {
                html(' <strong>Walls:</strong> Level 1.<br><br> The perimeter has been reinforced. ');
              } else {
                html(' <strong>Walls:</strong> Level 2.<br><br> The outpost has reached its maximum wall level. ');
              }
            });
          });
          el('div', { class: 'pic raana-mh-shop-pic' }, () => {
            if (s.manout.walls <= -1) {
              html('<img src="Mods/HouseWars/Man.out/Manhunter_outpost.png">');
            } else if (s.manout.walls === 0) {
              html('<img src="Mods/HouseWars/Man.out/wall0.png">');
            } else if (s.manout.walls === 1) {
              html('<img src="Mods/HouseWars/Man.out/wall1.png">');
            } else {
              html('<img src="Mods/HouseWars/Man.out/wall2.png">');
            }
          });
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'acts' }, () => {
            el('div', { class: 'alt1' }, () => {
              include('OptionsMain');
              text(' ');
              if (s.manout.walls <= -1) {
                text(' ');
                if (s.cash >= 30000) {
                  link('Build walls 0 ($30,000)', 'ManhunterWalls', () => {
                    s.cash -= 30000;
                    s.manout.walls = 0;
                  });
                } else {
                  html('<p class="usedpass">Build walls 0 ($30,000)</p>');
                }
                text(' ');
              } else if (s.manout.walls === 0) {
                text(' ');
                if (s.cash >= 80000) {
                  link('Upgrade walls 1 ($80,000)', 'ManhunterWalls', () => {
                    s.cash -= 80000;
                    s.manout.walls = 1;
                  });
                } else {
                  html('<p class="usedpass">Upgrade walls 1 ($80,000)</p>');
                }
                text(' ');
              } else if (s.manout.walls === 1) {
                text(' ');
                if (s.cash >= 200000) {
                  link('Upgrade walls 2 ($200,000)', 'ManhunterWalls', () => {
                    s.cash -= 200000;
                    s.manout.walls = 2;
                  });
                } else {
                  html('<p class="usedpass">Upgrade walls 2 ($200,000)</p>');
                }
                text(' ');
              } else {
                html('<p class="usedpass">Maximum wall level</p>');
              }
            });
            el('div', { class: 'alt2' }, () => {
              include('OptionsOther');
              text(' ');
              link('Back to outpost', 'ManhunterOutpost');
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
          delete s.removebutt;
        });
      });
    });
    text(' ');
  }
}
