// After the counter-ambush (the destination of the combat when you win): the Spyder is yours. Choose her fate.
import { el, html, include, link, s } from '../../api';
import { applyEffects } from '../../lib/spy-effects';
import { net } from '../../lib/spy';
import { arc, fates, motiveOf, resolveFate, spyderBeaten } from '../../lib/spy-spyder';

export const meta = { name: 'SpyderOutcome', tags: ['gray'] };

export default function p_SpyderOutcome() {
  const a = arc();
  el('div', { id: 'borderwrapeco' }, () => {
    el('div', { id: 'wrapper' }, () => {
      el('div', { class: 'padd20left tex14px left', style: 'max-width:640px;padding-right:20px' }, () => {
        html('<br><div class="headsign">THE SPYDER</div><br><br>');
        if (!a) {
          html('There is nothing here.<br><br>');
          link('Continue', 'SpyNetwork');
          return;
        }
        if (a.stage === 'captured') {
          // result of the choice just made
          html(`${s.spymsg ?? 'It is done.'}<br><br>`);
          delete s.spymsg;
          link('Continue', 'SpyNetwork', () => {
            s.action = 0;
          });
          return;
        }
        if (a.stage !== 'hunt' || !a.hunting || !spyderBeaten()) {
          html('The trap is not sprung, or she got away.<br><br>');
          link('Continue', 'SpyNetwork');
          return;
        }
        include('Spyder'); // defines her as a household-ready character (npcs/Spyder.ts); nothing is added until you choose to keep her
        html(
          `The last of her bodyguards falls and the street goes quiet. ${a.first} ${a.last} does not run. She straightens her coat, looks at you ` +
            `with something very like appreciation, and says: "Well. That was rather good. I did not think you had it in you."<br><br>` +
            `You have the Spyder. ${motiveOf(a).label.charAt(0).toUpperCase() + motiveOf(a).label.slice(1)}: what do you do with her?<br><br>`,
        );
        for (const f of fates(a)) {
          el('div', { class: 'padd10left', style: 'margin-bottom:12px' }, () => {
            if (f.keep) {
              link(f.label, 'RoamAdd', () => {
                const r = resolveFate(a, f, (e) => applyEffects(e, net()));
                s.spymsg = r.text;
                s.c_npc = 'av57';
              });
            } else {
              link(f.label, 'SpyderOutcome', () => {
                const r = resolveFate(a, f, (e) => applyEffects(e, net()));
                s.spymsg = r.text;
              });
            }
            html(`<br><span class="tex12px"><em>${f.note}</em></span>`);
          });
        }
      });
    });
  });
}
