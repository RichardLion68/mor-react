// Migrated from Twine passage "RanHistory" (tags: nobr).
import { action, el, html, popup, s, show, t, text } from '../../api';

export const meta = { name: 'RanHistory', tags: ['nobr'] };

export default function p_RanHistory() {
  if (t.npc.mychild === true) {
    text(' ');
    t.npc.back = -99;
    text(' ');
    t.npc.back1 = -99;
    text(' ');
    t.npc.back4 = -99;
    text('  ');
    s.back = -99;
    text(' ');
    s.back1 = -99;
    text(' ');
    s.back4 = -99;
    text(' ');
  }
  t.parback = s.back;
  t.back1 = s.back1;
  t.back2 = s.back2;
  t.back3 = s.back3;
  t.back4 = s.back4;
  t.back5 = s.back5;
  t.back6 = s.back6;
  t.parback = s.back;
  if (s.back <= 9) {
    t.backg = 1;
  }
  if (s.back <= 0) {
    t.ur = true;
  }
  if (s.back === 3 || s.back === 4) {
    t.hunt = true;
  }
  if (s.back === 5 || s.back === 6) {
    t.poorp = true;
  }
  if (s.back === -1) {
    t.urdie = true;
  }
  if (s.back >= 10 && s.back <= 13) {
    t.backg = 2;
  }
  if (s.back >= 14 && s.back <= 18) {
    t.backg = 3;
  }
  if (s.back >= 19 && s.back <= 23) {
    t.backg = 4;
  }
  if (s.back >= 24 && s.back <= 25) {
    t.backg = 5;
  }
  if (s.back >= 26 && s.back <= 34) {
    t.backg = 6;
  }
  if (s.back === 27) {
    t.slaver = true;
  }
  if (s.back >= 35 && s.back <= 40) {
    t.backg = 7;
  }
  if (s.back === 37 || s.back === 39) {
    t.backg = 8;
  }
  if (t.back === 41) {
    t.backg = 9;
  }
  if (s.back === 42 || s.back === 44) {
    t.backg = 10;
  }
  if (s.back === 43) {
    t.backg = 11;
  }
  if (t.back <= 1 || t.back1 <= 4 || t.back2 <= 2) {
    t.hard = 1;
  }
  if (t.npc.girlid === 100 && t.npc.newrandie !== true && t.npc.girlname === 'Julie') {
    text(' ');
    t.parback = -100;
    text('  ');
    t.sp = 100;
    text('  ');
    t.spec = 100;
    text('  ');
    t.specblock = true;
    text(' ');
  }
  if (t.npc.girlid === 138) {
    t.parback = -128;
  }
  if (t.npc.girlid === 202) {
    t.parback = -18;
  }
  if (t.npc.girlid === 206) {
    t.parback = -23;
  }
  if (t.npc.girlid === 213) {
    t.parback = -30;
  }
  if (t.npc.girlid === 214) {
    t.parback = -31;
  }
  if (t.npc.girlid === 215) {
    t.parback = -32;
  }
  if (t.npc.girlid === 217) {
    t.parback = -33;
  }
  if (t.npc.girlid === 218) {
    t.parback = -34;
  }
  if (t.npc.girlid === 219) {
    t.parback = -50;
  }
  if (t.level === 1) {
    text('  ');
    if (t.parback === -999) {
      html(' <strong>You:</strong> <em>cc</em><br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(' <em>xx</em><br>');
    }
    text(' ');
    if (t.parback === -100) {
      html(
        ' <strong>You:</strong> <em>' +
          "Alright, Julie. What's your story? Who were your parents and why did they abandon you?</em><br><br>" +
          '<strong>Julie:</strong> ',
      );
      el('em', {}, () => {
        html(
          "(Long pause) I… i don't remember much about my father. He died when I was little, maybe five or six. People said he worked too hard and ate too little, but that's how most people lived where I grew up. Unless they become denaar addicts. <br>" +
            '<br>' +
            ' Mother lasted longer; and she tried, really hard, at first. Took washing, cleaning, whatever people would pay her for. We moved around a lot, mostly cheap rooms and places where nobody asked questions. Things got worse when I was about eleven. She started owing people money, then she disappeared for days at a time. She had a sweet face and I understood what she did when I became older… <br>' +
            '<br>' +
            " Anyway… One morning she just never came back. I waited three days before the landlord threw me out. So... I suppose that's when I became a real urchin. I was twelve. <br>" +
            '<br>' +
            ' At first, I thought I could manage by myself. I had this stupid idea that I would just find work somewhere and everything would sort itself out. Instead, I learned very quickly that nobody wants to hire a skinny twelve-year-old girl unless they want something else from her.  <br>' +
            '<br>' +
            ' So, I began to steal. Food mostly. Bread, fruit, dried fish, whatever I could grab without getting caught. Sometimes clothes too, mostly from shipments coming out of the assembly plants. <br>' +
            '<br>' +
            ' I slept in sheds, abandoned buildings, under market stalls. There were other kids like me, and sometimes we stayed together because it was safer, but those groups never lasted. Someone got sick, someone disappeared, someone joined a gang, someone decided your boots looked better on them. As an urchin, you learn quickly not to get too attached. <br>' +
            '<br>' +
            " Later, when I got older, I got better at surviving. I learned which streets were safe, which guards could be bribed with half a bottle, which merchants would beat you and which would only shout if you took somethin'. <br>" +
            '<br>' +
            " I carried messages, scavenged ruins, cleaned tables, helped unload carts... anything that gave me food or a few coins. I got many… perverted offers, but I swore I'd never walk the path of my mother. To sell my body like that.  <br>" +
            '<br>' +
            ' (Long pause) The swamp came later. There were fewer people out there, which meant fewer people trying to rob you, but more things trying to eat you. I still preferred the swamp though. (Laughs) At least wrool cats are honest about what they want. <br>' +
            '<br>' +
            ' Funny thing is... after a while, you stop thinking of yourself as homeless. The world just become home. <br>' +
            '<br>' +
            " Anyway, it was out there, in that miserable swamp of all places, that I finally found something I hadn't really had before. True friendship. <br>" +
            '<br> Especially ',
        );
        show(s.interro_spec, '$interro_spec');
        html(
          ", who looked out for me when no one else did, shared food when there wasn't much to spare, and somehow managed to make that place feel a little less lonely. <br>" +
            '<br>' +
            " In the end, that friendship probably saved my life. As you probably already know, there was a gang looking for me. Bad people. The sort who didn't just rob you and move on. They wanted to take me, sell me, put my body to work somewhere I would never get away from. <br>" +
            '<br>' +
            ' I had been hiding from them for weeks, changing places whenever I thought they were getting close. Thanks to ',
        );
        show(s.interro_spec, '$interro_spec');
        text(', I am now here, in a much better place');
        if (t.npc.masterlove <= 19) {
          text(' (fake smile)');
        }
        text('. ');
        if (t.npc.likesadist >= 70 || t.npc.willpower <= 4) {
          html(
            '<br><br>' +
              ' (Long pause) At the home of a venerable Master who I willingly serve with my body. I have now finally found home.  ',
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === -128) {
      html(
        ' <strong>You:</strong> <em>' +
          'Alright, little princess. Tell me about your background. Who were your parents? Except my pal Ansel, your old sugar daddy.</em>' +
          '<br><br><strong>Mae:</strong> ',
      );
      el('em', {}, () => {
        html(
          ' (Laughs) You guys share the same sense of humor. So funny. <br><br>' +
            'Well… What can I tell ya. You wanna know about my parents? ',
        );
        if (t.back1 <= 3) {
          text(
            'My pa was an asshole, mother somewhat better, even if she was occupied with a lot of store-related stuff.',
          );
        } else {
          text(
            "Guess they were okay, considering we belonged to the poorer kind o' people. Both were really occupied in the store we used to own, though.",
          );
        }
        html(
          " Yeah. You heard it. I'm a crafter's girl. My parents were glorified scrappers and blacksmiths that also did some woodcraft when times were bad. <br>" +
            '<br>' +
            " Both decided to sell our store and head up north to Lake City. I was about 14, furious about their decision, so I ran way, hoping they'd regret themselves and come back. But they embarked anyway, and I've not heard from them since. I guess they were relieved somehow, as I was… always a troublesome child. ",
        );
      });
    }
    text('  ');
    if (t.parback === -107) {
      html(
        ' <strong>You:</strong> <em>' +
          'So, tell me about your life before ending up as a slave at Marston Watch Tower. And also <strong>' +
          'how</strong> you ended up there.</em><br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          "Oh. Okay. Well, as I probably mentioned before, I more or less grew up on the rice fields surrounding Burakumin village, back when it was bigger, long before the Black Scorpion came. My earliest memories come from riding my mother's crooked back while she cleaned the water from debris and weed. <br>" +
          '<br>' +
          " But we came from a proud tribe of Scandies, with traditions and a history that go back to the pre-Severance era. We're called the vetlandirs. Our ancestral home was a small town called Myresjo, back on Earth. There are just five families left now, all are poor, wretched… Caught between merciless warlords and other tribes who're still holding grudges against us, for reasons not know to me.   <br>" +
          '<br>' +
          ' Anyway… We were able to make our living at Burakumin, north of that beautiful Hakusan town called Raikan. Until the Black Scorpion came. They enslaved some of my kin, those who were fortunate enough managed to escape his clutches but ended up unemployed. <br>' +
          '<br>' +
          " I was not a fortunate one… After working the fields as a slave, I was sold to Duncan's Crew for the petty sum of two thousand raanic dollars. </em>" +
          '<br>',
      );
    }
    text(' ');
    if (t.parback === -99) {
      html(
        ' <strong>You:</strong> <em>' +
          'I want to get to know you, honey. Please, tell me something cool about you. Got any secrets? Maybe some awkward details about mom (smile)?</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(' <em>Ehm. Okay, dad. I dunno where to start, though.</em><br>');
    }
    text(' ');
    if (t.parback === -50) {
      html(
        ' <strong>You:</strong> <em>' +
          "I've freed you from the reign of The Red Belt, your former Master. Tell me, how was life living under his yoke?</em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          "It was... suffocating. Every day felt like walking a blade's edge, never knowing what would set him off or who would be made an example next. I was never seen as a human being – only as a tool to be used, broken and eventually… replaced. He used me, daily, for years, satisfying his dark desires…</em>" +
          '<br><br><em>' +
          "There were moments where I thought I had grown used to it, that I had learned how to survive within his rules… but that was a lie. You don't grow used to chains - you just learn how to breathe with them on.</em>" +
          '<br><br><em>' +
          'Being freed… it still doesn’t feel real. Part of me is waiting for it to be taken away again. But another part… another part wants to believe this is what living is supposed to feel like.</em>' +
          '<br>',
      );
    }
    text('  ');
    if (t.parback === -35) {
      html(
        ' <strong>You:</strong> <em>' +
          'So, Farah, tell me about before you ended up at a servant at the Hasan Household.</em><br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          "Oh. Well, I was a nobody. I came to the Hasans when I was nine or so. My mother and father were hired as gardeners by Mr. Hasan, but they… got themselves into trouble after a couple of years. I dunno all the details but it involved stealing jewelry and other valuables from Mrs. Hasan's room. <br>" +
          '<br>' +
          'They were sentenced to fifteen years of hard labor at a prison camp outside Lake Tarnazok, But by then, Aisha and I had become best friends to Mr. Hasan adopted me. Not as a father-daughter thing but I became "part" of his household, like an indentured servant. <br>' +
          '<br>' +
          " I feel no remorse about my parents to be honest. They were thieves and I remember how they made a living out of robbing graves before we came to the Hasans. It's a dreadful story but I guess you've already been informed about that.  </em>" +
          '<br>',
      );
    }
    text(' ');
    if (t.parback === -34) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('Okay, ');
        show(t.girlname, '_girlname');
        text('. Tell me how it was like growing up with a dad who belonged to The Honorable Black Guard.');
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          "(Laughter) You make it sound like I'm a princess or something. Okay, first off, I have the best parents a girl could ever have. Dad was… is very protective; he's fun, encouraging and did everything to make me and mom happy. I've lost count on all the small \"adventures\" he took me out on – exploring the wilds, exploring Ikaanos… I had a blast when I was a kid.  <br>" +
          '<br>' +
          " The sad part of our story started when he became a permanent member of The Black Guard. Mom and I were taken to this holding facility in the outskirts, Fort Vishnu. They said we were in danger and dad believed them. It was a war going on around that time. When we arrived, they gave us our own little bungalow inside the perimeters. We even had our own bathtub and everything. It was really an upgrade to the apartment we used to live in back at Crow's End.. <br>" +
          '<br>' +
          " I think I was around 14 when we moved there. I made some new friends. Dad visited once every month – stayed for a week, then returned to the field of duty. We had a good first year but I remember how he eventually grew more and more tired and pessimistic… He seemed to age an entire year for each month and his mood wasn’t what I was used to. I even had a big fight with him, calling him names… It wasn't pretty. I know now that it was something serious going on. Something bad happened over at the lands of Haalu where he was stationed. Dad was very vague about his job so mom and I could only guess...      <br>" +
          '<br>' +
          " Eventually, we also noticed that we couldn't leave Fort Vishnu. I've always had a natural talent for gymnastics and wanted to compete at the gymnasium down in Ikaanos. Going there wasn't an option – even dad tried to convince the colonel but we couldn't leave under any circumstances. I was furious.  <br>" +
          '<br>' +
          " Eventually, when I was around 16, I escaped and made my way toward Ikaanos. It was stupid. I didn’t have any money to compete… Just a vague feeling that everything would be alright once I got there. The hunter squad of Fort Vishnu tracked me down, however, and my little adventure cost us our comfortable bungalow. We were now forced to live in a run-down dorm with the fort's gritter slaves.   </em>" +
          '<br>',
      );
    }
    text(' ');
    if (t.parback === -33) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('Alright, ');
        show(t.girlname, '_girlname');
        text('. Tell me about your past, before becoming Mrs. Sunderland.');
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          'Oh. Not much to tell, really. Unlike Connor, I come from a very simple background. I lived in Feeder\'s Canyon, as the daughter of a drunk onion farmer. My dad became depressed after my mother died, with all the hardships of having to run a household and grow crops. It was me and my older brother, Jacob. But Jacob didn\'t help with the household. He hated our father. Not because dad was mean – he was actually very kind despite drinking all the time. Dad was one of those who drank and became "himself" while being drunk, he became the man he was before mom died, while being drunk, until the wine turned him unconscious.  <br>' +
          '<br>' +
          ' During the last years, it was just me and dad. I eventually took a job as a farm maid; my brother had joined the military a year before that. Dad died two years after I left… <br>' +
          '<br>  Sorry, thinking about all this just makes me sad. </em><br>',
      );
    }
    text(' ');
    if (t.parback === -32) {
      html(
        " After a brief conversation with Seve, it's clear that the Pásztors - assuming she hasn't adopted a fake name - were not the kind of household where anything was lacking, except perhaps morals and sanity.  <br>" +
          '<br>' +
          ' She was brought up in a semi-ruinous castle, standing ancient and proud on the hills between Lake City and Ikaanos, even if its <em>' +
          'proudness</em> had crumbled for the past decades due to a serious state of disrepair. <br><br>' +
          " Seve found her home in the library, which she began exploring at an early age, marveling over Earth's ancient past and the secrets that dwelled on (and inside) Raana. It was here the girl grew her vivid interest in academics, anthropology and the occult.  <br>" +
          '<br>' +
          ' For some reason, Seve abandoned her parental home around the age of 16, making her way to The Academy in Whitehaven carrying nothing but a backpack, a blanket and 50 raanic dollars in her pocket. <br>',
      );
    }
    text(' ');
    if (t.parback === -31) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('Tell me a little more about you and your family. ');
        if (t.npc.status !== 10 && t.npc.masterlove <= 89) {
          text('And especially about your relationship with Gregory. What do you find so special with that guy?');
        }
        text(' ');
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        html(
          " Hmm… Family. It's a cause of great pleasure and great distress (laughter). <br><br>" +
            " Let's start from the beginning. My mother, ",
        );
        show(t.npc.mother, '_npc.mother');
        text(
          ', comes from Myrdalen, our ancestral home north of Raikan. I still speak a little Swedish and Lovisa know a few words but ',
        );
        show(t.npc.mother, '_npc.mother');
        html(
          " was, or is, a pure-blooded Scandi who keeps to the old ways. An Aesir devotee who knows about herbs, healing and how to traverse the woodlands outside Ikaanos. Lovisa and Tori's father's parents were of the common sod house dweller-type, their history lost during the tumultuous dark ages long ago. <br>" +
            '<br>' +
            ' My father was an Aesir too, resourceful and proud, but also kind and careful. He was almost like Gregory',
        );
        if (t.npc.status === 10) {
          text(', my ex-husband');
        }
        html(
          "; I guess it's true as they say - a girl is attracted to men who have the same mental aura as her father. <br>" +
            '<br>' +
            ' I meet Gregory when I was 19. He was 21. Our twins came a couple of years after that, and they grew up at the Erenor projects.  <br>' +
            '<br>' +
            ' Back then Gregory worked for house Teresto and we were pretty well-off, before he decided to "go his own way". I\'m partly to blame for that. (long pause) House Teresto used Gregory\'s excellent skills but gave him very little as payment. Sadly, Gregory wasn\'t suited as a business man in a decayed world like Ikaanos. He got even more… "exploited" after he made that move. After a rough couple of years, we were heavily in debt and had to sell ourselves into slavery, ending up at Mr. Robert\'s household. <br>' +
            '<br>',
        );
        if (t.npc.status !== 10 && t.npc.masterlove <= 89) {
          html(
            " And my attraction to Gregory? Well, he's the kindest person I know. He fought for his family through all the hardships and was the glue that held us together before Mr. Robert, or Robárt. It's Lovisa's fault (laughter). She had trouble pronouncing the á when she was younger and Mr. Robert stayed. Anyway. Some things happened there. At Mr. Robert's mansion. Gregory was too lenient against his household. I didn’t like how Mr. Robert took our daughters out on those long treks and bought them stuff at Amber Mall. Gregory believed that Mr. Robert was a kind person and that nothing was going on. But I had a bad feeling. <br>" +
              "<br> It's all in the past now. I still can't forgive him for that though. ",
          );
        } else {
          html(
            " Anyway. That's all in the past now, honey. I've found my new man. Gregory is kind and everything but he's not Ikaanos-material. He's like one of those dads you see in old 21-century sitcoms at The Cinematic House. Wholesome, careful… He's an \"anecdote\" from the past. <br>" +
              "<br> He's now also just a bleak memory from my <strong>past</strong>. ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === -30) {
      html(
        ' <strong>You:</strong> <em>' +
          "The great Arizona Adler. Tell me more about this enthralling, public woman that's now become a Redhavenite. Especially, how was it growing up as a daughter to Mordecai Adler?</em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(
          "Okay. Okay. Things have settled. A bit at least. To tell you the truth, it was far from your ordinary family setup. Mordecai fathered me when he was over 100 years old. I'm a daughter to his sixth wife, ",
        );
        show(t.npc.mother, '_npc.mother');
        html(
          ". He likes to discard his wives after they reach 30 or so. Can't blame him, I guess. He's a guy after all.<br>" +
            '<br>' +
            '  But he saw something special in me. That meant I was welcome to the imperial family. I could freely walk the courts of Ikaanos, talk to whomever I wanted, get whatever I wanted. He also gave me a fine education, grooming me to become his "governess of the north" after the subjugation of The Prometheus Alliance. That went well.',
        );
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === -29) {
      text(' ');
      if (s.ownadora === true) {
        html(
          ' <strong>You:</strong> <em>' +
            'We became… ehm, "friends" a week after you turned 18, right? But I wanna know more about the Adora that existed before she joined my household. </em>' +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text("Oh, haven’t I told you already? Okay, I'll amuse you once again");
          if (s.willpower <= 19) {
            text(' ');
            show(s.callname, '$callname');
            text('.');
          } else {
            text(' Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('.');
          }
        });
        text(' ');
      } else {
        html(
          ' <strong>You:</strong> <em>' +
            'Alright. I wanna hear more about you and your background. Who were you before ending up on the slave market?</em>' +
            "<br><br><strong>Adora:</strong> <em>Alright. I'll try to amuse you, Sir.</em> ",
        );
      }
      html(
        '<br><br><em>' +
          " Not that it's a fantastic story or anything. You know that I come from an impoverished household – those sod houses standing on top of Sentinel Hill overlooking Cole's Canyon? We used to live in the \"Ale brygger's\" house, as it was called before some raiders burned it to the ground. <br>" +
          '<br>' +
          ' Anyway, it wasn’t easy growing up in a place like that. My mother used to weave in all the dangers in stories and told us kids that if anything happened, we would meet up in Moon heaven, like it was… some kind of rendezvous point at a market. It made us feel better, though. She was a really nice mom… (long pause) <br>' +
          '<br>' +
          ' Eventually, as I turned 16, I decided to travel the world and explore things for myself. It didn’t end well, as you probably know. </em>' +
          '<br>',
      );
    }
    text(' ');
    if (t.parback === -28) {
      html(
        ' <strong>You:</strong> <em>' +
          'Soo… You were the queen of Red River Hills before I toppled your king. Right? Tell me more about your life as a vagrant-raider hybrid, or whatever I should call you.</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        html(
          "(Laughter) You speak like a true strategist. Well, I guess you'd had to be one in order to take that hill from us. Okay. I dunno where to start. <br>" +
            '<br>' +
            " I don't want to talk about my life before taking the road but what lead me to that decision was mainly a longing for something else. My mother always told me that I had this dark, sneaky thing in my eyes, like I was… an older soul who wanted to escape the boundaries of a home. <br>" +
            '<br>' +
            " I've never really liked staying in one place. Always been on the move, like… on a search without a goal. A couple of years after leaving my old life behind, I realized that the <strong>" +
            'search</strong>' +
            ' I was on had a more "inner" character, if you know what I mean. I had this strange, otherworldly feeling that told me I had a destiny to fulfill. That I was meant to be somewhere at a specific time or… be part of a grand adventure that would change the history of mankind. <br>' +
            '<br>' +
            " In either case, I later hooked up with Tom and James, yeah, those other two guys who were with me, and we carved out a small territory in Marston Swamps. I'd only been with them for six months before you came in and… defeated us. I know, we had a bounty on our heads and everything. They were a bad influence. But still decent guys, even if I only viewed them as acquaintances. ",
        );
        if (s.willpower >= 15) {
          text(
            ' I understand why you did what you did… but I’ll never forget it – how you came at us, how you tore everything apart.',
          );
        } else {
          text(
            "I understand why you had to take us out, though, Master, and I've left all that behind me. No hard feelings.",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === -27) {
      html(
        ' <strong>You:</strong> <em>' +
          "Alright, Rosita, tell me a little about your background. How things were before Furry's Tavern.</em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          '(Chuckle) You interested in that? You already met my past – Mi padre, Hernando. He has always been the pillar of… stability for his children. My mother, Gabriela, played a background life, acting like a proper housewife, while my father took care of the family business. Which wasn’t that very successful, apparently. My father has a too-good heart to make success in Ikaanos. This rabble of filth we call our home. He got fooled so many times when trusting people – other merchants, even other Christians. I always told him, "Eres un tonto crédulo!" (Laughter) And he would just shake his head and go about his business, accepting defeat. <br>' +
          '<br>' +
          ' My mother was a… Or is, although she has this disease, daño de rodilla, which makes her bound to the chair. But mother was such a cute little señorita when she was younger. Not even five feet tall, slim waist, black hair that moved like the sea at night. My dad got his heart diseased with desire when he saw her for the first time. They were so much in love. A sweet story that they still talk about over dinner today.   </em>' +
          '<br>',
      );
    }
    text(' ');
    if (t.parback === -26) {
      text(' ');
      t.npc.back1 = 11;
      html(
        ' <strong>You:</strong> <em>' +
          "Hmm… Farah. You're an exotic catch, no doubt. Tell me a little about yourself.</em><br><br>",
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        if (t.masterlove <= 59) {
          text(
            "Please! You gotta let me go! I'm not supposed to be here. I… I'm a freeborn servant from Redhaven. I was employed by the Hasan household but I'm not a slave! I… I'll play along nicely until this gets sorted. As long as you treat me with respect.",
          );
        } else {
          text(
            "Okay, sure. Things didn’t turn out very well for me, considering I just slipped into slavery because I'm hanging with Aisha. Tough luck, I guess.",
          );
        }
        html(
          '<br><br>' +
            " Anyway. My background? It's not that interesting really. I'm born in Redhaven as a peddler's daughter. My parents moved to Prometheus when I was 15, a month after I joined the Hasan household as a maidservant. I decided to stay – since Aisha took such a liking to me. It was a chance I couldn’t miss. <br>" +
            '<br>' +
            " My life before Aisha is just a distant, boring dream. I got used to moving in the halls of Emerald City, like a sister to one of the most prominent daughters – a Spheremaster's daughter! I guess I've learned that the political arena is… a dangerous game. <br>" +
            '<br>' +
            " I've also become quite a good dancer during my years as a servant. I'm very fit and my body's agile. It's a natural thing for me, I guess. Dancing is my passion. ",
        );
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === -25) {
      html(
        ' <strong>You:</strong> <em>' +
          "I feel I already know you pretty well, Miss Winton. Your background story and everything. Could you tell me a cool anecdote or something. From your past. There must be some gaps I've yet to discovered in that interesting mind of yours.</em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          "(Laughter) Anecdotes. Well, Sir, I'm pretty rich in those. Where to start. Ah. My brother, of course. <br>" +
          '<br>' +
          " One could say you know him pretty well, since you discovered his c… Since you've helped me with his… our problem. (long silence). But… But he was so much more. A kind soul, easily manipulated. We were both too kind really, and I blame my mother for that (smile). <br>" +
          '<br>' +
          " Did you know that my brother arranged a party once, at our home, probably three of four years ago? He called it \"The Hawk's Nest\". The day after, all of Crow's End and half of Hamilton Square had heard about it so you must've at least caught a whim of the loud noises and rumors circulating. He spent over 35,000 dollars on drugs, booze, entertainment and decorations. My father and mother were furious. That was a year's salary for a businessman of my father's caliber – spent in just 48 hours. Our parents were away, of course, in Hakusan, or New Tokyo as laymen call that kingdom.  <br>" +
          '<br>' +
          ' Is it bad of me to admit that I also had a pretty fun time at that party? (smile) I… didn’t do drugs but I did engulf an entire bottle of Côtes de Rouge. </em>' +
          '<br>',
      );
    }
    text(' ');
    if (t.parback === -24) {
      html(
        ' <strong>You:</strong> <em>' +
          "You were quite the catch. Hehe. And now you're here. Didn’t expect that. Right? Anyway, I really want to know more about you. You're intriguing! Please, enlighten me!</em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          '(Laughter) You caught me off guard. Injured, on the run, hadn’t slept properly for at least a week. That wasn’t a catch. You were hunting an injured animal. Regarding my personal story. Nah. Nothing to discuss. Are we done?</em>' +
          '<br>',
      );
    }
    text(' ');
    if (t.parback === -23) {
      html(
        ' <strong>You:</strong> <em>' +
          'Tell me more about your life before ending up with those guys over at Baltor hotel.</em><br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          "There's nothing to discuss, okay? I had no life. Just a poor urchin girl that scavvied the lands together with a group of other outcasts. <br>" +
          '<br>' +
          ' (Sad laughter) We… called ourselves "The Misfits" – which we really were, without a home, misunderstood by everyone, desperate… Aw, shit. Out ten people, only two lived to see adulthood.  </em>' +
          '<br>',
      );
    }
    text(' ');
    if (t.parback === -22) {
      html(
        ' <strong>You:</strong> <em>' +
          'Alright. Tell me how you ended up at Baltor Hotel. How long did you stay there? And how was your life before all that?</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          'Oh, I don’t know where to start. They called me "Luckie" over there, but I guess that name has many dimensions. And a lot of sarcasm. <br>' +
          '<br>' +
          ' Fortunately, I only stayed at the hotel for a week or two. Forgot to count the days. I was more busy trying to stay alive.  <br>' +
          '<br>' +
          " I'm… a peddler's daughter, originally. I had a father and a mother, both working in the trade business. My dad pulled a candy-wagon through the small villages north of Ikaanos. I say pulled, because he couldn’t afford a mule. I should say afford within quotation marks, really, because I believe he actually COULD afford a mule. He was such a cheap bastard, pardon my expression, saving at least 80% of all his revenue for \"rainy days\". Both my mother and father believed the end was coming, that something terrible would emerge from the stargate and conquer Raana, chasing humanity into the jungles. There are so many rumors going on up there in the villages. A person who gets too involved will eventually have a hard time knowing what's true and obscene fantasy. <br>" +
          '<br>' +
          ' Anyway… Growing up with my mother and father felt like… being a set of forgotten clothes in a wardrobe. You know, like that slightly too-tight jacket, hanging in there for years, when the rest of the world threw festivities, played games, read fascinating books and set out on great adventures. But I was there, in the closet, for weeks, months, years… Gathering dust. Looking out through the window, knowing that life was bubbling just a tenth of an inch away, on the other side of the glass. I could reach out and feel its warmth, but I was still a million lightyears away from actually experienced it. <br>' +
          '<br>' +
          ' Then, one day, not long before ending up at Baltor Hotel, I ran away. I believe my parents didn’t even care. They were just two gray figures gathering gold, letting days pass, all the way to their dark, cold graves. But I refused to live that life. I wanted adventure. And I got it. </em>' +
          '<br>',
      );
    }
    text(' ');
    if (t.parback === -21) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('Alright, Miss Dixon. Please, tell me more about your past and about your family. ');
        if (s.quest_velve >= 5) {
          text('You look familiar somehow…');
        }
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      html(
        ' <em>' +
          "Eh… Yeah. Well, I'm born and raised in the outskirts of Whitehaven. My father, the great Mr. Hensel Dixon, was a chief engineer in The Mastersphere. I'm tellin' you the truth. Everyone laughs when I mention that. The… story doesn’t have a happy ending, though. <br>" +
          '<br>' +
          ' About a year ago, he got… No, we got purged. Another engineer falsely accused us of siding with the rebellion. That my father somehow allowed them to open the hangar door and launch their attack against our… great Spheremasters. <br>' +
          '<br>' +
          " Father and mother was sent to a work camp in Red River and me and my twin sister, Avery, were sold into slavery. Last I heard, she's serving as a maid in The Docks somewhere. I've been waiting in a barrack for ten grueling months. And now I'm here. </em>" +
          '<br>',
      );
    }
    text(' ');
    if (t.parback === -20) {
      html(
        ' <strong>You:</strong> <em>' +
          'Hmm. Okay, a Red Tide girl, sitting here, before me. Your old cult really intrigues me. Please, tell me… How was it growing up under the yoke of The Oracle?</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 3) {
          text('6');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text('2');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text('4');
        }
        text(' ');
        if (t.back5 >= 7) {
          text('6');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === -19) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('Okay, ');
        show(t.girlname, '_girlname');
        text('. Once a nuisance, then a squatter at the Cinta Household… Now a member of the great ');
        show(s.pcLastName, '$pcLastName');
        text(
          ' family. But please, tell me something about before I first laid my eyes on you. Where did you come from? Who were your parents?',
        );
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        html(
          ' Alright, first off, I really have to apologize for my "bratty slut behavior" before when we worked for you, okay? We did actually have our eyes on your household but that didn’t give us the right to use your kindness to take food like that. <br>' +
            '<br>' +
            " Anyway, where I'm from? Well, I've been an urchin almost all my life. Feels like it, anyway. After getting separated from my parents all those years ago I took to the streets and… ",
        );
        if (t.masterlove <= 59) {
          text("Hmm… You know what, I don't want to talk about it. So… Got anything planned today?");
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === -18) {
      html(
        ' <strong>You:</strong> <em>' +
          'Little Talika. Girlfriend of the great Haruto Pai. Please, tell me, how was your life together with that esteemed martial artist? And who were you before ending up with him?</em>' +
          '<br><br><strong>Talika:</strong> <em>' +
          "Ehm… Well. I guess there is nothing holding me back now that he's… defeated. I accept I have a new Master. Mr. Pai was indeed a </em>" +
          'master<em>' +
          ' too. In many ways. He taught me history, philosophy and the Geiro way – how to use the sword. <br>' +
          '<br>' +
          ' Our life together was mostly spent in poverty, however. He was a great man with many ideas but most were not applicable here in Ikaanos. My primary chore was to comfort and please him when he was feeling down, which was very often in the last couple of months before his death. <br>' +
          '<br>' +
          ' Our goal was to flee the republic and settle anew in the remote valleys of Celior. I was ready to engage fully with him. Devote myself to the Geiro cause. But… All that was cut short. By you. </em>' +
          '<br>',
      );
    }
    text(' ');
    if (t.parback === -17) {
      html(
        ' <strong>You:</strong> <em>' +
          "So, Akari. You were the slave… or boss? Of those space marines in Kasey's Park. Tell me more about you and how you ended up there.</em>" +
          '<br><br><strong>Akari:</strong> <em>' +
          "(Laughter) You know so very little, my friend. Alright. I accept that you are my new Master. You won. You captured me in combat. It is the Red Tide's way. Like a breathing animal – sometimes filled with power, sometimes suffocated under the weight of a danger it cannot defeat. <br>" +
          '<br>' +
          ' I was indeed their "boss", as you call it. Or guide. The marines of Kasey\'s Park are, or were, of the tainted race. Their minds eaten by the Haalu worm, that darkness that dwells below the forsaken plateau. Humans are perfect vessels for the worm to spread itself and conquer the upper domains, eradicating what little remains of humanity while doing so. It is a side-effect. The worm does not see us as enemies. We are like simple flies on the wall.  <br>' +
          '<br>' +
          ' I was there to make sure they didn’t… spill into other vessels. I was keeping them in check. I was appointed their guardian, their shepherd, by The Red Tide. When you came, it meant a great danger. A risk of spreading the seed of the worm. Thankfully, your powerful weapons seem to have burned the worm away and killed it.  </em>' +
          '<br>',
      );
    }
    text(' ');
    if (t.parback === -16) {
      html(' OLD VALKYRIA TEXTS HAVE BEEN REMOVED!  <br>');
    }
    text(' ');
    if (t.parback >= -15 && t.parback <= -4) {
      html(
        ' <strong>You:</strong> <em>' +
          'Hey, no hard feelings, okay? The fight is over. I won. You have to accept what happened, alright? Now I just wanna know a little more about you. As a person? Who were you before losing the battle that brought you here?</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back3 <= 2) {
          text(' ');
          if (t.willpower >= 20) {
            html(
              "We'll see what's over and not… Further down the road (smile). Anyway. Okay. I can give you my life's story, even if it's nothing glorious. I was a raider's daughter before getting dogwashed, as they call it. You know… Taken into a prison camp. Spent a few years there before the place was overrun by minions belonging to a boss of some sort that was trapped there too. <br>" +
                '<br>' +
                " I and a couple of other guys made it out and we took the adventurer's path for a couple of seasons. It was a swell time. But… the good days finally came to an end when I picked a fight I couldn't win.  ",
            );
          } else {
            html(
              'I… I was nobody, really. My dad was a fighter, just like you, but I was made an urchin by age eleven or so, by ending up at a "worker\'s camp". More of a concentration camp if you ask me. I was held there as… goods. Not a fun time at all. The camp was assaulted by other raiders a couple of years ago and I could flee, together with some friends I\'ve made there. <br>' +
                '<br>' +
                " We scavenged, raid… Ehm, procured lost goods and got into fights. Just like normal scavvies. One day, we picked a fight we couldn’t win. Now I'm here.  ",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.back3 === 3) {
          html(
            " Who I was? Ha. I dunno what to say about that. It's not a nice story though. Anyway, here it goes. <br>" +
              '<br>' +
              " Before I got strong enough to fight on my own, I… I spent several years as a simple fuck-toy. Yeah, that's right. They call us gritter slaves but we're more or less cum-dumpsters, fire starters and tent raisers. It was a horrible life unless you were someone's favorite. And that someone had to be a kind Master or you'd be worse off than those who got shared by all the others. <br>" +
              '<br>' +
              " Last couple of years I was a pretty decent fighter but I guess I got involved with the wrong kinda enemy cuz' now I'm here with you – my defeater.   ",
          );
        }
        text(' ');
        if (t.back3 === 4) {
          html(
            'Hmm… I dunno what to say about that. Who I was? Just a stray cat, really. At least in my adult years. <br>' +
              '<br>' +
              ' The time before I could fight is just a bleak memory today. I sometimes dream about an old sod house. I knew I grew up there, in Marston Swamps. But I don’t remember much. ',
          );
          if (t.back1 <= 3) {
            text("Except my asshole of a father. But that's another story.");
          }
          text(' ');
        }
        text(' ');
        if (t.back3 === 5) {
          html(
            "Well, yeah, now I'm here and the past is the past. Okay. But if you really wanna know, I could give you the short story. <br>" +
              '<br>' +
              " I grew up outside Ikaanos, in the outskirts between Red River and Westside. I guess people call it Preacher's Woods. I belonged to a swamp tribe back in my younger years, when I was a child. Things turned sour a couple of years ago, however, and I ended up as a roaming fighter. ",
          );
        }
        text(' ');
        if (t.back3 === 6) {
          html(
            "(Laughter) The battle that brought me here? You make it sound so epic. Well, there's not much to tell, really. I've been a simple girl all my life. I had an older boyfriend, we hooked up maybe five years ago or somethin', and he taught me everything he knew about fighting. Not enough, apparently! <br>" +
              '<br>' +
              ' And, ehm, my parents were boatbuilders. Not some fancy battlecruisers or anything, just simple wooden boats for poor fishermen. Dad had some problems with alcohol so he never really got up from the dirt if you know what I mean. He blamed my mother for that. Tellin\' us that she were always so "fucking negative" and unloving towards him. That\'s why he had to drink cheap whiskey. To calm his nerves. ',
          );
        }
        text(' ');
        if (t.back3 >= 7) {
          html(
            '(Laughter) An unfair battle! I was outnumbered – or at least outgunned! Well, okay. The girl I was before? <br>' +
              '<br>' +
              'My dad and mom were of the poorer kind, living in a sod house in Marston Swamps together with other riff-raffs that couldn’t make a living in the real city. We dreamt of the concrete apartments in The Docks and Westside, for the "lower middle-classes". My cousin lived in Erendor Projects. I was so envious of her.  <br>' +
              '<br>' +
              " Anyway, parents made a livin' from collecting edibles, scrap and working the rice fields of that old mansion north o' Cole's Canyon. It paid just 1/3 of the salary of Westside Assembly Plant but dad always got turned down by the foreman up there so we had to break our backs out on the paddies… Yeah. That sums up my story pretty good. ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === -3) {
      html('  <strong>You:</strong> ');
      el('em', {}, () => {
        text('Alright, ');
        show(t.girlname, '_girlname');
        text(
          ". I imagine you've seen a lot, considering your age. Please, tell me your life's story. It must be full of adventures!",
        );
      });
      html('<br><br>');
    }
    text(' ');
    if (t.parback === -2) {
      html(
        ' <strong>You:</strong> <em>' +
          'Alright. I wanna know more details about your past. I guess it wasn’t that very easy, considering what the slave handler told me about you.</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 3) {
          html(
            "Well, Sire, what can I say? That's definitely right. I'm not a pretty story. No pretty story at all. Been abused, used and tossed out o' my house at early age. Guess I was around twelve or so when I had to fend for myself. And that made me lucky – some girls had to walk the streets as early as nine or ten. At least I was a head taller than the younger ones. <br>" +
              '<br>' +
              " Spent my teens living in drainage pipes, abandoned factories or in the basement of old men who needed a helpin' hand and something nice to look at. Not much else to say. ",
          );
        }
        text(' ');
        if (t.back5 === 4) {
          text(' ');
          if (t.back6 === 1) {
            t.gname = 'Lassie';
          }
          text(' ');
          if (t.back6 === 2) {
            t.gname = 'Fjorda';
          }
          text(' ');
          if (t.back6 === 3) {
            t.gname = 'Michaela';
          }
          text(' ');
          if (t.back6 === 4) {
            t.gname = 'Danaria';
          }
          text(' ');
          if (t.back6 === 5) {
            t.gname = 'Aria';
          }
          text(' ');
          if (t.back6 === 6) {
            t.gname = 'Rebel';
          }
          text(' ');
          if (t.back6 === 7) {
            t.gname = 'Ota';
          }
          text(' ');
          if (t.back6 >= 8) {
            t.gname = 'Vrixa';
          }
          text(
            ' He was right about that, Sir. Well, what can I say? I was tossed out by mother around my twelfth birthday, along with the one thing that actually saved me. My trusted companion ',
          );
          show(t.gname, '_gname');
          html(", a street dog who'd stayed with us for a year or two.  <br><br> Me and ");
          show(t.gname, '_gname');
          html(
            ' took on the world together. She saved me from rapists, kept me warm through the monsoons and even brought me food when I was starving. That dog was with me for five years. After she died, things went downhill, which eventually made me end up at the market. <br>' +
              '<br>' +
              ' Slave rescued by Dog. Funny. That sounds almost like a title for one of them novels selling at book stores. Part II: Dog died, slave got caught. ',
          );
        }
        text(' ');
        if (t.back5 === 5) {
          html(
            "Yeah. But that's only half my story. The other part is much darker… And I'll be honest with ya, because a man who asks nicely deserves an answer. <br>" +
              '<br>' +
              " I was tossed out at an early age by my asshole of 'a parents. But it didn’t take many years until I got snatched up by a brothel owner who put me to work in his house of pleasures. To be honest, and this is the sickest part of it all, having older men, and sometimes women, pay me for sex, several times a day, was a better life than staying in the cold outside, alone, chased by slavers, rapists, raiders and other inhuman creatures. At least I had a warm bed and got fed properly. <br>" +
              '<br>' +
              " Now, I don’t wanna idolize the brothel work. It's disgusting and I was way too young. But it is what saved me, and it kinda shows how bad things are here in Ikka, right? ",
          );
        }
        text(' ');
        if (t.back5 === 6) {
          text(' ');
          if (t.back6 === 1) {
            t.gname = 'Mr. Fallon';
          }
          text(' ');
          if (t.back6 === 2) {
            t.gname = 'Mr. Donovan';
          }
          text(' ');
          if (t.back6 === 3) {
            t.gname = 'Larry';
          }
          text(' ');
          if (t.back6 === 4) {
            t.gname = 'Mr. Folchrist';
          }
          text(' ');
          if (t.back6 === 5) {
            t.gname = 'Mr. Templar';
          }
          text(' ');
          if (t.back6 === 6) {
            t.gname = 'Mr. Butcher';
          }
          text(' ');
          if (t.back6 === 7) {
            t.gname = 'Mr. Hellchrist';
          }
          text(' ');
          if (t.back6 >= 8) {
            t.gname = 'Old Joe';
          }
          html(
            " Well, he knows nothin', okay? ... But I admit, Sir; things haven’t been very easy. Father tossed me out when I was 12 or so, for not obeying him properly. So, I took to the streets, wasted a couple of weeks inside an abandoned container in this desolate place of Marston Swamps. It was awful. I slept next to 15-year-old-girls who'd been lost in denaar heaven for several days in a row. All skinny and pale, looking like corpses, but with this strange smile across their faces. <br>" +
              '<br> Then, he came. ',
          );
          show(t.gname, '_gname');
          html(
            ". Yeah. He took a pity on me, gave me food, shelter, said I could stay with him. That he'd keep me safe. He's also a drifter, homeless, but of his own choosing. Had a camp down in Kasey's Park, where he'd stay through the monsoons and when he was busy craftin' various market stuff he sold at Watery.  <br>" +
              '<br> If it wasn’t for ',
          );
          show(t.gname, '_gname');
          html(
            ", I'd not be alive today. He never asked anything from me, like my dad did; he was just… there. A helping hand. A shoulder to lean on. He taught me about kindness. That there were still hope in this world. <br>" +
              '<br>' +
              ' Too bad it only lasted for a couple of years before he… went away. Nothing I wanna talk about. Okay. So, there you have it. ',
          );
        }
        text(' ');
        if (t.back5 === 7) {
          html(
            " Well, he's right. What would you expect from such a deplorable kitten as me? My abusive father threw me out one day when I…. fought back, calling me an ungrateful cunt who now would have to taste the bitter reality of life due to my insolence. <br>" +
              '<br>' +
              ' And my father was right too. Just as the slave handler. It wasn’t pretty. What I had to do out there to survive. It didn’t take many years until I\'ve "done it all" – gold walkin\', begging, thievery, scavenging. … And I guess that sums my life up pretty well. Living hand to mouth. I didn’t count the days. It was just… routine. Then, one day, I suddenly stood before you, in that slave market. ',
          );
        }
        text(' ');
        if (t.back5 >= 8) {
          text(' ');
          if (t.back6 === 1) {
            t.gname = 'my two little sisters';
          }
          text(' ');
          if (t.back6 === 2) {
            t.gname = 'and my older drunkard brother';
          }
          text(' ');
          if (t.back6 === 3) {
            t.gname = "and my two cousins – yeah, my father's sister lost herself to the D";
          }
          text(' ');
          if (t.back6 === 4) {
            t.gname = 'my five younger siblings';
          }
          text(' ');
          if (t.back6 === 5) {
            t.gname = 'my older sister';
          }
          text(' ');
          if (t.back6 === 6) {
            t.gname = 'my two twin brothers';
          }
          text(' ');
          if (t.back6 === 7) {
            t.gname = 'my two older sisters';
          }
          text(' ');
          if (t.back6 >= 8) {
            t.gname = 'my five younger brothers';
          }
          text(' ');
          if (t.back6 === 1) {
            t.ganame = 'Weeping Orphans';
          }
          text(' ');
          if (t.back6 === 2) {
            t.ganame = 'The Drunken Apes';
          }
          text(' ');
          if (t.back6 === 3) {
            t.ganame = 'The Inquisition';
          }
          text(' ');
          if (t.back6 === 4) {
            t.ganame = 'Spice Kids';
          }
          text(' ');
          if (t.back6 === 5) {
            t.ganame = 'Spice Girls';
          }
          text(' ');
          if (t.back6 === 6) {
            t.ganame = 'The Dragonettes';
          }
          text(' ');
          if (t.back6 === 7) {
            t.ganame = 'The Ravens';
          }
          text(' ');
          if (t.back6 >= 8) {
            t.ganame = 'Raven Crew';
          }
          html(
            " Oh, yeah? What did he tell? Well, he's right it's not a pretty story, but that doesn’t come as a surprise, I guess?  <br>" +
              "<br> My parents were really poor, tryin' to feed me and ",
          );
          show(t.gname, '_gname');
          html(
            '. Papa demanded things from me that no child should have to do, and my mother was always busy with some work of sorts, scrapping, fishing or doing leather sheets captured by local hunters. <br>' +
              '<br>' +
              ' Finally I was dispersed off, like some cracked wooden bowl, thrown into the gutters. I had to fend for myself in a world that wanted to eat me alive – dangers in every corner, always someone who wanted to do something bad with me. That first year was horrible, before I got the hang of it. It was the gangs that saved me from joining the mud in Marston swamps; other urchins that had the same problem as I.  <br>' +
              '<br>' +
              ' The gangs were around a dozen kids strong. Together, armed with rocks, sticks and slingshots, we were as effective as four fully grown raiders. My gang was called ',
          );
          show(t.ganame, '_ganame');
          text(". Maybe you've heard of it? ");
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === -1) {
      html('  <strong>You:</strong> ');
      el('em', {}, () => {
        text("Your life can't have been easy, ");
        show(t.girlname, '_girlname');
        text('. Please, tell me something about it. Your younger years. ');
        if (t.age <= 20) {
          text("I mean, you're still young. I'm referring to your childhood.");
        }
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text('  ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 3) {
          text(' ');
          if (t.back6 === 1) {
            t.ganame = 'Johan';
          }
          text(' ');
          if (t.back6 === 2) {
            t.ganame = 'Daniel';
          }
          text(' ');
          if (t.back6 === 3) {
            t.ganame = 'Todd';
          }
          text(' ');
          if (t.back6 === 4) {
            t.ganame = 'Marcus';
          }
          text(' ');
          if (t.back6 === 5) {
            t.ganame = 'Patrick';
          }
          text(' ');
          if (t.back6 === 6) {
            t.ganame = 'George';
          }
          text(' ');
          if (t.back6 === 7) {
            t.ganame = 'Nicolas';
          }
          text(' ');
          if (t.back6 >= 8) {
            t.ganame = 'John';
          }
          text(' ');
          if (t.back6 === 1) {
            t.bropro = 'became an Academy lecturer';
          }
          text(' ');
          if (t.back6 === 2) {
            t.bropro = 'made some money in the assembly industry';
          }
          text(' ');
          if (t.back6 === 3) {
            t.bropro = 'managed to become a janitor on Em Island';
          }
          text(' ');
          if (t.back6 === 4) {
            t.bropro = 'became this fancy janitor at a large mansion';
          }
          text(' ');
          if (t.back6 === 5) {
            t.bropro = 'did good money as a merchant';
          }
          text(' ');
          if (t.back6 === 6) {
            t.bropro = "became a smith's apprentice";
          }
          text(' ');
          if (t.back6 === 7) {
            t.bropro = 'did some great money as a scrapper';
          }
          text(' ');
          if (t.back6 >= 8) {
            t.bropro = 'managed to score a dream job as a janitor';
          }
          text(
            ' Ehm, alright. What is there to tell, really? My parents died when I was around twelve, I think, which forced me and my brothers out on the streets. My older brother, ',
          );
          show(t.ganame, '_ganame');
          text(
            ', he really made a shot for success but never cared about me once he established himself, that bastard. He ',
          );
          show(t.bropro, '_bropro');
          html(
            ' or something.  <br><br>' +
              " Yeah, so, after that, I kinda tried to make it too but obviously failed. Just my fucking luck. It's been many tough years of starvation, avoiding slavers and freezing my tits off. ",
          );
        }
        text(' ');
        if (t.back5 === 4) {
          html(
            " Ehm. Okay. It's not a fancy story, however, like you read about in novels. My parents died early, after losing it completely. There are many things I could tell you about that but I'm happy with just keeping them as foggy memories. <br>" +
              '<br>' +
              ' My second chapter then… Okay. There I was; a thin, twelve-year-old girl trying to make it alone in Raana. No relatives that could care for me, no government that cared. People either wanted to capture me as a slave, kill me for sport or abduct me so I could join their cult. <br>' +
              '<br>' +
              ' I eventually ended up with a crew, but also took a few months in a Redhaven orphanage, but those places were more like prisons than homes. You had to be a "Yes, mam!" to survive in there – working long hours with sewing and repairing cloaks and horse harnesses. The crew was my only home, however; drifting around Redhaven, sleeping in abandoned cellars, throwing parties in Marston swamps. Yeah. The only fun memories I have. ',
          );
        }
        text(' ');
        if (t.back5 === 5) {
          text(' Hehe. You wanna hear the ');
          if (t.age <= 22) {
            text('cute little');
          }
          html(
            " urchin girl's story? You think that'll amuse you? Well, sure. I could tell you a thing or two about what life is really about out there. <br>" +
              '<br>' +
              ' My folks perished to The Great D. But that didn’t bother me. They were never any good parents. At least not my father. … I became an outcast around eleven I guess; crying myself through the first months, until I found some friends that were okay. A gang of other kids that didn’t wanna to sell, kill or abuse me.  <br>' +
              '<br>' +
              " We avoided trouble by living in the… Well, I don’t know if I should tell you this but there are some hidden drainage tubes out in Kasey's Park, goin' in all possible directions. It's like this great labyrinth, hundreds of rooms and pipes with easy access to everywhere. One pipe led down to the river, so we could fish, another led to this huge underground silo where we could find hidden caches of canned food and other stuff. <br>" +
              '<br> Then, things happened and I ended up at that market. End of story. ',
          );
        }
        text(' ');
        if (t.back5 === 6) {
          text(' Hmm… Okay. Where to start. I might be a simple ');
          if (s.age <= 23) {
            text('girl');
          } else {
            text('woman');
          }
          html(
            ' but I have to tell ya that my story is far from what you should call "simple". <br><br>' +
              ' After my parents died, I ended up at this orphanage. ',
          );
          if (t.back6 === 1) {
            text(
              'It was a terrible place, full of lice climbing the walls and with caretakers who didn’t really know what the word "care" meant.',
            );
          }
          text(' ');
          if (t.back6 === 2) {
            text(
              "It was a terrible place where they made older girls prostitute themselves to be able to feed us younglings. But I guess most of that pussy cash went into our caretaker's own pockets – cuz I remember going hungry almost all the time.",
            );
          }
          text(' ');
          if (t.back6 === 3) {
            text(
              'It was a relatively safe place, at least until the new caretaker arrived, who transformed it into a sweatshop. I ran about two weeks after she arrived. ',
            );
          }
          text(' ');
          if (t.back6 === 4) {
            text(
              "It was a bad place – run by two kiddie gangs that abused the other children. The caretakers didn’t bother, they were too weak to stand up against the boys who they'd once taken in when they were babies. (laughter). Tough luck.",
            );
          }
          text(' ');
          if (t.back6 === 5) {
            text(
              'It was the usual "children\'s home" – sweatshops in the basement, stuffed dormitories and an old playground on the front that looked good for those who passed by.',
            );
          }
          text(' ');
          if (t.back6 === 6) {
            text(
              'It was a strange place, run by The Brotherhood of Ryzaan. They were good, but the neighbors didn’t like em so they had to shut down, leaving us kids to take care of ourselves.',
            );
          }
          text(' ');
          if (t.back6 === 7) {
            text(
              'It was a strange place, run by this lonesome scientist, Mr. Hersley, I believe his name was. A real oddball. Left the cooking, cleaning and repairing to us kids. It do us good, though, preparing us for the outside world. ',
            );
          }
          text(' ');
          if (t.back6 >= 8) {
            text(
              'However, it wasn’t a real children\'s home. They had a sweatshop downstairs that we used to call "The Room of Horror", as the caretaker would let unruly children work there for 12 hours straight. And it didn’t take much to be deemed unruly, if you know what I mean.',
            );
          }
          html(
            '<br><br>' +
              ' After that, I walked the streets, scavving, hunting, surviving. Just like all the other urchins and homeless freebooters. I could tell you a thousand stories about the strange sights, old ruins and odd people I saw. Ikaanos has so many layers. ',
          );
        }
        text(' ');
        if (t.back5 === 7) {
          text("Well… I'm just your standard low-life girl, ");
          show(s.callname, '$callname');
          html(
            '. Nothing to say really. I shared the same fate as a thousand other kids did then and still do today. <br>' +
              '<br>' +
              ' My no-good parents died early and I was left alone after getting\' separated from my younger sister, walked the streets, did scavenger runs to survive, found a "protector" boyfriend, hid in old drainage pipes and cried my eyes out from happiness every time I caught a fish in Red River. <br>' +
              "<br> There's not much else to tell, really.  ",
          );
        }
        text(' ');
        if (t.back5 === 8) {
          text(' ');
          if (t.back6 === 1) {
            t.ganame = " Marston Avenue at a place called Ruler's Street";
          }
          text(' ');
          if (t.back6 === 2) {
            t.ganame =
              "Westside Heights, close to the Assembly Plant – in that neighborhood that catches that silvery dust from one of the chimneys. It's called Silver Heaven.";
          }
          text(' ');
          if (t.back6 === 3) {
            t.ganame =
              "Loover's Canyon, part of Marston Swamps. Great place, if you have three armed guards standing at your door during the nights.";
          }
          text(' ');
          if (t.back6 === 4) {
            t.ganame = 'Marston Avenue, on Boxom Street. Close to that Michale Graves statue.';
          }
          text(' ');
          if (t.back6 === 5) {
            t.ganame =
              "Marston Swamps, in the better areas, where you'd only had a 25% chance of getting robbed at night.";
          }
          text(' ');
          if (t.back6 === 6) {
            t.ganame = 'Georgetown, close to Watery Eyes. ';
          }
          text(' ');
          if (t.back6 === 7) {
            t.ganame = 'Swedetown, not far from Watery Eyes.';
          }
          text(' ');
          if (t.back6 >= 8) {
            t.ganame = "between Raikan and Watery Eyes, in a place called Lurne's Estates.";
          }
          html(
            " I'm just a simple urchin, Sir. I can't provide any tales that would interest you. <br><br>" +
              ' Alright. Here it goes. Parents died when I was young, due to fox drink and the resin. It was more common that your parents were on the D than not on the D where I lived as a child. Haha, we had this shack in ',
          );
          show(t.ganame, '_ganame');
          text(
            ". My father was a piledriver – he gathered dead bodies and threw them in the graves down in Massie. My mom was a whore during sunny days and an oyster chucker when the monsoon roared. Yeah. That's it.    ",
          );
        }
        text(' ');
        if (t.back5 >= 9) {
          html(
            "Ehm. It's nothing really. Nothing that could interest you. Well, okay. I'll tell you the small details I actually remember. <br>" +
              '<br>',
          );
          if (t.back6 === 1) {
            text(
              ' My parents were drifter-farmers, taking us kids with them from field to field. They were kinda like the group below peasants, almost of the same value as ranch slaves.',
            );
          }
          text(' ');
          if (t.back6 === 2) {
            text(
              "I recall how my parents lived in this small shack close to Red River, during good days. When the rains started, we headed into the city and stayed with my uncle. I remember how we were eleven kids sleeping in this crammed room, lookin' like a litter of puppies sucking a bitch's tits. ",
            );
          }
          text(' ');
          if (t.back6 === 3) {
            text(
              "My entire family lived on my mother's whoring. Father was a drunkard of a pimp, even tellin' how me and my older sister would join his enterprise once we came of age. Mother was okay with it, doing her business as your regular oyster chucker. She even scored time with some upper-class gentlemen at a few occasions. Mama could make so much money on those nights that not even father could spend it all on booze. ",
            );
          }
          text(' ');
          if (t.back6 === 4) {
            text(
              "My parents were actually pretty well off from the start, livin' as leather crafters in Marston Avenue, producing punching bags to the local Karate Club and even boots to middle-class folks. Then… The D and the booze took em'. Slowly but surely. It wasn’t pretty.",
            );
          }
          text(' ');
          if (t.back6 === 5) {
            text(
              "I recall how my parents made a living from collecting scrap and stuff left behind by real scavvies. They dreamed of joining that profession, learning the difference between iron and steel, and knowing how the magical durasteel felt in their hands. But they didn’t have the brains, nor the discipline. … Denaar finally took 'em. And it wasn’t a pretty sight for us kids.",
            );
          }
          text(' ');
          if (t.back6 === 6) {
            text(
              'My parents were not of the best kind, really. Dad was a mess, mother too, being abused by him and his brother. Mother was younger than my father, who took her in from the streets when she was barely a teenager. Then, dad died a slow death from what the local medic ',
            );
            if (s.av_aca <= 24) {
              text('said was something called cancor? A sickness to the head.');
            } else {
              text('judged to be a brain tumor. Easily cured by a tendstim, but we couldn’t afford that.');
            }
            text(
              ' Mother then saw no other option than to take to the streets to support us two kids. She got killed during her first month at work.',
            );
            t.molast = true;
          }
          text(' ');
          if (t.back6 >= 7) {
            text(
              "My parents were of the typical super-low class kind – drinking, fighting and barely feeding us kids. Dad was the worst. My mother had kind days but daddy almost always made sure they'd end badly. I don’t think he had any real work. A beggar, a thief and a no-good scavenger who was too drunk to do it properly. So sad. Just bad memories really.",
            );
          }
          html('<br><br>');
          if (t.molast === true) {
            text('With both parents gone');
          } else {
            text('Then, after they died');
          }
          html(
            ", I did what most urchins did, tried to find a gang so I could live through the first months. Years followed, even if I didn’t keep a count on how many; it's all really blurry to be honest. We kids had more important stuff to care about, like surviving, getting food and avoiding dangers. Our only almanac was watching our own bodies grow. <br>" +
              "<br> End of story. You know the rest, I'd recon. ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 0) {
      html(
        ' <strong>You:</strong> <em>' +
          'So… A simple girl like you… Could you offer me an interesting story? Please, tell me about your background.</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 3) {
          html(
            "Hmm… Dunno if there's much to tell really, Master. I've been a road-stricken girl all my life. Livin' from camp to camp, after leavin' home. My parents were both \"on the D\", so they had other worlds to care about than mine. <br>" +
              '<br>' +
              " Gout out when I was about ten or so. Took a few years to get things straight. Ended up with the Marston gang but didn't like their leader very much. Rest of my years have been nothing but getting' food, sleepin' in old drainage pipes, doing scavvie tours and avoiding slavers. <br>" +
              '<br>' +
              " I've been pretty successful I'd say, apart from the slaver thing. For obvious reasons. I'm here, right? ",
          );
        }
        text(' ');
        if (t.back5 === 4) {
          text(' ');
          if (t.back6 === 1) {
            t.gname = 'Fancy Jenny';
          }
          text(' ');
          if (t.back6 === 2) {
            t.gname = 'Kasey Chasey';
          }
          text(' ');
          if (t.back6 === 3) {
            t.gname = 'Ambrosia';
          }
          text(' ');
          if (t.back6 === 4) {
            t.gname = 'Goodenough Jenny';
          }
          text(' ');
          if (t.back6 === 5) {
            t.gname = 'Weeping Sue';
          }
          text(' ');
          if (t.back6 === 6) {
            t.gname = "Lickin' Lilly";
          }
          text(' ');
          if (t.back6 === 7) {
            t.gname = 'Walrus Wilma';
          }
          text(' ');
          if (t.back6 >= 8) {
            t.gname = 'Deep Adele';
          }
          html(
            " I dunno if there's anything that could entertain ya', Sire. I've been an urchin since about I was a ten or somethin'. Left my parents on my own accord as they were completely blown out by the resin. My father was a really good scavenger before everythin' went downhill. He could bring home stuff in one day that'd sell for an entire golden dollar. That bought us enough food to last for two days. <br>" +
              '<br>' +
              "My mom was a gold walker. Really famous back in her younger years. Got er' money that we lived off a long time. ",
          );
          show(t.gname, '_gname');
          html(
            " if you've heard of her? <br><br>" +
              "Lived my alone years mostly in an old factory together with these other kids. We had a protector. She's also famous, just as my mom. Gave raiders blowjobs to leave us kids alone. Ralina Williams. Should ring a bell with every Redhavenite!<br>" +
              '<br> Well. That about sums up my story, Sir.',
          );
        }
        text(' ');
        if (t.back5 === 5) {
          html(
            'Oh. Well. Before I ended up on the streets? Father and mother were no good, as I had to run away eventually. Dunno if I wanna talk about that time. <br>' +
              '<br>' +
              " I can't remember when I got urchinised, but I knew I was old enough to fight and protect myself. Most men who tried to catch me ended up with scratched faces and bleeding noses. Ended up at an orphanage for a year or two, before I ran away again. The keeper of that house, in Westside it was, yeah, she used us in her sweatshop at least ten hours a day. It was a horrible I tell ya.  The place was called ",
          );
          if (t.back6 === 1) {
            t.gname = "Ambira's Heaven";
          }
          text(' ');
          if (t.back6 === 2) {
            t.gname = 'Little Girl Orphanage';
          }
          text(' ');
          if (t.back6 === 3) {
            t.gname = 'Dolores Home for young girls';
          }
          text(' ');
          if (t.back6 === 4) {
            t.gname = 'Good Girls Orphanage';
          }
          text(' ');
          if (t.back6 === 5) {
            t.gname = 'Weeping Girls Orphanage';
          }
          text(' ');
          if (t.back6 === 6) {
            t.gname = 'Yes Sir Orphanage';
          }
          text(' ');
          if (t.back6 === 7) {
            t.gname = 'Providence Orphanage';
          }
          text(' ');
          if (t.back6 >= 8) {
            t.gname = 'Lost Girls Orphanage';
          }
          text(' ');
          show(t.gname, '_gname');
          text(
            " or something, if you've heard of it. Got shut down by Skyguard for unknown reasons. Anyway, then I lived in a drainage pipe below a factory. Days spend gathering food and protecting myself. Yeah. That's about it, Sir. ",
          );
        }
        text(' ');
        if (t.back5 === 6) {
          text(' ');
          if (t.back6 === 1) {
            t.gname = 'Felix Lotus,';
          }
          text(' ');
          if (t.back6 === 2) {
            t.gname = 'Sir Barian,';
          }
          text(' ');
          if (t.back6 === 3) {
            t.gname = 'Lembar Hood,';
          }
          text(' ');
          if (t.back6 === 4) {
            t.gname = 'Lazarus Key,';
          }
          text(' ');
          if (t.back6 === 5) {
            t.gname = 'Weeping Tom,';
          }
          text(' ');
          if (t.back6 === 6) {
            t.gname = 'Tremendous Jack,';
          }
          text(' ');
          if (t.back6 === 7) {
            t.gname = 'Jackhammer Joe,';
          }
          text(' ');
          if (t.back6 >= 8) {
            t.gname = 'Daniel Lindqvist,';
          }
          html(
            " Hmm. Well, good Sir, I don’t wanna talk about my parents, okay. They're the reason I ended up as an urchin when I was 12 or 13 or something.  <br>" +
              '<br>' +
              " My years on the streets were hard. I had to… find a protector or I'd be meat to the slaughterhouse. A protector in the from of a grown man, who'd use me for what I was good for, if you know what I mean. It was terrible at first, but the alternatives were much, much worse. I heard some girls endin' up as slaves at them Spheremasters. The stories… Man. I couldn’t sleep thinkin' about their fate. <br>" +
              '<br>I was lucky compared to many other sisters. My protector, ',
          );
          show(t.gname, '_gname');
          html(
            ', was a raider-adventurer. He was a man hard to define. I tended to his camp, cooked his dinner and polished his armor. Eventually I ended up as his bedwarmer, but it was never anything overly-violent. <br>' +
              '<br> Last couple of months before ending up here, I lived mostly alone after ',
          );
          show(t.gname, '_gname');
          text(' took an arrow to the knee. Girls like me really need a protector. ');
          if (s.masterlove <= 39) {
            text('I hope you can fill that gap, Sir.');
          }
          text(' ');
        }
        text(' ');
        if (t.back5 === 7) {
          text(' ');
          if (t.back6 === 1) {
            t.gname = 'Stropping Elma';
          }
          text(' ');
          if (t.back6 === 2) {
            t.gname = 'Elsa Lee';
          }
          text(' ');
          if (t.back6 === 3) {
            t.gname = 'Dakota Skye';
          }
          text(' ');
          if (t.back6 === 4) {
            t.gname = 'Vicky Sweete';
          }
          text(' ');
          if (t.back6 === 5) {
            t.gname = 'Mona Valentine';
          }
          text(' ');
          if (t.back6 === 6) {
            t.gname = 'Nadya Silver';
          }
          text(' ');
          if (t.back6 === 7) {
            t.gname = 'Pontiac Moira';
          }
          text(' ');
          if (t.back6 >= 8) {
            t.gname = 'Christy Candy';
          }
          text(
            " What do you want to know? Not discussin' my father. My mother, sure. She was a famous gold walker back in her… well, golden years. She was known as ",
          );
          show(t.gname, '_gname');
          html(
            ", if you've heard of her? <br><br>" +
              ' My post-parent life… Not much to say about that either, sorry good Sir. Went in and out of orphanages, got myself involved in a lot of trouble, except for the "great year" I spent outside the city as an adventurer together with another gang. Slept in old houses, always hungry, took the gold-walkin\' way a couple of times myself. Good money, but dangerous. Well. That\'s it. ',
          );
        }
        text(' ');
        if (t.back5 === 8) {
          html(
            "Ehm. Well. Simple is not a good way to describe my life, Sir. I'm an urchin, but I've actually learned how to read and my tale is like a story from a novel or something. I could be a famous writer given the proper materials. <br>" +
              '<br> Don’t wanna discuss my early years. Sorry. Maybe later. <br><br>' +
              " My urchin years on the other hand. Wow. I could go into details about lost tunnels underneath Ikaanos, the people living below the streets, in a place called The Shadow World. I could marvel a crowd with stories about the organized cults planning and watching the currently governing bodies of The Republic and how they're recruiting entire armies until the day of reckoning.  <br>" +
              '<br>' +
              ' I could tell you about the million tears shed by Ikaanos\' lost kids, but also the million laughs shared at the fireplaces at night. The culture surrounding those you call "simple" is more genuine, more real and more "advanced" than anything found in Emerald City. And that society is where I come from. With pride!  ',
          );
        }
        text(' ');
        if (t.back5 >= 9) {
          html(
            "Oow. Well, Sir. I don’t wanna discuss anythin' about my parents, okay? Leave that for another day. It's not a very funny story. <br>" +
              '<br>' +
              " And there's not much fancy stuff to mention in regards to my younger years either. I got to be an outcast early. Can't remember exactly when I took to the streets but it was before I had proper tits. ",
          );
          if (t.body <= 2) {
            text('Even if the ones I have now are rather small.');
          }
          html(
            '<br><br>' +
              " I survived the first two years in an old underground silo. It was me and over 50 other urchin's living there and I knew of over a hundred others who'd grown up in that exact spot. Cold, damp and dark. But safe. It's still a secret, one of them places Skyguard never look, where a girl can disappear if someone's lookin' for her. <br>" +
              '<br>' +
              " Right before endin' up at the market, I was more of an adventurer, tryin' do earn my keep by doing scavenger runs, collecting wood and stones out in the forests and hunting small games. Yeah. And there ends my story. Not so interesting, right? ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 1) {
      text(' ');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(': ');
      });
      el('em', {}, () => {
        text('You wanna know about my background? My life as a child? Not much to say, if I should be honest with ');
        if (t.hard >= 1) {
          text("ya'");
        } else {
          text('you');
        }
        text(
          ". We were really, really poor. Didn’t own any property. My parents were drifters and we stayed in all kinds of places during my younghood. Yeah, younghood. I can't say I had much of a childhood.",
        );
      });
      html('<br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 3) {
          text(
            'It wasn’t glorious in any fucking way at all. Hunger. Destitution. Filth. Scared of going to bed hungry. Scared of raiders. Scared of Skyguard.',
          );
        }
        text(' ');
        if (t.back5 === 4) {
          text(
            'I hate that life when I look back at it. It wasn’t good in any way. I learned nothing. Except fear. I had a lot of that.',
          );
        }
        text(' ');
        if (t.back5 === 5) {
          text(
            "I guess it was okay sometimes. When we teamed up with other people, or stayed out in the wilds. West Woods was great. We had a camp there for over a year when I was ten or so. It's the only nice memory I have left of that time.",
          );
        }
        text(' ');
        if (t.back5 === 6) {
          text(
            'The only nice memory I have of that time is the friends I made. Other children… Or younglings. We had fun when we played together. It gave me peace from having to worry all the time. Worry about food. Raiders… Slavers…',
          );
        }
        text(' ');
        if (t.back5 === 7) {
          text(
            "I did meet some interesting people, however. They taught me to be street mart. We didn’t have much of an Academy out there I'm afraid. ",
          );
        }
        text(' ');
        if (t.back5 >= 8) {
          text(
            'But still… We had our moments. Mostly when meeting other families with kinds my age. I also had a little brother whom I cared for a lot. Too bad he… Perished before having a chance to grow up.',
          );
        }
        html('<br><br>');
        if (t.back6 === 1) {
          text(
            'In regards to how we made a living, well, it was mostly through scavenging and going about doing small jobs here and there. Especially between Swedetown and Raikan. There are a lot of patrons out there who try to establish themselves in the Marston wetlands.',
          );
        }
        text(' ');
        if (t.back6 === 2) {
          text(
            "In regards to my parents and how they supported us… Well, sometimes they didn’t. Living as oyster chuckers and low-level scavvies ain't cracking it with a family our size. I had to work myself – collecting old scraps of metal, pieces of glass and other stuff that could bring in a jot or two.",
          );
        }
        text(' ');
        if (t.back6 === 3) {
          text(
            'My parents weren’t exactly… disciplined. They barely escaped going deep into D heaven, but booze and fights were a plenty. We survived through scavenging – plucking the fruits from The Great Ikaanians who lived here before everything went to shit.',
          );
        }
        text(' ');
        if (t.back6 === 4) {
          text(
            "My parents tried their best, at least my mother, to support us kids. It wasn’t easy. It wasn’t easy at all. Scavenger runs, fishing, hunting. It's hard when you have 20,000 other low-lives doin' the same thing in the same freaking city.",
          );
        }
        text(' ');
        if (t.back6 === 5) {
          text(
            "And my folks? Well, they were too foggy from booze, mushrooms and other stimulants to bother. Living in a small shack or underneath a blanket was enough for them. Somehow we kids adapted, even if we cried ourselves to sleep many a' times – either from starving or freezing.",
          );
        }
        text(' ');
        if (t.back6 === 6) {
          text(
            'It was troublesome times, even if my parents tried their best. Well, tried their best from the hand the Moons had dealt them. Scavenger runs, hard labor, mother did some gold walking, and me and my older sister worked at this laundry in Westside, together with like… fifty other poor kids. It was called "The kiddy wash"; a last resort where you could send your children if things were really bad.',
          );
        }
        text(' ');
        if (t.back6 === 7) {
          text(
            "My father was a woodsman, who did relatively good before The Border Wars. Things took a turn for the worse when stuff started to heat up over there, and my family's life went downhill for about ten years. Now… I'm standing here. The final result of our bad luck.",
          );
        }
        text(' ');
        if (t.back6 >= 8) {
          text(
            "My father used to say that we inherited our bad luck from previous generations. Yeah. Haha. He was always like that, blaming his shit on others. Even his very existence wasn't his fault. So, I grew up in that atmosphere; \"Fuck everything, there's nothing you can do anyway\". It was the very essence of, what do they call it? Pessimism. Yeah. That's the word.",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('So, ');
        show(t.girlname, '_girlname');
        text(
          ". Tell me about your background. I reckon it's not a story of candlelit dinners and trips to Amber Mall. Am I right?",
        );
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            "Haha… Amber Mall? No, I never visited that place when I grew up. That's for sure. My parents were drifters, when not occupying one of the sod houses down at Fiscalo Bay. <br>" +
              '<br>' +
              " We were extremely poor, livin' off the lands whenever we could. I worked as a mudlark for several years, pickin' up valuable debris in the banks of Red River. Mudlarking was exciting for a child my age. I saw so many things out there.  <br>" +
              '<br>',
          );
          if (t.back3 <= 3) {
            text(
              " Once, we found a big part of a space ship, covered in DuraSteel. Probably worth 10k at the market. Some asshole raiders came and stole it, after beating us kids up. Would've fed us for a generation. ",
            );
          }
          text(' ');
          if (t.back3 >= 4 && t.back3 <= 6) {
            text(
              ' Once, we kids found a huge Durasteel contraption during a serious drought that had exposed the river bed. Something that only exists out there, between the stars. It was magnificent. We sold if for a thousand dollars. Our family got 200 bucks. It was the best months of our lives.  ',
            );
          }
          text(' ');
          if (t.back3 >= 7) {
            text(
              ' Sometimes, we could find small nibbles or orbs made from Durasteel, but it was rare. Mostly, we picked up scrap metal, nails and maybe a nice vase or coffee cup mother could sell for a chim over at Watery Eyes market.  ',
            );
          }
          html("<br><br> Yeah. There's not much more exciting to tell, really. ");
        }
        text(' ');
        if (t.back5 === 3) {
          html(
            'Yeah. You are indeed. Dunno what to say really. We were drifters, staying in different places along Red River, mostly outside the city, but also inside, especially around the monsoons. We worked as oyster shuckers, pa was a veteran in that profession, a helper to the more prominent oyster fishers who owned their own boats. <br>' +
              '<br>' +
              " Stayed in small tents mostly, or deserted places, cooked dinner over an open fire, we kids were often freezing, especially when it rained. Moons blessed us when we found a drainage pipe or a real cellar to stay in for longer periods. Well. That's about it, Sir.  ",
          );
        }
        text(' ');
        if (t.back5 === 4) {
          html(
            "Wow, but it was! Didn’t you know I'm a lost princess from Emerald City. No, I'm just messing with you. <br>" +
              '<br>' +
              " You're right. I come from a family of drifters. A nicer word for us would be freebooters – that's what my dad said we were – adventurers that new no limits, living underneath the magic skies. <br>" +
              '<br>' +
              " Sleeping outside was normal for me. We did have a tent for rainy days and knew places we could stay through storms – both outside and inside Ikaanos. My father was a first class scavenger and taught me a thing or two about materials and what's good to sell or not. Ma was a forager – she knew about nuts, berries and what roots to eat. Dinners could be pretty good sometimes. <br>" +
              '<br>' +
              " I guess I could tell you about our days in detail but trust me, I'd just bore you so I'll stop there. ",
          );
        }
        text(' ');
        if (t.back5 === 5) {
          html(
            "What is it to say, really? I  come from a family of drifters and scavengers. My grandfather taught my father the business and we kids were to inherit his skills. Things didn’t turn out well for me but I know my bigger brother got good start in life at least. Probably because he's a man. <br>" +
              '<br>' +
              " We lived mostly around Kasey's Park, doing odd jobs for the Germans there, who paid well and were of the kinder sort. Better than over at Swedetown, a place full of crooks, brigands and pussy-hungry mercenaries.  <br>" +
              '<br> Well, there you have it. My story. ',
          );
        }
        text(' ');
        if (t.back5 === 6) {
          text(' ');
          if (t.back6 === 1) {
            text(
              ' Oh. (laughter). Going to Amber Mall? No way. Well, I found an amber stone once when I was ten or so. I thought it had fallen from a spaceship. ',
            );
            if (t.back1 >= 3) {
              text('Then, another kid stole it.');
            } else {
              text('Then, my asshole of a father took it, hoping it would earn him a dollar or two for his booze.');
            }
            text(' Steeling was a ');
            if (s.av_aca >= 25) {
              text('lucrative');
            } else {
              text('lucurat… lucuratic?');
            }
            text(" business that saved my family from starvation many a' times. ");
          }
          text(' ');
          if (t.back6 === 2) {
            text(
              "No. That was only for them noble folks over at Emerald City. We kids actually believed we'd go blind if we looked too long at the gleaming towers of that place – it was an island reserved for the Gods, not for us mortals. ",
            );
          }
          text(' ');
          if (t.back6 === 3) {
            text(
              'No, we were not of that kind. Scavenging, doing small jobs here and there, that was our business. Mother was actually a decent hunter. One time she bagged furs for over $100 in a single day. But those moments were rare. Very rare.',
            );
          }
          text(' ');
          if (t.back6 === 4) {
            text(
              "Well, it was lit by a nice, roaring fire each night. That's something at least. Yeah. I loved the warmth and the dryness when we gathered around the fireplace. It was something special about lying in my mother's lap, drifting into sleep, watching the dancing flames.",
            );
          }
          text(' ');
          if (t.back6 === 5) {
            text(
              "Hmm… Well, you're right about that. We had our moments. My uncle was a rich man that didn’t do booze, so when stayed at his place we'd eat like kings. That was always sooo nice. Uncle had a permanent shift at the Assembly Plant, that lucky bastard. Sure, his face was scarred by acid, but at least he could provide for his family. ",
            );
            if (s.credit >= 5000) {
              text("Speaking of providing. You're doing a good job at that too, Sir.");
            }
          }
          text(' ');
          if (t.back6 === 6) {
            text(
              'What can I say? Amber mall? No. My father did some janitor work over there before some halfwit came and did the job almost for free. As for other luxuries. Nah. Never happened. We were low level scavvies, chuckers and bag lifters. Nothing fancy at all.',
            );
          }
          text(' ');
          if (t.back6 === 7) {
            text(
              "You're funny. My folks and us kids never moved past Redhaven, fearing that the Skyguard would take us. And we didn’t have any luxuries or other possessions of value, other than my father's crossbow. That was our most prized possession. ",
            );
            if (t.back1 <= 1) {
              text(
                'He used to say he had two "Little ladies", his crossbow and me… (awkward pause). Ehm, never mind that.',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.back6 >= 8) {
            text(
              "Well, Amber Mall. I've been there once, in fact. When I was ten or so. It was a really tough year and me and my lil' sister did a… well, a pocket run, ending up inside that fabulous place. We got kicked out after a couple of minutes but seein' all that changed my life. ",
            );
            t.amb = true;
          }
          html(
            '<br><br>' +
              " There's not much more to say really, my life's been a constant struggle, going from place to place, with nothing good to look forward to. No hope, no dreams, other than the reassurance that it would all eventually end when you walked into the moonlit slumber of death. ",
          );
          if (t.amb === true) {
            text('That would be my permanent "Amber Mall".');
          }
          text(' ');
        }
        text(' ');
        if (t.back5 === 7) {
          text(
            "Haha. Yeah, you're right. But I never wanted that anyway. Apart from certain hardships, I kinda enjoyed the life as a drifter. ",
          );
          if (t.back1 <= 3) {
            text(
              "It would've been perfect if my father wasn’t there. Or if he was another man. Then I'd actually be genuinely happy.",
            );
          }
          html(
            " It was… Ehm, the freedom that appealed to me. That energy you feel when you're running your lungs out, flowing over a grassy plain. Imagine the happiness when you found a gleaming durasteel piece in the dirt, that would feed you for a month. Oww… It's hard to define. But I hope you understand what I mean.<br>" +
              '<br>' +
              "Days, months, years, they just kept going, and now I'm here. A slave to you. Maybe it was the chaotic randomness that also made me enjoy that life.",
          );
        }
        text(' ');
        if (t.back5 === 8) {
          html(
            'We had big candles at our dinners – called a fireplace. Much better than lighting up those $1 candles. What a waste.  <br>' +
              '<br>' +
              " In regards to my family background. What is there to say, really? I've lived a life of destitution. My parents didn’t kick me out. I was never an urchin, even if it felt like that sometimes, especially when my father sent me out on scavenger runs. <br>" +
              '<br>',
          );
          if (t.back <= 1) {
            text(
              "My… My dad, he… Demanded a lot from me. He said that children enter adulthood at the age of 12. That means they'll have to provide and suffer through all the same hardships as adults. Fun times…",
            );
          } else {
            text(
              "My dad said I was old enough to take care of myself at the age of 12, so that's when I began doing all the serious work – digging the streets for valuables, hunting game all by myself, collecting scrap and everything else. Yeah. That was my life – before I came here.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.back5 >= 9) {
          html(
            " Well, that life was only occurin' in our stories around the fireplace. There were so many rumors, ideas and anecdotes heard or seen by folks who'd wandered into Emerald City for various reasons; as drivers, fishermen or through other odd jobs. <br>" +
              '<br>' +
              ' Life was mostly about surviving, however. That was all that mattered. Gathering firewood, finding a good place to sleep, having enough to eat and avoiding raiders. Sometimes negotiating with raiders who were in a raider mood. I lost count on how often my mother had to "walk away" with raiders when they stumbled onto our camp at night. Seeing we had nothing but "the flesh" to offer, they at least took that. <br>' +
              "<br> So, nothing fancy here. Nothin' you share at a candlelit dinner, Sir. Hehe. ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 3) {
      html('  <strong>You:</strong> ');
      el('em', {}, () => {
        text('So, ');
        show(t.girlname, '_girlname');
        text(", tell me something about your background. It wasn’t very easy from what I've gathered?");
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 3) {
          text(
            "Ha. Nah, not easy at all… What do you wanna know? Me and my family lived as hunters, mostly outside Ikaanos, especially around Preacher's Pond, that odd place with all those dressed up girls. A cult of some sort. We were about ten or so families living there, up until the Marsh People came. The swamp tribes. Degenerates that give all other hunter's a bad reputation. But finding new hunting ground was normal for us, so we later stayed in West Woods. ",
          );
        }
        text(' ');
        if (t.back5 === 4) {
          text(
            "Yeah. That's true. We had a tough time growing up me and my older sisters. As kids to a hunter. I was the youngest child in our pride but that didn’t give me any special treatments. We hunted, wandered for weeks into the wilderness, camped underneath the stars, hid from monster lizards and had our winter camps at remote lakes no human had ever visited before.",
          );
        }
        text(' ');
        if (t.back5 === 5) {
          text(
            "Ehm. Yeah. You're right about that. I don’t know if it's much to tell really. Parents were hunters, gathering pelts, leather and food. I'm one of those… What do you call it… Prometheus girls. Yeah. We had a semi-permanent camp on the western shores of Prometheus Lake, with a lot of other hunter tribes. Some were real First Wavers, while others, like us, were Second Wavers. But it didn’t matter, we had respect for each other despite comin' from two completely different worlds.",
          );
        }
        text(' ');
        if (t.back5 === 6) {
          text(
            "Easy and easy. It was what it was, Sir. I'm from a hunter's family and that demanded a lot from me already as a young child. I was more adult when I was ten compared to a 15-year-old middle-class bitch in Ikaanos. I could skin a mono lizard, kill a deer and trap a 10,000 square foot area in under a day's time.",
          );
        }
        text(' ');
        if (t.back5 === 7) {
          text(
            "No. It wasn’t easy, if we're comparin' to middle-class Ikaanian standards. But it was okay, I guess, even if we starved through some months when things were bad in terms of food. Father and mother took the hunter's path, but they were not very good at it. I saw hunter families livin' out there who thrived, and my dad always got broadsided when the men gathered in groups. He's called all sorts of stuff and it wasn’t pretty. So… Yeah. \"Not easy\" is probably a good set of words for it.",
          );
        }
        text(' ');
        if (t.back5 === 8) {
          text(
            "What can I say? Easy. No. Not easy. But it wasn’t unmanageable either. My parents were destitute hunters, poor, with a cloak of bad luck that never seemed to leave us alone. My lil' brother died when he was 4, my older got got taken by slavers who made up a crime he didn’t commit, father tried to buy him back but he never had enough money. But we… pulled through somehow. Gathering pelts, selling leather. I'm here today with all my limbs intact. ",
          );
        }
        text(' ');
        if (t.back5 >= 9) {
          text(
            "Hmm… My background. Well, if you don’t like pelts, skinning and how to properly chop up a deer, my background isn’t that very interesting really. I'm a hunter's daughter, grew up in West Woods and Celior forest. At least the eastern parts of Celior, the interior is swarming with lizards and rebels, not a place for the type of simple hunter my dad was. Those few occasions we actually caught more than we could eat, my family stayed at the Red River banks for a couple of weeks, or months even. That's where my happy memories come from. Playing games, taking it easy… Meeting other people.",
          );
        }
        html('<br><br>');
        if (t.back6 === 1) {
          text('Anyway, and in regards to my parents? ');
          if (t.back1 <= 2) {
            text(
              'Father was an asshole, mother was okay. But that didn’t stop the need for hunting, which we did, through monsoons, on sunny days and when the wind roared our brains out.',
            );
          } else {
            text(
              "They were… Okay I guess, especially mom. We were so occupied with hunting and foraging so I usually say I grew up with my mother. Dad could be gone for weeks, tracking dundras and other pelt bearin' animals.",
            );
          }
        }
        text(' ');
        if (t.back6 === 2) {
          text(
            "And my parents? Very busy. Father came from a long line of hunters on his mother's side so he was always out, doing what he was built to do. He said that we girls were 1/4th First Wavers – our grandma was an original, raped by this soldier that resulted in my dad bein' born. ",
          );
          if (t.back1 <= 2) {
            text('Unfortunately, my dad inherited his father\'s "ways". Nothing I wanna talk about now, though.');
          }
        }
        text(' ');
        if (t.back6 === 3) {
          text(
            "And if we should talk only about my parents who were, obviously, a pretty big part of me when growing up, there's nothing special to mention. ",
          );
          if (t.back1 <= 4) {
            text(
              'They were never any good parent material, being either violent, too busy with skinning or always away on hunting trips. Sometimes, we kids had to take care of ourselves back in the camp, for up to a week. All alone. ',
            );
          } else {
            text(
              'They tried their best, even if it wasn’t enough most of the time. My older sister was as much mother to me as my real mother.',
            );
          }
          text(' Well. There you have it, Sir.');
        }
        text(' ');
        if (t.back6 === 4) {
          text(' ');
          if (t.back5 === 5) {
            text(
              "And stayin' with those hunters did teach us a lot about hunting, in a real sense, as they knew the jungles better than anyone.",
            );
          }
          text(
            " In regards to my parents? My father was a second-generation hunter who took his huntin' seriously, even if he was only half-decent when it came down to firing his crossbow. He suffered from Fetid Blindness during his final years and that was a critical blow to us all. One could say that sickness is what made me eventually end up as a slave. Yeah. Well, that's my story.",
          );
        }
        text(' ');
        if (t.back6 === 5) {
          if (t.back1 <= 2) {
            text(
              "Please, Sir, don’t let me go into any details about my parents. Father was a real asshole. He… Did things to me and my older sister. Nothing I wanna discuss right now. Mother was just barely better, as she allowed it to happen. Good thing he was away a lot on his hunting trips. That gave me some respite from… Well. No. That's enough. ",
            );
          } else {
            text(
              'And about my parents… They were very, very busy. We kids had to learn how to survive by ourselves back in the camp when they did their tours. My older sister was 12 when she first took responsibility over us younger ones. One time, our parents were gone for nine whole days. I remember how we cried through the nights, desperately praying to the Moons. Every hour hurt. Then, suddenly, mom and dad appeared in the underbrush. One could say that is both my worst and best memory combined. ',
            );
          }
        }
        text(' ');
        if (t.back6 === 6) {
          text(
            "And my parents? Proud hunters! Hunters that weren’t as good as they thought they were. Otherwise, we wouldn’t be starving through the monsoons, eating squeemer rats for supper and constantly getting lost while tracking game. Well, I guess someone has to fail in every profession. That's my dad.",
          );
        }
        text(' ');
        if (t.back6 === 7) {
          text(
            'And my parents? Were they any good? Except for being always busy and leaving us kids alone for up to a week in their base camp? ',
          );
          if (t.back1 <= 4) {
            text(
              "The answer's no. I have very bad memories. Especially about my father. Nothing I wanna go into right now. Sorry.",
            );
          } else {
            text(
              "I guess they did their best, even if it was far from enough. We belonged to the lowest class of people in Ikaanos, left alone, without property, desperately trying to make a living from the land. Yeah. That's my story.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.back6 >= 8) {
          if (t.back5 === 5) {
            text(
              "Livin' at the lake wasn’t always easy, though. My parents had a hard time gettin' into the flow of others. That's maybe why they took on the hunter lifestyle from the beginning. They were loners. They were… what's the name… Hippies. Yeah. That's the word.",
            );
          } else {
            text(
              'In regards to my parents. Hmm, they were often busy with their hunting stuff so I had to rely on my older sisters taking care of me. ',
            );
            if (t.back1 <= 3) {
              text('And that was good, because dad was never any… father material, if you know what I mean.');
            }
            text(
              " Livin' as a small hunter tribe meant that you were hunting both day and night – pelts for money and meat for food.",
            );
          }
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 4) {
      html('  <strong>You:</strong> ');
      el('em', {}, () => {
        text('Please, ');
        show(t.girlname, '_girlname');
        text(', tell me about your background. You grew up in the woods, right?');
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 3) {
          text(
            "Yeah. That's right. A lizard hunter, fishergirl, oyster chucker and forager. I know it all – or at least bits of it. But it's not an exciting story, unless you like to hear about the natural marvels of Raana that's out there, unexplored by Academy folks. This world holds so many secrets down in its deep caverns that you city-people know nothing about. Maybe I'll show it you someday if we head outside. ",
          );
        }
        text(' ');
        if (t.back5 === 4) {
          html(
            "I damn sure did. Born and raised in the crawling wilderness of Raana. First decade of my life I knew very little of the gleaming city we could see in the horizon on clear days; it was another world, inhabited by degenerate people who'd lost track with their true inner being. At least that's what the priest said when he was passing our camp. <br>" +
              '<br>' +
              'Most of our days were spent skinning beasts our parents had brought in, or collecting firewood and gathering berries along the creek where we lived. Yeah, we had this cozy cottage for a few years, next to a small brook that is my sweetest memory from my childhood. I had so much fun playing there.',
          );
        }
        text(' ');
        if (t.back5 === 5) {
          text(
            "Yeah. I did. I don’t know what I can tell that'll interest you. I stayed mostly in Red River basin together with my parents. The southern parts are relatively free from charucks so we spent many a' monsoons around there. Especially in a place called Fort Bolton. Abandoned by Ikaanians but home to a kind warlord who gives protection to freebooters and hunters who set up camp around his castle. In exchange for labor or a fee of silver dollars.",
          );
        }
        text(' ');
        if (t.back5 === 6) {
          html(
            "That's correct. I'm a woodland girl, born and raised in the mossy jungles outside Ikaanos. I cannot tell you about streetnames or what Sphermaster does what, but I can tell ya a lot about edible plants, toxic mushrooms and where to set a good trap if you're out a' pelt hunting. <br>" +
              '<br>' +
              "My first memories come from slumping around on my mother's back as she was walking through the woods, taking her family with her. Yeah. A few years later I could walk myself, exploring my surroundings. Didn’t actually know Ikaanos existed until I was about 12 or so and saw it shining at the horizon one starry night. I've heard stories but they were as strange as tales about stargates, Gods and flying machines. Didn’t really take them for real.",
          );
        }
        text(' ');
        if (t.back5 === 7) {
          html(
            "That's me, yeah. A forest girl, born by second-generation hunters who didn’t know much more about the world other than the five or so closest valleys. I, ehm, grew up in this very remote area west of Celior. Close to that magical Haalu plateau. There's a society of about 500 people living there in a network of valleys. Really beautiful, with lakes, waterfalls and an abundance of fruits. They live there to avoid the war, and slavers. <br>" +
              '<br>' +
              " But… Traveling outside our lands is considered very dangerous and one who takes the journey should watch out. I… obviously didn’t. That's why I'm here. ",
          );
          t.valley = true;
          text(' ');
        }
        text(' ');
        if (t.back5 === 8) {
          text(
            "Yeah. Kinda. Or right outside Celior forest, between Red River Basin and the Donovan Hills. It's a relatively safe place, or was, with lush groves and deep valleys that gave protection. We were about a hundred or so hunter families that called that place our home before... the slavers came.  They used us as a field they could harvest – younglings were sent off to ungodly places and parents to slave ranches. Just because we had some cult activity. The only ones they left were the old ones and newborns. An unspeakable tragedy no one did anything about. I'm one of those who were deemed to hold value. That's why I'm here. ",
          );
          t.slave = true;
        }
        text(' ');
        if (t.back5 >= 9) {
          text(
            "Well, I'm from Donovan Hills, if you've heard about it? Probably not. It was an unspeakable tragedy. 500 people, peaceful hunter and gathers, used as a simple field they could harvest… The slavers. Just because we had some cult activity, it was deemed illegal and we were all sentenced to a life time of slavery for our \"crimes\". Assholes. They left the very young and very hold. The ones who were ripe and fit for the entertainment business pulled the longest straw. I'm one of them. ",
          );
          t.slave = true;
        }
        html('<br><br>');
        if (t.back6 === 1) {
          text(
            'And… Well, about my parents. Who they were and all that… I guess one never could reflect about that very much. ',
          );
          if (t.back1 <= 3) {
            text('Things weren’t very good, okay? Nothing I wanna talk about now.');
          } else {
            text(
              'I… Guess things were okay, considering our poor background. A background that demanded a lot from us as young children.',
            );
          }
        }
        text(' ');
        if (t.back6 === 2) {
          text(' And as to my parents? ');
          if (t.back1 <= 3) {
            text('Nothing I wanna discuss now. It wasn’t good. Far from it, in fact.');
          } else {
            text("I guess things were okay. Nothing I wanna comment on right now. It's… my private memories.");
          }
          text(' ');
        }
        text(' ');
        if (t.back6 === 3) {
          if (t.back1 <= 2) {
            text(
              'And my parents? Hmm… Father was an asshole. An abusive cunt who loved his booze and his cock more than he loved us kids – or his wife. Don’t wanna discuss it. Okay?',
            );
          } else {
            text("As to my parents? A private memory I'd rather not share now, okay? I hope you don’t mind.");
          }
          text(' ');
        }
        text(' ');
        if (t.back6 === 4) {
          if (t.slave === true) {
            text(
              "The road hasn’t been easy. I've served with one master before you, for a year or two… But my life sentence remains as I travel between owners.",
            );
          } else {
            text(
              'I had to grow up really fast out there. It wasn’t an easy life, even if I had an older sister that cared for me. She was almost as an extra mother. Sweet memories.',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.back6 === 5) {
          if (t.slave === true) {
            text(
              "I've been at a slave camp for six months before coming here. And before that, I served another Master, only for a brief time. He died of old age and never had the chance to touch me.",
            );
          } else {
            text(
              'In regards to my family situation? A lot of memories, both bad and good. I especially remember my older brother. He was like an extra father that helped me through my adolescent years. I wonder where he is now…',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.back6 === 6) {
          html(
            ' Anyway. My fondest memory from <strong>out there</strong>' +
              ' is actually my older sister. She was such a sweetheart.  ',
          );
          if (t.back3 === 1) {
            text(
              'She left us when I was 14 or so and moved to the city. I remember my mother was really mad for her because of it.',
            );
          }
          text(' ');
          if (t.back3 === 2) {
            text(
              'Unfortunately, she… tripped on a cliff and fell to her death when I was about ten or so. Really tragic. I still miss her.',
            );
          }
          text(' ');
          if (t.back3 === 3) {
            text(
              "Unfortunately, she went missing inside a cave. This huge tunnel system connected to a river. I'm still hoping she's alive in there somewhere, in a hidden valley she found. Living a pleasant life together with another tribe maybe.",
            );
          }
          text(' ');
          if (t.back3 === 4) {
            text(
              'Sadly, she succumbed to Fetid Blindness when I was around 12 or so. It was really quick. She… Jumped into a river by her own choosing. So tragic.',
            );
          }
          text(' ');
          if (t.back3 === 5) {
            text(
              'When my sister was 19, she become head chieftainess of this large warrior tribe that lived close to us, after marrying its chieftain. She took up arms against the… Ikaanians and… died in a battle outside the walls. Tragic. But she lived her life fully.',
            );
          }
          text(' ');
          if (t.back3 === 6) {
            text(
              "Unfortunately, at least for me, she fell in love with a city boy and moved to Kingsport. I was… eleven or so. Guess she's happy now. I'm glad she didn’t end up as I did, a slave.",
            );
          }
          text(' ');
          if (t.back3 >= 7) {
            text(
              "I guess she's still working as a hunter… She was a much better tracker than both me and my parents and she always knew how to stay away from trouble. ",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.back6 === 7) {
          text(' ');
          if (t.slave === true) {
            text(
              "After serving one Master for about a year, I was sold again, still having the life time slavery sentence tied to my personal number… Now I'm here. An innocent cultist paying for her crimes. So sick…",
            );
          } else {
            text(
              "The life I lived out there were not kind on memories. All the days looked the same, get up at dawn, work, moving through the lush undergrowth, swimming in rivers and lakes, skinning animals, avoiding danger. It just went on, for years. And now I'm, suddenly here. Inside a huge concrete Hell.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.back6 >= 8) {
          text(' ');
          if (t.valley === true) {
            text(
              'My elders told me not to venture out to the Glowing Demon; that is, Ikaanos, but I couldn’t resist. It was a youthful urge in me or something that pulled me toward it.',
            );
          } else {
            text(
              'As to my parents, well they were away a lot, but still close by, in a way. Father wasn’t the best of hunters so sometimes he had problems getting enough food. I guess a bolt he took to the knee once made things difficult for him. ',
            );
            if (t.back1 <= 1) {
              text('As well as the booze and his rapist tendencies...');
            }
          }
          text(' ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 5) {
      html(
        ' <strong>You:</strong> <em>' +
          "So.. A farmer's girl, right? Tell me something about your background and the life out on the fields.</em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 4) {
          html(
            ' Life out on the fields? Well, yeah, it wasn’t easy, as my parents were peasants. We didn’t own any property, instead, we rented a cottage in a hamlet governed by House Bellemme. Cottage is a glorious word for it – shack is more fitting. <br>' +
              '<br>',
          );
          if (t.back3 === 1) {
            text('Our village was called Crumlin – a small place with a famous tavern.');
          }
          text(' ');
          if (t.back3 === 2) {
            text(
              'We lived in a village called Crossgar, that climbs a rocky hill next to Lake Furious, if you know that place.',
            );
          }
          text(' ');
          if (t.back3 === 3) {
            text(
              'It was called Dromara, the place where we lived. It was nothing special about it. Ten or so farms, clinging together alone in the middle of vast corn fields. The horizon was flat in all directions, just like the sea.',
            );
          }
          text(' ');
          if (t.back3 === 4) {
            text(
              'Anyway, that village where I used to live, Newry, was a rather happy place to grow up in. 30 or so houses, a general store, two pubs and a priest that was really kind to us kids. It lies next to Lake Prometheus, with the big Lake City-New Tokyo road passing through it.',
            );
          }
          text(' ');
          if (t.back3 === 5) {
            text(
              "Anyway, that two-room shack stood in this old Scandi place called Bankeryd – lying nestled in a valley close to Prometheus Lake. It was a kind and safe place to grow up in, protected by Bellemme's carabineers that rode through the area daily.",
            );
          }
          text(' ');
          if (t.back3 === 6) {
            text(
              'Anyway, the place I grew up in, Vetlanda, was a small village, with about 20 or so houses, lying close to Castle Bellemme. It was a relatively safe place, at least when the lords didn’t have their annual House Party. We called that event "The Dark Week". Soldiers from the castle used to ride down to our village and pick the cutest-looking teenagers… forcing them to act as servants and… toys to the other noblemen. They were always given five golden dollars for their services, so it didn’t come with only tears and sore throats if you played along nicely. ',
            );
          }
          text(' ');
          if (t.back3 === 7) {
            text(
              'Anyway, that shack stood in a place called Kalmar, close to Roboran Forest. Kalmar was about 50 or so houses, with a small factory and a famous general store that was the only place in the county you could get tendstims – for $200 apiece. That store owner was so rich, living in a three-story mansion with ten slaves.',
            );
          }
          text(' ');
          if (t.back3 >= 8) {
            text(
              'Our little abode stood in this village called Huskvarna, located next to a river that poured into Lake Prometheus. It was a safe place to grow up in, with 60 or so houses. We had a movie theatre that showed one feature each week. Main street was full of kids riding bicycles and playing with marbles; and the food was always cheap, thanks to the fertile fields around us. Oh. Happy memories. ',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.back5 === 5) {
          html(
            "A farmer's girl (sarcastic smile). Yeah. That's me alright. A simple lassie from the outskirts. Or what did the slave handler call me? … I guess he's right.  <br>" +
              '<br>' +
              ' I grew up in a small, simple hamlet south of Ikaanos, in the shadow of Fort Ablois. It was a relatively safe place, except for the year of 2484. Villagers down there still talks about it. It was during the war I guess, but the war was far away up north so we never saw it. A commander who\'d been "degraded" to Fort Master came that year, and he was the scourge of the lands, kidnapping young girls for his own amusements, throwing decadent parties with tied up slaves for all his soldiers to abuse. Horrible tales. I avoided it, fortunately. One girl, who became famous for it, eventually slit his throat, which ended his reign of terror. ',
          );
        }
        text(' ');
        if (t.back5 === 6) {
          text(
            'Life on the fields… Sounds like the title of a novel. Well, what can I say. It was hard work, not enough sleep and leaking roofs during monsoons that you thought would rip your shed to pieces. Hunger, fear and destitution were the norm – I tried to dull my senses with my imagination, pretending I was a princess or a gladiatrix, when not experiencing pure joy, which happened. Usually when I played with other kids or got a good piece of cake from a kind villager. ',
          );
        }
        text(' ');
        if (t.back5 === 7) {
          text(
            "Hmmm… Life on the fields? Well, I grew up in this town called Kingsport, if you know where it is? About 500 houses or so, with a lot of the same stuff you can find in Ikaanos; general stores, pubs, a movie house and… whorehouses. But my family lived outside the gates, in the hamlets that cared of the county's crops. It was just like any other country village, really, with chickens, hand-pulled carts and livestock clamping around inside dark barns when not out grazing the fields.",
          );
        }
        text(' ');
        if (t.back5 === 8) {
          html(
            "Oh… Okay. But how could a \"simple\" farmer's girl like me interest you, a mansion owner in the metropolis? Maybe it's exotic? … I grew up in a small hamlet outside Ikaanos, in the rolling hills between Kingsport and Falther's Crest. There are many small villages out there and you've probably never set foot in mine. <br>" +
              '<br>' +
              " Nothing special ever happened there. Movies could be seen at Falther's Crest once a month, and the candy wagon only passed two times a week, Saturdays and Mondays. Other than those three occasions, all we ever did was toiling, feeding livestock and sleeping through long, dreamless nights.",
          );
        }
        text(' ');
        if (t.back5 >= 9) {
          text(
            "A farmer's girl. Yeah. I guess that's me. And as you say, I've been \"living on the fields\" all my life. If you could call that a living. I've always dreamt about something else. I guess the lure of the city's been a constant thing for me… I wanted to go there, try my luck. Experience all the strange things talked about out in the villages. Now, I'm here, in Ikaanos, as a simple slave. Haha. The irony. It's… Wow.",
          );
        }
        html('<br><br>');
        if (t.back6 === 1) {
          html(
            'One anecdote I remember clearly from my early days is when some monster hunters took down a charuck right outside one of our barns. They were roaming all over the plains back then, many villagers experienced similar events. I think it was called <strong>' +
              'The Monster Scourge of -82</strong> or something.',
          );
        }
        text(' ');
        if (t.back6 === 2) {
          text(
            "The best thing about growing up where I did is that your expectations always have a very low starting position. Somehow, I've found out that it helps a lot. A wise word from a farmer's girl! Take it to your heart.",
          );
        }
        text(' ');
        if (t.back6 === 3) {
          text(
            "And in regards to my parents? They were stricken by ailments, exhaustion and destitution. It was really hard for us sometimes, as we were peasants, not owning our own lands. We had to rely on kindness a lot, after boiling the last juices out from the bones of slaughtered beasts. Of course, there were good times too, when the harvest's been kind to us.",
          );
        }
        text(' ');
        if (t.back6 === 4) {
          text(
            'My parents, they were… mostly occupied with all their hard work so we kids had to tend to ourselves. I was as much raised by my older sister as I was by my mother, in fact, who had to work alongside dad out on the fields to provide for us. ',
          );
          if (t.back1 <= 2) {
            text('… Too bad dear daddy spent so much of our money on booze and whores…');
          }
        }
        text(' ');
        if (t.back6 === 5) {
          text(
            "One anecdote from those days that I hope is somewhat interesting to a city dweller like yourself was when a group of space marines put up their camp in our village. It was at the height of that terrible war against New Eden, when Ikaanos realized it wasn’t gonna be an easy win. We've heard the roaring sound of artillery cannons for several days, watching pillars of smoke rising in the horizon. They were actually pretty kind, at least towards us girls, and they brought with them goods and other artifacts from the city that they traded for… company, but also wine and local ale. We lived on that revenue for years after.",
          );
        }
        text(' ');
        if (t.back6 >= 6) {
          text(' ');
          if (t.back3 === 1) {
            text(
              'One crystal clear thing I remember from when I was a child is the candy wagon. It passed through our street once every week. It was like this… holy day, even more holy than Moongiving. We kids revolved our entire life schedule around the arrival of that wagon. It was much cheaper than the general store. Ten crocodile tears for a jot. Woho. Or five caramelized mushrooms for a chim.',
            );
          }
          text(' ');
          if (t.back3 === 2) {
            text(
              "One cool thing from my childhood was going to the local Moonchurch. Or temple, as it's also called. Our priest was so vivid, telling stories, making them almost feel real with actors, props and sound effects. Better than any cinema house!",
            );
          }
          text(' ');
          if (t.back3 === 3) {
            text(
              "The best thing from my childhood must've been the first time I saw a space ship launching up to the Mastersphere. It took a detour over our village and roared through the sky like a giant dragon, causing the air around us to vibrate. I can't describe how magnificent it was. We kids talked about it for months. Some older guys in the village even got so inspired they headed toward Ikaanos in search of a better life. Maybe as space marines. ",
            );
          }
          text(' ');
          if (t.back3 === 4) {
            text(
              'And in regards to my parents… Well… Busy as hell. I got enrolled in a plantation ring when I was around ten or so, forcing me to work as a cotton picker ten hours a day. We barely saw each other, except when it was time to go to bed. ',
            );
            if (t.back1 <= 1) {
              text("Unfortunately, my dad didn’t let me sleep much. But that's another story.");
            }
          }
          text(' ');
          if (t.back3 === 5) {
            text(
              "My childhood kinda ended when I got enrolled in this… work ring, as it's called. Working eight to ten hours out on the fields together with other kids. It was murder. Not only did you have to protect the bag of cotton you'd picked, the foreman treated us just like ranch slaves. I was so tired when I got home… ",
            );
            if (t.back1 <= 1) {
              text('But then… after nightfall… my other duties started. Nothing  wanna discuss now, though.');
            }
          }
          text(' ');
          if (t.back3 === 6) {
            text(
              "My best, or worst, memory from that time must've been my first love. A boy. About my age. I think I was twelve or thirteen. … We went on adventures together, had a secret treehouse and even managed to persuade his parents that we'd take care of a patch of crops in this remote part outside the village, which gave us a lot of alone time. ",
            );
            if (t.back1 <= 1) {
              text(
                "Then my dad came and put an end to it. He was jealous, that fucking asshole. Ehm. Okay… That's all, I guess.",
              );
            }
          }
          text(' ');
          if (t.back3 === 7) {
            html(
              'One thing I remember, from back when I was twelve or so, was that summer I scored a job at the nearest castle. As a maidservant to a girl about my age. It\'s pretty common that noble families bring in young girls over the summers to help out with chores and everything. We were called "fresh flowers".<br>' +
                '<br>' +
                "Anyway, I had a blast. She, that girl I was with, she was really cool, taking me out on adventures, one time all the way to Lake City. We used to listen to her music player late at night, drinking from her mother's wine bottles and even looking through these magazines with fashion and house decorations. I'd never seen such booklets before. They were reserved to the upper classes. Pretty common in Ikaanos, though. ",
            );
          }
          text(' ');
          if (t.back3 >= 8) {
            text(
              'The best thing about growing up on "the fields" as you call it, must\'ve been the freedom. Ikaanos is such a crammed place, really, but out there, the only limit was the horizon. It gives something…. Something spiritual. Just the crickets at night, ten million stars above your head, like a vault of divine purity. Ahh… I kinda miss that.',
            );
          }
          text(' ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 6) {
      html('  <strong>You:</strong> ');
      el('em', {}, () => {
        text('I want to get to know you better, ');
        show(t.girlname, '_girlname');
        text('. Please, tell me something interesting about you. How was your life before ending up at the auction?');
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 3) {
          text(
            "I… I don’t know if I can offer you anything enthralling, Sir. I'm a poor farmer's girl who just… tried to survive. We were never well-off, me and my family, living each day like our last. Haha, no, probably not that bad all the time but I remember how starvation was always just one step behind. We had food, but a fire or a vermin attack could potentially kill us. If you know what I mean.",
          );
        }
        text(' ');
        if (t.back5 === 4) {
          text(
            "Hmm… Okay. Well, my story is mostly about famine, wars and destitution. If that intrigues you, I'm certainly your girl. But I don’t know if it's even worth telling. ",
          );
          if (t.age <= 19 && s.masterage >= 40) {
            text('You old-timers really like hearing stories!');
          }
          html(
            '<br><br>' +
              'Anyway. Here it goes. I lived right outside Ikaanos actually, between Red River Basin and West Gate. I scavenged West Woods for food, mire strains, peltior mushrooms and mimosa hostilis from an early age. Raiders were a constant threat, especially so close to Ikaanos. We were relatively safe thanks to a local Skyguard fortress but whenever they were undermanned, cultists and bandits were lurking in the shadows. I was even abducted once, when I was ten. They held me for six hours before a squad of riding dragoons saved me and the other children they took.',
          );
        }
        text(' ');
        if (t.back5 === 5) {
          if (t.age <= 19 && s.masterage >= 40) {
            text(
              "What could an old guy like you possibly find interesting in a teenager like me? Well… Alright. I'll do my best, Sir. Okay?",
            );
          } else {
            text(
              "I don’t know if a simple girl like me could provide anything interesting for you, Sir. But okay. I'll make an honest attempt.",
            );
          }
          html(
            '<br><br>' +
              'I grew up in a small hamlet not far from the north gate. We lived maybe a hundred yards from the main road – one of those many villages you pass through, or close to, when going the land route to Lake City. It was never anything interesting happening there. The candy wagon was okay, even if I liked the puppet shows better.',
          );
        }
        text(' ');
        if (t.back5 === 6) {
          html(
            "Oh… How on Raana could I, a simple farmer's girl, entertain you, a true Master of Ikaanos with his own mansion and all that goes with it? Okay, okay, I'll give it a shot, maybe iyou'll find it exotic or something. <br>" +
              '<br>' +
              " I grew up in this valley called Feeder's Canyon. It lies between Lake City and Ikaanos, not far from The Tarnaka Blightstone. There are maybe 150 farms scattered in that valley, running like a… like a snake along this lonely main road that digs through it. We… Ehm, rented a cottage by a wealthy peasant family and farmed maybe ten or so acres; barely enough to feed us and pay the rent. Sometimes, we had to pay with chores… That also included my mother… spending time with the landlord. My father never talked about it but gave his silent permission to let mother sleep with him. ",
          );
          if (t.back1 <= 1) {
            text('Mostly to pay for his booze… That bastard.');
          }
          text(' ');
        }
        text(' ');
        if (t.back5 === 7) {
          if (t.girlid === 201) {
            html(
              "Oh, haha. I've lived quite the eventful life actually, despite being a simple farmer's girl or whatever box you want to put me in. I'll try to keep it short or else I could go on all day. <br>" +
                '<br>' +
                ' I was born in the hall of a small cottage, just north of Ikaanos. In a wholesome, little hamlet called Belle Glade. My mother ejected me with one single push as she was heading out to the carriage. Her… eh, midwife was a drunken old crone who never did house calls so women who were about to give birth had to go to her place, a mile away in the woods. <br>' +
                '<br>' +
                "Anyway, mother said it was a terrible storm that night, with blue flashes and odd lightning across the skies. Nothing she's ever seen before. According to her, that storm got trapped in me somehow. And…. She was true. I was always a special child, which I noticed growing up – I was quicker than others, both intellectually and physically. My dreams were always haunted by lightning flashes, the feeling of falling and the sense I was inside a hurricane. ",
            );
            if (t.back1 <= 2) {
              text(
                "My… Dear father also found it amusing. But he… took advantage of it in other ways. Which I'll not talk about now.",
              );
            }
            html("<br><br> I think I have to stop there. … Anyway… Let's see if I can conjure something else. Oh! ");
          } else {
            html(
              " Ehm… Okay. I'll see if… I can give you something that'll amuse you. Maybe I strike you as exotic. A simple farmer's girl, used to living a hard life and all that. The perfect maid. Maybe that's why you bought me? <br>" +
                '<br>' +
                " Anyway. So, this girl you're talking to, she grew up in a small hamlet just outside Ikaanos. It isn’t a very special place – we had a Moonpriest, mostly drunk, one store that also acted as a granary and mill and a big dancing rotunda that all kids gathered during the weekends.<br>" +
                '<br>' +
                ' Everyone, except the priest and the store owner, were very poor. You can probably not even begin to imagine, Sir; getting a dollar from a kind passer-by was like finding a treasure. I never owned any shoes until I became a teenager and my mom weaved baskets until midnight, to sell at the market in the closest town. <br>' +
                '<br>Now, things are very different. A new chapter in my life of poverty has begun. ',
            );
            if (t.masterlove <= 49 && t.willpower >= 10) {
              text("Let's hope I don’t get to taste a worse kind of destitution here with you, Sir.");
            } else {
              text('Thankfully, you seem to be a good provider, Sir (smile).');
            }
            text('  ');
          }
          text(' ');
        }
        text(' ');
        if (t.back5 === 8) {
          if (t.age <= 19 && s.masterage >= 40) {
            text(
              'Oh. What could possibly a young girl like me provide you, an elderly… gentleman, in terms of entertainment? I loved to listen to the old story teller at our local tavern but I was never any good performer myself.',
            );
          } else {
            text("Hmmm… Okay. I'll do my best, even if my background is very simple compared to yours.");
          }
          html("<br><br> Anyway. Let's give it a shot. Name's ");
          show(t.girlname, '_girlname');
          text(", I'm ");
          show(t.age, '_age');
          html(
            " years old. But you already knew that I guess. Hehe. I was born in a middle-sized town, or… a large village north of Ikaanos. It was a pretty okay place to grow up in, even if we were poor – renting a cottage in the outskirts, maybe half a mile's walk from the village square. A walk I did almost daily, especially after a kind professor who ran a local school gave me a half-year scholarship for free. <br>" +
              '<br>' +
              ' We had a large tavern that was a common place for travelers to stop for the night. It was that tavern, and its famous pancakes, that gave our village the boost we needed to rise above the mud so many other smaller hamlets were stuck in. <br>' +
              "<br> I don’t know if there's anything more to say. ",
          );
          if (t.back1 <= 3) {
            text(
              'Father was a pretty mean man so I stayed mostly away from home, sleeping over at others or pretending to get lost in the woods at night.',
            );
          } else {
            text(
              'I worked hard, helped my parents, slept deep, dreamless nights and fed the hens before dawn. That pretty much sums things up.',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.back5 >= 9) {
          text(' ');
          if (t.back3 === 1) {
            html(
              "Well, alright… We… Ehm, I think I have something. I grew up in this small town called Boden. I… don’t know if you've heard about it but there's a strange atmosphere surrounding that place. It had an old Scandi temple belonging to the first settlers, whom mysteriously vanished over a hundred years ago. We transformed their temple into a Moon church and sang songs to the Two Divines but it wasn’t enough to quell the… the rot that was all over the place. <br>" +
                '<br>' +
                ' This must sound really odd to a civilized city dweller like yourself but… it was something in the earth. We could grow our crops but… it had this strange taint of sorts. A... A taste and a color that wasn’t really… normal. <br>' +
                '<br>' +
                ' No wonder we were so poor. Couldn’t sell what we grew. People started moving after some incidents I don’t wanna get into. Before I… left, it was maybe three families still living there. ',
            );
            t.boden = true;
          }
          text(' ');
          if (t.back3 === 2) {
            html(
              "Hmmm… I'll give it a shot, okay. Ehm…<br><br>" +
                " I grew up in this small place called New Helsingborg. We lived in the ruins of abandoned factories and walked paved boulevards covered in dungah moss and haalwood roots. Stories say that New Helsingborg was built right before The Great Severance, meant to be a large factory hub at Prometheus Lake. But that Moonsent event made it obsolete without ever gettin' useful. <br>" +
                '<br>' +
                " Some people remained, other came later. Now, it's a sprawling community that grow the nearby fields and catch fish from Prometheus. Vast bunkers underneath the factories are still used today – for taverns, storage and even housing. The buildings above ground are too crumbled but most cottages were built of large cement blocks and steel poles coming from those stone behemoths. \t ",
            );
          }
          text(' ');
          if (t.back3 === 3) {
            html(
              "Alright, let's see if I can amuse you somehow… I come from a small village called Morro Bay. It lies next to Prometheus Lake, closer to LC than Ikaanos, even if I visited Ikaanos more often than Lake City. <br>" +
                '<br>' +
                ' Morro Bay was a very special place. Or is… It\'s still standing. A home to fishermen and farmers but also estranged artists who settled there thanks to the town\'s very special atmosphere. I never really saw what they saw but I guess it had something to do with the light in the mornings, the jagged cliffs a couple of hundred yards out in the water and the natural caves surrounding the coastline. I heard so many stories actually; about orgies, cults and odd parties, done by those "new-comers", as we called them. Many old fishermen shrugged talking about the city folks. However, everyone understood that their gold was as important as the fish we caught in the sea. ',
            );
          }
          text(' ');
          if (t.back3 >= 4 && t.back3 <= 6) {
            html(
              "Hmm… Okay. Let's see. What could possibly… Oh, I have a few things, I guess. <br><br>" +
                " I was born in a town called Crown King. It's very special, actually, and pretty big. It clings to a large hill, or a small mountain, with rather difficult roads if you're heading up. We had most of what we needed up there, however, so there was never any reason to head down to Lake City.  <br>" +
                '<br>' +
                ' We… were unfortunately not of the wealthy kind. The greatest families, about ten or so, lived in large houses at the town square, next to our tavern. My family stayed about half a mile away, in Bear Creek, this, ehm, smaller suburb or whatever you call it, with ten or so cottages owned by one of the larger Crown King landlords. It was a tough life. We lived mostly from hunting and growing crops in the poor soils surrounding Bear Creek, doing everything we could to survive. ',
            );
          }
          text(' ');
          if (t.back3 >= 7) {
            html(
              "Hmm… I don’t know where to start really. Sure, I've had a rather difficult life that I think you'd find interesting.  <br>" +
                '<br>' +
                " I grew up in a small village called Cleator. Oh, man. It was a deplorable place, clinging to some rocky lands northwest from Ikaanos, maybe two miles south o' Fort Krishna. The only good thing about that place was that we were free – free from the bond of greater landlords, apart from Fort Krishna's tax collectors, of course. But at least we owned our land, however arid it was. <br>" +
                '<br>' +
                ' We had a two-room cottage made from stone, earth and hay. And… We had a real chimney, built by my grandfather, to the awe of others. Hmm… Anyway, it was us, my family of five, and nine other families, living along a small dirt road. The only village center we had was a windmill and a meeting house that acted as town hall, tavern and granary. ',
            );
          }
          text(' ');
        }
        html('<br><br>');
        if (t.boden === true) {
          text(' ');
          if (t.back6 <= 5) {
            if (t.back1 <= 2) {
              text('My father, who was a very demanding and… brutal man');
            } else {
              text(
                'My dad was very set on staying there, thinking our prayers would eventually clean the area from the rot; so he',
              );
            }
            html(
              ' decided we should stay, hoping things would improve. <br><br> They didn’t.  <br><br>' +
                " One day, my little sister… she… perished. In the same way as the Skandis must've done a century ago. I… Saw her. My sister. Walking into a pool of water like she was possessed. She was quickly swallowed by the black waters and I couldn’t save her. She was… just gone. The old inhabitants called that pool Svartgölen, according to some scriptures we found in the abandoned town hall. My sister had to sacrifice herself before our father understood that we couldn’t stay in that place. Yeah. Sounds like a horror story. But it's all true. ",
            );
          }
          text(' ');
          if (t.back6 === 6) {
            html(
              "What eventually made us leave was when two kids mysteriously went missing. One girl was never seen again, some say she'd walked into a large pool of water like she was possessed, others say deamons took her. The boy was found… gutted, in a ritualistic way. Not like some lizard's had his way with him. It was made by an intelligent being.  <br>" +
                '<br>' +
                ' The day after villagers found that boy, my mom and dad put us on the cart and left Boden for good. ',
            );
          }
          text(' ');
          if (t.back6 === 7) {
            text(
              "It started getting really creepy when several children went missing. Some were found… dead and gutted, like they'd been taken by lizards. Others just disappeared into the deep forests surrounding Boden, never to be seen again. Fortunately, we left before things got really out of control. There were talks about a great fire just a week after we arrived at Kingsport. Oh… Horrible memories…",
            );
          }
          text(' ');
          if (t.back6 >= 8) {
            html(
              'But there was something intriguing about that place too. The town hall, the temple, the general store and the tavern. They were all very well preserved. Not even mire ants had taken down the planks. Our elders also found writings and books left by the villagers, mentioning something about a God they worshipped next to Odin and Thor. They called it D’endrrah. It was a magnificent female entity living in an obsidian palace somewhere. When my older sister showed me one her pictures, I was awestruck. It had been drawn by one of the Skandi villagers. That goddess was so beautiful you couldn’t even imagine. <br>' +
                "<br> Well, that's my story. Pretty intriguing, wouldn’t you say?",
            );
          }
          text(' ');
        } else {
          text('  ');
          if (t.back6 === 1) {
            text(
              'Hmm… Anything else worth mentioning… Oh… Our little place was actually the center of a big battle once. Between raiders and a platoon of riding carabineers. One morning, about 50 or so raiders occupied our village, doing what raiders do best, pillaging, raping, taking our gold. After three hours, we heard the sound of approaching horses. The raiders got up, formed a defensive line and tried to fight back. Crossbows and old shotguns didn’t go well against combat armors and pristine rifles, however. It was a slaughter. The spoils from the raiders actually made our village wealthy for a year or two. And the mounted soldiers were kind enough to let us have it. ',
            );
          }
          text(' ');
          if (t.back6 === 2) {
            html(
              'Oh. Yeah. I especially remember my brother. He was relatively well-known where we lived – for his handyworks. Or artisanship. He could make these wooden figurines that almost looked real; of monsters, lizards and beautiful women. <br>' +
                '<br>This one time, a passing nobleman bought one of his pieces for 50 dollars. ',
            );
            if (t.back1 <= 4) {
              text(
                "Dad took it to pay for his booze but it still gave my brother the push he needed to understand he's special.",
              );
            } else {
              text(
                'Our father bought so much food for that money – we partied for like… an entire week. Beer, salted pork, lizard tail meat and sugarbuns. It was so special.',
              );
            }
          }
          text(' ');
          if (t.back6 === 3) {
            text(
              "Oh. One more thing. I especially remember my little sister from back then. She was such a darling back then, the cutest girl you'd ever seen. And she really did get away from all this, going to the big city performing with my aunt. I guess she still lives there, even if I haven’t heard from her for five years or so.",
            );
          }
          text(' ');
          if (t.back6 === 4) {
            text(
              "Oh, there's one cool thing about our village that I almost forgot to mention. In a barn, not far from the town square, stands this really special artifact from Earth, left by a long dead landlord. It's withered beyond repair, I guess, but still pretty, with a reddish paint that sparkles in the sun. It's an old automobile from the 2060s or 1960s. Can't really remember. Its name was something… Codallac I believe. Yeah. You should see it.",
            );
          }
          text(' ');
          if (t.back6 === 5) {
            text(
              'But my greatest memories are when I spent time with my sisters and brothers. We were so tight together, doing everything as… as one. I guess it comes natural when you live under such conditions as we did.',
            );
          }
          text(' ');
          if (t.back6 === 6) {
            text(' ');
            if (t.back3 === 1) {
              t.nnn = 'Lola';
            }
            text(' ');
            if (t.back3 === 2) {
              t.nnn = 'Kasey';
            }
            text(' ');
            if (t.back3 === 3) {
              t.nnn = 'Starlet';
            }
            text(' ');
            if (t.back3 === 4) {
              t.nnn = 'Rihana';
            }
            text(' ');
            if (t.back3 === 5) {
              t.nnn = 'Rubica';
            }
            text(' ');
            if (t.back3 === 6) {
              t.nnn = 'Leia';
            }
            text(' ');
            if (t.back3 === 7) {
              t.nnn = 'Oswina';
            }
            text(' ');
            if (t.back3 === 8) {
              t.nnn = 'Ludmila';
            }
            text(' ');
            if (t.back3 >= 9) {
              t.nnn = 'Monica';
            }
            text(' I also have very fond memories of a neighbor girl, ');
            show(t.nnn, '_nnn');
            text(
              ", who lived close to us. Her family was poor, just as we were, but she actually made it – the dream everyone talks about. She's a singer and entertainer in Lake City today. Partly because her voice, but mostly because her good looks.",
            );
          }
          text(' ');
          if (t.back6 === 7) {
            html(
              'One other thing from that time was a neighbor boy. He was such a fucking loser, bullying everyone, thinking he was the king of all cottages or something. That asshole formed my entire childhood – adding an additional layer of fear on everything that was already so hard. <br>' +
                '<br>',
            );
            if (t.back3 === 1) {
              t.nnn = 'another girl pulled his eye out when he tried to rape her';
            }
            if (t.back3 === 2) {
              t.nnn =
                'he happened to pick a fight with the wrong kid and broke both his legs after being pushed down a cliff';
            }
            if (t.back3 === 3) {
              t.nnn = 'he was hit by lightning and died instantly. Haha, a very odd way to go';
            }
            if (t.back3 === 4) {
              t.nnn = "he accidentally insulted a nobleman's child and was sentenced to five years of slavery";
            }
            if (t.back3 === 5) {
              t.nnn = 'he joined a cult that was disbanded and enslaved one year later';
            }
            if (t.back3 === 6) {
              t.nnn = 'he decided to join The Border Wars. Sadly, he perished in a barrage of artillery fire';
            }
            if (t.back3 === 7) {
              t.nnn =
                "he decided to test denaar, because it would give him even more status. Lasted three weeks, then he'd turned";
            }
            if (t.back3 >= 8) {
              t.nnn =
                'he decided to try his luck in the city. Got mugged and killed by raiders on his first day inside the gates';
            }
            text(' But Karma finally caught him. When that kid grew older, ');
            show(t.nnn, '_nnn');
            text('. ');
          }
          text(' ');
          if (t.back6 >= 8) {
            text(
              "The best thing about growing up as I did was the freedom. Odd saying so, considering we lived as slaves to the land, or else we'd starve. But… It was something different. … The clear skies above your head, the feeling of soil running through your hands. Swimming in forest lakes… Yeah. Maybe hard to get for a city-dweller, but I can't explain it with better words.",
            );
          }
          text(' ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 7) {
      html(
        '  <strong>You:</strong> <em>' +
          'So… Please, tell me something about you. Your life before ending up as a slave. Your parents were… craftsmen in Ikaanos, right?</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 3) {
          text(
            "Ehm… Yeah. They were… Crafters. Or carpenters if you want to go into details. Over at Leech Street. You know, where over three dozen other carpenters live. I can't say my dad was the best of his kind. He never could settle for a profession, trying out everything from lawyer to dungah picker. Haha… And look where it got his family.",
          );
        }
        text(' ');
        if (t.back5 === 4) {
          text(
            "Well, you're kinda right. My father was a carpenter on Elm Street. Largest crafter's community in all of Ikka. … That, and my dad's mediocre skills, didn’t do us good, if you know what I mean. All the other girls in my neighborhood could buy a string or a dress once a year at Amber Mall. I had to wear fucking burlap panties.",
          );
        }
        text(' ');
        if (t.back5 === 5) {
          text('Well, maybe not much of a life, to be honest. ');
          if (t.back1 <= 3) {
            text(
              'Dad wasn’t just a lousy artisan, he was also a shitty father hat did things to us, apart from drinking away our hard-earned cash.',
            );
          } else {
            text(
              'Okay, our parents did their best, I guess, but trying to make a living in Ikaanos when you don’t have the skills is destined to fail.',
            );
          }
          text(
            ' Anyway, I did my best to help – still had my little brother and the others to look after. I collected scrap, sold them to old Denny down on Elm Street. Tough times. From Moonmas to Monsoon Summer. ',
          );
        }
        text(' ');
        if (t.back5 === 6) {
          text("Hmm… I can't say my parents were real crafters. They don’t deserve that title. ");
          if (t.back1 >= 6) {
            text(
              'Okay, I never had any serious issues with my mom and dad. They were okay. Good parents, in their own way.',
            );
          } else {
            text('It was a of things they didn’t deserve to be honest.');
          }
          text(
            ' Dad… He… tried his luck in carpentry, after working two years at Cyker Loading Hall in The Docks. We lived up at Erenor projects so he was always close to work. But it broke him. His spirit… That also lead to his failure as a carpenter.',
          );
        }
        text(' ');
        if (t.back5 === 7) {
          text(
            "Yes… That's correct. They were, at least of the lesser kind. My dad was a petty jeweler, selling $10 knick-knacks to gullible slave owners and wife lickers down at Redhaven Market. Me and my brothers collected scrap all the way from Westside to the Procoms, where we lived, and dad made all sorts of cheap trinkets with that stuff. But it wasn’t enough. ",
          );
          if (t.back1 <= 2) {
            text('Our… father had an obsession, not only with the bottle, but also with his… Ah, never mind. Anyway…');
          }
          text(' ');
        }
        text(' ');
        if (t.back5 >= 8) {
          text(' ');
          if (t.back3 <= 2) {
            text(
              "Crafters? Yeah. That's a kind word to describe them. Glorified scavengers is maybe better. We, ehm, lived down on Laker's Street, between Hamilton and Whitehaven. It's a rather posh neighborhood with coffee shops, boutiques and massage parlors. However, we were that grey mass pushed in between all the fancy houses, living in a two-room apartment on the third floor in a building that was leaning dangerously toward the west. It was really deplorable, in all kinds of ways. Income-wise, food-wise… ",
            );
          }
          text(' ');
          if (t.back3 === 3) {
            text(
              "Ehm… Yeah. That's kinda right. Dad was a tinker down on Buffard's Avenue, where I also grew up. Not far from this place, Redhaven. Anyway, it was hard and we were really poor. Tinkers are a special kind of crafters that mostly supply to the lesser fortunate people who can't afford factory forged kitchen wares. And those people can seldom pay good money for stuff made out of scrap metal. It was hard times. Always…",
            );
          }
          text(' ');
          if (t.back3 === 4) {
            text(
              "That's right. We come from a long line of artisans, my great-great-great-grandfather was in fact a jeweler, born on Earth, but moved to Raana with the 13th colony ship. My dad always made sure we knew our history",
            );
            if (t.back1 <= 2) {
              text(" or else he'd pound it into us in… Eh… Never mind.");
            } else {
              text(' so we could carry it with pride.');
            }
            text(' Not much to be proud of any longer, though. The last two generations of ');
            show(t.last, '_last');
            text(
              " have failed miserably. My dad grew up poor, and I've lived my entire life as a destitute city-dweller.",
            );
          }
          text(' ');
          if (t.back3 === 5) {
            text(
              'Ehm, well… Kinda right. Even if the scavenger part almost became as big as the crafting part. I grew up on Rovan Street, in Westside, and joined the family business when I was six or seven years old. … And what did we do? Well, the very definition of petty work, as my father had lost ',
            );
            if (t.back6 <= 5) {
              text('both his thumbs');
            } else {
              text('his hand');
            }
            text(
              ' in a barfight. We made baskets, collected scrap to sell at WAP and had a little henhouse down on Avery Road. Nothing fancy. Everything was… hard growing up. ',
            );
          }
          text(' ');
          if (t.back3 === 6) {
            text(
              'Ehm. Yeah. That\'s right. We were third-generation house builders and carpenters. My father had lost his thumb in an accident so he wasn’t the quickest man in his profession. That… kinda showed, in everything. That stupid missing thumb made us poor, especially as my mother had "weak senses" and couldn’t perform a proper job. It was really tough.',
            );
          }
          text(' ');
          if (t.back3 === 7) {
            text(
              'Oh… Well, at least my father. He was a house builder, or… a cement carrier. He didn’t do much carpentry to be honest. Mostly because he had weak senses and couldn’t organize stuff very well. Our mother did her best, weaving baskets and repairing old clothes. But it wasn’t enough to feed five childen.',
            );
          }
          text(' ');
          if (t.back3 === 8) {
            text(
              "I… Guess you could call them that. Both my mom and dad used to work in the cement carrier profession. Haha, yeah, that's a fancier word for mule work – done by low class people at construction sites and other places. They made $12 per day, each, but that barely provided us with food, money for rent and all the other expenditures that come with a big family. It was hard. We starved through many nights.",
            );
          }
          text(' ');
          if (t.back3 >= 9) {
            text(
              "Well, I guess we were a crafter's family. Sounds good when someone uses that name, hehe. Anyway, my dad was a cobbler and shoe polisher. Not that fancy plastic stuff with regenerative nanite coating. No, we're talking newly produced leather boots and stuff like that. He sold his wares at Watery Eyes Market, mostly, and other places too. But it was a tough profession… We stayed mostly poor. Selling a pair of boots for $30 didn’t happen every day. We even starved sometimes.",
            );
          }
          text(' ');
        }
        html('<br><br>');
        if (t.back6 === 1) {
          text(
            "I remember… my older sister… She was forced to… take the gold walker's path to save us younger kids one particularly bad year. Oh, she was so good-looking, tall, with bright hair. It felt so bad seeing her together with older men down in Redhaven and Westside (long sigh).",
          );
        }
        text(' ');
        if (t.back6 === 2) {
          text(
            "Hmm… What more is there to say. Oh, do you remember the bad years of -86 and -87? That extended monsoon season? My family was on the brink of total destitution back then. My two older sisters had to take the gold walker's path to save us from starvation. Dad was completely gone those years. Depressed. ",
          );
          if (t.back1 <= 2) {
            text('(Whisper) Even if he still liked to screw his daughters, that fucking bastard.');
          }
          html(
            '<br><br>' +
              'Anyway… So, I know how to appreciate the little things in life. A trait I most certainly value about myself. ',
          );
        }
        text(' ');
        if (t.back6 === 3) {
          text(
            "What more is there to say about my life. Oh, yeah. Uncle Peter. My mother's brother. He was like a second father to me. ",
          );
          if (t.back1 <= 2) {
            text('A better father than my real dad, mind you.');
          }
          text(
            ' Peter was… a great patriarch that made an impression. A strict man, but still fair; and a great guide for us younglings. I have much to thank him for.',
          );
        }
        text(' ');
        if (t.back6 === 4) {
          text(
            'What more can I say? I got my dancing skills from my big sister. She was the best instructor I could ever have. Haha. We were so tight her and I. You couldn’t believe it. ',
          );
          if (s.likesadist >= 40) {
            text('Not in a pussy-kind-of-way. Even if that would technically be true too!');
          }
        }
        text(' ');
        if (t.back6 === 5) {
          text(
            'Oh, yeah, one cool thing. We had this vault just underneath our house. In the basement. Some left-over compartment from before The Severance. We shared if with our neighbor. It had a code and everything – also a strange… Ehm… Screen I believe you call it, mounted into the wall inside the actual vault. It had these strange spinning decorations, like stars dancing around. Hard to describe. When you touched the screen, a strange prompt appeared together with all these letters. If you pushed the letters, the same letters would appear inside the prompt. Kinda like a password. We never figured it out, though.',
          );
        }
        text(' ');
        if (t.back6 === 6) {
          text('Anyway… What more is there to say. I woke up early, helped with the family business');
          if (t.back1 <= 2) {
            text(', which included giving the head of our household a morning blowjob. Sick bastard.');
          } else {
            text(' and took care of my younger brother.');
          }
          text(
            ' The days kinda went by in a haze of exhaustion and hopelessness. It seemed we were always a golden dollar away from starvation. ',
          );
          if (t.back1 <= 2) {
            text(
              "Before I rebelled, my wonderful dad even suggested I'd earn the family some cash by walking the streets. Can you believe that?",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.back6 >= 7) {
          text(
            " Hmm… What more is there to say… I had an older sister that did a wonderful job at earning her upkeep to the family. Maybe you've heard of her? ",
          );
          if (t.back3 === 1) {
            t.nnn = 'Linda Whale?';
          }
          text(' ');
          if (t.back3 === 2) {
            t.nnn = 'Kasey Chase?';
          }
          text(' ');
          if (t.back3 === 3) {
            t.nnn = 'Scarlett?';
          }
          text(' ');
          if (t.back3 === 4) {
            t.nnn = 'Everie Sky?';
          }
          text(' ');
          if (t.back3 === 5) {
            t.nnn = 'Ranina?';
          }
          text(' ');
          if (t.back3 === 6) {
            t.nnn = 'Lola Kisse?';
          }
          text(' ');
          if (t.back3 === 7) {
            t.nnn = 'Dixie?';
          }
          text(' ');
          if (t.back3 === 8) {
            t.nnn = 'Maria Scarlet?';
          }
          text(' ');
          if (t.back3 >= 9) {
            t.nnn = 'Monica Scarlet?';
          }
          html(
            ' She was quite famous in these neighborhoods, haha… (awkward laugh). <br><br>' +
              " Well. That's it about me, ",
          );
          show(s.callname, '$callname');
          text('.  ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 8) {
      text(' ');
      if (t.girlid === 138) {
        html(
          ' <strong>You:</strong> <em>' +
            'Alright, little princess. Tell me about your background. Who were your parents? Except my pal Ansel, your old sugar daddy.</em>' +
            '<br><br><strong>Mae:</strong> <em> (Laughs) You guys share the same sense of humor. So funny. <br>' +
            '<br>' +
            "Well… What can I tell ya. You wanna know about my parents? Guess they were okay, considering we belonged to the poorer kind o' people. Both were really occupied in the store we used to own, though. Yeah. You heard it. I'm a crafter's girl. My parents were glorified scrappers and blacksmiths that also did some woodcraft when times were bad. <br>" +
            '<br>' +
            " Both decided to sell our store and head up north to Lake City. I was about 14, furious about their decision, so I ran way, hoping they'd regret themselves and come back. But they embarked anyway, and I've not heard from them since. I guess they were relieved somehow, as I was… always a troublesome child. </em>" +
            ' ',
        );
      } else {
        html('  <strong>You:</strong> ');
        el('em', {}, () => {
          text('So… Who is this ');
          if (s.age <= 22) {
            text('young');
          } else {
            text('good-looking');
          }
          text(' lady in front of me? Who were your parents?');
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.back5 <= 3) {
            html(
              "Ehm… I'm nobody. Okay? Just an ordinary, poor Ikaanian girl. Same goes for my parents and my grandparents. I used to live in the desolated parts of Ikaanos, in shacks that could only hold us for a couple of years before we had to move out and find a new sod house somewhere. <br>" +
                '<br>' +
                ' Dad and mom, they, eh, well, they "tried" their best to support us by doing petty work and scavenger runs. My grandfather was in fact a rather successful scrapper, even if that\'s nothing to feel proud about. <br>' +
                "<br> Yeah. That's my story, Mister. ",
            );
          }
          text(' ');
          if (t.back5 === 4) {
            html(
              'Ehm. Wow. I don’t know where to start. Because there\'s not much to tell. We lived in a sod house close to Marston Swamps – my mother was an oyster chucker, my older brother a scavvie, and my dad a self-declared craftsman. Unfortunately, he couldn’t tell the difference between gold and dirt. But we got by, pooling our… "talents" together as a family. <br>' +
                '<br>',
            );
            if (t.back1 <= 2) {
              text(
                'And as long as dear father was satisfied… In all means necessary, things were… quite good. Most of the time.',
              );
            } else {
              text(
                'My best memories are from spending time around the evening fire. Father was a pretty good story-teller, and he told us about old legends from Earth, great battles fought long ago and about the mysteries of the universe.',
              );
            }
            html('<br><br> Yeah. That pretty much sums it up, Sir. ');
          }
          text(' ');
          if (t.back5 === 5) {
            html(
              'My parents? Ehm. They were nothing special. Craftsmen. Of the poorer kind. My father had an accident in his youth so his hands were a bit… compromised. If you know what I mean. <br>' +
                '<br>' +
                ' Despite this, he did his duty as a father and gathered enough resources and produced enough goods to keep us one day away from starvation. ',
            );
            if (t.back1 <= 2) {
              text(
                'Haha. Duties. Yeah. That was a word he used a lot. A daughter had a duty toward her father according to his "traditions". Sick bastard. Nothing I wanna talk about now.',
              );
            }
            html(
              '<br><br>' +
                " We were a large bunch of kids. I had a bigger sister and a throng of brothers. It was many mouths to feed so my parents did have a tough time. Yeah. That's ",
            );
            show(t.girlname, '_girlname');
            text('. Nothing special, as I said. I guess you have way better stories to tell, ');
            show(s.callname, '$callname');
            text('. ');
          }
          text(' ');
          if (t.back5 === 6) {
            html(
              'What? What do you want to know? My parents? Ehm. I… I have very little to say about them. My mother was a loving woman that gave me comfort and warmth but neither had any resources to keep us away from harm and starvation. We were extremely poor, especially around the monsoons when trade was limited. <br>' +
                '<br>' +
                ' My father was a scavvie-crafter. He sold everything from whipping canes to daggers and turned scrap metal into iron that the more fortunate smiths were in need of. <br>' +
                '<br>' +
                ' My memories from that time are mostly bad. We feared raiders, thieves and wild animals that sneaked into Westside Slums at night. When I got older, I had to stay away from bandits who wanted to snatch me and use me as their entertainment. Walking through our neighborhood was like walking through an obstacle course – hiding from and avoiding groups that would do terrible things to me. It was like that every fucking day. ',
            );
          }
          text(' ');
          if (t.back5 === 7) {
            html(
              "My parents? I don’t think you'll be impressed, Sir. There's nothing they did that made an impression on Raana, except maybe a forgotten tool or a scrap of metal a future scavenger might find somewhere. <br>" +
                '<br> I grew up in a very poor household, run by ',
            );
            if (t.back1 <= 3) {
              text('an abusive');
            } else {
              text('a no-good');
            }
            html(
              ' patriarch that couldn’t keep his children fed and properly clothed. My parents even sent my older sister of to an orphanage! <br>' +
                '<br>' +
                ' Dad worked as a scavvie-furrier whose greatest accomplishment was a leather crow armor of inferior quality that he used to sell to punks and younger bandits. I remember how he sold them for 100 Raanic Dollars. Haha… Memories (sad smile). ',
            );
          }
          text(' ');
          if (t.back5 === 8) {
            text(
              'My parents? Ehm. Well, dad was an armorer. Not of the good kind, mind you. He was really inferior to the real armor smiths in Westside and Redhaven. Haha. He usually blamed Westside Assembly Plant for his demise, saying "Those fuckers print out armor with their 10-million-dollar machines. We craftsmen cannot compete against that!" After his tirade, he usually got drunk, ',
            );
            if (t.back1 <= 2) {
              text('raped me or my sister');
            } else {
              text('took a long walk on the Redhaven Boardwalks');
            }
            html(
              ' and slept his drunken stupor off in a gutter somewhere. <br><br>' +
                ' Yeah. It was really nice growing up.  ',
            );
          }
          text(' ');
          if (t.back5 >= 9) {
            text(
              'Hehe… What my parents did? Ehm. I didn’t think a magnate of your status would be interested in a simple girl like me',
            );
            if (s.masterlove >= 60) {
              text(' (friendly smile)');
            }
            html(
              '.<br><br>' +
                "But okay… Here it goes. My parents were really not the kind of people you'd notice on the streets. Unless, of course, they somehow managed to get over to Emerald City. They'd probably get arrested for polluting the place with their presence. My dad was a scavvie-crafter-hunter hybrid that never could focus on or learn a specific profession properly. ",
            );
            if (t.back1 <= 2) {
              text('(Low voice) Maybe because he was too busy screwing me and my older sister. Fucking bastard.');
            }
            html(
              '<br><br>' +
                " His shortcomings always managed to get us into trouble. That's why we were poor and never rose above the mud in Marston Swamps. We lived in a destitute house with a leaking roof and me and my other siblings had to take turns keeping a lookout for raiders and bandits during the nights. Like we were a small fortress in The Borderlands or something.  ",
            );
          }
          text(' ');
        });
        text(' ');
      }
      html('<br>');
    }
    text(' ');
    if (t.parback === 9) {
      html(
        ' <strong>You:</strong> <em>' +
          'Alright. Tell me about your background. What did your family do? I understand they were city-dwellers?</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            'Aye, they were city-dwellers. Crafters in fact. Not of the good kind, though. My father was a scrapper, running this junkyard down in Stokke Hills and my mom was his aide and housewife, taking care of us kids. <br>' +
              '<br>' +
              " There were rumors going on that my dad was a raider back in his youth. I'd say let the past be the past. ",
          );
          if (t.back1 <= 2) {
            text('Although that would explain why he was such a jerk towards us kids.');
          }
          text('  ');
        }
        text(' ');
        if (t.back5 === 3) {
          html(
            'My parents were craftsmen, living in Westside. Dad worked long shifts at the Assembly plant together with my older brothers, trying to feed us younglings and our mom. During the evenings, he made market trinkets, bowls, scrapped metal and sold cloth to the Russians. <br>' +
              '<br>' +
              " It was a hard life. Lot'sa work. I even went to the factory a couple of times when I became older. The sexual slurs there were even worse than the actual work. The foreman even suggested I'd work as his floor crawler once. ",
          );
          if (t.likesadist >= 40) {
            text("I didn’t like it then but now… It's a pretty arousing thought!");
          }
          text(' ');
        }
        text(' ');
        if (t.back5 === 4) {
          html(
            'Yeah, they were. Assembly workers, in fact. Both mom and dad. They spent long hours toiling at the cement factory. I still remember how they smelled of chemicals when they returned, with broken backs and tired eyes. <br>' +
              '<br>' +
              ' I had to care for my younger sister and act as housewife when my mom was sick from all those nasty… smells she had to endure over at the plant. ',
          );
          if (t.back1 <= 2) {
            text('Unfortunately, my asshole father went a little too far with that "housewife" stuff.');
          }
          html(
            '<br><br>' +
              " Anyway, things worsened considerably when our dad got sick. Not even a tendstim could fix him up. Doctor's said it was irreparable brain-damage from chemical exposure. The plant didn’t help us and mom had to take double shifts – first at the plant and then the loading work at the docks. It was hell… ",
          );
        }
        text(' ');
        if (t.back5 === 5) {
          html(
            "They were, yeah, but it's nothing to talk about, really. We lived in Westside before everything went downhill, dad workin' at the Assembly Plant, mom doing odd jobs here and there. <br>" +
              '<br>',
          );
          if (t.back1 <= 2) {
            text("I can't say I had a nice upbringing, though… Dad was… A jerk. Nothing I wanna talk about now.");
          } else {
            text(
              'And I was just a typical sod girl, a shoeless kid running around trying to get her bearings in a tough, post-apocalyptic world.',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.back5 === 6) {
          html(
            'Ehm. Yeah. They were factory workers in the Procoms. We lived in a housing apartment up there, the newly-built ones. You know, the so called "cheat-houses" that could collapse after a monsoon. Especially if it was built during one of the foreman\'s moonshine binges. <br>' +
              '<br>' +
              " They worked late hours at the clothing factories and at the chemical dying plant when there were no other jobs. My big brother was a scrapper/scavvie and my other sisters just helped out in the household. That's pretty much it. ",
          );
        }
        text(' ');
        if (t.back5 === 7) {
          text(
            'Oh, yeah. They were. Or… Still is. Anyway, dad is an old factory worker, doing odd jobs between Westside and Procoms. He knows every foreman in all districts and could pretty easily get a job. ',
          );
          if (t.back1 <= 4 && t.back2 === 1) {
            text(
              'He… That sick bastard used his leverage to… Oh fuck. Okay. I sometimes went with him. He whored me out, his own daughter, to paying customers, which often included foremen that would land him a better job if I serviced them. I\'d have to suck cock and take an old man\'s spunk up my snatch just so my dad could sit in an office and drink coffee all day. Talk about "taking one for the family".',
            );
          }
          html(
            '<br><br>' +
              ' Anyway. And mom was an oyster chucker. She could do a hundred oysters in one day, selling it to Golden Dragon or the Russians in Westside. My mom often pulled in more cash than my dad.  ',
          );
        }
        text(' ');
        if (t.back5 === 8) {
          html(
            "Yeah. My dad was a janitor at Amber Mall before his accident and my mom worked in a flower store, right next to Bianchi's. Just ordinary worker's folks, walkin' on the fancy streets of Hamilton Square, shoulder to shoulder with upper-class townsfolk and landowners. <br>" +
              '<br>' +
              " My brother worked factories and I was a housemaid to our neighbor. They were kind to me, even if my Master's brother sometimes looked at me with hungry eyes. As long as I worked only during the daytime, I was safe. ",
          );
        }
        text(' ');
        if (t.back5 >= 9) {
          html(
            'Yeah, we lived in the city. Who doesn’t? Anyway, my dad was an ordinary worker – crafting bowls, trinkets and simple adventurer equipment which he sold down at Redhaven Market. We used to live not far from here – just a couple of houses away, actually. <br>' +
              '<br>',
          );
          if (t.back6 === 1) {
            t.gname = 'Fjodor';
          }
          if (t.back6 === 2) {
            t.gname = 'Lars';
          }
          if (t.back6 === 3) {
            t.gname = 'Michael';
          }
          if (t.back6 === 4) {
            t.gname = 'Daniel';
          }
          if (t.back6 === 5) {
            t.gname = 'Ary';
          }
          if (t.back6 === 6) {
            t.gname = 'Jonathan';
          }
          if (t.back6 === 7) {
            t.gname = 'Othar';
          }
          if (t.back6 >= 8) {
            t.gname = 'Helmut';
          }
          if (t.back1 <= 3) {
            text('Maybe you knew my father? ');
            show(t.gname, '_gname');
            text('? He was a real asshole. ');
            if (t.back2 === 1) {
              text("He whored me out sometimes. I even… worked at Furry's before that Eliana took my position.");
            }
            html('<br><br>');
          }
          html(
            ' Okay. Ehm, what more… My mom was also a worker – both in our home and at the factories. She usually started her day around 5 a.m, giving us kids food and then leaving me to take care of the younger ones when she walked over to Westside Assembly Plant. <br>' +
              "<br> MMh… That's pretty much it, Sir. ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 10 || t.parback === 11) {
      html(
        '  <strong>You:</strong> <em>' +
          "You're a farmer's daughter, right? Tell me something about your life outside Ikaanos. I guess you got stories to tell.</em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text('  ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            "Stories to tell? Yeah, maybe some. Dunno if they're interesting, however. My mom and dad had their own place between Lake City and Ikaanos. Close to Promo. That's slang for Prometheus Lake. It was a pretty okay house, I guess… We usually had a maid and extra workers during the harvest. <br>" +
              '<br>' +
              ' Our little outcrop belonged to House Bellemme. Their tax-collectors were like something out of a medieval horror story. They\'d come with their wagons, trying to suck us dry from coin and good food. Those pompous bastards were easily fooled, however, and we could usually hide stuff from them in the forests. Dad called it "righteous tax-evasion".  ',
          );
        }
        text(' ');
        if (t.back5 === 3) {
          text(' ');
          if (t.back6 === 1) {
            t.gname = 'Lexington';
          }
          text(' ');
          if (t.back6 === 2) {
            t.gname = 'Arkham';
          }
          text(' ');
          if (t.back6 === 3) {
            t.gname = 'Dunnor-upon-Lier';
          }
          text(' ');
          if (t.back6 === 4) {
            t.gname = "Daniel's Cave";
          }
          text(' ');
          if (t.back6 === 5) {
            t.gname = "Todd's Cave";
          }
          text(' ');
          if (t.back6 === 6) {
            t.gname = 'Larkan';
          }
          text(' ');
          if (t.back6 === 7) {
            t.gname = 'Huskvarna';
          }
          text(' ');
          if (t.back6 >= 8) {
            t.gname = 'New Kalmar';
          }
          html(
            " (Laughter) Stories? Well, simple farmer's stories perhaps. I dunno if that life intrigues you or anything but it's quite different from how things are here in the city. <br>" +
              '<br>' +
              " I'm originally a Prometheus girl. Was' born in Awres, next to that big fortress if you've heard about it? We moved when I was a very small girl but I still remember that old mega-structure, it's towering buildings and artillery platforms. It's really gigantic. <br>" +
              '<br> Anyway, we settled in this small hamlet called ',
          );
          show(t.gname, '_gname');
          text(
            " – a small place that you've probably never heard about. It's a day's journey outside Ikaanos. Has about 20 or so houses. Yeah. Nothing much happened there.  ",
          );
        }
        text(' ');
        if (t.back5 === 4) {
          text(' ');
          if (t.back6 === 1) {
            t.gname = 'Lexington';
          }
          text(' ');
          if (t.back6 === 2) {
            t.gname = 'Arkham';
          }
          text(' ');
          if (t.back6 === 3) {
            t.gname = 'Dunnor-upon-Lier';
          }
          text(' ');
          if (t.back6 === 4) {
            t.gname = "Daniel's Cave";
          }
          text(' ');
          if (t.back6 === 5) {
            t.gname = "Todd's Cave";
          }
          text(' ');
          if (t.back6 === 6) {
            t.gname = 'Larkan';
          }
          text(' ');
          if (t.back6 === 7) {
            t.gname = 'Huskvarna';
          }
          text(' ');
          if (t.back6 >= 8) {
            t.gname = 'New Kalmar';
          }
          html(
            " I have nothing interesting to say. No stories or special events while growin' up. <br><br>" +
              ' I come from a small hamlet called ',
          );
          show(t.gname, '_gname');
          text(
            ". Only cool things ever happenin' there were the candy wagon and an occasional dance at the old barn. We were maybe ten or twelve kids about the same age that had a small gang. Everyone knew everyone. ",
          );
        }
        text(' ');
        if (t.back5 === 5) {
          text(' ');
          if (t.back6 === 1) {
            t.gname = "Feeder's Canyon";
          }
          text(' ');
          if (t.back6 === 2) {
            t.gname = 'the barony of Bellemme';
          }
          text(' ');
          if (t.back6 === 3) {
            t.gname = 'Awres county';
          }
          text(' ');
          if (t.back6 === 4) {
            t.gname = 'the Fort Vishnu outskirts';
          }
          text(' ');
          if (t.back6 === 5) {
            t.gname = 'the Holdomar Ranch area';
          }
          text(' ');
          if (t.back6 === 6) {
            t.gname = 'Larkan county';
          }
          text(' ');
          if (t.back6 === 7) {
            t.gname = 'the Dremmor valley';
          }
          text(' ');
          if (t.back6 >= 8) {
            t.gname = 'Kalamar';
          }
          html(
            " Hmm. Not much to say on that front. Nothing that's really interesting. I grew up in _ - if you know where that is. We had a small farm outside a larger settlement. Owned some lands, a couple of femmer beasts, a cow, chickens and two wrool cats that were my best friends. <br>" +
              '<br>' +
              " Not much to do as a kid out there, besides work. I counted the stars at night, built castles and dams during the day, or went on long treks to collect berries. Yeah. That's me. Simpleness defined. ",
          );
        }
        text(' ');
        if (t.back5 === 6) {
          html(
            "What do you wanna know? I've lived a very boring life, counting femmer beasts, cows and chicken eggs. An eight eggs-day was good, a four eggs-day was bad, a one-egg day was terrible. <br>" +
              '<br>' +
              ' My life consisted of cleaning stables, milking cows, doing household chores and cooking food for my younger sisters. It wasn’t not glamorous, it wasn’t fun and it certainly wasn’t interesting. But… At least we kept you city-folks fat! (laughter) ',
          );
        }
        text(' ');
        if (t.back5 >= 7) {
          text(
            " Stories to tell. Heh. I dunno if my stories would interest you. Life was tough, even if we had our own plot of land. About ten or fifteen acres, with a small patch of woodland that kept us supplied with berries and firewood. My dad didn’t want to chop down the trees though – he said they're better off just standing there, making the forest fertile. Oh… Just talking about it brings back memories I loved that place. Our own little fairytale place, with bushes, a babbling brook and giant haalwood trees.  ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 12) {
      html(
        ' <strong>You:</strong> <em>' +
          "So… A proud miner's daughter. I heard your kind is pretty well-off. Tell me about how it was. Your parents, growing up in the mountains…</em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            'Ehm, okay… First. I was not well-off. We were the poorer kind, if you know what I mean. We drove the lorries and wagons – tending to animals, resupplying the assigned mine workers and all that nasty stuff the real stone huggers didn’t want to touch. <br>' +
              '<br>' +
              " We had our own house, a couple of chickens and a goat. That's about it. It was a tedious life and we were always coughing from all the sot and waste coming from the furnaces. ",
          );
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          html(
            "That's not true! We were not well-off. My parents were stone loggers. That means they carried stone all day, with buckets, filling large wagons pulled by oxen. I started helping them around the age of 12. My brothers were even younger.<br>" +
              '<br>' +
              "And I gotta tell you… Being a young girl in a place like that, with all the toxic masculinity. Let's just say that I was lucky – and that I had a big brother who protected me. Dad didn’t do much about it…",
          );
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          html(
            'Growing up in the mountains… You make it sound like a fairytale. But it was far from it. We lived in the mountains alright, in a small cottage next to a small river. It was a fair land, with jungle moss soft as cotton, fruits everywhere and giant trees protecting us from the sun. However, we seldom had a chance to appreciate it, working 12-hour shifts, carrying stones, going into damp, endless tunnels to supply the real engineers with water and equipment. <br>' +
              '<br>' +
              "I remember how we got up in the morning, gave our pigs something to eat, headed to work, went back home, slept again… Nothing in between to fill our lives. It was… the very definition of deplorable. I'd be better off as a street urchin.",
          );
        }
        text(' ');
        if (t.back5 >= 7) {
          html(
            'It wasn’t "well-off" where I lived. We belonged to a small village in the Beryll Downs, one of many small, nameless villages. The people there were either too sick or too tired to actually care about the place they lived. There were no schools, theaters or lush squares were people met. Alcohol was the only true "recreation" people cared about. <br>' +
              "<br> Haha. My family should've been bootleggers. Too late now, though.  ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 13) {
      html('  <strong>You:</strong> ');
      el('em', {}, () => {
        text('So, ');
        show(t.girlname, '_girlname');
        text(
          ". I heard you were a miner's daughter. Please, tell me a little bit more about growing up. How were your parents? ",
        );
        if (t.age >= 30) {
          text('I know it was a long time ago.');
        }
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            'Yeah. That\'s right. My dad was a "mine engineer". It\'s a glorified mineworker profession. He did some digging and hauling but he could read, he knew math and he was a bright man, so they upgraded him, and his salary. He made five times more than a regular miner. Around a hundred dollars a day during his best years. Yeah. Try to beat that! <br>' +
              '<br>' +
              " We lived in a small place up at Beryll Downs. It's a woodland plateau west of New Tokyo. Our house had five rooms, a kitchen and an electric stove. We felt like nobility up there.  ",
          );
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          html(
            "Growing up as a miner's daughter? Hmm… I have nothing to compare it to, really. My dad was an engineer and prospector up at Beryll Downs. We had a permanent place in Hoover's Inn – three rooms on the second floor, dinner always served by the maids downstairs. It was a pretty luxurious life. <br>" +
              '<br>' +
              " There was a lotta' gossip about me and my older sister. Other girls being envious that we always stayed at that hotel. People were so jealous. My dad made almost 200 dollars per day up there. Yeah. You heard it. Two hundred! Living costs were paid for by the company so we basically had that sum to spend each day. Can you believe it?  ",
          );
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          html(
            "Oh. Okay. My parents were pretty well-off I'd say. At least dad. He was a miner's engineer, close to Beryll Downs. It's a plateau up there were Ikaanos mines coal, aluminum and steel. My dad was part of a team that searched for sulfur and other important minerals used for gun-powder and combustion.  <br>" +
              '<br>' +
              ' Back home, in our little "chateau", life was pretty simple. We had two acres of land, a cow, twenty chickens and a couple of household pets. I so miss that place. It was heaven for me when growing up. ',
          );
        }
        text(' ');
        if (t.back5 >= 7) {
          html(
            "OOw… I don’t know where to start. Living as the daughter to an engineer up at Beryll Downs was a… eventful life. Dad was a prospector slash engineer, who made a fortune finding spots and selling them to companies. He was a freelancer, and a very sought-after one. He could make ten K's for just one deposit. One year, he found five! <br>" +
              '<br> All that money made our lives pretty good up there. ',
          );
          if (t.back1 <= 2) {
            text(
              "At least on the surface. Behind the walls of our big house, father could be a real asshole. But that's another story.",
            );
          } else {
            text(
              'We had more than enough to pay for luxuries such as coffee, spices and toys. I have many nice memories from that place.',
            );
          }
          text(' ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 14) {
      html('  <strong>You:</strong> ');
      el('em', {}, () => {
        text('Okay, ');
        show(t.girlname, '_girlname');
        text(
          ". You're a tough case. I get it. A warrior's daughter. Tell me a little bit more about your life. Specifically about growing up with your parents.",
        );
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            'Ah (laughter). There wasn’t very much "growing up" time for me, I\'m afraid. Dad started teaching me how to defend myself when I was six or seven. I could swing a sword by the age of ten and hit a narlet with a crossbow 200 feet away when I was twelve. <br>' +
              '<br>' +
              ' Father was a sellsword, doing odd jobs here and there, mostly for Great Houses or rich merchants. They respected him and he made a substantial amount of money on guarding caravans and fighting thugs.  <br>' +
              '<br> All that respect didn’t help in the end, though. He died. While on duty. ',
          );
          if (t.back1 <= 2) {
            text('Good riddance.');
          }
          text('  ');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text('A tough case? ');
          if (t.willpower >= 30) {
            text('Yeah. You got that right.');
          } else {
            text('I wouldn’t call myself that, Sir.');
          }
          html(
            '<br><br>' +
              "Anyway, I'll give you the short story. I, ehm, grew up, if you wanna call it that, in a small sod house down in Marston Swamps. My father was a raider-warrior hybrid. Now we're talking a tough case! ",
          );
          if (s.days >= 500 && s.ranged >= 70) {
            text(
              'Some lowlife slave-trainer guy living in Redhaven came with his crew one day and killed him and his friends while they were camping at an abandoned place in Stokke Hills.',
            );
          } else {
            text(
              'Some freebooter gang came one day and killed him and his friends. They were camping at a place in Stokke Hills, without causing anyone any trouble.',
            );
          }
          html(
            " Right after that, things started spiraling outta control and now I'm here.  <br><br>" +
              ' Before that, life was all about training, tending to our small garden and making sure the door was securely locked before bedtime. My childhood schedule.  ',
          );
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          html(
            "Growing up? Ehm okay. I had a pretty… odd \"growing up time\" compared to emkids and other city folks. My dad was indeed a warrior. A soldier, to be more precise. He hated being called a warrior or raider. Served with the Skyguard for ten years before goin' solo together with my mother. Pretty common these days. It's hard formin' a family while living in barracks and screwing barrack slaves all day.  <br>" +
              '<br>' +
              " He gut us a small cottage by the red river banks. Not far from the Walker farm in Imogen's. About five years or so, things started to get too wild out there. Raiders, highwaymen. So, we moved. Shortly after that, dad's past caught up with him and he… perished. End of story.  ",
          );
        }
        text(' ');
        if (t.back5 >= 7) {
          html(
            "My parents? That's not an interesting story. What should I tell you? That my dad was out most of the time, guarding caravans and fighting raiders? My mom had household work up to her neck – with two older sons trying their best to take their father's cape, and I, her young daughter, young and relatively unspoiled. She had a constant worry that someone would come one day and abduct me. <br>" +
              '<br>' +
              ' Compared to my older brothers, I was pretty good at helping out at home. Dad brought home some gold every now and then, making enough to get us by. ',
          );
          if (t.back1 <= 2) {
            text(
              "That gold came with a price, though. That fucking bastard. He… He… did things… But that's another story.",
            );
          }
          text(' ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 15) {
      html(
        '  <strong>You:</strong> <em>' +
          "A warrior's daughter, right? Tell me more about your past. Who were your parents?</em><br><br>",
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          text("That's right. Born and raised like a tough bitch. Haha. Just kidding. ");
          if (t.willpower <= 5) {
            text('I am your humble servant, Sir.');
          }
          html(
            '<br><br>' +
              'Anyway, life was pretty… wild. Sometimes, we were out for months, either by cart or by foot. Always living close to zones of conflict. Like scrappers moving from junkyard to junkyard. Dad fought in conflicts eventually leaving up to The Border Wars. I don’t know for which side. He… Ehm, probably took the side that could pay most gold. <br>' +
              '<br>' +
              ' I dunno why he had a family, to be honest. We were more of a nuisance to him. I mean, we had to be… We demanded protection, upkeep and invested time. Time he could spend on fighting and drinking with his soldier buddies instead. Man… Life is a mystery.  ',
          );
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          html(
            'My parents. Ooh… That\'s a long and complicated story. Both called themselves soldiers. They weren’t of the most "sought-after" kind, if you know what I mean. They had crow armors, pipe guns and rusty combat daggers. They were "boots on the ground" but nothing you\'d see next to a great chancellor or a baron. <br>' +
              '<br>' +
              ' Dad had a number of wars below his belt. He fought against Molly Paine when he was young and acted as a sell-sword in numerous battles.  <br>' +
              '<br>' +
              ' Mom grew up as the daughter of a famous raider. She even went to the slave market after her dad died but father, her husband, saved her from a "terrible" fate. So, she became his aid and sidekick up until both of them met their fate… End of story. ',
          );
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          html(
            "A warrior's daughter. That sounds like a novel. It wasn’t great. It wasn’t epic. Don’t believe for a second that living a warrior's life is even close to anything glamorous.  <br>" +
              '<br>' +
              " My first memories are from my mother's back, as our family walked through the jungles, searching for treasures, conflicts and enemies ",
          );
        }
        text(' ');
        if (t.back5 >= 7) {
          html(
            'My parents? Don’t you know that already? Anyway, sure, I can summarize it for you. <br><br>' +
              ' Dad was a fighter. A mercenary. Or a "carabineer" as he so proudly called himself. He knew how to ride a horse, fight with spears and swords, and how to fire a rifle while going 20 miles per hour down a steep slope.  <br>' +
              '<br>' +
              " We were assigned as a soldier's family in New Tokyo when I was a kid. Paid pretty well. 60 or 70 bucks a' day. That's better than Assembly Plant work, especially as 90% of all days were just about watching gates, walls or standing in front of a fancy palace somewhere.  <br>" +
              '<br>' +
              " Mom mostly cared about the household. She was no fighter. Born half a tokian, though, or raikan as you call it down here. Her father was a merchant who fell in love with a Scandi girl many years ago. Pretty common constellation, I've heard. Tokyo merchants marrying younger Scandinavians.   ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 16) {
      text('  ');
      if (t.back6 === 1) {
        t.gname = 'Verona';
      }
      text(' ');
      if (t.back6 === 2) {
        t.gname = 'Fallis';
      }
      text(' ');
      if (t.back6 === 3) {
        t.gname = 'Tornedalen';
      }
      text(' ');
      if (t.back6 === 4) {
        t.gname = 'Acorn';
      }
      text(' ');
      if (t.back6 === 5) {
        t.gname = 'Belle';
      }
      text(' ');
      if (t.back6 === 6) {
        t.gname = 'Samotha';
      }
      text(' ');
      if (t.back6 === 7) {
        t.gname = 'Soma';
      }
      text(' ');
      if (t.back6 >= 8) {
        t.gname = 'Cubensis';
      }
      html(
        ' <strong>You:</strong> <em>' +
          "So… I bet you come from a long line of warlords? A girl from The Dark Ages. Tell me more about your background and your parents. Please! I'll owe you one.</em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            "You make it sound like it was something glorious? Yeah, my parents belonged to the roaming warrior tribes that never really settled after the second republic formed a generation ago. It's a completely different world out there you know, a post-apocalyptic wasteland where a lonely wanderer is up for grabs. You have to belong to a tribe or dress yourself in combat armor and a coilgun if you wanna survive. <br>" +
              '<br> My family belonged to the ',
          );
          show(t.gname, '_gname');
          html(
            " tribe, up north. Or north-west. Depends on how you see it. They did everything you'd expect – facial painting before heading into combat, sharpening melee weapons around the campfires at night and shouting out their local war cries when an enemy was close. <br>" +
              '<br>' +
              " It's like in one of those… stories… what do you call them? With moving pictures. Ah. Movies! Yeah. It was like living in an old movie. ",
          );
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          html(
            'Well, there\'s not much to tell, really, other than that life was hard and growing up as a young girl in a male-dominant tribe took… well, it demanded a strong mind. I was pre-married off to a much-older warlord when I was 10. I had to walk around knowing that an old, scar-covered asshole would start ramming me when I turned 18. That alone was tougher than getting beat up by older girls and boys when we were "playing" war games. <br>' +
              '<br> Jealous?  ',
          );
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text('Oh. Where to start. I belonged to a the ');
          show(t.gname, '_gname');
          html(
            ' tribe – once a powerful entity roaming the lands between Prometheus and Ikaanos, before we had a stroke of bad luck that decimated our ranks by two thirds. <br>' +
              '<br>' +
              " The last couple of years, we spent mostly around the outskirts of Celior, where the trees offered protection. We killed two charucks and made their old cave our home. It was actually nice. At least for a couple of years. There were many other girls in my age that faced the same destiny eventually. Now I'm here. A lucky, little bitch. Right? ",
          );
        }
        text(' ');
        if (t.back5 >= 7) {
          text(
            'Eh, I don’t want you to owe me anything. I don’t have much to say other than that I grew up in a… well, a pretty traditional tribe. We were called ',
          );
          show(t.gname, '_gname');
          html(
            ', and we took the fighting to a completely new, philosophical level. Our grand masters saw meditation as almost more important than actually training with the sword and crossbow.  <br>' +
              '<br>' +
              ' I don’t know if that was a good way of doing things but some of those masters were obscenely good at fighting. They trained us younglings – didn’t matter if we were girls or boys, all people in the tribe should know how to fight. Everything was very equal. We had our patriarchs but females were never considered to be a lower form of being, as they are in Ikaanos. <br>' +
              '<br> And my parents? Every soul in ',
          );
          show(t.gname, '_gname');
          text(
            " was my parent. The vessel that brought me into this world wasn’t the only one raising me. Far from it. But that's another story. ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 17) {
      text(' ');
      if (t.back6 === 1) {
        t.gname = 'Gruba fighters';
      }
      text(' ');
      if (t.back6 === 2) {
        t.gname = "Hell's soldiers";
      }
      text(' ');
      if (t.back6 === 3) {
        t.gname = 'The Vagabonds';
      }
      text(' ');
      if (t.back6 === 4) {
        t.gname = 'The Pussy Eaters';
      }
      text(' ');
      if (t.back6 === 5) {
        t.gname = 'The Yellow Kings';
      }
      text(' ');
      if (t.back6 === 6) {
        t.gname = 'The Latin Kings';
      }
      text(' ');
      if (t.back6 === 7) {
        t.gname = 'The Prometheus Demons';
      }
      text(' ');
      if (t.back6 >= 8) {
        t.gname = 'Soldiers of Kaana';
      }
      html("  <strong>You:</strong> <em>So, girl, where do you come from? What's your story?</em><br><br>");
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            'Hah, you think it\'s a "story"? … My folks were raiders. Before Westside went to hell, they scratched by. Mom was a sharpshooter, had her own crew once.  <br>' +
              '<br>' +
              " Dad? Well, he was better at salvaging tech and making it work again. Growing up, we moved a lot, hit places for goods and tech, then vanished before the Skyguard could catch up. Home was wherever we set camp, sometimes within the shattered walls of some old forgotten place. I don’t think there's anything else to add I'm afraid.",
          );
        }
        text(' ');
        if (t.back5 === 3) {
          text(
            "My story? Well, it begins far from the City's comforts. I was born and raised in the Red River Basin. While city folk like you huddled behind walls, we fended off what lurked in those marshes. Camped near Stokke Hills when the swamps turned too treacherous. Ikaanos City? Only a distant glow on our horizon.",
          );
        }
        text(' ');
        if (t.back5 === 4) {
          text(
            'My story? Well, I hail from the shadows of Ikaanos City. Raised amid the dust storms and skirmishes near Westside. While you all traded in your precious marketplaces, we raided the trade routes to Lake City and New Tokyo. The Red River was our favorite hunting ground. Hehe. I think did my first raid when I was about 12 or so. Dad was really proud of me.',
          );
        }
        text(' ');
        if (t.back5 === 5) {
          text(
            "Well, my story is not very interesting. Unless you're into squalor and death. Maybe you're that kinda guy! I hail from Watery Eyes - in the outskirts of Westside. It's where you'd find the dregs of Ikaanos, and the brave souls that refused to bow to it. By day, it was all about surviving; by night, it became our launchpad for raids on the city's underbelly. That’s me. A nice, Ikaanian girl, right?",
          );
        }
        text(' ');
        if (t.back5 === 6) {
          html(
            "(Laughter) Story's simple. My mom and dad were highwaymen. All their lives. Well. Dad was. Mom was a whore who followed him. I guess they learned how to love each other eventually, since I remember how they were still together when I was ten or eleven… <br>" +
              '<br>' +
              ' Family constellations doesn’t really matter from where I come. I had several moms and dads. <br>' +
              '<br> Nothing more to say, I guess. ',
          );
        }
        text(' ');
        if (t.back5 === 7) {
          html(
            "My story? Sex, drugs, wild tribal parties and death. Yeah. That's my story. You know me and my background. Living as a raider girl could be done in two ways. You either found a protector and became everyone's equal, or you'd put that pussy of yours to work and satisfied anyone who asked for it. They'd treat you more kindly if they knew that there wouldn’t be any trouble opening your mouth or spreading your legs when they made their intentions clear. <br>" +
              "<br> I won't tell you which side I belonged to.  ",
          );
        }
        text(' ');
        if (t.back5 >= 8) {
          text('My story? Well… I grew up in a raider gang calling themselves ');
          show(t.gname, '_gname');
          html(
            '. We were about 20-40 people livin\' in huts deep inside Celior, doing small excursions to the slums of Westside and the areas around the northern walls. We called that place "the gold belt" because of the riches one could find in abandoned buildings or in deserted villages. Durasteel, circuit boards… even energy cells!  <br>' +
              '<br>' +
              " Unfortunately, around ten other tribes lived in more or less the same way as we did – hidin' in Celior until the times were right. The gold belt eventually became a scrap belt and things started to get ugly with our neighboring tribes.  <br>" +
              "<br> Now, I'm here. Lucky to be alive. Yeah. That's my story. ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 18) {
      text('  ');
      if (t.back6 === 1) {
        t.gname = "Hooligan's crew";
      }
      text(' ');
      if (t.back6 === 2) {
        t.gname = 'The Big Dicks';
      }
      text(' ');
      if (t.back6 === 3) {
        t.gname = 'Holler me Sideways';
      }
      text(' ');
      if (t.back6 === 4) {
        t.gname = 'The Death Eaters';
      }
      text(' ');
      if (t.back6 === 5) {
        t.gname = "Volky's Crew";
      }
      text(' ');
      if (t.back6 === 6) {
        t.gname = 'The Latin Kings';
      }
      text(' ');
      if (t.back6 === 7) {
        t.gname = 'The Rimmers';
      }
      text(' ');
      if (t.back6 >= 8) {
        t.gname = 'The Samantha Crew';
      }
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('Soo… ');
        show(t.girlname, '_girlname');
        text(
          '. Your resume is not very… Ikaanian. Born as a bandit. Please, tell me more about that. Your background and anything else that might be interesting.',
        );
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            "Interesting? Okay. I dunno if I'm that interesting to be honest … Living as a child to bandit parents isn’t very different from being… just an ordinary Ikaanian lower-class girl, you know. <br>" +
              '<br>' +
              ' While other parents collected scrap, toiled at factories or sold their bodies, my parents robbed merchants, broke into stores and taught us kids how to pickpocket people in The Docks. (Laughter) Proud mansion owners walking around with their slaves trying to impress other people. Easy targets. <br>' +
              '<br>' +
              " Of course, livin' on the wrong side of the law means your days are numbered. That eventually happened to our father. Long story short, everything fell and now I'm here.  ",
          );
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text('Born as a bandit? ');
          if (s.willpower >= 15) {
            text("Are you for real? Come on, man. You're funny. ");
          } else {
            text("I know, good Sir, that everyone thinks like that but it's more complicated. Okay?");
          }
          html(
            " The thing is, I was a pretty normal lower-class girl and my parents did what all the other lower-class folks did – working' at the loading plant, collecting scrap and gathering clams and other food from the Red River bays. <br>" +
              '<br>' +
              ' Then, sometimes, during or after the monsoons, when everything is just shit, we had to go into other businesses that some people would find morally wrong. Breaking into stores, robbing caravans… And eventually that just became more and more frequent. But we had to, okay? ',
          );
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          html(
            " You make it sound so definite. But okay, I'll give you the short, honest version of my upbringing. <br>" +
              '<br>' +
              ' Parents were logger-factory worker-fishermen hybrids. The "sacred" three as the moon priests called them when holding sermons. A way to keep us poor people away from stealing, I guess. And that didn’t really end well for us (chuckles). <br>' +
              '<br>' +
              " I remember a shift when I was around 10 or so. My parents stopped doing those useless, mind-numbing, body-destroying activities that were meant for Ikaanos' poor people. They had enough and turned to robbing caravans, breaking into stores and dealing with smuggling. <br>" +
              '<br>' +
              ' We had a fine couple of years. Mother wore golden jewlery, dad bought himself one of those nice emkid caps with sunglasses and we dined at fine restaurants. Then, one day, we had to flee and… well, a long story later I ender up here. So… Not more to tell, really. ',
          );
        }
        text(' ');
        if (t.back5 >= 7) {
          html(
            "Bandits? Well, yeah, I guess you could say I'm a bandit. <br><br>" +
              'My parents belonged to this "honorable" tradition-rich gang calling themselves ',
          );
          show(t.gname, '_gname');
          html(
            '. I grew up with them, as we spent the monsoon months out in the wilds, scavving westside during droughts and doing odd-jobs for other warlords or rich merchants who wanted to rid themselves from competitions. <br>' +
              '<br>' +
              ' But what I remember most is the fun nights we spent around the campfires, the stories told by our elders and the music played by our bard. We had a magic thing going on in our tribe and… And I miss that, terribly. I dunno what happen to be honest. I just want to go back to that state. Carefree, dark, warm and embracing. ',
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 19 || t.parback === 20 || t.parback === 21) {
      text('  ');
      if (t.back6 === 1) {
        t.gname = 'The Bean Bag';
      }
      text(' ');
      if (t.back6 === 2) {
        t.gname = 'Two Beads in a Bag';
      }
      text(' ');
      if (t.back6 === 3) {
        t.gname = 'Rumpit General Store';
      }
      text(' ');
      if (t.back6 === 4) {
        t.gname = 'Case Not Closed';
      }
      text(' ');
      if (t.back6 === 5) {
        t.gname = 'The Yellow Store';
      }
      text(' ');
      if (t.back6 === 6) {
        t.gname = 'A Store for Friends';
      }
      text(' ');
      if (t.back6 === 7) {
        t.gname = 'Much-A-Thing';
      }
      text(' ');
      if (t.back6 >= 8) {
        t.gname = 'The Braid Emporium';
      }
      html(
        ' <strong>You:</strong> <em>' +
          "A merchant's daughter, right? Please. Tell me more. About growing up and everything.</em><br><br>",
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html("Oh. Well. Okay. I'll do my best, Sir. <br><br> My family used to run this establishment called ");
          show(t.gname, '_gname');
          html(
            ", if you've heard about it. Odd name, I know, but it was rather successful back in the days.  <br>" +
              '<br>' +
              ' I took my first steps down in the basement, in the nursery, and I remember how I ventured upstairs, alone, when I was two years old or something. That place was so magical. My elders taught me how to handle customers, smile in a polite way and keeping the store nice and tidy. It was fun times. Talking to the locals, doing something on your own, not having to work the factories or other miserable jobs. <br>' +
              '<br> Yeah. My upbringing was mostly positive. ',
          );
          if (t.back1 <= 2) {
            text('If we don’t include my asshole of a dad.');
          }
          text(' ');
        }
        text(' ');
        if (t.back5 === 2 || t.back5 === 4) {
          text('Oh, I, ehm, grew up with my parents and my cousins at this place called ');
          show(t.gname, '_gname');
          html(
            ', our little "establishment". You\'re entitled to an opination about that odd name but it was an old store that goes back to the dark ages. The name itself drew customers from all over Ikaanos, as we had some specialties that you couldn’t find elsewhere. <br>' +
              '<br> We worked long shifts but it was also a very free life. I remember I was happy. ',
          );
          if (t.back1 <= 2) {
            text('As long as my father wasn’t there. But that’s another story.');
          }
          text(' ');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          html(
            "How it was growing up as a merchant's daughter? Well, I'll try my best. <br><br>" +
              ' My parents had this establishment, ',
          );
          show(t.gname, '_gname');
          html(
            ', in central Ikaanos. That place was my everything. I grew up there, took my first steps out in the yard and kissed my first boyfriend underneath the hikoria bushes right next to the well (smile).  <br>' +
              '<br>' +
              ' Sweet memories. Darkened by bad choices I made later in life. Those memories serve as a constant reminder of how quickly a bad decision can destroy everything. ',
          );
        }
        text(' ');
        if (t.back5 >= 7) {
          html(
            "Oh, what do you want to know about that? Okay, I'll try and not sound too boring, Sir. <br><br>" +
              'My family owned this old establishment called ',
          );
          show(t.gname, '_gname');
          html(
            ". Name's a bit odd, I know, but we sold some rather unique items that were in demand with the upper-classes and offered an unmatched quality that…. Oh, sorry, it's my old saleswoman reflexes kicking in (smile). <br>" +
              '<br>' +
              " My parents were a diligent pair who tried their best to be successful and become a prominent name in their community. Respect and decency were everything to them. I believe I've inherited that part and I do my best to relay those qualities in everything I do. ",
          );
          if (t.back1 <= 2) {
            html(
              '<br><br>' +
                "Then, there were some other things about my father that I'd rather forget. But that's not for today.",
            );
          }
          html("<br><br> Okay, that's me. ");
          show(t.girlname, '_girlname');
          text(
            ". Hope you've been entertained. Just joking. I'm a simple girl with very little stories to tell from my past. ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 22) {
      html(
        '  <strong>You:</strong> <em>' +
          'A Lake City girl! Wow. How nice. You\'re a pretty rare occurrence down here Please, tell me more! How was it growing up in "the cobblestone city"?</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            "(Laughter) Oh, cobblestone city. Is that what they call us? Well, I have stories to tell, that's for sure. Lake City is a fantastic place, with towering buildings, interesting people and lots of intrigues that'll keep your mind occupied. <br>" +
              '<br>' +
              ' It\'s very different from Ikaanos. We don’t have sky-scrapers or large industrial complexes. It\'s more "historical" up there, if you know what I mean. Almost all of the old-world buildings crumbled during the dark ages, when most of my people moved down to Procoms and started a new life here. Some families remained, however, and with the influx of tribalists who moved in, LC grew and became the magnificent jewel it is today. <br>' +
              '<br>' +
              " My descendants, my great-great-great grandfather, was one of those brave men who didn’t give up on LC. We still have some of his books and they're a pretty fascinating read.  ",
          );
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          html(
            "The LC? Well, it's a special place and I still say so despite it being my home city. Ikaanos feels… old, dilapidated, carrying a huge weight on its shoulders. Lake City is far from the decaying remnants of the old world down here. It's a fascinating place with dwindling alleys, catacombs and towering structures.  <br>" +
              '<br>' +
              ' The only thing LC has in common with Ikaanos is the widespread slavery. We have slaves just like you – far from the freeborn attitudes in New Eden, with prostitutes, gritter slaves and floor crawlers serving the families who can afford to dabble in human flesh.  ',
          );
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          html(
            "(Laughter) That's a cute name. Well, what can I tell you? <br><br>" +
              " I grew up in the Newgrange district, close to the harbor. It's indeed a cobblestoned little place with quaint general stores and dwindling alleyways. It's almost like something out of a medieval history book, except the electric lanterns and an occasional rifle-wielding militiaman walking past your place. <br>" +
              '<br>' +
              " But there's also a \"hidden\" darkness in Newgrange. No. \"Darkness\" is probably a bad word for it. It's more like a festering disease, brought on by a Moon-worshipping priest who's formed a cult in one of the old churches. He's a rather famous person in LC, with connections all the way up to the court, which let him do his thing in exchange for bleak-minded servants willing to do anything for the kingdom. I don’t know how he does it but his followers are not… human. I've seen them. He's turning them into something… else.  <br>" +
              '<br>' +
              " He's one of the reasons things went sour with us. He drove many of the local Newgrange merchants away when they opposed his growing influence in the neighborhood.  <br>" +
              "<br> Okay, that's all for now. ",
          );
        }
        text(' ');
        if (t.back5 >= 7) {
          html(
            'Oh, I remember that place with such sweetness. Just thinking about Lake City creates a warm, juicy taste in my mouth. Like biting down in a ripe mango or something. <br>' +
              '<br>' +
              ' I come from a place called "The Dowager\'s", or Dowager City. It\'s a small city-within-a-city, governed by Lady Carnell, whose late husband was the King of Prometheus before it formally turned into a republic. <br>' +
              '<br>' +
              " It's Lady Carnell's bastard son who's the real ruler of Dowager City. He's a creep. A real bastard. In a technical sense too, as he's set to not inherit his late father's title as king of Lake City. They, or mayor Brynn, outmaneuvered the old royalty when the king died a long time ago. And it's for the better. The old king, Harald, was a good ruler, or so I've heard. The Carnells he left would've turned LC into a depraved, slave-orgy stronghold that would've abused its population instead of making it prosper. <br>" +
              "<br> We're much better off now, with a real republic senate governing us. Chosen by the people. ",
          );
          if (s.likesadist <= 19) {
            text(
              "Too bad the Carnell's pro-slavery laws are still in effect. Will take generations to wash ourselves clean from them.",
            );
          }
          text(' ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 23) {
      html(
        '  <strong>You:</strong> <em>' +
          "Oh… So, you're from New Tokyo, right? I wanna know all the details about that place!</em><br><br>",
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            "Ah. Sure. I can enlighten you. I dunno if it's <em>that</em>" +
              ' interesting, though. New Tokyo is actually called Hakusan. Or, The Great Hakusan Empire. Funny they call it that when Ikaanos is ten times bigger. It\'s a very small empire. Not that "great" (laughter). But the Kojima family is very proud, still holding their traditions from Earth in high regard. <br>' +
              '<br>' +
              ' My parents were crafters in New Tokyo, providing export goods for the many merchant ships that travel up and down Red River. <br>' +
              '<br>' +
              ' It\'s a special place to grow up in. The wooden houses, the beautiful gardens, the "summer snow" that comes in May, when the cherry trees bloom. I really miss that place. You should visit it someday! There\'s no place like it on Raana.  ',
          );
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          html(
            'Yeah, I used to live there, with my parents. Dad was a carpenter and a shoemaker. Those rough-layered cobblestones in Hakusan-Ishata were like sandpaper so they had lots of work. <br>' +
              '<br>' +
              " Anyway, what do you wanna know about that place? The heart of The Hakusan Empire. We thrived. It's much better than down here, if you're of the middle-class. Sure, we don’t have movie theatres or grand academies. Or spaceships for that matter. But it's a nice place. I miss it. Dearly.   ",
          );
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          html(
            "Oh, well, I'm… I'm not actually from New Tokyo, from the metro area. I come from a suburb called Ibaraki. It's not a very big place but a lot of craftsmen live there with their families. It's an old rice producing valley that've been converted into a city district. <br>" +
              '<br>' +
              " Ibaraki lies only an hour's walk from New Tokyo, though, so I took a lot of trips into town. Both with my parents and with friends. And what can I say… New Tokyo is a great city. It's cleaner than Ikaanos and more secure. It lacks Ikaanos' towering buildings and its massive size but I'd prefer living in New Tokyo any day! ",
          );
        }
        text(' ');
        if (t.back5 >= 7) {
          html(
            "Aye. Sure… I'll do my best. People say a lot of nice things about New Tokyo. I know it's clean and everything, beautiful, with lush gardens and parks, but there's a hidden darkness in the empty alleys and deep catacombs underneath the city. <br>" +
              '<br>' +
              ' First off, the Hakusan royalty is very much into slavery, especially white women, whom they love to take as concubines or train into sexualized gladiators that they pitch against each other. Slaves are as excepted as they are here in Ikaanos. <br>' +
              '<br>' +
              ' Second, the Hakusan clans rule every part of the empire except the military. They pay tribute to the emperor, who allows them more or less free hands with everything. It\'s not "official" but everyone knows about it. If you somehow anger the wrong clan, you\'ll disappear and either end up as fish meat or a cock-sleeve to an old, smelly warlord.    ',
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 24 || t.parback === 25) {
      text(' ');
      if (t.back6 <= 1) {
        t.gname = 'Tumstock';
      }
      text(' ');
      if (t.back6 === 2) {
        t.gname = 'Fjardingen';
      }
      text(' ');
      if (t.back6 === 3) {
        t.gname = 'Folsom';
      }
      text(' ');
      if (t.back6 === 4) {
        t.gname = 'Peebles';
      }
      text(' ');
      if (t.back6 === 5) {
        t.gname = 'Russel';
      }
      text(' ');
      if (t.back6 === 6) {
        t.gname = 'Brentwood';
      }
      text(' ');
      if (t.back6 === 7) {
        t.gname = 'Beech Fork';
      }
      text(' ');
      if (t.back6 >= 8) {
        t.gname = 'Louisa';
      }
      html('  <strong>You:</strong> ');
      el('em', {}, () => {
        text('Okay, ');
        if (t.age <= 20 && s.masterage >= 37) {
          text('little lady');
        } else {
          text('girl');
        }
        text(
          ', tell me something about how you grew up. I understand you come from a rather well-off farmstead or mansion outside the city. Am I right?',
        );
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 3) {
          html(
            "Ehm… Well… Yes. That's right. And I'm proud over my past, despite everything that's happened. You wanna know? All the details? <br>" +
              '<br>' +
              " Okay. I was born in Tymore Hospital. It's in the center of Feeder's Canyon; a lovely place between Lake City and Ikaanos with rolling hills and oaken glades. My parents owned this large farmstead with several smaller cottages that we rented out to simple peasants… I mean, less fortunate farmers. One time, my father's wealth amounted to almost one hundred thousand dollars. Try to beat that! ",
          );
          if (t.back1 <= 3) {
            text(
              'But… He had other forms of wealth too – like exploiting the young mothers and daughters of those who… rented his cottages. He was a glorified asshole anyway so I might as well get it out in the open.',
            );
          } else {
            text("That doesn’t include his lands – we're talking purely gold and silver here.");
          }
          text(' ');
        }
        text(' ');
        if (t.back5 === 4) {
          html(
            "Yes. That’s right. I dunno what happened but I had everything staked out for me. I belong to the Lakka Maar farmers, if you've heard about us? Second generation. My grandfather was one of those heroic peasants in Marston Swamps who defied the raiders during the end of the dark ages. He was later granted lands in South Pond, by the governor of Redhaven. That's where I grew up, in a small mansion erected by the proud builders of the new republic.  <br>" +
              '<br>' +
              " I don’t feel I have the right to call myself a Lakka Hero. I've done so many wrong choices in life. But that's another story. ",
          );
        }
        text(' ');
        if (t.back5 === 5) {
          html(
            'Well-off… If you compare to a sod house-dweller in Marston Swamps, perhaps. We had two dozen chickens, a horse and 15 cows, plus some farmland to use as pastures. <br>' +
              '<br>' +
              ' It was a good life, though, with a nice house and lots of stuff to keep us kids occupied. I come from a big family so I always had a sister or brother I could play with. <br>' +
              '<br> Ikaanos became alluring when I became a teenager and I made a lot of unsanctioned trips there. ',
          );
          if (t.back1 <= 2) {
            text(
              "Dear father, my tormentor, made sure to punish me if he found out I'd been away, so it was mostly during the nighttime – when Ikaanos shines in its fullest glory.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.back5 === 6) {
          text(' ');
          if (t.back1 <= 2) {
            text(
              'Yeah, we were pretty well-off. At least dad, who ruled like a dictator. He had me and my sisters wrapped around his fingers, in many despicable ways…',
            );
          } else {
            text('I guess one could call us that. Depends on who you compare to, of course.');
          }
          html('<br><br> We had a big house in this little township called ');
          show(t.gname, '_gname');
          html(
            '. One could say that my father was one of the "town oldsmen", who decided stuff together with the mayor. That title came with a great deal of honor but also a lot of responsibility and sacrifice. <br>' +
              '<br>' +
              ' I had my head in other avenues back then. Waiting for the candy wagon, dreaming about Ikaanos… Fantasizing about the unknowns beyond our republic. I never realized that I actually had a pretty good life back then. ',
          );
          if (t.back1 <= 2) {
            text('If we cut dad out from the picture, of course.');
          }
          text(' ');
        }
        text(' ');
        if (t.back5 === 7) {
          html(
            "You are right (laughter). Especially the well-off part. Maybe you don’t believe me but my parents lived in this huge mansion. We had eight bedrooms and three bathrooms. It was an old pre-severance place that my great grandfather bought almost a hundred years ago. He was a wealthy livestock owner. I've heard stories he had over 2,000 animals. <br>" +
              '<br>' +
              " Anyway, I felt like a princess growing up there. Big parties during Christmas Eve, spying on my parents' late-night dinners from the big foyer stairwell when we should be in bed… Oh, such sweet memories. ",
          );
          if (t.back1 <= 2) {
            text("Even if there was a darkness in our family. That's another story, however.");
          }
          html(
            '<br><br>' +
              ' I remember how that big house went deeper and deeper into disrepair as I grew older. The rain started coming in through the roof and the walls had cracks everywhere. My parents couldn’t afford the necessary repairs because we lived on "old gold", as they said. The gold was in the house and not in our pockets. <br>' +
              '<br> Fast-forward to today. Here I am. Living in another old mansion. ',
          );
        }
        text(' ');
        if (t.back5 >= 8) {
          html(
            'Yeah… We had our struggles but one could call us relatively well-off. Sure. <br><br>' +
              ' I come from a town called ',
          );
          show(t.gname, '_gname');
          text(
            '. We had a house there, pretty big, with a barn and a couple of acres of land that we could use. Just like many farmers in that area, dad did a little of everything – tobacco, hops, spice and ',
          );
          if (t.back1 <= 3) {
            text('even… denaar plants. I guess that is what made him so fucked up in the end… Another story.');
          } else {
            text('the usual – oats, wheat and flax.');
          }
          html('<br><br> Growing up in ');
          show(t.gname, '_gname');
          text(" as a kid was pretty special. It's a nice town  ");
          if (t.back6 <= 1) {
            html(
              ' with an old cinema that still worked. The caretaker only had four movies, and one of them was of a very <strong>' +
                'adult</strong> nature, but it was great fun watching those flixs.',
            );
          }
          text(' ');
          if (t.back6 === 2) {
            text('with a general store that had been run by the same family since before the severance.');
          }
          text(' ');
          if (t.back6 === 3) {
            text(
              'with a very special candy workshop that created this smell of sugary caramels. It made it pretty hard to stay focused as a kid sometimes (laughter).',
            );
          }
          text(' ');
          if (t.back6 === 4) {
            text(
              "known for a very large statue of a former… ehm, pre-severance settler or something. It w… It is the town's most sacred item.",
            );
          }
          text(' ');
          if (t.back6 === 5) {
            text("with a very large park in the center. Too large for the town's size if you ask me.");
          }
          text(' ');
          if (t.back6 === 6) {
            text(
              'known for a large factory that produces the famous Eden Gown. A very popular dress in Ikaanos made of a special silk material.',
            );
          }
          text(' ');
          if (t.back6 === 7) {
            text(
              "even if there were some troublesome rumors going around about this rapist club that made everyone afraid. I guess it's all blown over now. A long time ago.",
            );
          }
          text(' ');
          if (t.back6 >= 8) {
            text(
              "that was founded by a local timberlord, Mr. Charles Robart. He's dead now but the guy left some cool statues and houses that still stands today.",
            );
          }
          html(
            '<br><br>' +
              " I don’t know if there's anything else worth mentioning. My past is not that interesting I'm afraid. ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 26) {
      text('  ');
      if (t.back6 <= 1) {
        t.gname = 'gems and odd minerals';
      }
      text(' ');
      if (t.back6 === 2) {
        t.gname = 'luxury pelts';
      }
      text(' ');
      if (t.back6 === 3) {
        t.gname = 'imports and exports';
      }
      text(' ');
      if (t.back6 === 4) {
        t.gname = 'pornography';
      }
      text(' ');
      if (t.back6 === 5) {
        t.gname = 'bondage gear';
      }
      text(' ');
      if (t.back6 === 6) {
        t.gname = 'fine crafts';
      }
      text(' ');
      if (t.back6 === 7) {
        t.gname = 'painted art';
      }
      text(' ');
      if (t.back6 >= 8) {
        t.gname = 'pre-Severance artifacts';
      }
      html(
        ' <strong>You:</strong> <em>' +
          'Tell me a little bit more about your merchant parents. I wanna know all the details about growing up in this prosperous household I know you came from!</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          if (t.back1 <= 2) {
            text(
              "Prosperous on the outside, perhaps. On the inside, it was run by a perverted figurehead who abused his daughters. But that's another story.",
            );
          } else {
            text(
              "Hmm… It's true I come from a well-off family but… This prosperity also became its downfall. Everything is so brittle while balancing on the top.",
            );
          }
          html('<br><br> My parents dealt with ');
          show(t.gname, '_gname');
          html(
            ', and they were among the best in that branch. I grew up as a rather neglected child, compared to normal kids, because they were always away doing their thing, delivering "assets" to people even higher up on the social ladder. <br>' +
              '<br>' +
              " We had a big house, servants, a carriage and enough food to feed an entire neighborhood without making a dent in our household's economy. ",
          );
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          html(
            "(Laughter) What do you wanna know? It's all gone now, okay? Well… I guess I'm obliged to tell you my story. <br>" +
              '<br> My parents were in the ',
          );
          show(t.gname, '_gname');
          text(
            " business. It's more lucrative than what the common man thinks. Especially if someone is intelligent enough to handle a ",
          );
          show(t.gname, '_gname');
          html(
            ' empire like my father was. Or is…  <br><br>' +
              ' Anyway, it came with benefits, of course. Growing up in a big house. Lots of friends who wanted a piece of the good life. Lots of toys. <br>' +
              '<br> Too bad things went the way they did. ',
          );
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          html(
            "I really don’t want to get into any details about that. It's not very interesting in either case. <br>" +
              '<br>' +
              ' What exactly do you want to know about my "wasted" life? It feels like you\'re torturing me. I don’t want to get reminded of my past, okay? <br>' +
              '<br> Parents were in the ',
          );
          show(t.gname, '_gname');
          text(' business. Lots of money. Fill in the rest.   ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text('Oh, okay. Prosperous is the right word for it. I lived like a princess in a fairytale. ');
          if (t.back1 <= 2) {
            text(
              "Even if we had a fox in the henhouse that caused… problems. The King Fox even. But that's another story.",
            );
          } else {
            text(
              'Mom and dad were pretty busy but I always had someone to confide in. Servants, friends or my older sister.',
            );
          }
          html(
            '<br><br>' +
              ' The best years were just before everything went to hell. I was a rather bright teenager and knew how to navigate the upper classes pretty well. I absolutely loved it. But then, things changed and reality came crashing down over my head. <br>' +
              "<br> It sounds like a cliché but the best lesson I've learnt is to never take anything for granted. ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 27) {
      text(' ');
      if (t.back6 <= 1) {
        t.gname = 'adolescent slaves';
      }
      text(' ');
      if (t.back6 === 2) {
        t.gname = 'slaves for the arena';
      }
      text(' ');
      if (t.back6 === 3) {
        t.gname = 'worker slaves';
      }
      text(' ');
      if (t.back6 === 4) {
        t.gname = 'ranch cattle, as he called them';
      }
      text(' ');
      if (t.back6 === 5) {
        t.gname = 'sex slaves';
      }
      text(' ');
      if (t.back6 === 6) {
        t.gname = 'maid slaves';
      }
      text(' ');
      if (t.back6 === 7) {
        t.gname = 'floor crawlers';
      }
      text(' ');
      if (t.back6 >= 8) {
        t.gname = 'factory slaves';
      }
      html(
        '  <strong>You:</strong> <em>' +
          'I heard your dad was a slave trader. Pretty ironic, right? How was it growing up?</em><br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            'As the daughter of a slave trader? Yeah, that was pretty special. Not only was my dad a slave trader, he also trained slaves for clients. Maybe he got an order for five diligent workers, a singer/waitress… or a concubine who should be sent off to The Mastersphere with all holes ready and properly "tested" for her decade-long service run. <br>' +
              '<br>',
          );
          if (t.back1 <= 2) {
            text(
              'Unfortunately, dear father used the same strategy on his daughters. It ran in his blood. Treat everyone as dogs and prepare them for whatever suits their appearance, skills and body type… Gosh. I sound just like that old, perverted bastard.',
            );
          } else {
            text(
              'He kept us kids away from the actual "training" part. He took them to a lodge half-a-mile away from our estate, so that his family and prominent guests wouldn’t walk in and see something disturbing.',
            );
          }
          html(
            '<br><br>' +
              ' It did bring in a lot of serious cash, however. And I mean SERIOUS. But you probably know that already. He had slaves who could sell for up to $50,000. <br>' +
              '<br> And yeah, what happened later was pretty ironic. ',
          );
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          html(
            "Growing up as the daughter of a slave trader? Well, there's so much I could tell you. Dunno where to start. <br>" +
              '<br> My father dabbled mostly with ',
          );
          show(t.gname, '_gname');
          html(
            ', and he was very good at his profession, with clients from all over Ikaanos seeking his goods. These "types" were all over our household when I grew up, even if I was never directly involved with their training in any way. <br>' +
              '<br>' +
              " It felt pretty odd back then and it feels even odder today. But I guess there's a profession for everything, right? ",
          );
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text('Ehm, okay. Funny. What is it that you want to know, really? My father dealt with ');
          show(t.gname, '_gname');
          html(
            ". Not a very proud sub-group of slavers but they fill a rather important category that's in demand all over Ikaanos. <br>" +
              '<br>' +
              ' I never involved myself very much with those slaves, however. I got a friend or two from "the stables" as dad called them.  <br>' +
              '<br>',
          );
          if (t.back1 <= 2) {
            text(
              "I guess dad also saw me as part of that stable sometimes, considering what he did to me… But that's another story.",
            );
          } else {
            text(
              "Those friends were later sold, of course. I felt like a child who'd just gotten myself attached to a pig that was bound to be slaughtered for Mooneve. Stupid girl!",
            );
          }
          html('<br><br> Anyway, that should sum things up pretty good. ');
        }
        text(' ');
        if (t.back5 >= 7) {
          html(
            "A slaver's daughter. There's something sexy hidden in that sentence, right? Haha. Just kidding… (wink) <br>" +
              '<br>',
          );
          if (t.back1 <= 2) {
            text("It's definetly no joking matter considering how bad my father treated me. But that's another story.");
          } else {
            text("I'm so fucked up in my head. But I blame dad for that.");
          }
          html('<br><br> Anyway, my family dealt with ');
          show(t.gname, '_gname');
          html(
            ". Yeah, not a very proud category in the slaver business but it had to be done by someone. I took part in their training after reaching 18, and we were on a full roll everyday until our empire came crashing down. That's also another matter I don’t want to discuss. <br>" +
              '<br>' +
              " But there's cash in that business. Maybe you already know that but the wealthiest people in Ikaanos are slavers. If they know what they're doing. Nothing's in more demand than docile, human flesh; a healthy body ready to perform any command a master throws at it. <br>" +
              '<br> Business is business, right?  ',
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 28) {
      text(' ');
      if (t.back6 <= 1) {
        t.gname = 'slave training gear';
      }
      text(' ');
      if (t.back6 === 2) {
        t.gname = 'pottery';
      }
      text(' ');
      if (t.back6 === 3) {
        t.gname = 'smithery';
      }
      text(' ');
      if (t.back6 === 4) {
        t.gname = 'resource refinement';
      }
      text(' ');
      if (t.back6 === 5) {
        t.gname = 'adult paraphernalia';
      }
      text(' ');
      if (t.back6 === 6) {
        t.gname = 'smoking paraphernalia';
      }
      text(' ');
      if (t.back6 === 7) {
        t.gname = 'tailor industry';
      }
      text(' ');
      if (t.back6 >= 8) {
        t.gname = 'woodwork';
      }
      html(
        '  <strong>You:</strong> <em>' +
          "So, a crafter's daughter, right? And a relatively wealthy one on top of that. Please, tell me more about your life before ending up here in Redhaven.</em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            "(Laughter) Well, I'm actually from Redhaven. We used to live in the south of Furry's at carpenter street. You know, where all those craftsmen lived who got scammed? My family was one of them. Damn pyramid schemes. <br>" +
              '<br> Anyway, life was pretty good there. ',
          );
          if (t.back <= 2) {
            text("When dad was away at least, but that's another story.");
          }
          text(' Parents were busy doing their crafts. They dealt with ');
          show(t.gname, '_gname');
          html(
            ' actually. It was pretty interesting and I learned a lot. <br><br>' +
              ' I want to forget all about that, though. Things went to shit so I might as well just accept it and move on. ',
          );
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          html(
            "Ah. Sure. My family actually lived not far from here, through Marston Swamps and up between Westside and Dooler's canyon. We were one of the better-off craftsmen living on that hill. You can actually see it from here on a clear day. Up in the tower room. <br>" +
              '<br> We dabbled in ',
          );
          show(t.gname, '_gname');
          html(
            ". It was an interesting business and I learned a lot from a young age. I can't say I've had much use of it after coming here but I'm saving that knowledge for later. <br>" +
              '<br>' +
              ' The hill folks, as we were called, was a pretty tightly knit group of crafters. I played a lot with the other children and we used to hang out in the abandoned tunnels that burrow themselves through that hill of ours. Rumors say a train once ran through there. I don’t believe that. Probably just a space marine holdout or something. Before the great battle. ',
          );
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(
            'Hehe. Okay. Let me try. First, I dunno if we could be called wealthy. Sure. Sometimes dad finished a job that gave us a thousand dollars, but those occasions were rare. He was an expert in the ',
          );
          show(t.gname, '_gname');
          html(
            " business and he taught his family everything. That information is pretty useless for me right now but I'm still honored to have had the oppo… I mean, the possibility to have become someone. <br>" +
              '<br>',
          );
          if (t.back1 <= 2) {
            text(
              "Unfortunately, dad was an asshole who did… terrible things, so I'm in a way happy that everything ended.",
            );
          } else {
            text(
              'Life was pretty normal otherwise. I played with other kids where we lived, up in northern Ikaanos, between Procoms and Westside, and I learned to traverse the streets of our "glorious" city at an early age. That is also something to be proud about (smile).',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text(' I don’t know if that life would interest you. My mom and dad worked in the ');
          show(t.gname, '_gname');
          text(
            " business. It was pretty interesting, with lots of money involved. Especially on the level my parents played. I remember this one time when my dad scored a two-week job that earned us five thousand dollars. Listen to that sum. Impressed? I'd say you should be! ",
          );
          if (t.back1 <= 2) {
            text("He was probably fueled by his assholery. But that's another story.");
          }
          html(
            '<br><br>' +
              " Anyway, things started to go downhill a couple of years before I ended up here. One could say I've experienced both the greatness of and the fall from belonging to a select elite of Ikaanos. ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 29) {
      text(' ');
      if (t.back6 <= 1) {
        t.gname = 'adult magazine';
      }
      text(' ');
      if (t.back6 === 2) {
        t.gname = 'reverse-engineer';
      }
      text(' ');
      if (t.back6 === 3) {
        t.gname = 'blacksmith';
      }
      text(' ');
      if (t.back6 === 4) {
        t.gname = 'resource refinement';
      }
      text(' ');
      if (t.back6 === 5) {
        t.gname = 'leather';
      }
      text(' ');
      if (t.back6 === 6) {
        t.gname = 'tryptamine';
      }
      text(' ');
      if (t.back6 === 7) {
        t.gname = 'metalwork';
      }
      text(' ');
      if (t.back6 >= 8) {
        t.gname = 'woodwork';
      }
      html(
        '  <strong>You:</strong> <em>' +
          'So, you are, or was, an Ikaanian upper-class girl, right? Tell me a little bit about your life before ending up here.</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            "Ehm, I don’t think I was an upper-class girl. More of an upper middle-class chick (smile). I'm not trying to be humble or anything. It's just that the gap between us, Whitehaven crafters, and the folks living over on Emerald Island is like the gap between Irendoria and Gandaria. It's almost insurmountable.  <br>" +
              '<br> My parents were masters in the ',
          );
          show(t.gname, '_gname');
          html(
            " business, doing all sorts of odd jobs and got many orders. Especially from those Em folks I mentioned earlier. They really wanted my parents' stuff. They must've been really special or something. Right? <br>" +
              '<br>' +
              ' Anyway, you can probably imagine how it was growing up having that business hanging over you all the time. The dangers, the fun, the excitement. I lived a pretty nice life as a kid. ',
          );
          if (t.back21 <= 2) {
            text('Even if my dad was a total asshole…');
          } else {
            text('Even if my parents were pretty busy.');
          }
          text(' I had a lot of friends. That helped! ');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(
            ' Yeah… It was a great life. We had wealth, stuff, nice food, fine drinks. I miss it, dearly. I guess the ',
          );
          show(t.gname, '_gname');
          html(
            " business is the way to go if you want to succeed in Ikaanos. That's a hint I can give you at least. Although whatever happened that took me here… Bleh, I don’t know what to say.  <br>" +
              '<br> Being the daughter of a father that had mastered the ',
          );
          show(t.gname, '_gname');
          text(" venture wasn’t always easy. I'm happy I had friends and a caring mother. ");
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(
            " You make me sound like a noblewoman. I'll let you continue believing that (smile). Not that I want to minimize my parents or anything. They worked hard and brought in a lot of money. Father, and his father before him, are, or were, renowned masters in the art of ",
          );
          show(t.gname, '_gname');
          html(
            '. They sold their goods all over Ikaanos Colony, even setting up a shop in Lake City a couple of decades ago.  <br>' +
              '<br> Things were fine, before the great ',
          );
          show(t.gname, '_gname');
          text(
            ' death struck Westside. We paid a very high tax and lots of maintenance on our big house. It was like a black void. I… I don’t want to talk about it. ',
          );
          if (t.back1 <= 2) {
            text(
              "Maybe it was the Gods' punishment against my beloved father for what he… did to me. But that's another story.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.back5 >= 7) {
          html(
            "(Laughter) Oh, there's so much to tell. And it saddens me to talk about it… But it's also something I must do. My biggest lesson in life. The Gods' punishment because I acted like a spoiled brat who never thought about having another perspective.  <br>" +
              '<br>' +
              " It was actually my mother who did most of the work. She was a strong feminist who held my father in a tight leash. My grandfather, my mother's dad, he was a master in the ",
          );
          show(t.gname, '_gname');
          html(
            ' business and taught his daughter about his profession. She took the reins, proudly, and became a great saleswoman. <br>' +
              '<br>',
          );
          if (t.back1 <= 2) {
            text(
              'But… held back by his own wife, my father took his "manhood" to us girls instead. Especially me. Eh… That\'s not something I want to discuss right now. Enough.',
            );
          } else {
            text(
              "She taught us too, my sister and I, and I have to say that we reached quite high in the skills of our family. Then all our shit hit the fan and now I'm here.",
            );
          }
          text(' ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 30) {
      html(
        "  <strong>You:</strong> <em>So… A doctor's daughter. Right? Tell me how it was growing up.</em><br>" + '<br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          html(
            "That's right. My father was a surgeon. One of the few remaining real surgeons in Ikaanos. One might say that surgeons are not needed because we have tendstims. This marvelous invention that still blesses us all the way from Earth. But there is stuff that the tendstim cannot reach. Like plastic surgery, installing implants and removing warts, milia and curing baldness. I could name a dozen other things that my father would fix. <br>" +
              '<br>',
          );
          if (t.back1 <= 2) {
            text(
              'One thing he couldn’t fix was his unhealthy fixation on his female patients… and on his daughters. He used to tie me up a… Never mind. I don’t want to talk about that.',
            );
          } else {
            text(
              'He would frequently travel to The Mastersphere, all tickets paid, and I even followed him a couple of times. It was a fantastic place. You wouldn’t believe it unless you saw it.',
            );
          }
          html('<br><br> But nothing matters now, right?  ');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text(' WIP ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 31) {
      html(
        "  <strong>You:</strong> <em>You're the daughter of a scientist, right? Please, tell me more!</em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          text('ccc ');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(
            " Oh. Sure… I have been raised by my father and stepmother in the campus of the Academy in Whitehaven. I was one of many kids and also one of many illegitimate kids. Daddy seemed to give extra credit for impregnation to his students. My stepmother on the other hand worked in the personal department and seemed make a hobby out of orchestrating her husband's lover's doom. I was lucky to have been adopted before my real mom got enslaved. ",
          );
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text(' WIP ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 32) {
      html('  <strong>You:</strong> <em>So, how was it growing up in an Academist household?</em><br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          text(
            " Ehm. Okay. My parents spent their lives in the study. I never knew what they were studying, since they always locked me away from their work. Books, scrolls, maps and small children seemed too volatile a combination for their liking. At first, I was forbidden to enter because of my own immaturity, and once that was no longer a concern, there was plenty of children that needed to be looked after. The only time I could enter their study was when I was mending Daddy's robes. Then I would just have a book on the table, robes in my lap and read while stitching. I never knew which books were from Daddy's collection and which were from stepmom's but one of them was obsessed with Raanic fauna especially Berryl apes. The speculations about their treatment of human women gives me nightmares to this day. That's pretty much it! ",
          );
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 >= 7) {
          html(
            " Yeah. I'll tell you. So... I grew up in Whitehaven to an ambitious mom, and an alcoholic dad. I was shipped to an all-girl boarding school where I was brought up to be a perfect trophy wife. I was a menace in that school. I ran a clique that terrorized even the teachers and a smuggling ring for all of the essentials to survive in that dump. Underwear, skincare products, Totalube, alcohol, even Denaar. Good times.  <br>" +
              '<br>' +
              ' When I was about to age out of that school, my parents found me a husband. He was past seventy. Seventy!!! He was healthy, fit and a passionate hunter, but still, he was a geezer! I almost ran away from home. I had contacts. Denaar smugglers, moonshiners, pawn shop owners. I was ready to vanish, but my plan failed. The geezer found my smuggler accomplices and shot one and enslaved the rest for trespassing. I was given to him as a piece of meat on my 18th birthday.  <br>' +
              '<br>' +
              " My parents kept threatening about giving me a slave's status, but my fiancé declared that he will not enslave me, since he did not like mixing business and pleasure.<br>" +
              '<br>' +
              " I eventually moved out of the city to live in his hunting lodge deep in the Corazon region. My husband several such lodges and several wive in each lodge. As the mistress of the house, I had to manage the lodge. Keep the servants in line, ensure the guards are fed and rested, and stock up on supplies to accommodate his hunting trips. During the week he would leave us to do business in the city, or spend time with another wife. Sometimes he brought me with him as a reward. Then he would let me pick out new clothes, attend parties and conferences by his side and pick my own slave from the Syndicate's backrooms. ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 33) {
      html(
        '  <strong>You:</strong> <em>' +
          'Hmm… I understand that your Academists parents were of a special kind. Please, enlighten me!</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          text('WIP');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text(' WIP ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 34) {
      html(
        '  <strong>You:</strong> <em>' +
          'I know this might be a sensitive case… About your father being executed and everything. Could you tell me a bit more about all that? How was your life before you met me?</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          text('WIP');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text(' WIP ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 35) {
      html(
        '  <strong>You:</strong> <em>' +
          'I understand something terrible happened to your parents. Could you enlighten me? </em><br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          text('WIP');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text(' WIP ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 36) {
      html(
        '  <strong>You:</strong> <em>' +
          "Please. Tell me more about your life as a nobleman's daughter. Sounds intriguing! </em><br><br>",
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          text('WIP');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text(' WIP ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 37) {
      html(
        '  <strong>You:</strong> <em>' +
          'So… Your husband decided to sell you, right? How sweet of him (ironic smile). What happened?</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          text('WIP');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text(' WIP ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 38) {
      html(
        '  <strong>You:</strong> <em>' +
          'I heard about your parents. Gamblers? Sounds like an odd family profession. Please, tell me more.</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          text('WIP');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text(' WIP ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 39) {
      html(
        '  <strong>You:</strong> <em>' +
          'Ehm. So… Mrs… I shouldn’t call you that, perhaps. Your former husband sold you?! Is that really true?</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          text('WIP');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text(' WIP ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 40) {
      html(
        '  <strong>You:</strong> <em>' +
          'I heard about your parents. So sad. Please, tell me more. About your life before they ended up in court for their "treachery".</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          text('WIP');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text(' WIP ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 41) {
      html(
        '  <strong>You:</strong> <em>' +
          'Okay. Tough being on the losing side, right? Your dad was a commander from The Border Wars? Please. Tell me more!</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          text('WIP');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text(' WIP ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 42) {
      html('  <strong>You:</strong> ');
      el('em', {}, () => {
        text('So… ');
        show(t.girlname, '_girlname');
        text(
          '. Tell me about why you ended up at that auction. Something about your father? Who was he? What happened?',
        );
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 3) {
          html(
            "I don’t wanna talk about that prick, okay? He's a professor at Whitehaven Academy. One of the lesser ones. Often travels to Lake City University in that exchange program they have with Whitehaven. <br>" +
              '<br>' +
              " My mother was a better person, though. She… Ehm, died when I was ten. I kinda took my mother's place in the eyes of my father. … In his grief, he only had me. He demanded so much. In terms of education especially. Expectations I never could fulfill. <br>" +
              '<br> Not much of a fun story, right? ',
          );
        }
        text(' ');
        if (t.back5 === 4) {
          html(
            'My father was a jerk, okay? And my mother never cared about me. She spent money at Amber Mall, threw tea parties with friends and built these stupid things out in the yard. <br>' +
              '<br>' +
              " My dad is an Academy professor and my mom's one of his old students. She's 15 years younger than him. So… They don’t share very much in terms of interests. To use a kind word… I believe I'd call my mother a simple-minded whore.   ",
          );
        }
        text(' ');
        if (t.back5 === 5) {
          html(
            "Oh… You wanna know about that pro-republic prick? Well… He was a… Or is, a Skyguard commander. Stationed in fort Ablois south from here. It's where I grew up mostly, when not living together with my mom in our summer residence. <br>" +
              '<br>' +
              " If my father's an asshole, my mother's a saint. Too bad she's under his control. He uses the same techniques on my two younger sisters. The twins. They're twelve. And his precious gems. Gah…  ",
          );
        }
        text(' ');
        if (t.back5 === 6) {
          text('Ooh… Third Lord Commander ');
          show(t.lastname, '_lastname');
          html(
            ". You wanna know about him? Fucking retard, running around in The Mastersphere's leach, killing, torturing and controlling the poor people of Ikaanos. He loves that. A pure-blooded sadist. <br>" +
              '<br>' +
              " My mother runs his errands too. She's completely under that assholes command. It's bad, really. She was better before she met him. A purist. Now… Nah. Everything's so sad. Don’t wanna talk about it. ",
          );
        }
        text(' ');
        if (t.back5 === 7) {
          text(' ');
          if (t.back1 <= 2) {
            html(
              "Please. I don’t wanna talk about it. Okay? What he did to me. During all those years… It's disgusting. I don’t know why a father would do that to his own daughter. <br>" +
                "<br> That's nothing I wanna discuss now. ",
            );
          } else {
            text(
              "By our sacred Moons. That man, my father, is seriously damaged, okay? Not even the light from the starts can purge him. He's lost. What he did, why I'm here. It's unspeakable. Nothing I wanna talk about now.",
            );
          }
          html(
            '<br><br>' +
              ' Anyway. I can give you the basics. My parents belong to the self-proclaimed nobility. They hail from the old ',
          );
          show(t.lastname, '_lastname');
          text(
            " family, a pre-severance merchant's home. We've been involved in the boat building business for centuries and made a fortune up until about a generation ago. Now, we're living on the inheritance from our better ancestors.   ",
          );
        }
        text(' ');
        if (t.back5 === 8) {
          html(
            "That holy asshole? There's a lot I wanna tell you about him. Creep. Thinks he's all sacred because he's a Moon priest. Yeah. A priest and a nobleman. Like some medieval shit that you read about in stories – and he's a real story. <br>" +
              "<br> But… My parents and why I'm here is nothing I wanna discuss now. Okay?  ",
          );
        }
        text(' ');
        if (t.back5 >= 9) {
          html(
            'I don’t know where to start… Ehm… My parents are inventors. Of the old sort. They are scientists, living mostly in Whitehaven, even if we have a residence in Emerald City as well. They delve mostly into human physiology and psychiatry. I never cared very much about their research but the belong to the infamous Übermenschen cult – that are strong around Whitehaven Academy.  <br>' +
              '<br>' +
              " My father… Oh God… He… has some very weird ideas, and that's why I'm here. I don’t wanna go into any details, okay. It's too emotional for me. ",
          );
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 43) {
      html(
        '  <strong>You:</strong> <em>' +
          "Hmm… I don’t know all the details yet, but I'd like to learn. You were the spoils of a crumbling business empire, right? And had to sell yourself to pay its depts? </em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          text('WIP');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text(' WIP ');
        }
        text(' ');
      });
      html('<br>');
    }
    text(' ');
    if (t.parback === 44) {
      html(
        '  <strong>You:</strong> <em>' +
          'Wow. This is a story I want to hear. Your father sold you? Because you were… a bitch? Please. Enlighten me. What the hell happened?</em>' +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.back5 <= 2) {
          text('WIP');
        }
        text(' ');
        if (t.back5 === 3 || t.back5 === 4) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 === 5 || t.back5 === 6) {
          text(' WIP ');
        }
        text(' ');
        if (t.back5 >= 7) {
          text(' WIP ');
        }
        text(' ');
      });
      html('<br>');
    }
    text('  ');
  }
  text(' ');
  if (t.level === 2) {
    text('  ');
    if (t.girlid === 202) {
      t.sp = 202;
    }
    text(' ');
    if (t.girlid === 207) {
      t.sp = 207;
    }
    text(' ');
    if (t.girlid === 208) {
      t.sp = 208;
    }
    text(' ');
    if (t.girlid === 209) {
      t.sp = 209;
    }
    text(' ');
    if (t.girlid === 213) {
      t.sp = 213;
    }
    text(' ');
    if (t.girlid === 214) {
      t.sp = 214;
    }
    text(' ');
    if (t.girlid === 215) {
      t.sp = 215;
    }
    text(' ');
    if (t.girlid === 217) {
      t.sp = 217;
    }
    text(' ');
    if (t.girlid === 218) {
      t.sp = 218;
    }
    text(' ');
    if (t.parback === -107) {
      t.sp = 107;
    }
    text(' ');
    if (t.girlid === 138) {
      t.sp = 138;
    }
    text(' ');
    if (s.ver >= 10830) {
      if (t.npc.mychild === true) {
        t.sp = 99;
      }
    }
    text(' ');
    if (s.back === -21) {
      t.sp = 21;
    }
    text('  ');
    if (t.sp >= 1) {
      text(' ');
      if (t.sp === 202) {
        html(' <strong>You:</strong>');
        el('em', {}, () => {
          text('Alright, ');
          show(t.girlname, '_girlname');
          text('. Tell me more about your parents.');
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          html(
            "My parents? Hmm... It's been a long time since anyone asked me about them. I suppose I haven't thought about home as much as I should lately. Or perhaps I've been trying not to. <br>" +
              '<br>' +
              " My father is named Takeshi. He comes from an old Hakusani family, although we're hardly nobility. His father was a military officer, and his grandfather before him. As you can imagine; honor, duty and obedience were very important in our household. Especially obedience. <br>" +
              '<br>' +
              " He was a strict man, but not cruel. He believed that every person had a place in society and that happiness came from fulfilling one's duties without complaint. I remember having to kneel before him every morning, bowing until my forehead nearly touched the floor. Only then could I wish him a good morning. <br>" +
              '<br> My mother, ',
          );
          show(t.npc.mother, '_npc.mother');
          html(
            ', was very different. She came from a family of merchants in southern Hakusan, near the coast in the city of Yanai. She was a gentle woman who loved poetry, gardening and the old Hakusani traditions. Every spring, she would decorate our home with flowering branches and prepare little rice cakes for the neighborhood children. <br>' +
              '<br>' +
              ' But my father wanted me to become a proper Hakusani woman. Educated, disciplined, graceful and, above all, obedient. He arranged lessons in calligraphy, classical literature and etiquette. I also learned how to serve tea properly, something that is considerably more complicated than simply pouring hot water into a cup, I assure you (laughs)! <br>' +
              '<br>' +
              " But I was never particularly good at sitting still. I preferred riding, exploring the hills and watching the soldiers train. My father was horrified when he discovered I'd been secretly practicing with one of the household guards. I think he spent an entire evening lecturing me about the responsibilities of a young lady. <br>" +
              '<br>' +
              ' Eventually, though, he accepted that I had a certain talent for martial training. He never praised me openly, of course. That would have been most unlike him… But one day, he presented me with a beautiful practice sword and told me not to disgrace the family name. Coming from my father, that was practically a declaration of love. <br>' +
              '<br>' +
              ' My mother worried constantly, especially when I entered service under Master Haruto Pai. She told me that ambition could carry a person far from home, sometimes so far that finding the way back became impossible. I laughed at her concerns then. I was young and convinced that the world would unfold exactly as I wished. <br>' +
              '<br>' +
              " And now... well, here I am. In an entirely different world, far from Hakusan, serving the very man who defeated my master. (Pauses) I wonder what my father would say if he knew. Perhaps he'd disown me. Perhaps he'd simply sit in silence, which would somehow be worse. ",
          );
        });
        text(' ');
      }
      text(' ');
      if (t.sp === 100) {
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text('Alright, ');
          show(t.girlname, '_girlname');
          text(
            '. Tell me more about your parents. You remember what your father worked with? And how was your mother? ',
          );
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            'Hmm… Alright, Sir. My father did whatever work he could get, I think. Loading carts, repairing roofs, cutting timber around Lakka Maar... that sort of thing. Nothing important. He was away a lot, and when he was home, he was usually too tired to say much. <br>' +
            '<br>' +
            ' I remember his hands more than his face. (Short pause) Big, cracked hands. He used to lift me up with one arm like I weighed nothing. <br>' +
            '<br> Mother was... different. <br><br>' +
            " She loved me. I know she did. But she wasn't exactly the sort of mother people tell nice stories about, considering she sold herself after father died. <br>" +
            '<br>' +
            " I remember men coming to our shack, and she'd tell me to go outside for a while or sit somewhere and keep quiet. I thought they were friends at first…  <br>" +
            '<br> When I got older, I understood and I hated it. <br><br>' +
            ' Not her, exactly... just what she did. Sometimes I was ashamed to walk beside her because people knew, even if it was a rather common profession in my area. Especially if you were cute, like my mom. That also drew a different kind of crew – people who paid ten times the normal amount, but were also ten times more dangerous.  <br>' +
            '<br>' +
            " (Long sigh) She could be kind when things were good. She'd brush my hair, sing old songs from Earth, save little pieces of candy for me. But when money was bad, or she'd been drinking, she could become angry and distant. Sometimes she'd disappear for a day or two and leave me alone. <br>" +
            '<br>' +
            " It's strange. (Bulging eyes) I spent years being angry with her, and now I'd give almost anything to sit in that awful little room with her again.</em>" +
            ' ',
        );
      }
      text(' ');
      if (t.sp === 21) {
        html(' <strong>You:</strong><em>Alright, "Miss Dixon". Tell me more about your parents.</em><br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            'They were okay, I guess. They gave me and my sister all the attention we needed. And all the stuff we asked for. Maybe there was a… lack in emotions but we were too occupied with our own lives to ever contemplate about that. </em>' +
            ' ',
        );
      }
      text(' ');
      if (t.sp === 107) {
        html(' <strong>You:</strong>');
        el('em', {}, () => {
          text('Alright, ');
          show(t.girlname, '_girlname');
          text('. Tell me more about your parents.');
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            'It was all about rice for them. Sure, they kept some of their traditions but their life, especially my dad\'s consisted of counting "bushels per day", getting enough food on the table. And all that. They were okay as persons, I guess. I have nothing to complain about. </em>' +
            ' ',
        );
      }
      text(' ');
      if (t.sp === 138) {
        html(' <strong>You:</strong>');
        el('em', {}, () => {
          text('Alright, ');
          show(t.girlname, '_girlname');
          text('. Tell me more about your parents.');
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            "Those storeowners I mentioned? I'm still mad at them, for never carin' about my wish to stay in Ikaanos. And the fact that they abandoned me after I ran away. It seemed like they never even looked back, allowin' me to be swallowed by the filth that is everywhere in our great city. <br>" +
            '<br>' +
            " (Points to her chest) This little girl here might've been a successful gemstone smith today if her ma' and pa' had cared more about her. (Laughs) Instead, I became a raider groupie who sucks dicks inside dilapidated houses.  </em>" +
            ' ',
        );
      }
      text(' ');
      if (t.sp === 207) {
        html(' <strong>You:</strong>');
        el('em', {}, () => {
          text('Alright, ');
          show(t.girlname, '_girlname');
          text('. Tell me more about your parents.');
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          if (t.willpower >= 40) {
            text(
              "Is this a fucking interview? You really think you can throw me questions like that? Well. Alright. I'll tell you. Just because you're not a total basket case. ",
            );
          } else {
            text("Hmm… Well, alright. I'll tell you. You've been nice to me so far. I might as well give you that.");
          }
          html(
            '<br><br>' +
              " I can't really say there's any surprises there. Of course, look at me. My father and mother were not of the usual sort. They were warriors, proud ones, not the Aesir or raider type. They belonged to the Hazorian culture, who're supposed to be dead. Of course, there'e very few of us left, but dead is probably not the right word for it. We Hazorians never die. Only \"In the white light of the Universal collapse shall Hazor return to his sleep\" – as the code says. ",
          );
        });
        text(' ');
      }
      text(' ');
      if (t.sp === 208) {
        html(' <strong>You:</strong>');
        el('em', {}, () => {
          text('Alright, ');
          show(t.girlname, '_girlname');
          text('. Tell me more about your parents. How was it like growing up at that Town House?');
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            "Oh, I rather not travel deep into those subjects, Sir. It's a sensitive part of my upbringing. I can tell you that my mother and father were… Good parents. My mother taught me how to act like a proper little lady, a nobleman's daughter, who would bring grace over whatever household she'd get married into once coming of age. My father was an industrious man who knew how to pitch his adversaries against each other while building up his own business empire. They were of classic old-Earth stock, both of them, in the way they spoke, moved and sat at the dinner table. <br>" +
            '<br>' +
            " In my adolescent years, growing up was like a paradise. Playful servants, parents who gave me attention despite their busy schedules and always something interesting happening at our house. But when I became older, things started to take an … unexpected turn. It's hard to describe but it was like this veil of falsehood and of… tiredness, that somehow enveloped our entire family. Especially our parents. I often blamed myself for that but I've realized it was something else – and not only my brother's extravagant life-style and wild parties. <br>" +
            '<br>' +
            ' Now that I have an adult way of seeing things, I suspect it had something to do with my father\'s business. And I guess the cause for all that eventually is what lead to my parents deaths in that horrible "accident".  <br>' +
            "<br> There. I've explored my chamber of sorrow enough for one day. </em> ",
        );
      }
      text(' ');
      if (t.sp === 209) {
        html(' <strong>You:</strong>');
        el('em', {}, () => {
          text('Alright, ');
          show(t.girlname, '_girlname');
          text('. Tell me more about your parents.');
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          html(
            "My parents were peddlers, as I mentioned before. Merchants – and very busy ones as well, putting their little 'business empire' first, even before their kids. I kinda guess they viewed me as an asset – a helper in their trade. <br>" +
              '<br>' +
              " Of course, I could’ve been worse off. They never hit me or anything, I just had a boring and lonely childhood. That's why it was so easy staying in Ikaanos and I hoped becoming part of the Hasan household would provide me with better opportunities than living in the smaller cities up north. Look what that got me. ",
          );
          if (t.npc.masterlove >= 75) {
            text("But I'm very glad I met you (smile). ");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.sp === 213) {
        html(' <strong>You:</strong>');
        el('em', {}, () => {
          text('Alright, ');
          show(t.girlname, '_girlname');
          text('. What about your mother and other siblings?');
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            "(Laughter) Where to start? Not  much to tell, really, unless you're into court intrigues. Guess how many brothers and sisters I have? Fifty-five. Yeah, that's right. Mordie kept himself busy. <br>" +
            '<br>' +
            " It was only a handful who became part of the imperial family, however. Kansas, Ohio, Texas, Hawaii, Virginia… And a few others. They're all dead or gone now, though. <br>" +
            '<br>' +
            " I didn’t really have a connection with my mother. She was too occupied with makeup, playing ENSYS and downing GTs. She was a slender, beautiful young woman from the middle-classes, getting too much of the court's pleasures, in exchange for letting a 90-year-old Chancellor play with her body.  </em>" +
            ' ',
        );
      }
      text(' ');
      if (t.sp === 214) {
        html(' <strong>You:</strong>');
        el('em', {}, () => {
          text('Alright, ');
          show(t.girlname, '_girlname');
          text('. Tell me more about your mother!');
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          html(
            'My devoted Aesir mother? <br><br>' +
              ' We have a saying for women of her kind… "Krutgumma". Yeah, translates to gunpowder-woman (laughter). Although she is a pure melee fighter who shunned everything that was more advanced than a crossbow. <br>' +
              '<br>' +
              " She's still living in Myrdalen. I have to go visit her sometime now that I'm back. I've sent her a letter so she knows we're safe here in Ikaanos. <br>" +
              '<br>',
          );
          show(t.npc.mother, '_npc.mother');
          html(
            ' took part in both The Govinda Rebellion and The Empress Wars against Molly Paine, as a mercenary and healer. She had so many stories to tell. <br>' +
              '<br>' +
              " Unfortunately, she was not very present during my girl's early years, due to off-city ventures and a three-year tour to New Eden. I hope that'll change soon – before she's dead. Or gets herself killed. The old-age passage is probably not something she'll accept (sad laughter).    ",
          );
        });
        text(' ');
      }
      text(' ');
      if (t.sp === 215) {
        html(
          ' You suspect that leaving her ancestral home was due to a severe case of wanderlust or some self-destructive reaction to her pampered upbringing. For whatever reason she wanted out, Seve burned all bridges with her noble parents in doing so, with no ability to either seek financial support or a home to return to if things would take a turn for the worse down in Ikaanos. <br>' +
            '<br>' +
            " She has also mentioned having two male siblings, one older and one a little younger, plus a younger sister, so it's not as if her ancient and proud lineage absolutely required her cooperation for its persistence.  <br>" +
            '<br>' +
            ' Unfortunately, while her many intellectual gifts landed her some good positions, most lately under the guiding hand of Professor Nadarian Wolf, she realized, a little too late, that she was hopelessly spoiled, lazy and undisciplined; a dreaming dilettante who favored dwelling deep into old books and philosophy rather than making a living for herself. In other words, truly unfit to survive on her own without a stronger guiding hand. ',
        );
      }
      text(' ');
      if (t.sp === 217) {
        html(' <strong>You:</strong> <em>How did you meet Connor?</em><br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            "Oh, well, it's like your average fantasy novel (smile). As I said, I worked as a maid at this neighboring farmstead in Feeder's Canyon. The head farmer, Mr. Hursley, was a creep, but he never sexually abused me, other than with a groping hand every once in a while, when his wife wasn't around. I slept up on the loft in an old barn, together with another maid and a dozen cats. It was <strong>" +
            'poverty</strong> defined. I barely owned the clothes I wore on my body. <br><br>' +
            ' Then one day, when I was 17, a young, handsome man came to our village. He was part of a mounted guard. Let me see... Ehm, it was the Skyguard Fusiliers third regiment, elite soldiers protecting a nearby fortress.  <br>' +
            '<br>' +
            ' The guards were celebrating something at out local dancing hall. My friend Rose begged me to come with her to the dance. I refused at first, tired as I was from milking cows and planting potatoes all day. She nagged and nagged and I eventually tagged along. <br>' +
            '<br>' +
            ' One of the soldiers, Connor, a few years older than I, asked me for a dance. He was very polite and exceptionally handsome. Oh. I was so nervous. How on Raana could this gorgeous Sergeant even notice me? Anyway. We spent the night together, walking the outskirts of our village. We rode his horse and slept at this beautiful pond, looking up at the stars, but mostly looking at each other (laughter). <br>' +
            '<br>' +
            ' The other day, my Master slapped me senseless for being late for work. About noon, however, Sergeant Sunderland came by the farmstead with his troops to take a more formal farewell of his "sweetheart". He saw my bruises and asked what happened. I told him and… well, Master Hursley got himself a beating that far outmatched the one he\'d given me earlier that day. <br>' +
            '<br>' +
            ' Even if it was against protocol, Connor took me up on his horse and we rode away toward the horizon. I became his wife a couple of months after that and well… the rest is history. </em>' +
            '  ',
        );
      }
      text(' ');
      if (t.sp === 218) {
        html(
          ' <strong>You:</strong> <em>Please continue. You lived among the gritter slaves? How was that?</em>' +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            "That's nothing I want to discuss really. At least we got two adjacent beds. Mom and I. We lived there for eleven gruesome months. Dad visited us twice, and he was furious, both at me and the Fort's Colonel. But dad had more serious problems… <br>" +
            '<br>' +
            ' After his last visit, we didn’t see him for three months. Then, one morning, four guards came and forced us into a carriage heading for Ikaanos. At first, we thought we\'d been set free but it turned out we had been "seized" and "transformed" into real slaves. I don’t even know if that\'s possible.  <br>' +
            '<br> Fuck… I don’t like this chapter of my life. </em>  ',
        );
      }
      text(' ');
      if (t.sp === 99) {
        text(' ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(' <em>xx</em> Special son/daughter stuff goes here. ');
      }
      text(' ');
    } else {
      html('  <strong>You:</strong> ');
      el('em', {}, () => {
        text('Tell me more about your parents, ');
        show(t.girlname, '_girlname');
        text('. Especially - who was your father?');
      });
      html('<br><br>');
      if (t.back1 <= 2) {
        text('  ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.backg === 1) {
            html(
              'Ehm… I dunno… It\'s… rather private. Even if a simpleton like me never got much privacy in my early days. Okay... Here it goes. My pa was a real asshole. He used me… For his own enjoyments. Started when I was eleven or twelve or something, when he said I\'d just transformed into his "little lady"… Sick bastard. <br>' +
                '<br>It was… other men too, but mostly just him. Especially when he was drunk. ',
            );
            if (t.ur === true) {
              text("That's the real reason I became an urchin, Sir. Couldn’t take his prodding hands any more.");
            }
          }
          text(' ');
          if (t.backg === 2) {
            html(
              "Oh. Emh. My old pa wasn’t really a good man… I… I don’t like to talk about this but… He… He abused me. Sexually. Began when I was about twelve years old. Got more advanced after I turned 13. It's more common than you think; in small hamlets outside the city like where we used to live. People turn on each other. Even on their children if they're corrupted enough. <br>" +
                '<br> Don’t wanna discuss any details or anything but now you know. ',
            );
            if (t.age >= 30) {
              text(
                "It was also a long time ago. I've stuffed most of those things away in parts of my head that I never trod. ",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.backg === 3) {
            html(
              "My father…? Well. Okay… It's not a pretty story, though. He taught me a thing or two about combat, that's for sure. Unfortunately, for me, he liked to get physical in other ways too. It all started around when I was eleven or twelve, I'd guess. <br>" +
                '<br>' +
                ' I don’t wanna discuss this. I guess you have an imagination that can fill in the gaps, okay? But he gave me the whole package, if you know what I mean.',
            );
          }
          text(' ');
          if (t.backg === 4) {
            html(
              'You wanna know how my father was? Well… An upbeat, polite gentleman at day, taking care of customers, community servants and other city dwellers.<br>' +
                '<br>' +
                ' At night, he transformed into this horrible… demon, who liked to… share the bed with me and my older sister. He was rougher with her, but I also got my share of his "love learning" as he called it. Nice story, hey? <br>' +
                '<br>' +
                " There was never any love. He was distant, uncaring. Nothing worth mentioning really. I've locked away all that deep inside my mind. I'd like for it to stay there.  ",
            );
          }
          text(' ');
          if (t.backg === 5) {
            html(
              'Oh, dear dad. Yeah. I can tell you a thing or two about him. He was a successful farmer. No doubt about it. Growing beats, corn and aperni; will make a man rich. And he was that. <br>' +
                '<br>' +
                ' Too bad that the prostitutes down in the local village wasn’t enough exciting for him. He wanted… younger flesh. You either head to the city for that, or… "taste" your own daughters. That sicko chose the latter. Don’t wanna give any details but you get the point, I guess? Several times a week for over three years.  ',
            );
          }
          text(' ');
          if (t.backg === 6) {
            text(
              'I don’t think I wanna discuss any details regarding that asshole. He… Did things to me. And to my older sister. It was some form of sick tradition in our home, I guess. Started when I was about twelve years old. I had to… Sleep with him and my older sister. … Ah, fuck. Don’t wanna share any details, okay, but it was… a mentally challenging time in my life.',
            );
          }
          text(' ');
          if (t.backg === 7) {
            text('Oh, my dear father. Lord ');
            show(t.last, '_last');
            html(
              ". What a fine person he was. At least up until he's taken what he wants. … He did that to me. Conquered his own daughter.  <br>" +
                '<br>' +
                ' It all started when I was turning 14. He became so friendly around that time; we shared so much together. Did parties, went on expensive trips. But it was all just to lure me into his grasp. Yeah. He was courting his own daughter. Then, suddenly, I was engaged… sexually with him. It was his plan all along and I couldn’t do anything about it. Gah. No more details, okay?  ',
            );
          }
          text(' ');
          if (t.backg === 8) {
            html(
              "My father. Oh? Well. I didn’t get much luck there either, I'm afraid. My father raped me. Several times. Started when I was turning eleven. He said that he wanted to prepare me for a life of servitude, beginning with him. That he'd do me a favor so that I'd be ready once I married my real Master. <br>" +
                '<br> And look how right he was. I got married. Turned into a slave',
            );
            if (t.back === 39) {
              text(' to pay for his gambler debts');
            }
            text(
              '. Sold to a new Master. My father\'s words just keep repeating in my head. "Servitude. Servitude. Servitude, young lady". Okay. That\'s my family story. Nice, don’t you think, ',
            );
            show(t.callname, '_callname');
            text('?  ');
          }
          text(' ');
          if (t.backg === 9) {
            html(
              "I don’t… know if I wanna talk about that. My dad's done so many awful things. He… enjoyed the company of younger girls. In their early teens. Even younger than that. … Eventually, he made me part of his harem. And offered me to other men in New Eden. That sick fuck.  <br>" +
                '<br>' +
                ' On top of that, he managed to get us all captured and sold as slaves. What have I done to deserve this? ',
            );
          }
          text(' ');
          if (t.backg === 10) {
            html(
              'Haha… You really like to hear about my sad story, don’t you? Well. I got time. And I want the whole world to hear what kind of person he is. <br>' +
                '<br>' +
                " On top of selling me as a slave, he abused me sexually. Yeah. For several years. At least two times a week. I lost count. He did all sorts of perverted things that I don’t want to go into any details about. I must be Raana's luckiest girl.",
            );
          }
          text(' ');
          if (t.backg === 11) {
            html(
              'My father? Well… Okay. I guess you deserve to know all the details now that you technically own me.  <br>' +
                '<br>' +
                " My father was a stupid cunt. An asshole who abused me and my little sister sexually. He did awful things that I've… Tried to forget about. I guess they've somehow made me stronger. I see it as just another event in my life these days. They don’t bother me. It's worse for my sister. She's been using denaar for many years to ease her pain. Poor girl. <br>" +
                "<br> That's all I have to say about him. Okay? ",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back1 === 3) {
        text('  \t ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.back5 <= 3) {
            html(
              ' To be honest… My childhood wasn’t very good. Okay? My father abused me. Physically. Slaps across my face. Spanking sessions. … He also started harassing me sexually when I was 13 or 14. My dear mother put a stop to that, however, before it evolved into something really bad. Not that she cared very much. I suspect she was actually jealous. Didn’t want her old man getting someone younger to put all his attention into. <br>' +
                '<br> Nice family, don’t you think? ',
            );
          }
          text(' ');
          if (t.back5 === 4) {
            html(
              ' Ehm… Well… My father was never a good dad. He was always busy with his projects and never had time for me or my siblings. When he actually "invested" time in us, it was mostly to "hand out a well-deserved beating" as he usually called it – preparing us for the hard reality.  <br>' +
                '<br>' +
                " It was tough growing up with him. And our mother didn’t care very much. She was also very self-occupied so we had to rely mostly on my grandmother, who was a very warm and kind soul. I guess that's where I got my humanity from (smile). ",
            );
          }
          text(' ');
          if (t.back5 === 5) {
            html(
              ' I… I don’t know, Sir… I don’t want to talk about that… <br><br>' +
                "Well, okay. I guess I can trust you. … My father abused me. Yeah. That bastard. He hit me when I'd done something bad and always found reasons to spank me. He also… did these sexual things when I was a teenager (long pause).<br>" +
                '<br>' +
                ' I guess it didn’t happen too often for me to run away. And I didn’t wanna leave my little sister alone. Haha. Great times. Right? ',
            );
          }
          text(' ');
          if (t.back5 === 6) {
            html(
              "My father was a prick and my mom was a distant, self-occupied bitch who didn’t care if he would beat or physically abuse me. He loved handing out a good spanking if I've done something wrong – he even did it a couple of times just to teach me how it felt. <br>" +
                '<br>' +
                " I'm glad I had my cousins. They cared for me, gave me a sense of a real family, at least when I was over at their place. ",
            );
          }
          text(' ');
          if (t.back5 === 7) {
            text(
              "Aww… Shit. There are some things that… he did that were seriously fucked-up, okay? He slapped me when I did something bad, especially back when I was younger. He always had a reason to spank me – if not for something I've done, I got a good round of slaps on my ass so I'd learn to fear it. Nice guy, right?",
            );
          }
          text(' ');
          if (t.back5 === 8) {
            html(
              ' Oh, well, what can I say. My father was not dad material, if you know what I mean. I\'ve understood that he sexually abused my older sister, "teaching" her about love and submission, as he called it. Fucking asshole.  <br>' +
                '<br>' +
                ' Even if he could touch me in places that were "improper", he never got a chance to expand his repertoire beyond spankings and face slaps, after that… accident with a prostitute in Redhaven. Yeah. She cut him short, if you know what I mean.  ',
            );
          }
          text(' ');
          if (t.back5 >= 9) {
            text(' ');
            if (t.backg === 1) {
              if (t.ur === true) {
                text(
                  "Well… To tell ya the through, Master, I never really knew my father or mother that well. Being an orphan and all that. I do remember some pain when I think o' the old man though. He probably slapped me on occasions, as fathers do to their younglings.",
                );
              } else {
                html(
                  "My father was an alcoholic, due to his failures and his family's destitution. He blamed himself for our impoverished state and drank to keep his emotions in control. That made us even more destitute, spending his last dollars on booze as he did. <br>" +
                    '<br>' +
                    ' And he took his anger out on us kids sometimes, by beating us. I grew up in a spiral of hate, violence and despair. Fun, right? ',
                );
              }
              text(' ');
            }
            text(' ');
            if (t.backg === 2) {
              html(
                "My parents were…. Well, as parents are in the outskirts. Father was tough, gave us beatings when he thought we'd deserved it, my mom was occupied with chores, but at least gave us comfort if our butts hurt too much. <br>" +
                  '<br>' +
                  " It was tough growing up, but I guess it's a relatively normal state out there where I come from. ",
              );
            }
            text(' ');
            if (t.backg === 3) {
              html(
                'Hmm… Okay. Well, I\'m proud of my father. He gave me a beating every now and then, even beat me for no reason, to train me in the arts of war. Which he did properly, forming me into the girl I am today. He said to me, "the only pussy I wanna see in you, girl, is the thing between your legs".  <br>' +
                  '<br>' +
                  ' Haha, yeah. it was his devout passion to beat the pussy out of his kids. He used that word a lot. It was kinda awkward when I became older.',
              );
            }
            text(' ');
            if (t.backg === 4) {
              text(
                'My parents were both very busy with our shop. And my dad suffered from severe stress. Sleepless nights, depression… irritation. He let it out on us kids sometimes. I\'ve gone through many spanking sessions when he had his "down periods" as mother used to call them. Only times he was fun to be around was when he was drunk. In those occasions, his stress went away and we could catch a glimpse of the man he really was, behind all that depression and exhaustion.  ',
              );
            }
            text(' ');
            if (t.backg === 5) {
              text(
                'Ehm. Okay. Well, my father, he was a prominent member of the local society where I used to live. He owned ten cows, two whore… I mean horses, and an outhouse full of chickens. In all that wealth, there was very little love, unfortunately. He demanded too much of us. At the age of twelve, he wanted me to act as a proper woman, no games, no toys, no bad behavior. But… I was still a child. I couldn’t live up to his unrealistic standards. He beat me for that. Several times. It was… not a good experience for a kid at that age.',
              );
            }
            text(' ');
            if (t.backg === 6) {
              html(
                'Hmm… Okay. My father had very little time for us kids, running his business and all. He stepped in when one of us needed a punishment or if we were too loud. I remember him as a distant, dark figure that we grew up to fear. <br>' +
                  '<br>' +
                  ' Our mom was better, but she was also very occupied with other stuff. My other siblings were a true life saver. ',
              );
            }
            text(' ');
            if (t.backg === 7) {
              text(
                "Ah. Sure. Growing up in a high-class society might look fancy. With three-story homes, horse carriages, going to Amber Mall every Saturday. But all was just a façade if we're talking about my life. Both my parents, especially my father, was very distant and very demanding. We got our share of beatings if we didn’t behave properly. Sometimes he'd punish us in more sinister ways. Like forcing us girls to sit with tightly bound ropes around our waists at dinner. If one of us would whimper, we'd get a spanking as dessert instead of crème brûlée. It was sooooo fun growing up.",
              );
            }
            text(' ');
            if (t.backg === 8) {
              html(
                'My parents? Oh. I don’t think very much of them anymore. Not after my first marriage. The same marriage that made me end up here. <br>' +
                  '<br>' +
                  " My father was distant. Abusive. Preparing me for a life of servitude. And look how right he was… (long silence). Well. That's him. I don’t wanna talk about it. Hope you can accept that, ",
              );
              show(s.callname, '$callname');
              text('. ');
            }
            text(' ');
            if (t.backg === 9) {
              text(
                "Well, what can I say? My father was a pure militarist. The military in New Eden is really strict, you know. Based on old tribal laws and customs. Our kind was reshaped in the jungles centuries ago and there exists this primitive fire within all of us. Especially my father. He was abusive - that's all I can say. He never sexually assaulted me but some stuff he did was really… improper to do on a twelve-year-old girl. ",
              );
            }
            text(' ');
            if (t.backg === 10) {
              html(
                'Haha… Well… In addition to selling me as a slave? Fuck… Hmm. Yeah. Growing up with him was not easy. That asshole abused me in many different ways. Nothing purely sexual even if his hands could linger a long time on my naked buttocks after a spanking session. <br>' +
                  "<br> That's all I have to say. I don’t wanna think or talk about him. I hope you can accept that. ",
              );
            }
            text(' ');
            if (t.backg === 11) {
              text(
                "My father was… an abusive man. A depressed sadist that took out his anger on my mother and his children. He never raped me, as he did with my older sister once, Moons protect her, but the number of spankings and slaps across my face amount to hundreds. I had a really hard time growing up. Let's leave to that.",
              );
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back1 === 4) {
        text(' ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.backg === 1) {
            if (t.ur === true) {
              text(
                'I have very few memories of him… Of his personality at least. It was such a long time ago I took to the streets. I remember how he could be really angry when things didn’t go his way. I guess… That comes from having constant failure written over your forehead.',
              );
            } else {
              text(
                "My dad? Well, I never had any good relationship with him when I was a child. He had his stuff to take care of. The only thing I really felt from him was his hand slapping my cute face when I'd done something bad.",
              );
            }
          }
          text(' ');
          if (t.backg === 2) {
            text(
              "Ehm… My father was a busy man, working and toiling all day, while mother was home in the household, caring for the chickens. Dad's responsibility was to bring in hard coin, protect his family and spank our butts if we'd done something really bad. I have nothing else to say, really. Mother was okay, most of the times.",
            );
          }
          text(' ');
          if (t.backg === 3) {
            text(
              " My father? Ehm… I never had a good relationship with him when I was younger. He slapped me when I'd done something wrong but he didn’t abuse me or anything. Dad… he… never knew how to express real love. Probably comes from that asshole of a grandfather he had. And from being a warrior.",
            );
          }
          text(' ');
          if (t.backg === 4) {
            text(
              'Oh. My dad? He was a proud man, carrying his profession with dignity across the city streets. Too bad he showed very little pride over his kids. I remember how he called us useless and halfwits when we were too slow helping him in the workshop. He slapped me a couple of times, but nothing that left any… marks. It was worse with my sister, however. He always had a reason to spank her bony ass.',
            );
          }
          text(' ');
          if (t.backg === 5) {
            text(
              'My father? Well… He wasn’t good dad material, if you know what I mean. He never abused me physically, like some men do to their daughters. He kept his raging sexual desires to the local whorehouse in the village where we used to live. God… I remember how he had to pay the matriarch penalty money so many times for leaving girls with bruises and sore throats. But he was wealthy… So he could take it.',
            );
          }
          text(' ');
          if (t.backg === 6) {
            text(
              'Oh, my proud, wealthy father? He cared more about money than he did for his children. He was always busy, either in his office or in his profession – getting more gold, so he could spend them on fine wines and good, female company. I don’t know how many times my mother said "He\'s in Dockgrave, dear", when I asked where he was as a child. ',
            );
          }
          text(' ');
          if (t.backg === 7) {
            text('My esteemed father? Sir ');
            show(t.lastname, '_lastname');
            text(
              "? Hah. He never had time to care for his kids. That was the nanny's job. He was too busy spreading the good name of our house, attending parties and prancing around inside the palace to gain more benefits. He did cane my ass a couple of times when I was around twelve or so, trying to free myself from my parent's social bondage. Other than that… he was as most noblemen are in terms of their fatherhood.",
            );
          }
          text(' ');
          if (t.backg === 8) {
            text(
              "My… My father? That was such a long time ago, long before I met my husband. I ended all contact with him when I was ten or so… He was a drunkard. He loved to taste a good bottle of wine better than sitting with his child in his lap. I have no fond memories, I'm afraid.",
            );
          }
          text(' ');
          if (t.backg === 9) {
            text(
              "Oh, my commander father? He never spent much time with me. New Eden militia men are always busy with other stuff, leaving no time for the family part. When he did occasionally dine with us, it wasn’t pleasant at all. He'd often get drunk, play these stupid sadistic games with us and never bothered to show love or affection. ",
            );
          }
          text(' ');
          if (t.backg === 10) {
            text(
              "My asshole of a father? Why do you bring him up? He sold me as a slave, to be abused by any common man! … Well. Even before all this happened, he wasn’t a good dad. No. He could slap and spank me if I did something that was not up to his standards. I guess I'm experiencing the final spanking right now – that'll last for fifteen to twenty five years, unless you release me. ",
            );
          }
          text(' ');
          if (t.backg === 11) {
            text(
              'Oh… My dad. Why do you bring him up? He wasn’t a good father. I had a nanny that saved me, thank the Moons, and she was more father and mother combined than my real parents; showing me at least some form of real affection. I saw my parents as tormentors when I was really young, desperately longing back to the embrace of my wetnurse when they "spent time" with me.',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back1 === 5 || t.back1 === 6) {
        text('  ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.backg === 1) {
            text('  ');
            if (t.ur === true) {
              text(
                "Haha… What kind of question is that? I'm an urchin, my parents weren’t exactly parent material. Dad never abused me or anything, not that I remember, and mom is… just a bleak memory. They never cared for me. Ever.",
              );
            }
            text('  ');
            if (t.poorp === true) {
              text(
                "Dad was… Very distant. He had our cottage and his work to care for. I… I remember how he… sometimes cared for us – that we were properly fed and everything but he never invested any love. That was mother's job. Unfortunately, she was never there for us either. ",
              );
              if (t.back3 >= 5) {
                text('Her best friend was the bottle… Not us kids.');
              }
            }
            text('  ');
            if (t.hunt === true) {
              text(
                "What can I say? They were hunters which means they're away a lot. In fact, sometimes they left us with relatives and were gone for months so I can't say they affected my childhood very much. ",
              );
              if (t.back3 >= 7) {
                text(
                  'I remember this one time how my little brother cried when mom and dad returned after a two-month pelt tour. He didn’t cry because he missed them. He cried because he didn’t recognize them.',
                );
              }
            }
            text('  ');
          }
          text(' ');
          if (t.backg === 2) {
            text(
              'Mom and dad were both proud workers tending to their "profession" with full dedication. That didn’t leave much left for us kids. We grew up with nannies and ourselves. At least I had my bigger sister. That\'s something.',
            );
          }
          text(' ');
          if (t.backg === 3) {
            text(
              'My father? He was a great warrior. … Was he great dad? Nah. Didn’t exactly have the time for that. And again, I don’t blame him. I remember the good old man with pride. And, ehm… Mom wasn’t better. She was mostly whoring around when dad was away or occupied herself with drugs. Not heavy drugs, mind you, just the coca and weed.',
            );
          }
          text(' ');
          if (t.backg === 4) {
            text(
              'Hmm… My father? Well, he was a proud businessman and didn’t have time for us kids. He left that to our nanny. In fact, mother didn’t spend very much time with us either – she had her chores as a rich bourgeoise and co-worker with my dad. ',
            );
          }
          text(' ');
          if (t.backg === 5) {
            html(
              'Well, ehm… My father was a distant man. He was really old school. Very… feudal. Kids were there to be married off or sent to schools. Caring for them was up to our nannies. That also goes for my mother who were a traveling Herald, sometimes away for weeks. I actually missed our nanny more than my mother when she was away. <br>' +
                '<br>They never abused me or anything… They were just… never there.',
            );
          }
          text(' ');
          if (t.backg === 6) {
            text(
              "Well… My parents belonged to the upper-class of Ikaanos, with projects and commitments that didn’t leave much rooms for their kids. Fortunately, we had a nanny who cared for us a lot. She was the best… I can't say I feared my parents. They were never abusive. I just… My memory of them is like of a black-and-white photo. Distant. Unpersonal.",
            );
          }
          text(' ');
          if (t.backg === 7) {
            html(
              "Ehm… Well, my father was just like you'd expect from a nobleman. Occupied with his own stuff. Always away or meeting other noblemen in the cigar room upstairs. We kids were banned from going there, with the threat of corporal punishment if we'd get caught eavesdropping. <br>" +
                '<br>' +
                ' Mom wasn’t very different. She had her friends and other commitments to care for. We were displayed of course, we kids, sitting with fancy clothes at richly decorated tables, smiling like good little girls and boys. <br>' +
                '<br>(Sigh) Yeah. That was really fun for a ten-year-old.  ',
            );
          }
          text(' ');
          if (t.backg === 8) {
            text(
              "M… My dad? I can't say I think very much about him. He was a distant man, always occupied with other things, never caring for his daughter. … Same with my mother. She was always so cold. Didn’t allow me to cry when something bad had happened. … I have nothing more to say really.",
            );
          }
          text(' ');
          if (t.backg === 9) {
            text(
              "My parents? Hmm… Father was a busy man, never home. To me, he was just like any other person you'd meet over dinner. I had no… emotional connections to him at all. He was more invested in my brother, really. And the same goes for my mom. She was also a distant character who refused to let me in… There were never any true love in our home.",
            );
          }
          text(' ');
          if (t.backg === 10) {
            text(
              'What the hell? Do we have to talk about him? Alright… He was… always distant before doing this psycho thing with the slave market so I guess I had it coming. Something snapped inside that asshole-of-a-brain he had and. Sorry. Just talking about him makes me mad. ',
            );
            if (t.masterlove >= 70) {
              html('<br><br>At least one good thing come out of it. I met you (smile).');
            }
          }
          text(' ');
          if (t.backg === 11) {
            text(
              'My father? Ehm. Okay. I didn’t have any connection to him really. He was a distant man, troubled by his own inner demons. Dad wasn’t… evil… or bad in any way. He was just never there. My mom was of the same caliber. Never cared. Always distant. She smoked and drank wine instead of reading stories or playing games with us kids.',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back1 === 7) {
        text('  ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.backg === 1) {
            text('  ');
            if (t.ur === true) {
              text(
                'I… I remember… some foggy parts of my childhood. Before everything went downhill. My dad… he was a good man actually, before losing it. I remember how he played with me for hours sometimes… How he taught me to fight with a dagger… scavenge the lands… Yeah. But I was like seven or eight… Such a long time ago.',
              );
            }
            text('  ');
            if (t.poorp === true) {
              html(
                'Oh… My dad. He was a good man, despite living under such deplorable conditions. A proud man who never touched or hit us kids. Sometimes he even did homeschooling sessions to better prepare us for the outside world. <br>' +
                  '<br>' +
                  ' Mother, on the other hand… She was a troubled woman. Screaming, accusing dad for a lot of stupid, made-up stuff. I think she was mentally ill.  ',
              );
            }
            text('  ');
            if (t.hunt === true) {
              text(
                "Dad..? He was a decent man. And a good father. Almost too kind for the hard life he lived. Mother took advantage of his kindness and slept with other men. She was actually a real bitch, if I'm allowed to be honest here.  ",
              );
              if (t.back3 >= 5) {
                html(
                  '<br><br>' +
                    ' Dad taught me everything I know about hunting and comforted me when I felt sad. Moons… I miss him. ',
                );
              }
              text(' ');
            }
            text('  ');
          }
          text(' ');
          if (t.backg === 2) {
            text(
              'Oh. My father? He was a kind man who always cared for us children. And that was fortunate for us as mother had… a very deranged mind. Ehm, she actually had this mental illness, as professors call it; something I noticed when I grew older. The doctor could lock her up for weeks in a special room upstairs, especially when she refused to take his powder. So… one could say I grew up in a pretty… odd household.',
            );
          }
          text(' ');
          if (t.backg === 3) {
            text(
              'My father? He… He was a great man who cared for his offspring. He always said he loved me and called me his "warrior princess". Ahh. It was good times growing up with him. ',
            );
            if (t.back3 <= 5) {
              text(
                'I even wanted to marry him when I was around ten years old. He was my greatest idol. I begged him to take me as his wife but he just lauged. As he always did, and gave me a warm, fatherly hug.',
              );
            } else {
              text('Father was also a very funny man who always made me laugh. ');
            }
            text(' God, I miss him… ');
          }
          text(' ');
          if (t.backg === 4) {
            text(
              "Ah… My father. Thinking about him creates this warm, fuzzy feeling inside me. He was a great man who always cared for me, despite being such a busy townsman. Unfortunately, I can't say the same about my mother. She was… distant… Sickly. She spent months down in Fort Ablois, bathing in the hot springs there, saying it was good for her skin or something. … I think she had an affair. ",
            );
          }
          text(' ');
          if (t.backg === 5) {
            html(
              'Oh, dad? Wow… he was… a very special man. So generous. So warm. Always cared for me. I miss him so much.<br>' +
                '<br>' +
                "Mom on the other hand. Nah. She was a real bitch. I was so sad she acted the way she did… But… I'm over that now. … Mother wasn’t really right in the head, accusing father of all sorts of stuff, tormenting his mind with her destructiveness. Father only sticked with mom because of us, his kids. He never stopped believing we could become a happy family one day.",
            );
          }
          text(' ');
          if (t.backg === 6) {
            html(
              'Well… my dad was a really good man. He cared for me and taught me everything I know today about science. He used to teach me through all these wonderful games and treasure hunts… He was so… imaginative. I miss him really, really much. <br>' +
                '<br>' +
                ' Mother, on the other hand, was a… difficult person. She… had all these strange ideas and… never really bothered with us children. The only motherly love we felt came from our nanny, which she threw out because she thought dad had an affair with her. ',
            );
          }
          text(' ');
          if (t.backg === 7) {
            text('My father, Sir ');
            show(t.last, '_last');
            html(
              ', he… ehm, wasn’t like other noblemen. He always had time for us kids and allowed us to participate in meetings. He even liked playing with us kids more than doing his commitments. We could spend hours out in the labyrinth on the backside of our house or racing down the streets with a carriage. Oh. Sweet memories. <br>' +
                '<br> I remember how mom was jealous of all that. She even tried to destroy our relationship.  ',
            );
            if (t.back3 <= 3) {
              text(
                ' Fortunately, father saw through it and eventually shipped her off to the university in Lake City. ',
              );
            }
            text(' ');
            if (t.back3 === 4) {
              text(
                'Fortunately, father never cared about it. He sort of created this bubble around us kids, in which we always felt safe.',
              );
            }
            text(' ');
            if (t.back3 === 5) {
              text('Fortunately, father was wise enough to foresee her actions and it never hurt us kids in any way.');
            }
            text(' ');
            if (t.back3 === 6) {
              text('It was good father was such an intelligent man and foresaw her actions in time. ');
            }
            text(' ');
            if (t.back3 >= 7) {
              text(
                'One time, when father was away, she even made up this stupid story about stealing from his office. Thankfully, dad saw through her charade and didn’t accuse us of it.',
              );
            }
            text('  ');
          }
          text(' ');
          if (t.backg === 8) {
            text(
              'My dad? Such a long time ago… Well. I remember him as a decent man. Too kind for this world. Mother took advantage of that. He was her… toy and money purse. My mother is the opposite of what I am today… I despised her so much. For what she did to my father. ',
            );
          }
          text(' ');
          if (t.backg === 9) {
            text(
              "My dad? Well, he was a very special man. A commander and warrior in spirit, but a kind and loving father in heart. Haha. Sound cheesy but it's the truth. He was a great pillar that I could lean on. I was even… secretly in love with him when I was about 12 or so. ",
            );
            if (t.back3 <= 5) {
              text("You should've seen him. He was so… dashing and tall.");
            }
            html(
              '<br><br>' +
                ' My mom was… okay, I guess, but very distant. Lost in the shadows of the great man she had married. ',
            );
          }
          text(' ');
          if (t.backg === 11) {
            html(
              'Oh, father? I could tell you so many stories about him. A great man that was also a fantastic father. He taught me so much when I was growing up and made all these cool games and treasure hunts to prepare my mind for the real world. <br>' +
                '<br>' +
                ' My mom was also a good woman… But… Maybe not a good mother. She was sickly and spent weeks at Virax springs or other places where her troubled mind could get some rest. ',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back1 === 8) {
        text('  ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.backg === 1) {
            text('  ');
            if (t.ur === true) {
              text(
                "I'll not mention my father. Okay. He's not worth it. An abusive asshole that deserved the fate our Moons gave him. My mom, on the other hand. She had such a pure soul. A fantastic woman trapped in the worst kind of destitution. … She loved us kids… more than anything on the whole world. I really, really miss her.",
              );
            }
            text('  ');
            if (t.poorp === true) {
              html(
                'Ehm… Please. My dad was an abusive man. Just thinking about him makes my butt hurt. I can still feel his hands there if I concentrate hard enough.<br>' +
                  '<br>' +
                  "Mother on the other hand. She was a great woman. So… kind and loving, always caring for us kids, making sure we were clean and fed. When there was no food, she'd sing songs to us and tell stories with happy endings. Oh, Moons. I loved her so much.",
              );
            }
            text('  ');
            if (t.hunt === true) {
              text(
                'My… ehm, father, or whatever you should call it, wasn’t really a good man. He never cared for me. Never. Good thing I had such a good mother who gave me all the love I needed to feel safe and strong. I have so much to thank her for.',
              );
            }
            text('  ');
          }
          text(' ');
          if (t.backg === 2) {
            text(
              "Ehm… What can I say? My mother was a good woman but dad… he wasn’t really… there for us. Occupied with the village, meeting other villages in the ale house. Coming home late… Sometimes I think he never wanted a family. He'd be more at home as a lonely city-dweller with friends and whores to tend to his sexual needs.",
            );
          }
          text(' ');
          if (t.backg === 3) {
            text(
              "I… Ehm, guess I grew up in a rather normal warrior's household. Father was an Alpha, mother a caretaker. She always made sure we were properly fed and had clothes while papa was this distant character that you only feared – never loved or associated with something… pleasant. Yeah. That pretty much sums it up.",
            );
          }
          text(' ');
          if (t.backg === 4) {
            text(
              "Dad? Ehm… He was a distant character, always out traveling or at late meetings meaning we'd only see him at 5 am when everyone got up in the morning. He had the family business to attend to. So… Can't blame him. Mother on the other hand was a sweet woman. Yeah. Many fond memories of her.",
            );
          }
          text(' ');
          if (t.backg === 5) {
            html(
              'Ahh… Ehh… Don’t know what to say about him really. He was… distant. Always busy. Sometimes he could show care, I guess, but I never really got to knew him before he died. <br>' +
                '<br>' +
                'My mother was a kind spirit, however. She gave us the love and attention we needed. I miss her… A lot.',
            );
          }
          text(' ');
          if (t.backg === 6) {
            html(
              'I… guess I grew up in a pretty normal household with a father that was always busy and a mother that took care of things at home, even if father had engaged her in the family business as well.<br>' +
                '<br>' +
                'Despite all the late nights and heavy obligations, she never lacked in her love towards us kids. Yeah. She was a kind spirit, completely devoted to her childen. Real mother material.',
            );
          }
          text(' ');
          if (t.backg === 7) {
            html(
              "Oh, dad? He was like any common nobleman. Busy. Strict. Distant. Nothing really worth mentioning if we're talking purely about my relationship toward him. <br>" +
                '<br>' +
                ' Mother, on the other hand. She came from a simpler family originally. That showed in the way she cared for us. It was so simple… Only love and affection. She was exactly what we needed growing up in that cold, sterile world of long corridors, great halls and strict behavioral codes. ',
            );
          }
          text(' ');
          if (t.backg === 8) {
            text(
              "Oh… Him? I don’t remember much from my childhood in regards to fatherly interactions. He was a distant man who never seemed to care for me. I'm so happy I had my mother growing up. She was always there for me, as comfort, guide and protector. Too bad I lost her so early…",
            );
          }
          text(' ');
          if (t.backg === 9) {
            text(
              "I… I guess he was a pretty traditional man. Ehm, always busy with his work. I can't blame him for that, due to the war and everything. … Mother on the other hand! She was a kind spirit who always cared for me and my sisters and brothers. I remember how she sang songs of New Eden's freedom to make us fall asleep, causing us to dream of heroes and victory parades drowning in rose petals. Haha… I miss her so much.",
            );
          }
          text(' ');
          if (t.backg === 11) {
            html(
              "Oh, my dad? Ehm… He was busy with his profession and everything surrounding it, as well as his proud and never-ending commitment toward his brothers. I can't really comment on how he was. Not an abuser… Just distant.<br>" +
                '<br>' +
                ' Mom, on the other hand… Wow. She was a kind woman. I loved her so much. She gave me comfort, safety and happiness. I owe her for that…',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back1 === 9 || t.back1 === 10) {
        text('  ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.backg === 1) {
            text('  ');
            if (t.ur === true) {
              text(
                "Ehm… My parents? They were the most distant duo of child-breeders on Raana. At least that's what I remember before I became a street kid. They were away, always, scavenging, partying… Never caring very much for their kids. One time we were alone for two weeks. Good thing my bigger sister took some form of responsibility, otherwise we hadn’t been alive today.",
              );
            }
            text('  ');
            if (t.poorp === true) {
              text(
                "Ehm… Yeah. That's complicated. My parents were… pretty busy. Considering they were managing a household on the verge of collapse, for two decades, I can't say I blame them. ",
              );
              if (t.back3 <= 3) {
                text('We were many kids, though, so at least we had each other.');
              }
              text(' ');
            }
            text('  ');
            if (t.hunt === true) {
              text(
                "I… I don’t know what there is to say, really. I'm a hunter's daughter. We lived… differently than how you do here in Ikaanos. My mother and father raised me as much as any other member of our clan did. ",
              );
            }
            text('  ');
          }
          text(' ');
          if (t.backg === 2) {
            text(
              " Hmm… Okay. Well, my dad, and my mom, they were, ehm, rather cold in their ways. I've thought about it a lot lately and I never got the attention I might've needed as a young child. It's sad, I guess. But hey, it could be a lot worse.  ",
            );
          }
          text(' ');
          if (t.backg === 3) {
            text(
              ' Eh? My father was a warrior and my mom acted as his support troop. They didn’t have much time left for their kids. Fortunately, I had others that raised me. Nanny, grandma and ',
            );
            if (t.back3 === 1) {
              text('my older sister.');
            }
            text(' ');
            if (t.back3 === 2) {
              text('Lars Halmstrom. A great coach that used to hang with us.');
            }
            text(' ');
            if (t.back3 === 3) {
              text('my older brother.');
            }
            text(' ');
            if (t.back3 === 4) {
              text('my twin brother, who unfortunately died when we were twelve or thirteen.');
            }
            text(' ');
            if (t.back3 === 5) {
              text('my older sister. She was such a charm.');
            }
            text(' ');
            if (t.back3 === 6) {
              text('"The coach". Sure, he liked to hug us young girls a bit… ehm, too much, but he was always nice.');
            }
            text(' ');
            if (t.back3 === 7) {
              text('my dear uncle. ');
              if (t.back5 >= 8) {
                text('My, ehm, late uncle, unfortunately. He was more of a father to me than my own dad.');
              }
            }
            text(' ');
            if (t.back3 === 8) {
              text('kiddie-fiddler Joe. ');
              if (t.back5 <= 5) {
                text('Yeah. A weird name but he was a good, kind man.');
              }
              if (t.back5 >= 9) {
                text('And, ehm, "fiddler" is a raider slang for playing soccer. It doesn’t mean anything physical.');
              }
            }
            text(' ');
            if (t.back3 >= 9) {
              text('my cousins.');
            }
            text(' ');
          }
          text(' ');
          if (t.backg === 4) {
            text(
              "Hmmm. There's nothing to say, really. I had two workaholics as parents and they never cared for me very much. Sure, I sat at dinners and mother dressed me up in fancy wrap dresses and everything but there were never any real shows of affection.",
            );
          }
          text(' ');
          if (t.backg === 5) {
            text(
              'Dad? Ehm… He had our farmlands to administrate. That include peasants, maids, livestock and a set of fine whor… horses. There was never any time for me, or my siblings. In fact, the same goes for my mother. She was always by his side or out doing her stuff – scolding peasant lassies or going into town purchasing new dresses. ',
            );
            if (t.back3 <= 3) {
              text('She always saw herself as a noblewoman, just because we owned hundreds of acres of land.');
            }
          }
          text(' ');
          if (t.backg === 6) {
            text(' ');
            if (t.back3 <= 3) {
              text(
                ' Oh… Ehm… Do you really believe my parents had time for me? They were always busy with their stuff, expanding their "empire", if you know what I mean; making new contacts, gathering information. When I grew up, I actually called our nanny "mommy" more often than my real mother.',
              );
            }
            text(' ');
            if (t.back3 === 4) {
              text(
                'Oh. Don’t wanna discuss it. They never had any time for me, always obsessed with getting new "merchandise" to expand their empire; not in a literal way but you hopefully get what I\'m saying. I grew up with my friend, nanny and my older sister. Those are my real family. ',
              );
              if (t.back3 === 1) {
                text('Too bad nanny perished in that carriage accident…');
              }
            }
            text(' ');
            if (t.back3 === 5) {
              html(
                'Haha. Dear father? He was a sorry excuse of a dad. Never had time for me at all, always busy with his "empire", as he called it. … Unfortunately, the same goes for my mother who never invested anything in us children, other than fancy clothes for dinners and teaching us not to cry if we were upset, got hurt or felt lonely. <br>' +
                  '<br> The perfect Ikaanian family, right?',
              );
            }
            text(' ');
            if (t.back3 === 6) {
              text(
                'Haha. My parents? They were never any real parents. Okay, they didn’t abuse me, or tortured me or anything but they were never good childbearer material. I think they got me just for the status. Like a… fancy decoration or something. Dressing me up, sighing as soon as I didn’t perform like a perfect little girl at home or over at dinners. Ah… I have so many bad memories… Don’t wanna discuss it.',
              );
            }
            text(' ');
            if (t.back3 >= 7) {
              if (t.slaver === true) {
                html(
                  'My dad? He was busy fuck-testing his new slaves. Never had any time for a rebellious daughter who he couldn’t tame on the rack. Haha. Yeah, I had a really nice childhood. <br>' +
                    '<br>' +
                    ' My mother was… distant as well. I think… I don’t have any proof, but I think she was once one of his slaves, molded into obedience, with broken Willpower. She never spoke up or knew how to show love. She was just there as waste, since she was our mother. Fully committed to her Master; that is, my father.',
                );
              } else {
                text(
                  'Ehm… What can I say? They were very distant, unkind, unloving. Yeah. I had a terrible childhood, even if they never abused my physically, except a slap or two, and a yearly spanking. Fortunately, I had my nanny. She saved me.',
                );
              }
            }
            text(' ');
          }
          text(' ');
          if (t.backg === 7) {
            text(
              'I grew up mostly alone. They were no sadists or anything, just… proud noble folks who left the childraising to household slaves. I got along nicely with a couple of them… Way more than how I felt for my real parents.',
            );
          }
          text(' ');
          if (t.backg === 8) {
            html(
              'My parents… My dad… Well, he was kinda like my ex-husband. Very strict. Didn’t allow any discrepancies or lazy behavior. <br>' +
                '<br>' +
                'Fortunately, they were away a lot and it could take months before I saw them again. Sometimes, when I was younger, I remember how I almost forgot about them.',
            );
          }
          text(' ');
          if (t.backg === 9) {
            text(
              'They were away lot. Especially dad. He was really occupied with his military stuff so I saw more of our household slaves than I did my parents.',
            );
          }
          text(' ');
          if (t.backg === 11) {
            html(
              "Oh… Well, I can't say I remember much about them in my early years. Parents were away almost all the time. I spent most of my childhood together with other relatives.<br>" +
                '<br>I was practically an urchin. ',
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back1 === 11) {
        text('  ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.backg === 1) {
            text('  ');
            if (t.ur === true) {
              html(
                'From what I remember… I had pretty decent parents. They were… always funny to be around and I remember a lot of… happiness before I ended out on the streets. <br>' +
                  '<br>' +
                  " That is the most painful part of my life in fact. Knowing that I could've made it. Fuck… (sobbing) I don’t want to talk about it. ",
              );
            }
            text('  ');
            if (t.poorp === true) {
              html(
                'I had a pretty normal childhood. Dad was a good father, mother was loving, most of the times, even if both could be… very occupied and sometimes distraught and "low" due to our poverty. <br>' +
                  '<br> Nothing more to say, really. ',
              );
            }
            text('  ');
            if (t.hunt === true) {
              text(
                'My father? He was okay, I guess. And my mother. They were away a lot during their hunting trips but always found time for us kids, teaching us how to survive in the woods, how to skin pelts and how to trap wrool cats. I remember having a pretty fun childhood.',
              );
            }
            text('  ');
          }
          text(' ');
          if (t.backg === 2) {
            text(
              'Dad? He was okay. I have many happy memories from our farm. Mom was always at home, baking, tending to the chickens and out working our big garden. Dad used to tell interesting stories when he returned at night, sitting with his pipe in the kitchen, me on his lap and mom making his evening tea. Oh… I miss those times.',
            );
          }
          text(' ');
          if (t.backg === 3) {
            html(
              'My father...he had a fire in him, a burning rage against this messed up world, but with me? He was different. Taught me how to fix broken tech, stories of old Earth, kept me grounded. Made me promise never to lose hope. <br>' +
                '<br>' +
                "My mother, she had her moments. Rough on the outside, but she loved fiercely. They might've been warriors, but they were my rock.",
            );
          }
          text(' ');
          if (t.backg === 4) {
            text('merchant');
          }
          text(' ');
          if (t.backg === 5) {
            text('Rich farmers');
          }
          text(' ');
          if (t.backg === 6) {
            text('Science rich parents ');
            if (t.back3 <= 3) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 4) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 5) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 6) {
              text('cc');
            }
            text(' ');
            if (t.back3 >= 7) {
              if (t.slaver === true) {
                text('xx');
              } else {
                text('xxx');
              }
            }
            text(' ');
          }
          text(' ');
          if (t.backg === 7) {
            text('noble ');
            if (t.back3 <= 3) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 4) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 5) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 6) {
              text('cc');
            }
            text(' ');
            if (t.back3 >= 7) {
              text('cc');
            }
            text(' ');
          }
          text(' ');
          if (t.backg === 8) {
            text('Wife sold by husband');
          }
          text(' ');
          if (t.backg === 9) {
            text('Borderwars commanders');
          }
          text(' ');
          if (t.backg === 10) {
            text('Rich father sold daughter');
          }
          text(' ');
          if (t.backg === 11) {
            text('Bad business');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back1 === 12) {
        text('Normal parents (variant 2) ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.backg === 1) {
            text('  ');
            if (t.ur === true) {
              text("I'he r.");
            }
            text('  ');
            if (t.poorp === true) {
              text(' much.');
            }
            text('  ');
            if (t.hunt === true) {
              text('her.');
            }
            text('  ');
          }
          text(' ');
          if (t.backg === 2) {
            text('well-off farmers');
          }
          text(' ');
          if (t.backg === 3) {
            text('warrior');
          }
          text(' ');
          if (t.backg === 4) {
            text('merchant');
          }
          text(' ');
          if (t.backg === 5) {
            text('Rich farmers');
          }
          text(' ');
          if (t.backg === 6) {
            text('Science rich parents ');
            if (t.back3 <= 3) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 4) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 5) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 6) {
              text('cc');
            }
            text(' ');
            if (t.back3 >= 7) {
              if (t.slaver === true) {
                text('xx');
              } else {
                text('xxx');
              }
            }
            text(' ');
          }
          text(' ');
          if (t.backg === 7) {
            text('noble ');
            if (t.back3 <= 3) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 4) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 5) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 6) {
              text('cc');
            }
            text(' ');
            if (t.back3 >= 7) {
              text('cc');
            }
            text(' ');
          }
          text(' ');
          if (t.backg === 8) {
            text('Wife sold by husband');
          }
          text(' ');
          if (t.backg === 9) {
            text('Borderwars commanders');
          }
          text(' ');
          if (t.backg === 10) {
            text('Rich father sold daughter');
          }
          text(' ');
          if (t.backg === 11) {
            text('Bad business');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back1 === 13) {
        text('Normal parents (variant 3) ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.backg === 1) {
            text('  ');
            if (t.ur === true) {
              text('WIP');
            }
            text('  ');
            if (t.poorp === true) {
              text(' much.');
            }
            text('  ');
            if (t.hunt === true) {
              text('her.');
            }
            text('  ');
          }
          text(' ');
          if (t.backg === 2) {
            text('well-off farmers');
          }
          text(' ');
          if (t.backg === 3) {
            text('warrior');
          }
          text(' ');
          if (t.backg === 4) {
            text('merchant');
          }
          text(' ');
          if (t.backg === 5) {
            text('Rich farmers');
          }
          text(' ');
          if (t.backg === 6) {
            text('Science rich parents ');
            if (t.back3 <= 3) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 4) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 5) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 6) {
              text('cc');
            }
            text(' ');
            if (t.back3 >= 7) {
              text('cc');
            }
            text(' ');
          }
          text(' ');
          if (t.backg === 7) {
            text('noble ');
            if (t.back3 <= 3) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 4) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 5) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 6) {
              text('cc');
            }
            text(' ');
            if (t.back3 >= 7) {
              text('cc');
            }
            text(' ');
          }
          text(' ');
          if (t.backg === 8) {
            text('Wife sold by husband');
          }
          text(' ');
          if (t.backg === 9) {
            text('Borderwars commanders');
          }
          text(' ');
          if (t.backg === 10) {
            text('Rich father sold daughter');
          }
          text(' ');
          if (t.backg === 11) {
            text('Bad business');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back1 === 14) {
        text('Very loving parents. ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.backg === 1) {
            text('  ');
            if (t.ur === true) {
              text("I'he r.");
            }
            text('  ');
            if (t.poorp === true) {
              text(' much.');
            }
            text('  ');
            if (t.hunt === true) {
              text('her.');
            }
            text('  ');
          }
          text(' ');
          if (t.backg === 2) {
            text('well-off farmers');
          }
          text(' ');
          if (t.backg === 3) {
            text('warrior');
          }
          text(' ');
          if (t.backg === 4) {
            text('merchant');
          }
          text(' ');
          if (t.backg === 5) {
            text('Rich farmers');
          }
          text(' ');
          if (t.backg === 6) {
            text('Science rich parents ');
            if (t.back3 <= 3) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 4) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 5) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 6) {
              text('cc');
            }
            text(' ');
            if (t.back3 >= 7) {
              text('cc');
            }
            text(' ');
          }
          text(' ');
          if (t.backg === 7) {
            text('noble ');
            if (t.back3 <= 3) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 4) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 5) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 6) {
              text('cc');
            }
            text(' ');
            if (t.back3 >= 7) {
              text('cc');
            }
            text(' ');
          }
          text(' ');
          if (t.backg === 8) {
            text('Wife sold by husband');
          }
          text(' ');
          if (t.backg === 9) {
            text('Borderwars commanders');
          }
          text(' ');
          if (t.backg === 10) {
            text('Rich father sold daughter');
          }
          text(' ');
          if (t.backg === 11) {
            text('Bad business');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back1 === 15) {
        text('Very loving parents (variant 2). ');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.backg === 1) {
            text('  ');
            if (t.ur === true) {
              text("I'he r.");
            }
            text('  ');
            if (t.poorp === true) {
              text(' much.');
            }
            text('  ');
            if (t.hunt === true) {
              text('her.');
            }
            text('  ');
          }
          text(' ');
          if (t.backg === 2) {
            text('well-off farmers');
          }
          text(' ');
          if (t.backg === 3) {
            text('warrior');
          }
          text(' ');
          if (t.backg === 4) {
            text('merchant');
          }
          text(' ');
          if (t.backg === 5) {
            text('Rich farmers');
          }
          text(' ');
          if (t.backg === 6) {
            text('Science rich parents ');
            if (t.back3 <= 3) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 4) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 5) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 6) {
              text('cc');
            }
            text(' ');
            if (t.back3 >= 7) {
              text('cc');
            }
            text(' ');
          }
          text(' ');
          if (t.backg === 7) {
            text('noble ');
            if (t.back3 <= 3) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 4) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 5) {
              text('cc');
            }
            text(' ');
            if (t.back3 === 6) {
              text('cc');
            }
            text(' ');
            if (t.back3 >= 7) {
              text('cc');
            }
            text(' ');
          }
          text(' ');
          if (t.backg === 8) {
            text('Wife sold by husband');
          }
          text(' ');
          if (t.backg === 9) {
            text('Borderwars commanders');
          }
          text(' ');
          if (t.backg === 10) {
            text('Rich father sold daughter');
          }
          text(' ');
          if (t.backg === 11) {
            text('Bad business');
          }
          text(' ');
        });
        text(' ');
      }
      text('  ');
    }
    html('<br>');
  }
  text(' ');
  if (t.level === 3) {
    text('  ');
    if (t.girlid === 201) {
      t.spec = 201;
    }
    text(' ');
    if (t.back4 >= 99) {
      t.spec = 1;
    }
    text(' ');
    if (t.parback >= -15 && t.parback <= -2) {
      t.spec = 1;
    }
    text(' ');
    if (t.girlid === 138) {
      t.spec = 138;
    }
    text(' ');
    if (t.parback === -107) {
      t.spec = 107;
    }
    text(' ');
    if (t.girlid === 202) {
      t.spec = 202;
    }
    text(' ');
    if (t.girlid === 204) {
      t.spec = 204;
    }
    text(' ');
    if (t.girlid === 205) {
      t.spec = 205;
    }
    text(' ');
    if (t.girlid === 206) {
      t.spec = 206;
    }
    text(' ');
    if (t.girlid === 207) {
      t.spec = 207;
    }
    text(' ');
    if (t.girlid === 208) {
      t.spec = 208;
    }
    text(' ');
    if (t.girlid === 209) {
      t.spec = 209;
    }
    text(' ');
    if (t.girlid === 211) {
      t.spec = 211;
    }
    text(' ');
    if (t.girlid === 212 && s.ownadora === true) {
      t.spec = 212;
    }
    text(' ');
    if (t.girlid === 213) {
      t.spec = 213;
    }
    text(' ');
    if (t.girlid === 214) {
      t.spec = 214;
    }
    text(' ');
    if (t.girlid === 215) {
      t.spec = 215;
    }
    text(' ');
    if (t.girlid === 217) {
      t.spec = 217;
    }
    text(' ');
    if (t.girlid === 218) {
      t.spec = 218;
    }
    text(' ');
    if (t.girlid === 219) {
      t.spec = 219;
    }
    text(' ');
    if (s.ver >= 10830) {
      if (t.npc.mychild === true) {
        t.spec = 999;
      }
    }
    text(' ');
    if (t.spec >= 1) {
      text(' ');
      if (
        t.spec >= 1 &&
        t.spec <= 200 &&
        t.spec !== 107 &&
        t.spec !== 138 &&
        t.spec !== 100 &&
        t.specblock === undefined
      ) {
        html(
          ' <strong>You:</strong> <em>' +
            'Alright. We know each other pretty well by now. Is it something about your past… or anything, really, that you want to tell me? Got any secrets I should know about?</em>' +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.back5 <= 2) {
          }
          text(' ');
          if (t.back5 === 3) {
            text('2');
          }
          text(' ');
          if (t.back5 === 4) {
            text('3');
          }
          text(' ');
          if (t.back5 === 5) {
            text('4');
          }
          text(' ');
          if (t.back5 === 6) {
            text('5');
          }
          text(' ');
          if (t.back5 === 7) {
            text('6');
          }
          text(' ');
          if (t.back5 >= 8) {
            text('6');
          }
          text(' ');
        });
        text(' ');
        if (t.spec === 199) {
          html('<br><br> captured after combat texts goes here. ');
        }
        text(' ');
      }
      text(' ');
      if (t.spec === 100) {
        html(
          ' <strong>You:</strong> <em>' +
            "That's a sad story. Although not very uncommon in a place like Ikaanos. Anyway, got something interesting to share? Maybe an anecdote or an experience that left a lasting impression?</em>" +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>Yeah. I have something. It still brings me nightmares sometimes…  <br><br>' +
            ' When I was fourteen, I found this old church out in Marston Swamps. Half of it had sunk into the mud, and all my friends said it was cursed, so naturally I decided I had to see what was inside. <br>' +
            '<br>' +
            " I thought I might find something worth selling at Redhaven market. Merchandise, metal, maybe relics. Instead, I found people. They were cultists, I suppose. A dozen of them, maybe more, all wearing these dirty robes and standing around some kind of stone altar. They were chanting, burning things in bowls... I couldn't understand a word of it. <br>" +
            '<br>' +
            ' After a while, I tried to leave quietly, but one of them spotted me. They caught me before I made it outside and threw me into a cage in one of the lower rooms. I was there for two days. <br>' +
            '<br>' +
            ' They barely spoke to me. Just brought water once and kept saying I\'d been "chosen" as their vessel. That word still makes my skin crawl. <br>' +
            '<br>' +
            ' On the second night, there was a storm. Water started pouring through the roof, everyone was running around upstairs, and one of the cage hinges had rusted almost completely through. <br>' +
            '<br> I kicked it until my foot bled and eventually, it broke. <br><br>' +
            " I crawled through a drainage tunnel, spent half the night waist-deep in swamp water and didn't stop moving until sunrise. <br>" +
            '<br>' +
            ' Of course, I never went back, and I stopped exploring abandoned temples alone after that. Almost.</em>' +
            ' ',
        );
      }
      text(' ');
      if (t.spec === 201) {
        html(
          '  <strong>You:</strong> <em>' +
            "Someone as sharp as you doesn't just get caught. What really happened?</em><br><br>",
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          '<em>' +
            " (Long pause) I've asked myself that more times than I can count. It wasn't supposed to happen. I was careful – always careful. <br>" +
            '<br> There was a fire. <br><br>' +
            " It started so suddenly… one moment everything was under control, and the next it was everywhere. Like it wanted to spread. I don't remember striking a match or knocking over a lantern – nothing. There was just… heat, panic… and then flames climbing the walls inside the tavern. <br>" +
            '<br>' +
            " People said I must've done it. Maybe I did… but it didn't feel like a mistake. It felt like something slipped inside me. Like the fire answered to me for a moment, and then turned against me. <br>" +
            '<br>' +
            ' I tried to put it out… I swear I did. But it only grew worse the more I fought it. By the time the guards arrived, there was nothing left to save… and nowhere left for me to run. </em>',
        );
      }
      text(' ');
      if (t.spec === 202) {
        html(' <strong>You:</strong>');
        el('em', {}, () => {
          text('Tell me something, ');
          show(t.girlname, '_girlname');
          text('. What was life like under Haruto Pai?');
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            "Master Haruto? (Pauses) That's... a difficult question. I suppose I should begin by telling you that he wasn't quite the man you probably imagine. He was strict, certainly, and sometimes frightening, but he was also an extraordinary teacher. I learned more from him than I ever did from my instructors back in Hakusan. <br>" +
            '<br>' +
            ' He trained me personally. Not merely as a servant or attendant, but as a warrior. I received better training than most of the soldiers under his command. Swordsmanship, marksmanship, unarmed combat, survival... He believed that a loyal follower should be capable of defending both herself and her master under any circumstances. <br>' +
            '<br>' +
            " And his methods were... demanding, to put it mildly. We would train from sunrise until our bodies could barely endure another movement. Sometimes he'd wake me in the middle of the night and order me to defend myself against him. No warning, no preparation. He said an enemy would never offer me the courtesy of a good night's sleep. (Laughs) I hated those exercises. Once, I became so frustrated that I threw my practice sword at him. He caught it, of course, and knocked me to the ground. <br>" +
            '<br>' +
            ' But he was more than a military commander. Haruto was a spiritual leader, too. A prophet, according to some of his followers. He taught that the Hakusan Empire had lost its way, that our people had abandoned the virtues of our ancestors in favor of decadence and weakness. He believed he had been chosen to restore something that had been lost. We had ceremonies, prayers, long evenings listening to his teachings. Some of his followers worshipped him almost as a living deity. Looking back, I suppose you could call it a cult. At the time, however, it simply felt like belonging to something greater than ourselves. <br>' +
            '<br>' +
            " There were other women in his household, of course. Some were warriors like me, while others served him in different capacities. We weren't all particularly fond of one another, I'm afraid. There was a great deal of competition for his attention and the smallest sign of favoritism could cause weeks of resentment. <br>" +
            '<br>' +
            " I was his favorite. (Smiles) I know how that sounds, but it's true. He trusted me more than the others, took me along on important journeys and occasionally shared his thoughts with me when everyone else had been dismissed. I was terribly proud of that distinction. Perhaps too proud… Life was good, in either case. <br>" +
            '<br>' +
            ' Things changed after the ambush, however. We were traveling with a small group of followers when we came under attack. It happened so quickly that I barely understood what was going on. One moment we were moving along the road, and the next there was gunfire, shouting, and people falling all around us… (Long pause) Several of our companions were killed. Others fled in different directions and we never saw them again. By the time the fighting ended, Master Haruto and I were the only ones still together. We had lost most of our supplies, our equipment and nearly everyone who had accompanied us. <br>' +
            '<br>' +
            ' I expected him to gather the survivors and rebuild our little following but Master had other plans. He became increasingly secretive, speaking less about his teachings and more about enemies, betrayal and the need to remain hidden. We traveled quietly after that, avoiding settlements whenever possible. <br>' +
            '<br>' +
            ' It was a strange time. For the first time since entering his service, I had him almost entirely to myself. No other attendants, no competing disciples, no ceremonies. Just the two of us, traveling through a foreign land where very few people knew who we were. <br>' +
            '<br>' +
            ' And then came the incident with the Skyguard. (Long pause) I remember that day very clearly. We were stopped by a patrol while traveling through one of the outer districts. Their captain was a thoroughly unpleasant man who seemed to take an immediate dislike to us. <br>' +
            '<br>' +
            ' He ordered us to surrender our weapons. We complied, although Master Haruto was visibly furious. Then the soldiers demanded that we remove our clothing so they could search us properly. All of it. Right there, in front of the entire patrol. <br>' +
            '<br>' +
            ' I was humiliated, of course, but Haruto... I had never seen him so angry. He stood perfectly still while the captain mocked his accent and made insulting remarks about Hakusan. I could see his hands trembling, although his expression remained strangely calm. <br>' +
            '<br>' +
            " Then the captain said something about our people being little more than barbarians in expensive clothing. I don't remember his exact words. What I do remember is Haruto suddenly stepping forward. (Short pause) One moment the captain was laughing, and the next he was lying on the ground, dead. Haruto had killed him with one single hit to his throat before any of the soldiers could react. <br>" +
            '<br>' +
            " For a heartbeat, everyone simply stared. Even I was too shocked to move. Then someone shouted, a weapon was raised, and Haruto grabbed my arm and ordered me to run. (Sighs deeply) After that, there could be no question of returning to ordinary life. We had killed a Skyguard officer and the authorities would undoubtedly be searching for us. Haruto said the captain had deserved his fate - perhaps he did, but I knew we'd crossed a line that couldn't easily be undone. <br>" +
            '<br>' +
            ' I sometimes wonder whether that was the beginning of the end. We were already fugitives, but after the Skyguard incident, Haruto seemed to lose whatever patience he still had with the world around him. He became harsher, more suspicious and increasingly convinced that everyone was plotting against him. <br>' +
            '<br>' +
            ' (Deep sigh, smiles) And yet I remained loyal. He was still my master and I had sworn to follow him wherever he went. In Hakusan, such an oath is not something you abandon merely because circumstances become difficult. <br>' +
            '<br>' +
            " Then, of course, we encountered you. And you know very well how that ended. (Smiles sadly) Strange, isn't it? I spent years training to protect Haruto Pai, only to find myself sitting here, telling his story to the very man who defeated him. </em>",
        );
      }
      text(' ');
      if (t.spec === 138) {
        html(
          ' <strong>You:</strong> <em>' +
            "Alright. Doesn't sound like a good upbringing. So… Got any other information or secrets you wish to share?</em>" +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          html(
            " Secrets? Other than my advanced plans on killing you when I first got here (smile)? No, can't say I have. Except I've had a lot of death in my life – had to kill my first man when I was only 14 years old. A tough burden to carry <br>" +
              '<br> Life and death go hand-in-hand it seems, at least in the great story of Mae ',
          );
          show(s.last, '$last');
          html(
            '. <br><br>' +
              " Living with those punks down in Marston wasn't anything glorious either. They used me as their little toy to lure people and steal from them. That's what happened to that bald fellow, Mr. Motte. It wasn't… personal in any way. ",
          );
        });
        text(' ');
      }
      text(' ');
      if (t.spec === 107) {
        html(
          '  <strong>You:</strong><em>' +
            "Okay. Rice. That's a good staple commodity. Very important for Ikaanos. Anything else you want to tell me? Maybe about Duncan?</em>" +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          html(
            ' (Blushing) Oh, well, since we know each other… I guess I can go into "details". Duncan was a very… he was what the "good people" of the Churches would call "perverted". He did things, or wanted to do things, that wasn’t very... By Odin, I don’t know how to explain this in a proper manner. <br>' +
              '<br>' +
              'He was very sexual, telling me to wear revealing clothes, displaying me in front of the others. Of course, Duncan never allowed his crew to touch me. I was his own little "pet". But he never forced himself upon me or anything. He wanted things to be voluntarily – it made him hard, when a submissive girl did as he said. It eventually became pretty advanced, with… plugs, "complicated" positions and roleplays that involved transcending our own characters. It was all very depraved… ',
          );
          if (t.npc.likesadist >= 60) {
            text('But also very, very interesting…');
          }
          html('<br><br> I don’t think you want to hear more.     ');
        });
        text(' ');
      }
      text(' ');
      if (t.spec === 204) {
        html(
          '  <strong>You:</strong> <em>' +
            'So… Now that we know each other… When you "took to the streets" as a child… Why don’t you want to talk about it?</em>' +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        el('em', {}, () => {
          html(
            ' Ah. Yeah. That. Well, okay, I like you and everything so I might as well tell you my… dirty little secret.  <br>' +
              '<br>' +
              " My parents actually threw me out because I've gotten myself involved with a boy they didn’t like. Or a young man. He was older than I, maybe by five years or so. He talked so much about what we would do together when he'd inherit his father's money. His dad was a Spheremaster, bathing in hundreds of millions of dollars. <br>" +
              '<br>' +
              ' After staying at this sod house for a couple of months, things started to… surface. He was not the son of a Spheremaster. He was grooming me to become his "street worker". I was so mad at him and tried to escape, but he caught me and chained me up in the basement saying that I should prepare for my punishment and initiation rite, which was, as he explained it, a 24-hour gangbang session; he and his brothers, with me as their glorified cum dumpster. <br>' +
              '<br>' +
              ' The next day, he came down, telling me that he wanted to try out his "wares" before calling on his friends. Thankfully, I\'d managed to dig up a shard of glass from the dirt and I used it to slit his throat. I was able to get the key from his belt and escape. I ran back to my parents and told them everything but they wouldn’t take me back, fearing that I was wanted for murder. <br>' +
              '<br> I don’t know whom I should hate most. My parents or my ex-boyfriend.   ',
          );
          if (t.npc.likesadist >= 70 && t.npc.masterlove >= 60) {
            html("<br><br> But don’t think I'd turn down a gangbang if you're in it, however (wink).  ");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.spec === 205) {
        html(
          ' <strong>You:</strong> <em>' +
            'Okay, Miss Baltor Hotel (smile). Now that we know each other, why don’t you… tell me your inner secret? See it as a challenge of trust. I can do mine after yours!</em>' +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          " <em>Trust? Yeah. Sure. You're the first person ever that I feel I can actually <strong>" +
            'trust</strong>' +
            ' so if that\'s a kind of "thank you", telling awkward stories, then sure, I can do that. <br><br>' +
            " Not long before I ran away… I … I did the most terrible thing. And it was actually one of the reasons I decided to run away, not just the gray mass of boredom at home. I… I killed the neighbor's son. Jack White. He wasn’t the best of kids, though. One year younger than I, a big-mouth case, thinking he owned the street where we lived, always oppressing the adolescent clique that lived further up the avenue, always terrorizing the senior inhabitants. <br>" +
            '<br>' +
            ' Then, one night, while I was walking home from servicing Mrs. Kaelor, he and his sidekicks showed up and pulled me into a nearby alley. JW, as he was called, named me his princess, saying that he should initiate his new catch into his kingdom right away, in the filthy backstreet belonging to an abandoned bakery. Very princess-like, don’t you think? It was just a way to justify him and his goons raping me. <br>' +
            '<br>' +
            "   I didn’t accept that, however, and pulled a knife, threatening that I should use it if they tried anything. JW was his usual self and laughed, saying that I was no match for him even if I'd had one of the legendary Westside Assault Rifles. When he came at me, I thrusted the blade into his ribcage, to the hilt. It went in surprisingly easy, like cutting into the dirt with a new knife. With blood gushing down from the corners of his mouth, JW's magnificent crew ran away, screaming for their lives.  <br>" +
            '<br>' +
            ' I returned home and began planning my escape. The news was out the next morning but somehow, his crew hadn’t told anyone about me. Guess they felt guilty or something. At least for now. I didn’t stay long enough to find out, however. 40 hours after stabbing JW to death, I was walking the dirt roads leading to the great Metropolis in the distant horizon. <br>' +
            "<br> Now I'm here. Can't say I ever imagined things would turn out the way they did.  </em> ",
        );
      }
      text(' ');
      if (t.spec === 206) {
        html(
          ' <strong>You:</strong> <em>' +
            'So, Baltor Hotel… You were its former queen? Please! Spill some information. We know each other now, right? </em>' +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(
            "Well. Hehe. Yeah. We know each other. You're an okay guy so I guess I might as well satisfy that taste of information you seem to have. ",
          );
          if (s.aca_work >= 1) {
            text('Guess that comes from dealing with a professor (wink).');
          }
          html(
            '<br><br>' +
              " I was indeed Queen of Baltor. Those two loonies I hanged out with were both a case of their own. Damaged goods. Can't say that's very uncommon in those parts of Ikaanos. Would probably put myself in the same category. But… I'm an adult now and I have the sole responsibility for my own life and my own actions. Can't mope about the past. (Laughter) I sound like a philosopher!  <br>" +
              '<br>' +
              " We ran a pretty tight enterprise, bringing in over 1,000 silvers a day. That's impressive – especially considering we'd no experience runnin' a real business. The only tools we had were fear, charisma and the 9mm handgun. The \"Nine-M\" is like a nobleman's sign in the slums. You carry one, you're with the big guys. <br>" +
              '<br>' +
              'Did you know there\'s an entire "culture" devoted to decorating guns? That certain colors or patterns say you belong to a special group, neighborhood or gang? Being a "blankie" would usually mean you\'re a Skyguard, a PI or a republic agent. So, "Master", put some color on that gun of yours next time and you might avoid getting\' jumped!  ',
          );
        });
        text(' ');
      }
      text(' ');
      if (t.spec === 207) {
        html(
          ' <strong>You:</strong> <em>' +
            "Alright. This eerie silence about your past. I believe we've gotten to a point where you can give me at least something about you. I know about your parents. Their Hazorian roots. But I wanna know more about you.</em>" +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('About ');
          show(t.girlname, '_girlname');
          html(
            "? I'm just a simple Hazorian remnant from past ages. A hermit, still following the ways, but without brothers or sisters chanting the old songs in unison with me. It's a lonely path to walk. But it's a path I walk with pride. <br>" +
              '<br>' +
              ' I grew up in Am-Belinor, one of the last Hazorian villages in the Prometheus region. It didn’t look like your ordinary village – it had 20-feet-high palisades, a large underground cave and three hidden exits. Great swords, spears, crossbows and rifles filled our armory and anyone above the age of 9 had enough weapon experience to protect our fortress.  <br>' +
              '<br>' +
              ' Unfortunately, our elders sided with Hakusan, or New Tokyo, in the build-up before The Border Wars. Since we belonged to the "low kingdoms" we were a legitimate target for the republic death squads during that time. They came, one night, and assaulted our village with heavy weapons, outnumbering us at least ten times. We fought bravely, our 20-or-so warriors taking at least a hundred republic soldiers with them into the death realms. <br>' +
              '<br>' +
              ' I was too young to remember everything. I escaped with some elders through one of the tunnels and have lived a lonely life ever since. Surviving from day to day. That is my past and my present. It will also be a living part of my future.   ',
          );
        });
        text(' ');
      }
      text(' ');
      if (t.spec === 208) {
        html(
          ' <strong>You:</strong> <em>' +
            "Alright, Miss Winton. Now that we're familiar with each other, I'd very much like to know when you started having these dirty fantasies of yours, and what moved them into existence. </em>" +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          html(
            "Oh, I'd love to tell you more about that. It's a way better subject than my parents. Hmm… There're not really fantasies… How should I describe this. I was actually a pretty pure girl in my early teens but it all changed when I was sent off to the Academy. Little did I know what awaited me while trotting the paths through Whitehaven Woods back then. Ah. I was so innocent. <br>" +
              '<br>' +
              ' About a year after my first admission, I started to involve myself with one of the girl clubs. We were active in the dorms; young women, studying for exams and exchanging experiences. That was on the surface at least. In reality, our club was a recruitment ring for a witch cult that were active in The Belows, a large catacomb system underneath Whitehaven. <br>' +
              '<br>' +
              ' I was an easy target. Frail, innocent-looking. Cute, and open for ideas. The outer witch circles danced naked to Aesir music and psy-trance while eating mushrooms and drinking expensive wine. It was all party and fun. 95% of all girls stopped there. <br>' +
              '<br>' +
              ' The advanced recruits participated in lesbian orgies – which I passed through, briefly, before entering the inner circle. That circle is further divided into levels. I was a low-level member which meant that my primary duty was to "satisfy" <strong>' +
              'The Beast</strong>' +
              ' during their weekly orgies. The Beast was a man, clad in an ancient helmet. Muscular, young. Probably another student. Some say he was related to The Old Chancellor. <br>' +
              '<br>' +
              ' In either case, The Beast and his disciples, called "The Twelve", were my new Masters. I served them dutifully. It was… like a drug. I couldn’t handle my studies. My thoughts, my dreams and every cell in my body pulled like a magnet to those dark dungeons in The Belows, longing for the next orgy. It became too much, eventually, and I was pulled from The Academy. <br>' +
              '<br>' +
              " There's still something inside me that… wants to go back there. You've been a great way to satisfy that hunger, Mr. ",
          );
          show(s.pcLastName, '$pcLastName');
          text(". I'm very happy, and obviously lucky, to be here with you today.  ");
        });
        text(' ');
      }
      text(' ');
      if (t.spec === 209) {
        html(
          '  <strong>You:</strong> <em>' +
            'Tell me something interesting about Amir Hasan, your former house lord. Anything you say will stay between the two of us. Okay?</em>' +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          '<em>' +
            " (Long pause). Alright, I guess it's all in the past anyway. Mr. Hasan was very devoted to his household and his goals. I never took part in anything but I did catch a lot of interesting information about him and his doings, especially from Aisha. <br>" +
            '<br>' +
            ' Amir had this vision about a Raanic utopia, where mankind could harness the wilderness – its beasts, and its… hmm, he called it Raana\'s "subatomic" powers. He said that he\'d discovered a strange pulse or something, maybe like a force field, that vibrated through everything that "lives". His grand quest was to discover and control that force. <br>' +
            '<br>' +
            " I also believe that Mr. Hasan… wasn’t much into women. He had many male friends and was especially attached to one Mr. Thomas Reddic. Mr. Reddic was involved in Amir's doings, somehow, but died about six months before everything started to spiral out of control. I think his death was somehow related to Mr. Hasan's experiments and I remember how Mr. Hasan broke down and became completely devastated over his friend's death.  </em>" +
            ' ',
        );
      }
      text(' ');
      if (t.spec === 211) {
        html(
          ' <strong>You:</strong> <em>' +
            "These dreams you're having… About a destiny to fulfill. Can you tell me more about them?</em><br>" +
            '<br><strong>Kate:</strong> <em>' +
            'I dunno, they just sound like a weird fantasy when I tell others about them. Tom, the master crossbowman you shot down, he, ehm, used to call me "Brain girl" and laughed when I started talking about anything that wasn’t related to alcohol or money. <br>' +
            '<br>' +
            " Anyway, I've had this one dream over a hundred times. I'm standing at an altar. It's ancient and very detailed – with these \"crawling\" scriptures carved on it that I've never seen before. When I turn around, I'm floating around in space, looking down on a forest-covered planet with hundreds of islands and vast oceans. Like… Like in that fiction movie they show at the cinemas sometimes with the guy who goes up to a strange floating base among the stars. You've seen it? <br>" +
            '<br>' +
            'The oddest thing is that I had these dreams before I ever saw that movie and it looked EXACTLY the same. <br>' +
            '<br>' +
            "I've connected this experience or whatever you wanna call it with another dream, when I'm running through these large high-tech tunnels. I know it's in a combat situation as my heart's racing really fast and I hear these blast noises coming from automatic plasma machine guns. Anyway. When I stop at a window and look out, I see the exact same fucking planet!  <br>" +
            '<br> I know these dreams mean something. Just gotta figure out what.   </em> ',
        );
      }
      text(' ');
      if (t.spec === 212) {
        text(' ');
        if (s.ownadora === true) {
          html(
            ' <strong>You:</strong> <em>' +
              "What's your deepest secret, Adora? We are like a couple by now and shouldn't keep anything away from each other.</em>" +
              '<br><br><strong>Adora:</strong>  ',
          );
          if (s.quest_adora >= 1) {
            html(
              ' <em>' +
                "I've already told you my secret. Feels so good having said all that. I think your brother wasn't right in the head when he gave me that box.</em>" +
                ' ',
            );
          }
          text(' ');
          if (s.quest_adora === undefined) {
            html(
              ' <em>' +
                "(Faint sobbing) I… I've been holding back something. I dunno, I… I made a promise but I… Maybe it was the wrong decision to keep my silence. <br>" +
                '<br>' +
                " (Long sigh) Just a couple of weeks after you became my new Master, your brother, Joseph, came to me when you were away on an errand for a couple of days. You hadn't seen each other for a very long time and this was right before he went missing. <br>" +
                '<br>' +
                ' He seemed agitated and almost disappointed over something. Like he\'s been hurt. In either case, he gave me a large box and told me it was of dire importance that I\'d give it to you when "the ships came down from the skies". He made me swear on my mother and on my allegiance toward you that I couldn\'t mention it before that – and I had to make sure that you\'d never, ever, had a chance to find the box before that "universal event", as he called it.  <br>' +
                '<br>' +
                ' Anyway, I took the box and made my way back to my old home, Sentinel Hill, and buried it at a place I know nobody would find it.  <br>' +
                '<br>' +
                " Now… Years after that happened, I believe he was just… mentally… unstable and that it's probably best if you'd know what happened. I'm sorry, Sir, but your brother's ramblings were almost incoherent. I think he must've used mushrooms or denaar or some other substance that distorted his mind.  <br>" +
                "<br> There. I've said it. It feels so good. </em><br><br> Adora's <strong>Defiance (+4)</strong>" +
                ' has increased! ',
            );
            s.defcount += 4;
            s.missiontake = true;
            s.quest_adora = 1;
            html("<br><br><center> <strong>New POI added (Cole's Canyon!)</strong> </center><br><br>");
          }
          text(' ');
        } else {
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.spec === 213) {
        html(
          ' <strong>You:</strong> <em>' +
            'Can you tell me a secret? Or a special "thing" about the court of the second republic?</em><br><br>' +
            "<strong>Arizona:</strong> <em>Alright, you've </em> WIP!! ",
        );
      }
      text(' ');
      if (t.spec === 214) {
        html(
          ' <strong>You:</strong> <em>Tell me your dirtiest secret. What do you yearn for the most?</em><br>' +
            '<br><strong>Valeria:</strong> ',
        );
        el('em', {}, () => {
          if (t.npc.likesadist <= 39) {
            text('Good Moons (blushing).');
          } else {
            text('(Laughter) You don’t know that already?');
          }
          text(
            " Okay… There's something I've always wanted in a relationship that I never had. A man with a horse-like penis that plows",
          );
          if (t.npc.likesadist >= 40) {
            text(
              ' through me like a log travelling down The Red River. I dreamt about that for so many years while living with Gregory. ',
            );
            if (t.npc.semenswallowed >= 1 && s.cock >= 3) {
              text("Now I'm here – my wish fulfilled!");
            }
          } else {
            text('… ehm, I better stop myself. Forget what I said.');
          }
        });
        text(' ');
      }
      text(' ');
      if (t.spec === 215) {
        html(
          " While prying Seve's unique mind, you've been able to discover secrets that you preferred not to know – her younger brother's physical and psychological ailments related to an inbred family, her parents close biological links and a series of strange deaths within her linage that might be related to either power struggles or \"experiments\" within the occult.   <br>" +
            '<br> But you do obtain one interesting detail related to her ',
        );
        action('virginity fetish', () => {
          s.tutorial = 286;
          text(' ');
          popup('QuestTexts');
        });
        text(
          ". that you had previously dismissed as a mere kink. There might, after all, be some kind of special power in the purity of a young and attractive woman. In either case, Seve seems devoted to the idea of testing how far the power of that 'purity' can go – especially after having to endure in a society that mocks female sexuality like something that should be thoroughly exploited.  ",
        );
        if (s.virgin === false) {
          html(
            '<br><br>' +
              " Unfortunately, you've already taken Seve's virginity and along with it any effects that might've sprung from its preservation. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.spec === 217) {
        html(
          ' <strong>You:</strong> <em>' +
            'I understand your situation took a turn for the worse, again, after Celeste was born and Connor joined the Black Guard. The holding facility at Fort Vishnu and everything. Tell me an anecdote from that… epoch of your life.</em>' +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            'Well, okay. You know that gentlem… that major you purchased us from, Mr. Templin? He was stationed at Fort Vishnu when we first arrived there. Old as a feral Charuck even back then, although he kept his dexterity up by injecting himself with that Revital stuff. <br>' +
            '<br>' +
            ' He often came by our bungalow, mostly when Connor wasn\'t around, "trying" to be a nice, caring superior. I knew he was up to something, though, even if I played the role of an innocent housewife. He wanted something from us, either from me or from my daughter. He was like a snake, who\'d slithered itself into our house.  <br>' +
            '<br>' +
            ' He came by for late-night dinners, almost demanding them by offering us gifts, especially Celeste, whom he gave perfumes, clothes and other "cool stuff" from Ikaanos. Things that were impossible to get at Fort Vishnu. I mean, the closest town was a four-day-walk away. <br>' +
            '<br>' +
            " Celeste used to shriek from happiness every time the Major knocked on the door, because she knew she'd get yet another nice, exciting gift. <br>" +
            '<br>' +
            ' I eventually figured it out. Major Templin was… is a pureblooded psychopath. He didn’t "want us", he wanted to hurt Connor. Major Templin and Connor had a fight over something, I think it was about a tactical advancement during the great war. Templin was insulted by a lesser-ranked officer, Connor, in front of his peers. Connor\'s "suggestion" turned out to be right so Major Templin was EVEN MORE dishonored by not following Connor\'s suggestion in the first place. The Major took it upon him to ruin Connor\'s life over this, instead of just accepting he made a mistake. <br>' +
            '<br>' +
            " That's how we ended up in his web. He didn’t want my domestic skills, or the young body of my daughter. He wasn't at least interested in that. He wanted to make Connor suffer. <br>" +
            ' </em> ',
        );
      }
      text(' ');
      if (t.spec === 218) {
        html(
          ' <strong>You:</strong> <em>' +
            "Tell me about your life at Major Templin's household. I knew that was where you and your mom eventually ended up.</em>" +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          html(
            "Wow. Well, okay. I don’t know where to start. Major Templin had been like a father-figure while I grew up at Fort Vishnu. He was always there when my dad wasn't. The Major gave me gifts, took me to see the horses… Yeah, everything an adolescent girl could wish for really. <br>" +
              '<br>' +
              ' At his household, Templin\'s "niceness" continued. It almost became too much. He did everything I asked him, signed me up to those expensive tournaments at the gymnasium, gave me a nice dress, tailored perfectly to my bodily figure, and gave me and mom a lot of "slack", if you know what I mean. <br>' +
              '<br>' +
              ' My assignment was something stupid like… It think it was simply called "wine girl". My sole purpose was to dress up nicely and pour wine for his guests during special occasions. Maybe entertain them with a joke or a nice comment about something. I was never asked to do anything perverted and he was never sexually interested in me. I heard that very few girls passed through his household with their virginity intact.     <br>' +
              '<br>' +
              " Then one day, when you were about to purchase us, he came to me and said this… this horrible thing that I couldn't take in at that moment. I ignored it. He said something like… <br>" +
              '<br>' +
              ' "I\'m sorry, but you and your mom have been sized by a licensed slave master. I cannot save you from his claws as I\'m not really your owner." <br>' +
              '<br>' +
              ' He went on and described that your household was a perverted place where girls were taught how to sexually please their master and that I was about to enter an unimaginable hell. It felt like he really wanted to hurt me emotionally, focusing on a plethora of gruesome details. ',
          );
          if (t.npc.masterlove >= 75) {
            text(' ');
            if (t.npc.likesadist <= 39) {
              text("I'm so happy he was wrong (smile).");
            } else {
              text(
                "He was right, in a way (smile). But the door of depravity you opened up wasn't gruesome. It was… a world I never knew about before. ",
              );
            }
            text('  ');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.spec === 219) {
        html(' <strong>You:</strong> <em>Anything special you want to share with me?</em><br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        html(
          ' <em>' +
            '...There is something. Not many know of it - and those who did are either gone… or learned to stay quiet. <br>' +
            '<br>' +
            " Back then, under The Red Belt, I wasn't just another slave. He had me do things… tasks he wouldn't trust to anyone else. Messages, dealings, things that had to remain unseen. I learned more than I was ever meant to: names, routes and weaknesses related to the dealings of bandits and raiders. <br>" +
            '<br>' +
            ' I kept it to myself. Still do. Secrets like that… they tend to outlive the people tied to them. <br>' +
            '<br>' +
            ' I don’t know if it’s a gift or a curse anymore… but it’s mine. And now you know. Maybe they can be used as leverage?</em>' +
            ' ',
        );
        if (s.beltspec === undefined) {
          html(
            '<br><br><strong>BANDIT FACTION INFORMATION AQUIRED!</strong><br><strong>' +
              'Standing (Bandit faction):</strong><div class="green">+2.</div>',
          );
          s.faction.bandit.standing += 2;
          s.missiontake = true;
          s.beltspec = true;
        }
        text(' ');
      }
      text(' ');
      if (t.spec === 999) {
        text(' CHILD SECRETS GOES HERE. ');
      }
      text(' ');
    } else {
      text('  ');
      if (t.back4 === 1) {
        text('I killed a skyguard captain');
      }
      text(' ');
      if (t.back4 === 2) {
        html(
          '  <strong>You:</strong> <em>' +
            'Alright. Last question. You were enslaved for belonging to a… cult? A religious community? Tell me what happened.</em>' +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.back3 <= 3) {
            text('cc');
          }
          text(' ');
          if (t.back3 === 4) {
            html(
              "That's right… I was once a member of The Candor Church. TCC, if you've ever heard about it? <br><br>" +
                ' Wouldn’t call it a cult, though. We were a universe-worshipping congregation that came from the West Candor Chasm on Mars. My people lived in the Embric Mining Colony.  <br>' +
                '<br>' +
                ' 50 members of our church made it onboard USS Seneca and they started a Raana-based church in Lake City. I think we had 500 members or so before everything went to shatters. <br>' +
                '<br>' +
                " We have some odd traditions that wasn't liked very well by the Moon Church. A religious conflict eventually started and… well, you know what happens when you oppose the church? Here I am today.  ",
            );
          }
          text(' ');
          if (t.back3 === 5) {
            html(
              'Oh. Yeah. Okay. I was a member of The Siblings of The Sun. Maybe you heard of them? Got outlawed in 2488 but we persisted, moving to deep canyons and ruined industrial complexes, continuing our way of life. <br>' +
                '<br>' +
                ' The Siblings of The Sun were hated by The Moon Church for our strange rituals and lifestyle. We had an absolute naked rule, for instance. Everyone walked around without clothes, all the time, so we could soak up as much SUN as possible. This caused quite the outrage in Ikaanos when we went on our recruitment sprees.  <br>' +
                '<br>' +
                ' The last nail in the coffin came after Pennsylvania Adler joined our group. Maybe you heard of her? ',
            );
            if (s.faction.ikaanos.state === 1) {
              text("One of The Great Chancellor's");
            } else {
              text("One of the ex-chancellor's");
            }
            text(' daughters? ');
          }
          text(' ');
          if (t.back3 === 6) {
            text('cc');
          }
          text(' ');
          if (t.back3 >= 7) {
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back4 === 3) {
        text('Joined a cult that attacked military facility.');
      }
      text(' ');
      if (t.back4 === 4) {
        text(' ');
        if (t.back === 4 && t.back5 >= 8) {
          text(' Belonged to the Donovan tribe that were accused of cult worship. ');
        } else {
          text(' Joined a cult that got disintegrated. ');
        }
        text(' ');
      }
      text(' ');
      if (t.back4 === 5) {
        text('Joined borderwars for the tribal kingdoms');
      }
      text(' ');
      if (t.back4 === 6) {
        text('Was a gritter but spend time in camp because of stupid thing');
      }
      text(' ');
      if (t.back4 === 7) {
        text('Killed a fellow soldier in the borderwars');
      }
      text(' ');
      if (t.back4 === 8) {
        html('  <strong>You:</strong> ');
        el('em', {}, () => {
          text('Alright, ');
          show(t.girlname, '_girlname');
          text(
            ". We know each other now. You can be honest with me. I'd love to hear about why and how you got caught producing moonshine. ",
          );
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (t.backg === 1) {
            html(
              "What is it to tell, really? Haha. Moonshine? I'd be a queen if we'd produced something as fancy as that. No, we did fox drink, a less… pure variant. It was mighty cheap, however, and we had a lot of customers. <br>" +
                '<br>',
            );
            if (t.back5 <= 3) {
              text(
                ' A bit too many customers, perhaps, as the increased risk of a burnout eventually happened one day when a gang of emkids decided to throw a "Westside-themed sod party" up in one of their condos. Three went blind, one died. The judges tracked us down and now here I am, payin\' for my mistakes. ',
              );
            }
            text(' ');
            if (t.back5 === 4) {
              text('2');
            }
            text(' ');
            if (t.back5 === 5) {
              text('3');
            }
            text(' ');
            if (t.back5 === 6) {
              html(
                "It was me and two other sisters who did the cookin'. Well, not technically sisters. We were girlfriends. What made us get caught was a stupid incident up at Westside. We supplied drink to a party of students a couple of years ago. Six of them went blind. Two were poisoned and almost got killed, even if we told them to take it easy with the stuff! Skyguard traced us down and sentenced us to life. A bit harsh, maybe. I mean, a couple of tendstims and they were all be fine again. <br>" +
                  '<br>And that made me end up here with you. Pretty lucky, wouldn’t you say, ',
              );
              show(s.callname, '$callname');
              text('?');
            }
            text(' ');
            if (t.back5 === 7) {
              text('5');
            }
            text(' ');
            if (t.back5 === 8) {
              text('6');
            }
            text(' ');
            if (t.back5 >= 9) {
              text('7');
            }
            text(' ');
          }
          text(' ');
          if (t.backg === 2) {
            text('1');
          }
          text(' ');
          if (t.backg === 3) {
            text('1');
          }
          text(' ');
          if (t.backg === 4) {
            text('1');
          }
          text(' ');
          if (t.backg === 5) {
            text('1');
          }
          text(' ');
          if (t.backg === 6) {
            text('1');
          }
          text(' ');
          if (t.backg === 7) {
            text('1');
          }
          text(' ');
          if (t.backg === 8) {
            text('1');
          }
          text(' ');
          if (t.backg === 9) {
            text('1');
          }
          text(' ');
          if (t.backg === 10) {
            text('1');
          }
          text(' ');
          if (t.backg === 11) {
            text('1');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back4 === 9) {
        text('Failed to show academy results');
      }
      text(' ');
      if (t.back4 === 10) {
        text('killed a brother who tried to rape me');
      }
      text(' ');
      if (t.back4 === 11) {
        if (t.back1 <= 3) {
          text('Killed my father when he tried to rape me.');
        } else {
          text('Killed an uncle who tried to rape me.');
        }
      }
      text(' ');
      if (t.back4 === 12) {
        text('Killed a cousin who tried to rape me.');
      }
      text(' ');
      if (t.back4 === 13) {
        text('  ');
        if (t.girlid === 138) {
          html(
            '  <strong>You:</strong> <em>' +
              "Okay. Tell me something really juicy about your past. What's your dirtiest secret?</em><br><br>",
          );
          el('strong', {}, () => {
            show(t.girlname, '_girlname');
            text(':');
          });
          html(' <em>Hmm… Okay, champ. Here it goes. WIP</em> ');
        } else {
          html(' <strong>You:</strong> ');
          el('em', {}, () => {
            text('Hey, ');
            show(t.girlname, '_girlname');
            text(
              ', there’s something I’m curious about. When I first bought you, the slave trader mentioned you were enslaved for killing a relative. Now that I’ve owned you long enough for us to get to know each other better, I’d like to hear more about that.',
            );
          });
          html('<br><br>');
          if (t.back5 <= 4) {
            html(
              'Oh… O-okay, I guess… I think I can talk about it. It’s not… something I like talking about.  <br>' +
                '<br>' +
                ' (Shivering voice) When I… before I turned eighteen, my uncle came to live with us. He always gave me the creeps. The way he looked at me, the way he’d… touch me… never in a spot that was blatantly inappropriate but always… close… <br>' +
                '<br>' +
                ' After I turned eighteen… that’s when it started. The fucker didn’t even have the courtesy to let me enjoy my birthday… he snuck into my room that morning, while I was asleep. I woke up when his hand clamped down over my mouth. I… He… <br>' +
                '<br>  Sorry. Sorry. I should talk about this. I need to face it. <br><br>' +
                ' Anyway, he raped me. Made it clear that he’d kill me if I told anyone. He was a merc, so I believed him. I had to spend my own birthday pretending like I didn’t want to curl up and die. After that… it was every day. At least once, sometimes more. Towards the end it was more like five times a day. Every hole, every position. It didn’t matter what I said, what I did. He didn’t care. I don’t know if the rest of the family didn’t notice, or just didn’t care. Maybe they didn’t want to notice. I endured it. I had no choice. Whatever he wanted, I did. I cried myself to sleep every night, knowing he’d be there in the morning. Until… Until… <br>' +
                '<br>' +
                ' ((This time she does break down, sobbing. You wait patiently for her to collect herself, knowing this is probably the first time she’s ever talked about it. After a few minutes, she manages to get herself under control. )) <br>' +
                '<br>' +
                ' One day, he told me he wasn’t going to keep buying Totalube. That I could either pay for it myself, or deal with the consequences. I didn’t have the money. He knew that. He knew that. The fucking prick wanted to knock me up. I could live with the mockery he had made of my dignity, but carrying his child? No. I couldn’t. I just… I couldn’t. So, I went through his things until I found something I could use. That night, when he crawled on top of me, I took his old combat knife out from under my pillow and I shoved it as deep into his fucking side as I could. He died. My family freaked out, called the Skyguard. You can probably guess the rest. <br>' +
                '<br>' +
                ' ((She breaks down again, sobbing, but when she looks back up at you, she’s smiling. A sad, fragile smile, but a smile all the same.))  <br>' +
                '<br>' +
                ' Thank you. I… didn’t realize how much I needed to tell someone. To face it. I appreciate that you’ve been kind enough that I could open up to you. Thank you, ',
            );
            show(t.callname, '_callname');
            text('.');
          }
          text(' ');
          if (t.back5 === 5) {
            text('xx');
          }
          text(' ');
          if (t.back5 === 6) {
            text('xx');
          }
          text(' ');
          if (t.back5 === 7) {
            text('xx');
          }
          text(' ');
          if (t.back5 >= 8) {
            text('xx');
          }
          text('  ');
        }
        text(' ');
      }
      text(' ');
      if (t.back4 === 14) {
        html('  <strong>You:</strong> ');
        el('em', {}, () => {
          text('Hey, ');
          show(t.girlname, '_girlname');
          text(
            '. We’ve gotten to know each other a bit better since you first became my slave, would you mind telling me more about why you voluntarily enslaved yourself?',
          );
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.back5 <= 3) {
            text(
              'Hmm… Well. Okay. Life… is rough in Ikaanos, when you barely have two dollars to rub together. I couldn’t afford food most days. There’s a lot of nasty people in this city, people that look for any kind of weakness. I couldn’t afford the kind of protection that a girl like me needs if she’s going to survive on the streets alone.',
            );
            el('em', {}, () => {
              html('<br><br>');
              show(t.girlname, '_girlname');
              text(' looks away from you, clearly recalling some bad memories.');
            });
            html(
              '<br><br>' +
                ' I ran afoul of this gang a couple of times. They were your typical bunch of bullies; they always made up reasons to drive me off their territory or worse if I couldn’t pay their “protection” fees. Things like claiming I was a whore working their streets without permission. I wasn’t, but they didn’t care. Nothing really happened, but the last time they threatened me they made it pretty clear that if I didn’t start paying, they’d… take their payment from me another way. Whether I liked it or not.” She shakes her head, looking regretful. <br>' +
                '<br>' +
                ' I didn’t really have a choice at that point. If I went somewhere else, it’d just be the same shit all over again. I was starving and penniless. My only options were voluntary enslavement in the hope I’d end up with a decent master, or else spend my days as a cumdump for one street gang or another. <br>' +
                '<br> It definitely could’ve been worse. ',
            );
          }
          text(' ');
          if (t.back5 === 4) {
            html(
              ' Heh, it wasn’t like I had much choice. I was starving, reduced to begging for scraps on the street. What little I managed to scrape together was barely enough to stave off death. I needed food, and I needed protection from the worst of the scum who take advantage of people like me. So yeah, I marched right into the nearest slaver’s office and asked for a voluntary enslavement contract. <br>' +
                '<br>' +
                ' You should’ve seen the look on that slaver’s face when he realized I wanted to be enslaved. I’m pretty sure the guy actually put in a bid on me. If not for you, he’d probably be balls-deep in me right now! His loss and your gain, I guess. But anyway, entering slavery of my own free will wasn’t the worst thing I could think of. At least I’d have the chance of being owned by someone kind. Better than starving to death, or getting raped and then having my throat slit by some ganger.  <br>' +
                '<br>' +
                ' That happens a lot, you know. I learned quickly that it’s best not to make friends out there. One day, you meet a girl who shares her food with you out of kindness, the next day you stumble across her in alley, a knife in her stomach and hours-old cum drying on her skin. <br>' +
                '<br>' +
                '  (Long pause) And some girls… they just disappeared and were never heard from again. Nobody ever cared. Every now and then you hear stories, rumors, about where they end up. Usually in the hands of some depraved Spheremaster or noble who just likes to abduct girls nobody will miss so he can abuse them. I knew one girl who claimed that a friend of hers had been kidnapped by some fucker from House Cyker who wanted to use her as breeding stock, to breed the next generation of his house’s slaves so they could be raised and taught from birth how to serve. Sick fucking shit. <br>' +
                '<br>' +
                ' So yeah, that’s my story. Uplifting shit, right? Now instead of spending every day wondering if I’ll be raped or murdered, I get to spend every day hoping you won’t get bored of fucking me and sell me to someone who’ll be much crueler. <br>' +
                '<br>' +
                ' Er, sorry, I didn’t mean – You’ve been better to me than I could’ve hoped for. I’m grateful for that, I really am.',
            );
          }
          text(' ');
          if (t.back5 === 5) {
            html(
              'Yeah, I volunteered for this. Sounds crazy, I know. But I was starving and desperate. Sure, I could’ve ended up enslaved to some sadistic prick who’d, like, torture me, but rolling the dice on that not happening seemed like a better plan than, y’know, death. I figured the chances were good I’d end enslaved to some upper-middle-class guy who wanted someone to warm his bed. I could do that. I wouldn’t like it, but I could do it. I guess the odds worked out in my favor though, since I got you. And you’ve been pretty nice. <br>' +
                '<br>' +
                ' Anyway, like I said, I volunteered for this. I needed the stability, the safety. I had been living on the streets for a while, begging for food. Every now and then I’d meet someone nice who’d be willing to put me up for a night. I had to be careful, sometimes guys would offer you a roof over your head, only to then demand you, err, repay them. And I don’t mean with money. I never did, but sometimes they’d try and insist. There were a couple close calls. So, I learned pretty quick to keep a knife on me and never to let someone get between me and an exit. I was doing okay for a few months, but as winter got closer, I realized it couldn’t last.  <br>' +
                '<br>' +
                ' The final nail in the coffin was when I met the Walkers. A middle-class family who kindly offered me a room in their house for as long as I needed it. Winter was coming, so I accepted, knowing I’d freeze without shelter. I was a little suspicious. Genuine altruism is rare in this town. As it turns out, I was right to be. The first night I was there, Mr. Walker tried to rape me. I escaped before he could. I later found out that the Walkers are apparently infamous for doing that sort of thing. The whole family’s in on it, they each take turns abusing whatever poor sap falls for their lie. <br>' +
                '<br>' +
                ' That’s just… the way things work in this city. People prey on the ignorant and weak. At least you’ve been good to me.',
            );
          }
          text(' ');
          if (t.back5 === 6) {
            text('xx');
          }
          text(' ');
          if (t.back5 === 7) {
            text('xx');
          }
          text(' ');
          if (t.back5 === 8) {
            text('xx');
          }
          text(' ');
          if (t.back5 >= 9) {
            text('xx');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back4 === 15) {
        html('  <strong>You:</strong> ');
        el('em', {}, () => {
          text('So. Now for the real question, ');
          show(t.girlname, '_girlname');
          text(
            ". Why did you enter slavery voluntarily? It's something I've been thinking about. Giving yourself to an unknown man - just like that. What drove you to such a decision? ",
          );
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (t.back5 <= 3) {
            text('Well… To tell you the truth, Sir... ');
            if (t.hard >= 1) {
              text("I've… Lived a very hard life, with all that's happened to me. ");
              if (t.back1 <= 3) {
                text('My father raping me and using my body for his own gratifications…');
              }
              text(
                " But despite this, slavery has always intrigued me. As you say, throwing myself at someone's mercy, giving up all control.",
              );
            } else {
              text(
                "There are girls out there that are worse off than me, who would've maybe done so out of sheer hunger. It's more… that slavery intrigues me. Losing control. It's… a special feeling that I can't describe.",
              );
            }
            html(
              '<br><br>' +
                "I also couldn’t see any future for me in my former position. Not anywhere. I was misplaced, shunned or just plain used. That's why I'm here today. With you.",
            );
          }
          text(' ');
          if (t.back5 === 4) {
            text('2');
          }
          text(' ');
          if (t.back5 === 5) {
            if (t.hard >= 1) {
              html(
                "Ehm… Oh… That's a very tough question, Sir. I've lived a hard life. My body's been abused. I've been subjected to things that no young girl should ever have to be. Despite all that, slavery has always intrigued me somehow.<br>" +
                  '<br>' +
                  " I had a friend who took that path, signing up at a timberlord. Protection, food, a warm bed - in exchange for complete servitude. I met her in Ikaanos a month later and she told me about it. Despite having to blow his cock each morning, she had found her peace somehow. A peace I was also so desperately looking for. So… That's why I'm here.",
              );
            } else {
              html(
                'Hmm. That is a very tough question indeed. I guess… Slavery has always intrigued me. Having to serve a masculine leader figure, with my body, with my every… action.  <br>' +
                  '<br>' +
                  ' I know that things never turn out the way we want them to but things are looking relatively bright here so far. ',
              );
              if (t.masterlove >= 75) {
                text("In fact… I'm actually in love with you (smile).");
              }
              text(
                ' And I hope it can stay that way. I know there are many girls out there who deserve this position more than I do. At least I had some kind of… house to grow up in when I was a child.  ',
              );
            }
          }
          text(' ');
          if (t.back5 === 6) {
            text('4');
          }
          text(' ');
          if (t.back5 === 7) {
            text('5');
          }
          text(' ');
          if (t.back5 === 8) {
            text('6');
          }
          text(' ');
          if (t.back5 >= 9) {
            text('7');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back4 === 16) {
        text('Temple desecration – without intent.');
      }
      text(' ');
      if (t.back4 === 17) {
        text('Grand theft. Special');
      }
      text(' ');
      if (t.back4 === 18) {
        text('Temple desecration – with intent.');
      }
      text(' ');
      if (t.back4 === 19) {
        text(' ');
        if (s.girlid === 138) {
          html(
            ' <strong>You:</strong> <em>' +
              "So, Mae. Please, tell me why you ended up here with me. All the details. I know you've had some run-ins with my pal Ansel, but I guess he's not the one who snitched on you? That's not him.</em>" +
              '<br><br><strong>Mae:</strong> ',
          );
          el('em', {}, () => {
            text("Well, what can I tell ya' so you won' get mad. I'm really beginning to like you, ");
            show(s.pcFirstName, '$pcFirstName');
            html(
              ". You're a decent fella. Most guys just want to screw me and use my tight body for their own amusements. I mean, you obviously want that too but in a different way. You're kind to me! Not used to that. No Sir! <br>" +
                '<br>' +
                " Anyway. Reason I'm here 's cuz' them damn skyguards… I mean Scandies caught me stealing some of their weaponry down in a depot at Watery. I ran, as fast as my small feet could bear me, but they issued a warrant and two days later some slavers took me. Stealin' weapons gives a life time of slavery. I'm such a lucky girl, right? ",
            );
          });
          text(' ');
        } else {
          text(' Grand theft. Several times. I like to steal. ');
          if (t.back3 >= 7) {
            html('<br><br>Had former master who sold me at auction. ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.back4 === 20) {
        text('Grand theft. Single occasion.');
      }
      text(' ');
      if (t.back4 === 21) {
        html('  <strong>You:</strong> ');
        el('em', {}, () => {
          show(t.girlname, '_girlname');
          text(
            ', we’re better acquainted now, don’t you think? When I bought you, the slave handler mentioned you had been enslaved for killing someone important. Mind telling me more about that?',
          );
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.back5 <= 3) {
            html(
              '(Long, awkward pause) I… I figured I’d have to tell you eventually. Might as well be now. Yeah, I, ehm… killed a nobleman. I didn’t realize he was nobility at the time, as he was too busy forcing his dick inside me to relay that crucial bit of information.  <br>' +
                '<br>' +
                ' Maybe if he had, I would’ve settled for just cutting his dick off. Sorry, I should start at the beginning. <br>' +
                '<br>' +
                ' I was walking down the street when a guy lunged out of an alley as I passed by and grabbed me. He dragged me deeper into the alley and shoved me against a wall, one hand pinning me while the other pulled my pants down. <br>' +
                '<br>' +
                ' I was completely caught off guard. A guy grabbing me from an alley, ripping my pants off? Come on, that’s the kind of shit every parent says will happen if you go out walking alone as a girl. It was just… too cliche. Then suddenly, my panties were down at my ankles and he was inside me. No foreplay, no lube, it fucking hurt. I started screaming, which only prompted him to hit me until I stopped. Nobody came to help. Nobody cared. I clawed at him, but he just ignored it, kept thrusting into me. I tried everything I could think of to make him stop. Nothing worked. Then I saw his belt. He had a pistol holstered there. I think it was just ceremonial, it looked pretty old. Like something you wear just to show off that you have it. I managed to grab it, and I emptied it into his chest as fast as I could. <br>' +
                '<br>' +
                ' I guess he got the last laugh, though. He came inside me just as I fired that first shot. It didn’t take, luckily, but I spent the next few weeks terrified that I was carrying his child. The bastard had guards waiting nearby, they grabbed me almost immediately. I never had time to take a day-after pill and nobody would pregnancy test me while I was waiting to be formally enslaved and sold off, so all I could do was desperately hope I wasn’t pregnant. <br>' +
                '<br>' +
                ' Could be worse. The guy had a brother and I’m pretty sure he wanted to buy me so he could…avenge… his brother. That… probably wouldn’t have been fun for me.',
            );
          }
          text(' ');
          if (t.back5 === 4) {
            html(
              'Ah hell, do you really have to know? <br><br>' +
                ' Yeah, fine, okay. Look, it’s not a story I like telling, so please forgive me if I keep this short. I was snatched off the street by some prick with a lot of money and no morals. He wasn’t actually a nobleman. Just a really well-off and influential merchant. No idea what he sold. <br>' +
                '<br>' +
                ' He had two goons grab me. I don’t know if he was after me specifically or if they just grabbed the first woman to walk by. Probably the latter. Not that it matters. The thugs held me down while he… you know. It wasn’t… fast. He took his time. After he was… finished… he… let the goons have me. They took turns. I thought it was over after that, but no. Enough time had passed that the merchant was ready to go again. So, he did. And then the goons took me again, this time both at once. Then it was over. They left me there, lying in a man-made puddle. <br>' +
                '<br>' +
                ' I doubt they expected me to be able to walk after that. But I forced myself to my feet. I chased – no, I stalked them. Followed them through the streets, naked, cum leaking down my skin. I followed them back to the merchant’s home. Then I waited a few hours for night to fall. That was the hardest part. The waiting forced me to think about what had happened. But that only strengthened my resolve. I snuck in under the cover of night, stole a knife from the kitchen, found where the bastard slept, and cut his throat. My only regret is that I was caught before I could track down his hired helpers.  <br>' +
                '<br> But even so… it was worth it.',
            );
          }
          text(' ');
          if (t.back5 === 5) {
            html(
              'Oh, yeah. I, uh, kinda killed the son of a nobleman. (Long pause) In my defense, he did rape me. So, it’s not like he didn’t have it coming. <br>' +
                '<br>' +
                ' Okay... Let me start at the beginning. I was sitting in a tavern because I had nothing better to do when this handsome young man starts chatting me up. I let him buy me a couple drinks and figured I’d see where the night took me. <br>' +
                '<br>' +
                ' The funny thing is, if he had just been patient, I probably would’ve let him pick me up and he’d have gotten laid anyway! But no, instead he put something in my drink. I don’t know what it was, but I do know that he must’ve fucked up the dosage. Gave me too little, I guess. I finished my drink, and five minutes later I was completely out of it. <br>' +
                '<br>' +
                ' I can recall… flashes. Of what he did. I try not to think about it. I just remember feeling sluggish, really confused, like I was really drunk or something. I can remember him taking me somewhere; I was too out of it to really understand what was going on. The next thing I know… I’m on my back on a bed somewhere and he’s inside me, looking down at me with the stupidest fucking grin you can imagine. That fucking grin… I don’t know why, but it’s one of the clearest memories I have of that night. It haunts my dreams.I don’t know for sure how long I was there, how many times he… you know. I have vague images in my head, memories of him forcing me into different positions, and just doing whatever he wanted with me. As fucked up as it is to say, the drugs helped. I can kinda remember what he did, but I never felt him do it. Small mercies, right? <br>' +
                '<br>' +
                ' Anyway, like I said earlier, he fucked up the dose. It wore off quicker than he expected. After he was… finished… he must’ve figured it was safe to take a nap. I woke up, not knowing where I was, why I was naked, or why there were… fluids… on me. He was asleep in the bed next to me, and after I pieced things together, I made damn sure he never woke up again. <br>' +
                '<br>' +
                ' Unluckily for me, someone had seen us leave together so when he was found dead, the family made sure I was enslaved as retribution. Everything after that, you already know. You were there for all the important bits, anyway.',
            );
          }
          text(' ');
          if (t.back5 === 6) {
            html(
              'Oh. Uh, I guess I don’t mind talking about it. It was… not exactly the high point of my life, but I try not to let it control me. Anyway, let me just figure out where to start… <br>' +
                '<br>' +
                '  I, ehm, met this nobleman in some bar. He was probably in his mid-thirties, the fifth or sixth son of some minor house. Far enough down the line of inheritance that his family doesn’t really care what he does, as long as he doesn’t make a mockery of the family name. Anyway, he took a liking to me. I kinda liked him too, actually. He had a very down-to-earth personality. He bought me a couple drinks, and I let him take me home. We had an… interesting night. Come the morning, he was head over heels for me. We started going steady, spent most nights and some days together. Eventually, I met his older brother. <br>' +
                '<br>' +
                ' (Long pause) And he was a real creep. Always trying to be alone with me, touching me in a manner that wasn’t… entirely chaste. I should’ve told my boyfriend, but I didn’t want to force him to choose between me or his brother. So, I just… tried not to be alone whenever ‘big bro’ was around. Eventually, though, it happened. My boyfriend went to some function or another which I wasn’t welcome at. He only had to make a brief appearance, so he asked me to wait for him to return. Most of the servants had gone home for the night, so it was just me… and his brother. Who had been waiting for a chance like this for a while. I’d… prefer not to go into more explicit detail. Suffice it to say, he raped me. Several times. Toward the end, he started getting… violent. Choking me, hitting me hard, that kind of thing. I honestly thought he was going to kill me. So, I fought back, grabbed a letter opener someone had left on a desk, and stabbed him with it. My boyfriend came home, found out what I had done. He was heartbroken. He wanted to believe me when I told him what happened, but he also loved his brother and couldn’t comprehend what kind of a person his brother truly was. He… didn’t object, when his family pressed for enslavement as my sentence. I haven’t seen him since. And frankly, I hope I never do. Whatever I once felt for him… that was before. Now… I’m just a slave. Your slave.',
            );
          }
          text(' ');
          if (t.back5 === 7) {
            text('xx');
          }
          text(' ');
          if (t.back5 === 8) {
            text('xx');
          }
          text(' ');
          if (t.back5 >= 9) {
            text('xx');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back4 === 22) {
        text('Deadly assault in rage against (twist)');
      }
      text(' ');
      if (t.back4 === 23) {
        if (t.back >= 19) {
          text('Hacking');
        } else {
          text('Assault against old bully. See twist.');
        }
      }
      text(' ');
      if (t.back4 === 24) {
        text('Espionage. Based in twist and background.');
      }
      text(' ');
      if (t.back4 === 25) {
        text('Arson. Burned down (see twist)');
      }
      text(' ');
      if (t.back4 === 26) {
        text('killed a child. Jelousy/intent. ');
        if (t.back3 >= 7) {
          html('<br><br>Had former master who sold me at auction. ');
        }
        text(' ');
      }
      text(' ');
      if (t.back4 === 27) {
        text('Arson. House belonging to former boyfriend. Why (see twist)');
      }
      text(' ');
      if (t.back4 === 28) {
        text("Arson burned down own family's house – See twist");
      }
      text(' ');
      if (t.back4 === 29) {
        text('Fraud and forgery. Intent.');
      }
      text(' ');
      if (t.back4 === 30) {
        text('Fraud and forgery. Set up. Nobles.');
      }
      text(' ');
      if (t.back4 === 31) {
        text('Arson burned down (twist) house by mistake.');
      }
      text(' ');
      if (t.back4 === 32) {
        text('Petty crime – five strikes. See twist.');
      }
      text(' ');
      if (t.back4 === 33) {
        text('Endangering a noble child. Accident happened.');
      }
      text(' ');
      if (t.back4 === 34) {
        text('High insult and general depravity (sentenced by parents to slavery). Bad girl!');
      }
      text(' ');
      if (t.back4 === 35) {
        text('High treason. Set up!');
      }
      text(' ');
      if (t.back4 === 36) {
        text('Unknown. Reserved for wife slaves sold by husbands.');
      }
      text(' ');
      if (t.back4 === 37) {
        text('High treason (for real).');
      }
      text(' ');
      if (t.back4 === 38) {
        text('Asset violations. Sold by father or husband.');
      }
      text(' ');
      if (t.back4 === 39) {
        html(
          ' <strong>You:</strong> <em>' +
            "I'm desperate to know… What did you do that made your father to sell you as a slave? I mean, what kind of father does that?</em>" +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.girlname, '_girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.back5 <= 3) {
            html(
              "Haha. Okay, love. I'm gonna tell ya. I trust you enough by now. It's really simple. But also awkward. That asshole sold me as a slave because I kept failing the exams. I didn’t perform well in school. <br>" +
                '<br>' +
                ' And I didn’t perform well due to obvious reasons! I mean, it wasn’t nice growing up in a place like that. An asshole father, a distant mother. So… Now I have to pay for that. Nice, hey? (faint sobbing).',
            );
          }
          text(' ');
          if (t.back5 === 4) {
            html(
              "Alright. I trust you. I'm gonna tell you my darkest secret. Which isn’t that dark, really. It's actually quite simple and innocent. My lovely, academist father decided to sell me as a slave, in a fit of rage, after I've thrown one party too many at home.<br>" +
                '<br>' +
                ' He said I was a disgrace to the entire family and that living as a slave for a couple of decades was the only way I could learn some decency. I know. What a lovely dad, right? <br>' +
                "<br> So… Now I'm here. A slave. A fucktoy. All because I tried to enjoy my youth.  ",
            );
          }
          text(' ');
          if (t.back5 === 5) {
            html(
              "Okay. I'm gonna come straight with you. It's really nothing special. Well, my father's special. That's for sure. He… Ehm, sentenced me to slavery because I was sexually and romantically involved with a rebel boy, back when I was 17 or so.  <br>" +
                '<br>' +
                ' He was furious. We thought it would pass. That he threat of slavery was just something he said back when he found out. Months passed. He was still pissed off and didn’t wanna speak to me… Then suddenly, a carriage arrived at our home. Three armed men took me in front of him and hauled me off to the slave market. <br>' +
                '<br> Dad of the year, wouldn’t you agree? ',
            );
          }
          text(' ');
          if (t.back5 === 6) {
            html(
              "Haha. Well… Okay. I'm gonna admit something to you. I… have, ehm, sympathies with… the rebellion. That's why my father did what he did when he found out I was talking to \"a hostile\". He saw me as the enemy. He really made sure that I was no longer his daughter. That he'd cast me aside. That prick even threw me into a room in the cellar where I spent two days before being hauled off the auction. <br>" +
                '<br>' +
                " Fuck. I hope he regrets himself. But I don’t care. I don’t love him. He's an asshole. A demon who deserves to burn in Hell. ",
            );
          }
          text(' ');
          if (t.back5 === 7) {
            text(' ');
            if (t.ran1 <= 2) {
              html(
                "Oh wow. I believe that what I'm about to tell you is the most fucked-up thing you've ever heard. Do you wanna know why my father sold me as a slave? <br>" +
                  '<br>' +
                  ' My father was a depraved asshole who abused me sexually. I\'ve told you that. The reason for sending me off to the slave market is because I refused to participate in his orgies. He wanted to… pimp me out to his other depraved nobleman friends. "Tasting the flesh of a noble girl" is a thing among those creeps. <br>' +
                  '<br>' +
                  " He said \"If you're not gonna offer yourself, I'll send you to the slave market. There' you'll learn what it feels like to truly offer yourself.\" Haha! What a dad. ",
              );
            } else {
              html(
                'That asshole of a father I have… Sigh… I… He shipped me off to the slave market because I… Because he believed I was too sacred. Too religious. <br>' +
                  '<br>' +
                  " He's a depraved man, participating in Dockgrave orgies and other unmoonly acts. In his sick mind, he hoped that a couple of years as a sex slave would bring back my senses. He promised to buy me back later but I doubt he ever will. <br>" +
                  '<br>' +
                  ' So… There has to be something really sick that makes a girl end up at a slave market. Well, there you have it. ',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.back5 === 8) {
            html(
              "Oh that ungodly, Moon-worshipping asshole. Yeah. He's the reason I'm here. But it's \"all his fault\" – if you ask him. He's so depraved that he believes the entire world spins around him. He's the centerpiece of it all. He has a mission to purify Raana and bring it back together. <br>" +
                '<br>' +
                " I was sold merely as a punishment for his own sins. He said he loved me, even if he was a very distant father, who did bad things, and that selling me was a punishment not toward his daughter, but to himself. That my suffering was his to bear. Well… I'm still feeling the weight on my shoulders here. Where are you, dad? <br>" +
                '<br>' +
                " So, there you have it. Nice story, right? This is so insane I'm having trouble believing it myself. ",
            );
          }
          text(' ');
          if (t.back5 >= 9) {
            html(
              "I don’t know where to begin. You wanna know the real truth? The dark secrets of my family? I'm the victim of an old tradition. And I'm far from the only girl who has to go through this. In fact, it's part of the Übermenschen cult traditions. <br>" +
                '<br>' +
                " I was sold into slavery… By my dear father… As a test. Or a trial of sorts. If I win, I'll be stronger than ever. ",
            );
            if (t.back1 <= 3) {
              text('In addition to getting physically abused, that is.');
            }
            html(
              '<br><br>' +
                " So… What is the test, according to traditions? … I am to learn submissiveness, become a valuable member of my Master's household and then convince him to set me free. <br>" +
                '<br>' +
                " When I'm free, I've completed the test and worthy to carry children into the Übermenschen society. Not only have I learned to endure possible hardships, I've also navigated through the inner and outer linings of the human mind – my own, and my Master's.  ",
            );
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.back4 === 40) {
        text('Lost enterprise. Sold.');
      }
      text(' ');
    }
    text(' ');
  }
}
