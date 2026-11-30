// Migrated from Twine passage "ProstTexts" (tags: nobr).
import { action, el, html, include, popup, print, random, s, setup, show, t, text, values } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'ProstTexts', tags: ['nobr'] };

export default function p_ProstTexts() {
  s.wopos = 9999;
  t.nogo = true;
  t.ran = random(1, 5);
  s.skillroll = random(1, 100);
  t.prostgirls = 0;
  for (t.check of values(s.npc)) {
    text(' ');
    if (t.check.prostring >= 1) {
      text(' ');
      t.prostgirls += 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.round === 3 && s.action === 0) {
    text(' ');
    if (s.ringturns === undefined) {
      s.ringturns = 0;
    }
    text(' ');
    if (t.prostgirls >= 1) {
      text(' ');
      s.ringturns += 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.round === 1) {
    text(' ');
    addhours(2);
    text(' ');
    s.daycount += 20;
    text(' ');
    s.totgain = 0;
    text(' ');
    s.tips = 0;
    text(' ');
    s.prostgirls2 = s.prostgirls;
    text(' ');
    if (s.weatherroll <= 3) {
      text(' ');
      if (t.ran <= 3) {
        text("It's a ghastly night as you tell your ");
        if (t.prostgirls === 1) {
          text('girl');
        } else {
          text('girls');
        }
        text(' to head out – rain, wind and swirling debris will most certainly work against them.');
      }
      text(' ');
      if (t.ran >= 4) {
        text("It's not the best of nights as you tell your ");
        if (t.prostgirls === 1) {
          text('girl');
        } else {
          text('crew');
        }
        text(' to head out and earn some cash for their Master.');
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran === 1) {
        text(
          "You feel it's a special night tonight. The setting sun still gleams with a reddish hue below the horizon and there's more commodity than usual.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'There are some festivities going on here and there in Ikaanos – like most nights, even if this particular night feels a bit more energized than usual.',
        );
      }
      text(' ');
      if (t.ran >= 3) {
        text("It's a typical Ikaanian night outside as you tell your ");
        if (t.prostgirls === 1) {
          text('girl');
        } else {
          text('stable');
        }
        text(' to get into the mood and prepare to satisfy any potential customers.');
      }
      text(' ');
    }
    html('<br><br>');
    if (s.prosti[4] === 0) {
      text(' ');
      if (s.prosti[5] === 0) {
        text(
          "The scene for tonight is the old cobble-stoned streets of Redhaven. It is a relatively safe place for a female gold walker as long as they don't wander down toward Marston Swamps or stay too far away from Redhaven Market.",
        );
      }
      text(' ');
      if (s.prosti[5] === 1) {
        text(
          'The action for tonight is taking place on the fancy boulevards of Hamilton Square and Whitehaven, where your ',
        );
        if (s.prostgirl === 1) {
          text('girl');
        } else {
          text('crew of girls');
        }
        text(
          ' hopefully can score some hot-shot customers. Tours over to Emerald Island might also happen if luck finds your way.',
        );
      }
      text(' ');
      if (s.prosti[5] === 2) {
        text('Your ');
        if (s.prostgirl === 1) {
          text('poor girl is');
        } else {
          text('unfortunate girls are');
        }
        text(
          ' forced to work the streets of The Docks tonight – preferably close to Dockgrave Tavern, as other parts are way too dangerous for a female gold walker.',
        );
      }
      text(' ');
      if (s.prosti[5] === 3) {
        text('Cheap and far away from Skyguard eyes is the slums of Westside -which your ');
        if (s.prostgirl === 1) {
          text('girl is');
        } else {
          text('girls are');
        }
        text(
          " forced to work tonight. It's a dangerous place – especially after sunset when raiders come up through Marston Avenue to skulk the areas around Westside Assembly plant.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.prosti[4] === 1) {
      text(' ');
      if (s.prosti[5] === 0) {
        text(
          "Tonight's scene takes place in and around the Duncan condos in Redhaven. The only thing good with these destitute rooms are their proximity to Furry's tavern, which will hopefully bring in a lot of customers.",
        );
      }
      text(' ');
      if (s.prosti[5] === 1) {
        text(
          "Tonight's scene takes place in a rented cellar close to the Hamilton-Emerald junction – sure to pull in well-paying (and numerous) customers from Ikaanos' finer areas.",
        );
      }
      text(' ');
      if (s.prosti[5] === 2) {
        text(
          "You've decided to pimp your girls in a large, deplorable house at The Docks. They're probably in for a rough night tonight, unless your guards keep their eyes out for trouble.",
        );
      }
      text(' ');
      if (s.prosti[5] === 3) {
        text(
          "You've rented two abandoned houses in Westside tonight. It was cheap and even too deplorable for the lower-classes to live in, but at least they provide roof over your girl's heads.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.prosti[4] === 2) {
      text(' ');
      if (s.prosti[5] === 0) {
        text(
          "You've hired a couple of rooms at various locations in Redhaven, mostly around the market and Furry's tavern. These will act as drop-points for tonight's action.",
        );
      }
      text(' ');
      if (s.prosti[5] === 1) {
        text(
          "You've hired a large suite in Hamilton Square, overlooking the busy, ember-lit street outside. These rooms will act as the center of tonight's action, even if your workers will also be out on the streets.",
        );
      }
      text(' ');
      if (s.prosti[5] === 2) {
        text(
          "Tonight's action takes place in a small house at The Docks, from where your workers will search for customers among the foggy streets between Cyker Shipping Hold and the old harbor.",
        );
      }
      text(' ');
      if (s.prosti[5] === 3) {
        text(
          "You've hired a respectable house between Westside and Hamilton Square from where your girls will work the streets and pull in customers that are willing to pay for a couple of hours' of fun. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.prosti[4] === 3) {
      text(' ');
      if (s.prosti[5] === 0) {
        text(
          "You've hired a large stone house for tonight's session – adorned with fancy decorations and a full set of pre-severance furniture. From here, your girls will search for customers between Westside and Hamilton Square.",
        );
      }
      text(' ');
      if (s.prosti[5] === 1) {
        text(
          "Tonight's action takes place at and around a fancy suite located on Hamilton Square, from where you and any potential guards will have full view over the wide boulevards outside.",
        );
      }
      text(' ');
      if (s.prosti[5] === 2) {
        text(
          "You've hired one of the best condos at The Docks, to which your girls will be able to pull in customers during tonight's session.",
        );
      }
      text(' ');
      if (s.prosti[5] === 3) {
        text(
          "You've found one of the few remaining luxury condos at Westside, and have decided to rent that place for tonight's action. The walled house will hopefully offer your girls some protection from the shady elements one might face at this location.",
        );
      }
      text(' ');
    }
    html('<br><br>');
    if (s.skillroll <= s.crack) {
      html(
        '<center> <div class="red">CRACKDOWN!</div> </center><strong><em>' +
          "You've not paid Freebooter's Holding to the local Skyguard office and are forced to abort your pimping for tonight!</em>" +
          '</strong><br><br><em><strong>You have lost all your invested money for this session!</strong></em> ',
      );
      t.cracc = true;
      text(' ');
    } else {
      html('<br><br>');
      if (s.prostloc === 1) {
        text(' ');
      }
    }
    text('  ');
  }
  text(' ');
  if (s.round === 2) {
    text('  ');
    t.raanaTeenRingGainBefore = s.totgain;
    t.raanaTeenRingTipsBefore = s.tips;
    text(' ');
    t.ran = random(1, 31);
    text(' ');
    t.ran2 = random(1, 27);
    text(' ');
    t.ran27 = random(1, 31);
    text(' ');
    t.ran3 = random(2, 5);
    text(' ');
    t.ran4 = random(1, 3);
    text(' ');
    t.ran5 = random(5, 15);
    text(' ');
    t.ran6 = random(5, 15);
    text(' ');
    t.raperoll = random(1, 100);
    text(' ');
    t.kidroll = random(1, 100);
    text(' ');
    t.robroll = random(1, 100);
    text('  ');
    if (t.apnpc.belted >= 1 && t.apnpc.prostloc === 1) {
      text(' ');
      t.raperoll = 999;
      text(' ');
      t.kidroll = 999;
      text(' ');
    }
    text(' ');
    t.apnpc.prostscore += 1;
    text(' ');
    if (t.apnpc.prostloc === 1) {
      text(' ');
      t.man = random(1, 5);
      text(' ');
      if (t.ran === 1) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' spends the evening blowing ');
        show(t.ran3, '_ran3');
        text(" younger noblemen who're looking for a quick cum dumpster before heading back to Crystal Hills.");
      }
      text(' ');
      if (t.ran === 2) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' occupies herself with taking the load from ');
        show(t.ran3, '_ran3');
        text(' elderly men. ');
        if (t.apnpc.age <= 19) {
          text(
            "They're very pleased about getting their smelly manhoods blown by such a young girl, and toss her an extra golden coin as a tip. ",
          );
          s.tips += 10;
          text(' ');
        } else {
          text(
            'They take some time to arouse, causing an extra Stamina drop from your hardworking slave as she spends over two hours with her jaws wide-open.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' is forced to blow ');
        show(t.ran3, '_ran3');
        text(
          " soldiers who's just gotten back from a long patrol in the jungles. They use her as a floor crawler for almost three hours before their balls are completely emptied.",
        );
      }
      text(' ');
      if (t.ran === 4) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' is forced to suck ');
        show(t.ran3, '_ran3');
        text(" middle-class studs who're out partying in the area. They're rather rough, and ");
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(" throat feels really sore after she's emptied her last customer's sack.");
      }
      text(' ');
      if (t.ran === 5) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' becomes the centerpiece in a group of ');
        show(t.ran3, '_ran3');
        text(
          " soldiers, who've just returned from patrolling the jungles north of Ikaanos.  They celebrate the end of their tumultuous tour with drinks and snacks, while dumping several loads in ",
        );
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(
          ' mouth in a 3-hour long session that leaves your slave considerably less hungry than before her night started. ',
        );
        t.apnpc.hunger += 15;
        text('  ');
      }
      text(' ');
      if (t.ran === 6) {
        text(' ');
        t.ran3 += 2;
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' serves a total of ');
        show(t.ran3, '_ran3');
        text(
          ' men during the night – ranging from a smelly, old academy professor to a couple of young studs with fresh bodies and friendly smiles. After about four hours, ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' wipes the last trails of semen away from her chin and returns home with her relatively meager income.  ',
        );
      }
      text(' ');
      if (t.ran === 7) {
        text(' ');
        if (t.apnpc.age <= 19) {
          show(t.apnpc.girlnames, '_apnpc.girlnames');
          text(' teenage mouth is very popular tonight, serving a total of ');
          show(t.ran3, '_ran3');
          text(
            ' men, ranging from a soldier who haven’t washed himself for weeks, to a rather kind gentleman who takes over an hour before he cums. The tips are rather generous, however. ',
          );
          s.tips += 15;
          text(' ');
        } else {
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' is approached by ');
          show(t.ran3, '_ran3');
          html(
            ' drunkards looking for a good time. After some slurred arguing amongst themselves about who gets to go first, they pay her and let her get to work. <br>' +
              '<br>' +
              'The alcohol makes it harder for her to get them off, forcing her to focus entirely on licking and sucking for all she’s worth. After about two hours and multiple sessions with each man, ',
          );
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' takes one final facial before the men stagger off into the night.');
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 8) {
        text(' A local merchant hires ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' to service him and his associates during a business meeting. She spends two hours under a very nice table helping ',
        );
        show(t.ran3, '_ran3');
        text(
          ' men maintain a clear head for business by gulping down load after load of their cum. Afterwards, the merchant thanks her for her assistance and promises to hire her the next time he has another meeting. ',
        );
        if (t.apnpc.girlid === 11) {
          text('The fact that the men were serviced by the famous rebel girl Aria, also earned her a nice tip. ');
          s.tips += 20;
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 9) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' services a total of ');
        show(t.ran3, '_ran3');
        text(
          " men during the night. Among her clients is a nervous young academy student who clearly had no experience and fled in shame after he accidentally flooded the girl's mouth with cum after only a few seconds. There were also an unpleasant event when she sucked off a middle-aged fat man who reeked of sweat until he covered her face in pearly white curtain of cum.  ",
        );
      }
      text(' ');
      if (t.ran === 10) {
        text(' ');
        t.ran3 += 3;
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' takes the initiative to summon a large group of clients for a dim lit session in a secluded room. All in all, ',
        );
        show(t.ran3, '_ran3');
        text(
          ' people take her up on that offer, and she spends about three hours giving long, slow oral service to patrons as they nurse their drinks and converse with each other.  ',
        );
      }
      text(' ');
      if (t.ran === 11) {
        text(' A nobleman with an armed escort stops by the place ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' is working to let his bodyguards blow off a little steam');
        if (t.apnpc.age <= 19) {
          text(" by hiring the teenage girl's services");
        }
        text('. He doesn’t participate, deeming her a “dirty ');
        if (t.apnpc.age <= 19) {
          text('little');
        }
        text(' whore unfit to service someone like him.” ');
        show(t.ran3, '_ran3');
        text(
          ' guards make use of her mouth, each one reaching climax quickly to avoid annoying the impatient nobleman. After the last man is finished, ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' wipes away the rivulets of cum running down her chin and returns home.  ');
      }
      text(' ');
      if (t.ran === 12) {
        text(' ');
        if (s.weatherroll <= 3) {
          t.ran += 5;
          text('A Spheremaster hosting a thunderstorm party hires ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(
            ' to attend to his guests in a back room. She spends almost five hours sucking off guests whenever they break off from the party and come to her, sometimes in groups of two or three at once. By the end of the night, she’s absolutely drenched in thick, musky jizz and she’s sucked down enough cum to substitute for a half-decent meal. ',
          );
          if (t.apnpc.girlid === 11) {
            text(
              'The Spheremaster is obviously satisfied that the girl in honor is no other than Aria Bianchi, which earns her (if her Master allows it) a large tip. ',
            );
            s.tips += 100;
          }
        } else {
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' puts her mouth to good use, serving a total of ');
          show(t.ran3, '_ran3');
          text(
            ' men over the course of her shift. Her customers include a passing nobleman who had her hop up in his carriage and suck him off as he traveled the streets, and a young, attractive mercenary that she almost doesn’t mind being forced to blow in exchange for money.',
          );
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 13) {
        text(' ');
        show(t.ran3, '_ran3');
        text(' thugs pay ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' for the privilege of using her throat. They’re very rough, abusing her mouth like a sex toy one after another, barely allowing her time to breathe, and taking care to make as much of a mess as they can, directing their cum all over her. What a fucking night. ',
        );
        t.ran5 += 15;
        text(' ');
      }
      text(' ');
      if (t.ran === 14) {
        text(
          ' A group of mercenaries, looking for some fun to lift their spirits after a harsh deployment, happily pony up the cash for a chance at ',
        );
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(' ');
        if (t.apnpc.age <= 21) {
          text('young');
        } else {
          text('slutty');
        }
        text(' mouth. She spends an hour and a half licking and sucking ');
        show(t.ran3, '_ran3');
        text(
          ' sweaty merc cocks. They’re a little rough on her, sometimes grabbing her head and force-fucking her face before dumping a load down her throat, but at least they pay well, giving a generous tip before leaving their exhausted cum dumpster on the floor. ',
        );
        t.ran5 += 10;
        text(' ');
        s.tips += 10;
        text('  ');
      }
      text(' ');
      if (t.ran === 15) {
        text(
          ' Several young academy students opt to celebrate their recent academic success with a blowjob from a whore. ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' is the lucky one selected for this “honor” and spends the next two hours sucking ');
        show(t.ran3, '_ran3');
        text(
          ' students off while also enduring the over-eager groping and awkward comments from young men who clearly have no experience with this sort of thing. ',
        );
      }
      text(' ');
      if (t.ran === 16) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' does an excellent job playing the role of the slutty cocksucker, serving a total of ');
        show(t.ran3, '_ran3');
        text(
          ' men during her shift. She swallows load after load of cum with a smile, and even manages not to show her discomfort when a dirty old hobo shoves his dick in her mouth and fucks her gagging throat before spilling his pungent seed all over her face.  ',
        );
      }
      text(' ');
      if (t.ran === 17) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' serves ');
        show(t.ran3, '_ran3');
        text(
          ' men in total, her most notable (and last) client being a Skyguard officer who pays her to worship his cock for an hour. He’s much nicer than most of her other customers, and she momentarily forgets that she’s being forced to whore herself out as she starts to enjoy sucking off someone who knows what soap is.  ',
        );
      }
      text(' ');
      if (t.ran === 18) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' works close to a tavern tonight and takes advantage of the location to easily find drunk men she can sidle up to with a smile and a seductive whisper, offering companionship in exchange for coin. Her efforts see some success, allowing her to lure a total of ',
        );
        show(t.ran3, '_ran3');
        text(' men into a nearby alley for a quick blowjob over the course of the night.  ');
      }
      text(' ');
      if (t.ran === 19) {
        text(' A group of big game hunters due to leave to hunt some nasty creatures in the morning pay ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' for a blowbang before they brave the wilderness. She spends about three and a half hours using her hands and mouth to satisfy them, ending the night with a stomach full of salty cum and her skin covered with sticky fluid.  ',
        );
      }
      text(' ');
      if (t.ran === 20) {
        text(' It is a fairly uneventful night for ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text('. She sucks off a total of ');
        show(t.ran3, '_ran3');
        text(' men who were mostly ordinary and uninteresting, although one man did have a truly massive cock which ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' spent an hour becoming intimately familiar with, exploring every square millimeter with her tongue and being rewarded with loads of salty jizz.  ',
        );
      }
      text(' ');
      if (t.ran === 21) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' services a group of ');
        show(t.ran3, '_ran3');
        text(
          ' men that pay her for the entire evening. They take turns letting her lick their ballsacks and each man gets to dump at least two loads down her throat in the almost four-hour long session.  ',
        );
      }
      text(' ');
      if (t.ran === 22) {
        text(' ');
        t.ran3 = random(4, 5);
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " serves a wide variety of customers tonight, ranging from a sadistic emboi to a feeble upper-class man who's having trouble ejaculating. She swallows a total of ",
        );
        show(t.ran3, '_ran3');
        text(' loads after having her jaws almost constantly wide-open for two hours.  ');
      }
      text(' ');
      if (t.ran === 23) {
        text(' ');
        t.ran3 = random(4, 9);
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' performs a total of ');
        show(t.ran3, '_ran3');
        text(
          ' blowjobs during the night, taking loads from both upper-class gentlemen with gentle hands and smelly old drunkards who want a quick relief.  ',
        );
      }
      text(' ');
      if (t.ran === 24) {
        text(' ');
        t.ran3 = random(8, 15);
        t.ran5 += t.ran3;
        text("There's no relief for ");
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' today, who takes on a total of ');
        show(t.ran3, '_ran3');
        text(
          ' customers. The bubbling jizm in her stomach satiates her enough for the entire evening and the girl is far away from hungry when she finally ends her shift after five hours.  ',
        );
      }
      text(' ');
      if (t.ran === 25) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' gets her tongue busy right away and services a total of ');
        show(t.ran3, '_ran3');
        text(
          " men tonight. One of them, a senior in his late 70s, keeps her occupied longer than the others, as he's having trouble getting off. The gentleman throws her a relatively good tip for the effort, however. ",
        );
        s.tips += 10;
        text('  ');
      }
      text(' ');
      if (t.ran === 26) {
        text(' ');
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(
          ' starts right away, with customers ranging from a group of inexperienced youths who get off fairly quickly to a sadistic soldier who stops her several times before ejaculating, which unfortunately prolongs her ordeal with over an hour.  ',
        );
      }
      text(' ');
      if (t.ran === 27) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' services only one man tonight,  ');
        if (t.man === 1) {
          text('a defamed colonel from Skyguard,');
        }
        text(' ');
        if (t.man === 2) {
          text('a young nobleman,');
        }
        text(' ');
        if (t.man === 3) {
          text('an unwashed soldier,');
        }
        text(' ');
        if (t.man === 4) {
          text("a commoner who's just won big at Furry's,");
        }
        text(' ');
        if (t.man === 5) {
          text('a renown adventurer,');
        }
        text(
          " who pays extra for the privilege of having her to himself. She has to endure a blowjob that stretches for over four hours, shifting between deepthroating, thorough cleaning sessions and degrading ball-sack scenes. The poor girl's jaws are cramping when the man finally drops his load over her tongue, which ",
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' swallows with a sigh of utter relief.  ');
      }
      text(' ');
      if (t.ran === 28) {
        text(' A total of ');
        show(t.ran3, '_ran3');
        text(' men uses ');
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(
          ' mouth as their cum dumpster tonight, her customers ranging from a smelly old soldier to a dashing Emerald gentleman. ',
        );
        if (t.apnpc.age <= 19) {
          text(
            'One of her patrons calls the girl "lil\' sis" during their session, which ends with him throwing a golden coin at the teenager - as tips for playing along in his dark fantasies. ',
          );
          s.tips += 10;
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 29) {
        text(' Poor ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " gets a rough start with one of her customers who almost suffocate the poor girl while doing some deepthroat experimentation. After that ordeal is over, there're ",
        );
        show(t.ran3, '_ran3');
        text(' other men waiting in line, who she obediently blows for the next couple of hours. ');
      }
      text(' ');
      if (t.ran === 30) {
        text(' After flexing her jaws and taking a "relax pill", ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' starts the night with a typical adventurer who wants a slow, peaceful blowjob in a secluded room, and ends it by serving a couple of loud-mouthed wannabe raiders that do everything to keep themselves from cumming prematurely.  ',
        );
      }
      text(' ');
      if (t.ran >= 31) {
        text(' ');
        t.ran3 += 2;
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' services a total of ');
        show(t.ran3, '_ran3');
        text(
          " men tonight, ranging from a brother duo who're celebrating a victory, to a group of elderly men who she has to work really hard to finish off – as if the disgust of smelly old cocks wasn’t enough.  ",
        );
      }
      html('<br><br> Her ');
      el('strong', {}, () => {
        text('Oral wear (+');
        show(t.ran5, '_ran5');
        text(')');
      });
      html(' has increased!<br>');
      if (t.apnpc.likesadist <= 39) {
        html('Her <strong>Happiness (-4)</strong> and <strong>Affection (-1)</strong> toward you have decreased!');
        t.apnpc.happiness -= 4;
        t.apnpc.masterlove -= 1;
        html('<br>');
      }
      text(' ');
      if (
        t.apnpc.likesadist <= 39 &&
        t.apnpc.masterlove <= 19 &&
        s.hatemod === true &&
        t.apnpc.hate <= 9 &&
        t.apnpc.traitnymfo <= 0
      ) {
        html(' Her <strong>Hate Trait Value (+1)</strong> has also increased!<br>');
        t.apnpc.hate += 1;
      }
      text(' ');
      t.show = 15 * t.ran3;
      text(' ');
      if (s.prosti[5] === 1) {
        t.show += 10;
        s.totgain += 10;
      }
      text(' ');
      if (s.prosti[6] === 1) {
        t.show += 5;
        s.totgain += 5;
      }
      text(' ');
      if (s.faction.ikaanos.corruption >= 75) {
        t.show += 5;
        s.totgain += 5;
      }
      text(' ');
      if (s.faction.ikaanos.corruption >= 90) {
        t.show += 5;
        s.totgain += 5;
      }
      text(' ');
      if (s.prosti[4] === 2) {
        t.show += 1;
        s.totgain += 1;
      }
      text(' ');
      if (s.prosti[4] === 3) {
        t.show += 5;
        s.totgain += 5;
      }
      text(' ');
      if (t.apnpc.prostscore >= 40) {
        t.show += 5;
        s.totgain += 5;
      }
      text(' ');
      if (t.apnpc.oralxp >= 80 && t.apnpc.prostscore <= 30) {
        t.apnpc.prostscore += 1;
      }
      text(' ');
      el('strong', {}, () => {
        show(t.show, '_show');
        text(' dollars added!');
      });
      text(' ');
      t.apnpc.oralwear += t.ran5;
      text(' ');
      if (t.apnpc.oralxp <= 119) {
        t.apnpc.oralxp += 1;
      }
      text(' ');
      s.totgain += 15 * t.ran3;
      text(' ');
      t.robbed = t.show;
      text(' ');
    }
    text(' ');
    if (t.apnpc.prostloc === 2) {
      text('  ');
      if (t.ran === 1) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' spends an hour together with ');
        show(t.ran3, '_ran3');
        text(' party-seeking noblemen who double-penetrate her for over an hour in a secluded and undisturbed place.');
      }
      text(' ');
      if (t.ran === 2) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' is forced to spend over an hour with ');
        show(t.ran3, '_ran3');
        text(
          " soldiers who play cards, drink beer and throw knifes while taking turns on dumping their spunk in the girl's holes.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' spends almost two hours together with ');
        show(t.ran3, '_ran3');
        text(
          ' Academy guys who\'re out looking for some "study relief" before moving on toward Crystal Heights. They use her both vaginally and orally, and sometimes she\'s forced to take on two manhoods at the same time. ',
        );
        if (t.apnpc.beauty >= 70) {
          text('At least one of ');
          show(t.apnpc.girlnames, '_apnpc.girlnames');
          text(" customers appreciates her unique beauty by throwing the girl a generous tip after they've finished.");
          s.tips += 15;
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 4) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' spends almost an hour together with ');
        show(t.ran3, '_ran3');
        text(
          " pelt hunters who've just returned to the city. They take turns on fucking her holes with their smelly manhoods, filling both her stomach and uterus with hot, oozing spunk.",
        );
      }
      text(' ');
      if (t.ran === 5) {
        text(' ');
        t.ran3 = 3;
        text('It’s a rather calm night for ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(', who only sees ');
        show(t.ran3, '_ran3');
        text(
          ' customers. The first is a man she vaguely recognizes as a slightly popular arena fighter, eager to spend his latest winnings on a quick fuck. The other two are a pair of friends, clearly having spent some time at the bar and now looking to get their drunken dicks wet before the night ends. One of the pair came after only about ten seconds of oral, to the amusement of his companion, and spent the rest of the time drunkenly pawing at ',
        );
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(' body as his friend fucks her.  ');
      }
      text(' ');
      if (t.ran === 6) {
        text(' After spending roughly an hour getting fucked in several positions by ');
        show(t.ran3, '_ran3');
        text(' men, ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' notices a shy young man with a voyeuristic streak watching her work. She manages to coax him into ponying up some cash to try out the things he’s been watching, and spends another hour giving him some experiences he’ll never forget. ',
        );
        t.ran3 += 1;
        text('  ');
      }
      text(' ');
      if (t.ran === 7) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' spends two hours blowing and fucking ');
        show(t.ran3, '_ran3');
        text(
          ' men from a local gang. They rail her pussy from behind one at a time, filling her with warm, slimy seed while she uses her mouth to keep them nice and hard. Afterwards, ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' moves on and hooks up with an arena fighter who lost his most recent match. He takes the opportunity to lift his spirits by using her for a half hour.  ',
        );
      }
      text(' ');
      if (t.ran === 8) {
        text(' ');
        t.ran3 += 3;
        text('It’s a long night, ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' sees more than ');
        show(t.ran3, '_ran3');
        text(
          ' customers in total. Her first clients set the tone for the whole night, being a group of mercs who fuck her as though they haven’t seen a woman in months. Immediately after they leave, she’s approached by three more men looking for a good time, seemingly unfazed by the prospect of sloppy seconds. The hours pass in a blur as she services clients in ones, twos, and sometimes more. ',
        );
        t.ran5 += 3;
        t.ran6 += 3;
        text('  ');
      }
      text(' ');
      if (t.ran === 9) {
        text(' ');
        t.ran3 += 1;
        text('A surprisingly friendly slave trader occupies ');
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(
          ' night. It turns out he has a tradition of making sure his male slaves get one last proper fuck with an attractive woman before they’re delivered to whomever purchased them, so your girl spends her time sucking and fucking a total of ',
        );
        show(t.ran3, '_ran3');
        text(
          ' slaves to give them a proper send-off. Playing the role of submissive slut for fellow slaves is likely the most degrading thing a slave can do, but at least ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' gets paid well with an extra generous tip. ');
        s.tips += 50;
        text('  ');
      }
      text(' ');
      if (t.ran === 10) {
        text(' ');
        t.ran3 += 4;
        text('A large group of ');
        show(t.ran3, '_ran3');
        text(' average-looking men approach ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' with a special request. They have a breeding kink and want to take turns cumming inside her. She agrees, knowing she won’t actually get pregnant, and spends three hours doing nothing except taking cock after cock inside her drooling pussy.  <br>' +
            '<br>' +
            ' By the end, her womb is absolutely filled with filthy seed. Her thighs are covered in it as it leaks from her pussy, and a large puddle beneath her attests to just how much cum has been poured inside her over the last three hours.  ',
        );
      }
      text(' ');
      if (t.ran === 11) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' is slightly concerned when ');
        show(t.ran3, '_ran3');
        html(
          ' hooded men approach her. They say nothing, but hand her exactly as much cash as she charges for full service. She finds this a bit odd, but shrugs and drops to her knees. The complete lack of any verbal sound from the men is unnerving, but their cocks are normal enough, as is the cum they flood her mouth with. <br>' +
            '<br> They also fuck her just like any other man would, and soon ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' thinks of them as just any other group of clients.  ');
      }
      text(' ');
      if (t.ran === 12) {
        text(' ');
        t.ran3 += 4;
        t.ran5 += 4;
        t.ran6 += 6;
        text('A merchant celebrating a successful business venture at a nearby tavern pays sends for ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' to service him. While the girl sucks him off beneath the table, he loudly announces that he’s feeling generous and would cover the cost for anyone else who wants to fuck her. Your girl ends up bent over the bar while the merchant and patrons of the tavern use her, keeping a running tally by writing on her thighs. By the end of the night, she’s been fucked by ',
        );
        show(t.ran3, '_ran3');
        text(' men, and is also handed a generous tip. ');
        s.tips += 50;
        text('  ');
      }
      text(' ');
      if (t.ran === 13) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' sees ');
        show(t.ran3, '_ran3');
        text(
          ' customers in total, including a handsome nobleman slumming it as well as a dirty thug who seems to enjoy treating her as roughly as he can get away with. At the end of the night the girl limps home with some new bruises and sore, cum-stained holes. ',
        );
        t.ran6 += 10;
        text('  ');
      }
      text(' ');
      if (t.ran === 14) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' is hired by ');
        show(t.ran3, '_ran3');
        text(
          ' friends having a mild debate over the best kind of sex over a few drinks in a tavern. One claims that vaginal is best, while another maintains that oral from a skilled cocksucker is far better. They enlist ',
        );
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(
          ' help in resolving the argument first by having her service them under the table, then by bending her over it and ramming her pussy. After three hours and an uncountable amount of oral and vaginal creampies, her clients reluctantly agree to a stalemate.  ',
        );
      }
      text(' ');
      if (t.ran === 15) {
        text(' A local gang leader hires ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' to serve as entertainment for his captains. She spends about four hours seeing to the needs of ');
        show(t.ran3, '_ran3');
        text(" thugs and raiders. Although a little intimidated by the nature of the men that're fucking her, ");
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' does her best, sucking down load after load of cum and being taken vaginally in almost every position imaginable. ',
        );
        t.spec = true;
        text('  ');
      }
      text(' ');
      if (t.ran === 16) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' is approached by a whimsical noble who specifically requests that she should pretend like she’s not enjoying herself. She finds this odd, but agrees, and spends about an hour having some of the most boring sex she’s ever had, even as a whore. The nobleman seems to get off on her lack of enjoyment, and sends her off with a smile afterwards. <br>' +
            '<br>The rest of the night is average and unremarkable. ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' returns home having seen a total of ');
        show(t.ran3, '_ran3');
        text(' customers over the course of the night.  ');
      }
      text(' ');
      if (t.ran === 17) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' services a total of ');
        show(t.ran3, '_ran3');
        text(
          ' men, who use her in various ways – one is a filthy pelt hunter who rams her pussy for several hours, while another uses her mouth to dump over ',
        );
        show(t.ran5, '_ran5');
        text(' loads down her gullet. ');
        if (t.ran5 >= 6) {
          text("That dude must've had an EverCock implant or something.");
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 18) {
        text(' ');
        if (t.apnpc.girlid === 1) {
          t.ran3 = random(7, 18);
          text(
            "Lovisa's petite figure has to endure a lot tonight as she's ordered down to a basement in a nearby tavern, where she's forced to service a total of ",
          );
          show(t.ran3, '_ran3');
          text(
            " men that are in the middle of a poker game. It's a long night, with unimaginable amounts of cum, filling both her stomach and womb as the men either get their cocks blown underneath the table or use a break to fuck the cute little Scandie in a nearby room. ",
          );
          t.ran5 += t.ran3;
          t.ran6 += t.ran3;
          text(' ');
        } else {
          text('Tonight, ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' serves a group of Industrial workers, ');
          show(t.ran3, '_ran3');
          text(
            " in total, who use her body as a fucktoy while talking, drinking beers and eating nuts in a small conversational room. The girl's customers are neither polite nor overly-abusive - it's just like any other common session for an Ikaanian whore.",
          );
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 19) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' serves a total of ');
        show(t.ran3, '_ran3');
        text(
          ' lower-class men tonight – who use her as any other common whore without any fancy courtship, free drinks or tips.  ',
        );
      }
      text(' ');
      if (t.ran === 20) {
        text(' ');
        if (t.apnpc.girlid === 1 && t.apnpc.prostscore >= 9) {
          t.ran3 = 1;
          text(
            'One of Lovisa\'s regulars, an over-weight middle-aged professor, almost crushes the petite Scandie while he roleplays a professor-student act with his whore in a secluded room. She has to call her customer "Professor Dire" and ask him for leniency on her grades by offering sexual services in return. The act ends, as usual, with an hour-long blowjob where he forces her to stick her butt out, with the threat of an imaginary whip if she tries to relax her hips. ',
          );
        } else {
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' services a special group of customers tonight, composed of ');
          show(t.ran3, '_ran3');
          text(
            ' men demanding access to all her holes. They fuck the poor girl for well over two hours in a secluded room that quickly fills up with the sharp smell of sweat and other pungent body fluids. There are no tips as the group of men leaves her panting body alone on the mattress.',
          );
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 21) {
        text(' ');
        t.ran3 += 1;
        text(' ');
        if (t.apnpc.girlid === 18) {
          text(' ');
          t.cum = t.ran3;
          text(' ');
          t.cum *= 3;
          text(' ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' is approached by ');
          show(t.ran3, '_ran3');
          text(
            ' brothers from Emerald City. The guys say they specifically want to fuck a tribal girl and spend the next three hours roleplaying that ',
          );
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(
            ' is a prisoner of war, caught after a fierce fight, and that she now has to repay her crimes by blowing their cocks. When the session is over, a total of ',
          );
          show(t.cum, '_cum');
          text(" loads of hot cum rest inside Laika's belly. ");
        } else {
          text(' ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' services a total of ');
          show(t.ran3, '_ran3');
          text(
            " men tonight. One is a gentle shop owner from Whitehaven, another is a retired soldier who tells her stories about the Empress wars and one is an ex-arena champion who's a little rough when moving on from the foreplay. ",
          );
          if (t.apnpc.prostscore >= 3) {
            text("All in all, it's a typical night without any special happenings or extravagant tips.");
          }
          text('   ');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 22) {
        text(' ');
        if (t.apnpc.girlname === 1 && t.apnpc.prostscore >= 5) {
          html(
            'Poor Lovisa has to service "Professor Dire" tonight again, one of her regulars. The over-weight professor will not have anyone else than the petite Scandinavian girl, who he forces to roleplay another round of teacher-student scenes. Tonight, Lovisa needs to act as she\'s just been caught cheating and needs to provide a two-hour long blowjob to avoid expulsion. <br>' +
              '<br>' +
              'It all ends with a rough doggy-fuck, which sends Lovisa flailing around like a fuckdoll before the professor soils her with his large load of jizm. ',
          );
          t.speclov = true;
        } else {
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' services a total of ');
          show(t.ran3, '_ran3');
          text(
            " men tonight, who use her as a fucktoy in a secluded room. One of them leaves a tip, but your prostitute later discovers it's a worthless sham coin.",
          );
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 23) {
        text(' ');
        if (t.apnpc.girlid === 5) {
          text('Piper ends up with ');
          show(t.ran3, '_ran3');
          text(
            " men whom she's had dealings with before during her years at Miss Devious. It's obvious that they enjoyed her back then and now take great joy in seeing her back on the market. Your girl rides through three foggy hours of rough sex, choking cocks and warm jizm before the men are finally satisfied and leave her panting body alone in the room.",
          );
        } else {
          text('A total of ');
          show(t.ran3, '_ran3');
          text(' men use ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' tonight, both orally and vaginally in various states of roughness.');
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 24) {
        text(' ');
        if (t.apnpc.girlname === 11) {
          html(
            "A group of middle-class pro-sphere men take great joy in fucking the famous rebel leader Aria Bianchi, who's now mentally and sexually subdued – an obvious victory for the patriarchy and the second republic. <br>" +
              '<br>' +
              "Three painful hours pass slowly and Aria gets to feel every part of her body expanded by her customers' large manhoods. They finally leave the panting girl alone, after throwing her a small tip",
          );
          if (t.apnpc.likesadist <= 39) {
            text(' that adds more fuel to the already disgraceful act');
          }
          text('. ');
          s.tips += 2;
          text(' ');
        } else {
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' ends up with a group of ');
          show(t.ran3, '_ran3');
          html(' men belonging to the upper middle classes, who command her to roleplay as a virgin. <br><br>');
          if (t.apnpc.per >= 40) {
            text(
              "Thanks to your girl's high Performance skill, she does an exemplary job, moaning and shrieking as the men takes her from behind, burst through her hymen and pound her tight pussy. The act earns her a formidable tip. ",
            );
            s.tips += 100;
          } else {
            text(
              "Your girl's Performance skill is mediocre at best and she tries to play her role mostly by lying still while letting out an occasional whimper. The men are satisfied, but she receives no extra tips for her act.",
            );
          }
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 25) {
        text(' ');
        t.ran3 += 3;
        text('A total of ');
        show(t.ran3, '_ran3');
        text(' men uses ');
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(
          " body tonight, ranging from a group of sadistic emkids who constantly pinch her nipples and slap her face, to an elderly man who's still a virgin.  ",
        );
      }
      text(' ');
      if (t.ran === 26) {
        text(" A larger group of workers, belonging to the Foreman's Guild at Westside Assembly Plant, hire ");
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' as their fuck-toy for tonight.  <br><br>' +
            ' The poor girl spends over five hours of hard, bodily labor, using every last drop of energy she has to satisfy the captious ensemble of pussy-hungry men.  ',
        );
      }
      text(' ');
      if (t.ran === 27) {
        text(' ');
        t.ran3 += 1;
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' services a total of ');
        show(t.ran3, '_ran3');
        text(
          " men tonight, ranging from a destitute man who wants to spend his last savings on pussy, to a wannabe gangster who leaves the girl's ass red from excessive spanking games. ",
        );
        t.apnpc.spankmarks += 30;
        html("<br><br> It's a pretty ordinary night that could have been much worse, however.  ");
      }
      text(' ');
      if (t.ran === 28) {
        text(' One particular man asks for ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' and pays enough to have the girl for himself tonight. ');
        if (t.apnpc.girlid === 1 && t.apnpc.prostscore >= 10) {
          text(
            "Unfortunately, it's one of Lovisa's regulars, who uses her for a stepdaughter-father roleplay that involves spanking, deepthroating and long, grueling sessions in bed, with the heavy-set man lying like a huge sack of rice over the panting girl as she fucks her pussy from behind.",
          );
        } else {
          html(
            '<br><br>' +
              "He's neither too rough or too gentle, giving the girl exactly what she thought she'd get – a sweaty fuck, while not forced to either blow him or offer massage, and a total of three large loads in or on various places of her body.",
          );
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 29) {
        text(' A total of ');
        show(t.ran3, '_ran3');
        text(' men use ');
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(
          " body tonight – ranging from a curious Academy professor who's mostly out looking for friendly companionship, to a group of younger brothers who want nothing more than satisfy themselves with a wet, welcoming pussy.  ",
        );
      }
      text(' ');
      if (t.ran === 30) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " starts the night with a soldier, who tells the girl stories from The Border Wars while fucking her pussy gently and slowly, like she's an old sweetheart he's just gotten back to after an eight-month tour in the jungles. The pace, and roughness, increase later during the night, when she's forced to service a group of horny emkids that're in the neighborhood for some \"cheap pussy\" before heading to a party in Hamilton Square.  ",
        );
      }
      text(' ');
      if (t.ran >= 31) {
        text(' A total of ');
        show(t.ran3, '_ran3');
        text(' men take advantage of ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " tonight. They use her in every hole, with no regards to her own feelings or emotions. Customers range from docile middle-class men to thrill-seeking ex-raiders who's in town to slam as much ass and pussy as possible.  ",
        );
      }
      html('<br><br> Her ');
      el('strong', {}, () => {
        text('Oral wear (+');
        show(t.ran5, '_ran5');
        text(')');
      });
      html(' has increased!<br> Her ');
      el('strong', {}, () => {
        text('Vaginal wear (+');
        show(t.ran6, '_ran6');
        text(')');
      });
      html(' has increased!<br>');
      if (setup.raanaTeenGrowthAttemptV1608(t.apnpc, 'analxp', t.ran === 4, true, t.apnpc.analxp, 1000000)) {
        text(' Her ');
        el('strong', {}, () => {
          text('Anal wear (+');
          show(t.ran5, '_ran5');
          text(')');
        });
        html(' has increased!<br>');
        t.apnpc.analwear += t.ran5;
        t.apnpc.analxp += 1;
        if (t.apnpc.analvirgin === true) {
          t.apnpc.analvirgin = false;
        }
      }
      text(' ');
      if (t.apnpc.likesadist <= 39) {
        html('Her <strong>Happiness (-5)</strong> and <strong>Affection (-3)</strong> toward you have decreased!');
        t.apnpc.happiness -= 5;
        t.apnpc.masterlove -= 3;
        html('<br>');
      }
      text(' ');
      if (
        t.apnpc.likesadist <= 39 &&
        t.apnpc.masterlove <= 19 &&
        s.hatemod === true &&
        t.apnpc.hate <= 9 &&
        t.apnpc.traitnymfo <= 0
      ) {
        html(' Her <strong>Hate Trait Value (+1)</strong> has also increased!<br>');
        t.apnpc.hate += 1;
      }
      text(' ');
      t.show = 25 * t.ran3;
      text(' ');
      t.apnpc.tempstamina -= 10;
      text(' ');
      t.apnpc.humiliation += 3;
      text(' ');
      if (t.apnpc.oralxp <= 99) {
        t.apnpc.oralxp += 1;
      }
      text(' ');
      if (t.apnpc.pussyxp <= 99) {
        t.apnpc.pussyxp += 1;
      }
      text(' ');
      if (t.apnpc.virgin === true) {
        t.apnpc.virgin = false;
      }
      text(' ');
      if (t.apnpc.prostscore >= 40) {
        t.show += 8;
        s.totgain += 8;
      }
      text(' ');
      if (t.apnpc.oralxp >= 70 && t.apnpc.pussyxp >= 70 && t.apnpc.prostscore <= 30) {
        t.apnpc.prostscore += 1;
      }
      text(' ');
      if (s.prosti[5] === 1) {
        t.show += 10;
        s.totgain += 10;
      }
      text(' ');
      if (s.prosti[6] === 1) {
        t.show += 8;
        s.totgain += 8;
      }
      text(' ');
      if (s.faction.ikaanos.corruption >= 75) {
        t.show += 5;
        s.totgain += 5;
      }
      text(' ');
      if (s.faction.ikaanos.corruption >= 90) {
        t.show += 5;
        s.totgain += 5;
      }
      text(' ');
      if (s.prosti[4] === 2) {
        t.show += 1;
        s.totgain += 1;
      }
      text(' ');
      if (s.prosti[4] === 3) {
        t.show += 5;
        s.totgain += 5;
      }
      text(' ');
      el('strong', {}, () => {
        show(t.show, '_show');
        text(' dollars added!');
      });
      text(' ');
      t.robbed = t.show;
      text(' ');
      t.apnpc.oralwear += t.ran5;
      text(' ');
      t.apnpc.pussywear += t.ran6;
      text(' ');
      s.totgain += 25 * t.ran3;
      text(' ');
    }
    text(' ');
    if (t.apnpc.prostloc === 4) {
      text(' ');
      t.apnpc.prostscore += 1;
      text('  ');
      if (t.ran === 1) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' meets up with ');
        show(t.ran3, '_ran3');
        text(
          ' older gentlemen from an upper-class district who she spends the night with at a local bar. After an hour of talking and engaging in other jovial events, she acts as a glorified fuck-toy in a secluded room, before her company leaves to continue their night elsewhere. ',
        );
        if (t.apnpc.age <= 19) {
          text('The fact that ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' is young enough to be a daughter to most of her clients earns her several tips during the night. ');
          s.tips += 20;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' courts a total of ');
        show(t.ran3, '_ran3');
        text(
          ' gentlemen at various locations and spends the whole night talking, laughing, blowing cocks and spreading her legs – always in a professional fashion and never to clients who are too poor to pay what she demands from them. ',
        );
        if (t.apnpc.oralxp >= 70) {
          show(t.apnpc.girlnames, '_apnpc.girlnames');
          text(' incredible oral skills earns her a large tip from one exceptionally rich customer. ');
          s.tips += 30;
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " spends the night with a crew of highly distinguished gentlemen, acting more like an all-men's girlfriend than the fuck-toy she actually is. There are talks, free drinks, jovial courtship and many interesting anecdotes. It all ends with ",
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' having to spread her legs and taking a few loads, however. ');
        if (t.apnpc.girlid === 1 && t.apnpc.age <= 19) {
          html(
            '<br><br>' +
              'One of these gentlemen, who you suspect is of noble birth, takes great joy in sexually using a petite Scandi girl like Lovisa and throws her a large tip after dumping his last load in her womb. ',
          );
          s.tips += 50;
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 4) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' courts a total of ');
        show(t.ran3, '_ran3');
        text(
          ' men at bars and local restaurants, with whom she spends the night talking, laughing and playing games. In the end, all clients demand that she either spreads her legs or takes their loads, which she does, professionally and without a flinch of disgust in her eyes.  ',
        );
      }
      text(' ');
      if (t.ran === 5) {
        text(' ');
        if (t.apnpc.girlid === 45) {
          text(
            'Stacey\'s hired by another relic hunter who can\'t believe the girl is now working on the streets. The "colleague" takes great pleasure in banging Stacey, however, spending over two hours fucking her pussy in various positions before finishing off inside her mouth.',
          );
        } else {
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' meets up with a total of ');
          show(t.ran3, '_ran3');
          text(
            ' gentlemen during the night – ranging from a learned academy professor to an upper-class plumber out looking for some fun. She acts like a professional escort, laughing, talking and getting free drinks, but always ends up taking a load of cum either in her mouth or in her womb. ',
          );
          if (t.apnpc.girlid === 1) {
            text(
              'One of the men really enjoyed getting familiar with a young Scandie, and throws the blond girl a large coin as a tip. ',
            );
            s.tips += 100;
          }
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 6) {
        text(' ');
        t.ran3 += 1;
        if (t.apnpc.age <= 19) {
          text('A group of esteemed academy professors hire ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(
            " to act as tonight's entertainment – her young age being favorable to quench the middle-aged men's forbidden yearnings toward their female students.",
          );
        } else {
          text('A group of Skyguard officers looking for something "more" than just a cum-dumpster, hire ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(" to act as their entertainment for tonight's celebrations.");
        }
        text(
          ' Your girl spends the following three hours serving the men in a wide variety of ways – massages, funny anecdotes, dancing, oral jobs and a couple of classic fucking sessions in a nearby secluded room. ',
        );
        if (t.apnpc.girlid === 11) {
          text(
            "The men will probably never forget the night they got serviced by the famous Aria Bianchi – a feared rebel leader just a couple of years ago – and now a devoted sex slave selling her body willingly to her Master's customers.",
          );
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 7) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " is hired by a married couple who uses her as a masseuse, servant and fucktoy. Your girl licks the other woman's pussy, gobbles on her man's cock and in a grand finale, performs cunnilingus on the woman while the man rams her pussy from behind – for almost an entire hour. Fortunately, the tips are very generous. ",
        );
        s.tips += 50;
        text('  ');
      }
      text(' ');
      if (t.ran === 8) {
        text(' ');
        if (t.apnpc.girlid === 11) {
          text("Happy to get the opportunity to use the famous rebel leader as tonight's entertainment, ");
          show(t.ran3, '_ran3');
          html(
            ' elderly men from the upper classes bring her to a lavish penthouse in Whitehaven, where they listen to her stories and marvel at her writhing body as she puts up a dancing performance. <br>' +
              '<br>' +
              " There's no escaping the carnal obligations, however, and poor Aria has to both swallow and clench her legs to keep the men's flowing juices to escape her body and soil what she's wearing.",
          );
        } else {
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' entertains a total of ');
          show(t.ran3, '_ran3');
          text(
            ' men tonight – ranging in types from a tired Skyguard chief to an oral fixated academy youth who forces your girl to taste his manhood in various perverted ways. ',
          );
          if (t.apnpc.beauty >= 70) {
            show(t.apnpc.girlnames, '_apnpc.girlnames');
            text(' exceptional beauty earns her an extra tip from one of the customers, however.');
            s.tips += 25;
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 9) {
        text(' ');
        if (t.apnpc.girlid === 1) {
          html(
            "Being a petite Scandinavian girl in Ikaanos isn't easy, and a girl with that statue gets a lot of attention. Tonight, poor Lovisa is forced to service a smelly old man who's her absolute fan – a wealthy tradesman from south Ikaanos, who enjoys groping her small tits and slender thighs as she entertains him with stories and cute gasps as his fingers goes too far inside her panties. <br>" +
              '<br>' +
              ' But he saves the worst parts for last – by forcing Lovisa to blow his pungent groin – hour after hour – in a secluded room on the backside of a bar. The only thing saving this horrible night from total disaster is his usual generous tips.',
          );
          s.tips += 100;
          text(' ');
        } else {
          text('Tonight, ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' services a total of ');
          show(t.ran3, '_ran3');
          text(
            " men – one an old Assembly plant foreman with enough bribes on his pocket to live out his last years in glory, and another a disgraced Spheremaster who tells her stories about the Mastersphere that's so fantastic they're probably only half-true. It's a pleasant night, at least for her customers, and she's thrown a small tip by one of the gentlemen. ",
          );
          s.tips += 5;
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 10) {
        text(' A man belonging to the high nobility insists that ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " should follow him to his mansion, with the promise of a large tip if she complies. The nervous girl agrees and spends the entire evening servicing the nobleman and his friends in a luxury-soaked house in Crystal Hills. Your girl gets to experience fine wine, great food, loud music and the taste of cum in a foggy atmosphere that's more dreamlike than real. It's only the heavy purse of gold she feels pressing against her tits as she walks over Crystal bridge that assures her it did actually happen. ",
        );
        if (t.apnpc.beauty >= 70) {
          show(t.apnpc.girlnames, '_apnpc.girlnames');
          text(' exceptional beauty seems to have earned her an extra tip as well.');
          s.tips += 35;
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 11) {
        text(' ');
        if (s.weatherroll <= 3) {
          text('Despite the rain, ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' spends the night going from bar to bar, servicing a total of ');
          show(t.ran3, '_ran3');
          text(
            " men, which she entertains with her skilled ways of arousing the opposite sex – both through intellectual conversations and the mesmerizing features of a young female's body.",
          );
        } else {
          text("It's relatively quiet tonight, with a heavy fog coming in from the Irendorian Sea. Despite this, ");
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' finds a total of ');
          show(t.ran3, '_ran3');
          text(
            ' men to service, and does so professionally, offering both her wits and physical features for her customers to indulge in.',
          );
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 12) {
        text(' ');
        t.ran5 += 3;
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' meets up with a total of ');
        show(t.ran3, '_ran3');
        text(
          ' men – one is an incredibly well-built warrior, over 7 feet tall, making your girl look like a small child when they walk side by side to a nearby bar. Another guy is a young ',
        );
        action('emboi', () => {
          s.history = 33;
          popup('History');
        });
        text(
          ' who throws your girl drinks as he brags about his fabulous life – before ending the night by power-fucking her in a restroom booth inside one of the many bars they visited.  ',
        );
      }
      text(' ');
      if (t.ran === 13) {
        text(' ');
        if (t.apnpc.girlid === 2) {
          text('A gang of professional thugs hire ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          html(
            ' for tonight, thrilled to have one of their old associates, A Westside Punk, as their fuckhole. And she really gets to hear it, despite trying to put on a good smile and answer in a cocky, but still appealing, way when they humiliate her. <br>' +
              '<br>' +
              "The humiliation grows even worse when she's forced to choke on their cum, bubbling down and up her throat, and when she finally walks away with cum dripping down the sides of her thighs. ",
          );
        } else {
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(
            " hooks up with a well-cut gentleman from Emerald City and experience a lavish evening with drinks, good stories and genuine laughs. He's a real charmer, good-looking and polite, even if the last hour, spent in a wide bed at a fancy tavern, is both taxing and rough. ",
          );
          t.spec2 = true;
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 14) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' spends her first hour servicing an older gentleman who doesn’t even use her for sex – she only has to bite his ears and tickle his feet.  <br>' +
            '<br>' +
            " Your girl spends the last two hours with a group of emkids who tell her witty jokes and brag about their parents' wealth, before filling her holes with cum and leaving the exhausted girl with just a meager tip. ",
        );
        s.tips += 15;
        text('  ');
      }
      text(' ');
      if (t.ran === 15) {
        text(' ');
        if (t.apnpc.girlid === 11) {
          html(
            'The notorious Aria Bianchi, now broken into obedience and ready for cum, services a group of elderly gentlemen who well remember the chaotic oust attempt she performed a while back.  <br>' +
              '<br>' +
              ' After questioning the girl about it, laughing at her failure and that it eventually turned her into a whore, the group of ',
          );
          show(t.ran3, '_ran3');
          text(
            ' men pound her pussy and throat for several hours, before leaving the shivering and cum-soaked girl alone in a small room, where she can ponder about her legendary misfortune.',
          );
        } else {
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' services a total of ');
          show(t.ran3, '_ran3');
          text(
            ' men at various locations, tasting both their generosity in tips and their hot cum, after entertaining them with anecdotes from her past and her skilled feminine ways of making customers feeling relaxed. ',
          );
          s.tips += 10;
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 16) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " spends the entire evening together with two gentlemen from Ikaanos' finer areas, laughing, drinking and talking about the old days before the second republic. The last two hours are foggy, as the two men slowly and gently fuck their prostitute in a small hotel room, taking turns on the front and back seat. ",
        );
        s.tips += 2;
        text('  ');
      }
      text(' ');
      if (t.ran === 17) {
        text(' A would-be nobleman needing to impress some guests of much higher station hires ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' to act as his servant for a night as he has no slaves of his own. She plays the role most admirably, first serving the guests food and drink then putting her mouth to good use and ensuring they are suitably entertained as they dine. Afterwards, as everyone socializes, she encourages guests to take her into a side room for more fun whenever they please. She licks pussies, sucks cocks, and takes loads of cum inside her holes over the course of the night. ',
        );
        if (t.apnpc.beauty >= 70) {
          show(t.apnpc.girlnames, '_apnpc.girlnames');
          text(' exceptional beauty earns her an extra tip as well.');
          s.tips += 25;
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 18) {
        text(' A lonely middle-class man wanting to experience some refined companionship hires ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' as an escort for the night. He treats her to dinner at the best restaurant he can afford and she does an exemplary job of pretending like he isn’t the most boring person she’s ever met. Afterwards, he takes her to his modest house and wastes no time bedding her. The sex is boring and unenjoyable, but ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' once again does a wonderful job of faking her pleasure, begging him to use her however he wants. She ends the night with a couple fresh creampies and a nice tip. ',
        );
        s.tips += 30;
        text(' ');
      }
      text(' ');
      if (t.ran === 19) {
        text(' A group of experienced mercenaries who sometime work together hire ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' to serve as entertainment for a little get together they’re having. She spends most of her time serving drinks and listening to tales of previous jobs as they all reminisce about the “good old days” and argue, laugh, and carry on in the way only a group of true friends can. <br>' +
            '<br>  They end the night with a small orgy, with ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' spending most of it with her face buried in the cunt of a mid-thirties woman while her partners take turns railing the slave from behind, though the woman herself also takes her fair share of the cocks. By the end, ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' is slurping creampies from the woman’s pussy while feeling warm cum dripping out of her own well-fucked slit.  ',
        );
      }
      text(' ');
      if (t.ran === 20) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' spends her time in Crystal Hills, offering her services as an escort to the upper-class citizens of the area. She ends up serving a total of ',
        );
        show(t.ran3, '_ran3');
        html(
          ' people, her clients ranging from a minor noble to a popular arena fighter. She provides a higher level of service than a mere whore, offering companionship and a refined experience in addition to the privilege of fucking her.  <br>' +
            '<br>' +
            ' Her night is mostly spent acting as arm candy in public and showing off her more sensual skills in private. She never leaves a client unsatisfied, making sure to thoroughly drain their balls of cum in or on her before their time is up.  ',
        );
      }
      text(' ');
      if (t.ran === 21) {
        text(' A Spheremaster hosting a large party for the highest echelons of Ikaanian society likes the look of ');
        if (t.apnpc.age <= 21) {
          text('young');
        }
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' and hires her to serve as nude entertainment. She plays the role of high-class whore quite well, generally managing to avoid appearing like a boorish peasant while socializing and seducing the guests and even takes a few opportunities to sing your praises to a few select clients in a bid to increase your reputation.  <br>' +
            '<br>' +
            ' Although she isn’t just a cumdumpster, she does take a truly prodigious amount of cock over the course of the night. The Spheremaster forbids her from cleaning herself up, so as the hours pass, she gets more and more disheveled and cum-stained, which in turns encourages more guests to use her. The night ends with every guest running a creampie train on her pussy, which leaves her quite sore. The generous tips more than make up for the heavy use, though.',
        );
        s.tips += 100;
        t.ran5 += 5;
        text('  ');
      }
      text(' ');
      if (t.ran === 22) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' has a particularly unpleasant night. She can’t seem to find a single client that isn’t either a dirty old man who wants her to perform every degrading act imaginable, or a middle-aged slob looking to fulfill a power fantasy by treating her as roughly as allowed. Despite her current job being more “paid companion you can fuck” than “cheap whore,” it would seem that all her customers are really only interested in the sex. One man is quite aggressive about feeling her up in public, getting a kick out of treating her like a loose slut while she tries to act dignified. Still, she maintains the appearance of a consummate professional throughout the night, never showing her displeasure as she takes disgusting cocks in every hole. Fortunately, the tips are rather good tonight. ',
        );
        s.tips += 75;
        text('  ');
      }
      text(' ');
      if (t.ran === 23) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' sees ');
        show(t.ran3, '_ran3');
        text(
          ' clients tonight, the most notable of which is a prestigious arena fighter. She gives the scarred, grizzled man a nice massage, relaxing his sore muscles after a day of fighting. Of course, she doesn’t forget the “happy ending” and happily swallows his load afterward. Seeing that her client isn’t yet satisfied, she lets him bend her over the massage table and do her from behind for a good half hour. Freshly creampied, she bids the gladiator a fond farewell before leaving to seek out her next customer.  ',
        );
      }
      text(' ');
      if (t.ran === 24) {
        text(' Tonight’s escort shift for ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' proves to be fairly average. Lonely old men with too much money to burn seeking companionship and false affection is par for the course with this line of work, and that’s what your girl deals with all night. She tends to the needs, both physical and emotional, of ',
        );
        show(t.ran3, '_ran3');
        text(
          ' lonely customers. Because of the nature of her clients, this shift is filled with more gentle, loving sex and so the wear on her holes is a little less than usual.',
        );
        t.ran5 -= 1;
        text('  ');
      }
      text(' ');
      if (t.ran === 25) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' has a nice night while hanging out at an upscale tavern. Picking her marks carefully, your slave subtly encourages men who look wealthy and lonely to buy her a drink. She cuts the image of a mysterious, sexy temptress waiting for someone to work up the nerve to approach her. Those that do find her most agreeable, and over a five-hour period ',
        );
        show(t.ran3, '_ran3');
        text(
          ' men take her up on an offer of paid companionship. She does her job wonderfully, doing everything from listening to sob stories by drunk old men to acting like a complete cumslut behind closed doors. ',
        );
        if (t.apnpc.age <= 20) {
          text('Her young age also seems to have earned her an extra tip. ');
          s.tips += 25;
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 26) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' works as an escort, seeing ');
        show(t.ran3, '_ran3');
        text(
          ' customers during her shift. One of her clients is a high-class mercenary, who spends about an hour regaling her with war stories before taking her to his bedroom. She also meets a young man, the son of a noble, who has just come of age and is looking to learn the pleasures of the flesh. She spends a good two hours introducing this noble scion to the many pleasures a skilled lover can give him.  ',
        );
      }
      text(' ');
      if (t.ran === 27) {
        text(' A merchant hosting a small party with his business partners to celebrate a major deal, hires ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' as entertainment. She spends the night among dignified businessmen and women, flaunting her half-naked body for their enjoyment.  <br>' +
            '<br>' +
            ' She also spends plenty of time on her knees, sucking a cock or licking a pussy as everyone talks and drinks. She isn’t only here for sex, though, also taking the time to converse with guests, smiling and nodding as she listens to dreary explanations of business practices and allowing them to boast about themselves. By the end of the night, she’s swallowed several loads and taken several more in her womb. The tips are generous at occasions like these, however. ',
        );
        s.tips += 90;
        text(' ');
      }
      text(' ');
      if (t.ran === 28) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' is approached by a powerful Spheremaster early during the evening. He hires her as his companion for the night, and treats her to a very fancy dinner.  <br>' +
            '<br>' +
            ' He’s apparently very happy to have someone he can talk to without constantly worrying about political machinations and whether he can be himself without someone using it against him. After dinner, he takes her back to his estate within the city. She gives him a wonderful massage, letting him relax and forget about all his worries. Then he takes her to his chambers and makes love to her with a surprising gentleness. She sucks him off first, then he takes her in missionary for a while, ending the night by dousing her belly in his cum. ',
        );
        t.ran5 -= 1;
        if (s.weatherroll <= 6 || t.apnpc.girlid === 1) {
          s.tips += 100;
        }
        text('  ');
      }
      text(' ');
      if (t.ran === 29) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' sees to the needs of ');
        show(t.ran3, '_ran3');
        text(
          ' high-class customers tonight. Among her clients are a wealthy merchant who makes sure to use her very roughly before his time with her ends, and the bodyguard of a fairly influential nobleman who just wants someone to talk to about the stresses that come with his job. Not that that stops him from happily bending her over and fucking her slutty holes from behind, adding his own cum to the merchant’s in her womb.  ',
        );
      }
      text(' ');
      if (t.ran === 30) {
        text(' ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' has an unusually busy shift. It would seem that quite a few men (and a few women) of high station wish to receive her affections, so she spends almost the entire night talking to and bedding all sorts of people. Although she only sees one person at a time, she still manages to work her way through an impressive number of customers. By the time she comes off shift, her stomach is full of both salty white seed and fem-cum, and a near-constant stream of jizz leaks from her overfilled womb and out her pussy.',
        );
        t.ran5 += 10;
        t.ran3 += 4;
        s.tips += 10;
        text('  ');
      }
      text(' ');
      if (t.ran >= 31) {
        text(' A bored noblewoman brings ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' back to her mansion as entertainment. They talk for a while; the woman is among other things very interested in hearing about slavery through the lens of a slave. Afterwards, ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' spends about an hour alternating between licking her client’s pussy and taking the woman’s uncomfortably large strap-on up her pussy. Things grow slightly awkward when the woman’s husband walks in on them, but without missing a beat, ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' smiles and invites him to join in. She leaves the estate walking unevenly, having been fucked most thoroughly by the strange pair.',
        );
        t.ran5 += 5;
        text('  ');
      }
      html('<br><br> Her ');
      el('strong', {}, () => {
        text('Oral wear (+');
        show(t.ran5, '_ran5');
        text(')');
      });
      text(' and ');
      el('strong', {}, () => {
        text('Vaginal wear (+');
        show(t.ran5, '_ran5');
        text(')');
      });
      html(' have increased!<br>');
      if (t.apnpc.oralxp >= 70 && t.apnpc.pussyxp >= 70 && t.apnpc.prostscore <= 70) {
        t.apnpc.prostscore += 1;
      }
      t.raperoll += 5;
      t.show = 50 * t.ran3;
      if (t.apnpc.oralxp <= 99) {
        t.apnpc.oralxp += 1;
      }
      if (t.apnpc.pussyxp <= 99) {
        t.apnpc.pussyxp += 1;
      }
      if (t.apnpc.virgin === true) {
        t.apnpc.virgin = false;
      }
      if (t.apnpc.prostscore >= 50) {
        t.show += 15;
        s.totgain += 15;
      }
      if (t.apnpc.prostscore >= 150) {
        t.show += 25;
        s.totgain += 25;
      }
      if (t.apnpc.prostscore >= 500) {
        t.show += 25;
        s.totgain += 25;
      }
      if (t.apnpc.prostscore >= 750) {
        t.show += 25;
        s.totgain += 25;
      }
      if (s.prosti[5] === 1) {
        t.show += 20;
        s.totgain += 20;
      }
      if (s.prosti[6] === 1) {
        t.show += 25;
        s.totgain += 25;
      }
      if (s.faction.ikaanos.corruption >= 75) {
        t.show += 15;
        s.totgain += 15;
      }
      if (s.faction.ikaanos.corruption >= 90) {
        t.show += 25;
        s.totgain += 25;
      }
      if (s.prosti[4] === 2) {
        t.show += 5;
        s.totgain += 2;
      }
      if (s.prosti[4] === 3) {
        t.show += 10;
        s.totgain += 10;
      }
      el('strong', {}, () => {
        show(t.show, '_show');
        text(' dollars added!');
      });
      text(' ');
      t.robbed = t.show;
      text(' ');
      t.apnpc.pussywear += t.ran5;
      text(' ');
      t.apnpc.oralwear += t.ran5;
      text(' ');
      s.totgain += 50 * t.ran3;
      text(' ');
    }
    text(' ');
    if (t.raperoll <= s.rape) {
      html('<br><br><div class="red"> <strong>Rough session!</strong> </div><br>');
      if (t.ran2 === 1) {
        text(
          'Unfortunately, one of her customers got a little too rough and called in a couple of additional friends who had their way with the poor girl for an extra hour.',
        );
      }
      text(' ');
      if (t.ran2 === 2) {
        text(
          "Right after she's finished, two unidentified hoodlums, who were supposedly the next customers in line, had their way with her, ravaging the poor girl's holes for an entire hour, without paying a single jot.",
        );
      }
      text(' ');
      if (t.ran2 === 3) {
        text(
          'One of the guys became a little too rough, however, and decided to play a sadistic slavemaster-game with ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ', causing her severe pain and additional sexual wear by relentlessly pounding her pussy for over 30 minutes. ',
        );
      }
      text(' ');
      if (t.ran2 === 4) {
        text('One of these men gets a little too rough, however, causing ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(" severe pain and noticeable throat problems that won't go away for a couple of days.");
      }
      text(' ');
      if (t.ran2 === 5) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " isn’t having any luck today. Right after her last customer leaves her alone, a skulker, who's been waiting in the shadows, moves in and forces himself on the surprised girl. It's over in less than five minutes, but the brutal oral and vaginal rape causes your girl severe pain an leaves her almost unconscious on the floor as the assailant moves back out on the streets again.",
        );
      }
      text(' ');
      if (t.ran2 === 6) {
        text('As ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " swallows the last load of slimy cum she's had to take tonight, one of her customers decides to have seconds and forces himself on the poor girl. With her mouth gagged, in a secluded room somewhere in an alley, she then has to endure almost an hour or rough abuse before the assailant leaves her alone, shivering and whimpering from pain.",
        );
      }
      text(' ');
      if (t.ran2 === 7) {
        text('This is not ');
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(
          ' lucky day. While staggering home from her shift through a dark alley, two raiders approach her and ask for a quick blowjob. When she says her night is over, the two men force themselves on the poor girl, brutally abusing her pussy and throat for almost an hour before leaving her cum-soaking body on the cold pavement.',
        );
      }
      text(' ');
      if (t.ran2 === 8) {
        text('Almost immediately after her last client leaves, a pair of raiders who don’t want to pay grab ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' and roughly violate her pussy and ass for about half an hour inside a secluded alley. With a hand muffling her screams, she’s relentlessly pounded until both men finish inside her and run away. ',
        );
      }
      text(' ');
      if (t.ran2 === 9) {
        text(
          'Unfortunately, one of her customers got very rough in the end and hits her when she asks him to stop. He abuses her for nearly an hour after that, brutally pounding her pussy with his throbbing cock until he finally cums, again, and leaves her shivering body alone on the floor. ',
        );
      }
      text(' ');
      if (t.ran2 === 10) {
        text('A drunk mercenary who wants the girls of Ikaanos serving him for free ignores ');
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(
          ' protests and pins her down before forcing himself inside her. She struggles against his grip but can’t get free as he plunges his cock in and out of her pussy before cumming inside her panting mouth. He actually throws her a meager tip before hurrying away into the darkness. ',
        );
        s.tips += 5;
      }
      text(' ');
      if (t.ran2 === 11) {
        text(
          "Later on, a nobleman, offended by all the lightly-dressed girls that's out defiling the streets of Ikaanos, shoves ",
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' face-first against a wall and rails her poor cunt for a while before forcing her to the ground and making her suck him off as she sobs from the pain and humiliation. ',
        );
      }
      text(' ');
      if (t.ran2 === 12) {
        text('Afterwards, a passing Spheremaster decides that he wants ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' and doesn’t have to pay, so he has his guards hold her down while he systematically violates her holes, one by one, for the better part of an hour. ',
        );
      }
      text(' ');
      if (t.ran2 === 13) {
        text('Immediately after her last customer leaves, ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' is assaulted as she walks out on a nearby alley to throw away her cum soaked string panties. An unknown man pushes her face down into the dirt and rapes her from behind, his cock stretching her pussy out painfully as he forcibly takes her until he finishes inside her mouth and runs off. ',
        );
      }
      text(' ');
      if (t.ran2 === 14) {
        text('Later, a Skyguard trooper gets angry when ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' refuses to service him for free, and uses his handcuffs to restrain her while he sadistically rapes all three of her holes several times, choking her whenever she tries to scream for help. ',
        );
        t.spec = true;
      }
      text(' ');
      if (t.ran2 === 15) {
        text('As the exhausted ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' cleans herself up, a group of mercenaries waiting for her gets impatient and decide to take her right there and then. She’s pinned down by two of them while the two others abuse her throat and pussy. Every time one of them cums, he switches with one of the men holding her down until everyone’s had a chance to get inside her mouth and pink fuckhole. ',
        );
      }
      text(' ');
      if (t.ran2 === 16) {
        text("There's a last customer that doesn’t take no for an answer, instead deciding to abuse ");
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' severely, pounding her ass and pussy, while holding a hand over her mouth to muffle her pained cries and fearful whimpers. That mouth finally gets to taste his load, which he dumps halfway down her throat. ',
        );
        t.spec = true;
      }
      text(' ');
      if (t.ran2 === 17) {
        text(
          ' At one point during the night, a beggar who can’t afford her prices decides he wants the girl anyway, and uses a knife to force her to suck his dirty cock before he rams her pussy and drops his unimaginably filthy load inside her. ',
        );
        t.apnpc.humiliation += 5;
      }
      text(' ');
      if (t.ran2 === 18) {
        text(' ');
        if (t.speclov === true) {
          text(
            "But Professor Dire is not finished. After smearing his cum all over Lovisa's back, he continues his abuse by bending her over his lap for a good spanking, which goes on for almost 15 minutes; enough time to make him hard again. With an increased libido, he continues the abuse by giving her a rough fuck, which ends with a short but intense session of deepthroating that soils her mouth with another load of spunk.",
          );
        } else {
          text('Two drunk ');
          action('embois', () => {
            s.history = 33;
            popup('History');
          });
          text(' see their chance to get a quick fuck when they catch ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(
            ' walking through a desolated alley, unguarded. They grab the startled girl, drag her into a nearby abandoned house and fuck her senseless for almost an entire hour. ',
          );
          show(t.apnpc.girlnames, '_apnpc.girlnames');
          text(
            " muffled cries just add to the ambient cacophony of Ikaanos' wild nightlife, and the embois can have their way with her undisturbed.",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran2 === 19) {
        text('Unfortunately, ');
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(
          ' last customer is a real tough-ass and takes the opportunity to abuse the girl way more than what her pimp would allow. ',
        );
      }
      text(' ');
      if (t.ran2 === 20) {
        if (t.speclov === true) {
          text(
            'Seeing his opportunity in an unguarded moment, the sadistic professor continues abusing the exhausted girl for another hour after presenting a large dildo and a small whipping cane which he uses to further disgrace his "student". ',
          );
          t.apnpc.whipmarks += 6;
        } else {
          text('After ending her shift and walking alone in a dark alley, ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(
            ' is confronted by a drunken man who she rejected earlier tonight. The man forces himself over the girl and drag her down to an abandoned cellar room where he abuses her body both vaginally and orally for an entire hour.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran2 === 21) {
        text('Unfortunately, ');
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(' vaginal corona suffers a minor rupture, which will leave her considerably sore for a few extra days.');
      }
      text(' ');
      if (t.ran2 === 22) {
        text('Unfortunately, at one moment during the late evening, ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(" suffers a vaginal rupture that'll leave her sore for an extra day.");
      }
      text(' ');
      if (t.ran2 === 23) {
        text('At one moment, a sudden jolt of roughness causes a rupture in ');
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(" vaginal corona – an injury she'll feel for several days.");
      }
      text(' ');
      if (t.ran2 === 24) {
        text('A customer, who was rejected earlier during the night as he couldn’t afford ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ', uses an unguarded moment to molest the girl in an alley, his fingers prodding carelessly inside her pussy before he forces her to perform a long and sloppy blowjob.  <br>' +
            '<br> The 15-minute ordeal ends with ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' getting her face smeared with his manjuice. ');
      }
      text(' ');
      if (t.ran2 === 25) {
        text('A drunken man, weighing 150 pounds more than ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ", takes the opportunity to molest the girl as she's walking home after her shift.  <br><br>" +
            ' In order to avoid getting beaten half to death, ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' lets him have his way with her, which involves taking his dick deep down her throat and getting her pussy slammed for over 15 minutes inside a deserted alley. ',
        );
      }
      text(' ');
      if (t.ran2 === 26) {
        text("Two emkids, feeling they're too fancy to have to pay for pussy, catch ");
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " at an unguarded moment and use her body as a fuck-toy before she's able to push them away and run to safety.",
        );
      }
      text(' ');
      if (t.ran2 === 27) {
        text(
          'Two men asking for a quick blowjob, offering double pay, do the exact opposite. Without even paying a jot, they double penetrate ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' from both ends, howling and enjoying the satisfactorily feeling of her cramping body as they simultaneously bury their cocks down to the root with each thrust. <br>' +
            '<br>The ordeal is over in less than 20 minutes, but ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(" feels like she's been riding a wild horse for weeks nonstop. ");
      }
      html(
        '<br><br> Her <strong>Oral wear (+5)</strong> has increased!<br> Her <strong>' +
          'Vaginal wear (+5)</strong> has increased!<br> Her <strong>Health (-10)</strong> has decreased! ',
      );
      if (t.apnpc.likesadist <= 39) {
        html(
          '<br>Her <strong>Happiness (-5)</strong> and <strong>Affection (-4)</strong>' + ' toward you have decreased!',
        );
        t.apnpc.happiness -= 5;
        t.apnpc.masterlove -= 4;
        text(' ');
        if (t.apnpc.willpower >= 10 && s.weatherroll >= 5) {
          html('<br><br> Her <strong>Willpower (-1)</strong> has also decreased! ');
          t.apnpc.willpower -= 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (
        t.apnpc.likesadist <= 39 &&
        t.apnpc.masterlove <= 19 &&
        s.hatemod === true &&
        t.apnpc.hate <= 9 &&
        t.apnpc.traitnymfo <= 0
      ) {
        html(' Her <strong>Hate Trait Value (+1)</strong> has also increased!<br>');
        t.apnpc.hate += 1;
      }
      text(' ');
      t.apnpc.humiliation += 5;
      text(' ');
      t.apnpc.pain += 2;
      text(' ');
      t.apnpc.health -= 10;
      text(' ');
      t.apnpc.oralwear += 5;
      text(' ');
      t.apnpc.pussywear += 5;
      text(' ');
      if (t.apnpc.virgin === true) {
        t.apnpc.virgin = false;
      }
      text(' ');
    }
    text(' ');
    if (t.kidroll <= s.kid) {
      html('<br><br><div class="red"> <center><strong>UNPLEASANT EVENT!</strong></center> </div><br>');
      if (t.ran27 === 1) {
        text('During the late dog hours, two sadistic raiders snatch ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' at an unguarded moment and force her to endure several ghastly hours down in an abandoned basement, where they abuse all her holes before throwing her back out on the streets again. ',
        );
      }
      text(' ');
      if (t.ran27 === 2) {
        text(
          'A depraved Spheremaster who was out looking for young flesh that could satisfy his dark desires, snatch ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          " during an unguarded moment and force her through a sadistic session inside his horse-drawn cart. There's not one inch of her body that stays untouched by the century-old man's prodding fingers and huge manhood. <br>" +
            '<br>' +
            " She's finally thrown into an alley, like a used condom, before he returns back to Crystal Heights.",
        );
      }
      text(' ');
      if (t.ran27 === 3) {
        text('A group of hooded noblemen lure ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' into their cart at one occasion during the night and take her out to an abandoned industrial complex. There, hogtied and gagged, your poor slave is forced to endure several hours of depraved sex, while the young men explore her flesh with sadistic thoroughness.',
        );
      }
      text(' ');
      if (t.ran27 === 4) {
        text('A psychotic wannabe slave trainer who wants to practice his techniques snatches ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' off the street and takes her to his makeshift dungeon. He spends about two hours abusing her with whips, spanking implements, and other various devices to see what causes the most pain and the least damage. He also takes the time to enjoy the pleasures of her flesh, putting a ring gag on her and brutally raping her throat. <br>' +
            '<br> When she’s finally released, ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' is heavily bruised and limps away, whimpering in pain with every step.');
      }
      text(' ');
      if (t.ran27 === 4) {
        text('During the late dog hours, two sadistic raiders snatch ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' at an unguarded moment and force her to endure several ghastly hours down in an abandoned basement, where they abuse all her holes before throwing her back out on the streets again. ',
        );
      }
      text(' ');
      if (t.ran27 === 5) {
        text(
          'A depraved Spheremaster who was out looking for young flesh that could satisfy his dark desires, snatch ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          " during an unguarded moment and force her through a sadistic session inside his horse-drawn cart. There's not one inch of her body that stays untouched by the century-old man's prodding fingers and huge manhood. <br>" +
            '<br>' +
            " She's finally thrown into an alley, like a used condom, before he returns back to Crystal Heights.",
        );
      }
      text(' ');
      if (t.ran27 === 6) {
        text('A group of hooded noblemen lure ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' into their cart at one occasion during the night and take her out to an abandoned industrial complex. There, hogtied and gagged, your poor slave is forced to endure several hours of depraved sex, while the young men explore her flesh with sadistic thoroughness.',
        );
      }
      text(' ');
      if (t.ran27 === 7) {
        text('A psychotic wannabe slave trainer who wants to practice his techniques snatches ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' off the street and takes her to his makeshift dungeon. He spends about two hours abusing her with whips, spanking implements, and other various devices to see what causes the most pain and the least damage. He also takes the time to enjoy the pleasures of her flesh, putting a ring gag on her and brutally raping her throat. <br>' +
            '<br> When she’s finally released, ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' is heavily bruised and limps away, whimpering in pain with every step.');
      }
      text(' ');
      if (t.ran27 === 8) {
        text('A sadistic Spheremaster hosting a large party for the local nobility has ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          " snatched off the street for use as “entertainment” for his guests as she's staggering back home during the later hours. Bound and gagged, the girl is unable to plead for help or convey her lack of consent to the guests, who happily spend hours using and abusing her holes without ever realizing they’re committing rape. <br>" +
            '<br>' +
            ' After the party, the girl is simply thrown out into a back alley, her body practically painted white with seed and copious amounts of cum slowly leaking out of her violated womb and down her thighs.',
        );
      }
      text(' ');
      if (t.ran27 === 9) {
        text('A group of thugs lure ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " into an alleyway and forcibly abduct her as she's staggering home from tonight's exhausting deads. She’s dragged back to their hideout, where she spends the next four hours being treated as nothing more than a cumdump by the gang. She never goes more than a minute without at least one cock inside her, and often takes one in every hole at once. ",
        );
        if (t.apnpc.likesadist <= 39) {
          text('Her cries and protests go unheeded as she’s treated to hours of rough use and abuse.');
        }
        html(
          '<br><br>' +
            ' When the ordeal is finally over, her bruised body is dumped back in the alley where she was taken, left there to curl up and whimper while cum drips out of her holes and pools around her. ',
        );
        if (t.apnpc.likesadist >= 40) {
          html('<br><br>However, due to ');
          show(t.apnpc.girlnames, '_apnpc.girlnames');
          text(
            " high Corruption, she's had at least 20 orgasms during her ordeal, and the suffers no Happiness loss despite the horrors she's had to endure.",
          );
        }
      }
      text(' ');
      if (t.ran27 === 10) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' is grabbed off the street by a couple of mercs working for a depraved nobleman. She’s blindfolded and taken to his home where he spends two hours slowly exploring every inch of her body. After enjoying each of her holes multiple times, the nobleman grows bored and graciously allows the two mercenaries to take their own turns with her before having them return her to the spot where she was taken.',
        );
      }
      text(' ');
      if (t.ran27 === 11) {
        text('Three less than scrupulous mercenaries decide to snatch ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' from an alley and drag her into a nearby empty warehouse. With her arms tied behind her back and the mercs making it clear that screaming would be a bad idea, all the girl can do is beg, plead, and whimper as they take their pleasure from her flesh. Her face is forced against the cold stone floor as they brutally fuck her from behind one at a time. The two men who can’t actively fuck her draw entertainment from intimidating and abusing her, taking sadistic pleasure in her fear. <br>' +
            '<br>' +
            ' After they finish, she’s cut free and shoved out the door, disposed of like a worthless piece of meat. ',
        );
      }
      text(' ');
      if (t.ran27 === 12) {
        text('A passing patrol of corrupt Skyguard troopers kidnaps ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ', bringing her back to their barracks. They pass her around, ignoring her protests, taking her in every way imaginable. Sometimes one at a time, sometimes five or six at a time, and everything in between.  <br>' +
            '<br>' +
            ' They cum in her, on her, and around her, and make her lick up what falls to the floor. The men of the Skyguard use ',
        );
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(
          ' body for hours before ignobly throwing her out the door and leaving her to find her own way back home, cum leaking from every orifice and her body spattered with evidence of what has been done to her.',
        );
      }
      text(' ');
      if (t.ran27 === 13) {
        text('To ');
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(
          " great misfortune, a sadistic hunter with a predilection for pain grabs the poor girl off the street and drags her back to his home. He ties her up in a soundproofed room, her restraints forcing her to stand upright. The girl's next two hours are filled with suffering as the hunter abuses her, using a variety of toys to spank, whip, and hurt her. After a thorough exploration of the limits of her endurance, her bruised, barely conscious form is dumped out in the street again.",
        );
      }
      text(' ');
      if (t.ran27 === 14) {
        text(
          'Some spoiled young noblemen interested in a good time take offense to the idea of having to pay for sex, and decide to teach ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' a lesson. She’s dragged into their cart and taken to a remote warehouse. There, her screams and pleas are unheard as they violate her over and over again for hours on end. Only after she’s been abused into near-unconsciousness is she finally dumped out in the street. <br>' +
            '<br>' +
            ' She curls up in the fetal position, barely responsive. To add further to her humiliation and disgrace, she has the misfortune of a drunk beggar finding her and pawing at her body for a while before drunkenly stumbling away.',
        );
      }
      text(' ');
      if (t.ran27 === 15) {
        if (s.prosti[5] === 1) {
          text(
            'Sometimes working in Crystal Heights and Hamilton Square isn’t the best choice. This night, a passing female slaveowner decides her male slaves deserve a reward for their service. ',
          );
          show(t.apnpc.girlname, '_apnpc.girlname');
          html(
            ' is abducted from the corner she was working and taken to the woman’s manor, that lies close by, where several sex-starved slaves don’t hesitate to rape her over and over again. She’s used as a living sex toy for a couple of hours while the men’s cruel mistress gets off watching the show. <br>' +
              '<br>' +
              ' Afterwards, she’s dumped back on the corner where she was found - with a large golden coin lying on her side as an extra tip. ',
          );
          s.tips += 100;
        } else {
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(
            ' has the misfortune of working in an area that a gang of criminals are hiding out in. They kidnap her and take her to their hideout, where she is promptly bent over the nearest piece of dirty furniture and railed from behind. She spends an hour like that, with men taking turns fucking her in the pussy and ass. Then she spends another hour being forced to submissively serve her captors with her tongue before they finally grow bored and kick her out.',
          );
        }
      }
      text(' ');
      if (t.ran27 === 16) {
        if (t.apnpc.age <= 19 && t.apnpc.prostscore >= 5) {
          text('A man ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(
            " recognizes as one of her regulars decides to abduct her while she's finishing her shift. He takes his prize back to his home, where he reveals with an insane giggle that he’s quite fond of her and wants her all to himself. Fearful of the obviously unstable man, she has no choice but to play along. She spends three hours forcing herself to smile as she worships his body. Only after swallowing a half dozen of the man’s loads and taking an equal amount in her womb does ",
          );
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(
            ' convince him to let her go by confessing her love and promising to return after she retrieves her things – which she obviously doesn’t.',
          );
        } else {
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(
            ' is lured into an abandoned apartment building by a group of escaped slaves. They offer to take her with them when they try to escape the city, but she refuses. Angered by her apparent loyalty to her master, the slaves pin her down and use her as a target for their hatred of slaveowners. ',
          );
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(
            ' is relentlessly fucked in every hole at once for several hours before the slaves run off to try and escape before dawn. Thick globs of cum slide down her skin as she shakily gets to her feet and starts heading home.',
          );
        }
      }
      text(' ');
      if (t.ran27 === 17) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " catches the eye of an eccentric Spheremaster as she's about to end her long shift. He has her bound, gagged, and taken to his mansion with the help of two muscular brutes who snatches her from an alley. He does not violate her, much to her relief, but instead has her placed among several other slaves restrained in similar ways as a sort of living art display. ",
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' spends three hours being ogled and occasionally fondled by the Spheremaster’s guests before he grows bored and decides to call off the party. ',
        );
        t.spec = true;
      }
      text(' ');
      if (t.ran27 === 18) {
        text('A group of several homeless beggars drag ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          " off the street and into a nearby alleyway as she's ending her shift. Her cries for help go unanswered as the group repeatedly forces themselves on her. The experience is deeply unpleasant as men who clearly haven’t bathed in months force dirty, pungent cocks inside her mouth and pussy.  <br>" +
            '<br> For two and a half hours, ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' is forced to endure the constant violation, the stench being almost as unbearable as the act itself. She sobs with relief when the men finally run off, leaving her soaked in their foul-smelling fluids.',
        );
      }
      text(' ');
      if (t.ran27 === 19) {
        text('A couple of hunters in town to sell their spoils and get supplies grab and gag ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          " on the way back to their apartment as the unfortunate girl happens to walk past them as she's going off her shift.  <br>" +
            '<br>' +
            ' A gagged slave is a common sight so nobody bats an eye at the two men as they drag her into their abode. They lay her on an unassuming bed and take turns fucking her. They’re far from gentle, forcing their cocks into every opening the girl has to offer. After both men are satisfied, they return her to where they found her, her belly and groin still covered in their seed.',
        );
      }
      text(' ');
      if (t.ran27 === 20) {
        text('The stars are certainly not guiding ');
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        text(
          " path tonight. A group of skulking raiders, heading back to their turf after a successful sweep through Ikaanos' richer areas, snatch ",
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' as she happens to walk past them in a dim-lit alley, taking her on a long tour of depravity and humiliation. <br>' +
            '<br>' +
            " She spends the next three hours tied to the ceiling, arms stretched upward, where she takes raider cock up her ass, pussy and down her throat without even getting a breather. She's lucky to get out alive when they grow tier of her, and she's able to limp back home with cum covering the insides of her thighs. ",
        );
        if (t.apnpc.likesadist >= 60) {
          text('The highly corrupted girl does it with a smile on her face, however. ');
          t.apnpc.happiness += 5;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.ran27 === 21) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          " makes the mistake to walk back home alone tonight, and is just a few hundred yards away from your household when she's pulled into a covered horse cart that takes the gagged and back tied girl down to Marston Swamps. <br>" +
            '<br>' +
            ' Her assailants are a group of unidentified embois who obviously love the popular snatch-and-rape games that are widely talked about in Ikaanos. They abuse the girl for over three hours, taking her in the ass, filling up her pussy and forcing their massive hardons down her throat. At least one of them has an EverCock implant and cums over a dozen times during the horrible ordeal.  ',
        );
      }
      text(' ');
      if (t.ran27 === 22) {
        text('The stars are really not aligned for ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " tonight, who's snatched up by two marauders who're out looking for some fun. Obviously high on deenar resin and way too much booze, they take her to an abandoned warehouse close to Marston Swamps where they humiliate, abuse and explore your girl in every possible way – going on for almost two hours before they finally allow her limp back home. ",
        );
      }
      text(' ');
      if (t.ran27 === 23) {
        if (t.apnpc.age <= 19) {
          text(
            "Young teenagers shouldn't be walking home alone after their shift. Unfortunately, your girl gets to learn that lesson tonight as a depraved Spheremaster who's out looking for flesh snatch her up and take her to a basement in the finer parts of Ikaanos. There, together with ",
          );
          show(t.ran3, '_ran3');
          text(' kidnapped other girls, ');
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(
            ' is the entertainment for the Spheremaster and his sadistic friends – almost until dawn, when the crowd of jizm-stained girls are finally set free.',
          );
        } else {
          show(t.apnpc.girlname, '_apnpc.girlname');
          text(' is really unlucky tonight – a gang of ');
          show(t.ran3, '_ran3');
          text(
            ' raiders snatch her up during an unguarded moment and abuse her body in an abandoned cellar room for almost three hours, leaving the panting and almost unconscious girl alone around the break of dawn.',
          );
        }
      }
      text(' ');
      if (t.ran27 === 24) {
        text('As ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " heads home after her shift, exhausted and looking forward to a nice, hot shower, she's unaware of the sexual horrors that await her tonight. A group of upper-class gentlemen decide to make a move on the girl and pull her into a cart that drives their whimpering victim to a large warehouse. There, tied securely to the ceiling, with a leg spreader attached to her ancles, ",
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' experiences four hours of deep thrusts and splattering loads of man-juice.  <br><br>' +
            ' Ironically, she also has an uncountable number of orgasms herself, as the men obviously take joy in making their kidnapped victims sexually satisfied as well. ',
        );
        t.cor = true;
      }
      text(' ');
      if (t.ran27 === 25) {
        text('A gang of punks decide to "invite" ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' to their party a couple of blocks away. There, with a 9mm gun pointed at her head, they force her to act as a fucktoy for over three hours, taking load after load in her mouth, while not offering her two holes.',
        );
      }
      text(' ');
      if (t.ran27 === 26) {
        text(
          'While stumbling out in an alleyway to take a long breather after her shift is over, a group of visiting raiders decide to snatch ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' and drag her into an abandoned industrial building. After tying the moaning girl to a hook in the celling, they start a three-hour long session of rough abuse that leaves no part of her body untouched. <br>' +
            '<br>' +
            ' After dumping their loads in her mouth and over her body, the group release her out on the streets and head back into the deep slums of Westside. ',
        );
      }
      text(' ');
      if (t.ran27 === 27) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' doesn’t have any luck today. After deciding to take a shortcut through a desolated block of old industrial buildings, a duo of middle-aged raiders snatch her up from the street and pull her down into a nearby basement which they use as a hidden city-base. Here, while strapped to the bedpoles, they use, fuck and taste her body in all sorts of depraved ways. <br>' +
            '<br>' +
            ' Adding to her humiliation, the sexually experienced raiders even make her orgasm several times while licking and fingering her pussy. <br>' +
            '<br> A tingling of arousal dwells inside ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          " after they've set her free, despite her sore cavities and violated body, while she staggers back home to report about tonight's incomes. ",
        );
      }
      text(' ');
      if (t.ran27 === 28) {
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' doesn’t know that her evening is far from over as she staggers back home, exhausted, with the lingering feeling of cocks inside her body. <br>' +
            '<br>',
        );
        if (t.apnpc.girlid === 1 && t.apnpc.prostloc <= 9) {
          text(
            'A defamed Spheremaster, with a taste for blonde, Skandi girls, orders his hoodlums to snatch her up at an unguarded moment and take her to an abandoned cellar in a nearby industrial building.',
          );
        }
        text(' ');
        if (t.apnpc.girlid === 1 && t.apnpc.prostloc >= 10) {
          text(
            "One of Lovisa's regular customers, who recently got rejected after suggesting something that was even too depraved for you to accept, snatches the petite girl at an unguarded moment and pulls her into a nearby building.",
          );
        }
        text(' ');
        if (t.apnpc.girlid === 11) {
          text(
            'An ex-space marine, who lost comrades during the rebel assault against the Mastersphere, takes his chance for revenge and snatches the unknowing girl from the streets. After pulling her into an abandoned building that lies nearby, he calls for three of his soldier friends to join the party, which is going to be an all-nighter.',
          );
        }
        text(' ');
        if (t.apnpc.girlid !== 1 && t.apnpc.girlid !== 11) {
          text(
            "A group of partying middle-class men take their chances after spotting the girl walking alone through a deserted alleyway. They confront her forcefully and pulls her into a nearby cellar, where they throw her down on a dirty mattress that'll act as tonight's party plate.",
          );
        }
        html(
          '<br><br>' +
            ' What follows is a three-hour long session of throbbing cocks, invasive hands and degrading comments that leave ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(' with a gaping asshole and a sore throat. She should count herself lucky to still be alive.  ');
      }
      text(' ');
      if (t.ran27 === 29) {
        text("A serial-rapist who've been out looking for prey since the early morning hours snatches ");
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          " as she's walking home from her shift. The depraved man drags her into a nearby building and ties her up before she's able to even understand what hit her. <br>" +
            "<br> The man's warmup is peculiar, however. ",
        );
        show(t.apnpc.girlnames, '_apnpc.girlnames');
        html(
          " muffled moans, as she's gagged with her own panties, sound both horrified and aroused as the rapist licks her pussy for well over an hour, summoning at least half a dozen orgasms that leave the girl's pussy dripping with its own juices. <br>" +
            '<br>' +
            ' The following three hours are like a haze. The man fucks the poor girl anally, vaginally and orally, sliding easily in and out of her cavities thanks to the strange warmup. ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' orgasms again, on several occasions, and finally leaves the building with shivering legs and a pussy that awkwardly begs for a second turn.',
        );
        t.nobad = true;
        t.cor = true;
        text(' ');
      }
      text(' ');
      if (t.ran27 === 30) {
        if (t.apnpc.girlid === 11) {
          html(
            "Tough luck. A gang of drunken ex-marines stumble upon Aria as she's staggering home from tonight's grueling shift. Recognizing the girl's face, they decide to take vengeance on fallen comrades and snatch her up from the streets for some fun inside a nearby industrial complex. <br>" +
              '<br>' +
              " The horrorstricken woman has to endure several hours of anal, vaginal and oral abuse, that leave her hanging almost unconscious when the men find the girl punished enough and throw her out on the street. What's really awkward is that Aria had several orgasms during her ordeal, despite the painful experience; almost as if her pussy welcomed getting relentlessly hammered. ",
          );
          t.cor = true;
          text('  ');
        } else {
          text("As if tonight's ordeals weren’t enough, poor ");
          show(t.apnpc.girlname, '_apnpc.girlname');
          html(
            " happens to stumble into a roaming group of punks, almost a dozen men strong, as she's walking home alone. The gang decide they want some fun with the already warmed-up girl and pull her into a nearby industrial complex where they use every hole of her body for their own gratification. <br>" +
              '<br>' +
              "She's finally released after a couple of hours, and can return home, with cavities more sore than ever before. ",
          );
        }
      }
      text(' ');
      if (t.ran27 === 31) {
        text('A Skyguard captain looking for someone to satisfy his men decides ');
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' is an excellent woman for the job. After getting pulled into a Skyguard carriage that immediately heads up north, the girl finds herself at a barracks where over a dozen men play cards and drink strong liquor. They entertainment will now also be sprinkled with some fresh pussy. <br>' +
            '<br>',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        html(
          ' understands that resisting would only cause more pain and crawls obediently underneath the table to give out a couple of blowjobs. It doesn’t stop there, however. <br>' +
            '<br> Three hours later, a cum-soaked ',
        );
        show(t.apnpc.girlname, '_apnpc.girlname');
        text(
          ' staggers out from the barracks during the early morning hours, with every hole of her body violated. The men were at least kind enough to give two golden dollar coins as a tip. ',
        );
        s.tips += 20;
        text(' ');
      }
      html('<br><br>');
      t.ran66 = random(15, 25);
      t.ran3 = random(15, 25);
      t.ran4 = random(15, 25);
      text(' Her ');
      el('strong', {}, () => {
        text('Oral wear (+');
        show(t.ran66, '_ran66');
        text(')');
      });
      html(' has increased!<br> Her ');
      el('strong', {}, () => {
        text('Vaginal wear (+');
        show(t.ran3, '_ran3');
        text(')');
      });
      html(' has increased!<br> Her ');
      el('strong', {}, () => {
        text('Anal wear (+');
        show(t.ran4, '_ran4');
        text(')');
      });
      html(' has increased!<br> Her <strong>Health (-15)</strong> has decreased!<br>');
      if (t.apnpc.likesadist <= 39) {
        html('Her <strong>Happiness (-12)</strong> and <strong>Affection (-10)</strong> toward you have decreased!');
        t.apnpc.happiness -= 12;
        t.apnpc.masterlove -= 10;
      }
      text(' ');
      if (t.apnpc.traitjaded <= 49) {
        html('<br>Her <strong>WILLPOWER (-1)</strong> has also decreased!');
        t.apnpc.willpower -= 1;
      }
      text(' ');
      if (
        t.apnpc.likesadist <= 39 &&
        t.apnpc.masterlove <= 19 &&
        s.hatemod === true &&
        t.apnpc.hate <= 9 &&
        t.apnpc.traitnymfo <= 0
      ) {
        html(' Her <strong>Hate Trait Value (+1)</strong> has also increased!<br>');
        t.apnpc.hate += 1;
      }
      text(' ');
      t.apnpc.pain += 5;
      text(' ');
      t.apnpc.humiliation += 15;
      text(' ');
      t.apnpc.oralwear += t.ran66;
      text(' ');
      t.apnpc.pussywear += t.ran3;
      text(' ');
      t.apnpc.analwear += t.ran4;
      text(' ');
      if (t.apnpc.virgin === true) {
        t.apnpc.virgin = false;
      }
      text(' ');
      if (t.apnpc.analvirgin === true) {
        t.apnpc.analvirgin = false;
      }
      text(' ');
      t.apnpc.health -= 15;
      text(' ');
      t.apnpc.tempstamina -= 15;
      text(' ');
    }
    text(' ');
    if (t.robroll <= s.rob) {
      html('<br><br><div class="red"> <center><strong>ROBBED!</strong></center> </div><br> Unfortunately, ');
      show(t.apnpc.girlname, '_apnpc.girlname');
      html(
        ' is stripped from all her earned cash after some hoodlums decide to rob her during an unguarded moment! <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.robbed, '_robbed');
        text(" dollars removed from tonight's gains!");
      });
      text(' ');
      s.totgain -= t.robbed;
      text(' ');
    }
    text('  ');
    if (setup.raanaTeenSubmissiveIncomeMultiplierV1608(t.apnpc) === 2) {
      text(' ');
      s.totgain += s.totgain - t.raanaTeenRingGainBefore;
      s.tips += s.tips - t.raanaTeenRingTipsBefore;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.round === 3) {
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    if (s.action === 0) {
      text(' ');
      if (s.cracked !== true) {
        text(" Tonight's adventures are over and you round up your ");
        if (t.prostgirls >= 3) {
          text('troop');
        }
        if (t.prostgirls === 2) {
          text('girls');
        }
        text(' ');
        if (t.prostgirls === 1) {
          text('girl');
        }
        text(' to get a report on incomes and tips. ');
      } else {
        el('center', {}, () => {
          text(' Shoved away by the frantic patrol of Skyguard officers, you and your ');
          if (t.prostgirls >= 2) {
            text('girls');
          } else {
            text('girl');
          }
          text(' call it for tonight and return home. ');
        });
      }
      text(' ');
    }
    text('  ');
    if (s.action === 1) {
      text(' ');
      t.charm = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 10;
      html(' <strong>You:</strong>');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("This was great! I'm so pleased with you. And proud. Next time will feel much, much easier.");
        }
        text(' ');
        if (t.ran === 2) {
          text('Wow… I don’t know what to say. Good job! We owned the streets tonight. Haha!');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'This was fantastic. You should be proud. Earning your upkeep like this. Increasing the wealth and reputation of our household. Thank you.',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text("You did great tonight. I'm very, very proud. Thank you.");
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "You're so special. Remember that. You have something that is in demand. The female body is the best opium – it's addictive, but also healthy and natural. Thanks for providing for us, and for providing to the citizens of Ikaanos (smile).",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Your kind and comforting words strike at the heart of your ');
        if (t.prostgirls >= 2) {
          text('girls');
        } else {
          text('obedient girl');
        }
        html('. <br><br> All present girls have recovered some of their lost <strong>Happiness (+3)</strong>! ');
        for (t.postpro of values(s.npc)) {
          text(' ');
          if (t.postpro.didring === 1 && t.postpro.prostring === 1) {
            text(' ');
            t.postpro.happiness += 3;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> Your words fail to affect your ');
        if (t.prostgirls >= 2) {
          text('girls');
        } else {
          text('obedient girl');
        }
        text(' in any noticeable way. ');
      }
      text(' ');
    }
    text('  ');
    if (s.action === 2) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 10;
      text(' ');
      t.mani = true;
      html(' <strong>You:</strong>');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("I'm not pleased with you. ");
          if (t.prostgirls >= 2) {
            text('You need to wiggle your tushies better. ');
          } else {
            text('You need to stick that butt out better, ');
            show(t.name, '_name');
            text('. Fucking deplorable. ');
          }
          text(
            " I know you could've fished at least five more guys tonight. Come on. I invest a lot of money on you. Fuck…",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(' ');
          if (t.prostgirls >= 2) {
            text(
              "You girls are fucking deplorable. A sorry bunch of whiners who're nothing more than petty whore. More men, more cum, more ass. You're not allowed to finish until you can't stand anymore. Don’t disappoint me again, okay?",
            );
          } else {
            show(t.name, '_name');
            text(
              "… This night's far from over for you. I have yet to decide whether I should rack you up in my dungeon or fuck your ass senseless. Or both! I'm disappointed. Really, fucking disappointed.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "This was absolutely deplorable. I'm so disappointed. You could've taken at least half a dozen more men. Improvement! ",
          );
        }
        text(' ');
        if (t.ran >= 4) {
          if (t.prostgirls >= 2) {
            text(
              "Girls. You've disappointed me. You're slacking. Chattering, resting and avoiding customers. You need to fucking improve, okay! Those who don't will spend the night in my dungeon while the rest of you take on her customers in addition to your own!",
            );
          } else {
            show(t.name, '_name');
            text(
              "… I don’t know what to say. I'm so disappointed. If I don’t see improvement, I'll plan something special for you, that you won't like. Okay. Got it?",
            );
          }
          text(' ');
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        for (t.talk of values(s.npc)) {
          text(' ');
          t.rann = random(1, 3);
          text(' ');
          if (t.talk.prostloc >= 1 && t.talk.didring >= 1 && t.rann === 1) {
            text(' ');
            t.name = t.talk.girlname;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        include('Success');
        html('<br><br> Your terrifying words have their desired effect. ');
        if (t.name !== undefined) {
          text(' ');
          show(t.name, '_name');
          html(' answers almost immediately:  <br><br>');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              if (s._prostgirls >= 2) {
                text('We… We will try to improve, Master.');
              } else {
                text("(Faint sobbing) I… I'm sorry. I promise I'll make my ass more desirable next time.");
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 2) {
              text(' ');
              if (t.prostgirls >= 2) {
                text("We… We will improve. I promise. I'll see to it myself!");
              } else {
                text('No! Please. I will improve. I promise!');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text("I'm so sorry you felt that way, Master. There will be improvement. I promise. ");
            }
            text(' ');
            if (t.ran >= 4) {
              if (t.prostgirls >= 2) {
                text('No! We will all improve. I promise. Please, don’t send us down there. ');
              } else {
                text(
                  "A… Alright. I understand. I'll improve. I don’t want that surprise you're talking about. You're gonna see a different ",
                );
                show(t.name, '_name');
                text('. I promise!');
              }
              text(' ');
            }
          });
          text(' ');
        }
        text(' ');
        if (s.manipulate <= 99) {
          text(' ');
          if (s.skillroll <= 3 || s.skillroll === 69) {
            html('<br><br> Your <strong>Manipulate (+1)</strong> skill has increased! ');
            s.manipulate += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> Your words fail to affect your ');
        if (t.prostgirls >= 2) {
          text('girls');
        } else {
          text('obedient girl');
        }
        text(' in any noticeable way.  ');
      }
      text(' ');
    }
    s.toti = s.totgain;
    s.toti += s.tips;
    el('div', { class: 'storybottom center future' }, () => {
      html('<strong>TOTAL INCOME:</strong> $');
      print(setup.formatNumber(s.toti));
    });
  }
}
