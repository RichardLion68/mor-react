// The Spy Network screen: status, upgrades, spy assignment per target, recent reports.
// Reached from Household Overview (EcoList) > "spy network". Rules and numbers: src/story/lib/spy-core.ts, state handling: src/story/lib/spy.ts.
import { el, html, hovertip, imageLink, link, s, setup, text } from '../../api';
import {
  INTEL_MAX,
  qualityLabel,
  RECOVERY_DAYS,
  TARGETS,
  UPGRADES,
  assign,
  buyUpgrade,
  intelRollCore,
  net,
  ownsTavern,
  statBonus,
  status,
  targetBlocked,
  upgradeCost,
  type Target,
  type UpgradeKey,
} from '../../lib/spy';
import { arc as spyderArc, trapStatus } from '../../lib/spy-spyder';
import { spyThumb } from '../../lib/spy-art';
import { TYPE_LABEL, clearUnread, daysLeftOf, findOp, openOps, type FeedEntry } from '../../lib/spy-reports';

export const meta = { name: 'SpyNetwork', tags: ['gray', 'no-transition'] };

const money = (n: number) => '$' + setup.formatNumber(n);

const TYPE_STYLE: Record<string, string> = {
  warning: 'color:#9a1b1b',
  tip: 'color:#2f6b2f',
  operation: 'color:#8a5a00',
  leverage: 'color:#5b3a8a',
  rumour: 'opacity:.75',
  note: 'opacity:.75',
};

export function feedLine(e: FeedEntry) {
  const line =
    `<span style="${TYPE_STYLE[e.type]};font-weight:bold">[${TYPE_LABEL[e.type]}]</span> ` +
    `${e.day ? 'Day ' + e.day + ': ' : ''}${e.text}`;
  // a small picture of the place sits beside the report (full size in a hover tip); the same picture as the report's page
  el('div', { class: 'padd10left tex12px', style: 'margin-bottom:6px;display:flex;align-items:flex-start' }, () => {
    spyThumb(e.target, e.opId ?? e.id);
    el('div', { style: 'flex:1' }, () => {
      html(line);
      // a warning that is still open can be dealt with from here
      const op = e.opId ? findOp(e.opId) : undefined;
      if (op) {
        html(' ');
        link('Handle it', 'SpyOp', () => {
          net().view = op.id;
        });
      }
    });
  });
}

