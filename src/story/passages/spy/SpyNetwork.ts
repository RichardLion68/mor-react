// The Spy Network screen: status, upgrades, spy assignment per target, recent reports.
// Reached from Household Overview (EcoList) > "spy network". Rules and numbers: src/story/lib/spy-core.ts, state handling: src/story/lib/spy.ts.
import { el, html, hovertip, link, s, setup, text } from '../../api';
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

export const meta = { name: 'SpyNetwork', tags: ['gray', 'no-transition'] };

const money = (n: number) => '$' + setup.formatNumber(n);

export default function p_SpyNetwork() {
  const st = status();
  const n = net();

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
            });
          });
        });

        // ------------------------------------------------------------ right: targets and reports
        el('div', { class: 'slavesides' }, () => {
          html('<div class="paddstory2"> <div class="headsign">TARGETS</div> </div><br>');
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
              for (const tg of TARGETS) if (!tg.faction) row(tg, false);

              // One row per faction: pick which powers to watch.
              html('<div class="signvendor">faction agents</div>');
              html(
                '<div class="tex12px padd10left"><em>Put spies inside the faction you want to watch. Each faction is its own target.</em></div><br>',
              );
              // (the whole targets column scrolls inside the frame, see above)
              el('div', { class: 'tex12px' }, () => {
                for (const tg of TARGETS) if (tg.faction) row(tg, true);
              });
              html('<br>');

              html('<div class="signvendor">recent reports</div><br>');
              if (!n.reports.length) html('<em>Nothing yet. Put spies to work and check back after a few days.</em>');
              for (const r of n.reports.slice(0, 10)) html(`<div class="padd10left tex12px">${r}</div>`);
            },
          );
        });
      });
    });
  });
}
