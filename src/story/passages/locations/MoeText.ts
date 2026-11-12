// Migrated from Twine passage "MoeText".
import { el, html, random, s, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'MoeText', tags: [] };

export default function p_MoeText() {
  s.descroll = random(1, 5);
  text(' ');
  s.descroll2 = random(1, 3);
  text(' ');
  if (s.action === 2) {
    text(' ');
    if (s.marsen2 >= 1) {
      text(' ');
      if (s.descroll === 1) {
        text(
          'You throw three copper jots to the barkeep and help yourself with a tankard over at the beer keg. The frothy ale is as much drink as it is a cold, hops-tasting porridge.',
        );
        s.drunk += 1;
        text(' ');
      }
      text(' ');
      if (s.descroll === 2) {
        text('You ask one of the scruffy-looking barmaids to serve you a tankard of fresh ale.');
        s.drunk += 1;
      }
      text(' ');
      if (s.descroll === 3) {
        text('You\'re served a frothing tankard of "Ikaanos\' finest ale" after calling out to one of the barmaids. ');
        s.drunk += 1;
        text(' ');
      }
      text(' ');
      if (s.descroll === 4) {
        text('The barkeeper, eager to inject his business with some cash');
        if (t.mars === true) {
          text(' in these grim days of bandit scourges');
        } else {
          text(' in these hard times');
        }
        text(', throws you a frothing beer right away and bows as he tucks away his copper jots.');
      }
      text(' ');
      if (s.descroll === 5) {
        text("You're served a surprisingly cold ale after calling out to one of the barmaids. ");
        s.drunk += 1;
        text(' ');
      }
      text(' ');
      s.cash -= 2;
      text(' ');
    } else {
      html(
        " You're given a free beer by the barkeeper in thanks for defeating the tribalists that were threatening the neighborhood.  <br>" +
          '<br><strong>Sloppy Moe: </strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.descroll === 1) {
          text("This one's for you. You and yer friend's always drink for free in here. ");
          s.drunk += 1;
          text(' ');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'I might have told you already but those tribalists had their fun with one of my daughters. They kept her for days deep inside that swamp. Good riddance. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          s.drunk += 1;
          text(' A beer? Sure, my friend! Here.');
          s.drunk += 1;
        }
        text(' ');
        if (s.descroll === 4) {
          text("You're welcome. This one's one the house, as always.");
        }
        text(' ');
        if (s.descroll === 5) {
          text("This here's yours. No cost.");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    addmins(12);
    text(' ');
    s.daycount += 2;
    text(' ');
    s.masterhunger += 6;
    text(' ');
  }
  text(' ');
  if (s.action === 3) {
    text(' ');
    if (s.descroll === 1) {
      text(
        'You help yourself to the whole-roasted wild boar out in the palisade-enclosed yard and eat the marinated ribs with much delight.',
      );
    }
    text(' ');
    if (s.descroll === 2) {
      text(
        "A barmaid that's currently free from chores serves you some marinated ribs from a wild boar that's roasting outside in the yard.",
      );
    }
    text(' ');
    if (s.descroll === 3) {
      text(
        "You help yourself over to the main fireplace and a large cauldron with a simmering pork stew. It's marvelously delightful and completely satisfying. ",
      );
    }
    text(' ');
    if (s.descroll >= 4) {
      text('After calling out for something to satisfy your belly, a barmaid serves you ');
      if (s.crew >= 1) {
        text('and your crew');
      }
      text(' a dish with homemade bread, juicy ribs, and two fresh apples from the backyard.');
    }
    text(' ');
    addmins(18);
    text(' ');
    s.daycount += 3;
    text(' ');
    s.cash -= 4;
    text(' ');
    s.masterhunger += 15;
    text(' ');
  }
  text(' ');
  if (s.action === 5) {
    text(' ');
    if (s.event === 0) {
      html(
        ' You approach the two prostitutes, who look up at you with a suggestive smile. The oldest of the two, a darkhaired girl in her early twenties, speaks out:  <br>' +
          '<br><strong>Belinda: </strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.descroll === 1) {
          text('Me or my little sis here could offer ');
          if (s.masterage >= 40) {
            text('seasoned');
          }
          text(
            " men like you a lil' well-deserved warmth with our mouths. Which lips are yo' gonna feel today, honey?",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "How about a lil' pleasure time with me or my sis over here? One of us could satisfy you with our mouths… So, please, pick your choice, mister.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text("You want some fun time, mister? Me or my lil' sis here? You want me to give you a blowjob?");
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "Hey mister… Would you like me or my little sis here to work that ball-sack of yours? I think you'd like that.",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            'Hey mister, you look like you could use a cum-dumpster… I or my little sister here could relieve you, if yer have two gold coins to spare?',
          );
        }
        text(' ');
      });
      html(
        '<br><br>' +
          " You're offered a blowjob by one of the girls and can choose if either the darkhaired Belinda or the blonde Avril should be the lucky girl to take your load. ",
      );
    }
    text(' ');
    if (s.event === 1) {
      text(' ');
      if (s.action3 === true) {
        html("You've chosen the oldest of the two and disappear with her into a wretched back chamber. <br><br>");
        if (s.descroll2 <= 3) {
          html(
            "What you get to experience is the very definition of a quickie. The woman is obviously very skilled at what she's doing and knows every trick in the book to get a man squirting, even if it means that he doesn’t get to enjoy the hired service very much. <br>" +
              '<br>' +
              " Her tongue is so all-encompassing that it feels like you're inside a washing machine going on full spin. It's impossible to hold back anything in this flurry of sensations, and the first drops of precum hit her palate after less than three minutes! ",
          );
          addmins(6);
          text(' ');
          s.daycount += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.action4 === true) {
        html(
          "You've chosen the young teenager as your dumpster and disappear with her into a small backstage chamber that acts as a storage facility when not used for sexual services. <br>" +
            '<br>',
        );
        if (s.descroll2 <= 3) {
          text(
            "The girl's self-confidence falls like a rock in The Red River when her older sister is no longer there to support her. She grows silent and takes your ",
          );
          if (s.masterfilth <= 19) {
            text('stinking');
          }
          html(
            ' manhood in her hands while looking at it nauseously.<br><br>' +
              "The following ten minutes are like a journey into unseen waters. You lean back and let the girl explore your manhood with her mouth, which she does with a growing mix of hesitation and avarice. But despite the prostitute's obvious inexperience, it's enough to just look at her to get your juices flowing! After just under twenty minutes, you finally feel the need to cum! ",
          );
          addmins(24);
          text(' ');
          s.daycount += 4;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.cash -= 20;
      text(' ');
    }
    text(' ');
    if (s.event === 2) {
      text(' ');
      if (s.action3 === true) {
        text("You grab Belinda's temples and start pumping ");
        if (s.cum >= 3) {
          text('nine massive');
        } else {
          text('four large');
        }
        text(
          " loads of semen straight down her gullet. The prostitute is prepared, however, as she noticed the first salty excretions a couple of seconds earlier. But there's no doubt she could take it anyway – the woman gulps it down as easy as she would drink liquid molasse from the market in Watery Eyes.",
        );
      }
      text(' ');
      if (s.action4 === true) {
        html(
          "You grab the girl's temples and start shooting your surprisingly large load into her mouth. She moans from despair and disgust, shaking frantically as she tries to swallow the mess that's currently oozing around her tongue. <br>" +
            '<br>' +
            " She does it, however, either out of determination or sheer hunger, and looks like a relieved captive that's just succeeded in escaping from a prison camp as she stands up. <br>" +
            '<br><strong>Avril:</strong> ',
        );
        if (s.descroll === 1) {
          text("(Cough) There… There, we're done.");
        }
        text('  ');
        if (s.descroll === 2) {
          text('Oow… Shit… ');
          if (s.cum >= 3) {
            text('That was… massive…');
          }
          text(' Alright… (Cough)');
        }
        text('  ');
        if (s.descroll === 3) {
          text(
            'I… I hope (cough) I hope I satisfied you, mister. Could you tell my sister that in either case? So she doesn’t get mad at me?',
          );
        }
        text('  ');
        if (s.descroll === 4) {
          text('I hope… I hope my mouth has pleased you, sir.');
        }
        text('  ');
        if (s.descroll === 5) {
          text("Thank you… Thank you for choosing me. Please tell my sister if you're happy with my efforts.");
        }
        text('   ');
      }
      text(' ');
      s.cumbuild = 0;
      text(' ');
      s.hascummed = true;
      text(' ');
    }
    text(' ');
    if (s.event === 3) {
      text(' ');
      if (s.marsspec1 !== 3) {
        html(" You leave a whole copper shim to the girl, hoping she'll appreciate the gesture. <br><br>");
      }
      text(' ');
      if (s.marsspec1 === undefined) {
        s.marsspec1 = 1;
      }
      text(' ');
      if (s.marsspec1 === 1) {
        text(' ');
        el('strong', {}, () => {
          if (s.action3 === true) {
            text('Belinda');
          } else {
            text('Avril');
          }
          text(': ');
        });
        html(
          " <em>Thanks, this here's I gonna keep for myself.</em><br><br>" +
            ' The prostitute wipes some semen away from her chin and continues: <br><br>',
        );
        el('em', {}, () => {
          text(' Are ');
          if (s.crew >= 1) {
            text('you and your crew');
          } else {
            text('you');
          }
          text(
            " here for that manhole outside Scranton House? A' many adventurers have asked about it a few days back, since it came open. ",
          );
        });
        text(' ');
        s.marsspec1 = 2;
        text(' ');
      }
      text(' ');
      if (s.marsspec1 === 3) {
        html(
          " The girl smiles at you and continues, obviously appreciating taking the robe of Moe's old storyteller for a moment: <br>" +
            '<br><em>' +
            "You haven’t heard? It's just a few blocks away. Opened up after that terrible storm a couple of nights ago. Had one party enter it the day after, and they were never seen again. I know there's somethin' terrible livin' down 'ere.</em>" +
            '<br><br><strong>New Point of Interest added to map (Marston Avenue)!</strong> ',
        );
        t.reset = true;
        text(' ');
      }
      text(' ');
      if (s.marsspec1 >= 5) {
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('Oww, thanks! Welcome back, sir. (Smiles)');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('Oh, a shim. Thanks. This is food for a day!');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text("Ow thanks, mister. I'm glad my mouth's pleased you.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.reset === true) {
        s.marsspec1 = 5;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action === 6) {
    html(
      ' You throw a golden dollar coin to an elderly man belonging to the crowd of Hedamis and motion for the girl to begin her performance.  <br>' +
        '<br>' +
        " She's at it right away and moves like she fell out of her mother's womb dancing. Her body glisters from fragrant oils and sweat, writhing in motions with smoothness that makes you want to look away - but your eyes are glued to her as she goes through her routine with no hesitation and no embarrassment, despite having her titties completely out in the open. <br>" +
        '<br>' +
        " She has a grace about her that can't be denied, despite her youth, and the way she dances tells you that she's experienced in how to please a man's eyes. <br>" +
        '<br>',
    );
    s.daycount += 2;
    addmins(12);
    text(' ');
    t.nogo = true;
    text(' ');
  }
  text(' ');
  if (s.action === 7) {
    html(
      " You throw two more golden coins at the Hedami leader and make it clear that you want the young dancer to continue her performance naked. The elderly man, who's probably her father or a patron, nods at the girl, who begins undressing with professional haste, now only dressed in her Romani-inspired arm rings, which clatter rhythmically to a faint drum played by one of the other Hedamis.  <br>" +
        '<br>' +
        " The dancer's tits are small and perky, perfectly proportioned to her body. They jiggle slightly when she continues her exhibition and you notice how her nipples have grown erect from the dancing, like's she's physically enjoying being nude in front of the growing crowd inside the tavern. <br>" +
        '<br>' +
        " The performance ends with the girl lying on the main table, legs spread wide, feet dangling off the edge. She's totally exposed, and the crowd is eating up every inch of her body with their hungry eyes. And you've got to admit, she's one sexy little thing that knows how to put on a show. ",
    );
  }
}
