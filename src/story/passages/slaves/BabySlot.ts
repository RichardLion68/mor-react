// Migrated from Twine passage "BabySlot" (tags: nobr).
import { el, hovertip, html, link, s, show, t, text } from '../../api';

export const meta = { name: 'BabySlot', tags: ['nobr'] };

export default function p_BabySlot() {
  el('div', { class: 'resholderbig2 ulsmall' }, () => {
    el('center', {}, () => {
      el('strong', {}, () => {
        text('- ');
        if (t.state === 1) {
          hovertip(
            () => {
              html('<center>- Inherited stats -</center><br>Beauty: ');
              show(t.beauty, '_beauty');
              html('. <br>Intelligence: ');
              show(t.smart, '_smart');
              html('.<br> Body: ');
              show(t.phys, '_phys');
              text('.');
            },
            () => {
              el('div', { class: 'uppernocut' }, () => {
                show(t.name, '_name');
              });
            },
          );
        } else {
          text('SLOT ');
          show(t.numerial, '_numerial');
        }
        text(' -');
      });
    });
    html('<div class="tex5px padd10side"><hr></div>');
    if (t.state === 1) {
      el('div', { class: 'padd30left' }, () => {
        html('<strong>Mother:</strong> ');
        show(t.mother, '_mother');
        html('<br><strong>Age:</strong> ');
        if (t.age >= 2980) {
          html('<div class="green">Ready!</div>');
        } else {
          show(t.age, '_age');
          text(' days');
        }
        html('<br><strong>Sex:</strong> ');
        if (t.sex === 1) {
          text('Male');
        } else {
          text('Female');
        }
      });
      if (t.name !== 'CHILD') {
        text(' ');
        if (t.age >= 2980) {
          if (t.okadd === true) {
            link('Process', 'CCCP', () => {
              s.addingchild = true;
              s.childslot = t.slotted;
              s.action1 = true;
              s.event = 4;
              s.action = 3;
              s.addch = t.slotcheck;
            });
          } else {
            html('<p class="ulsmallused">House full!</p>');
          }
        } else {
          html('<p class="ulsmallused">Process</p>');
        }
        text(' ');
      }
      text(' ');
      if (t.name === 'CHILD') {
        link('Name child', 'Nursery2', () => {
          s.namechild = t.slotted;
        });
      } else {
      }
      text(' ');
    } else {
      html('<div class="opac center"> <br> UNOCCUPIED </div>');
    }
  });
}
