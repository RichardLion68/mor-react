// Migrated from Twine passage "SlaveSay" (tags: nobr).
// @ts-nocheck -- passage is too large for TypeScript control-flow analysis (TS2563); consider splitting it into smaller passages
import { action, el, hovertip, html, include, linkReplace, popup, random, s, show, t, text } from '../../api';

export const meta = { name: 'SlaveSay', tags: ['nobr'] };

export default function p_SlaveSay() {
  if (s.activeslave >= 2) {
    text(' ');
    t.secgirlname = s.avLoad_girlname;
    text(' ');
    t.sectraitpure = s.avLoad_traitpure;
    text(' ');
    t.secgirlid = s.avLoad_girlid;
    text(' ');
    t.sexhappiness = s.avLoad_happiness;
    text(' ');
  } else {
    text(' ');
    t.secgirlname = s.avIn_girlname;
    text(' ');
    t.sectraitpure = s.avIn_traitpure;
    text(' ');
    t.secgirlid = s.avIn_girlid;
    text(' ');
    t.sexhappiness = s.avIn_happiness;
    text(' ');
  }
  if (s.cslot4 >= 50) {
    t.tempgirl = s.cs4_name;
    t.tempgirlid = s.cs4_girlid;
    text(' ');
  }
  if (s.cslot3 >= 50) {
    t.tempgirl = s.cs3_name;
    t.tempgirlid = s.cs3_girlid;
    text(' ');
  }
  if (s.cslot2 >= 50) {
    t.tempgirl = s.cs2_name;
    t.tempgirlid = s.cs2_girlid;
    text(' ');
  }
  if (s.cslot1 >= 50) {
    t.tempgirl = s.cs1_name;
    t.tempgirlid = s.cs1_girlid;
    text(' ');
  }
  if (t.bathtalk === true) {
    text('  ');
    if (s.girlid === 1) {
      text('  ');
      if (s.descroll3 === 1) {
        text('Haha, no I don’t wanna do that. Sounds worse than a charuck! And those are really scary lizards.');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          "Haha, I'll remember that. I visited that place once. I followed Mr. Robart there on a trade mission once when I was 14. Interesting place.",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          text(
            "Thanks. Yeah, those cupboards you have now are so big. I'm not tall enough. I feel like a child working there.",
          );
        } else {
          text("I know, It's even better than the kitchen at my old master. So fancy.");
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text('Oh… Ehm… That does sound weird!');
      }
      text(' ');
      if (s.descroll3 === 5) {
        if (s.av_ranged <= 30 && s.av_melee <= 30) {
          text(
            "I'll stay in the background. I'm so tiny. I'll just get hurt. But I guess I'm in… skilled hands, should anything violent happen.",
          );
        } else {
          text('Yeah, more people means more firepower. Lucky I got you if anything would happen.');
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 2) {
      text('  ');
      if (s.descroll3 === 1) {
        text("Yeah. I've seen those bitches several times. Not to be messed with.");
      }
      text(' ');
      if (s.descroll3 === 2) {
        text("I've been there several times. Didn’t I tell you? Haha, but I agree. It's a special place.");
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          if (s.willpower >= 15) {
            text(
              "Haha, when I'm occasionally acting as your maid that is. You should let a more lenient girl take care of that. ",
            );
            if (s.avatars >= 2 && s.avIn_willpower <= 19) {
              text(' Like ');
              show(s.avIn_girlname, '$avIn_girlname');
              text(". She's perfect for the job.");
            }
          } else {
            text('Yes, of course. Would be much better.');
          }
        } else {
          text("I have to agree. It is. Not something I'm used to.");
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          'Yeah, they do have some oddities up there. We used to make tents out of snakeskin by the way. When I lived with my old gang. I never got wet. ',
        );
        if (s.masterlove >= 80 || s.likesadist >= 40) {
          text('(Smile) But I do get wet thinking about that cock of yours…');
        }
      }
      text(' ');
      if (s.descroll3 === 5) {
        if (s.masterlove >= 60) {
          text("Haha, it's enough with just you and me, baby. We could take on the world together.");
        } else {
          text("Haha, yeah. Rather logical, though. Isn't it? ");
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 3) {
      text('  ');
      if (s.descroll3 === 1) {
        text('I love hearing that one. Not many know silver dragons are completely blind.');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          "I've heard there's no slavery up there. How do they get by? I know we slaves are the backbone of Ikaanos. Ikaanos wouldn't exist if it wasn’t for us.",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          text('I manage in either way. But yeah, that does sound fabulous, ');
          show(s.callname, '$callname');
          text('.');
        } else {
          text(
            "I'm such a lucky girl. Having access to something… Something that I only thought existed on the Mastersphere.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          'My… My first master loved dressing me up in snakeskin. I was very young then… Felt so odd. But it was better than walking around naked, which he also forced me to do. Anyway, haha, yes, that is an odd occurrence!',
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        if (s.masterlove >= 40) {
          text("And you know I'll be at your side, ");
          show(s.callname, '$callname');
          text('.');
        } else {
          text("You're an expert warrior. I feel so safe in your presence.");
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 4) {
      text('  ');
      if (s.descroll3 === 1) {
        text(
          'Those beasts are not to be messed with. I remember how a herd of them attacked a village outside New Eden once. I was a child. But I can still see the flames at the horizon when I close my eyes. Over a hundred good people lost their lives.',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text("Hey, what? That's my home. I was born there. I thought you knew that.");
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          text(
            "You know how a kitchen looks like in New Eden, right? A fireplace. A kettle. And a metal spoon if you're lucky. This will do fine.",
          );
        } else {
          text("This is… Wow. Haha… Almost too much. I can't understand half of all the stuff you've placed in there.");
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          "Snakeskin is actually a sought-after material elsewhere too. You know you can sell snakeskin for double price at Kingsport market? Don't sell it here in Redhaven! Cyker's been messing with the prices.",
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        text(
          'The best outcome is not facing your enemies at all, right? Haha, just kidding with you… Of course. I understand what you mean.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 5) {
      text('  ');
      if (s.descroll3 === 1) {
        text('The… The only dragon I need is you, ');
        show(s.callname, '$callname');
        text('.');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text("Oww, that place is just a camp for barbarians. I'm more happy here with you, ");
        show(s.callname, '$callname');
        text('.');
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          text("No, please. It's fine the way it is. You don’t have to change anything to satisfy me.");
        } else {
          text(
            "You're the best, wealthiest, and kindest person in Redh… In the entire city! And I'm so happy to be your slave.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text('(');
        if (s.scarefactor >= 3) {
          text('Fake ');
        }
        text('Smile) I… I like to dress up in nothing at all. Just for you, ');
        show(s.callname, '$callname');
        text('.');
      }
      text(' ');
      if (s.descroll3 === 5) {
        if (s.av_ranged >= 40 || s.av_melee >= 40) {
          text('Combat is nothing for me, ');
          show(s.callname, '$callname');
          text(
            '. My purpose is to please you. Make your bed warm. Swallow your cum. Not fighting those terrible raiders. I leave that to real men. ',
          );
        } else {
          text("And I'll always be at your side, ");
          show(s.callname, '$callname');
          text('. Defending you. Even taking a bullet if I need to.');
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 6) {
      text('  ');
      if (s.descroll3 === 1) {
        text(
          "That sounds really scary. I've… I've actually read about them in the Academy. Awful creatures. You know they killed like… a thousand people in New Eden ten years ago?",
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('Haha! Nah, New Eden is for losers. I like Ikaanos better. The pulse. The people.');
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          text("That'd be really nice. Your kitchen is shitty to be honest. ");
          s.defcount += 1;
          text(' ');
          if (s.willpower <= 19) {
            text('Oh, sorry. I.. I didn’t mean to offend you, ');
            show(s.callname, '$callname');
            text('…');
          }
        } else {
          text("I like it. I mean, it could be better but I think you're done a great job with this place.");
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text('Haha, odd indeed… ');
        if (s.likesadist <= 29) {
          text('I don’t like exposing myself too much. I hate it when people stare at me.');
        } else {
          text(
            "There's… something about dressing up and showing off my body to others. I like it. I know I'm young and beautiful. I like the idea of people thinking they want to do naughty things with me. Mmhh… ",
          );
        }
      }
      text(' ');
      if (s.descroll3 === 5) {
        if (s.avatars >= 2) {
          text('That’s you, me, and ');
          show(s.avIn_girlname, '$avIn_girlname');
          text('. The best trio of fighters in Ikaanos. ');
          if (s.av_melee <= 30 && s.av_ranged <= 30) {
            text("Haha, just kidding. I know I'm worthless. ");
            if (s.avIn_girlid === 2) {
              text('But Rebecca… Wow. She knows how to fight!');
            }
          }
        } else {
          text(
            'I like the idea of belonging to a gang of adventurers. Leaving Ikaanos for expeditions… Fighting wrool cats. ',
          );
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 7) {
      text('  ');
      if (s.descroll3 === 1) {
        text(
          "Haha… I did an article on silver dragons once, or Albus Lacertilia as the Academy professors call them. I can confirm that they are completely blind. But they use some kind of sonar, or radar, that scientists haven't properly understood yet. ",
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          "I've actually been at New Eden several times. I visited that place with Mr. Asshole, that old fart who booted me from the White Herald. Nah, I don’t wanna talk about it.",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          text('Hey, ');
          show(s.pcFirstName, '$pcFirstName');
          text(
            ", spend your money on something important instead. It's fine the way it is. Sure, I killed a couple of roaches this morning. But I gave it to that wrool cat kitten living underneath the porch, so at least she's happy.",
          );
        } else {
          text(
            "It is convenient. I can't argue with that. As long as you didn’t do this to impress me or anyone else.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 4) {
        if (s.likesadist >= 30 || s.willpower <= 5) {
          text('Haha… Mmh… I like the sound of that, ');
          show(s.callname, '$callname');
          text('…');
        } else {
          text(" Ah… Yes. They do odd stuff to girls up there. Terrible stuff… But let's not spoil the mood.");
        }
      }
      text(' ');
      if (s.descroll3 === 5) {
        text("Interesting! I should write that article about combat tactics I've been talking about for so long. ");
        if (s.newsroom >= 1) {
          text('Now that I have that nice room downstairs and all!');
        } else {
          text('I just wish I had my own news office… Or a place to work at least.');
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 8) {
      text('  ');
      if (s.descroll3 === 1) {
        text(
          "They're really scary. I saw one once when I lived with my old mast… My old guru. It just rumbled by, like we were nothing. Didn’t care. But the size… Wow…",
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text("(Sigh)… Makes me think about my father… He's still there… But… Nah, sorry. I'm spoiling the mood here.");
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          text("Yeah that'd be lovely. It's rather scruffy right now so it would benefit everyone. ");
          if (s.credit >= 1000 || s.cash >= 15000) {
            text('And I know you can afford it. ');
            if (s.willpower <= 5) {
              text('Not that I command you or anything, ');
              show(s.callname, '$callname');
              text(". I'm your slave. Not the other way around.");
            }
          }
        } else {
          text("I love it too. I'm not used to that kind of luxury.");
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 4) {
        if (s.willpower <= 4 || s.likesadist >= 30) {
          text(
            "Haha, they're a really special bunch of people. Ehm, would you like me to put on something like that after we get up from this tub, ",
          );
          show(s.callname, '$callname');
          text('?');
        } else {
          text("Odd people do odd stuff. It's no more than right to benefit from that.");
        }
      }
      text(' ');
      if (s.descroll3 === 5) {
        if (s.av_ranged <= 40 && s.av_melee <= 39) {
          text(
            "So interesting… I'm still not trained enough for that, though. To join you in any serious battles. Sure I could shot at a wrool cat but nothing larger than that.",
          );
        } else {
          text("I… I think you and I could pack a serious punch. We're both good at it…");
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 9) {
      text('  ');
      if (s.descroll3 === 1) {
        if (s.willpower >= 25) {
          text(
            "Hey, haha, you got a black-haired dragon right here in the bathtub. Watch it or I'll put my claws in you! ",
          );
        } else {
          text('They do sound bad. Good luck I got myself a strong hombre right here, hey.');
        }
        text(' .');
      }
      text(' ');
      if (s.descroll3 === 2) {
        if (s.willpower >= 25) {
          text('What would I be doing in that shithole? Haha, Ikaanos is a megacity. This is my home.');
        } else {
          text("I hope I'll never end up there. I like it here.");
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          text("Yeah, to be honest, amigocho, I think you're right. That place reeks.");
        } else {
          text("What can I say? A girl always wants more, but… I'm satisfied with that. It's fancy, okay.");
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text("Oh, I've seen those snakeskin robes in Amber Mall. Cost more than two thousand dollars.");
      }
      text(' ');
      if (s.descroll3 === 5) {
        if (s.willpower >= 25) {
          text(
            "Combat… it's all about who hits first? My old boyfriend took nine Skyguards with him before travellin' to the Moon's Abode. Oh that was a fancy way to go.",
          );
        } else {
          text('You are a good warrior. There is no question about it, ');
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 10) {
      text('  ');
      if (s.descroll3 === 1) {
        text(
          "Haha… Silver dragons. I think they're rather harmless compared to charucks and red vipers. The prison guards, those who… held me, used to shoot at silver dragons when they passed by the camp. And they just ran away when they heard the guns go off.",
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text("That was funny. I never intend to go there, unless you got special plans. But that's good to know.");
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          text("Believe me, I'm used to much worse. What you have here is fine. ");
          if (s.masterlove >= 70) {
            text(
              "I… I'm used to washing prison guard's dirty underwear… With my ass still aching from when they last raped me. So washing dishes with a cockroach as companion is nothing to scream about.",
            );
          }
        } else {
          text('I cannot imagine anything better than this. Trust me. ');
          if (s.masterlove >= 50 && s.scarefactor <= 0) {
            text(
              "Three years ago, I was a 15-year-old-girl who spent her nights in a prison captain's bed. In a moist, mosquito-infested jungle.  Now, I walk these opulent halls, filled with marvelous stuff. It's… Wow, I don’t know what to say.",
            );
          }
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 4) {
        if (s.masterlove >= 60) {
          text(
            "Haha… They're so stupid… Reminds me… Of the prison camp. It was like a shitty version of the Mastersphere. We had masters. But no sphere. But they used us. Just like the Spheremasters did with their slaves. Some girls were several years younger than me. Ehh… Sorry… Sitting in this tub makes me talk too much about my past.",
          );
        } else {
          text(
            "They're really strange those Spheremasters. Looking up at the sky, observing that sphere orbiting there… It's so small. But people say it got like, four Whitehaven districts in there. Huge rooms. Thousands of people. ",
          );
        }
      }
      text(' ');
      if (s.descroll3 === 5) {
        text("Yeah. Good point. I've learned a thing or two about combat in my days. But I could always learn more.");
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 11) {
      text('  ');
      if (s.descroll3 === 1) {
        text(' ');
        if (s.willpower >= 25) {
          text(
            "Oh… Silver dragons. They are the staple food for Celior's freedom fighters. Believe me, one silver dragon could feed an entire battalion for three days.",
          );
        } else {
          text(
            "They're big. Really big. I've seen them. In my old life. When I lived with other freedom fighters… Or… Sphere marauders… Or whatever you want to call them.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 2) {
        if (s.willpower >= 25) {
          text(
            'New Eden… Haha… What a beautiful place. Such a shame that the IC made the Davidians their enemies. But Ikaanos got to taste their own medicine. Fucking assholes.',
          );
        } else {
          text("New Eden. Just the name alone is so beautiful. Why can't we all just co-exist…");
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          text("It's fine, really. There are much more important things to attend to. ");
          if (s.willpower <= 19) {
            text('Like you’re your wellbeing, ');
            show(s.callname, '$callname');
            text('. And the future of your family.');
          } else {
            text('Like the injustices and atrocities outside this already way too fancy building.');
          }
        } else {
          text(
            'I like what you have here. Almost reminds me of… the time before my father was killed, and how I used to live back then.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll3 === 4) {
        if (s.quest_smr >= 2) {
          text(
            "I tried one of those sets when I was up there doing my… training. They're pretty uncomfortable. I like the hakusan harness better. Mmh… The way it buries itself deep in between my pussy lips.",
          );
        } else {
          text(
            'Oh I know all about that. Trust me. Spheremasters… They are (incoherent swearing)… The scum of this world…',
          );
        }
      }
      text(' ');
      if (s.descroll3 === 5) {
        if (s.willpower >= 25) {
          text(
            "Haha, don’t speak to me about combat. I've done it all. Jungle warfare, city warfare… I've even waged war in space. Against space marines.",
          );
        } else {
          text("That's a good point, Sir. I'll happily listen to anything. I'm a quick learner.");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 12) {
      text(' ');
      if (s.descroll3 === 1) {
        text(
          'Silver Dragons… They are very beautiful. My father has two statues of them in his garden. I was afraid of them as a child, until he told me they are harmless – if you just stand still.',
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          "I've been to New Eden several times. As a child. There are some very unique flowers growing up there. Just one plant can give you 500 raanic dollars if you find the right buyer.",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          text('I think that is a good idea, ');
          show(s.callname, '$callname');
          text(". Why not? A house's heart is in its kitchen. My mother used to say that before she went away. ");
        } else {
          text('It is, ');
          show(s.callname, '$callname');
          text(
            '. You should be proud. The kitchen. We call it Shinzō in Raikan. A very, very important place of a house.',
          );
        }
      }
      text(' ');
      if (s.descroll3 === 4) {
        if (s.willpower <= 19) {
          text('Oh, that sounds really special. ');
          if (s.likesadist <= 39) {
            text('And a bit perverted.');
          } else {
            text('Maybe ');
            show(s.callname, '$callname');
            text(" wants to see his obedient slave in a bikini after we're done here?");
          }
        } else {
          text(
            "Pelts, leather and skins… My father calls that Warui – it's bad business. Not profitable. Too dirty. Takes too much time.",
          );
        }
      }
      text(' ');
      if (s.descroll3 === 5) {
        if (s.willpower <= 19) {
          text('You know best, dear ');
          show(s.callname, '$callname');
          text('. I trust you, if we end up in battle.');
        } else {
          text('You sound almost like a Raikan poem talking like that. Painting it with your words. Haha.');
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 13) {
      text(' ');
      if (s.descroll3 === 1) {
        text(
          "Haha… Silver Dragons. Did you know they carry a really, really rare poison in a gland that they don't use anymore?",
        );
      }
      text(' ');
      if (s.descroll3 === 2) {
        text(
          "That's a very beautiful place. New Eden. I've been there two times before arriving here at your household. They are really primitive up there, but also use medicinal plants in ways that even astonishes a doctor down here in Ikaanos.",
        );
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          text(
            "Haha, yeah, I agree our kitchen have some shortcomings. But we'll get it sorted out eventually. There's a time for everything.",
          );
        } else {
          text(
            "It's fantastic. I agree. Easy to work in. I can even mix herbs and medicines in there without risking contamination. Which is rare for Redhaven. Haha…",
          );
        }
      }
      text(' ');
      if (s.descroll3 === 4) {
        text('Oow… That sounds, strange. Haha… And expensive.');
      }
      text(' ');
      if (s.descroll3 === 5) {
        if (s.av_ranged <= 49) {
          text('I was never taught the ways of combat as a child. I put my trust in you, should any danger arise.');
        } else {
          text(
            "You've trained me well, Sir, and I consider myself to be adept in the arts of combat. However, I still lack that… connection you get if you start training already as a child. I had a very quiet upbringing.",
          );
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 14) {
      text(' ');
      if (s.descroll3 === 1) {
        if (s.broway >= 30) {
          text(
            'A silver dragon. Old Master Joseph used to say that he would throw me to the silver dragons if I didn’t do as he said. Haha… Now I know they are relatively harmless then…',
          );
        } else {
          text(
            'Did you know that your dear brother once fled from a silver dragon? Have I told you that already? Well, he was always searching for something. The next… Grand experience… ',
          );
          if (s.broway === 24) {
            text('(Whisper) While not exploring my young body with his cock…');
          }
        }
      }
      text(' ');
      if (s.descroll3 === 2) {
        if (s.broway >= 30) {
          text(
            'I… I followed your brother to New Eden once. Well… We didn’t get very far as we ran out of money. Master Joseph tried to whore me to some recluse men at this town called Carrow… Something. But it didn’t get us enough to hire horses anyway.',
          );
        } else {
          text('Oh, I better watch out for those people in the future. Haha!');
        }
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.broway <= 19) {
          text(' ');
          if (s.kitchen <= 2) {
            text(
              "I don't think you're being fair now, Master. Daddy… Ehm, I mean, Master Joseph loved his kitchen, especially with me in it. We had some really nice moments together in that room.",
            );
          } else {
            text(
              "You've really lifted this place to new… levels. I've lived here for so long that I've gotten used to all the misery. Not that dear dad… Ehm, Master Joseph didn’t care about his household. He was just… unlucky all the time. Unlucky with money.",
            );
          }
          text(' ');
        } else {
          if (s.kitchen <= 2) {
            text(
              "I think it's about time. I don’t know how many times I've felt nauseous inside that old room. It stinks. You're doing this place a good favor, ",
            );
            show(s.callname, '$callname');
            text('.');
          } else {
            text("I have to really thank you for all you've done with this old heap of crumbling bricks. The ");
            show(s.pcLastName, '$pcLastName');
            text(" household really needed a facelift. And you've done it.");
          }
          text(' ');
        }
      }
      text(' ');
      if (s.descroll3 === 4) {
        if (s.broway <= 19) {
          text(
            "That's odd indeed. But I remember how your brother loved when I dressed up in bikinis. He never did anything… strange, but he always smiled when he saw me. Like a young boy getting a bowl of candy. Haha… Sorry, that was a bit too personal maybe (blush).",
          );
        } else {
          text(
            "I guess… That's more common than what you might think. Your brother… always forced me to wear bikinis during the day. He told me it was because his house was so warm between the monsoons.",
          );
        }
      }
      text(' ');
      if (s.descroll3 === 5) {
        if (s.broway >= 30) {
          text(
            "And push your slaves to the front first. That was your brother's motto, at least. Not be best tactical choice maybe… Your way is much, much better, ",
          );
          show(s.callname, '$callname');
          text('.');
        } else {
          text(
            "Interesting. I'll stay close to you next time we face off against enemies. You seem to know what you're talking about (smile).",
          );
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 15) {
      text(' ');
      if (s.descroll3 === 1) {
        if (s.willpower <= 19) {
          text(
            "Indeed. Haha. You're so funny. I've had a few run-ins with those myself, back when I did adventures outside Kingsport.",
          );
        } else {
          text(
            'Haha. I know how to handle a silver dragon. You might see me as a city girl, but I actually grew up out on the field. As a pureblooded adventurer.',
          );
        }
      }
      text(' ');
      if (s.descroll3 === 2) {
        if (s.willpower <= 19) {
          text("Haha! You're the funniest guy I know. ");
          if (s.masterage >= 40) {
            text('I love your dad jokes! … Daddy. (smile)');
          }
        } else {
          text('Kingdom of David. Yeah. So much happening up there now I don’t even know if you should joke about it.');
        }
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          text(
            "Scandals? Haha. It's fine. I mean, I'm used to a spunk-covered sink behind that backstage chamber at Furry's. This is like a palace for me.",
          );
        } else {
          text(
            "Absolutely. It's fantastic. I'm used to far worse, trust me. Living here feels like living on the Mastersphere or something.",
          );
        }
      }
      text(' ');
      if (s.descroll3 === 4) {
        if (s.willpower <= 19) {
          text(
            "I'd really like to dress up for you sometimes, Sir. Maybe… with something that's even more revealing than snakeskin bikinis? (smile)",
          );
        } else {
          text(
            'That sounds hot! You should get me a pair of those. If you don’t prefer me walking around naked all day.',
          );
        }
      }
      text(' ');
      if (s.descroll3 === 5) {
        if (s.willpower <= 19) {
          text("When it comes to combat, I'll leave all that to you, ");
          show(s.callname, '$callname');
          text(". You're one of Ikaanos' best fighters! ");
          if (s.ranged <= 49) {
            text('(fake smile)');
          }
        } else {
          text(
            "Well, you're a powerful man, I guess getting an additional two men to your combat squad isn't too hard. ",
          );
          if (s.av_ranged <= 49 && s.av_melee <= 49 && s.masterlove >= 65) {
            text("I'll be here waiting to give you a blowjob once you return home. (smile)");
          }
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 16) {
      text(' ');
      if (s.descroll3 === 1) {
        if (s.willpower <= 19) {
          text("You're so cool, Master. You've really experienced it all.");
        } else {
          text('But what do you do if you run into an Aimee beast? Ha! You don’t know that, do you? Haha.');
        }
      }
      text(' ');
      if (s.descroll3 === 2) {
        text("Oh. I'd really like to go there one day. I'm a true adventure girl and you know that.");
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.kitchen <= 2) {
          text("It doesn’t matter to me. The kitchen you have is better than what I had growing up, that's for sure.");
        } else {
          text(
            "It's like something from the Mastersphere. I can't find my way in there no matter how much I try. Haha.",
          );
        }
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          "Remember to buy me a new pair next time, Master. I love testing new clothes. Well, I love testing everything that's new. ",
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        if (s.willpower <= 19) {
          text("You're such a good warrior, Sir. I'm happy to share this bath with you.");
        } else {
          text(
            'Yeah, kinda obvious isn’t it? A group is always better, especially if the group has trained together in the past. Three people can be almost invincible in combat.',
          );
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 17) {
      text(' ');
      if (s.descroll3 === 1) {
        if (s.willpower <= 19) {
          text("Haha. You're so funny, ");
          show(t.callname, '_callname');
          text('!');
        } else {
          text('That was a really bad joke. Typical Redhaven slander. You guys on the mainland are so dorky.');
        }
      }
      text(' ');
      if (s.descroll3 === 2) {
        if (s.willpower <= 19) {
          text("Wow. I'd like to go there someday.");
        } else {
          text('You Redhavenites have such… rustic jokes. Very "funny".');
        }
      }
      text(' ');
      if (s.descroll3 === 4) {
        if (s.willpower <= 19) {
          text('Haha. Very funny (fake smile)!');
        } else {
          text("But I guess you'd like having a harem of bikini-clad young girls running around here?");
        }
      }
      text(' ');
      if (s.descroll3 === 3) {
        text(
          'You should see the kitchen we had in Em-City. It was larger than this house. Well, maybe not, but it was unprecedented. ',
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        text('Sounds smart (smile)!');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 18) {
      text(' ');
      if (s.descroll3 === 1) {
        text('(Laugher) That was actually funny, Tuwa.');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('What a special place that sounds like.');
      }
      text(' ');
      if (s.descroll3 >= 3) {
        text("(Laughter) Tuwa, you talk too much. Let's just enjoy the water. ");
        if (s.willpower <= 4) {
          text('Oh, sorry if I upset you with my words, Master. My old personality is still… not all dead.');
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid >= 19 && s.girlid !== 42) {
      text(' ');
      if (s.descroll3 === 1) {
        if (s.willpower <= 19) {
          text("(Smiles) You're the coolest guy around.");
        } else {
          text('Wow. That sounds intriguing.');
        }
      }
      text(' ');
      if (s.descroll3 === 2) {
        text("Adventures. I think I've almost had enough of that.");
      }
      text(' ');
      if (s.descroll3 === 3) {
        text("That's good – to stay upgraded. (Smiles) You have a reputation to care for, right? ");
      }
      text(' ');
      if (s.descroll3 === 4) {
        text('Hmm. How very peculiar.');
      }
      text(' ');
      if (s.descroll3 === 5) {
        text('Combat tactics? Yeah, I leave that to you.');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 42) {
      text(' ');
      if (s.descroll3 === 1) {
        if (s.willpower <= 9) {
          text("You're really funny, ");
          show(s.callname, '$callname');
          text(". I'm so happy to be here. This bathtub beats Virax springs any day.");
        } else {
          text("Interesting. And I thought I'd heard everything at Virax Springs. (laughter)");
        }
      }
      text(' ');
      if (s.descroll3 === 2) {
        if (s.willpower <= 9) {
          text("I'll be glad to have you at my side if we ever go there, Sir.");
        } else {
          text(
            'Mr. Robert frequently visited New Eden. He said roughly the same – that one should stay away (laughter).',
          );
        }
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('Mmmh… All this talk about the kitchen makes me hungry.');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text(
          "Oh, I've worn one of those back when I worked at Virax. The friction they create is out of this world. It looked like whip marks! Everyone thought I'd been a bad girl who'd tasted the wrath of the brotherhood.",
        );
      }
      text(' ');
      if (s.descroll3 === 5) {
        text("I'm used to being alone – better to avoid combat than engaging it. Right? ");
        if (s.willpower <= 14) {
          text('Although you know best, ');
          show(s.callname, '$callname');
          text('.');
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 99) {
      text(' ');
      if (s.descroll3 === 1) {
        if (s.willpower <= 19) {
          text('xx');
        } else {
          text('xx');
        }
      }
      text(' ');
      if (s.descroll3 === 2) {
        if (s.willpower <= 19) {
          text('xx');
        } else {
          text('xx');
        }
      }
      text(' ');
      if (s.descroll3 === 3) {
        if (s.willpower <= 19) {
          text('xx');
        } else {
          text('xx');
        }
      }
      text(' ');
      if (s.descroll3 === 4) {
        if (s.willpower <= 19) {
          text('xx');
        } else {
          text('xx');
        }
      }
      text(' ');
      if (s.descroll3 === 5) {
        if (s.willpower <= 19) {
          text('xx');
        } else {
          text('xx');
        }
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (t.arenasay === true) {
    text(' ');
    t.liking = 0;
    text(' ');
    if (t.npc.discipline >= 60) {
      t.liking += 1;
    }
    text(' ');
    if (t.npc.happiness >= 70 || t.npc.masterlove >= 70) {
      t.liking += 2;
    }
    text(' ');
    if (t.npc.happiness <= 29) {
      t.liking -= 1;
    }
    text(' ');
    if (t.npc.ranged <= 29) {
      t.liking -= 1;
    }
    text(' ');
    if (t.npc.melee <= 29) {
      t.liking -= 1;
    }
    text(' ');
    if (t.npc.health <= 29) {
      t.liking -= 1;
    }
    text(' ');
    if (t.npc.girlid === 2) {
      t.liking += 1;
    }
    text(' ');
    if (t.npc.girlid === 1) {
      t.liking -= 1;
    }
    text(' ');
    if (t.npc.str <= 34) {
      t.liking -= 1;
    }
    text(' ');
    if (t.npc.ranged >= 80) {
      t.liking += 1;
    }
    text(' ');
    if (t.npc.melee >= 69) {
      t.liking += 1;
    }
    text(' ');
    if (t.npc.melee >= 80) {
      t.liking += 1;
    }
    text(' ');
    if (s.justfight === 1) {
      t.liking += 1;
    }
    text(' ');
    t.ran = random(1, 5);
    html(' <strong>You: </strong>');
    el('em', {}, () => {
      text(' ');
      if (t.ran === 1) {
        text('How are you holding out here? ');
        if (t.npc.willpower <= 5) {
          text("You're obedient? Just like you are at home?");
        } else {
          text('Not causing any trouble I hope?');
        }
        text(' ');
        if (t.npc.girlid === 11) {
          text("The Mastersphere's used to seeing you fight. Now you can finally do it, down on Raana.");
        }
      }
      text(' ');
      if (t.ran === 2) {
        text(' ');
        if (t.npc.age <= 19) {
          text("How's my little teenage gladiatrix holding out? Taking one for the team?");
        } else {
          text("Everyone's treating you okay? Bed's not too hard? How's the food?");
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "How's my sexy, fancy gladiatrix doing? Are they treating you okay? You're not getting raped by all those brutes holding out in the men's dorm?",
        );
      }
      text(' ');
      if (t.ran === 4) {
        if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
          text("So, how's my angry, little gladiatrix doing? Taking one for the team?");
        } else {
          text('How are you holding out, ');
          show(t.npc.girlname, '_npc.girlname');
          text('?');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 5) {
        text("You like it here? The training's good? How's the food? Not too sweet I hope?");
      }
      text(' ');
    });
    html('<br><br>');
    if (s.justfight === 0) {
      text(' ');
      el('strong', {}, () => {
        el('em', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(
            " has just lost a fight and is in no position to have a normal conversation about how she's feeling right now.",
          );
        });
      });
      text(' ');
    }
    text(' ');
    if (s.justfight !== 0) {
      text(' ');
      if (t.npc.willpower >= 60) {
        text(' ');
        if (t.liking <= -2) {
          text(' ');
          t.arimg = 1;
          text('  ');
          if (t.npc.happiness >= 20) {
            t.npc.happiness -= 1;
          }
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          html(' looks at you with anger and says: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text(
                "Fuck it. This place is terrible. And I might start some trouble here if you don't take me back soon. Didn’t think things could get any worse. ",
              );
              if (t.npc.girlid === 11) {
                text(
                  'And I just wanna throw my sword up at those smug faces. They enjoy this. Looking at the fallen princess fighting for her life…',
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 2) {
              text(' ');
              if (t.npc.age <= 19) {
                text(
                  "I'm not really holding up well at all. This place is terrible. I… I'll end up raped in one of the armory rooms soon if you don't get me out right away!",
                );
              } else {
                text("Terrible. Everything here is fucking terrible. I don't know what to say…");
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "Haha, fuck you. I'll manage through this hell. I'm a strong girl. But I don't know how much more of this I can take. ",
              );
            }
            text(' ');
            if (t.ran === 4) {
              if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
                text('Fuck you asshole. I will not answer that question. (Sobbing)');
              } else {
                text(
                  "It's… It's fucking terrible… (Sobbing) I don't usually cry but… I need to get out from this place. I don't belong here.",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "Haha, you're funny. I hate it here. No, the training's a borderline rape every time and I suspect the food's made from ape shit. Any more questions? ",
              );
              if (t.npc.girlid === 2) {
                text(
                  ' Oh, and my fucking cousin, Lara "the snitch" Higgs, sleeps just a couple of yards away from my bunk. Gotta love this place.',
                );
              }
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.liking >= -1 && t.liking <= 3) {
          text(' ');
          t.arimg = 2;
          text('  ');
          show(t.npc.girlname, '_npc.girlname');
          html(' looks at you with indifference: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text(
                "No, everything's fine. You don’t have to worry. I won't embarrass you. Food's decent. Beds are pretty hard so we get up early and make ourselves busy. ",
              );
              if (t.npc.girlid === 10) {
                text("You know I'm used to much worse than this.");
              }
              text(' ');
              if (t.npc.girlid === 11) {
                text(
                  "I don’t like getting all the attention, considering I'm the famous fallen space princess and all… But I'll manage.",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 2) {
              text(' ');
              if (t.npc.age <= 19) {
                text(
                  "Taking one for the team? What do you mean? (Defiant laughter). I'm not somebody's fuck toy, if that's what you're suggesting. Things are okay. Nothing to worry about.",
                );
              } else {
                text(
                  "Food's okay I guess. Don't… Don't know what to say. Feels like a boarding school. Except for the five hours of physical exercise that we do each day. ",
                );
                if (t.npc.masterlove >= 50) {
                  text(
                    "Oh, by the way, I think our two trainers, Brutus and Philip… I think they're gay. And that's why the Arena Governor put them here with us girls.",
                  );
                }
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text("Ehm… No… And if someone would try it with this girl, I'll make him scream his mother's name.");
            }
            text(' ');
            if (t.ran === 4) {
              if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
                text(
                  "Haha… Asshole… No. I'm part of a team here. That's more than I ever did back at that place of yours…",
                );
              } else {
                text("I guess I'm doing okay. You've got nothing to worry about.");
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "You don't have to worry. I'm not getting fat or anything. Besides, even if they fed us with chocolate, we'd still lose weight from all the training.",
              );
            }
            text(' ');
          });
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (t.npc.willpower >= 6 && t.npc.willpower <= 59) {
        text(' ');
        if (t.liking <= -2) {
          text(' ');
          t.arimg = 1;
          text(' ');
          if (t.npc.happiness >= 20) {
            t.npc.happiness -= 1;
          }
          text('  ');
          show(t.npc.girlname, '_npc.girlname');
          html(' looks at you with hopelessness in her eyes: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('No… I… I don’t know, I… I don’t like it here, okay? ');
              if (t.npc.girlid === 1) {
                text(
                  "And there's… this guard who keeps harassing me. He tried to pull me into his chamber earlier today. Scumbag. Says he's got a thing for Scandinavian girls.",
                );
              } else {
                text("I hate the food, the beds… The trainers. They're creepy.");
              }
              text(' ');
              if (t.npc.girlid === 11) {
                text('And the other girls are constantly harassing me for who I am.');
              }
            }
            text(' ');
            if (t.ran === 2) {
              text(' ');
              if (t.npc.age <= 19) {
                text(
                  "Taking one for the team? What do you mean? There's no team here… I hate it. The other girls are mean, the food's terrible. I wish… I wish I could go back to your household. ",
                );
                if (t.npc.masterlove <= 14) {
                  text("Even if we didn't get along that great together. ");
                  t.npc.masterlove += 1;
                }
              } else {
                text(
                  "I don’t like it here. Food's terrible. I'm gonna be a skeleton in a few weeks. And the trainers are really mean. These two awful guys…",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "No… I… I don’t know what to say… I hate it here. And… It's just a matter of time before one of those guards pulls me into a closet and forces me down on my knees. If you care about me, let me return to your household… Okay?",
              );
            }
            text(' ');
            if (t.ran === 4) {
              if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
                text(
                  "I… I don’t know what to say. I know we didn’t get along, but I'm willing to give it another chance. Please, take me back home. ",
                );
                if (t.npc.masterlove <= 19) {
                  t.npc.masterlove += 1;
                }
              } else {
                text(
                  "It's terrible here. Guards come in to the girl's bathing chamber all the time… Asking us to get up and fetch stuff… completely naked… And the trainers are terrorizing us. It's torture!",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "No, I don’t like it here. It's terrible! Food's awful, the other girls are mean and I don’t get enough sleep… ",
              );
              if (t.npc.girlid === 1 || t.npc.girlid === 6) {
                text(
                  "There's this one girl who's particularly awful. She frightens me. And she's one of the stars… The Dark Pearl…",
                );
              }
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.liking >= -1 && t.liking <= 3) {
          text('  ');
          t.arimg = 2;
          text(' ');
          show(t.npc.girlname, '_npc.girlname');
          html(' looks at you with indifference and says: <br><br>');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text(
                "I… I guess I'm doing fine. You don’t have to worry. I have a couple of friends. The trainers are not too bad. I miss freedom… but I guess I'm in no position to ask for that. ",
              );
              if (t.npc.girlid === 11) {
                text('And yeah, the crowd loves me. Haha…');
              }
            }
            text(' ');
            if (t.ran === 2) {
              if (t.npc.age <= 19) {
                text("Taking one f…? No, I don’t have to take anything. It's okay here, you don’t have to worry.");
              } else {
                text(
                  "I don’t have any specific complaints. I know it could be worse. I've found a nice friend. And I'm getting along with the other girls. It's those guards who're terrible.",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              if (t.npc.likesadist <= 39) {
                text(
                  "No, they don’t have access to our place… Even if I know some girls sneak over to their quarters at night and get their brains fucked out. But I'm doing okay. Nothing to complain about.",
                );
              } else {
                text('I… need to confess  something ');
                show(t.npc.callname, '_npc.callname');
                text(
                  ", that I've heard rumors about gangbangs at night, when some girls sneak over to the men's quarters. But it's strictly prohibited to talk about it. Even if I did… get my ass fucked by ten other men, I wouldn't be allowed to… mention it to anyone… (aroused smile)",
                );
              }
            }
            text(' ');
            if (t.ran === 4) {
              if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
                text("I will not comment on that. I'm doing okay. That's all you need to know.");
              } else {
                text(
                  "I guess I'm doing okay here. Nothing really bad to complain about. Except the food, and the beds, and some of the guards… (fake smile).",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "No, it's... not sweet at all. I'll not gain a single pound here, so you don’t have to worry. Everything else is… okay, I guess. Nothing terrible happening.",
              );
            }
            text(' ');
          });
          text(' ');
        }
        text('  ');
      }
      text(' ');
      if (t.liking <= 3 && t.npc.willpower <= 5) {
        text(' ');
        t.arimg = 1;
        text('  ');
        show(t.npc.girlname, '_npc.girlname');
        html(' looks at you with a fake smile: <br><br>');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('Of… Of course I am, ');
            show(t.npc.callname, '_npc.callname');
            text(
              ". I'm here to make you proud. And I love… this place. Even if I have to taste Philip's cane sometimes.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(' ');
            if (t.npc.age <= 19) {
              text('I… I am, ');
              show(t.npc.callname, '_npc.callname');
              text(
                '. You can count on me to… make you proud. Everything is super-fantastic. You… Don’t have to worry.',
              );
            } else {
              text(
                "Yes, it's… perfect here. I get to taste the whip sometimes, and I might pass out from time to time, but that's just a part of the excellent training… and your generosity.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "I'm doing… excellent. And if I… If I was to get raped, it's just part of the training. It'll make me stronger.",
            );
          }
          text(' ');
          if (t.ran === 4) {
            if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
              text('I… I am, ');
              show(t.npc.callname, '_npc.callname');
              text(
                ". I'm here to improve myself. Making myself a better member of your… fantastic… and wonderful household.",
              );
            } else {
              text("I'm doing just fine. It's fantastic… here. I love it. Even if it hurts sometimes.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 5) {
            text(
              "The… The training's good. The food is… I get the food that I deserve. I love… this place. Don’t worry about me, ",
            );
            show(t.npc.callname, '_npc.callname');
            text('.');
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.liking >= 4) {
        text('  ');
        t.arimg = 2;
        text(' ');
        show(t.npc.girlname, '_npc.girlname');
        html(' smiles at you and responds: <br><br>');
        el('em', {}, () => {
          text(' ');
          if (t.npc.willpower >= 5) {
            text(' ');
            if (t.ran === 1) {
              text("It's… I don’t know what to say. I love it. The friendship. The routine. I've found my place. ");
              if (t.npc.willpower <= 5) {
                text('And… Yes, of course, ');
                show(t.npc.callname, '_npc.callname');
                text(", I'm not gonna embarrass you.");
              } else {
                text('The only trouble I cause is for my enemies. (Smile)');
              }
            }
            text(' ');
            if (t.ran === 2) {
              text(' ');
              if (t.npc.age <= 19) {
                text(
                  'I love it here. I got so many friends. And the trainers, Brutus and Philip, they are so nice to me. Giving me benefits.',
                );
              } else {
                text(
                  'Everything is fantastic here. Well, except for the beds maybe (Smile). Please let me stay. This feels like… a second home.',
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "(Laughs) No… They keep us separated. And just so you know, I love it here. I've already gotten several friends and the routine fits me perfectly.",
              );
            }
            text(' ');
            if (t.ran === 4) {
              if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
                text(
                  'I… The only thing I can say is that I love it here. No matter what. This feels like a real home. Better than… Ehh… Never mind.',
                );
              } else {
                text(
                  "I'm doing just fine. I love it here. There's nothing to complain about. Everyone is treating me nicely. Well, almost everyone… And I got several new friends.",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 5) {
              text("It's a perfect balance of everything. Hearty food, good exercise, friendship, laughs… I love it.");
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text('Yes, ');
              show(t.npc.callname, '_npc.callname');
              text(
                ", I'm doing just fine. And I'm so thankful that you're spending money on having me here. I promise I'll do my best to improve my skills. Thank you so much… If I can… satisfy you in anyway, just say the word, okay?",
              );
            }
            text(' ');
            if (t.ran === 2) {
              if (t.npc.age <= 19) {
                text('I am, ');
                show(t.npc.callname, '_npc.callname');
                text(
                  ". (Smile) And I love it. I love it here. Everyone's kind to me and I'm surrounded by professionals. I'm so thankful that you let me stay here.",
                );
              } else {
                text('Everything is perfect, and I love it here. Thank you, ');
                show(t.npc.callname, '_npc.callname');
                text('.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text('Everything is perfect here, ');
              show(t.npc.callname, '_npc.callname');
              text(
                ". And I'd welcome if someone decided to rape me, because that would only be… part of the training. It would make me stronger. Thank you for letting me stay here.",
              );
            }
            text(' ');
            if (t.ran === 4) {
              if (t.npc.masterlove <= 19 || t.npc.scarefactor >= 3) {
                text('I… I guess you could say that, ');
                show(t.npc.callname, '_npc.callname');
                text(
                  ". (Smile). I love this place. It's a perfect mix of discipline, training and friendship. Thank you for letting me stay here.",
                );
              } else {
                text("It's wonderful here, ");
                show(t.npc.callname, '_npc.callname');
                text(
                  ". I have so many new friends, and Brutus and Philip teach me about true discipline. Ehm, they're not as good as you, but close.",
                );
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "I'm maintaining a healthy weight. I'm happy. And I'm thankful that you decided to let me stay here. This place is perfect.",
              );
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
      }
      html('<br><br>');
      el('strong', {}, () => {
        text(' ');
        if (t.liking <= -2 && t.npc.willpower >= 6) {
          text(' The terrible conditions are working against ');
          show(t.npc.girlnames, '_npc.girlnames');
          html(
            ' skill gains! <br><br>' +
              "You can change the girl's attitude by improving her Affection, Happiness and physical/combat skills.  ",
          );
        }
        text(' ');
        if (t.liking <= 0 && t.npc.willpower <= 5) {
          text(" It's hard to deduce how ");
          show(t.npc.girlname, '_npc.girlname');
          text(
            " is feeling about her lodgings at The Arena, but you suspect she's giving you a positive answer due to her obedience. ",
          );
        }
        text(' ');
        if (t.liking >= 1 && t.liking <= 3) {
          text(' ');
          show(t.npc.girlnames, '_npc.girlnames');
          text(' attitude doesn’t affect her skill gains at Crystal Hills Arena. ');
        }
        text(' ');
        if (t.liking >= 4) {
          text(' ');
          show(t.npc.girlnames, '_npc.girlnames');
          text(' skill gains are noticeably boosted by her positive attitude! ');
        }
        text(' ');
      });
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (t.arenaenc === true) {
    text(' ');
    t.blockall = true;
    text(' ');
    t.ran = random(1, 5);
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.mastercharm;
    text(' ');
    s.chance -= s.skillroll;
    text('  ');
    if (t.npc !== undefined && t.npc.raanaVeraKestrel === true && t.npc.raanaEvilBitch === true) {
      text(' ');
      if (s.masterwill < t.npc.willpower) {
        s.chance -= 100;
        text(' ');
      } else if (s.masterwill < t.npc.willpower + 40) {
        s.chance -= 30;
        text(' ');
      }
    }
    text(' ');
    t.charm = true;
    text(' ');
    if (t.npc.discipline <= 69) {
      s.chance -= 15;
    }
    text(' ');
    if (t.npc.masterlove <= 19) {
      s.chance -= 15;
    }
    text(' ');
    if (t.npc.scarefactor >= 2) {
      s.chance -= 15;
    }
    text(' ');
    if (s.justfight === 0) {
      html(' <strong>You:</strong>');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "Hey. Cheer up. She was way over your league anyway. I'm happy you lasted that long to be honest. You'll do better next time.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "Come on! She cheated! That was such a low blow. I'm gonna speak to the trainers about this. Fucking assholes. You did great!",
          );
        }
        text(' ');
        if (t.ran === 3) {
          show(t.npc.girlname, '_npc.girlname');
          text(
            ". You're the best fighter I've ever seen. You have such potential. Don’t let this loss bring you down, okay?",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "You did great. What happens is just how combat works. It was a good lesson. You'll be victorious next time.",
          );
        }
        text(' ');
        if (t.ran === 5) {
          text("Hey, you're still the best gladiatrix here. Understood? Don’t let this little setback get to you.");
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.npc.scarefactor <= 1 && t.npc.masterlove >= 15) {
            text(' ');
            if (t.ran === 1) {
              text("You think? Well, yeah, she was kinda tough. I'll manage. Don’t worry.");
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Yeah. That was fucking stupid. She hit me right in the snatch. I'm gonna kill that bitch if I ever end up in an alley with her. ",
              );
              if (t.npc.girlid === 12) {
                text('Sorry for my choice of words. My father taught me better than that.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 3) {
              text('You really think so? (Sad smile). Thank you, ');
              show(t.npc.callname, '_npc.callname');
              text('. Thank you for your kind words. ');
              if (t.npc.girlid === 12) {
                text('My father taught me to be kind in… in my spirit. That is not to my advantage right now.');
              }
              text(' ');
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'Yes… Yes, I fucking will be. This defeat will not stop me. Thanks for believing in your serv… in me, ',
              );
              show(t.npc.callname, '_npc.callname');
              text('.');
            }
            text(' ');
            if (t.ran === 5) {
              text(
                "(Smile) Thank you. I guess you're right. Defeat is part of the training. Philip and Brutus say that all the time. ",
              );
              if (t.npc.girlid === 11) {
                text("Besides, I'm used to defeat. In the highest possible Spheres, if you know what I mean.");
              }
              text(' ');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text("Wow, you think? I… I'm not used hearing kind words from you but when you put it that way…");
            }
            text(' ');
            if (t.ran === 2) {
              text("Mmmh… Yeah, okay. I guess you're right. That was a low blow. Don’t know if it's allowed.");
            }
            text(' ');
            if (t.ran === 3) {
              text(
                'You think? Why are you so kind? What do you want from me? Well, thanks anyway. Thanks for believing in me.',
              );
            }
            text(' ');
            if (t.ran === 4) {
              text("Okay… Thanks… I guess. I'm happy you believe in me.");
            }
            text(' ');
            if (t.ran === 5) {
              text('Wow, you think? Thanks for being kind. (Silent whisper) For once.');
            }
            text(' ');
          }
          text(' ');
        });
        html('<br><br>');
        if (t.npc.masterlove <= 89) {
          text('Your words have increased ');
          show(t.npc.girlnames, '_npc.girlnames');
          html(' <strong>Affection (+1)</strong> toward you!');
          t.npc.masterlove += 1;
          t.also = true;
          html('<br><br>');
        }
        text(' ');
        if (t.npc.masterlove <= 89) {
          html('Her <strong>Happiness (+2)</strong> has ');
          if (t.also === true) {
            text('also ');
          }
          text('increased!');
          t.npc.happiness += 2;
          html('<br><br>');
        }
        text(' ');
        if (s.skillroll >= 45 && s.skillroll <= 50 && t.npc.willpower <= 89) {
          html(' Your encouraging words have increased her <strong>WILLPOWER (+1)!</strong> ');
          t.npc.willpower += 1;
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Yeah. Way over my league. Just like everyone else. I'm terrible at this. (Sobbing)");
          }
          text(' ');
          if (t.ran === 2) {
            text("No… Please don’t. Then they'll just tease me for being weak… (Sobbing)");
          }
          text(' ');
          if (t.ran === 3) {
            text("No I'm not. I'm terrible! Now please. Could you leave me alone with my tears?");
          }
          text(' ');
          if (t.ran === 4) {
            text(
              "I don’t think so. I'm terrible at this. Especially against those tougher girls. They're… Too overwhelming. ",
            );
          }
          text(' ');
          if (t.ran === 5) {
            text("Please… There's nothing you can say. I just wanna be left alone, okay? ");
            if (t.npc.willpower <= 4) {
              text('Sorry, ');
              show(t.npc.callname, '_npc.callname');
              text(', but… I really wanted to impress you… (Sobbing)');
            }
          }
          text(' ');
        });
        html('<br><br>');
        el('strong', {}, () => {
          text('Your words fail to affect ');
          show(t.npc.girlname, '_npc.girlname');
          text(' in any positive way.');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.justfight === 1) {
      html(' <strong>You:</strong>');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("You're fucking awesome! What a fight! I'm so proud of you. ");
          if (t.npc.girlid === 12) {
            text('My Japanese ninja-girl!');
          }
          text(' ');
          if (t.npc.girlid === 11) {
            text('What a comeback for our warrior princess!');
          }
          text('  ');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "What you did out there was fantastic. I'm so happy you're improving your skills. Soon, we'll be ready to take on the world together.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text("Your skills have really grown and I'm so proud of you. Good work out there! ");
          if (t.npc.girlid === 11) {
            text('Our warrior princess from the Mastersphere is back!');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 4) {
          text("You're the best! You bring pride to me and our household. And I thank you for that.");
        }
        text(' ');
        if (t.ran === 5) {
          text("Whatever you're doing, don’t stop. Okay? You're so great out there. Well done!");
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('(Blushing)… Well, okay, thanks I guess…');
          }
          text(' ');
          if (t.ran === 2) {
            text("Well, I try my best… (Smiling) And I'm happy you feel that way.");
          }
          text(' ');
          if (t.ran === 3) {
            text('Thank you, ');
            show(t.npc.callname, '_npc.callname');
            text(". I'm happy you feel that way.");
          }
          text(' ');
          if (t.ran === 4) {
            text("(Blushing) Really? Thanks. I'm happy to be of service. ");
            if (t.npc.scarefactor >= 2 || t.npc.masterlove <= 19) {
              text('Maybe this can improve things between the two of us…');
            }
          }
          text(' ');
          if (t.ran === 5) {
            text("I'll remember that. (Smile) Thanks.");
          }
          text(' ');
        });
        html('<br><br>');
        if (t.npc.masterlove <= 89) {
          text('Your words have increased ');
          show(t.npc.girlnames, '_npc.girlnames');
          html(' <strong>Affection (+1)</strong> toward you!');
          t.npc.masterlove += 1;
          t.also = true;
          html('<br><br>');
        }
        text(' ');
        if (t.npc.masterlove <= 89) {
          html('Her <strong>Happiness (+2)</strong> has ');
          if (t.also === true) {
            text('also ');
          }
          text('increased!');
          t.npc.happiness += 2;
        }
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("No, you're just saying that. I know I can do better.");
          }
          text(' ');
          if (t.ran === 2) {
            text('That wasn’t special at all. She tripped… I was lucky.');
          }
          text(' ');
          if (t.ran === 3) {
            text('I don’t think so, ');
            show(t.npc.callname, '_npc.callname');
            text('. I did so many mistakes. I was just lucky.');
          }
          text(' ');
          if (t.ran === 4) {
            text("Please, that's too much pressure. You'll be mad when I lose my next fight… I know it… Please.");
          }
          text(' ');
          if (t.ran === 5) {
            text('I can improve in so many ways. So please, save your words for someone else. ');
          }
          text(' ');
        });
        html('<br><br>');
        el('strong', {}, () => {
          text('Your words fail to affect ');
          show(t.npc.girlname, '_npc.girlname');
          text(' in any positive way.');
        });
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.justfight === undefined || s.justfight === 99) {
      html(' <strong>You:</strong>');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "I think you're settling in here just fine. I'm proud of you. I'm gonna stop by and see how you're doing as much as I can.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text("You're gonna take this arena with storm, ");
          show(t.npc.girlname, '_npc.girlname');
          text(". You're the best fighter they've ever had.");
        }
        text(' ');
        if (t.ran === 3) {
          text("You're fantastic. Not only sexy as hell, but also a skilled warrior. ");
          if (t.npc.melee <= 39) {
            text("Well, at least you got serious potential. Just needs some polishin'");
          }
        }
        text(' ');
        if (t.ran === 4) {
          text(" I miss you, but you're doing great here. I'm so proud! I just thought you should know that. ");
        }
        text(' ');
        if (t.ran === 5) {
          text(" I just wanted to say I'm proud of you and your progress here. Keep up the good work.");
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Well… Thank you, I guess. I'm… happy to be here. I know things will be better soon.");
          }
          text(' ');
          if (t.ran === 2) {
            text("(Blush) Stop saying that. It's not true (Big smile).");
          }
          text(' ');
          if (t.ran === 3) {
            text("Thanks, I guess. (Laughter) I'm happy you feel that way.");
          }
          text(' ');
          if (t.ran === 4) {
            text(' Thanks!');
          }
          text(' ');
          if (t.ran === 5) {
            text('Thank you. Thank you very much.');
          }
          text(' ');
        });
        html('<br><br>');
        if (t.npc.masterlove <= 89) {
          text('Your words have increased ');
          show(t.npc.girlnames, '_npc.girlnames');
          html(' <strong>Affection (+1)</strong> toward you!');
          t.npc.masterlove += 1;
          t.also = true;
          html('<br><br>');
        }
        text(' ');
        if (t.npc.masterlove <= 89) {
          html('Her <strong>Happiness (+2)</strong> has ');
          if (t.also === true) {
            text('also ');
          }
          text('increased!');
          t.npc.happiness += 2;
        }
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br>');
        el('strong', {}, () => {
          show(t.npc.girlname, '_npc.girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text('I… I don’t know what to say… This place… It doesn’t feel like a proper home. ');
            if (t.npc.girlid === 12) {
              text("It's so far away from the gardens and the flowers I'm used to.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 2) {
            text('No way. There are many girls here who are better than I. Most of them actually. ');
            if (t.npc.girlid === 11) {
              text('The so called… Warrior princess is just a hoax.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Nah… I disagree. At least on that warrior part… I might as well just be a fuck-toy. That's all I'm good at. ",
            );
            t.fucktoy = true;
          }
          text(' ');
          if (t.ran === 4) {
            text('Well, thank you, Sir.');
          }
          text(' ');
          if (t.ran === 5) {
            text('Okay. Thanks. I guess.');
          }
          text(' ');
        });
        html('<br><br>');
        el('strong', {}, () => {
          text('Your words fail to affect ');
          show(t.npc.girlname, '_npc.girlname');
          text(' in any positive way.');
        });
        text(' ');
        if (t.fucktoy === true) {
          html("<br><br> The girl's <strong>WILLPOWER (-1)</strong> has decreased! ");
          t.npc.willpower -= 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (t.dragonsay === true) {
    text(' ');
    s.descroll = random(1, 4);
    text(' ');
    if (s.girlid === 1) {
      text(' ');
      if (s.descroll === 1) {
        text(
          'My former master, Mr. Robert, took me here once. I think I was 14 at the time and we pretended that he was my father and that I was a princess. A noblewoman. It was so fun. ',
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "Did you know that this place was built in 2235? That's like a quarter of a Millenia ago. It's one of Ikaanos' oldest buildings in fact. Not the same austere wood that my former Master Mr. Robert's mansion had, but still. ",
        );
        s.lovmark = true;
        text(' ');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "Oh I just love all this. The old furniture. The wood… The wall-hangings. My dream is to live in a medieval castle one day. As a princess. Or queen. Mr. Robert's mansion was almost like a castle. But… I was… Cinderella. Far from being a queen. ",
        );
        t.loveit = true;
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          "I love it here. So classy. Did you know this place has been in the same family for generations? The Talbards? They're of noble birth. An offspring from House Bellemme. ",
        );
        t.loveit = true;
        text(' ');
        s.lovmark = true;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 2) {
      text(' ');
      if (s.descroll === 1) {
        text("I never thought I'd be sitting here. Man… This feels so fucked up. ");
        if (s.willpower <= 10) {
          text("But… But I'm also very grateful, ");
          show(s.callname, '$callname');
          text(', for you taking your girl to this fine place.');
        }
      }
      text(' ');
      if (s.descroll === 2) {
        if (s.willpower >= 10) {
          text(
            "(Laughs) Hey, look at that old man over there. He's wearing one of those incredibly stupid hats. One of my raider buddies used to wear one of those on raids just to make fun out of those we attacked. Mmh… Old memories.",
          );
        } else {
          text('Thank you for taking me here, ');
          show(s.callname, '$callname');
          text(
            '. This will be delicious. An old forest-gal like me never saw herself sitting here a couple of years ago. Incredible.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 3) {
        if (s.willpower >= 10) {
          text(
            '(Whisper) I remember how me and my brothers snuck in here one night, into the basement. I was 12. And we got this huge crate of wine. First time I was really drunk… Hah, we were so stupid. But we sold those bottles for 200 bucks. It fed us for a month.',
          );
        } else {
          text('I love being here… With you ');
          show(s.callname, '$callname');
          text('. I feel so… complete…');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 4) {
        if (s.willpower >= 10) {
          text(
            "Fuck. This place is so full of degenerates. Look at them. Thinking everything is just fine. There's a world out there that wants to eat them alive. And ferocious cults lookin' for sacrifices to their old Gods. (Laughs) Losers…",
          );
        } else {
          text('What a fine place this is. Thank you for taking me here, Sir. (Fake smile)');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 3) {
      text(' ');
      if (s.descroll === 1) {
        text('I love classy places like this. Thanks for taking me here, ');
        show(s.callname, '$callname');
        text('. A simple girl like me could only dream of a place like this.');
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "I've actually overheard that some girls who used to work here as performers were so popular that the Mastersphere snatched them. The girls just disappeared. ",
        );
        if (s.nightblock === 2 || s.avIn_nightblock === 2) {
          text('Just a word of warning as our household is currently involved here.');
        }
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "I feel like a princess sitting here. It's so nice. I love it. Makes you proud of being a human after all. What we've manage to create here in our new world. ",
        );
        t.spec = 6;
      }
      text(' ');
      if (s.descroll === 4) {
        text("Can't wait for that dinner. I heard it was something special tonight.");
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 4) {
      text(' ');
      if (s.descroll === 1) {
        text(
          "By the way, this place is a great example of success. I mean, look at it. The customers are here, spending up to 500 bucks per table, patrons giving cash to dancers, and the owner takes 50% of that. And what's the expenditures? A 500-dollar meal costs 25 bucks max.",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "Hey, look at those lamps up there. They're gold-coated. Not industrially. They're really thick. Must be worth thousands. Could feed New Eden for a month. ",
        );
        t.spec = 7;
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "They run this business flawlessly. That's something I've admired about the Ikaanians. They are so damn productive. ",
        );
        if (s.willpower <= 4) {
          text('And… And that includes you, ');
          show(s.callname, '$callname');
          text('. And productivity is a very good thing.');
        }
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          "Oh, crap. Look away. That's Henzel Wariscy over there. He's driven like twenty business into bankruptcy in New Eden. Fucking leech. We chased him out from NE a couple of years ago.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 5) {
      text(' ');
      if (s.descroll === 1) {
        text('Ehm, ');
        show(s.callname, '$callname');
        text(
          ", the man over there, he's an ex-Spheremaster. I've seen him at our store many times. He's trying to keep his background hidden for some reason. Name's  ",
        );
        t.ran5 = random(1, 10);
        text(' ');
        if (t.ran5 === 1) {
          text('Lars Avery.');
        }
        text(' ');
        if (t.ran5 === 2) {
          text('Henry Dassey.');
        }
        text(' ');
        if (t.ran5 === 3) {
          text('Volimar Hemlet.');
        }
        text(' ');
        if (t.ran5 === 4) {
          text('Philip Tolgar.');
        }
        text(' ');
        if (t.ran5 === 5) {
          text('Lars Rumpa.');
        }
        text(' ');
        if (t.ran5 === 6) {
          text(' Tage Natt och Dag.');
        }
        text(' ');
        if (t.ran5 === 7) {
          text('Dani Svester.');
        }
        text(' ');
        if (t.ran5 === 8) {
          text('Ruben Chillys.');
        }
        text(' ');
        if (t.ran5 >= 9) {
          text('Marcus Ehram.');
        }
        text("  And he's a fucking lunatic. Remember who told you that.  ");
      }
      text(' ');
      if (s.descroll === 2) {
        text('I absolutely love this place. ');
        if (s.action1b === true) {
          text('And thanks for the soda!');
        } else {
          text('Thanks for taking me here.');
        }
        s.happiness += 1;
      }
      text(' ');
      if (s.descroll === 3) {
        text('Oh, ');
        show(s.callname, '$callname');
        text(
          ', did you know that a Golden Dragon is actually a very rare fish that swims in the Irendorian Sea? Can grow up to 15 feet. ',
        );
        t.spec = 8;
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'This used to be Miss Devious favorite place. Before the article in The Herald and all the hardship that followed. But she never took us here. ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 6) {
      text(' ');
      if (s.descroll === 1) {
        text(
          'This is where Mr. Cyker took me when we signed that document. It was almost three years ago and I had the whole world in front of me. And look where I ended up. ',
        );
        if (t.will <= 5 || t.sadist >= 40) {
          text('With the most fantastic… Master in Ikaanos. I am… such a lucky girl.');
        } else {
          if (t.malove >= 60) {
            text('With a loving guy who takes care of me. Thank you. (Smile)');
          } else {
            text('Hmm… Yeah…');
          }
        }
      }
      text(' ');
      if (s.descroll === 2) {
        text("Have you ever tasted a Golden Dragon before? It's awful. Like a mix between a jelly fish and gruel. ");
        t.spec = 9;
      }
      text(' ');
      if (s.descroll === 3) {
        text("I love it here. Pretending to be a distinguished noblewoman. Isn't that every girl's dream?");
      }
      text(' ');
      if (s.descroll === 4) {
        text('Ehm, oh, ');
        show(s.callname, '$callname');
        text(
          ", I used to hang out with Petronella Bellemme. She's the youngest daughter of one of the owners here. I even met her father once. I… I think he's gay. Petronella revealed that by mistake once when she was drunk. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 7) {
      text(' ');
      if (s.descroll === 1) {
        text(
          "I used to come to this place all the time when I dated Geoffrey. Mr. Ablon that is. The White Herald Guy. He's got some heavy connections here so I hope nobody will recognize me together with you. For your own sake! ",
        );
        s.boueat = true;
      }
      text(' ');
      if (s.descroll === 2) {
        if (s.dayblock !== 10) {
          text(
            'This place is soaked with deprivation. They do all kinds of nasty stuff, so you better think twice before putting a girl to work here.',
          );
        } else {
          text(
            "It feels so strange sitting here when I'm usually up on the main stage. (Laughs) Diversity is healthy, or what do the wise guys say?",
          );
        }
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "Did you know that the gruesome Haigor murders happened at The Golden Dragon? Five years ago. A shootout. That's why they don’t accept any form of weapons. Look at the ceiling. You can still see some bullet holes between those beams over there.",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        if (s.avIn_girlid === 8 && s.slave2state <= 0) {
          text(
            "You know Rachel, your other… servant? I've seen her at this place a couple of times. Performing. When she was a lot younger. And man, she was popular. Then poof… Gone. What a waste of a career.",
          );
        } else {
          text(
            "(Whisper) Did you know they have a secret club downstairs? I've heard a lot of rumors about it but never been able to verify them. Talks of demonic worship, orgies with really young girls and a lot of other disturbing stuff. This place is not what it seems.",
          );
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 8) {
      text(' ');
      if (s.descroll === 1) {
        text(
          'I love this place. Brings back so many memories. I did my first performance here when I was 12. And the crowd loved me. Too bad my parents fucked it all up in the end. ',
        );
        if (s.nightblock === 2) {
          text("But now, I'm here. Ready to take back what they stole from me.");
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 2) {
        if (s.nightblock === 2) {
          text(' ');
          t.ran = random(1, 6);
          text(' Oh, hi  ');
          if (t.ran === 1) {
            text('Veronica');
          }
          text('! ');
          if (t.ran === 2) {
            text('Rebby');
          }
          text('! ');
          if (t.ran === 3) {
            text('Sofie');
          }
          text('! ');
          if (t.ran === 4) {
            text('Jennifer');
          }
          text('! ');
          if (t.ran === 5) {
            text('Ingrid');
          }
          text('! ');
          if (t.ran === 6) {
            text('Ida');
          }
          text('! Sorry, ');
          show(s.callname, '$callname');
          text(
            ", I know so many girls at this place. They're all my friends. So nice of you to take me here as a recieving guest. I'll benefit from getting to know how this place from a paying viewpoint too ",
          );
        } else {
          text(
            'One of my big dreams is to be able to sing from a stage one day. Like… This place, or somewhere where I can perform without… having to offer my body to the crowd. ',
          );
          if (s.willpower <= 0 || s.likesadist >= 40) {
            text('My body belong to you, ');
            show(s.callname, '$callname');
            text(', To you only.');
          }
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 3) {
        text("…and that's why they call it a wooden rack! Haha, wasn’t that funny? ");
        t.spec = 10;
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          "…and that's how you learn to never let a barmaid win in a card game! Haha, I've learned that from New Eden. The funniest joke I know. ",
        );
        t.spec = 11;
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 9) {
      text(' ');
      if (s.descroll === 1) {
        text('Thank you for taking me here, ');
        if (s.willpower >= 10) {
          text('Cariño');
        } else {
          show(s.callname, '$callname');
        }
        text(". I appreciate it very much and I think we'll have a great evening together (strange smile).");
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'Okay, this might take some time. They do things very slowly at this place. Probably because the cooks are too busy with their… cocks in some putas mouth. ',
        );
        t.spec = 12;
      }
      text(' ');
      if (s.descroll === 3) {
        text('Oh this is such a fancy place. I absolutely love it. ');
        if (s.slave2state >= 1) {
          text('We have a pretty nice señor, don’t you think, ');
          show(s.avIn_girlname, '$avIn_girlname');
          text('? ');
          t.spec = 13;
        }
      }
      text(' ');
      if (s.descroll === 4) {
        if (s.willpower >= 10) {
          text("So, what's happenin' after this? I trust you'll make our stay here fantastic, hey hombre?");
        } else {
          text("I am so grateful that you took me to this place, kind Sir. I hope you'll enjoy my company.");
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 10) {
      text(' ');
      if (s.descroll === 1) {
        text(
          "Such contrast. I just can't shake it. I'm sitting here, served with the best food Ikaanos has to offer. Three years ago, I ate gruel in a mosquito-infested jungle and had to serve in the guard captain's bed to get some extra bread. ",
        );
        t.spec = 14;
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          'This feels so strange. Like a dream. A paradise. So exotic. Thanks for taking me here (uncertain smile).',
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "This place is great, but it's just a façade. Humanity is so vulnerable to the outside world, which is furious and deadly in ways you could only imagine. Oh… Sorry. Me rambling again… I don’t want to spoil the mood. Let's talk about something else. ",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          "I could sit here for an entire day. It's so… calm… so special… Like an opulent dream of fractals and energy. ",
        );
        t.spec = 15;
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 11) {
      text(' ');
      if (s.descroll === 1) {
        if (s.willpower <= 9) {
          text("I'm so happy to be here with you, ");
          show(s.callname, '$callname');
          text('. I… I enjoy being a feather in your hat. Oh, people are looking. They recognize me.');
        } else {
          text('Why are people staring? I guess they recognize me.');
        }
      }
      text(' ');
      if (s.descroll === 2) {
        if (s.willpower <= 19) {
          text('Oh, ');
          show(s.callname, '$callname');
          text(". Don’t look up. It's Ferenc Dosaria sitting over there. A Spheremaster. I think he recognized me. ");
        } else {
          text(
            'Oh look at all these… cattle… Makes me sick. The cost of one meal here could feed five starving families for two months. Gah!',
          );
        }
      }
      text(' ');
      if (s.descroll === 3) {
        if (s.willpower <= 9) {
          text('Oh, this is so fancy. I… I love you, ');
          show(s.callname, '$callname');
          text('. For taking me out here (fake smile).');
        } else {
          text(
            "I… I don’t think I'll ever get used to this. In fact, this place shows everything that's wrong with Ikaanos. ",
          );
          t.spec = 16;
        }
      }
      text(' ');
      if (s.descroll === 4) {
        if (s.willpower <= 19) {
          text(
            'Oh. Look at all these people… It feels so strange being here. … Two years ago, I was running naked in the jungles… And now this… Wow… Such contrasts. ',
          );
        } else {
          text('No offence, ');
          show(s.pcFirstName, '$pcFirstName');
          text(
            ', but taking me here will not make me feel any better. I hate everything that Crystal Hills stands for. Okay? ',
          );
          t.spec = 16;
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 12) {
      text(' ');
      if (s.descroll === 1) {
        text(
          "Do you see those Bonsai trees over there? My father and I made those over ten years ago. So nice seeing they're still here. But someone's not tending to them. They look like hair of rabid wrool cat.",
        );
        t.spec = 17;
        t.wrool = true;
      }
      text(' ');
      if (s.descroll === 2) {
        if (s.willpower <= 19) {
          text('Thank you for taking me here, ');
          show(s.callname, '$callname');
          text('. I very much appreciate it.');
        } else {
          text('I feel like Amiago sitting here. The Raikan princess saint. ');
        }
        text(
          ' Did you know that my father installed all these flowers and trees? Even made some decorations on the outside.',
        );
        t.spec = 17;
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "Look at all these people. It's like sitting inside a doll house. All are dressed up. It's almost… Unreal.",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        if (s.daysa <= 4) {
          text('So nice of you, taking your new slave out for dinner to a place like this. I really appreciate it.');
        } else {
          text(
            "Did you know there's a tavern in Raikan called The Golden Dragon too? I think they borrowed the name from there. That tavern's been there for almost 100 years. It's ancient. But the best place is Shunsuke's. Hands down.",
          );
        }
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 13) {
      text(' ');
      if (s.descroll === 1) {
        text(
          "Wow, thanks for taking me here. This place is… unique. I love it. And I'm so looking forward to see what they'll serve.",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "I wonder what today's special is. I hope it's not those frogs I know they serve here. They're poisonous if not cooked properly.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('Are you sure you can afford this, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('? I know it could cost well over 50 gold coins to eat here.');
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          "This place is great. Thanks for taking me here. I'm a pretty lucky girl after all. Despite all that's happened to me this past year.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 14) {
      text(' ');
      if (s.descroll === 1) {
        text(' ');
        if (s.broway >= 30) {
          text(
            'Wow… This place is so special. Your brother never took me to this place. He… He never saw me as a person, really, so… Thanks!',
          );
        } else {
          text("I love this place. It's so special. Just sitting here is an announcement that the ");
          show(s.pcLastName, '$pcLastName');
          text(' household prospers. More than ever before.');
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 2) {
        if (s.broway >= 30) {
          text("Sorry if I'm a bit awkward around here. Your brother never took me to this place.");
        } else {
          text(
            'You are indeed a better economist than your brother. He could never afford to take us girls here. To a fancy place like this. Sara said that he never kept more than 500 raanic dollars in his purse.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 3) {
        if (s.broway >= 30) {
          text('This place feels so alien. But… I love it. Thanks for taking me here.');
        } else {
          text(
            'Wow, thanks for taking me here. I love everything about this place. The decorations. The waiters. And the food.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 4) {
        if (s.broway >= 30) {
          text(
            'You are such a kind Master. Your… esteemed brother never took me to this place. "It\'s forbidden to bring pets to a restaurant" as he used to say… (Long silence) ',
          );
        } else {
          text("I'm really happy to be here. That… You… Want to buy me all this expensive food. Thanks!");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 15) {
      text(' ');
      if (s.descroll === 1) {
        text(
          "Haha. Wow. Thanks for taking me here. This is far away from the halls of Furry's. … Hey? Where are all the floor crawlers? (laughter)",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text('Not a floor crawler in sight. Such a relief. Thanks for taking me, Sir.');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'This place is fantastic. Thanks for taking me. Being a simple girl and all, I could only dream of Emerald City back before all this.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          "Feels like I'm in Moonheaven. Wow. This place is fantastic. Not a naked girl as far as the eyes can see. So civilized!",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 16) {
      text(' ');
      if (s.descroll === 1) {
        text(
          "Wow. Haha. I can never get enough of places like this. I'm a Stokke gal you know. We're lucky if we get a table to eat on. Haha, no it was never that bad. We had a table. And a bench with a blanket over it – on a good day. ",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "Haha, eating in a place like this costs a month's salary for an ordinary worker. It's insane! But… Thanks for taking me. I can get used to getting' spoiled.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          'Why are you spoiling me like this? Are you up to something, Mister? Or do you feel bad over that you used this young girl on her own birthday? Haha, just kidding.',
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          "Wow, Aimee should see us now. She always dreamt of coming to this place. It never happened, though, and now she's an old crone.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 17) {
      text(' ');
      if (s.descroll === 1) {
        text(
          "Well… This place lives up to certain standard at least. Not The Orient, or my dad's banquets, but still.",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "Oh, look over there. It's the Lord Commander of Law. Please, he can't see me like this. What happened to my dad is all over the city.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('This is so embarrassing. People will be staring at me. Everyone knows.');
      }
      text(' ');
      if (s.descroll === 4) {
        text('Why did you take me here? As an exhibition? I don’t like it, okay. People are staring. ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 18) {
      text(' ');
      if (s.descroll === 1) {
        text('This place is so fat. Of food. Sorry, a special… way of saying things. For tribalists.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('Look over there, Tuwa. That man! He is so big. Round belly. Is that physically possible?');
      }
      text(' ');
      if (s.descroll === 3) {
        text('This feels place feels like walking into a mushroom trip. It makes me very religious.');
      }
      text(' ');
      if (s.descroll === 4) {
        text("How can people eat like this? What's wrong with casual stew over an open fire? ");
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 99) {
      text(' ');
      if (s.descroll === 1) {
        text('XX');
      }
      text(' ');
      if (s.descroll === 2) {
        text('XX');
      }
      text(' ');
      if (s.descroll === 3) {
        text('XX');
      }
      text(' ');
      if (s.descroll === 4) {
        text('XX');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid >= 19 && s.girlid !== 42 && s.girlid !== 51 && s.girlid !== 54) {
      text(' ');
      if (s.descroll === 1) {
        text(
          "Wow, thanks for taking me here. This place is… unique. I love it. And I'm so looking forward to see what they'll serve.",
        );
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "I wonder what today's special is. I hope it's not those frogs I know they serve here. They're poisonous if not cooked properly.",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text('Are you sure you can afford this, Mr. ');
        show(s.pcLastName, '$pcLastName');
        text('? I know it could cost well over 50 gold coins to eat here.');
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          "This place is great. Thanks for taking me here. I'm a pretty lucky girl after all. Despite all that's happened to me this past year.",
        );
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 42) {
      text(' ');
      if (s.descroll === 1) {
        text('Golden Dragon… This is where Lovisa and Mr. Robert always went. Cute couple (ironic laughter).');
      }
      text(' ');
      if (s.descroll === 2) {
        text("Thanks for taking me here. The heart of the culinary Ikaanos as it's called!");
      }
      text(' ');
      if (s.descroll >= 3) {
        text('Golden Dragon. Lovisa used to talk about this place all the time. ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 51) {
      text(' ');
      if (s.descroll === 1) {
        text('Classy. But you\'ll find it hard to impress me. I\'ve "done" most places Ikaanos can offer (smiles). ');
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "Mr. Weber, my late husband, always sat at that table over there. Let's place ourselves far away from it.",
        );
      }
      text(' ');
      if (s.descroll >= 3) {
        text("I feel very grounded here for some reason. I don't know why. ");
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 54) {
      text(' ');
      if (s.descroll === 1) {
        text("I don't feel very comfortable here… ");
      }
      text(' ');
      if (s.descroll === 2) {
        text('This is so far away from Caelond. Like another world…');
      }
      text(' ');
      if (s.descroll >= 3) {
        text("Looks like Femmers are on the menu. That smell can't escape me. I grew up eating those beasts.");
      }
      text(' ');
    }
    text('   ');
  }
  text('      ');
  if (t.partysay === true) {
    text(' ');
    el('em', {}, () => {
      text('  ');
      t.ran9 = random(1, 2);
      text('   ');
      if (t.girlids === 1) {
        text('    ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.ran9 === 1) {
            text('Well… Hmm… Let me think… ');
            if (t.days >= 3) {
              text('Did I tell you about that one time when slave hunters captured me and my sister Tori?');
            } else {
              text(
                "I'm not used to talk about personal stuff with strangers. We've just recently met (blush). Okay, I'm gonna tell you about an incident. When I and my twin sister, Tori, were captured by slave hunters. …",
              );
            }
            text(
              " We were… around 13 or 14, I think. And… we had been very disobedient that day when it all happened. We stole one of Mr. Robert's boats. ",
            );
            if (t.days <= 4) {
              text('Mr. Robert was my former Master, if you didn’t know that. Anyway …');
            }
            html(
              " I guess we were just bored. Anyway, we rowed it out along the coast but got stranded next to this abandoned camp inside a gorge where we spent the night. But it turned out it wasn’t abandoned. The campers, a group of professional slave hunters, came back in the morning and thought we'd been Moonsent to them, ripe and ready to be shipped off to the Mastersphere. <br>" +
                '<div class="tex8px"><br></div>' +
                ' Fortunately, it only took a few hours before Mr. Robert\'s cavalry came and took us back. And I think that was the first time I saw our Master cry, when the captain returned us to him. He declared to everyone that he would personally see to our punishment. But we ended up eating candy and laughing all day down in his cellar instead. He told us to "act as if our butts hurt", so that people would think that he\'d given us the spanking we deserved. Haha… Good times… ',
            );
            if (t.willpower <= 3) {
              text('But of course, I have a much… better… I feel much better being with you, Master.');
            }
            text(' ');
            s.pic = 101;
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(' ');
            s.pic = 102;
            text(" Hmm… There's this one thing that's really… weird, but also a very special moment in my life. ");
            if (t.days >= 4) {
              text('I can tell you about that if I haven’t already.');
            } else {
              text(
                "Sorry if my life confuses you. I know we just met and… and… tell me if I'm talking too much about personal stuff, okay?",
              );
            }
            html('<br><div class="tex8px"><br></div> Anyway. Mr. Robert');
            if (t.days <= 4) {
              text(', my former Master,');
            }
            html(
              '  took me out on a long trek once. We went deep into the Beryll Jungles north of his estate. It was maybe six months before Kymanto snatched his household. We had begun to notice that something wasn’t right, and this week-long camping trip further confirmed that he was about to... lose it. <br>' +
                '<div class="tex8px"><br></div>' +
                " Dad… I mean, Mr. Robert, had these midnight sessions after we've erected our camp. He smoked from a very odd pipe … talked to himself and called on the stars; like some kind of ritual or something. And it was almost like he wanted to tell me a… revelation or confession.  I don’t know what it was, but he treated me so kindly and gave me gifts and told me to look after my sister and my mother. <br>" +
                '<div class="tex8px"><br></div>' +
                ' Anyway, during one of these rituals, a HUGE Beryll Ape emerged from the undergrowth. The animal was white, wearing simple leather clothing and carrying this odd walking stick with small skulls on it. Mr. Robert walked over to the creature and began talking to him. Like it was his dearest friend. They spoke like you’d speak to a merchant in Redhaven. But in a different language. It was… marvelous to observe. <br>' +
                '<div class="tex8px"><br></div>' +
                ' And after this meeting, we returned home. Mr. Robert was very silent, but seemed at peace with himself. We bathed in streams and talked about history and the cosmos at night. It was the best two weeks of my life. ',
            );
            if (t.willpower <= 6) {
              text('Eh… Until… until I came here, of course, Mr. ');
              show(s.pcFirstName, '$pcFirstName');
              if (t.masterlove >= 70) {
                text(' (sincere smile)');
              }
              text('. ');
              s.pic = 102;
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          if (t.ran9 === 1) {
            text(' ');
            if (s.quest_lovbull === undefined && t.daysa >= 20) {
              text(" Yeah, ehm, about that, there's something I wanted to discuss with you, ");
              if (t.willpower >= 10) {
                text('Mr. ');
                show(s.pcLastName, '$pcLastName');
              } else {
                text('Master');
              }
              html(
                '. While we have the topic about scary things.  <br><br>' +
                  " There's this guy who keeps harassing me when I walk to Roo's and The Market to buy goods. I… I know him, he was one of Mr. Robert's bodyguards. He's saying all sorts of unwholesome stuff and I think he's about to do something… bad soon. <br>" +
                  '<br> Could you talk to him? <br><br><center> <strong>New POI added (North Redhaven)!<br>' +
                  ' ("The Sugar Daddy") </strong> </center>',
              );
              s.quest_lovbull = 1;
            } else {
              text(
                " Ehm… What an interesting question… I… I hate young men trying to act cool. It's both dorky and scary. You don’t know what they're up to. ",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Except from dangerous lizards, poisonous snakes and getting raped by bandits? Ehm… I don’t like unkind people. I despise them. They have this energy, that's the reason Ikaanos is in such a deplorable state. Why can't we just all get along? ",
            );
            if (t.days <= 3) {
              text("That's what I think anyway. I hope your brand new slave satisfied you with her answer (smile)?");
            }
            text(' ');
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.ran9 === 1) {
            if (t.days <= 3) {
              text('Oh… This is nice. I just arrived here and you want to get to know your new maid. Okay… Ehm…');
            } else {
              text('Okay… Ehm…');
            }
            text(
              ' I got a liking for history when staying with Mr. Robert, my former Master. He was especially interested in Earth. Particularly medieval times in western Europe. I like that, but all kinds of history. History enlightens me. It makes me able to study things more thoroughly. I understand why things are the way they are.  ',
            );
            s.pic = 109;
            html(
              '<br><div class="tex8px"><br></div>' +
                " It all began when he started taking me out on these camping trips. I guess I was 14 or 15… We used to sit up, watching the night sky, and he told me about Earth, our old home, and even pointed out the star that's supposedly the sun that gave our ancestors life.  <br>" +
                '<div class="tex8px"><br></div>' +
                " It was so fascinating. Mr. Robert, he admired strong women, and spoke long about Jean of Arc, Hildegard von Bingen and the holy Brigitte of Sweden. The way dad… I mean, Mr. Robert spoke about all that… It was marvelous and… I'd never felt that feeling before (dreamy gaze). <br>" +
                '<div class="tex8px"><br></div> Sorry, I\'m rambling away here… But yeah, that\'s about it.',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Well… I hope I'll not bore you now, but… I like to draw; I like to be outside with nature, getting inspired. I feel at peace there. I don’t really like Ikaanos to be honest. I grew up at Mr. Robert's estate",
            );
            if (t.days <= 9) {
              text(', you know, my former Da… I mean, Master,');
            }
            text(
              ' and it was so beautiful there. The deep forest valleys between New Tokyo and Lake City. Wow… So many memories… (faint sobbing). Yikes… ',
            );
            if (t.malove >= 70) {
              text('But honestly, I love it here too (smile). This household is my oasis. ');
            }
          }
          text(' ');
        }
        text('   ');
      }
      text('       ');
      if (t.girlids === 2) {
        text('    ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.ran9 === 1) {
            text('An anecdote. ');
            if (t.will >= 20 && s.masterlove >= 40 && t.days >= 3) {
              text(
                'You sound like a dorky old man sometimes. Oh, I forgot. You are old. Haha… Sorry… Just feeling "jovial" (hehe) tonight. Anyway…',
              );
            }
            text(
              " Hmm… Alright. Let's get social here. Did I tell you about that fight against Kymanto that brought me here? Brought me to this hellhole? ",
            );
            if (t.malove >= 30) {
              text('Only kidding. I love it here.');
            }
            html(
              ' … We were outgunned. It wasn’t fair at all. <br><div class="tex8px"><br></div>' +
                ' There was our original crew of eight, as usual, two on each side, three up front, three forward scouts. We stopped their five carts at Monroe Bend, right outside Celior, in a patch of woodland. But it was like they were expecting us. At least ten guys came out of the carts, several of them carrying heavy coilguns. I mean, who brings that kind of weaponry outside Ikaanos? We were slaughtered. I only survived because I was a woman. But I was about to face a fate worse than death, unless that gay slave keeper hadn’t been there.     ',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            html(
              ' Haha, I have a funny one. This story makes you wonder what side the real heroes are on. Ever hear about Celine de Pôn? Little Celine? A girl of 15, that we abducted from her Spheremaster’s home in South Prometheus Lake. She was out for a stroll, on her own, when our guys got to her and carried her away, screaming and yelping, to our camp in the Celior forest. <br>' +
                '<div class="tex8px"><br></div>' +
                ' Her father didn’t want to give us the 50k we asked for. He obviously wasn’t the fatherly type. Anyway, she lived with us for about a year, unspoiled. Our guys were no rapists. And she thrived. We became best friends. <br>' +
                '<div class="tex8px"><br></div>' +
                " Eventually, her father's scouts managed to save her and pull her back to the estate. I guess she was screaming even louder than when we brought her to us. Haha… Anyway, six months later, she escaped from her family and returned to us. Returned to her real home. She lived with us for another year before that Kymanto heist. She thankfully survived the fight. Probably because she had a pussy. But I don’t know where the girl is now. Her father shunned her, and I heard a professor in North Crow's End bought her for domestic duties so she's probably hanging around inside a kitchen right now. Poor professor. Haha…    ",
            );
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              '(Serious gaze) Men. I hate them. No. Just kidding. Well, maybe not. The worst people I know are men. And I hate sinister people the most. ',
            );
            if (t.days <= 3) {
              text('I hope your brand new "fuck-toy" didn’t scare you away now! Haha!');
            }
            text('  ');
          }
          text(' ');
          if (t.ran9 === 2) {
            html(
              'Being left alone. I hate it. I hate the dark silence of solitude. I need friends around me. Sounds. Chirping birds. Laughter. <br>' +
                '<br><div class="tex8px"><br></div><center> <strong><em>Character insight gained!</em></strong><br>' +
                " Rebecca's Happiness, Affection and WILLPOWER degrades faster if she's left tied up overnight. <br>" +
                '<div class="tex8px"><br></div> </center>',
            );
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              "Hehe. Okay. You want an honest answer? …Skinny dipping at day, booze in the afternoon and later a hit of denaar while looking up at the stars. Now that's a perfect MENU for you. ",
            );
            if (t.days <= 3) {
              text("That's me. Your brand, new slave. A druggie raider. Haha…");
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              'Ehm… This is not an interest of sorts but… My goal, my exciting drive, is to become a merchant lord one day. A powerful, rich femme fatale that governs the trade of Ikaanos. ',
            );
            if (t.will <= 6) {
              text('Of course under your rule, ');
              show(s.callname, '$callname');
              text(". You're my Master. The boss.");
            }
          }
          text(' ');
        }
        text('   ');
      }
      text('   ');
      if (t.girlids === 3) {
        text('    ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              " Ehm… I've spent most of my post-childhood days serving men sexually… And I imagine that you don’t want to hear about that. ",
            );
            if (t.days <= 3) {
              text("I'm sorry if your recent purchase turned out to be spoiled goods…");
            }
            html(
              ' I was free for four months though, when my first Master died in that gunfight. He had no relatives to inherit me so I was set free and pushed out on the streets wearing nothing but an apron and carrying a blanket. <br>' +
                '<div class="tex8px"><br></div>' +
                " I had to suck cock in order to get food… No, sorry, you don’t want to hear about that. Anyway, I did get into something that wasn’t slave related at all during that time. I became familiar with this girl called Angelica, and she showed me things I never thought existed in Ikaanos. Poor Angel, as I called her, was a denaar addict. Yeah. Sad story. She lived in the underbelly of Ikaanos. The old tunnels. It's a huge world down there. Thousands of people. Shops, homes, factories. Especially under Westside. The Skyguard closes entryways whenever they find them, but there's always another way down. <br>" +
                '<div class="tex8px"><br></div>' +
                " What I saw in the underbelly made me turn to a new Master, who could save me from getting stuck down there. I've always preferred three daily shots of semen down my belly rather than having to use that awful drug to numb my mind. Ehh… Sorry for my honesty. But you did ask, ",
            );
            show(s.callname, '$callname');
            text(' (careful smile). ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(' Oh… Ehm… Okay, something about my past. That could be of interest to you… ');
            if (t.days <= 3) {
              text('My brand new Master.');
            }
            html(
              ' Well, I did experience quite a lot as a child. My mother always used to say that me and my sisters were born on a blanket made of woven shadows. We lived a hard life, with an abusive father. He saw us as his property, his tools… to satisfy himself and to enhance his own fortune, which he often gambled away at Dockgrave. <br>' +
                '<div class="tex8px"><br></div>' +
                " He was a leather tanner. Or a scale tanner more precisely. He hunted lizards of various sizes, and it was one of his prey that finally got him. And I thank the Moons for that. Everything was better without that sick old man. But… My family couldn't continue. He left our household in shambles and my mother inherited his debt, forcing us into slavery. But we got two good years, which I often refer to as “The Silver Ride”. I don’t know why. ",
            );
            if (t.will <= 3 || t.malove >= 70) {
              text('Of course… I am currently in “The Gold Ride” with you, sweet Master ');
              if (t.malove <= 39) {
                text('(fake smile)');
              } else {
                text('(sincere smile)');
              }
              text('.');
            }
            text(' ');
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          if (t.ran9 === 1) {
            text("Worst thing? Ehm… Maybe when someone forces me to lick a girl's pu… (Whisper) Oh, I'm so sorry, ");
            show(s.callname, '$callname');
            text(
              ". I didn’t mean to bring that up around the dinner table. I… Sometimes I… I just see sexual stuff as… work-related. I'll shut up.",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text('Ehm… Okay, ');
            show(s.callname, '$callname');
            text('… Worst thing…  ');
            if (t.sadist <= 39) {
              text('Probably getting a huge dildo up my ass…');
            } else {
              text('Probably the taste of pussy ju…');
            }
            text(
              " Ehm, sorry… I'm so used to discussing sexual stuff. Please forgive me. I'll not speak anymore. I don’t have anything in mind.",
            );
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              'Oh… What excites me. Well… Dressing up, going to fancy restaurants, being eye-pleasing. And watching doca… duca… Ehm, those documentaries on an ENSYS unit. ',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Well, ehm… Reading. Magazines. Your brother has tons of them here. Magazines about fashion, household stuff… I like to keep myself updated on stuff. It's good for this household.",
            );
          }
          text(' ');
        }
        text('   ');
      }
      text('   ');
      if (t.girlids === 4) {
        text('    ');
        if (t.ran3 === 1) {
          text(' Ehm… Did you know that I owned a shop once? In New Eden? ');
          if (t.days <= 3) {
            text("Probably not, since I've just gotten here. Anyway…");
          }
          html(
            ' I called it <strong>Sparkling Incense</strong>' +
              '. It had… well… Incense, and healing crystals, leather bracelets, Beryll Monkey crafts and a ton of other stuff.  <br>' +
              '<div class="tex8px"><br></div>' +
              ' Sales were bad in the second year so I closed it and travelled to Ikaanos instead. New Eden suffered economically after The Borderwars. Revenues plummeted. Trade with Ikaanos was down at least by half. And we still suffer up there. Need to put all those hostilities aside. ',
          );
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              "Scares me? Haha… There's not much that scares me to be honest. Maybe the downfall of human civilization. I believe we are the last ones remaining. Humanity's last hope. Let's not fail our legacy.",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              'I don’t like the sea. Yeah. A fear of mine. I hate to admit it. And Ikaanos is a little too close to the ocean for my liking.',
            );
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              "Well… Trying to understand the mechanics of trade. Sounds boring, right? Well, it's not boring if you understand the possibilities. … And I like mathematics. It's like a secret language.",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            html(
              "Ah… Hehe… Well, I love long walks. Trekking the outskirts. I've always admired the serenity of Raana. Since I was a young child. <br>" +
                '<br><div class="tex8px"><br></div><center> <strong><em>Character insight gained!</em></strong><br>' +
                ' Juno has a small chance of increasing her Happiness whenever you land on an outskirts map. </center>',
            );
          }
          text(' ');
        }
        text('   ');
      }
      text('     ');
      if (t.girlids === 5) {
        text('    ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.ran9 === 1) {
            text('Oh… Well… Did you know that I visited the Mastersphere as a child once? ');
            if (t.days >= 4) {
              text("I've told you about that?");
            } else {
              text('Did they tell you that when you paid for me? ');
            }
            html(
              ' Anyway, I went there with… with my father. Something up there had malfunctioned and I guess he was one of a very few people who could fix it. We were treated as royalty and I saw the most marvelous things. I was only twelve but gosh… They have like a whole city up there. A small… district of sorts, with stores, cafés, bars and even a huge spa facility. <br>' +
                '<div class="tex8px"><br></div>' +
                " But I didn’t see many children there, that were not slaves. I guess the Spheremaster's families prefer to live down on Raana. So it was… marvelous and fantastic… but also… lifeless. Or maybe artificial is the right word for it. ",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text('Oh.. Ehm… ');
            show(s.callname, '$callname');
            html(
              "… Let's see if I can entertain you with something. Did I tell you about my odyssey when I was 13? When I got lost in Westside? That's what happens when a grocery girl who's too occupied with her own thoughts goes about doing her chores. <br>" +
                '<div class="tex8px"><br></div>' +
                ' I was gone for three whole days and my father got worried sick, looking everywhere and even hiring mercenaries to track my whereabouts. It all ended well, though, I met some really friendly people and stayed two nights with this cute Asian couple in Raikan. ',
            );
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          if (t.ran9 === 1) {
            html(
              "Oh well… What can I say… I'm a city girl. I don’t like the outskirts very much. I got bitten by this huge spider in Marston Swamps once and ever since that time I've hated slithering branches and the sound of insects. <br>" +
                '<br><div class="tex8px"><br></div><center> <strong><em>Character insight gained!</em></strong><br>' +
                ' Piper has a small risk of decreasing her <strong>Happiness</strong>' +
                ' every time you exit Ikaanos. </center>',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text(" Oh… Apart from everything that's hostile towards our household? Oh, well… A tough question, ");
            show(s.callname, '$callname');
            text("… It must be… Miss Devious. That sadistic bitch who… Oh, let's not get into the details. ");
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              'Well… I… I do like to exert myself. Test my limits. Especially with Acrobatics and Dancing. I love that. That, and serving you, my lord.',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            if (t.will <= 9) {
              text(
                'Ehm, well, the prospect of serving you. Repaying your kindness with my body, my chores and the pride that a perfect slave provides.',
              );
            } else {
              text(
                "I don’t know. I've never felt like this before. I've become stronger. I want to… Become a dancer. I want to… Show Ikaanos my art. My body… In an artistic way.",
              );
            }
          }
          text(' ');
        }
        text('   ');
      }
      text('     ');
      if (t.girlids === 6) {
        text('    ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.ran9 === 1) {
            if ((t.quest_thedig === undefined && t.willpower <= 9) || t.masterlove >= 75) {
              html(
                ' Know that I really appreciate this. I… I don’t think I deserve being treated like a princess. <br>' +
                  '<br>  By the way, Mr. ',
              );
              show(s.pcLastName, '$pcLastName');
              html(
                ", now that I'm your devoted and humble servant, I must tell you something that might benefit our household. I promised a friend to keep silent about this, but that doesn’t matter anymore. We… We buried some valuable items that we took from a small box dropped by one of the Professors. (Polite laughter) That was when I was a normal and aimless little girl at The Academy. We agreed to excavate it once we were 18. But… But that girl is now far, far away and cannot claim her treasure. I can show you.  <br>" +
                  "<br> Take me to Raven Woods and we'll dig it up. <strong> <br><br> <center>" +
                  " New POI added (Crow's End)! </center> </strong> ",
              );
              s.missiontake = true;
              text(' ');
              s.quest_thedig = 1;
              text(' ');
            } else {
              html(
                "Okay… Let me think… Oh! Did you know that I was in a cult? Or still am? Have I told you about that already? Well, anyway, I entered this secret club, Sororalis Potentia when I was at the Academy. Girls only, and we had meetings down in the underbelly – you know, Ikaanos' old catacombs. We had a great room there. You know the Dosalia sisters? Daughters of that powerful Spheremaster? They decorated it ten years ago and it's still there, and the sisters visit it sometimes, making sure their legacy continues. <br>" +
                  '<div class="tex8px"><br></div>' +
                  ' Anyway, I went to many meetings and had to suffer through the initiation rite. It was… very special. Animal blood, nudity, using my tongue to give the head witch an org… Ehm, I… I don’t think this is a suitable subject for this occasion, sorry. It was fun, though, and I made a lot of new friends. ',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text('An anecdote.');
            if (s.action5 === true || s.action6 === true) {
              t.alk = true;
            }
            text(' ');
            if (t.alk === true) {
              html(
                "Well, since we're alone, and since I trust you, my love, I could tell you about my first… adventure with another woman? I know you’ll wanna hear about it (smile). … This is so embarrassing. Because… It was… She was one of my teachers. Mrs. Stryke. But it's not that bad. Mrs. Stryke is in her mid-30s. Still an age when a woman can be fresh and attractive. <br>" +
                  '<div class="tex8px"><br></div>' +
                  " It was late one day and I had some catching up to do. Which I did in Mrs. Stryke's private chambers. She was always so… kind to me, but I understand now that she wanted my body and not my friendship. Fortunately for her, I was more than willing to offer her what she wanted. I love female… looks, and she had what I desired. I guess we both synchronized our Moons that evening because the arousal was in the air the moment I stepped into her room. <br>" +
                  '<div class="tex8px"><br></div>' +
                  ' She took command. Because… She knew that I was very… shy when dealing with authoritative figures and that I needed a firm hand to guide me. <br>' +
                  '<div class="tex8px"><br></div>' +
                  " Mrs. Stryke tore my clothes off and made me undress her. Slowly and teasingly. Then she kissed me, licked me, pinched my nipples with her teeth… In a way that made my body churn and twist from lust. I remember how my shivering tongue begged her to take use of it. To force me to satisfy her orally. And she did that, took advantage of me, with a determination I couldn't resist even if I wanted to. She pushed my face into her warm womb, and I remember how her vulva embraced my face like a trap. … I licked her. She licked me. We made love for hours. I came a dozen times. … I was in heaven. (Mumblings) Anyway, the rest is just a sad story. Enough… Could I… have some more wine? ",
              );
              s.pic = 106;
              text(' ');
            } else {
              text('Okay… Something that… Would amuse ');
              if (s.guests === 1) {
                text('you');
              } else {
                text('the crowd here tonight');
              }
              text('. ');
              if (t.days >= 6) {
                text('Oh, did I tell you ');
                if (s.guests >= 2) {
                  text('guys');
                }
                text(' about that time I got arrested by ISPD?');
              } else {
                text(
                  "I don’t know if I should tell you this since I'm new here and all. Don’t want to make the wrong impressions! Anyway. I got arrested by ISPD once.",
                );
              }
              html(
                " The Skyguard Police. I was 16 at the time and had so many friends. Things were flying. Literally. Anyway … It was me and these two other girls. We'd taken a couple of beers-too-many and climbed up on the rooftop of The Historical Society. We were screaming our guts out and made quite the scene. <br>" +
                  '<div class="tex8px"><br></div>' +
                  ' Until four officers came and ordered us down. We tried to flee, but three of us, including me, got caught and put in jail next to that fusion plant. Disturbing the peace like that, and climbing a cultural heritage site, would land us three months in a prison camp. But… having influential friends helped us and we were out before the break of dawn. I remember how I fell asleep laughing after returning to our dorm. Haha… I was such a stupid girl. ',
              );
              if (t.will <= 5) {
                text("Good thing that you've taught me about obedience and order, Master.");
              }
              text('  ');
            }
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              "Frightens me? Well… Broken promises. That, and long-term denaar addicts. It's something about their eyes. ",
            );
            if (t.days <= 2) {
              text("There you have me. Your new maid. Good that we're getting' to know each other here.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(' (Long sigh) Okay…');
            if (t.days <= 2) {
              text('I guess this is good. Getting to know each other. Anyway… ');
            }
            html(
              " There's this one thing that scares me. Well… It's not a thing. It's a man. Or… Or a demon. It's the bastard son of James Cyker, you know, my old Patron that paid my tutorship. Who died. <br>" +
                '<div class="tex8px"><br></div>' +
                ' His offspring, this demon, Jalton Javier, lives up at North Whitehaven, in a fancy house together with his two female slaves. He visited me a couple of times at the Academy. And said such horrible things. Like if I was looking forward to becoming his and his father’s toy. And other despicable things. I brushed it off. James Cyker was a good man. I knew I had a future with him. A good future. <br>' +
                '<div class="tex8px"><br></div>' +
                ' But it was something about Mr. Javier that sent shivers down my spine. And I still feel it when I see him today.   ',
            );
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              'Ahh… Just chilling with good friends. Watching movies. We had an ENSYS in our dorm. And of course, never being left alone. I want my girlfriends close. ',
            );
            if (t.days <= 3) {
              text(
                "Maybe we'll get to know each other better once the first week has passed but I'm used to hanging around with girls. I need them.",
              );
            }
            html(
              '<br><br><div class="tex8px"><br></div><center> <strong><em>Character insight gained!</em></strong>' +
                "<br> Michelle's <strong>Happiness</strong>" +
                ' regeneration will be severely impaired if you have no other slaves or female Issids at your household. </center>',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            html(
              " Well… What can I say? I'm not that into expensive stuff or anything. Or grandiose plans. Friendship is all that matters to me. I hate being alone. A good laugh is better than a thousand raanic dollars.   <br>" +
                '<br><div class="tex8px"><br></div><center> <strong><em>Character insight gained!</em></strong><br>' +
                ' Michelle gains a little more <strong>Happiness</strong>' +
                ' than other slaves if you tell her a <div class="green">Successful</div>' +
                ' joke during special events or activities. </center>',
            );
          }
          text(' ');
        }
        text('   ');
      }
      text('     ');
      if (t.girlids === 7) {
        text('    ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.ran9 === 1) {
            text('Oh… I have many of those. … ');
            if (t.days >= 4) {
              text('Did I tell you about that time I went to Carrowdore? A small village up north?');
            } else {
              text('let me tell you about Carrowdore. A small village up north from here.');
            }
            html(
              " It's not on any maps. Even if it should be big enough to earn that privilege. Anyway, the people from Carrowdore are not… like other people. I went up there as a reporter for The While Herald, armed with a 9mm to ward off any threats coming my way, and more than ready to unveil the secrets of that old country. <br>" +
                '<div class="tex8px"><br></div>' +
                ' There had been reports of a sighting of a meteor falling in the vicinity a couple of weeks earlier, and I was there to investigate it. I failed to get any response from the villagers who seemed distant, yeah, almost hostile to my presence, even if Carrowdore isn’t within raider territory. But I finally got hold of this older gentleman who began speaking after I gave him a bottle of whiskey. He raged on about "The King who had returned", "The sacrificed children are back" and all sorts of ramblings that didn’t make much sense. <br>' +
                '<div class="tex8px"><br></div>' +
                " He gave me directions to a quarry outside town, which I investigated after getting a good night's sleep at this old Bed and Breakfast lodge that usually services peddlers and IPS employees. It was very picturesque and… Oh, never mind, the quarry, yes. I got there by mid-day and discovered the strangest thing! … Carrowodore's villagers had erected a temple of some sort, which encased a still smoking chasm that I suspect the meteor had either fallen into or created by its impact. <br>" +
                '<div class="tex8px"><br></div>' +
                " I got a few pictures before the villagers discovered me and chased me off the grounds. Haha! I've never been more frightened in my life! My boss threw that article away for some reason, and I never returned to Carrowdore to make further investigations. ",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            html(
              'An anecdote. Yeah. You know me… Been living an adventurous life for so many years. Did I tell you about that time I infiltrated the Cyker Shipping Hold? There were reports of the conditions there that upset the ruling classes. Conditions that were deemed too harsh, even for serfs and slaves. <br>' +
                '<div class="tex8px"><br></div>' +
                ' I entered labor as an undercover ex-prostitute that wanted to make a better life for herself. And the things I saw in there… Man… The foremen used that facility for other businesses than just loading and unloading boxes. People could come in there to buy bootleg alcohol, stolen merchandise and even denaar resin. There were prostitutes, of all ages and sexes… A deplorable sight. And the real workers were treated worse than cattle. Whipped, mutilated… <br>' +
                '<div class="tex8px"><br></div>' +
                ' But it was just a matter of time. I used my Canon to depict this unbelievable horror. Some of those pictures ended up in the White Herald and I could say that I partook in the downfall of Cyker Shipping Hold 1.0. The new foremen are harsh, but more in a Westside Assembly Plant way, if you know what I mean.  ',
            );
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          if (t.ran9 === 1) {
            text("Ehm… Frightens me… Let's see… A very odd question. ");
            if (t.will <= 9) {
              text('But… perfectly legit, Master.');
            }
            text(' Okay, well, I guess I don’t like… Fish. Haha… ');
            if (s.action2 === true) {
              text("It's perfectly fine that you've served fish tonight. I can just eat the potatoes instead.");
            } else {
              text('So, that was obviously the right choice (blushing smile).');
            }
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Okay… Is this a game (smile)? Well… This isn’t a fright, really, but it's something that's really irksome. Orphans. … Haha, no, I'm not afraid of them, but they make me so sad. I want to do anything to help them. I know there's an orphanage here in Redhaven. I'm gonna visit it someday.",
            );
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              "Excites me? Oh, well… There's nothing better than a glass of wine and a nice story to read after a hard day's work. I guess it's life's simplest things that excite this girl. ",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Well, you know me. I live for a good news report. That feeling of unearthing a grizzly story, getting to the bottom of a rumor or just uncovering a fantastic tale that'll enthrall the citizens of Ikaanos when they read about it. … That excites me, ",
            );
            if (t.malove >= 60) {
              text('even more so than a good fuck. Sorry honey. No. Just kidding. Or am I (smile)?');
            } else {
              text('even more than all the gold on Raana.');
            }
          }
          text(' ');
        }
        text('   ');
      }
      text('     ');
      if (t.girlids === 8) {
        text('    ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.ran9 === 1) {
            html(
              "Oh… I don’t like talking that much about my past… But… Okay… There's this one thing that stands out. People are so surprised when I tell them. But it's common knowledge out in the forest tribes. Where I lived for a couple of years. <br>" +
                '<div class="tex8px"><br></div>' +
                " Anyway, it's those Monkeys. The Beryll Apes. I visited their villages when I was a member of that cult before I came to Kymanto. And… They're almost like us. They have their own language, even if it's simple, and they trade with us, they use axes and all sorts of stuff. They even have these funny dances and enjoy music! Haha… But they hate military men. They hate helmets and guns. That's why there's been so much hostility lately. And they're very, very shy. They tend to walk away if they see people. Humans, that is. You have to greet them in their own language. <br>" +
                '<div class="tex8px"><br></div>' +
                " But they're so kind. So… Furry… And they know how to throw a tribal party. ",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Eh.. “Annodote”? I don’t know what that means but you want to hear something funny about me? Okay… I could tell you about this one and only time I performed on the Mastersphere. Yes, I've been there. Perhaps I've told you",
            );
            if (s.guests >= 3) {
              text(' (Rachel glances out at your guests and smiles proudly)');
            }
            html(
              '. <br><div class="tex8px"><br></div>' +
                " And it was a blast! Sure, I was only a kid back then, but I sang a duet with my father. It's called Shallow. An old song from Earth. We made a fortune that week, performing every day, singing together with people up on stage. It was so professional. The best time of my life. ",
            );
            if (t.will <= 9) {
              text('Ehm, before I came to you, ');
              show(s.callname, '$callname');
              text('.');
            }
            text(' ');
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          if (t.ran9 === 1) {
            html(
              "Frightens me? Well, I used to hate the outdoors, but that all changed after my cult phase. Oh. I can't sit in a space shuttle. I visited the Mastersphere once, as you might know (proud smile) and when we returned to Raana, it malfunctioned and was close to crashing. But the experienced space captain, or whatever you call it, managed to land it safely. <br>" +
                '<div class="tex8px"><br></div> But I\'m not getting into one of those death traps again! ',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Hmm… What terrifies this girl… Well… I hate hairy men. It's not sexy in any way. There… Honest, short answer… ",
            );
            if (s.action5 === true || s.action4 === true || s.action3 === true) {
              text('Cheers!');
            }
            text(' ');
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.ran9 === 1) {
            text('Oh… Eh… Standing on stage? Singing? Dancing in front of a crowd. I want to be famous. ');
            if (s.action6 === true || s.action4 === true || s.action3 === true) {
              text('Cheers to that!');
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            html(
              "Oh… Ehm. Well, I love fashion and fancy dresses. I love walking around looking great. It's a mirror. If your soul sees how beautiful you are, your soul becomes beautiful too!     <br>" +
                '<br><div class="tex8px"><br></div><center> <strong><em>Character insight gained!</em></strong><br>' +
                ' Rachel has a small chance of increasing her <strong>Happiness</strong>' +
                ' once per day if you let her walk around in formal clothes. </center>',
            );
          }
          text(' ');
        }
        text('   ');
      }
      text('   ');
      if (t.girlids === 9) {
        text('    ');
        if (t.ran3 === 1) {
          text(' Ehm. Okay. ');
          if (t.will <= 9) {
            text('Alright, Master');
          } else {
            text('Alright, hombre');
          }
          text('. You want to hear something interesting? ');
          if (t.days >= 4) {
            text("Maybe I've told you this before, but what the hell. It's a good story.");
          } else {
            text(
              "You're gonna learn a lot about me, senni. We don’t know each other yet, and you're gonna have to take a long time opening this Latina. Haha. I keep almost twenty ordinary lives inside me.",
            );
          }
          html(
            '<br><div class="tex8px"><br></div>' +
              " I once stood in the catacombs beneath the mayor's palace in Crystal Heights, on Emerald Island. Don’t ask me how I got there. It was my old boyfriend who did… a heist of spectacular size. It was the heist that finally got him killed. <br>" +
              '<div class="tex8px"><br></div>' +
              " Anyway, hombre. I don’t know where to begin. But, oh, what wealth there is inside that place. And the tech! They have this hidden hangar with a huge ship, with a launch door on the side of the mountain that leads out toward the ocean. I'm not talking about a shuttle here. This is one of them battleships of old days. Must've been over 700 feet long. Yeah, I did say I'm talking about something huge here. ",
          );
          if (t.will >= 10 && s.cock >= 3 && t.days >= 15) {
            text('This piece is larger than that thing you have between your legs, hombre. Haha!');
          }
          html(
            '<br><div class="tex8px"><br></div>' +
              ' Anyway, we made it out, with a special shipment of 350-year-old whisky that my boyfriend sold for 10k to a Golden Dragon representative. Haha, that fucking mayor probably paid for and drank his own stolen shit at that restaurant a month later. <br>' +
              '<div class="tex8px"><br></div>',
          );
          if (s.action4 === true || s.action5 === true) {
            text('Okay, I raise this wineglass in honor of that special night. ');
            if (t.will <= 9) {
              text('And… To… Honor my Master, of course. My new man!');
            }
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          html(
            '  Ehm… Okay… Worst thing I know? Let me think. … Poverty. I hate a man who cannot provide for himself. What is the meaning of that? <br>' +
              '<br><div class="tex8px"><br></div><center> <strong><em>Character insight gained!</em></strong><br>' +
              " If you have less than 500 dollars in your Inventory, AND an Influence below 1000 points, there's a small risk, once per day, that Sofia's Happiness and Affection toward you will decrease. </center>",
          );
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.ran9 <= 2) {
            html(
              'How do you want me to answer that question? Hmm… Let me think. Success and wealth enthrall me. That is really something I admire. <br>' +
                '<br><div class="tex8px"><br></div><center> <strong><em>Character insight gained!</em></strong><br>' +
                ' If you keep at least 15,000 dollars in your Inventory, or maintain an Influence of 2000+ points, Sofia as a small chance or raising her Happiness and Affection for you (once per day). </center>',
            );
          }
          text(' ');
        }
        text('   ');
      }
      text('   ');
      if (t.girlids === 10) {
        text('    ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.ran9 === 1) {
            html(
              "Anecdotes? Are we talking before or after I became a prison camp fuck-toy? Sorry… It's just me being bitter again. Alright. Before it is. Ehm… Okay… Have I told you why Professor Wolf hated my Academy Patron, Mr. Targisian Ekker? You know Prof. Wolf is a rather eccentric man. He believes he's a gatekeeper, protecting the Ikaanian people against knowledge that shouldn’t be made public. That got him into an argument with Professor Ekker, and the thing quickly spiraled into a despicable mess after my patron and I walked into one of their little rituals down in the basement. <br>" +
                '<div class="tex8px"><br></div>' +
                " And that's also why Professor Wolf wanted to get rid of me. Because of what Ekker might've told me and because of what I might have seen down there. So, he's the very reason I ended up at that prison camp. Professor fucking Wolf… <br>" +
                '<div class="tex8px"><br></div> I can\'t remember much else. Sorry. I was just a child back then. ',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            html(
              "Oh… Ehm… Well, there's not much to tell really. I spent those four years in a prison camp before coming here and… What anecdotes can I pull from that experience? Oh, there's this one thing. Maybe I've mentioned it. <br>" +
                '<div class="tex8px"><br></div>' +
                ' I was 16, I think, and my second year at the prison was almost over. The monsoon had passed. Everything was wet. And then I mean everything - from the inside out. It felt like we lived in a mangrove forest. And you know how lizards move after the monsoon, right? They migrate to greener pastures. Well… Our camp got in the way of two big Charuk males. 20 feet tall, 100 feet long. You can imagine what happened. … It was a bloodbath. Two good friends died, and over ten guards perished while defending our outpost. And the rest of us might have escaped too if it wasn’t for the Oregon brothers. Four imprisoned highwaymen who got pardoned and gifted two sex slaves in return for joining the ranks of the soldiers. ',
            );
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              "Ehm.. Hehe… There's not much that can scare me. Not after what I've been through. So, I'm sorry, I cannot answer that question. Let me think about it.",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            html(
              "I have no fears that I can think of. I don’t like being tied up and left in the dark, but it wouldn’t have any real effect on me as I'm so used to it.   <br>" +
                '<br><div class="tex8px"><br></div><center> <strong><em>Character insight gained!</em></strong><br>' +
                ' Tying Averil up during Bondage will not affect her <strong>WILLPOWER</strong> negatively. </center>',
            );
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.ran9 === 1) {
            text("Ehh… There's nothing that excites me really. I… Not having to suffer? I don’t know. ");
            if (t.will <= 9) {
              text('Sure, living with you, Master, is very nice… But…');
            }
            text(' Yeah… Tough question.');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              'Haha… Well… I do like mathematics, science and all that other stuff I was left without when I got imprisoned. I have a lot of catching up to do.',
            );
          }
          text(' ');
        }
        text('   ');
      }
      text('       ');
      if (t.girlids === 11) {
        text('    ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.ran9 === 1) {
            text("Anecdotes? Ehm, you've probably read all the exciting stuff about me already. But… Ehm, okay. ");
            if (t.days <= 4) {
              text(
                "We've just met, so I don’t know if I should tell you this… It's about my long-time friend, Jenna Larsen. ",
              );
            } else {
              text('Did I tell you about my friend Jenna Larsen?');
            }
            html(
              ' She… was captured on the Mastersphere, when we attacked it… Right before I became a slave and all other shit happened.  <br>' +
                '<div class="tex8px"><br></div>',
            );
            s.pic = 108;
            text(
              ' She\'s such an inspiration. … And she was my best friend. We shared everything. Secrets. … We took care of each other. Jenna started from the very bottom of things, crawling around on the floor as a sex slave in Dockgrave tavern. That\'s an awful place you know. It takes away the soul from all girls who end up there. What does that owner say to all newcomers? "Gotta learn to love the seamen". ',
            );
            if (t.will >= 25) {
              text('Fuck. Disgusting man');
            } else {
              text('Well… I guess he knew how to scare his property into submission');
            }
            html(
              '. <br><div class="tex8px"><br></div>' +
                " Anyway, Jenna escaped, lived an adventurous life in Ikaanos, hiding away in Marston Swamps and around Kasey's Park. The long arm of Dockgrave doesn't reach past Furry's and the Red Tiger's districts so she was relatively safe there.  <br>" +
                '<div class="tex8px"><br></div>' +
                ' Anyhow, two years passed, and Jenna built up herself, learning to avoid danger, learning how to fight. … She finally left Ikaanos and joined up with the Freedom Corps on her 20th birthday. The girl was one of the new initiates that year and we had such a party for her and the others. Wow… And then, right after that, she began climbing the ranks and became one of our most trusted captains, leading attack group Beta when we hit the sphere.  <br>' +
                '<div class="tex8px"><br></div> I wonder what happened to her…  Anyway… Enough. ',
            );
            if (t.will >= 20) {
              text('I hope we can unite again one day.');
            } else {
              text(
                "Just silly. I'm beginning to realize it was just a fantasy. We can never overthrow the patriarchy. ",
              );
              if (t.malove >= 70) {
                text('I… I hope I haven’t been too much of an embarrassment for you, ');
                show(s.callname, '$callname');
                text('. ');
                t.arispec = true;
              }
            }
            text('   ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(' ');
            t.ran55 = random(1, 3);
            text(' ');
            if (t.will >= 20) {
              text(
                ' Anecdote? Haha… Okay. I know more about this world than your best Academy professors. Trust me. Alright… You asked for it. Now, let me tell you a thing or two about the real Raana.',
              );
              t.aaca = true;
              text(' ');
            } else {
              text(
                " An anecdote? Haha… I don’t know… I… I'm not in a position to have anecdotes that's worth anything. Sorry, but I'll just disappoint you, ",
              );
              show(s.callname, '$callname');
              text('. I would like to know a little more about you, however. Or about the world around us? ');
              t.taria = true;
              text(' ');
            }
            text('  ');
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          if (t.ran9 === 1) {
            html(
              'Worst thing I know? Gotta be space marines. They guarded, harassed and abused me for ten months.  <br>' +
                '<br>' +
                ' I don’t know how many times they came into my rooms, searching for contraband – making me take all my clothes off. I was just one inch away from getting gang-raped so many times. ',
            );
            if (s.quest_aria >= 99) {
              text('Of course, I deserved it… Considering I tried to overthrow their glorious ruler.');
            }
            text(' ');
            s.pic = 107;
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(' ');
            if (s.quest_aria >= 99) {
              html(
                " Hmm… I'd have to say 'My Old Self'. The Swallow. I can… still feel her sometimes, rumbling around inside my mind. But she's heavily chained, like she deserves, and a stark reminder of how bad girls should get treated. <br>" +
                  "<br> I am now solely devoted to serving you, so have no fear she'll ever come back. ",
              );
            } else {
              text(
                ' Oh… A frank question. I\'ll give you an honest answer then… I… I hate everything that the Spheremasters stand for. Their culture, their use of power and how they suppress everyone who opposes them. Fucking assholes. They created this "post-Severance" world just so they could get free teenage pussy and collect heaps of gold. We don’t have to live like this! ',
              );
              if (t.will <= 9) {
                text("Well, of course, I accept my position as your slave, but… there's good slavery too.");
              }
              text('  ');
              if (t.will >= 10 && t.malove >= 60) {
                html('<br><div class="tex8px"><br></div> (Whisper) Please, Mr, ');
                show(s.pcLastName, '$pcLastName');
                text(
                  ", we've become good friends. Almost… More than friends… And… You have to listen to me! Okay? Set me free. Let me return to my group. And… I promise I'll call on you when the time is right to strike back. Do this for Raana. We are humanity's last hope.  ",
                );
              }
              text(' ');
            }
            text(' ');
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.ran9 === 1) {
            text('Excites me? ');
            if (s.quest_aria >= 99) {
              text(
                'The only thing I find exciting is your firm hand around my neck and your massive shaft thrusting itself in and out of my bodily cavities. That, and serving our beloved republic in every possible way. ',
              );
            } else {
              text(
                'Ehm… Okay… Well, I guess you know the answer to that question already. Peace on Raana, equality and all that shit. Haha! ',
              );
              if (s.action4 === true || s.action5 === true) {
                text("I'll take some more wine. Cheers!");
              }
            }
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Well, ehm… Okay… Apart from the obvious stuff… I guess I love living in the wilds. I had a very secluded and wealthy upbringing, so I guess I missed out on all that when I was a child. There's nothing better than swimming around naked in mud ponds and rolling around on the grassy plains. Ahhh… ",
            );
          }
          text(' ');
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 12) {
        text('    ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.ran9 === 1) {
            text("Ehm, Sir? Anecdote. Well… Okay… I've lived a very peaceful life, however. There's not much to tell.");
            if (t.days <= 4) {
              text(
                "I know that you don’t know me yet as I've just arrived here… But I guarantee you, I'm a boring, regular girl. Nothing interesting at all. I've not seen the same adventures as you have.",
              );
            }
            html(
              '<br><div class="tex8px"><br></div>' +
                ' However, I could tell you a bit about my last Master. Mr. Horbock. He was… Or is, a very special man. I… I kind of miss living in his house. I had good friends there and I was left alone from many of the chores a slave usually has. I could do whatever I wanted. But I… failed him in one big matter and here I am.  <br>' +
                '<div class="tex8px"><br></div>' +
                ' Anyhow, Mr. Horbock. He never had a wife. He is instead… a collector. ',
            );
            if (s.avatars >= 2 && s.apavatars >= 2) {
              text('Just like you, Sir.');
            }
            html(
              " A collector of girls. He assigned us various tasks – bed slave, kitchen slave, garden slave. I was, of course, assigned to the garden, as that's my specialty. But there was this one place he never allowed us to enter. In the middle of his garden. It was… a temple. House of the Aesir. His old gods. The same kind as my Master used to come, at late nights, when the stars were right, and feast and chant inside that large timber building. They had special girls with them, blond Scandis, who cleaned and maintained their secret house.  <br>" +
                '<div class="tex8px"><br></div>' +
                ' One day, I couldn’t resist. When Mr. Horbock was out on an errand, I snuck inside and had a quick look. It was magnificent. In the center, there was this huge wooden statue with… Ehm… A large… thing between his legs. Rising high toward the ceiling. The statue was covered in gold and runes that I could not understand. And the smell… It was like tar, and something else… Godly… I… I still have dreams about that sculpture, how it… lies with me in… Oh, sorry, that was very inappropriate.  ',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            html(
              'Oh, you want me to entertain you with stories? Okay, of course. It is my duty as a slave. <br>' +
                '<div class="tex8px"><br></div>' +
                " Raikan, from where I come, is a very special place. What do you know about it? Well, for starters, it's strictly forbidden to live there unless you belong to one of the 23 great Japanese families who came to Raana before The Severance, unless you get a special permit from the Hyōgi-kai. The council chamber.  <br>" +
                '<div class="tex8px"><br></div> It\'s a very safe place, even if Skyguard says it\'s raider territory. ',
            );
            if (s.raien1 === 1) {
              text(
                'Well… It was safe until the gangs came. Just a few years back. We have a militia, the Senshi, but they have suffered heavy losses against the Black Scorpion and Kyruyga-Kai. I remember the time before the gangs, when I was a little girl. I could do chores on the other side of Raikan. No rapists, no murderers… Just happy and helpful people everywhere. ',
              );
            } else {
              text('But you know everything about that. The destroyer of The Black Scorpion (smile).');
            }
            html(
              '<br><div class="tex8px"><br></div>' +
                " Anyway, speaking of better things. Raikan was one of the first settlements outside the Hamilton-Crystal territory to raise on Raana. I know that every part claims something similar, but we built great stone houses 300 years ago, and much of it remains since before The Severance. It's a fantastic place. Beautiful in every way.  ",
            );
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          if (t.ran9 === 1) {
            text("Oh… Worst thing I know? Well… I… I'll have to say… ");
            if (t.sadista <= 19) {
              text(
                "A Master's whip… I hope my answer is not too disturbing, but I have some past experiences that still haunts me.",
              );
            } else {
              text(
                'Spiders and bitter bugs. I got stung by a bitter bug when I was a child. I almost died. The pain was intense. The nightmares even worse. It took two weeks before I could walk again. Terrible creatures. A negative side-effect of working in gardens all day long.',
              );
            }
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Oh… That question has so many answers. Except for bitter bugs, which I hate, I also cannot stand noisy taverns – especially not those in Redhaven and in The Docks. They are the very worst examples of what's wrong with the Ikaanian culture. ",
            );
            if (t.likesadist >= 45) {
              text("Except when I see all those girls in bondage. It's… Arousing… In a strange way… (Blush)");
            }
            text(' ');
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.ran9 === 1) {
            html(
              "(Blush) What an awkward question. Sorry, Sir… I… I don’t know how to respond to that… Ehm, what excites me. Well, a big garden, that's well-kept, and heavy with fruit. There's no better place to be in. <br>" +
                '<br><div class="tex8px"><br></div><center> <strong><em>Character insight gained!</em></strong><br>' +
                ' Applying Mai-Lynn as a Gardener will boost your Garden incomes with 30% and raise her Happiness by one extra point per day – if you have a fully maxed-out Garden! </center>',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            html(
              "Ooh… Sorry, I didn’t expect that question. Well, hmm… I guess… Writing poems and meditating over their meanings. My father is a great poet and he's taught me a lot about the holy ways of expressing your soul through words. <br>" +
                '<div class="tex8px"><br></div> Sorry if I bore you. I\'m a very special girl. ',
            );
          }
          text(' ');
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 13) {
        text('    ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.ran9 === 1) {
            text(' ');
            if (t.malove >= 60) {
              html(
                ' Oh… Anecdotes… Well… I guess this evening calls for… Something personal… Right (smile)? I know you like that. <br>' +
                  '<br>' +
                  ' Given your enthusiasm for oral sex – receiving it, at least – you might enjoy this story. This happened with my first boyfriend, when I was 18. Just to set the stage: I’d suck him basically every time we had sex – not that he would ever reciprocate, mind you – but he kept whining that he wanted to go ‘all the way’ and actually cum in my mouth. I don’t know how many times I told him, ‘No,’ but he just wouldn’t stop asking. <br>' +
                  '<br>' +
                  ' So, finally I agreed to do it once, just to shut him up. However, I made him promise to eat me out afterward – because why should he get to have all the fun, right? <br>' +
                  '<br>' +
                  ' Haha… Anyway, we agreed to meet up the next day. He was so excited – it was almost pathetic (smile). Honestly, he didn’t last two minutes after I started on him, and he didn’t bother to warn me he was going to cum, like I asked – so all of a sudden, I taste him in my mouth, and it’s a huge load. Cum is just so nasty: I just have no idea how some girls swallow it. Just thinking about it makes me want to puke. <br>' +
                  '<br>' +
                  ' So there I am, with his quivering dick in my mouth and this huge, nasty pool of jizz just sitting on my tongue, and I just couldn’t help it. I started coughing – I mean really, violently coughing. I swear I wasn’t trying to do it, but most of that shit ended up on his face. You should have seen the look he gave me: It turns out that women aren’t the only ones who don’t like getting cum on their faces. <br>' +
                  '<br>' +
                  ' Then what do I do? I go get a towel and help him clean it off. If I had it to do over again, I should have just let him clean himself up. So, anyway, after that’s all done, he tells me that it’s time for him to leave. <br>' +
                  '<br>' +
                  ' That’s when I remind him about his promise to eat me out. He looked like I had just spit up cum all over his face again. Then he starts talking about how we’ll do it next time and he really has to get home and all of these other bullshit excuses. By that point I was so upset that I made it really simple for him: he could either get to work between my legs or he could find a new girlfriend. <br>' +
                  '<br>' +
                  ' He actually thought about it for a minute, the bastard, but then he got down on his knees in front of me. Honestly, he looked like I’d asked him to kiss a rabid wrool cat. So, I grabbed a handful of his hair and pushed him down onto my pussy and he started licking. <br>' +
                  '<br>' +
                  ' It was a total letdown: I could barely feel anything. Looking back on it, he was probably just so inexperienced he didn’t even know how to find my clitoris – or maybe he didn’t even know that girls have clits and that’s where he needed to focus his attention. Anyway, we broke up pretty soon after that. <br>' +
                  "<br> Haha, Master… Maybe not the story you'd expect from me… But you asked! ",
              );
            } else {
              text(' Oh… Hmm… An anecdote. Well… I do have a rather interesting story to tell. ');
              if (t.days >= 10) {
                text('Maybe you’ve already heard about this, but here it goes.');
              }
              html(
                '<br><br>' +
                  ' You know, these old buildings in Ikaanos sure are interesting… I guess that after the Severance, everyone has just been trying to keep things the way that they were – even though that was like 200 years ago. I bet if the Severance never happened, every one of these buildings would have been torn down and replaced at least a century ago. <br>' +
                  '<br>' +
                  ' Anyway, I was thinking about that while I was cleaning up your house earlier. I found some old stuff tucked behind a wall board. It could have been sitting there for decades, you know – long before your brother bought the place. Something similar happened to my family when I was a kid, but what we found was way more than a little merchandise. <br>' +
                  '<br>' +
                  ' My parents opened a clinic in Whitehaven - in one of these old buildings. It had pretty much been abandoned, so it took us weeks just to clean it out before we could even think about setting it up for their medical practice. <br>' +
                  '<br>' +
                  ' There was this weird little room in the back and we couldn’t figure out what it was for – maybe a closet, or something? Anyway, we were just going to use it to store cleaning supplies. We set up a shelf and started stacking it up with bottles of detergent and stuff, but the floor collapsed under one corner of the shelf and it fell right through the back wall. <br>' +
                  '<br>' +
                  ' The whole thing was fake, and there was a hidden room back there with rotting crates of circuit boards in it. We found some markings and I guess we couldn’t really say for sure, but it looked like they had been hidden back there since before the Severance. Can you image that? This room that literally nobody knows about had been waiting there for 200 years for us to discover it. <br>' +
                  '<br>' +
                  ' Of course, the boards themselves were useless after all that time: They were all corroded from heat and moisture. Can you imagine if they still worked? We would have been rich enough to own slaves ourselves, instead of me ending up as one. Not that my parents ever would have even considered it (sigh).  <br>' +
                  '<br>' +
                  ' I got to spend the next two months with a pocket knife scraping gold off the terminals, but I learned a lot about circuit boards in the process and we used the money to buy some new medical equipment – so I guess it all worked out okay. <br>' +
                  '<br>' +
                  ' The lesson that I took from it that even if you go in thinking you’re getting one thing, you need to consider the possibility that you’re overlooking something much more valuable just because you don’t see it at first glance. ',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(' ');
            if (t.masterlove >= 50) {
              text(' ');
              t.ranny = random(1, 2);
              text(' ');
              if (s.quest_cat <= 22) {
                t.ranny = 1;
              }
              text(' ');
              if (t.ranny === 1) {
                text(' ');
                s.pic = 110;
                text(
                  ' Alright… An anecdote… Oh, have I told you about this one time I visited castle Bellemme? I... I don’t want you getting any ideas from this… What am I saying, I’m sure you’ve already got more ideas than I could even imagine. Anyway, the point is this: I’m not a lesbian – I’m not even bisexual. I definitely don’t want to have sex with ',
                );
                if (s.avatars >= 2) {
                  text('my sister slave');
                } else {
                  text('another girl');
                }
                html(
                  ', so don’t get your hopes up, but there was this one time I had an orgasm with another girl. By the two moons, that was a perfect day. <br>' +
                    '<br>' +
                    ' My parents were called to consult at the household of a prominent noble family: They were having trouble conceiving a child. While my mother and father met with the couple, there was a young man staying there – about my age. He was a cousin or maybe a younger brother to the household patriarch, or something. I don’t remember. <br>' +
                    '<br>' +
                    ' Anyway, there wasn’t anything for me to do during the consultation, so he volunteered to show me around the grounds. He had a perfect body: you know, like all crazy-rich people do. Tall, handsome, strong but with no ridiculous, over-the-top muscles bulging everywhere. So, we’re probably about 15 minutes into the tour and we’re already flirting with each other. I’ll be honest: I was wet. I wanted to get with him bad. <br>' +
                    '<br>' +
                    ' He’s got like tons of experience compared to me. I’ve only had a few boyfriends up until then, and none of them were anything like him. He can see right away that I’m way into him, so he takes the tour inside and pretty soon we end up in his bedroom. The whole house was like a palace. I swear, he had the biggest bed I’ve ever seen. <br>' +
                    '<br>' +
                    ' As soon as he closes the door, I’m pulling his shirt off. He probably thought I was a total slut… Once he gets me naked, he lifts me up with those big, strong arms and lays me down on the edge of the bed. Then, he kneels and starts going down on me. Oh… he was so good. I pretty much cum immediately. I don’t remember, but I must have squirted all over him. <br>' +
                    '<br>' +
                    ' Still, he’s completely cool. He lays down beside me, holding me, giving me time to recover. Then, at exactly the right moment, he starts nibbling on my neck and I’m immediately wet and ready to go again. He slides on top of me and slips his big, fat dick inside of me. I almost came again right that instant, but then he starts fucking me, slow and deep. <br>' +
                    '<br>' +
                    ' So, I cum again. That was the first time I came twice before the man I was with had even cum once. He must have really gotten off at making girls cum, because he was damn good at it. <br>' +
                    '<br>' +
                    ' When I managed to get myself together again, I figure it’s my turn to take care of him, so I climb on top and slide down on his cock. I thought I was a sex goddess herself, but looking back now I was probably being ridiculous – I didn’t know anything about men at that time. I was way too young… <br>' +
                    '<br>' +
                    ' Anyway, I’m riding him when suddenly I see that there is a maid standing in the corner of the room. I like immediately freak out, but somehow, he calms me down. He tells me everything is okay – that it’s normal in a big house like this for there to be a maid in every room, all the time. He even tells her to turn away and soon I’m riding him again like it’s nothing. <br>' +
                    '<br>' +
                    ' That goes on for I don’t know how long until we both cum simultaneously. At that point I could hardly see straight – maybe I even passed out for a few minutes. Anyway, the next thing I know I’m lying in his arms and I’m just feeling amazing, but then I look down and the maid is down between his legs, sucking him off. <br>' +
                    '<br>' +
                    ' But he isn’t even getting hard and that’s when I realize she isn’t blowing him – she’s cleaning him up using her mouth: She’s sucking my juices off him and swallowing the last few drops of his cum so none of it gets on the bed sheets. I probably should have freaked out again even worse at that point, but I just didn’t care anymore. I was glowing and it actually felt kind of good knowing that someone else was taking care of him. <br>' +
                    '<br>' +
                    ' After a while, he says he has to go, but he really enjoyed spending the afternoon with me and I can stay in his room as long as I want to get myself together. He says he’ll send a servant to let me know when my parents are finished with their consultation. <br>' +
                    '<br>' +
                    ' So, he gets dressed and goes and I’m left with this maid who is still at my feet in the bed. It’s just starting to get a little awkward when she asks, ‘May I clean you up, Mistress?’ I don’t know what I was expecting, but it seemed like it would be rude to refuse so I said, ‘Sure.’ She crawls up toward me and presses her mouth down between my legs and she starts gently licking and sucking his jizz out of my pussy – and she’s swallowing it, like it’s nothing. <br>' +
                    '<br>' +
                    ' Like I said: I’m not into girls and the thought of swallowing cum makes me want to puke, but there was something about having that kind of power over another person – that she would do something so disgusting like it’s just part of their job, which it was, I guess… <br>' +
                    '<br>' +
                    ' I don’t know why I didn’t tell her to stop, I really should have – but then I felt my clit starting to tingle again. She knew right away and started giving it more attention. I think I must be a bad person, because I grabbed her by the hair and pushed down until she made me cum again. And after I was finished, she says to me, ‘Thank you, Mistress.’” <br>' +
                    '<br>' +
                    ' So, Master… That must be what every day is like for you, huh? You pick a girl, you pick a hole and you do whatever you want until you cum – and even if you ripped up her ass or pumped your load down her throat, she thanks you afterward. <br>' +
                    '<br>' +
                    ' That’s the way this world works if you’re a man with money and influence – I get it. I think it’s wrong, but I get it – and because I had that experience, I guess I kind of understand how seductive it is to have that kind of power over another person, a slave. <br>' +
                    '<br>' +
                    ' Anyway, remember the consultation? It turned out that the lady of the house was riding the pool boy’s cock when her husband wasn’t around, and she was using TotaLube on herself – so, no babies. Another medical mystery solved.” ',
                );
              }
              text(' ');
              if (t.ranny === 2) {
                html(
                  ' “I probably shouldn’t tell you this, because it’s the kind of thing that could end up with a slave girl dancing on the end of a rope, but I feel like I have to tell somebody and – against my better judgment – I’ve actually started to trust you. Anyway, it’s about the time I spent up on the Mastersphere. Let’s just say it wasn’t what I was expecting. <br>' +
                    '<br>' +
                    ' “The technology was astonishing, of course, and being able to look down and see the whole planet from orbit was something that I’ll never forget. I always kind of imagined that the Spheremasters would be the smartest, most dedicated people you could ever meet – using all of that technology to try to make life better for everybody on Raana. <br>' +
                    '<br>' +
                    ' “Yeah, well – not even close. You take the worst, the meanest, the most vile and degrading whorehouse in all of Ikaanos and maybe multiply that by 1,000 and that’s pretty much what the Mastersphere is like. <br>' +
                    '<br>' +
                    ' “The Spheremasters are always looking for a chance to get themselves off – and don’t even get me started about the Chancellors: By the Two Moons, they are into some twisted shit. They bring up girls from Raana, use them up and then toss them aside like they are nothing – literally nothing, like little pieces of trash. <br>' +
                    '<br>' +
                    ' “It went so far beyond anything I’ve seen, or even heard about, in Ikaanos. I think even you might be a little uneasy at the kinds of things that happen up there. I will say this: whatever strings you pulled, they kept me safe while I was up there. I didn’t have to put out for anyone, although I could tell that there were plenty who would have liked to take a turn with me. So, I guess I should say ‘Thank you’ for that. <br>' +
                    '<br>' +
                    ' “But the worst part – or maybe it isn’t actually the worst part – but it’s pretty awful all on its own… The worst part is: They have all this tech up there that could actually be used to make life a lot better for the people living down there, and they aren’t doing one single thing with it. When they let me in to use the QVS, there was literally dust on it. I found an old log file in the computer interface and as best I could tell nobody had used it in ten years. <br>' +
                    '<br>' +
                    ' “It’s just such waste – such incredible waste… Waste on a scale that I couldn’t even imagine – and all so a few old guys can get their rocks off. I really think that what I saw up there was true evil: Or, if it wasn’t, then I hope that I never, ever do see true evil. <br>' +
                    '<br>' +
                    ' “Anyway… I’m not telling you any of this because I want to start a revolution, or anything. I’m no Aria Bianchi. All I want to do is help people, make them better. But, like I said, I had to tell somebody, because we are on our own down here. Nobody – I mean nobody – is watching out for us. Those degenerate fucks, I bet if they could re-open the quantum gate to Earth tomorrow, they wouldn’t do it because this arrangement is working out just fine for them.”  ',
                );
              }
              text(' ');
            } else {
              html(
                ' Oh… Master… Hmm… I don’t know if this is an anecdote, but it’s something I’m often thinking about. <br>' +
                  '<br>' +
                  ' Do you, Sir, ever ponder about what would happen if things turned out differently? I mean, like what if the Severance never happened, for example? Of course, according to Chaos Theory none of us would even exist, because our great-great-great-great-great-grandparents would have met and married other people given such a huge shift in the timeline. <br>' +
                  '<br>' +
                  ' But what if the Severance never happened and we were still here? My parents would probably still have gone into medicine – that would never change – but they would still be alive, I’m sure. <br>' +
                  '<br>' +
                  ' Did you know the formal slave trade on Earth ended more than 600 years ago? I wouldn’t be a slave. There wouldn’t be any slaves on Raana, in Ikaanos or anywhere else. But that means you wouldn’t be a Master. <br>' +
                  '<br>' +
                  ' Could you deal with that, not having compliant girls ready to spread their legs and take your cock any time you want? You would have to find a girlfriend and get married. Would that be enough for you – being with one woman, who would be your equal? <br>' +
                  '<br>' +
                  ' For me, it’s an easy choice: no Severance means I’m not a slave and our lives are so much better. Can you imagine the kinds of things they have on Earth by now: General artificial intelligence, humanoid robots, direct neural links with computers and medicine so advanced that nobody ever dies? If Earth still exists that is… Nobody knows… <br>' +
                  '<br>' +
                  ' For you, it’s a little more complicated, isn’t it? Which would you choose: Virtual immortality and a life of personal comfort and ease – or this shitty world where you might die tomorrow but in the meantime have a house full of hot girls who will suck your dick, swallow your cum and lie to you about how much they like it? ',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              'Worst thing I know? Hmm… Except Trachtea Vulgara – that disease that afflicts long-term denaar addicts? ',
            );
            if (t.malove >= 70) {
              text("And the taste of a man's juices? Haha…");
            }
            text(
              " Well, that must be the face of that perverted uncle of mine. He who sold me into slavery. He'd always looked at me like he wanted to rape me. Now, that thing he did. Selling me… as a slave. It was like a thousand rapes.",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Hmm… Interesting. Must be the Trembola flower. It's very rare, thankfully, but highly sought-after for its medicinal properties. But why does it frighten me? Well, if you catch it down-wind, chances are that the flower's pollen infects your airways. It acts like a parasite and roots itself in your nervous system. It's terrible, as its tendrils grow inside you. Extremely painful. There are cures, but they're really expensive.  ",
            );
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.ran9 === 1) {
            text('I think you know what excites me, Master. Finding cures. Helping people. I live for that.');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              'Well, except curing diseases and helping people? I guess watching old documentaries on the ENSYS system is something I appreciate. I love to learn new stuff – not only through books.',
            );
          }
          text(' ');
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 14) {
        text('    ');
        if (t.ran3 === 1) {
          text(' ');
          if (s.broway >= 11 && s.broway <= 19) {
            text(
              "Hmm… Okay… An anecdote? I guess you want to hear about your brother more than about me, right? Well… We all know he was a kind Master, but you wouldn't believe what he did for my 18th birthday. ",
            );
            if (t.days >= 6) {
              text("Maybe I've already told you about this?");
            }
            html('<br><div class="tex8px"><br></div>');
            if (t.days >= 6) {
              text('Anyway, ');
            }
            text(
              'I had just gotten out from my bed in the guestroom, put my clothes on and headed out for the kitchen to brew Mr. ',
            );
            show(s.pcLastName, '$pcLastName');
            text(' his morning coffee. But… The house was empty. Sara wasn’t there, and Mr. ');
            show(s.pcLastName, '$pcLastName');
            html(
              ' was neither in bed nor in his office. <br><div class="tex8px"><br></div>' +
                ' Then I heard this strange sound coming from the yard, so I hurried outside, dressed only in my panties and a thin tank top. It was cold, but seeing what Mr. ',
            );
            show(s.pcLastName, '$pcLastName');
            html(
              ' had prepared made me feel so warm inside. There was this princess-like horse carriage standing outside, next to the old oak tree, and out from it came Joseph, who told me that for my birthday present, I would live the life of a real princess for 24 hours. <br>' +
                '<div class="tex8px"><br></div>' +
                " And the day was fantastic. We drove all over Ikaanos, visited the theatre, Bianchi's, went through Amber Mall and saw this fantastic show in Crystal Heights, with sparkling stars above our heads. I… I felt so… special… The day ended in Joseph's bed and he gave me this fantastic… Oh, sorry. Not the right place to speak about such things… (blush) <br>" +
                '<div class="tex8px"><br></div> Anyway, that was a very, very special day in my life. ',
            );
          }
          text(' ');
          if (s.broway >= 20 && s.broway <= 29) {
            text(
              "Okay… Hmm… An anecdote… There's not much to tell about your brother, really, but I have this interesting story about the orphanage, if you want to hear about it? ",
            );
            if (t.days >= 15) {
              text("Sorry if I've already told you, but it's an interesting story.");
            }
            html(
              '<br><div class="tex8px"><br></div>' +
                ' Mrs. Keenan, our old caretaker, you know, the one who treated us well? She was a very special lady in many ways.  <br>' +
                '<div class="tex8px"><br></div>' +
                ' I remember this one time when I was eleven years old. It was a stormy night, with a ferocious monsoon hammering our derelict roof and shaking the windows, almost breaking them. Hidden by the shadows and curtains of rain, a gang of raiders made their way through Redhaven that night and pillaged several buildings before stopping at the orphanage, in search of valuable slaves they could sell at the market down in Watery Eyes.  <br>' +
                '<div class="tex8px"><br></div>' +
                " They were four hardy men, and they kicked down our door as if it was a cardboard box. But Mrs. Keenan didn’t intend to let the raiders have their way with us children. She put up a fight, alone, armed only with an old sword left by her late husband. She chopped off the hand of the first raider, pierced the eye of another and cut the third raider's stomach open with an impressive swing. The men were horrified and fled out into the storm again, and never returned. <br>" +
                '<div class="tex8px"><br></div>' +
                ' It was a marvelous sight. That woman… Wow… She should have a statue here in Redhaven. ',
            );
          }
          text(' ');
          if (s.broway >= 30 && s.broway <= 39) {
            html(
              "An… Anecdote… Okay… I don’t remember much from my time before joining your brother's household. My mind has been occupied with other stuff… If you know what I mean, Sir.  <br>" +
                '<div class="tex8px"><br></div>' +
                ' I… I don’t know if this is the right place, but I could tell you about your brother\'s peculiar "ways"? That might make you remember something about him. Okay? <br>' +
                '<div class="tex8px"><br></div>',
            );
            t.ran = random(1, 3);
            if (t.ran === 1) {
              text(
                'You probably already know that your brother liked to get his… manhood cleaned by a submissive tongue each morning. Slowly… For several hours… But it was also this other thing that I experienced for the first couple of years. He called it "the glorious twelve". It was a morning routine until he deemed me fully submissive in the sexual acts. It was… an… erotic whipping session, right after he proclaimed that his cock cleaned and ready. My butt was constantly red for several years and… and thinking about the pain all the time is what finally broke me, I guess.  ',
              );
              if (t.likesadist >= 40 && t.traitvanilla <= 0) {
                html(
                  '<br><div class="tex8px"><br></div>' +
                    ' The toughest part was… ehm… (blush) Well, your brother was so good with the whip that he always made me cum during the glorious twelve. Several times. My pussy was dripping from my own juices… It was so painful but also so… Oh, sorry. Too detailed. Sorry, Sir. ',
                );
              }
              html('<strong>(1)</strong>');
            }
            text(' ');
            if (t.ran === 2) {
              html(
                'One thing that really made me feel like his… possession was when he threw parties and invited all his friends to get a taste of me. He did it when I was still very inexperienced. Sara usually took the lead but I was soon deemed mature enough to service all those men, and women, whom he invited to his mansion. <br>' +
                  '<div class="tex8px"><br></div>' +
                  ' One time, I had to give blowjobs to over ten men, and another time, a couple in their 40s used me as their fuck toy inside the guestroom for over eight hours. And… And I also remember this time during the Virax holiday, when he had a four-day party, with me as the main attraction. I ate nothing but cum for almost a week… Sorry if I go too much into details, Sir.    <strong>' +
                  '(2)</strong>',
              );
            }
            text(' ');
            if (t.ran === 3) {
              html(
                " Your brother's way of punishing his slaves was very… imaginative, for the lack of a better word. <br>" +
                  '<div class="tex8px"><br></div>' +
                  ' Tying us up naked around the old oak tree was not uncommon, giving us only his cum for lunch and dinner. If we didn’t eat, we would have to spend another day tied up against that rough tree trunk. So… That taught us the art of swallowing and getting accustomed to his "taste", if you know what I mean. <br>' +
                  '<div class="tex8px"><br></div>' +
                  ' He also prepped a couple of dinner chairs with two massive dildos attached to the seat. If we did something bad, he forced us to sit on those horrifying devices for an entire dinner. One chair had a smaller anal rod, and the slave who was "good" got to sit on that chair, which was far less painful.  <br>' +
                  '<div class="tex8px"><br></div>' +
                  ' After a couple of months, getting the chair with the smaller anal rod was seen as a reward, and we thanked him for it. (Long silence)…  <strong>' +
                  '(3)</strong>',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          if (s.broway >= 11 && s.broway <= 19) {
            text('Hmm… Worst thing I know? Except those people who want to harm the ');
            show(s.pcLastName, '$pcLastName');
            text(
              ' household? Well, must be leeches. They sucked me dry when I was lying half-dead in Marston Swamps. Horrifying creatures.',
            );
          }
          text(' ');
          if (s.broway >= 20 && s.broway <= 29) {
            text(
              "Oh… That's an easy question, Sir. I hate leeches. They sucked the life out of me when I was lying half-dead in Marston Swamps. If those soldiers hadn’t found me in time, I would be leech food by now.",
            );
          }
          text(' ');
          if (s.broway >= 30 && s.broway <= 39) {
            html(
              "Hm… Tough question… But probably your brother's wrath. If you want me to speak frankly.  <br>" +
                '<div class="tex8px"><br></div>' +
                '  We learned to avoid it by showing complete servitude. But when it came, it was like thunder that ravaged the skies above us, like a crushing force that would leave us… obliterated. ',
            );
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (s.broway >= 11 && s.broway <= 19) {
            html(
              "Hmm… That's easy. A smile from my Master. A genuine smile telling me I've done good. Haha… Silly… I know. But we are frank here, right? <br>" +
                '<br> That, and taking walks in the city. Reminds me of my childhood years. <br><br>' +
                '<div class="tex8px"><br></div>',
            );
            el('center', {}, () => {
              html('<strong><em>Character insight gained!</em></strong><br> Taking ');
              show(t.girlname, '_girlname');
              text(' out for walks (Events & Activities) will give her an extra Happiness point! ');
            });
          }
          text(' ');
          if (s.broway >= 20 && s.broway <= 29) {
            html(
              'Hmm… I don’t know, Sir… I love talking a walk through Ikaanos. Reminds me of my childhood days. When I knew nothing but happiness. <br>' +
                '<br><div class="tex8px"><br></div>',
            );
            el('center', {}, () => {
              html('<strong><em>Character insight gained!</em></strong><br> Taking ');
              show(t.girlname, '_girlname');
              text(' out for walks (Events & Activities) will give her an extra Happiness point! ');
            });
          }
          text(' ');
          if (s.broway >= 30 && s.broway <= 39) {
            text(
              "Hmm… I don’t know… That's a very tough question. Your brother made sure to remove all those feelings. I lived only to service him. Nothing more. Sorry… I cannot answer that. ",
            );
          }
          text(' ');
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 15) {
        text('    ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.ran9 === 1) {
            html(
              "Hmmm… An anecdote? What's that? Oh. Right. Something cool from my past life. I'm still so young so… I mean, I was a child a couple of years ago.  <br>" +
                '<br>' +
                ' Speaking about my childhood… Did I tell you about my brother John? Who cared for me up until I was like 12 or something?  <br>' +
                '<br>' +
                ' John looked like a bear. Big, strong, furry arms. But his heart was actually bigger than his body. And he loved me. "His little Yllis" as he called me, because of my red hair. He actually meant the Amaryllis flower that grew outside our porch but it was a bit too complicated to pronounce. <br>' +
                '<br>' +
                " He saved me from drowning once. This one time, I fell into the neighbor's well when I was eight. Nobody saw it, but my brother got this strange feeling almost a mile away and came rushing back home, climbed down the walls of the well and then back up again, with me on his shoulders. <br>" +
                '<br>' +
                " Our father was furious that he'd left his post at the miller's workshop, as two bucks was deducted from his pay that day. Two dollars. I wasn’t even worth that much to my old man.  ",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            html(
              "Hmm… Something interesting from my past. Let's see… <br><br>" +
                " Oh, my old… boyfriend, from the adventure years, if I've told you about them? You know those guys who saved me after I ran away from home when I was 14? His name was, or is, Russel. Russel Fussel as we used to call him. Haha. <br>" +
                '<br>' +
                " I hope it's okay telling you about this? I've had a hundred guys calling me their girlfriend when I was working at Furry's. <br>" +
                '<br>' +
                " Anyway, Russel's last name was Adler. Yeah. You heard it right. Same big clan that rules the Mastersphere today. He was an ex-emkid who'd left his old life behind, taking twenty gold bars with him, for which he was wanted. <br>" +
                '<br>' +
                ' That gold was precious. Meant the guys in our gang could swing swords and rifles, without worrying about ammo.  <br>' +
                '<br> I wonder what happened to him after they caught us.  ',
            );
          }
          text(' ');
        }
        text('    ');
        if (t.ran3 === 2) {
          text(' ');
          if (t.ran9 >= 1) {
            html(
              "Hmmm… Worst thing I know. Tough one. And we'll not count a genetically engineered three-inch wide, 15-inch long Spheremaster's cock down your throat, right? Hah Okay. <br>" +
                '<br>' +
                " I'm actually a very relaxed girl. There's not much that disgusts me really. Why should I bother? You can't break down just because someone throws a bucket of cum over your face. Shrug and wipe it off.  <br>" +
                '<br>' +
                " The only thing that really turns my stomach is watching how alcohol and denaar slowly but surely destroy families. I've seen it at Furry's so many times. Fathers of starving kids, spending their assembly dollars on booze and screwing us girls instead of buying food.  ",
            );
          }
          text(' ');
        }
        text('      ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              'Hmm… Interests? Apart from spending time with my savior? Haha. Okay, well, one thing I like is the outdoors. Freedom. Listening to all the birds and insects. The harmony. My best memories are lying out in the fields as a kid, together with my older brother, John, and later as a teenager when I travelled the jungles as a scrapper-adventurer. Both times, the sound of nature was in the background. It was my canvas. Cheers!',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            html(
              "Ehm… Okay. What I like to do? Something that interests me? Hmm… Okay, I have this one thing. … Well, it's a bit awkward really. I had this customer at Furry's about a year ago. He was one of my regulars. An old man who couldn’t get hard. I massaged him instead, and we talked, laughed and he told me about his past and everything. <br>" +
                '<br>' +
                " He was a retired scholar from the LCU, Lake City University, who'd moved back to Ikaanos to be with his brother. They had a museum here in… ehm, Whitehaven I guess, with relics and other stuff from World War Three. It was ages ago, 2020s I believe? Numbers isn’t what woke my curiosity, it was the other details Mr. Demsey told me about The War that got me hooked.  <br>" +
                '<br>',
            );
            t.rans = random(1, 3);
            if (t.rans === 1) {
              html(
                'Did you know that World War Three has been called the last old-world war? It was a conflict that saw an end to all them old machines, like tanks and artillery and battleships. It was long before the invention of anti-gravity and fusion, which took war to a  whole new scale. <strong>' +
                  '(1/3)</strong> ',
              );
            }
            text(' ');
            if (t.rans === 2) {
              html(
                " Did you know that over five million soldiers died in the trenches that stretched along the Cherson-Minsk line? Five million! In just two years! That's almost five times as many people living in Ikaanos City today. <strong>" +
                  '(2/3)</strong> ',
              );
            }
            text(' ');
            if (t.rans === 3) {
              html(
                "One thing was about this, ehm, underwater battle between… submarines, I believe Mr. Demsey called them. Like these HUGE boats going underneath the surface. It was fought at a place up north on Earth. Geography isn't my best subject but probably somewhere around the Scandinavian union. Anyway, the battle managed to stop like a hundred nuclear warheads from going off. You know those fabled weapons strong enough to erase an entire city? Maybe we wouldn’t be here today if that battle would've been won by the wrong side. It was a turning point according to Mr. Demsey. <strong>" +
                  '(3/3)</strong> ',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 16) {
        text('     ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.ran9 === 1) {
            html(
              'Hmm… Anecdote. I like that word. Sounds like a beast you find the jungles, haha. <br><br>' +
                " Anyway, I get what you're saying. Let me think. Oh, did you know that Aimee is a great singer? She can use that loud voice for so many purposes! Not just harassing her poor little sister. <br>" +
                '<br>' +
                " She's so good at singing, she actually performed at Melrose Bar a couple of times. Aimee dreamt of reaching the fine halls in Emerald City one day but it was nothing for us lowlifes. I remember how she tried to get a patron. She refused to sleep with them so she was always outta luck. Her pride never did take her anywhere. Sad, really. ",
            );
            if (s.masterlove >= 1) {
              text('Look what I got after screwing you? My pussy is a powerful tool. Haha! Cheers to that.');
            }
            text('  ');
          }
          text(' ');
          if (t.ran9 === 2) {
            html(
              "Ow. Okay. Let me think. Yeah, I got something. I might’ve mentioned this earlier but it's such a good story. <br>" +
                '<br>' +
                " A couple of years ago, Aimee brought in a young man she'd found out in the gutter further up north, around Stokke Hills plaza. He was so thin, wrecked by doing The D and probably a thousand other drugs on top of that. It was something strange about his tarnished clothes but I didn’t think much about it at first. <br>" +
                '<br>' +
                ' This guy eventually woke up, had a few withdrawal fits down in our basement, screaming his lungs out and all that. But we took care of him. After a week or two he began walking around upstairs, helping us with renovation work by his own initiative. Yeah, it was about the same time we moved in and started working on the store. … Anyway, Abel, as he called himself, he was really… wholesome, a great guy, very nice, polite, and good-looking. He fit in like a family member. <br>' +
                '<br>' +
                ' A couple of weeks passed and he got better and better. Then one late afternoon, three armored carriages stopped right outside our store. They stepped inside, almost a dozen men, dressed in black with the crest of House Bellemme, and hailed the young man, who stood up, looking both surprised and disappointed.  <br>' +
                '<br>' +
                " They discussed and argued, our guest and the captain who led the troop, and it turns out we've been caring for one of the sons of Count Bellemme, an em-kid who went missing about a month ago. The captain gave us one thousand dollars before forcing Abel into one of the carriages and we had to swear to keep silent or els… Fuck… Now I'm telling you. Damn. <br>" +
                '<br>' +
                ' Anyway, the kid eventually disappeared again, from what we heard, this time up north towards New Eden. I guess he was restless, never fitting in as the potential heir to one of the most powerful castles in Ikaanos.  ',
            );
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          if (t.ran9 === 1) {
            html(
              "Hmm… Worst thing I know? That'd be Aimee. Haha. No, I'm only kidding. She's alright, most of the time. Although she was number one on that list a few years ago. <br>" +
                '<br>' +
                ' On a more serious note. … The answer would be… Teenage boys that think they\'re something. I hate them. So cocky, walking around with this "I rule the world vibe". Yeah. Learn how to shower and shave that ugly three-day moustache you\'re completely unaware of.  ',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Aimee! No question about it. Haha. But number two on that list… Hmm… I dislike dogs. I'm a cat person. Especially wrool cats. They all like me for some reason. I dunno why. ",
            );
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.sadist <= 29) {
            text(
              " Hmm… What interests me? That's an easy question. Adventures! I absolutely love going to far-away places and, ehm… tasting new stuff. I would be a really trust-worthy companion in any expedition. On this continent and beyond. ",
            );
          } else {
            text(' Hmm… Interests… Definitely sex. I just love getting rammed by you, ');
            show(s.callname, '$callname');
            text('. Haha, sorry, maybe not the right topic for this nice occasion. But you asked! ');
          }
          text(' ');
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 18) {
        text('     ');
        if (t.ran3 === 1) {
          html(
            " Anecdote is like a thing that happen to you? A remember-thing? Okay. I know one. Maybe you've heard it before. <br>" +
              '<br>' +
              ' My old home, the Pasadena tribe, have a lot of strange stories and legends. We came from the stars many generations ago, aboard The Vessel',
          );
          if (t.aca >= 50) {
            text(", which I know now, when I'm educated, was a colony ship from Earth");
          }
          html(
            ', that landed in the Three river valley. "The ones from Pasadena", that is us, settled in a remote gorge that was well hidden from others. We survived through the Nettle wars and The Great Lizard that ravaged The Three Valleys during my grandfather\'s days. That is also where I was born. <br>' +
              '<br>' +
              '  Anyway, one of our many legends speaks of "The Carriers". No one alive today has seen them but there are writings and stories from the wise men of our tribe whose parents told <em>' +
              'them</em> about it.  <br><br>' +
              ' The Carriers were great, flying vessels, made from an iridescent metal, looking almost like enormous insects. They came down from beyond the great Irendorian Sea and landed in a wide-stretched hollow in the ground, from where they took precious metals and stones.  <br>' +
              '<br>' +
              ' They arrived once every year, the stories say, just after the monsoon, until one day when the hollow was suddenly filled with burning stone and fiery water. Somehow the hollow threw up its rage and the carriers never returned, fearing that the molten stone would destroy them.  <br>' +
              '<br> That is one of our many legends, Tuwa. I can tell you more another day.    ',
          );
        }
        text('   ');
        if (t.ran3 === 2) {
          html(
            ' Hmm… Tricky question. I dislike the city in many ways. It is also very fascinating. Like a dangerous waterfall. <br>' +
              '<br> An oathbreaker is what I hate the most, though. ',
          );
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' My interests? Staying alive! (laughter) And also shooting the bow, taking baths and ');
          if (t.willpower <= 0 || t.likesadist >= 60) {
            text('serving you, my lord.');
          } else {
            text('watching the skies.');
          }
          text(' ');
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 20) {
        text('     ');
        if (t.ran3 === 1) {
          text(" Oh. Okay. Let's see if I can entertain you, Mr. ");
          show(s.pcLastName, '$pcLastName');
          html(
            ' (smile).  <br><br>' +
              " What do you know about the Beryll apes? I've dealt with quite a few of them in my lifetime. They're really intriguing with their own language and everything. <br>" +
              '<br>' +
              ' They even wear clothes and different tools and special weaponry based on their ranking within the group. I know some the Pre-Severance scientists wrote a lot about these creatures but much of it was lost during The Dark Ages, when the beryllians also withdrew deeper into the jungles when they saw the chaos that erupted between humans.  <br>' +
              '<br>' +
              " Some tribes use iron weaponry, swords, daggers and spears to protect themselves but I've also seen their leaders, the great white apes, carry firearms. It is also these leaders I've interacted with the most. The beryllians are great tradesmen and they know what humans want – shiny stuff, precious metals and herbs. They get tools, weapons and textiles in return. <br>" +
              '<br>' +
              " Anyway, what I was about to say, regarding that anecdote, is this one time when I was invited to their home. I don't know why the great white wanted me to sit down inside his hut at first but the entire experience was out of this world. Interacting with this ape was like interacting with a human that spoke another language. The ape's, sorry, the beryllian's, eyes were intelligent, filled with emotions and expressions that hinted about an advanced communication ability that equaled us humans.      <br>" +
              '<br>' +
              ' After going through a ritual of foodstuffs, merchandise and laughter, yes, beryllians can laugh, the rumors are true, I understood that he really wanted to bargain about me becoming his mate. I declined by using expressions of refusal, and the beryllian politely accepted my wish in this matter. I left the village with gemstones worth over $5,000.  ',
          );
        }
        text('   ');
        if (t.ran3 === 2) {
          text(
            " Other than personal grudges against people? I hate monks. Yeah. Their devotion is too much. I've had nightmares about them. Why devote and waste your life to a religion like that? When there's so much to explore in the outside world? ",
          );
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          if (t.willpower >= 10) {
            text("Haha, what a strange question. Interests? Like I'm a 10-year-old girl? Okay…");
          } else {
            text('Hmm… Interests. Alright, Master.');
          }
          html(
            '<br><br>' +
              " I've always liked fishing. And going out by boat. I love travelling Red River. I feel free in a way I've never felt before. The opposite of some deranged monk sitting inside a monastery.  ",
          );
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 21) {
        text('     ');
        if (t.ran3 === 1) {
          text(' Oh. Hmm. You are? ');
          if (t.masterlove <= 59) {
            text('(fake smile)');
          }
          html(
            ' Alright, Sir. Let me think of something. <br><br>' +
              " Did you know that I've met, in person, an individual who was born on Earth? Godfrey Blackford, my father, was an esteemed accountant and a well-known figure that eclipses my own humble accomplishments on this moss-covered rock we call our home. So he rubbed a few elbows if you know what I mean. <br>" +
              '<br>' +
              " I was around 17 or 18 when my father took me up to The Mastersphere for the very first time, to introduce me to some of his clients. One of these clients was Lucas Adlerberg, the second oldest man who've ever lived on Raana. I believe Mr. Adlerberg was 180 or something when I first saw him and he even talked about memories from his old home, Vetlanda, which he left when he was a young boy. Mr. Adlerberg died a few years after that but he left an impression on me that still lingers today. ",
          );
          if (s.action6 === true) {
            html('<br><br>Now, time for more wine!');
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(
            " Ehm. Well, I hate most forest-themed objects – insects, lizards, mosquitoes. I can enjoy a good hunt, especially in the open areas around Imogen's Barrow, but I'd skip trips west of Darkmere if there's not a pressing matter in that direction.  ",
          );
        }
        text('     ');
        if (t.ran3 === 3) {
          text(
            " Oh, ehm, I… I appreciate a good book, a stuffed pipe and a well-aged whiskey. Life can't get much better than that.  ",
          );
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 24) {
        text('     ');
        if (t.ran3 === 1) {
          html(
            " (Speaking with food in his mouth) Oh, Sir. I dunno if anything's I can say would interest a peer-son of your status.  <br>" +
              '<br>' +
              ' I can tell you this one time when my village got attacked by a crazy danger horse. Guess them scientists say it’s a lizard, and it sure has the teeth of one, but it looks a lot like a giant horse. <br>' +
              '<br>' +
              " Anyway, this thing here, this jungle creature came storming right into our gates and crashed through it like it was made of grass. This is a 3,500-pound beast we're talkin' about, coming at us at 40 miles per hour. Yepp. Like a frakking battering ram. <br>" +
              '<br>' +
              " It killed old Cole, bashed through Johansen's tavern, ripped a hole in my barn and rampaged about for at least 30 minutes before we could take the bastard down. We sold it's hide and teeth for 25 rabbits to a cultist leader so it was enough to repair everything, make Mrs. Cole live a comfortable live as a widow and buy us all a great feast to celebrate the occasion. The Moons must've watched over us because nobody else got killed except old Cole, and he had the moon mark all over his back, tellin' that his days were counted. ",
          );
        }
        text('   ');
        if (t.ran3 === 2) {
          text(" Hehe, what a strange question, Mist'r. Well, I guess ");
          if (t.aca <= 49) {
            text(
              'bookish people. Their eyes are glowing with unholy things. Best not to know too much about this world.',
            );
          } else {
            text('anyone who wants to hurt my family. Nothing much else that scares me.');
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(
            " (Speaks with mouth full of food) Hmm… Sir? Why you wanna know that? My interest is gettin' food and gold for my family. I got a lot of kids to look after. They're my life. I don’t do much for myself. ",
          );
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 26) {
        text('     ');
        if (t.ran3 === 1) {
          html(
            " Hmm. Oh, I got one. I dunno if I've told you this, or if Joe has mentioned it but it's about him. <br>" +
              '<br>' +
              ' This must\'ve been in the mid-eighties when Joseph was still living in this house of yours. He invited me to a "session", as he called it. Oh, and that new girl had just arrived, ',
          );
          if (s.npc.av14.girlname !== undefined) {
            show(s.npc.av14.girlname, '$npc.av14.girlname');
          } else {
            text("can't remember her name");
          }
          html(
            ". She was all dressed up like some gatekeeper to a deranged feast, welcoming everyone with a bowl stuffed with mushrooms and these strange softish crystals that I've never seen before. <br>" +
              '<br>' +
              "  It was a small gathering, maybe half a dozen or so, and I'm not a man who says no to enter an altered consciousness if you know what I mean, especially not if it's free. So, I dived right in. There was this shaman there too, who would lead the session, an old cultist, with the eye painted on his forehead.  <br>" +
              '<br>' +
              " Anyway, I ingested the mushrooms and smeared the crystals over my arms and throat, following the shaman's instructions. And boy, what happened after that. … Shit. It was intense. After 20 minutes or so, I was lying on the floor, part-awake, part in another dimension. There I saw… strange buildings and these impossible geometric constructions that were almost alive, like portals to other places. There were all sorts of creatures there too, prodding me, looking down on me as if I was lying on a table. <br>" +
              '<br>' +
              " I was pulled out pretty quickly. I had taken denaar just a few hours before, which must've numbed the experience. Hey, don’t judge me! It was a difficult month. <br>" +
              '<br>' +
              " The others, however. They were one hundred percent gone. Their bodies were still on the floor but their minds must've traveled over to this other dimension. When your brother finally returned, an hour or so after the session started, I swear… It was something strange in his eyes. They were glowing. A faint glow of one of the colors I saw over there, on the other side. <br>" +
              '<br> This was right before he started talking all that nonsense. That lead to his disappearance.   ',
          );
        }
        text('   ');
        if (t.ran3 === 2) {
          text(
            ' Worst thing I know? Men who treat women badly. Girls are to be respected. Unless they deserve to be disrespected or have been paid to allow disrespect.  ',
          );
        }
        text('     ');
        if (t.ran3 === 3) {
          text(
            " (Laughter) What is this? A job interview? You know my interests. Women, booze, friendship, gold and women. That's all that matters. I got a few good years left in my life and I intend to digest, penetrate and savor each part of that list. ",
          );
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 29) {
        text('     ');
        if (t.ran3 === 1) {
          text(" Oh, you are? Well, I'll try not to disappoint you, ");
          if (s.masterage <= 36) {
            text('young man');
          } else {
            text('brother');
          }
          html(
            '. But I got a few stories to tell. <br><br>' +
              " Oh, this is a good one. Especially if you're the academic type, hehe. A long time ago, when I was in my 30s, I travelled with one of the Angor caravans. House Angor doesn’t exist anymore but they did longer trade routes than any other house, sometimes bein' away for three months. They trade with beryllians mostly, but also the Kaztakian people, if you've heard about them. <br>" +
              '<br>' +
              " They live about a month's trek north of New Eden. You have to go over the Calador pass and through the dense marches of Ragmere before entering their territory, and then it's another weeks travel up to their town. And it's quite the town, I tell ya. They are supposedly tribalists who moved right after the second wavers came to Raana and formed his huge kingdom up north. <br>" +
              '<br>' +
              ' They don’t tell you much about them in schools because no scientists venture that far up north. There hasn’t been a caravan to the Kaztakians for over 30 years. At least. <br>' +
              '<br>' +
              ' But what a place. They have a huge wooden wall, maybe 300 or 400 houses inside, and the strangest art. They\'re also expert carpenters and weavers. A lot of those expensive "tribal artsy" stuff people buy at auctions or in shops are actually kaztakian, even if they\'re called "Edenic crafts" – from the Kingdom of David. I tell you, walking into the Kaztakian capital is like landing on a different planet. ',
          );
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' Nothing. Fear and loathing are the worst enemies a man can have. ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' A good laugh. If you live as long as ');
          if (s.masterage >= 60) {
            text('we have, brother');
          } else {
            text('I have, my friend');
          }
          text(
            ", you know that keeping things too serious will only pull you down. Have fun. Talk. Be social. That's my biggest and only real interest. ",
          );
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 30) {
        text('     ');
        if (t.ran3 === 1) {
          text(
            " Oh, you are? Me too bro! I'm so fucking excited. We can take this ship really far together. With my expertise and your inheritance, there's no end to how much power our gang can possess. ",
          );
          if (s.quest_bud === undefined) {
            html(
              '<br><br>' +
                " Okay, so… You gotta hear this one out bro. It's REALLY power-related and it's been in my head for several weeks and… and I just can't let it go, man. I've been having some trouble with this dickass revver who lives down in south Redhaven. There's a crew there who use the place between Stokke Hills and Redhaven to burn ethanol and throw parties. <br>" +
                '<br>' +
                " Not the emkid revvers. These are real fuckasses. They're tech scavvies, who think they're really special or something. <br>" +
                '<br>' +
                " Anyway, they've been harassing me when I've came down there to visit one of my girlfriends, Foxy Stroker? You know her? Lives not far from the carpenter. She has this beautiful top floor in an old apartment building. Oh, the parties I've had there. Been emptying both my load and my wallet (laughter). Okay, so, these revver assholes tried to dick me around when I was at the local bar with Foxy and I threatened them about who I was. Tellin' them I'm a Walton and they just spit in my face saying that name means nothing down there. <br>" +
                '<br>' +
                ' So, one day, a couple of months ago, they waited for me, like a dozen of them or so. I killed about nine or ten of the guys with my bare hands but the last one did this dick move from behind so I became knocked out for… like half a second or so. Those assholes pulled off all my clothes, wrote obscene stuff with this marker pen on my back, buttcheeks and forehead and forced me to walk all the way back to the gunstore. <br>' +
                '<br>' +
                " The worst thing is that my dear uncle did nothin'. He fucking laughed, man. The Walton Empire was humiliated! And just… let it go. Weak old fuck. <br>" +
                '<br>' +
                " I could take them out myself but I'm bound to you now and I… Well, if you wanna go down there and teach those assholes a lesson, I have your wing, brother. <br>" +
                '<br><center> <strong>New POI added (South Redhaven)!<br> ("Bud\'s bullies") </strong> </center>',
            );
            s.quest_bud = 1;
          } else {
            html(
              '<br><br>' +
                " I believe you already know about the Budman's past, present and future. We're bros. There's NOTHING I wouldn’t say to you, ",
            );
            show(s.pcFirstName, '$pcFirstName');
            text('. ');
            if (s.quest_bud >= 3) {
              html(
                '<br><br>' +
                  " Thanks for watching me when I dealt with those revvies by the way. People will think twice before messin' with The Bud now. Right? (laughter) RIGHT! ",
              );
            }
            text(' ');
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(
            ' Worst thing I know? A bro who lets another bro down. Yeah. There should be a death penalty for that. ',
          );
        }
        text('     ');
        if (t.ran3 === 3) {
          text(" Interests? What, dude? You know The Budman. It's B-B-B! Babes, beer and bros!  ");
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 32) {
        text('     ');
        if (t.ran3 === 1) {
          text(' How can a simple servant as myself fascinate a man of your ');
          hovertip('A Raikan word for social Status', () => {
            html('<div class="red">hiakaru</div>');
          });
          html(
            '? <br><br> I will however try and entertain you, as the custom of my people demands. <br><br>' +
              ' Have I told you about my journey to the south? It was a long time ago, before we met, that I ventured out to the fabled village of Dikusha, rumored to still exist in the coral-jagged bays after the last fortress that guards our republic. <br>' +
              '<br>' +
              " Dikusha was an old trade outpost that our emperor's grandfather established during the dark ages, when Hakusan was a mighty kingdom, stretching its influence from the Beryll forests down to Irendoria. The village has a very sacred shrine that we raikans visit when we go out on our spiritual quests. Not all do that, of course, just the ones devoted to our Emperor or those following the law of The Red Tide.  <br>" +
              '<br>' +
              ' I found Dikusa after a nine-day walk that almost left me dead. I escaped raiders, hid from a sea-dwelling lizard and was almost washed out to sea by a fierce storm. There is not much left of the village other than piles of stone, a couple of granite statues and, of course, the sacred shrine, guarded by the ancestors of our Emperor, almost completely intact. The temple resides inside the corals, buried almost 50 feet into a large rock. <br>' +
              '<br>There, I performed my ',
          );
          hovertip(
            () => {
              html(
                '<center>Also known as <em>Giten Hansa</em>' +
                  '; a Raikan ritual that binds the practitioner to the holy Emperor of Hakusan.</center>',
              );
            },
            () => {
              html('<div class="red">Giten</div>');
            },
          );
          html(
            ', and entered spiritual adulthood. <br><br>' +
              ' The way back to Ikaanos was like flying in the winds, lifted by the ghosts of our imperial family. ',
          );
        }
        text('   ');
        if (t.ran3 === 2) {
          text(
            ' Hmm… Tough question, Sensei. I believe I dislike desecrators the most. Those who destroy the sacred world of others. There is no other punishment than death for those who desecrate. ',
          );
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' Oh. Easy question. I like to study the annals of ');
          hovertip(
            () => {
              html('<center>A holy Hakusan scripture.</center>');
            },
            () => {
              html('<div class="red">Gabasho</div>');
            },
          );
          text(', meditate and write poems. Those are my interests.  ');
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 42) {
        text('     ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.ran9 === 1) {
            html(
              " Anecdote. Okay… This one's about Mr. Robert. Lovisa doesn't know about it because she wasn't the curious type when she was younger. <br>" +
                '<br>' +
                ' Anyway, Mr. Robert had this sick interest in Beryll Monkeys. Those large ape-like creatures that live past the great mountains. He was absolutely obsessed and had like… twenty books about them or something. <br>' +
                '<br>' +
                ' One day, he managed to capture two of those creatures and put them in an old bunker-shrine-something building in a secluded part of his estates. Probably for his studies and experiments.  <br>' +
                '<br>' +
                ' Since I worked as a greenskeeper, I knew every rock in those woods and actually went there a couple of times and tried to communicate with them. It was absolutely magical. They looked so sad… so intelligent. I slowly developed a bond with those creatures, by singing songs and giving them food. <br>' +
                '<br>' +
                " One day I finally decided to release them. This was just a month or so after Mr. Robert had cut down the groves that I saw as my spiritual sanctuary so not only did I feel sad for the apes, I was also terribly angry at my house lord. That bastard... Anyway, one of the creatures gave me a token of his appreciation – a wristband in the typical Beryll art style, with a unique gemstone wrapped by fennir twines. It's one of my most precious things today. ",
            );
            s.pic = 120;
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            html(
              ' Okay.. Hmm… Oh, this one is rather special. <br><br>' +
                ' I\'ve never had a real "boyfriend" – a real man. ',
            );
            if (s.npc.av42.masterlove >= 75) {
              html("You're actually my first <strong>man</strong> that I've ever been with.");
            }
            html(
              '<br><br>' +
                ' But I did hook up with this boy over at Mr. Roberts. We did the usual stuff that kids in their early-to-mid teens do, if you know what I mean. Smoked cigarillos, drank ale that we stole from the basement and… tried some stuff ',
            );
            if (s.npc.av42.likesadist <= 39) {
              text('(long silence)');
            } else {
              text('(wink). Nothing advanced, of course. You are a completely different dimension compared to him.');
            }
            html(
              '. He was really immature so it never developed into anything serious. <br><br>' +
                ' Anyway, the boy I hang out with was no other than Mr. Roberts half-son, Theodor. He was the "product" of Mr. Robert and an uncannily young maid who was sold off to another slavemaster long before we ended up at the Robárt Mansion. The boy stayed, though. Maybe Mr. Robert saw something in him, I dunno. <br>' +
                '<br> But Theodor had some strange stories to tell about his so-called dad. <br><br>' +
                ' Not only was the boy shunned by his father, living in a sod house about half-a-mile from the main household, he also told me how his mother was tattooed with odd symbols and how she was forced to drink vials containing strange-colored liquids. Something very, very strange was going on there. ',
            );
          }
          text(' ');
          if (t.ran9 >= 99) {
            html(
              " Anecdote. Hmm… Alright. This one's about Lovisa. And Mr. Robert. And me! You REALLY gotta promise you'll not tell Lovisa I told you this, okay? She thinks it's rather awkward. <br>" +
                '<br>' +
                ' Anyway, Mr. Robert used to be an avid roleplayer – not the kinky stuff, at least not with me, (laughter) and he had a lot of old RPG-books in his library. <br>' +
                '<br>',
            );
            s.pic = 121;
          }
          text('   ');
        }
        text('   ');
        if (t.ran3 === 2) {
          html(
            " Hmm… Worst things I know… I really dislike what we're doing to Raana. It's like Earth all over again. Mowing down trees, polluting the water, destroying everything that's beautiful. <br>" +
              '<br>' +
              " I especially hate how certain big-time corporations are harvesting every haal tree they can get their hands on. Those take centuries to grow and mature. The only reason we still have a haal forest close outside Ikaanos is because it's protected by The Brotherhood of Ryzaan. Otherwise, haal trees would be as exotic as a New Eden belly-dancer.  ",
          );
        }
        text('     ');
        if (t.ran3 === 3) {
          html(
            " (Laughter) Interests? This feels like an interview. Okay, I love the woods but everyone probably does that so… I like to make art – paintings, jewelry. Nothing advanced, I'm far from talented.  <br>" +
              '<br>',
          );
          if (t.likesadist >= 60 && t.masterlove >= 40) {
            text("I'm also VERY interested in… sex. The venues of depravity you've shown me. I absolutely love it.");
          } else {
            text("I'm also a social person so… hanging out with other people is fun. Playing games, doing stuff.");
          }
          text('  ');
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 99) {
        text('     ');
        if (t.ran3 === 1) {
          text(' XX ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' XXX ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' XX ');
        }
        text('   ');
      }
      text(' ');
      if (t.girlids === 45) {
        text('     ');
        if (t.ran3 === 1) {
          html(
            ' An anecdote? I like anecdotes. My entire life is an anecdote (laughter). <br><br>' +
              " I have some interesting things I can tell you about my mother. It's not related to me personally but the things she told me has shaped who I am today, in a sense. <br>" +
              '<br>' +
              " As you might already know, my mom belonged to the Zever Tribe residing in New Klamath. It's a forested area made up mostly of ancient Haal trees and streaks of dense conifer flora. I've never been there myself but I've seen pictures and heard stories. It's a beautiful place mostly untouched by the invasive plants from Earth. It's alien but also eerily familiar. It feels like… home, in a way. <br>" +
              '<br>' +
              ' One thing my mother often talked about was the Rukkan Boat Traders, a group of hardened sea-dwelling farers who\'d made an allegiance with the Zever Tribe, dating back before The Severance. According to my mother, they still had contact with the "people from the sea" when she was a girl and she recalled how they traveled the rivers with giant boats driven by unknown forces.  <br>' +
              '<br>' +
              " The thing is, there are no mentions of these travelers in Ikaanos. I've searched many libraries but couldn't find anything about them. I have a theory they might be reclusive cultists living further up north, along coasts that <em>" +
              "shouldn't</em>" +
              ' have any known human civilization, especially not with fusion-powered vessels. Another wild theory is that these travelers might come from another continent. Maybe they are remnants of the Gandarian civilization that fled to Ikaanos after The Severance? Maybe hubs of advanced comminutes still exist outside the sphere of The Republic? <br>' +
              "<br> It's an interesting thought. Do they <strong>still</strong>" +
              " exist today? And if so, why don’t they want to make contact with the lovely people of Ikaanos? (Chuckle) Or maybe we're actually the reason for their unwillingness to make themselves known. ",
          );
          if (s.staceyane === undefined) {
            html('<br><br> Your <strong>Academic skill (+1)</strong> has increased! ');
            s.aca += 1;
            text(' ');
            s.staceyane = true;
            text(' ');
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          html(
            " Hmm. Tough question. I've encountered all sorts of monsters and alien creatures on my travels. I've always had a healthy relationship to the unknown – call it a modest curiosity. <br>" +
              '<br>' +
              " I'm definitely more suspicious toward the things we create and use here in Ikaanos. Why do we dabble in unreliable technology that was once used by an enlightened civilization that we definitely shouldn't compare ourselves to after centuries of cultural and technological degradation. <br>" +
              '<br>' +
              ' I\'ve seen so much destruction in the wake of… call it…  "a chaotic use" of unstable powers. Not only exploding fusion cores and ancient machinery that breaks down and kills their handlers. We\'ve both witnessed the destruction a plasma rifle can cause in the hands of raiders – it\'s almost killing our civilization and there seems to be no end to the chaos even if we have periods of stability. No… The technology that was once used to control this planet will destroy us long before the so called "dangerous mega fauna" of Raana does.    ',
          );
        }
        text('     ');
        if (t.ran3 === 3) {
          html(
            ' Interests? Oh, I guess you already know that. But apart from history and culture, and the remnants of lost civilizations, I do have an almost unhealthy obsession for drawing. Especially nature scenes and doing portraits of people with unique physical characteristics. <br>' +
              '<br>' +
              " I also like acrobatics. (laughter) An almost inevitable interest, since I grew up next to The Gymnasium in Crow's End. I had a clear view from my room down to the backside of that building, so I guess I was inspired from watching all those chiseled bodies doing their training.  ",
          );
        }
        text('   ');
      }
      text('  ');
      if (t.girlids === 51) {
        text('     ');
        if (t.ran3 === 1) {
          html(
            ' Well, I enjoy opening books – both real ones and the tales you carry inside your head. <br><br>' +
              " You asked about something before, how life was 'back on Earth'. I think this is a great opportunity to elaborate that question. I remember you asked if it was the Paradise everyone talked about. I can tell you it wasn't; living on Earth came with many sacrifices and it took its toll on those who wanted to be part of the \"big game\". <br>" +
              '<br>' +
              " The United Earth Government was not a grand senate of state leaders who could sway their cause and get things approved that would benefit mankind and the fragile ecosystem of Earth. The planet was in fact ruled by powerful Mega corporations who worked behind the scenes – money has always meant power, that never changed. It all escalated when humans discovered they weren't alone. The search for alien technology and the race to harness it could be compared to how colonists ravaged and raped the lands of The New World back in the 1700s.  <br>" +
              '<br>' +
              ' While this was before my time, the discovery of cold fusion and nanites in the late 21st century was a stroke of luck. It saved us from an environmental disaster. But it also spurred a confidence that saw the reimplementation of many bad habits from our past. With the help of nanites, basically all diseases and injuries could be cured – cancer, viral infections… arms ripped off in an accident were easily rebuilt in a nanite HRG vat… (takes a sip of wine) <br>' +
              '<br>' +
              " That confidence and pride, a feeling that human tech could fix anything, made us corrupted, thoughtless and cruel. If you'd suffered trauma, from say abuse or torture, a quick injection was all it took to align your serotonin and dopamine levels. Sounds wonderful, right? Well, all that tech didn't take the soul into consideration. It didn't factor in the 'human' part of humanity. Everything escalated FURTHER when the alien elements that enabled Revital was discovered, just a decade before The Severance.    <br>" +
              '<br>' +
              ' And despite all the discoveries, there were many poor people living on Earth, under the yoke of the Mega Corps. We had roughly 20 billion mouths to feed before The Severance, and another 500 million spread across different star systems and bases on Mars, The Moon, Titan and Enceladus. ',
          );
        }
        text('   ');
        if (t.ran3 === 2) {
          html(
            ' (Laughs) The Church of The Two Moons? <br><br>' +
              " Alright, I know, such a bold statement requires an elaboration. … CTM runs much deeper than what one might think. We can both agree on that it's nothing but a glorified cult. I saw it emerge with my own eyes, and how it pushed the relatively strong Catholic community out of Emerald City, even taking over the grand cathedral of Crystal Heights. <br>" +
              '<br>' +
              ' CTM came just in the right moment. It had a devout group of preachers and its acceptance of slavery, compared to The Catholic faith, was just what the emerging warlords and Spheremasters wanted to curb the Ikaanian population during The Dark Ages. <br>' +
              '<br>' +
              ' But there\'s something else. I\'ve heard rumors and made observations that suggest CTM is hiding something very profound in the catacombs underneath their grand cathedral. A technological device that enables them to communicate with their "Moons". I know that the pre-Severance forefathers of The Moon Church, back when they were just an obscure cult, travelled to the large moon of Govinda and brought something back. I don’t know what but my sources are very trustworthy. <br>' +
              '<br>',
          );
          if (s.mcrel.faith === 2 || s.mcrel.faith === 3) {
            text(
              "I hope I'm not overstepping myself. I know you're a CTM believer. I didn't mean to thrash your belief in any way, just the organization behind it. I should know – being a Catholic myself. We also have a pretty dark past.",
            );
          } else {
            text('Anyway, how are things with you?');
          }
          text('  ');
        }
        text('     ');
        if (t.ran3 === 3) {
          html(
            " Oh. Interests? That's an easy answer. I love religion, especially the cults and beliefs you can find here on Raana. They truly fascinate me, one of the few things that still does. <br>" +
              '<br>' +
              " The most interesting thing is that the Raanic cults all seem to have the same origin, a deity of sorts that's part of the planet's eco-system. The most powerful cults are The Red Tide, The Yellow Queen and the Adem worshippers, who consist of several smaller cults such as The Golden Dawn, The Disciples of Adem and The Dagosa Cult.   <br>" +
              '<br>' +
              ' My most extensive research revolves around The Red Tide; you know, the militaristic Hakusani group lead by The Oracle in New Tokyo? While their belief is mostly inspired by Japanese Shintoism, The Oracle is in direct contact with a being, or a "voice" that has a spiritual structure that is strikingly similar to The Adem worshippers and The Yellow Queen. <br>' +
              '<br>' +
              ' Both The Yellow Queen and The Red Tide have old traditions that involve "potions" to enhance themselves physically, mentally and spiritually. I\'ve studies those potions, even if I\'ve never had the chance to analyze them in a real laboratory. My husband used to call my research "foolish child play", never taking me seriously.  <br>' +
              '<br>' +
              " (Laughs) And The Yellow Queen also sees virginity as a gateway to utilize those powers – something that my colleagues at Hunt Research have recently studied. All in all, it's a very interesting subject, cults and their attempts to harness the powers of Raana, a cause of many sleepless nights.  <br>" +
              "<br> God. I could go on and on about this. I'll bore you to death, ",
          );
          show(s.pcFirstName, '$pcFirstName');
          text('.  ');
        }
        text('   ');
      }
      text('   ');
      if (t.girlids === 52) {
        text('    ');
        if (t.ran3 === 1) {
          html(
            ' Hmm… Anecdote? Well, I dunno about that but I do have something I think we need to discuss. You know why The Yellow Queen helped us pinpointing Ohio as the coup leader? I\'ve been given it some thought myself and "reached out" to the few people I know have contact with the ruling body of that cult. <br>' +
              '<br>' +
              " (Long pause) I believe they have plans for us, especially you, for some reason. But we must threat carefully, as they'll most likely try to manipulate us. They are a very, very dangerous sect, whose members don't fear death. I'll continue doing some investigations but I don't think they are going to make a move until we have more power. So, it's something for later… ",
          );
        }
        text('   ');
        if (t.ran3 === 2) {
          text(
            " Ehm. Weakness and incompetence. The two things that've kept Ikaanos from growing for the past two centuries. Today's society is solely based on hereditary aristocracy and not meritocracy. I know, that seems contradictory to my core beliefs but a ruling family has to educate its offspring if that offspring is supposed to have the RIGHT to inherit and continue the traditions of its ancestors. If our offspring turns out to be incompetent, I hope, for the sake of Ikaanos, that he or she is dethroned by someone who's more suited for the task of ruling humanity. (Smiles) Of course, we will make sure that never happens.   ",
          );
        }
        text('     ');
        if (t.ran3 === 3) {
          html(
            " I absolutely love history. I've studied works about great historical leaders such as Alexander The Great, Julius Ceasar, Daniel Esterhasy and Cole Brenner, the last US president before NUSA was formed. They inspire me, and I try to learn from them. <br>" +
              '<br>' +
              " (Laughs) I've now also met a Great Man on Raana, and have the honor of personally interacting with him.  ",
          );
        }
        text('   ');
      }
      text('   ');
      if (t.girlids === 54) {
        text('  ');
        if (t.ran3 === 1) {
          text(" Anecdote. I don't have many of those that you don't already know about, brother ");
          show(s.pcFirstName, '$pcFirstName');
          html(
            '. <br><br> Let me talk a little about my home.  <br><br>' +
              " Caelond may look small compared to Arvannis, but the Lord has blessed our soil in ways city folk often forget. Farming there… it's not just work. It's a rhythm you grow into, similar to prayer. Every seed we plant is a reminder that life only comes from His grace. But,since you asked, I'll try to explain it properly. <br>" +
              '<br>' +
              " You see, Caelond sits on the edge of old riverbeds. The Red River cut through the Arvannian valley several centuries ago and the earth is darker there, richer, like wet parchment. Most families keep five or six acres, one close to home for vegetables, and the rest out near the communal fields facing the Lakka Mar Forest. We rotate the soil every three years. First season is grains – millet and oats, mostly; wheat if the weather hasn't been cruel. Next year we sow legumes to bind the soil again. Then the third year we leave the earth fallow so it can breathe. <br>" +
              '<br>' +
              " Some say it's just tradition, but the priests claim our system comes from settlers who studied Earth's old farming texts before the Severance. Whatever the truth, it works. Even Arvannis, with all their fancy tools and bigger herds, still asked us for surplus grain when their yields were bad. One could say, and this is the funny thing about this little anecdote, Caelond was actually the breadbasket of Arvannis. Everyone depended on the hard-working peasants of Caelond. I am proud to have been part of that community. ",
          );
        }
        text('   ');
        if (t.ran3 === 2) {
          html(
            ' Hmm… (Long pause) You know, I never liked going to the village dances in Arvannis. Everyone assumed I did, because all girls my age went there, but… I hated it. Truly. The agony, the dressing-up, the charades you had to play – false smiles, the chattering and not looking awkward. I failed miserably in all three subjects. <br>' +
              '<br>' +
              " Of course, there are things I dislike more; hate, violence, the enemies of the Church, but if we are to keep this conversation at a personal level, I'd say dancing takes the price.  ",
          );
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' My interests? ');
          if (t.traitrel === 5) {
            text('Apart from God and studying his words?');
          }
          html(
            ' Well, that has to be… books. When I was young, I read as much as I could… but we never had many books in Caelond. Just a small shelf in the chapel and a few old story collections my parents kept. Some torn volumes were from the pre-Severance era. I must have read them a hundred times over. I knew every page, every frayed corner and every verse of them. <br>' +
              '<br>' +
              " I like the stories of old; I like the simple world they whispered about, unbound by technology and things we humans aren't meant for. My heart lies especially in the 18th century – the society we had then was perfect. ",
          );
        }
        text('   ');
      }
      text('   ');
      if (t.girlids === 56) {
        text('  ');
        if (t.ran3 === 1) {
          text(' ');
          s.pic = 122;
          html(
            " Oh. I have a good one. I don’t think I've told you this before. <br><br>" +
              ' Anyway, when I was twelve, perhaps thirteen, Iryna gave me a book about the SWG, its companies, research divisions and the old facilities they had left scattered across Ikaanos, and I became completely obsessed with it. It was a "wow" revelation. For weeks I studied maps and old records until I convinced myself I was going to become some grand explorer. <br>' +
              '<br>' +
              " So one morning I left our house, tricked myself through the gates of the palace, and followed one of those maps to an abandoned SWG facility somewhere in the woodlands past South Redhaven. I wasn't running away, mind you; I fully intended to be home before anyone noticed. And I didn’t come unprepared. I equipped myself with two trustworthy blades from the armory and brought two tendstims, should anything serious happen. <br>" +
              '<br>' +
              ' I reached the place, eventually, and it was mostly ruined, but I thought it was magnificent. While I was exploring, I found two girls about my age living nearby, both terribly thin, so I tried to give them some of the food I had brought with me. Obviously urchins. <br>' +
              '<br> That was when Yuriy appeared. <br><br>' +
              " I hadn't realized he'd been following me the entire time. The girls ran the moment they saw him, and Yuriy immediately began scolding me, saying I had no idea what kind of danger I had put myself in and that Iryna would be furious. <br>" +
              '<br>' +
              ' By the time we returned, I was crying. Iryna asked why I had disobeyed her, and I told her, "I only wanted to see our legacy, Grandmother. The things you always talk about." <br>' +
              '<br> When she realized I had gone looking for old SWG ruins, she just... smirked. <br><br>' +
              ' I expected punishment but instead, the next day, she took me to see another site herself, one with intact consoles, sealed rooms and things I had only ever read about. After that, she occasionally ordered Yuriy to take me to old SWG facilities or other preserved ruins so I could learn to recognize pre-Severance technology and understand the history of our House firsthand. <br>' +
              '<br>' +
              ' She gave him one very clear instruction, though; my safety came before everything else. If he sensed danger, he was to drag me home whether I liked it or not. <br>' +
              '<br>' +
              ' And Yuriy has always been very good at following orders. Or… was… I say that despite what happened in Celior. Oh, Yuriy… I miss him. ',
          );
        }
        text('   ');
        if (t.ran3 === 2) {
          html(
            ' Hmm, worst things I know? That would have to be bullies. People who prey on the weak. Let me explain why. <br>' +
              '<br>' +
              ' I was a very small child growing up. Delicate. Fragile. Thin enough that Iryna used to complain a strong breeze might carry me away. When I was 10, I weighed maybe 45 pounds. <br>' +
              '<br>' +
              ' And then there was this boy from a neighboring Palace household. Fourteen, perhaps. Fat, loud, spoiled... an absolute menace. Julius Kessarin. <br>' +
              '<br> He used to call me "Match." Because I was thin and had red hair. Matchstick, you see. <br><br>' +
              ' "Careful, Match, don\'t catch fire." <br><br>' +
              ' He thought it was terribly clever. That kid used to pull my hair, steal my books, blocked my way outside when I was allowed out. Once he pushed me into a hedge and left me there crying. <br>' +
              '<br>' +
              ' Eventually Iryna noticed. She asked why my dress was torn. I lied and said I had fallen. She just looked at me and said, "Kateryna, if you intend to lie to me, at least make it convincing." <br>' +
              '<br> So, I told her the truth. <br><br>' +
              ' Three days later, the boy was gone. His family left not long after. I asked Iryna what happened, and she only said, "That child will not trouble you again." <br>' +
              '<br>' +
              ' As a ten-year-old, I thought that was wonderful and I was so proud of my grandmother who "fixed things". <br>' +
              '<br>' +
              ' Now...? Well, now I know Iryna somewhat better, and I think there are some childhood mysteries I would rather leave unsolved. <br>' +
              '<br>' +
              ' Oh, sorry, I changed the subject completely here. To answer your question, again, people who exploit the weak for their own gain or amusement. Although I feel sorry for the boy. What really happened to him? ',
          );
          if (s.katsay2 === 1) {
            text(' ');
            s.missiontake = true;
            text(' ');
            s.katsay2 = 2;
            text(' ');
          }
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          html(
            ' <strong>Kateryna:</strong> <em>' +
              "My favorite interest? That's easy. Reading fantasy and science fiction, without question, although I enjoy them for rather different reasons. <br>" +
              '<br>' +
              ' I think science fiction has the better lore. I love reading about ancient civilizations, forgotten technologies and the little details that make a world feel real. Iryna once caught me calculating the agricultural output of a fictional planet because I thought the author had made its population far too large. (Faint laugh) She called it a waste of my education, then spent twenty minutes correcting my calculations. <br>' +
              '<br>' +
              ' Fantasy, though, has the better characters and stories. And, if I should be perfectly honest, better romances. <br>' +
              '<br>' +
              ' I have always had a weakness for a strong, capable hero that wins the heart of a fair maiden through courage, wits and charm. Not that the maiden has to be entirerly helpless, though. I simply prefer romances where the characters admire one another. You know what I am talking about? <br>' +
              '<br>' +
              ' Science fiction can be rather disappointing in the romance department. Characters in science fiction are so… flawed… Sometimes makes me wonder why they entered a romance in the first place. <br>' +
              '<br>' +
              ' (Laughs) This is embarrassing, and totally out of character but I once threw a book across my bedroom and out through the window because the heroine abandoned a perfectly decent man to become a starship captain, even after he offered to accompany her. <br>' +
              '<br>' +
              ' These days, I think she should have married him and taken the starship. Surely a woman can have both, right?. </em>' +
              ' ',
          );
        }
        text('   ');
      }
      text('  ');
    });
    text('  ');
    if (
      t.girlid !== 42 &&
      t.girlid !== 45 &&
      t.girlid !== 51 &&
      t.girlid !== 52 &&
      t.girlid !== 54 &&
      t.girlids !== 56
    ) {
      text(' ');
      if (
        t.girlids >= 33 ||
        t.girlids === 17 ||
        t.girlids === 18 ||
        t.girlids === 22 ||
        t.girlids === 23 ||
        t.girlids === 25 ||
        t.girlids === 27 ||
        t.girlids === 28 ||
        t.girlids === 19 ||
        t.girlids === 29
      ) {
        text('  ');
        t.ran2b = t.back3;
        text(' ');
        t.ran1b = t.back1;
        text('   ');
        if (t.back3 === undefined || t.back3 === 0) {
          t.ran2b = random(2, 15);
        }
        text('  ');
        if (t.back1 === undefined || t.back1 === 0) {
          t.ran1b = random(2, 15);
        }
        text(' ');
        if (t.age <= 17) {
          t.ran1b = random(7, 15);
        }
        text('  ');
        if (t.ran3 === 1) {
          text(' For the next 20 minutes, your companion tells you a rather interesting story from ');
          if (t.sex === 0) {
            text('her');
          } else {
            text('his');
          }
          text(' life ');
          if (t.mychild === true) {
            text('while growing up at your household');
          } else {
            text('before ending up at your household');
          }
          text('. ');
          if (t.ran1b <= 6) {
            text("It's certainly an adult-only anecdote, involving");
          } else {
            text("It's a rather odd anecdote, involving");
          }
          text(' ');
          if (t.ran1b <= 1) {
            text('a set of ancient dildos');
          }
          text(' ');
          if (t.ran1b === 2) {
            text('two male servants');
          }
          text(' ');
          if (t.ran1b === 3) {
            text('an aged, horny gentleman');
          }
          text(' ');
          if (t.ran1b === 4) {
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' own brother');
          }
          text(' ');
          if (t.ran1b === 5) {
            text('a local rapist');
          }
          text(' ');
          if (t.ran1b === 6) {
            text('a female-female relationship');
          }
          text(' ');
          if (t.ran1b === 7) {
            text('an old friend');
          }
          text(' ');
          if (t.ran1b === 8) {
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' father');
          }
          text(' ');
          if (t.ran1b === 9) {
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' mother');
          }
          text(' ');
          if (t.ran1b === 10) {
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' grandmother');
          }
          text(' ');
          if (t.ran1b === 11) {
            text('a local warlord');
          }
          text(' ');
          if (t.ran1b === 12) {
            text('The Chancellor himself');
          }
          text(' ');
          if (t.ran1b === 13) {
            text('Redhaven market');
          }
          text(' ');
          if (t.ran1b === 14) {
            text('an old spaceship');
          }
          text(' ');
          if (t.ran1b === 15) {
            text('a child-nemesis');
          }
          text(' and ');
          if (t.ran2b <= 1) {
            text('a dog ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' had when ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' was very young.');
          }
          text(' ');
          if (t.ran2b === 2) {
            text('a wrool-cat ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' tended to when ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' was very young.');
          }
          text(' ');
          if (t.ran2b === 3) {
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' younger brother.');
          }
          text(' ');
          if (t.ran2b === 4) {
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' younger sister.');
          }
          text(' ');
          if (t.ran2b === 5) {
            text('a treasure ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' found when ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' was very young.');
          }
          text(' ');
          if (t.ran2b === 6) {
            text('an old bunker ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' found when ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' was ten years old.');
          }
          text(' ');
          if (t.ran2b === 7) {
            text('a renown Spheremaster.');
          }
          text(' ');
          if (t.ran2b === 8) {
            text('a well-known tavern.');
          }
          text(' ');
          if (t.ran2b === 9) {
            text('a troublesome event during ');
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' early teens.');
          }
          text(' ');
          if (t.ran2b === 10) {
            text('a treehouse that was built long ago.');
          }
          text(' ');
          if (t.ran2b === 11) {
            text('two Skyguard officers that ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' befriended a couple of years ago.');
          }
          text(' ');
          if (t.ran2b === 12) {
            text('three raiders that ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' befriended some years ago.');
          }
          text(' ');
          if (t.ran2b === 13) {
            text('an old teacher ');
            if (t.sex === 0) {
              text('she');
            } else {
              text('he');
            }
            text(' used to know.');
          }
          text(' ');
          if (t.ran2b === 14) {
            text('no other than the famous tavern keeper Mr. Furry himself.');
          }
          text(' ');
          if (t.ran2b === 15) {
            if (t.sex === 0) {
              text('her');
            } else {
              text('his');
            }
            text(' raider-rapist-uncle – the black sheep of the family.');
          }
          text(' ');
        }
        text('   ');
        if (t.ran3 === 2) {
          text(' ');
          el('em', {}, () => {
            text(' Hmm… Worst thing I know?  ');
            if (t.ran1b <= 1) {
              text(' That must be asshole pricks who likes to abuse innocent girls.');
            }
            text(' ');
            if (t.ran1b === 2) {
              text('Except my dad? Well, haha, I guess chanoga wasps. I hate them.');
            }
            text(' ');
            if (t.ran1b === 3) {
              text(
                "Hmm… Tough one. There's so much to hate. I guess chanoga wasps are a close first together with rapist assholes.",
              );
            }
            text(' ');
            if (t.ran1b === 4) {
              text('Well. I guess spiders qualify. And cheap assholes.');
            }
            text(' ');
            if (t.ran1b === 5) {
              text(
                'Tough one. I guess I\'d have to answer "fire" to that question. I know. Who isn’t afraid of fire? (laughter)',
              );
            }
            text(' ');
            if (t.ran1b === 6) {
              text(
                'Really tough one. I have quite the list! First place must be bullies, however. Worst kind of people.',
              );
            }
            text(' ');
            if (t.ran1b === 7) {
              text('Except charucks and dona vermin? I guess classic Earthian rats. Disgusting. I hate them.');
            }
            text(' ');
            if (t.ran1b === 8) {
              text("I don’t dislike anything enough to even make a list. Sorry. I can't answer that question.");
            }
            text(' ');
            if (t.ran1b === 9) {
              text('That must be confined spaces. Especially bunkers and basements. I hate that! ');
              t.bunk = true;
            }
            text(' ');
            if (t.ran1b === 10) {
              text(
                'Really tough one. I guess wrool cats qualify as one. I got bitten when I was a child. It was really bad.',
              );
            }
            text(' ');
            if (t.ran1b === 11) {
              html(
                "There's so much I find disgusting. It's a really tough question. I guess dungah moss is a top 3. <br>" +
                  "<br>I know, it's everywhere. I don’t have much luck in life (laughter).",
              );
            }
            text(' ');
            if (t.ran1b >= 12) {
              text("Oh. I have to think about that. Sorry, can't give you an answer right now.");
            }
            text(' ');
          });
          text(' ');
        }
        text('     ');
        if (t.ran3 === 3) {
          text(' ');
          el('em', {}, () => {
            text(' Interests?  ');
            if (t.ran2b === 1) {
              text('Well… Definitely drawing. Has gotten me through a lot of tough days. And nights.');
            }
            text(' ');
            if (t.ran2b === 2) {
              text(
                "Apart from running from my dad? I guess building things. Small stuff, like miniature boats and houses and stuff like this. Childish I know but it's good meditation.",
              );
            }
            text(' ');
            if (t.ran2b === 3) {
              text('Hmm… I\'d have to say meditation. That\'s my "thing" in life (smile).');
            }
            text(' ');
            if (t.ran2b === 4) {
              text("Defiently fishing. I love it. It's like meditation for me.");
            }
            text(' ');
            if (t.ran2b === 5) {
              text(
                'I\'d have to say house decoration. I love putting up paintings, buying nice carpets and moving around furniture until everything is "perfect". The satisfaction you feel… Man. It\'s something special.',
              );
            }
            text(' ');
            if (t.ran2b === 6) {
              text(
                "Hmm… That's an easy one. I love reading books. Maybe I don’t strike you as the reader type. I dunno. But it's so fascinating. How so much information can fit in a tiny book.",
              );
            }
            text(' ');
            if (t.ran2b === 7) {
              text(
                "Maybe this will come as a surprise but I love makeup, tattoos and decorating myself and others. It's so fun.",
              );
            }
            text(' ');
            if (t.ran2b === 8) {
              text('I have to say horses. I absolutely love those Earthian animals.');
            }
            text(' ');
            if (t.ran2b === 9) {
              text(
                "Hmm. I'd have to say plants and medicinal herbs. It's cool somehow. You can use the Raanic flora to modify pretty much anything in the human body.",
              );
            }
            text(' ');
            if (t.ran2b === 10) {
              text(
                "I don’t know if this will surprise you but I love fashion. Or… Clothes. Making myself and other girls look good. It's a natural thing I guess.",
              );
            }
            text(' ');
            if (t.ran2b === 11 && t.sex === 0) {
              text("Hmm… I absolutely love kids. I'd like to have my own someday. ");
              t.child = true;
            }
            text(' ');
            if (t.ran2b === 11 && t.sex === 1) {
              text("Hmm… Probably kids. I'd love to have a bunch of small ");
              show(t.girlnames, '_girlnames');
              text(' running around one day. Just need to find the perfect mother first. ');
            }
            text(' ');
            if (t.ran2b === 12) {
              text(
                "Tough one. I'd have to say… history. It's so much fun. Maybe I don’t strike you as the educated type but it's not about dates and years. I love the stories! The legends!",
              );
            }
            text(' ');
            if (t.ran2b === 13) {
              text(
                "Hmm. I'd have to say boats, fishing and water. I love going for a swim or travel across the Irendorian Sea. Maybe I was a mermaid in an earlier life!",
              );
            }
            text(' ');
            if (t.ran2b === 14) {
              text("I love taking hikes. It's so nice. Like meditation. Especially outside the city.");
            }
            text(' ');
            if (t.ran2b === 15) {
              text(
                'Yeah. I love playing games. Boardgames, digital games and cards. Anything that has the potential to declare me as a winner!',
              );
            }
            text(' ');
          });
          text(' ');
        }
        text('   ');
      }
      text(' ');
    }
    text(' ');
    if (t.bunk === true && t.sex === 0) {
      html(
        '<br><br><strong>Phobia discovered!</strong><br>' +
          ' All Bondage rolls in the Basement receive a -15 chance penalty! ',
      );
    }
    text(' ');
    if (t.child === true) {
      html(
        '<br><br><strong>Strong interest discovered!</strong><br>' +
          " This girl will receive a daily +5 Happiness bonus as long as she's with child. ",
      );
    }
    text(' ');
    if (s.aca >= 80 && t.ran55 === 1 && t.taria === true) {
      html(
        '<br><div class="tex8px"><br></div>' +
          " You spend an hour with your dinner companion, discussing various historical and academical subjects, of which you are exceptionally knowledgeable in, and succeed in raising Aria's <strong>" +
          'Academics</strong> by one point! ',
      );
      if (s.girlid === 11) {
        s.av_aca += 1;
      } else {
        s.avIn_aca += 1;
      }
      text(' ');
    }
    text(' ');
    if (t.ariaspec === true) {
      html('<br><div class="tex8px"><br></div> Aria\'s <strong>WILLPOWER (-1)</strong> has decreased! ');
      if (s.girlid === 11) {
        s.willpower -= 1;
      } else {
        s.avIn_willpower -= 1;
      }
      text(' ');
    }
    text(' ');
    if (t.aaca === true) {
      html('<br><div class="tex8px"><br></div>');
      if (t.ran55 === 1 && s.aca <= 79) {
        html(
          " Your discussion with Aria is tremendously interesting and provide you with knowledge and information you'll leave a lasting mark on your own educational level.  <br>" +
            '<div class="tex8px"><br></div> Your <strong>Academic skill (+1)</strong> has increased! ',
        );
        s.aca += 1;
        text(' ');
      } else {
        text(
          ' Your discussions with Aria provide very little new information, even if you find some of her topics amusing and interesting. Your Academic skill remains unchanged for now. ',
        );
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (t.party === true) {
    text('  ');
    t.ran9 = random(1, 2);
    text(' ');
    if (t.girly === 1) {
      text('  ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          text(
            "I'm doing okay. A small girl on a big party. I got enough to entertain myself with. Even if I kinda prefer a quiet dinner. ",
          );
          if (t.willy <= 5) {
            text('Although this is fantastic in every way!');
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          text('I guess I do! I like parties that are not too big. ');
          if (t.love >= 70) {
            text("But it's okay when you are here. Makes me feel safe. … ");
          }
          text(' I used to pretend I was sick when Mr. Robert had his large household parties. Haha. ');
          if (t.days <= 4) {
            text('Mr. Robert is my former Master if you didn’t know that already.');
          }
          text(
            '  One time he spent two hours looking for me because he said "I was the star of the show". Oh! Have I already told you that? I don’t remember. But it was so cute of him. ',
          );
          if (s.action6 === true) {
            text("Sorry, I'm getting a bit tipsy here. Haha. ");
            if (s.action5 === true) {
              text('But… But I don’t wanna get anywhere near them drugs you got there. Okay? No Sir.');
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text(
              "No… I… (Blush) This is so embarrassing. (Whisper) I envy her. I want to be down there too, chugging cocks. Taking them up my cunt… I don’t know what it is but... You've done something to me.",
            );
          } else {
            if (t.willy >= 6) {
              text('It kinda does. If you want an honest answer. I feel so sad for her.');
            } else {
              text('Of course! Ehm, I mean, of course not, ');
              show(s.callname, '$callname');
              text('. It is her duty.');
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text(
              "Oh, no not at all. I would've joined her, dear Master, if my chores didn’t lay elsewhere tonight (smile).",
            );
          } else {
            if (t.willy >= 6) {
              text('To be honest… Her painful cries are a bit distracting to be honest…');
            } else {
              text(
                'Of course not, dear Master. You are her owner… Her little holes are yours to do with as you please.',
              );
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.love >= 75) {
            text(
              "Ehm… What is there to tell… other than that I love you very much? You're my safe haven in this horrible world. Thank you for buying me from Kymanto Hall!",
            );
          } else {
            text(
              "Ehm… Tough question… I'm just a simple Skandie. Oh, did you know that Mr. Robert, my former Master, had a twin brother that died in the Border Wars? We used to play a twin game before that happened. Me, Tori, Mr. Robert, and… Mr. Adam Robert. At least they called it a game. We walked out in the forest and lit a fire and danced all night watching the stars. Wonderful. Even if Mr. Adam loved to wrestle a bit too much sometimes. I remember how OUR Mr. Robert had to scold him for that once.",
            );
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.will <= 0) {
            text(
              "Something interesting? There… There's nothing in my life worth mentioning. My soul, my body, my pussy… Everything belongs to you, and I love my Master eternally. ",
            );
            if (t.malove <= 40) {
              text('(Fake smile).');
            }
          } else {
            html(
              'Hmm… Wow… I don’t like standing at the center of attention. … (Blushing) Well… Except this one time when I and Lori snuck up at the scene at The Golden Dragon! That could be an interesting story. Did I tell you about that? <br>' +
                '<div class="tex8px"><br></div>' +
                ' Anyway, Mr. Robert, our former Master, took us there on a "twine date" once, as he used to call those occasions, when we were children. But after the main course, we said to him that we had to use the bathroom, but we ran up on the stage instead between two gigs, and Tori, who doesn’t suffer from stage fright as I do, because we all know she\'s the pretty one, she said that we were Mr. Robert\'s musicians and that we were there to sing a tune from Prometheus Lake. Just a simple lullaby really.  <br>' +
                '<div class="tex8px"><br></div>' +
                ' And she did it. I was the backing vocals, but wow… What a star she was that night. Sparkling! The crowd applauded and Mr. Robert was so happy he almost cried. Oh… This memory almost makes me cry… ',
            );
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text(
              "It's nice. Country used to… Sorry, is, one of Mr. Robert's favorite genres and he learned me to appreciate it.",
            );
          }
          text(' ');
          if (s.pfocus === 2) {
            text("Nah, I'm not a pop girl. These songs are without soul.");
          }
          text(' ');
          if (s.pfocus === 3) {
            text(
              "I absolutely love the eighties! I'm a bit embarrassed by it, hehe. It's probably in my Skandie genes.",
            );
          }
          text(' ');
          if (s.pfocus === 4) {
            text(
              'I guess… Some tracks are okay. I don’t like when it gets to metal though. Old-american rock is what I prefer.',
            );
          }
          text(' ');
          if (s.pfocus === 5) {
            text(
              "Haha… Ehm… I don’t like that dark stuff. It's so popular. What do kids call it? Ehm, darkpsy. Of course! ",
            );
          }
          text(' ');
        } else {
          text(' I… I love whatever music you play, dear Master. This is great');
          if (s.pfocus === 2) {
            text(' (Fake smile)');
          }
          text('! ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 2) {
      text('  ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          text("I'm doing okay. I know how to handle myself at a party.");
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.willy <= 4) {
            text("Everything is fine, dear Master, now that you're standing next to me!");
          } else {
            if (s.pfocus === 4) {
              text(
                'I fucking love rock! This party is great! Thanks for not being a retard choosing that stupid modern shit. ',
              );
              if (s.ownrach === 1) {
                text("I know we got a pop singer in the house but she can't decide every freaking time what to play.");
              }
            } else {
              text(
                'Yeah, I\'m doing fine. There\'s nothing to complain about. This pary is "Rad", or whatever kids call it these days.',
              );
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text(
              'Absolutely not. I… I almost wanna join her. Crawling around with my cunt dripping from arousal… Mmh… Maybe next time.',
            );
          } else {
            if (t.willy >= 6) {
              text(
                "It's not what I'm used to. No. Girls were equal to guys when we had our jungle parties. Of course, all those girls are enslaved now.",
              );
            } else {
              text('Absolutely not. It is her… duty.');
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text(
              'She deserves it. She wants it. Deep inside. I know I do. Crawling around like a snail, offering my mouth to whatever ball-sack that wants to be emptied.',
            );
          } else {
            if (t.willy >= 6) {
              text("I could take it if it wasn't for all her fucking moaning. And ");
              show(s.name1, '$name1');
              text(' is even more disturbing with his shouts and fucking comments.');
            } else {
              text(
                'I… I have nothing to say in that matter. I am a slave. She is a slave. What we think is not important.',
              );
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          text(' ');
          if (t.willy >= 5) {
            text('Ehm… Okay… Something interesting. ');
            if (s.action6 === true) {
              text("Yeah, I've just pulled a line of cocaine and I… and I have so much stuff to share… Wow…");
            }
            text(' ');
            if (t.days <= 4) {
              text(
                "I gotta tell you this. We've not known each other for so long but everyone needs to hear this story. Have you heard about the lesbian colony?",
              );
            } else {
              text('Okay, did I tell you about that lesbian colony?');
            }
            text(
              " New Chorazin? It's true! I've been there. It's just not a rumor. The village was just two days north from our main camp and we traded with the women there. They were not hostile toward raiders and we usually spent a few days with them. Partyin' and stuff. ",
            );
            if (t.love >= 70) {
              text(
                "And yeah (smile), I have to admit… I did it with one girl there once. She was really cute and we slept together in her parents' house. But it was nothing for me. You know I prefer a hard cock over a soft pussy any day.",
              );
            }
          } else {
            text(
              'Interesting…? Something that my dear Master would be excited about. Well… I don’t know. I… I guess that… We could try something new in the bed tonight? Is that what you want to hear? I did some naughty stuff during my raider days that I could show you sometime. ',
            );
            s.specialsex = true;
          }
          text(' ');
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.willy >= 5) {
            if (s.action6 === true) {
              text("Wow… Shiit… This speed is fucking awesome. You… You know it's good when it makes you dizzy.");
            } else {
              text(
                "Something interesting? Well… This party would've been a lot more interesting if you'd gotten some drugs for us. I mean. Come on! A party without drugs? ",
              );
              if (t.days <= 3) {
                text("Alright, I forgive you. It's okay. We've not known each other for very long.");
              }
              text(' ');
            }
            text(' Anyway, I don’t think I can tell you anything that you don’t know. Cheers! ');
          } else {
            text('I have nothing to say other than my deepest gratitude for you being my Master. I… Love you!');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text("Country? Ehm… No, not my taste. It's too fucking slow!");
          }
          text(' ');
          if (s.pfocus === 2) {
            text('I\'m neutral to this. I like the rhythm, but it\'s not "hard" enough. Not enough rock!');
          }
          text(' ');
          if (s.pfocus === 3) {
            text("I'm neutral. I love that it's so fucking spaced-out but it's also a little too plastic for me.");
          }
          text(' ');
          if (s.pfocus === 4) {
            text('I fucking love it! Great choice!');
          }
          text(' ');
          if (s.pfocus === 5) {
            text("I like this. It's sweet feeling the bass plow through your titties! Hah!");
          }
          text(' ');
        } else {
          text(
            ' Oh… I love this… Do you? I do. We have the same taste, you and I. (Whisper) But the best taste I know is the taste of your manjuice, Master (submissive smile). ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 3) {
      text('  ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          text("I'm doing okay. Thanks for asking (smile). I hope everything is fine with you too… ");
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.love >= 10) {
            text("Everything's fine here, Master. I love how you've decorated the place.");
          } else {
            text(
              "(Nervous stare) I… I guess I'm doing fine. Is there something I've done wrong? No. Okay. What a relief. I hope… you're doing fine too (fake smile).",
            );
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          text("No, not at all. I see it as a slave's duty if her Master commands it.");
        }
        text(' ');
        if (t.ran9 === 2) {
          text("I… I'm perfectly fine with this. ");
          show(t.fuckgirl, '_fuckgirl');
          text("… It's her duty.");
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          text(' ');
          if (t.willy >= 5) {
            text(
              "Something interesting? Ehm… Okay. Oh! Did you know that our wrool kitten, you know the one that lives in those crumbled culverts underneath our house? The little pussy found a new shortcut over the roofs, to Mr. Tillingast's house. Haha… I believe he goes in there at night and eats from their pantry. It's so amusing to watch. ",
            );
            if (t.days <= 5) {
              text("I've gotten to know that cat even if I've only been here for less than a week.");
            }
            text('  ');
            if (t.sadista >= 50) {
              text('I observed all this when I was up at night stretching my sphincter with a training dildo. ');
            }
          } else {
            text(
              "Ehm… Yeah, I do actually. It's about the kitchen and how to sort out the utensils there. Maybe we could sell some of it on the market. But let's talk about that later. ",
            );
            if (t.days <= 9) {
              text(
                "I have some other ideas too but I don’t want to step on anybody's toes. Since I'm new here an all.",
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.willy >= 5) {
            text(
              "Hmm… (smile) Well… Did you know that my first Master wanted me as an entertainment slave, because he thought I had a great singing voice? But he'd deepthroated me too hard and too long the night before the audition at The Golden Dragon, so I missed that opportunity as my voice was so screwed. I'm still sad about it. Maybe one day.",
            );
          } else {
            text(
              ' Oh… Yeah… I have something to discuss about the yard. We could utilize the space underneath that old oak if we cut it down. I know that old tree is pre-severance but… I mean, it could benefit our household. ',
            );
            if (t.days <= 9) {
              text(
                "I'm just saying what I think would be best. I know I'm new here so please correct me if I'm stepping on anybody's toes.",
              );
            }
            text(' ');
          }
          text(' ');
        }
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text(
              'This is not my cup of tea. My first Master used to play this kind of music while… training my deepthroat abilities. It was long ago, but it kinda put a negative mark on country songs. Sorry. ',
            );
          }
          text(' ');
          if (s.pfocus === 2) {
            text("I'm neutral towards pop. Kinda good, I guess.");
          }
          text(' ');
          if (s.pfocus === 3) {
            text(
              "Sorry but I have no opinion. It works. Some songs are good. Some are… less good. The quality really varies when we're talking about the eighties.",
            );
          }
          text(' ');
          if (s.pfocus === 4) {
            text(
              "I have no opinion really. I guess it's fine. We used to listen to rock during our Silver Years, back at home. But I was too young to appreciate it back then. ",
            );
          }
          text(' ');
          if (s.pfocus === 5) {
            text(
              "I don’t like it, if you want me to speak my honest opinion. It's too… trashy. I like it better when they're singing. ",
            );
          }
          text(' ');
        } else {
          text(" I'm perfectly fine with whatever music you want to play, dear Master. ");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 4) {
      text('  ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          text("I'm perfectly fine. ");
          if (s.pfocus === 3) {
            text("The Eighties is just my kind of style so I'm very happy. ");
            if (t.love <= 9) {
              text('At least right now…');
            }
          } else {
            text('I do prefer the eighties but I guess… this works too. How are you? Good. Okay.');
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          text("Thanks for asking. Well… There's nothing to complain about really. ");
          if (s.action6 === true) {
            text('Just standing here, enjoying my Gin and Tonic (');
            if (t.love <= 9) {
              text('fake ');
            }
            text('smile)!');
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text(
              'I have no… problem with that. In fact, watching her going about makes me so fucking horny. I love it when you command us girls like that. When you take advantage of us.',
            );
          } else {
            if (t.willy >= 6) {
              text("I do actually. Her moans and cries kinda spoils the mood. Even if she's enjoying it.");
            } else {
              text('I am absolutely fine with it… It is our duty to service men.');
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text(
              "Not at all. It's… kinda sexy. Looking at my slave sister being forced to suck cocks like that. … Almost wish I was in her position.",
            );
          } else {
            if (t.willy >= 6) {
              text(
                'Well… To be honest. It… It just doesn’t feel right. I come from New Eden. We don’t have this kind of perverted slavery up there. But… I guess Ikaanos is Ikaanos. ',
              );
            } else {
              text("Absolutely not. It is my slave siter's duty to serve other men.");
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          text(' ');
          if (t.willy >= 5) {
            text("Hmm… That's a tough one. Oh, did you hear about this one?");
          } else {
            text(
              "What could possibly entice my dear Master, other than his slave's naked body? Well…I might have something.",
            );
          }
          text(
            " I heard this at the market the other day. Cyker is about to open up a new Assembly plant outside Ikaanos. Up north, about two miles outside the city in those new industrial areas close to the shore. That could mean an investment opportunity. Who knows? I'll keep my eyes and ears open.",
          );
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.willy >= 5) {
            text('Haha… Well… Okay… ');
          } else {
            text("Interesting? About me? I'm just your humble servant. Well… Maybe there's something. ");
          }
          text(' ');
          if (t.days <= 5) {
            text(
              "I'm new here and you probably don’t know very much about the Rowena family. I… I could tell you an exciting story about a mysterious mine that my family inherited?",
            );
          } else {
            text('Did I tell you about the mysterious mine that my family inherited?');
          }
          html(
            " It's a really long and very odd story. Maybe this isn’t the right occasion? It is? Okay. Well… I was in my early teens first time I visited that old place, and it lies in this remote valley about a day's travel by horse from New Eden, so I only got to see the place a couple of times.  <br>" +
              '<div class="tex8px"><br></div>' +
              " The mine was originally a cave used by First Wavers when they crashed on Raana many, many years ago. There are still cave paintings inside, from the first generation, and some old stuff that they left behind. But there's also silver in there. Lots of it! And our people mined it for a year, providing our family with considerable wealth, before all the strange stuff started to happen. The workers went… well… mad. They saw things down there.  And did things. I heard stories about orgies, people dancing naked, men muttering a strange language that nobody recognized and people disappearing down in dark caverns that were off-limits.  <br>" +
              '<div class="tex8px"><br></div>' +
              ' It all started after the workers discovered something they called "The Door". It was like this silver plaque that lay merged within the earth, that they dug up deep down in one of the passageways. New Eden officials got wind of it and the entire mine was eventually sealed. They said that natural radiation caused all this strangeness and the fact that most of the workers returned to normal after some time had passed gave further fuel to this explanation.  <br>' +
              '<div class="tex8px"><br></div>' +
              ' But I don’t know… I saw that silver door… It had some strange carvings and the entire ordeal was… well… far from natural. It might just be my imagination. I mean, I was only 13 at the time. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 6) {
          text(' ');
          if (s.pfocus === 1) {
            text("I guess it's okay. Good background music. Country isn’t really my thing but I don’t hate it.");
          }
          text(' ');
          if (s.pfocus === 2) {
            text("I absolutely hate it. I mean, listen to that shit? It's completely devoid of life.");
          }
          text(' ');
          if (s.pfocus === 3) {
            text(
              "What can I say? I'm in Heaven! You know that The Eighties is a popular genre in New Eden. I used to play this all the time while growing up. ",
            );
          }
          text(' ');
          if (s.pfocus === 4) {
            text(
              "I guess I'm fine with it. I had a boyfriend in New Eden who used to play in this rock band, on Burley Street. It was the only rock band in the entire Kingdom of David I think. Hehe…",
            );
          }
          text(' ');
          if (s.pfocus === 5) {
            text("It's okay. I love drums and a heavy beat… Although this is a bit too electric for my taste.");
          }
          text(' ');
        } else {
          text(' I love it. I love everything that you love, Master. ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 5) {
      text('  ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          text(
            "Oh… I'm doing fine. Thanks for asking. You know us English girls. We don't demand much at all to be happy. ",
          );
        }
        text(' ');
        if (t.ran9 === 2) {
          text(
            "Oh, I'm fine. I… No matter what kind of music you're playing, or what kind 'o people you invite, I'll always be happier here than in that hell-hole you saved me from. ",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text(
              "Not at all. It's her duty. And it would also be mine, if you asked for it. My mouth has taken a thousand cocks, and it's ready to take a thousand more. If Master wants it.",
            );
          } else {
            if (t.willy >= 6) {
              text(
                "No. No. You know me. This is what I'm used to. Moaning girls taking too much cock for their own good.",
              );
            } else {
              text('Not at all, Master.');
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text(
              "I have no objections at all. … On the contrary, I'd almost like to join her. Serving with my body for you is completely different from Miss Devious. You've taught me to appreciate sexual pain and humiliation. It's what I was born for (submissive smile).",
            );
          } else {
            if (t.willy >= 6) {
              text(
                "I… I guess I have no objections to that. I feel kinda sorry for her… But I'm used to see girls getting humiliated.",
              );
            } else {
              text('Absolutely not. You don’t have to ask me that, dear Master.');
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          html(
            ' Ehm… Oh… What do you want to hear? I have only… (Whisper) dirty secrets to tell… Oh, you want me to tell you anyway?  <br>' +
              '<div class="tex8px"><br></div>' +
              " Well… My longest blowjob ever was nine hours. Without a break. I've been strapped to a fuck chair for five days in a row…  And I've lived only on cum for over a week when Miss Devious sent me to this mansion party a few years ago. ",
          );
        }
        text(' ');
        if (t.ran9 === 2) {
          text(
            "Oh… Ehm. There's really nothing special a simple English girl like me could tell you, a great man of Redhaven",
          );
          if (t.love <= 19) {
            text(' (fake smile)');
          }
          html('. That doesn’t matter? Well… Okay.  <br><div class="tex8px"><br></div>');
          if (t.days <= 5) {
            text(
              'This is embarrassing, Master. And I don’t want to make a fool out of myself this early in our relationship. But… Let me tell you about this one time when I tried to start a business at the market in Watery Eyes.',
            );
          } else {
            text('Did I tell you about that time I tried to start a business at the market in Watery Eyes?');
          }
          html(
            ' It was right after I set out on my grand adventure as a teenager. An adventure that ended with Miss Devious… Anyway, I was such a stupid girl back then. I thought Ikaanos as an open and kind world. A land of opportunities, with people wishing other people nothing but good. <br>' +
              '<div class="tex8px"><br></div>' +
              ' I went into the vendor business. Selling trinkets that I made myself from old scrap iron and fasteners. Hehe… I displayed my goods on a simple blanket and sat beside it, smiling and humming lullabies.  <br>' +
              '<div class="tex8px"><br></div>' +
              ' I was like an apple, all fresh and juicy, ready to be picked from the tree by anyone passing by. And it didn’t take long before the first man took advantage of me. … Of course, I fell in love with him, and got devastated when he left me after a heavenly week, that we spent fucking and doing drugs inside his makeshift tent.  <br>' +
              '<div class="tex8px"><br></div>' +
              ' Oh… Haha… I remember how my pussy hurt like hell, but I wanted him back. I wanted to feel that same love again. So, I got involved with another guy, who was even more terrible than the first… And then… after falling of the bat again, I met my first Master. And the rest is history. <br>' +
              '<div class="tex8px"><br></div>' +
              "  Piper's short moment of freedom made it clear that freedom is nothing this girl should strive for.   ",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text("Oh… Ehm… No opinion really. I guess it's okay.");
          }
          text(' ');
          if (s.pfocus === 2) {
            text('I like this. It reminds me of my younger years. Makes me feel relaxed in away. ');
          }
          text(' ');
          if (s.pfocus === 3) {
            text("Oh… Ehm, it's like pop music, but a bit weirder. I guess it's okay.");
          }
          text(' ');
          if (s.pfocus === 4) {
            text("I kinda like it. Nothing I'd normally listen to but…");
          }
          text(' ');
          if (s.pfocus === 5) {
            text("This? It's okay, I guess. Okay for a party. Not that I would ever listen to it when I'm alone.");
          }
          text(' ');
        } else {
          text(' Oh, you don’t have to ask. I like whatever music that you turn on. It turns… me on! ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 6) {
      text('  ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.willy >= 6) {
            if (s.pfocus === 5) {
              text("Woho! What was that? The music is so loud! And it feels great! I'm doing great! Come on ");
              if (s.masterage >= 40) {
                text('old man');
              } else {
                text('dear Master');
              }
              text(', dance!');
            } else {
              text("I'm an original party girl, so I'm doing just fine!");
            }
          } else {
            text("I'm doing absolutely splendid. This party is great. As always when you arrange something, Master.");
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.willy >= 5) {
            text("You don’t have to ask me that. I'm an old-school party girl! I'm always doing great. ");
            if (s.pfocus !== 5 && s.pfocus !== 2) {
              text("Maybe not my kinda music, but it's perfectly fine!");
            }
          } else {
            text("This young slave cannot be any happier. I'm at my Master's party. Things are perfect!");
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text(
              'Well… To be honest. My young pussy is soaking wet… I wanna be down there too… On my knees… Serving you guys with my mouth. Maybe… Maybe next time?',
            );
          } else {
            if (t.willy >= 6) {
              text('It is a bit disturbing to be honest. But… But I guess I just have to deal with it…');
            } else {
              text(
                'Absolutely not, Master. I… Even I am prepared, if… If you should ever demand that from me (fake smile).',
              );
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text(
              "Oh, no. Not at all. In fact… (Whisper) Just watching it all makes me horny. I want cock. I want you, Master, to rape me… Use me. Please. Can we… Do that after this party is over? Or tomorrow if we're too tired?",
            );
          } else {
            if (t.willy >= 6) {
              text(
                "Ehm… Well… To be honest. Rape wasn’t really what I'd expect to see at this party. But I guess that's how you do things in Redhaven.",
              );
            } else {
              text(
                "Well… I really don’t. I know it's a slave's duty to service their masters like this. So… I'm fine… with it.",
              );
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          text(' ');
          if (t.willy >= 5) {
            text('Haha… Well. First off, great party, ');
            if (s.pfocus === 2 || s.pfocus === 5) {
              text('this is my style of music!');
            } else {
              text('I guess.');
            }
            text(' Hmm… Something interesting? Wow. What a frank question. … ');
            if (t.days <= 7) {
              text('Ehm, let me tell you about this party club I used to visit while I was at the Academy.');
            } else {
              text('Oh, did I tell you about this party club at the Academy?');
            }
            html(
              " You should've seen it So tragic it's not there anymore. I went a couple of times when I was 14, right before they closed it. What a raving place. Absolutely MENTAL, as the party master used to say before kicking off the music. <br>" +
                '<div class="tex8px"><br></div>' +
                ' Anyway, it took place down in the culverts beneath the Academy. In the catacombs. A huge room with a pool of water that we used to swim in when things got a little too hot. Haha! <br>' +
                '<div class="tex8px"><br></div>' +
                " Best parties I've ever been to. But that place corrupted a lot of young people, and the Academy, and some party-pooping fathers got wind of it and shut the place down. The party master was even expelled and sentenced to three months inside a prison camp. … So sad. I heard he lives in New Eden now, throwing 80s parties instead.  ",
            );
          } else {
            text(
              "You should know that I'm completely and wholeheartedly in love with you, dear Master. There's nothing more to say. I hope that excites you enough ",
            );
            if (t.love <= 59) {
              text('(fake smile)');
            }
            text('? ');
          }
          text(' ');
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.willy >= 4) {
            text('Haha… Okay… ');
            if (s.pfocus === 5) {
              text('Great party by the way! Absolutely love psytrance!');
            } else {
              text('Nice party by the way…');
            }
            text(" Oh, speaking of parties. I might've told you this before but ");
            if (s.action6 === true) {
              text("I'm so drunk I don’t know what's what anymore,");
            } else {
              text("you know I'm a tipsy girl,");
            }
            html(
              ' haha! Anyway, here it goes. <br><div class="tex8px"><br></div>' +
                " Speaking of parties, okay? The craziest party I've ever been to was in New Tokyo. But…I have to start from the beginning. <br>" +
                '<div class="tex8px"><br></div>' +
                ' Me and my best friend Annie, from the university, we took one of those omni coaches, you know, horse drawn busses that take people between cities? Through safe, non-raider territory. Anyway, ',
            );
            if (s.action6 === true) {
              text("oh shit, I'm talking too much. I'm so drunk! Well,");
            }
            html(
              ' we decided to visit New Tokyo and join up with her friend there, Natu, and just hang out, get a feel of the town. <br>' +
                '<div class="tex8px"><br></div>',
            );
            if (s.action6 === true) {
              text("Sorry, I'm just gonna get another drink here. Okay.");
            }
            html(
              ' But we fucking missed the buss when we stayed over night in this shitty little village, Carromore or something, and we had to walk through this woodland with only our sandals, and with no food whatsoever. Anyway, we eventually ended up at this campsite, held by a super handsome dude who called himself The Joker. He was so rad, and he invited us to stay with him for a couple of days before all three of us would head to New Tokyo together.  <br>' +
                '<div class="tex8px"><br></div>' +
                ' We set out eventually and walked the last day through this endless world of vineyards and then entered the city. And it was so big, with two giant skyscrapers and thousands of houses. Okay, Ikaanos is bigger, but New Tokyo actually felt like a metropolis. ',
            );
            if (s.action6 === true) {
              text("Wait, I'm just gonna score a line of cocaine. Be right back.");
            }
            html('<br><div class="tex8px"><br></div>');
            if (s.action6 === true) {
              text('Okay. Back… Woha! Anyway.');
            }
            text(
              "We ditched Annie's friend and stayed with The Joker instead. Best decision in our lives. He hooked us up with some great drugs and we partied for like a week before everything just crashed and… Oh, I'm talking too much again. Must be the mood. Haha! ",
            );
            if (s.pfocus === 4) {
              text('And the music!');
            }
            html(
              '<br><div class="tex8px"><br></div>' +
                " Oh, right. I was about to tell you about the party. THE PARTY. The mother of all parties. It was the last one we did before heading back home. It was at this beach, down in Tokyo Harbor. And it was … like paradise. A huge tent, with hundreds of kids dancing, two DJs and all these fractals hanging from the ceiling inside the tent. I've never seen anything like it.  ",
            );
          } else {
            text(
              'This slave doesn’t know how to address a frank question like that. Please forgive her. I am completely satisfied with everything and hope that you are satisfied with your slave as well!',
            );
          }
          text(' ');
        }
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text("No opinion really. It's good, I guess, but nothing I'd normally listen to.");
          }
          text(' ');
          if (s.pfocus === 2) {
            text('I like this. Modern tunes. Reminds me of my Academy years.');
          }
          text(' ');
          if (s.pfocus === 3) {
            text("This? It's like modern music with a twist. A twist that's a bit too much. ");
            if (s.ownlov === 1) {
              text("This is more Lovisa's style.");
            }
          }
          text(' ');
          if (s.pfocus === 4) {
            text(
              "I… guess it's okay. We had a couple of rock chicks at the Academy. They were uncool, but the music is fine. Nothing I'd listen to normally, though.",
            );
          }
          text(' ');
          if (s.pfocus === 5) {
            text(
              'Oh this is fucking great! Party music! I love trance! Especially darkpsy! We played it all the time at The Academy. Woho!',
            );
          }
          text(' ');
        } else {
          text(' cccc ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 7) {
      text('  ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.willy >= 5) {
            text("Well… I guess I'm doing fine. ");
            if (s.pfocus === 1) {
              text("The music's great! I love old tunes like these. Feels like… Home. It's hard to describe it…");
            }
            text(' ');
          } else {
            text("I… I am with you, Master, so there's no way I couldn’t feel just super perfect right now!");
          }
          text(' ');
        }
        text(' ');
        if (t.ran9 === 2) {
          text(' ');
          if (s.pfocus === 1) {
            if (s.newsroom >= 1) {
              text(
                "Have you've been ears dropping? (smile) I play this song all the time down in my office. Haha. I love it!",
              );
            } else {
              text(
                "How did you know I liked this song you're playing right now? Haha… Well, I do like a lot of country songs so I guess I could say that to a lot of tracks (smile).",
              );
            }
          } else {
            text("I guess I'm doing fine! Thanks for asking. ");
            if (s.action5 === true) {
              text('Maybe we should go a bit easy on the drugs, though.');
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text(
              "I'm not used to feeling like this… So corrupted. I… I want to be her. Crawling on the floor. Squeezing my naked body against you, in front of others. (Blush) Sorry… Didn’t mean to get so detailed.",
            );
          } else {
            if (t.willy >= 6) {
              text(
                "It… It's a bit disturbing to be honest. But I respect that this is your household and that she's your property. Bud I hope she does it voluntarily.",
              );
            } else {
              text('It is her duty as your fuck-toy. I… I am perfectly fine with it.');
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text('Of course. Of course not, Master. On the contrary. Her presence turns me on…');
          } else {
            if (t.willy >= 6) {
              text(
                'Well. Maybe… Maybe she could do all that in a different room. There are some of us here who might not be really comfortable with all that smacking and moaning. Just my opinion.',
              );
            } else {
              text('My opinion doesn’t matter. I am your slave and you are my Master. What you decide is my law.');
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          text(' ');
          if (t.willy >= 5) {
            text('Haha… What was that again? Oh. Okay… ');
            if (s.pfocus === 1) {
              text('Sorry, this music is so darn nice. I love country.');
            } else {
              text('Sorry, this music is so loud.');
            }
            text(' ');
            if (s.newsroom >= 1) {
              text(
                "I just have to thank you again for building that news office downstairs. I absolutely love it. It'll provide us with not only incomes now that my electric printing press is online, but also good stories and interesting information. ",
              );
              if (s.action6 === true) {
                text("I'm gonna go get another drink. Be right back. ");
              }
            } else {
              text(
                "I don’t have much to say really. I feel pretty lost. I miss my old job. Travelling. Finding good stories. It's a shame things turned out they did… ",
              );
              if (s.action6 === true) {
                text('I NEED ANOTHER DRINK!');
              }
            }
          } else {
            text(
              'Well, ehm, I don’t really have much to say. Just that I look forward to spending time with you and to grow old in this household. Thank you!',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran9 === 2) {
          if (s.newsroom >= 1) {
            text("Haha… Well, there's always something interesting happening in my life. Don’t forget who I am. ");
            if (t.willy <= 5) {
              text('Of course, I am your obedient slave first, news reporter second.');
            }
            html('<br><div class="tex8px"><br></div>');
            if (t.ran2 === 1) {
              text(
                "Right now, I'm still investigating that Spheremaster who escaped from the Mastersphere in that pod. He landed somewhere south of Prometheus Lake. The trail's gone cold, though. ",
              );
            }
            text(' ');
            if (t.ran2 === 2) {
              text(
                "I'm currently searching for information about The Secret Garden Bookstore. There's something going on down there in that basement. I'm sure of it. Just as you told me.",
              );
            }
            text(' ');
            if (t.ran2 === 3) {
              text(
                "Anyway, what of all my current doings would you find interesting (smile)? Hmm… Oh, yes! Skyguard just busted a gang of raiders. Again! In south Westside. That's why we heard that loud noise the other night. ",
              );
              s.bandits -= 8;
              html(' <strong>Bandit faction decreased (-8)! </strong>');
            }
            text(' ');
            if (t.ran2 === 4) {
              text(
                "Anyway… I'm currently writing about that brawl at Redhaven Market. Not super-interesting, but it's a good filler. Despite the weekly occurrence. Haha! ",
              );
              s.bandits -= 1;
              html(' <strong>Bandit faction decreased (-1)! </strong>');
            }
            text(' ');
            if (t.ran2 === 5) {
              text(
                "Anyway, right now I'm deep into the sub-political fights among the great houses of Ikaanos. There's so much going on between them. And I have to be careful that I'm not stepping one anyone's toes.",
              );
            }
            text(' ');
          } else {
            text(
              "Hmm… Interesting? There's nothing interesting going on in my life. I miss my old job. I miss travelling. Exploring the world and all that. ",
            );
            if (s.action6 === true) {
              text('Is that drink for me?');
            }
            text(' ');
            if (t.willy <= 5) {
              text(
                "Ehm, of course, I'm super happy now that I'm your slave. But this slave could be even happier if she could work as a news reporter some day.",
              );
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text("Absolutely love it. I'm a country girl. Thanks for playing this!");
          }
          text(' ');
          if (s.pfocus === 2) {
            text("This music? Kinda lifeless, but there are some good new tracks I've heard on the radio. ");
            if (s.newsroom >= 1) {
              text(
                'Especially in the morning. I usually play the Tricko Radio station down in my office the first few hours when I have my coffee.',
              );
            }
          }
          text(' ');
          if (s.pfocus === 3) {
            text(
              'Oh, I like this. The Eighties lies close to my heart. Even if some tracks are pure badness. Haha… Especially some Italo disco tracks.',
            );
          }
          text(' ');
          if (s.pfocus === 4) {
            text("Well… It's A bit too rough for me but it's nothing wrong with it.");
          }
          text(' ');
          if (s.pfocus === 5) {
            text('Ehm. No. This music is for party kids. And I stopped being a kid long ago.');
          }
          text(' ');
        } else {
          text(' This music? Oh, I love it. Your pick is always best for me. ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 8) {
      text('  ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          if (s.pfocus === 2) {
            text('Hehe… What can I say? I love this music. Great party! Thanks for throwing it. ');
            if (s.action5 === true) {
              text('Those drugs are not for me, but I do enjoy everything else.');
            }
          } else {
            text("I guess I'm doing fine. Nothing to complain about. ");
            if (s.pfocus === 5) {
              text('Except the music. What is that?');
            }
          }
          text(' ');
        }
        text(' ');
        if (t.ran9 === 2) {
          text('Well, a girl always like a party, right? This is freaking rad! ');
          if (s.pfocus === 5) {
            text('Except the music. Not cool!');
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text("I have nothing against that at all. It's kinda hot, to be honest.");
          } else {
            if (t.willy >= 6) {
              text(
                "It's not cool, okay? We're trying to have a party here. Looking at a girl getting raped is not what I had in mind.",
              );
            } else {
              text('Ehm… No… (fake smile) Her presence doesn’t disturb me at all.');
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text("Haha… Master… You've trained me in the arts of bondage. You know I like to act like a cum bucket.");
          } else {
            if (t.willy >= 6) {
              text(
                "It's kinda disturbing. What did you think? Sorry to be a party-pooper but rape is not something I had in mind for tonight (angry stare).",
              );
            } else {
              text("Heh… Ehm, of course not. It's her duty.");
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.willy >= 5) {
          html(
            "Hmm… What could interest and excite you of all men? Oh, did I tell you about that time I sang for our dear Chancellor? Maybe I have. But it's a nice story. <br>" +
              '<div class="tex8px"><br></div>' +
              " I was 14, and at the Mastersphere during one of our runs up there. We did this number for the Chancellor and his council. … I was so nervous. It was good that I wasn’t completely alone. It was me and five other girls and boys, and we sang some old Earth songs that I don’t remember the names of, one was maybe… Star sprung banner or something… Anyway, they said that the songs we sang reminded our great Chancellor about his childhood. And he's old. They say he's almost 200 years now. ",
          );
          if (s.action6 === true) {
            text("I'm gonna get me another shot of vodka. Be right back, Sir.");
          }
          html(
            '<br><div class="tex8px"><br></div>' +
              ' Anyway, that Star sprung banner song or whatever, it made him cry. Kinda shocked us kids, to see our great leader so exposed. But we had a good time there.   ',
          );
        } else {
          text(
            "Something interesting? Like my love for you, Master? Well, it is total. You own me. I… I'm fine with that and I'm… happy to be your slave.",
          );
        }
        text('  ');
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text("Ehh… Not really. This is old-guy's music. Too slow. No party vibes.");
          }
          text(' ');
          if (s.pfocus === 2) {
            text("Oh this is great! Just the songs I love! Let's party!");
          }
          text(' ');
          if (s.pfocus === 3) {
            text('An honest answer? Absolutely not. What is this? Sounds like mojo from aliens or something.');
          }
          text(' ');
          if (s.pfocus === 4) {
            text("Ehm. No. This is way to thrashy for me. And I hate rock chicks. They're so ugly.");
          }
          text(' ');
          if (s.pfocus === 5) {
            text(
              "This music? It's not music. It's just… rave. And I don’t like it very much. Kinda okay if you're really drunk. ",
            );
            if (s.action6 === true) {
              text('Which I am right now! So, party time!');
            }
          }
          text(' ');
        } else {
          text(" This music? It's fantastic. Your pick is always best. ");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 9) {
      text('  ');
      if (t.res === 0) {
        text(' ');
        if (t.willy >= 6) {
          text(' ');
          if (t.ran9 === 1) {
            if (s.pfocus === 3 || s.pfocus === 5 || s.pfocus === 4) {
              text("Hey, hombre, you have to change this stupid music, okay? Other than that, I think I'm fine. ");
              if (s.action6 !== true) {
                text('But no booze makes me a sad girl. Do better next time, okay, copo?');
              }
            } else {
              text(
                "I enjoy myself. Music is maybe okay, I guess. Don’t like this particular song but I guess you'll improve on that, hey?",
              );
            }
          }
          text(' ');
          if (t.ran9 === 2) {
            if (s.pfocus === 3 || s.pfocus === 5 || s.pfocus === 4) {
              text('Hey, my party slave, ');
              show(s.pcFirstName, '$pcFirstName');
              text(
                "! You are serving me tonight. How does that feel? Get down on your white knees and lick my pussy, heheh… Just kidding. Hey, I'm a bit upset, okay? Carajos! This fucking music. Come on! Some white trash shit I don’t like.",
              );
            } else {
              text('Hey, my man… ');
              show(s.pcFirstName, '$pcFirstName');
              text(". This girl likes parties. And I guess you're doing okay. ");
              if (s.action5 === true) {
                text('You got some serious cocaine here, hombre! I like! Pure stuff. Wooh!');
              }
            }
          }
          text(' ');
        } else {
          text(' Everything is fine, señor. This little Latina girl is happy to be here. I swear to the saints! ');
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text(
              'Hey… I don’t mind. If you ever want to see my wide hips swinging down there, just let me know, okay?',
            );
          } else {
            if (t.willy >= 6) {
              text('No… I don’t like it, okay? It smells pussy juice in here. Not cool at all, hombre! ');
            } else {
              text("I really don’t mind. It is a slave's duty to service men.");
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text(
              '(Whisper) You know, hombre… My pussy is dripping right now. Her moans and gagging noises make this Latina super horny. So no, I have no problems with that.',
            );
          } else {
            if (t.willy >= 6) {
              text(
                "Yes, hombre. It is a problem. I don’t want some smelly white girl gagging around on the floor, getting her pussy slammed so I can't talk to anyone because some idiot is fucking her too hard. Think better next time. Please. ",
              );
            } else {
              text("She is meant to service you, and your guests. I'm fine with it.");
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.willy >= 5) {
          html(
            'Ohh… God… Such a tough question. Interesting stuff… Hmm… <br><div class="tex8px"><br></div>' +
              " Oh, have I told you about when I was saved from the rubble of St. Bartolomé de las Casas? The church that those Moon fuckers razed during the Catholic wars in Westside? I probably have. But it's a good story. <br>" +
              '<div class="tex8px"><br></div>' +
              ' They say that our great church was the Pope\'s last bastion in Ikaanos. When they detonated their bombs, they smothered what was left of true Christian virtue here on Raana. Fucking bastards. Okay, sure, we have the Anglicans, but they are not true Christians. They don’t worship with spirit. They lack fire and dedication! Now, we Catholics must dwell in deep chambers and catacombs, just like the generations did after they crucified Jesus Christ. You know, that earthly "saint", as you heathens call him. Like Jesus is just a small historical person not worth remembering. Gah. We once ruled the Earth you know! <br>' +
              '<div class="tex8px"><br></div>' +
              " Okay, well, I was just four years old when they blew up that church. I was pulled from the rubble after two days. And you know… Jesus spoke to me during that whole time. He was there, holding my hand. Smiling and comforting me. That's why I'm such a fiery believer today! I know his powers are true. <br>" +
              '<div class="tex8px"><br></div>' +
              " Aw, fuck. Now you've brought me to tears with all your questions. I'll be back… Okay. ",
          );
          t.sofsay = true;
          text('   ');
        } else {
          text(
            'What can I say that interests you? Nothing. I know that my goal in life is to service you. Jesus Christ and all the saints be my witnesses… Oh, and The Moons, of course. That I am your humble servant.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text('This is not music, hombre. This is background noise for men playing cards. Nothing more.');
          }
          text(' ');
          if (s.pfocus === 2) {
            text("This music? I guess it's okay. It's not Latin music. But I will not complain.");
          }
          text(' ');
          if (s.pfocus === 3) {
            text("This shit? It sounds like someone's dying or something. Haha… No, we need some Latin music in here.");
          }
          text(' ');
          if (s.pfocus === 4) {
            text("This? No, it's fucking disgusting. I hate it.");
          }
          text(' ');
          if (s.pfocus === 5) {
            text('This noise? Come on, my friend. This is not music. Gives me a headache.');
          }
          text(' ');
        } else {
          text(" This music is great, Master. You've made your girl slave very happy. ");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 10) {
      text('  ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          text(' ');
          if (t.willy >= 5) {
            text("I guess I'm fine. Haha, I mean, with my background, a party inside a dumpster would be Heaven.");
          } else {
            text("Oh… Yes… I'm so grateful for being here. ");
            if (t.partyslaves >= 2) {
              text('I guess that goes for all us girls, right?');
            }
            text(' Thank you so much.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran9 === 2) {
          text(
            "Haha, yeah, I'm fine. I could smile and be happy if I had a party inside an abandoned Westside office building. With a thousand cockroaches. Not that this is anything similar to that.",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text(
              "I have gone through so much. That prison camp… Then coming here. And you, turning me into a cock worshipping bitch again. I can't get enough. I want to join her… Please, daddy… Next time, let me be the center of attention.",
            );
          } else {
            if (t.willy >= 6) {
              text('Please, this is truly disgusting. I don’t wanna have to look at this with my background and all.');
            } else {
              text(
                "I recognize meaningful servitude when I see it. Me of all girls should know. I've been fucked like ",
              );
              show(t.fuckgirl, '_fuckgirl');
              text(' a thousand times at that prison camp. ');
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text(
              "I never thought I'd say this but looking at_fuckgirl makes me so horny… My… My young cunt is dripping with fuck juice. So, to answer your question. No. I'm fine with it.",
            );
          } else {
            if (t.willy >= 6) {
              text('Please… I beg you… I don’t wanna see this…');
            } else {
              text('I have nothing against it. It used to be an everyday occurrence for me.');
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.willy >= 5 && t.sadista <= 49) {
          text(
            ' Ehm... Me? Poor Averil? I only have bad stories to tell, and that will not be appropriate at a party like this. ',
          );
          if (s.action5 === true) {
            text("I'm gonna go score some cocaine. Catch ya later, friend.");
          }
          html(
            '<br><div class="tex8px"><br></div><em> <strong>' +
              "Lower Averil's WILLPOWER or raise her Corruption to learn more about the girl's past as a sex slave in the Garaxor Prison Camp!</strong>" +
              ' </em> ',
          );
        } else {
          html(
            " Ehm… What do you want to know, Master? The fact that you're asking that question makes me believe that you want to hear about my… earlier life again? What I endured at that prison camp? Are you… Sure? <br>" +
              '<div class="tex8px"><br></div>',
          );
          if (t.ran === 1) {
            html(
              "Well, it was fortunate that they immediately gave all female inmates the lube pill. They didn’t want the prisoners to have children with each other. The guards didn’t mind, though, because they buttfucked their slaves all the time. And that's why I was fortunate getting the pill. So that I was lubed. Before becoming the prison guard's mistress, I had four men that loved screwing my ass after nightfall. And … The most embarrassing part is that… One of them used to touch me. He made me orgasm. One night, I think I came ten times.  <br>" +
                '<div class="tex8px"><br></div>' +
                ' But I still hated them. My ass was on fire, despite the lube… And they treated me like some kind of toy. ',
            );
          }
          text(' ');
          if (t.ran === 2) {
            html(
              "After becoming the mistress of the prison camp's captain, oh, calling it being a mistress is a bit too glorified perhaps. No, I was his toy. I was his fuck-doll. Anyway, it changed things. For the better. And for the worse.  <br>" +
                '<div class="tex8px"><br></div>' +
                ' He actually had this timely tradition that I was forced to partake in. The clock rang at 6 a.m, every morning, signaling that I should climb up to his bed from the floor where I slept, and start licking his ball-sack. It could take hours, as he usually got up at eight, and it was an important and dominating part of my daily schedule. … I learned every crevasse, every part of the male organ during those years. I saw it in my dreams. I saw it when I closed my eyes… ',
            );
          }
          text(' ');
          if (t.ran === 3) {
            html(
              'Okay… Anyway… Here it goes. … The prison captain that used me as his fuck-toy had these strange kinks and punishments. He could correct the smallest of errors with an excessive use of punishments. But it was not "hard punishments" if you know what I mean. They were not painful… They were more… Sinister… More… corruptive.  <br>' +
                '<div class="tex8px"><br></div>' +
                ' Like if I didn’t take his cock down my throat properly ten times in a row, he could force me to walk around with a buttplug all day, or one of his anal hooks. … And if I didn’t get up at 6 a.m. sharp to clean his balls, he could force me to walk around naked all day outside with the other prisoners. Now imagine the shame. The humiliation. Completely painless, but very efficient.',
            );
          }
          text(' ');
          if (t.ran >= 4) {
            html(
              "Okay. You asked for it, Master. And this is very, very embarrassing… I've never told this to anyone. (Whisper) The captain, who used me as his personal slave for several years… I've probably told you about his kinks and ways he used to punish me. If not, I'll get back to that another day, Master.  <br>" +
                '<div class="tex8px"><br></div>' +
                " Anyway. Oh… I don’t know if I have the guts to tell you this but… One night, he… forced me to go down on… A Beryll Monkey. An Alpha male, who traded with the prison camp. The Ape's member was the size of my arm… No, even thicker. It would've killed me if he'd forced himself into by natural holes. It was even hard to get it into my mouth. But thankfully, the monkey came quickly, after five minutes. And the gush of semen… It was like a bottle of water. And it… Fuck… It tasted good… Like… The sap from a tree… No… Sorry, Master. I can't continue. ",
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text("I like it. It's calm, but still powerful. My cup of tea.");
          }
          text(' ');
          if (s.pfocus === 2) {
            text("It's okay, I guess. Music is music. I like most of it.");
          }
          text(' ');
          if (s.pfocus === 3) {
            text(
              'I can eat music like I eat… No… That was a bad joke. I like it. I like most music. Rock and metal are my favorite genres though.',
            );
          }
          text(' ');
          if (s.pfocus === 4) {
            text(
              'This music? Oh, I absolutely love it. I was secretly in love with old Earth rockstars when I was a kid. Roger Daltrey, Billie Joe Armstrong, and of course, Michale Graves, the saint. I still worship them! Haha!',
            );
          }
          text(' ');
          if (s.pfocus === 5) {
            text("It's sweet. I enjoy it. Not super much, but it's enough to make me happy.");
          }
          text(' ');
        } else {
          text(" I love all music, especially what you turn on. You're my music God, Master. ");
        }
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (t.girly === 11) {
      text('   ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.willy <= 19) {
            text("You've thrown a great party. I love it. Thanks for this.");
          } else {
            text(" It's okay, I guess. But I need to stay focused. ");
            if (s.action5 === true) {
              text("But I'll not touch those drugs. Sorry.");
            }
          }
          text(' ');
        }
        text(' ');
        if (t.ran9 === 2) {
          text(
            "It's always good putting your mind on other things, even if I have a focus in my life. I don’t want to be too distracted by worldly matters. ",
          );
          if (t.willy <= 5) {
            text('Oh, and my main focus is serving you, of course…');
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text('Ehm… No, not at all, in fact, it turns me on. Seeing her crawling around, all wet and juicy…');
          } else {
            if (t.willy >= 6) {
              text("It's really not something she should have to endure. What kind of person are you?");
            } else {
              text(
                "It's our duties as slaves, Sir. Working… With… chores… acting like sex toys. I'm perfectly fine with it.",
              );
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text(
              'Oh… (long pause) I… I wish I was in her place. Just the thought on getting abused like that turns me on.',
            );
          } else {
            if (t.willy >= 6) {
              text('I don’t like it, okay? This is just the kind of shit our beloved Spheremasters are doing. ');
            } else {
              text("I have… no opinion about it. It's her duty, I'd say…");
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          text(' ');
          if (t.willy >= 5) {
            text(
              "Ehm… Okay… Interesting… Let's see… Oh. Are you familiar with The Procoms Gazette? A newspaper that went down five years ago? They were anti-sphere, and they documented the number of forced sex slaves that were annually taken to the Mastersphere. Did you know that the Spheremasters, who are, what? 150 men? Keep a stable of over 2000 young girls up there? All the time? ",
            );
            if (t.sadista <= 39) {
              text("It's insane.");
            } else {
              text('… The thought actually turns me on…');
            }
          } else {
            text('I am not interesting at all, Sir. My old life is… gone. Let me massage you, okay? Come… Sit… ');
            t.ariamass = true;
          }
          text(' ');
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.willy >= 5) {
            text('Ehm, okay… ');
            if (s.pfocus === 3) {
              text('Wait, this is Albert One… My favorite… Yeah.');
            }
            text(
              ' Anyway, where were we? Oh, something interesting. Did I tell you that we bagged Spheremaster Wampar Dolme when we attacked the sphere? He was known as Master of the Whip among the other slave girls. They feared him. But some even admired him. He could make a vanilla girl cum 20 times in one night with that cane. ',
            );
            if (t.sadista <= 39) {
              text('Despicable man. Degrading all those young girls like that… Just throwing away their dignity.');
            } else {
              text("I almost wish he'd had a go on my little butt before we killed him…");
            }
          } else {
            text(
              'Ehm, interesting? I am of no interest at all. Just a simple girl who got a little carried away with all that freedom fighting stuff. I have to apologize for my childishness.',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text("Ehm… Old-man music? It's okay, as long as it's playing in the background.");
          }
          text(' ');
          if (s.pfocus === 2) {
            text("Oh… This? Nah, just something those mindless IC kids listen to. There's no soul in it.");
          }
          text(' ');
          if (s.pfocus === 3) {
            text(
              'I definitely love this. 80s music were so Rad back when we escaped. New Eden music, as we called it. New Eden had just won the war and everything, so NE stuff were the shit.',
            );
          }
          text(' ');
          if (s.pfocus === 4) {
            text("Ehm, rock music? It doesn’t disturb me but… It's nothing I'd normally listen to.");
          }
          text(' ');
          if (s.pfocus === 5) {
            text(
              'Oh… This is great. Clean, hard trance. Reminds me of all those parties we had out in Celior. Good old days.',
            );
          }
          text(' ');
        } else {
          text(" This? Did you pick it? Ah. Well, it's great. I love it, Master! You have the exact same taste as I. ");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 12) {
      text('  ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          if (s.pfocus === 5) {
            text(
              "Hey, I… It's too loud. This music makes my soul burn… Sorry… I… I don’t know how long I'll stand this.",
            );
          } else {
            text("I'm doing alright. ");
            if (t.willy >= 10) {
              text("I am not a party girl, really, but I'll manage. Don’t worry about me.");
            } else {
              text("I'm very happy to be here as a participant. I know that slaves are not always that fortunate.");
            }
            text(' ');
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          text('I am not a party girl. Not at all. ');
          if (t.willy >= 20) {
            text('Next time, I will do better as a servant.');
          } else {
            text('But… I am very happy for the invite, Master.');
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text(
              "Ehm, no… She's only doing her duty. That is the truest virtue of a slave. Serving with her body. Letting it be ravaged by her Master, and his friends.",
            );
          } else {
            if (t.willy >= 6) {
              text('I find it rather appalling, but I guess… She signed up for it. Or at least I hope so.');
            } else {
              text('Ehm… No. She is bound by duty. And serves you dutifully. (Fake smile)');
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text(
              'Not at all, Master. Her cries and moans, and the sight of her sweaty body crawling around like that add a great atmosphere to your party, Master.',
            );
          } else {
            if (t.willy >= 6) {
              text('If you… Want an honest answer. I feel sorry for her. ');
              show(t.fuckgirl, '_fuckgirl');
              text(" especially. She's too kind to have to go through all this.");
            } else {
              text('Oh… Well, I have no say in the matter (fake smile). It could be my turn tomorrow.');
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          text(' ');
          if (t.willy >= 5) {
            text("Oh… Ehm, I have nothing that's worth mentioning, really. ");
            if (t.daysa <= 4) {
              text("I just arrived here and… I don’t know what's appropriate to talk about.");
            }
            html(
              ' However, there is one thing, not concerning me, that I could tell you. <br><div class="tex8px"><br>' +
                '</div>' +
                " Did you know that Chancellor Mordecai once visited my father's store? I was about 12 years old then, and I still remember how his followers looked like the swirling water coming from a breached dam as they entered our house. <br>" +
                '<div class="tex8px"><br></div>' +
                ' It was one of the last times our Chancellor visited Raana before his rumored sickness. But still, he was over 160 years old when I saw him, and he even patted my head and told my father that he had a beautiful daughter. It was a very strong experience.    ',
            );
          } else {
            text(
              'I have nothing interesting to say. All I have to offer you is my body and my service. Explore that tonight, if you wish, Master.',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.willy >= 5) {
            text(' ');
            if (t.daysa <= 4) {
              text(
                "Oh… Sir… Well, yes, it's probably good to get to know each other. Even if I don’t like doing so with all this chaotic music around us.",
              );
            } else {
              text(
                'Oh, ehm… I don’t know what to say really. And my head is hurting badly form this loud music, making it hard to focus.',
              );
            }
            html(
              ' Sorry for sounding ungrateful. Know that I\'m not. <br><div class="tex8px"><br></div>' +
                ' Anyway, Sir, I… I could tell you about my most difficult trauma. Have you heard about the Rother incident? When a large charuck entered Ikaanos over the Red River, through a broken part of the southern wall, straight through the Rother Tavern? You probably have. I think it was in the year 2482, in July.  <br>' +
                '<div class="tex8px"><br></div>' +
                " That beast stormed right through Raikan, and even passed the street outside my father's shop. It was enormous. 150 feet long, and it killed over 50 Raikans that day, including one of my best friends, Hinata, right in front of my eyes.  <br>" +
                '<div class="tex8px"><br></div>' +
                ' Sorry, perhaps wrong situation to talk about something to terrible. I am sorry.   ',
            );
          } else {
            text(
              "Oh, this simple slave has nothing interesting to say. Please, do tell me something instead. You are the most interesting person in Ikaanos. Ikaanos' finest. You are my ruler, and a certain Chancellor one day.",
            );
          }
          text(' ');
        }
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text('I am not really a party girl, and I don’t like this music.');
          }
          text(' ');
          if (s.pfocus === 2) {
            text('I do not like. Not at all. I prefer Raikan music. Flutes, the biwa, some quiet bells. Much better.');
          }
          text(' ');
          if (s.pfocus === 3) {
            text(
              "No, this is awful. I can't understand why anyone created this in the first place. Good music is Raikan music. The biwa, the flute. That's enough. No singing necessary.",
            );
          }
          text(' ');
          if (s.pfocus === 4) {
            text('Why? This? No, I don’t like it. Sorry. I prefer only Raikan music.');
          }
          text(' ');
          if (s.pfocus === 5) {
            text(
              'This music? It burns. It makes my entire body shiver. Please, the spirits are crying. I don’t know why this horrible thing exists.',
            );
          }
          text(' ');
        } else {
          text(' Of course, I love this, Master (fake smile). Your choice is always the best.  ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 14) {
      text('  ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          text("Well, ehm, I guess I'm fine thanks. Not the first time I'm partying in this house, haha…");
        }
        text(' ');
        if (t.ran9 === 2) {
          text(
            "Oh, thanks for asking. Well, I'm doing good. I'm used to this, you know. Your brother was… a real party thrower. ",
          );
          if (s.broway >= 30) {
            text('With me as the entertainment…');
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text(
              'Not at all… In fact, I see her as the lucky one. Getting to… Serve with all her feminine features like that… Wow…',
            );
          } else {
            if (t.willy >= 6) {
              text("Well… It's a bit disturbing to be honest. But I guess she's doing it on her own free will…");
            } else {
              text('Oh… No… (Fake smile) It is her duty. I have no say in that matter.');
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text(
              "Not at all. I love watching her. That is… a slave's main chore in her Master's household. Perfectly natural.",
            );
          } else {
            if (t.willy >= 6) {
              text(
                'Ehm… The constant moans and yelps are a bit distracting but what am I to have an opition, right? (fake smile)',
              );
            } else {
              text("It is a slave's duty, and I'm perfectly fine with it. No need to worry about me, Sir.");
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          text('  ');
          if (t.willy >= 5) {
            text(' ');
            if (s.broway <= 19) {
              text(
                "Something interesting? Oh, I know. Maybe I've shown you this before… Look over here, on that wooden beam up there. Your brother and I made our initials there on my sixteenth birthday. We had such a party… Inviting all my friends… It was a real blast!",
              );
            }
            text(' ');
            if (s.broway >= 20 && s.broway <= 29) {
              html(
                'Something interesting… Okay… (blush) I don’t know really… You wanna know what happened to all the older girls who were sold by Mrs. Ardbegger? <br>' +
                  '<div class="tex8px"><br></div>' +
                  ' Andrea, Julia and little Amie ended up at the Mastersphere. Never heard from them again. Probably working as pleasure slaves there now. <br>' +
                  '<div class="tex8px"><br></div>' +
                  " Poor Luna was sold to this sadistic nobleman in Bellemme territory. She was so small… I hope she's able to handle it… <br>" +
                  '<div class="tex8px"><br></div>' +
                  " Rebecca, June, Lisa and Terry were all sent to the slave auction in Crystal Heights. I have some contact with June and Lisa at Redhaven Market, when I shop for groceries sometimes. They are okay. Rebecca is a… floor crawler at Furry's since three years back… Disgusting. She's probably tasted all men in Westside and Redhaven by now… <br>" +
                  '<div class="tex8px"><br></div>' +
                  " And little Rosie. Poor girl. Personal fuck-toy to Mr. Furry himself. You can probably spot her there if you're a regular customer, always in Mr. Furry's shadow, or down underneath his desk. ",
              );
            }
            text(' ');
            if (s.broway >= 30) {
              html(
                ' Hmm… Something interesting… What would that be? <br><div class="tex8px"><br></div>' +
                  ' That your brother probably landed over 10,000 lashes over my butt? That he kept a record on how much semen he gave me? You wanna hear about the grueling exercises he made me go through to train my body\'s "feminine" parts? I only have stories like that to tell you, and I guess they are of little interest. <br>' +
                  '<div class="tex8px"><br></div> Sorry, Sir…   ',
              );
            }
            text(' ');
          } else {
            text(
              "Something interesting? Well, I don’t know, dear Master… I am just a simple girl. The only thing that's of interest is my wet pussy and eager mouth once this party is over.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran9 === 2) {
          text(' ');
          if (t.willy >= 5) {
            text(' ');
            if (s.broway <= 19) {
              html(
                "Hmm… Oh… Did I tell you about me and your brother's time capsule? I don’t remember where he buried it, but there's a copper cylinder somewhere in here, or out in the yard, with drawings, letters and other stuff that we included. I had just gotten here and he said that we should open it on my 25th birthday, ten years from then. <br>" +
                  '<div class="tex8px"><br></div> Would be so interesting to read those letters again… ',
              );
            }
            text(' ');
            if (s.broway >= 20 && s.broway <= 29) {
              html(
                'Hmm… Okay, Sir… Let me think… You probably want to hear about your brother, and not about me. I shared my most important years together with him so… We are kinda fused. <br>' +
                  '<div class="tex8px"><br></div>' +
                  ' Anyway, did you know that your brother had something that you could call a wife? For a short period. She, ehm, came here a couple of times when I was around 15, I think, and she didn’t look very pleased. Mr. ',
              );
              show(s.pcLastName, '$pcLastName');
              html(
                ' suggested that she was kicked out after spending too much of his hard-earned dollars.  <br>' +
                  '<div class="tex8px"><br></div>' +
                  ' According to Sara, they were only married for a year, and… Sara also said she was a real bitch, treating her awfully bad. But again, this was all before my time here in this household. ',
              );
            }
            text(' ');
            if (s.broway >= 30) {
              html(
                'I… I don’t remember much about my years before your brother, he made sure to make most of my past a blank slate, so that I could focus on servicing him instead of my own… emotional development, as he used called it. <br>' +
                  '<div class="tex8px"><br></div>' +
                  ' I do remember something… strange from the time between your brother and you, Mr. ',
              );
              show(s.pcLastName, '$pcLastName');
              html(
                ". When I lived in Marston Swamps. There's something strange going on down there. In the foggy waters where the trees are particularly thick; in half-sunken ruins that not even Skyguard ventures into. I saw… rituals, hooded men… I heard strange voices and chants…  <br>" +
                  '<div class="tex8px"><br></div>' +
                  " I was… close to death, however, so I might've hallucinated some of it. But it was too real to be just my own imagination. Feels strange knowing such… things are happening just outside our doorstep. Marston Swamps is only like… 700 yards from here. ",
              );
            }
            text(' ');
          } else {
            text(
              "Oh… That's… Wow, I'm not used to getting questions like that. Well… I have… I have thought about you all day. I'm ready to serve you on a more personal level tonight or tomorrow. Just say the word, Master.",
            );
          }
          text(' ');
        }
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text(
              "Oh, this? Not my cup of coffee. But I'm not suffering… So, please, don’t change it just because it's not my style.",
            );
          }
          text(' ');
          if (s.pfocus === 2) {
            text('I absolutely hate it… And… Oh, sorry, didn’t mean to sound so frank. Sorry. But now you know…');
          }
          text(' ');
          if (s.pfocus === 3) {
            text(
              "This? Oh, I like the rock stuff from that era, like Alone or Europe… But not this pop-stuff playing right now. I… I don’t hate it, but it's not my style really.",
            );
          }
          text(' ');
          if (s.pfocus === 4) {
            text(
              'I love this… Rock is my favorite genre. Always has been. Mrs. Keenan loved Misfits, Green… something, and Haracha. She taught us to appreciate real music.',
            );
          }
          text(' ');
          if (s.pfocus === 5) {
            text('Oh this? Absolutely love it. I feel it in my soul! Woho! Almost erotic!');
          }
          text(' ');
        } else {
          text(
            " This music is the best. You and your brother's taste were almost the same. I'm a very fortunate slave, in that way. ",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 13) {
      text('  ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          html(
            " Oh, something interesting. I do believe that you and I, Master, don't always share the same concept of what's interesting. But here's something I know a lot about that you might benefit from knowing. <br>" +
              '<br>' +
              ' Did you know there is a reason women hate the taste of cum – I mean, a real, biological reason, based in evolution? <br>' +
              '<br>' +
              ' It’s pretty simple, if you think about it… Imagine a million years ago on Earth: A man is born with cum that tastes like vanilla cream. Girls line up to suck him off. Obviously, he enjoys himself until the day he dies – but there’s a problem. <br>' +
              '<br>' +
              ' He never puts any of that cum where biology intended for it to go: up into one of those girls’ wombs, because they were all too busy swallowing it. So, those magical genes that make cum taste great die out with our happy man. <br>' +
              '<br>' +
              ' Your ancestors, on the other hand: They made nasty, bitter cum that nobody was willing to swallow. That meant they ended up pumping it into the wombs of their women, who gave birth to little boys with nasty, bitter cum. <br>' +
              '<br>' +
              ' Your cum has been distilled across the millennia through natural selection to be the worst stuff any girl could ever imagine swallowing. Think about that the next time you make ',
          );
          if (t.pleasure >= 1) {
            show(t.fuckgirl, '_fuckgirl');
          } else {
            text('another girl');
          }
          text(' suck you off and tells you how much she likes it. ');
        }
        text(' ');
        if (t.ran9 === 2) {
          html(
            " Hmm… What am I familiar with that you'd find interesting… Oh, did you know about this? That among many lower animals on Earth, the female orgasm is essential to the reproductive process: It triggers the release of eggs into the womb, for example, or prepares the lining of the uterus to receive a zygote. <br>" +
              '<br>' +
              ' However, among humans, there is no direct correlation between the female orgasm and reproduction. There is a theory that states this is because women are more attracted to, and are therefore more likely to mate with, men who make the effort to give them sexual pleasure outside of the reproductive process. <br>' +
              '<br>' +
              ' The men take the time and the effort to learn how to properly pleasure a woman are also the men who are likely to stay committed to their partners and offspring – and therefore help to ensure their genes are promulgated to future generations. <br>' +
              '<br>' +
              ' In short, your value as a man – biologically speaking – is almost entirely a function of your ability to provide orgasms for women. I bet you never thought of that before, Master. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 >= 1) {
          if (t.sadista >= 50) {
            text("I… I guess… It's her duty and… I… Fully accept that.");
          } else {
            if (t.willy >= 6) {
              text(
                "Master… I have to be frank. I really dislike the sight of this. I'm happy I'm not in her position right now, but it doesn’t look good for me… belonging to a household who uses girls like this.",
              );
            } else {
              text(
                'I… I have no say in the matter. I will not comment on her presence here tonight. You… probably already know what I think about it, Master.',
              );
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          text(
            " It's a bit loud I guess, but I'm… trying to enjoy myself. Even if my time could be spent in better ways, of course. ",
          );
        }
        text(' ');
        if (t.ran9 === 2) {
          text(
            "Oh, well… I have nothing against parties. I used to do it all the time when I was younger. Now, I prefer to spend my time on more important matters. But… I'm fine, and glad that you've invited me.",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 500) {
          text(' ');
          if (s.pfocus === 1) {
            text('xx');
          }
          text(' ');
          if (s.pfocus === 2) {
            text('xx');
          }
          text(' ');
          if (s.pfocus === 3) {
            text('xx');
          }
          text(' ');
          if (s.pfocus === 4) {
            text('xx');
          }
          text(' ');
          if (s.pfocus === 5) {
            text('xx');
          }
          text(' ');
        } else {
          text(
            ' What is there to say? I respect… and appreciate your choice of music. I can always learn to love something - even if it feels disharmonic for the moment. ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 15) {
      text('   ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          text("Haha. What? Oh, yeah, I'm fine. Parties are kinda my middle name.");
        }
        text(' ');
        if (t.ran9 === 2) {
          text("It's great. Thanks! Nothing to complain about. How are you doing? Oh. Nice to hear that.");
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text("You asking me that? Eliana Nichols from Furry's tavern? Haha, you're funny.");
          } else {
            if (t.willy >= 6) {
              text(
                "Ehm, I guess I'm kinda used to it, but it doesn’t add anything for me, if you know what I'm saying.",
              );
            } else {
              text(
                "They're doing their duties. I should know, coming from years of serving customers at Furry's. Let them continue!",
              );
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text(
              "Haha, you're so cute, honey. Watching their little asses crawling around down there feels both natural and relaxing, in a strange way. Let it continue. Doesn’t bother me at all.",
            );
          } else {
            if (t.willy >= 6) {
              text('I\'m not "technically" offended but it doesn’t help against all my bad memories, okay?');
            } else {
              text("I have nothing to say about that, Sir. It's your choice of entertainment. I'm fine with it.");
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          text(' ');
          if (t.willy >= 5) {
            text('Haha, something interesting? Okay… hm....');
          } else {
            text('Oh, of course, Master. Something not sexual? Okay. Let me think…');
          }
          html(
            '<br><br>' +
              " Oh, how much do you know about Iona Farley? Mr. Furry's sweetheart? The girl who ran away with his $500,000?  <br>" +
              '<br>' +
              ' It was before my time. With at least five years. But he\'s stilled pissed about it. Furry hates everything that reminds him of Irish girls. Haha, you can imagine the hardships "Irish Jenny\'s" had to endure. <br>' +
              '<br>' +
              " Anyway, Mrs. Iona Farley married Furry when she was 19. A sweet, redhaired girl, slim, tall, looking like something from an old Earthian fashion magazine. He was absolutely spellbound by that girl, leaving many of his duties to others. They traveled to Lake City, New Tokyo. He was gone for months. Didn’t matter that Mr. Furry's guardians took large chunks of cash from his pockets. He had Iona. <br>" +
              '<br>' +
              " Then one day, she was gone. She left a note telling that she'd taken an \"indemnity\" for what Furry did to her older sister a few years earlier. So, not only was Mr. Furry scammed and fooled – it was also a revenge. It was… personal. That's why he's still mad about it.   ",
          );
        }
        text(' ');
        if (t.ran9 === 2) {
          html(
            ' Hmm… What possibly could little Miss Nichols have to share with you? Haha. Oh, I know. Did I tell you the details about Mr. Furry? <br>' +
              '<br>' +
              " He's 55 or 56 I guess. Started Furry's Tavern some 22 years ago. Took it over after Michael's Taproom, an old English pub that dated back to… I don’t know, might be before The Severance even. <br>" +
              '<br>' +
              ' Real name\'s Philomon Ackley. But he hates that. So… Why is he called Furry? Guess! … Because of his hairy arms? One could imagine. Haha. No, it\'s actually from his associate, who died right after they started business. His name was… Joe… Johnny something, Yeah, Joe Furor. He was known as "Furry Man" by his closest friends. The tavern quickly became known as Furry\'s Tavern, and when the "Furry Man" died, Philomon took that name for himself, as he hated "Mr. Ackley" – or "Mr. Icky", as the old floor crawlers calls him. Haha. Not a lot of people know that story. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text('This music? I kinda like it I guess. Sounds very Earthian.');
          }
          text(' ');
          if (s.pfocus === 2) {
            text("Modern music's not for me, but I've listened to worse. Haha.");
          }
          text(' ');
          if (s.pfocus === 3) {
            text(
              "Oh, I love this. Isn't that Silent Circle? It's Rosita's favorite band. We used to play them a lot after work at Furry's. Haha. Sweet memories.",
            );
          }
          text(' ');
          if (s.pfocus === 4) {
            text("Rock n' Roll! Yeah, I like it. Not my favorite but far from unmanageable. Haha.");
          }
          text(' ');
          if (s.pfocus === 5) {
            text("It's nice. Makes me wanna dance all night. Haha! ");
          }
          text(' ');
        } else {
          text(" Oh, my favorite music is whatever music you're playing, Sir.  ");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 16) {
      text('   ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          text(
            "I guess it's okay! I'm always up for a little fun. Didn’t have much of that down in Stokke Hills. Aimee usually works 14-16 hours per day so partying is very rarely on her schedule!",
          );
        }
        text(' ');
        if (t.ran9 === 2) {
          text("Woho! This is great! Thanks for inviting me. Although, I'd be very mad if you didn’t!");
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 >= 1) {
          if (t.sadista >= 50) {
            text(
              "No, no, not at all. It feels natural. And this comes from a girl who's been invited to the same halls of depravity herself. By a very special, awesome Master.",
            );
          } else {
            if (t.willy >= 6) {
              text("It doesn’t disturb me but… It's kinda odd. Nothing I'm used to.");
            } else {
              text("She's doing her duty as her Master's fucktoy. I see nothing… wrong with it.");
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          html(
            "Entertain you? Oh, so I'm the one running this party, entertain everyone else? Haha, well, okay, let me try. <br>" +
              '<br>' +
              " You know Bud Walton, right? He's a friend of yours? A real friend? I've seen him many times down in Stokke Hills together with another group of men. That was long before you came into the picture, a couple of years ago maybe. <br>" +
              '<br>' +
              ' I think he has a past as a raider-wannabe or something because he walked around with this big rifle of his, dressed in leather armor and a red scarf. I dunno what he was up to but it kinda looked like he pretended to be a raider – the same goes for his buddies. They were too cleanshaven to be real bandits, and too pansy-faced to be scavvies. Maybe you should ask him what he was up to, haha! ',
          );
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.willy >= 5) {
            html(
              "Interesting? Okay, yeah, then you're talking to the right girl! <br><br>" +
                " Did you know that wrool cats can weigh up to 200 pounds? The big male ones? BUT, and this is what's so special about it, they city-dwelling cats never grow that big. It's like they're able to adapt their own size or something, to better suit what environment they're living in. I got that from a book! ",
            );
          } else {
            text(
              "Interesting? The only thing that's interesting is how you want to take your slave tonight. Hmm? All my holes are ready for you, Master, just say the word. I have nothing personal to offer a great man like you, other than my young, tight body.",
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 1) {
          text(' ');
          if (s.pfocus === 1) {
            text(
              "This? Hmm… It's kinda old-people music I'd say, nothing I fancy very much. Not that it'll kill my evening. Don’t get me wrong, Sir.",
            );
          }
          text(' ');
          if (s.pfocus === 2) {
            text('Hmm. This? Pretty okay! I like some songs.');
          }
          text(' ');
          if (s.pfocus === 3) {
            text(
              "Oh, I absolutely love this kinda music. Aimee had an old ranrix player, you know, those with millennium batteries? We must've played Kim Wilde a thousand times during those endless renovation nights in our store.",
            );
          }
          text(' ');
          if (s.pfocus === 4) {
            text("Oh, this? It's a bit… hard to grasp but I still like some of it. Especially the classic hits.");
          }
          text(' ');
          if (s.pfocus === 5) {
            text(
              "Oh, ehm, I like the beat. Great party music! Nothing I listen to otherwise but it's perfect for this occasion. Good pick, Sir!",
            );
          }
          text(' ');
        } else {
          text(
            ' I love whatever music you like, Master. I don’t want to listen to anything you deem unfit for me, or yourself.  ',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.girly === 17) {
      text('   ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          text('I like parties. Maybe this isn’t… Em-city standards but still. A good attempt at throwing something.');
        }
        text(' ');
        if (t.ran9 === 2) {
          text(
            '"The party" or "partying"? That\'s very important because they would produce two completely different answers. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 >= 1) {
          if (t.sadista >= 50) {
            text("Not at all. It's her duty.");
          } else {
            if (t.willy >= 6) {
              text('Yes, actually, the smacking sounds are a bit disturbing. ');
            } else {
              text("Absolutely not, Master. I guess she deserves it. Because she's here by your command.");
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 >= 1) {
          text(
            ' Entertaining? What do you mean? … Maybe a comparsion between this and the last party I was at over in Em-city might be funny. Here, we\'re a "respectable" number of people, with refreshments and everything. ',
          );
          if (t.willy <= 9) {
            text('And I love it (fake smile)!');
          }
          html(
            '<br><br>' +
              " A couple of days before I first laid my eyes on you, me and Farah had been to a large party over at Emerald Beach, with over 200 people – every kid that matters in Ikaanos was there. You probably heard us – ten kilowatts of bass thumping over the Irendorian bay. A Spheremaster actually shut us down eventually, during the early morning hours. It was so rad. You'd never be able to… Ehm, Redhaven would never be able to compete against that.",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.res === 3) {
        text(" I only like Leslie Winnipeg. That's the girl people of my status should listen to. ");
      }
      text('  ');
    }
    text(' ');
    if (t.girly === 99) {
      text('   ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran9 === 2) {
          text('xx');
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text('xx');
          } else {
            if (t.willy >= 6) {
              text('xx');
            } else {
              text('xx');
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text('xx');
          } else {
            if (t.willy >= 6) {
              text('xx');
            } else {
              text('xx');
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          text(' ');
          if (t.willy >= 5) {
            text('xx');
          } else {
            text('xx');
          }
          text(' ');
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.willy >= 5) {
            text('xx');
          } else {
            text('xx');
          }
          text(' ');
        }
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text('country');
          }
          text(' ');
          if (s.pfocus === 2) {
            text('modern');
          }
          text(' ');
          if (s.pfocus === 3) {
            text('eighties');
          }
          text(' ');
          if (s.pfocus === 4) {
            text('rock');
          }
          text(' ');
          if (s.pfocus === 5) {
            text('psytrance');
          }
          text(' ');
        } else {
          text(' cccc ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
  }
  text(' ');
  if (t.firstdine === true) {
    text(' ');
    t.ran9 = random(1, 3);
    text(' ');
    if (t.will >= 10 && t.malove >= 10 && t.scare <= 1) {
      text(' ');
      if (t.girlids === 1) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text("Oh. This is… Nice. Sorry if I'm acting a bit odd. I'm so nervous. A new place and all.");
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Oh, I didn’t expect this from my new Master. … I come from a very special household that I thought was a one of a kind. Mr. Robert's.",
            );
          }
          text(' ');
          if (t.ran9 === 3) {
            text(
              "This all looks fantastic. (Nervous laughter) Maybe I could get used to living here after all. … Not that I'm not already super grateful or anything.",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text('Thank you for this. You know how I love private dinners.');
          }
          text(' ');
          if (t.ran9 === 2) {
            text('Wow, I really appreciate this, dad… I mean, sorry, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(' (blush).');
          }
          text(' ');
          if (t.ran9 === 3) {
            text('Wow, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(
              ". You didn’t have to do all this. I'm just a simple little Scandie girl (nervous giggle). But I do appreciate it.",
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 2) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text("Where's the chow? And please, ");
            if (s.pfocus === 1) {
              text(
                "Turn on the lights and put these candles out. No need to make me feel like a fucking princess. Okay? You know where I'm from.",
              );
            } else {
              text(
                "we could have this dinner in the kitchen, or on the fucking floor. I'm raider, I don’t sit at tables. Haha!",
              );
            }
          }
          text(' ');
          if (t.ran9 === 2) {
            if (s.pfocus === 1) {
              text(
                "Oh, nice. Dinner. But no need for this fancy shit. Okay? If you're gonna arouse a bandit, ehm, sorry, an ex-bandit, you have to do better. Or worse. Haha!",
              );
            } else {
              text(
                "Nice… Real food for a change. Those Kymanto fuckers fucking starved me. For weeks. That's why I'm so scrawny-looking. I used to be much more healthier before they took me.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 3) {
            text(
              "Are you trying to impress me? Well, don’t, okay? I don’t respond well to this shit. Just give me a room, some food and hope that'll not kill you in your sleep. Hehe, only kidding. … Or am I?",
            );
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text("Nice, finally, something good to eat. I'm starving.");
          }
          text(' ');
          if (t.ran9 === 2) {
            text('Wow. Okay, you did all this for a simple raider girl like me? How cute (fake smile).');
          }
          text(' ');
          if (t.ran9 === 3) {
            text("Okay. I want a second round. I'm starving. ");
            if (s.pfocus === 1) {
              text('And put these candles out. I don’t like when people try to impress me. ');
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 3) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 >= 1) {
            if (s.pfocus === 1) {
              text(
                "This is so nice. And the food. I love it. And the candles. I'm sorry, but I'm not used to this. Not yet. You'll eventually get to know men and become… familiar with my background. ",
              );
            } else {
              text(
                "You didn’t have to do all this for your new slave. I'm a simple servant. I've been a sex slave for most of my life. No need for this, Master.",
              );
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text(
              "So nice of you. This is one of my favorite dinners. Wonderful. And it's good that you didn’t spend too much money on expensive wine. Our household needs the cash.",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              'Mmh… Delicious. Wonderful. Thanks for this. And a simple drink. Nothing fancy that costs a fortune. Just how I want it.',
            );
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text("I'll light some more candles. This is so romantic. Thanks, Master.");
            } else {
              text("Oh, I love this food. And I'm so happy that you did this for me.");
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 4) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            if (s.pfocus === 1) {
              text(
                "Wow… Candles. Nice. And the food seems okay. This reminds me of a restaurant in New Eden. You've done good. And I'm looking forward to getting to know you better, Sir.",
              );
            } else {
              text('This is great. And I like the smell of the food. I really do. Nice initiative.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "You're really trying to impress your new friend? Haha. Hey, thanks again for saving me from those brutes. The wounds are healing up nicely.",
            );
          }
          text(' ');
          if (t.ran9 === 3) {
            text('You didn’t have to do all this. For a simple girl like me. … I think I could get used to all this.');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text('Another great dinner… Thanks. This Davidian girl is gaining weight!');
          }
          text(' ');
          if (t.ran9 === 2) {
            text('Loved the food. Great job, ');
            show(s.pcFirstName, '$pcFirstName');
            text(
              ". Always nice having a talk with you. We're obviously both into business and there's so much to share.",
            );
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text(
                'This is so fancy. I love the candles. Hey… Those are molded in New Eden. Look. Look at the signature. I thought I recognized them.',
              );
            } else {
              text('Nice. A simple dinner in a friendly home. What could be better…');
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 5) {
        text('  ');
        if (t.days <= 3) {
          text(' I am so confused right now… I don’t know what to say… I feel so… strangely powerful. ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text('Thanks for this, Mast… I mean, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(". You've made me so strong… I don’t know how to act properly. Haha sorry…");
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "I'm so grateful for this, and for the powerful woman you've turned me into. Oh, and I love the food. ",
            );
            if (s.action1 === true) {
              text("It's never wrong with a good piece of meat (giggle).");
            }
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text(
                'Wow… This was fantastic. So delicious. Thanks again for making me feel better about myself. I am not the weak girl I once was. The Devious years are over.',
              );
            } else {
              text('This was delicious. Thanks. Thanks for everything. I owe you so much.');
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 6) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            if (s.pfocus === 1) {
              text(
                "Wow, this was pretty nice. I guess you're trying to impress your new girlfriend, right? Not that… I am… I didn’t mean it like that. Sorry.",
              );
            } else {
              text(
                "Thank you for this. Although it doesn’t compare to a nice diner or a fancy restaurant. Oh, sorry… I speak too frankly. I've still not adjusted myself to all the new stuff here. I should know my place.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Wow. I'm stuffed. Still not used to eating this much. Those Laundry guys only gave me cabbage and some tasteless fish. Eeew… ",
            );
          }
          text(' ');
          if (t.ran9 === 3) {
            text("I loved this. Thank you. Still feels a bit odd sitting here, after all I've gone through lately.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text('Mmh… Delicious. ');
            if (t.noalc === true) {
              text("Too bad there's no real drinks though. A beer at least.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text("This was perfectly fine for this little girl. Now I don’t have to go to bed feelin' hungry. ");
            if (t.noalc === true) {
              text("Too bad I have to do it sober, though. Hehe. But I get it. You're a bit low on cash.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text("This was fancy. You do know how to impress a girl. And I'm not easy to impress! ");
              if (t.noalc === true) {
                text("One big downer, though. No freaking drinks. Come on, that would've MADE this evening.");
              }
              text(' ');
            } else {
              text("Wow, I've had too much. I'm feeling a bit sleepy. ");
              if (t.noalc === true) {
                text("Probably because I'm too sober.");
              }
              text(' ');
              if (t.servants >= 1) {
                html('<br><div class="tex8px"><br></div>Hey, ');
                show(t.servegirl, '_servegirl');
                text(', give me a glass of water, please. ');
              }
              text(' ');
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 7) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            if (s.pfocus === 1) {
              text('News ALERT! Redhaven Herald: Mr. ');
              show(s.pcLastName, '$pcLastName');
              text(
                ' shocks the neighborhood with a fancy dinner. Haha, sorry, just kidding. This was great, thanks. Sorry for being a nerd.',
              );
            } else {
              text(
                'This was a quaint little twosome. Thanks for this. And I loved the food by the way. Beats those cans I used to eat at my old paratment.',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text('Delicious. Are you trying to impress your brand new girl with a dinner? Haha. ');
            if (s.pfocus === 2) {
              text(
                "At least you could've lit some candles. No, sorry, I'm super grateful. For dealing with those goons and everything.",
              );
            }
          }
          text(' ');
          if (t.ran9 === 3) {
            text(
              'This was really nice. And I already owe you big time for dealing with those assholes in The Docks. Also, delicious food. ',
            );
            if (t.pleasure >= 1) {
              show(t.servegirl, '_servegirl');
              text(' was it? She did a great job.');
            }
            text(" I'm still new around here so I don’t know all the names yet.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text(
              "Wow. I'm stuffed. I'm gonna have to write a news report on this… Haha, sorry. I should stop with all these lame jokes.",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text('I loved this. And the food. Thanks.');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text(
                'I guess you figured that I love fancy dinners. At home or at restaurants. You really tried to make an effort here. Thanks!',
              );
            } else {
              text("Wow, I'm stuffed. I loved the food.");
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 8) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              "This is a good start. Even if I've lived in the jungles for a couple of years, I am a woman who likes class. Dinners are part of that (smile). Great good by the way.",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "This was so good. You're really trying to impress your new girl, hehe. It's bad we didn’t get one of those really nice wine bottles. But they're probably too expensive.",
            );
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text(
                "A fancy dinner for your new starlet. Haha, this was great. I'm impressed! Almost getting a little tipsy here too.",
              );
            } else {
              text(
                "This was a nice, simple dinner. We could've eaten this in the kitchen but I guess you wanted it to feel special. Thanks!",
              );
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text('Sorry that I didn’t eat it all. I don’t want to get too fat. ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Wow, I really shouldn’t be eating anymore. I'm too stuffed for my own good. And we don’t want this girl to become too fat.",
            );
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('Classy. Fancy. I love candles. Thanks for this.');
            } else {
              text(
                " Wow. I'm stuffed. Why are we sitting here, by the way? There's nothing special. We could've had this in the kitchen as we normally do.",
              );
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 9) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text('Nice hombre. Your new Latina must be fed properly. I have a lot of room to fill. Hahah…');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "This was nice. You're trying to make an effort. But you have to try much harder if you want to get in bed with me, okay, hombre? Haha! Just kidding with you. ",
            );
            if (t.malove <= 39) {
              text('You have zero chance.');
            }
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text(
                "A fancy dinner for your new Latina girl. I see you make effort to impress me. It's a good start. But you got work to do.",
              );
            } else {
              text(
                "Sorry, but this light troubles me. We should've had some candles and tablecloth. This looks like a servants' dinner. Sorry, hombre, but you gotta do better if you want to catch my attention.",
              );
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text("Okay, I've had like two rounds now. I'm stuffed. I think. ");
            if (t.servants >= 1) {
              html('<br><div class="tex8px"><br></div> Hey, ');
              show(t.servegirl, '_servegirl');
              text(', get your lazy cunt in here and give some more of this, okay?');
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text("It's strange. I've had two plates but I'm still hungry. Maybe I'm pregnant. Haha! ");
            if (t.servants >= 1) {
              html('<br><div class="tex8px"><br></div> Hey, ');
              show(t.servegirl, '_servegirl');
              text('! More food. And fill up this glass. Hurry. ');
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('Candles, good food, nice tablecloth. This Latina is happy.');
            } else {
              text("You could've made a better effort, hombre. Come on. At least the food was good.");
            }
            text(" I think I'm ready for a second round. ");
            if (t.servants >= 1) {
              html('<br><div class="tex8px"><br></div>');
              show(t.servegirl, '_servegirl');
              text('! Fill my plate. Move that ass!');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 10) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              "By all the Moons. This is too much. I just came from years of slavery and sexual abuse and now I'm sitting here… Wow… Thanks. I guess. Please correct me if I'm doing anything wrong.",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "I'm speechless. I'm used to a diet of cum and boiled rice. And now this? Oh… Sorry. That was inappropriate. The new girl still has to fix her manners. I'm not used to this.",
            );
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text("I… I don’t know what to say. So delicious. I never thought I'd be here a couple of months ago.");
            } else {
              text(
                'This was fantastic. And the food is heavenly. My evening meals used to be a load of cum from my old Master, not a plate of goodies like this. Thanks!',
              );
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            if (t.happ >= 60) {
              text("I'm so super thankful for this. My life's gotten way better since I came here. Wow… I'm stuffed.");
            } else {
              text('Thanks for this. Sure beats my old manjuice diet at that prison camp.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            if (t.happ >= 60) {
              text("I don’t know what to say. I'm eternally grateful for this. Thanks, Master. I owe you one. Again!");
            } else {
              text("This was fantastic. And I'm so stuffed. Thanks.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('Candles, fancy food, inside a mansion… Wow. ');
              if (t.happ <= 59) {
                text(
                  "Haha, that prison guard captain must've finally chocked me with his dick so that I ended up in heaven. Oh, sorry. Bad joke.",
                );
              } else {
                text(
                  "I went from a semen-covered sex slave to Ikaanos' luckiest girl. Who would've known just a few months ago. Poor Averil.",
                );
              }
            } else {
              text('Thank you, Sir, for this. A nice, stable dinner. Just what this old girl needed.');
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 11) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text('Oh, dear. This is a good start, I guess! Thanks. ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text('I don’t know what to say. Thanks, I guess. Mr… ');
            show(s.pcLastName, '$pcLastName');
            text(
              ' was it? I like this, but don’t expect anything. I have stuff I must do tonight, that we can talk about later perhaps.',
            );
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text(
                "Candles? A white table cloth? Are you trying to impress the new girl? Just because I'm of noble birth? You don’t have to, okay?",
              );
            } else {
              text(
                "I hope this is a tradition around here. I like it. But there's no need to impress me, okay? I don’t respond well to that. Don’t treat me like a noblewoman, even if I was born into that world.",
              );
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text('What a day this has been. ');
            if (t.malove >= 75) {
              text('This is awesome, dear. Just the two of us.');
            } else {
              text('Us alone? Again? Okay. ');
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            if (t.malove >= 70) {
              text('Oh, a nice little dinner for just the two of us? How wonderful. ');
            } else {
              if (s.trained <= 1) {
                text(
                  "Dinner. Great. Maybe we could do a training session when we're done? It's good keeping our bodies sharp. ",
                );
                t.ariaspec2 = true;
              } else {
                text("Nice having a wholesome dinner. It's been a full day. At least for you, haha…");
              }
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('Are you trying to impress someone? These candles are expensive. (Smile)');
            } else {
              text('Great. Food. Never go to bed hungry. That should be a number one rule for all Ikaanians.');
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 12) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              "You are most kind. Much better than Mr. Horbock. He only served us gruel and cooked lizard meat. I hope I'll impress you with my servitude, Mr. ",
            );
            show(s.pcLastName, '$pcLastName');
            text(', was it?');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Oh, nice. Sorry if I'm a bit nervous. New place and everything. It's been a troublesome couple of weeks since Mr. Horbock threw me out.",
            );
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('This is really fancy. You should not spoil your new slave like this (smile).');
            } else {
              text(
                "I'm really thankful for this. Maybe this new home will be like Heaven for me. And I mean to repay you, with my services.",
              );
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text('Oh, how kind of you to prepare all this, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(
              ". I am very thankful. Let me recite a Raikan poem later, when the dinner is served. Or, maybe next day. I think I'll just make a fool out of myself. ",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text('This is very kind of you. Let me entertain you with stories and small Raikan poems as we eat. ');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('One could almost believe that I was Mrs. ');
              show(s.pcLastName, '$pcLastName');
              text('. You sure know how to spoil your slaves, Sir.');
            } else {
              text(
                "I hope your day has been most fruitful, Sir. I know mine has. I've felt unusual happiness today, serving in your household.",
              );
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 13) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              'Oh, this is really… Nice. Nice of you to share a moment together you’re your new slave. So we can discuss things.',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text('You want me to pour you some water, Master? This is so nice. Making your new slave feel welcome.');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('I have to say I appreciate this, Master ');
              show(s.pcLastName, '$pcLastName');
              text('. I… I never thought my new Master would make a dinner like this for me.');
            } else {
              text(
                "This is nice and simple. Just… Perfect. Sorry if I'm acting a bit nervous. A new place and all. A lot have happened these past weeks. ",
              );
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text('Oh, some food. Just what I wanted. Thanks for inviting me to this sit-down, Master.');
          }
          text(' ');
          if (t.ran9 === 2) {
            text('I… I just have to say that I really appreciate this. Thanks, Master.');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('Lit candles… Wow, you are really trying to impress the doctor, are you? Haha…');
            } else {
              text('This is just fine. I was getting a bit hungry for real food. Thanks, Sir.');
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 14) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(' ');
            if (s.broway <= 19) {
              text(
                "It's so good to be back again. It feels like I've just woken up from a long, long nightmare. Thanks for taking me in, Mr. ",
              );
              show(s.pcLastName, '$pcLastName');
              text('. I hope I can serve you as well as I served your brother.');
            }
            text(' ');
            if (s.broway >= 20 && s.broway <= 29) {
              text(
                "It's… Good to be back… I guess. I missed the warmth and safety of a real household… Thanks for taking me back.",
              );
            }
            text(' ');
            if (s.broway >= 30 && s.broway <= 39) {
              text(
                "It feels so strange sitting here again, Sir. I… I have so many memories from this place. But it's like a distant nightm… a distant dream. I hope we can find a new way of co-existing. A new chapter.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(' ');
            if (s.broway <= 19) {
              text(
                "Oh, by The Moons… I've missed this place. So much. (faint sobbing) Thanks for taking me back again. A new chapter begins. I'm sorry if I ran away, but dear daddy… I mean Mr. ",
              );
              show(s.pcLastName, '$pcLastName');
              text(
                ' suggested that he would sell me. I don’t know why, after all those years. I was like his daughter… ',
              );
            }
            text(' ');
            if (s.broway >= 20 && s.broway <= 29) {
              text(
                "It's strange to be back here. I did have a rather bad sojourn. That swamp almost killed me. Well. A new chapter begins.",
              );
            }
            text(' ');
            if (s.broway >= 30 && s.broway <= 39) {
              text(
                'It feels so strange sitting here again. Without two rods poking around deep inside my… private parts… Sorry, where are my manners…',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text(
                'This is… Fantastic. And… Thanks for allowing me to return. I found only death and destitution out there…',
              );
            } else {
              text('Thanks for taking me back. Freedom was not that good… after all. It almost killed me.');
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text(' ');
            if (s.broway <= 19) {
              text("Thanks for arranging this. Very kind of you. I can't praise House ");
              show(s.pcLastName, '$pcLastName');
              text(" enough for all you've done for me.");
            }
            text(' ');
            if (s.broway >= 20 && s.broway <= 29) {
              text(
                'It still feels a bit strange sitting here. Your brother never had me as a dinner partner. I usually served out in the kitchen.',
              );
            }
            text(' ');
            if (s.broway >= 30 && s.broway <= 39) {
              text(
                'This still feels so… awkward. Sitting here, like your equal. Would never have happened with your brother.',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 2) {
            text("Wow, what is this? I'm feeling like a very lucky girl right now.");
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('Oh, candles. Nice. This looks really fancy.');
            } else {
              text(
                'Oh, this is perfect. Just what I needed. A nice, casual dinner. In the place I grew up in. That swamp almost killed me. Made me realize that I should appreciate all the little things life offers.',
              );
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 15) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              "Wow. I can't still believe this. A couple of days ago, I went to bed with nothing but cum in my belly. Now all this. Thank you!",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text("This is such a huge change from what I'm used to. Spunk or dinner? I choose the latter. Haha.");
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('Oww… Candles for your new girl! Spoiling me already. Nice.');
            } else {
              text(
                'This is perfect. A modest dinner. Sorry, still not used to being treated so nicely. Thank you for saving me and bringing me back to… something decent.',
              );
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text("Aww… Too bad my stomach's so tiny. I could eat all this if it was physically possible.");
          }
          text(' ');
          if (t.ran9 === 2) {
            text('Wow. This looks great. Thanks!');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text(
                "Candlelit dinner? For a simple girl like me? A farmer's daughter? What are you up to, Sir? (smile)",
              );
            } else {
              text(
                "I like casual dinners better. They remind me of my old home. At least on a good day when my father hadn't wasted his money on booze.",
              );
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 16) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              'It takes some time getting used to this. Living my whole life eating mung beans, potatoes and oysters. Now… Look at all this! ',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text('Wow. This is lovely, Sir. You really know how to impress a new girlfriend. Haha.');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text(
                "Wow. Candles? That's… really cool. And the food. Nice! You know how to impress a girl, that's for sure.",
              );
            } else {
              text("Mmh… Food. I usually like to eat alone but I'll pass on that rule today. ");
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text(
              'Nice initiative, Sir. I usually like to eat alone but I wouldn’t want to miss out on an occasion like this!',
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text("Wow, cool, you've arranged all this? ");
            if (s.avatars >= 2 && s.apavatars >= 2) {
              text('Or one of the other girls maybe?');
            }
          }
          text(' ');
          if (t.ran9 === 3) {
            text(
              "Oh. Nice. Is it okay if I take this in the gu… Ehm, on second thought, that'd be rude. I'll eat here. No worries, Sir.",
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 17) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text('What are you trying to accomplish? You can NEVER compete with my old life. This is just bullshit.');
          }
          text(' ');
          if (t.ran9 === 2) {
            text("What's all this? Ju… Just let me go, okay, don’t try to persuade me with this bullshit.");
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('Candles? Come on. What is this?');
            } else {
              text('What the hell are you trying to pull? ');
            }
            text(" This is far, far from what I'm used to. Don’t overdo yourself.");
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text('Okay. This was… Cute.');
          }
          text(' ');
          if (t.ran9 === 2) {
            text("What did you want to show me? A servant's table? Or d… Oh… So this is for us. How… cute.");
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text(
                "One candle? Cute. 100 candles might impress me. This just feels lame. Like we're saying goodbye to the world or something.",
              );
            } else {
              text('Ehm. Okay. We… Are we doing this alone? Cute. ');
            }
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 42) {
        text('  ');
        if (t.days <= 8) {
          text(' ');
          if (t.ran9 === 1) {
            text('Wow. This sure beats the food we got at Virax Springs.');
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              'Nice! The Brotherhood at Virax Springs only served us gruel. With lots of fiber. Kept us slim. But… bleh… Not very fancy.',
            );
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.npc.av1.masterlove >= 70) {
              text('(Smile) So this is why Lovisa loves you so much. My sister is really a dinner girl!');
            } else {
              text("I'm impressed! Mr. Robert style. If I was Lovisa, that is.");
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text('Thank you, Sir. What a fancy treat (smile).');
          }
          text(' ');
          if (t.ran9 === 2) {
            text("While this can't beat a dinner by the fire out in the wilds, it sure is nice.");
          }
          text(' ');
          if (t.ran9 === 3) {
            text('Cozy. I love it!');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (t.girlids === 99) {
        text('  ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text('xxx.');
          }
          text(' ');
          if (t.ran9 === 2) {
            text('xxx.');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('xx');
            } else {
              text('XXX ');
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text('xxx.');
          }
          text(' ');
          if (t.ran9 === 2) {
            text('xxx.');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('xx');
            } else {
              text('XXX ');
            }
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text(' ');
    if (t.will >= 10) {
      text(' ');
      if (t.malove <= 9 || t.scare >= 2) {
        text(' ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text(
              "(Sigh) I… I really hope this is you trying to make things better. I'm still mad about what you've done to me. It has to end.",
            );
          }
          text(' ');
          if (t.ran9 === 2) {
            text(
              "Okay, it's great that you've taken this initiative. We need to talk about how you're treating me. I know that you own me and all, but… what you've done makes me sad. ",
            );
            if (t.will >= 40) {
              text('Stop being such an asshole!');
            }
          }
          text(' ');
          if (t.ran9 === 3) {
            text(' ');
            if (t.will >= 40) {
              text('This is fucked up… You know I still hate you, right? Asshole…');
            } else {
              text('This doesn’t… This doesn’t feel right. What are your intentions? (Shivering voice)');
            }
            text(' ');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text("Hmm… Okay. I'll play. And I hope this is your saying you're sorry.");
          }
          text(' ');
          if (t.ran9 === 2) {
            if (t.will >= 40) {
              text(
                "You'll still be an asshole after we're done with this. But it won't make things worse. Bring in the chow.",
              );
            } else {
              text("I really hope this is the turning point I'm hoping for…");
            }
            text(' ');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (t.will >= 40) {
              text(
                "I'm not magically gonna become your fuck-toy tonight just because you've prepared all this. I'm still mad, okay?",
              );
            } else {
              text("Okay… This feels a bit… awkward… But I'll play along. Sure.");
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
    if (t.will <= 9) {
      text(' ');
      if (t.days <= 3) {
        text(' ');
        if (t.ran9 === 1) {
          text(
            "Wow… You should not spoil your newly-arrived slave like this, Master. Dinners and all… I'm humbled by your generosity.",
          );
        }
        text(' ');
        if (t.ran9 === 2) {
          text(
            'But Master, you are most generous. I do not deserve all this. I have yet spend enough days here to prove my value for you.',
          );
        }
        text(' ');
        if (t.ran9 === 3) {
          text(
            'I am not used to this kind of generosity. Thank you, kind Master. This means the world to your new slave.',
          );
        }
        text(' ');
      } else {
        text(' ');
        if (t.ran9 === 1) {
          text('Thank you so much for this, Master. Your slave is… speechless.');
        }
        text(' ');
        if (t.ran9 === 2) {
          text('You are so kind, Master. Offering a special dinner like this for your slave. ');
          if (s.pfocus === 2) {
            text("Even if it's of a simpler sort.");
          }
        }
        text(' ');
        if (t.ran9 === 3) {
          text('Wow, Master, you did all this for me? I am… Speechless. Again! Thank you.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    delete t.firstdine;
    text('  ');
  }
  text(' ');
  if (t.sexreact === true) {
    text(' ');
    if (t.will >= 10 && t.sadist <= 39) {
      text(' ');
      if (t.days <= 3) {
        text(' ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.girlids === 2 || t.girlids === 11) {
            text("But hey, what the fuck's going on below the table? Are you for real? That's just crazy.");
          } else {
            text('Ehm, although, and I know how men can be… But letting ');
            show(t.fuckgirl, '_fuckgirl');
            text(' crawl around underneath the table isn’t quite helping things here. Okay?');
          }
          text(' ');
        }
        text(' ');
        if (t.ran3 === 2) {
          if (t.girlids === 2 || t.girlids === 11) {
            text(
              "And seriously? Do you think you'll impress me by letting that poor girl blow you underneath the table? That's just sick.",
            );
          } else {
            text('xx');
          }
          text(' ');
        }
        text(' ');
        if (t.ran3 === 3) {
          if (t.girlids === 2 || t.girlids === 11) {
            text(
              "But seriously? I don’t know what kind of traditions you have here but offering me dinner while forcing a poor girl to blow your filthy hardon? That's just sick.",
            );
          } else {
            text(
              "Ehm… But… Kinda sick that you make a girl blow you while we're having dinner. But I'm new here. I don’t know your traditions.",
            );
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.ran3 === 1) {
          text(' ');
          if (t.girlids === 2 || t.girlids === 11) {
            text('And seriously? Give ');
            show(t.fuckgirl, '_fuckgirl');
            text(' a break, please. This is so sick.');
          } else {
            text('But, seriously, next time, give ');
            show(t.fuckgirl, '_fuckgirl');
            text(' a rest. I guess she like it but I don’t, and this feels really sick. ');
            if (t.girlids === 12) {
              text('It is far from how I grew up.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.ran3 === 2) {
          if (t.girlids === 2 || t.girlids === 11) {
            text('Although this whole thing is just so fucking weird. Why is ');
            show(t.fuckgirl, '_fuckgirl');
            text(' down there, mushing her face in your groin? This place… Man…');
          } else {
            text('But seriously, next time, please leave the sexual slavery out of this, okay? ');
            if (t.girlids === 12) {
              text("It's not fitting for such a fancy occasion, Sir.");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.ran3 === 3) {
          if (t.girlids === 2 || t.girlids === 11) {
            text(
              "But I… I just can't accept this. Letting someone blow you underneath the table? While we're having dinner? This is like a sick movie or something.",
            );
          } else {
            text(
              "But I just can't focus… I mean, come on. The gagging from underneath the table? It's a real turnoff. ",
            );
            if (t.girlids === 12) {
              text("I'm sorry for my frankness, Sir. It's a leftover from my father.");
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
      t.badsexy = true;
      text(' ');
    }
    text(' ');
    if (t.will <= 9 && t.will >= 1 && t.sadist <= 39) {
      text(' ');
      if (t.ran3 === 1) {
        if (t.girlids === 2 || t.girlids === 11) {
          text("Hey… I don’t know how to say this, but… It's a bit disturbing. Look at ");
          show(t.fuckgirl, '_fuckgirl');
          text(', is she crying?');
        } else {
          text(' … Ehm… And I see that some of us girls has to serve in other ways… (Awkward silence).');
        }
        text(' ');
      }
      text(' ');
      if (t.ran3 === 2) {
        if (t.girlids === 12) {
          text(
            'Beg my pardon, Sir. I am not used to all this. The Raikan way of having dinner does not constitute cum dumpsters. Will she be there until our evening has finished?',
          );
        } else {
          text("What was that, Master? Sorry, Sir… It's ");
          show(t.fuckgirl, '_fuckgirl');
          text('. Her moans are a bit… distracting.');
        }
        text(' ');
      }
      text(' ');
      if (t.ran3 === 3) {
        text('Ehm, so, is… ');
        show(t.fuckgirl, '_fuckgirl');
        text(
          " gonna be kicking my legs through this entire dinner? I'm not arguing anything, kind Sir. It's just a bit distracting. ",
        );
      }
      text(' ');
    }
    text(' ');
    if (t.will <= 0 || t.sadist >= 40) {
      text(' ');
      if (t.ran3 === 1) {
        text("It's… This is also a nice opportunity for ");
        show(t.fuckgirl, '_fuckgirl');
        text(' to practice her oral skills. Oh… That was deep. Look, she took the entire shaft…');
      }
      text(' ');
      if (t.ran3 === 2) {
        text("Oh, and it's nice seeing that you're also blessing ");
        show(t.fuckgirl, '_fuckgirl');
        text(' with your attention. But in another way.');
      }
      text(' ');
      if (t.ran3 === 3) {
        text('I also see that ');
        show(t.fuckgirl, '_fuckgirl');
        text(" is getting her due share of salty food today. I… I like that you're such an attentive Master.");
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (t.wintonsay === true) {
    text(' ');
    s.descroll = random(1, 4);
    text(' ');
    el('strong', {}, () => {
      show(t.tempgirl, '_tempgirl');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.tempgirlid === 1) {
        text(' ');
        if (s.descroll === 1) {
          text('Look at the history of this place. I can feel it talking to me.');
        }
        text(' ');
        if (s.descroll === 2) {
          text("Oh, what a tragic fate to such a fantastic place. It reminds me of Mr. Robert's household.");
        }
        text(' ');
        if (s.descroll === 3) {
          text("Oh, I love old places like this. I'm such a history nerd.");
        }
        text(' ');
        if (s.descroll === 4) {
          text('This place… Wow… So… Fantastic… So tragic…');
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid === 2) {
        text(' ');
        if (s.descroll === 1) {
          text('Who the fuck wants to live in here? Hah, not even good enough for a simple raider.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('This place is fucking gross… What the hell…');
        }
        text(' ');
        if (s.descroll === 3) {
          text('What the fuck is this? What kind of maniac wants to live in here?');
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "My raider eye tells me this place has been raided too many times. Good luck findin' anything valuable here.",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid === 3) {
        text(' ');
        if (s.descroll === 1) {
          text('This place is creepy… I don’t like it.');
        }
        text(' ');
        if (s.descroll === 2) {
          text("I'm scared… This place…");
        }
        text(' ');
        if (s.descroll === 3) {
          text("Is it okay if I walk close to you, Sir? I'm afraid.");
        }
        text(' ');
        if (s.descroll === 4) {
          text("I'm feeling really scared. Is it okay if I walk next to you, Sir?");
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid === 4) {
        text(' ');
        if (s.descroll === 1) {
          text('Wow… Look at this. Tragic fall from glory.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('What a fall from glory. Poor Wintons.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('I feel sorry for this family. So tragic.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('Oh look… All this furniture. What a waste. My business heart bleads.');
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid === 5) {
        text(' ');
        if (s.descroll === 1) {
          text('Oh, ');
          show(s.callname, '$callname');
          text('… This place is so creepy. I wanna leave as soon as possible.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('I don’t think we should stay here too long, ');
          show(s.callname, '$callname');
          text(". It's not safe.");
        }
        text(' ');
        if (s.descroll >= 3) {
          text('This place is not my cup of tea.');
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid === 6) {
        text(' ');
        if (s.descroll === 1) {
          text('Oow… Fuck. Gross. I think I stepped in something.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('What is that? A dead rat. Eeew…');
        }
        text(' ');
        if (s.descroll === 3) {
          text("What the hell is that? OH SHIT! It's a dead wrool cat.");
        }
        text(' ');
        if (s.descroll === 4) {
          text("What's that smell. Like something died in here.");
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid === 7) {
        text(' ');
        if (s.descroll === 1) {
          text('Haha, by The Moons. I could write a story about this.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('Strange I didn’t know about this place. So tragic. Would make a great story.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('What a story this would be. Wow. Never even knew about the Wintons before you introduced me to this.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('What a tragic place. Would make a nice story.');
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid === 8) {
        text(' ');
        if (s.descroll === 1) {
          text("Ehhm… Master… That's a dead wrool cat over there.");
        }
        text(' ');
        if (s.descroll === 2) {
          text('Fuck, the smell… Smells like old cellar in here.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Ouch… I already hate this place. Ghastly.');
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "I don’t think we should stay here any longer. It's not safe. Roof could come falling down on us anytime.",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid === 9) {
        text(' ');
        if (s.descroll === 1) {
          text('Hombre, why have you pulled this girl into this deplorable place? Please. We need to leave.');
        }
        text(' ');
        if (s.descroll === 2) {
          text("Hey, I'm a city girl. I don’t wanna be here, okay. In fact, nobody should be here.");
        }
        text(' ');
        if (s.descroll >= 3) {
          text("I don’t find this exciting at all, hombre. There can't be anyone living here.");
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid === 10) {
        text(' ');
        if (s.descroll === 1) {
          text('This is exciting. Quite an adventure. Wow… Look at all those old paintings. All spoiled.');
        }
        text(' ');
        if (s.descroll === 2) {
          text("Wow, look how old everything is in here. Tragic. And everything's spoiled.");
        }
        text(' ');
        if (s.descroll === 3) {
          text('What a place. Wow… Too bad it has decayed like this.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('This is… Incredible. Out here in the middle of nowhere?');
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid === 11) {
        text(' ');
        if (s.descroll === 1) {
          text(
            "Oh… I've been in so many places like this. Celior is crawling with old forgotten mansions. Did you know that jungle was like a park 300 years ago, when we still had connections with Earth?",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text("There's something… Sick crawling around in here. I can feel it.");
        }
        text(' ');
        if (s.descroll === 3) {
          text('This place is just like the Mastersphere. Depraved. ');
          if (s.willpower <= 4) {
            text('Except the slavery part, ');
            show(s.callname, '$callname');
            text('. Which is… Very good.');
          }
        }
        text(' ');
        if (s.descroll === 4) {
          text('Look over there! Two dead Crewer rats. They are plenty up here.');
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid === 12) {
        text(' ');
        if (s.descroll === 1) {
          text("This place… Looks very similar to the Raikan water temple. Strange… Must've had the same masons.");
        }
        text(' ');
        if (s.descroll === 2) {
          text("This mansion... It's Yūrei. A bad, bad place.");
        }
        text(' ');
        if (s.descroll === 3) {
          text('Oh, look how nature has begun reclaiming this old place. Fascinating.');
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'Look at that vine. It has searched its way in here from outside. Just like us. But it has taken decades for it to reach this far.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid === 13) {
        text(' ');
        if (s.descroll === 1) {
          text("Wow, this place just reeks of Fetid Blindness. I've passed this island many times…");
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "I've passed this place so many times with my parents. It always spurred my imagination. Now I'm finally standing inside it.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "I understand why the land-based nobility fled for Ikaanos. These marches are not safe. Full of diseases and bacteria that'll wreck-havoc in the human body.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'Did you know that I actually spent the night on Avonmore together with my parents once? Down at the southern tip. My father told me not to venture up here… Which I never did, fortunately. This place doesn’t look safe for a 12-year-old kid.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid === 14) {
        text(' ');
        if (s.descroll === 1) {
          text(
            "This place… It's very similar to Marston Swamps… All those proud buildings, sunken into the depths of Raana.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text('What was that? A flying screetcher probably.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Oh, Moonshit! Look at that rat! Big as a wrool cat!');
        }
        text(' ');
        if (s.descroll === 4) {
          text("Look over there! A dead wrool cat. The rats must've gotten to him.");
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid >= 15 && t.tempgirlid !== 42) {
        text(' ');
        if (s.descroll === 1) {
          text('Wow… So sad seeing this place decaying like this.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('Look. A dead wrool cat. Skeleton and everything.');
        }
        text(' ');
        if (s.descroll === 3) {
          text('This house will come crumbling down any day now. Look at the ceiling. ');
        }
        text(' ');
        if (s.descroll === 4) {
          text('Look over there! Ooow… Just an old coat. Thought it was a raider or something.');
        }
        text(' ');
      }
      text(' ');
      if (t.tempgirlid === 42) {
        text(
          ' Wow. It\'s beautiful seeing Raana reclaim this failed attempt to "civilize" a perfectly beautiful wilderness island. ',
        );
      }
      text(' ');
    });
    text('  ');
  }
  text(' ');
  if (t.normalsay === true) {
    text(' ');
    s.descroll = random(1, 4);
    text(' ');
    if (s.willpower <= 19) {
      s.descroll -= 1;
    }
    text(' ');
    if (s.willpower >= 20) {
      s.descroll += 1;
    }
    text(' ');
    if (s.willpower >= 40) {
      s.descroll += 1;
    }
    text('  ');
    if (s.girlid === 1) {
      text(' ');
      if (s.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text("I… I guess… Things are okay here. I'm grateful that you purchased me, ");
          show(s.callname, '$callname');
          text('. Now, let me prove myself. I used to work as a maid up at Prometheus lake before.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "Things are okay, I guess. Nothing that little Lovisa here wants to complain about. I just got here so I'm still settling in.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "I'm still settling in here, but I'm fine. There's nothing that pulls me down. I… I can be a sensitive girl, so please, don’t rush things. Okay?",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "I feel okay, I guess. I was… I was thinking about maybe writing a letter to my parents, telling them I've just arrived here. Last thing I heard, they've been shipped off to the ranches somewhere outside Ikaanos.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text('Your slave is feeling fine. I like how things are around here and I have nothing that upsets me.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "I'm not upset or anything. I might think about my life at Mr. Robert's sometimes but hey, that's in the past.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "I'm fairly content with my life. I've left a rich past behind but I am enjoying my new chapter now. Pretty much.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "What can I say? I'm usually very sensitive but I'm not suffering right now. I'm… happy with my life. I'm better off than most slave girls.",
          );
        }
        text(' ');
        if (s.descroll >= 5) {
          text(
            "I'm fine, but I have to admit that I'm still not… Used to living in such a small household. My old Master was so well-equipped… Ehm, on the housefront, so… It's probably why I'm feeling a bit claustrophobic.",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 2) {
      text(' ');
      if (s.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text(
            "You have… put me down on the ground right away, Sir, and I'm happy for… that. You've taught me where my place is. ",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "I guess I'm fine. You don’t seem overly bad so I guess I could put my guard down. In a couple of days at least.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "Hey, I don’t know you, so I can't give you an honest answer. But I guess things are fine. As long as someone here doesn’t start acting like an asshole",
          );
          if (s.willpower >= 40) {
            text(' and takes his dick out');
          }
          text('. ');
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "I'm settling in just fine. Got my own little private place. Maybe I'll redecorate the guestroom later. I hate the tapestries. Looks like some old idiot used to live here before. Haha. ",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text('I feel… That my devotion to this household is calming, and… I appreciate that very much. Thanks.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "Everything is fine, I guess. I do my morning routine; I'm not getting emotionally destroyed. So I guess I should consider myself lucky.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text("This girl has nothing serious to complain about. I'll let you know if something comes up. ");
          if (s.willpower >= 30) {
            text("Trust me, you'll notice. Haha.");
          }
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "Well, it's not like I'm dancing with my buddies around the fire and drinking bad whiskey every day, but… I can't have everything, can I? Haha.",
          );
        }
        text(' ');
        if (s.descroll >= 5) {
          text(
            "Well, I guess I'm fine. You're not too much of an asshole, we're not living in a rat's den and Skyguard is not outside looking for me.",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 3) {
      text(' ');
      if (s.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text("I'm still settling in here, ");
          show(s.callname, '$callname');
          text(", but I'm okay. Nothing to complain about. At all.");
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "I guess I'm doing okay. I'm impressed by your household so far, even if I've only been here for a short while.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text("I'm feeling okay. Nothing to complain about, ");
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
        if (s.descroll >= 4) {
          text("I'm… I'm okay, I guess. There's nothing I'm overly worried about. Why?");
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text("I'm feeling fine. Probably thanks to you. ");
          if (s.title === 1) {
            text(
              "I'm also very happy that you've assigned me as Head Maid. I think that's my true purpose in life. Now that I'm getting older.",
            );
          }
        }
        text(' ');
        if (s.descroll === 2) {
          text('How nice of you to ask that, ');
          show(s.callname, '$callname');
          text(". I'm doing fine. Nothing seriously wrong with me.");
        }
        text(' ');
        if (s.descroll === 3) {
          text("I guess I'm fine. I mean, why shouldn’t I be? ");
          if (s.whipmarks >= 10) {
            text("My butt-cheeks are still a bit sore, but I'm used to the feeling.");
          }
        }
        text(' ');
        if (s.descroll === 4) {
          text("I'm perfectly fine. I keep myself occupied and alert throughout the day. ");
          if (s.health <= 40) {
            text("Even if I'm still a bit injured.");
          }
        }
        text(' ');
        if (s.descroll >= 5) {
          text(
            "I'm perfectly fine. I feel strong, both in body and in mind. And that's thanks to you. Things could be better, I guess, but there's nothing to complain about.",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 4) {
      text(' ');
      if (s.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text(
            "Oww… I guess it's okay. You've been helpful and all. I still feel the bruises from those punks who raped me but it's slowly fading away.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text("I'm still a bit sore from all I've been through but I guess I'm fine. You've been… very helpful.");
        }
        text(' ');
        if (s.descroll === 3) {
          text("I have to thank you again for helping me. I'm feeling a lot better now (smile).");
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "Well, I'm doing okay. Healing up quite nicely from that awful experience with those… bandits. It feels like I've been run over by a damn horse cart.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text("I've found my place. And it's here. I guess I'm fine with that.");
        }
        text(' ');
        if (s.descroll === 2) {
          text("I'm satisfied. Nothing to complain about. I get a little homesick sometimes but that's alright.");
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "I do miss my family in New Eden but I try to think of other things. And… I guess I'm fairly fortunate to be here. Such a contrast to my first experience with Ikaanos. ",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "I'm fine, I guess. Things seem to be going in the right direction. I mean, it's a bit hard being a tribalist in Ikaanos, but I feel that I'm settling in.",
          );
        }
        text(' ');
        if (s.descroll >= 5) {
          text(
            "I feel good, I guess. I'm more fortunate than most other lost females of my kind. And I guess that'll continue if you behave and act like the friend you try to portray yourself as.",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 6) {
      text(' ');
      if (s.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text("By the effing Moons… I'm fine. Haha… Still can't believe all that's happened to me. ");
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "I guess it's alright. Oh! I just got a notation from Mrs. Oakton's nephew by the way. I still have some underwear to pick up at her place. But I don’t want to go back to that lonely place ever again.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "Ehm, I'm just settling in here so there's a lot in my mind right now. But I guess things are okay. Nothing to complain about. Yet.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "(Yawn) I'm still freezing. I don’t know. And I still smell from that awful old-lady perfume I got from Mrs. Oakton. But, yeah, I'm fine, I guess. ",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text(
            "Your… little slave is very fortunate to live here. And she's happy with all the stuff you've provided her with. Thank you.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text("I'm getting by. Better than being completely alone. ");
          if (s.avatars <= 1) {
            text(
              "But… Ehm, are you going to get another girl in here soon? It's still a bit lonely, if you want my honest opinion.",
            );
          }
        }
        text(' ');
        if (s.descroll === 3) {
          text('My true feelings? ');
          if (s.age <= 19) {
            text("I'm still a teenager. They say my emotions change all the time. But I think I'm just being honest.");
          }
          text(" I… I like it here, and I'm pretty happy with my life. ");
          if (s.program >= 1) {
            text("Also, I'm so happy to be back at the academy.");
          }
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            'Things are perfectly fine. I guess. Today, at least. Don’t know what tomorrow holds, as all the old-timers say. Haha.',
          );
        }
        text(' ');
        if (s.descroll >= 5) {
          if (s.program >= 1) {
            text("Things are fine. Why aren’t they? I'm back at the academy and all.");
          } else {
            text("I guess I'm feeling okay. I miss the academy, though. Would be rad to get back there one day.");
          }
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 7) {
      text(' ');
      if (s.daysa <= 2) {
        text(' ');
        if (s.descroll <= 1) {
          text("Don’t care about me. I'm fine. I'm not in debt anymore. Well, I am to you, ");
          show(s.callname, '$callname');
          text('. Thanks again.');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "Well, ehm, I'm settling in right now. Emotions are a bit… Whaa! Crazy, I guess. Ask me again in a few days, okay?",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "It could be worse, I guess. I'm not really settled here yet so… But thanks for being nice. Oh, I still have some unpacking to do, by the way.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "Still got a lot in my head, okay? Trying to feel at ease here but it's hard with my history. Don’t trust anyone. As my mother used to say.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text("I'm content with life. I got you, ");
          show(s.callname, '$callname');
          text(', and a place I can call home. Things could be much worse.');
        }
        text(' ');
        if (s.descroll === 2) {
          text('This place is fine, I guess. All is good right now. ');
          if (s.newsroom >= 1) {
            text("I'm working as a reporter and everything!");
          } else {
            text("I miss working as a reporter, but I can't have everything.");
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 3) {
          text('Nothing to complain about. I consider myself somewhat lucky. After I met you. ');
          if (s.masterlove >= 75) {
            text("And I'm deeply in love with the man in front of me. Just so you know that (smile).");
          }
        }
        text(' ');
        if (s.descroll === 4) {
          if (s.newsroom >= 1) {
            text("I'm working as a reporter, I have my own office. Things are pretty decent, I'd say.");
          } else {
            text('Except that I miss my old job, things are pretty fine, I guess.');
          }
        }
        text(' ');
        if (s.descroll >= 5) {
          if (s.newsroom >= 1) {
            text("I have my office. I'm very, very fortunate. Getting to know you was like winning the lottery. Haha…");
          } else {
            text(
              "I guess I'm fine. Some stuff is still missing, like a proper job, but I'm better off now than at that old apartment.",
            );
          }
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 8) {
      text(' ');
      if (s.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text(
            "Wow… I've like… In just a few days I feel completely changed. I know my place better. As your slave. I'm… Happy with that.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text("Thinks are perfectly fine, I guess. I've just arrived here but… I'm settling in.");
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "This place is okay, and I'm okay. Still getting the hang of it, but I hope everything will be fine. I pray to the Moons. Haha.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text("A bit bored but I guess I'm okay. Why do you ask?");
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text("I guess I'm happy. I… I understand my place here and all that… ");
          if (s.masterlove >= 75) {
            text('And I love you, with all my heart, ');
            show(s.callname, '$callname');
            text('.');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 2) {
          text("I'm fine. There's nothing happening right now that's upsetting this girl (smile).");
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "I feel okay. Maybe I need some more music in my life. But that's nothing; I consider myself lucky compared to other girls who get sold like I was.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text("I've settled myself here and feel fine. Thanks for asking.");
        }
        text(' ');
        if (s.descroll >= 5) {
          text('I feel like things are on the right track. Yeah. I feel strong and confident in myself.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 9) {
      text(' ');
      if (s.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text(
            "Hombre, what can I say? I'm pretty satisfied. But I've just got here so you still have a lot to prove.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "I'm okay, I guess? Why asking me these questions when I just got here? You still have to prove yourself.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "Hey, hombre, what can I say? This girl is okay, but I'm still new so things have to settle before I can answer that.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text('Still settling in, hombre. Ask me over dinner one night, okay?');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text("Your little Latina slave is pretty happy with life. There's nothing I want to complain about.");
        }
        text(' ');
        if (s.descroll === 2) {
          text("Thanks for showing me your respects. I'm okay. Don’t need to worry.");
        }
        text(' ');
        if (s.descroll === 3) {
          text('You do like to hang around with your girls, hey, hombre? Haha. This girl is fine. Don’t worry.');
        }
        text(' ');
        if (s.descroll === 4) {
          text("You don’t have to worry about me, senni. I'm fine.");
        }
        text(' ');
        if (s.descroll >= 5) {
          text(
            'I guess things could be better but you don’t see me crying here, do you? Okay. So now you know (smile).',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 10) {
      text(' ');
      if (s.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text("Everything's fine, I guess. I owe you that. Still, I've only been here for such a short time.");
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "I've only been here for a fraction of my lifetime. I guess I'm okay, but it's still too early to give you a serious answer. I've learned not to take things for granted.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text("Compared to the prison camp? This is heaven. But I just got here so I'll hold back the celebrations.");
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            'This is like a heaven, compared to being jostled around between a bunch of horny men. Mind-wise? Well… Okay, I guess.',
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text("I'm very happy to be here, ");
          show(s.callname, '$callname');
          text('. You are my… prison guard. In a good way.');
        }
        text(' ');
        if (s.descroll === 2) {
          text("There's nothing to complain about, really. I'm… satisfied. ");
          if (s.title === 3) {
            text('I like being appointed as your Armorer. It suits me.');
          }
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "I have very few complaints. Things are moving in the right direction right now. I've finally left my old life behind.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text("I'm happy, in a way I haven’t felt for years. So, there's nothing to complain about.");
        }
        text(' ');
        if (s.descroll >= 5) {
          text("I might have some ideas about stuff but in general, I'm perfectly fine with life as it is right now.");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 11) {
      text(' ');
      if (t.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text(
            "I guess there's nothing seriously wrong with me. But I'll probably not stay here for very long. Just so you know. Yeah, we gotta talk about setting me free. I know I've only been here for a short while but we'll have to find a way.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "Hey, Mr. Whatever, you've just bought me, but that doesn’t mean I'm your keepsake. There are things I need to do. Let's work out the details later. Oh, and I'm fine, by the way. Nothing is seriously wrong.",
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "Ehm, thanks for the hospitality. And that you care. I guess I'm fine. Considering I've just been sitting inside that prison for months.",
          );
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "Eh, shit. I don’t know. I guess I'm fine. Need to start working out a bit more. I've become weak sitting in that prison for so long.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text("I… I'm fine ");
          show(s.callname, '$callname');
          text(". My head feels a lot clearer now that you've showed me the way.");
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "There's nothing to complain about. My old life has faded somewhat and… I'm slowly getting the hang of things around here. ",
          );
          if (t.daysa >= 10 && t.daysa <= 15) {
            text("I've been here, for how long? Two weeks?");
          }
        }
        text(' ');
        if (s.descroll === 3) {
          text("Your concern is duly noted. Thanks. I'm fine. Okay?");
        }
        text(' ');
        if (s.descroll === 4) {
          text("Things are really fine. I'm working out. Regaining my old strength. Nothing to complain about.");
        }
        text(' ');
        if (s.descroll >= 5) {
          text(
            "I'm perfectly okay. But I'm concerned I'm losing my focus. Given any thought on letting me go? Equip me with a weapon and some cash. Please. Raana will be such a better place once I'm free. I promise. ",
          );
          if (t.daysa >= 70) {
            text("Fuck. I've been here for months now.");
          }
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 12) {
      text('  ');
      if (t.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text(
            "I'm feeling okay. It was good getting out from that holding room at the slave hall. I'm still trying to fit in here, but I think everything's coming along nicely. ",
          );
          if (s.avatars >= 2 && t.sectraitpure >= 50) {
            show(t.secgirlname, '_secgirlname');
            text(' is kind to me.');
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 2) {
          if (s.avatars >= 2 && t.sectraitpure >= 40 && t.sechappiness >= 20) {
            text("It's going well, Sir. ");
            show(t.secgirlname, '_secgirlname');
            text(" is showing me the ropes and I'm slowly getting the hang of it here.");
          } else {
            text(
              "I guess things are fine. Still settling in here. Been doing some poems about this place that I hope to show you one day, when they're finished.",
            );
          }
        }
        text(' ');
        if (s.descroll === 3) {
          text('Everything is coming along nicely. I kinda like it here. You got a big garden with lots of potential.');
        }
        text(' ');
        if (s.descroll >= 4) {
          text(
            "I've just arrived here but things are looking good. I love the size of your garden. Not common to have such a big outplace so close to central Ikaanos.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text("I'm pretty good, ");
          show(s.callname, '$callname');
          text(
            ". Happy to be able to serve you. There's no comparison between you and Mr. Horbock. You're much better than my former Master. In all possible ways.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text("You are kind to ask. I'm fine, ");
          show(s.callname, '$callname');
          text('. Just fine. Don’t worry about me.');
        }
        text(' ');
        if (s.descroll === 3) {
          text("I'm feeling okay. I need to get some chores done, so if you excuse me, Sir.");
        }
        text(' ');
        if (s.descroll === 4) {
          text("I guess I'm fine. There's nothing that troubles my mind right now.");
        }
        text(' ');
        if (s.descroll >= 5) {
          text("I'm okay. If there's something amiss, I just write a poem. It's a good way to feel better.");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 13) {
      text(' ');
      if (t.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text(
            'Thank you for caring for my well-being, Master. Your new slave does feel extraordinary well, compared to just a few days ago.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text("I am fine, thank you. I'm happy that you seem to care for your slaves, Master.");
        }
        text(' ');
        if (s.descroll >= 3) {
          text("Still settling… There is so much… my mind has to accept. But I'm feeling okay.");
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text("I'm fine. Thanks for asking, Master.");
        }
        text(' ');
        if (s.descroll === 2) {
          text("Everything is okay with me. I'm having a mild rhinopharyngitis, but I'll live through that, haha…");
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "Thanks for checking in on me, Sir. But that's my job. I'm both a doctor and your slave. Anyway, to answer your question, I'm fine.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text("I'm perfectly fine here. No need to worry about me. That's my job. To worry… about you (smile).");
        }
        text(' ');
        if (s.descroll >= 5) {
          text('Except for feeling a slight ');
          if (s.daycount <= 120) {
            text('morning');
          }
          text(
            " pollinosis, I'm perfectly fine. Thanks for asking. It must be that old oak outside. It's infected with Spongia Deternalis. It's Raana claiming its territory back. Haha…",
          );
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 14) {
      text('  ');
      if (t.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text(
            'I feel fine. I mean, I just got saved from a jail and a ton of girl-eating leeches. I consider myself very, very lucky.',
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "I'm feeling great, compared to living in that damp cellar in Hamilton Jail. I swear, I think I died a second time down there.",
          );
        }
        text(' ');
        if (s.descroll >= 3) {
          text(
            "I feel good. I mean, I'm back here. Things are settling down. You seem like a good Master. I should consider myself lucky.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text("Very kind of you to ask. I'm feeling good. Better than I'm used to.");
        }
        text(' ');
        if (s.descroll === 2) {
          text(' ');
          if (s.broway <= 29) {
            text(
              "I am fine, Sir. I'm actually happy to be back in this household. Those days in the swamps feel like a distant dream.",
            );
          }
          text(' ');
          if (s.broway >= 30) {
            text(
              "I'm fine. Which is a strange feeling in this household, if I should compare my first six years here together with your… esteemed brother.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 3) {
          text(' ');
          if (s.broway <= 29) {
            text("I'm feeling more than okay right now. Thank you for asking, Sir.");
          }
          text(' ');
          if (s.broway >= 30) {
            text(
              "I feel fine… Thank you for asking. I'll probably never get accustomed to that. Your brother never cared for my well-being.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 4) {
          text(' ');
          if (s.broway <= 29) {
            text("Thank you, Sir, for asking. Oh, I'm fine, by the way.");
          }
          text(' ');
          if (s.broway >= 30) {
            text(
              "Wow… I'm not used to getting questions like that. Only commands… Oh, sorry, yes, I'm feeling fine. Thanks for asking.",
            );
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 5) {
          text("I have nothing to complain about. I've gone through enough hardships and I'm happy to be back here. ");
          if (s.broway >= 30) {
            text('Even if… I have painful memories…');
          }
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 15) {
      text('  ');
      if (t.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text(
            "Yeah, feeling great. I've just been saved from an ocean of cum, pain and throbbing cocks. Of course I'm happy. Haha.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text("I'm feeling good, Sir. Thanks again for saving me.");
        }
        text(' ');
        if (s.descroll >= 3) {
          text(
            "I'm feeling great, I guess. I mean, you've just saved me from the house of horror. I should be euphoric. Things are finally turning around for this little girl.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text("I'm doing fine, ");
          show(s.callname, '$callname');
          text('. Thanks for asking. Always happy to serve you.');
        }
        text(' ');
        if (s.descroll === 2) {
          text("I'm happy. As a servant, slave and friend. To you, ");
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
        if (s.descroll === 3) {
          text("Everything's fine with me. Thanks for everything!");
        }
        text(' ');
        if (s.descroll === 4) {
          text("Oh, thank you for asking. I'm fine!");
        }
        text(' ');
        if (s.descroll === 5) {
          text("Haha. Why do you ask? I'm fine. Okay! I can take a lot of shit before falling down into despair. ");
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 16) {
      text(' ');
      if (t.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text(
            "Yeah, everything's fine. Still setting up some stuff in my new room. Or… It doesn’t really feel like a new room, to be honest. Maybe we could talk about that later.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "Everything is fine, Sir. Thanks for asking. Maybe I should send word to Aimee that I've arrived safely. Oh, no, on second thought, I like when she's worried about me.",
          );
        }
        text(' ');
        if (s.descroll >= 3) {
          text("Yep, nothing to complain about. I'm here now, right?");
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text(
            "Everything is fine with this girl. Nothing to worry about. Maybe I'll head down to Aimee soon, just to… catch up on how she's doing.",
          );
        }
        text(' ');
        if (s.descroll === 2) {
          text("Yeah, I'm fine. Now that I'm living here with you.");
        }
        text(' ');
        if (s.descroll === 3) {
          text("Oh, well, your Dakota's all happy and good. Nothing bothering me right now. ");
          if (s.is_9[1] === 1) {
            text("Except maybe that Ansel dude. He's a real creep asking all sorts of private stuff.");
          }
        }
        text(' ');
        if (s.descroll === 4) {
          text("I'm all fine, Sir. A mansion in Redhaven is better than a sod house down in Stokkes, right?");
        }
        text(' ');
        if (s.descroll === 5) {
          text('All is good with me, Sir. Wanna do something later tonight?');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid >= 17 && s.girlid !== 42) {
      text(' ');
      if (t.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text("It's pretty okay, I guess. Still settling in (smile).");
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "I don’t know. I'm feeling better than I should, to be honest. Still settling in here at the new place.",
          );
        }
        text(' ');
        if (s.descroll >= 3) {
          text(
            "It's a new place. Lots of impressions and… routines I'm not used to. Other than that, things are fine.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text("I'm doing pretty well I guess. Considering my background and how I ended up here. ");
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            "I'm a bit surprised but things are actually turning from bad to pretty good. I guess I'm settled here and everything. That helps. ",
          );
          if (s.happiness >= 20 && s.scarefactor <= 0 && s.masterlove >= 60) {
            text("And you're a pretty good guy (smile). That helps a lot too!");
          }
        }
        text(' ');
        if (s.descroll === 3) {
          text("I'm doing fine, thanks for asking. ");
        }
        text(' ');
        if (s.descroll >= 4) {
          text('Nothing to complain about, despite how things turned out. Thanks for asking, I guess.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 42) {
      text('  ');
      if (t.daysa <= 6) {
        text(' ');
        if (s.descroll <= 3) {
          text(
            "It's pretty okay, I guess. Still settling in. A bit difficult to get rid of the Virax vibe, if you know what I mean.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "I'm feeling alright. My mind is still looking out for angry Ryzaan brothers threatening me with their canes. That'll hopefully go away soon.",
          );
        }
        text(' ');
        if (s.descroll >= 5) {
          text(
            "I'm feeling pretty good, I guess. Sometimes when I wake up, I still think I'm at Virax Springs. They had VERY early mornings.",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
          text("I'm feeling fine, I guess. ");
          if (t.npc.likesadist >= 60 && t.npc.masterlove >= 70) {
            text("… (Whisper) I'd feel a lot better if you would fuck my tight, little ass.");
          }
          text(' ');
        }
        text(' ');
        if (s.descroll === 2) {
          text("Everything's okay with me, broth… I mean, ");
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
        if (s.descroll === 3) {
          text(
            "I have nothing to complain about. I don’t have to wake up at 4 am anymore. That's a great improvement.",
          );
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "Things are moving in the right direction. Considering I'm getting at least three more hours of sleep each night now that I'm here.",
          );
        }
        text(' ');
        if (s.descroll === 5) {
          text("I'm fine (smile). There's nothing to worry about. ");
          if (t.npc.likesadist >= 60 && t.npc.masterlove >= 70) {
            text('Mmmh… I really wanna have sex with you!');
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 99) {
      text(' MALL ');
      if (t.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text('xx');
        }
        text(' ');
        if (s.descroll === 2) {
          text('xx');
        }
        text(' ');
        if (s.descroll >= 3) {
          text('xx');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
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
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (t.templesay === true) {
    text(' ');
    t.ran = random(1, 10);
    text(' ');
    if (s.girlid === 1) {
      text(' ');
      if (s.descroll === 1) {
        text("Ooh… Let's not disturb them. Moon monks are sacred you know.");
      }
      text(' ');
      if (s.descroll === 2) {
        text("Oh, I recognize this song. They're honoring  ");
        if (t.ran === 1) {
          text('Michale Graves, that old punk singer from Earth. So beautiful…');
        }
        text(' ');
        if (t.ran === 2) {
          text("Hargan Halbach – the warrior from The Great Chaos. He rescued the mayor's daughter. Centuries ago…");
        }
        text(' ');
        if (t.ran === 3) {
          text('Daniel Esterhazy. And we all know who that was. The Father of Fusion. Nice.');
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "Helmer Harandel, that great starship builder who constructed the Mastersphere's main engine. And it's still spinning… Hahah… Good for him.",
          );
        }
        text(' ');
        if (t.ran === 5) {
          text('Rovar Destel, that recent saint from The Border Wars. So beautiful. ');
        }
        text(' ');
        if (t.ran === 6) {
          text(
            "Dainaria Steen. She was one of Mr. Robert's favored saints. Died young back in the… Ehm… 2120s if I remember correctly. ",
          );
        }
        text(' ');
        if (t.ran === 7) {
          text("Saint Bohdan, that Ukrainian hero from the 2030s. I've read so many stories about him.");
        }
        text(' ');
        if (t.ran === 8) {
          text("the Lindblom sisters. Oh, that's such a tragic story. From when our colony was still very young. ");
        }
        text(' ');
        if (t.ran === 9) {
          text('Mayor Virax. I have a thing or two to say about him. ');
          if (s.willpower <= 9) {
            text('Oh, but… I do like the slavery part, ');
            show(s.callname, '$callname');
            text('. Of course.');
          }
        }
        text(' ');
        if (t.ran === 10) {
          text(
            "Ivan Nazar, one of the founders of this church. I love all his stories. Can't believe some of them are true.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "Oh… Look. They say it's made out of solid gold. You could buy half of Ikaanos with that. Sorry, sacrilege. Know your manners, Miss Helm…",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text(
          'If one isn’t religious, all of this might make you so. So nice… I guess this is what those old medieval cathedrals looked like.',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 2) {
      text(' ');
      if (s.descroll === 1) {
        text('This place feels rather creepy…');
      }
      text(' ');
      if (s.descroll === 2) {
        text('Oh, great, whiners… ');
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "You wanna know something? That piece is called the Raider's crown. The distant dream of all bandits. Imagine how much gold there is in that ugly artifact? ",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text('Ouch… This makes my head hurt.');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 11) {
      text(' ');
      if (s.willpower >= 25) {
        text(' ');
        if (s.descroll === 1) {
          text('Oh, look. Mastersphere rats…');
        }
        text(' ');
        if (s.descroll === 2) {
          text(
            'I feel so sorry for these people. Blinded by Mastersphere propaganda. All the way into their very souls.',
          );
        }
        text(' ');
        if (s.descroll === 3) {
          text('(Whisper) That fucking thing could feed an entire town.');
        }
        text(' ');
        if (s.descroll === 4) {
          text(
            "There's gotta be some mind-numbing drug in all this smoke. That's how the Spheremasters control the Ikaanian population. ",
          );
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll === 1) {
          text('How… quaint and peaceful…');
        }
        text(' ');
        if (s.descroll === 2) {
          text("I wonder what they're singing.");
        }
        text(' ');
        if (s.descroll === 3) {
          text('"By the Moons" is the right description for that.');
        }
        text(' ');
        if (s.descroll === 4) {
          text('This makes me feel so much better. And less stressed.');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid === 4) {
      text(' ');
      if (s.descroll === 1) {
        text('This was always the most fascinating place in Ikaanos when I used to visit here as a child.');
      }
      text(' ');
      if (s.descroll === 2) {
        text(
          "Your religious sermons here are so different from New Eden's. We are more… what could you call it… Heathen… Haha…",
        );
      }
      text(' ');
      if (s.descroll === 3) {
        text(
          "You Ikaanians would've won the Border Wars if you'd melted that thing into coin and hired mercenaries. Haha…",
        );
      }
      text(' ');
      if (s.descroll === 4) {
        text('Wow. Your culture fascinates me. I could get used to this.');
      }
      text(' ');
    }
    text(' ');
    if (s.girlid >= 2 && s.girlid !== 11 && s.girlid !== 4) {
      text(' ');
      if (s.descroll === 1) {
        text('Oh, look… This is so peaceful.');
      }
      text(' ');
      if (s.descroll === 2) {
        text('Is that woman crying?');
      }
      text(' ');
      if (s.descroll === 3) {
        text("Instantly devoted. Haha. They're very persuasive, these monks.");
      }
      text(' ');
      if (s.descroll === 4) {
        text("Mmh… Feels like I'm meditating already.");
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (t.goldenbirth === true) {
    text(' ');
    t.ran = random(1, 3);
    text(' ');
    if (t.twobirth !== true) {
      text(' ');
      if (t.happiness >= 10 && t.scarefactor <= 1 && t.willpower >= 5) {
        text(' ');
        if (t.birthid === 1) {
          text(' ');
          if (t.days >= 6) {
            text(' ');
            if (t.ran === 1) {
              text(
                'Ooh… Thank you. This feels like Deja-vu. Mr. Robert celebrated almost all my birthdays here… That was the last time before he… lost it. Ehm… Anyway, thanks!',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "Oh, you're so sweet. I've been here for years now it feels like and… I'm… Happy that I've been such a fortunate girl. I could've ended up much worse.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text('Thank you for this, Sir. You know I love secluded, historic restaurants. This was perfect.');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text(
                "Oh… Taking me here on my very first day with you… It's really… special. You didn’t perhaps know Mr. Roberts by any chance? He was my first Master. Before you bought me earlier today.",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text('Oh, Mr… ');
              show(s.pcLastName, '$pcLastName');
              text(
                ' was it? This is… Wow… I love this place. How did you know? Have you seen me here with Mr. Robert perhaps? He was my old dadd… I mean, Master, before you bought me earlier today. ',
              );
              if (s.masterage >= 40) {
                text('Somehow, you kinda remind me of him…');
              }
            }
            text(' ');
            if (t.ran === 3) {
              text(
                "I… I never imagined sitting here 12 hours ago when I woke up in Kymanto Hall's horribly cold slave quarters. This feels like a fairytale. I feel like a princess who's just been saved from her worst nightmare. Thanks, Mr. Ro… I mean, ",
              );
              show(s.pcLastName, '$pcLastName');
              text('. You are… very generous.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 2) {
          text(' ');
          if (t.ran === 1) {
            text(
              'Haha… Never imagined this. Sitting at this place… I usually celebrated my birthdays by drinking booze, go skinny dipping in dangerous lakes and eating roasted wrool-cats.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'This sure beats a roasted wrool-cat. I think that was what I had for my 18th birthday if I remember correctly. Haha…',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Hey, stop it… Now you're making me feel really special… I'm a raider girl, not some fancy Amber Mall fanatic. But I'll have the chow. ",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 3) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Oh, Sir… You didn’t have to do this. I'm from a humble upbringing. I've lived months without even owning my own clothes. This is too much. But thanks, anyway.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('I… I don’t know what to say. Wow. Thanks. You didn’t have to do all this.');
          }
          text(' ');
          if (t.ran === 3) {
            text("You're the first Master… Well, person even, that's ever done something like this for me. Thanks!");
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 4) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Birthdays… We usually never celebrate birthdays in this way up in New Eden. We just make a sacrifice for the special deity that… Ah, never mind. Thanks! Of course, I'm grateful.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text("Haha, really? Wow. This isn’t something I'm used to. ");
          }
          text(' ');
          if (t.ran === 3) {
            text(
              "Wow, thanks. I'm really not into birthdays usually. We never celebrate them in New Eden like you Ikaanians do down here. But thanks, anyway.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 5) {
          text(' ');
          if (t.ran === 1) {
            text(
              'This is… Something unimaginable to me… Sorry if I don’t know how to act. I mean… (Whisper) Miss Devious used to celebrate our birthdays by inviting customers for these special "try nights". There was as many invitations as the unlucky girl\'s age. Last session for me, there were 25 men who… Oh, sorry. Not a good subject of conversation.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('Wow. Thanks. You can celebrate me five times, even ten times, before I ever get used to this.');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'I am very, very grateful, Sir. This is not what I expected. A girl from Miss Devious learned that her birthday was special in a completely different way…',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 6) {
          text(' ');
          if (t.ran === 1) {
            text("This is nice. And I think I deserve it after all! Haha. Okay, I'm in on the party! ");
            if (s.hadparty === undefined) {
              text('Maybe invite some cool people later and throw a trance night at our home?');
            }
          }
          text(' ');
          if (t.ran === 2) {
            text('Yes! I never say no to a party! ');
            if (s.hadparty === undefined) {
              text(
                "Let's continue this at home later, okay? Maybe some psy-trance, good drugs and cool people? Would be RAD.",
              );
            } else {
              text('We did good earlier today on that point, haha…');
            }
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'Rad! A party. At the Golden. Nice. So, I guess we could order some extra wine later, hey? Haha… I wanna remember this day. Or… Maybe not (giggle)!',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 7) {
          text(' ');
          if (t.ran === 1) {
            text('Nice and sophisticated. Thanks! ');
            if (t.npc.status !== 10) {
              text(
                "But really, come on. I'm a servant, not your wife. This could've been much less… Fancy. (polite smile).",
              );
            } else {
              text('You really know how to treat your wife nicely.');
            }
          }
          text(' ');
          if (t.ran === 2) {
            text("Wh… What's this? Okay, thanks, I guess. Sorry if I feel a bit shocked. This took me off-guard.");
          }
          text(' ');
          if (t.ran === 3) {
            text("Well, well, what's all this? Thanks");
            if (t.npc.status === 10) {
              text(', husband');
            }
            text('!');
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 8) {
          text(' ');
          if (t.ran === 1) {
            text("Oh, nice! You really do like me, don’t you? Haha… Anyway, trust me, I'll enjoy this.");
          }
          text(' ');
          if (t.ran === 2) {
            text('You sure know how to impress the young girls here, do you? Haha. Thanks!');
          }
          text(' ');
          if (t.ran === 3) {
            text('Oh yeah, this will be super-sweet. Thanks! You know how to impress me (smile).');
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 9) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Hombre! Good show, man! This is exactly what I wanted. I've been waiting all fucking day for this initiative.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'Due time, hombre. What the hell, had this Latina wait all fucking day for her party. Haha. Your turn to go down on me tonight, okay? Haha, just kidding.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'Hey man, this was about time. Now, treat this Latina like your fucking princess for a week and I might forgive you for not celebrating me earlier, okay (cocky smile)!',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 10) {
          text(' ');
          if (t.ran === 1) {
            text('Yikes… Wow… This is… Fantastic. I guess. There were no birthday presents in that prison camp.');
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'Wow. This. Was unexpected. Are you sure you can afford it? What do you want in return? Anyway, thanks, I guess. I mean, thanks.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text("Do we really have time for this? I'm not very special. ");
            show(t.age, '_age');
            text(' is nothing to celebrate really.');
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 11) {
          text(' ');
          if (t.ran === 1) {
            text(
              'Oh, for real? Celebrate me? Haha, the slave master doing all this for his simple servant... (Smile) Anyway, thanks!',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('Oh, thanks. I didn’t expect this when I woke up today. I… Appreciate it.');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'Thank you. How… attentive of you to remember. Or maybe you didn’t know? My parents took me here for my birthdays. Long ago. Before everything. This is like walking inside a memory almost.',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 12) {
          text(' ');
          if (t.ran === 1) {
            text(
              'Master don’t need to celebrate his humble slave like this. But she is eternally grateful. Like Shintzo, the golden dragon, sitting inside The Golden Dragon. Haha.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'I cannot believe this. It doesn’t feel real. Thank you, Aramato. I mean, Master. I am humble and grateful.',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text('There is no need to celebrate me. Please, Shishou, you didn’t have to do all this.');
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 13) {
          text(' ');
          if (t.ran === 1) {
            text(
              'Really? Oh, thank you, I guess. You have qualities that differentiate you from other slave owners. I respect and admire that. ',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "I really appreciate this, but it is surely not necessary. Please, let me do something for you in return when we get back. You know you're able to use your servant. There's no need to impress me or anything.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'This is a nice gesture. And despite our agreement, you really want to befriend me? I appreciate and respect that.',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 14) {
          text(' ');
          if (s.broway <= 19) {
            text(' By the Moons, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(
              '. Your brother always took me here for my birthday as well. Haha, you really are taking on the traditions. That makes me a happy and comfortable slave. A HUGE thank you! Master (smile). ',
            );
          }
          text(' ');
          if (s.broway >= 20 && s.broway <= 29) {
            text(
              " Oh, I'm not used to this. Not at all. Your brother never saw me as something he needed to impress. I am honestly thankful and very, very happy that you're at least trying to walk a generous path with me. ",
            );
          }
          text(' ');
          if (s.broway >= 30) {
            text(
              ' This is… Like a fairytale. So unreal. … Your brother always celebrated my birthdays by upping his… sadistic ways. Rougher sex, taste a new whip at breakfast or extending the number of seconds I had to deepthroat his cock. I think my record was three minutes and… Oh, sorry. Bad choice of conversation. Ehm. Thanks! I really appreciate it! ',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 15) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Haha! You're really a prince, aren’t you? Saving girls from slavery, buying them dinners, and celebrating their birthdays. Oh, Moons. Thank you.",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              'Haha, no way? Mr. Furry usually celebrated our birthdays with a gangbang – "Banging the birthday girl - $150". It was extremely popular. I\'m used to get soiled, not spoiled! Thank you. ',
            );
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'Wow. You\'re a prince. This is far better than the "Banging the birthday girl" orgies we had at Furry\'s. Thanks! (smile)',
            );
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 16) {
          text(' ');
          if (t.ran === 1) {
            text(
              "Oh, Moons, this is really sweet of you. I remember how Aimee used to celebrate my birthdays with her special raisin-stuffed sourdough bread. Ehm. There's no question I prefer this over her half-hearted attempts! ",
            );
          }
          text(' ');
          if (t.ran === 2) {
            text('Oh, thank you! You really do like to make my birthdays special (wink).');
          }
          text(' ');
          if (t.ran === 3) {
            text(
              'Wow. This is fantastic. Almost as good as when we celebrated my first birthday, if you remember, Mr. ',
            );
            show(s.pcLastName, '$pcLastName');
            text("? Haha. You're really an opportunity guy.");
          }
          text(' ');
        }
        text(' ');
        if (t.birthid === 17) {
          text(' ');
          if (t.ran === 1) {
            text(
              'Wow. Okay, so you want to celebrate my special day by taking me here. How nice. My dad always arranged a special house party with guests, musicians and catering. But.. ehm, this will be fine too.',
            );
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Thank you for taking me here. A simple act perhaps but it's the thought that counts. My mom taught me that.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text("Nice. Thank you (strained smile). I… like this place. It's simple and rustic.");
          }
          text(' ');
        }
        text(' ');
        if (t.birthid >= 18) {
          text(' ');
          t.rand = random(1, 20);
          text(' ');
          if (t.rand === 1) {
            text('Wow... The Golden Dragon? You really went all out. I feel like royalty tonight!');
          }
          text(' ');
          if (t.rand === 2) {
            text('I’ve always wanted to come here! How did you know?');
          }
          text(' ');
          if (t.rand === 3) {
            text('The lanterns, the music, the smell of the food… This place is magical. Thanks!');
          }
          text(' ');
          if (t.rand === 4) {
            text('Ikaanos has so many spots, but this? This is the best birthday surprise ever.');
          }
          text(' ');
          if (t.rand === 5) {
            text('You remembered I mentioned this place... Thank you.');
          }
          text(' ');
          if (t.rand === 6) {
            text('Are you trying to spoil me? Because it’s working.');
          }
          text(' ');
          if (t.rand === 7) {
            text('This is the kind of place you see in romance novels. I can’t believe we’re actually here.');
          }
          text(' ');
          if (t.rand === 8) {
            text('Look at those koi under the trees out there in the patio! This place is great.');
          }
          text(' ');
          if (t.rand === 9) {
            text('This place is so beautiful. Thanks for taking me.');
          }
          text(' ');
          if (t.rand === 10) {
            text('You remembered it was my birthday...That’s so sweet.');
          }
          text(' ');
          if (t.rand === 11) {
            text("I can't decide what’s better - the view, the food… or the company (smiles).");
          }
          text(' ');
          if (t.rand === 12) {
            text('You know, this might just be the best birthday I’ve ever had.');
          }
          text(' ');
          if (t.rand === 13) {
            text('This restaurant is legendary... and I’m here. With you. On my birthday. Wow.');
          }
          text(' ');
          if (t.rand === 14) {
            text('Do you hear that music? The band is playing my favorite song. Is this all planned?');
          }
          text(' ');
          if (t.rand === 15) {
            text('You didn’t have to do all this... but I’m so glad you did.');
          }
          text(' ');
          if (t.rand === 16) {
            text("The lights here make everything glow. It's such a nice place. Thanks for taking me.");
          }
          text(' ');
          if (t.rand === 17) {
            text('I feel really special. Thanks for taking me.');
          }
          text(' ');
          if (t.rand === 18) {
            text('Ikaanos really knows how to do luxury, but you? You made it perfect.');
          }
          text(' ');
          if (t.rand === 19) {
            text('Promise me we’ll come back here someday... maybe for another birthday?');
          }
          text(' ');
          if (t.rand === 20) {
            text('I really love The Golden Dragon. Thanks for taking me, ');
            show(s.callname, '$callname');
            text('!');
          }
          text(' ');
        }
        text(' ');
      } else {
        text(' ');
        if (t.willpower <= 4) {
          text(' ');
          if (t.ran === 1) {
            text("Oh… I am… So thankful for this, Master. You are the very, very best. I'm all yours.");
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "You didn’t have to do all this for your humble slave, Master. Please, let's go back. I should service you instead.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text('This is too much. The only birthday we should celebrate is yours, dear Master (fake smile).');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran === 1) {
            text("Oh, please fucking kill me. I'm still very upset and hurt… Okay?");
          }
          text(' ');
          if (t.ran === 2) {
            text(
              "Okay, whatever. But don’t think I'll start loving you or throwing my mouth around your cock just because you want to celebrate me.",
            );
          }
          text(' ');
          if (t.ran === 3) {
            text('This will not change anything, okay?');
          }
          text(' ');
          t.mad = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.twobirth === true) {
      text(' ');
      t.ran = random(1, 3);
      text(' ');
      if (t.ran === 1) {
        text('Thanks for taking us out like this. Much appreciated.');
      }
      text(' ');
      if (t.ran === 2) {
        text("We're both glad to get this opportunity for some… recovery and celebration, aren’t we, ");
        show(s.avIn_girlname, '$avIn_girlname');
        text('?');
      }
      text(' ');
      if (t.ran === 3) {
        text('This was… Nice of you. Thanks.');
      }
      html('<br><br>');
      el('strong', {}, () => {
        show(s.avIn_girlname, '$avIn_girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("Yeah. I hope the cake's good though (smile).");
        }
        text(' ');
        if (t.ran === 2) {
          text('Oh, yeah. Of course, ');
          show(s.girlname, '$girlname');
          text('. Thanks!');
        }
        text(' ');
        if (t.ran === 3) {
          text('Yeah, really nice. I appreciate it as much as ');
          show(s.girlname, '$girlname');
          text('.');
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.corahouse === true) {
    text(' ');
    t.ran = random(1, 2);
    text(' ');
    t.girlid = t.gengirlid;
    text(' ');
    el('strong', {}, () => {
      show(t.gengirl, '_gengirl');
      text(':');
    });
    text(' ');
    el('em', {}, () => {
      text(' ');
      if (t.girlid === 1) {
        text(' ');
        if (t.ran === 1) {
          text("Wow… Are you seeing this? We must be standing in front of a First Wave shrine. It's… It's amazing.");
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "Yikes… This house. It was probably built just years after humans touched ground on Raana. It's a freaking first-wave shrine. Look at the pillars. How old can it be? 400 years maybe?",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.girlid === 2) {
        text(
          ' This is a perfect raider den. Watch out, man. I don’t want to return to Ikaanos alone. Those boatsmen will sell me to a group of bandits for sure. Wait, that might not be such a bad idea. Haha! ',
        );
      }
      text(' ');
      if (t.girlid === 3) {
        text(' Are… Are we really going inside? Doesn’t look safe. ');
      }
      text(' ');
      if (t.girlid === 4) {
        text(' Hah! An old Esterhazy shrine. This was built by my people. Must be… ancient… ');
      }
      text(' ');
      if (t.girlid === 5) {
        text(' Hey, Master… The mosquitoes here are monstrous. We should get going.  ');
      }
      text(' ');
      if (t.girlid === 6) {
        text(' Wow… Seriously? This looks like a mini-Academy or something. (Laughs) Out here? ');
      }
      text(' ');
      if (t.girlid === 7) {
        text(" Neat little hunter's cottage, right? Haha. I should've had my old Ferenc camera with me. ");
      }
      text(' ');
      if (t.girlid === 8) {
        text(' Moonshit… This is depressing. ');
      }
      text(' ');
      if (t.girlid === 9) {
        text(' Hey, hombre… We should get moving. My crucifix is burning. This place is evil. ');
      }
      text(' ');
      if (t.girlid === 10) {
        text(
          ' Wow… Looks old. Man, walking out here reminds me of the prison camp. I can smell it from here. The pain… The filth… We must be close. ',
        );
      }
      text(' ');
      if (t.girlid === 11) {
        text(' ');
        if (s.quest_aria === 4) {
          text("Why are we stopping at this old pile of rocks? We have work to do. Let's get moving.");
        } else {
          text("Okay, let's do some exploration now that we've cleared this area.");
        }
        text(' ');
      }
      text(' ');
      if (t.girlid === 12) {
        text(
          ' Master… This looks very similar to the miniature decorations my father used to build in his garden. Fascinating. ',
        );
      }
      text(' ');
      if (t.girlid === 13) {
        text(' Oh, look. Over here. Dandar flowers. Perfect for migraines. Let me just gather a few. ');
      }
      text(' ');
      if (t.girlid >= 14) {
        text(' ');
        if (t.ran === 1) {
          text("There's something wrong with this place…");
        }
        text(' ');
        if (t.ran === 2) {
          text('I don’t like this place at all.');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.cafesay === true) {
    text('  ');
    if (t.girlid === 1) {
      text(' ');
      if (t.ran === 1) {
        text(
          'My father spoke about aliens all the time. You know he actually constructed a device in that old apartment we used to live in? For communicating with the gate builders. Took him a whole year. Sadly, it melted on his first attempt…',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "Yeah. I know. They screwed my family over so many times. That's why we were poor. My father and mother are both too kind for this world.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text("Oh! I remember how my father tried to teach me SkyWrite. It's really advanced stuff.");
      }
      text(' ');
      if (t.ran === 4) {
        text("That's true. Haha!");
      }
      text(' ');
      if (t.ran >= 5) {
        text('I don’t know. All this just reminds me that I have to take another science course, haha.');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 2) {
      text(' ');
      if (t.ran === 1) {
        text(
          "Who really cares? Of course we're not alone. We wouldn’t be on this moonforsaken planet if we hadn’t run into those damn gates.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text("I agree. It's better to rob them, or what do you say, husband? Haha! Cheers. ");
        if (t.willpower >= 30) {
          text('Yew… Damn this coffee is made for children. No taste with all this milk in it.');
        }
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'Wow… You could as well be talking about Greek gods or something. Those are as alien to me as all that Esterhazy shit.',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text("Yeah, I get it. That's a man talking right here. Haha. Cheers, husband.");
      }
      text(' ');
      if (t.ran >= 5) {
        text(
          "You're probably wrong because that's not something we humans should dwell deeper into. Might become insane or something.",
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 3) {
      text(' ');
      if (t.ran === 1) {
        text("Yeah… That's so fascinating. It really is.");
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'I agree. Some are so skilled they could trick you into selling yourself into slavery. Haha. I should know.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('SkyWrite. That sounds so professional. Like a peaceful version of Skyguard.');
      }
      text(' ');
      if (t.ran === 4) {
        text('There are still so many secrets left out there. Fascinating.');
      }
      text(' ');
      if (t.ran >= 5) {
        text("Truly fascinating, husband. I've learned something new today.");
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 4) {
      text(' ');
      if (t.ran === 1) {
        text(
          "I've never really had the time to bother about all that. Ben too busy staying alive. But yeah, it's fascinating. Can't argue with that.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text("Haha. Funny, husband. You know that you're sitting opposite a saleswoman, right?");
      }
      text(' ');
      if (t.ran === 3) {
        text('Games, codes… Really never had any interest in that, husband. But I get the point.');
      }
      text(' ');
      if (t.ran === 4) {
        text(
          "I know. Think what else might dwell on that continent. I've heard stories from travelling Davidians. We've been to places. Our boats have ventured far from Irendoria. But it gets really dangerous once you travel outside the archipelago. Sea-dwelling monsters, great storms… ",
        );
      }
      text(' ');
      if (t.ran >= 5) {
        text('What is time? Really. Just something people have made up.');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 5) {
      text(' ');
      if (t.ran === 1) {
        text("Oh, I've never had any time thinking of such matters, husband. It's way over my head.");
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "I… I guess you're right. The only vendor I've truly known is Miss Devious. I know her mind. Every crevasse of her body… And she's a demon. Inside and out.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('Oh… My head just hurts talking about all this, husband.');
      }
      text(' ');
      if (t.ran === 4) {
        text("I know. It's incredible.");
      }
      text(' ');
      if (t.ran >= 5) {
        text('So fascinating. Even if I only understood 10% of what you just said, husband.');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 6) {
      text(' ');
      if (t.ran === 1) {
        text('While we have enough to look at down here on Raana. Haha. Can I have another coffee, husband?');
      }
      text(' ');
      if (t.ran === 2) {
        text("I agree. I've been fooled so many times. It's incredible.");
      }
      text(' ');
      if (t.ran === 3) {
        text('Games. You mean like on ENSYS units? Cool.');
      }
      text(' ');
      if (t.ran === 4) {
        text("I know, right? It's really fascinating all that stuff about the Mastersphere.");
      }
      text(' ');
      if (t.ran >= 5) {
        text("Wow… My mind hurts. Like it's been expanded by something big.");
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 7) {
      text(' ');
      if (t.ran === 1) {
        text(
          'Oh. I know. I wrote a report on that once. And the fact that thousands of people here in Ikaanos believe that the gates, haha, yeah, even Earth, is just one big hoax. That we\'ve lived down here for millions of years. Earth is just a fairy-tale made by the rulers to control us. "Do as we say. Build big space ship one day. Return home to the promised planet". ',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "Or… You can try to take them in the right way. Like talking them down. What you just said is a typical response from one who's been tricked too many times. Haha, let's drink to that, husband.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('Yeah, fascinating. How one programming language could change so many things back on Earth.');
      }
      text(' ');
      if (t.ran === 4) {
        text(
          "Haha. Indeed. That reminds me about those cultists that believe Earth is just a hoax made up to control us. Brotherhood of Ryzan? Fascinating people. Maybe they're right? What do we really know about the past? A lot of it was lost during The Dark Ages. Right after The Severance.",
        );
      }
      text(' ');
      if (t.ran >= 5) {
        text(
          "Wow. This discussion has really expanded my mindset. Feels like I've taken magic mushrooms or something.",
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 8) {
      text(' ');
      if (t.ran === 1) {
        text(
          'Such thinking will poison your mind, hombre. I believe that those gates and this Earth place is just something the Spherries have made up to control us. It all sounds too unrealistic. Only fools believe in fairy-tales. Wow, this really gets my head spinning.',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text("Haha. You're funny. My dear el marido. Only trust in your self.");
      }
      text(' ');
      if (t.ran === 3) {
        text("Games are for kids. But I'm glad some kids made all that happen. Haha.");
      }
      text(' ');
      if (t.ran === 4) {
        text("I know, hombre. You're so right!");
      }
      text(' ');
      if (t.ran >= 5) {
        text('Fascinating. My man is a wise philosopher!');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 9) {
      text(' ');
      if (t.ran === 1) {
        text("I don’t care much about all that but it's really fascinating!");
      }
      text(' ');
      if (t.ran === 2) {
        text('I know. They trick me all the time. Bastards.');
      }
      text(' ');
      if (t.ran === 3) {
        text('Games. I wish I had more time for that. But yeah, fascinating how it could evolve like it did.');
      }
      text(' ');
      if (t.ran === 4) {
        text("Wow, that's so cool! Haha, I never knew it worked like a factory.");
      }
      text(' ');
      if (t.ran >= 5) {
        text(
          "Your brain is so… magnificent, husband. Haha, was that the right word. I'm really fascinated by all the things you say. (smile)",
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 10) {
      text(' ');
      if (t.ran === 1) {
        text(
          "Yeah, I've been thinking about that a lot. You've heard about the rumored stone that's supposedly buried in a vault underneath the Academy? Some form of space debris from an alien civilization that they found here before the Severance. Highly radioactive but stuffed with odd-looking hieroglyphs that might be used to get the stargates working again. At least that's what I've heard during my days there as a child. Before the prison camp.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text('I agree. Couldn’t say it better myself. Haha. Cheers, husband.');
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'I actually took a course in SkyWrite when I was a kid at the Academy. I only lack a personal computer. And the interest in coding something. Haha.',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text("I know. It's really fascinating. All those books and all that lost knowledge.");
      }
      text(' ');
      if (t.ran >= 5) {
        text(
          "It's an interesting way of putting it. Fascinating. I believe in the Temper-Lindblom theory regarding time. But that's another story.",
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 11) {
      text(' ');
      if (t.ran === 1) {
        text(
          "Yeah. Exactly. Just spend one year with forest-dwellers and you'll hear all this amazing stuff. I've spoken to undisturbed tribalists north of Beryll and they can tell you fascinating stories about lights, flying spaceships and alien races. It can't be post first-wave drones or the second wave they're referring to. I personally believe it's other intelligent creatures.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "You shouldn’t be so angry, husband. Don’t scold ordinary, hard-working people. They're just trying to survive. Survive the hardships… Fooling a fat Spheremaster kid every now and then is just good sportsmanship. ",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "Fascinating. All this computer stuff. It was apparently a big thing in the old world. Now, we've got other stuff to take care of first. The revolution. The oppression. Then we can start building computer machines again. ",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          "Yeah, I know. It's fascinating, isn't it? And that they are actually in control right now makes me nauseous. It's so wrong.",
        );
      }
      text(' ');
      if (t.ran >= 5) {
        text("Wow. Time… Something we're always lacking… Too bad. There's so much to do down here on Raana.");
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 12) {
      text(' ');
      if (t.ran === 1) {
        text(
          "Mast… Husband. Talking about the other people could summon evil spirits. But it's fascinating, I know. I think about it too sometimes.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "You can either be Uso-tsuki, or Meiyo aru, honorable. My father follows the teachings of the latter. I agree it's really something you should think deep about. Oh. This coffee is so nice. Raikans only do tea good.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text('Oh, I learned something new today. Thank you, husband.');
      }
      text(' ');
      if (t.ran === 4) {
        text("I know. It's really special. I think about it sometimes. So deeply that I cannot sleep at night.");
      }
      text(' ');
      if (t.ran >= 5) {
        text("Your mind is like a God's, husband. Truly amazing. Thank you for enlightening me today. ");
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 13) {
      text(' ');
      if (t.ran === 1) {
        text(
          "Really fascinating. I agree that there are some undiscovered facts we still need to gather to confirm or debunk that mystery. But it's for certain that we're not alone. ",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "Haha… You're really funny. Don’t know if I believe you, but this has surely made me look at it from another perspective. ",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'And what a history. Programmable nanites, capable of terminating all viruses, bacteria and cancer cells. Then, when rapid tissue and bone regeneration became reality, things really went… What do they call it? Oh, it went "sci-fi"! Haha. Fascinating. ',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text('I know, right? So fascinating. ');
      }
      text(' ');
      if (t.ran >= 5) {
        text('Time is one of the great mysteries in the universe. Utterly fascinating.');
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 14) {
      text(' ');
      if (t.ran === 1) {
        text("Thinking about other beings from… up there… almost frightens me. But it's also fascinating. ");
      }
      text(' ');
      if (t.ran === 2) {
        text("Haha… You're so funny. And absolutely right!");
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "Wow. That all sounds so alien. But it's fascinating. You're good at telling stories, husband. And presenting facts!",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          'I know, right? It truly is fascinating. I need to read more about that when we get back home to the mansion.',
        );
      }
      text(' ');
      if (t.ran >= 5) {
        text(
          "Wow. It's like I understand it better now. I know we've discussed this before but you explain it so well. Like a true teacher (smile).",
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 15) {
      text(' ');
      if (t.ran === 1) {
        text(
          "You think so? Well, surely those who built them stargates up there. The passageways or whatever they're called. They must still be around, right?",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text("Oh, Moons. I know. Trust me, husband. I'll leave that punishment for you, dear.");
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'History indeed. A long time ago. But… The start of a new era, just as you say. After that horrible war and everything.',
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          "Oh, I think I've seen them. Out during my adventure years. It's magic. This entire planet is full of it – a force of some kind. It's sad we humans are too occupied with raping ourselves back into the medieval times.",
        );
      }
      text(' ');
      if (t.ran >= 5) {
        text("Ehm, I'm not much into that but I guess you're right. ");
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 16) {
      text('  ');
      if (t.ran === 1) {
        text(
          "You think so? The priest in Stokke Hills thinks The Severance is just made-up bullshit. A story to give the humans on Raana hope that there's something better. I dunno what to believe. ",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text('Oh, you got that right, husband! My bloody sister is one of them. Haha!');
      }
      text(' ');
      if (t.ran === 3) {
        text("That's way over my head, even if I do enjoy a deep dive into old earthian lore books.");
      }
      text(' ');
      if (t.ran === 4) {
        text(
          "Oh, I know. And I've seen it myself. That phenomenon always seems to happen when I'm outside at night. What do you think it is? A big light? A huge mirror? Or… The Moon sending signals to the priests?",
        );
      }
      text(' ');
      if (t.ran >= 5) {
        text("Ehm, who knows? At least I'm happy to be spending time with you, husband.");
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 99) {
      text('  ');
      if (t.ran === 1) {
        text('CC');
      }
      text(' ');
      if (t.ran === 2) {
        text('CC');
      }
      text(' ');
      if (t.ran === 3) {
        text('CC');
      }
      text(' ');
      if (t.ran === 4) {
        text('CC');
      }
      text(' ');
      if (t.ran >= 5) {
        text('CC');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.resttalk === true) {
    text('  ');
    t.ranney = random(0, 2);
    text(' ');
    if (s.tookwine === true) {
      t.ranney += 1;
    }
    text(' ');
    if (t.girlid === 1) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text('So, Lovisa. Tell me about your sister. Tori. ');
          if (s.owntori !== 1) {
            text("It's too bad she's not here with us right now.");
          }
          text(' ');
        }
        text(' ');
        if (t.ranney === 2) {
          text(
            'Could you tell me more about your mother? She must have been, I mean, is, a very warm person, considering the daughter she raised.',
          );
        }
        text(' ');
        if (t.ranney === 3) {
          text(
            "So, Lovey, I wanna know a really awkward or strange incident from when you lived with Mr. Robert. Please! It's good gettin' it all out in the open.",
          );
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
        text(' ');
        if (t.ranney <= 1) {
          if (s.owntori !== 1) {
            html(
              "Yeah. I know. That's so sad. She has to work at that… that place over at Virax. Please. I urge you to investigate if you can… free her from her slavery so she can come live with us. Whenever she becomes available. Anyway… <br>" +
                '<br>',
            );
          }
          text(
            " What's really special about Tori is that she's kinda my opposite. That's why she always got into so much trouble. But we still got along nicely together. We were Yin and Yang – a complete sphere when we were together. She's hot-headed, impulsive and a true dreamer. She wished to become an explorer and adventurer, but lacked the physical Strength to compete against other kids. Just like me. ",
          );
        }
        text(' ');
        if (t.ranney === 2) {
          html(
            "My mother? Oh. Well… She was such a nice woman (warm smile). Why… Why am I always talking about her in past tense. She is still alive. She's somewhere out there in the grey, nameless masses.  <br>" +
              '<br>' +
              ' She always used to sing for me and Tori, even after we ended up at Mr. Robert\'s. Songs from Earth. Most were in the Scandi tongue, from her grandmother, who refused to utter a word in Raanic, or English as the professors call it. Mamma also taught me to repair clothes, tend to wounds, make dinner and all that other domestic stuff. I say "me", because Tori was mostly out in the yard at Erenor and played with the boys, dreaming of becoming an adventurer. <br>' +
              '<br>' +
              ' Our father was also kind, but so busy with his work. He spent most of his days at his repair dungeon, fixing broken computers and extracting gold from circuit boards. Which gave us food on the table… Until the famine struck and forced us into slavery. ',
          );
        }
        text(' ');
        if (t.ranney === 3) {
          s.wpic = 3;
          if (t.masterlove >= 70) {
            html(
              "(Drunken, incoherent voice) Well… Haha… Sho… Ehm, okay. Let's see. I have to admit he didn’t do anything to me personally that wasn’t a display of love, but he did stuff to Tori that I've almost forgotten about… Damn. He… Punished her more often than me… I mean, he… He was mad at her because she didn’t do as he said. She shouted at him at times, calling him bad words… Pervert, sicko, stuff that I didn’t agree with. <br>" +
                '<br>' +
                " Anyway, I remember how he… Spanked her several times, down in the basement. And one time he… He shamed her. A popular way of punishing slaves in Ikaanos, but almost never happened in Robert's household. He forced her to wear… this… almost no clothes at all… Walking around an entire day. She got more silent after that incident.",
            );
          } else {
            t.no = true;
            text(
              "(Slurred voice) Wow, what? No… Sorry. I kinda like you but I'm not comfortable enough to take things that deep. Not right now… Oh, sorry. That came out wrong. Haha!",
            );
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> You need to raise your wife's <strong>Affection</strong>" +
            ' to Loving or higher to reveal awkward incidents from her past! ',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 2) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text(
            "So, Rebecca, what was the strangest thing you ever saw in the jungles when you were a raider? I know we've talked about it before, but it's so fascinating.",
          );
        }
        text(' ');
        if (t.ranney === 2) {
          text('Okay, Rebecca. I want an honest answer. What is your ultimate, finest, and most precious dream?');
        }
        text(' ');
        if (t.ranney === 3) {
          text(
            "Did something bad ever happened to your as a child, while growing up with your brothers on the streets? It's okay if you don’t want to discuss it.",
          );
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
        text(' ');
        if (t.ranney <= 1) {
          html(
            "Ehm… Okay. Didn’t I tell you about them ruins? The forgotten city? Oh, wait, that reminds me somethin' I never did tell you about back before. Sorry. A bit drunk right now. Haha. <br>" +
              '<br>' +
              " Anyway, once, when we escaped this group of bounty hunters, we went deep into Celior, up toward the mountains. We walked every day for two whole weeks, just to be sure we've lost them. Through wild brooks, down deep valleys and over marshy forests with water up to my tits.    <br>" +
              '<br>' +
              " So, finally, after an endless push through the wilds, we reached this huge gorge, with not a fucking sign of human activity. Never. Must've gone unnoticed even by the local tribalists in those woods. It was deep, with a hidden cave that we reached after crawling through a small passage way. Was the best hideout ever. <br>" +
              '<br>' +
              ' But… Inside that hideout, we found some really weird shit. I don’t know if it was the mushrooms we took that night or the fatigue some of us felt. However, we spotted a heap of odd-looking bones. It was… humanlike, but still… not human. Wearing some form of metal shit over his breast. It freaked us out. The deep eye sockets staring at us from that huge skull. So, we left, and fled down toward Haalu. Made it back to Celior after another three weeks. Lost one guy to a lizard. I got poisoned by a plant… But all in all, a pretty awesome adventure.  ',
          );
        }
        text(' ');
        if (t.ranney === 2) {
          text(' ');
          if (t.masterlove >= 90) {
            text(
              "Would probably be spending my life with you. I've learned what true love is after marryin my honeypot. Haha. Anyway… If you want details… ",
            );
          } else {
            text(
              "Hmm… I'd really like to become a powerful and respected tradeswoman in Ikaanos. Striking deals, actively hitting against highwaymen gangs, and clearing the path to make my life really fucking luxurious and surround myself with wealth. Yeah, that's a dream I have. Since I've lived in such destitution most o' my life.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 70) {
            html(
              "(Drunken voice) Okay, you wanna hear… some nasty details? That turns you on, asshole? Haha… Just kidding, honeypot. Okay, there's a lot of fucking sick shit that've happened to me. <br>" +
                '<br>' +
                ' Once, when I was eleven or twelve, I got kidnapped by a Dockgrave grunt who gathered a couple of young girls to satisfy a Spheremaster in a private chamber down below the tavern. Yeah, the worst kind of people. We were five or six girls, and he had a bag of whips and chackles that were obviously meant for us. <br>' +
                '<br>' +
                ' Anyway, he never got to it. Messed with the wrong girl. The others were crying and sobbing, but I took this candle holder and gouged his eye out. Then I led all the girls out through a window. I remember how the incident was covered up, but a group of fucking Space Marines were there investigating the whole shit. Haha…Cheers to the Mastersphere!',
            );
          } else {
            t.no = true;
            text(
              "Yep… It's good that it's okay because I don’t wanna okay? There were some incidents and… Now I just wanna enjoy this wine. And maybe a good fuck tonight! ",
            );
            s.w_specialsex = true;
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> You need to raise your wife's <strong>Affection</strong>" +
            ' to Loving or higher to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 3) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text(
            'So, Amelia. Could you tell me something interesting about your past? From the time when you lived together with your sister and mother?',
          );
        }
        text(' ');
        if (t.ranney === 2) {
          text('Alright. I wanna hear more about your mother. Who was she? Where is she now?');
        }
        text(' ');
        if (t.ranney === 3) {
          text(
            "Who was your father? What did he do to you and your sisters? I know you're not particularly fond of him.",
          );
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
        text(' ');
        if (t.ranney <= 1) {
          html(
            "Ehm… Alright. One could divide that into two sections, with my father, and without my father. It was tough when my father lived. He pimped my older sisters, gambled all our money away at Dockgrave and Furry's, while trying to hunt for pelts and prepare them in our workshop. Him being away in the jungles for several weeks at a time saved us from even more cruelty. <br>" +
              '<br>' +
              ' Fortunately, I was too young to get into his "sphere of interest" so I lived mostly unknowing about what was really going on. After he died, things changed. We were free. We had such dreams and planned to take the tanning business to new heights. And it was okay for a year or so, before the burden of supporting all us kids became too much for mother. <br>' +
              '<br>' +
              ' She and my younger siblings got into the laundry business, my two older sisters took the scavenger\'s path, while mother found a position for me at a Whitehaven household. But the gentleman there saw me as "free game" and… I had to grew up quickly… Sorry. I took a couple of extra steps there. Congratulations on arranging this fine evening, husband!    ',
          );
        }
        text(' ');
        if (t.ranney === 2) {
          html(
            'My mother? Oh. Okay. She was beautiful when she was younger. Rumors say that she worked as a prostitute for a couple of years before having us, and that my oldest sister was actually my half-sister. But anyway, she met this low-life grunt who later became my father and everything started to go downhill in her life after that.  <br>' +
              '<br>' +
              ' Even if she was free, my mother acted as his toy. She had no choice, really. Life was tough. Lots of famines back then. Hunger and destitution everywhere. The new republic had just formed and a civil war was going on... <br>' +
              '<br>' +
              ' The first time I saw her genuinely happy was after my father got torn to shreds by that lizard. We lived alone for over a year and… things were really, really nice. A touch of paradise. ',
          );
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 70) {
            html(
              "Oh. I don't know if this place is suitable for such a discussion. Anyway? What do you want to know? He… Pimped my oldest sisters, Dainaria and Rachel. Mostly to acquaintances, who came home to us. Sometimes, he lost a card game and didn’t have money to pay the other players. So one of my sisters could end up as a floor crawler for their next card game to pay her father's debts. Awful. <br>" +
                '<br>' +
                ' I also understand that he had sex with my oldest sister, Dainaria, who wasn’t his child. I understood that later. That… he picked up mother and Dainaria when she was a new-born. And it was so weird… Father treated Dannie like a princess sometimes, making my mother jealous. He played evil mind-games on them. And enjoyed it. Well… at least he got what he deserved. Limbs torn by that lizard, and then slowly getting dissolved in stomach acid.  <br>' +
                '<br> Cheers to justice! ',
            );
          } else {
            text("Oh… I… I'm not very comfortable talking about that. It's in the past. Let's just leave it there.");
            t.no = true;
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> You wife's Affection must be <strong>Loving</strong>" +
            ' or higher to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 4) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text("I want to know more about business… Could you tell me all about New Eden's trade secrets?");
        }
        text(' ');
        if (t.ranney === 2) {
          text(
            'I\'ve always wanted to discuss this with someone from "the other side". What is the general perception of us Ikaanians among tribalists and Davidians? What do they think about us? Pre- and post-Border Wars?',
          );
        }
        text(' ');
        if (t.ranney === 3) {
          text(
            "(Slurry voice) Please… Tell me about the worst experience you've had in your life, except being manhandled by those raiders I saved you from.",
          );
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
        text(' ');
        if (t.ranney <= 1) {
          html(
            "Haha… Okay. Well, I don’t know if this will give you anything but… New Eden has been here a century longer than you First wavers. And that still counts, despite the fact that you've lived here for a quarter of a Millenia already. That… And because tribalists, as you call us, Tuwa, have always lived with the land, and not against it.  <br>" +
              '<br> Anyway. The thing is this… ',
          );
          t.rai = true;
          text('  ');
        }
        text(' ');
        if (t.ranney === 2) {
          html(
            "Hahah! Let me just order another ale. Oh… I love these. Westside IPA. Always bought them when I wanted something nice to drink back home. And that's a good example on how we perceive you. Ikaanos is a bustling hub of goodies that we want to lay our hands on.  <br>" +
              '<br>' +
              " We generally dislike the rulers, and feel sorry for the people. I mean, who chooses to live in a crammed place like this? Almost a freaking million people. A million! And I think 7,000 is more than enough in New Eden. However, there's a difference between what we think, Davidians, and what the ",
          );
          linkReplace(
            'Gandevas',
            () => {
              html(
                ' Gandevas <b>' +
                  '(the word Davidians use when they are referring to "the forest-dwellers" – their uncivilized kin)</b>',
              );
            },
            true,
          );
          html(
            ' have to say about you. <br><br>' +
              "The Kingdom of David has open trade agreements with Ikaanos, they exchanged art and culture, made alliances and struck other deals. At least before The Border Wars, which we even won! If we would ask someone in New Eden. The Gandeva people hate you immensely, however. At least those who haven't been properly assimilated. You enslave them, use their daughters as sex slaves, and steal their lands. I'd say their reaction is what one could expect. Too bad they cannot put up a good, organized fight.   ",
          );
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 70) {
            html(
              'Hmm. Haha. Okay. … That must be… an incident during The Border Wars. Me and three of my cousins got caught in an artillery barrage while trying to get to New Tokyo, during a trade mission. It was the first time I experienced the brutality of that war.  <br>' +
                '<br> It was so frightening. You… Well, the republican army, had over 50 of those reverse-engineered ',
            );
            action('howitzers', () => {
              s.tutorial = 181;
              popup('QuestTexts');
            });
            text(
              ' placed along the Gavanda line and they shredded so many square miles of forest. With us caught up in the middle. Two of my cousins died from shrapnel wounds. Fuck… It was… horrible. Worse than those raiders that used me. ',
            );
          } else {
            text(
              "Another day, husband. This is not a place to discuss that. More wine, please. Ah, there's still some… left in the bottle here… Yeah… Mmh…",
            );
            t.no = true;
          }
        }
        text(' ');
      });
      text(' ');
      if (t.rai === true) {
        html('<br><br>');
        t.ran5 = random(1, 5);
        if (s.masterint <= 69 && t.ran5 <= 1) {
          html(
            'Juno holds a surprisingly beneficial lecture over the dinner table that inspires you. Your <strong>' +
              'INTELLIGENCE (+1)</strong> has increased!',
          );
          s.masterint += 1;
        } else {
          text(
            "Despite Juno's great lecture, you fail to raise any skills tonight, maybe due to an excessive amount of wine.",
          );
        }
        text(' ');
      }
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> You need to raise your wife's <strong>Affection</strong>" +
            ' to Loving or higher to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 5) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text(
            "Tell me more about the Cyker guy you served between that odd Mr. Fallon and Miss Devious. It's a chapter of your life I still haven't heard much about.",
          );
        }
        text(' ');
        if (t.ranney === 2) {
          text(
            " I wanna know more about that Miss Devious… Okay… Something you're willing to talk about? Her background perhaps? An odd anecdote?",
          );
        }
        text(' ');
        if (t.ranney === 3) {
          text(
            "It's good to talk about your past, Piper. So, let's hear it. A juicy, detailed story. The worst customer you've ever had.",
          );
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
        text(' ');
        if (t.ranney <= 1) {
          html(
            "Haha. Okay. Well, what can I can say, Master? He was a great example of the conquering, selfless flair that surrounds House Cyker. Those guys really belong in a story, playing the bad guys. How they use their slaves, and their workers. It's terrible. Look at the Assembly plants, and the Loading Facility in The Docks. Horrible conditions.  <br>" +
              '<br>' +
              ' But that was still heaven compared to what I had to endure. I was only there for a short time, several years ago. But the memories are still very clear. (long sigh)  <br>' +
              '<br>' +
              " I served as a milk maid during the first month, feeding their newborns, and satisfying old men with strange kinks. My rack had grown into an impressive size. My… two babes were actually still small back when I served Mr. Fallon. I think that's what draw the attention to Celion Cyker, a high-ranking officer that decided I should be his primary sex slave at his mansion in upper Crow's End. Fortunately, I'd learned to absorb and even enjoy sadistic games, but Celion pushed me to the limits. He forced me to wear huge butt plugs and walk around with double-dildo panties for weeks at a time. I only got a rest from those impressive rods when he took them off to fuck me.  <br>" +
              '<br>' +
              ' I only spent three weeks there, however, before he grew tired of my "perfect body" and sold me like a noblewoman gets rid of a pair of shoes.   ',
          );
        }
        text(' ');
        if (t.ranney === 2) {
          html(
            "Oh… Well, there's not much more we can talk about regarding her. She's a very simple person with a motive that's out in the open. To sell, use and profit from girls… and sex toys. <br>" +
              '<br>' +
              ' I always feared a punishment she calls "The Dark Night". It meant that an unlucky, and not necessarily a disobedient, girl had to spend the evening, night and morning down between Miss Devious legs, with hand tied behind her back. You had to lick her pussy so she\'d fall asleep, pleasure her throughout the night, and wake her up with a diligent tongue. <br>' +
              '<br>' +
              " If you'd lose consciousness due to exhaustion, or fail to endure the eight-hour stretch of pussy-licking, one could expect a good whipping and an extra set of customers to serve during the day.  <br>" +
              '<br> Sorry for all the details, but I know you like hearing strange stories. (smile) ',
          );
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 70) {
            html(
              'Oh… Are you sure you want to hear about that? Okay. <br><br>' +
                " The worst customer I've ever had was also one of the most ingenious. He's not alive today. I heard he got himself killed in a high-speed horse carriage accident. His name was Mr. Almond Darhassi. A scientist, wealthy landowner and Academy teacher, with a mind that often drifted into perverted sex and what unknown avenues one could explore in the ancient art of carnal pleasure, as he so often called it. He was young, handsome and utterly perverted. <br>" +
                '<br>' +
                ' Miss Devious had a close relationship with Mr. Darhassi. He shared his new-found techniques to reach ecstasy and they inspired her to create new toys and teach us girls about how to pleasure a man in… unique ways. <br>' +
                '<br>' +
                ' He was into roleplaying – causing a buildup that would stimulate both sexually and mentally in ways that Miss Devious hadn’t thought about before. He… usually tied girls up and experimented with tickling, electrosex and other unexplored avenues. Especially tickling the feet, which he meant could rouse sexual pleasure together with something he called oxytocin. I don’t know what that is but I remember the word very clearly. ',
            );
          } else {
            text(
              'Haha… Please… Master. I… I don’t think this is a proper time, or place, to discuss that. Another time. If you don’t mind.',
            );
            t.no = true;
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> You need to raise your wife's <strong>Affection</strong>" +
            ' to Loving or higher to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 6) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text("Okay, Michelle. Tell me a cool anecdote from the Academy. Something awesome you've experienced there.");
        }
        text(' ');
        if (t.ranney === 2) {
          text(
            'Alright, wifey… I wanna know more about you. Please, tell me something from when you were younger. A cool episode in your life.',
          );
        }
        text(' ');
        if (t.ranney === 3) {
          text(
            "So… Michelle. You've experienced slavery for a couple of weeks before you came to me. At that laundry. Can you tell me more about what you experienced during those weeks? ",
          );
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
        text(' ');
        if (t.ranney <= 1) {
          html(
            'Haha… Anecdote. You sound so old when you use that word. (smile) Okay… Something cool.  <br><br>' +
              " Oh! Maybe I've told you this but… I once got invited to this huge Emerald Party. It was so rad. An industrial building with like 200 kids or something, mostly emkids, and also less fortunate chicks like me and my girlfriends. As long as you were pretty, cool and knew the right people, you could get in. <br>" +
              '<br>' +
              ' They played loud music, had all kinds of cool drugs and so many awesome people. Leslie Winnipeg was there. Even if she wasn’t as famous then as she is now. Jack Tails, Fever Rick and that boy band whose singer got killed in the war. A, Ferocious Five. I mean, it was the cream of everything that was cool and young in Ikaanos, and the wildest party thrown in years.  ',
          );
        }
        text(' ');
        if (t.ranney === 2) {
          html(
            "Haha. Well, good you're sitting here with me because I really know what cool is. Let me just refill this bottle of wine. <br>" +
              '<br>' +
              ' Okay, so, my life didn’t start until I was 12 or 13, when I entered that agreement with Mr. James Cyker. You know, he paid for my tutorship in exchange for me servicing him when I graduated? Before that, I lived with this older couple who were so fucking boring. <br>' +
              '<br>' +
              '  Anyway, that first year at the Academy, as a kiddie, or Freshman as the teachers call it, was really like a huge explosion in my head. I got all these new friends, had so much fun and learned about the world around me. Do you know I actually thought Ikaanos City was the only thing that existed before I was 13? I never knew about the jungles, or the other kingdoms.  <br>' +
              '<br>' +
              ' By the time I was fourteen, I had like ten girlfriends and did Amber Mall every weekend. So cool. We drank milkshakes, stole cola bottles, because they\'re so expensive, and then threw parties in the dorms at night. We fooled all these older guys to give us cash in exchange for hanging with them. Because we were the coolest girls around and everyone adored "The Kitten Gang" as we were called. Then… All that changed after I turned 16 and got myself involved with those witch cults that were popular among the really, really cool girls. <br>' +
              "<br> And… Let's not go into that tonight. Cheers! Great wine, husband!    ",
          );
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 70) {
            text(
              'Oh… Okay. (Slurred voice) I… I have never seen myself as a true slave, you know. I\'ve… I\'ve always been a free girl. I was fooled into that horrible place. They never raped me, but there was this older guy who used to push me up against the cold concrete walls and touch me, all over my body. Awful. The… The guards said that I was "reserved" for someone that was about to show up like only a couple of days before you saved me. So… I guess I should be thankful. Haha! Cheers! Hey, I really need some fucking coke right now.',
            );
          } else {
            text(
              "Ehm… I rather not. I don’t wanna remember. It was awful. Okay? Now, let's take the last of this wine and go for a walk, shall we? (smile)",
            );
            t.no = true;
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> Your wife's <strong>Affection</strong>" +
            ' needs to be Loving or higher if you want to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 7) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text(
            "So, Nicky… You're a treasure trove of good stories. Considering your work as a reporter. What is the strangest thing you've ever encountered?",
          );
        }
        text(' ');
        if (t.ranney === 2) {
          text(
            'Okay. So, tell me more about The White Herald and the newspaper business in Ikaanos. You control the media. A powerful bunch of people!',
          );
        }
        text(' ');
        if (t.ranney === 3) {
          text(
            'So… Tell me more about… Mr. Ablon. Your former boss. The White Herald guy. How was it like living with that guy?',
          );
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
        text(' ');
        if (t.ranney <= 1) {
          text("Haha. You're funny. Well, yeah, I've been around. More than one might expect from a mere ");
          show(t.age, '_age');
          html(
            " year-old (smile). I don’t know if I've mentioned this before, but what I am about to tell you is… really fucking weird.  <br>" +
              '<br>' +
              ' This was a couple of years ago, when I still worked for The White Herald. We did a report on this guy, Lamar Decán, a moonpriest who had died under mysterious circumstances. The Skyguard never bothered, as it was considered a suicide, and the church didn’t do much of an investigation themselves as he was a low-tier monk. Anyway, I sneaked into his small apartment up in Hamilton Square and… "procured" some personal material of his. A diary, some notes, and an interesting map. Turns out he had gone Private Eye himself, investigating a group of monks, within the Moon church, that called themselves "The revelators." <br>' +
              '<br><em>  Nicole takes a mouthful of wine before she continues:</em><br><br>' +
              ' And Christ. The stuff I read in that diary of his was some really strange shit. Those monks had apparently a holy quest going on, that involved searching for a very specific place… or dimension. I don’t know if it was a real physical location or a mental chamber within themselves, or something else, it\'s a bit obscured, but that "locus" would reveal a mystery with earth-shattering consequences. According to the late Father Decán. <br>' +
              '<br>' +
              ' I did some further investigations myself; a stakeout on where those monks usually met, more diary reading, a day at the library of The Historical Society and a trip to the morgue where I paid for a more detailed examination of the deceased. And… It was an apparent suicide. Gunshot wound to the head. … But that wound looked odd and the post-mortem examination revealed my suspicions. It was <strong>' +
              'not</strong>' +
              " a gunshot wound. Someone had… drilled into Mr. Decán's brain and removed his pineal gland. (long pause) <br>" +
              '<br>' +
              ' Two days later, my boss, and back then also my lover, Mr. Ablon, called me into his office and commanded me to stop digging further into this "corrupted mess of holiness", as he called it. It was obvious that something had scared him. And we\'re talking about Mr. Ablon here, professional psychopath; fearless, violent and manipulative, with two million dollars in his bank account. <br>' +
              '<br> I can never forget that story. It still keeps me up at night sometimes.  ',
          );
        }
        text(' ');
        if (t.ranney === 2) {
          html(
            'Haha, okay. I love talking about this so please tell me to shut up if I go into boring details, okay? <br>' +
              '<br> So, there are three big papers in Ikaanos',
          );
          if (s.newsroom >= 1) {
            text(', well four if you count ours, haha');
          }
          html(
            '. We have The White Herald, which sells maybe 150,000 copies per week. Emerald Gazette, which is the only color-paper around, selling maybe 20,000 copies per week, and The Ikaanian Gazette, or TIGER, selling mostly to the underclass in Redhaven, Marston and Westside. Unknown amount there. <br>' +
              '<br>' +
              " The fucking Ablon family, with their huge off-city ranch and other vast estates, has bought or scared away all other smaller newspapers so there's very little competition. They don't dare going against Emerald Gazette, as it's owned by two Spheremasters, and the TIGER is owned by a union-like organization that lives on donations, giving away their paper for free. <br>" +
              '<br>' +
              ' I actually thought about joining the TIGER after getting sacked by The Herald, but I never came around to that. Well. Cheers! ',
          );
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 90) {
            html(
              'Aww… Do we have to talk about that now? Well… Okay. <br><br>' +
                ' Living with Geoffrey was… special. I was his little toy. Only 23 years old. He was over 50. At first, I think he appreciated my naivety and energy. I wanted to catch the "big scope", I was tireless. Both on the field and in the bed… Oh sorry, I\'m not gonna go those details. <br>' +
                '<br>' +
                " I've not told anyone about this. He… was a great guy for the first four months, giving me all these benefits, cash, took me to The Golden Dragon. You name it.  <br>" +
                '<br>' +
                " It all started one day when I didn’t want to wear a new revealing dress he'd bought for me. I was a respectable woman, from House Boulay – not some simple doll slave you can display like a gem in your crown. He got mad. Really, really mad, enough to make me agree to his terms and put the stupid dress on. Then it just went downhill from that… <br>" +
                '<br>' +
                " He's turned on by waging control, manipulate people and being a fucking jerk. There are countless details I could go into but I think you understand what I mean; I was to become his whore, his cook, his head maid, his little trinket… And he tried to eradicate my personality, stripping me of… Of my very being.  <br>" +
                '<br>' +
                ' I jumped ship one day when he, during one of his usual fits of rage, decided to drag me down to the basement in that big fucking mansion of his and tie me to a special bed he had for "disobedient slaves". He pulled all my clothes off, but I was able to escape and run out through the backyard. Made it back to Ikaanos after a three-hour walk, without a thread on my body. That could\'ve ended badly. Haha. Let\'s drink to old mistakes! Mr. Ablon!  ',
            );
          } else {
            text(
              'Haha… I got a few stories to tell, but this is not the place nor the time for that. Maybe later. I do appreciate the extra wine, though!',
            );
            t.no = true;
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> Your wife's <strong>Affection</strong>" +
            ' needs to be Soulmate or higher if you want to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 8) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text(
            'Okay. So, I know you left your mother to search for your father in New Eden, but the journey up there took some unexpected turns, right? Tell me about those adventures. At least one cool thing that happened.',
          );
        }
        text(' ');
        if (t.ranney === 2) {
          text(
            'So, Rachel… I wanna know more about your sister, Eva, and your mother. Could you tell me something about that time in your life?',
          );
        }
        text(' ');
        if (t.ranney === 3) {
          text(
            'So, Rachel. Tell me something about that cult leader you used to date? Or… Lived under. Haha… I don’t know how to put that in the right context. A bit drunk at the moment. Sorry.',
          );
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
        text(' ');
        if (t.ranney <= 1) {
          html(
            "Haha… Okay. One cool thing. Before I met my guru. Because that' whole different story. <br><br>" +
              ' Right after I left my mother. I think I was 15 or 16, I stole our last savings and bought myself a padded harness, a combat knife and a crossbow. I also… Ehm, "acquired" a used tent from a market stand belonging to a rich guy I knew wouldn’t miss it. <br>' +
              '<br>' +
              " Feeling like a real adventuress, I headed out and started walking toward New Eden. Remember that this was during The Border Wars, so walking the common route was out of the question. I headed west, toward Haalu, and tried to circumvent those huge mountains. The Beryll Range? Anyway, I was a foolish young girl. How on Raana could a 15-year-old slum kid from Westside even imagine she'd be powerful enough to tame the wilderness of Irendor? Haha… But luck favored me. I must have a guardian angel up there somewhere. <br>" +
              '<br>' +
              " After a week of camping, while constantly avoiding caravans and strange-looking villagers, I found myself without food. Fortunately, I was saved by this group of Academy lecturers – a mixed group of young adults who were out gathering herbs and other strange obtainiums. And that was an adventure I'll never forget… <br>" +
              '<br>' +
              " They took a liking of me, and I entertained them at nights with my mouth – singing and playing a small flute that one of the lecturers had. And since we were goin' in roughly the same direction, I decided to follow them, especially as I've begun to realize how dangerous Raana really was. <br>" +
              '<br>' +
              " So, after a couple of weeks of walking aimlessly in thick, mosquito-infested forests, we reached this strange building. A ruin. From before. When we still had contact with our home planet. It was huge. I mean, HUGE. Like an entire block of houses. But completely in disrepair. Crumbled. But I remember how fascinated the lecturers were. They said it was some kind of ancient Black Out… Or Black Ops… base? Hidden in a remote valley and abandoned right after The Severance. The lecturers said that there were more, told of in old books and stories, and that they were built to monitor something that the Earthians had discovered on Raana. I don’t remember much about it, and I'm unfortunately unable to find the building again. <br>" +
              '<br>' +
              " But the insides… Wow. … Strange machines, odd durasteel cages and hundreds of rooms that were still relatively intact. Like someone had just stood up and left. The lecturers said it was amazing that no raiders had looted the place. The location, if we'd ever want to take a second look, could probably be found in a book somewhere at the Academy.   ",
          );
        }
        text(' ');
        if (t.ranney === 2) {
          html(
            "Well… Sure. I… I think I've mentioned this before. Haha… Okay, anyway. <br><br>" +
              ' Eva was… or is, my big sister. She\'s barely two years older than me but I was always the wonderchild, with a "money" voice as people called it. A mouth that would make my parents rich.  <br>' +
              '<br>' +
              ' She was okay with that, though. We had so much fun growing up. But things started to crumble between my parents after my 12th birthday. Father always preferred younger women and cheated on my mother several times until he one day just broke up and left. I kinda… blame myself for that because… the performance stuff had declined. I was 13 or 14 when he left and I… had so many issues back then. I rebelled, I didn’t want to follow their tight schedule and I had trouble with my voice for a couple of months. I destroyed my own fucking career.  <br>' +
              '<br>' +
              " After over a month of fighting, my parents separated and everything just… crashed. My sister was of great help, especially when mother used her last savings to dig herself deeper into denaar addiction. And Eva was furious about that. She hated our mother for what she did. We became so poor. Like the rag-tag masses of Westside. No. Even worse! … I stayed on my mother's side, though. Hoped she'd recover and get her senses back. But… Denaar takes the soul of all who cross the line. As the monks say. <br>" +
              '<br>' +
              " My sister finally decided to jump ship, and urged me to follow her. But I couldn’t leave mother behind, so I stayed. For ten grueling months. … She became worse. Aggressive. Threatened to sell my body so she'd get more money for denaar. Then I decided to do as my sister did and just… leave. Walking all the way to New Eden, to my father, through hundreds of miles of jungle. But that's another story.    ",
          );
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 60) {
            html(
              'Oh… Haha. My guru. Yeah. A self-proclaimed guru at least. Where to start. Oh, yes. The most obvious. He… ehm, declared me as his "Moon girl" almost right away, meaning that The Moons had sent me with a mission to arouse, inspire and entertain him. … And he was generally nice. I guess. He and his crew were constantly high on weed and those brown mushrooms that grow almost everywhere. We sang, danced, fucked and laughed our way through the jungles, migrating between different places to keep nature in balance. <br>' +
                '<br>' +
                ' He said that The Moons had shown him the true path in a dream. The Moons live in harmony with Raana, vital to its eco-system. So must men and beasts live in harmony with nature. Haha… That was a quote from him by the way. Not my words! <br>' +
                '<br>' +
                " And I guess I liked it. Especially as my father refused me after I finally reached him in New Eden. I had a real family, which I returned to with the intention to live my life according to The Word of Balance. Another year or two passed after that… And it was like an organic dream; naked flesh, a cosmic mindfulness and camp fires that kept us safe from the monstrousness walking around in the black nights around us. Then Kymanto abruptly ended our psychedelic dance and enslaved all of us. It turned out that our guru was a wanted man, an ex-raider, or bandit, who they'd been searching for years. Ha. So much for that. ",
            );
          } else {
            t.no = true;
            text('Nah… Please, husband… I don’t wanna go into that part of my life right now, okay?');
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> Your wife's <strong>Affection</strong>" +
            ' needs to be Amiable or higher if you want to reveal special incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 9) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 2) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 3) {
          text('zz');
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
        text(' ');
        if (t.ranney <= 1) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 2) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 70) {
          } else {
            t.no = true;
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> Your wife's <strong>Affection</strong>" +
            ' needs to be Loving or higher if you want to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 10) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text('Okay. So, tell me about the… Ehm, The years at the Academy. I wanna know more.');
        }
        text(' ');
        if (t.ranney === 2) {
          text(
            "Tell me something about one of your biggest interests here in life. I know you're a scholar. Exceptionally bright and well-educated for your age. Indulge me. I really want to know. ",
          );
        }
        text(' ');
        if (t.ranney === 3) {
          text(
            "(Slurred voice) Could you tell me your darkest, deepest secret, Averil? I think we've reached… that moment in our relationship. So we can… Discuss stuff like that. ",
          );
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
        text(' ');
        if (t.ranney <= 1) {
          html(
            "Haha. Well, I was a child. Don’t remember much. I've spent most of my youth in that prison camp so… But okay. <br>" +
              '<br>' +
              ' I was eleven or twelve when I started. And I really used the two years I had, before the prison sentence; reading books, absorbing as much knowledge as I possibly could. Despite being raised in a loving home, I somehow felt deep inside me that I wouldn’t be there for a very long time. I don’t know what it was, but I cherished every day I got, and sat in the front row every time I had a lecture. <br>' +
              '<br> My… My so called "great mind" soon made me a protégé of Professor Ekker ',
          );
        }
        text(' ');
        if (t.ranney === 2) {
          text(
            "Ooh… Not sparing the words here, are we? Haha. Okay. My biggest interest in life? Now, this might sound very nerdy, and probably exceptionally boring, if I am to use the same words as you, Sir… Okay, my biggest interest in life is mathematics. And physics. It's a code that you're able to hack and use to find new ways to manipulate reality. Look what Mr. Esterhazy did back on Earth when he discovered the powers of nanotech? And when he invented the Fusion reactor. Wow. I wanna be like him…",
          );
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 90) {
            html(
              'Oh… Haha. What? Alright, honey. I love you more than freedom so I might as well spill my brains out… (drunken laughter). <br>' +
                '<br>' +
                " My darkest secret? Well, love. I hope I won't disappoint you now but… Back when I was a prisoner, and that… captain's fuck-toy… There were times when I… Enjoyed what he did to me. <br>" +
                '<br>' +
                ' Sometimes, after giving me a good (whisper) … ass-fuck, while I was tied to the bed poles, he would turn me around and go down on me. Licking, biting and ravaging my pussy with his teeth and his… unnaturally long tongue. Haha. I could have ten orgasms in one night. I felt… So empty, but also so alive, when he released me back to the barracks after hours of licking. <br>' +
                '<br>' +
                " Sometimes, I even tried to get his attention so that he'd fuck me again, hoping that he'd end the show down between my legs. It happened a couple of times. I've never felt anything like that before. You can't blame me. It was the only pleasure I had back then.  <br>" +
                '<br>' +
                " Jealous? Haha. No. Don’t be! I still hated him for what he did to me. You're my life. You're my center in this horrible world. Cheers!  ",
            );
          } else {
            t.no = true;
            text(
              "Nah… Honey… I don’t think we have. Let's just enjoy this wonderful wine. It's like Heaven's juice over my tongue. Just what I… I needed tonight.",
            );
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> Your wife's <strong>Affection</strong>" +
            ' needs to be Soulmate or higher if you want to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 11) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text('Look at all these people watching us. Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ' and his wife, the famous rebel leader. Haha. But I wanna know more about the pre-rebel Aria. When you were a girl.',
          );
        }
        text(' ');
        if (t.ranney === 2) {
          text(' ');
          if (s.restplace === 2) {
            text(
              "What is your connection with this establishment? It's not escaped my attention that you carry the same name.",
            );
          } else {
            text(
              "I've always wanted to know about your connection to Bianchi's restaurant. I didn’t chose it for tonight's dinner, so speak freely, haha.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ranney === 3) {
          text(
            "You must've seen some really crazy shit up at the Mastersphere. Please, enlighten me. What did those marines do to you? I mean, a lonely, and gorgeous, teenage girl who's just killed their friends. Big risk of getting your brains fucked out. Sorry for the frankness, but I know you like that.",
          );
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
        text(' ');
        if (t.ranney <= 1) {
          html(
            'Haha, yeah. What have I gotten myself into. Okay, well, we have some time to kill so I might as well go first. Hmm. I guess the ten- to twelve-year-old Aria would be different, but also familiar if you met her today. I was always out doing adventures, in my own way. Be it sneaking into a cellar at a mansion my parents visited, or escaping out into the city late at night to get my thrill. <br>' +
              '<br>' +
              ' But I was also a fancy-eyed girl who knew how to sit properly, who took her household education seriously and always answered her parents with a polite tone. Maybe it was a strategy. I… I just wanted to please everyone. Not that I… thought it best, but… because I knew it would make my life easier.  ',
          );
        }
        text(' ');
        if (t.ranney === 2) {
          html(
            'Haha. Yeah… Well… Bianchi is a well-known name in Ikaanos. Just as the Darhassis, or one of the great houses. Not that we are a great house by any means, even if we count our numbers in the 300s.  <br>' +
              '<br>' +
              " My fall from grace probably hurt Bianchi's restaurant in some way. But the owner is a very faraway relative on my father's side that never did spend any time at our household. That's a good side effect of being so decentralized I guess. <br>" +
              '<br>' +
              " So my connection is only phonetical; there's no economical, political or emotional bonds between me and the owner of Bianchi's whatsoever.     ",
          );
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 70) {
            html(
              ' (Slurred voice) Oh, gosh. Yeah, well… They never did touch me… I mean, they did, but I never got to take any cocks up my ass or anything. Haha, sorry for my bad mouth… But you like my… (cough) you like my mouth, don’t you? (grin) <br>' +
                '<br>' +
                " They shamed me, though. Classic slave shaming. They came in, forced me to strip. Took all my clothes. Made me walk around naked. For weeks. To and from the showers, to interrogations… Everywhere. I guess it was the Spheremasters' mercy… Or… wish, to have me unspoiled for their planned games… And that saved me from getting' gang-banged 12 hours per day. I know some of my captured sisters ended up as barrack slaves. Hah… Fucking bastards.  ",
            );
          } else {
            text(
              "I've left that part of my life behind me. Let's not delve deeper into that now, okay. I… I just want to enjoy this wine. Cheers for turning the page!",
            );
            t.no = true;
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> You wife's Affection must be <strong>Loving</strong>" +
            ' or higher to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 12) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 2) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 3) {
          text('zz');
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
        text(' ');
        if (t.ranney <= 1) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 2) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 70) {
          } else {
            t.no = true;
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> Your wife's <strong>Affection</strong>" +
            ' needs to be Loving or higher if you want to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 13) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text('" ');
        if (t.ranney <= 1) {
          text(
            "So… Dear Caitlin. I never thought I'd be sitting here with you when I saw that frightened, topless girl standing on that podium. Could you tell me something about your short time at the Crystal slave market? I know you've mentioned it before but any… interesting sights or anecdotes you can tell me about your brief voyage through that location?",
          );
        }
        text(' ');
        if (t.ranney === 2) {
          text(
            'I know your main allegiance lies within the medicinal world but is there anything purely Academical that interests you? Like a history-epoch or a special event?',
          );
        }
        text(' ');
        if (t.ranney === 3) {
          text(
            "Ehm. This might be a little private but I'm just dying to know. Please, tell me about the most special sexual adventure you've had before joining my household (smile). Apart from that nobleman and his hungry servant. ",
          );
        }
        text(' "');
      });
      html('<br><br>');
      el('strong', {}, () => {
        show(t.girlname, '_girlname');
        text(':');
      });
      text(' ');
      if (t.ranney <= 1) {
        html(
          '<em>' +
            '"Oh, frightened, was I? Haha, maybe just shocked when this hairy and unscrupulous man took a peek at me."</em>' +
            ' Caitlin gives you an affectionate smile and grabs your hand gently before continuing; <em>' +
            '"Haha, no, I\'m just kidding. I\'m happy this well-built man here purchased me. Look where I am now? The Moons surely paved a golden path for the former Miss Tensor." <br>' +
            '<br>' +
            ' "But there were girls there who didn’t get the gold-crested shuttle. I briefly spoke to one of them, Emma, staying at the same barracks as I was."</em>' +
            ' Caitlin takes a mouthful of wine and continues: <em>' +
            '"I treated her for Luxpox, with the few necessities I had – water, a scrape and some dungah paste. It\'s an STD, one of the few our anti-septic tendstim formulae can\'t touch. Probable because of its fungal structure. Ehm, anyway. This Emma, she was young, a teenager, sweet-looking, with golden hair and large, blue eyes. Despite her age, she was passing through the markets for the fifth time in her life. The stories she told me, what she had endured in places seeped in corruption, was… difficult to absorb."</em>' +
            '<br><br>' +
            ' Caitlin takes another mouthful of wine and looks out through the closest window. She continues with a serious voice: <br>' +
            '<br><em>' +
            ' "The most difficult part of her story was her background. Emma came from a noble family, purged a couple of years before the first Aria Bianchi uprising. She grew up in the same palaces that later became her prison. When she was a child, she played with the same stable chiefs and guards who later, after her first sentence, brutally abused her in moist barracks and dark underground chambers. … It was all… so touching. It was a crystallization of the corruption that\'s currently holding Ikaanos in its grasp. <br>' +
            '<br>Ah. Enough of that. Cheers for our fortune, husband!" </em> ',
        );
      }
      text(' ');
      if (t.ranney === 2) {
        html(
          '<em>' +
            "\"Ooh. A tough one. I, ehm, I'll admit that I have a special love for mid-21th century history. When Earth was engulfed by darkness, with humanity on the brink of annihilation. Completely self-inflicted, I'd say. We deserved it. Same thing that's going on here in Ikaanos. We never learn, do we? This is what happens when men let their cocks and pride decide things.\"</em>" +
            '<br><br> Caitlin smiles at you and continues: <br><br><em>' +
            "\"I'm right, if you think about it. Haha… Okay. So. 2050. Or, if you want details, I guess I have devoured about ten books dealing with Earth from 2030-2090. Sixty years of tragic decay and incredible discoveries. It's such a fantastic era if you delve deeper into it. Revealing everything that’s wrong, and great, about humanity; starting with the onset of the third world war, NATO against the PAC, ending with the discovery of nanites, fusion power and the ability to cure everything from cancer to dementia using micro-robots.<br>" +
            '<br>' +
            ' Yeah. From the cold, disease-riddled trenches of Ukraine and Belarus, to fusion-powered starships setting off into the vast void of space through alien wormholes. All this in sixty years. <br>' +
            '<br> Cheers Mr. Esterhazy! Thank you for saving humanity."</em> ',
        );
      }
      text(' ');
      if (t.ranney === 3) {
        if (t.masterlove >= 90) {
          html(
            '<em>' +
              '(Blushing) "Haha. Wow. Please… You really wanna know, honey? I have a story that\'s something special. Okay, here it goes. But don’t say I didn’t warn you. This one will keep you up tonight."</em>' +
              '<br><br> Caitlin takes a large mouthful of red wine before continuing. <br><br>',
          );
          el('em', {}, () => {
            text('"I guess… ');
            if (t.age <= 25) {
              text('seven or eight');
            } else {
              text('nine or ten');
            }
            html(
              ' years ago, when I was still a very inexperienced girl, seeking my true, inner self, and all that, to use a philosophical term, I… I had a sexual relationship with another woman. It wasn’t anything serious but we were tuned in a way – both lost, exploring ourselves, uncertain about how to tackle the burst of emotions and hormones setting off at that age. This girl, who\'s a wife to a relatively well-off crafter in Lake City today, she, ehm, followed us out on an expedition once, me and my parents, and she and I shared the same tent." <br>' +
                '<br>' +
                ' "The nights were hot and humid, right after the monsoon, so we slept naked, packed tightly together underneath the same, thin blanket that did very little to hide the stiff nipples and trailing hands that soon engulfed us in an uncontrollable swirl of touching, groping and… penetrating tongues."',
            );
          });
          html(
            ' Caitlin blushes again, in her very unique cute way and continues; <em>' +
              '"Quite frankly I… I didn’t know what was happening. I just acted. Of course, she was gorgeous. Thin, tall, movie-star tits and all that, and… well, I saw something that was very sexy when looking at her. I couldn’t resist. The fact that she felt the same way sort of signed the act into existence." <br>' +
              '<br>' +
              ' "We hooked up after that and jumped into bed maybe half a dozen times before she was married off. … End of story. There you have it, husband. And I\'m sad to say that she\'s a devout mother today, probably not the slightest interested in a threesome!" </em>' +
              ' ',
          );
        } else {
          html(
            '<em>' +
              '"Ehh… Ehm, Sir, I mean, husband. I don’t think that\'s appropriate right now, okay? Not here. Let\'s discuss something else."</em>',
          );
          t.no = true;
        }
      }
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> Your wife's <strong>Affection</strong>" +
            ' needs to be Soulmate or higher if you want to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 14) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 2) {
          text('So, what is your one big dream in life? What drive energizes you the most?');
        }
        text(' ');
        if (t.ranney === 3) {
          text(
            "What is the worst thing you've ever experienced with my brother? I need all the details. Don’t hold anything back. I won't punish you, haha!",
          );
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
        text(' ');
        if (t.ranney <= 2) {
          html(
            'Ehm… Well, you probably know this already, but after my tour in Marston Swamps and my days at the Orphanage, all the lost children in Ikaanos have a special place in my heart. <br>' +
              '<br>' +
              " I want to keep the kids safe from all the horrors that befalls them every damn day in this moonforsaken city. But there's not enough cash… Not enough power to keep everyone from getting hurt. But I believe that you make a hell of a difference by just saving one child. ",
          );
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 70) {
            text(' ');
            if (s.broway <= 19) {
              html(
                'He was mostly very kind to me… Like a father really, but… This one time, when I did something really, really bad, he punished me. Severely. I deserved it. <br>' +
                  '<br>' +
                  'I… He forced me to walk around almost naked, in a special… harness. So that I would learn how it feels like to be a real slave and not some spoiled little girl… I got really mad, and shouted at him. It ended up with him spanking me as an additional punishment. <br>' +
                  '<br>' +
                  ' Then, after wearing that harness for an hour or two, Joseph regretted everything and started to cry, asking for my forgiveness. We learned a lot about each other that day.  ',
              );
            }
            text(' ');
            if (s.broway >= 20 && s.broway <= 29) {
              text(
                "Okay… Ehm… Well, once he got really mad at me, for this really stupid thing, and he punished me by spending a whole night as a floor crawler at Furry's. He struck a deal with one of Furry's lieutenants while the owner was away and slipped me inside. It was awful. I think I took ten or 15 loads that night. And I really learned a lesson… ",
              );
              if (t.likesadist >= 40) {
                text(
                  'But now when I look back at it, many years wiser, I think it was… kinda hot. Getting used like that. Oops… Too much wine!',
                );
              }
              text(' ');
            }
            text(' ');
            if (s.broway >= 30) {
              html(
                'Oh… Ehm… Okay. This is probably not suited for an occasion like this but I know how you like details, husband. <br>' +
                  '<br>' +
                  ' We all know your brother liked to teach his slaves about pain. Especially the younger ones. Like me. What I feared the most was something he called "The Dungeon Tour".  If I misbehaved, didn\'t take his cock in the right way, or accidentally bit him during oral sex, he could declare "A tour".  <br>' +
                  '<br>' +
                  ' That meant spending anywhere from 12 hours to seven days tied up in the cellar, fucked from behind, taken orally, with a ring gag. Sometimes he called his friends over, and they took turns fucking me. I lived on a cum diet. After seven days, I was thinner than ever, but remarkably alert. Either from the pain or the rich amount of… cum. I don’t know… <br>' +
                  '<br>' +
                  " The first days were always tough, but after maybe 48 hours, my body adapted, and I had… an embarrassing number of orgasms. I… wanted him… to… contin… Ah, never mind. That's all I got to say. Cheers to the ",
              );
              show(s.pcLastName, '$pcLastName');
              text(' household! ');
            }
            text(' ');
          } else {
            t.no = true;
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> You need to raise your wife's <strong>Affection</strong>" +
            ' to Loving or higher to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 15) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text(
            "You're so lovely, Eliana. I'm happy to be sitting here with you today. Alright. Tell me more about your brother. John? The mentally challenged one.",
          );
        }
        text(' ');
        if (t.ranney === 2) {
          text(
            'So, El. That couple who lead your adventure party, back when you were in your early teens… Tell me more about them. Please! ',
          );
        }
        text(' ');
        if (t.ranney === 3) {
          text(' So… Mrs. ');
          show(s.pcLastName, '$pcLastName');
          text(
            ". Can you tell me about Mr. Furry's dirtiest secret? There must be something really fucked-up about that guy,",
          );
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
        text(' ');
        if (t.ranney <= 1) {
          html(
            'Haha. Oh. Thank you. That goes for you too, honey. <br><br>' +
              " My brother? Hmm… Yeah. He saved me. A thousand times over. If it wasn’t for him I'd either be dead or a toy in my father's perverted, booze-drenched world. … Oh. Sorry for putting a damper on this occasion.  <br>" +
              '<br>' +
              " Anyway, my brother. John Nichols. Yeah. The best man who've ever lived. Except for you, of course, husband (smile). My father never touched me when John was nearby. Especially not after \"an incident\" when I was 10 or 11. Dear daddy decided to give his daughter a good spanking for not bringing in the chicken eggs quickly enough. Ten strikes became 20, 30… 40… My mother yelled at him to stop, which was unexpected, as she seldom cared. But he told her to shut up, saying that she was next in line for a beatin' because she'd defied him.  <br>" +
              '<br>' +
              ' Then, suddenly, my brother, tired after working the fields all day, stepped in through the door. I remember how he cried out, he me made this… grunt of primal anger, before launching out against my father, hitting him straight over the head. The old man was gone for over 24 hours. Completely knocked out. Papa never mentioned that event again after getting to his senses. Lesson learned, I guess. Haha. <br>' +
              '<br>' +
              ' Three peaceful years followed. Dad slapped me every now and then, and hit my buttocks whenever he got a chance, but he never dared doing something "really bad", fearing that John would kill him next time. After three years or so, he managed to find a place for John at a faraway ranch, when I was about 14. They still needed him as a gritter, to get some extra cash. Now, John was a hundred miles away, and I was all alone, ready to be "plucked" by my father. I endured two weeks, then I ran away.   ',
          );
        }
        text(' ');
        if (t.ranney === 2) {
          html(
            'Oh. Yeah, you wanna know about Dexter and Abbey Dawn? Two really cool kids. They grew up in New Tokyo. Both had Japanese blood in their veins – Abbey especially, whose mother was a descendant from the Shibuya clan.  <br>' +
              '<br>' +
              ' They were about four years older than I am, Dexter probably five years older, and they teamed up after getting tired of their lives in Tokyo. Classic adventure seekers, freebooters… Who actually made it! Well, with a bit of luck of course.  <br>' +
              '<br>' +
              " They were so kind, so compassionate. That's why everything worked out so nicely, until those slavers came. We were not prepared for that. It cost them their freedom. And I had to sleep with a thousand men at Furry's before my debt was paid. Before The Moons sent you.  ",
          );
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 90) {
            html(
              "(Long silence). Ehm… Well… I don’t know if I'll be alive tomorrow if I spill all the details I heard during my two years at that place. <br>" +
                "<br> Okay. I trust you. Don't let anyone know about this, okay? <br><br>" +
                " Alright. Furry, or Mr. Akeley as his real name is, he's planning something really… bad, together with the owner of Dockgrave. They are of the same kind. I've been in The Red Room – the room below Dockgrave. It's a more refined version of what's happening at Furry's. Anyway, to get to the point, that's what they share, these two men, they serve the upper classes with perversion. There are no better slave \"fixers\" than the tendrils of Furry and Dockgrave Tavern. At least not in these parts of Ikaanos. <br>" +
                '<br>' +
                " Several times I've stumbled upon the two men as they have their talks, late at night, down in Mr. Furry's basement. One time, Dockgrave's owner called on me, asking for a blowjob. And there, down on my knees, gobbling his shaft, I heard even more incredible stuff. It was insane. I don’t know why he talked so openly about it, probably because he believes whores have no ears.  <br>" +
                '<br>' +
                " Anyway, there're sending in spies, deep into the dark rooms of The Mastersphere and The Palace of Raana. Trained slaves, commandeered to gather information, steal books and plant various devices inside the walls of power. I think Dockgrave's owner belongs to an organization – or… A cult of some sort. One could probably find out more at Dockgrave Tavern. Something bad's about to happen. ",
            );
          } else {
            text("Nah. I don’t think there's anything interesting in that department (awkward silence). ");
            t.no = true;
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> Your wife's <strong>Affection</strong>" +
            " needs to be Soulmate or higher if you want to reveal Mr. Furry's worst secrets!",
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 16) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney >= 0) {
          text(
            "Dakota. I love both you and your sister Aimee. But… There seems to be something going on between the two of you. Is it just sisterly discrepancies I'm hearing or are we talking about a more troubling issue here? ",
          );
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
        text(' ');
        if (t.ranney >= 0) {
          if (t.masterlove >= 110) {
            html(
              'Oh, dear Aimee. Yeah. Our history goes way back… probably even before I could walk. <br><br>' +
                " You know she's terribly envious of me, right? Because our parents treated me with more care and love. If you as her! I have no idea, whether she's lying or outright deserved it. If I put all the pieces together, I… I guess… the truth is… she's not really my sister. (Long silence). <br>" +
                '<br>' +
                " It's all the little things – for instance, my complexion. It's olive. With black hair. Come on! She looks like she's on fire – just like \"our\" ancestors from the fabled Earth country of Iceland. It's also how people talk about us. I remember my uncle calling me urchie back when we lived at him. I didn’t see it then but I get it know… Urchie is a slang for urchins. Aimee always said I shouldn’t listen – and her envy and hatred transformed into sort of a \"protection mode\" after our parents got killed during that raider attack so many years ago. But I suspect it's more out of loyalty toward what she promised mother than out of… genuine love. As you would feel for a real family member (faint sobbing).  <br>" +
                '<br>' +
                " You see, Aimee is extremely religious, worshipping the Asar of our… of her ancestors. She believes that father and mother are watching us from the great halls in the skies. Loyalty is paramount and I think she's been struggling hard to learn how to love me. Not for my sake but for mother's. I believe, and this is only my thoughts in the matter, but I truly believe she's more scared of mother's anger than my well-being when I'm getting into trouble. I could be wrong, though. You'll have to ask her. <br>" +
                '<br>' +
                " It's terrible. If you think about it. I'm all alone in this dangerous world. A small girl, not even five feet tall. I… I'm so happy that I met and married you, love, and I really hope you won't throw me out to the wolves again.  ",
            );
          } else {
            text(
              "Eh… Husband… My sister is the last thing I want to discuss right now. Come on, let's talk about something fun instead, okay? You want more wine, dear?",
            );
            t.no = true;
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> Your wife's <strong>Affection</strong>" +
            ' needs to be Undying if you want to reveal incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 17) {
      html('  <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney >= 0) {
          text(
            "Tell me, what's the deal with that Farah girl. What's her background? She's very… polite and ordinary. But I sense there's something else behind her façade.",
          );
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
        text(' ');
        if (t.masterlove >= 110) {
          html(
            "Okay… Farah. She's a nice girl with a very special place in my heart. <br><br>" +
              " This is really awkward but you and I can talk about anything. And it's all in the past anyway. <br>" +
              '<br>' +
              ' Farah was my… ehm, love girl for a couple of years before everything crashed. We were pretty… intimate with each other, exploring our bodies, driving one another to ecstasy with writhing tongues and eager fingers.  <br>' +
              '<br>' +
              " She was usually the submissive one, spending hours down between my legs, working my pussy with those cute, little lips of hers. Ooh… I miss those days. Even if I live in Paradise together with you. Anyway, I know she's upset about me becoming your wife. She wants just me. <br>" +
              '<br> Don’t tell this to anyone, okay?  ',
          );
        } else {
          text(
            "I don’t think there's much to tell, really. Just an ordinary em-kid that's been, or was, in my entourage for a couple of years. She's really sweet!",
          );
          t.no = true;
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> Your wife's <strong>Affection</strong>" +
            ' needs to be Undying if you want to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
    if (t.girlid === 99) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 2) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 3) {
          text('zz');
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
        text(' ');
        if (t.ranney <= 1) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 2) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 70) {
          } else {
            t.no = true;
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> Your wife's <strong>Affection</strong>" +
            ' needs to be Loving or higher if you want to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (s.bathtalk === true) {
    text('  ');
    if (s.girlid === 99) {
      text(' ');
      if (s.descroll3 === 1) {
        text('xx');
      }
      text(' ');
      if (s.descroll3 === 2) {
        text('xx');
      }
      text(' ');
      if (s.descroll3 === 3) {
        text('xx');
      }
      text(' ');
      if (s.descroll3 === 4) {
        text('xx');
      }
      text(' ');
      if (s.descroll3 === 5) {
        text('xx');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.dragonsay === true) {
    text(' ');
    s.descroll = random(1, 4);
    text('  ');
    if (s.girlid === 99) {
      text(' ');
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
    }
    text(' ');
  }
  text(' ');
  if (t.partysay === true) {
    text('  ');
    if (t.girlids === 99) {
      text(' ');
      if (t.ran3 === 1) {
        text(' ');
        if (t.ran9 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran9 === 2) {
          text('xx');
        }
        text(' ');
      }
      text('   ');
      if (t.ran3 === 2) {
        text(' ');
        if (t.ran9 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran9 === 2) {
          text('xx');
        }
        text(' ');
      }
      text('     ');
      if (t.ran3 === 3) {
        text(' ');
        if (t.ran9 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran9 === 2) {
          text('xx');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.party === true) {
    text('  ');
    if (t.girly === 99) {
      text(' ');
      if (t.res === 0) {
        text(' ');
        if (t.ran9 === 1) {
          text('xx');
        }
        text(' ');
        if (t.ran9 === 2) {
          text('xx');
        }
        text(' ');
      }
      text(' ');
      if (t.res === 1) {
        text(' ');
        if (t.ran9 === 1) {
          if (t.sadista >= 50) {
            text('xx');
          } else {
            if (t.willy >= 6) {
              text('xx');
            } else {
              text('xx');
            }
          }
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.sadista >= 50) {
            text('xx');
          } else {
            if (t.willy >= 6) {
              text('xx');
            } else {
              text('xx');
            }
          }
        }
        text(' ');
      }
      text(' ');
      if (t.res === 2) {
        text(' ');
        if (t.ran9 === 1) {
          text(' ');
          if (t.willy >= 5) {
            text('xx');
          } else {
            text('xx');
          }
          text(' ');
        }
        text(' ');
        if (t.ran9 === 2) {
          if (t.willy >= 5) {
            text('xx');
          } else {
            text('xx');
          }
          text(' ');
        }
      }
      text(' ');
      if (t.res === 3) {
        text(' ');
        if (t.willy >= 5) {
          text(' ');
          if (s.pfocus === 1) {
            text('xx');
          }
          text(' ');
          if (s.pfocus === 2) {
            text('xx');
          }
          text(' ');
          if (s.pfocus === 3) {
            text('xx');
          }
          text(' ');
          if (s.pfocus === 4) {
            text('xx');
          }
          text(' ');
          if (s.pfocus === 5) {
            text('xx');
          }
          text(' ');
        } else {
          text(' cccc ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.firstdine === true) {
    text('   ');
    t.ran9 = random(1, 3);
    text(' ');
    if (t.will >= 10 && t.malove >= 10 && t.scare <= 1) {
      text(' ');
      if (t.girlids === 99) {
        text(' ');
        if (t.days <= 3) {
          text(' ');
          if (t.ran9 === 1) {
            text('xxx.');
          }
          text(' ');
          if (t.ran9 === 2) {
            text('xxx.');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('xx');
            } else {
              text('XXX ');
            }
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran9 === 1) {
            text('xxx.');
          }
          text(' ');
          if (t.ran9 === 2) {
            text('xxx.');
          }
          text(' ');
          if (t.ran9 === 3) {
            if (s.pfocus === 1) {
              text('xx');
            } else {
              text('XXX ');
            }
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
  if (t.wintonsay === true) {
    text('  ');
    s.descroll = random(1, 4);
    text(' ');
    if (t.tempgirlid === 99) {
      text(' ');
      if (s.descroll === 1) {
        text('XX');
      }
      text(' ');
      if (s.descroll === 2) {
        text('XX');
      }
      text(' ');
      if (s.descroll === 3) {
        text('XX');
      }
      text(' ');
      if (s.descroll === 4) {
        text('XX');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.normalsay === true) {
    text('  ');
    s.descroll = random(1, 5);
    text(' ');
    if (s.willpower <= 19) {
      s.descroll -= 1;
    }
    text(' ');
    if (s.willpower >= 20) {
      s.descroll += 1;
    }
    text(' ');
    if (s.willpower >= 40) {
      s.descroll += 1;
    }
    text(' ');
    if (s.girlid === 99) {
      text(' ');
      if (t.daysa <= 3) {
        text(' ');
        if (s.descroll <= 1) {
          text('xx');
        }
        text(' ');
        if (s.descroll === 2) {
          text('xx');
        }
        text(' ');
        if (s.descroll >= 3) {
          text('xx');
        }
        text(' ');
      } else {
        text(' ');
        if (s.descroll <= 1) {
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
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.goldenbirth === true) {
    text('  ');
    t.ran = random(1, 3);
    text(' ');
    if (t.twobirth !== true) {
      text(' ');
      if (t.happiness >= 10 && t.scarefactor <= 1 && t.willpower >= 5) {
        text(' ');
        if (t.birthid === 99) {
          text(' ');
          if (t.ran === 1) {
            text('xx');
          }
          text(' ');
          if (t.ran === 2) {
            text('xx');
          }
          text(' ');
          if (t.ran === 3) {
            text('xx');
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
  if (t.corahouse === true) {
    text('  ');
    if (t.girlid === 99) {
      text('XX');
    }
    text(' ');
  }
  text(' ');
  if (t.resttalk === true) {
    text('  ');
    if (t.girlid === 99) {
      html(' <strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ranney <= 1) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 2) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 3) {
          text('zz');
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
        text(' ');
        if (t.ranney <= 1) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 2) {
          text('zz');
        }
        text(' ');
        if (t.ranney === 3) {
          if (t.masterlove >= 70) {
          } else {
            t.no = true;
          }
        }
        text(' ');
      });
      text(' ');
      if (t.no === true) {
        html(
          "<br><br> You need to raise your wife's <strong>Affection</strong>" +
            ' to Loving or higher to reveal awkward incidents from her past!',
        );
      }
      text(' ');
    }
    text(' ');
  }
}
