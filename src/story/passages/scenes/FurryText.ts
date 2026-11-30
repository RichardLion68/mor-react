// Migrated from Twine passage "FurryText" (tags: nobr).
import { action, el, html, include, link, popup, random, s, show, t, text } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'FurryText', tags: ['nobr'] };

export default function p_FurryText() {
  s.descroll2 = random(1, 4);
  s.descroll3 = random(1, 4);
  t.raise = random(1, 10);
  if (s.action2 === true) {
    text(' ');
    if (s.event5 === false && s.event6 === false && s.event7 === false) {
      text(' ');
      s.descroll = random(1, 5);
      text(' ');
      if (s.furry_round === 1) {
        text(' ');
        if (s.descroll === 1) {
          html(
            ' It takes less than fifteen minutes before you find a couple of old friends that invite you to a round of beers. The temporary fellowship talks about past times, current politics, and recent adventures, but you fail to absorb new information or interesting rumors. <br>' +
              '<br>The drinking bout makes you really relaxed and social, however, which increases your <b>' +
              'Influence (+2)</b> by a small degree. ',
          );
          s.furry_cred += 2;
          text(' ');
          s.credit += 2;
          text(' ');
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            "You drink a couple of beers by yourself and delve into your own mind for a moment. You're occasionally pulled out from your seclusion to exchange some words with the barkeeper or one of the barmaids who serves you a new free beer.<br>" +
              '<br>' +
              ' Nothing special happens, however, and the first hours are just like any other normal day at the tavern. ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'The evening doesn’t start particularly calm – a fight breaks out between warring factions, resulting in blood-stained floors and a dozen expelled customers. ',
          );
          if (s.furryday === 2) {
            text(
              "The only real winners are the crawling teenagers that offers customers free blowjobs. They'll have a few less loads to swallow tonight…",
            );
          }
        }
        text(' ');
        if (s.descroll === 4) {
          html(
            'You fail to avoid an unpleasant scene with an old associate that doesn’t think highly of you. <br>' +
              '<br>' +
              'Luckily, you’re able to dodge a physical confrontation, but the alarm is not healthy for your <b>' +
              'Influence (-3)</b>, which suffers to a small degree. ',
          );
          s.credit -= 3;
          s.furry_cred -= 3;
        }
        text(' ');
        if (s.descroll === 5) {
          html(
            " You get a lot of attention from the barkeeper - who's either interested in selling you expensive drinks or just biding his time with a good conversation. He tells you stories about Redhaven, Ikaanos, and the tavern, which holds many secrets and thrilling myths. <br>" +
              '<br>',
          );
          if (s.descroll3 === 1) {
            text(
              ' The barkeeper goes into detail about when Furry seized the place in 2472 and how he\'s turned it into a very lucrative establishment competing with the legendary Melrose Bar for customers. Back then, Furry\'s Tavern was known as "Redhaven Ale House", run by the timid Jefferson family.',
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              " The barkeeper makes a detailed account of the establishment's first years almost a century ago. The tavern stands on the grounds of an old warehouse, and forgotten culverts below the main hall are rumored to hide valuable treasures and ghosts from runaway slaves.  ",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              "One famous story is about Furry's wife, who died in childbirth, and that he's been looking for a girl who resembles her for the last twenty-five years.",
            );
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(
              "There's a lot of gossip surrounding Furry's many slave-wives. He's married and divorced over fifteen slaves during the last twenty years. One reoccurring tale is about Iona Farley, who seduced and scammed Furry when she ran away with over 500,000 dollars and disappeared into thin air, even if eye-witnesses have spotted her in New Eden on a couple of occasions. ",
            );
          }
          text(' ');
        }
        text(' ');
        addmins(30);
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 15;
        text(' ');
        s.stampoints -= 1;
        text(' ');
        if (s.stampoints <= 0) {
          s.stampoints = 2;
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 2) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'It’s late, but that doesn’t stop you from having a great couple of hours with a good friend, that’s also a regular here at Furry’s tavern. ',
          );
          if (s.furryday === 5) {
            html(
              '<br><br>' +
                'Your comrade is very enticed – today is a special day, as the exotic Valerie Borsow wiggles her young body up on stage. He’s obviously enthralled by the slave girl’s exotic looks.',
            );
          }
          text(' ');
          s.furry_cred += 1;
          text(' ');
          s.credit += 1;
          text(' ');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'As night falls outside the tavern, you socialize with a distant relative that you’ve met a few times before. The white-haired man is quite difficult to converse with, but when he’s asked about something technical or scientific, he overwhelms you with a flurry of information, rhetorical questions, and other anecdotes.  ',
          );
          if (s.descroll2 === 4 && s.tech <= 99) {
            html(
              '<br><br>' +
                'Despite your growing intoxication, a small but valuable lesson is cemented in your memory.<br><br>' +
                'Your <b>Science skill (+1)</b> has increased!',
            );
            s.tech += 1;
          }
          text('  ');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            ' Now, when darkness has conquered all remaining light outside, the old tavern, with its dank timber walls, becomes even more gloomy and dubious. But there’s a joyful pulse of genuine interaction going on everywhere, as the noises of loud laughs and sounding glass fill the main hall like an orchestra of proud, honest decadence. ',
          );
          if (s.furryday === 3) {
            text(
              "Up on stage, Irish Jenny has abandoned her vague background chimes and turned into rock-chic that's blasting out old classics with an electric guitar, much to the crowd's delight. ",
            );
          }
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            ' When the evening turns into night, a DJ starts an analog vinyl with century-old electronic music that produces a pulse of dancing fervor throughout the great hall. You’re seated at some distance from the dancefloor but become enthralled by the writhing bodies that bounce up and down in front of the stage – luring everyone to join the ritual of 160bpm madness. ',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text(' ');
          if (s.descroll3 === 1) {
            text(
              'An adventurous woman, clad in a leather shirt and adorned in tribal tattoos, makes a move at you, obviously interested in a romantic session of some sort.',
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              'A blonde woman in her 30s, probably a self-sustaining worker or adventurer, starts talking with you at the bar, obviously interested in taking the night one step further.',
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              "A dark-haired lady in her 30s, wearing an expensive dress that tells of her high-born status, starts talking to you at the bar with a suggestive openness. There's no telling what she wants, but you suspect that her intentions are purely carnal.",
            );
          }
          text(' ');
          if (s.descroll3 === 4) {
            html(
              'A blonde woman in her late 20s approaches you at the bar. <br><br>' +
                "She's a chiseled and beautiful female but scarred by a life of violence and misfortune. Some wild animal has left two deep gorges over the woman's left cheek, and her equipment tells you that she's ready to defend herself with blazing guns and sharp knives if the situation demands it.  <br>" +
                "<br> You know that you've run into her before.  ",
            );
          }
          text(' ');
        }
        text(' ');
        addmins(30);
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 15;
        text(' ');
        s.stampoints -= 1;
        text(' ');
        if (s.stampoints <= 0) {
          s.stampoints = 2;
        }
        text(' ');
        if (s.furryday === 2 && s.descroll2 !== 4) {
          html('<br><br>');
          if (s.descroll === 1) {
            text(
              ' Suddenly, a tired teenage girl, her face covered in semen, crawls underneath your table and starts working your cock with an overexerted tongue. You get very little satisfaction from the girl’s sloppy, mechanical blows, but it’s a pleasant distraction. ',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              ' Like an angel diving down from the heavens, you’re suddenly blessed by a young woman’s mouth between your legs as one of the slaves moves over to your table and gives you a "blowjob on the house." You fail to cum, but get to experience ten lovely minutes before she has to move on to her next customer.',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              ' On one occasion during the night, a tired and groaning slave girl crawls over to where you’re sitting and starts working your cock with her lips. You gain very little satisfaction, other than the not-so-bad feeling of a young teen’s breath against your hard-on. She moves along after five minutes, and you fail to deliver an ejaculation. ',
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              " On one occasion during the night, a skilled slave girl moves underneath your table and starts working your cock with professional devotion. You get to enjoy five ecstatic minutes inside the girl's mouth before it's over and you splatter her tongue with ",
            );
            if (s.cum >= 3) {
              text('a massive slush of');
            }
            text(' semen. She swallows it all with just a faint shiver before moving on to the next table. ');
            s.hascummed = true;
            s.cumbuild = 0;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 3) {
        text(' ');
        if (s.descroll === 1) {
          html(
            ' Suddenly, a violent fight breaks out after a group of freebooters assault one of the maids that rejected their sexual invitations. It’s over in a couple of seconds as the well-trained guards of Furry’s are known to take no shit from anyone. <br>' +
              '<br>' +
              "Fights like these are common, and the late-night murmur continues right after the last freebooter is dispersed, just like it never happened. Trails of blood still cover the floor, but they'll eventually fade into the growing palette of reddish hue that’s permanently stuck on the wooden boards. ",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "You manage to involve yourself in drowsy conversation with a rather interesting group of people that you haven’t met before. It's fun, interesting, and adds a fresh vibe to your social life. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            ' You enjoy the drowsy, late-night hours that gradually transform the earlier energetic pulse into a more restrained and subtle atmosphere. However, guests are still raising drinks, and naked girls continue to display their exhausted bodies to the crowd – although with much less intensiveness than before. ',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            ' As the night continues, you’re swept into a crowd of rather influential locals and get to enjoy their hospitality and generosity as they offer drinks, girls, and exciting stories. ',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text(
            " After a couple of brief encounters with some old associates, a well-known drug dealer, that's also a friend of yours, invites you to a secluded booth where he offers you a chance to socialize under the intoxication of narcotics.",
          );
        }
        text(' ');
        addmins(30);
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 15;
        text(' ');
        s.stampoints -= 1;
        text(' ');
        if (s.stampoints <= 0) {
          s.stampoints = 2;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.event5 === true) {
      text(' ');
      if (s.play === 1) {
        text(' ');
        s.descroll4 = random(2, 5);
        text(' ');
        s.descroll2 = random(1, 4);
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'After another hour has passed by you decide to try your luck at the dart range, situated on the opposite side of the main stage.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('The competitive nature inside you decides to make a go at the dart range.');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'After another hour has passed, you’re able to dive into a game of darts, down at the range on the opposite side of the main stage',
          );
          if (s.furryday === 5) {
            text(
              ', where the lovely Valerie is just about to spread her buttocks in a very degrading dance number that you know will be a tough distraction to avoid',
            );
          }
          text('.');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            "You decide to compete in a game of darts and have no trouble finding a few associates that's willing to join.",
          );
        }
        html('<br><br><b>My stake:</b> $3<br><b>Contestants:</b> ');
        show(s.descroll4, '$descroll4');
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.play === -1 && s.event5 === true) {
      text(' ');
      s.skillroll = random(1, 100);
      text(' ');
      s.chance = s.masterdex;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.masterint >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.masterint >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.ranged >= 60) {
        s.chance += 5;
      }
      text(' ');
      if (s.drunk >= 8) {
        s.chance -= 10;
      }
      text(' ');
      if (s.skillroll <= 4) {
        s.chance += 35;
      }
      text(' ');
      if (s.descroll4 >= 2) {
        s.chance -= 10;
      }
      text(' ');
      if (s.descroll4 >= 3) {
        s.chance -= 6;
      }
      text(' ');
      if (s.descroll4 >= 4) {
        s.chance -= 5;
      }
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            "After a tight couple of bouts, you manage to hit the bull’s eye with your last dart during the final round. You've won the game! ",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'To the sound of loud music and a cheering crowd, you and the remaining contestant fight it out over a really close game. After a botched attempt from your opponent, you easily win the last round and are declared the winner! ',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            " Your opponents don’t stand a chance. After only two rounds, it's apparent that you have an incredible winning streak, and the final 15 minutes is just a tedious blowout before you can haul in the prize money. ",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'After a tight match, cheered on by several bystanders, you’re declared the winner by only a couple of points! Congratulations! ',
          );
        }
        html('<br><br>');
        t.showcash = s.descroll4 * 3;
        el('strong', {}, () => {
          show(t.showcash, '_showcash');
          text(' dollars added to inventory!');
        });
        text(' ');
        s.cash += s.descroll4 * 3;
        text(' ');
        s.furry_cash += s.descroll4 * 3;
        text(' ');
        s.missiontake = true;
        text(' ');
        if (t.raise >= 7 && s.masterdex <= 69) {
          html('<br><br> Your <strong>DEXTERITY (+1)</strong> has also increased! ');
          s.masterdex += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'After a couple of bad mistakes, you find yourself on the bottom of the scoreboard. You manage to shorten the distance somewhat but is not even close to the top during the last rounds that play out before a cheering crowd. ',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          if (s.furryday === 2) {
            text(
              'You become distracted after one of the house slaves, a crawling, submissive teenage girl, starts to tug at your groin in an effort to pull your pants off.',
            );
          } else {
            text(
              'You’re terribly distracted by tonight’s entertainment and have to constantly place your swelling cock in a less obstructive posture.',
            );
          }
          text(
            ' This factor contributes to your failure and you have to accept the loss of three hard earned dollars.',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'You make a terrible mistake and find yourself loosing most of your gain in the early start. This contributes to your loss – even though it was a close one!',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'You’re one of the finalists, even leading the scoreboard for a few rounds. One man is better than you, however, and you find yourself in second place after the game has finished. ',
          );
        }
        text(' ');
        if (t.raise >= 8 && s.masterdex <= 69) {
          html('<br><br> Your <strong>DEXTERITY (+1)</strong> has increased, however! ');
          s.masterdex += 1;
          text(' ');
        }
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
        s.cash -= 3;
        text(' ');
        s.furry_cash -= 3;
        text(' ');
      }
      text(' ');
      s.event5 = false;
      text(' ');
      s.play = 0;
      text(' ');
    }
    text(' ');
    if (s.event6 === true && s.play === 1) {
      text(' ');
      s.descroll4 = random(2, 5);
      text(' ');
      if (s.credit >= 300) {
        s.descroll4 += 1;
      }
      text(' ');
      if (s.credit >= 600) {
        s.descroll4 += 1;
      }
      text(' ');
      if (s.gambling >= 60) {
        s.descroll4 += 1;
      }
      text(' ');
      if (s.gambling >= 90) {
        s.descroll4 += 1;
      }
      text(' ');
      if (s.descroll2 === 1) {
        text('You invite yourself to a game of cards with some old acquaintances at a secluded table.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'You ask around among some distant acquaintances and succeed in gathering a small group for a private card game in a booth far away from the main stage.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text('You have no trouble finding a few guys interested in trying their luck at a card game.');
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'After asking around for an upcoming bout of cards, an old friend of yours invite you to a game that’s about to start in one of the secluded booths.',
        );
      }
      html('<br><br><b>My stake:</b> $20<br><b>Contestants:</b> ');
      show(s.descroll4, '$descroll4');
      text(' ');
    }
    text(' ');
    if (s.play === -1 && s.event6 === true) {
      text(' ');
      s.skillroll = random(1, 100);
      text(' ');
      s.chance = s.gambling;
      text(' ');
      if (s.masterint >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.masterint >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.manipulate >= 60) {
        s.chance += 5;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.skillroll <= 1) {
        s.chance += 35;
      }
      text(' ');
      if (s.skillroll <= 5) {
        s.chance += 35;
      }
      text(' ');
      if (s.skillroll >= 80) {
        s.chance -= 35;
      }
      text(' ');
      if (s.skillroll >= 97) {
        s.chance -= 35;
      }
      text(' ');
      if (s.descroll4 >= 2) {
        s.chance -= 10;
      }
      text(' ');
      if (s.descroll4 >= 3) {
        s.chance -= 10;
      }
      text(' ');
      if (s.descroll4 >= 4) {
        s.chance -= 15;
      }
      text(' ');
      if (s.descroll4 >= 6) {
        s.chance -= 10;
      }
      text(' ');
      if (s.descroll4 >= 7) {
        s.chance -= 12;
      }
      text(' ');
      if (s.descroll4 >= 8) {
        s.chance -= 15;
      }
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'You and the other players envelop yourselves in tobacco smoke and have a really nice session of poker. It’s a close and exciting match where you muster all your mathematical and social skills as you’re tossed between eagerness and despair. It pays off! You win the entire game! ',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          if (s.furryday === 2) {
            text('With naked, warm-mouthed teenagers under your table');
            s.hascummed = true;
            s.cumbuild = 0;
          }
          if (s.furryday === 4) {
            text('With a caged, young girl right next to your table');
          }
          if (s.furryday !== 4 && s.furryday !== 2) {
            text('With naked entertainment wriggling deliciously on the distant stage');
          }
          html(
            ', you and a couple of other players enjoy a nice game of poker in a cloud of tobacco smoke and warm laughs. <br>' +
              '<br>' +
              'You’re blessed with several good hands at the early start, creating a daunting aura that makes the other contestants uneasy. Using this advantage, together with a great deal of luck, you manage to take the last pot of tokens and can add a great sum of money to your account! Congratulations!',
          );
          s.credit += 1;
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('Life couldn’t be better! ');
          if (s.furryday === 2) {
            text(
              'You’ve just emptied a slimy load of cum in a teenage mouth underneath your table and feel her shivering tongue licking up the remaining trails of semen that she didn’t have the stomach to gulp down.',
            );
            s.hascummed = true;
            s.cumbuild = 0;
          }
          if (s.furryday === 4) {
            text(
              'A submissive, teenage-slut, trapped in a small metal cage right next to your table, has been totally at your mercy during the last hour.',
            );
          }
          if (s.furryday !== 4 && s.furryday !== 2) {
            text(
              'Naked, young bodies are dancing with mesmerizing suggestiveness on the stage, building up a pleasurable atmosphere of eroticism around you.',
            );
          }
          text(' In addition to all this, you’re also blessed with victory as your card game concludes. What a night!');
          s.credit += 1;
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'Your focus is unyielding during the entire session, despite several attempts from your opponents to snoop at your hand. This pays off, and you’re rewarded with most tokens after the game concludes. Congratulations!',
          );
        }
        html('<br><br>');
        t.cashi = s.descroll4 * 20;
        el('strong', {}, () => {
          show(t.cashi, '_cashi');
          text(' dollars added to inventory!');
        });
        text(' ');
        s.missiontake = true;
        text(' ');
        s.cash += s.descroll4 * 20;
        text(' ');
        s.furry_cash += s.descroll4 * 20;
        text(' ');
        if (s.skillroll <= 10 && s.gambling <= 119) {
          html("<br><br> You've increased your <strong>Gambling skill (+1)</strong>! ");
          s.gambling += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'You’re out of luck – every new hand you receive is worse than the last - making you more and more uneasy and distraught. As you’re dealt another hand of bad cards during the last round, you instantly fold and accept defeat. ',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'You win the first game, but fail to deliver a good hand during the other consecutive rounds. You’re dealt an awful set of cards in the last bout and have to fold as the stakes become too steep. ',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          if (s.furryday === 4) {
            text('Right next to your table, a caged young girl moans suggestively and disturbs your concentration');
          } else {
            text('The loud music and constant shouts around you disturb your concentration');
          }
          text(
            ', which contributes to your downfall and ultimate defeat. A better man takes the prize money and you’re left with only a consolation beer. ',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'Your play is mediocre at best and you never manage to hold any serious numbers of tokens. When the game concludes, you’re closer to the bottom than the top, and have failed to impress anyone with your poor performance. ',
          );
        }
        text(' ');
        s.cash -= 20;
        text(' ');
        s.furry_cash -= 20;
        text(' ');
        if (s.skillroll <= 10) {
          html('<br><br> To lose is to learn. Your <strong>Gambling skill (+1)</strong>! ');
          s.gambling += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.event6 = false;
      text(' ');
      s.play = 0;
      text(' ');
    }
    text(' ');
    if (s.event7 === true) {
      text(' ');
      s.descroll2 = random(1, 4);
      text(' ');
      s.skillroll = random(1, 100);
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.credit >= 20) {
        s.chance += 10;
      }
      text(' ');
      if (s.manipulate >= 60) {
        s.chance += 10;
      }
      text(' ');
    }
    text(' ');
    if (s.event7 === true && s.event7c === false) {
      text(' ');
      if (s.furry_round === 1 && s.descroll === 1) {
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          if (s.furryday === 3) {
            text('Enthralled by Irish Jenny’s sweet singing voice,');
          } else {
            text('Intoxicated by great music and free beer,');
          }
          html(
            ' your company progresses even further into a genuine bonding – you increase your friendship status with several locals and are seen as a person with better contacts than before. This raises your <b>' +
              'Influence (+10)</b> by a considerable amount. ',
          );
          s.credit += 10;
          text(' ');
          s.furry_cred += 10;
          text('  ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(
            ' You fail to affect your friends. Uncertainty, intoxication, and constant distraction by all the naked bodies around the hall become too much and you’re quickly demoted to that silent person at the end of the table that nobody pays much attention to. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 1 && s.descroll === 2) {
        text(' ');
        if (s.chance >= 1) {
          text(' Your solitude eventually becomes too much, and you try to socialize some more with the barkeeper.  ');
          if (s.eli_disp <= 9 || s.npc.av15.state === 1 || s.npc.av15.state <= -2) {
            html(
              '<br><br>' +
                'You succeed in gaining his attention and talk about things in general, business, new girls and troubles in the neighborhood. The conversation raises your <b>' +
                'Influence (+3)</b> by a small degree.',
            );
          }
          text(' ');
          s.credit += 3;
          s.furry_cred += 3;
          text(' ');
          if (s.eli_disp >= 10 && s.npc.av15.state === -1) {
            html(
              '<br><br>' +
                ' Your interest in Eliana has not gone unnoticed and you actually manage to wring some information about the girl from the talkative bartender. <br>' +
                '<br>',
            );
            if (s.descroll2 === 1) {
              html(
                '<b>Barkeeper:</b> <em>' +
                  'Hehe, yeah, that little girl sure knows how to take it in the ass. And she really loves it too, trust me!</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 2) {
              html(
                '<b>Barkeeper:</b> <em>' +
                  'I know Furry sends her away to Crystal Hills once a month… She participates in an orgy of some sort and is very liked by certain customers. </em>',
              );
            }
            text(' ');
            if (s.descroll2 === 3) {
              html(
                '<b>Barkeeper:</b> <em>' +
                  '(Laughter) Yeah, Eliana… Wow… Such a small little girl, with such a huge appetite for cock. She’s holding the current tavern record for the longest blowjob. I think it’s close to four hours. Now that’s something!</em>',
              );
            }
            text(' ');
            if (s.descroll2 === 4) {
              html(
                '<b>Barkeeper:</b> <em>' +
                  'Yeah, that sweet, little slut… Such big dreams… I think she’s fooling old Furry with her cute smile and puppy eyes, if I’m allowed to speak honestly. If that girl gets an opportunity, I think she’d run away and just disappear into the wilderness. Be gone for good!</em>',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(
            " You try to gain the barkeeper's attention, but your mumbling words are either too low, too drunk, or just too uninteresting for the busy man to take notice of. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 1 && s.descroll === 3) {
        text(' ');
        if (s.chance >= 1) {
          html(
            ' You successfully avoid getting entangled with the brawl – in fact, you’re actually appreciated by the barkeeper and other attendants as you scold the troublemakers and make jokes about the incident that creates warm, cheerful laughs throughout the hall.<br>' +
              '<br>Your <b>Influence (+1)</b> has increased by a small amount.  ',
          );
          s.credit += 1;
          text(' ');
          s.furry_cred += 1;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(
            ' The awkward tension after the brawl infuses you with uncertainty and you make no successful gains in your reputation when you try to use the incident as a subject of talk. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 1 && s.descroll === 4) {
        text(' ');
        if (s.chance >= 1) {
          html(
            ' You succeed in counteracting the results of earlier unpleasant scenes, thus ignoring the <strong>' +
              'Influence</strong> loss you suffered from this.',
          );
          s.credit += 1;
          s.furry_cred += 1;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          html(
            ' Due to a combination of uncertainty and drunken stupor, you manage to worsen the effects of your earlier confrontation by acting rude and foolish. Your <b>' +
              'Influence (-2)</b> suffers even more!',
          );
          s.credit -= 2;
          s.furry_cred -= 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 1 && s.descroll === 5) {
        text(' ');
        if (s.chance >= 1) {
          html(
            " You're a perfect conversationalist that adds to the barkeeper's stories with your own anecdotes about Ikaanos and the surrounding neighborhood. The two of you undergo a bonding of fellowship that increases your <b>" +
              'Influence (+3)</b> by a small degree! ',
          );
          s.credit += 3;
          s.furry_cred += 3;
          text(' ');
        } else {
          text(
            " You're just a listener and don't add anything interesting to the illustrious barkeeper's stories. He loses interest after an hour and moves on to serve other customers with beer and enthralling anecdotes. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 2 && s.descroll === 1 && s.quest_valerie === 0 && s.furryday === 5) {
        html(
          ' You try to socialize with your mesmerized friend and ask him about Valerie Borsow. What he tells you is quite interesting: <br>' +
            '<div class="tex10px"><br></div><em>' +
            'Little Valerie with her sweet ass. Think about it, having those buttocks smack against your hips as you fuck the shit out of her all night. <br>' +
            '<div class="tex10px"><br></div>' +
            " But I’ve heard there's something special about her. Something not related to her body. It's about her past. Worth its weight in gold. An old inheritance of some sort. Old man Randall at Dockgrave told me about it.</em>" +
            '<br><div class="tex10px"><br></div>',
        );
        t.questname = "The Borsow gal'";
        include('QuestStart');
        text(' ');
        s.quest_valerie = 1;
        text(' ');
        t.block = true;
        text(' ');
        t.nofollower = true;
        text('  ');
      }
      text(' ');
      if (s.furry_round === 2 && s.descroll === 1 && s.furryday !== 5) {
        html(
          ' Your friend becomes more and more intoxicated for every free beer he’s served by the barmaids. It’s obvious that he’s numbing a longing for someone or something, but he doesn’t want to discuss it with you. <br>' +
            '<br>' +
            ' As he’s falling into a drunken stupor, you realize you’ll get nothing more out of him – neither information or good company. ',
        );
      }
      text(' ');
      if (s.furry_round === 2 && s.descroll === 1 && t.block !== true && s.furryday === 5) {
        text(' ');
        if (s.quest_valerie === 1) {
          html(
            " You're further enthralled by your friend's stories about Valerie Borsow: <br><br><em>" +
              "(Drunken slurs) Oh, yeah, the \"worth her weight in gold\" thing I mentioned. Too bad she's a skinny piece of ass (laughter)! What Furry's askin' for her is probably not even worth it. Anyway, they said… (coughs) My co… It's her tattoos. It's some form of… some form of map… that leads to valuables. Valerie's values-bels (laughter). But I dunno… i… it…</em>" +
              '<br><br>' +
              ' Your friend, unable to keep himself awake, sinks into unconsciousness and falls headfirst over the table. <br>' +
              '<div class="tex7px"><br></div><center><strong>JOURNAL UPDATED!</strong></center>',
          );
          s.missiontake = true;
          t.nofollower = true;
          s.quest_valerie = 2;
        } else {
          html(
            ' Your friend becomes more and more intoxicated for every free beer he’s served by the barmaids. It’s obvious that he’s numbing a longing for someone or something, but he doesn’t want to discuss it with you. <br>' +
              '<br>' +
              ' As he’s falling into a drunken stupor, you realize you’ll get nothing more out of him – neither information or good company. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 2 && s.descroll === 2) {
        text(' ');
        if (s.chance >= 1) {
          html(
            " You decide to expand your conversation and talk about everything from philosophy, computers, and the days of old – even discussing Earth's history and what happened to the Celassi Quantum Gate that shut you off from your homeworld.  <br>" +
              '<br>',
          );
          if (s.tech >= 60 && s.aca >= 60 && s.mastercharm <= 89 && s.weatherroll <= 4) {
            html('Your <b>CHARISMA (+1)</b> has increased! ');
            s.mastercharm += 1;
          }
          text(' ');
          if (s.aca <= 59) {
            html('Your <strong>Academic skill (+1)</strong> has increased!');
            s.aca += 1;
          }
          text(' ');
          if (s.tech <= 59) {
            html('Your <strong>Science skill (+1)</strong> has increased!');
            s.tech += 1;
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(
            ' You fail to involve yourself in your friend’s conversations and it becomes clear that you don’t share the same kind of energy tonight. After noticing your lack of interest, he decides to call it a night and return home. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 2 && s.descroll === 3) {
        text(' ');
        if (s.chance >= 1) {
          html(
            ' You’re pulled away by a special appreciation for the surrounding squalor and dilapidation. It is indeed genuine, and you meet a lot of honest people that leave you with an impression after having talked openly about their background and current problems. <br>' +
              '<br> You make a few new acquaintances, which rises your <b>Influence (+1)</b> by a small degree. ',
          );
          s.credit += 1;
          s.furry_cred += 1;
          text('  ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(
            ' The squalor and dilapidation become a bit too much – you’re disgusted as your eyes wander over rotten teeth, openly exhibited by laughing dregs as they abuse young slaves both anally and orally over at private tables. The sagging ceiling looks damp from the moist air and infuses you with a claustrophobic fear. You’ve become turned-off by your surroundings, and every attempt at socializing just makes the feeling worse.  ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 2 && s.descroll === 4) {
        text(' You move yourself over to the dance floor right in front of the main stage');
        if (s.furryday === 5) {
          text(', where the beautiful Valerie Borsow shakes her naked ass like she’s almost possessed,');
        }
        text(
          ' and let the heavy music sound right through your chest as you wring your body for hours in unison with the mesmerizing music. ',
        );
        s.stampoints -= 2;
        text(' ');
        if (s.descroll2 === 1) {
          text(' ');
          if (s.masterdex <= 79 && s.mctraitmountain !== 100) {
            html(
              '<br><br>' +
                " However, you've made an exhibition of extreme plasticity as the beat has ravaged the hall with its ferocity, which increases your <b>" +
                'DEXTERITY</b> by one point!',
            );
            s.masterdex += 1;
          }
          text(' ');
          if (t.stop !== true && s.mastercharm <= 99 && s.weatherroll >= 5) {
            html(
              '<br><br> Interacting with all the other participants has increased your <strong>' +
                'CHARISMA (+1)</strong>!',
            );
            s.mastercharm += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 2 && s.descroll === 5) {
        text(' ');
        if (s.chance >= 1) {
          html(
            ' You succeed in enticing the woman further with your good manners and funny but confident way of acting around her. <br>' +
              '<br>' +
              ' Your courting ends inside an unoccupied booth, where the two of you indulge in a sweaty, violent act of lovemaking.<br>' +
              '<br> After filling her pussy with ',
          );
          if (s.load >= 2) {
            text('a massive');
          } else {
            text('a big');
          }
          text(' load of cum, you move back to the bar, feeling satisfied and emptied - in a good way. ');
          s.hascummed = true;
          s.cumbuild = 0;
          text(' ');
        } else {
          text(" It's either your intoxication, ");
          if (s.masterage >= 40) {
            text('old age');
          } else {
            text('inexperience');
          }
          text(
            ', or something you said, but the woman quickly loses interest as you try to return her sexual advances, and she hurries to another part of the tavern. Awkward. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 3 && s.descroll === 1) {
        text(' ');
        if (s.chance >= 1) {
          html(
            ' As the hours pass by, you successfully indulge yourself in a number of great conversations and are introduced to a couple of new contacts. This raises your <b>' +
              'Influence (+2)</b> by a small degree.',
          );
          s.furry_cred += 2;
          s.credit += 2;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          html(
            ' As you converse and socialize with a number of different people, you manage to make more bad impressions than good ones – brought on by a combination of misunderstandings and drunken stupor. <br>' +
              '<br>Unfortunately, this lowers your <b>Influence (-1)</b> by a small degree.',
          );
          s.furry_cred -= 1;
          s.credit += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 3 && s.descroll === 2) {
        text(' ');
        if (s.chance >= 1) {
          html(
            ' They tell you stories about interesting places and adventures that really enthrall the listener, and you’re left with a feeling of pleasant satisfaction and appreciation for the strange world around you.<br>' +
              '<br>',
          );
          if (s.aca <= 79) {
            html('Your <b>Academic skill</b> has increased!');
            s.aca += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          if (s.descroll2 <= 2) {
            text(
              ' After presentations, some polite jokes, and general questions, the mood goes from cheerful to dull due to lack of chemistry and varied stages of intoxication. Another ten minutes pass before the party split up and head separate ways. ',
            );
          }
          text(' ');
          if (s.descroll2 >= 3 && s.cash >= 50) {
            text(
              " After your new-found company of friends disappears mysteriously by making awkward excuses and heading separate ways, it takes another half-hour before you notice that they've robbed you! You’re missing some cash (-20$)! ",
            );
            s.cash -= 20;
            s.furry_cash -= 20;
          }
          text(' ');
          if (s.descroll2 >= 3 && s.cash <= 49) {
            text(
              ' After an hour of conversation, the party splits up and leaves you with a feeling of uneasiness. It was a strange clientele with some twisted ideas and suggestions that you politely but firmly declined. ',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 3 && s.descroll === 3) {
        text(' ');
        if (s.chance >= 1) {
          html(
            ' You mingle with the barkeeper, the barmaids, and other locals as they move through your proximity, which builds up a cheerful aura around you. Many people show their appreciation, which increases your <b>' +
              'Influence (+3)</b> by a small degree.',
          );
          s.furry_cred += 3;
          s.credit += 3;
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(
            ' You never muster enough energy to involve yourself with new people at this late hour and fail to get anyone’s attention – except a few professional smiles thrown at you from a barmaid.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 3 && s.descroll === 4) {
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          if (s.credit >= 20) {
            s.descroll2 -= 1;
          }
          text(' ');
          if (s.descroll2 <= 2) {
            text(
              'You fail to impress the exalted clientele, but avoid doing something awkward or saying something stupid that would put a lasting negative effect on your standing in the neighborhood. ',
            );
          }
          text(' ');
          if (s.descroll2 === 3 || s.descroll2 === 4) {
            text(
              'The clientele is not impressed by your social skills and it becomes obvious that you don’t share the same chemistry as your other counterparts. ',
            );
            s.credit -= 1;
            text(' ');
            s.furry_cred -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          if (s.descroll2 === 1 || s.descroll2 === 2) {
            html(
              'You become the center of everyone’s attention, telling interesting stories, making perfectly placed jokes, but still letting people feel involved – in your attempt to gain as much likeability and <strong>' +
                'Influence (+5)</strong> as possible. ',
            );
            s.credit += 5;
            s.furry_cred += 5;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3 || s.descroll2 === 4) {
            html(
              "You succeed in creating an aura of attentiveness about yourself and gain a lot of appreciation. With great skill, you deflect or transform everything that's thrown at you – harsh jokes, prying questions, and other social confrontations. <br>" +
                '<br> The passing hours increase your <strong>Influence (+3)</strong> by a small degree.',
            );
            s.credit += 3;
            s.furry_cred += 3;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.furry_round === 3 && s.descroll === 5) {
        text(' ');
        if (s.willpower >= 50) {
          s.chance += 15;
        }
        text(' ');
        if (s.chance >= 1) {
          html(' You decide to enter the booth, where you spend a couple of hours in a hazy fog of escapism.<br><br>');
          if (s.descroll3 === 1) {
            text('As the alkaloids of the shuddur plant move through your veins,');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('After pulling at a fat opium pipe,');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('As the secrets of the mimosa hostilis move through your blood-brain barrier,');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text("After snorting the white, iridescent powder of the rifle fish's glands,");
          }
          html(
            '  the world outside turns irrelevant, and you travel through an inner universe of opulence that leaves a lasting mark of gratification. <br>' +
              '<br> Your <b>Influence (+1)</b> has increased by a small degree!',
          );
          s.credit += 1;
          s.furry_cred += 1;
          text(' ');
        } else {
          html(
            ' You decide to enter the booth, where your friend offers you a pipe stuffed with an unknown substance. <br>' +
              '<br>' +
              " Either your mindset is wrong, or the shit he's smoking is too powerful, but you fail to appreciate his gift, which leaves a lasting mark of mental degradation instead of the relief you hoped it would provide. <br>" +
              '<br>',
          );
          if (s.descroll3 >= 3) {
            html(' Your <b>WILLPOWER</b> has permanently decreased by one! ');
            s.masterwill -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.followers >= 1 && t.nofollower === undefined) {
        html('<br><br>');
        if (s.furry_round === 1) {
          text(' You also spend some time hanging out with ');
          if (s.followers >= 2) {
            text('your followers');
          } else {
            text('your follower');
          }
          text('. ');
        }
        text(' ');
        if (s.furry_round === 2) {
          text(' You also get enough time to interact with your ');
          if (s.followers >= 2) {
            text("followers, who've placed themselves at a table near the bar counter.");
          } else {
            text("follower who's trying to mingle with the other guests at Furry's.");
          }
          text(' ');
        }
        text(' ');
        if (s.furry_round === 3) {
          text(' You and your ');
          if (s.followers >= 2) {
            text('followers');
          } else {
            text('follower');
          }
          text(' decide to have one last drink before thinking about heading back home. ');
        }
        text(' ');
      }
      text(' ');
      s.event7 = false;
      text(' ');
    }
    text(' ');
    if (s.event7 === true && s.event7c === true) {
      text(' ');
      s.descroll2 = random(1, 5);
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            " The game's participants put losses aside and enjoy a nice bout of drinks and beers with each other. You become a centerpiece as you tell a couple of funny jokes and make cheerful comments about the tavern. ",
          );
          if (s.furryday === 1) {
            html(
              '<br><br>' +
                'Your company is currently seated very close to the main stage, where the two sisters continue their exotic dance for the cheering crowd.',
            );
          }
          if (s.furryday === 3) {
            html(
              '<br><br>You’re currently seated very close to the main stage and enjoy the great voice of <em>' +
                'Irish Jenny</em> – although her thin waist pulls almost as much attention as her song.',
            );
          }
          s.credit += 4;
          s.furry_cred += 4;
          html(
            '<br><br>A couple of fantastic hours pass by, and your social skills have earned you some <b>' +
              'Influence (+4)</b>!',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          html(
            ' After the game has concluded, you indulge yourself with some old acquaintances and gain a lot of attention when your great charm raises their spirits. <br>' +
              '<br>The positive vibe has earned you some <b>Influence (+2)!</b>',
          );
          s.credit += 2;
          s.furry_cred += 2;
        }
        text(' ');
        if (s.descroll2 === 3) {
          html(
            " Right after your game is over, you stumble upon a group of Redhaven's old folks who tell interesting stories about past times and have an excellent know-who about the city and its surroundings. It's wise to listen to the elderly, and they appreciate your genuine show of interest, causing a small increase to your <b>" +
              'Influence (+2)</b>.',
          );
          s.credit += 2;
          s.furry_cred += 2;
        }
        text(' ');
        if (s.descroll2 === 4) {
          html(
            'Half an hour passes before you’re joined by some old associates that you’ve teamed up with during missions in the past. You spend some time talking and laughing about old times. <br>' +
              '<br>' +
              'The following two hours make you feel invigorated and refreshed, causing a boost in Stamina points (+2)! ',
          );
          s.stampoints += 2;
        }
        text(' ');
        if (s.descroll2 === 5) {
          text(
            'You have a great couple of hours talking, laughing, and enjoying the entertainment together with your earlier competitors. ',
          );
          if (s.furryday === 4) {
            text(
              " You spend at least thirty minutes chatting around one of the caged slaves, who pulls at you with a submissive, sexual hunger that's immediately answered by your companions, who dump several loads on her before moving back to the bar for another round of beer.",
            );
          }
          if (s.furryday === 5) {
            text(
              'The beautiful Valerie Borsow continues her exotic dance up on the main stage and your company is occasionally mesmerized by her drowsy, hypnotic movements.',
            );
          }
          s.credit += 1;
          s.furry_cred += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'You’ve spent a lot of energy on your recent competition and fail to get your groove going after that. For the next hours, you exchange only a few unnoticed words with the barkeeper.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'Your mind feels drowsy from the game, and you fail to accomplish anything that leaves an impression or positive affection. You involve yourself in a few talks here and there but gain no new information or overhear anything important.',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          html(
            "You make a brave move at a free woman that’s enjoying a drink together with a larger group. Your angle of attack is a bit too bold and you treat her too dominantly, almost forgetting that she’s not a slave. This generates some non-violent disturbance that's more laughed at than scolded, but you’ve made a fool out of yourself, causing a drop in your <b>" +
              'Influence (-3)</b>.',
          );
          s.credit -= 3;
          s.furry_cred -= 3;
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'You just can’t get it right – while talking to an acquaintance, you sound dull and stupid, failing completely to make any lasting impression or gain any positive attention. ',
          );
          if (s.furryday === 1) {
            text(
              'Instead, you decide to indulge your eyes in the wringing, erotic dance up on the main stage, where the two sisters do their naked, lesbian show for everyone’s enjoyment.',
            );
          }
          if (s.furryday === 3) {
            text(
              'Instead, you let your eyes rest on the beautiful singer up on the main stage. Jenny’s performance is dreamy and satisfying, as you bathe in the drowsy calmness produced by her songs.',
            );
          }
          text(' ');
          if (s.furryday === 4) {
            text(
              'Instead, you let your mind focus on a dancing teenage slave that’s trapped in a small cage not far from where you’re sitting. Her thin body and big breasts make an energetic show that entice you back into a state of vigorousness.',
            );
          }
          if (s.furryday === 5) {
            text(
              'Instead, you enjoy an exotic dance performed on the main stage by sweet Valerie. Her pale, naked body, pierced and lightly tattooed, is framed perfectly by the girl’s black, long hair, held up by a frontal braid.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 5) {
          html(
            'You get into a rambling argument with one of the barmaids. This leads to a firm admonition from the barkeeper, who doesn’t look blindly at when his staff is harassed, either verbally of physically.<br>' +
              '<br>Your <b>Influence (-3)</b> has decreased by the incident!',
          );
          s.credit -= 3;
          s.furry_cred -= 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.event7c = false;
      text(' ');
      s.event7 = false;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action5 === true && s.action6 === false && s.action7 === false) {
    text(' ');
    s.descroll4 = random(1, 2);
    text(' ');
    if (s.quest_ms >= 4) {
      s.descroll4 = 2;
    }
    text(' ');
    if (s.quest_ms >= 6 && s.owneli !== 1) {
      s.descroll4 = random(1, 2);
    }
    text(' ');
    if (s.ownrosita >= 1) {
      s.descroll4 = 1;
    }
    html(
      " You ask around for a prostitute that you hope could liven up your visit to Furry's. After a couple of minutes, a handler presents you to one of the available whores, who's currently catching her breath over at the counter:   <br>" +
        '<br>',
    );
    if (s.descroll4 === 1) {
      html(
        '<em>Eliana Nichols</em>' +
          " – a ginger-haired teenager, very petite, with big eyes and a frame that can't weigh more than 90 pounds. <br>" +
          '<br>',
      );
      t.ran = random(1, 5);
      html('<strong>Eliana:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.eli_disp <= 6) {
          text(' ');
          if (t.ran === 1) {
            text(
              'Hi, stranger. Looking for some fun? I have three tight holes that you could explore if you have enough for a ticket? (smile)',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'How can I help you, handsome? Looking for some fun? This little body could take you on the ride of your life – if you have enough money for the ticket (smile).',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Hello, Sir. How can I help you? I'm feeling lonely tonight. … Want to go backstage and have some fun?",
            );
          }
          text(' ');
          if (t.ran === 4) {
            text("Hey, you're the guy I dreamed about the other day. So handsome. Want to head backstage with me?");
          }
          text(' ');
          if (t.ran === 5) {
            text('Oh. Hello handsome. This little body is free for tonight if you want to go for a ride? (smile)');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            if (s.quest_ms >= 6) {
              text('Oh, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(
                ". I've missed you. And that place of yours. Too bad I couldn’t stay with you… So, wanna head backstage?",
              );
            } else {
              text(' Oh, hello ');
              show(s.pcFirstName, '$pcFirstName');
              text('. My favorite hunk. Wanna head to the backroom and… talk? (wink)');
            }
          }
          text(' ');
          if (t.ran === 2) {
            if (s.quest_ms >= 6) {
              text(
                "Hello. Again. Well, you know where to find me now that you've sold me back to this (whisper) shithole. Okay. I know my duties. Let's head backstage.",
              );
            } else {
              text(" Hey, look Orson. It's Mr. ");
              show(s.pcLastName, '$pcLastName');
              text('. My favorite ');
              if (s.masterage >= 45) {
                text('sugar-daddy');
              } else {
                text('companion');
              }
              text('. Wanna head backstage?');
            }
          }
          text(' ');
          if (t.ran === 3) {
            if (s.quest_ms >= 6) {
              text('Oh… Hello Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('. You want some fun? You know… I really miss that big place of yours.');
            } else {
              text(
                'Mmm… Hello, friend. (whisper) How about we get those pants off you before I go completely wild here?',
              );
            }
          }
          text(' ');
          if (t.ran === 4) {
            text('Hey, handsome. How are you? Want me to… make you feel even better? ');
            if (s.quest_ms >= 6) {
              text('I still miss that place of yours.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 5) {
            text('Just the guy I was hoping to see tonight (genuine smile). Ready for some action?');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.descroll4 === 2) {
      html(
        '<em>Rosita Ice</em> – a black-haired girl with voluptuous breasts and a round, muscular ass.  <br>' + '<br>',
      );
      t.ran = random(1, 5);
      html('<strong>Rosita:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Hey, hombre. You look like you carry a huge load. Want me to unburden you?');
        }
        text(' ');
        if (t.ran === 2) {
          text("(Whisper) So, what's a nice guy like you doing in a dump like this?");
        }
        text(' ');
        if (t.ran === 3) {
          text('Hey, my favorite Redhavenite. Please, want to share a free beer with me?');
        }
        text(' ');
        if (t.ran === 4) {
          text("Oh, Mr. Mojito! I'm so happy to see you. How can I help you, hombre?");
        }
        text(' ');
        if (t.ran === 5) {
          text('Hey, ');
          if (s.masterage >= 45) {
            text('papa');
          } else {
            text('hombre');
          }
          text('! You want to have some fun tonight?');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.cash <= 14) {
      html('<br><br><em><b>Unfortunately, you don’t have enough cash to hire a prostitute!</b></em>');
    }
    text(' ');
  }
  text(' ');
  if (s.cont === 1) {
    text(' ');
    t.ran = random(1, 3);
    text(' ');
    t.ran2 = random(1, 6);
    text(' ');
    if (s.descroll4 === 1) {
      text(' ');
      if (t.ran === 1) {
        text(
          'The young girl takes you through a squeaky hallway down to a metal sliding door that reveals a small room, used for private sessions like this.',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "The girl takes your hand and leads you down through an old hallway behind the main stage. She looks like a fairy while walking quietly in front of you, almost as if she's floating. ",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'The girl takes you through an old concrete hallway and stops next to metal sliding door, which she opens after kicking her pumps off outside the entrance.',
        );
      }
      html('<br><br><strong>Eliana:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.eli_disp <= 7) {
          text(' ');
          if (t.ran2 === 1) {
            text('All right, ');
            if (s.masterage >= 45) {
              text('daddy');
            } else {
              text('Sir');
            }
            text(', this way. ');
            if (t.ran === 3) {
              text('Oh, you can have your shoes on. Don’t worry.');
            }
          }
          text(' ');
          if (t.ran2 === 2) {
            if (s.masterage >= 45) {
              text(
                "MMh… Okay, come inside, daddy. Haha. You like it when I call you that? I'm young enough to be your daughter. ",
              );
            } else {
              text("Alright, through here, Sir. Have a seat. I'll just remove these obstructing clothes first.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 3) {
            if (s.masterage >= 45) {
              text(
                'This will be so nice. For the both of us. A young girl ready to be taught a lesson by a distinguished gentleman in his prime. Okay, this way, Sir.',
              );
            } else {
              text('Alright, through here, Sir. Let me just get these panties off first.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 4) {
            if (s.masterage <= 24) {
              text(
                'It\'s so nice serving a young guy for once. I\'m the favorite of many "distinguished gentlemen", if you know what I mean (suggestive smile). Alright, this way.',
              );
            } else {
              text('Alright. Here we are. Come in. Have a seat, Sir. Let me just take my panties off. (smile)');
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('So, honey, this hour will be completely yours. Don’t hold back on anything (suggestive smile).');
          }
          text(' ');
          if (t.ran2 === 6) {
            text("I promise you'll feel really good after I'm done with you, Sir.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran2 === 1) {
            text("Alright, my dear, this way (smile). Oh, again, I'm so happy to see you.");
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Okay, you know the procedure (smile). Come in.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Come in. Have a seat. Oh, haha, look, you dropped this jot last time you were here.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text(
              "Welcome back, Sir. I'm happy to have you again. Let me just… prepare myself. Make yourself comfortable. ",
            );
          }
          text(' ');
          if (t.ran2 === 5) {
            text(
              "I'm actually really happy that you're here. You're one of my absolute favorites. Okay, let's get some alone time (smile).",
            );
          }
          text(' ');
          if (t.ran2 === 6) {
            text("I'm so happy you're back. You've been generous. And there's something special about you.");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.descroll4 === 2) {
      text(' ');
      t.ran2 = random(1, 4);
      text(' ');
      if (t.ran === 1) {
        text(
          'You follow the dark beauty through a curtain-concealed opening into a corridor that ends next to a metal sliding door. Rosita opens the door with some effort and takes your hand, pulling you inside.',
        );
      }
      text(' ');
      if (t.ran >= 2) {
        text(
          'The beautiful Latina takes you down through a corridor that ends next to a metal sliding door. She opens it with some efforts and motions you to step inside.',
        );
      }
      html('<br><br><strong>Rosita:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.rosita_story <= 3) {
          text(' ');
          if (t.ran2 === 1) {
            text("Hey, hombre. Relax, this'll be the best night of your life. Come.");
          }
          text(' ');
          if (t.ran2 === 2) {
            text("Alright, this way, Sir. Please, make your culo comfortable. I'm ready in a minute.");
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Step inside, hombre. Welcome to my humble morada! Make yourself comfortable.');
          }
          text(' ');
          if (t.ran2 === 4) {
            text(
              'Alright, step inside, Sir. Have some whiskey while I undress myself. Sorry if it tastes like veneno. Like poison! Haha. Furry is not that generous when you look behind the scenes.',
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran2 === 1) {
            text('So, what are you gonna to with this little Latina tonight, Sir? ');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("Okay, hombre. Want to unzip me? Come! Let's play.");
          }
          text(' ');
          if (t.ran2 === 3) {
            text("Alright. We're here, friend. Want to help me with the zipper?");
          }
          text(' ');
          if (t.ran2 === 4) {
            text('Same procedure, hombre. Haha. Let me just undress myself. Have some cheap whiskey. ');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action6 === true && s.action6b === false && s.cont !== 1) {
    text(' ');
    s.descroll = random(1, 3);
    text(' ');
    if (s.descroll4 === 1) {
      text('  ');
      if (s.eli_disp <= 10) {
        text(' ');
        if (s.descroll === 1) {
          text(
            'After placing yourself on a bed inside the backstage chamber, Eliana goes down on all fours and crawls suggestively toward you. She places herself between your legs and grabs your ',
          );
          if (s.cock >= 3) {
            text('massive');
          }
          html(
            " cock while looking at you with large, submissive eyes. Her gaze alone is enough to give you a bull's hardon.<br>" +
              '<br>',
          );
          if (s.masterfilth <= 19) {
            text(
              'She gasps from repulsiveness as the odor from your unwashed penis fills her nostrils, but this doesn’t stop the girl from inserting your shaft in her mouth.',
            );
          }
          html(
            " She starts blowing your cock with a professional thoroughness that's almost unpleasantly stimulating. You don’t want to ejaculate too quickly, getting at least some value from your money, but it only takes five minutes before you squirt the first drops of precum over her tongue. <br>" +
              '<br>Where do you place your load? ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            "You enter the private chamber that's yours alone for the next half hour. <br><br>" +
              'After removing her top and giving you a suggestive smile, the girl goes down on her knees and starts blowing your ',
          );
          if (s.masterfilth <= 19) {
            text('filthy');
          }
          text(
            ' cock with professional devotion right away. Her eyes have a blank expression and she’s gobbling your shaft like it’s something she’s done all her life',
          );
          if (s.cock >= 3) {
            text(' - even if your manhood is at least as large as one of her lower arms');
          } else {
            text(' - even if you detect a tiny speckle of sadness in her eyes as she takes the thing');
          }
          html(
            '.<br><br>' +
              "There's no question about the girl's skills, however, as her tongue works magic moving up and down your penis’ underside, while occasionally wrapping itself around your glans and squeezing it with just the right amount of pressure. The first load of semen seeps out after just a few minutes! ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            "After you’ve seated yourself on a bed inside the small backstage chamber, Eliana crawls into position with her little ass sticking out behind her. Thanks to the way she places herself, you're able observe the girl’s anus and pussy stretched out in full – a thoroughly enjoyable but also degrading position that leaves nothing of her body concealed.<br>" +
              '<br>' +
              ' She obviously does this for a reason – looking at her writhing, petite buttocks while her mouth works your penis makes you cum in record time! ',
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll === 1) {
          text(
            'Eliana is obviously happy to see you again. She smiles as she crawls into position between your legs and starts your session by gently kissing the head of your penis. ',
          );
          if (s.masterfilth <= 19) {
            text(
              "She’s somewhat disgusted by your bad hygiene but the girl is very experienced and has probably tasted far worse than this during her years at Furry's.",
            );
          }
          text(
            ' Her lips continue to scrape the shaft after she’s inserted it in her mouth and it takes just a few minutes before the girl’s young lips makes your cock squirting precum all over her palate! ',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'You spend an extended session together with Eliana, who’s genuinely happy to see you again. She gives you a long foreplay, thoroughly kissing your chest, belly and thighs before inserting your cock into her mouth. ',
          );
          if (s.masterfilth <= 19) {
            text(
              ' The unwashed state of her customer puts a damper on the whole act, however, and she shivers from repulsiveness while pulling your foreskin back – causing an explosion of muskiness that she has no choice but to endure.',
            );
          }
          html(
            '<br><br>' +
              'The girl then continues by moving your shaft back and forth over her tongue, which she presses against its underside. Unfortunately, her adamant skill in pleasing a man hurries the inevitable ejaculation that you so desperately want to hold back! You need to cum now! ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "The two of you indulge in a long, heated session, talking, laughing and caressing each other, without any concerns about time or other commitments. Eliana seems genuinely fond of you and shows it with a warmth that's unmistakably genuine. She’s a professional, however, despite the friendship you share with her, and doesn’t try to avoid the sexual commitment she owes you. It's not like the experienced girl needs to put any effort into it, however, after she's deepthroated your shaft for a few minutes, your precum starts to drip over her tongue and you need to empty yourself immediately!",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.descroll4 === 2) {
      text('  ');
      if (s.descroll === 1) {
        html(
          "After you’ve sat yourself on a bed inside one of the backstage chambers, Rosita lets her dark, loose hair stimulate your groin as she moves slowly down on her knees in front of you. She takes your cock with her right hand and starts jerking you off with gentle pulls, while using the other hand to caress your ball-sack, carefully, like she's handling a pouch of prayer beads. Her innocent face smiles at you all the time, making your entire package throb from unbearable arousal even before you're able to put it inside her. <br>" +
            '<br>' +
            'It’s a well-practiced act, just to make the customer cum as fast as possible. And yes, you only get to feel Rosita’s mouth for a couple of minutes before the inevitable happens. ',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          'After you’ve undressed and positioned yourself on a bed inside the small backstage chamber, Rosita crawls in between your legs and moves toward your throbbing cock that desperately wants to get wrapped by her mouth.<br>' +
            '<br>' +
            "But the girl teases you at first by letting her breasts scratch their perky nipples against your penis while she's breathing heavily over stomach.<br>" +
            '<br>' +
            "Her groping hands also search their way all over your belly and down to your perineum, making you gasp from uncontrollable desire as they touch on just the right spots. She eventually starts the act by closing her lips over your cock-head, and during the following five minutes, Rosita catapults you into pure ecstasy by using tongue techniques that are out of this world. You moan like a hungry bull, but you neither care nor can stop your animalistic exhibition – all that matters is dumping your cum inside the girl's mouth!",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          ' After giving you a quick warmup, consisting mostly of well-rehearsed moans and by rubbing your ball-sack, the girl kneels in front of you and starts kissing your cockhead. She makes your manhood stone-hard after just a couple of minutes, before overwhelming it with her entire arsenal: an active tongue, pouting lips, groping hands, and puppy-eyes that continuously stare up at you. <br>' +
            '<br>' +
            ' It turns into a sloppy mess after a few minutes, as she’s throating your penis all the way down at least with every other gulp. The scene of Rosita, with spit smeared all over her face and dripping over her boobs, becomes too much. You need to fill her mouth with cum!',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action6 === true && s.action6b === true && s.cont !== 1) {
    text(' ');
    s.descroll = random(1, 3);
    text(' ');
    s.stampoints -= 2;
    text(' ');
    if (s.stampoints <= 0) {
      s.stampoints = 2;
    }
    text(' ');
    if (s.descroll4 === 1) {
      text('  ');
      s.ridden = true;
      text(' ');
      if (s.eli_disp <= 10) {
        text(' ');
        if (s.descroll === 1) {
          html(
            "You grab Eliana's petite hand and follow her into the backstage chamber, which looks like an old pre-severance hacking room. Here, the girl makes herself ready to offer you her entire body; and you don’t intend to miss out on anything. <br>" +
              '<br>' +
              ' The first two minutes are a steaming, sweat-laced orgy of pulling off clothes and tasting the salty, petite boobs of your companion. Eager to give her customer a tight warmup, the girl turns around and spreads her asscheeks wide open, beckoning you to take her in the ass. <br>' +
              '<br>' +
              ' After fucking her lubricated butthole for a satisfyingly long moment, you switch to her cunt, that’s surprisingly narrow for a prostitute with such experience. Her well-shaved pussy automatically wraps itself around your shaft like a snake’s head, and you have to slow down to avoid an unwanted premature ejaculation.  <br>' +
              '<br>' +
              " You're disciplined enough to control your impulses, however, which grants a long moment of pleasure as you fuck the little girl with a thoroughness that causes her entire body to shiver. Unfortunately, it only takes a couple of minutes for your cum to start tunneling its way up your cock after Eliana decides to mount you!",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            "You follow the wiggling little ass into the backstage chamber, which holds a heavy smell of body fluids and incense; you can almost touch the sweat from years of hardcore gangbangs that've taken place in here.  <br>" +
              '<br>' +
              ' The young girl lies down and spreads out her body on a bed standing in one of the corners. She looks almost like an angelic figure from a fairytale, crested by a suggestive gaze, that welcomes you to ravage her in any way you like.<br>' +
              '<br>' +
              " Eliana's invitation is naturally irresistible and you start right away by grabbing her waist and flipping her over, just to be able to drill your cock into her muscular, little ass. It's surprisingly tight, even after you've plowed through her buttocks for a couple of minutes and churned it from side to side in a bout of selfish hunger. You guess that her tightness must be because of Eliana’s small frame and rigid nervousness - her physical limitations are really working against her in a profession like this.<br>" +
              '<br>' +
              ' She continues to moan and scream during the entire session, that shifts between anal and vaginal positions for well over 20 relentless minutes. <br>' +
              '<br>' +
              ' After Eliana mounts you and lets her tight pussy move up and down your shaft, the minutes quickly turn to seconds and an inevitable ejaculation pulls you back into reality! Where do you place your load? ',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            "Eliana’s petite body is irresistible, shining from oils and sweat as it walks into the small chamber. You can't believe it's yours for the next hour.<br>" +
              '<br>' +
              'It takes less than half a minute for the two of you to become fully involved in a writhing dance of sexual pleasure that touches on all aspects – orally, anally and vaginally. <br>' +
              '<br>' +
              ' During ten ecstatic minutes, Eliana multiplies your lust as she climbs on top of you and rides your cock with unprecedented skill and devotion. Her small frame, weighing less than 90 pounds, feels weightless as she spreads herself over your body, like an angel blessing a tired warrior with her warmth.<br>' +
              '<br>',
          );
          if (s.eli_disp >= 7) {
            text(
              'Your delightful orgy moves into its closure when you throw the girl down on the bed and flip her over. Eliana’s sphincter offers very little resistance as you plow your cock deep inside her rectum and continue to pound the girl with such intensiveness that she flails around like a puppet.',
            );
            s.ridden = false;
          }
          text(' Suddenly, large amounts of semen start rushing its way through your penis! You need to cum! ');
          s.eli_disp += 2;
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll === 1) {
          html(
            'Tonight, Eliana seems to be the hungry one – the moment you’re undressed, she’s all over you, hugging, kissing, and pressing her groin against yours in a warm, suggestive way that begs you to drill her hard. And the heated passion turns sexual almost right away as you grab her body and throw it down on the bed. There, you pin the girl hard against the sheets and start eating her neck and delicious mouth with your lips and teeth.<br>' +
              '<br>' +
              "Soon, you've buried your cock deep inside her pussy and thrust it with ravenous force – making Eliana scream out in arousal and pain. Your dancing, sexual bliss goes on for over 20 minutes, shifting naturally between all her tight holes that you fuck with a thoroughness that leaves her genuinely satisfied. Suddenly and unexpectedly, you shoot the first drops of precum into Eliana’s body! You need to cum! ",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            'During tonight’s session, you and the girl spend the first fifteen minutes kissing and caressing each other on the bed. Eliana’s hands fondle your penis as you move your tongue over her petite breasts, while stroking her back and buttocks with your fingers. The girl’s bubbly ass is so wonderful to squeeze – small and soft, with a perfect fit in your cupped hands as you grab and hold it.<br>' +
              '<br>' +
              ' After ten minutes of making out, you flip her over, as you become overly-obsessed with her nice butt and just have to violate it with your cock. <br>' +
              '<br>' +
              'You plow through Eliana’s anus with one push and immediately start to thrust the girl’s ass like a hungry bull. You continue for at least twenty minutes and manage to exhaust the girl completely with your superior endurance.<br>' +
              '<br>',
          );
          if (s.weatherroll === 1) {
            text(
              'The sensation of her squeezing sphincter around your shaft is divine, but also a curse, as it makes you cum way too fast!',
            );
            s.ridden = false;
          } else {
            html(
              'After begging you to let her be on top for a couple of minutes, Eliana climbs over you and inserts your cock into her trembling pussy, which caresses your hardon like a pair of sweet, virgin lips.<br>' +
                '<br> Unfortunately, you only get to experience them for a minute before you feel the need to cum!',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'Your one-hour session with Eliana starts with her giving you a submissive blowjob – free on the house. She takes your ',
          );
          if (s.cock === 3) {
            text('massive');
          }
          html(
            'cock all the way down her throat and quickly becomes smeared by trails of saliva and sweat. After five minutes, the smudged girl gets up on her feet, still trembling from the oral exploit, and waits for your command.<br>' +
              '<br>' +
              'You decide to let her ride you, after you’ve placed yourself comfortably on the bed. Without hesitation, Eliana jumps up and places herself above you with a broad smile on her face. The girl’s petite body has to adapt before it can take your penis, but after a few seconds of smearing your cock head against her pussy, she pushes it inside and gives you the ride of your life.<br>' +
              '<br>' +
              'After a moment of divine ecstasy, you make sure that you get to taste every candy in the bowl before cumming; biting her small breasts, squeezing her petite body and licking her sweaty neck with your tongue. Then, suddenly, the inevitable happens! Where do you place your load? ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.descroll4 === 2) {
      text('  ');
      if (s.descroll === 1) {
        html(
          '  Rosita removes her revealing undergarments right before jumping up on the bed, where she lays down and displays her fabulous body like a platter of sweets, ready to be eaten. And you make sure you get to taste every little piece of it.<br>' +
            '<br>' +
            " You move in over Rosita like an attacking eagle and spend the first half-hour banging her pussy until both of you are dripping with sweat. The girl's large breasts create a pillow between the two of you that somewhat eases your violent thrusts. <br>" +
            '<br>' +
            "After twenty minutes, you decide to flip the girl over and indulge yourself in some hardcore anal sex instead, as her pussy has become too stretched out to offer the sensation you want. However, her sphincter is far from that of a virgin’s – it envelops around your shaft, but you feel how she's had hundreds, if not thousands, of cocks banging her anally during her professional career at Furry's. The thing that eventually makes you ejaculate is the sight of Rosita’s well-trained ass smacking against your hips! ",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        html(
          " Rosita starts a suggestive dance after removing her clothes but the girl's writhing, naked body quickly becomes irresistible. You grab hold of her hips and throw the girl down onto the bed, where you pull her ass upward and start churning your cock inside her anus. <br>" +
            '<br>' +
            'The following thirty minutes is nothing else than a prolonged anal abuse; which Rosita takes, just like it’s a regular thing, even helping you reach deeper inside by sticking her butt up as much as possible.<br>' +
            '<br>' +
            'You fuck the girl’s ass for over half an hour before a surge of spunk starts pumping up through your penis! You need to cum! ',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        html(
          ' Rosita removes her revealing undies and moves submissively over to the bed where you’re lying. Without comments or waiting for a command, she moves forward by giving your cock a series of subtle kisses - intent on completely smearing it with her saliva. After five minutes, you understand why when the girl positions herself over your hard-on and starts working it inside her pussy. <br>' +
            '<br>' +
            " The following twenty minutes are a divine experience. It's like having a black-haired porn demon giving you the ride of your life. Rosita's muscular hips equal yours when it comes to power and she rides you almost too violently, but it's mixed with an animalistic rawness that's delightfully enthralling. You weep from disappointment as your cum starts filling her womb, hoping that this moment would last forever. ",
        );
        s.ridden = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.action7 === true) {
    text(' ');
    t.raney = random(1, 5);
    text(' ');
    t.raney2 = random(1, 5);
    text(' ');
    if (s.event1 === true && s.event3 === false) {
      text(' ');
      if (s.descroll2 === 1) {
        text(
          'You don’t give any heads up – the unknowing girl moves your cock in and out of her mouth intensively as you suddenly jolt her tongue with ',
        );
        if (s.cum === 1) {
          text('three');
        } else {
          text('eight');
        }
        text(' large loads of spunk.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text('You grab the girl around her head and start pumping your cum down her throat. She receives ');
        if (s.cum === 1) {
          text('four');
        } else {
          text('ten');
        }
        text(
          ' large loads and you smear her lips and chin with a white, stomach-churning sludge that even finds its way out through the corners of her mouth. ',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          'Your moans tell the girl what’s coming up, and she braces for the massive load that you begin squirting over her tongue as you empty yourself inside her mouth. ',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          "As your jizm starts shooting up your shaft, you grab her head to reassure she'll not spill anything of the good stuff – which comes out in ",
        );
        if (s.cum === 1) {
          text('four');
        } else {
          text('seven');
        }
        text(' painfully slow loads. ');
      }
      text(' ');
      if (s.descroll4 === 1 && s.eli_disp <= 6) {
        html('<br><br><strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.raney === 1) {
            text('Mmh… YES! Wiggle that little butt for me as I fill you up good. Ooh… Yeah.');
          }
          text(' ');
          if (t.raney === 2) {
            text('Stick that butt out really good while you swallow my manjuice. OOOH, YES!');
          }
          text(' ');
          if (t.raney === 3) {
            text("Ooh, God! Mmh… Yes, take it… That's it…");
          }
          text(' ');
          if (t.raney === 4) {
            text("I'm cumming! Take my load, girl! YES!");
          }
          text(' ');
          if (t.raney === 5) {
            text("That's it, take it all… Oh… Good girl…");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (s.descroll4 === 1 && s.eli_disp >= 7) {
        html('<br><br><strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.raney === 1) {
            text("OOoh… You're so sweet… I love your mouth… MMmh…");
          }
          text(' ');
          if (t.raney === 2) {
            text('Yeah, take it… Take my load. And stick that ass out for me really good as you always do.');
          }
          text(' ');
          if (t.raney === 3) {
            text('Ooh, yeah… MMh… I feel so dirty dumping my load in your mouth like this… But it feels so good.');
          }
          text(' ');
          if (t.raney === 4) {
            text('You like taking my l… OOH Yeah… Mmmh… Take everything…');
          }
          text(' ');
          if (t.raney === 5) {
            text("I'm… OH YEAH…. MMmh… Mmmh! That's it. Take it all in your pretty little mouth. ");
            if (s.masterfilth <= 0) {
              text('Take my filth. Gobble it down…');
            }
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
      s.descroll3 = random(1, 4);
      if (s.masterfilth >= 70) {
        s.descroll3 -= 1;
      }
      if (s.masterfilth >= 50) {
        s.descroll3 -= 1;
      }
      if (s.masterfilth <= 19) {
        s.descroll3 += 1;
      }
      if (s.masterfilth <= 0) {
        s.descroll3 += 1;
      }
      if (s.descroll3 <= 1) {
        text(
          'The prostitute swallows your entire load with a professional smile and continues to suggestively writhe her body for a short moment before standing up. ',
        );
        if (s.load >= 3) {
          text("She does this despite the enormous amount of spunk she's been forced to swallow.");
        }
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          'The prostitute has no problems swallowing your semen after you’re done. She has obviously tasted a man many times before.',
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(
          "The prostitute swallows your entire load of semen in one gulp, suggestively wiping her lips after she's done. This was just like eating a meal down at the market. ",
        );
        if (s.load >= 3) {
          text(
            "And the massive amount of jizm that's now streaming down her gullet doesn’t seem to trouble her at all.",
          );
        }
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          'The prostitute is noticeably disgusted by your bad hygiene and it’s with some effort that she gulps down your stomach-turning batch of semen. Her entire body trembles from revulsion, but she still tries to give you a professional smile of affection after the act is over.',
        );
      }
      text(' ');
      if (s.descroll3 >= 5) {
        text(
          'Your bad hygiene embeds the prostitute with repulsion, and she cannot hold the stinking mess inside her mouth for more than five seconds before spitting it out. ',
        );
        if (s.descroll4 === 1) {
          s.eli_disp -= 1;
        }
        text(' ');
      }
      text(' ');
      if (s.descroll4 === 1) {
        html('<br><br><strong>Eliana:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.eli_disp <= 9) {
            text(' ');
            if (s.load <= 1) {
              text(' ');
              if (t.raney === 1) {
                text('Mmmh… Haha. You taste really good, Sir!');
                if (s.masterfilth <= 19) {
                  text('(Fake smile)');
                }
              }
              text(' ');
              if (t.raney === 2) {
                text('Wow… That was… Explosive.');
              }
              text(' ');
              if (t.raney === 3) {
                text('MMh… Are you satisfied now, Sir?');
              }
              text(' ');
              if (t.raney === 4) {
                text("(Cough) Please, lay down for a bit. I'm gonna go put some clothes on.");
              }
              text(' ');
              if (t.raney === 5) {
                text(
                  '(Cough) Alright, Sir. I have another customer soon but please, lie down and take a few minutes for yourself while I dress.',
                );
              }
              text(' ');
            } else {
              text(' ');
              if (t.raney === 1) {
                text('Oh Shit… By the Moons, that felt like a wave…');
              }
              text(' ');
              if (t.raney === 2) {
                text('(Cough) God! That was… You really carry a large load, Sir.');
              }
              text(' ');
              if (t.raney === 3) {
                text('(Cough) Fuck! I don’t have to eat today after that load.');
              }
              text(' ');
              if (t.raney >= 4) {
                text('(Cough) You… You pack a serious load, Sir. Haha.');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.load <= 2) {
              text(' ');
              if (t.raney === 1) {
                text("I've missed you… Haha. That was nice. ");
                if (s.descroll3 >= 5) {
                  text("Even if… you'd do me a godly favor if you wash before next time (smile).");
                }
                text(' ');
              }
              text(' ');
              if (t.raney === 2) {
                text('Wow. You know how to fire a load. ');
                if (s.descroll3 >= 5) {
                  text('(fake smile)');
                }
                text(' ');
              }
              text(' ');
              if (t.raney === 3) {
                if (s.descroll3 >= 4) {
                  text(
                    "(Troubled smile) I don’t ask for much but… could you… please wash next time you're here? Or cum in my pussy?",
                  );
                } else {
                }
                text(' ');
              }
              text(' ');
              if (t.raney === 4) {
                text(' ');
                if (s.descroll3 >= 4) {
                  text('Mmmh… Mr. Dumpmaster. You like treating me like your Sewer? Haha.');
                } else {
                  text("That'll keep me fed until tomorrow. Thanks, Mister.");
                }
                text(' ');
              }
              text(' ');
              if (t.raney === 5) {
                if (s.descroll3 >= 4) {
                  text(
                    'Let me show you how good it is to cum in my pussy next time, okay (fake smile)? Okay, need to get dressed.',
                  );
                } else {
                  text("Thanks, love. That'll fill my tummy really good for tonight.");
                }
                text(' ');
              }
              text(' ');
            } else {
              text(' ');
              if (t.raney === 1) {
                text("Mmmh… I've missed my meals… Haha. You fill me up so good each time, love.");
              }
              text(' ');
              if (t.raney === 2) {
                text('Wow… (Cough) Mr. Furry doesn’t have to feed me today.');
              }
              text(' ');
              if (t.raney === 3) {
                text("Hah… (cough) You're so intense, Sir. All that spunk… I'm having trouble swallowing it.");
              }
              text(' ');
              if (t.raney >= 4) {
                text(
                  "Wow… You always surprise me. That's like… An entire meal. Okay. Lay down and rest. I'm gonna get my panties on and wipe this off.",
                );
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' ');
      s.stampoints -= 1;
      text(' ');
      if (s.stampoints <= 0) {
        s.stampoints = 2;
      }
      text(' ');
      s.event1 = false;
      text(' ');
    }
    text(' ');
    if (s.event2 === true && s.event3 === false) {
      text(' ');
      s.facialcum = true;
      text(' ');
      if (s.descroll2 === 1) {
        text("You immediately pull out from the girl's mouth and start shooting ");
        if (s.cum === 1) {
          text('four');
        } else {
          text('six massive');
        }
        text(' loads directly over her face.');
      }
      text(' ');
      if (s.descroll2 === 2) {
        text(
          'You pull out from the girl’s mouth, which immediately ejects a stream of saliva and precum that smears all over her chin and upper body. Two seconds later, a load of spunk hits her directly on the nose, followed by several more shots of semen that soil the girl’s face completely.',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        text(
          "You pull your cock out from the girl's mouth and perform a despicable show of degradation by spraying her face with oozing semen. The white goo streams down over her mouth and eye sockets in irregular patterns, before settling in sticky patches on her body.",
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        text(
          'You remove your cock from the girl’s mouth and start shooting her face full of semen in a satisfying show of degradation. The oozing sludge continues down her chin and streams over her breasts before landing on the floor in a growing pool of shimmering cum and saliva.',
        );
      }
      html('<br><br>');
      s.descroll3 = random(1, 4);
      if (s.masterfilth >= 70) {
        s.descroll3 -= 1;
      }
      if (s.masterfilth >= 50) {
        s.descroll3 -= 1;
      }
      if (s.masterfilth <= 19) {
        s.descroll3 += 1;
      }
      if (s.masterfilth <= 0) {
        s.descroll3 += 1;
      }
      if (s.descroll3 <= 1) {
        text(
          'With moans of (obviously fake) arousal, the prostitute begins to smear the sludge deeper into her skin and even tastes a few drops that were unintentionally pressed into her mouth. She continues by making a submissive, 30-second show for you while down on all fours. After getting up on her feet, the girl hurries to a cupboard, where she takes a rag and starts wiping the cum away from her body. ',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          ' The prostitute has tasted cum before - she plays with it like its lotion, even smearing some of it deeper into her skin. When she stands up, naked and soiled by body fluids, the girl gives you a submissive smile and says: ',
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(
          " She has to fight hard not to reveal her feelings about the degrading act you've just put her through. She lets the semen remain in her face after standing up, even playing with a droplet of spunk between her fingers, just to make you satisfied with her effort. ",
        );
        if (s.cum >= 2) {
          text(
            "It's understandable, as the cum is all over her. Your unusually large load has taken her by surprise, and she'll have to hit the showers before tonight's next customer.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(' She cannot hide her feelings of repulsiveness, however; having to take a smelly');
        if (s.masterage >= 46) {
          text(', old');
        } else {
          text(' and unwashed');
        }
        text(
          " man's cum all over her like that is just too much, and she constantly hurls while trying to wipe it off with a rag.",
        );
      }
      text(' ');
      if (s.descroll3 >= 5) {
        text(
          " She's overwhelmed by disgust as your unwashed penis ejects an even smellier sludge of filth all over her. It takes a moment of panicked tugs at her face with a dirty rag before the girl regains her control, and by now, she's lost all professionalism - gone is the sexual submissiveness; all that remains is a hateful glare. ",
        );
        if (s.descroll4 === 1) {
          s.eli_disp -= 1;
        }
        text(' ');
      }
      html('<br><br>');
      if (s.descroll4 === 1) {
        html(' <strong>Eliana:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.raney === 1) {
            text(' ');
            if (s.descroll3 >= 4) {
              text('F… Fu… Thank you, Sir… Mmmh… Lovely (grin).');
            } else {
              text('Mmmh… I could bathe in this for hours… (');
              if (s.descroll3 >= 3) {
                text('fake ');
              }
              text('smile)');
            }
            text(' ');
          }
          text(' ');
          if (t.raney === 2) {
            if (s.descroll3 >= 4) {
              text('(Cough) F… Fuuuck… MMmh… Thank you, thank you so much…');
            } else {
              text('Mmh… Haha… Mr. Furry says cum is good for our skin. I might as well rub it in (smile).');
            }
          }
          text(' ');
          if (t.raney === 3) {
            if (s.descroll3 >= 4) {
              text('This is… Shit… Thank you so much, Sir (fake smile).');
            } else {
              text('Mmmh… I really love when men do this to me… ');
              if (s.load === 3) {
                text('Your huge load all over my body…');
              }
            }
          }
          text(' ');
          if (t.raney >= 4) {
            if (s.descroll3 >= 4) {
              text("Fuck.. . My makeup. It's all smeared into my eyes. Sorry, Sir. I need to fix this…");
            } else {
              text('Mmh… Nothing beats a good cum shower. Thank you, Sir. ');
              if (s.load >= 3) {
                text('And what a shower, haha!');
              }
            }
          }
          text(' ');
        });
        text(' ');
      } else {
        text(' ');
        t.raney = random(1, 5);
        html(' <strong>Rosita:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.raney === 1) {
            text(' ');
            if (s.descroll3 >= 4) {
              text('Hey, hombre, what the fuck? You disgusting ');
              if (s.masterage >= 40) {
                text('old');
              } else {
                text('smelly');
              }
              text(' man. I hate you!');
            } else {
              text(
                "(Cough) Wow… Thank you, hombre… Now I'll have to spend an extra hour showering from a bucket tonight.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.raney === 2) {
            if (s.descroll3 >= 4) {
              text('(Cough) Fuck… That wasn’t nice, hombre…');
            } else {
              text('Alright, senior. Are we all done here (smile)?');
            }
          }
          text(' ');
          if (t.raney === 3) {
            if (s.descroll3 >= 4) {
              text('FUCK. Disgusting. Sorry… I need to wash myself.');
            } else {
              text("Mmh… This feels like lotion. A girl's best gift (fake smile).");
            }
          }
          text(' ');
          if (t.raney >= 4) {
            if (s.descroll3 >= 4) {
              text('(Cough) Thank you for soiling both my body and soul, hombre. Much appreciated (fake smile).');
            } else {
              text('Haha… You don’t like my lovely skin color? Wanna turn it white and pale, eh? ');
            }
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' ');
      s.stampoints -= 1;
      text(' ');
      if (s.stampoints <= 0) {
        s.stampoints = 2;
      }
      text(' ');
      s.event2 = false;
      text(' ');
      s.hascummed = true;
      text(' ');
    }
    text(' ');
    if (s.event8 === true && s.event3 === false) {
      text(' ');
      if (s.ridden !== true) {
        text(' ');
        if (s.descroll2 === 1) {
          text('You press your cock as deep as possible one last time, and empty ');
          if (s.cum === 1) {
            text('four');
          } else {
            text('six');
          }
          text(' large loads of hot spunk inside the girl’s ass.');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'With a release of tremendous energy, you dump five loads inside the girl’s rectal cavity, where you remain for a minute, slowly turning flaccid.',
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'After shouting out loud, you start pumping the girl’s ass full of hot cum that smears her intestines completely. You remain inside her anal cavity for a couple of minutes, while slowly turning flaccid.',
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'While moaning out loud from the sensation of sexual release, you empty three massive loads of hot cum inside the girl’s ass.',
          );
        }
        text(' ');
      } else {
        text(
          " You grab the girl's legs and start pumping her pussy full with cum – while she continues to ride you for another minute. ",
        );
      }
      s.descroll3 = random(1, 3);
      html('<br><br>');
      if (s.descroll3 === 1) {
        text(
          " The girl stands up and walks over to a mirror on the wall after you've pulled out from her. She doesn’t seem to care about a few drops of cum that's trailing down her inner thighs. Having semen smeared all over her body is probably nothing extraordinary for a girl like this.",
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('After pulling out, a large sludge of semen gushes out from the prostitute’s ');
        if (s.ridden !== true) {
          text('sphincter');
        } else {
          text('pussy');
        }
        text(', and adds to the palette of other dried body fluids on the bed beneath her.');
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('After you’ve pulled out from her');
        if (s.ridden !== true) {
          text('closing sphincter');
        }
        text(
          ', the prostitute immediately leaves the bed to find a rag while holding one of her hands in front of her ',
        );
        if (s.ridden !== true) {
          text('anus');
        } else {
          text('pussy');
        }
        text(' to stop it from ejecting the sludge of semen you’ve left inside. ');
      }
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' ');
      s.stampoints -= 1;
      text(' ');
      if (s.stampoints <= 0) {
        s.stampoints = 2;
      }
      text(' ');
      s.event8 = false;
      text(' ');
      s.hascummed = true;
      text(' ');
      delete s.ridden;
      text(' ');
    }
    text(' ');
    if (s.event9 === true && s.event3 === false) {
      text(' ');
      s.descroll3 = random(1, 4);
      text(' ');
      if (s.masterfilth >= 70) {
        s.descroll3 -= 1;
      }
      text(' ');
      if (s.masterfilth >= 50) {
        s.descroll3 -= 1;
      }
      text(' ');
      if (s.masterfilth <= 19) {
        s.descroll3 += 1;
      }
      text(' ');
      if (s.masterfilth <= 0) {
        s.descroll3 += 1;
      }
      text(' ');
      if (s.descroll2 === 1) {
        html(
          '<b>You:</b> <em>' +
            '(Moans) Ok, bitch, I’m gonna drop this load in your mouth. Make your face-hole ready!</em>',
        );
      }
      text(' ');
      if (s.descroll2 === 2) {
        html('<b>You:</b> ');
        el('em', {}, () => {
          if (s.descroll4 === 2) {
            text(' You’ve been so good, Rosita! Open your mouth, I’m gonna give you a nice, juicy treat!');
          } else {
            text("Mmh, open your little mouth now, ginger. I'm gonna drop this down your throat.");
          }
          text(' ');
        });
      }
      text(' ');
      if (s.descroll2 === 3) {
        html('<b>You:</b> ');
        el('em', {}, () => {
          if (s.descroll4 === 2) {
            text(
              ' Oh yeah! I’m cumming! This one’s goin down your throat, señorita. Open your mouth and make yourself ready! ',
            );
          } else {
            text("Mmmh… Open up. This load's going down your throat, Eli!");
          }
          text(' ');
        });
      }
      text(' ');
      if (s.descroll2 === 4) {
        html('<b>You:</b> ');
        el('em', {}, () => {
          if (s.descroll4 === 2) {
            text(' I want your mouth wide open for this! You’re gonna eat my fucking load! ');
          } else {
            text("Open your mouth! I'm gonna give you a treat! Oh, yeah!");
          }
          text(' ');
        });
      }
      html('<br><br>');
      if (s.descroll3 <= 1) {
        html(
          'The girl listens to your command and turns around as you pull your cock out from her exhausted body. You’re able to fill her up good and take great delight in seeing her tongue bathe in a surprisingly large amount of semen.<br>' +
            '<br>She swallows the load without any hesitation',
        );
        if (s.load >= 2) {
          text(', despite the unusually large amount you dumped in her mouth');
        }
        text('. ');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('One squirt of semen lands on the girl’s ');
        if (s.descroll4 === 2) {
          text('wiggling');
        }
        text(
          ' breasts before you dump the rest over her tongue. She lets the spunk ooze around in her mouth for a couple of seconds before swallowing it all in one gulp. ',
        );
        if (s.load === 3) {
          text(
            "Despite the unusually large amount of jizm,  you don’t see any signs of disgust – this girl is really good at what she's doing!",
          );
        }
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(
          'Despite being exhausted, the girl manages to turn around just in time, and takes your entire load with her jaw pried open to its max. She swallows it all with a shiver of disgust but manages to give you a professional smile right after gulping it down.',
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          "It is with noticeable aversion that the girl turns around after you've pulled out from her, but she endures all your four squirts as they bury her tongue under an oozing sludge of spunk. She fails to hide a notion of disgust when her body starts to tremble - brought on by the awful taste of your manjuice and bad hygiene. ",
        );
      }
      text(' ');
      if (s.descroll3 >= 5) {
        text(
          'The girl, turned off by your bad hygiene, starts to tremble just by hearing your words; but she turns around and holds her lips open as you dump ',
        );
        if (s.load === 1) {
          text('four loads');
        }
        if (s.load === 2) {
          text('eight large loads');
        }
        text(' ');
        if (s.load === 3) {
          text('a never-ending stream');
        }
        html(
          ' of stinking, hot spunk over her tongue. She tries to swallow your load, but fails to gulp all of it down, ejecting about a third in an exhibition of panicked disgust.<br>' +
            '<br>' +
            ' The sludge continues to stream down over her breasts as she gets up on her feet and hurries to the cupboard where she stores napkins and cleaning rags.',
        );
        if (s.descroll4 === 1) {
          s.eli_disp -= 1;
          text(' ');
        }
      }
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' ');
      s.stampoints -= 1;
      text(' ');
      if (s.stampoints <= 0) {
        s.stampoints = 2;
      }
      text(' ');
      s.event9 = false;
      text(' ');
      s.hascummed = true;
      text(' ');
    }
    text(' ');
    if (s.event3 === true && s.event4 === false) {
      html(' You leave a silver dollar on the cupboard next to the bed. <br><br>');
      if (s.facialcum === true) {
        html(' The finish alone was worth the extra cash. <br><br><strong>You: </strong>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll3 === 1) {
            text('You really know how to take the load of a guy. Haha.');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text("You're really good at this. And your skin looks better than ever.");
          }
          text(' ');
          if (s.descroll3 === 3) {
            text("You're the best. Thanks for everything.");
          }
          text(' ');
          if (s.descroll3 === 4) {
            text("That was intense. Now I'll be all over you for the rest of the night. Haha. Sorry, a bad joke.");
          }
          text(' ');
        });
        t.face = true;
        html('<br><br>');
        delete s.facialcum;
      }
      text(' ');
      if (s.descroll4 === 1) {
        text(' ');
        t.elisoc = true;
        text(' ');
        if (s.eli_disp <= 10) {
          text(' ');
          s.eli_disp += 1;
          text(' ');
          if (s.descroll === 1) {
            text('Eliana gives you a short smile as she takes the dollar and tucks it inside her panties.');
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'Eliana seems appreciative of your generosity. She tells you that Furry’s really generous, letting all slaves keep one third of the tip as their own income.',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            html(' Eliana responds with a tricky smile: <br><br>');
            el('em', {}, () => {
              text(' ');
              if (s.descroll3 === 1) {
                text(' ');
                if (t.face === true) {
                  text('Haha, well, it comes with the profession. Thanks.');
                } else {
                  text('Oh, thank you, ');
                  if (s.masterage >= 40) {
                    text('daddy!');
                  } else {
                    text('Sir.');
                  }
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 2) {
                text(' ');
                if (t.face === true) {
                  text('Now, you don’t want a younger girl than me, right? Haha. Thanks for the coin.');
                } else {
                  text('Oh, thanks. This is one tenth of a new pair of panties. Much appreciated.');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 3) {
                text(' ');
                if (t.face === true) {
                  text('And thank you for… the load. Haha.');
                } else {
                  text('Appreciate it. Thanks!');
                }
                text(' ');
              }
              text(' ');
              if (s.descroll3 === 4) {
                text(' ');
                if (t.face === true) {
                  text("Haha. No, you're actually funny. Even if I've heard that one before. Thank you for the coin.");
                } else {
                  text("Oh, thanks! I'll save this for my release. ");
                }
                text(' ');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        } else {
          html(' Eliana responds with a genuine smile: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (s.descroll3 === 1) {
              text(' ');
              if (t.face === true) {
                text('And I especially like taking your load, Mr. ');
                show(s.pcLastName, '$pcLastName');
                text('.');
              } else {
                text('Much appreciated, honey. Thanks.');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 2) {
              text(' ');
              if (t.face === true) {
                text('I thought I was the perfect girl already? Haha, just kidding. Thanks.');
              } else {
                text("Thank you for your generosity, Sir. I've had quite a few of these from you now.");
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 3) {
              text(' ');
              if (t.face === true) {
                text("No, you're the best! Thanks!");
              } else {
                text('Appreciate it. Thanks!');
              }
              text(' ');
            }
            text(' ');
            if (s.descroll3 === 4) {
              text(' ');
              if (t.face === true) {
                text(
                  "Haha. I think you and I have the same sense of humor. Anyway, thanks honey. Got that other guy from Bianchi's coming in a minute. See you tomorrow?",
                );
              } else {
                text("Oh, thanks! I'm saving up for something special. This will help.");
              }
              text(' ');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll4 === 2) {
        text(' ');
        t.rositasoc = true;
        text(' ');
        if (s.descroll === 1) {
          html('<b>Rosita:</b> <em>Oh, shit. Thanks.</em>');
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            '<b>Rosita:</b> <em>' +
              "Thank. You. I really appreciate it, hombre. I'll be able to buy a pair of napkins for this.</em>",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            '<b>Rosita:</b> <em>' +
              'Thank you. I’ll get myself a small treat for that dollar. (Sarcastic smile). I’ve only had cum today. No real food.</em>',
          );
        }
        text(' ');
      }
      text(' ');
      s.event3 = false;
      text(' ');
    }
    text(' ');
    if (s.event4 === true) {
      text(' ');
      s.descroll = random(1, 3);
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.descroll4 === 1) {
        s.chance += s.eli_disp;
      }
      text(' ');
      if (s.masterage >= 46) {
        s.chance -= 10;
      }
      text(' ');
      t.charm = true;
      text(' ');
      if (
        s.descroll4 === 1 &&
        s.action10 === false &&
        s.action11 === false &&
        s.action12 === false &&
        s.action13 === false
      ) {
        text(' ');
        t.elisoc = true;
        text(' ');
        if (s.startseal === true) {
          html('<br><br>');
          t.questname = 'The golden seal';
          include('QuestStart');
          s.quest_ms = 1;
          html(
            '<br><br><br><strong>You:</strong> <em>A key? What kind of key are you talking about?</em><br><br>' +
              '<strong>Eliana:</strong> <em>' +
              "I… I don’t have time discussing this now, I'm afraid. Maybe next time. I got an elderly couple waiting for me upstairs. I need to prepare myself. Take care, love!</em>" +
              ' ',
          );
          s.pics = 8;
          text(' ');
        }
        text(' ');
        if (s.startseal !== true) {
          text(' ');
          if (s.eli_story <= 0) {
            html(
              'You try to have a conversation with the girl, asking her about her past, her work, and who she is.<br>' +
                '<br>',
            );
          }
          text(' ');
          if (s.chance >= 1) {
            text(' ');
            s.eli_story += 1;
            text(' ');
            include('Success');
            html('<br><br>');
            if (s.eli_disp <= 10) {
              text(' ');
              if (s.descroll === 1) {
                text(
                  'After collecting her revealing panties from the floor and tying her short, red hair in a knot, the girl opens up and tells you some parts about her life.',
                );
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  ' After wiping some semen away from her body, the girl succumbs to your social intimacy and starts answering your questions with surprising detail. ',
                );
              }
              text(' ');
              if (s.descroll === 3) {
                text(
                  "You succeed in charming the girl enough for her to trust you. After collecting her almost non-existent clothing, Eliana opens up and tells you some parts of her life's story.",
                );
              }
              text(' ');
            } else {
              text(' ');
              if (s.descroll === 1) {
                text(
                  'The two of you have a long, nice conversation about things in general and you make her laugh a couple of times by telling easy, relaxing jokes.',
                );
              }
              text(' ');
              if (s.descroll === 2) {
                text(
                  'Eliana is pretty talkative tonight, and you have no trouble exchanging information with the girl.',
                );
              }
              text(' ');
              if (s.descroll === 3) {
                text(
                  "After giving you a kiss, the girl puts her naked, tiny body on the bed and melts into a much more relaxed state than before. You suspect that social relaxation is something she's in desperate need of.",
                );
              }
              text(' ');
            }
            html('<br><br>');
            if (s.eli_story === 1) {
              html(
                "  Your discussion is mostly about Eliana's past as a young teenager and her life together with her parents who were poor farmers from Kingsport, a township about ten miles north from Ikaanos, nestled in a bay along the beautiful Irendorian coast. <br>" +
                  '<br>' +
                  'Her abusive father made the girl a runaway at the age of 14, which pitched a young and inexperienced Eliana against a dangerous world that happily devours kids that think they can handle things on their own. Fortunately, she was quickly picked up by a friendly party of adventurers that made her a valued member of their team. The gang carved out a living in the hostile borderlands by doing forays into the wilderness and selling furs and exotic plants at the markets. <br>' +
                  '<br>' +
                  'One day, the crew was captured by slave-hunters that eventually sold Eliana as a fuck-toy to Mr. Furry, who put her to work in his tavern.<br>' +
                  '<br> A loud knock on the door abruptly ends your conversation. Time’s up!',
              );
            }
            text(' ');
            if (s.eli_story === 2) {
              html(
                " Tonight's social session with Eliana is mostly about her \"assignment\" at Furry’s tavern. It's a long story about cum, cock, and degrading orgies. She started working at the establishment around her 18th birthday when a slave hunter named Ricco sold her to Mr. Furry. Eliana's smallish figure made it too hard for the girl to crawl around on the floor and provide customers with blowjobs, so Furry was kind enough to offer her only to paying customers. Eliana goes on with an undeliberate brag about the sexual adventures that followed – she claims to have taken over 30 consecutive loads of cum while serving a private party once, and holding a record of servicing 16 different customers in one night. She also mentions another incident, when a cargo ship transported her to the golden halls of the Mastersphere. That is when she turns silent and refuses to continue your discussion.<br>" +
                  '<div class="tex6px"><br></div><b>Eliana:</b> <em>' +
                  'Perhaps we could talk more next time. I have to go and prepare myself. I have another customer coming up and he wants my entire body smeared with this special oil that smells like… cotton or something.</em>' +
                  ' ',
              );
            }
            text(' ');
            if (s.eli_story === 3) {
              html(
                '  You find a good opening to ask Eliana about her visit to the Mastersphere, since she left you with a cliffhanger last time you spoke. <br>' +
                  '<div class="tex7px"><br></div>' +
                  ' Eliana sighs, obviously not too keen on recounting that part of her life, but she goes on and describes how she became a sadistic Spheremaster’s fuck-toy a couple of years ago. The Spheremaster had a thing for smaller females and offered Furry a large amount of cash to transport her to the Mastersphere and let her serve him for two months. Her new master enjoyed having his cock down Eliana’s throat for hours, with the helpless girl constantly hogtied. But as the intense rape-fantasy grew more and more degrading and violent over the following days, the older man suffered a heart attack and died. <br>' +
                  '<div class="tex7px"><br></div>' +
                  ' Talking about the week-long abuse like an ordinary event, the girl mentions something about a valuable token that she acquired during the painful ordeal – a golden key that the Spheremaster held very dearly. ',
              );
              s.startseal = true;
              t.guardseal = true;
            }
            text(' ');
            if (s.eli_story === 4) {
              html(
                '  This time, you ask Eliana more about her stay at the Mastersphere and what really happened there. The calm, trusting aura created by your charismatic kindness becomes a perfect growing ground for a fascinating story.<br>' +
                  '<br>' +
                  "The girl continues where she left off, talking about the almost unbelievable orgies that played out inside the spaceship. The Spheremaster wasn't the only one enjoying her body – at one time, she and two other girls shared the burden of serving over 120 men orally as they had a grand feast in one of the banquet halls. During her eight day-stay at the Mastersphere, Eliana ate nothing else than cum, which came in such abundance that she never went hungry. ",
              );
              s.action10 = true;
              text(' ');
            }
            text(' ');
            if (s.eli_story === 5) {
              html(
                ' This time, the girl starts socializing by walking over to a footlocker at the end of the bed, from where she picks up a small case, not more than ten inches wide. You’re astonished by the intricate, futuristic decorations covering the lid, which opens when Eliana presses a tiny button on the side. Inside lies a golden, high-tech key, crested with a computer chip at the handle and a thin stripe, probably a magnetic core, running along the side.<br>' +
                  '<br>Printed on the underside of the lid is a code of some sort, 12 digits long. ',
              );
              s.action12 = true;
            }
            text(' ');
            if (s.eli_story >= 6) {
              text(
                'The two of you have a nice conversation, but there’s no more useful information you can extract from the girl at this time.',
              );
            }
            text(' ');
            s.eli_disp += 1;
            text(' ');
          }
          text(' ');
          if (s.chance <= 0) {
            text(' ');
            include('Fail');
            html('<br><br>');
            if (s.descroll === 1) {
              html(
                'Eliana is not very talkative tonight. She seems noticeably exhausted from an intense day and her eyes beg you to just leave her alone so that she can take a short rest before the next customer arrives.<br>' +
                  '<br> You fail to extract any useful information.',
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                "Eliana is not in a talkative mood tonight. She answers your questions with either yes or no, as she’s lying down on the bed with her eyes closed. You know that the girl’s tiny body will have taken several more loads of cum before her shift ends, so she's obviously trying to get a short nap before the next session starts.",
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                'You fail to extract any new information from the prostitute tonight. Her mood seems very low right now and she turns her head away as you try to arouse the girl’s attention.',
              );
            }
            text(' ');
          }
          text('  ');
        }
        text(' ');
        if (s.startseal === true && t.guardseal !== true) {
          text(' ');
          delete s.startseal;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll4 === 2) {
        text(' ');
        t.rositasoc = true;
        text(' ');
        if (s.rosita_story <= 0) {
          text(
            'In an attempt to break the objectification around the Latina prostitute, you ask the girl some casual questions, hoping to get a taste of her history in return.',
          );
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          if (s.rosita_story >= 1) {
            text(' ');
            if (s.descroll === 1) {
              text(
                'You try to have a causal conversation with the girl as she gathers up her clothes and adds a new layer mascara over at the small mirror in the room.',
              );
            }
            text(' ');
            if (s.descroll === 2) {
              text(
                'You still have a few minutes left of your session with the prostitute, during which you ask her some personal questions.',
              );
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                'You make an attempt to extract information from the prostitute, trying to sound as relaxed and friendly as possible.',
              );
            }
            text(' ');
          }
          s.rosita_story += 1;
          html('<br><div class="tex10px"><br></div>');
          if (s.rosita_story === 1) {
            html(
              'Despite Rosita’s fiery personality, you manage to charm the girl enough to make her spill out some information about her past.<br>' +
                '<br><em>' +
                'Hehe, so you’re one of those who likes to talk afterwards? The wife not giving you enough appreciation? <br>' +
                '<br>' +
                ' Well, I’m just a poor girl with a poor background. Not much interesting to say about me. I took this job for the money, to save my parents’ house from being claimed by the mayor’s goons. Furry gave me 2,000 dollars, and in return I signed this five year ‘slave contract’. But it was more than I thought it would be… I have three years left, but it feels like I’ve been here for a lifetime. <br>' +
                '<br>Hey, I need to hit the showers. I have a really special customer coming up tonight!  </em> ',
            );
          }
          text(' ');
          if (s.rosita_story === 2) {
            html(
              "After putting herself in a suggestive position on the bed, the girl reveals more about her life as a slave at Furry’s tavern. You're having trouble focusing, though, as her firm boobs look like an angelic dish of melons, served right in front of you. <br>" +
                '<br><em>' +
                'Well, I’m a very special girl you see… Not many women have this glossy black hair and that makes me really sought after by certain customers. They usually treat me… like an ordinary fuck-toy, and I can take that, no problems, but I have this one guy that usually hires me for two or three days... And it’s just awful. He ties me up and brutalize my ass and throat together with his brothers – for many hours in a stretch. Fucking assholes. The worst thing is… they touch my pussy in a way that makes me have an orgasm – and suddenly I’m not feeling pain anymore. More like… a godlike pleasure. And I feel so ashamed…</em>' +
                '<div class="”smalltex”"><br></div>' +
                ' The girl shakes her head, not in a reaction to parts of her recounted memories, but more like she regrets telling you one of her deepest secrets. Anyway, time’s up!  ',
            );
          }
          text(' ');
          if (s.rosita_story === 3) {
            html(
              'Rosita seems talkative tonight. After revealing one of her deepest secrets last time the two of you had a conversation, she seems to have already put you in her zone of friendship.<br>' +
                '<br><em>I… I don’t know where to start… (Sobbing).<br><br>' +
                ' I talked to my dad just a few hours ago and things are really bad. They’ve used up all the money I got them from working here and… and now some goons are terrorizing my family, asking for a debt that never existed. I’m gonna have to sign a new deal with Furry… another five years of taking cock up my ass…<br>' +
                '<br>' +
                'It’s not just my parents. It’s my little sister. She’s thirteen and I don’t want her homeless and out on the streets in this godforsaken city.</em>',
            );
            s.action10 = true;
            text(' ');
          }
          text(' ');
          if (s.rosita_story >= 4) {
            text(
              'You have a casual conversation, but there’s no more useful information to gain from Rosita at this time.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          html('<br><br>');
          if (s.descroll === 1) {
            text(
              "Rosita doesn’t feel like talking today. She just sneers at you and answers your questions with inaudible mumblings. A great stress seems to burden the girl but you’re unable to make Rosita reveal what's disturbing her. ",
            );
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'Rosita is unusually silent today. You only manage to extract some basic personal information from her. She’s obviously too stressed and exhausted to converse in any serious manner.',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              'You fail to gain Rosita’s attention tonight. She doesn’t want to talk, obviously feeling stressed over her next customer.',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.event4 = false;
      text(' ');
    }
    text(' ');
    if (s.descroll4 === 1 && s.action11 === true) {
      text('  ');
      s.pics = 8;
      html(
        ' <b>You:</b> <em>Now, about that key… What can you tell me about it?</em><br><br><b>Eliana:</b> <em>' +
          'You know, I didn’t actually steal the key, I took the cute little case that was used for it, and then the key just happened to be in there! I liked it very much, the... the case I mean, and I use it to stash my jewelry.<br>' +
          '<br>' +
          'When I saw the key inside I remembered how the Spheremaster used it to activate some type of machine-thingy in his room.<br>' +
          '<br>' +
          ' There’s some strange writing inside the case. You want to look at it? And the key? I can show you next time we fuck! <br>' +
          '<br>I… I have to go to another customer right away, so… I hope I’ll see you again! (Smile) </em><br>' +
          '<br><b>Journal updated!</b> ',
      );
      s.quest_ms = 2;
      text(' ');
      s.action11 = false;
      text(' ');
    }
    text(' ');
    if (s.descroll4 === 1 && s.action13 === true) {
      html('  <b>You:</b> <em>How much do you want for it? </em><br><br>');
      s.pics = 8;
      html(
        '<b>Eliana:</b> <em>' +
          "You think one of Furry's girls gets to keep any money she earns? He’ll find out and I’ll get punished for hiding it. So, money’s worthless to me. <br>" +
          ' <div class="tex7px"><br></div>' +
          ' But you know what? I’m actually sick of this life. I’m forced to gob at least… half a gallon of hot spunk each week and even if I enjoy getting rammed by certain customers, I feel like I need to get out <b>' +
          'there</b> again and not stay in this cramped devil’s hole for the rest of my fucking life.<br>' +
          ' <div class="tex7px"><br></div>' +
          " There’s an opportunity coming up. If you help me, and set me free, I’ll give you the box and key as a gift. In a couple of days, I’m getting' shipped to a Timberlord’s mansion outside the city. </em>" +
          "Florian Estates<em>, if you know about it? I'm supposed to serve him or something.  <br><br>" +
          ' The road goes through some woodland that’s supposedly home to outcasts and brigands. What if the caravan containing me would get attacked, and some pervert "abducted me"? That pervert could be you…(smile) What do you say?</em>' +
          '<br><div class="tex7px"><br></div><b>Journal updated!</b> ',
      );
      s.quest_ms = 3;
      text(' ');
      s.action13 = false;
      text(' ');
    }
    text(' ');
    if (s.descroll4 === 2 && s.action11 === true) {
      text(' ');
      s.pics = 8;
      html(
        " <b>You:</b> <em>By the Gods, that's awful! Perhaps I can help?</em><br><br><b>Rosita:</b> <em>" +
          "Help? Are you serious? Would you do that for me? I’d be in your debt, hombre! If this is not the usual honey-talk I get from guys and you really want to help, go speak to my father and he'll fill you in with the details. Tell him that his little honeyeater bird sent him. It's what he used to call me when I was younger. </em>" +
          '<br><br><br>',
      );
      t.questname = 'The Goonies';
      include('QuestStart');
      text(' ');
      s.quest_rosita = 1;
      text(' ');
      s.action11 = false;
      text(' ');
    }
    text(' ');
    if (s.descroll4 === 2 && s.action13 === true) {
      text('  ');
      s.pics = 8;
      html(
        ' <b>You:</b> <em>Don’t worry, I know you like it. Your ass is made to take cock!</em><br><br><b>' +
          'Rosita:</b> <em>You’re such a jerk. Get the fuck out!</em> ',
      );
      s.action13 = false;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.action3 === true) {
    text(' ');
    if (s.tellmission !== true) {
      html(
        " At Furry's Tavern, it's easy to find desperate people in need of help. There's also a board with all available bounties in the city.<br>" +
          '<br>',
      );
    }
    text(' ');
    if (s.mission === 1) {
      html(
        " Strike at a band of raiders that's currently harassing Westside District.  <br><br>" +
          " They're too quick and too docile to be of Skyguard’s concern, but still dangerous enough to demand that someone deals with them. <br>" +
          '<br><center><strong>BOUNTY: $500</strong></center><br><br>',
      );
      t.questname = 'Westside Raiders';
      include('QuestStart');
      text(' ');
      delete s.tellmission;
      text(' ');
      delete s.mission;
      text(' ');
      t.nomission = true;
      text(' ');
    }
    text(' ');
    if (s.mission === 11) {
      text(' ');
      t.reward = 500;
      text(' ');
      t.credgain = 75;
      text(' ');
      include('MissionComp');
      text(' ');
      delete s.mission;
      text(' ');
      delete s.tellmission;
      text(' ');
      delete s.westraiders;
      text(' ');
      t.nomission = true;
      text(' ');
    }
    text(' ');
    if (s.mission === 2) {
      html(
        ' A caravan foreman sitting at a booth in a secluded area offers you a simple delivery job: <br><br>' +
          '<em>' +
          " Sand has gotten into my motorized trolly, and I can't afford payin' my goons for just standing about doin' nothing. But you look like an able fellow. Head to Westside Assembly plant, pick up a large batch of rubber dildos, and deliver them to Devious Devices in Whitehaven. <br>" +
          '<br>' +
          " It's a pricey delivery, so you better not do it alone. The crates might draw some unwanted attention if you move em' through Redhaven. <br>" +
          '<br>' +
          " Come back here when you have a signed delivery document from the vendor. I'll pay you 100 dollars when the job's done. </em>" +
          '<br><br>',
      );
      t.questname = 'Devious Delivery';
      include('QuestStart');
      text(' ');
      s.delivery1 = 1;
      text(' ');
      delete s.tellmission;
      text(' ');
      delete s.mission;
      text(' ');
      t.nomission = true;
      text(' ');
    }
    text(' ');
    if (s.mission === 3) {
      html(
        " A seasoned academy professor, finding himself a bit misplaced in the scruffy halls of Furry's, offers a special mission to anyone with the guts to take a step outside the law:  <br>" +
          '<br><em>' +
          ' You see, I need a big batch of denral mushrooms. They only grow underneath the ground, preferably in sewers or moist catacombs.  <br>' +
          '<br>' +
          " And there's one place where you can find a lot of these babies. The Camorrah Tunnels. Underneath the small fusion reactor in Whitehaven. The tunnels are unfortunately sealed off, and only used by service personnel. They're also heavily guarded, so using force is out of the question. Not that I would ask anyone to use force! In any case, get inside the place, take all the mushrooms you can find, and return them to me. I'll give you 10$ for each specimen.  </em>" +
          '<br><br>',
      );
      t.questname = 'Magic Mushrooms';
      include('QuestStart');
      text(' ');
      s.delivery2 = 1;
      text(' ');
      delete s.tellmission;
      text(' ');
      delete s.mission;
      text(' ');
      t.nomission = true;
      text(' ');
    }
    text(' ');
    if (s.mission === 22) {
      text(' ');
      t.reward = 100;
      text(' ');
      t.credgain = 5;
      text(' ');
      include('MissionComp');
      text(' ');
      delete s.mission;
      text(' ');
      delete s.tellmission;
      text(' ');
      delete s.delivery1;
      text(' ');
      t.nomission = true;
      text(' ');
    }
    text(' ');
    if (s.mission === 33) {
      text(' You present a ');
      if (s.shrooms >= 90) {
        text('considerably');
      }
      html(
        ' large batch of mushrooms to your employer, who quickly stuffs them away in his bag. <br><br>' +
          '<strong>Professor: </strong><em>' +
          "Excellent. You should know that this is a most important matter. I and a couple of my colleagues are gonna run some mind-altering experiments this weekend and these are essential for what we're about to undertake. You saved us.</em>" +
          ' ',
      );
      if (s.shrooms >= 100) {
        html(
          '<br><br><em>' +
            " Oh, and here's a little bonus for your diligent work. This is a lot more than I expected you'd find.</em>",
        );
        t.more = true;
      }
      html('<br><br>');
      t.temp = s.shrooms *= 10;
      if (t.more === true) {
        t.temp += 150;
      }
      t.reward = t.temp;
      t.credgain = 5;
      include('MissionComp');
      text(' ');
      delete s.mission;
      text(' ');
      delete s.tellmission;
      text(' ');
      delete s.delivery2;
      text(' ');
      t.nomission = true;
      text(' ');
    }
    text(' ');
    if (s.mission === 50) {
      text(' ');
      if (s.furryrumorb === undefined) {
        s.furryrumorb = 1;
      }
      text(' ');
      if (s.furryrumorb >= 5 && s.chfrumor === undefined) {
        s.furryrumorb = 4;
        s.chfrumor = true;
      }
      text(' ');
      s.chfrumor = true;
      html(
        ' You manage to pick up some interesting information while asking around about rumors and recent events: <br>' +
          '<br>',
      );
      if (s.furryrumorb === 1) {
        action('House Teresto', () => {
          s.history = 28;
          popup('History');
        });
        text(' has recently installed an unimaginably expensive radar computer at fort Ahriman, in ');
        action('Bellemme', () => {
          s.history = 27;
          popup('History');
        });
        html(
          " territory. Unfortunately, the computer managed to overheat the fort's fusion core, which exploded and killed over 50 people. <br>" +
            '<br> The incident has severely damaged the relationship between House Bellemme and House Teresto. ',
        );
      }
      text(' ');
      if (s.furryrumorb === 2) {
        text("There's a rumor going on that Furry is planning on marrying one of his prostitutes.");
      }
      text(' ');
      if (s.furryrumorb === 3) {
        html(
          'There\'s an entrance in Stokke Hills that leads down to a gigantic pre-severance fuel silo. This silo is now called "The Underworld" by locals – housing at least 200 misfits, thieves and other freebooter trash that can\'t afford living in the sod houses of Marston Swamps. <br>' +
            '<br><br><center> <div class="blink_me"> <strong>New POI (Stokke Hills) added!</strong> </div>' +
            ' </center>',
        );
        s.knowunder = true;
      }
      text(' ');
      if (s.furryrumorb === 4) {
        text(' ');
        if (s.npc.av44.state !== -4) {
          text(
            "There's a rumor circulating that Mr. Furry's ex-wife, Iona Farley, has been caught trying to hustle a prominent Spheremaster.",
          );
        } else {
          text(
            "There's a rumor going on that Iona Farley, Furry's newly returned ex-wife, is the designated sex slave of Furry's entire male (and lesbian) staff.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.furryrumorb === 5) {
        text(
          " There's a rumor circulating that Furry's probably the most well-hung man in Redhaven. While some measurements sound too exaggerated, it's probable that his manhood measures a little over six centimeters in diameter. ",
        );
        if (s.npc.av1.state === -4) {
          text('Poor Lovisa.');
        }
        html(
          '<br><br><strong>Barmaid:</strong> <em>' +
            "(Whispers) Sometimes the bartender uses it to scare us bar girls. \"You're sloppy! If you do that again, there's a log waitin' for ya backdoors.\" Not that I'd ever let him do it to me, but the thought still sends shivers down my spine. </em>" +
            ' ',
        );
      }
      text(' ');
      if (s.furryrumorb === 6) {
        html(
          " There's a rather interesting rumor circulating at Furry's tonight, of a personal nature. Tucked away in a shadowy booth is familiar gathering of acquaintances, whom you got to know in your teens when your brother still ran with them. <br>" +
            '<br>' +
            " After seeking them out, you're quickly pulled into a two-hour long discussion about stealth techniques and hunting strategies.  <br>" +
            '<br>' +
            ' This group, known as "The Blackwood Hunters", have long been renowned for their special abilities and they stir some old memories about your past life. <br>' +
            '<br><strong>Blackwood hunter:</strong> ',
        );
        el('em', {}, () => {
          text('Too bad what happened to your brother, ');
          show(s.pcFirstName, '$pcFirstName');
          text('. ');
          if (s.mcpower >= 500) {
            text("At least you're doing well, and you have truly restored your household's name.");
          }
          text(" Let's raise our glasses for House ");
          show(s.pcLastName, '$pcLastName');
          text('. May it shine forever among the Moons!');
        });
        html('<br><br> Your <strong>Stealth (+2)</strong> has increased! ');
        s.masterstealth += 2;
        text('   ');
      }
      text(' ');
      if (s.furryrumorb >= 7) {
        text("You suspect there's nothing more interesting to retrieve from this location. ");
        s.furryrumorb = 7;
      }
      text(' ');
      s.furryrumorb += 1;
      text(' ');
      s.furryrumor = 1;
      text(' ');
      delete s.mission;
      text(' ');
      delete s.tellmission;
      text(' ');
      t.nomission = true;
      text(' ');
      s.action3b = false;
      text(' ');
      s.action3 = false;
      text(' ');
    }
    text(' ');
    if (t.nomission !== true) {
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorright' }, () => {
          if (s.westraiders === 0) {
            el('div', { class: 'ulvendor' }, () => {
              link('Westside raiders', 'Furrys', () => {
                s.westraiders = 1;
                s.tellmission = true;
                s.mission = 1;
                s.action3 = true;
              });
            });
          } else {
            text(' ');
            if (s.westraiders === 999) {
              el('div', { class: 'ulvendor' }, () => {
                link('Collect bounty', 'Furrys', () => {
                  s.tellmission = true;
                  s.mission = 11;
                  s.action3 = true;
                });
              });
            } else {
              html('<p class="ulvendorown"> Westside raiders </p>');
            }
            text(' ');
          }
          el('div', { class: 'ulvendor' }, () => {
            if (s.delivery1 === 0) {
              html('<br>');
              link('Devious delivery', 'Furrys', () => {
                s.tellmission = true;
                s.mission = 2;
                s.action3 = true;
                s.delivery1 = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.delivery2 === 0) {
              html('<br>');
              link('Magic mushrooms', 'Furrys', () => {
                s.tellmission = true;
                s.mission = 3;
                s.action3 = true;
                s.delivery2 = 1;
              });
              text(' ');
            }
            text(' ');
            if (s.delivery1 === 5) {
              html('<br>');
              link('Collect pay (Delivery)', 'Furrys', () => {
                s.tellmission = true;
                s.mission = 22;
                s.action3 = true;
                s.delivery1 = 6;
              });
              text(' ');
            }
            text(' ');
            if (s.delivery2 === 4) {
              html('<br>');
              link('Hand in mushrooms', 'Furrys', () => {
                s.tellmission = true;
                s.mission = 33;
                s.action3 = true;
                s.delivery2 = 6;
              });
              text(' ');
            }
          });
        });
        el('div', { class: 'vendorleft' }, () => {
          if (s.action3b !== true && s.furryrumor === undefined) {
            el('div', { class: 'ulvendor' }, () => {
              link('Random rumor', 'Furrys', () => {
                s.action3 = true;
                s.tellmission = true;
                s.mission = 50;
                s.action3b = true;
              });
            });
          } else {
            html('<p class="ulvendorown">Random rumor</p>');
          }
        });
      });
    }
    text(' ');
    s.testbug = true;
    text(' ');
    t.turnround = true;
    text(' ');
    s.action3 = false;
    text(' ');
  }
  text(' ');
  if (s.action4 === true) {
    text(' ');
    t.turnround = true;
    text(' ');
    if (s.elit === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "I want to speak to you about Eliana Nichols. She's a former prostitute of yours. Sold her upstate from what I've heard? Ehm, if you haven’t heard already, there's been an ambush not far from Darkmere. Eliana's carriage got… intercepted. Just want to let you know that she's with me now and that everything is settled.   <br>" +
          '<br>' +
          " Okay? No bad blood between the two of us? Since we're both distinguished magnates of this neighborhood.</em>" +
          '<br><br><strong>Mr. Furry:</strong> ',
      );
      el('em', {}, () => {
        text(
          "Ahh. My little Eliana. Yeah. That's right. I got an offer I couldn't refuse. Someone happened to get a little too obsessed with her. Same goes for you, obviously. ",
        );
        if (s.mcpower >= 15) {
          text(
            "I know you're a powerful man here in Redhaven. And I like friends better than enemies. However, as an excuse for your interference in my business, a symbolic sum would be in order, don’t you think? Say, two thousand silver dollars. That means I'll not spread the word myself about what you've done.",
          );
        } else {
          text(
            "Haha… Magnates. At least that goes for me, asshole. You've interfered with my business. That's not something I appreciate, okay? Now, I have too much on my back already so I'll not bother about this – if you give me a huge fucking excuse, say two thousand silver dollars. That means I won't rat on you to a warlord who'll get furious once he finds out what happened to his future fucktoy.",
          );
        }
      });
      text(' ');
    }
    text(' ');
    if (s.elit === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Not gonna happen. I only came to you because of the mutual respect I thought the two of us shared. I'm disappointed. Asking me for $2000, like I'm some kind of scared little asshole who you can just extort like that.</em>" +
          '<br><br><strong>Mr. Furry:</strong> <em>' +
          "HAHA… Alright. No, I'll leave you to it. Good luck. You've just earned yourself a powerful enemy, my friend. Not me! No. You're welcome to this establishment. Even if I don’t expect to see you here for much longer.</em>" +
          '<br><br>',
      );
      include('MissionComp');
      text(' ');
      s.quest_ms = 11;
      text(' ');
    }
    text(' ');
    if (s.elit === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Alright. Seems fair. Here's your silver, Mr. Furry. And again, I'm sorry. I hope this won't interfere with our future endeavors.</em>" +
          '<br><br><strong>Furry:</strong> <em>' +
          'Absolutely not, my friend. That warlord will never find out. The chances of him spotting Eliana in the great masses of Ikaanos is astronomical. Now, please, go to the bar. Enjoy my free drinks.</em>' +
          '<br><br>',
      );
      include('MissionComp');
      text(' ');
      s.quest_ms = 11;
      text(' ');
    }
    text(' ');
    if (s.talk1 === false && s.talk2 === false && s.elit === undefined) {
      text(' ');
      if (s.credit <= 199) {
        html(
          ' You ask around for Mr. Furry, the venerable owner of the tavern. Unfortunately, you’re met with derision and sarcastic laughter. There’s no chance in hell that the busy man would like to have a sit-down with such a punk like you. <br>' +
            '<br> You need to increase your <b>Influence</b> (200+) if you want to meet with Mr. Furry! ',
        );
      }
      text(' ');
      if (s.credit >= 200) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'After a quick search, you find Mr. Furry’s assistant in one of the corridors leading down to the basement. He tells you to wait – and just a couple of minutes later, Mr. Furry ascends from below and leads you out into the main hall. ',
          );
          t.furrymeet = 1;
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            'You ask the barkeeper for a word with the owner. He tells you to wait as he disappears into an opening behind the counter. A short moment later, the mighty Mr. Furry shows up and takes the barkeepers task, as he serves you a free drink. ',
          );
          t.furrymeet = 1;
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            'After asking around for Mr. Furry, you find the tavern owner in his office, located near the entrance of the tavern. ',
          );
          t.furrymeet = 2;
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            "After asking the barkeeper if the owner is available for a conversation, you’re directed to a room located near the entrance of the tavern. The room is locked, but after knocking for a good 30 seconds, an unusually slim girl opens the door. She's noticeably pale, dressed in nothing but a pair of revealing panties and steps back submissively to let you inside. You spot the mighty Mr. Furry behind an old desk, looking at you with a friendly smile.",
          );
          s.event3 = true;
          t.furrymeet = 3;
          text(' ');
        }
        html('<br><br>');
        s.descroll2 = random(1, 5);
        if (s.event3 === true) {
          text(' ');
          if (s.descroll2 === 1) {
            html(
              '<b>Mr. Furry:</b> <em>' +
                'Owww. It’s you. Great, little Rosie here was just finished with her duties. Step inside, friend!</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            html(
              '<b>Mr. Furry:</b> <em>Oh, yes, yes, step inside, you just interrupted Rosie’s meal here (grin). <br>' +
                '<br> Have a seat, how may I help you?</em>',
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            html('<b>Mr. Furry:</b> <em>Step inside. Welcome! Rosie, leave us.</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            html('<b>Mr. Furry:</b> ');
            el('em', {}, () => {
              html(
                'Ah, yes! It’s you. Step inside.<br><br>' +
                  ' Little Rosie here was just finished with me. I’ll let her please you while we talk.',
              );
              s.event4 = true;
            });
          }
          text(' ');
          if (s.descroll2 === 5) {
            html('<b>Mr. Furry:</b> ');
            el('em', {}, () => {
              html(
                'Come inside. Enjoy my little angel here, she’s only for special customers.<br><br>' +
                  'Get down on your knees and show our appreciation for Mr. ',
              );
              show(s.pcLastName, '$pcLastName');
              text(', Rosie.');
            });
            html('<br><br><b>Rosie:</b> <em>Of course, Master.</em>');
            s.event4 = true;
            html('<em></em>');
          }
          text(' ');
        }
        text(' ');
        if (s.event3 === false) {
          text(' ');
          if (s.descroll2 === 1) {
            html('<b>Mr. Furry:</b> <em>How can I help you, friend?</em>');
          }
          text(' ');
          if (s.descroll2 === 2) {
            html('<b>Mr. Furry:</b> <em>Yes, what do you want?</em>');
          }
          text(' ');
          if (s.descroll2 === 3) {
            html('<b>Mr. Furry:</b> <em>I heard you wanted to see me?</em>');
          }
          text(' ');
          if (s.descroll2 === 4) {
            html('<b>Mr. Furry:</b> <em>So, how’s things going with you?</em>');
          }
          text(' ');
          if (s.descroll2 === 5) {
            html('<b>Mr. Furry:</b> <em>I heard you wanted to talk with me? I have a few moments to spare.</em>');
          }
          text(' ');
        }
        text(' ');
        s.event3 = false;
        text(' ');
        if (s.event4 === true) {
          html(
            '<br><br>' +
              ' After you’ve seated yourself on the comfortable leather chair opposite to Mr. Furry, his teenage slave goes down on her knees and starts licking your ball-sack with her tongue. She’s extremely submissive, obviously under Mr. Furry’s total domination.  ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.talk1 === true) {
      text(' ');
      if (s.event6 === false && s.event7 === false) {
        html(
          ' You ask Mr. Furry about the need for slaves at his tavern. <br><br><b>Mr. Furry:</b> <em>' +
            "I’m always looking for women. They’re a commodity, just like cash! I don’t want to rent a girl, or have a pimp workin’ his merchandise here in my tavern. I buy em', permanently, and I pay $1,500 right up front, regardless of their state. The only requirement I have is that they shouldn't be older than 22.</em>" +
            '<br><br>',
        );
        if (s.furrysell === undefined) {
          html(
            '<div class="blink_me"> <center><strong>' +
              'Furry\'s Tavern added to "Tasks &amp; Locations" (NPC Menu)!</strong></center> <br><br> </div>',
          );
          s.furrysell = 1;
        }
        text(' ');
      }
      text(' ');
      if (s.event4 === true && s.event7 === false) {
        text(' ');
        t.furrymeet = 4;
        text(
          " As your discussion moves on, little Rosie works her tongue around the head of your cock with delightful sensitivity. She's truly skilled in the oral arts. ",
        );
        if (s.cumbuild >= 1 && s.descroll2 <= 2) {
          html(
            '<br><br>' +
              " Suddenly, a burst of cum tunnels its way up your cock and paints the girl's mouth with white goo. She gives out a faint moan of surprise but slurps all of it down with ease. ",
          );
          s.cumbuild = 0;
          text(' ');
          s.hascummed = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.talk2 === true) {
      html(' <b>You:</b> <em>I’m looking for work, you got anything coming up soon?</em><br><br>');
      if (s.descroll2 === 1) {
        html(' <b>Mr. Furry:</b> <em>It’s good to know. Right now, I have all the goons that I need, though.</em>');
      }
      text(' ');
      if (s.descroll2 === 2) {
        html(
          '<b>Mr. Furry:</b> <em>' +
            'Things are rather calm around here at the moment, so no, I can’t say I have.</em>',
        );
      }
      text(' ');
      if (s.descroll2 === 3) {
        html(
          '<b>Mr. Furry:</b> <em>' +
            'Good to know that Redhaven has some decent folk around. I don’t have anything right now, but I’ll let you know if I find something, ok?</em>',
        );
      }
      text(' ');
      if (s.descroll2 === 4) {
        html(
          '<b>Mr. Furry:</b> <em>' +
            'Thanks for askin’. Right now, I have all the help I need. Lotsa’ freebooters staying in the city right now, and they’re good for cheap, easy work.</em>',
        );
      }
      text(' ');
      if (s.event4 === true) {
        html('<br><br>');
        t.furrymeet = 4;
        text(
          " During your discussion, sweet little Rosie continues to move her tongue along the underside of your throbbing shaft. What a well-trained slave! Too bad she's not your pet! ",
        );
      }
      text(' ');
    }
    text(' ');
  }
}
