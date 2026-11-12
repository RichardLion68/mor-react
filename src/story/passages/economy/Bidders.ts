// Migrated from Twine passage "Bidders".
import { either, el, html, random, s, show, t, text } from '../../api';

export const meta = { name: 'Bidders', tags: [] };

export default function p_Bidders() {
  text(' ');
  t.top = s.savetop;
  text(' ');
  if (t.top <= 2000) {
    text(' ');
    t.inc = either(150, 400, 150, 200);
    text(' ');
  } else if (t.top <= 3000) {
    text(' ');
    t.inc = either(250, 450, 280, 300);
    text(' ');
  } else if (t.top <= 5000) {
    text(' ');
    t.inc = either(350, 600, 350, 500);
    text(' ');
  } else if (t.top <= 6000) {
    text(' ');
    t.inc = either(400, 600, 750, 550);
    text(' ');
  } else if (t.top <= 8000) {
    text(' ');
    t.inc = either(750, 600, 550, 600);
    text(' ');
  } else if (t.top <= 10000) {
    text(' ');
    t.inc = either(950, 1000, 1250, 800);
    text(' ');
  } else if (t.top <= 14000) {
    text(' ');
    t.inc = either(950, 1200, 1350, 900);
    text(' ');
  } else if (t.top <= 16000) {
    text(' ');
    t.inc = either(1250, 1300, 1550, 1000);
    text(' ');
  } else if (t.top <= 18000) {
    text(' ');
    t.inc = either(1450, 1500, 1650, 1200);
    text(' ');
  } else if (t.top <= 25000) {
    text(' ');
    t.inc = either(1750, 1700, 2050, 1400);
    text(' ');
  } else if (t.top <= 30000) {
    text(' ');
    t.inc = either(2050, 2000, 2550, 1600);
    text(' ');
  } else if (t.top <= 40000) {
    text(' ');
    t.inc = either(2550, 2400, 2850, 1800);
    text(' ');
  } else if (t.top <= 50000) {
    text(' ');
    t.inc = either(2850, 2800, 3050, 2000);
    text(' ');
  } else if (t.top <= 60000) {
    text(' ');
    t.inc = either(3500, 3500, 4550, 2600);
    text(' ');
  } else if (t.top <= 70000) {
    text(' ');
    t.inc = either(7000, 5600, 5050, 3000);
    text(' ');
  } else if (t.top <= 80000) {
    text(' ');
    t.inc = either(7500, 7800, 6550, 4000);
    text(' ');
  } else if (t.top <= 1250000) {
    text(' ');
    t.inc = either(17500, 17000, 16000, 14000);
    text(' ');
  } else if (t.top <= 1650000) {
    text(' ');
    t.inc = either(20500, 25000, 16500, 20000);
    text(' ');
  } else {
    text(' ');
    t.inc = either(24000, 36000, 20000, 25000);
    text(' ');
  }
  text(' ');
  if (s.faction.ikaanos.lib >= 5 && s.faction.ikaanos.lib <= 24) {
    t.inc *= 0.9;
    t.top *= 0.9;
  }
  text(' ');
  if (s.faction.ikaanos.lib <= 4) {
    t.inc *= 0.75;
    t.top *= 0.75;
  }
  text(' ');
  t.inc = Math.round(t.inc);
  text(' ');
  t.top = Math.round(t.top);
  text(' ');
  t.raney = random(1, 5);
  text(' ');
  if (s.curprice < t.top) {
    t.okbid = true;
  }
  text(' ');
  if (s.event >= 1 && s.event <= 4) {
    text(' ');
    t.nogo = true;
    text(' ');
    if (s.ibid >= 1) {
      s.myprice = s.curprice;
      if (s.ibid === 1) {
        s.myprice += 300;
      }
      if (s.ibid === 2) {
        s.myprice += 600;
      }
      s.curprice = s.myprice;
      s.justbid = true;
      el('div', { class: 'green' }, () => {
        text('New bid (you): $');
        show(s.myprice, '$myprice');
        text('!');
      });
      html('<br><br>');
      delete s.ibid;
    }
    text(' ');
  }
  text(' ');
  if (s.event === 1 && s.event1b !== true) {
    el('div', { class: 'red' }, () => {
      if (t.okbid === true) {
        text(' ');
        if (s.justbid === true) {
          text(' ');
          s.curprice = s.myprice;
          text(' ');
          s.curprice += t.inc;
          text(' ');
        } else {
          text(' ');
          s.curprice += t.inc;
          text(' ');
        }
        text(' Bid increased to $');
        show(s.curprice, '$curprice');
        text('! ');
      }
    });
    delete s.justbid;
    s.event1b = true;
  }
  text(' ');
  if (s.event === 2 && s.event2b !== true) {
    el('div', { class: 'red' }, () => {
      if (t.okbid === true) {
        text(' ');
        if (s.justbid === true) {
          text(' ');
          s.curprice = s.myprice;
          text(' ');
          s.curprice += t.inc;
          text(' ');
        } else {
          text(' ');
          s.curprice += t.inc;
          text(' ');
        }
        text(' Bid increased to $');
        show(s.curprice, '$curprice');
        text('! ');
      }
    });
    delete s.justbid;
    s.event2b = true;
  }
  text(' ');
  if (s.event === 3) {
    el('div', { class: 'red' }, () => {
      if (t.okbid === true) {
        text(' ');
        if (s.justbid === true) {
          text(' ');
          s.curprice = s.myprice;
          text(' ');
          s.curprice += t.inc;
          text(' ');
        } else {
          text(' ');
          s.curprice += t.inc;
          text(' ');
        }
        text(' Bid increased to $');
        show(s.curprice, '$curprice');
        text('! ');
      }
    });
    delete s.justbid;
  }
}
