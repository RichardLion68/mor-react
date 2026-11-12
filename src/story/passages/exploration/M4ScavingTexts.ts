// Migrated from Twine passage "M4ScavingTexts" (tags: nobr).
import {
  audio,
  either,
  el,
  hovertip,
  html,
  imageLink,
  include,
  linkReplace,
  random,
  s,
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
        if (s.state === 0) {
          t.ran = either(2, 5, 10);
        }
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
        html("Look her up in the dungeons. I'll decide her faith later. <br><br> And thank you, ");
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
}
