// Migrated from Twine passage "Crafta".
import { audio, el, goto, html, image, include, link, random, s, show, t, text, timed, values } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'Crafta', tags: [] };

export default function p_Crafta() {
  el('div', { class: 'headsign' }, () => {
    t.call = s.what;
    t.shownumb = true;
    include('CallCraft');
    delete t.shownumb;
  });
  if (s.ammocraft === undefined) {
    s.ammocraft = 1;
  }
  t.enh = 0;
  for (t.artis of values(s.npc)) {
    text(' ');
    if (t.artis.dayblock === 999 && t.artis.traitartisan >= 51) {
      text(' ');
      t.enh += 5;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.crafta === 1) {
    text('  ');
    if (s.cancelcommand === true) {
      text(' ');
      s.pro[1] = 0;
      text(' ');
      s.pro[0] = 0;
      text(' ');
      delete s.cancelcommand;
      text(' ');
      goto('CraftingStation');
      text(' ');
      delete s.crafta;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 1) {
      text(' ');
      s.pro[1] += 35;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 2) {
      text(' ');
      s.pro[1] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 3) {
      text(' ');
      s.pro[1] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 4) {
      text(' ');
      s.pro[1] += 15;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 5) {
      text(' ');
      s.pro[1] += 10;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 6) {
      text(' ');
      s.pro[1] += 12;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 7) {
      text(' ');
      s.pro[1] += 9;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 8) {
      text(' ');
      s.pro[1] += 5;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 9) {
      text(' ');
      s.pro[1] += 4;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 10) {
      text(' ');
      s.pro[1] += 5;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 11) {
      text(' ');
      s.pro[1] += 25;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 12) {
      text(' ');
      s.pro[1] += 2;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 15) {
      text(' ');
      s.pro[1] += 50;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 16) {
      text(' ');
      s.pro[1] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 17) {
      text(' ');
      s.pro[1] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 19) {
      text(' ');
      s.pro[1] += 100;
      text(' ');
    }
    text(' ');
    if (s.craftcommand >= 20 && s.craftcommand <= 25) {
      text(' ');
      s.pro[1] += 100;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 44) {
      text(' ');
      s.pro[1] += 100;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 26 || s.craftcommand === 33) {
      text(' ');
      s.pro[1] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 27 || s.craftcommand === 34) {
      text(' ');
      s.pro[1] += 15;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 28 || s.craftcommand === 35) {
      text(' ');
      s.pro[1] += 10;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 29 || s.craftcommand === 36) {
      text(' ');
      s.pro[1] += 5;
      text(' ');
    }
    text(' ');
    if (
      s.craftcommand === 30 ||
      s.craftcommand === 37 ||
      s.craftcommand === 31 ||
      s.craftcommand === 43 ||
      s.craftcommand === 46 ||
      s.craftcommand === 47
    ) {
      text(' ');
      s.pro[1] += 5;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 38) {
      text(' ');
      s.pro[1] += 25;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 39 || s.craftcommand === 45) {
      text(' ');
      s.pro[1] += 50;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 40 || s.craftcommand === 41 || s.craftcommand === 42) {
      text(' ');
      s.pro[1] += 27;
      text(' ');
    }
    text('  ');
    if (s.craftcommand === 48) {
      text(' ');
      s.pro[1] += 25;
      text(' ');
    }
    text(' ');
    if (s.craftcommand >= 1) {
      text(' ');
      if (s.blacksmith >= 75 || s.artisan >= 75) {
        text(' ');
        s.pro[1] += 5;
        text(' ');
      }
      text(' ');
      if (s.blacksmith >= 95 || s.artisan >= 95) {
        text(' ');
        s.pro[1] += 3;
        text(' ');
      }
      text(' ');
      if (t.enh >= 1) {
        s.pro[1] += t.enh;
      }
      text(' ');
    }
    text(' ');
    t.prog = s.pro[1];
    text(' ');
    if (t.prog >= 100) {
      text(' ');
      s.pro[1] = 0;
      text(' ');
      s.addey = s.what;
      text(' ');
      t.craftends = true;
      text(' ');
      t.prog = 0;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.crafta === 2) {
    text('  ');
    if (s.cancelcommand === true) {
      text(' ');
      s.pro[3] = 0;
      text(' ');
      s.pro[2] = 0;
      text(' ');
      delete s.cancelcommand;
      text(' ');
      goto('CraftingStation');
      text(' ');
      delete s.crafta;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 1) {
      text(' ');
      s.pro[3] += 35;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 2) {
      text(' ');
      s.pro[3] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 3) {
      text(' ');
      s.pro[3] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 4) {
      text(' ');
      s.pro[3] += 15;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 5) {
      text(' ');
      s.pro[3] += 10;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 6) {
      text(' ');
      s.pro[3] += 12;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 7) {
      text(' ');
      s.pro[3] += 9;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 8) {
      text(' ');
      s.pro[3] += 5;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 9) {
      text(' ');
      s.pro[3] += 4;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 10) {
      text(' ');
      s.pro[3] += 5;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 11) {
      text(' ');
      s.pro[3] += 25;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 12) {
      text(' ');
      s.pro[3] += 2;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 15) {
      text(' ');
      s.pro[3] += 50;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 16) {
      text(' ');
      s.pro[3] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 17) {
      text(' ');
      s.pro[3] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 19) {
      text(' ');
      s.pro[3] += 100;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 26 || s.craftcommand === 33) {
      text(' ');
      s.pro[3] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 27 || s.craftcommand === 34) {
      text(' ');
      s.pro[3] += 15;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 28 || s.craftcommand === 35) {
      text(' ');
      s.pro[3] += 10;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 29 || s.craftcommand === 36 || s.craftcommand === 31) {
      text(' ');
      s.pro[3] += 5;
      text(' ');
    }
    text(' ');
    if (
      s.craftcommand === 30 ||
      s.craftcommand === 37 ||
      s.craftcommand === 43 ||
      s.craftcommand === 46 ||
      s.craftcommand === 47
    ) {
      text(' ');
      s.pro[3] += 5;
      text(' ');
    }
    text(' ');
    if (s.craftcommand >= 20 && s.craftcommand <= 25) {
      text(' ');
      s.pro[3] += 100;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 44) {
      text(' ');
      s.pro[3] += 100;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 38) {
      text(' ');
      s.pro[3] += 25;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 39 || s.craftcommand === 45) {
      text(' ');
      s.pro[3] += 50;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 40 || s.craftcommand === 41 || s.craftcommand === 42) {
      text(' ');
      s.pro[3] += 27;
      text(' ');
    }
    text('  ');
    if (s.craftcommand === 48) {
      text(' ');
      s.pro[3] += 25;
      text(' ');
    }
    text(' ');
    if (s.craftcommand >= 1) {
      text(' ');
      if (s.blacksmith >= 75 || s.artisan >= 75) {
        text(' ');
        s.pro[3] += 5;
        text(' ');
      }
      text(' ');
      if (s.blacksmith >= 95 || s.artisan >= 95) {
        text(' ');
        s.pro[3] += 3;
        text(' ');
      }
      text(' ');
      if (t.enh >= 1) {
        s.pro[3] += t.enh;
      }
      text(' ');
    }
    text(' ');
    t.prog = s.pro[3];
    text(' ');
    if (t.prog >= 100) {
      text(' ');
      s.pro[3] = 0;
      text(' ');
      s.addey = s.what;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.crafta === 3) {
    text('  ');
    if (s.cancelcommand === true) {
      text(' ');
      s.pro[5] = 0;
      text(' ');
      s.pro[4] = 0;
      text(' ');
      delete s.cancelcommand;
      text(' ');
      goto('CraftingStation');
      text(' ');
      delete s.crafta;
      text(' ');
      t.craftends = true;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 1) {
      text(' ');
      s.pro[5] += 35;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 2) {
      text(' ');
      s.pro[5] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 3) {
      text(' ');
      s.pro[5] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 4) {
      text(' ');
      s.pro[5] += 15;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 5) {
      text(' ');
      s.pro[5] += 10;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 6) {
      text(' ');
      s.pro[5] += 12;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 7) {
      text(' ');
      s.pro[5] += 9;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 8) {
      text(' ');
      s.pro[5] += 5;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 9) {
      text(' ');
      s.pro[5] += 4;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 10) {
      text(' ');
      s.pro[5] += 7;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 11) {
      text(' ');
      s.pro[5] += 25;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 12) {
      text(' ');
      s.pro[5] += 2;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 15) {
      text(' ');
      s.pro[5] += 50;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 16) {
      text(' ');
      s.pro[5] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 17) {
      text(' ');
      s.pro[5] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 26 || s.craftcommand === 33) {
      text(' ');
      s.pro[5] += 20;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 44) {
      text(' ');
      s.pro[5] += 100;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 27 || s.craftcommand === 34) {
      text(' ');
      s.pro[5] += 15;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 28 || s.craftcommand === 35) {
      text(' ');
      s.pro[5] += 10;
      text(' ');
    }
    text(' ');
    if (
      s.craftcommand === 29 ||
      s.craftcommand === 36 ||
      s.craftcommand === 31 ||
      s.craftcommand === 43 ||
      s.craftcommand === 46 ||
      s.craftcommand === 47
    ) {
      text(' ');
      s.pro[5] += 5;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 30 || s.craftcommand === 37) {
      text(' ');
      s.pro[5] += 5;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 38) {
      text(' ');
      s.pro[5] += 25;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 39 || s.craftcommand === 45) {
      text(' ');
      s.pro[5] += 50;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 40 || s.craftcommand === 41 || s.craftcommand === 42) {
      text(' ');
      s.pro[5] += 27;
      text(' ');
    }
    text('  ');
    if (s.craftcommand === 48) {
      text(' ');
      s.pro[5] += 25;
      text(' ');
    }
    text(' ');
    if (s.craftcommand >= 1) {
      text(' ');
      if (s.blacksmith >= 75 || s.artisan >= 75) {
        text(' ');
        s.pro[5] += 5;
        text(' ');
      }
      text(' ');
      if (s.blacksmith >= 95 || s.artisan >= 95) {
        text(' ');
        s.pro[5] += 3;
        text(' ');
      }
      text(' ');
      if (t.enh >= 1) {
        s.pro[5] += t.enh;
      }
      text(' ');
    }
    text(' ');
    t.prog = s.pro[5];
    text(' ');
    if (t.prog >= 100) {
      text(' ');
      s.pro[5] = 0;
      text(' ');
      s.addey = s.what;
      text(' ');
      t.craftends = true;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.crafta === 4) {
    text(' ');
    if (s.craftcommand === 19) {
      text(' ');
      s.pro4 += 100;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 101) {
      text(' ');
      s.pro4 += 100;
      text(' ');
    }
    text(' ');
    if (s.craftcommand >= 20 && s.craftcommand <= 25) {
      text(' ');
      s.pro4 += 100;
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 44) {
      text(' ');
      s.pro4 += 100;
      text(' ');
    }
    text(' ');
    t.prog = s.pro4;
    text(' ');
    if (t.prog >= 100) {
      text(' ');
      s.pro4 = 0;
      text(' ');
      s.addey = s.what;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  t.testy = s.craftcommand;
  text(' ');
  if (s.craftcommand >= 1 && s.crafta >= 1 && s.crafta <= 3) {
    text(' ');
  }
  text('  ');
  if (s.craftcommand >= 1) {
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text(' ');
    s.stampoints -= 2;
    text(' ');
    if (s.craftcommand === 101) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' ');
    }
    text(' ');
    if (s.craftcommand <= 20 && s.craftcommand !== 15 && s.craftcommand !== 16 && t.prog <= 99 && s.effect === true) {
      text(' ');
      audio('smith', 'play');
      text(' ');
    }
    text(' ');
    if (s.craftcommand >= 26 && t.prog <= 99 && s.effect === true) {
      text(' ');
      audio('smith', 'play');
      text(' ');
    }
    text(' ');
    if (s.craftcommand >= 15 && s.craftcommand <= 19 && s.effect === true) {
      text(' ');
      audio('smith', 'play');
      text(' ');
    }
    text(' ');
    if (s.craftcommand >= 1 && t.prog >= 100 && s.effect === true && s.craftcommand !== 19) {
      text(' ');
      audio('equip', 'play');
      text(' ');
    }
    text(' ');
    if (s.craftcommand === 101 && s.effect === true) {
      text(' ');
      audio('goodhack', 'play');
      text(' ');
    }
    text(' ');
    s.noshow = true;
    text(' ');
    include('WeatherTimeEffect');
    text(' ');
  }
  el('div', { class: 'tex18px' }, () => {
    el('center', {}, () => {
      el('div', { class: 'wearholder left' }, () => {
        el('progress', { class: 'wearmeter', value: String(t.prog), min: '0', max: '100' });
      });
      html('<br><br>');
      t.show = true;
      include('CallCraft');
      html('<br><strong>REQUIRED RESOURCES</strong>');
    });
  });
  html('<br>');
  if (s.what === 1) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 1) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/wood.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>WOOD</strong><br>');
            if (s.wood <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.wood >= 1 && s.steel >= 2 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 2;
          s.wood -= 1;
          s.craftcommand = s.what;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 2) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 4) {
              html('<div class="red">5 units</div>');
            } else {
              text('5 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/wood.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>WOOD</strong><br>');
            if (s.wood <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.wood >= 1 && s.steel >= 5 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 5;
          s.wood -= 1;
          s.craftcommand = s.what;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 3) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 2) {
              html('<div class="red">3 units</div>');
            } else {
              text('3 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/wood.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>WOOD</strong><br>');
            if (s.wood <= 1) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.wood >= 2 && s.steel >= 3 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 3;
          s.wood -= 2;
          s.craftcommand = s.what;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 4) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 4 && t.prog <= 0) {
              html('<div class="red">5 units</div>');
            } else {
              text('5 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 3 && t.prog <= 0) {
              html('<div class="red">4 units</div>');
            } else {
              text('4 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.steel >= 4 && s.connect >= 5 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 4;
          s.connect -= 5;
          s.craftcommand = s.what;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 5) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/wood.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>WOOD</strong><br>');
            if (s.wood <= 1 && t.prog <= 0) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 5 && t.prog <= 0) {
              html('<div class="red">6 units</div>');
            } else {
              text('6 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 5 && t.prog <= 0) {
              html('<div class="red">6 units</div>');
            } else {
              text('6 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.steel >= 6 && s.wood >= 2 && t.prog === 0 && s.connect >= 6 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 6;
          s.wood -= 2;
          s.craftcommand = s.what;
          s.connect -= 6;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 6) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/wood.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>WOOD</strong><br>');
            if (s.wood <= 1 && t.prog <= 0) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 4 && t.prog <= 0) {
              html('<div class="red">5 units</div>');
            } else {
              text('5 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 4 && t.prog <= 0) {
              html('<div class="red">5 units</div>');
            } else {
              text('5 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.steel >= 5 && s.wood >= 2 && t.prog === 0 && s.connect >= 5 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 5;
          s.wood -= 2;
          s.craftcommand = s.what;
          s.connect -= 5;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 7) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/durasteel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>DURASTEEL</strong><br>');
            if (s.durasteel <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 5 && t.prog <= 0) {
              html('<div class="red">6 units</div>');
            } else {
              text('6 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 5 && t.prog <= 0) {
              html('<div class="red">6 units</div>');
            } else {
              text('6 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.steel >= 6 && s.durasteel >= 1 && t.prog === 0 && s.connect >= 6 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 6;
          s.durasteel -= 1;
          s.craftcommand = s.what;
          s.connect -= 6;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 8) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/durasteel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>DURASTEEL</strong><br>');
            if (s.durasteel <= 3 && t.prog <= 0) {
              html('<div class="red">4 units</div>');
            } else {
              text('4 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 8 && t.prog <= 0) {
              html('<div class="red">9 units</div>');
            } else {
              text('9 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/pcores.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>POWER CORES</strong><br>');
            if (s.pcores <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 7 && t.prog <= 0) {
              html('<div class="red">8 units</div>');
            } else {
              text('8 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.steel >= 9 && s.durasteel >= 4 && t.prog === 0 && s.connect >= 8 && s.stampoints >= 4 && s.pcores >= 1) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 9;
          s.durasteel -= 4;
          s.craftcommand = s.what;
          s.connect -= 8;
          s.pcores -= 1;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 9) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/durasteel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>DURASTEEL</strong><br>');
            if (s.durasteel <= 4 && t.prog <= 0) {
              html('<div class="red">5 units</div>');
            } else {
              text('5 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 5 && t.prog <= 0) {
              html('<div class="red">6 units</div>');
            } else {
              text('6 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/pcores.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>POWER CORES</strong><br>');
            if (s.pcores <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 7 && t.prog <= 0) {
              html('<div class="red">8 units</div>');
            } else {
              text('8 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.steel >= 6 && s.durasteel >= 5 && s.pcores >= 1 && t.prog === 0 && s.connect >= 8 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 6;
          s.durasteel -= 5;
          s.pcores -= 1;
          s.craftcommand = s.what;
          s.connect -= 8;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 10) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/durasteel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>DURASTEEL</strong><br>');
            if (s.durasteel <= 1 && t.prog <= 0) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 1 && t.prog <= 0) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/aenergy.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>ENERGY CELLS</strong><br>');
            if (s.aenergy <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 1 && t.prog <= 0) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.steel >= 2 && s.durasteel >= 2 && s.aenergy >= 1 && t.prog === 0 && s.connect >= 2 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 2;
          s.durasteel -= 2;
          s.aenergy -= 1;
          s.craftcommand = s.what;
          s.connect -= 2;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 11) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 4 && t.prog <= 0) {
              html('<div class="red">5 units</div>');
            } else {
              text('5 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 8 && t.prog <= 0) {
              html('<div class="red">9 units</div>');
            } else {
              text('9 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.steel >= 5 && t.prog === 0 && s.connect >= 9 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 5;
          s.craftcommand = s.what;
          s.connect -= 9;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 12) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/durasteel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>DURASTEEL</strong><br>');
            if (s.durasteel <= 7 && t.prog <= 0) {
              html('<div class="red">8 units</div>');
            } else {
              text('8 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 1 && t.prog <= 0) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 1 && t.prog <= 0) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.steel >= 2 && s.durasteel >= 8 && t.prog === 0 && s.connect >= 2 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 2;
          s.durasteel -= 8;
          s.craftcommand = s.what;
          s.connect -= 2;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 15) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/nanites.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>NANITES</strong><br>');
            if (s.nanites <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/injectors.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>INJECTORS</strong><br>');
            if (s.injectors <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.nanites >= 1 && s.injectors >= 1 && t.prog === 0 && s.connect >= 1 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.nanites -= 1;
          s.injectors -= 1;
          s.craftcommand = s.what;
          s.connect -= 1;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 16) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/nanites.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>NANITES</strong><br>');
            if (s.nanites <= 1 && t.prog <= 0) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 1 && t.prog <= 0) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/tendstims.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>TENDSTIMS</strong><br>');
            if (s.ownstimb <= 1 && t.prog <= 0) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 2 && t.prog <= 0) {
              html('<div class="red">3 units</div>');
            } else {
              text('3 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.steel >= 2 && s.ownstimb >= 2 && s.nanites >= 2 && t.prog === 0 && s.connect >= 3 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 2;
          s.nanites -= 2;
          s.ownstimb -= 2;
          s.craftcommand = s.what;
          s.connect -= 3;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 17) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/durasteel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>DURASTEEL</strong><br>');
            if (s.durasteel <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/aenergy.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>ENERGY CELLS</strong><br>');
            if (s.aenergy <= 1 && t.prog <= 0) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 2 && t.prog <= 0) {
              html('<div class="red">3 units</div>');
            } else {
              text('3 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.durasteel >= 1 && s.aenergy >= 2 && t.prog === 0 && s.connect >= 3 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.durasteel -= 1;
          s.aenergy -= 2;
          s.craftcommand = s.what;
          s.connect -= 3;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 19) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/scrap.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>SCRAP METAL</strong><br>');
            if (s.scrap <= 1) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.connect >= 1 && s.scrap >= 2 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.scrap -= 2;
          s.connect -= 1;
          s.craftcommand = s.what;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 101) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/aenergy.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>ENERGY CELLS</strong><br>');
            if (s.aenergy <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 1 && t.prog <= 0) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.steel >= 2 && s.aenergy >= 1 && t.prog === 0 && s.resadd === undefined && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 2;
          s.aenergy -= 1;
          s.craftcommand = s.what;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what >= 20 && s.what <= 24) {
    el('div', { class: 'row ulvendorhalf center padd80right padd80left' }, () => {
      el('div', { class: 'resholder' }, () => {
        if (s.ammocraft !== 1) {
          link('x1', 'CraftingStation', () => {
            s.ammocraft = 1;
          });
        } else {
          html('<p class="ulvendorhalfiown">x1</p>');
        }
      });
      el('div', { class: 'resholder' }, () => {
        if (s.ammocraft !== 10) {
          link('x10', 'CraftingStation', () => {
            s.ammocraft = 10;
          });
        } else {
          html('<p class="ulvendorhalfiown">x10</p>');
        }
      });
      el('div', { class: 'resholder' }, () => {
        if (s.ammocraft !== 100) {
          link('x100', 'CraftingStation', () => {
            s.ammocraft = 100;
          });
        } else {
          html('<p class="ulvendorhalfiown">x100</p>');
        }
      });
    });
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect < s.ammocraft && t.prog <= 0) {
              el('div', { class: 'red' }, () => {
                show(s.ammocraft, '$ammocraft');
                text(' units');
              });
            } else {
              show(s.ammocraft, '$ammocraft');
              text(' units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/gpow.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>GUNPOWDER</strong><br>');
            if (s.gpow < s.ammocraft && t.prog <= 0) {
              el('div', { class: 'red' }, () => {
                show(s.ammocraft, '$ammocraft');
                text(' units');
              });
            } else {
              show(s.ammocraft, '$ammocraft');
              text(' units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.gpow >= s.ammocraft && s.connect >= s.ammocraft && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.gpow -= s.ammocraft;
          s.connect -= s.ammocraft;
          s.craftcommand = s.what;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 25) {
    if (s.ammocraft === 1 || s.durneed === undefined) {
      s.ammocraft = 10;
    }
    if (s.durneed === undefined) {
      s.durneed = 1;
      s.magadd = 20;
    }
    if (s.durneed === undefined) {
      s.durneed = 1;
      s.magadd = 20;
    }
    if (s.ammocraft === 10) {
      s.magadd = 20;
      s.durneed = 1;
    }
    if (s.ammocraft === 100) {
      s.magadd = 200;
      s.durneed = 10;
    }
    el('div', { class: 'row ulvendorhalf center padd80right padd80left' }, () => {
      el('div', { class: 'resholder' }, () => {
        if (s.ammocraft !== 10) {
          link('x20', 'CraftingStation', () => {
            s.ammocraft = 10;
            s.durneed = 1;
            s.magadd = 20;
          });
        } else {
          html('<p class="ulvendorhalfiown">x20</p>');
        }
      });
      el('div', { class: 'resholder' }, () => {
        if (s.ammocraft !== 100) {
          link('x200', 'CraftingStation', () => {
            s.ammocraft = 100;
            s.durneed = 10;
            s.magadd = 200;
          });
        } else {
          html('<p class="ulvendorhalfiown">x200</p>');
        }
      });
    });
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect < s.ammocraft && t.prog <= 0) {
              el('div', { class: 'red' }, () => {
                show(s.ammocraft, '$ammocraft');
                text(' units');
              });
            } else {
              show(s.ammocraft, '$ammocraft');
              text(' units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/durasteel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>DURASTEEL</strong><br>');
            if (s.durasteel < s.durneed && t.prog <= 0) {
              el('div', { class: 'red' }, () => {
                show(s.durneed, '$durneed');
                text(' units');
              });
            } else {
              show(s.durneed, '$durneed');
              text(' units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.durasteel >= s.durneed && s.connect >= s.ammocraft && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.durasteel -= s.durneed;
          s.connect -= s.ammocraft;
          s.craftcommand = s.what;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 26) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/textile.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>TEXTILE</strong><br>');
            if (s.ownpadded !== true) {
              text(' ');
              if (s.textile <= 5 && t.prog <= 0) {
                html('<div class="red">6 units</div>');
              } else {
                text('6 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.textile <= 1 && t.prog <= 0) {
                html('<div class="red">2 units</div>');
              } else {
                text('2 units');
              }
              text(' ');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.ownpadded !== true) {
              text(' ');
              if (s.connect <= 4 && t.prog <= 0) {
                html('<div class="red">5 units</div>');
              } else {
                text('5 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.connect <= 0 && t.prog <= 0) {
                html('<div class="red">1 unit</div>');
              } else {
                text('1 unit');
              }
              text(' ');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.ownpadded !== true) {
        text(' ');
        if (s.textile >= 6 && t.prog === 0 && s.connect >= 5 && s.stampoints >= 4) {
          link('Begin!', 'CraftingStation', () => {
            s.textile -= 6;
            s.craftcommand = s.what;
            s.connect -= 5;
          });
        } else {
          t.nores = true;
        }
        text(' ');
      }
      text(' ');
      if (s.textile >= 2 && s.connect >= 1 && s.stampoints >= 4 && s.ownpadded === true && s.paddedsoak <= 2) {
        link('Repair!', 'CraftingStation', () => {
          s.textile -= 2;
          s.connect -= 1;
          s.paddedsoak = 3;
          s.repairtext = true;
        });
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
    if (s.repairtext === true) {
      html('<br><br><center><strong>ARMOR REPAIRED!</strong></center>');
      delete s.repairtext;
    }
    text('  ');
  }
  text(' ');
  if (s.what === 27) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/leather.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>LEATHER</strong><br>');
            if (s.ownleather !== true) {
              text(' ');
              if (s.leather <= 8 && t.prog <= 0) {
                html('<div class="red">9 units</div>');
              } else {
                text('9 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.leather <= 2 && t.prog <= 0) {
                html('<div class="red">3 units</div>');
              } else {
                text('3 units');
              }
              text(' ');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.ownleather !== true) {
              text(' ');
              if (s.connect <= 6 && t.prog <= 0) {
                html('<div class="red">7 units</div>');
              } else {
                text('7 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.connect <= 2 && t.prog <= 0) {
                html('<div class="red">3 units</div>');
              } else {
                text('3 units');
              }
              text(' ');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.ownleather !== true) {
        text(' ');
        if (s.leather >= 9 && t.prog === 0 && s.connect >= 7 && s.stampoints >= 4) {
          link('Begin!', 'CraftingStation', () => {
            s.leather -= 9;
            s.craftcommand = s.what;
            s.connect -= 7;
          });
        } else {
          t.nores = true;
        }
        text(' ');
      }
      text(' ');
      if (s.leather >= 3 && s.connect >= 3 && s.stampoints >= 4 && s.ownleather === true && s.leathersoak <= 9) {
        link('Repair!', 'CraftingStation', () => {
          s.leather -= 3;
          s.connect -= 3;
          s.leathersoak = 10;
          s.repairtext = true;
        });
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
    if (s.repairtext === true) {
      html('<br><br><center><strong>ARMOR REPAIRED!</strong></center>');
      delete s.repairtext;
    }
    text('  ');
  }
  text(' ');
  if (s.what === 28) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/leather.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>LEATHER</strong><br>');
            if (s.ownhleather !== true) {
              text(' ');
              if (s.leather <= 11 && t.prog <= 0) {
                html('<div class="red">12 units</div>');
              } else {
                text('12 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.leather <= 3 && t.prog <= 0) {
                html('<div class="red">4 units</div>');
              } else {
                text('4 units');
              }
              text(' ');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.ownhleather !== true) {
              text(' ');
              if (s.steel <= 1 && t.prog <= 0) {
                html('<div class="red">2 units</div>');
              } else {
                text('2 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.steel <= 0 && t.prog <= 0) {
                html('<div class="red">1 unit</div>');
              } else {
                text('1 unit');
              }
              text(' ');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.ownhleather !== true) {
              text(' ');
              if (s.connect <= 8 && t.prog <= 0) {
                html('<div class="red">9 units</div>');
              } else {
                text('9 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.connect <= 2 && t.prog <= 0) {
                html('<div class="red">3 units</div>');
              } else {
                text('3 units');
              }
              text(' ');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.ownhleather !== true) {
        text(' ');
        if (s.leather >= 12 && t.prog === 0 && s.connect >= 9 && s.steel >= 2 && s.stampoints >= 4) {
          link('Begin!', 'CraftingStation', () => {
            s.leather -= 12;
            s.craftcommand = s.what;
            s.connect -= 9;
            s.steel -= 2;
          });
        } else {
          t.nores = true;
        }
        text(' ');
      }
      text(' ');
      if (
        s.leather >= 4 &&
        s.connect >= 3 &&
        s.steel >= 1 &&
        s.stampoints >= 4 &&
        s.ownhleather === true &&
        s.hleathersoak <= 13
      ) {
        link('Repair!', 'CraftingStation', () => {
          s.leather -= 4;
          s.connect -= 3;
          s.steel -= 1;
          s.hleathersoak = 14;
          s.repairtext = true;
        });
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
    if (s.repairtext === true) {
      html('<br><br><center><strong>ARMOR REPAIRED!</strong></center>');
      delete s.repairtext;
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      s.stampoints -= 3;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.what === 29) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/textile.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>TEXTILES</strong><br>');
            if (s.owncombat !== true) {
              text(' ');
              if (s.textile <= 4 && t.prog <= 0) {
                html('<div class="red">5 units</div>');
              } else {
                text('5 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.textile <= 2 && t.prog <= 0) {
                html('<div class="red">3 units</div>');
              } else {
                text('3 units');
              }
              text(' ');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.owncombat !== true) {
              text(' ');
              if (s.steel <= 7 && t.prog <= 0) {
                html('<div class="red">8 units</div>');
              } else {
                text('8 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.steel <= 2 && t.prog <= 0) {
                html('<div class="red">3 units</div>');
              } else {
                text('3 units');
              }
              text(' ');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.owncombat !== true) {
              text(' ');
              if (s.connect <= 14 && t.prog <= 0) {
                html('<div class="red">15 units</div>');
              } else {
                text('15 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.connect <= 6 && t.prog <= 0) {
                html('<div class="red">7 units</div>');
              } else {
                text('7 units');
              }
              text(' ');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.owncombat !== true) {
        text(' ');
        if (s.textile >= 5 && t.prog === 0 && s.connect >= 8 && s.steel >= 8 && s.stampoints >= 4) {
          link('Begin!', 'CraftingStation', () => {
            s.textile -= 5;
            s.craftcommand = s.what;
            s.connect -= 8;
            s.steel -= 8;
          });
        } else {
          t.nores = true;
        }
        text(' ');
      }
      text(' ');
      if (
        s.textile >= 3 &&
        s.connect >= 7 &&
        s.steel >= 3 &&
        s.stampoints >= 4 &&
        s.owncombat === true &&
        s.combatsoak <= 20
      ) {
        link('Repair!', 'CraftingStation', () => {
          s.textile -= 3;
          s.connect -= 7;
          s.steel -= 3;
          s.combatsoak = 21;
          s.repairtext = true;
        });
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
    if (s.repairtext === true) {
      html('<br><br><center><strong>ARMOR REPAIRED!</strong></center>');
      delete s.repairtext;
    }
    text('  ');
  }
  text(' ');
  if (s.what === 30) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/textile.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>TEXTILES</strong><br>');
            if (s.ownduraplate !== true) {
              text(' ');
              if (s.textile <= 5 && t.prog <= 0) {
                html('<div class="red">6 units</div>');
              } else {
                text('6 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.textile <= 2 && t.prog <= 0) {
                html('<div class="red">3 units</div>');
              } else {
                text('3 units');
              }
              text(' ');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.ownduraplate !== true) {
              text(' ');
              if (s.steel <= 4 && t.prog <= 0) {
                html('<div class="red">5 units</div>');
              } else {
                text('5 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.steel <= 1 && t.prog <= 0) {
                html('<div class="red">2 units</div>');
              } else {
                text('2 units');
              }
              text(' ');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/durasteel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>DURASTEEL</strong><br>');
            if (s.ownduraplate !== true) {
              text(' ');
              if (s.durasteel <= 8 && t.prog <= 0) {
                html('<div class="red">9 units</div>');
              } else {
                text('9 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.durasteel <= 1 && t.prog <= 0) {
                html('<div class="red">2 units</div>');
              } else {
                text('2 units');
              }
              text(' ');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.ownduraplate !== true) {
              text(' ');
              if (s.connect <= 14 && t.prog <= 0) {
                html('<div class="red">15 units</div>');
              } else {
                text('15 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.connect <= 4 && t.prog <= 0) {
                html('<div class="red">5 units</div>');
              } else {
                text('5 units');
              }
              text(' ');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.ownduraplate !== true) {
        text(' ');
        if (
          s.textile >= 6 &&
          s.durasteel >= 9 &&
          t.prog === 0 &&
          s.connect >= 15 &&
          s.steel >= 5 &&
          s.stampoints >= 4
        ) {
          link('Begin!', 'CraftingStation', () => {
            s.textile -= 6;
            s.durasteel -= 9;
            s.craftcommand = s.what;
            s.connect -= 15;
            s.steel -= 5;
          });
        } else {
          t.nores = true;
        }
        text(' ');
      }
      text(' ');
      if (
        s.textile >= 3 &&
        s.durasteel >= 2 &&
        s.connect >= 5 &&
        s.steel >= 2 &&
        s.stampoints >= 4 &&
        s.ownduraplate === true &&
        s.durasoak <= 34
      ) {
        link('Repair!', 'CraftingStation', () => {
          s.textile -= 3;
          s.durasteel -= 2;
          s.connect -= 5;
          s.steel -= 2;
          s.durasoak = 35;
          s.repairtext = true;
        });
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
    if (s.repairtext === true) {
      html('<br><br><center><strong>ARMOR REPAIRED!</strong></center>');
      delete s.repairtext;
    }
    text('  ');
  }
  text(' ');
  if (s.what === 31) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/hulcparts.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>H.U.L.C. PARTS</strong><br>');
            if (s.ownhulc !== true) {
              text(' ');
              if (s.ownhulcparts <= 14 && t.prog <= 0) {
                html('<div class="red">15 units</div>');
              } else {
                text('15 units');
              }
              text(' ');
            } else {
              text(' ');
              if (s.ownhulcparts <= 0 && t.prog <= 0) {
                html('<div class="red">1 unit</div>');
              } else {
                text('1 unit');
              }
              text(' ');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/pcores.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>POWER CORES</strong><br>');
            if (s.ownhulc !== true) {
              text(' ');
              if (s.pcores <= 4 && t.prog <= 0) {
                html('<div class="red">5 units</div>');
              } else {
                text('5 units');
              }
              text(' ');
            } else {
              text(' 0 units ');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.ownhulc !== true) {
        text(' ');
        if (s.ownhulcparts >= 15 && t.prog === 0 && s.pcores >= 5 && s.stampoints >= 4) {
          link('Begin!', 'CraftingStation', () => {
            s.ownhulcparts -= 15;
            s.pcores -= 5;
            s.craftcommand = s.what;
          });
        } else {
          t.nores = true;
        }
        text(' ');
      }
      text(' ');
      if (s.ownhulcparts >= 1 && s.stampoints >= 4 && s.ownhulc === true && s.hulcsoak <= 49) {
        link('Repair!', 'CraftingStation', () => {
          s.ownhulcparts -= 1;
          s.hulcsoak = 50;
          s.repairtext = true;
        });
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
    if (s.repairtext === true) {
      html('<br><br><center><strong>ARMOR REPAIRED!</strong></center>');
      delete s.repairtext;
    }
    text('  ');
  }
  text(' ');
  if (s.what === 32) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/nanites.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>NANITES</strong><br>');
            if (s.nanites <= 299 && t.prog <= 0) {
              html('<div class="red">300 units</div>');
            } else {
              text('300 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/durasteel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>DURASTEEL</strong><br>');
            if (s.ownwega === true) {
              text(' ');
              if (s.durasteel <= 1 && t.prog <= 0) {
                html('<div class="red">2 units</div>');
              } else {
                text('2 units');
              }
              text(' ');
            } else {
              text(' 0 units ');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.nanites >= 300 && s.stampoints >= 4 && s.ownwega === true && s.wegasoak <= 42 && s.durasteel >= 2) {
        link('Repair!', 'CraftingStation', () => {
          s.nanites -= 300;
          s.wegasoak = 43;
          s.repairtext = true;
          s.durasteel -= 2;
        });
      }
    });
    if (s.repairtext === true) {
      html('<br><br><center><strong>ARMOR REPAIRED!</strong></center>');
      delete s.repairtext;
    }
    text('  ');
  }
  text(' ');
  if (s.what === 33) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/textile.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>TEXTILES</strong><br>');
            if (s.textile <= 5 && t.prog <= 0) {
              html('<div class="red">6 units</div>');
            } else {
              text('6 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 4 && t.prog <= 0) {
              html('<div class="red">5 units</div>');
            } else {
              text('5 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.textile >= 6 && s.connect >= 5 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.textile -= 6;
          s.craftcommand = s.what;
          s.connect -= 5;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 34) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/leather.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>LEATHER</strong><br>');
            if (s.leather <= 8 && t.prog <= 0) {
              html('<div class="red">9 units</div>');
            } else {
              text('9 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 6 && t.prog <= 0) {
              html('<div class="red">7 units</div>');
            } else {
              text('7 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.leather >= 9 && s.connect >= 7 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.leather -= 9;
          s.craftcommand = s.what;
          s.connect -= 7;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 35) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/leather.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>LEATHER</strong><br>');
            if (s.leather <= 11 && t.prog <= 0) {
              html('<div class="red">12 units</div>');
            } else {
              text('12 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 1 && t.prog <= 0) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 8 && t.prog <= 0) {
              html('<div class="red">9 units</div>');
            } else {
              text('9 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.leather >= 12 && s.steel >= 2 && s.connect >= 9 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.leather -= 12;
          s.steel -= 2;
          s.craftcommand = s.what;
          s.connect -= 9;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 36) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/textile.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>TEXTILES</strong><br>');
            if (s.textile <= 4 && t.prog <= 0) {
              html('<div class="red">5 units</div>');
            } else {
              text('5 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 7 && t.prog <= 0) {
              html('<div class="red">8 units</div>');
            } else {
              text('8 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 14 && t.prog <= 0) {
              html('<div class="red">15 units</div>');
            } else {
              text('15 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.textile >= 5 && s.steel >= 8 && s.connect >= 15 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.textile -= 5;
          s.steel -= 8;
          s.craftcommand = s.what;
          s.connect -= 15;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 37) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/textile.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>TEXTILES</strong><br>');
            if (s.textile <= 5 && t.prog <= 0) {
              html('<div class="red">6 units</div>');
            } else {
              text('6 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/durasteel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>DURASTEEL</strong><br>');
            if (s.durasteel <= 8 && t.prog <= 0) {
              html('<div class="red">9 units</div>');
            } else {
              text('9 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 4 && t.prog <= 0) {
              html('<div class="red">5 units</div>');
            } else {
              text('5 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 14 && t.prog <= 0) {
              html('<div class="red">15 units</div>');
            } else {
              text('15 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.textile >= 6 && s.steel >= 5 && s.durasteel >= 9 && s.connect >= 15 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.textile -= 6;
          s.steel -= 5;
          s.durasteel -= 9;
          s.craftcommand = s.what;
          s.connect -= 15;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 38) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/leather.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>LEATHER</strong><br>');
            if (s.leather <= 1 && t.prog <= 0) {
              html('<div class="red">2 units</div>');
            } else {
              text('2 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 7 && t.prog <= 0) {
              html('<div class="red">8 units</div>');
            } else {
              text('8 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.connect >= 8 && s.leather >= 2 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.leather -= 2;
          s.craftcommand = s.what;
          s.connect -= 8;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 39) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/leather.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>LEATHER</strong><br>');
            if (s.leather <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/wood.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>WOOD</strong><br>');
            if (s.wood <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.wood >= 1 && s.leather >= 1 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.leather -= 1;
          s.craftcommand = s.what;
          s.wood -= 1;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 40) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/leather.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>LEATHER</strong><br>');
            if (s.leather <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.steel >= 1 && s.leather >= 1 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.steel -= 1;
          s.craftcommand = s.what;
          s.leather -= 1;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 41) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/gold.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>GOLD</strong><br>');
            if (s.gold <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.gold >= 1 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.gold -= 1;
          s.craftcommand = s.what;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 42) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/wood.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>WOOD</strong><br>');
            if (s.wood <= 2 && t.prog <= 0) {
              html('<div class="red">3 units</div>');
            } else {
              text('3 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/steel.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>STEEL</strong><br>');
            if (s.steel <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.wood >= 3 && s.steel >= 1 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.wood -= 3;
          s.craftcommand = s.what;
          s.steel -= 1;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 43) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/hulcparts.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>H.U.L.C. PARTS</strong><br>');
            if (s.ownhulcparts <= 14 && t.prog <= 0) {
              html('<div class="red">15 units</div>');
            } else {
              text('15 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/pcores.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>POWER CORES</strong><br>');
            if (s.pcores <= 4) {
              html('<div class="red">5 units</div>');
            } else {
              text('5 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.ownhulcparts >= 15 && s.pcores >= 5 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.ownhulcparts -= 15;
          s.pcores -= 5;
          s.craftcommand = s.what;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 44) {
    el('div', { class: 'row ulvendorhalf center padd80right padd80left' }, () => {
      el('div', { class: 'resholder' }, () => {
        if (s.ammocraft !== 1) {
          link('x1', 'CraftingStation', () => {
            s.ammocraft = 1;
          });
        } else {
          html('<p class="ulvendorhalfiown">x1</p>');
        }
      });
      el('div', { class: 'resholder' }, () => {
        if (s.ammocraft !== 10) {
          link('x10', 'CraftingStation', () => {
            s.ammocraft = 10;
          });
        } else {
          html('<p class="ulvendorhalfiown">x10</p>');
        }
      });
      el('div', { class: 'resholder' }, () => {
        if (s.ammocraft !== 100) {
          link('x100', 'CraftingStation', () => {
            s.ammocraft = 100;
          });
        } else {
          html('<p class="ulvendorhalfiown">x100</p>');
        }
      });
    });
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect < s.ammocraft && t.prog <= 0) {
              el('div', { class: 'red' }, () => {
                show(s.ammocraft, '$ammocraft');
                text(' units');
              });
            } else {
              show(s.ammocraft, '$ammocraft');
              text(' units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/wood.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>WOOD</strong><br>');
            if (s.wood < s.ammocraft && t.prog <= 0) {
              el('div', { class: 'red' }, () => {
                show(s.ammocraft, '$ammocraft');
                text(' units');
              });
            } else {
              show(s.ammocraft, '$ammocraft');
              text(' units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.wood >= s.ammocraft && s.connect >= s.ammocraft && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.wood -= s.ammocraft;
          s.connect -= s.ammocraft;
          s.craftcommand = s.what;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 45) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/leather.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>LEATHER</strong><br>');
            if (s.leather <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/wood.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>WOOD</strong><br>');
            if (s.wood <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.wood >= 1 && s.leather >= 1 && t.prog === 0 && s.stampoints >= 4) {
        link('Begin!', 'CraftingStation', () => {
          s.leather -= 1;
          s.craftcommand = s.what;
          s.wood -= 1;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 46) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/gold.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>GOLD</strong><br>');
            if (s.gold <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/embryl.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>EMBRYL</strong><br>');
            if (s.embryl <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.gold >= 1 && t.prog === 0 && s.stampoints >= 4 && s.embryl >= 1) {
        link('Begin!', 'CraftingStation', () => {
          s.gold -= 1;
          s.embryl -= 1;
          s.craftcommand = s.what;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 47) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/gold.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>GOLD</strong><br>');
            if (s.gold <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/diamond.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>DIAMOND</strong><br>');
            if (s.diamond <= 0 && t.prog <= 0) {
              html('<div class="red">1 unit</div>');
            } else {
              text('1 unit');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.gold >= 1 && t.prog === 0 && s.stampoints >= 4 && s.diamond >= 1) {
        link('Begin!', 'CraftingStation', () => {
          s.gold -= 1;
          s.diamond -= 1;
          s.craftcommand = s.what;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.what === 48) {
    el('div', { class: 'row padd80left padd80right' }, () => {
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/embryl.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>EMBRYL</strong><br>');
            if (s.embryl <= 2 && t.prog <= 0) {
              html('<div class="red">3 units</div>');
            } else {
              text('3 units');
            }
          });
        });
      });
      el('div', { class: 'resholder' }, () => {
        image(s.imgpath + 'Stuff/Materials/connect.png');
        el('div', { class: 'tex12px future' }, () => {
          el('center', {}, () => {
            html('<strong>FASTENERS</strong><br>');
            if (s.connect <= 2 && t.prog <= 0) {
              html('<div class="red">3 units</div>');
            } else {
              text('3 units');
            }
          });
        });
      });
    });
    el('div', { class: 'lowbottom2 ulvendor' }, () => {
      if (s.embryl >= 3 && t.prog === 0 && s.stampoints >= 4 && s.connect >= 3) {
        link('Begin!', 'CraftingStation', () => {
          s.embryl -= 3;
          s.connect -= 3;
          s.craftcommand = s.what;
        });
      } else {
        t.nores = true;
      }
      text(' ');
      if (t.prog >= 1 && t.prog <= 99 && s.stampoints >= 4) {
        link('Continue', 'CraftingStation', () => {
          s.craftcommand = s.what;
        });
      }
    });
  }
  text(' ');
  if (s.stampoints <= 3 && s.addey === undefined) {
    html('<div class="lowbottom5 red"> <strong>STAMINA POINTS LOW!<br>  CRAFTING DISABLED!</strong> </div>');
  }
  text(' ');
  if (t.nores === true && t.prog === 0) {
    html('<div class="lowbottom2"> <p class="ulvendorown">Begin!</p> </div>');
  }
  text(' ');
  if (t.prog <= 0 && s.crafta !== 4) {
    el('div', { class: 'cancelpro ulsmall' }, () => {
      link('Cancel', 'CraftingStation', () => {
        s.cancelcommand = true;
      });
    });
  }
  html('<br><br><br>');
  el('div', { class: 'craftbot' }, () => {
    if (s.addey >= 1) {
      text('  ');
      t.rann = random(1, 96);
      text(' ');
      if (s.addey <= 12 && s.blacksmith <= 29) {
        t.rann -= 3;
      }
      text(' ');
      if (s.addey <= 12 && s.blacksmith <= 59) {
        t.rann -= 1;
      }
      text(' ');
      if (s.addey <= 12 && s.blacksmith >= 80) {
        t.rann += 2;
      }
      text(' ');
      if (s.blacksmith <= 24) {
        t.rann -= 5;
      }
      text(' ');
      if (s.blacksmith <= 29) {
        t.rann -= 2;
      }
      text(' ');
      if (s.blacksmith <= 49) {
        t.rann -= 2;
      }
      text(' ');
      if (s.addey >= 5 && s.addey <= 7 && s.blacksmith <= 79) {
        t.rann -= 5;
      }
      text(' ');
      if (s.addey >= 7 && s.addey <= 10 && s.blacksmith <= 99) {
        t.rann -= 2;
      }
      text(' ');
      if (s.addey >= 7 && s.addey <= 10 && s.blacksmith <= 49) {
        t.rann -= 12;
      }
      text(' ');
      if (s.addey === 9 && s.blacksmith <= 79) {
        t.rann -= 10;
      }
      text(' ');
      if (s.addey === 9 && s.blacksmith <= 99) {
        t.rann -= 10;
      }
      text(' ');
      if (s.addey === 12 && s.blacksmith <= 99) {
        t.rann -= 10;
      }
      text(' ');
      if (s.addey === 29 || s.addey === 30) {
        t.rann -= 2;
      }
      text(' ');
      if (t.rann <= 5 && s.addey !== 101 && s.blacksmith <= 129 && s.addey !== 45) {
        t.black = true;
        html('<br>');
        el('div', { class: 'green' }, () => {
          if (s.addey <= 18 || s.addey >= 28) {
            el('strong', {}, () => {
              text('Your Blacksmithing skill has increased (+1)!');
              s.blacksmith += 1;
            });
          }
        });
        html('<br><br>');
      }
      text(' ');
      t.rann2 = random(1, 96);
      text(' ');
      if (s.artisan <= 19) {
        t.rann2 -= 3;
      }
      text(' ');
      if (s.artisan <= 29) {
        t.rann2 -= 3;
      }
      text(' ');
      if (s.artisan <= 49) {
        t.rann2 -= 2;
      }
      text(' ');
      if (s.artisan <= 69) {
        t.rann2 -= 1;
      }
      text(' ');
      if (s.artisan >= 80) {
        t.rann2 += 2;
      }
      text(' ');
      if (s.addey === 41 || s.addey === 30) {
        t.rann2 -= 2;
      }
      text(' ');
      if (s.addey === 9) {
        t.rann2 -= 10;
      }
      text(' ');
      if (s.addey === 17) {
        t.rann2 -= 5;
      }
      text(' ');
      if (t.rann2 <= 5 && t.black !== true && s.artisan <= 129) {
        html('<br>');
        el('div', { class: 'green' }, () => {
          if (s.addey <= 18 || s.addey >= 38 || s.addey === 30) {
            el('strong', {}, () => {
              text('Your Artisan skill has increased (+1)!');
              s.artisan += 1;
            });
          }
        });
        html('<br><br>');
      }
      text(' ');
      el('strong', {}, () => {
        text(' ');
        if (s.addey === 1) {
          text('(x1) COMBAT KNIFE');
        }
        text(' ');
        if (s.addey === 2) {
          text('(x1) SWORD');
        }
        text(' ');
        if (s.addey === 3) {
          text('(x1) CROSSBOW');
        }
        text(' ');
        if (s.addey === 4) {
          text('(x1) PISTOL');
        }
        text(' ');
        if (s.addey === 5) {
          text('(x1) RIFLE');
        }
        text(' ');
        if (s.addey === 6) {
          text('(x1) SHOTGUN');
        }
        text(' ');
        if (s.addey === 7) {
          text('(x1) AUTOMATIC RIFLE');
        }
        text(' ');
        if (s.addey === 8) {
          text('(x1) COILGUN');
        }
        text(' ');
        if (s.addey === 9) {
          text('(x1) PLASMA RIFLE');
          s.ownplasma += 1;
        }
        text(' ');
        if (s.addey === 10) {
          text('(x1) POWER KATANA');
          s.ownpowerkatana += 1;
        }
        text(' ');
        if (s.addey === 11) {
          text('(x1) PIPE GUN');
          s.ownprifle += 1;
        }
        text(' ');
        if (s.addey === 12) {
          text('(x1) GREAT SWORD');
          s.owngsword += 1;
        }
        text(' ');
        if (s.addey === 15) {
          text('(x1) TENDSTIM');
          s.ownstimb += 1;
        }
        text(' ');
        if (s.addey === 16) {
          text("(x1) DOCTOR'S KIT");
          s.owndoctor += 1;
        }
        text(' ');
        if (s.addey === 17) {
          text('(x1) POWER CORE');
          s.pcores += 1;
        }
        text(' ');
        if (s.addey === 26) {
          text('(x1) PADDED ARMOR');
          s.ownpadded = true;
          s.paddedsoak = 3;
          t.delar = true;
        }
        text(' ');
        if (s.addey === 27) {
          text('(x1) LEATHER ARMOR');
          s.ownleather = true;
          s.leathersoak = 9;
          t.delar = true;
        }
        text(' ');
        if (s.addey === 28) {
          text('(x1) H. LEATHER ARMOR');
          s.ownhleather = true;
          s.hleathersoak = 14;
          t.delar = true;
        }
        text(' ');
        if (s.addey === 29) {
          text('(x1) COMBAT ARMOR');
          s.owncombat = true;
          s.combatsoak = 21;
          t.delar = true;
        }
        text(' ');
        if (s.addey === 30) {
          text('(x1) DURAPLATE ARMOR');
          s.ownduraplate = true;
          s.durasoak = 35;
          t.delar = true;
        }
        text(' ');
        if (s.addey === 31) {
          text('(x1) H.U.L.C. ARMOR');
          s.ownhulc = true;
          s.hulcsoak = 50;
          s.hulcmaxsoak = 50;
          t.delar = true;
        }
        text(' ');
        if (s.addey === 33) {
          text('(x1) PADDED ARMOR (S)');
          s.ownslpadded += 1;
        }
        text(' ');
        if (s.addey === 34) {
          text('(x1) LEATHER ARMOR (S)');
          s.ownslleather += 1;
        }
        text(' ');
        if (s.addey === 35) {
          text('(x1) H. LEATHER ARMOR (S)');
          s.ownslhleather += 1;
        }
        text(' ');
        if (s.addey === 36) {
          text('(x1) COMBAT ARMOR (S)');
          s.ownslcombat += 1;
        }
        text(' ');
        if (s.addey === 37) {
          text('(x1) DURAPLATE ARMOR (S)');
          s.ownslduraplate += 1;
        }
        text(' ');
        if (s.addey === 38) {
          text('(x1) SLAVE HARNESS');
          s.ownharness2 += 1;
        }
        text(' ');
        if (s.addey === 39) {
          text('(x1) WHIPPING CANE');
          s.ownwhipstick += 1;
        }
        text(' ');
        if (s.addey === 40) {
          text('(x1) COMMON NECKLACE');
          s.ownnecklace1 += 1;
        }
        text(' ');
        if (s.addey === 41) {
          text('(x1) GOLD NECKLACE');
          s.ownnecklace3 += 1;
        }
        text(' ');
        if (s.addey === 42) {
          text('(x1) SPEAR');
          s.ownspear += 1;
        }
        text(' ');
        if (s.addey === 43) {
          text('(x1) H.U.L.C. ARMOR (S)');
          s.ownslhulc += 1;
        }
        text(' ');
        if (s.addey === 45) {
          text('(x1) COMBAT STAFF');
          s.ownstaff += 1;
        }
        text(' ');
        if (s.addey === 46) {
          text('(x1) EMBRYL NECKLACE');
          s.ownnecklace5 += 1;
        }
        text(' ');
        if (s.addey === 47) {
          text('(x1) DIAMOND NECKLACE');
          s.ownnecklace4 += 1;
        }
        text(' ');
        if (s.addey === 48) {
          text('(x1) EMBRYL BUTT PLUG');
          s.ownaplug4 += 1;
        }
        text(' ');
        if (s.addey === 19) {
          text('(x1) INJECTOR');
          s.injectors += 1;
          text(' ');
          timed('2s', () => {
            text(' ');
            goto('CraftingStation');
            text(' ');
            s.pro4 = 0;
            text(' ');
            s.noclick = true;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.addey === 101) {
          text('(x1) GOLD INGOT');
        }
        text(' ');
        if (s.addey === 20) {
          text('(x');
          show(s.ammocraft, '$ammocraft');
          text(') 9MM BULLETS');
          s.a9mm += s.ammocraft;
        }
        text(' ');
        if (s.addey === 21) {
          text('(x');
          show(s.ammocraft, '$ammocraft');
          text(') SHELLS');
          s.a12g += s.ammocraft;
        }
        text(' ');
        if (s.addey === 22) {
          text('(x');
          show(s.ammocraft, '$ammocraft');
          text(') 30-06 BULLETS');
          s.a306 += s.ammocraft;
        }
        text(' ');
        if (s.addey === 23) {
          text('(x');
          show(s.ammocraft, '$ammocraft');
          text(') 7.62 BULLETS');
          s.a556 += s.ammocraft;
        }
        text(' ');
        if (s.addey === 25) {
          text('(x');
          show(s.magadd, '$magadd');
          text(') MAG');
          s.acoil += s.magadd;
        }
        text(' ');
        if (s.addey === 44) {
          text('(x');
          show(s.ammocraft, '$ammocraft');
          text(') BOLTS');
          s.bolts += s.ammocraft;
        }
        text(' ');
        if (s.addey >= 20 && s.addey <= 25) {
          text(' ');
          timed('2s', () => {
            text(' ');
            goto('CraftingStation');
            text(' ');
            s.pro4 = 0;
            text(' ');
            s.noclick = true;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.addey === 44) {
          text(' ');
          timed('2s', () => {
            text(' ');
            goto('CraftingStation');
            text(' ');
            s.pro4 = 0;
            text(' ');
            s.noclick = true;
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (s.addey === 1) {
          s.ownknife += 1;
        }
        text(' ');
        if (s.addey === 2) {
          s.ownsword += 1;
        }
        text(' ');
        if (s.addey === 3) {
          s.owncrossbow += 1;
        }
        text(' ');
        if (s.addey === 4) {
          s.ownpistol += 1;
        }
        text(' ');
        if (s.addey === 5) {
          s.ownrifle += 1;
        }
        text(' ');
        if (s.addey === 6) {
          s.ownshotgun += 1;
        }
        text(' ');
        if (s.addey === 7) {
          s.ownautorifle += 1;
        }
        text(' ');
        if (s.addey === 8) {
          s.owncoil += 1;
        }
        text(' ');
        if (s.addey === 101) {
          s.gold += 1;
          text(' ');
          timed('1s', () => {
            text(' ');
            goto('CraftingStation');
            text(' ');
            s.pro4 = 0;
            text(' ');
            s.noclick = true;
            text(' ');
          });
          text(' ');
        }
        text('  ADDED TO INVENTORY! ');
      });
      text('  ');
      if (s.addey !== 101) {
        text(' ');
        if (s.addey <= 18 || s.addey >= 26) {
          text(' ');
          timed('1s', () => {
            text(' ');
            goto('CraftingStation');
            text(' ');
            s.noclick = true;
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.delar === true) {
        text(' ');
        if (s.crafta === 1) {
          s.pro[0] = 0;
        }
        text(' ');
        if (s.crafta === 2) {
          s.pro[2] = 0;
        }
        text(' ');
        if (s.crafta === 3) {
          s.pro[4] = 0;
        }
        text(' ');
      }
      text(' ');
      delete s.addey;
      text(' ');
    }
  });
  delete s.craftcommand;
}
