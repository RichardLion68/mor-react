// Migrated from Twine passage "EventStories" (tags: nobr).
// @ts-nocheck -- passage is too large for TypeScript control-flow analysis (TS2563); consider splitting it into smaller passages
import {
  action,
  audio,
  either,
  el,
  hovertip,
  html,
  image,
  imageLink,
  include,
  popup,
  print,
  random,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';

export const meta = { name: 'EventStories', tags: ['nobr'] };

export default function p_EventStories() {
  t.ika = s.faction.ikaanos;
  if (s.marsband1 >= 1 || s.marsband2 >= 1 || s.marsband3 >= 1) {
    text(' ');
    t.marseffect = true;
    text(' ');
  }
  if (s.stokkeband1 >= 1 || s.stokkeband2 >= 1 || s.stokkeband3 >= 1 || s.stokkeband4 >= 1) {
    text(' ');
    t.stokkeeffect = true;
    text(' ');
  }
  if (t.event0 === 19 && s.event0done === undefined) {
    text(' ');
    if (s.killurch === 1 || s.killurch === 99 || s.killurch === 100) {
      text(' ');
      t.event0 = 20;
      text(' ');
      s.eventroll0 = 20;
      text(' ');
    }
    text(' ');
  }
  if (t.event0 === 16 && s.event0done === undefined && s.mctraitjinx >= 75 && s.weatherroll <= 6) {
    text(' ');
    t.event0 = 37;
    text(' ');
    s.eventroll0 = 37;
    text(' ');
  }
  if (s.ikapage === undefined) {
    s.ikapage = 1;
  }
  if (t.event0 >= 1 && t.callplace === 0) {
    text(' ');
    if (t.event0 === 28) {
      if (s.ownidol >= 1) {
        s.idolstuck = true;
      } else {
        t.event0 = 29;
      }
    }
    text(' ');
    if (t.event0 === 36) {
      text(' ');
      if (s.ownrare === true) {
        text(' ');
      } else {
        text(' ');
        t.event0 = 24;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 1) {
      html(
        ' <strong>LEAKY ROOF</strong><br>' +
          ' A leaky roof demanded your immediate attention today. As many times before, Dungah moss had moved its tendrils of destruction underneath the tiles. ',
      );
      t.cashdec = 40;
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.cash -= 40;
        text('  ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 2) {
      html(
        ' <strong>PUNKS!</strong><br> Some punk kid threw a stone at one of your windows during the day. <br>' +
          '<br>The repairs ended up costing you 50 hard-earned dollars. ',
      );
      t.cashdec = 50;
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.cash -= 50;
        text('  ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 3) {
      html(' <strong>DOMESTIC MISHAP!</strong><br> A really expensive mishap occurred today! <br><br>');
      if (s.avatars >= 1 && s.bondage <= 0 && s.avatarunc !== true) {
        show(s.girlname, '$girlname');
        text(' broke the bathroom mirror and a replacement glass ended up costing you 50 dollars.');
        t.girl1def = 1;
      } else {
        text(
          ' A leaking pipe in the bathroom demanded immediate repairs. The spare parts ended up costing you 50 dollars.',
        );
      }
      text(' ');
      t.cashdec = 50;
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.cash -= 50;
        text('  ');
        if (t.girl1def >= 1) {
          s.defcount += 2;
        }
        text(' ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 4) {
      text(' ');
      if (t.ika.control <= 9 && s.guardpool <= 9) {
        html(
          ' <strong>LAWLESSNESS!</strong><br>' +
            ' The lawless streets of Redhaven seep into your household during the nighttime. <br><br>' +
            'A gang of crooks succeed in taking some valuable equipment from your sheds!  ',
        );
        t.cashdec = 150;
        text(' ');
        if (s.event0done !== 1) {
          text(' ');
          s.cash -= 150;
          text('  ');
          s.event0done = 1;
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        s.eventroll0 = 5;
        t.event0 = 5;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 5) {
      html(
        ' <strong>LAWLESSNESS!</strong><br>' +
          ' Someone tried to break into your courtyard the other night. The burglar was unsuccessful but his attempt caused some serious damage to your gate locks! ',
      );
      t.cashdec = 30;
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.cash -= 30;
        text('  ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 6) {
      html(
        ' <strong>HIDDEN TREASURES</strong><br>' +
          " Earlier today you discovered some valuables in one of your brother's hidden caches. ",
      );
      t.swaginc = s.randesc * 4;
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.swag += t.swaginc;
        text('  ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 7 && s.credit <= 699 && s.action8b !== true) {
      text(' ');
      s.action8b = true;
      text(' ');
    }
    text(' ');
    if (t.event0 === 7 && s.action8b === true) {
      text(' ');
      t.infdec = 50;
      html(' <strong>LOW INFLUENCE EVENT!</strong><br><br> One of your prominent neighbors, ');
      if (s.randesc === 1) {
        text('Mrs. Tillinghast');
      }
      if (s.randesc === 2) {
        text('Mr. Tillinghast');
      }
      if (s.randesc === 3) {
        text('Bob Faller');
      }
      if (s.randesc === 4) {
        text('Jeremy Dixon');
      }
      text(", has spread some bad rumors about your brother's past. ");
      if (s.event0done !== 1) {
        text(' ');
        s.credit -= 50;
        text(' ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 7 && s.action8b !== true) {
      text(' ');
      t.event0 = 8;
      text(' ');
    }
    text(' ');
    if (t.event0 === 8) {
      html(
        ' <strong>STUPID!</strong><br>' +
          ' You managed to break some porcelain wares in your kitchen earlier today. A set of replacement plates costed you 30 hard-earned dollars. ',
      );
      t.cashdec = 30;
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.cash -= 30;
        text('  ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 9) {
      html(
        ' <strong>GAMBLER COINS</strong><br>' +
          " Your brother still manages to surprise you sometimes, even if he's not here anymore. Earlier today, you found a hidden cache of silver coins that he must've hidden during one of his paranoia fits. ",
      );
      t.cashinc = 60;
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.cash += 60;
        text('  ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 10) {
      text(' ');
      if (s.wrool === undefined && s.killwrool === undefined) {
        s.wrool = 0;
      }
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        if (s.wrool >= 0) {
          s.wrool += 1;
        }
        text(' ');
        if (s.wrool === 2) {
          s.foodstuff -= 2;
        }
        text(' ');
        if (s.wrool === 3) {
          s.credit -= 5;
        }
        text(' ');
        if (s.wrool === 4) {
          s.masterwill += 2;
        }
        text(' ');
        if (s.wrool >= 5) {
          s.foodstuff -= 5;
        }
        text(' ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
      if (s.killwrool === undefined) {
        html(' <strong>THE WROOL CAT</strong><br>');
        if (s.wrool === 1) {
          text(
            'You spotted a wrool kitten today as you were heading out to one of your sheds. Unfortunately, these intelligent animals are known to cause trouble – unless they become properly domesticated.',
          );
        }
        text(' ');
        if (s.wrool === 2) {
          text(
            'You spotted that wrool kitten again earlier today as it was eating from one of your food storage bins.',
          );
          t.fooddec = 2;
        }
        text(' ');
        if (s.wrool === 3) {
          text('That wrool kitten you have living here is getting bigger. ');
          if (s.avatars >= 1 || s.apavatars >= 1) {
            text('One of your slaves');
          } else {
            text('You');
          }
          text(' spotted it today as it was sitting on your walls watching passersby out on the street.');
          t.infdec = 5;
        }
        text(' ');
        if (s.wrool === 4) {
          html(
            ' You had an outer-worldly event with that wrool cat earlier today. As you were gazing into its eyes, you saw signs of a magnificent intelligence. The experience increased your <strong>' +
              'WILLPOWER (+2)</strong>!',
          );
        }
        text(' ');
        if (s.wrool === 5) {
          text(
            "That wrool cat is getting really big and you've noticed how it's become more accustomed to living in the derelict sheds surrounding your household. It's also pretty hungry. ",
          );
          t.fooddec = 5;
          text(' ');
        }
        text(' ');
        if (s.wrool >= 6) {
          text(
            "Your wrool cat is now an adult and consumes 3 Food Rations/day. It's also naturally domesticated, fiercely protecting its home (+5 GP). Earlier this morning, you also had to feed it some additional rations as it showed signs of being dangerously hungry. ",
          );
          t.fooddec = 5;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.killwrool === 1) {
        text(
          " You decide to get rid of the cute-looking animal, making sure it won't cause any trouble as it grows bigger. ",
        );
        delete s.wrool;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 11) {
      text(' ');
      if (s.comesfromcamp === true) {
        html(
          ' <strong>LOUD NOISES</strong><br>' +
            " Your sleep was sporadically disturbed by loud noises during the night, causing a noticeable drop in today's Stamina Points. ",
        );
        t.stamdec = 4;
        text(' ');
        if (s.event0done !== 1) {
          text(' ');
          s.stampoints -= 4;
          text('  ');
          s.event0done = 1;
          text(' ');
        }
        text(' ');
      } else {
        html(" <strong>LOUSY NIGHT</strong><br> Unfortunately, you get a pretty bad night's sleep");
        if (s.bedroom >= 3) {
          text(', despite your newly upgraded bedroom chamber');
        } else {
        }
        text('. It was probably something you ate. ');
        t.stamdec = 7;
        text(' ');
        if (s.event0done !== 1) {
          text(' ');
          s.stampoints -= 7;
          text('  ');
          s.event0done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 12 || t.event0 === 13) {
      html(' <strong>HEALTHY SLEEP</strong><br>');
      if (s.bedroom >= 3) {
        text(
          "You get an exceptionally good night's sleep in your refurbished bedroom chamber – which has sharpened your energy and your wits.",
        );
        if (s.masterint <= 59) {
          t.intinc = 1;
        }
      } else {
        text(
          'You had a very vivid dream about your family tonight, which has, in some strange way, increased your focus and energy.',
        );
      }
      text(' ');
      t.staminc = 3;
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        if (t.intinc >= 1) {
          s.masterint += t.intinc;
        }
        text(' ');
        s.stampoints += 3;
        text('  ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 14) {
      text(' ');
      if (s.comesfromcamp === true) {
        html(' <strong>COSMIC WONDERS</strong><br>');
        if (s.weatherroll <= 5) {
          text('The skies above you became very clear a couple hours after dark, providing');
        } else {
          text('A couple of hours after dark, the clear skies above provided');
        }
        text(
          ' an unprecedented beauty – a million stars, cradling millions of unknown worlds. Its shining opulence was truly inspiring! ',
        );
        t.staminc = 4;
        text(' ');
        if (s.event0done !== 1) {
          text(' ');
          s.stampoints += 4;
          text(' ');
          s.weatherroll = 7;
          text('  ');
          s.event0done = 1;
          text(' ');
        }
        text(' ');
      } else {
        html(
          ' <strong>ANECDOTES</strong><br>' +
            ' Old stories about your esteemed father have recently been circulating at the market and various local taverns. The stories are, fortunately, mostly of a positive nature. ',
        );
        t.infinc = 5;
        text(' ');
        if (s.event0done !== 1) {
          text(' ');
          s.credit += 5;
          text('  ');
          s.event0done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 15) {
      html(' <strong>TROUBLESOME STORIES</strong><br>');
      el('div', { class: 'tex13px' }, () => {
        text(
          " Rumors about your brother and his years governing your family's mansion have recently been circulating at local taverns. ",
        );
        if (s.broway !== undefined) {
          text(' ');
          if (s.broway <= 19) {
            text(' They involve ');
            if (s.descroll === 1) {
              text('his unhealthy traditions of spoiling slaves -which eventually led to House ');
              show(s.pcLastName, '$pcLastName');
              text(' going into bankruptcy.');
            }
            text(' ');
            if (s.descroll === 2) {
              text('his weak nature as a slave trainer and how it ultimately caused the house of ');
              show(s.pcLastName, '$pcLastName');
              text(' to fall into bankruptcy.');
            }
            text(' ');
            if (s.descroll === 3) {
              text(
                "gossip about his weak nature as a household lord and how he's responsible for the decay of what was once a 'great house'. ",
              );
            }
            text(' ');
            if (s.descroll === 4) {
              text('his weak nature and how his slaves more or less had him wrapped around their little fingers.');
            }
            text(' ');
          }
          text(' ');
          if (s.broway >= 20 && s.broway <= 29) {
            text(' They involve ');
            if (s.randesc === 1) {
              text('gossip about his drinking problems and how he had dreams that were always too great to realize.');
            }
            text(' ');
            if (s.randesc === 2) {
              text(
                'how he "lost it" during the last year of his lordship and how various investments led to the decay of his once great household.',
              );
            }
            text(' ');
            if (s.randesc === 3) {
              text(
                'gossip about how much he changed during his last year, and spoke of unnatural and fringe subjects with his associates.',
              );
            }
            text(' ');
            if (s.randesc === 4) {
              text('gossip about his odd ways of managing his household and how it eventually led to bankruptcy.');
            }
            text(' ');
          }
          text(' ');
          if (s.broway >= 30) {
            text(' They involve ');
            if (s.randesc === 1) {
              text('his unusually brutal ways of training slaves and how it spoiled the value of his human goods.');
            }
            text(' ');
            if (s.randesc === 2) {
              text(
                'gossip about his participation in sadistic bondage rings, where his poor slaves were often the centerpiece.',
              );
            }
            text(' ');
            if (s.randesc === 3) {
              text(
                'gossip about a very young female slave that "went missing" after participating in one of his depraved bondage rings. ',
              );
            }
            text(' ');
            if (s.randesc === 4) {
              text(
                'how he enjoyed to publicly punish his slaves – parading them on the streets naked, with butt plugs hanging from their red-striped asses. ',
              );
            }
            text(' ');
          }
          text(' ');
        }
        t.infdec = 3;
        if (s.event0done !== 1) {
          text(' ');
          s.credit -= 3;
          text('  ');
          s.event0done = 1;
          text(' ');
        }
      });
    }
    text(' ');
    if (t.event0 === 16) {
      html(' <strong>HIDDEN STASH</strong><br>');
      if (s.action8b !== true) {
        s.descroll5 = random(1, 6);
        s.action8b = true;
      }
      html(
        ' While walking over your yard earlier today, you stumbled upon something half-buried that must\'ve been hidden away during one of your brother\'s many "episodes". <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        text(' ');
        if (s.descroll5 === 1) {
          text(' 1 unit of Gold added to Inventory! ');
        }
        text(' ');
        if (s.descroll5 === 2) {
          text('2 C-boards added to Inventory! ');
        }
        text(' ');
        if (s.descroll5 === 3) {
          text('1 Artifact (common) added to Inventory! ');
        }
        text(' ');
        if (s.descroll5 === 4) {
          text('2 units of Steel added to Inventory! ');
        }
        text(' ');
        if (s.descroll5 === 5) {
          text('1 unit of Durasteel added to Inventory! ');
        }
        text(' ');
        if (s.descroll5 === 6) {
          text('3 units of Scrap metal added to Inventory! ');
        }
        text(' ');
      });
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        if (s.descroll5 === 1) {
          s.gold += 1;
        }
        text(' ');
        if (s.descroll5 === 2) {
          s.cboards += 2;
        }
        text(' ');
        if (s.descroll5 === 3) {
          text(' ');
          s.ownartifact += 1;
          text(' ');
        }
        text(' ');
        if (s.descroll5 === 4) {
          s.steel += 2;
          text(' ');
        }
        text(' ');
        if (s.descroll5 === 5) {
          s.durasteel += 1;
          text(' ');
        }
        text(' ');
        if (s.descroll5 === 6) {
          s.scrap += 3;
          text(' ');
        }
        text(' ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 17) {
      text(' ');
      if (s.comesfromcamp === true) {
        text(' ');
        if (s.event0done !== 1) {
          text(' ');
          s.event0roll = random(1, 7);
          text('  ');
          s.descroll4 = random(1, 5);
          text(' ');
          s.event0done = 1;
          text(' ');
        }
        html(' <strong>THE LONELY TRAVELER</strong><br>');
        if (s.listenlon === undefined) {
          text(
            ' A scruffy-looking man approached your camp a moment after dark, asking if he could sit down at your fire – just for a couple of hours. ',
          );
        } else {
          text(' ');
          if (s.event0roll <= 1 || s.event0roll === undefined) {
            text(
              'While drying his boots and preparing some tea, the man tells you wondrous stories about his past as a freebooter, providing you with inspiration and energy for the next day.',
            );
            t.staminc = 5;
          }
          text(' ');
          if (s.event0roll === 2) {
            text(
              'The man tells you a series of bad jokes while drying his cape over the warm fireplace and leaves shortly after. ',
            );
            if (s.cash >= 50) {
              text(
                "Unfortunately, he also leaves with a handful of your hard-earned golden coins. The man is long gone when you notice you've been robbed!",
              );
              t.cashdec = 50;
              text(' ');
            } else {
            }
          }
          text(' ');
          if (s.event0roll === 3) {
            text(
              "Your new-found adventurer friend leaves after a short moment, only asking for an opportunity to make his tea and warm his aching feet at your fireplace. The event has no impact on anyone's Attributes.",
            );
          }
          text(' ');
          if (s.event0roll === 4) {
            text(
              'The adventurer sticks around for a good three hours, telling very interesting stories and anecdotes about time long gone. ',
            );
            if (s.aca <= 69) {
              text("You're tremendously inspired by his knowledge!");
              t.acainc = 1;
            }
            text(' ');
          }
          text(' ');
          if (s.event0roll === 5) {
            html(
              "An hour after the traveler had left, you noticed an item that he must've dropped or forgotten. The man is long gone and there's no other option than to take the stuff for yourself. <br>" +
                '<br>',
            );
            el('strong', {}, () => {
              text(' ');
              if (s.descroll4 === 1) {
                text('x5 Merchandise');
              }
              text(' ');
              if (s.descroll4 === 2) {
                text('x12 Ammo (a9mm)');
              }
              text(' ');
              if (s.descroll4 === 3) {
                text('x1 Energy cell');
              }
              text(' ');
              if (s.descroll4 === 4) {
                text('x1 Artifact (common)');
              }
              text(' ');
              if (s.descroll4 === 5) {
                text('x1 Artifact (uncommon)');
              }
              text(' added to Inventory!');
            });
            text(' ');
          }
          text(' ');
          if (s.event0roll === 6) {
            text(
              "The man is not the most social guy you've met – remaining quiet for most of the two hours he spends drying his smelly boots and cooking a simple stew for himself. He then leaves, thanking your hospitality with just a simple nod.",
            );
          }
          text(' ');
          if (s.event0roll >= 7) {
            text(
              "The adventurer is very grateful for your hospitality and prepares an amazing stew that he offers in return for the warmth. The food is delicious, leaving you energized for tomorrow's endeavors.",
            );
            t.staminc = 5;
          }
          text(' ');
          if (s.listenlon === 1) {
            text(' ');
            if (s.event0roll <= 1 || s.event0roll === undefined) {
              s.stampoints += 5;
            }
            text(' ');
            if (s.event0roll === 2) {
              if (s.cash >= 50) {
                s.cash -= 50;
              }
            }
            text(' ');
            if (s.event0roll === 4) {
              if (s.aca <= 69) {
                s.aca += 1;
              }
              text(' ');
            }
            text(' ');
            if (s.event0roll === 5) {
              text(' ');
              if (s.descroll4 === 1) {
                text(' ');
                s.swag += 5;
                text(' ');
              }
              text(' ');
              if (s.descroll4 === 2) {
                s.a9mm += 12;
                text(' ');
              }
              text(' ');
              if (s.descroll4 === 3) {
                s.aenergy += 1;
                text(' ');
              }
              text(' ');
              if (s.descroll4 === 4) {
                s.ownartifact += 1;
                text(' ');
              }
              text(' ');
              if (s.descroll4 === 5) {
                s.ownartifact2 += 1;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.event0roll >= 7) {
              s.masterhunger = 80;
              s.stampoints += 5;
            }
            text(' ');
            s.listenlon = 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      } else {
        html(' <strong>OBSCENE ART</strong><br>');
        if (s.faction.ikaanos.control >= 70) {
          text(
            'Despite the peace and strengthened control lately seen in Redhaven, some punks managed to paint a series of obscene words on your walls during the night. The writings were quickly washed away, but managed to tarnish your good name to a small degree.',
          );
        } else {
          text(
            'During the late evening, a group of punks painted a series of obscene words on your walls. The writings were quickly removed but they managed to tarnish your good name to a small degree.',
          );
        }
        text(' ');
        t.infdec = 15;
        text(' ');
        if (s.event0done !== 1) {
          text(' ');
          s.credit -= 15;
          text('  ');
          s.event0done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 18) {
      html(
        ' <strong>THE PARTY</strong><br>' +
          " Unfortunately, a loud party a couple of houses away disturbed your night-sleep, causing a small drop in today's Stamina points. ",
      );
      t.stamdec = 4;
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.stampoints -= 4;
        text('  ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 19) {
      text(' ');
      if (s.urchevent === undefined && s.killurch === undefined) {
        s.urchevent = 0;
      }
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        if (s.urchevent >= 0) {
          s.urchevent += 1;
        }
        text(' ');
        if (s.urchevent <= 2) {
          s.foodstuff -= 3;
        }
        text(' ');
        if (s.urchevent === 2) {
          s.credit -= 15;
        }
        text(' ');
        if (s.urchevent === 3) {
          s.foodstuff -= 6;
        }
        text(' ');
        if (s.urchevent === 4) {
          s.foodstuff -= 10;
        }
        text(' ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
      if (s.killurch === undefined) {
        html(' <strong>THE URCHINS</strong><br>');
        if (s.urchevent === 1) {
          text(
            "A group of urchins, all girls, have somehow managed to either climb over your walls or make it through the gate as it was open earlier today. They've helped themselves to your food, while ensuring they could work as lookouts if you don't chase them away (EXTERMINATE). ",
          );
          t.fooddec = 3;
        }
        text(' ');
        if (s.urchevent === 2) {
          text(
            "The group of girl urchins are back – stealing your food and making your place look like a squatter's heaven. They ensure that they're keeping an eye on your household, however, claiming several successful clashes against vermin and other thieves.",
          );
          t.fooddec = 3;
          t.infdec = 15;
        }
        text(' ');
        if (s.urchevent === 3) {
          text(
            'They\'re back again. The urchins. This time, they\'re considerably more demanding when claiming their "share" of food, which they take before you even have time to know what happened. ',
          );
          t.fooddec = 6;
        }
        text(' ');
        if (s.urchevent === 4) {
          text(
            'Once again, your evening is disturbed by an overly-confident gang of teenage urchins, who rob you dry of any visible foodstuffs as a food cart happens to pass through your gates. ',
          );
          if (s.guardpool >= 5) {
            text('Not even your guards are fast enough to stop them!');
          }
          text(' ');
          t.fooddec = 10;
        }
        text(' ');
        if (s.urchevent >= 5) {
          text(
            "The oldest of the urchin girls who've disturbed you lately sneaked past your main gate earlier this evening. She was crying, saying that something terrible had happened.  ",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.killurch === 1) {
        text(
          ' You decide to chase the urchins off your grounds with loud curses and a whooshing whip in your hand. They will not disturb you again. ',
        );
      }
      text(' ');
      if (s.killurch === 99) {
        html(
          ' <strong>Urchin girl:</strong> <em>' +
            "A… A gang of slavers kidnapped my friends and sold them. They're gone! I'm staying a couple of blocks away, here in Redhaven. I promise I can work for you… For real… Anything! I… I need protection. I need help!</em>" +
            '<br><br><strong>POI added (Redhaven)!</strong> ',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 20) {
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.descroll2 = random(1, 6);
        text('  ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
      if (s.buyeth === 1) {
        text(' ');
        if (s.descroll2 === 1) {
          s.ownstimb += 20;
          s.cash -= 600;
        }
        text(' ');
        if (s.descroll2 === 2) {
          s.ownartifact2 += 1;
          s.cash -= 500;
        }
        text(' ');
        if (s.descroll2 === 3) {
          s.aenergy += 5;
          s.cash -= 200;
        }
        text(' ');
        if (s.descroll2 === 4) {
          s.a9mm += 150;
          s.cash -= 500;
        }
        text(' ');
        if (s.descroll2 === 5) {
          s.ownartifact3 += 1;
          s.cash -= 1500;
        }
        text(' ');
        if (s.descroll2 === 6) {
          s.owneden += 1;
          s.cash -= 400;
        }
        text(' ');
        s.buyeth = 2;
        text(' ');
      }
      html(' <strong>THE MERCHANT</strong><br>');
      if (s.buyeth === 2) {
        html('<br><strong>Goods added to Inventory!</strong> ');
      } else {
        html(' A merchant came by your household earlier today, offering goods at fine prices! <br><br>');
        el('strong', {}, () => {
          text(' ');
          if (s.descroll2 === 1) {
            text('20 tendstims for only $600!');
            t.cashmin = 600;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 2) {
            text('1 Artifact (uncommon) for only $500! ');
            t.cashmin = 500;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 3) {
            text('5 energy cells for just $200! ');
            t.cashmin = 200;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 4) {
            text('150 bullets of 9mm ammo for only $500! ');
            t.cashmin = 500;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 5) {
            text('1 Artifact (rare) for only $1,500! ');
            t.cashmin = 1500;
            text(' ');
          }
          text(' ');
          if (s.descroll2 === 6) {
            text('A beautiful New Eden dress for only $400! ');
            t.cashmin = 400;
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 21) {
      html(' <strong>RELIGIOUS AWAKENING</strong><br>');
      if (s.mcrel.faith <= 1) {
        text(
          'Even if you\'re not particularly religious, you had a "wow" moment earlier today, which has increased your Devotion toward Atheism!',
        );
      }
      text(' ');
      if (s.mcrel.faith === 2) {
        text(
          "There's something special about the moons tonight. The insight has given you a great religious experience!",
        );
      }
      text(' ');
      if (s.mcrel.faith === 4) {
        text("You've contemplated about the wisdom of Odin lately, giving much of your thoughts to the old gods.");
      }
      text(' ');
      if (s.mcrel.faith === 5) {
        text(
          "You've felt the power of Jesus Christ several times during the day and you know that God is with you. This religious experience has increased your Devotion!",
        );
      }
      text(' ');
      if (s.mcrel.faith === 6) {
        text(
          "Even if you know The Eye is everywhere, and sees everything, you've felt a special presence throughout the day, which has furthered ensured you about The Old One's powers.",
        );
      }
      text(' ');
      if (s.mcrel.faith === 8) {
        text(
          "Allah is with you! Today, you've contemplated a lot about His greatness, which has bestowed you with extra Devotion. ",
        );
      }
      text(' ');
      t.devinc = 5;
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.mcrel.devotion += 5;
        text(' ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 22) {
      html(
        ' <strong>BEST FRIENDS</strong><br>' +
          ' An old acquaintance of yours dropped by for a short moment earlier today and the two of you indulged in childhood memories and other anecdotes. The meeting was noticeably invigorating.  ',
      );
      t.staminc = 5;
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.stampoints += 5;
        text('  ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 23) {
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.stampoints -= 5;
        text('  ');
        s.event0done = 1;
        text(' ');
        s.descroll3 = random(1, 5);
        text(' ');
      }
      html(' <strong>HOUSEHOLD PROBLEMS</strong><br>');
      if (s.descroll3 === 1) {
        text(' ');
        if (t.ika.control <= 9) {
          text(
            'Unfortunately, you had to shorten your sleep by a couple of hours to repair damages caused by all the punks and raiders currently roaming Ikaanos.',
          );
        } else {
          text(
            'Unfortunately, you had to shorten your sleep by a couple of hours to repair some acute damage caused by the last torrential rain.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 2) {
        if (t.ika.control <= 9) {
          text(
            'Unfortunately, the shouts, cries and gunshots heard from the lawless streets of Ikaanos disturbed your sleep, causing a drop in Stamina points.',
          );
        } else {
          text(
            'Unfortunately, your sleep was disturbed by a series of unexpected gunshots just a couple of houses away. Damn punks.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(
          'You got some unexpected domestic and administrative work on your lap before heading to bed, which shortened your sleep by a couple of hours.',
        );
      }
      text(' ');
      if (s.descroll3 >= 4) {
        text(
          'There were some unattended household chores of a more technical nature that you had to deal with before going to bed, which has robbed you from some valuable hours of shut-eye.',
        );
      }
      text(' ');
      t.stamdec = 5;
      text(' ');
    }
    text(' ');
    if (t.event0 === 24) {
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.spinningran = random(1, 10);
        text(' ');
      }
      html(' <strong>THE SPINNING WHEEL</strong><br>');
      if (s.action5b !== true) {
        text(
          ' A touring gambler wagon stopped by your street earlier today, giving you the option to bet $20 for the chance of winning $200! ',
        );
      } else {
        html('<br>');
        el('strong', {}, () => {
          text(' ');
          if (s.spinningran === 10) {
            html(
              " You're in luck! The wheel stops at the same number you picked! <br><br><em>" +
                '$200 dollars added to Inventory!</em> ',
            );
            if (s.action5 !== true) {
              text(' ');
              s.cash += 200;
              text(' ');
              s.action5 = true;
              text(' ');
            }
            text(' ');
          } else {
            text(' Unfortunately, another Redhavenite takes home the prize-money today. ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 25) {
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.descroll4 = random(1, 5);
        text('  ');
        s.event0done = 1;
        text(' ');
      }
      html(' <strong>SHADY DAVE</strong><br>');
      if (s.buyeth === 1) {
        text(' ');
        if (s.descroll4 === 1) {
          s.ownstimb += 10;
          s.cash -= 99;
        }
        text(' ');
        if (s.descroll4 === 2) {
          s.ownartifact2 += 2;
          s.cash -= 500;
        }
        text(' ');
        if (s.descroll4 === 3) {
          s.aenergy += 10;
          s.cash -= 300;
        }
        text(' ');
        if (s.descroll4 === 4) {
          s.owndoctor += 2;
          s.cash -= 650;
        }
        text(' ');
        if (s.descroll4 === 5) {
          s.ownrifle += 1;
          s.cash -= 450;
        }
        text(' ');
        s.buyeth = 2;
        text(' ');
        s.credit -= 125;
        text(' ');
        if (s.mctraitlaw >= 100) {
          s.masterwill -= 1;
        }
        text(' ');
      }
      if (s.buyeth === 2) {
        html(
          '<br><strong><em>Goods added to Inventory!</em></strong><br><br> Your <strong>' +
            'Influence (-125)</strong> ',
        );
        if (s.mctraitlaw >= 100) {
          html(' and <strong>WILLPOWER (-1) (Lawful Trait Effect)</strong> have');
        } else {
          text('has');
        }
        text(' decreased! ');
      }
      text(' ');
      if (s.buyeth === undefined) {
        text(' A local black-market dealer came by your household earlier today offering ');
        el('strong', {}, () => {
          text(' ');
          if (s.descroll4 === 1) {
            text('ten stimpacks for only $99! ');
            t.cashmin = 99;
            text(' ');
          }
          text(' ');
          if (s.descroll4 === 2) {
            text('two Artifacts (uncommon) for only $500! ');
            t.cashmin = 500;
            text(' ');
          }
          text(' ');
          if (s.descroll4 === 3) {
            text('ten Energy cells for only $300! ');
            t.cashmin = 300;
            text(' ');
          }
          text(' ');
          if (s.descroll4 === 4) {
            text("two Doctor's kits for only $650! ");
            t.cashmin = 650;
            text(' ');
          }
          text(' ');
          if (s.descroll4 === 5) {
            text('one rifle for only $450! ');
            t.cashmin = 450;
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        el('em', {}, () => {
          el('strong', {}, () => {
            text('Note! Purchasing goods from Shady Dave will cost you 125 Influence');
            if (s.mctraitlaw >= 100) {
              text(' and decrease your ');
              hovertip('Lawful Trait effect', () => {
                html('<div class="red">WILLPOWER (-1)</div>');
              });
            }
            html('!<em><strong> </strong></em>');
          });
        });
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 26) {
      text(' ');
      t.mani = true;
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.skillroll = random(1, 100);
        text(' ');
        s.chance = s.mastercharm;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.event0roll = random(1, 5);
        text(' ');
        if (s.chance >= 1) {
          s.credit += 5;
          s.descroll4 = 1;
        }
        text(' ');
        if (s.skillroll === 100) {
          s.credit -= 25;
          s.descroll4 = 2;
        }
        text(' ');
        s.event0done = 1;
        text(' ');
      }
      html(' <strong>THE NEIGHBOR</strong><br> Earlier today, you had a run-in with one of your neighbors,  ');
      if (s.event0roll === 1) {
        text('the esteemed Mr. Tillinghast.');
      }
      text(' ');
      if (s.event0roll === 2) {
        text('the illustrious Academist Franklin Towart.');
      }
      text(' ');
      if (s.event0roll === 3) {
        text('the nattering Mrs. Tillinghast.');
      }
      text(' ');
      if (s.event0roll === 4) {
        text('the aging but still clear-minded Adam José.');
      }
      text(' ');
      if (s.event0roll === 5) {
        text('the prominent ex-professor Dalkan Rumé.');
      }
      html('<br>');
      if (s.chance >= 1) {
        include('Success');
        html('<br>You made a good impression during the brief encounter, which has increased your Influence (+5)!');
      }
      text(' ');
      if (s.chance <= 0 && s.skillroll !== 100) {
        include('Fail');
        html('<br>You made no lasting impression during the brief encounter, however.');
      }
      text(' ');
      if (s.chance <= 0 && s.skillroll === 100) {
        html(
          '<div class="red">CRITICAL FAILURE!</div><br>' +
            'You either said something improper or acted in a strange way. The encounter has severely damaged your Influence (-25)!',
        );
      }
      text(' ');
      if (s.descroll4 === 1) {
        t.infinc = 5;
      }
      text(' ');
      if (s.descroll4 === 2) {
        t.infdec = 5;
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 27) {
      text(' ');
      if (s.npc.av30.state >= 1 || s.npc.av26.state >= 1 || s.npc.av29.state >= 1) {
        text(' ');
        if (s.npc.av29.state >= 1) {
          t.name = 'Doyle';
        }
        text(' ');
        if (s.npc.av30.state >= 1) {
          t.name = 'Bud';
        }
        text(' ');
        if (s.npc.av26.state >= 1) {
          t.name = 'Ansel';
        }
        text(' ');
        t.int = true;
        text(' ');
        if (s.event0done !== 1 && s.jugmatch === 1) {
          text(' ');
          s.skillroll = random(1, 100);
          text(' ');
          s.chance = s.masterint;
          text(' ');
          s.chance -= s.skillroll;
          text(' ');
          s.chance -= 10;
          text(' ');
          s.event0roll = random(1, 5);
          text(' ');
          s.stampoints -= 3;
          text(' ');
          if (s.chance >= 1 && s.masterint <= 59) {
            s.masterint += 1;
            s.descroll4 = 1;
          }
          text(' ');
          s.event0done = 1;
          text(' ');
        }
        html(' <strong>THE GAME</strong><br>');
        if (s.jugmatch === undefined) {
          html('<br> Earlier today, ');
          show(t.name, '_name');
          html(' challenged you to a game of Juggernaut! <br><br>');
        }
        text(' ');
        if (s.jugmatch === 1) {
          text(' ');
          if (s.chance >= 1) {
            include('Success');
            html('<br><br>After a tough match, you succeed in invading ');
            show(t.name, '_name');
            text("'s territories and claim victory!");
          }
          text(' ');
          if (s.chance <= 0) {
            include('Fail');
            html('<br><br>');
            show(t.name, '_name');
            text(' is a tough opponent and he makes just the right moves to defeat your army and claim victory.');
          }
          text(' ');
          t.stamdec = 3;
          text(' ');
          if (s.descroll4 === 1 && s.masterint <= 59) {
            t.intinc = 1;
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        t.nojug = true;
        html(
          '  <strong>MEMORIES</strong><br>' +
            " You've pondered about old memories a lot today – childhood friends, your brother and your parents. It's been a rejuvenating experience that leaves you feeling satisfied and at peace. ",
        );
        t.staminc = 5;
        text(' ');
        if (s.event0done !== 1) {
          text(' ');
          s.stampoints += 5;
          text('  ');
          s.event0done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 28) {
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
      if (s.idolstuck === true) {
        html(' <strong>THE NAMELESS IDOL</strong><br>');
        if (s.event0roll === undefined) {
          text(
            " A strange-looking man, presenting himself as an art collector, appeared at your house earlier today, offering a handsome sum of money ($2,000) for a religious idol you've recently acquired.   ",
          );
        } else {
          html('<strong>Art collector:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.event0roll === 1) {
              text('Thank you, Sir. This belongs in a museum (wry smile). Have a good day.');
            }
            text(' ');
            if (s.event0roll === 2) {
              text('Ah. Excellent. This will now be brought back to its original place. Adieu, good Sir. ');
            }
            text(' ');
            if (s.event0roll === 3) {
              text(
                "(Shivering hands) Oh, yes. This is… Magnificent. Thank you. Here's your… finder's share. Good day, Sir.",
              );
            }
            text(' ');
            if (s.event0roll === 4) {
              text(
                'Oh, may the eternal powers of Raana bless you, Sire, for allowing this piece to return to its rightful place. ',
              );
            }
            text(' ');
          });
          html('<br><br><strong>$2,000 added to Inventory!</strong> ');
        }
        text('  ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 29) {
      text(' ');
      if (s.buyeth === 2 && t.ika.prosp <= 16) {
        t.imi = true;
      }
      text(' ');
      if (t.ika.prosp <= 14 || t.imi === true) {
        html(' <strong>IMMIGRANT CAMP (REDHAVEN)</strong><br>');
        if (s.buyeth === undefined) {
          html(
            " As one of Redhaven's house lords, you sometimes get the chance to affect your city's prosperity during troublesome times. Buying necessities <strong>" +
              '(-$10,000)</strong>' +
              " to a large group of immigrants that are currently holding up in Redhaven Market would decrease Ikaanos' current destitution. ",
          );
          t.cashmin = 10000;
          text(' ');
        } else {
          text(' ');
          if (s.buyeth === 1) {
            text(' ');
            s.cash -= 10000;
            text(' ');
            s.credit += 300;
            text(' ');
            t.ika.prosp += 2;
            text(' ');
            s.buyeth = 2;
            text(' ');
            s.removebutt = true;
            text(' ');
          }
          text(' ');
          if (s.buyeth === 2) {
            html(
              '<br><strong>$10,000 removed from Inventory!</strong><br> Your <strong>Influence (+300)</strong>' +
                ' has increased!<br><strong>Prosperity (Ikaanos):</strong><div class="green">+2.</div>',
            );
          }
          text(' ');
        }
        text(' ');
      } else {
        html(' <strong>FIREWOOD DEALER</strong><br>');
        t.cashmin = 300;
        if (s.buyeth === undefined) {
          html(
            ' The weekly Firewood dealer manages to catch you outside when you were inspecting your locks, offering a great deal on a batch from his cart.<br>' +
              '<br><strong>Merchant:</strong> <em>100 units of Haalwood for just 300 dollars!</em> ',
          );
        }
        text(' ');
        if (s.buyeth === 1) {
          text(' ');
          s.cash -= 300;
          text(' ');
          s.wood += 100;
          text(' ');
          s.buyeth = 2;
          text(' ');
          s.take = 1;
          text(' ');
        }
        text(' ');
        if (s.buyeth === 2) {
          html(
            '<br><strong>$300 removed from Inventory!</strong><br><strong>' +
              '100 units of Wood added to Inventory!</strong> ',
          );
        }
        text(' ');
        if (s.event0done !== 1) {
          text(' ');
          s.event0done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 30) {
      html(
        ' <strong>THE MONK</strong><br>' +
          ' A local monk has lately spread his purist ideas in the neighborhood, affecting all NPCs that are not imprisoned, assigned to Colonial Properties or tied up in bondage <strong>' +
          '(-1 Corruption)</strong>! ',
      );
      t.gencordec = 1;
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        for (t.corn of values(s.npc)) {
          text(' ');
          if (
            t.corn.state >= 1 &&
            t.corn.bondage <= 0 &&
            t.corn.health >= 5 &&
            (t.corn.dayblock <= 400 || t.corn.dayblock === 999)
          ) {
            text(' ');
            t.corn.likesadist -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 31) {
      html(
        ' <strong>THE STORM</strong><br>' +
          ' Earlier tonight, just before bedtime, a savage thunderstorm pulled over Ikaanos, causing widespread destruction and flooding – especially in the Redhaven-Westside area. ',
      );
      t.cashdec = 150;
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.weatherroll = 1;
        text(' ');
        s.cash -= 150;
        text('  ');
        s.event0done = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 32) {
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.event0roll = random(1, 18);
        text(' ');
        s.event0done = 1;
        text(' ');
        if (s.event0roll === 1) {
          s.ownpistol += 1;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 2) {
          s.ownlace += 1;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 3) {
          s.ownartifact += 1;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 4) {
          s.ownartifact2 += 1;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 5) {
          s.ownprifle += 1;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 6) {
          s.owneden += 1;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 7) {
          s.ownlake += 1;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 8) {
          s.ownaplug3 += 1;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 9) {
          s.aenergy += 2;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 10) {
          s.ownrifle += 1;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 11) {
          s.ownknife += 1;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 12) {
          s.awega += 1;
          text(' ');
        }
        text(' ');
        if (s.event0roll >= 13) {
          s.swag += 5;
          text(' ');
        }
        text(' ');
      }
      html(
        ' <strong>BASEMENT TREASURES!</strong><br>' +
          " Earlier today, you managed to uncover an interesting item in one of your brother's many boxes down in the basement. <br>" +
          '<br>',
      );
      if (s.event0roll === 1) {
        html('<strong>9mm Pistol added to Inventory!</strong>');
      }
      text(' ');
      if (s.event0roll === 2) {
        html('<strong>String bikini added to Inventory!</strong>');
      }
      text(' ');
      if (s.event0roll === 3) {
        html('<strong>Artifact (Common) added to Inventory!</strong>');
      }
      text(' ');
      if (s.event0roll === 4) {
        html('<strong>Artifact (Uncommon) added to Inventory!</strong>');
      }
      text(' ');
      if (s.event0roll === 5) {
        html('<strong>Pipe gun added to Inventory!</strong>');
      }
      text(' ');
      if (s.event0roll === 6) {
        html('<strong>Eden gown added to Inventory!</strong>');
      }
      text(' ');
      if (s.event0roll === 7) {
        html('<strong>Lake bikini added to Inventory!</strong>');
      }
      text(' ');
      if (s.event0roll === 8) {
        html('<strong>Butt plug (Goliath) added to Inventory!</strong>');
      }
      text(' ');
      if (s.event0roll === 9) {
        html('<strong>Two Energy cells added to Inventory!</strong>');
      }
      text(' ');
      if (s.event0roll === 10) {
        html('<strong>Rifle added to Inventory!</strong>');
      }
      text(' ');
      if (s.event0roll === 11) {
        html('<strong>Combat knife added to Inventory!</strong>');
      }
      text(' ');
      if (s.event0roll === 12) {
        html('<strong>x1 W.E.G.A. cannister added to Inventory!</strong>');
      }
      text(' ');
      if (s.event0roll >= 13) {
        html('<strong>5 units of Merchandise added to Inventory!</strong>');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 33) {
      text(' ');
      if (s.npc.av26.state >= 1 && s.days >= 25 && s.cash >= 1000 && s.credit >= 1000 && s.npc.av26.respect <= 19) {
        text(' ');
        t.conf = true;
        text(' ');
        if (s.event0done !== 1) {
          text(' ');
          s.event0roll = random(1, 5);
          text(' ');
          if (s.event0roll === 1) {
            text(' ');
            s.cash -= 200;
            text(' ');
          }
          text(' ');
          if (s.event0roll === 2) {
            s.cash -= 400;
            text(' ');
          }
          text(' ');
          if (s.event0roll === 3) {
            s.cash -= 20;
            text(' ');
          }
          text(' ');
          if (s.event0roll === 4) {
            s.cash -= 50;
            text(' ');
          }
          text(' ');
          if (s.event0roll === 5) {
            s.cash -= 70;
            text(' ');
          }
          text(' ');
          s.event0done = 1;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 1) {
          text(' ');
          t.cashdec = 200;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 2) {
          text(' ');
          t.cashdec = 400;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 3) {
          text(' ');
          t.cashdec = 20;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 4) {
          text(' ');
          t.cashdec = 50;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 5) {
          text(' ');
          t.cashdec = 70;
          text(' ');
        }
        html(' <strong>MISSING VALUABLES</strong><br>');
        if (s.buyeth === undefined) {
          text(
            " There's a heap of money missing from your coffers and the act can somehow be traced to your old friend and current sidekick, Ansel Motte. ",
          );
        } else {
          html('  <strong>Ansel:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.event0roll === 1) {
              text(' Hey, man. I just… Did some repairs. I thought you wouldn’t mind. ');
            }
            text(' ');
            if (s.event0roll === 2) {
              text(
                ' Yeah, I… ehm, had to replace some electronics that was about to burn this house down. Is there a problem? Just trying to help. ',
              );
            }
            text(' ');
            if (s.event0roll === 3) {
              text(' Alright… Busted. I needed a coffee, okay. So… Kick me out, old friend (sarcastic smile).');
            }
            text(' ');
            if (s.event0roll === 4) {
              text(" What are you moping about? It's just five gold. I forgot what it was for. ");
            }
            text(' ');
            if (s.event0roll === 5) {
              text(
                'Ah… Eh. Yeah. Some weapon repair stuff. Just the usual expenditures. Why are you acting like a fucking woman?',
              );
            }
            text(' ');
          });
          html("<br><br> Ansel's <strong>Affection (-2)</strong> toward you has decreased! ");
          s.npc.av26.masterlove -= 2;
          text(' ');
        }
        text('  ');
      } else {
        text(' ');
        if (s.event0done !== 1) {
          text(' ');
          s.event0roll = random(1, 6);
          text(' ');
          if (s.event0roll === 1) {
            text(' ');
            s.swag += 4;
            text(' ');
          }
          text(' ');
          if (s.event0roll === 2) {
            s.ownstimb += 1;
            text(' ');
          }
          text(' ');
          if (s.event0roll === 3) {
            s.ownspear += 1;
            text(' ');
          }
          text(' ');
          if (s.event0roll === 4) {
            s.steel += 1;
            text(' ');
          }
          text(' ');
          if (s.event0roll === 5) {
            s.wood += 4;
            text(' ');
          }
          text(' ');
          s.stampoints -= 2;
          text(' ');
          s.event0done = 1;
          text(' ');
        }
        text(' ');
        t.stamdec = 2;
        html(
          ' <strong>LOONEY TOBIAS</strong><br>' +
            ' Earlier today, you got a visit from a Redhaven eccentric. "Looney Tobias" is an old scrapper whose mission is to give his wealth to others. All it takes is a 30-minute session of listening to his mad ramblings. <br>',
        );
        el('strong', {}, () => {
          text(' ');
          if (s.event0roll === 1) {
            text(' x4 units of Merchandise added to Inventory! ');
          }
          text(' ');
          if (s.event0roll === 2) {
            text(' x1 tendstim added to Inventory! ');
          }
          text(' ');
          if (s.event0roll === 3) {
            text(' x1 Spear added to Inventory! ');
          }
          text(' ');
          if (s.event0roll === 4) {
            text(' x1 steel added to Inventory! ');
          }
          text(' ');
          if (s.event0roll === 5) {
            text(' x4 units of Wood added to Inventory! ');
          }
          text(' ');
        });
        text('  ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 34) {
      text(' ');
      if (s.npc.av33.state >= 1) {
        html(' <strong>THE CASE OF DEXTER COLT</strong><br>');
        if (s.buyeth === undefined) {
          text(' ');
          t.dexhere = true;
          text(
            " Dexter Colt seems unusually talkative when you catch him in the main building corridor while heading for bed. Spending a couple of hours with your sidekick could provide you with new insights, at the expense of less Stamina points for tomorrow's adventures. ",
          );
        } else {
          text(' ');
          if (s.event0done !== 1) {
            text(' ');
            s.event0roll = random(1, 5);
            text(' ');
            s.event0done = 1;
            text(' ');
            t.stamdec = 15;
            text(' ');
            s.stampoints -= 15;
            text(' ');
            if (s.event0roll === 1) {
              if (s.aca <= 109) {
                s.aca += 1;
              } else {
                s.event0roll = 4;
              }
            }
            text(' ');
            if (s.event0roll === 2) {
              if (s.tech <= 109) {
                s.tech += 1;
              } else {
                s.event0roll = 4;
              }
            }
            text(' ');
            if (s.event0roll === 3) {
              if (s.masterint <= 119) {
                s.masterint += 1;
              } else {
                s.event0roll = 4;
              }
            }
            text(' ');
          }
          text(' ');
          if (s.event0roll === 1) {
            text(' ');
            t.acainc = 1;
            text(' ');
          }
          text(' ');
          if (s.event0roll === 2) {
            t.techinc = 1;
            text(' ');
          }
          text(' ');
          if (s.event0roll === 3) {
            t.intinc = 1;
            text(' ');
          }
          text(' ');
          if (s.event0roll === 1) {
            text(
              'Mr. Colt tells you thrilling stories about past ages, providing you with a new set of cool anecdotes.',
            );
          }
          text(' ');
          if (s.event0roll === 2) {
            text('Mr. Colt delves into fringe scientific subjects that provide you with a new set of anecdotes.');
          }
          text(' ');
          if (s.event0roll === 3) {
            text(
              "Mr. Colt's brilliant mind is very inspiring, expanding your own inner world of ideas in ways that leave a lasting impression.",
            );
          }
          text(' ');
          if (s.event0roll >= 4) {
            text(
              'Mr. Colt shares some cool anecdotes but they don’t provide you with any lasting ideas or new knowledge.',
            );
          }
          text(' ');
        }
        text(' ');
      } else {
        html(' <strong>FESTIVAL SPONSORSHIP</strong><br>');
        if (s.buyeth === undefined) {
          html(
            " As a landowner of Redhaven, you're given an opportunity to co-sponsor a local festival. This would <strong>" +
              'cost $2,500</strong> but greatly increase your <strong>Influence</strong> if accepted. ',
          );
        } else {
          text(' You accept the proposal and will have your name mentioned during the festivities! ');
          t.credgain = 500;
          text(' ');
          t.cashdec = 2500;
          text(' ');
          t.infinc = 500;
          text(' ');
          if (s.event0done !== 1) {
            text(' ');
            s.cash -= 2500;
            text(' ');
            s.credit += 500;
            text(' ');
            s.event0done = 1;
            text(' ');
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 35) {
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.event0roll = random(1, 5);
        text(' ');
        s.event0done = 1;
        text(' ');
      }
      html(' <strong>THE HUNGRY CHILD</strong><br>');
      if (s.buyeth === undefined) {
        text(' Earlier today, ');
        if (s.event0roll === 1) {
          text('a 12-year-old girl came by your household and asked for something to eat.');
        }
        text(' ');
        if (s.event0roll === 2) {
          text('an urchin boy, aged around ten, came by your house, asking for something to eat.');
        }
        text(' ');
        if (s.event0roll === 3) {
          text('two young girls came by your household, asking for something to eat.');
        }
        text(' ');
        if (s.event0roll === 4) {
          text('a girl, not older than ten, came by your household and asked if you had any food to spare.');
        }
        text(' ');
        if (s.event0roll === 5) {
          text('a young kid came by your household and asked if you had any food to spare.');
        }
        html('<br><br>');
        if (t.ika.prosp >= 75) {
          text(
            'This is unfortunately a very common sight in Ikaanos, despite the current prosperity in our great city.',
          );
        }
        text(' ');
      } else {
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (s.event0roll === 1) {
            text('Thank you so much, Sir. I owe you big time!');
          }
          text(' ');
          if (s.event0roll === 2) {
            text('Thanks, mister! See ya!');
          }
          text(' ');
          if (s.event0roll === 3) {
            text("Oh thank you, mister. You're really kind!");
          }
          text(' ');
          if (s.event0roll === 4) {
            text('Wow. Thanks! Thank you very much!');
          }
          text(' ');
          if (s.event0roll === 5) {
            text('Wow! Thank you, Mister!');
          }
          text(' ');
        });
        html(
          '<br><br><strong>x3 Food Rations removed from Inventory!</strong><br> Your <strong>' +
            'Influence (+4)</strong> has increased! ',
        );
        if (s.buyeth === 1) {
          s.credit += 4;
          s.buyeth = 2;
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event0 === 36) {
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.event0roll = random(1, 5);
        text(' ');
      }
      html(' <strong>THE STRANGE MAN</strong><br>');
      if (s.buyeth === undefined) {
        text(' A strange-looking man calling himself ');
        if (s.event0roll === 1) {
          text('a Patron of The Unknown');
        }
        text(' ');
        if (s.event0roll === 2) {
          text('Doctor Staggard');
        }
        text(' ');
        if (s.event0roll === 3) {
          text('Professor Wielksen');
        }
        text(' ');
        if (s.event0roll === 4) {
          text('"a renowned scientist"');
        }
        text(' ');
        if (s.event0roll === 5) {
          text('Professor Doe');
        }
        text(
          " approached you earlier today when you were heading outside, asking if he could take a look at one of your rare library books. He's willing to offer you $200 for the honor. ",
        );
      } else {
        html(
          " You accept the man's offer and allows him inside for a couple of hours, where he goes through at least a dozen old books before departing again. <br>" +
            '<br><strong>200 silver dollars added to Inventory!</strong> ',
        );
        if (s.event0bdone !== 1) {
          text(' ');
          s.cash += 200;
          text(' ');
          s.event0bdone = 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event0 === 37) {
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.event0roll = random(1, 10);
        text(' ');
        s.event0done = 1;
        text(' ');
        if (s.event0roll === 1) {
          s.masterhealth -= 15;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 2) {
          s.cash -= 100;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 3) {
          s.masterhealth -= 8;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 4) {
          s.cash -= 100;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 5) {
          s.cash -= 30;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 6) {
          s.cash -= 50;
          s.masterhealth -= 8;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 7) {
          s.credit -= 40;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 8) {
          s.masterhealth -= 25;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 9) {
          s.cash -= 150;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 10) {
          s.cash -= 80;
          text(' ');
        }
        text(' ');
      }
      html(' <strong>JUST MY LUCK!</strong><br> Earlier today,  ');
      if (s.event0roll === 1) {
        html('you managed to fall down the stairs when going to the kitchen <strong>(-15 Health)!</strong>');
      }
      text(' ');
      if (s.event0roll === 2) {
        html('you managed to break a vital item in the kitchen <strong>(-$100)</strong>! ');
      }
      text(' ');
      if (s.event0roll === 3) {
        html(
          'while closing the main entrance door, you pinched your finger, which caused a tremendous amount of pain <strong>' +
            '(Health -8)</strong>!',
        );
      }
      text(' ');
      if (s.event0roll === 4) {
        html(
          'while running for an errand in N. Redhaven, you dropped a small bag of golden dollar coins somewhere and were unable to find it again <strong>' +
            '(-$100)</strong>.',
        );
      }
      text(' ');
      if (s.event0roll === 5) {
        html(
          'while decorating your yard, you managed to break an important lamp holder <strong>(-$30)</strong>' +
            ' that illuminates the guard tower entrance.',
        );
      }
      text(' ');
      if (s.event0roll === 6) {
        html(
          'while managing your personal hygiene inside the bathroom, you slipped on a wet spot and smacked your head into the mirror above the sink <strong>' +
            '(-8 Health, -$50)</strong>!',
        );
      }
      text(' ');
      if (s.event0roll === 7) {
        html(
          'while running out on an errand in N. Redhaven, you managed to trip over an invisible brick and face-plant yourself on one of the main streets, like some kind of drunk <strong>' +
            '(Influence: -40)</strong>. ',
        );
      }
      text(' ');
      if (s.event0roll === 8) {
        html(
          'while inspecting your domain up from the stone walls, you managed to trip down the stairs and severely injure yourself <strong>' +
            '(-25 Health).</strong>',
        );
      }
      text(' ');
      if (s.event0roll === 9) {
        html(
          'while making yourself a much-deserved cup of coffee, you somehow managed to break a vital kitchen utensil <strong>' +
            '(-$150)</strong>!',
        );
      }
      text(' ');
      if (s.event0roll === 10) {
        html(
          'while doing a domestic purchase in Redhaven, you noticed that you gave double the amount of money – either by a strange miscalculation or glued-together coins <strong>' +
            '(-$80)</strong>.',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 38) {
      text('  ');
      if (s.event0done !== 1) {
        text(' ');
        delete s.raiderwon;
        text(' ');
        s.raanaKahillRaidWorkerLoss = 0;
        text(' ');
        s.event0roll = random(1, 10);
        text(' ');
        s.event0done = 1;
        text(' ');
        s.mch.yardslot10.other8 -= s.event0roll;
        text(' ');
        if (s.mch.yardslot10.other8 <= 0) {
          text(' ');
          s.mch.yardslot10.other8 = 0;
          text(' ');
          s.raiderwon = true;
          text(' ');
          s.raanaKahillRaidWorkerLoss = Math.min(20, Math.max(0, s.mch.yardslot10.other5));
          text(' ');
          if (setup.raanaExpandedEnabledV1677('mines')) {
            s.mch.yardslot10.other5 -= s.raanaKahillRaidWorkerLoss;
          }
          text(' ');
          if (s.mch.yardslot10.silver >= 35) {
            s.mch.yardslot10.silver -= 35;
          }
          text(' ');
          if (s.mch.yardslot10.gold >= 35) {
            s.mch.yardslot10.gold -= 35;
          }
          text(' ');
        }
        text(' ');
      }
      html(' <strong>RAIDER ATTACK (KAHILL MINE)!</strong><br>');
      if (s.raiderwon === true) {
        text(' ');
        if (setup.raanaExpandedEnabledV1677('mines')) {
          text(
            'A group of forest raiders attacked your mine (Kahill) earlier today, killing any remaining guards, killing or driving off mine workers, and taking all the gold and silver they were able to carry.',
          );
        } else {
          text(
            'A group of forest raiders attacked your mine (Kahill) earlier today, killing any remaining guards and taking all the gold and silver they were able to carry.',
          );
        }
        html('<br><br>');
        if (setup.raanaExpandedEnabledV1677('mines')) {
          html('<strong>Workers (Kahill):</strong>');
          el('div', { class: 'red' }, () => {
            text('-');
            show(s.raanaKahillRaidWorkerLoss, '$raanaKahillRaidWorkerLoss');
          });
          text('.');
        }
        text(' ');
        t.golddec = 35;
        text(' ');
        t.silverdec = 35;
        text(' ');
      } else {
        html(
          ' Earlier today, a group of forest raiders made an unsuccessful attack against one of your mines (Kahill).  <br>' +
            '<br><strong>Guards (Kahill):</strong>',
        );
        el('div', { class: 'red' }, () => {
          text('-');
          show(s.event0roll, '$event0roll');
        });
        text('. ');
      }
      text('  ');
    }
    text(' ');
    if (t.event0 === 39) {
      text('  ');
      if (s.event0done !== 1) {
        text(' ');
        delete s.raiderwon;
        text(' ');
        s.raanaSilfrenRaidWorkerLoss = 0;
        text(' ');
        s.event0roll = random(1, 10);
        text(' ');
        s.event0done = 1;
        text(' ');
        s.mch.yardslot11.other8 -= s.event0roll;
        text(' ');
        if (s.mch.yardslot11.other8 <= 0) {
          text(' ');
          s.mch.yardslot11.other8 = 0;
          text(' ');
          s.raiderwon = true;
          text(' ');
          s.raanaSilfrenRaidWorkerLoss = Math.min(20, Math.max(0, s.mch.yardslot11.other5));
          text(' ');
          if (setup.raanaExpandedEnabledV1677('mines')) {
            s.mch.yardslot11.other5 -= s.raanaSilfrenRaidWorkerLoss;
          }
          text(' ');
          if (s.mch.yardslot11.copper >= 350) {
            s.mch.yardslot11.copper -= 350;
          }
          text(' ');
          if (s.mch.yardslot11.iron >= 350) {
            s.mch.yardslot11.iron -= 350;
          }
          text(' ');
        }
        text(' ');
      }
      html(' <strong>RAIDER ATTACK (SILFREN MINE)!</strong><br>');
      if (s.raiderwon === true) {
        text(' ');
        if (setup.raanaExpandedEnabledV1677('mines')) {
          text(
            'A group of forest raiders attacked your mine (Silfren) earlier today, killing any remaining guards, killing or driving off mine workers, and taking all the steel and copper they were able to carry.',
          );
        } else {
          text(
            'A group of forest raiders attacked your mine (Silfren) earlier today, killing any remaining guards and taking all the steel and copper they were able to carry.',
          );
        }
        html('<br><br>');
        if (setup.raanaExpandedEnabledV1677('mines')) {
          html('<strong>Workers (Silfren):</strong>');
          el('div', { class: 'red' }, () => {
            text('-');
            show(s.raanaSilfrenRaidWorkerLoss, '$raanaSilfrenRaidWorkerLoss');
          });
          text('.');
        }
        text(' ');
        t.steeldec = 350;
        text(' ');
        t.copperdec = 350;
        text(' ');
      } else {
        html(
          ' Earlier today, a group of forest raiders made an unsuccessful attack against one of your mines (Silfren).  <br>' +
            '<br><strong>Guards (Silfren):</strong>',
        );
        el('div', { class: 'red' }, () => {
          text('-');
          show(s.event0roll, '$event0roll');
        });
        text('. ');
      }
      text('  ');
    }
    text(' ');
    if (t.event0 === 40) {
      html(' <strong>HOUSE UNDER ATTACK!</strong><br>');
      t.mcstr = s.masterstrength;
      t.mcstr += s.melee;
      t.mcstr += s.ranged;
      t.mcstr /= 15;
      t.mcstr = Math.round(t.mcstr);
      t.def = 0;
      if (s.mch.yardslot6.level2 >= 1) {
        t.def += 5;
      }
      if (s.mch.yardslot6.level2 >= 2) {
        t.def += 10;
      }
      if (s.mch.yardslot6.level2 >= 3) {
        t.def += 10;
      }
      t.def += setup.raanaGarrisonWallsBonusV1651();
      t.totdef = s.guardpool;
      t.totdef += t.def;
      t.totdef += t.mcstr;
      if (s.event0done !== 1) {
        text('  ');
        if (setup.raanaGarrisonAvailableV1643() === true) {
          text(' ');
          s.raiderstr = random(300, 500);
          text(' ');
        } else {
          text(' ');
          s.raiderstr = random(5, 100);
          text(' ');
        }
        text(' ');
        if (t.ika.control <= 0) {
          s.raiderstr += 5;
        }
        text(' ');
        if (t.ika.control <= 4) {
          s.raiderstr += 5;
        }
        text('   ');
        if (t.ika.control <= 9 && s.days >= 600) {
          s.raiderstr += 6;
        }
        text(' ');
        if (t.ika.control >= 15) {
          s.raiderstr -= 5;
        }
        text('  ');
        if (t.ika.control >= 19) {
          s.raiderstr -= 5;
        }
        text('  ');
        if (t.ika.control >= 25) {
          s.raiderstr -= 5;
        }
        text('  ');
        if (
          s.raien1 >= 1 &&
          s.weatherroll === 5 &&
          (s.raien2 === undefined || s.raien3 === undefined || s.raien4 === undefined)
        ) {
          s.raiderstr = 125;
        }
        text(' ');
        if (s.diff >= 3 && s.days >= 150) {
          s.raiderstr += random(5, 20);
        }
        text(' ');
        if (s.diff >= 3 && s.days >= 250 && s.faction.bandit.men >= 10000) {
          s.raiderstr += random(1, 20);
        }
        text(' ');
        if (s.diff >= 3 && s.days >= 750 && s.faction.bandit.men >= 10000) {
          s.raiderstr += random(1, 20);
        }
        text(' ');
        if (s.days >= 1000) {
          s.raiderstr += either(15, 20, 20, 20, 10, 10, 50, 45, 20, 20, 10, 10, 80);
        }
        text(' ');
        if (s.raiderstr <= 4) {
          s.raiderstr = 5;
        }
        text('  ');
        if (setup.raanaGarrisonAvailableV1643() === true) {
          text(' ');
          s.raiderstr = Math.max(300, Math.min(500, s.raiderstr));
          text(' ');
        }
        text('  ');
        s.payraid = Math.round((s.raiderstr * 100) / 1000) * 1000;
        text(' ');
        if (s.gold >= 1000) {
          s.payraid += 1000;
        }
        text(' ');
        if (s.cash >= 100000) {
          s.payraid += 500;
        }
        text(' ');
        s.event0done = 1;
        text(' ');
      }
      if (s.raiderattack === undefined) {
        text(' ');
        if (s.weatherroll <= 2) {
          text(' Just when you were about to go to bed, a group of heavily armed raiders known as "');
          if (s.weatherroll <= 1) {
            text('The Ruttes');
          } else {
            text('The Lesano Company');
          }
          text('" decided to attack your household! ');
        }
        text(' ');
        if (s.weatherroll === 3) {
          text(' Just an hour before bed, ');
          if (s.redtigerroll <= 0) {
            text('a local raider gang known as The Red Tigers');
          } else {
            text('a roaming raider group known as "Hide your daughters"');
          }
          text(' decided to attack your household! ');
        }
        text(' ');
        if (s.weatherroll === 4) {
          text(" Just when you were about to fall asleep, you're woken up by a sounding alarm. ");
          if (s.dockpunks >= 10 && s.dockpunkspay !== 1 && s.dockpunkspay !== 2) {
            text('A heavily armed group belonging to the Dockyard Punks is about to attack your household!');
          } else {
            text('A group of heavily armed raiders is about to scale your walls!');
          }
          text(' ');
        }
        text(' ');
        if (s.weatherroll === 5) {
          text(' ');
          if (s.raien1 >= 1 && (s.raien2 === undefined || s.raien3 === undefined || s.raien4 === undefined)) {
            text(
              " Just when you're about to prepare for bed, a heavily armed group of assassins, belonging to The Black Scorpion, decide to revenge their fallen brothers by attacking your household!  ",
            );
          } else {
            text(
              ' Just a couple of minutes before bedtime, a group of heavily armed raiders belonging to a Mexican street gang in Stokke Hills decided to assault your household! Moons have Mercy! ',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.weatherroll === 6) {
          text(
            ' Just when you were about to go to bed, a group of outlawed mercenaries, armed with heavy weaponry, decided to attack your walls! ',
          );
        }
        text(' ');
        if (s.weatherroll >= 7) {
          text(" During the night, you're woken up by a loud alarm. A group ");
          if (s.weatherroll >= 8) {
            text('known as "The Skull-breakers"');
          } else {
            text('belonging to a Marston street gang');
          }
          text(' has decided to attack your household and plunder its valuables.  ');
        }
        html('<br><div class="tex2px"><br></div><strong>Raider Strength:</strong> ');
        show(s.raiderstr, '$raiderstr');
        html('.<br><strong>Household Strength:</strong> ');
        hovertip(
          () => {
            html('<strong>Guards:</strong> +');
            show(s.guardpool, '$guardpool');
            html('.<br><strong>Defences:</strong> +');
            show(t.def, '_def');
            html('.<br><strong>You:</strong> +');
            show(t.mcstr, '_mcstr');
            text('.');
          },
          () => {
            show(t.totdef, '_totdef');
          },
        );
        text('. ');
      }
      text(' ');
      if (s.raiderattack >= 1) {
        text(' ');
        if (s.raiderattack === 1) {
          text(' ');
          s.firerange = true;
          text(' ');
          s.raidchance = t.totdef;
          text(' ');
          s.raidchance -= random(-15, 35);
          text(' ');
          s.raidchance -= s.raiderstr;
          text('  ');
          if (s.raidchance <= 0) {
            text(' ');
            s.mybattlesl += 1;
            text(' ');
            s.raiderloot = s.cash;
            text(' ');
            s.raiderloot *= either(0.5, 0.18, 0.6, 0.2, 0.25, 0.15, 0.5, 0.65, 0.8);
            text(' ');
            if (s.raiderstr >= 100) {
              s.raiderloot *= 1.18;
            }
            text('  ');
            s.raiderloot = Math.round(s.raiderloot);
            text(' ');
            if (s.raiderloot >= 28000) {
              s.raiderloot = random(22101, 28000);
            }
            text(' ');
            s.cash -= s.raiderloot;
            text(' ');
            if (s.cash <= 0) {
              s.cash = 0;
            }
            text(' ');
            s.raidedgold = 0;
            text(' ');
            s.raidedsilver = 0;
            text(' ');
            if (s.gold >= 50) {
              s.raidedgold = s.gold / 10;
            }
            text(' ');
            if (s.silver >= 50) {
              s.raidedsilver = s.silver / 10;
            }
            text(' ');
            s.raidedgold = Math.round(s.raidedgold);
            text('  ');
            s.raidedsilver = Math.round(s.raidedsilver);
            text('  ');
            s.raidrepair = random(15, 30);
            text(' ');
            s.repairfester += s.raidrepair;
            text('  ');
            if (s.foodstuff >= 20 && s.faction.ikaanos.prosp <= 29 && s.raiderstr >= 30) {
              text(' ');
              t.foodraid = random(2, 4);
              text(' ');
              s.raidedfood = s.foodstuff / t.foodraid;
              text(' ');
              s.raidedfood = Math.round(s.raidedfood);
              text('  ');
              s.foodstuff -= s.raidedfood;
              text(' ');
            }
            text('  ');
            if (s.swag >= 20 && s.raiderstr >= 30) {
              text(' ');
              t.swagraid = random(2, 4);
              text(' ');
              s.raidedswag = s.swag / t.swagraid;
              text(' ');
              s.raidedswag = Math.round(s.raidedswag);
              text('  ');
              s.swag -= s.raidedswag;
              text(' ');
            }
            text('  ');
            if (s.raiderloot >= 1) {
              text(' ');
              s.faction.bandit.money += s.raiderloot;
              text(' ');
              if (s.raiderloot >= 14000) {
                s.faction.bandit.power += 1;
              }
              text(' ');
            }
            text('    ');
            t.banditgold = 0;
            text(' ');
            if (s.raidedgold >= 1) {
              text('  ');
              t.banditgold += s.raidedgold * 200;
              text(' ');
            }
            text('  ');
            if (s.raidedsilver >= 1) {
              text(' ');
              t.banditgold += s.raidedsilver * 20;
              text(' ');
            }
            text('  ');
            if (t.banditgold >= 1) {
              text(' ');
              s.faction.bandit.money += t.banditgold;
              text(' ');
            }
            text('   ');
            if (s.raidedgold >= 1) {
              s.gold -= s.raidedgold;
            }
            text(' ');
            if (s.raidedsilver >= 1) {
              s.silver -= s.raidedsilver;
            }
            text(' ');
            if (s.mch.yardslot1.type === 9 && s.mch.yardslot1.level >= 1 && s.weatherroll <= 4 && s.diff >= 3) {
              s.mch.yardslot1.level -= 1;
            }
            text(' ');
            if (s.mch.yardslot2.type === 9 && s.mch.yardslot2.level >= 1 && s.weatherroll >= 5 && s.diff >= 3) {
              s.mch.yardslot2.level -= 1;
            }
            text(' ');
            if (s.mch.yardslot3.type === 9 && s.mch.yardslot3.level >= 1 && s.weatherroll <= 4 && s.diff >= 3) {
              s.mch.yardslot3.level -= 1;
            }
            text(' ');
            if (s.mch.yardslot4.type === 9 && s.mch.yardslot4.level >= 1 && s.weatherroll >= 5 && s.diff >= 3) {
              s.mch.yardslot4.level -= 1;
            }
            text(' ');
          }
          text('  ');
          if (s.raidchance >= 1) {
            text('  ');
            s.raiderloot = random(100, 550);
            text(' ');
            s.mybattlesw += 1;
            text(' ');
            s.repairfester += random(5, 15);
            text(' ');
            if (s.faction.bandit.men >= 10) {
              s.faction.bandit.men -= s.weatherroll;
            }
            text('  ');
            s.cash -= s.raiderloot;
            text(' ');
            if (s.weatherroll >= 3) {
              text(' ');
              if (s.raiderstr <= 10) {
                text(' ');
                s.ownpistol += 1;
                text(' ');
                s.ownknife += 2;
                text(' ');
                s.swag += 15;
                text(' ');
              } else if (s.raiderstr <= 20) {
                text(' ');
                s.ownpistol += 2;
                text(' ');
                s.ownknife += 2;
                text(' ');
                s.ownstaff += 1;
                text(' ');
                s.ownspear += 1;
                text(' ');
                s.swag += 25;
                text(' ');
              } else if (s.raiderstr <= 35) {
                text(' ');
                s.ownrifle += 2;
                text(' ');
                s.ownsword += 1;
                text(' ');
                s.ownwaki += 1;
                text(' ');
                s.swag += 45;
                text(' ');
              } else if (s.raiderstr <= 45) {
                text(' ');
                s.ownrifle += 3;
                text(' ');
                s.ownsword += 1;
                text(' ');
                s.swag += 75;
                text(' ');
              } else if (s.raiderstr <= 55) {
                text(' ');
                s.ownrifle += 3;
                text(' ');
                s.ownsword += 2;
                text(' ');
                s.swag += 85;
                text(' ');
              } else if (s.raiderstr <= 65) {
                text(' ');
                s.ownrifle += 3;
                text(' ');
                s.ownpistol += 2;
                text(' ');
                s.ownsword += 3;
                text(' ');
                s.swag += 105;
                text(' ');
              } else if (s.raiderstr <= 95) {
                text(' ');
                s.ownrifle += 3;
                text(' ');
                s.ownsword += 1;
                text(' ');
                s.owncoil += 1;
                text(' ');
                s.swag += 150;
                text(' ');
              } else if (s.raiderstr <= 145) {
                text(' ');
                s.ownrifle += 1;
                text(' ');
                s.ownsword += 1;
                text(' ');
                s.owncoil += 1;
                text(' ');
                s.swag += 200;
                text(' ');
              } else {
                text(' ');
                s.ownrifle += 3;
                text(' ');
                s.ownsword += 2;
                text(' ');
                s.ownpowerkatana += 1;
                text(' ');
                s.owncoil += 2;
                text(' ');
                s.swag += 250;
                text(' ');
              }
              text(' ');
            }
            text('  ');
          }
          text('  ');
          if (s.cash <= 0) {
            s.cash = 0;
          }
          text(' ');
          for (t.guardxp of values(s.npc)) {
            text(' ');
            t.xpc = random(1, 10);
            text('  ');
            if (
              t.xpc <= 5 &&
              t.guardxp.ranged <= 99 &&
              t.guardxp.health >= 1 &&
              (t.guardxp.dayblock === 16 || t.guardxp.dayblock === 17)
            ) {
              text(' ');
              t.guardxp.ranged += 1;
              text(' ');
            }
            text('  ');
            if (t.guardxp.health >= 1 && (t.guardxp.dayblock === 16 || t.guardxp.dayblock === 17)) {
              text(' ');
              t.guardxp.battles += 1;
              text(' ');
              if (s.raidchance >= 1) {
                text(' ');
                t.guardxp.health -= random(1, 25);
                text(' ');
              } else {
                text(' ');
                t.guardxp.health -= random(15, 25);
                text(' ');
                if (s.raiderstr >= 75 && s.diff >= 3) {
                  t.guardxp.health -= random(15, 25);
                }
                text(' ');
              }
              text(' ');
              if (s.raiderstr >= 75) {
                t.guardxp.health -= 5;
              }
              text('  ');
              if (t.guardxp.health <= 0 && s.diff <= 2) {
                t.guardxp.health = 0;
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.raidchance >= 1) {
            text(' ');
            s.masterhealth -= random(1, 25);
            text(' ');
          } else {
            s.masterhealth -= random(15, 25);
            text(' ');
          }
          text(' ');
          if (s.raiderstr >= 75) {
            s.masterhealth -= 5;
          }
          text(' ');
          if (s.masterhealth <= 0) {
            s.masterhealth = 1;
          }
          text(' ');
          s.raiderattack = 2;
          text(' ');
        }
        text('  ');
        t.cashdec = s.raiderloot;
        text(' ');
        t.guardxp = 1;
        text(' ');
        t.guardhp = 1;
        text(' ');
        if (s.raidchance >= 1) {
          html('Your household <div class="green">successfully</div> repels the attack!');
        }
        text(' ');
        if (s.raidchance <= 0) {
          html(
            '<div class="red">Unfortunately</div>' +
              ', the raiders are able to breach your walls and withdraw with a sizeable amount of plunder! ',
          );
        }
        text(' ');
      }
      text('  ');
      if (s.raiderattack === undefined) {
        text(' ');
        t.critevent = true;
        text(' ');
        t.nocont = true;
        text(' ');
        t.nobutts = true;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event0 === 41) {
      text(' ');
      if (s.event0done !== 1) {
        text(' ');
        s.event0roll = random(1, 7);
        text(' ');
        s.event0done = 1;
        text(' ');
        if (s.event0roll === 1) {
          s.cash -= 500;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 2) {
          s.cash -= 100;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 3) {
          s.cash -= 400;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 4) {
          s.repairfester += 50;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 5) {
          s.cash -= 200;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 6) {
          s.cash -= 500;
          text(' ');
        }
        text(' ');
        if (s.event0roll === 7) {
          s.credit -= 200;
          text(' ');
        }
        text(' ');
      }
      html(' <strong>UNEXPECTED HOUSEHOLD PROBLEMS!</strong><br>');
      if (s.event0roll === 1) {
        html(
          'Earlier today, a vital part of your electric system had to be replaced in order to get the power back <strong>' +
            '(-$500)!</strong>',
        );
      }
      text(' ');
      if (s.event0roll === 2) {
        html(
          'Just before bedtime, the faucet in your main bathroom unexpectedly broke down, forcing you to order a new one <strong>' +
            '(-$100)</strong>! ',
        );
      }
      text(' ');
      if (s.event0roll === 3) {
        html(
          'Earlier today, one of your large upper-floor windows had to be replaced after someone broke it <strong>' +
            '(-$400)</strong>! The culprit remains unidentified.',
        );
      }
      text(' ');
      if (s.event0roll === 4) {
        html(
          'Just before bedtime, you noticed how at least a dozen roof tiles had been crushed by an unknown climber or an earlier storm <strong>' +
            '(+50 Disrepair)</strong>.',
        );
      }
      text(' ');
      if (s.event0roll === 5) {
        html(
          'Just before bedtime, you noticed that an expensive component of your heating system has malfunctioned, forcing you to buy a replacement from the general store <strong>' +
            '(-$200)</strong>!',
        );
      }
      text(' ');
      if (s.event0roll === 6) {
        html(
          'Earlier today, you noticed that someone had sabotaged the locks of your main gate, forcing you to buy a completely new key house from Westside Assembly Plant <strong>' +
            '(-$500)</strong>!',
        );
      }
      text(' ');
      if (s.event0roll === 7) {
        html(
          "Earlier today, you got word of some very disturbing information regarding your brother that has tarnished your household's reputation <strong>" +
            '(-200 Influence)!</strong>. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.event0 === 999) {
      html(' <strong>THE MERCHANT</strong><br>');
      t.staminc = 5;
      if (s.event0done !== 1) {
        text(' ');
        s.stampoints += 5;
        text('  ');
        s.event0done = 1;
        text(' ');
      }
    }
    text('  ');
  }
  text('  ');
  if (t.callplace === 66) {
    text(' ');
    if (t.event66 >= -1) {
      text(' ');
      include('Events66');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.event1 >= 0 && t.callplace === 1) {
    text('  ');
    if (t.event1 === 0) {
      text(' ');
      if (s.say0 === undefined) {
        el('center', {}, () => {
          el('div', { class: 'tex14px green uppernocut' }, () => {
            show(s.w_girlname, '$w_girlname');
            text(' is with child! ');
          });
        });
        html('<br> Your wife has been blessed by  ');
        if (s.mcrel.faith <= 1) {
          text('the heavens');
        }
        text(' ');
        if (s.mcrel.faith === 2) {
          text('The Two Moons');
        }
        text(' ');
        if (s.mcrel.faith === 4) {
          text('Freyja');
        }
        text(' ');
        if (s.mcrel.faith === 5) {
          text('God');
        }
        text(' ');
        if (s.mcrel.faith === 6) {
          text('The Great Eye');
        }
        text(' ');
        if (s.mcrel.faith === 8) {
          text('Allah');
        }
        text(' and is now pregnant. ');
        if (s.event1done !== 1) {
          text(' ');
          s.event1done = 1;
          text(' ');
          s.w_happiness += 8;
          text(' ');
          s.w_scarefactor = 0;
          text(' ');
          s.w_afraid = 0;
          text(' ');
          s.pregnant = 7;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 1) {
        text(" You're tremendously happy about becoming a father and praise ");
        show(s.w_girlnames, '$w_girlnames');
        html(
          ' fertility! <br><br> Her <strong>Happiness (+15)</strong>, <strong>WILLPOWER (+1)</strong>' +
            ' and <strong>Affection (+5)</strong> toward you have increased! ',
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_happiness += 15;
          text(' ');
          s.w_willpower += 1;
          text(' ');
          s.w_masterlove += 5;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 2) {
        html(
          ' You explain to your wife that you expect her to perform her chores up until the day of birth – or else! <br>' +
            '<br> Her <strong>WILLPOWER (-4)</strong> and <strong>Affection (-10)</strong>' +
            ' toward you have decreased! ',
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_willpower -= 4;
          text(' ');
          s.w_masterlove -= 10;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event1 === 1) {
      text(' ');
      if (s.say0 === undefined) {
        html(
          ' Your wife decided to invite a couple of female acquaintances, whom she offered drinks and refreshments in the garden.   <br>' +
            "<br> Your <strong>Influence (+15)</strong> has increased!<br> Your wife's <strong>" +
            'WILLPOWER (+1)</strong> has increased! ',
        );
        if (s.event1done !== 1) {
          text(' ');
          s.event1done = 1;
          text(' ');
          s.credit += 15;
          text(' ');
          s.w_willpower += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 1) {
        html(
          " You endorse your wife's initiative and tell her she's free to invite whomever she wants.  <br><br>" +
            ' Her <strong>Happiness (+2)</strong>, <strong>WILLPOWER (+1)</strong> and <strong>' +
            'Affection (+2)</strong> toward you have increased! ',
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_happiness += 2;
          text(' ');
          s.w_willpower += 1;
          text(' ');
          s.w_masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 2) {
        html(
          ' You scold your wife, telling her that your household is not a café for her spoiled pack of friends. <br>' +
            '<br> Her <strong>WILLPOWER (-2)</strong> and <strong>Affection (-3)</strong>' +
            ' toward you have decreased! ',
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_willpower -= 2;
          text(' ');
          s.w_masterlove -= 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event1 === 2 && s.w_happiness >= 10 && s.w_masterlove >= 30 && s.w_willpower >= 20) {
      text(' ');
      if (s.say0 === undefined) {
        html(
          ' Your wife took an initiative on her own today and spent some time at the market buying trinkets, drinking coffee and talking to other wives of Redhaven. <br>',
        );
        el('strong', {}, () => {
          text('$75 dollars removed from ');
          if (s.wcash >= 75) {
            text("wife's");
          } else {
            text('your');
          }
          text(' Inventory!');
        });
        html("<br> Your wife's <strong>WILLPOWER (+1)</strong> has increased! ");
        if (s.event1done !== 1) {
          text(' ');
          s.event1done = 1;
          text(' ');
          if (s.wcash >= 75) {
            s.wcash -= 75;
          } else {
            s.cash -= 75;
          }
          text(' ');
          s.w_willpower += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 1) {
        html(
          " You endorse your wife's initiative and tell her she's free to do whatever she wants.  <br><br>" +
            ' Her <strong>Happiness (+2)</strong>, <strong>WILLPOWER (+1)</strong> and <strong>' +
            'Affection (+2)</strong> toward you have increased! ',
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_happiness += 2;
          text(' ');
          s.w_willpower += 1;
          text(' ');
          s.w_masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 2) {
        html(
          ' You tell your wife that you will not tolerate expeditions like these again! <br><br> Her <strong>' +
            'WILLPOWER (-2)</strong> and <strong>Affection (-3)</strong> toward you have decreased! ',
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_willpower -= 2;
          text(' ');
          s.w_masterlove -= 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event1 === 2) {
      if (s.w_happiness <= 9 || s.w_masterlove <= 29 || s.w_willpower <= 19) {
        t.event1 = 3;
      }
    }
    text(' ');
    if (t.event1 === 3) {
      text(' ');
      if (s.say0 === undefined) {
        html(" Your wife spent some time contemplating about life's mysteries today.  <br><br>");
        if (s.randesc === 1 && s.w_int <= 69) {
          html('Her <strong>INTELLIGENCE (+1)</strong> has increased!');
        } else {
          text("Unfortunately, it's not enough to raise her INTELLIGENCE this time.");
        }
        text(' ');
        if (s.event1done !== 1) {
          text(' ');
          if (s.randesc === 1 && s.w_int <= 69) {
            s.w_int += 1;
          }
          text(' ');
          s.event1done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 1) {
        html(
          " You endorse your wife's active search for knowledge and spend some time discussing fringe topics together.   <br>" +
            '<br> Her <strong>Affection (+2)</strong> toward you has increased! ',
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 2) {
        html(
          " You tell your wife that her mind's main objective should be on how to satisfy her husband. <br><br>" +
            ' Her <strong>WILLPOWER (-1)</strong> and <strong>Affection (-3)</strong> toward you have decreased! ',
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_willpower -= 1;
          text(' ');
          s.w_masterlove -= 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event1 === 4) {
      text(' ');
      if (s.say0 === undefined) {
        text(' A local merchant caught your wife while she was passing through the gates earlier today.  ');
        if (s.w_pers === 1) {
          text("She didn’t dare purchase anything from him, however, fearing she'd upset her husband.");
        }
        text(' ');
        if (s.w_pers === 2) {
          html(
            'Unfortunately, he managed to persuade her to buy some useless decorations for your garden.<br>' +
              '<strong>$150 dollars removed from Inventory!</strong>',
          );
        }
        text(' ');
        if (s.w_pers === 3) {
          text('Fortunately, the hustler was unsuccessful in persuading ');
          show(s.w_girlname, '$w_girlname');
          text(' to spend money on his useless knickknacks.');
        }
        text(' ');
        if (s.w_pers === 4) {
          html(
            'Unfortunately, he had to taste her aggressiveness and was chased off the grounds in an unpretty manner. <br>' +
              'Your <strong>Influence (-10)</strong> has decreased!',
          );
        }
        text(' ');
        if (s.event1done !== 1) {
          text(' ');
          if (s.w_pers === 2) {
            s.cash -= 150;
          }
          text(' ');
          if (s.w_pers === 4) {
            s.credit -= 10;
          }
          text(' ');
          s.event1done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 1) {
        text(' You endorse your wife, telling her that ');
        if (s.w_pers === 2) {
          text('her purchases only add to the opulence of your household.');
        } else {
          text('she did the right thing. Merchants are not welcome!');
        }
        html('<br><br> Her <strong>Affection (+2)</strong> toward you has increased! ');
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 2) {
        text(' ');
        if (s.w_pers === 1) {
          text(
            'You scold your wife for even talking to the merchant, saying that she should stay away from other men but her husband.',
          );
        }
        text(' ');
        if (s.w_pers === 2) {
          text(
            'You lash out against your wife, telling her that those dollars have to be earned back in one way or the other.',
          );
        }
        text(' ');
        if (s.w_pers === 3) {
          text(
            'You scold your wife for even talking to the merchant. Such things is to be handled by the household Master only!',
          );
        }
        text(' ');
        if (s.w_pers === 4) {
          text('You berate your wife for her aggressive behavior, telling her that she needs to learn how to behave.');
        }
        html('<br><br> Her ');
        if (s.w_pers === 4) {
          html('<strong>Malevolent trait (+2)</strong>');
        } else {
          html('<strong>WILLPOWER (-1)</strong>');
        }
        html(' and <strong>Affection (-3)</strong> toward you have decreased! ');
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          if (s.w_pers === 4) {
            s.w_traitmal -= 2;
          } else {
            s.w_willpower -= 1;
          }
          text(' ');
          s.w_masterlove -= 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event1 === 5) {
      text(' ');
      if (s.say0 === undefined) {
        text(' One of the many neighboring wives came over earlier today, trying to socialize with ');
        show(s.w_girlname, '$w_girlname');
        text('. ');
        if (s.w_pers === 1) {
          text(
            "Your wife's timidness did very little to impress the visiting woman, however, who leaves after just ten minutes.",
          );
        }
        text(' ');
        if (s.w_pers === 2) {
          text(
            "They chatted for at least a couple of hours, mostly about unimportant stuff that did very little to change anything regarding your hosuehold's standing.",
          );
        }
        text(' ');
        if (s.w_pers === 3) {
          html(
            "Their chat was short but managed to impress the visiting wife thanks to your spouse's unique personality. <br>" +
              'Your <strong>Influence (+20)</strong> has increased!',
          );
        }
        text(' ');
        if (s.w_pers === 4) {
          html(
            'Your wife\'s "odd" personality did very little to impress the visiting woman, however. <br>' +
              'Your <strong>Influence (-20)</strong> has decreased!',
          );
        }
        text(' ');
        if (s.event1done !== 1) {
          text(' ');
          if (s.w_pers === 3) {
            s.credit += 20;
          }
          text(' ');
          if (s.w_pers === 4) {
            s.credit -= 20;
          }
          text(' ');
          s.event1done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 1) {
        text(' ');
        if (s.w_pers === 1) {
          text(
            'You empower your wife to continue inviting friends and other neighbors, hoping it will strengthen her confidence. ',
          );
        }
        text(' ');
        if (s.w_pers === 2) {
          text("You endorse your wife's social skills, even if they left very little impression on the visitor.");
        }
        text(' ');
        if (s.w_pers === 3) {
          text("You endorse your wife's greatness, telling her that she's just the right woman for you.");
        }
        text(' ');
        if (s.w_pers === 4) {
          text("You endorse your wife's behavior. Fuck them. It's us against the world!");
        }
        html('<br><br> Her <strong>Affection (+3)</strong> toward you has increased! ');
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_masterlove += 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 2) {
        text(' ');
        if (s.w_pers === 1) {
          text(
            'You scold your wife\'s lack of "power", saying that she can expect a punishment if this doesn’t improve soon.',
          );
        }
        text(' ');
        if (s.w_pers === 2) {
          text("You degrade your wife's personality, telling her that she's dull and boring.");
        }
        text(' ');
        if (s.w_pers === 3) {
          text(
            "You scold your wife for being too self-confident, telling her that she must acknowledge you as this household's ultimate power.",
          );
        }
        text(' ');
        if (s.w_pers === 4) {
          text('You tell your wife that bad behavior will be punished. She must improve or face the consequences!');
        }
        html('<br><br> Her ');
        if (s.w_pers === 4) {
          html('<strong>Malevolent Trait (-1)</strong>');
        } else {
          html('<strong>WILLPOWER (-1)</strong>');
        }
        html(' and <strong>Affection (-3)</strong> toward you have decreased! ');
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          if (s.w_pers === 4) {
            s.traitpure -= 1;
          } else {
            s.w_willpower -= 1;
          }
          text(' ');
          s.w_masterlove -= 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event1 === 6 && s.bondage === 1 && s.avatars >= 1) {
      text(' ');
      if (s.say0 === undefined) {
        text(' ');
        if (s.w_pers === 1) {
          text('Your wife visited ');
          show(s.girlname, '$girlname');
          text(' in the bondage chamber before bedtime');
          if (s.w_likesadist <= 39) {
            html(',supplying her with water and comforting words.<br><br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Happiness (+2)</strong> has increased!');
          } else {
            text('and supplied her with water. The racked-up girl also got to taste ');
            show(s.w_girlnames, '$w_girlnames');
            html(' tongue during a short but heated moment.<br>');
            show(s.girlnames, '$girlnames');
            html(' <strong>Humiliation (+3)</strong> has increased!');
          }
        }
        text(' ');
        if (s.w_pers === 2) {
          text('Your wife had some issues with ');
          show(s.girlname, '$girlname');
          html(
            ' being tied up in the basement during the night and supplied her with water and a bowl of nuts to eat. <br>',
          );
          show(s.girlnames, '$girlnames');
          html(' <strong>Happiness (+3)</strong> has increased!');
        }
        text(' ');
        if (s.w_pers === 3) {
          if (s.w_likesadist <= 39) {
            text('Your wife strongly opposed that ');
            show(s.girlname, '$girlname');
            html(
              ' should be tied up in the basement during the night, which caused a fight between the two of you. <br>',
            );
            show(s.w_girlnames, '$w_girlnames');
            html(' <strong>Affection (-5)</strong> toward you has decreased!');
          } else {
            text('Your wife paid ');
            show(s.girlname, '$girlname');
            html(
              " a visit in the dungeon chamber right before bedtime. Judging from the muffled moans and your wife's reddish lips, something really hot went on down there.<br>",
            );
            show(s.girlnames, '$girlnames');
            html(' <strong>Corruption (+2)</strong> has increased.');
          }
        }
        text(' ');
        if (s.w_pers === 4) {
          text("You're later informed that your wife snuck down to the bondage chamber and gave ");
          show(s.girlname, '$girlname');
          html(' an hour-long session of pain and lesbian abuse. <br>');
          show(s.girlnames, '$girlnames');
          html(
            ' <strong>Pain (+8)</strong>, <strong>WILLPOWER (-1)</strong> and <strong>Humiliation (+7)</strong>' +
              ' have been modified!',
          );
        }
        text(' ');
        if (s.event1done !== 1) {
          text(' ');
          if (s.w_pers === 1) {
            if (s.w_likesadist <= 39) {
              s.happiness += 2;
            } else {
              s.humiliation += 2;
            }
          }
          text(' ');
          if (s.w_pers === 2) {
            s.happiness += 3;
          }
          text(' ');
          if (s.w_pers === 3) {
            if (s.w_likesadist <= 39) {
              s.w_masterlove -= 5;
            } else {
              s.likesadist += 2;
            }
          }
          text(' ');
          if (s.w_pers === 4) {
            s.pain += 8;
            s.willpower -= 1;
            s.humiliation + 7;
          }
          text(' ');
          s.event1done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 1) {
        text(' ');
        if (s.w_pers === 3 && s.w_likesadist <= 39) {
          text('You ensure your wife that ');
          show(s.girlnames, '$girlnames');
          text(' training is for her own good, but endorse her for showing such care.');
        } else {
          text(
            'You endorse your wife\'s initiative, telling her that "tending" to slaves-in-training is a household chore that affects everyone.',
          );
        }
        html('<br><br> Her <strong>Affection (+2)</strong> toward you has increased! ');
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 2) {
        html(
          " You scold your wife's initiative, saying that the training of slaves is a sacred duty for the household's Master only. <br>" +
            '<br> Her <strong>WILLPOWER (-2)</strong> and <strong>Affection (-5)</strong>' +
            ' toward you have decreased! ',
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_willpower -= 2;
          text(' ');
          s.w_masterlove -= 5;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event1 === 6 && s.bondage !== 1) {
      text(' ');
      if (s.say0 === undefined) {
        html(
          ' Your wife got seriously sick earlier during the evening, causing a drop in her <strong>' +
            'Stamina points (-10)</strong> for the next day. ',
        );
        if (s.event1done !== 1) {
          text(' ');
          s.w_tempstamina -= 10;
          text(' ');
          s.event1done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 1) {
        text(' You tend to ');
        show(s.w_girlnames, '$w_girlnames');
        html(
          ' every need, giving her soup and hot tea, hoping that your initiative will speed up her recovery. <br>' +
            ' Her <strong>Stamina points (+3)</strong> and <strong>Affection (+2)</strong>' +
            " toward you have increased! You've lost <strong>Three Stamina points</strong>! ",
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_masterlove += 2;
          text(' ');
          s.w_tempstamina += 3;
          text(' ');
          s.stampoints -= 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 2) {
        text(' You berate ');
        show(s.w_girlname, '$w_girlname');
        html(
          ', telling her that being sick is not an option in your household. <br><br> Her <strong>' +
            'WILLPOWER (-2)</strong> and <strong>Affection (-5)</strong> toward you have decreased! ',
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_willpower -= 2;
          text(' ');
          s.w_masterlove -= 5;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event1 === 7 && s.w_masterlove >= 60 && s.w_scarefactor <= 1) {
      text(' ');
      if (s.say0 === undefined) {
        html(
          ' Your wife suggests that the two of you could order some lavish food and sweets from a nearby pastry store <strong>' +
            '(-$250)</strong>. Ignoring ',
        );
        show(s.w_girlnames, '$w_girlnames');
        html(' wish will decrease her <strong>Affection (-2)</strong>. ');
        if (s.event1done !== 1) {
          text(' ');
          s.w_masterlove -= 2;
          text(' ');
          s.event1done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 1) {
        text(' ');
        if (s.w_pers === 1) {
          text(
            'You spend some quality-time together with your timid wife, eating and laughing cheerfully until the late hours.',
          );
        }
        text(' ');
        if (s.w_pers === 2) {
          text('You get some good quality-time together with ');
          show(s.w_girlname, '$w_girlname');
          text(', eating, laughing and talking about how times were before you married.');
        }
        text(' ');
        if (s.w_pers === 3) {
          text('Your wife is a strong and willful person and you endorse her decision to take such a nice initiative.');
        }
        text(' ');
        if (s.w_pers === 4) {
          text(
            "While your wife is somewhat of a bitch, it's pretty nice hanging out with her – especially when it's on her own terms.",
          );
        }
        html(
          '<br><br> Her <strong>Happiness (+4)</strong> has increased! <strong><em>' +
            '$250 dollars removed from Inventory!</em></strong> ',
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_happiness += 4;
          text(' ');
          s.w_masterlove += 2;
          text(' ');
          s.cash -= 250;
          text(' ');
          s.w_wh += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 2) {
        html(
          ' You tell your wife you got other plans for tonight.  <br><br> Her <strong>Affection (-2)</strong>' +
            ' toward you has decreased! ',
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_willpower -= 1;
          text(' ');
          s.w_masterlove -= 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event1 === 7) {
      text(' ');
      if (s.w_masterlove <= 59 || s.w_scarefactor >= 2) {
        text(' ');
        if (s.say0 === undefined) {
          text(' ');
          if (s.w_pers === 1) {
            text(
              'Your timid wife suggests that the two of you could talk over things that are currently not "very good" in your relationship.',
            );
          }
          text(' ');
          if (s.w_pers === 2) {
            text(
              'Your wife suggests that the two of you could talk about things that need an improvement in your relationship.',
            );
          }
          text(' ');
          if (s.w_pers === 3) {
            text(
              'There are some things in your relationship your wife feels you need to talk about. She suggests you do it right away.',
            );
          }
          text(' ');
          if (s.w_pers === 4) {
            text('Your wife says that she wants to talk about things that could improve in your relationship.');
          }
          text(' ');
          if (s.event1done !== 1) {
            text(' ');
            s.event1done = 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say0 === 1) {
          html(
            ' You agree and spend almost two hours together with your wife, trying to get to the bottom of what disturbs her. <br>' +
              "<br> Her <strong>Affection (+3)</strong> toward you has increased! You've lost <strong>" +
              'Five Stamina points!</strong> ',
          );
          if (s.event1bdone !== 1) {
            text(' ');
            s.event1bdone = 1;
            text(' ');
            s.w_masterlove += 3;
            text(' ');
            s.w_scarefactor -= 1;
            text(' ');
            s.stampoints -= 5;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say0 === 2) {
          html(
            ' You tell your wife that she has to find her own solutions to her own problems.  <br><br>' +
              ' Her <strong>WILLPOWER (-1)</strong> and <strong>Affection (-3)</strong> toward you have decreased! ',
          );
          if (s.event1bdone !== 1) {
            text(' ');
            s.event1bdone = 1;
            text(' ');
            s.w_willpower -= 1;
            text(' ');
            s.w_masterlove -= 3;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event1 === 8) {
      text(' ');
      if (s.say0 === undefined) {
        text(' There were some beggar children at your household earlier today. ');
        if (s.w_pers === 1) {
          html(
            'You wife saw them and handed over a couple of silver coins so they could buy some food. <strong>' +
              '$4 dollars removed from Inventory!</strong>',
          );
        }
        text(' ');
        if (s.w_pers === 2 || s.w_pers === 3) {
          html(
            'Your wife invited them to your household and gave them a hearty basket of food, plus a handful of silver coins so they could buy new clothes. <strong>' +
              '4 rations and $20 removed from Inventory.</strong>',
          );
        }
        text(' ');
        if (s.w_pers === 4) {
          text(
            'Your wife grabbed their ears and pulled them out, screaming obscene words after them as they hurried down the street.',
          );
        }
        text(' ');
        if (s.event1done !== 1) {
          text(' ');
          if (s.w_pers === 1) {
            s.cash -= 4;
          }
          text(' ');
          if (s.w_pers === 2 || s.w_pers === 3) {
            s.cash -= 20;
            s.foodstuff -= 4;
          }
          text(' ');
          if (s.w_pers === 4) {
          }
          text(' ');
          s.event1done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 1) {
        text(" You endorse your wife's behavior. ");
        if (s.w_pers === 4) {
          text('Those filthy kids need to be exterminated. Or at least incarcerated.');
        }
        html('<br><br> Her <strong>Affection (+2)</strong> toward you has increased! ');
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 2) {
        text(' ');
        if (s.w_pers === 4) {
          text('You tell your wife that she must stop acting like a bitch all the time and behave like a human being.');
        } else {
          text(
            "You scold your wife, saying that giving coin to beggars is like giving bread to magpies. You'll never get rid of them.",
          );
        }
        html(
          '<br><br> Her <strong>WILLPOWER (-1)</strong> and <strong>Affection (-3)</strong>' +
            ' toward you have decreased! ',
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_willpower -= 1;
          text(' ');
          s.w_masterlove -= 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event1 === 9) {
      text(' ');
      if (s.say0 === undefined) {
        text(' ');
        if (s.w_pers === 1) {
          text(
            "Earlier today, your timid wife suggested that the two of you should treat yourselves with a visit to one of Hamilton's luxurious coffee shops.",
          );
        }
        text(' ');
        if (s.w_pers === 2 || s.w_pers === 3) {
          text(
            'A couple of hours before bedtime, your wife suggested that the two of you should head over to Hamilton Square and treat yourselves with some luxury coffee.',
          );
        }
        text(' ');
        if (s.w_pers === 4) {
          text(
            "Earlier today, your wife more or less demanded that the two of you should waste your hard-earned dollars at one of Hamilton Square's expensive coffe houses.",
          );
        }
        html(' <strong>($150).</strong> ');
        if (s.event1done !== 1) {
          text(' ');
          s.event1done = 1;
          text(' ');
          s.event1roll = random(1, 4);
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 1) {
        text(' You accept ');
        show(s.w_girlnames, '$w_girlnames');
        html(' proposal and spend <strong>$150</strong> over at ');
        if (s.event1roll === 1) {
          text("Rosemary's bean.");
        }
        text(' ');
        if (s.event1roll === 2) {
          text('Hamilton square.');
        }
        text(' ');
        if (s.event1roll === 3) {
          text("Larsen's coffee corner.");
        }
        text(' ');
        if (s.event1roll === 4) {
          text("Dominic's coffee house.");
        }
        html("<br><br> Your wife's <strong>Affection (+5)</strong> toward you has increased! ");
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_masterlove += 5;
          text(' ');
          s.cash -= 150;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 2) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.event1roll === 1) {
            text("Sorry. We can't afford it.");
          }
          text(' ');
          if (s.event1roll === 2) {
            text("I'm sorry love but I got stuff to do tonight.");
          }
          text(' ');
          if (s.event1roll === 3) {
            text("Nah, we can't go around spending money like that.");
          }
          text(' ');
          if (s.event1roll === 4) {
            text("Sorry, but that's a no. I hope you understand.");
          }
          text(' ');
        });
        html('<br><br>');
        if (s.w_traitmat >= 51 || s.w_pers === 4) {
          html(' Your wife is not pleased. Her <strong>Affection (-3)</strong> toward you has decreased! ');
        } else {
          text(' Your wife accepts your response without any negative impacts on her Affection. ');
        }
        text(' ');
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          if (s.w_traitmat >= 51 || s.w_pers === 4) {
            text(' ');
            s.w_masterlove -= 3;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event1 === 10) {
      text(' ');
      if (s.say0 === undefined) {
        text(' Earlier today, your wife wanted to');
        if (s.issids >= 2) {
          text(' take a couple of your Issids and');
        } else {
        }
        text(' head over to Amber Mall, ');
        if (s.w_pers === 1) {
          text(" hoping she'd find some items and accessories that would increase the opulence of your household.");
        } else {
          text(
            " probably mostly for her own shopping's sake – buying new underwear, makeup and other female paraphernalia.",
          );
        }
        text(' ');
        if (s.event1done !== 1) {
          text(' ');
          s.event1roll = random(1, 4);
          text(' ');
          s.event1done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 1) {
        text(' ');
        if (s.w_pers === 1) {
          html(
            '<strong>$500 dollars removed from Inventory!</strong><br><br>Your <strong>Influence (+15)</strong>' +
              ' has increased!',
          );
        } else {
          html('<strong>$1,000 dollars removed from Inventory!</strong>');
        }
        html('<br><br> Her <strong>Affection (+2)</strong> toward you has increased! ');
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          if (s.w_pers === 1) {
            s.cash -= 500;
            s.credit += 15;
          } else {
            s.cash -= 1000;
          }
          text(' ');
          s.w_masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 2) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (s.event1roll === 1) {
            text("Sorry. We can't afford it.");
          }
          text(' ');
          if (s.event1roll === 2) {
            text("I'm sorry love but that's just too much.");
          }
          text(' ');
          if (s.event1roll === 3) {
            text('Nah, I don’t want you roaming around at that place.');
          }
          text(' ');
          if (s.event1roll === 4) {
            text("Sorry, we're not buying useless junk in this household.");
          }
          text(' ');
        });
        html('<br><br>');
        if (s.w_traitmat >= 51 || s.w_pers === 4) {
          html(' Your wife is not pleased. Her <strong>Affection (-3)</strong> toward you has decreased! ');
        } else {
          text(' Your wife accepts your response without any negative impacts on her Affection. ');
        }
        text(' ');
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          if (s.w_traitmat >= 51 || s.w_pers === 4) {
            text(' ');
            s.w_masterlove -= 3;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event1 === 11) {
      text(' ');
      if (s.w_bondage <= 0) {
        text(' ');
        if (s.say0 === undefined) {
          text(
            ' Just when you were headed for bed, your wife decides to perform her duties by giving you a massage with a happy ending',
          );
          if (s.w_masterlove <= 39 || s.w_scarefactor >= 3) {
            text(' - despite her obvious resentment toward you');
          } else {
          }
          html('. <br><br> You have regained <strong>5 Stamina points!</strong> ');
          if (s.event1done !== 1) {
            text(' ');
            s.w_semenswallowed += 5;
            text(' ');
            s.hascummed = true;
            text(' ');
            s.cumbuild = 0;
            text(' ');
            s.stampoints += 5;
            text(' ');
            s.event1done = 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say0 === 1) {
          html(
            ' You thank your wife for her initiative, praising her warm mouth and gentle touch. <br><br>' +
              ' Her <strong>Affection (+2)</strong> toward you has increased! ',
          );
          if (s.event1bdone !== 1) {
            text(' ');
            s.event1bdone = 1;
            text(' ');
            s.w_masterlove += 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say0 === 2) {
          html(
            " You scold your wife for her sloppiness, telling her that she'll get punished if this continues. <br>" +
              '<br> Her <strong>WILLPOWER (-1)</strong> and <strong>Affection (-8)</strong>' +
              ' toward you have decreased! ',
          );
          if (s.event1bdone !== 1) {
            text(' ');
            s.event1bdone = 1;
            text(' ');
            s.w_willpower -= 1;
            text(' ');
            s.w_masterlove -= 8;
            text(' ');
          }
          text(' ');
        }
        text('  ');
      } else {
        text(' ');
        if (s.say0 === undefined) {
          text(' While checking in on your "confined" wife, she begs you for a glass of water.  ');
        }
        text(' ');
        if (s.say0 === 1) {
          html(
            ' You provide her with a glass of water, hoping that her night will be a little less unbearable.  <br>' +
              '<br> Her <strong>Affection (+1)</strong> toward you has increased! ',
          );
          if (s.event1bdone !== 1) {
            text(' ');
            s.event1bdone = 1;
            text(' ');
            s.w_masterlove += 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say0 === 2) {
          html(
            " You laugh at your wife, telling her that she'll have to wait for her cum shot tomorrow. <br><br>" +
              ' Her <strong>WILLPOWER (-1)</strong> and <strong>Happiness (-5)</strong> have decreased! ',
          );
          if (s.event1bdone !== 1) {
            text(' ');
            s.event1bdone = 1;
            text(' ');
            s.w_willpower -= 1;
            text(' ');
            s.w_happiness -= 5;
            text(' ');
          }
          text(' ');
        }
        text('  ');
      }
      text(' ');
    }
    text(' ');
    if (t.event1 === 999) {
      text(' ');
      if (s.say0 === undefined) {
        text(' ');
        if (s.w_pers === 1) {
          text('xx');
        }
        text(' ');
        if (s.w_pers === 2) {
          text('xx');
        }
        text(' ');
        if (s.w_pers === 3) {
          text('xx');
        }
        text(' ');
        if (s.w_pers === 4) {
          text('xx');
        }
        text(' ');
        if (s.event1done !== 1) {
          text(' ');
          if (s.w_pers === 1) {
            text('xx');
          }
          text(' ');
          if (s.w_pers === 2) {
            text('xx');
          }
          text(' ');
          if (s.w_pers === 3) {
            text('xx');
          }
          text(' ');
          if (s.w_pers === 4) {
            text('xx');
          }
          text(' ');
          s.event1done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 1) {
        text(' ');
        if (s.w_pers === 1) {
          text('xx');
        }
        text(' ');
        if (s.w_pers === 2) {
          text('xx');
        }
        text(' ');
        if (s.w_pers === 3) {
          text('xx');
        }
        text(' ');
        if (s.w_pers === 4) {
          text('xx');
        }
        html('<br><br> Her <strong>Affection (+2)</strong> toward you has increased! ');
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say0 === 2) {
        text(' ');
        if (s.w_pers === 1) {
          text('xx');
        }
        text(' ');
        if (s.w_pers === 2) {
          text('xx');
        }
        text(' ');
        if (s.w_pers === 3) {
          text('xx');
        }
        text(' ');
        if (s.w_pers === 4) {
          text('xx');
        }
        html(
          '<br><br> Her <strong>WILLPOWER (-1)</strong> and <strong>Affection (-3)</strong>' +
            ' toward you have decreased! ',
        );
        if (s.event1bdone !== 1) {
          text(' ');
          s.event1bdone = 1;
          text(' ');
          s.w_willpower -= 1;
          text(' ');
          s.w_masterlove -= 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (t.event2 >= 0 && t.callplace === 2) {
    text('  ');
    if (t.event2 === 9999) {
      t.nosay2 = true;
      el('div', { class: 'red uppernocut' }, () => {
        show(s.girlname, '$girlname');
        text(' has perished!');
      });
      html('<br>');
      if (s.say1 === undefined) {
        text(' ');
        t.nobutts = true;
        text(' ');
        t.nocont = true;
        text(' Your slave recently succumbed to her injuries and is no longer a part of your household. ');
      }
      text(' ');
      if (s.say1 === 1) {
        text(' You give ');
        show(s.girlname, '$girlname');
        text(' a proper burial at a local temple dedicated to her beliefs. ');
        if (s.traitrel <= 1) {
          text('At least you hope so, despite her atheist ways.');
        }
        text(' ');
        if (s.event1b !== true) {
          text(' ');
          include('SlaveDel');
          text(' ');
          s.event1b = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say1 === 2) {
        text(' You give the body a shallow grave somewhere in Marston Swamps. ');
        if (s.event1b !== true) {
          text(' ');
          include('SlaveDel');
          text(' ');
          s.event1b = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event2 === 0) {
      text(' ');
      t.nosay2 = true;
      text(' ');
      if (s.say1 === undefined) {
        html('<div class="red">ESCAPE!</div><br>');
        show(s.girlname, '$girlname');
        text(" tries to flee from the misery she's subjected to in your household! ");
      }
      text(' ');
      if (s.say1 === 1) {
        text(' ');
        if (s.guardpool >= 5) {
          text('You command your guards to back down, allowing ');
          show(s.girlname, '$girlname');
          text(' to escape.');
        } else {
          text('You make no attempt at stopping your runaway slave.');
        }
        html('<br><br>');
        el('center', {}, () => {
          el('strong', {}, () => {
            show(s.girlname, '$girlname');
            text(' has left your household!');
          });
        });
        s.esc1 = 2;
        if (s.event1b !== true) {
          text(' ');
          s.keepall = true;
          text(' ');
          include('SlaveDel');
          text(' ');
          delete s.keepall;
          text(' ');
          s.event1b = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say1 === 2) {
        text(' You let go. ');
      }
      text(' ');
    }
    text(' ');
    if (t.event2 === 1) {
      text(' ');
      if (s.say1 === undefined) {
        text(' ');
        show(s.girlname, '$girlname');
        html(
          ' brought in some flowers to the living room earlier this morning, blessing it with a surprising opulence. <br>' +
            '<br> Your <strong>Influence (+1)</strong> has increased! ',
        );
        if (s.event2done !== 1) {
          text(' ');
          s.event2done = 1;
          text(' ');
          s.credit += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say1 === 1) {
        text(' You give ');
        show(s.girlname, '$girlname');
        html(
          ' a friendly hug and thank her for the great initiative. <br><br> Her <strong>Happiness (+2)</strong>' +
            ', <strong>WILLPOWER (+1)</strong> and <strong>Affection (+2)</strong> toward you have increased! ',
        );
        if (s.event2bdone !== 1) {
          text(' ');
          s.event2bdone = 1;
          text(' ');
          s.happiness += 2;
          text(' ');
          s.willpower += 1;
          text(' ');
          s.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say1 === 2) {
        text(' You berate ');
        show(s.girlname, '$girlname');
        html(
          ', telling her that her task is to service you and not run around acting like a housewife. <br><br>' +
            ' Her <strong>WILLPOWER (-1)</strong> and <strong>Affection (-3)</strong> toward you have decreased! ',
        );
        if (s.event2bdone !== 1) {
          text(' ');
          s.event2bdone = 1;
          text(' ');
          s.willpower -= 1;
          text(' ');
          s.masterlove -= 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event2 === 2) {
      text(' ');
      if (s.say1 === undefined) {
        text(' You caught ');
        show(s.girlname, '$girlname');
        html(
          ' talking cheerfully with two boys about her age earlier today, while doing some chores outside your household. <br>' +
            '<br> Her <strong>Happiness (+1)</strong> has increased! ',
        );
        if (s.event2done !== 1) {
          text(' ');
          s.event2done = 1;
          text(' ');
          s.happiness += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say1 === 1) {
        text(' You tell ');
        show(s.girlname, '$girlname');
        html(
          " that it's good she's trying to get more friends around the neighborhood. <br><br> Her <strong>" +
            'Happiness (+2)</strong>, <strong>WILLPOWER (+1)</strong> and <strong>Affection (+2)</strong>' +
            ' toward you have increased! ',
        );
        if (s.event2bdone !== 1) {
          text(' ');
          s.event2bdone = 1;
          text(' ');
          s.happiness += 2;
          text(' ');
          s.willpower += 1;
          text(' ');
          s.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say1 === 2) {
        text(' You scold ');
        show(s.girlname, '$girlname');
        html(
          ", saying that she's not allowed to talk to other men unless specifically told so by her Master. <br>" +
            '<br> Her <strong>WILLPOWER (-1)</strong> and <strong>Affection (-3)</strong>' +
            ' toward you have decreased! ',
        );
        if (s.event2bdone !== 1) {
          text(' ');
          s.event2bdone = 1;
          text(' ');
          s.willpower -= 1;
          text(' ');
          s.masterlove += 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event2 === 3) {
      text(' ');
      if (s.hunger <= 9) {
        text(' ');
        if (s.say1 === undefined) {
          text(' Due to ');
          show(s.girlnames, '$girlnames');
          text(' state of starvation, she promises to behave better if you just give her something to eat! ');
          if (s.event2done !== 1) {
            text(' ');
            s.event2done = 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say1 === 1) {
          text(' You provide ');
          show(s.girlname, '$girlname');
          html(
            ' with some food, which has ended her acute hunger for now. <br><br> Her <strong>' +
              'WILLPOWER (-1)</strong> has decreased and her <strong>Affection (+2)</strong>' +
              ' toward you has increased! ',
          );
          if (s.event2bdone !== 1) {
            text(' ');
            s.event2bdone = 1;
            text(' ');
            s.willpower -= 1;
            text(' ');
            s.masterlove += 2;
            text(' ');
            s.cash -= 5;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say1 === 2) {
          text(' You remind ');
          show(s.girlname, '$girlname');
          html(
            " there's a reason for her current unfortunate state. <br><br> Her <strong>WILLPOWER (-2)</strong>" +
              ' and <strong>Affection (-3)</strong> toward you have decreased! ',
          );
          if (s.event2bdone !== 1) {
            text(' ');
            s.event2bdone = 1;
            text(' ');
            s.willpower -= 2;
            text(' ');
            s.masterlove -= 3;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      } else {
        text('  ');
        if (s.say1 === undefined) {
          text(' ');
          show(s.girlname, '$girlname');
          text(' comes to you with some interesting ideas that could improve the opulence of your household. ');
          if (s.event2done !== 1) {
            text(' ');
            s.event2done = 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say1 === 1) {
          text(' You encourage ');
          show(s.girlname, '$girlname');
          html(
            " to go through with whatever changes she's suggesting. <br><br> Your <strong>" +
              'Influence (+15)</strong> and ',
          );
          show(s.girlnames, '$girlnames');
          html(' <strong>Happiness (+2)</strong> and <strong>WILLPOWER (+1)</strong> have increased!  ');
          if (s.event2bdone !== 1) {
            text(' ');
            s.event2bdone = 1;
            text(' ');
            s.happiness += 2;
            text(' ');
            s.willpower += 1;
            text(' ');
            s.credit += 15;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say1 === 2) {
          text(' You reprimand ');
          show(s.girlname, '$girlname');
          html(
            ", telling her that initiatives are to be suggested by the household's Master only. <br><br>" +
              ' Her <strong>WILLPOWER (-1)</strong> and <strong>Affection (-3)</strong> toward you have decreased! ',
          );
          if (s.event2bdone !== 1) {
            text(' ');
            s.event2bdone = 1;
            text(' ');
            s.willpower -= 1;
            text(' ');
            s.masterlove -= 3;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event2 === 4) {
      text(' ');
      if (s.event2done !== 1) {
        text(' ');
        s.descroll4 = random(1, 4);
        text(' ');
        s.defcount += 2;
        text(' ');
        s.cash -= 40;
        text(' ');
        s.event2done = 1;
        text(' ');
      }
      text(' ');
      if (s.say1 === undefined) {
        text(' ');
        if (s.willpower <= 9) {
          text('Despite her obedience, ');
        }
        show(s.girlname, '$girlname');
        text(' decided to have a lavish picnic ');
        if (s.descroll4 === 1) {
          text('up on your roof');
        }
        text(' ');
        if (s.descroll4 === 2) {
          text('down in the basement');
        }
        text(' ');
        if (s.descroll4 === 3) {
          text('in the shed');
        }
        text(' ');
        if (s.descroll4 === 4) {
          text('in the guestroom');
        }
        html(
          ' earlier today, all by herself. <br><br> Her <strong>Defiance (+2)</strong> has increased!<br>' +
            '<strong>$40 removed from Inventory!</strong> ',
        );
      }
      text(' ');
      if (s.say1 === 1) {
        text(' You tell ');
        show(s.girlname, '$girlname');
        html(
          " that you hope she enjoyed her treat – and that she's definitely worth it. <br><br> Her <strong>" +
            'Happiness (+2)</strong>, <strong>WILLPOWER (+1)</strong> and <strong>Affection (+2)</strong>' +
            ' toward you have increased! ',
        );
        if (s.event2bdone !== 1) {
          text(' ');
          s.event2bdone = 1;
          text(' ');
          s.happiness += 2;
          text(' ');
          s.willpower += 1;
          text(' ');
          s.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say1 === 2) {
        text(' You reprimand ');
        show(s.girlname, '$girlname');
        html(
          ', telling her that a serious punishment can be expected for her initiative. <br><br> Her <strong>' +
            'WILLPOWER (-1)</strong> and <strong>Affection (-4)</strong> toward you have decreased! ',
        );
        if (s.event2bdone !== 1) {
          text(' ');
          s.event2bdone = 1;
          text(' ');
          s.willpower -= 1;
          text(' ');
          s.masterlove -= 4;
          text(' ');
          s.defcount -= 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event2 === 5) {
      text(' ');
      if (s.say1 === undefined) {
        text(' ');
        show(s.girlname, '$girlname');
        text('  ');
        if (s.av_pers === 1) {
          html(
            'has forged some new ideas about her domestic efforts in your household!<br><br> Her <strong>' +
              'Domestic skill (+1)</strong> has increased! ',
          );
        }
        text(' ');
        if (s.av_pers === 2) {
          html(
            "has taken the domestic part of her duties to her heart, which has slightly increased the woman's diligence. <br>" +
              '<br> Her <strong>Domestic skill (+1)</strong> has increased! ',
          );
        }
        text(' ');
        if (s.av_pers === 3) {
          text('has taken her physical training to a completely new level these past days! ');
          if (s.scarefactor >= 2) {
            text('Her Anger toward you has probably helped.');
          }
          html('<br><br>');
          if (s.av_str <= 69) {
            html("The girl's <strong>Strength (+1)</strong> has increased!");
          } else {
            html("the girl's <strong>Dexterity (+1)</strong> has increased!");
          }
          text(' ');
        }
        text(' ');
        if (s.av_pers === 4) {
          html(
            'has been exceptionally malevolent towards her surroundings these past days. This has increased her <strong>' +
              'WILLPOWER (+1)</strong>',
          );
          if (s.avatars >= 2) {
            text(' but also negatively affected ');
            show(s.avIn_girlnames, '$avIn_girlnames');
            html(' <strong>Happiness (-3)</strong>');
          }
          text('.');
        }
        text(' ');
        if (s.event2done !== 1) {
          text(' ');
          s.event2done = 1;
          text(' ');
          if (s.av_pers === 1 || s.av_pers === 2) {
            s.av_domestic += 1;
          }
          text(' ');
          if (s.av_pers === 3) {
            if (s.av_str <= 69) {
              s.av_str += 1;
            } else {
              s.av_dex += 1;
            }
          }
          text(' ');
          if (s.av_pers === 4) {
            s.willpower += 1;
            if (s.avatars >= 2) {
              s.avIn_happiness -= 3;
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say1 === 1) {
        text(' You endorse ');
        show(s.girlnames, '$girlnames');
        text(" initiative, telling her that you appreciate that she's growing her interests");
        if (s.av_pers === 4) {
          text(' - even if it means others will suffer');
        }
        html(
          '. <br><br> Her <strong>Happiness (+2)</strong>, <strong>WILLPOWER (+1)</strong> and <strong>' +
            'Affection (+2)</strong> toward you have increased! ',
        );
        if (s.event2bdone !== 1) {
          text(' ');
          s.event2bdone = 1;
          text(' ');
          s.happiness += 2;
          text(' ');
          s.willpower += 1;
          text(' ');
          s.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say1 === 2) {
        text(' ');
        if (s.av_pers === 4) {
          text('You reprimand ');
          show(s.girlname, '$girlname');
          html(
            ' for her insolent behavior, telling her that unkindness is not tolerated in your household. <br><br>' +
              'Her <strong>Malevolent Trait (-1)</strong> has decreased!',
          );
        } else {
          text('You reprimand ');
          show(s.girlname, '$girlname');
          html(
            " for taking her own initiatives. A slave's training should only be done together with her Master. <br>" +
              '<br> Her <strong>WILLPOWER (-3)</strong> and <strong>Affection (-10)</strong>' +
              ' toward you have decreased!',
          );
        }
        text(' ');
        if (s.event2bdone !== 1) {
          text(' ');
          s.event2bdone = 1;
          text(' ');
          if (s.av_pers === 4) {
            text(' ');
            s.traitpure += 1;
            text(' ');
          } else {
            text(' ');
            s.willpower -= 3;
            text(' ');
            s.masterlove -= 10;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event2 === 6) {
      text(' ');
      t.nosay2 = true;
      text(' ');
      if (s.avatars >= 2 && s.avIn_bondage === 0 && s.avIn_avatarunc !== true && s.avIn_pers !== 4) {
        text(' ');
        if (s.event2done !== 1) {
          text(' ');
          s.event2done = 1;
          text(' ');
          s.happiness += 3;
          text(' ');
          s.stress -= 3;
          text(' ');
          s.scarefactor -= 2;
          text(' ');
          s.avIn_happiness += 3;
          text(' ');
          s.avIn_stress -= 3;
          text(' ');
          s.avIn_scarefactor -= 2;
          text(' ');
          s.descroll = random(1, 5);
          text(' ');
        }
        text(' ');
        if (s.say1 === undefined) {
          text(' ');
          if (s.descroll === 1) {
            text('You later heard that ');
            show(s.girlname, '$girlname');
            text(' and ');
            show(s.avIn_girlname, '$avIn_girlname');
            text(
              ' spent some quality time together in one of the sheds, laughing, talking and discussing important "woman-matters". ',
            );
          }
          text(' ');
          if (s.descroll === 2) {
            show(s.girlname, '$girlname');
            text(' and ');
            show(s.avIn_girlname, '$avIn_girlname');
            text(
              ' had a good time together today  –spending at least one hour talking and laughing about unimportant matters.',
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text('Completely out of your control, ');
            show(s.girlname, '$girlname');
            text(' and ');
            show(s.avIn_girlname, '$avIn_girlname');
            text(
              ' spent some quality time together earlier today, talking, laughing and discussing various feminine matters.',
            );
          }
          text(' ');
          if (s.descroll === 4) {
            text('Earlier today, without you knowing, ');
            show(s.girlname, '$girlname');
            text(' and ');
            show(s.avIn_girlname, '$avIn_girlname');
            text(' spent some quality time together, talking about various innocent subjects. ');
          }
          text(' ');
          if (s.descroll === 5) {
            if (s.likesadist >= 60 && s.avIn_likesadist >= 60) {
              text(' Without you knowing, ');
              show(s.girlname, '$girlname');
              text(' and ');
              show(s.avIn_girlname, '$avIn_girlname');
              text(', both highly corrupted, tried some lesbian "positions" in one of the sheds earlier today.');
            } else {
              show(s.girlname, '$girlname');
              text(' and ');
              show(s.avIn_girlname, '$avIn_girlname');
              html(' spent some quality time together earlier today.<br>');
            }
          }
          html(
            '<br> Their <strong>Happiness (+3)</strong>, <strong>Stress (-3)</strong> and <strong>' +
              'Anger (-2)</strong> have been modified! ',
          );
        }
        text(' ');
      } else {
        text('  ');
        if (s.say1 === undefined) {
          text(' ');
          if (s.av_pers === 1) {
            text("Even if she's timid and submissive, ");
            show(s.girlnames, '$girlnames');
            text(' beauty and presence is enough to make other Redhavenites envious.');
          }
          text(' ');
          if (s.av_pers === 2) {
            if (s.girlid === 1) {
              text(
                'Even if she technically didn’t put in any effort, just having a young, blonde Scandi girl walking around in your household is enough to make other Redhavenites envious.',
              );
            } else {
              text('Sometimes the mere presence of a slave is enough to make other Redhavenites envious.');
            }
          }
          text(' ');
          if (s.av_pers === 3) {
            show(s.girlname, '$girlname');
            text(' is a strong-willed and respectable woman – which is enough to make other Redhavenites envious.');
          }
          text(' ');
          if (s.av_pers === 4) {
            text('Even if ');
            show(s.girlname, '$girlname');
            text(' can be a bitch sometimes, her mere presence is sometimes enough to make your neighbors envious. ');
          }
          html('<br><br> Your <strong>Influence (+10)</strong> has increased! ');
          if (s.event2done !== 1) {
            text(' ');
            s.event2done = 1;
            text(' ');
            s.credit += 10;
            text(' ');
          }
          text(' ');
        }
        text('  ');
      }
      text('  ');
    }
    text(' ');
    if (t.event2 >= 7 && t.event2 <= 9) {
      text(' ');
      if (s.hunger <= 9) {
        text(' ');
        if (s.say1 === undefined) {
          text(' ');
          show(s.girlname, '$girlname');
          text(" is starving! She's begging you to feed her! ");
          if (s.event2done !== 1) {
            text(' ');
            s.event2done = 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say1 === 1) {
          text(' You provide ');
          show(s.girlname, '$girlname');
          html(
            ' with something nice to eat. <br><br> Her <strong>WILLPOWER (-1)</strong>' +
              ' has decreased and her <strong>Affection (+2)</strong> toward you has increased! ',
          );
          if (s.event2bdone !== 1) {
            text(' ');
            s.event2bdone = 1;
            text(' ');
            s.willpower -= 1;
            text(' ');
            s.masterlove += 2;
            text(' ');
            s.hunger = 40;
            text(' ');
            s.cash -= 5;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say1 === 2) {
          text(' You remind ');
          show(s.girlname, '$girlname');
          html(
            " there's a reason for her current unfortunate state. <br><br> Her <strong>WILLPOWER (-2)</strong>" +
              ' and <strong>Affection (-3)</strong> toward you have decreased! ',
          );
          if (s.event2bdone !== 1) {
            text(' ');
            s.event2bdone = 1;
            text(' ');
            s.willpower -= 2;
            text(' ');
            s.masterlove -= 3;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      } else {
        text('  ');
        if (s.say1 === undefined) {
          text(' Earlier today, ');
          show(s.girlname, '$girlname');
          text(' spent a noticeable amount of time out in the shed, neglecting her normal chores. ');
          if (s.event2done !== 1) {
            text(' ');
            s.event2done = 1;
            text(' ');
            s.event2roll = random(1, 6);
            text(' ');
            if (s.event2roll === 1) {
              text(' ');
              s.av_int += 1;
              text(' ');
            }
            text(' ');
            if (s.event2roll === 2) {
              s.kind += 2;
              text(' ');
            }
            text(' ');
            if (s.event2roll === 3) {
              s.av_aca += 1;
              text(' ');
            }
            text(' ');
            if (s.event2roll === 4) {
              s.av_acro += 1;
              text(' ');
            }
            text(' ');
            if (s.event2roll === 5) {
              text(' ');
              s.av_dancing += 1;
              text(' ');
            }
            text(' ');
            if (s.event2roll === 6) {
              s.cash -= 5;
              s.defcount += 1;
              text(' ');
              if (s.av_dex >= 50) {
                s.av_dex -= 1;
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say1 === 1) {
          text(' You encourage ');
          show(s.girlname, '$girlname');
          text(" to nourish her interests and you uncover that she's ");
          if (s.event2roll === 1) {
            html('been busy doing mathematics from an old pre-Severance book <strong>INTELLIGENCE (+1)</strong>.');
          }
          text(' ');
          if (s.event2roll === 2) {
            html('been feeding a stray puppy these past days, which has boosted her <strong>Kindness (+2)</strong>. ');
          }
          text(' ');
          if (s.event2roll === 3) {
            html(
              'been busy reading through an old history book, which has increased her <strong>' +
                'Academics (+1)</strong>.',
            );
          }
          text(' ');
          if (s.event2roll === 4) {
            html('been practicing her plasticity, which has increased her <strong>Acrobatics (+1)</strong>.');
          }
          text(' ');
          if (s.event2roll === 5) {
            html(
              'been practicing her <strong>Dancing (+1)</strong>' +
                ' moves which has improved her skills in that department.',
            );
          }
          text(' ');
          if (s.event2roll === 6) {
            html(
              'just been slacking and eating unhealthy treats <strong>(-$5)</strong>. Her <strong>' +
                'Defiance (+1)</strong> has increased',
            );
            if (s.av_dex >= 50) {
              html('and her <strong>DEX (-1)</strong> has decreased');
            }
            text('!');
          }
          text(' ');
        }
        text(' ');
        if (s.say1 === 2) {
          text(' You reprimand ');
          show(s.girlname, '$girlname');
          html(
            ", telling that her place is in your household – standing ready for her Master's orders. <br><br>" +
              ' Her <strong>WILLPOWER (-2)</strong> and <strong>Affection (-3)</strong> toward you have decreased! ',
          );
          if (s.event2bdone !== 1) {
            text(' ');
            s.event2bdone = 1;
            text(' ');
            s.willpower -= 2;
            text(' ');
            s.masterlove -= 3;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event2 === 10) {
      text('  ');
      if (
        s.avatars >= 2 &&
        s.avIn_bondage <= 0 &&
        s.avIn_busy === 0 &&
        s.avIn_avatarunc !== true &&
        s.masterlove >= 40 &&
        s.scarefactor <= 0 &&
        s.traitpure >= 40
      ) {
        text(' ');
        t.nosay2 = true;
        text(' ');
        t.noevent3 = true;
        text(' ');
        if (s.say1 === undefined) {
          text(' Earlier today, ');
          show(s.girlname, '$girlname');
          text(' wanted to take ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            ' out for a coffee in the quaint neighborhoods of Hamilton Square. <br><br>' +
              ' This venture could cost you anywhere between <strong>$50-$95.</strong> ',
          );
          if (s.event2done !== 1) {
            text(' ');
            s.event2done = 1;
            text(' ');
            s.event2roll = random(1, 4);
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say1 === 1) {
          text(' ');
          if (s.event2roll === 1) {
            text(
              "The two girls spent a couple of hours at Rosemary's Bean, talking cheerfully together about unimportant matters.",
            );
          }
          text(' ');
          if (s.event2roll === 2) {
            text(
              "The two girls spent a good hour over at Rosemary's Bean, where they talked about philosophical and anecdotal stuff. ",
            );
          }
          text(' ');
          if (s.event2roll === 3) {
            text(
              "Both girls had a wonderful time over at Fredric's corner, where they talked and ordered extra pastries.",
            );
          }
          text(' ');
          if (s.event2roll === 4) {
            if (
              s.willpower >= 50 &&
              s.traitrel !== s.avIn_traitrel &&
              s.avIn_willpower <= 5 &&
              s.av_int >= 50 &&
              s.avIn_int <= 40
            ) {
              text('After a series of religious discussions, and many cups of coffee, ');
              show(s.girlname, '$girlname');
              html(' successfully <strong>converted</strong> ');
              show(s.avIn_girlname, '$avIn_girlname');
              text(' to her faith!');
              t.nohap = true;
              s.avIn_traitrel = s.traitrel;
            } else {
              text(
                'Both girls had a wonderful time over at The Troubled Bean, where they ordered extra pastries and hazelnut café lattes.',
              );
            }
          }
          text(' ');
          el('strong', {}, () => {
            text(' ');
            if (s.event2roll === 1) {
              text(' (-$50). ');
            }
            text(' ');
            if (s.event2roll === 2) {
              text('(-$60). ');
            }
            text(' ');
            if (s.event2roll === 3) {
              text('(-$75). ');
            }
            text(' ');
            if (s.event2roll === 4) {
              text('(-$95). ');
            }
            text(' ');
          });
          text(' ');
          if (t.nohap !== true) {
            html('<br><br> Their <strong>Happiness (+4)</strong> has increased! ');
          }
          text(' ');
          if (s.event2bdone !== 1) {
            text(' ');
            s.event2bdone = 1;
            text(' ');
            s.happiness += 4;
            text(' ');
            s.avIn_happiness += 4;
            text(' ');
            if (s.event2roll === 1) {
              text(' ');
              s.cash -= 50;
              text(' ');
            }
            text(' ');
            if (s.event2roll === 2) {
              s.cash -= 60;
              text('  ');
            }
            text(' ');
            if (s.event2roll === 3) {
              s.cash -= 75;
              text('  ');
            }
            text(' ');
            if (s.event2roll === 4) {
              s.cash -= 95;
              text('  ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say1 === 2) {
          html(' <strong>You:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (s.event2roll === 1) {
              text('Sorry, there will be no ventures on my watch.');
            }
            text(' ');
            if (s.event2roll === 2) {
              text('I cannot afford such lavish ventures. Sorry.');
            }
            text(' ');
            if (s.event2roll === 3) {
              text("That's not gonna happen. Sorry, ");
              show(s.girlname, '$girlname');
              text('.');
            }
            text(' ');
            if (s.event2roll === 4) {
              text("I'm afraid I can't afford it. Sorry. ");
            }
            text(' ');
          });
          html('<br><br>');
          show(s.girlname, '$girlname');
          text(' accepts your decision without any negative impact on her Affection. ');
          if (s.event2bdone !== 1) {
            text(' ');
            s.event2bdone = 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      } else {
        text('  ');
        if (s.say1 === undefined) {
          text(' ');
          if (s.event2done !== 1) {
            text(' ');
            s.event2done = 1;
            text(' ');
            s.event2roll = random(1, 4);
            text(' ');
            s.health -= 9;
            text(' ');
          }
          text(' ');
          t.nosay2 = true;
          text(' ');
          show(s.girlname, '$girlname');
          text('  ');
          if (s.event2roll === 1) {
            text(
              'stumbled and fell on the courtyard earlier today, injuring her ankle. Those ancient cobblestones really need to be replaced.',
            );
          }
          text(' ');
          if (s.event2roll === 2) {
            text('cut herself in the kitchen earlier today, injuring her hand.');
          }
          text(' ');
          if (s.event2roll === 3) {
            text(
              'hurt herself when she was doing some electrical repair in your household earlier today, injuring her fingertips.',
            );
          }
          text(' ');
          if (s.event2roll === 4) {
            text("cut herself out in the shed earlier today. It's a minor wound that'll eventually heal by itself.");
          }
          html('<br><br> Her <strong>Health (-4)</strong> has decreased! ');
        }
        text('  ');
      }
      text('  ');
    }
    text(' ');
    if (t.event2 === 11) {
      text(' ');
      t.nosay2 = true;
      text(' ');
      if (s.event2done !== 1) {
        text(' ');
        s.event2done = 1;
        text(' ');
        s.health -= 10;
        text(' ');
        s.tempstamina -= 18;
        text(' ');
        s.event2roll = random(1, 5);
        text(' ');
      }
      text(" There's something wrong with ");
      show(s.girlname, '$girlname');
      text(". She's been afflicted by a disease - probably  ");
      if (s.event2roll === 1) {
        text('one of the old flu strains from Earth.');
      }
      text(' ');
      if (s.event2roll === 2) {
        text('Prometheus fever.');
      }
      text(' ');
      if (s.event2roll === 3) {
        text("Ashen's Widow, a common jungle fever.");
      }
      text(' ');
      if (s.event2roll === 4) {
        text('"The White\'s", a bacterial infection.');
      }
      text(' ');
      if (s.event2roll === 5) {
        text(' the common Raanic flu.');
      }
      html(
        '<br><br> Her <strong>Health (-5)</strong> and <strong>Stamina points (-10)</strong>' + ' have decreased!  ',
      );
    }
    text(' ');
    if (t.event2 === 12) {
      text(' ');
      t.nosay2 = true;
      text(' ');
      if (s.event2done !== 1) {
        text(' ');
        s.event2done = 1;
        text(' ');
        s.event2roll = random(1, 5);
        text(' ');
        if (s.event2roll === 1) {
          s.willpower += 1;
        }
        text(' ');
        if (s.event2roll === 2) {
          s.willpower -= 1;
        }
        text(' ');
        if (s.event2roll === 3) {
          s.happiness += 5;
        }
        text(' ');
        if (s.event2roll === 4) {
          s.av_aca += 1;
        }
        text(' ');
        if (s.event2roll === 5) {
          s.slav[1] += 1;
        }
        text(' ');
      }
      text(' ');
      show(s.girlname, '$girlname');
      text(' ');
      if (s.event2roll === 1) {
        html(
          "has recently contemplated about her life and current situation, which has increased the girl's <strong>" +
            'WILLPOWER (+1)</strong> by a small degree.',
        );
      }
      text(' ');
      if (s.event2roll === 2) {
        html(
          'has recently had an existential crisis, which has decreased her <strong>WILLPOWER (-1)</strong>' +
            ' by a small degree.',
        );
      }
      text(' ');
      if (s.event2roll === 3) {
        html(
          'has recently managed to put a lot of her past behind her, which has increased her <strong>' +
            'Happiness (+5)</strong> and general well-being.',
        );
      }
      text(' ');
      if (s.event2roll === 4) {
        html(
          'has focused a lot on political events lately, which has increased her <strong>' +
            'Academic skill (+1)</strong> by a small amount.',
        );
      }
      text(' ');
      if (s.event2roll === 5) {
        html(
          'has recently experienced feminine beauty in ways that are strong enough to increase her <strong>' +
            'Lesbian Devotion (+1)</strong> by a small amount.',
        );
      }
      text('  ');
    }
    text(' ');
    if (t.event2 === 999) {
      text('  ');
      if (s.say1 === undefined) {
        text(' ');
        show(s.girlname, '$girlname');
        text('  ');
        if (s.av_pers === 1) {
          text('xx');
        }
        text(' ');
        if (s.av_pers === 2) {
          text('xx');
        }
        text(' ');
        if (s.av_pers === 3) {
          text('xx');
        }
        text(' ');
        if (s.av_pers === 4) {
          text('xx');
        }
        html('<br><br> Your <strong>Influence (+1)</strong> has increased! ');
        if (s.event2done !== 1) {
          text(' ');
          s.event2done = 1;
          text(' ');
          if (s.av_pers === 1) {
            text('xx');
          }
          text(' ');
          if (s.av_pers === 2) {
            text('xx');
          }
          text(' ');
          if (s.av_pers === 3) {
            text('xx');
          }
          text(' ');
          if (s.av_pers === 4) {
            text('xx');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say1 === 1) {
        text(' Endorse ');
        if (s.av_pers === 1) {
          text('xx');
        }
        text(' ');
        if (s.av_pers === 2) {
          text('xx');
        }
        text(' ');
        if (s.av_pers === 3) {
          text('xx');
        }
        text(' ');
        if (s.av_pers === 4) {
          text('xx');
        }
        html(
          '<br><br> Her <strong>Happiness (+2)</strong>, <strong>WILLPOWER (+1)</strong> and <strong>' +
            'Affection (+2)</strong> toward you have increased! ',
        );
        if (s.event2bdone !== 1) {
          text(' ');
          s.event2bdone = 1;
          text(' ');
          s.happiness += 2;
          text(' ');
          s.willpower += 1;
          text(' ');
          s.masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say1 === 2) {
        text(' Reprimand ');
        if (s.av_pers === 1) {
          text('xx');
        }
        text(' ');
        if (s.av_pers === 2) {
          text('xx');
        }
        text(' ');
        if (s.av_pers === 3) {
          text('xx');
        }
        text(' ');
        if (s.av_pers === 4) {
          text('xx');
        }
        html(
          '<br><br> Her <strong>WILLPOWER (-1)</strong> and <strong>Affection (-3)</strong>' +
            ' toward you have decreased! ',
        );
        if (s.event2bdone !== 1) {
          text(' ');
          s.event2bdone = 1;
          text(' ');
          s.willpower -= 1;
          text(' ');
          s.masterlove += 3;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (t.event3 >= 0 && t.callplace === 3) {
    text('  ');
    if (t.event3 === 9999) {
      text(' ');
      t.nosay3 = true;
      text(' ');
      if (s.say2 === undefined) {
        t.nobutts = true;
        t.nocont = true;
        el('div', { class: 'red uppernocut' }, () => {
          show(s.avIn_girlname, '$avIn_girlname');
          text(' has perished!');
        });
        html('<br> Your slave recently succumbed to her injuries and is no longer a part of your household. ');
      }
      text(' ');
      if (s.say2 === 1) {
        text(' You give ');
        show(s.avIn_girlname, '$avIn_girlname');
        text(' a proper burial at a local temple dedicated to her beliefs. ');
        if (s.avIn_traitrel <= 1) {
          text('At least you hope so, despite her atheist ways. ');
        }
        text(' ');
        if (s.event2b !== true) {
          text(' ');
          s.slavedelcom = 2;
          text(' ');
          include('SlaveDelAll');
          text(' ');
          s.event2b = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say2 === 2) {
        text(' You give the body a shallow grave somewhere in Marston Swamps. ');
        if (s.event2b !== true) {
          text(' ');
          s.slavedelcom = 2;
          text(' ');
          include('SlaveDelAll');
          text(' ');
          s.event2b = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event3 === 0) {
      text(' ');
      t.nosay3 = true;
      text(' ');
      if (s.say2 === undefined) {
        html('<div class="red">ESCAPE!</div><br>');
        show(s.avIn_girlname, '$avIn_girlname');
        text(' tries to flee from your household! ');
      }
      text(' ');
      if (s.say2 === 1) {
        text(' ');
        if (s.guardpool >= 5) {
          text('You command your guards to back down, allowing ');
          show(s.avIn_girlname, '$avIn_girlname');
          text(' to escape.');
        } else {
          text('You make no attempt at stopping your runaway slave.');
        }
        html('<br><br>');
        el('center', {}, () => {
          el('strong', {}, () => {
            show(s.avIn_girlname, '$avIn_girlname');
            text(' has left your household!');
          });
        });
        s.esc2 = 2;
        if (s.event2b !== true) {
          text(' ');
          s.keepall = true;
          text(' ');
          s.slavedelcom = 2;
          text(' ');
          include('SlaveDelAll');
          text(' ');
          delete s.keepall;
          text(' ');
          s.event2b = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event3 === 1) {
      text(' ');
      if (s.avIn_traitmal >= 70) {
        text(' ');
        if (s.say2 === undefined) {
          text(' ');
          show(s.avIn_girlname, '$avIn_girlname');
          text(' has been troubling ');
          show(s.girlname, '$girlname');
          html(
            ' all day, almost bringing the poor girl to tears. <br><br><strong>Malevolent Trait event!</strong>' +
              '<br>',
          );
          show(s.girlnames, '$girlnames');
          html(' <strong>Happiness (-3)</strong> has decreased! ');
          if (s.event3done !== 1) {
            text(' ');
            s.event3done = 1;
            text(' ');
            s.happiness -= 3;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say2 === 1) {
          text(' You encourage ');
          show(s.avIn_girlname, '$avIn_girlname');
          text(' to continue bullying ');
          show(s.girlname, '$girlname');
          html('. <br><br>');
          show(s.girlnames, '$girlnames');
          html(' <strong>Happiness (-6)</strong> has decreased!<br>');
          show(s.avIn_girlnames, '$avIn_girlnames');
          html(' <strong>Affection (+3)</strong> toward you has increased! ');
          if (s.event3bdone !== 1) {
            text(' ');
            s.event3bdone = 1;
            text(' ');
            s.happiness -= 6;
            text(' ');
            s.avIn_traitmal += 1;
            text(' ');
            s.avIn_masterlove += 3;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say2 === 2) {
          text(' You reprimand ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(' and punish her for her wrongful acts.<br><br>');
          show(s.avIn_girlnames, '$avIn_girlnames');
          html(' <strong>Affection (-2)</strong> and <strong>Malevolent Trait (-2)</strong> have decreased! ');
          show(s.girlnames, '$girlnames');
          html(' <strong>Affection (+2)</strong> toward you has increased! ');
          if (s.event3bdone !== 1) {
            text(' ');
            s.event3bdone = 1;
            text(' ');
            s.avIn_masterlove -= 2;
            text(' ');
            s.avIn_traitmal -= 2;
            text(' ');
            s.masterlove += 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (s.say2 === undefined) {
          text(' Earlier today, you caught ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            " giving away some of your household's hard-earned gold to a group of starving urchins. <br><br>" +
              '<strong>40 dollars removed from Inventory!</strong> ',
          );
          if (s.event3done !== 1) {
            text(' ');
            s.cash -= 40;
            text(' ');
            s.event3done = 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say2 === 1) {
          text(' You praise ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            ' for her generosity.  <br><br> Her <strong>Kindness (+1)</strong> and <strong>' +
              'Happiness (+1)</strong> have increased! ',
          );
          if (s.event3bdone !== 1) {
            text(' ');
            s.event3bdone = 1;
            text(' ');
            s.avIn_kind += 1;
            text(' ');
            s.avIn_happiness += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say2 === 2) {
          text(' You scold ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            ", telling her that she'll face consequences for what she's done. <br><br> Her <strong>" +
              'Defiance (+5)</strong> has increased and her <strong>Affection (-3)</strong>' +
              ' toward you has decreased! ',
          );
          if (s.event3bdone !== 1) {
            text(' ');
            s.event3bdone = 1;
            text(' ');
            s.avIn_defcount += 5;
            text(' ');
            s.avIn_masterlove -= 3;
            text(' ');
            s.avIn_scarefactor += 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event3 === 4) {
      text(' ');
      if (s.avIn_hunger <= 9) {
        text(' ');
        if (s.say2 === undefined) {
          text(' ');
          show(s.avIn_girlname, '$avIn_girlname');
          text(' is starving and comes begging to you for some food! ');
          if (s.event3done !== 1) {
            text(' ');
            s.event3done = 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say2 === 1) {
          text(' You provide ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            ' with something to eat, which has ended her acute hunger for now. <br><br> Her <strong>' +
              'WILLPOWER (-1)</strong> has decreased and her <strong>Affection (+2)</strong>' +
              ' toward you has increased! ',
          );
          if (s.event3bdone !== 1) {
            text(' ');
            s.event3bdone = 1;
            text(' ');
            s.avIn_willpower -= 1;
            text(' ');
            s.avIn_masterlove += 2;
            text(' ');
            s.cash -= 5;
            text(' ');
            s.avIn_hunger = 40;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say2 === 2) {
          text(' You remind ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            " there's a reason for her current unfortunate state. <br><br> Her <strong>WILLPOWER (-2)</strong>" +
              ' and <strong>Affection (-3)</strong> toward you have decreased! ',
          );
          if (s.event3bdone !== 1) {
            text(' ');
            s.event3bdone = 1;
            text(' ');
            s.avIn_willpower -= 2;
            text(' ');
            s.avIn_masterlove -= 3;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      } else {
        text('  ');
        if (s.say2 === undefined) {
          text(' ');
          show(s.avIn_girlname, '$avIn_girlname');
          text(' has spent an awful amount of time out in the shed today, neglecting some of her normal chores. ');
          if (s.event3done !== 1) {
            text(' ');
            s.event3done = 1;
            text(' ');
            s.event3roll = random(1, 7);
            text(' ');
            if (s.event3roll === 1) {
              text(' ');
              s.avIn_int += 1;
              text(' ');
            }
            text(' ');
            if (s.event3roll === 2) {
              s.avIn_kind += 2;
              text(' ');
            }
            text(' ');
            if (s.event3roll === 3) {
              s.avIn_likesadist += 2;
              text(' ');
            }
            text(' ');
            if (s.event3roll === 4) {
              s.avIn_per += 1;
              text(' ');
            }
            text(' ');
            if (s.event3roll === 5) {
              text(' ');
              s.avIn_tech += 1;
              text(' ');
            }
            text(' ');
            if (s.event3roll === 6) {
              text(' ');
              s.cash -= 100;
              text(' ');
              s.avIn_traitmat += 1;
              text(' ');
            }
            text(' ');
            if (s.event3roll === 7) {
              text(' ');
              if (s.is_17[1] >= 1) {
                s.avIn_masterlove -= 5;
                s.avIn_willpower += 1;
              } else {
                s.avIn_discipline -= 1;
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say2 === 1) {
          text(' You encourage ');
          show(s.avIn_girlname, '$avIn_girlname');
          text(" to nourish her own projects and you uncover that she's ");
          if (s.event3roll === 1) {
            html('been busy writing down her life story, which has boosted her <strong>INTELLIGENCE (+1)</strong>.');
          }
          text(' ');
          if (s.event3roll === 2) {
            html(
              'been taking care of an injured bird for the past couple of days, which has boosted her <strong>' +
                'Kindness (+2)</strong>.',
            );
          }
          text(' ');
          if (s.event3roll === 3) {
            html(
              'been busy reading through some old pornographic books belonging to your brother, which has increased her <strong>' +
                'Corruption (+2)</strong>.',
            );
          }
          text(' ');
          if (s.event3roll === 4) {
            html('been practicing her singing, which has increased her <strong>Performance skill (+1)</strong>.');
          }
          text(' ');
          if (s.event3roll === 5) {
            html(
              'been studying an old book from your brother\'s "forbidden" library. This has increased her <strong>' +
                'Science skill (+1)</strong>.',
            );
          }
          text(' ');
          if (s.event3roll === 6) {
            html(
              'used valuable equipment to create questionable art. <strong>Cash (-$100)</strong>' +
                ' has been removed from your Inventory! ',
            );
            show(s.avIn_girlnames, '$avIn_girlnames');
            html(' <strong>Materialistic Trait (+1)</strong> has increased!');
          }
          text(' ');
          if (s.event3roll === 7) {
            if (s.is_17[1] >= 1) {
              html(
                'been courted by Felix, one of your hired guards! Her <strong>WILLPOWER (+1)</strong> and <strong>' +
                  'Affection (-5)</strong> toward you have changed.',
              );
            } else {
              html('been slacking and taking long naps. Her <strong>Discipline (-1)</strong> has decreased.');
            }
            text(' ');
          }
          text(' ');
          if (s.event3bdone !== 1) {
            text(' ');
            s.event3bdone = 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.say2 === 2) {
          text(' You reprimand ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            ", telling her that her place is in your household – always being attentive and ready for her Master's orders. <br>" +
              '<br> Her <strong>WILLPOWER (-2)</strong> and <strong>Affection (-3)</strong>' +
              ' toward you have decreased! ',
          );
          if (s.event3bdone !== 1) {
            text(' ');
            s.event3bdone = 1;
            text(' ');
            s.avIn_willpower -= 2;
            text(' ');
            s.avIn_masterlove -= 3;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event3 === 5) {
      text(' ');
      t.nosay3 = true;
      text(' ');
      if (s.say2 === undefined) {
        text(' ');
        show(s.avIn_girlname, '$avIn_girlname');
        text(" had a run-in with one of Redhaven's more prominent citizens earlier today. ");
        if (s.avIn_pers === 1) {
          html(
            'Her submissiveness and neatness was impressive, which has increased your <strong>' +
              'Influence (+5)</strong> with a small amount.',
          );
        }
        text(' ');
        if (s.avIn_pers === 2) {
          if (s.avIn_beauty >= 50) {
            html(
              'Her looks and good features did impress the Redhavenite, which has increased your <strong>' +
                'Influence (+5)</strong>.',
            );
          } else {
            text('The event didn’t leave any impressions, however, as ');
            show(s.avIn_girlname, '$avIn_girlname');
            text(' is a rather plain woman.');
          }
        }
        text(' ');
        if (s.avIn_pers === 3) {
          text('Her strong personality ensured the lord that House ');
          show(s.pcLastName, '$pcLastName');
          html(' holds potent female slaves, which has boosted your <strong>Influence (+10)</strong>,');
        }
        text(' ');
        if (s.avIn_pers === 4) {
          text('Her cocky attitude and malevolent features did very little to impress the lord, however.');
        }
        text(' ');
        if (s.event3done !== 1) {
          text(' ');
          if (s.avIn_pers === 1) {
            s.credit += 5;
          }
          text(' ');
          if (s.avIn_pers === 2) {
            if (s.avIn_beauty >= 50) {
              s.credit += 5;
            } else {
            }
          }
          text(' ');
          if (s.avIn_pers === 3) {
            s.credit += 10;
          }
          text(' ');
          s.event3done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.event3 === 6) {
      text(' ');
      if (s.say2 === undefined) {
        text(' ');
        show(s.avIn_girlname, '$avIn_girlname');
        text(
          ' disappeared for a long time today, either taking a walk, hiding in your basement or occupying a shed somewhere.  ',
        );
        if (s.avIn_willpower >= 15 && s.avIn_willpower <= 39) {
          html("<br><br>The girl's act of contemplation has increased her <strong>WILLPOWER (+1)</strong>!");
          t.raise = true;
        }
        text(' ');
        if (s.event3done !== 1) {
          text(' ');
          if (t.raise === true) {
            s.avIn_willpower += 1;
          }
          text(' ');
          s.event3done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say2 === 1) {
        text(' You endorse ');
        show(s.avIn_girlnames, '$avIn_girlnames');
        html(
          " initiative, saying that it's perfectly okay to take some alone time whenever the need arises. <br>" +
            ' Her <strong>Discipline (-1)</strong>, <strong>WILLPOWER (+1)</strong> and <strong>' +
            'Affection (+3)</strong> toward you have been modified! ',
        );
        if (s.event3bdone !== 1) {
          text(' ');
          s.event3bdone = 1;
          text(' ');
          s.avIn_discipline -= 1;
          text(' ');
          s.avIn_willpower += 1;
          text(' ');
          s.avIn_masterlove += 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say2 === 2) {
        text(' You reprimand ');
        show(s.avIn_girlname, '$avIn_girlname');
        html(', telling her that slacking will be severely punished! <br><br>');
        if (s.avIn_discipline <= 59) {
          html('Her <strong>Discipline (+1)</strong>');
        } else {
          html('Her <strong>WILLPOWER (-1)</strong>');
        }
        html(' and <strong>Affection (-3)</strong> toward you have been modified! ');
        if (s.event3bdone !== 1) {
          text(' ');
          s.event3bdone = 1;
          text(' ');
          if (s.avIn_discipline <= 59) {
            text(' ');
            s.avIn_discipline += 1;
            text(' ');
          } else {
            s.avIn_willpower -= 1;
            text(' ');
          }
          text(' ');
          s.avIn_masterlove -= 3;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event3 === 7) {
      text(' ');
      t.nosay3 = true;
      text(' ');
      if (s.event3done !== 1) {
        text(' ');
        s.event3roll = random(1, 6);
        text(' ');
        if (t.ika.corruption >= 70) {
          s.event3roll += 1;
        }
        text(' ');
        if (t.ika.corruption <= 15) {
          s.event3roll -= 1;
        }
        text(' ');
        if (s.event3roll <= 3) {
          s.avIn_likesadist -= 1;
        }
        text(' ');
        if (s.event3roll >= 4) {
          s.avIn_likesadist += 1;
        }
        text(' ');
        s.event3done = 1;
        text(' ');
      }
      text(' ');
      if (s.event3roll <= 3) {
        text(' ');
        if (t.ika.corruption <= 15) {
          text("It's not easy to stay affected during these orthodox times.");
        }
        text(' ');
        if (t.ika.corruption >= 16 && t.ika.corruption <= 69) {
          text(
            'Your slave has been slightly affected by the puritans – either from reading or hearing something out on the streets.',
          );
        }
        text(' ');
        if (t.ika.corruption >= 70) {
          text("Despite the decadent days she's living in, ");
          show(s.avIn_girlname, '$avIn_girlname');
          text(' has been hit by a force of purity – probably from reading an old book or listening to someone.');
        }
        html('<br><br>');
        show(s.avIn_girlnames, '$avIn_girlnames');
        html(' <strong>Corruption (-1)</strong> has decreased! ');
      }
      text(' ');
      if (s.event3roll >= 4) {
        text(' ');
        if (t.ika.corruption <= 15) {
          text('Your slave has had some dirty thoughts lately, despite the current purist rule of Ikaanos.');
        }
        text(' ');
        if (t.ika.corruption >= 16 && t.ika.corruption <= 69) {
          text('Your slave has recently had some really dirty thoughts, involving bondage and other depraved things.');
        }
        text(' ');
        if (t.ika.corruption >= 70) {
          text("It's not easy to shut your eyes from all the depravity seen in Ikaanos today.");
        }
        html('<br><br>');
        show(s.avIn_girlnames, '$avIn_girlnames');
        html(' <strong>Corruption (+1)</strong> has increased! ');
      }
      text(' ');
    }
    text(' ');
    if (t.event3 === 8) {
      text(' ');
      t.nosay3 = true;
      text(' ');
      if (s.event3done !== 1) {
        text(' ');
        s.event3done = 1;
        text(' ');
        s.event3roll = random(1, 5);
        text(' ');
        if (s.event3roll === 1) {
          s.avIn_willpower += 1;
        }
        text(' ');
        if (s.event3roll === 2) {
          s.avIn_willpower -= 1;
        }
        text(' ');
        if (s.event3roll === 3) {
          s.avIn_happiness += 5;
        }
        text(' ');
        if (s.event3roll === 4) {
          s.avIn_tech += 1;
        }
        text(' ');
        if (s.event3roll === 5) {
          s.avIn_slav[1] += 1;
        }
        text(' ');
      }
      text(' ');
      show(s.avIn_girlname, '$avIn_girlname');
      text(' ');
      if (s.event3roll === 1) {
        html(
          'has recently contemplated about her past. This has increased her <strong>WILLPOWER (+1)</strong>' +
            ' by a small amount.',
        );
      }
      text(' ');
      if (s.event3roll === 2) {
        html(
          'has recently gone through an existential crisis, which has decreased her <strong>' +
            'WILLPOWER (-1)</strong> by a small degree.',
        );
      }
      text(' ');
      if (s.event3roll === 3) {
        html(
          'has recently read an exceptionally funny magazine. This has increased her <strong>' +
            'Happiness (+5)</strong> by a substantial amount.',
        );
      }
      text(' ');
      if (s.event3roll === 4) {
        html(
          'has recently been mesmerized by an old tech magazine, which has increased her <strong>' +
            'Science skill (+1)</strong> by a small amount.',
        );
      }
      text(' ');
      if (s.event3roll === 5) {
        html(
          'has recently had an encounter with another exceptionally beautiful woman. This innocent event has increased her <strong>' +
            'Lesbian Devotion (+1)</strong> by a small amount.',
        );
      }
      text('  ');
    }
    text(' ');
    if (t.event3 === 9) {
      text(' ');
      if (s.say2 === undefined) {
        text(' ');
        if (s.event3done !== 1) {
          text(' ');
          s.event3roll = random(1, 5);
          text(' ');
          s.event3done = 1;
          text(' ');
          if (s.event3roll === 1) {
            s.cash -= 200;
          }
          text(' ');
          if (s.event3roll === 2) {
            s.cash -= 350;
          }
          text(' ');
          if (s.event3roll === 3) {
            s.cash -= 100;
          }
          text(' ');
          if (s.event3roll === 4) {
            s.cash -= 180;
          }
          text(' ');
          if (s.event3roll === 5) {
            s.cash -= 50;
            s.credit -= 20;
          }
          text(' ');
        }
        text(' ');
        if (s.event3roll === 1) {
          text('That clumsy ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            ' broke a large window earlier today which costed you <strong>200 hard earned dollars</strong>' +
              ' to repair!',
          );
        }
        text(' ');
        if (s.event3roll === 2) {
          text('Fuck! ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            ' dropped something heavy on the toilet earlier today, forcing you to get a new one from Westside Assembly plant <strong>' +
              '(-$350)</strong>. ',
          );
        }
        text(' ');
        if (s.event3roll === 3) {
          text('Damn! ');
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            " caused some serious damage on your house's electrical system earlier today, forcing you to buy spare parts for<strong>" +
              ' $100</strong>!',
          );
        }
        text(' ');
        if (s.event3roll === 4) {
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            ' broke some valuable kitchen equipment earlier today, forcing you to by a set of now ones from a nearby general store <strong>' +
              '(-$180).</strong> ',
          );
        }
        text(' ');
        if (s.event3roll === 5) {
          show(s.avIn_girlname, '$avIn_girlname');
          html(
            ' accidentally removed a large piece of plaster from your walls earlier today. It made your household look trashy for at least 12 hours, before a couple of cement workers were able to fix it <strong>' +
              '(-20 Influence, -$50).</strong>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.say2 === 1) {
        text(' You tell ');
        show(s.avIn_girlname, '$avIn_girlname');
        html(
          ' that accidents happen and that she shouldn’t think any more about it. <br><br> Her <strong>' +
            'WILLPOWER (+1)</strong> and <strong>Affection (+2)</strong> toward you have increased! ',
        );
        if (s.event3bdone !== 1) {
          text(' ');
          s.event3bdone = 1;
          text(' ');
          s.avIn_willpower += 1;
          s.avIn_masterlove += 2;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say2 === 2) {
        text(' You scold ');
        show(s.avIn_girlname, '$avIn_girlname');
        html(
          ', telling her that you don’t tolerate mistakes! <br><br> Her <strong>Defiance (+5)</strong>' +
            ' and <strong>Fear (+4)</strong> have increased! ',
        );
        if (s.event3bdone !== 1) {
          text(' ');
          s.event3bdone = 1;
          text(' ');
          s.avIn_defcount += 5;
          text(' ');
          s.avIn_afraid += 4;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.event3 === 999) {
      text(' ');
      if (s.say2 === undefined) {
        text(' EVENT ');
        if (s.avIn_pers === 1) {
          text('xx');
        }
        text(' ');
        if (s.avIn_pers === 2) {
          text('xx');
        }
        text(' ');
        if (s.avIn_pers === 3) {
          text('xx');
        }
        text(' ');
        if (s.avIn_pers === 4) {
          text('xx');
        }
        text(' ');
        if (s.event3done !== 1) {
          text(' ');
          if (s.avIn_pers === 1) {
            text('xx');
          }
          text(' ');
          if (s.avIn_pers === 2) {
            text('xx');
          }
          text(' ');
          if (s.avIn_pers === 3) {
            text('xx');
          }
          text(' ');
          if (s.avIn_pers === 4) {
            text('xx');
          }
          text(' ');
          s.event3done = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say2 === 1) {
        text(' ENDORSE ');
        if (s.avIn_pers === 1) {
          text('xx');
        }
        text(' ');
        if (s.avIn_pers === 2) {
          text('xx');
        }
        text(' ');
        if (s.avIn_pers === 3) {
          text('xx');
        }
        text(' ');
        if (s.avIn_pers === 4) {
          text('xx');
        }
        text(' ');
        if (s.event3bdone !== 1) {
          text(' ');
          s.event3bdone = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.say2 === 2) {
        text(' REPRIMAND ');
        if (s.avIn_pers === 1) {
          text('xx');
        }
        text(' ');
        if (s.avIn_pers === 2) {
          text('xx');
        }
        text(' ');
        if (s.avIn_pers === 3) {
          text('xx');
        }
        text(' ');
        if (s.avIn_pers === 4) {
          text('xx');
        }
        text(' ');
        if (s.event3bdone !== 1) {
          text(' ');
          s.event3bdone = 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text('  ');
  if (t.callplace2 === 1) {
    setup.raanaTitanReportLifecycleV1687();
    setup.raanaGlobalEventPrepare();
    if (setup.raanaGlobalEventHasActive() !== true && (s.pollroll === undefined || s.pollroll <= 0)) {
      text(' ');
      s.pollroll = 199;
      text(' ');
    }
    if (s.pollapp === undefined && setup.raanaGlobalEventHasActive() !== true) {
      text(' ');
      if (t.ika.control >= 20 && t.stop !== true && s.pollroll === 2) {
        s.pollroll = random(3, 100);
      }
      text(' ');
      if (t.ika.control >= 20 && t.stop !== true && s.pollroll === 3) {
        s.pollroll = random(4, 100);
      }
      text('  ');
      if (s.pollroll >= 49 && s.pollroll <= 52 && s.quest_aria >= 20) {
        text(' ');
        s.pollroll = 199;
        text(' ');
      }
      text(' ');
      if (s.pollroll === 93 && s.quest_aria >= 20) {
        text(' ');
        s.pollroll = 199;
        text(' ');
      }
      text('   ');
      if (s.pollroll === 98 && s.quest_dengi === undefined) {
        text(' ');
        s.pollroll = 199;
        text(' ');
      }
      text('  ');
      if (s.days >= s.dengi_days) {
        text(' ');
        if (s.quest_dengi === undefined || s.quest_dengi <= 3) {
          text(' ');
          t.randeng = random(1, 100);
          text(' ');
          if (t.randeng <= 15) {
            s.pollroll = 98;
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
      t.orb = random(1, 50);
      text(' ');
      if (s.faction.ikaanos.men <= 7999) {
        t.orb -= 5;
      }
      text(' ');
      if (s.faction.ikaanos.men <= 6999) {
        t.orb -= 5;
      }
      text(' ');
      if (s.faction.ikaanos.men <= 5999) {
        t.orb -= 5;
      }
      text(' ');
      if (s.faction.ikaanos.men <= 3999) {
        t.orb -= 8;
      }
      text(' ');
      if (s.quest_dengi === 4 && t.orb <= 5) {
        text(' ');
        s.pushcash = 99;
        text(' ');
        s.pollroll = 98;
        text(' ');
      }
      text('  ');
      if (s.pollroll === 98 && (s.quest_dengi === 100 || s.quest_dengi === 10)) {
        text(' ');
        s.pollroll = 199;
        text(' ');
      }
      text(' ');
      if (s.pollroll >= 80) {
        text('  ');
        if (
          s.faction.ikaanos.state === 1 &&
          s.quest_aria >= 10 &&
          s.quest_aria <= 12 &&
          s.faction.rebel.money >= 500000
        ) {
          text(' ');
          s.pollroll = 93;
          text(' ');
          if (s.faction.rebel.men >= 2000 && s.weatherroll <= 7) {
            s.pollroll = 89;
          }
          text(' ');
        }
        text(' ');
        if (s.faction.rebel.money <= 400000 && s.pollroll === 93) {
          s.pollroll = 199;
        }
        text('  ');
        if (s.quest_aria >= 20 && s.nwo !== 5 && s.quest_aria <= 98) {
          text(' ');
          s.pollroll = 94;
          text(' ');
        } else {
          text(' ');
          if (s.pollroll === 94) {
            s.pollroll = 199;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.quest_aria === 18 && s.orbitevent === 2) {
        text(' ');
        s.pollroll = 93;
        text(' ');
        s.orbitevent = 3;
        text(' ');
      }
      text(' ');
      if (s.quest_aria === 18 && s.orbitevent === 1) {
        text(' ');
        s.pollroll = 93;
        text(' ');
        s.orbitevent = 2;
        text(' ');
      }
      text(' ');
      if (s.pollroll === 4) {
        text(' ');
        if (s.battleship === 2) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 5 && s.faction.cyker.state <= 0) {
        s.pollroll = random(6, 10);
      }
      text(' ');
      if (s.pollroll === 6 && s.faction.kymanto.state <= 0) {
        s.pollroll = random(7, 10);
      }
      text(' ');
      if (s.pollroll === 7 && s.faction.bel.state <= 0) {
        s.pollroll = random(8, 10);
      }
      text(' ');
      if (s.pollroll === 8) {
        text(' ');
        if (
          s.faction.warlord1.state <= 0 ||
          s.quest_sera <= 6 ||
          s.quest_sera === undefined ||
          s.faction.warlord1.money <= 59999
        ) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.pollroll === 9 || s.pollroll === 89 || s.pollroll === 90) {
        text(' ');
        if (s.faction.rebel.state <= 0 || s.faction.ikaanos.state === 2) {
          text(' ');
          s.pollroll = random(10, 40);
          text('  ');
        }
        text(' ');
        if (s.pollroll === 89 || s.pollroll === 90) {
          text(' ');
          if (s.faction.rebel.money <= 120000) {
            s.pollroll = random(10, 40);
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 11 && s.faction.ikaanos.state <= 0) {
        s.pollroll = random(12, 20);
      }
      text(' ');
      if (s.pollroll === 10 && s.faction.viking.state <= 0) {
        s.pollroll = random(11, 92);
      }
      text(' ');
      if (s.pollroll === 18 && s.faction.bandit.men <= 1500) {
        s.pollroll = 199;
      }
      text(' ');
      if (s.pollroll === 32 && s.faction.ikaanos.control >= 60) {
        s.pollroll = 199;
      }
      text(' ');
      if (s.pollroll === 34 && s.redtidewar >= 7 && s.pushcash === undefined) {
        s.pollroll = 199;
      }
      text(' ');
      if (s.pollroll === 35 && t.ika.control <= 9) {
        s.pollroll = 199;
      }
      text(' ');
      if (s.pollroll === 19) {
        text('  ');
        if (s.faction.viking.men <= 149 || s.faction.viking.state <= 0) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 20) {
        text(' ');
        if (s.faction.warlord1.men <= 149 || s.quest_sera <= 5) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll >= 44 && s.pollroll <= 48) {
        text(' ');
        if (t.ika.control >= 10 || t.ika.money <= 999999) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll >= 49 && s.pollroll <= 50) {
        text('  ');
        if (s.faction.rebel.men <= 499 || t.ika.state === 2) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll >= 51 && s.pollroll <= 52) {
        text('  ');
        if (t.ika.men <= 5999 || t.ika.state === 2) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 57) {
        text('  ');
        t.nogood = true;
        text(' ');
        if (s.npc.av11.state >= 1) {
          text(' ');
          if (s.npc.av11.likesadist >= 60 && s.npc.av11.willpower <= 0) {
            t.nogood = false;
          }
          text(' ');
        }
        text(' ');
        if (s.ariagivec >= 2 || s.quest_aria >= 25) {
          t.nogood = true;
        }
        text('  ');
        if (t.nogood === true) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 58) {
        text('  ');
        if (s.quest_cat >= 23 && s.catac === undefined) {
          text(' ');
        } else {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll >= 60 && s.pollroll <= 61) {
        text('  ');
        if (t.ika.control >= 45) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 65) {
        text('  ');
        if (t.stokkeeffect !== true) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 66) {
        text('  ');
        if (t.marseffect !== true) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.lakewar === undefined || s.lakewar <= 7) {
        t.lakeok = true;
      }
      text(' ');
      if (s.lakewar === undefined) {
        s.lakewar = 0;
      }
      text(' ');
      if (s.pollroll === 69) {
        text(' ');
        if (t.lakeok === true) {
          text(' ');
          if (s.pushcash === undefined) {
            s.pushcash = either(1, 2);
            s.lakewar += 1;
            if (s.lakeluck >= 2) {
              s.pushcash = either(1, 2, 2);
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll >= 70 && s.pollroll <= 73) {
        text('  ');
        if (s.diff <= 2) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (
        s.pollroll >= 91 &&
        s.faction.ikaanos.men <= 4999 &&
        s.weatherroll >= 7 &&
        s.faction.ikaanos.money >= 1000000000 &&
        (s.faction.ikaanos.control <= 14 || s.quest_dengi === 4)
      ) {
        text('  ');
        s.pollroll = 11;
        text(' ');
      }
      text(' ');
      if (s.pollroll === 74) {
        text('  ');
        if (s.inve.bura.standing <= 14 || s.faction.ikaanos.control >= 80) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 75) {
        text('  ');
        if (s.terrormonster >= 1 || s.days <= 99) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 100) {
        text('  ');
        if (s.terrormonster >= 1 || s.days <= 99 || s.terrormonster === undefined) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.terrorkilledsg === true) {
        text(' ');
        s.pollroll = 100;
        text(' ');
      }
      text(' ');
      if (s.pollroll === 76) {
        text('  ');
        if (s.flooded >= 1) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 77) {
        text('  ');
        if (s.hamfire >= 1) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 79) {
        text('  ');
        if (s.faction.christian.power <= 249 || s.faction.christian.state === 0) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 80) {
        text('  ');
        if (s.faction.mob.power <= 99 || s.faction.mob.state === 0) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 81) {
        text('  ');
        if (t.ika.control >= 40 && t.ika.prosp >= 40) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 82) {
        text('  ');
        if (t.ika.control <= 49 || t.ika.prosp <= 49 || s.taxrate <= 0) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 83) {
        text(' ');
        t.ranh = random(1, 3);
        text('  ');
        if (s.remhulc <= 14 || t.ranh <= 2 || s.days <= 199) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 84) {
        text('  ');
        if (s.amirfriend !== 1) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 85) {
        text('  ');
        if (s.faction.ikaanos.power >= 15000) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 86) {
        text('  ');
        if (s.faction.viking.power <= 399) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 87) {
        text('  ');
        if (s.faction.christian.power <= 99) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 88) {
        text('  ');
        if (s.npc.av39.state >= 1 || s.weatherroll >= 5) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 92) {
        text('  ');
        if (s.ezraevent >= 1) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 105) {
        text('  ');
        if (s.faction.ikaanos.lib >= 90) {
          text(' ');
          s.pollroll = 199;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.quest_catho11 === 99) {
        text(' ');
        s.pollroll = 102;
        text(' ');
        t.stoppol = true;
        text(' ');
      }
      text(' ');
      if (s.quest_catho11 !== 99 && s.pollroll === 102) {
        s.pollroll = 199;
      }
      text(' ');
      if (s.faction.viking.state <= 0 && s.pollroll === 104) {
        s.pollroll = 199;
      }
      text(' ');
      if (
        t.stokkeeffect !== true &&
        t.ika.control <= 69 &&
        s.faction.bandit.men >= 2000 &&
        s.pollapp === undefined &&
        t.stoppol === undefined
      ) {
        text(' ');
        t.ranny = random(1, 34);
        text(' ');
        if (t.ranny <= 4) {
          s.pollroll = 33;
        }
        text(' ');
        t.stopeth = true;
        text(' ');
      }
      text(' ');
      if (
        t.marseffect !== true &&
        t.ika.control <= 69 &&
        s.faction.bandit.men >= 2000 &&
        t.stopeth !== true &&
        s.pollapp === undefined &&
        t.stoppol === undefined
      ) {
        text(' ');
        t.ranny = random(1, 19);
        text(' ');
        if (t.ranny >= 17) {
          s.pollroll = 32;
        }
        text(' ');
      }
      text('  ');
      if (s.quest_dengi === 99) {
        text(' ');
        s.pollroll = 98;
        text(' ');
        s.quest_dengi = 100;
        text(' ');
      }
      text('  ');
    }
    el('div', { class: 'eventpollpic' }, () => {
      if (s.pollroll === 1 || s.pollroll === 73 || s.pollroll === 18 || s.pollroll === 26) {
        text(' ');
        image(s.imgpath + 'Exterior/poll1.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 2 || s.pollroll === 27) {
        text(' ');
        image(s.imgpath + 'Exterior/poll2.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 3 || s.pollroll === 23) {
        text(' ');
        image(s.imgpath + 'Exterior/poll3.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 4) {
        text(' ');
        image(s.imgpath + 'Exterior/poll4.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll >= 5 && s.pollroll <= 7) {
        text('  ');
        image(s.imgpath + 'Exterior/poll6.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 8 || s.pollroll === 20) {
        text('  ');
        image(s.imgpath + 'Exterior/poll9.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 9) {
        text('  ');
        image(s.imgpath + 'Exterior/poll12.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 10 || s.pollroll === 19) {
        text('  ');
        image(s.imgpath + 'Exterior/poll13.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 11 || s.pollroll === 15) {
        text('  ');
        image(s.imgpath + 'Exterior/poll7.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 12) {
        text('  ');
        image(s.imgpath + 'Exterior/poll8.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 13) {
        text('  ');
        image(s.imgpath + 'Exterior/poll10.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 14 || s.pollroll === 16) {
        text('  ');
        image(s.imgpath + 'Exterior/poll11.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 21 || s.pollroll === 36) {
        text('  ');
        image(s.imgpath + 'Exterior/poll15.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 22) {
        text('  ');
        image(s.imgpath + 'Exterior/poll16.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 71 || s.pollroll === 30 || s.pollroll === 42 || s.pollroll === 43) {
        text('  ');
        image(s.imgpath + 'Exterior/poll17.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 24) {
        text('  ');
        image(s.imgpath + 'Exterior/poll18.jpg');
        text(' ');
      }
      text(' ');
      if (s.nsfw !== 1) {
        text(' ');
        if (s.pollroll === 25 && t.ika.state === 2) {
          text(' ');
          if (s.npc.av11.likesadist >= 40) {
            text('  ');
            image(s.imgpath + 'Exterior/poll19.jpg');
            text(' ');
          } else {
            text('  ');
            image(s.imgpath + 'Exterior/poll20.jpg');
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.pollroll === 25 && t.ika.state === 1) {
          text('  ');
          image(s.imgpath + 'Exterior/poll20.jpg');
          text(' ');
        }
        text(' ');
      }
      text('  ');
      if (s.pollroll === 40 || s.pollroll === 41 || s.pollroll === 35 || s.pollroll === 37) {
        text(' ');
        if (t.ika.state === 1) {
          text('  ');
          image(s.imgpath + 'Exterior/poll40.jpg');
          text(' ');
        }
        text(' ');
        if (t.ika.state === 2) {
          text('  ');
          image(s.imgpath + 'Exterior/poll41.jpg');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 28) {
        text('  ');
        image(s.imgpath + 'Exterior/poll21.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 29) {
        text('  ');
        image(s.imgpath + 'Exterior/poll22.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 31) {
        text('  ');
        if (s.nsfw !== 1) {
          text(' ');
          image(s.imgpath + 'Exterior/poll23.jpg');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 32 || s.pollroll === 33) {
        text('  ');
        image(s.imgpath + 'Exterior/poll24.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 34) {
        text('  ');
        image(s.imgpath + 'Exterior/poll25.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 38) {
        text('  ');
        image(s.imgpath + 'Exterior/poll26.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 39) {
        text('  ');
        image(s.imgpath + 'Exterior/poll27.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll >= 44 && s.pollroll <= 48) {
        text('  ');
        image(s.imgpath + 'Exterior/poll28.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll >= 49 && s.pollroll <= 52) {
        text('  ');
        image(s.imgpath + 'Exterior/poll29.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 53) {
        text('  ');
        image(s.imgpath + 'Exterior/poll30.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 54) {
        text('  ');
        if (s.nsfw !== 1) {
          text(' ');
          if (s.paineevent !== 2) {
            text(' ');
            image(s.imgpath + 'Exterior/poll31.jpg');
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Exterior/poll32.jpg');
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 55 || s.pollroll === 56) {
        text('  ');
        image(s.imgpath + 'Exterior/poll33.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 57) {
        text('  ');
        image(s.imgpath + 'Exterior/poll34.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 58) {
        text('  ');
        image(s.imgpath + 'Exterior/poll35.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 59) {
        text('  ');
        image(s.imgpath + 'Exterior/poll36.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll >= 60 && s.pollroll <= 63) {
        text('  ');
        image(s.imgpath + 'Exterior/poll37.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 64) {
        text('  ');
        image(s.imgpath + 'Exterior/poll38.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 65 || s.pollroll === 66) {
        text('  ');
        image(s.imgpath + 'Exterior/poll39.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 67) {
        text('  ');
        image(s.imgpath + 'Exterior/poll43.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 68 && s.nsfw === undefined) {
        text('  ');
        image(s.imgpath + 'Exterior/poll42.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 69) {
        text('  ');
        if (s.lakewar === 1 || s.lakewar === undefined) {
          text(' ');
          image(s.imgpath + 'Exterior/poll45.jpg');
          text(' ');
        } else {
          text(' ');
          image(s.imgpath + 'Exterior/poll46.jpg');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 70) {
        text('  ');
        image(s.imgpath + 'Exterior/poll44.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 72 || s.pollroll === 17) {
        text('  ');
        image(s.imgpath + 'Exterior/poll14.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 74) {
        text('  ');
        image(s.imgpath + 'Exterior/poll47.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 75) {
        text('  ');
        image(s.imgpath + 'Exterior/poll48.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 76) {
        text('  ');
        image(s.imgpath + 'Exterior/poll49.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 77) {
        text('  ');
        image(s.imgpath + 'Exterior/poll50.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 78 || s.pollroll === 81 || s.pollroll === 82) {
        text('  ');
        image(s.imgpath + 'Exterior/poll51.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 79) {
        text('  ');
        image(s.imgpath + 'Exterior/poll52.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 80) {
        text('  ');
        image(s.imgpath + 'Exterior/poll53.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 83) {
        text('  ');
        image(s.imgpath + 'Exterior/poll54.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 84) {
        text('  ');
        image(s.imgpath + 'Exterior/poll55.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 85) {
        text('  ');
        image(s.imgpath + 'Exterior/poll6.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 86) {
        text('  ');
        image(s.imgpath + 'Exterior/poll56.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 87) {
        text('  ');
        image(s.imgpath + 'Exterior/poll57.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 88) {
        text('  ');
        image(s.imgpath + 'Exterior/poll58.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 89 || s.pollroll === 90) {
        text('  ');
        image(s.imgpath + 'Exterior/poll59.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 91) {
        text('  ');
        if (s.faction.ikaanos.state === 1) {
          text(' ');
          image(s.imgpath + 'Exterior/poll60.jpg');
          text(' ');
        } else {
          text(' ');
          image(s.imgpath + 'Exterior/poll66.jpg');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 92 && s.nsfw === undefined) {
        text('  ');
        if ((s.adlers === 2 && s.pollapp === undefined) || (s.adlers === 3 && s.pollapp === 1)) {
          text(' ');
          t.lancy = true;
          text(' ');
        }
        text(' ');
        if (s.faction.ikaanos.state === 1) {
          text(' ');
          if (s.quest_smr >= 63) {
            text(' ');
            if (t.lancy === true) {
              text(' ');
              image(s.imgpath + 'Exterior/poll77.jpg');
              text(' ');
            } else {
              text(' ');
              image(s.imgpath + 'Exterior/poll76.jpg');
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            image(s.imgpath + 'Exterior/poll61.jpg');
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          image(s.imgpath + 'Exterior/poll67.jpg');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 93) {
        text('  ');
        if (s.orbitevent === 2) {
          text(' ');
          image(s.imgpath + 'Exterior/poll63.jpg');
          text(' ');
        } else if (s.orbitevent === 3) {
          text(' ');
          image(s.imgpath + 'Exterior/poll64.jpg');
          text(' ');
        } else {
          text(' ');
          image(s.imgpath + 'Exterior/poll62.jpg');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 94) {
        text('  ');
        image(s.imgpath + 'Exterior/poll41.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 95) {
        text('  ');
        if (s.faction.ikaanos.state === 1) {
          text(' ');
          image(s.imgpath + 'Exterior/poll60.jpg');
          text(' ');
        } else {
          text(' ');
          image(s.imgpath + 'Exterior/poll41.jpg');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 96 || s.pollroll === 97) {
        text('  ');
        if (s.faction.ikaanos.state === 1) {
          text(' ');
          image(s.imgpath + 'Exterior/poll68.jpg');
          text(' ');
        } else {
          text(' ');
          image(s.imgpath + 'Exterior/poll69.jpg');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 98) {
        text('  ');
        if (s.quest_dengi <= 2 || s.quest_dengi === undefined) {
          text(' ');
          image(s.imgpath + 'Exterior/poll70.jpg');
          text(' ');
        } else if (s.pushcash === 99) {
          text(' ');
          image(s.imgpath + 'Exterior/poll72.jpg');
          text(' ');
        } else {
          text(' ');
          image(s.imgpath + 'Exterior/poll71.jpg');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 99) {
        text('  ');
        if (s.quest_book === 4 || s.quest_book === 5) {
          text(' ');
          if (s.nsfw === undefined) {
            text(' ');
            image(s.imgpath + 'Exterior/poll73.jpg');
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          image(s.imgpath + 'Exterior/poll74.jpg');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 100) {
        el('div', { class: 'baw' }, () => {
          image(s.imgpath + 'Exterior/poll48.jpg');
        });
      }
      text(' ');
      if (s.pollroll === 101) {
        text('  ');
        if (s.stokkeen4 === 2 || s.stokkeen4holder === true) {
          text(' ');
          image(s.imgpath + 'Exterior/poll75.jpg');
          text(' ');
        } else {
          text(' ');
          image(s.imgpath + 'Exterior/poll74.jpg');
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 102) {
        text('  ');
        image(s.imgpath + 'Exterior/poll78.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 103) {
        text('  ');
        image(s.imgpath + 'Exterior/poll79.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 104) {
        text('  ');
        image(s.imgpath + 'Exterior/poll80.jpg');
        text(' ');
      }
      text(' ');
      if (s.pollroll === 105 && s.nsfw === undefined) {
        text('  ');
        image(s.imgpath + 'Exterior/poll81.jpg');
        text(' ');
      }
      text('  ');
      if (setup.raanaGlobalEventHasActive() !== true) {
        text('     ');
        if (s.pollroll === undefined || s.pollroll <= 0) {
          text('         ');
          s.pollroll = 199;
          text('     ');
        }
        text('     ');
        if (s.pollroll === 105 && s.nsfw !== undefined) {
          text('         ');
          s.pollroll = 199;
          text('     ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === -909) {
        text('     ');
        s.pollroll = 199;
        text(' ');
      }
      text('  ');
      if (s.pollapp === undefined && s.pollroll >= 106 && setup.raanaGlobalEventHasActive() !== true) {
        text(' ');
        t.raanaWarFallback = setup.raanaWarTryDailyEvent();
        text(' ');
        if (t.raanaWarFallback !== null) {
          text(' ');
          setup.raanaGlobalEventPrepare();
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll >= 106) {
        text('  ');
        image(s.imgpath + 'Exterior/poll1b.jpg');
        text(' ');
      }
      text('  ');
      if (s.pollroll === -901) {
        text(' ');
        t.raanaGlobalEvent = setup.raanaGlobalEventActive();
        text(' ');
        if (t.raanaGlobalEvent !== null && t.raanaGlobalEvent.image !== null) {
          el('style', {}, () => {
            text('.raana-master-event-image img{width:550px;height:auto;position:relative;left:-15px;top:-10px;}');
          });
          el('span', { class: 'raana-master-event-image' }, () => {
            image(t.raanaGlobalEvent.image);
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === -902) {
        el('style', {}, () => {
          text('.raana-global-event-image img{width:550px;height:auto;position:relative;left:-15px;top:-10px;}');
        });
        html('<span class="raana-global-event-image"><img src="Mods/HouseWars/Fight.png"></span> ');
      }
      text(' ');
      if (s.pollroll === -903) {
        t.raanaGlobalEvent = setup.raanaGlobalEventActive();
        el('style', {}, () => {
          text('.raana-global-event-image img{width:550px;height:auto;position:relative;left:-15px;top:-10px;}');
        });
        if (t.raanaGlobalEvent !== null && t.raanaGlobalEvent.image !== null) {
          text(' ');
          el('span', { class: 'raana-global-event-image' }, () => {
            image(t.raanaGlobalEvent.image);
          });
          text(' ');
        } else {
          html(' <span class="raana-global-event-image"><img src="Mods/HouseWars/House_attack.png"></span> ');
        }
        text(' ');
      }
    });
    html('<div class="tex10px"><br></div>');
    el('div', { class: 'tex14px' }, () => {
      if (setup.raanaGlobalEventHasActive() !== true && (s.pollroll === undefined || s.pollroll <= 0)) {
        text(' ');
        s.pollroll = 199;
        text(' ');
      }
      if (s.pollroll === -909) {
        s.pollroll = 199;
      }
      if (s.pollroll === -901) {
        t.raanaGlobalEvent = setup.raanaGlobalEventActive();
        html(
          '<center><div class="tex18px"><strong>- A NEW MASTER -</strong></div></center><div class="tex10px">' +
            '<br></div> During the night, ',
        );
        el('strong', {}, () => {
          print(t.raanaGlobalEvent.houseName);
        });
        text(' used its strength and influence to seize control of ');
        el('strong', {}, () => {
          print(t.raanaGlobalEvent.name);
        });
        html('. The faction now recognizes your House as its political master.<br>');
        if (t.raanaGlobalEvent.firstMaster === true) {
          html(
            '<br>' +
              "The balance that held the Republic together has been broken. Ikaanos' political stability is now at risk, and the Great Houses have begun mobilizing against one another.<br>",
          );
        }
        html('<br>');
        s.pollapp = 1;
      }
      text(' ');
      if (s.pollroll === -902) {
        t.raanaGlobalEvent = setup.raanaGlobalEventActive();
        html(
          '<center><div class="tex18px"><strong>- HOUSE WAR -</strong></div></center><div class="tex10px"><br>' +
            '</div>',
        );
        el('strong', {}, () => {
          print(t.raanaGlobalEvent.attackerName);
        });
        text(' launched an attack against ');
        el('strong', {}, () => {
          print(t.raanaGlobalEvent.defenderName);
        });
        html(". The fighting caused permanent losses to the defender's Power.<br><br><strong>EFFECTS:</strong><br>");
        el('li', {}, () => {
          el('strong', {}, () => {
            text('Power (');
            print(t.raanaGlobalEvent.defenderName);
            text('):');
          });
          el('div', { class: 'red' }, () => {
            text('-');
            print(setup.formatNumber(t.raanaGlobalEvent.damage));
          });
        });
        el('li', {}, () => {
          html('<strong>Remaining Power:</strong> ');
          print(setup.formatNumber(t.raanaGlobalEvent.before));
          text(' → ');
          print(setup.formatNumber(t.raanaGlobalEvent.after));
        });
        html('<br>');
        s.pollapp = 1;
      }
      text('   ');
      if (s.pollroll === -903) {
        text(' ');
        t.raanaGlobalEvent = setup.raanaGlobalEventActive();
        text(' ');
        if (t.raanaGlobalEvent.neighborRaid === true) {
          setup.raanaTitanReportMarkDisplayedV1687();
          html(
            '<center><div class="tex18px"><strong>- URBAN TITANS: ATTACK ON REDHAVEN NORTH -</strong></div>' +
              '</center><div class="tex10px"><br></div>',
          );
          el('div', { class: 'raana-urban-titan-power-comparison-v1667' }, () => {
            html('<strong>YOUR DEFENCE POWER:</strong> ');
            print(setup.formatNumber(t.raanaGlobalEvent.defence.total));
            text(' (Guards ');
            print(setup.formatNumber(t.raanaGlobalEvent.defence.guards));
            text(' + Walls ');
            print(setup.formatNumber(t.raanaGlobalEvent.defence.walls));
            html(')<br><strong>ATTACKER POWER:</strong> ');
            print(setup.formatNumber(t.raanaGlobalEvent.raidStrength));
            html('<br>');
            if (t.raanaGlobalEvent.repelled === true) {
              text(' ');
              el('span', { class: 'green' }, () => {
                html('<strong>DEFENCE ADVANTAGE:</strong> +');
                print(
                  setup.formatNumber(
                    Math.max(0, Number(t.raanaGlobalEvent.defence.total) - Number(t.raanaGlobalEvent.raidStrength)),
                  ),
                );
              });
              text(' ');
            } else {
              text(' ');
              el('span', { class: 'red' }, () => {
                html('<strong>DEFENCE SHORTFALL:</strong> -');
                print(
                  setup.formatNumber(
                    Math.max(0, Number(t.raanaGlobalEvent.raidStrength) - Number(t.raanaGlobalEvent.defence.total)),
                  ),
                );
              });
              text(' ');
            }
          });
          html('<br>');
          if (t.raanaGlobalEvent.raidKind === 'initial') {
            html(
              ' The Urban Titans were believed defeated. They were not.<br><br>' +
                ' During the night, a force far larger than the gang previously encountered descends upon Redhaven North. Armed groups spread through the district before the authorities can organize an effective response. Numerous homes and businesses are broken into and looted, several buildings are set ablaze, and survivors flee south through streets filled with smoke and gunfire.<br>' +
                '<br>' +
                ' The building directly beside your House is seized during the fighting. Its occupants disappear and Urban Titan forces barricade themselves inside. The assault then reaches your own walls as a large force moves against your Household. ',
            );
          } else if (t.raanaGlobalEvent.raidKind === 'occupation') {
            text(
              ' The occupied building beside your House remains in Urban Titan hands. Another force emerges from their foothold in Redhaven North and launches a stronger assault against your Household. ',
            );
          } else {
            text(
              ' Fourteen days after the previous defeat, the Urban Titans strike your House again. Their hold over the neighboring building remains unbroken, and another force advances through Redhaven North toward your walls. ',
            );
          }
          html('<br><br>');
          if (t.raanaGlobalEvent.repelled === true) {
            html(
              '<div class="green">Your Household repels the Urban Titan assault.</div><br>' +
                ' The surviving attackers withdraw into Redhaven North. The neighboring building remains occupied.<br>',
            );
          } else {
            html(
              '<div class="red">The Urban Titans break through your Household defences.</div><br><strong>' +
                'LOSSES:</strong><br>',
            );
            el('li', {}, () => {
              html('<strong>Cash:</strong>');
              el('div', { class: 'red' }, () => {
                text('-');
                print(setup.formatNumber(t.raanaGlobalEvent.cashLost));
              });
              text(' (');
              print(setup.formatNumber(t.raanaGlobalEvent.cashBefore));
              text(' → ');
              print(setup.formatNumber(t.raanaGlobalEvent.cashAfter));
              text(')');
            });
            el('li', {}, () => {
              html('<strong>Gold:</strong>');
              el('div', { class: 'red' }, () => {
                text('-');
                print(setup.formatNumber(t.raanaGlobalEvent.goldLost));
              });
              text(' (');
              print(setup.formatNumber(t.raanaGlobalEvent.goldBefore));
              text(' → ');
              print(setup.formatNumber(t.raanaGlobalEvent.goldAfter));
              text(')');
            });
            if (t.raanaGlobalEvent.kidnapped !== null) {
              el('li', {}, () => {
                html('<strong>Kidnapped:</strong> ');
                print(t.raanaGlobalEvent.kidnapped.name);
              });
            } else {
              html('<li><strong>Kidnapped:</strong> none — no eligible female slave was available.</li>');
            }
            html('<br> The Titans remain entrenched next door. ');
          }
          html('<br>');
          s.pollapp = 1;
        } else {
          html(
            '<center><div class="tex18px"><strong>- HOUSE UNDER ATTACK -</strong></div></center>' +
              '<div class="tex10px"><br></div>',
          );
          el('strong', {}, () => {
            print(t.raanaGlobalEvent.attackerName);
          });
          html(' launched a major attack against your House.<br><br><strong>Attack Power:</strong> ');
          print(setup.formatNumber(t.raanaGlobalEvent.raidStrength));
          html('.<br><strong>Household Defence:</strong> ');
          print(setup.formatNumber(t.raanaGlobalEvent.defence.total));
          text(' (Guards ');
          print(setup.formatNumber(t.raanaGlobalEvent.defence.guards));
          text(' + Walls ');
          print(setup.formatNumber(t.raanaGlobalEvent.defence.walls));
          html(').<br><br>');
          if (t.raanaGlobalEvent.repelled === true) {
            html('<div class="green">The attack was repelled.</div><br><strong>LOOT:</strong><br>');
            if (t.raanaGlobalEvent.loot !== null) {
              el('li', {}, () => {
                html('<strong>Merchandise:</strong> +');
                print(setup.formatNumber(t.raanaGlobalEvent.loot.merchandise));
              });
              if (t.raanaGlobalEvent.loot.tendstims >= 1) {
                el('li', {}, () => {
                  html('<strong>Tendstims:</strong> +');
                  print(t.raanaGlobalEvent.loot.tendstims);
                });
              }
              text(' ');
              if (t.raanaGlobalEvent.loot.artifactCommon >= 1) {
                el('li', {}, () => {
                  html('<strong>Common Artifact:</strong> +');
                  print(t.raanaGlobalEvent.loot.artifactCommon);
                });
              }
              text(' ');
              if (t.raanaGlobalEvent.loot.artifactUncommon >= 1) {
                el('li', {}, () => {
                  html('<strong>Uncommon Artifact:</strong> +');
                  print(t.raanaGlobalEvent.loot.artifactUncommon);
                });
              }
              text(' ');
              if (t.raanaGlobalEvent.loot.weapon !== null) {
                el('li', {}, () => {
                  html('<strong>Weapon:</strong> +1 ');
                  print(t.raanaGlobalEvent.loot.weapon);
                });
              }
              text(' ');
            }
            text(' ');
          } else {
            html(
              '<div class="red">The attackers broke through your household defences.</div><br><strong>' +
                'LOSSES:</strong><br>',
            );
            el('li', {}, () => {
              html('<strong>Cash:</strong>');
              el('div', { class: 'red' }, () => {
                text('-');
                print(setup.formatNumber(t.raanaGlobalEvent.cashLost));
              });
              text(' (');
              print(setup.formatNumber(t.raanaGlobalEvent.cashBefore));
              text(' → ');
              print(setup.formatNumber(t.raanaGlobalEvent.cashAfter));
              text(')');
            });
            el('li', {}, () => {
              html('<strong>Fort Sera Power:</strong>');
              el('div', { class: 'red' }, () => {
                text('-');
                print(setup.formatNumber(t.raanaGlobalEvent.seraDamage));
              });
              text(' (');
              print(setup.formatNumber(t.raanaGlobalEvent.seraBefore));
              text(' → ');
              print(setup.formatNumber(t.raanaGlobalEvent.seraAfter));
              text(')');
            });
          }
          html('<br>');
          s.pollapp = 1;
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 1) {
        html(
          '<center><div class="tex18px"><strong>- RAIDER SWARM! -</strong></div></center><div class="tex10px">' +
            '<br></div>' +
            ' Several gangs of heavily armed raiders are causing trouble in the outskirts of Ikaanos. The local government forces seem reluctant to do anything about the situation. <br>' +
            '<br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="red">-1</div>' +
            '</li><li><strong>Power (Bandits):</strong> <div class="green">+1</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control -= 1;
          text(' ');
          s.faction.bandit.power += 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 2 && t.ika.control <= 19) {
        html(
          '<center><div class="tex18px"><strong>- RECKLESS MERCENARIES -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            " The Spheremasters have recruited a large gang of ex-raiders to their ranks, hoping it'll help regain control over their crime-ridden streets. <br>" +
            '<br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="green">+3</div>' +
            '</li><li><strong>Soldiers (Ikaanos):</strong> <div class="green">+150</div></li><li><strong>' +
            'Prosperity (Ikaanos):</strong> <div class="red">-3</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control += 3;
          text(' ');
          t.ika.men += 150;
          text(' ');
          t.ika.prosp -= 3;
          text(' ');
          t.ika.money -= 30000;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
        t.stop = true;
      }
      text(' ');
      if (s.pollroll === 3 && t.ika.control <= 19) {
        html(
          '<center><div class="tex18px"><strong>- RAIDERS IN WHITEHAVEN! -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' The night sky of Ikaanos is once again colored red by the flaming houses of Whitehaven, as a gang of raiders roam the streets unhindered looking for loot and slaves. <br>' +
            '<br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="red">-2</div>' +
            '</li><li><strong>Prosperity:</strong> <div class="red">-2</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control -= 2;
          text(' ');
          t.ika.prosp -= 2;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 4) {
        html(
          '<center><div class="tex18px"><strong>- IMS ULTHAR -</strong></div></center><div class="tex10px"><br>' +
            '</div>' +
            " The Republic Navy has launched a new battlecruiser, IMS Ulthar, that'll patrol Red River and the Irendorian coast in an effort to stave off pirate attacks.   <br>" +
            '<br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="green">' +
            '+12</div></li><li><strong>Cash (Ikaanos):</strong> <div class="red">-$110,000,000</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.money -= 110000000;
          text(' ');
          t.ika.control += 12;
          text(' ');
          s.battleship = 2;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 5 && s.faction.cyker.state >= 1 && s.faction.cyker.money >= 60000) {
        if (s.pollapp === undefined) {
          s.pushcash = either(300000, 250000, 125000, 600000, 340000);
        }
        html(
          '<center><div class="tex18px"><strong>- PUSH FOR POWER (HOUSE CYKER)! -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' House Cyker spends an obscene amount of money in an attempt to gain more power and influence over Ikaanos. <br>' +
            '<br><strong>EFFECTS:</strong><br><li><strong>Power value (House Cyker):</strong> <div class="green">' +
            '+5</div></li>',
        );
        el('li', {}, () => {
          html('<strong>Cash (House Cyker):</strong>');
          el('div', { class: 'red' }, () => {
            text('-$');
            print(setup.formatNumber(s.pushcash));
          });
        });
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          s.faction.cyker.power += 5;
          text(' ');
          s.faction.cyker.money -= s.pushcash;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 6 && s.faction.kymanto.state >= 1 && s.faction.kymanto.money >= 60000) {
        if (s.pollapp === undefined) {
          s.pushcash = either(200000, 150000, 125000, 300000, 140000);
        }
        html(
          '<center><div class="tex18px"><strong>- PUSH FOR POWER (KYMANTO)! -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' The Kymanto Syndicate spends an obscene amount of money in an attempt to expand their slave trade business over Ikaanos. <br>' +
            '<br><strong>EFFECTS:</strong><br><li><strong>Power value (Kymanto):</strong> <div class="green">' +
            '+5</div></li>',
        );
        el('li', {}, () => {
          html('<strong>Cash (Kymanto):</strong>');
          el('div', { class: 'red' }, () => {
            text('-$');
            print(setup.formatNumber(s.pushcash));
          });
        });
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          s.faction.kymanto.power += 5;
          text(' ');
          s.faction.kymanto.money -= s.pushcash;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 7 && s.faction.bel.state >= 1) {
        if (s.pollapp === undefined) {
          s.pushcash = either(200000, 150000, 125000, 300000, 140000);
        }
        html(
          '<center><div class="tex18px"><strong>- PUSH FOR POWER (BELLEMME)! -</strong></div></center>' +
            '<div class="tex10px"><br></div> The Baron of Bellemme has recently acquired ',
        );
        if (s.randesc === 1) {
          text('thousands of acres of fertile lands ');
        }
        text(' ');
        if (s.randesc === 2) {
          text('a large batch of new slaves ');
        }
        text(' ');
        if (s.randesc === 3) {
          text('a company of soldiers');
        }
        text(' ');
        if (s.randesc === 4) {
          text('a squadron of dragoons');
        }
        html(
          ' in his attempt at dominating The North. <br><br><strong>EFFECTS:</strong><br><li><strong>' +
            'Power value (Bellemme):</strong> <div class="green">+5</div></li>',
        );
        if (s.randesc >= 3) {
          html('<li><strong>Soldiers (Bellemme):</strong> <div class="green">+500</div></li>');
        }
        el('li', {}, () => {
          html('<strong>Cash (Bellemme):</strong>');
          el('div', { class: 'red' }, () => {
            text('-$');
            print(setup.formatNumber(s.pushcash));
          });
        });
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          s.faction.bel.power += 5;
          text(' ');
          s.faction.bel.men += 500;
          text(' ');
          s.faction.bel.money -= s.pushcash;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 8) {
        if (s.pollapp === undefined) {
          s.pushcash = either(20000, 15000, 12500, 30000, 14000);
        }
        el('center', {}, () => {
          el('div', { class: 'tex18px' }, () => {
            el('strong', {}, () => {
              text('- PUSH FOR POWER (');
              show(s.serafort, '$serafort');
              text(')! -');
            });
          });
        });
        html('<div class="tex10px"><br></div> Major Valkess  ');
        if (s.randesc === 1) {
          text(
            "hired some extra mercenaries and defeated a roaming band of raiders hiding out in the deeper parts of Cole's Canyon.",
          );
        }
        text(' ');
        if (s.randesc === 2) {
          text("recently purchased a new set of modified armors that'll enhance her soldier's protection in combat.");
        }
        text(' ');
        if (s.randesc === 3) {
          text('recently made an upgrade to your military outpost.');
        }
        text(' ');
        if (s.randesc === 4) {
          text(
            'hired a large band of peasant mercenaries the other day and pushed back a group of hostile cultists from the ruins between Raikan and the Lakka Maar hotel.',
          );
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        el('li', {}, () => {
          el('strong', {}, () => {
            text('Power value (');
            show(s.serafort, '$serafort');
            text('):');
          });
          html('<div class="green">+3</div>');
        });
        el('li', {}, () => {
          el('strong', {}, () => {
            text('Cash (');
            show(s.serafort, '$serafort');
            text('):');
          });
          el('div', { class: 'red' }, () => {
            text('-$');
            print(setup.formatNumber(s.pushcash));
          });
        });
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          s.faction.warlord1.power += 3;
          text(' ');
          s.faction.warlord1.money -= s.pushcash;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 9 && s.faction.rebel.state >= 1) {
        html(
          '<center><div class="tex18px"><strong>- PUSH FOR POWER (REBELS)! -</strong></div></center>' +
            '<div class="tex10px"><br></div> The rebel army ',
        );
        if (s.randesc === 1) {
          text(
            'recently strengthened their ranks with a group belonging to a forbidden cult. They welcomed their new brothers and sisters with a lavish feast which sent a clear signal that the rebels are still a force to be reckoned with.',
          );
        }
        text(' ');
        if (s.randesc === 2) {
          text(
            'recently attacked a Skyguard outpost, killing several dozen men in an attempt to increase their realm of influence.',
          );
        }
        text(' ');
        if (s.randesc === 3) {
          text(
            'has recently executed a counteroffensive against a republic military facility, killing at least two dozen men and running away with several crates of NOS weaponry.',
          );
        }
        text(' ');
        if (s.randesc === 4) {
          text(
            'successfully conquered a small forest village that was earlier in the hands of the off-city republic militia. Their new sphere of influence has strengthened their power.',
          );
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Power value (Rebels):</strong> <div class="green">' +
            '+3</div></li>',
        );
        if (s.randesc === 2 || s.randesc === 3) {
          html('<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-24</div></li>');
        }
        text(' ');
        if (s.randesc === 1) {
          html('<li><strong>Fighters (Rebels):</strong> <div class="green">+50</div></li>');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          s.faction.rebel.power += 3;
          text(' ');
          if (s.randesc === 2 || s.randesc === 3) {
            s.faction.ikaanos.men -= 24;
            text(' ');
          }
          text(' ');
          if (s.randesc === 1) {
            text(' ');
            s.faction.rebel.men += 50;
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 10 && s.faction.viking.state >= 1) {
        html(
          '<center><div class="tex18px"><strong>- PUSH FOR POWER (AESIR TRIBE)! -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (s.randesc === 1) {
          if (s.weatherroll <= 6 && s.aesship !== undefined) {
            text(' Using their new powerful merchant vessel, ');
            show(s.aesship, '$aesship');
            text(
              ', the Aesirs of Myrdalen successfully attacked a small fleet of red river pirates, sailing away with both loot and slaves. ',
            );
            t.shipp = true;
          } else {
            text(
              'The Scandi tribes of Myrdalen performed an unexpected attack against a nearby bandit installment, killing over two dozen raiders. In true Viking spirit, they also conquered the base, annexing it to their claimed territories in Westside slums. ',
            );
          }
        }
        text(' ');
        if (s.randesc === 2) {
          if (s.weatherroll >= 5 && s.aesship !== undefined) {
            text("The Aesir's new armored merchant vessel, ");
            show(s.aesship, '$aesship');
            text(
              ', participated in an attack against a bandit settlement on the shores of Corazon earlier today. The Aesirs were victorious, sailing away with both loot and slaves. ',
            );
            t.shipp = true;
            text(' ');
          } else {
            text(
              "The Scandi population of Myrdalen have erected a new guard tower in the ruined districts between their home and Raikan. The expansion is frowned upon by the republic but there's nothing they can do about it right now.",
            );
          }
        }
        text(' ');
        if (s.randesc === 3) {
          text(
            'The Aesir warriors of Myrdalen went off-city and attacked a pestering bandit stronghold in the Red River basin, claiming both lands and heaps of gold.',
          );
        }
        text(' ');
        if (s.randesc === 4) {
          text(
            "A Scandi tribe from the forests has moved into Ikaanos, strengthening the influence of Myrdalen's able-bodied fighters.",
          );
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Power value (Aesir tribe):</strong>' +
            ' <div class="green">+3</div></li>',
        );
        if (s.randesc === 1 || s.randesc === 3) {
          html('<li><strong>Soldiers (Bandits):</strong> <div class="red">-24</div></li>');
        }
        text(' ');
        if (s.randesc === 2 && t.shipp !== true) {
          html('<li><strong>Money (Aesir tribe):</strong> <div class="red">-$10,000</div></li>');
        }
        text(' ');
        if (t.shipp === true) {
          html('<li><strong>Money (Aesir tribe):</strong> <div class="green">+$15,000</div></li>');
        }
        text(' ');
        if (s.randesc === 3) {
          html('<li><strong>Money (Aesir tribe):</strong> <div class="green">+$15,000</div></li>');
        }
        text(' ');
        if (s.randesc === 4) {
          html('<li><strong>Soldiers (Aesir tribe):</strong> <div class="green">+50</div></li>');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          s.faction.viking.power += 3;
          text(' ');
          if (s.randesc === 1 || s.randesc === 3) {
            s.faction.bandit.men -= 24;
            text(' ');
          }
          text(' ');
          if (s.randesc === 2 && t.shipp !== true) {
            text(' ');
            s.faction.viking.money -= 10000;
            text(' ');
          }
          text(' ');
          if (t.shipp === true) {
            text(' ');
            s.faction.viking.money += 15000;
            text(' ');
          }
          text(' ');
          if (s.randesc === 3) {
            text(' ');
            s.faction.viking.money += 15000;
            text(' ');
          }
          text(' ');
          if (s.randesc === 4) {
            text(' ');
            s.faction.viking.men += 50;
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 11 && t.ika.state >= 1) {
        if (s.pollapp === undefined) {
          s.pushcash = either(650000, 550000, 725000, 700000, 600000);
        }
        html(
          '<center><div class="tex18px"><strong>- NEW RECRUITS! -</strong></div></center><div class="tex10px">' +
            '<br></div> The Republic Army has received reinforcements  ',
        );
        if (s.randesc === 1) {
          text('from the off-city ranches surrounding Ikaanos. ');
        }
        text(' ');
        if (s.randesc === 2) {
          text('after hiring a gang of Scandi mercenaries');
          if (s.quest_dengi === 4) {
            text(' - more than willing to throw themselves in the frontlines against the dengis.');
          }
          text('.');
        }
        text(' ');
        if (s.randesc === 3) {
          text('from the military school in upper Westside.');
        }
        text(' ');
        if (s.randesc === 4) {
          text('rotating back from a fortress assignment. ');
          if (t.ika.control <= 19) {
            text('They couldn’t come at a better time.');
          }
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Power value (Ikaanos):</strong> <div class="green">' +
            '+15</div></li><li><strong>Soldiers (Ikaanos):</strong> <div class="green">+250</div></li>',
        );
        el('li', {}, () => {
          html('<strong>Cash (Ikaanos):</strong>');
          el('div', { class: 'red' }, () => {
            text('-$');
            print(setup.formatNumber(s.pushcash));
          });
        });
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.power += 15;
          text(' ');
          t.ika.money -= s.pushcash;
          text(' ');
          t.ika.men += 250;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 12) {
        if (s.pollapp === undefined) {
          s.pushcash = random(1, 5);
        }
        t.storm = true;
        s.weatherroll = 1;
        html(
          '<center><div class="tex18px"><strong>- HURRICANE -</strong></div></center><div class="tex10px"><br>' +
            '</div> A devastating hurricane has wreaked havoc  ',
        );
        if (s.randesc === 1) {
          text('along the Irendorian coastline, ravaging through at least a dozen villages. ');
        }
        text(' ');
        if (s.randesc === 2) {
          text('in northern Ikaanos, where it has laid waste to at least half a dozen villages.');
        }
        text(' ');
        if (s.randesc === 3) {
          text('in the Iredorian sea, causing giant swells to hit the beaches of Redhaven and The Docks.');
        }
        text(' ');
        if (s.randesc === 4) {
          text('in the southern parts of Ikaanos, where it has ripped through at least a dozen villages.');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        el('li', {}, () => {
          html('<strong>Prosperity (Ikaanos):</strong>');
          el('div', { class: 'red' }, () => {
            text('-');
            show(s.pushcash, '$pushcash');
          });
        });
        html('<li><strong>Weather conditions (Ikaanos):</strong> <div class="red">Storm</div></li><br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.prosp -= s.pushcash;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 13) {
        html(
          '<center><div class="tex18px"><strong>- CORRUPTED FESTIVITIES! -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (t.ika.corruption <= 10) {
          text('Despite the waves of purity moving through Ikaanos, a large number of socialites gathered today');
        } else {
          text('A large number of socialites gathered today');
        }
        text(' ');
        if (s.randesc === 1) {
          text('to celebrate Adonis – the god of pleasure and depravity. ');
        }
        text(' ');
        if (s.randesc === 2) {
          text(
            'in a spontaneous festival of depravity – with orgies, slave auctions and enough drinks to satisfy the entire population of Ikaanos.',
          );
        }
        text(' ');
        if (s.randesc === 3) {
          text(
            'at a location in Hamilton Square, where they arranged a large party full of orgies, drugs and spontaneous slave auctions.',
          );
        }
        text(' ');
        if (s.randesc === 4) {
          text('at a location on Emerald Island where they celebrated the gods of depravity with a number of orgies.');
        }
        html(
          ' This event has significantly increased the corruption of Ikaanian society.  <br><br><strong>' +
            'EFFECTS:</strong><br><li><strong>Corruption (Ikaanos):</strong> <div class="green">+5</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.corruption += 5;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 14) {
        html(
          '<center><div class="tex18px"><strong>- WAVES OF PURITY! -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (t.ika.corruption <= 10) {
          text(
            'Even if Ikaanos is almost purged of the depraved ways of old, the great church performed a series of actions today to further root out the evil that once festered in the magnificent city.',
          );
        } else {
          text(
            'In an attempt to purge Ikaanos of corruption, the great church performed a series of actions today – primarily directed against ',
          );
          if (s.randesc === 1) {
            text('orphanages selling children into slavery.');
          }
          text(' ');
          if (s.randesc === 2) {
            text('established slave masters enjoying the "sexual training" a bit too much.');
          }
          text(' ');
          if (s.randesc === 3) {
            text('underage prostitution.');
          }
          text(' ');
          if (s.randesc === 4) {
            text('vendors selling "filthy" literature.');
          }
          text(' ');
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Corruption (Ikaanos):</strong> <div class="red">' +
            '-5</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.corruption -= 5;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 15) {
        html(
          '<center><div class="tex18px"><strong>- CULTIST ACTIVITY! -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (s.randesc === 1) {
          text('The order of The Red Tide');
        }
        text(' ');
        if (s.randesc === 2) {
          text('The Yellow Queen');
        }
        text(' ');
        if (s.randesc === 3) {
          text('The Children of Ser-huggah');
        }
        text(' ');
        if (s.randesc === 4) {
          text('The Karlshamn raiders');
        }
        html(
          ' executed an offensive action against an off-city militia camp today, killing a dozen Skyguard troopers. <br>' +
            '<br><strong>EFFECTS:</strong><br><li><strong>Soldiers (Ikaanos):</strong> <div class="red">-12</div>' +
            '</li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.men -= 12;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 16) {
        html(
          '<center><div class="tex18px"><strong>- FOOD FOR THE MASSES! -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' In an unexpected surge of charity, the noble families of Ikaanos have distributed food and other necessities to the ',
        );
        if (t.ika.prosp >= 90) {
          text('last remaining poor families');
        } else {
          text('poor families');
        }
        html(
          ' of Ikaanos.  <br><br><strong>EFFECTS:</strong><br><li><strong>Prosperity (Ikaanos):</strong>' +
            ' <div class="green">+2</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.prosp += 2;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 17) {
        html(
          '<center><div class="tex18px"><strong>- DROUGHT! -</strong></div></center><div class="tex10px"><br>' +
            '</div>' +
            ' A local drought in the Red River basin has caused a shortage of food. Prices are expected to go up somewhat if the situation doesn’t improve within a week or two. <br>' +
            '<br><strong>EFFECTS:</strong><br><li><strong>Prosperity (Ikaanos):</strong> <div class="red">' +
            '-2</div></li>',
        );
        if (s.mch.yardslot9.type === 15 && s.quest_ave >= 3) {
          html('<li><strong>Field II (Zapin):</strong> <div class="red">-1</div></li>');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.prosp -= 2;
          text(' ');
          s.pollapp = 1;
          text(' ');
          if (s.mch.yardslot9.type === 15 && s.quest_ave >= 3) {
            text(' ');
            if (s.mch.yardslot9.type === 15 && s.mch.yardslot9.other2 >= 1) {
              s.mch.yardslot9.other2 -= 1;
            }
          }
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 18 && s.faction.bandit.men >= 1500) {
        html(
          '<center><div class="tex18px"><strong>- BANDIT ATTACK! -</strong></div></center><div class="tex10px">' +
            '<br></div> Earlier today, a fierce battle between bandits and republic soldiers took place  ',
        );
        if (s.randesc === 1) {
          text('at Fort Krishna');
        }
        text(' ');
        if (s.randesc === 2) {
          text('at Fort Vishnu');
        }
        text(' ');
        if (s.randesc === 3) {
          text('in the Red River basin');
        }
        text(' ');
        if (s.randesc === 4) {
          text('between Ikaanos and Lake City');
        }
        html(
          ' - with noticeable casualties on both sides. <br><br><strong>EFFECTS:</strong><br><li><strong>' +
            'Soldiers (Ikaanos):</strong> <div class="red">-10</div></li><li><strong>Fighters (Bandits):</strong>' +
            ' <div class="red">-10</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.men -= 10;
          text(' ');
          s.faction.bandit.men -= 10;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 19) {
        html(
          '<center><div class="tex18px"><strong>- SCANDINAVIAN MERCENARIES -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (s.faction.ikaanos.state === 1) {
          text('The Republic');
        } else {
          text('Marshal Ezra Waylen');
        }
        text(' has recruited a squadron of Scandinavian warriors to their ranks – hailing from  ');
        if (s.randesc === 1) {
          text('the renowned Wredén tribe outside Ikaanos.');
        }
        text(' ');
        if (s.randesc === 2) {
          text('the great Jokkmokk tribe of south Watery Eyes.');
        }
        text(' ');
        if (s.randesc === 3) {
          text('the large Haugen family from west Watery Eyes.');
        }
        text(' ');
        if (s.randesc === 4) {
          text("gode Hjalmarsson's own personal guard.");
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Soldiers (Ikaanos):</strong> <div class="green">' +
            '+60</div></li><li><strong>Money (Ikaanos):</strong> <div class="red">-$25,000</div></li><li><strong>' +
            'Warriors (Aesir tribe):</strong> <div class="red">-60</div></li><li><strong>' +
            'Money (Aesir tribe):</strong> <div class="green">+$25,000</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.men += 60;
          text(' ');
          t.ika.money -= 25000;
          text(' ');
          s.faction.viking.men -= 60;
          text(' ');
          s.faction.viking.money += 25000;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 20) {
        html(
          '<center><div class="tex18px"><strong>- COMPANY READY! -</strong></div></center><div class="tex10px">' +
            '<br></div>',
        );
        if (s.faction.ikaanos.state === 1) {
          text('The Republic');
        } else {
          text('Marshal Ezra Waylen');
        }
        text(' has acquired a group of soldiers from your military encampment in Marston Swamps  (');
        if (s.randesc === 1) {
          text('Echo II company');
        }
        if (s.randesc === 2) {
          text('Wargauss company');
        }
        if (s.randesc === 3) {
          text('Bravo company');
        }
        if (s.randesc === 4) {
          text('Hollow company');
        }
        text(' led by Sergeant ');
        if (s.descroll === 1) {
          text('Malcolm Haze');
        }
        if (s.descroll === 2) {
          text('Williams');
        }
        if (s.descroll === 3) {
          text('Richard Danforth');
        }
        if (s.descroll === 4) {
          text('Alan Withcroft');
        }
        html(
          '). <br><br><strong>EFFECTS:</strong><br><li><strong>Soldiers (Ikaanos):</strong> <div class="green">' +
            '+20</div></li><li><strong>Money (Ikaanos):</strong> <div class="red">-$15,000</div></li>',
        );
        el('li', {}, () => {
          el('strong', {}, () => {
            text('Soldiers (');
            show(s.serafort, '$serafort');
            text('):');
          });
          html('<div class="red">-20</div>');
        });
        el('li', {}, () => {
          el('strong', {}, () => {
            text('Money (');
            show(s.serafort, '$serafort');
            text('):');
          });
          html('<div class="green">+$15,000</div>');
        });
        html('<li><strong>My standing (Ikaanos):</strong> <div class="green">+1</div></li><br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.men += 20;
          text(' ');
          t.ika.money -= 15000;
          text(' ');
          s.faction.warlord1.men -= 20;
          text(' ');
          s.faction.warlord1.money += 15000;
          text(' ');
          t.ika.standing += 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 21) {
        if (s.pollapp === undefined) {
          s.pushcash = either(2, 1, 1, 3, 2);
        }
        html(
          '<center><div class="tex18px"><strong>- PREACHING THE TRUE WAYS! -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' An unsanctioned priest belonging to The Moon Religion has lashed out against the depraved ',
        );
        if (s.randesc === 1) {
          text('use of child slaves in Ikaanos');
        }
        text(' ');
        if (s.randesc === 2) {
          text('doings of slave masters when training their slaves');
        }
        text(' ');
        if (s.randesc === 3) {
          text('culture surrounding floor crawlers and gritter slaves');
        }
        text(' ');
        if (s.randesc === 4) {
          text('orgies rumored to take place up at The Mastersphere');
        }
        html(
          " - which has had a small but noticeable effect on the city's Corruption. <br><br><strong>" +
            'EFFECTS:</strong><br>',
        );
        el('li', {}, () => {
          html('<strong>Corruption (Ikaanos):</strong>');
          el('div', { class: 'red' }, () => {
            text('-');
            show(s.pushcash, '$pushcash');
          });
        });
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.corruption -= s.pushcash;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 22) {
        if (s.pollapp === undefined) {
          s.pushcash = either(3, 1, 2, 3, 4);
        }
        html(
          '<center><div class="tex18px"><strong>- SCANDAL! -</strong></div></center><div class="tex10px"><br>' +
            '</div>' +
            ' A prominent professor belonging to The Academy has recently been exposed in a scandalous affair involving ',
        );
        if (s.descroll === 1) {
          text('a set of dildos');
        }
        text(' ');
        if (s.descroll === 2) {
          text('a large sum of money');
        }
        text(' ');
        if (s.descroll === 3) {
          text('a bondage chamber');
        }
        text(' ');
        if (s.descroll === 4) {
          text('his daughter');
        }
        text(' and ');
        if (s.randesc === 1) {
          text('the young daughter of another professor.');
        }
        text(' ');
        if (s.randesc === 2) {
          text('the wife of another professor.');
        }
        text(' ');
        if (s.randesc === 3) {
          text("the death of another professor's daughter.");
        }
        text(' ');
        if (s.randesc === 4) {
          text('the daughter of the esteemed Professor Wolf.');
        }
        html(
          " Nothing more needs to be said – gossips about the details are all over Ikaanos, leaving permanent scars on the academy's good standing. <br>" +
            '<br><strong>EFFECTS:</strong><br><li><strong>Power value (Academy):</strong> <div class="red">' +
            '-2</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          s.faction.his.power -= 2;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 23) {
        html(
          '<center><div class="tex18px"><strong>- STATE CORRUPTION -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (t.ika.state === 1) {
          text(" Despite Chancellor Mordecai's reforms, the great republic is still slowly rotting from the inside. ");
        }
        text(' ');
        if (t.ika.state === 2) {
          text(' Even the Third Republic has begun to rot from the inside. ');
        }
        html(
          ' Large amounts of money have found its way to the pockets of powerful men and women sitting in the council instead of being spent on social reforms or an upgraded military.  <br>' +
            '<br><strong>EFFECTS:</strong><br><li><strong>Power Value (Ikaanos):</strong> <div class="red">' +
            '-5</div></li><li><strong>Prosperity (Ikaanos):</strong> <div class="red">-1</div></li><li><strong>' +
            'Money (Ikaanos):</strong> <div class="red">-$1,000,000</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.power -= 5;
          text(' ');
          t.ika.prosp -= 1;
          text(' ');
          t.ika.money -= 1000000;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 24) {
        html(
          '<center><div class="tex18px"><strong>- SPONSORED FESTIVAL! -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (t.ika.state === 1) {
          text(
            ' Chancellor Mordecai has demanded a series of lavish festivals to be held all over Ikaanos – with parades honoring the soldiers of The Border Wars, The Second Republic\'s reforms and the spirit of "freedom" that is Ikaanos\' insignia.  ',
          );
        }
        text(' ');
        if (t.ika.state === 2) {
          text(' ');
          if (s.npc.av11.likesadist <= 39) {
            text(
              " Chancellor Aria Bianchi has ordered the celebration of the rebel alliance's victory over The Second Republic, which has spurred a series of festivals in the more civilized parts of Ikaanos. ",
            );
          } else {
            text(
              ' Chancellor Bianchi has ordered a festival to be held; honoring Adonis, the official saint of The Republic, with a decree that encourages the people of Ikaanos to "not hold back on anything".  ',
            );
            t.corfest = true;
            text(' ');
          }
          text(' ');
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="green">' +
            '+1</div></li>',
        );
        el('li', {}, () => {
          html('<strong>Corruption (Ikaanos):</strong>');
          el('div', { class: 'green' }, () => {
            if (t.corfest === true) {
              text('+3');
            } else {
              text('+1');
            }
          });
        });
        html('<li><strong>Money (Ikaanos):</strong> <div class="red">-$500,000</div></li><br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control += 1;
          text(' ');
          t.ika.corruption += 1;
          text(' ');
          if (t.corfest === true) {
            t.ika.corruption += 2;
          }
          text(' ');
          t.ika.money -= 500000;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 25) {
        html(
          '<center><div class="tex18px"><strong>- JUSTICE STRIKES! -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (t.ika.state === 1) {
          html(
            ' Several prominent men accused of supporting the Aria Bianchi rebellion have been publicly executed or sentenced to several life-times of slavery.  <br>' +
              '<br> The senate hopes that the harshness will smother any further thoughts of rebellion. ',
          );
        }
        text(' ');
        if (t.ika.state === 2) {
          text(' ');
          if (s.npc.av11.likesadist <= 39) {
            text(
              ' Aria Bianchi has personally ordered a group of depraved Spheremasters to be publicly executed on Hamilton Square for their century-spanning crimes against the children of Ikaanos. ',
            );
          } else {
            text(
              ' In a recent display of power, Chancellor Bianchi held a public court against a number of prominent Spheremasters – especially those who didn’t surrender to The Third Republic. The Spheremasters received a permanent house-arrest sentence while their youngest daughters were forced to enter life-long contracts of sexual slavery at various depraved establishments in Ikaanos. ',
            );
            t.corfest = true;
            text(' ');
          }
          text(' ');
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="green">' +
            '+2</div></li>',
        );
        if (t.corfest === true) {
          html('<li><strong>Corruption (Ikaanos):</strong> <div class="green">+3</div></li>');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control += 2;
          text(' ');
          if (t.corfest === true) {
            t.ika.corruption += 3;
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 26) {
        html(
          '<center><div class="tex18px"><strong>- FOR THE PEOPLE! -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (t.ika.state === 1) {
          text(' ');
          if (t.ika.control <= 19) {
            text(
              ' To stave off the rampant lawlessness in Ikaanos, Chancellor Mordecai has grabbed farmlands and sold off ranches to the northern provinces, investing the revenue in more soldiers and improved defenses.   ',
            );
          } else {
            text(
              ' To strengthen the security of the Ikaanian people, Chancellor Mordecai has invested a large amount of money in new defenses and additional soldiers. ',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ika.state === 2) {
          text(' ');
          if (t.ika.control <= 19) {
            text(
              " To deal with the rampart lawlessness in Ikaanos, Chancellor Aria Bianchi has sold off state-owned farmlands to Lake City's private entrepreneurs and invested this one-time revenue in better defenses and more soldiers.  ",
            );
          } else {
            text(
              " Chancellor Aria has invested in improved defenses and hired more soldiers to guard the outskirts of Ikaanos, hoping it'll strengthen the security of the Ikaanian people.  ",
            );
          }
          text(' ');
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Power Value (Ikaanos):</strong> <div class="green">' +
            '+5</div></li><li><strong>Soldiers (Ikaanos):</strong> <div class="green">+300</div></li>',
        );
        if (t.ika.control <= 19) {
          html('<li><strong>Prosperity (Ikaanos):</strong> <div class="red">-3</div></li>');
        } else {
          html('<li><strong>Money (Ikaanos):</strong> <div class="red">-$1,000,000</div></li>');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.power += 5;
          text(' ');
          t.ika.men += 300;
          text(' ');
          if (t.ika.control <= 19) {
            text(' ');
            t.ika.prosp -= 3;
            text(' ');
          } else {
            text(' ');
            t.ika.money -= 1000000;
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 27) {
        if (s.pushcash === undefined) {
          s.pushcash = either(25, 60, 34, 20, 80, 20, 25, 29);
        }
        html(
          '<center><div class="tex18px nouppercut"><strong>- VOLUNTEERS -</strong></div></center>' +
            '<div class="tex10px"><br></div> A company of soldiers from ',
        );
        if (s.randesc === 1) {
          text('The Brotherhood');
        }
        text(' ');
        if (s.randesc === 2) {
          text('The Volkmar Corp.');
        }
        text(' ');
        if (s.randesc === 3) {
          text('Ikaanos Victorae');
        }
        text(' ');
        if (s.randesc === 4) {
          text('The Crimson Sunlight');
        }
        html(' have joined The Republic army, for the service of mankind. <br><br><strong>EFFECTS:</strong><br>');
        el('li', {}, () => {
          html('<strong>Soldiers (Ikaanos):</strong>');
          el('div', { class: 'green' }, () => {
            text('+');
            show(s.pushcash, '$pushcash');
          });
        });
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.men += s.pushcash;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 28) {
        html(
          '<center><div class="tex18px"><strong>- GOOD HARVEST -</strong></div></center><div class="tex10px">' +
            '<br></div> The recent harvest from ',
        );
        if (s.randesc === 1) {
          text('Lake City district');
        }
        text(' ');
        if (s.randesc === 2) {
          text("Drifter's Canyon");
        }
        text(' ');
        if (s.randesc === 3) {
          text("Feeder's Canyon");
        }
        text(' ');
        if (s.randesc === 4) {
          text('The Flatlands');
        }
        text(' was way over expectations! The surplus has benefited all classes of The Ikaanian Colony. ');
        if (t.ika.state === 2) {
          text(' ');
          if (s.npc.av11.likesadist <= 79) {
            text(' ');
          } else {
            text(
              ' Chancellor Aria Bianchi has also ordered a lavish harvest festival, adorned by nakedness and depravity, to celebrate this occasion. ',
            );
            t.corfest = true;
            text(' ');
          }
          text(' ');
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Prosperity (Ikaanos):</strong> <div class="green">' +
            '+3</div></li>',
        );
        if (t.corfest === true) {
          html(
            '<li><strong>Corruption (Ikaanos):</strong> <div class="green">+3</div></li><li><strong>' +
              'Money (Ikaanos):</strong> <div class="red">-$300,000</div></li>',
          );
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.prosp += 3;
          text(' ');
          if (t.corfest === true) {
            t.ika.corruption += 3;
            t.ika.money -= 300000;
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 29) {
        html(
          '<center><div class="tex18px"><strong>- GOOD TIMES -</strong></div></center><div class="tex10px"><br>' +
            '</div> Humanity has recently surprised itself ',
        );
        if (s.randesc === 1) {
          text('by coming together against the threats surrounding their colony.');
        }
        text(' ');
        if (s.randesc === 2) {
          text('by showing a surprising number of merciful acts.');
        }
        text(' ');
        if (s.randesc === 3) {
          text('by letting bygones be bygones.');
        }
        text(' ');
        if (s.randesc === 4) {
          text('with a number of unrelated acts of kindness.');
        }
        html(
          " It's not a society-changing event, but still enough to make a small contribution toward a better place for Earth's lost children. <br>" +
            '<br><strong>EFFECTS:</strong><br><li><strong>Prosperity (Ikaanos):</strong> <div class="green">' +
            '+1</div></li><li><strong>Control (Ikaanos):</strong> <div class="green">+1</div></li><li><strong>' +
            'Corruption (Ikaanos):</strong> <div class="red">-1</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.prosp += 1;
          text(' ');
          t.ika.control += 1;
          text(' ');
          t.ika.corruption -= 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 30) {
        if (s.pushcash === undefined) {
          s.pushcash = random(1, 100);
        }
        if (t.ika.state === 1) {
          s.pushcash -= 50;
        }
        if (t.ika.state === 2) {
          s.pushcash -= s.npc.av11.willpower;
        }
        if (s.pollapp === undefined) {
          text(' ');
          if (s.pushcash >= 1) {
            text(' ');
            t.ika.control -= 1;
            text(' ');
          } else {
            text(' ');
            t.ika.control += 1;
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- POLITICAL TURMOIL -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' A series of unfortunate events have led to a political fragmentation within ',
        );
        if (t.ika.state === 1) {
          text('The Republic');
        } else {
          text('the newfound republic');
        }
        text('. ');
        if (t.ika.state === 1) {
          text(' ');
          if (s.pushcash >= 1) {
            html(
              '<br><br>' +
                " These incidents have exposed the weaknesses of the Ikaanian state, much to its enemies' joy. ",
            );
          } else {
            html(
              '<br><br><div class="green">' +
                ' Fortunately, Chancellor Mordecai succeeds in squashing the sinister forces trying to overthrow him, which has strengthened his power.</div>',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ika.state === 2) {
          text(' ');
          if (s.pushcash >= 1) {
            text(
              " Unfortunately, Chancellor Bianchi's power is not enough to squelch the sinister forces working against her, which has exposed several weaknesses in the Ikaanian government.  ",
            );
          } else {
            html(
              '<br><br><div class="green">' +
                'Chancellor Bianchi succeeds in suppressing the sinister forces working against her, which has further strengthened her influence over the colony.</div>',
            );
          }
          text(' ');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.pushcash >= 1) {
          html('<li><strong>Control (Ikaanos):</strong> <div class="red">-1</div></li>');
        } else {
          html('<li><strong>Control (Ikaanos):</strong> <div class="green">+1</div></li>');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 31) {
        if (s.pollapp === undefined) {
          s.pushcash = either(1, 1, 1, 1, 3);
        }
        html(
          '<center><div class="tex18px"><strong>- ART EXHIBITION -</strong></div></center><div class="tex10px">' +
            '<br></div>',
        );
        if (t.ika.corruption <= 9) {
          text('Despite the brooding times of purity, a depraved live art exhibition ');
        } else {
          text('Under the support of the renowned ');
          if (t.ika.state === 2) {
            text('ex-');
          }
          text('Spheremaster ');
          if (s.descroll === 1) {
            text('Daniel Adler');
          }
          if (s.descroll === 2) {
            text('Lucas Hemming');
          }
          if (s.descroll >= 3) {
            text('Coraz Lustig');
          }
          text(', a depraved live-art exhibition');
        }
        text(' ');
        if (s.randesc === 1) {
          text('glorifying the sexual relationship between students and teachers at Whitehaven Academy');
        }
        text(' ');
        if (s.randesc === 2) {
          text('depicting the art of training young females into obedient cock worshippers');
        }
        text(' ');
        if (s.randesc === 3) {
          text('glorifying the ways of baroness Molly Paine');
        }
        text(' ');
        if (s.randesc === 4) {
          text('glorifying the bondage and flagellation skills of famous slave trainers');
        }
        html(' has taken place in a well-known building on Emerald Island. <br><br><strong>EFFECTS:</strong><br>');
        el('li', {}, () => {
          html('<strong>Corruption (Ikaanos):</strong>');
          el('div', { class: 'green' }, () => {
            text('+');
            show(s.pushcash, '$pushcash');
          });
        });
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.corruption += s.pushcash;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 32) {
        html(
          '<center><div class="tex18px"><strong>- MARSTON FORT! -</strong></div></center><div class="tex10px">' +
            '<br></div>',
        );
        if (t.marseffect === true && s.pushcash === undefined) {
          text(' ');
          s.pushcash = 1;
          text(' ');
        }
        if (t.marseffect !== true && s.pushcash === undefined) {
          text(' ');
          s.pushcash = 2;
          text(' ');
        }
        if (s.pushcash === 1) {
          text(' A company of soldiers from ');
          if (s.randesc === 1) {
            text('the nearest Skyguard outpost');
          }
          text(' ');
          if (s.randesc === 2) {
            if (s.quest_sera >= 7) {
              text('from ');
              show(s.serafort, '$serafort');
            } else {
              text('a nearby mercenary outpost');
            }
          }
          text(' ');
          if (s.randesc === 3) {
            text('a local trade guild');
          }
          text(' ');
          if (s.randesc === 4) {
            text('a powerful magnate');
          }
          text(' has taken out the remaining raiders occupying Marston Fort! ');
        }
        text(' ');
        if (s.pushcash === 2) {
          html('A gang of raiders have conquered the old fortress in Marston Avenue! <br><br>');
          if (s.randesc === 1) {
            html(
              "It's the <strong>Hessian Crew</strong>" +
                ' – known for performing cruel rape sprees and tormenting easy targets that they catch in their sphere of control.',
            );
          }
          text(' ');
          if (s.randesc === 2) {
            html(
              'It\'s freebooters from the <strong>"Hide Your Daughters Crew"</strong>' +
                ' – known for abducting and raping young urchin girls.',
            );
          }
          text(' ');
          if (s.randesc === 3) {
            html(
              'The new occupants hail from <strong>The Lonely Rangers Company</strong>' +
                ' – consisting of expert marksmen who once took out an entire Skyguard fortress.',
            );
          }
          text(' ');
          if (s.randesc === 4) {
            html(
              'The new occupants belong to a faction calling themselves <strong>The Red Tide</strong>' +
                '. People are advised to stay away until the local government can deal with this menace.',
            );
          }
          text(' ');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.pushcash === 1) {
          html(
            '<li><strong>Control (Ikaanos):</strong> <div class="green">+1</div></li><li><strong>' +
              'Fighters (Bandits):</strong> <div class="red">-20</div></li>',
          );
        }
        text(' ');
        if (s.pushcash === 2) {
          html('<li><strong>Control (Ikaanos):</strong> <div class="red">-2</div></li>');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.pushcash === 1) {
            text(' ');
            t.ika.control += 1;
            text(' ');
            s.faction.bandit.men -= 20;
            text(' ');
            delete s.marsband1;
            delete s.marsband2;
            delete s.marsband3;
            delete s.marsband4;
            delete s.marstonwall;
            text(' ');
            delete s.marschar;
            text(' ');
          }
          text(' ');
          if (s.pushcash === 2) {
            text(' ');
            t.ika.control -= 2;
            text(' ');
            s.marsband1 = 1;
            s.marsband2 = 1;
            s.marsband3 = 1;
            text('  ');
            s.marsband4 = 1;
            s.marstonwall = 1000;
            text(' ');
            if (s.days >= 400 || s.diff >= 3) {
              s.marstonwall = 1300;
            }
            text(' ');
            s.marschar = s.randesc;
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 33) {
        html(
          '<center><div class="tex18px"><strong>- FORT STOKKE -</strong></div></center><div class="tex10px">' +
            '<br></div>',
        );
        if (t.stokkeeffect === true && s.pushcash === undefined) {
          text(' ');
          s.pushcash = 1;
          text(' ');
        }
        if (t.stokkeeffect !== true && s.pushcash === undefined) {
          text(' ');
          s.stokkechar = random(1, 8);
          text(' ');
          s.pushcash = 2;
          text(' ');
        }
        if (s.pushcash === 1) {
          text(' A company of soldiers from ');
          if (s.randesc === 1) {
            text('the nearest Skyguard outpost');
          }
          text(' ');
          if (s.randesc === 2) {
            if (s.quest_sera >= 7) {
              text('from ');
              show(s.serafort, '$serafort');
            } else {
              text('a nearby mercenary outpost');
            }
          }
          text(' ');
          if (s.randesc === 3) {
            text('a local trade guild');
          }
          text(' ');
          if (s.randesc === 4) {
            text('a powerful magnate');
          }
          text(' has taken out the remaining raiders occupying Fort Stokke! ');
        }
        text(' ');
        if (s.pushcash === 2) {
          html('A gang of raiders have conquered the city fortress in Stokke Hills! <br><br>');
          if (s.stokkechar === 1) {
            html(
              'The new bandits belonging to the <strong>Bearole Company</strong>' +
                ' – a collection of lowlife freebooters who rape, pillage and murder everything they can lay their hands on.',
            );
          }
          text(' ');
          if (s.stokkechar === 2) {
            html(
              'The new occupants belong to the <strong>Celior looters</strong>' +
                ", who're a feared force beyond the Kahill plateau to the west.",
            );
          }
          text(' ');
          if (s.stokkechar === 3) {
            html(
              'The new occupants hail from <strong>Los Bichos Locos</strong>' +
                ' – one of the few remaining neo-Mexican cartels that formed on Raana right after The Severance.',
            );
          }
          text(' ');
          if (s.stokkechar === 4) {
            text(
              "The new occupants are just an odd collection of riffraffs that shouldn't offer any serious resistance to a well-armed force. ",
            );
          }
          text(' ');
          if (s.stokkechar === 5) {
            html(
              "The stronghold's new occupants swear allegiance to the infamous Aesir <strong>" +
                'Vetlanda Tribe</strong>.',
            );
          }
          text(' ');
          if (s.stokkechar === 6) {
            html(
              'The new occupants belong to the <strong>Stryker Squad</strong>' +
                ' – a notorious gang of mercenaries known for their use of high-tech weaponry.',
            );
          }
          text(' ');
          if (s.stokkechar === 7) {
            html(
              "The stronghold's new occupants are known as <strong>The Tempest</strong>" +
                ' – a well-equipped company that are best left alone.',
            );
          }
          text(' ');
          if (s.stokkechar === 8) {
            html(
              'The new occupants belong to the infamous <strong>Sacra gang</strong>' +
                ' – known for their cruelty and zealous anarchistic beliefs.',
            );
          }
          text(' ');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.pushcash === 1) {
          html(
            '<li><strong>Control (Ikaanos):</strong> <div class="green">+1</div></li><li><strong>' +
              'Fighters (Bandits):</strong> <div class="red">-25</div></li>',
          );
        }
        text(' ');
        if (s.pushcash === 2) {
          html('<li><strong>Control (Ikaanos):</strong> <div class="red">-1</div></li>');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.pushcash === 1) {
            text(' ');
            t.ika.control += 1;
            text(' ');
            s.faction.bandit.men -= 25;
            text(' ');
            delete s.stokkeband1;
            delete s.stokkeband2;
            delete s.stokkeband3;
            delete s.stokkeband4;
            delete s.stokkeband5;
            delete s.stokkewall;
            text(' ');
            delete s.stokkechar;
            text(' ');
          }
          text(' ');
          if (s.pushcash === 2) {
            text(' ');
            t.ika.control -= 1;
            text(' ');
            s.stokkeband1 = 1;
            s.stokkeband2 = 1;
            s.stokkeband3 = 1;
            s.stokkeband4 = 1;
            text('  ');
            s.stokkeband5 = 1;
            s.stokkewall = 700;
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 34) {
        if (s.redtidewar === undefined) {
          s.redtidewar = 0;
        }
        if (s.pushcash === undefined) {
          s.pushcash = either(1, 2);
          s.redtidewar += 1;
          if (t.ika.control >= 50) {
            s.pushcash = either(1, 2, 2);
          }
        }
        el('center', {}, () => {
          el('div', { class: 'tex18px' }, () => {
            el('strong', {}, () => {
              text('- ');
              if (s.redtidewar === 1) {
                text('THE RED TIDE RISES!');
              } else {
                text(' THE RED CAMPAIGN (');
                show(s.redtidewar, '$redtidewar');
                text('/7)');
              }
              text(' -');
            });
          });
        });
        html('<div class="tex10px"><br></div>');
        if (s.redtidewar === 1) {
          html(
            " The Oracle of The Red Tide has determined it's time for the crimson warriors to claim what's rightfully theirs – by declaring war against the state of Ikaanos! <br>" +
              '<div class="tex6px"><br></div>',
          );
          if (s.pushcash === 1) {
            html(
              'The Red Tide <div class="red">successfully conquered</div>' +
                ' a fortress a day or two ago, with catastrophic losses for the republic. May The Moons save us!',
            );
          } else {
            html(
              '<div class="green">Fortunately,</div>' +
                ' the republic repelled the crimson guard north of Fort Krishna, which robbed them from the element of surprise.',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 2) {
          html(
            ' The war between The Red Tide and The Republic of Ikaanos has intensified lately, culminating in the storming of <em>' +
              'Fort Vishnu.</em> ',
          );
          if (s.pushcash === 1) {
            html(
              '<div class="red">Unfortunately,</div>' +
                ' the crimson guard managed to burn the entire base to the ground, inflicting catastrophic losses on the republic army, while also cutting their control of the north.',
            );
          } else {
            html(
              'The republic army <div class="green">successfully repelled</div>' +
                ' the sword-wielding crimson guard, however, without suffering any major casualties.',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 3) {
          text(
            ' The crimson guard has lately lashed out against troop and merchant transports around Kingsport, forcing a nearby garrison to head out and try to hunt them down. ',
          );
          if (s.pushcash === 1) {
            html(
              '<div class="red">Unfortunately,</div>' +
                " The Republic's attempt at thwarting the guerilla warfare fails, causing massive losses in both men and valuable goods.",
            );
            s.redthw = 1;
            text(' ');
          } else {
            html(
              '<div class="green">The Two Moons</div>' +
                ' are smiling over Ikaanos, however, as the garrison, led by Captain Roman Bellevue, pinpoints the crimson camp and transforms it into gravel with his artillery cannons. ',
            );
            s.redthw = 0;
            text(' ');
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 4) {
          text(' ');
          if (s.redthw === 1) {
            text(
              'In an attempt to further cripple the north after defeating the Kingsport garrison, the Crimson Guard recently attacked a nearby military outpost.',
            );
          } else {
            text(
              "In an attempt to retake the initiative after getting hammered to pieces by The Republic's artillery, the Crimson Guard recently attacked a military outpost ten miles west of Kingsport.",
            );
          }
          text(' ');
          if (s.pushcash === 1) {
            html(
              '<div class="red">Sadly,</div>' +
                ' the attack went over expectations, dealing a deadly blow to the northern army.',
            );
          } else {
            html(
              '<div class="green">Thankfully,</div>' +
                ' the republic forces were more ready than ever this time and successfully gunned down the crimson attack before it even reached the outer walls.',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 5) {
          text(
            ' In a grand attempt at grabbing their "sacred" capital, Kingsport Township, the Crimson Guard recently amassed a huge army of fighters and stormed the city.  ',
          );
          if (s.pushcash === 1) {
            s.redthw = 3;
            html(
              '<div class="red">Tragically,</div>' +
                ' the city fell after just a 12-hour siege. The mayor of Kingsport surrendered to The Red Warlord, who is now in control of the entire north.',
            );
          } else {
            html(
              '<div class="green">Thankfully,</div>' +
                ' a recently installed system of mortars and artillery cannons grinded down most of the crimson guard before they reached the walls, forcing them to flee back to a their camp south of Fort Vishnu.',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 6) {
          text(' ');
          if (s.redthw === 3) {
            text(
              'The Chancellor recently announced that Kingsport is getting liberated, just a couple of hours before a 5,000 men strong army of republic soldiers stormed the city.',
            );
          } else {
            text(
              'In a last attempt at eradicating The Red Tide, a large, war-torn republic army recently made an assault at the crimson military camp south of Fort Vishnu.',
            );
          }
          text(' ');
          if (s.pushcash === 1) {
            text(' ');
            if (s.redthw === 3) {
              html(
                '<div class="red">Unfortunately,</div>' +
                  ' the attack was repelled, causing massive losses to the republic army.',
              );
              s.redend = 6;
            } else {
              html(
                '<div class="red">Despite overwhelming odds</div>' +
                  ' the republic army met strong resistance from guerilla soldiers, suffering massive casualties before reaching a military camp that had already been abandoned. ',
              );
              s.redend = 7;
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (s.redthw === 3) {
              html(
                '<div class="green">The Republic scored a great victory</div>' +
                  ' and managed to free the township after two days of fighting. ',
              );
              s.redend = 8;
              text(' ');
            } else {
              html(
                '<div class="green">The attack was very successful</div>' +
                  ", much thanks to the massive amount of artillery that thwarted most of what remained of the Crimson Guard's military power. ",
              );
              s.redend = 9;
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 7) {
          text(' ');
          if (s.redend === 6) {
            html(
              '<div class="red">The Fall of the North!</div><br><br>' +
                'The Republic and The Red Tide has entered a cease-fire, with The Republic admitting the loss of Kingsport to the Crimson Guard. ',
            );
          }
          text(' ');
          if (s.redend === 7) {
            html(
              '<div class="green">PEACE!</div><br><br>' +
                ' The Republic and The Red Tide, both weary from war, recently entered a state of cease-fire. The war seems to be over for now!',
            );
          }
          text(' ');
          if (s.redend === 8) {
            html(
              '<div class="green">VICTORY!</div><br><br>' +
                ' After the liberation of Kingsport, The Red Tide slowly began to diminish, now being no more than a backwater cult. The war is officially over! ',
            );
          }
          text(' ');
          if (s.redend === 9) {
            html(
              '<div class="green">PEACE!</div><br><br>' +
                " After the Crimson Guard's defeat at Mount Govinda, little remains of The Red Tide, whose power has dwindled. The war is over!",
            );
          }
          text(' ');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.redtidewar === 1) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="red">-25 </div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (The Red Tide):</strong> <div class="red">-35 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-5 </div></li>',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 2) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-350 </div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="red">-450 </div></li><li><strong>' +
                'Control (Ikaanos):</strong> <div class="red">-5 </div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (The Red Tide):</strong> <div class="red">-50 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-15 </div></li>',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 3) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-100 </div></li><li><strong>' +
                'Prosperity (Ikaanos):</strong> <div class="red">-5 </div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (The Red Tide):</strong> <div class="red">-120 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-20 </div></li>',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 4) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-450 </div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="red">-45 </div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (The Red Tide):</strong> <div class="red">-70 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-5 </div></li>',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 5) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-1250 </div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="red">-2500</div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (The Red Tide):</strong> <div class="red">-750 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-25 </div></li>',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 6) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-1600 </div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="red">-2000 </div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (The Red Tide):</strong> <div class="red">-1250 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Soldiers (Ikaanos):</strong> <div class="red">-1000 </div></li>',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 7) {
          text('  ');
          if (s.redend === 6) {
            html(
              '<li><strong>Power value (Ikaanos):</strong> <div class="red">-2000 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="green">+2000 </div></li>',
            );
          }
          text(' ');
          if (s.redend === 7) {
            html(
              '<li><strong>Power value (Ikaanos):</strong> <div class="green">+1500 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-1000 </div></li>',
            );
          }
          text(' ');
          if (s.redend === 8) {
            html(
              '<li><strong>Power value (Ikaanos):</strong> <div class="green">+2500 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-2000 </div></li>',
            );
          }
          text(' ');
          if (s.redend === 9) {
            html(
              '<li><strong>Power value (Ikaanos):</strong> <div class="green">+300 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-2000 </div></li>',
            );
          }
          text(' ');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.redtidewar === 1) {
            text('  ');
            if (s.pushcash === 1) {
              text(' ');
              t.ika.men -= 250;
              text(' ');
              t.ika.control -= 0;
              text(' ');
              t.ika.power -= 5;
              text(' ');
            } else {
              text(' ');
              s.faction.warlord2.power -= 5;
              text(' ');
              s.faction.warlord2.men -= 35;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.redtidewar === 2) {
            text('  ');
            if (s.pushcash === 1) {
              text(' ');
              t.ika.men -= 350;
              text(' ');
              t.ika.control -= 5;
              text(' ');
              t.ika.power -= 450;
              text(' ');
            } else {
              text(' ');
              s.faction.warlord2.power -= 15;
              text(' ');
              s.faction.warlord2.men -= 45;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.redtidewar === 3) {
            text('  ');
            if (s.pushcash === 1) {
              text(' ');
              t.ika.men -= 100;
              text(' ');
              t.ika.prosp -= 5;
              text(' ');
            } else {
              text(' ');
              s.faction.warlord2.power -= 20;
              text(' ');
              s.faction.warlord2.men -= 120;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.redtidewar === 4) {
            text('  ');
            if (s.pushcash === 1) {
              text(' ');
              t.ika.men -= 450;
              text(' ');
              t.ika.power -= 45;
              text(' ');
            } else {
              text(' ');
              s.faction.warlord2.power -= 5;
              text(' ');
              s.faction.warlord2.men -= 70;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.redtidewar === 5) {
            text('  ');
            if (s.pushcash === 1) {
              text(' ');
              t.ika.men -= 1250;
              text(' ');
              t.ika.power -= 2500;
              text(' ');
            } else {
              text(' ');
              s.faction.warlord2.power -= 25;
              text(' ');
              s.faction.warlord2.men -= 750;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.redtidewar === 6) {
            text('  ');
            if (s.pushcash === 1) {
              text(' ');
              t.ika.men -= 1600;
              text(' ');
              t.ika.power -= 2000;
              text(' ');
            } else {
              text(' ');
              s.faction.warlord2.power -= 250;
              text(' ');
              s.faction.warlord2.men -= 1250;
              text(' ');
              t.ika.men -= 1000;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.redtidewar === 7) {
            text('  ');
            if (s.redend === 6) {
              text(' ');
              t.ika.power -= 2000;
              text(' ');
              s.faction.warlord2.power += 2000;
              text(' ');
            }
            text(' ');
            if (s.redend === 7) {
              text(' ');
              t.ika.power += 1500;
              text(' ');
              s.faction.warlord2.power -= 1000;
              text(' ');
            }
            text(' ');
            if (s.redend === 8) {
              text(' ');
              t.ika.power += 2500;
              text(' ');
              s.faction.warlord2.power -= 2000;
              text(' ');
            }
            text(' ');
            if (s.redend === 9) {
              text(' ');
              t.ika.power += 300;
              text(' ');
              s.faction.warlord2.power -= 2000;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 35) {
        html(
          '<center><div class="tex18px"><strong>- FOR THE REPUBLIC -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (t.ika.state === 1) {
          text('Chancellor Adler');
        }
        text(' ');
        if (t.ika.state === 2) {
          text('Chancellor Bianchi');
        }
        html(' has decided on some society-changing investments. <br><br>');
        if (t.ika.state === 1) {
          text(' ');
          if (s.randesc === 1) {
            if (t.ika.corruption >= 50) {
              text("A new correctional facility for disobedient girls has been built in one of Ikaanos' districts.");
              s.descroll3 = 1;
              text(' ');
            } else {
              text('A new orphanage has been built in Westside.');
            }
          }
          text(' ');
          if (s.randesc === 2) {
            text('Middle-class schools around Ikaanos have had their tech upgraded.');
          }
          text(' ');
          if (s.randesc === 3) {
            text("A new hospital has been built in one of Ikaanos' poorer districts.");
          }
          text(' ');
          if (s.randesc === 4) {
            text('The medical facility in Emerald City has been granted a huge tech upgrade.');
          }
          text(' ');
        }
        text(' ');
        if (t.ika.state === 2) {
          text(' ');
          if (s.randesc === 1) {
            if (s.npc.av11.likesadist >= 50) {
              text(
                'Over two dozen new "shame-poles" have been built in Hamilton, Westside and Emerald Island, where slave owners can freely punish their naked slaves.',
              );
              s.descroll3 = 1;
              text(' ');
            } else {
              text('Two new orphanages have been established in Westside slums!');
            }
          }
          text(' ');
          if (s.randesc === 2) {
            if (s.npc.av11.likesadist >= 50) {
              html("A new <em>Park of Pleasure</em> has been established in one of Ikaanos' safe districts!");
              s.descroll3 = 1;
              text(' ');
            } else {
              text('A new school for pre-teen kids have been built in the poorer parts of Westside.');
            }
          }
          text(' ');
          if (s.randesc === 3) {
            text('A new hospital has been erected in Procoms!');
          }
          text(' ');
          if (s.randesc === 4) {
            text("A new school has been built in one of Ikaanos' safe districts.");
          }
          text(' ');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.descroll3 === 1) {
          html('<li><strong>Corruption (Ikaanos):</strong> <div class="green">+1</div></li>');
        }
        html(
          '<li><strong>Control (Ikaanos):</strong> <div class="green">+1</div></li><li><strong>' +
            'Money (Ikaanos):</strong> <div class="red">-$150,000</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.money -= 150000;
          text(' ');
          t.ika.control += 1;
          text(' ');
          if (s.descroll3 === 1) {
            t.ika.corruption += 1;
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 36) {
        if (s.pollapp === undefined) {
          s.pushcash = either(4, 5, 4, 2, 8);
        }
        html(
          '<center><div class="tex18px"><strong>- RELIGIOUS PERSECUTION -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (s.randesc === 1) {
          text(
            'The Christians of Ikaanos has recently been subjected to unsanctioned persecutions by "hostile" elements. ',
          );
        }
        text(' ');
        if (s.randesc === 2) {
          text(
            "The vulnerable part of The Aesir Tribe, the wives and daughters of Odin's warriors, have recently been subjected to persecutions by sub-cults belonging to The Brotherhood of Ryzan.",
          );
        }
        text(' ');
        if (s.randesc === 3) {
          text('The Muslims of Ikaanos have recently faced a backlash from one of their opponents.');
        }
        text(' ');
        if (s.randesc === 4) {
          if (t.ika.state === 1) {
            text(
              'A large group of The Cult of The Elder has been expelled from a city district after being charged with "society-disturbing" crimes in a sham trial.',
            );
          } else {
            text(
              "Chancellor Bianchi recently ordered a strike against a hostile cult that has festered in Ikaanos' backwater districts.",
            );
          }
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.randesc === 1) {
          el('li', {}, () => {
            html('<strong>Power value (Christianity):</strong>');
            el('div', { class: 'red' }, () => {
              if (s.faction.christian.power >= 100) {
                text('-10');
              } else {
                text('-0');
              }
            });
          });
        }
        text(' ');
        if (s.randesc === 2) {
          html('<li><strong>Power value (Aesir Tribe):</strong> <div class="red">-10</div></li>');
        }
        text(' ');
        if (s.randesc === 3) {
          html('<li><strong>Power value (Islam):</strong> <div class="red">-10</div></li>');
        }
        text(' ');
        if (s.randesc === 4) {
          el('li', {}, () => {
            if (t.ika.state === 1) {
              html('<strong>Power value (Cult of The Elder):</strong><div class="red">-10</div>');
            } else {
              html('<strong>Control (Ikaanos)</strong>: <div class="green">+1</div>');
            }
          });
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.randesc === 1 && s.faction.christian.power >= 100) {
            s.faction.christian.power -= 10;
          }
          text(' ');
          if (s.randesc === 2) {
            s.faction.viking.power -= 10;
          }
          text(' ');
          if (s.randesc === 3) {
            s.faction.muslim.power -= 10;
          }
          text(' ');
          if (s.randesc === 1) {
            if (t.ika.state === 1) {
              s.faction.elder.power -= 10;
            } else {
              t.ika.control += 1;
            }
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 37) {
        html(
          '<center><div class="tex18px"><strong>- POLITICAL SCANDAL! -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (t.ika.state === 1) {
          text(' ');
          if (s.randesc === 1) {
            text(
              'Rumors about Mordecai Adler and his participation in sadistic orgies have put a dent in the "pure" shimmer surrounding the great Chancellor.',
            );
          }
          text(' ');
          if (s.randesc === 2) {
            text(
              'Rumors regarding certain legal benefits to certain great houses have caused an uproar in the senate, forcing ',
            );
            if (s.adlers >= 1) {
              text('Hawaii ');
            } else {
              text('Mordecai');
            }
            text(" Adler to reveal The Republic's inner finances.");
          }
          text(' ');
          if (s.randesc === 3) {
            text(
              "Rumors regarding one of Mordecai Adler's daughters, Montana, and her participation in the rebellion, have tarnished the good name of our Chancellor. ",
            );
          }
          text(' ');
          if (s.randesc === 4) {
            if (s.weatherroll >= 4) {
              text(
                "The Chancellor's disinherited son, Kansas Adler, has been caught in yet another denaar-prostitution-illegal slave ring, which has tarnished his father's good name again.",
              );
            } else {
              text(
                'One of Mordecai Adler\'s most prominent sons, Texas "Tex" Adler, is rumored to have conducted business with Neo-Mexican street gangs in Westside Downs. The Senate has openly, although politely, accused Mordecai Adler of nepotism.',
              );
            }
          }
          text(' ');
        }
        text(' ');
        if (t.ika.state === 2) {
          text(' ');
          if (s.npc.av11.likesadist >= 50) {
            text(' ');
            if (s.randesc === 1) {
              text(
                'Rumors about Chancellor Bianchi\'s participation in lesbian orgies, including all the dirty details about what she did to a group of young, female slaves, have damaged the "pure" shimmer surrounding her legend.',
              );
            }
            text(' ');
            if (s.randesc === 2) {
              text(
                'The seriousness of Chancellor Bianchi has been questioned when it was revealed that she carried a large butt plug during the last senate session.',
              );
            }
            text(' ');
            if (s.randesc === 3) {
              text(
                'Chancellor Bianchi has been caught orally servicing an aging senator, in an effort to get his vote for an upcoming session. This has caused other senators to question her integrity.',
              );
            }
            text(' ');
            if (s.randesc === 4) {
              text(
                'Chancellor Bianchi has yet again been subjected to rumors about her participation in a sadistic orgy, where she herself played the victim. This has questioned her suitability to act as Chancellor, especially as some of the participants supposedly were senators. ',
              );
            }
            text(' ');
          } else {
            text(' ');
            if (s.npc.av11.willpower >= 50) {
              text(' ');
              if (s.randesc === 1) {
                text(
                  'Chancellor Bianchi has been caught tunneling goods out to old rebel fortresses, while also questioning the loyalty of The Space Marines. The military reacted quickly, questioning her own loyalty to the recently formed Third Republic.',
                );
              }
              text(' ');
              if (s.randesc === 2) {
                text(
                  "The senate has reacted strongly against Chancellor Bianchi's recent appointments to vacant senate seats – as most of the new senates were old rebel fighters from her private guard.",
                );
              }
              text(' ');
              if (s.randesc === 3) {
                text(
                  'The senate has recently questioned Aria Bianchi\'s negotiations with "The Enemy" – The Kingdom of David, accusing her of diminishing the power of Ikaanos by doing so.',
                );
              }
              text(' ');
              if (s.randesc === 4) {
                html(
                  'Bianchi has held another private meeting with hostile cultist leaders, This has caused an uproar in the senate, whose official line toward discredited religious factions is still <em>' +
                    'Annihilation</em>.',
                );
              }
              text(' ');
            } else {
              text(' ');
              t.nocor = true;
              text(' ');
              if (s.randesc === 1) {
                text(
                  "The senate has once again questioned Aria Bianchi's weak mind and her inability to get things done, saying that she's relying too much on her advisors. ",
                );
              }
              text(' ');
              if (s.randesc === 2) {
                text(
                  "The senate has banned two of Aria Bianchi's trusted advisors, saying that she puts too much trust in people who are not officially part of the High Republic.",
                );
              }
              text(' ');
              if (s.randesc === 3) {
                html(
                  "Questions have been raised regarding Aria Bianchi's state finances, especially the amount of cash she's tunneling to old advisors, such as <strong>" +
                    'yourself.</strong>',
                );
              }
              text(' ');
              if (s.randesc === 4) {
                text(
                  'Aria Bianchi, whose timid WILLPOWER isn’t doing her any good, had a panic attack earlier today while addressing the senate. This has questioned her suitability to govern the state of Ikaanos.',
                );
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (t.nocor !== true) {
          html('<li><strong>Corruption (Ikaanos):</strong> <div class="green">+1</div></li>');
        }
        html('<li><strong>Control (Ikaanos):</strong> <div class="red">-1</div></li><br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control -= 1;
          text(' ');
          if (t.nocor !== true) {
            t.ika.corruption += 1;
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 38) {
        html(
          '<center><div class="tex18px"><strong>- STRANGE TIMES -</strong></div></center><div class="tex10px">' +
            '<br></div>',
        );
        if (s.randesc === 1) {
          text(
            'Something strange appeared over the dark skies of Ikaanos tonight – some say it was an alien vessel, while others are sure it was just a meteor. The two-minute-long show has caused some serious unrest in either case.',
          );
        }
        text(' ');
        if (s.randesc === 2) {
          text(
            'A horde of strange-looking men, with howling voices and dried-up skin stretching over their bones, roamed the streets of Westside tonight, causing troublesome rumors about "the end of humanity". The fact that the group was neutralized by black-ops space marines didn’t help putting the rumors to rest.',
          );
        }
        text(' ');
        if (s.randesc === 3) {
          text(
            'An unnatural number of people in the Westside-Marston-Raikan belt have experienced strange nightmares two days in a row, featuring throbbing masses of darkness, covered in thousands of sharp-teethed mouths and gleaming, alien eyes. ',
          );
        }
        text(' ');
        if (s.randesc === 4) {
          text(
            'A peculiar humming noise has recently been heard in the southern parts of Ikaanos. It sounds like its coming from below; from the very core of Raana. This has recently caused distress and disturbed the sleep for hundreds of people in the affected area.',
          );
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="red">' +
            '-1</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control -= 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 39) {
        if (s.remspace === undefined) {
          s.remspace = 9;
        }
        if (s.remfusion === undefined) {
          s.remfusion = 9;
        }
        if (s.spherehp === undefined) {
          s.spherehp = 920;
        }
        if (s.pushcash === undefined) {
          s.pushcash = random(1, 10);
          text(' ');
          if (s.pushcash === 1 && s.remspace <= 2) {
            s.pushcash = 7;
          }
          text(' ');
          if (s.pushcash === 2 && s.remfusion <= 2) {
            s.pushcash = 7;
          }
          text(' ');
          if (s.pushcash === 1) {
            s.remspace -= 1;
          }
          text(' ');
          if (s.pushcash === 2) {
            s.remfusion -= 1;
          }
          text(' ');
          if (s.pushcash >= 7) {
            s.spherehp -= 1;
          }
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- TECH BREAKDOWN -</strong></div></center><div class="tex10px">' +
            '<br></div>',
        );
        if (s.pushcash === 1) {
          html(
            '<div class="red">NEWS ALERT!</div><br>' +
              ' One of the few remaining space shuttles going to and from The Mastersphere has recently crashed  ',
          );
          if (s.randesc === 1) {
            text('in the Irendorian sea.');
          }
          text(' ');
          if (s.randesc === 2) {
            text('on the plains just north of Ikaanos.');
          }
          text(' ');
          if (s.randesc === 3) {
            text('during takeoff!');
          }
          text(' ');
          if (s.randesc === 4) {
            text('during a botched landing!');
          }
          html('<br><br><strong>Remaining space shuttles:</strong> ');
          show(s.remspace, '$remspace');
          text(' ');
        }
        text(' ');
        if (s.pushcash === 2) {
          html(
            '<div class="red">NEWS ALERT!</div><br>' +
              ' A medium-sized fusion power plant has recently collapsed after three centuries of service.  <br>' +
              '<br><strong>Remaining fusion power plants:</strong> ',
          );
          show(s.remfusion, '$remfusion');
          text(' ');
        }
        text(' ');
        if (s.pushcash === 3) {
          text(
            'A 320-year-old mainframe computer cataloging books at The Academy has recently shut down, causing a massive disturbance in the work of Ikaanos learned elite.',
          );
        }
        text(' ');
        if (s.pushcash === 4) {
          text(
            "One of House Teresto's Great Servers has recently shut down, which has slightly weakened the processing power of The Grid.",
          );
        }
        text(' ');
        if (s.pushcash === 5) {
          text(
            "A failing power surge from Ikaanos' fusion plants has recently caused a wide range of short-circuits and massive digital corruption.",
          );
        }
        text(' ');
        if (s.pushcash === 6) {
          text(
            'Aging communication devices have recently caused issues in the northern forts, which had to rely solely on written messages delivered by horse.',
          );
        }
        text(' ');
        if (s.pushcash >= 7) {
          html(
            "The Mastersphere's hull integrity has slightly decreased due to age deterioration. <br><br><strong>" +
              'Mastersphere hull integrity:</strong> ',
          );
          show(s.spherehp, '$spherehp');
          text('/1,000 ');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.pushcash <= 6) {
          html('<li><strong>Control (Ikaanos):</strong> <div class="red">-1</div></li>');
        } else {
          html('<li><strong>None.</strong></li>');
        }
        text(' ');
        if (s.pushcash === 2) {
          html('<li><strong>Prosperity (Ikaanos):</strong> <div class="red">-1</div></li>');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control -= 1;
          text(' ');
          if (s.pushcash === 2) {
            t.ika.prosp -= 1;
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 40 || s.pollroll === 41) {
        if (s.pollapp === undefined) {
          text(' ');
          s.pushcash = either(3, 1, 2, 3, 4);
          text(' ');
          if (t.ika.state === 2) {
            s.ariadesc = random(1, 5);
          }
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- NEW DECREE -</strong></div></center><div class="tex10px"><br>' +
            '</div>',
        );
        if (s.faction.ikaanos.state === 1) {
          text('  Our honorable ');
          if (s.adlers >= 1) {
            text('Interim Chancellor Hawaii Adler');
          } else {
            text('Chancellor Mordecai Adler');
          }
          text(' of The Second Republic ');
          if (s.randesc === 1) {
            text(
              "has recently announced a set of new laws that'll benefit the spreading of The Moon Church in Ikaanos.",
            );
          }
          text(' ');
          if (s.randesc === 2) {
            text(
              'has recently decided to raise taxes to strengthen the resistance against what he calls "domestic threats".',
            );
          }
          text(' ');
          if (s.randesc === 3) {
            text('has recently established a new military base in the provinces bordering the enemies of Ikaanos.');
          }
          text(' ');
          if (s.randesc === 4) {
            text(
              'has recently ordered a local agrarian "collectivization" to increase the prosperity of his city – to the dismay of hundreds of established peasant farms.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.faction.ikaanos.state === 2) {
          text('  The honorable Chancellor Aria Bianchi of The Third Republic   ');
          if (s.ariadesc === 1) {
            if (s.npc.av11.likesadist <= 39) {
              text(
                'has recently declared a ban on a wide range of so called "corrupted" literature, in an effort to fight the depravity of her great city.',
              );
            } else {
              text(
                "has decided to found a school for young women, where they'll be taught valuable lessons on how to please their future husbands and be of use to their household.",
              );
            }
          }
          text(' ');
          if (s.ariadesc === 2) {
            text(
              "has decided to form a new squadron of soldiers consisting of old rebel fighters, hoping that they'll help tightening the grip over the lawless parts of the realm.",
            );
          }
          text(' ');
          if (s.ariadesc === 3) {
            if (s.npc.av11.likesadist >= 40) {
              text(
                'has decided to invest a considerable sum of money in festivals, slave projects and other pro-corruption institutions.',
              );
            } else {
              text('has decided to offer a great amount of food to the masses of Ikaanos – ');
              if (t.ika.prosp >= 40) {
                text("ensuring the city's continued");
              } else {
                text("trying to raise the city's");
              }
              text(' prosperity.');
            }
          }
          text(' ');
          if (s.ariadesc === 4) {
            text(
              'has recently announced a state-run "to the masses" event that she hopes will give Ikaanos a cultural, economic and social boost. ',
            );
            if (s.npc.av11.likesadist >= 60) {
              s.descroll = 2;
            }
          }
          text(' ');
          if (s.ariadesc === 5) {
            if (s.npc.av11.likesadist <= 14 && s.npc.av11.willpower >= 15) {
              text(
                'has proclaimed a new decree that gives extended rights to the lower classes in Ikaanos, including slaves.',
              );
            } else {
              text("has recently declared a new decree that boosts the military power of Ikaanos' grand army.");
            }
          }
          text(' ');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (t.ika.state === 1) {
          text(' ');
          if (s.randesc === 1) {
            html('<li><strong>Power value (CTM):</strong> <div class="green">+15</div></li>');
            el('li', {}, () => {
              html('<strong>Power value (Catholic):</strong>');
              el('div', { class: 'red' }, () => {
                if (s.faction.christian.power >= 25) {
                  text('-5');
                } else {
                  text('-0');
                }
              });
            });
            html(
              '<li><strong>Power value (Islam):</strong> <div class="red">-5</div></li><li><strong>' +
                'Power value (Elder Cult):</strong> <div class="red">-5</div></li>',
            );
          }
          text(' ');
          if (s.randesc === 2) {
            html(
              '<li><strong>Prosperity (Ikaanos):</strong> <div class="red">-4</div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="green">+5</div></li><li><strong>' +
                'Money (Ikaanos):</strong> <div class="green">+$100,000</div></li>',
            );
          }
          text(' ');
          if (s.randesc === 3) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="green">+280</div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="green">+5</div></li><li><strong>' +
                'Money (Ikaanos):</strong> <div class="red">-$100,000</div></li>',
            );
          }
          text(' ');
          if (s.randesc === 4) {
            html(
              '<li><strong>Control (Ikaanos):</strong> <div class="red">-4</div></li><li><strong>' +
                'Prosperity (Ikaanos):</strong> <div class="green">+4</div></li>',
            );
          }
          html('<br>');
          if (s.pollapp === undefined) {
            text(' ');
            if (s.randesc === 1) {
              text(' ');
              s.faction.moon.power += 15;
              text(' ');
              s.faction.elder.power -= 5;
              text(' ');
              s.faction.muslim.power -= 5;
              text(' ');
              if (s.faction.christian.power >= 25) {
                s.faction.christian.power -= 5;
              }
              text(' ');
            }
            text(' ');
            if (s.randesc === 2) {
              if (s.extratax >= 0) {
                s.extratax += 2;
              }
              t.ika.prosp -= 4;
              t.ika.power += 5;
              t.ika.money += 100000;
            }
            text(' ');
            if (s.randesc === 3) {
              text('  ');
              t.ika.men += 280;
              text(' ');
              t.ika.power += 5;
              text(' ');
              t.ika.money -= 100000;
              text(' ');
            }
            text(' ');
            if (s.randesc === 4) {
              text(' ');
              t.ika.prosp += 4;
              t.ika.control -= 4;
              text(' ');
            }
            text(' ');
            s.pollapp = 1;
            text(' ');
          }
        }
        text(' ');
        if (t.ika.state === 2) {
          text(' ');
          if (s.ariadesc === 1) {
            if (s.npc.av11.likesadist <= 39) {
              html('<li><strong>Corruption (Ikaanos):</strong> <div class="red">-2</div></li>');
            } else {
              html(
                '<li><strong>Corruption (Ikaanos):</strong> <div class="green">+2</div></li><li><strong>' +
                  'Money (Ikaanos):</strong> <div class="red">-$32,000</div></li>',
              );
            }
          }
          text(' ');
          if (s.ariadesc === 2) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="green">+280</div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="green">+5</div></li><li><strong>' +
                'Money (Ikaanos):</strong> <div class="red">-$100,000</div></li>',
            );
          }
          text(' ');
          if (s.ariadesc === 3) {
            text(' ');
            if (s.npc.av11.likesadist >= 40) {
              html(
                '<li><strong>Corruption (Ikaanos):</strong> <div class="green">+3</div></li><li><strong>' +
                  'Money (Ikaanos):</strong> <div class="red">-$70,000</div></li>',
              );
            } else {
              html(
                '<li><strong>Prosperity (Ikaanos):</strong> <div class="green">+6</div></li><li><strong>' +
                  'Money (Ikaanos):</strong> <div class="red">-$200,000</div></li>',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.ariadesc === 4) {
            el('li', {}, () => {
              html('<strong>Corruption (Ikaanos):</strong> ');
              if (s.descroll <= 2) {
                el('div', { class: 'green' }, () => {
                  text('+');
                  show(s.pushcash, '$pushcash');
                });
              } else {
                el('div', { class: 'red' }, () => {
                  text('-');
                  show(s.pushcash, '$pushcash');
                });
              }
            });
            el('li', {}, () => {
              html('<strong>Prosperity (Ikaanos):</strong>');
              el('div', { class: 'green' }, () => {
                text('+');
                show(s.pushcash, '$pushcash');
              });
            });
            html('<li><strong>Money (Ikaanos):</strong> <div class="red">-$40,000</div></li>');
          }
          text(' ');
          if (s.ariadesc === 5) {
            text(' ');
            if (s.npc.av11.likesadist <= 14 && s.npc.av11.willpower >= 15) {
              html('<li><strong>Liberty (Ikaanos):</strong> <div class="green">+1</div></li>');
            } else {
              html(
                '<li><strong>Power (Ikaanos):</strong> <div class="green">+20</div></li><li><strong>' +
                  'Money (Ikaanos):</strong> <div class="red">-$50,000</div></li>',
              );
            }
            text(' ');
          }
          html('<br>');
          if (s.pollapp === undefined) {
            text(' ');
            if (s.ariadesc === 1) {
              if (s.npc.av11.likesadist <= 39) {
                text(' ');
                t.ika.corruption -= 2;
                text(' ');
              } else {
                t.ika.corruption += 2;
                t.ika.money -= 32000;
              }
            }
            text(' ');
            if (s.ariadesc === 2) {
              text(' ');
              t.ika.men += 280;
              t.ika.power += 5;
              t.ika.money -= 100000;
            }
            text(' ');
            if (s.ariadesc === 3) {
              text(' ');
              if (s.npc.av11.likesadist >= 40) {
                text(' ');
                t.ika.corruption += 3;
                t.ika.money -= 70000;
                text(' ');
              } else {
                t.ika.prosp += 6;
                t.ika.money -= 200000;
              }
            }
            text(' ');
            if (s.ariadesc === 4) {
              text(' ');
              if (s.descroll <= 2) {
                text(' ');
                t.ika.corruption += s.pushcash;
              } else {
                t.ika.corruption -= s.pushcash;
              }
              t.ika.money -= 40000;
              t.ika.prosp += s.pushcash;
            }
            text(' ');
            if (s.ariadesc === 5) {
              if (s.npc.av11.likesadist <= 14 && s.npc.av11.willpower >= 15) {
                if (t.ika.lib <= 99) {
                  t.ika.lib += 1;
                }
              } else {
                t.ika.money -= 50000;
                t.ika.power += 20;
              }
            }
            text(' ');
            s.pollapp = 1;
            text(' ');
          }
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 42 || s.pollroll === 43) {
        if (s.pushcash === undefined) {
          s.pushcash = either(4, 5, 6, 12, 25, 6, 5, 8, 10);
          s.randesc = random(1, 7);
        }
        html(
          '<center><div class="tex18px"><strong>- DOMESTIC TROUBLE -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (s.randesc === 1) {
          if (s.faction.viking.state >= 1) {
            text(
              'The Aesir tribe has lost both influence and warriors after clashing against their enemies. May Odin welcome the brave men who perished in battle!',
            );
          } else {
            s.randesc = 2;
          }
        }
        text(' ');
        if (s.randesc === 2) {
          if (s.faction.muslim.state >= 1) {
            text(
              "The Muslims have clashed against cultists and lost a great deal of power and men in urban skirmishes. Allah Akbar! Death to Allah's enemies!",
            );
          } else {
            s.randesc = 3;
          }
        }
        text(' ');
        if (s.randesc === 3) {
          if (s.faction.bel.state >= 1) {
            text('House Bellemme has been ambushed by raiders, leaving several elite soldiers dead.');
          } else {
            s.randesc = 4;
          }
        }
        text(' ');
        if (s.randesc === 4) {
          if (s.faction.cyker.state >= 1) {
            text('House Cyker has suffered both influence and men in a recent ambush in Westside!');
          } else {
            s.randesc = 5;
          }
        }
        text(' ');
        if (s.randesc === 5) {
          if (s.faction.christian.state >= 1) {
            text(
              "God's chosen people have recently suffered casualties while doing missionary work in The Badlands further up north. ",
            );
          } else {
            s.randesc = 6;
          }
        }
        text(' ');
        if (s.randesc === 6) {
          if (s.faction.elder.state >= 1) {
            text(
              'The Davidian army has suffered casualties while patrolling the borders between Ikaanos and The Kingdom. ',
            );
          } else {
            s.randesc = 7;
          }
        }
        text(' ');
        if (s.randesc === 7) {
          if (s.faction.moon.state >= 1) {
            text(
              'The Great Moon Church has recently suffered casualties after a cowardly ambush, while the good priests of the moons performed missionary work in The Badlands.',
            );
          } else {
            s.randesc = 8;
          }
        }
        text(' ');
        if (s.randesc === 8) {
          text(
            "The Republic has suffered casualties after a terrorist attack against one of Skyguard's city-based outposts. ",
          );
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.randesc === 1) {
          html('<li><strong>Power value (Aesir tribe):</strong> <div class="red">-2</div></li>');
          el('li', {}, () => {
            html('<strong>Warriors (Aesir tribe):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
        }
        text(' ');
        if (s.randesc === 2) {
          html('<li><strong>Power value (Muslims):</strong> <div class="red">-2</div></li>');
          el('li', {}, () => {
            html('<strong>Warriors (Muslims):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
        }
        text(' ');
        if (s.randesc === 3) {
          html('<li><strong>Power value (Bellemme):</strong> <div class="red">-2</div></li>');
          el('li', {}, () => {
            html('<strong>Cavalrymen (Bellemme):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
        }
        text(' ');
        if (s.randesc === 4) {
          html('<li><strong>Power value (Cyker):</strong> <div class="red">-2</div></li>');
          el('li', {}, () => {
            html('<strong>Soldiers (Cyker):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
        }
        text(' ');
        if (s.randesc === 5) {
          html('<li><strong>Power value (Christians):</strong> <div class="red">-2</div></li>');
          el('li', {}, () => {
            html('<strong>Soldiers (Christians):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
        }
        text(' ');
        if (s.randesc === 6) {
          html('<li><strong>Power value (Davidians):</strong> <div class="red">-2</div></li>');
          el('li', {}, () => {
            html('<strong>Warriors (Davidians):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
        }
        text(' ');
        if (s.randesc === 7) {
          html('<li><strong>Power value (CTM):</strong> <div class="red">-3</div></li>');
          el('li', {}, () => {
            html('<strong>Red Guards (CTM):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
        }
        text(' ');
        if (s.randesc === 8) {
          html('<li><strong>Power value (Ikaanos):</strong> <div class="red">-2</div></li>');
          el('li', {}, () => {
            html('<strong>Soldiers (Ikaanos):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.randesc === 1) {
            s.faction.viking.power -= 2;
            s.faction.viking.men -= s.pushcash;
          }
          text(' ');
          if (s.randesc === 2) {
            s.faction.muslim.power -= 2;
            s.faction.muslim.men -= s.pushcash;
          }
          text(' ');
          if (s.randesc === 3) {
            s.faction.bel.power -= 2;
            s.faction.bel.men -= s.pushcash;
          }
          text(' ');
          if (s.randesc === 4) {
            s.faction.cyker.power -= 2;
            s.faction.cyker.men -= s.pushcash;
          }
          text(' ');
          if (s.randesc === 5) {
            s.faction.christian.power -= 2;
            text(' ');
            if (s.faction.christian.men >= 30) {
              s.faction.christian.men -= s.pushcash;
            }
            text(' ');
          }
          text(' ');
          if (s.randesc === 6) {
            s.faction.elder.power -= 2;
            s.faction.elder.men -= s.pushcash;
          }
          text(' ');
          if (s.randesc === 7) {
            s.faction.moon.power -= 3;
            s.faction.moon.men -= s.pushcash;
          }
          text(' ');
          if (s.randesc === 8) {
            s.faction.ikaanos.power -= 2;
            s.faction.ikaanos.men -= s.pushcash;
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll >= 44 && s.pollroll <= 48) {
        if (s.pollapp === undefined) {
          s.pushcash = either(1000000, 1200000, 1250000, 1000000, 950000);
        }
        html(
          '<center><div class="tex18px"><strong>- URGENT DIRECTIVE -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (t.ika.state === 1) {
          html(
            " Chancellor Mordecai has summoned the senate and proposed urgent investments to stave off the rampant anarchy that's currently festering in Ikaanos. <br>" +
              '<br><strong>Details:</strong>  ',
          );
          if (s.randesc === 1) {
            text('Arms, fortifications and repaired artillery.');
          }
          text(' ');
          if (s.randesc === 2) {
            text('50,000 NOS tendstims brought down from the Mastersphere.');
          }
          text(' ');
          if (s.randesc === 3) {
            text('Upgrading and merging Skyguard soldiers into the Marine Corps.');
          }
          text(' ');
          if (s.randesc === 4) {
            text('One new ethanol-powered troop transport.');
          }
          text(' ');
        }
        text(' ');
        if (t.ika.state === 2) {
          html(
            " Chancellor Aria Bianchi has ordered new investments to stave off the rampant lawlessness that's currently festering in Ikaanos. <br>" +
              '<br><strong>Details:</strong> ',
          );
          if (s.randesc === 1) {
            text('Cleaning and repairing 5,000 confiscated automatic rifles.');
          }
          text(' ');
          if (s.randesc === 2) {
            text('Forming alliances with tribal warlords in the outskirts.');
          }
          text(' ');
          if (s.randesc === 3) {
            text('Paying off bandit thugs and forming alliances with raiders.');
          }
          text(' ');
          if (s.randesc === 4) {
            text('Building new city fortifications.');
          }
          text(' ');
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="green">' +
            '+3</div></li>',
        );
        el('li', {}, () => {
          html('<strong>Money (Ikaanos):</strong>');
          el('div', { class: 'red' }, () => {
            text('-$');
            print(setup.formatNumber(s.pushcash));
          });
        });
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control += 3;
          text(' ');
          t.ika.money -= s.pushcash;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll >= 49 && s.pollroll <= 50) {
        if (s.pollapp === undefined) {
          s.pushcash = either(700, 120, 125, 75, 300);
        }
        html(
          '<center><div class="tex18px"><strong>- REBEL ATTACK! -</strong></div></center><div class="tex10px">' +
            '<br></div>',
        );
        if (s.randesc === 1) {
          text(
            '"The Swallow\'s creed!" A large band of rebels assaulted a military base in the north earlier this week, causing massive losses for The Republic Army.',
          );
        }
        text(' ');
        if (s.randesc === 2) {
          text(
            'A large troop transport heading north was assaulted earlier today, resulting in massive losses for The Republic Army.',
          );
        }
        text(' ');
        if (s.randesc === 3) {
          text(
            'A botched attempt at defeating a rebel outpost led to a counterattack, with massive losses for The Republic as a result.',
          );
        }
        text(' ');
        if (s.randesc === 4) {
          text(
            'The Republic lost many brave soldiers today, as an organized rebel attack struck against a large base in the Celior region.',
          );
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br> • <strong>Control (Ikaanos):</strong><div class="red">-2</div>' +
            '<br> • <strong>Soldiers (Ikaanos):</strong>',
        );
        el('div', { class: 'red' }, () => {
          text('-');
          print(setup.formatNumber(s.pushcash));
        });
        html('<br> • <strong>Men (Rebels):</strong><div class="red">-25</div><br><br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control -= 2;
          text(' ');
          t.ika.men -= s.pushcash;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll >= 51 && s.pollroll <= 52) {
        if (s.pollapp === undefined) {
          s.pushcash = either(20, 20, 15, 65, 40);
        }
        html(
          '<center><div class="tex18px"><strong>- REBELS UNDER ATTACK! -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (s.randesc === 1) {
          text(
            'A band of rebel fighters ended up in an ambush earlier today, resulting in massive casualties. Many rebel women were also captured and immediately sentenced to a lifetime of floor crawler servitude.',
          );
        }
        text(' ');
        if (s.randesc === 2) {
          text(
            'A fierce battle took place today as heavily armed republic forces attacked a rebel outpost. Many rebel fighters were killed in the assault.',
          );
        }
        text(' ');
        if (s.randesc === 3) {
          text(
            'A large band of rebels walked into a trap earlier this week as they attempted an attack against Fort Kakka in the Celior region.',
          );
        }
        text(' ');
        if (s.randesc === 4) {
          text(
            'A company of Space Marines surprised a rebel camp earlier this week, capturing hundreds of children and women who were immediately sentenced to a life time of slavery.',
          );
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br> • <strong>Control (Ikaanos):</strong><div class="green">' +
            '+2</div><br> • <strong>Men (Rebels):</strong>',
        );
        el('div', { class: 'red' }, () => {
          text('-');
          print(setup.formatNumber(s.pushcash));
        });
        html('<br> • <strong>Soldiers (Ikaanos):</strong><div class="red">-30</div><br><br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control += 2;
          text(' ');
          t.ika.men -= 30;
          text(' ');
          s.faction.rebel.men -= s.pushcash;
          text(' ');
          if (s.randesc === 1 && s.sats !== undefined) {
            s.sats.crystal += 2;
            text(' ');
            s.sats.fem += 10;
            text(' ');
          }
          text(' ');
          if (s.randesc === 2 && s.sats !== undefined) {
            s.sats.crystal += 2;
            text(' ');
            s.sats.male += 20;
            text(' ');
          }
          text(' ');
          if (s.randesc === 4 && s.sats !== undefined) {
            s.sats.crystal += 10;
            text(' ');
            s.sats.fem += 10;
            text(' ');
            s.sats.watery += 10;
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 53) {
        html(
          '<center><div class="tex18px"><strong>- CONSOLIDATION -</strong></div></center><div class="tex10px">' +
            '<br></div>',
        );
        if (s.randesc === 1) {
          html(
            'The Academy of Whitehaven has "annexed" another minor school, adding its teachers and students to <em>' +
              'the roll</em>.',
          );
        }
        text(' ');
        if (s.randesc === 2) {
          text(
            'The Moon Church has successfully spread their influence over new off-city territories after a series of successful missionary trips.',
          );
        }
        text(' ');
        if (s.randesc === 3) {
          text(' ');
          if (s.faction.mob.state >= 1) {
            show(s.faction.mob.leader, '$faction.mob.leader');
            text(' has spread his influence over new business ventures in Ikaanos.');
          } else {
            text('The Muslims of Procoms have successfully converted a village in the outskirts to the true faith.');
          }
        }
        text(' ');
        if (s.randesc === 4) {
          text('The Russians have spread their influence over new business ventures in south Ikaanos.');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.randesc === 1) {
          html('<li><strong>Power (The Academy):</strong> <div class="green">+3</div></li>');
        }
        text(' ');
        if (s.randesc === 2) {
          html('<li><strong>Power (CTM):</strong> <div class="green">+2</div></li>');
        }
        text(' ');
        if (s.randesc === 3) {
          el('li', {}, () => {
            el('strong', {}, () => {
              text('Power ');
              if (s.faction.mob.state >= 1) {
                text('(House Carozza)');
              } else {
                text('(Muslims)');
              }
              text(':');
            });
            html('<div class="green">+4</div>');
          });
        }
        text(' ');
        if (s.randesc === 4) {
          html('<li><strong>Power (Russians):</strong> <div class="green">+4</div></li>');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.randesc === 1) {
            s.faction.his.power += 3;
          }
          text(' ');
          if (s.randesc === 2) {
            s.faction.moon.power += 2;
          }
          text(' ');
          if (s.randesc === 3) {
            if (s.faction.mob.state >= 1) {
              s.faction.mob.power += 4;
              text(' ');
            } else {
              s.faction.muslim.power += 4;
              text(' ');
            }
          }
          text(' ');
          if (s.randesc === 4) {
            s.faction.russian.power += 4;
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 54) {
        if (s.pollapp === undefined) {
          text(' ');
          if (s.paineevent !== 2) {
            text(' ');
            t.ika.corruption += 8;
            text(' ');
          } else {
            text(' ');
            t.ika.corruption += 1;
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- WAVES OF DEPRAVITY -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (s.paineevent !== 2) {
          text(' The aging Molly Paine of Elidir recently organized "The march of a hundred virgins" in Ikaanos. ');
          if (t.ika.corruption <= 24) {
            text(
              'This obscene event was met with outcry by the established elite, despite its apparent effect on society.',
            );
          } else {
            text(
              'This event drew a lot of curious bystanders, who were noticeably affected by the attractive young women.',
            );
          }
          text(' ');
          s.paineevent = 1;
          text(' ');
        } else {
          text(' ');
          if (s.randesc === 1) {
            text(
              "An obscene (and very public) orgy at a prominent Spheremaster's household has left its mark on the people of Ikaanos. ",
            );
            if (t.ika.corruption <= 24) {
              text("Much to the dismay of IC's uncorrupted ruling elite.");
            }
          }
          text(' ');
          if (s.randesc === 2) {
            text(
              'Recently distributed art posters with an exceptionally thin bikini on a tremendously beautiful young woman has aroused thousands of Emkids and upper-class fathers. ',
            );
            if (t.ika.corruption <= 24) {
              text("Much to the dismay of IC's uncorrupted ruling elite.");
            }
          }
          text(' ');
          if (s.randesc === 3) {
            text(
              'The prominent pro-slavery Professor Dolme has held a vivid lecture on the benefits of corrupting slave girls. He calls it the "obedience and pleasure" theory.',
            );
          }
          text(' ');
          if (s.randesc === 4) {
            text(
              "Detailed stories about incestuous relationships within the upper-classes of Emerald city have left a permanent mark in the minds of Ikaanos' people.",
            );
          }
          text(' ');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        el('li', {}, () => {
          html('<strong>Corruption (Ikaanos):</strong>');
          el('div', { class: 'green' }, () => {
            if (s.paineevent !== 2) {
              text('+8');
            } else {
              text('+1');
            }
          });
        });
        html('<br>');
      }
      text(' ');
      if (s.pollroll === 55 || s.pollroll === 56) {
        if (s.pollapp === undefined) {
          text(' ');
          if (s.respro === undefined) {
            text(' ');
            s.respro = 1;
            text(' ');
            s.respro2 = 0;
            text(' ');
            if (s.remfusion <= 5) {
              s.respro2 = 1;
            }
            text(' ');
            if (s.remspace <= 1) {
              s.respro2 = 2;
            }
            text(' ');
            if (t.ika.control <= 4) {
              s.respro2 = 3;
            }
            text(' ');
            if (t.ika.prosp <= 4) {
              s.respro2 = 4;
            }
            text(' ');
          } else {
            text(' ');
            s.respro += 1;
            text(' ');
            if (s.respro >= 1) {
              text(' ');
              if (s.respro2 === 0) {
                t.ika.prosp += 3;
              }
              text(' ');
              if (s.respro2 === 1) {
                s.remfusion += 1;
              }
              text(' ');
              if (s.respro2 === 2) {
                s.remspace += 1;
              }
              text(' ');
              if (s.respro2 === 3) {
                t.ika.control += 5;
              }
              text(' ');
              if (s.respro2 === 4) {
                t.ika.prosp += 3;
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          t.ika.money -= 2000000;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
        el('center', {}, () => {
          el('div', { class: 'tex18px' }, () => {
            el('strong', {}, () => {
              text('- RESEARCH PROJECT (');
              show(s.respro, '$respro');
              text('/3) -');
            });
          });
        });
        html('<div class="tex10px"><br></div>');
        if (s.respro === 1) {
          text(' The');
          if (s.faction.ikaanos.state === 2) {
            text(' New');
          }
          html(
            ' Republic has started working on a new project that they hope will benefit all mankind on Raana. <br>' +
              '<br><strong>Details:</strong> ',
          );
          if (s.respro2 === 0) {
            text('Flooding controls.');
          }
          text(' ');
          if (s.respro2 === 1) {
            text('Fusion reactor (repair).');
          }
          text(' ');
          if (s.respro2 === 2) {
            text('Mastersphere Space shuttle (repair).');
          }
          text(' ');
          if (s.respro2 === 3) {
            text('Military tech.');
          }
          text(' ');
          if (s.respro2 === 4) {
            text('GMO seeds.');
          }
          text(' ');
        }
        text(' ');
        if (s.respro === 2) {
          html(
            ' The Republic continues to invest in its ongoing research project. <br><br><strong>Details:</strong>' +
              ' ',
          );
          if (s.respro2 === 0) {
            text('Flooding controls.');
          }
          text(' ');
          if (s.respro2 === 1) {
            text('Fusion reactor (repair).');
          }
          text(' ');
          if (s.respro2 === 2) {
            text('Mastersphere Space shuttle (repair).');
          }
          text(' ');
          if (s.respro2 === 3) {
            text('Military tech.');
          }
          text(' ');
          if (s.respro2 === 4) {
            text('GMO seeds.');
          }
          text(' ');
        }
        text(' ');
        if (s.respro === 3) {
          html(
            '<div class="green">The Republic has completed a research project!</div><br><br><strong>' +
              'Details:</strong> ',
          );
          if (s.respro2 === 0) {
            text('Flooding controls.');
          }
          text(' ');
          if (s.respro2 === 1) {
            text('Fusion reactor (repair).');
          }
          text(' ');
          if (s.respro2 === 2) {
            text('Mastersphere Space shuttle (repair).');
          }
          text(' ');
          if (s.respro2 === 3) {
            text('Military tech.');
          }
          text(' ');
          if (s.respro2 === 4) {
            text('GMO seeds.');
          }
          text(' ');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.respro === 2) {
          html('<li><strong>Prosperity (Ikaanos):</strong> <div class="green">+3</div></li>');
        }
        text(' ');
        if (s.respro === 3) {
          text(' ');
          if (s.respro2 === 0) {
            html('<li><strong>Prosperity (Ikaanos):</strong> <div class="green">+3</div></li>');
          }
          text(' ');
          if (s.respro2 === 1) {
            html('<li><strong>Fusion reactors:</strong> <div class="green">+1</div></li>');
          }
          text(' ');
          if (s.respro2 === 2) {
            html('<li><strong>Space shuttles:</strong> <div class="green">+1</div></li>');
          }
          text(' ');
          if (s.respro2 === 3) {
            html('<li><strong>Control (Ikaanos):</strong> <div class="green">+5</div></li>');
          }
          text(' ');
          if (s.respro2 === 4) {
            html('<li><strong>Prosperity (Ikaanos):</strong> <div class="green">+3</div></li>');
          }
          text(' ');
        }
        html('<li><strong>Money (Ikaanos):</strong> <div class="red">-$2,000,000</div></li><br>');
      }
      text(' ');
      if (s.pollroll === 57) {
        if (s.pollapp === undefined) {
          text(' ');
          s.credit += 1000;
          text(' ');
          if (s.ariagivec === undefined) {
            s.ariagivec = 0;
          }
          text(' ');
          s.ariagivec += 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- CORRUPTING THE SWALLOW -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (s.ariagivec === 1) {
          text(
            'Your work in corrupting Aria Bianchi, the famous rebel leader known as "The Swallow", has not gone unnoticed among Ikaanos\' upper classes.',
          );
        }
        text(' ');
        if (s.ariagivec === 2) {
          text(
            'Your continued work in the corruption and display of The Swallow has earned you another round of good words in the upper-classes of Ikaanos.',
          );
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Influence (You):</strong> <div class="green">' +
            '+1,000</div></li><br>',
        );
      }
      text(' ');
      if (s.pollroll === 58) {
        if (s.pollapp === undefined) {
          text(' ');
          s.credit += 1000;
          text(' ');
          s.catac = true;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- SCHOLARLY ACKNOWLEDGEMENT -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            " Your previous work in fighting off the dreadful disease known as Fetid Blindness has earned you and Caitlin a plaque at Whitehaven Academy's medical faculty.  <br>" +
            '<br><strong>EFFECTS:</strong><br><li><strong>Influence (You):</strong> <div class="green">' +
            '+1,000</div></li><br>',
        );
      }
      text(' ');
      if (s.pollroll === 59) {
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control -= 1;
          text(' ');
          t.ika.prosp -= 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- OMINOUS TIMES -</strong></div></center><div class="tex10px">' +
            '<br></div>' +
            " The post-apocalyptic dilapidation can be felt everywhere – even in the shimmer from The Two Moons. Whether it's failing machinery, lawlessness or the never-ending threat from the jungles outside, they all contribute to making Ikaanos a slightly worse place to live in. <br>" +
            '<br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="red">-1.</div>' +
            '</li><li><strong>Prosperity (Ikaanos):</strong> <div class="red">-1.</div></li><br>',
        );
      }
      text(' ');
      if (s.pollroll === 60 || s.pollroll === 61) {
        if (s.pollapp === undefined) {
          s.pushcash = either(200, 150, 125, 300, 140);
        }
        html(
          '<center><div class="tex18px"><strong>- NEW GANG ESTABLISHED! -</strong></div></center>' +
            '<div class="tex10px"><br></div> A new crew of raiders have risen ',
        );
        if (s.randesc === 1) {
          text('in the desolated areas of Marston swamps,');
        }
        text(' ');
        if (s.randesc === 2) {
          text('in the ruined parts of southern Westside,');
        }
        text(' ');
        if (s.randesc === 3) {
          text('just west of Stokke Hills,');
        }
        text(' ');
        if (s.randesc === 4) {
          text("just outside Kasey's Park,");
        }
        html(
          ' adding their numbers and strength to the enemies of everything civilized.  <br><br><strong>' +
            'EFFECTS:</strong><br><li><strong>Power value (Bandits):</strong> <div class="green">+4.</div></li>',
        );
        el('li', {}, () => {
          html('<strong>Fighters (Bandits):</strong>');
          el('div', { class: 'green' }, () => {
            text('+');
            show(s.pushcash, '$pushcash');
            text('.');
          });
        });
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          s.faction.bandit.power += 4;
          text(' ');
          s.faction.bandit.men += s.pushcash;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 62) {
        if (s.pollapp === undefined) {
          s.pushcash = either(200, 150, 125, 300, 140);
        }
        html(
          '<center><div class="tex18px"><strong>- GANG DESTROYED! -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (t.ika.control >= 15 && t.ika.power >= 10000) {
          text('An organized raid from The Republic Army has wiped out a gang');
        } else {
          text('The Anarchy runs rampart! An established crew of crooked raiders just wiped out another gang');
        }
        text(' ');
        if (s.randesc === 1) {
          text('down in Westside,');
        }
        text(' ');
        if (s.randesc === 2) {
          text("in Kasey's Park,");
        }
        text(' ');
        if (s.randesc === 3) {
          text('in Stokke Hills,');
        }
        text(' ');
        if (s.randesc === 4) {
          text('in the northern outskirts,');
        }
        html(
          ' which has weakened their influence over a large territory. <br><br><strong>EFFECTS:</strong><br>' +
            '<li><strong>Power value (Bandits):</strong> <div class="red">-4</div></li>',
        );
        el('li', {}, () => {
          html('<strong>Fighters (Bandits):</strong>');
          el('div', { class: 'red' }, () => {
            text('-');
            show(s.pushcash, '$pushcash');
          });
        });
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          s.faction.bandit.power -= 4;
          text(' ');
          s.faction.bandit.men -= s.pushcash;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 63) {
        html(
          '<center><div class="tex18px"><strong>- SWARMING RAIDER GANGS! -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        el('strong', {}, () => {
          text(' ');
          if (s.randesc === 1) {
            text('Stokke Hills');
          }
          text(' ');
          if (s.randesc === 2) {
            text('Marston Avenue');
          }
          text(' ');
          if (s.randesc === 3) {
            text("Kasey's Park");
          }
          text(' ');
          if (s.randesc === 4) {
            text('Watery Eyes');
          }
        });
        html(
          ' has been infected by vicious raider gangs!<br><br><div class="red">' +
            "There's a 50% base chance that you and your party will be ambushed if walking through that district today!</div>" +
            '<br><br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="red">' +
            '-1</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control -= 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
          s.ambinc = s.randesc;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 64) {
        if (s.holiday === undefined) {
          s.holiday = 0;
        }
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.prosp += 1;
          text(' ');
          s.holiday += 1;
          text(' ');
          s.holidays = 3;
          text(' ');
          s.pollapp = 1;
          text(' ');
          if (s.holiday === 2) {
            t.ika.corruption += 1;
          }
          text(' ');
          if (s.holiday === 4) {
            t.ika.control += 1;
          }
          text(' ');
          if (s.holiday === 5) {
            s.holiday = 1;
          }
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- HOLIDAY CELEBRATION! -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (s.holiday === 1) {
          html(
            'The Chancellor has declared that an <strong>Arrival festival</strong>' +
              " should be held – celebrating the Second Wavers' landing on Raana in 2230. ",
          );
        }
        text(' ');
        if (s.holiday === 2) {
          html('Today marks the beginning of <strong>Adonia</strong> – a festival honoring the ancient god of Adonis');
          if (t.ika.corruption <= 9) {
            text("- much to the dismay of Ikaanos' purist elite");
          }
          text('.');
        }
        text(' ');
        if (s.holiday === 3) {
          html(
            'Today marks the beginning of <strong>Forgiveness week</strong>' +
              ' – where the people of Ikaanos should let bygones be bygones, focusing on ',
          );
          if (t.ika.state === 1) {
            text('The Second Republic\'s motto: "Starting a new page"');
          } else {
            text('The Third Republic\'s new motto: "Don\'t let the sun go down in wrath"');
          }
          text('.');
        }
        text(' ');
        if (s.holiday === 4) {
          text(
            "Today begins one of The Moon Church's great proclamation days – honoring the missionary work and great humanitarian deeds performed during The Dark Ages.",
          );
        }
        html(
          '<br><br><strong>Effects are active for three days!</strong><br><br><strong>EFFECTS:</strong><br><li>' +
            '<strong>Prosperity (Ikaanos):</strong> <div class="green">+1</div></li>',
        );
        el('li', {}, () => {
          if (s.holiday === 1) {
            html('<strong>Happiness (Household):</strong> +1/day.');
          }
          text(' ');
          if (s.holiday === 2) {
            html('<strong>City/Slave corruption:</strong> +1/day. ');
          }
          text(' ');
          if (s.holiday === 3) {
            html('<strong>Affection (Household):</strong> +1/day. ');
          }
          text(' ');
          if (s.holiday === 4) {
            html('<strong>City Control:</strong> +1/day. ');
          }
        });
        html('<br>');
      }
      text(' ');
      if (s.pollroll === 65) {
        if (s.pollapp === undefined) {
          s.pushcash = either(2, 1, 1, 2, 1, 1);
        }
        html(
          '<center><div class="tex18px"><strong>- RAIDERS! -</strong></div></center><div class="tex10px"><br>' +
            '</div> The raiders from <em>Stokke Hills</em>  ',
        );
        if (s.randesc === 1) {
          text(
            'have recently caused massive disturbances along the Kasey-Kingston Avenue trade route by attacking tradesmen and farmers heading up to the markets in Redhaven.',
          );
        }
        text(' ');
        if (s.randesc === 2) {
          text(
            'attacked a large convoy of foodstuffs heading up towards Redhaven earlier today, capturing over a ton of valuable grain.',
          );
        }
        text(' ');
        if (s.randesc === 3) {
          text(
            'have successfully performed a nightly raid against a Skyguard outpost in Westside, taking at least a dozen valuable automatic rifles.',
          );
        }
        text(' ');
        if (s.randesc === 4) {
          text(
            "have raided a Skyguard ammo depot in Imogen's Barrow, pillaging at least 2,000 rounds of valuable ammunition.",
          );
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.randesc <= 2) {
          el('li', {}, () => {
            html('<strong>Prosperity (Ikaanos):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
        } else {
          el('li', {}, () => {
            html('<strong>Control (Ikaanos):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.randesc <= 2) {
            text(' ');
            t.ika.prosp -= s.pushcash;
            text(' ');
          } else {
            text(' ');
            t.ika.control -= s.pushcash;
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 66) {
        if (s.pollapp === undefined) {
          s.pushcash = either(1, 1, 1, 2, 1, 1);
        }
        html(
          '<center><div class="tex18px"><strong>- RAIDER ATTACK! -</strong></div></center><div class="tex10px">' +
            '<br></div> The raiders that are currently festering in <em>Marston Avenue</em>  ',
        );
        if (s.randesc === 1) {
          text(
            'attacked a large convoy of livestock earlier today, taking control over at least a hundred fattened animals.',
          );
        }
        text(' ');
        if (s.randesc === 2) {
          text('attacked a merchant warehouse earlier today, capturing at least a hundred bushels of valuable grain.');
        }
        text(' ');
        if (s.randesc === 3) {
          text('performed an ambush against a Skyguard patrol earlier today, causing casualties on both sides.');
        }
        text(' ');
        if (s.randesc === 4) {
          text(
            'attacked a Skyguard ammo depot earlier today, capturing at least a hundred newly manufactured 9mm pistols.',
          );
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.randesc <= 2) {
          el('li', {}, () => {
            html('<strong>Prosperity (Ikaanos):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
        } else {
          el('li', {}, () => {
            html('<strong>Control (Ikaanos):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
          if (s.randesc === 3) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-7 </div></li><li><strong>' +
                'Fighters (Bandits):</strong> <div class="red">-10 </div></li>',
            );
          }
          text(' ');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.randesc <= 2) {
            text(' ');
            t.ika.prosp -= s.pushcash;
            text(' ');
          } else {
            text(' ');
            t.ika.control -= s.pushcash;
            text(' ');
            if (s.randesc === 3) {
              text(' ');
              t.ika.men -= 7;
              s.faction.bandit.men -= 10;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 67) {
        if (s.pollapp === undefined) {
          s.pushcash = random(1, 20);
        }
        html(
          '<center><div class="tex18px"><strong>- VILLAGE ESTABLISHED! -</strong></div></center>' +
            '<div class="tex10px"><br></div> Ikaanos Colony welcomes the village of ',
        );
        if (s.pushcash === 1) {
          text('Flagstaff');
        }
        text(' ');
        if (s.pushcash === 2) {
          text('Clifton');
        }
        text(' ');
        if (s.pushcash === 3) {
          text('Green Valley');
        }
        text(' ');
        if (s.pushcash === 4) {
          text('Sweetwater');
        }
        text(' ');
        if (s.pushcash === 5) {
          text('Pikeville');
        }
        text(' ');
        if (s.pushcash === 6) {
          text('Dunlap');
        }
        text(' ');
        if (s.pushcash === 7) {
          text('Huntsville');
        }
        text(' ');
        if (s.pushcash === 8) {
          text('Goodwater');
        }
        text(' ');
        if (s.pushcash === 9) {
          text('Rutland');
        }
        text(' ');
        if (s.pushcash === 10) {
          text('Barre');
        }
        text(' ');
        if (s.pushcash === 11) {
          text('Miller Falls');
        }
        text(' ');
        if (s.pushcash === 12) {
          text('Yalp City');
        }
        text(' ');
        if (s.pushcash === 13) {
          text('Nassau');
        }
        text(' ');
        if (s.pushcash === 14) {
          text('Windham');
        }
        text(' ');
        if (s.pushcash === 15) {
          text('Conklin');
        }
        text(' ');
        if (s.pushcash === 16) {
          text('Mifflinburg');
        }
        text(' ');
        if (s.pushcash === 17) {
          text('Hazeltown');
        }
        text(' ');
        if (s.pushcash === 18) {
          text('Clymer');
        }
        text(' ');
        if (s.pushcash === 19) {
          text('Bellefonte');
        }
        text(' ');
        if (s.pushcash === 20) {
          text('Marion');
        }
        text(' - recently established  ');
        if (s.randesc === 1) {
          text('in the fertile valleys outside Lake City.');
        }
        text(' ');
        if (s.randesc === 2) {
          text('along the beautiful Prometheus coastline.');
        }
        text(' ');
        if (s.randesc === 3) {
          text('in the beautiful valleys of the Irendorian bay.');
        }
        text(' ');
        if (s.randesc === 4) {
          text('on the fertile soils just north of our great city.');
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Prosperity (Ikaanos):</strong> <div class="green">' +
            '+1</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.prosp += 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 68) {
        if (s.pollapp === undefined) {
          s.pushcash = random(1, 10);
        }
        html(
          '<center><div class="tex18px"><strong>- DIRTY CONFESSIONS -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (t.ika.state === 1) {
          text(' ');
          if (s.randesc === 1) {
            text('The esteemed Chancellor Mordecai Adler has recently been subjected to depraved rumors involving');
          }
          text(' ');
          if (s.randesc === 2) {
            text(
              'Two Spheremasters have recently been exposed in a depraved affair of sex and corruption, primarily involving',
            );
          }
          text(' ');
          if (s.randesc === 3) {
            text("One of Chancellor Mordecai Adler's wives has recently been exposed in a depraved affair involving");
          }
          text(' ');
          if (s.randesc === 4) {
            if (s.quest_smr >= 63) {
              text(
                'The newly appointed Lord Commander of War, Elsing Whatts, has recently been exposed in a depraved affair involving',
              );
            } else {
              text('The Mayor of Ikaanos has recently been exposed in a depraved affair involving');
            }
          }
          text(' ');
        }
        text(' ');
        if (t.ika.state === 2) {
          text(' ');
          if (s.npc.av11.likesadist >= 60 && s.npc.av11.status !== 10) {
            text(' ');
            if (s.randesc === 1) {
              text('Our esteemed Chancellor Aria Bianchi has recently been exposed in a depraved affair involving');
            }
            text(' ');
            if (s.randesc === 2) {
              text('The esteemed Chancellor Aria Bianchi has been subjected to nasty rumors involving');
            }
            text(' ');
          } else {
            text(' ');
            if (s.randesc === 1) {
              text('An esteemed rebel-turned-Senator has recently been exposed in a depraved affair involving');
            }
            text(' ');
            if (s.randesc === 2) {
              text('A high-ranking rebel-turned-magistrate has been subjected to nasty rumors involving');
            }
            text(' ');
          }
          text(' ');
          if (s.randesc === 3) {
            text('Two ex-rebel-turned-Spheremasters have recently admitted to being part of an affair involving');
          }
          text(' ');
          if (s.randesc === 4) {
            text('The esteemed ex-rebel Ezra Waylen has recently been exposed in a nasty affair involving');
          }
          text(' ');
        }
        text(' ');
        if (s.pushcash === 1) {
          text("two older men, a Spheremaster's daughter and a bondage chamber.");
        }
        text(' ');
        if (s.pushcash === 2) {
          text("a very young girl belonging to a nobleman's household.");
        }
        text(' ');
        if (s.pushcash === 3) {
          text('a young girl, late meetings at night and a set of "unique" sex toys.');
        }
        text(' ');
        if (s.pushcash === 4) {
          text('two young men and a set of gold-plated dildos.');
        }
        text(' ');
        if (s.pushcash === 5) {
          text('outer-worldly art depicting the rape and humiliation of young women.');
        }
        text(' ');
        if (s.pushcash === 6) {
          text(
            "a young girl that has accepted to participate in ungodly things in an effort to increase her House's influence.",
          );
        }
        text(' ');
        if (s.pushcash === 7) {
          text('two young twins and a sinister bondage chamber.');
        }
        text(' ');
        if (s.pushcash >= 8 && s.ownarizona === undefined) {
          text('the young Miss Arizona Adler');
          if (t.ika.state === 1) {
            if (s.randesc === 1) {
              text(', his very own daughter');
            }
            text('. ');
          } else {
            text(" - one of ex-Chancellor Mordecai Adler's daughters.");
          }
        }
        text(' ');
        if (s.pushcash >= 8 && s.ownarizona >= 0) {
          text("the young Lakota Adler, one of ex-Chancellor Mordecai Adler's daughters.");
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Corruption (Ikaanos):</strong> <div class="green">' +
            '+1</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.corruption += 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 69) {
        if (s.lakewar === undefined) {
          s.lakewar = 0;
          s.lakeluck = 0;
        }
        el('center', {}, () => {
          el('div', { class: 'tex18px' }, () => {
            el('strong', {}, () => {
              text('-  ');
              if (s.lakewar === 1) {
                text('RISE OF THE CONFEDERATION! (');
                show(s.lakewar, '$lakewar');
                text('/8)');
              }
              text(' ');
              if (s.lakewar === 2) {
                text('THE BATTLE OF LAMORA PLAINS (');
                show(s.lakewar, '$lakewar');
                text('/8)');
              }
              text(' ');
              if (s.lakewar === 3) {
                text('GUERILLA FIGHTING (');
                show(s.lakewar, '$lakewar');
                text('/8)');
              }
              text(' ');
              if (s.lakewar === 4 || s.lakewar === 5) {
                text('THE SIEGE OF BAWRES (');
                show(s.lakewar, '$lakewar');
                text('/8)');
              }
              text(' ');
              if (s.lakewar === 6) {
                text("THE BATTLE OF FEEDER'S CANYON (");
                show(s.lakewar, '$lakewar');
                text('/8)');
              }
              text(' ');
              if (s.lakewar === 7) {
                text('THE BATTLE OF PROMETHEUS (');
                show(s.lakewar, '$lakewar');
                text('/8)');
              }
              text(' ');
              if (s.lakewar === 8) {
                text('PEACE NEGOTIATIONS (');
                show(s.lakewar, '$lakewar');
                text('/8)');
              }
              text(' -');
            });
          });
        });
        html('<div class="tex10px"><br></div>');
        if (s.lakewar === 1) {
          text(
            ' The northern city states of Ikaanos, led by mayor Brynn Seigler of Lake City and Heika Shibuya of New Tokyo, have decided to proclaim an independent confederation. ',
          );
          if (t.ika.state === 1) {
            text(
              'The Senate quickly condemned this act of insubordination and declared a warrant for the arrest of both mayors.',
            );
          } else {
            text('Aria Bianchi quickly condemned this act of insubordination – judging them to be Adlerites.');
          }
          text('  ');
        }
        text(' ');
        if (s.lakewar === 2) {
          text(
            ' In response to the northern uprising, a republic army marched from Fort Vishnu a couple of days ago. After reaching the outskirts of Lake City, the 2,000 men strong force battled against a smaller but better equipped enemy.  ',
          );
          if (s.pushcash === 1) {
            html(
              '<div class="green">Fortunately</div>' +
                ' The Republic used better tactics and won the battle after a three-hour long skirmish.',
            );
          } else {
            html(
              '<div class="red">Unfortunately</div>' +
                ', Prometheus managed to rout The Republic forces after a three-hour long battle. ',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.lakewar === 3) {
          text(
            ' Both sides in the conflict between Prometheus and The Republic have made small-scale attacks against supply lines, farmsteads and military convoys for the past couple of weeks, trying to weaken their opponent through guerilla tactics.  ',
          );
        }
        text(' ');
        if (s.lakewar === 4) {
          text(
            ' In an attempt to turn the tide of war and squelch the rebellion, a large republic army has laid siege to Fort Bawres, guarding the entry to Prometheus valley. The siege is a costly endeavor that shows not only in grieving mothers losing their beloved sons, but also on the general prosperity of Ikaanos.  ',
          );
        }
        text(' ');
        if (s.lakewar === 5) {
          text(' The Republic has decided to storm the great fortress of Bawres! ');
          if (s.pushcash === 1) {
            html(
              '<div class="green">Thankfully</div>' +
                ', after an agonizing, 12-hour long battle, the republic forces managed to capture the stronghold, securing an important part of the north.',
            );
          } else {
            html(
              '<div class="red">Unfortunately</div>' +
                ', the Prometheus forces had a surprise for their enemy, who walks into a fiery trap that consumes thousands of brave Ikaanian soldiers. The remaining republic army later withdrew back to Fort Vishnu.',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.lakewar === 6) {
          text(
            " A confederation army appeared in Feeder's Canyon earlier this week and the republic forces in the area quickly tried to intercept them. ",
          );
          if (s.pushcash === 1) {
            html(
              '<div class="green">Praise The Moons!</div>' +
                ' After hammering the confederates with artillery, it was an easy match for the republic riflemen to grind down the last remains of the enemy army. Victory is within grasp!',
            );
          } else {
            html(
              'After engaging their enemy, the republic made a <div class="red">critical mistake</div>' +
                ', ending up in a pincher trap that costed thousands of lives. The remaining republic forces were forced to withdraw.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.lakewar === 7) {
          text(
            ' In an attempt to bombard their opponent into submission, the entire republic fleet sailed north into Prometheus Lake, where they faced off against the newly-built Prometheus Navy.  ',
          );
          if (s.pushcash === 1) {
            html(
              '<div class="green">Victory!</div>' +
                ' The confederate boats were no match to the large-caliber cannons of The Republic, who also sent a hurl of 100mm shells into the center of Lake City.',
            );
            s.lakeluck = -99;
          } else {
            html(
              '<div class="red">Defeat!</div>' +
                ' A belt of sea mines managed to sink two battlecruisers and damage three corvettes. The Republic Navy was later forced to withdraw.',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.lakewar === 8) {
          text(' ');
          if (s.lakeluck >= 60) {
            text(
              "After the recent failures of The Republic, a war-torn Chancellor is forced to make peace with Prometheus, who're officially declared an independent nation on Raana.",
            );
          } else {
            html(
              'After the bombardment of Lake City and losing control over Prometheus Lake, the mayor of New Tokyo and Lake City agree to peace-terms, which includes living in exile in New Eden. <div class="green">' +
                'Order has been restored!</div>',
            );
          }
          text(' ');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.lakewar === 1) {
          html(
            '<li><strong>Power value (Ikaanos):</strong> <div class="red">-2,500</div></li><li><strong>' +
              'Power value (The Confederation):</strong> <div class="green">+500</div></li>',
          );
        }
        text(' ');
        if (s.lakewar === 2) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="green">+250 </div></li><li><strong>' +
                'Power value (The Confederation):</strong> <div class="red">-100</div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-1,200</div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="red">-250</div></li><li><strong>' +
                'Power value (The Confederation):</strong> <div class="green">+500</div></li>',
            );
            s.lakeluck += 1;
          }
          text('  ');
        }
        text(' ');
        if (s.lakewar === 3) {
          html(
            '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-25</div></li><li><strong>' +
              'Prosperity (Ikaanos):</strong> <div class="red">-3</div></li><li><strong>' +
              'Power value (Ikaanos):</strong> <div class="red">-100</div></li><li><strong>' +
              'Power value (The Confederation):</strong> <div class="red">-25 </div></li>',
          );
        }
        text(' ');
        if (s.lakewar === 4) {
          html(
            '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-250</div></li><li><strong>' +
              'Prosperity (Ikaanos):</strong> <div class="red">-2</div></li><li><strong>' +
              'Power value (The Confederation):</strong> <div class="red">-50</div></li>',
          );
        }
        text(' ');
        if (s.lakewar === 5) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="green">+600 </div></li><li><strong>' +
                'Power value (The Confederation):</strong> <div class="red">-300</div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-1,900</div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="red">-1250</div></li><li><strong>' +
                'Power value (The Confederation):</strong> <div class="green">+200</div></li>',
            );
            s.lakeluck += 1;
          }
          text('  ');
        }
        text(' ');
        if (s.lakewar === 6) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-650 </div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="green">+600 </div></li><li><strong>' +
                'Power value (The Confederation):</strong> <div class="red">-300</div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-1,700</div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="red">-2000</div></li><li><strong>' +
                'Power value (The Confederation):</strong> <div class="green">+400</div></li>',
            );
            s.lakeluck += 1;
          }
          text('  ');
        }
        text(' ');
        if (s.lakewar === 7) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Power value (Ikaanos):</strong> <div class="green">+600 </div></li><li><strong>' +
                'Power value (The Confederation):</strong> <div class="red">-300</div></li>',
            );
          } else {
            html(
              '<li><strong>Power value (Ikaanos):</strong> <div class="red">-500</div></li><li><strong>' +
                'Power value (The Confederation):</strong> <div class="green">+400</div></li>',
            );
            s.lakeluck += 99;
          }
          text('  ');
        }
        text(' ');
        if (s.lakewar === 8) {
          text('  ');
          if (s.lakeluck >= 60) {
            html(
              '<li><strong>Power value (Ikaanos):</strong> <div class="red">-3,000 </div></li><li><strong>' +
                'Power value (The Confederation):</strong> <div class="green">+5,000</div></li>',
            );
          } else {
            html(
              '<li><strong>Power value (Ikaanos):</strong> <div class="green">+2000</div></li><li><strong>' +
                'Power value (The Confederation):</strong> <div class="red">FACTION DESTROYED!</div></li>',
            );
          }
          text('  ');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.lakewar === 1) {
            text('  ');
            t.ika.control -= 2;
            text(' ');
            t.ika.power -= 2500;
            text(' ');
          }
          text(' ');
          if (s.lakewar === 2) {
            text('  ');
            if (s.pushcash === 1) {
              text(' ');
              t.ika.men -= 250;
              text(' ');
              t.ika.power += 250;
              text(' ');
            } else {
              text(' ');
              t.ika.men -= 1200;
              text(' ');
              t.ika.power -= 250;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.lakewar === 3) {
            text('  ');
            t.ika.prosp -= 3;
            text(' ');
            t.ika.power -= 100;
            text(' ');
            t.ika.men -= 25;
            text(' ');
          }
          text(' ');
          if (s.lakewar === 4) {
            text('  ');
            t.ika.prosp -= 2;
            text(' ');
            t.ika.men -= 250;
            text(' ');
          }
          text(' ');
          if (s.lakewar === 5) {
            text('  ');
            if (s.pushcash === 1) {
              text(' ');
              t.ika.men -= 250;
              text(' ');
              t.ika.power += 600;
              text(' ');
            } else {
              text(' ');
              t.ika.men -= 1900;
              text(' ');
              t.ika.power -= 1250;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.lakewar === 6) {
            text('  ');
            if (s.pushcash === 1) {
              text(' ');
              t.ika.men -= 650;
              text(' ');
              t.ika.power += 600;
              text(' ');
            } else {
              text(' ');
              t.ika.men -= 1700;
              text(' ');
              t.ika.power -= 2000;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.lakewar === 7) {
            text('  ');
            if (s.pushcash === 1) {
              text(' ');
              t.ika.power += 600;
              text(' ');
            } else {
              text(' ');
              t.ika.power -= 500;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.lakewar === 8) {
            text('  ');
            if (s.lakeluck >= 60) {
              text(' ');
              t.ika.power -= 3000;
              text(' ');
            } else {
              text(' ');
              t.ika.power += 2000;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 70) {
        if (s.pollapp === undefined) {
          s.pushcash = either(200000, 150000, 125000, 300000, 140000);
        }
        html(
          '<center><div class="tex18px"><strong>- TERRORIST ATTACK -</strong></div></center>' +
            '<div class="tex10px"><br></div> A group of zealots belonging to ',
        );
        if (s.randesc === 1) {
          text('The Order of The Red Tide');
        }
        text(' ');
        if (s.randesc === 2) {
          text('The Yellow Queen');
        }
        text(' ');
        if (s.randesc === 3) {
          text('an unknown tribal cult');
        }
        text(' ');
        if (s.randesc === 4) {
          text('a Davidian cult');
        }
        html(
          ' performed an attack against a government building earlier today, leaving a trail of death and destruction behind them. <br>' +
            '<br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="red">-3</div>' +
            '</li><li><strong>Soldiers (Ikaanos):</strong> <div class="red">-20</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control -= 3;
          text(' ');
          s.faction.ikaanos.men -= 20;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 71) {
        html(
          '<center><div class="tex18px"><strong>- DEVASTATING LOSSES! -</strong></div></center>' +
            '<div class="tex10px"><br></div> Tensions have erupted between The',
        );
        if (t.ika.state === 2) {
          text(' Third');
        }
        text(' Republic and ');
        if (s.randesc === 1) {
          text('The order of The Red Tide');
          if (s.redend >= 7) {
            text(' (despite their losses after The Red Campaign)');
          }
        }
        text(' ');
        if (s.randesc === 2) {
          text('the cult of The Yellow Queen');
        }
        text(' ');
        if (s.randesc === 3) {
          text('the notorious cult of The Children of Ser-huggah');
        }
        text(' ');
        if (s.randesc === 4) {
          text('the dreaded Karlshamn Raiders');
        }
        html(
          " - causing catastrophic losses on both sides – even if the republic's casualties are ten times greater. <br>" +
            '<br><strong>EFFECTS:</strong><br><li><strong>Power Value (Ikaanos):</strong> <div class="red">' +
            '-15</div></li><li><strong>Soldiers (Ikaanos):</strong> <div class="red">-225</div></li><li><strong>' +
            'Fighters (Bandits):</strong> <div class="red">-25</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.men -= 225;
          text(' ');
          t.ika.power -= 15;
          text(' ');
          s.faction.bandit.men -= 25;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 72) {
        html(
          '<center><div class="tex18px"><strong>- ALIEN VERMIN! -</strong></div></center><div class="tex10px">' +
            '<br></div> Reports from the recent plague of ',
        );
        if (s.randesc === 1) {
          text('vermer rats');
        }
        text(' ');
        if (s.randesc === 2) {
          text('dungah crawlers');
        }
        text(' ');
        if (s.randesc === 3) {
          text('cikko-flies');
        }
        text(' ');
        if (s.randesc === 4) {
          text('rodar vermin');
        }
        html(
          ' are now completed. The food storage of Ikaanos has been greatly reduced, causing wide-spread famine and increased food prices. <br>' +
            '<br><strong>EFFECTS:</strong><br><li><strong>Power Value (Ikaanos):</strong> <div class="red">' +
            '-25</div></li><li><strong>Prosperity (Ikaanos):</strong> <div class="red">-10</div></li>',
        );
        if (s.diff >= 3) {
          html('<li><strong>All household gardens:</strong> <div class="red">-1</div></li>');
        }
        text(' ');
        if (s.mch.yardslot9.type === 15 && s.quest_ave >= 3) {
          html('<li><strong>Fields (Zapin):</strong> <div class="red">-1</div></li>');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.power -= 25;
          text(' ');
          t.ika.prosp -= 10;
          text(' ');
          if (s.diff >= 3) {
            text(' ');
            if (s.mch.yardslot1.type === 9 && s.mch.yardslot1.level >= 1) {
              s.mch.yardslot1.level -= 1;
            }
            text(' ');
            if (s.mch.yardslot2.type === 9 && s.mch.yardslot2.level >= 1) {
              s.mch.yardslot2.level -= 1;
            }
            text(' ');
            if (s.mch.yardslot3.type === 9 && s.mch.yardslot3.level >= 1) {
              s.mch.yardslot3.level -= 1;
            }
            text(' ');
            if (s.mch.yardslot4.type === 9 && s.mch.yardslot4.level >= 1) {
              s.mch.yardslot4.level -= 1;
            }
            text(' ');
          }
          text(' ');
          if (s.mch.yardslot9.type === 15 && s.quest_ave >= 3) {
            text(' ');
            if (s.mch.yardslot9.type === 15 && s.mch.yardslot9.other1 >= 1) {
              s.mch.yardslot9.other1 -= 1;
            }
            text(' ');
            if (s.mch.yardslot9.type === 15 && s.mch.yardslot9.other3 >= 1) {
              s.mch.yardslot9.other3 -= 1;
            }
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 73) {
        html(
          '<center><div class="tex18px"><strong>- RAIDER ATTACK! -</strong></div></center><div class="tex10px">' +
            '<br></div>',
        );
        if (s.pollapp === undefined) {
          s.pushcash = either(100, 75, 75, 300, 125, 200, 250, 150);
        }
        text(' A large group of raiders, ');
        if (s.randesc === 1) {
          text('hailing from the Dunner McLac tribe,');
        }
        text(' ');
        if (s.randesc === 2) {
          text('belonging to the Glenrock gang,');
        }
        text(' ');
        if (s.randesc === 3) {
          text('coming from the Chugwater valley,');
        }
        text(' ');
        if (s.randesc === 4) {
          text('known as "The Bitter Creek bandits",');
        }
        text(' launched an unexpected attack against  ');
        if (s.descroll === 1) {
          text('Fort Krishna');
        }
        text(' ');
        if (s.descroll === 2) {
          text('Fort Vishnu');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Kingsport');
        }
        text(' ');
        if (s.descroll === 4) {
          text('North Ikaanos');
        }
        html(
          ' today, with massive casualties as a result.   <br><br><strong>EFFECTS:</strong><br><li><strong>' +
            'Power Value (Ikaanos):</strong> <div class="red">-35</div></li><li><strong>' +
            'Control (Ikaanos):</strong> <div class="red">-3</div></li>',
        );
        el('li', {}, () => {
          html('<strong>Soldiers (Ikaanos):</strong>');
          el('div', { class: 'red' }, () => {
            text('-');
            show(s.pushcash, '$pushcash');
          });
        });
        html('<li><strong>Fighters (Bandits):</strong> <div class="red">-150 </div></li><br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.power -= 35;
          text(' ');
          t.ika.control -= 3;
          text(' ');
          t.ika.men -= s.pushcash;
          text(' ');
          s.faction.bandit.men -= 150;
          text(' ');
          if (t.ika.men < 0) {
            t.ika.men = 20;
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 74) {
        if (s.pollapp === undefined) {
          s.pushcash = either(200, 150, 125, 50, 50);
          s.randesc = random(1, 3);
        }
        html(
          '<center><div class="tex18px"><strong>- VILLAGE UNDER ATTACK! -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            " The soaring prosperity in Raikan's old Burakumin village has attracted a gang of raiders!  ",
        );
        if (s.inve.bura.soldiers >= 3) {
          html(
            '<div class="green">Thankfully</div>' +
              ', your deployed guards managed to repel the attack – leaving your food storage intact.',
          );
          s.buraattack = 1;
        }
        text(' ');
        if (s.buraattack === undefined) {
          html(
            '<div class="red">Due to the lack</div>' +
              ' of sufficient protection, the villagers lost a sizeable part of your food storage to the attackers. ',
          );
          s.buraattack = 2;
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.buraattack === 1) {
          el('li', {}, () => {
            html('<strong>Soldiers (Burakumin village):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.randesc, '$randesc');
              text('.');
            });
          });
          html('<li><strong>Fighters (Bandits):</strong> <div class="red">-7</div></li>');
        }
        text(' ');
        if (s.buraattack === 2) {
          el('li', {}, () => {
            html('<strong>Storage (Burakumin village):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
              text('.');
            });
          });
          html('<li><strong>Power Value (Bandits):</strong> <div class="green">+2</div></li>');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.buraattack === 1) {
            s.inve.bura.soldiers -= s.randesc;
            s.faction.bandit.men -= 7;
          }
          text(' ');
          if (s.buraattack === 2) {
            s.inve.bura.storage -= s.pushcash;
            s.faction.bandit.power += 2;
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 75) {
        html(
          '<center><div class="tex18px"><strong>- THE TERROR FROM THE DEEP -</strong></div></center>' +
            '<div class="tex10px"><br></div><div class="red">May The Moons save us!</div>' +
            " A gargantuan creature has appeared from the depths of Celior forest and invaded Ikaanos. It's currently roaming through Kasey's Park and Stokke Hills until someone takes it out. <br>" +
            '<div class="tex10px"><br></div> New enemy PoI added (Kasey\'s Park)! <br><div class="tex10px"><br>' +
            '</div><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="red">-5</div>' +
            '</li><li><strong>Prosperity (Ikaanos):</strong> <div class="red">-5</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control -= 5;
          text(' ');
          t.ika.prosp -= 5;
          text(' ');
          s.terrormonster = 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 76) {
        html(
          '<center><div class="tex18px"><strong>- MONSOON GIFTS -</strong></div></center><div class="tex10px">' +
            '<br></div>' +
            ' Due to unusually heavy rains in the Beryll Mountain range, Red River and Prometheus Lake have flooded the fertile farmlands of The North. This is a good thing, however, as the crops will grow well in the sediments left by the receding waters. <br>' +
            '<div class="tex10px"><br></div><strong>EFFECTS:</strong><br><li><strong>' +
            'Prosperity (Ikaanos):</strong> <div class="green">+5</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.prosp += 5;
          text(' ');
          s.flooded = 190;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 77) {
        html(
          '<center><div class="tex18px"><strong>- THE GREAT HAMILTON FIRE! -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' The majestic pre-severance skyscraper complex known as the "Riverwood Center" has burned to the ground. Republic authorities are looking into what caused the fire that destroyed one of the largest collections of Earth-produced items.  <br>' +
            '<br><strong>EFFECTS:</strong><br><li><strong>Prosperity (Ikaanos):</strong> <div class="red">' +
            '-2</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.prosp -= 2;
          text(' ');
          s.hamfire = 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 78) {
        if (s.pollapp === undefined) {
          text(' ');
          if (s.goldprice === undefined) {
            s.goldprice = 0;
          }
          text(' ');
          s.randesc = random(1, 10);
          text(' ');
          if (s.faction.ikaanos.control <= 4) {
            s.randesc -= 1;
          }
          text(' ');
          if (s.faction.ikaanos.control <= 19) {
            s.randesc -= 1;
          }
          text(' ');
          if (s.faction.ikaanos.prosp >= 75) {
            s.randesc += 1;
          }
          text(' ');
          if (s.faction.ikaanos.prosp >= 95) {
            s.randesc += 1;
          }
          text(' ');
          if (s.goldprice >= 75) {
            s.randesc += 2;
          }
          text(' ');
          if (s.goldprice <= -35) {
            s.randesc -= 2;
          }
          text(' ');
          if (s.randesc <= 5) {
            text(' ');
            s.goldprice += 5;
            text(' ');
          }
          text(' ');
          if (s.randesc >= 6) {
            s.goldprice -= 5;
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- THE GOLD STANDARD -</strong></div></center>' +
            '<div class="tex10px"><br></div> All business ventures on Raana are affected by the price of gold.   ',
        );
        if (s.randesc <= 5) {
          html(
            'Earlier today, the Bank of Ikaanos <div class="green">raised</div>' +
              ' the gold price by another five units!',
          );
        }
        text(' ');
        if (s.randesc >= 6) {
          html('Earlier today, the Bank of Ikaanos <div class="red">decreased</div> the gold price by five units!');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        el('li', {}, () => {
          html('<strong>Current gold modifier:</strong> ');
          if (s.goldprice >= 0) {
            text('+');
          }
          show(s.goldprice, '$goldprice');
        });
        html('<br>');
      }
      text(' ');
      if (s.pollroll === 79) {
        if (s.pollapp === undefined) {
          text(' ');
          s.pollapp = 1;
          text(' ');
          t.ika.corruption -= 3;
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- IN THE NAME OF CHRIST! -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' The Catholic Church has, with their recently renewed power, dealt a severe blow against the decrepitude and corruption of Ikaanos',
        );
        if (t.ika.corruption <= 9) {
          text(" - even if it's at a rather low level right now");
        }
        html(
          '. <br><br><strong>EFFECTS:</strong><br><li><strong>Corruption (Ikaanos):</strong> <div class="red">' +
            '-3</div></li><br>',
        );
      }
      text(' ');
      if (s.pollroll === 80) {
        if (s.pollapp === undefined) {
          s.pushcash = either(50, 80, 90, 25, 30);
        }
        html(
          '<center><div class="tex18px"><strong>- CRACKDOWN! -</strong></div></center><div class="tex10px"><br>' +
            '</div>' +
            " In an attempt to rid the streets of organized crime, The Republic has made a crackdown on House Carozza's assets. The attack has dealt a powerful blow to the shrouded house's business ventures. <br>" +
            '<br><strong>EFFECTS:</strong><br>',
        );
        el('li', {}, () => {
          html('<strong>Power (Carozza):</strong>');
          el('div', { class: 'red' }, () => {
            text('-');
            show(s.pushcash, '$pushcash');
          });
        });
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          s.faction.mob.power -= s.pushcash;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 81) {
        if (s.pollapp === undefined) {
          text(' ');
          if (s.taxrate === undefined) {
            s.taxrate = 0;
          }
          text(' ');
          s.taxrate += 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
          t.ika.control += 1;
          text(' ');
          t.ika.prosp -= 1;
          text(' ');
          t.ika.money += 2000000;
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- INCREASED TAXES -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' The council has decided to increase property tax throughout Ikaanos, in an attempt to raise revenues during the current troublesome times. <br>' +
            '<br><strong>EFFECTS:</strong><br>',
        );
        el('li', {}, () => {
          html('<strong>Tax factor (Ikaanos):</strong><div class="green">+1</div> (');
          show(s.taxrate, '$taxrate');
          text(')');
        });
        html(
          '<li><strong>Control (Ikaanos):</strong> <div class="green">+1</div></li><li><strong>' +
            'Prosperity (Ikaanos):</strong> <div class="red">-1</div></li><li><strong>Money (Ikaanos):</strong>' +
            ' <div class="green">+2,000,000</div></li><br>',
        );
      }
      text(' ');
      if (s.pollroll === 82) {
        if (s.pollapp === undefined) {
          text(' ');
          s.taxrate -= 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
          t.ika.prosp += 1;
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- DECREASED TAXES -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' Now that Ikaanos is back up on its feet, The council has, in an unexpected bout of generosity, decided to decrease property tax, bringing it back down to more manageable levels. <br>' +
            '<br><strong>EFFECTS:</strong><br><li><strong>Tax factor (Ikaanos):</strong> <div class="red">' +
            '-1</div></li><li><strong>Prosperity (Ikaanos):</strong> <div class="green">+1</div></li><br>',
        );
      }
      text(' ');
      if (s.pollroll === 83) {
        if (s.pollapp === undefined) {
          text(' ');
          s.pollapp = random(1, 5);
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- A NOTICEABLE TRANSACTION -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (s.pollapp === 1) {
          text('Ranian Delcor, a famous slave trainer-adventurer, has just');
        }
        text(' ');
        if (s.pollapp === 2) {
          text('The famous adventure crew known as "Reeper\'s Moon", have');
        }
        text(' ');
        if (s.pollapp === 3) {
          text('The notorious crew known as "Rasa Oltor" have recently');
        }
        text(' ');
        if (s.pollapp === 4) {
          text('Jeff Dalchrist, a famous warrior-adventurer, has recently');
        }
        text(' ');
        if (s.pollapp === 5) {
          text('Thomas Manglior, a famous bounty hunter, has recently');
        }
        html(
          ' purchased a H.U.L.C. armor set from The Transit Department in Emerald City. <br><br><strong>' +
            'EFFECTS:</strong><br><li><strong>H.U.L.C. sets supply (TD):</strong> <div class="red">-1</div></li>' +
            '<br>',
        );
      }
      text(' ');
      if (s.pollroll === 84) {
        html(
          '<center><div class="tex18px"><strong>- FAILED COUP ATTEMPT! -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' Earlier today, Lord Amir Hasan, a wanted fugitive believed to have been hiding out in the Prometheus region, tried to assassinate ',
        );
        if (s.faction.ikaanos.state === 1) {
          text('High Chancellor Mordecai during one of his walks in the southern wilderness.');
        } else {
          text('Chancellor Bianchi as she was on route to an associate in Redhaven.');
        }
        html(
          '<br><br>' +
            " The chancellor's security guards killed Mr. Hasan and his crew of hired soldiers during the incident. <br>" +
            '<br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="green">+1</div>' +
            '</li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control += 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
          s.amirfriend = 99;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 85) {
        html(
          '<center><div class="tex18px"><strong>- EMERGENCY MEASURES! -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' To stop the spiraling deterioration of Ikaanos, The Republic Council has decided to make noticeable infrastructure and military investments. <br>' +
            '<br><strong>EFFECTS:</strong><br><li><strong>Power value (Ikaanos):</strong> <div class="green">' +
            '+500</div></li><li><strong>Money (Ikaanos):</strong> <div class="red">-9,000,000</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.power += 500;
          text(' ');
          t.ika.money -= 9000000;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 86) {
        if (s.pollapp === undefined) {
          text(' ');
          s.faction.viking.power -= 50;
          text(' ');
          s.faction.viking.men -= 5;
          text(' ');
          s.pollapp = 1;
          text(' ');
          s.randesc = random(1, 4);
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- A POWERFUL BLOW (AESIR)! -</strong></div></center>' +
            '<div class="tex10px"><br></div> Enemies of the Aesir ',
        );
        if (s.randesc === 1) {
          text('(Red Tide deviants)');
        }
        text(' ');
        if (s.randesc === 2) {
          text('(frenzied Moon cultists)');
        }
        text(' ');
        if (s.randesc === 3) {
          text('(Warriors of Holeborn)');
        }
        text(' ');
        if (s.randesc === 4) {
          text('(Tempest Tribe)');
        }
        html(
          ' dealt a powerful blow to the Scandinavian infrastructure earlier this week, which has significantly weakened the growing Aesir influence in southern Ikaanos. <br>' +
            '<br><strong>EFFECTS:</strong><br><li><strong>Power value (Aesir tribe):</strong> <div class="red">' +
            '-50</div></li><li><strong>Warriors (Aesir tribe):</strong> <div class="red">-5</div></li><br>',
        );
      }
      text(' ');
      if (s.pollroll === 87) {
        if (s.pollapp === undefined) {
          text(' ');
          if (s.faction.christian.power >= 100) {
            text(' ');
            s.faction.christian.power -= 20;
            text(' ');
          } else {
            text(' ');
            s.faction.christian.power -= 2;
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
          s.randesc = random(1, 4);
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- A POWERFUL BLOW (CATHOLICS)! -</strong></div></center>' +
            '<div class="tex10px"><br></div> Enemies of The Catholic Church ',
        );
        if (s.randesc === 1) {
          text('(an Islamic cult)');
        }
        text(' ');
        if (s.randesc === 2) {
          text('(frenzied Moon cultists)');
        }
        text(' ');
        if (s.randesc === 3) {
          text('(Moon inquisitors)');
        }
        text(' ');
        if (s.randesc === 4) {
          text('(Lakka Maar raiders)');
        }
        html(
          ' dealt a powerful blow to the Christian infrastructure earlier this week, significantly weakening the growing Catholic influence in western Ikaanos. <br>' +
            '<br><strong>EFFECTS:</strong><br>',
        );
        el('li', {}, () => {
          html('<strong>Power value (Catholic Church):</strong>');
          el('div', { class: 'red' }, () => {
            if (s.faction.christian.power >= 100) {
              text('-20');
            } else {
              text('-2');
            }
          });
        });
        html('<br>');
      }
      text(' ');
      if (s.pollroll === 88) {
        text(' ');
        if (s.pollapp === undefined) {
          include('RanMale');
          s.randesc = t.name;
          text(' ');
          s.pushcash = t.surname;
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- ASSASSINATION! -</strong></div></center><div class="tex10px">' +
            '<br></div>' +
            ' One of Ikaanos\' renowned bounty hunters, Clea Vallas, has just liquidated a powerful "enemy" of The Republic. ',
        );
        if (s.faction.ikaanos.state === 1) {
          text('Unfortunately, her act has added even more turmoil to an already chaotic senate.');
        } else {
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        el('li', {}, () => {
          html('<strong>Killed:</strong> ');
          show(s.randesc, '$randesc');
          text(' ');
          show(s.pushcash, '$pushcash');
        });
        html('<li><strong>Control (Ikaanos):</strong> <div class="red">-1</div></li><br>');
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control -= 1;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 89) {
        html(
          '<center><div class="tex18px"><strong>- REBEL INVESTMENTS! -</strong></div></center>' +
            '<div class="tex10px"><br></div> The rebel army ',
        );
        if (s.randesc === 1) {
          text('has recently acquired two reverse-engineered M1 Howitzers through a shady Prometheus contact.');
        }
        text(' ');
        if (s.randesc === 2) {
          text('has purchased a large batch of combat armor suits from a trustworthy source in Kingsport.');
        }
        text(' ');
        if (s.randesc === 3) {
          text('has recently purchased 250,000 rounds of various ammunition in preparation for "The Great Assault". ');
        }
        text(' ');
        if (s.randesc === 4) {
          text('has recently acquired a newly-built gunboat from another rebel faction in Prometheus.');
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Power value (Rebels):</strong> <div class="green">' +
            '+50</div></li><li><strong>Money (Rebels):</strong> <div class="red">-$100,000</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          s.faction.rebel.power += 50;
          text(' ');
          s.faction.rebel.money -= 100000;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 90) {
        html(
          '<center><div class="tex18px"><strong>- FOR THE FREEDOM ALLIANCE! -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' The rebel army has recently strengthened their ranks with a platoon of able-bodied mercenaries. <br>' +
            '<br><strong>EFFECTS:</strong><br><li><strong>Fighters (Rebels):</strong> <div class="green">' +
            '+25</div></li><li><strong>Money (Rebels):</strong> <div class="red">-$50,000</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          s.faction.rebel.men += 25;
          text(' ');
          s.faction.rebel.money -= 50000;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 91) {
        text(' ');
        if (s.faction.ikaanos.state === 1) {
          if (s.pollapp === undefined) {
            text(' ');
            s.pollapp = random(1, 7);
            text(' ');
            s.faction.ikaanos.power += 2;
            text(' ');
            if (s.pollapp >= 6) {
              s.faction.rebel.power += 4;
            }
            text(' ');
          }
          html(
            '<center><div class="tex18px"><strong>- UNJUSTIFIED PURGE -</strong></div></center>' +
              '<div class="tex10px"><br></div>' +
              ' Chancellor Mordecai has ordered the imprisonment of an Ikaanian family, citing obscure "government-hostile" accusations that are never publicly revealed.  ',
          );
          if (s.pollapp === 1) {
            text(
              "To make an extraordinary grisly example, Chancellor Mordecai also sends off the family's children to work as gritter slaves at a remote Skyguard camp.",
            );
          }
          text(' ');
          if (s.pollapp === 2) {
            text("Rumors later reveal that Mordecai takes the family's oldest daughter as his own personal sex slave.");
          }
          text(' ');
          if (s.pollapp === 3) {
            text(
              'Grisly rumors later reveal that the entire family was "vented" out into space through one of USS Seneca\'s airlocks.',
            );
          }
          text(' ');
          if (s.pollapp === 4) {
            text(
              "Rumors later reveal that Mordecai Adler had a sexual interest in one the family's beautiful daughters. ",
            );
          }
          text(' ');
          if (s.pollapp === 5) {
            text(
              "The entire family, including all the children, is sentenced to a life-time of hard labor in one of Skyguard's remote prison camps.",
            );
          }
          text(' ');
          if (s.pollapp === 6) {
            text(
              'The horribly unjustified execution of the family elders, performed in public, ignites a rebellious spark in the lower masses of Ikaanos.',
            );
          }
          text(' ');
          if (s.pollapp === 7) {
            text(
              "Chaos later erupts when the family's father is freed by an angry mob just before his execution. The mob is neutralized by skyguard forces, resulting in over a dozen deaths but also a lingering public anger.",
            );
          }
          html(
            '<br><br><strong>EFFECTS:</strong><br><li><strong>Power Value (Ikaanos):</strong> <div class="green">' +
              '+2</div></li>',
          );
          if (s.pollapp >= 6) {
            html('<li><strong>Power Value (Rebels):</strong> <div class="green">+4</div></li>');
          }
          if (s.pollapp === 5 && s.sats !== undefined) {
            text(' ');
            s.sats.male += 5;
            text(' ');
          }
          html('<br>');
        }
        text('   ');
        if (s.faction.ikaanos.state === 2) {
          if (s.pollapp === undefined) {
            text(' ');
            s.pollapp = random(1, 7);
            text('  ');
            if (s.npc.av11.state === 1) {
              text(' ');
              s.pollapp = 8;
              text(' ');
              s.faction.ikaanos.power -= 50;
              text(' ');
            }
            text(' ');
            if (s.pollapp === 1) {
              s.faction.ikaanos.power += 50;
            }
            text(' ');
            if (s.pollapp === 2) {
              s.faction.ikaanos.lib += 1;
            }
            text(' ');
            if (s.pollapp === 3) {
              text(' ');
              s.faction.ikaanos.men += 55;
              text(' ');
            }
            text(' ');
            if (s.pollapp === 4) {
              if (s.npc.av11.likesadist >= 70) {
                s.faction.ikaanos.corruption += 1;
                text(' ');
              } else {
                text(' ');
                s.faction.ikaanos.corruption -= 1;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pollapp === 5) {
              if (s.npc.av11.willpower >= 15) {
                s.faction.ikaanos.power += 100;
                text(' ');
              } else {
                text(' ');
                s.faction.ikaanos.control -= 1;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            if (s.pollapp === 6) {
              text(' ');
              s.faction.ikaanos.money += 100000;
              text(' ');
            }
            text(' ');
            if (s.pollapp === 7) {
              if (s.npc.av11.willpower >= 15) {
                s.faction.ikaanos.power += 100;
                text(' ');
                s.faction.kymanto.power -= 100;
                s.faction.cyker.power -= 100;
                text('  ');
              } else {
                text(' ');
                s.faction.ikaanos.power -= 150;
                text(' ');
              }
              text(' ');
            }
            text(' ');
            s.cname = either(
              'Church of',
              'Masters of',
              'Siblings of',
              'Brotherhood of',
              'Sisterhood of',
              'The order of',
            );
            text(' ');
            s.cname2 = either(
              'our Beloved Daughters',
              'the Pussy',
              'the glowing Hole',
              'the chiseled body',
              'the lean Goddess',
              'the naked Goddess',
            );
            text(' ');
          }
          html(
            '<center><div class="tex18px"><strong>- CHANCELLOR BIANCHI -</strong></div></center>' +
              '<div class="tex10px"><br></div>',
          );
          if (s.pollapp === 1) {
            text(
              'Aria Bianchi made a "poverty walk" earlier today, visiting many poor families in the Marston-Westside area. This action has increased the Third Republic\'s popularity!',
            );
          }
          text(' ');
          if (s.pollapp === 2) {
            text(
              'Aria Bianchi passed a minor law earlier today, providing more rights to women, orphans and the severely handicapped. ',
            );
          }
          text(' ');
          if (s.pollapp === 3) {
            text(
              "Our great Chancellor managed to persuade a team of loyalist soldiers to join her cause, which has strengthened The Third Republic's forces.",
            );
          }
          text(' ');
          if (s.pollapp === 4) {
            if (s.npc.av11.likesadist >= 70) {
              html('Earlier today, Aria Bianchi lifted a ban on one of the <em>many</em> sex cults (');
              show(s.cname, '$cname');
              text(' ');
              show(s.cname2, '$cname2');
              text(") that was prohibited by The Church under Mordecai's reign.");
            } else {
              text("Aria passed a ban on one of Ikaanos' many depraved sex cults (");
              show(s.cname, '$cname');
              text(' ');
              show(s.cname2, '$cname2');
              text(') earlier today.');
            }
            text(' ');
          }
          text(' ');
          if (s.pollapp === 5) {
            text(' ');
            if (s.npc.av11.willpower <= 14) {
              text("Earlier today, Aria Bianchi's frail ");
              hovertip('Willpower below 15', () => {
                html('<div class="red">mind state</div>');
              });
              text(' was made clear when a group of Church Representatives grilled her during a senate hearing.');
            } else {
              text(
                'Earlier today, Ezra Waylen managed to thwart an assassination attempt directed against Aria Bianchi! Thank the Moons!',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.pollapp === 6) {
            text(
              "Earlier this week, Aria Bianchi's accountants managed to find a hidden cache of Second Republic gold, adding a sizeable amount of cash to the state treasury.",
            );
          }
          text(' ');
          if (s.pollapp === 7) {
            text(' ');
            if (s.npc.av11.willpower <= 14) {
              text("Earlier today, Aria Bianchi's frail ");
              hovertip('Willpower below 15', () => {
                html('<div class="red">mind state</div>');
              });
              text(' forced her to give in to the will of The Great Houses during a senate meeting.');
            } else {
              text(
                'Earlier today, during a senate hearing, Aria successfully thwarted the power of the great houses of Ikaanos.',
              );
            }
            text(' ');
          }
          text(' ');
          if (s.pollapp === 8) {
            text(
              " Unfortunately, Aria spent the night at the house of one of her mercenaries and wasn't available at her office during an important event.  ",
            );
          }
          html('<br><br><strong>EFFECTS:</strong><br>');
          if (s.pollapp === 1) {
            html('<li><strong>Power Value (Ikaanos):</strong> <div class="green">+500</div></li>');
          }
          text(' ');
          if (s.pollapp === 2) {
            html('<li><strong>Liberty (Ikaanos):</strong> <div class="green">+1</div></li>');
          }
          text(' ');
          if (s.pollapp === 3) {
            html('<li><strong>Soldiers (Ikaanos):</strong> <div class="green">+55</div></li>');
          }
          text(' ');
          if (s.pollapp === 4) {
            text(' ');
            if (s.npc.av11.likesadist >= 70) {
              html('<li><strong>Corruption (Ikaanos):</strong> <div class="green">+1</div></li>');
            } else {
              html('<li><strong>Corruption (Ikaanos):</strong> <div class="red">-1</div></li>');
            }
            text(' ');
          }
          text(' ');
          if (s.pollapp === 5) {
            text(' ');
            if (s.npc.av11.willpower >= 15) {
              html('<li><strong>Power Value (Ikaanos):</strong> <div class="green">+100</div></li>');
            } else {
              html('<li><strong>Control (Ikaanos):</strong> <div class="red">-1</div></li>');
            }
            text(' ');
          }
          text(' ');
          if (s.pollapp === 6) {
            html('<li><strong>Money (Ikaanos):</strong> <div class="green">+100,000</div></li>');
          }
          text(' ');
          if (s.pollapp === 7) {
            text(' ');
            if (s.npc.av11.willpower >= 15) {
              html(
                '<li><strong>Power Value (Ikaanos):</strong> <div class="green">+100</div></li><li><strong>' +
                  'Power Value (Cyker):</strong> <div class="red">-100</div></li><li><strong>' +
                  'Power Value (Kymanto):</strong> <div class="red">-100</div></li>',
              );
            } else {
              html('<li><strong>Power Value (Ikaanos):</strong> <div class="red">-150</div></li>');
            }
            text(' ');
          }
          text(' ');
          if (s.pollapp === 8) {
            html('<li><strong>Power Value (Ikaanos):</strong> <div class="red">-50</div></li>');
          }
          html('<br>');
        }
        text('  ');
      }
      text(' ');
      if (s.pollroll === 92) {
        text(' ');
        if (s.faction.ikaanos.state === 1) {
          text(' ');
          if (s.quest_smr >= 63) {
            if (s.pollapp === undefined) {
              text(' ');
              s.pollapp = 1;
              text(' ');
              if (s.adlers === undefined) {
                s.adlers = 0;
              }
              text(' ');
              s.adlers += 1;
              text(' ');
              if (s.adlers === 1) {
                s.faction.ikaanos.control -= 2;
              }
              text(' ');
              if (s.adlers === 2) {
                s.faction.ikaanos.control -= 3;
              }
              text(' ');
              if (s.adlers === 3) {
                text(' ');
                s.faction.ikaanos.control -= 1;
                text(' ');
                s.faction.ikaanos.power += 500;
                text(' ');
              }
              text(' ');
              if (s.adlers >= 4) {
                s.faction.ikaanos.control -= 3;
                text(' ');
                s.faction.ikaanos.power -= 100;
                text(' ');
                s.adlers = 4;
              }
              text(' ');
            }
            el('center', {}, () => {
              el('div', { class: 'tex18px' }, () => {
                el('strong', {}, () => {
                  text('- ');
                  if (s.adlers === 3) {
                    text('THE FALL OF HOUSE LANCOUR ');
                  } else {
                    text('THE ADLERS');
                  }
                  text(' -');
                });
              });
            });
            html('<div class="tex10px"><br></div>');
            if (s.adlers === 1) {
              html(
                " Rumors are circulating that Chancellor Mordecai no longer responds to envoys or turns up at scheduled meetings with his administrators, questioning The Adlers' control over Ikaanos.  <br>" +
                  '<br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="red">-2</div>' +
                  '</li>',
              );
            }
            text(' ');
            if (s.adlers === 2) {
              html(
                " Mordecai Adler has officially gone missing – his chambers on USS Seneca are empty and nobody's heard from him in ages. <br>" +
                  '<br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="red">-3</div>' +
                  '</li>',
              );
            }
            text(' ');
            if (s.adlers === 3) {
              html(
                " After spending many months in prison, Ikaanos' former mayor, Philip Lancour, is publicly executed by hanging on Crystal Square outside The Arena. While his death further cements the power of House Adler, the gruesome display has the opposite effect on the republic's stability.   <br>" +
                  '<br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="red">-1</div>' +
                  '</li><li><strong>Power (Ikaanos):</strong> <div class="green">+500</div></li>',
              );
            }
            text(' ');
            if (s.adlers >= 4) {
              html(
                " After Mordecai Adler's disappearance, the power of House Adler is slowly diminishing.  <br><br>" +
                  '<strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="red">-3</div></li>' +
                  '<li><strong>Power (Ikaanos):</strong> <div class="red">-100</div></li>',
              );
            }
            html('<br>');
          } else {
            if (s.pollapp === undefined) {
              text(' ');
              s.faction.ikaanos.corruption += 1;
              text(' ');
              s.faction.ikaanos.money -= 10000;
              text(' ');
              s.sats.fem -= 2;
              text(' ');
              s.pollapp = 1;
              text(' ');
              if (s.impcol === undefined) {
                s.impcol = 12;
              }
              text(' ');
              s.impcol += 1;
              text(' ');
            }
            html(
              '<center><div class="tex18px"><strong>- THE COLLECTION -</strong></div></center><div class="tex10px">' +
                '<br></div>' +
                ' Rumors are currently circulating that Chancellor Mordecai Adler recently added another innocent girl to his collection of "imperial sex slaves".   <br>' +
                '<br><strong>Current collection:</strong> ',
            );
            show(s.impcol, '$impcol');
            html(
              '. <br><br><strong>EFFECTS:</strong><br><li><strong>Corruption (Ikaanos):</strong>' +
                ' <div class="green">+1</div></li><li><strong>Money (Ikaanos):</strong> <div class="red">' +
                '-$10,000</div></li><li><strong>Slave market demand:</strong> <div class="green">+2</div></li><br>',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.faction.ikaanos.state === 2) {
          if (s.pollapp === undefined) {
            text(' ');
            s.faction.ikaanos.corruption += 1;
            text(' ');
            s.faction.ikaanos.money -= 50000;
            text(' ');
            s.pollapp = 1;
            text(' ');
            s.ezraevent = 1;
            text(' ');
          }
          html(
            '<center><div class="tex18px"><strong>- THE MARRIAGE OF EZRA WAYLEN -</strong></div></center>' +
              '<div class="tex10px"><br></div>' +
              " Today, Marshal Ezra Waylen married the daughter of Moussa Assiatou, a former Mordecai loyalist. The extravagant marriage will be spoken about for years, even if rumors say it's purely political and that Marshal Waylen has his feelings elsewhere.   <br>" +
              '<br><strong>EFFECTS:</strong><br><li><strong>Corruption (Ikaanos):</strong> <div class="green">' +
              '+1</div></li><li><strong>Money (Ikaanos):</strong> <div class="red">-$50,000</div></li><br>',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 93) {
        text(' ');
        if (s.orbitevent >= 2 && s.orbitevent <= 3) {
          if (s.pollapp === undefined) {
            text(' ');
            s.pollapp = random(1, 5);
            text(' ');
            if (s.orbitevent === 2) {
              text(' ');
              s.faction.rebel.men -= 213;
              text(' ');
              s.faction.rebel.power -= 300;
              text(' ');
            }
            text(' ');
            if (s.orbitevent === 3) {
              text(' ');
              s.faction.rebel.men -= 40;
              text(' ');
              s.faction.rebel.power -= 50;
              text(' ');
            }
            text(' ');
            if (s.effect === true) {
              text(' ');
              audio('explo1', 'play');
              text(' ');
            }
            text(' ');
          }
          html(
            '<center><div class="tex18px"><strong>- ORBITAL BOMBARDMENT! -</strong></div></center>' +
              '<div class="tex10px"><br></div> May The Moons save us!  <br><br>',
          );
          if (s.orbitevent === 2) {
            text(
              ' An Omega P-99 stellar missile has been fired from USS Seneca, hitting a temporary rebel stronghold in Marston Avenue. ',
            );
          }
          text(' ');
          if (s.orbitevent === 3) {
            text(
              ' A massive ion beam has been fired from USS Seneca, killing at least three dozen rebel fighters stationed in a Whitehaven fortress.  ',
            );
          }
          html('<br><br><strong>EFFECTS:</strong><br>');
          if (s.orbitevent === 2) {
            html(
              '<li><strong>Fighters (Third Republic):</strong> <div class="red">-213</div></li><li><strong>' +
                'Power (Third Republic):</strong> <div class="red">-300</div></li>',
            );
          }
          text(' ');
          if (s.orbitevent === 3) {
            html(
              '<li><strong>Fighters (Third Republic):</strong> <div class="red">-40</div></li><li><strong>' +
                'Power (Third Republic):</strong> <div class="red">-50</div></li>',
            );
          }
          html('<br>');
        } else {
          if (s.pollapp === undefined) {
            text(' ');
            s.pollapp = random(1, 5);
            text(' ');
            s.faction.rebel.men += 100;
            text(' ');
            s.faction.rebel.money -= 300000;
            text(' ');
          }
          html(
            '<center><div class="tex18px"><strong>- REBEL REINFORCEMENTS -</strong></div></center>' +
              '<div class="tex10px"><br></div> The rebel faction has just hired a company (100 soldiers) ',
          );
          if (s.pollapp === 1) {
            text('hailing from the Vetlanda raider kingdoms.');
          }
          text(' ');
          if (s.pollapp === 2) {
            text('mostly made up of disgruntled peasants.');
          }
          text(' ');
          if (s.pollapp === 3) {
            text('of random mercenaries.');
          }
          text(' ');
          if (s.pollapp === 4) {
            text('made up of scattered freedom fighters.');
          }
          text(' ');
          if (s.pollapp === 5) {
            text('of anti-Ikaanian fighters from Prometheus.');
          }
          html(
            '<br><br><strong>EFFECTS:</strong><br><li><strong>Fighters (Rebels):</strong> <div class="green">' +
              '+100</div></li><li><strong>Money (Rebels):</strong> <div class="red">-$300,000</div></li><br>',
          );
        }
        text('  ');
      }
      text(' ');
      if (s.pollroll === 94) {
        if (s.pollapp === undefined) {
          text(' ');
          s.pollapp = 1;
          text(' ');
          if (s.nwo === undefined) {
            s.nwo = 0;
          }
          text(' ');
          s.nwo += 1;
          text(' ');
          if (s.nwo === 1) {
            text(' ');
            t.ika.men += 500;
            text(' ');
            t.ika.power += 1000;
            text(' ');
            t.ika.control += 2;
            text(' ');
          }
          text(' ');
          if (s.nwo === 2) {
            text(' ');
            if (s.npc.av11.willpower >= 60) {
              text(' ');
              s.pollapp = 1;
              text(' ');
              t.ika.power += 1000;
              text(' ');
              t.ika.control += 6;
              text(' ');
              s.faction.rr.power -= 500;
              text(' ');
            }
            text(' ');
            if (s.npc.av11.willpower >= 15 && s.npc.av11.willpower <= 59) {
              text(' ');
              s.pollapp = 2;
              text(' ');
              t.ika.power += 100;
              text(' ');
            }
            text(' ');
            if (s.npc.av11.willpower <= 14) {
              text(' ');
              s.pollapp = 3;
              text(' ');
              t.ika.power -= 500;
              text(' ');
              t.ika.control -= 5;
              text(' ');
              s.faction.rr.power += 500;
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.nwo === 3) {
            text(' ');
            if (s.npc.av11.warfame >= 600) {
              text(' ');
              s.pollapp = 1;
              text(' ');
              t.ika.power += 1000;
              text(' ');
              t.ika.control += 4;
              text(' ');
              s.faction.rr.power -= 500;
              text(' ');
              t.ika.men -= 50;
              text(' ');
            }
            text(' ');
            if (s.npc.av11.warfame >= 200 && s.npc.av11.warfame <= 599) {
              text(' ');
              s.pollapp = 2;
              text(' ');
              t.ika.power += 500;
              text(' ');
              s.faction.rr.power -= 500;
              text(' ');
              t.ika.men -= 150;
              text(' ');
            }
            text(' ');
            if (s.npc.av11.warfame <= 199) {
              text(' ');
              s.pollapp = 3;
              text(' ');
              t.ika.power -= 500;
              text(' ');
              t.ika.men -= 250;
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.nwo === 4) {
            text(' ');
            if (s.npc.av11.admin >= 100) {
              text(' ');
              s.pollapp = 1;
              text(' ');
              t.ika.prosp += 5;
              text(' ');
              t.ika.money += 50000000;
              text(' ');
            }
            text(' ');
            if (s.npc.av11.admin >= 60 && s.npc.av11.admin <= 99) {
              text(' ');
              s.pollapp = 2;
              text(' ');
              t.ika.prosp += 2;
              text(' ');
              t.ika.money += 5000000;
              text(' ');
            }
            text(' ');
            if (s.npc.av11.admin <= 59) {
              text(' ');
              s.pollapp = 3;
              text(' ');
              t.ika.money += 500000;
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.nwo === 5) {
            text(' ');
            if (s.npc.av11.likesadist >= 70) {
              text(' ');
              s.pollapp = 1;
              text(' ');
              t.ika.corruption += 5;
              text(' ');
              t.ika.money += 500000;
              text(' ');
              s.faction.moon.power -= 500;
              text(' ');
            }
            text(' ');
            if (s.npc.av11.likesadist <= 69 && s.npc.av11.likesadist >= 30) {
              text(' ');
              s.pollapp = 2;
              text(' ');
              t.ika.control += 1;
              text(' ');
              t.ika.lib += 5;
              text(' ');
            }
            text(' ');
            if (s.npc.av11.likesadist <= 29) {
              text(' ');
              s.pollapp = 3;
              text(' ');
              t.ika.control += 1;
              text(' ');
              t.ika.lib += 15;
              text(' ');
              t.ika.corruption -= 10;
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        html(
          '<center><div class="tex18px"><strong>- NEW WORLD ORDER -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (s.nwo === 1) {
          html(
            " Chancellor Bianchi has formally appointed Ezra Waylen as Ikaanos' new marshal. His inauguration also comes with a new Space Marine reform, featuring many former Mordecai loyalists.<br>" +
              '<br><strong>EFFECTS:</strong><br><li><strong>Soldiers (Ikaanos):</strong> <div class="green">' +
              '+500</div></li><li><strong>Power Value (Ikaanos):</strong> <div class="green">+1,000</div></li><li>' +
              '<strong>Control (Ikaanos):</strong> <div class="green">+2</div></li>',
          );
        }
        text(' ');
        if (s.nwo === 2) {
          text(" Earlier today, Chancellor Bianchi attempted to cleanse the senate from Mordecai's loyalists.  ");
          if (s.pollapp === 1) {
            el('div', { class: 'green' }, () => {
              hovertip('WILLPOWER 60+', () => {
                text('Success!');
              });
            });
            text(
              " The Chancellor's resilience is enough to route even a powerful Cyker Lord from the court house of Ikaanos.",
            );
          }
          text(' ');
          if (s.pollapp === 2) {
            el('div', { class: 'green' }, () => {
              hovertip('WILLPOWER 15+', () => {
                text('Minor Success!');
              });
            });
            html(
              " The Chancellor doesn't have enough <em>character</em>" +
                " to affect the loyalist faction. She's able to voice her concerns enough to establish new support, however.",
            );
          }
          text(' ');
          if (s.pollapp === 3) {
            el('div', { class: 'red' }, () => {
              hovertip('WILLPOWER below 15.', () => {
                text('Failure!');
              });
            });
            text(
              " The Chancellor's broken mind state causes more damage than good, voicing concerns if she's really the right person for the job.",
            );
          }
          html('<br><br><strong>EFFECTS:</strong><br>');
          if (s.pollapp === 1) {
            html(
              '<li><strong>Power Value (Ikaanos):</strong> <div class="green">+1,000</div></li><li><strong>' +
                'Control (Ikaanos):</strong> <div class="green">+6</div></li><li><strong>' +
                'Power value (Rogue Republic):</strong> <div class="red">-500</div></li>',
            );
          }
          text(' ');
          if (s.pollapp === 2) {
            html('<li><strong>Power Value (Ikaanos):</strong> <div class="green">+100</div></li>');
          }
          text(' ');
          if (s.pollapp === 3) {
            html(
              '<li><strong>Power Value (Ikaanos):</strong> <div class="red">-500</div></li><li><strong>' +
                'Control (Ikaanos):</strong> <div class="red">-5</div></li><li><strong>' +
                'Power value (Rogue Republic):</strong> <div class="green">+500</div></li>',
            );
          }
          text(' ');
        }
        text('  ');
        if (s.nwo === 3) {
          text(
            ' Earlier this week, Chancellor Bianchi planned and ordered Marshal Waylen to storm a rogue Space Marine stronghold outside Ikaanos. ',
          );
          if (s.pollapp === 1) {
            el('div', { class: 'green' }, () => {
              hovertip('War fame 500+.', () => {
                text('Success!');
              });
            });
            text(' The Chancellor executes a perfect attack that leaves the Rogue Republic dangling from a rope. ');
          }
          text(' ');
          if (s.pollapp === 2) {
            el('div', { class: 'green' }, () => {
              hovertip('War fame 250+.', () => {
                text('Minor Success!');
              });
            });
            text(" The Chancellor's attack succeeds in taking the stronghold – although with noticeable losses.");
          }
          text(' ');
          if (s.pollapp === 3) {
            el('div', { class: 'red' }, () => {
              hovertip('War fame below 200.', () => {
                text('Failure!');
              });
            });
            text(" The Marshal's forced to retreat after taking heavy losses!");
          }
          html('<br><br><strong>EFFECTS:</strong><br>');
          if (s.pollapp === 1) {
            html(
              '<li><strong>Power Value (Ikaanos):</strong> <div class="green">+1,000</div></li><li><strong>' +
                'Control (Ikaanos):</strong> <div class="green">+4</div></li><li><strong>' +
                'Power value (Rogue Republic):</strong> <div class="red">-500</div></li>',
            );
          }
          text(' ');
          if (s.pollapp === 2) {
            html(
              '<li><strong>Power Value (Ikaanos):</strong> <div class="green">+500</div></li><li><strong>' +
                'Soldiers (Ikaanos):</strong> <div class="red">-150</div></li><li><strong>' +
                'Power Value (Rogue Republic):</strong> <div class="red">-500</div></li>',
            );
          }
          text(' ');
          if (s.pollapp === 3) {
            html(
              '<li><strong>Power Value (Ikaanos):</strong> <div class="red">-250</div></li><li><strong>' +
                'Soldiers (Ikaanos):</strong> <div class="red">-250</div></li>',
            );
          }
          text(' ');
        }
        text('  ');
        if (s.nwo === 4) {
          text(
            " After weeks of prosecutions, hunting down former accountants and wringing the powerful Ikaanian Bank Director, Chancellor Aria tries to secure some of The Second Republic's old money. ",
          );
          if (s.pollapp === 1) {
            el('div', { class: 'green' }, () => {
              hovertip('Administration 100+.', () => {
                text('Success!');
              });
            });
            text(
              " The Chancellor's exemplary administration skills have added a sizeable balance of cash to her coffers. ",
            );
          }
          text(' ');
          if (s.pollapp === 2) {
            el('div', { class: 'green' }, () => {
              hovertip('Administration 60+.', () => {
                text('Minor Success!');
              });
            });
            text(
              " The Chancellor and her team have failed to catch the major cash drain going into The Rogue Republic. They've managed to secure two big funds, however, that'll hopefully make a difference for future investments.",
            );
          }
          text(' ');
          if (s.pollapp === 3) {
            el('div', { class: 'red' }, () => {
              hovertip('Administration below 60.', () => {
                text('Failure!');
              });
            });
            text(
              ' The Chancellor and her accountants have completely failed to catch the flow of gold leaving Ikaanos these past days. Only minor state funds remain.',
            );
          }
          html('<br><br><strong>EFFECTS:</strong><br>');
          if (s.pollapp === 1) {
            html(
              '<li><strong>Cash (Ikaanos):</strong> <div class="green">+$50,000,000</div></li><li><strong>' +
                'Prosperity (Ikaanos):</strong> <div class="green">+5</div></li>',
            );
          }
          text(' ');
          if (s.pollapp === 2) {
            html(
              '<li><strong>Cash (Ikaanos):</strong> <div class="green">+$5,000,000</div></li><li><strong>' +
                'Prosperity (Ikaanos):</strong> <div class="green">+2</div></li>',
            );
          }
          text(' ');
          if (s.pollapp === 3) {
            html('<li><strong>Cash (Ikaanos):</strong> <div class="green">+$500,000</div></li>');
          }
          text(' ');
        }
        text(' ');
        if (s.nwo === 5) {
          text(" Chancellor Aria has made a noticeable reform of The Second Republic's constitution.  ");
          if (s.pollapp === 1) {
            el('div', { class: 'green' }, () => {
              hovertip('Corruption 70+.', () => {
                text('Corruption focus:');
              });
            });
            text(
              ' More extravagance, sexual liberty and confiscation of Church Assets are the most significant adjustments. ',
            );
          }
          text(' ');
          if (s.pollapp === 2) {
            el('div', { class: 'green' }, () => {
              hovertip(' Corruption above 30.', () => {
                text('Democratic focus:');
              });
            });
            text(
              ' Libertarian reforms, "power to the people" and personal freedom are key points throughout her new legislation.',
            );
          }
          text(' ');
          if (s.pollapp === 3) {
            el('div', { class: 'green' }, () => {
              hovertip('Corruption below 30:', () => {
                text('Puritan focus: ');
              });
            });
            text(
              ' The new legislation key points are freedom, equality, diversity and crackdowns on sexually abusive behavior.',
            );
          }
          html('<br><br><strong>EFFECTS:</strong><br>');
          if (s.pollapp === 1) {
            html(
              '<li><strong>Corruption (Ikaanos):</strong> <div class="green">+5</div></li><li><strong>' +
                'Money (Ikaanos):</strong> <div class="green">+$500,000</div></li><li><strong>' +
                'Power Value (CTM):</strong> <div class="red">-500</div></li>',
            );
          }
          text(' ');
          if (s.pollapp === 2) {
            html(
              '<li><strong>Control (Ikaanos):</strong> <div class="green">+1</div></li><li><strong>' +
                'Liberty (Ikaanos):</strong> <div class="green">+5</div></li>',
            );
          }
          text(' ');
          if (s.pollapp === 3) {
            html(
              '<li><strong>Control (Ikaanos):</strong> <div class="green">+1</div></li><li><strong>' +
                'Corruption (Ikaanos):</strong> <div class="red">-10</div></li><li><strong>' +
                'Liberty (Ikaanos):</strong> <div class="green">+15</div></li>',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 95) {
        if (s.pollapp === undefined) {
          text(' ');
          s.pollapp = random(1, 5);
          text(' ');
          if (s.faction.ikaanos.lib <= 1) {
            s.pollapp += 1;
          }
          text(' ');
          if (s.faction.ikaanos.lib <= 19) {
            s.pollapp += 1;
          }
          text(' ');
          if (s.faction.ikaanos.lib >= 90) {
            s.pollapp -= 1;
          }
          text(' ');
          if (s.faction.ikaanos.lib >= 100) {
            s.pollapp -= 1;
          }
          text(' ');
          if (s.npc.av11.likesadist <= 49 && s.npc.av11.willpower >= 20 && s.faction.ikaanos.state === 2) {
            s.pollapp += 2;
          }
          text(' ');
          if (s.faction.ikaanos.state === 1) {
            text(' ');
            if (s.pollapp <= 4) {
              s.faction.ikaanos.lib -= 1;
            } else {
              s.faction.ikaanos.lib += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.faction.ikaanos.state === 2) {
            text(' ');
            if (s.npc.av11.willpower <= 14 || s.npc.av11.likesadist >= 70) {
              s.pollapp -= 1;
            }
            text(' ');
            if (s.pollapp <= 2) {
              text(' ');
              s.faction.ikaanos.lib -= 1;
              text(' ');
            } else {
              s.faction.ikaanos.lib += 1;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        html(
          '<center><div class="tex18px"><strong>- LIBERTARIAN CLASHES! -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (s.faction.ikaanos.state === 1) {
          text(' ');
          if (s.pollapp <= 4) {
            t.down = true;
            if (s.adlers >= 1) {
              text('Hawaii Adler');
            } else {
              text('Mordecai');
            }
            text(' has recently instituted a new law that inhibits the rights of the lower classes!');
          } else {
            text('In an unprecedented act of piety, ');
            if (s.adlers >= 1) {
              text('Hawaii');
            } else {
              text('Mordecai');
            }
            text(' Adler has instituted a law that releases some of the burdens of the middle classes of Ikaanos.');
          }
          text(' ');
        }
        text(' ');
        if (s.faction.ikaanos.state === 2) {
          text(' ');
          if (s.pollapp <= 2) {
            t.down = true;
            text(
              'In an unexpected turn of events, Aria Bianchi has recently re-instituted an old Second Republic Feudal Law that inhibits the rights of the lower classes.',
            );
          } else {
            text("Our great Chancellor has recently enacted a law that increases the freedom of Ikaanos' people.");
          }
          text(' ');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        el('li', {}, () => {
          html('<strong>Liberty (Ikaanos):</strong> ');
          if (t.down === true) {
            html('<div class="red">-1</div>');
          } else {
            html('<div class="green">+1</div>');
          }
        });
        html('<br>');
      }
      text(' ');
      if (s.pollroll === 96 || s.pollroll === 97) {
        if (s.pollapp === undefined) {
          s.pushcash = either(2, 5, 6, 2, 3);
        }
        html(
          '<center><div class="tex18px"><strong>- SCANDALOUS ACTIVITIES -</strong></div></center>' +
            '<div class="tex10px"><br></div> It has become known that ',
        );
        if (s.randesc === 1) {
          text(
            'a group of nuns at Westside Abbey were actively involving young novices in sexually oriented rituals that defied everything that is sacred. Fortunately, abbess Juventia quickly punished the nuns responsible for this devilish behavior. ',
          );
        }
        text(' ');
        if (s.randesc === 2) {
          text(
            "The Abbey of Westside Heights recently enrolled a corrupted noblewoman who's spread her demonic ideas amongst her sisters.",
          );
        }
        text(' ');
        if (s.randesc === 3) {
          text(
            'one of the higher ranked nuns at The Abbey of Westside Heights was (up until recently) the leader of a sex cult that indulged in heinous and female-corrupting deeds.',
          );
        }
        text(' ');
        if (s.randesc === 4) {
          text(
            'the holy library of Westside Abbey is housing a series of blasphemous books depicting soul-corrupting deeds that deeply "amazed" a substantial part of the abbey\'s novices. The books have been removed but their demonic content has deeply affected those who were foolish enough to read them.',
          );
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.faction.christian.power >= 200 || s.christianp === true) {
          html('<li><strong>Power Value (Catholic Church):</strong> <div class="red">-3</div></li>');
        }
        el('li', {}, () => {
          html('<strong>Corruption (enrolled NPCs):</strong>');
          el('div', { class: 'green' }, () => {
            text('+');
            show(s.pushcash, '$pushcash');
          });
        });
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.faction.christian.power >= 200) {
            s.faction.christian.power -= 3;
            s.christianp = true;
          }
          text(' ');
          for (t.nun of values(s.npc)) {
            text(' ');
            if (t.nun.dayblock === 26 && s.pushcash >= 1) {
              text(' ');
              t.nun.likesadist += s.pushcash;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 98) {
        if (s.quest_dengi === undefined) {
          s.quest_dengi = 0;
          s.dengi_men = random(5000, 5500);
        }
        if (
          s.pushcash === undefined &&
          s.quest_dengi !== 100 &&
          s.quest_dengi !== 99 &&
          s.quest_dengi !== 4 &&
          s.quest_dengi !== 10
        ) {
          s.pushcash = either(10, 12, 15, 10, 5);
          s.quest_dengi += 1;
        }
        if (s.lakewar >= 1 && s.lakewar <= 7) {
          text(' ');
          t.inwar = true;
          text(' ');
        }
        el('center', {}, () => {
          el('div', { class: 'tex18px' }, () => {
            el('strong', {}, () => {
              text('- ');
              if (s.quest_dengi === 1) {
                text('THE SCOURGE OF RAANA!');
              } else if (s.quest_dengi === 2) {
                text('THE SIEGE OF NEW TOKYO');
              } else if (s.quest_dengi === 3) {
                text('THE FALL OF DAKON CASTLE');
              } else if (s.quest_dengi === 4 && s.pushcash !== 99) {
                text('THE RISE OF THE DENGI KING');
              } else if (s.quest_dengi === 4 && s.pushcash === 99) {
                text('THE WRATH OF USS SENECA!');
              } else {
                text('THE FALL OF THE DENGI KING');
              }
              text(' -');
            });
          });
        });
        html('<div class="tex10px"><br></div>');
        if (s.quest_dengi === 1) {
          html(
            '<div class="red">May The Moons save us!</div>' +
              ' Reports are coming in that a legion of Dengi Marauders have left their infested swamp valleys and started raiding the fertile lands between Hakusan and Fort Terra. Survivors tell about unimaginable cruelty and cannibalism – an evil that could very well mean the end of the human race.   ',
          );
        }
        text(' ');
        if (s.quest_dengi === 2) {
          text(
            ' A vast army of Dengi Marauders, with numbers matching "the sands of Irendor" has laid siege to New Tokyo! ',
          );
          if (t.inwar === true) {
            text(
              'The ongoing war between Prometheus and Ikaanos has unfortunately severely exhausted the defending troops.',
            );
          } else {
            text('May the proud Hagui guards of Hakusan save us.');
          }
          text('  ');
        }
        text(' ');
        if (s.quest_dengi === 3) {
          text(
            ' With New Tokyo under siege, another group of Dengis have made it into the heart of Prometheus and taken Dakon Castle – but only after a proud last stance from the defending militia.   ',
          );
        }
        text(' ');
        if (s.quest_dengi === 4 && s.pushcash !== 99) {
          html(
            ' After successfully raiding the outer districts of New Tokyo, a warlord named <em>Azuk</em>' +
              " emerges as a self-proclaimed king from the unorganized masses of degenerate flesh. The enormous creature, measuring over eight feet tall, suddenly leads his army south, vowing to lay 'The Empire of Ikaanos' to ashes.   ",
          );
        }
        text(' ');
        if (s.quest_dengi === 4 && s.pushcash === 99) {
          text(
            ' An Omega P-99 stellar missile has been fired from USS Seneca, hitting a dengi camp just outside Ikaanos!  ',
          );
        }
        text(' ');
        if (s.quest_dengi === 100) {
          text(
            ' After inflicting catastrophic losses to the dengi menace for the past couple of weeks, our honorable Marshal of Ikaanos, ',
          );
          if (s.faction.ikaanos.state === 2) {
            text('Ezra Waylen');
          } else {
            text('Luke Hayes');
          }
          html(
            ', successfully led a war party to Bela\'s Marsh, where Azuk, the king of the dengis, was defeated. <div class="green">' +
              '<strong>Moons rejoice!</strong></div> The scourge is over!  ',
          );
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.quest_dengi === 1) {
          el('li', {}, () => {
            html('<strong>Prosperity (Ikaanos):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
          html('<li><strong>Control (Ikaanos):</strong> <div class="red">-2</div></li>');
        }
        text(' ');
        if (s.quest_dengi === 2) {
          el('li', {}, () => {
            html('<strong>Prosperity (Ikaanos):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
          html('<li><strong>Control (Ikaanos):</strong> <div class="red">-2</div></li>');
        }
        text(' ');
        if (s.quest_dengi === 3) {
          el('li', {}, () => {
            html('<strong>Prosperity (Ikaanos):</strong>');
            el('div', { class: 'red' }, () => {
              text('-');
              show(s.pushcash, '$pushcash');
            });
          });
          html('<li><strong>Control (Ikaanos):</strong> <div class="red">-2</div></li>');
        }
        text(' ');
        if (s.quest_dengi === 100) {
          html(
            '<li><strong>Prosperity (Ikaanos):</strong> <div class="green">+5 </div></li><li><strong>' +
              'Control (Ikaanos):</strong> <div class="green">+5</div></li>',
          );
        }
        text(' ');
        if (s.quest_dengi === 4 && s.pushcash === 99) {
          html('<li><strong>Warriors (Dengi tribe):</strong> <div class="red">-50</div></li>');
        }
        text(' ');
        if (s.quest_dengi === 4 && s.pushcash !== 99) {
          html('<li><strong>Journal updated!</strong></li><li><strong>New Enemy POIs added!</strong></li>');
          delete s.walker;
          if (s.mch.yardslot20.type === 15) {
            text(' ');
            if (s.mch.yardslot20.other5 >= 1) {
              text(' ');
              s.dengi_men -= s.mch.yardslot20.other5;
              text(' ');
            }
            text(' ');
            s.mch.yardslot20.other1 = 0;
            text(' ');
            s.mch.yardslot20.other2 = 0;
            text(' ');
            s.mch.yardslot20.other3 = 0;
            text(' ');
            s.mch.yardslot20.other5 = 0;
            text(' ');
          }
          s.dengi2en1 = 1;
          s.dengi2en2 = 1;
          s.dengi2en3 = 1;
          s.dengi2en4 = 1;
          s.dengi2en5 = 1;
          s.dengi2en6 = 1;
          s.dengi2en7 = 1;
          s.dengi2en8 = 1;
          s.dengi2en9 = 1;
          s.dengi2en10 = 1;
          s.dengi2en11 = 1;
          s.dengi2en12 = 1;
          s.dengi2en13 = 1;
          s.dengi2en14 = 1;
          s.dengi2en15 = 1;
          s.dengi2en16 = 1;
          s.dengi2en17 = 1;
          s.dengi2en18 = 1;
          s.dengi2en19 = 1;
          s.dengi2en20 = 1;
          s.dengi2en99 = 1;
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.quest_dengi === 100) {
            text('  ');
            t.ika.control += 5;
            text(' ');
            t.ika.prosp += 5;
            text(' ');
          }
          text(' ');
          if (s.quest_dengi <= 3) {
            text('  ');
            if (s.pushcash >= 1) {
              text(' ');
              t.ika.control -= 2;
              text(' ');
              t.ika.prosp -= s.pushcash;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.quest_dengi === 4 && s.pushcash === 99) {
            text(' ');
            if (s.effect === true) {
              text(' ');
              audio('explo1', 'play');
              text(' ');
            }
            text(' ');
            s.dengi_men -= 50;
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 99) {
        text(' ');
        if (s.pollapp === undefined) {
          s.pushcash = random(1, 4);
        }
        text('  ');
        if (s.quest_book === 4 || s.quest_book === 5) {
          html(
            '<center><div class="tex18px"><strong>- DEPRAVED EVENTS -</strong></div></center>' +
              '<div class="tex10px"><br></div>',
          );
          if (s.pushcash === 1) {
            text(
              'A large group of female students at The Academy have participated in corruptive actions with some kind of religious theme, spreading an unwholesomeness in the otherwise austere atmosphere in Whitehaven. ',
            );
          }
          text(' ');
          if (s.pushcash === 2) {
            text(
              'It has been revealed that a group of young women in Em City have been holding sex seances to an unknown deity. Unfortunately, their actions have not left Ikaanos untouched.',
            );
          }
          text(' ');
          if (s.pushcash === 3) {
            text(
              "Earlier today, a crazed female, who'd sworn fealty to an unknown deity, attacked a prominent male administrator in Hamilton Square. She was completely naked during the attack, adorned in strange eagle tattoos.",
            );
          }
          text(' ');
          if (s.pushcash === 4) {
            text(
              "Earlier today, a group of strangely-tattooed (and completely undressed) females entered the Republic Palace and attacked one of Ikaanos' district governors, leaving him and several of his guards mortally wounded. ",
            );
          }
          html('<br><br><strong>EFFECTS:</strong><br>');
          if (s.pushcash <= 2) {
            html('<li><strong>Corruption (Ikaanos):</strong> <div class="green">+2</div></li>');
          }
          text(' ');
          if (s.pushcash >= 3) {
            html('<li><strong>Control (Ikaanos):</strong> <div class="red">-2</div></li>');
          }
          html('<br>');
          if (s.pollapp === undefined) {
            text(' ');
            if (s.pushcash <= 2) {
              t.ika.corruption += 2;
            }
            text(' ');
            if (s.pushcash >= 3) {
              t.ika.control -= 2;
            }
            text(' ');
            s.pollapp = 1;
            text(' ');
          }
        } else {
          html(
            '<center><div class="tex18px"><strong>- FIRE! -</strong></div></center><div class="tex10px"><br>' +
              '</div>',
          );
          if (s.pushcash === 1) {
            text(
              'A large fire swept through a working-class district in Westside earlier today, laying waste to over a dozen houses. At least half-a-dozen people were also killed in the fire.',
            );
          }
          text(' ');
          if (s.pushcash === 2) {
            text(
              'A large pre-Severance building between Hamilton Square and Whitehaven has been ravaged by fire, which spread to nearby houses, killing at least a dozen ikaanians. ',
            );
          }
          text(' ');
          if (s.pushcash === 3) {
            text(
              'Earlier today, a massive fire destroyed over a dozen warehouses in The Docks district, engulfing goods worth at least one million raanic dollars.',
            );
          }
          text(' ');
          if (s.pushcash === 4) {
            text(
              'A devastating fire swept through South Redhaven earlier today, killing dozens and laying waste to a large number of old houses.',
            );
          }
          html(
            '<br><br><strong>EFFECTS:</strong><br><li><strong>Prosperity (Ikaanos):</strong> <div class="red">' +
              '-1</div></li>',
          );
          if (s.pollapp === undefined) {
            text(' ');
            t.ika.prosp -= 1;
            text(' ');
            s.pollapp = 1;
            text(' ');
          }
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 100) {
        html(
          '<center><div class="tex18px"><strong>- THE TERROR FROM THE DEEP -</strong></div></center>' +
            '<div class="tex10px"><br></div><div class="green">Citizens rejoice!</div>' +
            ' The creature that has been terrorizing Ikaanos is no more. <br><br>' +
            'Earlier today, this rampaging monstrosity, known as Goran-Ika, was defeated by a group of Space Marines led by The Lord Commander himself. <br>' +
            '<div class="tex10px"><br></div><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong>' +
            ' <div class="green">+1</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control += 1;
          text(' ');
          delete s.terrorkilledsg;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 101) {
        text('  ');
        if (s.stokkeen4 === 2 || s.stokkeen4holder === true) {
          html(
            '<center><div class="tex18px"><strong>- DISTILLERY EXPLODES! -</strong></div></center>' +
              '<div class="tex10px"><br></div>' +
              " One of Ikaanos' largest illegal distilleries down in Stokke Hills has been destroyed in a massive explosion that was felt all the way up to Redhaven. <br>" +
              '<br><strong>EFFECTS:</strong><br><li><strong>Business deal (Felton Gang):</strong> <div class="red">' +
              'Terminated!</div></li><br>',
          );
          if (s.pollapp === undefined) {
            text(' ');
            s.stokkeen4holder = true;
            text(' ');
            delete s.stokkeen4;
            text(' ');
            s.pollapp = 1;
            text(' ');
            if (s.effect === true) {
              audio('explo1', 'play');
            }
            text(' ');
          }
        } else {
          html(
            '<center><div class="tex18px"><strong>- FIRE! -</strong></div></center><div class="tex10px"><br>' +
              '</div>',
          );
          if (s.pushcash === undefined) {
            s.pushcash = random(1, 4);
          }
          if (s.pushcash === 1) {
            text(
              'A large fire swept through a working-class district in Westside earlier today, laying waste to over a dozen houses. At least half-a-dozen people were also killed in the fire.',
            );
          }
          text(' ');
          if (s.pushcash === 2) {
            text(
              'A large pre-Severance building between Hamilton Square and Whitehaven has been ravaged by fire, which spread to nearby houses, killing at least a dozen ikaanians. ',
            );
          }
          text(' ');
          if (s.pushcash === 3) {
            text(
              'Earlier today, a massive fire destroyed over a dozen warehouses in The Docks district, engulfing goods worth at least one million raanic dollars.',
            );
          }
          text(' ');
          if (s.pushcash === 4) {
            text(
              'A devastating fire swept through South Redhaven earlier today, killing dozens and laying waste to a large number of old houses.',
            );
          }
          html(
            '<br><br><strong>EFFECTS:</strong><br><li><strong>Prosperity (Ikaanos):</strong> <div class="red">' +
              '-1</div></li>',
          );
          if (s.pollapp === undefined) {
            text(' ');
            t.ika.prosp -= 1;
            text(' ');
            s.pollapp = 1;
            text(' ');
          }
        }
        text(' ');
      }
      text(' ');
      if (s.pollroll === 102) {
        html(
          '<center><div class="tex18px"><strong>- THE FALL OF THE HOLY MAIDEN -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' This evening, The Church of The Two Moons held a public Moon Court in Crystal Heights, where they sentenced Rhea Recuso, a fervent, catholic raider-crusader girl, to death by beheading.  <br>' +
            '<div class="tex10px"><br></div><strong>EFFECTS:</strong><br><li><strong>Power (CTM):</strong>' +
            ' <div class="green">+200</div></li><li><strong>Power (Catholics):</strong> <div class="red">' +
            '-50</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          s.faction.moon.power += 200;
          text(' ');
          s.faction.christian.power -= 50;
          text(' ');
          s.quest_catho11 = 100;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 103) {
        html(
          '<center><div class="tex18px"><strong>- CATHOLIC SCANDAL -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' Father Dacré, one of the proprietors of The Holy Virgin, has been exposed in a scandal revolving around ',
        );
        if (s.weatherroll === 1) {
          text('two nuns ');
        } else if (s.weatherroll === 2) {
          text('an old nun ');
        } else if (s.weatherroll === 3) {
          text('a beautiful abbey novice ');
        } else if (s.weatherroll === 4) {
          text("a prostitute from Furry's Tavern ");
        } else if (s.weatherroll === 5) {
          text('a young woman from the Catholic congregation ');
        } else if (s.weatherroll === 6) {
          text('a young woman taking confession ');
        } else if (s.weatherroll === 7) {
          text('a newly initiated nun ');
        } else {
          text('a distraught, christian widow ');
        }
        text('and ');
        if (s.lossroll === 1) {
          text('a mysterious chamber underneath the church. ');
        } else if (s.lossroll === 2) {
          text('an orgy taking place in an abandoned barn. ');
        } else if (s.lossroll === 3) {
          text('a book about erotic-occult arts. ');
        } else if (s.lossroll === 4) {
          text('a book filled with occult, blasphemous rites. ');
        } else if (s.lossroll === 5) {
          text('a blood-rite with erotic themes. ');
        } else {
          text('a strange, erotic-themed ritual from pre-Severance Earth. ');
        }
        html(
          '<br><div class="tex8px"><br></div>' +
            ' Father Dacré maintains that he is innocent but the event has cast a shadow over the Catholic Church, tarnishing its reputation and leaving many faithful shaken. <br>' +
            '<div class="tex8px"><br></div><strong>EFFECTS:</strong><br>',
        );
        if (s.faction.christian.power >= 50) {
          html('<li><strong>Power (Catholics):</strong> <div class="red">-10</div></li>');
        }
        text(' ');
        if (s.faction.christian.depravity <= 49) {
          html('<li><strong>Depravity (Catholics):</strong> <div class="green">+1</div></li>');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.faction.christian.depravity <= 49) {
            s.faction.christian.depravity += 1;
          }
          text(' ');
          if (s.faction.christian.power >= 50) {
            s.faction.christian.power -= 10;
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 104) {
        if (s.pollapp === undefined) {
          text(' \t\t');
          s.faction.viking.power += 40;
          text(' \t\t');
          s.faction.viking.men -= 3;
          text(' \t\t');
          s.faction.viking.money += 15000;
          text(' \t\t');
          s.pollapp = 1;
          text(' \t\t');
          s.randesc = random(1, 4);
          text(' \t');
        }
        html(
          '<center><div class="tex18px"><strong>- RAIDING THE UNBELIEVERS! -</strong></div></center>' +
            '<div class="tex10px"><br></div> \tA Company of the Aesir Tribes \t',
        );
        if (s.randesc === 1) {
          text('(the Wolves of Sorrow)');
        }
        text(' \t');
        if (s.randesc === 2) {
          text('(the Valheimer Shields)');
        }
        text(' \t');
        if (s.randesc === 3) {
          text('(Warriors of Striga)');
        }
        text(' \t');
        if (s.randesc === 4) {
          text('(Faithful of Njord)');
        }
        html(
          " \thas raided a remote village that hid a Förrädare, a Traitor. In the process, they captured several slaves and plundered some of the village's livestock. \t<br>" +
            '<br><strong>EFFECTS:</strong><br><li><strong>Power value (Aesir tribe):</strong> <div class="green">' +
            '+40</div></li><li><strong>Warriors (Aesir tribe):</strong> <div class="red">-3</div></li><li>' +
            '<strong>Money (Aesir tribe):</strong> <div class="green">+15,000</div></li><br>',
        );
      }
      text(' ');
      if (s.pollroll === 105) {
        html(
          '<center><div class="tex18px"><strong>- SLAVE MARKET EVENT -</strong></div></center>' +
            '<div class="tex10px"><br></div>' +
            ' An event that occurred a few days ago has drastically affected the demand for slaves at the Crystal Heights and Watery Eyes markets. <br>' +
            '<div class="tex8px"><br></div>',
        );
        if (s.weatherroll === 1) {
          text(' ');
          if (s.lossroll === 1) {
            text(' ');
            t.who = 'Echo Battalion (rebels)';
            text(' ');
          }
          text(' ');
          if (s.lossroll === 2) {
            text(' ');
            t.who = 'Swords of Ryzaan';
            text(' ');
          }
          text(' ');
          if (s.lossroll === 3) {
            text(' ');
            t.who = 'Sisters of Lesano';
            text(' ');
          }
          text(' ');
          if (s.lossroll === 4) {
            text(' ');
            t.who = 'Celior rebels';
            text(' ');
          }
          text(' ');
          if (s.lossroll >= 5) {
            text(' ');
            t.who = 'Maiden Islands continental militia';
            text(' ');
          }
          text(' A group of armed fighters (');
          show(t.who, '_who');
          text(
            ') recently attacked a major slave holding facility, freeing dozens of men and women from their bonds. ',
          );
        } else if (s.weatherroll === 2) {
          text(' ');
          if (s.lossroll === 1) {
            text(' ');
            t.who = 'An experiment';
            text(' ');
          }
          text(' ');
          if (s.lossroll === 2) {
            text(' ');
            t.who = 'Increasing harem';
            text(' ');
          }
          text(' ');
          if (s.lossroll === 3) {
            text(' ');
            t.who = 'Party of the Century';
            text(' ');
          }
          text(' ');
          if (s.lossroll === 4) {
            text(' ');
            t.who = 'Intended market effects';
            text(' ');
          }
          text(' ');
          if (s.lossroll >= 5) {
            text(' ');
            t.who = 'The Orgy of the Century';
            text(' ');
          }
          text(
            ' A high-nobility Spheremaster recently scoured the markets for young females, buying several dozens of high-value slaves (reason: ',
          );
          show(t.who, '_who');
          text('). ');
        } else if (s.weatherroll === 3) {
          text(' ');
          if (s.faction.ikaanos.corruption >= 70 && s.faction.kymanto.state >= 1) {
            text(
              " Recent socioeconomic dynamics have left many of Ikaanos' middle class seeking to obtain a slave for themselves. As a result, one of the Kymanto Syndicate's warehouses has been completely emptied out. ",
            );
          } else {
            text(
              ' The Hunt Research Facility recently purchased four dozen of able-bodied men and female, intended for an unknown experiment.  ',
            );
          }
          text(' ');
        } else if (s.weatherroll === 4) {
          text(
            ' A conglomerate of wealthy merchants recently purchased over 50 able-bodied, young slaves, intended to strengthen their ranks. ',
          );
        } else if (s.weatherroll === 5) {
          text(' ');
          if (s.lossroll === 1) {
            text(' ');
            t.who = 'from Lake City';
            text(' ');
          }
          text(' ');
          if (s.lossroll === 2) {
            text(' ');
            t.who = 'from Hakusan';
            text(' ');
          }
          text(' ');
          if (s.lossroll === 3) {
            text(' ');
            t.who = 'from New Vetlanda';
            text(' ');
          }
          text(' ');
          if (s.lossroll === 4) {
            text(' ');
            t.who = 'from Celior forest outposts';
            text(' ');
          }
          text(' ');
          if (s.lossroll >= 5) {
            text(' ');
            t.who = 'from New Klamath wilderness';
            text(' ');
          }
          text(' A foreign merchant (');
          show(t.who, '_who');
          text(') recently purchased over 100 slaves, intended to be sold at a faraway market where slaves are rare. ');
        } else if (s.weatherroll === 6) {
          text(' ');
          if (s.lossroll === 1) {
            text(' ');
            t.who = 'Kymanto Expeditionary force';
            text(' ');
          }
          text(' ');
          if (s.lossroll === 2) {
            text(' ');
            t.who = 'New Vetlanda raiders';
            text(' ');
          }
          text(' ');
          if (s.lossroll === 3) {
            text(' ');
            t.who = "Tancred's crew";
            text(' ');
          }
          text(' ');
          if (s.lossroll === 4) {
            text(' ');
            t.who = 'Halo expeditionary force';
            text(' ');
          }
          text(' ');
          if (s.lossroll >= 5) {
            text(' ');
            t.who = 'The Astarox Crew';
            text(' ');
          }
          text(' A group of famous slavers (');
          show(t.who, '_who');
          text(
            ') recently saturated the market with over four dozen newly captured slaves from the northern regions. ',
          );
        } else if (s.weatherroll === 7) {
          text(
            " Slaves from a deceased great nobleman's household have recently been put up for sale, oversaturating the markets. ",
          );
        } else {
          text(
            ' A purge of dissidents among the upper and noble class has recently oversaturated the market with over 70 high-value slaves, ranging from young noble daughters to skilled statesmen. ',
          );
        }
        html('<br><div class="tex8px"><br></div><strong>EFFECTS:</strong><br>');
        if (s.weatherroll <= 5) {
          html('<li><strong>Global market demand:</strong> <div class="green">+20</div></li>');
        }
        text(' ');
        if (s.weatherroll >= 6) {
          html('<li><strong>Global market demand:</strong> <div class="red">-20</div></li>');
        }
        text(' ');
        if (s.weatherroll === 3 && s.faction.ikaanos.corruption >= 70 && s.faction.kymanto.state >= 1) {
          html('<li><strong>Money (Kymanto):</strong> <div class="green">+$25,000</div></li>');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.weatherroll <= 5) {
            text(' ');
            if (s.sats.male >= 10) {
              s.sats.male -= 5;
            }
            text(' ');
            if (s.sats.fem >= 10) {
              s.sats.fem -= 5;
            }
            text(' ');
            if (s.sats.crystal >= 10) {
              s.sats.crystal -= 5;
            }
            text(' ');
            if (s.sats.watery >= 10) {
              s.sats.watery -= 5;
              text(' ');
            }
            text(' ');
            if (s.weatherroll === 3 && s.faction.ikaanos.corruption >= 70 && s.faction.kymanto.state >= 1) {
              s.faction.kymanto.money += 25000;
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            s.sats.male += 5;
            text(' ');
            s.sats.fem += 5;
            text(' ');
            s.sats.crystal += 5;
            text(' ');
            s.sats.watery += 5;
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll >= 106) {
        s.pollapp = 1;
        html(
          '<center><div class="tex18px"><strong>- BUSINESS AS USUAL -</strong></div></center>' +
            '<div class="tex10px"><br></div>',
        );
        if (t.ika.control >= 10) {
          text(' ');
          if (s.randesc === 1) {
            text('Just another quiet day in the kingdoms of Raana!');
          }
          text(' ');
          if (s.randesc === 2) {
            text(
              'Nothing special to report – the frontlines are quiet and Ikaanos was unafflicted by any serious events today. ',
            );
          }
          text(' ');
          if (s.randesc === 3) {
            text('Just another quiet day in Ikaanos without any serious events.');
          }
          text(' ');
          if (s.randesc === 4) {
            text('No serious or important events have occurred!');
          }
          text(' ');
        } else {
          text(
            " Despite Ikaanos' state of lawlessness, nothing overly-serious has occurred during the last 24 hours. ",
          );
        }
        html('<br><br><strong>EFFECTS:</strong><br><li><strong>None.</strong></li><br>');
      }
      text(' ');
      if (s.pollroll === 999) {
        if (s.pollapp === undefined) {
          s.pushcash = either(200000, 150000, 125000, 300000, 140000);
        }
        html(
          '<center><div class="tex18px"><strong>- EVENT DESC -</strong></div></center><div class="tex10px"><br>' +
            '</div> XXX ',
        );
        if (s.randesc === 1) {
          text('xx');
        }
        text(' ');
        if (s.randesc === 2) {
          text('xx');
        }
        text(' ');
        if (s.randesc === 3) {
          text('xx');
        }
        text(' ');
        if (s.randesc === 4) {
          text('xx');
        }
        html(
          '<br><br><strong>EFFECTS:</strong><br><li><strong>Control (Ikaanos):</strong> <div class="red">' +
            '-2</div></li><li><strong>Bandit faction:</strong> <div class="red">+10</div></li><br>',
        );
        if (s.pollapp === undefined) {
          text(' ');
          t.ika.control += 2;
          text(' ');
          s.faction.bandit.men += 10;
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      text(' ');
      if (s.pollroll === 9999) {
        if (s.redtidewar === undefined) {
          s.redtidewar = 0;
        }
        if (s.pushcash === undefined) {
          s.pushcash = either(1, 2);
          s.redtidewar += 1;
          if (t.ika.control >= 50) {
            s.pushcash = either(1, 2, 2);
          }
        }
        el('center', {}, () => {
          el('div', { class: 'tex18px' }, () => {
            el('strong', {}, () => {
              text('- ');
              if (s.redtidewar === 1) {
                text('THE RED TIDE RISES!');
              } else {
                text('THE RED CAMPAIGN');
              }
              text(' -');
            });
          });
        });
        html('<div class="tex10px"><br></div>');
        if (s.redtidewar === 1) {
          html(
            " The Oracle of The Red Tide has determined it's time for the crimson warriors to claim what's rightfully theirs – by declaring war against the state of Ikaanos! <br>" +
              '<br>',
          );
          if (s.pushcash === 1) {
            html(
              'The Red Tide <div class="red">successfully conquered</div>' +
                ' a fortress a day or two ago, with catastrophic losses for the republic.',
            );
          } else {
            html(
              '<div class="green">Fortunately,</div>' +
                " the republic repelled the crimson warriors north of Fort Krishna, which has robbed the crimson guard's element of surprise.",
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 2) {
          text(' ');
          if (s.pushcash === 1) {
          } else {
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 3) {
          if (s.pushcash === 1) {
          } else {
          }
          text(' ');
        }
        text(' ');
        if (s.redtidewar === 4) {
          if (s.pushcash === 1) {
          } else {
          }
          text(' ');
        }
        text(' ');
        if (s.redtidewar === 5) {
          if (s.pushcash === 1) {
          } else {
          }
          text(' ');
        }
        text(' ');
        if (s.redtidewar === 6) {
          text('xx6Peace. No more events. ');
          if (s.pushcash === 1) {
          } else {
          }
          text(' ');
        }
        html('<br><br><strong>EFFECTS:</strong><br>');
        if (s.redtidewar === 1) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="red">-25 </div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (The Red Tide):</strong> <div class="red">-35 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-5 </div></li>',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 2) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="red">-25 </div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (The Red Tide):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-25 </div></li>',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 3) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="red">-25 </div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (The Red Tide):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-25 </div></li>',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 4) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="red">-25 </div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (The Red Tide):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-25 </div></li>',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 5) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="red">-25 </div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (The Red Tide):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-25 </div></li>',
            );
          }
          text('  ');
        }
        text(' ');
        if (s.redtidewar === 6) {
          text('  ');
          if (s.pushcash === 1) {
            html(
              '<li><strong>Soldiers (Ikaanos):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Power value (Ikaanos):</strong> <div class="red">-25 </div></li>',
            );
          } else {
            html(
              '<li><strong>Soldiers (The Red Tide):</strong> <div class="red">-250 </div></li><li><strong>' +
                'Power value (The Red Tide):</strong> <div class="red">-25 </div></li>',
            );
          }
          text('  ');
        }
        html('<br>');
        if (s.pollapp === undefined) {
          text(' ');
          if (s.redtidewar === 1) {
            text('  ');
            if (s.pushcash === 1) {
              text(' ');
              t.ika.men -= 250;
              text(' ');
              t.ika.control -= 0;
              text(' ');
              t.ika.power -= 5;
              text(' ');
            } else {
              text(' ');
              s.faction.warlord2.power -= 5;
              text(' ');
              s.faction.warlord2.men -= 35;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          s.pollapp = 1;
          text(' ');
        }
      }
      if (t.ika.prosp > 100) {
        t.ika.prosp = 100;
      }
      if (t.ika.control > 100) {
        t.ika.control = 100;
      }
      if (t.ika.corruption > 100) {
        t.ika.corruption = 100;
      }
      if (t.ika.prosp < 0) {
        t.ika.prosp = 0;
      }
      if (t.ika.control < 0) {
        t.ika.control = 0;
      }
      if (t.ika.corruption < 0) {
        t.ika.corruption = 0;
      }
      if (s.ikapage === undefined) {
        s.ikapage = 1;
      }
      html('<br>');
      el('div', { class: 'ikainfo' }, () => {
        html('<div class="tex2px"><br></div>');
        el('center', {}, () => {
          el('div', { class: 'tex16px' }, () => {
            el('strong', {}, () => {
              if (s.ikapage === 1) {
                text('- IKAANOS - ');
                el('div', { class: 'lighthover arrowplace scale70' }, () => {
                  imageLink(s.imgpath + 'Butt/carrowright.png', 'Autosave2', () => {
                    s.ikapage = 2;
                  });
                });
              } else {
                el('div', { class: 'lighthover arrowplace2 scale70' }, () => {
                  imageLink(s.imgpath + 'Butt/carrowleft.png', 'Autosave2', () => {
                    s.ikapage = 1;
                  });
                });
                text('- FACTIONS -');
              }
            });
          });
          html('<div class="tex2px padd20left padd20right"><hr></div>');
        });
        html('<div class="tex5px"><br></div>');
        el('div', { class: 'row' }, () => {
          if (s.ikapage === 1) {
            el('div', { class: 'resholderbig' }, () => {
              html('<strong>POWER</strong><br>');
              print(setup.formatNumber(t.ika.power));
            });
            el('div', { class: 'resholderbig' }, () => {
              html('<strong>PROSPERITY</strong><br>');
              show(t.ika.prosp, '_ika.prosp');
              text('/100 ');
              if (t.ika.prosp <= 24 || t.ika.prosp >= 75) {
                el('div', { class: 'proplace scale70 highest' }, () => {
                  hovertip('active effects', () => {
                    text(' ');
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        text(' ');
                        s.tutorial = 228;
                        text('      ');
                        popup('QuestTexts');
                        text(' ');
                      },
                    );
                    text(' ');
                  });
                });
              }
            });
            el('div', { class: 'resholderbig' }, () => {
              html('<strong>CORRUPTION</strong><br>');
              show(t.ika.corruption, '_ika.corruption');
              text('/100 ');
              if (t.ika.corruption <= 24 || t.ika.corruption >= 75) {
                el('div', { class: 'proplace scale70 highest' }, () => {
                  hovertip('active effects', () => {
                    text(' ');
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        text(' ');
                        s.tutorial = 229;
                        text('      ');
                        popup('QuestTexts');
                        text(' ');
                      },
                    );
                    text(' ');
                  });
                });
              }
            });
            el('div', { class: 'resholderbig' }, () => {
              html('<strong>CONTROL</strong><br>');
              show(t.ika.control, '_ika.control');
              text('/100 ');
              if (t.ika.control <= 24 || t.ika.control >= 75) {
                el('div', { class: 'proplace scale70 highest' }, () => {
                  hovertip('active effects', () => {
                    text(' ');
                    action(
                      () => {
                        image(s.imgpath + 'Butt/info.png');
                      },
                      () => {
                        text(' ');
                        s.tutorial = 227;
                        text('      ');
                        popup('QuestTexts');
                        text(' ');
                      },
                    );
                    text(' ');
                  });
                });
              }
            });
            el('div', { class: 'resholderbig padd20right' }, () => {
              html('<strong>LIBERTY</strong><br>');
              print(setup.formatNumber(t.ika.lib));
              text('/100 ');
            });
          }
          text(' ');
          if (s.ikapage === 2) {
            el('div', { class: 'resholderbig' }, () => {
              html('<strong>CYKER TROOPS</strong><br>');
              print(setup.formatNumber(s.faction.cyker.men));
            });
            el('div', { class: 'resholderbig' }, () => {
              html('<strong>SKYGUARD TROOPS</strong><br>');
              print(setup.formatNumber(t.ika.men));
            });
            el('div', { class: 'resholderbig' }, () => {
              html('<strong>BANDIT FACTION</strong><br>');
              print(setup.formatNumber(s.faction.bandit.men));
            });
          }
          text(' ');
          if (s.ikapage === 3) {
            el('div', { class: 'resholderbig' }, () => {
              html('<strong>POLITICAL POWER</strong><br>');
              show(s.faction.cyker.men, '$faction.cyker.men');
            });
            html('<div class="resholderbig"> <strong>POWER ROLL</strong><br> </div>');
            el('div', { class: 'resholderbig' }, () => {
              html('<strong>BANDIT FACTION</strong><br>');
              print(setup.formatNumber(s.faction.bandit.men));
            });
          }
        });
      });
    });
    if (s.pollapp === undefined) {
      s.pollapp = 1;
    }
  }
}
