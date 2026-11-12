// Migrated from Twine passage "InvEngine" (tags: nobr).
import { el, html, link, passage, print, s, setup, show, t, text } from '../../api';

export const meta = { name: 'InvEngine', tags: ['nobr'] };

export default function p_InvEngine() {
  if (s.actinv === 1) {
    text(' ');
    t.inv = s.inve.orph;
    text(' ');
    t.call1 = 'BUILDING';
    text(' ');
    t.call2 = 'GARDEN';
    text('  ');
    t.call3 = 'SWEATSHOP';
    text(' ');
  }
  if (s.actinv === 2) {
    text(' ');
    t.inv = s.inve.harg;
    text(' ');
    t.call1 = 'BUILDING';
    text(' ');
    t.call2 = 'GARDEN';
    text('  ');
    t.call3 = 'HERB HOUSE';
    text(' ');
  }
  if (s.actinv === 3) {
    text(' ');
    t.inv = s.inve.bura;
    text(' ');
    t.call1 = 'VILLAGE';
    text(' ');
    t.call2 = 'WEST FIELD';
    text('  ');
    t.call3 = 'NORTH FIELD';
    text(' ');
  }
  if (s.actinv === 4) {
    text(' ');
    t.inv = s.inve.mich;
    text(' ');
    t.call1 = 'ROOM';
    text(' ');
    t.call2 = 'FURNITURE';
    text('  ');
    t.call3 = 'MATERIALS';
    text(' ');
    t.inv.standing = s.npc.av6.masterlove;
    text(' ');
    t.inv.yield = 0;
    text(' ');
  }
  if (s.actinv === 5) {
    text(' ');
    t.inv = s.inve.cat;
    text(' ');
    t.call1 = 'ROOMS';
    text(' ');
    t.call2 = 'HELPERS';
    text('  ');
    t.call3 = 'MATERIALS';
    text(' ');
    t.inv.standing = s.npc.av13.masterlove;
    text(' ');
  }
  if (s.actinv === 6) {
    text(' ');
    t.inv = s.inve.kira;
    text(' ');
    t.call1 = 'ROOMS';
    text(' ');
    t.call2 = 'HELPERS';
    text('  ');
    t.call3 = 'MATERIALS';
    text(' ');
  }
  t.passage = passage();
  if (s.upgradecommand === 1) {
    text(' ');
    t.inv.main += 1;
    text(' ');
    t.inv.yield += 5;
    text(' ');
    t.inv.standing += 5;
    text(' ');
    s.removebutt = true;
    text(' ');
    s.noclick = true;
    text(' ');
    delete s.upgradecommand;
    text(' ');
    s.refresh = true;
    text(' ');
    if (s.actinv === 2) {
      t.inv.yield += 15;
    }
    text(' ');
    if (s.actinv === 4) {
      s.npc.av6.masterlove += 10;
      s.npc.av6.happiness += 3;
      t.inv.yield = 0;
      t.inv.standing += 5;
    }
    text(' ');
    if (s.actinv === 5) {
      s.npc.av13.masterlove += 5;
      s.npc.av13.happiness += 3;
      t.inv.yield += 20;
    }
    text(' ');
  }
  if (s.upgradecommand === 2) {
    text(' ');
    t.inv.sec += 1;
    text(' ');
    t.inv.yield += 3;
    text(' ');
    t.inv.standing += 2;
    text(' ');
    s.removebutt = true;
    text(' ');
    s.noclick = true;
    text(' ');
    delete s.upgradecommand;
    text(' ');
    s.refresh = true;
    text(' ');
    if (s.actinv === 2 && t.inv.sec === 1) {
      t.inv.yield += 25;
    }
    text(' ');
    if (s.actinv === 2 && t.inv.sec === 2) {
      t.inv.yield += 50;
    }
    text(' ');
    if (s.actinv === 2 && t.inv.sec === 3) {
      t.inv.yield += 100;
    }
    text(' ');
    if (s.actinv === 4) {
      s.npc.av6.masterlove += 4;
      t.inv.yield = 0;
      t.inv.standing += 2;
    }
    text(' ');
    if (s.actinv === 5) {
      s.npc.av13.masterlove += 2;
      s.npc.av13.happiness += 3;
      t.inv.yield += 27;
    }
    text(' ');
  }
  if (s.upgradecommand === 3) {
    text(' ');
    t.inv.three += 1;
    text(' ');
    t.inv.yield += 15;
    text(' ');
    t.inv.standing += 5;
    text(' ');
    s.removebutt = true;
    text(' ');
    s.noclick = true;
    text(' ');
    delete s.upgradecommand;
    text(' ');
    s.refresh = true;
    text(' ');
    if (s.actinv === 2 && t.inv.three === 1) {
      t.inv.yield += 25;
    }
    text(' ');
    if (s.actinv === 2 && t.inv.three === 2) {
      t.inv.yield += 50;
    }
    text(' ');
    if (s.actinv === 2 && t.inv.three === 3) {
      t.inv.yield += 250;
    }
    text(' ');
    if (s.actinv === 1) {
      t.inv.yield += 15;
    }
    text(' ');
    if (s.actinv === 1 && t.inv.yield === 3) {
      t.inv.yield += 25;
    }
    text(' ');
    if (s.actinv === 4) {
      s.npc.av6.masterlove += 5;
      s.npc.av6.happiness += 3;
      t.inv.yield = 0;
    }
    text(' ');
    if (s.actinv === 5) {
      s.npc.av13.masterlove += 5;
      s.npc.av13.happiness += 3;
      t.inv.yield += 150;
    }
    text(' ');
  }
  if (t.inv.standing >= 100) {
    t.inv.standing = 100;
  }
  t.yield = t.inv.yield;
  t.dungex = 0;
  t.bs = 0;
  if (s.actinv === 2) {
    text(' ');
    if (t.inv.sec >= 1) {
      text('  ');
      if (s.todung >= 1) {
        t.yield += 10;
        t.dungex += 10;
      }
      text(' ');
      if (s.todung >= 10) {
        t.yield += 30;
        t.dungex += 30;
      }
      text(' ');
      if (s.todung >= 20) {
        t.yield += 30;
        t.dungex += 30;
      }
      text(' ');
      if (s.todung >= 30) {
        t.yield += 30;
        t.dungex += 30;
      }
      text(' ');
      if (s.todung >= 40) {
        t.yield += 30;
        t.dungex += 30;
      }
      text(' ');
      if (s.ver >= 10830) {
        if (s.npc.av12.state === 0 && s.npc.av12.happiness >= 30) {
          t.tomai = t.yield / 4;
          t.yield += t.tomai;
        }
      }
      text(' ');
      if (s.raien1 >= 1) {
        t.bs = t.yield / 2;
        t.yield -= t.bs;
      }
      text(' ');
      t.yield = Math.round(t.yield);
      text(' ');
      t.bs = Math.round(t.bs);
      text(' ');
    }
    text(' ');
  }
  el('div', { class: 'row' }, () => {
    el('div', { class: 'vendorleft ulvendor' }, () => {
      el('strong', {}, () => {
        show(t.call1, '_call1');
      });
      html('<br>');
      if (t.inv.main <= 99) {
        if (s.event !== 1) {
          link('Upgrade', t.passage, () => {
            s.event = 1;
          });
        } else {
          html('<p class="ulvendorown">Upgrade</p>');
        }
      } else {
        html('<p class="ulvendoriown">Max level</p>');
      }
      html('<br>');
      el('strong', {}, () => {
        show(t.call2, '_call2');
      });
      html('<br>');
      if (t.inv.sec <= 99) {
        if (s.event !== 2) {
          link('Upgrade', t.passage, () => {
            s.event = 2;
          });
        } else {
          html('<p class="ulvendorown">Upgrade</p>');
        }
      } else {
        html('<p class="ulvendoriown">Max level</p>');
      }
      html('<br>');
      el('strong', {}, () => {
        show(t.call3, '_call3');
      });
      html('<br>');
      if (t.inv.three <= 99) {
        if (s.event !== 3) {
          link('Upgrade', t.passage, () => {
            s.event = 3;
          });
        } else {
          html('<p class="ulvendorown">Upgrade</p>');
        }
      } else {
        html('<p class="ulvendoriown">Max level</p>');
      }
      html('<br>');
    });
    el('div', { class: 'vendorleft ulsmall' }, () => {
      html('<div class="signvendor">STATS</div><br>');
      el('div', { class: 'left padd80left' }, () => {
        html('<strong>My standing:</strong> ');
        show(t.inv.standing, '_inv.standing');
        html('/100<br>');
        if (s.actinv === 2) {
          html(' <strong>Dung reserves:</strong> ');
          show(s.todung, '$todung');
          text(' (+$');
          show(t.dungex, '_dungex');
          html('/day)<br><strong>Mai-Lynn:</strong> ');
          if (t.tomai >= 1) {
            text('+$');
            show(t.tomai, '_tomai');
            text('/day');
          } else {
            text('+$0/day');
          }
          html('<br>');
          if (s.raien1 >= 1) {
            html('<strong>Black Scorpions:</strong>');
            el('div', { class: 'red' }, () => {
              text('-$');
              show(t.bs, '_bs');
              text('/day');
            });
            html('<br>');
          }
          text(' ');
        }
        text(' ');
        if (s.actinv !== 3) {
          text('  ');
          if (s.actinv === 4) {
            html('<strong>Happiness:</strong> ');
            show(s.npc.av6.happiness, '$npc.av6.happiness');
            html('<br>');
          }
          html(' <strong>Business yield:</strong> +$');
          show(t.yield, '_yield');
          html('/day<br>');
        } else {
          html(' <strong>Food yield:</strong> +');
          show(t.yield, '_yield');
          html('/day<br><strong>Storage:</strong> ');
          print(setup.formatNumber(t.inv.storage));
          html(' rations<br><strong>Security:</strong> ');
          show(t.inv.soldiers, '_inv.soldiers');
          html(' soldiers<br><strong>Prosperity (Ikaanos):</strong> ');
          show(s.faction.ikaanos.prosp, '$faction.ikaanos.prosp');
          html('<br><br>');
        }
      });
      if (s.actinv === 2) {
        html('<br>');
        if (s.ownbanedung >= 1) {
          link('Drop dung (x1)', t.passage, () => {
            s.todung += 1;
            s.ownbanedung -= 1;
          });
        } else {
          html('<p class="ulsmallused">Drop dung (x1)</p>');
        }
        html('<div class="tex6px"><br></div>');
        if (s.ownbanedung >= 10) {
          link('Drop dung (x10)', t.passage, () => {
            s.todung += 10;
            s.ownbanedung -= 10;
          });
        } else {
          html('<p class="ulsmallused">Drop dung (x10)</p>');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 3) {
        text(' ');
        if (t.inv.storage >= 300) {
          link('Withdraw 300R', 'MScaving', () => {
            t.inv.storage -= 300;
            s.foodstuff += 300;
          });
        } else {
          html('<p class="ulsmallused">Withdraw 300R</p>');
        }
        html('<div class="tex6px"><br></div>');
        if (t.inv.storage >= 300 && t.inv.yield <= 499) {
          link('300R (to ichi)', 'MScaving', () => {
            t.inv.storage -= 300;
            t.inv.standing += 1;
            t.inv.yield += 1;
          });
        } else {
          html('<p class="ulsmallused">300R (to ichi)</p>');
        }
        html('<div class="tex6px"><br></div>');
        if (t.inv.storage >= 3000 && s.faction.ikaanos.prosp <= 89) {
          link('3,000R (to city)', 'MScaving', () => {
            t.inv.storage -= 3000;
            s.faction.ikaanos.prosp += 1;
          });
        } else {
          html('<p class="ulsmallused">3,000R (to city)</p>');
        }
        html('<div class="tex6px"><br></div>');
        if (s.faction.warlord1.men >= 20 && s.faction.warlord1.standing >= 100) {
          link('+1 guard (Sera)', 'MScaving', () => {
            s.faction.warlord1.men -= 1;
            t.inv.soldiers += 1;
          });
        } else {
          html('<p class="ulsmallused">+1 guard (Sera)</p>');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 4) {
        text(' ');
      }
      text(' ');
      if (s.actinv === 5) {
        html('<br><br>');
        if (t.inv.money >= 300) {
          link('+1 tendstim', 'MScaving', () => {
            t.inv.money -= 300;
            s.ownstimb += 1;
          });
        } else {
          html('<p class="ulsmallused">+1 tendstim</p>');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 6345345) {
        html('<br><br>');
        if (s.swag >= 200) {
          link('+200 Merch', 'MScaving', () => {
            s.swag -= 200;
          });
        } else {
          html('<p class="ulsmallused">+200 Merch</p>');
        }
        text(' ');
      }
    });
  });
}
