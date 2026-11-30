// Migrated from Twine passage "PostCombat" (tags: nobr).
import { audio, either, el, html, include, print, random, s, setup, show, t, text, values } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'PostCombat', tags: ['nobr'] };

export default function p_PostCombat() {
  t.ranny = random(1, 100);
  if (s.action2 === false) {
    text(' ');
    if (s.action5 === false && s.action6 === false && s.inarena !== true) {
      text(' ');
      s.descroll = random(1, 5);
      text(' ');
      s.descroll2 = random(1, 5);
      text(' ');
      s.descroll3 = random(1, 5);
      text(' ');
      s.descroll4 = random(1, 5);
      text(' ');
      if (s.stampoints >= 6) {
        s.stampoints -= 2;
      }
      text(' ');
    }
    text(' ');
    if (s.combat === 103) {
      delete s.geroinvest;
    }
    text(' ');
    if (s.action === 100) {
      text(' ');
      if (s.action5 === false && s.action6 === false && s.checkin === undefined && s.combat !== 133) {
        el('center', {}, () => {
          el('strong', {}, () => {
            if (s.retreatrounds >= 1) {
              text('YOU HAVE RETREATED FROM THE BATTLE!');
            } else {
              text('YOU HAVE LOST THE BATTLE!');
            }
          });
        });
        html('<br><br>');
      }
      text(' ');
      if (s.masterhealth <= 0 || s.retreatrounds >= 1) {
        text(' ');
        if (s.combat === 2) {
          text(' You wake up lying with your lower body underneath the dirty water. Only ');
          if (s.mcrel.faith <= 3) {
            text('the Moons');
          } else {
            text('the gods');
          }
          html(
            " know how long you've been floating around down here. The bandits are gone, however, and the metal gate stands wide open, revealing an empty space within. They've cleared the building during your period of unconsciousness, and you have no other alternative than to return home, beaten and humiliated. <br>" +
              '<br>' +
              " You've taken some serious hits but are not fatally injured. You suffer a permanent -1 penalty to your <b>" +
              'DEXTERITY (-1)</b> from a nasty leg wound. ',
          );
          s.specialcombat = true;
          text(' ');
          delete s.stokkespec1;
          text(' ');
          s.masterdex -= 1;
          text(' ');
          s.masterhealth = 2;
          text(' ');
          s.daycount += 5;
          text(' ');
          addmins(30);
          html('<br><br>');
        }
        text(' ');
        if (s.combat === 9 && s.action5 === false && s.action6 === false) {
          text(
            " However, the goons seem to have other plans than just putting you out of your misery right away. An additional crew of bandit’s rush into the building immediately after the combat is over, and you feel how you're dragged down a stone stairway and thrown into a cold, cellar chamber",
          );
          if (s.crew >= 1) {
            text(' along with what is left of your companion');
            if (s.crew >= 2) {
              text('s');
            }
          }
          html(
            '.  <br><br>' +
              " You've taken some serious hits but are not fatally injured. You suffer a permanent penalty to your <b>" +
              "DEXTERITY (-2)</b>, from a wound that'll never heal properly.<br><br>",
          );
          s.masterdex -= 2;
          if (s.masterdex <= 0) {
            s.masterdex = 1;
          }
          s.specialcombat = true;
          s.masterhealth = 2;
          s.daycount += 5;
          addmins(30);
          text(' ');
        }
        text(' ');
        if (s.combat === 10) {
          html(
            " You're not even man enough to defeat the weakest of Ikaanos' inhabitants. <br><br>" +
              " Fortunately, the old man took your mauled body for dead and threw you out in a dumpster behind the house. You're able to slowly come to your senses on your own and crawl out from the bin before making your way back to the safe streets around the Academy. <br>" +
              '<br>',
          );
          s.disp_kym = 7;
          s.daycount += 30;
          addhours(3);
          text(' ');
        }
        text(' ');
        if (s.combat === 11) {
          html(
            " You're robbed, disgraced, and left in the alley as an emptied bag of potatoes. The remaining raiders have disappeared and you're able to crawl away and tend to yourself.<br>" +
              '<br>',
          );
          s.daycount += 5;
          addmins(30);
          text(' ');
        }
        text(' ');
        if (s.combat === 15) {
          html(
            " You have been defeated by Brian Calloway who immediately leaves the city through Kasey's Krack, set on never returning to Ikaanos City.  <br>" +
              '<br><strong>Bounty mission cancelled!</strong><br><br>',
          );
          delete s.brian;
        }
        text(' ');
        if (s.combat === 40) {
          text(' The two men have left you and ');
          show(s.girlname, '$girlname');
          text(' in the alley, together with the corpse of the old man. ');
        }
        text(' ');
        if (s.combat === 41) {
          text(' ');
          if (s.quest_head === 7) {
            html(
              '<center> You\'ve been killed by The Headkiller\'s Crew! <br><br> <div class="red blink_me"><strong>' +
                'GAME OVER!</strong></div> </center>',
            );
            s.specialcombat = true;
            t.gameover = true;
          } else {
            html(
              " The powerful gang of bandits don’t finish you off, however, as they're probably more interested in sending Abbot Roo a message by letting you bring back the news of defeat yourself.<br>" +
                "<br> You're thrown out on the street and lie bloodied and disgraced in a heap of bruised limbs. <br>" +
                '<br>',
            );
            s.quest1 = 8;
            s.specialcombat = true;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 42) {
          html(
            " You wake up thirty minutes later, beaten and humiliated. The crates are gone, and you've failed with your mission.<br>" +
              '<br><center><strong>QUEST CANCELLED: DEVIOUS DELIVERY</strong></center><br><br>',
          );
          delete s.delivery1;
          s.specialcombat = true;
        }
        text(' ');
        if (s.combat >= 51 && s.combat <= 54) {
          text(' However, the incident cancels your walk with ');
          show(s.girlname, '$girlname');
          html(' and the two of your return home after tending to any injuries you might have acquired. <br><br>');
        }
        text(' ');
        if (s.combat === 55) {
          html(
            " Fortunately, you revive rather quickly and scurry out from Old Cooney's house, beaten and humiliated.<br>" +
              '<br>You live to fight another day.<br><br>',
          );
          t.noloot = true;
        }
        text(' ');
        if (s.combat === 56) {
          html(
            " Fortunately, you're able to crawl away through the thick smoke created by the shootout. You're beaten and humiliated, but alive, ready to fight another day. <br>" +
              '<br>',
          );
          t.noloot = true;
        }
        text(' ');
        if (s.combat === 57) {
          text(
            " Old Cooney has defeated you and claimed his slave back. You're transported to an alley by an additional crew of urchins, where they throw you in an empty dumpster. Unfortunately, ",
          );
          el('strong', {}, () => {
            show(s.GIRLNAME, '$GIRLNAME');
            text(' HAS NOW BEEN PERMANENTLY REMOVED FROM YOUR HOUSEHOLD!');
          });
          html('<br><br>');
          include('SlaveDel');
          text(' ');
        }
        text(' ');
        if (s.combat === 58) {
          html(
            ' You wake up several hours later, beaten and bruised. <br><br>' +
              ' After surveying the area, you realize that the creature has dragged his ',
          );
          if (s.crew >= 1) {
            text('enemies');
          } else {
            text('enemy');
          }
          text(" back out on the yard behind Atticus' house and left ");
          if (s.crew >= 1) {
            text('them');
          } else {
            text('it');
          }
          html(
            ' to the crows. <br><br>' +
              ' Dazed and confused, you head out for the streets in search for medical help.  <br><br>' +
              " The abomination remains at Atticus' house and may be attacked again. <br><br>",
          );
          addhours(3);
          text(' ');
          s.daycount += 30;
          text(' ');
          s.specialcombat = true;
          text(' ');
          t.noloot = true;
          text(' ');
          s.quest_oldone = 90;
          text(' ');
          s.masterhealth = 2;
          text(' ');
        }
        text(' ');
        if (s.combat === 59) {
          text(' The remaining freebooters throw you ');
          if (s.crew >= 1) {
            text("and what's left of your crew");
          }
          html(
            ' out on the street before pulling back into their store to tend to any injuries they might have sustained. <br>' +
              "<br> The group will remain in The Docks until you've wiped them out. <br><br>" +
              ' You have a missing tooth and several nasty bruises. Your <strong>BEAUTY</strong>' +
              ' has permanently decreased by one point! <br><br>',
          );
          s.masterbeauty -= 1;
          addhours(2);
          text(' ');
          s.daycount += 20;
          text(' ');
          s.specialcombat = true;
          text(' ');
          t.noloot = true;
          text(' ');
          s.quest_nic = 8;
          text(' ');
          s.masterhealth = 5;
          text(' ');
        }
        text(' ');
        if (s.combat === 60) {
          html(
            " You're able to get away relatively unscathed from the fight as the guard quickly pulls back into the warehouse for some unknown reason. <br>" +
              '<br>' +
              ' The fight has left you severely bruised, however, and you need to tend to your injuries immediately. <br>' +
              '<br>',
          );
          addhours(2);
          text(' ');
          s.daycount += 20;
          text(' ');
          s.specialcombat = true;
          text(' ');
          t.noloot = true;
          text(' ');
          s.cykerguard = 2;
          text(' ');
          s.masterhealth = 10;
          text(' ');
        }
        text(' ');
        if (s.combat === 61) {
          html(
            " Cyker's soldiers exit the area almost immediately after the combat is over, leaving you in a pool of your own blood.   <br>" +
              '<br>' +
              ' You don’t know if the other Kymanto task forces were successful or not, but you understand that <em>' +
              'your</em> mission is over and that you should return to Kymanto Hall right away. <br><br>',
          );
          s.disp_kym = 15;
          addhours(2);
          text(' ');
          s.daycount += 20;
          text(' ');
          s.specialcombat = true;
          text(' ');
          t.noloot = true;
          text(' ');
          s.cykerguard = 2;
          text(' ');
          s.masterhealth = 10;
          text(' ');
        }
        text(' ');
        if (s.combat === 62) {
          html(
            ' The guards pull back into the warehouse, leaving you just enough time to crawl away before reinforcements arrive.  <br>' +
              '<br>' +
              " You observe how an additional six guards storm the area just a second after you've bolted into a nearby alley. It looks like a well-practiced act – this is obviously not the first time some low-life freebooters have attempted to storm this facility. <br>" +
              "<br> You're able to attack again after recovering your wounds.  <br><br>",
          );
          addhours(2);
          text(' ');
          s.daycount += 20;
          text(' ');
          s.specialcombat = true;
          text(' ');
          t.noloot = true;
          text(' ');
          s.masterhealth = 4;
          text(' ');
        }
        text(' ');
        if (s.combat >= 65 && s.combat <= 67) {
          html(
            ' The raiders have proven their toughness and bested you. <br><br>' +
              " Fortunately, you're able to crawl into the sprawling swamps before the smoke has settled. <br><br>",
          );
          if (s.masterdex >= 25) {
            html(
              ' The terrible fight has left you severely bruised, however, causing a permanent decrease in <strong>' +
                'DEXTERITY (-1)</strong>!',
            );
            s.masterdex -= 1;
            text(' ');
          }
          html('<br><br>');
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.specialcombat = true;
          text(' ');
          t.noloot = true;
          text(' ');
          s.masterhealth = 4;
          text(' ');
        }
        text(' ');
        if (s.combat === 68) {
          html(
            ' The freebooters force you out from their grounds with blazing guns and loud battle cries. <br><br>' +
              " You're able to pull back into the surrounding ruins, beaten and humiliated. <br><br>" +
              "  There's unfortunately a nasty wound on your arm that'll never heal properly, giving you a permanent decrease in <strong>" +
              'STRENGTH (-1)</strong>! <br><br>',
          );
          s.masterstrength -= 1;
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.specialcombat = true;
          text(' ');
          t.noloot = true;
          text(' ');
          s.masterhealth = 4;
          text(' ');
        }
        text(' ');
        if (s.combat === 69) {
          html(
            " Fortunately, you're able to pull yourself out from the swamps and run for safety down Marston boulevard. <br>" +
              '<br>' +
              ' A nasty sword cut to your leg will never heal properly, however, giving you a permanent decrease in <strong>' +
              'DEXTERITY (-1)</strong>! <br><br>',
          );
          s.masterdex -= 1;
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.specialcombat = true;
          text(' ');
          t.noloot = true;
          text(' ');
          s.masterhealth = 4;
          text(' ');
        }
        text(' ');
        if (s.combat >= 70 && s.combat <= 73) {
          html(
            ' The raiders of Stokke Hills have proven their toughness and bested you. <br><br>' +
              " You're able to crawl away as they choose not to follow pursuit, afraid that you might have reinforcements waiting in the ruins further out. <br>" +
              '<br>',
          );
          if (s.masterdex >= 25) {
            html(
              ' The terrible fight has left you severely bruised, however, causing a permanent decrease in <strong>' +
                'DEXTERITY (-1)</strong>!',
            );
            s.masterdex -= 1;
            text(' ');
          }
          html('<br><br>');
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.specialcombat = true;
          text(' ');
          t.noloot = true;
          text(' ');
          s.masterhealth = 4;
          text(' ');
        }
        text(' ');
        if (s.combat === 74) {
          html(
            " It was a terrible fight, however, and you're fortunate to have left it with your limbs still attacked to your body. <br>" +
              '<br>' +
              " You've unfortunately taken a nasty wound to your arm that'll never heal properly, giving you a permanent decrease in <strong>" +
              'STRENGTH (-1)</strong>! <br><br>',
          );
          s.masterstrength -= 1;
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.specialcombat = true;
          text(' ');
          t.noloot = true;
          text(' ');
          s.masterhealth = 4;
          text(' ');
        }
        text(' ');
        if (s.combat === 75) {
          html(
            " The monk doesn’t follow pursuit as you're barely able to climb over the low walls surrounding the park. This is probably what saved you from certain death. <br>" +
              "<br> His cuts are deep but clean and will leave no permanent injuries once you've recovered. <br>" +
              '<br>',
          );
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.specialcombat = true;
          text(' ');
          t.noloot = true;
          text(' ');
          s.masterhealth = 4;
          text(' ');
        }
        text(' ');
        if (s.combat === 76) {
          html(
            " You're able to regain your senses and bolt out from the building into the surrounding ruins, while hearing the young man's maddening laugher echoing behind you.  <br>" +
              '<br> The fight has left you dazed and seriously injured. Your <strong>STAMINA</strong>' +
              ' has permanently decreased by one point! ',
          );
          s.masterstamina -= 1;
          html('<br><br>');
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.specialcombat = true;
          text(' ');
          t.noloot = true;
          text(' ');
          s.masterhealth = 4;
          text(' ');
        }
        text(' ');
        if (s.combat === 77) {
          text(
            " You wake up severely bruised and humiliated an hour later, left for dead in an alley next to the Felton Gang's headquarters. ",
          );
          if (s.stokkeen4 >= 2) {
            html('<br><br><em><strong>The Feltons have cancelled their business agreement with you!</strong></em> ');
            s.stokkeen4 = 1;
            text(' ');
          }
          html('<br><br>');
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.masterhealth = 4;
          text(' ');
        }
        text(' ');
        if (s.combat === 78) {
          html(
            " The rambling mad man stopped beating at your body the moment you lost consciousness. You can spot him coming back from the other side of the pond just a few minutes after waking up. Better hurry before he's at you again! <br>" +
              '<br>',
          );
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.masterhealth = 4;
          text(' ');
        }
        text(' ');
        if (s.combat === 79) {
          html(
            ' You wake up severely bruised and humiliated an hour later, left for dead between two derelict concrete buildings. <br>' +
              '<br>',
          );
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.masterhealth = 4;
          text(' ');
        }
        text(' ');
        if (s.combat === 80 || s.combat === 81 || s.combat === 83) {
          html(
            " You're able to limp away from the battle just in time to avoid your enemy following you. <br><br>" +
              " But it'll take a long time to heal – both from sustained injuries and from the humiliation of defeat. <br>" +
              '<br>',
          );
          t.noloot = true;
        }
        text(' ');
        if (s.combat === 82) {
          text(
            " Over two hours must've passed before you wake up, beaten and humiliated, in one of Watery Eyes filthy gutters. ",
          );
          if (s.wateryen3 >= 2) {
            html('<br><br><em><strong>The Fälths have cancelled their business agreement with you!</strong></em> ');
            s.stokkeen4 = 1;
            text(' ');
          }
          html('<br><br>');
          addhours(2);
          text(' ');
          s.daycount += 20;
          text(' ');
        }
        text(' ');
        if (s.combat === 83) {
          html(
            ' The freebooter searches your body for valuables before returning into the deeper slums of Westside. <br>' +
              '<br>',
          );
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.masterhealth = 4;
          text(' ');
        }
        text(' ');
        if (s.combat === 84) {
          text(' You crawl out through the building with coil-enhanced bullets flying over your head');
          if (s.crew >= 1) {
            text('s');
          }
          html(
            '. The cyber punks have defeated you, but they are not interested in pursuing a fleeing enemy out on the streets.  <br>' +
              '<br>',
          );
          t.noloot = true;
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.masterhealth = 4;
          text(' ');
        }
        text(' ');
        if (s.combat === 90) {
          html(
            " Fortunately, you're of no interest to the old slave keeper, who leaves you bloodied and disgraced in a filthy alley after looting whatever's worth stealing from your body. <br>" +
              '<br>',
          );
          addhours(2);
          text(' ');
          s.daycount += 20;
          text(' ');
        }
        text(' ');
        if (s.combat === 91) {
          html(
            ' The punks have their way with your body and leave it bloodied and disgraced in one of the many alleys surrounding the seafront warehouses. <br>' +
              '<br>',
          );
          addhours(2);
          text(' ');
          s.daycount += 20;
          text(' ');
        }
        text(' ');
        if (s.combat >= 95 && s.combat <= 99) {
          html(
            " Dazed and seriously injured, you pull back into the ruins of Kasey's park while silently cursing the space marines who managed to repel your attack.  <br>" +
              '<br>',
          );
          addhours(2);
          text(' ');
          s.daycount += 20;
          text(' ');
        }
        text(' ');
        if (s.combat === 109) {
          html(
            " The Asian couple leave your bloodied body lying in the grass at Kasey's Park. <br><br>" +
              "You're able to crawl away after regaining consciousness, disgraced, injured and without any hopes on finding the two renegades again. <br>" +
              '<br><strong>BOUNTY MISSION CANCELLED</strong>! ',
          );
          s.oldmonk = 5;
          text(' ');
          addhours(2);
          text(' ');
          s.daycount += 20;
          text(' ');
          t.noloot = true;
          text(' ');
          s.specialcombat = true;
          text(' ');
        }
        text(' ');
        if (s.combat === 113) {
          html(
            ' The abominations chase you out from the room, but you manage to close the door, making them unable to follow you out into the actual building. <br>' +
              '<br> Fuck! What the hell was that? <br><br>',
          );
        }
        text(' ');
        if (s.combat === 115) {
          html(
            " The monster has defeated you but you're able to scurry into the thick jungles and find a safe place where you can recover. <br>" +
              '<br>',
          );
        }
        text(' ');
        if (s.combat >= 116 && s.combat <= 119) {
          html(
            ' The prison guards have bested you. Their defensive approach makes it easy to run back into the jungles and find a safe place where you can recover.  <br>' +
              '<br>',
          );
        }
        text(' ');
        if (s.combat === 131) {
          text(
            " Despite the bloodshed and overwhelming odds, you successfully pull out from Marston Avenue and run into safer neighborhoods. Here, you're able to tend to your wounds and survey the situation. ",
          );
        }
        text(' ');
        if (s.combat === 133 && s.onbh !== 3) {
          delete s.bhidol;
          html(
            '<br><div class="blink_me"> <center><strong>BOUNTY MISSION CANCELLED!</strong></center> </div><br>' +
              '<br>',
          );
          s.onbh = 3;
          delete s.prowlerbh;
        }
        text(' ');
        if (s.combat === 145) {
          html(
            '<center> You\'ve been killed by Don Carozza\'s men! <br><br> <div class="red blink_me"><strong>' +
              'GAME OVER!</strong></div> </center>',
          );
          s.specialcombat = true;
          t.gameover = true;
        }
        text(' ');
        if (s.combat === 147 || s.combat === 192) {
          html('<center> <br><br> <div class="red blink_me"><strong>GAME OVER!</strong></div> </center>');
          s.specialcombat = true;
          t.gameover = true;
        }
        text(' ');
        if (s.combat === 148 || s.combat === 149) {
          html(
            "<center> You've been killed while trying to break into the Hunt Research Facility! <br><br>" +
              ' <div class="red blink_me"><strong>GAME OVER!</strong></div> </center>',
          );
          s.specialcombat = true;
          t.gameover = true;
        }
        text(' ');
        if (s.combat === 157) {
          html(
            '<center> You\'ve been killed by the assassins in Stokke Hills! <br><br> <div class="red blink_me">' +
              '<strong>GAME OVER!</strong></div> </center>',
          );
          s.specialcombat = true;
          t.gameover = true;
        }
        text(' ');
        if (s.combat === 158 || s.combat === 159) {
          el('center', {}, () => {
            text(" The old research facility in Sewo's Bend became the final tomb for ");
            show(s.pcFirstName, '$pcFirstName');
            text(' ');
            show(s.pcLastName, '$pcLastName');
            if (s.followers >= 1) {
              text(' and his crew');
            }
            html('!  <br><br><div class="red blink_me"><strong>GAME OVER!</strong></div>');
          });
          s.specialcombat = true;
          t.gameover = true;
        }
        text(' ');
        if (s.combat === 161) {
          html(
            '<center> You\'ve been killed by The Goonies! <br><br> <div class="red blink_me"><strong>' +
              'GAME OVER!</strong></div> </center>',
          );
          s.specialcombat = true;
          t.gameover = true;
        }
        text(' ');
        if (s.combat === 171) {
          html(
            '<center> <strong>You have been defeated by the infamous warlord Ryker Holes!</strong> </center><br>' +
              '<br><br><center> <strong>Quest: "Revenge!" cancelled!</strong> </center><br>',
          );
          s.quest_skye = 99;
        }
        text(' ');
        if (s.combat === 174) {
          html(
            '<center> You\'ve been killed by The Cursed One! <br><br> <div class="red blink_me"><strong>' +
              'GAME OVER!</strong></div> </center>',
          );
          s.specialcombat = true;
          t.gameover = true;
        }
        text(' ');
        if (s.combat === 175 || s.combat === 170) {
          html(
            '<center> Aria\'s second uprising has failed! <br><br> <div class="red blink_me"><strong>' +
              'GAME OVER!</strong></div> </center>',
          );
          s.specialcombat = true;
          t.gameover = true;
        }
        text(' ');
        if (s.combat === 180) {
          html(
            '<center> You\'ve been annihilated by a Void Seeker! <br><br> <div class="red blink_me"><strong>' +
              'GAME OVER!</strong></div> </center>',
          );
          s.specialcombat = true;
          t.gameover = true;
        }
        text(' ');
        if (s.combat === 183 || s.combat === 184) {
          html(
            '<center> A terrible plague is unleashed upon the citizens of Ikaanos! <br><br>' +
              ' <div class="red blink_me"><strong>GAME OVER!</strong></div> </center>',
          );
          s.specialcombat = true;
          t.gameover = true;
        }
        text(' ');
        if (s.combat === 185) {
          el('center', {}, () => {
            text(" You've been defeated by ");
            show(s.interro_spec, '$interro_spec');
            html('\'s old comrades! <br><br><div class="blink_me"><strong>QUEST CANCELLED!</strong></div>');
          });
        }
        text(' ');
        if (s.combat === 189) {
          el('center', {}, () => {
            html(' You have been killed!<br><br> The two raiders dump your corpse');
            if (s.followers >= 1) {
              text('s');
            }
            text(' in a deep shaft, which ends the legacy of House ');
            show(s.pcLastName, '$pcLastName');
            html('! <br><br><div class="red blink_me"><strong>GAME OVER!</strong></div>');
          });
          s.specialcombat = true;
          t.gameover = true;
        }
        text('  ');
        if (s.combat === 191 && (s.newen === 4 || s.newen === 5)) {
          text(' ');
          if (s.newen === 4) {
            text('Defeated by monsters.');
          }
          text(' ');
          if (s.newen === 5) {
            text('Defeated by guardians.');
          }
          text(' ');
          s.adpos = 5;
          text(' ');
          s.justcombat = s.newen;
          text(' ');
        }
        text('  ');
        if (s.combat === 191 && s.newen >= 10 && s.newen <= 15) {
          text(' ');
          if (s.quest_stacey === 201) {
            html(
              '<div class="red">Mission failed!</div>' +
                ' You have been defeated and the relic is no longer in your possession. <br><br>',
            );
            s.killstacey = true;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 191 && s.newen === 2) {
          html('<center> <br><br> <div class="red blink_me"><strong>GAME OVER!</strong></div> </center>');
          s.specialcombat = true;
          t.gameover = true;
        }
        text(' ');
        if (s.combat === 193) {
          text(
            " You barely manage to escape the deadly fight against Lt. Masters' crew, making your way back toward the Kahill Outpost after walking around aimlessly in the dense jungles.  ",
          );
          addhours(2);
          s.daycount += 20;
          html("<br><br> You're able to attack the outpost again when you've regained your health.<br><br>");
          s.mastersdef = true;
        }
        text(' ');
        if (s.combat === 196) {
          html(
            '<center>' +
              ' After leaving your corpse on the desolate streets of Marston Avenue, the raiders drag Arizona away to an unknown fate. <br>' +
              '<br> <div class="red blink_me"><strong>GAME OVER!</strong></div> </center>',
          );
          s.specialcombat = true;
          t.gameover = true;
        }
        text(' ');
        if (s.combat === 197 && s.gritterpirate >= -99) {
          html(
            ' The pirates overpower your crew, strip the vessel of anything valuable and disappear downriver. <br>' +
              '<br>',
          );
          t.massloot = true;
        }
        text(' ');
        if (s.combat === 199 && s.neen <= 12) {
          html(
            '<center> You\'ve been killed! <br><br> <div class="red blink_me"><strong>GAME OVER!</strong></div>' +
              ' </center>',
          );
          s.specialcombat = true;
          t.gameover = true;
        }
        text(' ');
        if (s.combat === 199 && (s.neen === 15 || s.neen === 16 || s.neen === 21 || s.neen === 23 || s.neen === 25)) {
          el('center', {}, () => {
            text(" You've been ");
            if (s.neen === 21) {
              text('added to the ever-growing army of the undead');
            } else {
              text('killed');
            }
            html('! <br><br><div class="red blink_me"><strong>GAME OVER!</strong></div>');
          });
          s.specialcombat = true;
          t.gameover = true;
        }
        text(' ');
        if (s.combat === 199 && s.neen === 24) {
          text(' You have been defeated by a group of CTM zealots, who continue their advance toward Arvannis! ');
          if (s.goctm === 1) {
            s.ctmen1 = 2;
          }
          text(' ');
          if (s.goctm === 2) {
            s.ctmen2 = 2;
          }
          text(' ');
          if (s.goctm === 3) {
            s.ctmen3 = 2;
          }
          text(' ');
          if (s.ctmen1 !== 1 && s.ctmen2 !== 1 && s.ctmen3 !== 1) {
            s.quest_catho11 = 12;
            html('<br><br>');
            include('Journal');
            html('<br>');
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 199 && s.neen >= 31 && s.neen <= 50) {
          html(
            ' The hunt has proven too difficult.  <br><br>' +
              ' There will be a new target available at Odensborg in a couple of days. <br><br>',
          );
          s.quest_aes4quest = 2;
          delete s.quest_aes4timer;
          delete s.quest_aes4task1;
          delete s.quest_aes4loc;
        }
        text('  ');
        if (s.combat === 199 && s.neen === 51) {
          html(' You were unable to break through the walls of Marston Fort this time. <br><br>');
          s.marstonwall = s.enemy6_health;
        }
        text('  ');
        if (s.combat === 199 && s.neen === 52) {
          html(' You were unable to break through the walls of Fort Stokke this time. <br><br>');
          s.stokkewall = s.enemy6_health;
        }
        text('  ');
        if (s.combat === 199 && s.neen === 53) {
          html(
            '<center> You\'ve been killed by The Pirates of Kahill River! <br><br> <div class="red blink_me">' +
              '<strong>GAME OVER!</strong></div> </center>',
          );
          s.specialcombat = true;
          t.gameover = true;
        }
        text('  ');
        if (s.combat === 199 && (s.neen === 54 || s.neen === 55 || s.neen === 56 || s.neen === 57 || s.neen === 58)) {
          html(
            '<center>' +
              " You've been killed and the truth about your brother's fate will remain buried in the jungles of Celior for eons. <br>" +
              '<br> <div class="red blink_me"><strong>GAME OVER!</strong></div> </center>',
          );
          if (s.neen === 55) {
            t.speciald = true;
          }
          s.specialcombat = true;
          t.gameover = true;
        }
        text('  ');
        if (s.combat === 199 && s.neen === 60) {
          html(
            " After suffering a humiliating defeat at the hands of the raiders, you have little choice but to abandon your expedition and retreat toward Gritter's Cove. <br>" +
              '<br>',
          );
        }
        text('  ');
      }
      text(' ');
    }
    text(' ');
    if (s.action <= 99) {
      text(' ');
      if (s.action5 === false && s.action6 === false && s.checkin === undefined) {
        html('<center><b>YOU HAVE WON THE BATTLE!</b></center><br>');
        s.famepoints = 1;
        if (s.savelevel <= 74) {
          s.famepoints = 0;
        }
        if (s.combat === 1) {
          html(
            " You've freed Marston Avenue from a vicious gang of raiders. <br><br> Your <strong>" +
              'Influence (+60)</strong> has increased! <br><br><strong><em>' +
              'Bandit faction troops decreased (-4)!</em></strong> ',
          );
          s.faction.bandit.men -= 4;
          text(' ');
          s.credit += 60;
          text(' ');
          delete s.raidmar;
          text(' ');
        }
        text(' ');
        if (s.combat === 2) {
          html(
            ' The two bandits are dead and their bodies float away peacefully in the water, like a last rite of passage for their lost souls. <br>' +
              '<br><strong><em>Bandit faction troops decreased (-2)!</em></strong>',
          );
          s.faction.bandit.men -= 2;
          html('<br><br>');
          s.specialcombat = true;
        }
        text(' ');
        if (s.combat === 4) {
          text(' ');
          s.famepoints += 1;
          html(
            ' You have defeated the two space marines and can now claim your reward at the Town Hall in Hamilton Square! <br>' +
              '<br>',
          );
          s.specialcombat = true;
          s.pq[0] = 3;
        }
        text(' ');
        if (s.combat === 5) {
          text(' ');
          delete s.reden1;
          text(' ');
        }
        text(' ');
        if (s.combat === 10) {
          text(' The old man draws one last breath before his troublesome life on Raana permanently ends.  ');
          if (s.crew >= 1 && s.cslot1 >= 50) {
            html('<br><br>');
            show(s.cs1_name, '$cs1_name');
            text(
              ', quickly back on her feet, discovers your lost gear in one of the adjacent rooms, and she distributes everything that the goons took away from you. The satchel is unfortunately gone – probably stolen by the bandits upstairs.',
            );
          } else {
            text(
              'You find your gear in an adjacent room but conclude that the satchel is gone – probably taken by the younger and more combat-agile bandits upstairs.',
            );
          }
          html('<br><br> However, your captors seem to have disappeared. They probably left the building hours ago. ');
        }
        text(' ');
        if (s.combat === 11) {
          html(
            ' You have solved the raider problem and greatly increased your <strong>Influence</strong>' +
              " in Ikaanos. The gang's leftovers will hopefully bring a fancy reward as well. Return to Furry's tavern to collect the bounty. <br>" +
              '<br><strong><em>Bandit faction troops decreased (-3)!</em></strong> ',
          );
          s.faction.bandit.men -= 3;
          text(' ');
          s.westraiders = 999;
          text(' ');
        }
        text(' ');
        if (s.combat === 13) {
          html(' You have defeated Robber Joe and freed Redhaven from yet another unpleasant menace. <br><br>');
          if (s.cslot1 === 50) {
            text(' ');
            show(s.w_girlnames, '$w_girlnames');
            html(' <strong>Affection (+5)</strong> toward you has increased significantly! ');
            s.w_masterlove += 5;
            s.w_scarefactor -= 1;
            html('<br><br>');
          }
          text(' ');
          if (s.cslot1 === 51) {
            text(' ');
            show(s.girlnames, '$girlnames');
            html(' <strong>Affection (+5)</strong> toward you has increased significantly! ');
            s.masterlove += 5;
            s.scarefactor -= 1;
            html('<br><br>');
          }
          text(' ');
          if (s.cslot2 === 51) {
            text(' ');
            show(s.girlnames, '$girlnames');
            html(' <strong>Affection (+5)</strong> toward you has increased significantly! ');
            s.masterlove += 5;
            s.scarefactor -= 1;
            html('<br><br>');
          }
          html(' <strong><em>Bandit faction troops decreased (-1)!</em></strong> ');
          s.faction.bandit.men -= 1;
          text(' ');
          s.urchinkill = 2;
          text(' ');
        }
        text(' ');
        if (s.combat === 15) {
          text(' ');
          s.famepoints += 1;
          html(
            ' <strong>Congratulations!</strong>' +
              ' You have defeated Brian Calloway and may claim your bounty at Town Hall in Hamilton Square. <br>' +
              '<br>',
          );
          s.brian = 2;
        }
        text(' ');
        if (s.combat === 16) {
          html(
            ' <strong>THE ALMER KARATE SCHOOL</strong>' +
              ' is no more. A group of kids and teenagers are able to bolt out through the backdoor, leaving you with only merchandise and money as spoil.  ',
          );
          delete s.karate;
          text(' ');
        }
        text(' ');
        if (s.combat === 17) {
          html(
            ' <strong>The scourge of Raven Woods is no more!</strong><br><br>' +
              ' Your deed has not gone unnoticed, and the young widow of Humphrey Listor will surely convey her thanks to you, Mr. ',
          );
          show(s.pcLastName, '$pcLastName');
          html(
            ", at her late husband's funeral next week. <br><br> Your <strong>Influence</strong>" +
              ' has increased (+150)! ',
          );
          s.credit += 150;
          text(' ');
          delete s.mad1;
          text(' ');
        }
        text(' ');
        if (s.combat === 18) {
          text(' ');
          s.redtigers -= 4;
          text(' ');
          if (s.redtigers >= 4) {
            text(' The streets or Redhaven will be quiet and calm now, at least for a couple of days. ');
            s.redtigerroll = random(1, 2);
            text(' ');
          } else {
            text(
              ' The Redhaven Tigers are no more! The few remaining members of their gang depart from Redhaven and will most likely never return again. ',
            );
            delete s.redtigers;
            delete s.redtigerroll;
            html('<br><br> Your <strong>Influence</strong> has increased (+400)! ');
            s.credit += 400;
            text(' ');
          }
          html('<br><br><strong><em>Bandit faction troops decreased (-4)!</em></strong>');
          s.faction.bandit.men -= 4;
          html('<br><br>');
        }
        text(' ');
        if (s.combat === 19) {
          html(
            ' Mr. Avery and his punk friend lie defeated in front of you. <br><br><em><strong>' +
              '"The Sugar Daddy" has been resolved!</strong></em><br><br> Lovisa\'s <strong>' +
              'Happiness (+4), Respect (+2)</strong> and <strong>Affection (+5)</strong>' +
              ' toward you have increased! <br><br> The violent disturbance has caused a slight drop in <strong>' +
              'Influence (-20)</strong>, however. ',
          );
          s.credit -= 20;
          text(' ');
          s.quest_lovbull = 2;
          text(' ');
        }
        text(' ');
        if (s.combat === 40) {
          text(' XXXXX ');
        }
        text(' ');
        if (s.combat === 41) {
          html(
            " The three bandits lie defeated in front of you and you're certain that the warehouse is free from additional threats. <br>" +
              '<br><b>Building cleared!</b> ',
          );
          if (s.quest1 <= 10) {
            html('<br><br> You should return to Abbot Roo and bring the good news. ');
            s.quest1 = 9;
            text(' ');
          }
          html('<br><br><strong><em>Bandit faction troops decreased (-3)!</em></strong> ');
          s.faction.bandit.men -= 3;
          text(' \t ');
          delete s.disp_hk;
          text(' ');
        }
        text(' ');
        if (s.combat >= 51 && s.combat <= 54) {
          html(
            ' After surveying the area for any additional threats, you decide it’s best to return home after gathering any belongings or loot you might find lying around.<br>' +
              '<br>',
          );
          el('b', {}, () => {
            text('Event cancelled (Walk with ');
            show(s.girlname, '$girlname');
            text(')!');
          });
          html('<br><br>');
        }
        text(' ');
        if (s.combat === 55) {
          html(
            " You're certain that you've managed to kill the old coot and his mercenary friend, but Cooney actually comes back to life after spewing out some blood onto the floor beside him. <br>" +
              '<br>' +
              " He's beaten and looks up at you with fear in his eyes. Probably ready to tell everything he knows about what happened.  ",
          );
        }
        text(' ');
        if (s.combat === 56) {
          text(
            " The laundry turns silent. But the billowing smoke needs to settle before you're certain that you've neutralized the enemy. ",
          );
        }
        text(' ');
        if (s.combat === 57) {
          text(
            " You've defeated Old Cooney, who lies in a puddle of his own blood. You find some additional loot inside his building, but there are no other people inside. ",
          );
        }
        text(' ');
        if (s.combat === 58) {
          text(' ');
          s.famepoints -= 1;
          html(
            ' The creature from beyond makes one last gurgling sound before falling into a heap of immovable flesh. <br>' +
              '<br>' +
              ' Other than a mysterious gold pentacle, its body carries nothing more than rags of burnt clothes. ',
          );
          s.quest_oldone = 6;
          text(' ');
        }
        text(' ');
        if (s.combat === 59) {
          html(
            ' The store turns silent, and you conclude that there are no additional threats in the building. <br>' +
              '<br><center> <div class="blink_me"> <strong>Task successful!</strong> <br>' +
              " You've freed Nicole Boulay from her creditors! </div> </center>",
          );
          s.quest_nic = 9;
        }
        text(' ');
        if (s.combat === 60) {
          html(
            ' The alley turns silent after your deadly confrontation with the guard. It looks like the showdown has gone unnoticed from the main street. <br>' +
              "<br><strong><em>House Cyker's troops decreased (-1)!</em></strong> ",
          );
          s.cykerguard = 0;
          text(' ');
        }
        text(' ');
        if (s.combat === 61) {
          text(' ');
          s.famepoints += 1;
          html(
            ' The veteran soldiers lie scattered on the surrounding boardwalks. Your mission is complete, and you should report back to Kymanto Hall immediately. <br>' +
              "<br><strong><em>House Cyker's troops decreased (-4)!</em></strong> ",
          );
          s.disp_kym = 16;
          text(' ');
          s.troop_cyk -= 4;
          text(' ');
        }
        text(' ');
        if (s.combat === 62) {
          html(
            ' The two guards lie defeated in front of you after a surprisingly intense fight. <br><br><strong>' +
              "<em>House Cyker's troops decreased (-2)!</em></strong> ",
          );
          s.troop_cyk -= 2;
          text(' ');
        }
        text(' ');
        if (s.combat >= 65 && s.combat <= 67) {
          text(' ');
          delete s.marspro;
          text(' ');
          if (s.combat === 65) {
            delete s.marsband1;
          }
          text(' ');
          if (s.combat === 66) {
            delete s.marsband2;
          }
          text(' ');
          if (s.combat === 67) {
            delete s.marsband3;
          }
          text(' ');
          if (s.marsband1 >= 1 || s.marsband2 >= 1 || s.marsband3 >= 1) {
            html(
              ' You have defeated the raiders! Their friends are close by, however, ready to defend their territory if you decide to advance further. <br>' +
                '<br><strong>Soldiers (Bandit faction):</strong><div class="red">-5.</div><br>',
            );
            s.faction.bandit.men -= 5;
          } else {
            html(
              ' You have defeated the last of the Marston raiders and freed southern Ikaanos from a menacing bandit scourge. <br>' +
                '<br>',
            );
            s.faction.bandit.men -= 5;
            s.faction.ikaanos.control += 1;
            s.famepoints += 11;
            s.mctraitfort += 1;
            t.infa = 0;
            if (s.marschar <= 2) {
              t.infa = 400;
            }
            if (s.marschar === 3) {
              t.infa = 500;
            }
            if (s.marschar >= 4) {
              t.infa = 700;
            }
            html('<strong>Influence:</strong>');
            el('div', { class: 'green' }, () => {
              text('+');
              show(t.infa, '_infa');
              text('.');
            });
            html(
              '<br><strong>Control (Ikaanos):</strong><div class="green">+1.</div><br><strong>' +
                'Soldiers (Bandit faction):</strong><div class="red">-5.</div><br><strong>Fame (Followers):</strong>',
            );
            el('div', { class: 'green' }, () => {
              text('+');
              show(s.famepoints, '$famepoints');
              text('.');
            });
            html('<br><strong>Strongholds cleared:</strong><div class="green">+1.</div>');
            s.credit += t.infa;
            s.speloot = 34;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 68) {
          text(' You have defeated the freebooters and can scavenge their home without interruptions.   ');
          delete s.marsen1;
          text(' ');
        }
        text(' ');
        if (s.combat === 69) {
          text(" You have defeated the tribalists and can freely search what's left of their camp. ");
          delete s.marsen2;
          text(' ');
        }
        text(' ');
        if (s.combat >= 70 && s.combat <= 73) {
          text(' ');
          if (s.combat === 70) {
            delete s.stokkeband1;
          }
          text(' ');
          if (s.combat === 71) {
            delete s.stokkeband2;
          }
          text(' ');
          if (s.combat === 72) {
            delete s.stokkeband3;
          }
          text(' ');
          if (s.combat === 73) {
            delete s.stokkeband4;
          }
          text(' ');
          if (s.stokkeband1 >= 1 || s.stokkeband2 >= 1 || s.stokkeband3 >= 1 || s.stokkeband4 >= 1) {
            html(
              ' You have defeated one of the raider groups that are currently holding Fort Stokke.  <br><br>' +
                ' Their friends are close by, however, ready to defend their territory if you decide to advance further. <br>' +
                '<br><strong>Soldiers (Bandit faction):</strong><div class="red">-5.</div><br>',
            );
            s.faction.bandit.men -= 5;
          } else {
            html(
              ' You have defeated the last of the Fort Stokke raiders and freed southern Ikaanos from a menacing bandit threat. <br>' +
                '<br>',
            );
            s.famepoints += 11;
            t.infa = 0;
            if (s.stokkechar <= 3 || s.stokkechar === 5) {
              t.infa = 400;
            } else {
              t.infa = 600;
            }
            html('<strong>Influence:</strong>');
            el('div', { class: 'green' }, () => {
              text('+');
              show(t.infa, '_infa');
              text('.');
            });
            html(
              '<br><strong>Control (Ikaanos):</strong><div class="green">+1.</div><br><strong>' +
                'Soldiers (Bandit faction):</strong><div class="red">-5.</div><br><strong>' +
                'Strongholds cleared:</strong><div class="green">+1.</div><br><strong>Fame (Followers):</strong>',
            );
            el('div', { class: 'green' }, () => {
              text('+');
              show(s.famepoints, '$famepoints');
              text('.');
            });
            s.faction.bandit.men -= 5;
            s.mctraitfort += 1;
            s.speloot = 34;
            if (t.infa >= 1) {
              s.credit += t.infa;
            }
            s.faction.ikaanos.control += 1;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 74) {
          html(
            ' You have defeated the drug dealers and can freely roam the office building in search for loot and other goodies. <br>' +
              '<br><strong><em>Bandit faction troops decreased (-4)!</em></strong> ',
          );
          s.faction.bandit.men -= 4;
          text(' ');
          delete s.stokkeen1;
          text(' ');
        }
        text(' ');
        if (s.combat === 75) {
          text(' You have defeated the cultist monk and freed Stokke Hills of this highly unusual threat. ');
          delete s.stokkeen2;
          text(' ');
        }
        text(' ');
        if (s.combat === 76) {
          html(
            ' You have defeated The Red Belt and freed Stokke Hills from one of its many scourges. Your act will not go unnoticed! <br>' +
              '<br> Your <strong>Influence</strong> has increased (+50)! ',
          );
          s.credit += 50;
          text(' ');
          delete s.stokkeen3;
          text(' ');
        }
        text(' ');
        if (s.combat === 77) {
          text(' ');
          s.famepoints += 1;
          html(
            ' You have wiped out the entire Felton Gang – except for a horde of females and children that scurried out through a backdoor the moment they understood their men were losing. <br>' +
              '<br> Your <strong>Influence</strong> has increased (+150)! ',
          );
          s.credit += 150;
          text(' ');
          if (s.stokkeen4 >= 2) {
            html('<br><br>Your business venture with the Felton Gang will no longer provide any income! ');
          }
          html('<br><br><strong><em>Bandit faction troops decreased (-4)!</em></strong>');
          s.faction.bandit.men -= 4;
          html('<br><br>');
          delete s.stokkeen4;
        }
        text(' ');
        if (s.combat === 78) {
          html(
            ' The old man makes one last gurgling sound before finally drifting into the beyond – which he probably welcomes like a warm, soothing blanket. <br>' +
              '<br> Your <strong>Influence</strong> has increased (+5)! ',
          );
          s.credit += 5;
          text(' ');
          delete s.stokkeen5;
          text(' ');
        }
        text(' ');
        if (s.combat === 79) {
          html(
            ' The bandits are no more. <br><br>' +
              " You've cleared Ikaanos from a yet another group of menacing highwaymen. <br><br><strong><em>" +
              'Bandit faction troops decreased (-5)!</em></strong> ',
          );
          s.faction.bandit.men -= 5;
          text(' ');
          s.stokkeen6 = random(2, 5);
          text(' ');
          s.c79name = either(
            'The Rags',
            'The Defilers',
            "Rompin's Crew",
            'The Iron Jackals',
            'The Stokke Cocks',
            'The Black Vultures',
            'The Guttersnakes',
            'The Red Knives',
            "Kasey's Crackers",
            "Imogen's Crew",
            'The Hollow',
            'The Crimson Hounds',
            'The Sewer Rats',
            'The Blacktooth Gang',
            'Oden Raiders',
            'The Grinning Skulls',
            'The Bloodhounds',
            'The Carrion Crew',
            "The Bianchi's",
            'The Rusty Blades',
            'The Dead Hand',
            'The Slaggers',
            'The Night Crawlers',
            'The Iron Bastards',
            'The Dregs',
            'The Flesh Merchants',
            'The Ragged Kings',
            'The Black Fangs',
            'The Mire Rats',
            'The Chainbreakers',
            'The Gutterborn',
            'The Red Butchers',
            'The Bleeding Fists',
            'The Wasteland Scum',
            "Crow's Crew",
            'The Filth Collectors',
            'The Scrap Wolves',
            'The Crooked Brotherhood',
            'The Sump Rats',
            'The Pale Knives',
          );
          text(' ');
          s.c79focus = either(
            'bootlegging',
            'robbery',
            'kidnappings',
            'slave trafficking',
            'extortion',
            'child kidnapping',
            'protection rackets',
            'smuggling',
            'murder for fun',
            'drug trafficking',
            'illegal gambling',
            'weapons dealing',
            'slave hunters',
            'blackmail',
            'contract killings',
            'highway robbery',
            'grave robbing',
            'human trafficking',
            'counterfeit currency',
            'illegal prostitution',
            'cargo hijacking',
            'arms smuggling',
            'pit fighting',
            'kidnappings (nobles)',
            'assassinations',
            'burglary',
            'fencing stolen goods',
            'debt collection',
            'nanite smuggling',
            'underground slave auctions',
            'artifact theft',
            'child prostitution',
            'sabotage',
          );
          text(' ');
        }
        text(' ');
        if (s.combat === 80) {
          text(' ');
          s.famepoints += 1;
          text(
            ' You let out a loud sigh as you realize that you’ve survived a deadly confrontation with one of Ikaanos toughest soldiers. ',
          );
          delete s.wateryen1;
          text(' ');
        }
        text(' ');
        if (s.combat === 81) {
          text(' The kid has been defeated! ');
          delete s.wateryen2;
          text(' ');
        }
        text(' ');
        if (s.combat === 82) {
          text(' ');
          s.famepoints += 1;
          text(
            " You've destroyed the Fälth's once-distinguished company by defeating the two older brothers. They'll not be making any more mistakes now. ",
          );
          if (s.wateryen3 >= 2) {
            html('<br><br>Your business venture with the Fälths will no longer provide any income!');
          }
          text(' ');
          delete s.wateryen3;
          text(' ');
        }
        text(' ');
        if (s.combat === 83) {
          text(' The freebooter punk lies defeated in front of you, looking like a bloody sack of beets. ');
          s.wateryen4 = random(3, 5);
          text(' ');
        }
        text(' ');
        if (s.combat === 84) {
          text(' ');
          s.famepoints += 2;
          text(' The cyber punks and their minion lie defeated in front of you. Now where is that book? ');
          s.speloot = 10;
          text(' ');
        }
        text(' ');
        if (s.combat === 90) {
          text(" There's now one less slave trainer active in Ikaanos. Good riddance.  ");
          delete s.docksen1;
          text(' ');
        }
        text(' ');
        if (s.combat === 91) {
          text(' ');
          s.famepoints += 1;
          html(' <strong><em>Dockyard Punks faction troops decreased (-3)!</em></strong> ');
          s.dockpunks -= 3;
          text(' ');
          s.docksen2 = random(2, 6);
          text(' ');
          if (s.dockpunks <= 0) {
            html(
              '<br><br><em><strong>Faction eliminated!</strong></em><br><br> Your <strong>Influence</strong>' +
                ' has increased (+75)! ',
            );
            s.credit += 75;
            text(' ');
            delete s.docksen2;
          }
          text(' ');
        }
        text(' ');
        if (s.combat >= 95 && s.combat <= 99) {
          text(' ');
          if (s.combat === 95) {
            delete s.kaseyen1;
          }
          text(' ');
          if (s.combat === 96) {
            delete s.kaseyen2;
          }
          text(' ');
          if (s.combat === 97) {
            delete s.kaseyen3;
          }
          text(' ');
          if (s.combat === 98) {
            delete s.kaseyen4;
          }
          text(' ');
          if (s.combat === 99) {
            delete s.kaseyen5;
            s.kaseytrade = 1;
            s.famepoints += 1;
          }
          text(' ');
          if (s.kaseytrade !== 1) {
            text(' ');
            s.famepoints += 2;
            html(
              ' You have defeated the marines! Their comrades are close by, however, ready to defend their territory if you decide to advance further. <br>' +
                '<br><strong><em>Bandit faction troops decreased (-4)!</em></strong> ',
            );
            s.faction.bandit.men -= 4;
            text(' ');
          } else {
            html(
              " Kasey's Park is now freed from the Space Hulk's dominion. <br><br> Your <strong>Influence</strong>" +
                ' has increased (+200)! ',
            );
            s.credit += 200;
            s.speloot = 18;
            html('<br><br><strong><em>Bandit faction troops decreased (-4)!</em></strong>');
            s.faction.bandit.men -= 4;
            html("<br><br><strong>New business ventures available at Kasey's Park!</strong> ");
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 100) {
          text(' The smelly adventurer is no more! ');
          delete s.kaseyen6;
          text(' ');
        }
        text(' ');
        if (s.combat === 102) {
          text(
            " You have destroyed the slave handlers after a fierce fight on Kasey's Park's desolated streets. Unfortunately, most of their human goods fled while the combat was raging.  ",
          );
          delete s.kaseyen8;
          text(' ');
        }
        text(' ');
        if (s.combat === 101) {
          text(' ');
          s.kasey7roll = 1;
          html(
            " The cobbled stones lie covered in the blood from your two assailants. That's two brigands less roaming the outskirts of Kasey's Park. <br>" +
              '<br><strong><em>Bandit faction troops decreased (-2)!</em></strong>',
          );
          s.faction.bandit.men -= 2;
          s.kaseyen7 -= 2;
          html('<br><br>');
          if (s.kaseyen7 >= 1) {
            html(" <strong><em>Kasey' Park robbers sub-faction decreased (-2)!</em></strong> ");
          } else {
            html(
              ' <strong><em>Faction: "Kasey\'s Park robbers" has been destroyed!</em></strong><br><br> Your <strong>' +
                'Influence</strong> has increased (+75)! ',
            );
            s.credit += 75;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 103) {
          text(' ');
          s.famepoints += 1;
          text(" You have destroyed Gero Falkenstein's store. You can no longer invest in his business! ");
          delete s.kaseyen9;
          text(' ');
        }
        text(' ');
        if (s.combat === 106) {
          text(' ');
          s.swamptribe -= 4;
          text(' ');
          if (s.swamptribe >= 4) {
            text(' You have defeated yet another group of degenerate tribesmen. ');
          } else {
            text(
              ' You have defeated the last of the degenerate tribesmen! Only their feared leader, Jakoon Dalmar, also known as the Westside Swamp King, remains with his most trusted troops.  ',
            );
          }
          html(
            '<br><br><strong><em>Swamp tribe faction troops decreased (-4)!</em></strong><br><br><strong><em>' +
              'Bandit faction troops decreased (-4)!</em></strong> ',
          );
          s.faction.bandit.men -= 4;
          text(' ');
          if (s.swamptribe <= 3) {
            delete s.swamptribe;
          }
          text(' ');
          s.specialcombat = true;
          text(' ');
        }
        text(' ');
        if (s.combat === 108) {
          text(' ');
          s.famepoints += 2;
          html(
            ' You have defeated the swamp king and can claim whatever remains of his meager treasures! This area is now free from his dominion. <br>' +
              '<br><strong><em>Bandit faction troops decreased (-4)!</em></strong> ',
          );
          s.faction.bandit.men -= 4;
          text(' ');
          s.specialcombat = true;
          text(' ');
          delete s.swampking;
          text(' ');
        }
        text(' ');
        if (s.combat === 107) {
          text(
            ' The Walker farm has been destroyed, its smoldering ruins leaving a clear sign of what happens when someone stands in Mr. ',
          );
          show(s.pcLastName, '$pcLastName');
          text("'s way. ");
          s.specialcombat = true;
          html('<br><br><strong>Prosperity (Ikaanos):</strong><div class="red">-2.</div>');
          s.faction.ikaanos.prosp -= 2;
          delete s.walker;
        }
        text(' ');
        if (s.combat === 109) {
          text(' ');
          s.famepoints += 1;
          text(
            ' You have defeated Mr. Pai and his younger mistress and can now claim your reward at the Town Hall in Hamilton Square. ',
          );
          s.oldmonk = 4;
          text(' ');
        }
        text(' ');
        if (s.combat === 110) {
          text(' ');
          s.famepoints += 1;
          text(
            ' You have defeated Anders Lundqvist and his followers and can now claim your reward at the Town Hall in Hamilton Square. ',
          );
          s.anders = 3;
          text(' ');
        }
        text(' ');
        if (s.combat === 111) {
          text(' ');
          s.famepoints += 2;
          html(
            " You have defeated the Highwaymen of Preacher's Pond and saved the vendors of Redhaven from getting their businesses wrecked.  <br>" +
              '<br><strong>Journal updated!</strong><br><br><strong>Control (Ikaanos):</strong><div class="green">' +
              '+1.</div>',
          );
          s.faction.ikaanos.control += 1;
          s.pq[6] = 5;
        }
        text(' ');
        if (s.combat === 112) {
          text(' ');
          s.famepoints += 1;
          html(
            ' You have defeated the unknown persons who threatened you – on Hamilton Square of all places! <br>' +
              '<br>' +
              ' You are, however, forced to explain the incident to a crew of Skyguard policemen who rush the scene right after your fight is over. <br>' +
              '<br> A witness confirms your story, but the incident is not good for your <strong>' +
              'Influence (-40)</strong>! ',
          );
          if (t.genmerc !== undefined) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            html(" <em>Fucking assholes. Come on boss, let's go. We got a house to explore.</em>");
          }
          text(' ');
          s.credit -= 40;
          text(' ');
          addmins(30);
          text(' ');
          s.daycount += 5;
          text(' ');
        }
        text(' ');
        if (s.combat === 113) {
          text(' ');
          s.famepoints += 1;
          text(' You have defeated the charred abominations underneath the streets of Hamilton Square. ');
          if (s.cslot1 >= 1) {
            html('<br><br>');
            el('strong', {}, () => {
              show(s.cs1_name, '$cs1_name');
              text(':');
            });
            html(' <em>Oouch… What the fuck was that…?</em>');
          }
          text(' ');
          s.prowkill = true;
          text(' ');
        }
        text(' ');
        if (s.combat === 114) {
          text(' ');
          s.famepoints += 2;
          html(
            ' You have defeated the group of heavily armed highwaymen and can rummage through their belongings in search of stolen goods and high-end weaponry. <br>' +
              '<br><strong><em>Bandit faction troops decreased (-5)!</em></strong>',
          );
          s.faction.bandit.men -= 5;
          html('<br><br><strong>Control (Ikaanos):</strong><div class="green">+1.</div>');
          s.faction.ikaanos.control += 1;
          if (s.cslot1 >= 1 && s.cslot1 <= 49 && s.skillroll === 55) {
            html('<br><br>');
            el('strong', {}, () => {
              show(s.cs1_name, '$cs1_name');
            });
            html(': <em>Shit, that was intense!</em> ');
          }
          text(' ');
          if (s.cslot1 >= 1 && s.cslot1 <= 49 && s.skillroll === 56) {
            html('<br><br>');
            el('strong', {}, () => {
              show(s.cs1_name, '$cs1_name');
            });
            html(": <em>Yikes… Can't see the forest for all the gunsmoke!</em> ");
          }
          text(' ');
          if (s.cslot1 >= 1 && s.cslot1 <= 49 && s.skillroll === 57) {
            html('<br><br>');
            el('strong', {}, () => {
              show(s.cs1_name, '$cs1_name');
            });
            html(': <em>Good riddance. Fucking looters…</em> ');
          }
          text(' ');
          if (s.cslot1 >= 1 && s.cslot1 <= 49 && s.skillroll === 58) {
            html('<br><br>');
            el('strong', {}, () => {
              show(s.cs1_name, '$cs1_name');
            });
            html(': <em>Holy shit, that was a close call.</em> ');
          }
          text(' ');
          s.specialcombat = true;
          text(' ');
          s.darkhigh = 0;
          text(' ');
        }
        text(' ');
        if (s.combat === 115) {
          text(' ');
          s.famepoints += 3;
          html(
            ' You have defeated the large reptilian beast! <br><br>' +
              ' Charucks are famous for their tasty tail meat – the rest of the creature is either not worth salvaging, or too hard to take care of out here in the jungles by a limited crew. ',
          );
          s.coraloot2 = 3;
          text(' ');
        }
        text('  ');
        if (s.combat === 44 && s.action === 100 && s.enemy6_health !== undefined) {
          text(' ');
          s.raanaNeighbor.wallHealthV1669 = Math.max(0, s.enemy6_health);
          text(' ');
        }
        text(' ');
        if (s.combat >= 92 && s.combat <= 94) {
          setup.raanaLaraExpeditionCombatV1697();
        }
        text('   ');
        if (s.action === 99) {
          text(' ');
          if (s.combat === 44) {
            text(' You have defeated the Urban Titans defending the outer approach. ');
            s.raanaNeighbor.wall = 0;
            text(' ');
          }
          text(' ');
          if (s.combat === 45) {
            text(' You have defeated one of the Urban Titan squads inside the occupied property. ');
            s.raanaNeighbor.inner1 = 0;
            text(' ');
          }
          text(' ');
          if (s.combat === 46) {
            text(' You have defeated the second Urban Titan squad inside the occupied property. ');
            s.raanaNeighbor.inner2 = 0;
            text(' ');
          }
          text(' ');
          if (s.combat === 47) {
            text('  ');
            if (s.raanaLaraRoute === 'duel_second') {
              setup.raanaLaraLieutenantCapturesV1670();
            }
            text(' The First Titan and her final guard have been defeated.  ');
            setup.raanaLaraFinalizeVictoryV1670();
            text(' ');
            s.speloot = 35;
            text(' ');
          }
          text(' ');
          if (s.combat === 48) {
            text(' The Urban Titan ambush team has been destroyed. ');
            setup.raanaNeighborAfterAmbushVictoryV1604();
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.action === 100 && (s.combat === 47 || s.combat === 49)) {
          html('<center><h3>GAME OVER</h3></center>');
          t.gameover = true;
        }
        text(' ');
        if (s.action === 100 && s.combat === 48) {
          text('  ');
          s.raanaNeighbor.ambushPending = true;
          text(' ');
        }
        text(' ');
        if (s.combat === 116) {
          text(' ');
          s.famepoints += 1;
          text(' You have defeated the guards!  ');
          if (s.man2 === false) {
            text(' ');
            delete s.cguard1;
            text(' ');
            delete s.man2;
            text(' ');
          }
          text(' ');
          if (s.man2 === true) {
            text(' ');
            delete s.cguard2;
            text(' ');
            delete s.man2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 117) {
          text(' You have defeated the squadron of prison guards! ');
          delete s.cguard3;
          text(' ');
        }
        text(' ');
        if (s.combat === 118) {
          text(' You have defeated the squadron of prison guards! ');
          delete s.cguard4;
          text(' ');
        }
        text(' ');
        if (s.combat === 119) {
          text(' ');
          s.famepoints += 3;
          text(' You have defeated Commander Dixon Cider and cleared the prison camp from all guards! ');
          delete s.cguard5;
          text(' ');
        }
        text(' ');
        if (s.combat === 120) {
          text(' ');
          s.famepoints += 3;
          html(' You have bested the gargantuan creature! <br><br>');
          t.ran = random(1, 6);
          if (t.ran === 1 && s.masterwill <= 119) {
            html('Your <strong>WILLPOWER (+1)</strong> has increased! <br><br>');
            s.masterwill += 1;
          }
          text(' ');
          if (t.ran === 2 && s.masterdex <= 119 && s.mctraitmountain !== 100) {
            html('Your <strong>DEXTERITY (+1)</strong> has increased! <br><br>');
            s.masterdex += 1;
          }
          text(' ');
          if (t.ran === 2 && s.masterdex <= 79 && s.mctraitmountain >= 100) {
            html('Your <strong>DEXTERITY (+1)</strong> has increased! <br><br>');
            s.masterdex += 1;
          }
          text(' ');
          if (t.ran === 3 && s.ranged <= 99) {
            html('Your <strong>Ranged weapon skill (+1)</strong> has increased! <br><br>');
            s.ranged += 1;
          }
          text(
            ' Charucks are famous for their tasty tail meat – the rest of the creature is either not worth salvaging, or too hard to take care of out here in the jungles by a limited crew. ',
          );
          s.blackchar = random(4, 6);
          text(' ');
        }
        text(' ');
        if (s.combat === 121) {
          text(' ');
          s.famepoints += 3;
          html(' You have defeated the feral charuck!  <br><br>');
          t.ran = random(1, 6);
          if (t.ran === 1 && s.masterwill <= 119) {
            html('Your <strong>WILLPOWER (+1)</strong> has increased! <br><br>');
            s.masterwill += 1;
          }
          text(' ');
          if (t.ran === 2 && s.masterstrength <= 119) {
            html('Your <strong>STRENGTH (+1)</strong> has increased! <br><br>');
            s.masterstrength += 1;
          }
          text(' ');
          if (t.ran === 3 && s.ranged <= 99) {
            html('Your <strong>Ranged weapon skill (+1)</strong> has increased! <br><br>');
            s.ranged += 1;
          }
          text(
            ' These creatures are famous for their tasty tail meat – the rest of the reptilian carcass is either not worth salvaging, or too hard to take care of out here in the jungles by your limited crew. ',
          );
          s.blackchar2 = random(4, 6);
          text(' ');
        }
        text(' ');
        if (s.combat === 122) {
          text(' ');
          s.famepoints += 1;
          text(
            ' You have defeated the gate keepers and can move further into the camp if you want to take out their leader! ',
          );
          s.quest_reb = 3;
          text(' ');
        }
        text(' ');
        if (s.combat === 123) {
          text(' ');
          s.famepoints += 1;
          html(
            ' You have cleared the camp and can rummage through whatever stuff the raiders have procured during their lifetime. <br>' +
              '<br><strong>Journal updated and POI added!</strong> ',
          );
          s.quest_reb = 4;
          text(' ');
        }
        text(' ');
        if (s.combat === 124) {
          text(' ');
          s.famepoints += 3;
          html(
            ' The old charuck finally lies dead in front of you. <br><br>' +
              " You're now able to let Caitlin access the pool of water! ",
          );
        }
        text(' ');
        if (s.combat === 127) {
          text(' ');
          s.famepoints += 1;
          html(' The raiders of Ashbury Manor have been defeated and you can freely loot their camp. <br><br>');
          s.speloot = 16;
          delete s.amelattack;
        }
        text(' ');
        if (s.combat >= 128 && s.combat <= 130) {
          text(' ');
          s.famepoints += 1;
          html(
            ' You have defeated the group of raiders! <br><br><strong><em>' +
              'Bandit faction troops decreased (-4)!</em></strong> ',
          );
          s.faction.bandit.men -= 4;
          text(' ');
          s.specialcombat = true;
          text(' ');
          if (s.combat === 128) {
            delete s.ashraid1;
          }
          text(' ');
          if (s.combat === 129) {
            delete s.ashraid2;
          }
          text(' ');
          if (s.combat === 130) {
            delete s.ashraid3;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 133) {
          text(' ');
          s.famepoints += 1;
          text(' You have defeated your bounty and can claim the reward at Town Hall in Hamilton Square. ');
          t.randeyy = random(1, 4);
          text(' ');
          if (s.bh1[3] >= 7 && t.randeyy <= 2 && s.loothulc >= 1) {
            s.speloot = 19;
          }
          text(' ');
          if (s.saved >= 1) {
            html('<br><br>');
            t.ransay = random(1, 4);
            include('RanGirl');
            text(' ');
            if (s.saved === 1) {
              text(' ');
              el('strong', {}, () => {
                show(t.name, '_name');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.ransay === 1) {
                  text('Th… Thank you, Sir. Can I go back home now? Is this nightmare over?');
                }
                text(' ');
                if (t.ransay === 2) {
                  text(
                    "Thank you so much. I don’t know how I can pay you back… I'll spread the word of what you've done here, Mister.",
                  );
                }
                text(' ');
                if (t.ransay === 3) {
                  text('O… Oh, thank you, Mister. You saved my life.');
                }
                text(' ');
                if (t.ransay === 4) {
                  text('Is… Is that horrible man dead? He was… evil… He was the devil! Thank you, Mister…');
                }
                text(' ');
              });
              html(
                '<br><br> Your heroic deed of saving the young woman has earned you <strong>Influence (+20)</strong>' +
                  '! ',
              );
              s.credit += 20;
              text(' ');
            }
            text(' ');
            if (s.saved === 2) {
              html(
                ' The woman gets out from where she hid herself during the fight and falls to her knees in front of you.<br>' +
                  '<br>',
              );
              el('strong', {}, () => {
                show(t.name, '_name');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.ransay === 1) {
                  text('Thank you… What he did to me… I… I have no words… Now I can finally return home.');
                }
                text(' ');
                if (t.ransay === 2) {
                  text("You're my hero. Thank you! I'll spread the words of your kindness!");
                }
                text(' ');
                if (t.ransay === 3) {
                  text('I don’t know how to repay you, Sir. Thank you for saving me from this nightmare.');
                }
                text(' ');
                if (t.ransay === 4) {
                  text('You… you are a true hero of Ikaanos. Thank you, Sir!');
                }
                text(' ');
              });
              html('<br><br> Your heroic deed has earned you <strong>Influence (+20)</strong>! ');
              s.credit += 20;
              text(' ');
            }
            text(' ');
            if (s.saved === 4) {
              html(
                " The naked boy, who's definitely a prostitute, gets out from cover and hurries to take his clothes on. <br>" +
                  '<br><strong>Boy:</strong> ',
              );
              el('em', {}, () => {
                text(' ');
                if (t.ransay === 1) {
                  text("Ehm… Sorry, but I'll be on my way. I have nothing to do with that guy.");
                }
                text(' ');
                if (t.ransay === 2) {
                  text("I'm innocent, okay? I was never part of their gang. I'll be on my way.");
                }
                text(' ');
                if (t.ransay === 3) {
                  text("Great job… Guys. You.. Got him. Okay, I'll be on my way.");
                }
                text(' ');
                if (t.ransay === 4) {
                  text(
                    "Ehm… I'm just gonna get my pants here and then I'll be off. I… was never part of their gang, just so you now!",
                  );
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
            if (s.saved === 5) {
              html(
                " The two old women immediately jump to their feet after you've released them. The tallest of the two speaks out: <br>" +
                  '<br>',
              );
              el('strong', {}, () => {
                show(t.name, '_name');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.ransay === 1) {
                  text(
                    "Thanks, boys. I'm really happy you came. Can we go? We're not worth a jot on the slave market. That's the truth.",
                  );
                }
                text(' ');
                if (t.ransay === 2) {
                  text(
                    "Holy cows! Can we… go? Please. We'll spread the word. Swear to the holy God and the pope in Lake city! This will be known over all Ikka!",
                  );
                }
                text(' ');
                if (t.ransay === 3) {
                  text('Oh, sweet mother of Jesus. You saved us. Thank you, thank you!');
                }
                text(' ');
                if (t.ransay === 4) {
                  text(
                    'Has the Moons sent you? Is this real? Do we have our freedom? Oh thank the holy spheres! (overwhelming kisses)',
                  );
                }
                text(' ');
              });
              html('<br><br> Your heroic deed has earned you <strong>Influence (+20)</strong>! ');
              s.credit += 20;
              text(' ');
            }
            text(' ');
            if (s.saved === 6) {
              text(' The urchins were gone before even the first shot were fired.  ');
            }
            text(' ');
            if (s.saved === 7) {
              text(
                ' The entire crew of urchins were gone before their Master even fired his first shot. That also includes the adolescent girl that was sitting in his lap. ',
              );
              include('GirlCheck');
              text(' ');
              if (t.lovehere === true) {
                html('<br><br>');
                el('strong', {}, () => {
                  show(t.name, '_name');
                  text(':');
                });
                text(' ');
                el('em', {}, () => {
                  text(' ');
                  if (t.ransay === 1) {
                    text('Aww… Shit. My arm… Poor girl, did anyone see where she went?');
                  }
                  text(' ');
                  if (t.ransay === 2) {
                    text("That girl… She was familiar somehow. I've seen her in Marston Swamps. Fuck… My leg…");
                  }
                  text(' ');
                  if (t.ransay >= 3) {
                    text('Ouch… My arm. Did you see where that girl went? She was familiar somehow.');
                  }
                  text(' ');
                });
                text(' ');
                if (t.laikahere === true) {
                  html(
                    '<br><br><strong>Laika:</strong> <em>' +
                      "She was a Tuwa grape. That's what we call outskirt girls who cling to older city men.</em> ",
                  );
                }
                text(' ');
              }
              html('<br><br> Your heroic deed has earned you <strong>Influence (+10)</strong>! ');
              s.credit += 10;
              text(' ');
            }
            text(' ');
            if (s.saved === 8) {
              html(' <strong>Old man:</strong> ');
              el('em', {}, () => {
                text(' ');
                if (t.ransay === 1) {
                  text("Was that really necessary? Oh, crappers. I'll just go…");
                }
                text(' ');
                if (t.ransay === 2) {
                  text('And so, dear ');
                  show(s.bh1[0], '$bh1[0]');
                  text(' has met his destiny. This is just what I saw in my dream the other night. ');
                }
                text(' ');
                if (t.ransay === 3) {
                  text('And so… The Moon cycle is complete. A life ends. A new life begins…');
                }
                text(' ');
                if (t.ransay === 4) {
                  text("Ah! This is just what I saw in my dream. Good Lords… I'll need my bag…");
                }
                text(' ');
              });
              html(
                '<br><br>' +
                  " The old man suddenly scurries away before anyone's able to stop him, even if it's probably not worth the effort. ",
              );
            }
            text(' ');
            if (s.saved === 11) {
              html(
                ' The two young girls cling to each other like twins after the fight is over, looking at you with sad, watery eyes. One of them, who seems to be slightly older than the other, speaks out: <br>' +
                  '<br>',
              );
              el('strong', {}, () => {
                show(t.name, '_name');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.ransay === 1) {
                  text(
                    "Th… Thank you, Sir. Can we go? We're sisters. Our mother's probably been looking for us for weeks.",
                  );
                }
                text(' ');
                if (t.ransay === 2) {
                  text(
                    'Thank you, Sir. Thank you for saving us. That man.. he did… Such horrible things to us. Can we… Go? Back to our house?',
                  );
                }
                text(' ');
                if (t.ransay === 3) {
                  text(
                    "Me and my sister here are both very… thankful. I don’t know if there's anything we can do to pay you back, Sir? ",
                  );
                }
                text(' ');
                if (t.ransay === 4) {
                  text("You're a hero, Mister (sobbing)… Thank you! Thank you for saving us.");
                }
                text(' ');
              });
              html('<br><br> Your heroic deed has earned you <strong>Influence (+40)</strong>! ');
              s.credit += 40;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          delete s.saved;
          text(' ');
          delete s.prowlerbh;
          text(' ');
          s.onbh = 2;
          text(' ');
        }
        text(' ');
        if (s.combat === 137) {
          html(' You have defeated the lonely bandit girl! <br><br>');
          s.banditgirl = 6;
          html('<strong><em>Bandit faction troops decreased (-1)!</em></strong> ');
          s.faction.bandit.men -= 1;
          text(' ');
        }
        text(' ');
        if (s.combat === 138) {
          text(' ');
          s.famepoints += 1;
          html(
            ' You have defeated your enemies! <br><br><strong><em>Bandit faction troops decreased (-4)!</em>' +
              '</strong> ',
          );
          if (s.faction.ikaanos.control <= 19) {
            html('<br><br><strong>Control (Ikaanos):</strong><div class="green">+1</div>');
            s.faction.ikaanos.control += 1;
          }
          text(' ');
          if (s.facfight === 7 || s.facfight === 8) {
            html('<br><br>');
            el('em', {}, () => {
              text('May God bless you and your followers, Mr. ');
              show(s.pcLastName, '$pcLastName');
              text('!');
            });
            html('<br><br>');
            if (s.faction.christian.standing <= 14) {
              html(' Christianity <strong>Standing (+1)</strong> has increased! ');
              s.faction.christian.standing += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          s.faction.bandit.men -= 4;
          text(' ');
          if (s.facfight === 1) {
            s.facen.e1 = 0;
          }
          text(' ');
          if (s.facfight === 2) {
            s.facen.e2 = 0;
          }
          text(' ');
          if (s.facfight === 3) {
            s.facen.e3 = 0;
          }
          text(' ');
          if (s.facfight === 4) {
            s.facen.e4 = 0;
          }
          text(' ');
          if (s.facfight === 5) {
            s.facen.e5 = 0;
          }
          text(' ');
          if (s.facfight === 6) {
            s.facen.e6 = 0;
          }
          text(' ');
          if (s.facfight === 7) {
            s.facen.e7 = 0;
          }
          text(' ');
          if (s.facfight === 8) {
            s.facen.e8 = 0;
          }
          text(' ');
          if (s.facfight === 9) {
            s.facen.e9 = 0;
          }
          text(' ');
          if (s.facfight === 10) {
            s.facen.e10 = 0;
          }
          text(' ');
          if (s.facfight === 11) {
            s.facen.e11 = 0;
          }
          text(' ');
          if (s.facfight === 12) {
            s.facen.e12 = 0;
          }
          text(' ');
          if (s.facfight === 13) {
            s.facen.e13 = 0;
          }
          text(' ');
          if (s.facfight === 14) {
            s.facen.e14 = 0;
          }
          text(' ');
          if (s.facfight === 15) {
            s.facen.e15 = 0;
          }
          text(' ');
          if (s.facfight === 16) {
            s.facen.e16 = 0;
          }
          text(' ');
          if (s.facfight === 17) {
            s.facen.e17 = 0;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 139) {
          text(' ');
          s.famepoints += 1;
          html(' You have defeated your enemy! <br><br>');
          s.faction.bandit.men -= 2;
          html('<strong>Bandit faction troops decreased (-2)!</strong> ');
          delete s.swampen1;
          text(' ');
        }
        text(' ');
        if (s.combat === 140) {
          html(' You have defeated the mercenary! <br><br>');
          s.faction.bandit.men -= 1;
          html('<strong>Bandit faction troops decreased (-1)!</strong> ');
          delete s.swampen2;
          text(' ');
        }
        text(' ');
        if (s.combat === 141) {
          text(' ');
          s.famepoints += 1;
          html(' You have defeated the group of bandits! <br><br>');
          s.faction.bandit.men -= 3;
          html('<strong>Bandit faction troops decreased (-3)!</strong> ');
          delete s.swampen3;
          text(' ');
        }
        text(' ');
        if (s.combat === 142) {
          text(' ');
          s.famepoints += 1;
          html(' You have defeated the group of raiders! <br><br>');
          s.faction.bandit.men -= 3;
          html('<strong>Bandit faction troops decreased (-3)!</strong> ');
          delete s.swampen5;
          text(' ');
        }
        text(' ');
        if (s.combat === 143) {
          html(' You have defeated the group of vagrants! <br><br>');
          s.faction.bandit.men -= 3;
          html(
            '<strong>Bandit faction troops decreased (-3)!</strong><br><br> Your <strong>Standing (+2)</strong>' +
              ' toward the Orphanage has increased! ',
          );
          s.inve.orph.standing += 2;
          text(' ');
          delete s.swampen4;
          text(' ');
        }
        text(' ');
        if (s.combat === 144) {
          text(' ');
          s.famepoints += 1;
          html(' You have defeated the group of raiders! <br><br>');
          s.faction.bandit.men -= 3;
          html('<strong>Bandit faction troops decreased (-3)!</strong> ');
          if (s.seraf === 1) {
            delete s.serafight1;
          }
          text(' ');
          if (s.seraf === 2) {
            delete s.serafight2;
          }
          text(' ');
          if (s.seraf === 3) {
            delete s.serafight3;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 145) {
          text(' ');
          if (s.mobfight !== 9) {
            text(' ');
            s.famepoints += 1;
            text(' You have defeated a group of Carozza hoodlums!  ');
            s.faction.mob.men -= 5;
            html('<br><br><strong>Men (Carozza):</strong><div class="red">-5.</div>');
            if (s.mobfight === 1) {
              delete s.moben1;
            }
            if (s.mobfight === 2) {
              delete s.moben2;
            }
            if (s.mobfight === 3) {
              delete s.moben3;
            }
            if (s.mobfight === 4) {
              delete s.moben4;
            }
            if (s.mobfight === 5) {
              delete s.moben5;
            }
            if (s.mobfight === 6) {
              delete s.moben6;
            }
            if (s.mobfight === 7) {
              delete s.moben7;
            }
            if (s.mobfight === 8) {
              delete s.moben8;
            }
          } else {
            s.applaud = true;
            html(
              '<center> <div class="blink_me"><strong>HOUSE CAROZZA HAS BEEN DESTROYED!</strong></div>  </center>' +
                '<br><br> Your <strong>Influence (+2,000)</strong> has increased!<br><strong>' +
                '$185,500 added to Inventory!</strong><br><strong>Standing (Ikaanos):</strong><div class="green">' +
                '+10.</div><br><strong>Control (Ikaanos):</strong><div class="green">+15.</div><br><strong>' +
                'Power Value (Bandits):</strong><div class="red">-250.</div>',
            );
            s.famepoints += 5;
            delete s.moben9;
            s.firstmob = 2;
            s.faction.mob.state = 0;
            s.faction.ikaanos.control += 15;
            s.faction.ikaanos.standing += 10;
            s.faction.bandit.power -= 250;
            s.cash += 185500;
            s.credit += 2000;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 146) {
          text(' ');
          if (s.blackfight !== 1) {
            text(' ');
            s.famepoints += 2;
            text(" You've defeated a gang of Black Scorpion warriors! ");
          } else {
            html('<center><strong>CONGRATULATIONS!</strong><br><br> You have defeated The Black Scorpion! </center>');
            s.famepoints += 4;
            html('<br><br> Your <strong>Influence (+600)</strong> has increased! ');
            s.credit += 600;
            text(' ');
          }
          html('<br><br><strong><em>Bandit faction troops decreased (-4)!</em></strong> ');
          s.faction.bandit.men -= 4;
          text(' ');
          if (s.blackfight === 1) {
            delete s.raien1;
          }
          text(' ');
          if (s.blackfight === 2) {
            delete s.raien2;
          }
          text(' ');
          if (s.blackfight === 3) {
            delete s.raien3;
          }
          text(' ');
          if (s.blackfight === 4) {
            delete s.raien4;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 151) {
          text(' ');
          s.famepoints += 1;
          html(
            " Congratulations! You have defeated the vicious predator that's been terrorizing Kahill outpost! <br>" +
              '<br><div class="blink_me center"> <strong>TASK (The Terror) updated!</strong> </div>',
          );
          s.quest_baddy = 2;
        }
        text(' ');
        if (s.combat === 154) {
          text(' ');
          s.famepoints += 2;
          html(' You have defeated the arena champion and can claim your bounty at Kahill outpost! <br><br>');
          s.faction.bandit.men -= 1;
          html('<strong>Bandit faction troops decreased (-1)!</strong> ');
          s.quest_kah = 2;
          text(' ');
        }
        text(' ');
        if (s.combat === 155) {
          s.famepoints = 20;
          html(
            '<br><center><strong>Congratulations!</strong></center><br>' +
              ' You have defeated the legendary creature known as <em><strong>Goran-Ika</strong></em>! <br>' +
              ' Your <strong>Influence (+1,500)</strong> has increased!<br><strong>Fame (NPCs):</strong>' +
              '<div class="green">+20</div><br><strong>Standing (The Republic):</strong> +3. ',
          );
          s.credit += 1500;
          text(' ');
          s.faction.ikaanos.standing += 3;
          text(' ');
          s.terrormonster = 2;
          text(' ');
        }
        text(' ');
        if (s.combat === 156) {
          text(' ');
          s.famepoints += 1;
          html(
            ' You\'ve killed your target! <br><br><br><center>  <div class="blink_me"><strong>' +
              'JOURNAL UPDATED!</strong></div> </center>',
          );
        }
        text(' ');
        if (s.combat === 157) {
          text(' ');
          s.famepoints += 1;
          html(
            " You've killed the raiders that tried to ambush you inside Stokke Hills' old court house. After a quick search, you conclude that the house is empty – there's no A.H. here to meet you. <br>" +
              '<br>',
          );
          s.faction.bandit.men -= 3;
          html(
            '<strong>Bandit faction troops decreased (-3)!</strong><br><br><br><center>  <div class="blink_me">' +
              '<strong>Journal updated!</strong></div> </center>',
          );
          s.quest_ai = 8;
        }
        text(' ');
        if (s.combat === 160) {
          text(' ');
          s.famepoints += 2;
          html(
            " You've cut the head off the snake that's been poisoning southern Procoms for several years. <br>" +
              '<br> Your <strong>Influence (+400)</strong> has increased! <br><br>',
          );
          s.faction.bandit.men -= 4;
          html('<strong>Bandit faction troops decreased (-4)!</strong> ');
          s.credit += 400;
          text(' ');
          delete s.wroolbus;
          text(' ');
          s.killedkira = true;
          text(' ');
        }
        text(' ');
        if (s.combat === 161) {
          html('<center> <strong>You have defeated the punks of Stokke Hills!</strong> </center>');
          delete s.gooniesremain;
        }
        text(' ');
        if (s.combat === 162) {
          html(
            "<center> <strong>You have freed the Lakka Maar hills from Mr. Holmstrom's crew!</strong> </center>" +
              '<br><br><strong><em>Your Influence (+200) has increased!</em></strong><br><br>',
          );
          s.faction.bandit.men -= 3;
          html('<strong>Bandit faction troops decreased (-3)!</strong> ');
          s.credit += 200;
          text(' ');
          delete s.redsen1;
          text(' ');
        }
        text(' ');
        if (s.combat === 163) {
          html(
            '<center> <strong>You have defeated the youth that laid claim to Red River Hill!</strong> </center>' +
              '<br><br><strong><em>Your Influence (+20) has increased!</em></strong><br><br>',
          );
          s.faction.bandit.men -= 3;
          html('<strong>Bandit faction troops decreased (-3)!</strong> ');
          s.credit += 20;
          text(' ');
          delete s.redsen2;
          text(' ');
        }
        text(' ');
        if (s.combat === 165) {
          html('<center> <strong>The Urban Titans are no more!</strong> </center><br>');
          if (s.wopos === 25) {
            html(
              ' The poor people of Redhaven view you as their hero after this magnificent feat. <br><br><strong>' +
                'Standing (Redhaven):</strong><div class="green">+15.</div>',
            );
            s.faction.red.standing += 15;
            html('<br>');
          }
          text(' ');
          if (s.wopos === 40) {
            html(
              " Mr. Folcroe, although disturbed by the mess caused by blazing bullets and plasma shots, are eternally grateful for ridding Ikaanos from The Scourge of Crow's End. <br>" +
                '<br><strong>Mr. Folcroe:</strong> <em>' +
                'Thank you, Sir. Thank you for saving my family from these barbarians.</em><br><br><strong>' +
                'Standing (Ikaanos):</strong><div class="green">+1.</div>',
            );
            s.faction.ikaanos.standing += 1;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 166) {
          html(
            "<center> <strong>You have defeated Bud Walton's bullies!</strong> </center><br><br> Bud's <strong>" +
              'Affection (+30)</strong> toward you has increased! ',
          );
          if (s.npc.av30.traitatt >= 95) {
            s.npc.av30.traitatt = 95;
          }
          if (s.cs1_girlid === 30) {
            s.cs1_aff += 30;
          }
          if (s.cs2_girlid === 30) {
            s.cs2_aff += 30;
          }
          if (s.cs3_girlid === 30) {
            s.cs3_aff += 30;
          }
          if (s.cs4_girlid === 30) {
            s.cs4_aff += 30;
          }
          html(
            '<br><br><strong>Bud:</strong> <em>' +
              "Yeah, assholes! Better think twice before messin' with Budmeister. Thanks bro. I owe you a beer for this. </em>" +
              '<br><br>',
          );
          s.faction.bandit.men -= 3;
          html('<strong>Bandit faction troops decreased (-3)!</strong> ');
          s.quest_bud = 2;
          text(' ');
        }
        text(' ');
        if (s.combat === 169) {
          html(
            '<center> <strong>YOU HAVE DEFEATED TUNER JACKSON!</strong> </center><br><br><strong><em>' +
              'You can now claim your reward at Town Hall (Hamilton Square)!</em></strong> ',
          );
          s.tuner = 2;
          text(' ');
        }
        text(' ');
        if (s.combat === 170) {
          html('<center> <strong>You have defeated a team of space marines!</strong> </center><br><br>');
          s.faction.ikaanos.men -= 5;
          html('<strong>Ikaanos faction troops decreased (-5)!</strong> ');
          if (s.msfight === 1) {
            delete s.msg1;
          }
          text(' ');
          if (s.msfight === 2) {
            delete s.msg2;
          }
          text(' ');
          if (s.msfight === 3) {
            delete s.msg3;
          }
          text(' ');
          if (s.msfight === 4) {
            delete s.msg4;
          }
          text(' ');
          if (s.msfight === 5) {
            delete s.msg5;
          }
          text(' ');
          if (s.msfight === 6) {
            delete s.msg6;
          }
          text(' ');
          if (s.msfight === 7) {
            delete s.msg7;
          }
          text(' ');
          if (s.msfight === 8) {
            delete s.msg8;
          }
          text(' ');
          if (s.msfight === 9) {
            delete s.msg9;
          }
          text(' ');
          if (s.msfight === 10) {
            delete s.msg10;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 171) {
          html(
            '<center> <strong>You have defeated the infamous warlord know as Ryker Holes!</strong> </center><br>' +
              '<br>',
          );
          s.faction.bandit.men -= 5;
          html('<strong>Bandit faction troops decreased (-5)!</strong> ');
          s.quest_skye = 6;
          text(' ');
        }
        text(' ');
        if (s.combat === 175) {
          text(' ');
          if (s.pallen !== 10) {
            html('<center> <strong>You have defeated the republic troops!</strong> </center><br><br>');
            s.faction.ikaanos.men -= 5;
            html('<strong>Ikaanos faction troops decreased (-5)!</strong> ');
          }
          text(' ');
          if (s.pallen === 10) {
            if (s.effect === true) {
              text(' ');
              audio('complete', 'volume', 0.8, 'play');
              text(' ');
            }
            html(
              '<center> <div class="blink_me"> <strong>FACTION DESTROYED!</strong> </div> </center><br>' +
                ' The Second Republic of Ikaanos has been obliterated! <br><br><li><strong>' +
                'New faction created:</strong> <div class="red">Rogue Republic</div>.</li><li><strong>' +
                'New faction created:</strong> <div class="green">The Third Republic of Ikaanos</div>.</li><li>' +
                '<strong>Faction removed:</strong> Freedom Alliance.</li>',
            );
            s.faction.ikaanos.state = 2;
            s.faction.ikaanos.power = s.faction.rebel.power;
            s.faction.ikaanos.power += 2000;
            s.faction.ikaanos.men = s.faction.rebel.men;
            s.faction.ikaanos.men += 1500;
            s.faction.rr = {
              state: 1,
              men: 1450,
              power: 4500,
              focus: 1,
              money: 147540,
              leader: 'Kentucky Adler',
              other: 1,
              standing: 0,
              standfill: 0,
            };
          }
          text(' ');
          if (s.pallen === 2) {
            delete s.palen1;
          }
          text(' ');
          if (s.pallen === 3) {
            delete s.palen2;
          }
          text(' ');
          if (s.pallen === 4) {
            delete s.palen3;
          }
          text(' ');
          if (s.pallen === 5) {
            delete s.palen4;
          }
          text(' ');
          if (s.pallen === 6) {
            delete s.palen5;
            s.quest_aria = 15;
          }
          text(' ');
          if (s.pallen === 9) {
            delete s.msg9;
          }
          text(' ');
          if (s.pallen === 10) {
            delete s.msg10;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 177) {
          el('center', {}, () => {
            if (s.dengic === 3) {
              text(' ');
              if (s.effect === true) {
                text(' ');
                audio('complete', 'volume', 0.8, 'play');
                text(' ');
              }
              html(
                ' <strong>CONGRATULATIONS!<br><br> You have defeated The Thunder King! </strong><br><br>' +
                  " Your <strong>Influence (+2,000)</strong> has increased!<br> Chancellor Aria's <strong>" +
                  'Affection (+5)</strong> toward you has increased! ',
              );
              s.npc.av11.masterlove += 5;
              text(' ');
              s.credit += 2000;
              text(' ');
            } else {
              html(' <strong>You have defeated a group of Dengi Marauders!</strong> ');
            }
          });
          if (s.dengic === 1) {
            delete s.dengi1;
          }
          if (s.dengic === 2) {
            delete s.dengi2;
          }
          if (s.dengic === 3) {
            delete s.dengi3;
          }
        }
        text(' ');
        if (s.combat === 178) {
          if (s.effect === true) {
            text(' ');
            audio('complete', 'volume', 0.8, 'play');
            text(' ');
          }
          el('center', {}, () => {
            html(
              '<strong>CONGRATULATIONS!<br><br> You have defeated Rembar Wittley (loyalist commander)! </strong>' +
                "<br><br> Your <strong>Influence (+2,000)</strong> has increased!<br> Chancellor Aria's <strong>" +
                'Affection (+5)</strong> toward you has increased!<br><li><strong>Power (Rogue Republic):</strong>' +
                ' <div class="red">-800</div></li>',
            );
            s.faction.rr.power -= 800;
            s.npc.av11.masterlove += 5;
            s.credit += 2000;
          });
          delete s.loyalist1;
        }
        text(' ');
        if (s.combat === 179) {
          text(' ');
          if (s.avefight <= 2) {
            text(' You have successfully defeated a group of Yoshida guards! ');
          } else {
            html(' <strong>You have killed Major Yoshida and freed Zapin Fields from his dominion!</strong>');
            s.quest_ave = 3;
            html('<br><br>');
            include('MissionComp');
            html('<br><br><center><strong>NEW LOCATION UNLOCKED!</strong><br><em>(Zapin Fields)</em></center>');
          }
          text(' ');
          if (s.avefight === 1) {
            delete s.aveen1;
          }
          text(' ');
          if (s.avefight === 2) {
            delete s.aveen2;
          }
          text(' ');
          if (s.avefight === 3) {
            delete s.aveen3;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 182) {
          text(' The horrible insects are no more! ');
          if (s.wopos === 150) {
            text(' ');
            s.erynwasp = 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 183) {
          html(
            '<center> <strong> You have destroyed The Void Seekers! </strong> </center><br> Your <strong>' +
              'WILLPOWER (+1)</strong> has increased! ',
          );
          s.masterwill += 1;
          text(' ');
        }
        text(' ');
        if (s.combat === 184) {
          html(
            '<center> <strong> You have defeated the Void Beast! </strong> </center><br><br> Your <strong>' +
              'WILLPOWER (+5)</strong> has increased! ',
          );
          s.masterwill += 5;
          text(' ');
          s.voidbeastdef = true;
          text(' ');
        }
        text(' ');
        if (s.combat === 185) {
          el('center', {}, () => {
            el('strong', {}, () => {
              text(' You have defeated ');
              show(s.interro_spec, '$interro_spec');
              text("'s old comrades! ");
            });
          });
          html('<br><div class="blink_me"> <strong>8,600 dollars added to Inventory (old stash)!</strong> </div>');
          s.cash += 8600;
          s.take = 1;
        }
        text(' ');
        if (s.combat === 186) {
          el('center', {}, () => {
            if (s.silfgo === 5) {
              text(' ');
              if (s.effect === true) {
                text(' ');
                audio('complete', 'volume', 0.8, 'play');
                text(' ');
              }
              html(
                ' <strong>CONGRATULATIONS!<br><br>' +
                  ' You have defeated Dolcaar and are now the owner of Silfren mine! </strong><br><br> Your <strong>' +
                  'Influence (+1,000)</strong> has increased!<br>',
              );
              s.credit += 1000;
            } else {
              html(' <strong>You have defeated a group of Silfren mine guards!</strong> ');
            }
          });
          if (s.silfgo === 1) {
            delete s.silfen1;
          }
          if (s.silfgo === 2) {
            delete s.silfen2;
          }
          if (s.silfgo === 3) {
            delete s.silfen3;
          }
          if (s.silfgo === 4) {
            delete s.silfen4;
          }
          if (s.silfgo === 5) {
            delete s.silfen5;
          }
        }
        text(' ');
        if (s.combat === 188) {
          text(' ');
          if (s.watchfinal === true) {
            html(
              ' You have defeated the raider king of Marston Watchtower! <br><br><strong><em>' +
                'Bandit faction troops decreased (-1)!</em></strong> ',
            );
            s.faction.bandit.men -= 1;
            text(' ');
          } else {
            html(' You have defeated the group of raiders and can now access Marston Watch Tower! <br><br>');
            s.quest_guard = 1;
            html('<strong><em>Bandit faction troops decreased (-4)!</em></strong> ');
            s.faction.bandit.men -= 4;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 189) {
          html(
            ' You have defeated the two guards! <br><br>' +
              ' They seem to have been carrying a large amount of stolen Merchandise and cash, that are now yours to claim. <br>' +
              '<br><strong><em>Bandit faction troops decreased (-2)!</em></strong> ',
          );
          s.faction.bandit.men -= 2;
          text(' ');
        }
        text(' ');
        if (s.combat === 190) {
          el('center', {}, () => {
            if (s.dengif === 99) {
              text(' ');
              if (s.effect === true) {
                text(' ');
                audio('complete', 'volume', 0.8, 'play');
                text(' ');
              }
              html(
                ' <strong>CONGRATULATIONS!<br>' +
                  ' You have defeated Azuk "The Destroyer" and freed Ikaanos from the dengi scourge! </strong><br>' +
                  '<div class="tex9px"><br></div> Your <strong>Influence (+100,000)</strong> has increased!<br><strong>' +
                  'Fame (Followers):</strong><div class="green">+150.</div><br><strong>Standing (Republic):</strong>' +
                  '<div class="green">+8.</div><br><strong>New Trait gained:</strong> Defender of Ikaanos. ',
              );
              s.mctraitdefender = 100;
              text(' ');
              s.faction.ikaanos.standing += 8;
              text(' ');
              s.speloot = 21;
              text(' ');
              s.credit += 100000;
              text(' ');
              s.famepoints = 150;
              text(' ');
              delete s.dengi2en99;
              text(' ');
              delete s.dengif;
              text(' ');
              s.quest_dengi = 10;
              text(' ');
              delete s.dengi2en1;
              text(' ');
              delete s.dengi2en2;
              text(' ');
              delete s.dengi2en3;
              text(' ');
              delete s.dengi2en4;
              text(' ');
              delete s.dengi2en5;
              text(' ');
              delete s.dengi2en6;
              text(' ');
              delete s.dengi2en7;
              text(' ');
              delete s.dengi2en8;
              text(' ');
              delete s.dengi2en9;
              text(' ');
              delete s.dengi2en10;
              text(' ');
              delete s.dengi2en11;
              text(' ');
              delete s.dengi2en12;
              text(' ');
              delete s.dengi2en13;
              text(' ');
              delete s.dengi2en14;
              text(' ');
              delete s.dengi2en15;
              text(' ');
              delete s.dengi2en16;
              text(' ');
              delete s.dengi2en17;
              text(' ');
              delete s.dengi2en18;
              text(' ');
              delete s.dengi2en19;
              text(' ');
              delete s.dengi2en20;
              text(' ');
            } else {
              text(' ');
              if (s.warpoints === undefined) {
                text(' ');
                s.warpoints = 0;
                text(' ');
              }
              text(' ');
              s.warpoints += 1;
              html(
                ' <strong>You have defeated a group of dengi marauders!</strong><br><br> Your <strong>' +
                  'Influence (+100)</strong> has increased! <br><br><strong>Dengi tribe (warriors):</strong>' +
                  '<div class="red">-5.</div>',
              );
              s.dengi_men -= 5;
              html('<br><strong>Fame (Followers):</strong><div class="green">+5.</div>');
              s.famepoints = 5;
              html('<br><strong>War supplies (Town Hall):</strong><div class="green">+1.</div>');
              if (s.dengibook === true && s.dengibook2 === undefined) {
                s.speloot = 22;
              }
              s.credit += 100;
            }
          });
          if (s.dengif === 1) {
            delete s.dengi2en1;
          }
          if (s.dengif === 2) {
            delete s.dengi2en2;
          }
          if (s.dengif === 3) {
            delete s.dengi2en3;
          }
          if (s.dengif === 4) {
            delete s.dengi2en4;
          }
          if (s.dengif === 5) {
            delete s.dengi2en5;
          }
          if (s.dengif === 6) {
            delete s.dengi2en6;
          }
          if (s.dengif === 7) {
            delete s.dengi2en7;
          }
          if (s.dengif === 8) {
            delete s.dengi2en8;
          }
          if (s.dengif === 9) {
            delete s.dengi2en9;
          }
          if (s.dengif === 10) {
            delete s.dengi2en10;
          }
          if (s.dengif === 11) {
            delete s.dengi2en11;
          }
          if (s.dengif === 12) {
            delete s.dengi2en12;
          }
          if (s.dengif === 13) {
            delete s.dengi2en13;
          }
          if (s.dengif === 14) {
            delete s.dengi2en14;
          }
          if (s.dengif === 15) {
            delete s.dengi2en15;
          }
          if (s.dengif === 16) {
            delete s.dengi2en16;
          }
          if (s.dengif === 17) {
            delete s.dengi2en17;
          }
          if (s.dengif === 18) {
            delete s.dengi2en18;
          }
          if (s.dengif === 19) {
            delete s.dengi2en19;
          }
          if (s.dengif === 20) {
            delete s.dengi2en20;
          }
        }
        text('  ');
        if (s.combat === 191) {
          text(' ');
          if (s.newen === 1) {
            html(
              " You have defeated Coiban's crew, who can no longer harass merchants travelling through South Ikaanos. <br>" +
                '<br> Your <strong>Influence (+60)</strong> has increased! <br><br><strong><em>' +
                'Bandit faction troops decreased (-4)!</em></strong> ',
            );
            s.faction.bandit.men -= 4;
            text(' ');
            s.credit += 60;
            text(' ');
            s.coibanen = true;
            text(' ');
          }
          text(' ');
          if (s.newen === 2) {
            text(
              " You have defeated the frenzied woman, who's lying dead on the street in a pool of her own blood. She's thrown her satchel on the sidewalk. It seems to contain a pair glass bottles and a note of some kind. ",
            );
          }
          text(' ');
          if (s.newen === 3) {
            text(
              ' You have defeated the wrool cat alpha and can now claim your reward over at the magistrate office in South Redhaven. ',
            );
            s.quest_reds = 10;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text('  ');
          if (s.newen === 4 || s.newen === 5) {
            text(' ');
            if (s.newen === 4) {
              text('You have defeated the menace that was occupying this location!');
            }
            text(' ');
            if (s.newen === 5) {
              text('You have defeated the group of men guarding this location!');
            }
            text(' ');
            s.adpos2 = 6;
            text(' ');
            s.justcombat = s.newen;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 193) {
          html(
            ' You have defeated Lt. Masters! <br><br>' +
              " You quickly recognize the cases stolen from the Bank of Ikaanos inside the marines' primitive building. ",
          );
          include('GirlCheck');
          text(' ');
          if (t.genmerc !== undefined) {
            html('<br><br>');
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            html(" <em>Alright, let's grab the stuff and head back ASAP.</em> ");
          }
          text(' ');
          s.quest_armand = 13;
          text(' ');
          delete s.mastersdef;
          text(' ');
        }
        text(' ');
        if (s.combat === 194) {
          text(' ');
          if (s.quest_ellen === 4) {
            html(
              ' You have cleared the building and destroyed the forgery ring operating in Procoms. <br><br><strong>' +
                'Ellen:</strong> <em>' +
                "We did it! Let's grab all their notes and leave this place before a patrol arrives – or even worse, the Muslim militia. They must've heard the gunshots.</em>" +
                ' ',
            );
            s.quest_ellen = 5;
            text(' ');
          }
          text(' ');
          if (s.quest_ellen === 3) {
            html(
              ' You have defeated the guards and can now attack the main building! <br><br><strong>Ellen:</strong>' +
                ' <em>Move! We have to take them out!</em> ',
            );
            s.quest_ellen = 4;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 197) {
          html(
            ' You have defeated a crew of Red River Pirates! <br><br><strong>Soldiers (Bandit faction):</strong>' +
              '<div class="red">-5.</div><br><strong>Influence:</strong><div class="green">+150.</div>',
          );
          if (s.lakewar >= 2 && s.lakewar <= 7 && s.warpoints <= 24) {
            s.warpoints += 1;
            html('<br><strong>War supplies (Town Hall):</strong><div class="green">+1.</div>');
          }
          text(' ');
          if (s.lossroll <= 5) {
            t.ran = random(1, 9);
            html('<br><br><strong>Captain:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text("That was a close call. I'll have the engines booted up in 30 minutes, ");
                show(s.mctitle, '$mctitle');
                text('.');
              }
              text(' ');
              if (t.ran === 2) {
                text(
                  "These waters ain't what they used to be. I'll have the ship ready in 30 minutes. Gotta check for leaks.",
                );
              }
              text(' ');
              if (t.ran === 3) {
                text("They damaged one of our generators. I'll have it back up in 30 minutes, ");
                show(s.mctitle, '$mctitle');
                text('. Keep a lookout for more pirates.');
              }
              text(' ');
              if (t.ran === 4) {
                text("We'll be ready to sail in 30 minutes or so, ");
                show(s.mctitle, '$mctitle');
                text('. Just need to check the ship.');
              }
              text(' ');
              if (t.ran === 5) {
                text("One less pirate ship to worry about. These waters ain't safe anymore.");
              }
              text(' ');
              if (t.ran === 6) {
                text(
                  "I'll send someone out from Hamah who can salvage their hull. Engines should be ready to go in about 30 minutes, Sir. Just need to check nothing's broken.",
                );
              }
              text(' ');
              if (t.ran === 7) {
                text(
                  "Close call, Sir. Alright. I'll have our ship ready in 30 minutes. Gotta inspect the hull before we sail.",
                );
              }
              text(' ');
              if (t.ran === 8) {
                text("We'll be ready to set sail in 30 minutes, ");
                show(s.mctitle, '$mctitle');
                text('. Just need to do an inspection run and see if there are any leaks.');
              }
              text(' ');
              if (t.ran === 9) {
                text(
                  "We've been hit. The hull's leaking. I got some men who're repairing it but we need another 30 minutes before this boat can sail again.",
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
          s.credit += 150;
          text(' ');
          s.faction.bandit.men -= 5;
          text(' ');
          if (s.piratefight === 1) {
            delete s.pirate1;
          }
          text(' ');
          if (s.piratefight === 2) {
            delete s.pirate2;
          }
          text(' ');
          if (s.piratefight === 3) {
            delete s.pirate3;
          }
          text(' ');
          if (s.piratefight === 4) {
            delete s.pirate4;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 199 && s.neen >= 5 && s.neen <= 9) {
          text(' You’ve defeated a squad of insurgent soldiers. ');
          if (s.neen === 5) {
            delete s.smrfight1;
          }
          text(' ');
          if (s.neen === 6) {
            delete s.smrfight2;
          }
          text(' ');
          if (s.neen === 7) {
            delete s.smrfight3;
          }
          text(' ');
          if (s.neen === 8) {
            delete s.smrfight4;
          }
          text(' ');
          if (s.neen === 9) {
            delete s.smrfight5;
          }
          text(' ');
          if (
            s.smrfight1 === undefined &&
            s.smrfight2 === undefined &&
            s.smrfight3 === undefined &&
            s.smrfight4 === undefined &&
            s.smrfight5 === undefined
          ) {
            html('<br><br>');
            s.quest_smr = 54;
            include('Journal');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 199 && s.neen >= 11 && s.neen <= 12) {
          text(' ');
          if (s.neen === 11) {
            text('You’ve defeated a squad of insurgent soldiers.');
          } else {
            html('<center><strong>CONGRATULATIONS!<br>You have defeated Ohio Adler!</strong></center>');
            s.missioncomp = true;
          }
          text(' ');
          if (s.neen === 11) {
            delete s.smrfinal1;
          }
          text(' ');
          if (s.neen === 12) {
            delete s.smrfinal2;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 199 && s.neen >= 13 && s.neen <= 14) {
          html(
            ' You’ve defeated a squad of Margrave Zealots. <br><br><strong><em>' +
              'Bandit faction troops decreased (-4)!</em></strong> ',
          );
          s.faction.bandit.men -= 4;
          text(' ');
          if (s.neen === 13) {
            delete s.encatho2;
          }
          text(' ');
          if (s.neen === 14) {
            delete s.encatho2b;
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 199 && s.neen === 15) {
          html(
            ' You have defeated Ken Brayden and laid waste to his business empire. <br><br><strong><em>' +
              'Bandit faction troops decreased (-4)!</em></strong>',
          );
          s.faction.bandit.men -= 4;
          html('<br><br> Your <strong>Influence (-2,000)</strong> has decreased! ');
          s.credit -= 2000;
          html(
            '<br><br><strong>Standing (House Carozza):</strong><div class="red">-3.</div><br><br><strong>' +
              "Jasper's Ring added to Inventory!</strong> ",
          );
          s.quest_catho4 = 5;
          text(' ');
          s.killedken = true;
          text(' ');
          s.faction.mob.standing -= 3;
          text(' ');
        }
        text(' ');
        if (s.combat === 199 && s.neen >= 18 && s.neen <= 20) {
          text(' You’ve defeated a group of elite zealots! ');
          if (s.crusadego === 1) {
            delete s.ironsilf1;
          }
          text(' ');
          if (s.crusadego === 2) {
            delete s.ironsilf2;
          }
          text(' ');
          if (s.crusadego === 3) {
            delete s.ironsilf3;
          }
          text(' ');
          if (s.crusadego === 3) {
            html(
              '<br><br><center> <div class="center green blink_me"> <strong>THE CRUSADE ENDS IN TRIUMPH!</strong>' +
                ' </div> </center><br><br>',
            );
            if (s.faction.christian.standing <= 49) {
              el('strong', {}, () => {
                html('Standing (Catholics): <div class="green">+2.</div>');
                s.faction.christian.standing += 1;
                html('<br>');
              });
            }
            text(' ');
            if (s.faction.christian.power <= 980) {
              el('strong', {}, () => {
                html('Power (Catholics): <div class="green">+20.</div>');
                s.faction.christian.power += 20;
                html('<br>');
              });
            }
            text(' ');
            if (s.faction.moon.power >= 400) {
              el('strong', {}, () => {
                html('Power (CTM): <div class="red">-100.</div>');
                s.faction.moon.power -= 100;
                html('<br>');
              });
            }
            html(' <strong>Completed crusades:</strong><div class="green">+1.</div>');
            s.ironcrusades += 1;
            s.irontask1 = 1;
          }
          text(' ');
          delete s.crusadego;
          text(' ');
          t.showcrusade = true;
          text(' ');
        }
        text(' ');
        if (s.combat === 199 && s.neen === 23) {
          html(
            ' You have defeated the Red Guards! <br><br><strong><em>CTM faction troops decreased (-4)!</em>' +
              '</strong>',
          );
          s.faction.moon.men -= 4;
          html(
            '<br><br><strong>Unfortunately,</strong>' +
              ' the moment the Red Guards attacked you, a vailing alarm went off and the adjacent rooms were sealed off by two massive, impenetrable blast doors. You have no other option than to return back to the surface. <br>' +
              '<br><div class="blink_me"> <center> <strong>QUEST FAILED!<br> (The Saint) </strong> </center> </div>',
          );
          s.quest_catho11 = 6;
          s.siren = true;
        }
        text(' ');
        if (s.combat === 199 && s.neen === 24) {
          html(
            ' You have defeated a group of CTM zealots! <br><br><strong><em>' +
              'CTM faction troops decreased (-5)!</em></strong> ',
          );
          s.faction.moon.men -= 5;
          text(' ');
          if (s.goctm === 1) {
            s.ctmen1 = 3;
          }
          text(' ');
          if (s.goctm === 2) {
            s.ctmen2 = 3;
          }
          text(' ');
          if (s.goctm === 3) {
            s.ctmen3 = 3;
          }
          text(' ');
          if (s.ctmen1 !== 1 && s.ctmen2 !== 1 && s.ctmen3 !== 1) {
            s.quest_catho11 = 12;
            html('<br><br>');
            include('Journal');
            html('<br>');
          }
          text(' ');
        }
        text(' ');
        if (s.combat === 199 && s.neen === 27) {
          html(
            '<center> <strong>CONGRATULATIONS!</strong> </center><br>' +
              " A deafening roar fills the courtyard of Odensborg as you're declared the victor!  <br><br>" +
              '<div class="blink_me"> <strong>New title gained:</strong> Hall Warden of Odensborg. </div><br>' +
              ' After Rune Sigvardsson is carried away by a group of tendstim-equipped healers, Jarl Hjalmarsson walks up toward you. He raises your arm and declares: <br>' +
              '<br><strong>Jarl:</strong> ',
          );
          el('em', {}, () => {
            text('We have a new Hall Warden, ');
            show(s.pcFirstName, '$pcFirstName');
            text(' ');
            show(s.pcLastName, '$pcLastName');
            text(
              ', our oath-brother from Redhaven. May the halls of Odensborg sing songs about this day, for it is a glorious one!',
            );
          });
          html('<br><br><strong>Standing (Aesir Tribe):</strong><div class="green">+2.</div>');
          s.faction.viking.standing += 2;
          s.quest_aeslevel = 1;
        }
        text('  ');
        if (s.combat === 199 && s.neen >= 31 && s.neen <= 50) {
          html(
            ' You have honored The Wolf Oath and defeated your target! <br><br>' +
              ' Head back to Odensborg to claim your reward.  ',
          );
          if (s.quest_aes4task1 === 15) {
            text(' ');
            t.ran = random(1, 6);
            text(' ');
            if (t.ran === 1 && s.masterwill <= 119) {
              html('<br><br> Your <strong>WILLPOWER (+1)</strong> has increased!');
              s.masterwill += 1;
            }
            text(' ');
            if (t.ran === 2 && s.masterdex <= 119 && s.mctraitmountain !== 100) {
              html('<br><br> Your <strong>DEXTERITY (+1)</strong> has increased!');
              s.masterdex += 1;
            }
            text(' ');
            if (t.ran === 2 && s.masterdex <= 79 && s.mctraitmountain >= 100) {
              html('<br><br> Your <strong>DEXTERITY (+1)</strong> has increased! ');
              s.masterdex += 1;
            }
            text(' ');
            if (t.ran === 3 && s.ranged <= 99) {
              html('<br><br>Your <strong>Ranged weapon skill (+1)</strong> has increased! ');
              s.ranged += 1;
            }
            text(' ');
          }
          if (s.quest_aes4task1 <= 3) {
            text(' ');
            t.score = 20;
            text(' ');
          }
          if (s.quest_aes4task1 <= 5 || s.quest_aes4task1 === 8) {
            t.score = 30;
            text(' ');
          }
          if (s.quest_aes4task1 === 6) {
            text(' ');
            t.score = 30;
            text(' ');
          }
          if (s.quest_aes4task1 === 7) {
            t.score = 40;
            text(' ');
            s.famepoints += 1;
            text(' ');
          }
          if (s.quest_aes4task1 >= 9 && s.quest_aes4task1 <= 11) {
            text(' ');
            t.score = 50;
            text(' ');
            s.famepoints += 1;
            text(' ');
          }
          if (s.quest_aes4task1 === 12) {
            t.score = 80;
            text(' ');
            s.famepoints += 2;
            text(' ');
          }
          if (s.quest_aes4task1 === 13 || s.quest_aes4task1 === 14) {
            text(' ');
            t.score = 60;
            text(' ');
            s.famepoints += 2;
            text(' ');
          }
          if (s.quest_aes4task1 === 15) {
            t.score = 120;
            s.famepoints += 3;
            text(' ');
          }
          html('<br><br><strong>Wolf Oath Standing:</strong> +');
          show(t.score, '_score');
          text('. ');
          s.quest_aes4score += t.score;
          text('  ');
          s.quest_aes4task3 += 1;
          text('  ');
          s.quest_aes4 = 2;
          text('  ');
          delete s.quest_aes4timer;
          text(' ');
          delete s.quest_aes4task1;
          text(' ');
        }
        text('  ');
        if (s.combat === 199 && s.neen === 51) {
          text(
            ' You have defeated the soldiers guarding the gates of Marston Fort and can now advance deeper into the fortress. ',
          );
          s.famepoints += 1;
          text(' ');
          delete s.marsband4;
          text(' ');
          delete s.marstonwall;
          text(' ');
        }
        text('  ');
        if (s.combat === 199 && s.neen === 52) {
          text(
            ' You have defeated the soldiers guarding the gates of Fort Stokke and can now advance deeper into the fortress. ',
          );
          s.famepoints += 1;
          text(' ');
          delete s.stokkeband5;
          text(' ');
          delete s.stokkewall;
          text(' ');
        }
        text('  ');
        if (s.combat === 199 && s.neen === 52) {
          text(
            ' You have defeated the soldiers guarding the gates of Fort Stokke and can now advance deeper into the fortress. ',
          );
        }
        text('  ');
        if (s.combat === 199 && s.neen === 60) {
          html(
            ' After a fierce confrontation, you emerge victorious against the raiders, leaving your attackers lying among the rocks and vegetation of the canyon. <br>' +
              '<br><strong>Soldiers (Bandit faction):</strong><div class="red">-4.</div>',
          );
          s.faction.bandit.men -= 4;
        }
        text('  ');
        if (s.famepoints >= 0) {
          text(' ');
          for (t.fame of values(s.npc)) {
            text(' ');
            if (t.fame.dayblock === 999) {
              text(' ');
              if (t.fame.warfame === undefined) {
                t.fame.warfame = 0;
              }
              text(' ');
              t.fame.warfame += s.famepoints;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          delete s.famepoints;
          text(' ');
        }
        text(' ');
        if (
          s.combat <= 39 &&
          s.combat !== 10 &&
          s.combat !== 11 &&
          s.combat !== 16 &&
          s.combat !== 17 &&
          s.combat !== 13 &&
          s.combat !== 4 &&
          s.combat !== 19
        ) {
          text(' ');
          if (s.descroll3 <= 1) {
            text(
              'Everything around you is silent except a gurgling sound coming from a heap of what was once your enemy.',
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('Your ears are still ringing, but everything around you have turned dead silent. ');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              'Your nostrils fill up with the smell of blood as your body begins to wind down from the adrenaline-soaked combat. ',
            );
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('You let out a loud sigh as you realize that you’ve survived the deadly confrontation. ');
          }
          text(' ');
          if (s.descroll3 >= 5) {
            text('The field of combat turns silent. You can only hear the sound of your pounding heart.');
          }
          text(' ');
        }
        html('<br><br>');
      }
      text(' ');
    }
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (s.masterhealth <= 0 && s.specialcombat !== true) {
        text(' ');
        if (s.descroll4 === 1) {
          text(
            "You've taken several wounds that require urgent medical attention. Fortunately, you conclude that they are not fatal.",
          );
        }
        text(' ');
        if (s.descroll4 === 2) {
          text(
            "You're in serious pain after taking multiple hits to your abdomen. You tend to the most severe wounds and conclude that you're not mortally wounded.",
          );
        }
        text(' ');
        if (s.descroll4 === 3) {
          text(
            ' The pain numbs your entire world. After treating your most acute injuries, you conclude that all your organs are fortunately still intact. ',
          );
        }
        text(' ');
        if (s.descroll4 >= 4) {
          text(
            "You have a broken arm and several minor cuts and bruises that are painful but not fatal. After stabilizing the arm, you're able to get on your feet and survey the situation around you.",
          );
        }
        html('<br><br>');
        if (s.descroll3 <= 1) {
          text(' ');
          if (s.diff <= 2) {
            html(' Your <strong>STRENGTH (-2)</strong> has decreased!');
            s.masterstrength -= 2;
            text(' ');
          } else if (s.masterstrength >= 100) {
            html(
              ' Your <strong>STRENGTH (-12)</strong>' +
                ' has significantly decreased due to permanent muscle tissue damage!',
            );
            s.masterstrength -= 12;
            text(' ');
          } else {
            html(' Your <strong>STRENGTH (-5)</strong> has decreased!');
            s.masterstrength -= 5;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(' ');
          if (s.diff <= 2) {
            html(' Your <strong>BEAUTY (-1)</strong> has decreased!');
            s.masterbeauty -= 1;
            text(' ');
          } else {
            html(
              " You have also sustained a nasty wound that'll never heal properly. Your <strong>" +
                'Beauty (-5)</strong> has decreased!',
            );
            s.masterbeauty -= 5;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(' ');
          if (s.diff <= 2) {
            html(' Your <strong>STAMINA (-3)</strong> has decreased!');
            s.masterstamina -= 2;
            text(' ');
          } else if (s.masterstamina >= 100) {
            html(' Your <strong>STAMINA (-12)</strong> has greatly decreased due to a collapsed lung!');
            s.masterstamina -= 12;
            text(' ');
          } else {
            html(' Your <strong>STAMINA (-5)</strong> has decreased!');
            s.masterstamina -= 5;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 === 4) {
          text(' ');
          if (s.diff <= 2) {
            html(' Your <strong>Melee skill (-3)</strong> has decreased due to damaged neural pathways.');
            s.melee -= 3;
            text(' ');
          } else if (s.melee >= 100) {
            html(
              ' Your <strong>Melee skill (-12)</strong>' +
                ' has greatly decreased due to permanently damaged neural pathways.',
            );
            s.melee -= 12;
            text(' ');
          } else {
            html(' Your <strong>Melee skill (-5)</strong> has decreased due to severe neural damage!');
            s.melee -= 5;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll3 >= 5) {
          text(' ');
          if (s.diff <= 2) {
            html(' Your <strong>DEXTERITY (-3)</strong> has decreased due to damaged tendons.');
            s.masterdex -= 3;
            text(' ');
          } else if (s.masterdex >= 100) {
            html(
              ' Your <strong>DEXTERITY (-12)</strong>' +
                ' has greatly decreased due to permanently damaged tendons and connective tissue. ',
            );
            s.masterdex -= 12;
            text(' ');
          } else {
            html(' Your <strong>DEXTERITY (-5)</strong> has decreased due to severe tendon damage!');
            s.masterdex -= 5;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.stampoints >= 8) {
          s.stampoints = 8;
        }
        text(' ');
        if (s.masterdex <= 9 || s.masterstrength <= 9) {
          text(' You’re permanently crippled and need to focus on physical training before entering combat again!');
        }
        text(' ');
        if (s.loot >= 1 && s.action === 100 && t.noloot !== true) {
          s.descroll4 = random(10, 900);
          if (s.descroll4 >= s.cash) {
            s.descroll4 = s.cash;
          }
          if (s.descroll4 === s.cash && s.cash >= 800) {
            s.descroll4 -= 500;
          }
          if (t.massloot === true) {
            text(' ');
            s.descroll4 = random(1000, 20000);
            text('  ');
            if (s.descroll4 >= s.cash) {
              s.descroll4 = s.cash;
            }
            text(' ');
          }
          s.cash -= s.descroll4;
          html("<br><br> You're also relieved from some of your money ");
          el('strong', {}, () => {
            text('(-$');
            print(setup.formatNumber(s.descroll4));
            text(')');
          });
          text('.  ');
        }
        text(' ');
        s.masterhealth = 2;
        text(' ');
        s.daycount += 5;
        text(' ');
        addmins(30);
        html('<br><br>');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (s.action2 === true) {
    text(' ');
    if (s.looted !== true) {
      text(' ');
      s.descroll = random(1, 10);
      text(' ');
      for (t.com of values(s.npc)) {
        text(' ');
        if (t.com.dayblock === 999) {
          text(' ');
          if (t.com.battles === undefined) {
            t.com.battles = 0;
          }
          text(' ');
          t.com.battles += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.diff >= 3 && s.descroll >= 1) {
        s.descroll -= 1;
      }
      text(' ');
      if (s.diff === 1 && s.descroll >= 1) {
        s.descroll += 1;
      }
      text(' ');
      s.wploot1 = -1;
      text(' ');
      s.wploot2 = -1;
      text(' ');
    }
    text(' ');
    if (s.enemy1_state === 0) {
      text(' ');
      if (s.descroll >= 5) {
        text(' ');
        if (s.enemy1_weapon === 'crossbow') {
          s.wploot1 = 1;
        }
        text(' ');
        if (s.enemy1_weapon === 'pistol') {
          s.wploot1 = 2;
        }
        text(' ');
        if (s.enemy1_weapon === 'shotgun') {
          s.wploot1 = 3;
        }
        text(' ');
        if (s.enemy1_weapon === 'rifle') {
          s.wploot1 = 4;
        }
        text(' ');
        if (s.enemy1_weapon === 'fists') {
          s.wploot1 = -1;
        }
        text(' ');
        if (s.enemy1_weapon === 'knife') {
          s.wploot1 = 5;
        }
        text(' ');
        if (s.enemy1_weapon === 'sword') {
          s.wploot1 = 6;
        }
        text(' ');
        if (s.enemy1_weapon === 'staff') {
          s.wploot1 = 7;
        }
        text(' ');
        if (s.enemy1_weapon === 'sledge') {
          s.wploot1 = 8;
        }
        text(' ');
        if (s.enemy1_weapon === 'revolver') {
          s.wploot1 = 9;
        }
        text(' ');
        if (s.enemy1_weapon === 'automaticrifle') {
          s.wploot1 = 10;
        }
        text(' ');
        if (s.enemy1_weapon === 'coil') {
          s.wploot1 = 11;
        }
        text(' ');
        if (s.enemy1_weapon === 'plasma') {
          s.wploot1 = 12;
        }
        text(' ');
        if (s.enemy1_weapon === 'powerkatana') {
          s.wploot1 = 13;
        }
        text(' ');
        if (s.enemy1_weapon === 'prifle') {
          s.wploot1 = 14;
        }
        text(' ');
        if (s.enemy1_weapon === 'gsword') {
          s.wploot1 = 15;
        }
        text(' ');
        if (s.enemy1_weapon === 'waki') {
          s.wploot1 = 16;
        }
        text(' ');
        if (s.enemy1_weapon === 'spear') {
          s.wploot1 = 17;
        }
        text(' ');
        if (s.enemy1_weapon === 'rifle50') {
          s.wploot1 = 18;
        }
        text(' ');
        if (s.enemy1_weapon === 'gaxe') {
          s.wploot1 = 19;
        }
        text(' ');
        if (s.enemy1_weapon === 'r55') {
          s.wploot1 = 20;
        }
        text(' ');
        if (((s.combat >= 44 && s.combat <= 48) || (s.combat >= 92 && s.combat <= 94)) && s.enemy1_weapon === 'gl') {
          s.wploot1 = 21;
        }
        text(' ');
        if (
          ((s.combat >= 44 && s.combat <= 48) || (s.combat >= 92 && s.combat <= 94)) &&
          s.enemy1_weapon === 'cybercannon'
        ) {
          s.wploot1 = 22;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.enemy2_state === 0) {
      text(' ');
      if (s.descroll >= 9) {
        text(' ');
        if (s.enemy2_weapon === 'crossbow') {
          s.wploot1 = 1;
        }
        text(' ');
        if (s.enemy2_weapon === 'pistol') {
          s.wploot1 = 2;
        }
        text(' ');
        if (s.enemy2_weapon === 'shotgun') {
          s.wploot1 = 3;
        }
        text(' ');
        if (s.enemy2_weapon === 'rifle') {
          s.wploot1 = 4;
        }
        text(' ');
        if (s.enemy2_weapon === 'fists') {
          s.wploot1 = -1;
        }
        text(' ');
        if (s.enemy2_weapon === 'revolver') {
          s.wploot1 = 9;
        }
        text(' ');
        if (s.enemy2_weapon === 'knife') {
          s.wploot1 = 5;
        }
        text(' ');
        if (s.enemy2_weapon === 'sword') {
          s.wploot1 = 6;
        }
        text(' ');
        if (s.enemy2_weapon === 'staff') {
          s.wploot1 = 7;
        }
        text(' ');
        if (s.enemy2_weapon === 'sledge') {
          s.wploot1 = 8;
        }
        text(' ');
        if (s.enemy2_weapon === 'automaticrifle') {
          s.wploot1 = 10;
        }
        text(' ');
        if (s.enemy2_weapon === 'coil') {
          s.wploot1 = 11;
        }
        text(' ');
        if (s.enemy2_weapon === 'plasma') {
          s.wploot1 = 12;
        }
        text(' ');
        if (s.enemy2_weapon === 'powerkatana') {
          s.wploot1 = 13;
        }
        text(' ');
        if (s.enemy2_weapon === 'prifle') {
          s.wploot1 = 14;
        }
        text(' ');
        if (s.enemy2_weapon === 'gsword') {
          s.wploot1 = 15;
        }
        text(' ');
        if (s.enemy2_weapon === 'waki') {
          s.wploot1 = 16;
        }
        text(' ');
        if (s.enemy2_weapon === 'spear') {
          s.wploot1 = 17;
        }
        text(' ');
        if (s.enemy2_weapon === 'rifle50') {
          s.wploot1 = 18;
        }
        text(' ');
        if (s.enemy2_weapon === 'gaxe') {
          s.wploot1 = 19;
        }
        text(' ');
        if (s.enemy2_weapon === 'r55') {
          s.wploot1 = 20;
        }
        text(' ');
        if (((s.combat >= 44 && s.combat <= 48) || (s.combat >= 92 && s.combat <= 94)) && s.enemy2_weapon === 'gl') {
          s.wploot1 = 21;
        }
        text(' ');
        if (
          ((s.combat >= 44 && s.combat <= 48) || (s.combat >= 92 && s.combat <= 94)) &&
          s.enemy2_weapon === 'cybercannon'
        ) {
          s.wploot1 = 22;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.enemy3_state === 0) {
      text(' ');
      if (s.descroll === 4 || s.descroll === 3 || s.descroll >= 9) {
        text(' ');
        if (s.enemy3_weapon === 'crossbow') {
          s.wploot2 = 1;
        }
        text(' ');
        if (s.enemy3_weapon === 'pistol') {
          s.wploot2 = 2;
        }
        text(' ');
        if (s.enemy3_weapon === 'shotgun') {
          s.wploot2 = 3;
        }
        text(' ');
        if (s.enemy3_weapon === 'rifle') {
          s.wploot2 = 4;
        }
        text(' ');
        if (s.enemy3_weapon === 'fists') {
          s.wploot2 = -1;
        }
        text(' ');
        if (s.enemy3_weapon === 'knife') {
          s.wploot2 = 5;
        }
        text(' ');
        if (s.enemy3_weapon === 'sword') {
          s.wploot2 = 6;
        }
        text(' ');
        if (s.enemy3_weapon === 'staff') {
          s.wploot2 = 7;
        }
        text(' ');
        if (s.enemy3_weapon === 'sledge') {
          s.wploot2 = 8;
        }
        text(' ');
        if (s.enemy3_weapon === 'revolver') {
          s.wploot2 = 9;
        }
        text(' ');
        if (s.enemy3_weapon === 'automaticrifle') {
          s.wploot2 = 10;
        }
        text(' ');
        if (s.enemy3_weapon === 'coil') {
          s.wploot2 = 11;
        }
        text(' ');
        if (s.enemy3_weapon === 'plasma') {
          s.wploot2 = 12;
        }
        text(' ');
        if (s.enemy3_weapon === 'powerkatana') {
          s.wploot2 = 13;
        }
        text(' ');
        if (s.enemy3_weapon === 'prifle') {
          s.wploot2 = 14;
        }
        text(' ');
        if (s.enemy3_weapon === 'gsword') {
          s.wploot2 = 15;
        }
        text(' ');
        if (s.enemy3_weapon === 'waki') {
          s.wploot2 = 16;
        }
        text(' ');
        if (s.enemy3_weapon === 'spear') {
          s.wploot2 = 17;
        }
        text(' ');
        if (s.enemy3_weapon === 'rifle50') {
          s.wploot2 = 18;
        }
        text(' ');
        if (s.enemy3_weapon === 'gaxe') {
          s.wploot2 = 19;
        }
        text(' ');
        if (s.enemy3_weapon === 'r55') {
          s.wploot2 = 20;
        }
        text(' ');
        if (((s.combat >= 44 && s.combat <= 48) || (s.combat >= 92 && s.combat <= 94)) && s.enemy3_weapon === 'gl') {
          s.wploot2 = 21;
        }
        text(' ');
        if (
          ((s.combat >= 44 && s.combat <= 48) || (s.combat >= 92 && s.combat <= 94)) &&
          s.enemy3_weapon === 'cybercannon'
        ) {
          s.wploot2 = 22;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.enemy4_state === 0) {
      text(' ');
      if (s.descroll === 10) {
        text(' ');
        if (s.enemy4_weapon === 'crossbow') {
          s.wploot2 = 1;
        }
        text(' ');
        if (s.enemy4_weapon === 'pistol') {
          s.wploot2 = 2;
        }
        text(' ');
        if (s.enemy4_weapon === 'shotgun') {
          s.wploot2 = 3;
        }
        text(' ');
        if (s.enemy4_weapon === 'rifle') {
          s.wploot2 = 4;
        }
        text(' ');
        if (s.enemy4_weapon === 'fists') {
          s.wploot2 = -1;
        }
        text(' ');
        if (s.enemy4_weapon === 'revolver') {
          s.wploot2 = 9;
        }
        text(' ');
        if (s.enemy4_weapon === 'knife') {
          s.wploot2 = 5;
        }
        text(' ');
        if (s.enemy4_weapon === 'sword') {
          s.wploot2 = 6;
        }
        text(' ');
        if (s.enemy4_weapon === 'staff') {
          s.wploot2 = 7;
        }
        text(' ');
        if (s.enemy4_weapon === 'sledge') {
          s.wploot2 = 8;
        }
        text(' ');
        if (s.enemy4_weapon === 'automaticrifle') {
          s.wploot2 = 10;
        }
        text(' ');
        if (s.enemy4_weapon === 'coil') {
          s.wploot2 = 11;
        }
        text(' ');
        if (s.enemy4_weapon === 'plasma') {
          s.wploot2 = 12;
        }
        text(' ');
        if (s.enemy4_weapon === 'powerkatana') {
          s.wploot2 = 13;
        }
        text(' ');
        if (s.enemy4_weapon === 'prifle') {
          s.wploot2 = 14;
        }
        text(' ');
        if (s.enemy4_weapon === 'gsword') {
          s.wploot2 = 15;
        }
        text(' ');
        if (s.enemy4_weapon === 'waki') {
          s.wploot2 = 16;
        }
        text(' ');
        if (s.enemy4_weapon === 'spear') {
          s.wploot2 = 17;
        }
        text(' ');
        if (s.enemy4_weapon === 'rifle50') {
          s.wploot2 = 18;
        }
        text(' ');
        if (s.enemy4_weapon === 'gaxe') {
          s.wploot2 = 19;
        }
        text(' ');
        if (s.enemy4_weapon === 'r55') {
          s.wploot2 = 20;
        }
        text(' ');
        if (((s.combat >= 44 && s.combat <= 48) || (s.combat >= 92 && s.combat <= 94)) && s.enemy4_weapon === 'gl') {
          s.wploot2 = 21;
        }
        text(' ');
        if (
          ((s.combat >= 44 && s.combat <= 48) || (s.combat >= 92 && s.combat <= 94)) &&
          s.enemy4_weapon === 'cybercannon'
        ) {
          s.wploot2 = 22;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.tookmarsc === undefined) {
      text(" You're able to find the following items of value after surveying the area. ");
    }
    text(' ');
    if (s.combat === 76 && s.offslave === undefined) {
      html(
        '<br><br>' +
          " Your former enemy's sex slave is too broken to even make an attempt at fleeing the scene. She's up for grabs.  ",
      );
      s.enemy2 = 'Sex Slave';
      text(' ');
      s.enemy2_id = 219;
      text(' ');
      s.nuslgirl += 1;
      s.capnamefemale.push(s.enemy2);
      s.capfemaleid.push(s.enemy2_id);
      text('  ');
      s.descroll5 = 1;
      text(' ');
      s.offslave = true;
      text(' ');
    }
    text(' ');
    if (s.takeeff === true) {
      html(
        '<br><br><strong>Captured slave added!</strong><br><br><strong>' +
          'Rope (x1) has been removed from your Inventory!</strong> ',
      );
      delete s.takeeff;
      text(' ');
      s.takensl += 1;
      text(' ');
    }
    text(' ');
    if (s.dengibook2 === 1) {
      html(
        '<br><br>' +
          " In the backpack of OPPORTUNIST, who's a surprisingly normal human, you find an interesting notebook. <br>" +
          '<br>',
      );
      s.missiontake = true;
      html('<div class="blink_me"><strong>Diary of Helmut Kohl added to Library!</strong></div>');
      s.dengibook2 = 2;
    }
    text(' ');
    if (s.tookpelt === true) {
      html('<br><br>');
      if (s.survival <= 14) {
        s.peltgive -= 5;
      }
      if (s.survival >= 60) {
        s.peltgive += 2;
      }
      if (s.survival >= 100) {
        s.peltgive += 2;
      }
      if (s.mctraitwild >= 100) {
        text(' ');
        s.peltgive += 2;
        text(' ');
      }
      if (
        s.survival <= 59 &&
        (s.cs1_survival >= 80 || s.cs2_survival >= 80 || s.cs3_survival >= 80 || s.cs4_survival >= 80)
      ) {
        s.peltgive += 2;
        text(' ');
      }
      el('strong', {}, () => {
        text('Pelts (x');
        show(s.peltgive, '$peltgive');
        text(') added to Inventory!');
      });
      text(' ');
      if (s.peltgive >= 1) {
        s.pelts += s.peltgive;
      }
      text(' ');
      delete s.peltgive;
      text(' ');
      delete s.tookpelt;
      text(' ');
    }
    text(' ');
    if (s.tooktailmeat === true) {
      html('<br><br>');
      t.giveth = 6;
      if (s.survival <= 14) {
        t.giveth -= 1;
      }
      if (s.survival >= 60) {
        t.giveth += 1;
      }
      if (s.survival >= 100) {
        t.giveth += 2;
      }
      if (s.mctraitwild >= 100) {
        text(' ');
        t.giveth += 2;
        text(' ');
      }
      if (s.combat === 155 || (s.combat === 199 && s.neen === 42)) {
        t.giveth += 2;
      }
      if (
        s.survival <= 59 &&
        (s.cs1_survival >= 80 || s.cs2_survival >= 80 || s.cs3_survival >= 80 || s.cs4_survival >= 80)
      ) {
        t.giveth += 2;
        text(' ');
      }
      html('<strong>Charuck Tail Meat (x_giveth) added to Inventory!</strong> ');
      if (t.giveth >= 1) {
        s.tailmeat += t.giveth;
      }
      text(' ');
      delete s.tooktailmeat;
      text(' ');
    }
    text(' ');
    if (s.tookmarsc === 1) {
      text(' ');
      t.randes = random(1, 10);
      text(' ');
      t.spe1 = random(1, 5);
      text(' ');
      t.spe2 = random(1, 5);
      text(' ');
      t.spe3 = random(1, 4);
      text(' ');
      t.spe4 = random(-5, 5);
      text(' ');
      t.spe5 = random(0, 1);
      text(' ');
      t.golde = random(4, 20);
      text(' ');
      t.dura = random(-2, 20);
      text(' ');
      t.mats = random(0, 1);
      text(' ');
      t.fasteners = random(1, 20);
      text(' ');
      t.wood = random(1, 20);
      text(' ');
      t.steel = random(1, 20);
      text(' ');
      t.merch = random(-5, 25);
      text(' ');
      t.money = random(1000, 2500);
      text('  ');
      if (s.wopos === 65) {
        text(' ');
        if (s.marschar === 2) {
          text('  ');
          t.spe10 = random(1, 6);
          text(' ');
          t.spe11 = random(0, 3);
          text(' ');
          t.spe2 = 0;
          text(' ');
        }
        text(' ');
        if (s.marschar === 4) {
          text('  ');
          t.spe11 = random(0, 4);
          text(' ');
          t.mats = 0;
          text(' ');
        }
        text(' ');
        if (s.marschar >= 3) {
          text(' ');
          t.spe1 += 1;
          text(' ');
          t.spe3 += 1;
          text(' ');
          t.spe4 += 1;
          text(' ');
          t.spe5 += random(1, 2);
          text(' ');
          t.golde += 6;
          text(' ');
          t.dura += 6;
          text(' ');
          t.money += 1500;
          text(' ');
        }
        text('  ');
      } else {
        text(' ');
        if (s.stokkechar === 5) {
          t.merch += random(25, 400);
          t.golde += random(0, 10);
        }
        text('  ');
        if (s.stokkechar === 4) {
          t.merch += random(15, 40);
          text(' ');
          t.spe2 = 0;
          t.spe6 = 0;
        }
        text(' ');
        if (s.stokkechar === 6) {
          t.spe6 = random(-2, 1);
          t.golde += random(2, 15);
          t.spe5 += random(2, 10);
        }
        text(' ');
        if (s.stokkechar === 7) {
          t.spe6 = random(-1, 1);
          t.golde += random(2, 20);
        }
        text(' ');
      }
      html(
        ' After breaking through one of the storage rooms inside the fortress, you uncover a hidden cache of interesting goods.<br>' +
          '<br>',
      );
      el('strong', {}, () => {
        text(' ');
        if (t.spe1 >= 2) {
          html('Rifles (x_spe1) added to Inventory!<br>');
          s.ownrifle += t.spe1;
        }
        text(' ');
        if (t.spe2 >= 2) {
          html('.50 cal Rifles (x_spe2) added to Inventory!<br>');
          s.own50c += t.spe2;
        }
        text(' ');
        if (t.spe3 >= 3) {
          html('Energy cells (x_spe3) added to Inventory!<br>');
          s.aenergy += t.spe3;
        }
        text(' ');
        if (t.spe4 >= 1) {
          html('Golden necklaces (x_spe4) added to Inventory!<br>');
          s.ownnecklace3 += t.spe4;
        }
        text(' ');
        if (t.spe5 >= 1) {
          html('Tendstims (x_spe5) added to Inventory!<br>');
          s.ownstimb += t.spe5;
        }
        text(' ');
        if (t.spe6 >= 1) {
          html('Plasma Rifle added to Inventory!<br>');
          s.ownplasma += 1;
        }
        text(' ');
        if (t.spe10 >= 1) {
          html('Slave collars (x_spe10) added to Inventory!<br>');
          s.owncollar += t.spe10;
        }
        text(' ');
        if (t.spe11 >= 1) {
          html('Hakusan harnesses (x_spe11) added to Inventory!<br>');
          s.ownhakusan += t.spe11;
        }
        text(' ');
        if (t.dura >= 1) {
          html('Durasteel (x_dura) added to Inventory!<br>');
          s.durasteel += t.dura;
        }
        text(' ');
        if (t.mats >= 1) {
          html('Materials (x_fasteners Fasteners, x_wood Wood and x_steel Steel) added to Inventory!<br>');
          s.wood += t.wood;
          s.connect += t.fasteners;
          s.steel += t.steel;
        }
        text(' ');
        if (t.merch >= 1) {
          html('Merchandise (x_merch) added to Inventory!<br>');
          s.swag += t.merch;
        }
        html(' Gold (x_golde) added to Inventory!<br> Cash ($');
        print(setup.formatNumber(t.money));
        html(') added to Inventory!<br>');
      });
      text('  ');
      if (s.wopos === 65) {
        text(' ');
        if (t.genmerc !== undefined && t.genmerc !== 'Bud' && t.budhere !== true) {
          html('<br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.randes === 1) {
              text(
                "Ahh… Valuables taken from the innocent citizens of Westside. Now it's ours… I mean yours, Commander.",
              );
            }
            text(' ');
            if (t.randes === 2) {
              text('Look at this, Commander.');
            }
            text(' ');
            if (t.randes === 3) {
              text('Look what I found, Commander.');
            }
            text(' ');
            if (t.randes === 4) {
              text('The bastards looted half the city by the look of it. Their loss, Commander.');
            }
            text(' ');
            if (t.randes === 5) {
              text(
                "I'd say these raiders had a profitable campaign. Fortunately for us, they won't be spending any of it.",
              );
            }
            text(' ');
            if (t.randes === 6) {
              text("Crates of stolen goods, Commander. Seems they've been collecting tribute from the locals.");
            }
            text(' ');
            if (t.randes === 7) {
              text(
                "The people they robbed won't be getting these valuables back, (wry smile) but at least they'll serve a better purpose now.",
              );
            }
            text(' ');
            if (t.randes === 8) {
              text('Judging by this haul, these soldiers spent more time plundering than fighting. A costly mistake.');
            }
            text(' ');
            if (t.randes >= 9) {
              text('This must be their spoils of war, Commander. ');
            }
            text(' ');
          });
          html('<br>');
        }
        text(' ');
        if (t.budhere === true) {
          html('<br><strong>Bud:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.randes === 1) {
              text("RAD! Looks like we'll be throwing a party tonight, yo.");
            }
            text(' ');
            if (t.randes === 2) {
              text("Wow. We're rich brothers now, yo.");
            }
            text(' ');
            if (t.randes === 3) {
              text('Now this is what I call a good hunt, bro.');
            }
            text(' ');
            if (t.randes === 4) {
              text('Sweet loot, bro. These dudes were carrying the good stuff, yo.');
            }
            text(' ');
            if (t.randes === 5) {
              text("Check out this haul, bro. It's like the universe decided to reward us.");
            }
            text(' ');
            if (t.randes === 6) {
              text("Jackpot, yo! We're gonna need a bigger treasure chest after this one.");
            }
            text(' ');
            if (t.randes === 7) {
              text("Man, these guys really should've hidden their valuables better, bro.");
            }
            text(' ');
            if (t.randes === 8) {
              text('No way! This is enough loot to make a merchant cry tears of envy, yo.');
            }
            text(' ');
            if (t.randes >= 9) {
              text('Bro... I think we just hit legendary-tier treasure right here.');
            }
            text(' ');
          });
          text(' ');
        }
        text('  ');
      } else {
        text(' ');
        if (t.genmerc !== undefined && t.genmerc !== 'Bud' && t.budhere !== true) {
          html('<br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.randes === 1) {
              text('Look what we got here, Commander. No wonder Stokke Hills is so desolated.');
            }
            text(' ');
            if (t.randes === 2) {
              text('Look at this, Commander.');
            }
            text(' ');
            if (t.randes === 3) {
              text("They must've been gathering loot for months.");
            }
            text(' ');
            if (t.randes === 4) {
              text('The bastards looted most of Stokke Hills by the look of it. Poor citizens.');
            }
            text(' ');
            if (t.randes === 5) {
              text(' Quite the haul, Commander. Seems crime pays well until someone stops it.');
            }
            text(' ');
            if (t.randes === 6) {
              text(" We've found their stash, Commander. Enough supplies here to keep a company fed for weeks.");
            }
            text(' ');
            if (t.randes === 7) {
              text(' Looks like the enemy had expensive tastes, Commander. The loot alone is worth a small fortune.');
            }
            text(' ');
            if (t.randes === 8) {
              text(
                " The area is secure, Commander. And judging by these crates, the enemy's operation was far larger than we thought.",
              );
            }
            text(' ');
            if (t.randes >= 9) {
              text(" I'd wager this is their spoils of war, Commander. Months of raiding piled up in one place.");
            }
            text(' ');
          });
          html('<br>');
        }
        text(' ');
        if (t.budhere === true) {
          html('<br><strong>Bud:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.randes === 1) {
              text("Budparty tonight, bro? We've earned it!");
            }
            text(' ');
            if (t.randes === 2) {
              text('Nice, nice, bro.');
            }
            text(' ');
            if (t.randes === 3) {
              text('Now this is what I call a good hunt.');
            }
            text(' ');
            if (t.randes === 4) {
              text('Sweetness!');
            }
            text(' ');
            if (t.randes === 5) {
              text('Goodness!');
            }
            text(' ');
            if (t.randes === 6) {
              text('What a jackpot, bro. (Holds up his hand) Give me a high five, ');
              show(s.pcFirstName, '$pcFirstName');
              text('.');
            }
            text(' ');
            if (t.randes === 7) {
              text('(Holds up his hand) High-five, bro! Yeah, so fucking rad.');
            }
            text(' ');
            if (t.randes === 8) {
              text("The Budman will be sleepin' well tonight.");
            }
            text(' ');
            if (t.randes >= 9) {
              text('Bro... This is awesome. ');
              if (s.cash >= 100000) {
                text("But you're already rich. (Laughs) I deserve a raise.");
              }
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.money >= 1) {
        s.cash += t.money;
      }
      text(' ');
      s.gold += t.golde;
      text(' ');
      delete s.tookmarsc;
      text(' ');
    }
    text(' ');
    if (s.tooknstalon === true) {
      html('<br><br>');
      t.giveth = 1;
      if (s.survival >= 60) {
        t.giveth += 1;
      }
      if (s.survival >= 100) {
        t.giveth += 1;
      }
      if (s.mctraitwild >= 100) {
        text(' ');
        t.giveth += 1;
        text(' ');
      }
      if (
        s.survival <= 59 &&
        (s.cs1_survival >= 80 || s.cs2_survival >= 80 || s.cs3_survival >= 80 || s.cs4_survival >= 80)
      ) {
        t.giveth += 1;
        text(' ');
      }
      html('<strong>Night Stalker Talon (x_giveth) added to Inventory!</strong> ');
      if (t.giveth >= 1) {
        s.nstalon += t.giveth;
      }
      text(' ');
      delete s.tooknstalon;
      text(' ');
    }
    text(' ');
    if (s.tooksbook === true) {
      html(
        '<br><br><strong>Letter added to Library!</strong><br><strong>' +
          'x2 Elixirs of Lesano added to Inventory!</strong> ',
      );
      s.ownlesano += 2;
      text(' ');
      delete s.tooksbook;
      text(' ');
    }
    text(' ');
    if (s.tookmasters2 === true) {
      html(
        '<br><br><strong>Note from Stephan Masters added to Library!<br> </strong>' +
          'The Black Stone added to Inventory!<strong><br> </strong>' +
          '167 units of Gold added to Inventory!<strong><br> </strong>$53,500 added to Inventory! ',
      );
      s.ownblackstone = 1;
      s.mastersletter = 1;
      s.gold += 167;
      s.cash += 53500;
      html('<br><br>');
      include('Journal');
      text(' ');
      delete s.tookmasters2;
      text(' ');
    }
    text(' ');
    if (s.tookellen === true && s.tookellen2 === undefined) {
      html(
        '<br><br>' +
          ' You discover several intriguing pieces of evidence in a top-floor office - lists, notebooks, letters, and demographic records concerning the lower-class Westside-Docks-Procoms belt.<br>' +
          '<br><strong>Evidence added to Inventory!</strong><br>',
      );
      s.quest_ellen = 9;
      html('<br><br>');
      include('Journal');
      text('  ');
      if (s.npc.av50.masterlove <= 29) {
        s.npc.av50.masterlove = 40;
      }
      text(' ');
      if (s.npc.av50.scarefactor >= 1) {
        s.npc.av50.scarefactor = 0;
      }
      text(' ');
      s.tookellen2 = true;
      text(' ');
    }
    text(' ');
    if (s.tooksnake === true) {
      html('<br><br><strong>Letter added to Library!</strong> ');
      s.ownsnakeletter = true;
      text(' ');
      delete s.tooksnake;
      text(' ');
    }
    text(' ');
    if (s.tookazuk === true) {
      html(
        '<br><br>' +
          " Azuk's dead body is still clinging to the enormous blade he used to wreak havoc in the fight that just ended. The weapon looks like it was created from a large chunk belonging to a scrapped spaceship's hull. <br>" +
          '<br> The sword is almost ',
      );
      if (s.measure === 2) {
        text('7 feet');
      } else {
        text('two meters');
      }
      html(
        ' long and would probably be very hard to wield in combat <strong>' +
          '(Required STRENGTH: 190+, -5 Stamina Points per use)</strong>. <br><br><strong>' +
          'Sword of Azuk added to Inventory!</strong> ',
      );
      delete s.tookazuk;
      text(' ');
    }
    text(' ');
    if (s.combat === 165 && s.anta1.state >= 1) {
      html('<br><br>');
      el('strong', {}, () => {
        text(' ');
        show(s.anta1.gold, '$anta1.gold');
        html(
          ' units of Gold added to Inventory!<br> 12 W.E.G.A. Cannisters added to Inventory!<br>' +
            ' 4 H.U.L.C. parts added to Inventory!<br> 23 Tendstims added to Inventory!<br>',
        );
        s.take = 1;
      });
      text(' ');
      if (s.anta1.gold >= 1) {
        s.gold += s.anta1.gold;
      }
      text(' ');
      s.awega += 12;
      text(' ');
      s.ownhulcparts += 4;
      text(' ');
      s.ownstimb += 23;
      text(' ');
      s.faction.bandit.men -= 5;
      text(' ');
      s.anta1.state = -1;
      text(' ');
    }
    text(' ');
    if (s.loot_bolts >= 1) {
      html('<br><br>');
      el('strong', {}, () => {
        text('Crossbow bolts (x');
        show(s.loot_bolts, '$loot_bolts');
        text(') added to Inventory!');
      });
      text(' ');
      s.bolts += s.loot_bolts;
      text(' ');
      delete s.loot_bolts;
      text(' ');
    }
    text(' ');
    if (s.loot_9mm >= 1) {
      html('<br><br>');
      el('strong', {}, () => {
        text('9mm bullets (x');
        show(s.loot_9mm, '$loot_9mm');
        text(') added to Inventory!');
      });
      text(' ');
      s.a9mm += s.loot_9mm;
      text(' ');
      delete s.loot_9mm;
      text(' ');
    }
    text(' ');
    if (s.loot_12g >= 1) {
      html('<br><br>');
      el('strong', {}, () => {
        text('Shotgun shells (x');
        show(s.loot_12g, '$loot_12g');
        text(') added to Inventory!');
      });
      text(' ');
      s.a12g += s.loot_12g;
      text(' ');
      delete s.loot_12g;
      text(' ');
    }
    text(' ');
    if (s.loot_306 >= 1) {
      html('<br><br>');
      el('strong', {}, () => {
        text('Rifle bullets (30-06) (x');
        show(s.loot_306, '$loot_306');
        text(') added to Inventory!');
      });
      text(' ');
      s.a306 += s.loot_306;
      text(' ');
      delete s.loot_306;
      text(' ');
    }
    text(' ');
    if (s.loot_556 >= 1) {
      html('<br><br>');
      el('strong', {}, () => {
        text('7.62 bullets (x');
        show(s.loot_556, '$loot_556');
        text(') added to Inventory!');
      });
      text(' ');
      s.a556 += s.loot_556;
      text(' ');
      delete s.loot_556;
      text(' ');
    }
    text(' ');
    if (s.loot_coil >= 1) {
      html('<br><br>');
      el('strong', {}, () => {
        text('MAG ammo (x');
        show(s.loot_coil, '$loot_coil');
        text(') added to Inventory!');
      });
      text(' ');
      s.acoil += s.loot_coil;
      text(' ');
      delete s.loot_coil;
      text(' ');
    }
    text(' ');
    if (s.loot_energy >= 1) {
      html('<br><br>');
      el('strong', {}, () => {
        text('Energy cells (x');
        show(s.loot_energy, '$loot_energy');
        text(') added to Inventory!');
      });
      text(' ');
      s.aenergy += s.loot_energy;
      text(' ');
      delete s.loot_energy;
      text(' ');
    }
    text(' ');
    include('TakenSl');
    text(' ');
    if (s.speloot === 1) {
      html('<br><br><strong>You must take <em>Resource (Gunstocks)</em> before continuing.</strong> ');
    }
    text(' ');
    if (s.looted !== true) {
      text(' ');
      if (s.loot <= 9) {
        text(' ');
        s.descroll2 = 0;
        text(' ');
        s.descroll3 = 0;
        text(' ');
        s.descroll4 = 0;
        text(' ');
      }
      text(' ');
      if (s.loot >= 10 && s.loot <= 29) {
        text(' ');
        if (s.faction.ikaanos.prosp <= 9) {
          text(' ');
          s.descroll2 = random(15, 50);
          text(' ');
          s.descroll3 = random(0, 0);
          text(' ');
          s.descroll4 = random(0, 0);
          text(' ');
        } else {
          text(' ');
          if (s.diff === 3) {
            s.descroll2 = random(15, 55);
            text(' ');
          } else {
            text(' ');
            s.descroll2 = random(15, 100);
            text(' ');
          }
          text(' ');
          s.descroll3 = random(0, 2);
          text(' ');
          s.descroll4 = random(0, 3);
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.loot >= 30 && s.loot <= 49) {
        text(' ');
        if (s.faction.ikaanos.prosp <= 9) {
          text(' ');
          s.descroll2 = random(25, 67);
          text(' ');
          s.descroll3 = random(0, 2);
          text(' ');
          s.descroll4 = random(0, 3);
          text(' ');
        } else {
          text(' ');
          if (s.diff === 3) {
            s.descroll2 = random(45, 75);
            text(' ');
          } else {
            text(' ');
            s.descroll2 = random(80, 150);
          }
          text(' ');
          s.descroll3 = random(2, 9);
          text(' ');
          s.descroll4 = random(0, 3);
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.loot >= 50 && s.loot <= 79) {
        text(' ');
        if (s.faction.ikaanos.prosp <= 9) {
          text(' ');
          s.descroll2 = random(75, 150);
          text(' ');
          s.descroll3 = random(3, 6);
          text(' ');
          s.descroll4 = random(1, 5);
          text(' ');
        } else {
          text(' ');
          if (s.diff === 3) {
            s.descroll2 = random(85, 150);
            text(' ');
          } else {
            text(' ');
            s.descroll2 = random(80, 200);
          }
          text(' ');
          s.descroll3 = random(5, 15);
          text(' ');
          s.descroll4 = random(1, 5);
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.loot >= 80 && s.loot <= 99) {
        text('  ');
        if (s.faction.ikaanos.prosp <= 9) {
          text(' ');
          s.descroll2 = random(80, 100);
          text(' ');
          s.descroll3 = random(4, 10);
          text(' ');
          s.descroll4 = random(0, 3);
          text(' ');
        } else {
          text(' ');
          if (s.diff === 3) {
            s.descroll2 = random(50, 150);
            text(' ');
          } else {
            text(' ');
            s.descroll2 = random(80, 250);
          }
          text(' ');
          s.descroll3 = random(8, 14);
          text(' ');
          s.descroll4 = random(2, 4);
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.loot >= 100 && s.loot <= 149) {
        text('  ');
        if (s.faction.ikaanos.prosp <= 9) {
          text(' ');
          s.descroll2 = random(76, 200);
          text(' ');
          s.descroll3 = random(5, 10);
          text(' ');
          s.descroll4 = random(0, 3);
          text(' ');
        } else {
          text(' ');
          if (s.diff === 3) {
            s.descroll2 = random(50, 200);
            text(' ');
          } else {
            text(' ');
            s.descroll2 = random(100, 350);
          }
          text(' ');
          s.descroll3 = random(5, 20);
          text(' ');
          s.descroll4 = random(1, 5);
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.loot >= 150 && s.loot <= 199) {
        text('  ');
        if (s.faction.ikaanos.prosp <= 9) {
          text(' ');
          s.descroll2 = random(100, 500);
          text(' ');
          s.descroll3 = random(2, 10);
          text(' ');
          s.descroll4 = random(0, 3);
          text(' ');
        } else {
          text(' ');
          if (s.diff === 3) {
            s.descroll2 = random(100, 375);
            text(' ');
          } else {
            text(' ');
            s.descroll2 = random(150, 550);
          }
          text(' ');
          s.descroll3 = random(2, 12);
          text(' ');
          s.descroll4 = random(0, 8);
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.loot >= 200 && s.loot <= 499) {
        text('  ');
        if (s.faction.ikaanos.prosp <= 9) {
          text(' ');
          s.descroll2 = random(150, 600);
          text(' ');
          s.descroll3 = random(5, 10);
          text(' ');
          s.descroll4 = random(5, 15);
          text(' ');
        } else {
          text(' ');
          if (s.diff === 3) {
            s.descroll2 = random(125, 375);
            text(' ');
          } else {
            text(' ');
            s.descroll2 = random(250, 750);
          }
          text(' ');
          s.descroll3 = random(8, 10);
          text(' ');
          s.descroll4 = random(1, 8);
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.loot >= 500 && s.loot <= 999) {
        text('  ');
        if (s.faction.ikaanos.prosp <= 9) {
          text(' ');
          s.descroll2 = random(250, 1000);
          text(' ');
          s.descroll3 = random(5, 10);
          text(' ');
          s.descroll4 = random(5, 20);
          text(' ');
        } else {
          text(' ');
          if (s.diff === 3) {
            s.descroll2 = random(150, 455);
            text(' ');
          } else {
            text(' ');
            s.descroll2 = random(300, 1000);
          }
          text(' ');
          s.descroll3 = random(4, 10);
          text(' ');
          s.descroll4 = random(1, 8);
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.loot >= 1000 && s.loot <= 2999) {
        text('  ');
        if (s.faction.ikaanos.prosp <= 9) {
          text(' ');
          s.descroll2 = random(300, 1500);
          text(' ');
          s.descroll3 = random(10, 20);
          text(' ');
          s.descroll4 = random(10, 60);
          text(' ');
        } else {
          text(' ');
          if (s.diff === 3) {
            s.descroll2 = random(500, 2075);
            text(' ');
          } else {
            text(' ');
            s.descroll2 = random(1000, 2500);
          }
          text(' ');
          s.descroll3 = random(5, 20);
          text(' ');
          s.descroll4 = random(1, 15);
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.loot >= 3000) {
        text('  ');
        s.descroll2 = random(1000, 7000);
        text(' ');
        s.descroll3 = random(10, 100);
        text(' ');
        s.descroll4 = random(10, 200);
        text(' ');
      }
      text(' ');
      if (s.loot >= 5000) {
        text('  ');
        s.descroll2 = random(2000, 5000);
        text(' ');
        s.descroll3 = random(50, 300);
        text(' ');
        s.descroll4 = random(80, 200);
        text(' ');
      }
      text(' ');
      if (s.loot >= 10000) {
        text('  ');
        s.descroll2 = random(3000, 15000);
        text(' ');
        s.descroll3 = random(10, 200);
        text(' ');
        s.descroll4 = random(10, 600);
        text(' ');
      }
      text(' ');
      if (s.combat === 57) {
        s.descroll2 = 1231;
      }
      text(' ');
      s.loot = 0;
      text(' ');
    }
    text(' ');
    s.looted = true;
    text(' ');
    if (s.combat <= 999) {
      text(' ');
      if (s.foundbook === true) {
        html('<br><br><em><strong>Book: "Marcus Wright\'s Diary" added to Library!</strong></em> ');
        delete s.foundbook;
        text(' ');
      }
      text('  ');
      if (t.stop !== true && s.nomore === undefined) {
        text(' ');
        if (s.ver < 10830) {
          text(' ');
        } else {
          html('<br>');
          if (s.cs1_traitaggro <= 24 && s.cslot1 >= 1 && s.cs1_happiness >= 20) {
            html('<br>');
            show(s.cs1_name, '$cs1_name');
            html("'s <strong>Happiness (-5)</strong> has decreased (Pacifist Trait Effect)! ");
            s.cs1_happiness -= 5;
            text(' ');
          }
          text(' ');
          if (s.cs2_traitaggro <= 24 && s.cslot2 >= 1 && s.cs2_happiness >= 20) {
            html('<br>');
            show(s.cs2_name, '$cs2_name');
            html("'s <strong>Happiness (-5)</strong> has decreased (Pacifist Trait Effect)! ");
            s.cs2_happiness -= 5;
            text(' ');
          }
          text(' ');
          if (s.cs3_traitaggro <= 24 && s.cslot3 >= 1 && s.cs3_happiness >= 20) {
            html('<br>');
            show(s.cs3_name, '$cs3_name');
            html("'s <strong>Happiness (-5)</strong> has decreased (Pacifist Trait Effect)! ");
            s.cs3_happiness -= 5;
            text(' ');
          }
          text(' ');
          if (s.cs4_traitaggro <= 24 && s.cslot4 >= 1 && s.cs4_happiness >= 20) {
            html('<br>');
            show(s.cs4_name, '$cs4_name');
            html("'s <strong>Happiness (-5)</strong> has decreased (Pacifist Trait Effect)! ");
            s.cs4_happiness -= 5;
            text(' ');
          }
          text(' ');
          if (s.cs1_traitaggro >= 75 && s.cslot1 >= 1 && s.cs1_happiness <= 79 && t.ranny >= 22) {
            html('<br>');
            show(s.cs1_name, '$cs1_name');
            html("'s <strong>Happiness (+1)</strong> has increased (Bloodthirsty Trait Effect)! ");
            s.cs1_happiness += 1;
            text(' ');
          }
          text(' ');
          if (s.cs2_traitaggro >= 75 && s.cslot2 >= 1 && s.cs2_happiness <= 79 && t.ranny >= 22) {
            html('<br>');
            show(s.cs2_name, '$cs2_name');
            html("'s <strong>Happiness (+1)</strong> has increased (Bloodthirsty Trait Effect)! ");
            s.cs2_happiness += 1;
            text(' ');
          }
          text(' ');
          if (s.cs3_traitaggro >= 75 && s.cslot3 >= 1 && s.cs3_happiness <= 79 && t.ranny >= 21) {
            html('<br>');
            show(s.cs3_name, '$cs3_name');
            html("'s <strong>Happiness (+1)</strong> has increased (Bloodthirsty Trait Effect)! ");
            s.cs3_happiness += 1;
            text(' ');
          }
          text(' ');
          if (s.cs4_traitaggro >= 75 && s.cslot4 >= 1 && s.cs4_happiness <= 79 && t.ranny <= 20) {
            html('<br>');
            show(s.cs4_name, '$cs4_name');
            html("'s <strong>Happiness (+1)</strong> has increased (Bloodthirsty Trait Effect)! ");
            s.cs4_happiness += 1;
            text(' ');
          }
          text(' ');
          if (s.cs1_traitaggro <= 99 && s.cslot1 >= 1 && t.ranny <= 20 && s.cs1_kind <= 59 && s.cs1_pure <= 50) {
            html('<br>');
            show(s.cs1_name, '$cs1_name');
            html("'s <strong>Bloodthirsty Trait value (+1)</strong> has increased! ");
            s.cs1_traitaggro += 1;
            text(' ');
          }
          text(' ');
          if (s.cs2_traitaggro <= 99 && s.cslot2 >= 1 && t.ranny <= 20 && s.cs2_kind <= 59 && s.cs2_pure <= 50) {
            html('<br>');
            show(s.cs2_name, '$cs2_name');
            html("'s <strong>Bloodthirsty Trait value (+1)</strong> has increased! ");
            s.cs2_traitaggro += 1;
            text(' ');
          }
          text(' ');
          if (s.cs3_traitaggro <= 99 && s.cslot3 >= 1 && t.ranny >= 80 && s.cs3_kind <= 59 && s.cs3_pure <= 50) {
            html('<br>');
            show(s.cs3_name, '$cs3_name');
            html("'s <strong>Bloodthirsty Trait value (+1)</strong> has increased! ");
            s.cs3_traitaggro += 1;
            text(' ');
          }
          text(' ');
          if (
            s.cs4_traitaggro <= 99 &&
            s.cslot4 >= 1 &&
            t.ranny >= 60 &&
            t.ranny <= 79 &&
            s.cs4_kind <= 59 &&
            s.cs4_pure <= 50
          ) {
            html('<br>');
            show(s.cs4_name, '$cs4_name');
            html("'s <strong>Bloodthirsty Trait value (+1)</strong> has increased! ");
            s.cs4_traitaggro += 1;
            text(' ');
          }
          text(' ');
          t.ranwar = random(1, 50);
          text(' ');
          if (s.cs1_warrior <= 99 && s.cslot1 >= 1 && t.ranwar <= 5) {
            html('<br>');
            show(s.cs1_name, '$cs1_name');
            html("'s <strong>Warrior Trait value (+1)</strong> has increased! ");
            s.cs1_warrior += 1;
            text(' ');
          }
          text(' ');
          if (s.cs2_warrior <= 99 && s.cslot2 >= 1 && t.ranwar >= 45) {
            html('<br>');
            show(s.cs2_name, '$cs2_name');
            html("'s <strong>Warrior Trait value (+1)</strong> has increased! ");
            s.cs2_warrior += 1;
            text(' ');
          }
          text(' ');
          if (s.cs3_warrior <= 99 && s.cslot3 >= 1 && t.ranwar >= 45) {
            html('<br>');
            show(s.cs3_name, '$cs3_name');
            html("'s <strong>Warrior Trait value (+1)</strong> has increased! ");
            s.cs3_warrior += 1;
            text(' ');
          }
          text(' ');
          if (s.cs4_warrior <= 99 && s.cslot4 >= 1 && t.ranwar >= 6 && t.ranwar <= 10) {
            html('<br>');
            show(s.cs4_name, '$cs4_name');
            html("'s <strong>Warrior Trait value (+1)</strong> has increased! ");
            s.cs4_warrior += 1;
            text(' ');
          }
          text('  ');
          if (
            s.npc.av55.state >= 1 &&
            s.npc.av55.dayblock === 999 &&
            s.monsterhere === true &&
            s.npc.av55.traitwarrior <= 99
          ) {
            html('<br>');
            show(s.npc.av55.girlnames, '$npc.av55.girlnames');
            html(' <strong>Warrior Trait Value (+5)</strong> has increased! ');
            if (s.cs1_girlid === 55) {
              s.cs1_warrior += 5;
              text(' ');
            }
            text(' ');
            if (s.cs2_girlid === 55) {
              s.cs2_warrior += 5;
              text(' ');
            }
            text(' ');
            if (s.cs3_girlid === 55) {
              s.cs3_warrior += 5;
              text(' ');
            }
            text(' ');
            if (s.cs4_girlid === 55) {
              s.cs4_warrior += 5;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          for (t.kind of values(s.npc)) {
            text(' ');
            t.rankind = random(1, 50);
            text(' ');
            if (t.kind.dayblock === 999 && t.kind.state >= 1 && t.kind.kind >= 60 && t.rankind <= 10) {
              html('<br>');
              show(t.kind.girlnames, '_kind.girlnames');
              html(' <strong>Kindness (-1)</strong> has decreased! ');
              t.kind.kind -= 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          for (t.belt of values(s.npc)) {
            text(' ');
            t.beltran = random(1, 50);
            text(' ');
            if (t.belt.dayblock === 999 && t.belt.state >= 1 && t.belt.belted >= 2) {
              text(' ');
              t.belt.pussywear += random(1, 5);
              text(' ');
              t.belt.analwear += random(1, 5);
              text(' ');
              if (
                t.belt.traitnymfo <= 99 &&
                t.beltran <= 10 &&
                t.belt.likesadist >= 70 &&
                t.belt.arousal >= 5 &&
                t.belt.happiness >= 20
              ) {
                html('<br>');
                show(t.belt.girlnames, '_belt.girlnames');
                html(' <strong>Nymphomaniac Trait value (+1)</strong> has increased! ');
                t.belt.traitnymfo += 1;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          for (t.att of values(s.npc)) {
            text(' ');
            t.ranatt = random(1, 50);
            text(' ');
            if (t.att.dayblock === 999 && t.att.state >= 1 && t.att.traitatt >= 95 && t.ranatt <= 25) {
              html('<br>');
              show(t.att.girlnames, '_att.girlnames');
              html(' <strong>Attention Whore value (-1)</strong> has decreased! ');
              t.att.traitatt -= 1;
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.npc.av48.state >= 1 && s.npc.av48.dayblock === 999 && s.savelevel >= 100) {
            html(
              "<br> Kansas' <strong>Happiness (+3)</strong> and <strong>Affection (+2)</strong>" +
                ' toward you have increased! ',
            );
            if (s.cs1_girlid === 48) {
              s.cs1_aff += 2;
              text(' ');
              s.cs1_happiness += 3;
              text(' ');
            }
            text(' ');
            if (s.cs2_girlid === 48) {
              s.cs2_aff += 2;
              s.cs2_happiness += 3;
              text(' ');
            }
            text(' ');
            if (s.cs3_girlid === 48) {
              s.cs3_aff += 2;
              s.cs3_happiness += 3;
              text(' ');
            }
            text(' ');
            if (s.cs4_girlid === 48) {
              s.cs4_aff += 2;
              s.cs4_happiness += 3;
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text(' ');
        s.nomore = true;
        text('  ');
      }
      text(' ');
      if (s.respectgain !== true) {
        text(' ');
        s.respectgain = true;
        text(' ');
        if (s.ver >= 10830) {
          text(' ');
          t.skillup = 69;
          text(' ');
          t.modifier = 0.05;
          text('  ');
          t.mcran = random(1, 5) - s.mckilledranged;
          text(' ');
          t.mcranmelee = random(1, 5) - s.mckilledmelee;
          text(' ');
          if (s.ranged >= 40) {
            t.mcran += s.ranged * t.modifier;
          }
          text(' ');
          if (s.melee >= 40) {
            t.mcranmelee += s.melee * t.modifier;
          }
          text(' ');
          if (s.ranged <= t.skillup && s.mckilledranged >= 1 && t.mcran <= 2) {
            html('<br> Your <strong>Ranged combat skill (+1)</strong> has increased!');
            s.ranged += 1;
          }
          text(' ');
          if (s.melee <= t.skillup && s.mckilledmelee >= 1 && t.mcranmelee <= 2) {
            html('<br> Your <strong>Melee combat skill (+1)</strong> has increased!');
            s.melee += 1;
          }
          text(' ');
          t.cs1ran = random(1, 5) - s.cs1_killed;
          text(' ');
          t.cs2ran = random(1, 5) - s.cs2_killed;
          text(' ');
          t.cs3ran = random(1, 5) - s.cs3_killed;
          text(' ');
          t.cs4ran = random(1, 5) - s.cs4_killed;
          text(' ');
          if (s.cs1_ranged >= 40) {
            t.cs1ran += s.cs1_ranged * t.modifier;
          }
          text(' ');
          if (s.cs2_ranged >= 40) {
            t.cs2ran += s.cs2_ranged * t.modifier;
          }
          text(' ');
          if (s.cs3_ranged >= 40) {
            t.cs3ran += s.cs3_ranged * t.modifier;
          }
          text(' ');
          if (s.cs4_ranged >= 40) {
            t.cs4ran += s.cs4_ranged * t.modifier;
          }
          text(' ');
          t.cs1ranmelee = random(1, 5) - s.cs1_killedmelee;
          text(' ');
          t.cs2ranmelee = random(1, 5) - s.cs2_killedmelee;
          text(' ');
          t.cs3ranmelee = random(1, 5) - s.cs3_killedmelee;
          text(' ');
          t.cs4ranmelee = random(1, 5) - s.cs4_killedmelee;
          text(' ');
          if (s.cs1_melee >= 40) {
            t.cs1ranmelee += s.cs1_melee * t.modifier;
          }
          text(' ');
          if (s.cs2_melee >= 40) {
            t.cs2ranmelee += s.cs2_melee * t.modifier;
          }
          text(' ');
          if (s.cs3_melee >= 40) {
            t.cs3ranmelee += s.cs3_melee * t.modifier;
          }
          text(' ');
          if (s.cs4_melee >= 40) {
            t.cs4ranmelee += s.cs4_melee * t.modifier;
          }
          text(' ');
          if (s.cslot1 >= 1 && s.cs1_ranged <= t.skillup && s.cs1_killed >= 1 && t.cs1ran <= 2) {
            html('<br>');
            show(s.cs1_name, '$cs1_name');
            html("'s <strong>Ranged combat skill (+1)</strong> has increased!");
            s.cs1_ranged += 1;
          }
          text(' ');
          if (s.cslot1 >= 1 && s.cs1_melee <= t.skillup && s.cs1_killedmelee >= 1 && t.cs1ranmelee <= 2) {
            html('<br>');
            show(s.cs1_name, '$cs1_name');
            html("'s <strong>Melee combat skill (+1)</strong> has increased!");
            s.cs1_melee += 1;
          }
          text(' ');
          if (s.cslot2 >= 1 && s.cs2_ranged <= t.skillup && s.cs2_killed >= 1 && t.cs2ran <= 2) {
            html('<br>');
            show(s.cs2_name, '$cs2_name');
            html("'s <strong>Ranged combat skill (+1)</strong> has increased!");
            s.cs2_ranged += 1;
          }
          text(' ');
          if (s.cslot2 >= 1 && s.cs2_melee <= t.skillup && s.cs2_killedmelee >= 1 && t.cs2ranmelee <= 2) {
            html('<br>');
            show(s.cs2_name, '$cs2_name');
            html("'s <strong>Melee combat skill (+1)</strong> has increased!");
            s.cs2_melee += 1;
          }
          text(' ');
          if (s.cslot3 >= 1 && s.cs3_ranged <= t.skillup && s.cs3_killed >= 1 && t.cs3ran <= 2) {
            html('<br>');
            show(s.cs3_name, '$cs3_name');
            html("'s <strong>Ranged combat skill (+1)</strong> has increased!");
            s.cs3_ranged += 1;
          }
          text(' ');
          if (s.cslot3 >= 1 && s.cs3_melee <= t.skillup && s.cs3_killedmelee >= 1 && t.cs3ran <= 2) {
            html('<br>');
            show(s.cs3_name, '$cs3_name');
            html("'s <strong>Melee combat skill (+1)</strong> has increased!");
            s.cs3_melee += 1;
          }
          text(' ');
          if (s.cslot4 >= 1 && s.cs4_ranged <= t.skillup && s.cs4_killed >= 1 && t.cs4ran <= 2) {
            html('<br>');
            show(s.cs4_name, '$cs4_name');
            html("'s <strong>Ranged combat skill (+1)</strong> has increased!");
            s.cs4_ranged += 1;
          }
          text(' ');
          if (s.cslot4 >= 1 && s.cs4_melee <= t.skillup && s.cs4_killedmelee >= 1 && t.cs4ranmelee <= 2) {
            html('<br>');
            show(s.cs4_name, '$cs4_name');
            html("'s <strong>Melee combat skill (+1)</strong> has increased!");
            s.cs4_melee += 1;
          }
          text(' ');
          t.resroll = random(1, 15);
          text(' ');
          t.rescap = 19;
          text(' ');
          if (s.mctraitwarmedal >= 5) {
            t.rescap = 22;
          }
          text(' ');
          if (s.mctraitwarmedal >= 10) {
            t.rescap = 24;
          }
          text(' ');
          if (s.mctraitwarmedal >= 15) {
            t.rescap = 29;
          }
          text(' ');
          if (
            s.cslot1 >= 1 &&
            s.cs1_respect > t.rescap &&
            s.cs1_respect <= 49 &&
            t.resroll === 1 &&
            s.cs1_dead !== true
          ) {
            html('<br>');
            show(s.cs1_name, '$cs1_name');
            html("'s <strong>Respect (+1)</strong> toward you has increased!");
            s.cs1_respect += 1;
          }
          text(' ');
          if (
            s.cslot2 >= 1 &&
            s.cs2_respect > t.rescap &&
            s.cs2_respect <= 49 &&
            t.resroll === 2 &&
            s.cs2_dead !== true
          ) {
            html('<br>');
            show(s.cs2_name, '$cs2_name');
            html("'s <strong>Respect (+1)</strong> toward you has increased!");
            s.cs2_respect += 1;
          }
          text(' ');
          if (
            s.cslot3 >= 1 &&
            s.cs3_respect > t.rescap &&
            s.cs3_respect <= 49 &&
            t.resroll === 3 &&
            s.cs3_dead !== true
          ) {
            html('<br>');
            show(s.cs3_name, '$cs3_name');
            html("'s <strong>Respect (+1)</strong> toward you has increased!");
            s.cs3_respect += 1;
          }
          text(' ');
          if (
            s.cslot4 >= 1 &&
            s.cs4_respect > t.rescap &&
            s.cs4_respect <= 49 &&
            t.resroll === 4 &&
            s.cs4_dead !== true
          ) {
            html('<br>');
            show(s.cs4_name, '$cs4_name');
            html("'s <strong>Respect (+1)</strong> toward you has increased!");
            s.cs4_respect += 1;
          }
          text(' ');
          if (s.cslot1 >= 1 && s.cs1_respect <= t.rescap && s.cs1_dead !== true) {
            html('<br>');
            show(s.cs1_name, '$cs1_name');
            html("'s <strong>Respect (+1)</strong> toward you has increased!");
            s.cs1_respect += 1;
          }
          text(' ');
          if (s.cslot2 >= 1 && s.cs2_respect <= t.rescap && s.cs2_dead !== true) {
            html('<br>');
            show(s.cs2_name, '$cs2_name');
            html("'s <strong>Respect (+1)</strong> toward you has increased!");
            s.cs2_respect += 1;
          }
          text(' ');
          if (s.cslot3 >= 1 && s.cs3_respect <= t.rescap && s.cs3_dead !== true) {
            html('<br>');
            show(s.cs3_name, '$cs3_name');
            html("'s <strong>Respect (+1)</strong> toward you has increased!");
            s.cs3_respect += 1;
          }
          text(' ');
          if (s.cslot4 >= 1 && s.cs4_respect <= t.rescap && s.cs4_dead !== true) {
            html('<br>');
            show(s.cs4_name, '$cs4_name');
            html("'s <strong>Respect (+1)</strong> toward you has increased!");
            s.cs4_respect += 1;
          }
          text(' ');
          delete s.mckilledranged;
          text(' ');
          delete s.mckilledmelee;
          text(' ');
          delete s.cs1_killed;
          text(' ');
          delete s.cs2_killed;
          text(' ');
          delete s.cs3_killed;
          text(' ');
          delete s.cs4_killed;
          text(' ');
          delete s.cs1_killedmelee;
          text(' ');
          delete s.cs2_killedmelee;
          text(' ');
          delete s.cs3_killedmelee;
          text(' ');
          delete s.cs4_killedmelee;
          text(' ');
        } else {
          text(' ');
          if (s.avIn_dayblock === 999 && s.avIn_respect <= 99) {
            text(' ');
            if (s.avIn_respect <= 19) {
              html('<br><br>');
              show(s.avIn_girlnames, '$avIn_girlnames');
              html(' <strong>Respect</strong> for you has increased!');
              s.avIn_respect += 1;
              text(' ');
            } else {
              text(' ');
              t.resp = random(1, 10);
              text(' ');
              if (t.resp === 1) {
                html('<br><br>');
                show(s.avIn_girlnames, '$avIn_girlnames');
                html(' <strong>Respect</strong> for you has increased!');
                s.avIn_respect += 1;
                text(' ');
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  if (s.upmercs !== true) {
    text(' ');
    t.raney = random(1, 4);
    text('  ');
    if (s.cslot1 <= 42 && s.cslot1 >= 3 && t.raney <= 2 && s.cs1_aff <= 69) {
      s.cs1_aff += 1;
    }
    text(' ');
    if (s.cslot2 <= 42 && s.cslot2 >= 3 && t.raney <= 2 && s.cs2_aff <= 69) {
      s.cs2_aff += 1;
    }
    text(' ');
    if (s.cslot3 <= 42 && s.cslot3 >= 3 && t.raney >= 3 && s.cs3_aff <= 69) {
      s.cs3_aff += 1;
    }
    text(' ');
    if (s.cslot4 <= 42 && s.cslot4 >= 3 && t.raney >= 3 && s.cs4_aff <= 69) {
      s.cs4_aff += 1;
    }
    text(' ');
    s.upmercs = true;
    text(' ');
  }
}
