// Migrated from Twine passage "DinnerTexts" (tags: nobr).
import { el, html, include, random, s, show, t, text, values } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'DinnerTexts', tags: ['nobr'] };

export default function p_DinnerTexts() {
  if (s.round === 1) {
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text(' ');
    if (s.pfocus === 1) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' ');
    }
    text(' ');
  }
  text(' ');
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
    addmins(30);
    text(' ');
    s.daycount += 5;
    text(' ');
  }
  text(' ');
  if (s.guests >= 2) {
    t.dineid = 1;
  }
  text(' ');
  if (s.guests >= 9) {
    t.dineid = 2;
  }
  text(' ');
  if (s.round === 1) {
    text(' ');
    if (s.guests >= 2 && s.guests <= 8) {
      text(' ');
      if (t.ran <= 2) {
        text(' You invite ');
        if (s.guests >= 2) {
          text('some friends');
        } else {
          text('one of your acquaintances');
        }
        text(' to a sophisticated dinner at your household. There are a couple of lit candles burning on ');
        if (s.mch.liveroom.level <= 0) {
          text('a deplorable excuse of a ');
        } else {
          text('an old');
        }
        text(
          " table cloth and you've decided to use the fanciest plates from your brother's old stash of utensils to make this occasion special. ",
        );
      }
      text(' ');
      if (t.ran >= 3) {
        text(' You decide to throw a ');
        if (s.pfocus === 1) {
          text('fancy');
        } else {
          text('casual');
        }
        html(
          ' dinner at your place and call on a select group of friends to join you. <br><br>' +
            " Someone's brought in ",
        );
        if (s.mch.liveroom.level <= 1) {
          text('an old vase and placed it at the center, with some newly picked flowers from your garden. ');
        } else {
          text(
            'a decorated vase and placed it at the center of the dinner table, with some newly purchased roses from the market.',
          );
        }
        text(' ');
        if (s.pfocus === 1) {
          text("There's also two lit candles that add to tonight's cozy atmosphere.");
        }
      }
      html('<br><br>');
      t.bigcrowd = true;
      include('PartySay');
      text(' ');
    } else if (s.guests >= 9) {
      text(' ');
      if (t.ran === 1) {
        text(
          "You fill up your living room with a large crowd of friends and associates whom you've invited to a grand dinner feast at the heart of your household.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'You declare a feast – inviting a large crowd of people to your living room where you intend to spend a couple of hours in good friendship. ',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "You decide to invite more or less your entire household to a grand feast that'll hopefully leave a lasting mark on your comrades.",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          "You prepare a great feast for your many friends and associates, whom you invite to your living room where you've prepared tonight's food.",
        );
      }
      text(' ');
      if (t.ran === 5) {
        text(
          'You declare to your household that a grand feast will be held in the great hall – your living room – and invite everyone available',
        );
        if (t.fcs >= 1) {
          text(', even if some will spend their time down on their knees,');
        }
        text(" to sit and enjoy tonight's entertainment and food.");
      }
      html('<br><br>');
      t.bigcrowd = true;
      include('PartySay');
      text(' ');
    } else {
      text(' ');
      if (t.ran === 1) {
        text('You decide to invite ');
        show(t.girlname, '_girlname');
        text(' to a single one on one dinner, hoping that some time together can help strengthen your relationship.');
      }
      text(' ');
      if (t.ran === 2) {
        text('You invite ');
        show(t.girlname, '_girlname');
        text(' to a ');
        if (s.pfocus === 1) {
          text('candle-lit');
        } else {
          text('casual');
        }
        text(' dinner for just the two of you, hoping that the private atmosphere can help building ');
        if (t.masterlove >= 89) {
          text('an even');
        } else {
          text('a');
        }
        text(' stronger relationship.');
      }
      text(' ');
      if (t.ran === 3) {
        text('You tell ');
        show(t.girlname, '_girlname');
        text(' to come join you in the living room ');
        if (t.sex === 0) {
          text('and eat a nice dinner');
        } else {
          text('for some good chow and bro time');
        }
        text(". You've prepared everything so ");
        show(t.girlname, '_girlname');
        text(' just needs to sit down and enjoy tonight\'s "festivities".');
      }
      text(' ');
      if (t.ran >= 4) {
        if (t.sex === 0) {
          text(
            'You invite one of your girls to a nice dinner for just the two of you. Everything has already been prepared in the living room, where you sit down at one of the tables.',
          );
        } else {
          text(
            "You decide to invite one of your brothers to a nice dinner in your living room, hoping that the two of you can catch up on each other's business and have a fun time together.",
          );
        }
      }
      t.onedinner = true;
      html('<br><br>');
      include('PartySay');
      html('<br><br><em><strong>Personal interaction option unlocked!</strong></em> ');
    }
    text('  ');
  }
  text(' ');
  if (s.round === 2) {
    html('<div class="tex5px"><br></div>');
    el('center', {}, () => {
      el('div', { class: 'menufood' }, () => {
        el('div', { class: 'tex19px' }, () => {
          el('center', {}, () => {
            html('<div class="tex6px"><br></div>');
            if (s.pfocus === 1) {
              html('<div class="written"><strong>MENU</strong></div>');
            }
            text(' ');
            if (s.pfocus === 2) {
              html('<div class="future"><strong>MENU</strong></div>');
            }
          });
        });
        html('<div class="tex6px"><br></div>');
        el('div', { class: 'padd30left' }, () => {
          if (s.pfocus === 1) {
            text('  ');
            if (s.action1 === true) {
              html(' <strong>-</strong>  ');
              if (t.ran2 === 1) {
                text('Roast Mutton');
              }
              text(' ');
              if (t.ran2 === 2) {
                text('Tokyo Ribs');
              }
              text(' ');
              if (t.ran2 === 3) {
                text('Black and White');
              }
              text(' ');
              if (t.ran2 >= 4) {
                text('Beef tenderloin');
              }
              text(' ');
              if (s.action12 === true) {
                text(' (side: grilled charuck)');
              }
              html('<br>');
            }
            text(' ');
            if (s.action2 === true) {
              html(' <strong>-</strong>  ');
              if (t.ran2 === 1) {
                text('Grilled Fawn fish');
              }
              text(' ');
              if (t.ran2 === 2) {
                text('Salmon á Dragoon');
              }
              text(' ');
              if (t.ran2 === 3) {
                text('Swordfish');
              }
              text(' ');
              if (t.ran2 >= 4) {
                text('Grilled dragon eel');
              }
              text(' ');
              if (s.action12 === true) {
                text(' (side: grilled charuck)');
              }
              html('<br>');
            }
            text(' ');
            if (s.action3 === true) {
              html('  <strong>-</strong>  ');
              if (t.ran4 === 1) {
                text("Smithcole's Red Ale");
              }
              text(' ');
              if (t.ran4 === 2) {
                text('Red Haven Ale');
              }
              text(' ');
              if (t.ran4 === 3) {
                text('Whitehaven IPA');
              }
              text(' ');
              if (t.ran4 >= 4) {
                text('Sundsvallic Ale');
              }
              html('<br>');
            } else {
              html(' <strong>-</strong> <em>No beer (skipped)</em><br>');
            }
            text(' ');
            if (s.action4 === true) {
              html('  <strong>-</strong>  ');
              if (t.ran6 === 1) {
                text('Côtes-de-Rouge, 13.5%, (Vintage 2487) ');
              }
              text(' ');
              if (t.ran6 === 2) {
                text('New Tokyo Zinfandel, 14% (Vintage 2488)');
              }
              text(' ');
              if (t.ran6 === 3) {
                text('Black Red, 13% (Vintage 2488)');
              }
              text(' ');
              if (t.ran6 >= 4) {
                text('New Eden Zinfandel, 14% (Vintage 2486)');
              }
              html('<br>');
            }
            text(' ');
            if (s.action5 === true) {
              html('  <strong>-</strong>  ');
              if (s.quest_catho8 >= 14 && s.wine >= 10) {
                text(' New Paris Red, 15% (Vintage 2488) ');
              } else {
                text(' ');
                if (t.ran6 === 1) {
                  text('Armand du Pôn, 15% (Vintage 2481)');
                }
                text(' ');
                if (t.ran6 === 2) {
                  text('Beneventi Merlot, 15% (Vintage 2478)');
                }
                text(' ');
                if (t.ran6 === 3) {
                  text('Dark Matter, 14.5% (Vintage 2485)');
                }
                text(' ');
                if (t.ran6 >= 4) {
                  text('Haven Merlot, 15% (Vintage 2469)');
                }
                text(' ');
              }
              html('<br>');
            }
            text(' ');
            if (s.action4 !== true && s.action5 !== true) {
              html(' <strong>-</strong> <em>No wine (skipped)</em><br>');
            }
            text(' ');
            if (s.action6 === true) {
              html('  <strong>-</strong> ');
              if (t.ran7 === 1) {
                text('Crème brûlée');
              }
              text(' ');
              if (t.ran7 === 2) {
                text('Tokyo Ice cream, with chocolate sauce');
              }
              text(' ');
              if (t.ran7 === 3) {
                text('Licorice bomb, with ice cream');
              }
              text(' ');
              if (t.ran7 >= 4) {
                text('Orange cluster, with vanilla sauce');
              }
              html('<br>');
            } else {
              html(' <strong>-</strong> <em>No dessert (skipped)</em> ');
            }
            text('  ');
          }
          text(' ');
          if (s.pfocus === 2) {
            text('  ');
            if (s.action1 === true) {
              html(' <strong>-</strong> ');
              if (t.ran2 === 1) {
                text('Ribs and mashed potatoes');
              }
              text(' ');
              if (t.ran2 === 2) {
                text('Beef and vegetable soup');
              }
              text(' ');
              if (t.ran2 === 3) {
                text('Grilled steak');
              }
              text(' ');
              if (t.ran2 >= 4) {
                text('Beef tenderloin');
              }
              text(' ');
              if (s.action12 === true) {
                text(' (side: grilled charuck)');
              }
              html('<br>');
            }
            text(' ');
            if (s.action2 === true) {
              html(' <strong>-</strong> ');
              if (t.ran2 === 1) {
                text('Grilled Fawn fish');
              }
              text(' ');
              if (t.ran2 === 2) {
                text('Boiled swordfish');
              }
              text(' ');
              if (t.ran2 === 3) {
                text('Takala shrimp');
              }
              text(' ');
              if (t.ran2 >= 4) {
                text('Boiled dragon eel');
              }
              text(' ');
              if (s.action12 === true) {
                text(' (side: grilled charuck)');
              }
              html('<br>');
            }
            text(' ');
            if (s.action3 === true) {
              html('  <strong>-</strong>  ');
              if (t.ran4 === 1) {
                text('Whitehaven Draught');
              }
              text(' ');
              if (t.ran4 === 2) {
                text('Red Haven Ale');
              }
              text(' ');
              if (t.ran4 === 3) {
                text('Whitehaven IPA');
              }
              text(' ');
              if (t.ran4 >= 4) {
                text('Thornball Ale');
              }
              html('<br>');
            } else {
              html(' <strong>-</strong> <em>No beer (skipped)</em><br>');
            }
            text(' ');
            if (s.action4 === true) {
              html('  <strong>-</strong>  ');
              if (t.ran6 === 1) {
                text('Red Monkey, 8%, (Vintage 2487) ');
              }
              text(' ');
              if (t.ran6 === 2) {
                text("Roo's house wine, 12% (Vintage 2488)");
              }
              text(' ');
              if (t.ran6 === 3) {
                text('Black Red Merlot, 10% (Vintage 2488)');
              }
              text(' ');
              if (t.ran6 >= 4) {
                text('New Eden Red, 10% (Vintage 2487)');
              }
              html('<br>');
            }
            text(' ');
            if (s.action5 === true) {
              html('  <strong>-</strong>  ');
              if (t.ran6 === 1) {
                text('Armand du Pôn, 15% (Vintage 2481)');
              }
              text(' ');
              if (t.ran6 === 2) {
                text('Beneventi Merlot, 15% (Vintage 2478)');
              }
              text(' ');
              if (t.ran6 === 3) {
                text('Dark Matter, 14.5% (Vintage 2485)');
              }
              text(' ');
              if (t.ran6 >= 4) {
                text('Haven Merlot, 15% (Vintage 2469)');
              }
              html('<br>');
            }
            text(' ');
            if (s.action4 !== true && s.action5 !== true) {
              html(' <strong>-</strong> <em>No wine (skipped)</em><br>');
            }
            text(' ');
            if (s.action6 === true) {
              html('  <strong>-</strong> ');
              if (t.ran7 === 1) {
                text('Ice cream, with brownies');
              }
              text(' ');
              if (t.ran7 === 2) {
                text('Cinnamon buns and cookies');
              }
              text(' ');
              if (t.ran7 === 3) {
                text('Licorice ice cream');
              }
              text(' ');
              if (t.ran7 >= 4) {
                text('Bowl of candy');
              }
              html('<br>');
            } else {
              html(' <strong>-</strong> <em>No dessert (skipped)</em><br>');
            }
            text('  ');
          }
        });
      });
    });
    html('<br>');
    if (t.serve === 1) {
      text('Your assigned servant enters the living room and starts serving your much-awaited dinner.');
    } else if (t.serve >= 2) {
      text("Tonight's assigned maids enter the living room and start serving the dinner.");
    } else {
      text(
        "You have to bring in the dinner from the kitchen yourself as you haven't assigned any maids for tonight's occasion. ",
      );
      if (t.guests >= 7) {
        html(
          "The task of acting like a butler is rather strenuous due to the number of guests you're serving <strong>" +
            '(Stamina points: -5)</strong>.',
        );
        s.stampoints -= 5;
      }
    }
    text('  ');
    if (s.action12 === true) {
      html('<br><br>');
      if (s.guests >= 2) {
        text('Several guests seem particularly');
      } else {
        text(' Your guest is genuinely');
      }
      html(" impressed by the grilled charuck tail served at tonight's dinner. <br><br>");
      for (t.gue of values(s.npc)) {
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traitjaded <= 50 && t.gue.respect <= 19 && t.gue.battles <= 49) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Respect (+1)</strong> toward you has increased!<br>');
          t.gue.respect += 1;
          t.gue.hunger += 5;
        }
        text(' ');
      }
      text(' ');
      s.tailmeat -= 1;
      text(' ');
      if (s.guests >= 4) {
        s.tailmeat -= 1;
      }
      text(' ');
      if (s.guests >= 10) {
        s.tailmeat -= 1;
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.round === 3) {
    text(' ');
    if (s.guests >= 2 && s.guests <= 5) {
      text(' You and your small group of guests dine and ');
      if (s.action4 || s.action5 === true) {
        text('wine');
      } else {
        text('drink');
      }
      text(' cheerfully together, enjoying ');
      if (s.action1 === true) {
        text("tonight's meat dish");
      } else {
        text('the light but saturating fish dish of tonight');
      }
      text(' with great pleasure. ');
    } else if (s.guests >= 6) {
      text(' You and your large group of guests devour an entire crate of food and ');
      if (s.action4 || s.action5 === true) {
        text('leave almost a dozen empty wine bottles');
      } else {
        text('leave many empty pitchers');
      }
      text(" on the table, fully enjoying each other's company. ");
    } else {
      text(' ');
      if (t.masterlove >= 50 && t.scarefactor <= 1) {
        text(" There's a cheerful atmosphere around the table as you and ");
        show(t.girlname, '_girlname');
        text(' consume ');
        if (s.action1 === true) {
          text('the filling meal');
        } else {
          text('the pescatarian meal');
        }
        text(', talking and laughing casually together. ');
        if (t.np.masterlove >= 75 && t.np.sex === 0) {
          html("<br><br>There's no question that ");
          if (t.title === 10) {
            text('your wife');
          } else {
            show(t.girlname, '_girlname');
          }
          text(' is fond of you – backed up by her suggestive body language.');
        }
        text(' ');
      } else {
        text(' You and ');
        show(t.girlname, '_girlname');
        text(' consume the ');
        if (s.action1 === true) {
          text('filling meal');
        } else {
          text('the pescatarian meal');
        }
        text(', ');
        if (s.action5 === true || s.action4 === true) {
          text('also sharing a large bottle of fine wine together');
        } else {
          text('washing it down with a cold beverage.');
        }
        html("<br><br> There's a small hint of tension between the two of you, however. Either from ");
        show(t.girlname, '_girlname');
        text(' being upset or the fact that you\'re still only on an "acquaintance" level.  ');
        if (t.willpower <= 14) {
          html(
            '<br><br>' +
              ' Her natural state of compliance serves you many polite smiles and chuckles, however, even if some don’t seem fully genuine.  ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    if (s.timparty === 1) {
      html('<br><br><strong>Mr. Walton:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Good food, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. A bit overcooked but still. Fills my belly.');
        }
        text(' ');
        if (t.ran === 2) {
          text("I'll have another round. Got some business at the shop to attend to though so I can't stay for long.");
        }
        text(' ');
        if (t.ran === 3) {
          text('Hmm… I think your chefs forgot the salt, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('. Still okay, though.');
        }
        text(' ');
        if (t.ran === 4) {
          text("What's this? Oh. Potatoes. I usually eat rice. That's why I'm not fat, like Abbot");
          if (s.rooparty === 1) {
            text(' (gleams sarcastically at his neighbor)');
          }
          text('.');
        }
        text(' ');
        if (t.ran === 5) {
          text("This was okay, I guess. We're not at the Golden Dragon, but still.");
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.rooparty === 1) {
      html('<br><br><strong>Mr. Roo:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.timparty === 1) {
          text(' ');
          if (t.ran === 1) {
            text('Well it was all fine and dandy for me.');
          }
          text(' ');
          if (t.ran === 2) {
            text("Don't worry, Mr. ");
            show(s.pcLastName, '$pcLastName');
            text(". I'm here for an all-nighter. ");
            if (t.adorahere === true) {
              text('(Looks at Adora) So, what was your name again, sugar?');
            }
          }
          text(' ');
          if (t.ran === 3) {
            text("Salt is a spice from the Moon Heavens. I was raised on salt! Can't live without it.");
          }
          text(' ');
          if (t.ran === 4) {
            text(' Fuck you too, Walton (smile).');
          }
          text(' ');
          if (t.ran === 5) {
            text('Golden Dragon is overrated. Thanks, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text('I am so happy for the invitation. It gets a little lonely down at the store sometimes.  ');
          }
          text(' ');
          if (t.ran === 2) {
            text('This was delicious, good neighbor. Thanks a bunch.');
          }
          text(' ');
          if (t.ran === 3) {
            text("Hey, thanks, neighbor. Here's a token of my appreciation. ");
            t.stim = true;
          }
          text(' ');
          if (t.ran === 4) {
            text(
              ' You made this place really nice, neighbor. It was in a ghastly condition during the reign of your brother. No offence!',
            );
          }
          text(' ');
          if (t.ran === 5) {
            text("Thank you for inviting this old hound. I'll never say no to a great feast like this.");
          }
          html(' <em> </em>');
        }
        text(' ');
      });
    }
    text(' ');
    if (t.stim === true) {
      html('<br><br><strong>x1 Tendstim added to Inventory.</strong>');
      s.ownstimb += 1;
      text(' ');
    }
    html('<br><br>');
    for (t.gue of values(s.npc)) {
      text(' ');
      if (t.lux >= 3 && t.lux <= 7) {
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traitjaded <= 50) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong> toward you have increased!<br>');
          t.gue.happiness += 2;
          t.gue.masterlove += 1;
          t.gue.hunger += 20;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traitjaded >= 51) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Affection (+1)</strong> toward you has increased!<br>');
          t.gue.masterlove += 1;
          t.gue.hunger += 20;
        }
        text(' ');
      }
      text(' ');
      if (t.lux >= 8 && t.lux <= 9) {
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traitjaded <= 50) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Happiness (+3)</strong> and <strong>Affection (+1)</strong> toward you have increased!<br>');
          t.gue.happiness += 2;
          t.gue.masterlove += 1;
          t.gue.hunger += 30;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traitjaded >= 51) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Affection (+1)</strong> toward you has increased!<br>');
          t.gue.masterlove += 1;
          t.gue.hunger += 30;
        }
        text(' ');
      }
      text(' ');
      if (t.lux >= 10) {
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traitjaded <= 50) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Happiness (+3)</strong> and <strong>Affection (+2)</strong> toward you have increased!<br>');
          t.gue.happiness += 2;
          t.gue.masterlove += 2;
          t.gue.hunger += 50;
        }
        text(' ');
        if (t.gue.atparty === 1 && t.gue.traitjaded >= 51) {
          show(t.gue.girlnames, '_gue.girlnames');
          html(' <strong>Affection (+2)</strong> toward you has increased!<br>');
          t.gue.masterlove += 2;
          t.gue.hunger += 50;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.guests <= 9 && t.lux >= 5) {
      if (s.hwalton_disp === undefined) {
        s.hwalton_disp = 0;
        s.hroo_disp = 0;
      }
      html('<br>');
      if (s.timparty === 1) {
        html('Your <strong>Standing (+1)</strong> with House Walton has increased!');
        s.hwalton_disp += 1;
        html('<br>');
      }
      text(' ');
      if (s.rooparty === 1) {
        html('Your <strong>Standing (+1)</strong> with Abbot Roo has increased!');
        s.hroo_disp += 1;
        html('<br>');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.round === 4) {
    text('  ');
    if (s.sayevent === 5) {
      text(' You lean over to your dinner ');
      if (t.sex === 0) {
        text('companion');
      } else {
        text('buddy');
      }
      html(' and ask: <br><div class="tex8px"><br></div>');
      el('em', {}, () => {
        text(' ');
        if (t.ran3 === 1) {
          text("So, tell me something exciting about your past. A small anecdote. I'm thrilled about you! ");
          if (t.daysa <= 3 && t.sex === 0) {
            text("You're all new to me. An unopened book. ");
          }
        }
        text(' ');
        if (t.ran3 === 2) {
          text('What is the worst thing you know? What scares you the most? ');
          if (t.days <= 3) {
            text('We need to get to know each other better.');
          }
        }
        text(' ');
        if (t.ran3 === 3) {
          if (t.days <= 4) {
            text('Okay. Phase one. Get to know each other.');
          }
          text(
            ' So… What are your interests? … What are you most excited about? I find you a very interesting person. ',
          );
          if (t.days <= 4) {
            text("Even if it's too early to call us real friends.");
          }
        }
        text(' ');
      });
      html('<br><br>');
      if (t.masterlove <= 29 || t.scarefactor >= 2) {
        text(' ');
        if (t.sex === 0) {
          text('The girl');
        } else {
          text('Your friend');
        }
        html(' responds after a moment of silence: <br><br>');
        el('em', {}, () => {
          text(' ');
          if (t.willpower >= 10) {
            text(' ');
            if (t.ran3 === 1) {
              text(' ');
              if (t.ran2 === 1) {
                text('Ehm… I rather not. Not right now. I just wanna eat this, okay? ');
                if (t.scarefactor >= 3) {
                  text("How do you believe I want to talk with you after what you've done?");
                }
                text(' ');
              }
              text(' ');
              if (t.ran2 === 2) {
                text("Ehm… There's not much to tell really. Nothing you'd find interesting. ");
                if (t.scarefactor >= 3) {
                  text('(Whisper) Asshole…');
                }
                text(' ');
              }
              text(' ');
              if (t.ran2 === 3) {
                if (t.will >= 30 && t.malove <= 9) {
                  text('Sorry, I don’t want to speak with you, asshole.');
                } else {
                  text(
                    "There's nothing interesting to tell. Sorry to disappoint you. And please, don’t be thrilled about me.",
                  );
                }
              }
              text(' ');
              if (t.ran2 >= 4) {
                text("Why do you ask? There's nothing to be thrilled about. Sorry to disappoint you.");
              }
              text(' ');
            }
            text(' ');
            if (t.ran3 === 2) {
              text('I don’t know. A lizard maybe. Or a deadly bug perhaps? I don’t know how to answer that question.');
            }
            text(' ');
            if (t.ran3 === 3) {
              text(
                "Just the basics. I think I've told you already first time we talked. I don’t feel like going into any details right now, though. I'm feeling a bit dizzy.",
              );
            }
            text(' ');
          }
          text('  ');
        });
        text(' ');
      }
      text('  ');
      if (t.masterlove >= 30 && t.scarefactor <= 1) {
        text(' ');
        if (t.willpower >= 1 || t.sex === 1) {
          text(' ');
          t.partysay = true;
          text(' ');
          if (t.sex === 0) {
            text('Her');
          } else {
            text('His');
          }
          html(
            ' Affection toward you is high enough to provide an honest and detailed answer: <br>' +
              '<div class="tex8px"><br></div>',
          );
          include('SlaveSay');
          text(' ');
        } else {
          text(' ');
          show(t.girlname, '_girlname');
          html(' looks at you submissively and responds: <br><div class="tex8px"><br></div>');
          el('em', {}, () => {
            text(' ');
            t.ran = random(1, 5);
            text(' ');
            if (t.ran3 === 1) {
              text(" Oh. There's nothing interesting about me. I'm just a simple servant, My Lord. ");
            }
            text(' ');
            if (t.ran3 === 2) {
              text(' Worst thing? To… To not be able to serve you, My Lord. ');
            }
            text(' ');
            if (t.ran3 === 3) {
              text(' ');
              if (t.ran === 1) {
                text("Ehm… Serving you of course. What else? That's all that matters.");
              }
              text(' ');
              if (t.ran === 2) {
                text('Serving you. ');
                if (t.blocksex !== true && t.sex === 0) {
                  text('Sexually.');
                }
                text(' Domestically. You are my… everything.');
              }
              text(' ');
              if (t.ran === 3) {
                text('Well, Mr. ');
                show(s.pcLastName, '$pcLastName');
                text(". It's… It's you, of course. And to please you in every possible way.");
              }
              text(' ');
              if (t.ran === 4) {
                text('My… My interests are… serving you. ');
                if (t.blocksex !== true) {
                  text('Offering my body, sexually, and with domestic work.');
                }
                text(" That's all that matters really.");
              }
              text(' ');
              if (t.ran === 5) {
                text(
                  'To serve you and this household in every possible way. I have very little interests besides that.',
                );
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
      s.sayevent = 99;
      text(' ');
    }
    text('   ');
    if (s.partsoc === 1) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' You spend some time socializing with  ');
      if (s.guests >= 2) {
        text(" your guests, hoping they'll appreciate you more as a person. ");
      } else {
        text(' ');
        show(t.girlname, '_girlname');
        text(", hoping it'll strengthen the bond between the two of you. ");
      }
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran6 <= 2) {
          text("… and that's the story of my life.  ");
          if (s.back_sold >= 3) {
            text(' A whole lot of killing and shooting. ');
          } else if (s.back_hunt >= 3) {
            text(" I've spent more time in the forest than in Ikaanos. ");
          } else if (s.back_doc >= 3) {
            text(' Helping people prolong their meeting with the Gods (smile). ');
          } else if (s.back_aca >= 3) {
            text(
              " Books, books and more books. But I absolutely love them! And I love writing them. You've probably heard about ",
            );
            show(s.bookname, '$bookname');
            text("? That's my personal magnum opus.   ");
          } else if (s.back_slave >= 3) {
            text(' ');
            if (t.girlid === 212) {
              text(' ');
              if (t.ran3 === 1) {
                text(
                  'Tell you what. I am so happy we moved here, Adora. That deplorable basement I rented from Mr. Tillingast. No place to call home.',
                );
              }
              text(' ');
              if (t.ran3 === 2) {
                text(
                  'But of course, you know everything already. Our story began in that basement underneath The Tillingast house. Quite an upgrade, right?',
                );
              }
              text(' ');
              if (t.ran3 === 3) {
                text(
                  'I know we were together a year before moving here but I really want you to learn about the person I was before.',
                );
              }
              text(' ');
            } else {
              text(
                ' "Helping" slaves get the right attitude. I mean… I want them to be successful in whatever tragic endeavor fate has decided for them. ',
              );
            }
            text(' ');
          } else if (s.back_bus >= 3) {
            text(
              " Money, money and more money. It's the worst kind of drug. They should prohibit gold! Haha. Just kidding. I'd kill myself. ",
            );
          } else {
            text(
              " I've been around in all crevasses of Ikaanos – a sort of jack-of-all-trades. I love that lifestyle.  ",
            );
          }
          text(' ');
        }
        text('  ');
        if (t.ran6 === 3) {
          text("So that's what you get if you decide to live in Redhaven. Man… (laughter)");
        }
        text('  ');
        if (t.ran6 === 4) {
          text(
            "…and that's really all I know about my parents. I've had them around during my entire childhood but they're still a mystery to me.",
          );
        }
        text('  ');
      });
      html('<br><br>');
      t.charm = true;
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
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
        html(
          '<br><br>' +
            ' Your great manners and polite attitude add a shimmer of pleasantness around the dinner table. <br>' +
            '<br>',
        );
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
            " You're either too awkward, too tired or cursed with an impossible audience. In either way, you're unsuccessful in your attempts to increase tonight's pleasantness.  ",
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
            text('guests');
          } else {
            text('guest');
          }
          text(' from underneath the table. ');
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
          text(' from underneath the table. ');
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
              ' plunges herself willingly in between the legs of your companions, serving them with an aroused devotion that quickly leaves her face drenched in bodily fluids. ',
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
              html("<br><br> Unfortunately, none of your guests are interested in using tonight's floor crawler. ");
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
                "<br><br> Unfortunately, none of your female guests are interested in using tonight's floor crawler. ",
              );
              s.badnight = true;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(
            ' You watch as your assigned floor crawlers serve all the guests around the table, which are only female except for yourself.  ',
          );
          if (t.pussies <= 0) {
            html(
              '<br><br>' +
                ' Unfortunately, none of your female guests are interested in letting your floor crawlers serve them orally. ',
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
    text(' ');
  }
}
