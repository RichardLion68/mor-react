// Migrated from Twine passage "ntraitlook" (tags: nobr).
import { action, el, html, link, popup, s, show, t, text } from '../../api';

export const meta = { name: 'ntraitlook', tags: ['nobr'] };

export default function p_ntraitlook() {
  el('div', { class: 'ntraitholder' }, () => {
    if (t.traitid.state === 0) {
      el('div', { class: 'ntrait' }, () => {
        el('center', {}, () => {
          el('div', { class: 'uppernocut tex13px' }, () => {
            el('strong', {}, () => {
              show(t.traitname, '_traitname');
              text(' (');
              if (t.points >= 1) {
                text('+');
                show(t.points, '_points');
                t.cost = 0;
              } else {
                show(t.cost, '_cost');
              }
              text(')');
            });
          });
          html('<div class="tex8px"><hr></div><div class="tex3px"><br></div>');
          el('div', { class: 'ulsmall scale80' }, () => {
            action('info', () => {
              text(' ');
              s.tutorial = 243;
              t.read = t.traitid;
              text('      ');
              popup('QuestTexts');
              text(' ');
            });
          });
          if (s.blacksmith < t.artisan) {
            el('p', { class: 'ulsmallused' }, () => {
              text('Artisan (');
              show(t.artisan, '_artisan');
              text('+)');
            });
          } else if (s.ranged < t.ranged) {
            el('p', { class: 'ulsmallused' }, () => {
              text('Ranged (');
              show(t.ranged, '_ranged');
              text('+)');
            });
          } else if (s.melee < t.melee) {
            el('p', { class: 'ulsmallused' }, () => {
              text('Melee (');
              show(t.melee, '_melee');
              text('+)');
            });
          } else if (s.tech < t.tech) {
            el('p', { class: 'ulsmallused' }, () => {
              text('Science (');
              show(t.tech, '_tech');
              text('+)');
            });
          } else if (s.survival < t.survival) {
            el('p', { class: 'ulsmallused' }, () => {
              text('Survival (');
              show(t.survival, '_survival');
              text('+)');
            });
          } else if (s.masterbeauty < t.beauty) {
            el('p', { class: 'ulsmallused' }, () => {
              text('beauty (');
              show(t.beauty, '_beauty');
              text('+)');
            });
          } else if (s.masterint < t.masterint) {
            el('p', { class: 'ulsmallused' }, () => {
              text('INT (');
              show(t.masterint, '_masterint');
              text('+)');
            });
          } else if (s.invhold < t.enh || t.enhanced === undefined) {
            html('<p class="ulsmallused">MoR Enhanced!</p>');
          } else if (s.masterstamina < t.masterstamina) {
            el('p', { class: 'ulsmallused' }, () => {
              text('Stamina (');
              show(t.masterstamina, '_masterstamina');
              text('+)');
            });
          } else if (t.soon === true) {
            html('<p class="ulsmallused">Coming soon!</p>');
          } else if (s.mctraitgod >= 99 && t.trait === 50) {
            html('<p class="ulsmallused">Unavailable</p>');
          } else if (s.mctraitmountain >= 99 && t.trait === 29) {
            html('<p class="ulsmallused">Unavailable</p>');
          } else if (s.mctraitwb >= 99 && t.trait === 42) {
            html('<p class="ulsmallused">Unavailable</p>');
          } else if (s.mctraitviking >= 99 && t.trait === 49) {
            html('<p class="ulsmallused">Unavailable</p>');
          } else if (s.mctraitpin >= 99 && t.trait === 60) {
            html('<p class="ulsmallused">Unavailable</p>');
          } else if (s.mctraitlaw >= 99 && t.trait === 47) {
            html('<p class="ulsmallused">Unavailable</p>');
          } else if (t.trait === 52 && (s.masterbeauty >= 31 || s.traits.t1.state >= 1)) {
            html('<p class="ulsmallused">Beauty &lt;30</p>');
          } else if (t.trait === 1 && s.traits.t52.state >= 1) {
            html('<p class="ulsmallused">you\'re ugly</p>');
          } else {
            text(' ');
            if (t.points >= 1) {
              el('div', { class: 'ulsmall' }, () => {
                link('Select', 'Ntrait', () => {
                  s.crepoints += t.points;
                  t.traitid.state = 1;
                });
              });
            } else {
              text(' ');
              if (s.crepoints >= t.cost) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Select', 'Ntrait', () => {
                    s.crepoints -= t.cost;
                    t.traitid.state = 1;
                  });
                });
              } else {
                html('<p class="ulsmallused">No points!</p>');
              }
              text(' ');
            }
            text(' ');
          }
        });
      });
    } else {
      el('div', { class: 'ntrait2' }, () => {
        el('center', {}, () => {
          el('div', { class: 'uppernocut tex13px' }, () => {
            el('strong', {}, () => {
              show(t.traitname, '_traitname');
              text(' (');
              if (t.points >= 1) {
                text('+');
                show(t.points, '_points');
                t.cost = 0;
              } else {
                show(t.cost, '_cost');
              }
              text(')');
            });
          });
          html('<div class="tex8px"><hr></div><div class="tex3px"><br></div>');
          el('div', { class: 'ulsmall scale80' }, () => {
            action('info', () => {
              text(' ');
              s.tutorial = 243;
              t.read = t.traitid;
              text('      ');
              popup('QuestTexts');
              text(' ');
            });
          });
          if (t.points >= 1) {
            text(' ');
            if (s.crepoints >= t.points) {
              el('div', { class: 'ulsmall' }, () => {
                link('remove', 'Ntrait', () => {
                  s.crepoints -= t.points;
                  t.traitid.state = 0;
                });
              });
            } else {
              html('<p class="ulsmallused">No points!</p>');
            }
            text(' ');
          } else {
            el('div', { class: 'ulsmall' }, () => {
              link('remove', 'Ntrait', () => {
                s.crepoints += t.cost;
                t.traitid.state = 0;
              });
            });
          }
        });
      });
    }
  });
}
