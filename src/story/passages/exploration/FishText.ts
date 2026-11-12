// Migrated from Twine passage "FishText" (tags: nobr).
import { either, el, html, include, linkReplace, random, s, show, t, text, values } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'FishText', tags: ['nobr'] };

export default function p_FishText() {
  text(' ');
  include('GirlCheck');
  text(' ');
  s.descroll = random(1, 4);
  text(' ');
  s.skillroll = random(1, 100);
  text(' ');
  t.survival = true;
  text(' ');
  s.chance = s.survival;
  text(' ');
  s.chance -= s.skillroll;
  text('  ');
  if (s.event1 === true) {
    text(' ');
    if (s.action5 === true) {
      text(' ');
      t.testf = s.chance;
      text(' ');
      s.chance += s.skillroll2;
      text(' ');
      t.testf2 = s.chance;
      text(' ');
    } else {
      text(' ');
      s.chance -= s.skillroll2;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.event2 === true) {
    text(' ');
    if (s.action6 === true) {
      text(' ');
      t.testf = s.chance;
      text(' ');
      s.chance += s.skillroll2;
      text(' ');
      t.testf2 = s.chance;
      text(' ');
    } else {
      text(' ');
      s.chance -= s.skillroll2;
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.event3 === true) {
    text(' ');
    if (s.action7 === true) {
      text(' ');
      t.testf = s.chance;
      text(' ');
      s.chance += s.skillroll2;
      text(' ');
      t.testf2 = s.chance;
      text(' ');
    } else {
      text(' ');
      s.chance -= s.skillroll2;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  t.ownfishstick = s.ownfishstick;
  text(' ');
  t.ownfishstick -= 1;
  text(' ');
  t.fobonus = 0;
  text(' ');
  for (t.npcf of values(s.npc)) {
    text(' ');
    if (t.npcf.dayblock === 999 && t.npcf.survival >= 40 && t.ownfishstick >= 1) {
      text(' ');
      t.fobonus += 5;
      text(' ');
      t.ownfishstick -= 1;
      text(' ');
      if (t.npcf.survival >= 90) {
        t.fobonus += 5;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.fobonus >= 1) {
    s.chance += t.fobonus;
  }
  text(' ');
  if (s.action1 === true) {
    text(' ');
    if (s.event1 === false && s.event2 === false && s.event3 === false) {
      text(' ');
      if (s.descroll === 1) {
        s.action5 = true;
      }
      text(' ');
      if (s.descroll === 2) {
        s.action6 = true;
      }
      text(' ');
      if (s.descroll >= 3) {
        s.action7 = true;
      }
      text(' ');
      s.skillroll2 = random(5, 45);
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.action5 === true) {
          html(
            'By reading the currents, temperature and weather, you believe that fishing close to <em>' +
              'the shore</em> would produce the best outcome ',
          );
          el('div', { class: 'green' }, () => {
            text('(+');
            show(s.skillroll2, '$skillroll2');
            text(' chance)');
          });
          text(' right now.');
        }
        text(' ');
        if (s.action6 === true) {
          html(
            'Judging from the temperature and current weather patterns, you believe that most fish swim in <em>' +
              'deeper waters</em>' +
              ' right now. You’re almost certain that fishing far out would give you the best catch ',
          );
          el('div', { class: 'green' }, () => {
            text('(+');
            show(s.skillroll2, '$skillroll2');
            text(' chance)');
          });
          text(' right now.');
        }
        text(' ');
        if (s.action7 === true) {
          html(
            ' Judging from the weather, time of day, and visible currents, you think that <em>' +
              'drifting your lure</em> would bring you the best chance of catching anything right now ',
          );
          el('div', { class: 'green' }, () => {
            text('(+');
            show(s.skillroll2, '$skillroll2');
            text(' chance)');
          });
          text('.');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " You cannot read the signs properly – it’s impossible to determine the best type of fishing technique right now. You'll just have to chance. ",
        );
      }
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      if (t.fobonus >= 1) {
        html('<br><br><strong>Follower bonus:</strong>');
        el('div', { class: 'green' }, () => {
          text('+');
          show(t.fobonus, '_fobonus');
          text('.');
        });
      }
      text(' ');
      if (s.followers >= 1 && s.ownfishstick <= 1) {
        html('<br><br> You need extra fishing gear if you want your Followers to assist. ');
      }
      text(' ');
      if (t.genmerc !== undefined && t.fobonus >= 1) {
        html('<br><br>');
        t.ran = random(1, 25);
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('A good day for some fishing.');
          }
          text(' ');
          if (t.ran === 2) {
            text('Hope the fish are biting better than last time I was here.');
          }
          text(' ');
          if (t.ran === 3) {
            text('Nothing beats fishing with you, boss.');
          }
          text(' ');
          if (t.ran === 4) {
            text('This spot always feels lucky to me.');
          }
          text(' ');
          if (t.ran === 5) {
            text('Smell that fresh river air? Perfect.');
          }
          text(' ');
          if (t.ran === 6) {
            text('Bet I catch the biggest one today.');
          }
          text(' ');
          if (t.ran === 7) {
            text("Red River trouts are the best. Let's hope I'll bag a few.");
          }
          text(' ');
          if (t.ran === 8) {
            text('Quiet out here - just how I like it.');
          }
          text(' ');
          if (t.ran === 9) {
            text("I'll place myself over at that pier.");
          }
          text(' ');
          if (t.ran === 10) {
            text('Cast looks good from here, chief.');
          }
          text(' ');
          if (t.ran === 11) {
            text("The water's pretty clear today. The fish won't see us coming.");
          }
          text(' ');
          if (t.ran === 12) {
            text('Mind if I use that lure you showed me?');
          }
          text(' ');
          if (t.ran === 13) {
            text('Been looking forward to this all week.');
          }
          text(' ');
          if (t.ran === 14) {
            text('Alright. You go first, commander.');
          }
          text(' ');
          if (t.ran === 15) {
            text('Heard the stormfish are running big lately.');
          }
          text(' ');
          if (t.ran === 16) {
            text('This river never lets us down.');
          }
          text(' ');
          if (t.ran === 17) {
            text('Peaceful spot you chose, Commander.');
          }
          text(' ');
          if (t.ran === 18) {
            text("My line's ready whenever you are.");
          }
          text(' ');
          if (t.ran === 19) {
            text("Let's see who reels in dinner first.");
          }
          text(' ');
          if (t.ran === 20) {
            text("Red River's got it coming, Commander.");
          }
          text(' ');
          if (t.ran === 21) {
            text('Good to get away from everything for a bit.');
          }
          text(' ');
          if (t.ran === 22) {
            text('Luck favors us today.');
          }
          text(' ');
          if (t.ran === 23) {
            text("Think we'll need the net today?");
          }
          text(' ');
          if (t.ran === 24) {
            text("Ah… The wind's in our favor - fish won't smell us.");
          }
          text(' ');
          if (t.ran === 25) {
            text('Days like this make everything worth it. You go first, Commander.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (s.event1 === true) {
      text(' ');
      if (s.action5 === true) {
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          t.su = true;
          text(' ');
          include('Success');
          html('<br>');
          if (s.descroll === 1) {
            text(
              'Black-striped eels are lurking the shores in search for food, thanks to warm ocean currents. You manage to catch two of the tasty creatures and haul them into to your bucket. ',
            );
            t.fishadd = true;
            text(' ');
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'You’re in luck! The currents have lifted stormfish out from the sea bottom and pushed them toward the shore. You ',
            );
            if (t.fobonus >= 1) {
              text('and one of your Followers');
            }
            text(' are able to add several of them to your bucket. ');
            t.fishadd = true;
            text(' ');
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              'After almost an hour of nothing, a big sea serpent suddenly swallows your lure. You pull the slimy, four-foot creature out from the water following a short struggle and add it to your bucket. ',
            );
            t.fishadd = true;
            html('<br><br>');
            s.stampoints -= 1;
            html('<b>You have lost one Stamina point!</b>');
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              'You read the currents just right. After 45 minutes, five smaller fawnfish swim around in the bucket beside you. They were easily hauled up, like apples from a basket. ',
            );
            t.fishadd = true;
            text('  ');
          }
          text(' ');
          if (s.survival <= 99 && (s.skillroll <= 4 || s.skillroll === 69 || s.skillroll === 55)) {
            html('<br><br>Your <b>Survival skill (+1)</b> has increased! ');
            s.survival += 1;
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html(
            '<br>' +
              ' After setting a perfect lure for a muddy sea bottom, you try your best at fishing the shore. <br>' +
              '<br>You get a lot of bites but fail to pull up any catch right now. ',
          );
        }
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br>' +
            ' You pull your lure out along the shore, in hope of getting a tasty catch. But after almost an hour, you’ve failed to pull up anything except some slimy sea grass. ',
        );
      }
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
    }
    text('   ');
    if (s.event2 === true) {
      text(' ');
      if (s.action6 === true) {
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          t.su = true;
          text(' ');
          include('Success');
          html('<br>');
          if (s.descroll === 1) {
            text(
              'You make some really good throws out over deeper waters and manage to catch several larger fawnfishs before even the first hour has passed! ',
            );
            t.fishadd = true;
            s.chance += 25;
            text(' ');
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              'You try a large lure and hope to catch something big from deeper waters. And you’re in luck! After a tremendous fight, you manage to pull up an exhausted 10-foot sea serpent, which adds many rations of food to your bucket. ',
            );
            t.fishadd = true;
            s.chance += 40;
            html('<br><br>');
            s.stampoints -= 1;
            html('<b>You have lost one Stamina point!</b>');
          }
          text(' ');
          if (s.descroll === 3) {
            text(' Fishing in deeper waters is hard, but after 30 minutes, luck favors you and ');
            if (t.fobonus >= 1) {
              text('you and your Follower are');
            } else {
              text("you're");
            }
            text(' able to haul in several shiny rifle fish that swim around like polished daggers in your bucket. ');
            t.fishadd = true;
            text(' ');
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              ' After 40 minutes of fruitless attempts, you’re finally rewarded with a smaller sea serpent, about 3 feet long, that you immediately decapitate and add to your bucket. ',
            );
            t.fishadd = true;
            text(' ');
          }
          text(' ');
          if (s.survival <= 99 && (s.skillroll <= 4 || s.skillroll === 69 || s.skillroll === 55)) {
            html('<br><br>Your <b>Survival skill (+1)</b> has increased! ');
            s.survival += 1;
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html(
            '<br>' +
              ' You try you best to pull some fish out from deeper waters – where you think they’re lurking right now. <br>' +
              '<br>' +
              "Unfortunately, your lure only succeeds in pulling up some slimy sea grass that's not even remotely edible. ",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.survival >= 70) {
          s.descroll -= 1;
        }
        text(' ');
        s.chance = random(-25, -15);
        text(' ');
        if (s.descroll <= 1) {
          s.chance = random(12, 65);
          s.skillroll = random(5, 25);
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              'Luck favors you – a small sea serpent, about 4 feet long, is added to your bucket after 45 minutes of fishing. ',
          );
          t.fishadd = true;
          text(' ');
        }
        text(' ');
        if (s.descroll === 2) {
          text('You spend an hour dragging your lure over deeper waters but fail to catch anything that’s edible. ');
        }
        text(' ');
        if (s.descroll === 3) {
          text("Right now, the deeper waters seem barren and empty – you fail to catch anything that's edible.");
        }
        text(' ');
        if (s.descroll === 4) {
          if (s.skillroll !== 55 && s.skillroll !== 69) {
            text(
              'You fail to catch anything edible as you throw your lure out into deeper waters. The river seems barren right now.',
            );
          } else {
            html(
              "Something huge pulls at your fishing rod all of a sudden – but it's nothing edible. As you reel your catch up toward the shore, you notice that you've ensnared your lure into a large metal-like object. After a closer inspection, you conclude that it's a piece of durasteel, probably from a crashed ship or an old landing rocket. <b>" +
                'Durasteel (x2) added to inventory!</b>',
            );
            s.durasteel += 2;
          }
        }
        text(' ');
      }
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
    }
    text('   ');
    if (s.event3 === true) {
      text(' ');
      if (s.action7 === true) {
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          t.su = true;
          text(' ');
          include('Success');
          html('<br>');
          if (s.descroll === 1) {
            text(
              'You loosen your line and let the lure drag through the natural currents. After about 30 minutes and over half a dozen attempts, a huge fawnfish swallows your bait! You can add the tasty fish to your bucket a moment later. ',
            );
            t.fishadd = true;
            text('  ');
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "You’re in luck! A shoal of riflefish swim through the proximity of your lure and you catch a several of them that're added to your bucket after a brief struggle. ",
            );
            t.fishadd = true;
            text(' ');
          }
          text(' ');
          if (s.descroll === 3) {
            text(
              'After losing a really big fish that snapped your line right off, you’re in better luck during the next drag as you pull up a drowsy, 6-foot sea serpent that will make a tasty soup if you choose to cook it. ',
            );
            t.fishadd = true;
            text(' ');
            s.chance += 40;
            text(' ');
          }
          text(' ');
          if (s.descroll === 4) {
            text('You manage to catch a large ');
            linkReplace(
              'smourn',
              () => {
                html(" smourn <b> (A red-striped fish that's popular because of its salmon-like taste.)</b>");
              },
              true,
            );
            text(' after almost an hour of fruitless dragging. The creature is instantly added to your bucket. ');
            s.chance += 20;
            t.fishadd = true;
            text(' ');
          }
          text(' ');
          if (s.survival <= 99 && (s.skillroll <= 4 || s.skillroll === 69 || s.skillroll === 55)) {
            html('<br><br>Your <b>Survival skill (+1)</b> has increased! ');
            s.survival += 1;
          }
          text(' ');
        }
        text(' ');
        if (s.chance <= 0) {
          text(' ');
          include('Fail');
          html(
            '<br>' +
              ' You fail to catch anything edible as you drag your lure through the currents. Right now, the river seems barren and deserted. ',
          );
        }
        text(' ');
      } else {
        text(' ');
        s.chance = random(-35, -15);
        text(' ');
        if (s.survival >= 70) {
          s.descroll -= 1;
        }
        text('  ');
        if (s.descroll <= 1) {
          s.chance = random(1, 45);
          text(' ');
          s.skillroll = random(5, 25);
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              'The currents offer you a good catch after just 20 minutes of fishing. You add a nice fawnfish to your bucket! ',
          );
          t.fishadd = true;
          text(' ');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'There is nothing edible dwelling in the waters right now – you fail to catch anything, except a few strings of slimy seagrass.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            'You have to fight for ten long minutes after ensnaring your lure in a metal-wreck of some sort. The following un-fouling of your line demands another half-hour of your valuable time.<br>' +
              '<br>You fail to catch anything edible.',
          );
          addmins(30);
          s.daycount += 5;
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'You fail to catch anything edible as you drag your lure in a zig-zag pattern over the slow currents. The river seems deserted right now.',
          );
        }
        text(' ');
      }
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
    }
    text('  ');
    if (t.fishadd === true) {
      t.fishadd = either(1, 1, 2);
      if (s.chance >= 10) {
        t.fishadd = either(1, 2, 3);
      }
      if (s.chance >= 25) {
        t.fishadd = either(2, 3, 4);
      }
      if (s.chance >= 50) {
        t.fishadd = either(4, 5, 2);
      }
      if (s.chance >= 70) {
        t.fishadd = either(3, 5, 6);
      }
      if (s.chance >= 90) {
        t.fishadd = either(6, 6, 7);
      }
      if (s.chance >= 100) {
        t.fishadd = either(6, 7, 9);
      }
      s.foodstuff += t.fishadd;
      s.fish_catch += t.fishadd;
      html('<br><br><strong>Food rations:</strong>');
      el('div', { class: 'green' }, () => {
        text('+');
        show(t.fishadd, '_fishadd');
        text('.');
      });
      if (t.genmerc !== undefined && t.fobonus >= 1) {
        t.ran = random(1, 20);
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Got one! It's fighting hard!");
          }
          text(' ');
          if (t.ran === 2) {
            text('Fish on! Reel it in steady, boss!');
          }
          text(' ');
          if (t.ran === 3) {
            text('There we go - nice catch!');
          }
          text(' ');
          if (t.ran === 4) {
            text('Look at that beauty on your line!');
          }
          text(' ');
          if (t.ran === 5) {
            text('Nice!');
          }
          text(' ');
          if (t.ran === 6) {
            text('Red River delivers again!');
          }
          text(' ');
          if (t.ran === 7) {
            text("That's a keeper for sure.");
          }
          text(' ');
          if (t.ran === 8) {
            text("Solid hookset - it's mine!");
          }
          text(' ');
          if (t.ran === 9) {
            text('Coming up now, easy does it.');
          }
          text(' ');
          if (t.ran === 10) {
            text('Nice, Commander. Good catch.');
          }
          text(' ');
          if (t.ran === 11) {
            text('You nailed it, chief!');
          }
          text(' ');
          if (t.ran === 12) {
            text('Look at that bend in the rod!');
          }
          text(' ');
          if (t.ran === 13) {
            text("Dinner's officially on the menu.");
          }
          text(' ');
          if (t.ran === 14) {
            text("That's a nice catch.");
          }
          text(' ');
          if (t.ran === 15) {
            text('Perfect catch, just like you planned.');
          }
          text(' ');
          if (t.ran === 16) {
            text('Let me get it off the hook for you, Commander.');
          }
          text(' ');
          if (t.ran === 17) {
            text('Fantastic!');
          }
          text(' ');
          if (t.ran === 18) {
            text('A keeper for sure.');
          }
          text(' ');
          if (t.ran === 19) {
            text('Another one for the stringer.');
          }
          text(' ');
          if (t.ran === 20) {
            text("You're making it look easy, boss.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
}
