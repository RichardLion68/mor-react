// Migrated from Twine passage "ManhunterOutpost" (tags: nobr gray).
import { el, html, include, link, print, s, setup, show, t, text, values } from '../../api';

export const meta = { name: 'ManhunterOutpost', tags: ['nobr', 'gray'] };

export default function p_ManhunterOutpost() {
  if (setup.raanaExpandedEnabledV1677('manhunter')) {
    text(' ');
    el('div', { id: 'borderwrap' }, () => {
      el('div', { id: 'wrapper' }, () => {
        el('div', { class: 'row' }, () => {
          el('div', { class: 'story' }, () => {
            html('<div class="headsign">MANHUNTER OUTPOST</div>');
            include('RaanaManhunterInit');
            text(' ');
            s.inside = true;
            text(' ');
            s.wopos = 70;
            text(' ');
            t.mhCount = 0;
            t.mhLeader = 'None';
            t.mhPower = 0;
            text(' ');
            for (t.mhn of values(s.npc)) {
              text(' ');
              if (t.mhn.dayblock === 703) {
                t.mhCount += 1;
                t.mhPower += setup.raanaManhunterPersonalPower(t.mhn);
              }
              text(' ');
              if (t.mhn.dayblock === 704) {
                t.mhLeader = t.mhn.girlname + ' ' + t.mhn.last;
                t.mhPower += setup.raanaManhunterPersonalPower(t.mhn);
              }
              text(' ');
            }
            t.mhCap = 4;
            if (s.manout.dorm >= 1) {
              t.mhCap = 8;
            }
            t.mhMaint = 20;
            if (s.manout.dorm >= 1) {
              t.mhMaint += 20;
            }
            if (s.manout.walls >= 0) {
              t.mhMaint += 20;
            }
            if (s.manout.walls >= 1) {
              t.mhMaint += 20;
            }
            if (s.manout.walls >= 2) {
              t.mhMaint += 20;
            }
            html('<br><br>');
            el('center', {}, () => {
              html('<strong>Manhunters:</strong> ');
              show(t.mhCount, '_mhCount');
              text('/');
              show(t.mhCap, '_mhCap');
              html('<br><strong>Leader:</strong> ');
              show(t.mhLeader, '_mhLeader');
              html('<br><strong>Captives held:</strong> ');
              show(s.manout.takensl, '$manout.takensl');
              text('/');
              print(setup.raanaManhunterPrisonCapacity());
              html('<br><strong>Manhunter Power:</strong> ');
              show(t.mhPower, '_mhPower');
              html('<br>');
              t.mhRaidChance = setup.raanaManhunterRaidChance();
              t.mhRaidDef = setup.raanaManhunterRaidDefence();
              html('<strong>Raid chance tonight:</strong> ');
              show(t.mhRaidChance.chance, '_mhRaidChance.chance');
              html('%<br><strong>Outpost defence:</strong> ');
              show(t.mhRaidDef.total, '_mhRaidDef.total');
              text(' (');
              show(t.mhRaidDef.teamPower, '_mhRaidDef.teamPower');
              text(' Manhunters + ');
              show(t.mhRaidDef.wall, '_mhRaidDef.wall');
              html(' walls)<br><strong>Maintenance:</strong> -$');
              print(setup.formatNumber(t.mhMaint));
              text('/day ');
              if (s.manout.lastcapture !== null) {
                html('<br><br><strong>Last capture roll:</strong> ');
                if (s.manout.lastcapture.success === true) {
                  show(s.manout.lastcapture.rolled, '$manout.lastcapture.rolled');
                  text(' rolled / ');
                  show(s.manout.lastcapture.stored, '$manout.lastcapture.stored');
                  text(' stored');
                } else {
                  text('No capture');
                }
                text(' ');
              }
              text(' ');
              if (s.manout.lastraid !== null) {
                html('<br><strong>Last raid:</strong> ');
                if (s.manout.lastraid.attacked !== true) {
                  text('No attack');
                } else if (s.manout.lastraid.won === true) {
                  text('Repelled (');
                  show(s.manout.lastraid.raidStrength, '$manout.lastraid.raidStrength');
                  text(' vs ');
                  show(s.manout.lastraid.defence.total, '$manout.lastraid.defence.total');
                  text(')');
                } else {
                  text('Defeat (');
                  show(s.manout.lastraid.raidStrength, '$manout.lastraid.raidStrength');
                  text(' vs ');
                  show(s.manout.lastraid.defence.total, '$manout.lastraid.defence.total');
                  text(')');
                  if (s.manout.lastraid.destroyed === true) {
                    text(' - OUTPOST DESTROYED');
                  }
                }
                text(' ');
              }
            });
          });
          html('<div class="pic raana-mh-shop-pic"> <img src="Mods/HouseWars/Man.out/Manhunter_outpost.png"> </div>');
        });
        el('div', { class: 'row' }, () => {
          el('div', { class: 'acts' }, () => {
            el('div', { class: 'alt1' }, () => {
              include('OptionsMain');
              text(' ');
              if (s.manout.capturesearch === 1) {
                link('Disable captive search', 'ManhunterOutpost', () => {
                  s.manout.capturesearch = 0;
                });
              } else {
                link('Enable captive search', 'ManhunterOutpost', () => {
                  s.manout.capturesearch = 1;
                });
              }
              html('<div class="tex9px"><br></div>');
              link('Dormitory', 'ManhunterDorm');
              text(' ');
              link('Defences', 'ManhunterWalls');
            });
            el('div', { class: 'alt2' }, () => {
              include('OptionsOther');
              text(' ');
              link('Leader room', 'ManhunterLeaderRoom');
              text(' ');
              link('Infirmary', 'ManhunterInfirmary');
              text(' ');
              link('Prison basement', 'ManhunterPrisons');
              text(' ');
              link('Leave outpost', 'Stokke');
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
