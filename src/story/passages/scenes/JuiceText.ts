// Migrated from Twine passage "JuiceText".
import { el, html, include, link, random, s, show, t, text } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'JuiceText', tags: [] };

export default function p_JuiceText() {
  s.descroll = random(1, 5);
  text(' ');
  s.descroll2 = random(1, 3);
  text(' ');
  s.descroll3 = random(1, 3);
  text(' ');
  s.descroll4 = random(1, 6);
  text(' ');
  if (s.action1 === true) {
    text('  ');
    if (s.startnight === true) {
      text(' ');
      if (s.second !== true) {
        text(' ');
        if (s.action1b === true && s.action2b !== true) {
          text('  ');
          if (s.descroll2 === 1) {
            html(
              'Your session starts rather quietly at the bar, where you order a couple of beers and a stronger drink to wash it down.  <br>' +
                '<br>' +
                ' There are some loud shouts here and there, and an occasional outsider who doesn’t adhere to the customs of Watery Eyes, but the ',
            );
            if (s.daycount <= 150) {
              text('day');
            } else {
              text('evening');
            }
            text(' moves on rather quietly. ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            html(
              'You head over to the bar and order a nice, frothy beer that feels marvelously cold and satisfying as you start gulping it down. <br>' +
                '<br>' +
                " One drink becomes three before you know it, you lose count on how many ales you've consumed. But it's pleasant, and the ",
            );
            if (s.daycount <= 150) {
              text('day');
            } else {
              text('evening');
            }
            text(' moves on quietly as you spend a couple of hours here. ');
            if (s.merc1state >= 1 && s.descroll4 >= 4) {
              html('<br><br> Your mercenary, ');
              show(s.merc1, '$merc1');
              text(', tells a good story about his past that gives your small party a couple of good laughs. ');
            }
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            html(
              'The beer is marvelously refreshing and cold today, providing your session with a breath of much-needed relaxation.  <br>' +
                '<br>' +
                " You're surprised by how many hours have passed when you look up at an old mechanical clock on the wall. But it's been a pleasant and comfortable session, that leaves you feeling much better about yourself. ",
            );
          }
          html('<br><br>');
          s.cash -= 4;
          s.drunk += 4;
          addhours(3);
          text(' ');
          s.daycount += 30;
          text(' ');
        }
        text(' ');
        if (s.action2b === true) {
          text('  ');
          if (s.descroll2 === 1) {
            text(
              'You feel like throwing a party today and buy two barrels of beer for the crowd to indulge themselves in.',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "Wanting to inject some fun in Watery Eye's miserable herd of customers, you order the barkeeper to open up two barrels of beer that are free for all visitors.",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'Drinks are on you! The barkeeper is thrown five gold coins and ordered to open up a couple of barrels of frothy beer that all the other customers are allowed to taste.',
            );
          }
          html('<br><br>');
          include('DiceRolls');
          text(' ');
          s.chance = 40;
          text(' ');
          s.chance -= s.skillroll;
          text(' ');
          if (s.credit >= 150) {
            s.chance += 10;
          }
          text(' ');
          if (s.credit >= 300) {
            s.chance += 5;
          }
          text(' ');
          if (s.credit >= 600) {
            s.chance += 10;
          }
          text(' ');
          t.event = true;
          text(' ');
          if (s.chance >= 1) {
            text(' ');
            include('Success');
            html('<br><br>');
            s.goodbuy = true;
            if (s.descroll2 === 1) {
              html(
                "Perfectly synchronized, the herd of brown-clothed guests flock eagerly around your generous treat and the rather stale mood turns bright right away. Three hours pass quickly and you're given several claps of appreciation. <br>" +
                  '<div class="text10px"><br></div> Your <strong>Influence</strong> has increased (+15)! ',
              );
              s.credit += 15;
              text(' ');
              s.disp_dv += 5;
              text(' ');
            }
            text(' ');
            if (s.descroll2 === 2) {
              html(
                "And this was exactly what the miserable flock of people needed. Your act of kindness receives much appreciation, and the Redhaven stranger's generosity becomes the main talking subject for the remainder of the evening. <br>" +
                  '<div class="text10px"><br></div>',
              );
              s.disp_dv += 7;
              html(' Your <strong>Influence</strong> has increased (+15)! ');
              s.credit += 15;
              text('  ');
            }
            text(' ');
            if (s.descroll2 === 3) {
              html(
                'Your act of goodwill arrives in just the right moment. The visitors appreciate your generosity to such an extent that they dedicate the entire evening in your name.  <br>' +
                  '<div class="text10px"><br></div> Your <strong>Influence</strong> has increased (+18)! ',
              );
              s.disp_dv += 10;
              text(' ');
              s.credit += 18;
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            include('Fail');
            html('<br><br>');
            s.goodbuy = false;
            if (s.descroll2 === 1) {
              text(
                "Unfortunately, it's not enough to arouse any interest in who you are or why you're acting generously. The passing crowd accepts the free beer, but they'll probably forget your name after leaving the tavern.",
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              text(
                "Today's clientele is a tough crowd, to say the least. They accept your drinks but there are no signs of appreciation at all. You fail to make an impression.",
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              text(
                'Locals are always locals, however, and Watery Eyes is not particularly known for its openness toward strangers. Except an occasional nod, your generosity receives very little appreciation, and most people will have forgotten this event tomorrow.',
              );
            }
            text(' ');
          }
          text(' ');
          addhours(3);
          s.daycount += 30;
          s.stampoints -= 4;
          s.drunk += 5;
          s.cash -= 50;
          html('<br><br>');
        }
        text(' ');
        if (s.action3b === true) {
          text(' ');
          if (s.action1b === true || s.action2b === true) {
            text(' ');
            if (s.descroll3 === 1) {
              text(
                'An hour later, you order in a plate of deliciously marinated ribs. The marinade blends perfectly with the taste of ice-cold ale, which leaves you pleasantly satiated after the meal is finished. ',
              );
            }
            text(' ');
            if (s.descroll3 === 2) {
              html(
                'Two hours later, you decide to enhance your drinking with a <em>bowl of the house</em>' +
                  '. The bartender has mixed almonds, potatoes, lentils, and pieces of swordfish meat together in a spicy, Asian-style concoction that leaves you feeling very satisfied.',
              );
            }
            text(' ');
            if (s.descroll3 === 3) {
              html(
                "And what's better than <em>a bowl of the house</em>" +
                  " together with a cold ale? Today's bowl is a mix of broccoli, potatoes, and spiced pork that leaves a lasting feeling of satisfaction.",
              );
            }
            text(' ');
          } else {
            text('  ');
            if (s.descroll2 === 1) {
              html(
                "You order some food together with a jug of cold water, figuring it's best to stay alert today and leave the festivities for another occasion. The barkeeper has a roasted Prometheus Pig over the fire on the backside, where customers can pull a couple of chunks if the leave a fiver on the table. <br>" +
                  '<div class="text10px"><br></div> It\'s a simple, one-sided meal, but still delicious and filling. ',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              html(
                'You leave the festivities for another occasion and order in a <em>bowl of the house</em>' +
                  ", together with a light ale. One of the barmaids, a Scandinavian girl who's also a prostitute at The Juices, serves you a delicious mix of beans, lettuce, onion, and chunks of mutton. <br>" +
                  '<div class="text10px"><br></div>' +
                  ' The meal is a bit too salty, but mixing it with ale and a dark piece of bread evens it out. ',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              show(s.crewword, '$crewword');
              text(' place ');
              if (s.crew >= 1) {
                text('yourselves');
              } else {
                text('yourself');
              }
              text(' at one of the corner tables and ');
              if (s.crew >= 1) {
                text('share');
              } else {
                text('eat from');
              }
              text(
                " a large bowl of cooked carrots, spicy chunks of mutton, and a loaf of dark bread. It's a simple but nice moment of sober silence.",
              );
            }
            text(' ');
          }
          text(' ');
          s.masterhunger += 40;
          text(' ');
          s.cash -= 5;
          text(' ');
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
        }
        t.nogo = true;
        el('div', { class: 'storybottom ulvendor padd10left' }, () => {
          link('Continue', 'Juices', () => {
            s.second = true;
          });
        });
      }
      text(' ');
      if (s.second === true) {
        text(' ');
        if (s.action4b !== true && s.gamble !== true) {
          text('  ');
          if (s.action1b === true && s.action2b !== true) {
            html(
              ' You try to be discrete while enjoying your beer, sitting silently in a corner and looking out over the tavern, hoping to catch a glimpse of something interesting. <br>' +
                '<br>',
            );
            if (s.descroll === 1) {
              text(
                "It's not hard recognizing the reddish tint in the eyes of various misfits, who've been over-consuming deenar resin. In Watery Eyes, at least one in every five people have succumbed to their addiction, walking around aimlessly, just waiting for the next fix.",
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                "A gang of street urchins bolt into the great hall at one occasion, and after just 30 seconds, they've had enough time to beg for money, steal apples from a basket, and harass a pair of elderly men occupied with a game of juggernaut. The barmaids are quickly there, however, shoving the dirty-looking kids out on the street again before they cause too much of a mess.",
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                "Three Scandinavian mercenaries enters the great hall at one occasion. They're dressed in reinforced leather armor, carrying swords and old muskets. Their icy glares are enough to scare away even a remote thought about doing something that'd upset the barkeeper. It's obvious they're running the security details in this part of the Eyes.",
              );
            }
            text(' ');
            if (s.descroll >= 4) {
              text('There are however not much going on ');
              if (s.daycount >= 190 || s.daycount <= 50) {
                text('tonight');
              } else {
                text('today');
              }
              text(', other than a constant stream of brown-clothed locals with miserable faces.');
            }
            html('<br><br>');
            if (s.crew === 1) {
              text(
                'You also engage in some small talk with your follower but avoid making contact with the guests and barkeepers.',
              );
            }
            text(' ');
            if (s.crew >= 2) {
              text(
                'There are some small talk between you and your followers but you avoid making contact with guests and barkeepers during your stay here.',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.action2b === true) {
            text(
              ' You try to act discrete despite your choice of buying drinks around the house. There are no serious attempts at socializing from your side and you answer all questions with short nods or mumblings.  ',
            );
          }
          text(' ');
          if (s.action3b === true && s.action2b !== true && s.action1b !== true) {
            text(
              " You decide it's best to be discreet during your stay here, not wanting to arouse too much attention",
            );
            if (s.disp_kym === 10) {
              text(' - especially considering your delicate mission to locate Hope Laurel');
            }
            text(
              '. The meal has made you very drowsy anyway, and you almost fall asleep while studying the comings and goings from the main door. ',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.action4b === true && s.gamble !== true) {
          text(' ');
          include('DiceRolls');
          text(' ');
          s.chance = s.mastercharm;
          text(' ');
          s.chance -= s.skillroll;
          text(' ');
          s.chance -= 5;
          text(' ');
          if (s.credit >= 200) {
            s.chance += 10;
          }
          text(' ');
          if (s.goodstart === true) {
            s.chance += 2;
          }
          text(' ');
          t.charm = true;
          text(' ');
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.stampoints -= 1;
          text(' ');
          if (s.action1b === true && s.action2b !== true) {
            html(
              "  You try to make contact with the barkeeper, the barmaids, and other visitors while having your drink, hoping it'll provide some stimulating conversations. <br>" +
                '<br>',
            );
            t.charm = true;
            if (s.chance >= 1) {
              text(' ');
              s.disp_dv += 10;
              text(' ');
              include('Success');
              html('<br><br>');
              if (s.descroll2 === 1) {
                text(
                  'And you actually manage to make a couple of new contacts while talking and laughing cheerfully with a crowd of locals. ',
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'And you become one of those nice, new outcasts that everyone finds interesting and funny. Several hours of cheerful talks and laughs pass, and you exchange many exciting stories with the locals during your short stay here at Divine Juices.',
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'Your smooth tongue and good wits manage to pull the attention of several locals, making you the centerpiece around a table of people for a couple of hours.',
                );
              }
              html('<br><br>');
              if (s.descroll3 === 1) {
                html('The positive conversations provide you with a small <strong>Influence</strong> boost (+3)!');
                s.credit += 3;
              }
              text(' ');
              if (s.descroll3 === 2) {
                text(
                  'The jovial conversations are pleasant and nice but doesn’t provide you with any particular bonuses.',
                );
              }
              text(' ');
              if (s.descroll3 === 3) {
                if (s.mastercharm <= 59) {
                  html(
                    'The pleasantness created by your presence boosts your <strong>CHARISMA</strong>' +
                      ' attribute by one point! ',
                  );
                  s.mastercharm += 1;
                } else {
                  text('The pleasant comradery boosts your confidence but provides no particular bonuses.');
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              include('Fail');
              html('<br><br>');
              if (s.descroll2 === 1) {
                text(
                  "There's a deep-rooted suspicion against everything not belonging to the greater slums of Westside, which includes you, even if Redhaven is not that far away. The barkeeper gives you a nod or two, but the locals turn their heads of walk away when you try getting their attention.",
                );
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "The deep-rooted suspicion against outcasts makes it neigh impossible to create any serious conversations, however. There's an occasional (fake) smile from a barmaid, and the barkeeper nods appreciatively when you order your refreshments, but you don’t get a single word out from any of the locals.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                html(
                  'You make some initial bad mistakes when you walk around the bar, trying to haul in a local or one of the barmaids. Your "big-city" style is frowned upon, and you feel an almost hostile atmosphere after a couple of hours. <br>' +
                    '<br> Your <strong>Influence</strong> has decreased (-6)!',
                );
                s.credit -= 6;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action2b === true) {
            text(' ');
            s.chance += 15;
            text('  ');
            s.disp_dv += 10;
            text(' ');
            if (s.goodbuy === true) {
              text(' ');
              s.chance += 8;
              text(
                " Spurred by the success from your round of drinks, you take the opportunity to socialize and talk to the cheerful crowd about what's going on in Watery Eyes and other interesting subjects. ",
              );
            } else {
              text(
                ' Hoping to awake the spirits of your hard-to-entertain crowd, you make an honest attempt at socializing and befriending others with the patrons of Divine Juices. ',
              );
            }
            html('<br><br>');
            if (s.chance >= 1) {
              text(' ');
              include('Success');
              html('<br><br>');
              s.descroll2 = random(1, 4);
              s.disp_dv += 10;
              if (s.descroll2 === 1) {
                text(
                  "You make a couple of new contacts that tell some very interesting stories about Watery Eyes that you've never heard before. Your rumor-revealing disposition in Divine Juices has increased significantly. ",
                );
                s.disp_dv += 15;
              }
              text(' ');
              if (s.descroll2 === 2) {
                html(
                  'A group of influential locals pull you into their conversations and provide a genuine taste of <em>' +
                    " the Eye's hospitality</em>" +
                    '. You get to smoke their denaar tainted cigars, taste Greenleaf paste, and eat some unique candy that leaves a lasting sensation of tranquility. <br>' +
                    "<br> Your <strong>Influence</strong> has increased (+5), but you've also lost <strong>" +
                    '3 Stamina points</strong>. ',
                );
                s.credit += 5;
                s.stampoints -= 3;
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                html(
                  'You have a great moment with the barkeeper and two of his barmaids, who appreciate your generosity, and of course, the addition to their own coffers. The friendly conversation leaves a lasting mark, and boosts your <strong>' +
                    'Influence</strong> with 5 points! ',
                );
                s.credit += 5;
              }
              text(' ');
              if (s.descroll2 === 4) {
                text(
                  'You get into a rather interesting conversation with one of the barmaids, who tells a thing or two about Watery Eyes, Divine Juices, and Westside slums in general. ',
                );
                s.disp_dv += 2;
                text(' ');
                if (s.descroll4 === 1) {
                  text(
                    'Did you know that denaar resin, a common and addictive drug, locally called "the tears of Watery Eyes", is officially prohibited in the entire Westside district, but not elsewhere in Ikaanos?',
                  );
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text(
                    'Did you know that a charuck, a gigantic lizard, wreaked havoc inside Watery Eyes a couple of years ago, leaving over 40 people dead? ',
                  );
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text(
                    'Did you know that three "pureblood" tribes dominate certain markets inside Watery Eyes? A Latino group focuses on smuggling illegal wares and avoiding customs into the big city, a Scandinavian group controls the mercenary and "security market" in the entire Westside area, and a Canadian group are renown for providing the populace of Westside with pristine denaar resin, psychedelic alkaloids, and modified tendstims.',
                  );
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text(
                    'Did you know that Skyguard troops haven’t patrolled Watery Eyes for decades? The mayor seems to have delegated that responsibility to the Scandinavian tribes in south Westside.',
                  );
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text(
                    'Did you know that almost ¼ of Watery Eyes worships the ancient singer Michale Graves as a saint? ',
                  );
                }
                text(' ');
                if (s.descroll4 === 6) {
                  text(
                    "Did you know that the last person who was born on Earth died in Watery Eyes? It was the venerable Sofia Almeda, who's nanite enhanced body perished in 2424. Some of Watery Eye's few remaining centennials still remember the remarkedly old lady from when they were small children.",
                  );
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              include('Fail');
              html('<br><br>');
              if (s.descroll2 === 1) {
                text(
                  "Unfortunately, the never-ending stream of beer makes you a bit careless, causing several unpleasant scenes after you've misinterpreted local traditions. ",
                );
                if (s.descroll3 === 1) {
                  text(
                    "You now know that it's not okay to hug another man – not even if he laughs at one of your jokes.",
                  );
                }
                text(' ');
                if (s.descroll3 === 2) {
                  text(
                    "You now know that slapping a barmaid's buttocks is not okay unless you're their patron for the night.",
                  );
                }
                text(' ');
                if (s.descroll3 === 3) {
                  text(
                    'You now know that disparaging comments about the factory grunts in Westside is strongly frowned upon in a place like this.',
                  );
                }
                html('<br><br> Your <strong>Influence</strong> has decreased (-7)!');
                s.credit -= 7;
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "The stream of beer is a bit hard to resist, and you fall into a drunken stupor that's perfectly okay in a place like this, but completely rules out any serious attempts at gaining influence or new contacts.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'You make several improper comments that abolish your chances of gaining more influence or any new contacts. Socializing in Divine Juices is much more complicated than doing so in the big-city taverns – at least for someone from the outside.',
                );
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.action1b !== true && s.action2b !== true) {
            html(
              '  With your belly filled with a delicious meal, you try to converse with the first available customer or employee that passes your way. <br>' +
                '<br>',
            );
            if (s.chance >= 1) {
              text(' ');
              s.disp_dv += 10;
              text(' ');
              include('Success');
              html('<br><br>');
              if (s.descroll2 === 1) {
                text(
                  'You get into a rather interesting conversation with one of the barmaids, who tells a thing or two about Watery Eyes, Divine Juices, and Westside slums in general. ',
                );
                if (s.descroll4 === 1) {
                  text(
                    'Did you know that denaar resin, a common, addictive drug, locally called "the tears of Watery Eyes", is officially prohibited in the entire Westside district, but not elsewhere in Ikaanos?',
                  );
                }
                text(' ');
                if (s.descroll4 === 2) {
                  text(
                    'Did you know that a charuck, a gigantic lizard, wreaked havoc inside Watery Eyes a couple of years ago, leaving over 40 people dead? ',
                  );
                }
                text(' ');
                if (s.descroll4 === 3) {
                  text(
                    'Did you know that three "pureblood" tribes dominate certain markets inside Watery Eyes? A Latino group focuses on smuggling illegal wares and avoiding customs into the big city, a Scandinavian group controls the mercenary and "security market" in the entire Westside area, and a Canadian group are renown for providing the populace of Westside with pristine denaar resin, psychedelic alkaloids, and modified tendstims.',
                  );
                }
                text(' ');
                if (s.descroll4 === 4) {
                  text(
                    'Did you know that Skyguard troops haven’t patrolled Watery Eyes for decades? The mayor seems to have delegated that responsibility to the Scandinavian tribes in south Westside.',
                  );
                }
                text(' ');
                if (s.descroll4 === 5) {
                  text(
                    'Did you know that almost ¼ of Watery Eyes worships the ancient singer Michale Graves as a saint? ',
                  );
                }
                text(' ');
                if (s.descroll4 === 6) {
                  text(
                    "Did you know that the last person who was born on Earth died in Watery Eyes? It was the venerable Sofia Almeda, who's nanite enhanced body perished in 2424. Some of Watery Eye's few remaining centennials still remember the remarkedly old lady from when they were small children.",
                  );
                }
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "You get along quite nicely with a group of locals who provide you with amusing stories and anecdotes. They find you interesting too, being an outcast that doesn’t actually belong in Watery Eyes, and marvel at the stories you're able to regale them about the outside world. ",
                );
                s.disp_dv += 3;
                html(
                  '<br><br> The locals will remember your face, which boosts your <strong>Influence</strong>' +
                    ' with five points!',
                );
                s.credit += 5;
                text('  ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'You get along nicely with the barkeeper and his staff, making comments that arouse genuine laughter. The following hours are pleasant, but nothing happens that increases your influence or other attributes.',
                );
              }
              text(' ');
            } else {
              text(' ');
              include('Fail');
              html('<br><br>');
              if (s.descroll2 === 1) {
                html(
                  "Unfortunately, it doesn’t end well. You make a couple of lewd comments, that you perceive as completely normal, which triggers the barkeeper's fury enough so that he threatens to throw you out. <br>" +
                    '<br>' +
                    ' You save the situation from spiraling completely out of control, but the incident has still damaged your <strong>' +
                    'Influence</strong> by a small degree. ',
                );
                s.credit -= 5;
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "It's unfortunately very hard to read the signs and cultural differences in a place like this. You're perceived as overly social and cocky, which demotes your attempts into nothing.",
                );
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'Unfortunately, your big-city attitude is not well received in a place like Divine Juices. People find you amusing, in a negative way, and try to avoid getting into any serious discussions with the slick stranger that tries to "do" the tavern.',
                );
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.gambledone !== true) {
          text(' ');
          if (s.action5b === true || s.action6b === true) {
            t.nogo = true;
            el('div', { class: 'storybottom ulvendor padd10left' }, () => {
              link('Continue', 'Juices', () => {
                s.gamble = true;
                s.second = true;
                s.gambledone = true;
              });
            });
          }
          text(' ');
        }
        text(' ');
        if (s.gamble === true) {
          text(' ');
          if (s.action5b === true) {
            text(' ');
            if (s.action1b === true || s.action2b === true) {
              text('  ');
              if (s.descroll2 === 1) {
                text(
                  'With alcohol flowing through your veins, you invite a group of eager looking customers to a game of cards. ',
                );
                t.game = 1;
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  "After chugging another bottle of beer, you invite yourself to a game of juggernaut that's about to begin. Juggernaut is a local favorite, but also well-known in other parts of Ikaanos. ",
                );
                t.game = 2;
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  'After wiping away a mustache of beer foam, you place yourself at a table where a group of locals are about to begin a game of cards. ',
                );
                t.game = 1;
                text(' ');
              }
              html(
                '<br><div class="tex8px"><br></div>' +
                  ' With beer and spirits flowing like water, one of the gamblers slurs out: <br><div class="tex8px">' +
                  '<br></div>',
              );
              t.ran = random(1, 6);
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text(
                    " I heard a theory by one o' the priests at the market that Earth never really existed, the Spheremasters just tell us these things to make us work harder, like a blessed paradise like Earth is what you could achieve if yer' obedient. Doesn't fool me though!",
                  );
                }
                text(' ');
                if (t.ran === 2) {
                  if (s.cash >= 1500) {
                    text('One can almost smell the cash from this bloke, haha. ');
                    show(s.pcFirstName, '$pcFirstName');
                    text(" was it? Well, yer gonna lose all your money tonight. Haha! No only joking with ya'.");
                  } else {
                    text(
                      "Yer an outsider, so what's ya doing here? On some kind o' mission? Well, I don’t care. I don’t bother in other people's business. That might get you caught down in a well somewhere in an Watery Eyes alley.",
                    );
                  }
                }
                text(' ');
                if (t.ran === 3) {
                  text(
                    "Oh I love Watery Eyes, despite me getting' sot in my eyes every mornin'. This is the real Ikaanos. We're surrounded by Swedetown, Raikan and all the other places but here, in the iris of th' Eye, everything is so freakin' genuine. ",
                  );
                }
                text(' ');
                if (t.ran === 4) {
                  if (s.arenascore >= 40) {
                    text(
                      "Hey, yer that freaking fighter up at Crystal Hills? I've seen ya on a poster somewhere. Hell… Sitting here with a Gladiator. Sorry though, that's not gonna save ya from'a losin' all yer blood money. Haha!",
                    );
                  } else {
                    text(
                      "There's a storm comin'. And I'm not talkin' about the monsoon here. A crackdown. The Scandies are pullin' out everywhere. A good sign that something's up.",
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 5) {
                  if (s.arenascore >= 40) {
                    text(
                      "Hey guys, this freakin' stud here's that gladiator! I've seen him at one o' em pictures. Don’t move up around Crystal much but fuck, what a treat drainin' some blood money off'a one of the nobles. Haha! Just kiddin' with ya. Yer welcome to join us of course.",
                    );
                  } else {
                    text(
                      "I can hear on yer voice that you're not a local. But as long as there's no Whitehaven pancies movin' around down here I'm fine with it. They usually end up dead n' gutted in an alley somewhere, unless they pay the Scandies. ",
                    );
                  }
                  text(' ');
                }
                text(' ');
                if (t.ran === 6) {
                  if (s.arenascore >= 40) {
                    text('Hey, look guys, this is fucking ');
                    show(s.pcFirstName, '$pcFirstName');
                    text(' ');
                    show(s.pcLastName, '$pcLastName');
                    text(
                      '. The gladiator. My brother lost over 2000 dollars on yer last fight. Haha! An honor, Sir! (Sarcastic smile)',
                    );
                  } else {
                    if (t.game === 2) {
                      text(
                        "Alright guys. Use the Russian strategy. Go all in! We're gonna win this and get ourselves some nice Scandie ladies tonight.",
                      );
                    } else {
                      text(
                        "Hey, no cheatin' now, ya all hear? I can count cards like a wrool can sniff out a wounded cunt. Alright, spread.",
                      );
                    }
                  }
                  text(' ');
                }
                text(' ');
              });
              text(' ');
            } else {
              text('  ');
              if (s.descroll2 === 1) {
                text(
                  'An hour later, you decide to test your gambling skills by placing yourself at a table in the corner, close to a warm fire. A group of outcasts are about to begin a game of cards, and they welcome another non-local with open arms. ',
                );
                t.game = 1;
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 2) {
                text(
                  'With your body warm from the hearty meal, you invite yourself to a table where a group of locals are about to start a game of cards. ',
                );
                t.game = 1;
                text(' ');
              }
              text(' ');
              if (s.descroll2 === 3) {
                text(
                  "A couple of hours later, you're invited to a game of chain-the-slave, after discretely making your will to gamble known. ",
                );
                t.game = 3;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            include('DiceRolls');
            s.descroll4 = random(1, 40);
            s.chance = s.gambling;
            s.chance -= s.skillroll;
            s.chance -= s.descroll4;
            if (s.masterint >= 60) {
              s.chance += 10;
            }
            if (s.tech >= 60) {
              s.chance += 10;
            }
            if (s.goodstart === true) {
              s.chance += 2;
            }
            t.gambling = true;
            t.balance = s.chance;
            if (t.balance <= -50) {
              t.balance = -50;
            }
            html('<br><div class="tex8px"><br></div>');
            if (s.chance >= 1) {
              text(' ');
              include('Success');
              html('<br><br>');
              if (s.descroll <= 3) {
                text(' ');
                if (t.game === 1) {
                  text(
                    "You know your way around the Ikaanian poker tables, after many long nights at Furry's. The money's yours, and you haul in the pile of copper jots with a satisfied smile. Congratulations!",
                  );
                }
                text(' ');
                if (t.game === 2) {
                  text(
                    "You and two teammates set up an excellent defense against the invading forces (the juggernaut) and expel every attempt at conquering your lands. After 50 rounds, they've only sat their foot once in the southern swamps, and you can easily haul in the prize money.",
                  );
                }
                text(' ');
                if (t.game === 3) {
                  text(
                    'The slave marker is yours after a sweaty bout against a group of very skilled opponents. Congratulations!',
                  );
                }
                text(' ');
              } else {
                text(' ');
                if (t.game === 1) {
                  text(
                    'Your opponents never stand a chance after two very lucky rounds from your side. The last hour is just a play den, and you haul in the prize money after the last guy folds. Congratulations!',
                  );
                }
                text(' ');
                if (t.game === 2) {
                  text(
                    'After setting up the board, you take the lead in this round of Juggernaut together with your teammates. The defending forces don’t stand a chance. A classic move, invading from two sides, paralyzes your opponents and cripples their resource provinces early in the game. The last hour is just a slaughter. Congratulations! ',
                  );
                }
                text(' ');
                if (t.game === 3) {
                  text(
                    "It's a sweaty game, that's thrown between desperation and exhilaration. In the end, though, you claim the slave marker, and haul in the shiny stash of copper jots. Congratulations! ",
                  );
                }
                text(' ');
              }
              html('<br><br>');
              t.balance += s.descroll4;
              html('<strong>Gains:</strong> ');
              show(t.balance, '_balance');
              text(' $. ');
              s.cash += t.balance;
              text(' ');
              s.disp_dv += 3;
              text(' ');
            } else {
              text(' ');
              include('Fail');
              html('<br><br>');
              if (s.descroll <= 3) {
                text(' ');
                if (t.game === 1) {
                  text(
                    "You don’t know if it's an unknown card rule, someone cheating, or just a strike of unusually bad luck. In either way, you're far from catching the last batch of markers and eventually have to fold.",
                  );
                }
                text(' ');
                if (t.game === 2) {
                  text(
                    "It's an intense couple of hours over the wooden board, where you and two others try to defend your kingdom from invading forces (The Juggernaut). The strategy is not planned well enough and the other team eventually takes home the prize money after crippling your resource provinces. ",
                  );
                }
                text(' ');
                if (t.game === 3) {
                  text(
                    "There exist multiple strategies when it comes to hauling in the slave marker, but you're far from even gaining an upper hand and have to see someone else take home the prize money.",
                  );
                }
                text(' ');
              } else {
                text(' ');
                if (t.game === 1) {
                  text(
                    "You're almost at the top but have to fold after a suspiciously good hand from one of your opponents. There's not much you can do other than accepting defeat, however. ",
                  );
                }
                text(' ');
                if (t.game === 2) {
                  text(
                    "You and your teammates play as the invading juggernaut forces, and bash against the kingdom of your three opponents. It's a tough fight, and you even dominate the northern marshes at times. But in the end, your forces are expelled and there's nothing more to do than accepting defeat.",
                  );
                }
                text(' ');
                if (t.game === 3) {
                  text(
                    'You thought you had her, but another man takes home the slave marker after a genius move. The winner at least offers a round of consolation beers to his gambling buddies.',
                  );
                }
                text(' ');
              }
              html('<br><br><strong>Losses: </strong>');
              show(t.balance, '_balance');
              text(' $. ');
              s.cash += t.balance;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          addhours(3);
          text(' ');
          s.daycount += 30;
          text(' ');
          s.stampoints -= 3;
          text('  ');
          delete s.gambledone;
          text(' ');
          delete s.gamble;
          text(' ');
        }
        text(' ');
        delete s.goodbuy;
        text(' ');
        delete s.second;
        text('  ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.action2 === true) {
    text(' ');
    if (s.event1 !== true && s.event2 !== true && s.event5 !== true) {
      text(' ');
      if (s.daycount >= 70 && s.daycount <= 190) {
        text(
          'After asking around for a warm, female body, one of the waiters call on a young, redhaired woman, who takes you to a room in the farthest end of the building.',
        );
      } else {
        text(
          'After asking one of the waiters for a warm body to satisfy yourself with, a limping, old lady bolts out from the shadows and pull you into a corridor. The medievalesque hallway ends in a larger room with three doors that lead to separate chambers.',
        );
      }
      html('<br><br> She tells you that the following girls are available right now: <br><br>');
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorleft' }, () => {
          if (s.cash >= 75) {
            el('div', { class: 'ulvendor' }, () => {
              link('Hope Laurel ($75)', 'Juices', () => {
                s.event1 = true;
                s.cash -= 75;
              });
            });
          } else {
            html('<p class="ulvendorown">Hope Laurel ($75)</p>');
          }
          html('<br>');
          if (s.daycount >= 600 && s.cash >= 35) {
            el('div', { class: 'ulvendor' }, () => {
              link('Janice Parlor ($35)', 'Juices', () => {
                s.event2 = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Janice Parlor ($35)</p>');
          }
          html('<br><p class="ulvendorown">Ana Lavigne ($100)</p>');
        });
        el('div', { class: 'vendorleft' }, () => {
          html('<p class="ulvendorown">Leia Serpens ($100)</p><br>');
          if (s.cash >= 170) {
            el('div', { class: 'ulvendor' }, () => {
              link('Elin Jonsson ($170)', 'Juices', () => {
                s.event5 = true;
                s.cash -= 150;
              });
            });
          } else {
            html('<p class="ulvendorown">Elin Jonsson ($170)</p>');
          }
          html('<br>');
        });
      });
    }
    text(' ');
    if (s.event1 === true) {
      text(' ');
      if (s.event === 0 && s.talkingquest !== true) {
        text(' ');
        s.removebutt = true;
        text(' ');
        s.disp_dv += 2;
        html(
          " You step into Hope Laurel's private chamber and close the door behind you. <br><br>" +
            ' A black-haired, big-bosomed woman in her late 20s greets you with a careful smile: <br><br>',
        );
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text('Hello there. What can I do for you? You wanna lay down for awhile?');
          }
          text(' ');
          if (s.descroll === 2) {
            text("You look weary. Here, please, place yourself on my bed. I'll take care of you.");
          }
          text(' ');
          if (s.descroll === 3) {
            text("You look weary. But how fortunate that I'm here to care for you. Come…");
          }
          text(' ');
          if (s.descroll === 4) {
            text('Welcome to my humble abode. How may I serve you?');
          }
          text(' ');
          if (s.descroll === 5) {
            text("Oww, my dear. You're in the right place. Come, let me satisfy you.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 1) {
        html(' <strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text("I could really use a nice backrub. I've been busy taking care of other things than myself lately.");
          }
          text(' ');
          if (s.descroll === 2) {
            text("I'd love if you could rub my back. I'm really tense.");
          }
          text(' ');
          if (s.descroll === 3) {
            text('Give me a backrub for starters. Much appreciated.');
          }
          text(' ');
          if (s.descroll === 4) {
            text("Yeah, I'll lay down. Give me a backrub, for starters, then we'll see.");
          }
          text(' ');
          if (s.descroll === 5) {
            text('A backrub would be wonderful. Let me just undress first.');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.descroll2 === 1) {
          html(
            "Hope's an expert in most physical interactions, and she doesn’t disappoint you in any way. A 30-minute massage, including healing oils and other ointments, works wonders and leaves you feeling immensely refreshed. <br>" +
              "<br> You understand why Divine Juice's prostitutes are called <em>The Healers of Watery Eyes.</em>  ",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          html(
            'Hope moves on it right away and provides you with an immensely refreshing experience that leaves you feeling rejuvenated and ready for more adventures. <br>' +
              "<br> You now understand why Divine Juice's prostitutes are called <em>" +
              'The Healers of Watery Eyes.</em>  ',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          html(
            'Hope smiles and shoves you down on her bed gently before starting a wonderful session of semi-erotic movements, healing ointments, and lubricating oils. <br>' +
              '<br>You wake up from a dreamy bliss thirty minutes later, feeling immensely rejuvenated.',
          );
        }
        html("<br><br> You've regained <strong>8 Stamina points</strong> and <strong>5 Health points!</strong> ");
        s.stampoints += 8;
        text(' ');
        if (s.stampoints >= s.masterstamina) {
          s.stampoints = s.masterstamina;
        }
        text(' ');
        if (s.masterhealth <= 99) {
          s.masterhealth += 5;
        }
        text(' ');
        if (s.masterhealth >= s.mastermaxhealth) {
          s.masterhealth = s.mastermaxhealth;
        }
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        html(' <strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text("Yeah, I'd like those cute lips wrapped around my shaft.");
          }
          text(' ');
          if (s.descroll === 2) {
            text("I want you to blow me. Take it deep. I just love feeling a woman's throat with my dick.");
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              "I'd like a blowjob. I'll just place myself on this nice little bed of yours and wait for that wonderful mouth.",
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text("I want a blowjob. I've been longin' for some relief.");
          }
          text(' ');
          if (s.descroll === 5) {
            text('Blow me. Gentle and careful. I want this to last.');
          }
          text(' ');
        });
        html('<br><br>');
        if (s.descroll2 <= 4) {
          text(
            'Hope smiles and gets down on her knees while gazing submissively up at you. Her bouncing breasts look mesmerizing as she moves toward your growing',
          );
          if (s.masterfilth <= 19) {
            text(', and unfortunately very smelly,');
          }
          html(
            " hardon, which she gulps immediately all the way down to her throat. The girl's so experienced in the oral arts that your shaft slides as easily as a foot going into a boot. <br>" +
              '<br>' +
              " And she doesn’t disappoint you with her skills. It's over in less than three minutes, as no man can withstand a double-pierced tongue and a flapping epiglottis that milk your cock like a cowherder's hand. <br>" +
              '<br>',
          );
          if (s.load >= 3) {
            html(
              'But not even Hope Laurel can deal with the massive explosion you dump in her throat, in eleven consecutive squirts. The oozing mess finds its way up again and extrudes along the sides of your throbbing shaft, and even summons a cough as she tries to swallow what remains in her mouth. <br>' +
                '<br><strong>Hope:</strong> <em>' +
                "(Coughs) By… By the Moons… You're one of the cursed ones… (Smiles) This will be a mess to clean up. (Long pause) Anyway… Need anything else?</em>" +
                ' ',
            );
          } else {
            html(
              "You spray your sticky load right down her gullet in five large squirts. But it's nothing that upsets Hope at all. A faint flicker of disgust in her eyes is all you can notice as she swallows the sludge and looks up at you, smiling. <br>" +
                '<br><strong>Hope:</strong> <em>' +
                '(Fake smile) You taste really good… Thank you for using my mouth, Sir. (Long pause) Need anything else?</em>' +
                ' ',
            );
          }
          text(' ');
        }
        text('  ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
        s.hascummed = true;
        text(' ');
        s.cumbuild = 0;
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        html(' <strong>You: </strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text('I want a good taste of that body. Come, lay down with me.');
          }
          text(' ');
          if (s.descroll === 2) {
            text('I wanna fuck you. Right now. Come, lets lay down.');
          }
          text(' ');
          if (s.descroll === 3) {
            text("Those boobs are really somethin'. I wanna play with them, while havin' my dick up your cunt.");
          }
          text(' ');
          if (s.descroll === 4) {
            text("Come, let's lay down together. I need your warmth.");
          }
          text(' ');
          if (s.descroll === 5) {
            text("I wanna fuck you. I'll just undress first. Get yourself in bed.");
          }
          text(' ');
        });
        html('<br><br>');
        if (s.descroll2 === 1) {
          html(
            'Hope smiles and throws herself at your mercy.  <br><br>' +
              " The next 25 minutes are highly pleasant, and you get to taste her chiseled figure in every possible way; anally, vaginally, and orally. Hope has never carried children, which makes the woman's holes surprisingly tight and enjoyable, despite her many years as a prostitute.",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          html(
            'Hope gasps as you pull her toward you, but she quickly wraps her legs and arms around your body, almost causing your hardon to slip into her pussy unintentionally. <br>' +
              '<br>' +
              ' The following 30 minutes are a wet, steaming orgy of slippery bodies, dripping sweat, and moans of lust as the two of you indulge in an almost aggressive bout of sexual pleasure. She offers the whole package, allowing you to freely slide into whatever body opening you prefer for the moment.   ',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          html(
            'Hope buries her fingers in your hair and places herself on top of you, while moaning and sticking her ass out suggestively. <br>' +
              '<br>' +
              ' And she doesn’t let you down in any aspects. Her body is yours to use as you please, even in more dominant ways, and you get to churn, penetrate, and taste every one of her openings in a 30-minute-long orgy of pleasantness. ',
          );
        }
        html('<br><br>');
        if (s.descroll3 === 1) {
          text(
            "Your session abruptly concludes inside her ass, after you dump five large loads that continue to seep from her cavity long after you've pulled out. Looking at her sweaty and cum-soaked body lying there on the bed almost turns you hard again.",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            "Suddenly, and unfortunately, your session concludes after you lose your control to hold back, forcing you to dump a large load deep inside her pussy. It's almost with a sigh of disappointment that you pull back and place yourself next to her on the bed.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          html(
            'Your session suddenly ends, during a heated anal session, after you unexpectedly spray five large loads deep inside her intestines.  <br>' +
              '<br>' +
              " You're a bit disappointed that it's over. But everything was also gloriously pleasant, and you got to experience a fantastic end to something that'll leave a lasting mark of gratification for the rest of the ",
          );
          if (s.daycount >= 190) {
            text('evening');
          } else {
            text('day');
          }
          text('.');
        }
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
        s.hascummed = true;
        text(' ');
        s.cumbuild = 0;
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        html(
          " You engage in a jovial and relaxed conversation with Hope, hoping it'll make you feel more at ease and comfortable. <br>" +
            '<br>',
        );
        t.charm = true;
        s.skillroll = random(1, 105);
        s.chance = s.mastercharm;
        s.chance -= s.skillroll;
        if (s.manipulate >= 40) {
          s.chance += 15;
        }
        if (s.goodstart === true) {
          s.chance += 2;
        }
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              ' The following thirty minutes are pleasant. You converse about your most personal topics that ranges covers everything from your bodily features to who your mother was. <br>' +
              '<br> You have regained <strong>3 Stamina points</strong> from the salubrious talk! ',
          );
          s.stampoints += 3;
          text(' ');
          addmins(30);
          text(' ');
          s.daycount += 5;
          text(' ');
          s.disp_dv += 3;
          text(' ');
        }
        text('   ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              " You sound a bit off and try to fish information that's not appropriate – not even for a prostitute. The following awkward silence is a real bummer, causing your <strong>" +
              'Stamina points</strong> to decrease by one!',
          );
          s.stampoints -= 1;
          if (s.stampoints <= 0) {
            s.stampoints = 1;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.talkingquest === true) {
        text(' ');
        t.nogo = true;
        text(' ');
        if (s.actions2 === 1) {
          html(
            ' You pull up close to the woman and say with an almost whispering voice: <br><br><em>' +
              "Hope… I'm… actually here for a different reason, even if I appreciate your services. I'm a Kymanto member, Mr. Derwin sent me. He needs some intel about Grandwell House and what happened there.</em>" +
              '<br><br> The woman walks silently over to the door and puts her ear to the wooden planks. <br><br>' +
              '<strong>Hope: </strong><em>' +
              "Wait a sec. That Scandinavian girl likes to eavesdrop. It's all she ever fucking does when she's not rammed by freebooter studs. <br>" +
              "<br> Sorry… Okay. Give me your questions and I'll answer them. I'll know if you're lying. </em> ",
          );
        }
        text(' ');
        if (s.actions2 === 2) {
          html(
            ' <strong>You: </strong><em>' +
              "Okay. No worries. I'm the real deal. I need to know about Jeff Grandwell. He's missing. They found a corpse. Who were his associates other than Kymanto guys?</em>" +
              '<br><br> The woman sits herself on the bed and looks up at you: <br><br><em>' +
              "Alright. I had this Cyker fella a couple of nights ago. Frederik Amber. A sad, old man. He just likes to talk really. He mentioned something about House Grandwell, and that they've just been shrouded. Killed off, I think he meant. Frederik's one of Cyker's shipment guys and he overhears most of what's goin' on in their headquarters.  <br>" +
              '<br>' +
              " I saw him the day after I had him, while doin' some shopping here in The Eyes. I followed him. You know, I'm a diligent girl. Tell Mr. Derwin that. And thank him for his last shipment. (Smile) </em>" +
              ' ',
          );
        }
        text(' ');
        if (s.actions2 === 3) {
          html(
            " You recount everything to Hope: that you've recently joined up with Kymanto, and all that happened when Mr. Derwin tasked you with delivering the satchel of stem grains to Grandwell House. <br>" +
              '<div class="tex10px"><br></div>',
          );
          t.charm = true;
          s.chance = random(1, 77);
          include('Success');
          html(
            '<br><div class="tex10px"><br></div>' +
              " The woman sits herself on the bed and looks at you while the story unfolds. After you've finished your account, she says with a quiet voice: <br>" +
              '<div class="tex10px"><br></div><em>' +
              "Wow. Talk about a messy introduction. You look like an interesting person; I think you'll benefit Kymanto greatly. They are… on a collision course right now, fighting dogs that are much larger than them. It's sad, really. But I do what I can to help. I owe them my life. <br>" +
              '<div class="tex10px"><br></div>' +
              ' Anyway, I met with this Cyker fella a couple of nights ago. Frederik Amber. He told me some interesting stuff. The old guy mentioned House Grandwell, and that it\'s just been shrouded. I think he meant "killed off". And he had some business here in The Eyes. I saw him next day on the streets. I decided to follow him. </em>' +
              ' ',
          );
        }
        text(' ');
        if (s.actions2 === 4) {
          html(
            ' <strong>You: </strong><em>Alright, tell me more. Where did he go?</em><br><br>' +
              ' The woman rises from her bed, walks over to the door and listens quietly one more time before answering: <br>' +
              '<br><em>' +
              "Ah, right. He told me more while he was here. He said that… \"Other House's misfortunes are other House's fortunes\". But I got the feeling there's a dog buried somewhere. He said that House Grandwell imploded by itself. From within. Deliberately. Merging their lost assets with someone else's. It was something about annulling a large debt. <br>" +
              '<br>' +
              " Anyway, I followed him to a large warehouse. Here, in The Eyes. It had a massive door with one of those fancy keypads. It's owned by Cyker. So, bandits stay clear of it. I only saw one guard on the outside. I don’t know how it looks on the inside, though. That's all I know. Sorry I couldn’t tell you more. I kinda like you. (Smile)  </em>" +
              ' ',
          );
        }
        text(' ');
        if (s.actions2 === 5) {
          html(
            ' <strong>You: </strong><em>' +
              "Thanks for your intel, Hope. Much appreciated. I'll check this warehouse and report to Mr. Derwin. I'll also tell him that you've been very cooperative.</em>" +
              '<br><br> The woman smiles and says: <br><br><em>' +
              'Wonderful. Yeah, good luck with everything. Was there anything else I could help you with?</em><br>' +
              '<br><strong><em>Journal updated!</em></strong> ',
          );
          s.cykerguard = 1;
          text(' ');
          delete t.nogo;
          text(' ');
          delete s.talkingquest;
          text(' ');
          delete s.actions2;
          text(' ');
          s.disp_kym = 11;
          text(' ');
          s.speacts = true;
          text(' ');
        }
        text('  ');
      }
      text(' ');
    }
    text(' ');
    if (s.event2 === true) {
      text(' Everything Janice Parlor. ');
    }
    text(' ');
    if (s.event5 === true) {
      text('  ');
      t.ran = random(1, 5);
      text(' ');
      if (s.event === 0) {
        text(' ');
        s.disp_dv += 2;
        html(
          ' You decide to have a private session together with the Scandi prostitute known as Elin Jonsson. Miss Jonsson is known for something called "flipping the bill" – satisfying men who desire to be degraded and dominated by females. <br>' +
            '<br> The girl greets you with a cocky voice as you step into her chamber: <br><br>',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Hello there, Mister. Are you sure you're enough man to survive a night with me?");
          }
          text(' ');
          if (t.ran === 2) {
            text('Oh. Good evening, Sir. (Laughter) Excellent. I eat guys like you for breakfast.');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Oh! Just what I wanted. A juicy treat. Are sure you wanna do this? Let's find out if you're man enough.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              'Good evening, Sir. (smile). Are you sure you can handle me? … Ready to find out? Please, have a seat. Tell me what you want me to do.',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              'Oh. Look. Not what I expected. A foreigner. Are you sure you can handle a full-blood Viking woman? (smile)',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.event === 1) {
        html(
          " Elin's massage techniques are almost too rough – even if they give you at least some relief as her fingers work deep into your tense muscles. <br>" +
            '<br><strong>Elin:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Oh. Your entire body feels like a hardon.');
          }
          text(' ');
          if (t.ran === 2) {
            text('Calm down. Relax. Just… Let go and give me command. This will be good for you.');
          }
          text(' ');
          if (t.ran === 3) {
            text('That’s it. Spread. Wider. MMh… Lots of tension in here.');
          }
          text(' ');
          if (t.ran === 4) {
            text("That's good. Head down. Just relax.");
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "I'm in command. You can scream as much as you want. Won't help. We're going through this together. It'll do you sooo good.",
            );
          }
          text(' ');
        });
        html(
          "<br><br> You've lost <strong>2 Health points</strong>!<br><br> You've gained <strong>" +
            '5 Stamina points</strong>! ',
        );
        s.stampoints += 5;
        text(' ');
        s.masterhealth -= 2;
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        html(
          ' You place yourself in a submissive position and allow Elin to take full command. <br><br>' +
            ' The following thirty minutes give you a ride of <em>unusual</em>' +
            " experiences. Miss Jonsson informs you that you're her personal sex slave before grabbing your head and forcing it down between her legs. With your lips pushed deep into her wet pussy, your mistress then commands you to satisfy her orally – not giving you a breather until after she's had at least a couple of orgasms.  <br>" +
            '<br>' +
            " Elin is unusually strong, with her muscular legs clinching you down hard over her bed. Even if there's no reason to make a serious attempt at freeing yourself, you believe that breaking loose from her grip would demand a strenuous effort. <br>" +
            '<br><strong>Elin:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("OOoh,,, Yes. That's it! MMmh… I'm coming! OOOW! LICK IT… HARDER!");
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "That's it. Good boy. Take your tongue deeper. And open wide. Breathe through your nose. Your mouth should be all inside my pussy.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "You like my pussy? Come on. Deeper. Stick your tongue out. That's it, boy. Good. We're not done yet. One more orgasm. You have to work really good now.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "That's it. Breathe through your nose and dig your mouth deeper into my pussy. Come on. MMmh… Yes. Good boy…",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "You're such a good boy. MMMh… Yes… Use more tongue. MORE TONGUE. You want me to fetch the whip!? Come on, boy. You can do this.",
            );
          }
          text(' ');
        });
        html(
          '<br><br>' +
            " After another ten minutes, Elin ends the session and climbs away from your head, leaving it completely soaked in pussy juice and sweat. In some odd way, you feel sexually satisfied, like you've had a dry orgasm. ",
        );
        addmins(36);
        text(' ');
        s.daycount += 6;
        text(' ');
        s.hascummed = true;
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        text(' ');
        if (s.elincum !== true) {
          html(' You command Elin to go down on her knees and satisfy you orally. <br><br><strong>Elin:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("Ooh… This is boring. We could do something more interesting. Well, you're paying…");
            }
            text(' ');
            if (t.ran === 2) {
              text("This is so… Vanilla. Are you sure? Okay. Let's do it. Let me milk this boy!");
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "MMh… Afraid of me? You want me down on me knees, looking up at you like an innocent girl? That turns you on? Sure. I can do it. I know how to suck a boy's dick.",
              );
            }
            text(' ');
            if (t.ran === 4) {
              text("So boring. Are you sure? Well, okay. Let's do this. Vanilla style.");
            }
            text(' ');
            if (t.ran === 5) {
              text("Mmmh… I'm gonna milk you really good, boy… OOw… Get that big thing out from your pants… Yes…");
            }
            text(' ');
          });
          html(
            '<br><br>' +
              " Elin gives you a relatively mediocre blowjob for the following 15 minutes. It's obvious that she'd probably prefer dominating you instead, but a paying customer always decides how the night should play out. <br>" +
              '<br>' +
              " Her teeth are scraping against your shaft a little too much and she's continuously over-clenching it as she tries her best to hurry your orgasm.  <br>" +
              '<br> Finally, you feel the first squirts of cum tunneling up your shaft! ',
          );
        } else {
          text(' ');
          s.hascummed = true;
          s.cumbuild = 0;
          html(
            " You grab Elin's head and dump a large load of jizm inside her mouth, filling it slowly as your dick pumps and throbs from the orgasm. <br>" +
              '<br>' +
              " Her tear-covered eyes don’t hide the fact that she's horribly repulsed by having to take a man's load like this. She swallows it all, however, and smiles up at you like a professional prostitute. <br>" +
              '<br><strong>Elin:</strong> ',
          );
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('MMm… Good boy.');
            }
            text(' ');
            if (t.ran === 2) {
              text("Wow… That took some time. Seems like we've enjoyed ourselves here.");
            }
            text(' ');
            if (t.ran === 3) {
              text("You're so big. I thought you'd almost choke me there for a minute.");
            }
            text(' ');
            if (t.ran === 4) {
              text("That felt good? I'm sure it did.");
            }
            text(' ');
            if (t.ran === 5) {
              text("Hah… Yeah. You're such a good boy. ");
              if (s.load >= 3) {
                text("I've never had a man with so much spunk before. Wow.");
              }
            }
            text(' ');
          });
          text(' ');
          addmins(30);
          text(' ');
          s.daycount += 5;
          text(' ');
          t.showcum = true;
          text(' ');
          delete s.elincum;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        html(
          " You decide to socialize with Elin Jonsson, asking her about everything from Watery Eyes, her dealings with Divine Juices and her background story. There's actually one anecdote that's pretty interesting: <br>" +
            '<br><strong>Elin:</strong> ',
        );
        el('em', {}, () => {
          text(' ');
          if (t.ran <= 2) {
            html(
              '…and my mother and father both lived there, in Scandi-town, or Swedetown as people call it. Its real name is "New Vetlanda", however, and that\'s still what the seniors of my home say when talking about that place. Wouldn’t say anything interesting happens there, though. The Aesir, calling themselves "the real Scandinavians" have moved out to Watery Eyes because of the trade business. They took a great deal of Scandi workers with them. <br>' +
                '<br>' +
                ' (Laughter) I actually hate those guys. They belong to an old cult that follows the "true" ways. They\'re not really a good representation of my people. ',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "…and my father, he was a real nerd, always talking and teaching about the history of The Scandinavian Union. He used to read out loud from an old history book to us kids. It was so boring… But at least I learned a thing or two. Did you know that the first foundation of the union was created when the Russian soldiers invaded a place called Gotland? It was right in the beginning of a great war on Earth. Many centuries ago. Also, did you know that what's in the magical tendstims was first discovered at a laboratory in the SCU? Scandis were first on the ball with everything!",
            );
          }
          text(' ');
          if (t.ran >= 4) {
            text(
              "I actually don’t like living here in Watery. It's just too much and too crowded… But the pay is good. You wouldn’t believe how many men there are out there fantasizing about becoming little girls, abused by a stronger person. I've served Spheremasters, politicians, mayors and Skyguard captains. They all come to me, craving to be abused. (Laughter) I guess men are getting bored after having a free supply of submissive, young women for so many centuries.",
            );
          }
          text(' ');
        });
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
      }
      text(' ');
      if (s.event === 44) {
        text(" You're standing in front of Elin Jonsson, one of the prostitutes at Divine Juices. ");
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.action3 === true) {
    html(
      ' <em><strong>' +
        ' You activate quests and other interesting information by successful socializing attempts with the locals at Divine Juices. </strong>' +
        '</em><br><br>',
    );
    el('center', {}, () => {
      html('<strong>CURRENT SOCIALIZING SCORE</strong><br>');
      el('div', { class: 'green' }, () => {
        show(s.disp_dv, '$disp_dv');
      });
      text(' points. ');
    });
    html('<br>');
    if (s.action7 !== true && s.action8 !== true && s.action9 !== true && s.action10 !== true) {
      el('div', { class: 'ulvendor' }, () => {
        html('<br><br>');
        el('div', { class: 'row' }, () => {
          el('div', { class: 'vendorleft' }, () => {
            if (s.disp_dv >= 30) {
              link('Strange-looking mercenary (30)', 'Juices', () => {
                s.action7 = true;
              });
              text(' ');
            } else {
              html('<p class="ulvendorown">Strange-looking mercenary (30)</p>');
            }
            html('<br>');
            if (s.disp_dv >= 150) {
              link('A breath from the past (150)', 'Juices', () => {
                s.action8 = true;
              });
              text(' ');
            } else {
              html('<p class="ulvendorown">A breath from the past (150)</p>');
            }
          });
          el('div', { class: 'vendorleft' }, () => {
            if (s.heardcyber !== true) {
              text(' ');
              if (s.disp_dv >= 300) {
                link('Cybernetic Freebooters (300)', 'Juices', () => {
                  s.action9 = true;
                });
                text(' ');
              } else {
                html('<p class="ulvendorown">Cybernetic Freebooters (300)</p>');
              }
              text(' ');
            } else {
              html('<p class="ulvendoriown">Cybernetic Freebooters (300)</p>');
            }
            html('<br>');
          });
        });
      });
    } else {
      text(' ');
      if (s.action7 === true) {
        html(
          ' You overheard something interesting while carousing with a middle-aged female during one of your sessions: <br>' +
            '<br>',
        );
        if (s.merce10 >= 1) {
          html(
            ' <strong>Local: </strong><em>' +
              "Ay should see what's landed away at the Warrior Hall here in Watery. A mercenary. Not the ordinary kind. He comes from the stars. It's one o' them Black Guard soldiers. Dunno what he's doin' there.</em>" +
              ' ',
          );
        } else {
          html(
            ' <strong>Local: </strong><em>' +
              "I heard that Blackie at the Warrior Hall got himself killed after some half-wit hired him. It's really sad. Maybe he was the last one?</em>" +
              ' ',
          );
        }
        text(' ');
        s.action7 = false;
        text(' ');
        s.action3 = false;
        text(' ');
      }
      text(' ');
      if (s.action8 === true) {
        html(
          ' You overheard an interesting rumor while talking to an old guy at the bar: <br><br><strong>' +
            'Local: </strong><em>' +
            "There's an abandoned warehouse down on Aisle Street here in Watery. It was opened by a pair of freebooters a couple o' days ago but it had one of them doors that needs a passy. Not even a 7.62 bullet can fire through that door. No Sir! Heard it was pre-severance even!</em>" +
            ' ',
        );
        if (s.wateryspec3 === undefined) {
          s.wateryspec3 = 1;
        }
        text(' ');
        s.action8 = false;
        text(' ');
        s.action3 = false;
        text(' ');
      }
      text(' ');
      if (s.action9 === true) {
        html(
          " There's an interesting rumor circulating that you took special notice of. Especially after you overheard one of the Juggernaut champions talking about it: <br>" +
            '<br><strong>Gambler: </strong><em>' +
            "Ya now that o' towerin' office building up on Main Street? Just a block away from her'? There's a couple o' freebooters down yonder that's are runnin' from the law. But there' is a plenty o' those. The real curious thing is what the mouses say they'sa here carryin'. They stole an interestin' book from a man up in Crow's End. I think'a he's called Janus Geller or somethin'. He pays long over a thousands dollars to anyone returnin' the book to him.  <br>" +
            '<br>' +
            " But ye better watch out. These'a freebooters are cyber punks. They carry those implants and coil weapons that aint’ worth meddlin' with. </em>" +
            ' ',
        );
        if (s.wateryspec4 === undefined) {
          s.wateryspec4 = 1;
          html('<br><br>');
          include('Journal');
          text(' ');
        }
        text(' ');
        s.action9 = false;
        text(' ');
        s.action3 = false;
        text(' ');
        s.heardcyber = true;
        text(' ');
      }
      text(' ');
      if (s.action10 === true) {
        html(' You <br><br><strong>Local: </strong><em>xx</em> ');
        s.action10 = false;
        text(' ');
        s.action3 = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
