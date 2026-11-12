// Migrated from Twine passage "RanSlaveDesc" (tags: nobr).
import { either, el, html, include, random, s, show, t, text } from '../../api';
import { addmins } from '../../widgets';

export const meta = { name: 'RanSlaveDesc', tags: ['nobr'] };

export default function p_RanSlaveDesc() {
  include('RanMale');
  text(' ');
  t.ran = random(1, 2);
  text(' ');
  t.ran2 = random(1, 4);
  text(' ');
  if (s.aunob === undefined) {
    text(' ');
    s.aunob = 0;
    text(' ');
  }
  text(' ');
  if (t.sellback === 1) {
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text(' ');
    if (s.aback === -21) {
      text(
        " Alright. Silence! This cute little thing here comes from an uppity family in Whitehaven. Her dad got purged after siding with Miss Aria Bianchi and his entire family ended up on the market. We just sold one of Mr. Dixon's daughters to Dockgrave. I bet young Miss Dixon here is the lucky one (laughter)! ",
      );
    }
    text(' ');
    if (s.aback === -20) {
      text(
        ' Gentlemen! Look what we have here. A daughter of The Red Tide. The war is over. The Republic won. Now, we get to enjoy the spoils. Let the bidding begin! ',
      );
    }
    text(' ');
    if (s.aback === -3) {
      text(
        " Alright, gentlemen! This one is an old cobble-stone. But don't let that scare you! She's full of wisdom. Probably one of Ikaanos' greatest maids! A perfect guardian for all your younger slaves. ",
      );
    }
    text(' ');
    if (s.aback === -2) {
      text(' ');
      if (t.ran === 1) {
        text(
          "Here's a classic for you, gentlemen. An urchin, cast out at age 12 or 13 by a father who didn’t care much for her. Become her new father today! ",
        );
      } else {
        text(
          "This here's a street-smart girl, folks. The smartness stops there, however. Expect no academic skills from this young lassie. She's been an urchin, sleeping her nights in Marston Swamps and whatever places – but now ready to enter proper service with one of Ikaanos' finest gentlemen. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.aback === -1) {
      text(' ');
      if (t.ran === 1) {
        text(
          "What I've understood about this slave here is that she lost her parents at the age of ten or eleven, endin' up on the streets where she's lived ever since. Not much more to add — think of her as a blank page, open to endless possibilities.",
        );
      } else {
        text(
          "This here's a young urchin, tossed out by her parents, or… maybe they got killed, I dunno, at the age of eleven. Maybe earlier. Beyond that, there's little to note —consider her an unwritten page, rich with potential.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.aback === 0) {
      text(' ');
      if (t.ran === 1) {
        text(
          "What can I say about this girl? Young, relatively fresh, despite livin' most of her life as an urchin. Don’t expect very much from this one. Mold her into anything you like. Endless possibilities as I usually say!",
        );
      } else {
        text(
          "Here's a girl with endless possibilities, gentlemen. A young urchin, that's in a prime age to be molded into anything you want – fucktoy, pack mule, support solider or even an academic lecturer? The choice is yours! ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.aback === 1) {
      text(
        " This girl's background is mostly unknown. She comes from a destitute family that lived as either freebooters or squatters. ",
      );
      if (t.ran === 1) {
        text(
          'From what I was told, she lived a deplorable life in the Stokke Hills-Marston area before ending up here.',
        );
      } else {
        text("From what I've heard, ");
        show(s.aname, '$aname');
        text(
          ' here lived most of her life in the slums, while occasionally dwelling in monsoon camps outside the city.',
        );
      }
      text('  ');
    }
    text(' ');
    if (s.aback === 2) {
      text(' ');
      if (t.ran === 1) {
        text(
          "This gal comes for a deplorable background. Her family never owned any property from what we've gathered. Fortunately, she's now about to at least become property herself.",
        );
      } else {
        text(
          'This woman comes from a deplorable background. Not much else to say. Father and mother were drifters of some sort, so she grew up under harsh conditions. ',
        );
      }
      text('  ');
      if (s.adisplay >= 195) {
        text(
          'I do suspect that maybe this heavy-set girl has actually eaten her own parents. She doesn’t laook very deplorable herself. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.aback === 3) {
      text(' ');
      if (t.ran === 1) {
        text(
          "This lady has a poor hunter's background. Her family lived out in the woods. That's pretty obvious from how she behaves. And how she looked when the slave hunters brought her in. Don’t expect her to be the brightest girl in the class – but look at that body, gentlemen! Wow. ",
        );
        if (s.adisplay <= 119) {
          text('Like a small fairy princess.');
        }
        text(' ');
      } else {
        text(
          "Alright, gents! This woman comes from a poor background – I've understood her parents were hunters and gatherers living mostly outside Ikaanos. Don’t know any details, other than what I can see. ",
        );
        if (s.aage <= 22) {
          text("A young, pristine and well-trained girl that'll last you a lifetime!");
        } else {
          text('And what a sight, hey? For a bargain!');
        }
      }
      text(' ');
    }
    text(' ');
    if (s.aback === 4) {
      text(
        ' This girl was raised in the woods to a family of hunters. They were of the poorer kind, but not tribalists. ',
      );
      if (t.ran === 1) {
        text(
          "Probably lived most of her life in the jungles, so a good pick if you need a pack mule you can fuck without getting' accused for bestiality (laughter).",
        );
      } else {
        text(
          "Not the smartest of girls but look at them abs, gentlemen! She's of fine stock that you'll be able to mold into whatever you want",
        );
        if (s.adisplay >= 195) {
          text("Dunno how good a' hunter she was with that impressive rack though.");
        }
      }
      text('    ');
    }
    text(' ');
    if (s.aback === 5) {
      text(
        ' This girl comes from a deplorable household. We know her parents were poor farmers that never got to own their own property. ',
      );
      if (t.ran === 1) {
        text(
          "There's not much difference between this lady and a ranch slave, other than that she was a freewoman up until recently.",
        );
      } else {
        text(
          "The difference between this woman and a ranch slave is barely visible, so you'll hopefully have no issues with her being unruly, gentlemen.",
        );
      }
      text(' ');
      if (s.adisplay >= 195) {
        text("Her body's not so deplorable, though. (Smiles) A lot of meat on this one.");
      }
      text('  ');
    }
    text(' ');
    if (s.aback === 6) {
      text(
        " This girl has lived outside the city most of her years. Her parents were poor farmers that never owned any property – workin' mostly as gritters for wealthier peasants or doing ranch labor. She's lived a really hard life, gentlemen. ",
      );
      if (s.adisplay <= 119) {
        text(
          "You're almost feeling sorry for this sweet little thing, right? She looks like a small girl in need of some serious comfort!",
        );
      }
      text('   ');
    }
    text(' ');
    if (s.aback === 7) {
      text(' This is your typical low-class Ikaanian girl, gentlemen! ');
      if (s.aage <= 33) {
        text('A sweet lassie that has many years of service left. ');
      } else {
        text('Getting a bit older but still with many good years of service left.');
      }
      text(
        " Her parents lived as poor dwellers in the city. Dunno what profession but it cannot have been successful judgin' from her simplicity. ",
      );
      if (s.adisplay <= 119) {
        text("Anyway, this here's a tight little thing. You better be careful with her, guys!");
      }
      text('   ');
    }
    text(' ');
    if (s.aback === 8) {
      text(
        " This girl comes from a rather poor city family. They collected scrap, merchandise and did other stuff, tryin' to make a living from selling that and putting together other knick-knacks. Durasteel, iron… Ehh, I dunno what I'm talking about. Who the fuck cares about that anyway (laughs). Not much to say other than she's from a simple background that'll not throw you any surprises. ",
      );
      if (s.adisplay <= 119) {
        text(
          "The only surprise here would be if she'd not have one of Ikaanos' tightest pussies. I mean, look at her. She's a small one! ",
        );
      }
      text('  ');
    }
    text(' ');
    if (s.aback === 9) {
      text(
        " This woman here was raised by poor city dwellers that were something... Carpenters? Leather workers? Theatre folk? I have no idea, and I don't really care. You'll have to find out yourselves. ",
      );
      if (s.adisplay <= 119) {
        text('Anyway. Look at that sweet little thing, gentlemen! She really needs a daddy to take care of her.');
      }
      text('  ');
    }
    text(' ');
    if (s.aback === 10) {
      text(" This lassie comes from the outskirts. Born and raised at a farmers' homestead. ");
      if (t.ran === 1) {
        text(
          "Dunno much about her origin but reckon she's from somewhere between Lake City and Ikaanos. (Laughs) Yeah, you got me, I have no idea.",
        );
      } else {
        text(
          "My guessin', telling from her tan, is that she hails from the farmlands just north Ikaanos, maybe Feeder's Canyon.",
        );
      }
      text(' ');
      if (s.adisplay <= 119) {
        text("How such a neat little thing could survive for so long is a mystery to me. Well, we're the lucky ones!");
      }
      text('   ');
    }
    text(' ');
    if (s.aback === 11) {
      text('  ');
      if (t.ran === 1) {
        text(
          "This girl comes from a farmer's homestead somewhere north of Ikaanos. Born and raised as country girl. Look at those legs! One can tell. Her parents were not poor but far from one would call \"upper class\", if you know what I mean. She's used to be doin' hard work.",
        );
      } else {
        text(
          "There's not much to tell here. She's a farmer girl, born and raised at a farmstead somewhere southwest of our marvelous city. Parents were of good wholesome stock from what I've heard.",
        );
      }
      text(' ');
      if (s.aage <= 19) {
        text(
          "Not much brightness in her eyes perhaps but HEY! Will you look at this young, sweet thing, gentlemen? Her teenage body's almost beggin' you to stretch it out good!",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.aback === 12) {
      text(
        " This girl was born and raised up at Beryll Downs. A miner's daughter. Dunno if she did some serious work below but she's of good worker's stock! Look at them thighs, gentlemen. ",
      );
      if (t.ran === 1) {
        text('Maybe her snatch is as tight as those (laughs). ');
        if (s.aback4 === 26) {
          text('And make sure to break OPEN that snatch really good, gentlemen, considering her despicable crime.');
        }
      }
      text('  ');
    }
    text(' ');
    if (s.aback === 13) {
      text(
        " This girl's parents worked at the mines at Beryll Downs. They were relatively well-off, for a miner's family, and owned a simple stone house in one of the villages up there.  ",
      );
    }
    text(' ');
    if (s.aback === 14) {
      text(
        " Now you better watch it with this girl. She's the daughter of a warrior – prob' means she learned a thing or two from her father. ",
      );
      if (s.adisplay >= 195) {
        text("That is, if her father could keep his eyes away from his daughter's impressive rack (laughter).");
      }
      text('  ');
    }
    text(' ');
    if (s.aback === 15) {
      text(
        " This here's the daughter of a warrior. Some of you might've heard of him. He's no threat today, but he probably taught his girl a thing or two about fightin'. ",
      );
      if (s.adisplay <= 119) {
        text("Being so tiny as this girl is, one can imagine her punch isn't that particularly hard though. ");
      }
      text(' ');
      if (s.adisplay >= 195) {
        text("(Laughs) Must've been an impressive sight – that huge rack bouncing around on the battlefield.");
      }
      text('   ');
    }
    text(' ');
    if (s.aback === 16) {
      text(
        " Alright, this is a real wrix we got here. She's from a long line of warriors, mostly active in Westside and in the Red River Basin. ",
      );
      if (s.adisplay <= 119) {
        text(
          "I dunno why such a sweet little thing could survive for so long, though. I mean look at her. She's like a little girl! Better be in the entertainment business than out there.",
        );
      }
      text('  ');
      if (s.adisplay >= 195) {
        text(
          "I dunno how well she handles fightin' with that rack of hers, or those hips. Maybe she used distraction techniques or somethin'. She sure distracts me!",
        );
      }
      text('  ');
    }
    text(' ');
    if (s.aback === 17) {
      text(
        " This girl was raised in raider camps by parents who are long gone and buried. Yeah, we're talking about a girl from the dark belows here, folks. You'll probably do yerselves a great favor and keep her tied up during the night, if you know what I'm saying (snickering). ",
      );
      if (s.adisplay >= 195) {
        text('I guess this impressive rack is what has carried her through all those tough years!');
      }
      text('  ');
      if (s.adisplay <= 119) {
        text(
          'Yeah, okay, she looks like a small girl, but things can be deceiving. The prettiest girls are often the dangerous ones!',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.aback === 18) {
      text(
        " This here girl's been a bandit all her life – should've ended up as a slave to save her from those terrible years. Now we have a real bitch that needs some serious breaking in to become at least a decent slave. Are you up for the task, gentlemen? ",
      );
    }
    text(' ');
    if (s.aback === 19) {
      text(' ');
      if (t.ran === 1) {
        text(
          "This girl was brought up in a relatively wholesome family from what I've heard. At least they owned property – working their jobs as merchants or something.",
        );
      } else {
        text('This ');
        if (s.aage <= 24) {
          text('girl');
        } else {
          text('woman');
        }
        text(
          " here comes from a merchant's family that had their own store and everything right here in Ikaanos. Dunno if it was in Em City but at least they were well enough to avoid the slums.",
        );
      }
      text(' ');
      if (s.adisplay === 136) {
        text("She looks more fit for a royal palace though! Isn't there something elvish about her?");
      }
      text(' ');
      if (s.aback4 === 26) {
        text("She's accused of a heinous crime, so let yer whip crack really hard if she misbehaves, gentlemen!");
      }
      text('   ');
    }
    text(' ');
    if (s.aback >= -2 && s.aback <= 19) {
      text('  ');
      if (s.aback4 === 23) {
        text('  ');
        s.aback4 = either(1, 2, 3, 4, 5, 6, 7, 8);
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.aback >= 20 && s.aback <= 40) {
      text('  ');
      s.aback4 = either(1, 2, 3, 4, 10, 10, 11, 12, 13, 15, 18, 19, 21, 22, 23, 25, 26, 27, 28, 31, 33, 34, 37);
      text(' ');
      delete t.formermistress;
      delete t.formermaster;
      text('   ');
    }
    text(' ');
    if (s.aback === 20) {
      text(' ');
      if (t.ran === 1) {
        text('This ');
        if (s.aage <= 22) {
          text('sweet thing');
        } else {
          text('woman here');
        }
        text(
          " hails from Ikaanos, daughter of a merchant. Dunno if he's alive, a prisoner or a warlord somewhere – what matters is that his daughter's here with us today.",
        );
      } else {
        text(
          'This one standing before you had a merchant as a father. Don’t know exactly what he did but it was probably nothing you should invest money in, gentlemen. Might be your daughters who end up at the slave market if you do that.',
        );
      }
      text(
        " She's born and raised in a relatively safe household, at least that's what I've been told. Expect at least some decency, despite her poor background.",
      );
      if (s.aback4 === 26) {
        text('Maybe not nanny material, considering her reason for ending up here.');
      }
      text('  ');
    }
    text(' ');
    if (s.aback === 21) {
      text(' ');
      if (t.ran === 1) {
        text(
          "This girl stems from a merchant's household. Yeah, that's all I've heard really. Expect at least some form of education and decency from a lass of this figure, gentlemen.",
        );
      } else {
        text(
          "Alright, this fine-lookin' woman here is a real catch. Hails from a merchant's household, born and raised under good-old Ikaanian traditions. I don’t know much about her parents now that she's old enough to take responsibility for her own actions.",
        );
      }
      text(' ');
      if (s.adisplay <= 115) {
        text("Sweet little thing. Be careful with her, okay? She's of the fragile sort.");
      }
      text('  ');
      if (s.aback4 === 26) {
        text("Have also no idea what's behind her hideous crime – ye better not appoint this one as your nanny!");
      }
      text('  ');
    }
    text(' ');
    if (s.aback === 22) {
      text(' This ');
      if (s.aage <= 22) {
        text('girl');
      } else {
        text('woman');
      }
      text(
        " is NOT from our great Ikaanian city, gentlemen. She's a Prometheus girl, born and raised in Lake City, to a family of merchants. ",
      );
      if (t.ran === 1) {
        text('Exotic, hey?');
      } else {
        text('Not as exotic as a tribalist, but close, right?');
      }
      text(' Expect some good medical skills, coming from LC and all. ');
      if (s.adisplay <= 119) {
        text('And look how tiny and cute she is! Who wouldn’t want this lassie as a bedwarmer?');
      }
      text(' ');
    }
    text(' ');
    if (s.aback === 23) {
      text(
        ' Alright, gentlemen! This fresh slave here comes from the country side, daughter of a rich farmer. Good material – let the bidding begin! ',
      );
    }
    text('  ');
    if (s.aback === 24) {
      text(
        " I've been told this female comes from the outskirts. Her father was, or is, I don’t know, a rich farmer so expect at least some decency if you buy this girl, gentlemen. ",
      );
    }
    text(' ');
    if (s.aback === 25) {
      text(' Alright. What can I tell… This ');
      if (s.aage <= 19) {
        text('little teenager here');
      } else {
        text('woman');
      }
      text(
        ' comes from the outskirts, or "country side" as fancy people call it. And I guess she\'s of that fancy kind – growing up at a relatively nice house and everything. Don’t know much more than that she\'s from the upper classes, at least according to "country standards"!  ',
      );
    }
    text(' ');
    if (s.aback === 26) {
      text(
        " Wow, will you look at this girl, gentlemen? She comes from Ikaanos, born and raised. I think she lived out in Hamilton Square with her parents, who were rich merchants. Dunno what they dabbled in but it was some serious shit from what I've heard. ",
      );
      if (s.adisplay === 136) {
        text('In either case, their elvish-like daughter is here at the slave market today. Lucky us, hey?');
      }
      text(' ');
      if (s.aback4 === 26) {
        text(
          'Now, she might not be the first pick if you want her to look after your kids, but there are many other fine skills found in this slave!',
        );
      }
      text('  ');
    }
    text(' ');
    if (s.aback === 27) {
      text(
        " This girl is originally from a nice family, born and raised right here in Ikaanos. Her father was, or is, a successful man within his profession. I dunno exactly what it was. Anyway, now his daughter's here with us. Expect her to have at least some form of education and decency. ",
      );
      if (s.aback4 === 26) {
        text('Apart from not being a suitable nanny, considering her crimes.');
      }
      text('  ');
    }
    text(' ');
    if (s.aback === 28) {
      text(
        " I don’t know exactly what kind of profession this slave's parents had but she comes from a wealthy crafter's home. Count on at least some form of skill and domestic know-how if you're considering purchasing this slave. Will you look at her? She's almost begging you to bring her home!  ",
      );
    }
    text(' ');
    if (s.aback === 29) {
      text('  ');
      if (t.ran === 1) {
        text('This ');
        if (s.aage <= 19) {
          text('little lady here');
        } else {
          text('woman');
        }
        text(
          " comes from a wholesome Ikaanian crafter's family. Yeah, her father was some form or successful artisan – dunno if it was within armorsmithing or jewlerycraft. ",
        );
      } else {
        text(' This ');
        if (s.aage <= 19) {
          text('nice-looking teenager');
        } else {
          text('woman');
        }
        text(
          " here comes from a wealthy home – her father being a respected craftsman back in the days. Dunno what profession he's specialized in but expect his daughter to have picked up at least some form of basic know-how. ",
        );
      }
      text(' ');
      if (s.aback4 === 26) {
        text("Ehm, maybe not the best nanny material here, folks. She's not very child-friendly.");
      }
      text('  ');
    }
    text(' ');
    if (s.aback === 30) {
      text(' ');
      if (t.ran === 1) {
        text('This nice ');
        if (s.adisplay <= 169) {
          text('little');
        } else {
          text('fine');
        }
        text(
          " female comes from a doctor's household. Yeah, that's right. Her father was a physician in… Hamilton or Em City. Don’t remember exactly from where. Now, who wouldn’t want himself a dedicated healer, who'll also strip on command? (Laughs) Let the auction begin, gentlemen!",
        );
      } else {
        text(
          "Oh, here's a catch for you, gentlemen. This girl comes from a doctor's household. Dunno where her parents worked but expect at least some form of medical knowledge if you wind up as the lucky man ownin' her after the auction's over.",
        );
      }
      text(' ');
      if (s.adisplay === 136) {
        text(
          'Take another close look. Doesn’t she resemble an elven princess? Now what man doesn’t want this thing crowning his household?',
        );
      }
      text('   ');
    }
    text(' ');
    if (s.aback === 31) {
      text(' ');
      if (t.ran === 1) {
        text('This ');
        if (s.aage <= 19) {
          text('little teenager');
        } else {
          text('woman');
        }
        text(
          " isn’t your ordinary girl on the street, gentlemen. She's from the household of a famous scientist with a grim fate. Don't know exactly what kinda fate but his daughter's here with us today, and that's a bad sign.",
        );
      } else {
        text(' This ');
        if (s.aage <= 19) {
          text("little lady's");
        } else {
          text("woman's");
        }
        text(
          " last name should ring a bell, gentlemen. She's the daughter of a half-famous scientist that lives, or lived, here in Ikaanos.",
        );
      }
      text(' Should expect a relatively bright lassie here, worth her weight in gold. ');
      if (s.adisplay >= 195) {
        text("And she's of the heavier sort so you'll probably have to pay a lot. (Laughs) Just kidding.");
      }
      text('  ');
      if (s.aback4 === 26) {
        text('Speaking of gold. Her crime is far from golden – make sure she regrets it, gentlemen.');
      }
      text(' ');
    }
    text(' ');
    if (s.aback === 32) {
      text('  ');
      if (t.ran === 1) {
        text(
          "This here's the daughter of a well-known ex-scholar at Whitehaven Academy – or something. Dunno exactly what happened to him but his daughter is here so it can't be any good.",
        );
      } else {
        text(
          "Here's a great opportunity to fetch you a real bag of gold, gentlemen. An academist's daughter, ready to serve a new household as a tutor and nanny for your kids or as a knowledgeable companion. Endless possibilities! ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.aback === 33) {
      text(' ');
      s.aback4 = 43;
      delete t.formermistress;
      delete t.formermaster;
      text('    ');
      if (t.ran === 1) {
        text(
          "This girl's parents were very well off, living their fine upper-class acts in Whitehaven, working for The Academy. Her father got caught or somethin', dunno the exact details but it spells bad news now that his daughter is up for sale.  ",
        );
      } else {
        text(
          ' This girl comes from a family of Academists. Her father was a well-known professor, living in either Whitehaven or Hamilton Square. Something bad happened, though. ',
        );
      }
      text(
        '  Expect this slave to have at least some decent skills in academics, science and other similar subjects.  ',
      );
    }
    text(' ');
    if (s.aback === 34) {
      text(' ');
      if (t.ran === 1) {
        text(
          "This one's father was a military commander of some sort – a high-ranking officer. I have no details on why his daughter's here with us today, but I guess something \"bad\" must've happened to him and his family. ",
        );
      } else {
        text(
          "Alright, gentlemen, this is the daughter of a former high-ranking officer. Dunno exactly what happened here. Maybe he got himself killed, imprisoned or just doesn't want to save his child. ",
        );
      }
      text(' ');
      if (s.adisplay >= 188) {
        text('And I reckon that rack of hers has made this lassie skilled in other arts as well (laughter).');
      }
      text(' ');
    }
    text(' ');
    if (s.aback === 35) {
      text('  ');
      s.aunob += 1;
      text(' ');
      if (t.ran === 1) {
        text(
          "This fine lady is just that, a lady, belonging to the household of a nobleman. But who her parents were? It's none of my business. Magnates… Commanders… I dunno. Go ahead and ask her after bringing her home, if talking is what you wanna use her for.",
        );
      } else {
        text(
          "This fine lady comes from a nobleman's household. Yeah, that's right. This is an Em City original girl, born and raised as a proper lady. She can be yours tonight! How about it? Bedding a princess? Or use her as a showoff to all your friends? ",
        );
      }
      text(' ');
      if (s.adisplay <= 119) {
        text('This nice little thing comes with a lot of surprises!');
      }
      text(' ');
      if (s.adisplay === 136) {
        text("Look at the girl, gentlemen; there's somethin' elvish about her!");
      }
      text('   ');
    }
    text(' ');
    if (s.aback === 36) {
      text(' ');
      s.aunob += 1;
      text(' ');
      if (t.ran === 1) {
        text(
          "Alright, gentlemen! Quiet. This is a former lady, daughter, or something, of a real nobleman. I don’t know exactly what happened here but we're probably talking about a cleansing in the higher ranks. Pretty common these days. Sellin' off their daughters is a really harsh punishment. But one man's downfall is another man's profit, hey?",
        );
      } else {
        text(
          "Let me introduce a real Lady. Yes, gentlemen, you heard me. You're viewing a girl from the post-Severance nobility, born and raised in Emerald City, well traversed in the halls of the palace and other grand mansions. ",
        );
        if (s.aage <= 19) {
          text('Anyway - one of you lucky bastards will go home tonight and lay in bed with a teenage princess!');
        }
        text(' ');
      }
      text(' ');
      if (s.adisplay === 136) {
        text('Anyway – take a look at her. Doesn’t she look like an elven princess?');
      }
      text('   ');
    }
    text(' ');
    if (s.aback === 37) {
      text(' ');
      if (t.ran === 1) {
        text(
          "You're viewing a highly educated slave wife, gentlemen. This woman comes from a man who either grew tired of his wife or was in dire need of cash.",
        );
      } else {
        text(
          "This is a catch, gentlemen! A fully trained wife with a slave's status, up for sale by her husband. Now here's a guy who doesn’t mind if other guys are screwing his wife, right? ",
        );
      }
      text(' Anyway. Now YOU have the chance to lay your hands on this lovely lady! ');
      s.aback4 = 44;
      delete t.formermistress;
      delete t.formermaster;
      text('   ');
    }
    text(' ');
    if (s.aback === 38) {
      text(' ');
      if (t.ran2 === 1) {
        text(
          "Gentlemen! This is the daughter of a famous gambler, a name you probably already know if you've been around the taverns and pubs in Ikaanos. He was a bright Mastermind, so expect nothing else from his girl. ",
        );
      } else if (t.ran2 === 2) {
        text(
          "Listen up! What we have here is the daughter of a famous gambler from Hamilton… Or was it Crow's End? Anyway, this girl should've inherited some of that man's famous wits. Test for yourself. ",
        );
      } else if (t.ran2 === 3) {
        text(
          'Gentlemen! This is the daughter of a famous gambler from Emerald City. Or… should I say… infamous? His offspring is here with us today after he gambled away his most valuable possession in a game with very high stakes. Not the first or the last time a man from Emerald Island outsources his family in this manner.',
        );
        s.gamblerdau = true;
        s.aback4 = 45;
        text(' ');
        delete t.formermistress;
        delete t.formermaster;
        text('   ');
      } else {
        text(
          'Hey! Next up is the daughter of a renown gambler from Hamilton or Crystal Heights… or whatever. Maybe we can find the man among us here today, bidding to take his daughter back? (Laughs) Will probably be the highest-stake in his life.  ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.aback === 39) {
      text(
        "  Alright gentlemen! Here's a girl for ya. Part of a very wealthy household that made a really stupid mistake. Debt entanglement, asset forfeit. A total mess. Whole family's now up for sale. Can I get 5K's for her? ",
      );
      s.aback4 = 46;
      text(' ');
      delete t.formermistress;
      delete t.formermaster;
      text('   ');
    }
    text(' ');
    if (s.aback === 40) {
      text(' ');
      if (t.ran === 1) {
        text(
          "Listen up, gentlemen. This here's another interesting piece of ass. She's technically not done anything wrong but her family comes from one of them purges after the Aria Bianchi incident. Yeah. That's right. Whole family got sentenced to slavery. And daughters go straight to the entertainment industry. That's the natural way of things.",
        );
      } else {
        text(
          "Alright, gents! This here's the daughter of a treasonous father. His entire family got sentenced to a lifetime of slavery, related to something that had to do with the Aria Bianchi rebellion. Tough luck. Girlie here's ready to pay for her father's sins. With her ass! ",
        );
      }
      text('  ');
      s.aback4 = 47;
      text(' ');
      delete t.formermistress;
      delete t.formermaster;
      text('   ');
    }
    text(' ');
    if (s.aback === 41) {
      text(' ');
      s.aunob += 1;
      text(
        " Alright, gents. This one's rare, straight from the high nobility. A real princess. Even I'm not cleared to ask questions about her background, so don't bother trying to dig. Think of it as a sealed box: you don't know what's inside, but you can bet it's worth it. (Smiles) Trust me – you won't be disappointed.  ",
      );
      s.aback4 = either(3, 4, 10, 10, 11, 11, 12, 24, 35, 48);
      text(' ');
      delete t.formermistress;
      delete t.formermaster;
      text('   ');
      if (s.aback4 === 48) {
        s.aback1 = either(3, 4, 5);
      }
      text(' ');
    }
    text('  ');
    if (t.formermaster === true) {
      text(
        " It's worth noting that she was once in the care of a former lord, who only recently released her from his service for reasons he refuses to explain. She'd lived in his household for ",
      );
      show(s.weatherroll, '$weatherroll');
      text(' years. ');
    }
    text(' ');
    if (t.formermistress === true) {
      text(
        ' Please note that this slave has been in the care of a former mistress. I dunno why she decided to sell her asset. ',
      );
    }
    text(' ');
  }
  text('  ');
  if (t.sellback === 2) {
    html('<div class="tex7px"><br></div>');
    el('center', {}, () => {
      html(
        '<div class="tex18px"><strong>- REASON FOR ENSLAVEMENT -</strong></div>' +
          '<div class="tex7px padd20side"><hr></div>',
      );
      el('div', { class: 'bold tex14px' }, () => {
        if (s.aback4 === -1 || s.aback4 === 47) {
          text('Asset forfeit. Involvement with insurgents. ');
        }
        text(' ');
        if (s.aback4 === 1) {
          text('Rebel activity. Killing a Skyguard officer. ');
        }
        text(' ');
        if (s.aback4 === 2) {
          text('Involvement with a murderous cult.');
        }
        text(' ');
        if (s.aback4 === 3) {
          text('Involvement with a forbidden cult.');
        }
        text(' ');
        if (s.aback4 === 4) {
          text('Involvement with a forbidden cult.');
        }
        text(' ');
        if (s.aback4 === 5) {
          text('Involvement with enemy troops in The Border Wars. ');
        }
        text(' ');
        if (s.aback4 === 6) {
          html('Mutiny. <br> Disobeyed orders. ');
        }
        text(' ');
        if (s.aback4 === 7) {
          text('Severe military recklessness.');
        }
        text(' ');
        if (s.aback4 === 8) {
          text('Involved in illegal liquor production.');
        }
        text(' ');
        if (s.aback4 === 9) {
          html('Contract violations. <br>Failure to show progress during Academic tutorship.');
          s.avalue += 1;
          text(' ');
        }
        text(' ');
        if (s.aback4 === 10) {
          text('Murdering a family member. ');
        }
        text(' ');
        if (s.aback4 === 11) {
          text('Murdering a family member. ');
        }
        text(' ');
        if (s.aback4 === 12) {
          text('Murdering a distant family member. ');
        }
        text(' ');
        if (s.aback4 === 13) {
          text('Murder. ');
        }
        text(' ');
        if (s.aback4 === 14) {
          text('Voluntarily (destitution).');
        }
        text(' ');
        if (s.aback4 === 15) {
          text('Voluntarily. ');
          s.avalue += 5;
          text(' ');
        }
        text(' ');
        if (s.aback4 === 16) {
          text('Temple desecration.');
        }
        text(' ');
        if (s.aback4 === 17) {
          text('Grand Theft.');
        }
        text(' ');
        if (s.aback4 === 18) {
          text('Temple desecration.');
        }
        text(' ');
        if (s.aback4 === 19) {
          html('Grand Theft.<br> (Embezzlement) ');
        }
        text(' ');
        if (s.aback4 === 20) {
          text('Grand Theft.  ');
        }
        text(' ');
        if (s.aback4 === 21) {
          text('Deadly Assault. ');
        }
        text(' ');
        if (s.aback4 === 22) {
          text('Deadly Assault.');
        }
        text(' ');
        if (s.aback4 === 23) {
          text('Hacking.');
        }
        text(' ');
        if (s.aback4 === 24) {
          text('Espionage. ');
        }
        text(' ');
        if (s.aback4 === 25) {
          text('Arson.');
        }
        text(' ');
        if (s.aback4 === 26) {
          text('Killing a child. ');
        }
        text(' ');
        if (s.aback4 === 27) {
          text('Arson.');
        }
        text(' ');
        if (s.aback4 === 28) {
          text('Arson. ');
        }
        text(' ');
        if (s.aback4 === 29) {
          text('Fraud and Forgery.');
        }
        text(' ');
        if (s.aback4 === 30) {
          text('Fraud and Forgery.');
        }
        text(' ');
        if (s.aback4 === 31) {
          text('Arson.');
        }
        text(' ');
        if (s.aback4 === 32) {
          text('Petty crime – five strikes.');
        }
        text(' ');
        if (s.aback4 === 33) {
          text('Endangering a noble child.');
        }
        text(' ');
        if (s.aback4 === 34) {
          text('Grand Insult and general depravity.');
        }
        text(' ');
        if (s.aback4 === 35) {
          text('High Treason.');
        }
        text(' ');
        if (s.aback4 === 36) {
          html('Unknown.<br>(sold by former Master)');
        }
        text(' ');
        if (s.aback4 === 37) {
          text('High Treason.');
        }
        text(' ');
        if (s.aback4 === 38) {
          text('Asset violations.');
        }
        text(' ');
        if (s.aback4 === 39) {
          html('Unknown.<br> (sold by former Mistress)');
        }
        text(' ');
        if (s.aback4 === 40 || s.aback4 === 43) {
          text('Asset Violations.');
        }
        text('  ');
        if (s.aback4 === 41 || s.aback4 === 44 || s.aback4 === 45) {
          html('Unknown<br>(Contract transfer)');
        }
        text(' ');
        if (s.aback4 === 42) {
          text('Captured Enemy (Order of The Red Tide)');
        }
        text(' ');
        if (s.aback4 === 46) {
          text('Asset forfeit.');
        }
        text(' ');
        if (s.aback4 === 48) {
          text('Depraved actions.');
        }
      });
    });
  }
}
