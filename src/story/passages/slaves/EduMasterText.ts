// Migrated from Twine passage "EduMasterText" (tags: nobr).
import { action, el, html, include, popup, random, s, show, t, text } from '../../api';
import { addhours } from '../../widgets';

export const meta = { name: 'EduMasterText', tags: ['nobr'] };

export default function p_EduMasterText() {
  s.descroll = random(1, 3);
  s.descroll2 = random(1, 3);
  s.descroll3 = random(1, 4);
  if (s.occult2 === undefined) {
    text(' ');
    s.occult2 = 1;
    text(' ');
    s.occult3 = 1;
    text(' ');
    s.occult4 = 1;
    text(' ');
    s.occult5 = 1;
    text(' ');
  }
  if (s.event >= 7) {
    text(' ');
    if (s.event1 === false && s.event1b === false) {
      text(' ');
      if (s.event === 7) {
        html(
          '  You can increase your <strong>Academic skill</strong>' +
            ' by reading books about history, geography, civics and other similar subjects. Pick a title from your library to begin.<br>' +
            '<br><br>',
        );
      }
      text(' ');
      if (s.event === 8) {
        html(
          ' You can raise your <strong>Medicine skill</strong>' +
            ' by reading books about herbs, chemical elements, first responder tactics and tendstim crafting. Pick a book or task below to begin.',
        );
      }
      text(' ');
      if (s.event === 9) {
        html(
          ' You can increase your <b>Science skill</b>' +
            ' by reading everything from computer hardware to works about the formation of stars. Pick a title from your library to begin.',
        );
      }
      text(' ');
      if (s.event === 10) {
        html(
          ' You can refine your ability to persuade (governed by the <strong>CHARISMA</strong> and <strong>' +
            'Manipulate</strong>' +
            ' skills) by reading books about seduction, ruler techniques and the art of negotiation.  Pick a title from below to begin.',
        );
      }
      text(' ');
      if (s.event === 11) {
        text(
          ' You can improve your BDSM-skills by reading illustrated works that describe various quirks and tricks about flagellation, binding, and the use of instruments to inflict sexual pain. ',
        );
      }
      text(' ');
      if (s.event === 12) {
        text(
          ' You can improve your Blacksmithing and Artisan skill by reading about materials, processing techniques and how to properly handle everything from an anvil to a leather needle.  ',
        );
      }
      text(' ');
      if (s.event === 13) {
        text(
          ' You can improve your Occult skill by reading various forbidden or rare books acquired from shady sources.  ',
        );
      }
      text(' ');
      s.event1b = true;
      text(' ');
      s.action15 = true;
      text(' ');
    }
    text(' ');
    if (s.event2 === true && s.event2b === false) {
      text(' ');
      if (s.kitchen === 1) {
        text('You prepare a cup of hot coffee inside your dilapidated kitchen before starting. ');
      }
      text(' ');
      if (s.kitchen === 2 || s.kitchen === 3) {
        text('You head over to your kitchen and use the coffee maker to prepare a cup of hot coffee. ');
      }
      text(' ');
      if (s.kitchen >= 4) {
        text(
          'You enter your luxurious kitchen and use the automated coffee machine to craft a wonderful skimmed latte. ',
        );
      }
      html('<br><br> The caffeine will <b>increase your progress</b> by a small percentage. ');
      s.action7b = true;
      text(' ');
      s.cash -= 1;
      text(' ');
      s.event2b = true;
      text(' ');
      s.action14 = true;
      text(' ');
      s.event2 = false;
      text(' ');
    }
    text(' ');
    if (s.action === 1 && s.action14 === false) {
      text(' ');
      if (s.event1 === false) {
        text(' ');
        if (s.event === 7) {
          text(
            'You pick up "The forming of Raana" - detailing the planet\'s earliest history. This is a rich piece of work, debating everything from the rise of the two moons to the present predatorial domination of quasi-oceanic reptiles. ',
          );
        }
        text(' ');
        if (s.event === 8) {
          text(
            "You reach for a thick paperback work containing a less-confusing rewrite of Doctor Charles HaWitt's lectures on introductory Medicine and its applications on Raana. ",
          );
        }
        text(' ');
        if (s.event === 9) {
          text(
            'You fetch a well-known book, printed in 2122, containing a detailed run-down on fusion power, its applications within the energy sector and inside computers, and as a source of power onboard spaceships. ',
          );
        }
        text(' ');
        if (s.event === 10) {
          text(
            '"Rule your enemy" is a 300-page thick paperback detailing every ruler technique a slavemaster, a merchant, or a corporate boss needs to learn. ',
          );
        }
        text(' ');
        if (s.event === 11) {
          text(
            'Molly Paine - a lesbian warlord(ess), ruling a small, breakaway kingdom that fell to Ikaanos about 25 years ago, wrote a series of books detailing the subject of Bondage. ',
          );
        }
        text(' ');
        if (s.event === 12) {
          text("You fetch a richly illustrated book that's a classic handguide in every serious smithery in Ikaanos.");
        }
        text(' ');
        if (s.event === 13) {
          text(
            'You decide to open The Kessian Manuscripts – a collection of guides and incantations written down by Henry Kessian – a 23rd century Moon Monk. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.event1 === true) {
        text(' ');
        if (s.masterint >= 70) {
          text(' ');
          if (s.event === 7) {
            s.acabook1 += 10;
          }
          text(' ');
          if (s.event === 8) {
            s.chembook1 += 10;
          }
          text(' ');
          if (s.event === 9) {
            s.techbook1 += 10;
          }
          text(' ');
          if (s.event === 10) {
            s.manibook1 += 10;
          }
          text(' ');
          if (s.event === 11) {
            s.bondbook1 += 10;
          }
          text(' ');
          if (s.event === 12) {
            s.craftbook1 += 15;
          }
          text(' ');
          if (s.event === 13) {
            s.ownkessian += 7;
          }
          text(' ');
        } else {
          text(' ');
          if (s.event === 7) {
            s.acabook1 += 7;
          }
          text(' ');
          if (s.event === 8) {
            s.chembook1 += 7;
          }
          text(' ');
          if (s.event === 9) {
            s.techbook1 += 7;
          }
          text(' ');
          if (s.event === 10) {
            s.manibook1 += 7;
          }
          text(' ');
          if (s.event === 11) {
            s.bondbook1 += 7;
          }
          text(' ');
          if (s.event === 12) {
            s.craftbook1 += 12;
          }
          text(' ');
          if (s.event === 13) {
            s.ownkessian += 4;
          }
          text(' ');
        }
        text(' ');
        if (s.action7b === true) {
          text(' ');
          if (s.event === 7) {
            s.acabook1 += 3;
          }
          text(' ');
          if (s.event === 8) {
            s.chembook1 += 3;
          }
          text(' ');
          if (s.event === 9) {
            s.techbook1 += 3;
          }
          text(' ');
          if (s.event === 10) {
            s.manibook1 += 3;
          }
          text(' ');
          if (s.event === 11) {
            s.bondbook1 += 3;
          }
          text(' ');
          if (s.event === 12) {
            s.craftbook1 += 3;
          }
          text(' ');
          if (s.event === 13) {
            s.ownkessian += 3;
          }
          text(' ');
        }
        text(' ');
        if (s.event === 7 && s.acabook1 >= 100) {
          s.action9b = true;
        }
        text(' ');
        if (s.event === 8 && s.chembook1 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 9 && s.techbook1 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 10 && s.manibook1 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 11 && s.bondbook1 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 12 && s.craftbook1 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 13 && s.ownkessian >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.action9b === false) {
          text(' ');
          if (s.event === 7) {
            text('You indulge yourself in early Raanic history for a couple of hours.');
          }
          text(' ');
          if (s.event === 8) {
            text('You read through the tedious paperback and make a couple of notes that you find interesting.');
          }
          text(' ');
          if (s.event === 9) {
            text('You read through the old book’s delicate pages and marvel at its interesting content.');
          }
          text(' ');
          if (s.event === 10) {
            text(
              'You study the art of manipulation and make a few runs to the mirror to practice your new-found tricks by talking and expressing yourself.',
            );
          }
          text(' ');
          if (s.event === 11) {
            text(
              'You indulge yourself in the first book of Paine, written as a story, and detailing the formation of Miss Paine’s only-female bodyguard. They were molded into a state of total obedience using long sessions of bondage. ',
            );
          }
          text(' ');
          if (s.event === 12) {
            text(
              'You spend a couple of hours studying the knowledge from earlier generations and how the dark age blacksmiths overcame the post-apocalyptic obstacles faced during the early 24th century.',
            );
          }
          text(' ');
          if (s.event === 13) {
            text(
              "You spend a couple of hours delving into strange deities, dark rituals and other fringe subjects. It's a frightening read that leaves you emotionally exhausted.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.action9b === true) {
          text(' ');
          if (s.event === 7) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = 8;
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 1;
            }
            html('<b>Academics:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 1 ');
            s.aca += s.descroll3;
            text(' ');
            s.masterint += 1;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 8) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = 8;
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 1;
            }
            html('<b>Medicine:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 1 ');
            s.medicine += s.descroll3;
            s.masterint += 1;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 9) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = 9;
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 2;
            }
            html('<b>Science:</b> +');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> +2 ');
            s.tech += s.descroll3;
            s.masterint += 2;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 10) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = 9;
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 1;
            }
            html('<b>Manipulate:</b> +');
            show(s.descroll3, '$descroll3');
            html('<br><b>CHARISMA:</b> +3 ');
            s.manipulate += s.descroll3;
            s.mastercharm += 3;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 11) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = 9;
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 1;
            }
            html('<b>Bondage:</b> +');
            show(s.descroll3, '$descroll3');
            html('<br><b>Flagellation:</b> +5 ');
            s.bondskill += s.descroll3;
            s.whipskill += 5;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 12) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = 12;
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 3;
            }
            html('<b>Blacksmithing:</b> +');
            show(s.descroll3, '$descroll3');
            html('<br><b>Artisan:</b> +5 ');
            s.blacksmith += s.descroll3;
            s.artisan += 5;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 13) {
            html('<center><b>TOME COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = 12;
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 3;
            }
            html('<b>Occult:</b> +');
            show(s.descroll3, '$descroll3');
            html('<br><b>WILLPOWER:</b> -3<br>');
            s.occult += s.descroll3;
            s.masterwill -= 3;
            s.missiontake = true;
          }
          text(' ');
        }
        text(' ');
        addhours(3);
        text(' ');
        s.daycount += 30;
        text(' ');
        s.event1 = false;
        text(' ');
        s.event2b = false;
        text(' ');
        s.action7b = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 2 && s.action14 === false) {
      text(' ');
      if (s.event1 === false) {
        text(' ');
        if (s.event === 7) {
          text('You reach for an old book, detailing the ');
          el('b', {}, () => {
            action('history of Earth', () => {
              s.history = 19;
              popup('History');
            });
          });
          text(' from the cold war up to the Sino-Oceanic collapse in the mid-22nd century. ');
        }
        text(' ');
        if (s.event === 8) {
          text(
            'You fetch a thick book containing massive amounts of information about nanotechnology and its application in almost all advanced production forms, including chemistry and medicine.',
          );
        }
        text(' ');
        if (s.event === 9) {
          text(
            'You fetch a large paperback, featuring a run-down of computer science and hardware. The book reaches into other forms of science as well - including nanotechnology and software applications.',
          );
        }
        text(' ');
        if (s.event === 10) {
          text(
            'OBEY is a classic - written as a story, detailing how to brain-wash persons and larger groups of people. It aims for a sexual conclusion, rather than persuading people to give up their possessions or gaining information through interrogation. ',
          );
        }
        text(' ');
        if (s.event === 11) {
          text(
            'You bring forth an old book, bound in black leather, detailing the art of making a submissive victim enjoy the pain brought on from a dominatrix or master. ',
          );
        }
        text(' ');
        if (s.event === 12) {
          text(
            "You fetch a classic book that details everything a decent crafter should know. It's richly illustrated – forcing the reader to be mentally artistic in addition to remembering words.",
          );
        }
        text(' ');
        if (s.event === 13) {
          text('You decide to fetch The Kessian Manuscripts and begin studying the terrifying "Rite of Passage".');
        }
        text(' ');
      }
      text(' ');
      if (s.event1 === true) {
        text(' ');
        if (s.masterint >= 70) {
          text(' ');
          if (s.event === 7) {
            s.acabook2 += 10;
          }
          text(' ');
          if (s.event === 8) {
            s.chembook2 += 10;
          }
          text(' ');
          if (s.event === 9) {
            s.techbook2 += 10;
          }
          text(' ');
          if (s.event === 10) {
            s.manibook2 += 10;
          }
          text(' ');
          if (s.event === 11) {
            s.bondbook2 += 10;
          }
          text(' ');
          if (s.event === 12) {
            s.craftbook2 += 16;
          }
          text(' ');
          if (s.event === 13) {
            s.occult2 += 10;
          }
          text(' ');
        } else {
          text(' ');
          if (s.event === 7) {
            s.acabook2 += 5;
          }
          text(' ');
          if (s.event === 8) {
            s.chembook2 += 5;
          }
          text(' ');
          if (s.event === 9) {
            s.techbook2 += 5;
          }
          text(' ');
          if (s.event === 10) {
            s.manibook2 += 5;
          }
          text(' ');
          if (s.event === 11) {
            s.bondbook2 += 5;
          }
          text(' ');
          if (s.event === 12) {
            s.craftbook2 += 8;
          }
          text(' ');
          if (s.event === 13) {
            s.occult2 += 7;
          }
          text(' ');
        }
        text(' ');
        if (s.action7b === true) {
          text(' ');
          if (s.event === 7) {
            s.acabook2 += 3;
          }
          text(' ');
          if (s.event === 8) {
            s.chembook2 += 3;
          }
          text(' ');
          if (s.event === 9) {
            s.techbook2 += 3;
          }
          text(' ');
          if (s.event === 10) {
            s.manibook2 += 3;
          }
          text(' ');
          if (s.event === 11) {
            s.bondbook2 += 3;
          }
          text(' ');
          if (s.event === 12) {
            s.craftbook2 += 3;
          }
          text(' ');
          if (s.event === 13) {
            s.occult2 += 2;
          }
          text(' ');
        }
        text(' ');
        if (s.event === 7 && s.acabook2 >= 100) {
          s.action9b = true;
        }
        text(' ');
        if (s.event === 8 && s.chembook2 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 9 && s.techbook2 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 10 && s.manibook2 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 11 && s.bondbook2 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 12 && s.craftbook2 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 13 && s.occult2 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.action9b === false) {
          text(' ');
          if (s.event === 7) {
            text(
              'You indulge yourself in important dates, maps of battle frontlines, and pictures of historical people. ',
            );
          }
          text(' ');
          if (s.event === 8) {
            text(
              "You dive deep into sub-cellular medicine and take notes of everything you find important. There's also an interesting chapter about recognizing and curing diseases.",
            );
          }
          text(' ');
          if (s.event === 9) {
            text(
              'You read about motherboards, form-factors, the rise of quantum CPUs and the migration to self-powered fusion computers. A couple of chapters devote themselves to programing languages that utilizes quantum-based iterations. ',
            );
          }
          text(' ');
          if (s.event === 10) {
            text(
              'You indulge yourself in a very good story that grows on you – in an almost mystical way. Sometimes, you find yourself hypnotized by the fantastic writing and its transformation between third person and inner dialogue.',
            );
          }
          text(' ');
          if (s.event === 11) {
            text(
              "The black book describes demonic ways to subdue a victim and make her rise as a submissive slave that'll develop a strong pain dependency.",
            );
          }
          text(' ');
          if (s.event === 12) {
            text(
              'You dive into detailed prints on combat armor alloys, reinforced harness construction and how to prepare leather.',
            );
          }
          text(' ');
          if (s.event === 13) {
            html(
              "It's a horrifying couple of hours as your mental ego starts dipping into soul-obliviating secrets. <br>" +
                '<br>Your <strong>WILLPOWER (-1)</strong> has decreased!',
            );
            s.masterwill -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.action9b === true) {
          text(' ');
          if (s.event === 7) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(10, 11);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 2;
            }
            html('<b>Academics:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 1 ');
            s.aca += s.descroll3;
            text(' ');
            s.masterint += 1;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 8) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(8, 10);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 2;
            }
            html('<b>Medicine:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 1 ');
            s.medicine += s.descroll3;
            s.masterint += 1;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 9) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(11, 13);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 2;
            }
            html('<b>Science:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>Gambling:</b> + 3 ');
            s.tech += s.descroll3;
            s.gambling += 3;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 10) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(8, 10);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 1;
            }
            html('<b>Manipulate:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>CHARISMA:</b> + 2 ');
            s.manipulate += s.descroll3;
            s.mastercharm += 2;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 11) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(8, 10);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 1;
            }
            html('<b>Bondage:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>Flagellation:</b> + 5 ');
            s.bondskill += s.descroll3;
            s.whipskill += 5;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 12) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(12, 13);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 1;
            }
            html('<b>Artisan:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>Blacksmithing:</b> +5 ');
            s.artisan += s.descroll3;
            s.blacksmith += 5;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 13) {
            html(
              '<center><b>RITE COMPLETED!</b></center><div class="smalltex"><br></div><b>Occult:</b> +10<br>' +
                '<strong>Incantations unlocked!</strong> ',
            );
            s.occult += 10;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        addhours(3);
        text(' ');
        s.daycount += 30;
        text(' ');
        s.event1 = false;
        text(' ');
        s.event2b = false;
        text(' ');
        s.action7b = false;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action === 3 && s.action14 === false) {
      text(' ');
      if (s.event1 === false) {
        text(' ');
        if (s.event === 7) {
          text(
            'You pull out a large book, printed in 2488, right after The Border Wars. It details every small historic event on Raana, even those of geological significance before the advent of human colonization. ',
          );
        }
        text(' ');
        if (s.event === 8) {
          text(
            '  You take out a classic Raanic book on medicine, published in 2340. It is a cornerstone for all those who cannot afford or choose not to use high-tech aids such as the tendstim unit.  ',
          );
        }
        text(' ');
        if (s.event === 9) {
          text(
            '"On the Fringe" is an old classic, printed in 2130, detailing several different scientific studies and ideas that are put to general use in everything from chemical processing to computer hardware.',
          );
        }
        text(' ');
        if (s.event === 10) {
          text(
            "You fetch a large paperback that's a popular read among many of Ikaanos' businessmen. It details how to take up space in a discussion and make yourself a centerpiece of the social event you want to control. ",
          );
        }
        text(' ');
        if (s.event === 11) {
          html(
            'You pull out <b>The art of Paine II</b>' +
              " - a rare book, detailing Molly Paine's own submissive adventures after getting imprisoned in 2465. Between the ages of 25 and 35, Molly was a slave onboard the Mastersphere to make up for her crimes. ",
          );
        }
        text(' ');
        if (s.event === 13) {
          text(
            ' You contemplate on studying a harrowing rite known as "Mind Melt", which allows a destructive vibration to flow through your brain and into any chosen victim. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.event1 === true) {
        text(' ');
        if (s.masterint >= 70) {
          text(' ');
          if (s.event === 7) {
            s.acabook3 += 10;
          }
          text(' ');
          if (s.event === 8) {
            s.chembook3 += 5;
          }
          text(' ');
          if (s.event === 9) {
            s.techbook3 += 10;
          }
          text(' ');
          if (s.event === 10) {
            s.manibook3 += 10;
          }
          text(' ');
          if (s.event === 11) {
            s.bondbook3 += 10;
          }
          text(' ');
          if (s.event === 13) {
            s.occult3 += 10;
          }
          text(' ');
        } else {
          text(' ');
          if (s.event === 7) {
            s.acabook3 += 5;
          }
          text(' ');
          if (s.event === 8) {
            s.chembook3 += 2;
          }
          text(' ');
          if (s.event === 9) {
            s.techbook3 += 6;
          }
          text(' ');
          if (s.event === 10) {
            s.manibook3 += 5;
          }
          text(' ');
          if (s.event === 11) {
            s.bondbook3 += 5;
          }
          text(' ');
          if (s.event === 13) {
            s.occult3 += 5;
          }
          text(' ');
        }
        text(' ');
        if (s.action7b === true) {
          text(' ');
          if (s.event === 7) {
            s.acabook3 += 3;
          }
          text(' ');
          if (s.event === 8) {
            s.chembook3 += 3;
          }
          text(' ');
          if (s.event === 9) {
            s.techbook3 += 3;
          }
          text(' ');
          if (s.event === 10) {
            s.manibook3 += 3;
          }
          text(' ');
          if (s.event === 11) {
            s.bondbook3 += 3;
          }
          text(' ');
          if (s.event === 13) {
            s.occult3 += 1;
          }
          text(' ');
        }
        text(' ');
        if (s.event === 7 && s.acabook3 >= 100) {
          s.action9b = true;
        }
        text(' ');
        if (s.event === 8 && s.chembook3 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 9 && s.techbook3 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 10 && s.manibook3 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 11 && s.bondbook3 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 13 && s.occult3 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.action9b === false) {
          text(' ');
          if (s.event === 7) {
            text(
              'You indulge yourself in the history of Raana, and dig deep into everything from the wars of the first settlers to the more recent events that are re-shaping the society of Ikaanos.',
            );
          }
          text(' ');
          if (s.event === 8) {
            text(
              'You spend a couple of hours delving deep into the thick book and try to memorize the names of various healing ointments and native Raanic diseases that are important to recognize.',
            );
          }
          text(' ');
          if (s.event === 9) {
            text(
              'You spend a couple of hours thriving in the knowledge of true scientists – trying to understand and absorb as much information as possible. ',
            );
          }
          text(' ');
          if (s.event === 10) {
            text(
              'You dive deep into the art of manipulation and false charm, spending the last hour in front of your bathroom mirror where you try to put your new-found knowledge into practice. ',
            );
          }
          text(' ');
          if (s.event === 11) {
            text(
              ' The fact that Miss Paine enjoyed her slavery makes the book even more interesting. Getting a first-hand account of a female forced into submission is also paramount to your understanding of making a girl appreciate bondage.',
            );
          }
          text(' ');
          if (s.event === 13) {
            text(
              'You spend a couple of hours practicing obscure incantations and tuning your inner "sound" with the vibration coming from Raana\'s dark depths.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.action9b === true) {
          text(' ');
          if (s.event === 7) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(9, 12);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 3;
            }
            html('<b>Academics:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 1 ');
            s.aca += s.descroll3;
            text(' ');
            s.masterint += 1;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 8) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(13, 14);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 3;
            }
            html('<b>Medicine:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 2 ');
            s.medicine += s.descroll3;
            s.masterint += 2;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 9) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(10, 14);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 3;
            }
            html('<b>Science:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 2 ');
            s.tech += s.descroll3;
            s.masterint += 2;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 10) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(10, 13);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 3;
            }
            html('<b>Manipulate:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>WILLPOWER:</b> + 4 ');
            s.manipulate += s.descroll3;
            s.masterwill += 4;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 11) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(8, 10);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 1;
            }
            html('<b>Bondage:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>Flagellation:</b> + 6 ');
            s.bondskill += s.descroll3;
            s.whipskill += 6;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 13) {
            html(
              '<center><b>RITE COMPLETED</b></center><div class="smalltex"><br></div><b>Occult:</b> +4<br><strong>' +
                'WILLPOWER:</strong> -1<br><b>Rite added (Mind Melt)!</b> ',
            );
            s.masterwill -= 1;
            text(' ');
            s.occult += 4;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        addhours(3);
        text(' ');
        s.daycount += 30;
        text(' ');
        s.event1 = false;
        text(' ');
        s.event2b = false;
        text(' ');
        s.action7b = false;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.action === 4 && s.action14 === false) {
      text(' ');
      if (s.event1 === false) {
        text(' ');
        if (s.event === 7) {
          text(
            'You pull out an old book detailing the Sino-Oceanic collapse on Earth and the following years of turmoil. Rubin Henzelman, the prestigious author, also devotes one chapter to the fantastic age that followed, when Earth once again started colonizing the stars. ',
          );
        }
        text(' ');
        if (s.event === 8) {
          text(
            " You pull out a thick book that every proud medic should've read during their studying years. At 888 pages, High Medicine has enough information to treat most diseases and teach the reader about simple operations. ",
          );
        }
        text(' ');
        if (s.event === 9) {
          text(
            "You pull out Quantum Gates. At 997 pages, Quantum Gates gives the reader a thorough understanding of the history and architecture behind the teleportation devices that enabled mankind's exploration of the universe.",
          );
        }
        text(' ');
        if (s.event === 10) {
          text(
            "You pull out a fat handbook written by Telsior Dama in 2440. It's a fantastically crafted guide in subjugation and dominance providing the reader with many priceless methods when it comes to persuasion techniques. ",
          );
        }
        text(' ');
        if (s.event === 11) {
          text(
            'You pull out an excruciatingly detailed book written by Elin Rose, a young sex slave who endured 14 hours of daily bondage sessions for many years while serving under Molly Paine after her release from the Mastersphere.',
          );
        }
        text(' ');
        if (s.event === 13) {
          text(
            "Cydikar's touch is a rite that flows into the physical world, providing a disciple with regenerative powers – especially in dangerous situations. The mental cost is substantial, however.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.event1 === true) {
        text(' ');
        if (s.event === 7) {
          s.acabook4 += 10;
        }
        text(' ');
        if (s.event === 8) {
          s.chembook4 += 5;
        }
        text(' ');
        if (s.event === 9) {
          s.techbook4 += 10;
        }
        text(' ');
        if (s.event === 10) {
          s.manibook4 += 10;
        }
        text(' ');
        if (s.event === 11) {
          s.bondbook4 += 10;
        }
        text(' ');
        if (s.event === 13) {
          s.occult4 += 10;
        }
        text(' ');
        if (s.action7b === true) {
          text(' ');
          if (s.event === 7) {
            s.acabook4 += 3;
          }
          text(' ');
          if (s.event === 8) {
            s.chembook4 += 3;
          }
          text(' ');
          if (s.event === 9) {
            s.techbook4 += 3;
          }
          text(' ');
          if (s.event === 10) {
            s.manibook4 += 3;
          }
          text(' ');
          if (s.event === 11) {
            s.bondbook4 += 3;
          }
          text(' ');
          if (s.event === 13) {
            s.occult4 += 4;
          }
          text(' ');
        }
        text(' ');
        if (s.event === 7 && s.acabook4 >= 100) {
          s.action9b = true;
        }
        text(' ');
        if (s.event === 8 && s.chembook4 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 9 && s.techbook4 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 10 && s.manibook4 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 11 && s.bondbook4 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 13 && s.occult4 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.action9b === false) {
          text(' ');
          if (s.event === 7) {
            text(
              'You marvel at the intricate maps and detailed timelines that discuss what happened and how it affected human society. Pictures also show the devastation of Mazoku – a 9.9 magnitude earthquake that shook large parts of eastern Asia. ',
            );
          }
          text(' ');
          if (s.event === 8) {
            text(
              'You spend a couple of hours reading about medicinal herbs and their use to cure diseases and hasten regeneration processes in the human body. The chapter about closing wounds is also important to memorize.',
            );
          }
          text(' ');
          if (s.event === 9) {
            text(
              "It's a heavy read, but also fantastically interesting. Who were the builders? Does their galaxy-spanning empire still exist? The gates have nonetheless boosted mankind's technological advancements in ways that even rival Daniel Esterhazy's discoveries.",
            );
          }
          text(' ');
          if (s.event === 10) {
            text(
              "Telsior Dama offers intricate lists and drawings that explain how a mind works in detail. It's both a terrifying and terrific journey into humankind's mental shadowlands, which Telsior maps with unyielding scrutiny.",
            );
          }
          text(' ');
          if (s.event === 11) {
            text(
              'Besides the detailed pictures and descriptions of whipping sessions and long days of cunnilingus, this book provides extraordinary tactics on how to please a woman on both a physical and mental level. ',
            );
          }
          text(' ');
          if (s.event === 13) {
            text(
              'Allowing the vibration of Adem to fully engulf your physical body, even for just a few seconds, is a terrible experience that leaves you with a lasting impression of fear.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.action9b === true) {
          text(' ');
          if (s.event === 7) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(8, 12);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 2;
            }
            html('<b>Academics:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 1 ');
            s.aca += s.descroll3;
            text(' ');
            s.masterint += 1;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 8) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(14, 16);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 3;
            }
            html('<b>Medicine:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 2 ');
            s.medicine += s.descroll3;
            s.masterint += 2;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 9) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(9, 12);
            t.academ = random(5, 9);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 3;
            }
            html('<strong>Academics:</strong> + ');
            show(t.academ, '_academ');
            html('<br><b>Science:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 2 ');
            s.aca += t.academ;
            text(' ');
            s.tech += s.descroll3;
            s.masterint += 2;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 10) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(9, 14);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 1;
            }
            html('<b>Manipulate:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>CHARISMA:</b> + 2 ');
            s.manipulate += s.descroll3;
            s.mastercharm += 2;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 11) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(7, 10);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 1;
            }
            html('<b>Bondage:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b> Flagellation: </b> + 3<br><b>CHARISMA:</b> + 5 ');
            s.bondskill += s.descroll3;
            s.whipskill += 3;
            s.mastercharm += 5;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 13) {
            html(
              '<center><b>STUDY COMPLETED</b></center><div class="smalltex"><br></div><b>WILLPOWER:</b> -1<br><b>' +
                "Occult:</b> +2<br><b>Special combat action added (Cydikar's Touch)!</b> ",
            );
            s.occult += 2;
            text(' ');
            s.masterwill -= 1;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        addhours(3);
        text(' ');
        s.daycount += 30;
        text(' ');
        s.event1 = false;
        text(' ');
        s.event2b = false;
        text(' ');
        s.action7b = false;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (s.action === 5 && s.action14 === false) {
      text(' ');
      if (s.event1 === false) {
        text(' ');
        if (s.event === 7) {
          text('XXX (aca)');
        }
        text(' ');
        if (s.event === 8) {
          text('XXX (medic)');
        }
        text(' ');
        if (s.event === 9) {
          text(
            'The Beyond is a "presumed lost" book detailing, among other topics, the MVS Radionics framework, which was (and still is) used as the main wireless transfer protocol in telecommunications.',
          );
        }
        text(' ');
        if (s.event === 10) {
          text('Sundering Minds is a rare book that details the "Total Domination" approach by Harney Duvalier.');
        }
        text(' ');
        if (s.event === 11) {
          text(
            "The Mare delves deep into the female mind's natural submissiveness and explains how to reach those states by building up subconscious arousal through simple, everyday actions.",
          );
        }
        text(' ');
        if (s.event === 13) {
          text(
            "You contemplate on The Voice of Adem – a horrendous master incantation that'll ignite a direct link between you and Cydikar's court. Learning The Voice of Adem would make you a very dangerous opponent.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.event1 === true) {
        text(' ');
        if (s.event === 7) {
          s.acabook5 += 10;
        }
        text(' ');
        if (s.event === 8) {
          s.chembook5 += 5;
        }
        text(' ');
        if (s.event === 9) {
          s.techbook5 += 10;
        }
        text(' ');
        if (s.event === 10) {
          s.manibook5 += 10;
        }
        text(' ');
        if (s.event === 11) {
          s.bondbook5 += 10;
        }
        text(' ');
        if (s.event === 13) {
          s.occult5 += 5;
        }
        text(' ');
        if (s.action7b === true) {
          text(' ');
          if (s.event === 7) {
            s.acabook5 += 3;
          }
          text(' ');
          if (s.event === 8) {
            s.chembook5 += 3;
          }
          text(' ');
          if (s.event === 9) {
            s.techbook5 += 3;
          }
          text(' ');
          if (s.event === 10) {
            s.manibook5 += 3;
          }
          text(' ');
          if (s.event === 11) {
            s.bondbook5 += 3;
          }
          text(' ');
          if (s.event === 13) {
            s.occult5 += 3;
          }
          text(' ');
        }
        text(' ');
        if (s.event === 7 && s.acabook5 >= 100) {
          s.action9b = true;
        }
        text(' ');
        if (s.event === 8 && s.chembook5 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 9 && s.techbook5 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 10 && s.manibook5 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 11 && s.bondbook5 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 13 && s.occult5 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.action9b === false) {
          text(' ');
          if (s.event === 7) {
            text('XXX Aca desc');
          }
          text(' ');
          if (s.event === 8) {
            text('XXX Med desc ');
          }
          text(' ');
          if (s.event === 9) {
            text(
              'MVS-R was a groundbreaking invention in the early 2100s. Parallel radiation meant that humans were now able to send communications data faster than the speed of light.',
            );
          }
          text(' ');
          if (s.event === 10) {
            text(
              "Sundering Minds is predominantly a spiritual book, detailing many obscure ways of reaching into the innards of another person's mind.",
            );
          }
          text(' ');
          if (s.event === 11) {
            text(
              "Everything from a well-placed squeeze to a comment about a woman's body can be used to summon the latent power of total sexual compliance.",
            );
          }
          text(' ');
          if (s.event === 13) {
            html(
              'Just a few seconds of opening your inner eye for Adem makes your mental fortitude melt away like ice on a warm summer day. <br>' +
                '<br> Your <strong>WILLPOWER (-1)</strong> has decreased! ',
            );
            s.masterwill -= 1;
          }
          text(' ');
        }
        text(' ');
        if (s.action9b === true) {
          text(' ');
          if (s.event === 7) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(8, 12);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 2;
            }
            html('<b>Academics:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 1 ');
            s.aca += s.descroll3;
            text(' ');
            s.masterint += 1;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 8) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(14, 16);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 3;
            }
            html('<b>Medicine:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 2 ');
            s.missiontake = true;
            text(' ');
            s.medicine += s.descroll3;
            s.masterint += 2;
            text(' ');
          }
          text(' ');
          if (s.event === 9) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(12, 15);
            t.academ = 5;
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 3;
            }
            html('<strong>Occult:</strong> +2<br><strong>Academics:</strong> +');
            show(t.academ, '_academ');
            html('<br><b>Science:</b> +');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> +3 ');
            s.occult += 2;
            text(' ');
            s.aca += t.academ;
            text(' ');
            s.tech += s.descroll3;
            s.masterint += 3;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 10) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(3, 5);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 1;
            }
            html('<strong>Manipulate:</strong> + ');
            show(s.descroll3, '$descroll3');
            html('<br><strong>New trait:</strong> Dominus<br><strong>CHARISMA:</strong> +2<br>');
            s.mctraitdominus = 100;
            s.manipulate += s.descroll3;
            s.mastercharm += 2;
            s.missiontake = true;
          }
          text(' ');
          if (s.event === 11) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(3, 6);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 1;
            }
            html('<b>Bondage:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><strong>New trait:</strong> Master of Mares<br>');
            s.marepoints = 5;
            s.mctraitmare = 100;
            s.bondskill += s.descroll3;
            s.missiontake = true;
          }
          text(' ');
          if (s.event === 13) {
            html(
              '<center><b>STUDY COMPLETED</b></center><div class="smalltex"><br></div><strong>Occult:</strong>' +
                ' +10<br><b>Special combat action added (Voice of Adem)!</b> ',
            );
            s.occult += 10;
            text(' ');
            s.epic = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        addhours(3);
        text(' ');
        s.daycount += 30;
        text(' ');
        s.event1 = false;
        text(' ');
        s.event2b = false;
        text(' ');
        s.action7b = false;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (s.action === 6 && s.action14 === false) {
      text(' ');
      if (s.event1 === false) {
        text(' ');
        if (s.event === 7) {
          text('XXX (aca)');
        }
        text(' ');
        if (s.event === 8) {
          text('XXX (medic)');
        }
        text(' ');
        if (s.event === 9) {
          text('XXX (tech)');
        }
        text(' ');
        if (s.event === 10) {
          text('xxxx');
        }
        text(' ');
        if (s.event === 11) {
          text('xxxx');
        }
        text(' ');
        if (s.event === 13) {
          text(
            "The notebook you found in the remnants of the Sentinel Hill battle details the most forbidden occult art of them all – how to control another individual's affection toward you.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.event1 === true) {
        text(' ');
        if (s.event === 7) {
          s.acabook6 += 10;
        }
        text(' ');
        if (s.event === 8) {
          s.chembook6 += 5;
        }
        text(' ');
        if (s.event === 9) {
          s.techbook6 += 10;
        }
        text(' ');
        if (s.event === 10) {
          s.manibook6 += 10;
        }
        text(' ');
        if (s.event === 11) {
          s.bondbook6 += 10;
        }
        text(' ');
        if (s.event === 13) {
          s.occult6 += 8;
        }
        text(' ');
        if (s.action7b === true) {
          text(' ');
          if (s.event === 7) {
            s.acabook6 += 3;
          }
          text(' ');
          if (s.event === 8) {
            s.chembook6 += 3;
          }
          text(' ');
          if (s.event === 9) {
            s.techbook6 += 3;
          }
          text(' ');
          if (s.event === 10) {
            s.manibook6 += 3;
          }
          text(' ');
          if (s.event === 11) {
            s.bondbook6 += 3;
          }
          text(' ');
          if (s.event === 13) {
            s.occult6 += 4;
          }
          text(' ');
        }
        text(' ');
        if (s.event === 7 && s.acabook6 >= 100) {
          s.action9b = true;
        }
        text(' ');
        if (s.event === 8 && s.chembook6 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 9 && s.techbook6 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 10 && s.manibook6 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 11 && s.bondbook6 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.event === 13 && s.occult6 >= 100) {
          s.action9b = true;
          text(' ');
        }
        text(' ');
        if (s.action9b === false) {
          text(' ');
          if (s.event === 7) {
            text('XXX Aca desc');
          }
          text(' ');
          if (s.event === 8) {
            text('XXX Med desc ');
          }
          text(' ');
          if (s.event === 9) {
            text('IXX Tech desc');
          }
          text(' ');
          if (s.event === 10) {
            text('XXX Mani.');
          }
          text(' ');
          if (s.event === 11) {
            text('XXX BDSM. ');
          }
          text(' ');
          if (s.event === 13) {
            html(
              'The book delves into unimaginable depths of the human mind. The revelations are very hard to grasp and utterly disturbing. <br>' +
                '<br> Your <strong>WILLPOWER (-1)</strong> has decreased! ',
            );
            s.masterwill -= 1;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.action9b === true) {
          text(' ');
          if (s.event === 7) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(8, 12);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 2;
            }
            html('<b>Academics:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 1 ');
            s.aca += s.descroll3;
            text(' ');
            s.masterint += 1;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 8) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(14, 16);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 3;
            }
            html('<b>Medicine:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 2 ');
            s.missiontake = true;
            text(' ');
            s.medicine += s.descroll3;
            s.masterint += 2;
            text(' ');
          }
          text(' ');
          if (s.event === 9) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(9, 12);
            t.academ = random(5, 9);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 3;
            }
            html('<strong>Academics:</strong> + ');
            show(t.academ, '_academ');
            html('<br><b>Science:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><b>INTELLIGENCE:</b> + 2 ');
            s.aca += t.academ;
            text(' ');
            s.tech += s.descroll3;
            s.masterint += 2;
            text(' ');
            s.missiontake = true;
            text(' ');
          }
          text(' ');
          if (s.event === 10) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(3, 5);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 1;
            }
            html('<strong>Manipulate:</strong> + ');
            show(s.descroll3, '$descroll3');
            html('<br><strong>New trait:</strong> Dominus<br><strong>CHARISMA:</strong> +2<br>');
            s.mctraitdominus = 100;
            s.manipulate += s.descroll3;
            s.mastercharm += 2;
            s.missiontake = true;
          }
          text(' ');
          if (s.event === 11) {
            html('<center><b>BOOK COMPLETED</b></center><div class="smalltex"><br></div>');
            s.descroll3 = random(3, 6);
            if (s.mctraitbrain >= 75) {
              s.descroll3 += 1;
            }
            html('<b>Bondage:</b> + ');
            show(s.descroll3, '$descroll3');
            html('<br><strong>New trait:</strong> Master of Mares<br>');
            s.marepoints = 5;
            s.mctraitmare = 100;
            s.bondskill += s.descroll3;
            s.missiontake = true;
          }
          text(' ');
          if (s.event === 13) {
            html(
              '<center><b>STUDY COMPLETED</b></center><div class="smalltex"><br></div><strong>Occult:</strong>' +
                ' +5<br><b>Rite added (Affinity)!</b> ',
            );
            s.occult += 5;
            text(' ');
            s.epic = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        addhours(3);
        text(' ');
        s.daycount += 30;
        text(' ');
        s.event1 = false;
        text(' ');
        s.event2b = false;
        text(' ');
        s.action7b = false;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    s.action14 = false;
    text(' ');
  }
  text('  ');
  if (s.event === 7) {
    text(' ');
    if (s.acabook1 >= 1) {
      s.action1b = true;
    } else {
      s.action1b = false;
    }
    text(' ');
    if (s.acabook2 >= 1) {
      s.action2b = true;
    } else {
      s.action2b = false;
    }
    text(' ');
    if (s.acabook3 >= 1) {
      s.action3b = true;
    } else {
      s.action3b = false;
    }
    text(' ');
    if (s.acabook4 >= 1) {
      s.action4b = true;
    } else {
      s.action4b = false;
    }
    text(' ');
    if (s.acabook5 >= 1) {
      s.action5b = true;
    } else {
      s.action5b = false;
    }
    text(' ');
  }
  text(' ');
  if (s.event === 8) {
    text(' ');
    if (s.chembook1 >= 1) {
      s.action1b = true;
    } else {
      s.action1b = false;
    }
    text(' ');
    if (s.chembook2 >= 1) {
      s.action2b = true;
    } else {
      s.action2b = false;
    }
    text(' ');
    if (s.chembook3 >= 1) {
      s.action3b = true;
    } else {
      s.action3b = false;
    }
    text(' ');
    if (s.chembook4 >= 1) {
      s.action4b = true;
    } else {
      s.action4b = false;
    }
    text(' ');
    if (s.chembook5 >= 1) {
      s.action5b = true;
    } else {
      s.action5b = false;
    }
    text(' ');
  }
  text(' ');
  if (s.event === 9) {
    text(' ');
    if (s.techbook1 >= 1) {
      s.action1b = true;
    } else {
      s.action1b = false;
    }
    text(' ');
    if (s.techbook2 >= 1) {
      s.action2b = true;
    } else {
      s.action2b = false;
    }
    text(' ');
    if (s.techbook3 >= 1) {
      s.action3b = true;
    } else {
      s.action3b = false;
    }
    text(' ');
    if (s.techbook4 >= 1) {
      s.action4b = true;
    } else {
      s.action4b = false;
    }
    text(' ');
    if (s.techbook5 >= 1) {
      s.action5b = true;
    } else {
      s.action5b = false;
    }
    text(' ');
  }
  text(' ');
  if (s.event === 10) {
    text(' ');
    if (s.manibook1 >= 1) {
      s.action1b = true;
    } else {
      s.action1b = false;
    }
    text(' ');
    if (s.manibook2 >= 1) {
      s.action2b = true;
    } else {
      s.action2b = false;
    }
    text(' ');
    if (s.manibook3 >= 1) {
      s.action3b = true;
    } else {
      s.action3b = false;
    }
    text(' ');
    if (s.manibook4 >= 1) {
      s.action4b = true;
    } else {
      s.action4b = false;
    }
    text(' ');
    if (s.manibook5 >= 1) {
      s.action5b = true;
    } else {
      s.action5b = false;
    }
    text(' ');
  }
  text(' ');
  if (s.event === 11) {
    text(' ');
    if (s.bondbook1 >= 1) {
      s.action1b = true;
    } else {
      s.action1b = false;
    }
    text(' ');
    if (s.bondbook2 >= 1) {
      s.action2b = true;
    } else {
      s.action2b = false;
    }
    text(' ');
    if (s.bondbook3 >= 1) {
      s.action3b = true;
    } else {
      s.action3b = false;
    }
    text(' ');
    if (s.bondbook4 >= 1) {
      s.action4b = true;
    } else {
      s.action4b = false;
    }
    text(' ');
    if (s.bondbook5 >= 1) {
      s.action5b = true;
    } else {
      s.action5b = false;
    }
    text(' ');
  }
  text(' ');
  if (s.event === 12) {
    text(' ');
    if (s.craftbook1 >= 1) {
      s.action1b = true;
    } else {
      s.action1b = false;
    }
    text(' ');
    if (s.craftbook2 >= 1) {
      s.action2b = true;
    } else {
      s.action2b = false;
    }
    text(' ');
    if (s.craftbook3 >= 1) {
      s.action3b = true;
    } else {
      s.action3b = false;
    }
    text(' ');
    if (s.craftbook4 >= 1) {
      s.action4b = true;
    } else {
      s.action4b = false;
    }
    text(' ');
    if (s.craftbook5 >= 1) {
      s.action5b = true;
    } else {
      s.action5b = false;
    }
    text(' ');
  }
  text(' ');
  if (s.event === 13) {
    text(' ');
    if (s.ownkessian >= 1) {
      s.action1b = true;
    } else {
      s.action1b = false;
    }
    text(' ');
    if (s.occult2 >= 1 && s.ownkessian >= 100) {
      s.action2b = true;
    } else {
      s.action2b = false;
    }
    text(' ');
    if (s.occult3 >= 1 && s.occult2 >= 100) {
      s.action3b = true;
    } else {
      s.action3b = false;
    }
    text(' ');
    if (s.occult4 >= 1 && s.occult2 >= 100) {
      s.action4b = true;
    } else {
      s.action4b = false;
    }
    text(' ');
    if (s.occult5 >= 1 && s.occult2 >= 100) {
      s.action5b = true;
    } else {
      s.action5b = false;
    }
    text(' ');
    if (s.occult6 >= 1 && s.occult2 >= 100) {
      s.action6b = true;
    } else {
      s.action6b = false;
    }
    text(' ');
  }
  text(' ');
  if (s.event5 === true && s.event5b !== true) {
    text(' You decide to let your wife exercise together with you');
    if (s.event2b === true) {
      text(' and ');
      show(s.girlname, '$girlname');
    }
    text('. ');
    delete s.incwi;
    text(' ');
    s.event5b = true;
    text(' ');
  }
  text(' ');
  s.noshow = true;
  text(' ');
  include('WeatherTimeEffect');
}
