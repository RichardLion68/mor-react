// Migrated from Twine passage "AleTexts" (tags: nobr).
import { either, el, html, include, print, random, s, setup, show, t, text, values } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'AleTexts', tags: ['nobr'] };

export default function p_AleTexts() {
  t.ran = random(1, 10);
  if (s.action === 2) {
    text(' ');
    if (t.ran === 1) {
      text(
        " You place yourself comfortably at one of the tables and prepare for a long night of food and drink. The Alebarrel is already loud, and it's only getting started. ",
      );
    }
    text(' ');
    if (t.ran === 2) {
      text(
        " You settle in for a night of feasting and strong ale at The Alebarrel. Whatever else happens, you're not leaving hungry - nor unentertained. ",
      );
    }
    text(' ');
    if (t.ran === 3) {
      text(' You prepare yourself for a long evening at The Alebarrel and place yourself at one of the tables. ');
    }
    text(' ');
    if (t.ran === 4) {
      text(
        ' You get ready for a night of eating, drinking and killing time at The Alebarrel. The tavern feels pretty busy tonight. ',
      );
    }
    text(' ');
    if (t.ran === 5) {
      text(' You brace yourself for a long night of drinking and conversation at The Alebarrel. ');
    }
    text(' ');
    if (t.ran === 6) {
      text(
        ' You place yourself at one of the tables and prepare for food, drink and whatever else might follow. In Myrdalen, nights like this rarely stay quiet. ',
      );
    }
    text(' ');
    if (t.ran === 7) {
      text(
        ' You settle down at one of the tables and prepare yourself for a night of drink, gambling and interesting conversations. ',
      );
    }
    text(' ');
    if (t.ran === 8) {
      text(' You get ready for a night of feasting and hearty laughter and place yourself at one of the tables. ');
    }
    text(' ');
    if (t.ran === 9) {
      text(
        " You prepare for an interesting evening of drinks and games at The Alebarrel. It's a familiar routine here in Myrdalen, and the tavern is already filling up with thirsty myrdalians. ",
      );
    }
    text(' ');
    if (t.ran === 10) {
      text(
        " You sit back at one of the tables and prepare yourself for the night ahead. Food is coming, and the ale won't stop flowing anytime soon. ",
      );
    }
    text(' ');
    if (t.genmerc !== undefined && t.genmerc !== 'Rhea') {
      html('<br><br>');
      t.ran2 = random(1, 20);
      el('strong', {}, () => {
        show(t.genmerc, '_genmerc');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.genmerc !== 'Bud') {
          text(' ');
          if (t.ran2 === 1) {
            text('Just what I needed. Hope the evening brings a good laugh.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Feels good to sit down for once. My feet were killing me.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Ahh... This place got the smell of a good night.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('(Laughs) If this ale is half as strong as they say, we will sleep well tonight.');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('Place like this makes you forget the squalor outside.');
          }
          text(' ');
          if (t.ran2 === 6) {
            text('I could get used to evenings like this, not gonna lie.');
          }
          text(' ');
          if (t.ran2 === 7) {
            text('You gonna try your luck tonight, Commander?');
          }
          text(' ');
          if (t.ran2 === 8) {
            text(
              "I heard Mr. Baardson doesn't allow prostitutes in here. (Laughs) At least we can stay focused on the games.",
            );
          }
          text(' ');
          if (t.ran2 === 9) {
            text('Hope you have coin, Commander.');
          }
          text(' ');
          if (t.ran2 === 10) {
            text('Ahh. the so called "Womb of Myrdalen". Warm and cozy.');
          }
          text(' ');
          if (t.ran2 === 11) {
            text('Let us enjoy it while it lasts. We might face our creator tomorrow.');
          }
          text(' ');
          if (t.ran2 === 12) {
            text('Let me fetch some mugs, Commander.');
          }
          text(' ');
          if (t.ran2 === 13) {
            text('I will admit it. I was looking forward to this stop.');
          }
          text(' ');
          if (t.ran2 === 14) {
            text('Good place to listen, Commander. People talk when they drink.');
          }
          text(' ');
          if (t.ran2 === 15) {
            text('Just say the word if you want to leave early.');
          }
          text(' ');
          if (t.ran2 === 16) {
            text("I think I smell ribs. Can't get better food than that.");
          }
          text(' ');
          if (t.ran2 === 17) {
            text('Ale first, personal anecdotes later. That is my rule.');
          }
          text(' ');
          if (t.ran2 === 18) {
            text('(Laughs) Try not to start any trouble tonight, yeah?');
          }
          text(' ');
          if (t.ran2 === 19) {
            text('This place has so many stories to tell.');
          }
          text(' ');
          if (t.ran2 === 20) {
            text('Alright. Let us see how this night turns out.');
          }
          text(' ');
        } else if (t.genmerc === 'Bud') {
          text(' ');
          t.ran2 = random(1, 8);
          text(' ');
          if (t.ran2 === 1) {
            text("Too bad this place doesn't allow pussy. A damn shame, yo.");
          }
          text(' ');
          if (t.ran2 === 2) {
            text("Yo! Party's starting!");
          }
          text(' ');
          if (t.ran2 === 3) {
            text("Sittin' down with my favorite bro. What could go wrong.");
          }
          text(' ');
          if (t.ran2 === 4) {
            text('The Budman will "do" Myrdalen tonight. Hide your daughters!');
          }
          text(' ');
          if (t.ran2 === 5) {
            text("(Laughs) Hide your daughters. The Budman's here!");
          }
          text(' ');
          if (t.ran2 === 6) {
            text("You buyin', bro?");
          }
          text(' ');
          if (t.ran2 === 7) {
            text("Let's get this party started!");
          }
          text(' ');
          if (t.ran2 === 8) {
            text("I once did 16 beers in a row. No food. I'll aim for a new record tonight.");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.action === 3) {
    text(' ');
    addhours(2);
    text(' ');
    s.daycount += 20;
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.mastercharm;
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    s.chance -= random(1, 20);
    text(' ');
    s.chance += t.alerep;
    text(' ');
    if (t.ran === 1) {
      text(
        ' You spend a couple of hours socializing with the locals, sharing drinks and talking about everyday subjects ranging from Myrdalen to the political situation in Ikaanos. You notice how time passes easily inside the Alebarrel – probably due to the easy and cheerful atmosphere. ',
      );
    }
    text(' ');
    if (t.ran === 2) {
      text(
        ' You spend a couple of hours socializing with the patron of The Alebarrel, moving from table to table and exchanging a few words with familiar faces. ',
      );
    }
    text(' ');
    if (t.ran === 3) {
      text(
        ' You pass some time inside the Alebarrel, listening to rumors, talking to locals and discussing everyday topics.  ',
      );
    }
    text(' ');
    if (t.ran === 4) {
      text(
        ' You spend several hours in easy company and camaraderie, drinking and socializing with whoever happens to sit nearby. It is a welcome break from the world outside. ',
      );
    }
    text(' ');
    if (t.ran === 5) {
      text(
        ' You settle in and let the evening unfold around you, sharing stories and laughter with the locals. Before you know it, several hours have passed. ',
      );
    }
    text(' ');
    if (t.ran === 6) {
      text(' You spend several hours in the Alebarrel, making casual conversation and enjoying the atmosphere.  ');
    }
    text(' ');
    if (t.ran === 7) {
      text(
        ' You spend a couple of hours socializing around the tables, exchanging news and rumors with other patrons. The tavern feels alive – with a surprisingly wholesome atmosphere. ',
      );
    }
    text(' ');
    if (t.ran === 8) {
      text(
        ' You spend a couple of hours blending in with the crowd, talking, drinking and letting the atmosphere wash over you. ',
      );
    }
    text(' ');
    if (t.ran === 9) {
      text(
        ' You spend a couple of hours inside the Alebarrel, passing the time with friendly chatter and shared drinks with other patrons. It is an easy way to forget the world outside. ',
      );
    }
    text(' ');
    if (t.ran === 10) {
      text(
        ' You devote a couple of hours to simple socializing and enjoying the company of others without any clear goal. ',
      );
    }
    t.talker = either(
      'Sven Baardson',
      'Lennart Bladh',
      'Malak Stronghald',
      'Ananir Awalaj',
      'Daniel Moberg',
      'Kalle Sot',
      'Henrik Larsson',
      'Tomas Almberger',
      'Jenny Svensson',
      'Helmut Katt',
      'Bo Munk',
      'Bo Karlsson',
      'Mikael Bambas',
      'Jonathan Ekholm',
      'Engla Sot',
      'Holly Holmgren',
      'Leif Gudmundsen',
      'Harald Korpbjörn',
      'Sigrid Åkesdotter',
      'Åke Gustavsson',
      'Agnes Baardson',
      'Helmut Harnel',
      'Jonathan Ek',
      'Björn Eskilsson',
    );
    t.workplace = either(
      'Myrdalen Docks',
      'The North Field',
      'The South Cave',
      'The Ebba mine',
      'Falu House',
      'Westside Assembly Plant',
      'The Emerson Plant',
      'A Raikan store',
      'The Raikan holding facility',
      'Myrdalen jail',
      'Odensborg',
    );
    t.ran3 = random(1, 40);
    html('<br><br>');
    el('strong', {}, () => {
      show(t.talker, '_talker');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.ran3 === 1) {
        text('I always come here after my shift. It is a nice place.');
      }
      text(' ');
      if (t.ran3 === 2) {
        text("I seldom see a Redhavenite in here. Something happened to Furry's?");
      }
      text(' ');
      if (t.ran3 === 3) {
        text("Ale is cheap tonight. Guess we're not drinking enough. Skål!");
      }
      text(' ');
      if (t.ran3 === 4) {
        text(
          "This place used to be louder, believe it or not. All changed when Agnes started working here. Mr. Baardson threw out all goldwalkers, turned this into a Ma and Pa-place. I don't mind it. Pussy's cheap in Watery Eyes.",
        );
      }
      text(' ');
      if (t.ran3 === 5) {
        text("You look like someone who has walked far. I guess you're not from around here.");
      }
      text(' ');
      if (t.ran3 === 6) {
        text(
          "I've been coming here since before the Agnes era. Whole place turned into a joke after that. I like pussy. I dunno why Mr. Baardson threw out all the Watery Eye Goldies. Sadly, my leg's too bad for the walk down there.",
        );
      }
      text(' ');
      if (t.ran3 === 7) {
        text('If you want rumors, sit near the bar. There are tons of shit going on in Myrdalen.');
      }
      text(' ');
      if (t.ran3 === 8) {
        text('Ale tastes better than it looks. Trust me.');
      }
      text(' ');
      if (t.ran3 === 9) {
        text("Myrdalen is quiet these days. Too quiet, if you ask me. But most people say that's a good thing.");
      }
      text(' ');
      if (t.ran3 === 10) {
        text("You are not from around here, are you? Everyone's welcome, though. Skål!");
      }
      text(' ');
      if (t.ran3 === 11) {
        text('Most deals start with a drink in this place. ');
      }
      text(' ');
      if (t.ran3 === 12) {
        text('(Laughs) The Alebarrel has survived worse than us.');
      }
      text(' ');
      if (t.ran3 === 13) {
        text('I come here to forget the ruins outside. I like the atmosphere. Everyone in here feels like family.');
      }
      text(' ');
      if (t.ran3 === 14) {
        text("Careful where you sit. That bench bites back. Especially if you've had a few beers already. Cheers!");
      }
      text(' ');
      if (t.ran3 === 15) {
        text('Some nights are for drinking. Some are for listening. Others for gambling!');
      }
      text(' ');
      if (t.ran3 === 16) {
        text("If trouble starts, it starts near the door. Mr. Baardson won't let in the raiders from Watery Eyes.");
      }
      text(' ');
      if (t.ran3 === 17) {
        text('Do not mind the noise. (Laughs) It keeps the ghosts away. Skål!');
      }
      text(' ');
      if (t.ran3 === 18) {
        text("I have seen better days. But I'm always up for a good conversation. So… You're from Redhaven. ");
        if (s.credit >= 50000) {
          text("Your name's familiar.");
        }
        text(' ');
      }
      text(' ');
      if (t.ran3 === 19) {
        text(
          "People talk too much after the second mug. I prefer the quiet in here. That's why I don't go down to Watery anymore.",
        );
      }
      text(' ');
      if (t.ran3 === 20) {
        text('You picked a good night to show up. ');
        if (s.credit >= 50000) {
          text("I think I know you. You're the king from Redhaven, right?");
        }
        text(' ');
      }
      text(' ');
      if (t.ran3 === 21) {
        text("The ale tastes stronger after 10 PM. I guess it's Mr. Baardson's strange way of saying he's closing.");
      }
      text(' ');
      if (t.ran3 === 22) {
        text('Everyone here has a story. What about you? ');
        if (s.credit >= 50000) {
          text("You're that warlord from Redhaven. Bet you got tons to tell.");
        }
        text(' ');
      }
      text(' ');
      if (t.ran3 === 23) {
        text("I do not stay past midnight anymore. Mostly because Mr. Baardson don't want us here after midnatt.");
      }
      text(' ');
      if (t.ran3 === 24) {
        text(
          "Table over there always brings bad luck. That's where the former tavern owner, Harald Baardson, met his fate. Some guy slit his throat after losing a board game. Don't mention it to Sven.",
        );
      }
      text(' ');
      if (t.ran3 === 25) {
        text('Work was hell today. This ale will help. Yeah. I work over at ');
        show(t.workplace, '_workplace');
        text(". Gods, it's not a pretty place.");
      }
      text(' ');
      if (t.ran3 === 26) {
        text("You hear things in here if you keep quiet. I'm a listener, not much of a talker.");
      }
      text(' ');
      if (t.ran3 === 27) {
        text('I remember when this place first reopened. After Harald Baardson was killed. Those were some wild days.');
      }
      text(' ');
      if (t.ran3 === 28) {
        text('Just finished my shift over at ');
        show(t.workplace, '_workplace');
        text('. I need a dozen ales to get my bearings straight.');
      }
      text(' ');
      if (t.ran3 === 29) {
        text("Some faces come and go. Others never leave. You're a stayer or leaver?");
      }
      text(' ');
      if (t.ran3 === 30) {
        text(
          "The bartender sees everything. Don't try anything with his daughter. He'll personally break your neck if you do that.",
        );
      }
      text(' ');
      if (t.ran3 === 31) {
        text("If you need work, someone here knows someone. Don't try your luck over at ");
        show(t.workplace, '_workplace');
        text(". That's where I work. Awful place.");
      }
      text(' ');
      if (t.ran3 === 32) {
        text("This seat is warm. Means I'll be staying. Let me know if you're up for another conversation later.");
      }
      text(' ');
      if (t.ran3 === 33) {
        text("So, how's things up at Redhaven? Years since I've been there.");
      }
      text(' ');
      if (t.ran3 === 34) {
        text(
          "I would not wander Myrdalen alone at night. Place's pretty safe but you got the face of someone who attracts trouble.",
        );
      }
      text(' ');
      if (t.ran3 === 35) {
        text(
          "People behave when the guards drink here. Look, over there. Three guys from Odensborg. They're friends with Mr. Baardson.",
        );
      }
      text(' ');
      if (t.ran3 === 36) {
        text(
          "I miss the days when this place was packed with young pussy. Mr. Baardson won't let goldwalkers in anymore after Agnes started here. Shame.",
        );
      }
      text(' ');
      if (t.ran3 === 37) {
        text(
          "Nothing good happens fast in this tavern. It's a quiet place. Mr. Baardson wants it that way. Collecting easy gold for his family.",
        );
      }
      text(' ');
      if (t.ran3 === 38) {
        text("You can learn a lot just by being patient. That's my word of wisdom for tonight!");
      }
      text(' ');
      if (t.ran3 === 39) {
        text("You're a drinker or a talker? I'm both. ");
      }
      text(' ');
      if (t.ran3 === 40) {
        text("Well, at least we are alive tonight. That's something, right? Cheers to health!");
      }
      text(' ');
    });
    html('<br><br>');
    t.charm = true;
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html(
        "<br><br> You're perceived as an honorable and interesting man.  <br><br> Your <strong>" +
          'Reputation (Alebarrel)</strong> has increased <strong>(+1)</strong>! ',
      );
      s.alerep += 1;
      text('  ');
    } else {
      text(' ');
      include('Fail');
      html(
        '<br><br>' + " You don't leave any lasting marks on tonight's crowd – you're just another guy in the crowd. ",
      );
    }
    text(' ');
    t.ran = random(1, 10);
    text(' ');
    if (t.genmerc !== undefined && t.genmerc !== 'Bud' && t.genmerc !== 'Rhea') {
      html('<br><br>');
      el('strong', {}, () => {
        show(t.genmerc, '_genmerc');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Ouff… My head feels heavier than a coilgun.');
        }
        text(' ');
        if (t.ran === 2) {
          text('You sure know how to pick a good tavern. Didn’t see the time fly by.');
        }
        text(' ');
        if (t.ran === 3) {
          text('Thanks for taking me, Commander.');
        }
        text(' ');
        if (t.ran === 4) {
          text('I hope you remember most of what happened. Phew. Lots of chattering in here.');
        }
        text(' ');
        if (t.ran === 5) {
          text('Are we done here, Commander?');
        }
        text(' ');
        if (t.ran === 6) {
          text('The locals seem friendly enough.');
        }
        text(' ');
        if (t.ran === 7) {
          text('This was good. Just what I needed.');
        }
        text(' ');
        if (t.ran === 8) {
          text('You handled yourself ');
          if (s.chance <= 0) {
            text('eeh… pretty');
          }
          text(' well tonight, Commander. Not that I doubted you.');
        }
        text(' ');
        if (t.ran === 9) {
          text('I’ll admit it, I like Myrdalen.');
        }
        text(' ');
        if (t.ran === 10) {
          text('Let’s get some rest before we do anything stupid tomorrow. Tonight was enough for me.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.budhere === true) {
      html('<br><br><strong>Bud:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("It sucks there's no pussy around here. ");
        }
        text(' ');
        if (t.ran === 2) {
          text('Yo, bro! I fucking love you, man.');
        }
        text(' ');
        if (t.ran === 3) {
          text("Let's do a tavern crawl. Watery Eyes next, then Furry's?");
        }
        text(' ');
        if (t.ran === 4) {
          text("Budman's left his mark in Myrdalen. Yeah.");
        }
        text(' ');
        if (t.ran === 5) {
          text('Now I call this tavern buddified. (Laughs) They should be honored.');
        }
        text(' ');
        if (t.ran === 6) {
          text("There's no pussy here? What the fuck…");
        }
        text(' ');
        if (t.ran === 7) {
          text("That Agnes girl's pretty cute. Better not try my luck. Even if the Budman can get whoever he wants.");
        }
        text(' ');
        if (t.ran === 8) {
          text('The Alebarrel. Buddified. Mission accomplished.');
        }
        text(' ');
        if (t.ran === 9) {
          text('(Grin) The booze in here sucks.');
        }
        text(' ');
        if (t.ran === 10) {
          text("Where to next, bro? Are we stayin' here?");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.ran3 <= 4 && s.mastercharm <= 89) {
      html('<br><br> Your <strong>CHARISMA (+1)</strong> has increased! ');
      s.mastercharm += 1;
      text(' ');
    }
    html('<br><br>');
    for (t.goer of values(s.npc)) {
      text(' ');
      if (t.goer.dayblock === 999) {
        text(' ');
        if (t.goer.traitiron === undefined) {
          text(' ');
          show(t.goer.girlnames, '_goer.girlnames');
          html(' <strong>Happiness (+1)</strong> has increased!<br>');
          t.goer.happiness += 1;
        }
        text(' ');
        if (t.goer.traitatt >= 96) {
          show(t.goer.girlnames, '_goer.girlnames');
          html(' <strong>Attention Whore Trait Value (-1)</strong> has decreased!<br>');
          t.goer.traitatt -= 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.action === 4) {
    text(' ');
    if (t.ran === 1) {
      text(
        ' You spend the evening chugging down mug after mug of ale, drinking at a steady pace. The warmth settles in slowly and eases  both body and mind. ',
      );
    }
    text(' ');
    if (t.ran === 2) {
      text(" You spend a couple of hours drinking the house's ale. It's rough and strong, but does its job well. ");
    }
    text(' ');
    if (t.ran === 3) {
      text(
        " You lean back at one of the tables and drink casually, letting the hours drift by between long swallows. The noise of The Alebarrel fades into the background, even if you're completely engulfed by the pleasant atmosphere. ",
      );
    }
    text(' ');
    if (t.ran === 4) {
      text(
        ' You take your time with the ale, savoring each mouthful - and it is stronger than it looks, with a warm bite that settles in your chest. ',
      );
    }
    text(' ');
    if (t.ran === 5) {
      text(' ');
      t.ran2 = random(1, 5);
      html(
        " You drink freely, not counting the mugs as they come and go, served by one of the two waitresses working here, Agnes Baardson, the tavern keeper's daughter, and Frida Annelund, a gorgeous-looking blonde in her early twenties. <br>" +
          '<br>',
      );
      if (s.weatherroll <= 5) {
        html(' <strong>Agnes:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text('This next one comes from the brewery in Watery Eyes. I hope you like it, Sir.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Let me refill your mug, Sir. Enjoy.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text("Okay, this is the last one. We don't want to risk any trouble here.");
          }
          text(' ');
          if (t.ran2 === 4) {
            text("Another Smithwick's? Here you go. Hope you enjoy it.");
          }
          text(' ');
          if (t.ran2 === 5) {
            text('Ale for gold. (Smiles) An ancient trade. ');
          }
          text(' ');
        });
        text(' ');
      } else {
        html(' <strong>Frida:</strong> ');
        el('em', {}, () => {
          text(' (Heavy Scandinavian accent) ');
          if (t.ran2 === 1) {
            text('Here is you ale, Sir. I hope you like.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('I hope Sir enjoys it here. I pour another for you.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('You wants to pay now or later? I got tab on you, not worry.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('I hope you like the ale, Sir. Here is other one.');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('You have far from too much. Here, enjoy another.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.ran === 6) {
      text(
        ' You keep your ale close, drinking without rushing it. It tastes delightful and you make sure to enjoy every sip of the cold beverage. ',
      );
    }
    text(' ');
    if (t.ran === 7) {
      text(
        ' You drink deep and often, trying to match the pace of the tavern around you. The warmth spreads quickly in your chest and you feel very grounded when starting your fourth jug. ',
      );
    }
    text(' ');
    if (t.ran === 8) {
      text(
        ' You sip your ale while watching the room and the other patrons. It is a comfortable rhythm and you fall into it sometime after your third mug. ',
      );
    }
    text(' ');
    if (t.ran === 9) {
      html(
        " You raise your mug more times than you intended, caught up in the mood of The Alebarrel. The night blurs pleasantly around you and you try to enjoy every second of it. You're served in a timely manner by one of the waitresses, who never lets you sit with an empty mug. <br>" +
          '<br>',
      );
      if (s.weatherroll <= 5) {
        html(' <strong>Agnes:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran2 === 1) {
            text("You seem to be enjoying yourself (smiles). Here's another one.");
          }
          text(' ');
          if (t.ran2 === 2) {
            text("You're safe. (Smiles) Nowhere near unpleasant. Have another one, Sir.");
          }
          text(' ');
          if (t.ran2 === 3) {
            text("Have another one. I think you'll like this.");
          }
          text(' ');
          if (t.ran2 === 4) {
            text("This ale here's special. Comes from New Paris. Brewed by monks. Hope you enjoy it.");
          }
          text(' ');
          if (t.ran2 === 5) {
            text("(Smiles) Everything's fine here, I hope?");
          }
          text(' ');
        });
        text(' ');
      } else {
        html(' <strong>Frida:</strong> ');
        el('em', {}, () => {
          text(' (Heavy Scandinavian accent) ');
          if (t.ran2 === 1) {
            text('Here. Happy drink, Sir.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("Sanger, here's more öl. Thanks.");
          }
          text(' ');
          if (t.ran2 === 3) {
            text('I give more? Here.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('You look like enjoying yourself. Let me fill.');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('More? Here you go, Sir.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.ran === 10) {
      text(
        " You drink until the ale loosens your shoulders and dulls the edge of the day. The beverages you're served taste wonderful and settles in your chest with an almost divine warmth. ",
      );
    }
    text(' ');
    if (t.genmerc !== undefined && t.genmerc !== 'Rhea' && t.genmerc !== 'Bud') {
      html('<br><br>');
      el('strong', {}, () => {
        show(t.genmerc, '_genmerc');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('HA. This ale goes down easier than I expected.');
        }
        text(' ');
        if (t.ran === 2) {
          text('One mug turns into three in a place like this. Always does, brother.');
        }
        text(' ');
        if (t.ran === 3) {
          text("Strong stuff. You can feel it settle. I'll be sleeping well tonight.");
        }
        text(' ');
        if (t.ran === 4) {
          text('I forgot how real Aesir ale tastes like.');
        }
        text(' ');
        if (t.ran === 5) {
          text("Another round? You're buying?");
        }
        text(' ');
        if (t.ran === 6) {
          text('This is the kind of drinking I can get behind. Yeah.');
        }
        text(' ');
        if (t.ran === 7) {
          text('Careful. This ale has teeth. Good thing I like it.');
        }
        text(' ');
        if (t.ran === 8) {
          text('OOoh… I am starting to feel warmer than I should.');
        }
        text(' ');
        if (t.ran === 9) {
          text("(Shares an anecdote) …and that's where I am today. Never in my life imagined it.");
        }
        text(' ');
        if (t.ran === 10) {
          text('Commander… If we stay much longer, tomorrow is going to hurt.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.budhere === true) {
      html('<br><br>');
      t.ran2 = random(1, 5);
      html('<strong>Bud:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran2 === 1) {
          text("This ale's making my cock throb. I want pussy!");
        }
        text(' ');
        if (t.ran2 === 2) {
          text('(Slurred voice) ');
          show(s.pcFirstName, '$pcFirstName');
          text(
            "… You are my fucking brother, yo. We're more brothers than that piss-tart who left you with that mess in Redhaven. Fuck Joseph! Long live The Budman and ",
          );
          show(s.pcFirstName, '$pcFirstName');
          text('!');
        }
        text(' ');
        if (t.ran2 === 3) {
          text("Oh man, I'm seeing double. Good shit.");
        }
        text(' ');
        if (t.ran2 === 4) {
          text(
            "(Slurred voice) All I'm missing now is a young girl crawling underneath the table, serving The Budman. Good for Mr. Baardson the ale's good or I'd tell him some really serious shit.",
          );
        }
        text(' ');
        if (t.ran2 === 5) {
          text('This is fucking life, yo!');
        }
        text(' ');
      });
      text(' ');
    }
    html('<br><br>');
    if (t.rank <= 1) {
      html(' <strong>Sten:</strong> ');
      el('em', {}, () => {
        show(s.mctitle, '$mctitle');
        text(". It's on the house. You're The Champion of The Alebarrel. Enjoy.");
      });
      text(' ');
    } else if (s.trulsnote === 1) {
      html(' <strong>Sten:</strong> <em>A friend of my brother drinks for free. Enjoy!</em> ');
    } else {
      text(' ');
      s.cash -= 6;
      text(' ');
      t.cost = 6;
      text(' ');
      if (s.followers >= 1) {
        s.cash -= 6 * s.followers;
        t.cost += 6 * s.followers;
      }
      html(' <strong>Cost:</strong> $');
      show(t.cost, '_cost');
      text('. ');
    }
    html('<br><br>');
    for (t.goer of values(s.npc)) {
      text(' ');
      if (t.goer.dayblock === 999) {
        text(' ');
        if (t.goer.traitiron === undefined) {
          text(' ');
          show(t.goer.girlnames, '_goer.girlnames');
          html(' <strong>Happiness (+1)</strong> has increased!<br>');
          t.goer.happiness += 1;
        }
        text(' ');
        if (t.goer.traitatt >= 96) {
          show(t.goer.girlnames, '_goer.girlnames');
          html(' <strong>Attention Whore Trait Value (-1)</strong> has decreased!<br>');
          t.goer.traitatt -= 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    s.drunk += either(5, 6, 10, 12);
    text(' ');
  }
  text('   ');
  if (s.action === 5) {
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text(' ');
    include('DiceRolls');
    text(' ');
    t.rangedskill = true;
    text(' ');
    s.chance = s.ranged;
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    s.chance -= 40;
    text(' ');
    if (s.masterint >= 90) {
      s.chance += 10;
    }
    text(' ');
    if (s.alewins >= 2) {
      s.chance += s.alewins * 0.5;
    }
    text(' ');
    s.chance = Math.round(s.chance);
    text(' ');
    t.op1 = either(
      'Sven Baardson',
      'Toskil Svensson',
      'Marcus Happer',
      'Daniel Moberg',
      'Henkel Lindblom',
      'Sebastian Persson',
      'Eliot Tarnas',
      'Viktor Ehrenberg',
      'Tomas Natt och Dag',
      'Jonas Ek',
      'Lennart Bladh',
    );
    text(' ');
    t.op2 = either(
      'Tamas Esterhazy',
      'Saga Ekholm',
      'Elinor Backberg',
      'Damian Westerberg',
      'Lukas Renklint',
      'Peter Westlund',
      'David Hjalmarsson',
      'Harald Jom',
      'Ansgar Ribbing',
      'Gunnar Skoog',
    );
    text(' You decide to pass the time throwing knives with ');
    show(t.op1, '_op1');
    text(' and ');
    show(t.op2, '_op2');
    html(
      ', two other tavern patrons. The aim is to hit the Moonface as many times as possible. If no one lands a hit, the closest throw takes the win. <br>' +
        '<br>' +
        ' While only those who place bets can win prize money, climbing the legendary ranks of The Alebarrel comes with other rewards, such as free ale and a solid reputation.<br>' +
        '<br>',
    );
    el('strong', {}, () => {
      show(t.op1, '_op1');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      t.ran = random(1, 10);
      text(' ');
      if (t.ran === 1) {
        if (t.op1 === 'Lennart Bladh') {
          text('I doubt Redhaven has what it takes to impress.');
        } else {
          text("Redhaven versus Myrdalen? Let's do this.");
        }
      }
      text(' ');
      if (t.ran === 2) {
        text("(Laughs) You fucking Redhavenites can't hit a charuck if you're standing next to it.");
      }
      text(' ');
      if (t.ran === 3) {
        text('May the best man win. ');
        if (t.op2 === 'Saga Ekholm' || t.op2 === 'Elinor Backberg') {
          text('(Glances at ');
          show(t.op2, '_op2');
          text(" and laughs) We can't allow a woman to beat us.");
        }
      }
      text(' ');
      if (t.ran === 4) {
        text("(Laughs) I'm gonna crack that fucking moon tonight.");
      }
      text(' ');
      if (t.ran === 5) {
        if (t.op1 === 'Sven Baardson') {
          text('Might as well give up. I will claim victory, for House Baardson.');
        } else {
          text('Aim for the moon, boys.');
        }
      }
      text(' ');
      if (t.ran === 6) {
        text("This'll be good practice.");
      }
      text(' ');
      if (t.ran === 7) {
        text(
          "(Glances at you) Hehe, you know who I am, right? Might as well give up. Save you from gettin' humiliated.",
        );
      }
      text(' ');
      if (t.ran === 8) {
        text("I've taken down many moons. You  go ahead and start, ");
        show(t.op2, '_op2');
        text('.');
      }
      text(' ');
      if (t.ran === 9) {
        text("Let's bring the moon down, boys.");
      }
      text(' ');
      if (t.ran === 10) {
        text("Try not to shiver. I know, I know, I'm a legend.");
      }
      text(' ');
    });
    html('<br><br>');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      s.missiontake = true;
      html("<br><br> After a quick but intense session, you're eventually declared the winner! <br><br>");
      el('strong', {}, () => {
        show(t.op2, '_op2');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('You got a nice hand there, ');
          show(s.mctitle, '$mctitle');
          text('. Congratulations.');
        }
        text(' ');
        if (t.ran === 2) {
          text("I was too drunk! I would've beaten you.");
        }
        text(' ');
        if (t.ran === 3) {
          text("I didn't know Redhavenites were so good at throwing knives. Congratulations.");
        }
        text(' ');
        if (t.ran === 4) {
          text('Bah. You should see me during a real fight.');
        }
        text(' ');
        if (t.ran === 5) {
          text('HA! I almost had you.');
        }
        text(' ');
        if (t.ran === 6) {
          text('Gah. I need more ale.');
        }
        text(' ');
        if (t.ran === 7) {
          text('Fan också!');
        }
        text(' ');
        if (t.ran === 8) {
          text('HA! Good fight. You won fair and square.');
        }
        text(' ');
        if (t.ran === 9) {
          text("Let's have another throw tomorrow. I hope I'll see you here, ");
          show(s.pcFirstName, '$pcFirstName');
          text('.');
        }
        text(' ');
        if (t.ran === 10) {
          text('That was so close!');
        }
        text(' ');
      });
      html('<br><br> Your <strong>Reputation (Alebarrel)</strong> has increased <strong>(+1)</strong>! ');
      s.alewins += 1;
      text(' ');
    } else {
      text(' ');
      include('Fail');
      html('<br><br>');
      if (t.ran <= 5) {
        show(t.op1, '_op1');
      } else {
        show(t.op2, '_op2');
      }
      html(' is declared the winner after an intense session! <br><br>');
      if (s.chance >= -10) {
        text('You came in second place, however.');
      } else {
        text('Unfortunately, you finished last.');
      }
      text(' ');
    }
    text(' ');
  }
  text('   ');
  if (s.action === 6) {
    text(' ');
    if (s.action6 !== true) {
      text(' ');
      s.action7 = either(
        'Sven Baardson',
        'Malak Strongald',
        'Ananir Awala',
        'Daniel Moberg',
        'Kalle Sot',
        'Henrik Larsson',
        'Tomas Almberger',
        'Jenny Svensson',
        'Helmut Katt',
        'Bo Munk',
        'Bo Karlsson',
        'Mikael Bambas',
        'Jonathan Ekholm',
        'Engla Sot',
        'Holly Holmgren',
        'Leif Gudmundsen',
        'Harald Korpbjörn',
        'Sigrid Åkesdotter',
        'Åke Gustavsson',
        'Agnes Baardson',
        'Agnes Baardson',
      );
      text(' You decide to sit down and play some Hnefatafl against another ');
      if (s.action7 === 'Agnes Baardson') {
        text("player – who just happens to be the innkeeper's daughter, ");
        show(s.action7, '$action7');
      } else {
        text('tavern patron');
      }
      html(
        '. <br><br>' +
          ' Hnefatafl is an old boardgame of strategy, played on a checkered board with uneven sides. One player controls a king and his defenders, while the other commands a larger attacking force. Victory comes through careful positioning, trapping pieces and either capturing or escaping with the king. <br>' +
          '<br> After flipping a coin, it is decided that your opponent (',
      );
      show(s.action7, '$action7');
      text(') plays ');
      if (t.ran <= 5) {
        text('as the king');
      } else {
        text('as the attackers');
        s.action8 = true;
      }
      html('. <br><br>');
      el('strong', {}, () => {
        show(s.action7, '$action7');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.action8 === true) {
          text(' ');
          if (t.ran === 1) {
            text('You will not leave this board alive. I got you already.');
          }
          text(' ');
          if (t.ran === 2) {
            text('The king is already surrounded. This will be easy.');
          }
          text(' ');
          if (t.ran === 3) {
            text('(Laughs) I will enjoy defeating a king of Redhaven.');
          }
          text(' ');
          if (t.ran === 4) {
            text('There is no path out for you, my friend. I heard you Redhavenites are sloppy.');
          }
          text(' ');
          if (t.ran === 5) {
            text('Run if you want. We will close in.');
          }
          text(' ');
          if (t.ran === 6) {
            text('You are boxed in from the start. This will be an easy match.');
          }
          text(' ');
          if (t.ran === 7) {
            text('The board favors the hunters today.');
          }
          text(' ');
          if (t.ran === 8) {
            text('Your defenders will fall one by one. I feel the smell of victory.');
          }
          text(' ');
          if (t.ran === 9) {
            text('HA. This will end quickly. I am at my best when playing the attackers.');
          }
          text(' ');
          if (t.ran === 10) {
            text('The king does not escape tonight. May the best fighter win.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('Keep your pieces sharp, Redhavenite. I intend to escape.');
          }
          text(' ');
          if (t.ran === 2) {
            text("The king only needs one opening. I'm gonna find it.");
          }
          text(' ');
          if (t.ran === 3) {
            text('Let us see if you can hold me. I heard you Redhavenites are sloppy.');
          }
          text(' ');
          if (t.ran === 4) {
            text('(Laughs) I have slipped worse traps than this.');
          }
          text(' ');
          if (t.ran === 5) {
            text('Surround me if you can. ');
            if (s.action7 === 'Jenny Svensson') {
              text("I've dealt with worse men than you, good Sir (winks).");
            }
          }
          text(' ');
          if (t.ran === 6) {
            text("This'll be easy. All I need is a path to the edge.");
          }
          text(' ');
          if (t.ran === 7) {
            text('My king. My Oden. I will make him escape.');
          }
          text(' ');
          if (t.ran === 8) {
            text('I have patience. I know you will make the first mistake.');
          }
          text(' ');
          if (t.ran === 9) {
            text('Good luck.');
          }
          text(' ');
          if (t.ran === 10) {
            text("Protecting the king is easy. Getting him out is the challenge. I'm good at both.");
          }
          text(' ');
        }
        text(' ');
        t.ran2 = random(1, 5);
        text(' ');
        if (t.ran2 === 1) {
          text('You wanna make things a little more interesting or just play for fun?');
        }
        text(' ');
        if (t.ran2 === 2) {
          text("Why don't we bet something? My purse is pretty thick, but I want it to become thicker. Bet?");
        }
        text(' ');
        if (t.ran2 === 3) {
          text("Why don't we make things a little interesting? Wanna place a bet?");
        }
        text(' ');
        if (t.ran2 === 4) {
          text("I heard you're a pretty wealthy guy. Feel you wanna lighten that purse of yours?");
        }
        text(' ');
        if (t.ran2 === 5) {
          text('Oh, and we play for money, yes?');
        }
        text(' ');
      });
      text(' ');
    } else {
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      include('DiceRolls');
      text(' ');
      t.gambling = true;
      text(' ');
      s.chance = s.gambling;
      text(' ');
      s.chance -= random(1, 75);
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.masterint >= 70) {
        s.chance += 20;
      }
      text(' ');
      if (s.masterint >= 90) {
        s.chance += 20;
      }
      text(' ');
      if (s.masterint >= 120) {
        s.chance += 20;
      }
      text(' ');
      if (s.action7 === 'Agnes Baardson' || s.action7 === 'Sven Baardson') {
        s.chance -= 25;
      }
      text(' ');
      t.ran2 = random(1, 5);
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.hbet >= 1) {
          text(' ');
          if (t.ran2 === 1) {
            text("Here's some gold. It'll spice things up.");
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Of course. Gold is on the table.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Of course we play for money. Would be a waste of time otherwise.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text("Yeah. Here's some gold. I hope you can match it.");
          }
          text(' ');
          if (t.ran2 === 5) {
            text('I hope you can match this gold, ');
            show(s.action7, '$action7');
            text('. I heard you Myrdalians are poor. ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran2 === 1) {
            text('No money this time. We play for fun.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("No money. I don't want to make another Myrdalian poorer. You need the money. ");
          }
          text(' ');
          if (t.ran2 === 3) {
            text("Nah. I don't want to rob you. We play for fun.");
          }
          text(' ');
          if (t.ran2 === 4) {
            text('Nah. I have enough money already.');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('We play for fun. Let the others bet if they want. (Smiles) We all know the outcome already.');
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      if (t.ran === 1) {
        text('You and ');
        show(s.action7, '$action7');
        text(
          ' play a careful match, trading captures as the board slowly opens up. Neither side gives much away – at least not for the first 30 minutes. When you close in, the fight becomes vicious, however.',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text('The game with ');
        show(s.action7, '$action7');
        text(
          ' stretches on, marked by cautious moves and long pauses and extra ales. Each piece feels important and you move carefully toward your goal.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('You and ');
        show(s.action7, '$action7');
        text(
          ' settle into a tense rhythm, but the board change very little for the first 30 minutes. Each new move fills the crowd that surrounds you.',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text('The match against ');
        show(s.action7, '$action7');
        text(
          ' is methodical and tactical, with several close calls and narrow escapes. It keeps both of you focused as the minutes turn into hours.',
        );
      }
      text(' ');
      if (t.ran === 5) {
        text('You and ');
        show(s.action7, '$action7');
        text(
          ' play a steady game and pieces fall at a relatively measured pace. It is clear neither of you want to rush things.',
        );
      }
      text(' ');
      if (t.ran === 6) {
        text('The board between you and ');
        show(s.action7, '$action7');
        text(
          " becomes cluttered as the game drags on. Small mistakes nearly turn into big ones but you're able to put up a good mix between offense and defense.",
        );
      }
      text(' ');
      if (t.ran === 7) {
        text('Your match with ');
        show(s.action7, '$action7');
        text(
          ' is slow but intense, with long stretches of silence broken by sudden captures. After the first 30 minutes, a small crowd of tavern patrons have formed around you.',
        );
      }
      text(' ');
      if (t.ran === 8) {
        text('You and ');
        show(s.action7, '$action7');
        text(
          " play through several tense exchanges, each trying to force an opening. The balance shifts back and forth and there's no clear winner for the first 45 minutes.",
        );
      }
      text(' ');
      if (t.ran === 9) {
        text('The game against ');
        show(s.action7, '$action7');
        text(
          " turns into a battle of patience, with both sides testing each other’s defenses. You notice a trail of sweat running down your opponent's forehead as you close in on the first hour.",
        );
      }
      text(' ');
      if (t.ran === 10) {
        text('You and ');
        show(s.action7, '$action7');
        text(
          ' remain evenly matched throughout the game, the board changing just enough to keep things uncertain – and interesting.',
        );
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.chance <= 19) {
          text(" It's an extremely even match all up to the end where ");
          show(s.action7, '$action7');
          text(' makes a fatal mistake that declares you the winner! ');
        } else if (s.chance <= 39) {
          text(
            " The match is pretty tight, even if you saw your victory coming halfway through the game. It's either ",
          );
          show(s.action7, '$action7');
          text("'s many mistakes or your impressive gambling skill that eventually declares you the winner.  ");
        } else {
          text(' Even if your game had several interesting fights, you more or less dominate ');
          show(s.action7, '$action7');
          text(" and nobody's surprised once you're declared the winner. ");
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(s.action7, '$action7');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Damn it. I should have seen that coming.');
          }
          text(' ');
          if (t.ran === 2) {
            text('Well played. I walked right into that trap.');
          }
          text(' ');
          if (t.ran === 3) {
            text('I will admit it. You outplayed me. Good fight!');
          }
          text(' ');
          if (t.ran === 4) {
            text('(Grunts) That one is on me. Damn.');
          }
          text(' ');
          if (t.ran === 5) {
            text('Seems the board favored you this time. What can I say? Congratulations.');
          }
          text(' ');
          if (t.ran === 6) {
            text('I got careless near the end. That cost me. Redhaven 1, Myrdalen 0.');
          }
          text(' ');
          if (t.ran === 7) {
            text('Hah. Guess tonight is not my night.');
          }
          text(' ');
          if (t.ran === 8) {
            text('You earned that win. No arguing that.');
          }
          text(' ');
          if (t.ran === 9) {
            text('Next time will be different. Count on it.');
          }
          text(' ');
          if (t.ran === 10) {
            text('Alright. I concede. Good game.');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.hbet >= 1) {
          text(' ');
          el('strong', {}, () => {
            text('$');
            print(setup.formatNumber(s.hbet));
          });
          text(' added to Inventory! ');
          s.cash += s.hbet;
          text(' ');
        }
        html('<br><br> Your <strong>Reputation (Alebarrel)</strong> has increased <strong>(+1)</strong>! ');
        s.missiontake = true;
        text(' ');
        s.aleboardwins += 1;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.chance <= -70) {
          text(
            " After 30 minutes, you're hopelessly outplayed and see your defeat coming long before the game is actually over. ",
          );
          t.bad = true;
          text(' ');
        } else if (s.chance <= -30) {
          text(" While you're able to take out some of ");
          show(s.action7, '$action7');
          text("'s units, there's never any real fight. After 30 minutes, you're more or less certain you'll lose. ");
        } else {
          text(" It's a very even game but ");
          show(s.action7, '$action7');
          text(' uses a more tactical approach which eventually leads to your demise. ');
        }
        html('<br><br>');
        el('strong', {}, () => {
          show(s.action7, '$action7');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('That was a good game. You fought well. ');
            if (t.bad === true) {
              text('Even if I had you from the start.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 2) {
            text('A solid match, but I had the edge this time.');
          }
          text(' ');
          if (t.ran === 3) {
            text('HA. Patience wins games like this. ');
            if (t.bad === true) {
              text('Try to remember that. You were sloppy.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 4) {
            text('(Smiles) The board told me what to do. Good game!');
          }
          text(' ');
          if (t.ran === 5) {
            text('You made it interesting. I will give you that. ');
            if (t.bad === true) {
              text('(Winks) You were good target practice.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 6) {
            text('That opening sealed it for me. ');
            if (t.bad === true) {
              text('You played like a dengi.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 7) {
            text('Not bad, but you slipped at the end. ');
            if (t.bad === true) {
              text('(Chuckles) And at the beginning.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 8) {
            text('Ha. Got you. I was waiting for that mistake. ');
            if (t.bad === true) {
              text('One of many mistakes you made.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 9) {
            text('A good game. Luck and skill both mattered. ');
            if (t.bad === true) {
              text("Even if skill wasn't exactly your alley this time.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 10) {
            text('Better luck next time. That was ');
            if (t.bad === true) {
              text('ehm…');
            }
            text('  well played.');
          }
          text(' ');
        });
        text(' ');
        if (s.action7 === 'Agnes Baardson' && t.ran >= 6) {
          t.ran2 = random(1, 5);
          html('<br><br><strong>Tavern owner:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran2 === 1) {
              text("That's my daughter. The Valkyria. Good fight, Agnes.");
            }
            text(' ');
            if (t.ran2 === 2) {
              text('You always make me proud, Agnes.');
            }
            text(' ');
            if (t.ran2 === 3) {
              text('(Laughs) Good for Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(
                ". I'd had to throw him out if he'd defeated my own daughter. I'll write up your win on the scoreboard, honey.",
              );
            }
            text(' ');
            if (t.ran2 === 4) {
              text("Ha. Agnes, you're closing in on the Champion title. A good win.");
            }
            text(' ');
            if (t.ran2 === 5) {
              text("You make me proud, Agnes. (Laughs) Guess I'll be doing the dishes tonight.");
            }
            text(' ');
          });
          text(' ');
        }
        html('<br><br>');
        if (s.hbet >= 1) {
          text(' ');
          el('strong', {}, () => {
            text('$');
            print(setup.formatNumber(s.hbet));
          });
          text(' removed from Inventory! ');
          s.cash -= s.hbet;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.gambling <= 79 && (s.skillroll <= 4 || s.skillroll === 55 || s.skillroll === 69)) {
        html('<br><br> Your <strong>Gambling skill (+1)</strong> has increased! ');
        s.gambling += 1;
        text(' ');
      }
      text(' ');
      delete s.hbet;
      text(' ');
    }
    text(' ');
  }
}
