// Migrated from Twine passage "CouTexts" (tags: nobr).
import { el, html, linkReplace, s, show, t, text } from '../../api';

export const meta = { name: 'CouTexts', tags: ['nobr'] };

export default function p_CouTexts() {
  if (s.coursenr === 1) {
    text(' ');
    if (s.aca_hem2 === 0) {
      t.counr = 0;
      html(
        '<center><strong>OLD WORLD SCIENCE AND HISTORY</strong></center><br><em>' +
          'A course that transports you back to the pre-Severance era - with style: Academy serves fresh coffee and period-authentic treats from Mother Donna’s bakery in Whitehaven. Held at the Donnager campus, a five-minute walk from The Academy.</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.aca_hem2 === 1) {
      text(' ');
      if (s.couadvance === 0) {
        html(
          ' <strong>Master Hemme:</strong> <em>' +
            'Welcome everyone. You are about to embark on a course unlike any other - a journey into the old-world knowledge of Earth. Our world, Raana, separated from Earth over two centuries ago, has grown distant in ways both subtle and profound. What you will learn here is the history, science and culture that shaped humanity before our ancestors were cut off from their home planet. </em>' +
            '<br><br> He pauses, letting the words sink in.  <br><br><em>' +
            'This knowledge is not mere curiosity - it is a legacy, a foundation upon which you may guide the future of our society. Approach it with respect, with diligence and with the understanding that what was once commonplace on Earth may now seem extraordinary to us. <br>' +
            "<br> Alright, let's begin! </em> ",
        );
        if (s.faction.ikaanos.corruption >= 90) {
          html(
            '<br><br><div class="green">High City Corruption effect! </div>' +
              ' Next to you sits a girl attending the class wearing nothing but a Hakusan harness. You trade a few words with the quietly obedient attendant during the introduction and gather that she belongs to the Reiker Household, which maintains a sizable mansion in Whitehaven. ',
          );
          if (s.faction.ikaanos.corruption >= 95) {
            text(
              "You also notice she isn’t wearing the breast-covering cloth that usually comes with the harness. It doesn't take much to see she's been disciplined and forced to present herself this way.",
            );
          }
          html(
            '<br><br><strong>Girl:</strong> <em>' +
              'I am very honored to be here. My Master wants me to study the old ways so I can instruct the rest of his household. </em>' +
              '<br><br> She straightens a little, as if repeating something she’s practiced.  <br><br><em>' +
              " I've been told this knowledge is important for our future duties, so I intend to learn everything I can. </em>" +
              ' ',
          );
        }
        text(' ');
        s.couadvance += 1;
        text(' ');
      } else if (s.couadvance === 1) {
        html(
          ' The next four hours, cut by two brief breaks where you’re offered strangely-tasting coffee and something called a Budapest pastry, are spent diving deep into the marvels of the 21st century - a time when the very shape of Earth was profoundly altered. <br>' +
            '<br>' +
            ' Master Hemme especially details the robotic revolution that began around 2040, when AI-powered, human-like machines took over industrial work, household chores and countless other aspects of daily life. Factories hummed with tireless automatons, cities were maintained by fleets of intelligent service robots and entire sectors of labor, from transportation to farming, were transformed over the course of a couple of decades. He explains how humanity, finally liberated from menial toil, began to wrestle with the consequences: social upheaval, economic displacement and ethical debates about the role of conscious machines in society. ',
        );
        s.couadvance += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.aca_hem2 === 2) {
      text(' ');
      if (s.couadvance === 0) {
        html(
          ' Master Hemme is thirty minutes late for the second lesson. Eventually, the door bursts open and he storms in, balancing an almost comically oversized mug of coffee that seems to defy the laws of physics. Steam spirals up like a tiny cloud as he mutters:  <br>' +
            '<br><em>' +
            " A scholar must never underestimate the power of caffeine! One hour and 15 minutes. That's the amount of sleep I got last night. So, bear with me for the first hour or so, kids. </em>" +
            '<br><br>' +
            ' Master Hemme picks up where he left off, returning to the rise of robotics and the dramatic changes they brought. He explains how the promise of progress was soon overshadowed by a period of global decline, triggered by the outbreak of World War III, accelerated by worsening climate crises and deepened by the Great Famine of 2059. <br>' +
            '<br><strong>Master Hemme:</strong> <em>' +
            'The war saw the rise of robotic soldiers, though their performance was mostly disappointing at first. An AI-powered drone could inflict more damage than a thousand-pound mechanical beast, yet these early failures laid the groundwork for future innovation.  <br>' +
            '<br>' +
            ' Advances in gyrotech and AI programming eventually gave rise to what became known as Gen2 - the androids. By the 2090s, with the invention of compact fusion cells, these machines had become so convincingly human-like that telling them apart from real people was no easy task. Of course, even the most sophisticated androids still lacked the faintest glimmer of a human soul in their eyes. </em>' +
            ' ',
        );
        s.couadvance += 1;
        text(' ');
      } else if (s.couadvance === 1) {
        html(' <strong>Master Hemme:</strong> ');
        el('em', {}, () => {
          text(
            "By the turn of the century, any wealthy-enough statesman could purchase his own android. Our old recordings mention a price of two million dollars. That's the equivalent of $25 million raanic ",
          );
          show(s.ilver, '$ilver');
          html(
            ' coins. Clearly, these machines were far beyond the reach of the average family, reserved instead for the affluent and powerful. <br>' +
              '<br>' +
              " Yet even so, androids were as essential to the Ancients as their automobiles and spaceships, especially when it came to exploring new worlds. Their true value became apparent after the discovery of the quantum star gates in the 22nd century, where these machines could venture into unknown planets and hazardous environments with a precision and endurance no human could match. They were also, ehm, very popular as pleasure machines. (Long pause) Alright. That concludes today's lesson. See you again tomorrow. ",
          );
        });
        text(' ');
        s.couadvance += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.aca_hem2 === 3) {
      text(' ');
      if (s.couadvance === 0) {
        html(
          ' Professor Hemme appears unusually fresh for the third lesson, though the enormous coffee mug in his hands still hints that his energy comes less from rest and more from sheer caffeine. <br>' +
            '<br><strong>Prof. Hemme:</strong> <em>' +
            'Before we move on to our next subject, let me just drop a few anecdotes regarding the androids. As you might wonder - yes, androids did exist on Raana, even after The Severance. According to our historical records, over fifty machines roamed the surface of Raana around 2300, a decade after The Severance. Some served as combat units, owned by the Great Houses or the waning remnants of the First Republic. <br>' +
            '<br>' +
            ' By around 2320, only ten androids remained. The last of them is said to have malfunctioned and entered what was called a ‘Fatal Error State’ circa 2350. House Teresto still preserves a few in storage, while other non-functioning carcasses were stripped for their highly valuable Central Processing Units. <br>' +
            '<br>' +
            " A shame, really. What a magnificent sight it would've been, a walking, talking, human-like machine with supernatural strength and undying loyalty to its owner. </em>" +
            ' ',
        );
        s.couadvance += 1;
        text(' ');
      } else if (s.couadvance === 1) {
        html(
          ' Professor Hemme moves on to his next chapter – the rise of the mega corporations and their zealot attempt at harnessing the planets discovered during the 22nd century. <br>' +
            '<div class="tex9px"><br></div><strong>Prof. Hemme:</strong> <em>' +
            " Around 2230, Earth was dominated by four… let's call them “Great Houses,” though comparing them to our own Raanic Houses would be like comparing a single grain of sand to an entire beach. One of these was Aetherion Dynamics, renowned for its advances in space technology and starship construction. Zhìyuán Kējì specialized in AI research and robotics, pushing the boundaries of machine intelligence. The most influential mega-corporations, however, were SkyGate, the pioneers of fusion power and nanotechnology, and the Sanguin Wernadskiy Group, two conglomerates that often collaborated to consolidate their reach across multiple industries. Together, they dabbled in security, Revital research and the study of alien artifacts recovered during the companies' far-reaching expeditions.</em>" +
            ' ',
        );
        s.couadvance += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.aca_hem2 === 4) {
      text(' ');
      if (s.couadvance === 0) {
        html(
          ' The classroom falls silent just as the door swings open. Professor Hemme bursts in, tripping over the threshold and narrowly catching himself on the corner of a desk: <br>' +
            '<br><em>' +
            "Ah - excellent timing! I've just returned from an interdepartmental lecture on the migratory patterns of femmer beasts. It was unbelievably interesting, enough to almost make me consider reschedule today's lesson.</em>" +
            '<br><br>' +
            ' A student, clearly a typical Emkid by the look of his flashy vest and shades perched on his head, lets out a snort in response: <br>' +
            "<br><em>Ha. Those ugly fuckers. Sounds boring as Moons' hell Professor.</em><br><br><strong>" +
            'Prof. Hemme:</strong> <em>' +
            "Oh, no, they're highly advanced creatures, I assure you. Much better than cows.</em><br><br>" +
            " Professor Hemme's comment, intended seriously, is misinterpreted as a joke, and a ripple of laughter runs through the classroom. He continues to pace to the front, accidentally kicking a stack of notes, still looking stressed. <br>" +
            '<br><strong>Prof. Hemme:</strong> <em>' +
            "Anyway, enough about femmers. Let's talk about the old world before they… ehm… evolve further.</em>" +
            '<br><br>' +
            " Professor Hemme continues the discussion on Mega Corporations, explaining how the SWG–SkyGate consortium funded a significant portion of Raana's colonization, even though it was officially an ",
        );
        linkReplace(
          ' ISA',
          () => {
            html('<strong>ISA (International Space Agency)</strong>');
          },
          true,
        );
        html(
          " venture. It was also the SWG consortium that financed and oversaw the construction of the USS Govinda, the pioneering spacecraft that discovered the first quantum star gate behind Mars in 2098 - a breakthrough that would forever change humanity's reach into the cosmos. <br>" +
            '<br><strong>Prof. Hemme:</strong> <em>' +
            ' Rumors say they were interested in… something on Raana; precious minerals, alien artifacts… who can say for certain? Whatever it was, it was lucrative enough that the founder of SWG, Roman Wernadskiy, made frequent visits to our lovely planet.  <br>' +
            '<br>' +
            ' Tales tell of him inspecting sites personally, accompanied by entire teams of engineers, scientists and security operatives. Some say his presence alone could intimidate local officials, while others claim he simply loved the thrill of discovering the unknown. Either way, his involvement ensured that Raana became a hub of corporate ambition, intrigue, and, of course, endless speculation.</em>' +
            '  ',
        );
        s.couadvance += 1;
        text(' ');
      } else if (s.couadvance === 1) {
        text(' ');
        s.couadvance += 1;
        html(
          ' The next three hours stretch into a rather tedious rundown of corporate achievements: Aetherion Dynamics and their gleaming, state-of-the-art starships; Zhìyuán Kējì and their astonishingly lifelike female androids, praised as much for their beauty as their functionality; and SkyGate, whose fusion-powered habitat modules effectively rendered Earth’s old electricity grids obsolete. <br>' +
            '<br><strong>Prof. Hemme:</strong> <em>' +
            'And with that, I call this course completed. Thank you for your patience, everyone.</em> ',
        );
        t.completegain = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.couadvance >= 2) {
      s.aca_hem2 += 1;
    }
    text('  ');
  }
  text('   ');
  if (s.coursenr === 2) {
    text(' ');
    if (s.aca_med1 === 0) {
      t.counr = 0;
      html(
        '<center><strong>CLINICAL MEDICINE</strong></center><br><em>' +
          'This course provides advanced training in clinical medicine, covering cybernetic implants, Tendstim applications and surgical procedures. Students will gain both theoretical knowledge and practical experience in pre-Severance medical techniques.</em>' +
          ' ',
      );
    }
    text('  ');
    if (s.aca_med1 === 1) {
      text(' ');
      if (s.couadvance === 0) {
        html(
          ' The classroom is already half full when you arrive. Nearly a dozen other students have taken their seats inside the impressive pre-Severance lecture hall, where aging high-tech equipment still lines the walls and workstations despite centuries of wear. <br>' +
            '<br>' +
            " A few minutes later, the door opens and Dr. Arben Kodra steps inside. He carries a thin pile of paper under one arm and gives the room a brief glance before making his way toward the instructor's desk. <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(
          ' <em>' +
            "Good morning. For those of you who doesn't already know me, I'm Doctor Arben Kodra. Over the coming sessions, we'll be covering clinical medicine beyond basic first aid, dipping into both theoretical and practical knowledge - dominantly techniques inherited from pre-Severance medicine.</em>" +
            '<br><br> His eyes move slowly across the room: <br><br><em>' +
            "Please note. This is not a lecture series for hobbyists. Some of what you'll learn here can save a life. Although applied incorrectly, it can end one just as easily.</em>" +
            '<br><br>',
        );
        if (s.credit >= 1000000 || s.courtlevel >= 4) {
          text(' ');
          el('em', {}, () => {
            text(
              '(Looks toward you and gives a small nod) Some of you have probably already noticed that we have a rather distinguished guest among us today. The prominent ',
            );
            show(s.mctitle, '$mctitle');
            text(
              " has chosen to attend this course alongside the rest of you. It's an honor to have you here, my Lord.",
            );
          });
          html('<br><br>');
        }
        html(
          ' <em>' +
            '(Clears his throat) Alright. Before we move into our first lesson, cybernetic implants, I always begin my courses by paying tribute to the pre-Severance medical sciences I mentioned earlier. Very few people today can truly fathom the civilization our forefathers built, or the depth of knowledge they once possessed. <br>' +
            '<br>' +
            ' We still surround ourselves with remarkable technology, of course. Machines that heal, implants that enhances or bodies, injectors that rebuild muscle tissue within minutes… Systems that would have seemed miraculous to civilizations before them. But what remains is only a fraction of what was once understood. <br>' +
            '<br> Some of that great knowledge has been carefully preserved. But way too much has been lost. <br>' +
            '<br>' +
            ' Every time we read about a forgotten procedure, find an old medical device or try to decipher another fragment of pre-Severance knowledge, we are all reminded about just how far ahead of us they truly were.</em>' +
            '<br><br>',
        );
        show(t.proname, '_proname');
        html(
          ' turns silent for a moment, then gestures toward the anatomical display behind him. <br><br><em>' +
            "Alright. Let's begin. Lesson one. Cybernetic implantation.</em><br><br>" +
            ' The reverence in his voice is still very noticeable as he continues: <br><br><em>' +
            'Of all the medical sciences that survived the Severance, this may be the most extraordinary. We possess implants capable of replacing joints, strengthening bone, enhancing muscle, even altering the way the nervous system communicates with the body. Yet despite using them for generations, we no longer truly understand how to install them ourselves.</em>' +
            '<br><br> He lets that statement hang in the room. <br><br><em>' +
            "Every serious implantation procedure is still performed by pre-Severance medical bots. Ancient machines; many of them centuries old. Machines that can open the body, remove or replace tissue, integrate synthetic components and inject microscopic implant systems with a precision no living surgeon can reproduce in today's Ikaanos.</em>" +
            '<br><br>',
        );
        show(t.proname, '_proname');
        html(
          ' throws a brief glance toward the medical bot standing beside him. <br><br><em>' +
            'Let me introduce you to one of the three remaining Astrah medical bots. Driven by a DuraGel-coated processing core that outperforms most computers found elsewhere in our laboratories, this ancient machine is capable of surgical routines that remain far beyond our own. <br>' +
            '<br>' +
            ' Some of us even regard these machines with an almost religious reverence. To some, an Astrah is not a simple tool, they are more like a divine relic from a lost age. </em>' +
            '<br><br> A faint smile crosses his face: <br><br><em>' +
            "But we are not here to discuss the secret machine-cults rumored to exist within Crystal Heights' medical facility. Let us move on.</em>" +
            ' ',
        );
        s.couadvance += 1;
        text(' ');
      } else if (s.couadvance === 1) {
        html(
          ' Over the next couple of hours, the class is introduced to the fundamentals of cybernetic implants, their applications, limitations and the risks associated with integrating ancient technology into the human body. <br>' +
            '<br>' +
            ' Much of the lesson centers on the marvelous Astrah bot itself. You are are all allowed to inspect the machine at close range while its surgical arms, diagnostic sensors and implantation tools are demonstrated by ',
        );
        show(t.proname, '_proname');
        html(
          '. <br><br>' +
            ' By the end of the session, the difference between surgeon and machine has become painfully clear. Modern physicians may understand the patient and the procedure, but when it comes to actually installing a cybernetic implant, the Astrah remains crucial. ',
        );
        t.showastra = true;
        text(' ');
        s.couadvance += 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aca_med1 === 2) {
      text(' ');
      if (s.couadvance === 0) {
        html(
          " The following day, you return to the same lecture hall, where most of the students from the last session are already present. They sit scattered across the room's heavy haal-wood benches, which seem better suited to an old library than a medical lecture hall, while the surrounding pre-Severance equipment hums quietly around them. <br>" +
            '<br>',
        );
        show(t.proname, '_proname');
        html(' enters a few moments later. <br><br>');
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(
          ' <em>' +
            "(Smiles) Ah. Good. Most of you came back. That means yesterday's lecture either inspired you... or that you've already paid too much to quit.</em>" +
            '<br><br> A few laughs move through the room as ',
        );
        show(t.proname, '_proname');
        html(' takes his place at the front. <br><br>');
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(
          ' <em>Today, we turn to another small miracle inherited from the pre-Severance world: Tendstims.</em>' +
            '<br><br>' +
            ' The doctor turns toward an ancient LED display behind him and, after pressing a few buttons on an adjacent console, brings up a medical visualization of damaged tissue slowly rebuilding itself. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(
          ' <em>' +
            'Tendstims are capable of accelerating tissue repair, destroying malignant cells, restoring damaged muscle and assisting the body in healing fractured bone. In many cases, injuries that would once have required weeks or months of recovery can be treated in a fraction of that time.</em>' +
            '<br><br>',
        );
        show(t.proname, '_proname');
        html(" pauses and looks at the visualization like he's studying art in the Louvre. <br><br>");
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(
          ' <em>' +
            'They do have limitations, however. Tendstims cannot cure disease, they cannot neutralize poison and they are entirely unsuitable for patients with a tendstim allergy.</em>' +
            '<br><br> A smile appears on his face: <br><br><em>' +
            'Which, fortunately, is what keeps the rest of this hospital in business.</em><br><br>',
        );
        show(t.proname, '_proname');
        html("'s joke once again draws a wave of quiet laughter through the hall. <br><br>");
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(
          ' <em>' +
            'Although that is not entirely a joking matter. Roughly 5.5% of all Ikaanians suffer from some degree of tendstim allergy, ranging from severe irritation and tissue rejection to potentially life-threatening reactions. It is one of the first things any competent physician should check before administering an injection.</em>' +
            '<br><br><em>' +
            '(Smiles) Unless, of course, you prefer checking for an allergy WITH the help of an injection. It does make the diagnosis considerably easier.</em>' +
            ' ',
        );
        s.couadvance += 1;
        text(' ');
      } else if (s.couadvance === 1) {
        html(
          ' The lecture continues with several interesting techniques on how to deliver a tendstim injection, as well as the actual production process. Unlike cybernetic implants, tendstims can still be manufactured with modern equipment. Their most important component, however, cannot. The <em>' +
            'medical nanites</em>' +
            ' used in every tendstim are cultivated inside large pre-Severance nanite vats. These ancient systems continuously grow and maintain the microscopic machines required for production, using processes that modern engineers understand only partially. <br>' +
            '<div class="tex8px"><br></div> Without those vats, tendstim production would immediately cease. <br>' +
            '<div class="tex8px"><br></div>',
        );
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(
          ' <em>' +
            "A tendstim is difficult to identify by its injector alone. Almost any dispenser can be used, even a dirty one, thanks to its antibacterial properties. What truly makes it a tendstim is the nanites inside. (Short pause) Alright. That's it for today. Catch you next time.</em>" +
            ' ',
        );
        t.medics = true;
        text(' ');
        s.couadvance += 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aca_med1 === 3) {
      text(' ');
      if (s.couadvance === 0) {
        text(' The third day begins with ');
        show(t.proname, '_proname');
        html(
          ' entering the lecture hall looking noticeably more tired than usual. He sets his batch of papers down at the front, rubs briefly at one eye, and waits for the room to settle. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(
          ' <em>' +
            "Good morning, class. Let's jump straight into it, shall we? Today, we are taking a deeper look at conventional surgical procedures - the kind we still rely on when tendstims are not an option.</em>" +
            '<br><br>' +
            ' He pushes a few buttons on a nearby console and brings up a population chart for the Ikaanos metropolitan area on the LED-screen behind him. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(
          ' <em>' +
            'Ikaanos and its close surrounding districts are home to roughly one million people. With a tendstim allergy rate of about 5.5%, that leaves approximately 55,000 potential patients who cannot depend on nanite-assisted healing.  <br>' +
            '<br>' +
            ' For them, broken bones still need setting, tumors still need removing, wounds still need closing and surgeons still need to remember how to hold the scalpel.</em>' +
            '<br><br>',
        );
        show(t.proname, '_proname');
        html(
          ' spends the next part of the lecture covering the fundamentals of conventional surgery. He explains how anesthesia is prepared and administered, how antibiotics are used to reduce the risk of infection and how a patient is stabilized before an operation begins. <br>' +
            '<br>' +
            ' From there, he moves into the surgical procedure itself; preparing the operating table, making controlled incisions, managing bleeding, identifying damaged tissue and closing the wound once the work is complete. <br>' +
            '<br>' +
            " The lesson is considerably less glamorous than the last days' discussion about cybernetics and tendstims. There are no miraculous nanites here, only careful preparation, steady hands and a great deal of medical knowledge. <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(' <em>Before we finish for today, I have something special to show you. Follow me.</em><br><br>');
        show(t.proname, '_proname');
        html(
          ' leads the class out of the lecture hall and through a long, dimly lit corridor. After descending several flights of stairs into the lower levels of the facility, the group eventually enters a spacious basement chamber. <br>' +
            '<br>' +
            ' At the center of the room stands a strange-looking enclosed medical bed, its thick shell and curved frame giving it the appearance of a sealed pod rather than anything found in a modern clinic. ',
        );
        show(t.proname, '_proname');
        text(' steps closer and brushes a layer of dust from a small identification plate. ');
        s.couadvance += 1;
        text(' ');
      } else if (s.couadvance === 1) {
        text(' ');
        t.showpod = true;
        text(' ');
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(
          ' <em>' +
            'This is one of the last surviving pre-Severance medical pods designed for use aboard spacecrafts. Take a look at the initialization date: October 9th, 2286. More than two centuries ago.</em>' +
            '<br><br> He gently rests one of his hands against the pod, as if touching a divine relic. <br><br>',
        );
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(
          ' <em>' +
            'It no longer functions. None of the known medical pods do. But when they did, their capabilities surpassed even tendstim technology. They could regenerate lost limbs, replace damaged eyes and organs, eradicate many diseases and reconstruct tissue with extraordinary precision. A patient could enter this machine broken... and, in some cases, walk out almost entirely rebuilt. (Short pause, smiles) Now, we should walk out of here, perhaps still broken, but at least a little wiser and considerably more awed. See you next time.</em>' +
            ' ',
        );
        s.couadvance += 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aca_med1 === 4) {
      text(' ');
      if (s.couadvance === 0) {
        text(' The fourth and final day begins with ');
        show(t.proname, '_proname');
        html(
          ' entering the lecture hall looking considerably more energized than he did when discussing surgical procedures. He places his usual stack of papers on the desk and glances over the class with a faint smile. <br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(
          ' <em>' +
            "Good morning, class. Today, we will be discussing diseases. A broad subject, but judging by some of your expressions, boredom appears to be the most advanced condition currently present in this room. For that, there is no cure, I'm afraid.</em>" +
            '<br><br><strong>Emkid student:</strong> <em>Oh, I know plenty of cures for boredom, Doctor.</em><br>' +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(
          ' <em>' +
            "(Smiles) I'm sure you do. The trouble is that most cures for boredom tend to produce entirely new conditions.</em>" +
            '<br><br> A few tired laughs pass through the hall before ',
        );
        show(t.proname, '_proname');
        html(
          ' brings up the first set of medical charts. <br><br>' +
            ' He begins with several common illnesses inherited from old Earth that can still require hospitalization under severe circumstances: pneumonia, meningitis, sepsis, appendicitis, severe influenza kidney infections and other conditions that cannot simply be solved with endstims or automated treatment. <br>' +
            '<br>' +
            ' After distributing a dossier to each student, containing treatment guidelines and practical notes for these conditions, ',
        );
        show(t.proname, '_proname');
        html(
          ' turns the lecture toward diseases unique to Raana. <br><br>' +
            ' Fetid Blindness is introduced first, a feared swamp-borne illness found primarily in humid and contaminated regions. It attacks the nervous system, gradually degrading neural pathways and often causing permanent blindness in untreated patients. ',
        );
        if (s.quest_cat === 26 || s.quest_cat === 23) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.proname, '_proname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(
              'There is, however, one recent turn of events regarding Fetid Blindness. This disease is no longer considered incurable. A viable treatment was recently discovered by Mr. ',
            );
            show(s.pcLastName, '$pcLastName');
            text('... who, as it happens, is sitting in this very room.');
          });
          html(
            '<br><br>' +
              ' He turns toward you and gives a small, respectful nod. Several students follow his gaze, and a quiet murmur spreads through the room as they recognize the living legend that is currently sharing their room. <br>' +
              '<br> Your <strong>Influence (+500)</strong> has increased! ',
          );
          s.credit += 500;
          text('   ');
        }
        text(' ');
        if (s.quest_cat === 24 || s.quest_cat === 25) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.proname, '_proname');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(
              'There has, however, been one remarkable development regarding Fetid Blindness. The disease is no longer considered incurable. A viable treatment was recently discovered by a certain ',
            );
            if (s.npc.av13.status === 10) {
              text('Mrs. ');
            } else {
              text('Miss ');
            }
            text('Caitlin Tensor, whose work has already begun changing how we approach the condition.');
          });
          html('<br><br>');
          el('strong', {}, () => {
            show(t.proname, '_proname');
            text(':');
          });
          html(
            ' <em>' +
              'It is a useful reminder that medicine is never truly finished. Every incurable disease is merely waiting for someone stubborn enough to prove us wrong.</em>' +
              ' ',
          );
        }
        html(
          '<br><br>' +
            ' Prometheus Fever is up next; a highly contagious viral disease that is especially dangerous to children, young adults and the elderly. Severe cases can rapidly progress into organic failure, and even with treatment, roughly five percent of infected patients die. <br>' +
            '<br> Finally, ',
        );
        show(t.proname, '_proname');
        html(
          ' discusses a much rarer condition simply known as the Whites. <br><br>' +
            ' Unlike most bacterial infections known to humanity, the Whites is completely unaffected by tendstims. The bacteria responsible is of alien origin and represents one of the very few known extraterrestrial microorganisms capable of infecting the human body at all. <br>' +
            '<br>' +
            ' Its resistance to conventional nanite treatment makes even a single confirmed case a serious medical concern. Fortunately, the most common symptoms of the Whites are lethargy and nausea. The infection is rarely fatal except in patients who are already severely ill, frail or otherwise weakened. <br>' +
            '<br>' +
            ' The remainder of the lesson is spent reviewing the major subjects covered during the course, from cybernetic implants and tendstims to conventional surgery and disease treatment. <br>' +
            '<br>',
        );
        show(t.proname, '_proname');
        text(
          ' eventually hands out a short, written examination, testing the class on diagnosis, treatment procedures and medical theory. After a final review of the answers, the four-day course draws to a close. ',
        );
        s.couadvance += 1;
        text(' ');
      } else if (s.couadvance === 1) {
        text(' ');
        s.couadvance += 1;
        text(' ');
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(
          ' <em>' +
            "Thank you all for attending. I hope you leave this course with a better understanding of medicine, a healthy respect for the knowledge we've lost and enough practical sense to know when something is beyond your abilities. And remember the oldest rule of our profession: do no harm. If you can manage that, you're already better than half the doctors history remembers.</em>" +
            ' ',
        );
        t.showfinal = true;
        text(' ');
        t.completegain = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.couadvance >= 2) {
      s.aca_med1 += 1;
    }
    text('  ');
  }
  text('   ');
  if (s.coursenr === 999) {
    text(' ');
    if (s.aca_XXX === 0) {
      t.counr = 0;
      html('<center><strong>COURSENAME</strong></center><br><em>Welcome. A course that.. XXXX</em> ');
    }
    text('  ');
    if (s.aca_XXX === 1) {
      text(' ');
      if (s.couadvance === 0) {
        text(' ');
        el('strong', {}, () => {
          show(t.proname, '_proname');
          text(':');
        });
        html(' <em>Start of first class… Can continue…</em> ');
        s.couadvance += 1;
        text(' ');
      } else if (s.couadvance === 1) {
        text(' The next four hours… Course continue. ');
        s.couadvance += 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aca_XXX === 2) {
      text(' ');
      if (s.couadvance === 0) {
        html(' <em>start of second day.</em> ');
        s.couadvance += 1;
        text(' ');
      } else if (s.couadvance === 1) {
        text(' Second part of second day. ');
        s.couadvance += 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aca_XXX === 3) {
      text(' ');
      if (s.couadvance === 0) {
        text(' Start of third day. ');
        s.couadvance += 1;
        text(' ');
      } else if (s.couadvance === 1) {
        text(' Third day continues.  ');
        s.couadvance += 1;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.aca_XXX === 4) {
      text(' ');
      if (s.couadvance === 0) {
        text(' Fourth day begins…. ');
        s.couadvance += 1;
        text(' ');
      } else if (s.couadvance === 1) {
        text(' ');
        s.couadvance += 1;
        text(' Fourth day concludes…. ');
        t.completegain = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.couadvance >= 2) {
      s.aca_XXX += 1;
    }
    text('  ');
  }
}