export default function p_SpyNetwork() {
  const st = status();
  const n = net();
  clearUnread();

  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        // ------------------------------------------------------------ left: status and upgrades
        el('div', { class: 'slavesides' }, () => {
          html('<div class="paddstory2"> <div class="headsign">SPY NETWORK</div> </div><br>');
          el('div', { class: 'padd20left tex14px left' }, () => {
            if (s.spymsg) {
              html(`<div class="red"><strong>${s.spymsg}</strong></div><br>`);
              delete s.spymsg;
            }
            if (st.chief) {
              html(
                `<strong>Spy Chief:</strong> ${st.chief.girlname}<br>` +
                  `<strong>Spy rating:</strong> ${st.rating} (${st.tier.name})<br>`,
              );
            } else {
              html(
                '<strong>Spy Chief:</strong> <span class="red">none</span><br>' +
                  '<em>Appoint a household member in their Titles menu (open any household member, then Titles, then "spy chief"). ' +
                  'Intelligence, Administration, Charisma, Discipline, Willpower and Affection all matter.</em><br>',
              );
            }
            if (!st.active) html(`<div class="red">The network is dark. ${st.reason ?? ''}</div>`);
            html(
              `<strong>Spies working:</strong> ${st.assigned} of ${st.cap}` +
                (n.burned > 0
                  ? ` <span class="red">(${n.burned} lost, replaced every ${RECOVERY_DAYS} days)</span>`
                  : '') +
                '<br>' +
                `<strong>Bonus to every information roll:</strong> +${st.infoBonus}<br>` +
                `<strong>Daily exposure per spy:</strong> ${st.exposure.toFixed(1)}%<br>` +
                (n.pressure
                  ? `<strong>Rival pressure:</strong> <span class="red">${n.pressure}/10</span> (makes agents easier to catch)<br>`
                  : '') +
                `<strong>Wages:</strong> ${money(st.wagesPerDay)}/day (${money(st.wage)} per working spy)<br>` +
                `<strong>Your cash:</strong> ${money(s.cash ?? 0)}<br>` +
                `<strong>Spent on the network so far:</strong> ${money(n.spent)} &nbsp; <strong>Agents caught:</strong> ${n.caught}<br><br>`,
            );

            html('<div class="signvendor">upgrades</div>');
            for (const key of Object.keys(UPGRADES) as UpgradeKey[]) {
              const u = UPGRADES[key];
              const cost = upgradeCost(key, n[key]);
              el('div', { class: 'padd10left' }, () => {
                html(`<br><strong>${u.label}</strong> (level ${n[key]}/${u.max}): ${u.effect}<br>`);
                if (cost === null) html('<span class="green">fully upgraded</span>');
                else
                  link(`upgrade for ${money(cost)}`, 'SpyNetwork', () => {
                    s.spymsg = buyUpgrade(key);
                  });
              });
            }
            html('<br>');
          });
          el('div', { class: 'lowbottom ulsmall padd20left' }, () => {
            link('Return', 'EcoList', () => {
              s.action = 0;
              s.ecomenu = 2;
            });
          });
        });

        // ------------------------------------------------------------ right: targets and reports
        el('div', { class: 'slavesides' }, () => {
          // three pages on the right: Targets, Faction Agents, Recent Reports (arrows at the top step between them)
          const TABS = ['targets', 'factions', 'reports'] as const;
          const TAB_TITLE = { targets: 'TARGETS', factions: 'FACTION AGENTS', reports: 'RECENT REPORTS' };
          const tab: (typeof TABS)[number] = TABS.includes(s.spytab) ? s.spytab : 'targets';
          const at = TABS.indexOf(tab);
          // The game's own paging header (as in the crafting station): arrow image links either side of the page name.
          // Targets has only a right arrow, Faction Agents both, Recent Reports only a left arrow.
          const arrow = (dir: -1 | 1) => {
            const target = TABS[at + dir];
            if (!target) return; // no page that way: leave the space empty
            el('div', { class: 'lighthover' }, () => {
              imageLink(s.imgpath + (dir < 0 ? 'Butt/carrowleft.png' : 'Butt/carrowright.png'), 'SpyNetwork', () => {
                s.spytab = target;
              });
            });
          };
          // the same header as the NPC Menu pages (SMenu2): arrow, ribbon with the page name, arrow
          el('center', {}, () => {
            el('div', { class: 'storytop' }, () => {
              el('div', { class: 'row padd20left' }, () => {
                html('<div class="resholder"></div>');
                el('div', { class: 'resholder right' }, () => {
                  html('<div class="tex5px"><br></div>');
                  arrow(-1);
                });
                el('div', { class: 'mediumsign' }, () => html(TAB_TITLE[tab]));
                el('div', { class: 'resholder left' }, () => {
                  html('<div class="tex5px"><br></div>');
                  arrow(1);
                });
                html('<div class="resholder"></div>');
              });
            });
          });
          html('<br><br><br>');

          el(
            'div',
            {
              class: 'padd20left tex14px left',
              style: 'max-height:calc(100vh - 150px);overflow-y:auto;padding-right:12px',
            },
            () => {
              const row = (tg: Target, compact: boolean) => {
                const blocked = targetBlocked(tg);
                const spies = n.assign[tg.id] ?? 0;
                const intel = Math.round(n.intel[tg.id] ?? 0);
                el('div', { class: 'padd10left' }, () => {
                  if (compact) html(`<strong>${tg.label}</strong> &nbsp; `);
                  else html(`<strong>${tg.label}</strong> &nbsp; <span class="tex12px">${tg.blurb}</span><br>`);
                  if (blocked) {
                    html(`<span class="red">${compact ? 'not active' : blocked}</span><br>${compact ? '' : '<br>'}`);
                    return;
                  }
                  if (!compact) text('Spies: ');
                  if (spies > 0)
                    link('[-]', 'SpyNetwork', () => {
                      s.spymsg = assign(tg.id, -1);
                    });
                  else html('[-]');
                  html(` <strong>${spies}</strong> `);
                  link('[+]', 'SpyNetwork', () => {
                    s.spymsg = assign(tg.id, 1);
                  });
                  const typical = intelRollCore({
                    rng: () => 0.5,
                    infoBonus: st.infoBonus,
                    spies: st.active ? spies : 0,
                    statBonus: st.chief ? statBonus(tg, st.chief) : 0,
                    intel,
                    extra: tg.id === 'tavern_own' ? 5 : tg.id === 'tavern_other' && ownsTavern() ? 3 : 0,
                  });
                  const surveillanceTip = () =>
                    html(
                      `<center>Surveillance builds up daily while spies work here,<br>and adds +${Math.floor(intel / 10)} to information rolls.` +
                        (compact ? `<br>Typical result: ${qualityLabel(typical.quality)}` : '') +
                        '</center>',
                    );
                  if (compact) {
                    // one short line per faction: the typical result is in the hover tip
                    html(' &nbsp; ');
                    hovertip(surveillanceTip, () => html(`${intel}/${INTEL_MAX}`));
                    html('<br>');
                  } else {
                    html(' &nbsp; Surveillance: ');
                    hovertip(surveillanceTip, () => html(`${intel}/${INTEL_MAX}`));
                    html(` &nbsp; Typical result: <strong>${qualityLabel(typical.quality)}</strong><br><br>`);
                  }
                });
              };
              const ops = openOps();
              const sa = spyderArc();
              const hunt = sa?.stage === 'hunt';
              const waiting = sa?.stage === 'captured' && sa.kept && (s.npc as any)?.av57?.state < 1;
              if (tab === 'targets' && (ops.length || hunt || waiting)) {
                html('<div class="signvendor">needs attention</div><br>');
                if (waiting) {
                  el('div', { class: 'padd10left tex12px', style: 'margin-bottom:8px' }, () => {
                    html(
                      `<strong>${sa?.first} ${sa?.last}</strong> &nbsp;<em>is waiting to join your household</em><br>`,
                    );
                    link('Bring her in', 'RoamAdd', () => {
                      s.c_npc = 'av57';
                    });
                  });
                }
                if (hunt) {
                  el('div', { class: 'padd10left tex12px', style: 'margin-bottom:8px' }, () => {
                    const trap = trapStatus(sa);
                    const what =
                      trap.state === 'waiting'
                        ? `trap ready in ${trap.toReady} day${trap.toReady === 1 ? '' : 's'}`
                        : trap.state === 'ready'
                          ? `trap ready, ${trap.left} day${trap.left === 1 ? '' : 's'} left`
                          : 'your spies have found her';
                    html(
                      `<span style="color:#8a5a00;font-weight:bold">[operation]</span> <strong>The Spyder</strong> &nbsp;<em>${what}</em><br>`,
                    );
                    link(
                      trap.state === 'ready'
                        ? 'Go to the ambush'
                        : trap.state === 'waiting'
                          ? 'See the trap'
                          : 'Plan the counter-ambush',
                      'SpyderHunt',
                    );
                  });
                }
                for (const op of ops) {
                  el('div', { class: 'padd10left tex12px', style: 'margin-bottom:8px' }, () => {
                    html(
                      `<span style="${TYPE_STYLE[op.type]};font-weight:bold">[${op.type}]</span> <strong>${op.title}</strong> ` +
                        `&nbsp;<em>${daysLeftOf(op)} day${daysLeftOf(op) === 1 ? '' : 's'} left</em><br>`,
                    );
                    link('Open', 'SpyOp', () => {
                      n.view = op.id;
                    });
                  });
                }
                html('<br>');
              }
              if (tab === 'targets') {
                for (const tg of TARGETS) if (!tg.faction) row(tg, false);
              }

              // One row per faction: pick which powers to watch.
              if (tab === 'factions') {
                html(
                  '<div class="tex12px padd10left"><em>Put spies inside the faction you want to watch. Each faction is its own target.</em></div><br>',
                );
                el('div', { class: 'tex12px' }, () => {
                  for (const tg of TARGETS) if (tg.faction) row(tg, true);
                });
                html('<br>');
              }

              if (tab === 'reports') {
                if (!n.feed.length) html('<em>Nothing yet. Put spies to work and check back after a few days.</em>');
                for (const e of n.feed) feedLine(e);
              }
            },
          );
        });
      });
    });
  });
}
