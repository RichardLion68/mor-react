// Migrated from Twine passage "OrientTexts" (tags: nobr).
import { el, html, include, link, print, random, s, setup, show, t, text, values } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'OrientTexts', tags: ['nobr'] };

export default function p_OrientTexts() {
  t.ran = random(1, 4);
  if (s.action === 0) {
    html(
      " You enter the opulent halls of The Orient. This is Emerald City's most established party palace, at least for the older generations. Its Victorian-inspired interiors and well-dressed waitresses no longer attract the Emkids cliche, whose absence at least creates a calm and discussion-friendly environment.     <br>" +
        '<br> You can place yourself, and your followers, at <strong>a dinner table</strong>' +
        ', visit the bar <strong>for a drink</strong> or go downstairs and enjoy <strong>' +
        "tonight's show</strong>. Show starts at 8 p.m. and lasts for approximately two hours. ",
    );
    if (s.quest_aria === 18) {
      html(
        '<br><br>' +
          ' A dozen heavily-armed rebels are currently eating a luxurious dinner at one of the tables. Fortunately, The Orient has experienced very little fighting and is more or less intact.  ',
      );
    }
    text(' ');
    s.action = 1;
    text(' ');
    s.adpos = 0;
    text(' ');
    s.adpos2 = 0;
    text(' ');
    s.adpos3 = 0;
    text(' ');
    s.adpos4 = 0;
    text(' ');
    s.adpos5 = 0;
    text(' ');
    s.adpos6 = 0;
    text(' ');
    s.adpos7 = 0;
    text(' ');
  }
  text(' ');
  if (s.action === 2 || s.hadodinner === 1) {
    text(' ');
    if (t.lovhere === true) {
      text(' ');
      t.call = 1;
      text(' ');
      t.stop = true;
      text(' ');
    }
    text(' ');
    if (t.ariahere === true && t.stop !== true) {
      text(' ');
      t.stop = true;
      text(' ');
      t.call = 11;
      text(' ');
    }
    text(' ');
    if (s.followers >= 1 && t.stop !== true) {
      text(' ');
      t.stop = true;
      text(' ');
      t.call = 66;
      text(' ');
    }
    text(' ');
    if (t.stop !== true) {
      text(' ');
      t.stop = true;
      text(' ');
      t.call = 99;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.hadodinner === 1) {
    html(
      ' You eventually conclude your lavish dinner, hoping that any spent money will attract at least some attention from other noble guests. <br>' +
        '<br>',
    );
    addmins(12);
    text(' ');
    s.daycount += 2;
    text(' ');
    if (s.adpos >= 1 || s.adpos2 >= 1 || s.adpos3 >= 1) {
      text(' ');
      t.meals = s.adpos;
      text(' ');
      t.meals += s.adpos2;
      text(' ');
      t.meals += s.adpos3;
      text(' ');
      s.masterhunger += 50;
      text(' ');
      t.meals -= 1;
      text(' ');
      for (t.hung of values(s.npc)) {
        text(' ');
        if (t.hung.dayblock === 999) {
          text(' ');
          t.hung.hunger += 50;
          text(' ');
          if (t.hung.traitatt >= 96) {
            t.hung.traitatt -= 2;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.cslot1 >= 1 && t.meals >= 1) {
        t.meals -= 1;
        s.cs1_aff += 3;
        text(' ');
        show(s.cs1_name, '$cs1_name');
        html("'s <strong>Affection (+3)</strong> toward you has increased! <br>");
      }
      text(' ');
      if (s.cslot2 >= 1 && t.meals >= 1) {
        t.meals -= 1;
        s.cs2_aff += 3;
        text(' ');
        show(s.cs2_name, '$cs2_name');
        html("'s <strong>Affection (+3)</strong> toward you has increased! <br>");
      }
      text(' ');
      if (s.cslot3 >= 1 && t.meals >= 1) {
        t.meals -= 1;
        s.cs3_aff += 3;
        text(' ');
        show(s.cs3_name, '$cs3_name');
        html("'s <strong>Affection (+3)</strong> toward you has increased! <br>");
      }
      text(' ');
      if (s.cslot4 >= 1 && t.meals >= 1) {
        t.meals -= 1;
        s.cs4_aff += 3;
        text(' ');
        show(s.cs4_name, '$cs4_name');
        html("'s <strong>Affection (+3)</strong> toward you has increased! <br>");
      }
      text(' ');
      include('CheckOut');
      text(' ');
    }
    text(' ');
    t.credgain = 0;
    text(' ');
    if (s.adpos >= 2) {
      t.credgain += 5;
    }
    text(' ');
    if (s.adpos >= 4) {
      t.credgain += 5;
    }
    text(' ');
    if (s.adpos2 >= 2) {
      t.credgain += 20;
    }
    text(' ');
    if (s.adpos2 >= 4) {
      t.credgain += 20;
    }
    text(' ');
    if (s.adpos3 >= 2) {
      t.credgain += 10;
    }
    text(' ');
    if (s.adpos3 >= 4) {
      t.credgain += 10;
    }
    text(' ');
    if (s.adpos5 >= 2) {
      t.credgain += 10;
    }
    text(' ');
    if (s.adpos5 >= 1) {
      t.credgain += 10;
    }
    text(' ');
    if (s.adpos6 >= 2) {
      t.credgain += 10;
    }
    text(' ');
    if (s.adpos6 >= 4) {
      t.credgain += 10;
    }
    text(' ');
    if (s.adpos7 >= 1) {
      t.credgain += 20;
    }
    text(' ');
    if (s.adpos7 >= 2) {
      t.credgain += 20;
    }
    text(' ');
    if (s.adpos7 >= 4) {
      t.credgain += 10;
    }
    text(' ');
    if (s.mctraitpin >= 100) {
      t.credgain *= 0.75;
    }
    text(' ');
    t.credgain = Math.round(t.credgain);
    text(' ');
    if (t.credgain >= 40) {
      text(' ');
      for (t.pre of values(s.npc)) {
        text(' ');
        if (t.pre.dayblock === 999) {
          text(' ');
          if (t.pre.prest <= 14) {
            text(' ');
            show(t.pre.girlnames, '_pre.girlnames');
            html(' <strong>Prestige (+1)</strong> has also increased!<br>');
            t.pre.prest += 1;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    s.palcred += t.credgain;
    if (s.palcred >= 10000) {
      s.palcred = 10000;
    }
    el('div', { class: 'storybottom' }, () => {
      el('center', {}, () => {
        html('<strong>GAINED PALACE RATING</strong><br> +');
        show(t.credgain, '_credgain');
        text(' points ');
      });
      html('<br>');
    });
    s.hadodinner = 2;
  }
  text(' ');
  if (s.action === 2) {
    text('  ');
    if (s.event === 0) {
      text(' ');
      s.adpos = 0;
      text(' ');
      s.adpos2 = 0;
      text(' ');
      s.adpos3 = 0;
      text(' ');
      s.adpos4 = 0;
      text(' ');
      s.adpos5 = 0;
      text(' ');
      s.adpos6 = 0;
      text(' ');
      s.adpos7 = 0;
      text(' ');
      s.descroll3 = random(1, 10);
      text(' You decide to place ');
      if (s.followers >= 1) {
        text('yourselves');
      } else {
        text('yourself');
      }
      html(
        ' at a dinner table in the main hall, where at least a dozen other parties are currently dining and wining joyfully. <br>' +
          '<br>',
      );
      if (s.descroll3 === 1) {
        text(
          'One of the guests today is no other than The Lord Commander of War – one of the two governing heads of the Skyguard and the IC militia. ',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          "One of today's guests is no other than Spheremaster Duncan Cornelle, a renown political powerhouse sporting a personal friendship with The Chancellor himself.",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(
          "While walking down the aisles of tables and sofa groups, you're almost certain you spotted Leslie Winnipeg in one of the private booths. Leslie is a famous pop-singer that's currently holding a mesmerizing grip over Ikaanos' younger generations.",
        );
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          'One of the other guests here today is no other than Francis Davor, the president of The Bank of Ikaanos. He\'ll probably be spending thousands of "interest generated" dollars on himself and his cortege of young mistresses.',
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        text(
          "You're able to spot the famous Damian Lackey while walking down the aisles of tables on your way to your seat",
        );
        if (s.followers >= 1) {
          text('s');
        }
        text(
          '. Mr. Lackey is a renown bounty hunter and adventurer, known throughout Ikaanos for his many deeds and legendary fights.',
        );
      }
      text(' ');
      if (s.descroll3 === 6) {
        text(
          "Seated here today is also Jack Rangor and his crew of scientist-adventurers. Jack's group is well-known for their many scientific expeditions on the continent of Irendoria and he's rumored to have been in faraway places that no other humans have been since after The Severance. ",
        );
      }
      text(' ');
      if (s.descroll3 === 7) {
        text(
          'One of the other guests here today is the infamous Spheremaster Holodan McFaister who was mysteriously spared after the Aria Bianchi purge. Some say he\'s involved in a secret cult together with The Chancellor, while others say his family were so rich that they were able to bribe their golden leader out of the "complications" created by his treachery. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.event === 1) {
      t.orientcash = 0;
      t.mouths = 0;
      t.drinks = 0;
      t.adpos = s.adpos;
      t.adpos *= 150;
      t.adpos2 = s.adpos2;
      t.adpos2 *= 140;
      t.adpos3 = s.adpos3;
      t.adpos3 *= 120;
      t.adpos4 = s.adpos4;
      t.adpos4 *= 150;
      t.adpos5 = s.adpos5;
      t.adpos5 *= 400;
      t.adpos6 = s.adpos6;
      t.adpos6 *= 700;
      t.adpos7 = s.adpos7;
      t.adpos7 *= 2500;
      if (t.adpos >= 1) {
        t.orientcash += t.adpos;
      }
      if (t.adpos2 >= 1) {
        t.orientcash += t.adpos2;
      }
      if (t.adpos3 >= 1) {
        t.orientcash += t.adpos3;
      }
      if (t.adpos4 >= 1) {
        t.orientcash += t.adpos4;
      }
      if (t.adpos5 >= 1) {
        t.orientcash += t.adpos5;
      }
      if (t.adpos6 >= 1) {
        t.orientcash += t.adpos6;
      }
      if (t.adpos7 >= 1) {
        t.orientcash += t.adpos7;
      }
      t.mouths += s.adpos;
      t.mouths += s.adpos2;
      t.mouths += s.adpos3;
      t.drinks += s.adpos4;
      t.drinks += s.adpos5;
      t.drinks += s.adpos6;
      t.drinks += s.adpos7;
      t.followers = 1;
      t.followers += s.followers;
      el('div', { class: 'center' }, () => {
        el('div', { class: 'orientmenu written' }, () => {
          html('<br><div class="tex16px center"><strong>MENU</strong></div>');
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorleft left padd20left' }, () => {
              if (s.adpos < t.followers && t.mouths < t.followers) {
                link('Trendor ribs', 'Orient', () => {
                  s.adpos += 1;
                });
                html('<br>');
              } else {
                html('<div class="opac">Trendor ribs</div>');
              }
              text(' ');
              if (s.adpos2 < t.followers && t.mouths < t.followers) {
                link("House's fawnfish", 'Orient', () => {
                  s.adpos2 += 1;
                });
                html('<br>');
              } else {
                html('<div class="opac">House\'s Fawnfish</div>');
              }
              text(' ');
              if (s.adpos3 < t.followers && t.mouths < t.followers) {
                link('The Orient', 'Orient', () => {
                  s.adpos3 += 1;
                });
                html('<br>');
              } else {
                html('<div class="opac">The Orient</div>');
              }
              html('<br>');
              if (s.adpos4 <= t.followers && t.drinks <= t.followers) {
                link('Bottle of The House', 'Orient', () => {
                  s.adpos4 += 1;
                });
                html('<br>');
              } else {
                html('<div class="opac">Bottle of The House</div>');
              }
              text(' ');
              if (s.adpos5 <= t.followers && t.drinks <= t.followers) {
                link('Côtes-du-rouge', 'Orient', () => {
                  s.adpos5 += 1;
                });
                html('<br>');
              } else {
                html('<div class="opac">Côtes-du-rouge</div>');
              }
              text(' ');
              if (s.adpos6 <= t.followers && t.drinks <= t.followers) {
                link('Lembar wine', 'Orient', () => {
                  s.adpos6 += 1;
                });
                html('<br>');
              } else {
                html('<div class="opac">Lembar wine</div>');
              }
              text(' ');
              if (s.adpos7 <= t.followers && t.drinks <= t.followers) {
                link("Volkmar's Red", 'Orient', () => {
                  s.adpos7 += 1;
                });
                html('<br>');
              } else {
                html('<div class="opac">Volkmar\'s Red</div>');
              }
            });
            el('div', { class: 'vendorleft left' }, () => {
              if (s.adpos >= 1) {
                html('<strong>Trendor ribs</strong> ');
                if (s.adpos >= 2) {
                  text('(x');
                  show(s.adpos, '$adpos');
                  text(')');
                }
                text(' ');
                link('-', 'Orient', () => {
                  s.adpos -= 1;
                });
                html('<br>');
              }
              text(' ');
              if (s.adpos2 >= 1) {
                html("<strong>House's fawnfish</strong>  ");
                if (s.adpos2 >= 2) {
                  text('(x');
                  show(s.adpos2, '$adpos2');
                  text(')');
                }
                text(' ');
                link('-', 'Orient', () => {
                  s.adpos2 -= 1;
                });
                html('<br>');
              }
              text(' ');
              if (s.adpos3 >= 1) {
                html('<strong>The Orient</strong>  ');
                if (s.adpos3 >= 2) {
                  text('(x');
                  show(s.adpos3, '$adpos3');
                  text(')');
                }
                text(' ');
                link('-', 'Orient', () => {
                  s.adpos3 -= 1;
                });
                html('<br>');
              }
              html('<br>');
              if (s.adpos4 >= 1) {
                html('<strong>Bottle of The House</strong>  ');
                if (s.adpos4 >= 2) {
                  text('(x');
                  show(s.adpos4, '$adpos4');
                  text(')');
                }
                text(' ');
                link('-', 'Orient', () => {
                  s.adpos4 -= 1;
                });
                html('<br>');
              }
              text(' ');
              if (s.adpos5 >= 1) {
                html('<strong>Côtes-du-rouge</strong>  ');
                if (s.adpos5 >= 2) {
                  text('(x');
                  show(s.adpos5, '$adpos5');
                  text(')');
                }
                text(' ');
                link('-', 'Orient', () => {
                  s.adpos5 -= 1;
                });
                html('<br>');
              }
              text(' ');
              if (s.adpos6 >= 1) {
                html('<strong>Lembar wine</strong>  ');
                if (s.adpos6 >= 2) {
                  text('(x');
                  show(s.adpos6, '$adpos6');
                  text(')');
                }
                text(' ');
                link('-', 'Orient', () => {
                  s.adpos6 -= 1;
                });
                html('<br>');
              }
              text(' ');
              if (s.adpos7 >= 1) {
                html("<strong>Volkmar's Red</strong>  ");
                if (s.adpos7 >= 2) {
                  text('(x');
                  show(s.adpos7, '$adpos7');
                  text(')');
                }
                text(' ');
                link('-', 'Orient', () => {
                  s.adpos7 -= 1;
                });
                html('<br>');
              }
            });
          });
          el('div', { class: 'storybottom center padd40left padd40right' }, () => {
            el('div', { class: 'row' }, () => {
              el('div', { class: 'resholderbig padd20left tex16px' }, () => {
                html('<strong>TABLE GUESTS</strong><br>');
                el('strong', {}, () => {
                  show(t.followers, '_followers');
                });
              });
              el('div', { class: 'resholderbig tex16px' }, () => {
                html('<strong>TOTAL PRICE</strong><br>');
                el('strong', {}, () => {
                  text('$');
                  print(setup.formatNumber(t.orientcash));
                });
              });
              html('<div class="resholderbig"> </div><br><br><br><br>');
            });
          });
        });
      });
    }
    text(' ');
    if (s.event === 2) {
      text(' ');
      t.ran = random(1, 3);
      text(' ');
      s.missiontake = true;
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      if (s.adpos >= 1) {
        t.ab = true;
        html(
          " You're served a large plate of Trendor ribs – classic pork, saturated in spices and a couple of ounces of Chanuga honey.<br>" +
            '<br>',
        );
      }
      text(' ');
      if (s.adpos2 >= 1) {
        if (t.ab === true) {
          text('Also on the table is');
        } else {
          text("You're served");
        }
        html(
          ' a large fawnfish filled with spices and grilled vegetables. On the side is a mix of potatoes and rice, served with a cold garlic sauce.<br>' +
            '<br>',
        );
        t.ab = true;
      }
      text(' ');
      if (s.adpos3 >= 1) {
        if (t.ab === true) {
          text('"The Orient" is served as well – a classic');
        } else {
          text('The Orient is a classic – a');
        }
        html(
          " vegetarian bowl mix with halloumi, falafel and several different cold crème sauces. There's also a wide range of vegetables and salads, making the plate almost look like a miniature jungle.<br>" +
            '<br>',
        );
      }
      text(' ');
      if (s.adpos7 >= 1) {
        text(
          "The main event for tonight is the wine, however, which fills your tastebuds with a pre-severance palette of muskiness, Earthly berries and a 15% alcoholic punch. Nothing beats a bottle of Volkmar's Red.",
        );
        t.stopw = true;
        html('<br><br>');
      }
      text(' ');
      if (s.adpos6 >= 1 && t.stopw !== true) {
        text(
          ' The Lembar wine almost outmatches your main course, however, as the rich taste of Prometheus berries fill your world every time you take a new mouthful.',
        );
        t.stopw = true;
        html('<br><br>');
      }
      text(' ');
      if (s.adpos5 >= 1 && t.stopw !== true) {
        text(
          ' A classic wine further enhances your dinner. The Orient only serves Côtes-du-Rouge of vintages 2477 and 2479, which are said to be the best years still on the market.',
        );
        t.stopw = true;
        html('<br><br>');
      }
      text(' ');
      if (s.adpos4 >= 1 && t.stop !== true) {
        text(
          ' A rather bland red wine crowns your dinner. At least it leaves a lot of room for the food to stimulate your tastebuds.',
        );
        t.stop = true;
        html('<br><br>');
      }
      text(' ');
      t.drunk = 0;
      text(' ');
      if (s.adpos7 >= 1) {
        t.drunk += 3;
      }
      text(' ');
      if (s.adpos7 >= 2) {
        t.drunk += 3;
      }
      text(' ');
      if (s.adpos6 >= 1) {
        t.drunk += 3;
      }
      text(' ');
      if (s.adpos6 >= 2) {
        t.drunk += 3;
      }
      text(' ');
      if (s.adpos5 >= 1) {
        t.drunk += 3;
      }
      text(' ');
      if (s.adpos5 >= 2) {
        t.drunk += 3;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        t.drunk += 3;
      }
      text(' ');
      if (s.adpos4 >= 2) {
        t.drunk += 3;
      }
      text(' ');
      if (s.followers >= 1) {
        t.drunk -= 1;
      }
      text(' ');
      if (s.followers >= 2) {
        t.drunk -= 2;
      }
      text(' ');
      if (s.followers >= 3) {
        t.drunk -= 3;
      }
      text(' ');
      if (s.followers >= 4) {
        t.drunk -= 4;
      }
      text(' ');
      if (t.anselhere === true) {
        t.drunk -= 2;
      }
      text(' ');
      if (t.drunk >= 1) {
        s.drunk += t.drunk;
      }
      text(' ');
      if (t.call === 1) {
        html(' <strong>Lovisa:</strong>  ');
        if (t.ran === 1) {
          html("<em>I'm stuffed. Thanks. This must've cost a fortune!</em>");
        }
        text(' ');
        if (t.ran === 2) {
          text('Wow… ');
          if (t.lovwill >= 20) {
            text("I wish Mr. Robert could've seen this place. Thanks!");
          } else {
            text('Thank you, Master. This was wonderful!');
          }
        }
        text(' ');
        if (t.ran === 3) {
          text("Look at my plate! It's enough food for an entire family.");
        }
        text(' ');
      }
      text(' ');
      if (t.call === 11) {
        html(' <strong>Aria:</strong>  ');
        el('em', {}, () => {
          text(' ');
          if (s.quest_aria >= 99) {
            text(' ');
            if (t.ran === 1) {
              text(
                'Master, look, many people are staring at us. Your victory over The Swallow has already become a legend.',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text('Thanks for taking me here, ');
              show(s.npc.av11.callname, '$npc.av11.callname');
              text('. I once frowned upon The Palace but now I see it as the jewel of Ikaanos.');
            }
            text(' ');
            if (t.ran === 3) {
              text('I am honored to be here, my Lord. ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              if (s.descroll3 === 7) {
                text(
                  'Ehm, sorry if I sit here, in the background. That asshole over there, McFeister. He was a double-agent. A rapist double-agent. One day, my hands will strangle that fucking bastard.',
                );
              } else {
                text(
                  "We're sitting in the very essence of Ikaanos' inequality. All this food. That alone could remove famine on this planet.",
                );
              }
            }
            text(' ');
            if (t.ran === 2) {
              if (s.descroll3 === 7) {
                text(
                  'Look at that old guy over there. McFeister. He tricked us. Supplied my guys with guns… Then… Ratted us out. He took three of my female friends as his personal sex slaves after the trial. It was all hushed-up, though. His involvement as a double-agent.',
                );
              } else {
                text('This is too much, Mr. ');
                show(s.pcLastName, '$pcLastName');
                text('. Really!');
              }
            }
            text(' ');
            if (t.ran === 3) {
              text('Wow. I wish we had dinners like this out in our camps.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.call === 66 && t.genmerc !== undefined) {
        text(' ');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text('  ');
        el('em', {}, () => {
          text(' ');
          if (t.genmerc === 'Kansas') {
            text(' ');
            t.ran = random(1, 5);
            text(' ');
            if (s.kansassay === true && (s.quest_smr === 22 || s.quest_smr === 23)) {
              html(
                ' Great. Just what I needed. So, you found something on one of those raiders who attacked my sister? Let me see it (looks at "raider note"). …  <br>' +
                  '<br> The Snake? Who the hell is that? I guess "Eve" refers to Arizona.  <br><br>' +
                  " (Long pause) You know… There are many brooding powers who're looking to overthrow us Adlers. We've been in charge since what… the early 2400s? My father's too busy with his \"inner projects\" to do anything real about it. The security is so lax that even that pansy-faced Aria Bianchi managed to board a shuttle and start a gunfight on the USS Seneca. I mean, isn’t that just fucked-up? Good for her I was out on an expedition when that all happened. <br>" +
                  "<br> I'll do some research on my end about this. <br><br>" +
                  " Anyway, let's not brood over this tonight. Cheers! ",
              );
              delete s.kansassay;
              text(' ');
            } else {
              text(' ');
              if (t.ran === 1) {
                text('The Orient – my second home.');
              }
              text(' ');
              if (t.ran === 2) {
                text("You see those two waitresses over there? I've boned both of them. In the same bed. Together.");
              }
              text(' ');
              if (t.ran === 3) {
                text(
                  "My father was here during his last visit to the surface. Must've been the mid-80s or something. (Laughs) Left him pretty shaken.",
                );
              }
              text(' ');
              if (t.ran === 4) {
                text(
                  'I have to admit I like it here. The only really exciting place inside Emerald City. Except for The Arena, of course.',
                );
              }
              text(' ');
              if (t.ran === 5) {
                text('Nothing beats an Orient dinner when you need to recharge for your next adventure.');
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('Thanks! This looks great.');
            }
            text(' ');
            if (t.ran === 2) {
              text("This place is… very special. It's like being in a dream.");
            }
            text(' ');
            if (t.ran === 3) {
              text('A full dinner here is worth as much as all our gear. Well, almost, anyway.');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      s.action11 = false;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.action === 3) {
    text(' ');
    t.call = 999;
    text(' ');
    t.charm = true;
    text(' ');
    if (s.event === 0) {
      text(' ');
      if (s.action11 !== true) {
        text(
          ' You place yourself at a polished pre-severance bar disk over at the famous Emerald Snake - a 15-feet tall jade sculpture manufactured in the P.A.C. over 400 years ago. ',
        );
        s.action11 = true;
        html('<br><br>');
      }
      text(' What kind of drink do you wish to order? ');
      if (s.drunk >= 15) {
        html(
          '<br><br><strong>Bartender:</strong> <em>' + "I think you've had enough, Sir. Welcome back another day.</em>",
        );
        t.stopdrink = true;
      }
      text(' ');
    }
    text(' ');
    if (s.event2 === 0) {
      text(' ');
      if (s.event === 1) {
        text(
          ' You decide to order a Sundsvallic Ale – also called "squatter\'s piss" by most people living inside the walls. ',
        );
        if (t.ran <= 2) {
          s.drunk += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        text(
          " You decide to order a Red Fury. This is one of Ikaanos' most expensive ales, even if The Orient's pricing is 100% steeper than most other establishments in Emerald City. ",
        );
        s.drunk += 1;
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        text(
          ' You decide to order a glass of The House\'s Wine, which is far from the "simple" brands that usually make up the cheapest alternative on the wine list.  ',
        );
        s.drunk += 1;
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        text(
          ' You call for a glass of a very expensive wine – aged and honored for decades in the cellars of The Orient.  ',
        );
        s.drunk += 1;
        text(' ');
      }
      text(' ');
      if (s.event === 5) {
        text(
          ' You call for a glass of 30-year-old whiskey that has been carefully stored in oak-vats in the cellars of The Orient. ',
        );
        s.drunk += 1;
        text(' ');
        if (t.ran <= 2) {
          s.drunk += 1;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.event2 >= 1) {
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      text(' ');
      s.stampoints -= 1;
      html(
        ' After sipping your beverage for a couple of minutes, you decide to socialize with other people that are currently drinking at the bar. <br>' +
          '<br>',
      );
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.credit >= 50000) {
        s.chance += 10;
      }
      text(' ');
      if (s.credit >= 500000) {
        s.chance += 40;
      }
      text(' ');
      if (s.arenascore >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.credit <= 30000) {
        s.chance -= 10;
      }
      text(' ');
      if (s.drunk >= 2) {
        s.chance -= 10;
      }
      text(' ');
      if (s.drunk >= 4) {
        s.chance -= 20;
      }
      text(' ');
      if (s.drunk >= 6) {
        s.chance -= 20;
      }
      text(' ');
      if (s.drunk >= 8) {
        s.chance -= 90;
      }
      text(' ');
      if (s.drunk >= 10) {
        s.chance -= 90;
      }
      text(' ');
      if (s.event === 1) {
        html(
          " You're only able to talk to the bartender and a couple of his waitresses, however. You don’t know if it's your choice of cheap beverage or just a calm day at <em>" +
            'The Orient</em>. ',
        );
        s.chance -= 20;
        text(' ');
      }
      text(' ');
      if (s.event === 2) {
        text(' ');
        if (t.ran >= 1) {
          text(
            'You hook up with a pair of elderly gentlemen, who share your taste for expensive ales. The three of you spend roughly one hour talking about political subjects and other Ikaanian anecdotes.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.event === 3) {
        text(
          " You're able to fraternize with the bartender, one of the waitresses and an elderly gentleman who's a daily customer here. His name is Mr. Morrow and he has an unhealthy taste for whiskey. Despite this, he's able to tell you a rather interesting round of stories about his adventures during the 2450s. ",
        );
        if (t.ran === 1 && s.aca <= 79) {
          html('<br><br>Your <strong>Academic skill (+1)</strong> has increased! ');
          s.aca += 1;
        }
        text(' ');
        s.chance -= 10;
        text(' ');
      }
      text(' ');
      if (s.event === 4) {
        text(' ');
        if (t.ran === 1) {
          text(
            "You hook up with a pair of Academy Professors who're regulars at this fine establishment. The three of you exchange the normal set of polite questions and laughs before indulging in the political discussions that are almost mandatory at a place like this.",
          );
        }
        text(' ');
        if (t.ran >= 2) {
          text(
            'You fraternize with at least half a dozen other visitors, discussing politics, the state of the economy, ongoing conflicts and other subjects that are deemed as fitting at an establishment like this.',
          );
        }
        text(' ');
        s.chance += 15;
        text(' ');
      }
      text(' ');
      if (s.event === 5) {
        text(' ');
        if (t.ran === 1) {
          text(
            'The smoky taste of aged whiskey pulls you into a rather special crowd of visitors, all belonging to or associated with House Teresto. They are regulars here and don’t hesitate to brag about the technological advancements their house has done for the past century.  ',
          );
          if (s.tech <= 49) {
            html('<br><br>The discussions have improved your <strong>Science skill (+1)</strong>! ');
            s.tech += 1;
          }
          text(' ');
        }
        text(' ');
        if (t.ran >= 2) {
          text(
            'Expensive whiskey is always a good conversation object and it leads you into several discussions with other visitors, who talk about everything from Scottish anecdotes to the ',
          );
          if (s.faction.ikaanos.prosp >= 75) {
            text('booming economy in Ikaanos.');
          }
          text(' ');
          if (s.faction.ikaanos.prosp <= 24) {
            text('crumbling economy of Ikaanos.');
          }
          text(' ');
          if (s.faction.ikaanos.prosp >= 25 && s.faction.ikaanos.prosp <= 74) {
            text('economy of Ikaanos.');
          }
          text(' ');
        }
        text(' ');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " It's either your fame or charming personality – or a combination of both. In either case, you're able to make a lasting impression with The Orient's clientele, which has improved your reputation in the halls of The Palace. ",
        );
        t.credgain = 0;
        t.credgain += 1;
        if (s.chance >= 60) {
          t.credgain += 3;
        }
        if (s.chance >= 20) {
          t.credgain += 1;
        }
        s.palcred += t.credgain;
        el('div', { class: 'storybottom' }, () => {
          el('center', {}, () => {
            html('<strong>GAINED PALACE RATING</strong><br> +');
            show(t.credgain, '_credgain');
            text(' points ');
          });
          html('<br>');
        });
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            ' Unfortunately, you\'re not able to make any lasting impressions on The Orient\'s clientele right now. <div class="storybottom">' +
            ' <center> <strong>GAINED PALACE RATING</strong><br> +0 points </center> <br> </div>',
        );
      }
      text('  ');
    }
    text('  ');
  }
}
