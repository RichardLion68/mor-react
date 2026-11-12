// Migrated from Twine passage "ChurchTexts".
import { el, html, include, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'ChurchTexts', tags: [] };

export default function p_ChurchTexts() {
  text('    ');
  if (s.action === 0) {
    text(' ');
    s.descroll = random(1, 4);
    text(' ');
    if (s.wopos === 90) {
      html(" You enter Crystal Hill's great cathedral - The Holy Church of The Two Moons. <br><br>");
      if (s.descroll === 1) {
        text("It's very quiet right now, except for a group of monks cleaning the floor around the main altar.");
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "There's a small sermon going on in the great western aisle, a place dedicated to all the sacred Ikaanian saints. ",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "You're almost blinded by the well-polished dual-sphere artifact standing on the altar further down the main hall. Its two glistening moons cast a golden light over the entire cathedral, both stunning and marveling any visitors.",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'A surprisingly tranquil atmosphere hits you right away. The combination of incense swirling up from a dozen brass canisters, the chimes of distant bells and the pleasant vibration from religious songs all add to a sacredness that’s almost touchable. ',
        );
      }
      text('     ');
      if (s.mcrel.faith !== 2) {
        html(
          '<br><br><em><strong>' +
            'You need to covert to The Two Moons (Action &amp; Events&gt;Religion) if you want to pray or make offerings at this location!</strong>' +
            '</em>',
        );
      }
      text(' ');
    }
    text('  ');
    if (s.wopos === 15) {
      html(
        ' You enter The Church of the Holy Virgin – a large stone cathedral erected almost three centuries ago when Ikaanos was still young and unspoiled. This magnificent building acts as the unrivalled center of catholic faith on Raana today, governed for over 30 years by the firm hands of Father Marinelli and Abbess Juventia. <br>' +
          '<br>' +
          ' Girls from an adjacent nunnery make sure that the lush gardens and impressive hallways are in a constant pristine condition. ',
      );
    }
    text(' ');
    s.action = 1;
    text(' ');
  }
  text('     ');
  if (s.pray === 0) {
    text(' ');
    t.ran = random(1, 100);
    text(' ');
    if (s.ironpray <= 1) {
      t.ran -= 65;
    }
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text('  ');
    if (s.mcrel.faith === 5) {
      text(
        " You approach the altar after walking past the holy sepulcher – the burial grounds of Raana's martyrs from when the heathen moonworshippers persecuted God's people during the dark ages. Here, you fall to your knees and start praying to the virgin and her son, Jesus Christ. ",
      );
    } else {
      text(
        ' You decide to walk up to the main altar, where you fall to your knees and utter a few prayers to the great moons that keep Raana in balance. ',
      );
    }
    html('<br><br>');
    if (t.ran <= 10) {
      html('<div class="green">And your prayers are answered!</div><br><br>');
      if (s.ironpray === 0) {
        html(
          " You are also mentally empowered by contemplating on the sacred rites you've experienced inside The Iron Chapel. It feels as if a divine force of greatness courses through your body, filling your heart with holy resolve and binding your purpose ever closer to the eternal will of The Lord. <br>" +
            '<br> Your <strong>WILLPOWER (+1)</strong> has increased! ',
        );
        s.masterwill += 1;
        text(' ');
        s.ironpray += 1;
        text(' ');
      } else if (s.ironpray === 1) {
        html(
          ' Once again, it feels like a sacred power surges through your body, warm and radiant like the touch of divine grace. <br>' +
            '<br> Your <strong>WILLPOWER (+1)</strong> has increased! ',
        );
        s.masterwill += 1;
        text(' ');
        s.ironpray += 1;
        text(' ');
      } else {
        html(
          " Or, you might just be wholeheartedly convinced that something's watching over you. In either case, you'll receive a <strong>" +
            'small bonus (+5)</strong> to all combat rolls for the rest of today. ',
        );
      }
      html('<br><br> You have also regained <strong>2 Stamina Points!</strong> ');
      s.stampoints += 2;
      text(' ');
      s.pray = 2;
      text(' ');
    } else {
      html(
        '<div class="red">Unfortunately, no greater forces are listening right now.</div><br><br>' +
          " You can try praying again after you've slept.   ",
      );
      s.pray = 1;
      text(' ');
    }
    text(' ');
    if (s.mcrel.faith === 2 || s.mcrel.faith === 3 || s.mcrel.faith === 5) {
      html('<br><br>Your <strong>Devotion (+2)</strong> has increased!');
      s.mcrel.devotion += 2;
    }
    text(' ');
  }
  text('     ');
  if (s.offering === 0) {
    text(' ');
    if (s.wopos === 15) {
      html(
        " Offerings are administered by Joseph Duncan, Father Marinelli's right hand and devoted aide. An offering is immediately added to the Church's Treasury and will be used to strengthen this faction's projects, Power Value and Influence. <br>" +
          '<br><strong>Father Joseph:</strong> <em>' +
          "Everything that helps spreading God's will on this forsaken planet is welcome. How much gold are you willing to give the church? </em>" +
          ' ',
      );
    } else {
      html(
        ' <strong>Father Belthor:</strong> <em>' +
          'Welcome, brother. An offering? Yes, of course. We Moon Monks are always in need of charity, so we can continue our sacred work. How much gold are you willing to sacrifice?</em>' +
          ' ',
      );
    }
    html(
      '<br><br> A higher amount will improve your chances of getting a 24 hour <strong>' +
        'Offering bonus</strong> that affects all combat chance rolls. ',
    );
  }
  text('     ');
  if (s.offering >= 1 && s.offering <= 49) {
    text(' ');
    addmins(18);
    text(' ');
    s.daycount += 3;
    text('   ');
    t.event = true;
    text(' ');
    s.skillroll = random(1, 100);
    text(' ');
    if (s.offering === 1) {
      s.chance = 5;
      text(' ');
      t.off = 10;
      text(' ');
    }
    text(' ');
    if (s.offering === 2) {
      s.chance = 8;
      t.off = 50;
      text(' ');
    }
    text(' ');
    if (s.offering === 3) {
      s.chance = 30;
      t.off = 500;
      text(' ');
    }
    text(' ');
    if (s.offering === 4) {
      s.chance = 60;
      t.off = 1500;
      text(' ');
    }
    text('  ');
    if (s.offering === 5) {
      s.chance = 80;
      t.off = 10000;
      text(' ');
    }
    text(' ');
    if (s.offering === 1) {
      t.inf = 1;
      text(' ');
      s.credit += 1;
      text(' ');
    }
    text(' ');
    if (s.offering === 2) {
      t.inf = 5;
      text(' ');
      s.credit += 5;
      text(' ');
    }
    text(' ');
    if (s.offering === 3) {
      t.inf = 15;
      s.credit += 15;
      text(' ');
    }
    text(' ');
    if (s.offering === 4) {
      t.inf = 25;
      s.credit += 25;
      text(' ');
    }
    text('  ');
    if (s.offering === 5) {
      t.inf = 100;
      s.credit += 100;
      text(' ');
    }
    text(' ');
    if (s.wopos === 15) {
      text(' ');
      s.faction.christian.money += t.off;
      text(' ');
    } else {
      text(' ');
      s.faction.moon.money += t.off;
      text(' ');
    }
    text(' ');
    if (t.off >= 0) {
      s.cash -= t.off;
    }
    text(' ');
    s.chance -= s.skillroll;
    text('   You decide to make a monetary offering ($');
    show(t.off, '_off');
    text(') to the ');
    if (s.wopos === 15) {
      text('church');
    } else {
      text('Moon Monks');
    }
    html(', hoping that your generosity will cause the greater forces to bless your future endeavors. <br><br>');
    if (s.donatepv === 0 && s.offering === 5 && s.wopos === 15) {
      html(' <strong>Standing (Catholics):</strong><div class="green">+1.</div>');
      delete s.donatepv;
      s.faction.christian.standing += 1;
      html('<br><br>');
    }
    text(' ');
    if (s.chance >= 0) {
      text(' ');
      include('Success');
      html("<br><br> You don’t know if it's your increased confidence or the ");
      if (s.wopos === 90) {
        text('eternal forces of the moons above you');
      } else {
        text('hand of God');
      }
      html(
        ', but luck is now on your side for the rest of today. <br><br>' +
          ' Your offering will modify all your <strong>combat rolls with +20</strong>' +
          ' until you decide to end the day.   ',
      );
      if (s.pray >= 2) {
        html(
          '<br><br><em><strong>' +
            'This is cumulative with the bonus you received from your earlier praying session (+30).</strong>' +
            '</em>',
        );
      }
      text('   ');
      if (s.mcrel.faith === 2 || s.mcrel.faith === 3 || s.mcrel.faith === 5) {
        html('<br><br>Your <strong>Devotion (+2)</strong> has increased!');
        s.mcrel.devotion += 2;
      }
      text('   ');
      s.offering = 99;
      text(' ');
    }
    text('   ');
    if (s.chance <= -1) {
      text(' ');
      include('Fail');
      html(
        '<br><br>' +
          " The monks happily accept your gold but the selfless display of generosity fails to awaken any higher forces that could potentially improve your chances of success for today's endeavors.   ",
      );
      s.offering = 50;
      text(' ');
    }
    html('<br><br> The offering has not gone unnoticed');
    if (s.chance <= 0) {
      text(', however');
    }
    text('. Your ');
    el('strong', {}, () => {
      text('Influence (+');
      show(t.inf, '_inf');
      text(')');
    });
    text(' has increased!     ');
  }
  text('      ');
}
