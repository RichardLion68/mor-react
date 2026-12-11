// Migrated from Twine passage "Social" (tags: nobr).
import {
  action,
  el,
  goto,
  hovertip,
  html,
  image,
  imageLink,
  include,
  link,
  print,
  replace,
  s,
  setup,
  t,
  text,
  textbox,
} from '../../api';
import { spyClassArrows, spyClassPage2 } from '../../lib/spy-hooks';

export const meta = { name: 'Social', tags: ['nobr'] };

export default function p_Social() {
  if (s.back_spy === undefined) {
    s.back_spy = 0;
  }
  if (s.classpage === undefined) {
    s.classpage = 1;
  }
  el('div', { class: 'socialholder' }, () => {
    image(s.imgpath + 'social.png');
  });
  el('div', { class: 'socialholder4 higher' }, () => {
    el('div', { class: 'row' }, () => {
      el('div', { class: 'resholderbig padd20left' }, () => {
        html('<strong>INFLUENCE:</strong> ');
        print(setup.formatNumber(s.credit));
      });
      el('div', { class: 'resholder' }, () => {
        if (t.traitat <= 0) {
          text(' ');
          hovertip('clear all classes', () => {
            text(' ');
            imageLink(s.imgpath + 'Butt/cancel.png', 'Ntrait', () => {
              s.clearallclass = true;
            });
            text(' ');
          });
          text(' ');
        } else {
          text(' ');
          hovertip(
            () => {
              html('<center>you have active skill traits!<br>remove those before clearing classes!</center>');
            },
            () => {
              el('div', { class: 'opac' }, () => {
                image(s.imgpath + 'Butt/cancel.png');
              });
            },
          );
          text(' ');
        }
      });
      el('div', { class: 'resholderbig padd20right' }, () => {
        html('<strong>CASH:</strong> $');
        print(setup.formatNumber(s.cash));
      });
    });
  });
  el('div', { class: 'socialholder2' }, () => {
    t.out = true;
    t.nuso = 0;
    if (s.back_doc >= 1) {
      t.out = false;
      t.nuso += 1;
    }
    if (s.back_aca >= 1) {
      t.out = false;
      t.nuso += 1;
    }
    if (s.back_hunt >= 1) {
      t.out = false;
      t.nuso += 1;
    }
    if (s.back_sold >= 1) {
      t.out = false;
      t.nuso += 1;
    }
    if (s.back_jack >= 1) {
      t.out = false;
      t.nuso += 1;
    }
    if (s.back_slave >= 1) {
      t.out = false;
      t.nuso += 1;
    }
    if (s.back_bus >= 1) {
      t.out = false;
      t.nuso += 1;
    }
    if (s.back_spy >= 1) {
      t.out = false;
      t.nuso += 1;
    }
    if (s.bookname === undefined) {
      s.bookname = 'Hazorian Culture';
    }
    t.social = true;
    if (s.changebookname !== true) {
      text(' ');
      if (t.nuso >= 3) {
        el('div', { class: 'tex13px' }, () => {
          include('RanTexts');
        });
      } else {
        text(' ');
        include('RanTexts');
        text(' ');
      }
      text(' ');
    } else {
      el('center', {}, () => {
        html('<strong>NEW NAME (BOOK)</strong><br>');
        textbox('$bookname', '');
        html('<br><br>');
        el('div', { class: 'ulvendor' }, () => {
          action('Continue', () => {
            text(' \t');
            s.bookname = s.bookname.trim();
            text(' ');
            delete s.changebookname;
            text(' \t');
            if (s.bookname === '') {
              text(' \t\t');
              replace('#input-error', () => {
                html('<center>Enter at least one character.</center>');
              });
              text(' \t');
            } else {
              text(' \t\t');
              goto('Ntrait');
              text(' \t');
            }
            text(' ');
          });
        });
        html('<span id="input-error"></span>');
      });
    }
  });
  el('div', { class: 'socialholder3' }, () => {
    spyClassArrows(); // page arrows (lib/spy-hooks.ts)
    if (s.classpage >= 2) {
      spyClassPage2(); // the Spymaster class row (lib/spy-hooks.ts)
      return;
    }
    html('<br><div class="padd60left tex17px"> <center><strong>- DOCTOR -</strong></center> </div>');
    el('div', { class: 'row ulsmall' }, () => {
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 20 && s.back_doc <= 0 && t.nuso <= 2) {
          link('Novice (20)', 'Ntrait', () => {
            s.crepoints -= 20;
            s.back_doc = 1;
          });
        }
        text(' ');
        if (s.back_doc <= 0 && t.nuso >= 3) {
          html('<p class="ulsmallused">Novice (20)</p>');
        }
        text(' ');
        if (s.back_doc >= 1) {
          html('<p class="ulsmallselect">Novice (20)</p>');
        }
        text(' ');
        if (s.back_doc <= 0 && s.crepoints <= 19 && t.nuso <= 2) {
          html('<p class="ulsmallused">Novice (20)</p>');
        }
      });
      el('div', { class: 'classbar' }, () => {
        image(s.imgpath + 'Butt/classarrow.png');
      });
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 60 && s.back_doc === 1) {
          link('Adept (60)', 'Ntrait', () => {
            s.crepoints -= 60;
            s.back_doc = 2;
          });
        }
        text(' ');
        if (s.back_doc >= 2) {
          html('<p class="ulsmallselect">Adept (60)</p>');
        }
        text(' ');
        if (s.back_doc <= 0) {
          html('<p class="ulsmallused">Adept (60)</p>');
        }
        text(' ');
        if (s.back_doc === 1 && s.crepoints <= 59) {
          html('<p class="ulsmallused">Adept (60)</p>');
        }
      });
      el('div', { class: 'classbar' }, () => {
        image(s.imgpath + 'Butt/classarrow.png');
      });
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 120 && s.back_doc === 2 && s.mastertitle === 0 && t.masterblock !== true) {
          link('expert (120)', 'Ntrait', () => {
            s.crepoints -= 120;
            s.back_doc = 3;
            s.mastertitle = 1;
          });
        }
        text(' ');
        if (s.back_doc >= 3) {
          html('<p class="ulsmallselect">expert (120)</p>');
        }
        text(' ');
        if (s.back_doc === 2 && s.crepoints <= 119) {
          html('<p class="ulsmallused">expert (120)</p>');
        }
        text(' ');
        if (s.back_doc <= 1) {
          html('<p class="ulsmallused">expert (120)</p>');
        }
      });
    });
    html('<div class="padd60left tex17px"> <center><strong>- SCHOLAR -</strong></center> </div>');
    el('div', { class: 'row ulsmall' }, () => {
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 20 && s.back_aca <= 0 && t.nuso <= 2) {
          link('Novice (20)', 'Ntrait', () => {
            s.crepoints -= 20;
            s.back_aca = 1;
          });
        }
        text(' ');
        if (s.back_aca <= 0 && t.nuso >= 3) {
          html('<p class="ulsmallused">Novice (20)</p>');
        }
        text(' ');
        if (s.back_aca >= 1) {
          html('<p class="ulsmallselect">Novice (20)</p>');
        }
        text(' ');
        if (s.back_aca <= 0 && s.crepoints <= 19 && t.nuso <= 2) {
          html('<p class="ulsmallused">Novice (20)</p>');
        }
      });
      el('div', { class: 'classbar' }, () => {
        image(s.imgpath + 'Butt/classarrow.png');
      });
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 60 && s.back_aca === 1) {
          link('Adept (60)', 'Ntrait', () => {
            s.crepoints -= 60;
            s.back_aca = 2;
          });
        }
        text(' ');
        if (s.back_aca >= 2) {
          html('<p class="ulsmallselect">Adept (60)</p>');
        }
        text(' ');
        if (s.back_aca <= 0) {
          html('<p class="ulsmallused">Adept (60)</p>');
        }
        text(' ');
        if (s.back_aca === 1 && s.crepoints <= 59) {
          html('<p class="ulsmallused">Adept (60)</p>');
        }
      });
      el('div', { class: 'classbar' }, () => {
        image(s.imgpath + 'Butt/classarrow.png');
      });
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 120 && s.back_aca === 2 && s.mastertitle === 0 && t.masterblock !== true) {
          link('expert (120)', 'Ntrait', () => {
            s.crepoints -= 120;
            s.back_aca = 3;
            s.mastertitle = 1;
          });
        }
        text(' ');
        if (s.back_aca >= 3) {
          html('<p class="ulsmallselect">expert (120)</p>');
        }
        text(' ');
        if (s.back_aca === 2 && s.crepoints <= 119) {
          html('<p class="ulsmallused">expert (120)</p>');
        }
        text(' ');
        if (s.back_aca <= 1) {
          html('<p class="ulsmallused">expert (120)</p>');
        }
      });
    });
    html('<div class="padd60left tex17px"> <center><strong>- HUNTER -</strong></center> </div>');
    el('div', { class: 'row ulsmall' }, () => {
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 20 && s.back_hunt <= 0 && t.nuso <= 2) {
          link('Novice (20)', 'Ntrait', () => {
            s.crepoints -= 20;
            s.back_hunt = 1;
          });
        }
        text(' ');
        if (s.back_hunt <= 0 && t.nuso >= 3) {
          html('<p class="ulsmallused">Novice (20)</p>');
        }
        text(' ');
        if (s.back_hunt >= 1) {
          html('<p class="ulsmallselect">Novice (20)</p>');
        }
        text(' ');
        if (s.back_hunt <= 0 && s.crepoints <= 19 && t.nuso <= 2) {
          html('<p class="ulsmallused">Novice (20)</p>');
        }
      });
      el('div', { class: 'classbar' }, () => {
        image(s.imgpath + 'Butt/classarrow.png');
      });
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 60 && s.back_hunt === 1) {
          link('Adept (60)', 'Ntrait', () => {
            s.crepoints -= 60;
            s.back_hunt = 2;
          });
        }
        text(' ');
        if (s.back_hunt >= 2) {
          html('<p class="ulsmallselect">Adept (60)</p>');
        }
        text(' ');
        if (s.back_hunt <= 0) {
          html('<p class="ulsmallused">Adept (60)</p>');
        }
        text(' ');
        if (s.back_hunt === 1 && s.crepoints <= 59) {
          html('<p class="ulsmallused">Adept (60)</p>');
        }
      });
      el('div', { class: 'classbar' }, () => {
        image(s.imgpath + 'Butt/classarrow.png');
      });
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 120 && s.back_hunt === 2 && s.mastertitle === 0 && t.masterblock !== true) {
          link('expert (120)', 'Ntrait', () => {
            s.crepoints -= 120;
            s.back_hunt = 3;
            s.mastertitle = 1;
          });
        }
        text(' ');
        if (s.back_hunt >= 3) {
          html('<p class="ulsmallselect">expert (120)</p>');
        }
        text(' ');
        if (s.back_hunt === 2 && s.crepoints <= 119) {
          html('<p class="ulsmallused">expert (120)</p>');
        }
        text(' ');
        if (s.back_hunt <= 1) {
          html('<p class="ulsmallused">expert (120)</p>');
        }
      });
    });
    html('<div class="padd60left tex17px"> <center><strong>- SOLDIER -</strong></center> </div>');
    el('div', { class: 'row ulsmall' }, () => {
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 20 && s.back_sold <= 0 && t.nuso <= 2) {
          link('Novice (20)', 'Ntrait', () => {
            s.crepoints -= 20;
            s.back_sold = 1;
          });
        }
        text(' ');
        if (s.back_sold <= 0 && t.nuso >= 3) {
          html('<p class="ulsmallused">Novice (20)</p>');
        }
        text(' ');
        if (s.back_sold >= 1) {
          html('<p class="ulsmallselect">Novice (20)</p>');
        }
        text(' ');
        if (s.back_sold <= 0 && s.crepoints <= 19 && t.nuso <= 2) {
          html('<p class="ulsmallused">Novice (20)</p>');
        }
      });
      el('div', { class: 'classbar' }, () => {
        image(s.imgpath + 'Butt/classarrow.png');
      });
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 60 && s.back_sold === 1) {
          link('Adept (60)', 'Ntrait', () => {
            s.crepoints -= 60;
            s.back_sold = 2;
          });
        }
        text(' ');
        if (s.back_sold >= 2) {
          html('<p class="ulsmallselect">Adept (60)</p>');
        }
        text(' ');
        if (s.back_sold <= 0) {
          html('<p class="ulsmallused">Adept (60)</p>');
        }
        text(' ');
        if (s.back_sold === 1 && s.crepoints <= 59) {
          html('<p class="ulsmallused">Adept (60)</p>');
        }
      });
      el('div', { class: 'classbar' }, () => {
        image(s.imgpath + 'Butt/classarrow.png');
      });
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 120 && s.back_sold === 2 && s.mastertitle === 0 && t.masterblock !== true) {
          link('expert (120)', 'Ntrait', () => {
            s.crepoints -= 120;
            s.back_sold = 3;
            s.mastertitle = 1;
          });
        }
        text(' ');
        if (s.back_sold >= 3) {
          html('<p class="ulsmallselect">expert (120)</p>');
        }
        text(' ');
        if (s.back_sold === 2 && s.crepoints <= 119) {
          html('<p class="ulsmallused">expert (120)</p>');
        }
        text(' ');
        if (s.back_sold <= 1) {
          html('<p class="ulsmallused">expert (120)</p>');
        }
      });
    });
    html('<div class="padd60left tex17px"> <center><strong>- BUSINESSMAN -</strong></center> </div>');
    el('div', { class: 'row ulsmall' }, () => {
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 20 && s.back_bus <= 0 && t.nuso <= 2) {
          link('Novice (20)', 'Ntrait', () => {
            s.crepoints -= 20;
            s.back_bus = 1;
          });
        }
        text(' ');
        if (s.back_bus <= 0 && t.nuso >= 3) {
          html('<p class="ulsmallused">Novice (20)</p>');
        }
        text(' ');
        if (s.back_bus >= 1) {
          html('<p class="ulsmallselect">Novice (20)</p>');
        }
        text(' ');
        if (s.back_bus <= 0 && s.crepoints <= 19 && t.nuso <= 2) {
          html('<p class="ulsmallused">Novice (20)</p>');
        }
      });
      el('div', { class: 'classbar' }, () => {
        image(s.imgpath + 'Butt/classarrow.png');
      });
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 60 && s.back_bus === 1) {
          link('Adept (60)', 'Ntrait', () => {
            s.crepoints -= 60;
            s.back_bus = 2;
          });
        }
        text(' ');
        if (s.back_bus >= 2) {
          html('<p class="ulsmallselect">Adept (60)</p>');
        }
        text(' ');
        if (s.back_bus <= 0) {
          html('<p class="ulsmallused">Adept (60)</p>');
        }
        text(' ');
        if (s.back_bus === 1 && s.crepoints <= 59) {
          html('<p class="ulsmallused">Adept (60)</p>');
        }
      });
      el('div', { class: 'classbar' }, () => {
        image(s.imgpath + 'Butt/classarrow.png');
      });
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 120 && s.back_bus === 2 && s.mastertitle === 0 && t.masterblock !== true) {
          link('expert (120)', 'Ntrait', () => {
            s.crepoints -= 120;
            s.back_bus = 3;
            s.mastertitle = 1;
          });
        }
        text(' ');
        if (s.back_bus >= 3) {
          html('<p class="ulsmallselect">expert (120)</p>');
        }
        text(' ');
        if (s.back_bus === 2 && s.crepoints <= 119) {
          html('<p class="ulsmallused">expert (120)</p>');
        }
        text(' ');
        if (s.back_bus <= 1) {
          html('<p class="ulsmallused">expert (120)</p>');
        }
      });
    });
    html('<div class="padd60left tex17px"> <center><strong>- SLAVER -</strong></center> </div>');
    el('div', { class: 'row ulsmall' }, () => {
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 20 && s.back_slave <= 0 && t.nuso <= 2) {
          link('Novice (20)', 'Ntrait', () => {
            s.crepoints -= 20;
            s.back_slave = 1;
          });
        }
        text(' ');
        if (s.back_slave <= 0 && t.nuso >= 3) {
          html('<p class="ulsmallused">Novice (20)</p>');
        }
        text(' ');
        if (s.back_slave >= 1) {
          html('<p class="ulsmallselect">Novice (20)</p>');
        }
        text(' ');
        if (s.back_slave <= 0 && s.crepoints <= 19 && t.nuso <= 2) {
          html('<p class="ulsmallused">Novice (20)</p>');
        }
      });
      el('div', { class: 'classbar' }, () => {
        image(s.imgpath + 'Butt/classarrow.png');
      });
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 60 && s.back_slave === 1) {
          link('Adept (60)', 'Ntrait', () => {
            s.crepoints -= 60;
            s.back_slave = 2;
          });
        }
        text(' ');
        if (s.back_slave >= 2) {
          html('<p class="ulsmallselect">Adept (60)</p>');
        }
        text(' ');
        if (s.back_slave <= 0) {
          html('<p class="ulsmallused">Adept (60)</p>');
        }
        text(' ');
        if (s.back_slave === 1 && s.crepoints <= 59) {
          html('<p class="ulsmallused">Adept (60)</p>');
        }
      });
      el('div', { class: 'classbar' }, () => {
        image(s.imgpath + 'Butt/classarrow.png');
      });
      el('div', { class: 'resholder' }, () => {
        if (s.crepoints >= 120 && s.back_slave === 2 && s.mastertitle === 0 && t.masterblock !== true) {
          link('expert (120)', 'Ntrait', () => {
            s.crepoints -= 120;
            s.back_slave = 3;
            s.mastertitle = 1;
          });
        }
        text(' ');
        if (s.back_slave >= 3) {
          html('<p class="ulsmallselect">expert (120)</p>');
        }
        text(' ');
        if (s.back_slave === 2 && s.crepoints <= 119) {
          html('<p class="ulsmallused">expert (120)</p>');
        }
        text(' ');
        if (s.back_slave <= 1) {
          html('<p class="ulsmallused">expert (120)</p>');
        }
      });
    });
  });
}
