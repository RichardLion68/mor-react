// Migrated from Twine passage "ChillTexts" (tags: nobr).
import { either, el, html, include, link, random, s, show, t, text, values } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'ChillTexts', tags: ['nobr'] };

export default function p_ChillTexts() {
  if (s.gamez >= 1 && s.round === 1) {
    s.round = 2;
  }
  if (s.moviez >= 1 && s.round === 1) {
    s.round = 2;
  }
  if (s.round === 2) {
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text(' ');
  }
  text(' ');
  if (s.round === 3) {
    text(' ');
    addhours(2);
    text(' ');
    s.daycount += 20;
    text(' ');
  }
  text(' ');
  if (s.round === 1) {
    text(' ');
    if (s.pfocus === 1) {
      t.blockall = true;
      html('<center><strong>SELECT GAME</strong></center><br><br>');
      el('div', { class: 'row ulsmall' }, () => {
        link('Lethal combat', 'PEngine2', () => {
          s.gamez = 1;
        });
        text(' ');
        link('Shelter', 'PEngine2', () => {
          s.gamez = 2;
        });
        text(' ');
        link('Space ball', 'PEngine2', () => {
          s.gamez = 3;
        });
      });
      html('<br>');
      el('div', { class: 'row ulsmall' }, () => {
        link('TC Racing', 'PEngine2', () => {
          s.gamez = 4;
        });
        text(' ');
        link('Underbelly', 'PEngine2', () => {
          s.gamez = 5;
        });
        text(' ');
        link('SC 3,000', 'PEngine2', () => {
          s.gamez = 6;
        });
      });
    }
    text(' ');
    if (s.pfocus === 2) {
      t.blockall = true;
      html('<center><strong>SELECT GENRE</strong></center><br><br>');
      el('div', { class: 'row ulsmall' }, () => {
        link('Action', 'PEngine2', () => {
          s.moviez = 1;
        });
        text(' ');
        link('TV-series', 'PEngine2', () => {
          s.moviez = 2;
        });
        text(' ');
        link('AI random', 'PEngine2', () => {
          s.moviez = 3;
        });
      });
      html('<br>');
      el('div', { class: 'row ulsmall' }, () => {
        link('Documentary', 'PEngine2', () => {
          s.moviez = 4;
        });
        html('<p class="ulsmallused">vacant</p><p class="ulsmallused">vacant</p>');
      });
    }
    text(' ');
    if (s.pfocus === 5) {
      text(' ');
      if (s.rpgnight === undefined) {
        s.rpgnight = 1;
      }
      text(' ');
      if (s.rpgnight === 1) {
        html(
          " You've recently found a trove of old RPG books in your brother's library. Years ago, you and Joseph, along with a few other local kids, set out on grand adventures in the world of <em>" +
            'Forgotten Kingdoms</em>' +
            ' - a magical realm full with bustling cities, deep forests and orc-infested wastelands. <br><br>' +
            " Roleplaying games are a very popular activity in Ikaanos and it's not hard to find people who'd appreciate one of the many classic campaigns. <br>" +
            '<br><strong>Player 1:</strong> <em>' +
            "Oh… Lord of The Pyramids. I've never played that one. I'll create a rogue. We're gonna need him when we head into those swamps.</em>" +
            '<br><br><strong>Player 2:</strong> <em>' +
            "And I'll do a classic warrior. A mercenary from the village of Kaldamar.</em> ",
        );
        if (t.aydenhere === true) {
          html('<br><br><strong>Ayden:</strong> ');
          el('em', {}, () => {
            text('Thanks for inviting me, ');
            show(s.pcLastName, '$pcLastName');
            text('. Always nice experiencing the world from the other side of the GM screen.');
          });
        }
        text(' ');
        if (t.lovhere === true) {
          html(
            '<br><br><strong>Lovisa:</strong> <em>' +
              "I saw this adventure in Mr. Robert's bookshelf. I remember him as an avid player. How fun! We girls were never allowed to look in his books. </em>",
          );
        }
        text(' ');
      }
      text('  ');
      if (s.rpgnight === 2) {
        text(' You gather a crew for a second round of Forgotten Kingdoms. ');
        if (s.weatherroll <= 3) {
          text(
            "It's a rather cozy evening with burning candles, hammering rain against the windows and the smell of coffee shimmering like a haze in the room you've prepared.",
          );
        } else {
          text(
            'The sun is setting outside and the coffee pot stands ready on the table in front of you. This will be an interesting night.',
          );
        }
        text(' ');
        if (t.serve >= 1) {
          html(
            '<br><br><strong>Maid:</strong> <em>' +
              "More coffee, Sir? Sugar? I'll be right outside if you guys need anything.</em> ",
          );
        }
        html(
          '<br><br><strong>Player 1:</strong> <em>' +
            'We need a strategy guys. How do we defeat that lich king? Go to Twalborn and buy more potions perhaps? Or take that healer with us?</em>' +
            '<br><br><strong>Player 2:</strong> <em>' +
            'I would say buy potions. What if the healer dies when we climb that mountain?</em>  ',
        );
      }
      text(' ');
      if (s.rpgnight === 3) {
        html(
          ' It is your third night with Lord of the Pyramids, and a trustworthy gang of either wannabe or involuntary nerds have gathered once again around your gaming table. <br>' +
            '<br>' +
            " The talk is rather quiet today and you're able to launch them into a grand adventure right away that takes them over the Gray Mountains. <br>" +
            '<br><strong>Player 1:</strong> <em>' +
            'Okay… Sword gone… Hidden dagger. Check… Strength potion… still lodged up my ass… (giggle)</em> ',
        );
        if (t.anselhere === true) {
          html('<br><br><strong>Ansel:</strong> <em>Haha, good thing this group has its own bitch!</em> ');
        }
        text('  ');
      }
      text(' ');
      if (s.rpgnight === 4) {
        html(
          " It's the last evening for the Lord of the Pyramids campaign and your gang looks eagerly at their worn character sheets, going through every skill and equipment item, while talking about how they'll escape from their imprisonment. <br>" +
            '<br><strong>Player 1:</strong> <em>' +
            'Okay. Are you ready guys? No weapons left. Just our wits! We can do this!</em> ',
        );
        if (t.aydenhere === true) {
          html(
            '<br><br><strong>Ayden:</strong> <em>' +
              "We sure can! I've never felt this excited before. I'm mostly a game master myself so this has been a refreshing experience. <br>" +
              '<br>' +
              " (Deep character voice) Alright, my fellow adventurers. We've been imprisoned here for days. We're running out of water. It's time to act! </em>" +
              ' ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.round === 2) {
    text(' ');
    if (s.pfocus === 1) {
      text(' You decide to throw a nice little ENSYS night together with ');
      if (s.guests === 1) {
        text('just one of your special friends');
      }
      if (s.guests >= 2 && s.guests <= 3) {
        text('a small crew of your closest friends');
      }
      if (s.guests >= 4) {
        text('a larger group of friends');
      }
      html('. <br><br>');
      if (s.gamez === 1) {
        text(
          'Tonight is "fight-night" - you set up a scoring chart to see who wins after a couple of rounds of classic arcade fighting games like Lethal Combat and Street Mauler II.',
        );
      }
      text(' ');
      if (s.gamez === 2) {
        text('You put on one of the many popular adventure games with split screens ');
        if (s.guests >= 3) {
          text('and let the controllers pass every 30 minutes so everyone get a chance to enjoy themselves.');
        } else {
          text('so you and your company can enjoy the great saga together.');
        }
        text(" Tonight's journey goes through ");
        if (t.ran === 1) {
          html('the desolate wastelands of Las Vegas in the post-apocalyptic world of <em>Shelter</em>.');
        }
        text(' ');
        if (t.ran === 2) {
          text('the wastelands of Eastern Europe after the Third World War, in a classic game called Fury Night II.');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'the great jungles of Saron Scaar, that dominates the main continent on the neighboring planet of Atlantica. This very popular game was released in 2250 and became an instant classic on Earth.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          html('the towns and forests of New England during the 1920s, in the old classic <em>Call of Cthulhu</em>.');
        }
        text(' ');
        if (t.ran >= 5) {
          html(
            'the Appalachian Mountains in the 2030 classic <em>Call of Cthulhu</em>' +
              ', which was considered the most powerful genre changing game on Earth when it was released. ',
          );
        }
        text('  ');
      }
      text(' ');
      if (s.gamez === 3) {
        text(
          "Space Ball, established in 2133 and an Olympic game since 2145, was one of Earth's most popular sports around the time of The Severance. House Teresto managed to program a very popular 3D version of Space Ball in 2401, which is played in every noble home in Ikaanos today. And it's on for tonight!",
        );
      }
      text(' ');
      if (s.gamez === 4) {
        text(
          "It's racing night tonight, and you have prepared a couple of classic games that will act as the centerpiece of this casual gathering of friends. After the last racing games from Earth perished during The Great Chaos, House Teresto managed to construct a series of off-road and speedway racers that utilize the ENSYS' 24 GB of VRAM to its max. They are very popular today and thousands of upper-class kids have played them since their release 18 years ago.",
        );
      }
      text(' ');
      if (s.gamez === 5) {
        html(
          "You've pulled out a true classic for tonight – <em>The Underbelly</em>" +
            ". It's one of the very few remaining games from Earth, released in the late 2030s, featuring a scary adventure through a dark Appalachian Forest. Each new adventure is procedurally generated by a smart AI algorithm, guaranteeing a unique experience every time you decide to play it again.",
        );
      }
      text(' ');
      if (s.gamez === 6) {
        text(
          "It's time for Simulated Cities 3,000 tonight - an old classic from the late 2090s. In this game, you generate a city from scratch by adding a list of settings and conditions. The ENSYS' powerful CPU then renders an entire island-based city state that you travel (or fight your way) through based on set conditions. ",
        );
      }
      html('<br><br>');
      t.inigame = true;
      include('PartySay');
      text(' ');
    }
    text('  ');
    if (s.pfocus === 2) {
      text(' ');
      if (s.moviez === 1) {
        text('You decide to go all in-action today and bring out a classic –  ');
        if (t.ran === 1) {
          html(
            '<em>Playing Dangerous III (2026)</em>' +
              ", where you'll follow two adolescent twins that fight off a gang of mercenaries threatening their family. PDIII was a huge success when it came out, winning several awards and made the twin actors instant megastars. ",
          );
        }
        text(' ');
        if (t.ran === 2) {
          html(
            '<em>Red Lotus (2066)</em>' +
              ', where a team of mercenaries try to survive the radioactive wastelands of Belarus after WW3.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          html(
            "<em>Arzogan's Folly (2226)</em>" +
              ', which is the last known Earth movies made before The Severance in 2230. It stars Buck Holsey, who plays a mercenary space traveler, and his stout crew of drifters, musicians and whores. ',
          );
        }
        text(' ');
        if (t.ran === 4) {
          html(
            '<em>The Godfather HTE (1970s)</em>' +
              ". This mash of three movies were meticulously restored from a broken hard drive after a devastating fire in 2271. It's a four hour long epic journey from the three original Godfather movies.",
          );
        }
        text(' ');
        if (t.ran === 5) {
          html(
            '<em>Cultes des Ghoules (2090)</em>' +
              '; a horror sci-fi movie featuring a cosmic conspiracy that predates the creation of Earth. A very popular creation that played an important role in the New Spiritual Wave of the late 2090s.',
          );
        }
        html('<br><br>');
      }
      text(' ');
      if (s.moviez === 2) {
        text(' You roam your library of movies but decide on ');
        if (t.ran <= 3) {
          text('an old');
        } else {
          text('a popular');
        }
        html(" TV-series instead. <br><br>Tonight, you'll watch ");
        if (t.ran === 1) {
          html(
            '<em>Terraria Lost (2105)</em>' +
              ' that takes the viewer on a three-season journey to the mysterious underworld of Terraria, where the mythos of Humanity is still very much alive – and a growing threat to humans living on the surface.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'one of "The Old Classics" – more specifically an almost 500 year old comedy series about a paper company and its odd crew of workers. ',
          );
          s.officetv = true;
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'one of "The Old Classics", as people call three completely intact collections from Earth\'s golden years. You pull out a case containing a delicate memory card that\'ll take the viewers to a prison for female inmates.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          html(
            "<em>Beckson's Alley (2480)</em>" +
              ' - which is one of the very few high-quality Ikaanian productions that exists. This drama/action series follows the inhabitants of a fictious street in Northern Docks and entertains the viewer with a modern quirkiness and many contemporary jokes. The "vibe" of Beckson\'s Alley is hard to find in old Earth productions and feels therefore tremendously fresh.',
          );
        }
        text(' ');
        if (t.ran === 5) {
          html(
            '<em>Lords of The Sphere (2471)</em>' +
              " - a Mastersphere-produced propaganda series that completely fails to deliver its message by overdoing everything and exposing almost every existing prejudice common people have about the Spheremasters. It's extremely entertaining, and also completely legal to own as the Chancellor's censorship committee still sees the series as a good and healthy show to watch.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.moviez === 3) {
        text(
          "You decide to randomize tonight's entertainment by allowing the built-in AI to have full control over your ENSYS. It'll usually take the viewers on a journey through comedy acts, fabulous sights, funny movie clips and other types of entertainment that the AI picks depending on mood shifts, the room's light and whether or not the viewers are talking to each other.",
        );
      }
      text(' ');
      if (s.moviez >= 4) {
        text(
          'You put on a randomized documentary card that uses your ENSYS unit\'s AI to pick a subject for tonight. The AI is usually good at this, and you expect nothing else than to be awarded by a trove of knowledge and interesting "AHAs!"',
        );
      }
      text(' ');
    }
    text('   ');
    if (s.pfocus === 5) {
      text(' ');
      if (t.lovhere === true) {
        t.name = 'Lovisa';
      } else if (t.dakhere === true) {
        t.name = 'Dakota';
      } else if (t.budhere === true) {
        t.name = 'Bud';
      } else if (t.anselhere === true) {
        t.name = 'Ansel';
      } else if (t.spacehere === true) {
        t.name = 'Space Marine';
      } else {
        t.name = 'Player 2';
      }
      text(' ');
      if (s.rpgnight === 1) {
        text(' After creating a group of adventurers, with ');
        show(t.name, '_name');
        html(
          ' playing an oversized dwarf, you set out on your first quest in the murky waters surrounding the Southern Woods and Gray Mountains. The group gets to experience a fantastic session as you head into the water-infested burrows of an old lich and fight your way through a horde of skeletons.     <br>' +
            '<br>' +
            ' The evening ends at a tavern, where the adventurers can rest for a while and stock up on supplies in time for the next session. <br>' +
            '<br><strong>Player 2:</strong> <em>' +
            "I'll put two points in STRENGTH. I really want to carry that plate armor without penalties.</em> ",
        );
      }
      text(' ');
      if (s.rpgnight === 2) {
        html(
          " After resupplying in a nearby town, the adventurers head out into the deep forest of Lamanior and search through a labyrinth crammed with undead horrors. One party member dies and the rest barely make it out alive. They succeeded in stealing the Emerald of Laman, however, which they'll need to counter the lich king's powerful magic.   <br>" +
            '<br><strong>Player 1:</strong> <em>' +
            "Damn. And I really loved that character. Okay. I'll make a new rogue. With an archery specialty this time.</em>" +
            ' ',
        );
      }
      text(' ');
      if (s.rpgnight === 3) {
        text(" And it's another night of deep caverns, dangerous enemies and powerful magic as the group of ");
        show(s.guests, '$guests');
        html(
          ' daring adventurers fight their way toward the lich king.  <br><br>' +
            " They stumble upon another much-needed artifact, level their skills and find priceless potions and scrolls that'll hopefully help them against the main protagonist. Unfortunately, the session ends after the entire group becomes imprisoned by an undead general. <br>" +
            '<br><strong>Player 2:</strong> ',
        );
        el('em', {}, () => {
          text("Wow. I'm not gonna be able to sleep tonight. Thanks, ");
          show(s.pcLastName, '$pcLastName');
          text('.');
        });
        text(' ');
      }
      text(' ');
      if (s.rpgnight === 4) {
        html(
          " Good thing the group have a few spare characters – the breakout is a complete failure leaving two persons dead, including the healer, who's considered the backbone of the entire adventure party. <br>" +
            '<br>' +
            " Beaten and humiliated, the meager group eventually reaches the surface and continue through The Forest of the Damned before finally standing outside the Lich King's tower. A two-hour scurry through a maze of corridors ends at the Lich King's grand hall where a final battle takes place between the forces of good and evil. The lich wipes out almost the entire party before being dealt a fatal blow by ",
        );
        if (t.aydenhere === true) {
          text('Ayden');
        } else {
          show(t.name, '_name');
        }
        html(
          ", whose magical sword devours the lich's soul and saves Gray Mountains from a century of pestilence.    <br>" +
            '<br><strong>Player 1:</strong> <em>We did it, guys! Even if I died. Again (laughter).</em> ',
        );
        if (t.aydenhere === true) {
          html('<br><br><strong>Ayden:</strong> ');
          el('em', {}, () => {
            text('Well played, everyone. And thank you ');
            show(s.pcFirstName, '$pcFirstName');
            text(
              '. I am very well familiar with the mental energy required to be a game master. Hats off to you, Sir.',
            );
          });
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text('  ');
  if (s.round === 3) {
    text(' ');
    if (s.pfocus === 1) {
      text('  ');
      if (s.gamez === 1) {
        text(' ');
        if (t.ran <= 3) {
          text(
            "You spend many hours fighting your way through tournaments and street brawls while mashing all the cool special attacks that you know will determine who's the final winner. ",
          );
          if (s.action3 === true) {
            text(
              "The beer is not a wise strategic choice, however, as it considerably blunts your quickness and distracts your focus. It's fortunate it makes everything ten times more pleasant.",
            );
          }
        }
        text(' ');
        if (t.ran >= 4) {
          text(
            "There are many laughs, shouts and disappointed cries coming from the living room tonight as you battle against both human opponents and the game's cheaty AI. ",
          );
          if (t.malove <= 19 && s.outguests <= 1 && s.slave1party === 1) {
            text('The laughs are mostly on you, however, as ');
            show(t.girl, '_girl');
            text(' is mostly rigid and silent in your presence, even if she seems to appreciate this activity.');
          } else {
            if (s.action3 === true) {
              text(
                "It's all good, though, and you chug down several beers that give that perfect edge of relaxation and pleasure a night like this should provide. ",
              );
              if (s.sexfocus >= 1) {
                text(
                  'Having a naked sex slave crawling around on all fours is also a very nice addition to the scene.',
                );
              }
            } else {
              text(
                "It's all good, however, as the night provides your party with enough pleasurable sensations to last for the remainder of the week.",
              );
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.gamez === 2) {
        text(' ');
        if (t.ran <= 3) {
          text(
            'And the adventure goes on for many hours as you thread in and out from dark caverns, walk through wild forests dotted with interesting sights and fight terrifying enemies.',
          );
        }
        text(' ');
        if (t.ran >= 4) {
          text(
            "And it's a fantastic adventure in all possible ways as the game's cinematography and great graphics enthrall you completely. You sit silently, fully focused, for several hours straight, not even noticing the usual ambient outside sounds of smattering gunfire down from Westside or the yawning shriek from nightly wrool cats. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.gamez === 3) {
        text(' ');
        if (t.ran <= 3) {
          text(
            "And it's a night of quick shots, even scores and blasting special effects as you shoot the AI controlled ball over the field, hoping to manipulate its course and pull home the victory for you and your allies.",
          );
        }
        text(' ');
        if (t.ran >= 4) {
          text(
            "Being the first real-life Human vs AI sport, Spaceball is all about manipulating your shots enough to overthrow the computer's three guardians and two center field players. It's a quick and mind-numbing sport that drills the human intelligence to its limits. ",
          );
          t.inca = true;
          t.ro = random(1, 4);
        }
        text(' ');
        if (t.inca === true && s.masterint <= 69 && t.ro <= 2) {
          html('<br><div class="tex8px"><br></div> Your <strong>INTELLIGENCE (+1)</strong> has increased! ');
          s.masterint += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.gamez === 4) {
        text(' ');
        if (t.ran <= 3) {
          text(
            'And the roar of engines fills the night as you blast off in speedy competitions against both the AI and ',
          );
          if (s.guests >= 2) {
            text('the other guests');
          } else {
            text('your companion');
          }
          text(
            ". It's a thrill, in all possible ways, providing you with an excellent way to let off some steam and relax in your ",
          );
          if (s.liveroom <= 1) {
            text('dilapidated');
          } else {
            text('comfortable');
          }
          text(' couch. ');
          t.stamevent = true;
        }
        text(' ');
        if (t.ran >= 4) {
          text('The thrill, combined with the roar of old combustion engines, is just what you and your ');
          if (s.guests >= 2) {
            text('friends');
          } else {
            text('companion');
          }
          text(' needed. ');
          if (s.action3 === true) {
            text(
              'The ice-cold beer adds a further layer of relaxation and joy, that considerably boosts your confidence. ',
            );
            t.willevent = true;
          }
          text(' ');
        }
        text(' ');
        if (t.stamevent === true && s.stampoints <= 28) {
          html('<br><div class="tex8px"><br></div><strong>You have regained two Stamina Points!</strong> ');
          s.stampoints += 2;
          text(' ');
        }
        text(' ');
        if (t.willevent === true && s.masterwill <= 39 && t.ran2 <= 2) {
          html('<br><div class="tex8px"><br></div> Your <strong>WILLPOWER (+1)</strong> has increased! ');
          s.masterwill += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.gamez === 5) {
        text(' ');
        if (t.ran <= 3) {
          text(
            "Today's generated adventure is more sinister than the last one as you have to deal with degenerate tribesmen, fishy police officers and a hidden mine that holds untold secrets. It's a fantastic experience, as always, with a uniqueness that'll leave you talking about it for days.",
          );
        }
        text(' ');
        if (t.ran >= 4) {
          text("Today's procedurally generated adventure  ");
          if (t.ran2 === 1) {
            text('takes place in a forgotten valley');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('takes place in a strange county in Virginia');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('takes place on a desolated island');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('takes place in a deserted town');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('takes place in a vast East Coast forest');
          }
          text('   ');
          if (t.ran4 === 1) {
            text('that throws a myriad of tentacle monsters your way.');
          }
          text(' ');
          if (t.ran4 === 2) {
            text("that's been occupied by a dangerous cult of devil worshippers.");
          }
          text(' ');
          if (t.ran4 === 3) {
            text('that acts as a front to a secret military base that performs paranormal experiments.');
          }
          text(' ');
          if (t.ran4 >= 4) {
            text('that sees the first outbreaks of a zombie apocalypse that only you and your buddies can stop.');
          }
          html(
            '<br><div class="tex8px"><br></div>' +
              " What follows is a fantastic couple of hours that leave you yearning for more – and you know that you'll get it next time you play The Underbelly. ",
          );
        }
        text(' ');
      }
      text('  ');
      if (s.gamez === 6) {
        text(' ');
        t.na = either(
          'Am',
          'Em',
          'Ba',
          'Cha',
          'Er',
          'Sta',
          'Mo',
          'De',
          'Old',
          'Pok',
          'Del',
          'Fam',
          'Ika',
          'Chi',
          'New',
          'Vet',
          'Par',
        );
        text(' ');
        t.n2 = either(
          'nam',
          'bor',
          'stad',
          'burg',
          'lie',
          'grange',
          'landa',
          'tamar',
          'ling',
          'ing',
          'mar',
          'amar',
          'orb',
          'ree',
          'york',
          'palto',
          'dem',
        );
        text(' ');
        t.na3 = either(
          'Amel',
          'Vem',
          'Hua',
          'Empa',
          'Roor',
          'Göte',
          'Stock',
          'Malm',
          'Hemb',
          'Pokk',
          'Luser',
          'Mei',
          'Ika',
          'Bos',
          'New',
          'Hum',
          'Pec',
        );
        text(' ');
        t.n4 = either(
          'lar',
          'bora',
          'stade',
          'burg',
          'liem',
          'gool',
          'landa',
          'toki',
          'abing',
          'ing',
          'lore',
          'danare',
          'orbital',
          'rees',
          'vik',
          'viik',
          'holm',
        );
        text(' ');
        t.name1 = t.na + t.n2;
        text(' ');
        t.name2 = t.na3 + t.n4;
        text(' ');
        include('RanMale');
        text(' ');
        t.age = random(18, 99);
        text(' ');
        el('strong', {}, () => {
          el('center', {}, () => {
            html('The city of <br>');
            el('div', { class: 'uppernocut' }, () => {
              show(t.name1, '_name1');
            });
          });
        });
        html('<br>');
        t.ran44 = random(1, 10);
        t.ran9 = random(1, 6);
        t.ran10 = random(1, 100);
        t.ran11 = random(1, 6);
        t.ran12 = random(1, 7);
        t.ran13 = random(1, 7);
        text(' This ');
        if (t.ran === 1) {
          text('post-apocalyptic wasteland');
        }
        text(' ');
        if (t.ran === 2) {
          text('epic city');
        }
        text(' ');
        if (t.ran === 3) {
          text('medieval town');
        }
        text(' ');
        if (t.ran === 4) {
          text('historical city');
        }
        text(' ');
        if (t.ran === 5) {
          text('modern city');
        }
        text(' is run by major ');
        show(t.name, '_name');
        text(' ');
        show(t.surname, '_surname');
        text(', age ');
        show(t.age, '_age');
        text(', who is a  ');
        if (t.ran2 === 1) {
          text('misunderstood');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('acclaimed');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('renown');
        }
        text(' ');
        if (t.ran2 === 4) {
          text('famous');
        }
        text(' ');
        if (t.ran2 === 5) {
          text('hated');
        }
        text(' ');
        if (t.ran4 === 1) {
          text('rapist');
        }
        text(' ');
        if (t.ran4 === 2) {
          text('university professor');
        }
        text(' ');
        if (t.ran4 === 3) {
          text('ex-marine');
        }
        text(' ');
        if (t.ran4 === 4) {
          text('veteran politician');
        }
        text(' ');
        if (t.ran4 === 5) {
          text('ex-convict');
        }
        text(' ');
        if (t.ran4 === 6) {
          text('union leader');
        }
        text(' ');
        if (t.ran4 === 7) {
          text('prisoner of war');
        }
        text(' ');
        if (t.ran4 === 8) {
          text('alien hybrid');
        }
        text(' ');
        if (t.ran4 === 9) {
          text('cylon agent');
        }
        text(' ');
        if (t.ran4 === 10) {
          text('ex-farmer');
        }
        text(' from the lands of ');
        show(t.name2, '_name2');
        html('. <br><br>');
        show(t.name1, '_name1');
        text(' lies  ');
        if (t.ran9 === 1) {
          text('on an island,');
        }
        text(' ');
        if (t.ran9 === 2) {
          text('in a valley,');
        }
        text(' ');
        if (t.ran9 === 3) {
          text('on the top of a giant plateau,');
        }
        text(' ');
        if (t.ran9 === 4) {
          text('on a rocky island,');
        }
        text(' ');
        if (t.ran9 === 5) {
          text('on a group of islands,');
        }
        text(' ');
        if (t.ran9 === 6) {
          text('in a huge crevasse,');
        }
        text(' covered by ');
        show(t.ran10, '_ran10');
        html('% forest. <br><br><strong>Fun fact:</strong> ');
        show(t.name1, '_name1');
        text(' ');
        if (t.ran12 === 1) {
          text('has banned');
        }
        text(' ');
        if (t.ran12 === 2) {
          text('endorses');
        }
        text(' ');
        if (t.ran12 === 3) {
          text('holds a large attraction towards');
        }
        text(' ');
        if (t.ran12 === 4) {
          text("hasn't experienced any");
          t.or = true;
        }
        text(' ');
        if (t.ran12 === 5) {
          text('is ripe with');
        }
        text(' ');
        if (t.ran12 === 6) {
          text('has culturally accepted');
        }
        text(' ');
        if (t.ran12 === 7) {
          text('has outlawed');
        }
        text(' ');
        if (t.ran13 === 1) {
          text('rape ');
          if (t.or === true) {
            text('or');
          } else {
            text('and');
          }
          text(' other depraved acts.');
        }
        text(' ');
        if (t.ran13 === 2) {
          text("everything that's digital.");
        }
        text(' ');
        if (t.ran13 === 3) {
          text('arena fights ');
          if (t.or === true) {
            text('or');
          } else {
            text('and');
          }
          text(' other deadly shows.');
        }
        text(' ');
        if (t.ran13 === 4) {
          text('hunting, wilderness survival ');
          if (t.or === true) {
            text('or');
          } else {
            text('and');
          }
          text(' firearms.');
        }
        text(' ');
        if (t.ran13 === 5) {
          text('war ');
          if (t.or === true) {
            text('or');
          } else {
            text('and');
          }
          text(' all sorts of fighting.');
        }
        text(' ');
        if (t.ran13 === 6) {
          text('senior citizens.');
        }
        text(' ');
        if (t.ran13 === 7) {
          text('people of the male sex.');
        }
        text(' ');
        if (t.ran13 <= 4) {
          text(' ');
          if (t.budhere === true) {
            html('<br><br><strong>Bud:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran8 === 1) {
                text('Yo, fucking sick dude.');
              }
              text(' ');
              if (t.ran8 === 2) {
                text('What a sick world. I could live there.');
              }
              text(' ');
              if (t.ran8 === 3) {
                text('This sounds like a place for The Budman.');
              }
              text(' ');
              if (t.ran8 === 4) {
                text('The Budman would thrive in ');
                show(t.name, '_name');
                text('. Rad!');
              }
              text(' ');
            });
            text(' ');
          } else if (t.anselhere === true) {
            html('<br><br><strong>Ansel:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran8 === 1) {
                text('And I thought I had depraved thoughts. Moons!');
              }
              text(' ');
              if (t.ran8 === 2) {
                text('Sick. But also strangely arousing.');
              }
              text(' ');
              if (t.ran8 === 3) {
                text("Fuck. I'm getting a hardon from watching this.");
              }
              text(' ');
              if (t.ran8 === 4) {
                text("We don't need any fucking drugs tonight!");
              }
              text(' ');
            });
            text(' ');
          } else {
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      html('<br><br>');
      for (t.gue of values(s.npc)) {
        text(' ');
        if (t.gue.traitatt >= 94 && t.gue.atparty === 1) {
          t.gue.traitatt -= 1;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traittech <= 0 && t.gue.traitnerd <= 0) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Happiness (+2)</strong> has increased!<br>');
          t.gue.happiness += 2;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traittech <= 0 && t.gue.traitnerd >= 75) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Happiness (+3)</strong> has increased!<br>');
          t.gue.happiness += 3;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traittech >= 1 && t.gue.traitnerd <= 0) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Happiness (+4)</strong> has increased!<br>');
          t.gue.happiness += 4;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traittech >= 1 && t.gue.traitnerd >= 75) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Happiness (+6)</strong> has increased!<br>');
          t.gue.happiness += 6;
        }
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (s.pfocus === 2) {
      text(' ');
      if (s.moviez === 1) {
        text(' ');
        if (t.ran <= 3) {
          text('What follows is a ');
          if (s.action3 === true) {
            text(
              'rather loud session of talks and shouts, especially after the fifth round of beers. The action movie is a nice addition to the overall atmosphere and you feel like a real upper-class household, being able to offer such advanced features to your companions.',
            );
          } else {
            text(
              'rather quite session of analytics and small talk about the movie and about life in general. The entertainment takes you away on a thrilling journey that provides a pleasurable mix of both relaxation and inspiration.',
            );
          }
        }
        text(' ');
        if (t.ran >= 4) {
          text('The action movie is just what you needed and you and your ');
          if (s.guests >= 2) {
            text('companions');
          } else {
            text('partner');
          }
          text(
            " discuss the events, the plot and who's the sexiest actor. It's a nice couple of hours that leaves a refreshing feeling and a chance to let out some steam and just relax.",
          );
        }
        html('<br><br>');
        for (t.gue of values(s.npc)) {
          text(' ');
          if (t.gue.atparty === 1 && t.gue.traitwarrior >= 70) {
            show(t.gue.girlnames, '_gue.girlnames');
            html(' <strong>Happiness (+2)</strong> has increased!<br>');
            t.gue.happiness += 2;
          }
          text(' ');
          if (t.gue.atparty === 1 && t.gue.traitwarrior <= 50) {
            show(t.gue.girlnames, '_gue.girlnames');
            html(' <strong>Happiness (+1)</strong> has increased!<br>');
            t.gue.happiness += 1;
          }
          text(' ');
          if (t.gue.atparty === 1 && t.gue.traitpure >= 60 && t.gue.likesadist <= 4) {
            show(t.gue.girlnames, '_gue.girlnames');
            html(' <strong>Happiness (-1)</strong> has decreased (uncorrupted Pure trait effect)!<br>');
            t.gue.happiness -= 1;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.moviez === 2) {
        text(' ');
        if (t.ran <= 3) {
          text('The binge watching enthralls you and your ');
          if (s.guests >= 2) {
            text('companions');
          } else {
            text('companion');
          }
          text(
            " completely and you spend an unhealthy number of hours going through episode after episode of tonight's choice. But all in all, it's a very pleasurable moment that'll hopefully leave a lasting mark of inspiration.",
          );
        }
        text(' ');
        if (t.ran >= 4) {
          text(
            "You spend well over five hours watching episode after episode, and feel how you've almost merged with the couch's pillows before thinking about calling it for tonight. It's really hard to stop, though, and you decide to take one more episode before ending this pleasurable moment.",
          );
        }
        html('<br><br>');
        for (t.gue of values(s.npc)) {
          text(' ');
          if (t.gue.atparty === 1) {
            show(t.gue.girlnames, '_gue.girlnames');
            html(' <strong>Happiness (+1)</strong> has increased!<br>');
            t.gue.happiness += 1;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.moviez === 3) {
        text(' ');
        if (t.ran <= 3) {
          html(
            'The AI takes you through a suspiciously lewd night of naked female bodies, naughty jokes and sceneries of oceans with bathing girls. You suspect it was something someone said, and the general air of sexual focus that usually haunts this room during daytime. Impressive indeed. <br>' +
              '<br>',
          );
          for (t.gue of values(s.npc)) {
            text(' ');
            if (t.gue.traitatt >= 95 && t.gue.atparty === 1) {
              t.gue.traitatt -= 1;
            }
            text(' ');
            if (t.gue.atparty === 1 && t.gue.likesadist >= 70) {
              show(t.gue.girlnames, '_gue.girlnames');
              html(' <strong>Happiness (+2)</strong> and <strong>Arousal (+5)</strong> have increased!<br>');
              t.gue.happiness += 2;
              t.gue.arousal += 5;
            }
            text(' ');
            if (t.gue.atparty === 1 && t.gue.likesadist <= 14) {
              show(t.gue.girlnames, '_gue.girlnames');
              html(' <strong>Happiness (-2)</strong> has decreased (uncorrupted effect)!<br>');
              t.gue.happiness -= 2;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.ran >= 4) {
          html(
            "The AI executes the usual mix of comedy acts, 400-year-old funny movie clips and an episode or two from a well-known TV-series. It's very entertaining and relaxing, but also without any real content that'll leave a mark or teach you something new. <br>" +
              '<br>',
          );
          for (t.gue of values(s.npc)) {
            text(' ');
            if (t.gue.traitatt >= 94 && t.gue.atparty === 1) {
              t.gue.traitatt -= 1;
            }
            text(' ');
            if (t.gue.atparty === 1) {
              show(t.gue.girlnames, '_gue.girlnames');
              html(' <strong>Happiness (+1)</strong> has increased!<br>');
              t.gue.happiness += 1;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.moviez >= 4) {
        text(' ');
        if (t.ran <= 3) {
          text(' The AI picks  ');
          if (t.ran2 === 1) {
            text(
              'an interesting mix of medieval history documentaries, its parallels to strong political pro-feudal parties on Earth in the 22nd century and how these entities helped with expanding space exploration.',
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              'a long documentary about the buildup to World War 3. It starts with the Ukraine-Russia crisis, the invasion of Taiwan in 2025 and the downed North Korean ICBM outside Los Angeles in 2028. "The dark 30ies" was a cold war that everyone knew could only end with a massive conventional military conflict. That conflict erupted in the 2040s and shaped the world for the next 200 years.',
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              'a popular documentary about the demographic recovery Earth experienced between 2070-2130, right after WW3 and The Great Famine that left billions dead. In one generation, Earth went from a destitute darkness to an age of fusion power, space exploration and quantum gates. ',
            );
          }
          text(' ');
          if (t.ran2 === 4) {
            text(
              'an interesting documentary about the 2098 discovery of the quantum gate behind Mars. USS Govinda, a fusion-powered anti-gravity dreadnought-class ship, equipped for deep space travel, was busy mapping the Cassini crater when it stumbled upon a cloaked structure that somehow appeared when the ship got within close range. ',
            );
          }
          text(' ');
          if (t.ran2 === 5) {
            text(
              "a strange mix of documentaries, and you first believe that it must've screwed with its parameters somehow. However, an hour into the jumble of oddness, you understand that the AI is screwing with your mind and that all you have to do is to relax and watch it till the end in order to understand what the computer wants to teach you. The end result is strangely marvelous and you feel that you've been injected with a library of small knowledge bits that might come in handy one day.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran >= 4) {
          text(' The AI starts   ');
          if (t.ran2 === 1) {
            text(
              'a couple of really interesting documentaries made by the IFI (Ikaanian Film Institute) detailing the incredible flora of Raana. It is unfortunately very susceptible to invasive species, and by the year 2450, plants and trees domestic to Earth had managed to eradicate over 80% of Raanic plants in a 1000 square miles area surrounding the Ikaanos Colony. The scientists speaking in the documentary suggest that the entire Irendorian continent will be assimilated by Earthly species in less than 5,000 years.',
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              'an interesting documentary on combustion engines, made by the IFI (Ikaanian Film Institute). The documentary is fairly new (2475) and brings up the costs, difficulties and lack of lubricants that keep back the development of propellant engines. Horse carts transport 97% of all goods in Ikaanos today, and the number is probably going to increase when the great fusion crawlers at Westside Assembly Plant seize to function.',
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            html(
              'two interesting documentaries about the neighboring continent of Gandaria. The first documentary focuses on the initial settlers and their difficulties taming the wild jungles around them, which forced the hardy communities to build their fortifications on cliffs close to the sea. <br>' +
                '<div class="tex8px"><br></div> The second part details the findings of <em>' +
                'The Schneider Expedition</em> and <em>The Third Mayer Expedition</em>' +
                ' during the 2250ies. There exist many indications pointing to that an advanced civilization once occupied Gandaria and these expeditions mapped an intricate network of tunnels and rock formations that they said proved the existence of an ancient great city. Pro-spheremaster Academists in Ikaanos dismiss this theory by either calling it lies orchestrated to get more funding from The ISA, or the possibility of a landing station for the quantum gate builders. The thought on alien intelligent life on Raana is still ridiculed by the established faculty. ',
            );
            t.noway = true;
            text(' ');
          }
          text(' ');
          if (t.ran2 === 4) {
            html(
              'a very special documentary about <em>The Great Chaos</em>' +
                " (2290-2310), produced by the IFI (Ikaanian Film Institute). This dark moment in Raanic history, right after The Severance from Earth, erupted after failed negotiations between several factions in Ikaanos City, factions that've seen hostilities between them long before getting cut off from Earth. The documentary points to how a couple of tragic events lead to the following 20 years of terror and lawlessness, but also in humanity's resilience and ability to adapt itself to a new reality.  <br>" +
                '<div class="tex8px"><br></div>' +
                " The Great Chaos eventually led the way to Ikaanos acceptance of slavery, the feudal-like society we're seeing today and the absolute power of the Spherematers. The IFI's pro-sphere alignment becomes obvious when the documentary ends by praising the Mayor's work and how Skyguard keeps enemies and monsters at bay outside the city. <strong>" +
                'Power to IC! Long live the Sphere!</strong> ',
            );
            t.noway = true;
            text(' ');
          }
          text(' ');
          if (t.ran2 === 5) {
            html(
              'a documentary about the great years of 2230-2289, when Earth and its colonies experienced an unprecedented prosperity after harnessing the powers of fusion and gaining an endless supply of rare minerals and food from its many planetary colonies. <br>' +
                '<div class="tex8px"><br></div>' +
                ' Earth was united under one government and all its inhabitants could choose whether to live a careless life sustained by a generous citizen income, or by edging their existence with a voluntary job assignment. It was truly a state of bliss and stability, once only read about in science fiction stories. It was this prosperity that Raana left after The Severance, almost 300 years ago. <br>' +
                '<div class="tex8px"><br></div>' +
                ' The documentary, filmed by the government-funded ICI, ends with the line: <em><strong>' +
                '"Trust in the Sphere, and we can once again live in the wealth of our ancestors! Power to IC!"</strong>' +
                '</em> ',
            );
            t.noway = true;
            text(' ');
          }
          text(' ');
        }
        html('<br><br>');
        for (t.gue of values(s.npc)) {
          text(' ');
          if (t.gue.girlid !== 11 || t.noway !== true) {
            text(' ');
            if (t.gue.traitatt >= 95 && t.gue.atparty === 1) {
              t.gue.traitatt -= 1;
            }
            text(' ');
            if (t.gue.atparty === 1 && t.gue.traitnerd >= 75) {
              show(t.gue.girlnames, '_gue.girlnames');
              html(' <strong>Happiness (+2)</strong> has increased!<br>');
              t.gue.happiness += 2;
            }
            text(' ');
            if (t.gue.atparty === 1 && t.gue.traitnerd >= 75 && t.gue.aca <= 49) {
              show(t.gue.girlnames, '_gue.girlnames');
              html(' <strong>Academics (+1)</strong> has also increased!<br>');
              t.gue.aca += 1;
            }
            text(' ');
            if (t.gue.atparty === 1 && t.gue.traitnerd <= 50) {
              show(t.gue.girlnames, '_gue.girlnames');
              html(' <strong>Happiness (+1)</strong> has increased!<br>');
              t.gue.happiness += 1;
            }
            text(' ');
          }
          text(' ');
          if (t.gue.girlid === 11 && t.noway === true) {
            text(' ');
            if (t.gue.atparty === 1) {
              show(t.gue.girlnames, '_gue.girlnames');
              html(' <strong>Happiness (-5)</strong> has decreased!<br>');
              t.gue.happiness -= 5;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.pfocus === 5) {
      text(' ');
      s.rpgnight += 1;
      text(' ');
      s.round = 4;
      text(' ');
      if (s.rpgnight <= 4) {
        text(" You fold your GM screen and collect your dice, concluding tonight's RPG session. ");
      } else {
        html(
          '<center><strong>CAMPAIGN COMPLETED!</strong></center><br> Your <strong>Academics skill (+2)</strong>' +
            ' has increased!<br> Your <strong>Science skill (+1)</strong> has increased!<br> Your <strong>' +
            'Manipulate skill (+1)</strong> has increased!<br> Your <strong>INTELLIGENCE (+2)</strong>' +
            ' has increased!<br>',
        );
        s.aca += 2;
        s.tech += 1;
        s.manipulate += 1;
        s.masterint += 2;
      }
      html('<br><br>');
      for (t.gue of values(s.npc)) {
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traitnerd <= 0) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Happiness (+2)</strong> has increased!<br>');
          t.gue.happiness += 2;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traitnerd >= 75) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Happiness (+5)</strong> and <strong>Affection (+3)</strong> toward you have increased!<br>');
          t.gue.happiness += 5;
          t.gue.masterlove += 3;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traitnerd <= 0 && t.gue.girlid <= 6 && s.rpgnight >= 4) {
          show(t.gue.girlname, '_gue.girlname');
          html(' has gained the <strong>Nerd trait</strong>!<br>');
          t.gue.traitnerd = 100;
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.round === 4) {
    text(' ');
    if (s.partsoc === 1) {
      html(
        ' You try your best to be a "great guy", balancing carefully between not disturbing the game while still being social. <br>' +
          '<br>',
      );
      t.charm = true;
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 15;
      text('  ');
      s.chance -= s.guests;
      text(' ');
      s.chance -= s.guests;
      text(' ');
      s.chance += t.lux;
      text(' ');
      s.chance += t.lux;
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html("<br><br> You enhance tonight's gaming session with your coolness, which seems to be appreciated by ");
        if (s.guests === 1) {
          text('your companion ');
          show(t.girlname, '_girlname');
        } else {
          text('your companions');
        }
        html('. <br><br>');
        for (t.gue of values(s.npc)) {
          text(' ');
          if (t.gue.atparty === 1) {
            show(t.gue.girlnames, '_gue.girlnames');
            html(' <strong>Affection (+1)</strong> toward you has increased!<br>');
            t.gue.masterlove += 1;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            ' You\'re a little "too much", acting more like a bad distraction than a good host. There are no negative effects associated with your failure, however.  ',
        );
      }
      text(' ');
      s.partsoc = 99;
      text(' ');
    }
    text('  ');
    if (s.fcevent === 1) {
      text(' ');
      s.hascummed = true;
      text(' ');
      s.cumbuild = 0;
      text(' ');
      if (t.femonly === undefined) {
        text(' ');
        if (t.fcs >= 2) {
          text(' Your assigned floor crawlers do their best to satisfy you and your ');
          if (s.guests >= 2) {
            text('followers');
          } else {
            text('follower');
          }
          text(' as the entertainment continues to stream out from the screen. ');
        } else {
          text(' Your assigned floor crawler, ');
          show(t.mainatt_girlname, '_mainatt_girlname');
          text(', ');
          if (t.mainatt_likesadist >= 40) {
            text('throws herself willingly at the task');
          } else {
            text('does her best');
          }
          text(' to satisfy you and your guest');
          if (s.guests >= 2) {
            text('s');
          }
          text(', while bending her ass submissively. ');
          if (t.mainatt_oralxp >= 60) {
            html('<br><br> Her superb oral skills have further increased your ');
            if (s.guests <= 1) {
              text("guest's");
            } else {
              text("guests'");
            }
            text(' satisfaction.   ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.femonly === true) {
        text(' ');
        if (t.fcs <= 1) {
          text(' ');
          if (t.mainatt_lesbian >= 40 || t.mainatt_likesadist >= 50) {
            text(' ');
            show(t.mainatt_girlname, '_mainatt_girlname');
            text(
              ' kneels down beside the couch and plunges herself willingly in between the legs of your companions, serving them with an aroused devotion that quickly leaves her face drenched in bodily fluids. ',
            );
            if (t.mainatt_lesbian >= 60 && t.pussies >= 1) {
              html(
                "<br><br>Your floor crawler's <strong>Lesbian Devotion</strong>" +
                  ' adds a surge of additional ecstasy to the women she serves.',
              );
              t.superlesb = true;
            }
            text(' ');
            if (t.pussies <= 0) {
              html("<br><br> Unfortunately, none of your followers are interested in using tonight's floor crawler. ");
              s.badnight = true;
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            show(t.mainatt_girlname, '_mainatt_girlname');
            text(' does her best to serve your female companions with her tongue');
            if (t.pussies >= 1) {
              text(' and it doesn’t take long before her entire face is drenched in pussy juices');
            }
            text('. ');
            if (t.pussies <= 0) {
              html(
                '<br><br>' +
                  " Unfortunately, none of your female follower are interested in using tonight's floor crawler. ",
              );
              s.badnight = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(
            ' You command your assigned floor crawlers to service your female followers in the couch as they continue to enjoy ',
          );
          if (s.pfocus === 1) {
            text('the game');
          } else {
            text('the show');
          }
          text(' in front of them.  ');
          if (t.pussies <= 0) {
            html(
              '<br><br>' +
                ' Unfortunately, none of your followers are interested in letting your floor crawlers serve them orally. ',
            );
            s.badnight = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      html('<br><br>');
      t.wear = s.guests;
      if (t.femonly === true && t.pussies >= 0) {
        t.wear = t.pussies;
      }
      t.wear += 1;
      t.wear /= t.fcs;
      t.wear = Math.round(t.wear);
      for (t.crawl of values(s.npc)) {
        text(' ');
        if (t.crawl.atparty === 3) {
          text(' ');
          show(t.crawl.girlnames, '_crawl.girlnames');
          text(' ');
          el('strong', {}, () => {
            text('Oral wear (+');
            show(t.wear, '_wear');
            text(')');
          });
          if (t.crawl.oralxp <= 49 && t.golesb !== true) {
            html(' and <strong>Oral Skill (+1)</strong> have increased! ');
            t.crawl.oralxp += 1;
          } else {
            text(' has increased!');
          }
          html('<br>');
          t.crawl.oralwear += t.wear;
          if (t.crawl.likesadist >= 50 || t.crawl.traitperv >= 90 || t.crawl.traitnymfo >= 90) {
            show(t.crawl.girlnames, '_crawl.girlnames');
            html(' <strong>Happiness (+1)</strong> and <strong>Arousal (+3)</strong> have also increased. ');
            t.crawl.happiness += 1;
            t.crawl.arousal += 3;
            html('<br>');
          }
          text(' ');
        }
        text(' ');
      }
      html('<br>');
      for (t.crawlget of values(s.npc)) {
        text(' ');
        if (t.crawlget.atparty === 1) {
          text(' ');
          if (t.crawlget.likesadist <= 14 && t.crawlget.sex === 1) {
            show(t.crawlget.girlname, '_crawlget.girlname');
            html(' is negatively affected by the presence of such depravity <strong>(Affection -3)</strong>. <br>');
            t.crawlget.masterlove -= 3;
          }
          text(' ');
          if (t.crawlget.likesadist >= 25 && t.crawlget.sex === 1) {
            show(t.crawlget.girlnames, '_crawlget.girlnames');
            html(
              ' <strong>Happiness (+1)</strong> and <strong>Affection (+2)</strong> toward you have increased! <br>',
            );
            t.crawlget.masterlove += 3;
            t.crawlget.happiness += 1;
          }
          text(' ');
          if (t.femonly === true) {
            text(' ');
            t.lesbhap = 1;
            text(' ');
            if (t.superlesb === true) {
              t.lesbhap += 2;
            }
            text(' ');
            if (t.crawlget.likesadist <= 24 && t.crawlget.sex === 0) {
              show(t.crawlget.girlname, '_crawlget.girlname');
              html(
                ' is negatively affected by having to watch another female perform such a depraved act <strong>' +
                  '(Affection -3)</strong>! <br>',
              );
              t.crawlget.masterlove -= 3;
            }
            text(' ');
            if (t.crawlget.likesadist >= 25 && t.crawlget.lesbian <= 39 && t.crawlget.likesadist <= 39) {
              show(t.crawlget.girlname, '_crawlget.girlname');
              html(
                " takes no initiative to use tonight's entertainment but she doesn’t seem negatively affected by it.<br>",
              );
              t.crawlget.masterlove -= 3;
            }
            text(' ');
            if (t.crawlget.likesadist >= 40 || t.crawlget.lesbian >= 40) {
              show(t.crawlget.girlnames, '_crawlget.girlnames');
              text(' ');
              el('strong', {}, () => {
                text('Happiness (+');
                show(t.lesbhap, '_lesbhap');
                text(')');
              });
              html(' and <strong>Affection (+2)</strong> toward you have increased! <br>');
              t.crawlget.masterlove += 3;
              t.crawlget.happiness += t.lesbhap;
            }
            text(' ');
          } else {
            text(' ');
            if (t.crawlget.likesadist <= 24 && t.crawlget.sex === 0) {
              show(t.crawlget.girlname, '_crawlget.girlname');
              html(
                ' is negatively affected by having to watch another female perform such a depraved act <strong>' +
                  '(Affection -3)</strong>! <br>',
              );
              t.crawlget.masterlove -= 3;
            }
            text(' ');
            if (t.crawlget.likesadist >= 40 && t.crawlget.sex === 0 && t.crawlget.traitvanilla <= 50) {
              show(t.crawlget.girlnames, '_crawlget.girlnames');
              html(
                ' <strong>Happiness (+1)</strong> and <strong>Affection (+2)</strong> toward you have increased! <br>',
              );
              t.crawlget.masterlove += 3;
              t.crawlget.happiness += 1;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
}
