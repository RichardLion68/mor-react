// Finding and trapping the Spyder: what you know, how to prepare the counter-ambush, and the button that starts the fight.
// Rules and texts: src/story/lib/spy-spyder.ts. The fight itself is the travel-ambush combat (see RaanaTravelAmbushEn).
import { el, html, link, s } from '../../api';
import { PLANS, arc, chooseHuntPlan, motiveOf, startHuntCombat, trapStatus } from '../../lib/spy-spyder';

export const meta = { name: 'SpyderHunt', tags: ['gray', 'no-transition'] };

export default function p_SpyderHunt() {
  const a = arc();
  const plan = PLANS.find((p) => p.id === a?.plan);
  const trap = trapStatus(a);
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'row' }, () => {
        // left page: what you know
        el('div', { class: 'slavesides' }, () => {
          html('<div class="paddstory2"> <div class="headsign">THE SPYDER</div> </div><br>');
          el('div', { class: 'padd20left tex14px left', style: 'padding-right:20px' }, () => {
            if (!a || a.stage !== 'hunt') {
              html('<em>There is nothing to hunt yet.</em>');
              return;
            }
            html(
              `<strong>${a.first} ${a.last}</strong>, called the Spyder.<br><br>` +
                `${motiveOf(a).reveal(a)}<br><br>` +
                'She is not a fighter, but she is cleverer than anyone you have met, very beautiful, and will talk her way out of anything if you let her speak. ' +
                'She will not be where you expect her, so you must choose how to take her.<br><br>',
            );
            // the scene is told when the trap is actually sprung, not while it is being set up
            if (plan && trap.state === 'ready') html(`<em>${plan.scene}</em><br><br>`);
          });
        });
        // right page: the plan
        el('div', { class: 'slavesides' }, () => {
          html(
            `<div class="paddstory2"> <div class="headsign">${plan ? 'THE TRAP' : 'HOW WILL YOU TAKE HER?'}</div> </div><br>`,
          );
          el('div', { class: 'padd20left tex14px left' }, () => {
            if (s.spymsg) {
              html(`<div class="red"><strong>${s.spymsg}</strong></div><br>`);
              delete s.spymsg;
            }
            if (!a || a.stage !== 'hunt') return;
            if (plan) {
              html(`<strong>${plan.label}</strong><br><span class="tex12px"><em>${plan.note}</em></span><br><br>`);
              if (trap.state === 'waiting') {
                html(
                  `<strong>Your people are setting it up.</strong><br>The trap will be ready in ` +
                    `<strong>${trap.toReady} day${trap.toReady === 1 ? '' : 's'}</strong> at ${plan.place}.<br><br>` +
                    'You will be told when it is ready. Come back to this page, or use the entry in your journal or on the spy network, to spring it.<br><br>' +
                    '<span class="tex12px"><em>The plan is paid for and cannot be changed.</em></span>',
                );
              } else {
                html(
                  `The trap is ready at ${plan.place}.<br>` +
                    `<span class="${trap.left <= 1 ? 'red' : ''}"><strong>${trap.left} day${trap.left === 1 ? '' : 's'}</strong> left before she moves on.</span><br><br>`,
                );
                link('Spring the trap', 'CombatRoom', () => {
                  startHuntCombat();
                });
              }
              return;
            }
            for (const p of PLANS) {
              el('div', { class: 'padd10left', style: 'margin-bottom:12px' }, () => {
                link(p.label, 'SpyderHunt', () => {
                  s.spymsg = chooseHuntPlan(p.id);
                });
                html(`<br><span class="tex12px"><em>${p.note}</em></span>`);
                const why = p.available();
                if (why) html(`<br><span class="tex12px red">${why}</span>`);
              });
            }
          });
          el('div', { class: 'lowbottom ulsmall padd20left' }, () => {
            link('Return', 'SpyNetwork');
          });
        });
      });
    });
  });
}
