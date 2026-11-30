// Migrated from Twine passage "CheckAm" (tags: nobr).
import { el, html, print, s, setup, show, t, text } from '../../api';

export const meta = { name: 'CheckAm', tags: ['nobr'] };

export default function p_CheckAm() {
  if (t.mcw === 'crossbow') {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig0h' }, () => {
        el('strong', {}, () => {
          text('YOU (Slot ');
          show(t.slot, '_slot');
          text(': Crossbow):');
        });
      });
      el('div', { class: 'resholder0h left' }, () => {
        if (s.bolts <= 9) {
          el('div', { class: 'red' }, () => {
            show(s.bolts, '$bolts');
            text(' (low)!');
          });
        } else {
          print(setup.formatNumber(s.bolts));
          text('.');
        }
      });
    });
    html('<br>');
  }
  text(' ');
  if (t.mcw === 'prifle') {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig0h' }, () => {
        el('strong', {}, () => {
          text('YOU (Slot ');
          show(t.slot, '_slot');
          text(': 9mm Pipe gun):');
        });
      });
      el('div', { class: 'resholder0h left' }, () => {
        if (s.a9mm <= 9) {
          el('div', { class: 'red' }, () => {
            show(s.a9mm, '$a9mm');
            text(' (low)!');
          });
        } else {
          print(setup.formatNumber(s.a9mm));
          text('.');
        }
      });
    });
    html('<br>');
  }
  text(' ');
  if (t.mcw === 'shotgun') {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig0h' }, () => {
        el('strong', {}, () => {
          text('YOU (Slot ');
          show(t.slot, '_slot');
          text(': 12g Shotgun):');
        });
      });
      el('div', { class: 'resholder0h left' }, () => {
        if (s.a12g <= 9) {
          el('div', { class: 'red' }, () => {
            show(s.a12g, '$a12g');
            text(' (low)!');
          });
        } else {
          print(setup.formatNumber(s.a12g));
          text('.');
        }
      });
    });
    html('<br>');
  }
  text(' ');
  if (t.mcw === 'pistol') {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig0h' }, () => {
        el('strong', {}, () => {
          text('YOU (Slot ');
          show(t.slot, '_slot');
          text(': 9mm Pistol):');
        });
      });
      el('div', { class: 'resholder0h left' }, () => {
        if (s.a9mm <= 9) {
          el('div', { class: 'red' }, () => {
            show(s.a9mm, '$a9mm');
            text(' (low)!');
          });
        } else {
          print(setup.formatNumber(s.a9mm));
          text('.');
        }
      });
    });
    html('<br>');
  }
  text(' ');
  if (t.mcw === 'rifle') {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig0h' }, () => {
        el('strong', {}, () => {
          text('YOU (Slot ');
          show(t.slot, '_slot');
          text(': 30-06 Rifle):');
        });
      });
      el('div', { class: 'resholder0h left' }, () => {
        if (s.a306 <= 9) {
          el('div', { class: 'red' }, () => {
            show(s.a306, '$a306');
            text(' (low)!');
          });
        } else {
          print(setup.formatNumber(s.a306));
          text('.');
        }
      });
    });
    html('<br>');
  }
  text(' ');
  if (t.mcw === 'automaticrifle') {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig0h' }, () => {
        el('strong', {}, () => {
          text('YOU (Slot ');
          show(t.slot, '_slot');
          text(': 7.62 Auto Rifle):');
        });
      });
      el('div', { class: 'resholder0h left' }, () => {
        if (s.a556 <= 9) {
          el('div', { class: 'red' }, () => {
            show(s.a556, '$a556');
            text(' (low)!');
          });
        } else {
          print(setup.formatNumber(s.a556));
          text('.');
        }
      });
    });
    html('<br>');
  }
  text(' ');
  if (t.mcw === 'r55') {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig0h' }, () => {
        el('strong', {}, () => {
          text('YOU (Slot ');
          show(t.slot, '_slot');
          text(': .50 Cal R55):');
        });
      });
      el('div', { class: 'resholder0h left' }, () => {
        if (s.a50 <= 9) {
          el('div', { class: 'red' }, () => {
            show(s.a50, '$a50');
            text(' (low)!');
          });
        } else {
          print(setup.formatNumber(s.a50));
          text('.');
        }
      });
    });
    html('<br>');
  }
  text(' ');
  if (t.mcw === 'rifle50') {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig0h' }, () => {
        el('strong', {}, () => {
          text('YOU (Slot ');
          show(t.slot, '_slot');
          text(': .50 Cal Rifle):');
        });
      });
      el('div', { class: 'resholder0h left' }, () => {
        if (s.a50 <= 9) {
          el('div', { class: 'red' }, () => {
            show(s.a50, '$a50');
            text(' (low)!');
          });
        } else {
          print(setup.formatNumber(s.a50));
          text('.');
        }
      });
    });
    html('<br>');
  }
  text(' ');
  if (t.mcw === 'gl') {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig0h' }, () => {
        el('strong', {}, () => {
          text('YOU (Slot ');
          show(t.slot, '_slot');
          text(': Grenade rifle):');
        });
      });
      el('div', { class: 'resholder0h left' }, () => {
        if (s.agl <= 9) {
          el('div', { class: 'red' }, () => {
            show(s.agl, '$agl');
            text(' (low)!');
          });
        } else {
          print(setup.formatNumber(s.agl));
          text('.');
        }
      });
    });
    html('<br>');
  }
  text(' ');
  if (t.mcw === 'coil') {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig0h' }, () => {
        el('strong', {}, () => {
          text('YOU (Slot ');
          show(t.slot, '_slot');
          text(': MAG Coilgun):');
        });
      });
      el('div', { class: 'resholder0h left' }, () => {
        if (s.acoil <= 9) {
          el('div', { class: 'red' }, () => {
            show(s.acoil, '$acoil');
            text(' (low)!');
          });
        } else {
          print(setup.formatNumber(s.acoil));
          text('.');
        }
      });
    });
    html('<br>');
  }
  text(' ');
  if (t.mcw === 'plasma') {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig0h' }, () => {
        el('strong', {}, () => {
          text('YOU (Slot ');
          show(t.slot, '_slot');
          text(': E-Cell Plasma Rifle):');
        });
      });
      el('div', { class: 'resholder0h left' }, () => {
        if (s.aenergy <= 9) {
          el('div', { class: 'red' }, () => {
            show(s.aenergy, '$aenergy');
            text(' (low)!');
          });
        } else {
          print(setup.formatNumber(s.aenergy));
          text('.');
        }
      });
    });
    html('<br>');
  }
  text(' ');
  if (t.mcw === 'cybercannon') {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig0h' }, () => {
        el('strong', {}, () => {
          text('YOU (Slot ');
          show(t.slot, '_slot');
          text(': WEGA cannon):');
        });
      });
      el('div', { class: 'resholder0h left' }, () => {
        if (s.awega <= 9) {
          el('div', { class: 'red' }, () => {
            show(s.awega, '$awega');
            text(' (low)!');
          });
        } else {
          print(setup.formatNumber(s.awega));
          text('.');
        }
      });
    });
    html('<br>');
  }
}
