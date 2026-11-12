// Migrated from Twine passage "Attri" (tags: nobr).
import { action, el, html, link, popup, s, show, t, text } from '../../api';

export const meta = { name: 'Attri', tags: ['nobr'] };

export default function p_Attri() {
  el('div', { class: 'row padd80right padd80left' }, () => {
    t.sh = '+5';
    el('div', { class: 'ntraitholder ntrait' }, () => {
      html('<strong>- STRENGTH -</strong><div class="tex8px"><hr></div><div class="tex2px"><br></div>');
      el('div', { class: 'tex18px' }, () => {
        show(s.masterstrength, '$masterstrength');
      });
      html('<div class="tex2px"><br></div>');
      el('div', { class: 'row ulexsmall' }, () => {
        if (s.masterstrength_at >= 1) {
          link('-5', 'Ntrait', () => {
            s.masterstrength_at -= 5;
            s.crepoints += 5;
          });
        } else {
          html('<p class="ulexsmallused">-5</p>');
        }
        text(' ');
        if (
          s.masterstrength_at >= 0 &&
          s.masterstrength_at <= t.atricap &&
          s.crepoints >= 5 &&
          s.masterstrength <= t.atricap2
        ) {
          link(
            () => show(t.sh, '_sh'),
            'Ntrait',
            () => {
              s.masterstrength_at += 5;
              s.crepoints -= 5;
            },
          );
        } else {
          html('<p class="ulexsmallused">+5</p>');
        }
      });
    });
    el('div', { class: 'ntraitholder ntrait' }, () => {
      html('<strong>- DEXTERITY -</strong><div class="tex8px"><hr></div><div class="tex2px"><br></div>');
      el('div', { class: 'tex18px' }, () => {
        show(s.masterdex, '$masterdex');
      });
      html('<div class="tex2px"><br></div>');
      el('div', { class: 'row ulexsmall' }, () => {
        if (s.masterdex_at >= 1) {
          link('-5', 'Ntrait', () => {
            s.masterdex_at -= 5;
            s.crepoints += 5;
          });
        } else {
          html('<p class="ulexsmallused">-5</p>');
        }
        text(' ');
        if (s.masterdex_at >= 0 && s.masterdex_at <= t.atricapdex && s.crepoints >= 5 && s.masterdex <= t.atricap2dex) {
          link(
            () => show(t.sh, '_sh'),
            'Ntrait',
            () => {
              s.masterdex_at += 5;
              s.crepoints -= 5;
            },
          );
        } else {
          html('<p class="ulexsmallused">+5</p>');
        }
      });
    });
    if (s.mctraitbrain >= 100) {
      t.intcap = 55;
    } else {
      t.intcap = 30;
    }
    el('div', { class: 'ntraitholder ntrait' }, () => {
      html('<strong>- INTELLIGENCE -</strong><div class="tex8px"><hr></div><div class="tex2px"><br></div>');
      el('div', { class: 'tex18px' }, () => {
        show(s.masterint, '$masterint');
      });
      html('<div class="tex2px"><br></div>');
      el('div', { class: 'row ulexsmall' }, () => {
        if (s.masterint_at >= 1 && s.masterint >= t.intcap) {
          link('-5', 'Ntrait', () => {
            s.masterint_at -= 5;
            s.crepoints += 5;
          });
        } else {
          html('<p class="ulexsmallused">-5</p>');
        }
        text(' ');
        if (s.masterint_at >= 0 && s.masterint_at <= t.atricap && s.crepoints >= 5 && s.masterint <= t.atricap2) {
          link(
            () => show(t.sh, '_sh'),
            'Ntrait',
            () => {
              s.masterint_at += 5;
              s.crepoints -= 5;
            },
          );
        } else {
          html('<p class="ulexsmallused">+5</p>');
        }
      });
    });
    el('div', { class: 'ntraitholder ntrait' }, () => {
      html('<strong>- WILLPOWER -</strong><div class="tex8px"><hr></div><div class="tex2px"><br></div>');
      el('div', { class: 'tex18px' }, () => {
        show(s.masterwill, '$masterwill');
      });
      html('<div class="tex2px"><br></div>');
      el('div', { class: 'row ulexsmall' }, () => {
        if (s.masterwill_at >= 1) {
          link('-5', 'Ntrait', () => {
            s.masterwill_at -= 5;
            s.crepoints += 5;
          });
        } else {
          html('<p class="ulexsmallused">-5</p>');
        }
        text(' ');
        if (s.masterwill_at >= 0 && s.masterwill_at <= t.atricap && s.crepoints >= 5 && s.masterwill <= t.atricap2) {
          link(
            () => show(t.sh, '_sh'),
            'Ntrait',
            () => {
              s.masterwill_at += 5;
              s.crepoints -= 5;
            },
          );
        } else {
          html('<p class="ulexsmallused">+5</p>');
        }
      });
    });
  });
  html('<br><br>');
  el('div', { class: 'row padd80left padd80right' }, () => {
    el('div', { class: 'ntraitholder ntrait' }, () => {
      html('<strong>- CHARISMA -</strong><div class="tex8px"><hr></div><div class="tex2px"><br></div>');
      el('div', { class: 'tex18px' }, () => {
        show(s.mastercharm, '$mastercharm');
      });
      html('<div class="tex2px"><br></div>');
      el('div', { class: 'row ulexsmall' }, () => {
        if (s.mastercharm_at >= 1 && s.mastercharm <= t.atricap) {
          link('-5', 'Ntrait', () => {
            s.mastercharm_at -= 5;
            s.crepoints += 5;
          });
        } else {
          html('<p class="ulexsmallused">-5</p>');
        }
        text(' ');
        if (s.mastercharm_at >= 0 && s.mastercharm_at <= t.atricap && s.crepoints >= 5 && s.mastercharm <= t.atricap2) {
          link(
            () => show(t.sh, '_sh'),
            'Ntrait',
            () => {
              s.mastercharm_at += 5;
              s.crepoints -= 5;
            },
          );
        } else {
          html('<p class="ulexsmallused">+5</p>');
        }
      });
    });
    t.beautycap = 0;
    t.uglycap = 120;
    if (s.mctraitat >= 100) {
      t.beautycap = 70;
    }
    if (s.mctraitugly >= 100) {
      t.uglycap = 25;
    }
    el('div', { class: 'ntraitholder ntrait' }, () => {
      html('<strong>- BEAUTY -</strong><div class="tex8px"><hr></div><div class="tex2px"><br></div>');
      el('div', { class: 'tex18px' }, () => {
        show(s.masterbeauty, '$masterbeauty');
      });
      html('<div class="tex2px"><br></div>');
      el('div', { class: 'row ulexsmall' }, () => {
        if (s.masterbeauty >= 30 && s.masterbeauty >= t.beautycap) {
          link('-5', 'Ntrait', () => {
            s.masterbeauty_at -= 5;
            s.crepoints += 5;
          });
        } else {
          html('<p class="ulexsmallused">-5</p>');
        }
        text(' ');
        if (
          s.masterbeauty_at >= -50 &&
          s.masterbeauty_at <= t.atricap &&
          s.crepoints >= 5 &&
          s.masterbeauty <= t.atricap2 &&
          s.masterbeauty <= t.uglycap
        ) {
          link(
            () => show(t.sh, '_sh'),
            'Ntrait',
            () => {
              s.masterbeauty_at += 5;
              s.crepoints -= 5;
            },
          );
        } else {
          html('<p class="ulexsmallused">+5</p>');
        }
      });
    });
    if (s.mctraittough >= 100) {
      t.stamcap = 35;
    } else {
      t.stamcap = 30;
    }
    el('div', { class: 'ntraitholder ntrait' }, () => {
      html('<strong>- STAMINA -</strong><div class="tex8px"><hr></div><div class="tex2px"><br></div>');
      el('div', { class: 'tex18px' }, () => {
        show(s.masterstamina, '$masterstamina');
      });
      html('<div class="tex2px"><br></div>');
      el('div', { class: 'row ulexsmall' }, () => {
        if (s.masterstamina_at >= 1 && s.masterstamina >= t.stamcap) {
          link('-5', 'Ntrait', () => {
            s.masterstamina_at -= 5;
            s.crepoints += 5;
          });
        } else {
          html('<p class="ulexsmallused">-5</p>');
        }
        text(' ');
        if (
          s.masterstamina_at >= 0 &&
          s.masterstamina_at <= t.atricap &&
          s.crepoints >= 5 &&
          s.masterstamina <= t.atricap2
        ) {
          link(
            () => show(t.sh, '_sh'),
            'Ntrait',
            () => {
              s.masterstamina_at += 5;
              s.crepoints -= 5;
            },
          );
        } else {
          html('<p class="ulexsmallused">+5</p>');
        }
      });
    });
    s.mastermaxhealth = s.masterstrength;
    s.mastermaxhealth += s.masterstamina;
    s.mastermaxhealth += 100;
    s.mastermaxhealth /= 2;
    s.mastermaxhealth = Math.round(s.mastermaxhealth);
    el('div', { class: 'ntraitholder ntrait' }, () => {
      html('<strong>- HEALTH -</strong><div class="tex8px"><hr></div><div class="tex2px"><br></div>');
      el('div', { class: 'tex18px' }, () => {
        show(s.mastermaxhealth, '$mastermaxhealth');
      });
      html('<div class="tex2px"><br></div>');
      el('div', { class: 'row ulsmall' }, () => {
        action('info', () => {
          s.tutorial = 320;
          popup('QuestTexts');
        });
      });
    });
  });
  html(
    '<br><br><br><div class="tex5px"><br></div><center> <div class="tex18px"> <strong>' +
      '- COMMON SKILLS -</strong> </div> </center><br>',
  );
  el('div', { class: 'row ' }, () => {
    t.sh = '+5';
    el('div', { class: 'ntraitholder ntrait' }, () => {
      html('<strong>- Gambling -</strong><div class="tex8px"><hr></div><div class="tex2px"><br></div>');
      el('div', { class: 'tex18px' }, () => {
        show(s.gambling, '$gambling');
      });
      html('<div class="tex2px"><br></div>');
      el('div', { class: 'row ulexsmall' }, () => {
        if (s.gambling_at >= 1) {
          link('-5', 'Ntrait', () => {
            s.gambling_at -= 5;
            s.crepoints += 5;
          });
        } else {
          html('<p class="ulexsmallused">-5</p>');
        }
        text(' ');
        if (s.gambling_at >= 0 && s.gambling_at <= t.atricap && s.crepoints >= 5 && s.gambling <= t.atricap2) {
          link(
            () => show(t.sh, '_sh'),
            'Ntrait',
            () => {
              s.gambling_at += 5;
              s.crepoints -= 5;
            },
          );
        } else {
          html('<p class="ulexsmallused">+5</p>');
        }
      });
    });
    el('div', { class: 'ntraitholder ntrait' }, () => {
      html('<strong>- Manipulate -</strong><div class="tex8px"><hr></div><div class="tex2px"><br></div>');
      el('div', { class: 'tex18px' }, () => {
        show(s.manipulate, '$manipulate');
      });
      html('<div class="tex2px"><br></div>');
      el('div', { class: 'row ulexsmall' }, () => {
        if (s.manipulate_at >= 1) {
          link('-5', 'Ntrait', () => {
            s.manipulate_at -= 5;
            s.crepoints += 5;
          });
        } else {
          html('<p class="ulexsmallused">-5</p>');
        }
        text(' ');
        if (s.manipulate_at >= 0 && s.manipulate_at <= t.atricap && s.crepoints >= 5 && s.manipulate <= t.atricap2) {
          link(
            () => show(t.sh, '_sh'),
            'Ntrait',
            () => {
              s.manipulate_at += 5;
              s.crepoints -= 5;
            },
          );
        } else {
          html('<p class="ulexsmallused">+5</p>');
        }
      });
    });
    el('div', { class: 'ntraitholder ntrait' }, () => {
      html('<strong>- Stealth -</strong><div class="tex8px"><hr></div><div class="tex2px"><br></div>');
      el('div', { class: 'tex18px' }, () => {
        show(s.masterstealth, '$masterstealth');
      });
      html('<div class="tex2px"><br></div>');
      el('div', { class: 'row ulexsmall' }, () => {
        if (s.masterstealth_at >= 1 && s.masterstealth >= 15) {
          link('-5', 'Ntrait', () => {
            s.masterstealth_at -= 5;
            s.crepoints += 5;
          });
        } else {
          html('<p class="ulexsmallused">-5</p>');
        }
        text(' ');
        if (
          s.masterstealth_at >= 0 &&
          s.masterstealth_at <= t.atricap &&
          s.crepoints >= 5 &&
          s.masterstealth <= t.atricap2
        ) {
          link(
            () => show(t.sh, '_sh'),
            'Ntrait',
            () => {
              s.masterstealth_at += 5;
              s.crepoints -= 5;
            },
          );
        } else {
          html('<p class="ulexsmallused">+5</p>');
        }
      });
    });
    el('div', { class: 'ntraitholder ntrait' }, () => {
      html('<strong>- Copulation -</strong><div class="tex8px"><hr></div><div class="tex2px"><br></div>');
      el('div', { class: 'tex18px' }, () => {
        show(s.fuckskill, '$fuckskill');
      });
      html('<div class="tex2px"><br></div>');
      el('div', { class: 'row ulexsmall' }, () => {
        if (s.fuckskill_at >= 1) {
          link('-5', 'Ntrait', () => {
            s.fuckskill_at -= 5;
            s.crepoints += 5;
          });
        } else {
          html('<p class="ulexsmallused">-5</p>');
        }
        text(' ');
        if (s.fuckskill_at >= 0 && s.fuckskill_at <= t.atricap && s.crepoints >= 5 && s.fuckskill <= t.atricap2) {
          link(
            () => show(t.sh, '_sh'),
            'Ntrait',
            () => {
              s.fuckskill_at += 5;
              s.crepoints -= 5;
            },
          );
        } else {
          html('<p class="ulexsmallused">+5</p>');
        }
      });
    });
    el('div', { class: 'ntraitholder ntrait' }, () => {
      html('<strong>- Kissing -</strong><div class="tex8px"><hr></div><div class="tex2px"><br></div>');
      el('div', { class: 'tex18px' }, () => {
        show(s.kisskill, '$kisskill');
      });
      html('<div class="tex2px"><br></div>');
      el('div', { class: 'row ulexsmall' }, () => {
        if (s.kisskill_at >= 1) {
          link('-5', 'Ntrait', () => {
            s.kisskill_at -= 5;
            s.crepoints += 5;
          });
        } else {
          html('<p class="ulexsmallused">-5</p>');
        }
        text(' ');
        if (s.kisskill_at >= 0 && s.kisskill_at <= t.atricap && s.crepoints >= 5 && s.kisskill <= t.atricap2) {
          link(
            () => show(t.sh, '_sh'),
            'Ntrait',
            () => {
              s.kisskill_at += 5;
              s.crepoints -= 5;
            },
          );
        } else {
          html('<p class="ulexsmallused">+5</p>');
        }
      });
    });
  });
}
