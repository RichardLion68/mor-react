// Migrated from Twine passage "ManhunterInfirmary" (tags: nobr gray).
import { el, html, include, link, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'ManhunterInfirmary', tags: ['nobr', 'gray'] };

export default function p_ManhunterInfirmary() {
  if (setup.raanaExpandedEnabledV1677('manhunter')) {
    text(' ');
    el('div', { id: 'borderwrap' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'story' }, () => {
            html('<div class="headsign">OUTPOST INFIRMARY</div>');
            include('RaanaManhunterInit');
            s.inside = true;
            s.wopos = 70;
            html('<br><br>');
            if (s.manout.infirmary === 0) {
              html(
                ' The Outpost has no dedicated medical room. Building an infirmary allows one Household NPC to work here as a Nurse from 18:00 to 24:00.<br>' +
                  '<br><strong>Construction:</strong> $50,000.<br><br>',
              );
              if (s.cash >= 50000) {
                link('Build infirmary ($50,000)', 'ManhunterInfirmary', () => {
                  s.cash -= 50000;
                  s.manout.infirmary = 1;
                });
              } else {
                html('<p class="usedpass">Build infirmary ($50,000)</p>');
              }
              text(' ');
            } else {
              text(' ');
              t.mhNurse = null;
              for (t.mhn of values(s.npc)) {
                if (t.mhn.dayblock === 705) {
                  t.mhNurse = t.mhn;
                }
              }
              html(' <strong>Status:</strong> Operational.<br><strong>Nurse:</strong> ');
              if (t.mhNurse === null) {
                text('None');
              } else {
                show(t.mhNurse.girlname, '_mhNurse.girlname');
                text(' ');
                show(t.mhNurse.last, '_mhNurse.last');
              }
              html(
                '<br><strong>Hours:</strong> 18:00-24:00.<br><br>' +
                  ' At the end of each day the Nurse treats the Manhunter Leader first, then assigned Manhunters one at a time. Every injured patient receives +20 Health from the Nurse. A Nurse with Medicine 100 or more instead provides +40 Health. If Tendstim use is enabled, available Tendstims are then consumed until each patient reaches their individual maximum Health (Toughness), or supplies run out.<br>' +
                  '<br><strong>Tendstim use:</strong> ',
              );
              if (s.manout.nursetendstim === 1) {
                text('Enabled');
              } else {
                text('Disabled');
              }
              html('.<br><br> Each completed Nurse shift has a 5% chance to increase Medicine by +1, up to 60. ');
            }
          });
          html('<div class="pic raana-mh-shop-pic"><img src="Mods/HouseWars/Man.out/outpost_inf.png"></div>');
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'acts' }, () => {
            el('div', { class: 'alt1' }, () => {
              include('OptionsMain');
            });
            el('div', { class: 'alt2' }, () => {
              include('OptionsOther');
              if (s.manout.infirmary >= 1) {
                text(' ');
                if (s.manout.nursetendstim === 1) {
                  link('Disable Tendstim use', 'ManhunterInfirmary', () => {
                    s.manout.nursetendstim = 0;
                  });
                } else {
                  link('Enable Tendstim use', 'ManhunterInfirmary', () => {
                    s.manout.nursetendstim = 1;
                  });
                }
                text(' ');
              }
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
