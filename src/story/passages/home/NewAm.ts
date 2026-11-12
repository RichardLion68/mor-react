// Migrated from Twine passage "NewAm" (tags: nobr).
import { el, html, image, link, s, show, t, text } from '../../api';

export const meta = { name: 'NewAm', tags: ['nobr'] };

export default function p_NewAm() {
  t.reqsteel = 0;
  t.reqfasteners = 0;
  t.reqgpow = 0;
  t.reqdurasteel = 0;
  t.reqwood = 0;
  if (s.ammoamount === undefined) {
    s.ammoamount = 0;
  }
  if (s.ammotype === 1) {
    text(' ');
    t.reqwood = 1;
    text(' ');
    t.reqfasteners = 1;
    text(' ');
  }
  if (s.ammotype === 2) {
    text(' ');
    t.reqgpow = 1;
    text(' ');
    t.reqfasteners = 1;
    text(' ');
  }
  if (s.ammotype === 3 || s.ammotype === 4) {
    text(' ');
    t.reqgpow = 2;
    text(' ');
    t.reqfasteners = 1;
    text(' ');
  }
  if (s.ammotype === 5 || s.ammotype === 6) {
    text(' ');
    t.reqgpow = 2;
    text(' ');
    t.reqsteel = 1;
    text(' ');
  }
  if (s.ammotype === 7) {
    text(' ');
    t.reqsteel = 1;
    text(' ');
    t.reqgpow = 3;
    text(' ');
  }
  if (s.ammotype === 8) {
    text(' ');
    t.reqdurasteel = 0.1;
    text(' ');
    t.reqsteel = 2;
    text(' ');
  }
  t.reqwood *= s.ammoamount;
  t.reqfasteners *= s.ammoamount;
  t.reqdurasteel *= s.ammoamount;
  t.reqsteel *= s.ammoamount;
  t.reqgpow *= s.ammoamount;
  if (s.ammocraftgo === true) {
    text('  ');
    if (t.reqwood >= 1) {
      s.wood -= t.reqwood;
    }
    text(' ');
    if (t.reqfasteners >= 1) {
      s.connect -= t.reqfasteners;
    }
    text(' ');
    if (t.reqsteel >= 1) {
      s.steel -= t.reqsteel;
    }
    text(' ');
    if (t.reqdurasteel >= 1) {
      s.durasteel -= t.reqdurasteel;
    }
    text(' ');
    if (t.reqgpow >= 1) {
      s.gpow -= t.reqgpow;
    }
    text(' ');
    if (s.ammotype === 1) {
      s.bolts += s.ammoamount;
      t.what = 'Bolts';
    }
    text(' ');
    if (s.ammotype === 2) {
      s.a9mm += s.ammoamount;
      t.what = '9mm Ammo';
    }
    text(' ');
    if (s.ammotype === 3) {
      s.a12g += s.ammoamount;
      t.what = 'Shotgun Shells';
    }
    text(' ');
    if (s.ammotype === 4) {
      s.a306 += s.ammoamount;
      t.what = '30-06 Ammo';
    }
    text(' ');
    if (s.ammotype === 5) {
      s.a556 += s.ammoamount;
      t.what = '7.62 Ammo';
    }
    text(' ');
    if (s.ammotype === 6) {
      s.a45 += s.ammoamount;
      t.what = '.45 Ammo';
    }
    text(' ');
    if (s.ammotype === 7) {
      s.a50 += s.ammoamount;
      t.what = '.50 cal Ammo';
    }
    text(' ');
    if (s.ammotype === 8) {
      s.acoil += s.ammoamount;
      t.what = 'Coil Ammo';
    }
    text(' ');
    delete s.ammocraftgo;
    text(' ');
  }
  delete t.allgood;
  if (s.wood >= t.reqwood && s.connect >= t.reqfasteners && s.ammotype === 1) {
    t.allgood = true;
  }
  if (
    s.connect >= t.reqfasteners &&
    s.gpow >= t.reqgpow &&
    (s.ammotype === 2 || s.ammotype === 3 || s.ammotype === 4)
  ) {
    t.allgood = true;
  }
  if (s.steel >= t.reqsteel && s.gpow >= t.reqgpow && (s.ammotype === 5 || s.ammotype === 6 || s.ammotype === 7)) {
    t.allgood = true;
  }
  if (s.durasteel >= t.reqdurasteel && s.steel >= t.reqsteel && s.ammotype === 8) {
    t.allgood = true;
  }
  html('<div class="headsign"> Ammo crafting </div><br>');
  el('div', { class: 'padd80right padd80left' }, () => {
    el('div', { class: 'row ulvsmall' }, () => {
      if (s.ammotype !== 1) {
        link('Bolts', 'CraftingStation', () => {
          s.ammotype = 1;
        });
      } else {
        html('<p class="ulvsmallselect">Bolts</p>');
      }
      text(' ');
      if (s.ammotype !== 2) {
        link('9mm', 'CraftingStation', () => {
          s.ammotype = 2;
        });
      } else {
        html('<p class="ulvsmallselect">9mm</p>');
      }
      text(' ');
      if (s.ammotype !== 3) {
        link('shells', 'CraftingStation', () => {
          s.ammotype = 3;
        });
      } else {
        html('<p class="ulvsmallselect">shells</p>');
      }
      text(' ');
      if (s.ammotype !== 4) {
        link('30-06', 'CraftingStation', () => {
          s.ammotype = 4;
        });
      } else {
        html('<p class="ulvsmallselect">30-06</p>');
      }
    });
    html('<br>');
    el('div', { class: 'row ulvsmall' }, () => {
      if (s.ammotype !== 5) {
        link('7.62', 'CraftingStation', () => {
          s.ammotype = 5;
        });
      } else {
        html('<p class="ulvsmallselect">7.62</p>');
      }
      text(' ');
      if (s.ammotype !== 6) {
        link('.45 cal', 'CraftingStation', () => {
          s.ammotype = 6;
        });
      } else {
        html('<p class="ulvsmallselect">.45 cal</p>');
      }
      text(' ');
      if (s.ammotype !== 7) {
        link('.50 cal', 'CraftingStation', () => {
          s.ammotype = 7;
        });
      } else {
        html('<p class="ulvsmallselect">.50 cal</p>');
      }
      text(' ');
      if (s.ammotype !== 8) {
        link('MAG', 'CraftingStation', () => {
          s.ammotype = 8;
        });
      } else {
        html('<p class="ulvsmallselect">MAG</p>');
      }
    });
  });
  html('<br><div class="tex18px"> <center><strong>AMOUNT</strong></center> </div>');
  el('div', { class: 'row ulvsmall padd80left padd80right' }, () => {
    if (s.ammoamount !== 10) {
      link('x10', 'CraftingStation', () => {
        s.ammoamount = 10;
      });
    } else {
      html('<p class="ulvsmallselect">x10</p>');
    }
    text(' ');
    if (s.ammoamount !== 50) {
      link('x50', 'CraftingStation', () => {
        s.ammoamount = 50;
      });
    } else {
      html('<p class="ulvsmallselect">x50</p>');
    }
    text(' ');
    if (s.ammoamount !== 100) {
      link('x100', 'CraftingStation', () => {
        s.ammoamount = 100;
      });
    } else {
      html('<p class="ulvsmallselect">x100</p>');
    }
    text(' ');
    if (s.ammoamount !== 250) {
      link('x250', 'CraftingStation', () => {
        s.ammoamount = 250;
      });
    } else {
      html('<p class="ulvsmallselect">x250</p>');
    }
  });
  html('<br><div class="tex18px"> <center><strong>REQUIRED RESOURCES</strong></center> </div><br>');
  el('div', { class: 'row padd80left padd80right' }, () => {
    if (t.reqfasteners >= 1) {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect < t.reqfasteners) {
              el('div', { class: 'red' }, () => {
                show(t.reqfasteners, '_reqfasteners');
                text(' units');
              });
            } else {
              show(t.reqfasteners, '_reqfasteners');
              text(' units');
            }
          });
        });
      });
    }
    text(' ');
    if (t.reqsteel >= 1) {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel < t.reqsteel) {
              el('div', { class: 'red' }, () => {
                show(t.reqsteel, '_reqsteel');
                text(' units');
              });
            } else {
              show(t.reqsteel, '_reqsteel');
              text(' units');
            }
          });
        });
      });
    }
    text(' ');
    if (t.reqgpow >= 1) {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/gpow.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>GUNPOWDER</strong><br>');
            if (s.gpow < t.reqgpow) {
              el('div', { class: 'red' }, () => {
                show(t.reqgpow, '_reqgpow');
                text(' units');
              });
            } else {
              show(t.reqgpow, '_reqgpow');
              text(' units');
            }
          });
        });
      });
    }
    text(' ');
    if (t.reqwood >= 1) {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/wood.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>WOOD</strong><br>');
            if (s.wood < t.reqwood) {
              el('div', { class: 'red' }, () => {
                show(t.reqwood, '_reqwood');
                text(' units');
              });
            } else {
              show(t.reqwood, '_reqwood');
              text(' units');
            }
          });
        });
      });
    }
    text(' ');
    if (t.reqdurasteel >= 1) {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/durasteel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>DURASTEEL</strong><br>');
            if (s.durasteel < t.reqdurasteel) {
              el('div', { class: 'red' }, () => {
                show(t.reqdurasteel, '_reqdurasteel');
                text(' units');
              });
            } else {
              show(t.reqdurasteel, '_reqdurasteel');
              text(' units');
            }
          });
        });
      });
    }
  });
  if (t.what !== undefined) {
    html('<br><br><br>');
    el('strong', {}, () => {
      text(' ');
      show(t.what, '_what');
      text(' (x');
      show(s.ammoamount, '$ammoamount');
      text(') added to Inventory! ');
    });
    text(' ');
    s.take = 1;
    text(' ');
  }
  el('div', { class: 'lowbottom2 ulvendor' }, () => {
    if (t.allgood === true && s.stampoints >= 4 && s.ammotype >= 1 && s.ammoamount >= 1) {
      link('Begin!', 'CraftingStation', () => {
        s.ammocraftgo = true;
      });
    } else {
      text(' ');
      if (s.ammotype === undefined || s.ammotype === 0) {
        html('<div class="tex16px"><strong><em>NO SCHEMATIC SELECTED!</em></strong></div>');
      } else if (t.allgood !== true) {
        html('<div class="tex16px"><strong><em>INSUFFICIENT RESOURCES!</em></strong></div>');
      } else if (s.stampoints <= 3) {
        html('<div class="red tex16px">STAMINA POINTS LOW!</div>');
      }
      text(' ');
      t.nores = true;
    }
  });
}
