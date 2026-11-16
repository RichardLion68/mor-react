// Info popup for the "Spy chief" title (opened from the Titles menu, like the Quartermaster's). Text is yours to edit.
import { el, html, s, t, text } from '../../api';
import { REQUIREMENTS, TIERS, UPGRADES, spyRating, unmetRequirements } from '../../lib/spy';

export const meta = { name: 'SpyTexts', tags: [] };

function body() {
  const npc = t.npc; // the household member whose Titles menu opened this popup
  html('<h3><center><strong>- SPY CHIEF –</strong></center></h3><hr>');
  el('div', { class: 'row' }, () => {
    el('div', { class: 'questright padd70left future tex18px' }, () => {
      html('<strong>Daily cost:</strong> $25 per working spy<br><strong>Hours:</strong> Special<br>');
    });
    el('div', { class: 'questleft future tex18px' }, () => {
      html(
        '<strong>Age:</strong> Any<br><strong>Status:</strong> Any<br><strong>Risks:</strong> <div class="red">Agents can be caught</div>',
      );
    });
  });
  html(
    '<br><strong>The Spy Chief</strong> runs your network of informants. Spies are put to work on targets (taverns, the Docks, the Market, the Academy, ' +
      'the Palace, the factions...) from <strong>Household Overview &gt; spy network</strong>. A stronger chief commands more spies, adds a bonus to ' +
      'every information roll, and is harder to expose. Only one person can hold this title.<br><br>',
  );

  html('<strong>REQUIREMENTS</strong><br>');
  el('ul', {}, () => {
    for (const r of REQUIREMENTS) {
      const have = npc ? npc[r.key] : undefined;
      const ok = have === undefined ? undefined : have >= r.min;
      html(
        `<li>${r.label} ${r.min}+` +
          (have === undefined ? '' : ` &nbsp;(<span class="${ok ? 'green' : 'red'}">${have}</span>)`) +
          '</li>',
      );
    }
  });
  if (npc) {
    const unmet = unmetRequirements(npc);
    html(
      `<strong>Spy rating:</strong> ${spyRating(npc)} &nbsp;(${unmet.length ? '<span class="red">does not qualify</span>' : '<span class="green">qualifies</span>'})<br><br>`,
    );
  }

  html('<strong>NETWORK TIERS</strong> (from the Spy rating)<br>');
  el('ul', {}, () => {
    for (const tier of TIERS)
      html(
        `<li><strong>${tier.name}</strong> (${tier.min}+): ${tier.spies} spies, +${tier.bonus} to every information roll</li>`,
      );
  });
  html(
    '<em>Rating</em> is mostly Intelligence and Perception, then Charisma, Administration/Academics and Discipline (+5 for a stealth trait).<br><br>',
  );

  html('<strong>UPGRADES</strong> (one-time cost, from the spy network screen)<br>');
  el('ul', {}, () => {
    for (const u of Object.values(UPGRADES))
      html(`<li><strong>${u.label}</strong> (up to ${u.max} levels): ${u.effect}</li>`);
  });

  html('<strong>RISKS</strong><br>');
  el('ul', {}, () => {
    html(
      '<li>Each working spy has a small daily chance of being caught; a stronger chief and safehouses lower it. A caught spy is replaced after a few days for a small fee.</li>' +
        '<li>If the chief is removed, injured or restrained, the network goes dark: no spies work and no wages are paid, and your surveillance slowly fades.</li>',
    );
  });
  text(' ');
  if (s.spychief) html('<br><em>A Spy Chief is currently appointed.</em>');
}

// `wrapper2` is the parchment-style container every other title info popup (Quartermaster, Nanny, ...) is rendered in;
// without it the text lands on the dialog's dark background.
export default function p_SpyTexts() {
  el('div', { id: 'wrapper2' }, body);
}
