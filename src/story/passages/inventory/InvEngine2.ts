// Migrated from Twine passage "InvEngine2" (tags: nobr).
import { el, goto, html, link, print, s, setup, show, t, text, timed } from '../../api';

export const meta = { name: 'InvEngine2', tags: ['nobr'] };

export default function p_InvEngine2() {
  el('div', { class: 'headsign' }, () => {
    if (s.event === 1) {
      show(t.call1, '_call1');
    }
    text(' ');
    if (s.event === 2) {
      show(t.call2, '_call2');
    }
    text(' ');
    if (s.event === 3) {
      show(t.call3, '_call3');
    }
    text(' ');
    if (s.event === 4) {
      show(t.call4, '_call4');
    }
    text(' ');
    if (s.event === 5) {
      show(t.call5, '_call5');
    }
  });
  el('div', { class: 'padd70left padd70right center' }, () => {
    html('<br><br>');
    if (s.event === 1) {
      text(' ');
      el('strong', {}, () => {
        if (t.inv.main === 0) {
          text('SIMPLE');
          t.nextl = 'ADEQUATE';
        }
        if (t.inv.main === 1) {
          text('ADEQUATE');
          t.nextl = 'GOOD';
        }
        if (t.inv.main === 2) {
          text('GOOD');
          t.nextl = 'AFFLUENT';
        }
        if (t.inv.main === 3) {
          text('AFFLUENT');
        }
      });
      html('<br>');
      if (s.actinv === 1) {
        text(' ');
        if (t.inv.main === 0) {
          text('Simple, lice-infected bunk beds, wooden cutlery and a meager set of decorations.  ');
          t.next = 3500;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 1) {
          text('Clean beds, decent kitchen wares and a newly installed electric stove. ');
          t.next = 6000;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 2) {
          text(
            'Decorated sleeping chambers, a large set of toys, newly purchased rugs and a healthy amount of decorations.  ',
          );
          t.next = 10000;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 3) {
          text(
            'Lavish decorations, large single beds for all children, an impressive master bedroom for the proprietress and enough kitchen wares to skip three days of dishes. ',
          );
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 2) {
        text(' ');
        if (t.inv.main === 0) {
          text(
            "Toshi doesn't complain but his house is in serious need of repairs. Leaky roofs, dungah moss and collapsed floor-boards. ",
          );
          t.next = 3500;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 1) {
          text("A simple but decent home with all nesessities a man of Toshi's nature requires. ");
          t.next = 10000;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 2) {
          text('A richly decorated home that makes Toshi feel like a true nobleman of Raikan. ');
          t.next = 45000;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 3) {
          text("Toshi has one of Raikan's most prominent homes. ");
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 3) {
        text('  ');
        if (t.inv.main === 0) {
          text(
            ' A bunch of simple sod houses. Roofs are covered with reed from the nearby lake and only a select few have wooden floors. ',
          );
          t.next = 7500;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 1) {
          text(
            "Most villagers now have wooden floors, a good stove and roofs that won't collapse during the monsoon season. ",
          );
          t.next = 25000;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 2) {
          text('Most houses have been completely renovated with tilings, wooden floors and proper glass windows.  ');
          t.next = 85000;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 3) {
          text(
            'The Burakumin village of Raikan looks like just any other block in this district with clean streets, gardens, stoves and functioning sewers. ',
          );
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 4) {
        text(' ');
        if (t.inv.main === 0) {
          text('Mold, old-lady wallpaper, a century-old carpet and draggy windows.   ');
          t.next = 500;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 1) {
          text('Fancy wallpaper, a warm rug and a tapestry to cover the windows during cold nights. ');
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 2) {
          text('Fancy wallpaper, a warm rug and newly installed insulated windows. ');
          t.next = 2500;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 3) {
          text('Fancy wallpaper, a decorated Hakusan rug, insulated windows and expensive tapestries. ');
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 5) {
        text(' ');
        if (t.inv.main === 0) {
          text('A dilapidated work area that shares the same bacterial affluence as the street outside.  ');
          t.next = 4500;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 1) {
          text('A robust but clean working area with benches, a comfortable bed and basic medical equipment. ');
          t.next = 9500;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 2) {
          text('A professional patient room with enough equipment to perform basic operations. ');
          t.next = 15000;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 3) {
          text('A fully decked patient room equipped with machines and equipment to perform advanced operations. ');
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 6) {
        text(' ');
        if (t.inv.main === 0) {
          text(
            'Rather cozy but still thoroughly simple, earning no good impressions from anyone with the slightest form of cultural decency.  ',
          );
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 1) {
          text(
            'Rather cozy but still thoroughly simple, except the newly renovated floors that adds a layer of freshness. ',
          );
          t.next = 2500;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 2) {
          text(
            'This location has recently gone through a full renovation with new windows, new furniture and installed electricity. ',
          );
          t.next = 5000;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 3) {
          text('This location bathes in luxury with fancy decorations, humidity units and atmospheric lightning. ');
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 99) {
        text(' MALL! ');
        if (t.inv.main === 0) {
          text('xx ');
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 1) {
          text('xx ');
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 2) {
          text('xx ');
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.main === 3) {
          text('xx ');
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.event === 2) {
      text(' ');
      if (s.actinv !== 4 && s.actinv !== 5 && s.actinv !== 6) {
        text(' ');
        el('strong', {}, () => {
          if (t.inv.sec === 0) {
            text('OVERGROWN');
            t.nextl = 'CLEARED';
          }
          if (t.inv.sec === 1) {
            text('CLEARED');
            t.nextl = 'LUSH';
          }
          if (t.inv.sec === 2) {
            text('LUSH');
            t.nextl = 'FRUCTUOUS';
          }
          if (t.inv.sec === 3) {
            text('FRUCTUOUS');
          }
        });
        html('<br>');
      }
      text(' ');
      if (s.actinv === 4) {
        text(' ');
        el('strong', {}, () => {
          if (t.inv.sec === 0) {
            text('WORN');
            t.nextl = 'ADEQUATE';
          }
          if (t.inv.sec === 1) {
            text('ADEQUATE');
            t.nextl = 'WEALTHY';
          }
          if (t.inv.sec === 2) {
            text('WEALTHY');
            t.nextl = 'IMPERIAL';
          }
          if (t.inv.sec === 3) {
            text('IMPERIAL');
          }
        });
        html('<br>');
      }
      text(' ');
      if (s.actinv === 5) {
        text(' ');
        el('strong', {}, () => {
          if (t.inv.sec === 0) {
            text('NONE');
            t.nextl = 'NURSE';
          }
          if (t.inv.sec === 1) {
            text('NURSE');
            t.nextl = 'SMALL TEAM';
          }
          if (t.inv.sec === 2) {
            text('SMALL TEAM');
            t.nextl = 'DOCTORS';
          }
          if (t.inv.sec === 3) {
            text('DOCTORS');
          }
        });
        html('<br>');
      }
      text(' ');
      if (s.actinv === 6) {
        text(' ');
        el('strong', {}, () => {
          if (t.inv.sec === 0) {
            text('NONE');
            t.nextl = 'SISTER';
          }
          if (t.inv.sec === 1) {
            text('SISTER');
            t.nextl = 'HALF A DOZEN';
          }
          if (t.inv.sec === 2) {
            text('HALF A DOZEN');
            t.nextl = 'FULL TEAM';
          }
          if (t.inv.sec === 3) {
            text('FULL TEAM');
          }
        });
        html('<br>');
      }
      text(' ');
      if (s.actinv === 1) {
        text(' ');
        if (t.inv.sec === 0) {
          text("This garden's only products are mushrooms and good hiding places. ");
          t.next = 200;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 1) {
          text("A well-kept garden producing a small amount of fruits. It doesn't stand out in any way, however.  ");
          t.next = 600;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 2) {
          text('A nice garden with newly planted fruit trees, fast-growing berries and a potato plot. ');
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 3) {
          text(
            'An affluent garden where the children can grow all sorts of vegetables. This includes rare GMO plants that produce up to twelve yields per year.  ',
          );
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 2) {
        text(' ');
        if (t.inv.sec === 0) {
          text(
            'A lush haven full of interesting plants with the Ikoria standing as a glowing centerpiece. Lacking in professional tools. Can be greatly expanded. ',
          );
          t.next = 15000;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 1) {
          text('A thriving heaven with a lushness only a Master Gardener of Raikan can summon. ');
          t.next = 50000;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 2) {
          text(
            "Toshi's garden is like a dream with ever-flowering plants, thriving koi ponds and hundreds of exotic flowers. ",
          );
          t.next = 150000;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 3) {
          text("Toshi's garden is like a tryptamine dream, full of exotic experiences and outerwordly impressions. ");
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 3) {
        text(' ');
        if (t.inv.sec === 0) {
          text('The west field looks like a barren wasteland with just a few fertile plots here and there. ');
          t.next = 5000;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 1) {
          text(
            "A relatively fertile rotating plot of farmland that gives sufficient revenue to feed one third of Raikan's Burakumin village. ",
          );
          t.next = 25000;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 2) {
          text(
            'A fertile plot of farmland with simple irrigation systems. It provides sufficient crop output to feed most of the Burakumin village. ',
          );
          t.next = 55000;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 3) {
          text(
            'A very fertile plot of farmland with advanced irrigation systems and a three-field system that maximizes crop output. ',
          );
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 4) {
        text(' ');
        if (t.inv.sec === 0) {
          text('A pre-severance bed frame, two wooden chairs and a century-old table. ');
          t.next = 500;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 1) {
          text('A nice bed, two wooden chairs and a century-old table. ');
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 2) {
          text('A nice bed, two armchairs and a comfortable sofa. ');
          t.next = 5000;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 3) {
          text('An imperial bed, a nice sofa group, decorated cushions and a large wardrobe. ');
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 5) {
        text('  ');
        if (t.inv.sec === 0) {
          text('Caitlin works alone. ');
          t.next = 700;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 1) {
          text('A nurse with decent medical skills is currently helping Caitlin. ');
          t.next = 2500;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 2) {
          text(
            'A small team of nurses are currently assisting Caitlin. Your former slave feels she can leave her clinic and return to your household if you ever would require her assistance. ',
          );
          t.next = 35000;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 3) {
          text(
            'A doctor of almost the same caliber as Caitlin is currently employed at this facility, which greatly boosts its revenue. ',
          );
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 6) {
        text(' ');
        if (t.inv.sec === 0) {
          text('Kira works alone. ');
          t.next = 500;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 1) {
          text(
            "Kira's sister, Susanne, has quit her job as a daily factory grunt and is now helping out at the store. ",
          );
          t.next = 2500;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 2) {
          text("Kira's sister, Susanne, has persuaded her entire family to come and work at the store. ");
          t.next = 5000;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 3) {
          text('The family business has hired a janitor and two guards to help out at the store. ');
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 99) {
        text(' MALL! ');
        if (t.inv.sec === 0) {
          text('xx ');
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 1) {
          text('xx ');
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 2) {
          text('xx ');
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.sec === 3) {
          text('xx ');
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.event === 3) {
      text(' ');
      if (s.actinv !== 3 && s.actinv !== 4 && s.actinv !== 6) {
        text(' ');
        el('strong', {}, () => {
          if (t.inv.three === 0) {
            text('VERY SIMPLE');
            t.nextl = 'BASIC';
          }
          if (t.inv.three === 1) {
            text('BASIC');
            t.nextl = 'ADVANCED';
          }
          if (t.inv.three === 2) {
            text('ADVANCED');
            if (s.actinv === 2) {
              t.nextl = 'SEKAI NIWA';
            } else {
              t.nextl = 'ADVANCED (II)';
            }
          }
          if (t.inv.three === 3) {
            if (s.actinv === 2) {
              text('SEKAI NIWA');
            } else {
              text('ADVANCED (II)');
            }
          }
        });
        html('<br>');
      }
      text(' ');
      if (s.actinv === 3) {
        text(' ');
        el('strong', {}, () => {
          if (t.inv.three === 0) {
            text('DESOLATED');
            t.nextl = 'SIMPLE';
          }
          if (t.inv.three === 1) {
            text('SIMPLE');
            t.nextl = 'GOOD';
          }
          if (t.inv.three === 2) {
            text('GOOD');
            t.nextl = 'ADVANCED';
          }
          if (t.inv.three === 3) {
            text('ADVANCED');
          }
        });
        html('<br>');
      }
      text(' ');
      if (s.actinv === 4 || s.actinv === 6) {
        text(' ');
        el('strong', {}, () => {
          if (t.inv.three === 0) {
            text('NOTHING');
            t.nextl = 'SIMPLE';
          }
          if (t.inv.three === 1) {
            text('SIMPLE');
            t.nextl = 'GOOD';
          }
          if (t.inv.three === 2) {
            text('GOOD');
            t.nextl = 'ADVANCED';
          }
          if (t.inv.three === 3) {
            text('ADVANCED');
          }
        });
        html('<br>');
      }
      text(' ');
      if (s.actinv === 1) {
        text(' ');
        if (t.inv.three === 0) {
          text('A couple of worn tables for making bead armbands and simple chim baskets. ');
          t.next = 2500;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 1) {
          text(
            'A basic but well-functioning factory with tools and enough room to keep up a consistent line of production. ',
          );
          t.next = 5000;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 2) {
          text(
            'An electrified factory with simple machinery, a large supply of materials and sitting places for a dozen workers. ',
          );
          t.next = 12500;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 3) {
          text(
            'An advanced factory equipped with pre-severance machinery, a great supply of materials and enough room for two dozen workers. ',
          );
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 2) {
        text(' ');
        if (t.inv.three === 0) {
          text("There's nothing wrong with Toshi's herb house. It's just very inclined towards tea. ");
          t.next = 15000;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 1) {
          text(
            "A Master Gardener's dream. This herb house offers over 50 medicinal herbs that Toshi's able to sell all over the Raikan-Swedetown area. ",
          );
          t.next = 150000;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 2) {
          text(
            "One of Raana's most well-kept herb houses. You're able to harvest up to eight units of Imperial flowers each week from this location. ",
          );
          t.next = 1000000;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 3) {
          if (s.faction.ikaanos.control <= 29) {
            text("If it wasn't for Ikaanos' widespread anarchy, scientists from Emerald City would make");
          } else {
            text('Scientists from Emerald City make ');
          }
          text(
            "weekly field trips to study Toshi's garden. You're able to harvest up to five units of Raikan Gale per week from this location.  ",
          );
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 3) {
        text('  ');
        if (t.inv.three === 0) {
          html(
            "A massive 100-acre-plot of land that's currently uncultivated. Clearing this area from debris and scavenger waste would require a <em>" +
              'very</em> large work effort. ',
          );
          t.next = 3500;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 1) {
          text(
            'A cleared plot of farmland that can give a sufficient crop output to feed at least 1/3 of the Burakumin village. ',
          );
          t.next = 25000;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 2) {
          text(
            'A fertile plot of farmland than gives a sufficient crop output to feed the entire Burakumin village and give a noticeable revenue to investors. ',
          );
          t.next = 75000;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 3) {
          text('A very fertile plot of farmland with working irrigiation and a three-field crop rotation system. ');
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 4) {
        text(' ');
        if (t.inv.three === 0) {
          text("There's nothing for Michelle to do while in her room. ");
          t.next = 150;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 1) {
          text(
            "You've provided Michelle with some magazines, a board game, a deck of cards and a dozen interesting books. ",
          );
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 2) {
          text('Michelle has a drawing board, professional pencils, richly illustrated books and a makeup mirror.  ');
          t.next = 6500;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 3) {
          text(
            "In addition to everything a girl can dream about in terms of books, magazines and board games, Michelle also enjoys the pleasure of digital games thanks to a simple ENSYS unit that you've managed to acquire from a contact. ",
          );
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 5) {
        text(' ');
        if (t.inv.three === 0) {
          text('Traditional ointments and herbs. ');
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 1) {
          text('Advanced ointments and modern, although very basic, equipment. ');
          t.next = 10000;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 2) {
          text("Nanite growing tub, stimpacks and doctor's kits. ");
          t.next = 150000;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 3) {
          text(
            'Advanced nanite-induced salves, ointments and physciatric medicines. Caitlin can cure almost any disease. ',
          );
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 6) {
        text(' ');
        if (t.inv.three === 0) {
          text('Nothing special. ');
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 1) {
          text("Kira's General Store has a pretty good supply of basic food and crafting materials. ");
          t.next = 7000;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 2) {
          text(
            "Kira's General Store has a huge supply of everything that lower Procoms would need for the next three months. ",
          );
          t.next = 15000;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 3) {
          text("Kira's General Store can offer advanced crafting materials and other exotic goods. ");
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.actinv === 99) {
        text(' MALL! ');
        if (t.inv.three === 0) {
          text('xx ');
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 1) {
          text('xx ');
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 2) {
          text('xx ');
          t.next = 1500;
          text(' ');
        }
        text(' ');
        if (t.inv.three === 3) {
          text('xx ');
          t.max = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
  });
  el('div', { class: 'storybottom ulvendor' }, () => {
    if (s.refresh !== true) {
      text(' ');
      if (t.max !== true) {
        el('div', { class: 'tex16px center' }, () => {
          el('strong', {}, () => {
            text('NEXT LEVEL (');
            show(t.nextl, '_nextl');
            text('):');
          });
          text(' $');
          print(setup.formatNumber(t.next));
        });
      }
      html('<br>');
      if (s.cash >= t.next && t.max !== true) {
        text(' ');
        link('Upgrade!', t.passage, () => {
          s.upgradecommand = s.event;
          s.cash -= t.next;
        });
        text(' ');
      } else {
        text(' ');
        if (t.max !== true) {
          html('<p class="ulvendorown">No cash!</p>');
        } else {
          html('<p class="ulvendoriown">Max level!</p>');
        }
        text(' ');
      }
      text(' ');
    }
  });
  if (s.refresh === true) {
    text(' ');
    delete s.refresh;
    text(' ');
    timed('1s', () => {
      text(' ');
      goto(t.passage);
      text(' ');
      s.noclick = true;
      text(' ');
    });
    text(' ');
  }
}
