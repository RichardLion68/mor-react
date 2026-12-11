// Migrated from Twine passage "RanTexts" (tags: nobr).
import {
  action,
  either,
  el,
  hovertip,
  html,
  include,
  link,
  popup,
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

export const meta = { name: 'RanTexts', tags: ['nobr'] };

export default function p_RanTexts() {
  t.ran = random(1, 3);
  if (t.bhsays === true) {
    text(' ');
    if (s.bh1[8] === 'Rapist') {
      t.occ = 2;
    }
    text(' ');
    t.crew = s.bh1[2];
    text(' ');
    t.back = s.bh1[10];
    text('     ');
    el('strong', {}, () => {
      show(s.bh1[0], '$bh1[0]');
      text(':');
    });
    text('   ');
    el('em', {}, () => {
      text(' ');
      if (t.back === 1) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text("Hey! What the hell! I didn’t know she was so young! Well, you're going down anyway, boy!");
          } else {
            text('Fuck!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('Hey! Another pig to the slaughter house!');
        }
        text(' ');
        if (t.ran === 3) {
          text('Shit! Bounty hunters!');
        }
        text('   ');
        if (t.crew >= 2) {
          text('Get em, boys!');
        }
        text(' ');
      }
      text('     ');
      if (t.back === 2) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text("Hey! Disturbing a man taking a young girl's virginity is not okay!");
          } else {
            text('Oh, boy. Fuck!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('What the hell do you want, bounty hunter (confident smile)?');
        }
        text(' ');
        if (t.ran === 3) {
          text('Haha, I knew it!');
        }
        text('   ');
        if (t.crew >= 2) {
          text('Looks like we got ourselves some combat action tonight after all, boys!');
        }
        text('   ');
      }
      text('     ');
      if (t.back === 3) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text("What the fuck! I was about to go on my third round o' pussy here. You'll die for this!");
          } else {
            text("Aww, shit! Girl, run! Daddy's gotta take care of somethin' here.");
          }
        }
        text(' ');
        if (t.ran === 2) {
          text("Take cover, sweety. Daddy's gonna deal with something here!");
        }
        text(' ');
        if (t.ran === 3) {
          if (t.occ === 1) {
            text("Okay, girls. Now look what your daddy's gonna do to his enemies. Incoming lesson. Haha!");
          } else {
            text(
              "Haha. Fucking asshole. Don’t ever break into a man's personal territory, okay? You're gonna die for this!",
            );
          }
        }
        text(' ');
      }
      text('     ');
      if (t.back === 4) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('(Whispering) Alright. You had this coming, ');
            show(s.bh1[0], '$bh1[0]');
            text(". It's your turn to prove yourself.");
          } else {
            text('Hello, handsome, what are you… Hey!!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('Can I help y… Hey, what the fuck!');
        }
        text(' ');
        if (t.ran === 3) {
          text('Yes, how ca… Fuck!');
        }
        text('   ');
        if (t.crew >= 2) {
          html('<br><br>Hey, guys! Bounty hunters found us!');
        }
        text('   ');
      }
      text('     ');
      if (t.back === 5) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('Oh, great. Just when I was about to get me some well-earned cooch!');
          } else {
            text('Hey, dick-face, what are… Fuck! ');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text("Can I help you, ass-h… Fuck! You're gonna die for this!");
        }
        text(' ');
        if (t.ran === 3) {
          text('What the hell? Fuck!');
        }
        text('   ');
        if (t.crew >= 1) {
          text("Incoming bounty hunter, guys! Get em'!");
        }
        text(' ');
      }
      text('       ');
      if (t.back === 6) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('Oh? The girl over there? Well I was wondering just the sam… Fuck! Ouch!');
          } else {
            text('Hello, friend! Can I he… Fuck!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('Hey, stay the fuck away!');
        }
        text(' ');
        if (t.ran === 3) {
          text("Oh, you're in for something special, asshole!");
        }
        text(' ');
      }
      text('   ');
      if (t.back === 7) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text("Hey, that's my, ehm, wife over there. Don’t… What the hell! You'll die for this!");
          } else {
            text('Can I hel… Shit! Fuck!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('Stay right there, Sir! Not one step further!');
        }
        text(' ');
        if (t.ran === 3) {
          text('Yes, Sir? How may I help y… Smanders! ');
        }
        text('   ');
        if (t.crew >= 2) {
          html('<br><br>Arm yourselves, men!');
        }
        text(' ');
      }
      text('       ');
      if (t.back === 8) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text(
              '"And the goose told the troubled hart…" No, deeper, girl. Much deeper. Hmm, where was I? Oh… T… Fuck! Who the hell are you?',
            );
          } else {
            text('How may I help you, Sir? Welcome to my tem… Wh… Jonkers!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('Can I h… Hoged-damn! ');
        }
        text(' ');
        if (t.ran === 3) {
          text('What do you want, villain!? Stay away!');
        }
        text(' ');
      }
      text('     ');
      if (t.back === 9) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('Let the song heal you, girl. Let it get t… Hell! Who are you? Fuck!');
          } else {
            text('Not one step further! Don’t you know who I am?');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text("What do you want? I don’t give free plays to strangers. Oh, FUCK! You're a manhunter!");
        }
        text(' ');
        if (t.ran === 3) {
          text('Oh, hell-of-a-fuck!');
        }
        text(' ');
      }
      text('     ');
      if (t.back === 10) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text("Don’t move girl, I'm gonna go deal with this vermin first!");
          } else {
            text('Oh, boy, you just walked into the wrong camp.');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('This is not your lucky day ');
          if (s.masterage >= 45) {
            text('grandpa');
          } else {
            text('boy');
          }
          text('.');
        }
        text(' ');
        if (t.ran === 3) {
          text('This is gonna hurt!');
        }
        text(' ');
      }
      text('     ');
      if (t.back === 11) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('Leave! This is a happy family. You have no business here!');
          } else {
            text('Get the fuck outta here! This is my home.');
          }
        }
        text(' ');
        if (t.ran === 2) {
          if (t.occ === 2) {
            text("I'm not the guy you're looking for! I just found these naked girls on the street and… FUCK!");
          } else {
            text('Fuck! I knew it.');
          }
        }
        text(' ');
        if (t.ran === 3) {
          if (t.occ === 2 && s.credit >= 1000 && t.girlhome === true) {
            text('Well, well, if it isn’t the famous Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(
              ". You got a daughter at home, right? I'm gonna go get me some young pussy after this fight is over! She's gonna get a new daddy.",
            );
          } else {
            text('Haha. This is your unlucky day, asshole.');
          }
        }
        text('   ');
        if (t.crew >= 1) {
          html('<br><br>Guys! Get that fucker!');
        }
        text(' ');
      }
      text('     ');
      if (t.back === 12) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('Hey, what do you… FUCK! Are you her dad? Hey, she was in on it!');
          } else {
            text('DAMN! Get away from me!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('Hey, don’t touch my stuff. Who are you? OH BY THE MOONS!');
        }
        text(' ');
        if (t.ran === 3) {
          text("Hey, get lost! FUCK! You're gonna regret this!");
        }
        text(' ');
      }
      text('     ');
      if (t.back === 13) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text("By Earth's long forgotten… Fuck!");
          } else {
            text('Who are you? Oh, shit.');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text("Fuck! Alright, you're gonna regret this!");
        }
        text(' ');
        if (t.ran === 3) {
          text("To arms! This'll be your last day, fuckface.");
        }
        text(' ');
      }
      text('             ');
      if (t.back === 14) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2 && t.girlhome === true) {
            text('Haha. Mr. ');
            show(s.pcLastName, '$pcLastName');
            text(
              ". It's you. I swear, by the Moons, that your daughter is my next target. After this is finished. That'll be the last thought to leave that ugly head of yours. ",
            );
          } else {
            text('Hey, in the name of the Moons! Stop!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('The Moons will punish you for this. Oh, great Lunica! Empower me!');
        }
        text(' ');
        if (t.ran === 3) {
          text("By all that is sacred! Stop what you're doing! Or face the consequences!");
        }
        text(' ');
      }
      text('     ');
      if (t.back === 15) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('Oh, more lambs to the slaughter. Haha!');
          } else {
            text("You're gonna see true darkness when I'm done with you!");
          }
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "Haha. Fresh bodies to the ever-growing army of Negzikla. Now, you'll all fill a grand purpose. The awakening is neigh!",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('The awakening is neigh! Prepare yourself with bloodied spears!');
        }
        text(' ');
      }
      text('       ');
      if (t.back === 16) {
        text(' ');
        if (t.ran === 1) {
          text('Uuurgg… I need… Blood...');
        }
        text(' ');
        if (t.ran === 2) {
          text('Give… me… flesh…');
        }
        text(' ');
        if (t.ran === 3) {
          text('Uhhggh… Fl… G…');
        }
        text(' ');
      }
      text('       ');
      if (t.back === 17) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('Oh, come on, please. She was in on it!');
          } else {
            text('Fuck! The itch! Stop it!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text("Haha. You're gonna regret this, loser.");
        }
        text(' ');
        if (t.ran === 3) {
          text("You're such a loser. Now, I'll show you what'll happen to assholes.");
        }
        text(' ');
      }
      text('       ');
      if (t.back === 18) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('Vermin. She was vermin! I had to get it out… OUT!');
          } else {
            text('Frankie, is that you?');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('Oh this here thing will show you blood!');
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "It's time to walk the bloodstained boardwalks. Come here, boy! I'm gonna take you out on a headless raid!",
          );
        }
        text(' ');
      }
      text('       ');
      if (t.back === 19) {
        text(' ');
        if (t.ran === 1) {
          text('Ah, fuck. Seriously?');
        }
        text(' ');
        if (t.ran === 2) {
          text("Hey, don’t touch my books! You're gonna pay for this, asshole.");
        }
        text(' ');
        if (t.ran === 3) {
          text('Who the fuck are you? ');
          if (t.occ === 2) {
            text("Eh, I'll finish this later. Now I'm gonna deal with you!");
          }
          text(' ');
        }
        text(' ');
      }
      text('   ');
      if (t.back === 20) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text("Kids! Get out! Daddy's getting attacked!");
          } else {
            text("Run, kids! It's time for me to face my destiny.");
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('Kids … Run! Father has some business to finish.');
        }
        text(' ');
        if (t.ran === 3) {
          text("Come on! I'm gonna skin you alive! Kids! Get out!");
        }
        text(' ');
      }
      text('     ');
      if (t.back === 21) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('I am not afraid to meet The Old Ones! Bring it on!');
          } else {
            text('The Old Ones will watch this fight! Prepare yourself, bounty hunter!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text("Haha! I am not afraid. I'll drag you into to the endless abyss when death comes.");
        }
        text(' ');
        if (t.ran === 3) {
          text('Are you ready to face the abyss, bounty hunter? Haha!');
        }
        text(' ');
      }
      text('   ');
      if (t.back === 22) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('So you believe the word of a woman? You don’t deserve to live!');
          } else {
            text("You're gonna regret this!");
          }
        }
        text(' ');
        if (t.ran === 2) {
          text("Alright. You're gonna regret this!");
        }
        text(' ');
        if (t.ran === 3) {
          text("Haha. Idiot. You could've saved yourself from so much pain.");
        }
        text(' ');
      }
      text('     ');
      if (t.back === 23) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('Haha. This will be a song of rape, fire and cries!');
          } else {
            text('This song will be called "The bounty hunter\'s demise". Haha! Get him!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text("FUCK! You'll regret this, bounty hunter!");
        }
        text(' ');
        if (t.ran === 3) {
          text('Haha. Idiot. Take him!');
        }
        text(' ');
      }
      text('   ');
      if (t.back === 24) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('By the Moons! At least spare my family! ');
            include('RanGirl');
            show(t.name, '_name');
            text('! Run!');
          } else {
            text('Children! Run! Go with mommy!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text("You bastard! I'll make you pay for this. Run, kids!");
        }
        text(' ');
        if (t.ran === 3) {
          text("You're a demon! Run, children! Don’t wait for daddy!");
        }
        text(' ');
      }
      text('   ');
      if (t.back === 25) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('Oh, fuck! I could’ve made you part of my crew!');
          } else {
            text('No, jokers! Fuckedi-damn!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('Fuck! Chookity-pok!');
        }
        text(' ');
        if (t.ran === 3) {
          text("Alright, you're gonna regret this, flippy!");
        }
        text(' ');
      }
      text('   ');
      if (t.back === 26) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('Hello, dear Sir, ho…. OH FUCK!');
          } else {
            text('Can I help you, S… FUCK!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('Who the hell are you, storming in like this? OH SHIT!');
        }
        text(' ');
        if (t.ran === 3) {
          text('Who do you think you are, com….  OH HELL!');
        }
        text(' ');
      }
      text('   ');
      if (t.back === 27) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            if (t.girlhome === true) {
              text("Haha. It's you, ");
              show(s.pcFirstName, '$pcFirstName');
              text(' ');
              show(s.pcLastName, '$pcLastName');
              text(", isn’t it? I'm gonna go fetch that cute daughter of yours once I'm done with you! Haha!");
            } else {
              text('Well, well, another pig for the slaughterhouse!');
            }
          } else {
            text("You're gonna die a really painful death!");
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('Your biggest mistake, fuck-face!');
        }
        text(' ');
        if (t.ran === 3) {
          text("I'm gonna Entomb you, asshole!");
        }
        text(' ');
      }
      text('   ');
      if (t.back === 28) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('One last Ikaanian to slaughter!');
          } else {
            text("I'm gonna eat your heart when I'm done with you!");
          }
        }
        text(' ');
        if (t.ran === 2) {
          text("Haha. Worst, and last, mistake you'll ever make.");
        }
        text(' ');
        if (t.ran === 3) {
          text('This is gonna hurt, asshole!');
        }
        text(' ');
      }
      text('   ');
      if (t.back === 29) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('Hey, watch it! My wares. Who are y… Oh, fuck!');
          } else {
            text('Hello? My shop is cl…. OH SHIT!');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('Can I… CRAP! A bounty hunter!');
        }
        text(' ');
        if (t.ran === 3) {
          text("You're gonna regret this, loser!");
        }
        text(' ');
      }
      text('   ');
      if (t.back === 30) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text("Grandsire, protect yourself. I'm gonna take down this brute!");
          } else {
            text('Haha. Idiot. Don’t you know who I am?');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text("Grandsire! Run! I'll deal with this asshole.");
        }
        text(' ');
        if (t.ran === 3) {
          text("Haha. You've run into something you can't handle, asshole.");
        }
        text('   ');
        if (t.crew >= 2) {
          text('Alright, get him boys!');
        }
        text(' ');
      }
      text('     ');
      if (t.back === 31) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text("Okay, girl, take it easy. Relax your sphincter, I'm go… WHAT THE FUCK!");
          } else {
            text('Yeah, can I… SHIT!');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          if (t.occ === 2) {
            text(
              "Alright. Now I'm gonna turn you over. Spread your buttocks for me, wi… HEY! What do you want? Can't you see I'm bu… OH DAMN! A bounty hunter!",
            );
          } else {
            text("You're gonna regret this, asshole!");
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 3) {
          text("Hey, who the fuck are you? Don’t step there, I've just… OH FUCK!");
        }
        text(' ');
      }
      text('     ');
      if (t.back === 99) {
        text(' ');
        if (t.ran === 1) {
          if (t.occ === 2) {
            text('VV');
          } else {
            text('xxx');
          }
        }
        text(' ');
        if (t.ran === 2) {
          text('XXX');
        }
        text(' ');
        if (t.ran === 3) {
          text('XXX');
        }
        text(' ');
      }
      text('               ');
    });
    text(' ');
  }
  text('     ');
  if (t.bhtavern === true) {
    text('   ');
    t.name = s.bh1[0];
    text(' ');
    t.lastname = s.bh1[1];
    text(' ');
    t.crew = s.bh1[2];
    text(' ');
    t.back = s.bh1[10];
    text(' ');
    t.level = s.bh1[3];
    text(' ');
    t.loci = s.bh1[5];
    text('   ');
    if (t.loci === 1) {
      t.loci = 'Redhaven';
    }
    text(' ');
    if (t.loci === 2) {
      t.loci = 'Hamilton Square';
    }
    text(' ');
    if (t.loci === 3) {
      t.loci = 'Westside';
    }
    text(' ');
    if (t.loci === 4) {
      t.loci = 'Marston Avenue';
    }
    text(' ');
    if (t.loci === 5) {
      t.loci = 'The Docks';
    }
    text(' ');
    if (t.loci === 6) {
      t.loci = 'Watery Eyes';
    }
    text(' ');
    if (t.loci === 7) {
      t.loci = 'Stokke Hill';
    }
    text(' ');
    if (t.loci === 8) {
      t.loci = "Kasey's Park";
    }
    text(' ');
    if (t.loci === 9) {
      t.loci = "Imogen's Barrow";
    }
    text(' ');
    if (t.loci === 10) {
      t.loci = "Preacher's Pond";
    }
    text(' ');
    if (t.loci === 11) {
      t.loci = 'Hamah Bay';
    }
    text('   ');
    t.occ = 1;
    text('   ');
    if (s.bh1[8] === 'Rapist') {
      t.occ = 2;
    }
    text(' ');
    if (s.bh1[8] === 'Ex-soldier' || s.bh1[8] === 'Huntsman' || s.bh1[8] === 'Raider') {
      t.occ = 3;
    }
    text(' ');
    if (s.bh1[8] === 'Merchant') {
      t.occ = 4;
    }
    text('       ');
    if (s.adpos === 0 && s.adpos2 === 0) {
      text(' In what manner do you search for information regarding ');
      show(s.bh1[0], '$bh1[0]');
      text("'s whereabouts? ");
      s.pic = 1900;
      text(' ');
    }
    text('   ');
    if (s.adpos === 1 && s.adpos2 !== 1) {
      text(' ');
      s.askedbh = true;
      text(' ');
      t.mani = true;
      text(' ');
      s.chance = s.manipulate;
      text(' ');
      if (s.masterint >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.masterint >= 80) {
        s.chance += 10;
      }
      text(' ');
      if (s.credit >= 1000) {
        s.chance += 10;
      }
      text(' ');
      if (s.credit >= 2000) {
        s.chance += 10;
      }
      text(' ');
      if (s.credit >= 4000) {
        s.chance += 15;
      }
      text(' ');
      if (s.credit >= 7000) {
        s.chance += 15;
      }
      text(' ');
      include('DiceRolls');
      text(' ');
      s.chance -= s.skillroll;
      text('   ');
      addmins(30);
      text(' ');
      s.daycount += 5;
      text('   ');
      if (t.level >= 2) {
        s.chance -= 10;
      }
      text(' ');
      if (t.level >= 4) {
        s.chance -= 15;
      }
      text('       ');
      if (s.wopos === 6) {
        html(
          " You ask around among friends, contacts and other Redhavenites that might know something about your bounty's location. <br>" +
            '<br>',
        );
        s.pic = 19;
      }
      text('   ');
      if (s.wopos === 61) {
        text(
          " You ask around among Watery Eye's dodgy clientele, hoping to find some information about your bounty's whereabouts. ",
        );
        if (s.disp_dv >= 40) {
          s.chance += 10;
        }
        if (s.disp_dv >= 140) {
          s.chance += 10;
        }
        if (s.disp_dv >= 240) {
          s.chance += 10;
        }
        html('<br><br>');
        s.pic = 20;
      }
      text('     ');
      if (s.chance >= 1) {
        text(' ');
        include('RanMale');
        text(' ');
        include('Success');
        html('<br><br> You score some important information about your target! A local, ');
        show(t.name, '_name');
        text(", gives you a relatively detailed summary of the guy you're looking for: ");
        t.telling = true;
        text(' ');
      }
      text('     ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " You're unsuccessful in obtaining information about your target. Try again later, search Raana manually or bribe your way to his location.   ",
        );
      }
      text('     ');
    }
    text('   ');
    if (s.adpos2 === 1) {
      text(' ');
      include('RanMale');
      text(' ');
      s.askedbh = true;
      text(' After asking around for someone willing to spill information, you meet up with a local guy named ');
      show(t.name, '_name');
      text(', who gives you a short description about your target:       ');
      if (s.wopos === 6) {
        text(' ');
        s.pic = 19;
        text(' ');
      }
      text('   ');
      if (s.wopos === 61) {
        text(' ');
        s.pic = 20;
        text(' ');
      }
      text('     ');
      t.telling = true;
      text(' ');
    }
    text('   ');
    if (t.telling === true) {
      t.name = s.bh1[0];
      html('<br><br>');
      t.ran2 = random(1, 3);
      el('em', {}, () => {
        text('   ');
        if (t.back === 1) {
          text('   ');
          if (t.ran2 === 1) {
            text('Oh… Haha. ');
            show(t.name, '_name');
            text(
              '. Yeah. Really outdoorsy. Never lives inside a building. Smug guy. Just follow the smell of sweat and smoked salmon.',
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "That's where you'll find him. Probably in a tent or behind some twigs. A really outdoorsy guy. Hates the city.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "This guy hates the city. He's a true mountain man, as they're called. You'll probably find him in a tent or an overly-built camp out there.",
            );
          }
          text('   ');
        }
        text('     ');
        if (t.back === 2) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "Haha, such a fool. He took his fucking wagon with him. He's a collector of goods. All sorts of goods. Really easy to spot. Just follow the trail of that idiot.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Just look for a wagon with his initials. Stupid guy. Yeah, he's escaping the law with his fucking family wagon!",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "Haha, yeah. He's special alright. Travels with a wagon. Full of useless stuff. Not that hard to track down. ",
            );
            if (t.crew >= 1) {
              text('He used to hang out with old Dobson by the way. Scary type. He might still be around.');
            }
          }
          text('   ');
        }
        text('   ');
        if (t.back === 3) {
          text('   ');
          if (t.ran2 === 1) {
            text('Oh, and that ');
            show(t.name, '_name');
            text(
              " is the pervy type. Just look around for naked girls and you'll find him. Girls of… the younger variety, if you know what I mean. ",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Oh, last I heard, he snatched up this young woman and took her along with him. And he's not treating her like a princess if you know what I mean? Mean one, that ",
            );
            show(t.name, '_name');
            text(". Just look for her and you'll probably find him.");
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "He's a strange creature. Likes to hang out with young girls. And now I'm talkin' really young if you get what I'm sayin'. Girls who've barely gotten their titties yet. HA! Pervy one… ",
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 4) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "He's a special guy, that one. Yeah. Likes incense and other girly stuff. Should be relatively easy to catch as he… deviates from the norm. If you know what I mean. ",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "That guy. Haha. Far from your ordinary bloke, if you know what I mean. He's… bending the rules in all sorts of ways. You'll see when you catch him.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "That guy's really special. He likes \"everything\" if you know what I mean. He's even been hitting on me, for Moons' sake! … Yeah, that's right. He's a homosexual. Nothing wrong with that. Not at all. I just prefer pussy.",
            );
          }
          text('   ');
        }
        text('       ');
        if (t.back === 5) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              'That guy. An easy catch. Sports a huge scar over his head. You\'ll see what I mean. It\'s so huge it completely overshadows his "personality". Haha.',
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Yeah, well, he'll be an easy catch. He has this huge scar, actually two of them if you look closely. I think he's been in one knife fight too many if you'd ask me.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "Alright, here's something for you. He'll be real easy to catch. The man's carrying a huge scar over his head. He's actually shaved himself so everyone will notice it. ",
            );
          }
          text('   ');
        }
        text('     ');
        if (t.back === 6) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "He looks normal. But looks can be decivin' – or whatever the learned ones call it. This guy's a mountain man. He's slain a huge lizard all by himself. Watch the fuck out! Don’t try to get him with a knife or sword. Shoot the bastard before he gets to close.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Avoid close combat with this guy, okay? He's a mountain man. Known for killin' the largest lizard this side of Prometheus.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "Okay, I'm gonna tell you somethin' really important. This here's a true mountain man you're going after. A big game hunter. Stay outta close combat, okay?",
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 7) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "Haha. You're going after a real dork. Okay? He's been using this ugly tent that's so colorful that the people up in the Mastersphere can see it. The same goes for his clothes!",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "You'll notice him when you see him, alright? He dresses in these strange clothes, maybe some sort of fashion that dates back I dunno how many years. The same goes for his tent.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "This will be an easy catch for ya. Yeah, he dresses in these weird clothes and extravagant decorations that'll make even a charuck afraid. Look for something that's really odd and that's most certainly him. Haha!",
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 8) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "This guy's really special, okay? He carries this odd wig and old clothes. Like he's worshipping some long-gone era. I dunno. You'll see when you find him.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "We're talking about a real weirdo here, okay. He cannot live in the present. He dresses like they did, I dunno, 200, 500 years ago? A real oddball.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "You're goin' up against a real oddball. He dresses like this stupid judge or something. Dunno what to call it. With a wig, cape and everything. You'll see what I mean when you catch him.",
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 9) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "He actually used to play here. He's a musician. Likes the lute. Good singer. Too bad yer slittin' his throat. Well, that's life.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "This is so sad, really. One of the city's best troubadours. Yeah. He plays the lute, as a side job. Used to play here too. I can bet a golden dollar he carries that thing along with him. So, look for that. And a guy with long hair.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "That guy's actually an old trouper. Yeah, a musician. Not a soldier. Great with the lute. Pleasant to listen to. Handsome face. He was one of the first musicians I really came to appreciate. ",
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 10) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "(British accent) Yeah, he's an easy wobbler to catch. Dresses like those old bloody magistrates, cape and leather boots that're not particularly fit for walking in. If you get what I'm sayin'. Haha.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Yeah, that fool. I've talked to him a couple of times; we share the same profession so we've ran into each other. ",
            );
            if (t.occ === 2) {
              text('Not… the going after females and raping them job, but what he did before that. Haha!');
            }
            text(
              " You should be able to spot him from the way he dresses. One could think he's a stupid Swede or something. Leather capes, tunics and other oldie stuff.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              'Haha, yeah. I know him. Looks like something out of a history book. Dresses in old tunics, capes and other useless things. Should be an easy geezer to catch.',
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 11) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "Oh, that guy. Well, keep your daughters away if you have any, ‘cuz he's every father's nightmare. He likes them young. Really young. That's what’s gotten him into trouble. He can't afford slaves so he goes after free ones. Haha. Stupid fool. Just walk around looking for red-eyed kids and you'll be able to track him easily.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              'That fucker. Yeah. I know about him. And please, do me a favor. Make him suffer. He raped my little girl. ',
            );
            include('RanGirl');
            text(' ');
            show(t.name, '_name');
            text('. ');
            t.aget = random(10, 16);
            text(' She was only ');
            show(t.aget, '_aget');
            text(' years old when he pulled her down in a basement and had his way with her. ');
            t.father = true;
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Haha. Oh, yeah. I know about old ');
            show(s.bh1[0], '$bh1[0]');
            text(
              ". He's… special. Likes to hang out with underage girls. In an improper manner, if you know what I mean. He's got a thing for ladies that are still… not fully grown. It's extra bad that he's not the kindest of souls.",
            );
          }
          text('   ');
        }
        text(' ');
        if (t.back === 12) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "Ah, Mr. Scrapper. Yeah, I know about him. He's been doing business with half of Ikaanos by now. Haha…",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text('I know him. He owes me money. Took around 500 pounds of iron from my backyard. Fucking asshole.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "Yeah, that guy. A scrapper of the lowest sort. I've heard many a story about him that I could tell ya. Haha…",
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 13) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "Ah, yeah, that guy. A cultist? I don’t know, but he likes to worship all sorts of strange stuff. Look for a makeshift temple and he'll most likely be there. Hahah.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Follow the smell. That's all I can tell you. He uses all sorts of strange perfumes and stuff when worshipping those gods of his. A really strange guy.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "Haha. What can I say? He's taking the Moon ceremonies to a completely new level. Should be really easy to spot.",
            );
          }
          text('   ');
        }
        text('     ');
        if (t.back === 14) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "Ahh. That guy. I think he was an old priest or something. For the Moon church. They might've booted him once he started his criminal path.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              'Haha, I remember that guy. Always talked about those damn… Ehm, I mean, sacred moons. A church-goer. Hardcore.',
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              'Oh. Him. Yeah, I remember that guy from back in the days. So overly-religious. Dunno why he chose the criminal path.',
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 15) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "Ahh, a dangerous fella. Take my warning seriously. He's involved in one of those death cults. They sacrifice children, drink virgin blood and use rape to honor their gods. I'm telling ya the truth. I seen one of them flying a fucking broomstick once – probably away to a dark moon somewhere that we mortals can't see.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Yeah, I know the guy. He's a cultist, of the worst type. Probably busy preaching his mumbo-jumbo to some gullible kids right now.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Yeah, I used to know him back when I was younger. Remember him being pretty decent then. ');
            if (t.occ === 2) {
              text(
                "But one day, he raped that young girl... Changed after that. Like he'd tasted denaar for the first time.",
              );
            }
            text(' ');
          }
          text('   ');
        }
        text('   ');
        if (t.back === 16) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              'I dunno what to say. Knew him a couple of years ago. He started having these strange visions… It changed him somehow. ',
            );
            if (t.occ === 2) {
              text('Jumped every female he saw, tried to rape them. Which finally got him into trouble.');
            }
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Yeah, I know him. The world's best guy just a year ago. Then, I dunno what happened. He was down in the catacombs and found something. Maybe gold? That can pervert a guy's mind in worse ways than a wife. Haha.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text("Yeah, that guy. An old acquaintance. I've had trouble recognizing him lately. ");
            if (t.occ === 2) {
              text(
                "He's always had an unhealthy relationship with the female body so I can't say I'm surprised he's wanted for unauthorized rape. ",
              );
            }
            text(' ');
          }
          text('   ');
        }
        text('   ');
        if (t.back === 17) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "Yeah. I know him. He's a classic. Started using denaar, then everything just went downhill. Follow that sweet scent and you'll find him. Try not to get addicted, haha!",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Such a sad story, that guy. Oh, ');
            show(s.bh1[0], '$bh1[0]');
            text(', you fucking fool. I can tell you what happened, Mr. ');
            show(s.pcLastName, '$pcLastName');
            text('. He got hooked. To the denaar. Simple as that. Been doing stupid things ever since. ');
            if (t.occ === 2) {
              text('Like… Getting an unhealthy appetite for women.');
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "A classic resin victim. Been smoking denaar for a couple of years. And now his brain's all filled with that sticky alkaloid. Poor creature. ",
            );
            if (t.occ === 2) {
              text("Well, that doesn’t give you the right to run around rapin' little girls, huh?");
            }
          }
          text('   ');
        }
        text('   ');
        if (t.back === 18) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "Haha. That guy. Yeah, I know him. Or… I know who he is anyway. Went completely insane a couple of years ago. Dunno what happened. Goes around mumblin' all these strange things… ",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Yeah, that guy. Completely cracked in the head. Last time I saw him, he was here, and he'd shit his pants! The guards had to throw him out becuz' be was pestering the entire room.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              'That poor creature. Yeah, I know about him. We grew up not far from each other. He wasn’t right in the head then and certainly not now. I think his denaar-addicted mother dropped him when he was a newborn or something. ',
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 19) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "Well… Yeah. I know about him. I… I don’t think he's done it to be honest. Such a distinguished gentleman. ",
            );
            if (t.occ === 2) {
              show(s.bh1[0], '$bh1[0]');
              text(
                " used to work at the Town Hall as an examiner, that's all I know about his… overly-active taste for female flesh.",
              );
            }
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Yeah. Him. The guy you least expected. Looks like an Academy professor. Dunno what happened. ');
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              'Yeah. A real gentleman. I mean… for real! Nicest guy I ever met. Dunno what happened, really. Well, I guess he just got sick of it all.',
            );
          }
          text('   ');
        }
        text(' ');
        if (t.back === 20) {
          text('   ');
          if (t.ran2 === 1) {
            text('Yeah. Him. ');
            show(s.bh1[0], '$bh1[0]');
            text(' "The Urchin Collector". Hangs around with homeless kids. ');
            if (t.occ === 2) {
              text(
                "I dunno if he… wants them to supress his… desires, but he's certainly up to no good. Sick bastard.",
              );
            } else {
              text("I think they're the only humans left that still respect him.");
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Ah, yeah. Always been a bit of a weirdo. Likes to hang out with kids. Especially homeless ones. ');
            if (t.occ === 2) {
              text(
                "Thinkin' about what that guy's wanted for, there's no question about what he does to them. Bastard.",
              );
            } else {
              text(
                "I don’t think he's looking for young cooch . He just… wants to have people around him and they're the only ones available.",
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ran2 === 3) {
            text('I know that guy. He grew up at an orphanage. Still likes to hang out with urchin kids. Haha. ');
            if (t.occ === 2) {
              text(
                "And… Ehm, I heard he was rejected by a girl when he was younger. Another urchin, his age. Now that guy's sick mind is still lookin' for that love. He's much older, but he still wants someone her age, if you know what I'm sayin'? Sick bastard.",
              );
            } else {
              text(
                "I don’t think he wants to abuse them or anythin' but I know he's up to no good. Making thieves outta them or something.",
              );
            }
            text(' ');
          }
          text('   ');
        }
        text('   ');
        if (t.back === 21) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              'Ah, yeah. Know him. One of those… devout Elders. Worshipping that great god underneath the sea. Creepy guy. His religiousness, or whatever you call it, makes me sick.',
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "A really nice guy, before he joined up with that cult that worships the god underneath the sea. Now he's just… creepy.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            html(
              "I know him. His parents were really sick. They… sacrificed themselves to that god who lives in the sea. Then, he took up their traditions. Now he's even more devout than his freaking parents. Haha. <br>" +
                '<br>' +
                ' Just wait a couple of months and his body will be found floating in the Irendorian Bay. Save you the ammo.',
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 22) {
          text(' ');
          if (t.ran2 === 1) {
            text(
              "Yeah. Him. Always a dabbler. A silver-tongue. He could persuade a father to give him his daughter. Slave documents signed and everything! Haha. Seriously. He's a manipulative son-of-a-bitch. Don’t listen to him, okay.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Oh. That fucker. He's tricked me so many times I've lost count. Good thing he's finally gonna meet his creator. A silver-tongue. Of the worst kind.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text("Yeah, him. Nice guy. Can't believe he's wanted. ");
            show(s.bh1[0], '$bh1[0]');
            text(' always managed to get outta trouble if he found himself in any. ');
          }
          text('   ');
        }
        text('   ');
        if (t.back === 23) {
          text('   ');
          if (t.ran2 === 1) {
            text('Yeah. I know that guy. Such a weird case. Travels with a troubadour. Should be easy to spot.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "I know him. A dabbler in the art of music. Travels with a minstrel who's far away from discrete, if you know what I mean? Should be easy to catch.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              'Hmm. Yeah. Last I saw him, he was here. His hired troubadour was all over the place, angry that his Master had been bad-mouthed and "framed". One day later, I saw his bounty posted at the Town Hall.',
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 24) {
          text('   ');
          if (t.ran2 === 1) {
            text('Hmm. Yeah. Last I heard, he took his family with him and fled. Always a devout father.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Yeah. Sad story. He took his family with him and everything. Heading to New Eden from what I heard.');
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "I know him. We used to do business together. He took his family with him. Heading for New Tokyo. At least that's what I heard.",
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 25) {
          text('   ');
          if (t.ran2 === 1) {
            text('Haha. His death will not be a waste of a good man. Such a dork.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Oh, him. The dorkiest guy I've ever known. Won't be missed. So quiet around here now that he's wanted. ",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              '(Sigh) I know him… Fuck. We used to be partners. We were "the brotha crew". We scored so much boobas we could float home on the pussy-juice! Now, he\'s abandoned me. Deserves to be killed off.',
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 26) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              'Ah, yeah. I know him. Huge guy. You cannot miss him. Not particularly muscular. He just likes good food.',
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Oh, yeah. "The bagel man". Haha. Funny guy. Really overweight. Hard to miss. ');
          }
          text(' ');
          if (t.ran2 === 3) {
            text("So, you're looking for him? HIM with big letters. Haha. Cuz' he's really big. Hard to miss.");
          }
          text('   ');
        }
        text('   ');
        if (t.back === 27) {
          text(' ');
          if (t.ran2 === 1) {
            text('Oh, by the Moons. Yeah. I know him. A real sicko. So perverted. ');
            if (t.occ === 2) {
              text(
                "Even if I've screwed a couple of girls a bit too hard myself a couple of times, I feel sorry for this guy's victims.",
              );
            }
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "You're chasing after him? Well, about time. He doesn’t deserve to live. Such a sicko. Really perverted.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "Oh, he's finally caught up with justice you say? Doesn’t surprise me. He's a real sicko. A perverted… murderer who doesn’t deserve to live.",
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 28) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "Oh, him. Easy to spot. He's a tribalist. Tattooed. Fights like a bull, though, so be careful around him",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text('Yeah, a real nut-case. Born and raised as a hunter. Pretty good with the crossbow and sword. ');
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "Oh, I know him. Been working with the Scandies, even if he's not of their kind. A tribalist. Tattooed and trained in the art of hunting.",
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 29) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "Oh, that tinker-tanker? Well, follow the trail of crap and you'll find him, haha! He is a collector. Of the worst kind.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Haha, what kinda trouble has he gotten himself into now? That guy. Wow. He's an avid collector. Of absolute crap. The stuff real scavvies leave behind.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text('Yeah, I know him. Wasn’t he a merchant or something? ');
            if (t.occ === 2) {
              text('Or maybe that was his second, non-pussy-related job.');
            }
            text(" He collects stuff. Crap. That he'll never be able to sell. Travels around with a pack of mules.");
          }
          text('   ');
        }
        text('     ');
        if (t.back === 30) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "Yeah, I know about him, and his… soothsayer. That's right. He travels around with this old man who guides him. Maybe it's his guru or something?",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "That guy? Well, whatever shit he's gotten himself into, it's probably that old man's fault. The one ",
            );
            show(s.bh1[0], '$bh1[0]');
            text(
              " travels with. He's 80 or something. Our mutual friend here does exactly what that old geezer tells him to do. Haha… Fuck.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "I'm very familiar with him. Travels around with an old soothsayer or something. Maybe it's his uncle, I don’t know, but people say that old geezer can reveal one's future. Scary guy. Not ",
            );
            show(s.bh1[0], '$bh1[0]');
            text(". I'm talking about his follower.");
          }
          text('   ');
        }
        text('   ');
        if (t.back === 31) {
          text('   ');
          if (t.ran2 === 1) {
            text(
              "Oh. Him. Yeah. Mr. Clean. Always too fucking neat and handsome. But what he's doing is a sickness. You'll know when you catch him.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              'I know him. We were friends long ago. B… Before his criminal career, of course. I have nothing to do with him nowadays.',
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "Yeah, I remember him. Did a few deals with the guy, long ago. He's so… odd. Neat in a way. Everything needs to be perfect. I guess he tried to correct one thing too many, and that got him wanted. Haha. Poor bastard.",
            );
          }
          text('   ');
        }
        text('   ');
        if (t.back === 99) {
          text('   ');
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
          text('   ');
        }
        html('<br><br>');
        if (t.father !== true) {
          text(" Anyway, you'll find him in ");
          el('strong', {}, () => {
            show(t.loci, '_loci');
          });
          text(". He's been hanging around there for some time now, last I heard. ");
        } else {
          text(' That child molester holds out in ');
          el('strong', {}, () => {
            show(t.loci, '_loci');
            text('.');
          });
          text(' In a camp somewhere, probably. Go get him. And say hello from me, okay? ');
        }
        text('     ');
      });
      text(' ');
    }
    text('     ');
  }
  text('     ');
  if (t.bhdesc === true) {
    text('   ');
    t.crew = s.bh1[2];
    text('            ');
    if (t.back === 1) {
      text('   ');
      if (t.ran === 1) {
        text('You find ');
        show(t.name, '_name');
        text(' standing next to a roaring fireplace, looking overly smug and confident. ');
        if (s.wopos >= 100) {
          text(
            "You can tell he's in his natural habitat – out in the wilds; freedom, anarchy and a great place to stay away from the law. Up until now.",
          );
        } else {
          text('He looks dreamily toward the horizon, his mind almost wandering off.');
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 2) {
        text('You spot ');
        show(t.name, '_name');
        text(" drinking from a bottle next to an old tent that's recently been erected. ");
        if (s.wopos >= 100) {
          text("Everything about his place is neat and professional – you can tell he's an outdoor kind of guy.");
        } else {
          text(
            'He seems a bit troubled, however, constantly reacting to distant gunfire or other sounds coming from the city.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.ran === 3) {
        text("You're able to observe ");
        show(t.name, '_name');
        text(' chatting with a local peddler, not far from his makeshift campsite. ');
        if (s.wopos >= 100) {
          text('The peddler is obviously someone he knows out here in the wilds.');
        } else {
          text('The merchant hands him a bag of noodles before hurrying away pulling his hand-drawn cart behind him.');
        }
        text(' ');
      }
      text(' ');
    }
    text('     ');
    if (t.back === 2) {
      text(' You find ');
      show(t.name, '_name');
      html(
        "'s camp next to a wagon full of goods, haphazardly placed around a large tent. It's obvious that he's carrying more than would be healthy for someone who's on the run. <br>" +
          '<br>',
      );
      if (t.occ === 1) {
        text('An elderly man, wearing a slave tattoo, sits shackled next to his wagon.');
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "There's no mistake about what's going on inside his temporary abode - muffled screams and moans from a young girl getting her body violated tell that Mr. ",
        );
        show(t.lastname, '_lastname');
        text(' has no intention to leave his old profession behind. ');
        s.saved = 1;
        text(' ');
      }
      text(' ');
      if (t.occ === 3) {
        text('The man himself sits casually next to a fireplace, tending to one of his many weapons.');
      }
      text(' ');
      if (t.occ === 4) {
        text('The once-esteemed merchant sits casually next to a small fireplace not far from his oversized carriage.');
      }
      text('   ');
    }
    text('     ');
    if (t.back === 3) {
      text(' You find ');
      show(t.name, '_name');
      html(
        " inside a ruined building from the pre-Severance era. Here, he's erected a rather cozy camp with candles, wind deflectors and a primitive shelf on which to place his possessions. It looks like his intentions are to stay in this place for a longer period of time. <br>" +
          '<br>',
      );
      if (t.occ === 1) {
        text('Two girls, not older than 12, sit shackled to a ');
        if (s.wopos >= 100) {
          text('moss-covered cliff');
        } else {
          text('wall');
        }
        text(
          " opposite the blankets used by your bounty as his sleeping-quarters. They're tired, with bloodied, naked feet that tell you they've been on the road for several days. ",
        );
        s.saved = 11;
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "A girl, not older than 14, lies unconscious in a mess of blankets in the main room. It's probably your bounty's latest victim – her tattered clothes and bruised body clearly show that she's not someone he takes good care of. ",
        );
        s.saved = 1;
        text(' ');
      }
      text(' ');
      if (t.occ === 3) {
        text(
          'A young girl, dressed in dirty, tattered clothes, lies unconscious in a mess of old blankets not far from where your bounty is sitting. ',
        );
        s.saved = 1;
        text(' ');
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "He's just about to be served by a red-eyed, lightly dressed girl in her teens. It's obvious that the merchant has other tastes than merely the acquisition of gold. ",
        );
        s.saved = 1;
        text(' ');
      }
      text('   ');
    }
    text('       ');
    if (t.back === 4) {
      text(' ');
      if (s.wopos <= 99) {
        text('You find ');
        show(t.name, '_name');
        text(
          " standing in an overgrown alley, where he's made a temporary camp next to an old apartment building. A heavy scent of incense lies over the area.",
        );
      } else {
        text('You find ');
        show(t.name, '_name');
        text(
          " in a queerly decorated campsite situated in a steep gorge far away from any roads. The smell of the incense is what gave away his position – the guy's nag champa lies like a mist in the forest.",
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          "He's currently lying on an oriental carpet, touching himself in an inappropriate manner. You don’t know what's more shocking – the sexually active man, or the expensive carpet acting as part dirt-cover, part cum-catcher.",
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          'A young boy, not a day over 18, lies naked on a carpet next to your bounty. The boy looks relatively unharmed and is likely a prostitute or a fellow crew member. ',
        );
        s.saved = 4;
        text('  ');
      }
      text(' ');
      if (t.occ === 3) {
        text(
          'Your bounty is currently checking his richly decorated gear that hangs from an extravagant belt that probably costs as much as his weapon. ',
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "He's currently occupied with inspecting a bag of wares tied to a mule that has seen better days. The goods are of a completely different nature, however; fine linen, fancy candlesticks and decorations that befit a mansion.",
        );
      }
      text('   ');
    }
    text('   ');
    if (t.back === 5) {
      text(' ');
      if (s.wopos <= 99) {
        text('You find ');
        show(t.name, '_name');
        text(
          " inside an abandoned coffee-shop, in the offbeat parts of this neighborhood. His face is covered with a huge scar – telling you he's seen fights before.",
        );
      } else {
        text('You track ');
        show(t.name, '_name');
        text(
          " for two minutes back to his camp, when he's out fetching water in a nearby pond. A huge scar, maybe caused by a lizard, covers his bald head, telling everyone that this guy is not to be messed with.",
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text('You also spot two women in their mid-50s, horribly emaciated, lying shackled on an oriental carpet. ');
        s.saved = 5;
        text(' ');
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "A young girl suddenly walks into his temporary abode with a bag of beets. She's shackled, dressed in nothing but a string bikini, and receives a loud smack over her buttocks as a thank you for her work. ",
        );
        s.saved = 1;
        t.rans = random(1, 5);
        html('<br><br><strong>Young girl:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.rans === 1) {
            text('(Sobbing) Th… Thank you, Sir, for teaching me how to act as a… good slave.');
          }
          text(' ');
          if (t.rans === 2) {
            text('(Sobbing) Please, I just want to go home to my parents!');
          }
          text(' ');
          if (t.rans === 3) {
            text('Ouch! (Sobbing)');
          }
          text(' ');
          if (t.rans === 4) {
            text("Ouch! Please (sobbing), please don’t hurt me! I'll do anything!");
          }
          text(' ');
          if (t.rans === 5) {
            text('Aww! Please… Just let me go. I beg you!');
          }
          text('   ');
        });
        text('   ');
      }
      text(' ');
      if (t.occ === 3) {
        text("There's a large bag of goods lying on a blanket in the middle of his temporary hideout. ");
      }
      text(' ');
      if (t.occ === 4) {
        text(
          'Before placing himself next to a boiling coffee pot, your bounty goes through a bag of wares one more time – probably the only thing he has leftover from his merchant days.',
        );
      }
      text('   ');
    }
    text('       ');
    if (t.back === 6) {
      text(' ');
      if (s.wopos <= 99) {
        text('You find ');
        show(t.name, '_name');
        text(
          " on the backside of an abandoned industrial storage facility, where he's made a makeshift camp out of old concrete blocks and tarps. It looks professional, despite the meager materials he's been using to build it.",
        );
      } else {
        text('You spot ');
        show(t.name, '_name');
        text(
          " next to a babbling brook far away from the main road that goes through this area. Here, he's made a makeshift camp from old haalwood trunks and a dirty tarp. The hideout looks hastily prepared but it somehow melts perfectly into its surroundings.",
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          "There's a coffee pot boiling over an open fire – and it was the billowing smoke that finally gave him away. Coffee isn’t so healthy after all.",
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "You see a horrible sight about ten yards away from his temporary abode – the body of a young woman, recently strangled to death. This is probably the rapist's latest victim. ",
        );
      }
      text(' ');
      if (t.occ === 3) {
        text(
          "Despite the scant setup, you spot several factors that tell you he's a man used to living in the field – a hole to keep his ammo dry, a trip-line and gunner slits that he could potentially take cover behind, while still using a ranged weapon.",
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          'Two large bags of goods cover half of his amateurish setup – the man has probably taken his entire store with him. ',
        );
      }
      text(' ');
    }
    text('   ');
    if (t.back === 7) {
      text(' ');
      if (s.wopos <= 99) {
        text('You find ');
        show(t.name, '_name');
        text(
          " in an extravagant camp that he's having trouble hiding in a small, overgrown park next to an abandoned store.",
        );
      } else {
        text('You find ');
        show(t.name, '_name');
        text(
          " in a large camp in a clearing – where he's walking around over-confidently in clothes looking like something out of a 19th century steampunk novel.",
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          "Right now, he's occupied with tending to his weapon, which he's also decorated in a way that makes it more dorky than efficient.",
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "There's a sobbing young woman sitting in a ditch not far from his camp – it's obvious that she's just been subjected to your bounty's sexual desires. ",
        );
        s.saved = 2;
        text(' ');
      }
      text(' ');
      if (t.occ === 3) {
        text(
          "Right now, he's tending to his weapon, which is the only thing that's not dorky – in fact, it's well-preserved state tells you that you're dealing with a professional warrior and not some pompous nobleman from Emerald Island.",
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          'It\'s obvious that this merchant has had trouble selling his "style" to others, however. Why else would his camp be littered with useless junk, and why has he been forced to finally choose the criminal path?',
        );
      }
      text(' ');
    }
    text('   ');
    if (t.back === 8) {
      text(' ');
      if (s.wopos <= 99) {
        text('You find ');
        show(t.name, '_name');
        text(
          "'s temporary camp inside an old, abandoned mansion, which, together with his odd choice of 18th century clothes, almost make him look like a ghost that's lived there for 200 years. ",
        );
      } else {
        text('You find ');
        show(t.name, '_name');
        text(
          "'s temporary camp in a large clearing, where he's erected a pavilion and hung a white, 18th century wig on a clothesline.",
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          "Right now he's instructing a young Asian boy, not a crewmember but obviously a servant, on how to properly manage a camp.",
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "Right now, he's having his way with a young, naked girl, forcing her to blow his massive hardon while reciting poems out of a notebook. ",
        );
        s.saved = 2;
        text(' ');
      }
      text(' ');
      if (t.occ === 3) {
        text(
          "Despite his inability to stay in the present, there's no doubt he's a formidable warrior – his modern firearm hangs ready on his side, glistening from a recent polish.  ",
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "There's also a bag of unsellable goods lying on a carpet next to where he's preparing food. It's obvious that this ex-merchant can’t even sell off these goods – let alone stay away from justice.",
        );
      }
      text(' ');
    }
    text('   ');
    if (t.back === 9) {
      text(' ');
      if (s.wopos <= 99) {
        text(
          'What gives your bounty away is his inability to stop playing his lute, which acts as a waypoint that leads directly to the treasure. Next to an abandoned industrial building, an old song rises to the skies, composed long before humans even knew how to print books.',
        );
      } else {
        text(
          "You're able to find your bounty here by following the faint sound of a lute, coming from a clearing next to a large cliff, far away from the main road. Here, you find a makeshift camp that bathes perfectly in the greenish light coming from the trees above.",
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          "The man stops suddenly when being given a cup by a young boy, who's obviously a slave or servant of some sort. He continues his music after taking a large gulp of the unknown liquid.",
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "There's also a teenage woman sitting next to a fireplace, a couple of yards away from the one-man show. Her eyes are red, her body covered only by a thin blanket. It's obvious that ",
        );
        show(t.name, '_name');
        text(
          " uses her for his own selfish desires, both from the way he looks at her, but also from the girl's shivering and bruised body. ",
        );
        s.saved = 2;
        text(' ');
      }
      text(' ');
      if (t.occ === 3) {
        text(
          'A well-oiled, perfectly tuned weapon lies next to him – revealing that this troubadour is not only a musician, but also an experienced warrior.',
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          'His camp is as extravagant as his music – heaps of clothes, satchels and other goods lie strewn over the ground.',
        );
      }
      text(' ');
    }
    text('     ');
    if (t.back === 10) {
      text(' ');
      if (s.wopos <= 99) {
        text('You find ');
        show(t.name, '_name');
        text("'s camp inside a small, overgrown park that (almost) conceals his burlap tent from outsiders.");
      } else {
        text('You find ');
        show(t.name, '_name');
        text(
          " squatting behind a makeshift palisade of newly chopped trees. It's far from complete, but the intrusion made in this otherwise wild-grown area is what gives him away.",
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          "He's currently occupied with sharpening his large combat dagger, sitting restlessly in armor that looks like it belongs in a museum.",
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "An almost-naked girl in her teens can be seen resting in a corner inside his camp. Judging from her deplorable state, she's obviously there for his amusement and not as a true companion. ",
        );
        s.saved = 1;
        text(' ');
      }
      text(' ');
      if (t.occ === 3) {
        text(
          "There's no doubt he's gone all-in when it comes to perfecting his warrior skills – a sword hangs loosely from a nearby branch, a glimmering dagger idles on his belt and a well-maintained gun is constantly within arm's reach.",
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "He's obviously a clothing merchant that probably sells most of his wares to Scandis down in Watery Eyes – at least judging from how he's dressed himself; a cape, a wool shirt, laced leather boots and a hat that resembles something from an old Robin Hood movie.",
        );
      }
      text(' ');
    }
    text('   ');
    if (t.back === 11) {
      s.saved = 1;
      text(' ');
      if (s.wopos <= 99) {
        text('You find ');
        show(t.name, '_name');
        text(
          " occupying an abandoned shop in the south west, where he's made himself a temporary home on the second floor.",
        );
      } else {
        text('You find ');
        show(t.name, '_name');
        text(
          "'s camp in a grove of haaltrees which almost conceals an old concrete ruin. Here, on the second floor, he's made himself a temporary home – lit by primitive candles and with burlap cloth hanging in the windows. ",
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          "On the first floor, a shackled girl in her teens lies on a dirty blanket. She's thin and pale, obviously meant either for ",
        );
        show(t.name, '_name');
        text("'s own amusement, or to be sold at a nearby slave market.");
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "Two shackled girls, not older than 13, lie sobbing in a mess of old carpets and pillows, as a sick centerpiece of your bounty's depraved life-style. ",
        );
        s.saved = 11;
      }
      text(' ');
      if (t.occ === 3) {
        text(
          "You also spot an adolescent girl on the first floor, who's preparing food for her Master upstairs. Her thin body and pale skin tell you that she's not a prized daughter or a valuable asset. The things he's done to her can almost be seen in her tired, reddish eyes, and in the girl's machine-like movements as she heads up the crumbling stairs to serve her defiler.",
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "While your target is a well-known merchant, his other tastes are also perfectly clear – two adolescent girls are the servants of his camp. They're obviously here by their own free will, but with little choice other than to serve their Master, as the alternative of being alone in this horrible world would be far, far worse. ",
        );
        s.saved = 11;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.back === 12) {
      text(' ');
      if (s.wopos <= 99) {
        text("It's hard to tell the difference between ");
        show(t.name, '_name');
        text(
          "'s camp and a heap of trash. Nonetheless, you find him sitting in the middle of what looks like a dump-site behind an old, abandoned inn.",
        );
      } else {
        show(t.name, '_name');
        text(
          ", being a notorious scrapper, has naturally ended up in an old junkyard outside the city. Here, sitting in a young forest covered with scrap and other useless materials, he's made a temporary camp, desperately trying to avoid justice. ",
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          "He's tried to build a line of defenses using old automobile parts. The haphazardly raised wall of thin plates is far from complete, however, and only makes it easier for his enemies to sneak up on him.",
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "You were too late to stop him from abusing his latest victim, however. A young woman in her early 20s lies completely naked and curled up in a fetal position not far from her abuser's fireplace. ",
        );
        s.saved = 2;
        text(' ');
      }
      text(' ');
      if (t.occ === 3) {
        text("Right now, he's sitting next to his fireplace, sharpening an impressive combat dagger.");
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "Two mules, packed with scrap and other useless stuff, stand idle in a clearing not far from his camp. It's obvious that this man is a scrapper by heart, trying desperately to make a living on collecting parts that not even scavengers touch. ",
        );
      }
      text(' ');
    }
    text('   ');
    if (t.back === 13) {
      text(' ');
      if (s.wopos <= 99) {
        text(
          "Your bounty's over-use of incense is what gives him away. Next to an old building in the scantier parts of this district, you find ",
        );
        show(t.name, '_name');
        text(" next to a makeshift altar, which he's using to worship over a dozen different gods.");
      } else {
        text(
          'The strong smell of incense gave him away 200 yards before you even reached his camp, which is a trek back to India during the classic era – wall-hangings flapping in the wind, religious decorations and an altar with idols representing over half a dozen gods.',
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          'Whilst not engaged with his religious duties, he occupies himself with chopping firewood and tending to the smaller details of keeping a long-term camp.',
        );
      }
      text(' ');
      if (t.occ === 2) {
        text('Not so godly is the young woman lying in a heap of old cloth in the opposite end of ');
        show(t.name, '_name');
        text(
          "'s camp. She's currently sleeping but shows all the signs of being a fuck-toy – bruised wrists, reddish lips and a thin body covered with whiteish dots of manly fluids. ",
        );
        s.saved = 2;
        text(' ');
      }
      text(' ');
      if (t.occ === 3) {
        text("He's currently performing a kata in the middle of his temporary home, next to a roaring fireplace. ");
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "He's currently sitting down next to a burning fireplace, counting coins from an old purse. You can almost see the merchant spirit in him as he easily flips the dollars with a speed that takes years of accounting to reach.",
        );
      }
      text(' ');
    }
    text('   ');
    if (t.back === 14) {
      text(' ');
      if (s.wopos <= 99) {
        text('You spot ');
        show(t.name, '_name');
        text(
          " during one of his religious ceremonies – which are numerous if you're a devout Moon worshipper. His camp, riddled with debris and religious insignias, lies in a derelict house on a street that few normal people traverse.",
        );
      } else {
        text("You're able to hear ");
        show(t.name, '_name');
        text(
          "'s chanting through the thick woods, where he's set up a camp far off the beaten track, in a grove of old haaltrees. You catch him right when he's about to start the Sky Song – the main part of the Moon ceremony.",
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          "He looks up at you with a glimmer of hate – partly because you've found him, and partly because you're disturbing him during this sacred moment.",
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "There's something disturbing about his altar, however.  His dual-sphere idol is surrounded by a collection of string bikinis and other female paraphernalia. You suspect they might've been taken from his victims – as trophies to remind him of his \"holy\" mission to inseminate Ikaanos' population – whether they like it or not.",
        );
      }
      text(' ');
      if (t.occ === 3) {
        text(
          "Lying next to his altar is a well-oiled firearm. It's obvious that this guy's not only spent his years worshipping the Moons – he's also an experienced fighter.",
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "A myriad of gadgets and religious artifacts riddle his altar. It's obvious that your bounty has a history of acquiring and collecting stuff.",
        );
      }
      text(' ');
    }
    text('     ');
    if (t.back === 15) {
      text(' ');
      if (s.wopos <= 99) {
        text('You spot ');
        show(t.name, '_name');
        text(
          " walking around his temporary camp dressed in a cape, looking like a ghoul that's just risen from the dead.",
        );
      } else {
        text('With his ceremonial cape hanging nearby, you spot ');
        show(t.name, '_name');
        text(' in a makeshift camp inside a grove of old oak trees.');
      }
      html(
        " There's no doubt that this guy belongs to one of the many religious groups dwelling in the outskirts of Ikaanos. <br>" +
          '<br>',
      );
      if (t.occ === 1) {
        text(
          "Two shackled boys in their late teens are carrying firewood. Their emaciated bodies tell you that they're either slaves or low-life servants that'll not fight to defend their Master.",
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "Lying on a carpet in the middle of your bounty's temporary abode is a young girl with reddish eyes and a pale body. It's obvious that she's some form of \"religious\" prop in whatever sick act ",
        );
        show(t.name, '_name');
        text("'s doing. ");
        s.saved = 1;
        text(' ');
      }
      text(' ');
      if (t.occ === 3) {
        text('You see a well-oiled firearm strapped to ');
        show(t.name, '_name');
        text(
          "'s back. It's obvious that he belongs to the fighting sect in whatever cult he's got himself involved in.",
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "Your bounty must've been one of the higher-ranked members, as he's surrounded by valuable goods and other paraphernalia that look to be of better quality than what one usually finds at the market.",
        );
      }
      text(' ');
    }
    text('   ');
    if (t.back === 16) {
      text(' ');
      if (s.wopos <= 99) {
        text('You spot ');
        show(t.name, '_name');
        text(' inside the ruins of an old building that burned to the ground long ago.');
      } else {
        text('You spot ');
        show(t.name, '_name');
        text(
          ' in a small, makeshift camp next to a fallen haaltree. A fireplace casts its lights over the small clearing, illuminating the great trunk which also acts as primitive wind protection.',
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          " There's obviously something wrong with him – he's making a hissing sound, and spots that shift between purple and white cover his skin. It looks like your bounty has been dead for at least a week.",
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "There's something seriously wrong with your bounty, however. Bluish dots cover his skin, and most of his lips have been torn off his skull.",
        );
      }
      text(' ');
      if (t.occ === 3) {
        text(
          'You gasp from shock when your bounty turns toward you. His skin shifts between white and a sick purple color, and most of his lips are missing. This person is no longer human!',
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "You gasp as your squatting bounty turns toward you. He doesn’t look human. There's no hair left on his body and his skin seems almost completely dried – partly hanging loose from his skull. What on Raana is this?",
        );
      }
      text('   ');
      s.prowlerbh = true;
      text(' ');
      t.crew = 0;
      text(' ');
      s.bh1[2] = 0;
      text(' ');
    }
    text('   ');
    if (t.back === 17) {
      text(' ');
      if (s.wopos <= 99) {
        text('The smell of burning denaar resin is strong around ');
        show(t.name, '_name');
        text(
          '\'s camp, as you spot him going in and out of a "D-Rush". He currently resides in an old abandoned cellar at his safehouse, where he\'s able to hide out and indulge himself in "other worlds" – up until now.',
        );
      } else {
        text('You spot ');
        show(t.name, '_name');
        text(
          " in his makeshift camp underneath a birch tree not far from the road. He's currently preparing his denaar pipe, sitting casually beside a roaring fire.",
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          'There are countless items strewn around him, half-finished projects, broken kitchen wares and other useless stuff.',
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          'You spot at least half a dozen panties hanging from his belt – probably taken as trophies from his female victims. ',
        );
      }
      text(' ');
      if (t.occ === 3) {
        text(
          'Despite his apparent difficulty to remain in reality, a well-oiled firearm lies next to him – reminding you of his warrior past.',
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "While his addiction has made him impoverished and brought his business to bankruptcy, there are at least a few valuable items lying around that still speak of your bounty's past as a successful merchant. ",
        );
      }
      text(' ');
    }
    text('   ');
    if (t.back === 18) {
      text(' ');
      if (s.wopos <= 99) {
        text('You catch ');
        show(t.name, '_name');
        text(
          " in an abandoned shed that's been his home for at least several weeks, judging from the smell of feces and urine. ",
        );
      } else {
        text("You're observing ");
        show(t.name, '_name');
        text(
          "'s makeshift home – in a clearing inside a thicket of elm trees. There are countless items strewn across the ground, recently dug holes everywhere and a thick smell of feces and urine.",
        );
      }
      t.rane = random(1, 8);
      html(
        "<br><br> You can hear your bounty rambling to himself. He's obviously not far from losing it. <br>" + '<br>',
      );
      el('strong', {}, () => {
        show(t.name, '_name');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.rane === 1) {
          text(
            "Stop buzzing! You're a buzzard. No, that's too big. You're not a buzzard. Why is it called buzzard? My mind is fucking exploding here!",
          );
        }
        text(' ');
        if (t.rane === 2) {
          text(
            'Why did you do this to me, dad? I wanted that piece. What the hell did you do? Stop asking mommy. Stop asking my brother. Fuck you. Give me that bottle. I said, give me that bottle, Dobbs. You asshole. ',
          );
        }
        text(' ');
        if (t.rane === 3) {
          text(' ');
          if (t.occ === 2) {
            text(
              "You said you were 15. You said you were 15! Damn fathers. Damn fathers… I don’t like you. You little bitch. I'm gonna go for your pussy next time. Oh, yes, that I'll do. Really hard.",
            );
          } else {
            text("Whitewater, Whitewater. Yes, I'm gonna drink some whitewater! Mmh… Petroleum. Smells so good…");
          }
          text(' ');
        }
        text(' ');
        if (t.rane === 4) {
          text(
            "I saw it! I saw gold. Why won't you listen, daddy? I'm gonna be fucking rich! Yes! And then I'll buy you a cake. A big, fat cake with chocolate and cream. All whipped and ready.",
          );
        }
        text(' ');
        if (t.rane === 5) {
          if (t.occ === 2) {
            text(
              'Fucking bitch! Why did you bite me? I had to do what I did. Yes, I had to! Why not just play along, cunt? Yes! Play along! Is that so hard?',
            );
          } else {
            text(
              "Just play along, please. I won't hurt you. Not at all. Look me in the eyes. I said, look me in the eyes, boy!",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.rane === 6) {
          text('Stop touching me! Leave me the fuck alone. I don’t want you here, okay?');
        }
        text(' ');
        if (t.rane === 7) {
          text(
            "What's your story, asshole? Why won't you leave me the fuck alone? I didn’t ask for you here, okay? Fucker. I didn’t mean to. You were just in the way!",
          );
        }
        text(' ');
        if (t.rane === 8) {
          text(
            "Hey, don’t blame me! It's business. Business. Yes. That's the way we do it here, okay? What? I'm not gonna do that. You go to her and ask… Got it?!",
          );
        }
        text(' ');
      });
      text('   ');
    }
    text('     ');
    if (t.back === 19) {
      text(' ');
      if (s.wopos <= 99) {
        text('You spot ');
        show(t.name, '_name');
        text(
          " inside an abandoned store, where he's made a temporary home for himself whilst escaping justice. He's currently reading a book while drying his wet feet beside a warm fire he's got going in the house's old stove.",
        );
      } else {
        text('You spot ');
        show(t.name, '_name');
        text(
          " in a surprisingly cozy camp sandwiched between two huge haaltree logs covered in moss. Those trees must've fallen during a storm decades ago, now almost completely devoured by nature.",
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          'Your bounty is currently smoking a nicely decorated pipe whilst reading an old book about governing techniques.',
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "The man is currently reading a book with graphic content – you're able to spot large drawings of naked, female bodies even from a distance of ten yards.",
        );
      }
      text(' ');
      if (t.occ === 3) {
        text(
          'The man is currently reading a novel and smoking a pipe, casually humming to himself. He still seems to be enjoying life, despite his destitute situation and the fact that bounty hunters are out looking for him.',
        );
      }
      text(' ');
      if (t.occ === 4) {
        text('The man is just about to light his pipe and open one of his many books when you enter the scene.');
      }
      text(' ');
    }
    text('   ');
    if (t.back === 20) {
      text(' ');
      if (s.wopos <= 99) {
        text('You spot ');
        show(t.name, '_name');
        text(
          " in a large camp inside an abandoned factory building that'll probably collapse within the next couple of years.",
        );
      } else {
        text("You're able to spot ");
        show(t.name, '_name');
        text(
          " in a large camp not far away from the main road. It's built around five large oak trees, with a partially finished lookout that's thankfully unmanned at the moment.",
        );
      }
      html('<br><br>');
      s.saved = 6;
      if (t.occ === 1) {
        text(
          "There's at least five kids hanging around here as well, urchins from the look of it. Some are working with firewood, while others are lifting some large boulders to further strengthen their camp.",
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "Your bounty is currently sitting next to a large fireplace, telling stories to a bunch of urchin kids. While the scene might look like it belongs in a family adventure movie, there's something really disturbing about it. He's holding a girl in his arms, with his hands placed on parts of her body that's far from \"family-friendly\". The other kids are too young to take notice of it, instead seemingly spellbound by his story. ",
        );
        s.saved = 7;
        text(' ');
      }
      text(' ');
      if (t.occ === 3) {
        text(
          "At least half a dozen young urchins dwell together with your bounty, who's currently instructing them in the art of fighting. It looks like he's the Master of a dojo, with all the kids lined up, ready to whip out with their sticks at his command. They'd probably flee if you decided to attack, however, as none of them seem to be above the age of 12.",
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "He's currently instructing a bunch of kids, ranging in age from 8 to 12, next to a large bag of goods. One child holding a brass candlestick drops the thing into the bag before ",
        );
        show(s.bh1[0], '$bh1[0]');
        text(' closes it and pats him on the head.');
      }
      text(' ');
    }
    text('   ');
    if (t.back === 21) {
      text(' ');
      if (s.wopos <= 99) {
        text('You find ');
        show(t.name, '_name');
        text(
          " inside an old building in the most derelict part of this district. He's set up a makeshift home on the bottom floor, where a small fire is burning in an old stove.",
        );
      } else {
        text('You find ');
        show(t.name, '_name');
        text(
          " in a well-hidden clearing far away from the main road that goes through this area. Here, he's made a small camp, dominated by a large pot with a simmering stew.",
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          "It's clear that he's a follower of The Elder – a nearby altar with burning incense, a \"Seeker's Path\" carpet and the typical amulets that a hard-core devotee uses indicate that he also takes it very seriously. ",
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          'While your bounty is an unsanctioned rapist in Ikaanos, that\'s relatively well-known, he also takes his religious beliefs very seriously. The camp is riddled with "The Elder" paraphernalia; amulets, trinkets and a small, improvised altar. ',
        );
      }
      text(' ');
      if (t.occ === 3) {
        text("Your bounty is clearly an Elder devotee, walking the warrior's path. Red amulets are hanging ");
        if (s.wopos >= 100) {
          text('in nearby trees');
        } else {
          text('from walls and old furniture');
        }
        text(
          ' - in great numbers, while a "Seeker\'s path" carpet covers a designated prayer spot next to a small altar. ',
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          'While your target is known for selling cultist paraphernalia, he seems to take his beliefs very seriously. There\'s a "Seeker\'s path" carpet lying next to an altar and at least a dozen Elder amulets are hanging ',
        );
        if (s.wopos >= 100) {
          text('from nearby trees');
        } else {
          text('from the ceiling and mantlepiece');
        }
        text('.');
      }
      text(' ');
    }
    text('   ');
    if (t.back === 22) {
      text(' ');
      if (s.wopos <= 99) {
        text(
          'You spot your overly-handsome bounty in a small wooded area that has spread over to a complex of abandoned buildings.',
        );
      } else {
        text('You spot your handsome target in a dense thicket of trees next to a pile of rocks.');
      }
      text(' While you approach his camp, set on finally bagging the old bastard, ');
      show(t.name, '_name');
      html(' immediately yells out: <br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.occ === 1) {
          text(
            "Hey! Maybe there's a way we can solve this! Don’t you agree a gruesome fight here would give us both nothing but trouble? I'm willing to offer you $600 if you let me go. How does that sound?",
          );
        }
        text(' ');
        if (t.occ === 2) {
          html(
            "Hey, hey, hey! There's a misunderstanding here, okay? Listen. She was in on it! I don’t know what happened. It was a mistake! I cannot pay for that with my life! Seriously.<br>" +
              '<br>' +
              " Alright, here's an offer. I'll give you $600. That's all I have. And you'll let me go, okay? Then we don’t have to fight – losing limbs, getting permanently injured. Or even killed. What do you say?",
          );
        }
        text(' ');
        if (t.occ === 3) {
          text(
            "Hey man! It's all a big, fat misunderstanding, okay? Listen. I'll make you a deal. $600, and you'll let me go. Easy money! Don’t need to fight this out. What do you say?",
          );
        }
        text(' ');
        if (t.occ === 4) {
          text(
            "Hey, hey stop! Okay. I'm a man of business, and I recognize a fellow entrepreneur. Let's solve this in a civilized manner! I'll give you $600, there's no fight. We'll just walk away… What do you say? Done deal, right?",
          );
        }
        text(' ');
      });
      text('   ');
      s.boffer = 1;
      text(' ');
    }
    text('     ');
    if (t.back === 23) {
      text(' ');
      if (s.wopos <= 99) {
        text('You spot, and hear, ');
        show(t.name, '_name');
        text(
          "'s camp – which he's placed in an alleyway between two abandoned buildings in an offbeat part of this district.",
        );
      } else {
        text("You're able to hear ");
        show(t.name, '_name');
        text(
          "'s camp before you actually see it, haphazardly placed in a relatively hidden glade about 200 yards away from the nearest road.",
        );
      }
      html(
        " Travelling with him is a minstrel, who's also guilty of producing the melody that has now led you to his Master's capture. <br>" +
          '<br>',
      );
      if (t.occ === 1) {
        text(
          "There's a mule close by – packed and ready to go. By the looks of it, these guys are planning on heading far away from Ikaanos.",
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          'The soothing song feels somewhat misplaced when your eyes land on a young woman lying naked in the middle of the camp. A collar around her neck and red stripes over her buttocks tell that this is a captured pleasure slave – not a valued crewmember like the troubadour playing a couple of yards away. ',
        );
        s.saved = 2;
        text(' ');
      }
      text(' ');
      if (t.occ === 3) {
        text("The troubadour's song is a self-composed piece, glorifying ");
        show(t.name, '_name');
        text("'s heroic deeds and many won battles.");
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "You spot two mules standing idly in the outskirts of the camp – packed with whatever remains of your bounty's lost business ventures.",
        );
      }
      text(' ');
    }
    text('     ');
    if (t.back === 24) {
      text(' ');
      t.rans = random(5, 13);
      text(' ');
      t.rans2 = random(7, 13);
      text('   ');
      if (s.wopos <= 99) {
        text("You're able to walk in on ");
        show(t.name, '_name');
        text("'s camp in an abandoned industrial building that probably dates from the pre-severance era.");
      } else {
        text("You're able to approach ");
        show(t.name, '_name');
        text("'s camp relatively undetected after moving through a dense thicket of trees.");
      }
      text(' He doesn’t travel alone, however. Playing in the middle of the camp is a girl, approximately ');
      show(t.rans2, '_rans2');
      text(" years old. There's also a boy here that looks about ");
      show(t.rans, '_rans');
      html(
        ", sitting together with what you suspect is his mother - and your bounty's wife. <br><br>" +
          ' Your entry cannot be concealed forever – as ',
      );
      show(t.name, '_name');
      html(' notices your presence; he steps out in front of his family and yells: <br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.occ === 1) {
          html(
            "Hey! Fuck! It's a bounty hunter. Come here, kids! Behind me. <br><br>" +
              " Please, Sir. My children are here! Easy. … I… I didn’t do it, okay? I beg you to show mercy on me. For my family's sake. I'll give you my most precious items if you let us go, okay? ",
          );
        }
        text(' ');
        if (t.occ === 2) {
          text(
            "Stop! You're lookin' for me? You got the smell of a bounty hunter. Okay, listen. That girl… It's history. Okay? My wife has forgiven me. Please, I beg you to have mercy. Just as she did. I'll give you my most precious item if you let us go, okay?",
          );
        }
        text(' ');
        if (t.occ === 3) {
          text(
            "Hey, easy! You're a manhunter? I reckon you are. You smell like one. Okay. We can solve this… You and I. For my family's sake. I… I'll give you my most valuable items if you let us go. We're heading up to Hamah Bay to start a new life there. You'll never see us again. I swear.",
          );
        }
        text(' ');
        if (t.occ === 4) {
          include('RanGirl');
          text('FUCK! Damn, ');
          show(t.name, '_name');
          text(
            ", I told you we couldn’t camp here! Okay. Sir? I guess you're lookin' for me? Here's what we'll do, okay. I'm a businessman. Everyone's a businessman. I'll give you my most valuable items if you let us go. Okay? Deal?",
          );
        }
        text(' ');
      });
      text(' ');
      s.bhvalue = 1;
      text('   ');
    }
    text('   ');
    if (t.back === 25) {
      text(' ');
      t.ran5 = random(1, 5);
      text(' ');
      if (s.wopos <= 99) {
        text('You come upon ');
        show(t.name, '_name');
        text(
          "'s camp by chance while walking past a large building that must've been abandoned during the dark ages. A sign on its outside tells you it's an old    ",
        );
        if (t.ran5 === 1) {
          text("children's toy store.");
        }
        text(' ');
        if (t.ran5 === 2) {
          text('temple dedicated to a long-forgotten religion.');
        }
        text(' ');
        if (t.ran5 === 3) {
          text('Michale Graves sanctuary.');
        }
        text(' ');
        if (t.ran5 === 4) {
          text('tobacco & incense store.');
        }
        text(' ');
        if (t.ran5 === 5) {
          text('Indian restaurant.');
        }
        text(" You can hear a voice coming from inside – it's your bounty, speaking ");
        if (t.crew >= 1) {
          text('to one of his crewmembers');
        } else {
          text('to himself');
        }
        text(': ');
      } else {
        text('You stumble upon ');
        show(t.name, '_name');
        text(
          "'s camp after passing through a large grove of pine trees. Here, next to a roaring fireplace, you spot your bounty talking to ",
        );
        if (t.crew >= 1) {
          text('another camp-dweller:');
        } else {
          text('himself:');
        }
        text(' ');
      }
      html('<br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.occ === 1) {
          text(' ');
          if (t.crew >= 1) {
            text("I feel we should bag a couple of boobas once we get this shit cleared out, right? I'm the ");
            show(t.name, '_name');
            text(" man. I'll solve this. I promise!");
          } else {
            text("You rule man! You got this. You're the ");
            show(t.name, '_name');
            text(" meister. Nothing's too hard for yours truly! Haha. And you're so moonfucking funny, dude.");
          }
          text(' ');
        }
        text(' ');
        if (t.occ === 2) {
          if (t.crew >= 1) {
            text('Hey, the ');
            show(t.name, '_name');
            text(
              " meister wants some pussy too. Is she still awake? I'll head over to the tent later once I've finished this boozie bottle here. ",
            );
            s.saved = 2;
            text(' ');
          } else {
            text(
              "Damn, man. Fuck. I really did score with that chick. You got this, meister. You rule! I rule! Haha! Yeah. You're the best.",
            );
          }
        }
        text(' ');
        if (t.occ === 3) {
          if (t.crew >= 1) {
            text('Hey, wanna grab me another boozie-woozie? I feel like getting soiled in mah brainz tonight. Haha. ');
          } else {
            text('Step 1, ');
            show(t.name, '_name');
            text(
              '. Get the hell outta here. Step 2, score some boobas, drink beer and party until you die of old age. You got this.',
            );
          }
        }
        text(' ');
        if (t.occ === 4) {
          if (t.crew >= 1) {
            text(
              "Hey, I can't pay you now, sorry. I only have my merch. My stuff. Okay? But I promise. Twenty pairs of virgin boobas once we get outta this mess. Lake City tomorrow, remember? New chapter.",
            );
          } else {
            text(
              "Hey Moons… Listen to me. I'm a cool, innocent dude. Why have you done this to poor little me? I just wanna suck teenage titties and drink beer all day. Is that a sin? Hoged-damn. Then I dun' wanna live anymore.",
            );
          }
        }
        text(' ');
      });
      text(' ');
    }
    text('   ');
    if (t.back === 26) {
      text(' ');
      if (s.wopos <= 99) {
        text('You stumble upon ');
        show(t.name, '_name');
        text(
          "'s camp inside an old backyard belonging to a house that looks like it's been abandoned for at least a century. Here, on a mattress of dungah moss, surrounded by thick ivy vines, he's preparing a meal over an open fire. ",
        );
      } else {
        text('You notice ');
        show(t.name, '_name');
        text(
          "'s extravagant camp next to a fallen tree trunk that he thought would act as good cover from bounty hunters and raiders. Unfortunately, the spicy food he's cooking over a smoldering fireplace acts like a beacon.",
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text("The fact that he's also extremely overweight makes him an easy target to spot. ");
      }
      text(' ');
      if (t.occ === 2) {
        text(
          'You feel sorry for all the victims this guy has molested – he must weight closer to 350 pounds, sporting a frame that even a Beryll monkey would think twice before attacking.',
        );
      }
      text(' ');
      if (t.occ === 3) {
        text(
          "While carrying a stomach that alone probably weighs more than a normal-sized woman, this guy's frame is very impressive and probably why he's chosen the warrior's path.",
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "While the man's best years as a merchant are definitely over, he still carries his years of overindulgence – sporting a frame that must weigh close to 300 pounds. ",
        );
      }
      text(' ');
    }
    text('     ');
    if (t.back === 27) {
      text(' ');
      if (s.wopos <= 99) {
        text(
          "There's not much of a camp or stronghold to talk about when you approach the guy you're looking for. You find ",
        );
        show(t.name, '_name');
        text(' inside an old building, with his gear scattered all over the floor.');
      } else {
        text('After passing a small brook, you stumble suddenly upon ');
        show(t.name, '_name');
        text(
          ", who's constructed a makeshift camp next to a big oak tree. It’s not much of a camp to talk about, however; there's nothing but a smoldering fire, various bits of gear thrown haphazardly all over the ground and dirty clothes hanging randomly from nearby branches. ",
        );
      }
      html('<br><br>');
      t.ran5 = random(1, 3);
      if (t.occ === 1) {
        text('You also understand why ');
        show(t.name, '_name');
        text(' is called "The Mad".   ');
        if (t.ran5 === 1) {
          text(
            "Because the rumors are obviously true. He's pulled out one tooth from every slave he's ever owned, collecting them in a sickening necklace he's currently wearing. ",
          );
        }
        text(' ');
        if (t.ran5 === 2) {
          text(
            'Hanging from a pink ribbon around his neck is the jaw of an underage person – rumored to be the first child he ever killed during his years as a freebooter.',
          );
        }
        text(' ');
        if (t.ran5 === 3) {
          text(
            'Placed on an improvised altar next to the fireplace is the dried head of a female with golden hair – rumored to be from a woman who turned him down when he was younger. Some people obviously never get over their first love.',
          );
        }
        text('   ');
      }
      text(' ');
      if (t.occ === 2) {
        text('There\'s also no doubt over why your bounty is called "The Mad".     ');
        if (t.ran5 === 1) {
          text(
            "Hanging from the man's clothes are countless artifacts taken from his victims – panties, pieces of hair, nails and even small decanters with blood and other body fluids.",
          );
        }
        text(' ');
        if (t.ran5 === 2) {
          text(
            "Obviously, all the rumors about him are true, even the most sickening parts of them. The guy's carrying a crown of cloth around his head, made out of panties taken from all the women and children he's molested during his years as an unsanctioned rapist. ",
          );
        }
        text(' ');
        if (t.ran5 === 3) {
          t.ran6 = random(2, 6);
          text(
            'Around his neck hangs the panties of the first family he molested several years ago; a poor mother and her ',
          );
          show(t.ran6, '_ran6');
          text(
            " daughters – all subjugated to a grueling night of hardcore sex that started your bounty's unholy career as a rapist. ",
          );
        }
        text('   ');
      }
      text(' ');
      if (t.occ === 3) {
        text(
          'There are also several disturbing sights around here that help you understand why he\'s titled "The Mad".   ',
        );
        if (t.ran5 === 1) {
          text(
            "For instance, the man's armor is partially made out of teeth taken from his many victims and beaten enemies. He has also clad his backpack and boots with body-parts taken from people he's slain over the years.",
          );
        }
        text(' ');
        if (t.ran5 === 2) {
          text(
            'The man\'s weapon, for instance, has been decorated with teeth and other body parts taken from his slain enemies. There\'s also a disturbing collection of decanters and jars standing on an improvised altar a couple of yards away from the fireplace. You suspect he follows the "heart-eater path", popular among several prohibited cults in Ikaanos. ',
          );
        }
        text(' ');
        if (t.ran5 === 3) {
          text(
            'Whilst you suspect his necklace is made out of teeth and that pieces of skin decorate his armor, the most sickening item surrounding him must be the shrunken head of an infant or a child, hanging from his backpack. Is it perhaps a lost family member? Or a precious victim?',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.occ === 4) {
        html('You also spot something disturbing that makes it clear as to why he\'s called "The Mad". <br><br>');
        if (t.ran5 === 1) {
          text('During his adventurous years as a merchant and money-lender, ');
          show(t.name, '_name');
          text(
            ' struck deals with destitute people who had to give away one of their eyes if they couldn\'t pay their debts on time. A jar, at first glance looking like it contains innocent pickled eggs, actually holds the "interest" of at least 20 unfortunate victims. You don’t know what\'s more sick – that he carries that thing around with him, or that he likes to collect eyes.',
          );
        }
        text(' ');
        if (t.ran5 === 2) {
          t.ran6 = random(1, 4);
          text('Your bounty was obviously a collector of unique arts, ');
          if (t.ran6 === 1) {
            text(
              'mostly depicting people getting killed in various ingenious ways – shredded by lizards, eaten alive, during freak accidents or by getting their brains blown out.',
            );
          }
          text(' ');
          if (t.ran6 === 2) {
            text(
              "depicting rape scenes, bondage sessions and men capturing fleeing females – in angles and situations that'll turn the stomach of even the hardiest slave trainer.",
            );
          }
          text(' ');
          if (t.ran6 === 3) {
            text(
              'depicting unknown worlds of strange geometric designs – buildings that seem to be made out of an impossible four dimensions, painted in colors that are hard to define.',
            );
          }
          text(' ');
          if (t.ran6 === 4) {
            text(
              'mostly depicting unknown dreamlands with buildings, skies and animals that are so intensely alien that it makes you dizzy just looking at them.',
            );
          }
          html(
            '<br><br>' +
              "He's still proudly carrying what remains of his stash on a famished mule standing a couple of yards away from the fireplace.  ",
          );
        }
        text(' ');
        if (t.ran5 === 3) {
          html(
            'Or, if not, the thing you see is what actually <em>made</em>' +
              " him mad in the first place. On an improvised altar stands an idol made out of some strange metal alloy, roughly two feet tall, its design frighteningly realistic, almost as if it's alive. The thing looks like ",
          );
          t.ran6 = random(1, 4);
          text('   ');
          if (t.ran6 === 1) {
            text('a crossbreed between a lizard and a fly, with hundreds of eyes.');
          }
          text(' ');
          if (t.ran6 === 2) {
            text('an old man with a bald head, mounted on a hideous lizard creature.');
          }
          text(' ');
          if (t.ran6 === 3) {
            text('a large mass of darkness with thousands of small eyes.');
          }
          text(' ');
          if (t.ran6 === 4) {
            text(
              "a bearded man; part warrior, part sage, with eyes that observe you, as if that impossibly organic statue already knows that you're about to attack his owner.",
            );
          }
          text(
            " He's carrying this heavy piece of ungodliness with him, as if it's the most precious item he's ever owned during his years as a merchant. ",
          );
          s.bhidol = 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text('     ');
    if (t.back === 28) {
      text(' ');
      if (s.wopos <= 99) {
        text('You spot ');
        show(t.name, '_name');
        text(
          ' inside an old pre-severance garage which still holds wreckages of old automobiles yet to be scavenged. His "camp" is well-hidden; there\'s no open fire, and you spot several guard posts and at least two easy exits if he needs to make a run for it.',
        );
      } else {
        text('You find ');
        show(t.name, '_name');
        text(
          ' in a large clearing, cleverly hidden by a patched network of twigs and smaller trees that have been recently cut down.',
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          "Your bounty's obvious tribalistic nature can also be seen in the way he positions himself – always with his back against a wall or area he knows to be safe and never loitering for too long in the same spot.",
        );
      }
      text(' ');
      if (t.occ === 2) {
        text(
          "While this tribalist has enjoyed raping the women and children of Ikaanos for many months, he's currently occupied with the thought of either escaping or fortifying his base. Right now, he's doing the latter.",
        );
      }
      text(' ');
      if (t.occ === 3) {
        text(
          "Your bounty looks really dangerous, standing fully tattooed and has a firearm within arm's reach. This guy's been walking the warrior's path since the day he was born.",
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "Even if his occupation is mainly as a peddler, your bounty's muscular, tattooed body looks like he could put up a decent fight. This is not a guy you want to mess with at your local bar.",
        );
      }
      text(' ');
    }
    text('     ');
    if (t.back === 29) {
      text(' ');
      if (s.wopos <= 99) {
        text('You catch ');
        show(t.name, '_name');
        text(
          " when he's just about to look over his wares, strapped to a mule that stands on the other side of a large camp. He's currently holding out ",
        );
        t.ran6 = random(1, 4);
        text(' ');
        if (t.ran6 === 1) {
          text('inside an old garage that still houses wreckages of old automobiles.');
        }
        text(' ');
        if (t.ran6 === 2) {
          text('inside an old bookstore that got burned down at least 50 years ago.');
        }
        text(' ');
        if (t.ran6 === 3) {
          text(
            "in an overgrown backyard belonging to an abandoned worker's house in the offbeat parts of this district.",
          );
        }
        text(' ');
        if (t.ran6 === 4) {
          text('inside an old factory building that shut down production over a century ago.');
        }
        text('   ');
      } else {
        text('You catch ');
        show(t.name, '_name');
        text(
          " when he's about to go through all his goods, strapped to a pair of mules that move restlessly around the clearing where he's made his temporary camp.",
        );
      }
      html('<br><br>');
      t.ran2 = random(1, 3);
      if (t.occ === 1) {
        text("This guy's obviously a collector – his packs are full ");
        if (t.ran2 === 1) {
          text('of hundreds of items of dirty clothes.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text("of strange wooden carvings that he's probably made himself.");
        }
        text(' ');
        if (t.ran2 === 3) {
          text('with thousands of useless trinkets and matchboxes.');
        }
        text(' ');
      }
      text(' ');
      if (t.occ === 2) {
        text(
          ' This unsanctioned rapist is obviously a collector of items that pique his interest – inside his packs are ',
        );
        if (t.ran2 === 1) {
          text('hundreds of panties in various sizes, either bought or belonging to his many victims.');
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'a large number of homemade dildos that he probably used on his many victims. Some are made from wood, others from molten wax.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'an unhealthy number of bondage devices – gags, dildos, plugs and whips; all in a frighteningly used condition that makes you feel sorry for all his many victims.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.occ === 3) {
        text(
          " Instead of giving his camp some much-needed attention, he seems to be overly-occupied with all his gadgets that're almost falling out from two full mule packs. You spot ",
        );
        if (t.ran2 === 1) {
          text(
            'an unhealthy amount of knick-knacks of the type you find at Redhaven Market; things that only poor children would buy for a jot or two. ',
          );
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            "hundreds of strange items that you'd categorize as complete trash – stuff that even desperate scavengers leave behind.",
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'a good number of useless weapon parts – cylinders, broken butts, pouches with used ammo and other things that even a scrapper would frown upon.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.occ === 4) {
        text(
          " You understand why this merchant has failed so miserably at his chosen profession. The inside of his packs reveal the man's sick hoarder mind, completely focused on collecting ",
        );
        if (t.ran2 === 1) {
          text('useless trinkets like empty matchboxes, pens and used caps from beer bottles. ');
        }
        text(' ');
        if (t.ran2 === 2) {
          text(
            'useless biological items such as hair, nails, fur and other stuff coming from both humans and animals.',
          );
        }
        text(' ');
        if (t.ran2 === 3) {
          text(
            'paper scraps, kindling and other useless items that can be used as fuel for fires. "Paper scrappers" is a demeaning word for very poor scavengers. You never thought you\'d see one for real.',
          );
        }
        text(' ');
      }
      text(' ');
    }
    text('     ');
    if (t.back === 30) {
      text(' ');
      s.saved = 8;
      text(' ');
      t.ran2 = random(1, 5);
      text(' ');
      t.ran3 = random(1, 3);
      text('   ');
      if (s.wopos <= 99) {
        text('You spot ');
        show(t.name, '_name');
        text(
          " after snooping around an old industrial complex in the western parts of this district. Here, inside an old barracks, he's made himself a camp by a rectangle of bunk beds that act as protection.",
        );
      } else {
        text('You spot ');
        show(t.name, '_name');
        text(
          "'s camp next to a babbling brook deep inside the forest, almost half a mile from the nearest road. Here, he's made himself a rather cozy home, with a small tent and several blankets laid out around a fireplace. ",
        );
      }
      html("<br><br>   Travelling with him is an old man, who's sitting by the fire with a walking cane and   ");
      if (t.ran2 === 1) {
        text('a cup of steaming coffee.');
      }
      text(' ');
      if (t.ran2 === 2) {
        text('a cup of strawberry tea.');
      }
      text(' ');
      if (t.ran2 === 3) {
        text('an old notebook.');
      }
      text(' ');
      if (t.ran2 === 4) {
        text('two big D20 dice that he moves around like meditation balls inside his hand.');
      }
      text(' ');
      if (t.ran2 === 5) {
        text('a wooden idol of a strange creature.');
      }
      html(' The old man suddenly speaks out: <br><br>');
      el('em', {}, () => {
        text(' ');
        if (t.occ === 1) {
          text('   ');
          if (t.ran3 === 1) {
            text("A slave's not worth it, ");
            show(t.name, '_name');
            text('. Trust me. I speak from my own experience.');
          }
          text(' ');
          if (t.ran3 === 2) {
            text(
              "And that's the story of my life. What's the anecdote? What's the lesson? Well, lick as much pussy as you possibly can, before it's too late.",
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            text(
              "Well, how does that sound? New Tokyo first, then up to Lember's village before the monsoon. We'll make it in time. Even with this old geezer taggin' along.",
            );
          }
          text('   ');
        }
        text(' ');
        if (t.occ === 2) {
          text('   ');
          if (t.ran3 === 1) {
            text(
              "So, was she worth it? Alright, I get it. A good sweet, young pussy. That's priceless. But you can't sacrifice your life like this! Not for pussy. Pussy's cheap. Idiot.",
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            text("I wish I'd had a taste of that young thing too. Damn. I'm getting old. Too slow. Haha!");
          }
          text(' ');
          if (t.ran3 === 3) {
            text("Pussy comes, pussy goes. One day, you'll find someone who'll love you. I promise, son.");
          }
          text('   ');
        }
        text(' ');
        if (t.occ === 3) {
          text('   ');
          if (t.ran3 === 1) {
            text(
              "I heard there's trouble along the New Tokyo border. Gangs of raiding cultists. Tokyo Police are probably lookin' for able-bodied men. We should head up there. Tomorrow already!",
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            text(
              "I'm telling ya. Prospecting these parts is a waste of time. We… I mean you could use those fighter skills you got and head up north. Away from the Skyguard. Start a new life.",
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            text(
              "Here boy. I've oiled your rifle. Take better care of it now, okay? I might not be around to oil it next time. Haha.",
            );
          }
          text(' ');
        }
        text('   ');
        if (t.occ === 4) {
          text('   ');
          if (t.ran3 === 1) {
            text(
              "You're a lousy merchant, you know that, right? Scrappin' all your business like this. Damn, boy … Well, good thing we're heading up toward New Eden tomorrow. Two weeks through the jungles, then our new life begins.",
            );
          }
          text(' ');
          if (t.ran3 === 2) {
            text(
              "Haha! You won't make a penny with that attitude. Haha. Callin' yourself an honest peddler. The only honest thing about you is that you can't stay away from pussy. Well, tomorrow we’re startin' our new life. New Eden is a promised land fo' people like us. ",
            );
          }
          text(' ');
          if (t.ran3 === 3) {
            text(
              "Yeah, we'll restart the old business once we get there. I taught you everything there is to know and now we'll just do the same again. I got a good five more years in me. You'll be up and running long before that, son.",
            );
          }
          text('    ');
        }
        text(' ');
      });
      text(' ');
      s.oldman = 1;
      text(' ');
    }
    text('     ');
    if (t.back === 31) {
      text(' ');
      if (s.wopos <= 99) {
        text("You're able to spot ");
        show(s.bh1[0], '$bh1[0]');
        text(
          "'s camp inside an abandoned house that looks remarkably clean – almost as if your bounty has been busy cleaning it all up.",
        );
      } else {
        text('You spot ');
        show(s.bh1[0], '$bh1[0]');
        text(
          ' in a clearing that looks oddly well-organized. He, or someone, has placed stones at the outer edges – making it almost look like a pagan stone circle. The undergrowth has been removed and there are neatly arranged garbage pits a couple of yards away.',
        );
      }
      html('<br><br>');
      if (t.occ === 1) {
        text(
          "He's currently busy studying equipment and materials that he’s pulled out of an old backpack. It almost looks like he's meditating while arranging the stuff on a blanket placed on the ground.",
        );
      }
      text(' ');
      if (t.occ === 2) {
        html(
          "He's currently busy patting and cleaning a naked, young woman who lies on the ground, bound by her feet and arms. Her reddish eyes and bruised body tell that she's most likely your bounty's latest victim. <br>" +
            '<br>',
        );
        t.ran6 = random(1, 6);
        s.saved = 2;
        el('strong', {}, () => {
          show(s.bh1[0], '$bh1[0]');
          text(':');
        });
        el('em', {}, () => {
          text(' ');
          if (t.ran6 === 1) {
            text('There we go, doll. Good as new.');
          }
          text(' ');
          if (t.ran6 === 2) {
            text("Mmh… I'm gonna have to clean you behind the legs. Spread them good for me now, okay?");
          }
          text(' ');
          if (t.ran6 === 3) {
            text(
              "There we go. Now it's just your butthole we need to clean. I might use it tonight. Can't have anything in there that'll disturb me.",
            );
          }
          text(' ');
          if (t.ran6 === 4) {
            text("Mmmh… You smell like a flower bed. I'm so fortunate having you here.");
          }
          text(' ');
          if (t.ran6 === 5) {
            text("That wasn’t so hard, was it? Now we've cleaned away all the filth. You're as good as new.");
          }
          text(' ');
          if (t.ran6 === 6) {
            text("Oh, my sweet doll. Now let's get you dressed. Blue panties? Red panties? Hmm… Tough choice.");
          }
          text(' ');
        });
        text(' ');
      }
      text(' ');
      if (t.occ === 3) {
        text(
          "He's currently busy cleaning some skins with an impressive knife. The neatness and thoroughness is extraordinary – you've never seen anyone prepare hides like this before.",
        );
      }
      text(' ');
      if (t.occ === 4) {
        text(
          "He's currently busy taking inventory of what remains of his wares – this guy's obviously not left his old merchant profession behind, despite being wanted by the republic's judges.",
        );
      }
      text(' ');
    }
    text('             ');
    if (t.back === 9999) {
      text(' ');
      if (s.wopos <= 99) {
        text('XXX');
      } else {
        text('XXX.');
      }
      html('<br><br>');
      if (t.occ === 1) {
        text('Slave trainer + rest');
      }
      text(' ');
      if (t.occ === 2) {
        text('Rapist');
      }
      text(' ');
      if (t.occ === 3) {
        text('Huntsman/soldier/RAider');
      }
      text(' ');
      if (t.occ === 4) {
        text('Merchant');
      }
      text(' ');
    }
    html('<br><br>');
    if (t.crew === 0) {
      text(' He seems to be on his own – at least there are no additional crew members nearby. ');
      s.bhcrew = 0;
      text(' ');
    }
    text('   ');
    if (t.crew === 1) {
      text(' You spot at least one additional armed man who belongs to ');
      show(t.name, '_name');
      text("'s crew!   ");
      s.bhcrew = 1;
      text(' ');
    }
    text('   ');
    if (t.crew === 2) {
      text(' You spot at least two additional armed men that belong to ');
      show(t.name, '_name');
      text("'s crew!   ");
      s.bhcrew = 2;
      text(' ');
    }
    text('     ');
    if (s.oldman === 1) {
      text('The old man sitting by the fire is over 80 years old and doesn’t count as a member of ');
      show(t.name, '_name');
      text("'s war party. He'll try to escape the moment you launch an attack.");
      delete s.oldman;
    }
    text('    ');
  }
  text(' ');
  if (t.firstdesc === true) {
    text('   ');
    if (s.wopos === 3) {
      html(
        ' Redhaven, sandwiched between the slums of Westside and the Red River, is a strange blend of poverty and opportunity. The old Redhaven Market, famous for being built on the site of the Second Waver\'s first village, offers an abundance of options; an adventurer can sell stolen merchandise, hire a prostitute, purchase trinkets or gaze upon the sacred remnants of "the Irendor Shuttle," commemorating the first controlled landing on Raana over 300 years ago. <br>' +
          '<br>' +
          ' Red River is well-known for providing foodstuffs to both hungry family-providers and adventure-seekers. The river is rich with swarms of fauns, eels, and dragon fish that congregate in vast shoals around the estuary, providing the city with an inexhaustible supply of delectable seafood. Before venturing out onto the boardwalks, be sure to pick up a fishing rod at the market! <br>' +
          '<br>' +
          " Furry's Tavern has something for everyone — free beer, gambling, boisterous company and a warm body for the night. ",
      );
    }
    text('   ');
    if (s.wopos === 10) {
      html(
        ' Westside Heights – dubbed "The gate to the Wastelands", is in many ways just that; the last bastion of civilization before one enters the really dangerous parts of Ikaanos, where raiders and wild beasts roam freely. <br>' +
          '<br>' +
          " Many poor working-class families call Westside their home, living close to the huge Assembly plants where much of Ikaanos' wares are produced. Here, any person with at least one arm and two legs can find work to pay for their daily bread, unless they spend their hard-earned dollars in one of the many taverns located along Westside Avenue.   ",
      );
    }
    text('   ');
    if (s.wopos === 20) {
      text(
        ' You\'re at the very heart of Ikaanos, the "Downtown" of the city. With its towering buildings, sophisticated restaurants and the historic town hall, you feel the palpable drone of the bustling metropolis around you. But it all lies under the shadow of Crystal Hill, which mounts a rocky peninsula a few hundred yards to the east, forming bands of gleaming rooftops and ivory facades – a perpetual reminder to the residents of Hamilton Square that there’s an unapproachable authority overseeing them. ',
      );
    }
    text('   ');
    if (s.wopos === 25) {
      html(
        ' South Redhaven, also known as "First Bend", is one of Ikaanos\' earliest inhabited districts with a history that dates back almost 300 years.  <br>' +
          '<br>' +
          ' A visitor can marvel at the impressive townhouses of Main Street and follow it all the way down to Redhaven Town Hall - which The Historical Society has officially declared to be the oldest building in Ikaanos (of importance), erected in 2231.  <br>' +
          '<br>' +
          ' To the east, a semi-military port offers a scenic view of the mouth of Red River as it discharges into the Irendorian Bay. To the west, across the forested Lakka Maar hills, a daring adventurer can find an easy shortcut to "The Wastelands", where he\'ll be able to scavenge through the dangerous but bountiful Stokke Hills-Kasey\'s Park area. Come well-armed, however, as the Lakka Maar shortcut is notorious for holding vagrants and raiders ready to ambush and skin easy targets of their valued possessions.  ',
      );
    }
    text(' ');
    if (s.wopos === 29) {
      html(
        " The Ishir Valley is the southern tip of the great Marston Swamp wetland. It's a relatively peaceful area compared to the raider-infested wastelands closer to Marston Avenue, much thanks to frequent patrols by the Redhaven militia. <br>" +
          '<br>' +
          ' Ishir was never dried up by the Ikaanian Flood Project back in the early 2200s, much thanks to the presence of several interesting archeological sites. <br>' +
          "<br> This area is also home to some of Ikaanos City's oldest haal trees. <br>",
      );
    }
    text('   ');
    if (s.wopos === 30) {
      html(
        ' Whitehaven, with its towering Academy building, intellectual upper-class inhabitants and clean streets, stands as a proud reminder of the old Ikaanos, before The Severance plunged most of humanity into destitution. <br>' +
          '<br>' +
          " However, despite Westhaven's many sophisticated dinner parties and quaint boutiques, there are countless secrets hidden beneath the surface, concealed behind reinforced doors; guarded by occult societies that claim to have touched the horrible secrets of Raana. ",
      );
    }
    text('   ');
    if (s.wopos === 38) {
      text(
        " Raven Woods is one of Ikaanos' biggest city parks – locked between Crow's End and Whitehaven. It offers a relatively safe passageway for Academy students living in Crow's End, even if the overgrown area is ripe with terrifying rumors about disappearances and ",
      );
      if (s.oldone4 >= 20) {
        text('dark rituals');
      } else {
        text('other strange events');
      }
      html(
        '. <br><br>' +
          " In the middle of Raven Woods stands The Esterhazy Oak, planted by one of the fabled Mr. Esterhazy's granddaughters. Sentinel Hill, a large mound built by a first-waver cult, also offers a spectacular sight, especially for those who make the climb up to the old stone circle.  <br>" +
          '<br>' +
          ' To the south east, in the shadow of House Carozza\'s tall spire, lies "Students\' Cove" – a meadow littered with ancient stone slabs and tables. This is a popular hangout place for Academy pupils during long breaks or before exams. ',
      );
    }
    text(' ');
    if (s.wopos === 50) {
      html(
        ' The Docks is a rundown location of sun-bleached buildings, where drunken sailors wander the streets and struggling families scrape by on wages from the Cyker Holding Plant. <br>' +
          '<br>' +
          " Despite the widespread misery, this district is a crucial part of Ikaanos' economy with daily shipment of wares coming from Kingsport and the Prometheus kingdoms, keeping the city's trade alive and blooming. At the heart of The Docks stands the infamous Dockgrave Tavern, a pre-Severance inn that's served seamen, pirates and locals with stories and cheap ale since the dawn of time. Rumors also whisper of a hidden basement underneath the tavern, a place of unspeakable depravity, which occasionally sees cape-clothed Em-city visitors coming in sheltered carriages at night. ",
      );
    }
    text('   ');
    if (s.wopos === 65) {
      html(
        " You're standing on the once-proud streets of Marston Avenue, where sky-scrapers from a long-lost era still display the great wealth of Ikaanos' ancestors. <br>" +
          '<br>' +
          ' Travel agencies, banking institutions and logging companies once had their headquarters situated here; raiders, murderers and denaar addicts now make it their home. <br>' +
          '<br>' +
          ' A large wetland, called Marston Swamps, lies to the east, where it has swallowed several former affluent districts and parks after the Red River flooding controls went offline about 200 years ago. ',
      );
    }
    text('     ');
    if (s.wopos === 70) {
      html(
        ' Stokke Hills is a destitute area, governed by raider gangs and other madmen. A devout society of about 100 people still dwell in central Stokke Hills, however, desperately fighting to reclaim their lost territory. <br>' +
          '<br>' +
          ' Once a thriving middle-class suburb to greater Ikaanos, Stokke Hills consists mostly of ruins today, with towering chimneys from durasteel factories and robust stone houses that have stood the test of time, despite the century-old anarchy that shaped this area into what it is today. ',
      );
    }
    text('   ');
    if (s.wopos === 75) {
      html(
        " Kasey's Park features an important, off-customs trade-route through <em>Kasey's crack</em>" +
          ' - an aperture in the great wall of Ikaanos, blasted open by the notorious General Biggs in 2399. <br>' +
          '<br>' +
          " Control over Kasey's crack has shifted over the years, and so features the lawlessness of the area. Today, a group of hardy old-Germans hold west Kasey's Park, forming trade routes that go from Darkmere and Imogen's Barrow all the way up to New Tokyo and Lake City on the Prometheus Lake. <br>" +
          '<br>' +
          " Despite the Hanseatic-style safety guaranteed by the Germans, there are countless raider gangs, slave hunters and low-life punks roaming the more obscure parts of Kasey's Park that don’t involve trade. \t   ",
      );
    }
    text('     ');
    if (s.wopos === 60) {
      html(
        ' Watery Eyes is a crowded post-Severance district that has evolved into its current state relatively unaffected by greater Ikaanos. Some say that Watery Eyes today looks like all Ikaanos will do in roughly two centuries – narrow streets with poorly erected concrete abodes, sword-wielding mercenaries, dirty alleys and destitute people dressed in clothes made of burlap and gray wool. <br>' +
          '<br>' +
          ' While most of Watery Eyes is unsafe for the lonely traveler, one should particularly avoid the west, where enormous concrete structures from the old days still stand, housing cyber punks, crazed Space Marines and other ungodly creatures that would love to test their aim on a cocky adventurer. ',
      );
    }
    text('   ');
    if (s.wopos === 76) {
      html(
        ' North of Raikan and just south of the Marston Swamp lies Myrdalen, also known as Marsh Valley; a small town isolated from its neighbors by steaming boglands and the narrow, water-filled ravines carved out by the post-Severance flooding of the Red River.  <br>' +
          '<br>' +
          ' Around 750 people live here, most of whom swear allegiance to Jarl Hjalmarsson, wearer of The Embryl Crown of the Aesir.  <br>' +
          '<br>' +
          " Myrdalen is home to an older-fashioned branch of Ikaanos' Scandinavian population, descended from the neo-pagan revival that swept Earth in the early 2100s. ",
      );
      delete t.dan;
      text(' ');
    }
    text(' ');
    if (s.wopos >= 85 && s.wopos <= 99) {
      html(
        " Emerald Island, the crown of Ikaanos, is the only place left on Raana that still resembles how Earth might've looked before The Severance in 2290. <br>" +
          '<br>' +
          " Watched over by Skyguard's elite, a resident of Emerald Island feels safe traversing the island's paved roads, where they’re able to visit fancy stores selling high-tech weaponry and medical aids that are looked upon as magic by normal Ikaanian townsfolk. <br>" +
          '<br>' +
          ' Flanking Crystal Hills, with its waterside restaurants and bustling arena, we find Crystal Heights and Edgewater. "The Heights" borders the palace and is generally considered the center of human civilization, despite the presence of a huge slave market. Edgewater is a residential area with coffee shops, hotels, small stores and gated mansions – looking almost like your typical Earthian suburb from the 21st to 23rd century.    ',
      );
    }
    text('   ');
    if (s.wopos === 145) {
      text(
        " Zapin Fields clings to the beautiful meadows cresting the coast of Harrow Island. These parts of The Red River Basin enjoy an unusually fertile soil, providing Ikaanos with citrus fruits, wine and a popular tobacco called Harrow's Blend.   ",
      );
    }
    text(' ');
    if (t.dan === true) {
      html('<br><br>');
      el('center', {}, () => {
        html(
          '<div class="red">WILD AREA!</div><br><strong>' +
            ' Scavenging this location might result in an ambush! <br>' +
            'Do not adventure here without sufficient armament or mercenaries.</strong> ',
        );
        if (s.wopos === 45) {
          html(
            '<br><br>Taking out the Wrool Cat Wranglers will transform Procoms into a <div class="green">' +
              'SAFE</div> area.',
          );
        }
      });
    }
    text('   ');
    if (t.rich === true || t.dan !== true) {
      html(
        '<br><br><center><div class="green">SAFE AREA</div><br> <strong>' +
          ' Scavenging this location can be done without the risk of running into other hostile parties. <br>' +
          'All Survival rolls receive a penalty.</strong></center>',
      );
    }
    text('   ');
  }
  text(' ');
  if (t.laikasay === true) {
    text(' ');
    t.ran55 = random(1, 9);
    html(' <strong>Laika:</strong>  ');
    el('em', {}, () => {
      text(' ');
      if (s.wopos !== 75 && s.wopos <= 99) {
        text(' ');
        if (t.ran55 === 1) {
          text("Hey, look what I found, Tuwa! We're good slaves to you, not?");
        }
        text(' ');
        if (t.ran55 === 2) {
          text('This piece here is so fine. You can use it to very much things, Tuwa.');
        }
        text(' ');
        if (t.ran55 === 3) {
          text("What's this? Ah! Looks almost like gold!");
        }
        text(' ');
        if (t.ran55 === 4) {
          text('Is this gold? No?');
        }
        text(' ');
        if (t.ran55 === 5) {
          text("I think I heard something. Let's take our treasures and head back.");
        }
        text(' ');
        if (t.ran55 === 6) {
          text('Mebbe we should place camp soon? What do you say, Master?');
        }
        text(' ');
        if (t.ran55 === 7) {
          text('Are you sure this is valuable? Looks like crap to me.');
        }
        text(' ');
        if (t.ran55 === 8) {
          text("What's this? A necklace?");
        }
        text(' ');
        if (t.ran55 === 9) {
          text('I don’t know why you can wear something like this. Looks ugly.');
        }
        text(' ');
      } else {
        text(' ');
        if (t.ran55 === 1) {
          text('Listen to the birds. They are singing our victory song.');
        }
        text(' ');
        if (t.ran55 === 2) {
          text('Look what I found in that hollow tree over there, Tuwa. Am I not the best scavenger ever?');
        }
        text(' ');
        if (t.ran55 === 3) {
          text("Wow, I'm so good. Look what I found on the bottom of that brook over there!");
        }
        text(' ');
        if (t.ran55 === 4) {
          text('I think this is gold, is it not, Tuwa? I found it under that rock over there.');
        }
        text(' ');
        if (t.ran55 === 5) {
          text(
            'Look. You can almost see the dungah growing on that tree. Good thing we saved these items from the mouth of the forest.',
          );
        }
        text(' ');
        if (t.ran55 === 6) {
          text('Look what I found under that old rock over there. Almost covered by moss. Haha!');
        }
        text(' ');
        if (t.ran55 === 7) {
          text("I'm so good at this. But here, where the ground is green, that is my home turf, Tuwa.");
        }
        text(' ');
        if (t.ran55 === 8) {
          text("I think we're lost. Need to head back to trail. So you city-dwellers wont panic.");
        }
        text(' ');
        if (t.ran55 === 9) {
          text('Look what was hidden in that old tree over there! Haha!');
        }
        text(' ');
      }
      text(' ');
    });
    text(' ');
  }
  text(' ');
  if (t.scavsay === true) {
    text(' ');
    t.ran55 = random(1, 9);
    text(' ');
    if (t.budhere === true) {
      t.genmerc = 'Bud';
    }
    text(' ');
    el('strong', {}, () => {
      show(t.genmerc, '_genmerc');
      text(':');
    });
    text('  ');
    el('em', {}, () => {
      text(' ');
      if (s.wopos !== 75 && s.wopos <= 99) {
        text(' ');
        if (t.genmerc === 'Bud') {
          text(' ');
          t.ranbud = random(1, 15);
          text(' ');
          if (t.ranbud === 1) {
            text("Yo, I'm gonna have this in my room.");
          }
          text(' ');
          if (t.ranbud === 2) {
            text("Hey man, if I find one more Merch item, I'm starting a museum. Entry fee? One awkward high five.");
          }
          text(' ');
          if (t.ranbud === 3) {
            text('Okay but seriously, who left this goodie behind??');
          }
          text(' ');
          if (t.ranbud === 4) {
            text('Bro, these ruins are freaking better than the room you gave me. What the fuck.');
          }
          text(' ');
          if (t.ranbud === 5) {
            text('Found a shoe, yo. ');
          }
          text(' ');
          if (t.ranbud === 6) {
            text('Yo, this place smells like burnt toast.');
          }
          text(' ');
          if (t.ranbud === 7) {
            text("I swear, if I find another crate full of old stuff… Where's the silver yo.");
          }
          text(' ');
          if (t.ranbud === 8) {
            text('Hey man, can I keep this?');
          }
          text(' ');
          if (t.ranbud === 9) {
            text(
              "No joke, bro, I think I found a broken dildo. (Laughs) We're one step away from rebuilding civilization.",
            );
          }
          text(' ');
          if (t.ranbud === 10) {
            text('I fucking hate broken glass.');
          }
          text(' ');
          if (t.ranbud === 11) {
            text(
              'This one time, I scavenged a bunker and it had a hot tub. Not working, but still – gave the Budmeister some real luxury vibes.',
            );
          }
          text(' ');
          if (t.ranbud === 12) {
            text('Yo! Give me five!');
          }
          text(' ');
          if (t.ranbud === 13) {
            text(
              "Bro. A scavenging tip. If you find a half-empty bottle of beer, maybe don't taste it. Learned that one the hard way.",
            );
          }
          text(' ');
          if (t.ranbud === 14) {
            text('Hey man, we can use this stuff to build a hammock. I always wanted one.');
          }
          text(' ');
          if (t.ranbud === 15) {
            text('Bro, this was a rad find!');
          }
          text(' ');
        } else {
          text(' ');
          if (t.ran55 === 1) {
            text('Oh, look what that old drainage pipe has hidden for all these years.');
          }
          text(' ');
          if (t.ran55 === 2) {
            text('Look. This is a pre-severance artifact. Not worth much, but still. Very old.');
          }
          text(' ');
          if (t.ran55 === 3) {
            text("What's this? Cool.");
          }
          text(' ');
          if (t.ran55 === 4) {
            text('I think this could be of use. Look. Is that… Gold? No. Fuck.');
          }
          text(' ');
          if (t.ran55 === 5) {
            text('Ah, what are we looking at here? This could feed at least one mouth. (Laughs) A big, fat mouth.');
          }
          text(' ');
          if (t.ran55 === 6) {
            text("Wow, look at this. It's old. Really, fucking old.");
          }
          text(' ');
          if (t.ran55 === 7) {
            text('Look what I pulled out from that abandoned house over there.');
          }
          text(' ');
          if (t.ran55 === 8) {
            text("This sweet thing has been hiding from raiders for over a hundred years. Now it's ours.");
          }
          text(' ');
          if (t.ran55 === 9) {
            text('Look. (Laughs) Buy me a castle.');
          }
          text(' ');
        }
        text('  ');
      } else {
        text(' ');
        if (t.ran55 === 1) {
          text("Fucking mosquitoes. I hope it's worth it.");
        }
        text(' ');
        if (t.ran55 === 2) {
          text('Look what that old tree has hidden for all these years.');
        }
        text(' ');
        if (t.ran55 === 3) {
          text("We're getting pretty loaded here. Head back to town soon? Or setup camp?");
        }
        text(' ');
        if (t.ran55 === 4) {
          text(' ');
          if (s.camp >= 2) {
            text("I'm gonna put all this on the mules. And give them some water.");
          } else {
            text('Fuck. We should have some mules to carry all this shit.');
          }
          text(' ');
        }
        text(' ');
        if (t.ran55 === 5) {
          text("X-ray dungah vision? Yeah, that's what I have.");
        }
        text(' ');
        if (t.ran55 === 6) {
          if (s.camp >= 2) {
            text("This goes on the mules. I'll be right back, boss.");
          } else {
            text("Damn… I guess I'll be carrying this?");
          }
          text(' ');
        }
        text(' ');
        if (t.ran55 === 7) {
          if (s.camp >= 2) {
            text(
              "Alright, I'll put this in the packs. Be right back. Damn, the mules look thirsty. From all this load.",
            );
          } else {
            text("I guess I'll act as a mule, again?");
          }
          text(' ');
        }
        text(' ');
        if (t.ran55 === 8) {
          text('I didn’t know the forest could hide such treasures.');
        }
        text(' ');
        if (t.ran55 === 9) {
          text('This looks really old. Like… Century-old.');
        }
        text(' ');
      }
      text(' ');
    });
    text('   ');
  }
  text(' ');
  if (t.dockdrink === true) {
    text(' ');
    include('GirlCheck');
    text(' ');
    if (t.budhere === true) {
      s.npc.av30.traitatt -= 1;
    }
    text(' ');
    if (t.drink === 1) {
      text(' ');
      s.dockstuff[2] = random(1, 8);
      text(' ');
      if (t.ran === 1) {
        text(
          "You spend a good three hours indulging in everything from a simplified Juggernaut session to chim poker together with some impoverished seamen. Drinks, company and exciting stories are always within arm's reach and you manage to pick up at least one interesting anecdote:",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'Three wonderful hours pass as you indulge in the taste of different Scandinavian ales, two shots of pristine moonshine and other refreshments that are either bought or given to you by low-lives who want to impress a distinguished man from ',
        );
        if (s.credit <= 1900) {
          text('the middle-classes');
        } else {
          text('the upper-classes');
        }
        text('. There are also many interesting stories that gives the night some additional flavor:');
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "You spend roughly three hours talking to locals, playing chim poker, dancing to music and drinking a healthy amount of Irish ale. It's a very pleasant moment that's further enhanced by interesting anecdotes:",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          'You spend about three hours walking around the great hall talking to locals, while drinking several Irish Ales and enjoying everything from a session of darts to a strip show with three local prostitutes. There are also several interesting anecdotes that you manage to pick up during the evening:',
        );
      }
      html('<br><br><strong>Local:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (t.ran1 === 1) {
          text(
            "Did you hear about that big pre-severance freighter ship that sunk during the republic wars? I guess about 50 years ago or somethin'. That gang of adventure-seekers workin' here, from The Docks, you know The Skeeters, they got hold of one of em' cyber armors from The Palace and went down underneath the sea. I heard they dug up a good 150 pounds of gold.",
          );
        }
        text(' ');
        if (t.ran1 === 2) {
          text(
            "I heard the Nakamuras are takin' over the moonshine supply here at Dockgrave. Yeah, the Gallaghers are losing business rapidly, even with their own kind. That strikes me as odd to be honest. It's fishy. There will be a showdown soon for sure.",
          );
        }
        text(' ');
        if (t.ran1 === 3) {
          text(
            "Ya know with the Cyker Shipping Hold here in The Docks and that great Assembly Plant over at Westside, House Cyker's wealth is closing in on the Spheremasters themselves. It's not good, man. We might see a civil war one day and Ikky sure as hell doesn’t need that.",
          );
        }
        text(' ');
        if (t.ran1 === 4) {
          text(
            "Do you know what this place was before the Finnegans took over business three generations ago? A jazz club. Haha. Yeah, that's right. If you ever peek into The Velvet Room, much of the original décor's still there. Only part of this place that survived the fires of The Battle of Crystal Bridge.",
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.drink === 2) {
      text(' ');
      if (t.ran === 1) {
        text(
          "You spend a good three hours talking to locals and enjoying your good company – always enhanced with ice cold beer and other refreshments. There's also available boardgames, chim poker bouts and dart sessions, with the constant beat of music and writhing bodies of naked dancers in the background. ",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'Three hours pass relatively quickly as you indulge in everything Dockgrave Tavern has to offer – Irish ale, skilled dancers and a wide variety of available games. The atmosphere is unique and wholeheartedly genuine – poor dock workers playing poker for 1/10th of a dollar, denaar addicted whores offering themselves for almost nothing and the occasional fist fight that people treat as natural as the sporadic songs of drunken men. ',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          "You indulge in Dockgrave Tavern's genuine atmosphere for a good three hours, enjoying everything from ice cold Irish beer to the sweat-covered bodies of dancing women. It's a delightful moment that leaves you feeling as relaxed as you become drunk. ",
        );
      }
      text(' ');
      if (t.ran === 4) {
        text(
          "You spend the next three hours carousing with the unique clientele of Dockgrave Tavern. It's a pleasant moment, enhanced by the surprisingly tasty Irish ale made right here in one of the cellar rooms, as well as the many games and entertainment shows offered by the house.",
        );
      }
      html(
        "<br><br> You're also able to catch a few anecdotes and interesting rumors: <br><br><strong>" +
          'Local:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran1 === 1) {
          text(
            "Hey, man, did you hear? Mr. Furry down in Redhaven, he's been visiting Mr. Finnegan several times lately, holdin' secret meetings down in The Velvet Room, probably discussing a future merger or something. Yeah, that's what I've heard at least. The Finnegans are lookin' for allies and Mr. Furry's a good catch, since all he relies on is them slave houses. Furry's got no real relatives of his own that hold any considerable power so he's all alone, just got his hired brutes and his own self-glorifying attitude.",
          );
        }
        text(' ');
        if (t.ran1 === 2) {
          text(
            "Have you been down in… (whisper) The Velvet Room, Sir? Yeah, it's a special club here at Dockgrave. For upper-class folks, mostly coming from Emerald City and Whitehaven. Academy professors letting some steam off on a young ass after having to put up with smug and overly-confident students all day long. I see them comin' all day. Me, I'm just a poor docks worker trying to turn a jot into a dollar with my good poker skills.",
          );
        }
        text(' ');
        if (t.ran1 === 3) {
          text(
            "Have you ever been downstairs? In the… Velvet Room? One of the girls workin' there, Ella, or Ellie I think her name was… She was a leader of some sort, or a person of high value, for the slaves running to Maiden Island. They caught her years ago and she eventually ended up down in Dockgrave's cellar. What a fate, hey? Haha. Yeah. Better just stay in line. Know your place in the world. Will get messy otherwise. ",
          );
          s.quest_ellie = 1;
          text(' ');
        }
        text(' ');
        if (t.ran1 === 4) {
          text(
            "You look like a reasonably well-off man, Sir. Have you ever been down in The Velvet Room? It's an exclusive gentleman's club. They call it \"Little Mastersphere\" around here, cuz it's kinda like how it is upstairs, in the real Sphere, but in a smaller scale. I… ehm, happen to know about one of the girl's working down there. I think her name's Freya. One of that Aria Bianchi's fighters who attacked the real Mastersphere. If you remember? Yeah, she's been here for a couple of months now at least. ",
          );
          s.quest_freya = 1;
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (t.anselhere === true) {
        html('<br><br>');
        include('RanMale');
        html(' <strong>Ansel:</strong>');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text(
              "Furry's bad-ass man. The Irish can't touch him, neither can the Raikans. He's safe. He just snaps his fingers and a guy falls down dead.",
            );
          }
          text(' ');
          if (t.ran1 === 2) {
            text("Well, this man you're talking to is surely not a simpleton, ");
            show(t.name, '_name');
            text('. The Velvet Room is just his kind of establishment.');
          }
          text(' ');
          if (t.ran1 === 3) {
            text("Well, then we can surely say she's not a Maiden anymore. Haha!");
          }
          text(' ');
          if (t.ran1 === 4) {
            text(
              "That's one grim fate. But I think she likes it, deep inside. All girls do. Especially if the man is well-equipped. Trust me, I know.",
            );
          }
          text(' ');
        });
        text(' ');
        if (t.ran1 === 1 && t.lorenhere === true) {
          html(
            '<br><br><strong>Loren:</strong> <em>' +
              "Nah, that man lives on his rumors. Rumors he doesn’t deserve. He's just furious for getting' cheated by that redhaired girl a few years back. He actually hired me once to get one of those rare Mushcin furs for her as a birthday present. </em>" +
              ' ',
          );
        }
        text(' ');
        if (t.ran1 === 4 && t.budhere === true) {
          html("<br><br><strong>Bud:</strong> <em>I didn’t know you've seen the Budmeister in action, Ansel!</em> ");
          if (t.rebhere === true) {
            html(
              '<br><br><strong>Rebecca:</strong> <em>' +
                "Oh, stop it, guys, you're really awkward. Don’t wanna know what the two of you are doing in that tent at Redhaven Market.</em>" +
                ' ',
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.drink === 3) {
      text(' ');
      if (t.ran <= 2) {
        text(
          "You spend a good three hours indulging in everything Dockgrave Tavern has to offer – great ale, a wide variety of refreshments and entertainment that are both arousing and mind-boggling. The occasional fight doesn’t seem to disturb anyone, unless it breaks one of the three rules: 1, Never throw tables, 2: Don't hit the working girls, 3: Keep it at least ten feet away from the bar desk.",
        );
      }
      text(' ');
      if (t.ran >= 3) {
        text(
          "You decide to spend some time indulging in all the things Dockgrave Tavern has to offer – great drinks, erotic dancing and funny Irishmen fighting each other or singing songs that would make Leslie Winniepeg frown. It's a great couple of hours that leave you feeling both refreshed and drunk, in an oddly combined way.",
        );
      }
      text(' ');
      if (t.budhere === true) {
        html('<br><br><strong>Bud:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text(
              "Wow… Look at those men fisting each other. Haha! I mean in a strictly pugilistic way. Ouch! They sure can put up a good show here. It's almost a little too much for The Budman. Where's the quiet mood like at Furry's when you need it. Hey, Valerie Borsow, here I come. Haha (nervous smile).",
            );
          }
          text(' ');
          if (t.ran1 === 2) {
            text('Hey, ');
            show(s.pcFirstName, '$pcFirstName');
            text(
              " my man. Taste this. It's called Ryan & Gunn. Best ale I've ever tried. They call it \"Finnegan's blood\". Made right here in their cellar.",
            );
          }
          text(' ');
          if (t.ran1 === 3) {
            text(
              "God! It's so Irish in here. The Americana vibe over at Furry's feels more like home, guys. Maybe we should tour Furry's instead?",
            );
          }
          text(' ');
          if (t.ran1 === 4) {
            text(
              "Yo. Look at that dancing woman over there. Look at em' muscles, dudes. She's like a python. Would be a cool challenge for the Budman.",
            );
          }
          text(' ');
        });
        text(' ');
        if (t.anselhere === true) {
          html('<br><br><strong>Ansel:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran1 === 1) {
              text(
                "Oh, you're so cute, Bud. Feeling a bit scared, are we? This place is the real shit. Better get used to it.",
              );
            }
            text(' ');
            if (t.ran1 === 2) {
              text(
                "Yeah, from what I've heard, they put a drop of virgin blood in each batch. That's why it tastes so good. And that's why it's said to disintegrate Moon priests. Haha!",
              );
            }
            text(' ');
            if (t.ran1 === 3) {
              text(
                "Haha. Wanna run home to mommy, Bud Master? This place is the real shit, dudes. As long as you're with someone powerful. I kinda always leave Dockgrave with my lips bleeding if I'm alone.",
              );
            }
            text(' ');
            if (t.ran1 === 4) {
              text('Bud. That women would eat you alive. Better stay away.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.anselhere !== true && t.rebhere === true) {
          html('<br><br><strong>Rebecca:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran1 === 1) {
              text(
                "Haha. I think the men in here are a little too much for you, Bud. Admit it. You're either secretly horny or right-out scared.",
              );
            }
            text(' ');
            if (t.ran1 === 2) {
              text("Contains the blood of virgins, from what I've heard. Probably a myth. Would spoil the taste.");
            }
            text(' ');
            if (t.ran1 === 3) {
              text(
                "Haha, am I detecting a hint of fear, Buddie? Hey, come on. You wanna get laid tonight? Well, better start showing who's the man around here, then.",
              );
            }
            text(' ');
            if (t.ran1 === 4) {
              text(
                'That was a common sight out in the jungles, among tribespeople. You become tough-looking from trying to stay alive all day.',
              );
            }
            text(' ');
          });
          text(' ');
          if (t.ran1 === 1) {
            html('<br><br><strong>Bud:</strong> <em>Shut up, slave.</em>');
          }
          text(' ');
          if (t.ran1 === 3) {
            html(
              '<br><br><strong>Bud:</strong> <em>' +
                "Don’t call me that, slave. I had an older brother who used that name. I fuckin' hate him for it.</em>",
            );
          }
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.drink === 4) {
      text(' ');
      if (t.ran === 1) {
        text(
          'You decide to spend three good hours indulging in all the uniqueness Dockgrave Tavern has to offer – its delicious Irish ale, dedicated dancers, casual game sessions and funny scenes of drunken men swinging their fists at each other. Dockgrave allows fighting, if performed far away from the bar desk and not involving working girls. This "violence legalization" guarantees at least half a dozen fist fights each night and many dockworkers view that more as tonight\'s entertainment than the dancers and performers up on stage.',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "You spend about three hours inside Dockgrave Tavern, drinking ale, throwing a couple of rounds of dart, watching tonight's entertainment and talking to locals and other interesting people that you might bump into while fetching another tankard filled with whatever the Finnegans have cooked up down in their basement.",
        );
      }
      text(' ');
      if (t.ran >= 3) {
        html(
          "You allow The Finnegans to entertain you for tonight – indulging in whatever ale they've brought up from the basement while watching the hired musicians and dancers doing their act up on stage. <br>" +
            '<br>',
        );
        if (t.ran1 === 1) {
          text('Right now, a DJ performs an odd mix of 1980s Eurodance and African music.');
        }
        text(' ');
        if (t.ran1 === 2) {
          text(
            "Right now, a local Irish band performs a mix of witty songs and sad ballads, giving Dockgrave exactly the kind of atmosphere you'd expect from an Isle-run establishment like this. ",
          );
        }
        text(' ');
        if (t.ran1 === 3) {
          text(
            'Right now, a tall blonde girl performs a heart-touching mix of ballads and folk songs that adds a nice, relaxing layer to the otherwise overly-vibrant atmosphere in here.',
          );
        }
        text(' ');
        if (t.ran1 === 4) {
          text(
            'Right now, a local Irish singer, Daniel Walsh, blesses Dockgrave with his esoteric voice, making it hard to focus on other things. ',
          );
        }
        text(' ');
      }
      html('<br><br>');
      if (t.spacehere === true) {
        html(' <strong>Space Marine:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text(
              'I remember how my old squad used to come here. We could really lighten up this place if you know what I mean, haha. Had to pay Mr. Finnegan a good chunk of gold one time when we, ehm… cracked the bar counter. Don’t ask me how.',
            );
          }
          text(' ');
          if (t.ran1 === 2) {
            text(
              'Oh, this place brings back memories. When me and my squad toured "The East" as we called it. Yeah, our barracks laid out west so it took like two good hours walking here. Once, when we were already drunk in our station, we took a crawler and drove our way up here. Damn, that was a sight for all Redhavenites. Haha.',
            );
          }
          text(' ');
          if (t.ran1 === 3) {
            text(
              "Look, guys. Those brutes over there belong to the Kelly tribe. Worst types of hoodlums you can imagine. Deals with everything – prostitution, off-world shipments of abducted girls, denaar production and smuggling weapons to cultists. We've bagged so many of those guys when supporting Special OPS run by Black Guards. They're too tough for Skyguard. (Snickering) Yeah… Brings balance to Raana, doesn’t it?",
            );
          }
          text(' ');
          if (t.ran1 === 4) {
            text(
              'Haha. Ahh, this brings back memories. My squad used to have a tavern tradition, especially for newcomers – we called it "the three mountains". First step was to chug down a large glass of Moonshine, second step was to grab a prostitute or bar wench and fuck all her three holes, and the last step "to climb", was goin\' outside, look for trouble, and defeat a raider, off-duty skyguard officer or other combat-oriented person. If you managed to do all that, you\'d receive the title of "cock". Ehm, like the rooster kind of cock. Haha. If not, you\'d have wash-duty for two weeks.  ',
            );
            if (t.budhere === true) {
              text('So… Bud. Are you ready? HA!');
            }
            text(' ');
          }
          text(' ');
        });
        text(' ');
        if (t.budhere === true) {
          html('<br><br><strong>Bud:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran1 === 1) {
              text('Man, dude. That sounds so rad!');
            }
            text(' ');
            if (t.ran1 === 2) {
              text("Fucking awesome, dude. You're so rad I can almost touch it!");
            }
            text(' ');
            if (t.ran1 === 3) {
              text("They'd be no match for you, bro. You'd make a nice carpet from their scalps.");
            }
            text(' ');
            if (t.ran1 === 4) {
              text(
                "Oh… Ehm. I kinda slept bad tonight but I'm up for it another day, yo. But The Budmesiter's done all that already. Yes, Sir!",
              );
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
        if (t.budhere === true && t.anselhere === true) {
          html('<br><br><strong>Ansel:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran1 === 1) {
              text('Yeah, I heard about it a couple of years back. Was that you? Haha. Cool.');
            }
            text(' ');
            if (t.ran1 === 2) {
              text("Oh, come on, Bud. (Whisper) Why don't you just give him a blowjob instead? You're embarrassing.");
            }
            text(' ');
            if (t.ran1 === 3) {
              text(
                "Fuck… The Kellers. I've been their prisoner once. Don’t ask me how. It involved money. We settled things, though. With a 1,000% interest.",
              );
            }
            text(' ');
            if (t.ran1 === 4) {
              text("Hey, Bud! Come on. I think the only mountain you've climbed is your mommy's ass. Haha!");
            }
            text(' ');
          });
          text(' ');
        }
        text('  ');
      }
      text(' ');
    }
    text(' ');
    if (t.drink === 5) {
      text(' ');
      t.ent = random(1, 5);
      text(' ');
      if (t.ran === 1) {
        text(
          "You decide to spend some time at Dockgrave tavern conversing with locals, playing chim poker and enjoying a strip show performed by the relatively famous Belle Máre from Crow's End. Three hours pass relatively quickly – much thanks to the abundance of Irish ale and good company.",
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          'You spend a good three hours at Dockgrave tavern, watching the entertainment while drinking cider, ale and ingesting other refreshing drinks.',
        );
      }
      text(' ');
      if (t.ran >= 3) {
        html(
          '"Turbulent" is the right word for the three long hours you spend at Dockgrave Tavern – you witness at least four fights, mostly involving Irishmen, enjoy a wide variety of personalities and listen to many small anecdotes; some boring, some too fantastic to even contain a grain of truth. <br>' +
            '<br> The entertainment for tonight ',
        );
        if (t.ent === 1) {
          text(
            "is no other than Fiona Winnipeg, the (claimed) half-sister of the famous Leslie Winnipeg, who's too fancy to play at off-Island establishments nowadays.",
          );
        }
        text(' ');
        if (t.ent === 2) {
          text(
            'is an Irish folk band calling themselves "The Kilmovee Guitarists". They offer exactly what you\'d expect – 500-year-old songs, lifted by sad lute tunes and a lonely flute. ',
          );
        }
        text(' ');
        if (t.ent === 3) {
          text(
            'is a decadent rock-singer, "Tullamo Joe", who had his glory days back in the 2450s. The grey-speckled man still holds his tone, however, and is an exceptional guitar player.',
          );
        }
        text(' ');
        if (t.ent === 4) {
          text(
            'is a local Irish band called Paddy Pipers. Their lutes, bagpipes and flutes turn the clock back almost a millennium, with sad songs and dancing tunes that coat the entire great hall with a unique, medieval party vibe.  ',
          );
        }
        text(' ');
        if (t.ent === 5) {
          text(
            'is an Irish band called "The Little Folk". They consist of three younger females, with glowing red hair, and two older men who\'re the father and uncle to the front girls. The band plays everything from old rock tunes to sad, Irish lullabies that add a great background atmosphere very fitting in an establishment as this.',
          );
        }
        text(' ');
      }
      text(' ');
      if (t.anselhere === true && t.budhere === true) {
        html('<br><br><strong>Ansel:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text("Look at that girl over there, Bud. Stay away from her. She's a biter.");
          }
          text(' ');
          if (t.ran1 === 2) {
            text(
              'Hey, Bud, could you distract those door guards with your Budmeister stuff when we head out? I owe one of them 50 bucks.',
            );
          }
          text(' ');
          if (t.ran1 === 3) {
            text(
              "Yo, Bud, wanna head over to my place later tonight? Try that Moonshine I've been tellin' you about? Cleanest stuff in Redhaven. It's the Moon-honest truth. Haha!",
            );
          }
          text(' ');
          if (t.ran1 === 4) {
            text('Bud, ');
            show(s.pcFirstName, '$pcFirstName');
            text(
              "… You're my homies. Thanks for taking me out. I've spent so many nights alone in that tent it's a miracle I haven’t jumped Red River yet.",
            );
          }
          text(' ');
        });
        html('<br><br><strong>Bud:</strong> ');
        el('em', {}, () => {
          text(' ');
          if (t.ran1 === 1) {
            text('Ouch. Well, I only settle for upper-class merchandise, if you know what I mean? Haha.');
          }
          text(' ');
          if (t.ran1 === 2) {
            text("I'm your homie, Ans. That fucker ain't gonna get his cash tonight. Okay, watch me.");
          }
          text(' ');
          if (t.ran1 === 3) {
            text('Well, if ');
            show(s.pcFirstName, '$pcFirstName');
            text(' here isn’t gonna pull us out on a grand adventure, the Budman never says no to free booze.');
          }
          text(' ');
          if (t.ran1 === 4) {
            text(
              "Yo! Ansie. We're The Bro gang, man. Come, give me a hug. The Walton Empire will always see you as a VIP. I promise you.",
            );
          }
          text(' ');
        });
        text(' ');
        if (t.rachhere === true && t.rebhere === true) {
          html(
            "<br><br> You're also able to catch a conversation between Rachel and Rebecca. <br><br><strong>" +
              'Rebecca:</strong> ',
          );
          el('em', {}, () => {
            text(' ');
            if (t.ran1 === 1) {
              text("This place is genuine. I fucking love it. It's like a woodland raider party, in the city. ");
            }
            text(' ');
            if (t.ran1 === 2) {
              text('Look at that girl over there. What. The. Hell. Is she wearing?');
            }
            text(' ');
            if (t.ran1 === 3) {
              text("So. Let me go get us another drink. Master's paying, obviously. Haha.");
            }
            text(' ');
            if (t.ran1 === 4) {
              if (t.ran >= 3) {
                text('Oh, damn. This song is good.');
              } else {
                text("Too bad there's not proper entertainment tonight. I would love to hear some Irish tunes.");
              }
              text(' ');
            }
            text(' ');
          });
          html('<br><br><strong>Rachel:</strong> ');
          el('em', {}, () => {
            text(' ');
            if (t.ran1 === 1) {
              text(
                "Ehm. Yeah. And both also have roaches. Haha. Just kidding. I'm a country gal myself. Been crawling around in a tent for over a year when I lived outside the walls. Not… Something I'd like to experience again, however.",
              );
            }
            text(' ');
            if (t.ran1 === 2) {
              text(
                "Oh. That. It's a Winnie Wig. Kinda like a hat and a wig combined. It's really rad, you know. Latest fashion, for those who care about that.",
              );
            }
            text(' ');
            if (t.ran1 === 3) {
              text("Oh! Oh. Get me a Winner Red. No, a Bloody Mary. Ehm, no, I'll have an Etruscan. Without olives.");
              t.drinkw = true;
            }
            text(' ');
            if (t.ran1 === 4) {
              if (t.ran >= 3) {
                text("Ehm. Okay, I guess. It's very… fitting in a place like this. Not Leslie, but still.");
              } else {
                text(
                  'Or… if they could fire up their old sound system and play some rad, youthful tunes. That would liven this place up!',
                );
              }
            }
            text(' ');
          });
          text(' ');
          if (t.drinkw === true) {
            html(
              '<br><br><strong>Rebecca:</strong> <em>' +
                "Ehm. This is probably not a place servin' those… drinks. I'll be the laughing stock for weeks at this district if I ask for that.</em>" +
                ' ',
            );
          }
          text(' ');
        }
        text(' ');
      }
      html('<br><br>');
      t.give = s.dockstuff[2];
      if (t.give === 1 && s.masterwill <= 79) {
        html(
          "The many nights you've spent at Dockgrave Tavern have strengthen your confidence and personality! <br>" +
            '<br>Your <strong>WILLPOWER (+1)</strong> has increased! ',
        );
        s.masterwill += 1;
        t.stop = true;
        text(' ');
      } else {
        t.influ = true;
      }
      text(' ');
      if (t.give === 2 && s.masterint <= 79) {
        html(
          'Listening to stories, watching the wide variety of visitors and indulging in discussions have really paid off.<br>' +
            '<br>Your <strong>INTELLIGENCE (+1)</strong> has increased! ',
        );
        s.masterint += 1;
        t.stop = true;
        text(' ');
      } else {
        t.influ = true;
      }
      text(' ');
      if (t.give === 3 && s.gambling <= 79) {
        text(
          'Watching poker games, listening to a wide variety of hints and participating in Juggernaut sessions have deepened your understanding in "games of chance". ',
        );
        s.gambling += 1;
        html('<br><br>Your <strong>Gambling skill (+1)</strong> has increased! ');
        t.stop = true;
        text(' ');
      } else {
        t.influ = true;
      }
      text(' ');
      if (t.give === 4 && s.performance <= 39) {
        html(
          'Watching performers, participating in bar songs and trying out an occasional instrument have deepened your understanding in the profession of the bard.<br>' +
            '<br>Your <strong>Performance skill (+1)</strong> has increased! ',
        );
        s.performance += 1;
        t.stop = true;
        text(' ');
      } else {
        t.influ = true;
      }
      text(' ');
      if (t.give === 5 && s.aca <= 79) {
        html(
          "The wide variety of stories and anecdotes you've heard these past sessions have cemented themselves in your mind. <br>" +
            '<br>Your <strong>Academics skill (+1)</strong> has increased! ',
        );
        s.aca += 1;
        t.stop = true;
        text(' ');
      } else {
        t.influ = true;
      }
      text(' ');
      if (t.give === 6 && s.tech <= 64) {
        text(
          "After many nights of receiving hints, listening to drunk professors and hearing stories of intricate machinery, one cannot deny you've become more tech savvy.",
        );
        s.tech += 1;
        t.stop = true;
        html('<br><br>Your <strong>Science skill (+1)</strong> has increased! ');
      } else {
        t.influ = true;
      }
      text(' ');
      if (t.give === 7) {
        t.influ = true;
      }
      text(' ');
      if (t.give === 8 && s.masterstealth <= 39) {
        html(
          "After a series of half-interesting and semi-unpleasant events at this seedy location, you've gained a better understanding of Ikaanos' underworld. <br>" +
            '<br>Your <strong>Stealth skill (+1)</strong> has increased! ',
        );
        s.masterstealth += 1;
        t.stop = true;
        text(' ');
      } else {
        t.influ = true;
      }
      text(' ');
      if (t.influ === true && t.stop !== true) {
        html(' The many nights spent at Dockgrave Tavern have increased your <strong>Influence (+50)</strong>! ');
        s.credit += 50;
        text(' ');
        t.do = true;
        text(' ');
      }
      text(' ');
      if (s.mastercharm <= 89) {
        html('<br><br>');
        if (t.do === true) {
          html('They have also positively affected your <strong>CHARISMA (+1)</strong>!');
        } else {
          html('Your <strong>CHARISMA (+1)</strong> has also increased!');
        }
        text(' ');
        s.mastercharm += 1;
        text(' ');
      }
      text(' ');
      s.dockstuff[0] = 0;
      text(' ');
    }
    html('<br><br>');
    if (s.ver >= 10830) {
      text(' ');
      if (t.rebhere === true) {
        html("<br> Rebecca's <strong>Happiness (+2)</strong> has increased! ");
        if (s.cs1_girlid === 2) {
          s.cs1_happiness += 2;
        }
        text(' ');
        if (s.cs2_girlid === 2) {
          s.cs2_happiness += 2;
        }
        text(' ');
        if (s.cs3_girlid === 2) {
          s.cs3_happiness += 2;
        }
        text(' ');
        if (s.cs4_girlid === 2) {
          s.cs4_happiness += 2;
        }
        text(' ');
      }
      text(' ');
      if (t.lorenhere === true) {
        html("<br> Loren's <strong>Happiness (+2)</strong> has increased! ");
        if (s.cs1_girlid === 20) {
          s.cs1_happiness += 2;
        }
        text(' ');
        if (s.cs2_girlid === 20) {
          s.cs2_happiness += 2;
        }
        text(' ');
        if (s.cs3_girlid === 20) {
          s.cs3_happiness += 2;
        }
        text(' ');
        if (s.cs4_girlid === 20) {
          s.cs4_happiness += 2;
        }
        text(' ');
      }
      text(' ');
      if (t.budhere === true) {
        html("<br> Bud's <strong>Happiness (+3)</strong> has increased! ");
        if (s.cs1_girlid === 30) {
          s.cs1_happiness += 3;
        }
        text(' ');
        if (s.cs2_girlid === 30) {
          s.cs2_happiness += 3;
        }
        text(' ');
        if (s.cs3_girlid === 30) {
          s.cs3_happiness += 3;
        }
        text(' ');
        if (s.cs4_girlid === 30) {
          s.cs4_happiness += 3;
        }
        text(' ');
      }
      text(' ');
      if (t.peshere === true) {
        html("<br> Mr. Peasant's <strong>Happiness (+2)</strong> has increased! ");
        if (s.cs1_girlid === 24) {
          s.cs1_happiness += 2;
        }
        text(' ');
        if (s.cs2_girlid === 24) {
          s.cs2_happiness += 2;
        }
        text(' ');
        if (s.cs3_girlid === 24) {
          s.cs3_happiness += 2;
        }
        text(' ');
        if (s.cs4_girlid === 24) {
          s.cs4_happiness += 2;
        }
        text(' ');
      }
      text(' ');
      if (t.anselhere === true) {
        html("<br> Ansel's <strong>Happiness (+2)</strong> has increased! ");
        if (s.cs1_girlid === 26) {
          s.cs1_happiness += 2;
        }
        text(' ');
        if (s.cs2_girlid === 26) {
          s.cs2_happiness += 2;
        }
        text(' ');
        if (s.cs3_girlid === 26) {
          s.cs3_happiness += 2;
        }
        text(' ');
        if (s.cs4_girlid === 26) {
          s.cs4_happiness += 2;
        }
        text(' ');
      }
      text(' ');
      if (t.spacehere === true) {
        html("<br> Space Marine's <strong>Happiness (+2)</strong> has increased! ");
        if (s.cs1_girlid === 25) {
          s.cs1_happiness += 2;
        }
        text(' ');
        if (s.cs2_girlid === 25) {
          s.cs2_happiness += 2;
        }
        text(' ');
        if (s.cs3_girlid === 25) {
          s.cs3_happiness += 2;
        }
        text(' ');
        if (s.cs4_girlid === 25) {
          s.cs4_happiness += 2;
        }
        text(' ');
      }
      text(' ');
      include('InjectFollow');
      text(' ');
    } else {
      text('  ');
    }
    text(' ');
  }
  text(' ');
  if (t.useshrine === true) {
    text(' ');
    t.rand = random(1, 5);
    text(' ');
    if (s.mcrel.faith === 2) {
      text(
        'You spend roughly half an hour paying homage to The Two Moons, praying that their universe-reaching powers will help you keeping the same balance between your mind and body.',
      );
    }
    text(' ');
    if (s.mcrel.faith === 4) {
      text(
        'You spend almost half an hour praying to the gods – asking Frey to make your household fertile and strong, Odin to grant you wisdom and leadership and Thor to bestow you with strength and guidance for future quests.',
      );
    }
    text(' ');
    if (s.mcrel.faith === 5) {
      text(
        "You spend roughly half an hour praying to Jesus, the saints and the holy virgin, asking them to grant you success in God's universe-expanding kingdom.",
      );
    }
    text(' ');
    if (s.mcrel.faith === 6) {
      text(
        'After digesting a mild and very fast-acting mushroom, you spend over an hour inside a tryptamine haze, praying for the universe-spanning powers of The Eye to grant you wisdom and love. ',
      );
      addmins(30);
      text(' ');
      s.daycount += 5;
      text(' ');
    }
    text(' ');
    if (s.mcrel.faith === 8) {
      text(
        "After calculating the Raanic sun's rotation and bowing down toward the direction of al-Kaʿbah, you pay homage and respect to Allah, hoping that his wisdom and guidance will shine through your soul and all your actions in today's and tomorrow's endeavors. ",
      );
    }
    html('<br><br>');
    if (s.mcrel.faith !== 8) {
      text(' ');
      if (
        s.w_traitrel === s.mcrel.faith &&
        s.w_busy === 0 &&
        s.w_bondage <= 0 &&
        s.w_avatarunc !== true &&
        s.w_health >= 1 &&
        s.w_masterlove >= 30
      ) {
        text(' Your wife, who shares the same religion, joins you in prayer.');
        t.all = 1;
        text(' ');
        if (s.w_happiness <= 89) {
          html('Her <strong>Happiness (+1)</strong> has increased!');
          s.w_happiness += 1;
        }
        html('<br><br>');
        if (s.w_slav[4] <= 89 && t.rand === 2) {
          html("Your wife's <strong>Devotion (+1)</strong> has increased!");
          s.w_slav[4] += 1;
          html('<br><br>');
        }
        text(' ');
      }
      text(' ');
      if (
        s.traitrel === s.mcrel.faith &&
        s.busy === 0 &&
        s.bondage <= 0 &&
        s.avatarunc !== true &&
        s.health >= 1 &&
        s.masterlove >= 30
      ) {
        t.all = 1;
        text(' ');
        show(s.girlname, '$girlname');
        text(' ');
        if (t.wife === true) {
          text('also');
          t.all = 2;
        }
        text(' decides to join your holy session. ');
        if (s.happiness <= 89) {
          html('Her <strong>Happiness (+1)</strong> has increased!');
          s.happiness += 1;
        }
        html('<br><br>');
        if (s.slav[4] <= 89 && t.rand === 2) {
          show(s.girlnames, '$girlnames');
          html(' <strong>Devotion (+1)</strong> has increased!');
          s.slav[4] += 1;
          html('<br><br>');
        }
        text(' ');
      }
      text(' ');
      if (
        s.avIn_traitrel === s.mcrel.faith &&
        s.avIn_busy === 0 &&
        s.avIn_bondage <= 0 &&
        s.avIn_avatarunc !== true &&
        s.avIn_health >= 1 &&
        s.avIn_masterlove >= 30
      ) {
        text(' ');
        if (t.all !== 2) {
          show(s.avIn_girlname, '$avIn_girlname');
          text(' also feels like she wants to participate.');
        }
        text(' ');
        if (t.all === 2) {
          text('The room fills up even more when ');
          show(s.avIn_girlname, '$avIn_girlname');
          text(' also wants to participate in the holy session together with the others.');
        }
        text(' ');
        if (s.avIn_happiness <= 89) {
          html('Her <strong>Happiness (+1)</strong> has increased!');
          s.avIn_happiness += 1;
        }
        text(' ');
        if (s.avIn_slav[4] <= 89 && t.rand === 1) {
          html('<br><br>Her <strong>Devotion (+1)</strong> has increased!');
          s.avIn_slav[4] += 1;
        }
        html('<br><br>');
      }
      text(' ');
    }
    text(' ');
    if (s.ownshrine === 1) {
      t.dev = 1;
    }
    text(' ');
    if (s.ownshrine === 2) {
      t.dev = 2;
    }
    text(' ');
    if (s.ownshrine === 3) {
      t.dev = 3;
    }
    text(' ');
    if (s.ownshrine === 4) {
      t.dev = 4;
    }
    text(' ');
    if (s.swamploot2 >= 3 && s.mcrel.faith === 5) {
      t.dev += 2;
    }
    text(' Your ');
    el('strong', {}, () => {
      text('Devotion (+');
      show(t.dev, '_dev');
      text(')');
    });
    html(' has increased! <br><br><strong>Used prayer sessions:</strong> ');
    show(s.prayers, '$prayers');
    text('/5. ');
    s.mcrel.devotion += t.dev;
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text(' ');
    s.noshow = false;
    text(' ');
  }
  text(' ');
  if (s.onewithnature === true) {
    text(' ');
    t.showpray = true;
    text(' ');
    s.prayers += 1;
    text(' ');
    t.ran = random(1, 4);
    text(' ');
    t.dev = 1;
    text(' ');
    if (t.ran === 1) {
      text(
        " You spend half an hour embracing the nature around you, basking in Raana's ancient energies and great mysteries. ",
      );
    }
    text(' ');
    if (t.ran === 2) {
      text(
        "You spend roughly half an hour contemplating over Raana's great mysteries. During the last fifteen minutes, you can feel yourself floating away in the vastness of the unseen void before being pulled back by a loud noise from an animal moving through the undergrowth. ",
      );
    }
    text(' ');
    if (t.ran === 3) {
      text(
        'You try to embrace the unseen void around you and manage to get a few brief seconds of oneness with the universe before being pulled back into your physical vessel again.',
      );
    }
    text(' ');
    if (t.ran === 4) {
      text(
        "You're able to perceive the faint humming sound coming from Raana's inner core and try your best to drift away in the vastness of the void that surrounds all physical matter.",
      );
    }
    html('<br><br> Your ');
    el('strong', {}, () => {
      text('Devotion (+');
      show(t.dev, '_dev');
      text(')');
    });
    html(' has increased! <br><br> You have regained one <strong>Stamina point</strong>');
    if (s.masterhealth < s.mastermaxhealth) {
      html(' and one <strong>Health point</strong>');
      s.masterhealth += 1;
    }
    html('! <br><br><strong>Used prayer sessions:</strong> ');
    show(s.prayers, '$prayers');
    text('/5. ');
    s.mcrel.devotion += t.dev;
    text(' ');
    addmins(30);
    text(' ');
    s.daycount += 5;
    text(' ');
    s.stampoints += 1;
    text(' ');
  }
  text(' ');
  if (t.libuse === true) {
    text(' ');
    t.ran2 = random(1, 10);
    text(' ');
    if (t.ran === 1) {
      text(
        'You spend a couple of hours indulging in various subjects that could improve your knowledge about Earth, Raana and Ikaanian history.',
      );
    }
    text(' ');
    if (t.ran === 2) {
      text(
        "You decide to indulge yourself in a wide variety of subjects, hoping that it'll improve your Academic knowledge about Raana, Earth and other similar topics.",
      );
    }
    text(' ');
    if (t.ran === 3) {
      text(
        'You place yourself in a reading alcove in the quieter parts of the great library and indulge yourself in various academical subjects for a couple of hours.',
      );
    }
    html('<br><br>');
    if (t.ran2 === 1) {
      text(
        'Today, you\'re especially mesmerized by an old book called "The Belarusian-Ukrainian line" – detailing life in the trenches during World War 3.',
      );
    }
    text(' ');
    if (t.ran2 === 2) {
      text(
        "Today, you're especially mesmerized by the Neo Paganistic movements in Europe during the 23rd century – the rise of the Aesir, the spread of Hinduism and the cultural reconsolidation that followed this religious reignition.",
      );
    }
    text(' ');
    if (t.ran2 === 3) {
      text(
        "Today's topic happens to be the Corruption wave on Earth during the early 22nd century. For a couple of decades, during one of humanity's most frivolous eras, sex became almost completely trivialized, starting an unprecedented display of depravity that even makes Raana's sex slave trainers look like decent commoners.",
      );
    }
    text(' ');
    if (t.ran2 === 4) {
      text(
        "Today, you dive deeper into the colonization, history and animal life of Atlantica – often called Raana's twin; a paradisaical planet in an adjacent solar system. ",
      );
    }
    text(' ');
    if (t.ran2 === 5) {
      text(
        "Today's focus happens to be a large book detailing events and important dates surrounding The Order of The Red Tide – one of the largest hostile cults living outside the borders of The Republic.",
      );
    }
    text(' ');
    if (t.ran2 === 6) {
      text(
        'Today\'s main focus is the rise of The Caliphate during the 22nd century and the "Salam Eazim"; the great peace between Muslim factions that was paramount for the following rapid spread of the caliphate\'s influence and power.',
      );
    }
    text(' ');
    if (t.ran2 === 7) {
      text(
        "You happen to run into Mr. Whateley today, who's an avid collector of old Earth artifacts. The discussions are tremendously inspiring and you hear a great number of interesting anecdotes.",
      );
    }
    text(' ');
    if (t.ran2 === 8) {
      text(
        "Today's focus is primarily on World War Three and you read a great deal about its buildup in Eastern Europe and the event that most historians say started it – the invasion of Taiwan. ",
      );
    }
    text(' ');
    if (t.ran2 === 9) {
      text(
        "You spend an extra hour studying the years right after The Severance and the desperate attempts of the first republic to remain in control. It's a lecture of the primitive nature of man and how starvation, mistrust and the aspect of gaining power and pussy can overthrow millennia of civilization in just a couple of weeks.",
      );
    }
    text(' ');
    if (t.ran2 === 10) {
      text(
        "Today's main focus happens to be the first years of the 2400s. It's hard to believe that not even a century ago, total darkness and chaos completely enveloped Ikaanos – and that several generations of mankind had to persevere through that dark era. That period was generally called The Dark Ages or The Great Chaos, a time in which much of humanity's greatest feats were either forgotten or locked into secret chambers.",
      );
    }
    text(' ');
    s.libuse += 5;
    text(' ');
    addhours(2);
    text(' ');
    s.daycount += 20;
    text(' ');
    s.stampoints -= 2;
    text(' ');
    if (s.libuse >= 100 && s.aca >= 100) {
      html('<br><br><strong><em>You cannot increase your Academic skill further at this location!</em></strong> ');
    }
    text(' ');
    if (s.libuse >= 100 && s.aca <= 99) {
      html('<br><br> Your <strong>Academic skill (+1)</strong> has increased! ');
      s.aca += 1;
      text(' ');
    }
    text(' ');
    if (s.liboc === undefined) {
      s.liboc = 0;
    }
    text(' ');
    if (s.libuse >= 100 && s.liboc <= 2) {
      html('<br><br> Your <strong>Occult skill (+1)</strong> has increased! ');
      s.occult += 1;
      text(' ');
      s.liboc += 1;
      text(' ');
    }
    el('div', { class: 'storybottom' }, () => {
      el('center', {}, () => {
        html('<div class="green"><strong>LIBRARY PROGRESS</strong></div><br>');
        el('progress', { value: String(s.libuse), max: '100' });
      });
    });
    if (s.libuse >= 100) {
      html('<br><br>');
      s.libuse = 0;
    }
    text(' ');
  }
  text(' ');
  if (t.ciguse === true) {
    text(' ');
    t.ran2 = random(1, 10);
    text(' ');
    if (t.ran === 1) {
      text(
        "You spend a couple of hours together with other scholars, discussing the wonders of the universe, Raana's secrets and other fringe subjects.",
      );
    }
    text(' ');
    if (t.ran === 2) {
      text(
        "You decide to spend a couple of hours inside the cigar room, where you're able to discuss scientific, paranormal and astronomical subjects together with other learned gentlemen.",
      );
    }
    text(' ');
    if (t.ran === 3) {
      text(
        "There's never a shortage of learned gentlemen in the cigar room, where you spend a couple of hours discussing everything from astronomy to nanotechnology in an attempt to further sharpen your scientific mind.",
      );
    }
    text(' ');
    s.ciguse += 5;
    text(' ');
    addhours(2);
    text(' ');
    s.daycount += 20;
    text(' ');
    s.stampoints -= 2;
    text(' ');
    if (s.ciguse >= 100 && s.tech >= 100) {
      html('<br><br><em><strong>You cannot increase your Science skill further at this location!</strong></em> ');
    }
    text(' ');
    if (s.ciguse >= 100 && s.tech <= 99) {
      html('<br><br> Your <strong>Science skill (+1)</strong> has increased! ');
      s.tech += 1;
      text(' ');
    }
    el('div', { class: 'storybottom' }, () => {
      el('center', {}, () => {
        html('<div class="green"><strong>CIGAR ROOM PROGRESS</strong></div><br>');
        el('progress', { value: String(s.ciguse), max: '100' });
      });
    });
    if (s.ciguse >= 100) {
      html('<br><br>');
      s.ciguse = 0;
    }
    text(' ');
  }
  text(' ');
  if (s.strippedsl === true) {
    text(' ');
    if (s.ver >= 10830) {
      text(' ');
      if (s.likesadist >= 40 && t.npc.sex === 0) {
        t.likesadistok = true;
      }
      text(' ');
      if (s.likesadist >= 70 && t.npc.sex === 1) {
        t.likesadistok = true;
      }
      text(' ');
      if (s.likesadist >= 20 && t.npc.traitshame <= 24) {
        t.likesadistok = true;
      }
      text(' ');
      t.status = t.npc.status;
      text(' ');
    } else {
      text(' ');
      t.sex = 0;
      text(' ');
      t.status = 1;
      text(' ');
      if (s.likesadist >= 40) {
        t.likesadistok = true;
      }
      text(' ');
    }
    text('  ');
    t.ran = random(1, 5);
    text(' ');
    if (s.willpower <= 19 && t.likesadistok !== true && s.masterlove <= 74) {
      text(' You command ');
      show(s.girlname, '$girlname');
      text(' to remove ');
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' clothes. <br><br>');
      if (t.sex === 0) {
        text('She');
      } else {
        text('He');
      }
      html(' complies, although with obvious signs of discomfort and awkwardness. <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(' ');
          if (t.sex === 0) {
            text('There… Ar… Are you satisfied');
            if (t.status >= 10) {
              text(', husband');
            }
            text('? ');
            if (t.status <= 3) {
              text("There. Okay? Please. I… I'll do as you say.");
            }
            text(' ');
          } else {
            text('There. What is this? Planning some kind of game?');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text('Okay, sure. Just… Nevermind.');
        }
        text(' ');
        if (t.ran === 3) {
          text('A… Alright, Sir. Of course.');
        }
        text(' ');
        if (t.ran === 4) {
          if (t.sex === 0) {
            text('Ouch! Wh… What do you want from me?');
          } else {
            text("There. Let's just get this inspection over with.");
          }
        }
        text(' ');
        if (t.ran === 5) {
          text('Alright. Of course, ');
          show(s.callname, '$callname');
          text('.');
        }
        text(' ');
      });
      html('<br><br>');
      if (t.sex === 0) {
        text('Her');
      } else {
        text('His');
      }
      html(
        ' <strong>Humiliation (+1)</strong> and <strong>Affection (-2)</strong>' + ' toward you have been modified! ',
      );
      s.humiliation += 1;
      text(' ');
      s.masterlove -= 2;
      text(' ');
      s.scarefactor += 1;
      text(' ');
    }
    text(' ');
    if (s.willpower >= 20 && s.willpower <= 39 && t.likesadistok !== true && s.masterlove <= 74) {
      text(" You're forced to pull off ");
      show(s.girlnames, '$girlnames');
      text(' clothes as ');
      if (t.sex === 0) {
        text('she');
      } else {
        text('he');
      }
      html(' refuses to obey your command. <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('Fu… What are you doing? Stop hurting me!');
        }
        text(' ');
        if (t.ran === 2) {
          text('Ouch! Asshole! That hurt!');
        }
        text(' ');
        if (t.ran === 3) {
          if (t.status <= 2) {
            text('What are you doing? Please. Don’t hurt me!');
          } else {
            text('What the hell? You have no right to do that!');
          }
        }
        text(' ');
        if (t.ran === 4) {
          text('… You asshole… (faint sobbing)');
        }
        text(' ');
        if (t.ran === 5) {
          text('What kind of a man are you? Asshole!');
        }
        text(' ');
      });
      html('<br><br>');
      if (t.status >= 3) {
        text(' ');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(
          ' <strong>Humiliation (+3)</strong> and <strong>Affection (-15)</strong>' +
            ' toward you have been modified! ',
        );
        s.humiliation += 3;
        text(' ');
        s.masterlove -= 15;
        text(' ');
        s.scarefactor += 2;
        text(' ');
      } else {
        text(' ');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(
          ' <strong>Humiliation (+1)</strong> and <strong>Affection (-4)</strong>' + ' toward you have been modified! ',
        );
        s.humiliation += 1;
        text(' ');
        s.masterlove -= 4;
        text(' ');
        s.scarefactor += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.willpower >= 40 && t.likesadistok !== true && s.masterlove <= 74) {
      text(' ');
      show(s.girlname, '$girlname');
      text(' is way ');
      if (t.sex === 0) {
        text('too feisty');
      } else {
        text('too proud');
      }
      text(" to obey your command so you're forced to rip the clothes off ");
      if (t.sex === 0) {
        text('her');
      } else {
        text('his');
      }
      html(' body. <br><br>');
      el('strong', {}, () => {
        show(s.girlname, '$girlname');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text("Fucking asshole! I'm a strong and independent ");
          if (t.sex === 0) {
            text('woman');
          } else {
            text('man');
          }
          text("! You're not allowed to do this!");
        }
        text(' ');
        if (t.ran === 2) {
          text('HEY! What the fuck? Give those back! ');
          if (t.girlid === 30) {
            text("This is no way to treat a bro, yo! I'm getting embarrassed here.");
          }
        }
        text(' ');
        if (t.ran === 3) {
          if (t.sex === 0) {
            text('OUCH! You asshole. I hate you!');
          } else {
            text("What the hell are you doing? You're gonna regret this.");
          }
        }
        text(' ');
        if (t.ran === 4) {
          text("You're going to regret this, asshole! ");
          if (t.sex === 0) {
          } else {
            text('You like watching my penis?');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 5) {
          text('Ouch. What the fuck!?');
        }
        text(' ');
      });
      html('<br><br>');
      if (t.status >= 3) {
        text(' ');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(
          ' <strong>Humiliation (+3)</strong>, <strong>WILLPOWER (-1)</strong> and <strong>' +
            'Affection (-18)</strong> toward you have been modified! ',
        );
        s.humiliation += 3;
        text(' ');
        s.masterlove -= 18;
        text(' ');
        s.willpower -= 1;
        text(' ');
        s.scarefactor += 4;
        text(' ');
      } else {
        text(' ');
        if (t.sex === 0) {
          text('Her');
        } else {
          text('His');
        }
        html(
          ' <strong>Humiliation (+1)</strong>, <strong>Pain (+2)</strong> and <strong>Affection (-6)</strong>' +
            ' toward you have been modified! ',
        );
        s.humiliation += 1;
        text(' ');
        s.masterlove -= 6;
        text(' ');
        s.pain += 2;
        text(' ');
        s.scarefactor += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (t.likesadistok === true || s.masterlove >= 75) {
      text(" There's no problem getting ");
      show(s.girlname, '$girlname');
      text(' undressed – ');
      if (t.sex === 0) {
        text("she's");
      } else {
        text("he's");
      }
      text(' standing completely naked in front of you less than ten seconds after you gave the command. ');
      if (t.sex === 0) {
        html('<br><br>');
        el('strong', {}, () => {
          show(s.girlname, '$girlname');
          text(':');
        });
        text(' ');
        el('em', {}, () => {
          text(' ');
          if (t.ran === 1) {
            text("Ooh. Look at my nipples. They're really hard.");
          }
          text(' ');
          if (t.ran === 2) {
            text('You like what you see, honey? (smile)');
          }
          text(' ');
          if (t.ran === 3) {
            text('This is much more comfortable. ');
          }
          text(' ');
          if (t.ran === 4) {
            text("I love walking around naked. Especially when you're around (smile).");
          }
          text(' ');
          if (t.ran === 5) {
            text('You like my body, ');
            show(s.callname, '$callname');
            text('? You like what you see?');
          }
          text(' ');
        });
        text(' ');
        if (s.arousal <= 2) {
          html('<br><br> Her <strong>Arousal (+1)</strong> has increased! ');
          s.arousal += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    delete s.strippedsl;
    text('  ');
  }
  text(' ');
  if (t.shundrink === true) {
    text('  ');
  }
  text(' ');
  if (t.sermon === true) {
    text('   ');
    s.noshow = true;
    text(' ');
    include('WeatherTimeEffect');
    text('  ');
    t.ran = random(1, 5);
    text(' ');
    t.mani = true;
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.manipulate;
    text(' ');
    if (s.mastercharm >= 80) {
      s.chance += 10;
    }
    text(' ');
    if (s.mcrel.devotion >= 100) {
      s.chance += 10;
    }
    text(' ');
    if (s.adpos2 === 3) {
      text(' ');
      if (s.mcrel.devotion >= 60) {
        s.chance += 10;
      }
      text(' ');
      if (s.adpos3 >= 1) {
        s.chance -= 15;
      }
      text(' ');
      if (s.adpos4 >= 1) {
        s.chance += 15;
      }
      text(' ');
      if (s.adpos5 >= 1) {
        s.chance += 10;
      }
      text(' ');
    }
    text(' ');
    if (s.relwinds >= -200) {
      s.chance += s.relwinds;
    }
    text(' ');
    s.chance += t.shrinebonus;
    text(' ');
    s.chance -= s.skillroll;
    text('  ');
    if (s.adpos2 === 1) {
      text(' ');
      t.ran = random(1, 4);
      html(
        ' You spend an hour talking about how depravity can destroy an entire household and bring it down into unwanted states of decadence. <br>' +
          '<br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            'I will not have it! Teenage slaves walking around naked, writhing their bodies so suggestively that they spoil the minds of innocent men just trying to go about their days. ',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'Orgies, writhing flesh and young, naked bodies being drilled in every hole by throbbing manhoods. It is an evil fruit. Do not let your mind spin around such matters when it should contemplate on deeper things.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "Sexual intercourse… Outstretched asses begging for cock. I know those are things many of you crave for. It is okay. It is okay to engage in physical activities with another person of the opposite sex. But the WANT will destroy you if thou can't find balance.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'Balance is of great importance. Wanting to engage in depraved sex, with tied-up bodies, cracking whips and cocks sliding down narrow throats is a dangerous craving. You may bed your wife. It is nothing wrong with that. You may feel and enjoy her feminine features. Humanity has unfortunately strayed far from its wholesome path and it is our responsibility to not let us fall into a state of apehood.',
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        include('Success');
      } else {
        include('Fail');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        html('Your Household <strong>Corruption (-5)</strong> has decreased!');
        s.corfester -= 5;
        html('<br><br>');
      }
      text(' ');
      for (t.ser of values(s.npc)) {
        text(' ');
        if (t.ser.state >= 1 && t.ser.busy <= 0 && t.ser.bondage <= 0 && t.ser.health >= 1) {
          text(' ');
          t.chance = s.chance;
          text(' ');
          if (t.ser.traitperv >= 70) {
            t.chance -= 20;
          }
          text(' ');
          if (t.ser.traitnymfo >= 70) {
            t.chance -= 20;
          }
          text(' ');
          if (t.ser.likesadist <= 14) {
            t.chance -= 20;
          }
          text(' ');
          if (t.ser.masterlove >= 75) {
            t.chance += 15;
          }
          text(' ');
          if (t.ser.respect >= 20) {
            t.chance += 10;
          }
          text(' ');
          if (s.classe === 1) {
            text(' ');
            if (t.ser.likesadist >= 1 && t.ser.dayblock === 999) {
              text(' ');
              if (t.chance >= 1) {
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>Corruption (-1)</strong> has <div class="green">decreased!</div><br>');
                t.ser.likesadist -= 1;
              } else {
                text(' ');
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>Corruption</strong> remains ');
                el('div', { class: 'red' }, () => {
                  text('unaffected (chance: ');
                  show(t.chance, '_chance');
                  text(')!');
                });
                html('<br>');
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.classe === 2) {
            text(' ');
            if (t.ser.likesadist >= 1) {
              text(' ');
              if (t.chance >= 1) {
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>Corruption (-1)</strong> has <div class="green">decreased!</div><br>');
                t.ser.likesadist -= 1;
              } else {
                text(' ');
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>Corruption</strong> remains ');
                el('div', { class: 'red' }, () => {
                  text('unaffected (chance: ');
                  show(t.chance, '_chance');
                  text(')!');
                });
                html('<br>');
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text('  ');
      }
      text('  ');
    }
    text('  ');
    if (s.adpos2 === 2) {
      html(
        ' You spend over 50 minutes debating the advantages of servitude and how subjects are better off when following a strong hand. <br>' +
          '<br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            'Like you guys. Come on. We could be the best team Ikaanos has ever seen. Humanity has done this for millennia – arranging itself under kings and lords. The democratic wave that pulled over Earth during the 20th century escalated in World War 3 in the 2030s. Three billion deaths. Do we want that here?',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "What is freedom? It's an illusion. The democratic waves from Earth never worked. Look at World War 3. Look at us! We've been crawling around in or decrepitude for 600 years. It's time we go back to how things were in the 17th century, for example. Everyone knew their place.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            '…and to conclude this lecture, here\'s a quotation from Molly Paine. "The happiest person is the one who never has to think about where she\'ll sleep tonight. It has already been arranged." Thank you! ',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "Mayor Virax did a very good thing when signing his amendment. Why do you think it is the only law that has never been broken, despite all the wars and dark ages we've seen on Raana? It is because the enactment of slavery is the only law that actually works! Thank you.",
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "You want to scuttle away, alone and unarmed into the ruins of Ikaanos? OR do you want a warm bed, a nice meal and good friendship? Sometimes… You just have to accept how things are. Some are Masters. Other are Issids. It's God's natural way.",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        include('Success');
      } else {
        include('Fail');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        html('Your Household <strong>Emancipation (-5)</strong> has decreased!');
        s.freedomfester -= 5;
        html('<br><br>');
      }
      text(' ');
      for (t.ser of values(s.npc)) {
        text(' ');
        if (t.ser.state >= 1 && t.ser.busy <= 0 && t.ser.bondage <= 0 && t.ser.health >= 1) {
          text(' ');
          t.chance = s.chance;
          text(' ');
          if (t.ser.traitiron >= 1) {
            t.chance -= 80;
          }
          text(' ');
          if (t.ser.willpower >= 40) {
            t.chance -= 20;
          }
          text(' ');
          if (t.ser.willpower >= 70) {
            t.chance -= 20;
          }
          text(' ');
          if (t.ser.traitsub >= 70) {
            t.chance += 20;
          }
          text(' ');
          if (t.ser.status >= 4) {
            t.chance -= 20;
          }
          text(' ');
          if (t.ser.status === 5 || t.ser.ostatus === 5) {
            t.chance -= 40;
          }
          text(' ');
          if (t.ser.likesadist >= 50) {
            t.chance += 10;
          }
          text(' ');
          if (t.ser.masterlove >= 75) {
            t.chance += 15;
          }
          text(' ');
          if (t.ser.respect >= 20) {
            t.chance += 10;
          }
          text(' ');
          if (t.ser.traitun >= 75) {
            t.chance -= 20;
          }
          text(' ');
          if (s.mctraitdominus >= 60) {
            t.chance += 30;
          }
          text(' ');
          if (s.classe === 1) {
            text(' ');
            if (t.ser.willpower >= 1 && t.ser.dayblock === 999) {
              text(' ');
              if (t.chance >= 1) {
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>WILLPOWER (-1)</strong> has <div class="green">decreased!</div><br>');
                t.ser.willpower -= 1;
                if (t.ser.traitun >= 75 && s.mctraitdominus >= 90) {
                  t.ser.traitun -= 1;
                }
              } else {
                text(' ');
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>WILLPOWER</strong> remains ');
                el('div', { class: 'red' }, () => {
                  text('unaffected (chance: ');
                  show(t.chance, '_chance');
                  text(')!');
                });
                html('<br>');
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.classe === 2) {
            text(' ');
            if (t.ser.willpower >= 1) {
              text(' ');
              if (t.chance >= 1) {
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>WILLPOWER (-1)</strong> has <div class="green">decreased!</div><br>');
                t.ser.willpower -= 1;
              } else {
                text(' ');
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>WILLPOWER</strong> remains ');
                el('div', { class: 'red' }, () => {
                  text('unaffected (chance: ');
                  show(t.chance, '_chance');
                  text(')!');
                });
                html('<br>');
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text('  ');
      }
      text('  ');
    }
    text('  ');
    if (s.adpos2 === 3) {
      text(' ');
      t.ran = random(1, 4);
      text(' You spend close to an hour ');
      if (s.mcrel.faith === 2) {
        text('preaching about the sacred order of The Two Moons and how they affect life on Raana.');
      }
      text(' ');
      if (s.mcrel.faith === 4) {
        text("talking about the glory of the gods and how it is humanity's responsibility to honor them.");
      }
      text(' ');
      if (s.mcrel.faith === 5) {
        text(
          'preaching out about how Jesus Christ\'s blessings reach all the way to Raana – this sacred "Paradise" reserved for only a few of his followers.',
        );
      }
      text(' ');
      if (s.mcrel.faith === 6) {
        html(
          'talking about the intelligent entity that <em>is</em>' +
            ' Raana and try, as a group, to reach out and connect with this ancient being through either deep mediation or sacred mushrooms.',
        );
      }
      text(' ');
      if (s.mcrel.faith === 8) {
        text(
          'praising Allah and talking about the life of his prophet, Mohammed, and how it was fate that brought his followers to Raana.',
        );
      }
      text(' ');
      if (s.mcrel.faith === 999) {
        text('xxxx');
      }
      html('<br><br><strong>You:</strong> ');
      el('em', {}, () => {
        text(' ');
        if (s.mcrel.faith === 2) {
          text(' ');
          if (s.adpos3 >= 1) {
            text(' ');
            if (t.ran === 1) {
              text(
                '(Booming voice) And thou shalt fear the decent of the Two Moons, as the holy duality touches your soul, it will sense if you are a true believer or not!',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                '(Loud voice) Rest assured, we are but sheep, simple followers of the great duality that binds us to Raana and keeps us safe.',
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                'Repent! Before the Two Moons enter the age of reckoning. Thou shalt all be judged and either deemed fit to continue your lives on Raana, or cast out in the great vastness of space!',
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                '(Booming voice) We must all kneel down and pay homage to the Two Moons. WE must not let The Holy Duality deem us unfit to be the sacred guardians of Raana. If we do not improve soon, humanity will be cast out in the cold darkness of space! Kneel! Now! And pray that we shalt be saved.',
              );
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text(
                'And that is why everything is kept in balance. The Two Moons provide us with fresh water, fertile soil and a revolving ecosystem. Without the moons, Raana would be thrown into the nuclear furnace of the Celassi Star, our life-giving but also our destroying sun. There is no compassion in the world of the celestials.',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                "It is in fact so, my children. The Two Moons are vital for all life on Raana. Without them, we'd be a barren wasteland with rocks, lava and unbreathable air.",
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                'Do not fear the destruction of Raana. Or humanity – as long as we continue to be faithful. We will not be thrown into another dark age. Worship those who bring us life and all will be well, my children.',
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "Eons ago, The Two Moons created Raana just like a spider cocoons its prey. They span, for billions of years, never-resting, until a new planet finally formed between them. A planet that was able to bear life in the sacred equilibrium that The Two Moons, Raana's Mother and Father, created for its offspring.",
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.mcrel.faith === 4) {
          text(' ');
          if (s.adpos3 >= 1) {
            text(' ');
            if (t.ran === 1) {
              text(
                "(Booming voice) The World Serpent's anger will fall over Raana, just as it fell over Earth many eons ago. It is resting in deep caverns underneath the sea, waiting for Domedagen. If we are to sit at the Gods' side, we must live by their ways! ",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'When death comes, some of you will wander Helvegen and you will learn what true despair feels like. But then you shall surrender and allow the Gods guide you through the darkness, to Valhalla, where a seat awaits the brave!',
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                'Odin! Grant us thine wisdom! Freya, give us your fertile seeds! Thor, watch over us from the skies! Balder, let your friendly hand guide through the darkness! Asar! I call on your powers!',
              );
            }
            text(' ');
            if (t.ran === 4) {
              text(
                '(Loud voice) This hall is the hall of the Asar! Feel their power surging through you! They are here, sitting at our sides, watching those who are truly devoted! You have a place next to them! Embrace the power of the true Gods!',
              );
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text(
                'The Asar are complete. They are not like the other religions, which have but one God. Or, hehe, two celestial bodies. No… The Asar offers something for everyone. And I think that is their greatness.',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'The Asar walk among us. They are not like the Christian God. Thor lives in thunderstorms. Odin sees us through his ravens, which are now kings of the skies here on Raana. Embrace the true Gods and their powers will surge through you.',
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                'The power of the Asar is great. We feel the motherly spirit when we eat the sacred mushroom and we feel the power of Odin in our arms when we do battle. Embrace the true gods and you will be a winner.',
              );
            }
            text(' ');
            if (t.ran === 4) {
              text('Odin! Hear us! We are your loyal worshippers. We believe in your greatness.');
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.mcrel.faith === 5) {
          text('  ');
          if (s.adpos3 >= 1) {
            text(' ');
            if (t.ran === 1) {
              text(
                '(Loud voice) Come back into the heard of Jesus Christ and repent your sins! There is a place for you in Paradise. But you must earn it! Spread his will on Raana and thou shalt have a quick passage through purgatory.',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                '(Booming voice) Who in here acknowledges the power of the son of God, Jesus Christ? Who wants to be part of his new world here on Raana? Amen! Everyone, join me in prayer to the Savior of mankind. Rejoice! His holy power surrounds us!',
              );
            }
            text(' ');
            if (t.ran >= 3) {
              text(
                'Acknowledge Jesus as your savior and you shall have a safe passage to Heaven! But first, oh, you innocent children of man, first… you must live by his ways, follow his words, submit and pray to the Lord. Amen! We have a long journey ahead of us but you are not alone! We are all one congregation under God!',
              );
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text(
                'And then Saint Michale said, "Lies and secrets become your world and death climbs up the steps one by one." Amen to that! Everyone. Join me in prayer to the Lord. Fall down on your knees and submit! ',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'Yes. The holy trinity is in fact the greatest mystery of them all. Everything lies within it. The World, The Heaven, The Man. And all is the holy spirit entwined. ',
              );
            }
            text(' ');
            if (t.ran >= 3) {
              text(
                'Jesus showed us the way 2,500 years ago and he is still teaching us, through those who are devoted. His words travel directly from the holy spirit through the preachers and out to the people who are willing to listen. We cannot fail him again.',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.mcrel.faith === 6) {
          text('  ');
          if (s.adpos3 >= 1) {
            text(' ');
            if (t.ran === 1) {
              text(
                '(Booming voice) Take the sacred mushroom and feel the power of The All-Seeing-Eye. It is The father, The Mother and all that is divine in our universe. He will judge you, through you – you are him. All is one! But always remember. The evil is out there. The second wavers have corrupted you with their vileness.',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                '(Lough voice) And we have to stop living the lives of the second wavers! We had reached spiritual equilibrium and complete harmony with Raana before they came. Now, the people of the eye watch as their societies crumble, affected by the blight of corruption from their great cities. But a new time is coming. A new war that has to be fought.',
              );
            }
            text(' ');
            if (t.ran >= 3) {
              text(
                'The evil of Raana is not humanity. It is the second wavers! They must be assimilated into the void of our new home… Or disintegrated, their ashes spread in the forests to nurture that which holds everything in harmony. ',
              );
            }
            text(' ');
            t.influchance = true;
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text(
                "We have The Eye within us all the time. Because… We are all one. A cliché I know, but it's been a universal truth for everyone with a little brainpower inside their skulls. Alright. That's it. Thank you.",
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'You can see divinity in everything – the rustle of leaves, the glorious sunset over Irendoria and in the swaying cornfields of Caprica. Everything (faint sobbing) is so beautiful and divine. You too. Everyone belongs to the Godhead. Always remember that. ',
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                'Who is The Eye? Who is this magnificent being living inside Raana? Science cannot explain the sentient power that flows through the roots of our planet, that burrows itself into everything that is living… But we do know that the being teaches us about Godhead, that he is a messenger of the greatest mystery of the universe. ',
              );
            }
            text(' ');
            if (t.ran === 4) {
              html(
                "The expanding universe is just an exhale of the Godhead. One of an endless number of exhales. It all moves like the beating heart inside our bodies. One universe is as much to Godhead as a breath is for us. We let it pass. It's a small dot in the century-old life a human can live. But it is still a vital <strong>" +
                  'part of life</strong> – we cannot live without breathing. ',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (s.mcrel.faith === 8) {
          text(' / * muslim */ ');
          if (s.adpos3 >= 1) {
            text(' ');
            if (t.ran === 1) {
              text(
                'Allah is merciful. But Allah will also turn his face away from those who do not believe. Give your mind and body to Allah and you will be given a place in paradise!',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'You want a place in paradise? Fall down to your knees, touch the sadjada with your forehead and pray to Allah! (Booming voice) Pray!',
              );
            }
            text(' ');
            if (t.ran === 3) {
              text(
                'Praise Allah! The great peace bringer. The great avenger! Allah is set on ruling Raana in his holy divinity and nothing will stand in his way. Allah Akbar! ',
              );
            }
            text(' ');
            if (t.ran === 4) {
              text('(Booming voice) Allah Akbar! Basmala! He, the divine power, the merciful. All praise Allah!');
            }
            text(' ');
          } else {
            text(' ');
            if (t.ran === 1) {
              text(
                'Alright. Before we end, contemplate on this: "Worldly life is short, so turn to Allah before you return to Allah." Thank you, my brothers.',
              );
            }
            text(' ');
            if (t.ran === 2) {
              text(
                'Before we wrap this sermon up, I want to share something I heard from a wise imam, “Be like a diamond, precious and rare, not like a stone, found everywhere.” Alright. Thank you!',
              );
            }
            text(' ');
            if (t.ran >= 3) {
              html(
                'In this household, one simple verse holds everything I want from you – if you want to call yourself a true believer. A true servant of Allah.<br>' +
                  '<br>' +
                  ' “The heart that beats for Allah is always a stranger among the hearts that beat for the Dunya (world).” <br>' +
                  '<br> Alright. Thank you. Go in peace. ',
              );
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      text(' ');
      if (t.influchance === true && t.npcs >= 9) {
        html('<br><br> Your anti-government words have decreased your <strong>Influence (-50)</strong>! ');
        s.credit -= 50;
        text(' ');
      }
      if (s.mctraitpreach >= 75 && s.mcrel.faith >= 2) {
        s.chance += 15;
      }
      html('<br><br>');
      if (s.chance >= 1) {
        include('Success');
      } else {
        include('Fail');
      }
      html('<br><br>');
      for (t.ser of values(s.npc)) {
        text(' ');
        if (t.ser.state >= 1 && t.ser.busy <= 0 && t.ser.bondage <= 0 && t.ser.health >= 1) {
          text(' ');
          t.chance = s.chance;
          text('  ');
          if (t.ser.traitiron >= 1 && s.mcrel.faith !== 5) {
            t.chance -= 100;
          }
          text(' ');
          if (t.ser.masterlove >= 75) {
            t.chance += 15;
          }
          text(' ');
          if (t.ser.respect >= 20) {
            t.chance += 10;
          }
          text(' ');
          t.chance -= t.ser.willpower;
          text(' ');
          if (t.ser.traitrel !== s.mcrel.faith && t.ser.devotion >= 50) {
            t.chance -= 15;
          }
          text(' ');
          if (t.ser.traitrel !== s.mcrel.faith && s.mcrel.faith === 8 && t.ser.sex === 0 && t.ser.willpower >= 20) {
            t.chance -= 50;
          }
          text(' ');
          if (t.ser.willpower <= 19 && s.adpos3 === 1) {
            t.chance += 45;
            t.ser.afraid += 1;
          }
          text(' ');
          if (s.classe === 1) {
            text(' ');
            if (t.ser.traitrel === s.mcrel.faith && t.chance >= 1 && t.ser.devotion <= 99 && t.ser.dayblock === 999) {
              text(' ');
              show(t.ser.girlnames, '_ser.girlnames');
              html(' <strong>Devotion (+1)</strong> has increased!<br>');
              t.ser.devotion += 1;
            }
            text(' ');
            if (t.ser.traitrel !== s.mcrel.faith && t.chance >= 1 && t.ser.devotion >= 5 && t.ser.dayblock === 999) {
              text(' ');
              show(t.ser.girlnames, '_ser.girlnames');
              html(' <strong>Devotion (-1)</strong> has decreased!<br>');
              t.ser.devotion -= 1;
            }
            text(' ');
          }
          text('  ');
          if (s.classe === 2) {
            text(' ');
            if (t.ser.traitrel === s.mcrel.faith && t.chance >= 1 && t.ser.devotion <= 99) {
              text(' ');
              show(t.ser.girlnames, '_ser.girlnames');
              html(' <strong>Devotion (+1)</strong> has increased!<br>');
              t.ser.devotion += 1;
            }
            text(' ');
            if (t.ser.traitrel !== s.mcrel.faith && t.chance >= 1 && t.ser.devotion >= 5) {
              text(' ');
              show(t.ser.girlnames, '_ser.girlnames');
              html(' <strong>Devotion (-1)</strong> has decreased!<br>');
              t.ser.devotion -= 1;
            }
            text(' ');
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
    }
    text('  ');
    if (s.adpos2 === 4) {
      text(' ');
      t.ran = random(1, 4);
      html(
        ' You spend an hour debating about the advantages of having fun – even if it involves things that are deemed unwholesome or depraved. <br>' +
          '<br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            'We humans have to let go of our pride and shoulder our roles as sex-driven animals. What is better than writhing, naked bodies dancing in ecstasy, exhausted from hour-long orgies and countless orgasms? I challenge you. Come up with something that beats the pleasures the gods have given us!',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text("It's all an illusion. We are here on Raana for one purpose");
          if (s.mcrel.faith === 4) {
            text(', in addition to worshipping Frey');
          }
          text(
            ". That purpose is to have fun, enjoy each other and devote yourselves to each other. Young women engaging with lust-craving professors, healthy adult males and females bringing themselves to their physical limits in all ways possible… Ahhh… There is nothing more beautiful than two persons sucking the lust out from each other's bodies. Or more than two for that matter (laughter). Thank you. That's all for now.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            'Let\'s round this up with a quotation from The Art of Paine II. "The Beauty is not in the chiseled figure of a teenage slave or the firmness of a pair of perfect breasts. No. The beauty is the act of surrendering willingly to her Master. She knows that her ass is getting whipped and that she\'ll gag on throbbing shafts that are pushed deep down her throat. But she also knows that waves of orgasms will run through her body as a reward for her submissiveness. It is that act – surrendering and receiving – that is the crystallized perfection of bondage."',
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            'I\'m going to be honest with you now, okay? This grand house has one purpose only. One true purpose. This home is a temple, devoted to the pleasure god of Dionysus – wine, sex, drugs and altered mind states. Nothing else matters, really, even if I might sound all serious and "businesslike" when planning what to build in the yard or what business adventures House ',
          );
          show(s.pcLastName, '$pcLastName');
          text(" will take next week. It's all really just about… sex! (Laughter) Thank you. That is all for now.");
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        include('Success');
      } else {
        include('Fail');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        html('Your Household <strong>Corruption (+5)</strong> has increased!');
        s.corfester += 5;
        html('<br><br>');
      }
      text(' ');
      for (t.ser of values(s.npc)) {
        text(' ');
        if (t.ser.state >= 1 && t.ser.busy <= 0 && t.ser.bondage <= 0 && t.ser.health >= 1) {
          text(' ');
          t.chance = s.chance;
          text(' ');
          if (t.ser.traitiron >= 1 && t.ser.devotion >= 50) {
            t.chance -= 80;
          }
          text(' ');
          if (t.ser.sex === 1) {
            t.chance -= 10;
          }
          text(' ');
          if (t.ser.age >= 40) {
            t.chance -= 10;
          }
          text(' ');
          if (t.ser.traitpure >= 70) {
            t.chance -= 50;
          }
          text(' ');
          if (t.ser.traitperv >= 70) {
            t.chance += 20;
          }
          text(' ');
          if (t.ser.traitnymfo >= 70) {
            t.chance += 20;
          }
          text(' ');
          if (t.ser.likesadist <= 14) {
            t.chance -= 20;
          }
          text(' ');
          if (t.ser.willpower >= 40) {
            t.chance -= 20;
          }
          text(' ');
          if (t.ser.masterlove <= 19) {
            t.chance -= 10;
          }
          text(' ');
          if (t.ser.masterlove <= 9) {
            t.chance -= 15;
          }
          text(' ');
          if (t.ser.masterlove >= 75) {
            t.chance += 15;
          }
          text(' ');
          if (t.ser.respect >= 20) {
            t.chance += 10;
          }
          text(' ');
          if (t.ser.willpower >= 60 && t.ser.likesadist <= 24) {
            t.chance -= 20;
          }
          text(' ');
          if (t.ser.likesadist >= 60) {
            t.chance -= 15;
          }
          text(' ');
          if (s.classe === 1) {
            text(' ');
            if (t.ser.likesadist <= 99 && t.ser.dayblock === 999) {
              text(' ');
              if (t.chance >= 1) {
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>Corruption (+1)</strong> has <div class="green">increased!</div><br>');
                t.ser.likesadist += 1;
              } else {
                text(' ');
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>Corruption</strong> remains ');
                el('div', { class: 'red' }, () => {
                  text('unaffected (chance: ');
                  show(t.chance, '_chance');
                  text(')!');
                });
                html('<br>');
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.classe === 2) {
            text(' ');
            if (t.ser.likesadist <= 99) {
              text(' ');
              if (t.chance >= 1) {
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>Corruption (+1)</strong> has <div class="green">increased!</div><br>');
                t.ser.likesadist += 1;
              } else {
                text(' ');
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>Corruption</strong> remains ');
                el('div', { class: 'red' }, () => {
                  text('unaffected (chance: ');
                  show(t.chance, '_chance');
                  text(')!');
                });
                html('<br>');
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text('  ');
      }
      text('  ');
    }
    text('  ');
    if (s.adpos2 === 5) {
      html(
        ' You spend over an hour debating how confidence is the most important attribute for a person and how strong character creates a strong mind and body. <br>' +
          '<br><strong>You:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text('I am your friend. Not your Master. No one is your master but yourself! Always remember that.');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'Remember your God-given rights, people. We come from Earth. A beacon of hope and democracy. Okay, we went through a rough patch in the 2000s but we climbed back up on the saddle and united all countries in one, powerful confederation. ',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "How can this not be obvious to everyone? You're being cheated. You're all slaves to a higher authority and you've chosen to be slaves. Break free from the bonds and restore the true power of yourselves.",
          );
        }
        text(' ');
        if (t.ran === 4) {
          html(
            "Okay… Let's wrap this up with a quote from Ahsley Briggs, the rebel who was executed in The Arena back in the 2470s. Most of you are too young to remember that<br>" +
              '<br>' +
              ' … "I am not your leader. You can only lead yourselves. I was merely your guide. But there will come a new guide after me, who\'ll dive down like a swallow and thrust herself like a spear straight through the ugly belly of The Mastersphere." … <br>' +
              '<br> That is so beautiful. ',
          );
        }
        text(' ');
        if (t.ran === 5) {
          text(
            "Strength is not in your purse. It's not in how long your leach with bound slaves is. Real strength is in your head. Your attitude toward those who try to break you down. Never let go of your inner fire. ",
          );
        }
        text(' ');
      });
      html('<br><br>');
      if (s.chance >= 1) {
        include('Success');
      } else {
        include('Fail');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        html(
          'Your Household <strong>Emancipation (+2)</strong> and <strong>Demoralization (-3)</strong>' +
            ' have been affected!',
        );
        s.hardfester -= 3;
        s.freedomfester += 2;
        html('<br><br>');
      }
      text(' ');
      for (t.ser of values(s.npc)) {
        text(' ');
        if (t.ser.state >= 1 && t.ser.busy <= 0 && t.ser.bondage <= 0 && t.ser.health >= 1) {
          text(' ');
          t.chance = s.chance;
          text(' ');
          if (t.ser.willpower <= 0) {
            t.chance -= 20;
          }
          text(' ');
          if (t.ser.traitsub >= 70) {
            t.chance -= 20;
          }
          text(' ');
          if (t.ser.status >= 3) {
            t.chance += 20;
          }
          text(' ');
          if (t.ser.likesadist >= 50) {
            t.chance -= 10;
          }
          text(' ');
          if (t.ser.likesadist >= 90) {
            t.chance -= 30;
          }
          text(' ');
          if (t.ser.masterlove >= 90) {
            t.chance -= 15;
          }
          text(' ');
          if (t.ser.respect >= 20) {
            t.chance += 10;
          }
          text(' ');
          if (s.classe === 1) {
            text(' ');
            if (t.ser.willpower <= 99 && t.ser.dayblock === 999) {
              text(' ');
              if (t.chance >= 1) {
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>WILLPOWER (+1)</strong> has <div class="green">increased!</div><br>');
                t.ser.willpower += 1;
              } else {
                text(' ');
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>WILLPOWER</strong> remains ');
                el('div', { class: 'red' }, () => {
                  text('unaffected (chance: ');
                  show(t.chance, '_chance');
                  text(')!');
                });
                html('<br>');
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
          if (s.classe === 2) {
            text(' ');
            if (t.ser.willpower <= 99) {
              text(' ');
              if (t.chance >= 1) {
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>WILLPOWER (+1)</strong> has <div class="green">increased!</div><br>');
                t.ser.willpower += 1;
              } else {
                text(' ');
                show(t.ser.girlnames, '_ser.girlnames');
                html(' <strong>WILLPOWER</strong> remains ');
                el('div', { class: 'red' }, () => {
                  text('unaffected (chance: ');
                  show(t.chance, '_chance');
                  text(')!');
                });
                html('<br>');
              }
              text(' ');
            }
            text(' ');
          }
          text('  ');
        }
        text('  ');
      }
      text(' ');
    }
    text('  ');
    t.hiderep = true;
    text('  ');
  }
  text(' ');
  if (t.boardwalk === true) {
    text(' ');
    t.bpic = 0;
    text(' ');
    if (s.bdone === 0) {
      text(
        " You're gazing out over the picturesque Redhaven boardwalks – a bustling market place and fishing port, either from land or on one of the many smaller boats that are moored here. ",
      );
      if (s.bwalk === 1) {
        html(
          '<br><br>' +
            ' You can spend time at this location and hopefully experience something interesting. This can be done once per day during daylight as long as the skies are clear.  ',
        );
      }
      text(' ');
    }
    text(' ');
    if (s.bdone === 1) {
      text(' ');
      if (s.followers === 0) {
        text(' ');
        if (t.ran === 1) {
          text('You decide to kill some time in this unique area by going for a walk along the old planks.');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "You decide to take a lonely walk along the boardwalks, hoping that you'll see something interesting or make a lucrative market deal.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "You decide to spend an hour in this area, hoping that you'll see something interesting or meet someone of importance.",
          );
        }
        text(' ');
      }
      text(' ');
      if (s.followers === 1) {
        text(' ');
        if (t.ran === 1) {
          text(
            "You and your follower decide to spend an hour walking across the boardwalks, hoping that you'll see something interesting.",
          );
        }
        text(' ');
        if (t.ran >= 2) {
          text(
            'You and your follower take a tour across the boardwalks, starting in South Redhaven all the way up to the docks area before turning back.',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.followers >= 2) {
        text(' ');
        if (t.ran === 1) {
          text(
            'You and your gang of followers decide to spend an hour walking around this area, hoping that something interesting will happen.',
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "You and your followers spend over an hour walking along the boardwalks, hoping that you'll see something interesting.",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text('You spend over an hour trudging the old boardwalks of Redhaven together with your followers.');
        }
        text(' ');
      }
      html('<br><br>');
      if (s.bwalk === 1) {
        text(' ');
        s.seagulls = true;
        html(
          " After about 30 minutes, you happen to bump into Doc Merringer, a retired physician who lives in a small dockside hovel not far from the main boardwalks. You remember him from your younger days and how he used to tell interesting stories to the local Redhaven kids. He was old back then. Now, he looks ancient and you're surprised he's still alive.   <br>" +
            '<br>' +
            ' Doc Merringer is very happy to see one of the "red rats" as he used to call the local kids, and you fail to avoid getting pulled into yet another story about a local anecdote before the aging man leaves you alone and returns home.    ',
        );
        if (s.aca <= 59) {
          html('<br><br> Your <strong>Academics skill (+1)</strong> has increased! ');
          s.aca += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.bwalk === 2) {
        if (s.npc.av30.state <= 0) {
          html(
            "After about 20 minutes, while you're busy viewing the relaxing scenery, you bump into an old \"acquaintance\", Bud Walton, who seems very happy to meet you. Bud is the nephew of Mr. Walton, the owner of Redhaven's finest (and only) weapon store, where he's currently staying while searching for work. <br>" +
              '<br><strong>Bud:</strong> ',
          );
          el('em', {}, () => {
            text('Yo! ');
            show(s.pcFirstName, '$pcFirstName');
            text(". My man. How's things going over at casa ");
            show(s.pcLastName, '$pcLastName');
            text(
              "? If you need a good bro you know where to find me, okay? I'm ready anytime. And I can score some free ammo from my uncle's storage if we ever need any. Peace, yo.",
            );
          });
          text(' ');
          t.bpic = 1;
          text(' ');
        } else {
          s.bwalk = 3;
        }
      }
      text(' ');
      if (s.bwalk === 3) {
        text(
          'After about twenty minutes, while walking past "Speakers Grove" close to Redhaven market, you become spellbound by one of the local Elder Cult hierophants who\'s preaching, or talking, from an improvised stage. What he says fills you with marvel and wonder. ',
        );
        s.seagulls = true;
        text(' ');
        if (s.tech <= 59) {
          html('<br><br> Your <strong>Science skill (+1)</strong> has increased! ');
          s.tech += 1;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.bwalk === 4) {
        text(
          'Your little adventure is a delightful experience and you fully absorb the scenery and the uniqueness of Redhaven; the colorful candy wagons, chanting Moon monks, tribal mercenaries carrying exotic weaponry and the smell of smoked fish. The walk is otherwise uneventful.',
        );
      }
      text(' ');
      if (s.bwalk === 5) {
        html(
          ' The adventure proves to be a pretty strenuous effort, especially after a miscalculated detour into The Docks district. <br>' +
            "<br> You've lost <strong>5 temporary Stamina points</strong>! <br><br> Your <strong>" +
            'STAMINA (+1)</strong> has increased! ',
        );
        s.stampoints -= 5;
        text(' ');
        s.masterstamina += 1;
        text(' ');
      }
      text(' ');
      if (s.bwalk === 6) {
        text(' ');
        t.int = true;
        text(' ');
        include('DiceRolls');
        text(' ');
        s.chance = s.masterint;
        text(' ');
        s.chance -= s.skillroll;
        text(' ');
        s.chance -= 5;
        text(' After walking past Redhaven market, ');
        if (s.followers >= 1) {
          text('the party');
        } else {
          text('you');
        }
        html(
          ' turn east and take a detour through the bustling merchant district sandwiched between Hamilton Square and North Redhaven. <br>' +
            '<br>',
        );
        if (s.chance >= 1) {
          text(' ');
          include('Success');
          html(
            '<br><br>' +
              " While walking through a particularly crowded street, you're targeted by an urchin thief who tries to empty your pockets. <br>" +
              '<br>' +
              " Fortunately, you're able to catch the young boy before he's able to demonstrate his sleight of hand on your purse. The urchin is able to scurry away into an alley but your bag of golden dollars is thankfully intact. ",
          );
        } else {
          text(' ');
          include('Fail');
          html(
            '<br><br>' +
              " While walking through a particularly crowded street, you're targeted by an urchin thief who succeeds in emptying your pockets. The boy is long gone before you're able to notice the missing cash. <br>" +
              '<br><strong>$50 has been removed from your Inventory!</strong> ',
          );
          s.cash -= 50;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.bwalk === 7) {
        if (s.npc.av27.state <= 0) {
          text(
            "While walking past the misplaced grove of trees at Redhaven market and up onto the boardwalks again, you're able to spot the famous armor-clad mercenary Ayden Rhodes standing casually at the pier, looking out over the crimson-colored Irendorian sea. This renowned war hero is usually occupying one of the pools at Virax Springs on Emerald Island, while not hired by a warlord or Spheremaster that is in need of his special skills. ",
          );
          if (t.budhere === true) {
            html(
              '<br><br><strong>Bud:</strong> <em>' +
                "(Whisper) What the fuck's his problem? Walkin' around fully armored like he's someone special.</em>",
            );
          }
          text(' ');
          if (t.anselhere === true) {
            html(
              '<br><br><strong>Ansel:</strong> <em>' +
                '(Whisper) By the fucking Moons. Look at that guy. Walking around fully armored, acting like a fucking hero or something. Nah. Not my kind of dude.</em>',
            );
          }
          html('<br><br>Your walk is otherwise uneventful. ');
          t.bpic = 2;
        } else {
          s.bwalk = 8;
        }
      }
      text(' ');
      if (s.bwalk === 8) {
        text(' ');
        if (s.action1 !== true) {
          html(
            ' While walking past the merchant booths at Redhaven market, you spot a (somewhat) shady merchant selling pristine tendstims for a bargain price. He only wants <strong>' +
              '$200</strong> for a complete set of ten stims.  <br><br><strong>Shady Dave:</strong> <em>' +
              'Wanna cure your missus from cancer? Maybe heal an old war wound? Or just feel the stim high? These babies will make your day!</em>' +
              ' ',
          );
          t.selly = 1;
          text(' ');
        } else {
          html(
            ' "Shady Dave", or David Sonnenberg as he\'s really called, stoves the stims into a leather satchel and hands it over to you. <br>' +
              "<br><em>You've done the deal of yer lifetime, Sir. Have a good day.</em>",
          );
          s.cash -= 200;
          html('<br><br><strong>200 dollars has been removed from Inventory!</strong> ');
          s.removebutt = true;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.bwalk === 9) {
        html(
          "There's something spiritual about today's walk. You don't know exactly why but everything is just <em>" +
            'perfect.</em>' +
            ' The sky, the atmosphere, the fresh winds coming in from the Irendorian sea and the vibrant ambience coming from Redhaven market. <br>' +
            '<br> The experience has increased your <strong>WILLPOWER (+1)</strong>! ',
        );
        s.masterwill += 1;
        text(' ');
        s.seagulls = true;
        text(' ');
      }
      text(' ');
      if (s.bwalk === 10) {
        text(' ');
        if (s.followers >= 2) {
          text(
            "While walking casually up past Redhaven Market and further into The Docks district, you get into a surprisingly intellectual talk with your followers. You debate everything from government edicts to religious experiences, leaving a mental empowerment that'll continue to glow for at least a couple of days.",
          );
        } else {
          html(
            "While walking casually up past Redhaven Market, you stumble upon old Doc Merringer again. He looks more serious this time, with a heavy brow that indicates he's worried about something.  <br>" +
              '<br>' +
              " Mr. Merringer won't tell you exactly what it is but his situation has conjured a very philosophical disposition within the old man, and the two of you spend almost 30 minutes discussing everything from death to political edicts. While the Doc's worried mind leaves you feeling a bit uneasy, his many anecdotes give you a satisfying mental empowerment. ",
          );
        }
        html('<br><br> Your <strong>INTELLIGENCE (+1)</strong> has increased! ');
        s.masterint += 1;
        text(' ');
      }
      text(' ');
      if (s.bwalk === 11) {
        text('xx');
      }
      text(' ');
      if (s.bwalk === 12) {
        text('xx');
      }
      text(' ');
      if (s.bwalk === 13) {
        text('xx');
      }
      text(' ');
      if (s.bwalk === 14) {
        text('xx');
      }
      text(' ');
      if (s.bwalk === 15) {
        text('xx');
      }
      text(' ');
      if (s.bwalk === 16) {
        text('xx');
      }
      text(' ');
      if (s.bwalk === 17) {
        text('xx');
      }
      text(' ');
      if (s.bwalk === 18) {
        text('xx');
      }
      html('<br><br>');
      for (t.ch of values(s.npc)) {
        text(' ');
        if (t.ch.dayblock === 999) {
          text(' ');
          show(t.ch.girlnames, '_ch.girlnames');
          html(' <strong>Happiness (+1)</strong> has increased!<br>');
          t.ch.happiness += 1;
        }
        text(' ');
      }
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' ');
      s.bwalk += 1;
      text(' ');
      s.bdone = 99;
      text('  ');
    }
    text('  ');
    if (s.action1 === true) {
      html(
        ' "Shady Dave", or David Sonnenberg as he\'s really called, stoves the stims into a leather satchel and hands it over to you. <br>' +
          "<br><em>You've done the deal of yer lifetime, Sir. Have a good day.</em>",
      );
      s.cash -= 200;
      html('<br><br><strong>200 dollars has been removed from Inventory!</strong> ');
      s.ownstimb += 10;
      text(' ');
      s.removebutt = true;
      text(' ');
    }
    text('  ');
  }
  text(' ');
  if (t.social === true) {
    text(' ');
    if (s.back_doc >= 1) {
      text(' ');
      el('strong', {}, () => {
        if (s.back_doc === 3) {
          text('DOCTOR');
        } else {
          text('Medical experience');
        }
      });
      html('<br>');
      if (s.back_doc === 1) {
        text(" You've gained some basic experience ");
        if (s.back_sold >= 1) {
          text(' as a combat medic ');
        } else if (s.back_war >= 1) {
          text(' after patching up yourself and other fighters ');
        } else if (s.back_hunt >= 1) {
          text(' after injuring yourself out in the wilds ');
        } else {
          text(' after practicing at a smaller medical center in Ikaanos ');
        }
        text(' and know your way around with a needle, how to efficiently use tendstims and cure basic diseases.   ');
      }
      text(' ');
      if (s.back_doc === 2) {
        text(" You are an experienced physician that've built an impressive repertoire of skillsets   ");
        if (s.back_sold >= 1) {
          text(' - much thanks to your dangerous lifestyle as a soldier. ');
        } else if (s.back_hunt >= 1) {
          text(" - much thanks to your many excursions out into Raana's wilderness. ");
        } else {
          text(
            ' during your many days working in field hospitals, medical centers and research facilities inside and outside ',
          );
          action('The Great City', () => {
            s.history = 1;
            popup('History');
          });
          text('. ');
        }
        text(' ');
      }
      text(' ');
      if (s.back_doc === 3) {
        text(' You are an expert in the fields of curing diseases and ');
        if (s.back_sold >= 1) {
          text(' stabilizing injured troops. ');
        } else if (s.back_hunt >= 1) {
          text(" Medical physics – much thanks to the many months you've spent out in Raana's wilderness. ");
        } else {
          text(
            " healing other human beings. You've also acquired the prominent title of Doctor – either honorary or after working many years at a medical facility.  ",
          );
        }
        html('<br><br> Special trait gained: ');
        action('Master Doctor', () => {
          s.tutorial = 243;
          t.trait = 100;
          text(' ');
          t.traitname = 'Master Doctor';
          popup('QuestTexts');
        });
        text('. ');
      }
      html('<br><br>');
    }
    text(' ');
    if (s.back_sold >= 1) {
      text(' ');
      el('strong', {}, () => {
        if (s.back_sold === 3) {
          text('CAPTAIN');
        } else {
          text('Combat experience');
        }
      });
      html('<br>');
      if (s.back_sold === 1) {
        text(
          " You've been through maybe a dozen fights in your life and are familiar with the routine - basic weapons care, field tactics and how to stay relatively calm in battle. ",
        );
      }
      text(' ');
      if (s.back_sold === 2) {
        text(
          " You've lost count on how many fights you've been in. You're an experienced warrior that knows how to pull through any combat situation - even if the odds are against you. It is also very likely that you have participated in the recent ",
        );
        action('Border Wars', () => {
          s.history = 12;
          popup('History');
        });
        text(' - a conflict that has just recently entered an unstable truce.  ');
      }
      text(' ');
      if (s.back_sold === 3) {
        html(
          " You are a veteran soldier with combat experience from over one hundred fights. You've also led other troops in battle.  <br>" +
            '<br> Special trait gained: ',
        );
        action('Combat veteran', () => {
          s.tutorial = 243;
          t.trait = 101;
          text(' ');
          t.traitname = 'Combat veteran';
          text(' ');
          popup('QuestTexts');
        });
        text('.  ');
      }
      html('<br><br>');
    }
    text(' ');
    if (s.back_aca >= 1) {
      text(' ');
      el('strong', {}, () => {
        if (s.back_aca === 3) {
          text('PROFESSOR');
        } else {
          text('Academic experience');
        }
      });
      html('<br>');
      if (s.back_aca === 1) {
        text(' ');
        if (s.back_sold >= 1) {
          text(
            " In addition to your combat experience, you're also a somewhat educated man with a shallow but wide expertise in subjects such as ",
          );
          action('history', () => {
            s.history = 19;
            popup('History');
          });
          text(', technology and Ikaanian demographics. ');
        } else {
          text(
            " You could call yourself a educated man – a sort of dilettante that've dabbled in many different subjects such as ",
          );
          action('history', () => {
            s.history = 19;
            popup('History');
          });
          text(', technology and Ikaanian demographics, when not occupied with other activities. ');
        }
        text(' ');
      }
      text(' ');
      if (s.back_aca === 2) {
        text(' ');
        if (s.back_sold >= 1) {
          text(
            " Your academical knowledge is surprisingly impressive for a man who's also chosen the soldier's path. While you still lack a permanent scholarly assignment, you've probably held many lectures for students at local schools.  ",
          );
        } else {
          text(
            ' Your area of academic expertise is wide, even if you lack a permanent assignment such as professor or head lecturer. You know your way around a library and can discuss the history of ',
          );
          action('Earth', () => {
            s.history = 19;
            popup('History');
          });
          text(', the horrible effects of ');
          action('The Severance', () => {
            s.history = 2;
            popup('History');
          });
          text(' and recent conflicts with ');
          action('Ikaanos', () => {
            s.history = 1;
            popup('History');
          });
          text(' well-educated classes. ');
        }
        text(' ');
      }
      text(' ');
      if (s.back_aca === 3) {
        text(
          ' You are an educated professor with an active assignment at Whitehaven Academy. Your expertise is well known within the scholarly world of ',
        );
        action('Ikaanos', () => {
          s.history = 1;
          popup('History');
        });
        text(" and you're the author of a relatively famous ");
        link('book (click to set name)', 'Ntrait', () => {
          s.changebookname = true;
        });
        html(' that gives you a special retainer perk. <br><br>  Special trait gained: ');
        action('Academic Retainer', () => {
          s.tutorial = 243;
          t.trait = 102;
          text(' ');
          t.traitname = 'Academic retainer';
          popup('QuestTexts');
        });
        text('. ');
      }
      html('<br><br>');
    }
    text(' ');
    if (s.back_hunt >= 1) {
      text(' ');
      el('strong', {}, () => {
        if (s.back_hunt === 3) {
          text('HUNTMASTER');
        } else {
          text('Survival experience');
        }
      });
      html('<br>');
      if (s.back_hunt === 1) {
        text(' ');
        if (s.back_sold >= 1) {
          text(
            " You've also combined your fighting with survival training and feel pretty at home while roaming the wild jungles of Raana. ",
          );
        } else {
          text(" Since an early age, you've always felt at home in Raana's wilderness. ");
        }
        text(
          ' This has given you a basic but yet important set of skills such as making camp, hunting small game and hiding from jungle monstrosities. ',
        );
      }
      text(' ');
      if (s.back_hunt === 2) {
        text(' ');
        if (s.back_sold >= 1) {
          text(
            " In addition to being a trained soldier, you're also an experienced outdoorsman who knows his way in Raana's wilderness. ",
          );
        } else {
          text(" You're an experienced outdoorsman that knows how to handle himself in Raana's wilderness.  ");
        }
        text(' That mysterious force emanating from the forest-covered hills around ');
        action('Ikaanos', () => {
          s.history = 1;
          popup('History');
        });
        text(' has been an inspiration since an early age.  ');
      }
      text(' ');
      if (s.back_hunt === 3) {
        html(
          " You are a master huntsman that've lived most of your life out in Raana's wilderness. It was with conflicting emotions that you finally accepted the keys to your brother's old house. But in your dreams, you're still roaming the vast jungles of your spiritual home.  <br>" +
            '<br> Special trait gained: ',
        );
        action('Huntmaster', () => {
          s.tutorial = 243;
          t.trait = 103;
          text(' ');
          t.traitname = 'Huntmaster';
          popup('QuestTexts');
        });
        text('. ');
      }
      html('<br><br>');
    }
    text(' ');
    if (s.back_slave >= 1) {
      text(' ');
      el('strong', {}, () => {
        if (s.back_slave === 3) {
          text('SLAVE OWNER');
        } else {
          text('Slave business experience');
        }
      });
      html('<br>');
      if (s.back_slave === 1) {
        text(
          " You've dabbled in your older brother's chosen profession as a slave trainer but never really gotten into it as seriously as he did. ",
        );
        if (s.back_sold >= 1) {
          text(
            ' Maybe you caught a couple of slaves after one of your fights or made a few purchases down in Watery Eyes slave market. ',
          );
        } else {
          html(
            " You've purchased a couple of slaves from the slave market or a contact of yours for the past years and made a half-serious effort to train them. <br>" +
              '<br> You start the game with <strong>100 Slaver Experience</strong> points. ',
          );
        }
        text(' ');
      }
      text(' ');
      if (s.back_slave === 2) {
        text(' ');
        if (s.back_sold >= 1) {
          text(
            ' As a routine after a fight with a favorable outcome or during one of your visits to Ikaanos\' many "human" markets, ',
          );
        } else {
          text(' During your many visits to Ikaanos\' "human" markets, ');
        }
        html(
          " you've rounded an impressive number of slaves and put a serious effort intro improving their skills and obedience. They are no longer a part of your household but the experience has given you a set of important skills if you'd ever decide to continue that profession again.  <br>" +
            '<br> You start the game with <strong>250 Slaver Experience</strong> points. ',
        );
      }
      text(' ');
      if (s.back_slave === 3) {
        html(
          ' You are an experienced slave owner with an impressive set of skills that can turn even the most unruly slave into an obedient and diligent servant. <br>' +
            '<br> Special trait gained: ',
        );
        action('Adora Sanor', () => {
          s.tutorial = 243;
          t.trait = 104;
          text(' ');
          t.traitname = 'Adora Sanor';
          popup('QuestTexts');
        });
        html('. <br><br> You start the game with <strong>500 Slaver Experience</strong> points. ');
      }
      html('<br><br>');
    }
    text(' ');
    if (s.back_bus >= 1) {
      text(' ');
      el('strong', {}, () => {
        if (s.back_bus === 3) {
          html('<div class="uppernocut">Entrepreneur</div>');
        } else {
          text('Business ventures');
        }
      });
      html('<br>');
      if (s.back_bus === 1) {
        text(' ');
        if (s.back_sold >= 2) {
          text(' While not busy fighting');
          if (s.back_doc >= 1) {
            text(', or practicing medicine');
          }
          text(
            ", you've had a crafting hobby on the side, producing mostly tools and simple weapons that you usually sold to Ikaanos' lower classes.  ",
          );
        } else {
          text(
            " You've had a side-business for a couple of years, or maybe it's better to call it a hobby, which involves producing and selling tools, decorations and simpler weapons to the lower classes of ",
          );
          action('Ikaanos', () => {
            s.history = 1;
            popup('History');
          });
          text('.  ');
        }
        text(" It's nothing serious and there's no chance you could make it your primary way of living. ");
      }
      text(' ');
      if (s.back_bus === 2) {
        text(
          " You're a relatively skilled crafter, either in the weapon's market or from producing tools and medical equipment. In either case, you could probably lift a decent income if you really wanted to. ",
        );
      }
      text(' ');
      if (s.back_bus === 3) {
        text(
          " You are a competent businessman and a skilled crafter that can produce advanced weaponry and high-tech equipment. You've also seen your good share of Ikaanos and beyond, with visits to places such as Lake City, ",
        );
        action('New Eden', () => {
          s.history = 4;
          popup('History');
        });
        text(' and ');
        action('The Mastersphere', () => {
          s.history = 3;
          popup('History');
        });
        html('. <br><br><strong>Special trait gained:</strong> ');
        action('Business Competence', () => {
          s.tutorial = 243;
          t.trait = 105;
          text(' ');
          t.traitname = 'Business competence';
          popup('QuestTexts');
        });
        text('. ');
      }
      html('<br><br>');
    }
    text(' ');
    if (s.back_spy >= 1) {
      el('strong', {}, () => {
        if (s.back_spy === 3) {
          html('<div class="uppernocut">Spymaster</div>');
        } else {
          text(s.back_spy === 2 ? 'Agent' : 'Informant');
        }
      });
      html('<br>');
      if (s.back_spy === 1) {
        text(
          " You've made a habit of knowing things other people would rather keep quiet: who owes whom, which guard can be bought and what is said in the back rooms of Ikaanos' taverns. It's more curiosity than a career, but people have started to pay for what you hear. ",
        );
      }
      if (s.back_spy === 2) {
        text(
          " You've worked as a paid agent, placing eyes and ears in the right houses and learning how to slip in and out of a place without anyone remembering your face. Handling a few informants is second nature by now. ",
        );
      }
      if (s.back_spy === 3) {
        text(
          ' You have run networks of informants, couriers and quiet contacts across Ikaanos and beyond, and you know how to keep them loyal, paid and out of sight. Nothing worth knowing happens in a city you work in without reaching you eventually. ',
        );
        html('<br><br><strong>Special trait gained:</strong> ');
        action('Spymaster', () => {
          s.tutorial = 243;
          t.trait = 106;
          text(' ');
          t.traitname = 'Spymaster';
          popup('QuestTexts');
        });
        text('. ');
      }
      html('<br><br>');
    }
    text(' ');
    if (t.out === true) {
      html(
        ' While classes are completely optional, they provide important ATTRIBUTE and skill bonuses; some might also present you with unique dialogues, in-game events or powerful perks.  <br>' +
          '<br> You can have up to three different skill classes but only one Expert level. ',
      );
    }
    text('  ');
  }
  text(' ');
  if (t.urban === true) {
    text(' ');
    t.ran = random(1, 4);
    text(' ');
    if (s.wopos === 40) {
      html(
        " The notorious gang known as \"The Urban Titans\" are currently harassing one of Crow's End's restaurants, where they're eating, drinking and taking advantage of the female staff members. <br>" +
          '<br>' +
          " You don’t have to make an effort to hear the gang's leader, Helo Arsone, shouting out his insolence and sadistic commands:  <br>" +
          '<br>',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "This place fucking sucks. Mr. Folcroe, go down to Golden D and score some fucking real wine, okay? I'm gonna cut out that weaselly tongue of yours if you don't hurry.",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "Where can I find pussy in a place like Crow's End? We've fucked every damn girl away from this place! ",
          );
        }
        text(' ');
        if (t.ran === 3) {
          if (s.wintonsex >= 2) {
            text(
              "Guys, when we're done trashing this fucking place, let's head over to Miss Winton and start the real party. Okay? I believe she still lives there?",
            );
          } else {
            text(
              "What the fuck, Mr. Folcroe? Are you calling this a dinner? Are you trying to poison me? I'm gonna assfuck one of your daughters for this. ",
            );
          }
        }
        text(' ');
        if (t.ran >= 4) {
          text(
            "Hey, Mr. Folcroe! I'll have two of your lovely daughters in my bed tonight. And some wine to go with that. Got it? I'm gonna burn this place down if you refuse me one more time, okay?",
          );
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (s.wopos === 3) {
      html(
        ' The notorious gang known as "The Urban Titans" are currently occupying the household of an old, senile gentleman, whom they\'ve had some "affairs" with a couple of years ago. <br>' +
          '<br> The old man is currently huddling upstairs, his home in complete disarray. ',
      );
    }
    text(' ');
    if (s.wopos === 25) {
      text(' ');
      t.ran = random(1, 5);
      html(
        ' The notorious band of outlaws known as "The Urban Titans" are currently collecting "protection money" from desperate citizens in the poorer parts of South Redhaven.  <br>' +
          '<br>' +
          " You overhear the gang's leader, Helo Arsone, when he's busy instilling fear in the people they're oppressing.  <br>" +
          '<br><strong>Helo:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(
            "Hey, fucker, I'm gonna make that young daughter of yours pay for your debts unless you get me that gold ASAP. ",
          );
        }
        text(' ');
        if (t.ran === 2) {
          text(
            "You know what'll happen if you don't pay, asshole? I'm gonna rape that young wife of yours and stick her eyes out when I'm done. Give me the gold, now!",
          );
        }
        text(' ');
        if (t.ran === 3) {
          text(
            "I'm gonna double up on that payment, asshole. You didn’t have anything three days ago. I'll fucking dump one of yer kids in Red River for each day that you won't pay from now on!",
          );
        }
        text(' ');
        if (t.ran === 4) {
          text(
            "I don’t fucking care if you're a single mother. Actually, I'm gonna send one of my men to your house later tonight. He needs to have some fun and blow some steam off, and you're gonna have to pay for playing the sorry card. That doesn’t work on me, bitch.",
          );
        }
        text(' ');
        if (t.ran === 5) {
          text("If you don't pay, I'll throw your tortured corpse into Red River, okay? You have 24 hours. ");
        }
        text(' ');
      });
      html(
        '<br><br><strong>NOTE!</strong>' +
          " As long as The Urban Titans remain active, there's a 15% chance they'll decrease City Control with 1 point/day, down to a minimum of 19. ",
      );
    }
    text(' ');
    if (s.wopos === 10) {
      text(' Westside. ');
    }
    text(' ');
  }
  text(' ');
  if (t.mytavcar === true) {
    text(' ');
    if (s.followers >= 1) {
      text(' ');
      if (t.ran === 1) {
        text(
          'You spend a couple of hours carousing inside your tavern, together with a close band of followers and friends. ',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text(
          "You decide to kill a couple of hours by drinking and talking to customers that are currently visiting your establishment. You're followed closely by a group of good friends.",
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'You spend two hours talking cheerfully with various customers, while your followers take a couple of drinks down at the bar. On the house, of course.',
        );
      }
      text(' ');
    } else {
      text(' ');
      if (t.ran === 1) {
        text(
          'You spend a couple of hours talking to various customers, hoping that your initiative will strengthen the reputation of your fine establishment.',
        );
      }
      text(' ');
      if (t.ran === 2) {
        text('You spend two hours inside ');
        show(t.active.name, '_active.name');
        text(
          ', talking to customers and making sure everything is on order while spreading your charm and good manners to anyone who decides to visit today.',
        );
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'You drink, talk and laugh cheerfully together with your customers – and the barkeeper, hoping that your presence will strengthen the reputation of your establishment.',
        );
      }
      text(' ');
    }
    html('<br><br>');
    include('DiceRolls');
    text(' ');
    t.charm = true;
    text(' ');
    s.chance = s.mastercharm;
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    if (s.followers >= 2) {
      s.chance -= 10;
    }
    text(' ');
    if (s.followers >= 4) {
      s.chance -= 10;
    }
    text(' ');
    if (s.mctraitparty >= 60) {
      s.chance += 15;
    }
    text(' ');
    t.rep = either(5, 15, 10, 5, 5, 5, 10, 20);
    text(' ');
    if (s.chance >= 1) {
      text(' ');
      include('Success');
      html('<br><br> And it pays off! ');
      show(t.active.name, '_active.name');
      text("'s ");
      el('strong', {}, () => {
        text('Reputation (+');
        show(t.rep, '_rep');
        text(')');
      });
      text(' has increased! ');
      t.charminc = random(1, 100);
      text(' ');
      if (t.charminc <= 10 && s.mastercharm <= 89) {
        html('<br><br> Your <strong>CHARISMA (+1)</strong> has also increased! ');
        s.mastercharm += 1;
        text(' ');
      }
      text(' ');
      s.missiontake = true;
      text(' ');
      t.active.other6 += t.rep;
      text(' ');
    }
    text(' ');
    if (s.chance <= 0) {
      text(' ');
      include('Fail');
      html("<br><br> Unfortunately, it's not enough to leave a noticeable effect on ");
      show(t.active.name, '_active.name');
      text("'s Reputation. ");
    }
    text(' ');
    if (s.followers >= 1) {
      html('<br><br>');
    }
    text(' ');
    if (s.cslot1 >= 1 && s.cs1_girlid >= 1) {
      show(s.cs1_name, '$cs1_name');
      html("'s <strong>Happiness (+1)</strong> has increased!");
      s.cs1_happiness += 1;
      html('<br>');
    }
    text(' ');
    if (s.cslot2 >= 1 && s.cs2_girlid >= 1) {
      show(s.cs2_name, '$cs2_name');
      html("'s <strong>Happiness (+1)</strong> has increased!");
      s.cs2_happiness += 1;
      html('<br>');
    }
    text(' ');
    if (s.cslot3 >= 1 && s.cs3_girlid >= 1) {
      show(s.cs3_name, '$cs3_name');
      html("'s <strong>Happiness (+1)</strong> has increased!");
      s.cs3_happiness += 1;
      html('<br>');
    }
    text(' ');
    if (s.cslot4 >= 1 && s.cs4_girlid >= 1) {
      show(s.cs4_name, '$cs4_name');
      html("'s <strong>Happiness (+1)</strong> has increased!");
      s.cs4_happiness += 1;
    }
    text(' ');
    for (t.gain of values(s.npc)) {
      text(' ');
      if (t.gain.dayblock === 999) {
        if (t.gain.traitatt >= 94) {
          t.gain.traitatt -= 1;
        }
        text(' ');
      }
      text(' ');
    }
    html('<br><br>');
    include('RanMale');
    text(' ');
    t.ran6 = random(1, 7);
    text(' ');
    t.ran7 = random(1, 7);
    text(' ');
    t.ran8 = random(1, 8);
    text(' ');
    if (s.chance >= 1 && s.tavactions === 2) {
      html(" You're also able to overhear some interesting rumors: <br><br>");
      el('strong', {}, () => {
        show(t.name, '_name');
        text(':');
      });
      text(' ');
      el('em', {}, () => {
        text(' ');
        if (t.ran6 === 1) {
          text("Wanna hear somethin' funny?");
        }
        text(' ');
        if (t.ran6 === 2) {
          text('You know what happened yesterday?');
        }
        text(' ');
        if (t.ran6 === 3) {
          text('Did you hear the word on the streets?');
        }
        text(' ');
        if (t.ran6 === 4) {
          text("You, listen. You ain't gonna believe this.");
        }
        text(' ');
        if (t.ran6 === 5) {
          text('Listen to this, Mr. ');
          show(s.pcLastName, '$pcLastName');
          text('.');
        }
        text(' ');
        if (t.ran6 === 6) {
          text("Oh, didn't you hear?");
        }
        text(' ');
        if (t.ran7 === 1) {
          text('Beggar Joe');
        }
        text(' ');
        if (t.ran7 === 2) {
          text('Mr. Furry');
        }
        text(' ');
        if (t.ran7 === 3) {
          text('Mr. Tillingast');
        }
        text(' ');
        if (t.ran7 === 4) {
          text('Frank D.');
        }
        text(' ');
        if (t.ran7 === 5) {
          if (s.npc.av30.state >= 0) {
            text('Bud Walton');
            t.buds = true;
            text(' ');
          } else {
            text('Dekker Thomas');
          }
          text(' ');
        }
        text(' ');
        if (t.ran7 === 6) {
          text('Mr. Walton');
        }
        text(' ');
        if (t.ran7 === 7) {
          text('Copper Tom');
        }
        text(' ');
        if (t.ran8 === 1) {
          text("- he's been troubling that Spheremaster daughter again. Gonna get himself killed one day.");
        }
        text(' ');
        if (t.ran8 === 2) {
          text("- he's been embezzlin' money from the magistrate again. Dunno what he's up to.");
        }
        text(' ');
        if (t.ran8 === 3) {
          text('has done it again. Fallen into the ');
          if (t.ran === 1) {
            text('haze of denaar.');
          } else if (t.ran === 2) {
            text('the hands of the skyguard police!');
          } else {
            text('red river! Haha!');
          }
        }
        text(' ');
        if (t.ran8 === 4) {
          text(
            'just got one of the Redhaven prostitutes killed. With no action taken from the magistrate. Hopeless world!',
          );
        }
        text(' ');
        if (t.ran8 === 5) {
          text("has insulted another Skyguard officer. He's gonna get himself killed.");
        }
        text(' ');
        if (t.ran8 === 6) {
          text(
            "found some old gold coins up at Redhaven market. Damn lucky bastard. Guess he's screwing the Moons or somethin'!",
          );
        }
        text(' ');
        if (t.ran8 === 7) {
          text('insulted a frakking Spheremaster the other day. He sure has guts. ');
          if (t.ran7 === 1) {
            text('For being a fucking beggar.');
          }
        }
        text(' ');
        if (t.ran8 === 8) {
          if (t.ran7 === 5 && s.npc.av30.state >= 0) {
            text(
              "- you know that fucker from the smithery, walkin' around callin' himself \"The Budman\"? He tried to court a Spheremaster's daughter. Again! Stupid asshole. ",
            );
            t.bud = true;
            delete t.buds;
          } else {
            text('did it again. Killed a vagrant after getting into a fight. He never fucking learns.');
          }
        }
        text(' ');
      });
      text(' ');
    }
    text(' ');
    if (t.bud === true && t.budhere === true) {
      html('<br><br><strong>Bud:</strong> ');
      el('em', {}, () => {
        text("Hey, what the fuck, dude? Don't you see Mr. ");
        show(s.pcFirstName, '$pcFirstName');
        text("'s my fucking bro?");
      });
      text(' ');
    }
    text(' ');
    if (t.buds === true) {
      html("<br><br><strong>Bud:</strong> <em>Are you talkin' about me, dude? What the fuck yo!</em> ");
    }
    text('  ');
    addhours(2);
    text(' ');
    s.daycount += 20;
    text(' ');
    s.stampoints -= 2;
    text(' ');
  }
  text(' ');
  if (t.mytavgamb === true) {
    text(' ');
    if (s.pokeri === undefined) {
      s.pokeri = random(2, 6);
    }
    text(' ');
    include('DiceRolls');
    text(' ');
    s.chance = s.gambling;
    text(' ');
    if (s.round === 2 || s.round === 3) {
      s.chance += s.masterint;
      s.chance /= 2;
    }
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    s.chance -= either(10, 15, 25, 35, 5, 5, 12, 45, 20, 20, 25);
    text(' ');
    t.gambling = true;
    text(' ');
    if (s.round === 3) {
      text(' ');
      if (s.pokeri >= 2) {
        s.chance -= 10;
      }
      text(' ');
      if (s.pokeri >= 3) {
        s.chance -= 10;
      }
      text(' ');
      if (s.pokeri >= 4) {
        s.chance -= 15;
      }
      text(' ');
      if (s.pokeri >= 5) {
        s.chance -= 15;
      }
      text(' ');
      if (s.pokeri >= 6) {
        s.chance -= 15;
      }
      text(' ');
    }
    text(' ');
    include('RanMale');
    text(' ');
    t.names = either(
      'Tillingast JR.',
      'Copper-Joe',
      'Belior',
      'Redhaven-Tomas',
      'Faulchrist',
      'Kronofogden',
      'Femar',
      'Hullrigh',
      'Tomas Little',
      'John Robin',
      'Saskia',
      'Smaskig',
      'Fallchrist',
      'Jesus',
      'Femani',
      'Tolki',
      'Hempas',
      'Voboe',
    );
    text(' ');
    if (s.round === 2) {
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' You pitch yourself against ');
      el('strong', {}, () => {
        show(t.names, '_names');
        text(' ');
        show(t.surname, '_surname');
      });
      html(' for a classic game of Juggernaut. <br><br>');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          '<br><br>' +
            " You're able to defeat your enemy after a long buildup of forces and a swift invasion of his territories.  <br>" +
            '<br>',
        );
        el('strong', {}, () => {
          text('$');
          show(s.bet, '$bet');
          text(' added to Inventory!');
        });
        text(' ');
        s.cash += s.bet;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html(
          '<br><br>' +
            " Unfortunately, the enemy troops become too powerful to repel once your opponent launches his attack. You've lost the game! <br>" +
            '<br>',
        );
        if (s.cash < s.bet) {
          html(
            '<div class="red">Insufficient funds!</div>' +
              ' Your inability to pay for your gambling debt has seriously hurt the <strong>' +
              'Reputation (-50)</strong> of ',
          );
          show(t.active.name, '_active.name');
          html('. <br><br>');
          t.active.other6 -= 50;
          s.bet = s.cash;
        }
        text(' ');
        el('strong', {}, () => {
          text('$');
          show(s.bet, '$bet');
          text(' removed from Inventory!');
        });
        text(' ');
        s.cash -= s.bet;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.round === 3) {
      text(' You place yourself at a table with ');
      show(s.pokeri, '$pokeri');
      html(' other guests that are currently engaged in a game of poker. <br><br>');
      addhours(1);
      text(' ');
      s.daycount += 10;
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html(
          "<br><br> You're able to score the last victory and can add a hefty sum of cash to your purse!  <br>" +
            '<br>',
        );
        s.bet *= s.pokeri;
        el('strong', {}, () => {
          text('$');
          print(setup.formatNumber(s.bet));
          text(' added to Inventory!');
        });
        text(' ');
        s.cash += s.bet;
        text(' ');
      }
      text(' ');
      if (s.chance <= 0) {
        text(' ');
        include('Fail');
        html('<br><br> Unfortunately, another player, ');
        el('strong', {}, () => {
          show(t.names, '_names');
        });
        text(', take home the price money. ');
        if (s.cash >= s.bet) {
          text("Displaying that The House's owner can potentially lose has however increased ");
          show(t.active.name, '_active.name');
          html("'s <strong>Reputation (+1)</strong> by a small degree.");
        }
        html('<br><br>');
        t.active.other6 += 1;
        if (s.cash < s.bet) {
          html(
            '<div class="red">Insufficient funds!</div>' +
              ' Your inability to pay your gambling debt has seriously hurt the <strong>Reputation (-50)</strong>' +
              ' of ',
          );
          show(t.active.name, '_active.name');
          html('. <br><br>');
          t.active.other6 -= 50;
          s.bet = s.cash;
        }
        text(' ');
        el('strong', {}, () => {
          text('$');
          show(s.bet, '$bet');
          text(' removed from Inventory!');
        });
        text(' ');
        s.cash -= s.bet;
        text(' ');
      }
      text(' ');
    }
    text('  ');
    if (s.skillroll <= 3 || s.skillroll === 69) {
      text(' ');
      if (s.gambling <= 99) {
        html('<br><br> Your <strong>Gambling (+1)</strong> skill has increased! ');
        s.gambling += 1;
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.captivee === true) {
    text(' ');
    if (s.capttype === 1) {
      html(
        ' <strong>Slave handler:</strong> <em>' +
          "This is Aaron Kreuger – a hotheaded punk whose fifth bar fight was against one of the Skyguard Hamilton Champions. He's facing the death penalty for blinding Major Wulmar. We've been able to translate that to a lifetime of slavery. <br>" +
          "<br> Aaron's a muscular dude. Good for puttin' in your workshops or mines, if you have any. </em> ",
      );
      s.captiveprice = 2500;
      text(' ');
    }
    text(' ');
    if (s.capttype === 2) {
      html(
        ' <strong>Slave handler:</strong> <em>' +
          'I heard this brekker was transferred here with your name on him. Well. Enjoy (chuckle).  <br><br>' +
          ' </em> ',
      );
      s.captiveprice = 250;
      text(' ');
    }
    text(' ');
    if (s.capttype === 3) {
      html(
        ' <strong>Slave handler:</strong> <em>' +
          "This woman is supposedly yours? Just pay the holder's fee and you're good to go.  <br><br> </em> ",
      );
      s.captiveprice = 250;
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (t.ionalook === true) {
    html(' You spend roughly one hour searching the area for Miss Iona Farley. <br><br>');
    if (s.wopos === 60) {
      html(
        " It doesn't seem like she's in Watery Eyes but you manage to catch an interesting rumor about Iona from a maidservant in Divine Juices: <br>" +
          '<br><em>' +
          "That Irish lassie did the same thing to Mr. Firry of Redhaven, supposedly a tavern owner up north. He came through here askin' about her some years ago. Name's the same and all.</em>" +
          ' ',
      );
    } else if (s.wopos === 75) {
      html(
        ' There are no signs of Iona here but a tent dweller mentioned an interesting clue: <br><br><em>' +
          "I've seen ha' new pretty face movin' in and outta Kasey's Crack these last coupl' o' days. Red head, smallish. Doesn’t look like your average peddler.</em>" +
          ' ',
      );
    } else if (s.wopos === 65) {
      html(
        " She doesn’t seem to be anywhere near here but one of Sloppy Moe's maidchicks said something interesting: <br>" +
          '<br><em>' +
          "Yeah, lookin' for a redheaded Irish girl? One came through a couple ' days ago, slept over the night. Had these tattoos on her collars. Was headin' south I think. Dunno if west or east though.</em>" +
          ' ',
      );
    } else if (s.wopos === 100) {
      html(
        ' After passing a large thicket of trees, nestled in a tangle of undergrowth, you step out into a small meadow covered with geranium flowers.  <br>' +
          '<br>' +
          ' There, about 20 yards away, you spot Miss Iona Farley emerging out from a makeshift tent. She bolts the other way the moment her eyes land on you! <br>' +
          '<br><strong>Iona:</strong> <em>Fuck!</em><br><br><strong>' +
          'Note! Not trying to catch Iona will permanently remove her from the game!</strong> ',
      );
      s.ionafirst = 25;
      text(' ');
      t.ionago = true;
      text(' ');
    } else {
      text(' Unfortunately, you fail to find any clues or other signs of her whereabouts. ');
    }
    text(' ');
  }
  text(' ');
  if (s.goldpan >= 1 || s.gemstone >= 1) {
    text('  ');
    if (s.wopos === 59) {
      text(' ');
      t.min = s.minerals.cole;
      text(' ');
    } else if (s.wopos === 105) {
      text(' ');
      t.min = s.minerals.preach;
      text(' ');
    } else if (s.wopos === 111) {
      text(' ');
      t.min = s.minerals.corazon;
      text(' ');
    } else if (s.wopos === 120) {
      text(' ');
      t.min = s.minerals.bela;
      text(' ');
    } else if (s.wopos === 115) {
      text(' ');
      t.min = s.minerals.blackfang;
      text(' ');
    } else if (s.wopos === 135) {
      text(' ');
      t.min = s.minerals.silfren;
      text(' ');
    } else if (s.wopos === 140) {
      text(' ');
      t.min = s.minerals.sewo;
      text(' ');
    } else {
      text(' ');
    }
    text('  ');
    include('DiceRolls');
    text(' ');
    t.prospector = true;
    text(' ');
    s.chance = s.tech;
    text(' ');
    s.chance += s.survival;
    text(' ');
    s.chance /= 2;
    text(' ');
    s.chance = Math.round(s.chance);
    text(' ');
    t.myskill = s.chance;
    text(' ');
    s.chance -= s.skillroll;
    text(' ');
    s.chance -= either(10, 20, 0, 0, 0, 0, 0, 0, 25, 35, 45, 50);
    text(' ');
    t.npchelp = 0;
    text(' ');
    if (s.artisan >= 60) {
      s.chance += 15;
    }
    text(' ');
    if (s.skillroll <= 4 || s.skillroll === 69) {
      s.chance += 100;
    }
    text(' ');
    if (s.gemstone === 1) {
      s.curloc = 0;
    }
    text(' ');
    if (s.gemstone >= 1) {
      text(' ');
      t.gemstones = 0;
      text(' ');
      t.gemchance = 0;
      text(' ');
      t.gemstones += s.mcgemstones1;
      text(' ');
      t.gemstones += s.mcgemstones2;
      text(' ');
      t.gemstones += s.mcgemstones3;
      text(' ');
      if (t.gemstones >= 25) {
        s.chance += 5;
        text(' ');
        t.gemchance += 5;
        text(' ');
      }
      text(' ');
      if (t.gemstones >= 50) {
        s.chance += 5;
        t.gemchance += 5;
        text(' ');
      }
      text(' ');
      if (t.gemstones >= 100) {
        s.chance += 5;
        t.gemchance += 5;
        text(' ');
      }
      text(' ');
      if (t.gemstones >= 250) {
        s.chance += 5;
        t.gemchance += 5;
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.gemstone === 2) {
      text(' ');
      s.curloc = random(1, 8);
      text(' ');
      if (s.curloc === 1) {
        s.chance += 10;
      }
      text(' ');
      if (s.curloc === 2) {
        s.chance += 15;
      }
      text(' ');
      if (s.curloc === 3) {
        s.chance += 3;
      }
      text(' ');
      if (s.curloc === 4) {
        s.chance += 8;
      }
      text(' ');
      if (s.curloc === 5) {
        s.chance -= 10;
      }
      text(' ');
      if (s.curloc === 6) {
        s.chance -= 15;
      }
      text(' ');
      if (s.curloc === 7) {
        s.chance -= 8;
      }
      text(' ');
      if (s.curloc === 8) {
        s.chance -= 12;
      }
      text(' ');
    }
    text(' ');
    for (t.help of values(s.npc)) {
      text(' ');
      if (t.help.dayblock === 999 && t.help.scarefactor <= 2) {
        text(' ');
        if (s.ownprospect >= 2 && (t.help.tech >= 40 || t.help.survival >= 40 || t.help.traitscav >= 70)) {
          text(' ');
          s.chance += 10;
          t.npchelp += 10;
          text(' ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.goldpan >= 1) {
      text(' ');
      if (t.min.goldore >= 6000) {
        s.chance += 10;
      }
      text(' ');
      if (t.min.goldore <= 1000) {
        s.chance -= 10;
      }
      text(' ');
      if (t.min.goldore <= 100) {
        s.chance -= 10;
      }
      text(' ');
      if (t.min.goldore <= 0) {
        s.chance -= 100;
      }
      text(' ');
    }
    text(' ');
    if (s.gemstone >= 1) {
      text(' ');
      s.chance -= 20;
      text(' ');
      if (t.min.gemstones >= 1000) {
        s.chance += 5;
      }
      text(' ');
      if (t.min.gemstones >= 500) {
        s.chance += 5;
      }
      text(' ');
      if (t.min.gemstones >= 250) {
        s.chance += 5;
      }
      text(' ');
      if (t.min.gemstones <= 100) {
        s.chance -= 15;
      }
      text(' ');
      if (t.min.gemstones <= 50) {
        s.chance -= 40;
      }
      text(' ');
      if (t.min.gemstones <= 10) {
        s.chance -= 40;
      }
      text(' ');
      if (t.min.gemstones <= 0) {
        s.chance -= 100;
      }
      text(' ');
      if (s.mctraitmountain >= 60) {
        s.chance -= 15;
      }
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.goldpan >= 1) {
    text(' ');
    if (s.goldpan === 1) {
      text(' ');
      s.take = 1;
      text(' You deploy a temporary mining camp  ');
      if (s.wopos === 59) {
        text(" in the heavily forested areas between Cole's Canyon and Hamilton Hill. ");
        if (t.genmerc !== undefined) {
          html('<br><br>');
          t.merc = random(1, 5);
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.merc === 1) {
              text("Just gonna grab a drink then I'm ready.");
            }
            text(' ');
            if (t.merc === 2) {
              text('A perfect spot. Better watch out for swamp raiders though.');
            }
            text(' ');
            if (t.merc === 3) {
              text("I'll go grab some firewood. You can start searching around, Sir.");
            }
            text(' ');
            if (t.merc === 4) {
              text('Better get this fire going. ');
              if (s.weatherroll <= 3) {
                text('This rain will make us soaking wet in no time.');
              }
            }
            text(' ');
            if (t.merc === 5) {
              text('A beer before we start? I could use a cold one.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      } else if (s.wopos === 105) {
        text(" close to one of the many brooks just south of The Mad Preacher's declared borders.  ");
        if (t.budhere === true && s.weatherroll <= 5) {
          html(
            '<br><br><strong>Bud:</strong> <em>' +
              'Yo. Look at that frakking house over there. A lot of bitches are getting screwed in there right now.</em>' +
              ' ',
          );
        }
        text(' ');
      } else if (s.wopos === 111) {
        text(' in one of the many jungle gorges west of Corazon river. ');
      } else if (s.wopos === 120) {
        text(" close to one of Bela's marsh many gold-rich brooks.  ");
      } else {
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.goldpan === 2) {
      text(' ');
      s.stampoints -= 4;
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 15;
      text(' ');
      addmins(30);
      text(' ');
      if (t.ran === 1) {
        text('You spend some time investigating mineral outcrops and panning nearby waters for gold.');
      }
      text(' ');
      if (t.ran === 2) {
        text("You spend almost two hours panning the cold waters for gold, hoping that'll yield something valuable.");
      }
      text(' ');
      if (t.ran === 3) {
        text(
          'You spend a couple of hours panning the waters for gold while keeping a lookout for any potential threats that might surprise you.',
        );
      }
      text(' ');
      if (t.npchelp >= 1) {
        html('<br><br>Your assigned Followers aid in your search ');
        el('strong', {}, () => {
          text('(Chance: +');
          show(t.npchelp, '_npchelp');
          text(')');
        });
        text('.');
      }
      html('<br><br>');
      if (s.chance >= 1) {
        text(' ');
        t.ore = random(4, 30);
        text(' ');
        include('Success');
        html("<br><br> You're able to find ");
        el('strong', {}, () => {
          show(t.ore, '_ore');
          text(' units');
        });
        text(' of Gold Ore! ');
        t.min.goldore -= t.ore;
        text(' ');
        s.goldore += t.ore;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html("<br><br> Unfortunately, you're only able to find small trace amounts of gold. ");
        if (t.min.goldore <= 100) {
          html('<br><br><strong><em>NOTE! This location is close to 100% depleted!</em></strong> ');
        }
        text(' ');
      }
      text(' ');
    }
    text(' ');
  }
  text('  ');
  if (s.gemstone >= 1) {
    text(' ');
    if (s.gemstone === 1) {
      text(' ');
      if (s.wopos === 59) {
        html(
          " You decide to enter one of the many narrow caves that burrow themselves through the crevasses of Cole's Canyon. <br>" +
            '<br>' +
            ' Some of these caves are manmade, used for irrigation and flooding control back in the pre-Severance era.  ',
        );
        if (t.genmerc !== undefined) {
          t.ran = random(1, 28);
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text("You really think we'll find gems down there? I've got a good feeling about this.");
            }
            text(' ');
            if (t.ran === 2) {
              text("Let's just hope the rocks sparkle and not the eyes of something hungry. Like a wrool cat.");
            }
            text(' ');
            if (t.ran === 3) {
              text("Let's see what this cave is hiding.");
            }
            text(' ');
            if (t.ran === 4) {
              text(
                "I've read about caves like this - sometimes they're rich, sometimes cursed, especially the ones in the city. Many ghost stories around here. Fingers crossed.",
              );
            }
            text(' ');
            if (t.ran === 5) {
              text("(Laughs) If we don't come out richer, at least let us come out alive.");
            }
            text(' ');
            if (t.ran === 6) {
              text("Smell that? That's the scent of untouched stone... Oh yeah, baby.");
            }
            text(' ');
            if (t.ran === 7) {
              text(
                'Some people search their whole lives for a cave like this. And it just happened to be in the neighborhood.',
              );
            }
            text(' ');
            if (t.ran === 8) {
              text('Watch your step!');
            }
            text(' ');
            if (t.ran === 9) {
              text("Alright, let's make this trip worth it. I'm not here for sightseeing.");
            }
            text(' ');
            if (t.ran === 10) {
              text("I've got a good hunch this time.");
            }
            text(' ');
            if (t.ran === 11) {
              text('The deeper we go, the richer the stone. Or so they say.');
            }
            text(' ');
            if (t.ran === 12) {
              text("I've seen miners cry after striking a vein. Let's hope we're next (wink).");
            }
            text(' ');
            if (t.ran === 13) {
              text("Gemstone hunting always gets my heart racing. It's like treasure without the Red River Pirates.");
            }
            text(' ');
            if (t.ran === 14) {
              text('Keep your eyes open. Gems hide in plain sight if you know where to look.');
            }
            text(' ');
            if (t.ran === 15) {
              text("We'll know soon enough if this cave's a blessing or just more rubble.");
            }
            text(' ');
            if (t.ran === 16) {
              text('Careful now. Everyone stay sharp.');
            }
            text(' ');
            if (t.ran === 17) {
              text(
                'Even the quietest caves have stories. Wonder what this one has to tell. I hope it\'s something about "abundance".',
              );
            }
            text(' ');
            if (t.ran === 18) {
              if (s.followers >= 2) {
                text('Alright boys.');
              } else {
                text('Alright, ');
                show(s.pcFirstName, '$pcFirstName');
                text('.');
              }
              text(" Let's find something that shines.");
            }
            text(' ');
            if (t.ran === 19) {
              text('Try not to fall in love with the darkness (wink).');
            }
            text(' ');
            if (t.ran === 20) {
              text("This might be the lucky break we've been waiting for. Let's find out.");
            }
            text(' ');
            if (t.ran === 21) {
              text('May the forces of Raana guide us to wealth!');
            }
            text(' ');
            if (t.ran === 22) {
              text("Alright, I'll take the lead.");
            }
            text(' ');
            if (t.ran === 23) {
              text("I'll bring in some extra supplies. We might be here for a while.");
            }
            text(' ');
            if (t.ran === 24) {
              text('Alright, everyone ready? This is where the real work begins.');
            }
            text(' ');
            if (t.ran === 25) {
              text('May the Gods grant us wealth.');
            }
            text(' ');
            if (t.ran === 26) {
              text('Hope this cave’s got more than just dust and echoes.');
            }
            text(' ');
            if (t.ran === 27) {
              text("Okay, I'll be right behind you, ");
              show(s.pcFirstName, '$pcFirstName');
              text('.');
            }
            text(' ');
            if (t.ran === 28) {
              text('If we find a good vein, this trip’s gonna be worth it.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      } else if (s.wopos === 115) {
        text(
          ' After sneaking through one of the many crevasses of Blackfang, you enter a natural cave filled with semi-glowing mushrooms and other native flora that are both interesting and possibly dangerous to touch with a naked hand.  ',
        );
        if (t.genmerc !== undefined) {
          t.ran = random(1, 8);
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.ran === 1) {
              text('Steady now. The earth beneath us holds secrets - and dangers.');
            }
            text(' ');
            if (t.ran === 2) {
              text('May the old spirits watch over us as we step into the darkness.');
            }
            text(' ');
            if (t.ran === 3) {
              text('This cave has whispered legends for generations. Let’s add our own story. ');
            }
            text(' ');
            if (t.ran === 4) {
              text(
                'Remember, the gems we seek might be guarded by more than just rock. Especially in charuck territory. ',
              );
            }
            text(' ');
            if (t.ran === 5) {
              text('May the Gods grant us wealth.');
            }
            text(' ');
            if (t.ran === 6) {
              text('Hope this cave’s got more than just dust and echoes.');
            }
            text(' ');
            if (t.ran === 7) {
              text('Remember, patience is just as important as skill (wink).');
            }
            text(' ');
            if (t.ran === 8) {
              text('This could be the find that changes everything.');
            }
            text(' ');
          });
          text(' ');
        }
        text(' ');
      } else if (s.wopos === 135) {
        text(
          ' Silfren woods is cluttered by natural caves, some hills almost look like Swiss cheese, with countless tunnels and cavities that could potentially hold some very interesting minerals. ',
        );
        if (t.genmerc !== undefined) {
          t.merc = random(1, 10);
          html('<br><br>');
          el('strong', {}, () => {
            show(t.genmerc, '_genmerc');
            text(':');
          });
          text(' ');
          el('em', {}, () => {
            text(' ');
            if (t.merc === 1) {
              text("Here we go. Stay sharp and watch each other's backs. ");
            }
            text(' ');
            if (t.merc === 2) {
              text('This is what we came for!');
            }
            text(' ');
            if (t.merc === 3) {
              text('The real challenge starts now. Ready?');
            }
            text(' ');
            if (t.merc === 4) {
              text('Keep your gear close. We don’t know what’s waiting inside.');
            }
            text(' ');
            if (t.merc === 5) {
              text('Everyone set?');
            }
            text(' ');
            if (t.merc === 6) {
              text(
                'Let’s move quietly. Could be more than just rocks down there. We are in Celior territory after all. Don’t forget that.',
              );
            }
            text(' ');
            if (t.merc === 7) {
              text(
                'Eyes open and weapons ready. We don’t want any surprises. I know we came for gemstones. There could be more dangers lurking inside though.',
              );
            }
            text(' ');
            if (t.merc === 8) {
              text('Let’s find what we came for - and get out in one piece.');
            }
            text(' ');
            if (t.merc === 9) {
              text('The cave’s silence is almost too quiet. Stay alert. This is baneclaw land.');
            }
            text(' ');
            if (t.merc === 10) {
              text('One step at a time. Be careful!');
            }
            text(' ');
          });
        }
        text(' ');
      } else if (s.wopos === 140) {
        text(
          " You enter one of the many water-filled caves of Bela's marsh, forcing yourself to wade through knee-deep water in search for minerals and valuable gemstones. ",
        );
      } else {
        text(' ');
      }
      text(' ');
    }
    text(' ');
    if (s.gemstone === 2) {
      text(' ');
      if (s.chance >= 1) {
        text(' ');
        include('Success');
        html('<br><br>');
        if (s.mcgemstones1 === undefined) {
          text(' ');
          s.mcgemstones1 = 0;
          text(' ');
          s.mcgemstones2 = 0;
          text(' ');
          s.mcgemstones3 = 0;
          text(' ');
        }
        t.ran = random(1, 10);
        if (t.ran === 1) {
          html(
            "After cutting though a misplaced rock that looks interesting, you're able to recover a pure <strong>" +
              'Emerald (+1)</strong>!',
          );
          s.emerald += 1;
          t.stone = 1;
          text(' ');
          s.mcgemstones1 += 1;
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'You decide to follow a dried-up underground river before making your way into a forest of stalactites and stalagmites. ',
          );
          s.curloc = 3;
          html('<br><br> There, in an utterly alien world, you uncover a very large <strong>Emerald (+2)</strong>!');
          s.emerald += 2;
          t.stone = 1;
          text(' ');
          t.min.gemstones -= 1;
          text('  ');
          s.mcgemstones1 += 2;
          text(' ');
          if (t.genmerc !== undefined) {
            html('<br><br>');
            t.merc = random(1, 5);
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.merc === 1) {
                text('I thought I heard something…');
              }
              text(' ');
              if (t.merc === 2) {
                text("Wow. It's really beautiful. Congratulations.");
              }
              text(' ');
              if (t.merc === 3) {
                text('Wow. What a treasure. Would look good on the mantlepiece.');
              }
              text(' ');
              if (t.merc === 4) {
                text('(Laughs) Congratulations.');
              }
              text(' ');
              if (t.merc === 5) {
                text("I have to say… you're really good at this.");
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 3 || t.ran === 4) {
          html(
            "After cutting through a large stalagmite, you're able to recover a pure <strong>" +
              'Emerald (+1)</strong>! ',
          );
          s.emerald += 1;
          text(' ');
          t.stone = 1;
          text(' ');
          s.mcgemstones1 += 1;
          text(' ');
        }
        text(' ');
        if (t.ran === 5) {
          html(
            "After searching through the cave for almost two hours, you're rewarded with a pair of pure <strong>" +
              'Emeralds (+2)</strong>! ',
          );
          s.emerald += 2;
          t.min.gemstones -= 1;
          text(' ');
          t.stone = 1;
          text(' ');
          s.mcgemstones1 += 2;
          text(' ');
        }
        text(' ');
        if (t.ran === 6) {
          html(
            'After heading into a deeper part of the cave, you uncover a hidden chamber that holds a cache of several pure <strong>' +
              'Emeralds (+3)</strong>! ',
          );
          s.emerald += 3;
          t.min.gemstones -= 1;
          text(' ');
          t.stone = 1;
          text(' ');
          s.mcgemstones1 += 3;
          text(' ');
        }
        text(' ');
        if (t.ran === 7) {
          html(
            'You follow a small trickle of water downstream and end up in a cavern that holds a magnificent treasure of <strong>' +
              'Emeralds (+4)</strong>! ',
          );
          s.emerald += 4;
          t.min.gemstones -= 3;
          text(' ');
          t.stone = 1;
          text(' ');
          s.mcgemstones1 += 4;
          text(' ');
        }
        text(' ');
        if (t.ran === 8) {
          html(
            'You crawl your way through a narrow passageway in order to reach further into the cave. There, after entering a small hollow, you uncover a beautiful <strong>' +
              'Diamond (+1)</strong>! ',
          );
          s.diamond += 1;
          text(' ');
          t.stone = 2;
          text(' ');
          s.mcgemstones2 += 1;
          text(' ');
        }
        text(' ');
        if (t.ran === 9) {
          html(
            "After searching through a deeper part of the cave you're currently in, the underworld of Raana rewards you with a priceless <strong>" +
              'Diamond (+1)</strong>! ',
          );
          s.diamond += 1;
          text(' ');
          t.stone = 2;
          text(' ');
          s.mcgemstones2 += 1;
          text(' ');
        }
        text(' ');
        if (t.ran >= 10) {
          html(
            "You can't believe your eyes. After burrowing yourself deeper into an unexplored tunnel, the great eye of Raana rewards you with a priceless <strong>" +
              'Embryl (+1)</strong> stone! ',
          );
          s.embryl += 1;
          text(' ');
          t.stone = 3;
          text(' ');
          t.min.gemstones -= 1;
          s.mcgemstones3 += 1;
          text(' ');
          if (t.genmerc !== undefined) {
            html('<br><br>');
            t.merc = random(1, 8);
            el('strong', {}, () => {
              show(t.genmerc, '_genmerc');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.merc === 1) {
                text("It's the most beautiful thing I've ever seen.");
              }
              text(' ');
              if (t.merc === 2) {
                text('Fantastic! Congratulations.');
              }
              text(' ');
              if (t.merc === 3) {
                text("Wow. Now that's a real treasure. ");
              }
              text(' ');
              if (t.merc === 4) {
                text("(Eyes the embryl stone) I hope Raana won't get mad at us for taking this sacred thing.");
              }
              text(' ');
              if (t.merc === 5) {
                text('Wow. That thing could support a normal household for years.');
              }
              text(' ');
              if (t.merc === 6) {
                text('Fantastic! You found one of the sacred stones.');
              }
              text(' ');
              if (t.merc === 7) {
                text('(Laughs) You really know how to sniff out the good stuff.');
              }
              text(' ');
              if (t.merc === 8) {
                text(' Moments like this remind you why every hour spent prospecting is worth it. Congratulations, ');
                show(s.pcFirstName, '$pcFirstName');
                text('.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
        }
        text(' ');
        t.min.gemstones -= 1;
        text(' ');
      } else {
        text(' ');
        include('Fail');
        html('<br><br>');
        if (t.ran === 1) {
          text("You're unable to find any valuable minerals, despite searching in the darkness for almost two hours.");
        }
        text(' ');
        if (t.ran === 2) {
          text(
            'The natural underworld of Raana is a marvelous sight. Unfortunately, you fail to find any minerals or stones that might of value.',
          );
        }
        text(' ');
        if (t.ran === 3) {
          text("Unfortunately, you're not able to find anything valuable.");
        }
        text(' ');
        if (t.min.gemstones <= 10) {
          html('<br><br><strong><em>NOTE! This location is close to 100% depleted!</em></strong> ');
        }
        text(' ');
      }
      text(' ');
      t.ranev = random(-5, 22);
      text(' ');
      if (t.ranev >= 11) {
        html('<br><br>');
        if (s.chance >= 1) {
          text(' ');
          if (t.ranev === 11) {
            html(
              "You're also able to find some leftover goods from an old camp – probably set up by renegade bandits <strong>" +
                '(Merchandise +2)</strong>! ',
            );
            s.swag += 2;
          }
          text(' ');
          if (t.ranev === 12) {
            html(
              'Your findings come at a cost, however, as you bruise your knees while crawling through a painfully narrow cave passage <strong>' +
                '(Health: -3)</strong>!',
            );
            s.masterhealth -= 3;
            text(' ');
          }
          text(' ');
          if (t.ranev === 13) {
            html(
              'Unfortunately, the joy is marred by a falling stone that hits you right in the forehead <strong>' +
                '(Health: -10)</strong>!',
            );
            s.masterhealth -= 10;
            text(' ');
          }
          text(' ');
          if (t.ranev === 14) {
            html(
              "In addition to finding a precious gemstone, you're also able to uncover a hidden cache of goods <strong>" +
                '(Merchandise +10)</strong>! ',
            );
            s.swag += 10;
          }
          text(' ');
          if (t.ranev === 15) {
            text(
              'An hour before you strike "gold", you stumble upon another crew of gemstone hunters. They\'re fortunately of a friendly nature and you exchange a few words before the group head out again. ',
            );
            if (s.survival <= 49) {
              html(' <strong>(Survival +1)</strong>!');
              s.survival += 1;
            }
            text(' ');
          }
          text(' ');
          if (t.ranev === 16) {
            html(
              'Unfortunately, the last <em>push</em>' +
                ' was unusually excruciating, causing you several smaller bruises and a loss of fatigue <strong>' +
                '(Health: -3, Stamina points: -2)</strong>!',
            );
            s.masterhealth -= 3;
            text(' ');
            s.stampoints -= 2;
          }
          text(' ');
          if (t.ranev === 17) {
            text('An hour before finding the gemstone, you stumble upon ');
            if (s.days <= 6999) {
              text('Baar Velosi, a famous gemstone hunter');
            } else {
              text('Marius Velosi, the son of the famous gemstone hunter Baar Velosi');
            }
            text(', who shares some of his trade secrets. ');
            if (s.tech <= 59) {
              html('Your <strong>Science (+1)</strong> has increased!');
              s.tech += 1;
            } else {
              text('Unforutunately, those secrets are not enough to raise any of your skills');
            }
            text('. ');
          }
          text(' ');
          if (t.ranev === 18) {
            html(
              "You're also able to ransack an abandoned cave camp, probably left by raiders many decades ago <strong>" +
                '(Merchandise +6)</strong>! ',
            );
            s.swag += 6;
          }
          text(' ');
          if (t.ranev === 19) {
            html(
              "In addition to the precious gemstone, you're also able to extract a small amount of <strong>" +
                'Gold Ore (+4)</strong> from a rock. ',
            );
            s.goldore += 4;
          }
          text(' ');
          if (t.ranev === 20) {
            t.cas = s.weatherroll * 12;
            t.swa = s.weatherroll * 5;
            text(' ');
            if (t.genmerc !== undefined && s.lossroll <= 2) {
              text('Before heading back to the main chamber, ');
              show(t.genmerc, '_genmerc');
              text(
                " uncovers the skeletal remains of another prospector beneath a lose pile of rubble. You're able to find some ",
              );
              el('strong', {}, () => {
                text('Cash ($');
                show(t.cas, '_cas');
                text(')');
              });
              text(' and ');
              el('strong', {}, () => {
                text('Merchandise (+');
                show(t.swa, '_swa');
                text(')');
              });
              text(' among his belongings. ');
              s.cash += t.cas;
              s.swag += t.swa;
              t.ran = random(1, 10);
              html('<br><br>');
              el('strong', {}, () => {
                show(t.genmerc, '_genmerc');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.ran === 1) {
                  text("I wonder how long this guy's been down here.");
                }
                text(' ');
                if (t.ran === 2) {
                  text('No signs of a struggle. Just bones in the dark. This place feels like a tomb.');
                }
                text(' ');
                if (t.ran === 3) {
                  text('So quiet down here. Like the cave itself forgot someone died in it.');
                }
                text(' ');
                if (t.ran === 4) {
                  text("Skull's tilted like it was looking at the entrance. Did they know they wouldn’t make it?");
                }
                text(' ');
                if (t.ran === 5) {
                  text('I can’t tell how he died. Strange…');
                }
                text(' ');
                if (t.ran === 6) {
                  text(
                    "Hmm… The bones don't look disturbed. Like he's… just been forgotten by everyone and everything.",
                  );
                }
                text(' ');
                if (t.ran === 7) {
                  text('At least he had something left to give…');
                }
                text(' ');
                if (t.ran === 8) {
                  text('I wonder what happened to this guy…');
                }
                text(' ');
                if (t.ran === 9) {
                  text('This cave kept its secret for a long time.');
                }
                text(' ');
                if (t.ran === 10) {
                  text(
                    'Whoever this was, he died alone. No light. No loved ones. Just stone and silence all around him.',
                  );
                }
                text(' ');
              });
              text(' ');
            } else {
              text(
                "Before trekking your way back to the cave's main hallway, you uncover a hidden cache that probably belonged to an old prospector. You're able to salvage ",
              );
              el('strong', {}, () => {
                text('$');
                show(t.cas, '_cas');
              });
              text(' and ');
              el('strong', {}, () => {
                show(t.swa, '_swa');
                text(' units of Merchandise');
              });
              text('.');
              s.cash += t.cas;
              s.swag += t.swa;
            }
          }
          text(' ');
          if (t.ranev === 21) {
            html(
              "You're also able to map out a completely new part of the cave, which has increased its <strong>" +
                'Gemstone Availability (+4)</strong>!',
            );
            t.min.gemstones += 4;
          }
          text(' ');
          if (t.ranev >= 22) {
            html(
              'Unfortunately, you take a wrong turn while heading back to the main passageway, which costs you <strong>' +
                '30 valuable minutes</strong>! ',
            );
            addmins(30);
            s.daycount += 5;
          }
          text(' ');
        } else {
          text(' ');
          if (t.ranev === 11) {
            html('The cave does give you a bruised knee, however <strong>(Health: -3)</strong>!');
            s.masterhealth -= 3;
            text(' ');
          }
          text(' ');
          if (t.ranev === 12) {
            html(
              "Damn! While moving out from the cave to grab some sunlight, you're hit by a falling stone right in the forehead <strong>" +
                '(Health: -15)</strong>!',
            );
            s.masterhealth -= 15;
            text(' ');
          }
          text(' ');
          if (t.ranev === 13) {
            html(
              'While nearing the end of your search, you make a bad step and fall into an underground shaft <strong>' +
                '(Health: -10)</strong>!',
            );
            s.masterhealth -= 10;
            text(' ');
          }
          text(' ');
          if (t.ranev === 14) {
            html(
              'You are able to find some valuable leftovers from an old raider camp, however <strong>' +
                '(Merchandise +10)</strong>! ',
            );
            s.swag += 10;
          }
          text(' ');
          if (t.ranev === 15) {
            html(
              'In addition to being a long, fruitless search, your session is painfully abrupted while crawling through a narrow tunnel, where a stone hits you right in the forehead <strong>' +
                '(Health: -5)</strong>!',
            );
            s.masterhealth -= 5;
            text('  ');
          }
          text(' ');
          if (t.ranev === 16) {
            text(
              "However, while crawling into an earlier unexplored part of the tunnel, you're able to find some odd cave drawings that seem almost… inhuman. ",
            );
            if (s.occult <= 9) {
              html('Studying them invigorates you with a small amount of <strong>Occult (+1)</strong> knowledge. ');
              s.occult += 1;
            } else {
              text(
                'Unfortunately, these paintings don’t add anything vital to your already wide pool of occult knowledge.',
              );
            }
            text(' ');
          }
          text(' ');
          if (t.ranev === 17) {
            html(
              'You <em>do</em>' +
                " however find a batch of old materials that must've been left here by first-wave cave dwellers <strong>" +
                '(Merchandise +2)</strong>!',
            );
            s.swag += 2;
          }
          text(' ');
          if (t.ranev === 18) {
            html(
              'The session is also unusually tough on your stamina <strong>(-2 Stamina points)</strong>' +
                " as you're forced to crawl through several narrow passages while searching for gemstones. ",
            );
            s.stampoints -= 2;
          }
          text(' ');
          if (t.ranev === 19) {
            text(
              "You do however stumble upon another gemstone hunter, who's fortunately of a friendly nature. The two of you exchange a few words before continuing your search in different parts of the cave.",
            );
            if (s.survival <= 49) {
              html('<br><br>The encounter has increased your <strong>(Survival +1)</strong>!');
              s.survival += 1;
            }
            text(' ');
            include('RanMale');
            t.ran = random(1, 20);
            html('<br><br>');
            el('strong', {}, () => {
              text('Prospector ');
              show(t.surname, '_surname');
              text(':');
            });
            text(' ');
            el('em', {}, () => {
              text(' ');
              if (t.ran === 1) {
                text('Reckon this is where our paths split, friend. You keep to the light.');
              }
              text(' ');
              if (t.ran === 2) {
                text("Ain’t many folks I'd share a story with down here. You take care now. Moons be with you.");
              }
              text(' ');
              if (t.ran === 3) {
                text("Well, I best be movin' along. These old bones don't like sittin' too long.");
              }
              text(' ');
              if (t.ran === 4) {
                text('You got a good head on your shoulders. Don’t lose it down here.');
              }
              text(' ');
              if (t.ran === 5) {
                text(
                  'May your lantern burn bright and your boots stay dry. Farewell, friend. Moons blessing upon you.',
                );
              }
              text(' ');
              if (t.ran === 6) {
                text("This cave's big enough for the both of us. Stay safe, ");
                show(s.pcFirstName, '$pcFirstName');
                text('.');
              }
              text(' ');
              if (t.ran === 7) {
                text('I’ve walked a thousand tunnels, but this one’s got a strange feel. Watch yourself.');
              }
              text(' ');
              if (t.ran === 8) {
                text("If we meet again, I hope it's under the sun.");
              }
              text(' ');
              if (t.ran === 9) {
                text(
                  "My mother used to say; ain't much gold worth losin' your soul for. Remember that. She was a' good woman.",
                );
              }
              text(' ');
              if (t.ran === 10) {
                text('Thanks for the company, ');
                show(s.mctitle, '$mctitle');
                text(". Been a while since I talked to someone who wasn't an echo.");
              }
              text(' ');
              if (t.ran === 11) {
                text(
                  "And remember, you hear any whistlin' that ain't yours, don’t follow it. These parts of Raana are never safe.",
                );
              }
              text(' ');
              if (t.ran === 12) {
                text('Suppose this is goodbye. Keep your pickaxe sharp and your eyes sharper.');
              }
              text(' ');
              if (t.ran === 13) {
                text(
                  "Hope whatever you're chasin' is worth it. Most things ain't. Except for a shining Embryl stone (laughs).",
                );
              }
              text(' ');
              if (t.ran === 14) {
                text('Alright, good bye Sir!');
              }
              text(' ');
              if (t.ran === 15) {
                text('Next time I see daylight, I’ll think of ya. If I see it, that is (chuckles).');
              }
              text(' ');
              if (t.ran === 16) {
                text("You got guts comin’ down here. Just don't leave 'em behind (chuckles).");
              }
              text(' ');
              if (t.ran === 17) {
                text(
                  'Farewell, stranger. Hope you find more than bones and regret down here. And may the Moons be with you.',
                );
              }
              text(' ');
              if (t.ran === 18) {
                text("I got my trail, and you got yours. Let's keep it that way. See ya!");
              }
              text(' ');
              if (t.ran === 19) {
                text("Say hello to The Moons for me if you're heading back topside.");
              }
              text(' ');
              if (t.ran === 20) {
                text('Moons be with you, stranger.');
              }
              text(' ');
            });
            text(' ');
          }
          text(' ');
          if (t.ranev === 20) {
            html(
              ' As you make your way back to the main passage to refocus your search, you come across a fresh cave-in - one that has unexpectedly opened up a previously hidden tunnel. <br>' +
                "<br> This location's <strong>Gemstone availability (+5)</strong> has increased! ",
            );
            t.min.gemstones += 5;
            text(' ');
          }
          text(' ');
          if (t.ranev === 21) {
            text('  ');
            t.ita = random(1, 10);
            text(' ');
            if (t.ita === 1) {
              s.ownrifle += 1;
              t.item = 'Rifle';
            }
            text(' ');
            if (t.ita === 2) {
              s.ownpistol += 1;
              t.item = '9mm Pistol';
            }
            text(' ');
            if (t.ita === 3) {
              s.ownwhipstick += 1;
              t.item = 'Pre-Severance Whipping Cane';
            }
            text(' ');
            if (t.ita === 4) {
              s.owncoil += 1;
              t.item = 'Coilgun';
            }
            text(' ');
            if (t.ita === 5) {
              s.ownplasma += 1;
              t.item = 'Plasma Rifle';
            }
            text(' ');
            if (t.ita === 6) {
              s.ownrifle += 1;
              t.item = 'Rifle';
            }
            text(' ');
            if (t.ita === 7) {
              s.aenergy += 25;
              t.item = 'Energy Cell Crate (x25)';
            }
            text(' ');
            if (t.ita === 8) {
              s.a12g += 20;
              t.item = 'Shotgun Shell Case (x20)';
            }
            text(' ');
            if (t.ita === 9) {
              s.ownartifact3 += 1;
              t.item = 'Rare Artifact';
            }
            text(' ');
            if (t.ita === 10) {
              s.ownartifact += 1;
              t.item = 'Common Artifact';
            }
            html(
              " While making your way back to the main passage to refocus your search, you stumble upon an expensive item must've either been dropped or hidden in here for a reason. <br>" +
                '<br>',
            );
            el('strong', {}, () => {
              show(t.item, '_item');
              text(' added to Inventory!');
            });
            text(' ');
            if (t.genmerc !== undefined) {
              html('<br><br>');
              t.merc = random(1, 8);
              el('strong', {}, () => {
                show(t.genmerc, '_genmerc');
                text(':');
              });
              text(' ');
              el('em', {}, () => {
                text(' ');
                if (t.merc === 1) {
                  text('This adventure suddenly turned interesting. ');
                }
                text(' ');
                if (t.merc === 2) {
                  text('Careful with that. Stuff like that’s never just shiny.');
                }
                text(' ');
                if (t.merc === 3) {
                  text('You always find the weird ones, don’t you?');
                }
                text(' ');
                if (t.merc === 4) {
                  text("Nice grab. Might be worth something. If it's not broken.");
                }
                text(' ');
                if (t.merc === 5) {
                  text('Pretty sure someone died holding that.');
                }
                text(' ');
                if (t.merc === 6) {
                  text('Huh. That’s either a lucky find… or the start of our next problem.');
                }
                text(' ');
                if (t.merc === 7) {
                  text('That’s… definitely not from around here.');
                }
                text(' ');
                if (t.merc === 8) {
                  text(' Looks like it’s been waiting for someone to find it.');
                }
                text(' ');
              });
              text(' ');
            }
            text(' ');
          }
          text(' ');
          if (t.ranev === 22) {
            text(' As you prepare to return to the main vault to refocus your search, you ');
            if (s.followers >= 1) {
              text('and your party');
            }
            html(
              ' suddenly stumble into a cloud of toxic fumes rising from a deep abyss. The fumes eventually dissipate but leave you with an unsettling dizziness <strong>' +
                '(Health -10)</strong>. ',
            );
            s.masterhealth -= 10;
            text(' ');
            for (t.fumes of values(s.npc)) {
              if (t.fumes.dayblock === 999) {
                t.fumes.health -= 10;
              }
            }
          }
          text(' ');
        }
        text(' ');
      }
      text('  ');
      s.stampoints -= 6;
      text(' ');
      addhours(1);
      text(' ');
      s.daycount += 15;
      text(' ');
      addmins(30);
      text(' ');
    }
    text(' ');
  }
  text(' ');
  if (s.goldpan === 1 || s.gemstone === 1) {
    html('<br><br>');
    el('li', {}, () => {
      html('<strong>Prospecting skill:</strong> ');
      show(t.myskill, '_myskill');
      text('.');
    });
    if (s.artisan >= 60) {
      html('<li><strong>Artisan skill bonus:</strong> <div class="green">+15.</div></li>');
    }
    el('li', {}, () => {
      html('<strong>Follower assistants:</strong> ');
      if (s.followers >= 1 && s.ownprospect <= 1) {
        html('<em>Extra prospecting gear required!</em>');
      } else {
        if (t.npchelp >= 1) {
          el('div', { class: 'green' }, () => {
            hovertip(
              () => {
                for (t.helpy of values(s.npc)) {
                  if (
                    t.helpy.dayblock === 999 &&
                    t.helpy.scarefactor <= 2 &&
                    (t.helpy.tech >= 40 || t.helpy.survival >= 40 || t.helpy.traitscav >= 70)
                  ) {
                    el('li', {}, () => {
                      show(t.helpy.girlname, '_helpy.girlname');
                      text(' (+10)');
                    });
                  }
                }
              },
              () => {
                text('+');
                show(t.npchelp, '_npchelp');
                text('.');
              },
            );
          });
        } else {
          text('+0');
        }
      }
    });
    if (t.gemstones >= 1) {
      el('li', {}, () => {
        html('<strong>Gemstones found:</strong> ');
        hovertip(
          () => {
            html(' <strong>Emeralds:</strong> ');
            show(s.mcgemstones1, '$mcgemstones1');
            html('<br><strong>Diamonds:</strong> ');
            show(s.mcgemstones2, '$mcgemstones2');
            html('<br><strong>Embryl stones:</strong> ');
            show(s.mcgemstones3, '$mcgemstones3');
            html('<br>');
          },
          () => {
            show(t.gemstones, '_gemstones');
          },
        );
        if (t.gemchance >= 1) {
          el('div', { class: 'green' }, () => {
            text('(+');
            show(t.gemchance, '_gemchance');
            text(').');
          });
        } else {
          text('.');
        }
      });
    }
    text(' ');
  }
  text(' ');
  if (s.stampoints <= 4 && (s.goldpan >= 1 || s.gemstone >= 1)) {
    html(
      '<div class="storybottom"> <center> <div class="red">STAMINA POINTS LOW!</div><br>' +
        ' You don’t have enough energy to prospect this location! </center> </div>',
    );
  }
  text(' ');
  if (s.daycount >= 225 && s.stampoints >= 5 && (s.goldpan >= 1 || s.gemstone >= 1)) {
    el('div', { class: 'storybottom' }, () => {
      el('center', {}, () => {
        html('<div class="red">TOO LATE!</div><br> You have to rest before prospecting this location again! ');
        t.timeout = true;
      });
    });
  }
  text(' ');
  if (t.inharem === true) {
    text(' ');
    t.impcol = 0;
    text(' ');
    if (s.impcol >= 15) {
      t.impcol += 1;
    }
    text(' ');
    if (s.impcol >= 18) {
      t.impcol += 1;
    }
    text(' ');
    if (s.impcol >= 24) {
      t.impcol += 1;
    }
    text(' ');
    if (s.impcol >= 30) {
      t.impcol += 1;
    }
    text(' ');
    if (s.adpos === 0) {
      html(
        ' You enter the legendary harem belonging to High Chancellor Mordecai Adler, a place also referred to as "The Collection" when talked about down on the surface. <br>' +
          '<br>' +
          ' Here, at least a dozen girls are keeping themselves occupied with each other, talking, resting and indulging in various carnal activities. <br>' +
          "<br> When Mordecai or one of his trustees isn't around, the harem is run by <em>" +
          'The Three Mistresses</em>' +
          "; mask-clad dominatrices whose sole purpose is to keep the other girls busy. Those girls are recognized by their Hakusan harnesses, featuring a stretchable crotch string that stimulates the wearer's clitoris when moving her upper body. <br>" +
          '<br>' +
          ' The main room is decorated with comfortable furniture, pre-Severance carpets and various artifacts collected from the surface. There are also two separate rooms for more private sessions, equipped with all sorts of perverted paraphernalia. ',
      );
      if (s.haremlec === undefined) {
        html(
          "<br><br> You're able to <strong>PARTICIPATE</strong>" +
            ' as a guest at this location, which will boost your Copulation, Kissing and Bondage skills. ',
        );
      }
      text(' ');
      if (s.quest_aria >= 99 && s.smraria === undefined) {
        html("<br><br><strong><em>Aria Bianchi is currently a member of Mordecai Adler's harem.</em></strong>");
      }
      text(' ');
    }
    text(' ');
    if (s.adpos === 1) {
      text(' ');
      s.hascummed = true;
      text(' ');
      s.cumbuild = 0;
      text(' ');
      addhours(2);
      text(' ');
      s.daycount += 20;
      text(' ');
      if (s.haremlec === undefined) {
        s.haremlec = 0;
      }
      text(' ');
      s.haremlec += 1;
      text(' ');
      if (s.haremlec === 1) {
        html(
          " You spend two hours together in the company of Novice Eve and Novice Lucy, who provide you with a pleasurable experience as they move their mouths all over your body, taking turns to entice your manhood into a hardness you've never experienced before. <br>" +
            '<br>' +
            ' They also display exotic ways of lesbian copulation which open up new vistas of possibilities that affect your entire perception of the female body. Your carnal <em>' +
            'adventure</em>' +
            " is eventually concluded with a heavenly blowjob that empties a massive load into Lucy's mouth, a load she diligently shares with Eve while you fall backwards, almost turning unconscious from the powerful release.  <br>" +
            '<br>' +
            " After you deem yourself finished, Eve hurries off to one of her other tasks, while Lucy stays for a short moment. She's obviously of the talkative type, especially now when your cock is no longer parked inside her mouth. <br>" +
            '<br><strong>Lucy:</strong> <em>' +
            "Thank you, Sir. I'm honored to have your manjuices inside me (smile). It feels like we've become one. The Mistresses seldom allow us to fuck with other males. Strict orders from Master Adler himself. Not that I'm ungrateful. (Whispering) Having our mouths inside The Mistresses' pussies can become quite boring in the long run though. <br>" +
            '<br>' +
            " Stay for a while. Relax. I have to prepare myself for my next session so I'll leave you here.  </em>" +
            '<br><br> Your <strong>Kissing (+1)</strong> and <strong>Copulation (+2)</strong>' +
            ' skills have increased! ',
        );
        s.kisskill += 1;
        text(' ');
        s.fuckskill += 2;
        text(' ');
        if (t.impcol >= 1) {
          html('<br><strong>HAREM COLLECTION BONUS!</strong><br> Your ');
          el('strong', {}, () => {
            text('Copulation skill (+');
            show(t.impcol, '_impcol');
            text(')');
          });
          text(' has increased! ');
          s.fuckskill += t.impcol;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.haremlec === 2) {
        html(' <strong>Mistress Eleonore:</strong> ');
        el('em', {}, () => {
          text('Mr. ');
          show(s.pcLastName, '$pcLastName');
          text(". Welcome back. I got Eve and Lucy ready for you again. Take a seat and I'll fetch them.");
        });
        html(
          '<br><br>' +
            ' You don’t have to wait long until the same girls that served you last time emerge from one of the adjacent doors.  <br>' +
            '<br>' +
            ' While Eve looks rather expressionless, Lucy gives you a friendly smile and dives down in your lap where she begins caressing your growing hardon. <br>' +
            '<br><strong>Lucy:</strong> <em>' +
            "I'm so happy you're back, Sir. I still feel the taste of you in my mouth. Now lean back and enjoy. We're not going to disappoint you, I promise. (smile)</em>" +
            '<br><br>' +
            ' And the young girl doesn’t lie. Her familiar mouth gives you a warm embrace and she slides the shaft all the way down her throat in the first pull; deep enough for you to feel her lips tickling the root of your cock. <br>' +
            '<br>' +
            " For the next hour, you're catapulted into yet another exotic experience as the two girls stimulate you <em>" +
            'just</em>' +
            " enough to keep you from coming; Lucy focusing on your shaft and kissing your belly, while Eve spends most her time licking her friend's ass from behind. <br>" +
            '<br>' +
            ' You can also feel the shivers of multiple orgasms running through both girls as the strings on their Hakusan harnesses stimulate them each time they make the slightest movement with their upper bodies. <br>' +
            '<br>' +
            " Eventually, you shoot another load into Lucy's mouth, which she gulps down as if it was water. The girls don’t stop after you've finished, however, instead, providing you with another hour of carnal adventures that grant you even greater insight into the ways of depravity. <br>" +
            '<br> Your <strong>Copulation (+2)</strong> and <strong>Bondage (+1)</strong> skills have increased! ',
        );
        s.fuckskill += 2;
        text(' ');
        s.bondskill += 1;
        text(' ');
        if (t.impcol >= 1) {
          html('<br><strong>HAREM COLLECTION BONUS!</strong><br> Your ');
          el('strong', {}, () => {
            text('Copulation skill (+');
            show(t.impcol, '_impcol');
            text(')');
          });
          text(' has increased! ');
          s.fuckskill += t.impcol;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.haremlec === 3) {
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        text(' ');
        if (s.stampoints >= 15) {
          s.stampoints -= 10;
        }
        html(
          " Your third visit to Mordecai Adler's harem turns into something completely different compared to the oral pleasures experienced earlier together with Lucy and Eve. <br>" +
            '<br>' +
            " After rounding up a group of pussy juice-soaked girls, two of The Mistresses, Kaana and Eleonore, take you into an almost religious three-hour experience touching on all dimensions of carnal pleasure. The journey involves everything from rough, lustful penetration to visits to The Red Room, where you're instructed on how to rouse a pair of willing girls into avenues of ecstasy that you've never seen or felt before. <br>" +
            '<br>' +
            "  After what, fortunately, feels like an eternity, you fall back on one of the couches completely exhausted. Even if the escapade only leaves a hazy imprint in your mind, you'll forever carry the skills taught by The Mistresses with you.   <br>" +
            '<br><strong>Mistress Eleonore:</strong> ',
        );
        el('em', {}, () => {
          text("You're a quick learner, Mr. ");
          show(s.pcLastName, '$pcLastName');
          text(
            ". Come back again soon and we'll give you another tour into our domain. Go. Rest. Our day has just started.",
          );
        });
        html(
          '<br><br> Your <strong>Copulation skill (+8)</strong> has increased!<br> Your <strong>' +
            'Bondage skill (+5)</strong> has increased!<br> Your <strong>Kissing skill (+5)</strong>' +
            ' has increased!<br> Your <strong>Flagellation skill (+5)</strong> has increased!<br>',
        );
        s.fuckskill += 8;
        s.bondskill += 5;
        s.kisskill += 5;
        s.whipskill += 5;
        if (t.impcol >= 1) {
          html('<br><strong>HAREM COLLECTION BONUS!</strong><br> Your ');
          el('strong', {}, () => {
            text('Bondage skill (+');
            show(t.impcol, '_impcol');
            text(')');
          });
          text(' has increased! ');
          s.bondskill += t.impcol;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      if (s.haremlec === 4) {
        text(' ');
        if (s.stampoints >= 15) {
          s.stampoints -= 10;
        }
        text(' ');
        addhours(1);
        text(' ');
        s.daycount += 10;
        html(
          " You decide to participate in the never-ending orgies of Mordecai Adler's harem one last time. <br>" +
            '<br>' +
            ' After making your request heard, The Mistresses round up the same group of familiar girls that gave you the near-religious experience during your earlier visit. <br>' +
            '<br>' +
            ' This time, the focus lies solely on controlling the cock-worshipping females with the help of whips, gags and other obscure equipment, both in the main harem chamber and in the two adjacent rooms. <br>' +
            '<br>' +
            " Your focus lies especially on The Yellow Room for this occasion, where a dozen different contraptions offer new ways of subjugating the girls, some being unbelievably intricate, thought of by Masters and Mistresses that must've been perverted beyond the boundaries of a natural human mind.  <br>" +
            '<br>' +
            ' Your entire body aches after the journey is over, with muscles completely exhausted from executing countless flagellation sessions on the army of lust-craving girls. Your ears are also ringing from the hundreds of aroused cries created by orgasming females, which sounded like a choir of dancing wrool cats.   <br>' +
            '<br><strong>Mistress Kaana:</strong> <em>' +
            'Well done, my Lord (smile). Novice Iona! Give our stallion a glass of wine. I think he deserves it.</em>' +
            '<br><br><strong>Iona:</strong> <em>(panting) Of… Of course, Mistress.</em><br><br><strong>' +
            'Mistress Kaana:</strong> <em>' +
            "I hope that what you've learned from us up here can be of service to you down on the surface. Now carry our knowledge back with you and spread the ways to your subjects. That would truly honor the sacred ways of our harem.</em>" +
            '<br><br><strong>Event chain completed!</strong><br><br><div class="blink me"><strong>' +
            'New Trait gained:</strong> Harem Lord.</div><br> Your <strong>Bondage skill (+10)</strong>' +
            ' has increased!<br> Your <strong>Flagellation skill (+15)</strong> has increased!<br>',
        );
        s.bondskill += 10;
        s.whipskill += 15;
        s.mctraitharem = 100;
        s.missiontake = true;
        if (t.impcol >= 1) {
          html('<br><strong>HAREM COLLECTION BONUS!</strong><br> Your ');
          el('strong', {}, () => {
            text('Bondage skill (+');
            show(t.impcol, '_impcol');
            text(')');
          });
          html(' has increased!<br> Your ');
          el('strong', {}, () => {
            text('Whipping skill (+');
            show(t.impcol, '_impcol');
            text(')');
          });
          text(' has increased! ');
          s.whipskill += t.impcol;
          text(' ');
          s.bondskill += t.impcol;
          text(' ');
        }
        text(' ');
      }
      text(' ');
      s.harempart = true;
      text(' ');
    }
    text(' ');
    if (s.adpos === 2) {
      text(' ');
      s.haremaria = true;
      text(' ');
      t.ran = random(1, 5);
      text(' ');
      t.ran2 = random(1, 5);
      text(' You decide to seek out Aria, ');
      if (t.ran === 1) {
        text("who's just finished a 30-minute cunnilingus session with one of the mistresses.");
      }
      text(' ');
      if (t.ran === 2) {
        text("who's currently undergoing dancing lessons supervised by Mistress Elenore. ");
      }
      text(' ');
      if (t.ran === 3) {
        text("who's currently preparing for a marathon session together with two of The Mistresses.");
      }
      text(' ');
      if (t.ran === 4) {
        text("who's just returned from a Spheremaster meeting where she serviced over two dozen men with her mouth.");
      }
      text(' ');
      if (t.ran === 5) {
        text("who's just finished a bondage session together with The Mistresses.");
      }
      html(
        '<br><br><strong>You:</strong> <em>So, Miss Bianchi, how are things going here?</em><br><br><strong>' +
          'Aria:</strong> ',
      );
      el('em', {}, () => {
        text(' ');
        if (t.ran === 1) {
          text(' ');
          t.kiss = 2;
          text(' ');
          if (t.ran2 === 1) {
            text(
              "They are going very well, Sir. Mistress Kaana has just instructed me in the arts of pleasing another woman. I am grateful for what they're doing with me.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "I am well, Sir. My mouth is a bit sore but that's all part of the training. Miss Wara only gave me a ten-minute break so I have to return to my duties. Sorry if I can't talk any longer.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              'Everything is… splendid, Sir. (wipes pussy-juice away from her lips). I have just been instructed in the arts of pleasing another woman. For which I am grateful.',
            );
          }
          text(' ');
          if (t.ran2 === 4) {
            text(
              "I am doing just fine, my Lord. I am grateful for everything you've done for me (wipes pussy-juice away from her lips). ",
            );
            t.cor = 1;
          }
          text(' ');
          if (t.ran2 === 5) {
            text(
              "Thank you for asking, Sir. Things are very well with me. Lots on my schedule, but I'm grateful for what The Mistresses are making me do. ",
            );
            t.cor = 1;
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 2) {
          text(' ');
          t.dance = 1;
          text(' ');
          if (t.ran2 === 1) {
            text(
              '(Panting) I am doing just fine. Always busy tuning my body to perfection. Got lots on my schedule today.',
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Everything is fine with me, my Lord. I'm currently increasing my fortitude, which must be kept in… perfection due to the tasks involved in my current work.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              'Oh, everything is fine with me. (Panting) Mistress Eleonore, whom I worship, is teaching me new ways to bend and utilize my body.',
            );
          }
          text(' ');
          if (t.ran2 === 4) {
            text(
              "(Panting) I am doing very well, Sir. Thanks for asking. We're just about to finish up here, then Mistress Eleonore wants me down between her legs. Sorry if I can't talk for long.",
            );
          }
          text(' ');
          if (t.ran2 === 5) {
            text(
              "Oh. I am… very happy to see you, my Lord. I am doing fine. This is a very busy day I'm afraid so I can't talk for long.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 3) {
          text(' ');
          t.cor = 1;
          text(' ');
          t.kiss = 1;
          text(' ');
          t.oral = 1;
          text(' ');
          if (t.ran2 === 1) {
            text(
              "I am doing well, my Lord. I'm about to head into The Red Room. I'll be staying in there for many hours so you probably won't see me again today. I'm sorry but I have to go and prepare myself.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Oh, I am doing just fine, Sir. I'm heading into The Yellow Room shortly, so I'm afraid we can't talk. The Mistresses are about to perform The Triad, so I have to prepare myself properly with ointments and lubricants. ",
            );
            t.anal = 1;
            t.vag = 1;
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              'Oh, hello, Sir. I am doing just fine. A bit nervous. The Mistresses are about to perform The Anvil on me so I must prepare myself with the proper stimulants. I hope we can talk more soon.',
            );
          }
          text(' ');
          if (t.ran2 === 4) {
            text(
              "Oh, hello, my Lord. I was just about to head into The Yellow Room. The Mistresses want to train the flexibility of my jaws so I have to prepare myself. I'm sorry if I have to keep this talk short.",
            );
            t.kiss = 2;
          }
          text(' ');
          if (t.ran2 === 5) {
            text(
              "Oh, hello, Sir. I was just about to enter The Red Room together with Mistress Eleonore and Mistress Wara. They want me to perform the sacred 24-orgasm run on them. I'm sorry but must prepare myself. ",
            );
            t.kiss = 3;
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 4) {
          text(' ');
          t.oral = 2;
          text(' ');
          t.cor = 1;
          text(' ');
          if (t.ran2 === 1) {
            text(
              "(Mumbling voice) I'm doing just fine, Sir. My holes are a bit sore from dildo practice but that's all part of my chores. I'm sorry but I must go and prepare for my next task. I hope House ",
            );
            show(s.pcLastName, '$pcLastName');
            text(' is doing well.');
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "(Nauseous voice) Oh, hello, Sir. Things couldn’t be better with me. I've just completed another two-hour round of oral training with my other sisters. I got thirty minutes to prepare myself for Mistress Kaana so I'm sorry if I have to keep this conversation short. She wants me down between her legs and I desperately need to rest my jaws.",
            );
          }
          text(' ');
          if (t.ran2 === 3) {
            text(
              "(Smile) Oh, hello, my Lord. I'm doing splendid. My jaws are a bit sore and I'm currently wearing a draconian butt plug - that's why I'm shaking. Mistress Wara wants me lubricated for an upcoming dildo-session so I have to keep this conversation short.",
            );
          }
          text(' ');
          if (t.ran2 === 4) {
            text(
              "Greetings, my Lord. I am very honored by your presence. I've recently returned from The Great Meeting Room, where I've danced and displayed my cavities for our sacred lords. I have a marathon with Mistress Kaana coming up shortly so I can't talk for very long I'm afraid. ",
            );
          }
          text(' ');
          if (t.ran2 === 5) {
            html(
              "My honorable Lord (bows head). I am doing very well, Sir. Our esteemed senators have just inspected my oral skills – I've demonstrated my expertise when it comes to summoning orgasms on my sacred mistresses. (Rubs ass-cheeks) They also took turns spanking my ass due to the past misdeeds I've done against them. A punishment I am most grateful for. <br>" +
                '<br>' +
                "I'm sorry if I have to keep this conversation short, Sir, but I have an upcoming session with one of The Mistresses.",
            );
          }
          text(' ');
        }
        text(' ');
        if (t.ran === 5) {
          text(' ');
          t.cor = 2;
          text(' ');
          if (t.ran2 === 1) {
            text(
              "(Rubs her ass-cheeks) Oh, hello, Sir. All is well with me. I've just been given my daily spanking from Mistress Kaana. One hard slap for every one of the 312 soldiers who lost their lives during my unfortunate uprising. I cried out in gratitude each time her firm hand landed on my disobedient ass. … Mistress Kaana wants me on the dildo stool shortly so I'm sorry if I have to keep this conversation short.",
            );
          }
          text(' ');
          if (t.ran2 === 2) {
            text(
              "Hello, my Lord. Things couldn’t be better. I've just endur… been given a six-hour session on the dildo stool, while orally servicing my sacred Mistresses. I have ten minutes before my daily spanking session so I'm afraid I can't talk for very long. ",
            );
            t.vag = 1;
            t.anal = 1;
            text(' ');
          }
          text(' ');
          if (t.ran2 === 3) {
            html(
              "Greetings, my Lord. Things are very well with me. I'm sore from a three-hour session on the pillory but I enjoyed every second of it. <br>" +
                '<br> Mistress Wara wants me to pleasure her shortly here so I don’t have much time to talk. ',
            );
            t.kiss = 1;
          }
          text(' ');
          if (t.ran2 === 4) {
            text(
              "Oh, greetings, esteemed Lord. I am doing fine, even if I'm having trouble walking. The Mistresses have just finished \"the lashing of a hundred whips\" – a punishment I both deserve and enjoy greatly. Mistress Kaana wants me to pleasure her orally in a minute here so I'm afraid I can't talk. ",
            );
            t.kiss = 2;
          }
          text(' ');
          if (t.ran2 === 5) {
            html(
              "Greetings, Sir. I'm so happy to see you again. I am doing very, very well, under the strict guidance of our sacred Mistresses. I just returned from The Red Room where Mistress Wara and Mistress Eleonore gave me all their focus for over three hours. Every part of my body is now aching after their touch, for which I am grateful. <br>" +
                '<br>' +
                " Mistress Kaana wants me to pleasure her orally in a couple of minutes so I can't talk for long. ",
            );
            t.vag = 1;
            t.anal = 2;
            text(' ');
          }
          text(' ');
        }
        text(' ');
      });
      html(
        "<br><br><strong>You:</strong> <em>Glad to hear it. Alright, I won't keep you busy. Good luck!</em>" + '<br>',
      );
      if (t.oral >= 1 && s.npc.av11.oralxp <= 199) {
        html("<br> Aria's ");
        el('strong', {}, () => {
          text('Oral skill (+');
          show(t.oral, '_oral');
          text(')');
        });
        text(' has increased! ');
        s.npc.av11.oralxp += t.oral;
        text(' ');
      }
      text(' ');
      if (t.kiss >= 1 && s.npc.av11.kissingxp <= 199) {
        html("<br> Aria's ");
        el('strong', {}, () => {
          text('Kissing skill (+');
          show(t.kiss, '_kiss');
          text(')');
        });
        text(' has increased! ');
        s.npc.av11.kissingxp += t.kiss;
        text(' ');
      }
      text(' ');
      if (t.vag >= 1 && s.npc.av11.pussyxp <= 199) {
        html("<br> Aria's ");
        el('strong', {}, () => {
          text('Vaginal skill (+');
          show(t.vag, '_vag');
          text(')');
        });
        text(' has increased! ');
        s.npc.av11.pussyxp += t.vag;
        text(' ');
      }
      text(' ');
      if (t.dance >= 1 && s.npc.av11.dancing <= 199) {
        html("<br> Aria's ");
        el('strong', {}, () => {
          text('Dancing skill (+');
          show(t.dance, '_dance');
          text(')');
        });
        text(' has increased! ');
        s.npc.av11.dancing += t.dance;
        text(' ');
      }
      text(' ');
      if (t.cor >= 1 && s.npc.av11.likesadist <= 99) {
        html("<br> Aria's ");
        el('strong', {}, () => {
          text('Corruption (+');
          show(t.cor, '_cor');
          text(')');
        });
        text(' has increased! ');
        s.npc.av11.likesadist += t.cor;
        text(' ');
      }
      text(' ');
      if (t.anal >= 1 && s.npc.av11.analxp <= 199) {
        html("<br> Aria's ");
        el('strong', {}, () => {
          text('Anal Proficiency (+');
          show(t.anal, '_anal');
          text(')');
        });
        text(' has increased! ');
        s.npc.av11.analxp += t.anal;
        text(' ');
      }
      text(' ');
      if (t.deep >= 1 && s.npc.av11.deepxp <= 199) {
        html("<br> Aria's ");
        el('strong', {}, () => {
          text('Deepthroat skill (+');
          show(t.deep, '_deep');
          text(')');
        });
        text(' has increased! ');
        // @ts-ignore -- original content bug: Cannot find name 'deep'.
        s.npc.av11.deepxp += deep;
        text(' ');
      }
      text(' ');
    }
    text('  ');
  }
}
