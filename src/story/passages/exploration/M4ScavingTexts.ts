// Migrated from Twine passage "M4ScavingTexts" (tags: nobr).
import {
  audio,
  either,
  el,
  hovertip,
  html,
  imageLink,
  include,
  link,
  linkReplace,
  print,
  random,
  s,
  setup,
  show,
  t,
  text,
  values,
} from '../../api';
import { addhours, addmins } from '../../widgets';

export const meta = { name: 'M4ScavingTexts', tags: ['nobr'] };

export default function p_M4ScavingTexts() {
  if (s.m4scaving === 1) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' The old Warrior’s Monument, erected over a century ago, stands in a quiet clearing used as the resting place for the most renowned leaders of the Aesir tribe. <br>' +
          '<br>' +
          ' A great funeral pyre marks the center, surrounded by the graves of those who were burned upon it. <br>' +
          '<br>' +
          " To the left of two stone pillars, a man-sized stone statue of Odin rises from the clearing. There's an inscription etched into the stone plinth beneath his feet. ",
      );
      if (t.valkhere === true && s.npc.av55.masterlove >= 30) {
        t.ran = random(1, 14);
        html('<br><br>');
        el('strong', {}, () => {
          show(s.npc.av55.girlname, '$npc.av55.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text(
              'My father brought me here when I was barely six years old. He told me the gods listen more closely in places like this. I remember squeezing his hand so tight my knuckles hurt.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'We kids used to dare each other to touch the monument at night. I remember that time… Before my parents were killed… such bliss. Compared to how things turned out.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'Let me show you something… I carved my name into the back of this stone the night I left Odensborg. Just a small mark. I wanted the gods to remember me.',
            );
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "My mother didn't like this place for some reason, despite her zealous faith. She preferred the new temple in Watery Eyes.",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "There's a story about this place. I don't know if you've heard it. Back in the dark ages, raiders once tried to topple Odin. Lightning struck their camp that same night. Coincidence? I don't think so.",
            );
          }
          text(' ');
          if (t.ran === 6) {
            text('Every warrior from Myrdalen has stood here before their first real battle.');
          }
          text(' ');
          if (t.ran === 7) {
            text(
              'As a girl, I thought the carvings moved when no one looked directly at them. Like the figures were fighting an endless war inside the stone.',
            );
          }
          text(' ');
          if (t.ran === 8) {
            text(
              'My father took me here for a funeral when I was five years old. It was such a big impression. I can still smell the funeral pyre when I close my eyes.',
            );
          }
          text(' ');
          if (t.ran === 9) {
            text(
              'They say these pillars predate Myrdalen itself. That they stood alone before my people came. I like that. It means the gods were here first.',
            );
          }
          text(' ');
          if (t.ran === 10) {
            text(
              'There’s a crack running through the base of Odin. Here, look. The priests claim it appeared the day Eckhard Borenson broke his oath. He was the jarl who abandoned Myrdalen when raiders attacked us over a century ago. They still tell stories about him at The Alebarrel. (Laughs) And none of them paint him as a good ruler.',
            );
          }
          text(' ');
          if (t.ran === 11) {
            text(
              'I feel so alive at this place. Our ancestors are watching and judging us. If your heart bears honor, they grant you their powers.',
            );
          }
          text(' ');
          if (t.ran === 12) {
            text("If I ever get killed in battle, promise me you'll arrange a proper funeral. If I am worthy of it.");
          }
          text(' ');
          if (t.ran === 13) {
            text(
              'Mmh… I love this place. On really cold nights, the frost gathers in the runes and makes them gleam like silver. It almost looks as if the words are freshly carved again. Those nights are unfortunately very rare. We call them "isnätter". ',
            );
          }
          text(' ');
          if (t.ran === 14) {
            show(s.mctitle, '$mctitle');
            text(
              '. Stand still for a moment. (Long pause) Feel that? The air is heavier here. I have no doubt this place bears true magic.',
            );
          }
          text(' ');
        });
        text(' ');
        if (s.weatherroll <= 1 && s.valkspec1 === 0 && s.npc.av55.traitwarrior <= 95) {
          html('<br><br> The raging storm combined with the charged atmosphere have empowered ');
          show(s.npc.av55.girlname, '$npc.av55.girlname');
          html('. <br><br> Her <strong>Warrior Trait value (+5)</strong> has increased! ');
          s.npc.av55.traitwarrior += 5;
          text(' ');
          delete s.valkspec1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " <strong>The inscription reads:</strong><br><hr><center> <em> In battle's fury, we met our end<br>" +
          " Slain by foes who no mercy would lend<br> Now in death's embrace, we linger near<br>" +
          ' In the realm of Valhall our spirits appear<br> Our honored souls forever bound<br>' +
          " To Odin's hall, where no sorrow's found<br> </em> </center><hr>",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 2) {
    text(' ');
    if (s.mctraitviking >= 100 || (s.mcrel.faith === 4 && s.mcrel.devotion >= 80)) {
      t.goodfaith = true;
    }
    text(' ');
    addmins(6);
    text(' ');
    s.daycount += 1;
    text(' ');
    if (s.adpos === 0) {
      text(
        ' You enter Odensborg through the main gates, which are currently guarded by a group of warriors idling underneath a large canvas',
      );
      if (s.weatherroll <= 3) {
        text(' - sheltering from the heavy rainfall');
      }
      html(
        '. One of the guards, who reeks of alcohol after a long night of revelry, gives you a focused gaze as you approach them. Once you state your business and your wish to speak with those in command, he motions for you to follow and leads you across the inner courtyard. <br>' +
          '<br><strong>Guard:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.mcpower >= 80) {
          text(' I know you… The warrior from Redhaven, yeah? ');
          show(s.mctitle, '$mctitle');
          text(
            ". Let's see who's available. Herr Hjalmarsson is away on a mission to New Vetlanda at the moment, but he's expected back within a few days. ",
          );
        } else {
          text(" This had better be important. We've got enough to deal with as it is. ");
        }
        text(' ');
        if (s.followers >= 2) {
          html('<br><br>(Eyes your followers) You go alone. Your grunts can wait outside.  ');
        }
        text(' ');
      });
      html(
        '<br><br>' +
          ' After entering the main building of Odensborg, an old stone keep dominated by a large hall filled with everything from weaponry and ammo crates to exotic wine bottles and pre-Severance artifacts, the guard shouts something to a servant: <br>' +
          '<br>',
      );
      el('em', {}, () => {
        text('Är Arvid här? Denne man här har ett ärende. ');
        if (s.mcpower >= 80) {
          text('Han är en herre av status så jag tror inte han uppskattar att vänta.');
        }
      });
      html(
        '<br><br><strong>Servant:</strong> <em>' +
          '(Nods respectfully) Ja, herr Ekblom, Arvid är här. Låt mig hämta honom.</em><br><br>' +
          ' After a couple of minutes, a sturdy man enters through an adjacent room, eyeing you with suspicion. <br>' +
          '<br><strong>Arvid:</strong> ',
      );
      el('em', {}, () => {
        text("Jag är… I'm Arvid Beckjord, Shield Marshal of Odensborg. What do you want? ");
        if (s.mcpower >= 80 || t.goodfaith === true) {
          text('Hmm… You have a familiar face. ');
          show(s.mctitle, '$mctitle');
          text(', am I right? ');
          if (t.goodfaith === true) {
            text("(Smiles) And you're also a respected follower of our faith.");
          }
        }
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        if (s.mcpower >= 80 || t.goodfaith === true) {
          text("(Nods) That's right.");
        }
        text(' Greetings, Arvid. ');
        if (s.mcpower <= 79 && t.goodfaith === undefined) {
          text('I am ');
          show(s.pcFirstName, '$pcFirstName');
          text(' ');
          show(s.pcLastName, '$pcLastName');
          text('.');
        }
        text(
          " I just wanted to see if there's an opening for us to conduct business. I run a small empire out of Redhaven and I'm interested in fortifying not only my own household but also that of the Aesirs. Something that could benefit both of us and tie our houses together.",
        );
      });
      html('<br><br> The man gives you another good look before responding: <br><br><strong>Arvid:</strong> ');
      el('em', {}, () => {
        text("Straight to the point. We like men who don't resort to flattery. ");
        if (s.mcpower >= 80 || t.goodfaith === true) {
          text("I'd say we… might be interested, considering your reputation.");
        } else {
          text(
            " I don't know your name or your trade, but you look like a man who can stand back up after taking a hard blow.",
          );
        }
        html(
          '<br><br>' +
            " There are openings to be filled and tasks that demand attention. Ikaanos is a cauldron without a bottom - we never lack for problems or purpose. Such is the will of the Gods. But you'll have to prove yourself if you want to become a respected name in Odensborg, either with coin or the strength of your arms. ",
        );
        if (t.goodfaith === true) {
          text('You are a devout follower already, so that part is taken care of.');
        }
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>Just let me know what needs to be done.</em><br><br><strong>' +
          'Arvid:</strong> <em>' +
          'Alright. As I said before, I am the Shield Marshal of Odensborg. You salute me with respect. Talk to me if you have enough strength or warriors to deal with larger problems, mostly related to our enemies.</em>' +
          '<br><br>' +
          ' Arvid places himself at one of the tables and gives you a rundown on the current situation: <br>' +
          '<br><em>' +
          "The Moon Church, filthy swines, is currently harassing our trade. Those priests don't dare sending their zealot armies to Myrdalen – they'd break like waves against our mighty fortress, but they have declared war against all other religions that don't fall in line, trying their best to squeeze us of our gold and influence. We've recently had a few skirmishes against them but they are too afraid to meet our full force. <br>" +
          '<br>' +
          ' We are also in an open conflict against the Muslims, who are paying Red River Pirates to attack our ships heading for New Vetlanda and the Prometheus kingdoms but we hope to get that sorted out soon. <br>' +
          '<br>' +
          ' There are also several warlords and cults we are fighting against, so there is never too little to do for our warriors.  </em>' +
          '<br><br>' +
          " After gesturing toward one of the hall's servants, you and Arvid are served two jugs of fresh, cold ale. <br>" +
          '<br><strong>Arvid:</strong> <em>' +
          "What we don't need help with is brewing and distilling. We make our own drink. I wouldn't trust any liquor coming from Stokke Hills or upstream, even if our Jarl fancies expensive wine for some reason. (Laughs) He's such a woman!</em>" +
          '<br><br>' +
          ' The ale is surprisingly strong, carrying a sharp warmth that bites your tongue before settling heavily in your chest. Arvid takes two big gulps before continuing:  <br>' +
          '<br><em>' +
          'Lord Hakon Eklund is our Hersir, or army Commander. He leads the hird and answers only to Jarl Hjalmarsson, our top chieftain. (Laughs) Lord Eklund is not a woman like our Jarl, he only likes that which is suited for real men. <br>' +
          '<br>' +
          " But even if I scorn our leader by calling him a woman sometimes, Jarl Hjalmarsson is a formidable fighter, and I respect him. We Aesirs are a joking lot - we never take ourselves too seriously. A sharp tongue, a hearty laugh a mock insult here or there… it's all part of the life in Odensborg. Even in the midst of battle, there's always room for jest; it keeps a man's spirit sharp and his heart light. In the end, we will all feast in Valhalla.</em>" +
          '<br><br> Arvid gestures toward another man sitting at a table at the far end of the great hall. <br>' +
          '<br><strong>Arvid:</strong> <em>' +
          "Trademaster Harold Stenwall over there is a man who knows every merchant, every deal and every rare goods that passes through Myrdalen. If you need or can provide supplies, arms or favors, he's the one to speak to.</em>" +
          '<br><br><em>' +
          'Our religious leader, High Gode Ragnar Elfving, is also a man of formidable power. He leads our sacred ceremonies, interprets the will of the Gods and guides the spiritual life of the Aesir.</em>' +
          '<br><br>' +
          ' Arvid empties his jug in one long swallow and slams it onto the table with a resonant thud. <br>' +
          '<br><strong>Arvid:</strong> <em>' +
          'You caught me as I was entertained by one of our women. I should get back to what I was doing before she grows impatient. You know who to speak to if you want to become part of the court of the Aesir. See you on the battlefield, brother, or in our great halls.</em>',
      );
      s.drunk += 2;
      html('<br><br><center> <strong>FACTION TASKS UNLOCKED!</strong> </center>');
      s.missiontake = true;
      s.quest_aes1 = 1;
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 3) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      html(
        " There's no problem finding the Aesir timberwrights inside Hunter's Oasis. Two brawny men, serviced by a docile, lightly-dressed female, are currently sharing a keg of ale in one of the corners of the tavern hall. <br>" +
          '<br>' +
          ' You make your way over to the men, who immediately turn silent, eyeing you with suspicion. A bearded man dressed in combat armor eventually breaks the tense atmosphere by saying:  <br>' +
          '<br><strong>Timberwright:</strong> ',
      );
      el('em', {}, () => {
        text("You're ");
        show(s.pcFirstName, '$pcFirstName');
        text('? ');
      });
      html(
        "<br><br><strong>You:</strong> <em>That's right. And you are?</em><br><br><strong>" +
          'Timberwright:</strong> <em>' +
          "(Smiles and raises his mug) I'm Joakim. Master timberwright. This quiet man here is Elias, my right hand.</em>" +
          '<br><br> Elias nods as Joakim continues: <br><br><em>' +
          "The Shield Marshal told us ya'd meet us at The Oasis. There are some old grudges we haven't properly settled here in Hamah Bay, at first, I thought you were one of them. </em>" +
          '<br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text("There's only two of you? ");
        if (s.artisan >= 90) {
          text("Even if I'm a pretty skilled artisan, ");
        } else {
        }
        text("I didn't sign up for any carpentry work. Or are you just staking the place out?");
      });
      html(
        '<br><br> Joakim laughs and gestures toward the window: <br><br><em>' +
          "No. We two are the foremen of a larger crew. All-in-all a dozen men or so. The others are waitin' out at the barge.</em>" +
          "<br><br> He then turns toward the girl who's standing silently at Elias side: <br><br><em>" +
          "And this here is Crystal. We just picked her up from a slaver. There's something about her face that reminds me of an old sweetheart I once had. (Laughs) So now I'm five thousand silver coins poorer. That has always been my weakness - if I see something I want, I buy it. She'll be traveling with us as we head north. And though she is mine by right, I won't begrudge my brothers their share.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "That's good to know. Which route are we taking by the way? Bela's Marsh isn't that far. I could get you there in a couple of hours.</em>" +
          '<br><br><strong>Joakim:</strong> <em>' +
          "We have a couple of carts with supplies so my team can't take the path through Blackfang Valley. Gonna need to go around it. Place's too dangerous. Charuck territory. An attack could endanger both the carts and my crew.  <br>" +
          '<br>' +
          " I know the best way, you're here strictly for the muscle, my friend. (Laughs) Even if I could easily down any raiders with my rifle. <br>" +
          "<br> Anyway, we're all set here. Better start. </em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      html(
        " Joakim sends Elias ahead to fetch the carts waiting down by the docks, while you lead the rest of the group out of Hunter's Oasis and place yourselves in the shadow cast by the great guard tower of Hamah Bay. <br>" +
          '<br>' +
          ' After about 20 minutes, a band of scruffy-looking carpenters, hard men with weathered faces and calloused hands, make their way out of the small town and joins you, followed by two carts, each pulled by a pair of impressive femmer beasts. Most of the men are of Scandinavian descent, their accents unmistakable even as they curse the heat and swat at the myriad of insects coming from the nearby jungles. <br>' +
          '<br> They eye you ',
      );
      if (s.followers >= 1) {
        text('and your companion');
        if (s.followers >= 2) {
          text('s');
        }
      }
      text(
        ' with a mix of curiosity and caution, either suspicious of their new comrades or relieved about the extra protection offered by your gun',
      );
      if (s.followers >= 1) {
        text('s');
      }
      html('. <br><br> Joakim wipes the sweat from his forehead and shouts out: <br><br>');
      el('em', {}, () => {
        text('Alright, men. This is ');
        show(s.pcFirstName, '$pcFirstName');
        text('. He');
        if (s.followers >= 1) {
          text(' and his crew');
        }
        text(' ');
        if (s.followers >= 1) {
          text('have');
        } else {
          text('has');
        }
        text(' been assigned as guards by our Shield Marshal. Count ');
        if (s.followers >= 1) {
          text('them');
        } else {
          text('him');
        }
        html(
          " as your own kin. We're going into wild territory and we trust each other as true brothers.  <br>" +
            '<br> He then faces the men directly and says something in his native tongue: <br><br>' +
            ' Men hold våpnene deres nær. Alle menn skal kjempe. <br><br>' +
            " Let's move. We head for The Black Bridge first, then we make a detour into the Callorid Chasm. ",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.adpos5 === undefined) {
        text(' ');
        if (s.adpos4 !== 1) {
          text(' ');
          addhours(2);
          text(' ');
          s.daycount += 20;
          html(
            ' The caravan, loaded with building materials, tools, ammunition and food rations, along with a dozen workers including Joakim and Elias, begin their journey up north. You cross the Black Bridge and follow an old trade road that you suspect is seldom used anymore, now partly choked by thick bushes and ferns. <br>' +
              '<br>' +
              ' After barely an hour, the wagons sink into the heavy mud, forcing the carpenters to help push them forward. <br>' +
              '<br>' +
              " A short-haired, bare-chested man in green trousers shoves Joakim's newly acquired girl, Crystal, toward one of the carriages and shouts: <br>" +
              '<br><em>Make some use of yerself, woman. We got a long day ahead.</em><br><br>' +
              ' Joakim has readied his assault rifle and scans the thick undergrowth as you move forward. <br><br>' +
              '<strong>Joakim:</strong> <em>' +
              "We're goin' up that ridge. Should lead us into the Callorid Chasm. We'll set up a day camp there. The femmers need to get watered.</em>" +
              '<br><br>' +
              ' Apart from a couple of curious chanoga wasps that are cut down by machetes, nothing else hinders the march as you move forward. <br>' +
              '<br>' +
              ' After another hour, the large crew enter a narrow valley covered in dungah-covered rocks and ever-green trees. <br>' +
              '<br><strong>Joakim:</strong> <em>' +
              "Time for a stop, guys. … Alright. Daniel, Crystal, Tomas. Set up one of  the tents, and gather some firewood. We'll be stayin' for a couple of hours.</em>" +
              '  ',
          );
        } else {
          text(' ');
          addmins(30);
          text(' ');
          s.daycount += 5;
          html(
            " You deploy your camp next to a small water pool, where the femmers can fill up their reserves and get a moment's rest. <br>" +
              '<br>' +
              ' One of the builders also brings ale to the foremen, and to you, handing over filled mugs that offer some relief from the crushing heat. <br>' +
              '<br>' +
              ' Joakim has placed himself next to the fire, which serves more to ward away insects than to provide heat. <br>' +
              '<br><strong>Joakim:</strong> <em>' +
              "Ahh… There's nothing better than a grand adventure like this. Forests filled with dangers and possibilities. Feels great getting out of Ikaanos for a couple of weeks.</em>" +
              ' ',
          );
          if (t.kansashere === true) {
            html('<br><br><strong>Kansas:</strong> <em>I hear you, brother. A life I also prefer.</em> ');
          }
          text(' ');
          if (t.budhere === true) {
            html(
              '<br><br><strong>Bud:</strong> <em>' +
                'Yeah, right on. (Looks at one of the builders) I need a refill, man-servant.</em> ',
            );
          }
          html(
            '<br><br>' +
              " The short-haired, bare-chested man, who you now know goes by the name Ulf Persson, places his hand on Crystal's shoulder, his gaze openly hungry. The girl, who's been standing next to Joakim's side, shivers and looks down on the ground. <br>" +
              "<br><strong>Ulf:</strong> <em>So, boss… This girl's every man's property?</em><br><br><strong>" +
              'Crystal:</strong> <em>' +
              "(Gaze darts between Ulf and Joakim) I would… happily serve you, my Lord, if it is my Master's wish.</em>" +
              "<br><br><strong>Ulf:</strong> <em>(Laughs) She called me Lord. I've been promoted.</em><br><br>" +
              ' Joakim throws Ulf a tired gaze and responds: <br><br><em>' +
              'Her mouth is yours if you want it, Ulf. You know I share my slaves with my brothers. But her womb and ass are mine alone.</em>' +
              "<br><br> Ulf grins while squeezing one of Crystal's butt-cheeks. <br><br><strong>Ulf:</strong> <em>" +
              "Thanks boss. You're lucky. This ass feels really tight.</em> ",
          );
          s.take = 1;
          text(' ');
          if (t.bud === true) {
            html('<br><br><strong>Bud:</strong> <em>Yo. Sign me up, bro.</em> ');
          }
          text(' ');
        }
        text(' ');
      } else if (s.adpos5 === 1) {
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        html(
          ' <strong>Ulf:</strong> <em>Take off those panties, girl. I wanna see you blowing my cock naked.</em>' +
            '<br><br><strong>Crystal:</strong> <em>(Nervous smile) Of course, my Lord. </em><br><br>' +
            ' You ignore the situation playing out in front of you and watch how Crystal is led away into a nearby shrub, where she starts serving Ulf orally. <br>' +
            '<br>' +
            ' Ulf is not the only one Crystal needs to serve, however; the line includes half-a-dozen other men, who take turns with the girl for the next 30 minutes. <br>' +
            '<br><strong>Joakim:</strong> <em>' +
            '(Smiles) What an undisciplined bunch. I would never use a slave out in the field. It makes my mind unsharp and my arms weak. That is for the bedchamber in Myrdalen.</em>' +
            '<br><br>',
        );
        for (t.fouse of values(s.npc)) {
          text(' ');
          if (t.fouse.sex === 1 && t.fouse.likesadist >= 40 && t.fouse.age >= 18 && t.fouse.dayblock === 999) {
            text(' ');
            show(t.fouse.girlname, '_fouse.girlname');
            html(
              " takes the opportunity to use the party's gritter slave. His <strong>Happiness (+2)</strong>" +
                ' has increased!',
            );
            t.fouse.happiness += 2;
            html('<br>');
          }
          text(' ');
        }
        text(' ');
      } else if (s.adpos5 === 2) {
        text(' ');
        t.mani = true;
        text(' ');
        include('DiceRolls');
        text(' ');
        s.chance = s.manipulate;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance -= 20;
        text(' ');
        s.chance -= s.faction.viking.depravity;
        text(' ');
        s.chance += s.followers * 10;
        text(' ');
        if (s.mcpower >= 50) {
          s.chance += 10;
        }
        text(' ');
        if (s.mcpower >= 500) {
          s.chance += 10;
        }
        html(
          ' <strong>You:</strong> <em>' +
            "Hey. Guys. Are you serious? We're surrounded by monstrous lizards and sharp-needled chanogas. It's better if we stay alert and focus on surviving this mess.  <br>" +
            '<br> And honestly, slave or not, a girl should be treated with respect.</em><br><br>',
        );
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html('<br><br> Joakim laughs casually and responds: <br><br>');
          el('em', {}, () => {
            show(s.pcFirstName, '$pcFirstName');
            text(
              " is right. We can screw around when we're back in Myrdalen. Hands off my girl, at least for now. Personally, I would never pleasure myself with a woman out in the field. It makes a man's mind unsharp and his arms weak. Better to save it for the bedchamber.",
            );
          });
          html(
            '<br><br>' +
              ' Crystal gives you a relieved look, almost a smile, before heading back out to a nearby shrub, searching for more firewood. <br>' +
              '<br> The looks from some of the other Aesirs are not that friendly, however <br><br><strong>' +
              'Ulf:</strong> <em>(Mutters) Fun. We brought a fucking saint with us.</em><br><br><strong>' +
              'Carpenter:</strong> <em>' +
              "Better put some clothes on that girl, boss. Walkin' around with those tits in the air. Ye'll have a mutiny soon.</em>" +
              '<br><br> Joakim laughs and responds: <br><br><em>' +
              'Good then that I am the only Aesir here with an automatic rifle.</em> ',
          );
          s.missiontake = true;
          text(' ');
          if (s.manipulate >= 120) {
            html(
              '<br><br><div class="green">LEGENDARY MANIPULATE SKILL EFFECT!</div><br>' +
                ' Your words send a shockwave through the Aesir crew, causing a small but noticeable impact on their manners. <br>' +
                '<br><strong>Depravity (Aesir Tribe):</strong><div class="red">-1.</div>',
            );
            s.faction.viking.depravity -= 1;
          }
          text(' ');
          s.crystalspec = 1;
          text(' ');
          t.savecrystal = true;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          t.failedcrystal = true;
          html('<br><br> Joakim laughs and responds: <br><br>');
          el('em', {}, () => {
            text(
              "I agree with you, but don't ignore the tactical choice of satisfying the need of the hird. We come from different worlds, Mr. ",
            );
            show(s.pcLastName, '$pcLastName');
            text('. You are a son of the posh neighborhoods of Redhaven. Myrdalen is very different.');
          });
          html(
            '<br><br>' +
              " Joakim nods and you're forced to watch how Crystal is led away into a nearby shrub, where she starts serving Ulf orally. <br>" +
              '<br>' +
              ' Ulf is not the only one Crystal needs to serve, however; the line includes half-a-dozen other men, who take turns with the girl for the next 45 minutes. <br>' +
              '<br>',
          );
          for (t.fouse of values(s.npc)) {
            text(' ');
            if (
              t.fouse.sex === 1 &&
              t.fouse.likesadist >= 40 &&
              t.fouse.age >= 18 &&
              t.fouse.dayblock === 999 &&
              t.fouse.respect <= 14
            ) {
              text(' ');
              show(t.fouse.girlname, '_fouse.girlname');
              html(
                " also takes the opportunity to use the party's gritter slave. His <strong>Happiness (+2)</strong>" +
                  ' has increased!',
              );
              t.fouse.happiness += 2;
              html('<br>');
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
    if (s.adpos === 3) {
      text(' ');
      if (s.action8 !== true) {
        text(' ');
        if (s.adpos3 === 1) {
          html(" <strong>You:</strong> <em>Enough talking. I want my share. Let's go.</em><br><br>");
        }
        html(
          " You also decide to take advantage of the party's gritter slave and move Crystal behind one of the wagons, which provides some privacy, even if the other Aesirs are working close by. There, she instantly goes down on her knees, and looks up at you with cute, docile eyes. <br>" +
            "<br><strong>Crystal:</strong> <em>I hope you'll like my mouth, Sir.</em><br><br>" +
            " She takes your cock without hesitation and gobbles it all the way down her throat with the first gulp before continuing with hard, well-practiced motions. She's obviously skilled in the art of serving a man and the warmth of her tongue leaves no part of your shaft untouched. <br>" +
            '<br> After a couple of minutes, you feel the first burst of pre-cum coming up your manhood! ',
        );
      } else {
        text(" You grab Crystal's head and drop ");
        if (s.cum >= 3) {
          text(
            "eight huge loads in her mouth. The amount of semen surprises the girl, who's fighting desperately to keep it from soiling her naked breasts.",
          );
        } else {
          text('four large loads in her mouth.');
        }
        html(
          '<br><br>' +
            " She's able to swallow all of in two consecutive gulps, but not before giving you a good look at the bubbling load while stroking your wet cock all over her face. Joakim is indeed a lucky guy. <br>" +
            '<br><strong>Crystal:</strong> <em>' +
            'Mmmh… You taste really good. L… Let me know if you need my mouth again soon, Sir.</em><br><br>',
        );
        for (t.fouse of values(s.npc)) {
          text(' ');
          if (t.fouse.likesadist <= 14 && t.fouse.kind >= 40 && t.fouse.dayblock === 999) {
            text(' ');
            show(t.fouse.girlname, '_fouse.girlname');
            html("'s <strong>Affection (-2)</strong> toward you has increased (doesn't approve)!");
            t.fouse.masterlove -= 2;
            html('<br>');
          }
          text(' ');
        }
        text(' ');
        if (s.mcpower >= 250) {
          html(
            '<br><br><div class="green">POWER VALUE EFFECT!</div><br><br>' +
              ' Seeing a powerful warlord acknowledging the Aesir customs of "sharing" leaves a small but noticeable affect. <br>' +
              '<br><strong>Depravity (Aesir Tribe):</strong><div class="green">+1.</div>',
          );
          s.faction.viking.depravity += 1;
        }
        text(' ');
        s.hascummed = true;
        text(' ');
        s.cumbuild = 0;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
      if (s.crystalspec === undefined) {
        html(
          " After finishing a mug of ale, you place yourself next to Crystal, who's been forced to gulp down a considerable amount of manjuice for the past 45 minutes. <br>" +
            '<br>',
        );
      }
      html(
        " <strong>You:</strong> <em>So, how did a girl like you end up at Hamah Bay? What's your story?</em>" +
          '<br><br>',
      );
      if (s.adpos2 === 1) {
        text(
          ' Crystal, who still has the taste of your cum in her mouth, responds with a slight hesitation in her voice: ',
        );
      } else if (s.crystalspec === 1) {
        text(
          " Crystal looks up at you with honest appreciation, obviously thankful that you saved her from becoming the party's cum-dumpster: ",
        );
      } else {
        text(' Crystal looks up at you with a fake, well-practiced smile: ');
      }
      html(
        '<br><br><em>' +
          " I come from a place called Vangerberg, just outside The Bellemme Estate, if you know where that is. I was the daughter of a poor farmer's family that became even poorer during The Borderwars. We were overtaxed, and the crops failed… A… terrible catastrophe that forced us into slavery in order to survive. </em>" +
          '<br><br> The girl continues, her voice tight and strained: <br><br><em>' +
          "I eventually ended up as a tavern wench in Lake City, before being sold off to a Master's household in New Paris, and then again to a group of pirate slavers that roamed Lake Prometheus. I'd still say I was the lucky one. My younger sister was sent to a grim fate in Elidir, to that… to that terrible baroness that lives there. And my parents… They were sold off as ranch cattle up north, toiling their last days. <br>" +
          '<br>' +
          " I've learned to accept my fate. To do what I'm told to do. It's better that way. In exchange for my complete servitude, I have been cared for. And for that I am truly thankful. I… I hope serving my new Master will be as… pleasant as I've… </em>" +
          '<br><br>' +
          " Joakim, who's risen from his place at the fireplace, walks over to where you're sitting and says: <br>" +
          '<br><em>' +
          "I couldn't hear what you two were discussin' but looks like I've gotten my hands on a real talker. (Smiles) I like that. <br>" +
          "<br> We'll move in 15 minutes. Help prepare the wagons, Crystal.   </em><br><br>" +
          ' The girl jumps up on her feet and responds, gaze facing the ground: <br><br><em>Yes, Master.</em> ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      html(
        ' After breaking camp, you continue walking for several hours, first through the narrowing Callorid chasm where the path forces the group into a single line. <br>' +
          '<br>' +
          'The rocky walls around you cut off both light and sound, but you eventually manage to press onward into more open stretch of forest where the ground is even enough for the carts to move in a steady pace. <br>' +
          '<br>' +
          ' You still have to watch your footing, and the trek is very strenuous for everyone involved. <br>' +
          '<br> Your <strong>Stamina Points (-5)</strong> has decreased! ',
      );
      s.stampoints -= 5;
      text(' ');
      if (s.followers >= 1) {
        html('<br><br>');
        for (t.fo of values(s.npc)) {
          text(' ');
          if (t.fo.dayblock === 999) {
            show(t.fo.girlnames, '_fo.girlnames');
            html(' <strong>Stamina points (-5)</strong> has also decreased!<br>');
            t.fo.tempstamina -= 5;
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.crystalspec === 1 && s.adpos3 >= 1) {
        text(' ');
        if (s.followers <= 0) {
          html('<br>');
        }
        html(
          '<br><strong>Crystal:</strong> <em>' +
            "(Smiles and whispers) Let me take some of your gear, Sir. At least I don't sweat as much wearing my slave attire. Even if I'd prefer a thin cloak to wrap around my arms.</em>" +
            '<br><br><strong>Joakim:</strong> <em>' +
            "(Laughs) I see my girl really likes to talk. What're you two whisperin' about? (Panting) Are you tryin' to cheat on me already, Crystal?</em>" +
            '<br><br><strong>Crystal:</strong> <em>No, Master, absolutely not.</em><br><br><strong>You:</strong>' +
            " <em>Give the girl some rest, Joakim. We're just having a conversation.</em><br><br><strong>" +
            'Joakim:</strong> ',
        );
        el('em', {}, () => {
          text('(Laughs) I was joking, ');
          show(s.pcFirstName, '$pcFirstName');
          text('. Brothers share, right?');
        });
        text(' ');
      }
      html(
        '<br><br> Joakim suddenly stops and points forward. <br><br><strong>Joakim:</strong> <em>' +
          "We're almost there. Just across that ridge. Push forward! Hands on the carts, everyone.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        ' After passing over a steep hill, you move down toward a large body of water, where Joakim suddenly darts behind a thick tree. <br>' +
          '<br><strong>Joakim:</strong> <em>Fuck. You see that?</em><br><br>' +
          " You follow Joakim's eyes and spot a monstrous beast on the other side of the pond. It's moving slowly, obviously busy drinking from the water. <br>" +
          '<br><strong>Joakim:</strong> <em>' +
          "It's a baneclaw. And a big one. (Long pause, while eyeing the baneclaw) I don't think my assault rifle's enough to take it down. Here's where you come in. We have to kill it. The hunting hall is just a hundred meters away. It'll attack us the moment it picks up the smell of the femmers.</em>" +
          '<br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text("Shouldn't be too hard. ");
        if (s.mcrel.faith === 4) {
          text('Odin will guide our hands!');
        }
      });
      html(
        '<br><br><strong>Joakim:</strong> <em>' +
          "Move around the pond and flank it. I'll make sure to cover the wagons. Go!</em> ",
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>(Whispers) Right behind you, Commander.</em> ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        " Joakim and a pair of Aesir carpenters armed with pistols and crossbows emerge from the thick undergrowth a couple of minutes after you've defeated the monstrous creature. <br>" +
          '<br><strong>Joakim:</strong> <em>' +
          "Wow. (Looks at the baneclaw) She's huge. Well fought, brother. Your name will definitely echo in the halls of Odensborg after this. You have my respect.</em>" +
          ' ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(
          " <em> Let's hope there aren't any more of them roaming about.</em><br><br><strong>Joakim:</strong>" +
            ' <em>' +
            '(Laughs) On the contrary - more of them would only give us a chance to prove our battle skill.</em>' +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text('You mean to prove ');
          show(s.mctitle, '$mctitle');
          text("'s battle skills?");
        });
        text(' ');
      }
      html(
        '<br><br>' +
          ' Joakim turns silent for a moment, his gazed fixed at the thick bushes surrounding the lake. <br>' +
          '<br><strong>Joakim:</strong> <em>' +
          "We need to get over that hill. Then we can start setting up camp. We're very close now.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      html(
        ' You fetch the wagons and gather the remaining timberwrights before setting off after Joakim and Elias, the latter now bearing a heavy crossbow slung across his shoulder. <br>' +
          '<br>' +
          " The party only have to travel another hundred yards before the trees thin and open into a small clearing. It is obviously the site of an old camp; broken crates and scattered debris lie half-swallowed by thick dungah-moss, and at the center stands the black skeleton of a structure that's recently been burned down. <br>" +
          '<br><strong>Joakim:</strong> <em>' +
          "Ulf, Tobias… Take one rifleman each and post yourselves to the north and south. If there are more dangers lurkin' around, we'll be ready. … Elias!</em>" +
          '<br><br><strong>Elias:</strong> <em>Yeah?</em><br><br><strong>Joakim:</strong> <em>' +
          "Unload the wagons. We'll create a fortified camp and start building tomorrow. Ta fram det fine ølet også. Men vent til vakteskorten vår har forlatt oss.</em>" +
          '<br><br>' +
          ' Elias nods. It only takes a couple of seconds before the group of carpenters and guards move around like ants, unloading building materials, setting up campfires and raising tents. <br>' +
          '<br>' +
          " Crystal has placed herself inside one of the wagons, looking out across the clearing that'll be her home for the next couple of weeks. <br>" +
          '<br><strong>Joakim:</strong> ',
      );
      el('em', {}, () => {
        text("I think we're good for now, ");
        show(s.mctitle, '$mctitle');
        text(
          ". You can stay and have a drink with us but you better head back to Arvid as soon as possible and inform him that our mission was a success. We'll have the new outpost ready in two or three weeks. ",
        );
      });
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text("Alright. We'll head back. ");
        if (s.crystalspec >= 1) {
          text("Promise me you'll keep an eye on that girl for me, will you?");
        } else {
          text('Good luck.');
        }
      });
      text(' ');
      if (s.crystalspec >= 1) {
        html(
          '<br><br><strong>Joakim:</strong> <em>' +
            "(Laughs) I knew there was somethin' going on between the two of you. (Winks) There is no need for worry. I will personally keep her warm and safe.</em>" +
            ' ',
        );
      }
      html('<br><br>');
      include('Journal');
      text(' ');
      s.quest_aes2 = 3;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 4) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
      include('DiceRolls');
      text(' ');
      t.charm = true;
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      s.chance -= 15;
      text(' ');
      if (s.mcpower >= 10) {
        s.chance += 5;
      }
      text(' ');
      if (s.mcpower >= 50) {
        s.chance += 10;
      }
      text(' ');
      if (s.mcpower >= 100) {
        s.chance += 15;
      }
      text(' ');
      if (t.lorenhere === true) {
        s.chance += 10;
      }
      html(
        " You spend some time asking the locals about a female raider from Odensborg who's operating out of the area. <br>" +
          '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          "<br><br> You're able to find a local hunter who's willing to share some information. <br><br>" +
            '<strong>Local:</strong> <em>' +
            "Aye. Yer lookin' for that blond gal who's been hittin' uptowners? I'm just a simple boar tracker, livin' in the shacks north a' here so that crew's not botherin' me. When I get a good batch o' meat, I spend my time in here, drinkin', eatin' and smoking my pipe. Mindin' my own business. And that happens a lot. (Smirks) Since I'm a pretty decent hunter. So I hear things, and I put em' in my head. Is' always good to know yer' surroundin's.  <br>" +
            '<br>' +
            " They be livin' at various places 'round here. Right now, they're holdin' out in the Wright building. It's an abandoned place just a shot from here. Saw 'em there just a day ago. If ye have a map, I can mark it for you.  <br>" +
            "<br> Oh. And this here information gotta be worth somethin'? </em><br><br>",
        );
        include('Journal');
        text(' ');
        s.quest_aes3 = 2;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html("<br><br> You're unsuccessful in gathering any useful information. <br><br>");
        t.ran = random(1, 5);
        if (s.npc.av31.state === 0) {
          t.kyl = true;
        }
        t.ran2 = random(1, 3);
        if (t.ran2 === 1) {
          html(' <strong>Kyle:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('No, good Sir, I has no idea.');
            }
            text(' ');
            if (t.ran === 2) {
              text('Oh, you looking for a pretty girl, Sir? They never talk to Kylie.');
            }
            text(' ');
            if (t.ran === 3) {
              text("Pretty women never speak to me, good Sir. I don't know anything.");
            }
            text(' ');
            if (t.ran === 4) {
              text("I'm sorry, good Sir. I have no knowings about her.");
            }
            text(' ');
            if (t.ran === 5) {
              text("Kylie never hear anythin'. Especially not when it comes to pretty girls.");
            }
            text(' ');
          });
          text(' ');
        } else {
          html(' <strong>Local:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('No, Sir. I have no idea where she might be.');
            }
            text(' ');
            if (t.ran === 2) {
              text("Sorry, Sir. I don't know anything about her. I've heard rumors about her though.");
            }
            text(' ');
            if (t.ran === 3) {
              text("I've heard of her, yeah, but I don't know where she is.");
            }
            text(' ');
            if (t.ran === 4) {
              text("Sorry. Can't help. I don't like to stick my nose into things.");
            }
            text(' ');
            if (t.ran === 5) {
              text("This place's swarming with bad blood. Findin' her would be like findin' a needle in a haystack.");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>Here, I hope this is enough for your trouble.</em><br><br><strong>' +
          'Local:</strong> <em>' +
          'Oh. Thanks, good Sir. These will come in handy. Gotta fill up my tobacco pouch. Have a good day.</em>' +
          '<br><br>',
      );
      s.take = 1;
      html('<strong>$50 removed from Inventory!</strong> ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 5) {
    text(' ');
    t.power = 0;
    text(' ');
    if (s.armorwear === 'hulc' || s.armorwear === 'wega') {
      t.power += 10;
    }
    text(' ');
    if (s.cs1_armor === 'hulc' || s.cs1_armor === 'wega') {
      t.power += 10;
    }
    text(' ');
    if (s.cs2_armor === 'hulc' || s.cs2_armor === 'wega') {
      t.power += 10;
    }
    text(' ');
    if (s.cs3_armor === 'hulc' || s.cs3_armor === 'wega') {
      t.power += 10;
    }
    text(' ');
    if (s.cs4_armor === 'hulc' || s.cs4_armor === 'wega') {
      t.power += 10;
    }
    text(' ');
    if (s.adpos === 0) {
      text(
        " You follow the directions given by the local at Moe's Bar, advancing slowly and carefully toward the marked Wright Building – one of many ruined houses lining ",
      );
      linkReplace(
        'Ashford Street.',
        () => {
          html('<strong>Ashford street</strong> ');
          if (s.aca >= 75) {
            html(
              '<div class="green">(Successful Academic skill check!)</div>' +
                ' - an area known for housing several prominent tech industry offices in the Pre-Severance era. ',
            );
          } else {
            html('<div class="red">(Failed Academic skill check (75+))!</div>');
          }
          text('.');
        },
        true,
      );
      html(
        '<br><br>' +
          " There's obviously something going on here – you spot an armor-clad man standing at the entrance to the so-called Wright building. He's brandishing an automatic rifle and shoots you an angry gaze as you approach. ",
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>That's not your usual Marston raider, Commander. He's too well-armed.</em> ");
      }
      html('<br><br><strong>Rifleman:</strong> <em>Oi! Better keep walking. You got no business here.</em> ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "Hey. Why the attitude? Maybe I HAVE business here? I'm looking for someone. Maybe you could help me.</em>" +
          '<br><br>' +
          ' Suddenly, a second man emerges from a dark alcove inside the building, dressed in an unusual armor more commonly reserved for arena fights. <br>' +
          '<br><strong>Rifleman:</strong> <em>Daniel, we got company.</em><br><br><strong>Daniel:</strong> <em>' +
          "(Whispers) Don't use my real name you stupid fuck.</em><br><br>",
      );
      if (t.power >= 20) {
        html(
          " The man, who's name is obviously Daniel, turns silent, fixing his gaze on your high-tech armor. After a short moment, he says in a nervous voice: <br>" +
            '<br><strong>Daniel:</strong> ',
        );
        el('em', {}, () => {
          text('Hello, Sir');
          if (s.followers >= 1) {
            text('s');
          }
          text('. How… can we help you?');
        });
        text(' ');
      } else {
        html(
          ' The man, who obviously goes by the name Daniel, turns toward you: <br><br><strong>Daniel:</strong>' +
            ' <em>What the fuck do you want?</em> ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(" I’m looking for a girl. Her name's ");
        show(s.valkname, '$valkname');
        text(
          ". I'm guessing this is where she's holed up at the moment. Bring her to me, right now. And if you're thinking about causing any trouble, you'd do better to just run off, or you'll be in MORE trouble than you could handle.",
        );
      });
      html(
        '<br><br>' +
          ' The duo of raiders turn silent for a moment, silently weighing the odds of coming out of this alive. <br>' +
          '<br>',
      );
      if (t.power >= 20) {
        html(
          ' <strong>Daniel:</strong> <em>' +
            "(Nervous gaze) Don't know any females by that name, Sir. The only ones livin' here are us two and five more guys, armed to the teeth. Best would be if YOU'D run off instead, so we don't have to set the skies of Marston ablaze. Would be the wisest approach, for the both of us.</em>" +
            ' ',
        );
      } else {
        html(
          ' <strong>Raider:</strong> <em>' +
            "HA. You don't think we could handle ourselves? Try us. We got half-a-dozen other guys that's currently aiming their rifles at you. If you try anything, you'll be food for the wrool cats. Beat it. Last warning!</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(" You've defeated the two raiders and can now search the building they were guarding. ");
    }
    text(' ');
    if (s.adpos === 4) {
      text(
        ' Their temporary abode is in a deplorable state, just like most of the other abandoned buildings occupying the street. ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>Watch your step, Commander.</em> ');
      }
      html("<br><br> Suddenly, you notice a moving shadow further inside the building! There's someone here. ");
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' As you make it into the second room, you spot a young woman standing fearlessly in the open, pointing a heavy revolver toward you. <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(s.valkname, '$valkname');
        text(':');
      });
      html(
        ' <em>Not another step. Put down your weapons.</em><br><br><strong>You:</strong> <em>' +
          "(Smiles) I think it's best if you put down your weapon, girl. You're outmatched. Your friends have been indisposed. It's best if you come with me. Your uncle wants to talk to you.</em>" +
          '<br><br>',
      );
      el('strong', {}, () => {
        show(s.valkname, '$valkname');
        text(':');
      });
      html(
        ' <em>' +
          "HA. I have nothing to say to him. On the count of three, lower your weapons or I'll take you with me to Valhalla. Although I doubt you'd be accepted. </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      t.event = true;
      text(' ');
      s.chance = s.masterstrength;
      text(' ');
      s.chance -= random(60, 70);
      text(' ');
      if (s.melee >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot1 >= 1 && s.cs1_str >= 40) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot2 >= 1 && s.cs2_str >= 40) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot3 >= 1 && s.cs3_str >= 40) {
        s.chance += 10;
      }
      text(' ');
      if (s.cslot4 >= 1 && s.cs4_str >= 40) {
        s.chance += 10;
      }
      text(' You launch out at ');
      show(s.valkname, '$valkname');
      text(
        ' and try to overpower the girl! The moment you start running toward her, she fires her gun, aiming at your heart. ',
      );
      if (s.effect === true) {
        audio('revolverfire', 'play');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " The shot misses and you're able to tackle her to the ground! She hits her head falling down, giving you enough time to shackle her arms before she regains consciousness.  <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(s.valkname, '$valkname');
          text(':');
        });
        html(" <em>You… fucking bastard… I'll make you regret this…</em><br><br>");
        include('Journal');
        text(' ');
        s.quest_aes3 = 3;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            ' The shot hits you hard in your left shoulder and you fall to the ground, severely wounded. The following chaos is all the girl needs to slip out through an alcove and disappear into the ruins of Marston Avenue. <br>' +
            '<br><center> <div class="blink_me"><strong>QUEST FAILED!</strong></div> </center>',
        );
        s.missiontake = true;
        s.quest_aes3 = 99;
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' With ');
      show(s.valkname, '$valkname');
      text("'s hands securely bound behind her back, you ");
      if (s.followers >= 1) {
        text('and your follower');
        if (s.followers >= 2) {
          text('s');
        }
      }
      html(
        ' start heading south, away from the desolated streets of Marston Avenue, through Stokke Hills and into the teeming neighborhood of Watery Eyes, set for Odensborg.    <br>' +
          '<br>',
      );
      el('strong', {}, () => {
        show(s.valkname, '$valkname');
        text(':');
      });
      html(" <em>Why don't we make a deal? What's your name by the way?</em><br><br><strong>You:</strong> ");
      el('em', {}, () => {
        text("I'm ");
        show(s.mctitle, '$mctitle');
        text('. (Confident smile) A pleasure to meet you, ');
        show(s.valkname, '$valkname');
        text('.');
      });
      html('<br><br>');
      show(s.valkname, '$valkname');
      html(
        ' glares at you, smiling back: <br><br><em>' +
          "Let me go, and I'll spare you from the torture of having a mortal enemy for the rest of your life. What do you say?</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "(Laughs) If I'd do that, I'd have a dozen new mortal enemies on my doorstep. Sorry. Offer declined. </em>" +
          '<br><br>',
      );
      show(s.valkname, '$valkname');
      html(
        ' scoffs, tugging lightly against her restraints: <br><br><em>' +
          "So that's it? You drag me halfway across the city just to parade me back to Odensborg like a trophy?</em>" +
          "<br><br><strong>You:</strong> <em>No. Like a responsibility. It's a big difference.</em><br><br>" +
          " She snorts, shaking her head: <br><br><em>You know what they'll do to me when we get there.</em>" +
          "<br><br><strong>You:</strong> <em>I know what you're wanted for. The rest isn't my concern.</em><br>" +
          '<br>',
      );
      show(s.valkname, '$valkname');
      text(' turns silent, gazed fixed forward as you make your way across the big square of Stokke Hills. ');
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      if (s.adpos2 !== 1) {
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        html(
          ' You continue through Watery Eyes, a district buzzing with life - at least when measured against the dead streets you left behind. <br>' +
            '<br> The sight draws more than a few stares from curious urchins and street peddlers. ',
        );
        show(s.valkname, '$valkname');
        text("'s face is obviously familiar in these parts of Ikaanos. ");
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          html(
            ' <em>' +
              "I'll be a few steps back, Commander, protecting our rear. I can almost smell the trouble here.</em> ",
          );
        }
        text(' ');
      } else {
        text(' ');
        addmins(12);
        text(' ');
        s.daycount += 2;
        html(' <strong>You:</strong> ');
        el('em', {}, () => {
          text('So… ');
          show(s.valkname, '$valkname');
          text(
            '. Why trade the comfort of Odensborg for life as a wanted fugitive, barely scraping by in the slums of Westside?',
          );
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(s.valkname, '$valkname');
          text(':');
        });
        html(
          ' <em>' +
            "(Laughs) Oh, you're a talker? Why should I, in Odin's name, invest myself in answering a man who's marching me back in chains?</em>" +
            '<br><br>' +
            ' She glances sideways at you, eyes flicking to the street ahead before settling back on your face: <br>' +
            '<br><em>' +
            'Besides, comfort is overrated. Odensborg wraps you in silk, then squeezes your throat when you stop smiling. When you stop obeying.</em>' +
            '<br><br><strong>You:</strong> <em>' +
            "Well… Most people don't run straight into a death sentence just to make a point. I'd call that stupid. Naive. </em>" +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(s.valkname, '$valkname');
          text(':');
        });
        html(" <em>(Laughs) You have no idea what I've been through, asshole. Don't try to judge me.</em><br><br>");
        show(s.valkname, '$valkname');
        html(' stops for a moment and pulls her restrains, forcing you to grab her and push her forward. <br><br>');
        el('strong', {}, () => {
          show(s.valkname, '$valkname');
          text(':');
        });
        html(
          ' <em>' +
            "I've been a black sheep, a punching bag, and I didn't choose it. I wasn't naïve. I was abused. Mentally tortured. By the wife of the man who's placed a bounty on my head. (Long pause) After my parents died, they never welcomed me into their family. That bitch was bound on breaking me down. She was jealous. I was prettier than her own daughters, had a sharper mind and a stronger arm than all of them combined. <br>" +
            '<br>' +
            " She wanted me to run away. She wanted me to die on the streets of Ikaanos, like a criminal. This was all part of her plan. And you're fulfilling that evil woman's wish. <br>" +
            '<br>' +
            ' My uncle, the Hersir, is actually a decent man. I… almost loved him as a father, and he loved me back. But… His devilish wife made sure to smear our relationship and destroy it.  </em>' +
            '<br><br><strong>You:</strong> <em>' +
            "Sounds terrible. But you had a choice. You're a grown woman, and obviously smart, considering you've been a successful raider up until now.</em>" +
            '<br><br>',
        );
        el('strong', {}, () => {
          show(s.valkname, '$valkname');
          text(':');
        });
        html(
          ' <em>' +
            'Don\'t give me the "you had a choice" speech. You know nothing, probably coming from an uptown household, served your oats with a silver spoon all your life.</em>' +
            '<br><br><strong>You:</strong> ',
        );
        el('em', {}, () => {
          html(
            'HA. You have no idea. Maybe I can give you my story one day. <br><br>' +
              " Ah. Look. We're here. After you, ",
          );
          show(s.valkname, '$valkname');
          text('. ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 9) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
      s.inside = true;
      text(" You move past the guards of Odensborg's great watch tower. The men smile confidently at ");
      show(s.valkname, '$valkname');
      html(
        " as she's lead through the main square and into big hall, where a large crew of Scandi men and women quickly gather when they see the niece of Hakon Eklund being brought back to justice. <br>" +
          '<br>' +
          ' The Hersir, Mr. Eklund, is quickly notified and emerges from an adjacent room, walking up to his niece, eyeing her with a mix of sadness and anger. <br>' +
          '<br> Before addressing the girl, he gazes out at the crowd: <br><br><em>' +
          'Nothing to see here. Get back to your chores!</em><br><br>' +
          ' Most of the crowd dissipates and Mr. Eklund eyes ',
      );
      show(s.valkname, '$valkname');
      html(' silently for a minute before speaking: <br><br>');
      el('em', {}, () => {
        text("You've grown since last time I saw you, ");
        show(s.valkname, '$valkname');
        html(
          '. Both in body and in reputation. A reputation that has permanently damaged the halls which fed you. <br>' +
            '<br>' +
            ' Hur fan tänkte du? Jag är så arg just nu… Tur för dig att vi inte är ensamma här. Då hade jag fan strypt dig! ',
        );
      });
      html('<br><br>');
      show(s.valkname, '$valkname');
      html(
        ' eyes him in silence, condifently, almost with a smile on her face. <br><br>' +
          ' Eklund gives you a nod and continues in the common tongue: <br><br>',
      );
      el('em', {}, () => {
        text('Thank you for bringing her back, ');
        show(s.mctitle, '$mctitle');
        html(
          '. Odensborg owes you for this.  <br><br>' +
            " As for you, young lady, the punishment will be severe. You have not only smeared the reputation of our community; you have also attacked your own people. For that, there's only the death penalty. And what you did to Emma… That was not good, even if I know how she tormented you sometimes. <br>" +
            '<br>' +
            " But giving you the death penalty would be too easy. I actually don't know what to do with you… I'll have to send you away, permanently. Maybe set you on a ship, bound for the fields and mines of New Vetlanda.",
        );
      });
      html(
        '<br><br>' +
          " You notice a flicker of sadness in the Hersir's eyes, like someone watching a family member lying on her death bed: <br>" +
          '<br>',
      );
      el('em', {}, () => {
        text(
          ' (Whispers) The community demands me to punish you for this, you know that. You know how it works. You can never walk the streets of Ikaanos as a free girl again, ',
        );
        show(s.valkname, '$valkname');
        text('.  ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 10) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(
          "(Nods) Hersir Eklund. (Low voice) Maybe I could take her in? You know I'm a licensed slaver. Let me buy her contract as payment for bringing her back. She'll still be in Ikaanos, if you ever want to see her again, but not as a free woman. That will surely satisfy those who've been mistreated. ",
        );
        show(s.valkname, '$valkname');
        text(
          " walks these streets as a slave, bound to someone who's not part of Myrdalen, forever carrying the brand of an indentured servant. Unfree. A life-time's punishment for her crimes. ",
        );
      });
      html('<br><br>');
      show(s.valkname, '$valkname');
      html(
        " scoffs, again: <br><br><em>I'll rather be a wolfshead than wearing a slave's collar.</em><br><br>" +
          '<strong>Hersir Eklund:</strong> ',
      );
      el('em', {}, () => {
        text('You have no saying in this, ');
        show(s.valkname, '$valkname');
        text('. Be silent!');
      });
      html(
        '<br><br> The Hersir contemplates on your offer for a minute before saying: <br><br><em>' +
          " I… don't like the idea, but it might be the least bad option we have right now. It would certainly satisfy the demands from our community, and it is, according to our laws, a fitting punishment. <br>" +
          '<br>' +
          " (Low voice) I can accept under one condition. Make sure she's treated relatively well, given enough food, and not chained to a wall like an animal. Teach her to be humble - teach her the ways of how a good Aesir woman should behave. I trust that can be fulfilled?  </em>" +
          '<br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text('(');
        if (s.corfester >= 190 && s.bondskill >= 80) {
          text('Broad smile');
        } else {
          text('Smile');
        }
        text(
          ") Of course, Hersir. I promise you she'll… eventually be happy and satisfied with her new life in Redhaven. You have my word. ",
        );
        if (s.corfester >= 190 && s.bondskill >= 80) {
          text('In my house, we utilize certain "ways" to teach women to behave. You won\'t be disappointed.');
        }
      });
      html('<br><br><strong>Hersir Eklund:</strong> ');
      el('em', {}, () => {
        html(
          "Good. I'll work out the details with Jarl Hjalmarsson once he's back, and announce her punishment at the next Allting. I will also be travelling to you in a couple of weeks, making sure everything is set up to my liking. <br>" +
            '<br>' +
            " Having her here might cause more problems and further stir the wrath of our community, even if she's imprisoned.  <br>" +
            "<br> We'll talk soon, ",
        );
        show(s.mctitle, '$mctitle');
        text('. ');
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(s.valkname, '$valkname');
        text(':');
      });
      html(
        ' <em>You know why I did what I did, uncle, you know how that bitch…</em><br><br><strong>' +
          'Hersir Eklund:</strong> <em>' +
          "I told you to be silent! (Long pause) Regardless of what's happened, it doesn't give you the right to attack your own people. In my eyes, you became a wolfshead the moment you raised your hands against an oath-brother.</em>" +
          '<br><br><center> <strong>NEW NPC LOCATION UNLOCKED!<br>(Myrdalen)</strong> </center>',
      );
      s.quest_aes3 = 4;
      include('Valk');
      html('<br>');
      include('MissionComp');
      html('<br><br><strong>Standing (Aesir Tribe):</strong><div class="green">+3.</div>');
      s.faction.viking.standing += 3;
    }
    text(' ');
    if (s.adpos === 11) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text("Sending her away sounds good, Hersir. She's in ");
        if (t.faith === true) {
          text("Odin's hands");
        } else {
          text('the hands of the gods');
        }
        text(". I hope they make sure she's punished for her crimes.");
      });
      html('<br><br> The Hersir nods and motions for two guards to take ');
      show(s.valkname, '$valkname');
      html(' away. <br><br><strong>Hersir Eklund:</strong> ');
      el('em', {}, () => {
        html("Look her up in the dungeons. I'll decide her fate later. <br><br> And thank you, ");
        show(s.mctitle, '$mctitle');
        text(
          ", for catching and returning my niece to Odensborg. I have some gold for you – you've earned it. Check back anytime, there might be more work for you soon. ",
        );
      });
      html(
        '<br><br><strong> $5,000 added to Inventory!</strong><br><br><strong>Standing (Aesir Tribe):</strong>' +
          '<div class="green">+3.</div>',
      );
      s.faction.viking.standing += 3;
      s.cash += 5000;
      s.quest_aes3 = 5;
      include('MissionComp');
      text(' ');
    }
    text(' ');
    if (s.adpos === 15) {
      text(' You slowly wake up after the fight. The building is empty, its occupants no longer to be seen. ');
      if (t.genmerc === undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>This life is not for us… We should focus on civilian affairs…</em> ');
      }
      html('<br><br><br><center> <strong>QUEST FAILED!</strong> </center>');
      s.missiontake = true;
      s.quest_aes3 = 99;
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 6) {
    text(' ');
    t.name = s.npc.av55.girlname;
    text(' ');
    t.sleep = s.npc.av55.sleep;
    text(' ');
    if (s.npc.av55.wear === 'naked' || s.npc.av55.wear === 'harness' || s.npc.av55.wear === 'harness2') {
      t.valknude = true;
    }
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.knock = true;
      html(
        " Just as you were about to start inspecting your armory, one of your household members alerts you about a visitor who's waiting down at the courtyard. <br>" +
          '<br> You make your way outside and find Hersir Hakon Eklund, ',
      );
      show(t.name, '_name');
      html(
        "'s uncle, escorted by three armed guards who've just saddled down from a long ride through Ikaanos. <br>" +
          '<br><strong>Hersir Eklund:</strong> <em>' +
          'Thomas, give our horses some water. We will be leaving soon.</em><br><br>' +
          ' The Hersir turns toward you:  <br><br>',
      );
      el('em', {}, () => {
        show(s.mctitle, '$mctitle');
        text(
          ". Glad to see you're here. We've just finished an inspection tour at the docks and I thought I'd stop by to see how my niece is doing. Is she here? ",
        );
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      html(
        " <strong>You:</strong> <em>Yes, you're lucky. (Smiles) I'll fetch her right away, Hersir.</em><br>" +
          '<br> You seek out ',
      );
      show(t.name, '_name');
      text(' and notify her that her uncle is here to visit his niece. ');
      if (s.npc.av55.bondage >= 1) {
        addmins(6);
        s.daycount += 1;
        text(' Due to her current bound state, it takes a couple of extra minutes to release her from her chains. ');
      }
      html('<br><br>');
      if (t.valknude === true) {
        html(
          " The girl, who's not wearing any clothes, makes it out into the courtyard, causing a surprised stare from her uncle. His surprise quickly turns into anger. <br>" +
            "<br><strong>Hersir Hakon:</strong> <em>W… What's this? Why isn't she wearing any clothes? </em><br>" +
            '<br><strong>You:</strong> <em>' +
            "No need to worry, Hersir. It's how we do things up here, part of your niece's program.</em><br><br>",
        );
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        html(' <em>(Blushing) H… Hello uncle.</em><br><br> The Hersir shakes his head before continuing: <br><br>');
        el('em', {}, () => {
          text("I'm here to see how you're doing, ");
          show(t.name, '_name');
          text(". I can see it's obviously not how you're used to things.");
        });
        html('<br><br>');
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        html(
          ' <em>' +
            "Your memory doesn't serve you well, uncle. (Long pause) Your wife did this to me many times.</em>" +
            '<br><br><strong>Hersir Hakon:</strong> <em>' +
            "Eh. I… That was such a long time ago. I'm sorry, I'm sorry about everything. (Long pause) Anyway, I'm here now. And I intend to listen.</em>" +
            ' ',
        );
      } else {
        html(' The girl makes it out into the courtyard, nodding politely at her uncle. <br><br>');
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        html(" <em>I thought you'd forgotten about me, Hakon.</em><br><br><strong>Hersir Hakon:</strong> ");
        el('em', {}, () => {
          text('You are in my thoughts day and night, ');
          show(t.name, '_name');
          text(". Think nothing else. I'm here to see how you're doing, since I care about you.");
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      addmins(24);
      text(' ');
      s.daycount += 4;
      text(' The Hersir spends close to 30 minutes talking to ');
      show(t.name, '_name');
      text(', while also taking a tour of her sleeping accommodations and your courtyard. ');
      if (t.valknude === true) {
        html('<br><br> The fact that ');
        show(t.name, '_name');
        html(' is walking around in the state that she does has upset Hersir Hakon <strong>(-2)</strong>. ');
        s.event -= 2;
        text(' ');
      }
      text(' ');
      if (t.sleep === 3) {
        html(
          '<br><br> Hakon is not impressed <strong>(-1)</strong>' +
            " about his niece's sleeping quarters (The Floor). ",
        );
        s.event -= 1;
        text(' ');
      }
      text(' ');
      if (t.sleep >= 11 && t.sleep <= 19) {
        html(
          '<br><br> Hakon is impressed <strong>(+1)</strong>' +
            ' that his niece sleeps in a well-furnished private room. ',
        );
        s.event += 1;
        text(' ');
      }
      html('<br><br>');
      if (s.npc.av55.happiness <= 9) {
        text(' ');
        show(t.name, '_name');
        html("'s depressed mindset angers The Hersir <strong>(-3)</strong>. <br><br>");
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        html(' <em>(Blank stare)</em> ');
        s.event -= 3;
        text(' ');
      } else if (s.npc.av55.happiness <= 24) {
        text(" It's obvious ");
        show(t.name, '_name');
        html(' is unhappy, which angers The Hersir <strong>(-2)</strong>. <br><br>');
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        html(' <em>I dunno… I feel lost. Almost dead inside.</em> ');
        s.event -= 2;
        text(' ');
      } else if (s.npc.av55.happiness <= 79) {
        text(' Hersir Hakon has nothing to say about ');
        show(t.name, '_name');
        html("'s mindset, which seems to be solid. <br><br>");
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        html(" <em>I've been in worse places. Odensborg is one of them.</em> ");
      } else {
        text(' Hersir Hakon is very content about ');
        show(t.name, '_name');
        html("'s current mindset <strong>(+1)</strong>. It's obvious she's very happy. <br><br>");
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        html(
          ' <em>' +
            "I'm very content with my life. I know my old ways were wrong. Being here has somehow taught me that.</em>" +
            ' ',
        );
        s.event += 1;
        text(' ');
      }
      html('<br><br>');
      if (s.npc.av55.masterlove <= 4) {
        html(' The Hersir is extremely upset <strong>(-3)</strong> about ');
        show(t.name, '_name');
        html("'s disposition toward you.  <br><br>");
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        html(" <em>(Whispers) He's a swine, treating me like a gritter slave. I can't stay here!</em> ");
        s.event -= 3;
        text(' ');
      } else if (s.npc.av55.masterlove <= 19) {
        html(' The Hersir is very upset <strong>(-2)</strong> about ');
        show(t.name, '_name');
        html("'s disposition toward you.  <br><br>");
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text("(Whispers) He's not a good man. ");
          show(s.mctitle, '$mctitle');
          text(' is treating me like a lowborn slave. I will escape, should the chance arise…');
        });
        text(' ');
        s.event -= 2;
        text(' ');
      } else if (s.npc.av55.masterlove <= 59) {
        text(' The Hersir has nothing to say about ');
        show(t.name, '_name');
        html(
          "'s disposition toward you, which appears to be within the normal range one could expect from a slave. <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        html(
          ' <em>' +
            "I guess my new master is alright. Nothing to complain about, even if I'd be in no position to bring up complaints.</em>" +
            ' ',
        );
      } else if (s.npc.av55.masterlove <= 74) {
        html(' The Hersir is impressed <strong>(+2)</strong> about ');
        show(t.name, '_name');
        html("'s disposition toward you.  <br><br>");
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          show(s.mctitle, '$mctitle');
          text(" is a good man. I'm treated well here, uncle.");
        });
        text(' ');
        s.event += 2;
        text(' ');
      } else {
        html(' The Hersir is very impressed <strong>(+4)</strong> about ');
        show(t.name, '_name');
        html("'s disposition toward you.  <br><br>");
        el('strong', {}, () => {
          show(t.name, '_name');
          text(':');
        });
        html(
          ' <em>' +
            "I like him very much. We're almost like… like soulmates. I'm happy things turned out the way they did.</em>" +
            ' ',
        );
        s.event += 4;
        text(' ');
      }
      html('<br><br><strong>Total review score:</strong> ');
      show(s.event, '$event');
      text('. ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(' <strong>Total review score:</strong> ');
      show(s.event, '$event');
      html('. <br><br><strong>Hersir Hakon:</strong>  ');
      if (s.event <= -5) {
        text(' ');
        el('em', {}, () => {
          text("I don't like what I see and what I've heard so far, ");
          show(s.mctitle, '$mctitle');
          text(
            ". You better improve how you're treating my niece or there will be consequences. Consider it a warning.",
          );
        });
        html('<br><br><strong>Standing (Aesir Tribe):</strong><div class="red">-2.</div>');
        s.faction.viking.standing -= 2;
      } else if (s.event <= -2) {
        text(' ');
        el('em', {}, () => {
          text("I can't say I'm happy with how you've treated my niece, ");
          show(s.mctitle, '$mctitle');
          text(
            ". I hope it's just you trying to break her in – I know she can be rebellious, but treating her well was part of our deal. It's not a formal warning of any kind, but I will keep my eyes on you",
          );
          if (s.mcrel.faith === 4) {
            text(', oath-brother');
          }
          text('.');
        });
        html('<br><br><strong>Standing (Aesir Tribe):</strong><div class="red">-1.</div>');
        s.faction.viking.standing -= 1;
      } else if (s.event <= 0) {
        text(' ');
        el('em', {}, () => {
          text('I have no comments on how things are going here; everything seems to be in order. ');
          if (t.valknude) {
            text('Although I would prefer if you dressed ');
            show(s.npc.av55.girlname, '$npc.av55.girlname');
            text(" in something more fitting. Don't let her walk around like that.");
          }
        });
        text(' ');
      } else if (s.event <= 3) {
        text(' ');
        el('em', {}, () => {
          text(
            ' Everything seems to be in order here. That takes a stone off my chest. I have nothing more to say about how my niece is treated. ',
          );
          if (t.valknude === true) {
            text('Although, you should probably do something about her lack of apparel.');
          }
          text(' ');
        });
        text(' ');
      } else {
        text(' ');
        el('em', {}, () => {
          text("I must admit that I'm glad to see how my niece is settling in here");
          if (t.valknude === true) {
            text(', despite her lack of apparel. Do something about that will you?');
          } else {
            text('.');
          }
          html(
            '<br><br>' +
              " She seems happy enough, which makes me happy too. This solution of yours was a great suggestion, and I'm confident things are going to work out well as time progresses. ",
          );
        });
        html('<br><br><strong>Standing (Aesir Tribe):</strong><div class="green">+1.</div>');
        s.faction.viking.standing += 1;
      }
      html('<br><br> Hersir Hakon clears his throat before continuing: <br><br>');
      el('em', {}, () => {
        text(
          "I am going away for a couple of weeks; I'll visit you and my niece again once I return. In the meantime, you can check in at Odensborg if you're looking for more work. There might be something there for you. ",
        );
        if (s.event <= -2) {
          html('<br><br>And I say it again, ');
          show(s.mctitle, '$mctitle');
          text(', I hope things are different once I return.');
        }
        html('<br><br> Good day. ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 7) {
    text(' ');
    if (s.adpos2 === 0) {
      text('  ');
      if (s.adpos === 0) {
        html(
          ' You meet the prerequisites to challenge The Hall Warden of Odensborg.  <br><br>' +
            ' Rune Sigvardsson is a formidable fighter known by many names: "The Raider of Corazon", "The Moustache" and "The Hareborg Berserker".<br>' +
            '<br>' +
            ' According to old traditions, a man of status within The Aesir Tribe can oust another high-ranking member from his position by defeating him in combat. <br>' +
            '<br> You can only participate in one fight every seven days. <br><br><strong>RULES</strong><br>' +
            '<strong>-</strong> You can only enter fights <strong>alone</strong> (clear all Followers).<br>' +
            '<strong>-</strong> You can <strong>only use melee weapons</strong> (unequip all ranged weapons).<br>' +
            '<strong>-</strong> You <strong>cannot use</strong> ultra-tier armors (HULC and WEGA).<br><br>' +
            '<strong>NOTE!</strong><br>' +
            ' Defeating the Hall Warden of Odensborg will permanently lock you to the Aesir faith for the remainder of the game. ',
        );
      }
      text('  ');
      if (s.removeall === true) {
        text(' ');
        include('DelAll');
        text(' ');
        delete s.removeall;
        text(' ');
      }
      text(' ');
      if (s.followers >= 1) {
        el('div', { class: 'storybottom' }, () => {
          el('center', {}, () => {
            hovertip('clear all followers', () => {
              text(' ');
              imageLink(s.imgpath + 'Butt/grclear.png', 'M4Scaving', () => {
                s.removeall = true;
              });
              text(' ');
            });
          });
        });
      }
      text(' ');
    }
    text(' ');
    if (s.adpos2 === 1) {
      text(' ');
      s.epic = true;
      text(' ');
      s.aeschall = 7;
      text(' ');
      if (s.adpos === 0) {
        html(
          ' <strong>You:</strong> <em>' +
            'I challenge you, Rune Sigvardsson, to the ascendant rite of The Aesir. Let us clash and see who emerges as the victor. </em>' +
            '<br><br> Rune laughs and responds: <br><br><em>' +
            "About time. My sword is hungry for blood. Let's go outside. Honor to the one who stands tall when the dust settles.</em>" +
            '<br><br>' +
            ' Jarl Hjalmarsson, who carries The Embryl Crown of The Aesir, is notified about the challenge and nods in approval. <br>' +
            '<br><strong>Jarl Hjalmarsson:</strong> <em>' +
            'So be it. I declare the ascendant rite as valid. (Turns toward the crowd of Odensborg) Everyone, move outside! </em>' +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.m4scaving === 8) {
    text(' ');
    addmins(18);
    text(' ');
    s.daycount += 3;
    text(' ');
    if (s.stampoints >= 7) {
      s.stampoints -= 5;
    }
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.survival;
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    s.chance -= 20;
    text(' ');
    t.survival = true;
    text(' ');
    t.ran = random(1, 10);
    text(' ');
    t.dark = 0;
    text(' ');
    t.stam = 0;
    text(' ');
    t.ape = 0;
    text(' ');
    t.big = 0;
    text(' ');
    t.night = 0;
    text('  ');
    if (s.daycount >= 190 || s.daycount <= 54) {
      s.chance -= 20;
      t.dark += 20;
    }
    text(' ');
    if (s.daycount >= 220 || s.daycount <= 54) {
      s.chance -= 15;
      t.dark += 20;
    }
    text(' ');
    if (t.dark >= 1 && s.quest_aes4task1 === 15 && s.quest_aes4chname === 'The Maw of Darkness') {
      t.dark += 10;
      s.chance -= 10;
    }
    text(' ');
    if (s.mctraitwild >= 100) {
      s.chance += 15;
    }
    text(' ');
    if (s.quest_aes4task1 === 8) {
      text(' ');
      s.chance -= 15;
      t.ape += 15;
    }
    text(' ');
    if (s.quest_aes4task1 >= 9) {
      text(' ');
      s.chance += 15;
      t.big += 15;
    }
    text('  ');
    if (s.quest_aes4task1 === 12 && t.dark <= 0) {
      text(' ');
      s.chance -= 50;
      t.night += 50;
    }
    text(' ');
    if (s.stampoints <= 29) {
      s.chance -= 10;
      t.stam += 10;
    }
    text(' ');
    if (s.stampoints <= 19) {
      s.chance -= 10;
      t.stam += 10;
    }
    text(' ');
    if (s.stampoints <= 9) {
      s.chance -= 10;
      t.stam += 10;
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      t.ran = random(1, 4);
      text(' ');
      if (t.ran === 1) {
        text('You continue tracking your target through ');
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text("'s thick undergrowth.");
      }
      text(' ');
      if (t.ran === 2) {
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text(
          "'s vegetation offered a much tougher challenge than you anticipated but you're certain your target is close by.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('You make another push through a large swath of thick forest, hoping that ');
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text(' will soon reveal your prize.');
      }
      text(' ');
      if (t.ran === 4) {
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text("'s deeper regions offer an unforgiving challenge but you move forward, bent on honoring The Wolf Oath.");
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran === 1) {
        text('You push into the thick forests of ');
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text(
          ", its damp air heavy with the scent of rot and wet bark. Somewhere up ahead is the last known location of the target you've been tasked to take down.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text('You push into the marshes of ');
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text(
          ', which swallow your boots with every step as you follow a small brook that leads deeper into the wilds.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('You advance through ');
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text(
          "'s tangled undergrowth, past a deep holler once used by miners, scanning the treeline for any movement, quietly listening and observing the area.",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          'Dark pools of odd-looking water, partly obscured by dungah moss, cover the paths as you head deeper into the heart of ',
        );
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text('. Fresh tracks in the muck confirm you are close!');
      }
      text(' ');
      if (t.ran === 5) {
        text('A trail of snapped branches leads you into the shadowed heart of ');
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text(" – your target can't be far away.");
      }
      text(' ');
      if (t.ran === 6) {
        text('The canopy of ');
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text(
          ' blocks much of the light, partly obscuring the path up ahead. Your target must be somewhere around here.',
        );
      }
      text(' ');
      if (t.ran === 7) {
        text('After making your way over a small, shallow river, you move further into the heart of ');
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text(', careful not to alert whatever lurks beyond the mist-covered trees.');
      }
      text(' ');
      if (t.ran === 8) {
        text('The forest floor of ');
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text(
          ' is thick with dungah-moss and ferns. You move through the undergrowth like a tiger stalking its prey, carefully observing the surroundings of any prints left by your target.',
        );
      }
      text(' ');
      if (t.ran === 9) {
        text('The heart of ');
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text(
          ' is covered in a heavy fog, obscuring your vision as you follow faint impressions in the mud. Your target must be close.',
        );
      }
      text(' ');
      if (t.ran === 10) {
        text('You begin the hunt by following a small brook that leads further into ');
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text(
          '. The forest is thick with undergrowth and the chirping sounds of insects. According to your map, this is the place where your target was last seen. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.dark >= 1) {
      html('<br><br>');
      el('strong', {}, () => {
        text('Darkness Effect (-');
        show(t.dark, '_dark');
        text(' Chance penalty)!');
      });
      text(' ');
    }
    text(' ');
    if (t.stam >= 1) {
      html('<br><br>');
      el('strong', {}, () => {
        text('Exhaustion Effect (-');
        show(t.stam, '_stam');
        text(' Chance penalty)!');
      });
      text(' ');
    }
    text(' ');
    if (t.ape >= 1) {
      html('<br><br>');
      el('strong', {}, () => {
        text('Beryll ape effect (-');
        show(t.ape, '_ape');
        text(' Chance penalty)!');
      });
      text(' ');
    }
    text(' ');
    if (t.big >= 1) {
      html('<br><br>');
      el('strong', {}, () => {
        text('Big game Effect (+');
        show(t.big, '_big');
        text(' Chance bonus)!');
      });
      text(' ');
    }
    text(' ');
    if (t.night >= 1) {
      html('<br><br>');
      el('strong', {}, () => {
        text('Nocturnal game Effect (-');
        show(t.night, '_night');
        text(' Chance penalty)!');
      });
      text(' ');
    }
    html('<br><br>');
    for (t.fo of values(s.npc)) {
      text(' ');
      if (t.fo.dayblock === 999 && t.fo.survival >= 60) {
        text(' ');
        s.chance += 10;
        text(' ');
        t.fol = true;
        text(' ');
        show(t.fo.girlname, '_fo.girlname');
        html(' assists you in tracking down the target <strong>(+10 Chance bonus)</strong>!');
        s.chance += 10;
        html('<br>');
        if (t.fo.traitwild >= 51) {
          show(t.fo.girlnames, '_fo.girlnames');
          html(' Wildborn Trait provides an additional <strong>+5 Chance bonus!</strong><br>');
        }
        text(' ');
        if (t.fo.tempstamina >= 10) {
          t.fo.tempstamina -= 5;
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.fol === true) {
      html('<br>');
    }
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      s.missiontake = true;
      text(' ');
      t.scent = either('a campfire', 'rotten flesh', 'unwashed bodies', 'brown leather', 'feces');
      text(' ');
      t.tribe = either('The Blackfangs', 'our tribe', 'our king', 'The Skull Crushers', 'our tribe');
      text(' ');
      t.where = either(
        'in a clearing',
        'next to an abandoned cottage',
        'next to a small river',
        'underneath a large haal-tree',
        'inside a small canyon',
        'inside a small, natural shelter',
        'between two enormous haal-trees',
        'in an opening',
        "outside a desolated hunter's cottage",
        'in a small clearing',
        'in the middle of a small meadow',
        'resting next to a large pile of rocks',
      );
      text(' ');
      include('Success');
      html('<br><br>');
      if (s.quest_aes4task1 === 1) {
        text("Suddenly, you're able to hear the characteristic cries of wrool cats further up ahead! ");
        s.neen = 31;
        text(' ');
      }
      text(' ');
      if (s.quest_aes4task1 === 2) {
        text('The droning, buzzing sound of chanoga wasps suddenly seeps into ');
        show(s.quest_aes4locdisplay, '$quest_aes4locdisplay');
        text("'s serene atmosphere. Your target is very close! ");
        s.neen = 32;
        text(' ');
      }
      text(' ');
      if (s.quest_aes4task1 === 3) {
        text(
          "Suddenly, you're able to hear the grunts of something part-human, part-abomination further up ahead. You've found the dengi's holdout! ",
        );
        s.neen = 33;
        text(' ');
      }
      text(' ');
      if (s.quest_aes4task1 === 4) {
        text('After catching the scent of ');
        show(t.scent, '_scent');
        text(
          ', you follow a narrow path that leads up to a clearing where your target, a group of dengis are currently holding out! ',
        );
        s.neen = 34;
        text(' ');
        t.dengisay = true;
        text(' ');
      }
      text(' ');
      if (s.quest_aes4task1 === 5) {
        text("You're able to catch the scent of ");
        show(t.scent, '_scent');
        text(
          " before you actually find them huddling underneath a fallen haal tree - the group of dengis you've been hunting! ",
        );
        t.dengisay = true;
        s.neen = 35;
        text(' ');
      }
      text(' ');
      if (s.quest_aes4task1 === 6) {
        text(
          "There they are, one hundred yards away, occupying a small clearing – a group of well-armed dengis, the beasts you've been searching for! ",
        );
        t.dengisay = true;
        s.neen = 35;
        text(' ');
      }
      text(' ');
      if (s.quest_aes4task1 === 7) {
        text(
          " The faint clicking from their mandibles is what gives them away – inside a small cavern, you can hear, and smell, the swarm of noxipedes that've festered in this area for way too long. ",
        );
        s.neen = 36;
        text(' ');
      }
      text(' ');
      if (s.quest_aes4task1 === 8) {
        text('The ape was pretty hard to track down, but you manage to find the man-like beast ');
        show(t.where, '_where');
        text(', deep in the very center of the forest. ');
        s.neen = 37;
        text(' ');
      }
      text(' ');
      if (s.quest_aes4task1 >= 9 && s.quest_aes4task1 <= 10) {
        text(
          'You can hear the charuck thumping through the forest from several hundred yards away. After closing in carefully, you finally spot the beast ',
        );
        show(t.where, '_where');
        text('! ');
        s.neen = 38;
        text(' ');
      }
      text(' ');
      if (s.quest_aes4task1 === 11) {
        text(
          'The baneclaw leaves large footprints as it moves through the forest – you follow a trail for about a mile or two before finally spotting the beast next to a small water pool! ',
        );
        s.neen = 39;
        text(' ');
      }
      text(' ');
      if (s.quest_aes4task1 === 12) {
        text(' ');
        if (t.night >= 1) {
          text(
            "You're able to spot the ferocious pair of night stalkers as they're moving carefully through a dark part of the forest!",
          );
        } else {
          text(
            ' After nightfall, the hunter eventually becomes the hunted. In the blink of an eye, a pair of enormous night stalkers burst from the darkness, lunging at you before you have a chance to react! ',
          );
          t.noleave = true;
          text(' ');
        }
        text(' ');
        s.neen = 43;
        text(' ');
      }
      text(' ');
      if (s.quest_aes4task1 === 13) {
        text(
          "The enormous charuck you've been tracking is finally spotted as it moves through the canopy – your target is just 100 yards away! ",
        );
        s.neen = 40;
        text(' ');
      }
      text(' ');
      if (s.quest_aes4task1 === 14) {
        text(
          "The large baneclaw is finally spotted inside a clearing – you've been able to follow its large claw tracks for about a mile, tensions growing almost unbearable. But there it is, your target. ",
        );
        s.neen = 41;
        text(' ');
      }
      text(' ');
      if (s.quest_aes4task1 === 15) {
        text(
          "The gargantuan charuck you've been tracking, big as a small factory building in Westside, is finally spotted as it moves through the canopy further up ahead! ",
        );
        s.neen = 42;
        text(' ');
      }
      text(' ');
      s.combat = 199;
      text(' ');
      if (t.dengisay === true) {
        html('<br><br>');
        t.ran = random(1, 10);
        html('<strong>Dengi:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('(Incoherent grunts)');
          }
          text(' ');
          if (t.ran === 2) {
            text('(Grunting) Eat. Tomorrow we raid!');
          }
          text(' ');
          if (t.ran === 3) {
            text('(Deep, unnatural voice) Man-flesh taste good. Tomorrow we hunt more!');
          }
          text(' ');
          if (t.ran === 4) {
            text('(Grunting voice) Give me sword. No play. I crush your skull!');
          }
          text(' ');
          if (t.ran === 5) {
            text('(Deep voice) Today we hunted beasts. Tomorrow we hunt village women. Good prize coming for ');
            show(t.tribe, '_tribe');
            text('.');
          }
          text(' ');
          if (t.ran === 6) {
            text('(Shoves one of his fellow dengis) You fought not well. Tomorrow I will eat your head if you fail ');
            show(t.tribe, '_tribe');
            text(' again.');
          }
          text(' ');
          if (t.ran === 7) {
            text('(Raises a primitive waterskin and drinks from it) Tomorrow, ');
            show(t.tribe, '_tribe');
            text(' will own this land!');
          }
          text(' ');
          if (t.ran === 8) {
            text(
              '(Pushes one of his fellow dengis to the ground and takes his waterskin) You are puny. The gods will surely make you die in combat tomorrow.',
            );
          }
          text(' ');
          if (t.ran === 9) {
            text(
              "(Deep, unnatural voice) Tomorrow, we take village girls and have a king's dinner. That surely pleases the gods.",
            );
          }
          text(' ');
          if (t.ran === 10) {
            text('(Points toward one of his fellow dengis) I am the ruler of ');
            show(t.tribe, '_tribe');
            text('. Tomorrow, I will have your head if you fight like woman again.');
          }
          text(' ');
        });
        text(' ');
        if (t.genmerc !== undefined) {
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' (Whispers)  ');
            if (t.ran === 1) {
              text('Savage beasts…');
            }
            text(' ');
            if (t.ran === 2) {
              text("Look at that big guy over there. I'll leave him to you, Commander.");
            }
            text(' ');
            if (t.ran === 3) {
              text("Well… You're done with your last hunt, animals. ");
            }
            text(' ');
            if (t.ran === 4) {
              text('Gods… The smell…');
            }
            text(' ');
            if (t.ran === 5) {
              text('I wonder what they do to those women they capture. Death is probably a better alternative. ');
            }
            text(' ');
            if (t.ran === 6) {
              text('HA. No easy life being a dengi.');
            }
            text(' ');
            if (t.ran === 7) {
              text('Not gonna happen, animals…');
            }
            text(' ');
            if (t.ran === 8) {
              text('That big guy most be their leader.');
            }
            text(' ');
            if (t.ran === 9) {
              text('They… eat women? Damn, we must destroy this scourge.');
            }
            text(' ');
            if (t.ran === 10) {
              text('That big guy over there. Look at his sword…');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      }
      text(' ');
    } else {
      text(' ');
      include('Fail');
      html('<br><br>');
      t.ran = random(1, 10);
      if (t.ran === 1) {
        text("The undergrowth is silent and still. You're unsuccessful in tracking down your prey.");
      }
      text(' ');
      if (t.ran === 2) {
        text('The forests yield no sign of movement. You fail to locate your quarry.');
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "The canopy offers no hint of life – at least not of the type you're searching for. Your hunt has proven fruitless so far.",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text("Broken branches and disturbed mud lead nowhere. You're unsuccessful in finding your target.");
      }
      text(' ');
      if (t.ran === 5) {
        text("The forest echoes with emptiness. You're unsuccessful in tracking down your prey right now.");
      }
      text(' ');
      if (t.ran === 6) {
        text(
          " You're unsuccessful in tracking down your prey. Mist and shadows obscure all paths, leading to nothing.",
        );
      }
      text(' ');
      if (t.ran === 7) {
        text('The trail you followed grows faint and vanishes. You are unable to track your prey right now.');
      }
      text(' ');
      if (t.ran === 8) {
        text("The wildlife is unnaturally quiet. You're unsuccessful in tracking down your prey.");
      }
      text(' ');
      if (t.ran === 9) {
        text('You cannot locate your target right now – the forests around you leave very little in terms of tracks.');
      }
      text(' ');
      if (t.ran === 10) {
        text("The tracks have gone cold. You're unsuccessful in tracking down your prey right now.");
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 9) {
    text(' ');
    t.req = 50;
    text(' ');
    if (s.mcpower >= 20) {
      t.req += 40;
    }
    text(' ');
    if (s.mcpower >= 50) {
      t.req += 20;
    }
    text(' ');
    if (s.credit >= 25000) {
      t.req += 20;
    }
    text(' ');
    if (s.credit >= 50000) {
      t.req += 30;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 0) {
      t.req += 40;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 9) {
      t.req += 20;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 19) {
      t.req += 20;
    }
    text(' ');
    if (s.days >= 300) {
      t.req += 40;
    }
    text(' ');
    if (s.days >= 1000) {
      t.req += 40;
    }
    text(' ');
    if (s.diff >= 3) {
      t.req += 20;
    }
    text(' ');
    if (s.courtlevel === 5) {
      t.high = 1;
    }
    text(' ');
    if (s.quest_smr >= 63 && s.hawaii !== 3) {
      text(' ');
      t.high = 2;
    }
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You approach the gates of Marston Fort and demand an audience with the man in charge. <br><br>' +
          ' The guards are less than welcoming, however. What begins as a simple request quickly devolves into a heated exchange of threats, insults and challenges.  <br>' +
          '<br> Eventually, the gate captain agrees.  <br><br>' +
          ' After a tense wait beneath the watchful eyes of the garrison, the heavy gates open and you are escorted into the fort to meet its commander. <br>' +
          '<br>',
      );
      if (s.marschar === 1) {
        html(' <strong>Raider chief:</strong> ');
        el('em', {}, () => {
          text('Yeah, what the fuck do you want? ');
          if (t.high >= 1) {
            text("Oh. Yer a familiar face. Everyone. It's ");
            show(s.mctitle, '$mctitle');
            text('. What are you here for?');
          }
        });
        text(' ');
      } else if (s.marschar === 2) {
        html(' <strong>Warlord:</strong> ');
        el('em', {}, () => {
          text('(Laughs) Usually, we only allow naked, young girls walk into our fort alive. What do you want? ');
          if (t.high >= 1) {
            text("(Eyes you suspiciously) Wait a sec. You're ");
            show(s.mctitle, '$mctitle');
            text('. What brings me the honor?');
          }
        });
        text(' ');
      } else if (s.marschar === 3) {
        html(' <strong>Space Marine:</strong> ');
        el('em', {}, () => {
          text('(Nods at the Guard who escorts you) Sergeant. How am I talking to? What do you want? ');
          if (t.high >= 1) {
            text("Hm. You're ");
            show(s.mctitle, '$mctitle');
            text(", right? What are you doin' so far down south?");
          }
        });
        text(' ');
      } else if (s.marschar === 4) {
        html(
          ' <strong>Suragoi:</strong> <em>' +
            '(Nods respectfully) Few come this far uninvited. What do you want, Ryōshu?</em> ',
        );
      }
      html('<br><br><strong>AVAILABLE ACTIONS</strong><br> • ');
      if (s.marspro >= 1) {
        html('<div class="green">[PAID!]</div>');
      }
      el('strong', {}, () => {
        text('Pay protection fee ($');
        show(t.req, '_req');
        text('/day):');
      });
      text(
        " Based on your current status and Ikaanos' Control Value, you may pay a daily protection fee to the garrison of Marston Fort. While Marston Fort remains occupied and the fee is maintained, a planned Household Raider Attack has a 90% chance of being diverted. ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          "I want your men to extend their protection to my household. Raiders have become a nuisance, and I'd rather deal with the problem before it turns into a disaster. </em>" +
          '<br><br>',
      );
      if (s.marschar === 1) {
        html(
          ' <strong>Raider chief:</strong> <em>' +
            'Well, that can be arranged if the gold keeps coming. Many raiders pass through Marston Swamps, and as the gatekeepers of this domain, we maintain firm control over who comes and goes. (Shakes your hand) We have an agreement.</em>' +
            ' ',
        );
      } else if (s.marschar === 2) {
        html(' <strong>Warlord:</strong> ');
        el('em', {}, () => {
          html(
            "Ah. You're not the first one comin' here asking for our protection. We're able to sit idly, cashin' in on Skyguard's incompetence. Not that we're bored, though. Got lots of pussy to entertain us with (laughs). Keep the gold comin', and we'll guarantee your protection.  <br>" +
              '<br>',
          );
          if (t.high === 1) {
            text("You can return to yer senate and continue the bickerin' without any fear. We got this.");
          }
          text(' ');
          if (t.high === 2) {
            text(
              "You can stay in the palace, screwin' that girl who everyone's talkin' about. Without any worry. We got this under control.",
            );
          }
          text(' ');
        });
        text(' ');
      } else if (s.marschar === 3) {
        html(
          ' <strong>Space Marine:</strong> <em>' +
            "Of course, we can arrange something, warlord. My crew is not your ordinary riff-raff of bandits. We're… filling in where Skyguard fails. Keep the money coming and we'll guarantee your safety.</em>" +
            ' ',
        );
      } else if (s.marschar === 4) {
        html(
          ' <strong>Suragoi:</strong> <em>' +
            '(Long pause) An arrangement can be made. The Oracle needs gold to tame her lands. Deliver it, and her Sogekihei will guarantee your safety. </em>' +
            ' ',
        );
      }
      html('<br><br>');
      el('center', {}, () => {
        el('div', { class: 'blink_me' }, () => {
          el('strong', {}, () => {
            text('PROTECTION DEAL SIGNED ($');
            show(t.req, '_req');
            text('/DAY)!');
          });
        });
      });
      html(
        '<br><strong>NOTE!</strong><br> The deal will be immediately terminated if:<br>' +
          ' • You attack Marston Fort.<br> • Skyguard takes out Marston Fort.<br>' +
          ' • You have insufficient funds and fail to pay [Protection Fee: $',
      );
      show(t.req, '_req');
      html('].<br>');
      s.missiontake = true;
      s.marspro = t.req;
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 10) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      t.ran = random(1, 10);
      html(
        ' As you and Celeste are about to head down to the cellar, Connor Sunderland suddenly storms into the room, his eyes lit with anger: <br>' +
          '<br><strong>Connor:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("What the hell do you think you're doing? Hands off that girl, you bastard.");
        }
        text(' ');
        if (t.ran === 2) {
          text('What the hell? I know I owe you much, ');
          show(s.pcFirstName, '$pcFirstName');
          text(', but I still cannot allow you to use Celeste like this.');
        }
        text(' ');
        if (t.ran === 3) {
          text("You two won't be spending any time down here together, is that understood?");
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "What the fuck do you think you're doing, Commander? That's my girl and I won't allow you to touch her, not in here.",
          );
        }
        text(' ');
        if (t.ran === 5) {
          html(
            "What do you think you're doing? Celeste is not ready for… for THIS! By the Gods, I thought we had a silent arrangement, Commander. <br>" +
              '<br>(Eyes Celeste) Get upstairs. NOW!',
          );
        }
        text(' ');
        if (t.ran === 6) {
          text(
            "This ends here, before something bad happens. Understood, Commander? I won't stop you from courting Celeste but this? No fucking way.",
          );
        }
        text(' ');
        if (t.ran === 7) {
          text('No fucking way. Get upstairs, Celeste. Now. And you, Commander… I thought you were a decent guy.');
        }
        text(' ');
        if (t.ran === 8) {
          text('COMMANDER! This is a fucking no, understood. (Sighs) Celeste, return upstairs.');
        }
        text(' ');
        if (t.ran === 9) {
          text('WHAT are you two doing down here? Commander, I cannot allow this. Understood?');
        }
        text(' ');
        if (t.ran === 10) {
          text(
            "Commander! I have to shut this down. I know the state of things and I know the kind of stuff you're doing to your slaves but Celeste? No fucking way I can allow that.",
          );
        }
        text(' ');
      });
      html('<br><br><strong>Celeste:</strong> ');
      el('em', {}, () => {
        text('  ');
        if (s.cel_willpower <= 0 && s.cel_likesadist <= 59) {
          text(' ');
          if (t.ran === 1) {
            text('But… Master only meant to show me… his ways…');
          }
          text(' ');
          if (t.ran === 2) {
            text('(Relieved sigh) Master only wanted me to… enjoy myself…');
          }
          text(' ');
          if (t.ran === 3) {
            text('(Looks down on the floor, shaking)…');
          }
          text(' ');
          if (t.ran === 4) {
            text("(Relived sigh) I… I don't believe Master intended to hurt me, father.");
          }
          text(' ');
          if (t.ran === 5) {
            text('(Obedient nod) Yes, father.');
          }
          text(' ');
          if (t.ran === 6) {
            text('(Obedient eyes dart nervously between you and Connor)…');
          }
          text(' ');
          if (t.ran === 7) {
            text("I will, father… Master… didn't mean no harm…");
          }
          text(' ');
          if (t.ran === 8) {
            text('Yes, papa.');
          }
          text(' ');
          if (t.ran === 9) {
            text('(Fake smile) It was… me, who wanted to go down here. I worsh… I love my Master very much, father.');
          }
          text(' ');
          if (t.ran === 10) {
            text('(Looks down on the floor nervously)…');
          }
          text('  ');
        } else if (s.cel_likesadist >= 60) {
          text(' ');
          if (t.ran === 1) {
            text(
              "What… What are you doing down here? I love what he does to me! I'm a grown girl. You can't command me like that.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text("He sure can, father. I enjoy it! You're so awkward.");
          }
          text(' ');
          if (t.ran === 3) {
            text("(Fierce voice) I'm a grown woman. You can't decide over me.");
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "I'm NOT your girl. I WANT him to take me down here and fuck me senseless. That's my fucking decision. You're so lame.",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text("I AM! I am fucking ready. Damn, you're really awkward sometimes. ");
          }
          text(' ');
          if (t.ran === 6) {
            text("You're so awkward, dad. I want this? Can't you understand that?");
          }
          text(' ');
          if (t.ran === 7) {
            text(
              "Screw you, dad. I wanted this! I really did. It's my choice. I like to have my body tied up and used by Mr. ",
            );
            show(s.pcLastName, '$pcLastName');
            text('.');
          }
          text(' ');
          if (t.ran === 8) {
            text("Stop screaming! I wanted to come down here. Oh, you're so… full of it.");
          }
          text(' ');
          if (t.ran === 9) {
            text(
              "That's not up to you. DAMN, I knew having you around would mean trouble. I actually enjoy what he's doing to me. He can fuck me all he wants. ",
            );
          }
          text(' ');
          if (t.ran === 10) {
            text("He's doing it because he loves them! Something you'll never understand. Fuck, you're so awkward.");
          }
          text('  ');
        } else if (s.cel_masterlove <= 59) {
          text(' ');
          if (t.ran === 1) {
            text("(Relieved smile) I'll go, right away, father. You can find me in my room.");
          }
          text(' ');
          if (t.ran === 2) {
            text('(Relived sigh)…');
          }
          text(' ');
          if (t.ran === 3) {
            text("(Relived sigh)… I'll be in my room…");
          }
          text(' ');
          if (t.ran === 4) {
            text("I… I'll be in my room.");
          }
          text(' ');
          if (t.ran === 5) {
            text('Yes father.');
          }
          text(' ');
          if (t.ran === 6) {
            text("(Relieved sighs)… I'll be in my room upstairs.");
          }
          text(' ');
          if (t.ran === 7) {
            text("Okay, father. I'll go to my room.");
          }
          text(' ');
          if (t.ran === 8) {
            text('Yes, dad.');
          }
          text(' ');
          if (t.ran === 9) {
            text('(Looks down on the floor in silence)…');
          }
          text(' ');
          if (t.ran === 10) {
            text('(Long pause) I will return upstairs… We can speak about this in my room, father.');
          }
          text('  ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text("You can't decide that! You're so awkward.");
          }
          text(' ');
          if (t.ran === 2) {
            text("(Sighs) You're so fucking awkward… ");
          }
          text(' ');
          if (t.ran === 3) {
            text("You're not our boss! Damn you, dad. I hate you!");
          }
          text(' ');
          if (t.ran === 4) {
            text("I like him, okay? That's not up for you to decide.");
          }
          text(' ');
          if (t.ran === 5) {
            text("Stop it! You're so awkward. Why did you come down here? You wanna watch?");
          }
          text(' ');
          if (t.ran === 6) {
            text("(Disappointed sigh)… You're so lame dad. I like Mr. ");
            show(s.pcLastName, '$pcLastName');
            text('. He can be… hard sometimes but I want to learn how to enjoy it.');
          }
          text(' ');
          if (t.ran === 7) {
            text('Stop commanding me like that! I want ');
            show(s.pcFirstName, '$pcFirstName');
            text(" to teach me his ways, okay? That's not up for you to decide.");
          }
          text(' ');
          if (t.ran === 8) {
            text("I'm not a little girl anymore. I'm a grown woman. Damn, you're so AKWARD!");
          }
          text(' ');
          if (t.ran === 9) {
            text("(Sighs) So you're the boss of this household now? Damn, you embarrass me. I want ");
            show(s.pcFirstName, '$pcFirstName');
            text(" to teach me his ways. You can't stand in the way of that.");
          }
          text(' ');
          if (t.ran === 10) {
            text("You really don’t understand, do you, dad? You're so awkward. ");
          }
          text(' ');
        }
        text(' ');
      });
      html(
        '<br><br> Celeste walks out to the cellar corridor, leaving the two of you alone. <br><br>' +
          " Connor's <strong>Affection (-5)</strong> and <strong>Anger (+2)</strong> have been modified! ",
      );
      s.npc.av23.masterlove -= 5;
      s.npc.av23.scarefactor += 2;
      html(
        '<br><br>' +
          ' One of these factors must be true if you want to perform an undisturbed training room session with Celeste: <br>' +
          '<br> • Connor is busy at work or assigned to Colonial properties.<br>' +
          " • Connor is dismissed from your Household.<br> • Connor's Health is below 5.<br>" +
          " • Connor's Corruption is 90+.<br> • You're married to Celeste Sunderland.<br>",
      );
      delete s.cel_willpower;
      delete s.cel_likesadist;
      delete s.cel_masterlove;
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 11) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You lead Stacey into your office and shut the door behind you. <br><br><strong>You:</strong> <em>' +
          "Alright, Stacey. It's time we figured out our next move. And I don't mean chasing relics. I need to find my brother... and uncover whoever destroyed your business, sold you into slavery and set all of this in motion. We're obviously dealing with something dangerous here.</em>" +
          '<br><br>' +
          ' Stacey takes a deep breath and gives you a serious nod. Without a word, she crosses the room to a nearby cupboard and returns with a stack of worn notes, maps and weathered documents. She spreads them across your desk. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "Alright. I've been looking into all of this. After studying Atlow's notes, I believe I'm close to finding the location of this \"Gendril's Drift\" within Riker's Canyon.</em>" +
          '<br><br> She gestures toward the desk. <br><br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        if (s.npc.av45.willpower <= 4) {
          text(
            "We should sit down, Master, so I can explain and show everything I've found. I'll bring a light. Hold on.",
          );
        } else {
          text("Come, let's sit. I'll bring a light so I can show you what I've found.");
        }
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' You both settle into the chairs on opposite sides of the desk. Stacey carefully unrolls a large, weathered map and weighs down its corners with a few heavy books before arranging several handwritten notes around it.  <br>' +
          '<br>' +
          " Some pages are covered in notes copied from Atlow's letter, while others contain her own observations and hastily sketched landmarks. She moves her finger over the map and stops at a red-circled location. ",
      );
      if (s.npc.av45.willpower <= 4) {
        text('The girl looks up at you with an obedient gaze before taking a deep breath.');
      }
      html('<br><br><strong>Stacey:</strong> ');
      el('em', {}, () => {
        text(
          ' Fortunately, these notes were classified as part of my personal belongings and transferred along with me after you purchased my contract',
        );
        if (s.npc.av45.willpower <= 4) {
          text(' and I became your loyal slave');
        }
        text('. Look here');
        if (s.npc.av45.willpower <= 4) {
          text(', ');
          show(s.npc.av45.callname, '$npc.av45.callname');
        }
        text(
          ". Riker's Canyon lies along the southern reaches of the Beryll Mountain Range, buried deep within the Celior region. It's one of the most isolated places in the known areas around Ikaanos. Even seasoned hunters, prospectors and freebooters rarely venture there.",
        );
      });
      html('<br><br> She leans back and gives you a serious gaze: <br><br>');
      el('em', {}, () => {
        text("From what I've been able to find");
        if (s.npc.av45.willpower <= 4) {
          text(', Master');
        }
        html(
          ", the terrain is unforgiving with steep cliffs and ancient landslides that make travel dangerous, even before you consider the wildlife. Going there means we'll need a powerful crew that knows how to protect itself. <br>" +
            '<br>' +
            " But we still don't have enough information about where they actually went, and who sponsored this expedition. I think we could find out more about this Atlow fellow at the Historical Society. That should be our next step. ",
        );
        if (s.npc.av45.willpower <= 4) {
          text('If it sounds good to you, ');
          show(s.npc.av45.callname, '$npc.av45.callname');
          text('.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' You lean over the desk and begin studying the weathered map. It depicts the heartland of the Ikaanian Republic, with a single location circled in red ink near the southwestern edge. <br>' +
          '<br><strong>You:</strong> <em>' +
          "Hmm... So, we make our way to Kahill Outpost, hire a boat to carry us west to Gritter's Cove, and from there we head inland into the mountains.</em>" +
          '<br><br> Stacey nods',
      );
      if (s.npc.av45.willpower <= 4) {
        text(' obediently');
      }
      html(' and replies: <br><br>');
      el('em', {}, () => {
        text('Exactly');
        if (s.npc.av45.willpower <= 4) {
          text(', ');
          show(s.npc.av45.callname, '$npc.av45.callname');
          text(', you have everything mapped out already (careful smile)');
        }
        html(
          ". Reaching Kahill shouldn't present any real difficulties. Merchants and supply vessels travel there all the time, unless there are pirates about. It's beyond Gritter's Cove that our REAL problems begin. <br>" +
            '<br>' +
            " Once we leave Gritter's Cove, there'll be no settlements, no roads worth mentioning and no one coming to rescue us if things go wrong. ",
        );
        if (s.npc.av45.willpower <= 4) {
          text('Of course, I am very well aware that you can handle yourself perfectly well, ');
          show(s.npc.av45.callname, '$npc.av45.callname');
          text('.');
        }
        html(
          '<br><br>' +
            " I'll leave the security arrangements to you. We'll need a handful of hardened marksmen. Fortunately, I believe your connections isn't exactly lacking in capable fighters.",
        );
      });
      html(
        '<br><br> She taps the map again. <br><br><strong>Stacey:</strong> <em>' +
          "As for me, I'll handle the route and navigation. I've spent enough time studying Atlow's notes to retrace his expedition. If Gendril's Drift truly exists, I can get us there... assuming nothing kills us first. But we need more information. And you know where we have to go first.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Alright, Stacey. I'll prepare a visit the historical society. Make yourself ready.</em><br><br>" +
          '<strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        if (s.npc.av45.willpower <= 4) {
          text(
            "Right away, Master. Oh, and this is just a humble suggestion… It's best if you'd dress in formal attire. It's always easier to extract information if you're even more presentable than what you normally are.",
          );
        } else {
          text(
            "Good. Make sure to dress in… formal attire. It's always easier to extract information if you're representable.",
          );
        }
        text(' ');
      });
      s.quest_bro = 25;
      html('<br><br>');
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 12) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You step into the Historical Society's grand entrance hall together with Stacey. The spacious chamber is lined with display cases filled with ancient artifacts, weathered maps and thousands of books ranging from newly printed volumes to pre-Severance writings, some dating all the way back to the 17th century.  <br>" +
          '<br>' +
          " You spot a number of Society members, most of them dressed in the formal attire required by the organization's code. They move between bookshelves or gather in small groups, discussing recent discoveries and ongoing research in hushed tones. <br>" +
          '<br>' +
          " Stacey is clearly well known around here. Several members nod respectfully at the young woman. She also receives a few surprised glances, obviously from people who've heard about her recent predicament. ",
      );
      if (s.npc.av45.willpower <= 4) {
        text('She follows you closely behind, like a loyal dog, as you make your way further into the halls.');
      }
      text(' ');
      if (s.faction.his.standing >= 10) {
        html(
          '<br><br>' +
            " As a fellow member, you're also greeted by the other present professors and dilettantes. A handful of familiar faces recognize you, offering friendly nods or brief conversations before returning to their work. ",
        );
        if (s.courtlevel >= 4) {
          html('<br><br><strong>Society member:</strong> ');
          el('em', {}, () => {
            show(s.mctitle, '$mctitle');
            text('. An honor to have you here, Sir.');
          });
          text(' ');
        }
        text(' ');
      }
      html('<br><br> Stacey scans the hall for a moment before turning to you: <br><br>');
      el('em', {}, () => {
        text(
          "There are a few people I need to speak with. It's easier if I do this alone. I'm used to working that way when I'm not out on the field. ",
        );
        if (s.npc.av45.willpower <= 4) {
          text('(Bend her head obediently), if you would allow it, ');
          show(s.npc.av45.callname, '$npc.av45.callname');
          text('.');
        }
        text(' Wait here, ');
        show(s.mctitle, '$mctitle');
        text(", and don't wander off too far. I'll find you once I've learned what I can. Okay?");
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " <strong>You:</strong> <em>Sounds good. I'll keep myself occupied until you're done.</em><br><br>" +
          '<strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        if (s.npc.av45.willpower <= 4) {
          text(
            "Thank you, Master. This… This might take some time, probably several hours, but I promise you it'll produce results. You won't be disappointed. See you in a bit.",
          );
        } else {
          text("Great. It might take some time. Probably several hours. But it'll be worth it. See you soon, Sir.");
        }
      });
      html('<br><br>');
      if (s.mcwear === 'suit' || s.courtlevel >= 4) {
        el('div', { class: 'green' }, () => {
          if (s.courtlevel >= 4) {
            text('Senator');
          } else {
            text('Formal attire');
          }
          text(' effect!');
        });
        html("<br> It's either your ");
        if (s.mcwear === 'suit') {
          text('suitable attire');
        } else {
          text('past deeds');
        }
        html(
          ' or your growing reputation, but people seem more than willing to strike up conversations with you. While waiting for Stacey to return, you spend the time chatting with a handful of academics, each eager to discuss their field of expertise. The conversations range from ancient pre-Severance history and engineering theory to modern political philosophy and biology. <br>' +
            '<br>' +
            " During your wait, you also bump into Mr. Bentley, whom you previously discussed the mysterious writings with. He greets you warmly, asks whether you've made any progress and briefly shares a few new theories of his own: <br>" +
            '<br>',
        );
        el('em', {}, () => {
          text('(Clears his throat) ');
          show(s.mctitle, '$mctitle');
          text(
            ", I've actually made some investigations of my own regarding your find, though not enough to satisfy my curiosity. The symbols seem more ancient that I previously thought, not resembling any known stones found so far, despite what some of my colleagues insist. At least not in its sheer intricacy. If these writings are indeed genuine, they may predate the First Wave entirely. And if that's true... then we may have to rewrite our entire history. Fascinating. In either case, I will definitely look into this subject more.",
          );
        });
        html('<br><br> Your <strong>Academic skill (+1)</strong> has increased! ');
        s.aca += 1;
        text(' ');
      } else {
        text(
          " You don't know whether it's your lack of suitable attire, but people seem reluctant to approach you. Conversations die the moment you draw near, and before long you find yourself standing alone in a quiet corner of the library. ",
        );
        if (t.dunhamhere === true) {
          html('<br><br><strong>Miss Dunham:</strong> <em>This place is so… stiff…</em> ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      html(
        " After nearly two hours, Stacey finally emerges from one of the library's smaller research halls, clutching her notebook to her chest. She looks excited. <br>" +
          '<br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        text('Ah, ');
        if (s.npc.av45.willpower <= 4) {
          show(s.npc.av45.callname, '$npc.av45.callname');
        } else {
          show(s.mctitle, '$mctitle');
        }
        text(
          ". There you are. I… I found something. The expedition that may have carried your brother wasn't funded by the Academy, nor the Historical society. It was sponsored by a woman… named Iryna Wernadska. She's a noblewoman who resides in the Palace District. I found out by talking to some of Mr. Atlow's associates. They were a bit elusive. This Atlow fellow was obviously not very well-liked by the core members of the Historical society. ",
        );
        if (s.npc.av45.willpower <= 4 && s.faction.his.standing >= 5) {
          text(
            '(Fake voice) I did however overhear many positive remarks regarding you, my Lord. You are indeed a pillar of scholarly knowledge around here.',
          );
        }
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          'Hmm… Interesting. Do you know who she is? And her goal with sponsoring the expedition?</em><br><br>' +
          '<strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        text(
          "I only know her name by reputation. I've never met her personally. She's the granddaughter of Roman Wernadskiy, the former CEO of the Sanguine Wernadskiy Group. The SWG corporation. I assume you're familiar with that abbreviation",
        );
        if (s.npc.av45.willpower <= 4) {
          text(', ');
          show(s.npc.av45.callname, '$npc.av45.callname');
        }
        text(
          '? Before the Severance, they were one of the largest technology corporations in the known worlds. Many of their surviving facilities eventually absorbed into House Teresto.',
        );
      });
      html('<br><br><strong>Stacey:</strong> ');
      el('em', {}, () => {
        text(
          'Roman himself vanished during the chaos surrounding the Severance, almost two centuries ago. With civilization collapsing, no one had the resources or drive to actually search for him. He was eventually declared dead, and the company dissolved not long afterward. ',
        );
        if (s.npc.av45.willpower <= 4) {
          text('You probably knew this information already, ');
          show(s.npc.av45.callname, '$npc.av45.callname');
          text('. I am merely reminding you about their history.');
        }
      });
      html(
        '<br><br>' +
          ' Stacey places herself at one of the windows, looking out over the old buildings of Whitehaven. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          'The fate of the Wernadskiy family remained something of a mystery. Iryna, the expedition sponsor, disappeared as well, a century after Roman, only to resurface decades later after marrying a minor nobleman.  <br>' +
          "<br> Using the prestige of her family's old name, the two established <strong>" +
          'House Wernadskiy</strong>' +
          ". It wasn't a particularly influential house at first, but the Wernadskiy name still carried weight among historians and other noblemen. Unfortunately, their fortunes didn't last for long. Iryna's husband died only a few years after the birth of their son… (looks at her papers) Myroslav… leaving Iryna to raise the boy on her own while managing the household.</em>" +
          '<br><br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        html(
          "When her son came of age, he assumed leadership of the house as tradition demanded. But tragedy struck again. During an attack whose motives were never made public, Myroslav was permanently blinded, and his wife was killed. Unable to fulfill his duties, Iryna took the mantle as the House's regent.  <br>" +
            '<br> From what I can tell',
        );
        if (s.npc.av45.willpower <= 4) {
          text(', ');
          show(s.npc.av45.callname, '$npc.av45.callname');
        }
        text(
          ", she's been acting as the head of House Wernadskiy ever since, waiting for her granddaughter, Kateryna, to marry and take over the family's name. Under Raana's inheritance laws, her husband would become the next lord of the house.",
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>Oh. I understand. So Iryna is still an unmarried widow?</em><br>' +
          '<br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        text("(Smiles) Are you planning to marry her and claim House Wernadskiy's inheritance? ");
        if (s.npc.av45.willpower <= 4) {
          text('Maybe that would be a good strategy to expand your already powerful empire, ');
          show(s.npc.av45.callname, '$npc.av45.callname');
          text('.');
        }
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          "(Chuckle) I'd be willing to do anything to find my brother, you know that very well, Stacey. Jokes aside. We probably need to speak with this Iryna Wernadska woman. Did you find anything else of importance?</em>" +
          '<br><br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        text('Nothing more that would shed a light on anything important. ');
        if (s.npc.av45.willpower <= 4) {
          text("I'm sorry about that, Master.");
        }
        html(
          " This expedition hasn't been logged at all here at the Historical society as it was privately funded.  <br>" +
            '<br>' +
            ' If you want to see her, we should head to Town Hall and look up her address. I asked around about her but those who were willing to speak were ',
        );
      });
      text('unwilling');
      el('em', {}, () => {
        html(
          ' to discuss Iryna for some strange reason. <br><br>' +
            " Anyway, I think we're done here, at least for now. Town Hall next? ",
        );
        if (s.npc.av45.willpower <= 4) {
          text('If that sounds good?');
        }
        text(' ');
      });
      text(' ');
      if (s.npc.av45.likesadist >= 70) {
        html(
          '<br><br><div class="green">High Corruption effect (70+)!</div><br><br>' +
            ' Stacey gives you a wry smile and whispers: ',
        );
        el('em', {}, () => {
          text(
            "By the way… I'm so thrilled right now. We're onto something. We should celebrate this with a long, hard fuck when we return to Redhaven. ",
          );
          if (s.npc.av45.willpower <= 4) {
            text('My body is all yours if you want it, ');
            show(s.npc.av45.callname, '$npc.av45.callname');
            text('.');
          }
        });
        text(' ');
      }
      html('<br><br>');
      include('Journal');
      text(' ');
      s.quest_bro = 26;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 13) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You barely make it halfway down the steps of the Town Hall before a practically-dressed man steps into your path. His brown jackedt doesn't make him stand out as anyone of importance and he carries himself with the rigid discipline of a soldier. His appearance startles both of you, before he offers a respectful bow. <br>" +
          '<br><strong>Unknown man:</strong> ',
      );
      el('em', {}, () => {
        text('Excuse me. Am I addressing ');
        show(s.mctitle, '$mctitle');
        text('?');
      });
      html(
        '<br><br> The man is carrying a thick, Slavic accent. <br><br><strong>You:</strong> <em>' +
          "Correct. That's me. Who are you?</em><br><br>" +
          ' After receiving your confirmation, the man reaches into his pocket and takes out a typical messenger scroll, of the type usually carried by envoys. <br>' +
          '<br><strong>Envoy:</strong> <em>' +
          ' Lady Iryna Wernadska requests the honor of your presence at her residence this evening. She believes your meeting will be... how you say... mutually beneficial.</em>' +
          '<br><br>' +
          ' The envoy presents the invitation with both hands, waiting patiently until you accept it. <br><br>' +
          " Stacey raises an eyebrow and immediately takes the scroll from the envoy's hands. He hesitates for a moment, clearly expecting you, not Stacey, to accept it. <br>" +
          '<br><strong>Stacey:</strong> <em>' +
          "That was fast. Either Lady Wernadska keeps an impressive intelligence network... or she's been expecting someone to start asking questions.</em>" +
          '<br><br> The envoy inclines his head once more. <br><br><strong>Envoy:</strong> <em>' +
          "Lady Wernadska expects punctuality. You should head there as soon as you're able, Pane.</em><br><br>" +
          " Without another word, he bows again and disappears into the bustling crowd with surprising speed, leaving you and Stacey staring at the messenger's scroll. ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>Stacey:</strong> <em>' +
          "How odd. Someone in the Wernadskyi household must've followed us, or heard about my inquires at the Historical Society.</em>" +
          ' ',
      );
      if (t.dunhamhere === true) {
        html('<br><br><strong>Miss Dunham:</strong> ');
        el('em', {}, () => {
          text(
            "Now that I think about it, I remember the name Wernadskiy. Joseph mentioned it a couple of times. A lot of people passed by so I didn't think of it as anything strange. ",
          );
          if (s.broway >= 30) {
            text(
              'And in all honesty, I was mostly occupied with serving him with my body. I was so exhausted… My sole focus was to please Mr. ',
            );
            show(s.pcLastName, '$pcLastName');
            text(' and make sure I never made him angry.');
          } else {
            text('I had other chores to do so I never really got involved in his business.');
          }
        });
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text("It's okay, ");
          show(s.npc.av14.girlname, '$npc.av14.girlname');
          text(
            ". But that's another important clue that confirms our suspicions. We have a real connection here. A connection between Joseph and Iryna.",
          );
        });
        text(' ');
      }
      html('<br><br>');
      include('Journal');
      text(' ');
      s.quest_bro = 28;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' You shake your head in disappointment and throw an angry glance at Stacey: <br><br><em>' +
          'That was sloppy. We have to be more careful. I thought you were an experienced researcher, knowing very well how to ask questions without raising eyebrows.</em>' +
          '<br><br>',
      );
      if (s.npc.av45.likesadist <= 69) {
        html(
          ' Stacey sighs and nods in agreement. <br><br><strong>Stacey:</strong> <em>' +
            "I… I'm sorry. I didn't know her network was so… active… It won't happen again, I promise. I'll be more careful in the future.</em>" +
            "<br><br> Stacey's <strong>WILLPOWER (-1)</strong> and <strong>Affection (-2)</strong>" +
            ' toward you have decreased! ',
        );
        s.npc.av45.willpower -= 1;
        text(' ');
        s.npc.av45.masterlove -= 2;
        text(' ');
      } else {
        html(
          ' Stacey nods in agreement. <br><br><strong>Stacey:</strong> <em>' +
            "I… I'm sorry. I didn't know her network was so… active… (Whispers) If you want to punish me, I'll happily accept it. I almost deserve a whipping for my stupidity. (Shivering smile) Maybe after that hard fuck I mentioned earlier?</em>" +
            "<br><br> Stacey's <strong>WILLPOWER (-1)</strong> and ",
        );
        el('strong', {}, () => {
          text('Arousal (+4) have been modified! ');
          s.npc.av45.willpower -= 1;
          text(' ');
          s.npc.av45.arousal += 4;
          text(' ');
        });
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 14) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You knock on the door leading into the Wernadskiy household. <br><br>' +
          " Only a few seconds pass before one of the doors swings open. Waiting on the other side is the same man who delivered Lady Wernadskiy's invitation outside he Town Hall in Hamilton Square. He acknowledges you with a polite nod. <br>" +
          '<br><strong>Man:</strong> <em>' +
          'Welcome. Lady Wernadska is expecting you in the drawing room. If you would be so kind... your weapons.</em>' +
          '<br><br>' +
          ' Without another word, he extends a gloved hand, patiently waiting for you to surrender your arms before inviting you further into the residence. ',
      );
      if (t.budhere === true) {
        html(
          '<br><br><strong>Bud:</strong> <em>' +
            "(Whispers) You think it's safe, bro? I got your back if anything happens.</em> ",
        );
      }
      text(' ');
      s.knock = true;
      text(' ');
      s.dooropen1 = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' After handing your weapons, the man leads you through an expansive entrance hall adorned with polished wooden floors and finely crafted furniture. The rooms speak of old wealth and an almost spiritual connection to the pre-Severance world. <br>' +
          '<br>' +
          ' The hall opens seamlessly into a large library with towering bookshelves lined with hundreds of organized volumes. <br>' +
          '<br>' +
          " Standing before one of the towering bookshelves is a young woman. Her attention is fixed entirely on the rows of leather-bound volumes and she appears so absorbed in the task that she doesn't even notice your arrival. <br>" +
          '<br>' +
          ' The envoy quietly beckons a nearby maid. They exchange a few words in a Slavic tongue before she hurries deeper into the estate. <br>' +
          '<br> Turning back to you, the man steps aside and motions toward the library with an open hand. ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " You step into the library and clear your throat, which finally breaks the young woman's almost obsessive focus on the books. She turns around and greets you with a polite smile. The girl smells of Raa's Blance – a distinctive perfume carrying gentle notes of blooming summer flowers. <br>" +
          '<br><strong>Young woman:</strong> <em>Oh. Visitors, how exciting.</em><br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text("Greetings. I'm Mr. ");
        show(s.pcLastName, '$pcLastName');
        text('. Are you Mrs. Wernadska?');
      });
      html(
        '<br><br> The woman chuckles, still carrying her polite smile. <br><br><strong>Young woman:</strong>' +
          " <em>No, I'm Miss Kateryna Wernadska. Iryna is my grandmother. She will be with you shortly.</em>" +
          '<br><br>' +
          " As the conversation pauses, you glance over your shoulder toward the doorway. The guardsman stands exactly where you left him, hands folded behind his back. It's immediately clear that he's keeping a careful watch over both you and the young woman. <br>" +
          '<br>' +
          ' The young woman notices your gaze drifting toward the guard and smiles before addressing him: <br>' +
          '<br><em>Yuriy, vse dobre. Ya dam sobi radu.</em><br><br>' +
          " The man doesn't respond and continues to watch you without looking away. <br><br><strong>" +
          'Kateryna:</strong> <em>' +
          "So, you must be the man (looks at Stacey) and woman grandmother talked about earlier today? She didn't reveal much, but I know we were expecting visitors.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "(Polite smile) That's right. We have a few questions we hope Lady Wernadska can answer. (Gestures toward the bookshelf) So, did you find anything interesting? I hope we didn't interrupt your search.</em>" +
          '<br><br> Kateryna smiles and responds: <br><br><em>' +
          "Not at all. You know, I have been living in this house for almost two decades now but I still find books I haven't read, and artifacts I haven't studied. My family's legacy is something of a… treasure trove – filled with forgotten journals, pre-Severance relics and other collections gathered over generations. (Looks toward the bookshelf) Each day brings a new hunt.</em>" +
          '<br><br><strong>Stacey:</strong> <em>' +
          "I know that feeling, Lady Wernadskiy, and I am very well familiar with the thrill of the search. Any particular subjects you're interested in?</em>" +
          '<br><br><strong>Kateryna:</strong> <em>' +
          'Oh. A little bit of everything. I am currently studying molecules and the bu…</em><br><br>' +
          ' Your conversation is suddenly interrupted by the sharp click of high heels echoing through the hall before another woman enters the room. ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      t.charm = true;
      html(
        ' You place yourself in front of Stacey, discretely cutting her off from the conversation. <br><br>' +
          '<strong>You:</strong> <em>' +
          "(Courteous bow) That's right. I just have a few questions that I hope Mrs. Wernadska can answer. (Short pause) Though, before that... I have to say, your eyes are remarkable. It appears good genes are another family heirloom of yours.</em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        s.katcharm = 1;
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            ' Your compliment catches Kateryna off guard. You watch how a soft blush spreads across her face. <br>' +
            '<br><strong>Kateryna:</strong> ',
        );
        el('em', {}, () => {
          text('(Smiles) Thank you. ');
          if (s.masterbeauty >= 75) {
            text(' The ');
            show(s.pcLastName, '$pcLastName');
            text(' bloodline seems to have preserved you rather well too, Sir.');
          } else {
            text(
              "You are very kind. Beauty has never impressed me as much as wit and confidence... and from what little I've seen, you seem to possess both.",
            );
          }
          text(' ');
        });
        html("<br><br> You notice a faint sigh escaping Stacey's lips. She doesn't look as impressed as Kateryna. ");
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            ' You try to deliver your compliment with confidence, but the words seem to linger awkwardly in the air. <br>' +
            '<br><strong>Kateryna:</strong> <em>' +
            "(Fake smile) Thank you, Sir. I do hope Grandmother won't keep you waiting much longer. She dislikes making guests wait... especially those who have come on important business.</em>" +
            ' ',
        );
      }
      html(
        '<br><br>' +
          ' Your conversation is suddenly interrupted by the sharp click of high heels echoing through the hall before another woman enters the room. ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' A distinguished-looking woman enters the library with the confidence of someone accustomed to being obeyed. She moves with remarkable grace, her age difficult to place, though she appears to be no older than thirty. <br>' +
          '<br><strong>Iryna:</strong> ',
      );
      el('em', {}, () => {
        show(s.mctitle, '$mctitle');
        text(". A pleasure. I'm glad you could come on such short notice.");
      });
      html(
        "<br><br>  You nod at the woman, who turns toward Stacey before anyone's able to respond: <br><br>" +
          '<em>And you must be Stacey McClung. (Short pause) The relic hunter. </em><br><br>' +
          " There's a peculiar tone in Iryna's voice that's very hard to place. It's almost as if they know each other. <br>" +
          '<br> Stacey meets her gaze without hesitation. <br><br><strong>Stacey:</strong> <em>' +
          "That's right, my Lady. If I didn't know better, I'd assume you and your granddaughter were sisters. That's quite something.</em>" +
          '<br><br><strong>Iryna:</strong> <em>' +
          "(Wry smile) Oh, it's impolite to discuss a lady’s age – regardless of which side of the fountain of youth she happens to be standing on.</em>" +
          '<br><br>' +
          ' Iryna uses the following silence to study Stacey, her gaze sweeping over her rugged and "adventurous" appearance with quiet disapproval. <br>' +
          '<br>' +
          " You can't help but notice the way Kateryna watches her grandmother, carefully observing her reactions. The moment Iryna's gaze shifts in her direction, Kateryna lowers her own without hesitation. <br>" +
          '<br>' +
          " The dynamic between the two women speaks of a household obviously governed by strict discipline, where Iryna's authority is absolute. ",
      );
    }
    text(' ');
    if (s.adpos === 6) {
      html(' You decide to break the lingering tension between Stacey and Iryna: <br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text('So, my Lady, how did you find out about us? You know about my brother Joseph ');
        show(s.pcLastName, '$pcLastName');
        text('? I have so many questions. I hope you can shed some light on our search. ');
      });
      html('<br><br><strong>Iryna:</strong> ');
      el('em', {}, () => {
        text(
          "(Laughs) Oh. Your brother was the one who found me. (Sighs) It's better if I start from the beginning. Hold on a moment, ",
        );
        show(s.mctitle, '$mctitle');
        text('.');
      });
      html(
        '<br><br>' +
          " Iryna moves over to a nearby drawer and brings out a worn leather journal. You notice how the cover is adorned with your family's crest. <br>" +
          '<br><strong>Iryna:</strong> ',
      );
      el('em', {}, () => {
        text('This belonged to a man named Hansor ');
        show(s.pcLastName, '$pcLastName');
        html(
          ' – your ancestor. After the Severance, Hansor, who obviously was a well-educated and capable man, went looking for my grandfather, Roman Wernadskiy, who disappeared under mysterious circumstances centuries ago. <br>' +
            '<br>' +
            " Hansor's quest and intentions are still not entirely clear to me, but he tracked my grandfather's last footsteps, searching for the same goal. Old Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        html(
          ' seems to have disappeared not long after setting out on his expedition. <br><br>' +
            " Your brother, Joseph, found Hansor's diary in your estate and contacted me about Roman Wernadskiy. He was very interested, almost obsessed, to find the things Hansor spoke about; desperately preparing for a third expedition, tracking his ancestor, who in turned tracked my ancestor, Roman. An endless quest, continuing through generations.  ",
        );
      });
      text(' ');
      if (t.luihere === true) {
        html(
          '<br><br>' +
            ' Louisiana, who has remained unusually quiet until now, finally breaks her silence. Her voice carries a mixture of excitement and melancholy: <br>' +
            '<br><em>' +
            "So... that's where Hansor vanished all those years ago. I've always wondered what became of him.</em>" +
            '<br><br> Iryna studies her for a moment before a faint smile forms on her lips. <br><br><strong>' +
            'Iryna:</strong> <em>' +
            "Ah... Miss Adler. I thought I recognized you. So, you're interested in Hansor's fate as well? How... intriguing.</em>" +
            '<br><br> Louisiana returns the smile, although noticeably more guarded. <br><br><strong>' +
            'Louisiana:</strong> <em>' +
            "(Confident smile) That's rather personal, Lady Wernadskiy. Please... continue. I believe we're all eager to hear the rest.</em>" +
            ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        ' <strong>You:</strong> <em>Do you know what my brother was looking for?</em><br><br><strong>' +
          'Iryna:</strong> ',
      );
      el('em', {}, () => {
        html(
          '(Smiles) He had the same goal as Hansor and Roman. <br><br>' +
            ' What I and Joseph were able to find out, Roman had, years before The Severance happened, mapped out several locations, one being a Beryll ape ruin in the South Beryll mountain range. Roman also ventured to other continents on Raana, exploring caves and ruins that had never been mapped or located.  <br>' +
            '<br>' +
            ' He was also one of the first scientists who investigated the Haalu plateau that lies like a misplaced blister between Celior and the Greater Beryll Mountains.  <br>' +
            '<br>' +
            " Hansor's search pointed toward the south Beryll mountains, and many other clues confirm that a placed called Riker's Canyon might be the last place where Roman went.  <br>" +
            '<br>' +
            " All this piqued my interest, since Roman's disappearance was a mystery for me too. It has been a mystery in my family for centuries.  <br>" +
            '<br>' +
            " After exchanging information and doing my own research, I decided to sponsor an expedition to the Beryll ape ruin in Riker's Canyon, hiring a few trustworthy men, led by a Mr. Atlow and Joseph ",
        );
        show(s.pcLastName, '$pcLastName');
        html(
          '. <br><br>' +
            " At first, the expedition went well. They were sending messages from Gritter's Cove, but then, suddenly, the messages stopped. That's where we are today. I haven't heard anything for ",
        );
        if (s.days <= 200) {
          text('months');
        } else if (s.days <= 500) {
          text('over a year');
        } else {
          text('years');
        }
        text(' and I fear that something happened to the crew that went there. ');
      });
      html(
        '<br><br>' +
          ' Iryna pauses for a moment and fixes her gaze on her granddaughter. The two share a look that carries more meaning than just a simple glance. <br>' +
          '<br><strong>Iryna:</strong> <em>' +
          ' There is nothing preventing us from pursuing this further, however. If you are willing, we could… unite our houses and organize a fourth expedition – one that may finally bring this mystery to a definitive end. </em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 8) {
      html(
        ' <strong>You:</strong> <em>It does sound interesting. What are you proposing, exactly?</em><br><br>' +
          '<strong>Iryna:</strong> <em>' +
          '(Short pause) I can sponsor a new expedition and ensure it is properly funded. You will be compensated for your role, of course, considering the reason for this century-long endeavor springs from my ancestors.</em>' +
          '<br><br> She fixes her gaze at Kateryna again. <br><br><strong>Iryna:</strong> <em>' +
          'I will also allow Kateryna and Yuriy to accompany you. They will serve as my personal representatives. <br>' +
          '<br>' +
          " Kateryna is well-traversed in our house's technology and archives. Should you encounter anything that would've been of interest for an SWG scientist, she will know what to do.  <br>" +
          '<br>' +
          " Yuriy is a capable fighter. His duty is simple: to ensure Kateryna's safety, and to reinforce the expedition's security if needed.</em>" +
          '<br><br>' +
          " Kateryna looks down again as her grandmother's gaze reaches her, giving only a silent nod of approval in return. Iryna's steady gaze then returns to you: <br>" +
          '<br><strong>Iryna:</strong> <em>' +
          "If this sounds interesting, you have one week to prepare before the expedition sets off. I will arrange passage from Darkmere Port with a vessel belonging to my household. I have the exact coordinates to Gendril's Rift, the target of your search, and the place where your brother went. As part of our agreement, Yuriy will reveal these to you when the expedition sets out. <br>" +
          '<br>' +
          ' And… Let me know if you require an advance payment. This expedition will demand a capable crew – people who know how to handle the wildlife out there. It is paramount that you head out from Ikaanos with high-tier armor and heavy weaponry.  </em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 9) {
      html(
        ' <strong>You:</strong> <em>' +
          "I could use some cash, yes. I'll make sure to bring Stacey here, and three other capable warriors.</em>" +
          '<br><br><strong>Iryna:</strong> <em>' +
          "Excellent. I'll let Yuriy deliver the funds when you head out. Use these to strengthen your crew and prepare yourself. (Short pause) One week. We will talk again when you return back to Ikaanos.</em>" +
          '<br><br><strong>$25,000 added to Inventory!</strong> ',
      );
      s.bromoney = true;
      text(' ');
      s.cash += 25000;
      text(' ');
      s.take = 3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 10) {
      html(
        ' <strong>You:</strong> <em>' +
          "There's no need for money. I got everything I need to continue my brother's quest.</em><br><br>" +
          '<strong>Iryna:</strong> <em>' +
          '(Smiles) As I assumed. Very well, remember what I said. Bring your strongest men, and all the confidence you can muster. (Short pause) One week. We will talk again when you return to our glorious city.</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 9 || s.adpos === 10) {
      html('<br><br>');
      include('Journal');
      text(' ');
      s.quest_bro = 29;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 15) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.quest_bro = 30;
      html(
        ' Stacey stops in an alleyway a few seconds after leaving the Wernadskiy household. <br><br><strong>' +
          'Stacey:</strong> ',
      );
      el('em', {}, () => {
        if (s.npc.av45.willpower <= 4) {
          text("I'm sorry if I take command here, my Lord, but… that was just… too much…");
        } else {
          show(s.pcFirstName, '$pcFirstName');
          text('.');
        }
        text(' You felt that?');
      });
      html(
        '<br><br><strong>You:</strong> <em>What do you mean?</em><br><br><strong>Stacey:</strong> <em>' +
          "That household. Everything. It's… just too easy. I don't know but something's not right. Why would she send that delicate porcelain doll out on a dangerous expedition? Did you see her? Those arms couldn't lift a shortsword if we ended up in a combat situation. And that Yuriy fellow? He reeks of foul play. <br>" +
          '<br>' +
          " And I haven't even mentioned Iryna. She's so full of Revital that she's barely human. You can almost sense it. All those nanites coursing through her bloodstream for… I don't know how many decades. </em>" +
          ' ',
      );
      if (t.dunhamhere === true) {
        html(
          '<br><br><strong>Miss Dunham:</strong> <em>' +
            "I noticed Iryna didn't exactly think highly of you, Stacey. That ice-cold look. I dunno what it was.</em>" +
            '<br><br><strong>Stacey:</strong> ',
        );
        el('em', {}, () => {
          text("Yeah, that's right, ");
          show(s.npc.av14.girlname, '$npc.av14.girlname');
          text('. I have a very strange feeling about all this.');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>' +
          " All I saw were two women trying to preserve what remains of their family's legacy, protected by a single bodyguard who wouldn't last long against a truly formidable fighter. What real threat do they pose?</em>" +
          '<br><br> You shrug at Stacey before continuing: <br><br><em>' +
          " I think you're only overreacting. Lady Wernadska wants answers about her grandfather just as much as we want answers about my brother. Our interests align! Sometimes, if you want to move forward, you have to be willing to forge alliances – even with people you don't fully trust. </em>" +
          '<br><br> Stacey sighs and looks out across the street. <br><br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        if (s.npc.av45.willpower <= 4) {
          text("I'm sorry if I'm overreacting, ");
          show(s.npc.av45.callname, '$npc.av45.callname');
          text(
            ". I didn't mean to offend your judgement. I will put my trust in you, as I've done before. Shall we go? We have some preparations to do.",
          );
        } else {
          html(
            " I still think we need to be very, very careful. There was something about her... something I can't quite put my finger on. She felt... familiar. Kateryna seems genuine enough, but Lady Wernadska... no. There's something she's not telling us, and I don't think it's just about her grandfather.<br>" +
              '<br>Anway. Shall we head back? We have lots of preparations to do. And you got a crew to train.',
          );
        }
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          " Hmm... maybe you're right. Maybe there's more to that household than two women trying to preserve an old legacy, guarded by a single bodyguard who didn't strike me as much of a challenge. <br>" +
          '<br>' +
          " I promise we'll be careful. We won't be walking into the unknown unprepared. I'm bringing three other trustworthy soldiers on this expedition, soldiers who've already proven themselves to be loyal and capable. If something... unexpected happens, we'll be ready for it. And if Lady Wernadska's intentions aren't as noble as she claims, we'll deal with that when the time comes. </em>" +
          '<br><br> Stacey lets out a sigh of relief. <br><br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        text('I trust you wholeheartedly, ');
        if (s.npc.av45.willpower <= 4) {
          show(s.npc.av45.callname, '$npc.av45.callname');
        } else {
          show(s.pcFirstName, '$pcFirstName');
        }
        html(
          '. I know this expedition will be in good hands. <br><br>' +
            " Alright. Let's head back and prepare ourselves. ",
        );
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 16) {
    text(' ');
    t.eventroll = random(1, 6);
    text(' ');
    t.eventsay = random(1, 6);
    text(' ');
    t.tevent = random(1, 20);
    text(' ');
    if (s.faction.ikaanos.control <= 19) {
      t.tevent -= 1;
    }
    text(' ');
    if (s.faction.ikaanos.control <= 9) {
      t.tevent -= 2;
    }
    text(' ');
    if (s.state === 0) {
      t.tevent = 1;
    }
    text('  ');
    t.crewnames2 = either('Eskil', 'Thomas', 'Larken', 'Frenar', 'Hammal', 'Dorian', 'Davido', 'Elsey');
    text(' ');
    if (s.kah_captain === 1) {
      text(' \t');
      t.name = 'Sturkas Marhassi';
      text(' \t');
      t.skill = 15;
      text(' \t');
      t.boat = 'Roberta';
      text(' ');
      t.price = 1000;
      text(' ');
      t.crew = 5;
      text(' ');
      t.crewnames = either('Dan', 'Sonea', 'Parkas', 'Liam', 'Jerry');
      text(' ');
    } else if (s.kah_captain === 2) {
      text(' \t');
      t.name = 'Adolf Falkenberg';
      text(' \t');
      t.skill = 25;
      text(' ');
      t.price = 1300;
      text(' ');
      t.boat = 'Sonea';
      text(' ');
      t.crew = 6;
      text(' ');
      t.crewnames = either('Erich', 'Alf', 'Algot', 'Jonas', 'Emil');
      text(' ');
    } else if (s.kah_captain === 3) {
      text('      ');
      if (s.aesship !== undefined) {
        text(' ');
        t.name = 'Karl Sandström';
        text(' \t');
        t.skill = 30;
        text(' ');
        t.price = 0;
        text(' ');
        t.boat = s.aesship;
        text(' ');
        t.aesship = true;
        text(' ');
        t.crew = 8;
        text(' ');
        t.crewnames = either('Simon', 'Johan', 'Erik', 'Jimmy', 'Dennis', 'Görgen', 'Arvid', 'Benny');
        text('      ');
      } else {
        text(' \t');
        t.name = 'Richard Donner';
        text(' \t');
        t.skill = 4;
        text(' ');
        t.price = 500;
        text(' ');
        t.boat = 'Slippery Jane';
        text(' ');
        t.crew = 2;
        text(' ');
        t.crewnames = either('Hamal Donner', 'Reesner', 'Johannes');
        text('      ');
      }
      text(' ');
    } else if (s.kah_captain === 4) {
      text(' \t');
      t.name = "Jim 'One-eye' Olsen";
      text(' \t');
      t.skill = 8;
      text(' \t');
      t.price = 750;
      text(' ');
      t.boat = 'Becca II';
      text(' ');
      t.crew = 3;
      text(' ');
      t.crewnames = either('Struges', "Chris 'girl-snatcher' Waynes", 'Dakosia');
      text(' ');
    } else if (s.kah_captain === 5) {
      text(' \t');
      t.name = 'Tamas Tihany';
      text(' \t');
      t.skill = 12;
      text(' ');
      t.price = 1000;
      text(' ');
      t.boat = 'Tisza';
      text(' ');
      t.crew = 3;
      text(' ');
      t.crewnames = either('Daniel', 'Laszlo', 'Alpár');
      text(' ');
    } else if (s.kah_captain === 6) {
      text(' \t');
      t.name = "Ralph 'The Joker' Haardborg";
      text(' \t');
      t.skill = 35;
      text(' \t');
      t.price = 2000;
      text(' ');
      t.boat = 'Joan of Arc';
      text(' ');
      t.crew = 7;
      text(' ');
      t.crewnames = either('Jack', 'Tolle', 'Marcus', 'Heden', 'Sanor', 'Rebecka', 'Turgas');
      text(' ');
    }
    text(' ');
    if (s.adpos === 0) {
      text('  ');
      s.tgoods = random(1, 10);
      text(' ');
      s.tgoodsamount = either(10, 25, 30, 40, 50, 100);
      html(
        " You spend some time asking around the docks in Kahill Outpost, looking for someone willing to take you north up the Kahill River to Gritter's Cove. <br>" +
          '<br>',
      );
      el('strong', {}, () => {
        show(t.name, '_name');
        text(' (skill: +');
        show(t.skill, '_skill');
        text(')');
      });
      text(
        ' is currently available and ready to take you, your Followers and any goods you might be carrying to Gritter\'s Cove with his boat "',
      );
      show(t.boat, '_boat');
      text('" for ');
      el('strong', {}, () => {
        text('$');
        print(setup.formatNumber(t.price));
      });
      html('. <br><br> There are a total of ');
      show(t.crew, '_crew');
      text(' other crew members onboard ');
      show(t.boat, '_boat');
      html('. <br><br><strong>Captain:</strong> ');
      el('em', {}, () => {
        text(' ');
        t.ran = random(1, 40);
        text(' ');
        if (t.aesship === true) {
          html(
            ' <strong>Captain:</strong> <em>' +
              "Greetings, oath-brother. We just happened to be in the area. You want to head to Gritter's Cove? I can take you. It's just a five-hour trip.</em>" +
              ' ',
          );
        } else {
          text(' ');
          if (t.ran === 1) {
            text("Aye, I'm haulin' some goods up anyway. Make yerselves ready.");
          }
          text(' ');
          if (t.ran === 2) {
            text("I'll guide you properly through the river, no worries, ");
            show(s.mctitle, '$mctitle');
            text('.');
          }
          text(' ');
          if (t.ran === 3) {
            text("The current's calm enough today. We should make good time. Yes Sir.");
          }
          text(' ');
          if (t.ran === 4) {
            text("I've made this journey more times than I can count. Leave the river to me, my Lord.");
          }
          text(' ');
          if (t.ran === 5) {
            text("As long as you don't rock the boat, we'll get along just fine.");
          }
          text(' ');
          if (t.ran === 6) {
            text("You're paying well enough. Climb aboard if you want me to take ya.");
          }
          text(' ');
          if (t.ran === 7) {
            text("I've got room for you and your cargo. Can cast off whenever you're ready.");
          }
          text(' ');
          if (t.ran === 8) {
            text("Westbound, eh? That's a fair bit of travellin', but I've done worse.");
          }
          text(' ');
          if (t.ran === 9) {
            text("The Kahill's in a good mood today. Ready whenever you are.");
          }
          text(' ');
          if (t.ran === 10) {
            text("We'll hug the eastern bank where the current's kinder.");
          }
          text(' ');
          if (t.ran === 11) {
            text("Don't mind the old boat. She creaks, but she's never failed me.");
          }
          text(' ');
          if (t.ran === 12) {
            text("I've seen every bend o' this river. You're in capable hands, Sir.");
          }
          text(' ');
          if (t.ran === 13) {
            text('Keep your weapons close. Sometimes the river attracts the wrong sort.');
          }
          text(' ');
          if (t.ran === 14) {
            text("I won't ask questions what ya doin' up there. Climb aboard and enjoy the ride.");
          }
          text(' ');
          if (t.ran === 15) {
            text("If the weather holds, we'll be there before long. My engine will travel fast.");
          }
          text(' ');
          if (t.ran === 16) {
            text("The river's safer than any trails through Celior. Usually...");
          }
          text(' ');
          if (t.ran === 17) {
            text("Mind your footing when you board. She's a little slippery.");
          }
          text(' ');
          if (t.ran === 18) {
            text('We should be there in about five hours, sir. Engine makes 20 knots. I got a really fast girl.');
          }
          text(' ');
          if (t.ran === 19) {
            text("Hope your folk don't mind cramped quarters. But we'll be there in five hours or so.");
          }
          text(' ');
          if (t.ran === 20) {
            text("I've ferried merchants, soldiers and worse. You'll fit right in.");
          }
          text(' ');
          if (t.ran === 21) {
            text('You got a quiet trip ahead of you. Enjoy the scenery.');
          }
          text(' ');
          if (t.ran === 22) {
            text("Best not linger around the riverbanks. I'll bring you safely to Gritter's. No worries, sir.");
          }
          text(' ');
          if (t.ran === 23) {
            text("I've stocked enough fuel for the journey. We won't run out.");
          }
          text(' ');
          if (t.ran === 24) {
            text("Ready to go here. (Laughs) Just point out the cargo you don't want getting wet.");
          }
          text(' ');
          if (t.ran === 25) {
            text("Traffic's light on the Kahill. Shouldn't run into any issues.");
          }
          text(' ');
          if (t.ran === 26) {
            text("This girl makes up to 25 knots. We'll be there in no time.");
          }
          text(' ');
          if (t.ran === 27) {
            text(
              "I've outrun river pirates before. Should somethin' happen, you got one of Kahill's best captains at yer side.",
            );
          }
          text(' ');
          if (t.ran === 28) {
            text("This old river is as calm as my mother. You're in good hands.");
          }
          text(' ');
          if (t.ran === 29) {
            text("You'll find no better boatman in Kahill Outpost, I can tell you that.");
          }
          text(' ');
          if (t.ran === 30) {
            text("We'll reach Gritter's Cove in no time, provided the river doesn't decide otherwise.");
          }
          text(' ');
          if (t.ran === 31) {
            text('Gotta take this girl out on a spin anyway. So, we got a deal?');
          }
          text(' ');
          if (t.ran === 32) {
            text("I've been looking for an excuse to head west anyway. I have some cargo to unload.");
          }
          text(' ');
          if (t.ran === 33) {
            text("You'll hire the right captain for the job.");
          }
          text(' ');
          if (t.ran === 34) {
            text("We'll shove off as soon as everyone's aboard. Are you comin`?");
          }
          text(' ');
          if (t.ran === 35) {
            text("The fish are biting today. That's usually a good sign.");
          }
          text(' ');
          if (t.ran === 36) {
            text('Just stay seated, enjoy the scenery and let me handle the hard part.');
          }
          text(' ');
          if (t.ran === 37) {
            text('You got the best captain in Kahill right here, sir. Let me know if you want to take off right away.');
          }
          text(' ');
          if (t.ran === 38) {
            text("I've lost count of how many trips I've made to Gritter's Cove. You'll be in good hands.");
          }
          text(' ');
          if (t.ran === 39) {
            text("I've got a good feeling about this run.");
          }
          text(' ');
          if (t.ran === 40) {
            text("All aboard? We've got a river to conquer.");
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.tfish >= 1) {
        text(' ');
        include('DiceRolls');
        text(' ');
        s.chance = s.survival;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        t.survival = true;
        text(' ');
        if (s.weatherroll >= 8) {
          s.chance -= 15;
        }
        text(' ');
        if (s.weatherroll <= 2) {
          s.chance += 10;
        }
        text(' ');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html('<br><br>');
          t.amount = random(2, 15);
          html(
            " You're lucky today and manage to pull up a couple of tasty fishes from the river. <br><br><strong>" +
              'Food rations (x_amount) added to Inventory!</strong> ',
          );
          s.foodstuff += t.amount;
          text(' ');
          s.missiontake = true;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html('<br><br> Unfortunately, you fail to catch anything edible. ');
        }
        text(' ');
        delete s.tfish;
        text(' ');
      } else if (s.tscav >= 1) {
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        text(' ');
        if (s.stampoints >= 20) {
          s.stampoints -= 5;
        }
        html(' Somewhat reluctantly, the captain orders the engine to halt. <br><br><strong>Captain:</strong> ');
        el('em', {}, () => {
          show(t.crewnames, '_crewnames');
          text(", set the anchor and let's have a look at this rubble. Maybe we can find something useful.");
        });
        text(' ');
        include('DiceRolls');
        s.chance = s.masterint;
        s.chance += s.survival;
        s.chance /= 2;
        s.chance -= s.skillroll;
        s.chance -= random(10, 39);
        t.event = true;
        s.chance = Math.round(s.chance);
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html("<br><br> After searching the wreckage for an hour, you're able to find some items of value! ");
          t.amount = random(5, 60);
          html('<br><br>');
          el('strong', {}, () => {
            text(' ');
            if (t.eventroll === 1) {
              text(' Silver ore');
              s.silverore += t.amount;
              text(' ');
            } else if (t.eventroll === 2) {
              text(' Gold ore');
              s.goldore += t.amount;
              text(' ');
            } else if (t.eventroll === 3) {
              text(' Merchandise');
              s.swag += t.amount;
              text(' ');
            } else if (t.eventroll === 4) {
              text(' Steel');
              s.steel += t.amount;
              text(' ');
            } else if (t.eventroll === 5) {
              text(' Silver');
              s.silver += t.amount;
              text(' ');
            } else if (t.eventroll === 6) {
              text(' Gold');
              s.gold += t.amount;
              text(' ');
            }
            text(' (x_amount) added to Inventory! ');
          });
          html('<br><br>');
          el('strong', {}, () => {
            show(t.crewnames, '_crewnames');
            text(' (crew member):');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.eventroll === 1) {
              text("This one's mine. Yeah. Nice. ");
              if (t.eventroll === 6) {
                text("There's enough gold here for everyone.");
              }
            }
            text(' ');
            if (t.eventroll === 2) {
              text('Look what I found! ');
              if (t.eventroll === 6) {
                text('Another gold ingot. Damn, what a fucking jackpot!');
              }
            }
            text(' ');
            if (t.eventroll === 3) {
              text('Let me have some of that');
              if (t.eventroll === 6) {
                text(' gold');
              }
              text('. We share things on this boat.');
            }
            text(' ');
            if (t.eventroll === 4) {
              text("That's your share. We split everything on this boat, understood?");
            }
            text(' ');
            if (t.eventroll === 5) {
              text("Alright, that's your share. I'll keep this. ");
              if (t.eventroll === 6) {
                text("Never thought we'd go out on a golden trip when I woke up today. Fucking fantastic.");
              }
            }
            text(' ');
            if (t.eventroll === 6) {
              text("(Smiles) A good haul. I'll use my share to score some good flesh up at Gritter's. ");
              if (t.eventroll === 6) {
                text("HA. A gold shippin' gone wrong.");
              }
            }
            text('  ');
          });
          text(' ');
          s.missiontake = true;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html('<br><br> Unfortunately, you fail to find anything valuable in the wreckage.  ');
        }
        text(' ');
        delete s.tscav;
        text(' ');
      } else if (s.btgoods >= 1) {
        text(' ');
        el('strong', {}, () => {
          text(' ');
          if (s.tgoods === 1) {
            text(' Pelts ');
            t.price = 10;
            text(' ');
            s.pelts += s.tgoodsamount;
            text(' ');
          } else if (s.tgoods === 2) {
            text(' Skins ');
            t.price = 3;
            text(' ');
            s.skins += s.tgoodsamount;
            text(' ');
          } else if (s.tgoods === 3) {
            text(' Rifles ');
            t.price = 250;
            text(' ');
            s.ownrifle += s.tgoodsamount;
            text(' ');
          } else if (s.tgoods === 4) {
            text(' Energy cells ');
            t.price = 200;
            text(' ');
            s.aenergy += s.tgoodsamount;
            text(' ');
          } else if (s.tgoods === 5) {
            text(' Gold ore ');
            t.price = 12;
            text(' ');
            s.goldore += s.tgoodsamount;
            text(' ');
          } else if (s.tgoods === 6) {
            text(' Silver ore ');
            t.price = 2;
            text(' ');
            s.silverore += s.tgoodsamount;
            text(' ');
          } else if (s.tgoods === 7) {
            text(' Textiles ');
            t.price = 5;
            text(' ');
            s.textile += s.tgoodsamount;
            text(' ');
          } else if (s.tgoods === 8) {
            text(' Food rations ');
            t.price = 5;
            text(' ');
            if (s.faction.ikaanos.prosp <= 9) {
              t.price = 10;
            }
            text(' ');
            s.foodstuff += s.tgoodsamount;
            text(' ');
          } else if (s.tgoods === 9) {
            text(' Steel ');
            t.price = 2;
            text(' ');
            s.steel += s.tgoodsamount;
            text(' ');
          } else if (s.tgoods === 10) {
            text(' Leather ');
            t.price = 5;
            text(' ');
            s.leather += s.tgoodsamount;
            text(' ');
          }
          text(' ');
          if (t.price >= 1) {
            s.cash -= s.tgoodsamount * t.price;
          }
          text(' ');
          s.removebutt = true;
          text(' (x');
          show(s.tgoodsamount, '$tgoodsamount');
          text(') added to Inventory!');
        });
        html('<br><br><strong>Merchant:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.eventroll === 1) {
            text("A pleasure doin' business with you, sir.");
          }
          text(' ');
          if (t.eventroll === 2) {
            text("Can't come any cheaper than that.");
          }
          text(' ');
          if (t.eventroll === 3) {
            text('A good trade, sir. Safe travels now.');
          }
          text(' ');
          if (t.eventroll === 4) {
            text('Alright. Anyone else interested? Have a safe journey in either case.');
          }
          text(' ');
          if (t.eventroll === 5) {
            text("Good trade, sir. Water's quite upstream. You won't run into anything harmful.");
          }
          text(' ');
          if (t.eventroll === 6) {
            text('(Takes cash) Alright. May the Moons guide your path. (Nods at Captain) Safe travels, Captain.');
          }
          text(' ');
        });
        text(' ');
        delete s.btgoods;
        text(' ');
      } else {
        text(' ');
        if (t.skill <= 25) {
          text(' ');
          addhours(2);
          text(' ');
          s.daycount += 20;
          text(' ');
        } else {
          text(' ');
          addmins(90);
          text(' ');
          s.daycount += 15;
          text(' ');
        }
        text(' ');
        s.noshow = true;
        text(' ');
        include('WeatherTimeEffect2');
        text('  ');
        if (t.tevent <= 2 && t.skill >= 25) {
          text(' ');
          t.tevent += 1;
          text(' ');
        }
        text('  ');
        if (t.tevent <= 2 && t.crew >= 7) {
          text(' ');
          t.tevent += 1;
          text(' ');
        }
        text(' ');
        if (t.eventroll === 1) {
          text(' ');
          show(t.name, '_name');
          html(
            ' starts up the boat and steers it into the broad mouth of the Kahill River. Dense jungle, composed mostly of native Raanic fauna, crowds both banks, its towering trees whispering of untamed lands, while the humid air carries a pleasant scent of wet earth and flowering plants.  <br>' +
              '<br> While the crew secures its cargo and checks the rigging, one companion, ',
          );
          show(t.crewnames, '_crewnames');
          text(', climbs to a better vantage point to keep watch for obstacles hidden among the twisting waterways. ');
        }
        text(' ');
        if (t.eventroll === 2) {
          html(
            " The slow current doesn't work against the boat, which moves steadily upstream as the last bastion of civilization fades behind you, replaced by the untouched wilderness of Celior.  <br>" +
              '<br>' +
              ' Sunlight dances across the river water while insects buzz relentlessly above the tangled undergrowth. The crew quietly settles into their duties, taking turns at the lookout and scanning the riverbanks for anything unusual, or dangerous. <br>' +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.crewnames, '_crewnames');
            text(' (crew member):');
          });
          el('em', {}, () => {
            text(' ');
            if (t.eventsay === 1) {
              text("Heads up, Captain. I smell burned ethanol. There's another ship close by.");
            }
            text(' ');
            if (t.eventsay === 2) {
              text('Someone went up here not long ago, Captain. Maybe another ship. I can smell burned fuel.');
            }
            text(' ');
            if (t.eventsay === 3) {
              text("(Studies the jungle) Fenners. Look. Over there… (Smiles) Won't cause us any trouble. ");
            }
            text(' ');
            if (t.eventsay === 4) {
              text(
                "Captain. Look. Something's floating over there. (Points toward debris) Looks like it belonged to a ship.",
              );
            }
            text(' ');
            if (t.eventsay === 5) {
              text("All seems calm, Captain. Must've been days since someone made their way up here.");
            }
            text(' ');
            if (t.eventsay === 6) {
              text("(Looks across the sky) Captain. We got bad clouds coming in. Hopefully it'll pass…");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.eventroll === 3) {
          html(
            ' The voyage begins and you head toward the mouth of the Kahill river, its water flowing lazily between towering trees draped in dungah moss and thick vines. Every bend reveals another stretch of the emerald wilderness of Celior, broken only by an occasional splash of unseen wildlife disappearing beneath the surface.  <br>' +
              '<br>' +
              ' The crew quickly falls into a its practiced routine; adjusting supplies, checking weapons and keeping a careful eye on the dense shoreline. <br>' +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.crewnames, '_crewnames');
            text(' (crew member):');
          });
          el('em', {}, () => {
            text(' ');
            if (t.eventsay === 1) {
              text(
                "Heads up, Captain. I smell burnt ethanol. There's another ship close by. Hopefully just a merchant ship.",
              );
            }
            text(' ');
            if (t.eventsay === 2) {
              text('Someone went up here not long ago, Captain. Maybe another ship. I can smell burned fuel.');
            }
            text(' ');
            if (t.eventsay === 3) {
              text("(Studies the jungle) Fenners. Look. Over there… (Smiles) Won't cause us any trouble. ");
            }
            text(' ');
            if (t.eventsay === 4) {
              text(
                "Captain. Look. Something's floating over there. (Points toward debris) Looks like it belonged to a ship.",
              );
            }
            text(' ');
            if (t.eventsay === 5) {
              text("All seems calm, Captain. Must've been days since someone made their way up here.");
            }
            text(' ');
            if (t.eventsay === 6) {
              text("(Looks across the sky) Captain. We got bad clouds coming in. Hopefully it'll pass…");
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.eventroll === 4) {
          html(
            ' A gentle breeze fills the air as the boat travels westward along the Kahill River, its waters reflecting the deep green tint of the surrounding jungle, which is composed mostly of native Raanic fauna.  <br>' +
              '<br>' +
              ' Brightly colored birds dart between the treetops while distant animal calls echo through the dense forest that now surrounds you on both sides.  <br>' +
              '<br>' +
              " Even if the journey begins peacefully, everyone remains alert, knowing the wilderness might throw unexpended 'difficulties' at anyone traversing it. ",
          );
        }
        text(' ');
        if (t.eventroll === 5) {
          html(
            ' The rhythmic hum of the ethanol engine soon becomes the only constant sound as the boat pushes deeper into the untamed wilderness of Celior.  <br>' +
              '<br>' +
              " Thick haalu trees and native Raanic fauna press close to the river's edge on both sides, leaving little room to see what might be watching from the shadows.  <br>" +
              '<br> During the first hour, ',
          );
          show(t.boat, '_boat');
          text(
            "'s crew members fix the supplies, organize the watch and prepare themselves for whatever the river may bring. ",
          );
        }
        text(' ');
        if (t.eventroll === 6) {
          html(
            ' The Kahill River stretches ahead like a winding, blue ribbon through an endless sea of green jungle, carrying the boat farther away from settled lands and deeper into the teeming wilderness of Celior.  <br>' +
              '<br>' +
              " The humid air grows heavier as you make your way through the mouth of the river and into the Carlond valley, a lush jungle-crevasse that's relatively easy to navigate through. Now, with the course set, the crew start tending to their tasks while keeping a lookout for hazards along the waterway. <br>" +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.crewnames, '_crewnames');
            text(' (crew member):');
          });
          el('em', {}, () => {
            text(' ');
            if (t.eventsay === 1) {
              text("That's it. All's secured, Cap'.");
            }
            text(' ');
            if (t.eventsay === 2) {
              text(
                "(Whispers) Captain, we need to refuel when we get to Gritter's. Engine's swallowing too much ethanol. Something's wrong.",
              );
            }
            text(' ');
            if (t.eventsay === 3) {
              text('(Studies the jungle) Nothing but birds and dungah moss out here… Just the way we like it. ');
            }
            text(' ');
            if (t.eventsay === 4) {
              text('(Whispers) Captain. Are you sure these guys can be trusted?');
            }
            text(' ');
            if (t.eventsay === 5) {
              text("(Points ahead) There's something big in the waters, Captain. Stay alert, everyone.");
            }
            text(' ');
            if (t.eventsay === 6) {
              text('(Looks across the sky) Weather seems stable enough. This should be an easy ride.');
            }
            text(' ');
          });
          text(' ');
        }
        html('<br><br><strong>TRAVEL EVENT</strong><br>');
        if (t.tevent >= 10) {
          text(
            ' The waters remain calm. You face no obstacles or unexpected encounters during the first part of your journey.  ',
          );
        } else if (t.tevent === 9 || t.tevent === 8) {
          html(' A friendly <strong>merchant vessel</strong> passes ');
          show(t.boat, '_boat');
          text(' as it heads upstream. Captain ');
          show(t.name, '_name');
          html(
            ' orders the engine to shut down so the two boats can drift alongside one another, hoping to learn more about the route ahead. <br>' +
              "<br> The merchant vessel also has some interesting goods to trade if anyone's interested. <br><br>" +
              '<strong>Goods:</strong> ',
          );
          if (s.tgoods === 1) {
            text(' Pelts ');
            t.price = 10;
            text(' ');
          } else if (s.tgoods === 2) {
            text(' Skins ');
            t.price = 3;
            text(' ');
          } else if (s.tgoods === 3) {
            text(' Rifles ');
            t.price = 250;
            text(' ');
          } else if (s.tgoods === 4) {
            text(' Energy cells ');
            t.price = 200;
            text(' ');
          } else if (s.tgoods === 5) {
            text(' Gold ore ');
            t.price = 12;
            text(' ');
          } else if (s.tgoods === 6) {
            text(' Silver ore ');
            t.price = 2;
            text(' ');
          } else if (s.tgoods === 7) {
            text(' Textiles ');
            t.price = 5;
            text(' ');
          } else if (s.tgoods === 8) {
            text(' Food rations ');
            t.price = 5;
            text(' ');
            if (s.faction.ikaanos.prosp <= 9) {
              t.price = 10;
            }
            text(' ');
          } else if (s.tgoods === 9) {
            text(' Steel ');
            t.price = 2;
            text(' ');
          } else if (s.tgoods === 10) {
            text(' Leather ');
            t.price = 5;
            text(' ');
          }
          text(' ');
          t.tprice = t.price * s.tgoodsamount;
          text(' (x');
          show(s.tgoodsamount, '$tgoodsamount');
          text(') for only $');
          print(setup.formatNumber(t.tprice));
          text('. ');
        } else if (t.tevent === 7) {
          text(
            ' The journey is quiet but you take some time to study the waters and the surrounding canopy, while also talking to one of the crew members, ',
          );
          show(t.crewnames2, '_crewnames2');
          html(', about the wilderness of the Red River Basin. <br><br>');
          if (s.survival <= 39) {
            html(' Your <strong>Survival skill (+1)</strong> has increased! ');
            s.survival += 1;
            text(' ');
          } else {
            html(
              ' It is not enough to raise any skills, however, but the serenity of the passing hours has increased your <strong>' +
                'Stamina points (+2)</strong>! ',
            );
            s.stampoints += 2;
            text(' ');
          }
          text(' ');
        } else if (t.tevent === 6) {
          html(
            ' After roughly thirty minutes, some of the crew bring forth several sets of fishing gear, giving you the opportunity to cast a line or two into the river and try your skill at catching fish. <br>' +
              '<br>',
          );
          el('strong', {}, () => {
            show(t.crewnames2, '_crewnames2');
            text(' (crew member):');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.eventsay === 1) {
              text('The Swordfish like to play close to the outlet here. Waste of food not to try your luck, sir.');
            }
            text(' ');
            if (t.eventsay === 2) {
              text(
                "Better make use of your time, sir. (Laughs) I bet you city boys don't know the right end of a rod.",
              );
            }
            text(' ');
            if (t.eventsay === 3) {
              text('Here. We got one rod left.');
            }
            text(' ');
            if (t.eventsay === 4) {
              text("Why don't you try your luck, sir. This river's full of fish.");
            }
            text(' ');
            if (t.eventsay === 5) {
              text('Stormfish travel up-streams. This is a great location, close to the outlet.');
            }
            text(' ');
            if (t.eventsay === 6) {
              text('These waters are buzzing with fawnfish. Here, we got a spare rod, sir. ');
            }
            text(' ');
          });
          text(' ');
          t.fish = true;
          text(' ');
        } else if (t.tevent === 5) {
          text(" After roughly an hour's travel, one of the crew members, ");
          show(t.crewnames, '_crewnames');
          html(
            ", notices a large pile of rubble floating further up ahead the river. It's obviously a wreckage of some sort, probably from another ship. <br>" +
              '<br>' +
              " You're able to scavenge the wreckage for materials. Doing so will however cost your journey an extra hour. ",
          );
          t.scav = true;
          text(' ');
        } else if (t.tevent === 4) {
          text(" After about an hour's travel, the ship encounters  ");
          if (t.eventroll === 1) {
            text(
              'an old, fallen tree that has lodged itself across the river. The captain orders two of his crew members out on a smaller boat to remove the tree. ',
            );
          } else if (t.eventroll === 2) {
            text(
              "two logs from a timber station further upstream that've lodged themselves across the river. The captain orders three of his crew members out on a smaller boat to remove the logs. ",
            );
          } else if (t.eventroll === 3) {
            text('a narrow bend with difficult shoals that requires the boat to traverse them with extreme caution.  ');
          } else if (t.eventroll === 4) {
            text(
              "a small, wooden house that've been swept away by a monsoon not long ago. The house has lodged itself in the center of the river and you have to navigate past it with extreme caution. ",
            );
          } else if (t.eventroll === 5) {
            text(
              "a smaller, sunken ship that blocks the passage ahead. The crew deploys a sturdy hook to the vessel and pulls it away using the current and the boat's powerful ethanol engine. ",
            );
          } else if (t.eventroll === 6) {
            text(
              "a sturdy rope that's spanning across the river further up ahead. It could be either a raider's trap or leftovers from a hunting expedition that crossed the river not long ago. The captain orders one of his crew members to remove the rope using a sharp short sword. ",
            );
          }
          html('<br><br> The event delays your trip by thirty minutes. ');
          addmins(30);
          text(' ');
          s.daycount += 5;
          text(' ');
        } else if (t.tevent === 3) {
          text(' Unfortunately, ');
          show(t.boat, '_boat');
          html(
            ' experiences a mechanical failure after only two hours, forcing the captain to turn off the engine and call for one of his repairmen. <br>' +
              '<br>',
          );
          if (s.tech >= 90) {
            html(
              '<div class="green"><strong>Science skill effect (90+)!</strong></div><br>' +
                ' With your expertise, this event only slows you down for thirty minutes. ',
            );
            addmins(30);
            s.daycount += 5;
            html('<br><br><strong>Captain:</strong> ');
            el('em', {}, () => {
              text(' ');
              if (t.eventsay === 1) {
                text("You city-boys aren't useless after all. Thanks, sir.");
              }
              text(' ');
              if (t.eventsay === 2) {
                text(
                  "Ah. Impressive. I've never been to Ikaanos but I imagine they can produce one or two good repairmen after all.",
                );
              }
              text(' ');
              if (t.eventsay === 3) {
                text("Thanks a lot. I need to replace the fuel injector. I've been serving it for 15 years now.");
              }
              text(' ');
              if (t.eventsay === 4) {
                text("Ah. So, it was the fuel pump all along. Never would've guessed that.");
              }
              text(' ');
              if (t.eventsay === 5) {
                text('Ah. So, the voltage should be 12, not 8. Guess my father taught me wrong.');
              }
              text(' ');
              if (t.eventsay === 6) {
                text('What the fuck is a head gasket? Well, I learned something new today. Thank you, sir.');
              }
              text(' ');
            });
            text(' ');
          } else {
            text(' This setback adds one hour to your journey. ');
            addhours(1);
            text(' ');
            s.daycount += 10;
            text(' ');
          }
          text('  ');
        } else if (t.tevent <= 2) {
          text(' After a couple of hours on the Kahill River, ');
          show(t.crewnames, '_crewnames');
          html(
            ' suddenly calls your attention to movement near the next bend. At first, there is nothing - just a few shapes near the bank and the usual debris drifting with the current. <br>' +
              '<br>' +
              ' Then your vessel rounds the bend, and a low, heavily armed ship suddenly pushes away from the riverbank, turning broadside as it moves to block your path! <br>' +
              '<br>' +
              ' River pirates - and judging by how quickly they close in, they have been waiting for someone to come this way. <br>' +
              '<br><strong>Captain:</strong> ',
          );
          el('em', {}, () => {
            text(' ');
            if (t.eventsay === 1) {
              text("Moons save us... Pirates! Get down and grab somethin'!");
            }
            text(' ');
            if (t.eventsay === 2) {
              text('Damn it. They were waiting behind the bend. Hold on to something!');
            }
            text(' ');
            if (t.eventsay === 3) {
              text('Pirates off the bow! Looks like they mean to board us!');
            }
            text(' ');
            if (t.eventsay === 4) {
              text('Of course. One quiet stretch of river and then this. Weapons out, now!');
            }
            text(' ');
            if (t.eventsay === 5) {
              text("By the moons... that's a raider boat. Everyone stay sharp and don't let them alongside!");
            }
            text(' ');
            if (t.eventsay === 6) {
              text("Shit. They've got us boxed in, boys! If they reach the deck, make them regret it!");
            }
            text(' ');
          });
          text(' ');
          s.gritterpirate = 0;
          text(' ');
          if (t.skill >= 0) {
            s.gritterpirate = t.skill;
          }
          text(' ');
          t.fight = true;
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      delete s.tgoods;
      text(' ');
      delete s.tgoodsamount;
      text(' ');
      if (s.gritterpirate >= 1) {
        text(
          ' With the pirate encounter behind you, the crew regains its composure and the vessel is set back on course. Before long, the bend disappears behind you and the Kahill River stretches ahead once more, carrying you onward toward your destination. ',
        );
        t.ran = random(1, 20);
        html('<br><br>');
        el('strong', {}, () => {
          show(t.crewnames, '_crewnames');
          text(' (crew member):');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Gritter's Cove is not far. We should reach it within an hour.");
          }
          text(' ');
          if (t.ran === 2) {
            text('Damn. Close call… Lucky to be alive.');
          }
          text(' ');
          if (t.ran === 3) {
            text("Well... we're still moving. That's good enough for me.");
          }
          text(' ');
          if (t.ran === 4) {
            text("Keep your eyes on the banks. Pirates usually aren't the only trouble out here.");
          }
          text(' ');
          if (t.ran === 5) {
            text('I hate this stretch of river. Too many bends… and too many places to hide.');
          }
          text(' ');
          if (t.ran === 6) {
            text("Could've gone worse. (Laughs) Could've gone better too, I suppose.");
          }
          text(' ');
          if (t.ran === 7) {
            text("Once we're past the next few bends, the river should open up a little.");
          }
          text(' ');
          if (t.ran === 8) {
            text('Damn, close call, boys.');
          }
          text(' ');
          if (t.ran === 9) {
            text('Hopefully be the end of it. At least for today…');
          }
          text(' ');
          if (t.ran === 10) {
            text("I wouldn't relax yet. Not until we're standin' in Sultan's with a good jug of wine in our hand. ");
          }
          text(' ');
          if (t.ran === 11) {
            text('The Kahill always takes something from you. Dollars, blood, patience...');
          }
          text(' ');
          if (t.ran === 12) {
            text("At least the engine still sounds healthy. That's one less thing to worry about.");
          }
          text(' ');
          if (t.ran === 13) {
            text("We'll laugh about this later. Hopefully.");
          }
          text(' ');
          if (t.ran === 14) {
            text('See those trees leaning over the water? Means the current gets stronger up ahead.');
          }
          text(' ');
          if (t.ran === 15) {
            text("I've heard worse stories from crews travelling this route. Much worse.");
          }
          text(' ');
          if (t.ran === 16) {
            text("Next time someone says river travel is relaxing, remind me to punch em'.");
          }
          text(' ');
          if (t.ran === 17) {
            text("Damn… Did you see the captain's scar? I was surprised he could even fire that rifle.");
          }
          text(' ');
          if (t.ran === 18) {
            text("The river looks calm again. But I wouldn't trust it.");
          }
          text(' ');
          if (t.ran === 19) {
            text('Another few miles and we should be clear of the worst ambush spots.');
          }
          text(' ');
          if (t.ran === 20) {
            text("Alright. Back on course. Let's hope that's the last surprise today.");
          }
          text(' ');
        });
        text(' ');
        delete s.gritterpirate;
        text(' ');
        t.eventroll = 0;
        text(' ');
      }
      text(' ');
      if (t.eventroll === 1) {
        html(
          ' The river narrows as the jungle closes in around the boat, branches and thick vines stretching out above the water to form a patchwork canopy.  <br>' +
            '<br>' +
            " The ethanol engine's steady rumble echoes between the banks, sending flocks of colorful birds scattering into the treetops. ",
        );
      }
      text(' ');
      if (t.eventroll === 2) {
        html(
          ' As you continue your journey, the Kahill River becomes little more than a winding corridor carved through an endless, thick forest that creates an impenetrable wall on either side of the boat.  <br>' +
            '<br> The jungle is eerily silent around you, feeling like a strange, alien world. ',
        );
      }
      text(' ');
      if (t.eventroll === 3) {
        text(
          ' The deeper you travel into the jungle, the heavier the humid air becomes, clinging to every piece of clothing and equipment aboard ',
        );
        show(t.boat, '_boat');
        html(
          '.  <br><br>' +
            ' Rays of sunlight occasionally pierce the dense canopy above your heads, briefly illuminating the otherwise shadowed river.  <br>' +
            '<br>' +
            ' The crew continues to scan both banks, searching for fallen trees, hidden shoals or less natural hazards. ',
        );
      }
      text(' ');
      if (t.eventroll === 4) {
        html(
          ' Towering walls of Raanic vegetation leave little indication that the outside world still exists beyond the riverbanks. You have travelled into a very remote part of the known world, a place that has remained basically untouched by human hands for centuries. <br>' +
            '<br> Fortunately, ',
        );
        show(t.name, '_name');
        text(' seems ');
        if (t.skill <= 10) {
          text('relatively');
        }
        text(' well acquainted with the route and guides the vessel onward without hesitation. ');
      }
      text(' ');
      if (t.eventroll === 5) {
        html(
          ' The steady drone of insects has become a constant companion, blending with the rhythmic hum of the engine and the gentle slap of water against the hull.  <br>' +
            '<br>' +
            ' Occasionally, something large disturbs the undergrowth before vanishing again without revealing itself. ',
        );
      }
      text(' ');
      if (t.eventroll === 6) {
        html(
          " Hours of travel have carried the boat deep into one of Raana's most untamed regions, where the jungle seems to swallow every sound except the drone of insects.  <br>" +
            '<br>' +
            ' A thick mist lingers over the water and inside the teeming jungles, giving the landscape an almost dreamlike atmosphere. ',
        );
      }
      text(' ');
      if (t.eventroll !== 0) {
        t.ran = random(1, 30);
        html('<br><br>');
        el('strong', {}, () => {
          show(t.crewnames, '_crewnames');
          text(' (crew member):');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Gritter's Cove is not far. We should reach it within an hour.");
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "I've travelled these waters since I was a kid. Even if I know every bend by now, the jungle is still scary as shit.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "I've travelled these waters since I was a kid. Even if I know every bend by now, the jungle is still scary as shit.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text("Keep yer eyes on the banks. You never know what's watching from the trees.");
          }
          text(' ');
          if (t.ran === 4) {
            text("The Kahill's calmer now. I like that…");
          }
          text(' ');
          if (t.ran === 5) {
            text("Don't let the quiet fool you. That's usually when something happens.");
          }
          text(' ');
          if (t.ran === 6) {
            text("Saw a river charuck around these parts once. Biggest damn thing I've ever laid eyes on.");
          }
          text(' ');
          if (t.ran === 7) {
            text("If the engine gives out here, we'll be rowing for days. The current is getting' stronger.");
          }
          text(' ');
          if (t.ran === 8) {
            text("I've heard stories of old pre-Severance ruins hidden somewhere beyond these trees.");
          }
          text(' ');
          if (t.ran === 9) {
            text('Strange place, this river. Yeah… Feels like it has a will of its own sometimes.');
          }
          text(' ');
          if (t.ran === 10) {
            text(
              '(Points toward the forest) Look Captain. Huge, fresh tracks along the bank. Something big came down to drink not long ago.',
            );
          }
          text(' ');
          if (t.ran === 11) {
            text("(Sighs) Wouldn't mind a mug of strong, Aesir cider once we get to Gritter's.");
          }
          text(' ');
          if (t.ran === 12) {
            text('(Laughs) Damn. Mosquitoes are worse than any beast around here.');
          }
          text(' ');
          if (t.ran === 13) {
            text("I reckon we're making good time. Current's slow today...");
          }
          text(' ');
          if (t.ran === 14) {
            text('Best not dip your hands in the water, sir.');
          }
          text(' ');
          if (t.ran === 15) {
            text(
              "I can almost smell civilization. I'll be banging some girls when we get to Gritter's. I've earned it.",
            );
          }
          text(' ');
          if (t.ran === 16) {
            text("I wonder who was the first one to sail this river. Must've been those Muslims.");
          }
          text(' ');
          if (t.ran === 17) {
            text("You smell that? A fireplace somewhere. We must be gettin' close.");
          }
          text(' ');
          if (t.ran === 18) {
            text(
              "(Laughs) Never thought I'd end up making a living on a river like this. It's both beautiful and frightening.",
            );
          }
          text(' ');
          if (t.ran === 19) {
            text('This big jungle here always remind me how small we really are.');
          }
          text(' ');
          if (t.ran === 20) {
            text("Captain, I think we've got enough fuel to reach the cove without any trouble.");
          }
          text(' ');
          if (t.ran === 21) {
            text("(Whistles on a seafarer's tune)…");
          }
          text(' ');
          if (t.ran === 22) {
            text("Funny... every stretch of this river looks the same… Even if I've travelled it a hundred times.");
          }
          text(' ');
          if (t.ran === 23) {
            text("Sometimes I swear the jungle's watching us… Almost as if it has eyes of its own.");
          }
          text(' ');
          if (t.ran === 24) {
            text('These waters have claimed plenty of careless sailors over the years.');
          }
          text(' ');
          if (t.ran === 25) {
            text("Captain, fuel's down to twenty percent. Better keep the engine in medium speed.");
          }
          text(' ');
          if (t.ran === 26) {
            text(
              'You might not believe me but there are villages around here, fishermen. First Wavers… What fools would wanna live here?',
            );
          }
          text(' ');
          if (t.ran === 27) {
            text("Easy now, Captain. There's a shallow stretch coming up.");
          }
          text(' ');
          if (t.ran === 28) {
            text("(Eyes the tree line) Wouldn't surprise me if nobody's walked through that jungle in centuries.");
          }
          text(' ');
          if (t.ran === 29) {
            text('The deeper we go, the thicker the air gets. Feels like you could almost drink it.');
          }
          text(' ');
          if (t.ran === 30) {
            text("This place always gives me the creeps. Even if I've gone through here more times than I can count. ");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(" After a long journey, you arrive at Gritter's Cove and can disembark from ");
      show(t.boat, '_boat');
      html(
        '. <br><br>' +
          " The captain has business to attend to in the settlement and will remain at the docks until you're ready to depart. <br>" +
          '<br><strong>Captain:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.eventsay === 1) {
          text("Go have a drink at The Sultan's Cup. They have some good ashwine here. See you later, ");
          show(s.mctitle, '$mctitle');
          text('.');
        }
        text(' ');
        if (t.eventsay === 2) {
          text("I'll be at the Sultan's Cup after unloading our cargo. Let me know when you're ready to leave.");
        }
        text(' ');
        if (t.eventsay === 3) {
          text('Here we are, sir. Enjoy your stay.');
        }
        text(' ');
        if (t.eventsay === 4) {
          text("Don't wander too far out into the jungles now, you hear?");
        }
        text(' ');
        if (t.eventsay === 5) {
          text(
            "Ah. Gritter's Cove. At last. Stay safe. I'll wait for a couple of days. Don't be late if you want a boat back to Kahill.",
          );
        }
        text(' ');
        if (t.eventsay === 6) {
          text("That was quite the trip. I'll be spending some gold up at The Sultan's Cup. See you soon, adventurer.");
        }
        text(' ');
      });
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      include('WeatherTimeEffect2');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 17) {
    text(' ');
    if (s.adpos !== 1) {
      text(' ');
      if (s.gritterm === undefined) {
        text(' ');
        s.gritterm = random(1, 8);
        text(' ');
        s.grittermdur = 1;
        text(' ');
        if (s.gritterm === 1) {
          s.gritteramount = either(100, 150, 200, 250, 300, 400, 500);
        }
        text(' ');
        if (s.gritterm === 2) {
          s.gritteramount = either(120, 75, 50, 85, 60, 40, 50, 100, 140);
        }
        text(' ');
        if (s.gritterm === 3) {
          s.gritteramount = either(200, 150, 300, 500, 1200, 1000);
        }
        text(' ');
        if (s.gritterm === 4) {
          s.gritteramount = either(20, 30, 25, 50, 22, 30);
        }
        text(' ');
        if (s.gritterm === 5) {
          s.gritteramount = either(400, 450, 600, 350, 300, 400, 500);
        }
        text(' ');
        if (s.gritterm === 6) {
          s.gritteramount = either(200, 350, 200, 250, 300, 400, 500);
        }
        text(' ');
        if (s.gritterm === 7) {
          s.gritteramount = either(200, 250, 200, 250, 300, 400, 500);
        }
        text(' ');
        if (s.gritterm === 8) {
          s.gritteramount = either(200, 150, 200, 150, 200, 300, 400);
        }
        text(' ');
        s.grittermerch = either(
          'John Snowe',
          'Malcom Fitta',
          'Taneus Guild',
          'Dravenhart Guild',
          'Arkwell Merchant House',
          'Ravencroft Corporation',
          'Tancred Vanderholt',
          'Telsam Sacamano',
          'House Virelli',
          'Richard Vandalay',
          'House Blackmere',
          'Johan Simonsson',
          'Roger Cyker',
          'Local Guild',
          'Ashborne Traders',
          "Luke's Empire",
          'George de la Rocha',
        );
        text(' ');
      }
      text(' ');
      if (s.gritterm === 1) {
        text(' ');
        t.task = 'Pelts';
        text(' ');
        t.per = 25;
        text(' ');
        if (s.pelts >= s.gritteramount) {
          t.sellok = true;
        }
        text(' ');
        if (s.grittermsold === 1) {
          s.pelts -= s.gritteramount;
        }
        text(' ');
      }
      text(' ');
      if (s.gritterm === 2) {
        text(' ');
        t.task = '30-06 Rifles';
        text(' ');
        t.per = 950;
        text(' ');
        if (s.ownrifle >= s.gritteramount) {
          t.sellok = true;
        }
        text(' ');
        if (s.grittermsold === 1) {
          s.ownrifle -= s.gritteramount;
        }
        text(' ');
      }
      text(' ');
      if (s.gritterm === 3) {
        text(' ');
        t.task = 'Food rations';
        text(' ');
        t.per = s.foodprice * 1.5;
        text(' ');
        if (s.foodstuff >= s.gritteramount) {
          t.sellok = true;
        }
        text(' ');
        if (s.grittermsold === 1) {
          s.foodstuff -= s.gritteramount;
        }
        text(' ');
      }
      text(' ');
      if (s.gritterm === 4) {
        text(' ');
        t.task = '.50 cal Rifles';
        text(' ');
        t.per = 2500;
        text(' ');
        if (s.own50c >= s.gritteramount) {
          t.sellok = true;
        }
        text(' ');
        if (s.grittermsold === 1) {
          s.own50c -= s.gritteramount;
        }
        text(' ');
      }
      text(' ');
      if (s.gritterm === 5) {
        text(' ');
        t.task = '30-06 ammunition';
        text(' ');
        t.per = 7;
        text(' ');
        if (s.a306 >= s.gritteramount) {
          t.sellok = true;
        }
        text(' ');
        if (s.grittermsold === 1) {
          s.a306 -= s.gritteramount;
        }
        text(' ');
      }
      text(' ');
      if (s.gritterm === 6) {
        text(' ');
        t.task = 'Ropes';
        text(' ');
        t.per = 35;
        text(' ');
        if (s.ownrope >= s.gritteramount) {
          t.sellok = true;
        }
        text(' ');
        if (s.grittermsold === 1) {
          s.ownrope -= s.gritteramount;
        }
        text(' ');
      }
      text(' ');
      if (s.gritterm === 7) {
        text(' ');
        t.task = '.50 cal bullets';
        text(' ');
        t.per = 13;
        text(' ');
        if (s.a50 >= s.gritteramount) {
          t.sellok = true;
        }
        text(' ');
        if (s.grittermsold === 1) {
          s.a50 -= s.gritteramount;
        }
        text(' ');
      }
      text(' ');
      if (s.gritterm === 8) {
        text(' ');
        t.task = 'Wine';
        text(' ');
        t.per = 32;
        text(' ');
        if (s.wine >= s.gritteramount) {
          t.sellok = true;
        }
        text(' ');
        if (s.grittermsold === 1) {
          s.wine -= s.gritteramount;
        }
        text(' ');
      }
      text(' ');
      if (s.faction.ikaanos.control <= 9) {
        t.per *= 1.1;
      }
      text(' ');
      if (s.faction.ikaanos.prosp <= 4) {
        t.per *= 1.2;
      }
      text(' ');
      if (s.faction.ikaanos.prosp <= 19) {
        t.per *= 1.1;
      }
      text(' ');
      t.per = Math.round(t.per);
      text(' ');
      t.totprice = s.gritteramount;
      text(' ');
      t.totprice *= t.per;
      text(
        " Gritter's Market is mainly used by locals to trade furs, fish and other necessities. Sometimes, guilds, great houses or other prominent merchants may however ask for larger batches of goods. ",
      );
      if (s.grittermsold === 1) {
        html('<br><br>');
        el('strong', {}, () => {
          html(' TRADE TASK COMPLETED!<br> $');
          print(setup.formatNumber(t.totprice));
          html(' added to Inventory!<br>');
          show(t.task, '_task');
          text(' (x');
          show(s.gritteramount, '$gritteramount');
          text(') removed from Inventory! ');
        });
        s.grittermsold = 2;
        s.removebutt = true;
        s.cash += t.totprice;
        html('<br><br> Check back tomorrow for available trade tasks. ');
      }
      text(' ');
      if (s.grittermsold !== 2) {
        html('<br><br><strong>ACTIVE TRADE DEAL</strong><br><strong>Goods:</strong> ');
        show(t.task, '_task');
        html('.<br><strong>Amount:</strong> x');
        show(s.gritteramount, '$gritteramount');
        html('.<br><strong>Merchant:</strong> ');
        show(s.grittermerch, '$grittermerch');
        html('.<br><strong>Trade active timer:</strong> ');
        show(s.grittermdur, '$grittermdur');
        html('/7.<br><strong>Total price offered:</strong> $');
        print(setup.formatNumber(t.totprice));
        text('. ');
        t.ran = random(1, 10);
        html('<br><br>');
        el('strong', {}, () => {
          show(s.grittermerch, '$grittermerch');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("You're up for making a deal, Sir?");
          }
          text(' ');
          if (t.ran === 2) {
            text('Best deal of your life, Sir.');
          }
          text(' ');
          if (t.ran === 3) {
            text('You look like a true tradesman. Wanna make a deal?');
          }
          text(' ');
          if (t.ran === 4) {
            text('This is what I need. You can get it for me?');
          }
          text(' ');
          if (t.ran === 5) {
            text('So, what do you say?');
          }
          text(' ');
          if (t.ran === 6) {
            text("I'm shipping out in about a week's time. Let me know if you can provide me with what I need.");
          }
          text(' ');
          if (t.ran === 7) {
            text("I'll give you a week to bring around the goods if you have it.");
          }
          text(' ');
          if (t.ran === 8) {
            text("You look like a man who's used to carryin' supplies. Up for the task?");
          }
          text(' ');
          if (t.ran === 9) {
            text('Am I talking to the right person here?');
          }
          text(' ');
          if (t.ran === 10) {
            text("You think you're the man for the job?");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
    } else if (s.adpos === 1) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      html(" You spend some time searching Gritter's Cove's bustling market for profitable deals. <br><br>");
      el('div', { class: 'row' }, () => {
        el('div', { class: 'vendorleft' }, () => {
          html('<strong>- WEST MARKET -</strong><br>');
          if (s.gritterm2 <= 8) {
            text(' ');
            t.amount = s.gritterm2amount;
            text('  ');
            if (s.gritterm2 === 1) {
              text(' ');
              t.cost = 5;
              text(' ');
              t.cost *= t.amount;
              html(' <strong>Goods:</strong> Pelts (x_amount).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost));
              text('. ');
              if (s.cash >= t.cost) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost;
                    s.pelts += t.amount;
                    s.removebutt = true;
                    s.gritterm2 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('   ');
            if (s.gritterm2 === 2) {
              text(' ');
              t.cost = 1;
              text(' ');
              t.cost *= t.amount;
              html(' <strong>Goods:</strong> Raw meat (x_amount).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost));
              text('. ');
              if (s.cash >= t.cost) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost;
                    s.meat += t.amount;
                    s.removebutt = true;
                    s.gritterm2 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('   ');
            if (s.gritterm2 === 3) {
              text(' ');
              t.cost = 2;
              text(' ');
              t.cost *= t.amount;
              html(' <strong>Goods:</strong> Leather (x_amount).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost));
              text('. ');
              if (s.cash >= t.cost) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost;
                    s.leather += t.amount;
                    s.removebutt = true;
                    s.gritterm2 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('   ');
            if (s.gritterm2 === 4) {
              text(' ');
              t.cost = 1;
              text(' ');
              t.cost *= t.amount;
              html(' <strong>Goods:</strong> Skins (x_amount).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost));
              text('. ');
              if (s.cash >= t.cost) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost;
                    s.skins += t.amount;
                    s.removebutt = true;
                    s.gritterm2 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('   ');
            if (s.gritterm2 === 5) {
              text(' ');
              t.cost = 1;
              text(' ');
              t.cost *= t.amount;
              html(' <strong>Goods:</strong> Iron ore (x_amount).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost));
              text('. ');
              if (s.cash >= t.cost) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost;
                    s.ironore += t.amount;
                    s.removebutt = true;
                    s.gritterm2 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('   ');
            if (s.gritterm2 === 6) {
              text(' ');
              t.cost = 2;
              text(' ');
              t.cost *= t.amount;
              html(' <strong>Goods:</strong> Silver ore (x_amount).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost));
              text('. ');
              if (s.cash >= t.cost) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost;
                    s.silverore += t.amount;
                    s.removebutt = true;
                    s.gritterm2 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('   ');
            if (s.gritterm2 === 7) {
              text(' ');
              t.cost = 1;
              text(' ');
              t.cost *= t.amount;
              text(' ');
              t.cost -= 30;
              html(' <strong>Goods:</strong> Scrap metal (x_amount).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost));
              text('. ');
              if (s.cash >= t.cost) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost;
                    s.scrap += t.amount;
                    s.removebutt = true;
                    s.gritterm2 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('   ');
            if (s.gritterm2 === 8) {
              text(' ');
              t.cost = 3;
              text(' ');
              t.cost *= t.amount;
              html(' <strong>Goods:</strong> Tobacco (x_amount).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost));
              text('. ');
              if (s.cash >= t.cost) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost;
                    s.tobacco += t.amount;
                    s.removebutt = true;
                    s.gritterm2 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('  ');
          } else {
            html(' <em>No goods available!</em> ');
          }
        });
        el('div', { class: 'vendorleft' }, () => {
          html("<strong>- SULTAN'S ROAD -</strong><br>");
          if (s.gritterm3 <= 8) {
            text(' ');
            t.amount2 = s.gritterm3amount;
            text('  ');
            if (s.gritterm3 === 1) {
              text(' ');
              t.cost2 = 5;
              text(' ');
              t.cost2 *= t.amount2;
              html(' <strong>Goods:</strong> Pelts (x_amount2).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost2));
              text('. ');
              if (s.cash >= t.cost2) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost2;
                    s.pelts += t.amount2;
                    s.removebutt = true;
                    s.gritterm3 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('   ');
            if (s.gritterm3 === 2) {
              text(' ');
              t.cost2 = 1;
              text(' ');
              t.cost2 *= t.amount2;
              html(' <strong>Goods:</strong> Raw meat (x_amount2).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost2));
              text('. ');
              if (s.cash >= t.cost2) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost2;
                    s.meat += t.amount2;
                    s.removebutt = true;
                    s.gritterm3 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('   ');
            if (s.gritterm3 === 3) {
              text(' ');
              t.cost2 = 60;
              text(' ');
              if (s.gritterm3amount >= 100) {
                t.amount2 = 75;
              }
              text(' ');
              t.cost2 *= t.amount2;
              html(' <strong>Goods:</strong> Pipe guns (x_amount2).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost2));
              text('. ');
              if (s.cash >= t.cost2) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost2;
                    s.ownprifle += t.amount2;
                    s.removebutt = true;
                    s.gritterm3 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('   ');
            if (s.gritterm3 === 4) {
              text(' ');
              t.cost2 = 1;
              text(' ');
              t.cost2 *= t.amount2;
              html(' <strong>Goods:</strong> Merchandise (x_amount2).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost2));
              text('. ');
              if (s.cash >= t.cost2) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost2;
                    s.swag += t.amount2;
                    s.removebutt = true;
                    s.gritterm3 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('   ');
            if (s.gritterm3 === 5) {
              text(' ');
              t.cost2 = 3;
              text(' ');
              t.cost2 *= t.amount2;
              html(' <strong>Goods:</strong> Copper ore (x_amount2).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost2));
              text('. ');
              if (s.cash >= t.cost2) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost2;
                    s.copperore += t.amount2;
                    s.removebutt = true;
                    s.gritterm3 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('   ');
            if (s.gritterm3 === 6) {
              text(' ');
              t.cost2 = 1;
              text(' ');
              t.cost2 *= t.amount2;
              html(' <strong>Goods:</strong> Pristine steel (x_amount2).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost2));
              text('. ');
              if (s.cash >= t.cost2) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost2;
                    s.steel += t.amount2;
                    s.removebutt = true;
                    s.gritterm3 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('   ');
            if (s.gritterm3 === 7) {
              text(' ');
              t.cost2 = 20;
              text(' ');
              t.cost2 *= t.amount2;
              html(' <strong>Goods:</strong> Baneclaw dung (x_amount2).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost2));
              text('. ');
              if (s.cash >= t.cost2) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost2;
                    s.ownbanedung += t.amount2;
                    s.removebutt = true;
                    s.gritterm3 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('   ');
            if (s.gritterm3 === 8) {
              text(' ');
              t.cost2 = 25;
              text(' ');
              t.cost2 *= t.amount2;
              html(' <strong>Goods:</strong> Knives (x_amount2).<br><strong>Price:</strong> $');
              print(setup.formatNumber(t.cost2));
              text('. ');
              if (s.cash >= t.cost2) {
                el('div', { class: 'ulsmall' }, () => {
                  link('Purchase', 'ScavOut', () => {
                    s.cash -= t.cost2;
                    s.ownknife += t.amount2;
                    s.removebutt = true;
                    s.gritterm3 = 99;
                  });
                });
              } else {
                html('<p class="ulsmallused"> No cash! </p>');
              }
              text(' ');
            }
            text('  ');
          } else {
            html(' <em>No goods available!</em> ');
          }
        });
      });
    }
    text('  ');
  }
  text(' ');
  if (s.m4scaving === 18) {
    text(' ');
    if (s.adpos === 0) {
      text('  ');
      include('Kateryna');
      text(' ');
      if (s.katcharm >= 1) {
        s.npc.av56.masterlove += 2;
      }
      html(
        " It's easy to spot Iryna Wernadska's commissioned vessel, Zorya, moored at one of the piers in Darkmere Port. The sturdy steel riverboat stands out among the smaller fishing craft, its reinforced hull built to withstand submerged debris and the unforgiving waterways leading into Celior's interior.  <br>" +
          '<br>' +
          ' As you approach the vessel, two familiar faces descend the gangway to greet you. The first is Yuriy, clad in his usual military fatigues, his stern expression softened slightly by a respectful nod. Behind him walks the young Kateryna, dressed in heavy-duty expedition gear, a weatherproof jacket and sturdy cargo trousers. <br>' +
          '<br><strong>Kateryna:</strong> ',
      );
      el('em', {}, () => {
        show(s.mctitle, '$mctitle');
        text("! (Smiles) We've been waiting for you. I was beginning to think you'd changed your mind.");
      });
      html(
        '<br><br>' +
          " The young woman is practically beaming with excitement, looking like a child that's going on her first real adventure.  <br>" +
          '<br><strong>Kateryna:</strong> <em>' +
          "I packed everything grand-mother said we'd need... Food, medicine, spare clothes, rope... Oh! And I even remembered the mosquito repellent.</em>" +
          '<br><br> She pauses, glancing back at the Zorya with an eager smile: <br><br><em>' +
          "I've never been this far outside Ikaanos before. It's a little frightening... but mostly exciting. I just know we're going to find something incredible out there.</em>" +
          '<br><br> Yuriy takes a step forward and grabs one of your supply bags. <br><br><strong>' +
          'Yuriy:</strong> ',
      );
      el('em', {}, () => {
        text('We should depart at once, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text(
          ". Not waste any more time. Boat's engine is strong; we will reach Gritter's Cove in under five hours if the currents are favorable.",
        );
      });
      html(
        '<br><br><strong>Stacey:</strong> <em>' +
          "This ship will do. Yuriy, how large are your stockpiles? We've brought some food with us but I assume you're relatively well supplied?</em>" +
          '<br><br><strong>Yuriy:</strong> <em>' +
          "(Short pause) I can show you once we're on the boat. Lady McClung. Now, please, climb aboard.</em>" +
          '<br><br> Stacey gives you a suspicious stare before continuing: <br><br><em>' +
          "Alright. Alright. Let's go.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      text(' ');
      s.boat = true;
      html(
        " Yuriy fires up the engine not even 30 seconds after you've boarded The Zorya and begins steering the boat out from Darkmere Port. <br>" +
          '<br>' +
          ' A second man, whom you haven’t seen before, emerges from the engine room and gives you a short nod; the same silent acknowledgement as his captain. <br>' +
          '<br><strong>Yuriy:</strong> <em>' +
          'This is Bohdan Ostapenko, he will be accompanying us on the boat.</em><br><br><strong>' +
          'Stacey:</strong> <em>' +
          '(Suspicious stare) Ah. So, Iryna decided to give us an additional expedition member. I thought…</em>' +
          '<br><br><strong>Yuriy:</strong> <em>' +
          "No. He will not follow us to the site. Bohdan remains on the boat at Gritter's Cove. We need someone to guard it. And his rifle skills might prove useful if we encounter something on the way.</em>" +
          '<br><br><strong>Stacey:</strong> <em>Ah. I see.</em><br><br>' +
          ' Stacey nods and heads for the bow where she places herself at the lookout. <br><br><strong>' +
          'Kateryna:</strong> ',
      );
      el('em', {}, () => {
        text('Bohdan has been with my family for several years. (Smiles) You can trust him, ');
        show(s.mctitle, '$mctitle');
        text('.');
      });
      html(
        "<br><br> Kateryna tugs playfully at Yuriy's jacket: <br><br><em>" +
          "He's even more silent than our lovely Yuriy here, but that doesn't mean he's bad.</em><br><br>" +
          ' Yuriy throws Kateryna a rigid smile: <br><br><em>' +
          'My lady. Work always comes first. Before useless talk.</em><br><br>' +
          ' Yuriy climbs to the upper bridge, while Bohdan secures the ropes, leaving you and Kateryna (almost) alone at the stern. ',
      );
      if (s.followers >= 2) {
        html(
          '<br><br>' +
            " The rest of your Followers have placed themselves in the cabin, where they're stoving away your gear and doing a second round of weapons inspection. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 30;
      html(
        ' <strong>You:</strong> <em>' +
          "I have to say, Kateryna, your enthusiasm is refreshing. It's rare to meet someone so... full of life and genuine curiosity. I just hope that whatever hardships await us out there won't leave you disappointed.</em>" +
          '<br><br>' +
          ' Kateryna turns to you with a warm, genuine smile. Once again, her expression reflects the innocence that seems so deeply ingrained in the girl – a bright-eyed optimism that is both adorable and, given where the expedition is headed, just a little concerning. <br>' +
          '<br><strong>Kateryna:</strong> <em>' +
          "Oh. Why should I be gloomy and negative when we're out here, in the teeming, wonderful wilderness of Celior? I am almost bursting from excitement, ready to experience everything that this jungle might throw at me. I want to feel alive; I want to be wet and I want to learn many new things.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "I actually took you for a techie girl. Someone who only enjoyed books, computers and the safety of Emerald City. I mean, your tech skills are the reason you're here, right?</em>" +
          '<br><br> Kateryna tilts her head and responds with a playful spark in her eyes: <br><br><em>' +
          "(Faint laughter) Why can't a girl love two things? And honestly, my technological skills aren't as good as my grandmother might've suggested – I just happen to be well-traversed in my family's research.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = s.mastercharm;
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      t.charm = true;
      text(' ');
      if (s.masterage <= 29) {
        s.chance += 10;
      }
      html(
        ' <strong>You:</strong> <em>' +
          "You know... I've met plenty of people eager for adventure. But very few have a smile that's capable of making everyone around them forget what they're walking into. I hope you never lose that. And I hope I get a chance to experience that again one day after we return. </em>" +
          '<br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> Kateryna blushes, but her smile doesn’t fade. <br><br><strong>Kateryna:</strong> ');
        el('em', {}, () => {
          text('I hope that too, ');
          show(s.mctitle, '$mctitle');
          text(
            ". It feels like we've already become friends. Maybe we can share a boat together some other time, towards a new adventure. You seem like a really nice and decent person.",
          );
        });
        s.npc.av56.masterlove += 3;
        html("<br><br> Kateryna's <strong>Affection (+3)</strong> toward you has increased! ");
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br> Kateryna blushes, her smile fading slightly. <br><br><strong>Kateryna:</strong> <em>' +
            "Well, I… I don't know what my future holds in store for me but I hope my happiness stays intact after we're done with this adventure.</em>" +
            '<br><br>' +
            ' Her smile returns, although more polite than genuine this time, before she turns toward the side of the bow, looking out across the vast waters of the Red River Basin. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' You spend some time talking casually with Kateryna while the crew moves the Zorya deeper into the Red River basin. The conversation drifts from one topic to the next, and it quickly becomes apparent that she possesses an almost boundless curiosity about the world beyond the walks of Ikaanos. <br>' +
          '<br>' +
          ' The young girl speaks eagerly of forgotten civilizations, mysterious relics and the untamed jungles of Celior; her childish enthusiasm making it difficult not to smile in return. Every new topic seems to fill her with wonder rather than fear, fueling her excitement for the journey ahead. <br>' +
          '<br><strong>Kateryna:</strong> ',
      );
      el('em', {}, () => {
        text(
          "This feels like walking inside a living book. I can't… Wow, I'm having trouble grasping the greatness of everything around me. (Laughs) I guess that's the dark side of excitement, Mr. ",
        );
        show(s.pcLastName, '$pcLastName');
        html(
          '. <br><br>' +
            " Anyway, I am happy to share this experience with you. Your brother's quest, Stacey's research; it binds us together on several different levels.  ",
        );
      });
      s.npc.av56.masterlove += 1;
      html("<br><br> Kateryna's <strong>Affection (+1)</strong> toward you has increased! ");
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      html(
        ' Just as your conversation begins to wind down, Stacey emerges from the bow of the Zorya and makes her way toward the two of you.  <br>' +
          '<br>' +
          " She moves with her usual confident stride, brushing a loose strand of hair from her face as she approaches. One glance at Kateryna's expression is enough for her to realize the younger woman has been enthusiastically discussing the expedition yet again. <br>" +
          '<br><strong>Stacey:</strong> <em>' +
          "So... Kateryna... I hope you realize what you're getting yourself into. This isn't some sightseeing trip. People disappear in those jungles. Others might come back with scars they'll carry for the rest of their lives.</em>" +
          "<br><br> Stacey's tone carries an uncharacteristic tone of irritation. <br><br>" +
          ' Kateryna blinks before offering Stacey a small, optimistic smile: <br><br><em>' +
          "I know it can be dangerous... but that's why we're all going together, isn't it? We'll look after each other.</em>" +
          '<br><br> Stacey raises an eyebrow and responds: <br><br><em>' +
          "The jungle doesn't care how many people you're traveling with.</em><br><br><strong>" +
          'Kateryna:</strong> <em>Maybe not...</em><br><br>' +
          ' Kateryna looks down on the floor and starts fiddling with one of the straps on her rucksack. <br>' +
          '<br>',
      );
      el('em', {}, () => {
        text('...but we have experienced guides, plenty of supplies, and... well... ');
        show(s.mctitle, '$mctitle');
        text(" is coming too. I don't think anything truly terrible will happen if we're all careful.");
      });
      html(
        '<br><br> Stacey lets out a quiet laugh: <br><br><em>' +
          "That's a very hopeful way of looking at it. I hope you're right… my Lady.</em><br><br>" +
          ' Kateryna nods earnestly, her smile returning. <br><br><em>' +
          "Grandmother always says that if you only expect the worst, you'll miss all the wonderful things waiting to be discovered. I... I think I'd rather believe there's more good than bad out there.</em>" +
          '<br><br> Stacey studies her for a long moment before shaking her head with a faint sigh. <br><br>' +
          "<em>That's exactly the kind of attitude that'll get you into trouble.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        ' <strong>You:</strong> <em>' +
          "Stacey's right, Kateryna. Optimism has its place, but it won't stop a bullet or make a predator hesitate. Out there, assuming everything will work out is the quickest way to get yourself, or someone else, killed.</em>" +
          '<br><br>' +
          " Kateryna's cheerful smile slowly fades. She lowers her eyes and remains silent for a moment before replying: <br>" +
          "<br><em>...I... I didn't mean it like that, I just thought... if we all stayed positive...</em><br>" +
          '<br><strong>You:</strong> <em>' +
          "Stay hopeful if you want, but show your uttermost respect for the jungle. That'll give you a better chance of coming home.</em>" +
          '<br><br>' +
          " Kateryna nods silently. The excitement that shone so brightly in her eyes earlier has noticeably dimmed, replaced by uncertainty. Though she tries to hide it with a small smile, it's clear your words have shaken her confidence. <br>" +
          '<br>' +
          ' A moment later, she turns around and stares silently out across the foaming waters of the Red River. <br>' +
          "<br> Kateryna's <strong>WILLPOWER (-3)</strong> and <strong>Affection (-2)</strong>" +
          ' toward you have decreased! ',
      );
      s.npc.av56.masterlove -= 2;
      text(' ');
      s.npc.av56.willpower -= 3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        ' <strong>You:</strong> <em>' +
          "Come on, Stacey. She's not wrong. A little optimism isn't a weakness – it's probably the only reason any of us are willing to set foot in places like this.</em>" +
          '<br><br> You turn to Kateryna with a reassuring smile: <br><br><em>' +
          "Just don't let that optimism blind you to the dangers, Kateryna. Keep asking questions, keep listening to the people who've been out there before and you'll do just fine. I promise.</em>" +
          "<br><br> Kateryna's eyes brighten almost instantly. <br><br><em>" +
          "I will! I promise. I'll do everything you tell me to. And I mean EVERYTHING. I... I really do want to learn.</em>" +
          '<br><br> She smiles gratefully, clearly relieved that someone believes in her. <br><br>' +
          ' Stacey lets out a quiet sigh and shakes her head: <br><br>',
      );
      if (s.npc.av45.willpower >= 15) {
        text(' ');
        el('em', {}, () => {
          show(s.pcFirstName, '$pcFirstName');
          text(". You're encouraging her. I don't think that's wise.");
        });
        html(
          '<br><br><strong>You:</strong> <em>' +
            "I'm giving her confidence, Stacey. There's a difference. Fear keeps people alive, but confidence gives them the courage to take the next step. She's going to need both.</em>" +
            ' ',
        );
      } else {
        text(' ');
        el('em', {}, () => {
          text('Alright. You know best, ');
          show(s.npc.av45.callname, '$npc.av45.callname');
          text(". I will leave everything to you, including Miss Wernadska's safety.");
        });
        text(' ');
      }
      html(
        '<br><br>' +
          " Stacey doesn't look entirely convinced, but she lets the matter drop. Kateryna, however, can't quite hide the pleased smile tugging at the corners of her lips. Your words have done more than reassure her – they've made her feel trusted. <br>" +
          "<br> Kateryna's <strong>WILLPOWER (+2)</strong>, <strong>Respect (+2)</strong> and <strong>" +
          "Affection (+1)</strong> toward you have increased! <br><br> Stacey's <strong>Affection (-2)</strong>" +
          ' toward you has decreased! ',
      );
      s.npc.av45.masterlove -= 2;
      text(' ');
      s.npc.av56.masterlove += 1;
      text(' ');
      s.npc.av56.willpower += 3;
      text(' ');
      s.npc.av56.respect += 2;
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      html(
        ' <strong>You:</strong> <em>' +
          "I think you both have a point, girls. Stacey's experience has taught her to expect the worst, while Kateryna hasn't yet lost her ability to see the best in people and the world around her. I'd say neither of those perspectives is wrong.</em>" +
          '<br><br> You glance between the two women before continuing: <br><br><em>' +
          "We'll need both on this expedition. Stacey will remind us when we're taking unnecessary risks, and Kateryna might just remind us why we're taking them in the first place.</em>" +
          '<br><br>' +
          ' Kateryna offers a small, hopeful smile, while Stacey remains somewhat skeptical. You turn toward Kateryna: <br>' +
          '<br><em>' +
          "Just promise me you'll listen when we tell you something's dangerous, okay? I wouldn't want that body of yours to get into any kind of harm.</em>" +
          '<br><br> Kateryna replies with a quick nod: <br><br><em>' +
          "I will. I don't want to be a burden to anyone. I just... want to help however I can. That's why I'm here, Sir.</em>" +
          '<br><br> Stacey exhales through her nose, her posture still tight: <br><br><em>' +
          "Alright. Fair enough. Just remember: the jungle doesn't care how good your intentions are. <br><br>" +
          " Anway, I'll return to the bow and keep my eyes open for any threats. </em><br><br>" +
          ' Kateryna gives Stacey a cheerful wave goodbye, but receives nothing in return.  <br><br>' +
          ' The young woman hesitates for a moment before placing herself next to the railing, gazing out across the gently rippling water of the Red River.  ',
      );
    }
    text(' ');
    if (s.adpos === 9) {
      html(
        " You decide to approach the silent, clean-shaven man you know as Bohdan Ostapenko, one of Iryna's trusted henchmen. He barely glances up as you approach, his attention focused on a heavy-duty winch mounted near the cargo deck. With practiced movements, he applies fresh grease into its gears, ensuring the mechanism is ready to haul heavy crates and equipment once the expedition has reached its destination. <br>" +
          '<br><strong>You:</strong> <em>' +
          "You handle that equipment like someone who's spent half his life aboard a ship. I'd wager you're more than just another hired guard.</em>" +
          '<br><br>' +
          " The man nods but remains silent for an awkwardly long moment. You begin to suspect he's not an English speaker before he finally replies: <br>" +
          '<br><strong>Bohdan:</strong> <em>' +
          'I am old friend of Yuriy and loyal to House Wernadskiy. Our people protect and take care of each other.</em>' +
          '<br><br><strong>You:</strong> <em>Ah. I see. And how long have you worked for Lady Wernadska?</em>' +
          '<br><br><strong>Bohdan:</strong> <em>Around ten years (long silence).</em><br><br><strong>' +
          'You:</strong> <em>' +
          "Must've been an exciting decade. She seems to be pretty active and about if you know what I mean.</em>" +
          '<br><br><strong>Bohdan:</strong> <em>Yes (long silence).</em><br><br><strong>You:</strong> <em>' +
          'Good. Good. So, where are you from, originally?</em><br><br>' +
          ' Bohdan doesn’t respond at first, focusing entirely on securing the heavy winch. Eventually, he fastens the rope and starts wiping his hands with a dirty towel. <br>' +
          '<br><strong>Bohdan:</strong> <em>I am from Kazanka, a community in Westside. </em><br><br><strong>' +
          'You:</strong> <em>' +
          'Alright, I hope our journey goes well. I should return to the lookout. Have a nice day, Mr. Ostapenko. </em>' +
          '<br><br> The man gives you a small nod before returning into the machine room. ',
      );
    }
    text(' ');
    if (s.adpos === 10) {
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      html(
        ' The Zorya speeds onward for the next two hours, carrying you deeper into the vast Red River basin. The immense expanse of waterways and wetlands is known locally as the <em>' +
          'Harrow Sea</em>' +
          ', a fitting name for a region where the river seems to stretch endlessly toward the horizon. <br>' +
          '<br>' +
          " Gradually, the landscape begins to change. The broad, open waters narrow as the Zorya passes Kahill Outpost, leaving the basin behind and entering the winding waters of the Kahill River. From here, the journey takes you deeper into Celior's untamed interior, with dense vegetation crowding the riverbanks and the civilized world slowly disappearing behind you. <br>" +
          '<br><strong>Stacey:</strong> <em>' +
          "So it begins. From here on out, we're leaving everything we know behind.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 11) {
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance = 40;
      text(' ');
      if (s.mctraitjinx >= 100) {
        s.chance -= 15;
      }
      text(' ');
      s.chance -= s.skillroll;
      text(' ');
      t.event = true;
      text(' ');
      if (s.mctraitjinx >= 100) {
        html('<div class="red">Unlucky Trait Effect (-15)!</div><br>');
      }
      html(
        " The boat continues upstream, following the increasingly narrow course of the Kahill River. The broad waters of the Harrow Sea are now far behind, replaced by a winding channel grasped by thick vegetation on all sides. The only reminder of civilization is the humming sound of Zorya's ethanol engine. <br>" +
          '<br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            ' Other than some curious chanoga wasps that closely swoop by the boat at one occasion, your trip is peaceful, allowing you to bask in the greenish serenity surrounding the Kahill River. <br>' +
            "<br> You're able to continue toward Gritter's Cove without any incidents. ",
        );
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            ' As you make your way past a sharp bend in the Kahill River, the dense vegetation suddenly gives way to the unmistakable silhouette of a waiting vessel!  <br>' +
            '<br>' +
            ' A ship, obviously with malicious intent, lurks in the shadows of the riverbank, hidden just beyond the bend, its weapons already aimed at the unsuspecting Zorya. <br>' +
            '<br>' +
            ' A second later, the sharp crack of gunfire erupts! You have to defend yourselves from the pirate threat. <br>' +
            '<br><strong>Yuriy:</strong> <em>Bohdane! Vedy divchynu do mashynnoho viddilennia!</em> ',
        );
        s.firerange = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 12) {
      text(' ');
      s.bropirate = true;
      html(
        " The gunfire has finally ceased, leaving only a lingering haze of smoke hanging over the river. It's dead silent, except for the steady rumble of the Zorya's engine. <br>" +
          '<br>' +
          " You watch how Bohdan emerges from below deck, one hand resting on the railing as he climbs back onto the main deck. Kateryna, who's been squeezed inside the narrow engine room together with her protector, follows close behind him. <br>" +
          '<br>' +
          " You notice how the girl's earlier excitement is gone. She keeps glancing toward the riverbank and the abandoned pirate vessel, her face pale and her hands gripping the railing tightly. Whatever adventure she had imagined when she first stepped aboard the Zorya, it clearly hadn't included the sound of gunfire echoing through the jungle. <br>" +
          '<br><strong>Kateryna:</strong> <em>(Shaking voice) Are... are they really gone?</em><br><br><strong>' +
          "Bohdan:</strong> <em>They're gone. You can come up now. It's a safe.</em><br><br>" +
          ' Kateryna takes a few hesitant steps onto the deck, her frightened eyes immediately searching the river. <br>' +
          '<br><em>' +
          "I thought... I thought they would just try to stop us. I didn't think we'd actually have to fight them.</em>" +
          '<br><br> She swallows, looking down at her hands. <br><br><em>' +
          'It was so loud down there... I could hear everything.</em><br><br>' +
          ' Bohdan gives her a brief look: <br><br><em>' +
          "That's why I sent you below. You did exactly what you were supposed to do.</em><br><br>" +
          " Kateryna nods, but she doesn't seem particularly reassured. Her gaze drifts toward the others, as though checking that everyone made it through the fight unharmed. <br>" +
          '<br><strong>Kateryna:</strong> <em>Is everyone alright? Nobody... nobody was killed, were they?</em>' +
          '<br><br><strong>Bohdan:</strong> <em>' +
          'Not on our side. A few scratches, nothing worth worrying about.</em><br><br>' +
          ' Kateryna releases a breath she seems to have been holding for several minutes. <br><br><em>' +
          'Oh... thank God.</em><br><br>' +
          ' For a moment she simply stands there, staring at the water. The jungle that had seemed so mysterious and exciting only an hour ago now looks considerably less inviting. <br>' +
          '<br><strong>Kateryna:</strong> <em>I think I understand what Stacey meant now.</em><br><br>' +
          ' Kateryna looks toward you, her expression still frightened but searching for reassurance. <br><br>' +
          "<em>You don't think... this means the whole journey will be like this, do you?</em><br><br><strong>" +
          'You:</strong> <em>' +
          "(Smiles) You're so… delightfully innocent, my Lady. Always come prepared for the worst. That'll make things less disappointing.</em>" +
          '<br><br><strong>Yuriy:</strong> <em>' +
          "Alright! We have to move. We leave pirate ship behind. No time to scrap or haul it. I will put the engine to max speed. We should be in Gritter's Cove within the hour.</em>" +
          '<br><br>' +
          ' Kateryna slowly regains some of her former composure, offering a careful smile as she returns to her usual self. She moves over to one of the metal support beams and braces herself against it, keeping one hand firmly around the cold steel as the Zorya continues its journey upriver. She raises her voice to carry over the deafening rumble of the engine: <br>' +
          '<br><strong>Kateryna:</strong> <em>' +
          "(shouting over the engine) I can't wait until we reach land! If there's a tavern waiting for us, drinks are on me!</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 13) {
      text(' ');
      s.music = 1;
      text(' ');
      s.break = true;
      html(
        " The Zorya starts to slow as the wooden piers of Gritter's Cove come into view further up ahead. After hours spent navigating Kahill River, the sight of the settlement brings a welcome sense of relief. The boat stops at a larger pier outside the center, its engine sputtering down, signaling to the crew that they can start to disembark. <br>" +
          '<br>' +
          ' Bohdan is among the first ashore, securing the mooring lines and checking the pier before waving the others down. Supplies are unloaded from the cargo deck while the rest of the expedition gathers their belongings and stretch their legs after the long journey upriver. <br>' +
          '<br>' +
          ' Kateryna is one of the last to leave the Zorya. She steps onto the pier and immediately stops, looking like a young cat as she stretches her body. <br>' +
          '<br>' +
          " The girl's eyes grow wide as she takes in Gritter's Cove. The exotic settlement is obviously unlike anything she's encountered in Ikaanos: small, weather-beaten buildings, improvised walkways, colorful market stalls and unfamiliar faces moving between them.  <br>" +
          '<br>' +
          " Beyond the outpost's fortifcations, the jungle rises like a wall, its enormous trees and tangled vegetation surrounding the settlement on every side. <br>" +
          '<br><strong>Kateryna:</strong> <em>Oh... wow.</em><br><br>' +
          ' She slowly turns, trying to take everything in. <br><br><strong>Kateryna:</strong> <em>' +
          'Look at that place! And that one! I wonder what they sell in there...</em><br><br>' +
          ' Her gaze settles on a strange-looking stall further down the pier, and her expression brightens. <br>' +
          '<br><em>' +
          "Do you think they have things here that you can't buy anywhere else? Maybe some ancient jungle treasures?</em>" +
          '<br><br> She looks toward you with genuine excitement, seemingly having already forgotten the ',
      );
      if (s.bropirate === true) {
        text('pirate attack');
      } else {
        text('arduous river journey');
      }
      html(
        '. <br><br><strong>Kateryna:</strong> <em>' +
          "This place is amazing. It feels like we've sailed into another world!</em><br><br>" +
          " Her gaze suddenly settles on an almost-naked woman who's walking the sand-covered streets, dressed in nothing but a hakusan harness. <br>" +
          "<br><strong>Kateryna:</strong> <em>Who's that woman? Why is she dressed like that?</em><br><br>" +
          ' Stacey lets out an exaggerated laugh.  <br><br><strong>Stacey:</strong> <em>' +
          "I think that's a slave girl, Kateryna. She must've done something really stupid when she was younger, probably about your age. Now she's forced to do things that aren't… always pleasant.</em>" +
          '<br><br><strong>Kateryna:</strong> <em>Oh. I see.</em><br><br><strong>Stacey:</strong> <em>' +
          "You can't seriously be that naïve, Kateryna. Given your background and where you grew up, surely you've seen slaves before – female slaves especially.</em>" +
          '<br><br><strong>Kateryna:</strong> <em>' +
          "Oh, please. Don't mistake me for a simpleton. I know perfectly well what slavery is. It's just that...</em>" +
          '<br><br> She hesitates, glancing toward the woman in the street: <br><br><em>' +
          "...you don't exactly see them walking around like this in the Emerald City. At least, not openly.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          '(Broad smile) Ah. You are so sweet, Kateryna. I enjoy every minute I get to spend with you.</em><br>' +
          "<br><strong>Kateryna:</strong> <em>(Honest smile) Thank you. That's... very nice of you to say.</em>" +
          '<br><br>' +
          ' She glances toward the bustling settlement before pointing toward one of the nearby establishments: <br>' +
          '<br><em>' +
          "So... Yuriy and I were thinking of sitting down at that restaurant over there, the Sultan's Chandelier? We could have something to eat and wait for you there, if you'd like?</em>" +
          "<br><br> Her smile widens slightly, as though she's hoping you'll accept the invitation: <br><br>" +
          "<em>I'd like to spend a little more time with the crew before we start looking for the others.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "You mean the Sultan's Cup? Yes, I think I'll have time for that (smiles). I need to arrange sleeping accommodations first but that shouldn't be any problems. </em>" +
          '<br><br><strong>Kateryna:</strong> <em>Great! Anyway, see you soon, Sir (winks).</em><br><br>',
      );
      s.katsultan = true;
      s.quest_bro = 38;
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 19) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.missiontake = true;
      html(
        " You and Stacey decide to place yourselves at one of the larger tables inside the Sultan's Cup, where Kateryna and Yuriy have already gathered. The spacious tavern is a welcome change from the cramped confines of the Zorya and the teeming, thick jungle outside. The air is filled with the smell of cooked meat and unfamiliar spices, while the constant murmur of conversation blends with the clattering of plates and glasses. <br>" +
          '<br>' +
          " Kateryna, who's dressed herself in a hakusan-inspired loin cloth for the occasion, looks considerably more at ease now that the day's dangers are behind you.  <br>" +
          '<br><strong>Kateryna:</strong> <em>' +
          "(Cheerful smile) Well! I promised you drinks, didn't I? So tonight, I'm paying. Food too!</em><br>" +
          '<br> She looks around the table, seemingly delighted by the idea. <br><br><strong>Kateryna:</strong>' +
          ' <em>' +
          "Whatever everyone wants. Eat as much as you like. We've had a long journey, and I think we've earned it. And we have to save up some energy for tomorrow's big hike.</em>" +
          '<br><br>' +
          ' Stacey raises an eyebrow at the generous offer, while Yuriy simply gives Kateryna a quiet, approving nod. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "(Faint laugh) Ha. Hike. It'll be a little more than that, probably.</em><br><br>" +
          " There's a waitress nearby, ready to take your orders. ",
      );
      if (s.followers >= 2) {
        html(
          '<br><br>' +
            " Except for Stacey, the rest of your Followers are occupying a table on the other side of the hall and won't be able to participate in Kateryna's gathering.  ",
        );
      }
      text(' ');
      delete s.katsultan;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' <strong>You:</strong> <em>Sounds good. I appreciate it, Kateryna.</em><br><br><strong>' +
          'Kateryna:</strong> <em>' +
          "(Looks at waitress) We'll have the river fish! And some of those fried potatoes... oh, and whatever that delicious-looking sauce is (points toward a neighboring table).</em>" +
          '<br><br> She glances over the other tables with growing enthusiasm. <br><br><em>' +
          "And a bowl of that jungle fruit for dessert. I've never seen fruit that color before! Oh, and something sweet to drink, please, for all of us. Cider will do.</em>" +
          "<br><br> The waitress takes Kateryna's orders and nods before hurrying away. <br><br><strong>" +
          'Kateryna:</strong> <em>' +
          "(Small shriek of happiness) OH! This feels almost too good to be true. We're on a grand adventure with trustworthy friends, goal set on things that might be written about in future history books. Greatest day of my life.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "I'll let you buy us food if you allow me to surprise you with a nice bottle of wine I noticed in the rack behind the head matron.  <br>" +
          '<br> A bottle of Sang de la Rivière, please.  </em><br><br><strong>Waitress:</strong> <em>' +
          "Oh. Of course, my Lord. The house's finest. Coming right up. And for the others?</em><br><br>" +
          '<strong>Kateryna:</strong> <em>' +
          "I'll have the river fish, some fried potatoes, and whatever that sauce is those people are eating over there. It smells wonderful. We'll all have that, actually.</em>" +
          '<br><br><em>' +
          "And a glass of sweet jungle cider for me, please. Maybe two. I've earned it after today.</em><br>" +
          '<br> She pauses, then looks toward Yuriy. <br><br><em>' +
          "And bring him something strong. He'll pretend he doesn't want it, but he always does.</em><br><br>" +
          ' Yuriy looks at Kateryna, trying to hide a smile. <br><br><strong>Kateryna:</strong> <em>' +
          'Oh, I almost forgot about Stacey. You seem awfully quiet tonight. What do you want to drink?</em>' +
          "<br><br><strong>Stacey:</strong> <em>I'm not a cider person. I'll have some ale.</em><br><br>" +
          ' The waitress takes your orders and nods before hurrying away. <br><br><strong>Kateryna:</strong>' +
          ' <em>' +
          "(Small shriek of happiness) OH! This feels almost too good to be true. We're on a grand adventure with trustworthy friends, goal set on things that might be written about in future history books. Greatest day of my life.</em>" +
          "<br><br> Kateryna's <strong>Respect (+1)</strong> and <strong>Affection (+2)</strong>" +
          ' toward you have increased! ',
      );
      s.npc.av56.respect += 1;
      s.npc.av56.masterlove += 2;
      s.missiontake = true;
      s.cash -= 500;
      html('<br><br><strong>$500 removed from Inventory!</strong> ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "So, Kateryna... what's the greatest adventure you've had before this one?</em><br><br>" +
          " Kateryna's eyes immediately brighten at the question. <br><br><strong>Kateryna:</strong> <em>" +
          "Oh! That would have to be when Yuriy took me into Ishir Valley. It's a forested area right inside Ikaanos, but it's enormous. Maybe you've been there yourself?</em>" +
          '<br><br>' +
          " She leans forward, clearly delighted to tell the story. You're able to spot a faint smile from Yuriy, even if he tries to hide it behind his jug of ale. <br>" +
          '<br><strong>Kateryna:</strong> <em>' +
          'We walked for almost half a day! I even packed my own food and everything. I found this beautiful little stream, and we climbed over these huge rocks, and then we found an old abandoned watchtower!</em>' +
          '<br><br><strong>You:</strong> <em>(Smile) Oh. A watchtower?</em><br><br><strong>Kateryna:</strong>' +
          ' <em>' +
          "Yes! Well... it was mostly just a pile of stones with one wall still standing, but I'm almost certain it was a watchtower. It had a cellar that we explored too, filled with not-so-nice things. But it was… an experience.</em>" +
          '<br><br> She pauses, apparently remembering something important: <br><br><em>' +
          "And there were these strange noises in the trees at night. Yuriy said they were probably wrool cats, but I'm not convinced. They sounded much too large to be cats.</em>" +
          '<br><br> She gives you an earnest smile: <br><br><em>' +
          'It was wonderful. I felt like a proper explorer, even if a carriage came and picked us up after nightfall.</em>' +
          '<br><br> She takes a sip of her cider and leans toward Yuriy. <br><br><strong>Kateryna:</strong>' +
          ' <em>' +
          'Although Yuriy here was rather annoyed when I wandered off to look at some flowers. He said I was going to get myself killed.</em>' +
          "<br><br> She giggles softly: <br><br><em>I don't think he really meant it.</em><br><br><strong>" +
          'Yuriy:</strong> <em>' +
          "You were a reckless, 13-year-old girl back then. Of course I meant it, my Lady. The flowers wouldn't kill you. Those forests were, and are still home to many raider-kidnappers who wouldn't treat a girl nicely if they got their hands on her. But that trip was your grandmother's way of introducing you to the world. I just followed orders. </em>" +
          "<br><br> Kateryna's <strong>Affection (+1)</strong> toward you has increased! ",
      );
      s.npc.av56.masterlove += 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        " You eventually turn your attention toward Yuriy, who has remained relatively quiet throughout the evening. Unlike Kateryna, he doesn't seem particularly interested in the tavern's exotic surroundings. He sits with the reserved posture of a soldier, occasionally scanning the room before returning his attention to the table. <br>" +
          '<br><strong>You:</strong> <em>' +
          "So… Yuriy… You've been with the Wernadskiys for quite some time, haven't you?</em><br><br>" +
          ' Yuriy gives a short nod. <br><br><strong>Yuriy:</strong> <em>' +
          'More than ten years now. Iryna hired me when I was still a freebooter.</em><br><br>' +
          ' He takes a slow drink before continuing. <br><br><strong>Yuriy:</strong> <em>' +
          "Freebooter sounds better than it was. I was a street urchin before that. No family, no home, no real prospects. I learned early that hungry boy doesn't get many choices. You steal, you fight, you run... or you starve.</em>" +
          '<br><br>' +
          " His expression remains remarkably matter-of-fact, as though recounting someone else's life. <br>" +
          '<br><strong>Yuriy:</strong> <em>Eventually I found work on the river.</em>' +
          " He glances toward Iryna's granddaughter, who is busy relishing her food. <br><br><strong>" +
          'Yuriy:</strong> <em>' +
          'Then Iryna came along. She needed men who knew how to handle themselves, and I needed someone willing to give me a chance to get up from cesspit of Ikaanos.</em>' +
          '<br><br><strong>You:</strong> <em>And it seems you stayed.</em><br><br>' +
          ' Yuriy gives a faint shrug. <br><br><strong>Yuriy:</strong> <em>' +
          'She paid me well. Fed me. Gave me a proper place to sleep.</em><br><br><em>' +
          "But money isn't why I stayed.</em><br><br> His eyes briefly settle on Iryna's granddaughter. <br>" +
          '<br><strong>Yuriy:</strong> <em>' +
          "House Wernadskiy gave me something I'd never had before. A place where I belonged. A name worth carrying. I've served Iryna for more than ten years. I've guarded her people, her ships, her interests... (gestures toward Kateryna) and her family. I'd do it all again.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "Ah. So you're loyal to the house, not just to the woman who hired you. A perfect soldier. I envy Iryna. Give me two hundred men like you, and I'd conquer Ikaanos before anyone knew what hit them. </em>" +
          '<br><br> Yuriy takes a sip from his glass of strong-ale before continuing: <br><br><em>' +
          "Iryna gave me my chance. House Wernadskiy gave me my life. I don't forget debts. Especially not one that large.</em>" +
          '<br><br>' +
          " It seems the drinks have finally managed to loosen the quiet mercenary's tongue. You take the opportunity to steer the conversation toward something a little more personal, hoping that you'll bond further with the man who now has become your brother-in-arms.  <br>" +
          '<br><strong>You:</strong> <em>' +
          "You've known about my brother for some time. But I don't think I've ever actually told you why I'm so determined to find him.</em>" +
          '<br><br> Yuriy sips his ale again, waiting for you to continue. <br><br><strong>You:</strong> <em>' +
          "It's not simply because he's family. We were close when we were younger. Then he disappeared, and years passed without a single word from him. I've tried telling myself that he's probably dead. That after all these years, I should simply accept it and move on. But I can't. Not without knowing what happened to him.</em>" +
          '<br><br>' +
          " Yuriy takes another drink, listening without interrupting. He's drinking his ale like it's water – but the effect is clearly taking to his head. <br>" +
          '<br><strong>You:</strong> <em>' +
          "Maybe I'm chasing a ghost. Maybe all we'll find is an old trail that leads nowhere. But if there's even the slightest chance he's alive, I need to know.</em>" +
          '<br><br> Yuriy finally looks toward you. <br><br><strong>Yuriy:</strong> <em>I understand.</em><br>' +
          "<br><strong>You:</strong> <em>You really do? You've had a brother too?</em><br><br>" +
          ' Yuriy gives a faint shrug. <br><br><strong>Yuriy:</strong> <em>' +
          "No. I had no-one. I've spent most of my life without anyone to come looking for me. I suppose I can understand why you'd cross half the planet for someone you can't let go of.</em>" +
          "<br><br> For once, the hardened mercenary's expression softens: <br><br><em>" +
          "Just don't let the hope make you careless.</em>   ",
      );
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 20) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " The following morning, you, Kateryna, Yuriy and the rest of your Followers gather outside Gritter's Cove, where the settlement's arabesque buildings quickly give way to the dense foliage of the Celior jungles.   <br>" +
          '<br>' +
          ' Kateryna adjusts the straps of her pack before pointing toward the jungle with an excited expression: <br>' +
          '<br><strong>Kateryna:</strong> <em>' +
          "Good morning everyone. Sleep okay? So, our first stop will be the expedition's old base camp. It's about three hours from here, straight into that thick, leafy wall over there.</em>" +
          "<br><br><strong>You:</strong> <em>The base camp of my brother's expedition?</em><br><br><strong>" +
          'Kateryna:</strong> ',
      );
      el('em', {}, () => {
        text('Yes, ');
        show(s.mctitle, '$mctitle');
        text(
          ". That's where we're heading first. They established several camps as they travelled deeper into the jungle, and this should be the easiest one to reach. And maybe it could give us some additional clues.",
        );
      });
      html(
        '<br><br> You glance toward the seemingly endless wall of vegetation ahead. <br><br><strong>' +
          "You:</strong> <em>And how are we supposed to track them once we're out there?</em><br><br>" +
          ' Kateryna looks at you for a moment, trying to hide an overly-confident smile. <br><br><strong>' +
          'Kateryna:</strong> <em>' +
          "We're not exactly tracking them yet. But we will in a minute. I got something… Let me show you. </em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.goodhack = true;
      html(
        ' Kateryna reaches into her pack and carefully takes out a bulky, slate-like device with a cracked metal casing and a glass surface. It looks ancient, almost archaic, yet there is something unmistakably technological about it. <br>' +
          '<br><strong>Kateryna:</strong> <em>' +
          "We don't have to guess. The expedition left a locator beacon at the first base camp.</em><br><br>" +
          ' She taps the device with a finger. <br><br><strong>Kateryna:</strong> <em>' +
          'And this little thing can find it.</em><br><br><strong>Stacey:</strong> <em>' +
          "(Amazed gaze) What exactly is that?</em><br><br> Kateryna's face lights up with pride. <br><br>" +
          '<strong>Kateryna:</strong> <em>' +
          "It's a pre-Severance wayfinder slate. With touchpad capabilities. This one has been in my family for generations. It's capable of tracking beacons all over the planet. Or was, until the satellites went down. It can still pick up nearby beacons, however, and I fired it up last night. Guess what? The beacons left by the old expedition are still transmitting! </em>" +
          '<br><br>' +
          ' She holds it up for everyone to see, clearly enjoying the attention. She presses on what seems to be an invisible button and after a moment, the screen flickers to life, displaying a collection of faint symbols and a slowly pulsing marker. <br>' +
          '<br> A quiet murmur passes through the group. <br><br>' +
          ' Even Yuriy leans closer to examine the display. <br><br><strong>You:</strong> <em>' +
          'Amazing. That archaic device is still fully functional?</em><br><br><strong>Kateryna:</strong> <em>' +
          "Apparently! Isn't it wonderful?</em><br><br> She looks almost absurdly pleased with herself. <br>" +
          '<br><strong>Stacey:</strong> <em>' +
          "I wouldn't get too excited. That thing looks like it belongs in a museum.</em><br><br><strong>" +
          'Kateryna:</strong> <em>' +
          "That's what makes it so impressive! It survived all these years and it still works.</em><br><br>" +
          ' She turns the slate toward the jungle, watching the pulsing marker: <br><br><em>' +
          "There. That's our beacon. We're going this way.</em><br><br><strong>Yuriy:</strong> <em>" +
          "Don't forget to look where you place your feet, my Lady. Alright, everyone. Let's go.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      if (s.adpos2 !== 1) {
        html(
          " The expedition presses deeper into the jungle, leaving the last traces of Gritter's Cove behind. The old south-bound trail is barely recognizable in places, forcing Yuriy to push aside vines and overgrown branches while keeping an eye out for any dangers that might lurk in the thick undergrowth. <br>" +
            '<br>' +
            ' The heat is oppressive beneath the canopy and the moisture clings to your clothes like living dungah moss. <br>' +
            "<br><strong>Kateryna:</strong> <em>It's... much warmer than I expected.</em><br><br>" +
            " She wipes her forehead with the back of her hand. It's obvious she hasn't chosen the best type of clothing for the occasion.  <br>" +
            '<br><strong>Stacey:</strong> <em>' +
            "We're in a tropical jungle, Kateryna. And you're dressed in a gambeson.</em><br><br><strong>" +
            'Kateryna:</strong> <em>Yes, I know. I just thought it would be more... breezy.</em><br><br>' +
            ' You cross a shallow brook, carefully stepping from one wet stone to another. The water is surprisingly clear, though strange shapes occasionally dart between the rocks. <br>' +
            '<br><strong>Kateryna:</strong> <em>Look! Little fish!</em><br><br>' +
            ' Yuriy, whose forehead is also dripping with sweat, throws Kateryna an irritated glare:  <br><br>' +
            '<em>Keep walking.</em><br><br><strong>Kateryna:</strong> <em>I was only looking.</em><br><br>' +
            ' A few hours into the trek, the terrain becomes increasingly difficult. Massive roots twist across the path, forcing everyone to climb over or squeeze beneath them. Vines hang from the canopy like ropes, while unfamiliar birds call somewhere high above. <br>' +
            "<br> Yuriy, who's stubbornly taken the lead, suddenly raises a hand. <br><br><strong>Yuriy:</strong>" +
            ' <em>Stop.</em><br><br>' +
            ' Everyone freezes as the soldier studies the vegetation ahead before pointing toward a barely visible depression in the earth. <br>' +
            "<br><strong>Yuriy:</strong> <em>There's the old trail. We're on course.</em><br><br><strong>" +
            'Kateryna:</strong> <em>' +
            "I knew we'd find it. Even if my slate keeps us from getting completely lost.</em><br><br>" +
            " Despite the exhausting march, Kateryna's enthusiasm refuses to disappear. Every new plant, animal track or strange pile of rocks seem capable of capturing her attention. <br>" +
            '<br>' +
            ' Eventually, you notice something unusual beneath the tangled roots of a massive tree. A small, reinforced metal container has been wedged into a natural hollow, almost completely concealed beneath leaves and soil. <br>' +
            "<br><strong>You:</strong> <em>Hold on. What's that?</em><br><br>" +
            ' Yuriy crouches beside it and brushes away the dirt. <br><br>' +
            " The container is old, but intact, made out of durasteel. There are no obvious markings, except for its sleek, pre-Severance design, and its position suggests that someone deliberately hid it here rather than simply losing it. Judging from the amount of dirt covering it, the container must've been left here over a decade ago. <br>" +
            "<br><strong>Stacey:</strong> <em>Well... that's interesting.</em><br><br>" +
            " Kateryna leans over Yuriy's shoulder. <br><br><strong>Kateryna:</strong> <em>" +
            "Do you think it's treasure? Or something left by… by the expediton?</em><br><br><strong>" +
            'Stacey:</strong> <em>' +
            'Probably not. Too old for that. And definitely not a "treasure" in the way I would define one.</em>' +
            "<br><br><strong>Kateryna:</strong> <em>(Smiles) We haven't looked inside yet.</em><br><br><strong>" +
            "Stacey:</strong> <em>Girl. I've been doing this longer than you have, trust me.</em><br><br>" +
            ' The cache appears to have survived remarkably well despite years of exposure to the jungle. <br>' +
            '<br> You could attempt to open it. ',
        );
      } else {
        html(
          ' As you work the side-clamps loose, the container suddenly releases with a sharp hiss, making you instinctively pull your hand back. A thin cloud of cold vapor spills from the seal before quickly disappearing into the humid jungle air. <br>' +
            '<br><strong>You:</strong> <em>Vacuum sealed.</em><br><br>' +
            ' The realization immediately changes the mood around the cache. Whatever was stored inside had been deliberately preserved against the passage of time. <br>' +
            '<br>' +
            ' You lift the lid and find several rows of small, neatly arranged containers nestled inside the insulated interior. Despite the age of the cache, their labels remain surprisingly well preserved. <br>' +
            '<br><strong>Stacey:</strong> ',
        );
        el('em', {}, () => {
          text('Ah. Tendstims. Could always be useful. ');
          if (s.ownstimb >= 50) {
            text("Even if I know you're already well-supplied.");
          }
        });
        html(
          '<br><br><strong>Tendstims (x9) added to Inventory!<br>' +
            ' Combat tendstim injectors (x2) added to Inventory! </strong> ',
        );
        s.ownstimb += 9;
        text(' ');
        s.ownstima += 2;
        text(' ');
        s.take = 1;
        text(' ');
      }
      text(' ');
      addhours(3);
      text(' ');
      s.daycount += 30;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      addhours(3);
      text(' ');
      s.daycount += 30;
      html(
        " The trail fades completely after another hour and you have to solely rely on Kateryna's wayfinder beacon as the jungle closes around you. But the crew presses on - across flooded ground, past fallen trees and through thick walls of endless vegetation. <br>" +
          '<br>' +
          ' The heat becomes increasingly hard to bear. Sweat soaks through your clothes, and even the slightest exertion leaves everyone breathing harder than usual. <br>' +
          '<br> Eventually, Kateryna stops and pulls at the collar of her jacket. <br><br><strong>' +
          "Kateryna:</strong> <em>I can't… take this anymore.</em><br><br>" +
          ' She removes the garment and stuffs it into her pack, leaving herself in a simple bra and trousers. She immediately seems more comfortable. <br>' +
          '<br><strong>Kateryna:</strong> <em>' +
          'Much better! I was starting to feel like I was being cooked alive.</em><br><br>' +
          ' Yuriy turns toward her, his expression immediately becoming stern. <br><br><strong>Yuriy:</strong>' +
          " <em>(Whispers) It's probably best if you put the jacket back on.</em><br><br>" +
          " Kateryna looks at him in confusion: <br><br><em>Why? It's terribly hot.</em><br><br><strong>" +
          'Yuriy:</strong> <em>' +
          'Because walking through the jungle in your undergarments is improper. And you might get… stung.</em>' +
          '<br><br> Kateryna glances down at herself, then back at Yuriy: <br><br><em>' +
          "It's not really underwear. It's a bra.</em><br><br> Yuriy's expression doesn't change. <br><br>" +
          '<strong>Yuriy:</strong> <em>That does not improve the situation.</em><br><br>' +
          ' Kateryna utters a small laugh before closing the bag, continuing her walk with just her bra. Yuriy resigns, although reluctantly, and moves to the back of the group, while still keeping an eye on the surrounding vegetation. <br>' +
          '<br>' +
          ' The journey continues for another hour, then another. The jungle seems almost endless, with every clearing revealing another wall of tangled greenery beyond it. Strange insects buzz through the undergrowth, while unfamiliar calls echo from somewhere high in the canopy. <br>' +
          "<br> By the fifth hour, even Kateryna's enthusiasm has begun to falter. <br><br><strong>" +
          'Kateryna:</strong> <em>' +
          "We're close… But I feel almost… as if I'm… going to faint. (Long pause) Press on, adventurers. We got less than a mile left. Baltak valley is further up ahead. That's where the beacon is transmitting from.</em>" +
          ' ',
      );
      if (s.stampoints >= 10) {
        s.stampoints -= 6;
      }
      text(' ');
      if (t.lorenhere === true) {
        html(
          '<br><br> At one occasion, Loren places herself beside you and speaks out in a low voice: <br><br>' +
            "<em>I think we're being followed. Maybe just curious trappers or locals… Hopefully not raiders.</em>" +
            '<br><br><strong>You:</strong> <em>' +
            'Alright. Keep an eye out. Let me know if they start getting too intrusive.</em><br><br><strong>' +
            "Loren:</strong> <em>Of course. I'll be right behind you.</em> ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      if (s.action === 0) {
        text(' ');
        if (s.quest_bro === 39) {
          text(' ');
          addhours(1);
          text(' ');
          s.daycount += 10;
          text(' ');
          s.break = true;
          text(' ');
          s.music = 5;
          html(
            ' The jungle gradually begins to thin as you head into Baltak Valley. The oppressive canopy gives way to a broad stretch of haal-tree woodland, where you spot ancient, mysterious stone structures that lie half-swallowed by roots, dungah moss and centuries of vegetation. <br>' +
              '<br>' +
              ' As the last rays of sunlight filter through the trees, you spot something that immediately stands out from the surrounding ruins. A camp. <br>' +
              '<br>',
          );
          if (t.genmerc !== undefined) {
            text(' ');
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            html(' <em>Commander. Look.</em><br><br>');
          }
          html(
            ' Two canvas tents have been erected among the crumbling remains of an old stone structure that looks almost like a pillar monastery corridor. One of the tents is large enough to accommodate several people, while the other is considerably smaller. Both appear weathered but intact. <br>' +
              '<br> There are no people around, however, and no signs that the camp has been recently used. <br>' +
              "<br><strong>Kateryna:</strong> <em>The… Beacon. It's coming from within that large tent.</em><br>" +
              '<br> The girl stops beside you, staring at the camp with wide eyes. <br><br>' +
              ' Yuriy slowly surveys the surrounding jungle, one hand resting on his assault rifle. <br><br>' +
              "<strong>Yuriy:</strong> <em>Nobody's here now.</em><br><br>" +
              " You take a few careful steps forward. The ruins themselves are difficult to identify. The stonework is unlike anything you've seen around Gritter's Cove, with several partially buried structures and strange geometric shapes protruding from the earth. <br>" +
              '<br><strong>You:</strong> <em>Stacey. What do you make of these ruins?</em><br><br>' +
              ' Stacey moves closer to one of the weathered walls, brushing away a layer of moss with her fingers. <br>' +
              "<br><strong>Stacey:</strong> <em>I don't know. The construction is old. Very old.</em><br><br>" +
              ' She studies the exposed stonework. <br><br><strong>Stacey:</strong> <em>' +
              'Could be First-Waver. It looks… human, in many ways.</em><br><br>' +
              ' Kateryna looks around excitedly. <br><br><strong>Kateryna:</strong> <em>' +
              'First-Waver ruins? Here?</em><br><br> She takes a few steps toward the nearest structure. <br><br>' +
              '<strong>Kateryna:</strong> <em>' +
              'I thought most First-Waver structures were in the upper Berylls and now down in Celior.</em><br><br>' +
              ' The girl continues toward a broken pillar further down the corridor. <br><br><strong>' +
              'Stacey:</strong> <em>Kateryna.</em><br><br> The young woman immediately stops. <br><br><strong>' +
              "Kateryna:</strong> <em>What?</em><br><br><strong>Stacey:</strong> <em>Don't wander off.</em><br><br>" +
              "<strong>Kateryna:</strong> <em>I wasn't going to. (Sighs) I was just looking.</em><br><br>",
          );
        } else {
          html(
            " You exit the main expedition tent and look out across the haal-wood forest. It's eerily quiet, but also considerably less humid and warm compared to the jungles below Baltak Valley. <br>" +
              '<br><strong>Stacey:</strong> ',
          );
          el('em', {}, () => {
            text('How are you, ');
            show(s.pcFirstName, '$pcFirstName');
            text(
              "? That was a rather troublesome read. I've told you to prepare for the worst but it's… always hard when reality catches up. ",
            );
            if (s.npc.av45.masterlove >= 60) {
              text('I will always be at your side.');
            }
          });
          html(
            '<br><br><strong>You:</strong> <em>' +
              "Thank you for caring, Stacey. I'm fine. We'll get through this. We will get answers.</em><br><br>" +
              ' Kateryna steps closer, standing unusually near you. <br><br><strong>Kateryna:</strong> ',
          );
          el('em', {}, () => {
            text('You have a friend in me as well, ');
            show(s.pcFirstName, '$pcFirstName');
            text(". (Warm smile) A true friend. Brr… It's getting chilly. I'll put my gambeson back on.");
          });
          html(
            '<br><br><strong>Yuriy:</strong> <em>' +
              'Good idea, my Lady. We should also survey the area before setting up camp. </em> ',
          );
        }
        text(' ');
      } else if (s.action === 1) {
        text(' ');
        s.missiontake = true;
        html(
          ' You approach the two tents. The larger one appears to have been designed to serve as a proper expedition shelter, with enough room for several people and a collection of supplies. The smaller tent looks more personal, perhaps intended for a single occupant. <br>' +
            '<br>' +
            ' A wave of emotions suddenly washes over you; fear, hope and a terrible sense of recognition all at once. Your attention fixes on the smaller tent, and the longer you stare at it, the more familiar it becomes. <br>' +
            "<br> You've seen this tent before. Then you notice it. <br><br>" +
            ' Faded almost beyond recognition, partly obscured by dirt and jungle grime, is a crest sewn into the canvas. <br>' +
            "<br> Your family's crest. <br><br>" +
            " Stacey, who's standing next to you, notices it as well. She puts her hand over your shoulder: <br>" +
            '<br>',
        );
        el('em', {}, () => {
          text("We've found it, ");
          show(s.pcFirstName, '$pcFirstName');
          text(
            ". We've found the camp. We're almost there. Just a few more steps, then your brother's fate won't be a mystery anymore.",
          );
        });
        html(
          '<br><br> A faint smile crosses your face, but the unease remains. <br><br><strong>You:</strong> <em>' +
            "Let's hurry and see what's inside the big tent.</em><br><br>" +
            ' The two of you make your way toward the larger tent, with Kateryna practically stepping on your heels in her eagerness to see what the expedition has left behind. <br>' +
            "<br> Inside, the camp feels far less 'abandoned' than it did from the outside. <br><br>" +
            ' Several wooden crates and makeshift shelves line the walls, while a rough table occupies the center of the tent. Maps have been spread across it, some carefully folded while others remain open, covered in handwritten notes and markings. <br>' +
            '<br><strong>Stacey:</strong> <em>Ahh… These are expedition maps. Look at this.</em><br><br>' +
            ' She leans over the table, carefully studying one of them. <br><br>' +
            ' Nearby, a collection of battered books, rolls and journals has been stacked beside a collection of old navigational instruments. Some appear to concern the ruins scattered throughout Baltak Valley, while others seem to be personal field notes belonging to individual members of the expedition. <br>' +
            '<br>' +
            ' Kateryna immediately picks up one of the books, turning it over in her hands with open fascination. <br>' +
            '<br><strong>Kateryna:</strong> <em>These are real expedition journals?</em><br><br><strong>' +
            'Stacey:</strong> <em>Looks like it. Put it back where you found it.</em><br><br>' +
            ' Kateryna reluctantly returns the book to the pile. <br><br>' +
            " You notice something else at the table underneath a stack of papers – the expedition's beacon – a whiteish round piece of technology with a faint indicator light still glowing. <br>" +
            "<br><strong>You:</strong> <em>That must be it. The beacon we've been following.</em><br><br>" +
            ' Kateryna approaches the device carefully, her eyes widening. <br><br><strong>Kateryna:</strong>' +
            ' <em>' +
            "Yes. That's the first beacon. There should be at least one more. I'm gonna try and see if I can find it. We need to get to higher grounds first.</em>" +
            '<br><br>' +
            ' The interior of the tent is becoming increasingly difficult to see as the sun continues ti sink beyond the trees. Stacey eventually discovers two old oil lamps hanging from hooks near the entrance. <br>' +
            '<br> After a little effort, both lamps sputter to life. <br><br><strong>Stacey:</strong> <em>' +
            'Archaic. (Smiles) But cozy. I like it.</em><br><br>' +
            ' The warm, flickering light begins to illuminate the interior, throwing long shadows across the canvas walls. For a moment, the three of you stand quietly among the abandoned belongings, surrounded by the maps, books, equipment and notes left behind by people who vanished somewhere beyond this camp. <br>' +
            '<br> Whatever happened to the expedition, they had clearly expected to return. ',
        );
      } else if (s.action === 2) {
        text(' ');
        addmins(30);
        text(' ');
        s.daycount += 5;
        html(
          ' You and Stacey spend roughly thirty minutes going through the journals, maps and other belongings, trying to piece together what might have happened to the expedition. <br>' +
            '<br>' +
            " Most of the books are filled with observations about Celior's flora and fauna, but one journal catches your attention. Its pages are covered in handwriting you recognize immediately as your brother's. <br>" +
            '<div class="padd5left padd5right written"> <strong>Day 1</strong><br>' +
            ' We have reached Camp Zero in Baltak Valley and established ourselves inside an abandoned ruin. It should provide adequate shelter from the strong winds and the overly curious beasts. <br>' +
            '<br>' +
            ' Mr. Donovan is currently suffering from a mild fever and exhaustion. We will remain here for two days before proceeding into the ruin complex. <br>' +
            '<br> <strong>Day 2</strong><br>' +
            " Together with Mr. Feltor and two guards, I surveyed the surrounding area for any signs of Roman Wernadskiy's expedition. <br>" +
            '<br>' +
            " It's a long shot. Two hundred years have passed, and I estimate only a 33% chance that Roman took this route in the first place. The other possibilities include the alien ruins of Gandaria, the Haalu Plateau, or the Great City of the Beryll Kingdom, which is where we are heading now. <br>" +
            '<br>' +
            " I consider the latter the most probable destination, even if I'm beginning to doubt my own judgment. But somewhere, deep down, I know the powers of Raana will guide me toward the place where I am meant to be. <br>" +
            '<br> <strong>Day 3</strong><br>' +
            ' Heavy rain prevented us from heading out today. Mr. Donovan is feeling better. <br><br> <strong>' +
            'Day 4</strong><br> The crew trekked for eight hours today. We took an unintentional detour. <br><br>' +
            ' Note to self: take the western path across Baltak Gorge. <br><br>' +
            ' We have now made camp just outside the Great City. It is pitch black, yet I can still make out an enormous complex of ruins and buildings ahead of us. <br>' +
            '<br> It is incredible. <br><br> I await tomorrow with great anticipation. <br><br> <strong>' +
            "Day 5</strong><br> Magnificent. Marvelous. That's all I can really say. <br><br>" +
            " The temples, the intricate artwork... It's almost too much to take in. I will try to document what I've seen tomorrow. <br>" +
            "<br> We need to return early to collect more supplies. Still no signs of Roman's expedition. <br>" +
            "<br> I'm beginning to believe he never came here in the first place. <br><br>" +
            " But that's all right. Even if my colleagues are terribly disappointed, we are meant to be here. <br>" +
            '<br> Everything is always going exactly as planned. <br><br> <strong>Day 6</strong><br>' +
            " Officially, we've reached a dead end. Following a vote among the scientists, the expedition has been terminated. <br>" +
            '<br>' +
            ' It is very likely that Roman Wernadskiy either perished somewhere in the Haalu Plateau or ventured onward to another continent. <br>' +
            '<br>' +
            ' I still maintain that we should return to the Great Beryll City. We have explored only a fraction of it, and its secrets could benefit everyone. <br>' +
            '<br> I will raise the matter again tomorrow. <br><br> <strong>Day 7</strong><br> Under attack. <br>' +
            '<br> Armed men. Abominations. <br><br>' +
            ' The first wave was repelled, but a large force has blocked the passage leading out of Baltak Valley. <br>' +
            '<br>' +
            " We are heading back toward the Great Beryll City, where we will take up defensive positions and attempt to contact the Wernadska crew in Gritter's through our long-range radio. <br>" +
            "<br> I don't know who these people are but they don't want us to leave for some reason. </div>",
        );
        s.quest_bro = 40;
        html('<br><br>');
        include('Journal');
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      html(
        ' You leave the abandoned camp behind and venture deeper into the surrounding ruins. After less than a minute, the dense vegetation gives way to another ancient ruin complex, this one built into the side of a broad hill. <br>' +
          '<br>' +
          ' A big staircase dominates the site, its wide stone steps ascending toward a partially collapsed structure above. Dungah moss and roots have claimed much of the ancient masonry, but the scale of the construction is still impressive. <br>' +
          '<br>' +
          ' As you approach, you spot the aftermath of a violent confrontation; bodies lying scattered across the lower courtyard and up the staircase. Several belong to what appears to be twisted, inhuman creatures, their decayed forms sprawled across the ancient stone. <br>' +
          '<br>' +
          ' You also see the remains of two male soldiers thrown into a shallow, uncovered ditch by someone who at least tried to give them a quick burial. Their bodies have long since decomposed, leaving little more than weathered clothing, equipment and skeletal remains. <br>' +
          '<br>' +
          ' The silence of the ruins makes the discovery even more unsettling. There are no birds, no movement, and no indication of what happened to the rest of the expedition. <br>' +
          "<br><strong>Stacey:</strong> <em>This is not good. Must've been what the journal spoke of.</em><br>" +
          '<br><strong>Kateryna:</strong> <em>What are… these things? They look so… naked?</em><br><br><strong>' +
          'Stacey:</strong> <em>' +
          'Nothing your innocent little head should care about, Kateryna. At least not now.</em><br><br>' +
          '<strong>Yuriy:</strong> <em>' +
          "We should head back immediately. Hopefully we can find a better location. I don't know if this camp is safe.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      s.monstergrowl2 = true;
      html(
        ' You decide to head back - whatever happened here, there is little reason to linger among the remains of the battle. <br>' +
          '<br>' +
          ' You have barely begun retracing your steps when suddenly, a deep, monstrous sound rolls through the forest. <br>' +
          '<br>' +
          ' Kateryna freezes and instinctively presses herself against you, her body trembling as she seeks the reassurance and protection of your presence. <br>' +
          '<br><strong>Kateryna:</strong> <em>...What was that?</em><br><br>' +
          ' Yuriy immediately reaches for his weapon, his eyes scanning the trees. <br><br><strong>' +
          'Yuriy:</strong> <em>Everyone stay together.</em> ',
      );
      if (t.genmerc !== undefined) {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>I'm right behind you, Commander.</em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        ' A sudden movement tears through the undergrowth. <br><br>' +
          ' Before anyone can react, a towering humanoid figure bursts from the foliage and staggers out among the ancient ruins. Its distorted silhouette is barely visible through the tangled vegetation, but its size and unnatural movements immediately mark it as something far from any ordinary human. <br>' +
          '<br>' +
          " Then more shapes emerge behind it - several of the same decayed abominations that littered the ruins stagger from the forest, spreading out on either side of the creature and cutting off the group's retreat. <br>" +
          '<br> The humanoid monster lets out a deep, guttural roar. <br><br>' +
          ' You have no choice but to fight your way out of the ruins! The creatures are between you and the path back to camp, and there is nowhere to run. ',
      );
      s.monsters = true;
      text(' ');
      s.voidfiend = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 8) {
      html(
        ' The ruins fall silent again.  <br><br>' +
          ' For several moments, nobody speaks, instead having their eyes fixed on the enormous humanoid that lies motionless among the bodies.  <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          '(Shivering voice) What the hell was that? Looks like something that climbed out of a nightmare.</em>' +
          '<br><br>' +
          " Despite the senseless horror that the group just experienced, you let out a sigh of relief when you spot Kateryna climbing out of a small crevasse, where she's stayed hidden, and protected by Yuriy, during the fight. <br>" +
          '<br>' +
          ' Yuriy lowers his weapon and looks over the group. His attention lingers on Kateryna before moving toward you. <br>' +
          "<br><strong>Yuriy:</strong> <em>That's enough. We're turning back.</em><br><br><strong>You:</strong>" +
          ' <em>What?</em><br><br><strong>Yuriy:</strong> <em>' +
          "We've found no trace of Mr. Wernadskiy. Nothing. This place has been abandoned for years, and whatever happened to the expedition happened long before we arrived.</em>" +
          '<br><br> He gestures toward the dead creatures: <br><br><em>' +
          "Now we've seen what lives out here. We have no reason to keep gambling our lives for a zlyi trail. It leads only to death.</em>" +
          '<br><br>' +
          ' Kateryna studies the dead creature in silence. As she takes in its twisted, abysmal form, you notice something change in her expression – as if the innocence in her eyes fade away. <br>' +
          "<br><strong>You:</strong> <em>I disagree, Yuriy. We're far from finished here.</em><br><br>" +
          " Yuriy's eyes narrow as you continue. <br><br><strong>You:</strong> <em>" +
          "We found the camp. We found the journal. We found evidence that the expedition reached the Great Beryll City. And now we've found something that attacked them.</em>" +
          '<br><br> You look toward the ruined staircase. <br><br><strong>You:</strong> <em>' +
          "If Roman wasn't here, then we need to find out where he went. I'm not turning back now. Not when I'm so close to finding my lost brother. </em>" +
          '<br><br> Yuriy remains silent for several seconds. <br><br><strong>Yuriy:</strong> <em>' +
          "You're willing to risk everyone for a man who may have been dead for God only knows how long?</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "He's my fucking brother. I won't leave without knowing what happened to him. You're going to give up the moment you face real danger? I thought you were a man, Yuriy. </em>" +
          '<br><br> Before Yuriy can respond, Kateryna steps forward. <br><br><strong>Kateryna:</strong> ',
      );
      el('em', {}, () => {
        text('I agree with him. I agree with ');
        show(s.mctitle, '$mctitle');
        text('.');
      });
      html(
        '<br><br> Yuriy turns toward the girl with a disappointed expression. <br><br><strong>' +
          'Kateryna:</strong> <em>' +
          "We've come this far. And... I think we should keep looking. Maybe there's something in the Great City that tells us where Roman went.</em>" +
          '<br><br><strong>Yuriy:</strong> <em>' +
          "Kateryna, you saw what just attacked us. Roman wasn't even here to begin with.</em><br><br><strong>" +
          'Kateryna:</strong> <em>' +
          "I did see what attacked us. Something that can't be explained by mere words…</em><br><br>" +
          ' She swallows, but forces herself to continue, even if you pervieve a faint shiver in her face. <br>' +
          "<br><strong>Kateryna:</strong> <em>I'm frightened too. But that doesn't mean we should give up.</em>" +
          '<br><br> Yuriy stares at her for a long moment. Then his shoulders drop slightly. <br><br><strong>' +
          'Yuriy:</strong> <em>Fine.</em><br><br> His voice is reluctant. <br><br><strong>Yuriy:</strong> <em>' +
          "We'll continue.</em><br><br> Kateryna gives a small, relieved smile. <br><br><strong>" +
          'Kateryna:</strong> <em>Thank you, Yuriy. Ty naikrashchyi!</em><br><br>' +
          ' Yuriy gives her no response. Instead, he turns away and begins checking his weapon. ',
      );
      if (s.masterint >= 75) {
        html(
          '<br><br><div class="green">Successful INTELLIGENCE checker (75+)!</div><br>' +
            " There's something about his expression that bothers you, however. There is no conviction or renewed determination to uncover the fate of Roman Wernadskiy. Only an almost… mechanical calculation.",
        );
      }
      html(
        '<br><br><strong>Stacey:</strong> <em>' +
          "I think the tents are relatively safe now. If we post guards. We need to rest and recover. We'll continue at first light tomorrow. Sounds good?</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "Yeah. We can't barge out into the unknown now searching for a new place to rest. It's getting late. Let's take up positions at the main camp. Let's move!</em>" +
          '<br><br>',
      );
      if (t.genmerc !== undefined && t.genmerc !== 'Stacey') {
        text(' ');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(" <em>I'll cover our flanks, Commander.</em> ");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 9) {
      text(' ');
      s.break = true;
      text(' ');
      s.music = 13;
      html(
        ' The morning arrives beneath a pale, hazy sky; the first light filtering through the canopy and slowly illuminating the ancient ruins around the camp. After a quick breakfast and a final check of the equipment, the group prepares to move on. <br>' +
          '<br>' +
          " It's unusually chilly today, another sign that you've left the moist and heat-oppressive jungle cauldron that surrounds Gritter's Cove, now when you're on higher grounds. <br>" +
          '<br>' +
          ' After finishing her breakfast, a Slavic oatmeal filled with spices, Kateryna activates the old wayfinder slate and studies the flickering display after climbing up on a nearby pile of rocks belonging to a crumbled building. After a moment, a faint signal appears. <br>' +
          "<br><strong>Kateryna:</strong> <em>I've got something!</em><br><br>" +
          ' She looks up with a bright smile, pointing west. <br><br><strong>Kateryna:</strong> <em>' +
          "Beacon Two. It's still transmitting. And it's not terribly far from here.</em><br><br><strong>" +
          "You:</strong> <em>Excellent. Let's not waste another minute.</em><br><br>" +
          " Yuriy still seems distant and has been even more quiet than his usual self this morning. He picks up his backpack and follows behind as the group sets off, toward the direction indicated by Kateryna's ancient device. <br>" +
          '<br>' +
          ' The next three hours are spent pushing deeper into the jungle. The terrain becomes increasingly wild, with thick vines and enormous roots forcing you to frequently slow your pace. You and your followers have repeatedly to cut through dense vegetation to make a passage forward. <br>' +
          '<br>' +
          ' The trail occasionally disappears altogether, leaving Kateryna to stop and consult the wayfinder slate before pointing everyone in the right direction. <br>' +
          '<br><strong>Kateryna:</strong> <em>This way. The signal is stronger here.</em><br><br><strong>' +
          'Stacey:</strong> <em>(Panting) You said that ten minutes ago.</em><br><br><strong>Kateryna:</strong>' +
          " <em>And now it's even stronger. So I was right.</em><br><br>" +
          ' You continue forward and cross several shallow streams that come crashing down the sloping mountain sides. Strange birds scatter from the canopy as you invade their wild lands, while distant animal calls occasionally echo through the haal trees. <br>' +
          '<br>' +
          " By early midday, everyone is beginning to feel the strain of the journey. Sweat runs down your back, clothing is stained with mud, and even Kateryna's usual enthusiasm has become noticeably quieter. <br>" +
          '<br> Still, the wayfinder continues to point forward. <br><br>' +
          " Suddenly, you see something through the trees – another set of ancient stone structures scattered among the dense vegetation of the Haal-wood forest you've been traversing for the past couple of hours. Half-swallowed by roots and moss, the ruins appear to stretch far beyond what you can see from the trail. <br>" +
          '<br>' +
          " The expedition pushes through another wall of foliage, and the forest abruptly gives way to a vast open area that you're able to overlook from a hill. <br>" +
          '<br>' +
          ' Before you lie an astonishing complex of ancient ruins. Massive stone structures rise from the overgrown landscape, their weathered towers and monumental walls hinting at a long-forgotten civilization, or a lost city built by architects unknown to the history books in Whitehaven Academy. Broken columns, stairways and intricate carvings are scattered across the site, slowly being reclaimed by the jungle. <br>' +
          '<br>' +
          ' For a moment, the entire group simply stands there, taking in the sight. Whatever this place once was, it must have been magnificent. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          'This must be it. The Great City mentioned by your brother. The goal of the expedition.</em><br><br>' +
          '<strong>Kateryna:</strong> <em>' +
          "(Shivering, excited voice) Indeed. Wow. It's… much larger than I thought it would be. The beacon is maybe one hundred yards down this slope and past that small river over there. Let's locate it.</em>" +
          ' ',
      );
      addhours(3);
      text(' ');
      s.daycount += 30;
      text(' ');
      if (s.stampoints >= 12) {
        s.stampoints -= 6;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 21) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      html(
        " You leave the hill overlooking the great city and descend toward its ruined center, following the faint signal on Kateryna's wayfinder. The small remains of civilization that you pass are almost completely swallowed by vegetation, with only fragments of old stone visible beneath the roots and undergrowth.  <br>" +
          '<br>' +
          ' You eventually stumble upon a narrow river cutting directly across the ancient site. There is no obvious bridge or dry crossing, leaving the group little choice but to wade through the shallow water. <br>' +
          '<br>' +
          ' Its current reaches above your boots, soaking them within seconds as you make your way across the water. <br>' +
          '<br><strong>Kateryna:</strong> <em>' +
          "Oh, wonderful. (Laughter) I was beginning to wonder when we'd finally get properly wet. Alright. The signal is getting stronger. We are more or less right upon it. This way.</em>" +
          '<br><br>' +
          ' She checks the wayfinder again, then looks ahead with renewed excitement, continuing forward. <br>' +
          '<br>' +
          ' You pass a remnant of a once-mighty city wall, still reaching at least 20 feet above your heads, before the forest opens into a small clearing just a dozen yards from a second river. <br>' +
          '<br> There, you spot a camp - or what remains of one. <br><br>' +
          ' A single weathered tent and a crude fire pit lie cold and overgrown in front of you. Several empty crates and pieces of old equipment have also been scattered around the site, all showing obvious signs of having been abandoned for some time. <br>' +
          '<br> Kateryna slows down. <br><br> Yuriy crouches beside the fire pit, examining the remains. <br>' +
          '<br><strong>Yuriy:</strong> <em>No recent fire.</em><br><br><strong>You:</strong> <em>How old?</em>' +
          '<br><br> He brushes some dirt from the stones. <br><br><strong>Yuriy:</strong> <em>' +
          "Hard to tell. But nobody's been here recently. Judging from leaves. I'd say several months.</em><br>" +
          '<br> Stacey moves toward the collapsed tent, carefully lifting one of the flaps. <br><br><strong>' +
          "Stacey:</strong> <em>There's equipment inside. Some of it looks like expedition gear.</em><br><br>" +
          ' Kateryna immediately steps closer. <br><br><strong>Kateryna:</strong> <em>' +
          'You see a beacon somewhere?</em><br><br><strong>Stacey:</strong> <em>Yes. I see it. Hold on.</em>' +
          '<br><br>' +
          ' Stacey returns, holding a familiar-looking ancient device that still emanates a faint, pulsating glow. ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      if (s.adpos2 !== 1) {
        text(' ');
        addmins(12);
        text(' ');
        s.daycount += 2;
        html(
          ' Kateryna looks down at the ancient device in her hands, and then toward the surrounding ruins. <br>' +
            '<br> Her expression brightens, infused with determination. <br><br><strong>Kateryna:</strong> <em>' +
            "We have to keep searching. If they left anything behind, it might tell us where they went next. I'll try and find the third beacon, if they activated it. I need to climb higher in order to receive a stronger signal.</em>" +
            '<br><br> Yuriy studies the surrounding forest for an unusually long time, listening, observing. <br>' +
            '<br><strong>Yuriy:</strong> <em>' +
            "We should stay here and rest for a while before heading out again. I will prepare the last pieces of salted meat I brought from Gritter's Cove. We need food. And we need to rest.</em>" +
            "<br><br><strong>Stacey:</strong> <em>Sounds good. I'll take a look around in the meantime.</em><br>" +
            '<br>' +
            ' Among the remains of the camp, you discover several supplies and pieces of equipment that might be worth salvaging. ',
        );
      } else {
        text(' ');
        addmins(12);
        text(' ');
        s.daycount += 2;
        html(
          " <strong> Tendstims (x4) added to Inventory!<br> Doctor's kits (x2) added to Inventory!<br>" +
            ' Energy cells (x12) added to Inventory!<br> Food rations (x15) added to Inventory!<br> </strong> ',
        );
        s.ownstimb += 4;
        text(' ');
        s.owndoctor += 2;
        text(' ');
        s.aenergy += 12;
        text(' ');
        s.foodstuff += 15;
        text(' ');
        s.take = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " You spend some time securing the small camp, clearing away the overgrowth and debris before gathering enough dry wood for a fire. Soon, a modest flame throws its yellowish light across the camp site, while Yuriy's salted meat is placed above it. <br>" +
          '<br>' +
          ' An additional, smaller tent is also raised nearby, giving the group a little more shelter during their stay. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          'Mmmh… This will do nicely. We can use this as an outpost while we explore the ruins.</em><br><br>' +
          ' She looks toward the nearby river, where the water continues to flow quietly through the ancient city. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "I'm going to wash up. After several days in this jungle, I desperately need a bath.</em><br><br>" +
          ' She turns toward Kateryna. <br><br><strong>Stacey:</strong> <em>Want to come with me?</em><br><br>' +
          ' Kateryna looks toward the river, then down at herself. <br><br><strong>Kateryna:</strong> <em>' +
          'A proper bath? In the river?</em><br><br><strong>Stacey:</strong> <em>' +
          "That's generally what washing in a river involves.</em><br><br> Kateryna's face brightens: <br><br>" +
          '<em>' +
          "Oh! Yes, absolutely. I haven't had a proper wash since we left Ikaanos. And I brought soap and everything. Better use it, right?</em>" +
          '<br><br>' +
          " Suddenly, Yuriy's radio receiver erupts into a loud burst of static noise, followed by a series of clicks.  <br>" +
          "<br><strong>You:</strong> <em>What's that?</em><br><br>" +
          ' Yuriy quickly reaches for the receiver and adjusts the frequency. <br><br><strong>Yuriy:</strong>' +
          ' <em>' +
          "I don't know. Probably Bohdan trying to reach us on the channel. Or radio signals from space. This hill we're on; it's messing with my equipment.</em>" +
          '<br><br> He listens for a moment, but only static answers him. <br><br><strong>Yuriy:</strong> <em>' +
          'Give it a moment. Maybe he will try to reach us again.</em> ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      s.music = 13;
      text(' ');
      s.break = true;
      html(
        ' Stacey and Kateryna gather their things before leaving the camp, following a narrow path through the forest toward the nearby river. Their voices gradually fade beneath the dense canopy as they disappear from sight. <br>' +
          '<br>' +
          ' You can either remain at the camp and tend to the fire, or follow the two women down to the river. ',
      );
      if (t.genmerc !== undefined && t.genmerc !== 'Stacey') {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(
          " <em>They seem to be getting along better together after a few days in this place. That's good.</em>" + ' ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' You watch from a distance how the two girls slowly remove their clothes before stepping into the shallow river.  <br>' +
          '<br>' +
          " Kateryna hesitates a bit before removing her underwear, obviously a bit uncomfortable getting naked in front of another woman she's just recently met. <br>" +
          '<br>' +
          " The water is surprisingly cold, judging from Kateryna's startled gasp as the water reaches her thighs. <br>" +
          "<br><strong>Kateryna:</strong> <em>Oww! That's chilly!</em><br><br>" +
          ' She hesitates before wading a little deeper, while Stacey seems considerably less bothered. <br>' +
          "<br><strong>Stacey:</strong> <em>It's a positive thing. The cold will wake us up.</em><br><br>" +
          "<strong>Kateryna:</strong> <em>I think I'm awake enough already.</em><br><br>",
      );
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      html(
        " The girls continue to bathe for almost 30 minutes. Kateryna places herself on one of the river rocks and uses a hard soap to wash away the grime that's covered her body for the past couple of days. <br>" +
          '<br>' +
          " While you can't make out everything they're saying from your hideout, you catch a burst of laughter or a playful remark on several occasions; Stacey and Kateryna seem to have put their differences aside, exchanging jokes and enjoying each other's company, at least for now.",
      );
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      addmins(6);
      text(' ');
      s.daycount += 1;
      text(' ');
      if (s.adpos3 === 0) {
        html(
          ' You emerge from your hideout, set on joining the two girls in the river. <br><br>' +
            " While Stacey greets you with a relaxed smile, Kateryna's eyes widen in surprise, and she quickly slips down into the water, only to realize almost immediately that it's too shallow to cover her upper body. With a resigned sigh, she gives up and stands up straight, doing her best to act as though nothing is unusual. <br>" +
            '<br><strong>Kateryna:</strong> ',
        );
        el('em', {}, () => {
          text('(Shivering voice) Hello, ');
          show(s.pcFirstName, '$pcFirstName');
          text(". I… I didn't know you wanted to... bathe with us. Welcome. Water's really… cold! ");
        });
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          if (s.npc.av45.likesadist >= 60) {
            text('(Smiles) Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(" here is a real connoisseur when it comes to sharing water with other women. You'll get used to it.");
          } else {
            text('Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(" here is full of surprises. I promise, you'll get used to it.");
          }
        });
        html(
          '<br><br><strong>Kateryna:</strong> <em>' +
            "Oh. I see. (Awkward smile) It's really cold here, isn't it? Stacey says it'll wake you up, though.</em>" +
            ' ',
        );
      } else if (s.adpos3 === 1) {
        html(
          ' <strong>You:</strong> <em>' +
            "(Smiles) There's nothing better than a cold mountain stream after climbing through a jungle like this.</em>" +
            '<br><br>' +
            " The three of you indulge in a casual conversation that drifts between the day's trek, the ruins, the monster and general jungle camp life. Kateryna shares a few amusing observations, while Stacey occasionally responds with a dry remark of her own. <br>" +
            '<br>' +
            " The two women seem perfectly comfortable in each other's company, however, and you take your time enjoying the relaxed atmosphere. <br>" +
            "<br> Kateryna's <strong>Affection (+1)</strong> toward you has increased! ",
        );
        s.npc.av56.masterlove += 1;
        text(' ');
      } else if (s.adpos3 === 2) {
        text(' ');
        include('DiceRolls');
        text(' ');
        s.chance = s.mastercharm;
        text(' ');
        s.chance += s.npc.av56.masterlove;
        text(' ');
        s.chance /= 2;
        text(' ');
        s.chance = Math.round(s.chance);
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance -= 30;
        text(' ');
        t.charm = true;
        text(' ');
        if (s.masterage <= 24) {
          s.chance += 10;
        }
        text(' ');
        if (s.masterbeauty <= 29) {
          s.chance -= 15;
        }
        text(' ');
        if (s.masterbeauty <= 19) {
          s.chance -= 15;
        }
        text(' ');
        if (s.masterbeauty >= 70) {
          s.chance += 15;
        }
        text(' ');
        if (s.masterbeauty >= 90) {
          s.chance += 15;
        }
        html(
          " You move closer to Kateryna's shivering body and place yourself behind the girl. Carefully and gently, you press yourself against her and say, smiling: <br>" +
            '<br><em>' +
            "Oh, I'm wide awake already. Let me warm you up. These mountain streams can cause acute hypothermia. We don't want that.</em>" +
            '<br><br>',
        );
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              " Kateryna remains silent but you're able to feel how her shivers shift from the simple reaction to cold to a more primal nature. Without a comment, she presses her butt and back towards you, soaking the warmth dispersed by your body.  <br>" +
              '<br>' +
              ' You stand pressed together like this for over a minute before she carefully moves away and places herself next to Stacey. <br>' +
              '<br><strong>Kateryna:</strong> <em>' +
              "(Smiles) I think I'm done here. I need a warm fire. And something hot in my belly.</em><br><br>" +
              " Kateryna's <strong>Corruption (+5)</strong> and <strong>Affection (+3)</strong>" +
              ' toward you have increased! ',
          );
          s.npc.av56.likesadist += 5;
          text(' ');
          s.npc.av56.masterlove += 3;
          text(' ');
          s.katbadbath = 2;
          text(' ');
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              " Kateryna turns stiff and looks down into the water. She feels like a cold marble statue, occasionally coming to life as a shiver runs through her body. The girl doesn't comment or react in any way as your body mitigates some of its warmth into hers. <br>" +
              '<br> Eventually, after a couple of minutes, she breaks free and places herself next to Stacey. <br>' +
              '<br><strong>Kateryna:</strong> <em>' +
              '(Fake smile) I think I need a warm fire. This cold is killing me. Wanna go up, Stacey? B… Back to the camp?</em>' +
              "<br><br> Kateryna's <strong>WILLPOWER (-2)</strong> and <strong>Affection (-3)</strong>" +
              ' toward you have decreased! ',
          );
          s.npc.av56.willpower -= 2;
          text(' ');
          s.npc.av56.masterlove -= 3;
          text(' ');
          s.katbadbath = 2;
          text(' ');
        }
        html('<br><br>');
        if (s.npc.av45.corruption >= 80) {
          html(
            '<div class="green">High Corruption effect (Stacey, 80+)!</div><br>' +
              " Stacey seems almost aroused by the scene taking place in front of her but doesn't comment it as it plays out.  <br>" +
              '<br> As you move up from the river, she stops you for a second and whispers: <br><br><em>' +
              "That girl. If she ever ends up with us, I'd love to… take part in training her, if you understand me. I wouldn't mind having her cute, innocent lips pressed against my pussy.</em>" +
              "<br><br><strong>You:</strong> <em>(Laughs) I'll see what I can do, Stacey.</em> ",
          );
        } else {
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 7) {
      text(' ');
      if (s.adpos3 >= 1) {
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        html(
          ' You return to the camp after your bath, feeling considerably more refreshed after the long trek through the jungle. The cool water has done wonders, washing away the sweat and grime that had accumulated during the day. <br>' +
            '<br>' +
            ' The campfire is still burning steadily, cared for by Yuriy and your other followers, who have gathered around it.  <br>' +
            '<br>' +
            ' The afternoon sun has settled over the ruins, and for the first time since entering the Great City, your camp feels almost peaceful. ',
        );
      } else {
        text(' ');
        addhours(2);
        text(' ');
        s.daycount += 20;
        html(
          " You decide to remain at the camp, spending the next couple of hours beside the fire with Yuriy and your other Followers. The conversation is mostly casual, drifting between the day's trek, the ruins surrounding you and what might await deeper inside the ancient city. <br>" +
            '<br>' +
            'Eventually, the sun sinks lower over the horizon, at the same time, the jungle around you grows quieter, even if strange calls still echo occasionally from somewhere beyond the ruins. <br>' +
            '<br> After almost two hours, Stacey and Kateryna emerge from the direction of the river. <br><br>',
        );
        if (s.npc.av45.likesadist >= 80) {
          html(
            '<div class="green">High Corruption Effect (Stacey, 80+)!</div><br>' +
              ' Kateryna seems unusually silent, her gazed fixed at the ground as she walks into the camp. The girl hurries into one of the tents where she remains for more than ten minutes before returning wrapped in a thin blanket. <br>' +
              '<br> You also notice a wry, satisfied smile from Stacey. <br><br>' +
              ' Something has obviously happened between the two girls as they bathed in the river. <br><br>' +
              " Kateryna's <strong>Corruption (+3)</strong> and <strong>WILLPOWER (-3)</strong>" +
              ' have been modified. ',
          );
          s.npc.av56.likesadist += 3;
          text(' ');
          s.npc.av56.willpower -= 3;
          text(' ');
        } else {
          html(
            ' The two girls carry a relaxed conversation as they make their way back toward the camp. Kateryna spots the fire first and smiles, while Stacey simply raises a hand in greeting before they place themselves next to the fire. <br>' +
              '<br><strong>Kateryna:</strong> <em>' +
              "Lovely. This has been the best day of my life! Just being here, in the great city… It's such an honor.</em>" +
              ' ',
          );
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 2;
      html(
        ' Stacey places a small metal pot over the fire and begins preparing a pot of tea, carefully measuring out the leaves. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "Nothing like a cup of tea to make you forget you're sleeping in a ruin surrounded by things that want to eat you.</em>" +
          '<br><br> She settles back on her heels, watching the water begin to warm. <br><br><strong>' +
          'Stacey:</strong> <em>' +
          'If anyone asks, this is perfectly normal expedition behavior. I would never th…</em><br><br><strong>' +
          'Suddenly</strong>, as if Stacey had just jinxed the entire expedition, a loud <strong>crack</strong>' +
          ' echoes from the forest nearby. <br><br>' +
          ' You notice how Yuriy immediately pulls his assault rifle and beckons for Kateryna to follow him. <br>' +
          '<br><strong>Yuriy:</strong> <em>Zaraz stane nebezpechno. Khodimo zi mnoiu.</em><br><br>' +
          ' Stacey gets up on her feet and readies her weapon. <br><br><strong>Stacey:</strong> <em>' +
          'Sounded like a wild boar.</em> ',
      );
    }
    text(' ');
    if (s.adpos === 9) {
      html(
        " <strong>You:</strong> <em>Be careful. Let's see what it was.</em><br><br>" +
          ' You and Stacey leave the campfire behind and carefully make your way toward the source of the noise. The jungle has fallen quiet; even the usual sounds of insects seem muted. <br>' +
          '<br> For a moment, there is nothing. <br><br> Then, movement! <br><br>' +
          ' Several figures emerge from the vegetation, weapons drawn. More follow behind them, spreading out with practiced precision. They are heavily armed soldiers, equipped with rifles, body armor and an assortment of combat gear. <br>' +
          '<br> Stacey immediately raises her weapon. <br><br><strong>Stacey:</strong> <em>' +
          "Hold, who are you? We're an armed group w…</em><br><br>" +
          ' Before either of you can retreat, one of the men shouts something in a foreign language and raises his rifle, firing a burst of gunfire that tears through the jungle! ',
      );
      s.firerange = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 10) {
      html(
        ' The fight is over and a thin veil of smoke drifts through the camp, slowly dispersing among the trees. The sharp smell of gunpowder hangs in the humid air, while the jungle gradually begins to reclaim its usual sounds. <br>' +
          "<br><strong>Stacey:</strong> <em>That one's still alive!</em><br><br>" +
          ' Stacey points toward one of the bodies that lies several paces away, badly wounded and barely conscious. <br>' +
          '<br>' +
          " Yuriy notices him as well. Without a word, he approaches the wounded mercenary and crouches beside him. He draws a sharp blade and, with a swift motion, cuts the man's throat. <br>" +
          "<br> The mercenary's troubled breathing immediately stops, and his body goes still. <br><br>" +
          ' Yuriy calmly rises and walks around as though nothing unusual has happened. <br><br>' +
          ' Stacey watches him closely. <br><br><strong>Stacey:</strong> <em>' +
          "What the hell are you doing? We could've questioned him.</em><br><br>" +
          ' Yuriy gives her a cold look: <br><br><strong>Yuriy:</strong> <em>' +
          'There was nothing to question. His screams could attract big animal.</em><br><br>' +
          " Stacey's eyes narrow. <br><br><strong>Stacey:</strong> <em>" +
          'Who were they? I believe I heard them speaking a Slavic tongue. Why were they here?</em><br><br>' +
          ' For the first time, Yuriy hesitates. <br><br><strong>Yuriy:</strong> <em>' +
          "I have no idea. Must've been Russian mercenaries looking for loot and easy targets. Russians in Gritter's Cove is not unheard of. </em>" +
          "<br><br><strong>Stacey:</strong> <em>You're sure you don't know them?</em><br><br><strong>" +
          'Yuriy:</strong> <em>Yes.</em><br><br> She studies his face, clearly unconvinced. <br><br><strong>' +
          'Stacey:</strong> <em>' +
          'Because this is starting to look less like a random attack and more like someone knew exactly where we were.</em>' +
          "<br><br><strong>Yuriy:</strong> <em>You're imagining things, little lady.</em><br><br><strong>" +
          'Stacey:</strong> <em>Am I? And don’t call me that.</em><br><br>' +
          ' Yuriy turns away, checking his weapon. You spot Kateryna as she emerges from behind a thick haal tree. <br>' +
          '<br><strong>Yuriy:</strong> <em>' +
          "I don't know who they are, and I don't know why they attacked us. But it is danger staying here. We should head back immediately. Back to Gritter's Cove. Chasing after your brother's ghost will only get us killed.</em>" +
          '<br><br> His voice remains steady. <br><br><strong>Kateryna:</strong> <em>' +
          "No, we must continue, Yuriy. We've come too far.</em><br><br>" +
          ' Kateryna turns her head toward Stacey: <br><br><em>' +
          "And I know Yuriy is telling the truth. He wouldn't risk my life like this. And who would've sent these brutes? My grandmother? Roman? No. I believe him. Yuriy has always been loyal to us.</em>" +
          '<br><br> Stacey finally snaps, unleashing a tirade of pent-up frustration. <br><br><strong>' +
          'Stacey:</strong> <em>' +
          "Don't you think I can see it, Kateryna? There are so many things about your grandmother that simply don't add up. And you're too naïve to see it.</em>" +
          '<br><br> She takes a breath, struggling to contain herself: <br><br><em>' +
          "I don't actually believe you're involved in any of this. I don't think you're that kind of person. But if you try using that cute little brain of yours for once, I think even you could see that something is seriously wrong.</em>" +
          '<br><br> Her expression hardens. <br><br><strong>Stacey:</strong> <em>' +
          "The mysterious death of her husband. Her son's - your father's - sudden blindness. The way she speaks to people, the way she always seems to know more than she lets on. Me being sold into slavery for absolutely no reason? And now these mercenaries showing up out here, in the middle of nowhere?</em>" +
          '<br><br> She gestures toward the bodies. <br><br><strong>Stacey:</strong> <em>' +
          "How many coincidences are you willing to swallow with that cute mouth of yours before you admit there's something rotten behind all of this?</em>" +
          '<br><br>' +
          " Kateryna opens her mouth to respond, but her expression crumples as she struggles to process Stacey's accusations, her eyes quickly filling with tears. <br>" +
          "<br><strong>Kateryna:</strong> <em>I... I don't know. I…</em><br><br>" +
          ' She swallows hard, looking down as she desperately tries to compose herself. <br><br>' +
          ' Stacey sighs and looks apologetically at Kateryna: <br><br><em>' +
          "I'm sorry, I didn't mean to bark at you like that. I just… Want you to understand. It's all so clear, Kateryna.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "Alright. We won't gain anything from fighting amongst ourselves. We should head into the city as soon as possible and conclude our mission here.</em>" +
          '<br><br>' +
          " Stacey says nothing more, but you know the woman well enough to notice that her suspicion doesn't disappear. If anything, the way Yuriy refuses to meet her eyes only makes her more certain that there is something he isn't telling you. <br>" +
          '<br>' +
          ' Stacey spends a couple of minutes searching through the corpses, but is unable to find any more clues about why they are here. <br>' +
          '<br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        html(
          "They don't have any expedition gear. They probably left everything in their camp. We could probably find out more about them there but it's like finding a needle in a haystack.  <br>" +
            '<br> Alright, ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text(", let's head for the ancient city. ");
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 11) {
      html(
        ' You leave the camp behind, wade through a small mountain river and start walking down the ancient stone path toward the ruined city.  <br>' +
          '<br>' +
          ' Yuriy and Kateryna follow along the same ruined path a short distance behind you. They have deliberately given you and Stacey some space, but remain close enough to keep the main group within sight. <br>' +
          '<br>' +
          ' Kateryna walks with her head bent down, her usual enthusiasm completely gone. She seems lost in thought, occasionally wiping her eyes as she picks her way through the overgrown ruins. <br>' +
          '<br>' +
          ' Yuriy stays beside her in silence with a composed expression, his eyes alert as he scans the surroundings and fiddles with his radio receiver. <br>' +
          '<br> Neither of you says anything but eventually, Stacey breaks the silence. <br><br><strong>' +
          "Stacey:</strong> <em>(Whispers) Something isn't right.</em><br><br>" +
          ' She keeps her eyes fixed on the ruins ahead. <br><br><strong>Stacey:</strong> <em>' +
          "I've had a bad feeling about Iryna from the beginning, but this is getting harder to ignore. Those mercenaries didn't just stumble across us.</em>" +
          '<br><br> You nod slowly. <br><br><strong>You:</strong> <em>' +
          'I agree. Too many things are starting to line up.</em><br><br> Stacey glances toward you. <br><br>' +
          '<strong>Stacey:</strong> <em>And Yuriy...</em><br><br>' +
          ' She pauses and turns her head toward the duo following you. <br><br><strong>Stacey:</strong> <em>' +
          "There's something about that man I don't trust.</em><br><br><strong>You:</strong> <em>" +
          "Neither do I. But we need to be careful. Kateryna is caught in the middle of this. I don't want her to get hurt.</em>" +
          '<br><br> Stacey gives a reluctant nod. <br><br><strong>Stacey:</strong> <em>' +
          "I agree. Despite her naïve character, it's really hard to not like her for some reason. And I do believe she's innocent. Anyway, let's keep our eyes open.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "Yes. We find out what's really going on before we make any accusations or take any actions.</em><br>" +
          '<br>',
      );
      s.quest_bro = 42;
      include('Journal');
      text(' ');
      s.gc2 = 1;
      text(' ');
      s.gc3 = 1;
      text(' ');
      s.gc4 = 1;
      text(' ');
      s.gc5 = 1;
      text(' ');
      s.gc6 = 1;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 22) {
    text(' ');
    delete s.gc2;
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You decide to investigate the northern parts of the city and start ascending a broad staircase that leads up to a massive stone building of unknown origin and age. The steps are worn smooth by centuries of weather and obvious neglect, with cracks running through the stone and thick roots curling between them.  <br>' +
          '<br>' +
          ' Its entrance is framed by enormous pillars, many of them partially collapsed or buried beneath vegetation. You also spot several faded carvings that cover the walls, their intricate details still visible despite the passage of countless years. <br>' +
          '<br> Kateryna looks upward in quiet awe. <br><br><strong>Kateryna:</strong> <em>' +
          'How did they build something this enormous?</em><br><br>' +
          ' Stacey slowly scans what she believes to be the entrance. <br><br><strong>Stacey:</strong> <em>' +
          "Whatever this place was, it must've had an important purpose. Let's go. I think it's this way.</em>" +
          "<br><br> For the first time, it feels as though you're entering the true heart of the Great City. ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' The staircase eventually leads into a smaller gallery chamber that feels strangely intimate, almost as though it was designed to lead visitors toward something important. <br>' +
          '<br> At the far end stands an enormous stone door. <br><br>' +
          " Its surface is covered in intricate patterns unlike anything you've seen elsewhere in the city. Geometric shapes intertwine with strange symbols, stylized figures and almost alien-looking motifs. Yet there is something familiar about it. You and Stacey have seen these patterns before. <br>" +
          '<br>' +
          ' They resemble the markings on the mysterious stone you discovered earlier in your journey – a strange fusion of something distinctly alien, with the architectural language of ancient Mesoamerican civilizations. The Illarian written language.  <br>' +
          '<br> Stacey carefully moves forward. <br><br><strong>Stacey:</strong> <em>This must be it.</em><br>' +
          '<br> She takes a few steps closer; her eyes fixed on the door. <br><br><strong>Stacey:</strong> <em>' +
          'The place your brother was trying to open.</em><br><br> Her voice drops to a whisper. <br><br>' +
          '<strong>Stacey:</strong> <em>Oh, Gods...</em><br><br>' +
          ' You examine the surrounding chamber. There are no footprints, no recently disturbed dust, no abandoned equipment. Nothing suggests that anyone has stood before this door for a very long time. <br>' +
          '<br>' +
          ' Stacey approaches the door and begins examining its strange patterns. She runs her fingers along several of the symbols, comparing them with what she remembers from the earlier stone. <br>' +
          '<br> After a moment, she presses one of the raised sections. Nothing happens. <br><br>' +
          ' She tries another, that causes a faint click to echo through the gallery. <br><br>' +
          " Stacey breaks out in a wide smile. <br><br><strong>Stacey:</strong> <em>I think I've got it.</em>" +
          '<br><br>' +
          ' She takes out a notebook from her satchel and begins working her way across the door, reading the symbols and testing different sections. Some pieces of the stone can be pushed inward, while others rotate slightly beneath her fingers. <br>' +
          '<br> One by one, she manipulates them according to the patterns she recognizes. <br><br>' +
          ' The ancient mechanism suddenly responds with a deep, grinding sound from somewhere behind the door, causing dust falls from the ceiling. <br>' +
          '<br> Stacey freezes for a moment, then slowly smiles. <br><br><strong>Stacey:</strong> <em>' +
          "I… I think it's open. Wow. That was easy.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' The ancient door slides open by itself after Stacey gives it a gentle push, revealing an enormous chamber; the scale of it is almost impossible to comprehend. Massive pillars rise from the floor, arranged in seemingly endless rows that stretch far into the distance. Every surface is covered in intricate carvings – strange symbols and figures that resemble something vaguely familiar, yet distinctly alien, mixed with patterns that remind the viewer of ancient Egyptian hieroglyphs. <br>' +
          '<br>' +
          " Despite its age, the chamber is remarkably well preserved. There's also a strange, electrical glow coming from one of the side passages.  <br>" +
          '<br>' +
          ' A large section of the central ceiling is open, allowing shafts of daylight to pour down into the vast crypt. Ancient dust drifts through the beams of sunlight, illuminating parts of the chamber while leaving the distant pillars shrouded in darkness. <br>' +
          '<br>' +
          ' There is surprisingly little debris. No thick vegetation except a couple of well-maintained trees, no piles of rubble, no signs that the jungle has managed to claim this place. It is almost... neat. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "This looks like… a gallery. Fantastic. I must study these murals – copy them, bring them back home. Let's continue.</em>" +
          ' ',
      );
      s.manhole = true;
      text(' ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' Stacey moves from pillar to pillar, carefully studying the intricate carvings. She takes out her notebook again and begins copying several of the murals, occasionally stopping to compare symbols and sketch unfamiliar figures. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "(Talking to herself) These aren't like anything I've seen before... And they're old. Much older than the First Wave. Is this the work of Beryll apes? So many questions…</em>" +
          '<br><br>' +
          ' A few steps away, Kateryna wanders through the vast chamber with fascination, her eyes constantly moving from one pillar to the next. <br>' +
          '<br><strong>Kateryna:</strong> <em>' +
          "It's enormous... How did anyone even build this? Even humans of our age couldn't…</em><br><br>" +
          ' She slowly turns in place, trying to take in the seemingly endless rows of pillars. <br><br>' +
          '<strong>Kateryna:</strong> <em>' +
          'It feels like we could walk for hours and still not reach the other side.</em><br><br>' +
          ' Stacey barely looks up from her notes. <br><br><strong>Stacey:</strong> <em>' +
          "Try not to wander too far.</em><br><br><strong>Kateryna:</strong> <em>I won't.</em><br><br>" +
          ' She takes another few steps anyway, completely absorbed by the ancient carvings. <br><br>' +
          ' You spend roughly an hour here, allowing Stacey to copy the murals dominating the southern part of the vast gallery. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          'I believe they tell a story in chronological order. I need to work through everything again once we return home but I believe… This details the true legends of the Beryll Ape tribes. They also seem to mention… the quantum stargates. </em>' +
          '<br><br><em>(Long pause) Oh. Look at this. Fascinating.</em><br><br>' +
          ' The mural shown by Stacey depicts a strange, slender race standing alongside the inhabitants of a large city. Above them, two enormous spheres of a technological nature dominate the sky, surrounded by intricate patterns that could represent stars or energy fields. <br>' +
          '<br> Further along the mural, the same mysterious figures are shown ascending to the heavens. <br>' +
          '<br><strong>Stacey:</strong> <em>These figures are referred to as the Watchers.</em><br><br>' +
          ' She traces one of the symbols with her finger. <br><br><strong>Stacey:</strong> <em>' +
          "According to this, they came from the sky and helped another civilization of 'lesser beings' build the city. Or at least, that's how I'm interpreting it.</em>" +
          '<br><br>' +
          ' You study the carvings more closely. The Watchers are depicted repeatedly alongside the ancient builders, sometimes pointing toward structures and sometimes appearing to supervise their construction. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          'And those two spheres keep appearing. Whatever they were, they seem to have been important.</em><br>' +
          '<br> Kateryna stares at the mural, visibly fascinated. <br><br><strong>Kateryna:</strong> <em>' +
          'You mean they came from the sky?</em><br><br><strong>Stacey:</strong> <em>' +
          "That's what it appears to say.</em><br><br> She pauses, looking toward the distant pillars. <br><br>" +
          '<strong>Stacey:</strong> <em>' +
          "Either these people had a remarkably strange mythology... or we've just found something that changes what we thought we knew about this world. I mean, of course, as a scientist, I have to admit we still have 200 years of first-wave culture to rule out but I'd say that connection would be astronomically small.  <br>" +
          '<br>' +
          " (Long pause) Ah. Look here. There seems to be another race, behind the Watchers, 'the gate creators', who ascended into another world several millennia ago, leaving this universe behind. Damn. It's almost too much to take in. I need to study this at home. </em>" +
          "<br><br><em> Alright, let's push on. Let's se what that glowing thing is over there. </em><br><br>" +
          ' Your <strong>Occult skill (+5)</strong> has increased! ',
      );
      s.occult += 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      text(' ');
      if (s.adpos2 === 0) {
        html(
          ' You make it toward the side section of the vast chamber, where you believe the blueish glow is coming from. <br>' +
            '<br> As you approach, the source becomes clear. <br><br>' +
            ' A massive metal panel covers part of the wall; its surface divided into countless hexagonal sections. A cold, brilliant blue light pulses softly from within the honeycomb-like pattern, casting an eerie glow across the surrounding stone. <br>' +
            '<br> And standing before it is something even stranger. <br><br>' +
            " A large, spider-like machine rests motionless on several articulated limbs. Its metallic body is unlike any technology you've encountered on Raana, with no obvious controls, weapons or markings. It simply stands there, perfectly still. <br>" +
            '<br> Waiting. <br><br><strong>Kateryna:</strong> <em>Is that... a machine?</em><br><br>' +
            ' Stacey slowly approaches, studying both the machine and the glowing panel. <br><br><strong>' +
            "Stacey:</strong> <em>I don't know. But I've never seen technology like this.</em><br><br>" +
            ' She runs her eyes over the strange construction. <br><br><strong>Stacey:</strong> <em>' +
            'It could be Pre-Severance. This is nothing our assembly plants could ever create today.</em><br><br>' +
            ' The blue light continues to pulse. <br><br>' +
            " The longer you stand there, the more it feels as though the machine isn't broken or abandoned. It's simply waiting for something to happen. <br>" +
            '<br>',
        );
        if (s.tech >= 80) {
          html(
            '<div class="green">Successful Science skill checker (80+)!</div><br>' +
              ' A visible power core sits within the rear of the machine. From its design, you suspect it may be possible to eject it with the right movement or mechanism. ',
          );
        } else {
          html(
            '<div class="red">Insufficient Science skill (80+)! </div><br><strong>You:</strong> <em>' +
              'Whatever it is, it looks dangerous. Better not touch it.</em> ',
          );
        }
        text(' ');
      } else {
        html(
          ' <strong>Exotic Power Core added to Inventory!</strong><br><br><strong>Stacey:</strong> <em>' +
            'Oww… Careful.</em> ',
        );
        s.goodhack = true;
        text(' ');
        s.take = 1;
        text(' ');
        s.owngrobot = 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      html(
        ' You leave the strange machine and glowing panel behind for the moment and continue toward the northern parts of the building. Stacey takes another slow circuit around the gallery, carefully studying and copying the murals and symbols into her notebook. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "Isn't it strange? It's remarkably clean in here. Almost too clean.</em><br><br>" +
          ' She brushes a little dust from one of the carvings. <br><br><strong>Stacey:</strong> <em>' +
          "Nothing's overgrown, barely any debris... Someone - or something - must be taking care of this place. I don’t know if that's a good or a bad thing – for us.</em>" +
          '<br><br> She looks around the vast chamber. <br><br><strong>Stacey:</strong> <em>' +
          'It actually feels more like a museum than a forgotten ruin. <br><br>' +
          "Anyway, I'm almost done here. You take a look around if you want to. We should probably not dwell inside here any longer than necessary. Before something… might come to life.</em>" +
          '<br><br>' +
          ' As you continue exploring while Stacey copies the murals, you discover several small alcoves and recessed chambers hidden between the pillars. Some contain what looks to be ancient artifacts, while others hold scattered pieces of gold and valuables that have somehow remained untouched. ',
      );
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      s.take = 1;
      text(' ');
      addmins(18);
      text(' ');
      s.daycount += 3;
      html(' <strong>Rare Artifacts (x14) added to Inventory!<br> Gold (x43) added to Inventory!<br> </strong>');
      s.ownartifact3 += 14;
      s.gold += 43;
      html(
        '<br><strong>Kateryna:</strong> <em>' +
          'Oh. Can I have this one in my bedroom? Looks so funny. Like a horse with five legs.</em> ',
      );
      if (t.genmerc !== undefined && t.genmerc !== 'Stacey') {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>All this gold… Must be worth a fortune. Good catch, Sir.</em> ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 23) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " After catching the sent of something burning, you move cautiously through the ruined streets, eventually coming upon a small camp nestled between several ancient buildings. Unlike the abandoned camps you've encountered before, this one show clear signs of recent activity. <br>" +
          '<br>' +
          " At least three men occupy the camp, all dressed in dark, hooded capes that give them an unmistakably cult-like appearance. The men are surrounded by supplies, bedrolls and several weathered packs. It looks like they've been here for many weeks, if not months. <br>" +
          '<br>' +
          " They are currently engaged in a quiet but serious discussion. You can't make out their words from this distance, but their body language suggests they are debating something important. <br>" +
          '<br> Stacey immediately lowers her voice. <br><br><strong>Stacey:</strong> <em>' +
          "Those aren't our expedition members.</em><br><br> Kateryna peers cautiously around the ruins. <br>" +
          '<br><strong>Kateryna:</strong> <em>Who are they?</em><br><br><strong>Stacey:</strong> <em>' +
          "I don't know. But I'd rather find out before they know we're here.</em><br><br>" +
          ' The men appear distracted by their conversation, giving you a chance to get closer without immediately being noticed. <br>' +
          '<br> You could sneak forward and try to overhear their conversation. ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      include('DiceRolls');
      text(' ');
      t.stealth = true;
      text(' ');
      s.chance = s.masterstealth;
      text(' ');
      s.chance -= s.skillroll;
      html(
        " You sneak closer, keeping to the shadows of the ruined walls until the men's voices become clear. Their conversation has already been underway for some time. <br>" +
          "<br><strong>Cultist:</strong> <em>It's been several hours.</em><br><br><strong>" +
          'Second Cultist:</strong> <em>' +
          'Yes. Long enough that whoever caused it should have either left or moved deeper into the ruins.</em>' +
          '<br><br> The third man glances toward the streets beyond the camp. <br><br><strong>' +
          'Third Cultist:</strong> <em>' +
          "Either way, we're not alone. I've seen signs of movement. Someone has been passing through the ruins.</em>" +
          '<br><br><strong>Cultist:</strong> <em>The outsiders?</em><br><br><strong>Third Cultist:</strong>' +
          ' <em>' +
          "Perhaps. But we don't know how many there are, or how far they've come. We don’t have enough men to spare. They're inside the temple.</em>" +
          '<br><br> The second cultist looks toward the deeper parts of the city. <br><br><strong>' +
          'Second Cultist:</strong> <em>Then the Grand Master was right to accelerate the excavations.</em><br>' +
          '<br><strong>Cultist:</strong> <em>' +
          "He's ordered the workers to continue through the night. We are very close now. Soon, we reap the fruit of our efforts.</em>" +
          '<br><br> A brief silence follows. <br><br><strong>Third Cultist:</strong> <em>' +
          "Keep watch. If they're still here, we'll find them eventually.</em><br><br>" +
          ' You remain hidden, listening carefully. <br><br>',
      );
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br> You remain undetected and can attack with the element of surprise. ');
      } else {
        text(' ');
        include('Fail');
        html(
          '<br><br> The conversation abruptly stops. <br><br>' +
            ' One of the cultists turns his head toward the ruins, his eyes narrowing as though he has sensed something. <br>' +
            '<br> Then he sees you. <br><br><strong>Cultist:</strong> <em>There!</em><br><br>' +
            " Before you can react, the camp erupts into motion - there's no hesitation, no warning and no attempt to negotiate. <br>" +
            '<br> The cultists are coming straight for you, acting like a unified organism. <br><br><strong>' +
            'Kateryna:</strong> <em>Ooow!</em> ',
        );
        s.amb = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      delete s.gc3;
      html(
        ' The last cultist has fallen and the ruined streets return to silence. The brief clash has left the air thick with smoke and the sharp smell of gunpowder. <br>' +
          '<br> Stacey quickly looks toward the deeper ruins, then back at you. <br><br><strong>' +
          'Stacey:</strong> <em>We need to move. Now.</em><br><br> She tightens her grip on her weapon. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "They mentioned a temple and a Grand Master. Whatever they're excavating, that's where we're going to find answers. Maybe they have your brother?</em>" +
          '<br><br> She looks toward the ancient structures. <br><br><strong>Stacey:</strong> <em>' +
          "Let's get there before they know we've found them. The temple must be that massive building across the meadow.</em>" +
          ' ',
      );
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 24) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You're standing in front of an ancient temple that rises from the surrounding ruins like a monument untouched by time. Unlike the buildings you've passed earlier, this place shows clear signs of recent activity; several wooden crates and pieces of expedition equipment have been stacked near the entrance. <br>" +
          '<br>' +
          ' You also notice a faint scent of burning wood that drifts through the humid air, carried from somewhere inside the temple grounds. <br>' +
          '<br>' +
          ' The entrance itself lies across a broad, shallow pool of water. The surface is remarkably still, reflecting the massive gates and the surrounding columns. <br>' +
          '<br><strong>Kateryna:</strong> <em>Do you smell that?</em><br><br><strong>Stacey:</strong> <em>' +
          'Fire.</em><br><br> Yuriy scans the temple and surrounding ruins carefully. <br><br><strong>' +
          'Yuriy:</strong> <em>Someone is here. I have a bad feeling. This is not good.</em> ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' Yuriy hesitates at the edge of the pool, studying the dark temple entrance across the water. <br>' +
          '<br><strong>Yuriy:</strong> <em>' +
          'We are sitting ducks. Maybe we should consider another approach.</em><br><br><strong>You:</strong>' +
          " <em>There isn't one. We're going in. We're so close now.</em><br><br>" +
          ' Yuriy looks at you for a moment before reluctantly nodding. <br><br>' +
          ' One by one, the group steps into the cold water, which deepens as you move toward the temple, eventually reaching up to your lower stomach. You keep your equipment raised above the surface as best you can while approaching the temple. <br>' +
          '<br> Kateryna shivers as the cold water reaches her waist. <br><br><strong>Kateryna:</strong> <em>' +
          "I was hoping we'd already had our share of rivers for this expedition. This is my last pair of panties getting all soaked.</em>" +
          '<br><br> Stacey gives a faint smile. <br><br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        if (s.npc.av45.likesadist >= 75) {
          text('(Laughs) Your virginity has been taken by the water. ');
        } else {
          text('Rule number one. Always bring at least half-a-dozen pairs of underwear.');
        }
      });
      html(
        '<br><br> Before Kateryna has time to respond, Stacey exclaims: <br><br><em>' +
          "Oh. Those markings on either side of the entrance... I recognize them. I've seen these before. In an expeditionary journal back at the historical society. I never understood what they meant, but I'm certain they're the same.  <br>" +
          '<br>' +
          " It's all so... mind-boggling. The resemblance to Earth's hieroglyphs is too striking to ignore. But what does it actually mean? Whatever these people were, we can almost certainly rule out the First-Wavers as the builders of these structures. They're too old.</em>" +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' You exit the water and climb the ancient staircase, which continues into a vast hallway. Another monumental staircase awaits at the far end, descending deep into the temple. You notice several other expeditionary tools inside the hallway – crates, barrels and digging equipment. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "It's cold in here. Alright, let's go. (Shivering smile) Down into the abyss.</em><br><br>" +
          ' The deeper you go, the colder and quieter it becomes. Your footsteps echo against the ancient stone as you slowly make your way downward, leaving the daylight behind. ',
      );
      if (t.genmerc !== undefined && t.genmerc !== 'Stacey') {
        html('<br><br>');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(' <em>I think I hear something… Careful…</em> ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' The staircase eventually opens into a chamber of staggering proportions. <br><br>' +
          ' Illuminated by small fires and distant daylight coming from the roof, you see how massive stone pillars rise from the floor and vanish into the darkness overhead, arranged in rows that seem to stretch beyond the limits of your vision. Even the far walls are impossible to make out clearly. <br>' +
          '<br> The chamber is not abandoned, however. <br><br>' +
          " Far below, at the center of the vast hall, several figures move through the ruins. What you believe to be workers hurry between piles of crates, tools and excavation equipment, appearing almost like ants against the colossal architecture. Several are dressed in the same dark capes you've seen at the camp encountered earlier. <br>" +
          '<br>' +
          ' You notice how large sections of the ancient floor have been cleared away, revealing areas of excavation.  <br>' +
          '<br>' +
          " But there's something else down here that pulls all your attention and almost stifles your ability to act.  <br>" +
          '<br>' +
          ' A strange, oppressive presence seems to completely soak the area, weighing on everything that is alive. <br>' +
          '<br>',
      );
      for (t.bad of values(s.npc)) {
        text(' ');
        if (t.bad.dayblock === 999) {
          text(' ');
          show(t.bad.girlname, '_bad.girlname');
          html("'s <strong>Taint (+1)</strong> has increased!<br>");
          t.bad.taint += 1;
        }
        text(' ');
      }
      html(
        '<br><strong>Stacey:</strong> <em>' +
          "You… You feel that? Something's wrong? Something's terribly wrong…</em> ",
      );
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' Yuriy suddenly draws a sharp breath. <br><br>' +
          " He steps in front of you, placing himself between you and the enormous chamber below. For the first time, you see genuine fear on his face, even if he's still maintaining his resolute composure. <br>" +
          '<br><strong>Yuriy:</strong> <em>We need to go back. Now.</em><br><br><strong>You:</strong> <em>' +
          "What? We can't. Just a…</em><br><br> He shakes his head. <br><br><strong>Yuriy:</strong> <em>" +
          'This place is too dangerous. If we stay here, everyone will die.</em><br><br>' +
          ' His voice is unusually tense. <br><br><strong>Yuriy:</strong> <em>' +
          "There's no sign Roman Wernadskiy ever came here. Nothing. The expedition was two hundred years ago. Whatever happened to them, it has nothing to do with this place.</em>" +
          '<br><br> He glances back toward Kateryna. <br><br><strong>Yuriy:</strong> <em>' +
          "I'm taking her home.</em><br><br> Kateryna looks at him in confusion. <br><br><strong>" +
          "Yuriy:</strong> <em>I have to protect Kateryna. That's is my mission.</em><br><br>" +
          ' He turns back toward you. <br><br><strong>Yuriy:</strong> <em>' +
          "Go back. Now. Before it's too late.</em><br><br> For a moment, nobody responds. ",
      );
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        " <strong>You:</strong> <em>No. We've come too far. We're continuing.</em><br><br>" +
          ' Yuriy stares at you before his hand slowly moves toward his weapon. <br><br><strong>Yuriy:</strong>' +
          ' <em>No.</em><br><br>' +
          ' He draws his assault rifle and raises it, pointing it toward you and the others. <br><br>' +
          ' Kateryna freezes. <br><br><strong>Kateryna:</strong> <em>(Scared voice) Yuriy...?</em><br><br>' +
          " Her voice is barely more than a whisper. <br><br> Yuriy doesn't look at her. <br><br><strong>" +
          "Yuriy:</strong> <em>I'm taking command. We're leaving. Now.</em><br><br>" +
          ' Stacey instinctively reaches for her own weapon, but Yuriy shifts the rifle toward her. <br><br>' +
          "<strong>Yuriy:</strong> <em>Don't.</em><br><br>" +
          ' Kateryna looks between the two of you, completely stunned. <br><br><strong>Kateryna:</strong> <em>' +
          '(Tearful voice) What are you doing?</em><br><br> Yuriy remains silent. ',
      );
      if (s.masterint >= 70) {
        html(
          '<br><br><div class="green">Successful Awareness checker (INT 70+)!</div>' +
            " There's a strange clicking sound coming from somewhere deeper within the enormous chamber. <br><br>" +
            ' You glance toward the darkness between the pillars. Something is approaching. ',
        );
      }
      html(
        '<br><br><strong>You:</strong> <em>' +
          "So those mercenaries... I guess Iryna sent them all along? You've been following her orders like a good lapdog?</em>" +
          "<br><br> Yuriy's expression hardens. <br><br><strong>Yuriy:</strong> <em>" +
          "No! Lady Iryna has nothing to do with this! I was given orders to determine Roman Wernadskij's fate and protect Kateryna.</em>" +
          '<br><br><strong>You:</strong> <em>Then why the hell did they attack us?</em><br><br><strong>' +
          'Yuriy:</strong> <em>' +
          'Because you refused to listen! You keep chasing ghosts and dragging everyone deeper into this darkness. You are going to get us all killed!</em>' +
          '<br><br><em>' +
          'I tried to solve this peacefully. I warned you, pobratym. I told you we should turn back. But you would not listen.</em>' +
          ' ',
      );
    }
    text(' ');
    if (s.adpos === 6) {
      text(' ');
      s.mindmelt = true;
      html(
        " <strong>You:</strong> <em>Put the gun down, Yuriy. This can only end badly if you don't.</em><br>" +
          "<br> Yuriy's grip tightens around the rifle. <br><br> Then his body suddenly jerks. <br><br>" +
          " His eyes widen in confusion as something 'unseen' seizes him. His weapon slips from his hands as his entire body is violently pulled into an impossible angle. <br>" +
          '<br>' +
          ' A second later, you hear a series of sickening cracks echo through the chamber as his neck twists at an unnatural angle, followed by another sharp snap from somewhere within his body. <br>' +
          '<br> Kateryna screams. <br><br><strong>Kateryna:</strong> <em>YURIY!</em><br><br>' +
          ' Kateryna looks at you with tears in her eyes: <br><br>',
      );
      el('em', {}, () => {
        show(s.pcFirstName, '$pcFirstName');
        text('! What is happening?');
      });
      html(
        '<br><br>' +
          ' The invisible force suddenly releases him and the man collapses heavily onto the stone floor, his body lying completely still. <br>' +
          '<br> For several seconds, nobody moves. <br><br>' +
          ' The strange clicking sound continues somewhere in the darkness. <br><br><strong>Stacey:</strong>' +
          ' <em>Everyone, stay still!</em> ',
      );
    }
    text(' ');
    if (s.adpos === 7) {
      html(
        " Suddenly, the living darkness that occupies this underground world reaches you. It pours from the depths of the chamber and suddenly swallows everything – it's a presence so vast that your thoughts and very being seem insignificant. <br>" +
          '<br>' +
          ' Something is coming closer and you feel it watching you – penetrating your mind, reading you like an open book. ',
      );
      audio('psi', 'play');
      html('<br><br>');
      for (t.bad of values(s.npc)) {
        text(' ');
        if (t.bad.dayblock === 999) {
          text(' ');
          show(t.bad.girlname, '_bad.girlname');
          html("'s <strong>Taint (+1)</strong> has increased!<br>");
          t.bad.taint += 1;
        }
        text(' ');
      }
      html(
        '<br><strong>Stacey:</strong> <em>Oh Gods… What is that?</em><br><br><strong>Kateryna:</strong> <em>' +
          "(Sobbing) Please… No… Something's inside me!</em> ",
      );
    }
    text(' ');
    if (s.adpos === 8) {
      text(' ');
      s.music = 24;
      text(' ');
      s.break = true;
      html(
        ' The crushing pressure suddenly recedes and you stagger backwards, drawing a panicked breath as the darkness pulls away from your mind.  <br>' +
          '<br>' +
          " Then you see it – something is standing before you; unlike anything you've ever encountered before. <br>" +
          '<br>' +
          " It's a humanoid being with strange proportions, its surface appearing almost organic and metallic at once, shifting beneath the dim light. Its features are difficult to comprehend, as though your eyes refuse to settle on them. <br>" +
          '<br> It takes a slow step toward you before a voice enters your mind. <br><br>' +
          " The creature's mouth never moves. <br><br><strong>Being:</strong> <em>" +
          'I have awaited you. I smelled the blood of Wernadskiy long before you entered this sacred temple.</em>' +
          '<br><br>' +
          ' Two other abominations slowly stagger out from the darkness and flanks the horrible creature, causing the scene to become even more horrifying. <br>' +
          '<br>' +
          ' Further down the vast chamber, you spot workers hurriedly transporting crates between the pillars. Several struggle beneath the weight of heavy containers while others direct them toward the upper sections of the temple. <br>' +
          '<br>',
      );
    }
    text(' ');
    if (s.adpos === 9) {
      html(
        ' <strong>You:</strong> <em>What... what do you want? Who are you?</em><br><br>' +
          ' The creature tilts its head. <br><br><strong>Being:</strong> <em>' +
          'We are everything. The vibrating energy of the universe.</em><br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text('You… You know about Joseph? Joseph ');
        show(s.pcLastName, '$pcLastName');
        text('? He came here, not long ago.');
      });
      html(
        "<br><br> The creature's strange features seem to form something resembling a smile. <br><br><strong>" +
          'Being:</strong> <em>The blood of your family. I have sensed it too.</em><br><br>' +
          ' It takes another step closer. <br><br><strong>Being:</strong> <em>You will meet him very soon.</em>' +
          '<br><br> The creature pauses, allowing the silence to settle around you. <br><br><strong>' +
          'You:</strong> <em>' +
          "He's alive? I've searched for him for so long… I hope you can end that quest for me, whoever you are.</em>" +
          '<br><br><strong>Being:</strong> ',
      );
      el('em', {}, () => {
        text(
          'If you search for something, and want it badly, you will never reach your destination. You will never fulfil yourself. That is why humanity always fails. You, ',
        );
        show(s.pcFirstName, '$pcFirstName');
        text(', have spent your life searching for answers.');
      });
      html(
        '<br><br> The chamber seems to darken around it. <br><br><strong>Being:</strong> <em>' +
          'You have seen only fragments. The ruins. The Watchers. The ancient markings. The things your kind has forgotten.</em>' +
          '<br><br> A strange pressure brushes against your thoughts again. <br><br><strong>Being:</strong>' +
          ' <em>' +
          'WE are many... yet united as One. Being One means there is no need for searching, no need for wanting.</em>' +
          '<br><br>' +
          " Its voice remains calm, almost serene. But it's still difficult to tell if you're standing in front of a divine, angelic being telling you the ultimate truths of the universe, or if you're are currently being judged by an evil demonic creature. <br>" +
          '<br><strong>Being:</strong> <em>' +
          'This temple was once a place of worship. Lesser beings came here and bowed before false gods, believing themselves masters of this world. They understood nothing.</em>' +
          '<br><br> The creature looks toward the vast chamber beyond you. <br><br><strong>Being:</strong> <em>' +
          'But beneath this place lies what we seek. A remnant of the greater truth. Something capable of awakening the True God.</em>' +
          '<br><br> A faint clicking sound echoes somewhere in the darkness. <br><br><strong>Being:</strong>' +
          ' <em>The only one powerful enough to break the chains that bind us.</em><br><br>' +
          ' The creature turns its attention back toward you. <br><br><strong>Being:</strong> ',
      );
      el('em', {}, () => {
        text('And now, Wernadskiy... ');
        show(s.pcLastName, '$pcLastName');
        text('… your paths have finally led you here.');
      });
      html(
        '<br><br><em>It is now time to face your destiny.</em><br><br>' +
          ' The strange being slowly retreats into the darkness, moving soundlessly like a veil of smoke. <br>' +
          '<br>' +
          ' You barely have time to react before the two twisted creatures flanking the being move toward you! <br>' +
          "<br> Stacey raises her weapon. <br><br><strong>Stacey:</strong> <em>They're coming!</em><br><br>" +
          ' Kateryna recoils in terror and jumps behind one of the pillars. <br><br>' +
          ' There is no time to think. You have to fight. ',
      );
    }
    text(' ');
    if (s.adpos === 10) {
      text(' ');
      s.music = 24;
      text(' ');
      s.break = true;
      html(
        ' The fight is over and the distorted abomination lies barely alive on the ancient stone floor in front of you. <br>' +
          '<br> As you look down at it, something in its eyes catches you off guard. <br><br>' +
          ' There is a horrible and strangely familiar expression in its gaze. For a brief moment, beneath all the twisted features and unnatural corruption, you see something staring back at you, something that every fiber in your being refuse to accept. ',
      );
    }
    text(' ');
    if (s.adpos === 11) {
      html(
        " You approach the abomination and kneel beside it. The creature's breathing is ragged, each breath accompanied by a low, wet growl. <br>" +
          '<br> Then something unexpected happens; the creature almost smiles. <br><br>' +
          ' Its twisted features tremble as it struggles to form words. <br><br><strong>Creature:</strong> <em>' +
          'Th... thank you... brother...</em><br><br>' +
          ' You freeze. The voice is distorted beyond recognition, but something buried beneath the growl is unmistakably familiar. <br>' +
          '<br><strong>Creature:</strong> <em>For... setting me... free...</em><br><br>' +
          ' Your heart stops and you have trouble responding. <br><br><strong>You:</strong> <em>...Joseph?</em>' +
          '<br><br>' +
          " The creature's eyes soften. For a moment, you don't see the monster anymore. You see your brother. It's the same eyes. The same faint expression you remember from long ago, buried beneath a sheathe of unimaginable taint. <br>" +
          '<br><strong>You:</strong> <em>Joseph... Oh, Gods.</em><br><br>' +
          ' You reach out and take his hand. It is cold, far too cold, but his fingers slowly close around yours, returning your grasp with the last sliver of strength left in him. <br>' +
          "<br><strong>You:</strong> <em>I'm here. I'm here now.</em><br><br><strong>Joseph:</strong> <em>" +
          "I... knew... you'd find me...</em><br><br>" +
          ' Tears well in your eyes as you desperately try to hold yourself together. <br><br><strong>' +
          "You:</strong> <em>I'm sorry. I'm so sorry I took so long.</em><br><br>" +
          " His fingers weakly tighten around yours. <br><br><strong>Joseph:</strong> <em>Don't... be...</em>" +
          '<br><br> His breathing becomes slower. <br><br><strong>Joseph:</strong> <em>' +
          "You... came... Now… Don't despair… Make your actions meaningful… The legacy…</em><br><br>" +
          ' Joseph looks at you one final time. <br><br> For just a second, there is peace in his eyes. <br>' +
          '<br><strong>Joseph:</strong> <em>Goodbye... brother.</em><br><br>' +
          ' His grip slowly loosens, his eyes close, and the creature that was once your brother finally falls still. <br>' +
          '<br> You can no longer hold back the tears as they stream down your face.  ',
      );
      if (s.npc.av45.masterlove >= 60) {
        html(
          'Stacey comes up from behind and gently places a hand on your shoulder. <br><br><strong>' +
            'Stacey:</strong> <em>' +
            "I'm so sorry... I know how much you wanted to find Joseph. But you gave him peace. He knew you were there. He knew his brother had come for him.</em>" +
            '<br><br> Her grip tightens slightly. <br><br><strong>Stacey:</strong> <em>' +
            "Don't ever forget that.</em><br><br><strong>You:</strong> <em>" +
            "Thank you, Stacey. (Long sigh) Alright. Let's continue. We cannot dwell here.</em> ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 12) {
      html(
        ' You spend some time searching the area for valuable goods left behind by the cultists. <br><br>' +
          '<strong> Merchandise (x56) added to Inventory!<br> Rope (x27) added to Inventory!<br>' +
          ' .50 cal rifle (x3) added to Inventory!<br> .50 cal ammunition (x152) added to Inventory! </strong>',
      );
      s.swag += 56;
      s.ownrope += 27;
      s.own50c += 3;
      s.a50 += 152;
      s.take = 1;
      html(
        '<br><br>' +
          " Inside an old, battered storage box, you also discover several pieces of expedition gear. The equipment is unmistakably weathered, and some of the markings match those associated with Joseph's expedition. <br>" +
          "<br> The cultists must've taken these things from them. <br><br>" +
          ' Beneath the supplies also lies a worn journal with the familiar insignia of your house – this must be a second travel diary carried by your brother Joseph. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "We've searched the stairs. There's no sign of the men who excavated this place. They've... just vanished. It's so strange.</em>" +
          '<br><br> She looks toward the disturbed stonework and excavation sites. <br><br><strong>' +
          'Stacey:</strong> <em>' +
          'There are clear signs they dug into a set of chambers below the temple and removed something. Whatever they found, they took it with them.</em>' +
          ' ',
      );
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
    }
    text(' ');
    if (s.adpos === 13) {
      text(' ');
      delete s.gc4;
      text(' ');
      addmins(12);
      text(' ');
      s.daycount += 12;
      html(
        ' You take a moment to read the last written words by your brother. <br><br>' +
          '<div class="padd10left padd10right written"> <strong>Day 7</strong><br>' +
          ' We moved toward the temple in search of higher ground. The ruins offer better protection, and we may be able to hold out here if the creatures return. <br>' +
          '<br> <strong>Day 8</strong><br>' +
          ' We encountered several men in dark robes near the temple. We watched them from the ruins and discovered they are excavating something beneath the temple. We saw them move one large, perfectly smooth orb of an unknown material up toward a platform behind the temple. I will try to survey that place after nightfall. <br>' +
          "<br> It's obvious they are using some form of technological transportation measures.  <br><br>" +
          ' Attacked! Atlow was slaughtered before we could even react. The others scattered, but I fear most of them are already dead. I managed to escape and am writing this from a narrow crevasse overlooking the side of the Great Temple. <br>' +
          '<br>' +
          ' I have waited here for hours, listening to movement below. The robed men are still working. They seem to have grown more desperate. <br>' +
          '<br>' +
          ' I will wait another hour before entering the temple myself. I know my destiny lies somewhere within those ancient walls. <br>' +
          '<br>' +
          ' But there is SOMETHING down there. I have felt its presence several times now. It is not human. It is not one of the creatures in the forest. It feels as though the very air changes whenever it draws near. I fear we have disturbed something that was never meant to wake. Something that can be a threat to humanity as we know it. <br>' +
          '<br> I will move inside soon.  </div><br><br> The journal ends there. <br><br>' +
          ' Kateryna quietly approaches from behind while you remain absorbed in the final words of the journal. She hesitates for a moment before gently wrapping her arms around you, resting her head against your back. <br>' +
          "<br><strong>Kateryna:</strong> <em>I'm sorry... I know this isn't what you wanted to find.</em><br>" +
          '<br> Her voice is soft and comforting. <br><br><strong>Kateryna:</strong> <em>' +
          "But you found him. And he knew you were there. Maybe... maybe that's what mattered most.</em><br>" +
          '<br> She gives you a gentle squeeze. <br><br><strong>Kateryna:</strong> <em>' +
          "You don't have to carry all of this alone. We're still here with you. This abyss claimed my family too, though... I suppose your loss must feel even heavier. Joseph was your own brother.</em>" +
          ' ',
      );
      if (t.dunhamhere === true && s.npc.av14.masterlove >= 60) {
        html('<br><br><strong>Miss Dunham:</strong> ');
        el('em', {}, () => {
          text('I am here for you as well, ');
          if (s.npc.av14.willpower >= 15) {
            show(s.pcFirstName, '$pcFirstName');
          } else {
            show(s.npc.av14.callname, '$npc.av14.callname');
          }
          text('. Always know that.');
        });
        text(' ');
      }
      html(
        '<br><br><strong>You:</strong> <em>' +
          "I know. (Faint smile) And I won't forget it. But this isn't over.  <br><br>" +
          " That thing took my brother from me and turned him into a monster. I will find it, and I will kill it. Whatever it takes. It's already dead. Joseph deserves that much.</em>" +
          '<br><br><strong>Stacey:</strong> <em>' +
          "Guys. I think we have to go. Even if the creature seems to be gone, it's not safe down here. Let's move back to the first camp. I think we can make if before nightfall.</em>" +
          '<br><br>',
      );
      include('Journal');
      text(' ');
      s.quest_bro = 43;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 25) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.music = 13;
      text(' ');
      s.break = true;
      html(
        ' The journey back to Camp Zero is slow and uneventful, but the terrain makes every step a struggle. You push through dense walls of vegetation, following the faint trail you left behind on the way toward The Great City. <br>' +
          '<br>' +
          ' By the time you spot the familiar ruins of the first camp come into view, everyone is completely exhausted. <br>' +
          '<br>' +
          ' The old fire pit is still there, surrounded by the remnants of your earlier stay at this location. One of your Followers gathers some dry wood and soon a small fire casts its light across the ruined meadow. The group settles around the flames, allowing the warmth to slowly drive away the tiredness and the moist of the jungle. <br>' +
          '<br> After a long moment of silence, Kateryna looks toward you. <br><br><strong>Kateryna:</strong>' +
          ' <em>Thank you.</em><br><br><strong>You:</strong> <em>For what?</em><br><br>' +
          ' She lowers her gaze, watching the fire. <br><br><strong>Kateryna:</strong> <em>' +
          "For… For looking out for me. With Yuriy gone... I'm completely left at your mercy. And I… Understand if you don't trust me after what happened. The ambush. Yuriy pointing his rile at you.</em>" +
          '<br><br> She gives you a small, nervous smile. <br><br><strong>Kateryna:</strong> <em>' +
          "I don't know how I could ever repay you. All this… It means more than you know.</em> ",
      );
      addhours(3);
      text(' ');
      s.daycount += 30;
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' Your camp falls silent as the long shadows of the night conquer the jungles around you. The fire still casts a warm glow across the ancient ruins, giving you some comfort in a world of darkness. <br>' +
          '<br>' +
          " It's impossible to keep your mind from wandering back to your brother. No matter how hard you try to focus on the warmth of the fire or the presence of your comrades, thoughts of him keep resurfacing. <br>" +
          '<br> Stacey eventually rises and stretches. <br><br><strong>Stacey:</strong> <em>' +
          "I'm turning in. We should get some sleep while we can. Got a long trek tomorrow.</em><br><br>" +
          ' She gives you and Kateryna a brief smile before disappearing toward the tents. <br><br>',
      );
      if (t.genmerc !== undefined && t.genmerc !== 'Stacey') {
        text(' ');
        el('strong', {}, () => {
          show(t.genmerc, '_genmerc');
          text(':');
        });
        html(
          " <em>Me too. Yawning like crazy here. I'll take the second watch. See you tomorrow, Commander.</em>" +
            '<br><br>',
        );
      }
      html(
        ' For a while, you and Kateryna remain alone beside the fire. <br><br>' +
          ' The silence is comfortable at first. Kateryna, notices the sadness in your expression and seems to understand where your thoughts have wandered. <br>' +
          '<br> She gives you a gentle look and a small hug before she begins talking about her family. <br>' +
          '<br><strong>Kateryna:</strong> <em>Did I ever tell you about my ancestor Vladimir Wernadskiy?</em>' +
          '<br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        if (s.tech >= 80) {
          text("I don't think so, but I know his name. ");
        } else {
          text("Hmm… The scientist? I can't exactly place him.");
        }
      });
      html(
        '<br><br><strong>Kateryna:</strong> <em>' +
          'He was one of the most famous scientists in our family. He worked together with Teilhard de Chardin, a priest and philosopher. Together, they developed the concept of something they called "the Noosphere".</em>' +
          '<br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        if (s.tech >= 80) {
          text("Yes. That's also a familiar concept. (Smiles) Merging science with religion. ");
        } else {
          text('The Noosphere?');
        }
      });
      html(
        "<br><br> Kateryna smiles. <br><br><strong>Kateryna:</strong> <em>It's complicated.</em><br><br>" +
          ' She pokes at the fire with a stick, gathering her thoughts. <br><br><strong>Kateryna:</strong> <em>' +
          'The Biosphere is everything living on Earth - the plants, animals, microorganisms... all of it. They believed there was something beyond that. The next stage. The Noosphere.</em>' +
          '<br><br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        if (s.aca >= 80) {
          text('(Silence)…');
        } else {
          text("And that's...?");
        }
      });
      html(
        '<br><br><strong>Kateryna:</strong> <em>' +
          'The emergence of a global consciousness. Evolution makes life more complex, intelligence emerges, and eventually... consciousness begins to connect and unite.</em>' +
          '<br><br> She looks into the flames. <br><br><strong>Kateryna:</strong> <em>' +
          'Humanity becoming something greater than a collection of individuals. A single, evolving consciousness.</em>' +
          '<br><br><strong>You:</strong> <em>And where does it all lead?</em><br><br>' +
          " Kateryna's smile widens. <br><br><strong>Kateryna:</strong> <em>" +
          "The Omega Point. (Smiles) I'm sorry. I'm probably boring you with all this. I tend to ramble when I get started.</em>" +
          '<br><br> She continues to smile, but her expression soon becomes more thoughtful. <br><br><strong>' +
          'Kateryna:</strong> <em>' +
          'I know it is what Roman was after. He was an adamant follower to the teachings of his ancestors. I believe your brother was too…</em>' +
          '<br><br> You stare into the fire for a moment before answering. <br><br><strong>You:</strong> <em>' +
          'Maybe. Probably.</em><br><br>' +
          ' Kateryna moves a little closer and gives you a gentle embrace. When she looks up at you, her face is illuminated by a warm, genuine happiness that feels almost intoxicating to behold. <br>' +
          '<br><strong>You:</strong> <em>How do you do it?</em><br><br><strong>Kateryna:</strong> <em>' +
          'Do what?</em><br><br><strong>You:</strong> <em>' +
          "Stay so optimistic. After everything you've been through. You hardly ever cry. You always seem to find a reason to smile.</em>" +
          '<br><br>' +
          " Kateryna's smile slowly fades. She looks into the fire and remains silent for a long moment. <br>" +
          '<br><strong>Kateryna:</strong> <em>' +
          "Because it's better to hide the tears behind a smile... and keep moving forward.</em><br><br>" +
          ' She gives you a faint smile before her gaze returns to the fire. <br><br><strong>Kateryna:</strong>' +
          ' <em>If you stop moving, and start thinking, sometimes the pain catches up with you.</em><br><br>' +
          ' Her eyes meet yours again, holding your gaze for a quiet moment, with a warmth that makes the rest of the world seem to fade away. ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' <strong>You:</strong> <em>' +
          "Maybe. (Smiles) But sometimes it's okay to stop for a moment... especially when there's someone beside you who makes the pain a little easier to bear.</em>" +
          '<br><br>' +
          ' You turn toward Kateryna and gently embrace her. She looks up at you, caught slightly off guard by your words. For a moment, neither of you says anything.  <br>' +
          '<br> You lean closer and give her a gentle kiss on the lips. <br><br>' +
          ' Kateryna freezes for half a second, her eyes widening in surprise. Then her expression softens, and she slowly returns the kiss. <br>' +
          '<br> When you pull back, a nervous smile spreads across her face. <br><br><strong>Kateryna:</strong>' +
          " <em>I... wasn't expecting that.</em><br><br>" +
          ' She lets out a quiet, slightly embarrassed laugh, her cheeks warming. <br><br><strong>' +
          'Kateryna:</strong> ',
      );
      el('em', {}, () => {
        text("Although... I don't think I minded. ");
        if (s.masterage >= 40) {
          text(
            'You are so much older than I but… Eh… (warm smile) never mind. The Two Moons are so big tonight. Look.',
          );
        }
      });
      html(
        '<br><br>' +
          ' You spend another half-hour sitting by the dying fire, quietly gazing up at the sparkling stars above. Eventually, exhaustion takes over, and you finally turn in for the night. ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' <strong>You:</strong> <em>' +
          "Maybe you shouldn't always keep moving. Sometimes you need to stop and trust your mind and your body to someone that can guide you in the right direction.</em>" +
          '<br><br> You turn toward Kateryna, meeting her eyes. <br><br><strong>You:</strong> <em>' +
          "And right now, I'd be happy to become your guide. I think, in some ways, that I already am.</em><br>" +
          '<br>' +
          ' You pull her closer, one hand slipping into her hair and tilting her head back slightly, leaving little doubt about your intentions. You lean in and give her a flurry of kisses on her lips, neck and upper body. <br>' +
          '<br>' +
          ' Kateryna freezes for a moment, clearly caught off guard by your directness. A shy smile slowly crosses her face, accompanied by a few quiet tears that slip down her cheeks. <br>' +
          '<br><strong>Kateryna:</strong> <em>Oh... mmh... I...</em><br><br>' +
          ' A faint sob escapes her as she tries to hold back her tears. <br><br><strong>Kateryna:</strong>' +
          ' <em>' +
          "I... I do need someone. I've been trying to be strong for so long, but... I'm so alone in this world.</em>" +
          '<br><br> She looks at you through tear-filled eyes, her voice trembling. <br><br><strong>' +
          "Kateryna:</strong> <em>I don't want to feel alone anymore.</em><br><br><strong>You:</strong> <em>" +
          'This world has a lot in store for us. Our journey together has only begun. Now, I think we both need some rest.</em>' +
          '<br><br><strong>Kateryna:</strong> <em>Yes, Sir. Of course. I would love to get some sleep.</em> ',
      );
      s.npc.av56.traitsub = 100;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 26) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " You make your way toward the docks, where you're able to see how the Zorya is still moored along the riverbank. <br>" +
          '<br>' +
          ' As you approach, you spot Bohdan standing near the smaller river boat that took you into the harbor, apparently occupied with some routine task. He looks up and notices the group. <br>' +
          '<br><strong>Bohdan:</strong> ',
      );
      el('em', {}, () => {
        text('(Nods) Lady Wernadska. ');
        show(s.mctitle, '$mctitle');
        text('.');
      });
      html(
        '<br><br> He looks past you, seemingly expecting to see Yuriy. <br><br><strong>Bohdan:</strong> <em>' +
          'Where is Yuriy?</em><br><br>' +
          " Kateryna's expression immediately darkens. She looks down, unable to answer. <br><br>" +
          " Stacey glances toward you before speaking. <br><br><strong>Stacey:</strong> <em>He's dead.</em><br>" +
          '<br> Bohdan freezes. <br><br><strong>Bohdan:</strong> <em>Dead...? What happened?</em><br><br>' +
          "<strong>You:</strong> <em>We were attacked.</em><br><br> Bohdan's expression is hard to read. <br>" +
          '<br><strong>Bohdan:</strong> <em>Attacked by who?</em><br><br>' +
          ' You exchange a brief glance with Stacey. <br><br><strong>You:</strong> <em>' +
          "Many things. Both human and… non-human. It's complicated.</em><br><br>" +
          ' Bohdan looks toward Kateryna again. <br><br><strong>Bohdan:</strong> <em>' +
          ' А vy, pani, ne poraneni?</em><br><br>' +
          ' Kateryna shakes her head and responds in the common tongue. <br><br><strong>Kateryna:</strong> ',
      );
      el('em', {}, () => {
        text("No, I'm all right. He... ");
        show(s.mctitle, '$mctitle');
        text(' here protected me. But things went terribly wrong.');
      });
      html(
        "<br><br> Bohdan's expression remains oblivious as he looks toward the jungle behind you. <br><br>" +
          '<strong>Bohdan:</strong> <em>' +
          "I was worried when I couldn't reach you on radio. I thought signal had failed.</em><br><br>" +
          " Stacey's eyes narrow slightly. <br><br><strong>Stacey:</strong> <em>" +
          " We'll sort out the details later. Right now, I think we need to get back to Darkmere as quickly as possible and... report everything to Mrs. Wernadska.</em>" +
          '<br><br> Bohan nods casually and gestures toward the Zoriya. <br><br><em>' +
          "She's fueled up and ready.</em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " The Zorya moves away from Gritter's Cove, its engine rumbling as the settlement slowly disappears behind you. The jungle gives way to the winding waters of the Kahill River once again, where dense vegetation crowds both banks and occasionally brushes against the hull. <br>" +
          '<br> The journey feels strangely different this time, however. <br><br>' +
          ' On the way upriver, everything had been new; the unexplored jungle, the promise of finding answers. Now, the same scenery passes by in silence, carrying memories and revelations that nobody expected. <br>' +
          '<br>' +
          ' The Kahill River eventually widens, joining the vast waters of the Red River basin. The current becomes gentler as the Zorya turns toward the familiar route home. <br>' +
          "<br><strong>Kateryna:</strong> <em>It was a magnificent journey... wasn't it?</em><br><br>" +
          ' She gives a faint smile. <br><br><strong>Kateryna:</strong> <em>' +
          "I don't think I'll ever forget those ruins. The temple... the things we discovered... (Long silence) But I wish we could have come back without losing so much. It was the most incredible adventure of my life... and also the saddest.</em>" +
          '<br><br>' +
          ' The Zorya continues downstream, carrying the survivors away from the horrors of Celior and toward Darkmere. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "All right. Our next, and probably our last, stop on this journey is Mrs. Wernadska. She'll have a lot of explaining to do.</em>" +
          '<br><br><strong>Kateryna:</strong> <em>' +
          "Indeed she does. But I don't think you'll get the answers you want from her.</em><br><br><strong>" +
          "Stacey:</strong> <em>We'll see about that.</em>",
      );
      s.quest_bro = 45;
      html('<br><br>');
      include('Journal');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 27) {
    text(' ');
    if (s.adpos === 0) {
      text(' ');
      s.inside = true;
      text(' ');
      s.knock = true;
      html(
        ' Iryna receives you in the grand library, the same imposing room where you first met her. She offers only a brief, formal greeting before motioning for you to enter. <br>' +
          '<br><strong>Iryna:</strong> <em>' +
          "Welcome back. Please. I believe we have much to discuss. I was informed about your return through Bohdan's radio transmission earlier.</em>" +
          '<br><br>' +
          ' Bohdan stands nearby, silent and watchful, his attention shifting between you, Stacey and Kateryna like a hawk guarding its nest. <br>' +
          '<br>' +
          " Kateryna starts by giving her grandmother a short and chaotic recount about what happened and what you've seen while exploring The Great Beryll City in the Celior jungles.  <br>" +
          '<br>' +
          " Iryna listens without interruption. She remains completely composed, however; not displaying the slightest surprise about all the impossibly alien things you've encountered. <br>" +
          '<br><strong>Kateryna:</strong> <em>' +
          '…it was horrifying… The smell. His eyes… But we made it out alive. Except for Yuriy…</em><br><br>' +
          "<strong>Iryna:</strong> <em>I see. It sounds as though you've had quite an eventful expedition.</em>" +
          '<br><br>',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' You study Iryna carefully. <br><br><strong>You:</strong> <em>' +
          'We also encountered armed men in the ruins. Speaking in a Slavic tongue. Quite unusual. Do you know anything about them?</em>' +
          "<br><br> Iryna's expression remains stone cold. <br><br><strong>Iryna:</strong> <em>No.</em><br><br>" +
          '<strong>You:</strong> <em>They seemed to know we were there.</em><br><br><strong>Iryna:</strong>' +
          ' <em>Then I suggest you ask those responsible.</em><br><br>' +
          ' Her answer is delivered with such calm indifference that it is almost unnerving. <br><br><strong>' +
          'You:</strong> <em>And the attack on us? Was that connected to you in any way?</em><br><br>' +
          ' For the briefest moment, Iryna looks directly at you. <br><br><strong>Iryna:</strong> <em>' +
          "Connected to me? (Confident smile) I'm afraid I don't understand the question.</em><br><br>" +
          ' Iryna turns her attention toward Kateryna. <br><br><strong>Iryna:</strong> <em>' +
          'The journey has left you all in a very exhausted state. Lots of things have apparently occurred that we need to sort out. <br>' +
          '<br>' +
          ' Kateryna will remain here for the next few days. I need to debrief her personally and understand exactly what happened during the expedition. I also need to study all the data she and her wayfinder device have gathered.</em>' +
          '<br><br> Kateryna glances toward you, looking somewhat reluctant to leave. <br><br><strong>' +
          'Iryna:</strong> ',
      );
      el('em', {}, () => {
        text('As for you, ');
        show(s.mctitle, '$mctitle');
        text(', your part in this matter is concluded. I may contact you again should your services become necessary.');
      });
      html("<br><br><strong>Iryna:</strong> <em>Now, let's discuss your compensation.</em> ");
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        " <strong>You:</strong> <em>You're a liar. And I will prove it.</em><br><br>" +
          " Iryna's expression barely changes. <br><br><strong>You:</strong> <em>" +
          'You knew. You knew something was happening out there. You sent us into that jungle knowing exactly what we might find!</em>' +
          "<br><br> Your voice rises as everything you've been holding back comes pouring out. <br><br><strong>" +
          'You:</strong> <em>' +
          "Yuriy is dead. Joseph is dead. People were hunting us in those ruins, and you sit here pretending you know nothing! And what about that creature we encountered? He killed my brother. I will not rest until I hunt it down and kill it. If I find out you're hiding things from me… Things won't be pretty. I promise you.</em>" +
          '<br><br> Iryna remains completely still, allowing you to finish. <br><br><strong>Iryna:</strong>' +
          ' <em>Have you finished?</em><br><br> The coldness of her response only fuels your anger. <br><br>' +
          '<strong>You:</strong> <em>' +
          "No! You don't get to sit there and act like none of this concerns you! You know who I am?</em><br>" +
          "<br> Iryna's gaze hardens. <br><br><strong>Iryna:</strong> <em>" +
          'Your emotional state is understandable, but your accusations are not.</em><br><br>' +
          ' She pauses before speaking again. <br><br><strong>Iryna:</strong> <em>' +
          'Whatever conclusions you have reached, I have nothing further to discuss with you. Take your compensation and leave my residence. I will not require your services again.</em>' +
          '<br><br><strong>Stacey:</strong> ',
      );
      el('em', {}, () => {
        text("It's not worth it, ");
        show(s.pcFirstName, '$pcFirstName');
        text(". Let's go.");
      });
      html(
        "<br><br><strong>You:</strong> <em>This isn't over.</em><br><br><strong>" +
          '$25,000 added to Inventory!</strong> ',
      );
      s.cash += 25000;
      text(' ');
      s.take = 1;
      text(' ');
      s.noiryna = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' You give Iryna a cold stare before slowly nodding. <br><br><strong>You:</strong> <em>' +
          'Sounds good. Thank you. We have some things to study as well. While our joint task is officially over, the secrets of those ruins remain unresolved.</em>' +
          '<br><br>' +
          ' After snapping her fingers, one of the servants approaches and places a small, finely crafted box on the table. Iryna gestures toward it without ceremony. <br>' +
          '<br><strong>Iryna:</strong> <em>' +
          'This should be enough compensation for your time, as well as any lost or broken equipment.</em><br>' +
          '<br> You open the box to find it filled with gold coins. <br><br><strong>Iryna:</strong> <em>' +
          "You have fulfilled your part of our arrangement. I consider the matter settled. Maybe we'll speak again soon. Have a good day. And thank you.</em>" +
          '<br><br><strong>$25,000 added to Inventory!</strong> ',
      );
      s.cash += 25000;
      text(' ');
      s.take = 1;
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        " The two of you step outside, leaving Iryna's residence behind. Bohdan closes the doors quietly behind you, and for a moment, neither of you says anything. <br>" +
          '<br> Stacey finally breaks the silence. <br><br><strong>Stacey:</strong> <em>' +
          "It's all very mysterious. And strange.</em><br><br> She glances back toward the residence. <br><br>" +
          '<strong>Stacey:</strong> <em>' +
          "Iryna knows more than she's telling us. I'm certain of it. The way she listened to everything we told her... she barely seemed surprised by any of it.</em>" +
          '<br><br> She sighs and adjusts the strap of her equipment. <br><br><strong>Stacey:</strong> <em>' +
          "Anyway, I'll start working on translating the inscriptions we copied from the gallery. It might take some time, but perhaps they'll give us a few more answers.</em>" +
          '<br><br> She looks toward you, her expression softening. <br><br><strong>Stacey:</strong> <em>' +
          "But for now... I suppose that's it. The search for your brother is over.</em><br><br><strong>" +
          'You:</strong> <em>' +
          "Yeah... I suppose it is. But perhaps finding him was never the end of the story. If I can't bring my brother home, then at least I can make sure his search wasn't for nothing. I’ll honor his memory and the legacy he left behind in every way I can. Whatever he started, I’ll make sure it wasn’t in vain.</em>" +
          ' ',
      );
      if (s.npc.av45.masterlove >= 60) {
        html('<br><br><strong>Stacey:</strong> ');
        el('em', {}, () => {
          text("You're already doing that, ");
          show(s.pcFirstName, '$pcFirstName');
          text(". Everything you've done to find him proves that. He couldn't have asked for a better brother.");
        });
        text(' ');
      }
      s.quest_bro = 46;
      html('<br><br>');
      include('MissionComp');
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 28) {
    text(' ');
    if (s.adpos === 0) {
      html(
        " As you're about to leave for Redhaven, an unexpected face suddenly appears at the entrance to your household; it's the young Kateryna Werandska, whom you've come to know through the expedition that uncovered the grim fate of your missing brother. <br>" +
          '<br>' +
          " She's alone, and the moment you see her, you can tell something is wrong. The usual warmth in her expression is gone, replaced by a deep sadness and unmistakable fear. <br>" +
          '<br><strong>Kateryna:</strong> <em>Hey… I… I need to talk to you.</em><br><br>' +
          ' She hesitates, glancing around as if making sure nobody else is nearby. <br><br><strong>' +
          'Kateryna:</strong> <em>' +
          "It's important. Something... something has happened. Well, it has been going on for a very long time but…</em>" +
          '<br><br> Her voice trembles slightly as she continues. <br><br><strong>Kateryna:</strong> ',
      );
      el('em', {}, () => {
        text("I'm scared, ");
        show(s.pcFirstName, '$pcFirstName');
        text(". And I don't know who else I can turn to.");
      });
      html(
        '<br><br> She takes a quiet breath, trying to compose herself. <br><br><strong>Kateryna:</strong>' +
          " <em>Please. I'm all alone…</em> ",
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text("Hey, you're safe now. You're safe here. What's troubling you");
        if (s.masterage >= 35) {
          text(', young lady?');
        } else {
          text(', Kateryna?');
        }
      });
      html(
        '<br><br>' +
          ' Kateryna takes a deep breath and tries to steady herself. She looks exhausted, and there is a deep uncertainty in her eyes that you have never seen before. <br>' +
          "<br><strong>Kateryna:</strong> <em>I... I don't know where to begin.</em><br><br><strong>" +
          'You:</strong> <em>Start with whatever happened. Take your time.</em><br><br>' +
          ' She hesitates for a moment before finally looking you in the eyes. <br><br><strong>' +
          'Kateryna:</strong> <em>' +
          "After you left, I spoke with Grandmother. About everything that happened during the expedition... she wanted to know what we found. But there was something else... something I couldn't stop thinking about. Stacey told me something. Before we left. About my parents. <br>" +
          '<br>' +
          " (Trembling voice) She said...  Stacey… she believes Grandmother was responsible for my mother's death. And that she was the one who had my father blinded.</em>" +
          '<br><br><strong>You:</strong> <em>Do you believe Stacey?</em><br><br><strong>Kateryna:</strong> <em>' +
          'No!</em><br><br> The answer comes too quickly. She immediately shakes her head. <br><br><strong>' +
          'Kateryna:</strong> <em>' +
          "I mean... I don't know. I don't want to believe it. Grandmother has always been there for me. She raised me. She protected me… But after I heard it, I couldn't stop thinking about it. So I started looking through the old records. Everything I could find about the incident. Medical reports. Investigation records. Correspondence. Anything.</em>" +
          '<br><br><strong>You:</strong> <em>And? Did you find anything?</em><br><br>' +
          ' Kateryna shakes her head. <br><br><strong>Kateryna:</strong> <em>' +
          "Nothing. They're gone. All of them. Not misplaced. The records simply don't exist anymore. And then I found out what happened while I was away. While we were on the expedition.</em>" +
          '<br><br><strong>You:</strong> <em>What happened?</em><br><br><strong>Kateryna:</strong> <em>' +
          'Grandmother moved my father to a private clinic.</em><br><br>' +
          ' She looks toward the street, as though expecting someone to appear. <br><br><strong>' +
          'Kateryna:</strong> <em>' +
          "A clinic owned by Grandmother. I didn't even know it existed. I only found out because his old physician mentioned that his care had been transferred. It's a pretty small clinic, nothing fancy, or well-known…</em>" +
          '<br><br><em>' +
          'Anyway, I confronted Grandmother. I asked her why she had moved him without telling me. She said his condition had worsened. That he needed... "special attention."</em>' +
          '<br><br> She makes quotation marks with her fingers; her voice filled with unease. <br><br><strong>' +
          "Kateryna:</strong> <em>That's all she told me. She wouldn't explain anything else.</em><br><br>" +
          ' Kateryna looks at you, her eyes beginning to glisten. <br><br><strong>Kateryna:</strong> <em>' +
          "I wanted to believe her. I still do. But after everything Stacey told me... after finding all those records missing... and now my father being taken somewhere I didn't even know existed... Where I can't talk to him… I became afraid. Maybe I'm just paranoid… I don’t know…</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "It's okay to be afraid. To have doubts. I'm glad you came here.</em><br><br><strong>" +
          "Kateryna:</strong> <em>(Faint smile)I didn't know where else to go.</em><br><br>" +
          ' She takes another shaky breath. <br><br><strong>Kateryna:</strong> <em>' +
          "I know how this sounds. Maybe Grandmother really is trying to help him. But something is wrong. I can feel it. It's something in Iryna's eyes. She can be a cold woman, almost like a machine… And I'm feeling more and more uneasy when I'm around her, especially after we got back.</em>" +
          '<br><br> Her voice breaks and a trail of tears begin to stream down her face. <br><br><strong>' +
          'Kateryna:</strong> ',
      );
      el('em', {}, () => {
        text('Please, ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          ". I don't know why I told you this, or why I came here… I was so happy when we travelled together… Something woke up inside me. Now, Ikaanos feels so… dark… so… fake…",
        );
      });
      html(
        '<br><br> She steps closer, lowering her voice. <br><br><strong>Kateryna:</strong> <em>' +
          "If you speak to Grandmother, maybe I could… stay here for a while? The Palace district is slowly choking me to death. I can't stand it anymore. Will you help me?</em>" +
          '<br><br>',
      );
      if (s.katbadbath === 1) {
        text(
          " You notice a slight shiver of arousal running through Kateryna's young body, as if she remembers something. Her eyes reveal it; she looks at you with the same vulnerable expression she wore that day by the river, when the two of you bathed together. ",
        );
      } else if (s.katbadbath === 2) {
        text(
          " You notice a slight shiver of fear running through Kateryna's young body, as if she remembers something unpleasant. Her eyes reveal it; she looks at you with the same scared expression she wore that day by the river, when you pressed yourself against her in the water. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      html(
        ' You give Kateryna a friendly hug and look her straight in the eyes: <br><br><strong>You:</strong>' +
          ' <em>' +
          "Hey... whatever happened, you don't have to face it alone. Maybe we can find out what's going on with your father, but if not, you'll always be welcome here, living under my protection. </em>" +
          '<br><br> Kateryna looks at you for a long moment before quietly nodding. <br><br><strong>' +
          'Kateryna:</strong> <em>Thank you... I was hoping you would say that.</em><br><br> Her <strong>' +
          'WILLPOWER (+2)</strong>, <strong>Happiness (+2)</strong> and <strong>Affection (+3)</strong>' +
          ' toward you have increased! ',
      );
      s.npc.av56.willpower += 2;
      text(' ');
      s.npc.av56.happiness += 2;
      text(' ');
      s.npc.av56.masterlove += 3;
      text(' ');
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        ' You give the troubled girl a harsh gaze. <br><br><strong>You:</strong> <em>' +
          "Kateryna... you still don't understand how this world works. Life isn't kind, and it doesn't care how innocent you are. You're still naive, and sooner or later, naivety gets people killed.  <br>" +
          '<br>' +
          " You're all alone, a frightened girl in a cold world that wants to use you, take advantage of you… In ways you can't imagine. Only way to push through and survive is to suck it up and know who your masters and mistresses are. <br>" +
          '<br>' +
          ' (Long pause) I will speak with Iryna, and I have a place for you here if it would ever come to that. </em>' +
          '<br><br>' +
          ' Kateryna falls silent, visibly shaken, even if you notice a faint notion of relief in her expression. <br>' +
          '<br><strong>Kateryna:</strong> ',
      );
      el('em', {}, () => {
        text(
          'Th… Thank you, Sir. I know I\'m still… young and inexperienced. Grandmother has kept me "safe" from the world outside since before I could walk. There\'s so much I need to learn. I would be happy if you could be… my instructor, ',
        );
        show(s.mctitle, '$mctitle');
        text('.');
      });
      html('<br><br> Her <strong>WILLPOWER (-5)</strong> and <strong>Happiness (-5)</strong> have decreased! ');
      s.npc.av56.willpower -= 5;
      text(' ');
      s.npc.av56.happiness -= 5;
      text(' ');
      if (s.manipulate >= 90) {
        html(
          '<div class="green">Additional Manipulation (90+) effect!</div><br><br>' +
            ' You give Kateryna a deep, commanding stare. <br><br><strong>You:</strong> <em>' +
            'However, if you transfer to my household, I expect obedience. And I expect you to understand that once you are under my roof, my rules apply. That involves everything.</em>' +
            '<br><br><strong>Kateryna:</strong> <em>I… I understand. Thanks again, Sir.</em><br><br> Her <strong>' +
            'WILLPOWER (-5)</strong> has decreased further! ',
        );
        s.npc.av56.willpower -= 5;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          'Should I head to the Palace District and see Lady Wernadska right away?</em><br><br><strong>' +
          'Kateryna:</strong> <em>' +
          "No! She doesn't know I'm here. That I escaped. After Yuriy's death, the security around our household has become very lax. I was able to sneak out. <br>" +
          '<br>' +
          " I think she'd punish me really, really hard if she knew I escaped. I will ask about coming here, in a… more tactical way. She'll contact you. Sounds good? </em>" +
          '<br><br><strong>You:</strong> <em>' +
          "Alright. If she's not too keen on letting you go, let me know. Maybe there's something I can do to help.</em>" +
          '<br><br><strong>Kateryna:</strong> ',
      );
      el('em', {}, () => {
        text('(Nods and smiles) Thank you. Anyway, see you soon, ');
        show(s.mctitle, '$mctitle');
        text(". I'll manage to get back on my own.");
      });
      html('<br><br>');
      include('Journal');
      text(' ');
      s.quest_bro = 50;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 29) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You find Lady Iryna Wernadska down at a secluded table at the farthest end of The Golden Dragon. The woman is wearing an elegant green dress, her posture perfectly composed as she looks at you. <br>' +
          '<br><strong>Iryna:</strong> ',
      );
      el('em', {}, () => {
        text('Good evening, ');
        show(s.pcFirstName, '$pcFirstName');
        text('. Nice to see you again.');
      });
      html(
        '<br><br> Her greeting is polite, but noticeably cold. <br><br><strong>You:</strong> <em>' +
          '(Nods) Iryna.</em><br><br>' +
          ' She takes her place and gestures toward the empty couch on the opposite side. <br><br><strong>' +
          'Iryna:</strong> <em>' +
          "Please, sit. I've taken the liberty to order a spicy Hakusani soup. It should be here shortly. Along with some wine.</em>" +
          '<br><br>',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        " The food is served just a minute after you've sat down, along with an expensive bottle of wine from New Paris. <br>" +
          '<br><strong>Iryna:</strong> <em>' +
          "I have a pretty clear picture of that happened in the temple. Thanks to your findings, the journal, Kateryna's words, what happened to Yuriy... and what you encountered beneath the temple.</em>" +
          '<br><br> She takes a sip of wine before continuing: <br><br><em>' +
          'I underestimated the situation. I will not make that mistake again. What you found is considerably more dangerous than I originally believed.</em>' +
          '<br><br><strong>You:</strong> <em>' +
          'Oh, tell me about it. Remember, I was there. Except for having to kill my own brother, I don\'t know what was worse; abominations throwing themselves at our throats, or the fact that your Commander, Yuriy, betrayed us by calling on those "Russian" goons of yours.</em>' +
          '<br><br> Iryna barely reacts. <br><br><strong>Iryna:</strong> <em>' +
          "Yuriy's betrayal was his own decision. I only wanted extra insurance. Yuriy acted beyond his orders. That was his responsibility, not mine.</em>" +
          '<br><br> You lean back, still watching her. <br><br><strong>You:</strong> <em>' +
          'What about Roman Wernadskiy?</em><br><br> Iryna turns silent for a moment. <br><br><strong>' +
          'Iryna:</strong> <em>Roman is dead. Of that, I am now certain.</em><br><br><strong>You:</strong> <em>' +
          'You think he ever reached the Great Beryll City?</em><br><br><strong>Iryna:</strong> <em>' +
          "No. Your findings have convinced me that Roman's original expedition was never headed for the Beryll City. I believe he was killed roughly two centuries ago... perhaps by the same forces that now serve the darkness you encountered in those ruins.</em>" +
          '<br><br><strong>Iryna:</strong> <em>' +
          '(Short pause) It seems you and I have a new enemy in common.</em><br><br>' +
          ' She pauses, her expression growing more serious. <br><br><strong>Iryna:</strong> <em>' +
          "The Dagosa Cult of Adem. I've come to understand that they were the ones you encountered in the city. And you had the... honor of meeting their supreme leader. They call him the Unbound Hierophant. Or, more reverently, the Hierophant of the One.</em>" +
          '<br><br><em>' +
          'And that is the true threat. Not the ruins. Not the abominations. The Dagosa Cult Leader.</em><br>' +
          '<br><strong>You:</strong> <em>' +
          ' Oh, trust me, Lady Wernadska. That thing… That being, the slayer of my brother, he is my mortal enemy. That also goes for anyone who worships him.  <br>' +
          '<br>' +
          ' You know what those cultists took from the temple? They were obviously excavating something.</em>' +
          "<br><br> For the first time, Iryna's expression reveals genuine concern. <br><br><strong>" +
          'Iryna:</strong> <em>(Takes a deep breath) A component of a Star Gate Core.</em><br><br><strong>' +
          'You:</strong> <em>A Star Gate? A quantum gate?</em><br><br><strong>Iryna:</strong> <em>' +
          '(Nods) The artifact they removed was not merely ceremonial. It was part of something much larger. They appear to be constructing a smaller, functional Star Gate on the surface of Raana.</em>' +
          '<br><br><strong>You:</strong> <em>Oh. Can they actually build one?</em><br><br><strong>' +
          'Iryna:</strong> <em>' +
          "Not without the other half of the Core. And not without twelve artifacts known as 'Alien Cylinders'.</em>" +
          '<br><br><strong>You:</strong> <em>And what happens if they succeed?</em><br><br>' +
          ' Iryna looks directly into your eyes. <br><br><strong>Iryna:</strong> <em>' +
          'Either they bring something to Raana... or they release something from this planet into space. (Short pause) Either possibility is catastrophic.</em>' +
          '<br><br><strong>You:</strong> <em>I see… Where is the other half?</em><br><br><strong>' +
          'Iryna:</strong> <em>Rumored to be hidden beneath Ikaanos. Somewhere in the catacombs.</em><br><br>' +
          '<strong>You:</strong> <em>So the cult will be coming here, looking for it?.</em><br><br><strong>' +
          'Iryna:</strong> <em>' +
          "Almost certainly. And… I'm afraid that they will not come for a handful of relics. They will come for the entire city.</em>" +
          '<br><br><strong>You:</strong> <em>' +
          "(Laugh) The cultists have been here for quite some time. They attack Moon temples, and an occasional Skyguard outpost. I don't think they can actually take the city.</em>" +
          '<br><br><strong>Iryna:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (s.faction.ikaanos.control >= 80) {
          text(
            "Well, Ikaanos may currently experience a period of peace and control, but it's all just on the surface.",
          );
        } else {
          text(
            "I think you're wrong. It's probably not something that might happen tomorrow or next week, but Ikaanos is tearing itself apart. Endless civil wars. Corruption…",
          );
        }
        html(
          '  The Hakusan Empire and Lake City are slipping away. The Great Houses are fighting among themselves. <br>' +
            '<br>',
        );
        if (s.faction.ikaanos.state === 1) {
          text('And Mordecai... that weak, incompetent fool can barely hold his own House together.');
        } else {
          text(
            "And Miss Bianchi… (Smiles and shakes her head) I don't want to offend you, considering the investment you've put into the rebellion, but she's a young fool, governing with ideas that are better suited for an old-Earth hippie-collective.",
          );
        }
        html(
          '<br><br>' +
            " All this is happening while the Dagosa Cult is growing. They… control things… beings, that I believe they'll unleash upon Ikaanos when the time is right.  ",
        );
      });
      html(
        '<br><br><strong>You:</strong> <em>' +
          'Why tell me all this? Where do I fit in, a "simple mercenary"?</em><br><br>' +
          ' She returns her attention to you. <br><br><strong>Iryna:</strong> <em>' +
          'Because you are the only person who has truly seen the Dagosa Cult Leader and survived. That alone earns my respect.</em>' +
          '<br><br> Her gaze lingers on you. <br><br><strong>Iryna:</strong> ',
      );
      el('em', {}, () => {
        text('But there is more. You come from House ');
        show(s.pcLastName, '$pcLastName');
        text('. A house I have always considered important.');
      });
      html('<br><br> She leans back slightly. <br><br><strong>Iryna:</strong> ');
      el('em', {}, () => {
        text('You carry strong blood, ');
        show(s.pcFirstName, '$pcFirstName');
        text(
          '. But blood alone means very little. You have proven yourself. You have survived things that should have killed you. And there is a certain... power in you that I admire.',
        );
      });
      html(
        '<br><br><em>' +
          '(Smiles) You are a powerful man. Perhaps you have a greater destiny than you realize.</em><br><br>' +
          '<strong>You:</strong> <em>' +
          " Maybe I have. Maybe I'm already living it. But now for the most important question: how do you know all this? You're telling me things that go far beyond anything we uncovered during the expedition. <br>" +
          '<br> <strong>Iryna:</strong> </em>' +
          'Because my house, and SWG, have been researching such things for centuries. Alien technology. Ancient artifacts. Stargate technology. The civilizations that left them behind.<em>' +
          ' <br><br> She pauses, her eyes narrowing slightly. <br><br> <strong>Iryna:</strong> </em>' +
          'You found fragments of a puzzle. We have been studying the pieces for generations.<em> <br><br>' +
          " <strong>You:</strong> </em>So you've known about the Star Gates all along?<em> <br><br> <strong>" +
          'Iryna:</strong> </em>' +
          'We knew they existed. We did not know where all the pieces were. Nor did we understand everything they were capable of.<em>' +
          ' <br><br> She takes a slow sip of her drink. <br><br> <strong>Iryna:</strong> </em>' +
          'The SWG accumulated knowledge long before the current Houses even existed. Much of it was lost, hidden or deliberately kept from the public. I have access to information that were able to shed some light over this… unfortunate situation.<em>' +
          ' <br><br> <strong>You:</strong> </em>I understand.<em> </em>',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      html(
        " <strong>You:</strong> <em>Now, let's talk about Myroslav. Kateryna's father. Your son.</em><br><br>" +
          ' Her faint smile disappears. <br><br><strong>Iryna:</strong> <em>' +
          'Has Kateryna been… in contact with you?</em><br><br><strong>You:</strong> <em>' +
          "She's worried about her father. That something's going on.</em><br><br><strong>Iryna:</strong> <em>" +
          'That little girl is worried because she does not know the full truth. And neither do you.</em><br>' +
          '<br><strong>Iryna:</strong> <em>' +
          '(Dismissive tone) Myroslav was a weak, kind man. He was easily manipulated by a woman who saw a golden opportunity.</em>' +
          '<br><br><strong>You:</strong> <em>His wife?</em><br><br><strong>Iryna:</strong> <em>' +
          'Yes. A scammer. A gold-digger. A maid who believed she could marry into the Wernadskiy family and claim its wealth.</em>' +
          '<br><br> She takes another sip of wine. <br><br><strong>Iryna:</strong> <em>' +
          'Kateryna has spent years idealizing a future that never existed. She remembers her mother as something she was not, and she has built a story around her parents that makes their lives easier to understand.</em>' +
          '<br><br><strong>You:</strong> <em>And Myroslav? Where is he know?</em><br><br><strong>' +
          'Iryna:</strong> <em>' +
          'He is safe. I moved him somewhere secure because Ikaanos may soon come under attack.</em><br><br>' +
          '<strong>You:</strong> <em>' +
          'Ah. The so called "cultist attack". Again, I don’t think you have to worry much about it. We can deal with that threat should it ever arise.</em>' +
          '<br><br> She looks at you for a long moment. <br><br><strong>Iryna:</strong> <em>' +
          'You understand how harsh this world truly is. Myroslav never did. In fact...</em><br><br>' +
          ' Her expression softens and she lets out a faint laugh. <br><br><strong>Iryna:</strong> ',
      );
      el('em', {}, () => {
        text('If you had been my son, ');
        show(s.mctitle, '$mctitle');
        text('… Together, we could have restored the SWG to its proper glory.');
      });
      text(' ');
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        " <strong>You:</strong> <em>Everything you're saying sounds serious, and requires action, but...</em>" +
          '<br><br><strong>Iryna:</strong> <em>' +
          "It is serious. Which is precisely why I'm offering you an alliance.</em><br><br>" +
          ' You fall silent, letting her continue. <br><br><strong>Iryna:</strong> <em>' +
          "My resources are limited, but what I can offer you is valuable. Exclusive information. Rare goods. Trade arrangements. And, even if we are considered a shrouded house today, you'll have the full weight of the Wernadskiy name at your back.</em>" +
          '<br><br> She pauses, her expression turning unusually serious. <br><br><strong>Iryna:</strong> <em>' +
          'Most importantly, we must coordinate against the Dagosa Cult. That threat concerns us both.</em><br>' +
          '<br> Her eyes narrow slightly. <br><br><strong>Iryna:</strong> <em>' +
          'I can also offer you something else. Something more personal. Vengeance. The creature you encountered forced you to kill your own brother. I can help you find it. And when the time comes, I will help you kill it.</em>' +
          '<br><br> She pauses before adding: <br><br><strong>Iryna:</strong> <em>' +
          'And I am prepared to offer you Kateryna as a sign of good faith.</em><br><br> You stare at her. <br>' +
          '<br><strong>You:</strong> <em>...Kateryna?</em><br><br><strong>Iryna:</strong> <em>' +
          'Yes. Officially, she will serve as your personal assistant. Unofficially... you may treat her as you see fit. A wife, if that is what you desire. A servant… A concubine.</em>' +
          '<br><br><strong>You:</strong> <em>' +
          "(Surprised tone) You're seriously willing to trade your own granddaughter like she's a tool? A simple asset?</em>" +
          '<br><br> Iryna lets out a soft laugh. <br><br><strong>Iryna:</strong> ',
      );
      el('em', {}, () => {
        html(
          'Kateryna was born for precisely this purpose. I always intended to marry her off when the right political opportunity presented itself. <br>' +
            '<br>' +
            ' Besides, I know about what happened under the starlit skies of Celior. The girl clearly has feelings for you',
        );
        if (s.masterage >= 40) {
          text(" - even if you're twice her age");
        }
        text(". That's good... Means I won't have to ask Bohdan to drag her down to your mansion in Redhaven. ");
      });
      html(
        '<br><br> She gives you an amused look. <br><br><strong>Iryna:</strong> <em>' +
          'So perhaps this arrangement is convenient for everyone.</em><br><br><strong>You:</strong> <em>' +
          "(Long pause) You're a dangerous woman, Iryna. Even for your own relatives.</em><br><br><strong>" +
          'Iryna:</strong> <em>(Laughs) I have been called worse.</em><br><br><strong>Iryna:</strong> <em>' +
          'So? Do we have an agreement?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' <strong>You:</strong> <em>(Smile) We do.</em><br><br><strong>Iryna:</strong> <em>' +
          'Good. Then we understand each other.</em><br><br>' +
          ' You raise your glass and take a heavy sip of wine. <br><br><strong>You:</strong> <em>' +
          'One last question.</em><br><br> Iryna looks up at you. <br><br><strong>You:</strong> <em>' +
          'What really happened to Myroslav? And how did he go blind?</em><br><br>' +
          ' For the first time, her expression becomes completely unreadable. <br><br><strong>Iryna:</strong>' +
          ' <em>Sometimes certain things are better left untold.</em><br><br> She sets her cup down. <br><br>' +
          '<strong>Iryna:</strong> <em>' +
          'There are truths that people like Kateryna are better off never knowing.</em><br><br><strong>' +
          "You:</strong> <em>I'm not surprised that you said that. I don't know if that is good or bad.</em>" +
          '<br><br><strong>Iryna:</strong> ',
      );
      el('em', {}, () => {
        text(
          '(Smiles) Only time will tell. Anyway. We both have lots of things that need to be arranged. When the darkness rises from the mountains... I suspect we will have much more to discuss. Until then, ',
        );
        show(s.mctitle, '$mctitle');
        text('. Prepare yourself. The Hierophant is coming, whether Ikaanos is ready for him or not. ');
      });
      html('<br><br><center> <strong>NEW NPC LOCATION UNLOCKED!<br>(The Palace)</strong> </center><br><br>');
      include('MissionComp');
      text(' ');
      s.missiontake = true;
      text(' ');
      s.quest_bro = 53;
      text(' ');
    }
    text(' ');
    if (s.adpos === 6) {
      html(
        ' <strong>You:</strong> <em>' +
          "No. I don't want an agreement with House Wernadskiy. I've had enough of your family and your affairs to last a lifetime. That includes you and Kateryna. Poor girl… I don’t know what you've done to her but she's obviously a lost cause.</em>" +
          '<br><br> Iryna raises an eyebrow. <br><br><strong>You:</strong> <em>' +
          "But the Dagosa are a different matter. If they're coming for Ikaanos, I'll deal with them. If our interests happen to align, maybe we will meet on the battlefield.</em>" +
          '<br><br> Iryna studies you for a moment before giving a faint, amused smile. <br><br><strong>' +
          'Iryna:</strong> <em>' +
          "Very well. I respect your decision. Even if I don't understand it. Maybe the darkness from the mountains has infected your mind already.</em>" +
          '<br><br>' +
          ' Smiling, you rise from the table and walk out from The Golden Dragon, leave Iryna alone. <br><br>' +
          '<center> <strong>QUEST ARCH CANCELLED!</strong> </center>',
      );
      s.missiontake = true;
      s.quest_bro = 99;
    }
    text(' ');
  }
  text(' ');
  if (s.m4scaving === 30) {
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You enter the office together. Stacey closes the door behind you, turns the lock, then places her notes carefully on the desk before fetching a pair of candles. <br>' +
          '<br><strong>Stacey:</strong> <em>There. Alright… Oh... And what about that drink?</em> ',
      );
    }
    text(' ');
    if (s.adpos === 1) {
      html(
        ' You pour two glasses of water and hand one to Stacey. <br><br><strong>You:</strong> <em>' +
          'I think water is better. We need to stay clear-headed for this.</em><br><br><strong>Stacey:</strong>' +
          ' <em>(Raises an eyebrow) Sensible. A little disappointing, perhaps, but sensible.</em><br><br>' +
          ' She takes the glass and sits down, placing it beside her notes. <br><br><strong>Stacey:</strong>' +
          ' <em>' +
          'Probably for the best anyway. Once I start explaining this, I need you to remember exactly what I say. (Laughs) And preferably not blame the liquor when it starts sounding impossible.</em>' +
          '<br><br> She takes a sip of water, then pulls the first stack of papers toward her. ',
      );
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.drunk += 2;
      text(' You uncork a bottle of');
      if (s.wine >= 10) {
        text(' New Paris');
      }
      html(
        ' wine and pour two glasses, handing one to Stacey. <br><br><strong>You:</strong> <em>' +
          'I think this deserves something special.</em><br><br><strong>Stacey:</strong> <em>' +
          "(Smiles) Now you're talking.</em><br><br>" +
          ' She takes the glass, gives it a brief inspection, then settles into the chair opposite your desk. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "Good wine, locked door, twenty thousand years of lost history... I've had worse evenings.</em><br>" +
          '<br><strong>You:</strong> <em>(Smile) So where do we start?</em><br><br>' +
          ' Stacey takes a small sip, then opens the first bundle of notes. ',
      );
    }
    text(' ');
    if (s.adpos === 3) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 1;
      text(' ');
      s.quest_bro2 = 6;
      text(' ');
      s.missiontake = true;
      html(' <strong>Stacey:</strong> ');
      el('em', {}, () => {
        text('Alright. This will be a long speech. Are you ready');
        if (s.npc.av45.willpower <= 14) {
          text(', ');
          show(s.npc.av45.callname, '$npc.av45.callname');
        }
        html(
          '? <br><br>' +
            " I've been working through the copies we made in the Gallery. They're not really hieroglyphs, as said before, although they certainly look like them. Some are even eerily familiar, in a way that removes all doubts that they don't share a common origin. <br>" +
            '<br>' +
            " Some signs represent whole ideas, others seem phonetic, and a few change meaning depending on what they're paired with. But I've managed to pull quite a lot out of it. <br>" +
            '<br>' +
            ' The ones who built the city, either Beryll apes or (chuckles in disbelief) First Wavers, called themselves the "Maru-Ersetim". And Raana wasn\'t Raana to them. It was Ersetu. Their word for "the World." <br>' +
            '<br>' +
            ' According to the oldest writings, the Maru-Ersetim originally lived in forests and mountains, divided into primitive tribes. Then something appeared in the sky. They called them gods. <br>' +
            '<br>' +
            " The descriptions of these gods are rather vague, unfortunately; bright figures, strange shapes… but I'm almost certain they were describing the Star Gate Creators. <br>" +
            '<br>' +
            ' And apparently the Creators weren\'t alone - they brought another people with them called "The Watchers". <br>' +
            '<br>' +
            ' The Watchers seem to have been much closer to us in appearance than the Creators were. Humanoid, certainly. The Maru-Ersetim could speak with them, imitate them, perhaps even live alongside them. From what I can tell, the Creators eventually withdrew and left the Watchers here as some sort of custodians. You could call them teachers. Overseers… or Governors. <br>' +
            '<br>' +
            ' In either case, according to the writings, these watchers changed everything. They taught the Maru-Ersetim agriculture, construction, metalworking, writing... probably mathematics as well. They helped build "the Great City" and a dozen additional towns spread across the Beryll mountain range, from where they overlooked their civilization for centuries. <br>' +
            '<br>' +
            ' The timeline here is a bit vague but they do count "epochs" using The Eye of Wisdom phenomenon, which enabled me to set the first contact date roughly twenty-one thousand years ago. Think about that. While humanity on Earth was still living in the Stone Age, there was already a civilization here building temples and cities under the supervision of an extraterrestrial race. <br>' +
            '<br>' +
            " The Maru-Ersetim eventually entered what the texts call something like a Golden Age. From the descriptions, I'd put them somewhere around an advanced Bronze Age culture, even if that is a rather crude comparison. <br>" +
            '<br>' +
            ' There\'s something else that appears constantly in the texts we\'ve copied – "The Two Spheres". <br>' +
            '<br>' +
            " I can't tell what they were. The writings treat them almost like gods in some passages and like objects in others. The Watchers apparently used them to observe or administer the Maru-Ersetim somehow. <br>" +
            '<br>' +
            " The spheres might have been machines, communication systems, an advanced AI or something we don't have a word for. <br>" +
            '<br>' +
            " Then, approximately fifteen thousand years ago, everything changed. The gods suddenly disappeared. The Watchers apparently lost contact with the Creators, and whatever happened wasn't expected. The texts describe confusion, fear... even arguments among the Watchers themselves. <br>" +
            '<br>' +
            ' Something also happened to the Two Spheres around the same time. That part is badly damaged, but whatever occurred frightened or negatively affected the Watchers. <br>' +
            '<br>' +
            " The Watchers didn't leave Raana, though. At least, I don't think they did. The wording is quite specific: they departed for another land and the Maru-Ersetim didn't know where. <br>" +
            '<br>' +
            ' Without the Watchers and the Spheres, their civilization began dying, although not immediately – which makes it interesting. For several centuries they simply stagnated. Knowledge stopped advancing, cities became poorer, buildings not maintained crumbled... <br>' +
            '<br>' +
            ' Then came disputes between kingdoms, rebellions, wars... Eventually everything collapsed. Other Beryll cities fell and were destroyed… Within a few generations, most of what the Watchers had taught them was gone. <br>' +
            '<br>' +
            " But here's the part I really didn't expect. The Gallery wasn't abandoned twenty thousand years ago. Most of the inscriptions are much newer. Much, much newer. I think the final writings were carved only one or two centuries ago. When humans already walked on the surface of Raana, building cities, travelling with spaceships...  <br>" +
            '<br>' +
            ' By then the Maru-Ersetim had been reduced to scattered tribes, but some of them had preserved fragments of the old history through oral tradition. <br>' +
            '<br>' +
            ' And when the first humans appeared... They thought the gods had returned. Imagine waiting twenty thousand years for your gods to come back, passing that story from generation to generation… And then, suddenly, ships descend from the sky again. <br>' +
            '<br>' +
            " But they quickly realized something was wrong. The newcomers looked nothing like the Creators described in their legends, and they weren't the Watchers either. <br>" +
            '<br>' +
            " There's even a passage I copied about attempts to approach them, and it's quite disturbing. <br>" +
            '<br>' +
            ' The Maru-Ersetim say those newcomers had fallen under the influence of someone, or something, they call... <br>' +
            '<br> "The One Who Lived Under the Earth." <br><br>' +
            " I have absolutely no idea what that means but judging by the way it's written, they were terrified of it. <br>" +
            '<br>' +
            ' There are also writings about how the Maru-Ersetim were driven away from their remaining settlements and deeper into the mountains – by humans. <br>' +
            '<br>' +
            " The final inscription says that their people were becoming fewer every season. And then... Nothing. That's where the Gallery ends. <br>" +
            '<br>' +
            ' But despite that horrific ending, what we found is uniquely fascinating. The Gallery is essentially a history book written across twenty thousand years, with its final entries made only a few centuries ago. <br>' +
            '<br>' +
            ' For a historian, that is extraordinary. We are not looking at a reconstruction made long after the real facts – we are reading fragments left behind by the people who ACTUALLY lived through those ages. ',
        );
      });
      html(
        '<br><br>' +
          ' Stacey takes another sip of her drink and looks out through the window behind her for a short moment. <br>' +
          '<br><strong>Stacey:</strong> <em>' +
          "There is one more thing. As I mentioned earlier, some of these symbols feel strangely familiar. I've seen similar shapes in books about ancient Earth - Mesopotamia. Egypt. Some of the earliest human civilizations. I'm not saying they're the same language - they're actually not. But if the resemblance isn't coincidence... Then perhaps Raana wasn't the first primitive world the Creators and their Watchers interfered with. <br>" +
          '<br> What do you think? Who do you believe actually built the Great City? </em> ',
      );
    }
    text(' ');
    if (s.adpos === 4) {
      html(
        ' <strong>You:</strong> <em>' +
          "I'm not convinced. It could still be connected to the First Wavers somehow. They arrived three centuries ago, and for all we know, some isolated group could've called themselves Maru-Ersetim, built these structures and wrapped their history in mythology. <br>" +
          '<br>' +
          " Because if we're really talking about extraterrestrial civilizations visiting Raana twenty thousand years ago, then where is the rest of the evidence? <br>" +
          '<br>' +
          ' Before the Severance, Raana still had decades of contact with Earth. We had proper scientists, orbital surveys, mapping systems, expeditions... people with equipment far beyond anything we have now. <br>' +
          "<br> Something this big should've been discovered and thoroughly documented. <br><br>" +
          " Instead, we're sitting here trying to piece it together from carvings in a jungle ruin. I am fascinated by the idea, but I want more proof. <br>" +
          '<br>' +
          ' The "human" similarity in how the temples were constructed, the hieroglyphs, the tech we discovered… I\'m sorry, Stacey, but it points toward human hands. </em>' +
          "<br><br><strong>Stacey:</strong> <em>(Long pause) Good. It's... good to be critical. <br><br>" +
          " I admit, I was hoping you'd be a little more convinced. The extraterrestrial explanation fits more of the evidence than I'd like to admit, and after spending this long with the texts, it's difficult not to become attached to a theory. <br>" +
          '<br>' +
          " But you're right about one thing: if this really happened, there should be more traces of it. So… I'll keep studying the copies, compare the symbols with other ruins, and see if I can find something harder to dismiss. <br>" +
          '<br>' +
          ' (Smiles) Until then... I suppose "extraordinary possibility" is safer than "discovery of the century."</em>' +
          '<br><br><strong>You:</strong> <em>' +
          'Sounds good. And I still want you to continue looking into this. The remnants of The First Wavers are fascinating and still mostly unexplored. Could make for a good book one day.</em>' +
          '<br><br><strong>Stacey:</strong> <em>' +
          "(Fake smile) Indeed, Sir. Indeed. Anyway, I should head back.</em><br><br> Stacey's <strong>" +
          'Happiness (-5)</strong> has decreased! ',
      );
      s.npc.av45.happiness -= 5;
      text(' ');
      s.quest_bro2 = 7;
      text(' ');
    }
    text(' ');
    if (s.adpos === 5) {
      html(
        ' <strong>You:</strong> <em>' +
          "I… I think it's real. I think we actually found evidence of an extraterrestrial civilization on Raana. Not rumors or old spacer stories. Real, hard evidence. <br>" +
          '<br>' +
          " If those dates are even close to correct, then this isn't the find of the century - it's the find of the millennia. <br>" +
          '<br>' +
          " And it almost frightens me. Because if the Creators were here twenty thousand years ago, if they brought the Watchers with them, if they shaped an entire civilization... Then how much of Raana's history do we actually understand? And what else is still out there?</em>" +
          '<br><br><strong>Stacey:</strong> <em>' +
          "(Quiet voice) That's more or less where I ended up too. I kept hoping the translation would eventually give me some ordinary explanation. It never did. <br>" +
          '<br> Anyway, I will continue my research. This is far from over.  </em><br><br>',
      );
      if (s.drunk >= 2) {
        html(' Your <strong>Occult (+5)</strong> and <strong>Academic (+2)</strong> skills have increased! ');
        s.occult += 5;
        text(' ');
        s.aca += 2;
        text(' ');
      } else {
        html(' Your <strong>Occult (+6)</strong> and <strong>Academic (+3)</strong> skills have increased! ');
        s.occult += 6;
        s.aca += 3;
        html(
          '<br><br> The revelations have however also negatively affected your <strong>WILLPOWER (-2)</strong>' + '! ',
        );
        s.masterwill -= 2;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
}
