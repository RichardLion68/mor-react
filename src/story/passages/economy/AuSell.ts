// Migrated from Twine passage "AuSell".
import { either, el, html, include, print, random, s, setup, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'AuSell', tags: [] };

export default function p_AuSell() {
  t.inausell = true;
  text('  ');
  include('SellSystem');
  text(' ');
  t.ran11 = random(1, 9);
  text(' ');
  t.ran22 = random(1, 9);
  text(' ');
  t.ran33 = random(1, 10);
  text(' ');
  t.ran44 = random(1, 9);
  text(' ');
  t.ran55 = random(1, 9);
  text('  ');
  t.up = Math.round((t.money * random(5, 10)) / 100 / 100) * 100;
  text(' ');
  if (t.up < 500) {
    t.up = either(500, 550, 525, 575);
  }
  text('  ');
  if (t.npc.sex === 1 && t.money >= 1000) {
    t.upran -= 1;
  }
  text(' ');
  if (t.npc.sex === 1 && t.money >= 3000) {
    t.upran -= 2;
  }
  text(' ');
  if (s.round >= 1 && s.round <= 5) {
    text(' ');
    if (s.slaveprice < s.topprice) {
      text(' ');
      t.ran22 = random(4, 10);
      text(' ');
      t.ran33 = random(4, 10);
      text(' ');
      t.ran44 = random(3, 10);
      text(' ');
      t.ran55 = random(3, 10);
      text(' ');
    } else {
      text(' ');
      if (s.round >= 2) {
        html('<strong>(Price threshold reached!)</strong><br>');
      }
      text('  ');
      t.ran22 = random(1, 4);
      text(' ');
      t.ran33 = random(1, 4);
      text(' ');
      t.ran44 = random(1, 4);
      text(' ');
      t.ran55 = random(0, 6);
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.round === 1) {
    text(' ');
    if (t.npc.sex === 1) {
      s.sats.male += 1;
    }
    text(' ');
    if (t.npc.sex === 0) {
      s.sats.fem += 1;
    }
    text(' ');
    if (s.wopos === 63) {
      text(' ');
      s.sats.watery += 1;
      text(' ');
    }
    text(' ');
    if (s.wopos === 93) {
      text(' ');
      s.sats.crystal += 1;
      text(' ');
    }
    text('  ');
    s.slaveprice = Math.floor(t.money * 0.1);
    text('  ');
    if (s.topprice === undefined) {
      text(' \t');
      s.topprice = Math.round(t.money * (random(97, 110) / 100));
      text(' ');
    }
    text(' ');
    t.ran = random(1, 10);
    text(' ');
    t.ran2 = random(1, 10);
    text(' ');
    t.ran3 = random(1, 10);
    text(' ');
    t.ran4 = random(1, 10);
    text(' ');
    t.ran5 = random(1, 10);
    text(' ');
    if (t.ran === 1) {
      s.bidder1 = 'Helmut';
      s.b1pro = 1;
    }
    text(' ');
    if (t.ran === 2) {
      s.bidder1 = 'Dorian';
      s.b1pro = 2;
    }
    text(' ');
    if (t.ran === 3) {
      s.bidder1 = 'Daniel';
      s.b1pro = 3;
    }
    text(' ');
    if (t.ran === 4) {
      s.bidder1 = 'Mr. Swanson';
      s.b1pro = 4;
    }
    text(' ');
    if (t.ran === 5) {
      s.bidder1 = 'Mr. Hooligan';
      s.b1pro = 5;
    }
    text(' ');
    if (t.ran === 6) {
      s.bidder1 = 'Rodrigar';
      s.b1pro = 6;
    }
    text(' ');
    if (t.ran === 7) {
      s.bidder1 = 'Mr. Cordovian';
      s.b1pro = 7;
    }
    text(' ');
    if (t.ran === 8) {
      s.bidder1 = 'Malte Johansson';
      s.b1pro = 8;
    }
    text(' ');
    if (t.ran === 9) {
      s.bidder1 = 'Jamal Karif';
      s.b1pro = 9;
    }
    text(' ');
    if (t.ran >= 10) {
      s.bidder1 = 'James Doggie';
      s.b1pro = 10;
    }
    text(' ');
    if (t.ran2 === 1) {
      s.bidder2 = 'Mr. Salomon';
      s.b2pro = 1;
    }
    text(' ');
    if (t.ran2 === 2) {
      s.bidder2 = 'Ramona';
      s.b2pro = 2;
    }
    text(' ');
    if (t.ran2 === 3) {
      s.bidder2 = 'Nord-Baggen';
      s.b2pro = 3;
    }
    text(' ');
    if (t.ran2 === 4) {
      s.bidder2 = 'Helgior';
      s.b2pro = 4;
    }
    text(' ');
    if (t.ran2 === 5) {
      s.bidder2 = 'Mr. Stryker';
      s.b2pro = 5;
    }
    text(' ');
    if (t.ran2 === 6) {
      s.bidder2 = 'Mr. Feltam';
      s.b2pro = 6;
    }
    text(' ');
    if (t.ran2 >= 7) {
      s.bidder2 = 'Helmgast';
      s.b2pro = 7;
    }
    text(' ');
    if (t.ran3 === 1) {
      s.bidder3 = 'Rovian Dama';
    }
    text(' ');
    if (t.ran3 === 2) {
      s.bidder3 = 'Fago Telsior';
    }
    text(' ');
    if (t.ran3 === 3) {
      s.bidder3 = 'Lindbom';
    }
    text(' ');
    if (t.ran3 === 4) {
      s.bidder3 = 'Haskar Dolme';
    }
    text(' ');
    if (t.ran3 === 5) {
      s.bidder3 = 'Hovian Errect';
    }
    text(' ');
    if (t.ran3 === 6) {
      s.bidder3 = 'John';
    }
    text(' ');
    if (t.ran3 >= 7) {
      s.bidder3 = 'Billy Saskins';
    }
    text(' ');
    if (t.ran4 === 1) {
      s.bidder4 = 'Hatmar Gaal';
    }
    text(' ');
    if (t.ran4 === 2) {
      s.bidder4 = 'Homolar Misko';
    }
    text(' ');
    if (t.ran4 === 3) {
      s.bidder4 = 'Freddy Johnsson';
    }
    text(' ');
    if (t.ran4 === 4) {
      s.bidder4 = 'Mats Cider';
    }
    text(' ');
    if (t.ran4 === 5) {
      s.bidder4 = 'Rovian Cider';
    }
    text(' ');
    if (t.ran4 === 6) {
      s.bidder4 = 'Wared Yssuf';
    }
    text(' ');
    if (t.ran4 >= 7) {
      s.bidder4 = 'Hakim Belgor';
    }
    text(' ');
    if (t.ran5 === 1) {
      s.bidder5 = 'Horan Cider';
    }
    text(' ');
    if (t.ran5 === 2) {
      s.bidder5 = 'Delmut Gaal';
    }
    text(' ');
    if (t.ran5 === 3) {
      s.bidder5 = 'Heskior Dama';
    }
    text(' ');
    if (t.ran5 === 4) {
      s.bidder5 = 'Valten Arpad';
    }
    text(' ');
    if (t.ran5 === 5) {
      s.bidder5 = 'Gagnes Rimini';
    }
    text(' ');
    if (t.ran5 === 6) {
      s.bidder5 = 'Husky Maltor';
    }
    text(' ');
    if (t.ran5 >= 7) {
      s.bidder5 = 'Malte Ferox';
    }
    html(' <strong>Auction master:</strong>');
    el('em', {}, () => {
      text(' Mr. ');
      show(s.pcLastName, '$pcLastName');
      text(' has put this ');
      if (t.npc.sex === 0) {
        text('sweet girl');
      } else {
        text('man');
      }
      text(', ');
      show(s.girlname, '$girlname');
      text(', up for sale. ');
      if (s.girlid === 1) {
        text("She's a petite ");
        if (s.age <= 19) {
          text('teenage');
        }
        text(' slave, easy to mold into whatever you desire. Who wants to go first with this little beauty?');
      }
      text(' ');
      if (s.girlid === 2) {
        text('An ex-raider, now ready to serve another man with her well-trained body? Can I get $');
        show(s.slaveprice, '$slaveprice');
        text(' for this fiery lady?');
      }
      text(' ');
      if (s.girlid === 3) {
        text("And she's a rare example of how a good slave should act. Mr. ");
        show(s.pcLastName, '$pcLastName');
        text(
          ' has told me she entered slavery very early in her life and has been thoroughly drilled in the arts of pleasing a man. Come on! Who wants to go first?',
        );
      }
      text(' ');
      if (s.girlid === 4) {
        text('Here is Juno, an urbanized triablist. The best of two worlds. Who wants to start?');
      }
      text(' ');
      if (s.girlid === 5) {
        text(
          "Having experienced several years as a slave at the famous Miss Devious, Piper here will be ready for whatever nasty kinks you might've have in stor for her. Who wants to start? Come on, guys!",
        );
      }
      text(' ');
      if (s.girlid === 6) {
        text(
          "And it's a real princess we got here, with some Academic skills. But look at her. A perfect bed slave. Warm, tight and cute. Who's the lucky guy here today?",
        );
      }
      text(' ');
      if (s.girlid === 7) {
        text(
          "But there's not just her good hips and cute face here, okay? This is a tremendously bright female specimen that could be put to use in many ways.",
        );
      }
      text(' ');
      if (s.girlid === 8) {
        text('This is Rachel. A bimbo in spirit, even if Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          " says she's been thoroughly trained. A perfect mix of a fuck toy, a performer and a household maid. Who's the lucky one in here, hey? Did I hear $",
        );
        show(s.slaveprice, '$slaveprice');
        text('?');
      }
      text(' ');
      if (s.girlid === 9) {
        text("Latinas. Yes, they're rare. But who doesn't wanna decorate his house with a fine specimen like this?");
      }
      text(' ');
      if (s.girlid === 10) {
        text(
          "A tight little bitch, that knows how to take cock in all her holes. But she's just not the perfect fuck-toy, little Avril here is also bright as the sun. Brain-wise that is. Don't miss out on this perfect blend of... Perfection!",
        );
      }
      text(' ');
      if (s.girlid === 11) {
        text(
          "Look who's back... Miss Bianchi. Ready to be sold like cattle again. Who's the lucky guy? Who want's to be famous as the breaker of The Haalusphere Princess?",
        );
      }
      text(' ');
      if (s.girlid === 12) {
        text("Here is a perfect, docile slave that'll please you in any way possible. Who wants to go first?");
      }
      text(' ');
      if (s.girlid === 13) {
        text("This is a shy little slave who's both bright and cute. Don't miss out, guys!");
      }
      text(' ');
      if (s.girlid === 14) {
        text('Now look at this beauty. Okay, who wants to start?');
      }
      text(' ');
    });
    html('<br><br>');
    el('strong', {}, () => {
      show(s.bidder1, '$bidder1');
    });
    text(' starts the bidding with $');
    print(setup.formatNumber(s.slaveprice));
    html('!<br><br>');
    s.bid = 1;
    if (s.bidder2 !== undefined && t.ran22 >= 2) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder2, '$bidder2');
      });
      text(': $');
      print(setup.formatNumber(s.slaveprice));
      text(' here! ');
      s.bid = 2;
      html('<br><br>');
    }
    text(' ');
    if (s.bidder3 !== undefined && t.ran33 >= 3 && s.bid >= 2) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder3, '$bidder3');
      });
      text(': $');
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      s.bid = 3;
      html('<br><br>');
    }
    text(' ');
    if (s.bidder4 !== undefined && t.ran44 >= 5 && s.bid >= 2) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder4, '$bidder4');
      });
      text(': Raising to $');
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      s.bid = 4;
      html('<br><br>');
    }
    text(' ');
  }
  text(' ');
  if (s.round === 2) {
    text(' ');
    if (s.bidder2 !== undefined && t.ran22 >= 5 && s.bid !== 2) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder2, '$bidder2');
      });
      text(': I bid $');
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      s.bid = 2;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (s.bidder3 !== undefined && t.ran33 >= 5 && s.bid !== 3) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder3, '$bidder3');
      });
      text(': $');
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      s.bid = 3;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (s.bidder4 !== undefined && t.ran44 >= 5 && s.bid !== 4 && s.slaveprice < s.topprice) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder4, '$bidder4');
      });
      text(': Raising to $');
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      if (t.npc.sex === 0) {
        text("She's");
      } else {
        text("He's");
      }
      text(' mine! ');
      s.bid = 4;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (s.bidder5 !== undefined && t.ran55 >= 5 && s.bid !== 5 && s.slaveprice < s.topprice) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder5, '$bidder5');
      });
      text(": I'll top with $");
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      if (t.npc.sex === 0) {
        text("She's");
      } else {
        text("He's");
      }
      text(' all mine! ');
      s.bid = 5;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (t.bidding !== true) {
      text(' The auction hall is silent this round (');
      show(s.round, '$round');
      text('). ');
    }
    text(' ');
  }
  text(' ');
  if (s.round === 3) {
    text(' ');
    if (s.bid !== 1) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder1, '$bidder1');
      });
      text(": Alright. Let's finish this. I got plans for this ");
      if (t.npc.sex === 0) {
        text('girl');
      } else {
        text('guy');
      }
      text('. $');
      print(setup.formatNumber(s.slaveprice));
      html('! <br><br>');
      s.bid = 1;
      t.bidding = true;
    }
    text(' ');
    if (s.bidder2 !== undefined && t.ran22 >= 4 && s.bid !== 2 && s.slaveprice < s.topprice) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder2, '$bidder2');
      });
      text(': I bid $');
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      s.bid = 2;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (s.bidder3 !== undefined && t.ran33 >= 5 && s.bid !== 3 && s.slaveprice < s.topprice) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder3, '$bidder3');
      });
      text(': Alright. Raising to $');
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      s.bid = 3;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (s.bidder4 !== undefined && t.ran44 >= 4 && s.bid !== 4 && s.slaveprice < s.topprice) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder4, '$bidder4');
      });
      text(": I'm raising to $");
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      if (t.npc.sex === 0) {
        text("She's");
      } else {
        text("He's");
      }
      text(' mine! ');
      s.bid = 4;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (s.bidder5 !== undefined && t.ran55 >= 5 && s.bid !== 5 && s.slaveprice < s.topprice) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder5, '$bidder5');
      });
      text(": I'll top with $");
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      if (t.npc.sex === 0) {
        text("She's");
      } else {
        text("He's");
      }
      text(' all mine! ');
      s.bid = 5;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (t.bidding !== true) {
      text(' The auction hall is silent this round (');
      show(s.round, '$round');
      text('). ');
    }
    text(' ');
  }
  text(' ');
  if (s.round === 4) {
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.bidder2 !== undefined && t.ran22 >= 5 && s.bid !== 2 && s.slaveprice < s.topprice) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder2, '$bidder2');
      });
      text(': Alright! Time to go home boys. $');
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      s.bid = 2;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (s.bidder3 !== undefined && t.ran33 >= 5 && s.bid !== 3 && s.slaveprice < s.topprice) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder3, '$bidder3');
      });
      text(': What the hell. $');
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      s.bid = 3;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (s.bidder4 !== undefined && t.ran44 >= 4 && s.bid !== 4 && s.slaveprice < s.topprice) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder4, '$bidder4');
      });
      text(': Seriously? Raising to $');
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      if (t.npc.sex === 0) {
        text("We're goin' home tonight, girl!");
      } else {
        text("I'm takin' this champ home tonight.");
      }
      s.bid = 4;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (s.bidder5 !== undefined && t.ran55 >= 5 && s.bid !== 5 && s.slaveprice < s.topprice) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder5, '$bidder5');
      });
      text(": I'll top with $");
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      if (t.npc.sex === 0) {
        text("She's");
      } else {
        text("He's");
      }
      text(' all mine! ');
      s.bid = 5;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (t.bidding !== true) {
      text(' The auction hall is silent this round (');
      show(s.round, '$round');
      text('). ');
    }
    text(' ');
  }
  text(' ');
  if (s.round === 5) {
    text(' ');
    if (s.bidder2 !== undefined && t.ran22 >= 5 && s.bid !== 2 && s.slaveprice < s.topprice) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder2, '$bidder2');
      });
      text(': Alright! Time to go home boys. $');
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      s.bid = 2;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (s.bidder3 !== undefined && t.ran33 >= 5 && s.bid !== 3 && s.slaveprice < s.topprice) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder3, '$bidder3');
      });
      text(': My catch. Raising to $');
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      s.bid = 3;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (s.bidder4 !== undefined && t.ran44 >= 4 && s.bid !== 4 && s.slaveprice < s.topprice) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder4, '$bidder4');
      });
      text(": I'm raising to $");
      print(setup.formatNumber(s.slaveprice));
      text('! ');
      if (t.npc.sex === 0) {
        text("She's");
      } else {
        text("He's");
      }
      text(' mine! ');
      s.bid = 4;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (s.bidder5 !== undefined && t.ran55 >= 5 && s.bid !== 5) {
      text(' ');
      s.slaveprice += t.up;
      text(' ');
      el('strong', {}, () => {
        show(s.bidder5, '$bidder5');
      });
      text(': Raising to $');
      print(setup.formatNumber(s.slaveprice));
      text('!  ');
      if (t.npc.sex === 0) {
        text("I'm gonna enjoy this bitch tonight!");
      } else {
        text('I have plans for this guy.');
      }
      s.bid = 5;
      t.bidding = true;
      html('<br><br>');
    }
    text(' ');
    if (t.bidding !== true) {
      text(' The auction hall is silent this round (');
      show(s.round, '$round');
      text('). ');
    }
    text(' ');
  }
  text(' ');
  if (s.round >= 1 && s.round <= 5) {
    el('div', { class: 'storybottom future' }, () => {
      el('center', {}, () => {
        html('<strong>Round:</strong> ');
        show(s.round, '$round');
        html('/5<br><strong>Current max bid:</strong> $');
        print(setup.formatNumber(s.slaveprice));
      });
    });
  }
  text(' ');
  if (s.round === 6) {
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    delete s.topprice;
    html(' <strong>Auction master:</strong> ');
    el('em', {}, () => {
      text('Going first, second... And third! The lucky buyer is');
      el('strong', {}, () => {
        text(' ');
        if (s.bid === 1) {
          show(s.bidder1, '$bidder1');
          text('!');
        }
        text(' ');
        if (s.bid === 2) {
          show(s.bidder2, '$bidder2');
          text('!');
        }
        text(' ');
        if (s.bid === 3) {
          show(s.bidder3, '$bidder3');
          text('!');
        }
        text(' ');
        if (s.bid === 4) {
          show(s.bidder4, '$bidder4');
          text('!');
        }
        text(' ');
        if (s.bid === 5) {
          show(s.bidder5, '$bidder5');
          text('!');
        }
        text(' ');
      });
      text(' ');
    });
    html('<br><br><br><br>');
    el('center', {}, () => {
      el('strong', {}, () => {
        el('div', { class: 'tex19px uppernocut' }, () => {
          show(s.girlname, '$girlname');
          text(' ');
          show(s.last, '$last');
        });
        html('<br> has been removed from your household! ');
      });
    });
    html('<br><br><br>');
    el('div', { class: 'future center tex19px' }, () => {
      el('div', { class: 'green' }, () => {
        text('$');
        print(setup.formatNumber(s.slaveprice));
      });
      text(' added to Inventory!  ');
      if (s.auxp >= -99) {
        text(' ');
        s.auxp += 1;
        text(' ');
        if (s.slaveprice >= 15000) {
          text(' ');
          s.auxp += 1;
          text(' ');
        }
        text(' ');
        if (s.slaveprice >= 25000) {
          text(' ');
          s.auxp += 1;
          text(' ');
        }
        text(' ');
        if (s.slaveprice >= 50000) {
          text(' ');
          s.auxp += 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.slaveprice >= 5000) {
        text(' ');
        t.baseinf = s.slaveprice / 30;
        text(' ');
        if (t.npc.int >= 80) {
          t.baseinf += 100;
        }
        text(' ');
        if (t.npc.beauty >= 80) {
          t.baseinf += 100;
        }
        text(' ');
        if (t.npc.charisma >= 80) {
          t.baseinf += 100;
        }
        text(' ');
        if (t.npc.virgin === true) {
          t.baseinf += 100;
        }
        text(' ');
        if (t.npc.analvirgin === true) {
          t.baseinf += 100;
        }
        text(' ');
        if (s.faction.ikaanos.lib <= 9) {
          t.baseinf *= 2;
        }
        text(' ');
        if (s.faction.ikaanos.lib >= 10 && s.faction.ikaanos.lib <= 29) {
          t.baseinf *= 1.5;
        }
        text(' ');
        if (s.faction.ikaanos.lib >= 50) {
          t.baseinf *= 0.5;
        }
        text(' ');
        if (s.faction.ikaanos.lib >= 70) {
          t.baseinf *= 0.5;
        }
        text(' ');
        if (s.faction.ikaanos.corruption >= 50) {
          text(' ');
          if (t.npc.likesadist >= 100) {
            text(' ');
            t.baseinf += 100;
            text(' ');
          } else if (t.npc.likesadist >= 80) {
            text(' ');
            t.baseinf += 75;
            text(' ');
          } else if (t.npc.likesadist >= 60) {
            text(' ');
            t.baseinf += 50;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        t.baseinf = Math.round(t.baseinf);
        text(' ');
        if (t.baseinf >= 1) {
          html('<br><br> Your ');
          el('strong', {}, () => {
            text('Influence (+');
            print(setup.formatNumber(t.baseinf));
            text(')');
          });
          text(' has increased! ');
          s.credit += t.baseinf;
        }
        text(' ');
      }
      s.cash += s.slaveprice;
      s.missiontake = true;
      s.removebutt = true;
      if (s.likesadist >= 80 && s.faction.ikaanos.corruption <= 69) {
        s.faction.ikaanos.corruption += 1;
      }
    });
    delete s.b1pro;
    delete s.b2pro;
    delete s.b3pro;
    delete s.b4pro;
    delete s.b5pro;
    delete s.bidder1;
    delete s.bidder2;
    delete s.bidder3;
    delete s.bidder4;
    delete s.bidder5;
    delete s.bid;
  }
}
