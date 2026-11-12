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
}
