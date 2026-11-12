// Migrated from Twine passage "JokeTexts" (tags: nobr).
import { el, html, include, random, s, show, t, text, values } from '../../api';

export const meta = { name: 'JokeTexts', tags: ['nobr'] };

export default function p_JokeTexts() {
  if (s.event === 1 && s.pfocus === 5) {
    if (s.round === 1) {
      text(
        "While placing your GM screen and sorting out the dice from your brother's old collection of RPG rarities, you decide to pull a nerdy joke that you hope'll be welcomed in a situation like this:",
      );
    } else {
      text('To top this evening, you decide to pull a nerdy joke:');
    }
  } else {
    text("You decide to say something smart and funny, hoping it'll create a few laughs:");
  }
  html('<br><div class="tex8px"><br></div>');
  el('em', {}, () => {
    text('  ');
    if (s.event === 1) {
      text(' ');
      if (s.pfocus <= 2) {
        text('  ');
        if (t.ran === 1) {
          text("Looking at this screen is very good and all, but there's something ");
          if (s.sexfocus >= 1) {
            text('spec… Yes… There we go, ');
            show(t.fuckgirl, '_fuckgirl');
            text('. Take it deeper… Oh, sorry, where was I? Oh!');
          } else {
            text('special going on tonight.');
          }
          text(
            ' Did I tell you about my neighbor? I saw him again the other night. He does the strangest things. One day, he…',
          );
        }
        text(' ');
        if (t.ran === 2) {
          if (s.sexfocus === 2) {
            text("MMh… That's it ");
            show(t.fuckgirl, '_fuckgirl');
            text(
              ". Take it all the way down your throat… Mmh… Sorry, okay, let me tell you something funny, guys. Shit, I'm blown away here. Haha… That's almost a better joke! Anyway, one day when I was walking in The Docks…",
            );
          } else {
            text(
              'Did I tell you about the time I was out walking through the Docks? I was younger back then. Not as well-trained as I am today. Anyway, this guy comes up to me and asks…',
            );
          }
        }
        text(' ');
        if (t.ran === 3) {
          if (t.servants >= 1) {
            show(t.servegirl, '_servegirl');
            text(
              ', one more of these. Quick. Okay, let me tell you a funny joke. I heard this one recently. Where do planets and stars go to study? At The University! Haha! ',
            );
          } else {
            text(
              "Okay let me tell you a funny joke. I got this from an ex-doctor at the implant's facility up in Crystal Heights. Why can’t two Doctors be together? That would be a time pair-o-docs! (Laughter)",
            );
          }
        }
        text(' ');
        if (t.ran === 4) {
          if (s.sexfocus === 1) {
            text("That's it, ");
            show(t.fuckgirl, '_fuckgirl');
            text('. Crawl over to ');
            show(s.name1, '$name1');
            text('. Make me proud. Go deep…');
          } else {
            text('Ah, this night is fantastic. Spending some quality time on the sofa with you');
            if (s.outguests >= 2) {
              text(' guys');
            }
            text('!');
          }
          text(
            " Okay, let me tell you a funny joke. This is a nerdy one. And you only get it if you've watched House Teresto's 100 best classic Sci-fi's. Okay. What do you call someone who doesn’t like the dark side? Darth Hater. Haha, I laughed so hard when I heard that.",
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "Okay, this is a funny joke I've heard recently. Did you know that, in most video games, it’s better to lose your health during the summer and winter seasons? That way you don’t have to worry about fall damage. Haha!",
          );
        }
        text(' ');
        t.answer = 1;
        text(' ');
      }
      text(' ');
      if (s.pfocus === 5) {
        text('  ');
        if (t.ran === 1) {
          text(
            "Hey, by the way, I know this funny joke. Why Can't You Trust Atoms? Because they make up everything. Haha!",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'All this talk about dice and math got me thinking. I know a good joke I heard from this other player once. Okay? Ready? Parallel Lines Have So Much in Common… Too bad they never get a chance to meet. Haha!',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('What does Dwarf have in common with 1D20? They never stop once you start rolling them. Haha!');
        }
        text(' ');
        if (t.ran === 4) {
          if (t.aydenhere === true) {
            text('Hey, Ayden,');
          } else {
            text('Hey, guys,');
          }
          text(
            " why do rogues and thieves in RPGs usually wear medium armor? … Because it's literally made out of 'hide'. (Laughter)",
          );
        }
        text(' ');
        if (t.ran === 5) {
          text('Rogues do it from behind. Bards do it with rhythm. Catching! Yeah, baby.');
        }
        text(' ');
        t.answer = 3;
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.event === 2) {
      text(' ');
      if (s.pfocus === 1) {
        text('  ');
        if (s.round === 1) {
          text(' ');
          if (t.ran === 1) {
            text("Before we start… You'll ");
            if (s.guests >= 2) {
              text('all');
            }
            text(
              ' enjoy this witty comment I overheard a couple of days ago. Why did the tomato blush? Because it saw the salad dressing! Haha! Quite…. Quite funny…',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Oh, I know this fitting joke I read in one of my brother's old magazines. Where do beef burgers go dancing? The meatball. HA!",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Let me tell you something hilarious. This was a long time ago, when I visited The Great Cinematic House once. One of the humorists told the crowd a food related joke that's very fitting tonight; Why do comedians love eggs? No one knows? … They’re easy to crack up.",
            );
          }
          text(' ');
          if (t.ran >= 4) {
            text(
              "Oh. I want to share this quaint joke I heard the other day. What do you get when you pour root beer into a square cup? Beer. HA! It's quite nerdy, I know. ",
            );
            if (s.aca_work >= 1) {
              text('But I am a professor! Just deal with it (smile).');
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text(
              "MM… This was delicious. I love this mushy salad. Oh. Have you heard about Murphy's Law by the way? Yes. Anything that can go wrong will go wrong. How about Cole's Law? No. It's just cabbage in a creamy dressing. Haha!",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Yes. Can't get enough of this. The sea is full of ripe fruit. Isn't that true? Oh, this joke is quite funny. What did one ocean say to the other ocean?... Nothing, it just waved!",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Oh… I think I've eaten too much. Just one more bread and then I'm done. Hey, you heard the rumor going around about butter? Never mind, I shouldn’t spread it. (chuckle)",
            );
          }
          text(' ');
          if (t.ran >= 4) {
            text(
              "Good Moons I'm stuffed! Jikes… Hey, how did the emkid burn his mouth? He ate his pizza before it was cool (laughter).",
            );
          }
          text(' ');
        }
        text(' ');
        t.answer = 4;
        text(' ');
      }
      text(' ');
      if (s.pfocus === 2) {
        text('  ');
        if (t.ran === 1) {
          text(
            "Mmh… I'm stuffed… Nice chow. You wanna hear a funny joke? … What do you call a smiling Arena champion with a piece of hair stuck between his front teeth?... A glad-he-ate-her. HAHA!",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'This was great… I\'m so stuffed. Hey, have you heard this one? Two men meet on opposite sides of Red River.  One shouts to the other, "I need you to help me get to the other side!" The other guy replies, "You\'re on the other side!" Hehe… Funny…',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "Great. Now I don’t have to eat for days. So stuffed… Hey, heard this one? I know I'm a sucker for good jokes. How do you make holy Moon water? You boil the hell out of it. Hah!",
          );
        }
        text(' ');
        if (t.ran >= 4) {
          text(
            "Jikes… I'm so full… This was better than the Golden Dragon. … Hey, did you hear about the new restaurant up in Whitehaven called Karma? There's no menu—you get what you deserve. Hehe…",
          );
        }
        text(' ');
        t.answer = 4;
        text(' ');
      }
      text(' ');
    }
    text('   ');
    if (s.event === 3) {
      text(' ');
      if (s.pfocus !== 3 && s.pfocus !== 5) {
        text('  ');
        if (t.ran === 1) {
          text('Hey! Ever heard about that guy who used to play the violin at a rock party? Well, here it goes…');
        }
        text(' ');
        if (t.ran === 2) {
          text('Oh, ');
          if (t.fems >= 1) {
            text(
              "This might be a little lewd when there's girls around. Anyway, what did the pussy say to the cock when he came knocking at the door?",
            );
          } else {
            text(
              'Hey, guys, listen to this. What happens when a cock gets declined too many times? He takes the backdoor! Haha! ',
            );
            t.bad = true;
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "Hey, how's everybody doin'? Wanna hit the roof later? … No, I mean the ceiling! Haha! Because we're gonna bounce around so much. ",
          );
          t.bad = true;
        }
        text(' ');
        if (t.ran === 4) {
          if (t.fems >= 2) {
            text(
              "Hey, girls… I think I saw that Awkward Cat again today. Little wroolie. Oh, I have a great cat joke. Cover your ears if you're too prudent. … What do you do when your cat's dead? Play with the neighbor's pussy instead. Haha!",
            );
          } else {
            text(
              "Haha… I hope you're having a great time. Hey. What do you call the lesbian version of a cock block? A beaver dam! Haha!",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "Okay, who farted? Who's the guilty one? Okay… You had this one coming… What did one butt cheek say to the other? Together, we can stop this crap. Haha!",
          );
        }
        text(' ');
        t.answer = 6;
        text(' ');
      }
      text(' ');
      if (s.pfocus === 5) {
        text('  ');
        if (t.ran === 1) {
          if (t.fcs >= 2) {
            text(
              "Hey, girls crawling on all fours! You're in for a rough ride tonight. I have a joke for ya! What comes after 69? Mouthwash. Haha. Enjoy.",
            );
          } else {
            text(
              'Hey, everybody! What does one saggy boob say to the other saggy boob? "If we don\'t get some support, people will think we\'re nuts." Haha… So funny…',
            );
          }
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "Okay. Are you feeling the bass? Woho! This party's gonna rock. Okay. Listen to this. I was wondering, why does a sledgehammer appear larger the closer it gets? Then, it hit me. … Haha… Sorry. Just me trying to be funny.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('Wow. Listen to this. 190 bpm! Fuuuck! Do you know what BPM stands for? Big Pussy Magnet. Yeaaah! ');
        }
        text(' ');
        if (t.ran === 4) {
          if (t.fems >= 2) {
            text(
              'Hey girls, cover your eyes if you don’t want to laugh. And if you\'re too prudent. What does the old rent lady at Divine Juices say as clients leave? "Thanks for coming!" Haha!',
            );
          } else {
            text('Hey, ');
            show(s.name1, '$name1');
            text(
              ". The discussion we had about girls being so fucking spoiled? Listen to this joke. Women only call me ugly until they find out how much money I make. Then they call me ugly and poor. And it doesn’t matter if I have 4000 dollars saved. It's still the same.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 5) {
          text('Hey. I heard this one the other day. ');
          if (t.fems >= 2) {
            text('Cover your ears ladies.');
          }
          text(
            ' What do the Sphere Intelligence Ministry and pussies have in common?... One slip of the tongue, and you’re in deep shit. Haha!',
          );
        }
        text(' ');
        t.answer = 7;
        text(' ');
      }
      text(' ');
      if (s.pfocus === 3) {
        text('  ');
        if (t.ran === 1) {
          if (t.fems >= 2) {
            text(
              "Okay, ladies, this is a dirty one so cover your ears if you're too fancy. What's the difference between a pussy and an asshole? One doesn’t take shit! Haha! ",
            );
            t.bad = true;
          } else {
            text(
              'Hey, guys… guys… Do you know why The Moons give men penises? So they’d have at least one way to shut a woman up. Haha!',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'Oh listen to this… The sounds are so fucking awesome. Hey, by the way… What do a woman and a bar have in common? Liquor in the front, poker in the back. Haha!',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "Okay, everyone. Cheers! AND! May I be in moonheaven half an hour before the devil knows I’m dead! Let's party!",
          );
        }
        text(' ');
        if (t.ran >= 4) {
          text(
            "You like this? The music? Well, it's fun. But not as fun as your host! … Did you hear about the actor who fell through the floorboards? He was just going through a stage. Hah! ",
          );
          t.bad = true;
        }
        text(' ');
        t.answer = 8;
        text(' ');
      }
      text('  ');
    }
    text(' ');
  });
  html('<br><div class="tex8px"><br></div>');
  t.charm = true;
  s.skillroll = random(1, 100);
  s.chance = s.mastercharm;
  s.chance -= s.skillroll;
  if (s.skillroll <= 5) {
    s.chance += 20;
  }
  if (s.manipulate <= 69) {
    s.chance -= 10;
  }
  s.chance -= 5;
  if (t.bad === true) {
    s.chance -= 25;
  }
  s.chance += s.chance2;
  if (s.chance >= 1) {
    text(' ');
    include('Success');
    html('<br><div class="tex8px"><br></div> Your jovial initiative gets a positive response. ');
    if (s.guests >= 2) {
      text('One of your guests says');
    } else {
      show(t.girlname, '_girlname');
      text(' says with a smile');
    }
    html(': <br><div class="tex8px"><br></div>');
    el('em', {}, () => {
      text(' ');
      if (t.answer === 1) {
        text(' ');
        if (t.ran2 === 1) {
          text('Haha… Stop it… I need to focus on the screen here, okay?');
        }
        text(' ');
        if (t.ran2 === 2) {
          text("Haha, you're so funny.");
        }
        text(' ');
        if (t.ran2 === 3) {
          text("You're a real class act! Haha, so funny.");
        }
        text(' ');
        if (t.ran2 === 4) {
          text("Stop it, I'm gonna pee my pants… You're so funny.");
        }
        text(' ');
        if (t.ran2 === 5) {
          text("Aww… Stop it… Shit, you're so funny. ");
          if (s.action3 === true) {
            text('I need another beer!');
          } else {
            text("Too bad we're missing out on beer. I want one! And I guess Roo's closed.");
          }
        }
        text(' ');
      }
      text(' ');
      if (t.answer === 2) {
        text(' ');
        if (t.ran2 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 4) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 5) {
          text('xx');
        }
        text(' ');
      }
      text(' ');
      if (t.answer === 3) {
        text(' ');
        if (t.ran2 === 1) {
          text('Haha… So funny… We nerds will inherit Raana. One day! Haha…');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('That was really funny… I almost peed my pants.');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('Haha… So funny. Man… This is a fun, fucking night, ');
          show(s.pcFirstName, '$pcFirstName');
          text('…');
        }
        text(' ');
        if (t.ran2 === 4) {
          text('Haha, you have to stop it… Okay. Serious. We need to focus.');
        }
        text(' ');
        if (t.ran2 === 5) {
          text('Haha, insane… So funny…');
        }
        text(' ');
      }
      text(' ');
      if (t.answer === 4) {
        text(' ');
        if (s.round === 1) {
          text(' ');
          if (t.ran === 1) {
            text('Haha, funny!');
          }
          text(' ');
          if (t.ran === 2) {
            text("Haha, stop it, okay… That's good one.");
          }
          text(' ');
          if (t.ran === 3) {
            text("You're hilarious! Haha!");
          }
          text(' ');
          if (t.ran >= 4) {
            text('Haha, stop it… Good thing I haven’t eaten anything yet.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text("Stop it, haha… I'm gonna throw up. From laughing too hard… Hah!");
          }
          text(' ');
          if (t.ran === 2) {
            text("No please, I'm too stuffed for good jokes right now. You're too funny! Haha…");
          }
          text(' ');
          if (t.ran === 3) {
            text("Haha, no please, stop. The food's coming up my ears…");
          }
          text(' ');
          if (t.ran >= 4) {
            text("Haha, damn, that was a good one! You're funny…");
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.answer === 5) {
        text(' ');
        if (t.ran2 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 4) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 5) {
          text('xx');
        }
        text(' ');
      }
      text(' ');
      if (t.answer === 6) {
        text(' ');
        if (t.ran2 === 1) {
          text("Haha… You're pretty funny…");
        }
        text(' ');
        if (t.ran2 === 2) {
          text('Haha, stop it. That one was actually quite good.');
        }
        text(' ');
        if (t.ran2 === 3) {
          text("Haha! I'll remember that.");
        }
        text(' ');
        if (t.ran2 === 4) {
          text("You're actually quite funny. We should do this more often!");
        }
        text(' ');
        if (t.ran2 === 5) {
          text('Haha, stop it! That was funny…');
        }
        text(' ');
      }
      text(' ');
      if (t.answer >= 7) {
        text(' ');
        if (t.ran2 === 1) {
          text("Haha… You're so bad that you're good!");
        }
        text(' ');
        if (t.ran2 === 2) {
          text('Haha, that was such a bad joke, but you tell it so well!');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('Oh gosh… Haha… That was funny!');
        }
        text(' ');
        if (t.ran2 === 4) {
          text("Stop it, you're killing me! Stop being such a good host!");
        }
        text(' ');
        if (t.ran2 === 5) {
          text('Haha, stop it, please! I wanna focus on the party. Haha!');
        }
        text(' ');
      }
      text(' ');
    });
    html('<br><div class="tex8px"><br></div>');
    for (t.gue of values(s.npc)) {
      text(' ');
      if (t.gue.atparty === 1 && t.gue.traitjaded <= 50) {
        show(t.gue.girlnames, '_gue.girlnames');
        html(' <strong>Happiness (+2)</strong> and <strong>Affection (+1)</strong> toward you have increased!<br>');
        t.gue.happiness += 2;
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
    html('<br><div class="tex8px"><br></div> You\'re unsuccessful in rousing your company.  ');
    if (s.guests >= 2) {
      text('One of your guests says after a short moment of awkwardness:');
    } else {
      show(t.girlname, '_girlname');
      text(' says while trying to avoid eye contact:');
      t.girlsay = true;
    }
    html('<br><div class="tex8px"><br></div>');
    el('em', {}, () => {
      text(' ');
      if (t.answer === 1) {
        text(' ');
        if (t.ran2 === 1) {
          text('Haha! (Whisper) Soo… Dorky…');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('Ehm… Hehe… Th… That was funny…');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('Haha, very funny…');
        }
        text(' ');
        if (t.ran2 === 4) {
          text('Haha, that… was great! (Whisper) Dork…');
        }
        text(' ');
        if (t.ran2 === 5) {
          text('Wow… That was…I don’t know what to say.');
        }
        text(' ');
      }
      text(' ');
      if (t.answer === 2) {
        text(' ');
        if (t.ran2 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 4) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 5) {
          text('xx');
        }
        text(' ');
      }
      text(' ');
      if (t.answer === 3) {
        text(' ');
        if (t.ran2 === 1) {
          text('(Whisper) So fucking dorky…');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('Ehm… Okay… Yeah. Never heard that one before.');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('Ha. Ha… Funny…');
        }
        text(' ');
        if (t.ran2 === 4) {
          text("Okay, let's continue this show now, okay? ");
        }
        text(' ');
        if (t.ran2 === 5) {
          text('Ehm… Haha… Funny…');
        }
        text(' ');
      }
      text(' ');
      if (t.answer === 4) {
        text(' ');
        if (t.ran2 === 1) {
          text('Ehm, hahah… So funny…');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('Sorry, I didn’t catch the last words there…');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('Oh. He. He… Nice one.');
        }
        text(' ');
        if (t.ran2 === 4) {
          text('Sorry, that was too advanced for me…');
        }
        text(' ');
        if (t.ran2 === 5) {
          text('Sorry, I have something stuck in my ear…');
        }
        text(' ');
      }
      text(' ');
      if (t.answer === 5) {
        text(' ');
        if (t.ran2 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 2) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 3) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 4) {
          text('xx');
        }
        text(' ');
        if (t.ran2 === 5) {
          text('xx');
        }
        text(' ');
      }
      text(' ');
      if (t.answer === 6) {
        text(' ');
        if (t.girlsay !== true) {
          text(' ');
          if (t.ran2 === 1) {
            text('Ehm. Okay, brother.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text("Brother, you're not made out for being a comedian. At least you know how to throw a party! Cheers!");
          }
          text(' ');
          if (t.ran2 === 3) {
            text("Haha. You're so fucking lame.");
          }
          text(' ');
          if (t.ran2 === 4) {
            text("Haha. Lame. But that's funny too in away. Hey, don’t look sad, ");
            show(s.pcFirstName, '$pcFirstName');
            text('.');
          }
          text(' ');
          if (t.ran2 === 5) {
            text("Haha, you're pathetic! Cheers to that.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.will <= 4) {
            text(' ');
            if (t.ran2 === 1) {
              text('Ha. Ha. You are such a funny man, Master (fake smile).');
            }
            text(' ');
            if (t.ran2 === 2) {
              text('Wow. Haha. You. Are the funniest man in Ikaanos.');
            }
            text(' ');
            if (t.ran2 === 3) {
              text(
                "Wow, Master! Please, please start as a comedian at The Golden Dragon. You're the funniest guy on the planet (fake smile).",
              );
            }
            text(' ');
            if (t.ran2 === 4) {
              text("You rule, Master! You're best! And funniest!");
            }
            text(' ');
            if (t.ran2 === 5) {
              text("Wow. Master, your humor is divine. The Moons must've special plans for you (fake smile).");
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran2 === 1) {
              text("Very… quirky. Nice. Ehm… I'm gonna fetch me a glass of water. Be right back.");
            }
            text(' ');
            if (t.ran2 === 2) {
              text('Sorry, what was that? The music is a bit too loud.');
            }
            text(' ');
            if (t.ran2 === 3) {
              text('Sorry, I didn’t get that last one. Music is too loud.');
            }
            text(' ');
            if (t.ran2 === 4) {
              text('What was that? Oh… Ah… Yeah… Me too.');
            }
            text(' ');
            if (t.ran2 === 5) {
              text("I didn’t catch that. Are we discussing the weather? It's SO LOUD IN HERE!");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.answer >= 7) {
        text(' ');
        if (t.girlsay !== true) {
          text(' ');
          if (t.ran2 === 1) {
            text('Wow. That was…. Very special.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text(' ');
            if (t.bad === true) {
              text(
                'Seriously? Haha, your joke was so bad it deserves a joke of its own. Oh, wait. You were serious? Sorry.',
              );
            } else {
              text('Wow… Haha… (Whisper) Shit…');
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 3) {
            if (t.bad === true) {
              text("Haha, that was the worst joke I've ever heard… Ehm… You were serious?");
            } else {
              text('Wow. Nice joke… Haha… (Fake smile)');
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 4) {
            text('Haha. Very. Funny. (Fake smile)');
          }
          text(' ');
          if (t.ran2 === 5) {
            text('OH. Haha… (Fake smile)');
          }
          text(' ');
        } else {
          text(' ');
          if (t.willpower >= 5) {
            text(' ');
            if (t.ran2 === 1) {
              text('Wow… Hey… Chill…');
            }
            text(' ');
            if (t.ran2 === 2) {
              text('Ehm… Okay (troubled sigh)…');
            }
            text(' ');
            if (t.ran2 === 3) {
              text('Ehm… That was… Funny.');
            }
            text(' ');
            if (t.ran2 === 4) {
              text('Okay. Ehm, sorry, didn’t hear that last word?');
            }
            text(' ');
            if (t.ran2 === 5) {
              text('Sorry, what was that, Sir?');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran2 === 1) {
              text('Ha. Ha. You are a funny man, Master (fake smile).');
            }
            text(' ');
            if (t.ran2 === 2) {
              text('Wow. Haha. You. Are the funniest man in Ikaanos.');
            }
            text(' ');
            if (t.ran2 === 3) {
              text(
                "Wow, Master! Please, please start as a comedian at The Golden Dragon. You're the funniest guy on the planet (fake smile).",
              );
            }
            text(' ');
            if (t.ran2 === 4) {
              text("You rule, Master! You're best! And funniest!");
            }
            text(' ');
            if (t.ran2 === 5) {
              text("Wow. Master, your humor is divine. The Moons must've special plans for you (fake smile).");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
}
