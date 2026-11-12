// Migrated from Twine passage "AcaTexts" (tags: nobr).
import { action, el, html, include, link, linkReplace, popup, random, s, show, t, text } from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'AcaTexts', tags: ['nobr'] };

export default function p_AcaTexts() {
  s.descroll = random(1, 8);
  s.descroll2 = random(1, 10);
  s.descroll3 = random(1, 4);
  t.ranny = random(1, 100);
  if (t.goco !== true) {
    text(' ');
    if (s.action2 === true && s.action2b !== true) {
      text(' ');
      if (s.aca_work === 1 && s.event <= 0) {
        t.nostuff = true;
        html('<center><strong>SESSION STARTED!</strong></center><br>');
        if (s.descroll === 1) {
          if (s.weatherroll <= 4) {
            text("With rain hammering against the windows, you start a lecture about Earth's history, focusing on");
          } else {
            text(
              "With occasional glimpses of sun shining through the old, cathedral-like windows, you start a lecture about Earth's history, talking mostly about ",
            );
          }
          text('  ');
          if (s.descroll3 === 1) {
            html(
              'the Viking conquests during the eighth and ninth centuries. <br><br>' +
                'You pull down an old map over Europe and discuss trade networks, the colonization of Russia, and the Scandinavian influence on post-Norman British culture.',
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            html(
              'the politics before World War 3 erupted in the 2030s. <br><br>' +
                'You begin the lesson by pulling down a map and asking the students to discuss the gradual buildup of armed forces in Belarus and the Chinese sea. You also devote two hours to debate the changes in US domestic politics that lead to the aggressive approach most historians point to as the spark that started this conflict.',
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              "Ikaanian politics and the present cultist threat that’s on everyone's lips right now. Why are so many kingdoms and religious groups hostile toward Ikaanos? Why did The Border Wars erupt? You try to involve the students as much as possible and take a step back when you ignite a discussion between them.",
            );
          }
          text(' ');
          if (s.descroll3 === 4) {
            text(
              'the prosperous years during the 2200s. You pull down a couple of colored posters that depict the cloud-reaching skyscrapers of New Miami, the quantum-based fusion reactor in France, and the massive space dreadnought USS Govinda, hoping this will spark a discussion about the lost civilization that once colonized Raana and erected the great buildings you still see today.',
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "Today's lesson is all about writing. You start out by pulling down the blackboard, where you type a couple of advanced grammar examples that contains a lot of classical pitfalls. The students should then discuss these examples and hopefully improve their own writing techniques. ",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            'Today, you decide to let your students gather information about historical events that they find particularly enthralling. After two hours of searching for information, the youngsters are supposed to present their findings in front of the class and answer any questions from their classmates.',
          );
        }
        text(' ');
        if (s.descroll === 4) {
          html(
            "Raanic geography is on the schedule for this class, and it's usually a very popular subject among students. Today, you decide to focus on trans-Ikaanian areas, which goes beyond the populated region immediately surrounding the colony of Ikaanos. <br>" +
              '<br>' +
              'A huge map detailing the Beryll mountain range and the north Irendorian continent makes up the center focus, and you talk long about the promised plains of Haalu, the desolate wasteland of Camdor, and the Maiden islands. ',
          );
        }
        text(' ');
        if (s.descroll === 5) {
          if (s.weatherroll <= 4) {
            text('With gray clouds hovering outside, you begin a class');
          } else {
            text('With occasional beams of sun passing through the thick windows, you decide to start a class');
          }
          html(
            ' about local politics, with a heavy focus on the Spheremasters and the power of the Mastersphere. <br>' +
              '<br>' +
              "The Academy is pro-sphere, meaning that any criticism outside comedy acts is strictly frowned upon, and sometimes dealt with in not-so-nice ways. With this knowledge in mind, you discuss rather casually about the Spheremasters' influence, the Black Guard and how important they are to preserving the balance of power down on Raana. ",
          );
        }
        text(' ');
        if (s.descroll === 6) {
          html(
            "Today's class is all about sharpening your student's understanding of old grammar. You decide to let them read out loud from pre-Raanic texts, which often contain an arcane type of language that's still used in many formal situations. It's also important to understand when studying older books or scriptures. <br>" +
              '<div class="tex10px"><br></div> The chosen text today is  ',
          );
          s.descroll3 = random(1, 10);
          text(' ');
          if (s.descroll2 === 1) {
            text(
              'from a series of once-popular fictional books describing a civil war, a supernatural threat from the north, and how a little girl saves the world in the end.',
            );
          }
          text(' ');
          if (s.descroll2 === 2) {
            text(
              "from a fictional book describing a lute-playing magician that goes to a university before getting expelled. The structure of this university holds many similarities to the academy today, hence the book's unexpected popularity.",
            );
          }
          text(' ');
          if (s.descroll2 === 3) {
            text(
              'from a 19th century religious scripture. The students are actually allowed to take turns reading from this rare book, printed in 1876, with their professor standing just a few feet away, ready to scold them if they turn a page too fast.',
            );
          }
          text(' ');
          if (s.descroll2 === 4) {
            text(
              "from a popular book written in 2023 detailing how to overcome stage fright and grow a better confidence. It's a pretty boring subject, but the book's grammatical structure is seen as pristine, making it one of the most popular scripts when it comes to studying arcane English.",
            );
          }
          text(' ');
          if (s.descroll2 === 5) {
            text(
              "a short novel about an enormous monster that sleeps underseas on a sunken continent. The language is indeed arcane, to a point that it's almost too hard to fully grasp even for a seasoned professor. ",
            );
          }
          text(' ');
          if (s.descroll2 === 6) {
            text(
              "from an old school book dating from the first decades of the Ikaanos colony. It's well written and a popular, easy read that's a great example of the merged style of English that currently dominates Raana's human societies.",
            );
          }
          text(' ');
          if (s.descroll2 === 7) {
            text(
              'from an old paperback novel about a criminal investigation in a city called Los Angeles. The book is a popular read, mostly for still existing in thousands of copies, but also for the detailed meticulousness that was common in CSI’s back on Earth.',
            );
          }
          text(' ');
          if (s.descroll2 === 8) {
            text(
              "from an old history book that details the second world war. The book only exists as copies today, since the original, printed in 1993, was lost after a fire in 2330. It's an extremely popular visualization of a historic war, that'll give the reader not only better understanding of 20th century grammar structures, but also a bit of historic knowledge.",
            );
          }
          text(' ');
          if (s.descroll2 >= 9) {
            text(
              "from a popular scripture that's a central piece in many modern religions on Raana. The book details a man's conversation with God, after the great lord made himself known through a voice inside his head. It's important to understand the book's message as a scholar in Ikaanos, and its arcane English is seen as easily written and a gateway to understanding more advanced books.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 7) {
          if (s.weatherroll <= 4) {
            text(
              'The rain, bashing strongly against the windows, makes the warmth inside the classroom feel much more pleasant. In this cozy atmosphere, you decide to',
            );
          } else {
            text('With opulent beams of sun occasionally shining through the windows, you decide to');
          }
          html(' start a class about geography. <br><div class="tex10px"><br></div>');
          if (s.descroll2 <= 5) {
            text(
              "Today's lesson focuses on kingdoms, chiefdoms, and areas of interest close to Ikaanos. The students have to read and comprehend the trails leading to and from Ikaanos vassal states, including Muirtown, Kingsport, Prometheus Lake, and Caladri Bay. ",
            );
          }
          text(' ');
          if (s.descroll2 >= 6) {
            text(
              "Today's lesson focuses on continents, nations, and seas on Earth. The students have to study large maps detailing the American continents and Euro-Asia, both before and after the collapse of the Russian republic and the formation of the Neo Soviet Federation that dominated Asia after the Sino-Oceanic collapse. ",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 8) {
          html(
            "Today's lesson focuses on rhetoric. Each student gets his or her time up in front of the others, and that person debates a subject that's randomly chosen by their professor right before the individual session starts. <br>" +
              '<div class="tex10px"><br></div>' +
              ' You give them a couple of breaks by taking the stand and discussing more intricate details about <em>' +
              'classic rhetoric</em>, a kind of persuasion done in a more formal manner. ',
          );
          if (s.background === 102) {
            text("Having you, one of the Academy's elite, as a spectator doesn't help with their nervousness.");
          }
          text(' ');
        }
        s.descroll2 = random(1, 8);
        html('<br><div class="tex10px"><br></div>');
        if (s.descroll2 === 1) {
          if (s.aca_days >= 2) {
            text(
              "Unfortunately, a bossy kid, who you've had some run-ins with before, tries to make jokes at your expense",
            );
            if (s.background === 102) {
              text(' - despite your high standing at the Academy');
            }
            text(
              ". This in turn spoils your attempt at holding a serious lecture, which negatively affects your status as a teacher and the other student's progress.",
            );
            s.event = 1;
          } else {
            s.descroll2 = 6;
          }
        }
        text(' ');
        if (s.descroll2 === 2) {
          s.randomsex = random(1, 2);
          text(
            "Unfortunately, you're constantly interrupted by a self-proclaimed genius who tries to show everyone that ",
          );
          if (s.randomsex === 1) {
            text("she's");
          } else {
            text("he's");
          }
          text(
            " better than the professor. It's irritating as fuck, and you're having trouble controlling yourself from ",
          );
          if (s.randomsex === 1) {
            text('using your cane on her skinny little ass');
          } else {
            text('slapping the whizz-kid for his insolence');
          }
          text('. ');
          s.event = 2;
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 3) {
          html(
            "Your class is unfortunately very unruly today, which reduces much of your effort into nothing. It's irritating and exhausting, causing an additional drop in <strong>" +
              'Stamina points.</strong> ',
          );
          if (s.background === 102) {
            text('You believe that some of the younger student doesn’t even know who you are.');
          }
          s.event = 3;
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'Your class is unfortunately hard to entertain. They find most of what you say or order them to do boring and uninteresting, which is sad, because you’ve really made an effort to get their attention. ',
          );
          s.event = 4;
          text(' ');
        }
        text(' ');
        if (s.descroll2 >= 5) {
          text(
            "The students take notes and most of them seem to appreciate your lecture. Hopefully, they've learned something from today. There are no further events or incidents that affect your lesson.",
          );
        }
        text(' ');
        s.aca_days += 1;
        text(' ');
        addhours(6);
        text(' ');
        s.daycount += 60;
        text(' ');
        s.stampoints -= 6;
        text(' ');
      }
      text(' ');
      if (s.aca_work === 2 && s.event <= 0) {
        t.nostuff = true;
        html('<center><strong>SESSION STARTED!</strong></center><br>');
        if (s.descroll === 1) {
          html(
            "You begin today's class in the computer halls. Large shelves, crammed with thousands of old circuit boards, make up your study materials, and you distribute one board to each pair of students. <br>" +
              '<br>' +
              " Their mission is to de-solder and resolder capacitors without losing any voltage effect. This is great practice for Ikaanos' future engineers, and you make sure that they understand every step of the process.  ",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          html(
            "Today's class is all about science history and the evolution of though ideas throughout the centuries. You begin with Isaac Newton, delve deep into Einstein, and conclude with thoughts on Daniel Esterhazy's great accomplishments in the latter half of the 21st century.<br>" +
              '<br>',
          );
          s.descroll3 = random(1, 3);
          if (s.descroll3 === 1) {
            text(
              "The focus lands on Mr. Esterhazy's achievements in nanotechnology and what this meant for the human race. The nanite evolution in the 2080s, which immediately cured cancer, allowed paralyzed people to be able to walk again, and regenerate lost body parts was seen as the greatest achievement since antibiotics.",
            );
          }
          text(' ');
          if (s.descroll3 === 2) {
            text(
              "Your focus then lands on Mr. Esterhazy's inventions within fusion technology and the following energy revolution. In less than twenty years, a carbon dioxide poisoned mankind went from using suffocating coal plants to be able to run entire factories off grid with a fusion core not bigger than a refrigerator.",
            );
          }
          text(' ');
          if (s.descroll3 === 3) {
            text(
              "The following two hours focus on Mr. Esterhazy's legacy and what it meant for the human race, especially on Earth. Daniel Esterhazy, the fabled inventor of Fusion technology, had some theories that paved the way to anti-gravitational fields and the booming space industry in the 2100-2200s. Quantum fusion power later made energy nigh unlimited and tapped into earlier unseen dimensions of physics that turned the table on how humans perceived their universe.",
            );
            s.descroll2 = 7;
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 3) {
          html(
            "Today's class focuses on computer hardware and the more theoretical subject of hardware history. You discuss the evolution of CPU sockets, starting with the arcane LGAs and continuing through the introduction of quantum processors and stabilizing micro-fusion cores. <br>" +
              '<br>' +
              " You demonstrate one of the few hundred quantum-based computers that still exists, and let the kids marvel at the quick iterations and renderings it's able to perform on an old X-LED LCD screen that's still in working order. ",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          if (s.weatherroll <= 4) {
            text('With heavy rain falling outside the windows,');
          } else {
            text('In the glare of sunshine coming from the large windows');
          }
          html(
            ' you begin a lecture about general physics and mathematics. <br><br>' +
              "With a standard-issued math book close at hand, the kids spend a couple of hours solving mathematical problems and building theoretical molecular structures. It's a wearisome task that demands an alert, intellectual mind to bear fruit.  ",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          html(
            "Today's main subject is nanotechnology, focusing almost entirely on the structures of nanites. Nanites, the small, programmable nano machines invented by Daniel Esterhazy, still exist in large quantities up on the Mastersphere, and Ikaanos get their share of them each year. It's a crucial component in Tendstims and in fighting diseases. <br>" +
              '<br>' +
              ' You show the kids an arcane, but still working, hand-held programming machine, that receives input from a DUB port and then aligns each nanite and injects them with an up to 640kb large algorithm.  ',
          );
        }
        text(' ');
        if (s.descroll === 6) {
          html(
            "It's personal lecture day today, meaning that each student must give a presentation in front of the class about a subject he or she finds interesting. <br>" +
              '<br>' +
              ' You make occasional interjections and help nervous lecturers getting back on track, before continuing the lesson with your own presentation about general physics. ',
          );
        }
        text(' ');
        if (s.descroll === 7) {
          html(
            "Today's lesson is about fusion power, the one thing that keeps Ikaanos civilized and strong. The power plants of the latter 23d century were high tech wonders that could keep running indefinitely if regularly supplied with fuel. Right after the severance, Ikaanos had over 400 of these in assorted sizes. Today, only 17 remain. <br>" +
              '<br>' +
              ' The two most important are the large 1.1GW reactors in Whitehaven and Reiken. They provide power to almost 90% of the Ikaanos metro area. Only six are found outside the walls, one in Kingsport, Prometheus Lake, and New Tokyo, and three others in fortresses along the north road.  ',
          );
        }
        text(' ');
        if (s.descroll === 8) {
          html(
            "Today's class is about the highly praised art of reverse engineering. You discuss its failures and accomplishments in post-severance Ikaanos. No factory has been able to successfully recreate a modern semi-conductor for the past 200 years, and human societies on Raana have therefore been forced to use the now 200-year-old computers left after The Severance. Hundreds of thousands of units existed two centuries ago, now only a scant thousand remain.  <br>" +
              '<br>' +
              " You spend the last hour discussing House Teresto's secret knowledges and how they're able to extract delicate components from circuit boards. Thanks to House Teresto, Ikaanos still has digital storage capabilities, which enables The Grid and the preservation of complex algorithms. ",
          );
          s.descroll2 = 7;
          text(' ');
        }
        html('<br><br>');
        if (s.descroll2 === 1) {
          text(
            'As usual during science classes, an occasional whizz-kid tries to outsmart you with his ideas about everything from energy fluctuations to quantum theory. You can either ignore him or try to sharpen your intellect by challenging the child to a duel. ',
          );
          s.event = 6;
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            "The kids are falling behind and you understand that a majority have failed to grasp the contents of today's class. It's a discouraging realization. But you have one chance to turn it around and succeed in your endeavor to grant some knowledge to at least a couple of the youngsters.",
          );
          s.event = 7;
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('You spot a group of kids terrorizing  ');
          if (s.descroll3 === 1) {
            text('a freckled 12-year-old girl');
          }
          text(' ');
          if (s.descroll3 === 2) {
            text('a chubby, silent boy');
          }
          text(' ');
          if (s.descroll3 === 3) {
            text('a skinny boy in his early teens');
          }
          text(' ');
          if (s.descroll3 === 4) {
            text('a short-haired girl in her early teens');
          }
          text(
            " who's sitting silently and alone at a table in the back row. It's disheartening to observe, and you suspect that it's not the first time they're tormenting their victim. ",
          );
          s.event = 8;
          text(' ');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text(
            'Unfortunately, your class is particularly unruly today, toying around with expensive lecture materials and acting way too childishly for being in a lecture at the academy. ',
          );
          s.event = 9;
          text(' ');
        }
        text(' ');
        if (s.descroll2 >= 5) {
          text(
            'Your students take notes and seem moderately interested throughout the day. Nothing special happens and you work through the session without too much effort.',
          );
        }
        text(' ');
        s.aca_days += 1;
        text(' ');
        addhours(6);
        text(' ');
        s.daycount += 60;
        text(' ');
        s.stampoints -= 6;
        text(' ');
      }
      text(' ');
      if (s.aca_work === 3) {
        text(' Chemistry tutoring here. OBS SÄTT IN ACA_COUNT I WEATHER TIME EFFECTS: SÄTT IN CHEM SOM WIP ');
        if (s.descroll === 1) {
          text('xx');
        }
        text(' ');
        if (s.descroll === 2) {
          text('xx');
        }
        text(' ');
        if (s.descroll === 3) {
          text('xx');
        }
        text(' ');
        if (s.descroll === 4) {
          text('xx');
        }
        text(' ');
        if (s.descroll === 5) {
          text('xx');
        }
        text(' ');
        if (s.descroll === 6) {
          text('xx');
        }
        text(' ');
        if (s.descroll === 7) {
          text('xx');
        }
        text(' ');
        if (s.descroll === 8) {
          text('xx');
        }
        html('<br><br>');
        if (s.descroll2 === 1) {
        }
        if (s.descroll2 === 2) {
          text('xx');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('xx');
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('xx');
        }
        text(' ');
        if (s.descroll2 >= 5) {
          text('xx');
        }
        text(' ');
        s.aca_days += 1;
        text(' ');
        addhours(4);
        text(' ');
        s.daycount += 40;
        text(' ');
        s.stampoints -= 6;
        text(' ');
        s.masterhealth -= 1;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.event === 11) {
      text(' ');
      t.nostuff = true;
      text(' ');
      s.skillroll = random(1, 110);
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.credit >= 300) {
        s.chance += 30;
      }
      text(' ');
      if (s.masterint >= 40) {
        s.chance += 10;
      }
      text(' ');
      if (s.masterint >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.goodstart === true) {
        s.chance += 2;
      }
      text(' ');
      t.mani = true;
      text(' ');
      s.descroll = random(1, 4);
      text(' You berate the  ');
      if (s.descroll === 1) {
        text('red-haired youngster with all your might and say:');
      }
      text(' ');
      if (s.descroll === 2) {
        text('chubby know-it-all with your gaze and utter sharply:');
      }
      text(' ');
      if (s.descroll === 3) {
        text('pony-tailed son-of-a-noble and exclaim:');
      }
      text(' ');
      if (s.descroll === 4) {
        text('laughing youth and almost shout out:');
      }
      html('<br><br>');
      el('em', {}, () => {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            "This is a classroom, not a tavern's hall. If you don’t shut up, I'll stuff that mouth full of used paper and make you walk around the entire academy. Is that understood?",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text("If you don’t shut up, I'll have a word with the head professor. And then you'll be sorry.");
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            "This is your last warning, young man, one more word that's not related to today's class, and I'll have you thrown out, okay?",
          );
        }
        text(' ');
        if (s.descroll2 === 4) {
          text('Hey. This is a classroom. Shut up, okay? Or do you want me to report you?');
        }
        text(' ');
        if (s.descroll2 === 5) {
          text("I don’t want one more word from you today, is that understood? You've had your moment.");
        }
        text(' ');
        if (s.descroll2 === 6) {
          text(
            "Hey! I'd be happy to take a drinking tour with you after we're done, but we're not at the tavern right now. I think you've mistaken yourself. This is a fucking classroom.",
          );
        }
        text(' ');
        if (s.descroll2 >= 7) {
          text("One more word from you, young man, and I'll throw you out. I'm not kidding.");
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> The boy responds with much less confidence than just a couple of seconds ago: <br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text("I… I'm sorry, professor. Yes. I understand.");
          }
          text(' ');
          if (s.descroll === 2) {
            text("Oh, no… Sorry, I didn’t mean… No, okay, I'll be quiet.");
          }
          text(' ');
          if (s.descroll === 3) {
            text("Eh, I understand professor. I understand completely. I'll be silent.");
          }
          text(' ');
          if (s.descroll === 4) {
            text('Yeah, okay… Sorry prof…');
          }
          text(' ');
          if (s.descroll === 5) {
            text("Yeah, okay. Sorry. I'm done anyway…");
          }
          text(' ');
          if (s.descroll === 6) {
            text("Oh, yes… Of course. I know… Ehm, I'm sorry prof…");
          }
          text(' ');
          if (s.descroll >= 7) {
            text("Okay, sorry. I'll be quiet.");
          }
          text(' ');
        });
        html('<br><br> Your <strong>Influence (+10)</strong> has increased! ');
        s.credit += 10;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> The boy responds with a smirk: <br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text(
              "Haha… Do that. It would upset my father. And then you'll have problems up your ass. I can tell you that. ",
            );
            if (s.background === 102) {
              text('You might be famous among here, but my daddy knows a Spheremaster!');
            }
          }
          text(' ');
          if (s.descroll === 2) {
            text(
              "The head professor is a friend of my father. I should probably have a talk with him after we're done. I don’t like your attitude, professor.",
            );
          }
          text(' ');
          if (s.descroll === 3) {
            text("Yeah, go ahead. What a brawl that'd be. ");
            if (s.masterage >= 40) {
              text("I'd probably break that old spine o' yours in a sec.");
            } else {
              text('This will be a boxing lesson too… Not just some dull academic shit…');
            }
          }
          text(' ');
          if (s.descroll === 4) {
            html(
              "I thought we're supposed to talk in a classroom? Isn't that's why we're here? I think <strong>" +
                'you</strong> need to have a word with the head professor, to be honest. I can take you there!',
            );
          }
          text(' ');
          if (s.descroll === 5) {
            text('Oh I have plenty of moments. Just wait, professor. ');
            if (s.background === 102) {
              text("Like talking to my father, Spheremaster Chance Leikon. I think you've heard of him?");
            }
          }
          text(' ');
          if (s.descroll === 6) {
            text(
              "That'd be wonderful! Catch you at Dockgrave after we're done? I've already started the party, by the way. Why don’t you join in? ",
            );
            if (s.masterage >= 40) {
              text("I love drinkin' with oldies. They tell some good stories.");
            }
          }
          text(' ');
          if (s.descroll >= 7) {
            text(
              "Oh, I wouldn’t mind that. But there's too much eye candy in here right now, so I prefer to stay. And I'm not talking about you! ",
            );
          }
          text(' ');
        });
        html(
          '<br><br>' +
            " The boy's answer causes a flurry of whispers and snickering in the classroom. You're taken off guard and cannot counter his attack other than with a few mumbling words. <br>" +
            '<br> Your <strong>Influence (-20)</strong> has decreased! ',
        );
        s.credit -= 20;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.event === 22) {
      text(' ');
      t.nostuff = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.aca;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.masterint >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.masterwill >= 40) {
        s.chance += 10;
      }
      text(' ');
      if (s.goodstart === true) {
        s.chance += 2;
      }
      text(' ');
      t.aca = true;
      text(' ');
      s.descroll2 = random(1, 3);
      text(' ');
      if (s.randomsex === 1) {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            'The young girl is only in her early teens but already full of contempt and disrespect toward her elders. You turn toward your female student and try your best to overpower her intellectually with trick questions and forgotten anecdotes.',
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text('You decide to challenge the assertive girl with a barrage of tricky questions.');
        }
        text(' ');
        if (s.descroll2 === 3) {
          text('You decide to challenge the insolent girl with a flurry of difficult questions.');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll2 === 1) {
          text(
            "You decide to challenge the teenage brainchild with a bunch of tricky questions, hoping it'll level his confidence somewhat.",
          );
        }
        text(' ');
        if (s.descroll2 === 2) {
          text(
            "You turn toward the young boy and ask him a bunch of difficult questions, hoping it'll shake his confidence.",
          );
        }
        text(' ');
        if (s.descroll2 === 3) {
          text(
            "You decide to focus your intelligence on the young boy who's trying to steal the attention of your class. After building momentum with a couple of difficult anecdotes, you move in and try to level his confidence with a flurry of callous questions. ",
          );
        }
        text(' ');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.randomsex === 1) {
          text(
            'The girl cannot answer back in an adequate way. She withdraws mentally from your lecture and doesn’t speak out again after being humbled by your dominance and skill. ',
          );
        } else {
          text(
            'The boy doesn’t know how to respond. He turns silent for the remainder of the class, which is now 100 percent yours. ',
          );
        }
        html('<br><br>');
        if (s.masterwill <= 65 && t.ranny <= 20) {
          html(' Your <strong>WILLPOWER (+1)</strong> has increased! ');
          s.masterwill += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.randomsex === 1) {
          text(
            "You're outmatched by the youngster, who responds to your questions with adamant certainty. She startles you with information that's impossibly complex, but that she's somehow managed to grasp and form her own ideas about.",
          );
        } else {
          text(
            "The youngster actually knows more than you do about the very subject you tried to overwhelm him with. He's able to structure his ideas and present them with such diligence that you feel like you're almost talking to one of the faculty professors.",
          );
        }
        html("<br><br> It's magnificent. But also debilitating for your <strong>Influence</strong>. ");
        s.credit -= 5;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.event === 33) {
      text(' ');
      t.nostuff = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.credit >= 200) {
        s.chance += 30;
      }
      text(' ');
      if (s.credit >= 900) {
        s.chance += 30;
      }
      text(' ');
      if (s.masterwill >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.goodstart === true) {
        s.chance += 2;
      }
      text(' ');
      t.mani = true;
      html(' You snap out at the noisy kids and scold them for their lack of respect. <br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            ' They turn silent immediately, looking like a bunch of new recruits standing in front of their drill master in the Skyguard training camp. <br>' +
            '<br> You smile satisfactorily and continue with the class much less obstructed than before. ',
        );
        if (s.masterwill <= 69 && t.ranny <= 15) {
          html(' Your <strong>WILLPOWER (+1)</strong> has increased! ');
          s.masterwill += 1;
          text(' ');
        }
        text(' ');
        if (s.skillroll <= 10) {
          html('<br><br> Your <strong>Influence (+15)</strong> has increased! ');
          s.credit += 15;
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
            ' Unfortunately, they return to their unruly manners a couple of minutes after getting reprimanded. You shake your head and silently curse the youth of today. <br>' +
            "<br> You've lost an additional 3 <strong>Stamina points</strong>! ",
        );
        s.stampoints -= 3;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.event === 44) {
      text(' ');
      t.nostuff = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.aca;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.masterint >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.goodstart === true) {
        s.chance += 2;
      }
      text(' ');
      t.aca = true;
      html(
        " Seeing your class's weary looks and yawning faces, you make one last effort to regain their attention by approaching today's subject from a different angle. <br>" +
          '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            ' And you do it, using your all your professional wits. The students marvel at this new information and begin asking you questions that stimulates both theirs and your own intelligence. What a good day! <br>' +
            '<br>',
        );
        if (s.masterwill <= 65 && t.ranny <= 20) {
          html(' Your <strong>WILLPOWER (+1)</strong> has increased! ');
          s.masterwill += 1;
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
            " Unfortunately, it's pointless, and you decide to give up all further attempts at rousing their attention. You feel like you're talking to yourself for the last hour, and even spot some of the kids sleeping in the back row. <br>" +
            '<br>',
        );
        if (s.masterwill >= 50 && s.skillroll >= 75) {
          html(' Your <strong>WILLPOWER</strong> has decreased by one point! ');
          s.masterwill -= 1;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.event === 66) {
      text(' ');
      t.nostuff = true;
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.aca;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.masterwill >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.goodstart === true) {
        s.chance += 2;
      }
      text(' ');
      t.aca = true;
      html(
        ' You launch an unmerciful attack on the bright student, while still trying to be honest and fair. <br>' +
          '<br>',
      );
      if (s.descroll3 === 1) {
        text("It's a young girl, probably not older than 15, who think she's the smartest kid in class. ");
        t.girl = true;
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text("It's a young girl, not a day over 13, and she smiles satisfactorily when you begin questioning her. ");
        t.girl = true;
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(
          'Your target is a confident boy in his late teens. He meets your eyes with stout determination when you begin your questioning. ',
        );
        t.boy = true;
        text(' ');
      }
      text(' ');
      if (s.descroll3 >= 4) {
        text(
          'The kid is a red-haired boy, not older than 16, and he jumps into your challenge right away, obviously over-confident about his knowledge. ',
        );
        t.boy = true;
        text(' ');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html("<br><br> It's a tight match, but you perform better than ");
        if (t.girl === true) {
          text(
            'the young woman. She lowers her eyes when you corner her with a tricky question that demands a certain amount of maturity to answer correctly.',
          );
        } else {
          text(
            'the young man, and he lowers his once-confident eyes after you outsmart him with a flurry of tricky questions.',
          );
        }
        html('<br><br>');
        if (s.masterint <= 79 && s.skillroll <= 20) {
          html(' Your <strong>INTELLIGENCE</strong> has increased by one point! ');
          s.masterint += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br>');
        if (s.descroll3 === 1) {
          text(
            "It's almost unbelievable, but the teenager outsmarts you and answers back with a diligence that's surprisingly bright. You're looking at a future top scientist, and cannot do more than concede defeat. ",
          );
        }
        text(' ');
        if (s.descroll3 === 2) {
          text(
            "You're awestruck. The cute little girl, who looks more like a doll than a hardened professor, answers back with a brightness that is on par with the best teachers at the academy. You cannot do more than to concede defeat and congratulate your opponent's wisdom.",
          );
        }
        text(' ');
        if (s.descroll3 === 3) {
          text(
            "After a fierce duel, in which the boy repeatedly proves his brightness, you cannot do anything more than to concede defeat. He's especially bright, a beacon of science in the dark future of Ikaanos.",
          );
        }
        text(' ');
        if (s.descroll3 >= 4) {
          text(
            "Your target is exceptionally bright. He answers you with a calmness that's both humorous and knowledgeable, making you unable to counter him in a coordinated way. You have no other option than to concede defeat and congratulate him.",
          );
        }
        html(
          '<br><br> The duel has left you weary, which lowers your <strong>Stamina points</strong>' +
            ' by three extra points. ',
        );
        s.stampoints -= 3;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.event === 77) {
      text(' ');
      t.nostuff = true;
      text(' ');
      s.skillroll = random(1, 110);
      text(' ');
      s.chance = s.masterint;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.masterwill >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.goodstart === true) {
        s.chance += 2;
      }
      text(' ');
      t.int = true;
      html(
        ' You channel your remaining energy into one last push of enthusiasm, trying to invigorate the class and make them understand your theories better. <br>' +
          '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " And you do it, using a new type of approach that's easier to understand and appreciate. The kids wake up from their slumber and participate in an earlier unseen manner, at least during the final two hours. <br>" +
            '<br>',
        );
        if (s.masterwill <= 65 && t.ranny <= 20) {
          html(' Your <strong>WILLPOWER (+1)</strong> has increased! ');
          s.masterwill += 1;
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
            ' Unfortunately, your efforts are pointless and the kids fall into an even deeper pit of unknowledgeable weariness before the lesson is over. <br>' +
            '<br>',
        );
        if (s.skillroll >= 95) {
          html(
            " You've suffered through four hours of desperation that've made you realize there's not much hope for Ikaanos' future after all. The insight has decreased your <strong>" +
              'WILLPOWER</strong> by one point! ',
          );
          s.masterwill -= 1;
          text(' ');
        }
        text('  ');
      }
      text(' ');
    }
    text(' ');
    if (s.event === 88) {
      text(' ');
      t.nostuff = true;
      text(' ');
      s.skillroll = random(1, 100);
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.skillroll >= 99) {
        s.chance -= 50;
      }
      text(' ');
      if (s.masterwill >= 40) {
        s.chance += 2;
      }
      text(' ');
      if (s.masterwill >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.goodstart === true) {
        s.chance += 2;
      }
      text(' ');
      t.mani = true;
      html(
        ' You reprimand the gang of bullies for their lack of respect and tell them that Whitehaven Academy doesn’t tolerate bad behavior. <br>' +
          '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> They pull back instantly, looking at you with fearful eyes. One of them, ');
        if (s.descroll3 === 1) {
          text('a jock looking type, ');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('a brawny guy in his late teens, ');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text('a tall teenager with blonde hair, ');
        }
        text(' ');
        if (s.descroll3 === 4) {
          text('a wide-shouldered teenager, ');
        }
        html(' says apologetically:  <br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text("I'm sorry professor. We didn’t mean to… Ehm, it won't happen again.");
          }
          text(' ');
          if (s.descroll === 2) {
            text("Sorry professor. We were only kiddin'. Won't happen again.");
          }
          text(' ');
          if (s.descroll === 3) {
            text("We're sorry professor. We'll stop. I promise.");
          }
          text(' ');
          if (s.descroll === 4) {
            text(
              "I'm sorry professor. Sometimes we get a little carried away by our jokes. It's all friendly, though. But it won't happen again.",
            );
          }
          text(' ');
          if (s.descroll === 5) {
            text("We're sorry. Won't happen again. I promise.");
          }
          text(' ');
          if (s.descroll === 6) {
            text("I.. I'm sorry professor. We'll not do it again.");
          }
          text(' ');
          if (s.descroll >= 7) {
            text("I'm sorry, professor. We were only joking. But… We'll not do it again.");
          }
          text(' ');
        });
        html('<br><br> Your <strong>Influence</strong> has increased! ');
        s.credit += 5;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html("<br><br> The powerful gang doesn't budge, not even for a professor. One of them,  ");
        if (s.descroll3 === 1) {
          text('a jock looking type, ');
        }
        text(' ');
        if (s.descroll3 === 2) {
          text('a brawny guy in his late teens, ');
        }
        text(' ');
        if (s.descroll3 === 3) {
          text('a tall teenager with blonde hair, ');
        }
        text(' ');
        if (s.descroll3 === 4) {
          text('a wide-shouldered teenager, ');
        }
        html(' says jeeringly:  <br><br>');
        el('em', {}, () => {
          text(' ');
          if (s.descroll === 1) {
            text("We were only joking. This kid loves what we're doing. (Laughter).");
          }
          text(' ');
          if (s.descroll === 2) {
            text("Hey, professor, we were only talkin' about study related things. Nothin' to worry about. (Laughter)");
          }
          text(' ');
          if (s.descroll === 3) {
            text("Is' nothin' to worry about, prof, we were only jokin'.");
          }
          text(' ');
          if (s.descroll === 4) {
            text("Alright guys, give him a breather. We'll save some of our spit and give it to him later. (Laughter)");
          }
          text(' ');
          if (s.descroll === 5) {
            text(
              "Hey, prof, stop being such a jackass. You're the one with the bad behavior. Yellin' like a Dockgrave whore. (Laughter)",
            );
          }
          text(' ');
          if (s.descroll === 6) {
            text('Hey, chill out, ');
            if (s.masterage >= 40) {
              text('grandpa');
            } else {
              text('man');
            }
            text(". We're just havin' some fun.");
          }
          text(' ');
          if (s.descroll >= 7) {
            text('You don’t need to worry, ');
            if (s.masterage >= 40) {
              text('grandpa');
            } else {
              text('professor');
            }
            text(", he's alright. We're just messin' with him. Now mind your own business, okay?");
          }
          text(' ');
        });
        html(
          '<br><br>' +
            " You're taken off guard and cannot counter the insolent bastard's bold words other than with another reprimand that lacks both power and authority. The incident causes your <strong>" +
            'WILLPOWER</strong> to decrease by one point! ',
        );
        s.masterwill -= 1;
        text('  ');
      }
      text(' ');
    }
    text(' ');
    if (s.event === 99) {
      text(' ');
      t.nostuff = true;
      text(' ');
      s.skillroll = random(1, 110);
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      if (s.masterwill >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.goodstart === true) {
        s.chance += 2;
      }
      text(' ');
      t.mani = true;
      html(' You snap out at the disrespectful class with a tirade of harsh words: <br><br>');
      el('em', {}, () => {
        text(' ');
        if (s.descroll === 1) {
          text(
            "Hey! Shut up! I'll report every one of you if this bickering doesn’t stop right now! Do you understand?",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text("This is your last fucking warning! Be silent or face the consequences! I'm not joking.");
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "Hey! Class! Why are you here? To learn? Doesn’t seem so! You know I can throw you all out from the academy with just a few words to the head professor. I'm not joking. This behavior is not tolerated at the academy!",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "Hey, everyone! Silent! This is your last warning. One more laugh and I'll have you all thrown out. And it will affect your grades.",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text("Now all of you, shut the hell up! I'm giving you one last warning. You don’t want to see me mad.");
        }
        text(' ');
        if (s.descroll === 6) {
          text("Hey! I'm this close to throw you all out, through the fucking window! Now shut up!");
        }
        text(' ');
        if (s.descroll >= 7) {
          text(
            "Hey! Class. The Academy doesn’t tolerate this kind of behavior! You're here to learn. We're not at Redhaven market!",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            ' Your words strike the kids like lightning. They remain silent for the remainder of the lecture. <br>' +
            '<br>',
        );
        if (s.manipulate <= 69 && s.skillroll <= 10) {
          html('Your <strong>Manipulate skill (+1)</strong> has increased! ');
          s.manipulate += 1;
        }
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " Your words have effect for the first five minutes before the classroom spirals into another cacophonous gathering of irresponsible kids. It's a deplorable sight, that negatively affects your <strong>" +
            'WILLPOWER</strong> by one point. ',
        );
        s.masterwill -= 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.action2b === true) {
      text(' ');
      if (s.aca_work === 1) {
        text(
          " You wrap today's class up with a final questioning and give the students some homework until your next lecture. ",
        );
        t.ranrel = random(1, 100);
        text(' ');
        if (s.mcrel.faith <= 1 && t.ranrel <= 25) {
          html('<br><br> Your <strong>Devotion (+3)</strong> toward Atheism has increased! ');
          s.mcrel.devotion += 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.aca_work === 2) {
        text(" You end today's Science class and tell the kids to put back all their study materials carefully. ");
        if (s.mctraitrepublic === 2 && s.weatherroll <= 4) {
          html(
            '<br><br>' +
              " There's been an air of respect and wonder throughout today's class. It's not every day a republic hero holds lectures for the scholarly novices of Ikaanos.  ",
          );
        }
        text(' ');
        t.ranrel = random(1, 100);
        text(' ');
        if (s.mcrel.faith <= 1 && t.ranrel <= 50) {
          html('<br><br> Your <strong>Devotion (+3)</strong> toward Atheism has increased! ');
          s.mcrel.devotion += 3;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.aca_work === 3) {
        text(
          " You end today's chemistry class with the obligatory safety review, forcing all kids to report their materials back to the cupboards and clean any used protective gear free from chemicals. ",
        );
      }
      t.pay = 150;
      if (s.aca_work === 1) {
        text(' ');
        if (s.aca >= 85) {
          t.pay += 25;
        }
        text(' ');
        if (s.aca >= 95) {
          t.pay += 15;
        }
        text(' ');
        if (s.aca >= 100) {
          t.pay += 25;
        }
        text(' ');
        if (s.aca >= 110) {
          t.pay += 15;
        }
        text(' ');
        if (s.aca >= 130) {
          t.pay += 110;
        }
        text(' ');
        if (s.tech >= 130) {
          t.pay += 10;
        }
        text(' ');
      }
      if (s.aca_work === 2) {
        text(' ');
        if (s.tech >= 85) {
          t.pay += 25;
        }
        text(' ');
        if (s.tech >= 95) {
          t.pay += 15;
        }
        text(' ');
        if (s.tech >= 100) {
          t.pay += 25;
        }
        text(' ');
        if (s.tech >= 110) {
          t.pay += 15;
        }
        text(' ');
        if (s.tech >= 130) {
          t.pay += 110;
        }
        text(' ');
        if (s.aca >= 130) {
          t.pay += 10;
        }
        text(' ');
      }
      if (s.credit >= 1000) {
        t.pay += 5;
      }
      if (s.credit >= 1500) {
        t.pay += 10;
      }
      if (s.credit >= 3000) {
        t.pay += 25;
      }
      if (s.credit >= 5000) {
        t.pay += 10;
      }
      if (s.credit >= 10000) {
        t.pay += 15;
      }
      if (s.aca_disp >= 100) {
        t.pay += 20;
      }
      if (s.aca_disp >= 300) {
        t.pay += 20;
      }
      if (s.aca_disp >= 500) {
        t.pay += 20;
      }
      if (s.aca_disp >= 600) {
        t.pay += 20;
      }
      if (s.aca_disp >= 1000) {
        t.pay += 40;
      }
      if (s.mctraitrepublic === 2) {
        t.pay += 400;
      }
      if (s.aca_disp === undefined) {
        s.aca_disp = 0;
      }
      s.aca_disp += 1;
      html('<br><br>');
      el('center', {}, () => {
        el('div', { class: 'introchofilled lefttex' }, () => {
          html(
            '<div class="tex6px"><br></div><center><strong>LECTURE COMPLETED</strong> </center>' +
              '<div class="vsmalltex"><hr color="black"></div><div class="tex6px"><br></div><strong>' +
              'Earnings: </strong>$',
          );
          show(t.pay, '_pay');
          s.cash += t.pay;
          html('<br><strong>Standing (Academy):</strong> ');
          show(s.aca_disp, '$aca_disp');
          html(' (+1)<br>');
        });
      });
      s.write = true;
      delete s.randomsex;
      s.action2 = false;
      s.action2b = false;
      s.action3 = false;
    }
    text('  ');
  }
  text(' ');
  if (t.goco === true) {
    text(' ');
    if (s.action4 === true) {
      text(' ');
      s.pic = 1;
      text(' ');
      if (s.aca_hem === 1) {
        html(
          "<center><strong>Welcome to Master Hemme's know-it-all!</strong></center><br><em>" +
            'A course about everything. Spend eight magnificent sessions with me and learn all you ever need to know about the classic subjects.</em>' +
            '<br><br><div class="row"> <div class="vendorright"> <center><strong>MINIMUM GAIN</strong></center>' +
            ' <div class="padd70left"> <ul> <li>+1 INTELLIGENCE</li> <li>+2 Academics</li> <li>+2 Science</li>' +
            ' <li>+2 Manipulate</li> <li>+1 Gambling</li> </ul> <br> </div> </div> <div class="vendorright">' +
            ' <center><strong>MAXIMUM GAIN</strong></center> <div class="padd70left"> <ul> <li>' +
            '+3 INTELLIGENCE</li> <li>+5 Academics</li> <li>+5 Science</li> <li>+6 Manipulate</li> <li>' +
            '+5 Gambling</li> </ul> <br> </div> </div> </div>',
        );
        el('div', { class: 'storybottom' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorleft padd5right' }, () => {
              el('div', { class: 'ulvendor' }, () => {
                link('Back', 'Academy', () => {
                  s.action4 = false;
                });
              });
            });
            el('div', { class: 'vendorleft padd10right' }, () => {
              el('div', { class: 'ulvendor' }, () => {
                if (s.cash >= 950) {
                  link('Begin (950$)', 'Academy', () => {
                    s.aca_hem = 2;
                    s.cash -= 950;
                    s.hemme = 1;
                  });
                } else {
                  html('<p class="ulvendorown">Begin (950$)</p>');
                }
              });
            });
          });
        });
        s.aca_hem -= 1;
      }
      text(' ');
      if (s.aca_hem === 2) {
        text(' ');
        if (s.hemme === 1) {
          html(
            ' Mr. Hemme is a tall man with long, ash-colored hair and a pale, gray-tinged complexion. He carries an air of perpetual astonishment, as though his features were frozen in place after witnessing unspeakable horrors. Yet his warm voice and hearty laughter tell an entirely different story. <br>' +
              '<br><strong>Professor Hemme: </strong><em>' +
              "Welcome to my course, gentlemen (short pause) and gentlewoman. It's nice so many of you could come. This is our first day and we'll get right on it. Let's not waste time on introductions. We are all here for one reason only.  <br>" +
              '<br>On your desks lies a book. That book is your key to this course. Written by yours truly.  </em>' +
              '<br><br>',
          );
          el('center', {}, () => {
            link('CONTINUE', 'Academy', () => {
              s.hemme = 2;
            });
          });
          t.nogo = true;
        } else {
          html(
            ' Eight hours pass surprisingly quickly, and you get a shallow insight into everything from Davidian history to the mathematical probability of winning at poker.  <br>' +
              '<br>' +
              " The course feels a bit too wide, but you're sure the professor is qualified enough to wrap it up professionally at the end.  <br>" +
              "<br><strong><em>Return to the academy tomorrow for Professor Hemme's next lecture!</em></strong>" +
              '<div class="storybottom"> <center> <div class="green"><strong>LECTURE ONE COMPLETED!</strong></div>' +
              ' <br> Course progress: <br> <progress id="file" value="10" max="100"> 10% </progress> </center>' +
              ' </div>',
          );
          addhours(8);
          text(' ');
          s.daycount += 80;
          text(' ');
          s.stampoints -= 10;
          text(' ');
          s.action3 = false;
          text(' ');
          s.action4 = false;
          text(' ');
          t.unsetnogo = true;
          text(' ');
          delete s.hemme;
          text('  ');
        }
        text(' ');
      }
      text(' ');
      if (s.aca_hem === 3) {
        html(
          " Two less participants find their way to the course's second day, shrinking the group of adult students to only seven. <br>" +
            '<br>' +
            " It's a cozy occasion, however, where you get to familiarize yourself more with two merchant brothers who are here to increase their general academic knowledge.  <br>" +
            '<br>' +
            ' After entering the room, professor Hemme gives the students a series of tasks that they should solve in groups of three and then present their findings in front of the other classmates before the lecture ends. <br>' +
            '<br>' +
            ' It\'s a good day. You\'re exhausted, but also thirsty for more knowledge. <div class="storybottom">' +
            ' <center> <div class="green"><strong>LECTURE TWO COMPLETED!</strong></div> <br>' +
            ' Course progress: <br> <progress id="file" value="20" max="100"> 20% </progress> </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 10;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        t.unsetnogo = true;
        text(' ');
      }
      text(' ');
      if (s.aca_hem === 4) {
        html(
          " The third day is even funnier than the last. You get along nicely with the two brothers and professor Hemme has to silence the trio of comrades as you're unintentionally disturbing the other students. <br>" +
            '<br>' +
            " After four different classes in a wide range of subjects, your mind is bursting with knowledge that you're not entirely sure you'll remember tomorrow. It's almost too intense.  <div class=\"storybottom\">" +
            ' <center> <div class="green"><strong>LECTURE THREE COMPLETED!</strong></div> <br>' +
            ' Course progress: <br> <progress id="file" value="30" max="100"> 30% </progress> </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 10;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        t.unsetnogo = true;
        text(' ');
      }
      text(' ');
      if (s.aca_hem === 5) {
        html(
          " Before the class starts, you're greeted by your two friends, who you now know by name; Joaquin and Dellar Anderson. They present you with a gift from their store: a small, silvery cage. It almost looks like a mousetrap of some sort. You laugh at first, thinking it's a joke, since it's of no obvious value. Until you understand it's made from DuraSteel. <br>" +
            '<div class="tex10px"><br></div><strong>Dellar: </strong><em>' +
            "We got tons o' those from a warehos' we inherited. Use it as you like. See it as a gift betw'n friends.</em>" +
            '<br><div class="tex10px"><br></div><strong>1 unit of DuraSteel added to inventory.</strong>',
        );
        s.durasteel += 1;
        html(
          '<br><div class="tex10px"><br></div>' +
            ' Mr. Hemme soon enters the room, and he instantly throws you into <em>advanced history</em>' +
            ', which is both interesting and tiresome. You\'re feeling exhausted after another long day of reading and close your book with a sigh of relief. <div class="storybottom">' +
            ' <center> <div class="green"><strong>LECTURE FOUR COMPLETED!</strong></div> <br>' +
            ' Course progress: <br> <progress id="file" value="45" max="100"> 45% </progress> </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 10;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        t.unsetnogo = true;
        text(' ');
      }
      text(' ');
      if (s.aca_hem === 6) {
        text(' ');
        s.showarielle = true;
        text(' ');
        if (s.showarielle === true) {
          text(' ');
          s.pic = 8;
          text(' ');
          delete s.showarielle;
          text(' ');
        }
        html(
          " Only six students remain at the start of today's lecture. But it's a pleasant sextette of people: you, the two merchant brothers, an old guy that smells from pipe tobacco, a younger man that's surprisingly grounded and funny, despite coming from a rich family, and lastly, a young woman, Nicole Boulay. <br>" +
            '<div class="tex10px"><br></div>' +
            " Nicole has presented herself as a freelance writer, but she deliberately avoids any questions regarding her family. There's a brooding feeling that something's not quite right. For instance, you've seen her with fresh bruises several times for the past days. Her house in <em>" +
            "Crow's End</em> is relatively easy to find – <strong>and now marked on your map</strong>" +
            '. Maybe it\'s something you should investigate? <br><div class="tex10px"><br></div>' +
            ' Mr. Hemme is late today. He storms in after almost an hour\'s waiting and dives directly into a science debate that the group left unfinished last time you met. <div class="storybottom">' +
            ' <center> <div class="green"><strong>LECTURE FIVE COMPLETED!</strong></div> <br>' +
            ' Course progress: <br> <progress id="file" value="55" max="100"> 55% </progress> </center> </div>',
        );
        if (s.showarielle !== true) {
          text(' ');
          addhours(8);
          text(' ');
          s.daycount += 80;
          text(' ');
          s.stampoints -= 10;
          text(' ');
        }
        text(' ');
        t.unsetnogo = true;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
      }
      text(' ');
      if (s.aca_hem === 7) {
        html(
          " You have time to share a coffee and a smoke with your fellow classmates before Mr. Hemme, an hour late again, walks in and places himself behind the master's desk. It looks like he's about to hand out a death sentence as his eyes look around and pierce every one of you. <br>" +
            '<br>' +
            " But it's just one of his strange expressions before throwing the unlucky bunch of students into a dreadful five-hour lesson on mathematics and theoretical structures. It's painfully exhausting and your head aches after just 45 minutes have passed. <br>" +
            '<br>' +
            ' The final two hours are a bit less migraine-inducing, dealing with scientific history and how long it\'ll take before the fusion reactors in Ikaanos shut down permanently. Mr. Hemme counts it in decades, while the merchant brothers\' calculations point to five centuries. <div class="storybottom">' +
            ' <center> <div class="green"><strong>LECTURE SIX COMPLETED!</strong></div> <br>' +
            ' Course progress: <br> <progress id="file" value="65" max="100"> 65% </progress> </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 10;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        t.unsetnogo = true;
        text(' ');
      }
      text(' ');
      if (s.aca_hem === 8) {
        html(
          " Today's class is an escalation of what you did during Mr. Hemme's last lecture: grueling mathematics and painfully detailed scientific history. <br>" +
            '<br>' +
            ' The focus thankfully shifts to less mind-numbing tasks during the last three hours. Mr. Hemme orders you to read a book about medieval and renaissance history, and then present a specific historical event in front of the class. <br>' +
            '<br>' +
            " It's educating. You can't say otherwise. But the best parts of today is lunch break and the two short smoke breaks you get with your fellow classmates. The jovial laughs and jokes about Mr. Hemme's choice of clothes sooth the brain-paralyzing numbness that otherwise dominates your world today. <div class=\"storybottom\">" +
            ' <center> <div class="green"><strong>LECTURE SEVEN COMPLETED!</strong></div> <br>' +
            ' Course progress: <br> <progress id="file" value="80" max="100"> 80% </progress> </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 10;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        t.unsetnogo = true;
        text(' ');
      }
      text(' ');
      if (s.aca_hem === 9) {
        html(
          " It's your last day. Finally. And unfortunately. The bonding with your fellow classmates will be missed, but not feeling Mr. Hemme's discipline anymore is something that at least your brain welcomes wholeheartedly. <br>" +
            '<br>' +
            ' But the last day is no easy treat. Professor Hemme hammers his students with information and two written tests that they need to finish satisfactorily if they want a printed and signed diploma. <br>' +
            "<br><strong>Your gain from Mr. Hemme's know-it-all: </strong><br>",
        );
        if (s.masterint <= 39) {
          text(' ');
          s.masterint += 1;
          text(' ');
          s.aca += 2;
          text(' ');
          s.tech += 3;
          text(' ');
          s.manipulate += 2;
          text(' ');
          s.gambling += 2;
          text(' ');
          t.first = 1;
          text(' ');
          t.sec = 2;
          text(' ');
          t.third = 3;
          text(' ');
          t.fourth = 2;
          text(' ');
          t.five = 2;
          text(' ');
          t.stop2 = true;
          text(' ');
        }
        if (s.masterint >= 40 && s.masterint <= 59 && t.stop2 !== true) {
          text(' ');
          s.masterint += 2;
          text(' ');
          s.aca += 4;
          text(' ');
          s.tech += 4;
          text(' ');
          s.manipulate += 3;
          text(' ');
          s.gambling += 4;
          text(' ');
          t.first = 2;
          text(' ');
          t.sec = 4;
          text(' ');
          t.third = 4;
          text(' ');
          t.fourth = 3;
          text(' ');
          t.five = 4;
          text(' ');
          t.stop = true;
          text(' ');
        }
        if (s.masterint >= 60 && t.stop !== true) {
          text(' ');
          s.masterint += 3;
          text(' ');
          s.aca += 5;
          text(' ');
          s.tech += 5;
          text(' ');
          s.manipulate += 6;
          text(' ');
          s.gambling += 5;
          text(' ');
          t.first = 3;
          text(' ');
          t.sec = 5;
          text(' ');
          t.third = 5;
          text(' ');
          t.fourth = 6;
          text(' ');
          t.five = 5;
          text(' ');
        }
        el('ul', {}, () => {
          el('li', {}, () => {
            text('+');
            show(t.first, '_first');
            text(' INTELLIGENCE');
          });
          el('li', {}, () => {
            text('+');
            show(t.sec, '_sec');
            text(' Academics');
          });
          el('li', {}, () => {
            text('+');
            show(t.third, '_third');
            text(' Science');
          });
          el('li', {}, () => {
            text('+');
            show(t.fourth, '_fourth');
            text(' Manipulate');
          });
          el('li', {}, () => {
            text('+');
            show(t.five, '_five');
            text(' Gambling');
          });
        });
        html(
          '<div class="storybottom"> <center> <div class="green"><strong>COURSE COMPLETED</strong></div> <br>' +
            ' <strong>Congratulations!</strong> <br> <progress id="file" value="100" max="100"> 100% </progress>' +
            ' </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 10;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        t.unsetnogo = true;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.action5 === true) {
      text(' ');
      if (s.aca_wolf === 1) {
        html(
          '<center><strong>Welcome to Professor Wolf’s masters!</strong></center><br><em>' +
            'Seven days. Academical focus. Students must bring own equipment. No smoking in class. No lollygagging. </em>' +
            '<br><br><div class="row"> <div class="vendorright"> <center><strong>MINIMUM GAIN</strong></center>' +
            ' <div class="padd70left"> <ul> <li>+1 INTELLIGENCE</li> <li>+4 Academics</li> <li>+1 Science</li>' +
            ' <li>+1 Occult</li> </ul> <br> </div> </div> <div class="vendorright"> <center><strong>' +
            'MAXIMUM GAIN</strong></center> <div class="padd70left"> <ul> <li>+3 INTELLIGENCE</li> <li>' +
            '+8 Academics</li> <li>+2 Science</li> <li>+1 Occult</li> <li>+5 WILLPOWER</li> </ul> <br> </div>' +
            ' </div> </div>',
        );
        el('div', { class: 'storybottom' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorleft padd5right' }, () => {
              el('div', { class: 'ulvendor' }, () => {
                link('Back', 'Academy', () => {
                  s.action5 = false;
                });
              });
            });
            el('div', { class: 'vendorleft padd10right' }, () => {
              el('div', { class: 'ulvendor' }, () => {
                if (s.cash >= 1500) {
                  link('Begin (1,500$)', 'Academy', () => {
                    s.aca_wolf = 2;
                    s.cash -= 1500;
                    s.wolf = 1;
                  });
                } else {
                  html('<p class="ulvendorown">Begin (1,500$)</p>');
                }
              });
            });
          });
        });
        s.aca_wolf -= 1;
      }
      text(' ');
      if (s.aca_wolf === 2) {
        text(' ');
        if (s.wolf === 1) {
          html(
            ' Master Wolf is obviously a popular name in Ikaanos scholarly world. Over 30 adult students have found their way to his lecture, causing the classroom to cram up like a tavern hall at night. <br>' +
              '<br>' +
              ' The brisk professor enters the hall a minute before his class is scheduled to begin. He silences the few persons who dare to converse after his arrival before speaking out with an authoritative voice: <br>' +
              '<br><em>' +
              "Welcome. I'm Professor Nadarian Wolf. Maybe some of you recognize me. I'm one of the head professors at Whitehaven Academy and have been so for almost twelve years.  <br>" +
              '<br>' +
              " So, you're all here to learn? And you expect me to accomplish that for you? Well, in that case, you're completely wrong. The door is over there. I offer no refunds.</em>" +
              '<br><br>',
          );
          el('center', {}, () => {
            link('CONTINUE', 'Academy', () => {
              s.wolf = 2;
              s.action5 = true;
              s.intalk = false;
            });
          });
          s.intalk = true;
        } else {
          html(
            ' The professor remains silent for almost 20 seconds before continuing: <br><div class="tex10px"><br>' +
              '</div><em>' +
              "You're the ones doing all the work. I'm just the drill master. I’m the one who's going to push you through the halls of knowledge and make you adept at gathering information. We only have seven occasions together. This course is not going to make you full-fledged professors. But you'll have the tools to continue learning and you’ll know if the academy is something for you.</em>" +
              '<br><div class="tex10px"><br></div>' +
              ' Professor Wolf fingers a strange medallion while talking to his class. ',
          );
          linkReplace(
            'It has a symbol of an odd pentagram that seems familiar somehow.',
            () => {
              text("You can’t remember where you've seen it before. ");
            },
            true,
          );
          html(
            '<br><div class="tex10px"><br></div>' +
              ' The first day is brutal. Mr. Wolf forces you through an entire history book that begins with the Beryll monkey population 500,000 years ago and ends with the outbreak of The Border Wars. You almost feel dead inside. <div class="storybottom">' +
              ' <center> <div class="green"><strong>LECTURE ONE COMPLETED!</strong></div> <br>' +
              ' Course progress: <br> <progress id="file" value="15" max="100"> 15% </progress> </center> </div>',
          );
          addhours(8);
          text(' ');
          s.daycount += 80;
          text(' ');
          delete s.wolf;
          text(' ');
          s.stampoints -= 12;
          text(' ');
          s.action3 = false;
          text(' ');
          s.action4 = false;
          text(' ');
          s.action5 = false;
          t.unsetnogo = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.aca_wolf === 3) {
        html(
          " The first day cleansed at least 25% of all participants. It's considerably less crowded this morning, giving you some relief when you remember the last three stifling hours of Master Wolf's opening lecture. <br>" +
            '<div class="tex10px"><br></div>' +
            " Your professor arrives 30 minutes early and glares at everyone who enters the classroom less than fifteen minutes before it starts. He then throws his students into a questioning about last lecture's subjects and expands on details that are unbelievably narrow. Did you know that the Davidians dug tunnels during The Border Wars that a bandit kingdom now uses as its headquarters? Did you know that the monkeys of Beryll show signs of religion, worshipping a great sea creature that they believe dwells in Parrigo Bay? <br>" +
            '<div class="tex10px"><br></div>' +
            " Suddenly, you remember. The pentagram! You saw it in one of your brother's old books. <br><strong>" +
            'Journal updated!</strong>',
        );
        s.quest_oldone = 1;
        html(
          '<div class="storybottom"> <center> <div class="green"><strong>LECTURE TWO COMPLETED!</strong></div>' +
            ' <br> Course progress: <br> <progress id="file" value="30" max="100"> 30% </progress> </center>' +
            ' </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 16;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        t.unsetnogo = true;
        text(' ');
      }
      text(' ');
      if (s.aca_wolf === 4) {
        text(' ');
        if (s.weatherroll <= 4) {
          text(
            "Despite professor Wolf's elitist personality, it's actually a cozy morning today. A cascade of rain hammers the large windows to the west, but you're able to sit inside a warm room smelling pleasantly from old parchment. Wolf marches in 20 minutes early, looking strangely invigorated by the weather. ",
          );
        } else {
          text(
            "It's boring to be indoors on a day like this, with a world full of possibilities outside. Having professor Wolf marching in like he's about to wage war on you doesn't help with the mood either.",
          );
        }
        html(
          '<br><div class="tex8px"><br></div>' +
            " Natural history is on the table today, with focus on large lizards and other monstrous threats beyond Ikaanos' human civilization. Professor Wolf pulls down several large posters depicting animals like the amphibious charuck, and the even larger darkhan lizard. Only 15 darkhans have been successfully killed after the severance, and the mayor has offered a reward of $25,000 to any party who successfully eliminates a specimen. <br>" +
            '<div class="tex8px"><br></div>' +
            ' The details and stories are interesting, making this day a bit less unbearable in comparison to the first two. But you\'re still feeling exhausted after getting up from your chair and walking toward the exit. <div class="storybottom">' +
            ' <center> <div class="green"><strong>LECTURE THREE COMPLETED!</strong></div> <br>' +
            ' Course progress: <br> <progress id="file" value="45" max="100"> 45% </progress> </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 16;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        t.unsetnogo = true;
        text(' ');
      }
      text(' ');
      if (s.aca_wolf === 5) {
        html(
          " Today's class continues on the subject of natural history. And professor Wolf focuses on the primates of Raana and their resemblance with chimpanzees on Earth. The discovery of apes on other planets was as large as when humanity first discovered life outside Earth. This made the trans-planetarian existence of other human-like creatures possible, and challenged every school on biology and religion. <br>" +
            '<br>' +
            " The professor looks like a totally different person when he speaks about life's origin and Raana's mysteries. He marvels the students with proof that the apes worship gods and that there are many signs of earlier advanced civilizations in Raana's northern hemisphere. <br>" +
            "<br> Today's session leaves everyone astonished, and a more lenient drop in <strong>" +
            'Stamina points</strong> than usual. <div class="storybottom"> <center> <div class="green"><strong>' +
            'LECTURE FOUR COMPLETED!</strong></div> <br> Course progress: <br>' +
            ' <progress id="file" value="60" max="100"> 60% </progress> </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 6;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        t.unsetnogo = true;
        text(' ');
      }
      text(' ');
      if (s.aca_wolf === 6) {
        html(
          " There's a complete shift in focus today. Professor Wolf, 45 minutes early, starts the lesson by drawing intricate maps on the blackboard behind him. He then creates lines and colored fields that display the many religious cults that presently exist around Ikaanos. <br>" +
            '<div class="tex10px"><br></div>' +
            ' He tries to show that coastal groups appear to possess a stronger religious zeal, indicating that a proximity to the ocean correlates with the authenticity of belief. Most students lose him here, but a few diehard research-dilettantes spur him further with questions about his theories. <br>' +
            '<div class="tex10px"><br></div>' +
            ' Finally, the professor moves on to more worldly information and gives a good rundown on the how the old-world Christian religion fused with Vaishnavism and Buddhism to form the present moon-worshipping church that dominates Ikaanos today. <div class="storybottom">' +
            ' <center> <div class="green"><strong>LECTURE FIVE COMPLETED!</strong></div> <br>' +
            ' Course progress: <br> <progress id="file" value="70" max="100"> 70% </progress> </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 13;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        t.unsetnogo = true;
        text(' ');
      }
      text(' ');
      if (s.aca_wolf === 7) {
        html(
          ' Several students are over an hour early this morning, eager to listen to what master Wolf has to say today. Starting as a loathed drill sergeant, the cult-like appreciation of the professor has now almost turned him into a prophet. <br>' +
            '<br> And he doesn’t disappoint his students.  <br><br>' +
            ' Today\'s lecture debates the onset of slavery after the severance and how that solved many of Ikaanos\' mounting problems. Professor Wolf says that Ikaanos wouldn’t exist today if it wasn’t for slavery and the local dictatorships that arose naturally from the chaos. Humans wouldn’t be sitting here in warm lecture halls, surrounded by thousands of books. No, the few remaining clans of humans would live like apes in the jungles, climbing trees to avoid predators, with no understanding of their legacy and inherited importance.     <div class="storybottom">' +
            ' <center> <div class="green"><strong>LECTURE SIX COMPLETED!</strong></div> <br>' +
            ' Course progress: <br> <progress id="file" value="85" max="100"> 85% </progress> </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 12;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        t.unsetnogo = true;
        text(' ');
      }
      text(' ');
      if (s.aca_wolf === 8) {
        text(' ');
        if (s.wolflast !== true) {
          text(' ');
          t.nogo = true;
          html(
            " It's the last day of Professor Wolf's course and a gathering of almost twenty students sit eagerly at their desks, expressing both relief and sorrow over the end of their time with one of Ikaanos' most powerful scientists.  <br>" +
              '<br>' +
              " The legendary teacher makes a quick recount over what you've discussed during his course before diving deeper into something he calls <em>" +
              'The Beyond.</em> Professor Wolf is certain that there exists a world below the ocean.  <br><br>' +
              ' He shows the class a couple of old prints from the Mastersphere\'s long range sensors, claiming they verify his theories. And indeed, the maps display an intricate network of snake-like outcrops from the sea bed, measuring hundreds of miles in length. They don’t seem to follow any natural geological patterns and reach out to several "colonies", as the professor calls them. These colonies are supposed to be entrances to this <em>' +
              'City Below the Sea</em>, and the closest one is Maiden Islands.  <br><br>',
          );
          el('center', {}, () => {
            link('CONTINUE', 'Academy', () => {
              s.wolflast = true;
            });
          });
        } else {
          html(
            ' Wolf takes a deep breath and concludes his course with some last, well-chosen words: <br><br><em>' +
              "I hope this will awake your curiosity. Your… drive to gather more information about the unknown. And to be willing to risk a part of your life to explore and, hopefully one day, tame the world around us. I believe that we're only experiencing the dawn of human civilization on Raana. In two thousand years, this planet will be ruled by us. And by the underlying powers that drove us to that conquest. Thank you. (Appreciative nod).</em>" +
              '<br><br><strong>Your gain from Professor Wolf’s Masters: </strong><br>',
          );
          if (s.masterint <= 39) {
            text(' ');
            s.masterint += 1;
            text(' ');
            s.aca += 4;
            text(' ');
            s.tech += 1;
            text(' ');
            s.occult += 1;
            text(' ');
            t.first = 1;
            text(' ');
            t.sec = 4;
            text(' ');
            t.third = 1;
            text(' ');
            t.fourth = 0;
            text(' ');
            t.stop2 = true;
            text(' ');
          }
          if (s.masterint >= 40 && s.masterint <= 59 && t.stop2 !== true) {
            text(' ');
            s.masterint += 1;
            text(' ');
            s.aca += 5;
            text(' ');
            s.tech += 2;
            text(' ');
            s.masterwill += 1;
            text(' ');
            s.occult += 1;
            text(' ');
            t.stop2 = true;
            text(' ');
            t.first = 1;
            text(' ');
            t.sec = 5;
            text(' ');
            t.third = 2;
            text(' ');
            t.fourth = 1;
            text(' ');
          }
          if (s.masterint >= 60 && t.stop2 !== true) {
            text(' ');
            s.masterint += 3;
            text(' ');
            s.aca += 8;
            text(' ');
            s.tech += 2;
            text(' ');
            s.masterwill += 5;
            text(' ');
            s.occult += 1;
            text(' ');
            t.first = 3;
            text(' ');
            t.sec = 8;
            text(' ');
            t.third = 2;
            text(' ');
            t.fourth = 5;
            text(' ');
          }
          el('ul', {}, () => {
            el('li', {}, () => {
              text('+');
              show(t.first, '_first');
              text(' INTELLIGENCE');
            });
            el('li', {}, () => {
              text('+');
              show(t.sec, '_sec');
              text(' Academics');
            });
            el('li', {}, () => {
              text('+');
              show(t.third, '_third');
              text(' Science');
            });
            html('<li>+1 Occult</li>');
            el('li', {}, () => {
              text('+');
              show(t.fourth, '_fourth');
              text(' WILLPOWER');
            });
          });
          html(
            '<div class="storybottom"> <center> <div class="green"><strong>COURSE COMPLETED</strong></div> <br>' +
              ' <strong>Congratulations!</strong> <br> <progress id="file" value="100" max="100"> 100% </progress>' +
              ' </center> </div>',
          );
          addhours(8);
          text(' ');
          s.daycount += 80;
          text(' ');
          s.stampoints -= 20;
          text(' ');
          s.action3 = false;
          text(' ');
          s.action4 = false;
          text(' ');
          s.action5 = false;
          text(' ');
          delete s.wolflast;
          text(' ');
          t.unsetnogo = true;
          text('  ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.action6 === true) {
      text(' ');
      if (s.aca_daria === 1) {
        html(
          "<center><strong>Welcome to Daria's Science and Mathematics!</strong></center><br><em>" +
            'Drill your mind with advanced mathematical theories and open up new vistas of reality. Six lectures.</em>' +
            '<br><br>',
        );
        el('div', { class: 'row' }, () => {
          html(
            '<div class="vendorright"> <center><strong>MINIMUM GAIN</strong></center> <div class="padd70left">' +
              ' <ul> <li>+1 INTELLIGENCE</li> <li>+2 Science</li> <li>+1 Gambling</li> </ul> <br> </div> </div>',
          );
          el('div', { class: 'vendorright' }, () => {
            html('<center><strong>MAXIMUM GAIN</strong></center>');
            el('div', { class: 'padd70left' }, () => {
              el('ul', {}, () => {
                html('<li>+5 INTELLIGENCE</li><li>+8 Science</li><li>+15 Gambling</li>');
                el('li', {}, () => {
                  action('Darias Gift', () => {
                    s.history = 29;
                    popup('History');
                  });
                });
              });
              html('<br>');
            });
          });
        });
        el('div', { class: 'storybottom' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorleft padd5right' }, () => {
              el('div', { class: 'ulvendor' }, () => {
                link('Back', 'Academy', () => {
                  s.action6 = false;
                });
              });
            });
            el('div', { class: 'vendorleft padd10right' }, () => {
              el('div', { class: 'ulvendor' }, () => {
                if (s.cash >= 900) {
                  link('Begin (900$)', 'Academy', () => {
                    s.aca_daria = 2;
                    s.cash -= 900;
                  });
                } else {
                  html('<p class="ulvendorown">Begin (900$)</p>');
                }
              });
            });
          });
        });
        s.aca_daria -= 1;
      }
      text(' ');
      if (s.aca_daria === 2) {
        text(' ');
        if (s.dariafirst !== true) {
          text(' ');
          t.nogo = true;
          text(' ');
          s.dariafirst = true;
          html(
            " Only five students have found their way to Professor Daria's classroom, where a relatively young woman in her 30s greets you: <br>" +
              '<br>',
          );
          el('em', {}, () => {
            text('Welcome, ');
            if (s.masterage <= 25) {
              text('kids');
            } else {
              text('my friends');
            }
            html(
              ". Nice to see some new faces around here. I'm Professor Rachel Daria. I've been a teacher at the academy for two years. <br>" +
                '<br>' +
                " So, what's to expect from me? I can't promise anything, but with enough devotion and discipline, you five have the chance to reach into areas of your minds you never thought existed. What's the use of advanced mathematics, people ask? Except for the twelve masters in the fusion engineer guild. It's nothing you'd normally need, while trotting the streets of Ikaanos. Not even if you're a merchant or a private teacher.  <br>" +
                '<br>' +
                " People who say so don't know the true meaning of mathematics, and the powers that lie within. By mastering mathematics, you'll also master your mind. Let us begin. ",
            );
          });
          el('center', {}, () => {
            link('CONTINUE', 'Academy', () => {
              s.dariafirst = true;
            });
          });
        } else {
          html(
            " Professor Daria guides you through an arcane text book about trigonometry, geometry, and advanced algebra. It's so detailed and dreary that one student walks out from the classroom after just two hours, decreasing the remaining students to four, including you. <br>" +
              '<br>' +
              ' Your head is about to explode after another four hours of calculus and set theories, and you leave the classroom with a sigh of relief after Daria finally ends the lecture for today. <br>' +
              "<br><strong>All non-physical skills will receive a small penalty until you've slept!</strong>" +
              '<div class="storybottom"> <center> <div class="green"><strong>LECTURE ONE COMPLETED!</strong></div>' +
              ' <br> <strong>Course progress:</strong> <br> <progress id="file" value="15" max="100">' +
              ' 15% </progress> </center> </div>',
          );
          addhours(8);
          text(' ');
          s.daycount += 80;
          text(' ');
          s.stampoints -= 18;
          text(' ');
          s.action3 = false;
          text(' ');
          s.action4 = false;
          text(' ');
          s.action5 = false;
          text(' ');
          s.action6 = false;
          text(' ');
          s.action9 = false;
          text(' ');
          delete s.dariafirst;
          t.unsetnogo = true;
          text('  ');
        }
        text(' ');
      }
      text(' ');
      if (s.aca_daria === 3) {
        html(
          " You're impressed to see all the other three students returning for Daria's second day, almost thinking you'd be alone after your last mind-churning event together. One of the students is a bright, young man, not older than 22. He's the only one asking questions that's not related to guiding yourself out from a theoretical problem. <br>" +
            '<div class="tex10px"><br></div>' +
            ' The others are Frank Haas and John Roo, two jovial men in their 50s. Frank is a wealthy dilettante with obvious connections to the Mastersphere, while John is the younger brother to a storeowner in Redhaven. <br>' +
            '<div class="tex10px"><br></div>' +
            ' You get less than half an hour of introducing yourselves before Professor Daria throws you into mathematical problems that are more than twice as hard as where you left off. There\'s no mercy, and you feel a strong urge to run straight to Furry\'s tavern and just get wasted after finally leaving the classroom. <div class="storybottom">' +
            ' <center> <div class="green"><strong>LECTURE TWO COMPLETED!</strong></div> <br> <strong>' +
            'Course progress:</strong> <br> <progress id="file" value="30" max="100"> 30% </progress> </center>' +
            ' </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 20;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        s.action9 = false;
        text(' ');
        s.action6 = false;
        t.unsetnogo = true;
        text(' ');
      }
      text(' ');
      if (s.aca_daria === 4) {
        html(
          " You get a good 45 minutes with your fellow classmates before the lecture starts, and spend some time drinking coffee and talking about everything from Professor Daria's sexy legs to John Roo's brother in Redhaven. <br>" +
            '<div class="tex10px"><br></div>' +
            " Your teacher is late, but promises that you'll make up for the lost time by working harder today.  <br>" +
            '<div class="tex10px"><br></div>' +
            " It's grueling and cruel. You contemplate on just leaving your desk and never returning to this mental torture chamber, that you've even paid good money to end up in. But something makes you stay, and you try slowly to grasp all aspects of Professor Daria's intricate world of technical knowledge. <br>" +
            '<div class="tex10px"><br></div><strong>' +
            "All non-physical skills will receive a small penalty until you've slept!</strong>" +
            '<div class="storybottom"> <center> <div class="green"><strong>LECTURE THREE COMPLETED!</strong>' +
            '</div> <br> <strong>Course progress:</strong> <br> <progress id="file" value="45" max="100">' +
            ' 45% </progress> </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 20;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        s.action9 = false;
        text(' ');
        s.action6 = false;
        t.unsetnogo = true;
        text(' ');
      }
      text(' ');
      if (s.aca_daria === 5) {
        html(
          " John Roo gives you a much-needed smoke before the lecture starts, but it's not enough to keep your head from throbbing in pain after Professor Daria's synapse-churning algebra invades it. <br>" +
            '<br>' +
            " But your mind is slowly learning to cope with the massive input of advanced formulas. It's not as tiresome as before, even if it feels like your brain has run a marathon. <br>" +
            '<br>' +
            ' You leave the classroom feeling strangely at ease after today\'s lecture is over. Everything around you looks clearer. You observe the perfectly formed pillars holding up the "Stargate of Ikaanos", and marvel at the intricacy of Whitehaven\'s structural compositions after walking out through the brass gates.  <div class="storybottom">' +
            ' <center> <div class="green"><strong>LECTURE FOUR COMPLETED!</strong></div> <br> <strong>' +
            'Course progress:</strong> <br> <progress id="file" value="60" max="100"> 60% </progress> </center>' +
            ' </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 15;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        s.action9 = false;
        text(' ');
        s.action6 = false;
        t.unsetnogo = true;
        text(' ');
      }
      text(' ');
      if (s.aca_daria === 6) {
        html(
          " Today's main event is a comprehensive test that'll show if you've learned something. Professor Daria hopes that she'll be able to correct any revealed errors before the course is over by doing this now and not during your last session together. <br>" +
            '<br>' +
            " You thought you knew what mind-numbing meant after four days with Professor Daria. But this is something completely different. Your brain is practically bleeding when you return the thick batch of papers to Daria, and you almost limp out from the classroom, feeling like you're close to collapsing. <br>" +
            '<br>' +
            ' A good smoke with John Roo saves you from tripping over, and the two of you laugh and curse over the unimaginable brain-pain you never knew you could feel before signing up for this course.  <div class="storybottom">' +
            ' <center> <div class="green"><strong>LECTURE FIVE COMPLETED!</strong></div> <br> <strong>' +
            'Course progress:</strong> <br> <progress id="file" value="80" max="100"> 80% </progress> </center>' +
            ' </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 20;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        s.action9 = false;
        text(' ');
        s.action6 = false;
        t.unsetnogo = true;
        text(' ');
      }
      text(' ');
      if (s.aca_daria === 7) {
        html(
          " The end is finally here. Professor Daria sits down with each one of you, while the rest tries to solve some problems from a new text book she's mustered for this lecture. <br>" +
            '<br>',
        );
        if (s.masterint <= 39) {
          text(' ');
          s.masterint += 1;
          text(' ');
          s.tech += 2;
          text(' ');
          s.gambling += 1;
          text(' ');
          t.stop2 = true;
          text(' ');
          t.first = 1;
          text(' ');
          t.sec = 2;
          text(' ');
          t.third = 1;
          text(' ');
          t.stop2 = true;
          text(' ');
        }
        if (s.masterint >= 40 && s.masterint <= 69 && t.stop2 !== true) {
          text(' ');
          s.masterint += 3;
          text(' ');
          s.tech += 3;
          text(' ');
          s.gambling += 8;
          text(' ');
          t.stop2 = true;
          text(' ');
          t.first = 3;
          text(' ');
          t.sec = 3;
          text(' ');
          t.third = 8;
          text(' ');
        }
        if (s.masterint >= 70 && t.stop2 !== true) {
          text(' ');
          s.masterint += 5;
          text(' ');
          s.tech += 8;
          text(' ');
          s.gambling += 15;
          text(' ');
          t.first = 5;
          text(' ');
          t.sec = 8;
          text(' ');
          t.third = 15;
          text(' ');
        }
        if (s.masterint <= 39) {
          text(
            "You've failed to performed adequately and Daria is not impressed with your efforts at all. Maybe you'll be able to grasp her theories better when you grow wiser for right now, you're far away from even beginning to understand what this course has been all about.",
          );
        }
        text(' ');
        if (s.masterint >= 40 && s.masterint <= 69) {
          text(
            "You've delved deep into the mysteries of mathematics but fail to grasp everything. You have some tools to work with and they might present you with better understanding as your brain matures.",
          );
        }
        text(' ');
        if (s.masterint >= 70) {
          text("You've fully grasped the course and will leave with a fantastic set of tools, including the ability ");
          action('Darias Gift', () => {
            s.history = 29;
            popup('History');
          });
          text('.');
        }
        html("<br><br><strong>Your gain from Daria's Science and Mathematics: </strong><br>");
        el('ul', {}, () => {
          el('li', {}, () => {
            text('+');
            show(t.first, '_first');
            text(' INTELLIGENCE');
          });
          el('li', {}, () => {
            text('+');
            show(t.sec, '_sec');
            text(' Science');
          });
          el('li', {}, () => {
            text('+');
            show(t.third, '_third');
            text(' Gambling');
          });
          if (s.masterint >= 70) {
            html("<li>Daria's Gift</li>");
          }
        });
        html(
          '<div class="storybottom"> <center> <div class="green"><strong>COURSE COMPLETED</strong></div> <br>' +
            ' <strong>Congratulations!</strong> <br> <progress id="file" value="100" max="100"> 100% </progress>' +
            ' </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 20;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        s.action6 = false;
        text(' ');
        s.action9 = false;
        text(' ');
        t.unsetnogo = true;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.action9 === true) {
      text(' ');
      if (s.aca_wolf2 === 1) {
        html(
          "<center><strong>PROFESSOR WOLF'S PLANETARY STUDIES</strong></center><br><em>" +
            'An advanced course for diligent adults. Will bestow an attentive student with valuable knowledge about our planet. No refunds. No talking in class unless answering teacher.</em>' +
            '<br><br><div class="row"> <div class="vendorright"> <center><strong>MINIMUM GAIN</strong></center>' +
            ' <div class="padd70left"> <ul> <li>+4 INTELLIGENCE</li> <li>+2 Science</li> <li>+4 Academics</li>' +
            ' </ul> <br> </div> </div> <div class="vendorright"> <center><strong>MAXIMUM GAIN</strong></center>' +
            ' <div class="padd70left"> <ul> <li>+6 INTELLIGENCE</li> <li>+5 Science</li> <li>+10 Academics</li>' +
            ' </ul> <br> </div> </div> </div>',
        );
        el('div', { class: 'storybottom' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorleft padd5right' }, () => {
              el('div', { class: 'ulvendor' }, () => {
                link('Back', 'Academy', () => {
                  s.action9 = false;
                });
              });
            });
            el('div', { class: 'vendorleft padd10right' }, () => {
              el('div', { class: 'ulvendor' }, () => {
                if (s.cash >= 1200) {
                  link('Begin (1200$)', 'Academy', () => {
                    s.aca_wolf2 = 2;
                    s.cash -= 1200;
                  });
                } else {
                  html('<p class="ulvendorown">Begin (1200$)</p>');
                }
              });
            });
          });
        });
        s.aca_wolf2 -= 1;
      }
      text(' ');
      if (s.aca_wolf2 === 2) {
        text(' ');
        if (s.wolf2first !== true) {
          text(' ');
          t.nogo = true;
          text(' ');
          s.wolf2first = true;
          html(
            " There are at least 30 students outside the large oaken door leading into professor Wolf's usual lecture hall. You see a wide variety of people; upper-class dilettantes, a group of muscular men that looks more like a gang of tribal warriors than students, two loud-mouthed women in their 50s, and a bunch of the typical academy recluse clientele that's unaware of the world south of Westside Heights. <br>" +
              '<div class="tex10px"><br></div>' +
              ' Professor Wolf is unusually late, and plows through the group of students like a Juggernaut while making his way into the classroom. He gives his audience two minutes to find their seats before exclaiming:  <br>' +
              '<div class="tex10px"><br></div><em>' +
              'So… All of you would probably call yourselves knowledgeable in the Academic arts, with a good understanding about the planet that we call our home. I would probably disagree.  <br>' +
              '<div class="tex10px"><br></div>' +
              ' How many here have seen the tar pits of Haalu? How many here have traversed the deep forests beyond the Beryll Mountains? Has anyone here visited the golden beaches of Zalar? </em>' +
              '<br><br>',
          );
          el('center', {}, () => {
            link('CONTINUE', 'Academy', () => {
              s.wolf2first = true;
            });
          });
        } else {
          html(
            ' One of the brawny men raises his arm with an expression of confidence that almost startles Professor Wolf. The aged scholar looks at the young man and says: <br>' +
              '<div class="tex10px"><br></div><em>No toilet breaks! Questions after class. Understood, Hassi?</em>' +
              '<br><div class="tex10px"><br></div><strong>Brawny man:</strong> <em>' +
              "I thought it was a question, professor. The answer is yes. I've been to all those places. And I'd like…</em>" +
              '<br><div class="tex10px"><br></div><strong>Wolf:</strong> <em>' +
              'Thanks for informing the class. Now don\'t interrupt me again.</em><br><div class="tex10px"><br>' +
              '</div>' +
              ' The professor continues his class with stout determination, snapping out at students who cough too loud or scribble too hard with their pencils. You don’t get so much out from today\'s lecture other than a few names and the interesting fact that Beryll Monkeys find human females very attractive. <div class="storybottom">' +
              ' <center> <div class="green"><strong>LECTURE ONE COMPLETED!</strong></div> <br> <strong>' +
              'Course progress:</strong> <br> <progress id="file" value="15" max="100"> 15% </progress> </center>' +
              ' </div>',
          );
          addhours(8);
          text(' ');
          s.daycount += 80;
          text(' ');
          s.stampoints -= 10;
          text(' ');
          s.action3 = false;
          text(' ');
          s.action4 = false;
          text(' ');
          s.action5 = false;
          text(' ');
          s.action6 = false;
          text(' ');
          s.action9 = false;
          text(' ');
          delete s.wolf2first;
          t.unsetnogo = true;
          text('  ');
        }
        text(' ');
      }
      text(' ');
      if (s.aca_wolf2 === 3) {
        text(' ');
        if (s.wolf2first !== true) {
          text(' ');
          t.nogo = true;
          text(' ');
          s.wolf2first = true;
          html(
            ' Professor Wolf is in a better mood today and starts the lecture with a complete rundown on the Larassi Documents – a detailed diary from Professor Larassi (2399-2457), who lived with the Beryll Monkeys for 16 years.   <br>' +
              '<div class="tex10px"><br></div>' +
              " Professor Larassi stated that the monkeys have advanced social structures and a well-developed language of more than 7000 words. It's also known that the Beryll Monkeys trade gemstones with daring merchants and that they use tools and weapons to carve out bowls and defend their tribes against monstrous lizards. Professor Wolf uses these facts to elucidate the importance of further studies of these creatures – as they hold the answers to many of Raana's secrets. <br>" +
              '<div class="tex10px"><br></div>' +
              " There is in fact one known human settlement of forest dwellers that co-exists with a monkey tribe deep inside the forest of Celior. This unholy alliance between humans and monkeys have made several coordinated attacks against Cyker's ethanol-driven forest harvesters and even raided Second-Wave-ranches south of Prometheus Lake. <br>" +
              '<br>',
          );
          el('center', {}, () => {
            link('CONTINUE', 'Academy', () => {
              s.wolf2first = true;
            });
          });
        } else {
          html(
            ' <strong>Wolf: </strong><em>' +
              "And it's really sad. These attacks, against a Great House who'd like nothing more than to deforest the entire continent, have demonized the Beryll Monkeys. Yes, some alpha males take human girls as their slaves, I've heard those rumors, and they're probably true. But why should that stop us from making a formal alliance with an alien race that might actually be intelligent?</em>" +
              '<br><br>' +
              ' Professor Wolf continues by teaching his students some words in the beryllian language. "Tho-ko" means <em>' +
              'friend/ally</em>, "Tehe-vara" means <em>furless girl</em>' +
              ' (a word for human females), and "Woha" means <em>hello</em>. <br><br><strong>Wolf: </strong><em>' +
              "That's it for today. Next lecture will take us to Haalu. Be prepared. It's not for the faint-hearted.</em>" +
              '<div class="storybottom"> <center> <div class="green"><strong>LECTURE TWO COMPLETED!</strong></div>' +
              ' <br> <strong>Course progress:</strong> <br> <progress id="file" value="30" max="100">' +
              ' 30% </progress> </center> </div>',
          );
          addhours(8);
          text(' ');
          s.daycount += 80;
          text(' ');
          s.stampoints -= 8;
          text(' ');
          s.action3 = false;
          text(' ');
          s.action4 = false;
          text(' ');
          s.action5 = false;
          text(' ');
          s.action9 = false;
          text(' ');
          s.action6 = false;
          t.unsetnogo = true;
          text(' ');
          delete s.wolf2first;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.aca_wolf2 === 4) {
        text(' ');
        if (s.wolf2first !== true) {
          text(' ');
          t.nogo = true;
          text(' ');
          s.wolf2first = true;
          html(
            ' Professor Wolf has decorated the lecture room with a large number of maps that overwhelm the students with their intricacy as they walk in and place themselves at the tables. <br>' +
              '<div class="tex10px"><br></div><strong>Wolf: </strong><em>' +
              'Welcome. I hope you\'ve slept well. This will be a long day. <br><div class="tex10px"><br></div>' +
              " So. Haalu. The promised land. A plateau rich with natural resources. Especially the one thing Ikaanos is desperately in need of. Oil. We've been unable to reverse-engineer fusion-powered vehicles, and having to go back to combustion engines has proven to be much more complicated than one could imagine. Sure, House Teresto have made a fortune selling their ethanol-powered 25bhp HexaStar engine that now propels wealthy merchant wagons and the concrete crawlers from Westside Assembly Plant.  <br>" +
              '<div class="tex10px"><br></div>' +
              ' But the HexaStar and other similar engines still rely on motor oil as lubrication. Oil is also a viable source of electric energy once our Fusion Plants cease to function. <br>' +
              '<div class="tex10px"><br></div> The answer is Haalu.  </em><br>',
          );
          el('center', {}, () => {
            link('CONTINUE', 'Academy', () => {
              s.wolf2first = true;
            });
          });
        } else {
          html(
            ' Professor Wolf continues his lecture by focusing on an old pre-severance map detailing the entire 10,000sq mile Haaluian Plateau, where he points out several important places. <br>' +
              '<div class="tex7px"><br></div> The <em>Degosa tar pit</em>' +
              ' is famous for the Haalu incident in 2488, when 120 space marines were sent in to destroy a large tar snake dubbed "The Degosa Demon". They failed miserably and the 500-foot serpent pulled over 70 marines into the depths of its dark abode. Those who survived came back changed. Most rejected the call to go back into service even if refusal to guard the Spheremasters equals a death sentence, if you had taken the space marine oath. <br>' +
              '<div class="tex7px"><br></div>' +
              ' The Zalarian Forest is a beautiful temperate rainforest where many plants carry a strange opal-black taint, believed to be caused by the microscopic minerals that soak the Haaluian earth. This forest is home to a group of outcast forest-dwellers who say that "singing Haalu\'s chants" protects them from the "thousand-eyed creature" living inside the plateau. <br>' +
              '<div class="tex7px"><br></div><div class="storybottom"> <center> <div class="green"><strong>' +
              'LECTURE THREE COMPLETED!</strong></div> <br> <strong>Course progress:</strong> <br>' +
              ' <progress id="file" value="45" max="100"> 45% </progress> </center> </div>',
          );
          addhours(8);
          text(' ');
          s.daycount += 80;
          text(' ');
          s.stampoints -= 11;
          text(' ');
          s.action3 = false;
          text(' ');
          s.action4 = false;
          text(' ');
          s.action5 = false;
          text(' ');
          s.action9 = false;
          text(' ');
          s.action6 = false;
          t.unsetnogo = true;
          text(' ');
          delete s.wolf2first;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.aca_wolf2 === 5) {
        text(' ');
        if (s.wolf2first !== true) {
          text(' ');
          t.nogo = true;
          text(' ');
          s.wolf2first = true;
          html(
            " It's group work today. Professor Wolf tasks the students with collecting information on a specific part of Haalu and then reveal their findings in front of the class. <br>" +
              '<div class="tex7px"><br></div>' +
              " You happen to end up together with the three brawny young men, who've been sitting like hawks down in one corner for the entire course.  <br>" +
              '<div class="tex7px"><br></div>' +
              ' They embrace you with a warm comradery right away, however, and the four of you discuss silently about Professor Wolf, the other students, the city of Ikaanos, and the world outside. <br>' +
              '<div class="tex7px"><br></div>' +
              " The three men all hail from upper-class families and move around like true gentlemen. They look dashing with sideswept hairs, 500-dollar suits, and a muscular perfection that would be the awe of even the strongest space marine. The oldest of the three, Bryant, probably in his early 30s, says after you've finished introducing yourselves: <br>" +
              '<div class="tex7px"><br></div><em>' +
              "Let's move to the library, shall we? And pick up a latte at the cafeteria? I feel my brain needs another shot.</em>",
          );
          el('center', {}, () => {
            link('CONTINUE', 'QuestRoom', () => {
              s.questgo = 14;
              s.adpos = 0;
              s.adpos2 = 0;
              s.adpos3 = 0;
            });
          });
        } else {
          html(
            " After spending a couple of hours at the great library, your group heads back to Professor Wolf's classroom. And you're forced to take a step back as your newfound friends dominate the scene when it's your turn to present your findings. <br>" +
              '<div class="tex7px"><br></div>' +
              " The audience, including Professor Wolf, are flabbergasted by their funny, yet formal, presentation; that mixes, in a gentleman's way, lighthearted humor with the know-how of a true scholar. And it doesn’t matter that your choice of subject – trade routes between the Kingdom of David and Ikaanos – is rather dull. People laugh and marvel as the three men talk about merchant alliances with the forest dwellers, how dreary the two-week journey between Ikaanos and New Eden is, and that the only light on the road is the 200-year-old Rosie's Tavern that's turned into an important jungle fortress, claiming its own independence. <br>" +
              '<div class="tex7px"><br></div>' +
              ' Even Professor Wolf claps his hands after your presentation is finished. <div class="storybottom">' +
              ' <center> <div class="green"><strong>LECTURE FOUR COMPLETED!</strong></div> <br> <strong>' +
              'Course progress:</strong> <br> <progress id="file" value="60" max="100"> 80% </progress> </center>' +
              ' </div>',
          );
          addhours(8);
          text(' ');
          s.daycount += 80;
          text(' ');
          s.stampoints -= 8;
          text(' ');
          s.action3 = false;
          text(' ');
          s.action4 = false;
          text(' ');
          s.action5 = false;
          text(' ');
          s.action9 = false;
          text(' ');
          s.action6 = false;
          t.unsetnogo = true;
          text(' ');
          delete s.wolf2first;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.aca_wolf2 === 6) {
        text(' ');
        if (s.wolf2first !== true) {
          text(' ');
          t.nogo = true;
          text(' ');
          s.wolf2first = true;
          html(
            " Today's lecture moves the focus away from places that are considered traversed by men. Professor Wolf marvels his students with anecdotes from distant places and details about things that sounds more like a fairytale than real life. <br>" +
              '<div class="tex7px"><br></div>' +
              ' Did you know that the farthest human settlement on the Irendorian continent, Fort Goloka, demands a taxing three-month ride from Ikaanos? Some merchants make that journey along the coastline, guarded by small armies of freebooters, as Fort Goloka produces precious gemstones. <br>' +
              '<div class="tex7px"><br></div>' +
              " Did you know that there's a completely mapped continent to the west, called Gandaria, that once housed over 10,000 humans in five different settlements? Most humans perished or fled to Ikaanos after The Severance, but some are rumored to remain, hidden inside the massive forests that cover an area the size of old North America. Those who returned to Ikaanos, called <em>" +
              'Gandarians</em>' +
              ', kept their traditions and their legacy for several generations. Families ending their last names with -assi are still considered pureblooded Gandarians today. <br>' +
              '<br>',
          );
          el('center', {}, () => {
            link('CONTINUE', 'Academy', () => {
              s.wolf2first = true;
            });
          });
        } else {
          html(
            " The last half of Professor Wolf's session focuses on Gandarian history. A lot happened during the 62 years humans occupied this continent, and the first (and only pre-severance) war on Raana actually took place on Gandaria in 2277 when the townships of Waldingen and Weitblick quarreled over mining rights. <br>" +
              '<br> Something Professor Wolf finds particularly interesting is the thesis of the <em>' +
              'Illarian Race</em>' +
              '. Gandarians who returned to Ikaanos after the severance were certain they shared the continent with a sentient and intelligent humanoid race that had built large cities in deep caverns underneath the ground. Most scientists today have debunked this theory, implying that it\'s either sightings of a criminal gang after the war in 2277, or some form of ape creature similar to the Beryll Monkeys on the Irendorian continent.   <div class="storybottom">' +
              ' <center> <div class="green"><strong>LECTURE FIVE COMPLETED!</strong></div> <br> <strong>' +
              'Course progress:</strong> <br> <progress id="file" value="80" max="100"> 60% </progress> </center>' +
              ' </div>',
          );
          addhours(8);
          text(' ');
          s.daycount += 80;
          text(' ');
          s.stampoints -= 13;
          text(' ');
          s.action3 = false;
          text(' ');
          s.action4 = false;
          text(' ');
          s.action5 = false;
          text(' ');
          s.action9 = false;
          text(' ');
          s.action6 = false;
          t.unsetnogo = true;
          text(' ');
          delete s.wolf2first;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.aca_wolf2 === 7) {
        html(
          " Your final day brings the students home again after a marvelous journey across two continents. Professor Wolf gives a short lecture on The Explorer's Guild's achievements and how they're still mapping and exploring lost parts of Raana today.   <br>" +
            '<div class="tex7px"><br></div>' +
            " Without the Explorer's Guild, and the Academy, there would be no institution to guard the legacy from Earth, and no organized library over the discoveries on Irendoria and other places. <br>" +
            '<div class="tex7px"><br></div><strong>Wolf:</strong> <em>' +
            'We humans would be hard to distinguish from Beryll Monkeys. Those words are probably my most important lesson in this entire course. Thank you.</em>',
        );
        if (s.masterint <= 39) {
          text(' ');
          t.stop2 = true;
          text(' ');
          s.masterint += 5;
          text(' ');
          s.tech += 2;
          text(' ');
          s.aca += 4;
          text(' ');
          t.first = 5;
          text(' ');
          t.sec = 2;
          text(' ');
          t.third = 4;
          text(' ');
        }
        if (s.masterint >= 40 && s.masterint <= 59 && t.stop2 !== true) {
          text(' ');
          s.masterint += 4;
          text(' ');
          s.tech += 3;
          text(' ');
          s.aca += 8;
          text(' ');
          t.first = 4;
          text(' ');
          t.sec = 3;
          text(' ');
          t.third = 8;
          text(' ');
          t.stop2 = true;
          text(' ');
        }
        if (s.masterint >= 60 && t.stop2 !== true) {
          text(' ');
          s.masterint += 6;
          text(' ');
          s.tech += 5;
          text(' ');
          s.aca += 10;
          text(' ');
          t.first = 6;
          text(' ');
          t.sec = 5;
          text(' ');
          t.third = 10;
          text(' ');
        }
        html("<br><br><strong>Your gain from Wolf's Planetary Studies: </strong><br>");
        el('ul', {}, () => {
          el('li', {}, () => {
            text('+');
            show(t.first, '_first');
            text(' INTELLIGENCE');
          });
          el('li', {}, () => {
            text('+');
            show(t.sec, '_sec');
            text(' Science');
          });
          el('li', {}, () => {
            text('+');
            show(t.third, '_third');
            text(' Academics');
          });
        });
        html(
          '<div class="storybottom"> <center> <div class="green"><strong>COURSE COMPLETED</strong></div> <br>' +
            ' <strong>Congratulations!</strong> <br> <progress id="file" value="100" max="100"> 100% </progress>' +
            ' </center> </div>',
        );
        addhours(8);
        text(' ');
        s.daycount += 80;
        text(' ');
        s.stampoints -= 10;
        text(' ');
        s.action3 = false;
        text(' ');
        s.action4 = false;
        text(' ');
        s.action5 = false;
        text(' ');
        s.action6 = false;
        text(' ');
        s.action9 = false;
        text(' ');
        t.unsetnogo = true;
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (s.action3 === true) {
    text(' ');
    if (s.program === 0) {
      t.okaygo = true;
    }
    text(' ');
    if (t.isinmenu === true && t.program === 0) {
      t.okaygo = true;
    }
    text(' ');
    if (t.okaygo === true && s.event1 === true) {
      text(' ');
      t.nogo = true;
      text(' ');
      if (s.action10 === true) {
        html(
          '<center><strong>SCIENCE AND HARDWARE</strong></center><div class="tex8px"><br></div>' +
            " A five-year program that trains Ikaanos' future engineers. The SAH, as it's called, delves into everything from natural history to advanced computers and Grid navigation.  <br>" +
            '<br><div class="row"> <div class="vendorleft left"> <center><strong>DAILY GAIN CHANCE</strong>' +
            '</center> <div class="padd70left"> <ul> <li><strong>Science:</strong> 10% </li> <li><strong>' +
            'Academics:</strong> 8% </li> <li><strong>Discipline:</strong> 5% </li> <li><strong>' +
            'INTELLIGENCE:</strong> 5% </li> <li><strong>WILLPOWER:</strong> 3% </li> <li><strong>' +
            'Influence: </strong> +2/day </li> </ul> </div> </div> <div class="vendorleft left"> <center><strong>' +
            'OTHER NOTES</strong></center> <div class="padd70left"> <ul> <li><strong>Schedule:</strong>' +
            ' 9am-4pm</li> <li><strong>Stamina loss:</strong> -10 </li> </ul> </div> <br><div class="tex5px"><br>' +
            '</div> <center><strong>HEAD PROFESSOR</strong><br> Obaar Walker </center> </div> </div>',
        );
        t.costm = '(60$/day)';
      }
      text(' ');
      if (s.action11 === true) {
        html(
          '<center><strong>HISTORY AND ANTHROPOLOGY</strong></center><div class="tex8px"><br></div>' +
            " A three-year program that offers a complete understanding of Earth's history, Raanic history, and a thorough overview of life and events on other planets before the severance.  <br>" +
            '<br><div class="row"> <div class="vendorleft left"> <center><strong>DAILY GAIN CHANCE</strong>' +
            '</center> <div class="padd70left"> <ul> <li><strong>Academics:</strong> 12% </li> <li><strong>' +
            'Science:</strong> 5% </li> <li><strong>Discipline:</strong> 5% </li> <li><strong>' +
            'INTELLIGENCE:</strong> 7% </li> <li><strong>WILLPOWER:</strong> 2% </li> <li><strong>' +
            'Influence: </strong> +2/day </li> </ul> </div> </div> <div class="vendorleft left"> <center><strong>' +
            'OTHER NOTES</strong></center> <div class="padd70left"> <ul> <li><strong>Schedule:</strong>' +
            ' 9am-4pm</li> <li><strong>Stamina loss:</strong> -10 </li> </ul> </div> <br> <center><strong>' +
            'HEAD PROFESSOR</strong><br> Nadarian Wolf </center> </div> </div>',
        );
        t.costm = '(60$/day)';
      }
      text(' ');
      if (s.action12 === true) {
        html(
          '<center><strong>ADMINISTRATION AND DOMESTIC ART</strong></center><div class="tex8px"><br></div>' +
            ' A three-year program that offers the students a thorough understanding of household economy, gastronomy, and maid services.  <br>' +
            '<br><div class="row"> <div class="vendorleft left"> <center><strong>DAILY GAIN CHANCE</strong>' +
            '</center> <div class="padd70left"> <ul> <li><strong>Domestic:</strong> 12% </li> <li><strong>' +
            'Gardening:</strong> 8% </li> <li><strong>Discipline:</strong> 8% </li> <li><strong>' +
            'INTELLIGENCE:</strong> 2% </li> <li><strong>Influence: </strong> +2/day </li> </ul> </div> </div>' +
            ' <div class="vendorleft left"> <center><strong>OTHER NOTES</strong></center>' +
            ' <div class="padd70left"> <ul> <li><strong>Schedule:</strong> 9am-4pm</li> <li><strong>' +
            'Stamina loss:</strong> -10 </li> </ul> </div> <br><br> <center><strong>HEAD PROFESSOR</strong><br>' +
            ' Theresa Vimaar </center> </div> </div>',
        );
        t.costm = '(60$/day)';
      }
      text(' ');
      if (s.action13 === true) {
        html(
          '<center><strong>GYMNASTICS AND PERFORMANCE</strong></center><div class="tex8px"><br></div>' +
            " A three-year program that molds the student's body into chiseled perfection. Has trained some of Raana's most famous artists. <br>" +
            '<br><div class="row"> <div class="vendorleft left"> <center><strong>DAILY GAIN CHANCE</strong>' +
            '</center> <div class="padd70left"> <ul> <li><strong>Acrobatics:</strong> 10% </li> <li><strong>' +
            'Dancing:</strong> 8% </li> <li><strong>Discipline:</strong> 12% </li> <li><strong>' +
            'DEXTERITY:</strong> 10% </li> <li><strong>STRENGTH:</strong> 4% </li> <li><strong>' +
            'Influence: </strong> +2/day </li> </ul> </div> </div> <div class="vendorleft left"> <center><strong>' +
            'OTHER NOTES</strong></center> <div class="padd70left"> <ul> <li><strong>Schedule:</strong>' +
            ' 9am-4pm</li> <li><strong>Stamina loss:</strong> -25 </li> <li><div class="red">Injury risk</div>' +
            '</li> <li><div class="red">Risk (other)</div></li> </ul> </div> <br> <center><strong>' +
            'HEAD PROFESSOR</strong><br> Geoffrey Dolme </center> </div> </div>',
        );
        t.costm = '($80/day)';
      }
      text(' ');
      if (t.isinmenu !== true) {
        el('div', { class: 'storybottom ulvendor' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorleft padd5right' }, () => {
              link('Back', 'Academy', () => {
                s.event1 = false;
              });
            });
            el('div', { class: 'vendorleft padd10right' }, () => {
              if (s.action10 === true) {
                text(' ');
                link(
                  () => show('Apply ' + t.costm, '"Apply " +_costm'),
                  'Academy',
                  () => {
                    s.program = 1;
                    s.dayblock = 6;
                    s.event1 = false;
                  },
                );
                text(' ');
              }
              text(' ');
              if (s.action11 === true) {
                text(' ');
                link(
                  () => show('Apply ' + t.costm, '"Apply " +_costm'),
                  'Academy',
                  () => {
                    s.program = 2;
                    s.dayblock = 6;
                    s.event1 = false;
                  },
                );
                text(' ');
              }
              text(' ');
              if (s.action12 === true) {
                text(' ');
                link(
                  () => show('Apply ' + t.costm, '"Apply " +_costm'),
                  'Academy',
                  () => {
                    s.program = 3;
                    s.dayblock = 6;
                    s.event1 = false;
                  },
                );
                text(' ');
              }
              text(' ');
              if (s.action13 === true) {
                text(' ');
                link(
                  () => show('Apply ' + t.costm, '"Apply " +_costm'),
                  'Academy',
                  () => {
                    s.program = 4;
                    s.dayblock = 6;
                    s.event1 = false;
                  },
                );
                text(' ');
              }
            });
          });
        });
      }
      text(' ');
      s.action10 = false;
      text(' ');
      s.action11 = false;
      text(' ');
      s.action12 = false;
      text(' ');
      s.action13 = false;
      text('  ');
    }
    text(' ');
    if (s.teacher === 0 && s.event2 === true) {
      text(' ');
      if (s.action10b === true) {
        html('<center><strong>ACADEMICS LECTURER ASSIGNMENT</strong></center><div class="tex8px"><br></div>');
        show(s.girlname, '$girlname');
        html(
          " will work as a lecturer that holds daily classes and fills in for the professors. She'll also act as a classroom assistant. <br>" +
            '<br><div class="row"> <div class="vendorleft left"> <center><strong>DAILY GAINS</strong></center>' +
            ' <div class="padd70left"> <ul> <li><strong>Discipline:</strong> 1.0% </li> <li><strong>' +
            'INTELLIGENCE:</strong> 2.0% </li> <li><strong>WILLPOWER:</strong> 4.0% </li> <li><strong>' +
            'Income: </strong> 40$ </li> </ul> </div> </div> <div class="vendorleft left"> <center><strong>' +
            'OTHER NOTES</strong></center> <div class="padd70left"> <ul> <li><strong>Schedule:</strong>' +
            ' 9am-4pm</li> <li><strong>Stamina loss:</strong> 20% </li> </ul> </div> <br> <center><strong>' +
            'HEAD PROFESSOR</strong><br> Nadarian Wolf </center> </div> </div>',
        );
      }
      text(' ');
      if (s.action11b === true) {
        html('<center><strong>SCIENCE LECTURER (SAH)</strong></center><div class="tex8px"><br></div>');
        show(s.girlname, '$girlname');
        html(
          ' will work as a lecturer within the SAH department. Her daily chores include preparing for advanced computer classes, monitoring computers, and jumping in for professors.  <br>' +
            '<br><div class="row"> <div class="vendorleft left"> <center><strong>DAILY GAINS</strong></center>' +
            ' <div class="padd70left"> <ul> <li><strong>Science:</strong> 1.0% </li> <li><strong>' +
            'INTELLIGENCE:</strong> 2.0% </li> <li><strong>WILLPOWER:</strong> 3.0% </li> <li><strong>' +
            'Income: </strong> 40$ </li> </ul> </div> </div> <div class="vendorleft left"> <center><strong>' +
            'OTHER NOTES</strong></center> <div class="padd70left"> <ul> <li><strong>Schedule:</strong>' +
            ' 9am-4pm</li> <li><strong>Stamina loss:</strong> 20% </li> </ul> </div> <br> <center><strong>' +
            'HEAD PROFESSOR</strong><br> Dalmar Cornell </center> </div> </div>',
        );
      }
      text(' ');
      if (s.action12b === true) {
        html('<center><strong>ACADEMICS PROFESSOR</strong></center><div class="tex8px"><br></div>');
        show(s.girlname, '$girlname');
        html(
          " will earn a professor's assignment and teach classes as a master lecturer in history, geography, and natural history.  <br>" +
            '<br><div class="row"> <div class="vendorleft left"> <center><strong>DAILY GAINS</strong></center>' +
            ' <div class="padd70left"> <ul> <li><strong>Discipline:</strong> 1.0% </li> <li><strong>' +
            'INTELLIGENCE:</strong> 3.0% </li> <li><strong>WILLPOWER:</strong> 8.0% </li> <li><strong>' +
            'Income: </strong> 90$ </li> <li><strong>Influence: </strong> +4/day </li> </ul> </div> </div>' +
            ' <div class="vendorleft left"> <center><strong>OTHER NOTES</strong></center>' +
            ' <div class="padd70left"> <ul> <li><strong>Schedule:</strong> 9am-4pm</li> <li><strong>' +
            'Stamina loss:</strong> 20% </li> </ul> </div> <br> <center><strong>HEAD PROFESSOR</strong><br>' +
            ' Nadarian Wolf </center> </div> </div>',
        );
      }
      text(' ');
      if (s.action13b === true) {
        html('<center><strong>SCIENCE PROFESSOR</strong></center><div class="tex8px"><br></div>');
        show(s.girlname, '$girlname');
        html(
          " will work as a master lecturer withing the SAH department. She'll hold classes, handle computers, and sit in the SAH council. <br>" +
            '<br><div class="row"> <div class="vendorleft left"> <center><strong>DAILY GAINS</strong></center>' +
            ' <div class="padd70left"> <ul> <li><strong>Discipline:</strong> 2.0% </li> <li><strong>' +
            'INTELLIGENCE:</strong> 4.0% </li> <li><strong>WILLPOWER:</strong> 10.0% </li> <li><strong>' +
            'Income: </strong> 110$ </li> <li><strong>Influence: </strong> +4/day </li> </ul> </div> </div>' +
            ' <div class="vendorleft left"> <center><strong>OTHER NOTES</strong></center>' +
            ' <div class="padd70left"> <ul> <li><strong>Schedule:</strong> 9am-4pm</li> <li><strong>' +
            'Stamina loss:</strong> 30% </li> </ul> </div> <br> <center><strong>HEAD PROFESSOR</strong><br>' +
            ' Obaar Walker </center> </div> </div>',
        );
      }
      text(' ');
      if (t.isinmenu !== true) {
        el('div', { class: 'storybottom ulvendor' }, () => {
          el('div', { class: 'row' }, () => {
            el('div', { class: 'vendorleft padd5right' }, () => {
              link('Back', 'Academy', () => {
                s.event2 = false;
              });
            });
            el('div', { class: 'vendorleft padd10right' }, () => {
              if (s.action10b === true) {
                text(' ');
                link('Apply', 'Academy', () => {
                  s.teacher = 1;
                  s.dayblock = 7;
                  s.event2 = false;
                });
                text(' ');
              }
              text(' ');
              if (s.action11b === true) {
                text(' ');
                link('Apply', 'Academy', () => {
                  s.teacher = 2;
                  s.dayblock = 7;
                  s.event2 = false;
                });
                text(' ');
              }
              text(' ');
              if (s.action12b === true) {
                text(' ');
                link('Apply', 'Academy', () => {
                  s.teacher = 3;
                  s.dayblock = 7;
                  s.event2 = false;
                });
                text(' ');
              }
              text(' ');
              if (s.action13b === true) {
                text(' ');
                link('Apply', 'Academy', () => {
                  s.teacher = 4;
                  s.dayblock = 7;
                  s.event2 = false;
                });
                text(' ');
              }
            });
          });
        });
      }
      text(' ');
      t.nogo = true;
      text(' ');
      s.action10b = false;
      text(' ');
      s.action11b = false;
      text(' ');
      s.action12b = false;
      text(' ');
      delete s.action13b;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.action8 === true) {
    text(' ');
    if (s.action8 === true && s.event === 0 && s.quest_oldone !== 12) {
      html(
        " The teachers can often be found up on the third floor when they're not busy with lectures.<br><br>" +
          ' Who did you want to speak to? ',
      );
    }
    text(' ');
    if (s.event === 1) {
      text(' What do you want to ask Professor Wolf about? ');
    }
    text(' ');
    if (s.event === 11) {
      text(' ');
      if (s.quest_oldone === 6) {
        text(' ');
        t.nogo = true;
        text(' ');
        t.gowolf = true;
        html(
          ' You catch Professor Wolf in a glass hallway that overlooks the backside of the Academy. He looks irritated and stressed.<br>' +
            '<br><strong>You: </strong> <em>Excuse me, professor. I have a question.</em><br><br>',
        );
        if (s.background === 102) {
          text('Mr. Wolf snaps out of his troubled gaze when he notices your presence. ');
        } else {
          text("Mr. Wolf looks at you as if you're a janitor that's standing in his way. ");
        }
        html('<br><br><strong>Wolf: </strong>');
        el('em', {}, () => {
          if (s.background !== 102) {
            text('By the… Oh, yes, one of my students. ');
            if (s.aca_work >= 1) {
              text('And colleague. ');
            }
            text(' What do you want?');
          } else {
            text('Oh, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. How can I help you?');
          }
        });
        html(
          "<br><br> You show him the pentacle that's hiding in your pocket and say: <br><br><em>" +
            'You don’t happen to know what this is? </em><br><br><strong>Mr. Wolf: </strong><em>' +
            'Ehm, no, not really. Market knick-knacks? Where did you get it? </em> ',
        );
      } else {
        text(' You bring the pentacle in front of Nadarian Wolf again. ');
      }
      text(' ');
    }
    text(' ');
    if (s.event === 13) {
      text(' ');
      t.nogo = true;
      text(' ');
      t.gowolf = true;
      html(
        ' <strong>You: </strong><em>' +
          "I know about the whispering darkness from Raana's depths and how it tries to devour the souls of humans. And I know that this pentacle protects a wearer from these powers. So no, it's not market knick-knacks.</em>" +
          '<br><br><strong>Wolf: </strong>',
      );
      el('em', {}, () => {
        if (s.background !== 102) {
          text(
            "I… I… Where… Where did you get that? You sound like a mad man, standing here saying such nonsense. Now, answer me, fool, who gave you that pentacle? Answer me or I'll see that you'll face dire consequences.",
          );
        } else {
          text('Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ", I'm sorry, have you… just emerged from a felani mushroom session? All this sounds very… Odd. Coming from a man of your status. And please skip the theatrical act.",
          );
        }
      });
      text(' ');
    }
    text(' ');
    if (s.event === 14) {
      text(' ');
      t.gowolf = true;
      html(
        ' <strong>You: </strong><em>' +
          "No, you answer me! Tell me the truth, professor. I just fought a charred monster underneath Professor Leclerc's mansion. I saw it. I saw the horror with my own eyes.</em>" +
          '<br><br>' +
          ' Professor Wolf sighs and pulls you into a secluded alcove where he says in a quiet but still very irritated voice: <br>' +
          '<br>',
      );
      el('em', {}, () => {
        text(
          "Alright. You don’t have to be so loud. I'm warning you. This is not something you should pay any more attention to. ",
        );
        if (s.background !== 102) {
          text('Understood? I don’t think you can handle the madness that looms inside the answer you seek.');
        } else {
          text('I urge you, Sir, not even you could handle the madness that looms inside the answer you seek.');
        }
        html(
          " It would be best if you gave that necklace to me. I can even pay for it. 1,000 dollars. Just give it to me and forget all about it. If you keep the pentacle, it might attract powers or people that'll eventually rip you to pieces. <br>" +
            "<br> If you can't decide, give it all a good thought tonight. But don’t wait too long.  ",
        );
      });
      text(' ');
      s.quest_oldone = 9;
      text(' ');
    }
    text(' ');
    if (s.event === 15) {
      text(' ');
      t.gowolf = true;
      html(
        ' <strong>You: </strong><em>' +
          "I'm sorry if I've upset you. I… I guess it's none of my business to ask such questions.</em><br><br>" +
          ' Professor Wolf sighs and softens his strong facial features somewhat before saying: <br><br>',
      );
      el('em', {}, () => {
        html(
          "I'll buy it from you. I know several people who collect items like these. I'll give you 1000 Raanic dollars for it. Right now, or later, if you want to think it over. Just come back to me after you've made up your mind. <br>" +
            '<br> Now, I have a lecture coming up in 30 minutes. I need to hurry. ',
        );
        if (s.background === 102) {
          text('Good day, Sir.');
        }
        text(' ');
      });
      text(' ');
      s.quest_oldone = 9;
      text(' ');
    }
    text(' ');
    if (s.quest_oldone === 12) {
      text(' ');
      t.gowolf = true;
      html(
        " You hand over the pentacle to Professor Wolf, thus ending your part in this terrible story that you've just unfolded. <br>" +
          '<br><strong>Wolf: </strong>',
      );
      el('em', {}, () => {
        if (s.background !== 102) {
          text(
            "Wise choice. Here's your money. Now go live your ordinary, peaceful life and forget all about the incident that made you come into possession of this… odd artifact.",
          );
        } else {
          text(
            "A very good choice, Professor. This is best for everyone involved. Trust me. So, what's happening this week? Up for a quick sherry and a chat in the ebony tower after tomorrow's class?",
          );
        }
        text(' ');
      });
      html('<br><br>');
      t.reward = 1000;
      include('MissionComp');
      text(' ');
      s.ownpentacle -= 1;
      text(' ');
      delete s.quest_oldone;
      text(' ');
    }
    text(' ');
    if (s.yidtalk === true) {
      text(' ');
      t.gowolf = true;
      text(' ');
      if (s.event === 76) {
        html(
          ' After implying that you want to discuss a private and very important matter with Professor Wolf, the esteemed socialite invites you to his office for a sit-down. His polite manners are more like a performance act, however, as he seems both stressed an irritated that someone has pulled him out from his daily routine. <br>' +
            '<br>' +
            ' He looks like a trophy hunter sitting at his haalwood desk, walls adorned with fossilized bones, tribalist artifacts and Beryll Monkey skulls. <br>' +
            '<br><strong>Wolf: </strong>',
        );
        el('em', {}, () => {
          if (s.quest_oldone >= 9 || s.ownpentacle === 0) {
            text("So, it's you again. ");
            if (s.background !== 102) {
              text('My little prowler friend. What do you want this time?');
            } else {
              text('My dear Professor and Prowler initiate. How may I service you?');
            }
          } else {
            if (s.aca_work >= 1) {
              text('Professor ');
              show(s.pcLastName, '$pcLastName');
              text(', how can I help you? Did you want to discuss something?');
            } else {
              if (s.aca_wolf >= 3) {
                text(
                  "It's you… One of my students. If you have questions, I'll resolve them in the classroom. Understood?",
                );
                t.raise = true;
              } else {
                text("So, you asked for me? Make it quick. I'm a busy man.");
              }
            }
          }
        });
        text(' ');
        if (t.raise === true) {
          html('<br><br> Professor Wolf stands up and motions you toward the door. ');
          s.raised = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.event === 16) {
        html(' <strong>You: </strong>');
        el('em', {}, () => {
          text('"');
          if (s.raised === true) {
            text('Hey, Professor. This has nothing to do with your course. Just hear me out, okay?');
          } else {
            text(
              'I found something during one of my… scientific expeditions. A book, belonging to Fredrik Amber. I think you know who he was?',
            );
          }
          text('"');
        });
        html(
          '<br><br>' +
            " You tell every detail about your journey down to the caverns underneath Kasey's Park, your encounter with the hoard of monsters, and the decomposed corpse carrying Fredrik Amber's notes. ",
        );
        delete s.raised;
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
      }
      text(' ');
      if (s.event === 17) {
        html(' <strong>You: </strong>');
        el('em', {}, () => {
          text('"');
          if (s.raised === true) {
            text(
              "No, that's not why I'm here. I stumbled upon a book that I think belonged to one of your students. Frederik Amber? Is he familiar to you?",
            );
          } else {
            text("Yes, I stumbled upon one of your student's old books. Fredrik Amber. Does that name ring a bell?");
          }
          text(" It was for sale at a travelling vendor's tend down in Kasey's Park. Pure luck I got my hands on it!");
        });
        text('" ');
        s.discr = true;
        text(' ');
        delete s.raised;
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
      }
      text(' ');
      if (s.event === 16) {
        html(
          '<br><br>' +
            ' Professor Wolf takes the book and lets his eyes wander over its pages for a couple of minutes. After a moment of complete silence, the professor looks up at you again and says: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text(
            '"How… Unfortunate. He was an aspiring lector at our esteemed Academy, out on a venture to… collect samples. I wonder what happened. He just disappeared. We will get someone to fetch his body. Thank you for reporting this',
          );
          if (s.aca_work >= 1) {
            text(', Professor');
          }
          text('. Anything else you had in mind?"');
        });
        text(' ');
        s.event = 73;
        text(' ');
      }
      text(' ');
      if (s.event === 17) {
        html(
          '<br><br>' +
            ' Professor Wolf takes the book and eyes through it in complete silence for a couple of minutes before looking up at you: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text(
            '"Mr. Amber disappeared from or Academy about a year ago. This might shed some light on what really happened. Thanks for letting us know',
          );
          if (s.aca_work >= 1) {
            text(', Professor');
          }
          text('! I\'ll notify the faculty right away."');
        });
        text(' ');
        s.event = 73;
        text(' ');
      }
      text(' ');
      if (s.event === 74) {
        html(' <strong>You: </strong>');
        el('em', {}, () => {
          text('"What\'s really going on below the streets of Ikaanos, Professor? ');
          if (s.discr === true) {
            text("I've read the book of course. That's how I spotted your name. The contents bothers me to be honest.");
          } else {
            text(
              'Why did you send someone to collect genetic samples… from… from whatever those things were? And where did they came from?',
            );
          }
          text('"');
        });
        html('<br><br> Professor Wolf sighs. <br><br><strong>Wolf: </strong>');
        el('em', {}, () => {
          text('"');
          if (s.discr === true) {
            text(
              "I guess we'll never really know considering Mr. Amber has disappeared with all the answers. Ask him if you'd ever come across the gentleman again. Now, I must depart. Immediately. Was there anything else?",
            );
          } else {
            if (s.aca_work >= 1) {
              text(
                "Speaking as one scholar to another, I really don't know how I should explain this. We've noticed that certain people can become infected by something… a special toxin. A mental frequency that… initiates some form of physical transformation in the host. It's connected to what they did in that temple long ago. But I need to investigate this further on my own. Thank you for your assistance, professor. ",
              );
            } else {
              text(
                'What you saw was the long-term effects of denaar addiction. Take that as a lesson and let the professionals clean this mess up now, okay? Did you have anything else to add, freebooter?',
              );
            }
          }
          text('"');
        });
        delete s.discr;
        html('<br><br> Your <strong>Occult skill (+2)</strong> has increased! ');
        s.occult += 2;
        html('<br><br>');
        t.reward = 0;
        include('MissionComp');
        text(' ');
        s.quest_yid = 12;
        text(' ');
      }
      text(' ');
      if (s.event === 75) {
        html(
          ' <strong>You: </strong><em>' +
            '"I went through a lot of trouble getting my hands on this book. Going through Stokke Hills and Kasey\'s Park is not for the faint hearted. Would it be too much to ask the Academy for compensation?"</em>' +
            '<br><br> Professor Wolf smiles and answers almost immediately: <br><br>',
        );
        el('em', {}, () => {
          text(
            'Of course! And the Science faculty counts on your discretion regarding this matter. Understood? Here you go. 800 silver coins. Recently minted. Spend them wisely. ',
          );
          if (s.background === 102) {
            text('Maybe on a new bookshelf in that mansion of yours, Professor.');
          }
        });
        html('<br><br>');
        s.cash += 800;
        s.take = 1;
        html('<strong>800 dollars added to Inventory!</strong>  ');
      }
      text(' ');
    }
    text(' ');
    if (s.wintontalk === true) {
      text(' ');
      t.nogo = true;
      text(' ');
      t.gowolf = true;
      text(' ');
      if (s.event === 112) {
        html(
          ' You catch Professor Wolf scolding two younger students right outside his office: <br><br><strong>' +
            'Wolf:</strong> ',
        );
        el('em', {}, () => {
          html(
            'Think! By all the forces in the Universe! Is that too hard to accomplish? Why did you even bother signing up at the Academy in the first place if you lack anything that even remotely resembles a primate brain? Get lost. Both of you! <br>' +
              '<br>',
          );
          if (s.aca_work >= 1) {
            text(' Ah… Well, well… If it isn’t my colleague coming for a visit again. How can I be of service?  ');
          } else {
            text(' ');
            if (s.credit >= 1200) {
              text(" Yes? Oh, it's you. Mr. ");
              show(s.pcLastName, '$pcLastName');
              text('. How can I be of service (fake smile)?  ');
            } else {
              text(" Yes? Ah, it's the freebooter again. What do you want now? ");
            }
            text(' ');
          }
          text(' Step inside. Close the door behind you. ');
        });
        text('  ');
      }
      text(' ');
      if (s.event === 113) {
        text(' ');
        if (s.action14 !== true) {
          text(
            " After placing yourself on the opposite side of his desk, you decide to be frank with Professor Wolf and describe your journey to Avonmore Island, your findings there, the men outside the Town Hall and everything you saw at Jotter's Lane 55. ",
          );
        } else {
          text(
            " As your choice of being vague isn’t leading anywhere, you decide to add some further information to the story, at least about the things you find important. After telling Professor Wolf about Avonmore island, your findings at Jotter's Lane and what Joseph Winton wrote in his diary, you lean back into the comfortable leather chair and let your facts sink in.   ",
          );
        }
        html(
          '<br><br>' +
            ' Professor Wolf responds after almost a minute of silence, obviously planning how to place his words. He finally says: <br>' +
            '<br>',
        );
        el('em', {}, () => {
          text('Good work, Mr. ');
          show(s.pcLastName, '$pcLastName');
          html(
            ". I should perhaps call you that in this particular matter. You've dug into things that a normal person never should've. Although I'm beginning to understand that you no longer categorize yourself as normal. Am I right? <br>" +
              '<br> Anyway, ',
          );
          if (s.background === 102) {
            text('you know');
          }
          text(
            " I'm not a man who treasure small talk, so I'll get right to the point now that you're so deeply involved with this unfortunate matter. I stand on the brink of an important discovery, that I'll unfortunately not shed any light on today; right now, you're still far too inexperienced to grasp what certain individuals in Ikaanos are involved in. ",
          );
          if (s.background === 102) {
            text(
              'And don’t get me wrong, Professor. I know you are one of our greatest minds – however, this goes beyond mere books and worldly knowledge.',
            );
          }
          html('<br><br> But I have an offer for you. Mr ');
          show(s.pcLastName, '$pcLastName');
          text(
            ". An offer that'll make you a part of this death-defying debacle. Ikaanos could have some use of you. Can I count on your participation? And, of course, your uttermost discretion? ",
          );
        });
        text(' ');
        s.oldone3 = 6;
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        text(' ');
      }
      text(' ');
      if (s.event === 114) {
        html(
          ' After placing yourself on the other side of his desk, you put out some vague hooks by asking: <br>' +
            '<br><em>' +
            "Professor Wolf. I'm asking this for a friend really. She needs help finding out what happened to her brother. A certain Joseph Winton. Do you know who that is? The owner of Avonmore Island. </em>" +
            '<br><br> Professor Wolf impales you with his dark eyes and says: <br><br>',
        );
        el('em', {}, () => {
          text('I knew it. You got yourself involved again. Didn’t I tell you to stay away? ');
          if (s.background !== 102) {
            text('Fool! … Now, speak out.');
          } else {
            text(
              'Ehm, sorry for sounding upset, Professor. But these are serious matters. Please, enlighten me about your latest discoveries.',
            );
          }
          text(" I need to know everything, if I'm going to help you.");
        });
        text(' ');
      }
      text(' ');
      if (s.event === 116) {
        html(
          ' <strong>You:</strong> <em>You can count on me, Professor Wolf.</em><br><br>' +
            ' For the first time ever, Professor Wolf looks at you with respect, as a colleague of the same status. He speaks out discretely: <br>' +
            "<br><em>Good. I might call on you soon. I'll send a letter with further instructions.  <br><br>" +
            ' Alright, friend, I have some other business to attend to. I\'ll "catch you later", as our children say.  <br>' +
            '<br> Good day.</em><br><br> Your <strong>Occult skill (+1)</strong> has increased! ',
        );
        s.occult += 1;
        html('<br><br>');
        t.reward = 0;
        include('MissionComp');
        text(' ');
        s.oldone3 = 7;
        text(' ');
      }
      text(' ');
      if (s.event === 117) {
        html(
          ' <strong>You:</strong> <em>' +
            "Ehm, I don’t know. This is getting way too complicated for me. I'll let you know.</em><br><br>" +
            '<strong>Wolf:</strong> <em>' +
            "I understand. What you've touched upon can upset the soul in ways that'll kill you from within. Literally. I might call on you in the future. It is your choice to respond. I'll not expect anything from you. (Long silence).  <br>" +
            '<br> Good day. The door is over there.</em><br><br>',
        );
        t.reward = 0;
        include('MissionComp');
        text(' ');
        s.oldone3 = 7;
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.event === 2) {
      text(' What do you want to ask Professor Hemme about? ');
    }
    text(' ');
  }
}
