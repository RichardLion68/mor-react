// Migrated from Twine passage "NewInt" (tags: nobr).
import { action, el, hovertip, html, image, imageLink, include, popup, s, show, t, text } from '../../api';

export const meta = { name: 'NewInt', tags: ['nobr'] };

export default function p_NewInt() {
  el('div', { class: 'row' }, () => {
    el('div', { class: 'resholdersmall' }, () => {
      if (s.occult3 >= 100 && t.nospells === undefined) {
        text(' ');
        t.mind = true;
        text(' ');
        include('OccultSkill');
        text(' ');
        delete t.mind;
        text(' ');
        hovertip(
          () => {
            html('<center>- Mind Melt -</center> Effect: -');
            show(t.eff, '_eff');
            html(' WILL<br> Cost: -');
            show(t.cost, '_cost');
            text(' WILL');
          },
          () => {
            el('div', { class: 'resholdersmall lighthover' }, () => {
              imageLink(s.imgpath + 'Butt/slbutt45.png', 'Interact', () => {
                s.willpower -= t.eff;
                t.npc.willpower -= t.eff;
                s.masterwill -= t.cost;
                s.mindmelt = true;
              });
            });
          },
        );
        text(' ');
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + 'Butt/slbutt1b.png');
        });
      }
    });
    el('div', { class: 'resholdersmall' }, () => {
      if (s.occult6 >= 100 && t.nospells === undefined) {
        text(' ');
        t.aff = true;
        text(' ');
        include('OccultSkill');
        text(' ');
        delete t.aff;
        text(' ');
        hovertip(
          () => {
            html('<center>- Affinity  -</center> Effect: +');
            show(t.eff2, '_eff2');
            html(' Aff.<br> Cost: -');
            show(t.cost2, '_cost2');
            text(' WILL');
          },
          () => {
            el('div', { class: 'resholdersmall lighthover' }, () => {
              imageLink(s.imgpath + 'Butt/slbutt46.png', 'Interact', () => {
                s.masterlove += t.eff2;
                t.npc.masterlove += t.eff2;
                s.masterwill -= t.cost2;
                s.mindmelt = true;
              });
            });
          },
        );
        text(' ');
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + 'Butt/slbutt1b.png');
        });
      }
    });
    el('div', { class: 'resholdersmall' }, () => {
      el('div', { class: 'opac' }, () => {
        image(s.imgpath + 'Butt/slbutt1b.png');
      });
    });
    el('div', { class: 'resholdersmall' }, () => {
      if (t.npc !== undefined) {
        text(' ');
        hovertip(
          () => {
            text('Arousal (');
            show(t.npc.arousal, '_npc.arousal');
            text(')');
          },
          () => {
            text(' ');
            if (t.npc.arousal <= -5) {
              text('  ');
              image(s.imgpath + 'Butt/ar_neg.png');
              text('  ');
            } else if (t.npc.arousal <= 2) {
              text('   ');
              image(s.imgpath + 'Butt/ar_0.png');
              text('  ');
            } else if (t.npc.arousal <= 4) {
              text('   ');
              image(s.imgpath + 'Butt/ar_1.png');
              text('    ');
            } else if (t.npc.arousal <= 7) {
              text('   ');
              image(s.imgpath + 'Butt/ar_2.png');
              text('    ');
            } else if (t.npc.arousal <= 9) {
              text('   ');
              image(s.imgpath + 'Butt/ar_3.png');
              text('    ');
            } else if (t.npc.arousal <= 12) {
              text('   ');
              image(s.imgpath + 'Butt/ar_4.png');
              text('   ');
            } else {
              text('  ');
              image(s.imgpath + 'Butt/ar_5.png');
              text('  ');
            }
            text('  ');
          },
        );
        text('  ');
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + 'Butt/slbutt1b.png');
        });
      }
    });
    el('div', { class: 'resholdersmall' }, () => {
      if (t.npc !== undefined && t.sex === 0) {
        text(' ');
        hovertip(
          () => {
            el('center', {}, () => {
              text('Semen (');
              show(t.npc.seload, '_npc.seload');
              text('/10) ');
              if (t.npc.seload >= 1 && t.npc.lube === true) {
                html('<br>Pregnancy disabled <br>(totalube = on)!');
              }
            });
          },
          () => {
            text(' ');
            if (t.npc.seload <= 0) {
              text('  ');
              image(s.imgpath + 'Butt/womb2_0.png');
              text('  ');
            } else if (t.npc.seload <= 2) {
              text('   ');
              image(s.imgpath + 'Butt/womb2_1.png');
              text('  ');
            } else if (t.npc.seload <= 4) {
              text('   ');
              image(s.imgpath + 'Butt/womb2_2.png');
              text('    ');
            } else if (t.npc.seload <= 5) {
              text('   ');
              image(s.imgpath + 'Butt/womb2_3.png');
              text('    ');
            } else if (t.npc.seload <= 7) {
              text('   ');
              image(s.imgpath + 'Butt/womb2_4.png');
              text('    ');
            } else if (t.npc.seload <= 8) {
              text('   ');
              image(s.imgpath + 'Butt/womb2_5.png');
              text('   ');
            } else {
              text('  ');
              image(s.imgpath + 'Butt/womb2_6.png');
              text('  ');
            }
            text('  ');
          },
        );
        text('   ');
      } else {
        el('div', { class: 'opac' }, () => {
          image(s.imgpath + 'Butt/slbutt1b.png');
        });
      }
    });
    if (s.nathen === true) {
      el('div', { class: 'resholdersmall' }, () => {
        if (t.npc && t.npc.reports) {
          el('div', { class: 'lighthover' }, () => {
            hovertip('Report Progress', () => {
              text(' ');
              action(
                () => {
                  image(s.imgpath + 'Butt/manbuttmansmall.png');
                },
                () => {
                  text(' ');
                  s.report_npc = t.npc;
                  text(' ');
                  popup('ShowReport');
                  text(' ');
                },
              );
              text(' ');
            });
          });
        } else {
          el('div', { class: 'opac' }, () => {
            image(s.imgpath + 'Butt/manbuttmansmall.png');
          });
        }
      });
    }
  });
}
