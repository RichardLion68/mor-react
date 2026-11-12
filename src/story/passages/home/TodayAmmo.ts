// Migrated from Twine passage "TodayAmmo" (tags: nobr).
import { el, html, link, passage, print, random, s, setup, show, t, text } from '../../api';

export const meta = { name: 'TodayAmmo', tags: ['nobr'] };

export default function p_TodayAmmo() {
  s.passa = passage();
  t.boltprice = 13;
  t.a9mmprice = 38;
  t.a306price = 52;
  t.a556price = 150;
  t.a12gprice = 55;
  t.a45price = 60;
  t.a50price = 132;
  t.magbuy = 395;
  t.pbuy = 550;
  t.glprice = 550;
  if (s.magstock === undefined) {
    s.magstock = random(2500, 3500);
  }
  if (s.magstock <= 1500) {
    t.magbuy += 50;
  }
  if (s.magstock <= 1000) {
    t.magbuy += 100;
  }
  if (s.magstock <= 500) {
    t.magbuy += 200;
  }
  if (s.magstock <= 100) {
    t.magbuy += 100;
  }
  if (s.diff === 3) {
    t.magbuy += 70;
    t.glprice += 80;
  }
  if (s.days >= 500) {
    t.glprice += 20;
  }
  if (s.days >= 500) {
    t.magbuy += 20;
  }
  if (s.plstock === undefined) {
    s.plstock = random(1000, 3500);
  }
  if (s.plstock <= 1500) {
    t.pbuy += 100;
  }
  if (s.plstock <= 1000) {
    t.pbuy += 150;
  }
  if (s.plstock <= 500) {
    t.pbuy += 300;
  }
  if (s.plstock <= 100) {
    t.pbuy += 300;
  }
  if (s.diff === 3) {
    t.pbuy += 200;
  }
  if (s.days >= 500) {
    t.pbuy += 100;
  }
  if (s.faction.ikaanos.prosp <= 4) {
    text(' ');
    t.boltprice += 3;
    text(' ');
    t.a9mmprice += 10;
    text(' ');
    t.a306price += 12;
    text(' ');
    t.a556price += 40;
    text(' ');
    t.a12gprice += 15;
    text(' ');
    t.a45price += 15;
    text(' ');
    t.a50price += 30;
    text(' ');
    t.magbuy += 100;
    text(' ');
    t.pbuy += 150;
    text(' ');
    t.glprice += 100;
    text(' ');
  }
  if (s.faction.ikaanos.prosp <= 14) {
    text(' ');
    t.boltprice += 1;
    text(' ');
    t.a9mmprice += 4;
    text(' ');
    t.a306price += 6;
    text(' ');
    t.a556price += 20;
    text(' ');
    t.a12gprice += 7;
    text(' ');
    t.a45price += 7;
    text(' ');
    t.a50price += 15;
    text(' ');
    t.magbuy += 50;
    text(' ');
    t.pbuy += 75;
    text(' ');
    t.glprice += 50;
    text(' ');
  }
  if (s.faction.ikaanos.prosp <= 24) {
    text(' ');
    t.boltprice += 1;
    text(' ');
    t.a9mmprice += 2;
    text(' ');
    t.a306price += 3;
    text(' ');
    t.a556price += 3;
    text(' ');
    t.a12gprice += 5;
    text(' ');
    t.a45price += 5;
    text(' ');
    t.a50price += 7;
    text(' ');
    t.magbuy += 12;
    text(' ');
    t.pbuy += 15;
    text(' ');
    t.glprice += 10;
    text(' ');
  }
  if (s.faction.ikaanos.prosp >= 75) {
    text(' ');
    t.boltprice -= 1;
    text(' ');
    t.a9mmprice -= 2;
    text(' ');
    t.a306price -= 3;
    text(' ');
    t.a556price -= 3;
    text(' ');
    t.a12gprice -= 5;
    text(' ');
    t.a45price -= 5;
    text(' ');
    t.a50price -= 7;
    text(' ');
    t.magbuy -= 12;
    text(' ');
    t.pbuy -= 15;
    text(' ');
    t.glprice -= 15;
    text(' ');
  }
  if (s.faction.ikaanos.prosp >= 90) {
    text(' ');
    t.boltprice -= 3;
    text(' ');
    t.a9mmprice -= 5;
    text(' ');
    t.a306price -= 6;
    text(' ');
    t.a556price -= 6;
    text(' ');
    t.a12gprice -= 5;
    text(' ');
    t.a45price -= 10;
    text(' ');
    t.a50price -= 20;
    text(' ');
    t.magbuy -= 25;
    text(' ');
    t.pbuy -= 55;
    text(' ');
    t.glprice -= 25;
    text(' ');
  }
  if (s.faction.ikaanos.control <= 4) {
    text(' ');
    t.boltprice += 2;
    text(' ');
    t.a9mmprice += 6;
    text(' ');
    t.a306price += 8;
    text(' ');
    t.a556price += 20;
    text(' ');
    t.a12gprice += 7;
    text(' ');
    t.a45price += 7;
    text(' ');
    t.a50price += 15;
    text(' ');
    t.magbuy += 50;
    text(' ');
    t.pbuy += 75;
    text(' ');
    t.glprice += 50;
    text(' ');
  }
  if (s.faction.ikaanos.control >= 90) {
    text(' ');
    t.boltprice -= 3;
    text(' ');
    t.a9mmprice -= 5;
    text(' ');
    t.a306price -= 6;
    text(' ');
    t.a556price -= 6;
    text(' ');
    t.a12gprice -= 5;
    text(' ');
    t.a45price -= 10;
    text(' ');
    t.a50price -= 20;
    text(' ');
    t.magbuy -= 25;
    text(' ');
    t.pbuy -= 55;
    text(' ');
    t.glprice -= 25;
    text(' ');
  }
  if (s.diff >= 3) {
    text(' ');
    t.boltprice += 1;
    text(' ');
    t.a9mmprice += 2;
    text(' ');
    t.a306price += 3;
    text(' ');
    t.a556price += 6;
    text(' ');
    t.a12gprice += 2;
    text(' ');
    t.a45price += 2;
    text(' ');
    t.a50price += 6;
    text(' ');
    t.magbuy += 10;
    text(' ');
    t.pbuy += 15;
    text(' ');
    t.glprice += 10;
    text(' ');
  }
  if (s.worldstart >= 1) {
    text(' ');
    if (s.days >= 40) {
      text(' ');
      t.boltprice += 3;
      text(' ');
      t.a9mmprice += 6;
      text(' ');
      t.a306price += 9;
      text(' ');
      t.a556price += 18;
      text(' ');
      t.a12gprice += 6;
      text(' ');
      t.a45price += 6;
      text(' ');
      t.a50price += 12;
      text(' ');
      t.magbuy += 30;
      text(' ');
      t.pbuy += 50;
      text(' ');
      t.glprice += 30;
      text(' ');
    }
    text(' ');
    if (s.days >= 80) {
      text(' ');
      t.boltprice += 3;
      text(' ');
      t.a9mmprice += 6;
      text(' ');
      t.a306price += 9;
      text(' ');
      t.a556price += 18;
      text(' ');
      t.a12gprice += 6;
      text(' ');
      t.a45price += 6;
      text(' ');
      t.a50price += 12;
      text(' ');
      t.magbuy += 30;
      text(' ');
      t.pbuy += 50;
      text(' ');
      t.glprice += 30;
      text(' ');
    }
    text(' ');
    if (s.days >= 150) {
      text(' ');
      t.boltprice += 3;
      text(' ');
      t.a9mmprice += 6;
      text(' ');
      t.a306price += 9;
      text(' ');
      t.a556price += 18;
      text(' ');
      t.a12gprice += 6;
      text(' ');
      t.a45price += 6;
      text(' ');
      t.a50price += 12;
      text(' ');
      t.magbuy += 30;
      text(' ');
      t.pbuy += 50;
      text(' ');
      t.glprice += 30;
      text(' ');
    }
    text(' ');
    if (s.days >= 250) {
      text(' ');
      t.boltprice += 3;
      text(' ');
      t.a9mmprice += 6;
      text(' ');
      t.a306price += 9;
      text(' ');
      t.a556price += 18;
      text(' ');
      t.a12gprice += 6;
      text(' ');
      t.a45price += 6;
      text(' ');
      t.a50price += 12;
      text(' ');
      t.magbuy += 30;
      text(' ');
      t.pbuy += 50;
      text(' ');
      t.glprice += 30;
      text(' ');
    }
    text(' ');
    if (s.days >= 500) {
      text(' ');
      t.boltprice += 1;
      text(' ');
      t.a9mmprice += 2;
      text(' ');
      t.a306price += 3;
      text(' ');
      t.a556price += 6;
      text(' ');
      t.a12gprice += 2;
      text(' ');
      t.a45price += 2;
      text(' ');
      t.a50price += 6;
      text(' ');
      t.magbuy += 10;
      text(' ');
      t.pbuy += 15;
      text(' ');
      t.glprice += 10;
      text(' ');
    }
    text(' ');
    if (s.days >= 1000) {
      text(' ');
      t.boltprice += 3;
      text(' ');
      t.a9mmprice += 6;
      text(' ');
      t.a306price += 9;
      text(' ');
      t.a556price += 14;
      text(' ');
      t.a12gprice += 6;
      text(' ');
      t.a45price += 6;
      text(' ');
      t.a50price += 18;
      text(' ');
      t.magbuy += 30;
      text(' ');
      t.pbuy += 45;
      text(' ');
      t.glprice += 30;
      text(' ');
    }
    text(' ');
  }
  if (s.hwalton_disp >= 50 && s.wopos === 5) {
    text(' ');
    t.a9mmprice -= 1;
    text(' ');
    t.a306price -= 1;
    text(' ');
    t.a556price -= 3;
    text(' ');
    t.a12gprice -= 2;
    text(' ');
    t.a45price -= 2;
    text(' ');
  }
  if (s.hwalton_disp >= 100 && s.wopos === 5) {
    text(' ');
    t.a306price -= 1;
    text(' ');
    t.a556price -= 3;
    text(' ');
    t.a12gprice -= 1;
    text(' ');
    t.a45price -= 1;
    text(' ');
  }
  el('div', { class: 'row' }, () => {
    el('div', { class: 'vendorleft' }, () => {
      if (s.wopos !== 87) {
        text(' ');
        if (s.cash >= t.boltprice) {
          el('div', { class: 'ulvendor' }, () => {
            link(
              () => show('Bolts (x8) - ' + '$' + t.boltprice, '"Bolts (x8) - " + "$"+_boltprice'),
              s.passa,
              () => {
                s.bolts += 8;
                s.cash -= t.boltprice;
              },
            );
          });
        } else {
          html('<p class="ulvendorown">Bolts (no cash!)</p>');
        }
        html('<div class="tex10px"><br></div>');
        if (s.cash >= t.a9mmprice) {
          el('div', { class: 'ulvendor' }, () => {
            link(
              () => show('9mm (x12) - ' + '$' + t.a9mmprice, '"9mm (x12) - " + "$"+_a9mmprice'),
              s.passa,
              () => {
                s.a9mm += 12;
                s.cash -= t.a9mmprice;
              },
            );
          });
        } else {
          html('<p class="ulvendorown">9mm (no cash!)</p>');
        }
        html('<div class="tex10px"><br></div>');
        if (s.cash >= t.a306price) {
          el('div', { class: 'ulvendor' }, () => {
            link(
              () => show('30-06 (x8) - ' + '$' + t.a306price, '"30-06 (x8) - " + "$"+_a306price'),
              s.passa,
              () => {
                s.a306 += 8;
                s.cash -= t.a306price;
              },
            );
          });
        } else {
          html('<p class="ulvendorown">30.06 (no cash!)</p>');
        }
        text(' ');
      }
      html('<div class="tex10px"><br></div>');
      if (s.cash >= t.a556price) {
        el('div', { class: 'ulvendor' }, () => {
          link(
            () => show('7.62 (x20) - ' + '$' + t.a556price, '"7.62 (x20) - " + "$"+_a556price'),
            s.passa,
            () => {
              s.a556 += 20;
              s.cash -= t.a556price;
            },
          );
        });
      } else {
        html('<p class="ulvendorown">7.62 (no cash!)</p>');
      }
      text(' ');
      if (s.wopos !== 87) {
        html('<div class="tex10px"><br></div>');
        if (s.cash >= t.a12gprice) {
          el('div', { class: 'ulvendor' }, () => {
            link(
              () => show('Shells (x8) - ' + '$' + t.a12gprice, '"Shells (x8) - " + "$"+_a12gprice'),
              s.passa,
              () => {
                s.a12g += 8;
                s.cash -= t.a12gprice;
              },
            );
          });
        } else {
          html('<p class="ulvendorown">Shells (no cash!)</p>');
        }
        text(' ');
      }
      html('<div class="tex10px"><br></div>');
      if (s.cash >= t.a45price) {
        el('div', { class: 'ulvendor' }, () => {
          link(
            () => show('.45 (x10) - ' + '$' + t.a45price, '".45 (x10) - " + "$"+_a45price'),
            s.passa,
            () => {
              s.a45 += 10;
              s.cash -= t.a45price;
            },
          );
        });
      } else {
        html('<p class="ulvendorown">.45 (no cash!)</p>');
      }
      text(' ');
      if (s.wopos === 87) {
        html('<div class="tex10px"><br></div>');
        if (s.cash >= t.a50price) {
          el('div', { class: 'ulvendor' }, () => {
            link(
              () => show('.50 (x5) - ' + '$' + t.a50price, '".50 (x5) - " + "$"+_a50price'),
              s.passa,
              () => {
                s.a50 += 5;
                s.cash -= t.a50price;
              },
            );
          });
        } else {
          html('<p class="ulvendorown">.50 (no cash!)</p>');
        }
        html('<div class="tex10px"><br></div>');
        if (s.magstock >= 1) {
          text(' ');
          if (s.cash >= t.magbuy) {
            el('div', { class: 'ulvendor' }, () => {
              link(
                () => show('MAG (x8) - $' + t.magbuy, '"MAG (x8) - $"+ _magbuy'),
                s.passa,
                () => {
                  s.acoil += 8;
                  s.cash -= t.magbuy;
                  s.magstock -= 8;
                },
              );
            });
          } else {
            html('<p class="ulvendorown">MAG (no cash!)</p>');
          }
          text(' ');
        } else {
          html('<p class="ulvendorown">MAG (no stock!)</p>');
        }
        html('<div class="tex10px"><br></div>');
        if (s.cash >= t.glprice) {
          el('div', { class: 'ulvendor' }, () => {
            link(
              () => show('Grenades (x8) - ' + '$' + t.glprice, '"Grenades (x8) - " + "$"+_glprice'),
              s.passa,
              () => {
                s.agl += 8;
                s.cash -= t.glprice;
              },
            );
          });
        } else {
          html('<p class="ulvendorown">Gr. (no cash!)</p>');
        }
        html('<div class="tex10px"><br></div>');
        if (s.plstock >= 1) {
          text(' ');
          if (s.cash >= t.pbuy) {
            el('div', { class: 'ulvendor' }, () => {
              link(
                () => show('Plasma (x5) - $' + t.pbuy, '"Plasma (x5) - $"+ _pbuy'),
                s.passa,
                () => {
                  s.aenergy += 5;
                  s.cash -= t.pbuy;
                  s.plstock -= 5;
                },
              );
            });
          } else {
            html('<p class="ulvendorown">Plasma (no cash!)</p>');
          }
          text(' ');
        } else {
          html('<p class="ulvendorown">Plasma (no stock!)</p>');
        }
        text('  ');
      }
    });
    el('div', { class: 'vendorright' }, () => {
      el('center', {}, () => {
        html('<div class="signvendor">My ammunition</div>');
        el('div', { class: 'padd40left' }, () => {
          el('div', { class: 'left padd70left tex13px' }, () => {
            html('<strong>Bolts:</strong> ');
            show(s.bolts, '$bolts');
            html(' bolts.<br><strong>9mm:</strong> ');
            show(s.a9mm, '$a9mm');
            html(' bullets.<br><strong>30.06:</strong> ');
            show(s.a306, '$a306');
            html(' bullets.<br><strong>7.62:</strong> ');
            show(s.a556, '$a556');
            html(' bullets.<br><strong>Shells:</strong> ');
            show(s.a12g, '$a12g');
            html(' shells.<br><strong>.45 Colt:</strong> ');
            show(s.a45, '$a45');
            html(' bullets.<br><strong>.50 cal:</strong> ');
            show(s.a50, '$a50');
            html(' bullets.<br><strong>Grenade rockets:</strong> ');
            show(s.agl, '$agl');
            html(' projectiles.<br><strong>MAG Pro:</strong> ');
            show(s.acoil, '$acoil');
            html(' projectiles.<br><strong>Energy cells:</strong> ');
            show(s.aenergy, '$aenergy');
            text(' units. ');
          });
        });
        if (s.wopos === 87) {
          html('<br><div class="signvendor">Vendor Stock</div>');
          el('div', { class: 'padd40left' }, () => {
            el('div', { class: 'left padd70left' }, () => {
              html('<strong>MAG Pro:</strong> ');
              print(setup.formatNumber(s.magstock));
              html('<br><strong>Energy cells:</strong> ');
              print(setup.formatNumber(s.plstock));
            });
          });
        } else {
          text(' ');
        }
      });
    });
  });
}
