// Migrated from Twine passage "YardSlot" (tags: nobr).
import {
  action,
  audio,
  either,
  el,
  goto,
  hovertip,
  html,
  image,
  imageLink,
  include,
  popup,
  random,
  replace,
  s,
  setup,
  show,
  t,
  text,
  textbox,
  values,
} from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'YardSlot', tags: ['nobr'] };

export default function p_YardSlot() {
  if (t.texts === true) {
    text(' ');
    if (s.inputname !== true) {
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (s.action === 1) {
          text(' ');
          if (t.active.type === 1) {
            el('div', { class: 'tex13px' }, () => {
              html(
                " Your father taught you early about the importance of caring for this century-old grove of Sequoia and rare Hickory trees - calling it your family's sacred duty. There's no doubt you have a lot of sweet memories from this place, which adds a <strong>" +
                  'Contentment</strong>' +
                  ' effect to your household. Mr. Blythe, an old family-friend, also comes by once a week and purchases fallen twigs and bark that he uses in his seasoning business (+$2/day). ',
              );
              if (t.active.level2 >= 1) {
                html("<br><br>There's a sanctified nature temple here that automatically adds (+");
                show(t.active.level2, '_active.level2');
                html(") to your Devotion as long as you're a <strong>Cult of The Elder follower.</strong>");
              }
              text(' ');
              if (t.active.level >= 1) {
                if (t.active.level2 >= 1) {
                  text(' ');
                } else {
                  html('<br><br>');
                }
                text('A small garden also provides enough food to feed one person.');
              }
            });
          }
          text(' ');
          if (t.active.type === 2) {
            text(' ');
            if (s.event !== 97) {
              html(
                ' Your brother used the yard\'s spacious backside to throw out old stuff from the annex and the main building. He also stored "interesting things" here that he found while out scavenging.  <br>' +
                  '<br>' +
                  ' You could either hire some freebooters to haul it all away and get more space, or go through the stuff yourself. Each <strong>' +
                  'search action</strong> takes two hours and costs ten Stamina points. <br><br>',
              );
            }
            text(' ');
            if (s.event === 97) {
              text(' ');
              if (t.active.other1 === 30) {
                html(
                  " You find a sealed DuraGlass soda bottle from 22nd century Earth. There's still some liquid inside. This could be valuable if you find the right buyer. <br>" +
                    '<br><strong>Artifact (common) added to Inventory!</strong> ',
                );
                s.ownartifact += 1;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 29) {
                html(
                  ' Inside a rotten leather case, you find a batch of old knives and metal springs that can be turned into steel with the right prerequisites. <br>' +
                    '<br><strong>x5 Scrap Metal added to Inventory!</strong> ',
                );
                s.scrap += 5;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 28) {
                html(
                  ' You find some still-functional Westside Assembly Plant gadgets in an old metal case. These could be scrapped for valuables or sold for a couple of dollars each at Redhaven Market. <br>' +
                    '<br><strong>x3 Merchandise added to Inventory!</strong> ',
                );
                s.swag += 3;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 27) {
                html(
                  ' After searching through a huge wooden chest, you find an intact case full of interesting but not very valuable gadgets. <br>' +
                    '<br><strong>x2 Merchandise added to Inventory!</strong> ',
                );
                s.swag += 2;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 26) {
                html(
                  ' Wow. Inside a sealed DuraSteel case, you find a batch of <em>Revital vials</em>' +
                    ', used by wealthy Spheremasters to temporarily stop aging. <br><br><strong>' +
                    'Revital (x5) added to Inventory!</strong> ',
                );
                s.ownyouth += 5;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 25) {
                text(' You fail to find anything valuable. ');
              }
              text(' ');
              if (t.active.other1 === 24) {
                text(' Unfortunately, you fail to find anything interesting, despite searching for over two hours. ');
              }
              text(' ');
              if (t.active.other1 === 23) {
                html(
                  ' You find three old circuit boards from which you can extract gold with the right prerequisites.  <br>' +
                    '<br><strong>x3 C-boards added to Inventory!</strong> ',
                );
                s.cboards += 3;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 22) {
                html(
                  ' You find a dozen rusty old W.E.G.A. cannisters inside a leather holder. These were once used as ammo for a powerful Russian-made handcannon. <br>' +
                    '<br><strong>x12 W.E.G.A. cannisters added to Inventory!</strong> ',
                );
                s.awega += 12;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 21) {
                html(
                  ' After digging in the same location where you found the W.E.G.A. cannisters, you stumble upon three Energy Cells. These can be used as ammunition for the powerful Plasma rifle or as parts of more advanced crafting projects. <br>' +
                    '<br><strong>x3 Energy Cells added to Inventory!</strong> ',
                );
                s.aenergy += 3;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 20) {
                html(
                  " After breaking the lock of an old metal case, you find a family artifact – your brother's old dagger. You remember how he held this piece very dearly. <br>" +
                    '<br><strong>x1 Combat knife added to Inventory!</strong> ',
                );
                s.ownknife += 1;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 19) {
                html(
                  ' After two hours of fruitlessly searching for anything that shines or looks valuable, you manage to pull out an old quiver that still holds a dozen usable crossbow bolts. <br>' +
                    '<br><strong>Bolts (x12) added to Inventory!</strong> ',
                );
                s.bolts += 12;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 18) {
                html(
                  ' After searching in the same place as you found the crossbow bolts, you manage to extract an old ammunition box that contains a handful of various bullets. <br>' +
                    '<br><strong> 9mm ammo (x5) added to Inventory!<br> .30-06 ammo (x7) added to Inventory!<br>' +
                    ' 7.62 ammo (x9) added to Inventory!<br> </strong> ',
                );
                s.a9mm += 5;
                text(' ');
                s.a306 += 7;
                text(' ');
                s.a556 += 9;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 17) {
                html(
                  ' After digging through a three-feet-thick layer of debris, your shovel hits an old grenade cannister that explodes, covering you with sharp pieces of glass and stone!  <br>' +
                    '<br> Your <strong>Health (-5)</strong> has decreased! ',
                );
                if (s.effect === true) {
                  text(' ');
                  audio('gl', 'play');
                  text(' ');
                }
                text(' ');
                s.masterhealth -= 5;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 16) {
                html(
                  ' While digging through another pile of debris, far away from potentially explosive areas, you fail to find anything. The strenuous effort has done wonders to your <strong>' +
                    'STRENGTH (+1)</strong>, however!  ',
                );
                s.masterstrength += 1;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 15) {
                html(
                  " You dig through a tougher part of your brother's old scrap heap and manage to pull out an impressive amount of scrap metal that can be used as material in crafting sessions. <br>" +
                    '<br><strong>x11 Scrap Metal added to Inventory!</strong> ',
                );
                s.scrap += 11;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 14) {
                text(
                  ' You uncover a trove of precious items at various locations. After the session is over, you kneel down and pray to the gods in gratitude. ',
                );
                if (s.mcrel.faith <= 1) {
                  text("Even if you're not very religious.");
                }
                html(
                  '<br><br><strong> x8 Fasteners added to Inventory!<br> x21 Merchandise added to Inventory!<br>' +
                    ' x1 Gold added to Inventory!<br> x1 Durasteel added to Inventory! </strong> ',
                );
                s.connect += 8;
                text(' ');
                s.swag += 21;
                text(' ');
                s.gold += 1;
                text(' ');
                s.durasteel += 1;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 13) {
                html(
                  ' Apart from wasting two precious hours of your life, this session ends with a blood-gashing wound after you cut yourself on a sharp piece of glass! <br>' +
                    '<br> Your <strong>Health (-4)</strong> has decreased! ',
                );
                s.masterhealth -= 4;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 12) {
                html(
                  ' You dig at an unexplored part of the heap and manage to conjure up some valuable goods after a sweat-covered session with the shovel. <br>' +
                    '<br><strong>x10 Merchandise added to Inventory!</strong> ',
                );
                s.swag += 10;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 11) {
                html(
                  ' You spend two hours searching for valuables but come up with nothing else than dirt and sharp rocks. At least the strenuous effort has improved your <strong>' +
                    'STAMINA (+1)</strong> by a small degree. ',
                );
                s.masterstamina += 1;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 10) {
                html(
                  " You've found an incredible pre-severance artifact - an intact H.U.L.C. armor part. Gather 15 of these and you can assemble your own high-tech utility armor. <br>" +
                    '<br><strong>x1 H.U.L.C. armor part added to Inventory!</strong> ',
                );
                s.ownhulcparts += 1;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 9) {
                html(
                  ' Luck continues to favor you! Just below where the exhumed H.U.L.C. shoulder part was found; you uncover a valuable gold necklace that can be used as an Affection-raising gift to NPCs or sold at the market. <br>' +
                    '<br><strong>x1 Expensive necklace added to Inventory!</strong> ',
                );
                s.ownnecklace3 += 1;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 8) {
                html(
                  ' You come up with nothing after searching through a stubborn pile of rubbish, even if the hundreds of shovel-hits have helped to improve your <strong>' +
                    'Melee combat skill (+1)</strong>! ',
                );
                s.melee += 1;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 7) {
                html(
                  ' Nice! You manage to find two processed rods composed of pure DuraSteel. This resource is vital for when crafting advanced weaponry and ammunition.  <br>' +
                    '<br><strong>x2 DuraSteel units added to Inventory!</strong> ',
                );
                s.durasteel += 2;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 6) {
                html(
                  ' After two strenuous hours, you\'re able to find $350 locked away inside a small metal box which you believe to be your brother\'s old "stash safe" from when he was a young boy. <br>' +
                    '<br><strong>350 silver dollars added to Inventory!</strong> ',
                );
                s.cash += 350;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 5) {
                html(
                  " Now that you've almost worked yourself through the entire scrap heap, most of it dumped in various locations toward Marston Swamps, you consider yourself lucky when you exhume a large pile of interesting goods that can be used for crafting or sold at the market. <br>" +
                    '<br><strong>x16 Merchandise added to Inventory!</strong> ',
                );
                s.swag += 16;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 4) {
                text(' Unfortunately, you fail to find anything interesting. ');
              }
              text(' ');
              if (t.active.other1 === 3) {
                html(
                  ' After several hours, you manage to uncover two stuffed teddy bears and a NECO chocolate bar inside an old metal chest. They are in surprisingly good condition. Teddy bears and snacks can be used as Affection and Happiness-raising gifts to certain NPCs. <br>' +
                    '<br><strong>x2 Teddy Bears added to Inventory!<br>x1 Chocolate bar added to Inventory!</strong> ',
                );
                s.ownteddy += 2;
                s.ownchoco += 1;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 2) {
                html(
                  ' Just below one of the larger hauled-away piles of rubbish, you manage to uncover something really special. In a large, wooden chest, that you don’t recognize from your own childhood, you uncover a beautiful diadem, crested by a red jewel.  <br>' +
                    '<br><strong>Legendary Item (Red River Circlet) added to Inventory!</strong> ',
                );
                s.ownrrc = 1;
                text(' ');
              }
              text(' ');
              if (t.active.other1 === 1) {
                html(
                  " While wagoning away the last pile of your brother's old crap, you spot a bindle of old cloth covering a sharp and well-preserved oriental blade. How could you miss that? <br>" +
                    '<br><strong>x1 Wakizashi added to Inventory!</strong> ',
                );
                s.ownwaki += 1;
                text(' ');
              }
              text(' ');
              if (t.active.other1 <= 0) {
                html(" <strong><em>Your brother's old scrap heap has been cleared!</em></strong> ");
              }
              text(' ');
              t.active.other1 -= 1;
              text(' ');
              s.stampoints -= 10;
              text(' ');
              addhours(2);
              text(' ');
              s.daycount += 20;
              text(' ');
              s.noshow = true;
              text(' ');
              include('WeatherTimeEffect');
              text(' ');
              s.event = 0;
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.active.type === 3) {
            text(' ');
            t.dic = t.active.other5;
            text(' ');
            t.dic0 = t.active.other2;
            text(' ');
            t.dic /= t.dic0;
            html(' <strong>Main hall:</strong> ');
            if (t.active.level === 0) {
              text(
                'Very simple with wooden tables, barely enough chairs and nothing worth mentioning in the safety department.',
              );
            }
            text(' ');
            if (t.active.level === 1) {
              text('Adequate. Reinforced steel tables, sturdy chairs and basic safety equipment.');
            }
            text(' ');
            if (t.active.level === 2) {
              text(
                'Pristine. Polished steel tables, top-of-the-line safety equipment and a layout built to maximize efficiency and factory output.',
              );
            }
            html('<br><br><strong>Tools and machines:</strong>  ');
            if (t.active.level2 === 0) {
              text('Medieval');
            }
            text(' ');
            if (t.active.level2 === 1) {
              text('Industrial revolution');
            }
            text(' ');
            if (t.active.level2 === 2) {
              text('Complete mechanization');
            }
            text(' ');
            if (t.active.level2 === 3) {
              text('High-tech mechanization');
            }
            html('<br><strong>Foreman:</strong>  ');
            if (t.active.other3 === 0) {
              action('None', () => {
                s.tutorial = 233;
                popup('QuestTexts');
              });
            }
            text(' ');
            if (t.active.other3 !== 0) {
              show(t.active.other3, '_active.other3');
              text(' (');
              show(t.active.other4, '_active.other4');
              text(')');
            }
            html('<br><strong>Workers:</strong> ');
            show(t.active.other2, '_active.other2');
            html('<br><strong>Avg. Discipline:</strong> ');
            if (t.dic >= 0) {
              t.dic = Math.round(t.dic);
              text(' ');
              show(t.dic, '_dic');
              text(' ');
            } else {
              text('0');
            }
            html('<br><strong>Focus:</strong>  ');
            if (t.active.task === 3) {
              action('Sweatshop', () => {
                s.tutorial = 234;
                popup('QuestTexts');
              });
            }
            text(' ');
            if (t.active.task === 2) {
              action('Manufacturing', () => {
                s.tutorial = 234;
                popup('QuestTexts');
              });
            }
            text(' ');
            if (t.active.task === 1) {
              action('Processing', () => {
                s.tutorial = 234;
                popup('QuestTexts');
              });
            }
            text(' ');
          }
          text(' ');
          if (t.active.type === 4) {
            html(' <strong>Main training hall:</strong> ');
            if (t.active.level === 0) {
              text(
                'A simple but spaceous designated training area. No roof. Sessions performed here suffer a penalty during heat waves and storms.',
              );
            }
            text(' ');
            if (t.active.level === 1) {
              text('Adequate. A Hakusan-inspired wooden structure with roof, thin walls and benches to sit on.');
            }
            text(' ');
            if (t.active.level === 2) {
              text(
                'Advanced. A Hakusan-inspired wooden structure with soft mats, training dummies, a bathroom, electricity and a simple shrine for those who want to pay tribute to war gods or patron saints.',
              );
            }
            html('<br><br><strong>Arms:</strong>  ');
            if (t.active.level2 === 0) {
              text('Simple. Just a couple of wooden sticks.');
            }
            text(' ');
            if (t.active.level2 === 1) {
              text('Leather-covered wooden sticks, shields and training swords.');
            }
            text(' ');
            if (t.active.level2 === 2) {
              text('Advanced training weapons and protective gear.');
            }
            text(' ');
            if (t.active.level2 === 3) {
              text('High-tech training weapons and protective gear made from duraplate and combat weave fibres.');
            }
            html('<br>');
          }
          text(' ');
          if (t.active.type === 5) {
            html(' <strong>Wagon:</strong> ');
            if (t.active.level === 0) {
              text('A simple cart that can be pulled by oxen or two humans if there are no horses available.');
            }
            text(' ');
            if (t.active.level === 1) {
              text('Sturdy, with cushioned seats and comfortable leaf springs.');
            }
            text(' ');
            if (t.active.level === 2) {
              text(
                "Imperial. You're able to travel like a true nobleman in a carriage decorated with expensive colors and clad in artistic silk materials.",
              );
            }
            html('<br><br><strong>Animals:</strong>  ');
            if (t.active.level2 === 0) {
              html('None. <em><strong>Fast travel effects disabled!</strong></em>');
            }
            text(' ');
            if (t.active.level2 === 1) {
              text('A pair of well-trained mounts.');
            }
            text(' ');
            if (t.active.level2 === 2) {
              text('Four well-trained mounts.');
            }
            text(' ');
            if (t.active.level2 === 3) {
              text('Half-a-dozen Romanov stallions.');
            }
            html('<br>');
          }
          text(' ');
          if (t.active.type === 6) {
            text(' ');
            if (s.showtext === undefined) {
              text(' ');
              if (t.active.level >= 0) {
                text(' A tranquil place for meditation and contemplation.  ');
              }
              text(' ');
              if (t.active.level === 1) {
                html(
                  '<br><br>' +
                    " There's also a cold-water pool nearby that provides a refreshing experience; or a welcomed relief during heatwaves. ",
                );
              }
              text(' ');
              if (t.active.level === 2) {
                html(
                  '<br><br>' +
                    " Just a few steps away, there's also a heated pool that provides your invited visitors with a relaxing experience. ",
                );
              }
              text(' ');
              if (t.active.level >= 1) {
                html(
                  '<br><div class="tex6px"><br></div><strong>-</strong> Increases Happiness <strong>(cap: 100)</strong>' +
                    '.<br><strong>-</strong> Increases Affection <strong>(cap: Loving)</strong>.<br>',
                );
              }
              text(' ');
            } else {
              text(' ');
              if (s.adpos === 1) {
                text(' ');
                t.partyon = true;
                text('  ');
                t.randomizor = either(1, 13, 16, 18, 999);
                text(' ');
                if (s.adpos2 === 1) {
                  text(' ');
                  addhours(2);
                  text(' ');
                  s.daycount += 20;
                  text(' You decide to throw an intimate pool party for your followers! ');
                  s.partiesheld += 1;
                  html('<br><br>');
                  t.crawl = 0;
                  t.foos = 1;
                  t.aff = 1;
                  t.happ = 3;
                  if (t.active.level === 2) {
                    t.happ += 1;
                  }
                  if (t.active.level2 === 1) {
                    t.happ += 1;
                  }
                  if (t.active.level2 === 2) {
                    t.happ += 2;
                  }
                  if (t.active.level2 >= 3) {
                    t.happ += 3;
                  }
                  if (s.weatherroll >= 8) {
                    t.happ += 1;
                  }
                  if (s.weatherroll <= 3) {
                    t.happ -= 2;
                  }
                  if (s.mctraitparty >= 75) {
                    t.happ += 1;
                    t.aff += 1;
                  }
                  s.masterfilth += 15;
                  for (t.crawch of values(s.npc)) {
                    text(' ');
                    if (t.crawch.title === 5 && t.crawch.dayblock !== 999) {
                      t.crawl += 1;
                    }
                    text(' ');
                  }
                  text(' ');
                  t.wear = t.foos;
                  text(' ');
                  t.wear += t.foos;
                  text(' ');
                  t.wear /= t.crawl;
                  text(' ');
                  t.wear = Math.round(t.wear);
                  text(' ');
                  if (t.wear < 1) {
                    t.wear = 1;
                  }
                  text(' ');
                  if (t.budhere === true) {
                    s.npc.av30.traitatt -= 1;
                  }
                  text(' ');
                  for (t.gain of values(s.npc)) {
                    text(' ');
                    if (t.gain.girlid === t.randomizor && t.gain.age >= 18) {
                      t.av = t.randomizor;
                    }
                    text(' ');
                    if (t.gain.title === 5 && t.gain.dayblock !== 999) {
                      if (t.wear >= 0) {
                        t.gain.oralwear += t.wear;
                      }
                      t.aff = 2;
                    }
                    text(' ');
                    if (t.gain.dayblock === 999) {
                      text(' ');
                      t.foos += 1;
                      text('  ');
                      t.gain.hygiene += 10;
                      text('  ');
                      if (t.gain.traitrhea <= 99) {
                        t.gain.traitrhea += 1;
                      }
                      text(' ');
                      if (t.gain.happiness <= 99) {
                        t.gain.happiness += t.happ;
                      } else {
                        t.happ = 0;
                      }
                      text('  ');
                      if (t.gain.masterlove <= 74) {
                        t.gain.masterlove += t.aff;
                      } else {
                        t.aff = 0;
                      }
                      text(' ');
                      show(t.gain.girlnames, '_gain.girlnames');
                      text(' ');
                      el('strong', {}, () => {
                        text('Happiness (+');
                        show(t.happ, '_happ');
                        text(')');
                      });
                      text(' and ');
                      el('strong', {}, () => {
                        text('Affection (+');
                        show(t.aff, '_aff');
                        text(')');
                      });
                      html(' toward you have increased!<br>');
                      if (t.gain.traitatt >= 94) {
                        t.gain.traitatt -= 1;
                      }
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.randomizor === 999 && s.npc.av6.state >= 1 && s.npc.av28.state >= 1) {
                    t.michok = true;
                    t.av = 999;
                  }
                  text(' ');
                }
                text('  ');
                if (s.adpos2 === 2) {
                  text(' ');
                  include('NewBusy');
                  text(' ');
                  addhours(2);
                  text(' ');
                  s.daycount += 20;
                  text(' ');
                  t.crawl = 0;
                  text(' ');
                  t.parti = 0;
                  text(' ');
                  t.anger = 0;
                  text(' ');
                  t.happ = 3;
                  text(' ');
                  t.aff = 1;
                  text(' ');
                  t.affjester = 0;
                  text(' ');
                  t.happjester = 0;
                  text(' ');
                  t.angerjester = 0;
                  text(' ');
                  if (t.active.level === 2) {
                    t.happ += 1;
                  }
                  text(' ');
                  if (t.active.level2 === 1) {
                    t.happ += 1;
                  }
                  text(' ');
                  if (t.active.level2 === 2) {
                    t.happ += 2;
                  }
                  text(' ');
                  if (t.active.level2 >= 3) {
                    t.happ += 3;
                  }
                  text(' ');
                  if (s.weatherroll >= 8) {
                    t.happ += 1;
                  }
                  text(' ');
                  if (s.weatherroll <= 3) {
                    t.happ -= 2;
                  }
                  text(' ');
                  if (s.mctraitparty >= 75) {
                    t.happ += 1;
                    t.aff += 1;
                  }
                  text('  ');
                  for (t.partj of values(s.npc)) {
                    text(' ');
                    if (
                      t.partj.traitjester >= 51 &&
                      t.partj.bondage <= 0 &&
                      t.partj.health >= 5 &&
                      t.partj.state >= 1 &&
                      t.partj.busy === 0 &&
                      t.partj.dayblock !== 25 &&
                      t.partj.dayblock !== 26 &&
                      t.partj.dayblock !== 409 &&
                      t.partj.dayblock !== 410 &&
                      t.partj.dayblock !== 413 &&
                      t.partj.dayblock !== 414 &&
                      t.partj.dayblock !== 415
                    ) {
                      t.happjester += 2;
                      t.angerjester += 1;
                      if (t.partj.masterlove >= 60) {
                        t.affjester += 1;
                      }
                    }
                    text(' ');
                  }
                  text(' ');
                  t.affshow = t.aff;
                  text(' ');
                  t.happshow = t.happ;
                  text(' ');
                  t.affshow += t.affjester;
                  text(' ');
                  t.happshow += t.happjester;
                  text(' ');
                  t.aff += t.affjester;
                  text(' ');
                  t.happ += t.happjester;
                  text(' ');
                  for (t.part of values(s.npc)) {
                    text(' ');
                    if (
                      t.part.bondage <= 0 &&
                      t.part.health >= 5 &&
                      t.part.state >= 1 &&
                      t.part.busy === 0 &&
                      t.part.dayblock !== 25 &&
                      t.part.dayblock !== 26 &&
                      t.part.dayblock !== 409 &&
                      t.part.dayblock !== 410 &&
                      t.part.dayblock !== 413 &&
                      t.part.dayblock !== 414 &&
                      t.part.dayblock !== 415
                    ) {
                      text(' ');
                      t.parti += 1;
                      text(' ');
                      delete t.maledown;
                      text(' ');
                      if (t.part.sex === 1 && s.mctraitmis >= 100) {
                        t.maledown = true;
                      }
                      text(' ');
                      if (t.part.girlid === t.randomizor) {
                        t.av = t.randomizor;
                      }
                      text(' ');
                      if (t.part.traitatt >= 94) {
                        t.part.traitatt -= 1;
                      }
                      text(' ');
                      if (t.part.hygiene <= 19) {
                        t.part.hygiene += 10;
                      }
                      text(' ');
                      if (t.part.traitrhea <= 99) {
                        t.part.traitrhea += 1;
                      }
                      text(' ');
                      if (t.part.traitjester >= 51) {
                        text(' ');
                        if (t.part.happiness <= 99 && t.happ >= 1) {
                          text(' ');
                          t.part.happiness += 3;
                          text(' ');
                        }
                        text(' ');
                        if (t.part.masterlove <= 74 && t.aff >= 1) {
                          t.part.masterlove += 1;
                          text(' ');
                        }
                        text(' ');
                        if (s.mctraitparty >= 75) {
                          t.part.masterlove += 1;
                          text(' ');
                          t.part.happiness += 3;
                          text(' ');
                        }
                        text(' ');
                      } else {
                        text(' ');
                        if (t.part.happiness <= 99 && t.happ >= 1) {
                          t.part.happiness += t.happ;
                        }
                        text(' ');
                        if (t.part.masterlove <= 74 && t.aff >= 1 && t.maledown === undefined) {
                          t.part.masterlove += t.aff;
                        }
                        text(' ');
                        if (t.part.scarefactor >= 1 && t.anger >= 1) {
                          t.part.scarefactor -= t.anger;
                        }
                        text(' ');
                      }
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (t.randomizor === 999 && s.npc.av6.state >= 1 && s.npc.av28.state >= 1) {
                    t.michok = true;
                    t.av = 999;
                  }
                  text(' ');
                  for (t.crawle of values(s.npc)) {
                    text(' ');
                    if (t.crawle.title === 5) {
                      text(' ');
                      t.crawl += 1;
                      text(' ');
                      t.wear = t.parti;
                      text(' ');
                      t.wear += either(-1, -2, 3, 4, -2, 5, -4, 3, 7, 0, 3, 1, 1, 1, -3);
                      text(' ');
                      t.wear /= t.crawl;
                      text(' ');
                      t.wear = Math.round(t.wear);
                      text(' ');
                      if (t.wear <= 0) {
                        t.wear = 1;
                      }
                      text(' ');
                      t.crawle.oralwear += t.wear;
                      text(' ');
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.weatherroll >= 8) {
                    text(
                      'To alleviate the effects from the smoldering heatwave, you decide to throw a pool party for everyone in your household!',
                    );
                  } else {
                    text('You decide to throw a pool party for everyone in your household!');
                  }
                  html('<br><br>');
                  s.masterfilth += 10;
                  s.partiesheld += 1;
                  if (t.parti <= 0) {
                    html(
                      " Unfortunately, you have to arrange a one-man-show as there's no one else present right now.<br><br>" +
                        "You've regained <strong>3 Stamina points</strong>!",
                    );
                    s.stampoints += 3;
                    text(' ');
                  } else {
                    text(' All participants (');
                    show(t.parti, '_parti');
                    text(') have increased their ');
                    el('strong', {}, () => {
                      text('Happiness (+');
                      show(t.happshow, '_happshow');
                      text(')');
                    });
                    text(' and ');
                    el('strong', {}, () => {
                      text('Affection (+');
                      show(t.affshow, '_affshow');
                      text(')');
                    });
                    text(' toward you! ');
                  }
                  text(' ');
                }
                text('  ');
              }
              text(' ');
              if (s.adpos === 2) {
                text(' ');
                t.lect = true;
                text(' ');
                addhours(2);
                text(' ');
                s.daycount += 20;
                text(' ');
                if (s.adpos3 === 1) {
                  text(' ');
                  include('DiceRolls');
                  text(' ');
                  t.aca = true;
                  text(' ');
                  s.chance = s.aca;
                  text(' ');
                  s.chance -= s.skillroll;
                  text(' ');
                  if (s.tired === true) {
                    s.chance -= 10;
                  }
                  html(
                    ' You decide to arrange a private lecture for a select group of people, discussing politics, history and the natural arts. <br>' +
                      '<br>',
                  );
                  if (s.chance >= 1) {
                    text(' ');
                    include('Success');
                    html('<br>');
                    for (t.lec of values(s.npc)) {
                      text(' ');
                      if (t.lec.dayblock === 999 && t.lec.aca >= 70) {
                        show(t.lec.girlname, '_lec.girlname');
                        text(' has reached ');
                        if (t.lec.sex === 0) {
                          text('her');
                        } else {
                          text('his');
                        }
                        html(' skill gain cap (The Gazebo)!<br>');
                      }
                      text(' ');
                      if (t.lec.dayblock === 999 && t.lec.aca < 70 && t.lec.aca < s.aca) {
                        t.lec.aca += 1;
                        show(t.lec.girlnames, '_lec.girlnames');
                        html(' <strong>Academic skill (+1)</strong> has increased!<br>');
                      }
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    include('Fail');
                    html("<br> Unfortunately, it's not enough to leave any lasting effects on your follower");
                    if (s.followers >= 1) {
                      text('s');
                    }
                    text('. ');
                  }
                  text(' ');
                }
                text(' ');
                if (s.adpos3 === 2) {
                  text(' ');
                  include('DiceRolls');
                  text(' ');
                  t.tech = true;
                  text(' ');
                  s.chance = s.tech;
                  text(' ');
                  s.chance -= s.skillroll;
                  text(' ');
                  if (s.tired === true) {
                    s.chance -= 10;
                  }
                  html(
                    ' You decide to arrange a private lecture for a select group of people, discussing science, natural history and the occult. <br>' +
                      '<br>',
                  );
                  if (s.chance >= 1) {
                    text(' ');
                    include('Success');
                    html('<br>');
                    for (t.lec of values(s.npc)) {
                      text(' ');
                      if (t.lec.dayblock === 999 && t.lec.tech < 70 && t.lec.tech < s.tech) {
                        t.lec.tech += 1;
                        show(t.lec.girlnames, '_lec.girlnames');
                        html(' <strong>Science skill (+1)</strong> has increased!<br>');
                      }
                      text(' ');
                      if (t.lec.dayblock === 999 && t.lec.tech >= 70) {
                        show(t.lec.girlname, '_lec.girlname');
                        text(' has reached ');
                        if (t.lec.sex === 0) {
                          text('her');
                        } else {
                          text('his');
                        }
                        html(' skill gain cap (The Gazebo)!<br>');
                      }
                      text(' ');
                    }
                    text(' ');
                  } else {
                    text(' ');
                    include('Fail');
                    html("<br> Unfortunately, it's not enough to leave any lasting effects on your follower");
                    if (s.followers >= 1) {
                      text('s');
                    }
                    text(' this time. ');
                  }
                  text('  ');
                }
                text(' ');
              }
              text(' ');
            }
            text(' ');
            delete s.showtext;
            text(' ');
          }
          text(' ');
          if (t.active.type === 8) {
            text(' ');
            if (t.active.level === 0) {
              text(
                'A basic two-story building with two dozen rooms, a large newly renovated dorms area and three simple bathrooms.',
              );
            }
            text(' ');
            if (t.active.level === 1) {
              text(
                'A decorated two-story building with an insulated loft. This house features close to three dozen private rooms and has four bathrooms with showers.',
              );
            }
            text(' ');
            if (t.active.level === 2) {
              text(
                'A fully furnished two-story building with an insulated loft, a cellar for curricular activities, three dozen private rooms with full facilities and four bathrooms with showers and bathtubs. ',
              );
            }
            html('<br><br><strong>Luxuries:</strong>  ');
            if (t.active.level2 === 0) {
              text('None.');
            }
            text(' ');
            if (t.active.level2 === 1) {
              text('Three coffee makers, carpets, wall-hangings and a collection of RPG-books and boardgames.');
            }
            text(' ');
            if (t.active.level2 === 2) {
              text(
                'Five coffee makers, nice carpets, wall-hangings and a library filled with RPG-books, boardgames, basic non-fiction works and two sofa groups. ',
              );
            }
            text(' ');
            if (t.active.level2 === 3) {
              text(
                'Six coffee makers, luxurious carpets, expensive wall-hangings, a fully decked library, an Ensys unit and two rooms reserved for "hanging out" or throwing parties.',
              );
            }
            html('<br>');
            s.annex1 = t.active.level;
            s.annex2 = t.active.level2;
          }
          text(' ');
          if (t.active.type === 9) {
            text(' ');
            if (t.active.level === 0) {
              text('A simple garden that barely yields enough rations to feed one person.');
            }
            text(' ');
            if (t.active.level === 1) {
              text('An big garden that yields enough output to feed a grown man.');
            }
            text(' ');
            if (t.active.level === 2) {
              text('An advanced garden with Dekka-enhanced tubes. Provides enough output to feed a smaller family. ');
            }
            html('<br><br><strong>Tools and equipment:</strong>  ');
            if (t.active.level2 === 0) {
              text('Pre-industrial.');
            }
            text(' ');
            if (t.active.level2 === 1) {
              text('Normal.');
            }
            text(' ');
            if (t.active.level2 === 2) {
              text('Advanced.');
            }
            text(' ');
            if (t.active.level2 === 3) {
              text('Advanced irrigation.');
            }
            html('<br>');
          }
          text(' ');
          if (t.active.type === 10) {
            html(
              " The guard tower is a massive, dark age construction with an armory, a lunch room and the appointed captain's sleeping quarters. <br>" +
                '<br>',
            );
            if (t.active.level === 0) {
              text(
                ' Right now, your captain is forced to huddle in a damp and barely furnished apartment that gives them a noticeable Happiness penalty.',
              );
            }
            text(' ');
            if (t.active.level === 1) {
              text(
                'Your captain enjoys a decent chamber with a large bed, a desk and enough wall-hangings to keep the cold dampness of the night away.',
              );
            }
            text(' ');
            if (t.active.level === 2) {
              text(
                'Your captain enjoys a luxurious apartment with a double bed, electricity, a private bathroom and expensive decorations. The feeling of appreciation from his commander provides a daily +3 Happiness boost.',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.active.type === 11) {
            text(
              " A statue of Kandor Virax, the first major of post-Severance Ikaanos. Mr. Virax is officially a Saint of The Church of The Two Moons. He's also known for Virax' Amendment, a society-changing edict that institutionalized human slavery.  ",
            );
          }
          text(' ');
          if (t.active.type === 12) {
            html(
              ' A small garden dominated by Ternyl grass. Ternyl grass is a calorie rich plant indigenous to Raana. <br>' +
                '<br><strong>Base yield:</strong> ',
            );
            if (t.active.level === 0) {
              text('2R');
            } else {
              text('4R');
            }
            text(' ');
          }
          text(' ');
          if (t.active.type === 13) {
            text(' ');
            if (s.prayin === undefined) {
              text(' ');
              if (t.active.level === 0) {
                text(
                  "A simple stone shrine with enough space to hold up to five people at the same time. It's cozy, even if the draftiness makes it hard for a worshipper to maintain her full spiritual focus.",
                );
              }
              text(' ');
              if (t.active.level === 1) {
                text('A simple stone shrine with new floorboards, an improved altar and renovated windows.');
              }
              text(' ');
              if (t.active.level === 2) {
                text(
                  'A small congregational hall that allows your entire household to participate in lectures and religious sermons. ',
                );
              }
              text(' ');
              if (s.sawshrine === undefined) {
                html(
                  '<br><br><center> <div class="blink_me"><strong><em>New travel shortcut added (Shrine)!</em></strong>' +
                    '</div> </center>',
                );
                s.sawshrine = true;
                t.ba = true;
              }
              html('<br>');
              if (t.ba === undefined) {
                html('<br>');
              }
              html(' <strong>Religious symbols:</strong>  ');
              if (s.mcrel.faith <= 1) {
                text(' ');
                if (t.active.level2 >= 0) {
                  html('<li> An ancient celestial symbol. </li>');
                }
                text(' ');
                if (t.active.level2 >= 1) {
                  html('<li> Medieval tapestry. </li>');
                }
                text(' ');
                if (t.active.level2 >= 2) {
                  html('<li> A pre-Severance Earth Globe. </li>');
                }
                text(' ');
                if (t.active.level >= 2) {
                  if (t.active.level2 >= 3) {
                    html('<li> Rannica Major – a nicely decorated Raanic Globe. </li>');
                  }
                }
                text(' ');
              }
              text('   ');
              if (s.mcrel.faith === 2) {
                text(' ');
                if (t.active.level2 >= 0) {
                  el('li', {}, () => {
                    text(' The Sacred Dual Orb');
                    if (t.active.level2 >= 1) {
                      text(' (gold plated)');
                    }
                    text('.');
                  });
                }
                text(' ');
                if (t.active.level2 >= 2) {
                  html('<li> A Dark Chalice. </li>');
                }
                text(' ');
                if (t.active.level2 >= 3) {
                  html('<li> The Endling Vase. </li>');
                }
                text(' ');
              }
              text(' ');
              if (s.mcrel.faith === 4) {
                text(' ');
                if (t.active.level2 >= 0) {
                  el('li', {}, () => {
                    text('Statue of Odin');
                    if (t.active.level2 >= 1) {
                      text(' (large)');
                    }
                    text('.');
                  });
                }
                text(' ');
                if (t.active.level2 >= 2) {
                  html('<li> Statue of Frey and Thor.</li>');
                }
                text(' ');
                if (t.active.level2 >= 3) {
                  html('<li> Large statue of Jörmungandr.</li>');
                }
                text(' ');
              }
              text(' ');
              if (s.mcrel.faith === 5) {
                text(' ');
                if (t.active.level2 >= 0) {
                  el('li', {}, () => {
                    text('Crucifix');
                    if (t.active.level2 >= 1) {
                      text(' (gold)');
                    }
                    text('.');
                  });
                }
                text(' ');
                if (s.swamploot2 >= 2) {
                  html('<li> Incense holder.</li>');
                }
                text(' ');
                if (t.active.level2 >= 2) {
                  html('<li> Statue of Saint Mary.</li>');
                }
                text(' ');
                if (t.active.level2 >= 3) {
                  html('<li> Relic box.</li>');
                }
                text(' ');
              }
              text(' ');
              if (s.mcrel.faith === 6) {
                text(' ');
                if (t.active.level2 >= 0) {
                  el('li', {}, () => {
                    text('The all-seeing Eye');
                    if (t.active.level2 >= 1) {
                      text(' (gold-plated)');
                    }
                    text('.');
                  });
                }
                text(' ');
                if (t.active.level2 >= 2) {
                  html('<li> The Sacred Void Vessel.</li>');
                }
                text(' ');
                if (t.active.level2 >= 3) {
                  html('<li> Statue of The Seeker.</li>');
                }
                text(' ');
              }
              text(' ');
              if (s.mcrel.faith === 8) {
                text(' ');
                if (t.active.level2 >= 0) {
                  el('li', {}, () => {
                    text('Rugs');
                    if (t.active.level2 >= 1) {
                      text(' (comfortable)');
                    }
                    text('.');
                  });
                }
                text(' ');
                if (t.active.level2 >= 2) {
                  html('<li> Sacred decorations.</li>');
                }
                text(' ');
                if (t.active.level2 >= 3) {
                  html('<li> Decorated windows.</li>');
                }
                text(' ');
              }
              html('<br>');
            } else {
              text('  ');
              t.rand = random(1, 5);
              text(' ');
              if (s.mcrel.faith <= 1) {
                text(
                  'You spend roughly half an hour in deep meditation contemplating on the greatness of the physical universe around you.',
                );
              }
              text(' ');
              if (s.mcrel.faith === 2) {
                text(
                  'You spend roughly half an hour paying homage to The Two Moons, praying that their universe-reaching powers will help you keeping the same balance between your mind and body.',
                );
              }
              text(' ');
              if (s.mcrel.faith === 4) {
                text(
                  'You spend almost half an hour praying to the gods – asking Frey to make your household fertile and strong, Odin to grant you wisdom and leadership and Thor to bestow you with strength and guidance for future quests.',
                );
              }
              text(' ');
              if (s.mcrel.faith === 5) {
                text(
                  "You spend roughly half an hour praying to Jesus, the saints and the holy virgin, asking them to grant you success in God's universe-expanding kingdom.",
                );
              }
              text(' ');
              if (s.mcrel.faith === 6) {
                text(
                  'After digesting a mild and very fast-acting mushroom, you spend over an hour inside a tryptamine haze, praying for the universe-spanning powers of The Eye to grant you wisdom and love. ',
                );
                addmins(30);
                text(' ');
                s.daycount += 5;
                text(' ');
              }
              text(' ');
              if (s.mcrel.faith === 8) {
                text(
                  "After calculating the Raanic sun's rotation and bowing down toward the direction of al-Kaʿbah, you pay homage and respect to Allah, hoping that his wisdom and guidance will shine through your soul and all your actions in today's and tomorrow's endeavors. ",
                );
              }
              html('<br><div class="tex9px"><br></div>');
              s.mcrel.devotion += t.active.level2;
              s.mcrel.devotion += 1;
              if (s.swamploot2 >= 2 && s.mcrel.faith === 5) {
                s.mcrel.devotion += 2;
              }
              if (s.mcrel.devotion > 130) {
                s.mcrel.devotion = 130;
              }
              for (t.pray of values(s.npc)) {
                text(' ');
                t.rand = random(1, 2);
                text(' ');
                if (
                  t.pray.dayblock === 999 &&
                  t.pray.traitrel === s.mcrel.faith &&
                  t.rand === 1 &&
                  t.pray.masterlove >= 20
                ) {
                  text(' ');
                  el('strong', {}, () => {
                    el('em', {}, () => {
                      text('You are joined by your follower ');
                      show(t.pray.girlname, '_pray.girlname');
                      if (t.pray.devotion <= 99) {
                        text(' (Devotion +1)');
                        t.pray.devotion += 1;
                      }
                      text('!');
                    });
                  });
                  html('<br>');
                }
                text(' ');
              }
              text(' ');
              s.prayers += 1;
              text(' ');
              delete s.prayin;
              text(' ');
              addmins(30);
              text(' ');
              s.daycount += 5;
              text('  ');
            }
            text(' ');
          }
          text(' ');
          if (t.active.type === 14) {
            t.dic = t.active.other5;
            t.dic0 = t.active.other2;
            t.dic /= t.dic0;
            el('div', { class: 'tex14px' }, () => {
              html('<strong>Main hall:</strong> ');
              if (t.active.level === 0) {
                html(
                  'A simple but cozy tavern with wooden tables, benches and basic utensils for food and drinks. <br>' +
                    '<br><strong>Attraction level:</strong> Lower class (80%). Freebooters (15%). Middle class (5%). ',
                );
              }
              text(' ');
              if (t.active.level === 1) {
                html(
                  ' A relatively polished establishment with cushioned seats, carpets and central heating.  <br><br>' +
                    '<strong>Attraction level:</strong>' +
                    ' Lower class (40%). Middle class (40%). Upper class (10%). Freebooters (10%). ',
                );
              }
              text(' ');
              if (t.active.level === 2) {
                html(
                  ' A noticeably luxurious establishment with cushioned seats, expensive carpets, table cloths and the best silverware found outside Emerald City.   <br>' +
                    '<br><strong>Attraction level:</strong> Middle class (50%). Upper class (40%). Freebooters (10%). ',
                );
              }
              text(' ');
              if (t.active.level2 >= 1) {
                html('<br>');
                t.rooms = 10;
                html('<strong>Available rooms:</strong> ');
                show(t.rooms, '_rooms');
                text(' (');
                if (t.active.level2 === 1) {
                  text('Simple');
                } else if (t.active.level2 === 2) {
                  text('Decorated');
                } else {
                  text('Luxurious');
                }
                text('). ');
              }
              html('<br><strong>Barkeeper:</strong>  ');
              if (t.active.other3 === 0) {
                action('None.', () => {
                  s.tutorial = 245;
                  popup('QuestTexts');
                });
              }
              text(' ');
              if (t.active.other3 !== 0) {
                show(t.active.other3, '_active.other3');
                text('.');
              }
              html('<br><strong>Workers:</strong> ');
              show(t.active.other2, '_active.other2');
              html('.<br>');
            });
          }
          text(' ');
          if (t.active.type === 15) {
            text(' ');
            if (s.wopos === 145) {
              text(' ');
              show(t.active.name, '_active.name');
              html(
                ' lies nestled in an open bay in the northern parts of Harrow Island. This location is only suitable for growing dagger oranges, figs and hardy grains due to the stone-rich soil and jagged terrain. <br>' +
                  '<br><strong>Environment:</strong> Swamp (temperate). ',
              );
            }
            text('  ');
            if (s.wopos === 110) {
              text(' ');
              if (t.active.other9 >= 360) {
                text(' ');
                show(t.active.name, '_active.name');
                text(
                  ' lies nearby Darkmere Port, at the very edge of Ikaanos proper. This location has fully recovered from its use in forestry and can now support a much wider range of crops. ',
                );
              } else {
                text(' ');
                show(t.active.name, '_active.name');
                text(
                  ' lies nearby Darkmere Port, at the very edge of Ikaanos proper. This location is still recovering from its use in forestry and as such is limited in what it can produce. ',
                );
              }
              html('<br><br><strong>Environment:</strong> Coastal (temperate). ');
            }
            el('div', { class: 'farminfo lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/question.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 278;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            if (setup.raanaModuleEnabledV16146('zapin')) {
              text(' ');
              if (s.activehslot === 9) {
                html('<br><br>');
                el('div', { class: 'serabutt' }, () => {
                  el('div', { class: 'row padd80right padd80right' }, () => {
                    el('div', { class: 'resholdersmall' }, () => {
                      if (s.faction.warlord1.men >= 76 && s.faction.warlord1.standing >= 100) {
                        text(' ');
                        hovertip('+1 guard (transfer from Fort Sera). Stability +10.', () => {
                          text(' ');
                          imageLink(s.imgpath + 'Butt/soldieradd.png', 'House', () => {
                            s.faction.warlord1.men -= 1;
                            t.active.other8 += 1;
                            t.active.other6 = Math.min(100, t.active.other6 + 10);
                          });
                          text(' ');
                        });
                        text(' ');
                      } else {
                        el('div', { class: 'opac' }, () => {
                          image(s.imgpath + 'Butt/soldieradd.png');
                        });
                      }
                    });
                    el('div', { class: 'resholdersmall' }, () => {
                      if (s.faction.warlord1.standing >= 100 && t.active.other8 >= 1) {
                        text(' ');
                        hovertip('-1 guard (transfer to Fort Sera).', () => {
                          text(' ');
                          imageLink(s.imgpath + 'Butt/soldierremove.png', 'House', () => {
                            s.faction.warlord1.men += 1;
                            t.active.other8 -= 1;
                          });
                          text(' ');
                        });
                        text(' ');
                      } else {
                        el('div', { class: 'opac' }, () => {
                          image(s.imgpath + 'Butt/soldierremove.png');
                        });
                      }
                    });
                  });
                });
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.active.type === 16) {
            text(' ');
            if (s.wopos === 130) {
              text(' ');
              t.forename = 'None';
              text(' ');
              for (t.foren of values(s.npc)) {
                text(' ');
                if (t.foren.dayblock === 413) {
                  t.forename = t.foren.girlname;
                }
                text(' ');
              }
              text(' ');
              show(t.active.name, '_active.name');
              html(
                ' lies at the bottom of Kahill Peak, nestled in a dense jungle valley where native plants still dominate the vegetation.  <br>' +
                  '<div class="tex8px"><br></div><strong>Discovered:</strong> 2430.<br><strong>Current owner:</strong> ',
              );
              show(s.pcFirstName, '$pcFirstName');
              text(' ');
              show(s.pcLastName, '$pcLastName');
              html('.<br><strong>Foreman:</strong> ');
              show(t.forename, '_forename');
              text('. ');
            }
            text(' ');
            if (s.wopos === 135) {
              text(' ');
              t.forename = 'None';
              text(' ');
              for (t.foren of values(s.npc)) {
                text(' ');
                if (t.foren.dayblock === 414) {
                  t.forename = t.foren.girlname;
                }
                text(' ');
              }
              text(' ');
              show(t.active.name, '_active.name');
              html(
                ' clings to Marion Hill like a scar in the otherwise lush vegetation of Silfren Woods.  <br><br>' +
                  '<strong>Discovered:</strong> 2416.<br><strong>Current owner:</strong> ',
              );
              show(s.pcFirstName, '$pcFirstName');
              text(' ');
              show(s.pcLastName, '$pcLastName');
              html('.<br><strong>Foreman:</strong> ');
              show(t.forename, '_forename');
              text('. ');
            }
            el('div', { class: 'farminfo lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/question.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 299;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            html('<br><br>');
            el('div', { class: 'serabutt' }, () => {
              el('div', { class: 'row padd80right padd80right' }, () => {
                el('div', { class: 'resholdersmall' }, () => {
                  if (s.faction.warlord1.men >= 76 && s.faction.warlord1.standing >= 100) {
                    hovertip('+1 guard (transfer from fort sera).', () => {
                      text(' ');
                      imageLink(s.imgpath + 'Butt/soldieradd.png', 'House', () => {
                        s.faction.warlord1.men -= 1;
                        t.active.other8 += 1;
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/soldieradd.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (s.faction.warlord1.standing >= 100 && t.active.other8 >= 1) {
                    hovertip('-1 guard (transfer to fort sera).', () => {
                      text(' ');
                      imageLink(s.imgpath + 'Butt/soldierremove.png', 'House', () => {
                        s.faction.warlord1.men += 1;
                        t.active.other8 -= 1;
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/soldierremove.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (s.activehslot === 11 && s.mch.yardslot11.type === 16 && s.silfen5 === undefined) {
                    text(' ');
                    if (t.active.other5 >= 1 && s.mch.yardslot11.other5 <= 74) {
                      hovertip('Move worker (to Silfren).', () => {
                        text(' ');
                        imageLink(s.imgpath + 'Butt/workeradd.png', 'House', () => {
                          t.active.other5 -= 1;
                          s.mch.yardslot11.other5 += 1;
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/workeradd.png');
                      });
                    }
                    text(' ');
                  }
                  text(' ');
                  if (s.activehslot === 12 && s.mch.yardslot10.type === 16) {
                    text(' ');
                    if (t.active.other5 >= 1 && s.mch.yardslot10.other5 <= 74) {
                      hovertip('Move worker (to Kahill).', () => {
                        text(' ');
                        imageLink(s.imgpath + 'Butt/workeradd.png', 'House', () => {
                          t.active.other5 -= 1;
                          s.mch.yardslot10.other5 += 1;
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/workeradd.png');
                      });
                    }
                    text(' ');
                  }
                });
                if (
                  s.activehslot >= 11 &&
                  s.activehslot <= 12 &&
                  (s.mch.yardslot20.type === 17 || s.mch.yardslot20.type === 15)
                ) {
                  el('div', { class: 'resholdersmall' }, () => {
                    if (t.active.other5 >= 1 && s.mch.yardslot20.other5 <= 74) {
                      hovertip('Move worker (to Darkmere).', () => {
                        text(' ');
                        imageLink(s.imgpath + 'Butt/workeradd.png', 'House', () => {
                          t.active.other5 -= 1;
                          s.mch.yardslot20.other5 += 1;
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/workeradd.png');
                      });
                    }
                  });
                }
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.active.level2 >= 1) {
                    hovertip('Dismantle equipment (+$50,000).', () => {
                      text(' ');
                      imageLink(s.imgpath + 'Butt/cancel.png', 'House', () => {
                        t.active.level2 = 0;
                        s.cash += 50000;
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/cancel.png');
                    });
                  }
                });
              });
            });
          }
          text('  ');
          if (t.active.type === 17) {
            text(' ');
            if (s.wopos === 110) {
              text(' ');
              t.forename = 'None';
              text(' ');
              for (t.foren of values(s.npc)) {
                text(' ');
                if (t.foren.dayblock === 600) {
                  t.forename = t.foren.girlname;
                }
                text(' ');
              }
              text(' ');
              show(t.active.name, '_active.name');
              text(' lies nearby Darkmere Port, at the very edge of Ikaanos proper. ');
              if (t.active.setting1 === 1) {
                html(
                  'The adjacent forest plots are currently being reforested. <strong>' +
                    'No active output available!</strong>',
                );
              }
              html(
                '<br><div class="tex8px"><br></div><strong>Discovered:</strong> 2260.<br><strong>' +
                  'Current owner:</strong> ',
              );
              show(s.pcFirstName, '$pcFirstName');
              text(' ');
              show(s.pcLastName, '$pcLastName');
              html('.<br><strong>Foreman:</strong> ');
              show(t.forename, '_forename');
              text('. ');
            }
            el('div', { class: 'farminfo lighthover' }, () => {
              action(
                () => {
                  image(s.imgpath + 'Butt/question.png');
                },
                () => {
                  text(' ');
                  s.tutorial = 302;
                  text('      ');
                  popup('QuestTexts');
                  text(' ');
                },
              );
            });
            html('<br><br>');
            el('div', { class: 'serabutt' }, () => {
              el('div', { class: 'row padd80right padd80right' }, () => {
                el('div', { class: 'resholdersmall' }, () => {
                  if (s.faction.warlord1.men >= 76 && s.faction.warlord1.standing >= 100) {
                    hovertip('+1 guard (transfer from fort sera).', () => {
                      text(' ');
                      imageLink(s.imgpath + 'Butt/soldieradd.png', 'House', () => {
                        s.faction.warlord1.men -= 1;
                        t.active.other8 += 1;
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/soldieradd.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (s.faction.warlord1.standing >= 100 && t.active.other8 >= 1) {
                    hovertip('-1 guard (transfer to fort sera).', () => {
                      text(' ');
                      imageLink(s.imgpath + 'Butt/soldierremove.png', 'House', () => {
                        s.faction.warlord1.men += 1;
                        t.active.other8 -= 1;
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/soldierremove.png');
                    });
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (s.activehslot === 20 && s.mch.yardslot10.type === 16) {
                    text(' ');
                    if (t.active.other5 >= 1 && s.mch.yardslot10.other5 <= 74) {
                      hovertip('Move worker (to Kahill).', () => {
                        text(' ');
                        imageLink(s.imgpath + 'Butt/workeradd.png', 'House', () => {
                          t.active.other5 -= 1;
                          s.mch.yardslot10.other5 += 1;
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/workeradd.png');
                      });
                    }
                    text(' ');
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (s.activehslot === 20 && s.mch.yardslot11.type === 16 && s.silfen5 === undefined) {
                    text(' ');
                    if (t.active.other5 >= 1 && s.mch.yardslot11.other5 <= 74) {
                      hovertip('Move worker (to Silfren).', () => {
                        text(' ');
                        imageLink(s.imgpath + 'Butt/workeradd.png', 'House', () => {
                          t.active.other5 -= 1;
                          s.mch.yardslot11.other5 += 1;
                        });
                      });
                    } else {
                      el('div', { class: 'opac' }, () => {
                        image(s.imgpath + 'Butt/workeradd.png');
                      });
                    }
                    text(' ');
                  }
                });
                el('div', { class: 'resholdersmall' }, () => {
                  if (t.active.level2 >= 1) {
                    hovertip('Dismantle burner (+$50,000).', () => {
                      text(' ');
                      imageLink(s.imgpath + 'Butt/cancel.png', 'House', () => {
                        t.active.level2 = 0;
                        s.cash += 50000;
                      });
                    });
                  } else {
                    el('div', { class: 'opac' }, () => {
                      image(s.imgpath + 'Butt/cancel.png');
                    });
                  }
                });
              });
            });
          }
          text('   ');
        }
        text(' ');
        if (s.action === 2) {
          text(' ');
          if (s.activeslot !== 5) {
            text(' ');
            if (t.active.type !== -1) {
              text(' This slot is currently empty. Select a building framework from the list below. ');
            } else {
              text(' ');
              if (s.slot7 === true) {
                html(
                  ' You\'re viewing the old "Baker\'s Lot". A bakery once stood here before it burned down in the 2430s. The debris is gone today but you remember exploring its charred ruins when you were a kid. Purchasing this lot opens up an external <strong>' +
                    'building location</strong> for Taverns, Workshops and Strongholds. <br><br><strong>' +
                    'Required Influence:</strong> 1,000.<br><strong>Cost:</strong> $40,000.  ',
                );
              }
              text(' ');
              if (s.slot8 === true) {
                html(
                  " You're overlooking \"Speaker's Square\" - a prime building location currently used as a loading area for merchants or for The Brotherhood of Ryzan's theatrical shows. Purchasing this lot opens up an external <strong>" +
                    'building location</strong> for Taverns, Workshops and Strongholds. <br><br><strong>' +
                    'Required Influence:</strong> 1,000.<br><strong>Cost:</strong> $40,000.  ',
                );
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (s.activeslot === 5) {
            html(
              'You\'re observing an old podium. This granite slab used to be decorated by a pre-severance statue that your brother removed during one of his bouts of "inspiration." It can either be removed to make room for a small garden <strong>' +
                '(increased Food yield)</strong> or fitted with a new statue that would provide <strong>' +
                'Influence</strong> to your household.',
            );
          }
          text(' ');
        }
        text('  ');
      });
    }
    text(' ');
    el('em', {}, () => {
      text('  ');
      if (s.inputname === true) {
        el('center', {}, () => {
          html('<strong>NEW NAME</strong><br>');
          textbox('_active.name', '');
          html('<br><br>');
          el('div', { class: 'ulvendor' }, () => {
            action('Continue', () => {
              text(' \t');
              t.active.name = t.active.name.trim();
              text(' ');
              delete s.inputname;
              text(' \t');
              if (t.active.name === '') {
                text(' \t\t');
                replace('#input-error', () => {
                  html('<center>Please enter at least one character.</center>');
                });
                text(' \t');
              } else {
                text(' \t\t');
                goto('House');
                text(' \t');
              }
              text(' ');
            });
          });
          html('<span id="input-error"></span>');
        });
      }
      text('   ');
    });
  }
}
